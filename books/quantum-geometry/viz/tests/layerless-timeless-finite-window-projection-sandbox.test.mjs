import { isDeepStrictEqual } from 'node:util';
import { session, stageFirstChecks, settle, openStill, overflowX, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const book = 'quantum-geometry';
const id = 'layerless-timeless-finite-window-projection-sandbox';
const ids = [
  'inductive-floor-vs-coinductive-klein-ouroboros',
  'finite-bitwidth-caliper-and-residual-floor',
  'page-wootters-timeless-crystal-vs-window-time',
  'fixed-24bit-layer-depth-vs-time-horizon-balance',
  'scale-gauge-shift-and-custom-seed-orbit-inspector',
];
const T = await session();
const { check } = T;
const eq = (name, value, expected) => check(name, isDeepStrictEqual(value, expected), JSON.stringify({ value, expected }));
const state = page => page.evaluate(() => window.FINITE_WINDOW_24_DEBUG.state);
const seq = n => Array.from({ length: n }, (_, i) => i);

// In base four, swapping and complementing a pair exchanges only 0 and 3.
const flip = w => parseInt(w.toString(4).padStart(3, '0').replace(/[03]/g, d => d === '0' ? '3' : '0'), 4);
const pack = row => row.reduceRight((w, x) => w * 64 + x, 0);
const seed = [0, 1, 2, 43];
const phases = [0, 1, 2, 43, 63, 61, 62, 40];
const trajectory = [1, 2, 43, 63, 61, 62, 40, 0];
const reference = row => {
  const cycle = row.concat(row.map(flip));
  const rows = seq(8).map(i => seq(4).map(k => cycle[(i + k) % 8]));
  return rows.slice(0, new Set(rows.map(pack)).size);
};
async function numbers(page) {
  const seeds = [seed, [42, 42, 42, 42], [21, 42, 21, 42], [21, 22, 25, 26], [0, 0, 1, 2],
    ...seq(64).flatMap(v => seq(4).map(k => seq(4).map(j => j === k ? v : 0)))];
  const data = await page.evaluate(seeds => {
    const api = window.FINITE_WINDOW_24_DEBUG;
    const flips = Array.from({ length: 64 }, (_, w) => api.kleinFlip6(w));
    return {
      ...api.audit, flips, twice: flips.map(api.kleinFlip6),
      packed: api.packShells24(64, 65, 66, 107),
      paths: seeds.map(row => {
        const w = api.packShells24(...row);
        let x = w;
        for (let i = 0; i < 8; i++) x = api.shiftScaleGauge24(x);
        const a = api.auditOrbit(w);
        return [w, x, a.rows, a.equalMarginals, a.sameSet];
      }),
      truncations: [6, 12, 18, 24].map(api.truncationProfile24),
      allocations: [1, 2, 4, 8].map(api.allocateObserverRegister24)
    };
  }, seeds);
  eq('pair complement in all 64 states', data.flips, seq(64).map(flip));
  eq('Klein involution', data.twice, seq(64));
  eq('fixed transitions', data.fixed, [21, 22, 25, 26, 37, 38, 41, 42]);
  eq('little-endian seed, masked pack and spine', [data.seed, data.packed, data.spine24], [0xAC2040, 0xAC2040, 11184810]);
  const bad = seeds.findIndex((s, i) => !isDeepStrictEqual(data.paths[i], [pack(s), pack(s), reference(s), true, true]));
  check('eight shifts close and every shell agrees with cyclic base-four windows', bad === -1, JSON.stringify(seeds[bad]));
  const a = data.timelessClosedEnsemble;
  eq('closed ensemble', a.rows, reference(seed));
  eq('packed XOR retains shell offsets', a.packedXor, reference(seed).map(pack).reduce((a, b) => a ^ b));
  eq('global stationary counts', [a.period, a.sameSet, a.delta, a.xor, a.ones, a.perShell], [8, true, 0, 0, 96, [24, 24, 24, 24]]);
  eq('identical multisets', a.marginals, seq(4).map(() => [0, 1, 2, 40, 43, 61, 62, 63]));
  eq('clock phases and conditional trajectory', [data.clockPhases8, data.emergentTrajectory8], [phases, trajectory]);
  eq('eight changed targets', data.emergentTrajectory8.filter((v, i) => v !== phases[i]).length, 8);
  eq('window truncation', data.truncations.map(p => [p.W, p.countedLayersK, p.residualBits]),
    [[6, 1, 18], [12, 2, 12], [18, 3, 6], [24, 4, 0]]);
  eq('fixed budget', data.allocations.map(p => [p.K, p.H, p.bits]), [[1, 8, 24], [2, 4, 24], [4, 2, 24], [8, 1, 24]]);
}

async function pause(page) {
  await page.locator('#play').evaluate(b => { if (b.getAttribute('aria-pressed') === 'true') b.click(); });
  await settle(page);
}
async function choose(page, i) {
  await page.locator('[data-preset="' + ids[i] + '"]').evaluate(el => el.click());
  await pause(page);
}
async function adjust(page, value) {
  await page.locator('#dial').fill(String(value));
  await settle(page);
  return state(page);
}

async function exercise(page) {
  eq('ordered presets', await page.locator('[data-preset]').evaluateAll(bs => bs.map(b => b.dataset.preset)), ids);
  eq('only four evidence classes', await page.locator('#drawer .lean').evaluateAll(bs => bs.map(b => b.className)),
    ['lean num', 'lean model', 'lean argued', 'lean open']);
  const crumb = page.locator('header a[href="../"]');
  check('standalone index labels', await crumb.innerText() === '◂ Visualizations' &&
    await crumb.locator('.zh').textContent() === '◂ 可视化索引');
  check('only non-theorem evidence', await page.locator('[data-lean-gid], .lean:not(.num,.model,.argued,.open), .okmark, .c-ok, .sw.ok, .ro .ok').count() === 0);
  await page.click('#infoBtn');
  const evidence = await page.locator('#drawer .argued').innerText();
  check('original literature', ['Aczel', 'Rutten', 'DeWitt', 'Page & Wootters', 'Giovannetti', 'Rovelli', 'Wilson'].every(s => evidence.includes(s)));
  await page.keyboard.press('Escape');
  const handle = page.locator('#stageHandle');
  for (const i of seq(5)) {
    await choose(page, i);
    const press = async key => {
      await handle.press(key);
      await settle(page);
      return (await state(page)).index;
    };
    const max = [7, 3, 7, 3, 8][i];
    eq('Home, arrows and End ' + i, await (async () => {
      const values = [];
      for (const key of ['Home', 'ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'End']) values.push(await press(key));
      return values;
    })(), [0, 1, 2, 1, 0, max]);
    await press('Home');
    const box = await handle.boundingBox();
    const x = box.x + box.width / 2, y = box.y + box.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    const samples = [];
    for (const [dx, dy] of [[12, 4], [32, 31], [36, 36], [40, 42], [70, 68], [82, 84]]) {
      await page.mouse.move(x + dx, y + dy);
      samples.push((await state(page)).index);
    }
    check('monotone diagonal drag ' + i, samples.every((v, j) => !j || v >= samples[j - 1]) &&
      samples.at(-1) > samples[0], JSON.stringify(samples));
    await page.mouse.up();
    await settle(page);
    const moved = await state(page);
    check('pointer advances both sliders ' + i, moved.index > 0 && Number(await page.inputValue('#dial')) === moved.index &&
      Number(await page.inputValue('#lam')) === moved.index);
    eq('handle drag leaves camera alone ' + i, await page.evaluate(() => TRV.solids[0].cam.yaw), -.31);
    await page.locator('#stage').press('d');
    await settle(page);
    check('keyboard rotates ' + i, await page.evaluate(() => TRV.solids[0].cam.yaw > -.31));
    await page.locator('#stage').press('r');
    await settle(page);
    if (i === 0) {
      eq('tower reads the last rotation', (await adjust(page, 7)).row, reference(seed)[7]);
      check('floor remains labeled', (await page.locator('#stage').innerText()).includes('Floor 0'));
    } else if (i === 1) {
      for (const j of seq(4)) {
        const p = (await adjust(page, j)).profile;
        eq('caliper ' + j, [p.countedLayersK, p.residualBits], [j + 1, [18, 12, 6, 0][j]]);
        check('residual visible ' + j, (await page.innerText('#stageResult')).includes('Left ' + p.residualBits + ' bit'));
      }
    } else if (i === 2) {
      for (const j of seq(8)) {
        const s = await adjust(page, j);
        eq('stationary orbit and beat ' + j, [s.orbit.rows, s.targets], [reference(seed), [trajectory[j]]]);
        check('clock pair ' + j, (await page.innerText('#stageResult')).includes(phases[j] + ' → ' + trajectory[j]));
      }
    } else if (i === 3) {
      for (const j of seq(4)) {
        const { K, H } = (await adjust(page, j)).allocation;
        eq('register ' + j, [K, H, 3 * K * H], [2 ** j, 2 ** (3 - j), 24]);
        eq('budget readout ' + j, await page.innerText('#stageResult'), '3 × ' + K + ' × ' + H + ' = 24 bit');
      }
    }
  }
  for (const n of [1, 2, 4, 8]) {
    await page.click('[data-period="' + n + '"]');
    await settle(page);
    const s = await state(page);
    eq('period ' + n, s.orbit.period, n);
    if (n === 1) eq('stationary spine has one unchanged pair', [s.orbit.words, s.targets], [[0xAAAAAA], [42]]);
    eq('seed orbit ' + n, s.orbit.rows, reference(s.row));
    await page.click('#shift');
    await settle(page);
    eq('shift ' + n, (await state(page)).row, s.orbit.rows[1 % n]);
  }
  for (const [k, v] of [0, 1, 0, 2].entries()) {
    await page.selectOption('#s' + k, String(v));
    await settle(page);
  }
  eq('repeated clock preserves both targets', (await state(page)).targets, [1, 2]);
  await page.locator('#lam').fill('8');
  await settle(page);
  eq('eight steps close the custom orbit', (await state(page)).row, [0, 1, 0, 2]);
  await page.click('#rew');
  await settle(page);
  await page.click('#step');
  await settle(page);
  eq('transport', (await state(page)).index, 1);
}

async function layout(page, label) {
  const result = await page.evaluate(() => {
    TRV.kit.flush();
    const rect = node => node.getBoundingClientRect();
    const find = s => document.querySelector(s);
    const cv = find('#stage canvas.solid-gl') || find('#cv');
    const stage = rect(cv);
    const top = rect(find('.hud-tl')).bottom;
    const bottom = rect(find('.hud-bl')).top;
    const el = find('#stageHandle'), h = rect(el);
    const overlays = [h, ...[...document.querySelectorAll('#stage .tag:not([hidden])')].map(rect)];
    const clear = overlays.every((r, i) => r.top >= top && r.bottom <= bottom && r.left >= stage.left &&
      r.right <= stage.right && overlays.slice(0, i).every(s =>
        r.right <= s.left || r.left >= s.right || r.bottom <= s.top || r.top >= s.bottom));
    const tmp = document.createElement('canvas');
    tmp.width = 200;
    tmp.height = 200;
    const ctx = tmp.getContext('2d');
    ctx.drawImage(cv, 0, 0, 200, 200);
    const px = ctx.getImageData(0, 0, 200, 200).data;
    let left = 200, right = -1, low = 200, high = -1;
    for (let i = 0; i < px.length; i += 4) {
      if (px[i + 3] < 40 || Math.max(px[i], px[i + 1], px[i + 2]) < 55) continue;
      const x = (i / 4) % 200, y = Math.floor(i / 800);
      left = Math.min(left, x);
      right = Math.max(right, x);
      low = Math.min(low, y);
      high = Math.max(high, y);
    }
    const extent = Math.max(right - left + 1, high - low + 1) / 200;
    const [x, y] = TRV.solids[0].p(window.FINITE_WINDOW_24_DEBUG.state.anchor);
    const distance = Math.hypot(x - (h.left + h.width / 2 - stage.left), y - (h.top + h.height / 2 - stage.top));
    return { clear, extent, distance, height: stage.height, width: stage.width };
  });
  check(label + ' HUD clear and handle projected', result.clear && result.distance < 2, JSON.stringify(result));
  check(label + ' extent ' + result.extent, result.extent >= .54, JSON.stringify(result));
  eq(label + ' horizontal overflow', await overflowX(page), 0);
  eq(label + ' English', await cjkLeftovers(page), []);
}

// A full lab can scroll past the stage to the deck. A figure hides that deck.
const lab = await T.open(book, id, '?lang=en&embed=1', { viewport: { width: 334, height: 500 } });
await settle(lab);
const preset = lab.locator('#presets [data-preset]').last();
const stageVisibility = visible => lab.evaluate(visible => new Promise(resolve => {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting !== visible) return;
    observer.disconnect();
    resolve();
  });
  observer.observe(document.querySelector('#stage'));
}), visible);
await preset.evaluate(button => button.scrollIntoView({ block: 'center' }));
await stageVisibility(false);
const before = await lab.evaluate(() => {
  const sc = TRV.solids[0];
  const begin = sc.begin;
  window.framesDrawn = 0;
  sc.begin = () => { window.framesDrawn++; begin(); };
  return sc.contexts;
});
check('334×500 full embed parked before click', before > 0 && await lab.evaluate(() =>
  TRV.solids[0].parked() && document.querySelector('#stage').getBoundingClientRect().bottom <= 0));
await preset.click();
await settle(lab);
await lab.locator('#step').evaluate(button => button.click());
await settle(lab);
const after = await lab.evaluate(() => ({
  bottom: document.querySelector('#stage').getBoundingClientRect().bottom,
  parked: TRV.solids[0].parked(), contexts: TRV.solids[0].contexts, frames: window.framesDrawn,
}));
check('334×500 offscreen preset click and clock step leave WebGL parked',
  await preset.getAttribute('aria-pressed') === 'true' && after.bottom <= 0 &&
  after.parked && after.contexts === before && after.frames === 0, JSON.stringify({ before, after }));
await lab.locator('#stage').evaluate(el => el.scrollIntoView());
await stageVisibility(true);
await settle(lab);
check('scroll back repaints the selected preset', await lab.evaluate(() =>
  window.framesDrawn > 0 && !TRV.solids[0].parked() && TRV.solids[0].faces > 0));
await lab.context().close();
if (T.results.some(r => !r.ok)) await T.finish();

try {
  const page = await T.goto(book, id, '?lang=en');
  await settle(page);
  await numbers(page);
  if (T.results.some(r => !r.ok)) await T.finish();
  await stageFirstChecks(T, book, id, { solid: { preset: ids[0] } });
  await T.goto(book, id, '?lang=en');
  await settle(page);
  await exercise(page);
  for (const [width, height] of [[1440, 900], [390, 844], [360, 740], [334, 500]]) {
    const p = width === 334 ? await T.open(book, id, '?lang=en&embed=1&preset=' + ids[0], { viewport: { width, height } }) : page;
    await p.setViewportSize({ width, height });
    for (const i of seq(5)) {
      await choose(p, i);
      await p.locator('#lam').evaluate((el, v) => {
        el.value = String(v);
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }, [3, 1, 3, 1, 2][i]);
      await settle(p);
      await layout(p, width + 'px card ' + (i + 1));
    }
    if (p !== page) await p.context().close();
  }
  for (const i of seq(5)) {
    const still = await openStill(T, book, id, ids[i], 'en');
    const s = await state(still);
    eq('static frame ' + i, [s.card, s.index, s.playing], [ids[i], [3, 1, 3, 1, 2][i], false]);
    await still.context().close();
  }
  check('no browser errors', !T.errors.length, T.errors.join('\n'));
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
}
await T.finish();
