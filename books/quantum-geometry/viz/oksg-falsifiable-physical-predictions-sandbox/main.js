const { kit, L } = window.TRV;
const $ = id => document.getElementById(id);
const list = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const bit = (n, i) => n >> i & 1;
const bits = (n, width = 3) => list(width, j => bit(n, j));
const sum = xs => xs.reduce((a, b) => a + b, 0);
const hex = n => '0x' + n.toString(16).toUpperCase().padStart(2, '0');
const tau = 2 * Math.PI;
const { sin, cos, sqrt, exp, min, max } = Math;

// Integer charges in sixths. A neutral doublet member can still carry weak charge.
const weyl = list(16, i => {
  const v = bits(i, 4), [a,b,c,d] = v;
  const n = a+b+c, bl6 = 4*n - 6;
  const r6 = (n%2) * (6*d-3), l6 = 6*d-3-r6;
  const y6 = 2*r6 + bl6, q6 = l6 + y6/2;
  // The colour variance uses polarities p = 2b−1, not the bits themselves.
  const color = 4*((a-b)**2 + (b-c)**2 + (c-a)**2);
  return { bits: v, q6, y6, l6, r6, bl6, color, transparent: !q6 && !y6 && !l6 && !color };
});
const jets = [[1,0,0]];
for (let i = 0; i < 3; i++) {
  const [a,b] = jets[i];
  jets.push([0,a,b]);
}
const gauge = (3**2-1) + (2**2-1) + 1;

// The three bit planes are successive addresses in a nested octree.
const crystal = list(512, i => {
  const x = i & 7, y = (i >> 3) & 7, z = i >> 6;
  return { x,y,z, locked: (x & y & z) !== 0 };
});
const coherent = crystal.filter(p => !p.locked).length, locked = crystal.length - coherent;
const percent = n => (100*n/crystal.length).toFixed(2) + '%';
const coreSize = 8, shellSize = 8*7;
const bridges = [coreSize*shellSize, shellSize*coreSize];
const sectors = [coreSize**2, sum(bridges), shellSize**2];
const planckMatter = .315;

const light = list(7, m => {
  const span = 2**m, ticks = 2**m;
  return {m, span, ticks, c: span/ticks};
});
const ring = [[2,0,-2,0],[1,-1,1,-1]].map(mode => ({
  mode, gradient: sum(mode.map((f,i) => (mode[(i+1)%4]-f)**2)), norm: sum(mode.map(f => f*f))
}));
const flat = ring.map(({gradient,norm},i) => 8*gradient/((i+1)**2*norm));
const masks = [0x69,0x96];
function spectrum(byte) {
  const a = list(8, i => 1 - 2*bit(byte,i));
  for (const step of [1,2,4]) for (let i=0; i<8; i++) {
    if (i & step) continue;
    const x = a[i], y = a[i+step];
    a[i] = x+y;
    a[i+step] = x-y;
  }
  const power = [0,0,0,0];
  a.forEach((x,i) => { power[sum(bits(i))] += x*x; });
  return power;
}
const spectra = masks.map(spectrum);

// In x + 4y + 16z order an octant spans two rows on each of two planes.
const octantOffsets = [0,1,4,5,16,17,20,21];
function clockWord(word) {
  const occupancy = octantOffsets.map(origin => octantOffsets.map(local =>
    Number((word >> BigInt(2*origin + local)) & 1n)));
  const sigma = sum(occupancy.map((octant,i) => (max(...octant) ^ min(...octant)) << i));
  const load = sum(bits(sigma,8));
  return { hex: word.toString(16).toUpperCase().padStart(16,'0'), occupancy,
    pop: sum(occupancy.map(sum)), sigma, load, rate: Math.floor(9/(1+load)) };
}
const parity = 0x6996966996696996n;
const twins = [0x00000000FFFFFFFFn, parity].map(clockWord);
const diagonal = 0x9009000000009009n;
const carriers = [0xCC00CC0000000000n, diagonal].map(clockWord);
const pinch = word => word & diagonal;
const full = (1n << 64n) - 1n;
const pinched = clockWord(pinch(full)).hex, repeated = clockWord(pinch(pinch(full))).hex;
const removed = clockWord(full ^ pinch(full)).pop;
const cores = list(9, i => clockWord(parity | ((1n << BigInt(8*i)) - 1n)));
const axis = [3,4,12], radius2 = sum(axis.map(x => x*x));
const charts = [1,radius2].map(d => {
  const den = d*d + radius2;
  return [d*d-radius2, ...axis.map(x => 2*d*x), den].map(x => x/(2*d));
});
const echoes = list(5, k => 2**(-k));
// One reference interval spans half the chart. Each following gap halves.
const onsets = [0];
for (const gap of echoes) onsets.push(onsets.at(-1) + gap/2);

const ids = [...$('presets').querySelectorAll('[data-preset]')].map(b => b.dataset.preset);
$('presets').querySelector('[data-preset="'+ids[0]+'"] .code').textContent = 'ν_L^c · 2³ × 2';
const defaults = [7,65,6,30,8];
const limits = [15,100,6,100,8];
const notes = [
  ['唯一的规范单态 ν_L^c 是右手惰性中微子的左手电荷共轭。','The only gauge singlet, ν_L^c, is the left-handed charge conjugate of the sterile right-handed neutrino.'],
  ['只要有一层穿过缺角，路径就锁定。','One missing corner at any level locks the path.'],
  ['两束波逐渐错开。互补的四面体保留相同的八极功率。','The packets separate. Complementary tetrahedra keep equal octupole power.'],
  ['两边各占 32 位。右边八个子胞都混合，钟走得更慢。','Each side has 32 occupied sites. Mixing all eight octants slows the right clock.'],
  ['腰部反射只翻转首坐标。填满核心时，混合卦限数归零。','Reflection flips the first coordinate. A full core has no mixed octants.']
];
const presets = Object.fromEntries(ids.map((id,i) => [id,{start: 0, play: true, still: i===3 ? .8 : 1}]));
let index = 0, control = defaults[0], initial = true;
const stage = $('stage');
const camera = {yaw: -.54, pitch: .36, zoom: 1};
const sc = kit.solid(stage, {canvas: $('cv'), ...camera, radius: .4, wheel: false, onChange: () => paint()});
const color = name => TRV.css('--tr-'+name) || TRV.palette[name];
const paint = kit.painter(draw, [stage, $('plot'), $('stageTitle').parentElement, $('legend')]);
const clock = kit.clock({range: $('lam'), label: $('tau'), play: $('play'),
  max: 1, step: .05, rate: .12, onChange: () => paint(), format: t => 't = ' + t.toFixed(2)});
const cards = kit.cards($('presets'), {presets, noteEl: $('presetNote'), tour: $('tour'),
  notes: Object.fromEntries(ids.map((id,i) => [id, notes[i]])),
  onPick(id) {
    index = ids.indexOf(id);
    const p = presets[id];
    reset();
    clock.pause();
    const animate = p.play && !TRV.still && !TRV.reduceMotion && (!initial || TRV.embed);
    clock.set(animate ? p.start : p.still);
    if (animate) {
      if (initial) kit.autoplay(clock, stage);
      else clock.play();
    }
    initial = false;
  }
});
function reset() {
  control = defaults[index];
  $('control').max = limits[index];
  $('control').value = control;
  Object.assign(sc.cam, camera);
  paint();
}
$('control').addEventListener('input', e => {
  clock.pause();
  control = e.target.valueAsNumber;
  paint();
});
$('resetView').onclick = reset;
$('rew').onclick = () => { clock.pause(); clock.set(0); };
for (const group of $('evidence').querySelectorAll(':scope > .basis, :scope > h4')) {
  $('drawerEvidence').append(group.cloneNode(true));
}
$('infoBtn').addEventListener('click', () => {
  // A preset or control can change before the next animation frame.
  paint.now();
  const notes = [...$('evidence').querySelectorAll(':scope > .lean')].map(box => {
    const copy = box.cloneNode(true);
    copy.removeAttribute('id');
    copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    return copy;
  });
  $('drawerNotes').replaceChildren(...notes);
});
TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('closeInfo') });
$('infoBtn').addEventListener('click', () => clock.pause());
const drawerEl = $('drawer'), appEl = $('app');
function syncDrawerModal() {
  const wasInert = appEl.inert;
  appEl.inert = !drawerEl.hidden;
  if (!drawerEl.hidden) {
    appEl.setAttribute('aria-hidden', 'true');
  } else {
    appEl.removeAttribute('aria-hidden');
    // The shell tries to focus the opener before the observer clears inert.
    if (wasInert) $('infoBtn').focus();
  }
}
new MutationObserver(syncDrawerModal).observe(drawerEl, { attributes: true, attributeFilter: ['hidden'] });
syncDrawerModal();

const drawerControls = 'a[href], button, input, select, textarea, [tabindex]';
document.addEventListener('keydown', (ev) => {
  if (drawerEl.hidden || ev.key !== 'Tab' || ev.altKey || ev.ctrlKey || ev.metaKey) return;
  const items = [...drawerEl.querySelectorAll(drawerControls)].filter(el =>
    el.tabIndex >= 0 && !el.matches(':disabled') && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
  const first = items[0], last = items.at(-1);
  if (!items.length || !drawerEl.contains(document.activeElement) || document.activeElement === (ev.shiftKey ? first : last)) {
    ev.preventDefault();
    (ev.shiftKey ? last : first)?.focus();
  }
}, true);

function clocks(t) { return twins.map(c => ({...c, elapsed: t*c.rate})); }
function core() { return cores[index===4 ? control : defaults[4]]; }
window.FALSIFIABLE_DEBUG = Object.freeze({
  get state() {
    return structuredClone({preset: ids[index], index, t: clock.t, playing: clock.playing, cam: sc.cam, control,
      weyl,jets,gauge,crystal,sectors,bridges,light,ring,flat,spectra,clocks: clocks(clock.t),
      carriers,pinched,repeated,removed,core: core(),charts,radius2,echoes,onsets});
  }
});

// Use a screen-aligned basis for comparison centres. The geometry around
// each centre stays in world coordinates, so twins rotate in synchrony.
function frame() {
  const {W,H,unit,cam:{yaw,pitch}} = sc;
  const top = TRV.thumbMode ? 0 : $('stageTitle').parentElement.getBoundingClientRect().bottom - stage.getBoundingClientRect().top + 6;
  const base = TRV.thumbMode ? H : $('legend').offsetTop - 6;
  const h = max(60,base-top);
  const right = [cos(yaw),-sin(yaw),0], up = [sin(yaw)*sin(pitch),cos(yaw)*sin(pitch),cos(pitch)];
  const anchor = (x,y) => right.map((r,i) => (r*(W*x-sc.cx)+up[i]*(sc.cy-top-y*h))/unit);
  function place(x,y,size) {
    const p = anchor(x,y);
    return a => a.map((n,i) => p[i]+n*size/unit);
  }
  let count = 0;
  function label(x,y,txt,c) {
    const el = $('labels').children[count++] || $('labels').appendChild(document.createElement('span'));
    el.textContent = txt;
    Object.assign(el.style,{left: W*x+'px',top: (top+h*y)+'px',color:c});
  }
  return {W,h,place,label,anchor,finish() {
    while ($('labels').childElementCount>count) $('labels').lastChild.remove();
  }};
}
const corner = i => bits(i).map(b => b-.5);
function cubeEdges(pts, c, alpha=.55) {
  pts.forEach((p,i) => {
    for (const mask of [1,2,4]) if (!(i&mask))
      sc.line([p,pts[i|mask]],{color:c,width:1.4,alpha});
  });
}
const bead = (p,c,r,key) => sc.bead(p,{color:c,r,glow:.2,key});
const line = (pts,c,width=1.5,alpha=1) => sc.line(pts,{color:c,width,alpha});
const along = (a,b,t) => a.map((x,i) => x + (b[i]-x)*t);

function drawWeyl({W,h,place,anchor,label},t,{cyan,magenta,violet,amber,ink}) {
  const size = min(W*.283,h*.398);
  const offset = .205+.023*t;
  const pts = weyl.map(({bits:[a,b,c,d]}) =>
    place(.5+(2*d-1)*offset,.395,size)([a-.5,b-.5,c-.5]));
  cubeEdges(pts.slice(0,8),cyan,.92);
  cubeEdges(pts.slice(8),violet,.92);
  for (let i=0;i<8;i++)
    sc.line([pts[i],pts[8+i]],{color:ink,width:1,dash:[4,4],alpha:.33});
  pts.forEach((p,i) => {
    const col = weyl[i].transparent ? magenta : i<8 ? cyan : violet;
    bead(p, col, max(3.2,size*(i===7 ? .069:.041)), 'v'+i);
    if (i===control) sc.ring(p,{color:amber,r:max(8,size*.095)});
  });
  // Seven corner sites and one open throat on the first octet.
  // The excision is geometric, independent of the charge test.
  const throat = 0b0111;
  const source = pts[throat], target = anchor(.5,.79);
  // The three interior faces of the excised 111 octant.
  const cut = list(8,i => along(pts[i],source,.5));
  for (const mask of [1,2,4]) {
    const [j,k] = [1,2,4].filter(b => b!==mask);
    sc.fan([cut[0],cut[j],cut[j+k],cut[k]],{
      fill:magenta,alpha:.13,color:magenta,strokeAlpha:.44,width:1
    });
  }
  const arc = list(49,i => {
    const s = i/48, p = along(source,target,s);
    return p.map((v,j) => v + [0,-.25,.16][j]*sin(s*Math.PI));
  });
  sc.tube('thread',arc,{color:magenta,width:3.2});
  bead(arc[Math.round(t*48)],ink,4.5);
  label(.5-offset,.035,'w = 0',cyan);
  label(.5+offset,.035,'w = 1',violet);
  // The jet shift has three nonzero slots. The last endpoint is empty.
  const xs = [.17,.39,.61,.83];
  line(xs.map(x => anchor(x,.79)),violet,1.4,.7);
  jets.forEach((jet,i) => {
    const p = anchor(xs[i],.79);
    if (sum(jet)) bead(p,violet,max(4,min(9,h*.024)));
    else sc.ring(p,{r:5,color:magenta});
    label(xs[i],.93,['1','η','η²','η³ = 0'][i], i<3 ? ink:magenta);
  });
}

// One mesh per population. Faceted sites leave open sight lines through
// all three levels and avoid hundreds of separate draw calls.
const axes = [[1,0,0],[0,1,0],[-1,0,0],[0,-1,0],[0,0,1],[0,0,-1]];
function sites(key,points,r,c,alpha=1) {
  if (!points.length) return;
  const vertices = [], faces = [];
  for (const p of points) {
    const k = vertices.length;
    for (const a of axes) vertices.push(a.map((v,j) => p[j]+v*r/sc.unit));
    for (let i=0;i<4;i++) {
      const a = k+i, b = k+(i+1)%4;
      faces.push([a,b,k+4],[b,a,k+5]);
    }
  }
  sc.poly(key,{vertices,faces},{color:c,edges:false,alpha});
}
function drawCrystal({W,h,place,label},t,{cyan,magenta,ink}) {
  const size = min(W*.61,h*.52);
  const centre = place(.5,.45,size);
  const gap = control/100*(.16+.84*t);
  const offset = i => ((i-3.5) + gap*(1.1*(bit(i,2)-.5)+.45*(bit(i,1)-.5)))/8;
  const groups = [[],[]];
  for (const {x,y,z,locked} of crystal) groups[+locked].push(centre([x,y,z].map(offset)));
  sites('coherent',groups[0],max(2.2,size*.035),cyan,.74);
  sites('locked',groups[1],max(2.8,size*.048),magenta);
  label(.27,.93,coherent+' · '+percent(coherent),cyan);
  label(.73,.93,locked+' · '+percent(locked),magenta);
  label(.5,.025, sectors.join(' : ')+'   ·   '+bridges.join(' = '),ink);
}
function drawLight({W,h,anchor,label,place},t,{cyan,magenta,violet,ink}) {
  const {span,ticks,c} = light[control];
  const v = sqrt(flat[1]/flat[0]);
  const left = .105, run = .79;
  label(.25,.045,'m = '+control+'   '+span+'/'+ticks,cyan);
  label(.75,.045,'v²   '+flat.join(' → '),magenta);
  for (const [speed,y,col] of [[c,.19,cyan],[v,.39,magenta]]) {
    line([anchor(.04,y),anchor(.96,y)],col,1,.46);
    const x = left+run*t*speed;
    const wave = list(151,i => {
      const u = i/150-.5;
      return anchor(x+.19*u,y-.087*exp(-17*u*u)*cos(tau*(5*u-2*t)));
    });
    sc.tube('pulse'+y,wave,{color:col,width:2.75});
    bead(anchor(x,y),col,4.2);
  }
  const marks = list(span+1,i => anchor(left+run*i/span,.285));
  sites('steps',marks,max(1.3,min(3,W/(span+1)*.26)),ink,.7);
  for (const [i,byte] of masks.entries()) {
    const x = .28+.44*i, col = i ? magenta:cyan;
    const centre = place(x,.686,min(W*.255,h*.249));
    const p = list(8,j => centre(corner(j)));
    cubeEdges(p,violet,.55);
    // Opposite corners have opposite signs. Each sign spans a tetrahedron.
    for (let j=0;j<4;j++) line([p[j],p[7-j]],ink,1,.33);
    const selected = p.filter((_,j) => bit(byte,j));
    sc.poly('tetra'+i,{vertices:selected,faces:[[0,1,2],[1,3,2],[0,3,1],[0,2,3]]},
      {color:col,edges:col,alpha:.27});
    selected.forEach((a,j) => {
      for (const b of selected.slice(j+1)) line([a,b],col,2);
      bead(a,col,max(3.3,min(7,h*.016)));
    });
    label(x,.942,hex(byte)+' · '+spectra[i][3],col);
  }
}
function drawClocks({W,h,place,anchor,label},t,{cyan,magenta,violet,ink}) {
  clocks(t).forEach((word,k) => {
    const x = .26+.48*k, col = k ? magenta:cyan;
    const size = min(.317*W,.388*h), centre = place(x,.414,size);
    const on = [],off = [];
    for (const [i,octant] of word.occupancy.entries()) {
      const base = corner(i).map(a => a*(.51+control*.0019));
      const pts = octant.map((b,j) => {
        const p = centre(corner(j).map((a,l) => base[l]+.302*a));
        (b ? on:off).push(p);
        return p;
      });
      cubeEdges(pts,col,.25);
    }
    sites('on'+k,on,max(3,size*.069),col);
    sites('off'+k,off,max(1.6,size*.026),violet,.55);
    // Dial hands turn once per proper-time unit.
    const radius = min(W*.213,h*.329), angle = tau*word.elapsed;
    const rim = a => anchor(x+radius*sin(a)/W,.414-radius*cos(a)/h);
    line(list(97,i => rim(tau*i/96)),col,1.4,.68);
    const tip = rim(angle);
    line([anchor(x,.414),tip],col,2.4);
    bead(tip,ink,4.5);
    label(x,.04,'×'+word.rate+'   ·   Σ '+hex(word.sigma),col);
    label(x,.82,'τ = '+word.elapsed.toFixed(2),col);
    label(x,.935,'ρ = '+word.load+'   ·   '+word.pop+'/64',ink);
  });
}
function drawFold({W,h,place,anchor,label},t,{cyan,magenta,violet,ink,amber}) {
  const size = min(W*.345,h*.295);
  const centre = place(.39,.405,size);
  // A smooth diagram of the quotient. Height is the Cayley scalar.
  const surface = (u,w) => {
    const r = (.21+.085*(8-core().load)/8)+.73*w*w;
    return centre([r*cos(u),r*sin(u),w*.88]);
  };
  sc.surface('waist',surface,{u:[0,tau],v:[-1,1],nu:96,nv:64,
    colors:[violet,cyan,violet],value: (u,w) => w,range:[-1,1],grid:{every:[8,4],alpha:.24}});
  const w = charts[1][0]/charts[1][4];
  for (const sign of [-1,1]) {
    const a = sign*w;
    const path = list(65,i => surface(-1.03+sign*i*.038,a*i/64));
    sc.tube('flow'+sign,path,{width:3.4,color:ink});
    bead(path[Math.round(64*(1-t))],cyan,5,'fold'+sign);
    bead(path[64],ink,4.5);
  }
  sc.tube('equator',list(97,i => surface(tau*i/96,0)),{width:4,color:cyan});
  // A separate classical profile proportional to 1/r, truncated before r=0.
  const spike = list(88,i => {
    const r = .035+.965*i/87;
    return anchor(.819+.132*r,.785-.63*.035/r);
  });
  sc.tube('spike',spike,{color:magenta,width:2.5});
  line([anchor(.819,.155),anchor(.819,.79)],magenta,1,.34);
  bead(spike[Math.round(87*(1-t))],magenta,4);
  label(.39,.04,'+84 / 85',cyan);
  label(.39,.79,'−84 / 85',violet);
  label(.84,.075,'1 / r',magenta);
  label(.856,.84,'r → 0',magenta);
  const at = (x,y) => anchor(.24+.72*x,y);
  label(.12,.947,'Δt · 2⁻ᵏ',cyan);
  line([at(0,.95),at(1,.95)],ink,1,.5);
  for (const x of onsets) line([at(x,.91),at(x,.98)],cyan,2);
  line([at(t,.89),at(t,.99)],amber,2);
}

function strip(t,{cyan,magenta,violet,ink,amber,dim}) {
  if (!$('plot').clientWidth) return;
  const chart = (y=[0,1],left=18,right=22) =>
    kit.plot($('plot'),{x:[0,1],y,pad:[left,right,12,15]});
  const center = {align:'center',size:12};
  if (index===0) {
    const g = chart([0,3],24,28);
    const ranks = jets.map((p,i) => sum(p)*(3-i));
    const pt = i => [.08+.28*i,ranks[i]];
    g.line(ranks.map((_,i) => pt(i)),violet,{width:2});
    ranks.forEach((r,i) => {
      const [x,y] = pt(i);
      g.dot(x,y,cyan,i===Math.round(t*3) ? 5:3);
      g.text(x,y,['1','η','η²','η³'][i]+' · '+r,ink,{...center,dy:i<2 ? 15:-16});
    });
  } else if (index===1) {
    const g = chart([0,3],94,10);
    const labels = ['OKSG','Planck 2020',L('有序对','Pairs')];
    [[coherent,locked],[1-planckMatter,planckMatter],sectors].forEach((row,i) => {
      const y = 2.5-i;
      g.text(0,y,labels[i],ink,{align:'right',dx:-9});
      let x = 0;
      row.forEach((n,j) => {
        const end = x+n/sum(row);
        const col = (i===2 ? [ink,violet,magenta] : [cyan,magenta])[j];
        g.rect(x,y-.31,end,y+.31,col,{alpha:.38});
        if (i!==2 || j===2 || (j===1 && $('plot').clientWidth>320)) {
          const text = i===2 ? n : i===1 ? (100*n).toFixed(1)+'%': percent(n);
          g.text((x+end)/2,y,String(text),ink,center);
        }
        x = end;
      });
    });
  } else if (index===2) {
    const g = chart([0,1.1],20,42);
    for (const [i,col] of [cyan,magenta].entries()) {
      const speed = i ? sqrt(flat[1]/flat[0]) : light[control].c;
      g.line([[0,0],[1,speed]],col,{width:2});
      g.dot(t,speed*t,col,4);
      g.text(1,speed,speed.toFixed(2),col,{dx:3});
    }
    g.text(0,0,'0',ink,{dx:-13});
  } else if (index===3) {
    const g = chart([0,9],24,40);
    clocks(t).forEach(({elapsed,rate},i) => {
      const col = i ? magenta:cyan;
      g.line([[0,0],[1,rate]],col,{dash:[3,4],alpha:.6});
      g.line([[0,0],[t,elapsed]],col,{width:2.5});
      g.dot(t,elapsed,col,4);
      g.text(1,rate,rate+'t',col,{dx:7});
    });
    g.text(0,0,'0',ink,{dx:-14});
  } else {
    const g = chart([-1,1]);
    const pulse = u => u<0 ? 0 : exp(-3.7*u)*sin(tau*3*u);
    const trace = times => list(1025,i => {
      const x = i/1024;
      return [x,sum(times.map(start => pulse(32*(x-start))))];
    });
    g.line([[0,0],[1,0]],dim,{alpha:.5});
    g.line(trace(onsets),cyan,{width:2.4});
    g.line(list(321,i => [i/320,exp(-6*i/320)]),magenta,{dash:[4,3],width:1.6});
    echoes.forEach((gap,i) => {
      const x = (onsets[i]+onsets[i+1])/2;
      if (gap*$('plot').clientWidth > 68) g.text(x,-.73,i ? '1/'+1/gap : 'Δt₀',cyan,center);
    });
    g.line([[t,-1],[t,1]],amber,{alpha:.75});
  }
}
function describe(t) {
  const v = weyl[index===0 ? control:defaults[0]], word = core();
  const [a,b] = clocks(t), cone = light[index===2 ? control : defaults[2]];
  const count = weyl.filter(p => p.transparent).length;
  const rows = [
    [
      [L('规范透明角','Transparent corners'),count+' / '+weyl.length],
      [L('选中占据态','Selected bits'),'('+v.bits.join(', ')+')'],
      [L('电荷与超荷','Charge and hypercharge'),'6Q = '+v.q6+' · 6Y = '+v.y6],
      [L('左、右弱同位旋 × 6','Left / right isospin × 6'),v.l6+' / '+v.r6],
      [L('色方差与 6(B−L)','Colour variance and 6(B−L)'),v.color+' / '+v.bl6],
      [L('非零喷射阶数与规范数','Jet grades and generators'),jets.length-1+' / '+gauge]
    ],[
      [L('未塌缩背景','Coherent background'),percent(coherent)],
      [L('锁定晶格','Locked crystal'),locked+' = '+sqrt(locked)+'²'],
      [L('双向桥','Opposite bridges'),bridges.join(' = ')],
      [L('可见、桥、暗','Visible, bridge, dark'),sectors.join(' · ')],
      [L('有序对总数','Ordered pairs'),sum(sectors)]
    ],[
      [L('坐标波前比','Coordinate wavefront ratio'),cone.span+' / '+cone.ticks+' = '+cone.c],
      [L('平格速度平方代理','Flat speed² proxy'),flat.join(' → ')],
      ...masks.map((m,i) => [hex(m)+L(' 各阶功率',' power by order'),'('+spectra[i].join(', ')+')']),
      [L('嵌套层数','Depth'),cone.m]
    ],[
      [L('固有时之差','Proper time gap'),(a.elapsed-b.elapsed).toFixed(2)],
      [L('两侧占据数','Occupied sites'),a.pop+' = '+b.pop],
      [L('半空间','Half-space'),'0x'+a.hex],
      [L('奇偶晶体','Parity crystal'),'0x'+b.hex],
      [L('混合卦限数','Mixed octants'),a.load+' / '+b.load],
      [L('钟速比','Clock rates'),a.rate+' ∶ '+b.rate],
      [L('空间与对角掩码位数','Spatial and diagonal counts'),carriers.map(c => c.pop).join(' / ') + ' · Π² '+(pinched===repeated?'=':'≠')+' Π']
    ],[
      [L('当前钟速与下限','Clock rate and floor'),'N = '+word.rate+' ≥ '+min(...cores.map(x => x.rate))],
      [L('核心占据态','Core word'),'0x'+word.hex],
      [L('粗糙掩码','Roughness mask'),hex(word.sigma)],
      [L('平方半径','Squared radii'),radius2+' ↔ 1/'+radius2],
      ...charts.map(([w,x,y,z,d],i) => [i ? L('内侧','Inside'):L('外侧','Outside'),'('+(w>0?'+':'')+[w,x,y,z].join(',')+')/'+d]),
      [L('双向态数','States each way'),bridges.join(' = ')]
    ]
  ][index];
  const text = (id,s) => { if ($(id).textContent!==String(s)) $(id).textContent = s; };
  text('param',[L('顶点','Vertex'),L('晶格间距','Separation'),L('嵌套层数','Depth'),L('子胞间距','Octant gap'),L('填满的低位字节','Low bytes filled')][index]);
  text('value',[v.bits.join(''),control+'%','m = '+control,control+'%',control+'/8'][index]);
  text('stageTitle',[
    L('韦尔超立方体 · 16 个角','Weyl hypercube · 16 corners'),
    L('三层 Chair44 · 512 个位置','Chair44 · 512 sites'),
    L('两束波 · 同一起点','Two packets · one origin'),
    L('等占据量 · 两只钟','Same count · two clocks'),
    L('凯莱喉核 · 腰部反射','Cayley throat · waist reflection')
  ][index]);
  text('stageSub',[
    'ν_L^c = (1,1,1,w=0) · Chair44',
    L('每层留下七角。最小模型中带规范荷的 WIMP 槽为零。','Seven corners survive per level. Minimal model with zero charged WIMP slots.'),
    L('细分路程与时钟，速度比不变。','Double both distance and time to hold speed fixed.'),
    L('只有混合的子胞才使时钟减速。','Only mixed octants slow the clock.'),
    L('最多八个混合卦限，钟速始终为正。','With at most eight mixed octants, the clock rate stays positive.')
  ][index]);
  const legends = [
    [['cy',L('左组','First octet')],['vi',L('右组','Second octet')],['mg','ν_L^c · 1110'],['am',L('所选角','Selection')]],
    [['cy',L('相干背景','Coherent')],['mg',L('锁定扇区','Locked')]],
    [['cy',L('嵌套 · 偶','Nested · even')],['mg',L('平格 · 奇','Flat · odd')]],
    [['cy',L('半空间','Half-space')],['mg',L('奇偶','Parity')],['vi',L('空位','Vacant')]],
    [['cy',L('喉核','Fold')+' · N = '+word.rate],['mg',L('经典发散示意','Classical proxy')]]
  ][index];
  const markup = legends.map(([cls,name]) => '<span><i class="sw '+cls+'"></i>'+name+'</span>').join('');
  if ($('legend').dataset.content!==markup) {
    $('legend').innerHTML = markup;
    $('legend').dataset.content = markup;
  }
  const html = rows.map(([name,val],i) => '<div class="'+(i === 0 ? 'key' : (i === 1 ? 'c' : i === 2 ? 'm' : 'v') + (String(val).length > 14 ? ' wide' : ''))+'"><dt>'+name+'</dt><dd>'+
    (i ? val : '<b>'+val+'</b>')+'</dd></div>').join('');
  if ($('readouts').dataset.content!==html) {
    $('readouts').innerHTML = html;
    $('readouts').dataset.content = html;
  }
  text('question',[
    L('每次乘 η 还剩几维？','What rank survives each shift?'),
    L('几何比例和观测吻合吗？','Do the fractions match?'),
    L('相同时间走多远？','How far in equal time?'),
    L('两只钟相差多少？','How far apart are the clocks?'),
    L('衰减后还有回声吗？','Are there late echoes?')
  ][index]);
  text('chartKey',[L('乘 η 后的秩','Rank after × η'),L('背景 / 物质','Background / matter'),L('归一化速度','Normalized speed'),
    L('累积固有时','Elapsed proper time'), L('青色回声 · 品红指数衰减','Cyan echoes · magenta decay')][index]);
  text('model',[
    L('I 类 · 三阶截断对应三代，规范生成元另计 8 + 3 + 1。穿喉狄拉克耦合 ν_L ↔ ν_L^c 守恒轻子数，6(B−L) = −6 + 6 = 0。它与标准模型全规范单态马约拉纳质量项 ν_L^c ν_L^c + h.c.（|ΔL| = 2，其中 ν_L^c ν_L^c 带 ΔL = −2、Δ(B−L) = +2）共同构成 I 型跷跷板马约拉纳通道。',
      'Category I · The jet cutoff models three generations. Gauge generators count separately as 8 + 3 + 1. The throat Dirac coupling ν_L ↔ ν_L^c conserves lepton number, with 6(B−L) = −6 + 6 = 0. Pairing it with the Majorana mass term ν_L^c ν_L^c + h.c. (|ΔL| = 2, with ΔL = −2 and Δ(B−L) = +2 on ν_L^c ν_L^c), a singlet under the full SM gauge group, gives a Type-I seesaw Majorana channel.'),
    L('I 类 · 外尔与矢量槽已满。排除带标准模型规范荷的基本标量 WIMP 还假定希格斯为复合态且没有基本暗标量。','Category I · Weyl and vector slots are full. Excluding elementary SM-charged scalar WIMPs also assumes a composite Higgs and no elementary dark scalars.'),
    L('II 类 · 净父态与膨胀子态的坐标波前比恒为 1。III 类 · 八极相关是探测假说。','Category II · The coordinate ratio is one for clean parents and inflated children. Category III · Octupole correlations are a detector hypothesis.'),
    L('III 类 · 混合卦限数决定模型钟速。位图本身不能证明量子纠缠。','Category III · Mixed octants set the model clock rate. The pattern alone cannot establish entanglement.'),
    L('III 类 · 外壳延缓时钟，饱和核心复位。双向各 448 个态只给出计数平衡。回声间隔减半是另一假说。','Category III · The shell slows the clock and saturation resets it. The 448 states each way balance counts. Halving the echo gaps is a separate hypothesis.')
  ][index]);
  text('challenge',[
    L('第四代同类费米子会突破三代上限。若持续观测只支持狄拉克中微子，且在没有相位相消的范围内始终未见 0νββ，这条马约拉纳通道的可信度就会降低。','A fourth sequential generation would break the cap. Persistent Dirac-only evidence together with null 0νββ searches across the non-cancelling range would disfavor this Majorana channel.'),
    L('若确认这类 WIMP 的核反冲，最小载体假设就失效。有限曝光下的零结果只约束实验灵敏度可及的质量和耦合范围。','A confirmed recoil from such a WIMP would rule out the minimal carrier. A null result constrains only the masses and couplings within the sensitivity of that finite exposure.'),
    L('真空光子无色散还需跨层波包交接、连续洛伦兹各向同性和无质量光子支。检验八极噪声还需三维探测器响应与应变振幅定标。','Dispersion-free photons require dynamical wave-packet handoff, continuum Lorentz isotropy and a massless photon branch. Testing octupole noise needs a 3D detector response and strain calibration.'),
    L('用度规和空间密度均匹配、平衡横截面纠缠已核证满足体积律（S_cut = Θ(N) ≫ B）的电路，扣除相互作用频移。弱耦合 ε_phys ≪ 1、有效物理带宽 B_phys 和退相干地板响应待定标。没有非零响应律，零结果只约束观测量。','Use metric-matched circuits at equal spatial density with certified extensive cut entanglement across a balanced cut (S_cut = Θ(N) ≫ B). Subtract interaction shifts. Calibrate weak coupling ε_phys ≪ 1, effective physical bandwidth B_phys and the decoherence floor response. Without a nonzero response law, a null bounds only observables.'),
    L('需定标视界反射传递函数与相对振幅。只有能排除其余预期分量时，单周期或零结果才与该模型矛盾。','Calibrate horizon reflection and relative amplitudes. A single period or null result challenges the model only when the search excludes the other predicted components.')
  ][index]);
}
function draw() {
  const t = clock.t;
  describe(t);
  const palette = Object.fromEntries(['cyan','magenta','violet','ink','dim','amber'].map(k => [k,color(k)]));
  sc.begin();
  const f = frame();
  [drawWeyl,drawCrystal,drawLight,drawClocks,drawFold][index](f,t,palette);
  f.finish();
  sc.end();
  strip(t,palette);
}
if (TRV.still) stage.classList.add('still');
cards.pick(cards.initial(ids[0]));
TRV.hudFit();
window.TRV_THUMB = () => { clock.pause(); clock.set(presets[ids[index]].still); paint.now(); };
