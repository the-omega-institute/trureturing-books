import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import { cjkLeftovers, openStill, playsAfter, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const screen = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8')).screen;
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
const stillTicks = [2,1,3,0,2];
function publication() {
  const entry = readRegistry(resolveBook(book)).visualizations.find(v => v.id === id);
  eq('registry has no formal claims',entry.lean,[]);
  const chapter = 'ch38-s52-pure-binary-demystification-of-4096-endogenous-motion-and-deterministic-choice.md';
  const lines = [];
  for (const lang of ['en','zh']) {
    const read = file => readFileSync(new URL('../../'+lang+'/'+file,import.meta.url),'utf8');
    const text = read(chapter);
    lines.push(text.replace(/\r?\n$/, '').split('\n').length);
    if (lang === 'en') check('English chapter has no CJK',!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}　-〿＀-￯]/u.test(text));
    const figures = text.split('\n').filter(line => line.startsWith('::: {.viz ') && line.includes('src="'+id+'"'));
    eq(lang+' chapter presets followed by full laboratory',figures.map(line => line.match(/preset="([^"]+)"/)?.[1] ?? null),[...presets,null]);
    const anchor = 'binary-gear-12-full-lab';
    const appendix = read('appendix-a-s03-verbatim-ledger.md');
    const target = text.split('<a id="'+anchor+'"></a>');
    check(lang+' A209 links to the laboratory',target.length === 2 &&
      target[1].trimStart().split(/\r?\n/,1)[0] === figures.at(-1) &&
      appendix.split('\n').some(row => row.includes('A209') && row.includes('('+chapter+'#'+anchor+')')));
  }
  eq('chapter line parity',lines[0],lines[1]);
}
// (38.52.5) Reverse the two corners and complement their three coordinates.
const referenceFeedback = (past,now) => [7-now,7-past];
const feedbackFixed = seq(64).filter(w => {
  const digits = w.toString(4).padStart(3,'0').split('').map(Number);
  const past = parseInt(digits.map(d => d%2).join(''),2);
  const now = parseInt(digits.map(d => Math.floor(d/2)).join(''),2);
  return isDeepStrictEqual(referenceFeedback(past,now),[past,now]);
});
// §38.52, (38.52.8). XOR cancels pairs of ones in each column, so counting
// ones across the original words gives the same parity without folding them.
const weight = seq(512).map(n => n.toString(2).split('1').length - 1);
function referenceChoice(shell,input,layers) {
  const odd = (weight[shell] + weight[input]) % 2;
  const ones = odd ? weight[shell] : layers.reduce((sum,u) => sum + weight[u],weight[42]);
  return ones % 2 === 1;
}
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

async function nestedScale(p) {
  // Measure tooth tips in the mesh plane, independent of camera tilt and gear phase.
  const radii = await p.evaluate(() => {
    const scene = TRV.solids[0], {poly} = scene, result = {};
    scene.poly = (key,mesh,style) => {
      if (key === 'inner' || key === 'outer') {
        const points = mesh.vertices;
        const cx = points.reduce((sum,v) => sum + v[0],0) / points.length;
        const cy = points.reduce((sum,v) => sum + v[1],0) / points.length;
        result[key] = Math.max(...points.map(([x,y]) => Math.hypot(x-cx,y-cy)));
      }
      return poly(key,mesh,style);
    };
    try { paint.now(); } finally { scene.poly = poly; }
    return result;
  });
  check('closed gear child to parent scale 1 : 2',radii.outer > 0 &&
    Math.abs(radii.inner / radii.outer - .5) < 1e-6,JSON.stringify(radii));
}

async function materials(p,expected) {
  const got = await p.evaluate(keys => {
    const scene = TRV.solids[0], {poly,bead} = scene, colors = {};
    scene.poly = (key,mesh,style) => {
      if (keys.includes(key)) colors[key] = style.color;
      return poly(key,mesh,style);
    };
    scene.bead = (position,style) => {
      if (keys.includes(style.key)) colors[style.key] = style.color;
      return bead(position,style);
    };
    try { paint.now(); } finally { Object.assign(scene,{poly,bead}); }
    return colors;
  },Object.keys(expected));
  eq('solid colors '+Object.keys(expected).join(', '),got,expected);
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
  await click(card(0));
  const start = await click('[data-step="2"]');
  await nestedScale(p);
  await materials(p,{...Object.fromEntries(seq(8).map(i => ['corner'+i,screen.cyan])),selection:screen.amber});
  await edgeBits(p,2730);
  await switches(p);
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
  eq('corner comparison',(await click('[data-corner="6"]')).returned,[1,1]);
  eq('zero static self-loop solutions',freeze.staticSolutions,[]);
  eq('eight active Klein fixed points',freeze.activeFixed,feedbackFixed);
  eq('twisted ring minimal cycles',freeze.orbits,[[0,1,3,7,6,4],[2,5]]);
  eq('no twisted-ring fixed points and sixth iterate identity',[freeze.fixed,freeze.sixth],[[],seq(8)]);
  for (const n of seq(8)) {
    const s = await fill('#selection',n);
    eq('freeze polarity '+n,[s.source,s.returned],[[n,n],referenceFeedback(n,n)]);
    check('visible conflict '+n,(await p.innerText('#subtitle')).includes('0 ≠ 1'));
  }
  const jump = await click('[data-motion="1"]');
  eq('42 is the all-axis feedback solution',[jump.source,jump.returned],[[0,7],referenceFeedback(0,7)]);
  check('binary 42 visible',(await p.innerText('#title')).includes('101010'));
  for (const trajectory of [[0,1,3,7,6,4,0],[2,5,2,5,2,5,2]]) {
    await click('[data-seed="'+trajectory[0]+'"]');
    for (const [i,x] of trajectory.entries()) eq('ring '+trajectory[0]+' step '+i,(await fill('#tick',i)).ring,x);
  }
  await click(card(2));
  for (const n of [8,64]) {
    const s = await click('[data-size="'+n+'"]');
    await materials(p,{frame0:screen.cyan,body0:screen.violet,activeTooth:screen.amber,selection:screen.amber});
    eq('gear pair '+n,[s.max,await p.innerText('[data-size="'+n+'"]')],[n-1,(n-1)+' : '+n+' (LCM '+n*(n-1)+')']);
    eq('first remainder '+n,(await click('#next')).remainder,1);
    await appearance(p,'en','gear '+n);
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
    eq('choice table for agent A at turn '+(n-1),await p.evaluate(() => BINARY_GEAR_DEBUG.choiceTable),
      seq(8).map(s => seq(8).map(e => referenceChoice(s,e,[42,0]))));
    check('wrap visible '+n,(await p.innerText('#subtitle')).endsWith('= 0'));
  }
  await click(card(3));
  await click('[data-agent="0"]');
  await branchColors(p,['left','right','right']);
  const memory = '[data-memory-bit="0"]';
  eq('initial A memory',(await state(p)).layers,[42,0]);
  const changed = await click(memory);
  eq('pointer b0 hands focus to stage',[changed.playing,changed.layers,await p.locator('#stage:focus').count()],[false,[43,0],1]);
  await p.keyboard.press('Space');
  const playing = await state(p);
  eq('Space starts playback and preserves memory',[playing.playing,playing.agents[0].layers],[true,[43,0]]);
  await p.keyboard.press('Space');
  const paused = await state(p);
  eq('Space pauses without toggling b0',[paused.playing,paused.agents[0].layers],[false,[43,0]]);
  await branchColors(p,['right','right','right']);
  await p.locator(memory).press('Space');
  eq('keyboard b0 keeps focus',[await p.locator(memory+':focus').count(),(await state(p)).layers],[1,[42,0]]);
  await click('[data-push="1"]');
  eq('comparison button gives stage focus',await p.locator('#stage:focus').count(),1);
  await branchColors(p,['left','left','left']);
  await click('[data-agent="0"]');
  await click('[data-push="5"]');
  // Batch the input sweep in one task, restoring A before the next paint.
  const outputs = await p.evaluate(() => {
    const original = memories[0], results = [];
    try {
      for (let u = 0; u < 512; u++) {
        let row = '';
        for (let v = 0; v < 512; v++) {
          memories[0] = [u,v,0];
          row += Number(BINARY_GEAR_DEBUG.state.choices[0]);
        }
        results.push(row);
      }
    } finally { memories[0] = original; }
    return results;
  });
  eq('two nine-bit memories, row count',outputs.length,512);
  eq('all 512² balanced choices',outputs.findIndex((row,u) =>
    row !== seq(512).map(v => +referenceChoice(5,5,[u,v])).join('')),-1);
  for (const [j,volume] of [512,262144,134217728].entries()) {
    eq('multiplicity K='+(j+1),(await click('[data-k="'+(j+1)+'"]')).volume,volume);
    eq('agent labels at K='+(j+1),await p.locator('#agents button').allTextContents(),
      [[42,0,0],[43,0,0],[42,1,0]].map((a,i) => 'ABC'[i]+'('+a.slice(0,j+1).join(',')+')'));
    for (const i of [0,1,2]) {
      const a = await click('[data-agent="'+i+'"]');
      const table = await p.evaluate(() => BINARY_GEAR_DEBUG.choiceTable);
      eq('K='+(j+1)+' all shell and input pairs for '+'ABC'[i],table,
        seq(8).map(s => seq(8).map(e => referenceChoice(s,e,a.layers))));
    }
    for (const input of [1,5]) {
      const s = await click('[data-push="'+input+'"]');
      eq('agents A, B, C',s.agents.map(a => [a.shell,...a.layers]),
        [[5,42,0,0],[5,43,0,0],[5,42,1,0]].map(a => a.slice(0,j+2)));
      const expected = s.agents.map(a => referenceChoice(5,input,a.layers));
      eq('deep choice input '+input,[s.balanced,s.choices],[input === 5,expected]);
      for (const i of [0,1,2]) {
        const agent = await click('[data-agent="'+i+'"]');
        eq('flip deep bit',agent.t,i);
        check('direction follows agent',(await p.innerText('#subtitle')).includes(expected[i] ? 'Right' : 'Left'));
        eq('action color follows agent',await p.locator('#readouts .key dd').evaluate(el => getComputedStyle(el).color),
          expected[i] ? 'rgb(255, 47, 208)' : 'rgb(25, 240, 255)');
      }
    }
  }
  await memoryClicks(p,'standalone');
  await geometry(p,'standalone K=3');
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
          const right = referenceChoice(5,5,layers);
          const action = right ? '1 (Right)' : '0 (Left)';
          eq(name+' K='+k+' u'+r+' b'+bit+' '+action,
            [s.layer,s.layers,s.choices[s.t],await button.getAttribute('aria-pressed'),await p.innerText('#subtitle')],
            [r,layers,right,String(Boolean(layers[r-1] & 2**bit)),'42 ⊕ '+layers.join(' ⊕ ')+' = '+word+' → '+action]);
        }
      }
    }
  }
  await click('[data-push="1"]');
  const pushed = await apply(p,'#ctlPanel [data-memory-bit="8"]');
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
    await materials(p,{outcome:reveal ? screen.magenta : screen.cyan,selection:screen.amber});
    await appearance(p,'en','disclosure '+reveal);
    for (const [i,[own,pred]] of [[false,false],[false,true],[true,false],[true,true]].entries()) {
      const s = await click('[data-case="'+i+'"]');
      const act = reveal ? !pred : own;
      eq(name+' disclosure '+reveal+' case '+i,[s.own,s.prediction,s.message,s.act,s.refuted],
        [own,pred,reveal ? pred : null,act,4]);
      eq(name+' visible act '+reveal+' case '+i,await p.innerText('#subtitle'),
        '(c,p)=('+Number(own)+','+Number(pred)+') · '+
          (reveal ? 'Disclosed → '+Number(act)+' ≠ '+Number(pred) : 'Hidden → '+Number(act)));
    }
  }
}

async function geometry(p, name) {
  const info = await p.evaluate(() => {
    const stage = document.querySelector('#stage'), box = stage.getBoundingClientRect();
    const rect = sel => stage.querySelector(sel).getBoundingClientRect();
    const handle = rect('#stageHandle'), head = rect('.hud-tl'), stops = rect('.hud-tr'), legend = rect('#legend');
    const top = Math.max(head.bottom,stops.bottom);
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
    const strip = stage.querySelector('.hud-tr#stops');
    const bounds = strip.getBoundingClientRect();
    const buttons = [...strip.querySelectorAll('button')].filter(el => el.getClientRects().length);
    const rows = [...document.querySelectorAll('main.center > *, footer.rail')].filter(el => el.getClientRects().length);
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
      stops:buttons.length, figure:TRV.figure, clipped, collision:collision(rows) || collision(buttons),
      fits:bounds.left >= box.left && bounds.right <= box.right && bounds.top >= box.top && bounds.bottom <= box.bottom &&
        (!TRV.figure || rows.every(el => el.getBoundingClientRect().bottom <= innerHeight+1)),
      type:getComputedStyle(stage).containerType,
      scroll:document.documentElement.scrollWidth-innerWidth,
      extent:Math.max(r-l,b-t)/Math.min(tmp.width,tmp.height),
      overlap: head.right > stops.left && head.top < stops.bottom && head.bottom > stops.top
        || top > handle.top || handle.bottom > legend.top || handle.left < box.left || handle.right > box.right,
      gap, clearance:Math.min(t+box.top-top,legend.top-box.top-b),
      area:[l,t,r,b], height:box.height
    };
  });
  eq(name+' size container',info.type,'size');
  check(name+' controls fit', info.stops > 0 &&
    !info.clipped.length && !info.collision && info.fits,JSON.stringify(info));
  check(name+' framed solid',info.extent >= .54 && info.height >= 220 && info.scroll <= 0,JSON.stringify(info));
  check(name+' HUD clearance',!info.overlap && info.clearance >= 0,JSON.stringify(info));
  check(name+' projected selection',info.gap !== null && info.gap < 2,JSON.stringify(info));
}

async function projectedHandle(p, i) {
  const frames = await p.evaluate(() => {
    const scene = TRV.solids[0], {yaw,pitch} = scene.cam;
    const canvas = document.querySelector('#stage canvas.solid-gl') || document.querySelector('#cv');
    const css = getComputedStyle(canvas), handle = document.querySelector('#stageHandle');
    const input = document.querySelector('#tick'), samples = [];
    for (const zoom of [1,2.6,1]) {
      scene.view([yaw,pitch,zoom],0);
      for (let t = 0; t <= Number(input.max); t++) {
        input.value = t;
        input.dispatchEvent(new Event('input', {bubbles:true}));
        paint.now();
        const {x,y} = scene.marks().find(m => m.key === 'selection');
        const {left,top,right,bottom} = canvas.getBoundingClientRect(), rect = handle.getBoundingClientRect();
        const inCanvas = x >= left && x <= right && y >= top && y <= bottom;
        const inside = inCanvas && y >= top + parseFloat(css.getPropertyValue('--inset-top')) &&
          y <= bottom - parseFloat(css.getPropertyValue('--inset-bottom'));
        const finite = Number.isFinite(x) && Number.isFinite(y);
        const visible = rect.width > 0 && rect.height > 0 && getComputedStyle(handle).visibility === 'visible';
        const gap = Math.hypot(rect.x+rect.width/2-x,rect.y+rect.height/2-y);
        const styleGap = Math.hypot(Number.parseFloat(handle.style.left) - (x-left),
          Number.parseFloat(handle.style.top) - (y-top));
        const actual = BINARY_GEAR_DEBUG.state.t;
        samples.push({zoom:scene.cam.zoom,t:actual,x,y,inCanvas,inside,visible,gap,styleGap,
          ok:finite && scene.cam.zoom === zoom && actual === t && handle.hidden === !inside &&
            (inside ? visible && gap < 2 && styleGap < .01 : !handle.getClientRects().length)});
      }
    }
    return samples;
  });
  const bad = frames.filter(f => !f.ok);
  check('card '+i+' handle follows the projected anchor at 1x, 2.6x and reset',
    !bad.length && frames.some(f => f.zoom === 1 && f.visible),JSON.stringify(bad));
  return frames.filter(f => f.zoom === 2.6);
}

async function handleBounds(p) {
  const result = await p.evaluate(() => {
    const h = document.querySelector('#stageHandle'), stage = document.querySelector('#stage');
    const canvas = stage.querySelector('canvas.solid-gl') || stage.querySelector('#cv');
    const w = canvas.clientWidth, height = canvas.clientHeight;
    const css = getComputedStyle(stage);
    const top = parseFloat(css.getPropertyValue('--inset-top'));
    const bottom = height - parseFloat(css.getPropertyValue('--inset-bottom'));
    const mid = (top + bottom) / 2;
    const edges = [[0,mid],[w,mid],[10,top],[10,bottom]];
    const outside = [[-.1,mid],[w+.1,mid],[10,top-.1],[10,bottom+.1],[NaN,mid],[10,Infinity]];
    function probe([x,y],depth = 0) {
      positionHandle([x,y,depth],top,bottom);
      return h.getClientRects().length ? [parseFloat(h.style.left),parseFloat(h.style.top)] : null;
    }
    try {
      return {
        overflow:[css.overflowX,css.overflowY],
        onEdge:edges.every(pt => probe(pt)?.every((n,j) => n === pt[j])),
        outside:outside.every(pt => probe(pt) === null),
        depth:[49,50,51,NaN,-Infinity].map(z => Boolean(probe([10,mid],z)))
      };
    } finally { paint.now(); }
  });
  eq('visible canvas edges inclusive, HUD bands and camera plane excluded',result,
    {overflow:['hidden','hidden'],onEdge:true,outside:true,depth:[true,false,false,false,false]});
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
  const keys = ['cyan', 'amber', 'magenta', 'violet', 'sigma', 'ink', 'void', 'stage', 'sheet', 'ok'];
  eq('Shared screen tokens and palette', await p.evaluate(keys => {
    const root = getComputedStyle(document.documentElement);
    return keys.map(key => [root.getPropertyValue('--tr-' + key).trim(),
      root.getPropertyValue(key === 'stage' ? '--stage-bg' : '--' + key).trim(), TRV.palette[key] ?? TRV.css('--tr-' + key)]);
  }, keys), keys.map(key => Array(3).fill(screen[key])));
  if (lang === 'en') {
    eq('no CJK in English '+i,await cjkLeftovers(p),[]);
    eq('English text, labels and tooltips '+i,await p.evaluate(() => [
      document.title,document.body.innerText,
      ...[...document.querySelectorAll('[aria-label],[title]')].flatMap(el => [el.getAttribute('aria-label'),el.title])
    ].filter(text => text && /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}　-〿＀-￯]/u.test(text))),[]);
  }
  const screenshot = await p.screenshot({ type: 'png' });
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
          sample ||= [j/4%cv.width,Math.floor(j/4/cv.width),...pixels.slice(j,j+4)];
        }
      }
      if (!ink || count) violations.push({canvas:cv.id || cv.className,ink,count,sample});
    }
    return violations;
  },screenshot.toString('base64'));
  eq('no green anywhere '+lang+i,bad,[]);
}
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

async function desktop(p) {
  await shellChecks(p,'close');
  const zoomed = [];
  check('standalone laboratory exposes comparison controls',await p.locator('#stage > #stops.hud-tr').isVisible());
  await handleBounds(p);
  eq('native control accents',await p.evaluate(() => [...new Set(
    [...document.querySelectorAll('button,input,select')].map(el => getComputedStyle(el).accentColor)
  )]),['rgb(255, 200, 61)']);
  eq('ordered presets',await p.locator('[data-preset]').evaluateAll(nodes => nodes.map(b => b.dataset.preset)),presets);
  eq('no Lean links',await p.locator('[data-lean-gid]').count(),0);
  T.check('Visible sidebar evidence matches the drawer without duplicate IDs', await p.evaluate(() => {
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
  eq('evidence classes',await p.locator('#drawer .lean').evaluateAll(nodes =>
    nodes.map(b => b.classList[1])),['num','model','argued','open']);
  for (const lang of ['zh','en']) {
    await apply(p,'[data-lang-set="'+lang+'"]');
    eq('index breadcrumb '+lang,await p.innerText('header .crumb[href="../"]'),
      lang === 'zh' ? '◂ 可视化索引' : '◂ VISUALIZATIONS');
    eq('ARIA '+lang,await p.locator('#stage').evaluate(el =>
      ['role','aria-label','data-aria-en','aria-keyshortcuts'].map(a => el.getAttribute(a))),
      ['region',lang === 'zh' ? '二进制齿轮三维实验' : 'Binary gears in three dimensions','Binary gears in three dimensions','Space a d w s + - r']);
    for (const i of seq(5)) {
      await selectionPlays(p,card(i),i);
      const s = await apply(p,'#tick',stillTicks[i]);
      eq(lang+' card '+i,s.card,presets[i]);
      await geometry(p,'desk '+lang+i);
      await appearance(p,lang,i);
      if (lang === 'zh' && i === 4) {
        for (const reveal of [0,1]) {
          await apply(p,'[data-reveal="'+reveal+'"]');
          const text = await p.innerText('#readouts');
          check('Chinese disclosure '+reveal,text.includes(reveal ? '公开 0' : '保密') && !/[A-Za-z]/.test(text),text);
        }
      }
      if (lang === 'en') {
        await interaction(p,i);
        zoomed.push(...await projectedHandle(p,i));
      }
    }
    await apply(p,'#infoBtn');
    check('drawer opens '+lang,await p.locator('#drawer #close:focus').isVisible());
    check('modal stays centered outside the lab '+lang,await p.locator('#drawer').evaluate(drawer => {
      const box = drawer.querySelector('.sheet').getBoundingClientRect();
      return !drawer.hidden && drawer.querySelector('.sheet[role=dialog][aria-modal=true]') && !drawer.closest('.app.lab') &&
        Math.abs(box.left + box.width/2 - innerWidth/2) < 1 && Math.abs(box.top + box.height/2 - innerHeight/2) < 1;
    }));
    const scale = await p.innerText('#drawer .model');
    check('MODEL scale '+lang,['2^116 ≈ 8.31 × 10^34','1.34 m',lang === 'en' ? 'Planck' : '普朗克'].every(x => scale.includes(x)),scale);
    check('OPEN calibration '+lang,(await p.innerText('#drawer .open')).includes(lang === 'en' ? 'Physical unit calibration' : '物理单位定标'));
    await appearance(p,lang,'drawer');
    await p.keyboard.press('Escape');
    check('drawer returns focus '+lang,await p.locator('#infoBtn:focus').isVisible());
  }
  check('maximum zoom covers visible, HUD-clipped and off-canvas anchors',
    zoomed.some(f => f.inside && f.visible) && zoomed.some(f => f.inCanvas && !f.inside && !f.visible) &&
    zoomed.some(f => !f.inCanvas && !f.visible));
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

const readClock = () => ({playing:clock.playing,t:clock.t});
async function selectionPlays(p,selector,i) {
  await p.evaluate(() => TRV.kit.pause());
  // Sample at the end of the click, before the first animation frame.
  await p.evaluate(() => document.addEventListener('click',() => {
    const {card,playing,h} = BINARY_GEAR_DEBUG.state;
    window.pickStart = {card,playing,t:clock.t,h};
  },{once:true}));
  check(selector+' advances',await playsAfter(p,() => p.click(selector),readClock));
  const start = await p.evaluate(() => window.pickStart);
  eq(selector+' starts immediately',[start.card,start.t,start.playing],[presets[i],0,true]);
  if (!i) eq('double throat at t=0',start.h,2730);
}

async function citedEntry() {
  const host = await T.newPage();
  const url = T.url(book,id,'?embed=1&preset='+presets[0]);
  const article = T.origin+'/article';
  await host.route(article,route => route.fulfill({contentType:'text/html',
    body:'<!doctype html><div style="height:120vh"></div><iframe width="740" height="500" src="'+url+'"></iframe>'}));
  await host.goto(article);
  const frame = host.frames()[1];
  await settle(frame);
  eq('cited figure below the fold waits at zero',await frame.evaluate(readClock),{playing:false,t:0});
  check('scrolling the figure into view starts its clock',await playsAfter(frame,
    () => host.locator('iframe').scrollIntoViewIfNeeded(),readClock));
  await host.close();
}

async function offscreenClock(p) {
  await apply(p,'#tick',2);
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

async function switches(p) {
  const click = selector => apply(p,'#stops '+selector);
  eq('switches in high-to-low order',await p.locator('#ctlPanel [data-bit]').evaluateAll(
    buttons => buttons.map(b => +b.dataset.bit)),seq(12).reverse());
  for (const h of [0,42,2715,4095,2730]) {
    const s = await click('[data-h="'+h+'"]');
    eq('sample '+h,[s.h,await p.innerText('#bits').then(t => t.replace(/\s/g,''))],
      [h,h.toString(2).padStart(12,'0')]);
  }
  let h = 2730;
  for (const i of seq(12).reverse()) {
    const selector = '[data-bit="'+i+'"]';
    const s = await apply(p,selector);
    h ^= 2**i;
    eq('pointer bit '+i,[s.h,s.stage,s.playing,await p.locator('#stage:focus').count(),await p.getAttribute(selector,'aria-pressed')],
      [h,2,false,1,String(Boolean(h & 2**i))]);
  }
  await p.locator('[data-bit="0"]').press('Enter');
  eq('keyboard bit keeps focus',[await p.locator('[data-bit="0"]:focus').count(),(await state(p)).h],[1,h^1]);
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
  const cover = await T.open(book,id,'?thumb=1&lang=en',{viewport:{width:1280,height:720}});
  await settle(cover);
  eq('cover opens at still',await cover.evaluate(() => [clock.t,clock.playing,BINARY_GEAR_DEBUG.state.h]),[2,false,2730]);
  await cover.evaluate(() => window.TRV_THUMB());
  await appearance(cover,'en','cover');
  await cover.context().close();
  for (const lang of ['zh','en']) {
    const phone = await T.open(book,id,'?lang='+lang,{viewport:{width:390,height:844},reducedMotion:'reduce'});
    for (const i of seq(5)) {
      await phone.locator(card(i)).evaluate(button => button.click());
      await settle(phone);
      eq('reduced motion '+lang+i,await phone.evaluate(readClock),{playing:false,t:stillTicks[i]});
      await geometry(phone,'phone '+lang+i);
      await appearance(phone,lang,'phone '+i);
      for (const width of [360,334]) {
        await phone.setViewportSize({width,height:500});
        await settle(phone);
        await geometry(phone,'standalone '+lang+width+i);
      }
      await phone.setViewportSize({width:390,height:844});
    }
    await phone.context().close();
    for (const [i,preset] of presets.entries()) {
      const frame = await T.open(book,id,'?embed=1&lang='+lang+'&preset='+preset,{viewport:{width:334,height:500}});
      await settle(frame);
      const initial = await frame.evaluate(readClock);
      check('cited figure shows comparison controls '+lang+i,await frame.locator('#stage > #stops.hud-tr button:visible').first().isVisible());
      check('visible figure starts '+lang+i,initial.playing,JSON.stringify(initial));
      await frame.evaluate(() => TRV.kit.pause());
      if (i === 1 && lang === 'en') {
        for (const [t,long] of [0,1,3,7,6,4,0,1].entries()) {
          await apply(frame,'#tick',t);
          const short = t % 2 ? 5 : 2;
          eq('cited ring positions at step '+t,(await frame.locator('#legend span').allTextContents()).slice(0,2),
            ['Period 6 · '+long,'Period 2 · '+short]);
          await materials(frame,{['ring'+long]:screen.ink,['ring'+short]:screen.ink});
        }
      }
      for (const [width,height] of [[1440,900],[390,844],[360,500],[334,500]]) {
        await frame.setViewportSize({width,height});
        await settle(frame);
        eq('embed '+lang+width+i,(await state(frame)).card,preset);
        await geometry(frame,'embed '+lang+width+i);
        eq('cited figure rows '+lang+width+i,await frame.evaluate(() => {
          const rows = sel => getComputedStyle(document.querySelector(sel)).gridTemplateRows.split(' ').length;
          return [rows('.app.lab'),rows('main.center'),...Array.from(document.querySelectorAll('main.center > *'))
            .filter(el => el.getClientRects().length).map(el => el.id)];
        }),[2,2,'stage','tour']);
        check('figure fits '+lang+width+i,await frame.evaluate(() =>
          TRV.figure && document.documentElement.scrollHeight <= innerHeight && document.querySelector('footer.rail').getBoundingClientRect().bottom <= innerHeight+1));
      }
      await appearance(frame,lang,'figure '+i);
      if (lang === 'en' && i === 0) {
        await selectionPlays(frame,'[data-tour="next"]',1);
        await selectionPlays(frame,'[data-tour="prev"]',0);
        await offscreenClock(frame);
      }
      await frame.context().close();
      const still = await openStill(T,book,id,preset,lang);
      const s = await state(still);
      eq('still '+lang+i,[s.card,s.t,s.playing],[preset,stillTicks[i],false]);
      await stillCaption(still,lang,i,s);
      await appearance(still,lang,'still '+i);
      await still.context().close();
    }
  }
}

async function offscreenPreset(early) {
  const p = await T.newPage();
  await p.setViewportSize({width:334,height:500});
  await p.emulateMedia({reducedMotion:early ? 'reduce' : 'no-preference'});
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
    [selected.card, await p.evaluate(readClock), ...await renderer()],
    [preset, {t:early ? 1 : 0,playing:false}, true, true, contexts+1, 0]);
  const refreshed = await retained();
  check('retained frame changes with preset '+early,refreshed !== before);
  await appearance(p,'en','refreshed '+early);
  const enter = () => stage.evaluate(el => el.scrollIntoView({ block: 'start' }));
  if (early) {
    await p.locator('#tick').evaluate(input => {
      input.value = '2';
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await settle(p);
    eq('Offscreen clock changes state without recreating WebGL',
      [(await state(p)).t, ...await renderer()], [2, true, true, contexts+1, 0]);
    await enter();
  } else {
    check('pending card starts and advances on entry',await playsAfter(p,enter,readClock));
    await p.evaluate(() => TRV.kit.pause());
  }
  check('Stage re-enters the viewport', await intersection());
  await settle(p);
  const resumed = await state(p);
  eq('One context resumes the latest preset and clock',
    [resumed.card, resumed.playing, ...await renderer()], [preset, false, false, false, contexts+2, 1]);
  if (early) eq('manual seek retained on entry',resumed.t,2);
  await appearance(p,'en','resumed '+early);
  await p.locator('#tick').evaluate((input,t) => {
    input.value = t;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  },selected.t);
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
  publication();
  await stageFirstChecks(T,book,id,{solid:{preset:presets[2]}});
  await citedEntry();
  await offscreenPreset(true);
  await offscreenPreset(false);
  const page = await T.open(book,id,'?lang=en',{viewport:{width:1440,height:900}});
  await settle(page);
  const initial = await state(page);
  eq('standalone opens paused at the declared still',
    [initial.card,initial.stage,await page.evaluate(readClock),initial.h,await page.inputValue('#word')],
    [presets[0],stillTicks[0],{playing:false,t:stillTicks[0]},2730,'2730']);
  await appearance(page,'en','initial load');
  check('visible dyadic benchmark',(await page.innerText('#readouts')).includes('2^116 ≈ 8.31 × 10^34'));
  await math(page);
  await desktop(page);
  await page.context().close();
  await frames();
  check('no browser errors',T.errors.length === 0,T.errors.join('\n'));
} catch (e) {
  check('browser suite completes',false,e.stack || String(e));
}
await T.finish();
