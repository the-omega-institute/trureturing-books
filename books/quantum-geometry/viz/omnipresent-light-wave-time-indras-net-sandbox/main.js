'use strict';

const seq = n => Array.from({ length: n }, (_, i) => i);
const words = seq(64);
const isStaticDarkness6 = w => (((w ^ (w >> 1)) & 21) === 0);
const pack12 = (p3, n3, u6) => (p3 & 7) | ((n3 & 7) << 3) | ((u6 & 63) << 6);
const unpack = h => [h & 7, h >> 3 & 7, h >> 6 & 63];

// The three base-four digits use the same Klein and omega tables as §39.18.
function mapPairs(w, table) {
  return table[w & 3] | (table[w >> 2 & 3] << 2) | (table[w >> 4 & 3] << 4);
}
const kleinSelfRef6 = w => mapPairs(w, [3, 1, 2, 0]);
const kleinSelfRef12 = h => (kleinSelfRef6(h >> 6) << 6) | kleinSelfRef6(h & 63);
const rotInner42 = u6 => mapPairs(u6, [1, 3, 2, 0]);
// §39.20.1 (39.20.2) packs x + 2y + 4z, so S(x,y,z) = (y,z,x).
const rotateRight3 = n => (n >> 1) | ((n & 1) << 2);
function chiralWaveForce3(n3, u6) {
  // The high bit of each digit gates one component. All three are on at 42.
  const mask = ((u6 >> 1) & 1) | ((u6 >> 2) & 2) | ((u6 >> 3) & 4);
  return rotateRight3(n3) & mask;
}
function stepAutonomousWave12(h) {
  const [p, n, u] = unpack(h);
  return pack12(n, p ^ chiralWaveForce3(n, u), rotInner42(u));
}
function waveHistory(seed) {
  const rows = [{ word: seed, ticks: 0 }];
  for (let i = 0; i < wavePeriod; i++) {
    const prev = rows[i], word = stepAutonomousWave12(prev.word);
    rows.push({ word, ticks: prev.ticks + Number(word !== prev.word) });
  }
  return rows;
}
function partition() {
  const seen = new Set(), cycles = [];
  for (const pair of words.slice(1)) {
    if (seen.has(pair)) continue;
    let h = pack12(pair, pair >> 3, 42);
    const cycle = [];
    while (!seen.has(h & 63)) {
      seen.add(h & 63);
      cycle.push(h & 63);
      h = stepAutonomousWave12(h);
    }
    cycles.push(cycle);
  }
  return cycles;
}
const dark = words.filter(isStaticDarkness6);
const fixedWords = words.filter(w => kleinSelfRef6(w) === w);
const survivors = fixedWords.filter(isStaticDarkness6);
const jointFixed = fixedWords.filter(w => rotInner42(w) === w);
const cycles = partition();
const seeds = [0, 1].map(bit => pack12(0, bit, 42));
const cycleOf = word => cycles.find(c => c.includes(word & 63));
const wavePeriod = cycleOf(seeds[1]).length;
const waves = seeds.map(waveHistory);
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const lcm = (a, b) => a / gcd(a, b) * b;
const periods = [...new Set(cycles.map(c => c.length))].sort((a,b) => a-b);
const counts = periods.map(period => cycles.filter(c => c.length === period).length);
const census = cycles.flat().length + ' = ' + periods.map((p,i) => counts[i] + '×' + p).join(' + ');
const subtotals = periods.map((p,i) => counts[i]*p).join(' + ') + ' = ' + cycles.flat().length;
const K = [0, 0, 1];
const dot3 = (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2] || 0;
const cross3 = ([x,y,z], [u,v,w]) => [y*w - z*v, z*u - x*w, x*v - y*u].map(n => n || 0);
const stepTransverseArcWave = ([E, B]) => [B.map(x => -x || 0), E];
const phases = [[[1, 0, 0], [0, 1, 0]]];
do {
  phases.push(stepTransverseArcWave(phases.at(-1)));
} while (phases.at(-1).some((v, i) => dot3(v, phases[0][i]) !== 1));
const vectorPeriod = phases.length - 1;
const jointPeriod = 'lcm(' + wavePeriod + ', ' + vectorPeriod + ') = ' + lcm(wavePeriod, vectorPeriod);
const properTimeSq = (dt, dx, dy, dz) => dt*dt - (dx*dx + dy*dy + dz*dz);
const legs = [[1,0,0,1], [1,0,0,-1]];
const roundTrip = legs[0].map((v, i) => v + legs[1][i]);
const foldedCycle = [wavePeriod, 0, 0, 0];
const core = 0xAAA;
const halves = [core >> 6, core & 63];
const gates = [0, 4, 8].map(shift => (core >> shift) & 15);
const pixel = [1, 3, 5].map(shift => (halves[0] >> shift) & 1);
const gamma = gates.map((gate, i) => {
  const past = (halves[0] >> (2*i)) & 1;
  return (gate >> (pixel[i] + 2*past)) & 1;
});
const factors = [2, 3, 5, 7, 13];
const total = (2**3)*2 + 2**(2**2) + 2**3 + 2;

const toLocalCenterChart = (a, w) => w ^ (a ^ 42);
const localThreePhaseWave = (a, w) => toLocalCenterChart(a, rotInner42(toLocalCenterChart(a, w)));
const xor = list => list.reduce((a, w) => a ^ w, 0);
const spine = 0x0AAAAAAAAAAAAAAAn;
const layers = seq(10).map(i => Number((spine >> BigInt(6*i)) & 63n));
const spineWord = '0x' + spine.toString(16).toUpperCase().padStart(16, '0');
function chart(a) {
  const R = words.map(w => localThreePhaseWave(a, w));
  const fixed = words.filter(w => R[w] === w);
  const passed = words.filter(w => (w ^ R[w] ^ R[R[w]]) === a).length;
  // Keep ray order fixed in local coordinates, even when the center changes.
  const rays = [];
  for (const local of words) {
    const w = toLocalCenterChart(a, local);
    const triple = [w, R[w], R[R[w]]];
    if (w !== a && triple.every(v => toLocalCenterChart(a, v) >= local)) rays.push(triple);
  }
  return { fixed, rays, passed, coherent: xor(words.filter(w => w !== a)) };
}
const charts = words.map(chart);
const pairCount = charts.reduce((s, c) => s + c.passed, 0);
const validCenters = charts.filter(c => c.passed === words.length).length;
const darkRatio = survivors.length + ' / ' + dark.length;

const { kit, L, palette: P } = window.TRV;
const { add, sub, scale, len, unit } = kit.v3;
const $ = id => document.getElementById(id);
const stops = $('stops');
const stage = $('stage'), handle = $('stageHandle');
const ids = [...$('presets').querySelectorAll('[data-preset]')].map(b => b.dataset.preset);
const [WAVE, ARC, CAVITY, WORD, NET] = ids;
const tuple = arr => '(' + arr.join(', ') + ')';
const presets = {
  [WAVE]: {
    comparison: 'wave',
    end: wavePeriod, still: 5, rate: 2, view: [-.42, .91, 1], scene: drawWave,
    title: ['一位之差', 'One bit apart'], dial: ['更新步数', 'Update step'],
    get caption() {
      const { word } = waves[bit][0], { ticks } = waves[bit].at(-1);
      return [
        (bit ? `${word} 的 ${ticks} 拍波` : `空寂 ${word} · ${ticks} 拍`) + ` · 暗态中 κ₆ 不动点 ${darkRatio}`,
        (bit ? `${ticks}-tick wave from ${word}` : `Void ${word} · ${ticks} ticks`) + ` · Frozen words fixed by κ₆ ${darkRatio}`,
      ];
    },
    note: ['从 2688 到 2696 只差一位。暗场原地不动，亮场在第十五拍回到起点。', 'One bit separates 2688 from 2696. The unlit word stays still. The lit word returns on tick fifteen.'],
    legend: [['cyan','当前','Now'], ['magenta','过去','Past'], ['violet','内字 42','Inner 42']],
    strip: ['两帧的三位', 'Past and present bits'],
  },
  [ARC]: {
    comparison: 'arc',
    end: vectorPeriod, still: 1, rate: 1, view: [-.56, .57, 1], scene: drawArc,
    title: ['两横一纵 · 2 + 1 = 3', 'Two transverse axes, one ray'], dial: ['四分之一转', 'Quarter turns'],
    caption: [`${vectorPeriod} 相 · (E, B) ↦ (−B, E)`, `${vectorPeriod} phases · (E, B) ↦ (−B, E)`],
    note: ['四相横波给出互补的矢量见证。十五拍后矢量仍差一相，两者同时复位需 ' + jointPeriod + ' 拍。', 'The four-phase vector wave complements the binary wave. After 15 ticks the vectors are one turn short. Both reset at ' + jointPeriod + '.'],
    legend: [['cyan','电场 E','Field E'], ['magenta','磁场 B','Field B'], ['violet','光线 k','Ray k']],
    strip: ['横向分量', 'Transverse components'],
  },
  [CAVITY]: {
    comparison: 'clock',
    end: 2, still: 2, rate: .6, view: [-.23, .32, 1], scene: drawClocks,
    title: ['同一束光，两种间隔', 'One ray, two intervals'], dial: ['坐标时间', 'Coordinate time'],
    caption: [`自由光 0 拍 · MODEL 腔内一周期 ${wavePeriod} 拍，Δτ² = ${properTimeSq(...foldedCycle)}`,
      `Free ray 0 proper ticks · MODEL cavity cycle ${wavePeriod} proper ticks, Δτ² = ${properTimeSq(...foldedCycle)}`],
    note: ['去程和回程各为类光，发射与返回两事件的间隔为类时，Δτ = 2。MODEL 将一个内部波周期嵌入为 (15,0,0,0)，Δτ = 15。', 'Each leg is null. Emission and return are timelike separated by Δτ = 2. The MODEL assigns one internal wave cycle (15,0,0,0), Δτ = 15.'],
    legend: [['cyan','自由光','Free ray'], ['magenta','反射','Reflection'], ['violet','本地钟','Local clock']],
    strip: ['空间位移', 'Displacement'],
  },
  [WORD]: {
    comparison: 'word',
    end: 11, still: 6, rate: 2, view: [-.3, .38, 1], scene: drawWord,
    title: ['同一组十二位', 'The same twelve bits'], dial: ['位号 · 从低位起', 'Bit from the right'],
    caption: [`外圈 ${tuple(halves)} · 内圈 ${tuple(gates)}`, `Outer ${tuple(halves)} · Inner ${tuple(gates)}`],
    note: ['κ₁₂ 固定 2730，Γ₁₂ 复现外帧。Φ₀,₀ 将它从 (2,5,42) 推到 2725，所在十五拍环与首光环不相交。', 'κ₁₂ fixes 2730 and Γ₁₂ reproduces its outer frame. Φ₀,₀ takes (2,5,42) to 2725 on a 15-cycle disjoint from the first-bit orbit.'],
    legend: [['cyan','波数据','Wave'], ['magenta','门表','Gate'], ['violet','零位','Zero']],
    strip: ['6 + 6 / 4 + 4 + 4', '6 + 6 / 4 + 4 + 4'],
  },
  [NET]: {
    comparison: 'net',
    end: 63, still: 42, rate: 4, view: [0, 0, 1], scene: drawNet,
    title: ['因陀罗网 · 21 条射线', 'Indra’s net · 21 rays'], dial: ['中心地址 a', 'Center a'],
    caption: [`三相异或归心 ${validCenters} / ${words.length} · 脊柱 ${spineWord}`,
      `Triple XOR recovers ${validCenters} / ${words.length} centers · Spine ${spineWord}`],
    note: ['点任一颗珠子，它就成为不动中心。其余 63 颗分成 21 组三相波，每组都映出中心。', 'Pick a bead to make it stationary. The other 63 form 21 three-phase waves. Each triple recovers the center.'],
    legend: [['cyan','第一相','Phase 1'], ['magenta','第二相','Phase 2'], ['violet','第三相','Phase 3']],
    strip: ['十层脊柱', 'Ten layers'],
  },
};
let card = WAVE, bit = 1, slice = 6, nodes = [];
const spec = () => presets[card];
const tick = () => Math.round(clock.t);
const text = (id, value) => { $(id).textContent = value; };
const tau = 2 * Math.PI;
const atAngle = (r, a, z) => [r*Math.cos(a), r*Math.sin(a), z];
const sample = (n, f) => seq(n + 1).map(i => f(i / n));
const bead = (key, p, color, r) => sc.bead(p, { key, color, r });
const tube = (id, path, color, width, alpha = 1) =>
  sc.tube(id, path, { color, width, alpha, pick: false });

// Express the geometry in a unit ball fitted between the two measured HUD bands.
function frame() {
  const topHUD = stage.querySelector('.hud-tl'), lower = stage.querySelector('.hud-bl');
  const top = TRV.thumbMode ? 0 : Math.max(topHUD.offsetTop + topHUD.offsetHeight, stops.offsetTop + stops.offsetHeight) + 4;
  const bottom = TRV.thumbMode ? sc.H : lower.offsetTop - 4;
  stage.style.setProperty('--scene-top', top + 'px');
  stage.style.setProperty('--scene-bottom', sc.H - bottom + 'px');
  const up = [[1,0,0], [0,1,0], K].map(axis => (sc.cy - sc.p(axis)[1]) / sc.unit);
  const origin = scale(up, (sc.cy - (top + bottom) / 2) / sc.unit);
  const pixels = Math.max(1, Math.min(sc.W, bottom - top) * .465) * sc.cam.zoom;
  const r = pixels / sc.unit;
  return { point: p => add(origin, scale(p, r)), r, size: kit.clamp(pixels / 35, 3, 8), top, bottom };
}

function drawWave({ point, size }, t) {
  // Each meridian is a frame. Its six positions carry the two three-bit words.
  const shell = (u, v, radius = .275) => point(atAngle(.68 + radius*Math.cos(v), u, radius*Math.sin(v)));
  sc.surface('memory', shell, {
    u: [0, tau], v: [0, tau], nu: 120, nv: 48, pick: false,
    value: (_, v) => Math.cos(v), colors: [P.violet, bit ? P.cyan : P.dim], range: [-1, 1],
    grid: { every: [8, 8], alpha: .19 },
  });
  for (let j = 0; j < 6; j++) {
    const v = .24 + j * .52;
    const color = j < 3 ? P.magenta : P.cyan;
    tube('lane' + j, sample(90, f => shell(tau*f, v, .285)), color, size*.36, bit ? .85 : .28);
    waves[bit].slice(0, 15).forEach(({ word }, i) => {
      if ((word >> j) & 1) bead('b' + i + '-' + j, shell(tau*i/15, v, .3), color, size);
    });
  }
  dark.forEach((w, i) => bead('dark' + w, point(atAngle(.25, tau*i/8, 0)), P.dim, size*.75));
  const hub = point([0,0,0]);
  bead('inner42', hub, P.violet, size*2);
  if (!bit) return hub;
  const u = tau*t/15;
  tube('read', sample(48, f => shell(u, tau*f, .31)), P.sigma, size*.55);
  return shell(u, Math.PI/2, .31);
}

function drawArc({ point, size }, t) {
  const [E, B] = phases[t], origin = point([0,0,0]);
  const helix = (a, v) => point([.52*(v[0]*Math.cos(a) - v[1]*Math.sin(a)),
    .52*(v[1]*Math.cos(a) + v[0]*Math.sin(a)), .76*a/Math.PI]);
  sc.arrow(point([0,0,-.93]), point([0,0,.96]), { color: P.violet, width: size*.65 });
  for (const [i, v] of [E, B].entries()) {
    const color = i ? P.magenta : P.cyan;
    tube('helix' + i, sample(96, f => helix(tau*f - Math.PI, v)), color, size*.72);
    for (let a = -8; a <= 8; a++) {
      const tip = helix(a*Math.PI/8, v);
      sc.line([point([0,0,.76*a/8]), tip], { color, alpha: .38 });
    }
    sc.arrow(origin, point(scale(v, .78)), { color, width: size });
    bead('field' + i, point(scale(v, .78)), color, size);
  }
  tube('quarter', sample(24, f => point(atAngle(.78, (f - t)*tau/4, 0))), P.sigma, size*.42);
  return point(scale(E, .78));
}

function drawClocks({ point, size }, t) {
  // Both rays advance by (Δt, Δz) = (1, 1) before reflection. Only the cavity reverses Δz.
  const dz = .25, mirror = .5 - dz/2, radius = dz/2 + .02;
  const height = n => (n - 1)*.69;
  const free = n => point([-.5 + n*dz, 0, height(n)]);
  const fold = n => point([mirror + (n === 1 ? dz : 0), 0, height(n)]);
  sc.surface('cone', (u,v) => point([-.5 + 2*dz*v*Math.cos(u), 2*dz*v*Math.sin(u), height(2*v)]), {
    u: [0, tau], v: [.004, 1], nu: 48, nv: 16, color: P.cyan, alpha: .32,
    grid: { every: [4, 4], alpha: .32 }, pick: false,
  });
  tube('null', [free(0), free(2)], P.cyan, size);
  tube('roundtrip', [fold(0), fold(1), fold(2)], P.magenta, size);
  sc.line([fold(0), fold(2)], { color: P.violet, width: 2, dash: [5, 3] });
  for (const n of [0, 1, 2]) {
    bead('event' + n, fold(n), P.magenta, size);
    tube('clock' + n, sample(48, f => point(add([.5,0,0], atAngle(radius, f*tau, height(n))))), P.violet, size*.55);
  }
  // Standing-wave profile at the selected time, pinned at both mirrors.
  tube('mode', sample(48, f => point([mirror + dz*f, 0, height(t) + .18*Math.sin(Math.PI*f)*(t === 1 ? -1 : 1)])), P.violet, size*.65);
  bead('light', free(t), P.cyan, size*1.5);
  return fold(t);
}

function drawWord({ point, size }, t) {
  const pos = (i, ring) => point(atAngle(ring ? .55 : .86, (i + .5)*tau/12, ring ? .32 : -.32));
  for (const ring of [0, 1]) {
    const count = ring ? 4 : 6;
    const color = ring ? P.magenta : P.cyan;
    for (let j = 0; j < 12; j += count) {
      tube('group' + ring + j, sample(48, f => pos(j - .34 + f*(count - .32), ring)),
        color, size * (slice === count ? 1.8 : .8), slice === count ? .9 : .4);
    }
    for (const i of seq(12)) {
      bead('bit' + ring + '-' + i, pos(i, ring), (core >> i) & 1 ? color : P.violet, size*1.55);
      if (!ring) tube('match' + i, [pos(i, 0), pos(i, 1)], i === t ? P.sigma : P.dim, size*(i === t ? .85 : .38));
    }
  }
  return pos(t, slice === 6 ? 0 : 1);
}

function drawNet({ point, size, r }, a) {
  const center = point([0,0,0]);
  // Bead radii and tube widths are in display units. Trim in scene units.
  const world = sc.lw / sc.unit;
  // Keep even the largest bead and tube wall inside one radial sample at low zoom.
  const step = .94*r/12;
  size = Math.min(size, step / (2.1*world));
  nodes = Array(64);
  nodes[a] = center;
  charts[a].rays.forEach((triple, i) => {
    const angle = tau*i/21 + tau*(a - 42)/64;
    const path = f => {
      const radius = .94*f, theta = angle + .34*f;
      return point([radius*Math.cos(theta), .23*Math.sin(angle*3 + f*tau), radius*Math.sin(theta)]);
    };
    const width = size*(i ? .4 : .8), margin = (width/2 + size*.1)*world;
    let start = center, from = size*1.15*world + margin;
    triple.forEach((w, j) => {
      const p = path((j + 1)/3), radius = size*(1.15 + j*.22);
      nodes[w] = p;
      bead('node-' + w, p, [P.cyan, P.magenta, P.violet][j], radius);
      const to = radius*world + margin;
      if (len(sub(p, start)) > from + to) {
        // Follow the outgoing and incoming tangents of this curved segment.
        const arc = [1, 2, 3].map(k => path((4*j + k)/12));
        const left = add(start, scale(unit(sub(arc[0], start)), from));
        const right = add(p, scale(unit(sub(arc[2], p)), to));
        tube('ray' + i + '-' + j, [left, ...arc, right], i ? P.violet : P.sigma, width, i ? .68 : 1);
      }
      start = p;
      from = to;
    });
  });
  return center;
}

function show(result, rows, detail, trend) {
  text('stageResult', result);
  text('trendValue', trend);
  text('detail', detail);
  $('readouts').innerHTML = rows.map(([id, label, value], i) =>
    '<div class="wide' + (i ? '' : ' key') + '"><dt>' + label + '</dt><dd id="' + id + '">' + value + '</dd></div>').join('');
}

function update(t) {
  $('dial').value = $('lam').value = t;
  if (card === NET) $('node').value = t;
  for (const button of stops.querySelectorAll('[data-compare]:not([hidden]) button')) {
    const data = button.dataset;
    const pressed = data.seed != null ? +data.seed === bit : data.slice != null ? +data.slice === slice
      : +data.tick === (card === ARC ? t % 4 : t);
    button.setAttribute('aria-pressed', pressed);
  }
  text('value', t + ' / ' + spec().end);
  handle.setAttribute('aria-valuenow', t);
  if (card === WAVE) {
    const run = waves[bit], { word, ticks } = run[t];
    const pair = tuple(unpack(word));
    show(pair + ' · ' + word + ' · τ = ' + ticks, [
      ['ticks', L('实际拍数', 'Elapsed ticks'), ticks + ' / 15'],
      ['seed', L('起点', 'Seed'), run[0].word + ' → ' + word],
      ['dark', L('暗态自指不动点', 'Frozen words fixed by κ₆'), darkRatio],
      ['throat', L('共同不动点', 'Joint fixed point'), 'κ₆(42) = R₄₂(42) = ' + kleinSelfRef6(42)],
      ['cycles', L('非零轨道', 'Nonzero orbits'), census],
    ], L('八个暗态', 'Frozen words') + '\n' + dark.join(' · ') + '\n' +
      L('十五步内的拍数', 'Ticks in fifteen updates') + '  ' + waves.map(run => run[15].ticks).join(' ↔ '),
      word.toString(2).padStart(12, '0'));
  } else if (card === ARC) {
    const [E, B] = phases[t], flux = tuple(cross3(E, B));
    const angle = (t ? '−' : '') + t*90 + '°';
    text('stageCaption', L(...spec().caption) + ' · E = ' + tuple(E) + ' · B = ' + tuple(B));
    show(angle + ' · E × B = ' + flux + ' = +Z', [
      ['angle', L('绕 +k 旋转', 'Turn about +k'), angle],
      ['electric', 'E', tuple(E)], ['magnetic', 'B', tuple(B)],
      ['dots', 'E·B / E·k / B·k', [dot3(E,B), dot3(E,K), dot3(B,K)].join(' / ')],
      ['flux', L('坡印廷方向', 'Poynting direction'), flux],
      ['energy', '‖E‖² + ‖B‖²', dot3(E,E) + dot3(B,B)],
    ], 'E ⊥ B ⊥ k\nE × B = +k', t + ' × (−90°)');
  } else if (card === CAVITY) {
    const displacement = t === 1 ? 1 : 0;
    const free = properTimeSq(t, 0, 0, t), folded = properTimeSq(t, 0, 0, displacement);
    show('Δτ² = ' + free + '  ↔  Δτ² = ' + folded, [
      ['proper', L('腔内 Δτ²', 'Cavity Δτ²'), folded],
      ['null', L('自由光 Δτ²', 'Free Δτ²'), free],
      ['ray', L('光线 (Δt, Δz)', 'Ray (Δt, Δz)'), tuple([t, t])],
      ['fold', L('腔内 (Δt, Δz)', 'Cavity (Δt, Δz)'), tuple([t, displacement])],
      ['legs', L('去程 / 回程 Δτ²', 'Out / back Δτ²'), legs.map(v => properTimeSq(...v)).join(' / ')],
      ['round', L('往返两端 Δτ²', 'Endpoint Δτ²'), properTimeSq(...roundTrip) + ' > 0'],
    ], 'Δτ² = Δt² − Δx² − Δy² − Δz²\nc = 1', 'Δz = ' + t + ' / ' + displacement);
  } else if (card === WORD) {
    const output = (core >> t) & 1, address = t & 3;
    const inputs = tuple([address & 1, address >> 1]);
    const packed = address.toString(2).padStart(2, '0');
    show(`0xAAA = ${core} · ${tuple(slice === 6 ? halves : gates)} · ${L('第 ' + t + ' 位', 'bit ' + t)} = ${output}`, [
      ['halves', '6 + 6', tuple(halves)], ['gates', '4 + 4 + 4', tuple(gates)],
      ['fixed', 'κ₁₂(2730)', kleinSelfRef12(core)],
      ['gamma', 'Γ₁₂(2730) = π_pix(2730)', tuple(gamma)],
      ['waveStep', 'Φ₀,₀' + tuple(unpack(core)), core + ' → ' + stepAutonomousWave12(core)],
      ['product', factors.join(' × '), factors.reduce((a, p) => a*p)],
      ['row', L('门表 · 输入 → 输出', 'Gate · input → output'),
        `${1 + (t >> 2)} · (a, b) = ${inputs} · a + 2b = ${address} (${packed}₂) → a = ${output}`],
    ], total + ' = 2³·2 + 2^(2²) + 2³ + 2', core.toString(2));
  } else {
    const c = charts[t], local = toLocalCenterChart(t, t);
    const triple = c.rays[0];
    show('a = ' + t + ' · Tₐ(a) = ' + local, [
      ['hub', L('唯一不动点', 'Only fixed point'), c.fixed.join(', ')],
      ['rayXor', triple.join(' ⊕ '), xor(triple)],
      ['coherent', '⊕ (w ≠ a)', c.coherent],
      ['rays', 'PG(2, F₄)', c.rays.length + ' × 3'],
      ['pairs', 'w ⊕ Rₐ(w) ⊕ Rₐ²(w) = a', pairCount + ' / 4096'],
      ['spine', L('局部脊柱', 'Local spine'), layers.filter(w => w === local).length + ' / 10'],
    ], spineWord + '\n' + layers.join(' · '), 'a = ' + t + ' → ' + local);
  }
}

function strip(t) {
  const cv = $('trend');
  if (!cv.clientWidth) return;
  const dpr = TRV.fitCanvas(cv), ctx = cv.getContext('2d');
  const width = cv.width / dpr, height = cv.height / dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '12px monospace';
  let cells, selected = t;
  if (card === WAVE) cells = waves[bit].map(({ word }) => unpack(word).slice(0, 2).reverse());
  if (card === ARC) cells = phases.map(([e,b]) => [tuple(e.slice(0,2)), tuple(b.slice(0,2))]);
  if (card === CAVITY) cells = [[0,0], [1,1], [2,0]];
  if (card === WORD) {
    cells = seq(12).map(i => [(core >> (11-i)) & 1, (core >> (11-i)) & 1]);
    selected = 11 - t;
  }
  if (card === NET) {
    cells = layers.map(w => [w, toLocalCenterChart(t, w)]);
    selected = -1;
  }
  const dx = (width - 20)/cells.length, dy = (height - 10)/2;
  cells.forEach((values, i) => {
    const x = 10 + dx*i;
    values.forEach((v,j) => {
      const gap = card === WORD && i % (j ? 4 : 6) === 0 ? 6 : 1;
      ctx.fillStyle = j ? P.magenta : P.cyan;
      ctx.globalAlpha = .15;
      ctx.fillRect(x + gap, 4 + dy*j, dx - gap - 1, dy - 2);
      ctx.globalAlpha = 1;
      ctx.fillText(v, x + dx/2, 4 + dy*(j + .5), dx - 2);
    });
    if (i === selected) {
      ctx.strokeStyle = P.sigma;
      ctx.strokeRect(x, 2, dx, height - 7);
    }
  });
}

function draw() {
  const t = tick();
  TRV.hudFit();
  sc.begin();
  const area = frame();
  const active = spec().scene(area, t);
  // Lift along the viewing ray so the collar stays centered on the selected
  // point. The dark rim separates its antialiased amber edge from cyan paths.
  const radius = TRV.still ? area.size * 2.2 : Math.min(area.size * 2.2, handle.offsetWidth / 4);
  const front = add(active, scale(sc.facing(), area.r - sc.p(active)[2]));
  const marker = add(front, scale(sc.facing(), 1.45 * radius * sc.lw / sc.unit));
  bead('rim', front, P.stage, radius * 1.55);
  sc.ring(marker, { key: 'collar', color: P.amber, r: radius });
  bead(card === NET ? 'node-' + t : 'selection', marker, P.amber, radius * .47);
  sc.end();
  const [x,y] = sc.p(active), margin = handle.offsetWidth/2 + 3;
  handle.style.left = kit.clamp(x, margin, sc.W - margin) + 'px';
  handle.style.top = kit.clamp(y, area.top + margin, area.bottom - margin) + 'px';
  strip(t);
}
const paint = kit.painter(draw, [stage, stops, $('trend'), stage.querySelector('.hud-tl'), stage.querySelector('.hud-bl')]);
const sc = kit.solid(stage, { canvas: $('cv'), onChange: paint });
let inView = true;
let rendered;
const clock = kit.clock({
  play: $('play'), label: $('tau'), step: 1,
  format: (t, max) => Math.round(t) + ' <small>/ ' + max + '</small>',
  onChange(t, c) {
    if (c.playing && !inView) return c.pause();
    const n = Math.round(t);
    if (!c.playing && t !== n) c.set(n, true);
    if (rendered !== n) {
      rendered = n;
      update(n);
      paint();
    }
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
clock.stepBy = delta => seek(tick() + delta);
function copyAriaTitles() {
  for (const b of document.querySelectorAll('.tbtn')) {
    b.title = TRV.L(b.dataset.ariaZh || b.getAttribute('aria-label') || '', b.dataset.ariaEn || b.getAttribute('aria-label') || '');
  }
}
document.addEventListener('DOMContentLoaded', copyAriaTitles);
const compact = v => '(' + v.join(',').replaceAll('-', '−') + ')';
const hex = word => word.toString(16).toUpperCase();
function numericalEvidence() {
  text('fixedWords', 'Fix(κ₆) = {' + fixedWords.join(',') + '}');
  text('jointFixed', L(`静止字中有 ${darkRatio} 个满足 κ₆ 不动条件。κ₆ 与三相旋转的共同不动点为 ${jointFixed}。`,
    `Of the static words, ${darkRatio} are fixed by κ₆. The common fixed point of κ₆ and the three-phase rotation is ${jointFixed}.`));
  const runs = waves.map(run => `${run[0].word} → ${run.at(-1).word} (${run.at(-1).ticks} / ${wavePeriod})`);
  text('returns', L('静止与首次返回', 'Stasis and first return') + ' · ' + runs.join(' · '));
  const names = L(['各向同性对角环','纯横模环','耦合手性波环'], ['Isotropic diagonal','pure transverse','coupled chiral']);
  text('orbitTypes', periods.map((p,i) => names[i] + ' ' + counts[i] + ' × ' + p).join(' · ') +
    ` · lcm(${periods[0]},${periods[1]}) = ${lcm(periods[0], periods[1])}`);
  const superscript = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  const subscript = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  text('census', census + '\n' + subtotals + ' · T' + superscript(periods.reduce(lcm)) + ' = id' + subscript(words.length));

  const invariant = f => [...new Set(phases.map(([e,b]) => f(e,b)))].join(', ');
  const dots = invariant((e,b) => [...new Set([dot3(e,b),dot3(e,K),dot3(b,K)])].join(', '));
  const energy = invariant((e,b) => dot3(e,e) + dot3(b,b));
  const flux = invariant((e,b) => compact(cross3(e,b)));
  text('fields', `E · B = E · k = B · k = ${dots} · ‖E‖² + ‖B‖² = ${energy} · E × B = k = ${flux}`);
  const remaining = vectorPeriod - wavePeriod % vectorPeriod;
  text('jointPeriod', L(`每步 (E,B) → (−B,E)。${wavePeriod} 拍后还差 ${remaining} 个四分之一转，无法保相位投影到 ${vectorPeriod} 相。乘积周期为 `,
    `Each step sends (E,B) → (−B,E). After ${wavePeriod} ticks the vectors still need ${remaining} quarter turn to reset, ruling out a phase-preserving projection onto ${vectorPeriod} phases. The product period is `) + jointPeriod + L('。','.'));
  const interval = v => compact(v) + ' ⇒ Δτ² = ' + properTimeSq(...v);
  const sq = properTimeSq(...roundTrip);
  text('legsAndReturn', L('类光去程 ', 'Null outbound leg ') + interval(legs[0]) +
    L('，类光回程 ', ', null inbound leg ') + interval(legs[1]) +
    L('。类时往返间隔 ', '. Timelike separation ') + interval(roundTrip) + ' > 0, Δτ = ' + Math.sqrt(sq));
  text('foldedCycle', interval(foldedCycle));

  text('slicings', `0x${hex(core)} = ${core} · ${compact(halves)} ⇄ ${compact(gates)}`);
  text('coreMaps', `κ₁₂(${core}) = ${kleinSelfRef12(core)} · Γ₁₂(${core}) = ${compact(gamma)} = π_pix(${core})`);
  const cycle = cycleOf(core);
  const separate = !cycle.includes(seeds[1] & 63);
  text('coreCycle', `Φ₀,₀ · ${core} = ι₃,₃,₆${compact(unpack(core))} → ${stepAutonomousWave12(core)} · ` +
    L(`周期 ${cycle.length}，与 ${seeds[1]} 的环${separate ? '不相交' : '相交'}。`,
      `Period ${cycle.length}, ${separate ? 'disjoint from' : 'sharing'} the orbit of ${seeds[1]}.`));
  const common = f => [...new Set(charts.map(f))].join(', ');
  const local = common((c,a) => toLocalCenterChart(a,a));
  const rays = common(c => c.rays.length), others = common(c => c.rays.flat().length);
  text('recenter', `T_a(w) = w ⊕ (a ⊕ ${local}) · T_a(a) = ${local}`);
  text('rayCounts', L(`每个中心有 ${rays} 条三相射线。每组三字和其余 ${others} 字的异或均为 a。${spineWord} 的 ${layers.length} 个六位壳均为 ${[...new Set(layers)]}。`,
    `Each center has ${rays} rays. Each triple and all ${others} other words XOR to a. The ${layers.length} six-bit layers of ${spineWord} all read ${[...new Set(layers)]}.`));
  text('chartCount', pairCount + ' / ' + charts.length * words.length);
}
function localize() {
  const p = spec();
  text('stageTitle', L(...p.title));
  text('stageCaption', L(...p.caption));
  text('viewHelp', L('拖动或用 A D W S 旋转，加减键缩放，R 复位。左右拖动琥珀环或用方向键逐步选择。',
    'Drag or use A D W S to orbit, plus and minus to zoom, R to reset. Drag the amber ring horizontally or use the arrow keys to step.'));
  text('dialLabel', L(...p.dial));
  text('trendTitle', L(...p.strip));
  numericalEvidence();
  $('legend').innerHTML = p.legend.map(([c, zh, en]) =>
    '<span><i class="sw ' + c + '"></i>' + L(zh,en) + '</span>').join('');
  copyAriaTitles();
  handle.title = L('左右拖动', 'Drag horizontally');
  update(tick());
  paint();
}
const initialBit = kit.chips($('source'), 'bit', value => {
  source(Number(value));
  seek(0);
});
function source(n) {
  if (bit !== n) rendered = undefined;
  bit = n;
  initialBit.set(n, true);
  if (card === WAVE) text('stageCaption', L(...spec().caption));
}
let opening = true;
const cards = kit.cards($('presets'), {
  presets, noteEl: $('presetNote'), tour: $('tour'),
  notes: Object.fromEntries(ids.map(id => [id, presets[id].note])),
  onPick(id) {
    clock.pause();
    card = id;
    source(1);
    slice = 6;
    for (const group of stops.children) group.hidden = group.dataset.compare !== spec().comparison;
    $('source').hidden = id !== WAVE;
    $('dial').hidden = id === NET;
    $('node').hidden = id !== NET;
    $('dialLabel').parentElement.htmlFor = id === NET ? 'node' : 'dial';
    $('value').setAttribute('for', id === NET ? 'node' : 'dial');
    const p = spec();
    clock.rate = p.rate;
    clock.setMax(p.end, true);
    for (const el of [$('lam'), $('dial')]) Object.assign(el, { min: 0, max: p.end, step: 1 });
    handle.setAttribute('aria-valuemax', p.end);
    const autoplay = opening && TRV.figure;
    const play = !TRV.still && (autoplay || !opening);
    clock.set(play ? 0 : p.still, true);
    rendered = tick();
    sc.view(p.view, 0);
    localize();
    if (play) {
      if (autoplay) {
        // The half-visible notification can precede our own observer on fast entry.
        kit.autoplay({
          play() { inView = true; clock.play(); },
          pause: clock.pause,
          get playing() { return clock.playing; },
        }, stage);
      } else {
        if (!inView) {
          stage.scrollIntoView({ block: 'center', behavior: 'instant' });
          inView = true;
        }
        clock.play();
      }
    }
  },
});
stops.onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if (data.seed != null) {
    source(+data.seed);
    seek(spec().end);
  } else if (data.slice != null) {
    clock.pause();
    slice = +data.slice;
    update(tick());
    paint();
  } else seek(+data.tick);
};
for (const id of ['stops', 'stageHandle', 'rew', 'step', 'resetView']) {
  $(id).addEventListener('click', e => {
    if (e.detail > 0 && e.target.closest('button')) stage.focus({ preventScroll: true });
  });
}
for (const id of ['lam','dial','node']) $(id).oninput = e => seek(Number(e.target.value));
$('rew').onclick = () => seek(0);
$('step').onclick = () => clock.stepBy(1);
$('resetView').onclick = () => sc.view(spec().view, 240);

let drag;
handle.addEventListener('pointerdown', e => {
  if (e.button !== 0 || drag) return;
  clock.pause();
  drag = { id: e.pointerId, x: e.clientX, t: tick(), span: Math.min(240, 36*spec().end) };
  handle.setPointerCapture(e.pointerId);
});
handle.addEventListener('pointermove', e => {
  if (drag?.id !== e.pointerId) return;
  seek(Math.round(drag.t + (e.clientX - drag.x)*spec().end/drag.span));
});
handle.addEventListener('lostpointercapture', () => { drag = null; });
handle.addEventListener('keydown', e => {
  const delta = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
  if (!delta && e.key !== 'Home' && e.key !== 'End') return;
  e.preventDefault();
  e.stopPropagation();
  seek(delta ? tick() + delta : e.key === 'Home' ? 0 : spec().end);
});
stage.addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  const { yaw, pitch, zoom } = sc.cam, key = e.key.toLowerCase();
  const turn = { a: [.18,0], d: [-.18,0], w: [0,.14], s: [0,-.14] }[key];
  if (turn) sc.view([yaw + turn[0], kit.clamp(pitch + turn[1], -1.5, 1.5), zoom], 120);
  else if (['+','=','-'].includes(key)) sc.view([yaw, pitch, kit.clamp(zoom * (key === '-' ? 1/1.15 : 1.15), .6, 2.6)], 120);
  else if (key === 'r') $('resetView').click();
  else return;
  e.preventDefault();
});
let down;
stage.addEventListener('pointerdown', e => {
  // A clock tick can move a different bead under a stationary pointer.
  down = card === NET && e.target !== handle && !e.target.closest('#stops')
    ? { x: e.clientX, y: e.clientY, bead: sc.nearest(e, nodes, 14), pointer: e.pointerId } : null;
});
stage.addEventListener('pointerup', e => {
  if (!down || e.pointerId !== down.pointer) return;
  const {x,y,bead} = down;
  down = null;
  if (card === NET && bead >= 0 && Math.hypot(e.clientX - x, e.clientY - y) <= 5) seek(bead);
});

const drawer = $('drawer');
const info = $('infoBtn');
info.addEventListener('click', () => clock.pause());
const theory = TRV.drawer({ drawer, open: info, close: $('closeInfo') });
// The open drawer is a modal dialog. The page behind it is inert and Tab stays inside the sheet.
const appEl = $('app');
function syncDrawerModal() {
  const wasInert = appEl.inert;
  if (!drawer.hidden) { appEl.inert = true; appEl.setAttribute('aria-hidden', 'true'); return; }
  appEl.inert = false;
  appEl.removeAttribute('aria-hidden');
  // The shell focuses #infoBtn while #app is still inert, which has no effect. Repeat it now.
  const active = document.activeElement;
  if (wasInert && (!active || active === document.body || drawer.contains(active))) info.focus();
}
new MutationObserver(syncDrawerModal).observe(drawer, { attributes: true, attributeFilter: ['hidden'] });
syncDrawerModal();
const DRAWER_FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown', e => {
  if (drawer.hidden || e.key !== 'Tab' || e.altKey || e.ctrlKey || e.metaKey) return;
  // Links in the inactive language have no client rects.
  const list = [...drawer.querySelectorAll(DRAWER_FOCUSABLE)]
    .filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
  if (!list.length) { e.preventDefault(); $('closeInfo').focus(); return; }
  const first = list[0], last = list[list.length - 1], active = document.activeElement;
  if (e.shiftKey && (active === first || !drawer.contains(active))) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && (active === last || !drawer.contains(active))) { e.preventDefault(); first.focus(); }
}, true);
drawer.addEventListener('keydown', e => {
  if (e.key.toLowerCase() === 'e') {
    e.stopPropagation();
    theory.close();
  }
});
function copyEvidence() {
  const copy = drawer.querySelector('.drawer-evidence');
  copy.replaceChildren(...Array.from($('evidence').querySelectorAll('.lean'), box => box.cloneNode(true)));
  for (const el of copy.querySelectorAll('[id]')) el.removeAttribute('id');
}
kit.keys(Object.fromEntries([...ids.map((id,i) => [String(i+1), () => cards.pick(id)]),
  ['e', () => { if (!TRV.figure) info.click(); }]]));
TRV.onLang(localize);
TRV.onLang(copyEvidence);
cards.pick(cards.initial(WAVE));
copyEvidence();
opening = false;
window.TRV_THUMB = async () => { cards.pick(WAVE); await kit.ready(); paint.now(); };
window.INDRA_LIGHT_64_DEBUG = Object.freeze({
  isStaticDarkness6, kleinSelfRef6, pack12, chiralWaveForce3, rotInner42, stepAutonomousWave12,
  stepTransverseArcWave, dot3, cross3, properTimeSq, kleinSelfRef12, toLocalCenterChart, localThreePhaseWave,
  get state() { return { card, bit, t: clock.t, playing: clock.playing }; },
  get audit() { return structuredClone({ dark, survivors, waves, cycles, phases, core, halves, gates, pixel, gamma, total, charts, layers, pairCount }); },
});
