'use strict';

// The public room keeps n₃. Spend each budget unit once, counting only complete ticks.
const pack12 = (p, n, u) => (p & 7) + 8 * (n & 7) + 64 * (u & 63);
const unpack = word => [word & 7, (word >> 3) & 7, (word >> 6) & 63];
function weight(bits) {
  let total = 0;
  for (; bits; bits &= bits - 1) total++;
  return total;
}
const flipLoad = (p, n, u) => weight((p ^ n) & 7) + weight(u & 63);
const clockRate = (bandwidth, load) => Math.floor(bandwidth / (1 + load));
function room(load = 9) {
  function occupant(bits) {
    const load = flipLoad(...bits);
    return { bits, word: pack12(...bits), load, rate: clockRate(10, load) };
  }
  // One representative per load. Flip the three history bits first, then the six inner bits.
  const mask = 2 ** load - 1;
  const traveler = occupant([5, 5, 0]), dweller = occupant([5 ^ (mask & 7), 5, mask >> 3]);
  return { traveler, dweller, ratio: traveler.rate / dweller.rate };
}
const intervalSq = (dt, dx) => dt * dt - dx * dx;
function light(load = 9) {
  const rays = [[1, 1], [1, -1]];
  // Each null ray has zero proper duration, even before restricting to their single crossing.
  const overlap = Math.min(...rays.map(ray => Math.sqrt(intervalSq(...ray))));
  return { rays, overlap, load, speed: (9 - load) / 9 };
}
const lorentzTime = (t, x) => (5 * t + 3 * x) / 4;
const positionB = t => 3 * (20 - t) / 5;
function encounter(tilt = 9) {
  const M = [20, 0], Q = [-5, positionB(-5)];
  const horizontalA = M[0] - Q[0], v = -Q[1] / horizontalA;
  const gamma = 1 / Math.sqrt(1 - v * v);
  // At x = 0, t′ = γt. Interpolate from the horizontal slice to equal Lorentz time.
  const advance = lorentzTime(...Q) / gamma - Q[0];
  const P = [Q[0] + advance * tilt / 9, 0];
  const tauA = M[0] - P[0], tauB = Math.sqrt(intervalSq(horizontalA, M[1] - Q[1]));
  return { M, Q, P, v, gamma, tauA, tauB, horizontalA, separation: intervalSq(P[0] - Q[0], P[1] - Q[1]) };
}
const river = (v = .5, D = 3) => ({ v, D, down: D / (1 + v), up: D / (1 - v) });
function cascade(shared = true) {
  const loads = shared ? [0, 3, 11] : [3, 0];
  return { loads, rates: loads.map(load => clockRate(12, load)) };
}

const { kit, L, palette: P } = window.TRV;
const { add, scale } = kit.v3;
const { TAU, clamp } = kit;
const $ = id => document.getElementById(id);
const text = (id, value) => { $(id).textContent = value; };
const stage = $('stage'), handle = $('stageHandle'), stops = $('stops');
const ids = [...$('presets').querySelectorAll('[data-preset]')].map(b => b.dataset.preset);
const [ROOM, LIGHT, TILT, RIVER, CASCADE] = ids;
const seq = n => Array.from({ length: n }, (_, i) => i);
const sample = (n, fn) => seq(n + 1).map(i => fn(i / n));
const fmt = n => String(+n.toFixed(3)).replace('-', '−');
const pair = point => '(' + point.map(fmt).join(', ') + ')';
const colors = [P.cyan, P.magenta, P.violet];
const presets = {
  [ROOM]: {
    solve: room, scene: drawRoom, view: [-.23, .21, 1], span: [2.15, .36, 1.19],
    max: 9, end: 10, still: 10, rate: 2,
    title: ['同一像素 · n₃ = 5', 'Same pixel · n₃ = 5'],
    caption: ['每只钟各有 10 份预算', 'Each clock has a budget of 10'],
    note: ['两只钟都在 5 号房。把住客的负载从 0 拉到 9，数一数两根指针各走几格。', 'Both clocks show room 5. Raise the load from 0 to 9 and count the steps of each hand.'],
    dial: ['住客翻转负载', 'Flip load of the dweller'], stops: [['空载', 'Empty'], ['满载', 'Full']],
    legend: [['cy', '旅人', 'Traveler'], ['mg', '住客', 'Dweller'], ['vi', '内部位', 'Internal bits']],
    trend: ['预算与已走拍数', 'Clock ticks vs. budget spent'],
  },
  [LIGHT]: {
    solve: light, scene: drawLight, view: [-.31, .27, 1], span: [1.03, 1.03, 1.03],
    max: 9, end: 12, still: 6, rate: 2,
    title: ['相交一刻 · c = 1', 'One crossing · c = 1'],
    caption: ['光线沿锥面走，时间向上', 'Light follows the cone. Time runs upward.'],
    note: ['两束光只共用一个事件。把九份跳跃额度都折入内部循环，品红线就留在房间里。', 'Two rays share one event. Fold all nine jumps inward and the magenta path stays in the room.'],
    dial: ['折入内部的份额', 'Jumps folded inward'], stops: [['展开', 'Free'], ['折叠', 'Folded']],
    legend: [['cy', '光线', 'Light'], ['mg', '外部运动', 'Motion'], ['vi', '内部循环', 'Circulation']],
    trend: ['位置随时间的变化', 'Position over time'],
  },
  [TILT]: {
    solve: encounter, scene: drawEncounter, view: [0, .34, 1], span: [16, 9, 15.5],
    max: 9, end: 9, still: 9, rate: 1.5,
    title: ['同一相遇点 · M(20, 0)', 'One meeting · M(20, 0)'],
    caption: ['时间向上，空间向右。虚线标出 t = −5。', 'Time up, space right. The dashed line marks t = −5.'],
    note: ['绕 Q 点倾斜切片。A 剩下的时间从 25 拍缩到 16 拍，B 始终还剩 20 拍。', 'Pivot the plane about Q. The wait for A falls from 25 to 16 ticks. B still has 20.'],
    dial: ['A 的切点前移', 'Advance on A'], stops: [['A 切片', 'A slice'], ['B 切片', 'B slice']],
    legend: [['cy', '静止 A', 'A at rest'], ['mg', '来者 B', 'B approaching'], ['vi', '同时面', 'Slice'], ['dm', '光锥', 'Light cone']],
    trend: ['切点前移，距相遇还剩几拍？', 'Ticks left until M vs. advance on A'],
  },
  [RIVER]: {
    solve: n => river(n / 10), scene: drawRiver, view: [-.35, .77, 1], span: [1.85, 1.01, .57],
    // At downstream arrival the other signal is only one third of the way across.
    max: 5, end: 6, still: 2, rate: 1,
    title: ['自由落体河流 · D = 3', 'Gullstrand–Painlevé · D = 3'],
    caption: ['水向负 x 流，光相对水速为 1', 'Flow toward −x, local light speed 1'],
    note: ['把流速调到 1/2。顺流信号到岸时，逆流信号刚走完三分之一。', 'Set the current to 1/2. When the downstream signal arrives, the other has covered just one third.'],
    dial: ['河流速率', 'Flow speed'], stops: [['静水', 'Still'], ['流入', 'Inflow']],
    legend: [['cy', '顺流', 'Downstream'], ['mg', '逆流', 'Upstream'], ['vi', '河面', 'River']],
    trend: ['两束光各走了多远？', 'Distance traveled in each direction'],
  },
  [CASCADE]: {
    solve: n => cascade(n === 1), scene: drawCascade, view: [-.27, .29, 1], span: [2.13, .66, 1.29],
    max: 1, end: 12, still: 12, rate: 2,
    title: ['巨引源 · B = 12', 'Great Attractor · B = 12'],
    caption: ['两种负载分配，同一份预算', 'Change the loads, keep the budget'],
    note: ['先看两体中较慢的 A。加入共同下游后，B 走得比 A 慢，却比最深处的钟快。', 'A is slower in the local pair. With a shared sink, B runs slower than A and faster than the deepest clock.'],
    dial: ['吸引模型', 'Attraction model'], stops: [['局部两体', 'Local pair'], ['共享三体', 'Shared sink']],
    legend: [['cy', 'A', 'A'], ['mg', 'B', 'B'], ['vi', '巨引源', 'Great Attractor']],
    trend: ['同一预算下的各层拍数', 'Ticks at each level for the same budget'],
  },
};

let card = ROOM, dial, result, opening = true;
const spec = () => presets[card];
const tick = () => Math.round(clock.t);
const tube = (key, path, color, width, alpha = 1) =>
  sc.tube(key, path, { color, width, alpha, pick: false });
const bead = (key, pos, color, r) => sc.bead(pos, { key, color, r });

// Fit the projected extents between the actual HUD bands. Hold the fit fixed when zooming.
function frame() {
  const heading = stage.querySelector('.hud-tl'), legend = stage.querySelector('.hud-bl');
  const top = TRV.thumbMode ? 0 : Math.max(heading.offsetTop + heading.offsetHeight, stops.offsetTop + stops.offsetHeight) + 4;
  const bottom = TRV.thumbMode ? sc.H : legend.offsetTop - 4;
  stage.style.setProperty('--scene-top', top + 'px');
  stage.style.setProperty('--scene-bottom', sc.H - bottom + 'px');
  const basis = [[1,0,0], [0,1,0], [0,0,1]].map(axis => sc.p(axis));
  const up = basis.map(q => (sc.cy - q[1]) / sc.unit);
  const origin = scale(up, (sc.cy - (top + bottom) / 2) / sc.unit);
  const extent = (c, center) => spec().span.reduce((s, a, i) => s + a * Math.abs(basis[i][c] - center), 0);
  const w = sc.W / extent(0, sc.cx), h = (bottom - top) / extent(1, sc.cy);
  const r = Math.max(.001, Math.min(w, h) * .482 * sc.cam.zoom);
  const size = clamp(r * sc.unit * spec().span[0] / 39, 2.8, 8);
  const labels = [];
  function tag(key, pos, title, color, dx, dy) {
    if (TRV.thumbMode) return;
    const [x,y] = sc.p(pos);
    const hw = title.replace(/<\/?sub>/g,'').length * 3.65 + 6;
    const cx = x + dx, cy = y + dy;
    if (cx < hw || cx > sc.W - hw || cy < top + 11 || cy > bottom - 11) return;
    if (labels.some(([a,b,m]) => Math.abs(a - cx) < m + hw && Math.abs(b - cy) < 24)) return;
    labels.push([cx, cy, hw]);
    sc.tag(key, pos, title, 'num backed c-' + color, { dx, dy, occlude: false });
  }
  return { point: v => add(origin, scale(v, r)), size, r, top, bottom, tag };
}

// Clock faces use the same twelve divisions in the room and at every depth of the cascade.
function face({ point, size }, key, [x,y,z], radius, color, count) {
  const at = (u, v, depth = 0) => point([x + radius*v*Math.sin(u), y + radius*depth, z + radius*v*Math.cos(u)]);
  const rim = (u,v) => at(u, .86 + .14*Math.cos(v), -.16*Math.sin(v));
  sc.surface(key + '-rim', rim, {
    u: [0,TAU], v: [0,TAU], nu: 72, nv: 20, color, grid: { every: [6, 10], alpha: .15 },
  });
  sc.surface(key + '-face', (u,v) => at(u, v, .16*(1-v*v)), {
    u: [0,TAU], v: [0,.79], nu: 72, nv: 14, value: (_,v) => v*v,
    colors: [P.stage, color], range: [0,3.3], grid: { every: [6,7], alpha: .12 },
  });
  for (const i of seq(12)) {
    const u = TAU * i / 12;
    sc.line([at(u, i % 3 ? .61 : .52), at(u, .7)], { color: P.ink, width: i % 3 ? 1.3 : 2.5 });
  }
  const hub = at(0,0,-.1), tip = at(TAU*count/12,.57,-.1);
  tube(key + '-hand', [hub,tip], color, size*.9);
  bead(key + '-pin', hub, P.sigma, size*.86);
  bead(key + '-tip', tip, color, size*.8);
}
function drawRoom(area, t) {
  const { point, tag, size } = area;
  const clockY = .05, z = .24;
  [result.traveler, result.dweller].forEach(({ word, load }, i) => {
    const x = (i ? 1 : -1)*1.08;
    const n = clockRate(t, load);
    face(area, 'clock' + i, [x, clockY, z], .93, colors[i], n);
    // Keep the inscription opposite the hand as it passes six o'clock.
    tag('word' + i, point([x,-.11,z + (n >= 5 && n <= 7 ? .37 : -.38)]),
      word + ' · τ=' + n, i ? 'mg' : 'cy', 0, 0);
    sc.line([point([x,0,z-.94]), point([x,0,-.97])], { color: colors[i], alpha: .65 });
  });
  // Both histories feed the same public three-bit reading. The lower rail tracks hidden flips.
  for (const i of seq(3)) {
    const bit = (result.traveler.bits[1] >> (2-i)) & 1;
    bead('pixel' + i, point([(i-1)*.14,0,.24]), bit ? P.cyan : P.dim, size*.9);
  }
  const bitPoint = i => point([(i - 4.5)*.24, 0, -.97]);
  tube('register', [bitPoint(0),bitPoint(9)], P.violet, size*.46, .55);
  for (let i = 1; i <= 9; i++) bead('flip' + i, bitPoint(i), i <= dial ? P.violet : P.dim, size*.83);
  return bitPoint(dial);
}
function drawLight({ point, size, tag }, t) {
  const at = (time,x,y = 0) => point([x / 6, y / 6, time / 6]);
  const when = t - 6;
  for (const s of [-1,1]) {
    const shell = (u,v) => at(s*v, v*Math.cos(u), v*Math.sin(u));
    sc.surface('cone' + s, shell, {
      u: [0,TAU], v: [0,6], nu: 60, nv: 12, color: P.cyan, alpha: .21,
      grid: { every: [5,3], alpha: .24, color: P.cyan },
    });
    tube('base' + s, sample(64, f => shell(f*TAU,6)), P.cyan, size*.43);
    tube('null' + s, [at(-6,-6*s), at(6,6*s)], P.cyan, size*.95);
    bead('ray' + s, at(when, s*when), P.cyan, size*1.31);
  }
  const motion = time => at(time,time*result.speed);
  if (dial) {
    // A schematic coil encodes circulation around the physical worldline, never extra displacement.
    tube('circulation', sample(144, f => {
      const time = f*12 - 6, a = TAU*dial*f, r = .78*dial/9;
      return at(time, time*result.speed + r*Math.cos(a), r*Math.sin(a));
    }), P.violet, size*.54);
    tube('fold', [motion(-6), motion(6)], P.magenta, size);
    bead('folded', motion(when), P.magenta, size*1.4);
  }
  tag('null', at(4,-4), 'Δτ = 0', 'cy', -32, 0);
  tag('crossing', at(0,0), '(0, 0)', 'cy', -44, 0);
  return motion(-4);
}
function drawEncounter({ point, size, tag }) {
  const { M, P: cut, Q } = result;
  const at = (time, x, y = 0) => point([x-8, y, time-7]);
  const slice = (x,y) => at(cut[0] + (Q[0] - cut[0]) * x / Q[1], x, y);
  const a = at(...cut), b = at(...Q), m = at(...M), start = at(Q[0],0);
  // The rim is the farthest light from Q can get in nine ticks. It misses A by six.
  const cone = (u,r) => at(Q[0]+r,Q[1]+r*Math.cos(u),r*Math.sin(u));
  sc.surface('futureOfQ',cone,{
    u: [0,TAU], v: [0,9], nu: 48, nv: 12, color: P.dim, alpha: .22,
    grid: { every: [6,4], color: P.dim, alpha: .36 },
  });
  tube('horizon',sample(64, f => cone(TAU*f,9)), P.dim, size*.36);
  sc.surface('simultaneity', slice, {
    u: [-5,20], v: [-9,9], nu: 20, nv: 12, color: P.violet, alpha: .41,
    grid: { every: [4,3], color: P.violet, alpha: .62 },
  });
  sc.line([slice(-5,-9),slice(20,-9),slice(20,9),slice(-5,9)], { close: true, color: P.violet, width: 1.6 });
  sc.line([at(-5,-5),at(-5,20)], { color: P.sigma, dash: [6,5], width: 2 });
  tube('slice', [a,b], P.violet, size*.8);
  if (dial) tube('pastA', [start,a], P.cyan, size*.7, .42);
  tube('A', [a,m], P.cyan, size*1.16);
  tube('B', [b,m], P.magenta, size*1.16);
  for (let i = 0; i < 25; i += 5) {
    if (i > dial) bead('timeA' + i, at(i-5,0), P.cyan, size*.69);
    bead('timeB' + i, at(i-5,positionB(i-5)), P.magenta, size*.69);
  }
  bead('M', m, P.sigma, size*1.62);
  bead('Q', b, P.magenta, size*1.52);
  bead('P', a, P.cyan, size*1.4);
  tag('M', m, 'M (20,0)', 'cy', 49, 0);
  const compact = sc.W < 440;
  tag('P', a, 'P<sub>A</sub> (' + fmt(cut[0]) + ',0)', 'cy', compact ? 0 : -62, compact ? -32 : 0);
  tag('Q', b, 'Q<sub>B</sub> (−5,15)', 'mg', compact ? 0 : 56, compact ? 24 : 0);
  return a;
}

function drawRiver({ point, size, tag }, t) {
  const { v, D, down, up } = result;
  // x increases to the right. Height is a visual guide to the direction of inflow.
  const water = (x,y,h = 0) => point([x, y, .41*x*v + .17*y + h + .045*Math.cos(6*(x + v*t) + 2*y)]);
  sc.surface('inflow', water, {
    u: [-1.8,1.8], v: [-1,1], nu: 72, nv: 36,
    value: x => x, colors: [P.violet,P.stage,P.violet], range: [-2,2],
    grid: { every: [4,6], color: P.sigma, alpha: .2 },
  });
  [down,up].forEach((time,i) => {
    const side = i ? -1 : 1;
    const lane = f => water(side*D*(.5 - f), side*.61, .06);
    const reached = Math.min(t/time,1);
    if (reached < 1) {
      tube('ahead' + i, sample(48, f => lane(reached + f*(1-reached))), colors[i], size*.48, .45);
    }
    if (reached > 0) tube('signal' + i, sample(48, f => lane(f*reached)), colors[i], size*.85);
    sc.arrow(lane(.87), lane(1), { color: colors[i], width: size*.69, headSize: size*2 });
    bead('arrival' + i, lane(reached), colors[i], size*1.52);
    tag('signal' + i, lane(.08), 't = ' + fmt(time), i ? 'mg' : 'cy', 0, i ? 22 : -22);
  });
  if (v) for (const i of seq(5)) {
    const x = 1.65 - ((.64*i + v*t) % 3.2);
    sc.arrow(water(x,0,.07), water(x-.24,0,.07), { color: P.sigma, width: size*.42 });
  }
  return water(v*2,0,.1);
}
function drawCascade(area, t) {
  const { point, size, tag } = area;
  const { loads, rates } = result;
  const tiers = loads.map((load,i) => {
    const x = (i - (loads.length-1)/2)*1.43, z = dial ? -.68*(i-1) : (i ? .36 : -.36);
    const pos = point([x,0,z]);
    const sink = (u,v) => {
      const r = .14 + .52*v;
      return point([x+r*Math.cos(u), r*Math.sin(u), z-.53 + .38*Math.sqrt(v)]);
    };
    sc.surface('well' + i, sink, {
      u: [0,TAU], v: [0,1], nu: 64, nv: 20, colors: [P.stage,colors[i]], value: (_,v) => v,
      grid: { every: [8,5], alpha: .22 }, alpha: .7,
    });
    face(area, 'tier' + i, [x,-.08,z], .37, colors[i], clockRate(t,load));
    tag('tier' + i, point([x,0,z+.44]), ['A','B','M<sub>max</sub>'][i] + ' · ' + rates[i], ['cy','mg','vi'][i], 0, -6);
    return pos;
  });
  for (let i = 1; i < tiers.length; i++) {
    const a = tiers[i-1], b = tiers[i];
    const at = f => add(scale(a,1-f),scale(b,f));
    if (dial) sc.arrow(at(.29),at(.71), { color: P.sigma, width: size*.56, headSize: size*1.8 });
    else tube('pair', [at(.29),at(.71)], P.sigma, size*.56);
  }
  // Select the downstream rim so even the smallest clock hand remains visible.
  return point(dial ? [1.43,0,-1.1] : [-.715,0,-.84]);
}

function draw() {
  TRV.hudFit();
  sc.begin();
  const area = frame();
  const active = spec().scene(area, tick());
  const [x,y,z] = sc.p(active);
  const radius = TRV.still ? area.size*1.8 : Math.min(area.size*1.7, 7);
  // Keep the visible collar and the HTML drag target on the same projection.
  const marker = add(active, scale(sc.facing(), area.r*spec().span[0]*2 - z));
  sc.ring(marker, { key: 'collar', color: P.amber, r: radius });
  bead('selection', marker, P.amber, radius*.48);
  sc.end();
  const margin = handle.offsetWidth/2 + 3;
  handle.style.left = clamp(x, margin, sc.W - margin) + 'px';
  handle.style.top = clamp(y, area.top + margin, area.bottom - margin) + 'px';
  strip(tick());
}

function progress(t) {
  if (card === ROOM) return [result.traveler,result.dweller].map(c => clockRate(t,c.load));
  if (card === LIGHT) return [t-6, (t-6)*result.speed, 6-t];
  if (card === TILT) {
    const slice = encounter(t);
    return [slice.tauA, slice.tauB];
  }
  if (card === RIVER) return [result.down,result.up].map(time => result.D*Math.min(1,t/time));
  return result.loads.map(l => clockRate(t,l));
}
function strip(t) {
  const cv = $('trend');
  if (!cv.clientWidth) return;
  const { end } = spec();
  const stairs = card === ROOM || card === CASCADE;
  const rows = seq(end+1).map(progress);
  const ticks = card === LIGHT ? [-6,-3,0,3,6] : card === RIVER ? [0,1,2,3]
    : card === TILT ? [16,18,20,22,25] : card === ROOM ? [0,2,4,6,8,10] : [0,3,6,9,12];
  const chart = kit.plot(cv, { x: [0,end], y: [ticks[0],ticks.at(-1)], pad: [32,22,12,22] });
  chart.axes({ xTicks: seq(end+1).filter(i => card === TILT || i % Math.ceil(end/8) === 0 || i === end),
    xFmt: i => card === LIGHT ? fmt(i-6) : i, xGrid: true, yTicks: ticks });
  rows[0].forEach((_,j) => {
    // The wavefront stops exactly at the bank, including between integer ticks.
    const line = card === RIVER ? [[0,0],[j ? result.up : result.down,result.D],[end,result.D]]
      : rows.flatMap((row,i) => stairs && i ? [[i,rows[i-1][j]],[i,row[j]]] : [[i,row[j]]]);
    const color = j === 2 && card === LIGHT ? P.cyan : colors[j];
    chart.line(line, color, { width: 2.3, dash: j === 1 ? [6,3] : [] });
    chart.dot(t,rows[t][j],color,4.5);
  });
  chart.vline(t,P.amber,{ alpha: .7 });
}

function show(headline, rows, detail) {
  text('stageResult', headline);
  text('detail', detail);
  $('readouts').innerHTML = rows.map(([id,label,value], i) =>
    '<div class="wide' + (i ? '' : ' key') + '"><dt>' + label + '</dt><dd id="' + id + '">' + value + '</dd></div>').join('');
}
function update(t) {
  const values = progress(t).map(fmt).join(' / ');
  text('trendValue', values);
  if (card === ROOM) {
    const { traveler: a, dweller: b } = result;
    const rates = a.rate + ' : ' + b.rate;
    show('B = 10  ·  ' + rates + '  ·  ℓ = ' + dial, [
      ['result', L('每份预算的拍数', 'Ticks per budget'), rates],
      ['travelerWord', L('旅人 ', 'Traveler ') + pair(a.bits), a.word],
      ['dwellerWord', L('住客 ', 'Dweller ') + pair(b.bits), b.word],
      ['loads', L('内部翻转', 'Internal flips'), a.load + ' / ' + b.load],
      ['spent', L('已走拍数', 'Elapsed ticks'), values],
    ], L('固定 §38.53 的编号，公共像素 n₃ = 5。§39.19 采用另一种位序，负载不变。', 'Codes follow §38.53 with n₃ fixed at 5. The bit order in §39.19 changes the codes but preserves the loads.'));
  } else if (card === LIGHT) {
    const { overlap, speed, rays } = result;
    show('Δτ = ' + overlap + '  ·  ' + L('外部速率', 'External speed') + ' = ' + fmt(speed), [
      ['result', L('光线重叠拍数', 'Shared proper ticks'), overlap],
      ['rays', L('光线 (Δt, Δx)', 'Rays (Δt, Δx)'), rays.map(pair).join(' / ')],
      ['null', 'Δτ²', rays.map(r => intervalSq(...r)).join(' / ')],
      ['foldLoad', L('内部循环份额', 'Internal share'), dial + ' / 9'],
      ['speed', L('外部速率', 'External speed'), fmt(speed)],
      ['position', L('折叠位置 x', 'Folded position x'), fmt(progress(t)[1])],
    ], 'v = (9 − ℓ) / 9\n' + L('模型将九份额度分给内外两种运动。紫色螺旋表示内部循环。', 'The model splits nine jumps between motion and circulation. The violet coil depicts internal motion.'));
  } else if (card === TILT) {
    const { P: a, Q: b, tauA, tauB, horizontalA, separation } = result;
    const equation = dial === 9 ? '5t + 3x = 20' : dial ? '15t + ' + dial + 'x = ' + fmt(15*a[0]) : 't = −5';
    show(equation + '  ·  Δs² = ' + fmt(separation) + '  ·  Δτ = ' + tauA + ' / ' + tauB, [
      ['result', L('类空间隔 Δs²', 'Spacelike interval Δs²'), fmt(separation)],
      ['tauA', 'P<sub>A</sub> ' + pair(a) + ' → M · Δτ', tauA],
      ['tauB', 'Q<sub>B</sub> ' + pair(b) + ' → M · Δτ', tauB],
      ['horizontalA', L('A 从水平面到 M', 'A from horizontal slice to M'), horizontalA],
      ['times', 't′(P<sub>A</sub>) / t′(Q<sub>B</sub>)', [lorentzTime(...a),lorentzTime(...b)].map(fmt).join(' / ')],
      ['path', L('B 的世界线', 'Worldline of B'), '5x = 3(20 − t)'],
    ], 'v = −3/5  ·  γ = 5/4\nt′ = (5t + 3x)/4\n' +
      L('两点间不能传信。Q 发出的光在 9 拍内只能走 9 格，离 A 还差 6 格。',
        'No signal connects the two events. In nine ticks, light from Q still falls six units short of A.'));
  } else if (card === RIVER) {
    const { down, up, v, D } = result;
    const times = [down,up].map(fmt).join(' / ');
    show('v = ' + fmt(v) + '  ·  t↓ / t↑ = ' + times, [
      ['result', L('顺流 / 逆流拍数', 'Downstream / upstream ticks'), times],
      ['down', 'D / (1 + v)', fmt(down)],
      ['up', 'D / (1 − v)', fmt(up)],
      ['speeds', L('坐标速度', 'Coordinate velocities'), [-(1+v),1-v].map(fmt).join(' / ')],
      ['distance', L('已走距离', 'Distance traveled'), values],
    ], 'ds² = −dt² + (dx + v dt)²\nD = ' + D + '  ·  ' + L('顺流朝负 x。', 'Downstream is toward negative x.'));
  } else {
    const { rates, loads } = result;
    const names = dial ? 'A → B → Mₘₐₓ' : 'A / B';
    const rateText = rates.join(' : ');
    show(names + '  ·  ' + rateText, [
      ['result', names, rateText],
      ['loads', L('各层负载', 'Loads'), loads.join(' / ')],
      ['spent', L('已走拍数', 'Elapsed ticks'), values],
      ['local', L('两体对照', 'Local pair'), cascade(false).rates.join(' &lt; ')],
      ['shared', L('共享下游', 'Shared sink'), cascade(true).rates.join(' : ')],
    ], dial ? L('B 比上游 A 慢，却比汇点快。', 'B runs slower than upstream A but faster than the sink.')
      : L('局部拉力下 A 负载更高，走得更慢。', 'In the local pair, A carries the greater load and ticks more slowly.'));
  }
  paint();
}

const paint = kit.painter(draw, [stage, stops, $('trend'), stage.querySelector('.hud-tl'), stage.querySelector('.hud-bl')]);
const sc = kit.solid(stage, { canvas: $('cv'), onChange: paint });
let inView = true, rendered;
const clock = kit.clock({
  range: $('lam'), rangeStep: 1, play: $('play'), label: $('tau'), step: 1,
  format: (t,max) => Math.round(t) + ' <small>/ ' + max + '</small>',
  onChange(t,c) {
    if (c.playing && !inView) return c.pause();
    const n = Math.round(t);
    if (!c.playing && n !== t) c.set(n, true);
    if (rendered !== n) {
      rendered = n;
      if (card === TILT) applyDial(n);
      else {
        update(n);
        if (!inView) sc.refresh();
      }
    }
  },
});
if (TRV.embed && window.IntersectionObserver) {
  new IntersectionObserver(entries => {
    inView = entries.at(-1).isIntersecting;
    if (!inView) clock.pause();
  }).observe(stage);
}

const views = kit.chips($('views'), 'view', name =>
  sc.view(name === 'front' ? [0,card === RIVER ? Math.PI/2 : 0,1] : spec().view, 200));
const comparisons = kit.chips(stops, 'stop', value => setDial(+value));
function setDial(n) {
  clock.pause();
  const next = clamp(Math.round(n), 0, spec().max);
  if (card === TILT) clock.set(next);
  else applyDial(next);
}
function applyDial(n) {
  dial = n;
  result = spec().solve(dial);
  $('dial').value = dial;
  const value = card === CASCADE ? L(...spec().stops[dial]) : card === RIVER ? fmt(result.v) : dial + ' / ' + spec().max;
  text('value',value);
  $('dial').setAttribute('aria-valuetext',value);
  handle.setAttribute('aria-valuetext',value);
  handle.setAttribute('aria-valuenow',dial);
  comparisons.set(dial,true);
  const local = card === CASCADE && !dial;
  const free = card === LIGHT && !dial;
  text('stageTitle', local ? L('局部两体 · B = 12','Local pair · B = 12') : L(...spec().title));
  const legend = spec().legend.slice(0, local ? 2 : free ? 1 : undefined);
  $('legend').innerHTML = legend.map(([color,zh,en]) =>
    '<span><i class="sw ' + color + '"></i>' + L(zh,en) + '</span>').join('');
  update(tick());
  if (!inView) sc.refresh();
}
function localize() {
  const p = spec();
  text('stageCaption',L(...p.caption));
  text('flatLabel',card === RIVER ? L('俯视','Top') : L('正视','Front'));
  text('dialLabel',L(...p.dial));
  text('trendTitle',L(...p.trend));
  text('viewHelp',L('用 A D W S 旋转，加减键缩放，R 复位。左右拖动琥珀环或用方向键改变参数。',
    'Use A D W S to orbit, plus and minus to zoom, R to reset. Drag the amber ring horizontally or use the arrow keys.'));
  handle.title = L('左右拖动改变参数', 'Drag horizontally to adjust');
  stops.innerHTML = p.stops.map((label,i) =>
    '<button type="button" class="chip" data-stop="' + i*p.max + '">' + L(...label) + '</button>').join('');
  applyDial(card === TILT ? tick() : dial);
}
const cards = kit.cards($('presets'), {
  presets, noteEl: $('presetNote'), tour: $('tour'),
  notes: Object.fromEntries(ids.map(id => [id,presets[id].note])),
  onPick(id) {
    clock.pause();
    card = id;
    const p = spec();
    dial = p.max;
    $('dial').max = p.max;
    handle.setAttribute('aria-valuemax',p.max);
    views.set('orbit',true);
    sc.view(p.view,0);
    clock.rate = p.rate;
    clock.setMax(p.end,true);
    const play = !TRV.still && (!opening || TRV.figure);
    clock.set(play ? 0 : p.still,true);
    rendered = tick();
    localize();
    if (play && opening) {
      kit.autoplay({
        play() { inView = true; clock.play(); },
        pause: clock.pause,
        get playing() { return clock.playing; },
      },stage);
    } else if (play) {
      if (!inView) {
        stage.scrollIntoView({ block: 'center', behavior: 'instant' });
        inView = true;
      }
      clock.play();
    }
  },
});

$('dial').oninput = e => setDial(e.target.valueAsNumber);
$('rew').onclick = () => { clock.pause(); clock.set(0); };
$('step').onclick = () => { clock.pause(); clock.stepBy(1); };
$('resetView').onclick = () => views.set('orbit');
for (const id of ['rew','step','resetView','stageHandle']) {
  $(id).addEventListener('click',e => {
    if (e.detail > 0) stage.focus({ preventScroll: true });
  });
}
let drag;
handle.addEventListener('pointerdown',e => {
  if (e.button !== 0 || drag) return;
  clock.pause();
  drag = { id: e.pointerId, x: e.clientX, start: dial, span: Math.min(sc.W*.55, 220) };
  handle.setPointerCapture(e.pointerId);
});
handle.addEventListener('pointermove',e => {
  if (drag?.id !== e.pointerId) return;
  setDial(drag.start + (e.clientX - drag.x)*spec().max / drag.span);
});
handle.addEventListener('lostpointercapture',() => { drag = null; });
handle.addEventListener('keydown',e => {
  const delta = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
  if (!delta && e.key !== 'Home' && e.key !== 'End') return;
  e.preventDefault();
  e.stopPropagation();
  setDial(delta ? dial + delta : e.key === 'Home' ? 0 : spec().max);
});
stage.addEventListener('keydown',e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  const { yaw,pitch,zoom } = sc.cam, key = e.key.toLowerCase();
  const turn = { a: [.18,0], d: [-.18,0], w: [0,.14], s: [0,-.14] }[key];
  if (turn) sc.view([yaw+turn[0],clamp(pitch+turn[1],-1.5,1.5),zoom],120);
  else if (['+','=','-'].includes(key)) sc.view([yaw,pitch,clamp(zoom*(key === '-' ? 1/1.15 : 1.15),.6,2.6)],120);
  else return;
  e.preventDefault();
});

const drawer = $('drawer'), info = $('infoBtn'), app = $('app');
info.addEventListener('click',clock.pause);
const theory = TRV.drawer({ drawer, open: info, close: $('closeInfo') });
function syncDrawerModal() {
  if (!drawer.hidden) {
    app.inert = true;
    app.setAttribute('aria-hidden','true');
    if (!drawer.contains(document.activeElement)) $('closeInfo').focus();
    return;
  }
  const returnFocus = app.inert;
  app.inert = false;
  app.removeAttribute('aria-hidden');
  if (returnFocus) info.focus();
}
new MutationObserver(syncDrawerModal).observe(drawer,{ attributes: true, attributeFilter: ['hidden'] });
syncDrawerModal();
const focusable = 'a[href],button:enabled,input:enabled,select:enabled,textarea:enabled,[tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown',e => {
  if (drawer.hidden || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key.toLowerCase() === 'e') {
    e.preventDefault();
    theory.close();
    return;
  }
  if (e.key !== 'Tab') return;
  const list = [...drawer.querySelectorAll(focusable)].filter(el =>
    el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden');
  const first = list[0], last = list.at(-1);
  if (!drawer.contains(document.activeElement) || document.activeElement === (e.shiftKey ? first : last)) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  }
},true);
const copy = drawer.querySelector('.drawer-evidence');
copy.replaceChildren(...Array.from($('evidence').querySelectorAll('.lean'), box => box.cloneNode(true)));
for (const el of copy.querySelectorAll('[id]')) el.removeAttribute('id');
kit.keys({
  ...Object.fromEntries(ids.map((id,i) => [String(i+1), () => cards.pick(id)])),
  r: () => views.set('orbit'),
  e: () => { if (!TRV.figure) info.click(); },
});
TRV.onLang(localize);
cards.pick(cards.initial(ROOM));
opening = false;
window.TRV_THUMB = async () => { cards.pick(ROOM); await kit.ready(); paint.now(); };
window.ASYMMETRIC_ENCOUNTER_RIVER_DEBUG = Object.freeze({
  pack12, unpack, flipLoad, clockRate, room, intervalSq, light, lorentzTime, encounter, river, cascade,
  get state() { return { card, t: clock.t, playing: clock.playing, dial, view: views.value, result: structuredClone(result) }; },
});
