'use strict';

const range = n => Array.from({ length: n }, (_, i) => i);
const words = range(64);
function popcnt(word) {
  let count = 0;
  for (; word; word &= word - 1) count++;
  return count;
}
const energy = word => popcnt(word ^ 42);
const flip = word => (((word & 0x15) << 1) | ((word >> 1) & 0x15)) ^ 63;
const shift = ([a, b, c, d]) => [b, c, d, flip(a)];
const pack = shells => shells.reduce((packed, word, i) => packed | (word << (6 * i)), 0);
const sum = xs => xs.reduce((a,b) => a+b, 0);
const drops = values => values.map((v,i) => values[(i+1) % values.length] - v);
const potentials = range(256).map(w => range(4).map(i => (w >> (2*i)) & 3));
const loopAudit = {
  zero: potentials.filter(v => sum(drops(v)) === 0).length,
  strict: potentials.filter(v => drops(v).every(d => d < 0)).length,
  count: potentials.length,
};

function exchange(h, reverse = false) {
  const u = ((h & 63) << 6) | ((h >> 6) ^ 42);
  const rotated = reverse ? (u >> 1) | ((u & 1) << 11) : ((u << 1) & 4095) | (u >> 11);
  return (((rotated & 63) ^ 42) << 6) | (rotated >> 6);
}
function bathLedger(h) {
  const sys = h >> 6, bath = h & 63;
  return { h, sys, bath, E: energy(sys), S: popcnt(bath) };
}
function sequence(seed, step, length) {
  const states = [seed];
  for (let i = 1; i <= length; i++) states.push(step(states[i-1]));
  return states;
}
const bathSeeds = [21,37,43,42];
const bathTracks = new Map(bathSeeds.map(sys => [sys, sequence(sys << 6, exchange, 12).map(bathLedger)]));
const universe = range(4096), targets = universe.map(h => exchange(h));
const bathAudit = {
  distinct: new Set(targets).size,
  conserved: 0, ground: 0, totalChange: 0,
};
for (const [i,h] of universe.entries()) {
  const a = bathLedger(h), b = bathLedger(targets[i]);
  bathAudit.conserved += Number(a.E + a.S === b.E + b.S);
  bathAudit.ground += Number(a.E === 0);
  bathAudit.totalChange += b.E - a.E;
}

const stair = [21,37,41,42];
const cascade = sequence(stair, shift, 8);
const stairPeriod = cascade.findIndex((s,i) => i > 0 && pack(s) === pack(stair));
const ledger = word => ({ word, outgoing: flip(word), gain: energy(word), tax: -energy(flip(word)) });
const zoomAudit = words.map(ledger);
const flipAudit = {
  involutions: words.filter(w => flip(flip(w)) === w).length,
  isometries: zoomAudit.filter(({gain,tax}) => gain + tax === 0).length,
};

// Edges are indexed in XY, YZ, XZ quarter-arc order.
const axes = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const edges = [[0,2],[2,1],[1,3],[3,0],[2,4],[4,3],[3,5],[5,2],[0,4],[4,1],[1,5],[5,0]];
const faces = [];
for (const x of [0,1]) for (const y of [2,3]) for (const z of [4,5]) {
  if ((x === 0 && y === 2 && z === 4) || (x === 1 && y === 3 && z === 5)) continue;
  const poles = [x,y,z];
  const mask = edges.reduce((bits, [a,b], i) =>
    bits | (poles.includes(a) && poles.includes(b) ? 1 << i : 0), 0);
  faces.push({ poles, mask });
}
const parity = word => popcnt(word) % 2;
const curl = word => faces.map(({mask}) => parity(word & mask));
const circulation = word => parity(word & 15);
const gradient = vertices => edges.reduce((bits,[a,b],i) =>
  bits | ((((vertices >> a) ^ (vertices >> b)) & 1) << i), 0);
const exact = words.map(gradient);
const closed = universe.filter(w => curl(w).every(c => c === 0));
const cocycle = 1153, gauge = 2113, capacity = 6;
const arcAudit = {
  kernel: closed.length, image: new Set(exact).size, exactEven: exact.filter(w => circulation(w) === 0).length,
  minimumWeight: Math.min(...exact.map(w => popcnt(w ^ cocycle))),
};
const loadLedger = (coupled,t) => {
  const work = coupled ? Math.min(t, capacity) : 0;
  return { work, free: capacity - work, nextWork: Number(coupled && work < capacity) };
};

const { kit, L, palette: P } = window.TRV;
const { add, scale } = kit.v3;
const $ = id => document.getElementById(id);
const stage = $('stage'), handle = $('stageHandle'), stops = $('stops');
const ids = [...$('presets').querySelectorAll('[data-preset]')].map(el => el.dataset.preset);
const [LOOP, BATH, STAIR, ZOOM, ARC] = ids;
const count = (n,d) => n + ' / ' + d;
const tuple = xs => '(' + xs.join(', ') + ')';
const signed = n => n > 0 ? '+' + n : n < 0 ? '−' + Math.abs(n) : '0';
const row = (zh,en,value,cls = '') => [L(zh,en),value,cls];
const presets = {
  [LOOP]: {
    still: 4, end: 4, rate: 1.6, view: [-.34,.68,1], width: 1.16,
    title: ['四极闭环', 'Four-pole loop'], caption: ['沿势能柱绕行一圈', 'Follow the potential posts around the loop'],
    legend: [['cyan','下降段','Drops'], ['magenta','回升段','Rise'], ['violet','闭合基环','Base ring']],
    stops: [[0,'起点','Start'],[3,'第三拍','Tick 3'],[4,'回卷','Wrap']],
    control: {
      label: ['四极势','Pole potentials'],
      note: ['换一组柱高，再走完一圈。','Choose different post heights and close the loop again.'],
      options: [27,228,85,39].map(w => [w, tuple(potentials[w]), tuple(potentials[w])]),
    },
    sample(t,w) {
      const v = potentials[w], delta = drops(v), partial = sum(delta.slice(0,t));
      return {
        v, delta, result: L('闭环','Closed loop') + ' · ' + delta.map(signed).join(', ') + ' · ΣΔV = ' + sum(delta),
        rows: [row('当前累计落差','Running change',partial,'key'),row('四极势','Pole potentials',tuple(v),'wide'),
          row('零和闭环','Zero-sum loops',count(loopAudit.zero,loopAudit.count)),row('四段严格下降','Four strict drops',count(loopAudit.strict,loopAudit.count)),
          row('全空间势变','Full-space change of E₄₂',bathAudit.totalChange,'wide')],
        trend: ['累计落差','Running potential change'],
        series: [[P.cyan,[0,...delta.map((_,i) => sum(delta.slice(0,i+1)))]]],
      };
    },
    draw: drawLoop,
  },
  [BATH]: {
    still: 6, end: 12, rate: 2.8, view: [-.23,.64,1], width: 1.55,
    title: ['系统与浴的交换','System–bath exchange'], caption: ['系统与浴合计占据位守恒','System and bath conserve the total occupancy'],
    legend: [['cyan','系统 E₄₂','System E₄₂'],['magenta','浴 S','Bath S'],['violet','交换管道','Exchange track']],
    stops: [[0,'初态','Seed'],[6,'第六拍','Tick 6'],[12,'第十二拍','Tick 12']],
    control: {
      label: ['冷浴初态','Cold-bath seed'],
      note: ['浴字固定为 0。换系统字查看交换的容量。','The bath begins at 0. Change the system word to compare occupancy.'],
      options: bathSeeds.map(sys => [sys, '(' + sys + ', 0) = ' + (sys << 6), '(' + sys + ', 0) = ' + (sys << 6)]),
    },
    sample(t,w) {
      const track = bathTracks.get(w), {h,sys,bath,E,S} = track[t];
      const flux = t === 0 ? 0 : S-track[t-1].S;
      return {
        sys,bath,flux, result: L('第 ' + t + ' 拍','Tick ' + t) + ' · h = ' + h + ' · E₄₂ = ' + E + ' · S = ' + S,
        rows: [row('守恒账目','Conserved ledger',E + ' + ' + S + ' = ' + (E+S),'key'),
          row('系统字','System word',sys,'c'),row('浴字','Bath word',bath,'m'),
          row('上一态（逆转）','Predecessor (inverse)',exchange(h,true)),row('系统基态容量','System ground-state capacity',bathAudit.ground),
          row('双射 / 守恒','Bijective / conserved',count(bathAudit.distinct,4096) + ' · ' + count(bathAudit.conserved,4096),'wide')],
        trend: ['占据位的去向','Where the occupied bits go'],
        series: [[P.cyan,track.map(s => s.E)],[P.magenta,track.map(s => s.S)],[P.sigma,track.map(s => s.E+s.S)]],
      };
    },
    draw: drawBath,
  },
  [STAIR]: {
    still: 4, end: 8, rate: 2.2, view: [-.44,.42,1], width: 1.18, height: 1.1,
    title: ['四壳谢泼德瀑布','Four-shell Shepard cascade'], caption: ['窗口下行一壳，整圈势能不变','The window shifts one shell and preserves total potential'],
    note: ['零号壳位依次读到 6、4、2、0。每四拍复现整张台阶。','Watch slot zero read 6, 4, 2, 0. The whole staircase returns every four ticks.'],
    legend: [['cyan','内窗台阶','Window steps'],['magenta','回卷轨道','Wrap track'],['violet','嵌套壳','Nested shells']],
    stops: [[0,'起点','Seed'],[3,'到底','Bottom'],[4,'一圈','One cycle'],[8,'两圈','Two cycles']],
    sample(t) {
      const shells = cascade[t], values = shells.map(energy), total = sum(values);
      return {
        values, result: L('第 ' + t + ' 拍','Tick ' + t) + ' · E = ' + tuple(values) + ' · ΣE = ' + total,
        rows: [row('总势能','Total potential',total,'key'),row('四壳字','Shell words',tuple(shells),'wide'),
          row('最小周期','Minimal period',stairPeriod),row('打包字','Packed word',pack(shells)),
          row('窗口势能','Window potentials',stair.map(energy).join(' → '),'wide')],
        trend: ['总势能与第零壳','Total potential and slot zero'],
        series: [[P.cyan,cascade.map(s => energy(s[0]))],[P.sigma,cascade.map(s => sum(s.map(energy)))]],
      };
    },
    draw: drawStair,
  },
  [ZOOM]: {
    still: 2, end: 2, rate: 1.45, view: [-.24,.5,1], width: 1.5,
    title: ['缩放一层的擦除账','Erasure across one zoom step'], caption: ['降势收账与出壳付账','Downhill gain and outgoing-shell cost'],
    note: ['收益等于所选字的应力，缩进窗口时付回同样的擦除成本，两笔也可以都为零。','The gain equals the stress of the selected word. Zooming inward pays an equal erasure cost, including when both are zero.'],
    legend: [['cyan','降势收益','Downhill gain'],['magenta','出壳擦除成本','Outgoing erasure'],['violet','喉口','Throat']],
    stops: [[0,'起点','Start'],[1,'取功','Harvest'],[2,'擦除','Erase']],
    control: {
      label: ['出壳字 s₀','Outgoing word s₀'],
      note: ['选择出壳字，比较翻转前后的势能。','Change the outgoing word and compare potential before and after the flip.'],
      options: [21,37,41,42,0,63].map(w => [w,String(w),String(w)]),
    },
    sample(t,w) {
      const a = ledger(w), balance = (t >= 1 ? a.gain : 0) + (t === 2 ? a.tax : 0);
      return {
        ...a, result: L('缩放账','Zoom ledger') + ' · ' + L('余额','Balance') + ' = ' + balance + ' · ' +
          (t === 2 ? '+' + a.gain + ' −' + Math.abs(a.tax) + ' = ' + (a.gain + a.tax) : 's₀ = ' + w),
        rows: [row('当前余额','Current balance',balance,'key'),row('收益','Gain',signed(a.gain),'c'),
          row('擦除成本','Erasure cost',signed(a.tax),'m'),row('喉口翻转','Throat flip',w + ' → ' + a.outgoing),
          row('净功为零','Zero net work',count(flipAudit.isometries,words.length)),row('对合','Involution',count(flipAudit.involutions,words.length))],
        trend: ['结账余额','Ledger balance'], series: [[P.cyan,[0,a.gain,0]]],
      };
    },
    draw: drawZoom,
  },
  [ARC]: {
    still: 8, end: 12, rate: 2.6, view: [-.53,.51,1], width: 1.53,
    title: ['穿孔弧体的环流与取功','Circulation and work on a punctured body'], caption: ['六面无旋，赤道奇环流','Curl-free on six faces, odd around the equator'],
    note: ['穿孔体保留奇环流。接上有限负载，六格填满后取功停止。','The punctured body carries odd circulation. A coupled load stops taking work when its six slots fill.'],
    legend: [['cyan','保留面','Retained faces'],['magenta','余链支撑','Cochain support'],['violet','负载格','Load slots']],
    stops: [[0,'起点','Start'],[6,'第六拍','Tick 6'],[12,'后续','Later']],
    control: {
      label: ['外部负载','External load'],
      note: ['切换负载，比较同一拍的环流和取功。','Toggle coupling to compare circulation and work at the same tick.'],
      options: [[1,'耦合','Coupled'],[0,'空载','Unloaded']],
    },
    sample(t,coupled) {
      const load = loadLedger(coupled,t), parity = circulation(cocycle);
      return {
        ...load,coupled, result: L('环流','Circulation') + ' ' + parity + ' · ' + L('负载','Load') + ' ' +
          count(load.work,capacity) + ' · ' + L('下一拍取功','Next-tick work') + ' ' + load.nextWork,
        rows: [row('可见面旋度','Visible face curls',tuple(curl(cocycle)),'key'),row('余链与等价代表','Cohomologous cochains',cocycle + ' ↔ ' + gauge,'wide'),
          row('核 / 像 / 上同调','Kernel / image / cohomology',arcAudit.kernel + ' / ' + arcAudit.image + ' / ' + arcAudit.kernel/arcAudit.image,'wide'),
          row('恰当梯度偶环流','Exact gradients of even parity',count(arcAudit.exactEven,words.length)),
          row('最小陪集权重','Minimum coset weight',arcAudit.minimumWeight),
          row('负载剩余格','Free load slots',load.free,'v')],
        trend: ['模二环流与累积取功','Parity and cumulative work'],
        series: [[P.violet,range(13).map(i => loadLedger(coupled,i).work)],[P.magenta,range(13).map(() => parity)]],
      };
    },
    draw: drawArc,
  },
};

const { cos, sin, PI } = Math;
const tau = 2 * PI;
const circle = (r,a,z = 0) => [r*cos(a),r*sin(a),z];
const sampleLine = (n,fn) => range(n+1).map(i => fn(i/n));
const tube = (key, vertices, color, width, alpha = 1) => sc.tube(key, vertices, { color,width,alpha,pick:false });
const bead = (key, p, color, r) => sc.bead(p, { key,color,r });
function torus(key, point, radius, minor, z, color) {
  sc.surface(key, (u,v) => point(circle(radius + minor*cos(v),u,z + minor*sin(v))), {
    u: [0,tau], v: [0,tau], nu: 64, nv: 16, color, grid: { every: [8,4], alpha: .16 },
  });
}
function column(key, point, [x,y], floor, top, radius, color) {
  sc.surface(key,(u,v) => point([x+radius*cos(u),y+radius*sin(u),floor+(top-floor)*v]), {
    u:[0,tau], v:[0,1], nu:24, nv:2, color,
  });
}
function drawLoop({point:project,size},t,{v,delta}) {
  // Center the model between the base ring and the tallest potential post.
  const point = ([x,y,z]) => project([x,y,z+.32]);
  const angle = i => (i-1)*tau/4 - .13;
  const top = i => -.36 + .32 * v[i % 4];
  torus('base-ring',point,.8,.15,-.54,P.violet);
  for (let i = 0; i < 4; i++) {
    const a = angle(i);
    const color = delta[i] < 0 ? P.cyan : delta[i] > 0 ? P.magenta : P.dim;
    column('pole-'+i,point,circle(.8,a),-.54,top(i),.076,P.sigma);
    const path = sampleLine(24,u => point(circle(.8,a+u*tau/4,top(i)+(top(i+1)-top(i))*u)));
    tube('drop-'+i,path,i < t ? color : P.dim,size*(i < t ? 1.7 : .82));
    sc.arrow(path[10],path[15],{color:i < t ? color : P.dim,width:size*.42,headSize:size*1.75});
    bead('potential-'+i,point(circle(.8,a,top(i)+.075)),P.sigma,size*1.25);
  }
  return point(circle(.8,angle(t),top(t)+.075));
}
function drawBath({point,size},t,{sys,bath,flux}) {
  const z = .02;
  for (const [side,w,color] of [[-1,sys^42,P.cyan],[1,bath,P.magenta]]) {
    const center = v => point(add(v,[side*.82,0,0]));
    torus('register-'+side,center,.53,.11,z,color);
    for (let i = 0; i < 6; i++) {
      const a = (i+1)*tau/6;
      const filled = (w >> i) & 1, p = center(circle(.53,a,z+.14));
      bead('bit-'+side+'-'+i,p,filled ? color : P.dim,size*(filled ? 1.55 : .85));
    }
  }
  const outbound = flux > 0;
  const path = sampleLine(28,u => point([1.04*u-.52, .23*sin(tau*u), .42*sin(PI*u)]));
  tube('exchange',path,P.violet,size*1.25);
  if (flux) sc.arrow(path[outbound ? 12 : 16],path[outbound ? 18 : 10],{color:outbound ? P.magenta : P.cyan,headSize:size*2.8,width:size*.62});
  return path[Math.round(28 * (6-Math.abs(t-6))/6)];
}
function drawStair({point,size},t,{values}) {
  const radiusAt = i => .92-i*.19;
  const angle = -.48;
  const heightAt = i => -.53+values[i]*.17;
  const anchors = values.map((E,i) => {
    const radius = radiusAt(i), z = heightAt(i);
    torus('shell-'+i,point,radius,.045,z,P.violet);
    for (let n = 0; n < 10; n++)
      bead('shell-cell-'+i+'-'+n,point(circle(radius,tau*(n/10-.25),z+.13)),n < E ? P.cyan : P.dim,size*.75);
    const p = point(circle(radius,angle,z+.16));
    bead('shell-read-'+i,p,P.cyan,size*1.6);
    return p;
  });
  tube('window',anchors,P.cyan,size*1.2);
  tube('wrap',sampleLine(32,u => {
    const a = angle + u*tau;
    const r = radiusAt(3) + u*(radiusAt(0)-radiusAt(3));
    return point(circle(r,a,heightAt(3)+(heightAt(0)-heightAt(3))*u+.16));
  }),P.magenta,size*.7,.8);
  return anchors[0];
}
function drawZoom({point,size},t,{gain,tax}) {
  const x = .86, mid = -.44, height = n => .14 + .15*n;
  torus('throat', v => point([v[2],v[0],v[1]]),.37,.11,0,P.violet);
  const left = point([-x,0,mid+height(gain)]), right = point([x,0,mid+height(-tax)]), foot = point([0,0,mid]);
  column('work',point,[-x,0],mid,mid+height(gain),.18,P.cyan);
  column('tax',point,[x,0],mid,mid+height(-tax),.18,P.magenta);
  const down = [left,point([-.59,-.2,mid+height(gain)*.57]),foot];
  const up = [foot,point([.59,-.2,mid+height(-tax)*.57]),right];
  tube('work-path',down,t > 0 ? P.cyan : P.dim,size*1.2);
  tube('tax-path',up,t === 2 ? P.magenta : P.dim,size*1.2);
  sc.arrow(down[1],foot,{color:P.cyan,headSize:size*2,width:size*.55});
  sc.arrow(up[1],right,{color:P.magenta,headSize:size*2,width:size*.55});
  return [left,foot,right][t];
}
function drawArc({point,size},t,{coupled,work}) {
  const center = v => point(add(scale(v,.83),[-.38,0,0]));
  const arcs = edges.map(([a,b]) => sampleLine(18,u =>
    add(scale(axes[a],cos(u*PI/2)),scale(axes[b],sin(u*PI/2)))));
  for (const [i,{poles:[a,b,c]}] of faces.entries()) {
    // Patch bounded by three spherical quarter arcs.
    sc.surface('face-'+i,(u,v) => {
      const edge = add(scale(axes[a],cos(u)),scale(axes[b],sin(u)));
      return center(scale(add(scale(edge,cos(v)),scale(axes[c],sin(v))),.98));
    }, {u:[0,PI/2],v:[0,PI/2],nu:16,nv:12,color:P.cyan,alpha:.38, grid:{every:[4,4],alpha:.13}});
  }
  arcs.forEach((path,i) => tube('arc-'+i,path.map(center),(cocycle >> i) & 1 ? P.magenta : P.dim,size*((cocycle >> i) & 1 ? 1.18 : .62)));
  axes.forEach((axis,i) => bead('axis-'+i,center(scale(axis,1.065)),P.sigma,size*.88));
  const phase = t % 4, pulse = center(scale(arcs[phase][8],1.065));
  bead('current',pulse,P.magenta,size*1.7);
  const bay = [1.0,0,0];
  column('load-hub',point,bay,-.51,.53,.21,P.violet);
  for (let i = 0; i < capacity; i++) {
    const z = -.44+i*.19, full = i < work;
    torus('load-slot-'+i, v => point(add(v,bay)),.21,.053,z,full ? P.violet : P.dim);
    bead('load-cell-'+i,point([bay[0],-.225,z+.075]),full ? P.sigma : P.dim,size*.87);
  }
  const entry = point([.8,0,-.44]);
  tube('coupling',[center([1,0,0]),point([.64,0,-.31]),entry],coupled ? P.violet : P.dim,size*.85,coupled ? 1 : .4);
  return pulse;
}

const debug = {
  drops, potentials, loopAudit, exchange, bathLedger, bathAudit, flip, energy, shift, pack, stairPeriod,
  ledger, flipAudit, edges, faces, curl, circulation, gradient, arcAudit, loadLedger,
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
function loopNote() {
  const delta = drops(potentials[choice]);
  const steps = delta.map(d => {
    if (d < 0) return L('下降 ','down ') + Math.abs(d);
    if (d > 0) return L('上升 ','up ') + d;
    return L('持平','flat');
  }).join(L('，',', '));
  return L('四步依次为'+steps+'。整圈落差之和为 ','The steps are '+steps+'. The loop sum is ') +
    sum(delta) + L('。','.');
}
function bathNote() {
  const track = bathTracks.get(choice), M = track[0].E;
  const peak = Math.max(...track.map(({S}) => S));
  if (M === 0) return L('零应力不动点 (42, 0)：每拍 E₄₂ = 0，S = 0，无位转移。',
    'Zero-stress stationary fixed point (42, 0): E₄₂ = 0 and S = 0 at every tick, with zero bit transfer.');
  if (peak === 6) return L('满应力初态 (21, 0)：六拍入浴至 S = 6（满载），随后六拍回流。',
    'Full-stress seed (21, 0): six ticks fill the bath to S = 6, followed by six ticks of backflow.');
  return L('初态 ('+choice+', 0) 的浴占用峰值为 S = '+peak+'（未满载），十二拍回归。',
    'Seed ('+choice+', 0) reaches peak bath occupancy S = '+peak+' below capacity and returns after 12 ticks.');
}
function updateChoiceNote() {
  if (card !== LOOP && card !== BATH) return;
  const note = card === LOOP ? loopNote() : bathNote();
  text('presetNote',note);
  $('tour').querySelector('.tour-note').textContent = note;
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
  updateChoiceNote();

  stops.replaceChildren(...p.stops.map(([frame,zh,en]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.dataset.tick = frame;
    b.textContent = L(zh,en);
    return b;
  }));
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
  const coverInset = TRV.thumbMode ? .9 : 1;
  const { width, height = 1 } = spec();
  const pixels = Math.max(1,Math.min((sc.W-14)/(2*width),(bottom-top)*.49/height))*sc.cam.zoom*coverInset;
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
  updateChoiceNote();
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
window.NO_PERPETUAL_4096_DEBUG = Object.freeze(debug);
