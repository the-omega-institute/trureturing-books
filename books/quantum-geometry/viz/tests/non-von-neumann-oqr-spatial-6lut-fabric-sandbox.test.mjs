import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { openStill, overflowX, playsAfter, session, solidPixels, stageFirstChecks, stageView, settle, viewportShare } from '../../../../tools/node/viz-testkit.mjs';

const { screen } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const BOOK = 'quantum-geometry';
const ID = 'non-von-neumann-oqr-spatial-6lut-fabric-sandbox';
const PRESETS = [
  'edvac-385bus-257pc-vs-chairtile64-1tick',
  'oqr0-u64-equals-native-6lut-sram-0x82d7',
  'pc-free-spatialmesh3-asynchronous-confluence',
  'two-stage-enclave-to-3d-chair44-fabric',
  'five-paradigm-architecture-comparison-matrix',
];
const T = await session();
const { page, check } = T;
page.setDefaultTimeout(5000);
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const choose = (attribute, value) => page.locator('[data-' + attribute + '="' + value + '"]').click();
const activePreset = () => page.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset');
const readouts = (...ids) => Promise.all(ids.map(row));
const row = (id) => page.locator('#' + id).textContent();
const INIT = '0x82D7D7D77D282828';
const INIT_SUMMARY = 'INIT ' + INIT + ' · 64/64 · NUM';
const FIXED = ['0xDDDDDDDDDDDDDDDD', '0xFFFFFFFFFFFFFFFF', '0xFFFFFFF0F02FFF0F'];
const SEEDS = ['0x0000080000000000', '0x0000000000000000', '0x0000000000200000'];
const DIMENSIONS = ['Control & time', 'Memory & geometry', 'Arithmetic & logic', 'Homoiconicity & safety', 'Verification & synthesis'];
const AXIOM_SCOPE = ['self_application_fragment_package', 'fractran_deterministic', 'fractran_stable', 'var_cube',
  'kappa_jet_one', 'orthogonal_triad_excess_quarter', 'hurwitz_core_unit', 'd2_d1'];
const LOCK_ASSET = '**/assets/trureturing.json';

async function scrub(value) {
  await page.locator('#lam').fill(String(value));
  await settle(page);
}

async function lutPointerChecks(view, tag, inspector) {
  const handle = view.locator('#lutHandle');
  const range = view.locator('#lam');
  const camera = () => view.evaluate(() => ({ ...TRV.solids[0].cam }));
  async function point() {
    await settle(view);
    return handle.evaluate((button) => {
      const box = button.getBoundingClientRect();
      const x = box.left + box.width / 2, y = box.top + box.height / 2;
      const hit = TRV.solids[0].hit({ clientX: x, clientY: y });
      if (!box.width || hit?.id !== '0-gold' || hit.face >= 6) {
        throw new Error('The projected handle is outside the selected amber INIT cell');
      }
      return { x, y };
    });
  }
  async function expectAddress(action, m) {
    const bit = Number(BigInt(INIT) >> BigInt(m) & 1n);
    const actual = [await range.inputValue(), await view.locator('#tau').textContent(),
      await view.locator('#lutComparison').textContent()];
    const expected = [String(m), m + ' / 63', `m=${m} · cone1=${bit} · cone2=${bit} · INIT[m]=${bit}`];
    if (inspector) {
      actual.push(await view.locator('#lutAddress').inputValue(), await view.locator('#lutOut').textContent());
      expected.push(String(m), [bit, bit, bit].join(' / '));
    }
    equal(tag + ' ' + action, actual, expected);
  }

  await range.fill('63');
  const initialCamera = await camera();
  const last = await point();
  await handle.evaluate(button => button.focus({ preventScroll: true }));
  await view.keyboard.press('ArrowLeft');
  await expectAddress('arrow key on the projected handle selects the previous address', 62);
  const previous = await point();
  await range.fill('63');
  await settle(view);
  await view.mouse.move(last.x, last.y);
  await view.mouse.down();
  await view.mouse.move(previous.x, previous.y);
  await expectAddress('drag from the amber cell updates the address while held', 62);
  await view.mouse.up();
  await point();
  await view.mouse.click(last.x, last.y);
  await expectAddress('a deliberate click selects another INIT cell', 63);
  equal(tag + ' board gestures leave the camera in place', await camera(), initialCamera);

  const box = await view.locator('#stage').boundingBox();
  await view.mouse.move(box.x + box.width * 0.94, box.y + box.height * 0.75);
  await view.mouse.down();
  await view.mouse.move(box.x + box.width * 0.94 - 24, box.y + box.height * 0.75 - 6, { steps: 3 });
  await view.mouse.up();
  check(tag + ' dragging outside the INIT control orbits the stage', (await camera()).yaw !== initialCamera.yaw);
  await expectAddress('orbit preserves the address', 63);
  const turned = await point();
  check(tag + ' the projected handle moves with the camera', Math.hypot(turned.x - last.x, turned.y - last.y) > 1);
}


async function skippedTransferCheck() {
  const view = await T.open(BOOK,ID,'?lang=en');
  try {
    await settle(view);
    const sequence = await view.evaluate(() => {
      // A deterministic sequence of slow display frames. Drive the real clock
      // from HALT and capture the actual geometry passed to WebGL.
      const scene = TRV.solids[0], draw = scene.poly, raf = window.requestAnimationFrame;
      const callbacks = [], frames = [];
      let lit = 0;
      try {
        window.requestAnimationFrame = fn => callbacks.push(fn);
        scene.poly = (key, geometry, style) => {
          if (key === '0-white') lit = geometry.vertices.length / 8;
          return draw(key,geometry,style);
        };
        document.getElementById('play').click();
        const start = performance.now();
        for (const dt of [0,50,100,200,300,400,500]) {
          if (dt) for (const fn of callbacks.splice(0)) fn(start + dt);
          lit = 0;
          TRV.kit.flush();
          frames.push([Number(document.getElementById('lam').value),lit]);
        }
      } finally {
        scene.poly = draw;
        window.requestAnimationFrame = raf;
      }
      return frames;
    });
    equal('Replay crosses transfer one without landing on it, holds one complement pulse and returns to the output',
      sequence.map(([m,lit])=>[m,lit]),[[0,0],[2,64],[4,64],[9,64],[14,64],[19,0],[24,0]]);
  } finally { await view.context().close(); }
}

async function busTrace() {
  const actual = await page.evaluate(() => {
    const slider = document.getElementById('lam');
    const frames = [];
    for (let i = 0; i <= 385; i++) {
      slider.value = i;
      slider.dispatchEvent(new Event('input'));
      frames.push(['vmProgress','vmWord','chairOps'].map(key => document.getElementById(key).textContent));
    }
    return frames;
  });
  const expected = actual.map((_, n) => {
    const k = Math.floor(n/6), phase = n%6;
    const fetches = 4*k + [0,1,1,2,3,3][phase];
    const changed = k + Number(phase === 5);
    const word = 0x0123456789ABCDEFn ^ ((1n << BigInt(changed))-1n);
    return [[n,fetches,Math.max(fetches-1,0)].join(' / '), '0x'+word.toString(16).toUpperCase().padStart(16,'0'), String(Number(n>0))];
  });
  equal('A bus tick carries one word, each sixth word ends a loop, and HALT is separate',
    actual.findIndex((frame,i) => !isDeepStrictEqual(frame,expected[i])), -1);
  await settle(page);
}

async function coneDrawing() {
  await settle(page);
  return page.evaluate(() => {
    const sc = TRV.solids[0];
    const poly = sc.poly, tube = sc.tube;
    const edges = {}, boxes = {};
    sc.poly = (key, shape, style) => {
      const group = key.split('-')[0];
      boxes[group] = (boxes[group] || 0) + shape.vertices.length / 8;
      if (key === '0-gold') boxes.target = shape.vertices.reduce((sum,p) => p.map((v,i) => sum[i]+v/8),[0,0,0]);
      return poly(key,shape,style);
    };
    sc.tube = (key, path, style) => { edges[key] = path; return tube(key,path,style); };
    try { window.__VIZ_API__.renderNow(); }
    finally { sc.poly = poly; sc.tube = tube; }
    const docked = ['wire21','wire25'].every(key => edges[key]?.at(-1).every((v,i)=>Math.abs(v-boxes.target[i])<1e-8));
    const levels = edges.klein.map(p=>p[2]);
    return [boxes[0],boxes.cone1-6,boxes.cone2-6,docked,Math.max(...levels)-Math.min(...levels)>1e-7];
  });
}

// Flood a set of integer lattice positions directly, without word shifts.
async function meshTrace(schedule, alternate) {
  const order = schedule === 'A' ? 'ABCABCABC' : 'CCAABBCBA';
  const walls = [0x2222222222222222n,0n,alternate ? 0x00F000F000D000F0n : 0x0000000F0FD000F0n];
  const sets = [new Set([43]),new Set(),new Set([21])];
  const word = cells => [...cells].reduce((n,k)=>n+2n**BigInt(k),0n);
  const hex = n => '0x'+n.toString(16).toUpperCase().padStart(16,'0');
  let fires = 0;
  for (const [j, name] of [...order].entries()) {
    const id = 'ABC'.indexOf(name), cells = sets[id], before = word(cells);
    if (id !== 1 && sets[2-id].has(0)) cells.add(0);
    if (id === 1 ? sets[0].has(42) || sets[2].has(42) : sets[1].has(42)) cells.add(42);
    for (const cell of cells) {
      for (const stride of [1,4,16]) for (const step of [-1,1]) {
        const coord = Math.floor(cell/stride)%4 + step;
        const next = cell+step*stride;
        if (coord>=0 && coord<4 && !(walls[id] & 2n**BigInt(next))) cells.add(next);
      }
    }
    const change = word(cells)^before;
    if (change) fires++;
    await scrub(j+1);
    if (!alternate) {
      const visible = await page.evaluate(() => {
        const scene = TRV.solids[0], draw = scene.poly, pipe = scene.tube;
        const bright = [], lit = [];
        scene.poly = (key, shape, style) => {
          if (key.endsWith('-white')) bright.push(Number(key[0]));
          return draw(key,shape,style);
        };
        scene.tube = (key, path, style) => {
          if (key.startsWith('port-') && style.glow) lit.push(Number(key.at(-1)));
          return pipe(key,path,style);
        };
        try { window.__VIZ_API__.renderNow(); }
        finally { scene.poly = draw; scene.tube = pipe; }
        return [bright,lit];
      });
      const ports = [[0,1,42],[1,2,42],[2,0,0]].filter(([a,b,bit]) => [a,b].includes(id) && change & (1n << BigInt(bit))).map(([a])=>a);
      equal('Wake geometry and status sched'+schedule+' at '+(j+1),
        [visible,await row('equation'),await row('stageResult')],
        [[change ? [id] : [],ports], 'sched'+schedule+' · '+name+(change?' · Active · (next ^ curr) ≠ 0':' · Silent · (next ^ curr) = 0'),
          j === 8 ? 'Confluence · 0 subsequent active' : fires+' active · '+(j+1-fires)+' silent']);
    }
    equal('Independent flood sched'+schedule+' wall '+Number(alternate)+' wake '+(j+1),
      await readouts('meshCurrent','remainder'), [sets.map(s=>hex(word(s))).join('\n'),hex(word(cells)^before)]);
  }
}

async function exactChecks() {
  await choose('preset', PRESETS[0]);
  await busTrace();
  equal('Computed readouts use the shared NUM label', await page.locator('#readoutTier.aside').allTextContents(), ['NUM']);
  equal('VonNeumannVM exact bus, fetch and transition counts', await readouts('busTransfers','instructionFetches','pcTransitions','vmMemory','vmProgress','vmPointer'), [
    '385', '257', '256', 'mem[0..4] · 5\nmem[5..68] · 64', '385 / 257 / 256', '69 / 4 / 1',
  ]);
  equal('Resident ChairTile64 and VM yield the same 64 complemented bits',
    [await row('chairOps'), await row('chairBus'), await row('chairWord'), await row('vmWord')],
    ['1', '0', '0xFEDCBA9876543210', '0xFEDCBA9876543210']);
  await page.locator('#corruptPtr').click();
  equal('Injected pointer write is a decode fault outside the sweep', [await row('vmStatus'), await row('mem0'), await page.locator('#stageResult').textContent()],
    ['Decode fault', 'rawData(99)', 'Injected fault · mem[0] = rawData(99)']);
  await page.locator('#rew').click();
  equal('Rewind restores the initial word and instruction', [await row('vmProgress'), await row('vmWord'), await row('mem0')],
    ['0 / 0 / 0', '0x0123456789ABCDEF', 'instrLoadInd']);
  await page.locator('#step').click();
  equal('Each bus step transfers one word and the resident complement already finished', await readouts('vmProgress','chairWord'), ['1 / 1 / 0','0xFEDCBA9876543210']);
  await scrub(2);
  equal('Load completes separately without an extra fetch', await row('vmProgress'), '2 / 1 / 0');
  await scrub(384);
  equal('Terminal halt fetch adds one bus transfer and one fetch-address transition', await row('vmProgress'), '384 / 256 / 255');
  await page.locator('#kleinToggle').click();
  equal('Klein bit 3 control toggles the operator polarity', await row('kleinPolarity'), '0x0B · operator');

  await choose('preset', PRESETS[1]);
  equal('OQR-0 cones use separate arrays and the exact logical INIT', await readouts('cone1Word','cone2Word','lutInit','popcount','lutMatches','wireLayout','lutBits','lutOut','muxStages','cone2Formula'), [
    INIT, INIT, INIT, '32', '64/64',
    '0–1 constants · 2–7 inputs i₀…i₅ · NANDs from 8', '63 · 111111', '1 / 1 / 1', '6 / 63',
    'MUX(i₀, (i₁⊕i₂)⊕i₅, (i₃∧i₄)⊕i₅)',
  ]);
  equal('OQR-0 cone output wires are 21 and 25', await page.locator('#readouts dt').allTextContents().then(labels => labels.slice(1, 3)),
    ['cone1 · 14 NAND · wire 21', 'cone2 · 18 NAND · wire 25']);
  equal('Both true NAND outputs reach the same 4³ cell with the operator twist', await coneDrawing(), [64,14,18,true,true]);
  await page.locator('#kleinToggle').click();
  equal('Bit 3 returns to a flat ring and preserves the wires', await coneDrawing(), [64,14,18,true,false]);
  await lutPointerChecks(page, 'Standalone LUT', true);
  const address = page.locator('#lutAddress');
  for (let m = 0; m < 64; m++) {
    await address.fill(String(m));
    const pin = i => (m >> i) & 1;
    const expected = (pin(0) ? pin(1) ^ pin(2) : pin(3) & pin(4)) ^ pin(5);
    equal('Address ' + m + ' selects the same bit in the INIT and both cones',
      [await row('lutBits'), await row('lutOut'), await row('addressValue')],
      [m + ' · ' + m.toString(2).padStart(6, '0'), [expected, expected, expected].join(' / '), String(m)]);
  }
  await address.fill('0');
  for (let bit = 0; bit < 6; bit++) {
    const chip = page.locator('#addressBits button').nth(bit);
    await chip.click();
    equal('Input pin i' + bit + ' toggles its own address bit',
      [await address.inputValue(), await chip.getAttribute('aria-pressed')], [String((1 << (bit + 1)) - 1), 'true']);
  }
  await address.fill('0');
  const firstPin = page.locator('#addressBits button').first();
  await firstPin.focus();
  await page.keyboard.press('Space');
  equal('Space on focused input pin i0 sets m to 1 and keeps playback paused',
    [await address.inputValue(), await firstPin.getAttribute('aria-pressed'), await page.locator('#play').getAttribute('aria-pressed')],
    ['1', 'true', 'false']);

  await choose('preset', PRESETS[2]);
  await meshTrace('A',false);
  await choose('schedule','B');
  await meshTrace('B',false);
  await choose('schedule','A');
  equal('SpatialMesh3 has the shared fixed point and schedule counts', await readouts('meshFixed','schedA','schedB','postActive','meshCurrent'), [
    FIXED.join('\n'), '4 / 5', '3 / 6', '0 / 0', FIXED.join('\n'),
  ]);
  await scrub(1);
  equal('Round-robin schedA floods tile A first', (await row('meshCurrent')).split('\n'), ['0xCCCCCCCCCCCCCCCC', ...SEEDS.slice(1)]);
  await choose('schedule', 'B');
  equal('Out-of-order schedB floods tile C first', (await row('meshCurrent')).split('\n'), [...SEEDS.slice(0, 2), FIXED[2]]);
  await scrub(2);
  equal('Repeating the tile C check records zero local residual', await row('remainder'), '0x0000000000000000');
  await page.locator('#wallToggle').click();
  equal('Wall control exposes the alternate wall value', await row('wallC'), '0x00F000F000D000F0');
  const alternateFixed = ['0xDDDDDDDDDDDDDDDD', '0xFFFFFFFFFFFFFFFF', '0xFF0FFF0FFF2FFF0F'];
  for (const [schedule, firstWake] of [
    ['B', [...SEEDS.slice(0, 2), alternateFixed[2]]],
    ['A', ['0xCCCCCCCCCCCCCCCC', ...SEEDS.slice(1)]],
  ]) {
    await choose('schedule', schedule);
    await meshTrace(schedule,true);
    await scrub(1);
    equal('Alternate wall sched' + schedule + ' follows its own first wake', (await row('meshCurrent')).split('\n'), firstWake);
    await scrub(9);
    equal('Alternate wall sched' + schedule + ' reaches the expected terminal occupancy at frame 9',
      [await row('tau'), (await row('meshCurrent')).split('\n')], ['9 / 9', alternateFixed]);
  }
  equal('Alternate wall fixed-point readout matches the expected occupancy', (await row('meshFixed')).split('\n'), alternateFixed);
  await page.locator('#wallToggle').click();
  equal('Wall control restores the original wall and fixed point', [await row('wallC'), await row('meshCurrent')], ['0x0000000F0FD000F0', FIXED.join('\n')]);

  await choose('preset', PRESETS[3]);
  equal('Proposed fabric readouts use the shared MODEL label', await page.locator('#readoutTier.aside').allTextContents(), ['MODEL']);
  await choose('fabric', '0');
  equal('Stage 1 selects a resident 64-bit word and carry-free operations', [await row('fabricStage'), await row('carryFree')],
    ['u64 · 64 bit', 'AND / XOR / NOT / masked shifts']);
  await choose('fabric', '1');
  equal('AVX-512 fabric control selects eight 64-bit lanes', [await row('fabricStage'), await row('simdTiles')], ['AVX-512 · 8 × ChairTile64', '8']);
  await choose('fabric', '2');
  equal('Fabric control reaches proposed FPGA / Chair44 Stage 2 with a logical 64-bit INIT',
    [await row('fabricStage'), await row('chairCells'), await row('lutConfig'), await row('fabricNote')], [
      'Stage 2 · Proposed integration', '2³ − 1 = 7', '64',
      'Physical mesh, 3D-IC wire congestion, non-monotone arbitration and peripheral I/O bridges remain open.',
    ]);

  await choose('preset', PRESETS[4]);
  const fabricRows = ['PC-free local residual check', 'ChairAddr64 and in-place ChairTile64',
    'Orthogonal wiring, Posit[X] carry-save, and PrimeZeck64 with no carries between prime axes', 'OrthoLisp-64 · 52+12-bit AST · Klein bit 3',
    'OQR-0 yields the same-order logical 6-LUT INIT'];
  for (const [dimension, title] of DIMENSIONS.entries()) {
    await page.locator('#dimensionSelect').selectOption(String(dimension));
    await settle(page);
    equal('Matrix selects ' + title + ' for all five architecture rows',
      [await row('equation'), await page.locator('#readouts dd').count(), await row('architecture4')],
      ['Comparison dimension · ' + title, 5, fabricRows[dimension]]);
  }
}

async function languageAndControls(lang) {
  equal(lang + ' uses the shared dark screen tokens throughout the lab', await page.evaluate(keys => {
    const css = getComputedStyle(document.querySelector('#stage'));
    const value = name => css.getPropertyValue('--' + name).trim();
    return [css.colorScheme, value('stage-bg'), value('cyan'), ...keys.map(key => value('tr-' + key))];
  }, Object.keys(screen)), ['dark', screen.stage, screen.cyan, ...Object.values(screen)]);
  equal('The root uses the shared screen colors', await page.evaluate(tokens => {
    const root = getComputedStyle(document.documentElement);
    const keys = ['void', 'stage', 'panel-solid', 'sheet', 'ink', 'dim', 'cyan', 'magenta', 'amber', 'ok', 'warn', 'violet', 'sigma'];
    return keys.filter(key => root.getPropertyValue('--tr-' + key).trim() !== tokens[key]);
  }, screen), []);
  equal('The lab has the required header, controls, stage and readouts', await page.evaluate(() => [
    '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.langs [data-lang-set="zh"] .zh',
    'aside.col.deck #presets', '#stage .scan', '#stage .vig', '#tour', 'aside.col.side dl.ro',
  ].filter(selector => !document.querySelector(selector))), []);
  equal('The stage has four corner brackets', await page.locator('#stage .bracket').count(), 4);
  check('The sidebar shows evidence', await page.locator('aside.col.side .lean:visible').count() > 0);
  equal('No palette, paper theme or expanded stage', await page.locator('#palette, .tr-paper, #stage.is-expanded').count(), 0);
  check('The sidebar exposes the evidence tiers and links also available in the theory sheet', await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
    const links = [...document.querySelectorAll('.side #evidence [data-lean-gid]')];
    const sheet = document.querySelector('#drawer[hidden] .sheet[role="dialog"]');
    return new Set(ids).size === ids.length && links.length > 0 && links.every(a =>
      a.checkVisibility() && [...sheet.querySelectorAll('[data-lean-gid]')].some(b =>
        a.dataset.leanGid === b.dataset.leanGid && a.href === b.href)) &&
      ['num', 'model', 'argued', 'open'].every(tier => document.querySelector('#evidence .lean.' + tier)?.checkVisibility());
  }));
  equal(lang + ' opens with all five presets', [await page.locator('html').getAttribute('lang'), await page.locator('[data-preset]').evaluateAll((buttons) => buttons.map((button) => button.dataset.preset)), await activePreset()],
    [lang === 'zh' ? 'zh-CN' : 'en', PRESETS, PRESETS[0]]);
  const activeLabels = lang === 'zh'
    ? ['原位置位', '门输出 1', '活跃位', '计算位', 'OQRC / OQR-0 空间织构']
    : ['In-place bit', 'Gate output 1', 'Active bit', 'Compute bit', 'OQRC / OQR-0 spatial fabric'];
  for (const [index, preset] of PRESETS.entries()) {
    await choose('preset', preset);
    await settle(page);
    equal(lang + ' selects ' + preset, await activePreset(), preset);
    check('Concise readouts with a single key result', await page.locator('#readouts dd').count() <= 6 && await page.locator('#readouts .key').count() === 1);
    if (index >= 3) {
      const pixels = await page.evaluate(() => {
        const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
        const rgba = ctx.getImageData(0,0,cv.width,cv.height).data;
        return rgba.filter((channel,i) => i % 4 === 3 && channel > 0).length / (cv.width * cv.height);
      });
      check(lang + ' architectural diagram has visible geometry', pixels > 0.01, String(pixels));
      continue;
    }
    if (index === 2) await scrub(0);
    const pixels = await solidPixels(page);
    check(lang + ' renders a lit 3D canvas for ' + preset, pixels && pixels.share > 0.01 && pixels.spread > 0.01, JSON.stringify(pixels));
    const palette = await page.evaluate((label) => {
      const legend = [...document.querySelectorAll('#legend > span')];
      const swatches = legend.map((entry) => getComputedStyle(entry.firstElementChild).backgroundColor);
      const swatch = swatches[legend.findIndex((entry) => entry.textContent === label)];
      const evidence = getComputedStyle(document.querySelector('#axiomScope .lean .ok')).color;
      const color = document.createElement('span').style;
      const painted = new Set();
      const scene = TRV.solids[0];
      const poly = scene.poly;
      scene.poly = function (id, shape, style) {
        color.color = style.color;
        painted.add(color.color);
        return poly.call(this, id, shape, style);
      };
      try {
        window.__VIZ_API__.renderNow();
      } finally {
        scene.poly = poly;
      }
      return { swatch, swatches, evidence, painted: [...painted] };
    }, activeLabels[index]);
    check(lang + ' ' + activeLabels[index] + ' has a distinct blue swatch painted in the scene',
      palette.swatch && palette.painted.includes(palette.swatch)
      && Number(palette.swatch.match(/\d+/g)[2]) > Number(palette.swatch.match(/\d+/g)[1])
      && new Set(palette.swatches).size === palette.swatches.length
      && ![...palette.swatches, ...palette.painted].includes(palette.evidence), JSON.stringify(palette));
  }
  await choose('preset', PRESETS[0]);
  const title = await page.locator('#stageTitle').textContent();
  await choose('lang-set', lang === 'zh' ? 'en' : 'zh');
  equal(lang + ' switches language in place', [await page.locator('html').getAttribute('lang'), await activePreset()], [lang === 'zh' ? 'en' : 'zh-CN', PRESETS[0]]);
  await choose('lang-set', lang);
  equal(lang + ' restores title', await page.locator('#stageTitle').textContent(), title);
  check('The lab is in standalone mode', await page.evaluate(() => !TRV.embed));
  equal('The standalone lab has exactly one #infoBtn', await page.locator('[id="infoBtn"]').count(), 1);
  equal('The theory button is in the sidebar evidence panel', await page.locator('aside.col.side #evidence #infoBtn').count(), 1);
  equal(lang + ' has one named evidence entry in the lab sidebar',
    await page.locator('.side #evidence').getByRole('button', { name: lang === 'zh' ? '理论接口' : 'Theory interface', exact: true }).count(), 1);
  const response = page.waitForResponse(LOCK_ASSET);
  await page.locator('#infoBtn').click();
  const lock = await (await response).json();
  const drawer = page.locator('#drawer');
  equal(lang + ' shows the shared numerical, model, argued and open-question evidence boxes',
    await drawer.locator('.basis .lean').evaluateAll(boxes =>
      boxes.map(box => [box.className, box.querySelector('.ok')?.textContent, box.querySelector('.' + TRV.lang())?.checkVisibility()])),
    [['lean num', 'NUM', true], ['lean model', 'MODEL', true], ['lean argued', 'ARGUED', true], ['lean open', 'OPEN', true]]);
  const provenance = drawer.locator('#axiomProvenance');
  await provenance.waitFor();
  const scope = await drawer.locator('#axiomScope a[data-lean-gid]').evaluateAll(links =>
    links.map(({ dataset, href }) => ({ gid: dataset.leanGid, commit: new URL(href).pathname.split('/')[4] })));
  equal(lang + ' measures the eight intended declarations', scope.map(({ gid }) => gid.split('.').at(-1)), AXIOM_SCOPE);
  equal(lang + ' shows the resolved commit and eight official empty axiom lists',
    [await provenance.locator('code').textContent(), scope.map(({ gid, commit }) => [commit, lock.declarations[gid]?.axioms])],
    [lock.commit, AXIOM_SCOPE.map(() => [lock.commit, []])]);
  const claim = lang === 'zh' ? 'Lean 官方后端测得下列八条声明的公理依赖均为空' : 'The official Lean backend measured zero axiom dependencies for the eight declarations below';
  check(lang + ' shows the backend and scope in the evidence drawer', (await provenance.innerText()).includes(claim));
  equal(lang + ' keeps 22 unique Lean declarations in the drawer',
    await drawer.locator('[data-lean-gid]').evaluateAll(links => new Set(links.map(link => link.dataset.leanGid)).size), 22);
  const evidenceColor = await drawer.locator('#axiomScope .lean .ok').first().evaluate(badge => {
    const [red, green, blue] = getComputedStyle(badge).color.match(/\d+/g).map(Number);
    return green > red && green > blue;
  });
  check(lang + ' keeps the formal evidence badge green', evidenceColor);
  const appState = () => page.locator('#app').evaluate(el => [el.inert, el.getAttribute('aria-hidden')]);
  equal(lang + ' makes the background inert and hidden', await appState(), [true, 'true']);
  check(lang + ' opens a centered modal dialog', await page.evaluate(() => {
    const sheet = document.querySelector('div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]');
    if (!sheet?.checkVisibility()) return false;
    const r = sheet.getBoundingClientRect();
    return Math.abs(r.left + r.right - innerWidth) <= 2 && Math.abs(r.top + r.bottom - innerHeight) <= 2;
  }));
  const focused = element => element.evaluate(el => document.activeElement === el);
  const close = page.locator('#drawer #closeInfo');
  check(lang + ' focuses Close on opening', await focused(close));
  await page.keyboard.press('Shift+Tab');
  check(lang + ' Shift+Tab wraps to the last visible drawer link', await focused(page.locator('#drawer a[href]:visible').last()));
  await page.keyboard.press('Tab');
  check(lang + ' Tab wraps back to Close', await focused(close));
  await page.keyboard.press('Escape');
  equal(lang + ' Escape closes the drawer and restores the app and opener focus',
    [await page.locator('#drawer').isHidden(), ...await appState(), await focused(page.locator('#infoBtn'))],
    [true, false, null, true]);
  await page.locator('#rew').click();
  equal(lang + ' rewind resets the clock', await page.locator('#tau').textContent(), '0 / 385');
  check(lang + ' play advances the clock', await playsAfter(page, () => page.locator('#play').click()));
  await page.locator('#rew').click();
  return lock;
}

async function missingMeasurementCheck(lock) {
  const declarations = { ...lock.declarations };
  const gid = Object.keys(declarations).find(gid => gid.endsWith('.' + AXIOM_SCOPE[0]));
  declarations[gid] = { kind: 'theorem', strict_omega: { axioms: [] } };
  await page.route(LOCK_ASSET, route => route.fulfill({ json: { ...lock, declarations } }));
  try {
    await T.goto(BOOK, ID, '?lang=en');
    const response = page.waitForResponse(LOCK_ASSET);
    await page.locator('#infoBtn').click();
    await response;
    await page.locator('#axiomScope:not([aria-busy])').waitFor();
    equal('A missing official measurement suppresses the claim while preserving the scope links', [
      await page.locator('#axiomProvenance').isVisible(),
      await page.locator('#axiomScope a[data-lean-gid]:visible').count(),
    ], [false, 8]);
  } finally {
    await page.unroute(LOCK_ASSET);
  }
}

async function citedFigureChecks() {
  for (const preset of PRESETS.slice(1, 3)) {
    const figure = await T.open(BOOK, ID, `?embed=1&lang=en&preset=${preset}`, { viewport: { width: 754, height: 500 } });
    for (const width of [754, 334]) {
      await figure.setViewportSize({ width, height: 500 });
      await settle(figure);
      const tag = `${preset} cited figure at ${width} × 500`;
      equal(tag + ' opens the cited preset', await figure.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset'), preset);
      equal(tag + ' keeps lab-only controls out of the frame',
        await figure.locator('#inspector:visible, #inspectBtn:visible, #infoBtn:visible').count(), 0);
      await figure.locator('#stage').press('e');
      check(tag + ' keeps the evidence drawer closed on E', !(await figure.locator('#drawer').isVisible()));
      const stage = await figure.locator('#stage').evaluate(element => ({
        width: element.getBoundingClientRect().width,
        overflow: element.scrollWidth - element.clientWidth,
      }));
      check(tag + ' gives the stage at least 90% of the frame width', stage.width >= width * 0.9, `${stage.width}px wide`);
      if (width === 754) {
        const share = await viewportShare(figure, '#stage');
        check(tag + ' gives the stage at least 60% of the frame area', share >= 0.6, `${Math.round(share * 100)}% of the frame`);
      }
      const view = await stageView(figure, '#stage', true);
      equal(tag + ' keeps the stage, formula, tour and transport in view', view.layout, []);
      equal(tag + ' fits the frame and stage horizontally', [await overflowX(figure), stage.overflow], [0, 0]);
      if (preset === PRESETS[1]) {
        const range = figure.locator('#lam');
        const result = figure.locator('#lutComparison');
        await range.fill('63');
        equal(tag + ' shows all three bits for address 63',
          [await result.isVisible(), await result.textContent()], [true, 'm=63 · cone1=1 · cone2=1 · INIT[m]=1']);
        await range.press('ArrowLeft');
        equal(tag + ' updates all three bits with a focused transport key and retains the INIT summary',
          [await range.inputValue(), await result.textContent(), await figure.locator('#stageResult').innerText()],
          ['62', 'm=62 · cone1=0 · cone2=0 · INIT[m]=0', INIT_SUMMARY]);
        const ring = figure.locator('#kleinRing');
        const before = await ring.getAttribute('aria-pressed');
        await ring.click();
        await settle(figure);
        equal(tag + ' embedded Klein toggle preserves the selected address',
          [await ring.getAttribute('aria-pressed'),await range.inputValue()], [String(before !== 'true'),'62']);
        await lutPointerChecks(figure, tag, false);
      }
    }
    if (preset === PRESETS[2]) {
      await figure.setViewportSize({ width: 754, height: 500 });
      const notes = [
        [/Scrub through schedA/, /拖动进度条，沿 schedA/],
        [/Scrub to compare register-resident operations/, /拖动进度条，对比寄存器驻留字运算/],
        [/Scrub across columns/, /拖动进度条，逐列比较五种架构/],
      ];
      const note = figure.locator('#tour .tour-note');
      for (const [index, [english, chinese]] of notes.entries()) {
        const tag = PRESETS[index + 2] + ' cited tour note';
        check(tag + ' describes the figure transport in English', english.test(await note.innerText()) && await note.isVisible());
        await figure.evaluate(() => TRV.setLang('zh'));
        check(tag + ' describes the figure transport in Chinese', chinese.test(await note.innerText()) && await note.isVisible());
        await figure.evaluate(() => TRV.setLang('en'));
        if (index < notes.length - 1) await figure.locator('[data-tour="next"]').click();
      }
    }
    await figure.context().close();
  }
}

async function lutPlaybackChecks() {
  const view = await T.open(BOOK, ID, '?lang=en&preset=' + PRESETS[1]);
  try {
    const play = view.locator('#play');
    await view.locator('#lam').fill('2');
    await settle(view);
    // Freeze a separate browser context so normal layout and pointer checks keep real time.
    const start = new Date('2026-01-01T00:00:00Z');
    await view.clock.install({ time: start });
    await view.clock.pauseAt(new Date(start.getTime() + 60_000));

    async function expectFrame(action, m, bit, playing) {
      const actual = await view.evaluate(() => {
        const $ = (id) => document.getElementById(id);
        return [
          $('lam').value, $('tau').textContent, $('lutAddress').value, $('addressValue').textContent,
          $('lutComparison').textContent, $('lutOut').textContent,
          $('addressBits').firstElementChild.getAttribute('aria-pressed'), $('play').getAttribute('aria-pressed'),
        ];
      });
      equal(action, actual, [
        String(m), m + ' / 63', String(m), String(m),
        `m=${m} · cone1=${bit} · cone2=${bit} · INIT[m]=${bit}`, [bit, bit, bit].join(' / '),
        String(Boolean(m & 1)), String(playing),
      ]);
    }

    await play.press('Space');
    await view.clock.runFor(104);
    await play.press('Space');
    await expectFrame('Pausing the LUT after 104 ms leaves every readout on address 2', 2, 0, false);
    await view.locator('#stage').press('ArrowLeft');
    await expectFrame('ArrowLeft steps back from the displayed address', 1, 0, false);
    await view.locator('#step').press('Space');
    await play.press('Space');
    await view.clock.runFor(160);
    await expectFrame('Playback past the next complete step displays address 3 and ones', 3, 1, true);
    await view.locator('#addressBits button').first().press('Space');
    await expectFrame('Space on the first pin flips the displayed address and pauses playback', 2, 0, false);
  } finally {
    await view.context().close();
  }
}

async function narrowEmbedEvidenceCheck() {
  const embed = await T.open(BOOK, ID, '?embed=1&lang=en', { viewport: { width: 334, height: 500 } });
  try {
    const inspect = embed.locator('#inspectBtn');
    const evidence = embed.locator('#evidence #infoBtn');
    const drawer = embed.locator('#drawer');
    check('The narrow embed exposes evidence and a shortcut to the inputs', await inspect.isVisible() && await evidence.isVisible());
    await inspect.press('Enter');
    check('The shortcut focuses the first input in the deck', await embed.locator('#ctlPanel #corruptPtr:focus').count() === 1);
    await embed.keyboard.press('e');
    check('Narrow lab embed opens evidence with E', await drawer.isVisible());
    await embed.keyboard.press('Escape');
    await embed.locator('#infoBtn:focus').waitFor();
    check('Escape closes the drawer and returns focus to evidence', !(await drawer.isVisible()) && await evidence.isVisible());
  } finally {
    await embed.context().close();
  }
}

async function stillChecks() {
  const expected = [
    ['385 次总线传输 / 257 次取指 / 256 次 PC 地址转换', '385 bus transfers / 257 fetches / 256 PC address transitions'],
    [INIT_SUMMARY, INIT_SUMMARY],
    ['合流 · 0 后续活跃', 'Confluence · 0 subsequent active'],
    ['阶段 2 · 拟议集成', 'Stage 2 · Proposed integration'],
    ['5 × 5 · MODEL', '5 × 5 · MODEL'],
  ];
  for (const [index, preset] of PRESETS.entries()) {
    for (const [translation, lang] of ['zh', 'en'].entries()) {
      const still = await openStill(T, BOOK, ID, preset, lang);
      const target = index === 0 ? '#equation' : '#stageResult';
      equal('Still shows the chapter result for ' + preset + ' (' + lang + ')',
        await still.locator(target).textContent(), expected[index][translation]);
      if (index === 1) equal('Still hides the INIT handle (' + lang + ')', await still.locator('#lutHandle').isVisible(), false);
      await still.context().close();
    }
  }
}

try {
  await stageFirstChecks(T, BOOK, ID, { solid: { preset: PRESETS[2] } });
  await T.goto(BOOK, ID, '?lang=en');
  await exactChecks();
  await skippedTransferCheck();
  await lutPlaybackChecks();
  await citedFigureChecks();
  let lock;
  for (const lang of ['zh', 'en']) {
    await T.goto(BOOK, ID, '?lang=' + lang);
    lock = await languageAndControls(lang);
  }
  await missingMeasurementCheck(lock);
  await narrowEmbedEvidenceCheck();
  await stillChecks();
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no browser console, page, request or HTTP errors', T.errors, []);
  await T.finish();
}
