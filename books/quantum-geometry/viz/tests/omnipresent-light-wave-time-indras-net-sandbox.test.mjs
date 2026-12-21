import { isDeepStrictEqual } from 'node:util';
import { session, stageFirstChecks, settle, openStill, overflowX, cjkLeftovers, until } from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'omnipresent-light-wave-time-indras-net-sandbox';
const ids = [
  'darkness-frustration-and-first-bit-15tick-chiral-wave',
  'minimal-arc-90deg-transverse-eb-poynting-wave',
  'null-cone-light-vs-cavity-folded-standing-wave-clock',
  'homoiconic-0xaaa-2730-wave-is-gate-self-cause',
  'indras-net-64node-everywhere-center-42-recentering',
];
const T = await session();
const { page, check } = T;
const eq = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  JSON.stringify({ actual, expected }).slice(0, 480));
const range = n => Array.from({ length: n }, (_, i) => i);
const sort = xs => [...xs].sort((a,b) => a-b);
const read = selector => page.locator(selector).textContent();
async function choose(p, i) {
  await p.evaluate(key => {
    document.querySelector('[data-preset="' + key + '"]').click();
    TRV.kit.pause();
  }, ids[i]);
  await settle(p);
}
async function slide(n) {
  await page.locator('#dial').fill(String(n));
  await settle(page);
}

await T.goto(book, id, '?lang=en');
await settle(page);
const data = await page.evaluate(() => {
  const m = INDRA_LIGHT_64_DEBUG;
  const words = Array.from({ length: 64 }, (_, i) => i);
  return {
    ...m.audit, K: m.kleinSelfRef6(42), K12: m.kleinSelfRef12(2730),
    pack: [m.pack12(0,0,42), m.pack12(0,1,42), m.pack12(8,9,106)],
    next: words.map(w => m.stepAutonomousWave12(2688 + w)),
    fields: m.audit.phases.map(([e,b]) => [m.dot3(e,b),m.dot3(e,[0,0,1]),m.dot3(b,[0,0,1]),m.cross3(e,b)]),
    intervals: [[1,0,0,1],[1,0,0,-1],[2,0,0,0],[15,0,0,0],[1,2,3,4]].map(v => m.properTimeSq(...v)),
    centers: words.map(a => words.map(w => m.toLocalCenterChart(a,w))),
    rotations: words.map(a => words.map(w => m.localThreePhaseWave(a,w))),
  };
});
eq('frozen words', data.dark, [0,3,12,15,48,51,60,63]);
eq('Klein excludes darkness and fixes 42', [data.survivors, data.K], [[],42]);
eq('12-bit packing masks all inputs', data.pack, [2688,2696,2696]);
eq('unlit word never ticks', data.waves[0], range(16).map(() => ({ word: 2688, ticks: 0 })));
const orbit = [[0,1],[1,4],[4,3],[3,1],[1,7],[7,6],[6,4],[4,4],[4,6],[6,7],[7,1],[1,3],[3,4],[4,1],[1,0],[0,1]];
eq('first bit follows the 15-tick orbit', data.waves[1], orbit.map(([p,n], ticks) => ({ word: 2688 + p + 8*n, ticks })));
const words = range(64);
// Eq. 39.20.2 encodes (y,z,x) with the x input in the least significant bit.
const S = [0,4,1,5,2,6,3,7];
eq('linear transition on all 64 pairs', data.next, words.map(w => {
  const p = w % 8, n = Math.floor(w / 8);
  return 2688 + n + 8 * (p ^ S[n]);
}));
const advance = w => data.next[w] - 2688;
check('T^15 fixes all 64 pairs', words.every(w => range(15).reduce(advance, w) === w));
eq('nonzero orbit periods', sort(data.cycles.map(c => c.length)), [3,5,5,5,15,15,15]);
eq('diagonal orbit', sort(data.cycles.find(c => c.length === 3) || []), [7,56,63]);
const transverse = [0,3,5,6];
eq('period-five cycles exhaust the nonzero transverse plane pairs',
  sort(data.cycles.filter(c => c.length === 5).flat()),
  transverse.flatMap(n => transverse.map(p => p + 8*n)).slice(1));
eq('pure transverse example closes through zero', [48,30,27,51,6].map(advance), [30,27,51,6,48]);
eq('no gaps or duplicated pairs', sort(data.cycles.flat()), range(64).slice(1));
check('every cycle closes at 42', data.cycles.every(c => c.every((w,i) => data.next[w] === 2688 + c[(i+1)%c.length])));
const x = [1,0,0], y = [0,1,0], nx = [-1,0,0], ny = [0,-1,0];
eq('quarter-turn orientations', data.phases, [[x,y],[ny,x],[nx,ny],[y,nx],[x,y]]);
eq('orthogonal frames carry positive flux', data.fields, range(5).map(() => [0,0,0,[0,0,1]]));
const product = range(60).map(i => JSON.stringify([data.waves[1][i%15].word, data.phases[i%4]]));
eq('four-phase and binary witnesses have 60 distinct joint phases', new Set(product).size, 60);
eq('Minkowski intervals', data.intervals, [0,0,4,225,-28]);
eq('dual slicing and self-reference', [data.core,data.halves,data.gates,data.K12,data.total],
  [2*3*5*7*13,[42,42],[10,10,10],2730,42]);
eq('hold gates reproduce the outer frame', [data.gamma, data.pixel], [[1,1,1],[1,1,1]]);
eq('all ten six-bit layers', data.layers, Array(10).fill(42));
const coreOrbit = data.cycles.find(c => c.includes(2730 - 2688));
eq('wave update moves the Klein fixed point', data.next[42], 2725);
check('0xAAA lies on a separate 15-cycle', coreOrbit?.length === 15 &&
  data.waves[1].every(({ word }) => !coreOrbit.includes(word - 2688)));
let triples = 0;
for (const a of words) {
  const c = data.charts[a], R = data.rotations[a], local = data.centers[a];
  const others = words.filter(w => w !== a);
  const valid = c.coherent === a && c.rays.length === 21 && isDeepStrictEqual(c.fixed,[a]) &&
    isDeepStrictEqual(sort(c.rays.flat()), others) && c.rays.every(([p,q,r]) => R[p] === q && R[q] === r && R[r] === p);
  check('center ' + a + ' has one hub and 21 disjoint rays', valid);
  for (const w of words) {
    if (local[w] === (w ^ a ^ 42) && R[w] === local[data.rotations[42][local[w]]] &&
        R[R[R[w]]] === w && (R[w] === w) === (w === a) && (w ^ R[w] ^ R[R[w]]) === a) triples++;
  }
}
eq('chart conjugacy and triple XOR', [triples,data.pairCount], [4096,4096]);

await stageFirstChecks(T, book, id, { solid: { preset: ids[0] } });
await T.goto(book, id, '?lang=en');
await settle(page);
await page.click('[data-bit="0"]');
await slide(15);
eq('dark end', [await read('#ticks'),await read('#seed')], ['0 / 15','2688 → 2688']);
await page.click('[data-bit="1"]');
await slide(15);
eq('lit return', [await read('#ticks'),await read('#seed'),await read('#cycles')],
  ['15 / 15','2696 → 2696','63 = 1×3 + 3×5 + 3×15']);
await slide(5);
await page.click('#play');
check('pause on rounded-up playback frame', await until(page, () => {
  const { t, playing } = INDRA_LIGHT_64_DEBUG.state;
  if (!playing || t >= 14 || Math.round(t) === Math.floor(t)) return false;
  TRV.kit.pause();
  return true;
}));
const displayed = Number(await page.locator('#stageHandle').getAttribute('aria-valuenow'));
await page.click('#step');
eq('step advances the displayed frame', await page.evaluate(() => [
  INDRA_LIGHT_64_DEBUG.state.t,
  Number(document.getElementById('stageHandle').getAttribute('aria-valuenow')),
  INDRA_LIGHT_64_DEBUG.state.playing,
]), [displayed + 1, displayed + 1, false]);
await choose(page,1);
check('product period in the vector preset', (await read('#presetNote')).includes('lcm(15, 4) = 60'));
for (const t of range(5)) {
  await slide(t);
  eq('transverse HUD ' + t, [await read('#dots'),await read('#flux'),await read('#electric')],
    ['0 / 0 / 0','(0, 0, 1)','(' + [x,ny,nx,y,x][t].join(', ') + ')']);
}
await choose(page,2);
await slide(1);
eq('outbound leg is null', await read('#proper'), '0');
await slide(2);
eq('two null legs and timelike return', [await read('#null'),await read('#legs'),await read('#proper')], ['0','0 / 0','4']);
check('cavity model in the preset', (await read('#presetNote')).includes('MODEL') &&
  (await read('#presetNote')).includes('Δτ = 15'));
await choose(page,3);
await slide(11);
eq('Klein, gate, and wave readouts', [await read('#fixed'),await read('#gamma'),await read('#waveStep')],
  ['2730','(1, 1, 1)','2730 → 2725']);
eq('high bit is the last table entry', [await read('#halves'),await read('#gates'),await read('#row'),await read('#product')],
  ['(42, 42)','(10, 10, 10)','3 · 11 → 1','2730']);
await choose(page,4);
async function pickAll(p) {
  const picked = [];
  for (const a of words) {
    const mark = await p.evaluate(a => TRV.solids[0].marks().find(m => m.key === 'node-' + a && !m.hidden), a);
    if (!mark) break;
    await p.mouse.click(mark.x, mark.y);
    await settle(p);
    const ok = await p.evaluate(a => ['hub','coherent','rayXor','dial'].every(id => {
      const el = document.getElementById(id);
      return (el.value ?? el.textContent) === String(a);
    }) && document.getElementById('spine').textContent === '10 / 10', a);
    if (ok) picked.push(a);
  }
  return picked;
}
eq('pointer re-centers every node', await pickAll(page), words);

const handle = page.locator('#stageHandle');
const value = async () => Number(await handle.getAttribute('aria-valuenow'));
for (const [i, end] of [15,4,2,11,63].entries()) {
  await choose(page,i);
  const steps = [];
  for (const key of ['End','ArrowLeft','ArrowRight','Home','ArrowUp','ArrowDown']) {
    await handle.press(key);
    steps.push(await value());
  }
  eq('handle keys ' + i, steps, [end,end-1,end,0,1,0]);
  await settle(page);
  const box = await handle.boundingBox();
  const [cx,cy] = [box.x + box.width/2, box.y + box.height/2];
  await page.mouse.move(cx,cy);
  await page.mouse.down();
  const forward = [[8,6],[16,16],[24,26],[32,32],[48,46],[64,66]];
  const drag = [];
  for (const [dx,dy] of [...forward,...forward.toReversed(),[0,0]]) {
    await page.mouse.move(cx+dx,cy+dy);
    drag.push(await value());
  }
  await page.mouse.up();
  const up = drag.slice(0,forward.length);
  check('monotone diagonal drag ' + i, up.at(-1) > 0 && isDeepStrictEqual(up,sort(up)) &&
    isDeepStrictEqual(drag.slice(forward.length),[...up.toReversed(),0]), JSON.stringify(drag));
}
const camera = () => page.evaluate(() => ({ ...TRV.solids[0].cam }));
const home = await camera();
for (const key of ['a','d','w','s','+','-']) {
  await page.locator('#stage').press(key);
  await settle(page);
  const cam = await camera();
  const diff = ['a','d'].includes(key) ? cam.yaw-home.yaw : ['w','s'].includes(key) ? cam.pitch-home.pitch : cam.zoom-home.zoom;
  check('camera ' + key, 'aw+'.includes(key) ? diff > 0 : diff < 0);
  await page.locator('#stage').press('r');
  await settle(page);
  eq('reset after ' + key, await camera(), home);
}

// Include the composited HTML, slider, and antialiased canvas edges in the palette check.
async function checkPalette(p, name) {
  const png = await p.screenshot({ fullPage: true, animations: 'disabled' });
  const result = await p.evaluate(async src => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const { width, height } = img;
    const ctx = new OffscreenCanvas(width, height).getContext('2d');
    ctx.drawImage(img, 0, 0);
    const rgba = ctx.getImageData(0, 0, width, height).data;
    let count = 0, first;
    for (let i = 0; i < rgba.length; i += 4) {
      if (rgba[i+1] > Math.max(rgba[i], rgba[i+2])) {
        first ??= [i/4 % width, Math.floor(i/4/width), ...rgba.slice(i,i+3)];
        count++;
      }
    }
    return { count, first };
  }, 'data:image/png;base64,' + png.toString('base64'));
  check(name + ' has zero green pixels', result.count === 0, JSON.stringify(result));
}
async function layout(p) {
  return p.evaluate(() => {
    const rect = s => document.querySelector(s).getBoundingClientRect();
    const stage = rect('#stage'), upper = rect('.hud-tl'), lower = rect('.hud-bl'), h = rect('#stageHandle');
    const cv = document.querySelector('#stage canvas.solid-gl') || document.querySelector('#cv');
    const tmp = document.createElement('canvas'), g = tmp.getContext('2d');
    const w = tmp.width = cv.clientWidth, hgt = tmp.height = cv.clientHeight;
    TRV.kit.flush();
    g.drawImage(cv,0,0,w,hgt);
    const rgba = g.getImageData(0,0,w,hgt).data;
    let left = w, right = 0, top = hgt, bottom = 0, green = 0;
    for (let n = 0; n < rgba.length; n += 4) {
      if (rgba[n+3] < 48) continue;
      const x = n/4 % w, y = Math.floor(n/4/w);
      left = Math.min(x,left); right = Math.max(x,right);
      top = Math.min(y,top); bottom = Math.max(y,bottom);
      if (rgba[n+1] > Math.max(rgba[n],rgba[n+2])) green++;
    }
    return {
      extent: Math.max(right-left+1,bottom-top+1)/Math.min(w,hgt), green,
      bands: [upper.bottom-stage.top, lower.top-stage.top],
      fits: upper.bottom < h.top && h.bottom < lower.top && h.left >= stage.left && h.right <= stage.right &&
        upper.left >= stage.left && lower.right <= stage.right && rect('.strip').top >= stage.bottom,
    };
  });
}
const stills = [['ticks','5 / 15'],['angle','90°'],['proper','4'],['halves','(42, 42)'],['hub','42']];
for (const [i,key] of ids.entries()) {
  const still = await openStill(T, book, id, key, 'en');
  eq('declared still ' + i, await still.locator('#'+stills[i][0]).textContent(), stills[i][1]);
  await still.context().close();
}
for (const lang of ['zh','en']) {
  const p = await T.open(book,id,'?lang=' + lang);
  await settle(p);
  const label = lang === 'en' ? 'Light and waves in 3D' : '光与波的三维实验';
  eq(lang + ' accessible stage', await p.getByRole('region',{name:label,exact:true}).count(),1);
  const ax = await p.context().newCDPSession(p);
  const { nodes: axNodes } = await ax.send('Accessibility.getFullAXTree');
  await ax.detach();
  const description = axNodes.find(n => n.role?.value === 'region' && n.name?.value === label)?.description?.value || '';
  const help = lang === 'en'
    ? 'Drag or use A D W S to orbit, plus and minus to zoom, R to reset. Drag the amber ring horizontally or use the arrow keys to step.'
    : '拖动或用 A D W S 旋转，加减键缩放，R 复位。左右拖动琥珀环或用方向键逐步选择。';
  check(lang + ' accessible stage description', description.includes(help) &&
    (lang === 'en' ? !/[　-〿㐀-鿿＀-￯]/.test(description) : !description.includes('Drag or use')), description);
  if (lang === 'en') {
    eq('English control titles', await p.locator('.tbtn[title]').evaluateAll(els => els.map(el => el.title)), [
      'Previous experiment', 'Next experiment', 'Rewind', 'Play or pause', 'Step forward', 'Reset view',
    ]);
    eq('English handle title', await p.locator('#stageHandle').getAttribute('title'), 'Drag horizontally');
  }
  eq(lang + ' camera shortcuts and containment', await p.locator('#stage').evaluate(el =>
    [el.getAttribute('aria-keyshortcuts'),getComputedStyle(el).containerType]), ['a d w s + - r','size']);
  eq(lang + ' index', await p.locator('.crumb[href="../"]').innerText(), lang === 'en' ? '◂ Visualizations' : '◂ 可视化索引');
  await p.click('#infoBtn');
  eq('only four evidence tiers',await p.locator('#drawer .lean').evaluateAll(els => els.map(el => el.className)),
    ['lean num','lean model','lean argued','lean open']);
  eq('zero Lean references',await p.locator('[data-lean-gid],.lean:not(.num,.model,.argued,.open)').count(),0);
  const num = await p.locator('#drawer .lean.num').innerText();
  check(lang + ' numerical witnesses in drawer', ['63 = 1×3 + 3×5 + 3×15','3 + 15 + 45 = 63','T¹⁵ = id₆₄',
    'lcm(15, 4) = 60','(1,0,0,1)','(1,0,0,−1)','(2,0,0,0)','Δτ² = 4 > 0','κ₁₂(2730) = 2730',
    'Γ₁₂(2730) = (1,1,1) = π_pix(2730)','(2,5,42) → 2725'].every(v => num.includes(v)), num);
  const model = await p.locator('#drawer .lean.model').innerText();
  check(lang + ' 15-tick cavity embedding in MODEL', model.includes('(15,0,0,0)') && model.includes('Δτ = 15'));
  await checkPalette(p, lang + ' drawer');
  if (lang === 'en') {
    eq('English drawer',await cjkLeftovers(p),[]);
    const cited = await p.locator('.lean.argued').innerText();
    check('historical context', ['Maxwell','1865','Poynting','1884','Einstein','1905','Minkowski','1908','Penrose','2010',
      'Spinoza','Ethica','1677','Avataṃsaka','Fazang','Huayan','699 CE'].every(s => cited.includes(s)));
  }
  await p.keyboard.press('Escape');
  for (const [width,height] of [[1440,900],[390,844],[360,640],[334,500]]) {
    await p.setViewportSize({width,height});
    for (const i of range(5)) {
      await choose(p,i);
      const before = await layout(p);
      if (width === 1440 || width === 334) await checkPalette(p, lang + ' ' + width + ' card ' + i);
      await p.locator('#stageHandle').press('End');
      await settle(p);
      const after = await layout(p);
      const name = lang + ' ' + width + ' card ' + i;
      check(name + ' framing', [before,after].every(v => v.fits && v.extent >= .54 && !v.green) &&
        isDeepStrictEqual(before.bands,after.bands), JSON.stringify({before,after}));
      eq(name + ' overflow',await overflowX(p),0);
      if (lang === 'en') eq(name + ' English',await cjkLeftovers(p),[]);
    }
    if (width === 334 && lang === 'en') eq('narrow stage picks all centers',await pickAll(p),words);
  }
  await p.context().close();
}

const embed = await T.open(book,id,'?lang=en&embed=1&preset=' + ids[0],{viewport:{width:360,height:500}});
await settle(embed);
await embed.evaluate(() => {
  document.getElementById('stage').style.transform = 'translateY(200vh)';
  document.getElementById('rew').click();
});
check('embed parked offscreen',await until(embed,() => TRV.solids[0].parked(),null,30000));
const count = await embed.evaluate(() => {
  document.getElementById('play').click();
  return TRV.solids[0].contexts;
});
check('offscreen playback advances',await until(embed,() => INDRA_LIGHT_64_DEBUG.state.t >= 1,null,30000));
eq('no offscreen context recreation',await embed.evaluate(() => {
  TRV.kit.pause();
  TRV.kit.flush();
  return [TRV.solids[0].contexts,TRV.solids[0].parked()];
}),[count,true]);
check('offscreen playback updates readouts', await embed.evaluate(() => {
  const tick = Math.round(INDRA_LIGHT_64_DEBUG.state.t);
  return tick > 0 && document.getElementById('ticks').textContent === tick + ' / 15';
}));
await embed.evaluate(() => { document.getElementById('stage').style.transform = ''; });
check('reentry creates a fresh frame',await until(embed,() => TRV.solids[0].contexts > 1 && !TRV.solids[0].parked(),null,30000));
await settle(embed);
check('current tick on reentry',await embed.evaluate(() => {
  const sc = TRV.solids[0], tick = Math.round(INDRA_LIGHT_64_DEBUG.state.t);
  return tick > 0 && document.getElementById('ticks').textContent === tick + ' / 15' &&
    sc.marks().some(m => m.key === 'selection');
}));
await embed.context().close();

const narrow = await T.open(book,id,'?lang=en',{viewport:{width:334,height:500}});
await settle(narrow);
await narrow.evaluate(() => {
  const sc = TRV.solids[0];
  window.hiddenCalls = [];
  for (const method of ['refresh','begin']) {
    const original = sc[method];
    sc[method] = (...args) => {
      if (sc.el.getBoundingClientRect().bottom <= 0) hiddenCalls.push(method);
      return original(...args);
    };
  }
});
for (const i of [3,4]) {
  const button = narrow.locator('#presets [data-preset]').nth(i);
  await button.evaluate(b => b.scrollIntoView({block:'center'}));
  check('stage above viewport before click ' + i, await narrow.locator('#stage').evaluate(el =>
    el.getBoundingClientRect().bottom <= 0));
  await button.click();
  await settle(narrow);
  eq('standalone offscreen pick ' + i, await narrow.evaluate(() => [
    document.getElementById('stage').getBoundingClientRect().bottom <= 0,
    INDRA_LIGHT_64_DEBUG.state.card, document.activeElement.id, hiddenCalls,
  ]), [true,ids[i],'stage',[]]);
}
await narrow.locator('#stage').scrollIntoViewIfNeeded();
check('standalone draws latest queued preset on return', await until(narrow, () =>
  TRV.solids[0].marks().some(m => m.key === 'node-42')));
await narrow.context().close();

const fullEmbed = await T.open(book,id,'?embed=1&lang=en',{viewport:{width:334,height:500}});
await settle(fullEmbed);
const lastPreset = fullEmbed.locator('#presets [data-preset]').last();
await lastPreset.scrollIntoViewIfNeeded();
check('full embed stage is offscreen and parked', await until(fullEmbed, () =>
  document.getElementById('stage').getBoundingClientRect().bottom < 0 && TRV.solids[0].parked()));
const beforePick = await fullEmbed.evaluate(() => TRV.solids[0].contexts);
await lastPreset.click();
await settle(fullEmbed);
eq('offscreen preset click selects the card without creating a context', await fullEmbed.evaluate(() => [
  TRV.solids[0].contexts,
  TRV.solids[0].parked(),
  document.getElementById('stage').getBoundingClientRect().bottom < 0,
  document.querySelector('#presets [aria-pressed="true"]')?.dataset.preset,
  INDRA_LIGHT_64_DEBUG.state.card,
  document.getElementById('hub')?.textContent,
]), [beforePick,true,true,ids[4],ids[4],'42']);
eq('offscreen pointer selection restores stage focus', await fullEmbed.evaluate(() => document.activeElement?.id), 'stage');
await fullEmbed.keyboard.press('Space');
check('focused offscreen stage toggles playback', await fullEmbed.evaluate(count =>
  INDRA_LIGHT_64_DEBUG.state.playing && TRV.solids[0].contexts === count, beforePick));
await fullEmbed.keyboard.press('Space');
check('focused offscreen stage toggles playback back', await fullEmbed.evaluate(count =>
  !INDRA_LIGHT_64_DEBUG.state.playing && TRV.solids[0].contexts === count, beforePick));
await fullEmbed.locator('#stage').scrollIntoViewIfNeeded();
check('full embed reentry restores the selected scene', await until(fullEmbed, count =>
  TRV.solids[0].contexts > count && !TRV.solids[0].parked(), beforePick));
await settle(fullEmbed);
check('selected card and hub are drawn on reentry', await fullEmbed.evaluate(() =>
  document.querySelector('#presets [aria-pressed="true"]')?.dataset.preset === INDRA_LIGHT_64_DEBUG.state.card &&
  document.getElementById('hub').textContent === '42' &&
  TRV.solids[0].marks().some(m => m.key === 'node-42')));
await fullEmbed.context().close();
check('no browser errors', !T.errors.length, T.errors.join('\n'));
await T.finish();
