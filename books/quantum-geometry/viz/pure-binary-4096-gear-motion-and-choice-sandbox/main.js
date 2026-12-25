'use strict';
const { kit, L, palette: P } = window.TRV;
const $ = id => document.getElementById(id);
const seq = n => Array.from({ length: n }, (_, i) => i);
const binary = (x, width = 3) => x.toString(2).padStart(width, '0');
const bits = (x, width = 3) => seq(width).map(i => (x >> i) & 1);
const tuple = x => '(' + bits(x).join(',') + ')';
const corners = seq(8);
const edges = corners.flatMap(i => [1, 2, 4].filter(mask => !(i & mask)).map(mask => [i, i | mask]));
const jumps = corners.flatMap(i => corners.filter(j => j !== i).map(j => [i, j]));

// Each axis has a past bit followed by a present bit (x, y, z from low to high).
const unpack = w => (w & 1) | ((w >> 1) & 2) | ((w >> 2) & 4);
const pair = word => [unpack(word), unpack(word >> 1)];
function renormalize12To3(h) {
  const nowOut = pair(h >> 6)[1], nowIn = pair(h & 63)[1];
  return nowOut ^ nowIn;
}
const parents = seq(4096).map(renormalize12To3);
const counts = Array(8).fill(0);
for (const p of parents) counts[p]++;
const doubleThroat = 42 * 64 + 42;
const span = 1n << 116n;
const scaleFactor = '2^116 ≈ ' + (Number(span) / 1e34).toFixed(2) + ' × 10^34';
const benchmark = 'ℓP × 2^116 ≈ ' + (1.616e-35 * Number(span)).toFixed(2) + ' m';
const scaleNote = () => L('从普朗克长度起，线度倍增 116 次。','Double the Planck length 116 times. ') +
  scaleFactor + ' · ' + benchmark;

const feedback = ([past, now]) => [now ^ 7, past ^ 7];
function survives(p) {
  const [a, b] = feedback([p, p]);
  return a === p && b === p;
}
const staticSolutions = corners.filter(survives);
const ring3 = x => ((x << 1) & 7) | (1 ^ (x >> 2));
function orbit(start) {
  const order = [];
  let x = start;
  while (!order.includes(x)) {
    order.push(x);
    x = ring3(x);
  }
  return order;
}
const orbits = [];
for (const i of corners) if (!orbits.some(o => o.includes(i))) orbits.push(orbit(i));
const fixed = corners.filter(i => ring3(i) === i);
const activeFixed = seq(64).filter(word => {
  const [p, n] = pair(word), [a, b] = feedback([p, n]);
  return p !== n && p === a && n === b;
});
function iterRing3(x, n) {
  for (let i = 0; i < n; i++) x = ring3(x);
  return x;
}
function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}
function lcm(a, b) {
  return a / gcd(a, b) * b;
}
const gearSizes = [8, 64];
const period = frame => lcm(frame - 1, frame);
function gear(frame, turns) {
  const slots = frame - 1;
  const remainder = (frame * turns) % slots;
  return { frame, slots, turns, remainder, step: frame % slots, gcd: gcd(frame, slots),
    child: (2 * remainder) % slots };
}
const presetsABC = [[42,0,0], [43,0,0], [42,1,0]];
let memories = presetsABC.map(words => words.slice());
let layer = 1;
const foldedWord = layers => layers.reduce((acc, u) => acc ^ u, 42);
function popcnt(word) {
  let count = 0;
  for (; word; word >>>= 1) count += word & 1;
  return count;
}
const crossroads = (shell, input) => (popcnt(shell) + popcnt(input)) % 2 === 0;
function agentDeterministicChoice({ shell, layers }, input) {
  if (!crossroads(shell, input)) return Boolean(popcnt(shell) % 2);
  return Boolean(popcnt(foldedWord(layers)) % 2);
}
function reflectiveActAgainstDemon(ownChoice, disclosedPred) {
  return disclosedPred === null ? ownChoice : !disclosedPred;
}
function experiment(n, reveal) {
  const own = Boolean(n & 2), prediction = Boolean(n & 1);
  const message = reveal ? prediction : null;
  return { own, prediction, message, act: reflectiveActAgainstDemon(own, message) };
}
const disclosed = seq(4).map(i => experiment(i, true));
const refuted = disclosed.filter(row => row.act !== row.prediction).length;

const [FOLD, FREEZE, CASCADE, CHOICE, SHIELD] = [...$('presets').querySelectorAll('[data-preset]')].map(b => b.dataset.preset);
const presets = {
  [FOLD]: { panel: 'fold', max: 3, still: 2, view: [-.54, .46, 1],
    note: ['十二条棱各带一位。两层的现在位异或，回到八个父角。', 'Each edge carries one bit. XOR of the two present corners gives one of eight parents.'] },
  [FREEZE]: { panel: 'freeze', max: 7, still: 1, view: [-.42, .38, 1],
    note: ['冻结的角总被送到对角。扭环只有六步和两步两条轨道。', 'A frozen corner returns inverted. The twisted ring has cycles of length six and two.'] },
  [CASCADE]: { panel: 'cascade', max: 7, still: 3, view: [-.28, .87, 1],
    note: ['每圈多一齿。余数穿过喉道 42，子轮走两格。', 'Each turn leaves one tooth. The remainder passes through 42 and the child advances twice.'] },
  [CHOICE]: { panel: 'choice', max: 2, still: 0, view: [-.28, .28, 1],
    note: ['平衡时，任一层记忆翻转一位，方向就反转。', 'At a tie, flipping one bit in any layer reverses the choice.'] },
  [SHIELD]: { panel: 'shield', max: 3, still: 2, view: [-.3, .39, 1],
    note: ['预测一旦进入因果锥，反相器就把行动翻到另一边。', 'Once a prediction enters the cone, the inverter sends the action the other way.'] }
};
const stage = $('stage'), handle = $('stageHandle');
let selectedEdge = 0;
let card = FOLD, h = doubleThroat, motion = false, seed = 0, size = 8, k = 2, push = 5, reveal = true;
const paint = kit.painter(draw, [stage, $('track'), $('legend'), stage.querySelector('.hud-tl')]);
const sc = kit.solid(stage, { canvas: $('cv'), onChange: paint });
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let stageVisible = !TRV.embed, pendingPlayback = false;
const clock = kit.clock({
  speeds: $('speedChips'),
  range: $('tick'), label: $('time'), play: $('play'), step: 1, rangeStep: 1,
  max: 3, format: (t, max) => Math.round(t) + ' <small>/ ' + max + '</small>',
  // Manual transport (including the kit's range and key handlers) cancels a queued start.
  onChange() { pendingPlayback = false; paint(); } });
const tick = () => Math.round(clock.t);
function startPending() {
  if (pendingPlayback && !reduced.matches) clock.play();
}
// kit.autoplay owns first entry and pauses on exit. Track visibility after
// that first entry so later picks can share one observer across all cards.
function watchEmbed() {
  kit.autoplay({
    get playing() { return clock.playing; },
    pause: clock.pause,
    play() {
      stageVisible = true;
      startPending();
      if (window.IntersectionObserver) new IntersectionObserver(entries => {
        stageVisible = entries.at(-1).intersectionRatio >= .5;
        if (stageVisible) startPending();
      }, { threshold: .5 }).observe(stage);
    }
  }, stage);
}
function seek(t) {
  clock.pause();
  clock.set(t);
}
function state() {
  const t = tick();
  const base = { card, t, max: clock.max, playing: clock.playing };
  switch (card) {
    case FOLD:
      return { ...base, stage: t, h, outer: pair(h >> 6), inner: pair(h & 63), parent: parents[h],
        counts, switches: bits(h, 12), edges, jumps };
    case FREEZE: {
      const source = motion ? pair(42) : [t, t];
      return { ...base, motion, seed, source, returned: feedback(source), staticSolutions, fixed, activeFixed, orbits,
        ring: iterRing3(seed, t), sixth: corners.map(i => iterRing3(i, 6)) };
    }
    case CASCADE: return { ...base, ...gear(size, t) };
    case CHOICE: {
      const agents = memories.map(words => ({ shell: 5, layers: words.slice(0,k) }));
      return { ...base, k, push, agents, layer, layers: agents[t].layers, volume: 512 ** k, balanced: crossroads(agents[t].shell, push),
        choices: agents.map(a => agentDeterministicChoice(a, push)) };
    }
    case SHIELD: return { ...base, reveal, ...experiment(t, reveal), refuted };
  }
}

// Geometry uses world coordinates. Fit the projected points between the two HUD bands.
const tau = Math.PI * 2;
const polar = (r, a, z = 0) => [r * Math.cos(a), r * Math.sin(a), z];
const add = (p, d) => p.map((x, i) => x + d[i]);
const scale = (p, k) => p.map(x => x * k);
const mix = (a, b, f) => a.map((x, i) => x + (b[i] - x) * f);
const circle = (r, z, n = 64) => seq(n).map(i => polar(r, tau * i / n, z));
const cube = corners.map(i => bits(i).map(x => 2 * x - 1));
const faces = [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [2, 6, 7, 3], [0, 4, 6, 2], [1, 3, 7, 5]];
function positionHandle([x, y, depth], top, bottom) {
  // solid-core places the orthographic camera 50 units along the facing axis.
  handle.hidden = !(Number.isFinite(depth) && depth < 50 && x >= 0 && x <= sc.W && y >= top && y <= bottom);
  if (handle.hidden) return;
  handle.style.left = x + 'px';
  handle.style.top = y + 'px';
}
function layout(points) {
  const hud = stage.querySelector('.hud-tl');
  const gutter = TRV.thumbMode ? 0 : sc.W < 400 ? 6 : 9;
  TRV.hudFit();
  const stops = $('stops');
  const top = TRV.thumbMode ? 0 : Math.max(hud.offsetTop + hud.offsetHeight, stops.offsetTop + stops.offsetHeight) + gutter;
  const bottom = TRV.thumbMode ? sc.H : $('legend').offsetTop - gutter;
  stage.style.setProperty('--inset-top', top + 'px');
  stage.style.setProperty('--inset-bottom', (sc.H - bottom) + 'px');
  const projected = points.map(sc.p);
  const extent = i => {
    const values = projected.map(p => p[i]);
    return [Math.min(...values), Math.max(...values)];
  };
  const [left, right] = extent(0), [up, down] = extent(1);
  const pad = Math.min(24, (bottom - top) * (card === FOLD ? .035 : card === SHIELD || card === CHOICE ? .055 : .1));
  const factor = Math.min((sc.W - 2 * pad) / (right - left), (bottom - top - 2 * pad) / (down - up)) * sc.cam.zoom;
  const shift = [[1,0,0],[0,1,0],[0,0,1]].map(axis => {
    const [x, y] = sc.p(axis);
    const dx = (sc.cx - (left + right) / 2) * factor;
    const dy = (top + bottom) / 2 - sc.cy + (sc.cy - (up + down) / 2) * factor;
    return ((x - sc.cx) * dx + (y - sc.cy) * dy) / (sc.unit * sc.unit);
  });
  const at = v => add(scale(v, factor), shift);
  const px = kit.clamp(sc.unit * factor, 65, 320);
  const bead = (key, v, color, r = .05) => sc.bead(at(v), { key, color, r: px * r });
  const line = (path, color = P.ink, alpha = .5, width = 1.5) => sc.line(path.map(at), { color, alpha, width });
  const arrow = (a, b, color, width = 3, alpha = 1) =>
    sc.arrow(at(a), at(b), { color, width, alpha, headSize: Math.min(px * .13, width * 5) });
  function block(key, c, dims, color, alpha = 1) {
    const vertices = cube.map(v => at(v.map((x, i) => x * dims[i] + c[i])));
    sc.poly(key, { vertices, faces }, { color, alpha, edges: P.ink });
  }
  function select(v) {
    // Keep the playhead legible in front of the geometry, with a dark rim
    // between its amber edge and the cyan material underneath.
    const front = sc.facing(), r = px * .055;
    const anchor = at(v);
    const center = add(anchor,scale(front,4));
    sc.bead(center, { key:'rim', color:P.stage, glow:0, r:r+2 });
    sc.bead(add(center,scale(front,(r+2)*sc.lw/sc.unit)), { key:'selection', color:P.amber, glow:0, r });
    positionHandle(sc.p(anchor), top, bottom);
  }
  return { at, bead, line, arrow, block, select };
}

// Each tooth and its share of the annulus form an extruded polygon with a recessed root.
function wheel(g, key, n, r, z, phase, color, active = -1) {
  const vertices = [], sides = [];
  for (let i = 0; i < n; i++) {
    const angle = t => phase + tau * (i + t) / n;
    const shape = [[-.49,.69],[-.49,.86],[-.31,.86],[-.23,1],[.23,1],[.31,.86],[.49,.86],[.49,.69]];
    const base = vertices.length;
    for (const sign of [-1, 1]) for (const [t, radius] of shape) {
      vertices.push(g.at(polar(r * radius, angle(t), z + sign * r * .052)));
    }
    // Split the concave outline at the root before triangulation.
    for (const offset of [0, 8]) {
      for (const panel of [[0,1,2,5,6,7],[2,3,4,5]]) {
        const ids = panel.map(j => base + offset + j);
        sides.push(offset ? ids.reverse() : ids);
      }
    }
    for (let j = 0; j < 8; j++) {
      const a = base + j, b = base + (j + 1) % 8;
      sides.push([a,b,b+8,a+8]);
    }
    if (i === active) {
      // Project the tooth cap in front, with a dark edge separating amber from cyan.
      const front = sc.facing();
      const cap = vertices.slice(base+10,base+14).map(v => add(v,scale(front,3)));
      sc.poly('activeTooth', { vertices:cap, faces:[[0,1,2,3]] }, { color:P.amber, edges:false });
      sc.tube('toothRim', [...cap,cap[0]].map(v => add(v,scale(front,.01))), { color:P.stage, width:4, glow:0 });
    }
  }
  sc.poly(key, { vertices, faces: sides }, { color, edges: false });
  sc.line(circle(.69 * r, z, 96).map(g.at), { color: P.ink, alpha: .6, close: true });
}

function drawFold(s) {
  const pts = cube.map(v => scale(v, .72));
  const g = layout(cube.map(v => scale(v, s.stage === 3 ? .94 : .81)));
  for (const [i, j] of edges) g.line([pts[i], pts[j]], P.ink, .78, 2);
  if (s.stage === 1) {
    for (const [i, j] of jumps) {
      const a = pts[i], b = pts[j];
      // Separate the two directions of each chord, including body diagonals.
      const d = b.map((x, k) => x - a[k]);
      const offset = scale([d[1] - 2*d[2], 2*d[0] - 3*d[1], 3*d[2] - d[0]], .012);
      g.arrow(add(mix(a,b,.13),offset), add(mix(a,b,.85),offset), P.violet, 1.35, .6);
    }
    const [past, now] = s.outer;
    if (past !== now) g.arrow(mix(pts[past],pts[now],.08),mix(pts[past],pts[now],.91), P.violet, 4);
  }
  if (s.stage === 2) {
    const radius = .82;
    wheel(g,'outer', 12, radius, .15, tau * (h >> 6) / 64, P.cyan);
    wheel(g,'inner', 12, radius / 2, -.13, tau * (h & 63) / 64, P.violet);
    g.line([[0,0,-.6],[0,0,.6]]);
    edges.forEach(([i,j], e) => {
      const v = mix(pts[i], pts[j], .5);
      const dims = pts[i].map((x, a) => x === pts[j][a] ? .065 : .17);
      g.block('switch' + e, v, dims, s.switches[e] ? P.magenta : P.violet);
      g.bead('bit' + e, mix(pts[i], pts[j], s.switches[e] ? .68 : .32), P.ink, .035);
    });
  }
  pts.forEach((p, i) => {
    if (s.stage === 3) {
      g.block('parent' + i, p, [.21,.21,.21], P.cyan, i === s.parent ? 1 : .54);
      g.arrow(scale(p,.2),scale(p,.65), P.violet);
    } else g.bead('corner' + i, p, P.cyan, s.stage === 2 ? .055 : .095);
  });
  const [a,b] = edges[selectedEdge];
  const v = [pts[s.outer[1]],pts[s.outer[0]],mix(pts[a],pts[b],.5),pts[s.parent]][s.stage];
  g.select(v);
}

function drawFreeze(s) {
  const pts = cube.map(v => add([-.79,0,0],scale(v,.43)));
  const loop = seq(129).map(i => {
    const a = tau * i / 128;
    return [-.79 + .79 * Math.cos(a), .30 * Math.sin(2*a), .91 * Math.sin(a)];
  });
  const g = layout([...pts, ...loop, [1.64,0,.94],[1.64,0,-.94]]);
  sc.surface('twist', (a,b) => g.at([-.79 + (.79 + b * Math.cos(a/2)) * Math.cos(a),
    .3 * Math.sin(2*a) + b * Math.sin(a/2), (.91 + b * Math.cos(a/2)) * Math.sin(a)]),
    { u: [0,tau], v: [-.11,.11], nu: 96, nv: 6, color: P.violet, alpha: .67 });
  g.arrow(loop[18],loop[25],P.violet);
  for (const [i,j] of edges) g.line([pts[i],pts[j]]);
  pts.forEach((p,i) => g.bead('candidate'+i,p,P.cyan,.081));
  const a = pts[s.source[0]], b = pts[s.motion ? s.source[1] : s.returned[0]];
  g.arrow(a,mix(a,b,.9),s.motion ? P.violet : P.magenta,4);
  g.bead('return', b, P.magenta,.09);
  for (const order of orbits) {
    const long = order.length === 6, color = long ? P.cyan : P.magenta;
    const path = order.map((x,i) => {
      const angle = tau * i / order.length;
      return [ .88 + (long ? .68 : .235) * Math.cos(angle), .16 * Math.sin(angle), .79 * Math.sin(angle)];
    });
    path.forEach((p,i) => {
      const q = path[(i+1) % path.length];
      const shift = long ? [0,0,0] : [0,0,i ? -.04 : .04];
      g.arrow(add(mix(p,q,.1),shift),add(mix(p,q,.86),shift),color,2);
      // The cited timeline tests all eight corners and traces both orbits in parallel.
      const current = !s.motion && i === s.t % order.length;
      g.bead('ring'+order[i],p,current ? P.ink : color,current ? .11 : .076);
      if (s.motion && s.ring === order[i]) g.select(p);
    });
  }
  if (!s.motion) g.select(a);
}

function drawCascade(s) {
  const g = layout([...circle(1.18,.44), ...circle(.64,-.76)]);
  const a = tau * s.remainder / s.slots;
  for (const layer of [0, 1]) {
    const r = layer ? .5 : 1, z = layer ? -.72 : .4, angle = layer ? 2*a : a;
    wheel(g,'frame'+layer,s.frame,r*1.15,z,0,layer ? P.violet : P.cyan);
    wheel(g,'body'+layer,s.slots,r*.82,z,angle,P.violet,layer ? -1 : 0);
    const tip = polar(r*.76,angle,z+.065*r);
    for (let i = 0; i < 3; i++) g.line([[0,0,z], polar(r*.57,angle+i*tau/3,z)]);
    if (!layer) {
      g.select(tip);
      g.arrow(tip,[0,0,z],P.magenta);
    } else {
      g.arrow([0,0,z],tip,P.magenta);
      g.bead('child',tip,P.magenta);
    }
  }
  sc.surface('throat', (a,z) => g.at(polar(.13+.67*z*z,a,z-.16)),
    { u:[0,tau], v:[-.55,.55], nu:36, nv:24, color:P.violet, alpha:.35 });
  g.arrow([0,0,.4],[0,0,-.72],P.magenta,4);
  g.bead('42',[0,0,-.16],P.magenta,.077);
}

const choiceColor = right => right ? P.magenta : P.cyan;
function drawChoice(s) {
  const paths = [[-1.13,0,1],[1.13,0,1]], hub = [0,0,.27];
  const deep = s.agents.map((_,i) => [(i-1)*.54,0,-1.32]);
  const branches = paths.flatMap(p => cube.map(v => add(p, scale(v,.1))));
  // Reserve space below each selectable memory for the handle's lower rim.
  const g = layout([...branches,...deep.map(p => add(p,[0,0,-.13])),...circle(1,-.76)]);
  for (let i = 0; i < s.k; i++) {
    const z = -.8 + i*.94/s.k, r = .91 - i*.62/s.k;
    wheel(g,'layer'+i,8,r,z,i*tau/16,P.violet);
    g.line([[-r,0,z],[r,0,z]]);
  }
  for (const i of [0,1]) {
    g.line([hub, paths[i]], P.ink,.4);
    g.block('branch'+i,paths[i],[.1,.1,.1],choiceColor(i),i === +s.choices[s.t] ? 1 : .45);
  }
  for (const [i,choice] of s.choices.entries()) {
    const color = choiceColor(choice), active = i === s.t;
    const offset = [0,0,(i-1)*.1];
    const p = add(hub,offset);
    g.bead('deep'+i,deep[i],P.violet,.09);
    g.arrow(deep[i],p,P.violet,active ? 5 : 2);
    g.arrow(p,add(paths[+choice],offset),color,active ? 6 : 2,active ? 1 : .58);
  }
  g.block('shell',hub,[.155,.155,.155],P.violet,.64);
  g.select(deep[s.t]);
}

function drawShield(s) {
  const apex = [0,0,-.56], result = [s.act ? .85 : -.85,0,-1.06];
  const incoming = [s.prediction ? 1.2 : -1.2,0,.94], gate = [s.prediction ? .39 : -.39,0,.48];
  const g = layout([...circle(1.25,1),[-1,0,-1.13],[1,0,-1.13]]);
  sc.surface('cone',(a,v) => g.at(polar(v,a,1.44*v-.56)),
    { u:[0,tau],v:[.05,1],nu:48,nv:12,color:P.cyan,alpha:.17,grid:{ every:[6,4],color:P.ink,alpha:.3 } });
  wheel(g,'code',12,1,.88,0,P.violet);
  const loop = seq(65).map(i => {
    const a = tau * i/64;
    return [.58*Math.cos(a),-.2+.12*Math.sin(2*a),.53*Math.sin(a)];
  });
  sc.tube('mirror',loop.map(g.at),{ color:P.violet,width:5 });
  g.arrow(loop[7],loop[14],P.violet,4);
  const own = [s.own ? .69 : -.69,0,.73];
  g.bead('own',own,P.cyan,.09);
  g.arrow(own,apex,P.cyan,s.reveal ? 2 : 4,s.reveal ? .36 : 1);
  g.block('prediction',incoming,[.09,.09,.09],P.magenta);
  if (s.reveal) {
    g.arrow(incoming,gate,P.magenta);
    g.arrow(gate,apex,P.magenta,4);
  }
  g.bead('inverter',apex,P.violet,.11);
  const outcome = s.reveal ? P.magenta : P.cyan;
  g.arrow(apex,result,outcome,5);
  g.block('outcome',result,[.1,.1,.1],outcome);
  g.select(result);
}

function show(id, text) {
  const el = $(id);
  if (el.textContent !== String(text)) el.textContent = text;
}
function display(field, value, title, sub, legend, rows, insight) {
  show('livePill', card === FOLD ? 'h = ' + h : 't = ' + tick() + ' / ' + clock.max);
  show('field', field);
  show('selected', value);
  show('title', title);
  show('subtitle', sub);
  show('insight', insight);
  show('summary', value);
  const name = field + ' · ' + value;
  handle.setAttribute('aria-label', name);
  handle.title = name;
  const html = legend.map(([c, text]) => '<span><i class="sw ' + c + '"></i>' + text + '</span>').join('');
  if ($('legend').innerHTML !== html) $('legend').innerHTML = html;
  // Keep the readouts attached across camera and clock repaints.
  const values = $('readouts');
  while (values.childElementCount > rows.length) values.lastElementChild.remove();
  rows.forEach(([label, data], i) => {
    let row = values.children[i];
    if (!row) {
      row = document.createElement('div');
      row.className = i ? 'wide' : 'key';
      row.append(document.createElement('dt'), document.createElement('dd'));
      values.append(row);
    }
    if (row.firstElementChild.textContent !== label) row.firstElementChild.textContent = label;
    if (row.lastElementChild.textContent !== String(data)) row.lastElementChild.textContent = data;
  });
  if (card !== CHOICE) values.querySelector('.key dd').style.color = '';
}
const path = xs => xs.join(' → ');
const direction = x => x ? L('右','Right') : L('左','Left');
function readouts(s) {
  $('selection').max = s.max;
  $('selection').value = s.t;
  if (card === FOLD) {
    steps.set(s.stage,true);
    samples.set(s.h,true);
    if (document.activeElement !== $('word')) $('word').value = s.h;
    $('micro').value = s.h;
    for (const button of $('bits').children) {
      const i = +button.dataset.bit;
      button.textContent = s.switches[i];
      button.setAttribute('aria-pressed', String(Boolean(s.switches[i])));
      button.setAttribute('aria-current', String(i === selectedEdge));
    }
    const ratio = s.counts[s.parent] + ' ∶ 1', width = [3,6,12,3][s.t];
    const titles = [L('静态快照','Snapshot'),L('过去与现在','Past and present'),L('双层齿轮','Nested gears'),L('父角','Parent')];
    const xor = binary(s.outer[1]) + ' ⊕ ' + binary(s.inner[1]) + ' = ' + binary(s.parent);
    const halves = '(' + (s.h >> 6) + ', ' + (s.h & 63) + ')';
    const labels = [tuple(s.outer[1]),path(s.outer.map(tuple)),'h = ' + s.h + ' · ' + halves + ' · ' + binary(s.h,12) + '₂',xor];
    display(L('阶段','Stage'),s.t + ' · ' + width + ' bit',titles[s.t] + ' · ' + (1 << width),labels[s.t],
      s.t === 2 ? [['mg','1'],['vi','0'],['cy',ratio],['ik','MODEL · ' + benchmark]] :
        [['cy',s.t === 3 ? L('父体素','Parents') : L('八个角','Corners')],['vi',s.t === 1 ? L('56 跳','56 jumps') : s.t === 3 ? ratio : '']].filter(x => x[1]),
      [[L('每个父角','Per parent'),ratio],['h',s.h + ' = ' + binary(s.h,12) + '₂ · ' + halves],
        [L('外层 · 过去 → 现在','Outer · past → now'),path(s.outer.map(tuple))],
        [L('内层 · 过去 → 现在','Inner · past → now'),path(s.inner.map(tuple))],
        [L('父角','Parent'),xor],[L('静止 + 跳跃','Static + jumps'),corners.length+' + '+jumps.length+' = '+(corners.length+jumps.length)],
        [L('MODEL · 空间平铺','MODEL · Spatial tiling'),scaleNote()]],
      L('固定父角后，两个过去和一个现在仍可任选。每个父角收下 2⁹ 个微态。','Fix a parent. Both past corners and one present corner remain free, giving 2⁹ microstates per parent.'));
    return [L('哪几条棱通电？','Which edges carry current?'),s.switches.slice().reverse()];
  }
  if (card === FREEZE) {
    cornerControl.set(s.t,true);
    const count = s.staticSolutions.length + ' / ' + corners.length;
    const transition = path(s.source.map(tuple));
    const loops = s.orbits.map(o => [...o,o[0]].join('→'));
    const periods = s.orbits.map((o,i) => {
      const name = i ? L('两步','Period 2') : L('六步','Period 6');
      return [i ? 'mg' : 'cy',s.motion ? name : name+' · '+o[s.t % o.length]];
    });
    display(s.motion ? L('步','Step') : L('候选角','Candidate'),s.motion ? s.t+' → '+s.ring : s.t,
      s.motion ? '42 = '+binary(42,6)+'₂' : L('冻结尝试','Freeze')+' · '+count,
      s.motion ? transition : tuple(s.t)+' → '+tuple(s.returned[0])+' · 0 ≠ 1',
      [...periods,['vi',L('克莱因反馈','Klein loop')]],
      [[L('冻结解','Frozen solutions'),count],['(p, n)',transition],['(¬n, ¬p)',path(s.returned.map(tuple))],
        [L('扭环 R₃ 不动点','R₃ fixed points'),s.fixed.length],
        [L('L 跃迁不动点','L fixed jumps'), s.activeFixed.length + ' · {' + s.activeFixed.join(', ') + '}'],['R₃⁶ = id₈',loops[0]],[L('交替','Alternation'),loops[1]]],
      s.motion ? L('42 跳过三根轴，反馈后仍是同一对。右侧扭环从选定的种子起步。','42 flips all three axes and survives feedback as a pair. The ring on the right starts from the chosen seed.') :
        L('冻结要求每一位等于自己的反相。没有这样的位。','Freezing would require a bit to equal its own complement.'));
    return s.motion ? ['(¬z, x, y) · T⁶',seq(7).map(i => iterRing3(seed,i))] :
      [L('各候选角的返回值','Return for each candidate'),corners.map(n => feedback([n,n])[0])];
  }
  if (card === CASCADE) {
    const pairName = s.slots+' ∶ '+s.frame;
    display(L('圈数','Turns'),s.turns,pairName+' · '+L('余数','Remainder')+' '+s.remainder,
      '('+s.frame+' × '+s.turns+') mod '+s.slots+' = '+s.remainder,
      [['cy',L('外框','Frame')],['vi',s.frame === 8 ? 'Chair7' : '3 × 21'],['mg',L('喉道 42','Throat 42')],
        ['ik',gearSizes.map(n => 'LCM('+(n-1)+', '+n+') = '+period(n)).join(' · ')]],
      [[L('当前槽','Current slot'),s.remainder],['gcd('+s.slots+', '+s.frame+')',s.gcd],
        [L('每圈多出','Extra per turn'),s.step],[L('子轮槽位','Child slot'),s.child],[L('半径 · 角速率','Radius · rate'),'½ · 2×']],
      L('多一齿，每圈就向前挪一格。走遍全部槽位才会回到零。','One extra tooth advances the body by one slot. It visits every slot before returning to zero.'));
    return [L('余数如何循环？','How does the slot repeat?'),seq(s.slots+1).map(i => gear(size,i).remainder)];
  }
  if (card === CHOICE) {
    const decision = s.choices[s.t], a = s.agents[s.t];
    const edited = i => memories[i].some((u,r) => u !== presetsABC[i][r]);
    agentsControl.set(edited(s.t) ? null : s.t,true);
    for (const button of $('agents').children) {
      const i = +button.dataset.agent;
      const label = 'ABC'[i]+'('+presetsABC[i].slice(0,k).join(',')+')';
      if (button.textContent !== label) button.textContent = label;
    }
    layerControl.set(layer,true);
    for (const b of $('layers').children) b.hidden = +b.dataset.layer > k;
    for (const b of $('memoryBits').children) {
      const bit = +b.dataset.memoryBit;
      b.setAttribute('aria-pressed', String(Boolean(s.layers[layer-1] & (1 << bit))));
      b.setAttribute('aria-label', 'u' + '¹²³'[layer-1] + ' · b' + bit);
    }
    const agentLabels = s.agents.map(({ layers },i) => 'ABC'[i]+(edited(i) ? '*' : '')+'('+layers.join(',')+')');
    const label = agentLabels[s.t];
    const rule = s.balanced ? '42 ⊕ '+s.layers.join(' ⊕ ')+' = '+foldedWord(s.layers) : L('外壳','Shell')+' (1,0,1)';
    const action = Number(decision)+' ('+direction(decision)+')';
    display('K = '+k,label,L('分岔','Fork')+' · '+s.volume.toLocaleString('en-US')+' ∶ 1',
      rule+' → '+action,
      agentLabels.map((name,i) => [s.choices[i] ? 'mg' : 'cy',name+' → '+direction(s.choices[i])]),
      [[L('行动','Action'),action], [L('外壳','Shell'),tuple(a.shell)],
        [L('输入','Input'),tuple(push)],['('+popcnt(a.shell)+' + '+popcnt(push)+') mod 2',Number(!s.balanced)],
        ...agentLabels.map((name,i) => [name,direction(s.choices[i])])],
      s.balanced ? '42 ⊕ '+a.layers.join(' ⊕ ')+L(' 的 1 的个数决定方向。偶数向左，奇数向右。',' determines the turn. Count the ones. Even goes left, odd goes right.') :
        L('外壳有两个 1。推力打破平衡，三者都向左。','The shell has two ones. Away from the crossroads all three turn left.'));
    $('readouts').querySelector('.key dd').style.color = choiceColor(decision);
    return [L('三人走哪一边？','Which way do A, B and C go?'),s.choices.map(Number)];
  }
  cases.set(s.t,true);
  const msg = s.reveal ? L('公开 ','Disclosed ')+Number(s.prediction) : L('保密','Hidden');
  const pairLabel = '(c,p)=('+Number(s.own)+','+Number(s.prediction)+')';
  display(L('自己 · 预测','Own · prediction'),+s.own+' · '+ +s.prediction,
    L('代码即数据 · 12 位','Code == Data · 12 bit'),pairLabel+' · '+(s.reveal ? L('公开','Disclosed') : msg)+
      ' → '+Number(s.act)+(s.reveal ? ' ≠ '+Number(s.prediction) : ''),
    [['cy',L('因果锥','Cone')],['vi',L('反相器','Inverter')],['mg',L('预测','Prediction')],
      ['ik',L('公开后逃逸','Escapes if disclosed')+' '+s.refuted+' / '+disclosed.length]],
    [[L('公开后被推翻','Disclosed and refuted'),s.refuted+' / '+disclosed.length],
      [L('原选择','Own choice'),Number(s.own)],[L('预测','Prediction'),Number(s.prediction)],
      [L('收到的预测','Disclosed prediction'),msg],[L('行动','Action'),Number(s.act)]],
    s.reveal ? L('公开预测进入因果锥，行动立即取反。','The disclosed bit enters the cone. The agent acts against it.') :
      L('预测留在锥外，行动保持原选择。','The prediction stays outside the cone. The agent keeps the original choice.'));
  return [L('四种输入的行动','Actions for four inputs'),seq(4).map(i => +experiment(i,reveal).act)];
}

function draw() {
  const s = state();
  const [question, data] = readouts(s);
  show('question', question);
  // After async shader preparation, end() renders the retained frame and parks an offscreen context.
  sc.begin();
  ({ [FOLD]:drawFold, [FREEZE]:drawFreeze, [CASCADE]:drawCascade, [CHOICE]:drawChoice, [SHIELD]:drawShield })[card](s);
  sc.end();
  if (!$('track').clientWidth) return;
  const ctx = $('track').getContext('2d'), w = $('track').clientWidth, height = $('track').clientHeight;
  $('track').width = w * 2;
  $('track').height = height * 2;
  ctx.scale(2,2);
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  const step = w / data.length;
  data.forEach((v,i) => {
    const x = (i+.5)*step, y = height - 18 - (height-24)*v/Math.max(1,...data);
    const active = card === FOLD ? i === 11 - selectedEdge : i === s.t;
    let color = v ? P.cyan : P.violet;
    if (card === FOLD) color = v ? P.magenta : P.violet;
    if (card === CHOICE) color = choiceColor(v);
    if (card === SHIELD) color = reveal ? P.magenta : P.cyan;
    ctx.fillStyle = active ? P.amber : color;
    ctx.fillRect(x-step*.36,y,step*.72,height-y-14);
    if (step > 17) ctx.fillText(v,x,height-2);
  });
}

const steps = kit.chips($('steps'),'step',v => seek(+v));
const samples = kit.chips($('samples'),'h',v => { h = +v; seek(tick()); });
const cornerControl = kit.chips($('corners'),'corner',v => seek(+v));
const motions = kit.chips($('motion'),'motion',v => {
  motion = Boolean(+v);
  $('seeds').hidden = !motion;
  $('corners').hidden = motion;
  clock.setMax(motion ? 6 : 7,true);
  seek(0);
});
const seeds = kit.chips($('seeds'),'seed',v => { seed = +v; seek(0); });
for (const n of gearSizes) chip('pairs','size',n,(n-1)+' : '+n+' (LCM '+period(n)+')');
const pairs = kit.chips($('pairs'),'size',v => {
  size = +v;
  clock.setMax(size-1,true);
  seek(0);
});
const depths = kit.chips($('depths'),'k',v => { k = +v; layer = Math.min(layer,k); seek(tick()); });
const pushes = kit.chips($('pushes'),'push',v => { push = +v; seek(tick()); });
const layerControl = kit.chips($('layers'),'layer',v => { layer = +v; seek(tick()); });
const agentsControl = kit.chips($('agents'),'agent',v => {
  memories[v] = presetsABC[v].slice();
  seek(+v);
});
const disclosure = kit.chips($('disclosure'),'reveal',v => { reveal = Boolean(+v); seek(tick()); });
const cases = kit.chips($('cases'),'case',v => seek(+v));
function chip(group, key, i, label) {
  const button = document.createElement('button');
  button.className = 'chip';
  button.dataset[key] = i;
  button.textContent = label;
  $(group).append(button);
  return button;
}
for (const i of corners) chip('corners','corner',i,i);
for (const i of seq(presetsABC.length)) chip('agents','agent',i,'ABC'[i]);
for (const bit of seq(9)) {
  chip('memoryBits','memoryBit',bit,'b'+bit).onclick = () => {
    const layers = memories[tick()];
    layers[layer-1] ^= 1 << bit;
    seek(tick());
    paint.now();
  };
}
for (const i of seq(12).reverse()) {
  const button = chip('bits','bit',i,'');
  const label = () => {
    button.title = (i >= 6 ? L('外层','Outer') : L('内层','Inner')) + ' · b' + i + ' · ' + edges[i].join(' ↔ ');
    button.setAttribute('aria-label', button.title);
  };
  label();
  TRV.onLang(label);
  button.onclick = () => { selectedEdge = i; h ^= 1 << i; seek(2); sc.refresh(); };
}
// Capture also covers chips that stop propagation, even on browsers where
// pointer activation leaves document.body focused.
for (const panel of [$('stops'), $('controls')]) panel.addEventListener('click', e => {
  if (e.detail > 0 && e.target.closest('button')) stage.focus({ preventScroll: true });
}, { capture: true });
$('micro').oninput = $('word').oninput = e => {
  if (Number.isFinite(e.target.valueAsNumber)) {
    h = kit.clamp(Math.round(e.target.valueAsNumber),0,4095);
    seek(tick());
  }
};
$('word').onblur = () => { $('word').value = h; };
$('word').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
$('selection').oninput = e => seek(+e.target.value);
$('prev').onclick = () => seek(tick()-1);
$('next').onclick = () => seek(tick()+1);
let drag;
handle.onpointerdown = e => {
  if (!e.isPrimary || e.button !== 0) return;
  e.stopPropagation();
  handle.setPointerCapture(e.pointerId);
  seek(tick());
  drag = { x:e.clientX, y:e.clientY, t:tick() };
};
handle.onpointermove = e => {
  if (!drag || !handle.hasPointerCapture(e.pointerId)) return;
  e.stopPropagation();
  const pixels = Math.min(38, stage.clientWidth / (clock.max+1));
  seek(drag.t + Math.round((e.clientX-drag.x + drag.y-e.clientY)/pixels));
};
handle.onlostpointercapture = () => { drag = null; };
handle.onclick = e => { if (!e.detail) seek((tick()+1) % (clock.max+1)); };
handle.onkeydown = e => {
  const t = tick();
  const value = { ArrowLeft:t-1, ArrowDown:t-1, ArrowRight:t+1, ArrowUp:t+1, Home:0, End:clock.max }[e.key];
  if (value == null) return;
  e.preventDefault();
  e.stopPropagation();
  seek(value);
};
$('reset').onclick = () => sc.view(presets[card].view);
stage.onkeydown = e => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const key = e.key.toLowerCase();
  const { yaw, pitch, zoom } = sc.cam;
  const delta = { a:[.17,0], d:[-.17,0], w:[0,.16], s:[0,-.16] }[key];
  if (delta) sc.view([yaw+delta[0],kit.clamp(pitch+delta[1],-1.5,1.5),zoom],140);
  else if (['+','=','-'].includes(key)) sc.view([yaw,pitch,kit.clamp(zoom*(key === '-' ? 1/1.15 : 1.15),.6,2.6)],140);
  else if (key === 'r') $('reset').click();
  else return;
  e.preventDefault();
};
TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('close') });
// While the modal drawer is open the page behind it is inert and Tab stays inside the sheet.
const drawerEl = $('drawer'), appEl = $('app');
function syncDrawerModal() {
  const wasInert = appEl.inert;
  if (!drawerEl.hidden) {
    appEl.inert = true;
    appEl.setAttribute('aria-hidden','true');
    return;
  }
  appEl.inert = false;
  appEl.removeAttribute('aria-hidden');
  // The shell focuses #infoBtn while #app is still inert, so give the focus back once #app is live.
  const active = document.activeElement;
  if (wasInert && (!active || active === document.body || drawerEl.contains(active))) $('infoBtn').focus();
}
new MutationObserver(syncDrawerModal).observe(drawerEl,{ attributes: true, attributeFilter: ['hidden'] });
syncDrawerModal();
const DRAWER_FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown', e => {
  if (drawerEl.hidden || e.key !== 'Tab' || e.altKey || e.ctrlKey || e.metaKey) return;
  const items = [...drawerEl.querySelectorAll(DRAWER_FOCUSABLE)]
    .filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
  if (!items.length) { e.preventDefault(); $('close').focus(); return; }
  const first = items[0], last = items.at(-1), active = document.activeElement;
  if (active === (e.shiftKey ? first : last) || !drawerEl.contains(active)) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  }
}, true);
const copy = document.querySelector('.drawer-evidence');
for (const item of $('evidence').children) {
  if (item.matches('h2, #infoBtn')) continue;
  const clone = item.cloneNode(true);
  clone.removeAttribute('id');
  clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
  copy.append(clone);
}
for (const box of document.querySelectorAll('.lean.model')) {
  const bridge = document.createElement('span');
  box.lastElementChild.append(bridge);
  const updateBridge = () => { bridge.textContent = ' ' + scaleNote(); };
  TRV.onLang(updateBridge);
  updateBridge();
}
let opening = true;
const cards = kit.cards($('presets'), {
  presets, noteEl: $('presetNote'), tour: $('tour'),
  notes: Object.fromEntries(Object.entries(presets).map(([id, p]) => [id, p.note])),
  onPick(id) {
    card = id;
    const p = presets[id];
    $('bits').hidden = $('microstate').hidden = id !== FOLD;
    $('memoryBits').hidden = id !== CHOICE;
    if (id === FOLD) { h = doubleThroat; selectedEdge = 0; }
    for (const spec of Object.values(presets)) $(spec.panel).hidden = spec !== p;
    if (id === FREEZE) { motions.set(0); seeds.set(0); }
    if (id === CASCADE) pairs.set(8);
    if (id === CHOICE) {
      memories = presetsABC.map(words => words.slice());
      layer = 1;
      depths.set(2);
      pushes.set(5);
    }
    if (id === SHIELD) disclosure.set(1);
    clock.setMax(p.max, true);
    clock.pause();
    const hold = (opening && !TRV.embed) || TRV.still || reduced.matches;
    clock.set(hold ? p.still : 0, true);
    pendingPlayback = !hold && !stageVisible;
    if (opening && TRV.embed && !TRV.still) watchEmbed();
    else if (!hold && stageVisible) clock.play();
    sc.view(p.view, opening || hold || !stageVisible ? 0 : 340);
    opening = false;
  }
});
cards.pick(cards.initial(FOLD));
window.TRV_THUMB = () => { seek(presets[card].still); kit.flush(); };
window.BINARY_GEAR_DEBUG = Object.freeze({
  get state() { return structuredClone(state()); },
  // Only the choice timeline selects an agent. Other cards report agent A.
  get choiceTable() {
    const index = card === CHOICE ? Math.min(tick(), memories.length - 1) : 0;
    const layers = memories[index].slice(0,k);
    return corners.map(shell => corners.map(input => agentDeterministicChoice({ shell, layers }, input)));
  },
  get parents() { return parents.slice(); }
});
paint();
