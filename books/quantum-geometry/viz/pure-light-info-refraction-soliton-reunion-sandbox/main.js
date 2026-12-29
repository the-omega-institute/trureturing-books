'use strict';

const range = n => Array.from({ length: n }, (_, i) => i);
const properTimeSq = (t, dx) => t*t - dx*dx;

// §39.20.1, u₆ = 42. A return of the internal pair has no spatial premise.
function booleanOrbit() {
  let p = 0, n = 1;
  const pairs = [];
  do {
    pairs.push([p, n]);
    const rotated = (n >> 1) | ((n & 1) << 2);
    [p, n] = [n, p ^ rotated];
  } while (p !== 0 || n !== 1);
  return pairs;
}
const orbit = booleanOrbit();
const jointPeriod = orbit.length * 2; // The period of this orbit is odd.
function nullWalk(t) {
  const x = t % 2, phase = t % orbit.length;
  const step = x ? -1 : 1;
  return { x, phase, pair: [...orbit[phase]], step, micro: properTimeSq(1, step),
    macro: properTimeSq(t, x), spatialReturn: t > 0 && x === 0, jointReturn: t > 0 && !x && !phase };
}

function medium(u6) {
  let rho = 0;
  for (let bits = u6 & 63; bits; bits &= bits - 1) rho++;
  const n = 1 + rho;
  return { u6, rho, n, speed: 1/n };
}
function packet(t, u6, x0 = 0) {
  const m = medium(u6), crossings = Math.floor(t/m.n);
  return { ...m, x0, crossings, x: x0 + crossings, remainder: t % m.n };
}
const ladder = (t, u6 = 42) => [0, 1, u6, 63].map(word => packet(t, word));
function wavefront(t, u6 = 42, incident = 0) {
  const vacuum = packet(t, 0), dense = packet(t, u6);
  const tilt = vacuum.x - dense.x;
  // Initial plane spans five transverse cells. Report the delay separately from its initial slope.
  const slope = Math.tan(incident * Math.PI/180);
  return { vacuum, dense, tilt, slope, difference: 5*slope + tilt };
}

const A = medium(1), B = medium(31), gap = 8;
const meetTime = gap * A.n * B.n / (B.n - A.n);
const meetX = packet(meetTime, A.u6).x;
const meetDensity = A.rho + B.rho, dwell = 1 + meetDensity;
function reunion(t) {
  // Stop the two independent schedules at the joint boundary. The next period belongs to the overlap.
  const until = Math.min(t, meetTime);
  const a = packet(until, A.u6), b = packet(until, B.u6, gap);
  return { a, b, shared: a.x === b.x, boundary: t === meetTime,
    elapsed: Math.max(0, t - meetTime), remaining: Math.max(0, dwell - Math.max(0, t - meetTime)),
    tauA: properTimeSq(until, a.crossings), tauB: properTimeSq(until, b.crossings) };
}
const meeting = reunion(meetTime);
const releaseTime = 8;
function release(t, u6 = 42) {
  const elapsed = Math.max(t - releaseTime, 0);
  const anchor = packet(Math.min(t, releaseTime), u6).x;
  const ray = packet(elapsed, 0);
  return { ...medium(t < releaseTime ? u6 : 0), x: anchor + ray.x, pinned: packet(t, u6).x,
    elapsed, freeX: ray.x, nullSq: properTimeSq(elapsed, ray.x) };
}

const { kit, L, palette: P } = window.TRV;
const { add, scale, unit } = kit.v3;
const $ = id => document.getElementById(id);
const text = (id, value) => { $(id).textContent = value; };
const stage = $('stage'), stops = $('stops'), handle = $('stageHandle');
const ids = Array.from($('presets').children, button => button.dataset.preset);
const [LOOP, LANES, BEND, MEET, FREE] = ids;
const presets = {
  [LOOP]: {
    play: true, end: jointPeriod, still: jointPeriod, rate: 3, stops: [1, 2, 15, 30],
    view: [-.42, .95, 1], draw: drawLoop, model: nullWalk,
    title: ['光环 · 两种返回', 'Light loop · Two returns'],
    caption: ['每步 c = 1，Δτ² = 0 · 内部 15 拍，空间 2 拍', 'Each step · c = 1, Δτ² = 0 · Phase 15, position 2'],
    note: ['第 15 拍，内部状态复原，光还在外轨。到第 30 拍，光与相位一起回到起点。',
      'At tick 15 the bits reset on the outer track. At tick 30 both position and phase return.'],
    legend: [['cyan','去程','Out'], ['magenta','回程','Back'], ['violet','相位环','Phase ring']],
    strip: ['空间折返与相位复位', 'Spatial steps and phase resets'],
  },
  [LANES]: {
    play: true, end: 28, still: 28, rate: 3.5, stops: [0, 7, 14, 28],
    view: [-.31, .39, 1], draw: drawLanes, model: ladder, width: 1.58,
    material: ['第三条波导 u₆', 'Lane 3 · u₆'],
    title: ['同一束光 · 四种延迟', 'One ray · Four delays'],
    caption: ['每多一位 1，跨一格多等一拍', 'One extra tick per cell for each set bit'],
    note: ['虚线跟着自由光走。改变第三条波导的位元，比较同样拍数内走过的格数。',
      'The dashed guide follows free light. Flip a bit in lane 3 and compare distances after the same time.'],
    legend: [['cyan','真空','Vacuum'], ['sigma','两拍','2 ticks'], ['violet','可调','Tunable'], ['magenta','七拍','7 ticks']],
    strip: ['四条路径 · 格数 X', 'Four paths · Cells X'],
  },
  [BEND]: {
    play: true, end: 4, still: 4, rate: .75, stops: [0, 1, 2, 4],
    view: [-.28, .61, .96], draw: drawBend, model: wavefront, width: 1.38,
    material: ['信息结 u₆', 'Knot · u₆'],
    title: ['惠更斯波面 · 两侧的进度差', 'Huygens front · Edge delay'],
    caption: ['慢的一侧落后，波面法线向密处偏', 'The slower edge lags, turning the normal inward'],
    note: ['看两侧各自前进几格。仅靠跨格延迟，波面就会转向信息密度高的一侧。',
      'Compare the advances at both edges. Cell delays alone turn the front toward the denser side.'],
    legend: [['cyan','真空','Vacuum'], ['magenta','信息结','Knot'], ['sigma','法线','Normal']],
    strip: ['两侧推进格数', 'Advance at each edge'],
  },
  [MEET]: {
    play: true, end: meetTime + dwell, still: meetTime, rate: 3, stops: [22, 23, meetTime, meetTime + dwell],
    view: [-.33, .25, 1], draw: drawReunion, model: reunion, width: 1.32,
    title: ['慢光孤子 · 相逢', 'Slow light · Reunion'],
    caption: ['时间向上 · 相逢时', 'Time up · At reunion'],
    note: ['第 22、23 拍同在第 11 格。第 24 拍同时跨入第 12 格，叠加后停留 7 拍。',
      'Both occupy cell 11 at ticks 22 and 23. They enter cell 12 together at 24 and dwell for 7 ticks.'],
    legend: [['cyan','孤子 A','Packet A'], ['magenta','孤子 B','Packet B'], ['violet','停留','Dwell']],
    strip: ['同格与同时跨格', 'Shared cell and joint crossing'],
  },
  [FREE]: {
    play: true, end: 16, still: 16, rate: 2, stops: [0, 7, releaseTime, 16],
    view: [-.52, .27, 1], draw: drawRelease, model: release, width: 1.45,
    material: ['解锁前 u₆', 'Initial load · u₆'],
    title: ['解锁 · 自由波面', 'Release · Free wavefront'],
    caption: ['第 8 拍清空相位负载，之后每拍前进一格', 'The load clears at tick 8. Each new tick adds one cell.'],
    note: ['在第 8 拍把 u₆ 清零。比较散开的波面与保留负载时的位置。',
      'Clear u₆ at tick 8. Compare the expanding front with the position of a packet that kept its load.'],
    legend: [['cyan','自由光','Free light'], ['magenta','保留负载','Still pinned'], ['violet','解锁点','Release']],
    strip: ['解锁前后的格数', 'Cells before and after release'],
  },
};
let card = LOOP, word = 42, incident = 0;
const spec = () => presets[card];
const tick = () => Math.round(clock.t);
const model = t => spec().model(t, word, incident);

// All scenes use the same projected working area between the measured HUD bands.
const { cos, sin, PI } = Math, turn = 2*PI;
const sample = (n, f) => range(n+1).map(i => f(i/n));
const bead = (key, p, color, r) => sc.bead(p, { key, color, r });
const tube = (key, pts, color, width, alpha = 1) =>
  sc.tube(key, pts, { color, width, alpha, pick: false, glow: .34 });
function frame() {
  const title = stage.querySelector('.hud-tl'), lower = stage.querySelector('.hud-bl');
  const top = TRV.thumbMode ? 0 : Math.max(title.offsetTop + title.offsetHeight, stops.offsetTop + stops.offsetHeight) + 5;
  const bottom = TRV.thumbMode ? sc.H : lower.offsetTop - 5;
  stage.style.setProperty('--scene-top', top + 'px');
  stage.style.setProperty('--scene-bottom', sc.H - bottom + 'px');
  const up = [[1,0,0], [0,1,0], [0,0,1]].map(axis => (sc.cy - sc.p(axis)[1]) / sc.unit);
  const center = scale(up, (sc.cy - (top+bottom)/2) / sc.unit);
  const pixels = Math.max(1, Math.min(sc.W/(spec().width || 1), bottom-top)*.47)*sc.cam.zoom;
  const r = pixels/sc.unit;
  const labels = sc.W > 560 && pixels > 112 && sc.cam.zoom <= 1 &&
    Math.cos(sc.cam.pitch) > .65 && Math.cos(sc.cam.yaw) > .8;
  return { top, bottom, r, labels, point: p => add(center, scale(p, r)), size: kit.clamp(pixels/31, 2.4, 8) };
}

function drawLoop({ point, size }, t, walk) {
  // The azimuth and the two radial tracks encode independent coordinates.
  const shell = (u,v,r = .304) => {
    const radius = .66 + r*cos(v);
    return point([radius*cos(u), radius*sin(u), r*sin(v)]);
  };
  sc.surface('phase', shell, {
    u: [0, turn], v: [0, turn], nu: 150, nv: 48,
    colors: [P.violet, P.cyan], value: (u,v) => .25 + .17*cos(v) + .08*sin(3*u + v),
    grid: { every: [10, 6], alpha: .25 }, pick: false,
  });
  const azimuth = i => -1.14 + turn*i/orbit.length;
  const track = x => x ? .62 : PI - .62;
  const at = (i,x) => shell(azimuth(i), track(x), .34);
  for (const x of [0,1]) {
    const color = x ? P.magenta : P.cyan;
    tube('track'+x, sample(120, f => shell(turn*f, track(x), .331)), color, size*.62);
    for (let i = 0; i < orbit.length; i++) {
      bead('phase-'+x+'-'+i, at(i,x), color, size*.72);
    }
  }
  // Every other leg lands on the second track. After 15 legs the phase repeats on the opposite track.
  for (let j = 0; j < jointPeriod; j++) {
    const x = j%2, color = x ? P.magenta : P.cyan;
    const leg = f => shell(azimuth(j+f), track(x) + (track(1-x)-track(x))*f, .34 + .022*sin(PI*f));
    tube('leg'+j, sample(18, leg), color, size*(j === t-1 ? .95 : .48), j < t ? 1 : .22);
  }
  const head = at(walk.phase, walk.x);
  tube('meridian', sample(48, f => shell(azimuth(walk.phase), turn*f, .317)), P.sigma, size*.36);
  return head;
}

// A rounded packet has a finite longitudinal envelope, with narrow phase rings around its axis.
function packetBody(key, center, axis, length, radius, color, area) {
  const { point, size } = area;
  const a = unit(axis), b = unit(kit.v3.cross(a, [0,1,0])), c = kit.v3.cross(a, b);
  const skin = (u,v) => point(add(center, add(scale(a, length*sin(v)),
    scale(add(scale(b, cos(u)), scale(c, sin(u))), radius*cos(v)**2))));
  sc.surface(key, skin, {
    u: [0, turn], v: [-PI/2, PI/2], nu: 40, nv: 24, colors: [color, P.sigma],
    value: (u,v) => .43*cos(v)**4, grid: { every: [10,4], alpha: .24 }, pick: false,
  });
  for (const i of [-1,0,1]) {
    tube(key+'rib'+i, sample(40, f => skin(turn*f, .4*i)), color, size*.36);
  }
}

const laneColors = () => [P.cyan, P.sigma, P.violet, P.magenta];
function drawLanes(area, t, lanes) {
  const { point, size, r } = area, colors = laneColors();
  const pos = (i,x) => [-1.28 + 2.56*x/28, (1.5-i)*.18, (1.5-i)*.39];
  const anchor = (i,x) => point(pos(i,x));
  for (const [i, lane] of lanes.entries()) {
    const color = colors[i];
    const wall = (u,x) => point(add(pos(i,x), [0, .123*cos(u), .123*sin(u)]));
    sc.surface('guide'+i, wall, {
      u: [0,turn], v: [0,28], nu: 32, nv: 56, color,
      alpha: .18, grid: { every: [8,2], color, alpha: .33 }, pick: false,
    });
    for (const x of [0,28]) tube('port'+i+'-'+x, sample(32, f => wall(turn*f,x)), color, size*.55);
    if (lane.x) {
      sc.tube('fill'+i, [anchor(i,0), anchor(i,lane.x)], { r: .069*r, color, sides: 20, pick: false });
      tube('pulse'+i, sample(96, f => wall(turn*(f*lane.n - lane.remainder/lane.n), f*lane.x)),
        color, size*.42, .9);
    }
    packetBody('wave'+i, pos(i,lane.x), [1,0,0], .16, .134, color, area);
    bead('lane'+i, anchor(i,lane.x), color, size);
    if (area.labels) {
      sc.tag('index'+i, anchor(i,0), 'n='+lane.n, 'num backed', { dx: -40, occlude: false });
      sc.tag('count'+i, anchor(i,28), 'X='+lane.x, 'num backed', { dx: 42, occlude: false });
    }
  }
  // A common ruler cuts all four guides at exactly x = T.
  const free = (i,x) => point(add(pos(i,x), [0,-.16,0]));
  sc.line([free(-.42,t),free(3.42,t)], { color: P.sigma, dash: [5,4], width: 2 });
  sc.arrow(free(-.48,0), free(-.48,t), { color: P.sigma, width: 1.6, dash: [6,4] });
  return anchor(2, lanes[2].x);
}

function drawBend({ point, size }, t, front) {
  // The well is a density map. Only the edge schedules enter the kinematics.
  const { vacuum, dense, slope, tilt } = front;
  const depth = dense.rho/6;
  const surface = (x,y) => point([x, y, -.31 - .44*depth*Math.exp(-3*x*x - 5*(y+.55)**2)]);
  sc.surface('well', surface, {
    u: [-1.03,1.03], v: [-.93,.93], nu: 60, nv: 48, pick: false,
    colors: [P.violet, P.magenta], value: (x,y) => depth*1.7*Math.exp(-2*x*x - 3*(y+.55)**2),
    alpha: .43, grid: { every: [4,4], color: P.violet, alpha: .45 },
  });
  const along = (f, x, height) => point([.31*(x - 2 + 5*slope*(.5-f)), .775 - 1.55*f, height]);
  const advance = f => vacuum.x - tilt*TRV.smooth(f);
  const wave = (f,h) => along(f, advance(f), h);
  sc.surface('wavefront', wave, {
    u: [0,1], v: [-.27,.5], nu: 64, nv: 24, pick: false,
    colors: [P.cyan,P.violet,P.magenta], value: f => f,
    grid: { every: [4,4], alpha: .24 }, alpha: .88,
  });
  for (const f of [0,1]) {
    const color = f ? P.magenta : P.cyan, x = advance(f);
    const at = i => along(f,i,.12);
    sc.line([at(0), at(4)], { color, alpha: .55, dash: [4,4] });
    for (let i = 0; i <= 4; i++) bead('cell'+f+'-'+i, at(i), color, size*.55);
    if (x) tube('edge'+f, [at(0),at(x)], color, size*.7);
    tube('rim'+f, [wave(f,-.27),wave(f,.5)], color, size*.72);
    bead('front'+f, at(x), color, size*1.2);
  }
  for (const z of [-.27,.5]) {
    sc.line(sample(32, f => along(f,0,z)), { color: P.sigma, alpha: .48, dash: [4,5] });
    tube('crest'+z, sample(64, f => wave(f,z)), P.sigma, size*.42);
  }
  // Normal of the interpolating surface at the middle (smoothstep derivative 3/2).
  const center = wave(.5,.14);
  const normal = unit([1, -slope - 1.5*tilt/5, 0]);
  const arrowTip = point([.31*(advance(.5)-2) + .49*normal[0], .49*normal[1], .14]);
  sc.arrow(center, arrowTip, { color: P.sigma, width: size*.66, headSize: size*2.5 });
  return wave(1,.12);
}

function drawReunion(area, t, state) {
  const { point, size } = area;
  const pos = (x,time,y=0) => [(x-6)*.164, y, -.79 + .052*time];
  const event = (x,time,y) => point(pos(x,time,y));
  const ends = [state.a, state.b];
  const endTime = meetTime + dwell;
  const time = Math.min(t, meetTime);
  // The grid is one x,t plane. The two staircases have the same projection there.
  for (let x = 0; x <= meetX; x += 2) {
    sc.line([event(x,0,.18), event(x,endTime,.18)], { color: P.violet, alpha: .27, width: 1 });
  }
  for (const k of [0,6,12,18,meetTime,endTime]) {
    sc.line([event(0,k,.18), event(meetX,k,.18)], { color: P.violet, alpha: .34, width: 1 });
  }
  sc.arrow(event(0,0), event(13,0), { color: P.sigma, width: 1.3 });
  sc.arrow(event(0,0), event(0,endTime+1), { color: P.sigma, width: 1.3 });
  if (area.labels) {
    // Leave the launch cells clear until the packet tails have moved up the time axis.
    for (const x of t < 4 ? [meetX] : [0,gap,meetX]) {
      sc.tag('x'+x,event(x,0),'X='+x,'num backed',{ dy: 21 });
    }
    for (const k of [12,meetTime,endTime]) sc.tag('t'+k,event(0,k),'T='+k,'num backed',{ dx: -30 });
  }
  sc.line([event(0,t), event(meetX,t)], { color: P.sigma, dash: [4,5], alpha: .68 });
  for (const [i,p] of ends.entries()) {
    const color = i ? P.magenta : P.cyan;
    const path = [event(p.x0,0)];
    for (let j = 1; j <= meetTime/p.n; j++) {
      path.push(event(p.x0 + j-1,j*p.n),event(p.x0 + j,j*p.n));
      bead('cross'+i+'-'+j, path.at(-1), color, size*.57);
    }
    tube('stairs'+i, path, color, size*.49, .85);
    sc.line([path[0],path.at(-1)], { color, width: 1.8 });
    // A phase winding completes at each cell crossing. Its axis joins the exact period ends.
    const axis = [.164/p.n,0,.052], side = unit([.052,0,-.164/p.n]);
    const track = k => pos(p.x0 + k/p.n, k);
    if (time) {
      const spiral = sample(12*time, f => {
        const k = time*f, angle = turn*k/p.n, width = (i ? .094 : .062)*sin(PI*f)**.5;
        return point(add(track(k), add([0,width*cos(angle),0], scale(side, width*sin(angle)))));
      });
      tube('coil'+i, spiral, color, size*.72);
    }
    bead('cell-'+i, event(p.x,time), color, size);
    if (t < meetTime) {
      packetBody('soliton'+i, track(time), axis, i ? .22 : .19, i ? .15 : .105, color, area);
    }
  }
  const start = event(meetX,meetTime);
  const top = event(meetX,meetTime+dwell);
  // Place the seven ticks beside the packet so the first and last ticks remain visible.
  const ruler = k => event(meetX+1.75, meetTime+k);
  tube('wait', [start, top], P.violet, size*.8);
  for (const k of [0,dwell]) {
    sc.line([event(meetX, meetTime+k),ruler(k)], { color: P.violet, width: 1.2 });
  }
  for (let j = 1; j <= dwell; j++) {
    const p = ruler(j-.5);
    sc.ring(p, { key: 'wait'+j, normal: [0,0,1], color: j <= state.elapsed ? P.sigma : P.violet, r: 1.26*size });
  }
  if (t >= meetTime) {
    const sphere = (u,v) => point(add(pos(meetX,t), [.195*cos(u)*cos(v),.195*sin(u)*cos(v),.154*sin(v)]));
    sc.surface('overlap', sphere, {
      u: [0,turn], v: [-PI/2,PI/2], nu: 48, nv: 32, pick: false,
      colors: [P.cyan,P.violet,P.magenta], value: (u,v) => .5 + .5*cos(u)*cos(v),
      grid: { every: [6,4], alpha: .27 },
    });
    tube('equator', sample(48, f => sphere(turn*f,0)), P.sigma, size*.5);
  }
  return event(state.a.x,t);
}

function drawRelease(area, t, state) {
  const { point, size } = area;
  const offset = packet(releaseTime, word).x;
  const scaleX = 2.38/(offset + spec().end-releaseTime);
  const pos = x => [-1.19 + scaleX*x, 0, 0];
  const at = x => point(pos(x));
  const axis = [1,0,0], origin = pos(offset);
  const radius = state.elapsed*scaleX;
  sc.line([at(0), at(offset+spec().end-releaseTime)], { color: P.sigma, dash: [5,4], alpha: .7 });
  // A counterfactual continuation under the original load.
  if (state.pinned) sc.line([at(0),at(state.pinned)], { color: P.magenta, width: size*.67 });
  bead('pinned', at(state.pinned), P.magenta, size*1.72);
  const ring = (x, r, u) => point(add(pos(x), [0,r*cos(u),r*sin(u)]));
  for (let j = 0; j <= offset; j++) {
    tube('gate'+j, sample(48, f => ring(j,.21,turn*f)), P.violet, size*.41, j === offset ? 1 : .46);
  }
  const winding = Math.min(t, releaseTime);
  if (winding && word) {
    const coil = sample(12*winding, f => ring(Math.min(state.x,offset)*f, .165, turn*(winding*f + .25)));
    tube('bound', coil, P.magenta, size*.74, state.elapsed ? .54 : 1);
  }
  if (!state.elapsed) packetBody('loaded', pos(state.x), axis, .21, .19, P.magenta, area);
  else {
    // Each outgoing point is exactly elapsed cells from the release event.
    const fan = .44;
    const front = (u,v,r) => point(add(origin, scale([cos(v),sin(v)*cos(u),sin(v)*sin(u)], r)));
    sc.surface('free', (u,v) => front(u,v,radius), {
      u: [0,turn], v: [0,fan], nu: 72, nv: 32, colors: [P.sigma,P.cyan,P.violet],
      value: (u,v) => v/fan, grid: { every: [6,4], alpha: .37, color: P.cyan },
      alpha: .52, pick: false,
    });
    for (let k = 1; k <= state.elapsed; k++) {
      tube('halo'+k, sample(64, f => front(turn*f,fan,k*scaleX)), P.cyan,
        size*(k === state.elapsed ? .7 : .32), .22 + .76*k/state.elapsed);
    }
    for (const j of range(12)) {
      const u = turn*j/12;
      tube('ray'+j, [at(offset),front(u,fan,radius)], P.cyan, size*.35, .72);
    }
    tube('null', [at(offset),at(state.x)], P.cyan, size*.86);
  }
  bead('release', at(offset), P.violet, size*1.2);
  bead('ray', at(state.x), P.cyan, size);
  return at(state.x);
}

const ratio = n => n === 1 ? '1' : '1/' + n;
const join = xs => xs.join(' · ');
function report(result, rows, detail, trend) {
  text('stageResult', result);
  text('detail', detail);
  text('trendValue', trend);
  $('readouts').innerHTML = rows.map(([id,label,value,role = ''], i) =>
    `<div class="${i ? role : 'wide key'}"><dt>${label}</dt><dd id="${id}">${value}</dd></div>`).join('');
}
function readouts(t, m) {
  if (card === LOOP) {
    report(`T = ${t} · ΔX = ${m.x} · Δτ² = ${t}² − ${m.x}² = ${m.macro}`, [
      ['macro', L('宏观端点 Δτ²','Endpoint Δτ²'),m.macro],
      ['micro', L('每步 Δτ²','Each step Δτ²'),`1² − 1² = ${m.micro}`],
      ['velocity', L('下一步速度','Next velocity'),m.step > 0 ? '+1' : '−1'],
      ['phase', L('内部相位','Internal phase'),m.phase + ' / ' + orbit.length],
      ['pair', L('布尔对','Boolean pair'),m.pair.join(', ')],
      ['returns', L('空间 / 内部 / 同时返回周期','Periods · Space / bits / both'),join([2,orbit.length,jointPeriod]),'wide'],
    ], L('每步都是类光段。折返后，起点和终点之间出现类时分离。端点间隔不能用各段固有时相加得到。',
      'Every step is null. After a reversal the endpoints are timelike separated. Adding the proper times of the legs would give zero.'),
    `T = ${t} · X = ${m.x} · φ = ${m.phase}`);
  } else if (card === LANES) {
    const positions = join(m.map(p => p.x));
    report(`T = ${t} · X = ${positions}`, [
      ['positions', L('跨过的格数 X','Cells crossed X'),positions],
      ['words', 'u₆',join(m.map(p => p.u6)),'wide'],
      ['indices', L('折射率 n','Index n'),join(m.map(p => p.n)),'wide'],
      ['speeds', L('有效速度','Effective speed'),join(m.map(p => ratio(p.n))),'wide'],
      ['remainders', L('本格已用拍数','Ticks into this cell'),join(m.map(p => p.remainder)),'wide'],
    ], L('从上到下读四条波导。虚线所过的位置是自由光的进度 X = T。',
      'Read the guides from top to bottom. The dashed line marks the free ray at X = T.'),
    `T = ${t} · n = ${join(m.map(p => p.n))}`);
  } else if (card === BEND) {
    const delta = (m.tilt > 0 ? '+' : '') + m.tilt;
    report(`T = ${t} · ΔX = ${m.vacuum.x} − ${m.dense.x} = ${delta}`, [
      ['tilt', L('延迟引起的推进差','Delay across the front'),delta + L(' 格',' cells')],
      ['vacuum', L('真空 · n = 1','Vacuum · n = 1'),m.vacuum.x,'c'],
      ['knot', L('信息结','Knot')+' · n = '+m.dense.n,m.dense.x,'m'],
      ['slope', L('初始两侧位置差','Initial edge offset'),kit.fix(5*m.slope,2)],
      ['difference', L('当前两侧位置差','Current offset'),kit.fix(m.difference,2)],
    ], L('两侧横跨 5 格。入射角只改变初始位置差。信息密度改变每侧前进的格数，无需实体牵引。',
      'The edges span five cells. The angle sets their initial offset. Density changes their advance without a pulling body.'),
    `u₆ = 0 / ${word} · T = ${t}`);
  } else if (card === MEET) {
    const { a,b,tauA,tauB,elapsed } = m;
    const label = m.boundary ? `n = 1 + ${meetDensity} = ${dwell}` : t > meetTime ? L('停留','Dwell') + ` ${elapsed}/${dwell}` :
      m.shared ? L('同格','Shared cell') : L('追及','Pursuit');
    report(`T = ${t} · X(A,B) = (${a.x}, ${b.x}) · ${label}`, [
      ['locations', L('位置 A / B','Position A / B'),a.x + ' / ' + b.x],
      ['a', 'A · x₀, u₆, ρ, n',a.x0+', '+a.u6+', '+a.rho+', '+a.n,'c'],
      ['b', 'B · x₀, u₆, ρ, n',b.x0+', '+b.u6+', '+b.rho+', '+b.n,'m'],
      ['crossings', L('跨格 A / B','Crossings A / B'),a.crossings+' / '+b.crossings],
      ['intervals', 'Δτ² · A / B',tauA+' / '+tauB],
      ['boundary', L('整周期相逢','Joint boundary'),`0 + ${meetTime}/${a.n} = ${gap} + ${meetTime}/${b.n} = ${meetX}`,'wide'],
      ['overlap', L('相逢密度与停留拍数','Overlap density and dwell'),`ρ = ${a.rho} + ${b.rho} = ${meetDensity} · n = ${dwell}`,'wide'],
    ], L('相逢时，B 的平直闵可夫斯基端点间隔更大，跨格却更少。停留时保留相逢读数。',
      'At reunion B has the larger flat Minkowski endpoint interval and fewer crossings. These readings hold during dwell.') +
      `\nΔτ²(B) = ${meetTime}² − ${meeting.b.crossings}² = ${meeting.tauB}\nΔτ²(A) = ${meetTime}² − ${meeting.a.crossings}² = ${meeting.tauA}\nΔX(B) = ${meeting.b.crossings} < ${meeting.a.crossings} = ΔX(A)`,
    `T = ${t} · ${label}`);
  } else {
    report(`T = ${t} · u₆ = ${m.u6} · X = ${m.x} · v = ${ratio(m.n)}`, [
      ['speed', L('有效速度','Effective speed'),ratio(m.n)],
      ['load',L('相位负载 u₆','Phase load u₆'),m.u6],
      ['index',L('折射率 n','Index n'),m.n],
      ['unbound',L('当前位置','Current cell'),m.x,'c'],
      ['bound',L('保留负载时','Without release'),m.pinned,'m'],
      ['rayInterval',L('解锁后 Δτ²','Since release Δτ²'), t < releaseTime ? '—' :
        `${m.elapsed}² − ${m.freeX}² = ${m.nullSq}`,'wide'],
    ], L('解锁点成为新波面的起点。每条射线从这里出发，走过的距离等于解锁后经过的拍数。',
      'The release point is the origin of the new front. Each ray travels one cell per elapsed tick from that event.'),
    `T = ${t} · ΔX = ${m.x - m.pinned}`);
  }
}

function strip(t) {
  const canvas = $('trend');
  if (!canvas.clientWidth) return;
  const end = spec().end;
  const data = range(end+1).map(model);
  if (card === LOOP) {
    const plot = kit.plot(canvas, { x: [0,end], y: [-.2,2.3], pad: [32,18,8,25] });
    plot.axes({ xTicks: [0,5,10,15,20,25,30], yTicks: [[0,'0'],[1,'1'],[2,'φ']], xGrid: true });
    for (const [i,d] of data.entries()) {
      if (i) plot.line([[i-1,data[i-1].x],[i,d.x]], d.x ? P.cyan : P.magenta);
      plot.dot(i,d.x,d.x ? P.magenta : P.cyan,2.5);
      plot.dot(i,2,d.phase === 0 ? P.sigma : P.violet, d.phase === 0 ? 5 : 2);
    }
    plot.vline(t,P.amber);
    plot.dot(t,data[t].x,P.amber,4);
    return;
  }
  let lines, ticks, yTicks, colors = [P.cyan,P.magenta];
  if (card === LANES) {
    lines = range(4).map(i => data.map(lanes => lanes[i].x));
    colors = laneColors();
    ticks = yTicks = [0,7,14,21,28];
  } else if (card === BEND) {
    lines = [data.map(m => m.vacuum.x),data.map(m => m.dense.x)];
    ticks = yTicks = range(5);
  } else if (card === MEET) {
    lines = [data.map(m => m.a.x),data.map(m => m.b.x)];
    ticks = [0,6,12,18,24,31];
    yTicks = [0,4,8,12];
  } else {
    lines = [data.map(m => m.x),data.map(m => m.pinned)];
    ticks = [0,4,8,12,16];
    yTicks = range(5).map(i => i*4);
  }
  const plot = kit.plot(canvas, { x: [0,end], y: [0,yTicks.at(-1)], pad: [30,22,12,24] });
  plot.axes({ xTicks: ticks, yTicks, xGrid: true });
  if (card === MEET) plot.rect(meetTime,0,end,meetX,P.violet);
  if (card === FREE) plot.vline(releaseTime,P.violet,{ width: 2, dash: [5,3] });
  for (const [i,x] of lines.entries()) {
    const points = x.flatMap((v,k) => k ? [[k,x[k-1]],[k,v]] : [[0,v]]);
    plot.line(points,colors[i], { width: 2, dash: i ? [5,2] : [] });
    plot.dot(t,x[t],colors[i],4);
  }
  plot.vline(t,P.amber,{ width: 1.5 });
}

function draw() {
  TRV.hudFit();
  sc.begin();
  const area = frame(), t = tick();
  const active = spec().draw(area, t, model(t));
  // Lift the collar along the line of sight without changing its projection.
  const [x,y,z] = sc.p(active);
  const front = add(active, scale(sc.facing(), area.r*1.85 - z));
  const radius = TRV.still ? area.size*2 : Math.min(8,area.size*2);
  const marker = add(front, scale(sc.facing(), 1.5*radius*sc.lw/sc.unit));
  bead('rim', front, P.stage, radius*1.45);
  sc.ring(marker, { key: 'collar', color: P.amber, r: radius });
  bead('selection', marker, P.amber, radius*.48);
  sc.end();
  const margin = handle.offsetWidth/2 + 3;
  handle.style.left = kit.clamp(x, margin, sc.W-margin) + 'px';
  handle.style.top = kit.clamp(y, area.top+margin, area.bottom-margin) + 'px';
  strip(t);
}
const paint = kit.painter(draw, [stage, stops, $('trend'), stage.querySelector('.hud-tl'), stage.querySelector('.hud-bl')]);
const sc = kit.solid(stage, { canvas: $('cv'), onChange: paint });
let rendered, inView = true;
function update(t) {
  rendered = t;
  $('dial').value = $('lam').value = t;
  text('value', t+' / '+spec().end);
  handle.setAttribute('aria-valuenow', t);
  for (const b of stops.children) b.setAttribute('aria-pressed', +b.dataset.tick === t);
  readouts(t, model(t));
  paint();
}
const clock = kit.clock({
  play: $('play'), label: $('tau'), step: 1,
  format: (t,max) => Math.round(t)+' <small>/ '+max+'</small>',
  onChange(t,c) {
    if (c.playing && !inView) return c.pause();
    const n = Math.round(t);
    if (!c.playing && t !== n) c.set(n,true);
    if (n !== rendered) update(n);
  },
});
if (TRV.embed && window.IntersectionObserver) {
  new IntersectionObserver(entries => {
    inView = entries.at(-1).isIntersecting;
    if (!inView) clock.pause();
  }).observe(stage);
}
function seek(n) {
  clock.pause();
  clock.set(n);
  if (!inView) sc.refresh();
}
clock.stepBy = delta => seek(tick()+delta);

function numericalEvidence() {
  const { vacuum,dense,tilt } = wavefront(4);
  const { a,b,tauA,tauB } = meeting;
  text('witnesses', [
    `Δτ² = T² − |ΔX|²`,
    `T = 2, 15, 30 → ΔX = ${join([2,15,30].map(t => nullWalk(t).x))}`,
    `T = 28 → X = ${join(ladder(28).map(p => p.x))}`,
    `T = 4 → ΔX = ${vacuum.x} − ${dense.x} = +${tilt}`,
    `T = ${meetTime} → X = ${a.x} = ${b.x0} + ${b.crossings}`,
    `Δτ²(B) = ${tauB} > ${tauA} = Δτ²(A)`,
    `n = 1 + ${a.rho} + ${b.rho} = ${dwell}`,
    `u₆ = 0 → n = ${medium(0).n} → v = c = 1`,
  ].join('\n'));
  const copy = document.querySelector('#drawer .drawer-evidence');
  copy.replaceChildren(...Array.from($('evidence').querySelectorAll('.lean'), box => box.cloneNode(true)));
  for (const el of copy.querySelectorAll('[id]')) el.removeAttribute('id');
}

const bitButtons = range(6).reverse().map(bit => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'chip';
  b.dataset.bit = bit;
  b.onclick = () => setMaterial(word ^ (1 << bit), incident);
  $('bits').append(b);
  return b;
});
function showMaterial() {
  const { rho,n } = medium(word);
  $('density').value = word;
  text('densityValue',word);
  text('indexRule',`ρ = ${rho} · n = ${n} · v = ${ratio(n)}`);
  $('incident').value = incident;
  text('angle',incident+'°');
  for (const b of bitButtons) {
    const bit = Number(b.dataset.bit), flag = word >> bit & 1;
    b.textContent = flag;
    b.setAttribute('aria-label', L('第 '+bit+' 位','Bit '+bit));
    b.setAttribute('aria-pressed',!!flag);
  }
}
function setMaterial(u6, angle) {
  clock.pause();
  word = u6;
  incident = angle;
  showMaterial();
  update(tick());
  if (!inView) sc.refresh();
}
$('density').oninput = e => setMaterial(e.target.valueAsNumber,incident);
$('incident').oninput = e => setMaterial(word,e.target.valueAsNumber);

function localize() {
  const p = spec();
  text('stageTitle',L(...p.title));
  const contrast = card === MEET
    ? ` · Δτ²(B) = ${meeting.tauB} > ${meeting.tauA} = Δτ²(A) · ΔX(B) = ${meeting.b.crossings} < ${meeting.a.crossings} = ΔX(A)`
    : '';
  text('stageCaption',L(...p.caption)+contrast);
  text('trendTitle',L(...p.strip));
  text('viewHelp',L('拖动背景或按 A D W S 旋转，加减键缩放，R 复位。左右拖动琥珀环或用方向键逐拍移动。',
    'Drag the background or use A D W S to orbit, plus and minus to zoom, R to reset. Drag the amber ring sideways or use arrow keys to step.'));
  handle.title = L('左右拖动以改变拍数','Drag sideways to change the tick');
  if (p.material) text('densityLabel',L(...p.material));
  showMaterial();
  $('legend').innerHTML = p.legend.map(([color,zh,en]) =>
    `<span><i class="sw ${color}"></i>${L(zh,en)}</span>`).join('');
  update(tick());
}
let opening = true;
const cards = kit.cards($('presets'), {
  presets, tour: $('tour'), noteEl: $('presetNote'),
  notes: Object.fromEntries(ids.map(id => [id,presets[id].note])),
  onPick(id) {
    clock.pause();
    card = id;
    word = 42;
    incident = 0;
    const p = spec();
    $('material').hidden = !p.material;
    $('incidence').hidden = id !== BEND;
    stops.innerHTML = p.stops.map(n =>
      `<button type="button" class="chip" data-tick="${n}">T=${n}</button>`).join('');
    handle.setAttribute('aria-valuemax',p.end);
    for (const el of [$('lam'),$('dial')]) Object.assign(el,{ min: 0, max: p.end, step: 1 });
    clock.rate = p.rate;
    clock.setMax(p.end,true);
    const play = p.play && !TRV.still && (!opening || TRV.figure);
    clock.set(play ? 0 : p.still,true);
    sc.view(p.view,0);
    localize();
    if (!play) return;
    if (opening) {
      kit.autoplay({
        play() { inView = true; clock.play(); },
        pause: clock.pause,
        get playing() { return clock.playing; },
      },stage);
    } else {
      if (!inView) {
        stage.scrollIntoView({ block: 'center', behavior: 'instant' });
        inView = true;
      }
      clock.play();
    }
  },
});
stops.onclick = e => {
  const button = e.target.closest('[data-tick]');
  if (button) seek(+button.dataset.tick);
};
for (const id of ['lam','dial']) $(id).oninput = e => seek(e.target.valueAsNumber);
$('rew').onclick = () => seek(0);
$('step').onclick = () => clock.stepBy(1);
$('resetView').onclick = () => sc.view(spec().view,240);
for (const id of ['stops','stageHandle','rew','step','resetView','bits']) {
  $(id).addEventListener('click', e => {
    if (e.detail > 0 && e.target.closest('button')) stage.focus({ preventScroll: true });
  });
}

let drag;
handle.addEventListener('pointerdown', e => {
  if (e.button !== 0 || drag) return;
  clock.pause();
  drag = { id: e.pointerId, x: e.clientX, t: tick(), span: Math.min(240,36*spec().end) };
  handle.setPointerCapture(e.pointerId);
});
handle.addEventListener('pointermove', e => {
  if (drag?.id === e.pointerId) seek(Math.round(drag.t + (e.clientX-drag.x)*spec().end/drag.span));
});
handle.addEventListener('lostpointercapture', () => { drag = null; });
handle.addEventListener('keydown', e => {
  const delta = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
  if (!delta && e.key !== 'Home' && e.key !== 'End') return;
  e.preventDefault();
  e.stopPropagation();
  seek(delta ? tick()+delta : e.key === 'Home' ? 0 : spec().end);
});
stage.addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  const { yaw,pitch,zoom } = sc.cam, key = e.key.toLowerCase();
  const rotation = { a: [.18,0], d: [-.18,0], w: [0,.14], s: [0,-.14] }[key];
  if (rotation) sc.view([yaw+rotation[0], kit.clamp(pitch+rotation[1],-1.5,1.5), zoom],120);
  else if (['+','=','-'].includes(key)) sc.view([yaw,pitch,kit.clamp(zoom*(key === '-' ? 1/1.15 : 1.15),.6,2.6)],120);
  else if (key === 'r') $('resetView').click();
  else return;
  e.preventDefault();
});

const appEl = $('app'), drawer = $('drawer'), info = $('infoBtn');
info.addEventListener('click', () => clock.pause());
const theory = TRV.drawer({ drawer, open: info, close: $('closeInfo') });
function syncDrawerModal() {
  if (!drawer.hidden) {
    if (!drawer.contains(document.activeElement)) $('closeInfo').focus();
    appEl.inert = true;
    appEl.setAttribute('aria-hidden','true');
  } else {
    const restore = appEl.inert;
    appEl.inert = false;
    appEl.removeAttribute('aria-hidden');
    if (restore) info.focus();
  }
}
new MutationObserver(syncDrawerModal).observe(drawer,{ attributes: true, attributeFilter: ['hidden'] });
syncDrawerModal();
document.addEventListener('keydown', e => {
  if (drawer.hidden || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key.toLowerCase() === 'e') {
    e.preventDefault();
    e.stopPropagation();
    theory.close();
    return;
  }
  if (e.key !== 'Tab') return;
  const list = [...drawer.querySelectorAll('button, a[href], input, select, textarea, [tabindex]')]
    .filter(el => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length && getComputedStyle(el).visibility === 'visible');
  const first = list[0], last = list.at(-1);
  if (!list.includes(document.activeElement) || document.activeElement === (e.shiftKey ? first : last)) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  }
},true);

kit.keys(Object.fromEntries([...ids.map((id,i) => [String(i+1), () => cards.pick(id)]),
  ['e', () => { if (!TRV.figure) info.click(); }]]));
function buttonTitles() {
  for (const button of document.querySelectorAll('.tbtn')) button.title = button.getAttribute('aria-label');
}
document.addEventListener('DOMContentLoaded',buttonTitles);
TRV.onLang(buttonTitles);
TRV.onLang(localize);
numericalEvidence();
cards.pick(cards.initial(LOOP));
opening = false;
window.TRV_THUMB = async () => { cards.pick(LOOP); await kit.ready(); paint.now(); };
window.PURE_LIGHT_REFRACTION_DEBUG = Object.freeze({
  properTimeSq, booleanOrbit, nullWalk, medium, packet, ladder, wavefront, reunion, release,
  get state() {
    const current = model(tick());
    return { card, t: clock.t, tick: tick(), playing: clock.playing, still: spec().still, end: spec().end,
      u6: card === FREE ? current.u6 : card === MEET ? [A.u6,B.u6] : word, incident, current };
  },
  get meeting() { return { meetTime, meetX, meetDensity, dwell }; },
  releaseTime,
});
