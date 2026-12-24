import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { session, stageFirstChecks, settle, openStill, overflowX, cjkLeftovers, playsAfter } from '../../../../tools/node/viz-testkit.mjs';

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
  const seeds = [seed, [42, 42, 42, 42], [21, 42, 21, 42], [21, 22, 25, 26], [0, 1, 0, 2], [0, 0, 1, 2],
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
        return [w, x, a.rows, a.equalMarginals, a.sameSet, a.loopDrift, a.shiftDrift, a.packedXor];
      }),
      truncations: [6, 12, 18, 24].map(api.truncationProfile24),
      allocations: [1, 2, 4, 8].map(api.allocateObserverRegister24)
    };
  }, seeds);
  eq('pair complement in all 64 states', data.flips, seq(64).map(flip));
  eq('Klein involution', data.twice, seq(64));
  eq('fixed transitions', data.fixed, [21, 22, 25, 26, 37, 38, 41, 42]);
  eq('little-endian seed, masked pack and spine', [data.seed, data.packed, data.spine24], [0xAC2040, 0xAC2040, 11184810]);
  const bad = seeds.findIndex((s, i) => {
    const orbit = reference(s);
    return !isDeepStrictEqual(data.paths[i], [pack(s), pack(s), orbit, true, true, 0, 0, orbit.map(pack).reduce((a, b) => a ^ b)]);
  });
  check('eight shifts close and every shell agrees with cyclic base-four windows', bad === -1, JSON.stringify(seeds[bad]));
  const a = data.timelessClosedEnsemble;
  eq('closed ensemble', a.rows, reference(seed));
  eq('benchmark marginal XOR', [a.shellXors, a.packedXor], [[60, 60, 60, 60], 0xF3CF3C]);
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

async function language(page, lang, label) {
  const bad = await page.evaluate(lang => {
    const cjk = /[\p{Script=Han}　-〿＀-￯]/u;
    const errors = [];
    if (document.documentElement.dataset.lang !== lang) errors.push('language');
    if (lang === 'en' && cjk.test(document.title + document.body.innerText)) errors.push('visible text');
    for (const el of document.querySelectorAll('button, input, select')) {
      if (!el.title || !el.getAttribute('aria-label')) errors.push(el.id || el.textContent);
    }
    for (const el of document.querySelectorAll('[title], [aria-label]')) {
      for (const key of ['title', 'aria-label']) {
        const v = el.getAttribute(key);
        if (v !== null && (!v || cjk.test(v) !== (lang === 'zh'))) errors.push([el.id, key, v]);
      }
    }
    for (const id of ['back', 'play', 'step', 'reset']) {
      const el = document.getElementById(id);
      if (!el?.title || el.title !== el.getAttribute('aria-label')) errors.push(id);
    }
    return errors;
  }, lang);
  eq(label + ' ' + lang + ' visible text, labels and tooltips', bad, []);
}

async function auditReadouts(page, packed) {
  const values = await page.locator('#readouts > div').evaluateAll(items =>
    Object.fromEntries(items.map(el => [el.querySelector('dt').innerText, el.querySelector('dd').innerText])));
  eq('displayed drift and packed marginal ' + packed,
    [values['Loop transition XOR drift'], values['Shift ensemble XOR drift'], values['Shell marginal XOR']],
    ['0x000000', '0x000000', packed]);
}

async function caliper(page) {
  const prefixes = [[0], [0, 1], [0, 1, 2], [0, 1, 2, 43]];
  for (const m of seq(8)) {
    if (m) await page.selectOption('#phase', String(m));
    const row = reference(seed)[m];
    for (const j of seq(4)) {
      const s = await adjust(page, j);
      const visible = m ? row.slice(0, j + 1) : prefixes[j];
      const remaining = [18, 12, 6, 0][j], states = [262144, 4096, 64, 1][j];
      eq('caliper m=' + m + ' width ' + (j + 1) * 6, [s.phase, s.word, s.row, s.profile],
        [m, pack(row), row, { W: (j + 1) * 6, countedLayersK: j + 1, residualBits: remaining, microstates: states, visible }]);
      const word = '0x' + pack(row).toString(16).toUpperCase().padStart(6, '0');
      eq('caliper prefix, residual and multiplicity ' + m + '/' + j,
        [await page.innerText('#stageResult'), await page.innerText('#comparison')],
        ['W = ' + (j + 1) * 6 + ' · K = ' + (j + 1) + ' · Left ' + remaining + ' bit',
          word + ' [' + visible.join(', ') + '] · ' + states.toLocaleString('en-US') + (states === 1 ? ' state' : ' states')]);
    }
  }
}

async function playback(page) {
  // Observe a real fractional tick, then pause within that tick before another frame can run.
  const pausedAt = await page.evaluate(() => new Promise((resolve, reject) => {
    const api = window.FINITE_WINDOW_24_DEBUG;
    const observer = new MutationObserver(() => {
      const { playing, t } = api.state;
      if (!playing || t < 2.55) return;
      clearTimeout(deadline);
      observer.disconnect();
      document.querySelector('#play').click();
      resolve(t);
    });
    const deadline = setTimeout(() => {
      observer.disconnect();
      reject(new Error('No fractional clock advancement from 2'));
    }, 30000);
    observer.observe(document.querySelector('#tau'), { childList: true });
    document.querySelector('#dial').value = '2';
    document.querySelector('#dial').dispatchEvent(new Event('input'));
    document.querySelector('#play').click();
  }));
  check('fractional pause near 2.6', pausedAt >= 2.55 && pausedAt < 2.66, String(pausedAt));
  const sync = async (action, n) => {
    const s = await state(page);
    eq(action, [s.playing, s.t, s.index, +await page.inputValue('#dial'), +await page.inputValue('#lam')],
      [false, n, n, n, n]);
  };
  await sync('fractional pause', 3);
  await page.click('#step');
  await sync('step from rounded position', 4);
  for (const el of ['#lam', '#dial', '#stage']) {
    await page.locator(el).press('ArrowRight');
    await sync(el + ' forward', 5);
    await page.locator(el).press('ArrowLeft');
    await sync(el + ' back', 4);
  }
}

async function exercise(page) {
  await language(page, 'en', 'direct URL');
  for (const lang of ['zh', 'en']) {
    await page.click('[data-lang-set="' + lang + '"]');
    await language(page, lang, 'live switch');
    await page.click('#infoBtn');
    await language(page, lang, 'drawer');
    const evidence = await page.locator('#drawer .argued').innerText();
    check(lang + ' original literature', ['Aczel', 'Rutten', 'Lambek (1968)', 'DeWitt', 'Page & Wootters',
      'Giovannetti', 'Rovelli', 'Wilson', lang === 'zh' ? '终余代数' : 'terminal coalgebra'].every(s => evidence.includes(s)), evidence);
    const questions = await page.locator('#drawer .open p').allInnerTexts();
    const topics = lang === 'zh' ? [
      ['M → ∞', '连续统极限', '惠勒–德维特', '威尔逊'],
      ['多胞耦合', '反作用', '时钟退相', '界', '可逆纠错阈值'],
      ['自发', 'K ↔ H', '重分配', '控制位数', '切换延迟', '兰道尔', '下界']
    ] : [
      ['M → ∞', 'continuum limit', 'Wheeler–DeWitt', 'Wilsonian'],
      ['coupled', 'bounds', 'back-action', 'clock dephasing', 'reversible error correction'],
      ['spontaneous K ↔ H', 'reallocation', 'lower bounds', 'control bits', 'switching time', 'Landauer']
    ];
    check(lang + ' three open questions', questions.length === topics.length &&
      topics.every((words, i) => words.every(word => questions[i].includes(word))), JSON.stringify(questions));
    await page.keyboard.press('Escape');
  }
  eq('ordered presets', await page.locator('[data-preset]').evaluateAll(bs => bs.map(b => b.dataset.preset)), ids);
  eq('only four evidence classes', await page.locator('#drawer .lean').evaluateAll(bs => bs.map(b => b.className)),
    ['lean num', 'lean model', 'lean argued', 'lean open']);
  const crumb = page.locator('header a[href="../"]');
  check('standalone index labels', await crumb.innerText() === '◂ Visualizations' &&
    await crumb.locator('.zh').textContent() === '◂ 可视化索引');
  check('only non-theorem evidence', await page.locator('[data-lean-gid], .lean:not(.num,.model,.argued,.open), .okmark, .c-ok, .sw.ok, .ro .ok').count() === 0);
  check('card autoplay advances the integer step', await playsAfter(page, () => page.click('[data-preset="' + ids[2] + '"]')));
  await playback(page);
  const handle = page.locator('#stageHandle');
  for (const i of seq(5)) {
    await choose(page, i);
    await language(page, 'en', 'card ' + i);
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
      await caliper(page);
    } else if (i === 2) {
      await auditReadouts(page, '0xF3CF3C');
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
    if (n === 1 || n === 8) await auditReadouts(page, n === 1 ? '0xAAAAAA' : '0xF3CF3C');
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
  await page.click('#back');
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

async function pixels(page, label, capture = false) {
  const image = capture ? (await page.screenshot()).toString('base64') : null;
  const scans = await page.evaluate(async image => {
    const scan = (source, name) => {
      const { width, height } = source;
      const cv = document.createElement('canvas');
      cv.width = width;
      cv.height = height;
      const ctx = cv.getContext('2d');
      ctx.drawImage(source, 0, 0);
      const data = ctx.getImageData(0, 0, width, height).data;
      let green = 0, ink = 0, sample;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        if (!data[i + 3]) continue;
        if (Math.max(r, g, b) > 60) ink++;
        if (g > 180 && g - r > 70 && g - b > 35) {
          green++;
          sample ||= [r, g, b, i / 4 % width, Math.floor(i / 4 / width)];
        }
      }
      return { name, width, height, green, ink, sample };
    };
    // Capture the settled frame. Forcing another redraw here can wake a parked
    // embed and expose a new canvas while its WebGL shaders are still compiling.
    const results = [scan(document.querySelector('#stage .solid-gl') || document.querySelector('#cv'), 'stage')];
    const trend = document.querySelector('#trend');
    if (trend.clientWidth) results.push(scan(trend, 'plot'));
    if (image) {
      const png = new Image();
      png.src = 'data:image/png;base64,' + image;
      await png.decode();
      results.push(scan(png, 'screen'));
    }
    return results;
  }, image);
  check(label + ' drawn, zero emerald pixels', scans.every(s => s.ink > 100 && s.green === 0), JSON.stringify(scans));
}

async function printedReadings(page, lang, i) {
  const zh = lang === 'zh';
  const expected = [
    zh ? ['底 0 → N = 7 · 3 位', '喉口 42 · 层号记忆 0 位 · 0xAAAAAA'] :
      ['Floor 0 → N = 7 · 3 bit', 'Throat 42 · 0 bits of layer memory · 0xAAAAAA'],
    zh ? ['W = 12 · K = 2 · 余 12 位', '0xAC2040 [0, 1] · 4,096 种微态'] :
      ['W = 12 · K = 2 · Left 12 bit', '0xAC2040 [0, 1] · 4,096 states'],
    [zh ? 'Ω · 全局 Δ = 0 · 43 → 63' : 'Ω · Global Δ = 0 · 43 → 63'],
    ['3 × 2 × 4 = 24 bit'],
    ['T = 8 · 0xF7FAC2 · 2 43 63 61', '2 → 43 · ' + (zh ? '闭环与移位漂移' : 'Loop / shift drift') + ' 0x000000 / 0x000000']
  ];
  const display = await page.evaluate(() => {
    const visible = el => {
      const r = el.getBoundingClientRect();
      return el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) &&
        r.width > 0 && r.height > 0 && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight;
    };
    const readings = [...document.querySelectorAll('#stageResult, #comparison')].filter(visible)
      .map(el => el.innerText.replace(/\s+/g, ' ').trim());
    const caption = document.querySelector('#stageCaption');
    const top = document.querySelector('.hud-tl').getBoundingClientRect().bottom;
    const bottom = document.querySelector('.hud-bl').getBoundingClientRect().top;
    const labels = [...document.querySelectorAll('#stage .tag')].filter(visible);
    const pairs = labels.filter(el => el.classList.contains('clock-pair')).map(el => {
      const r = el.getBoundingClientRect();
      const clear = r.top >= top && r.bottom <= bottom && labels.every(other => {
        const s = other.getBoundingClientRect();
        return other === el || r.right <= s.left || r.left >= s.right || r.bottom <= s.top || r.top >= s.bottom;
      });
      return { value: clear ? el.innerText : null, x: r.left + r.width / 2, y: r.top };
    });
    // Read each printed column top to bottom, independent of DOM insertion order.
    pairs.sort((a, b) => Math.abs(a.x - b.x) < 1 ? a.y - b.y : a.x - b.x);
    return { readings, caption: visible(caption) ? caption.innerText : '', pairs };
  });
  eq(lang + ' still ' + i + ' numerical display', display.readings, expected[i]);
  if (i !== 2) return;
  const words = zh ? ['重排八个状态', '系综不变', '12 位'] : ['permutes the eight states', 'preserves the ensemble', '12-bit'];
  check(lang + ' clock caption', words.every(word => display.caption.includes(word)), display.caption);
  const { pairs } = display;
  eq(lang + ' eight visible clock pairs', pairs.map(p => p.value), phases.flatMap((c, j) => [String(c), String(trajectory[j])]));
  check(lang + ' clock columns align', pairs.length === 16 && seq(8).every(j => {
    const a = pairs[2 * j], b = pairs[2 * j + 1];
    return Math.abs(a.x - b.x) < 1 && a.y < b.y && (!j || a.x > pairs[2 * j - 2].x + 1);
  }), JSON.stringify(pairs));
}

async function figures(page, width, height) {
  const stops = [
    ['N=1', 'N=3', 'N=7', 'N=15', 'N=100', '0-bit'],
    ['W=6', 'W=12', 'W=18', 'W=24'],
    phases.map(c => 'c=' + c),
    ['(1,8)', '(2,4)', '(4,2)', '(8,1)'],
    ['0xAAAAAA', '0xAC2040', '(0,1,0,2)']
  ];
  await page.setViewportSize({ width, height });
  for (const [i, expected] of stops.entries()) {
    if (i) await page.click('#tour [data-tour="next"]');
    await pause(page);
    const label = width + '×' + height + ' figure ' + i;
    const buttons = page.locator('#stage > #stops.hud-tr button');
    eq(label + ' comparisons', await buttons.allTextContents(), expected);
    const clear = await page.evaluate(() => {
      const rect = el => el.getBoundingClientRect();
      const strip = rect(document.querySelector('#stops'));
      const controls = [...document.querySelectorAll('#stops button, #stops select:not([hidden])')];
      return TRV.figure && document.documentElement.scrollHeight <= innerHeight &&
        strip.top >= rect(document.querySelector('#stage')).top && strip.bottom <= rect(document.querySelector('#stage')).bottom &&
        controls.every((el, k) => {
          const r = rect(el);
          return r.width >= 24 && r.height >= 24 && r.left >= 0 && r.right <= innerWidth &&
            r.top >= strip.top && r.bottom <= strip.bottom && el.scrollWidth <= el.clientWidth &&
            document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === el &&
            controls.slice(0, k).map(rect).every(s => r.right <= s.left || r.left >= s.right || r.bottom <= s.top || r.top >= s.bottom);
        });
    });
    check(label + ' stops fit and receive clicks', clear);
    if (i === 1) await page.selectOption('#phase', '1');
    for (const j of seq(expected.length)) {
      await buttons.nth(j).click();
      await settle(page);
      const s = await state(page);
      const output = await page.innerText('#stageResult');
      const match = [
        () => s.floor === [1, 3, 7, 15, 100, 0][j] && output.includes([1, 2, 3, 4, 7, 0][j] + ' bit'),
        () => s.profile.W === 6 * (j + 1) && s.word === 0xFEB081 && isDeepStrictEqual(s.profile.visible, reference(seed)[1].slice(0, j + 1)),
        () => output.includes(phases[j] + ' → ' + trajectory[j]),
        () => output === '3 × ' + 2 ** j + ' × ' + 2 ** (3 - j) + ' = 24 bit',
        () => isDeepStrictEqual(s.row, [[42, 42, 42, 42], seed, [0, 1, 0, 2]][j]) &&
          isDeepStrictEqual(s.targets, [[42], [1], [1, 2]][j])
      ][i]();
      check(label + ' ' + expected[j], match && !s.playing && await buttons.nth(j).getAttribute('aria-pressed') === 'true', output);
      if (width === 334) await pixels(page, label + ' ' + expected[j]);
    }
  }
  await page.click('#tour [data-tour="next"]');
}

// Hold only the first preparation result. The stage, WebGL renderer and shaders are real.
async function parking(early) {
  const lab = await T.open(book, id, '?lang=en&embed=1', { viewport: { width: 334, height: 500 } });
  if (early) {
    await lab.route('**/solid-core.js', route => route.fulfill({ contentType: 'application/javascript', body: `
      export * from './solid-core.js?native';
      import { createScene as create } from './solid-core.js?native';
      export function createScene(options) {
        const scene = create(options);
        const prepare = scene.prepare;
        scene.prepare = async renderer => {
          scene.prepare = prepare;
          const pending = prepare(renderer);
          await new Promise(resolve => { window.releaseShader = resolve; });
          return pending;
        };
        return scene;
      }` }));
    await lab.reload();
    await lab.locator('#stage[aria-busy="true"] canvas.solid-gl').waitFor({ state: 'attached' });
  } else {
    await settle(lab);
    check('settled context live before scroll', await lab.evaluate(() =>
      !TRV.solids[0].parked() && TRV.solids[0].faces > 0 && !document.querySelector('#stage').hasAttribute('aria-busy')));
  }
  const preset = lab.locator('#presets [data-preset]').last();
  const stageVisibility = visible => lab.evaluate(visible => new Promise(resolve => {
    const deadline = setTimeout(() => { observer.disconnect(); resolve(false); }, 15000);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting !== visible) return;
      observer.disconnect();
      clearTimeout(deadline);
      resolve(true);
    });
    observer.observe(document.querySelector('#stage'));
  }), visible);
  await preset.evaluate(button => button.scrollIntoView({ block: 'center' }));
  check('stage left viewport', await stageVisibility(false));
  if (early) {
    check('WebGL compiling as stage leaves viewport', await lab.evaluate(() =>
      !TRV.solids[0].parked() && document.querySelector('#stage').getAttribute('aria-busy') === 'true'));
    await lab.evaluate(() => window.releaseShader());
    await settle(lab);
  }
  const before = await lab.evaluate(() => {
    const sc = TRV.solids[0];
    const begin = sc.begin;
    window.framesDrawn = 0;
    sc.begin = () => { window.framesDrawn++; begin(); };
    return sc.contexts;
  });
  check('334×500 full embed parked on scroll ' + (early ? 'before settle' : 'after settle'), before > 0 && await lab.evaluate(() =>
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
  check('stage entered viewport', await stageVisibility(true));
  await settle(lab);
  check('scroll back repaints the selected preset', await lab.evaluate(() =>
    window.framesDrawn > 0 && !TRV.solids[0].parked() && TRV.solids[0].faces > 0));
  await lab.context().close();
}

async function shellChecks(p) {
  const missing = await p.evaluate(() => [
    'div.app.lab#app', '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.status .pill:not(.hot)',
    '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets', '#stage .scan', '#stage .vig',
    '#stage .bracket.tl', '#stage .bracket.tr', '#stage .bracket.bl', '#stage .bracket.br', '#stage .hud-tr',
    '#tour', '.strip', 'aside.col.side dl.ro', 'div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]',
  ].filter(selector => !document.querySelector(selector)));
  check('Canonical lab shell with four stage corners', !missing.length && await p.locator('#stage .bracket').count() === 4,
    JSON.stringify(missing));
  check('Every sidebar evidence box is visible', await p.locator('aside.col.side #evidence .lean').evaluateAll(boxes =>
    boxes.length === 4 && boxes.every(el => {
      const style = getComputedStyle(el);
      return el.getClientRects().length > 0 && style.visibility === 'visible' && style.display !== 'none';
    })));
}

async function modalChecks(p, closeId) {
  const drawer = p.locator('#drawer');
  const focused = el => el.evaluate(node => node === document.activeElement);
  const close = drawer.locator('#' + closeId);
  await p.click('#infoBtn');
  check('Theory drawer opens, focuses Close and makes the background inert', await p.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden === false && app.inert === true && app.getAttribute('aria-hidden') === 'true';
  }) && await focused(close));
  check('Theory sheet is centered in the viewport and at most 760px wide', await drawer.locator('.sheet').evaluate(sheet => {
    const r = sheet.getBoundingClientRect();
    return r.width > 0 && r.width <= 760 + 2 && r.height > 0 &&
      Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 && Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4;
  }));
  await p.keyboard.press('Shift+Tab');
  check('Shift+Tab wraps inside the drawer to the last visible link',
    await drawer.evaluate(drawer => drawer.contains(document.activeElement)) && await focused(drawer.locator('footer a:visible').last()));
  await p.keyboard.press('Tab');
  check('Tab wraps from the last link to Close', await focused(close));
  await p.keyboard.press('Escape');
  check('Escape closes the drawer, restores the app and refocuses the opener', await p.evaluate(() => {
    const app = document.getElementById('app');
    return document.getElementById('drawer').hidden === true && app.inert === false &&
      !app.hasAttribute('aria-hidden') && document.activeElement === document.getElementById('infoBtn');
  }));
}

try {
  await parking(true);
  await parking(false);
  const page = await T.goto(book, id, '?lang=en');
  const tokens = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url))).screen;
  eq('Shared screen tokens and local aliases', await page.evaluate(screen => {
    const mismatches = [];
    for (const selector of [':root', '.app.lab', '#stage', '#drawer']) {
      const style = getComputedStyle(document.querySelector(selector));
      for (const [key, expected] of Object.entries(screen)) {
        const alias = key === 'stage' ? '--stage-bg' : '--' + key;
        for (const name of ['--tr-' + key, alias]) {
          const actual = style.getPropertyValue(name).trim();
          if ((name !== alias || actual) && actual !== expected) mismatches.push([selector, name, actual]);
        }
      }
    }
    return mismatches;
  }, tokens), []);
  check('Sidebar and theory sheet share all four evidence boxes without duplicate IDs', await page.evaluate(() => {
    const boxes = [...document.querySelectorAll('#evidence > .lean')];
    const copies = [...document.querySelectorAll('#drawer .drawer-evidence > .lean')];
    return boxes.length === 4 && copies.length === boxes.length && !document.querySelector('.drawer-evidence [id]') &&
      boxes.every((el, i) => el.offsetWidth > 0 && el.className === copies[i].className && el.textContent === copies[i].textContent);
  }));
  await settle(page);
  await shellChecks(page);
  await modalChecks(page, 'closeInfo');
  await numbers(page);
  if (T.results.some(r => !r.ok)) await T.finish();
  await stageFirstChecks(T, book, id, { solid: { preset: ids[0] } });
  await T.goto(book, id, '?lang=en');
  await settle(page);
  await exercise(page);
  const fig = await T.open(book, id, '?lang=en&embed=figure&preset=' + ids[0]);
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
      await pixels(p, width + 'px card ' + (i + 1), width === 1440);
    }
    if (p !== page) await p.context().close();
    await figures(fig, width, height);
  }
  await fig.context().close();
  const cover = await T.open(book, id, '?thumb=1', { viewport: { width: 1280, height: 720 } });
  await cover.evaluate(() => window.TRV_THUMB());
  await settle(cover);
  await pixels(cover, '1280×720 cover', true);
  await cover.context().close();
  for (const lang of ['zh', 'en']) for (const i of seq(5)) {
    const still = await openStill(T, book, id, ids[i], lang);
    const s = await state(still);
    eq('static frame ' + i, [s.card, s.index, s.playing], [ids[i], [3, 1, 3, 1, 2][i], false]);
    await language(still, lang, 'still ' + i);
    await printedReadings(still, lang, i);
    await pixels(still, lang + ' still ' + i, true);
    await still.context().close();
  }
  check('no browser errors', !T.errors.length, T.errors.join('\n'));
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
}
await T.finish();
