'use strict';

const range = n => Array.from({ length: n }, (_, i) => i);
const words = range(64);
function popcnt(word) {
  let count = 0;
  for (; word; word &= word - 1) count++;
  return count;
}
const distance = (a,b) => popcnt(a ^ b);
const energy = w => distance(w,42);
const flip = w => (((w & 0x15) << 1) | ((w >> 1) & 0x15)) ^ 63;
const flux = w => popcnt((w & 0x15) ^ ((w >> 1) & 0x15));
const antipode = w => w ^ 63;
const focus = w => w ^ 42;
const neighbors = w => range(6).map(i => w ^ (1 << i));
const downhill = (w,target) => neighbors(w).filter(v => distance(v,target) < distance(w,target)).length;
const shift = ([a,b,c,d]) => [b,c,d,flip(a)];
const pack = shells => shells.reduce((packed,word,i) => packed | (word << (i*6)), 0);
const sum = xs => xs.reduce((a,b) => a+b, 0);
const lived = (a,b) => Number(a !== b);
const rollingOrbit = { seed:[0,1,2,43], label:['展期轨道','Rolling orbit'] };
const stairOrbit = { seed:[42,41,37,21], label:['阶梯轨道','Stair orbit'] };
const zeroOrbit = { seed:[0,0,0,0] };
function orbit({seed}) {
  const ticks = [seed];
  let next = shift(seed);
  while (pack(next) !== pack(seed)) {
    ticks.push(next);
    next = shift(next);
  }
  return { ticks, period:ticks.length };
}
for (const spec of [rollingOrbit,stairOrbit,zeroOrbit]) Object.assign(spec,orbit(spec));
const orbits = [rollingOrbit,stairOrbit];
const at = (orbit,t) => orbit.ticks[t % orbit.period];
const histogram = range(4).map(n => words.filter(w => flux(w) === n).length);
const statics = words.filter(w => flux(w) === 0);
const fixed = words.filter(w => flip(w) === w);
const fluxIsometries = words.filter(w => flux(w) === flux(flip(w))).length;
const horizonCount = new Set(words.map(antipode)).size;
const nonzero = orbit => orbit.ticks.filter(shells => pack(shells) !== 0).length;
const nonzeroOverEight = orbit => range(8).filter(t => pack(at(orbit,t)) !== 0).length;
const sphereAt = t => 2**t - 1;
const observerAt = (seed,t) => seed ^ sphereAt(t);
const wordTotals = shells => ({ potential:sum(shells.map(energy)), loan:sum(shells.map(flux)) });

const { kit, L, palette: P } = window.TRV;
const { add,scale } = kit.v3;
const $ = id => document.getElementById(id);
const stage = $('stage'), handle = $('stageHandle'), stops = $('stops');
const ids = [...$('presets').querySelectorAll('[data-preset]')].map(el => el.dataset.preset);
const [HORIZON,STATIC,SETTLE,RELAY,ZERO] = ids;
const count = (n,d) => n + ' / ' + d;
const tuple = xs => '(' + xs.join(', ') + ')';
const row = (zh,en,value,cls = '') => [L(zh,en),value,cls];
const orbitOptions = orbits.map(({label},i) => [i,...label]);
const presets = {
  [HORIZON]: {
    still:6, end:6, rate:1.35, view:[-.30,.33,1], width:1.82,
    title:['固定南极与移动视界','Fixed south pole and moving horizon'], caption:['球面与 Klein 异或图','Sphere and Klein XOR chart'],
    note:['球面抵达固定南极时已无下坡；Klein 图每走一步便重定对跖点。','At the fixed south pole, no downhill step remains. On the Klein chart, each step moves the antipode.'],
    legend:[['dim','固定球面','Fixed sphere'],['cyan','Klein 异或图','Klein XOR chart'],['magenta','对跖点','Antipodes'],['violet','喉道焦点','Throat focus']],
    stops:[[0,'起点','Start'],[3,'途中','En route'],[6,'南极','South pole']],
    control:{
      label:['观察者初始字','Observer seed'],
      note:['任选六位字，初始对跖点仍在六位之外。','Choose any six-bit word. Its initial antipode remains six bits away.'],
      options:words.map(w => [w,String(w),String(w)]),
    },
    sample(t,seed) {
      const sphere = sphereAt(t), obs = observerAt(seed,t), target = antipode(obs), throat = focus(obs);
      const left = downhill(sphere,63), right = downhill(obs,target);
      const nb = neighbors(obs)[t % 6];
      return {
        sphere,obs,target,throat,
        result:L('球面下坡','Sphere downhill') + ' ' + count(left,6) + ' · ' +
          L('Klein 下坡','Klein downhill') + ' ' + count(right,6) + ' · d = ' + distance(obs,target),
        rows:[row('下坡邻居 · 球面 / Klein','Downhill neighbors · Sphere / Klein',count(left,6) + ' · ' + count(right,6),'key'),
          row('观察者 / 对跖点','Observer / antipode',obs + ' / ' + target,'c'),
          row('焦点 / 距离','Throat focus / distance',throat + ' / ' + distance(obs,throat),'v'),
          row('邻居到旧 / 新视界','Neighbor to old / new horizon',distance(nb,target) + ' / ' + distance(nb,antipode(nb))),
          row('视界轮值','Horizon coverage',count(horizonCount,64)),row('固定南极翻转','South and north inversion',63 + ' ↔ ' + flip(63),'wide')],
        trend:['到各自终点的距离','Distance to each target'],
        series:[[P.cyan,range(7).map(i => distance(observerAt(seed,i),antipode(observerAt(seed,i))))],
          [P.dim,range(7).map(i => distance(sphereAt(i),63))]],
      };
    },
    draw:drawHorizon,
  },
  [STATIC]: {
    still:3, end:3, rate:1.15, view:[-.29,.17,1], width:1.38,
    title:['零借款态与活跃固定核','Zero loan and active fixed cores'], caption:['三对位的通量普查','Flux census over three bit pairs'],
    note:['零通量的八个字两两互换。八个固定核的三对位都不同。','The eight zero-flux words exchange in pairs. All three bit pairs differ in each fixed core.'],
    legend:[['dim','同位对','Equal pairs'],['cyan','异位对','Unequal pairs'],['violet','Klein 固定核','Klein fixed cores']],
    stops:[[0,'零通量','Zero flux'],[1,'通量一','Flux 1'],[2,'通量二','Flux 2'],[3,'固定核','Fixed cores']],
    sample(t) {
      const survivors = statics.filter(w => flip(w) === w);
      const group = words.filter(w => flux(w) === t);
      const fixedActive = fixed.filter(w => flux(w) === 3);
      return {
        group, result:L('零借款固定','Zero-loan fixed') + ' ' + count(survivors.length,statics.length) + ' · ' +
          L('固定核通量','Fixed-core flux') + ' ' + count(flux(fixedActive[0]),3) + ' (' + count(fixedActive.length,fixed.length) + ')',
        rows:[row('通量普查','Flux census',tuple(histogram),'key'),row('所选通量的字数','Words at selected flux',group.length),
          row('翻转保持通量','Flip preserves flux',count(fluxIsometries,64)),row('零借款字','Zero-loan words',tuple(statics),'wide'),
          row('活跃固定核','Active fixed cores',tuple(fixedActive),'wide')],
        trend:['四档通量的字数','Words in each flux class'], series:[[P.cyan,histogram],[P.violet,range(4).map(i => fixed.filter(w => flux(w) === i).length)]],
      };
    },
    draw:drawStatic,
  },
  [SETTLE]: {
    still:5, end:8, rate:2, view:[-.23,.48,1], width:1.45,
    title:['结清、复制账与停拍','Settlement, double entry and stutter'], caption:['分别读取局部零、全局异或与变化拍','Read local zero, global XOR and lived ticks separately'],
    note:['选一个壳跟踪。字回到零可以只停一拍；全局复制账每拍都结清。','Track one shell. A zero word can last just one tick, while matching global entries cancel every tick.'],
    legend:[['cyan','活跃壳','Active shells'],['magenta','势能量尺','Potential gauge'],['violet','复制账','Double entry']],
    stops(choice) {
      const tray = orbits[Math.floor(choice/4)], slot = choice % 4;
      const wordAt = t => at(tray,t)[slot];
      const ticks = range(this.end+1), seed = [0,'初态','Seed'];
      if (tray === stairOrbit) {
        const zeros = ticks.filter(t => wordAt(t) === 42).map(t => [t,'零势','Zero potential']);
        return wordAt(0) === 42 ? zeros : [seed,...zeros];
      }
      const settlement = ticks.find(t => wordAt(t) === 0);
      if (settlement === 0) {
        const inversion = ticks.find(t => wordAt(t) === 63);
        return [[0,'结清','Settlement'],[inversion,'零通量对跖点','Zero-flux antipode'],
          [this.end,'结清回返','Settlement return']];
      }
      return [seed,[settlement,'结清','Settlement'],[this.end,'回返','Return']];
    },
    control:{
      label:['轨道 · 所选壳','Orbit and tracked shell'],
      note:['展期轨道看字 0。阶梯轨道看字 42 的零势。','Follow word 0 in the rolling orbit and zero potential at word 42 in the stair orbit.'],
      options:[3,0,1,2,4,5,6,7].map(i => [i,(i < 4 ? '展期' : '阶梯') + ' · 壳 ' + i%4,
        (i < 4 ? 'Rolling' : 'Stair') + ' · Shell ' + i%4]),
    },
    sample(t,choice) {
      const tray = orbits[Math.floor(choice/4)], slot = choice % 4, shells = at(tray,t), word = shells[slot];
      const packed = pack(shells), prev = at(tray,Math.max(0,t-1))[slot];
      return {
        shells,slot, result:L('壳 ','Shell ') + slot + ' · w = ' + word + ' · E₄₂ = ' + energy(word) + ' · W₂₄ ⊕ W₂₄ = ' + (packed ^ packed),
        rows:[row('当前壳字 / 势能','Shell word / potential',word + ' / ' + energy(word),'key'),
          row('轨道 / 周期','Orbit / period',L(...tray.label) + ' · ' + tray.period,'wide'),
          row('全局复制账','Global double entry',packed + ' ⊕ ' + packed + ' = ' + (packed ^ packed),'wide'),
          row('上一拍至今的变化','Lived ticks since prior sample',lived(prev,word)),
          row('重复 / 改变样本','Repeated / changing samples',lived(0,0) + ' / ' + lived(0,42),'wide')],
        trend:['所选壳的字与势能','Tracked word and potential'],
        series:[[P.cyan,range(9).map(i => at(tray,i)[slot])],[P.magenta,range(9).map(i => energy(at(tray,i)[slot]))]],
      };
    },
    draw:drawSettlement,
  },
  [RELAY]: {
    still:5, end:8, rate:2, view:[-.28,.63,1], width:1.19,
    title:['四壳展期接力','Four-shell refinancing relay'], caption:['局部结清时其余壳继续传递信用','Other slots carry credit through local settlement'],
    note:['对照两条轨道。一个壳读到零时，其余壳仍让整环保持非零。','Compare two orbits. When one rolling slot reaches zero, the other slots keep the ring active.'],
    legend:[['cyan','活跃壳','Active slots'],['dim','字零结清','Word-zero settlement'],['violet','回卷与展期','Wrap and rollover']],
    stops:[[0,'初态','Seed'],[4,'四拍','Four ticks'],[8,'八拍','Eight ticks']],
    control:{
      label:['接力轨道','Relay orbit'],
      note:['在展期轨道与阶梯轨道之间切换，比较总通量。','Switch between the rolling and stair orbits to compare total loan flux.'],
      options:orbitOptions,
    },
    sample(t,choice) {
      const tray = orbits[choice], shells = at(tray,t), {potential,loan} = wordTotals(shells);
      const active = shells.filter(Boolean).length;
      return {
        shells,slot:shells.includes(0) ? (shells.indexOf(0)+1)%4 : (4-t%4)%4,
        result:L(...tray.label) + ' · ΣE = ' + potential + ' · ΣΦ = ' + loan + ' · ' +
          L('非零壳','Nonzero slots') + ' ' + count(active,4),
        rows:[row('势能 / 通量','Potential / loan flux',potential + ' / ' + loan,'key'),row('四壳字','Shell words',tuple(shells),'wide'),
          row('最小周期','Minimal period',tray.period),row('八拍非零','Nonzero over eight ticks',count(nonzeroOverEight(tray),8)),
          row('各壳通量','Loan flux by slot',tuple(shells.map(flux)),'wide')],
        trend:['总势能与总借款通量','Total potential and loan flux'],
        series:[[P.cyan,range(9).map(i => wordTotals(at(tray,i)).potential)],[P.violet,range(9).map(i => wordTotals(at(tray,i)).loan)]],
      };
    },
    draw:drawRelay,
  },
  [ZERO]: {
    still:9, end:9, rate:2, view:[-.19,.49,1], width:1.62,
    title:['全零之后穿喉重燃','Throat reignition after all zero'], caption:['第 8 拍归零，第 9 拍再起','Zero at tick 8, reignition at tick 9'],
    note:['球面规则留在全零。Klein 首拍送入 63，八拍后短暂归零，再送入 63。','The spherical rule stays at zero. Klein inserts 63, returns briefly to zero at tick 8, then inserts 63 again.'],
    legend:[['dim','球面全零','Spherical all-zero'],['cyan','重燃壳','Relit shell'],['magenta','穿喉','Throat inversion']],
    stops:[[0,'全零','Zero'],[1,'首燃','Relight'],[8,'归零','Return'],[9,'再燃','Reignite']],
    sample(t) {
      const shells = at(zeroOrbit,t), packed = pack(shells), {potential} = wordTotals(shells);
      return {
        shells, result:L('第 ' + t + ' 拍','Tick ' + t) + ' · ' + L('球面','Sphere') + ' 0 · Klein ' + packed + ' · ΣE = ' + potential,
        rows:[row('Klein 四壳字','Klein shell words',tuple(shells),'key'),row('打包字','Packed word',packed + ' · 0x' + packed.toString(16).toUpperCase(),'wide'),
          row('轨道非零','Nonzero per period',count(nonzero(zeroOrbit),zeroOrbit.period)),
          row('球面全零','Spherical all-zero',tuple(zeroOrbit.seed)),
          row('两条接力轨道八拍非零','Nonzero over eight ticks in both relay orbits',orbits.map(o => count(nonzeroOverEight(o),8)).join(' · '),'wide')],
        trend:['两种边界下的非零壳数','Nonzero slots under both rules'],
        series:[[P.cyan,range(10).map(i => at(zeroOrbit,i).filter(Boolean).length)],[P.dim,range(10).map(() => 0)]],
      };
    },
    draw:drawZero,
  },
};

const { sin,cos,PI } = Math;
const tau = 2*PI;
const circle = (r,a,z = 0) => [r*cos(a),r*sin(a),z];
const shellAngle = i => -1.18+i*tau/4;
const sampleLine = (n,fn) => range(n+1).map(i => fn(i/n));
const tube = (key, vertices, color, width, alpha = 1) => sc.tube(key,vertices,{color,width,alpha,pick:false});
const bead = (key,p,color,r) => sc.bead(p,{key,color,r});
function torus(key,point,r,minor,z,color) {
  sc.surface(key,(u,v) => point(circle(r+minor*cos(v),u,z+minor*sin(v))), {
    u:[0,tau],v:[0,tau],nu:56,nv:14,color,grid:{every:[7,7],alpha:.16},
  });
}
function sphere(key,point,r,color,alpha) {
  sc.surface(key,(u,v) => point([r*sin(v)*cos(u),r*sin(v)*sin(u),r*cos(v)]), {
    u:[0,tau],v:[0,PI],nu:56,nv:28,color,alpha,grid:{every:[7,4],alpha:.26},
  });
}
// Figure-eight immersion: the terminal meridian identifies v with -v.
function kleinPoint(u,v) {
  const r = .48 + .18*(cos(u/2)*sin(v) - sin(u/2)*sin(2*v));
  return [r*cos(u),r*sin(u),.28*(sin(u/2)*sin(v)+cos(u/2)*sin(2*v))];
}
function drawHorizon({point,size},t,{sphere:s,obs,target,throat}) {
  const left = v => point(add(v,[-.88,0,0])), right = v => point(add(v,[.88,0,0]));
  sphere('fixed-sphere',left,.66,P.dim,1);
  const meridian = i => {
    const a = i*PI/6, r = i === 6 ? .724 : .683;
    return left([r*sin(a),-.055*sin(a),r*cos(a)]);
  };
  tube('fixed-path',range(7).map(meridian),P.sigma,size*.84);
  bead('south',meridian(6),P.magenta,size*1.38);
  bead('spherical-observer',meridian(t),s === 63 ? P.magenta : P.sigma,size*1.43);

  // Lay the 64 XOR chart points on the 8 by 8 parameter grid of the immersion.
  const node = w => {
    const v = kleinPoint(tau*(w & 7)/8 - .15,tau*(w >> 3)/8 + .12);
    return right([v[0],v[1],v[2]+.023]);
  };
  sc.surface('klein', (u,v) => right(kleinPoint(u,v)), {
    u:[0,tau],v:[0,tau],nu:72,nv:28,color:P.cyan,alpha:.27,grid:{every:[9,7],alpha:.21},
  });
  const near = neighbors(obs);
  for (const w of words) {
    const neighbor = near.includes(w);
    const color = w === target ? P.magenta : w === throat ? P.violet : w === obs ? P.sigma : neighbor ? P.cyan : P.dim;
    const radius = w === target || w === throat ? 1.35 : w === obs || neighbor ? .8 : .42;
    bead('chart-'+w,node(w),color,size*radius);
  }
  for (const [i,w] of near.entries()) tube('neighbor-'+i,[node(obs),node(w)],P.cyan,size*.65,.8);
  tube('horizon-ray',[node(obs),node(target)],P.magenta,size*.65,.8);
  return node(obs);
}
function drawStatic({point,size},t,{group}) {
  const radius = .4;
  const top = i => -.64 + i*.44;
  const cap = i => top(i)+(i === t ? .105 : .054)+.024;
  for (const [i,n] of histogram.entries()) {
    const r = radius + n*.019;
    torus('flux-bin-'+i,point,r,i === t ? .105 : .054,top(i),i === 3 ? P.violet : i === t ? P.cyan : P.dim);
    for (let j = 0; j < n; j++)
      bead('flux-word-'+i+'-'+j,point(circle(r,tau*j/n,cap(i))),i === 3 ? P.violet : i === 0 ? P.dim : P.cyan,size*.64);
  }
  // Pair the eight zero-loan words according to the actual throat flip.
  const base = radius + statics.length*.019;
  for (const [i,w] of statics.entries()) {
    const j = statics.indexOf(flip(w));
    if (i < j) {
      const ends = [i,j].map(k => point(circle(base,tau*k/statics.length,cap(0))));
      tube('exchanged-pair-'+i,ends,P.sigma,size*.50,.67);
    }
  }
  for (const [i,w] of group.entries()) for (let b = 0; b < 3; b++) {
    const uneven = ((w >> (2*b)) ^ (w >> (2*b+1))) & 1;
    const r = radius + group.length*.019 - .085*(b+1);
    bead('pair-'+i+'-'+b,point(circle(r,tau*i/group.length,cap(t))),uneven ? P.cyan : P.dim,size*.32);
  }
  return point(circle(radius+group.length*.019,-1.2,top(t)+.1));
}
function shellRing({point,size},key,shells,center,radius) {
  const around = v => point(add(v,center));
  torus(key+'-ring',around,radius,.09,-.17,P.violet);
  const places = range(4).map(i => circle(radius,shellAngle(i),.04));
  shells.forEach((w,i) => {
    const z = places[i][2], x = places[i][0], y = places[i][1];
    const color = w ? P.cyan : P.dim;
    const outer = .20 + .014*flux(w);
    torus(key+'-slot-'+i, v => around(add(v,[x,y,0])),outer,.054,z,color);
    for (let b = 0; b < 6; b++) {
      const p = circle(outer,tau*b/6,z+.069);
      bead(key+'-slot-'+i+'-bit-'+b,around(add(p,[x,y,0])),(w >> b) & 1 ? color : P.dim,size*.72);
    }
  });
  return places.map(v => around(add(v,[0,0,.09])));
}
function drawSettlement(area,t,{shells,slot}) {
  const {point,size} = area;
  const front = shellRing(area,'principal',shells,[-.30,-.04,.06],.64);
  const copy = shellRing(area,'matching-entry',shells,[.31,.14,-.32],.64);
  for (let i = 0; i < 4; i++) tube('entry-'+i,[front[i],copy[i]],i === slot ? P.sigma : P.violet,size*.58,.84);
  const p = front[slot], E = energy(shells[slot]);
  const meter = point([1.18,-.07,-.27]);
  const tip = point([1.18,-.07,-.27+.11*E]);
  tube('potential-meter',[p,meter,tip],P.magenta,size*.8);
  bead('potential-tip',tip,E ? P.magenta : P.dim,size*1.05);
  return p;
}
function drawRelay(area,t,{shells,slot}) {
  const {point,size} = area;
  const places = shellRing(area,'relay',shells,[0,0,0],.76);
  for (let i = 0; i < 4; i++) {
    // Each source hands its word to the previous slot, including the throat wrap from 0 to 3.
    const path = sampleLine(16,u => point(circle(.76,shellAngle(i-.2-.6*u),.11+.08*sin(PI*u))));
    const color = shells[i] ? P.cyan : P.dim;
    tube('relay-path-'+i,path,color,size*.78);
    sc.arrow(path[7],path[12],{color,width:size*.46,headSize:size*1.65});
  }
  return places[slot];
}
function drawZero(area,t,{shells}) {
  const {point,size} = area;
  const left = v => point(add(v,[-.94,0,0]));
  sphere('sphere-death',left,.54,P.dim,.92);
  for (const [i,p] of [[0,[.54,0,0]],[1,[0,-.54,0]],[2,[-.54,0,0]],[3,[0,0,.54]]])
    bead('empty-sphere-'+i,left(p),P.dim,size*.93);
  const places = shellRing(area,'throat-shells',shells,[.62,0,0],.55);
  const throat = v => point([.62+v[2],v[0],v[1]]);
  torus('inversion',throat,.27,.076,0,P.magenta);
  const flow = sampleLine(28,u => point([.62+.49*sin(tau*u),.44*cos(tau*u),.15*sin(PI*u)]));
  tube('reinjection-path',flow,P.magenta,size*.68,shells.some(Boolean) ? .9 : .4);
  const slot = [3,3,2,1,0,0,0,0][t % 8];
  return places[slot];
}

const debug = {
  distance,energy,flip,flux,antipode,focus,neighbors,downhill,shift,pack,lived,statics,fixed,histogram,fluxIsometries,
  horizonCount,rollingOrbit,stairOrbit,zeroOrbit,sphereAt,observerAt,wordTotals,
};

let card, choice, current, paintedTick;
let inView = true;
const spec = () => presets[card];
const tick = () => Math.round(clock.t);
const text = (id,value) => { $(id).textContent = value; };
const rangeInputs = [$('dial'), $('lam')];
const chipButtons = () => stops.querySelectorAll('button');

function update() {
  const t = tick();
  current = spec().sample(t,choice);
  paintedTick = t;
  text('stageResult',current.result);
  text('value',t + ' / ' + spec().end);
  text('trendTitle',L(...current.trend));
  text('trendValue',L('拍 ','Tick ') + t);
  text('numEvidence',current.result);
  for (const b of chipButtons()) b.setAttribute('aria-pressed',String(Number(b.dataset.tick) === t));
  for (const input of rangeInputs) input.value = String(t);
  handle.setAttribute('aria-valuenow',t);
  handle.setAttribute('aria-valuetext',L('第 ' + t + ' 拍','Tick ' + t));
  $('readouts').replaceChildren(...current.rows.map(([label,value,cls]) => {
    const block = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
    block.className = cls;
    dt.textContent = label;
    dd.textContent = value;
    block.append(dt,dd);
    return block;
  }));
  if (!$('drawer').hidden) copyEvidence();
  paint();
}
function renderStops() {
  const p = spec();
  const frames = typeof p.stops === 'function' ? p.stops(choice) : p.stops;
  stops.replaceChildren(...frames.map(([frame,zh,en]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.dataset.tick = frame;
    b.textContent = L(zh,en);
    return b;
  }));
}
function localize() {
  const p = spec(), control = p.control;
  text('stageTitle',L(...p.title));
  text('stageCaption',L(...p.caption));
  text('dialLabel',L('演示拍','Experiment tick'));
  text('hint',L('拖动琥珀环或拨动滑块，逐拍比较。','Drag the amber ring or move the slider to compare ticks.'));
  text('viewHelp',L('拖动舞台或用 A D W S 旋转，加减键缩放，R 复位。左右拖动琥珀环或用方向键逐拍选取。',
    'Drag the stage or use A D W S to orbit, plus and minus to zoom, R to reset. Drag the amber ring or use the arrow keys to select ticks.'));
  handle.title = L('左右拖动','Drag horizontally');

  const select = $('controlChoice');
  $('control').hidden = select.disabled = !control;
  text('controlLabel',control ? L(...control.label) : '');
  text('controlNote',control ? L(...control.note) : '');
  select.replaceChildren(...(control?.options ?? []).map(([v,zh,en]) => new Option(L(zh,en),v)));
  if (control) select.value = choice;

  renderStops();
  $('legend').replaceChildren(...p.legend.map(([color,zh,en]) => {
    const label = document.createElement('span'), swatch = document.createElement('i');
    swatch.className = 'sw ' + color;
    label.append(swatch,L(zh,en));
    return label;
  }));
  update();
}

function drawStrip(t) {
  const canvas = $('trend'), w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  const dpr = TRV.fitCanvas(canvas), ctx = canvas.getContext('2d');
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,w,h);
  const series = current.series, values = series.flatMap(([,ys]) => ys);
  const lo = Math.min(0,...values), hi = Math.max(1,...values);
  const x = i => 28 + i * (w-43) / spec().end;
  const y = v => h-21 - (v-lo) * (h-34) / (hi-lo);
  const line = (points,color,width) => {
    ctx.beginPath();
    points.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.font = '10px ' + TRV.fonts.data;
  for (const v of new Set([lo,0,hi])) {
    line([[x(0),y(v)],[x(spec().end),y(v)]],P.faint,1);
    ctx.fillStyle = P.dim;
    ctx.fillText(String(v),14,y(v));
  }
  for (const i of range(spec().end+1)) {
    if (w < 360 && i % 2 && i !== spec().end) continue;
    ctx.fillStyle = P.dim;
    ctx.fillText(String(i),x(i),h-8);
  }
  line([[x(t),10],[x(t),h-18]],P.amber,1);
  for (const [color,ys] of series) {
    line(ys.map((v,i) => [x(i),y(v)]),color,2);
    ctx.beginPath();
    ctx.arc(x(t),y(ys[t]),3,0,tau);
    ctx.fillStyle = color;
    ctx.fill();
  }
}

function draw() {
  if (!current) return;
  TRV.hudFit();
  sc.begin();
  const title = stage.querySelector('.hud-tl'), legend = stage.querySelector('.hud-bl');
  const top = TRV.thumbMode ? 0 : Math.max(title.offsetTop+title.offsetHeight,stops.offsetTop+stops.offsetHeight)+5;
  const bottom = TRV.thumbMode ? sc.H : legend.offsetTop-5;
  stage.style.setProperty('--scene-top',top + 'px');
  stage.style.setProperty('--scene-bottom',(sc.H-bottom) + 'px');
  const up = [[1,0,0],[0,1,0],[0,0,1]].map(v => (sc.cy-sc.p(v)[1])/sc.unit);
  const center = scale(up,(sc.cy-(top+bottom)/2)/sc.unit);
  const pixels = Math.max(1,Math.min((sc.W-14)/(2*spec().width),(bottom-top)*.49))*sc.cam.zoom;
  const unit = pixels/sc.unit, point = v => add(center,scale(v,unit));
  const size = kit.clamp(pixels/32,2,8);
  const active = spec().draw({ point,size },tick(),current);
  const radius = TRV.still ? size*1.35 : Math.min(size*1.35,handle.offsetWidth/4);
  const front = add(active,scale(sc.facing(),unit*2 - sc.p(active)[2]));
  sc.ring(front,{ key:'collar',color:P.amber,r:radius });
  sc.end();
  const [x,y] = sc.p(active), margin = handle.offsetWidth/2+3;
  handle.style.left = kit.clamp(x,margin,sc.W-margin) + 'px';
  handle.style.top = kit.clamp(y,top+margin,bottom-margin) + 'px';
  drawStrip(tick());
}
const paint = kit.painter(draw,[stage,stops,$('trend'),stage.querySelector('.hud-tl'),stage.querySelector('.hud-bl')]);
const sc = kit.solid(stage,{ canvas:$('cv'),onChange:paint });
const clock = kit.clock({
  play:$('play'),label:$('tau'),
  format:(t,max) => Math.round(t) + ' <small>/ ' + max + '</small>',
  onChange(t,c) {
    if (c.playing && !inView) return c.pause();
    const n = Math.round(t);
    if (!c.playing && t !== n) c.set(n,true);
    if (n !== paintedTick) update();
  },
});
if (TRV.embed && window.IntersectionObserver) new IntersectionObserver(entries => {
  inView = entries.at(-1).isIntersecting;
  if (!inView) clock.pause();
}).observe(stage);
function seek(n) {
  clock.pause();
  clock.set(n);
  sc.refresh();
}
let opening = true;
const cards = kit.cards($('presets'),{
  presets,noteEl:$('presetNote'),tour:$('tour'),
  notes:Object.fromEntries(ids.map(id => [id,presets[id].note])),
  onPick(id) {
    clock.pause();
    card = id;
    const p = spec();
    choice = p.control?.options[0][0] ?? null;
    clock.rate = p.rate;
    clock.setMax(p.end,true);
    for (const input of rangeInputs) Object.assign(input,{ min:0,max:p.end,step:1 });
    handle.setAttribute('aria-valuemax',p.end);
    const play = !TRV.still && !opening;
    const autoplay = !TRV.still && opening && TRV.figure;
    clock.set(play || autoplay ? 0 : p.still,true);
    sc.view(p.view,0);
    localize();
    if (play) {
      if (!inView) {
        stage.scrollIntoView({ block:'center',behavior:'instant' });
        inView = true;
      }
      clock.play();
    }
    if (autoplay) kit.autoplay({
      play() { inView = true; clock.play(); },
      pause:clock.pause,
      get playing() { return clock.playing; },
    },stage);
  },
});
stops.onclick = e => {
  const b = e.target.closest('button');
  if (b) seek(Number(b.dataset.tick));
};
$('controlChoice').onchange = e => {
  if (!spec().control) return;
  clock.pause();
  choice = Number(e.target.value);
  renderStops();
  update();
  sc.refresh();
};
for (const input of rangeInputs) input.oninput = e => seek(Number(e.target.value));
$('rew').onclick = () => seek(0);
$('step').onclick = () => seek(tick()+1);
$('resetView').onclick = () => sc.view(spec().view,240);

let drag;
handle.addEventListener('pointerdown',e => {
  if (e.button !== 0 || drag) return;
  clock.pause();
  drag = { id:e.pointerId,x:e.clientX,t:tick(),span:Math.min(240,32*spec().end) };
  handle.setPointerCapture(e.pointerId);
});
handle.addEventListener('pointermove',e => {
  if (drag?.id === e.pointerId) seek(Math.round(drag.t+(e.clientX-drag.x)*spec().end/drag.span));
});
handle.addEventListener('lostpointercapture',() => { drag = null; });
handle.addEventListener('keydown',e => {
  const delta = { ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1 }[e.key];
  if (!delta && e.key !== 'Home' && e.key !== 'End') return;
  e.preventDefault();
  e.stopPropagation();
  seek(delta ? tick()+delta : e.key === 'Home' ? 0 : spec().end);
});
stage.addEventListener('keydown',e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  const { yaw,pitch,zoom } = sc.cam, key = e.key.toLowerCase();
  const turn = { a:[.18,0],d:[-.18,0],w:[0,.14],s:[0,-.14] }[key];
  if (turn) sc.view([yaw+turn[0],kit.clamp(pitch+turn[1],-1.5,1.5),zoom],120);
  else if (['+','=','-'].includes(key)) sc.view([yaw,pitch,kit.clamp(zoom*(key === '-' ? 1/1.15 : 1.15),.6,2.6)],120);
  else if (key === 'r') $('resetView').click();
  else return;
  e.preventDefault();
});
for (const id of ['stops','rew','step','resetView']) {
  $(id).addEventListener('click',e => {
    if (e.detail > 0 && e.target.closest('button')) stage.focus({ preventScroll:true });
  });
}

const drawer = $('drawer'), info = $('infoBtn'), app = $('app'), closeInfo = $('closeInfo');
const theory = TRV.drawer({ drawer,open:info,close:closeInfo });
function copyEvidence() {
  const copy = drawer.querySelector('.drawer-evidence');
  copy.replaceChildren(...Array.from($('evidence').querySelectorAll('.lean'),box => box.cloneNode(true)));
  for (const el of copy.querySelectorAll('[id]')) el.removeAttribute('id');
}
info.addEventListener('click',() => {
  clock.pause();
  copyEvidence();
});
$('evidence').addEventListener('click',e => {
  if (e.target.closest('a.reference')) {
    e.preventDefault();
    info.click();
  }
});
new MutationObserver(() => {
  if (!drawer.hidden) {
    app.inert = true;
    app.setAttribute('aria-hidden','true');
  } else {
    app.inert = false;
    app.removeAttribute('aria-hidden');
    info.focus();
  }
}).observe(drawer,{ attributes:true,attributeFilter:['hidden'] });
const focusable = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown',e => {
  if (drawer.hidden || e.key !== 'Tab' || e.altKey || e.ctrlKey || e.metaKey) return;
  const visible = [...drawer.querySelectorAll(focusable)].filter(el => el.getClientRects().length &&
    getComputedStyle(el).visibility !== 'hidden');
  const first = visible[0], last = visible.at(-1), active = document.activeElement;
  if (e.shiftKey && (active === first || !drawer.contains(active))) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && (active === last || !drawer.contains(active))) { e.preventDefault(); first.focus(); }
},true);
drawer.addEventListener('keydown',e => {
  if (e.key.toLowerCase() === 'e') {
    e.stopPropagation();
    theory.close();
  }
});
kit.keys(Object.fromEntries([...ids.map((id,i) => [String(i+1),() => cards.pick(id)]),
  ['e',() => { if (!TRV.figure) info.click(); }]]));
TRV.onLang(localize);
cards.pick(cards.initial(ids[0]));
opening = false;
const problemLink = $('evidence').querySelector('a.reference');
if (!TRV.still && !TRV.figure && location.hash === problemLink.hash) info.click();
window.TRV_THUMB = async () => { cards.pick(ids[0]); await kit.ready(); paint.now(); };
Object.defineProperty(debug,'state',{ get:() => ({ card,t:clock.t,frame:tick(),playing:clock.playing,choice }) });
window.KLEIN_ATTRACTOR_CREDIT_DEBUG = Object.freeze(debug);
