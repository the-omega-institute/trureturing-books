import { readFileSync } from 'node:fs';
import { isDeepStrictEqual as same } from 'node:util';
import { session, stageFirstChecks, stageView, settle, openStill, solidPixels } from '../../../../tools/node/viz-testkit.mjs';

const screen = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8')).screen;
const book = 'quantum-geometry', id ='punctured-3x21-wormhole42-polar-duality-sandbox';
const chapter = 'ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.md';
const cards = [
  'cartesian-2x2cubed-to-polar-3x21-starburst',
  'nine-chair7-luban-collar-and-aperture-squeeze',
  'catalan-2cubed-plus-1-equals-3squared-matrix',
  'recursive-42-wormhole-telescope-0x0aaa',
  'dual-aperture-and-polar-representation-matrix'
];
const stops = [1, 1, 1, 1, 0];
const T = await session(), { page, check } = T;
const state = p => p.evaluate(() => window.WORMHOLE_DEBUG.state);
const range = n => Array.from({ length: n }, (_, i) => i);
const words = range(64), occupied = words.filter(w => w !== 42);
const sorted = a => [...a].sort((x, y) => x - y);
const coord = w => [w & 3, w >> 2 & 3, w >> 4];
const mask = cells => cells.reduce((bits, w) => bits | (1n << BigInt(w)), 0n);
const close = (a,b) => Math.abs(a-b) < 1e-8;
const readings = () => page.locator('#readouts dd').allTextContents();
async function checkTier(label,expected) {
  const badge = page.locator('#readoutTier');
  check(label+' labels readouts '+expected,await badge.isVisible() && await badge.innerText()===expected);
}

async function checkReadouts(p, label) {
  const { heroes, details } = await p.locator('#readouts').evaluate(rows => {
    const heroes = rows.querySelectorAll('.key dd').length;
    return { heroes, details: rows.querySelectorAll('dd').length - heroes };
  });
  check(label+' has '+heroes+' hero and '+details+' detail rows', heroes === 1 && details <= 6);
}

async function checkReadoutColors(i) {
  for (const lang of ['zh','en']) {
    await click('[data-lang-set="'+lang+'"]');
    await checkTier(lang+' '+cards[i],i===3?'NUM / MODEL':'NUM');
    for (const k of i===3 ? [0,1,2] : [0]) {
      if (i===3) await slide(k/2);
      const level = ['cy','vi','mg'][k];
      const expected = [
        ['ik','am','ik','ik','ik','ik'],
        ['ik','ik','mg','ik'],
        ['vi','cy','cy','cy','vi','mg','mg'],
        [level,level,level,'ik','ik'],
        ['am','cy','vi','cy','vi']
      ][i];
      const {colors,quiet} = await page.evaluate(() => {
        const probe = document.createElement('i');
        document.body.append(probe);
        const names = ['cy','vi','mg','am','ik'];
        const palette = names.map(c=>{
          probe.className='sw '+c;
          return getComputedStyle(document.querySelector('#legend .'+c) || probe).backgroundColor;
        });
        probe.remove();
        const colors = [...document.querySelectorAll('#readouts dd')].map(el=>
          names[palette.indexOf(getComputedStyle(el.querySelector('b') || el).color)]);
        const observer = new MutationObserver(()=>{});
        observer.observe(document.querySelector('#readouts'),{childList:true,characterData:true,subtree:true});
        TRV.kit.flush();
        const quiet = observer.takeRecords().length===0;
        observer.disconnect();
        return {colors,quiet};
      });
      const label = lang+' '+cards[i]+(i===3?' L'+k:'');
      check(label+' maps hero and details to their colours',same(colors,expected),JSON.stringify(colors));
      check(label+' leaves live readouts untouched on redraw',quiet);
    }
  }
}

// Observe one redraw at the renderer boundary. The persisted marks omit their colours.
async function checkBeads(p, label, s) {
  const { beads, selected, colors, clear } = await p.evaluate(() => {
    const sc = TRV.solids[0], { bead, ring } = sc, P = TRV.palette;
    const beads = {}, selected = [], radii = {};
    sc.bead = (point, style) => {
      const w = style.key === 'focus' ? 42 : style.key;
      beads[w] = [point,style.color];
      radii[w] = style.r / sc.unit;
      bead(point,style);
    };
    sc.ring = (point, style) => {
      if (style.color === P.amber && style.alpha>0 && style.alpha<1) selected.push(point);
      ring(point,style);
    };
    try { TRV.kit.flush(); } finally { sc.bead = bead; sc.ring = ring; }
    const clear = !sc.marks().find(m => m.key === 'focus').hidden &&
      Object.keys(beads).every(w => radii[w] > 0 && (w === '42' ||
        Math.hypot(...beads[w][0]) + 1e-8 >= radii[w] + radii[42]));
    return {beads, selected, clear, colors:[P.cyan,P.violet,P.magenta,P.ink]};
  });
  if (s.id === cards[3]) {
    check(label+' draws each telescope level in its own colour around white 42',
      same(beads[42],[[0,0,0],colors[3]]) && range(3).every(k=>occupied.every(w=>
        beads[k+'-'+w]?.[1] === colors[k])));
    check(label+' draws the selected level at the focus and orders the other planes by depth',
      range(3).every(k=>occupied.every(w=>{
        const point = beads[k+'-'+w][0];
        return Math.sign(point[1])===Math.sign(k-s.level) && (k!==s.level || same(point,s.positions[w]));
      })));
    return;
  }
  const polar = s.id === cards[0], expected = [];
  expected[42] = [s.positions[42],colors[3]];
  (polar ? s.rays : s.chairs).forEach((group,i) => group.forEach((w,j) => {
    expected[w] = [s.positions[w],colors[polar ? j : i < 7 ? 0 : i-6]];
  }));
  check(label+' draws all 64 sites in their semantic colours', same(words.map(w => beads[w]),expected));
  if (polar) check(label+' marks the selected triple with translucent amber rings',same(selected,s.rays[s.ray].map(w=>s.positions[w])));
  if (s.id === cards[2]) check(label+' keeps 42 visible at the origin and clear of the chairs',clear && s.positions[42].every(v=>v===0));
}

async function checkCaption(p, lang, i, mode, s) {
  const label = lang+' '+mode+' '+cards[i], zh = lang === 'zh';
  check(label+' exposes camera controls only for interactive solids',
    await p.locator('#cameraToggle').isVisible()===(mode==='embed' && i!==4));
  const { hud } = await stageView(p,'#stage',mode === 'embed');
  const text = await p.locator('#stage :is(#hudBig, #hudSub, #legend > span)').evaluateAll(els =>
    els.filter(el => el.checkVisibility({checkOpacity:true, checkVisibilityCSS:true})).map(el => el.innerText));
  check(label+' opens with unclipped labels', s.id === cards[i] && close(s.t,stops[i]) && !s.playing &&
    !hud.length, hud.join(' | '));
  if (i === 0) {
    const group = s.rays[s.ray];
    checkStar(s,label);
    if (mode==='embed') {
      const note = p.locator('#tour .tour-note');
      check(label+' shows XOR 42 in the visible tour note',await note.isVisible() &&
        (await note.innerText()).includes(zh?'异或总得 42':'XORs to 42') &&
        await note.evaluate(el=>el.scrollHeight<=el.clientHeight+1 && el.getBoundingClientRect().bottom<=innerHeight));
    }
    check(label+' shows the selected orbit and its fixed XOR', s.positions[42].every(v => v === 0) &&
      text.includes([...group,group[0]].join(' → ')) && text.some(t => t.includes(zh ? '定点 42' : 'Fixed 42')) &&
      group.reduce((a,b)=>a^b) === 42 && await p.locator('#readouts .key dd').textContent() === '42');
  } else if (i === 1) {
    const pitch = s.positions[1][0] - s.positions[0][0];
    check(label+' returns the collar to the cube around 42', same(s.aperture,[42]) &&
      pitch > 0 && words.every(w => coord(w).every((d,j) => close(s.positions[w][j], (d-2)*pitch))) &&
      text.includes((zh ? '窗口' : 'Aperture')+' · 63 + 1') &&
      text.includes((zh ? '领圈' : 'Collar')+' 7/7') && text.includes('42'), text.join(' | '));
  } else if (i === 2) {
    checkSquare(s,label);
    check(label+' shows the punctured square factorization',
      text.some(t=>t.includes('2³ + 1 = 3²')) && text.includes('(2³)² − 1² = (2³−1)(2³+1)'));
  } else if (i === 3) {
    check(label+' keeps the telescope between the address and legend', await p.evaluate(() => {
      const rect = selector => document.querySelector(selector).getBoundingClientRect();
      const canvas = rect('#cv');
      return canvas.height > 0 && canvas.top >= rect('.hud-tl').bottom && canvas.bottom <= rect('#legend').top;
    }));
    const address = zh ? '单字 · 10 层 · 60 位' : '1 word · 10 levels · 60 bits';
    const chain = zh ? '10 枚 u64 组成的链 · 63×10 + 1 = 631 个活跃位' : '10-word u64 chain · 63×10 + 1 = 631 active bits';
    check(label+' pairs the address with the active channel count', text.some(t =>
      t.includes(address+' · 0x0AAAAAAAAAAAAAAA') && t.includes(chain)), text.join(' | '));
  } else {
    await checkTable(p,label,s,lang);
    check(label+' compares both 4096 splits on the first row',
      text.includes(zh ? '分解' : 'Split') &&
      text.some(t => t.includes('73×56+8=4096 · 20 '+(zh ? '层八进制' : 'octal levels'))) &&
      text.some(t => t.includes('3×1365+1=4096 · 10 '+(zh ? '层 64 进制' : 'base-64 levels'))), text.join(' | '));
  }
  if (i!==4) await checkBeads(p,label,s);
}

async function click(selector) {
  await page.locator(selector).click();
  await settle(page);
}
async function slide(value, selector = '#now', p = page) {
  await p.locator(selector).evaluate((el, n) => {
    el.value = String(n);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  await settle(p);
  return state(p);
}

// Work directly on the three high and low bit planes of the raw address.
// R maps the high bits to inverted lows and their parity with the lows to highs.
function rotate(w) {
  const lo = w & 21, hi = w >> 1 & 21;
  return (hi ^ 21) | ((hi ^ lo) << 1);
}
function verifyModel(s) {
  check('21 orbits cover the punctured word exactly once',
    s.rays.length === 16 + 4 + 1 && same(sorted(s.rays.flat()), occupied));
  check('phase order matches the bit-plane rotation on all rays',
    s.rays.every(r => r.length === 3 && r.every((w,i) => rotate(w) === r[(i+1)%3])));
  check('first orbit runs through 0, 21, 63', same(s.rays[0], [0,21,63]));
  check('each ray starts at phase 10, followed by 11 and 01', s.rays.every(r =>
    same(r.map(w => coord(w ^ 42).find(Boolean)), [2,3,1])));
  const step = w => s.rotation[w];
  check('production rotation has only 42 as its fixed point', same(words.filter(w => step(w) === w), [42]));
  check('period and XOR for 64/64 addresses', words.every(w =>
    step(step(step(w))) === w && (w ^ step(w) ^ step(step(w))) === 42));

  // Independent construction from the eight 2×2×2 windows and the central cube.
  const central = words.filter(w => coord(w).every(d => d === 1 || d === 2));
  const windows = range(8).map(k => words.filter(w => coord(w).every((d,j) => (d >= 2) === !!(k & (1 << j)))));
  const pieces = windows.slice(0,7).map(a => a.filter(w => !central.includes(w)));
  pieces.push(central.filter(w => w !== 42), windows[7].filter(w => w !== 42));
  check('nine seven-site chairs, pairwise disjoint', s.chairs.length === 9 &&
    s.chairs.every(a => a.length === 7) && same(sorted(s.chairs.flat()), occupied));
  check('seven corner cuts, central chair and high collar', same(s.chairs.map(sorted), pieces));
  check('§38.50.1 physical X, Y and Z chair masks', same(
    [[1,6,0],[2,5,7],[4,3,8]].map(row => mask(row.flatMap(i => s.chairs[i]))),
    [0x33003100009F00FFn,0x00CC02EC37603300n,0xCC33C813C800CC00n]));
  check('the two opposing chairs share precisely the missing vertex',
    same(central.filter(w => windows[7].includes(w)), [42]) &&
    mask(s.chairs.flat()) === BigInt.asUintN(64, ~(1n << 42n)));
  check('octree window is the ninth chair plus bit 42',
    BigInt(s.mask) === 0xCC00CC0000000000n && mask([...s.chairs[8],42]) === BigInt(s.mask));

  const cube = 2**3, phase = 2*2-1, points = cube*cube-1;
  check('Catalan counts and lifted ray count', same(s.values,
    [phase,cube-1,phase**2,points/phase,points,cube**2+1,(cube**4-1)/phase]));
  let address = 0, size = 1;
  for (const k of range(3)) {
    address = address*64 + 42;
    size *= 64;
    const l = s.levels[k];
    check('recursive address and ray count L'+k, l.focus === address && Number(l.hex) === address &&
      l.size === size && 3*l.rays + 1 === size);
  }
  check('ten six-bit slots and the foveated chain',
    s.word === '0x0AAAAAAAAAAAAAAA' && BigInt(s.word).toString(2) === '101010'.repeat(10) &&
    s.chain === 10*63+1);
  check('both apertures account for the same 4096 addresses',
    73*s.chairs.slice(0,8).flat().length + s.chairs[8].length + 1 === s.levels[1].size &&
    3*s.levels[1].rays + 1 === 4096);
  check('three independent 3 + 9 + 9 spatial channels', same(s.channels,range(3).map(() => [3,9,9])));
  check('all 63 spatial slots invert to their original word', s.spatial[42] === null && occupied.every(w => {
    const [i,slot] = s.spatial[w], d = [0,0,0];
    if (slot < 3) d[i] = slot+1;
    else if (slot < 12) {
      d[(i+1)%3] = Math.floor(slot/3);
      d[(i+2)%3] = 1 + slot%3;
    } else {
      d[0] = Math.floor(slot/3)-3;
      d[1] = 1 + slot%3;
      d[2] = 1 + (i-d[0]-d[1]+8)%3;
    }
    return same(d, coord(w ^ 42));
  }));
  check('ten consecutive self-mapped root visits', same(s.rootVisits,range(10).map(() => 'root')));
  check('five dimensions compare both apertures and both coordinates',
    s.matrix.length === 5 && s.matrix.every(r => r.length === 5 && r.every(Boolean)) &&
    same(s.matrix[0].slice(1), ['56+8','63+1','(2×2)³','3×21+1']) &&
    same(s.matrix[3].slice(1), ['8','1','4³','16+4+1']));
}

function checkStar({positions:star,rays},label) {
  const unit = p => p.map(x => x / Math.hypot(...p));
  check(label+' has 21 ordered triples covering the punctured word', rays.length === 21 &&
    same(sorted(rays.flat()),occupied) && rays.every(r => r.length === 3 &&
      same(r.map(w => coord(w ^ 42).find(Boolean)), [2,3,1]) &&
      r.every((w,i) => rotate(w) === r[(i+1)%3])));
  check(label+' has three ordered beads along each ray', rays.every(r => r.slice(1).every((w,j) =>
    Math.hypot(...star[w]) > Math.hypot(...star[r[j]]) &&
    unit(star[w]).every((x,d) => close(x,unit(star[r[0]])[d])))));
  check(label+' has 21 distinct directions', new Set(rays.map(r => unit(star[r[0]]).map(x => x.toFixed(6)).join())).size === 21);
}

async function polar() {
  const box = (await slide(0)).positions;
  const half = (await slide(.5)).positions;
  const { positions: star, rays } = await slide(1);
  const pitch = box[1][0] - box[0][0];
  check('a Cartesian box of four points on each axis', pitch > 0 && words.every(w =>
    coord(w).every((d,j) => close(box[w][j], (d-2)*pitch))));
  check('64 distinct sites, with 42 locked at the focus throughout',
    [box,half,star].every(a => a.length === 64 && new Set(a.map(p => p.join())).size === 64 &&
      a[42].every(v => v === 0)));
  check('the same addresses traverse the morph', occupied.every(w =>
    half[w].every((v,j) => close(2*v, box[w][j]+star[w][j]))));
  checkStar({positions:star,rays},'Live starburst');
  for (const lang of ['zh','en']) {
    await click('[data-lang-set="'+lang+'"]');
    for (const i of [20,7,0]) {
      const s = await slide(i+1, '#ray'), group = rays[i];
      const n = String(i+1);
      check(lang+' ray '+n+' updates both controls, the orbit and XOR', s.ray === i &&
        await page.locator('#ray').inputValue() === n &&
        await page.locator('#rayNumber').textContent() === n &&
        await page.locator('#rayHandle').getAttribute('aria-valuenow') === n &&
        (await readings())[0] === '42' && await page.locator('#hudSub').textContent() === [...group,group[0]].join(' → '));
    }
  }
  await click('#rew');
  check('rewind restores the Cartesian coordinates', same((await state(page)).positions, box));
  check('selected ray has an amber projected keyboard handle',
    await page.locator('#rayHandle').isVisible() &&
    await page.locator('#rayHandle').getAttribute('aria-valuenow') === String((await state(page)).ray + 1) &&
    await page.locator('#rayHandle').evaluate(el => {
      const sample = document.createElement('span');
      sample.style.color = 'var(--amber)';
      el.append(sample);
      const matches = getComputedStyle(el).borderTopColor === getComputedStyle(sample).color;
      sample.remove();
      return matches;
    }));
  await page.locator('#rayHandle').focus();
  await page.keyboard.press('ArrowRight');
  await settle(page);
  check('handle keyboard changes the selected ray',
    (await state(page)).ray === 1 && await page.locator('#rayHandle').getAttribute('aria-valuenow') === '2' &&
    await page.locator('#ray').inputValue() === '2');
  await slide(1);
  await page.evaluate(() => TRV.solids[0].view([.35,1],0));
  await settle(page);
  const bead = w => page.evaluate(w => TRV.solids[0].marks().find(m => m.key === String(w)), w);
  const h = await page.locator('#rayHandle').boundingBox(), from = await bead(rays[1][2]), to = await bead(rays[7][2]);
  check('handle tracks the projected bead after camera rotation',
    Math.hypot(h.x+h.width/2-from.x,h.y+h.height/2-from.y) < 2);
  await page.mouse.move(from.x,from.y);
  await page.mouse.down();
  const captured = await page.locator('#rayHandle').evaluate(el=>el.hasPointerCapture(1));
  await page.mouse.move(to.x,to.y,{steps:5});
  const dragged = (await state(page)).ray;
  await page.mouse.up();
  await settle(page);
  check('drag capture updates the slider without a second pick on release', captured && dragged === 7 &&
    await page.locator('#ray').inputValue() === '8' &&
    await page.locator('#rayHandle').getAttribute('aria-valuenow') === '8');
}

async function checkOpenCells(p,lang,embedded) {
  const area = p.locator(embedded ? '#stage #figureStatus' : '.side [aria-live="polite"] #openCells');
  for (const [t,list] of [[0,'42, 43, 46, 47, 58, 59, 62, 63'],[.5,'42, 43, 46, 47'],[1,'42']]) {
    await slide(t,'#now',p);
    const expected = (lang==='zh' ? '剩余开孔' : 'Open cells')+' · '+list;
    const tree = await area.ariaSnapshot();
    check(lang+' '+(embedded?'figure':'readout')+' exposes exactly '+list+' at λ='+t,
      await area.textContent()===expected && tree.includes(expected) &&
      (embedded ? tree.includes('status') : await area.isVisible()),tree);
  }
}

async function checkWhiteFocus(p,label) {
  const sample = await p.evaluate(()=>{
    TRV.kit.flush();
    const sc = TRV.solids[0], mark = sc.marks().find(m=>m.key==='focus');
    const canvas = sc.el.querySelector('.solid-gl');
    const box = canvas.getBoundingClientRect();
    const x = Math.floor((mark.x-box.left)*canvas.width/box.width);
    const y = Math.floor((mark.y-box.top)*canvas.height/box.height);
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.drawImage(canvas,x-2,y-2,5,5,0,0,5,5);
    const data = ctx.getImageData(0,0,5,5).data;
    let white = 0;
    for (let i=0;i<data.length;i+=4) {
      const [r,g,b,a] = data.subarray(i,i+4);
      if (a>220 && Math.min(r,g,b)>190 && Math.max(r,g,b)-Math.min(r,g,b)<45) white++;
    }
    return {hidden:mark.hidden,white,center:[...data.slice(48,52)]};
  });
  check(label+' renders white 42 at the projected focus',!sample.hidden && sample.white>=13,JSON.stringify(sample));
}

async function puzzle() {
  for (const lang of ['zh','en']) {
    await click('[data-lang-set="'+lang+'"]');
    const crumb = page.locator('header').getByRole('link',{name:lang==='zh'?'◂ 可视化索引':'◂ Visualizations',exact:true});
    check(lang+' names the visualization index',await crumb.isVisible() && await crumb.getAttribute('href')==='../');
    await checkOpenCells(page,lang,false);
  }
  const stops = [];
  for (const [t,n] of [[0,8],[.5,4],[1,1]]) {
    const s = await slide(t);
    stops.push(s);
    await checkBeads(page,'Chairs at '+t,s);
    await checkWhiteFocus(page,'Chairs at '+t);
    const strip = await page.locator('#plot').evaluate(cv => {
      const ctx = cv.getContext('2d');
      const colors = [...document.querySelectorAll('#legend .sw')].map(el =>
        getComputedStyle(el).backgroundColor.match(/\d+/g).map(Number));
      const pixels = Array.from({length:64},(_,w) => {
        const x = (12+(w+.39)*(cv.clientWidth-24)/64)*cv.width/cv.clientWidth;
        return [...ctx.getImageData(x,cv.height/3,1,1).data];
      });
      return {colors,pixels};
    });
    const collar = words.filter(w => coord(w).every(d=>d>=2) && w!==42);
    const open = [42,...collar.slice(0,n-1)];
    check('Chair strip at '+t+' preserves four colours and shows '+n+' openings',
      same(s.aperture,open) && words.every(w => {
        const i = w===42 ? 3 : collar.includes(w) ? 2 : coord(w).every(d=>d===1 || d===2) ? 1 : 0;
        const rgba = strip.pixels[w];
        return strip.colors[i].every((v,j)=>Math.abs(rgba[j]-v)<=3) &&
          (i===2 && open.includes(w) ? rgba[3]>0 && rgba[3]<128 : rgba[3]===255);
      }));
  }
  const [wide,exploded,closed] = stops;
  check('the initial eight open sites are the high octant',
    mask(wide.aperture) === 0xCC00CC0000000000n && wide.aperture.length === 8);
  check('the collar closes only its own sites', exploded.aperture.length < 8 &&
    exploded.aperture.length > 1 && exploded.aperture.includes(42) &&
    exploded.aperture.every(w => wide.aperture.includes(w)) && same(closed.aperture,[42]));
  check('the collar moves out, then meets the center', !same(exploded.positions,wide.positions) &&
    wide.positions.every((p,w) => p.every((v,j) => close(v,closed.positions[w][j]))));
  check('the final hero counts 63 assigned sites and one opening', (await readings())[0] === '63 + 1');
}

function checkSquare(square,label) {
  check(label+' has nine seven-site pieces',square.chairs.length === 9 &&
    square.chairs.every(a => a.length === 7) && same(sorted(square.chairs.flat()), occupied));
  // Recover the nine box centers without assuming which chair occupies which row.
  const bounds = square.chairs.map(a => [0,1,2].map(j => {
    const coords = a.map(w => square.positions[w][j]);
    return (Math.min(...coords)+Math.max(...coords))/2;
  }));
  const distinct = a => new Set(a.map(x => x.toFixed(5))).size;
  check(label+' has nine separate centers forming three rows of three', [0,1,2].every((j) =>
    distinct(bounds.map(p => p[j])) === [3,1,3][j]) &&
    new Set(bounds.map(p => p.map(x => x.toFixed(5)).join())).size === 9);
  const byRow = occupied.slice().sort((a,b) => square.positions[a][2] - square.positions[b][2]);
  check(label+' rows reproduce the three chapter masks', same(
    [0,21,42].map(start => mask(byRow.slice(start,start+21))),
    [0x33003100009F00FFn,0x00CC02EC37603300n,0xCC33C813C800CC00n]));
}

async function catalan() {
  for (const t of [0,.338,.5]) await checkBeads(page,'Square at '+t,await slide(t));
  const square = await slide(1);
  await checkBeads(page,'Square at 1',square);
  checkSquare(square,'Live square');
  const symbols = await readings();
  check('bare factors before multiplication', ['2×2−1','2³−1','2³+1','(2³)²+1'].every(v => symbols.includes(v)));
  await click('#decimal');
  await checkReadouts(page, 'Decimal chair array');
  check('the decimal lens evaluates all seven expressions', same(sorted((await readings()).map(Number)), [3,7,9,21,63,65,1365]));
  check('notation leaves the arrangement unchanged', same((await state(page)).positions,square.positions));
  await click('#bare');
  check('powers can be restored', same(await readings(),symbols));
  for (const id of ['decimal','bare']) {
    const button = page.locator('#'+id);
    await button.press('Space');
    await settle(page);
    const chosen = await state(page);
    check(id+' keyboard activation keeps button focus', !chosen.playing && chosen.decimal === (id==='decimal') &&
      await button.evaluate(el=>document.activeElement===el));
    await click('#'+id);
    const released = await page.evaluate(()=>document.activeElement.id==='stage');
    await page.keyboard.press('Space');
    check(id+' pointer activation hands Space to playback',released && (await state(page)).playing);
    await page.keyboard.press('Space');
    await settle(page);
  }
}

async function telescope() {
  for (const [k,hex] of ['0x2A','0xAAA','0x2AAAA'].entries()) {
    const s = await slide(k/2);
    await checkBeads(page,'Telescope L'+k,s);
    check('the focal address is visible at L'+k, s.level === k &&
      (await readings())[0] === String(Number(hex)) && (await page.locator('#hudSub').textContent()).includes(hex));
    check('L'+k+' shows a fresh cell around the origin', s.positions[42].every(x => x === 0) &&
      new Set(s.positions.map(p => p.join())).size === 64);
  }
}

async function checkTable(p,label,s,lang) {
  const table = p.getByRole('table',{name:lang==='zh'?'窗口与坐标':'Apertures and coordinates'});
  const columns = lang==='zh'?['对照项','宽窗','针孔','直角','极坐标']:['Aspect','Wide','Pinhole','Box','Polar'];
  const layout = await table.evaluate(el => {
    const box = el.getBoundingClientRect(), stage = el.closest('#stage').getBoundingClientRect();
    const data = [...el.tBodies[0].rows].map(tr=>[...tr.cells].map(c=>c.textContent));
    return {data, fits:box.left>=stage.left && box.right<=stage.right &&
      box.top>=document.querySelector('.hud-tl').getBoundingClientRect().bottom &&
      box.bottom<=document.querySelector('#legend').getBoundingClientRect().top &&
      [...el.querySelectorAll('th,td,button')].every(c=>c.scrollWidth<=c.clientWidth+1 && c.scrollHeight<=c.clientHeight+1)};
  });
  check(label+' exposes five comparisons under scoped headers',same(layout.data,s.matrix) &&
    same(await table.getByRole('columnheader').allTextContents(),columns) &&
    await table.locator('thead th[scope=col]').count()===5 && await table.locator('tbody th[scope=row]').count()===5 &&
    await table.getByRole('rowheader').count()===5 && await table.getByRole('cell').count()===20 &&
    await table.getByRole('button').count()===5);
  check(label+' compares units, indices and group counts',same(layout.data.slice(1,4),[
    lang==='zh'?['基本组','卦限','单点','位对','射线']:['Unit','Octant','Point','Pair','Ray'],
    [lang==='zh'?'定位':'Index','x,y,z ≥ 2','w = 42','x,y,z',lang==='zh'?'方向·相位':'Ray·phase'],
    [lang==='zh'?'分组数':'Groups','8','1','4³','16+4+1']
  ]));
  check(label+' keeps the table between the title and legend',layout.fits);
}

async function comparison() {
  const s = await state(page);
  const table = page.getByRole('table');
  check('the native comparison table replaces the canvas',
    await table.isVisible() && !await page.locator('#cv').isVisible() && !await page.locator('#stage .solid-gl').isVisible());
  const scroll = await table.evaluate(el => {
    const {cam} = TRV.solids[0], zoom = cam.zoom;
    return el.dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,deltaY:100})) && cam.zoom===zoom;
  });
  check('comparison leaves wheel scrolling available and camera zoom unchanged',scroll);
  for (const i of range(5)) {
    await slide(i/4);
    check('comparison row '+i+' drives all four readouts', same(await readings(),s.matrix[i]));
    const colors = await table.evaluate(el => {
      const probe = document.createElement('span');
      document.body.append(probe);
      const palette = ['ink','cyan','violet','amber'].map(c=>{
        probe.style.color='var(--'+c+')'; return getComputedStyle(probe).color;
      });
      probe.remove();
      return [...el.querySelectorAll('tbody th,tbody td')].map(c=>palette.indexOf(getComputedStyle(c).color));
    });
    check('comparison table highlights row '+i+' in amber with paired cyan and violet columns',
      same(colors,range(5).flatMap(j=>i===j?[3,3,3,3,3]:[0,1,2,1,2])),JSON.stringify(colors));
  }
  await table.locator('tbody tr').nth(2).locator('td').nth(1).click();
  await settle(page);
  check('clicking the middle row selects the index comparison', same(await readings(),s.matrix[2]));
  for (const lang of ['zh','en']) {
    await click('[data-lang-set="'+lang+'"]');
    const current = await state(page);
    await checkTable(page,lang+' lab',current,lang);
    for (const i of range(5)) {
      const button = table.getByRole('button').nth(i);
      await button.press(i%2?'Enter':'Space');
      await settle(page);
      check(lang+' keyboard selects comparison '+i+' and retains focus',same(await readings(),current.matrix[i]) &&
        await button.evaluate(el=>el===document.activeElement && el.getAttribute('aria-pressed')==='true') &&
        await table.getByRole('button',{pressed:true}).count()===1);
      await checkTier(lang+' '+current.matrix[i][0],['NUM','MODEL','NUM / MODEL','NUM','MODEL'][i]);
    }
    const colors = await page.locator('#readouts > div:not(.key) dd').evaluateAll(els =>
      els.map(el => getComputedStyle(el).color));
    const [cyan,violet] = await page.locator('#legend .sw').evaluateAll(els =>
      els.map(el => getComputedStyle(el).backgroundColor));
    check(lang+' comparison values follow the two aperture colours',
      cyan !== violet && same(colors,[cyan,violet,cyan,violet]),colors.join(' | '));
  }
}

async function checkCamera(frame,lang,i) {
  const label = lang+' '+cards[i], zh = lang==='zh';
  const toggle = frame.getByRole('button',{name:zh?'相机控制':'Camera controls'});
  const controls = frame.locator('#cameraTools');
  if (i===0) {
    await frame.locator('#now').evaluate(el=>{
      el.value='.370';
      el.dispatchEvent(new Event('input',{bubbles:true}));
    });
    await frame.locator('#rayHandle').press('ArrowRight');
    await frame.keyboard.press('ArrowRight');
    await settle(frame);
  }
  const view = () => frame.evaluate(()=>{
    const sc = TRV.solids[0], s = WORMHOLE_DEBUG.state;
    const [x,y,z] = sc.p(s.positions[29]);
    return {...sc.cam,ray:s.ray,t:s.t,playing:s.playing,z,separation:Math.hypot(x-sc.cx,y-sc.cy)/sc.unit};
  });
  const before = await view();
  await toggle.press('Enter');
  await frame.keyboard.press('Tab');
  const names = await controls.locator('button').evaluateAll(btns=>btns.map(b=>b.getAttribute('aria-label')));
  check(label+' exposes localized keyboard camera controls',same(names,zh ?
    ['向左旋转','向右旋转','向上旋转','向下旋转','放大','缩小'] :
    ['Rotate left','Rotate right','Rotate up','Rotate down','Zoom in','Zoom out']) &&
    await controls.evaluate(el=>el.firstElementChild.matches(':focus-visible') && el.getBoundingClientRect().right<=innerWidth));
  let prev = before;
  const moves = [['left','yaw',-1],['right','yaw',1],['up','pitch',1],['down','pitch',-1],
    ['in','zoom',1],['out','zoom',-1]];
  for (const [action,axis,sign] of moves) {
    const button = controls.locator('[data-view='+action+']');
    await button.press(axis==='zoom'?'Space':'Enter');
    if (action==='left' && i===0) await button.press('Enter');
    await settle(frame);
    const next = await view();
    check(label+' '+action+' changes only '+axis+' in the expected direction',
      sign*(next[axis]-prev[axis])>0 && ['yaw','pitch','zoom'].every(k=>k===axis || close(next[k],prev[k])) &&
      next.ray===before.ray && next.t===before.t && !next.playing,JSON.stringify({prev,next}));
    if (action==='left' && i===0) check(label+' exposes 29 from behind 42 on ray 3 at λ=0.370',
      before.ray===2 && close(before.t,.37) && before.z<0 && before.separation<.02 && next.separation>.11,
      JSON.stringify({before,next}));
    prev = next;
  }
  await frame.keyboard.press('Escape');
  check(label+' closes camera controls with focus restored',await controls.isHidden() &&
    await toggle.evaluate(el=>el===document.activeElement));
  if (i===0) {
    await frame.evaluate(v=>TRV.solids[0].view([v.yaw,v.pitch,v.zoom],0),before);
    await settle(frame);
  }
}

async function checkCrossing(frame,lang) {
  const {x,y,near,full,noBead,noLine} = await frame.evaluate(()=>{
    const sc = TRV.solids[0], {bead,line} = sc;
    const marks = sc.marks(), at = key=>marks.find(m=>m.key===key);
    const a = at('focus'), b = at('0'), cell = at('14');
    const x = a.x+.4*(b.x-a.x), y = a.y+.4*(b.y-a.y);
    const canvas = document.querySelector('.solid-gl'), box = canvas.getBoundingClientRect();
    const sample = document.createElement('canvas').getContext('2d');
    function pixel() {
      TRV.kit.flush();
      const u = Math.floor((x-box.left)*canvas.width/box.width), v = Math.floor((y-box.top)*canvas.height/box.height);
      sample.clearRect(0,0,1,1);
      sample.drawImage(canvas,u,v,1,1,0,0,1,1);
      return [...sample.getImageData(0,0,1,1).data];
    }
    try {
      const full = pixel();
      sc.bead = (p,s)=>{ if (s.key!=='14') bead(p,s); };
      const noBead = pixel();
      sc.bead = bead;
      sc.line = (points,s)=>{ if (s.color!==TRV.palette.amber) line(points,s); };
      const dx = b.x-a.x, dy = b.y-a.y;
      const step = Math.sign(dx*(cell.y-y)-dy*(cell.x-x))*3/Math.hypot(dx,dy);
      return {x,y,near:[x-dy*step,y+dx*step],full,noBead,noLine:pixel()};
    } finally { sc.bead = bead; sc.line = line; TRV.kit.flush(); }
  });
  check(lang+' crossing pixel shows both cell 14 and the amber segment',
    !same(full,noBead) && !same(full,noLine),JSON.stringify({full,noBead,noLine}));
  for (const point of [[x,y],near]) {
    await frame.mouse.click(...point);
    await settle(frame);
    const s = await state(frame);
    check(lang+' picks 14 at '+point.join(','),s.rays[s.ray].includes(14));
    await frame.locator('#rayHandle').press('Home');
    await settle(frame);
  }
}

async function checkPicking(frame,lang) {
  for (const [t,triple,w] of [[0,[4,29,51],4],[0,[8,25,59],59],[.25,[4,29,51],51]]) {
    await frame.locator('#rayHandle').press('Home');
    await frame.locator('#now').evaluate((el,t)=>{
      el.value = String(t);
      el.dispatchEvent(new Event('input',{bubbles:true}));
    },t);
    await settle(frame);
    const {x,y,target} = await frame.evaluate(w => {
      const {x,y} = TRV.solids[0].marks().find(m=>m.key===String(w));
      const target = document.elementFromPoint(x,y);
      return {x,y,target:target.tagName==='CANVAS'?'canvas':target.id};
    },w);
    const initial = await state(frame);
    await frame.mouse.click(x,y);
    await settle(frame);
    const picked = await state(frame);
    const overlay = w===4 ? 'translucent ring around 0' : 'handle over 63';
    check(lang+' λ='+t+' picks cell '+w+' through the '+overlay,target===(w===4?'canvas':'rayHandle') &&
      initial.ray === 0 && close(initial.t,t) && same(picked.rays[picked.ray],triple),
      JSON.stringify({target,selected:picked.rays[picked.ray]}));
  }
  await frame.locator('#rayHandle').press('Home');
  await settle(frame);
  await checkCrossing(frame,lang);
  await frame.locator('#now').evaluate(el => {
    el.value = '0.37';
    el.dispatchEvent(new Event('input',{bubbles:true}));
  });
  await settle(frame);
  const before = await state(frame);
  const marks = await frame.evaluate(() => TRV.solids[0].marks().filter(m=>m.kind === 'bead'));
  const focus = marks.find(m => m.key === 'focus');
  const behind = marks.find(m => m.key === '29');
  await frame.mouse.click(focus.x-1,focus.y+1);
  await settle(frame);
  check(lang+' white focus blocks the bead behind it at λ = 0.37',
    close(before.t,.37) && Math.hypot(focus.x-1-behind.x,focus.y+1-behind.y) < 3 &&
    (await state(frame)).ray === before.ray);
  const visible = marks.find(m => m !== focus && !before.rays[before.ray].includes(Number(m.key)) &&
    marks.every(q => q === m || Math.hypot(m.x-q.x,m.y-q.y) > 15));
  const onStage = await frame.evaluate(({x,y})=>document.elementFromPoint(x,y).tagName === 'CANVAS',visible);
  await frame.mouse.click(visible.x,visible.y);
  await settle(frame);
  const after = await state(frame);
  check(lang+' clicking an exposed bead on the canvas selects its ray',onStage && after.rays[after.ray].includes(Number(visible.key)));
  await frame.locator('#rayHandle').press('Home');
  await settle(frame);
  const camera = await frame.evaluate(()=>({...TRV.solids[0].cam}));
  await frame.mouse.move(visible.x,visible.y);
  await frame.mouse.down();
  await frame.mouse.move(visible.x+1,visible.y+1);
  await frame.mouse.up();
  await settle(frame);
  check(lang+' slight pointer jitter still taps the exposed bead without orbiting',
    (await state(frame)).ray===after.ray && same(camera,await frame.evaluate(()=>TRV.solids[0].cam)));
  await frame.locator('#now').press('End');
  await frame.locator('#rayHandle').press('Home');
  await settle(frame);
  const start = await frame.evaluate(() => {
    const sc = TRV.solids[0], {x,y} = sc.marks().find(m=>m.key==='51');
    return {x,y,yaw:sc.cam.yaw,target:document.elementFromPoint(x,y).tagName};
  });
  await frame.mouse.move(start.x,start.y);
  await frame.mouse.down();
  const down = await state(frame);
  await frame.mouse.move(start.x-50,start.y+24,{steps:4});
  await frame.mouse.up();
  await settle(frame);
  check(lang+' dragging from bead 51 orbits without changing the ray',
    start.target==='CANVAS' && down.t===1 && down.ray===0 && (await state(frame)).ray===0 &&
    Math.abs(await frame.evaluate(()=>TRV.solids[0].cam.yaw)-start.yaw)>.1);
  const gestures = await frame.evaluate(() => {
    const sc = TRV.solids[0], {x,y} = sc.marks().find(m=>m.key==='51'), zoom = sc.cam.zoom;
    const send = (type,id,offset=0) => sc.el.dispatchEvent(new PointerEvent('pointer'+type,{
      pointerId:id,isPrimary:id===2,pointerType:'touch',clientX:x+offset,clientY:y,bubbles:true
    }));
    send('down',2);
    send('cancel',2);
    const cancelled = WORMHOLE_DEBUG.state.ray;
    send('down',2);
    send('down',3,-40);
    send('move',3,-65);
    send('up',3,-65);
    send('up',2);
    return {cancelled,pinched:WORMHOLE_DEBUG.state.ray,zoomed:sc.cam.zoom>zoom};
  });
  check(lang+' cancelled taps and two-pointer zoom do not select a ray',
    gestures.cancelled===0 && gestures.pinched===0 && gestures.zoomed);
  await checkZoom(frame,lang);
}

async function checkZoom(frame,lang) {
  const handle = frame.locator('#rayHandle');
  const zoom = async deltaY => {
    await frame.evaluate(deltaY=>{
      const canvas = document.querySelector('#stage canvas.solid-gl') || document.querySelector('#cv');
      canvas.dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,deltaY}));
    },deltaY);
    await settle(frame);
  };
  const inspect = () => handle.evaluate(el=>{
    const box = el.getBoundingClientRect(), stage = el.parentElement.getBoundingClientRect();
    const x = box.left+box.width/2, y = box.top+box.height/2;
    const sc = TRV.solids[0], s = WORMHOLE_DEBUG.state;
    const anchor = sc.marks().find(m=>m.key===String(s.rays[s.ray][2]));
    const clear = [...document.querySelectorAll('.hud-tl,.hud-tr,.hud-bl')].every(h=>{
      const r = h.getBoundingClientRect();
      return box.bottom<=r.top || box.top>=r.bottom || box.left>=r.right || box.right<=r.left;
    });
    return {x,y,ray:s.ray+1,zoom:sc.cam.zoom,active:el===document.activeElement,
      visible:clear && document.elementFromPoint(x,y)===el && box.left>=stage.left+5 && box.right<=stage.right-5 &&
        box.top>=stage.top+5 && box.bottom<=stage.bottom-5,
      edge:el.classList.contains('edge'), beyond:anchor.x<stage.left, aligned:Math.hypot(x-anchor.x,y-anchor.y)<1};
  });
  await frame.evaluate(()=>{
    TRV.solids[0].view([.08,.18,1],0);
    const slider = document.querySelector('#now');
    slider.value='0.710';
    slider.dispatchEvent(new Event('input',{bubbles:true}));
  });
  await settle(frame);
  await zoom(-780);
  const covered = await inspect();
  const hidden = await frame.evaluate(()=>TRV.solids[0].marks().find(m=>m.key==='22'));
  await frame.mouse.click(covered.x,covered.y);
  await settle(frame);
  check(lang+' the opaque edge handle blocks cell 22 at λ=0.710',covered.visible && covered.edge &&
    covered.ray===1 && Math.hypot(covered.x-hidden.x,covered.y-hidden.y)<15 && (await state(frame)).ray===0,
    JSON.stringify({covered,hidden}));
  await frame.locator('#now').press('End');
  await frame.evaluate(()=>{
    TRV.solids[0].view([.08,.18,1],0);
    const slider = document.querySelector('#ray');
    slider.value='11';
    slider.dispatchEvent(new Event('input',{bubbles:true}));
  });
  await settle(frame);
  await handle.focus();
  await zoom(-500);
  await frame.keyboard.press('ArrowRight');
  await settle(frame);
  const edge = await inspect();
  check(lang+' ray 12 stays operable at the edge after zooming from ray 11',
    edge.ray===12 && edge.active && edge.beyond && edge.edge && edge.visible,JSON.stringify(edge));
  await zoom(-2000);
  await frame.setViewportSize({width:320,height:500});
  await frame.evaluate(()=>TRV.solids[0].view([.34,.52,TRV.solids[0].cam.zoom],0));
  await settle(frame);
  const from = await inspect();
  await frame.keyboard.press('Home');
  await settle(frame);
  const to = await inspect();
  await frame.keyboard.press('ArrowLeft');
  await frame.keyboard.press('End');
  await settle(frame);
  const last = await inspect();
  check(lang+' focus remains visible through resize and rotation at maximum zoom',
    from.zoom===2.6 && [from,to,last].every(h=>h.active && h.visible) && last.ray===21);
  await frame.mouse.move(last.x,last.y);
  await frame.mouse.down();
  await frame.mouse.move(from.x,from.y,{steps:4});
  await frame.mouse.up();
  await settle(frame);
  const dragged = await inspect();
  check(lang+' dragging a zoomed edge handle selects ray 12',dragged.ray===12 && dragged.visible,JSON.stringify(dragged));
  await zoom(4000);
  const normal = await inspect();
  check(lang+' minimum zoom restores exact bead alignment',normal.zoom===.6 && normal.visible &&
    !normal.edge && normal.aligned,JSON.stringify(normal));
}

async function checkSpokenRow(frame,lang) {
  const zh = lang === 'zh';
  for (const width of [334,320]) {
    await frame.setViewportSize({width,height:500});
    await settle(frame);
    await checkTable(frame,lang+' '+width+'px',await state(frame),lang);
  }
  const columns = zh ? ['八叉窗','针孔','直角坐标','极坐标'] : ['Octree','Pinhole','Cartesian','Polar'];
  for (const key of ['End','Home']) {
    await frame.locator('#now').press(key);
    await settle(frame);
    const [row,...values] = key === 'Home' ? [zh?'分解':'Split','56+8','63+1','(2×2)³','3×21+1'] :
      zh ? ['操作','抽取','递归','平移','轮换'] : ['Action','Extract','Recur','Shift','Cycle'];
    const tree = await frame.locator('#stage').ariaSnapshot();
    check(lang+' '+key+' exposes the selected row in the cited figure',
      tree.includes('status') && tree.includes([row,...columns.map((c,i)=>c+' '+values[i])].join(' · ')),tree);
  }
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

// The chip restores the card's opening view and leaves the experiment alone.
async function checkReset(i) {
  const chip = page.locator('#stage > .hud-tr.chips > button.chip#resetView');
  if (i===4) return check(cards[i]+' hides the reset chip over the table',await chip.isHidden());
  const read = async () => {
    const {id,t,ray,decimal,level} = await state(page);
    return {view:await page.evaluate(() => {
      const {yaw,pitch,zoom} = TRV.solids[0].cam;
      return [yaw,pitch,zoom];
    }),model:{id,t,ray,decimal,level}};
  };
  const initial = await read();
  await page.evaluate(() => TRV.solids[0].view([.7,.5,1.4],0));
  await settle(page);
  const moved = await read();
  await click('#resetView');
  const reset = await read();
  check(cards[i]+' reset chip restores only the camera',!close(moved.view[0],initial.view[0]) &&
    reset.view.every((v,k) => close(v,initial.view[k])) && same(reset.model,initial.model),JSON.stringify({initial,moved,reset}));
  if (i) return;
  // A tap that belongs to the chip must not reach the bead behind the same coordinates.
  const [before,after] = await page.evaluate(() => {
    const sc = TRV.solids[0], {rays,ray} = WORMHOLE_DEBUG.state;
    const [bead] = sc.marks().filter(m => m.kind==='bead' && !m.hidden && m.key!=='focus' && !rays[ray].includes(Number(m.key)))
      .sort((a,b) => sc.p(b.p)[2]-sc.p(a.p)[2]);
    for (const type of ['pointerdown','pointerup']) document.querySelector('#resetView').dispatchEvent(
      new PointerEvent(type,{pointerId:9,isPrimary:true,clientX:bead.x,clientY:bead.y,bubbles:true}));
    return [ray,WORMHOLE_DEBUG.state.ray];
  });
  check('a tap on the reset chip never picks a bead',before===after);
}

async function live() {
  const layout = await page.evaluate(() => ({
    strip: !!document.querySelector('#stage ~ .strip #plot'),
    cards: [...document.querySelectorAll('#presets [data-preset]')].map(b => b.dataset.preset)
  }));
  check('five citable presets in order', same(layout.cards,cards));
  check('strip outside the stage', layout.strip);
  for (const [i,run] of [polar,puzzle,catalan,telescope,comparison].entries()) {
    await click('[data-preset="'+cards[i]+'"]');
    const s = await state(page);
    check(cards[i]+' opens at its stop', s.id === cards[i] && close(s.t,stops[i]) && !s.playing);
    await checkReset(i);
    await checkReadouts(page, cards[i]);
    await checkReadoutColors(i);
    await run();
  }
  await click('[data-speed="2.5"]');
  check('speed control selects 2.5×', await page.locator('[data-speed="2.5"]').getAttribute('aria-pressed') === 'true');
  await page.setViewportSize({width:390,height:844});
  await settle(page);
  await click('[data-tour="prev"]');
  check('phone tour returns to a live 3D scene', (await state(page)).id === cards[3] && (await solidPixels(page)).share > 0);
  await page.setViewportSize({width:1440,height:900});
  for (const lang of ['zh','en']) for (const i of range(cards.length)) {
    const frame = await T.open(book,id,'?embed=1&lang='+lang+'&preset='+cards[i],{viewport:{width:360,height:500}});
    await settle(frame);
    await checkCaption(frame,lang,i,'embed',await state(frame));
    if (i === 0 || i === 3) {
      const sub = frame.locator('#hudSub');
      check(lang+' cited 360px '+cards[i]+' shows addresses', await sub.isVisible() &&
        (await sub.textContent()).includes(i === 0 ? '0 → 21 → 63 → 0' : '174762 = 0x2AAAA') &&
        await sub.evaluate(el => el.scrollWidth <= el.clientWidth+1 && el.getBoundingClientRect().right <= innerWidth));
    }
    if (i===1) {
      await checkWhiteFocus(frame,lang+' cited collar');
      await checkOpenCells(frame,lang,true);
    }
    if (i < 4) await checkCamera(frame,lang,i);
    if (i === 0) await checkPicking(frame,lang);
    if (i === 4) await checkSpokenRow(frame,lang);
    await frame.context().close();
  }
}

async function checkLeanTiers() {
  await page.setViewportSize({width:320,height:720});
  for (const lang of ['zh','en']) {
    const zh = lang==='zh';
    await click('[data-lang-set="'+lang+'"]');
    await click('#infoBtn');
    const tiers = await page.evaluate(()=>{
      const box = document.querySelector('.lean[data-axioms="none"]');
      const palette = getComputedStyle(box);
      const probe = document.createElement('span');
      box.append(probe);
      const colors = ['--tr-axiom-free','--ok'].map(name=>{
        probe.style.color=palette.getPropertyValue(name);
        return getComputedStyle(probe).color;
      });
      probe.remove();
      const badges = [...document.querySelectorAll('.lean[data-axioms] .ok')];
      const fits = [...document.querySelectorAll('.lean[data-axioms],#drawer .sheet')].every(el=>
        el.scrollWidth<=el.clientWidth+1 && el.getBoundingClientRect().right<=innerWidth+1);
      return {fits,colors,text:badges.map(el=>el.innerText),
        actual:badges.map(el=>getComputedStyle(el).color)};
    });
    const uses = zh?'LEAN ✓ · 依赖公理':'LEAN ✓ · Uses axioms';
    const single = uses+' · propext';
    check(lang+' distinguishes the group tier from the page-table declaration',same(tiers.text,
      Array(2).fill([zh?'LEAN ✓ · 无公理':'LEAN ✓ · Axiom-free',uses+(zh?'（组级）':' (group-level)'),single]).flat()),JSON.stringify(tiers));
    const [blue,green] = tiers.colors;
    check(lang+' shows blue axiom-free and green uses-axioms badges without overflow at 320px',
      tiers.fits && blue!==green && same(tiers.actual,[blue,green,green,blue,green,green]),JSON.stringify(tiers));
    await page.keyboard.press('Escape');
    await settle(page);
  }
  await page.setViewportSize({width:1440,height:900});
  await settle(page);
}

try {
  await T.goto(book,id,'?lang=en');
  await settle(page);
  const registry = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url), 'utf8'))
    .visualizations.find(v => v.id === id);
  check('Each card uses the registered bilingual title', same(await page.locator('#presets .preset').evaluateAll(nodes =>
    nodes.map(b => [b.dataset.preset, b.querySelector('.zh').textContent, b.querySelector('.en').textContent])),
    cards.map(key => [key, registry.preset_titles[key].zh, registry.preset_titles[key].en])));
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
  await shellChecks(page,'drawerClose');
  const drawer = await page.locator('#drawer .lean').evaluateAll(boxes => boxes
    .filter(box => box.querySelector('[data-lean-gid]'))
    .map(box => [...box.querySelectorAll('[data-lean-gid]')].map(a => a.dataset.leanGid)));
  const sidebar = await page.locator('#evidence .lean [data-lean-gid]').evaluateAll(
    anchors => anchors.map(a => a.dataset.leanGid));
  const {declarations} = JSON.parse(readFileSync(new URL('../../../../trureturing.lock.json',import.meta.url),'utf8'));
  check('lock lists no axioms for the eight declarations and propext for the page-table walk',
    drawer[0].every(gid=>same(declarations[gid].axioms,[])) && same(declarations['D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk'].axioms,['propext']));
  for (const lang of ['zh', 'en']) {
    const text = readFileSync(new URL('../../' + lang + '/' + chapter, import.meta.url), 'utf8');
    const groups = [...text.matchAll(/^::: \{\.theorem .* lean="([^"]+)"/gm)].map(m => m[1].split(','));
    const cited = new Set(groups.flat());
    check(lang + ' §38.50 drawer matches both Lean groups', cited.size === 22 &&
      same(groups.map(g => g.length), [8,14]) && same(drawer, groups));
    check(lang + ' sidebar and registry cite only the chapter declarations',
      same(sidebar, groups.flat()) &&
      sidebar.every(gid => cited.has(gid)) && same(new Set(registry.lean.map(r => r.gid)), cited));
    const links = await page.locator(`#drawer .${lang} a[target="_top"]`).evaluateAll(
      anchors => anchors.map(a => [a.textContent.trim(), a.getAttribute('href')]));
    check(lang + ' drawer links', same(links, [
      ['§38.50', `../../${lang}/ch38-s50-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality.html#sec-ch38-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality`],
      ['A205', `../../${lang}/appendix-a-s03-verbatim-ledger.html#sec-appendix-a-verbatim-ledger`]
    ]), JSON.stringify(links));
  }
  await page.locator('#infoBtn').click();
  await settle(page);
  check('drawer distinguishes computed, literature, model, open and Lean evidence',
    same(await page.locator('#drawer .lean > .ok:visible').allInnerTexts(),
      ['NUM','ARGUED','MODEL','OPEN','LEAN ✓ · Axiom-free','LEAN ✓ · Uses axioms (group-level)']));
  await page.keyboard.press('Shift+Tab');
  check('reverse Tab wraps from Close to the last citation',
    await page.locator('#drawer [data-lean-gid]').last().evaluate(a => a === document.activeElement));
  await page.keyboard.press('Tab');
  check('Tab wraps to Close', await page.evaluate(() => document.activeElement.id === 'drawerClose'));
  await page.keyboard.press('Tab');
  check('drawer keeps Tab focus inside', await page.evaluate(() => document.activeElement.closest('#drawer') !== null));
  await page.locator('#drawerTitle').click();
  await page.keyboard.press('Shift+Tab');
  const fromTitle = await page.evaluate(()=>({inside:!!document.activeElement.closest('#drawer'),id:document.activeElement.id}));
  check('reverse Tab after clicking the drawer title stays in the drawer',fromTitle.inside,JSON.stringify(fromTitle));
  await page.locator('#drawerClose').focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  check('drawer keeps reverse Tab focus inside', await page.evaluate(() => document.activeElement.closest('#drawer') !== null));
  await page.keyboard.press('Escape');
  check('drawer Escape restores focus to opener', await page.evaluate(() => document.activeElement.id === 'infoBtn'));
  await checkLeanTiers();
  verifyModel(await state(page));
  check('a page-table walk can leave the root and reach data', same(
    await page.evaluate(() => [[0],[0,1],[42,0],[42,42,0,1]].map(window.WORMHOLE_DEBUG.walk)),
    ['leaf','data','leaf','data']));
  if (T.results.every(r => r.ok)) {
    await live();
    for (const lang of ['zh','en']) for (const [i,card] of cards.entries()) {
      const p = await openStill(T,book,id,card,lang);
      const s = await state(p);
      await checkReadouts(p, lang+' '+card);
      await checkCaption(p,lang,i,'still',s);
      check(lang+' still '+card, !s.playing && s.id === card && close(s.t,stops[i]) &&
        (await p.locator('#hudBig').textContent()).length > 0 && await p.locator('#stage > .hud-tr').isHidden());
      await p.context().close();
    }
    await stageFirstChecks(T,book,id,{ solid:{ preset:cards[2] } });
  }
} catch (error) {
  check('suite completes',false,error.stack);
} finally {
  check('no browser errors across experiments', T.errors.length === 0, T.errors.join('\n'));
  await T.finish();
}
