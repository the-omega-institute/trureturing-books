import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { resolveBook, vizCitations, TOKENS_JSON } from '../../../../tools/node/viz-common.mjs';
import { openStill, playsAfter, session, settle, solidPixels, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

async function shellChecks() {
  await settle(page);
  const { screen } = JSON.parse(readFileSync(TOKENS_JSON, 'utf8'));
  const shell = await page.evaluate(tokens => {
    const css = getComputedStyle(document.documentElement);
    const required = [
      '.app.lab > header.top', '.app.lab > aside.col.deck', '.app.lab > main.center',
      '.app.lab > aside.col.side', '.app.lab > footer.rail',
      '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.status .pill', '.status .pill:not(.hot)',
      '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets', '#stage .scan', '#stage .vig',
      '#stage .bracket.tl', '#stage .bracket.tr', '#stage .bracket.bl', '#stage .bracket.br',
      '#stage .hud-tr', '#tour', 'aside.col.side dl.ro', 'div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]'
    ];
    const evidence = [...document.querySelectorAll('aside.col.side #evidence .lean')];
    return {
      mismatches: Object.keys(tokens).filter(key => css.getPropertyValue('--tr-' + key).trim() !== tokens[key]),
      missing: required.filter(selector => !document.querySelector(selector)),
      standalone: !TRV.embed,
      infoButtonCount: document.querySelectorAll('[id="infoBtn"]').length,
      sideInfoButtonCount: document.querySelectorAll('aside.col.side #evidence #infoBtn').length,
      forbidden: document.querySelectorAll('#stage.is-expanded, #palette, .tr-paper').length,
      visible: evidence.length > 0 && evidence.every(el => {
        const style = getComputedStyle(el);
        return el.getClientRects().length > 0 && style.visibility === 'visible' && style.display !== 'none';
      })
    };
  }, screen);
  check('All 22 screen tokens match the theme', Object.keys(screen).length === 22 && !shell.mismatches.length, shell.mismatches.join(', '));
  check('The canonical lab shell is complete', !shell.missing.length, shell.missing.join(', '));
  if (shell.standalone) {
    check('The standalone lab has exactly one #infoBtn in the sidebar evidence',
      shell.infoButtonCount === 1 && shell.sideInfoButtonCount === 1,
      'infoBtn=' + shell.infoButtonCount + ', side=' + shell.sideInfoButtonCount);
  }
  check('No expanded stage, palette or paper layer', shell.forbidden === 0);
  check('All sidebar evidence boxes are visible', shell.visible);

  await page.locator('#infoBtn').click();
  check('The drawer opens with the lab inert', await page.evaluate(() => {
    const app = document.querySelector('#app');
    return !document.querySelector('#drawer').hidden && app.inert && app.getAttribute('aria-hidden') === 'true' &&
      document.activeElement === document.querySelector('#closeInfo');
  }));
  check('The sheet is centered on both axes and at most 760 px wide plus borders', await page.locator('.drawer .sheet').evaluate(el => {
    const r = el.getBoundingClientRect();
    return Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 &&
      Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4 && r.width > 0 && r.width <= 760 + 2;
  }));
  await page.keyboard.press('Shift+Tab');
  check('Shift+Tab wraps to the last visible drawer link', await page.locator('#drawer a[href]:visible').last()
    .evaluate(el => el === document.activeElement));
  await page.keyboard.press('Tab');
  check('Tab wraps to the close button', await page.locator('#closeInfo').evaluate(el => el === document.activeElement));
  await page.keyboard.press('Escape');
  check('Escape closes the drawer and restores the lab and opener', await page.evaluate(() => {
    const app = document.querySelector('#app');
    return document.querySelector('#drawer').hidden && !app.inert && !app.hasAttribute('aria-hidden') &&
      document.activeElement === document.querySelector('#infoBtn');
  }));
}

const BOOK = 'quantum-geometry';
const ID = 'chairtile64-parallel-execution-vs-turing-tape-time-sandbox';
const FREE = 'tape-pseudo-time-vs-u64-swar-lightcone';
const WALLS = 'six-wall-antibleed-384-stencil';
const MAZE = 'bit21-cutvertex-pinhole-maze-11vs704';
const THROAT = 'bit42-window-shift-pext-pdep-throat';
const HALT = 'xor-fixedpoint-halt-and-active-wavefront';
const PRESETS = [FREE, WALLS, MAZE, THROAT, HALT];
const WALL_MASKS = [
  '+X 0x7777777777777777 · 48', '−X 0xEEEEEEEEEEEEEEEE · 48',
  '+Y 0x0FFF0FFF0FFF0FFF · 48', '−Y 0xFFF0FFF0FFF0FFF0 · 48', '+Z 0x0000FFFFFFFFFFFF · 48',
].join('\n');
const WINDOW_SHIFT = '0x0000000000330033 << 42\n= 0xCC00CC0000000000\n2 × 21 = 42 · {42, 43, 46, 47, 58, 59, 62, 63}';
const T = await session();
const { page, check } = T;
page.setDefaultTimeout(5000);
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const choose = (attribute, value) => page.locator('[data-' + attribute + '="' + value + '"]').click();
const activePreset = () => page.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset');
const readouts = (p = page) => p.locator('#readouts dd').allTextContents();
const scrub = (fraction) => page.locator('#lam').fill(String(fraction));
const text = (selector) => page.locator(selector).textContent();
const captions = () => page.locator('.lane-caption').allTextContents();

async function overlayText(target) {
  return target.locator('canvas.solid-overlay').evaluate(canvas => {
    const ctx = canvas.getContext('2d');
    const original = ctx.fillText;
    const labels = [];
    ctx.fillText = (...args) => {
      labels.push(args[0]);
      original.apply(ctx, args);
    };
    try { TRV.kit.flush(); } finally { ctx.fillText = original; }
    return labels;
  });
}

async function checkTapeLabels(target, label) {
  const labels = await overlayText(target);
  equal(label + ' shows the tape digits, landmarks and head address', [
    labels.filter(s => s === '1').length, labels.filter(s => s.startsWith('bit ')).sort(),
  ], [64, ['bit 21', 'bit 42', 'bit 58']]);
}

// Observe one real renderer pass. Keep all checks independent of the view model.
async function geometry() {
  await settle(page);
  return page.evaluate(() => {
    const sc = TRV.solids[0];
    const calls = { bead: [], ring: [], tube: [], poly: [], arrow: [], fan: [] };
    const original = {};
    for (const name of Object.keys(calls)) {
      original[name] = sc[name];
      sc[name] = (...args) => {
        calls[name].push(args);
        return original[name](...args);
      };
    }
    try { TRV.kit.flush(); } finally { Object.assign(sc, original); }
    const slots = calls.poly.filter(([id]) => id.startsWith('tape-'))
      .flatMap(([, mesh]) => mesh.vertices.filter((_, i) => i % 8 === 0).map(v => sc.p(v).map(Math.round)));
    const field = calls.bead.filter(([, s]) => s.key?.startsWith('field'));
    const levels = [0, 1, 2].map(k => [...new Set(field.map(([v]) => v[k]))].sort((a, b) => a - b));
    const window = calls.fan.flatMap(([corners]) => corners);
    return {
      tape: [new Set(slots.map(p => p[0])).size, new Set(slots.map(p => p[1])).size],
      shape: levels.map(l => l.length),
      portals: calls.ring.map(([v]) => levels.map((l, k) => l.indexOf(v[k]))),
      window: field.flatMap(([v], i) => v.every((x, k) => window.some(p => p[k] < x) && window.some(p => p[k] > x)) ? [i] : []),
      shells: calls.tube.filter(([key]) => key.startsWith('shell-')).length,
      walls: field.filter(([, s]) => s.color === TRV.palette.magenta).length,
      reached: field.filter(([, s]) => [TRV.palette.ink, TRV.palette.cyan].includes(s.color)).length,
      child: calls.bead.filter(([, s]) => s.key?.startsWith('child')).length,
      returned: calls.arrow.some(([, to]) => calls.bead.some(([v, s]) => s.key === 'parent42' && v === to)),
    };
  });
}

async function exactChecks() {
  equal('Free light cone reaches the three Manhattan milestones in 9 rounds and 576 cell steps', await readouts(), [
    '9 / 576', 'π(i) = (13i + 7) mod 64\nbit 58 = (2, 2, 3)',
    'bit 21 → tick 3\nbit 42 → tick 6\nbit 63 → tick 9', '0xFFFFFFFFFFFFFFFF · 64/64',
    'XOR remainder 0x00 · +1 / +64',
  ]);
  for (const [fraction, tape, field] of [[0, 0, 0], [0.11, 63, 1], [0.112, 64, 1], [0.114, 65, 2], [1, 576, 9]]) {
    await scrub(fraction);
    equal('Free light cone advances around the first sweep boundary at ' + fraction, await captions(),
      ['Tape · ' + tape + '/576', 'Field · ' + field + '/9']);
  }
  const traces = await page.evaluate(() => {
    const { free, maze } = window.__VIZ_API__.audit;
    return [free, maze.open, maze.closed].map(({ parallel, tape }) => ({
      field: parallel.words.map(word => word.toString(16)),
      tape: tape.words.slice(0, tape.steps + 1)
        .filter((_, step) => step % 64 === 0).map(word => word.toString(16)),
    }));
  });
  for (const [i, label] of ['Free light cone', 'Open maze', 'Closed maze'].entries()) {
    equal(label + ' tape and field commit equal words at every full sweep', traces[i].tape, traces[i].field);
  }
  equal('All three races have the expected round counts and committed endpoints',
    traces.map(({ tape }) => [tape.length - 1, tape.at(-1)]),
    [[9, 'ffffffffffffffff'], [11, 'fffffff0f02fff0f'], [4, 'f000f']]);
  const tapeOrder = await page.evaluate(() => window.__VIZ_API__.audit.tapeOrder);
  equal('The address permutation matches pi(i) = (13i + 7) mod 64 at every slot', tapeOrder,
    Array.from({ length: 64 }, (_, i) => (13 * i + 7) % 64));
  await scrub(0);
  await page.locator('#scrubHandle').press('ArrowRight');
  equal('The first keyboard step exposes the expected address-map head', (await readouts())[1],
    'π(i) = (13i + 7) mod 64\nbit 7 = (3, 1, 0)');

  await page.locator('#step').click();
  equal('One more visit advances one slot in tape order', [await captions(), (await readouts())[1]],
    [['Tape · 2/576', 'Field · 1/9'], 'π(i) = (13i + 7) mod 64\nbit 20 = (0, 1, 1)']);
  await scrub(1);
  const field = await geometry();
  await checkTapeLabels(page, 'Free light cone lab');
  equal('The tape has one row and the lattice has four levels on each axis', [field.tape, field.shape], [[64, 1], [4, 4, 4]]);
  equal('Both rings, the eight-bit corner and the eight non-degenerate shell outlines are drawn',
    [field.portals, field.window, field.shells], [[[1, 1, 1], [2, 2, 2]], [42, 43, 46, 47, 58, 59, 62, 63], 8]);
  const visual = await page.evaluate(() => {
    const cv = document.getElementById('frontier');
    const pixels = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
    return { plotPixels: pixels.filter((v, i) => i % 4 === 3 && v > 220).length, stageWidth: document.getElementById('cv').clientWidth };
  });
  check('The 64-cell tape and lattice have a visible frontier strip', visual.plotPixels > 20 && visual.stageWidth > 200, JSON.stringify(visual));
  await choose('preset', WALLS);
  equal('All six face guards account for 384 probes with 288 directed in-bounds edges', await readouts(), [
    '384 / 96 / 288', WALL_MASKS, '−Z · w >> 16 · 48 in-bounds edges', '0', '0', '15/15 · 1',
  ]);
  await scrub(0.75);
  equal('The wall scrubber reaches unsigned −Z truncation', await text('#stageSub'), 'Inspect −Z');

  await choose('preset', MAZE);
  const pinhole = page.locator('#pinhole');
  equal('The open bit 21 pinhole reaches the cul-de-sac in 11 rounds and 704 cell steps', await readouts(), [
    '11 / 704', 'π(i) = (13i + 7) mod 64\nbit 58 = (2, 2, 3)',
    'bit 21 → tick 3\nbit 42 → tick 6\nbit 11 → tick 11', '0xFFFFFFF0F02FFF0F · 49/64',
    'XOR remainder 0x00 · +1 / +64', '0x0000000F0FD000F0 · 15',
  ]);
  await pinhole.click();
  equal('Blocking only bit 21 leaves eight reachable cells and no rear arrivals', [
    await pinhole.getAttribute('aria-pressed'), await pinhole.innerText(), await readouts(),
  ], ['false', 'PINHOLE CLOSED', [
    '4 / 256', 'π(i) = (13i + 7) mod 64\nbit 58 = (2, 2, 3)',
    'bit 21 → unreached\nbit 42 → unreached\nbit 11 → unreached', '0x00000000000F000F · 8/64',
    'XOR remainder 0x00 · +1 / +64', '0x0000000F0FF000F0 · 16',
  ]]);
  const closed = await geometry();
  equal('The closed diaphragm has 16 walls and only eight reached beads',
    [closed.walls, closed.reached, await page.locator('#phases .current').allTextContents()], [16, 8, ['Blocked at eight cells']]);
  await pinhole.click();
  equal('Reopening bit 21 restores the open-maze comparison', [
    await pinhole.getAttribute('aria-pressed'), await captions(), (await readouts())[3],
  ], ['true', ['Tape · 704/704', 'Field · 11/11'], '0xFFFFFFF0F02FFF0F · 49/64']);

  await choose('preset', THROAT);
  await scrub(0.5);
  equal('The child waits before the trap tick', await overlayText(page), ['Waiting for bit 42']);
  await page.locator('#step').click();
  equal('The trap tick extracts the window byte before seeding the child', await overlayText(page), ['Extracting window byte']);
  equal('Parent–child window round-trips every byte and deposits 0xF7 after three child rounds', await readouts(), [
    WINDOW_SHIFT, '256 / 256', '6 · 0x00 → 0x01', '0x0000000000330033\n0x00000000CC00CC00',
    'r_child = 3\n0x037737FF33FF33FF', '7/8 · 0xF7\n0xCC004C0000000000', '0/56',
  ]);
  for (const [fraction, parent, child] of [
    [0.5, '0x00', '—'], [0.55, '0x01', '—'], [0.65, '0x01', '0/3 · 0x01'],
    [0.95, '0x01', '3/3 · 0xF7'], [1, '0xF7', '3/3 · 0xF7'],
  ]) {
    await scrub(fraction);
    equal('Throat scrubs from trap through writeback at ' + fraction, await captions(),
      ['Parent · ' + parent, 'Child · ' + child]);
  }
  const throat = await geometry();
  equal('Writeback shows the full child lattice returning through the parent window', [throat.child, throat.returned], [64, true]);
  const blockedSeed = await page.evaluate(() => {
    const { inflateWindowToChild64, parallelTrace } = window.__VIZ_API__.math;
    const trace = parallelTrace(0x00000000CC00CC00n, inflateWindowToChild64(0x08n));
    return [trace.words.map(word => word.toString(16)), trace.ticks];
  });
  equal('Child octant 3 suppresses its raw seed before round zero', blockedSeed, [['0'], 0]);

  await choose('preset', HALT);
  equal('Single-tile stability and the quiescent same-scale scheduler', await readouts(), [
    '1 XOR / 64 cell reads', '0x0000000000000000', '0x00 / 0x00 / 0x00',
    'u64 · 64\nAVX-512 · 512\nGPU warp · 2048', '16 bits',
  ]);
  equal('Stable tile has zero XOR remainder on stage', await text('#stageTitle'), '(next ^ curr) == 0');
  await scrub(0);
  equal('Last changing round is distinct from the fixed point', [
    await text('#stageTitle'), (await readouts())[1], (await readouts())[2],
  ], ['(next ^ curr) ≠ 0', '0x8000000000000000', '0x01 / 0x00 / 0x01']);
  await scrub(0.1);
  equal('Same-scale face inputs activate adjacent tiles', (await readouts())[2], '0x07 / 0x06 / 0x07');
  await scrub(15 / 16);
  equal('The last scheduled tile receives no face inputs and changes no cells', [
    (await readouts())[2], await text('#stageSub'), await text('#legend'),
  ], ['0x08 / 0x00 / 0x00', 'Active tiles 0x08', 'Amber · scan position. Cyan · changed cells and face inputs.']);
  const receivingWords = await page.evaluate(() => window.__VIZ_API__.audit.tiles
    .map(frame => frame.words.map(word => word.toString(16))));
  equal('The first east and south face deliveries light bits 12 and 3', receivingWords[1].slice(1),
    ['1000', '8', '0']);
  // A single global grid gives the expected voxel at every round, independent of face masks and shifts.
  const expectedWords = Array.from({ length: 14 }, (_, round) =>
    [[0, 0], [4, 0], [0, 4], [4, 4]].map(([originX, originY]) => {
      let word = 0n;
      for (let z = 0; z < 4; z++) {
        for (let y = 0; y < 4; y++) {
          for (let x = 0; x < 4; x++) {
            const distance = Math.abs(originX + x - 3) + Math.abs(originY + y - 3) + z;
            if (distance <= round) word |= 1n << BigInt(x + 4 * y + 16 * z);
          }
        }
      }
      return word.toString(16);
    }));
  equal('All scheduled tile words agree with the global wavefront across both shared axes',
    receivingWords, expectedWords);
  const faceTransfers = await page.evaluate(() => {
    const { audit, math } = window.__VIZ_API__;
    return audit.walls.walls.slice(0, 4).map(wall => Array.from({ length: 64 }, (_, i) =>
      math.transferFace(1n << BigInt(i), wall).toString(16)));
  });
  for (const [direction, axis, from, to] of [
    ['+X', 0, 3, 0], ['−X', 0, 0, 3], ['+Y', 1, 3, 0], ['−Y', 1, 0, 3],
  ]) {
    const expected = Array.from({ length: 64 }, (_, i) => {
      const cell = [i % 4, Math.floor(i / 4) % 4, Math.floor(i / 16)];
      if (cell[axis] !== from) return '0';
      cell[axis] = to;
      const [x, y, z] = cell;
      return (1n << BigInt(x + 4 * y + 16 * z)).toString(16);
    });
    equal(direction + ' sends every face slot to its opposite coordinate', faceTransfers.shift(), expected);
  }
}

async function controlChecks(label, lang) {
  equal(label + ' starts on the free light cone with all five presets', [
    await page.locator('html').getAttribute('lang'),
    await page.locator('[data-preset]').evaluateAll(buttons => buttons.map(button => button.dataset.preset)),
    await activePreset(),
  ], [lang === 'zh' ? 'zh-CN' : 'en', PRESETS, FREE]);
  const model = page.locator('#model');
  for (const preset of PRESETS) {
    await choose('preset', preset);
    equal(label + ' opens ' + preset + ' in NUM', [await activePreset(), await model.isVisible()], [preset, false]);
    const values = await readouts();
    equal(label + ' concise measurements for ' + preset, [
      await page.locator('#readouts .key').count(), await page.locator('#readouts > :not(.key)').count() <= 6
    ], [1, true]);
    await choose('lens', 'model');
    equal(label + ' MODEL retains exact readouts for ' + preset, [await model.isVisible(), await readouts()], [true, values]);
    await choose('lens', 'num');
    equal(label + ' restores NUM for ' + preset, [await model.isVisible(),
      await page.locator('[data-lens="num"]').getAttribute('aria-pressed')], [false, 'true']);
    await settle(page);
    const pixels = await solidPixels(page);
    check(label + ' draws a lit solid for ' + preset, pixels && pixels.share > 0.01 && pixels.spread > 0.01, JSON.stringify(pixels));
  }
  equal(label + ' names changed cells and face inputs in the scheduler legend', await text('#legend'),
    lang === 'zh' ? '琥珀色：扫描格。青色：变化格与面输入。' : 'Amber · scan position. Cyan · changed cells and face inputs.');

  await choose('preset', MAZE);
  const pinhole = page.locator('#pinhole');
  equal(label + ' names the open pinhole', await pinhole.innerText(), lang === 'zh' ? '针孔开启' : 'PINHOLE OPEN');
  await pinhole.click();
  equal(label + ' closes the pinhole', [await pinhole.innerText(), (await readouts())[3]],
    [lang === 'zh' ? '针孔关闭' : 'PINHOLE CLOSED', '0x00000000000F000F · 8/64']);
  const target = lang === 'zh' ? 'en' : 'zh';
  await choose('lang-set', target);
  equal(label + ' language switch retains the maze and closed pinhole', [
    await activePreset(), await pinhole.getAttribute('aria-pressed'), await pinhole.innerText(),
  ], [MAZE, 'false', target === 'zh' ? '针孔关闭' : 'PINHOLE CLOSED']);
  await choose('lang-set', lang);
  await pinhole.click();

  await choose('preset', THROAT);
  await choose('lens', 'model');
  const throatModel = await text('#modelNote');
  check(label + ' distinguishes the two exchange widths', lang === 'zh' ?
    /父子.*8 位.*同尺度.*16 位/.test(throatModel) : /Parent and child.*8-bit.*Same-scale.*16 bits/.test(throatModel), throatModel);
  await choose('lens', 'num');

  await choose('preset', FREE);
  await page.locator('#rew').click();
  equal(label + ' rewind resets readouts', await captions(), lang === 'zh' ?
    ['纸带 · 0/576', '并行 · 0/9'] : ['Tape · 0/576', 'Field · 0/9']);
  const handle = page.locator('#scrubHandle');
  await handle.press('ArrowRight');
  equal(label + ' amber scrubber accepts keyboard input', await captions(), lang === 'zh' ?
    ['纸带 · 1/576', '并行 · 1/9'] : ['Tape · 1/576', 'Field · 1/9']);
  check(label + ' transport plays', await playsAfter(page, () => page.locator('#play').click()));
  await page.locator('#rew').click();
  equal(label + ' rewind pauses playback', await page.locator('#play').getAttribute('aria-pressed'), 'false');

  await page.locator('#infoBtn').click();
  const drawer = page.locator('#drawer');
  check(label + ' theory dialog mirrors visible evidence without duplicate IDs', await page.evaluate(() => {
    const side = [...document.querySelectorAll('#evidence .lean')];
    const dialog = document.querySelector('#drawer .sheet[role="dialog"]');
    const copies = [...dialog.querySelectorAll('#drawerNotes .lean, #drawerEvidence .lean')];
    const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
    return dialog.checkVisibility() && new Set(ids).size === ids.length &&
      side.length === copies.length && side.every((box, i) => box.checkVisibility() &&
        box.className === copies[i].className && box.innerText === copies[i].innerText &&
        box.querySelector('a')?.href === copies[i].querySelector('a')?.href);
  }));
  const gids = await drawer.locator('[data-lean-gid]').evaluateAll(links => links.map(link => link.dataset.leanGid));
  equal(label + ' evidence drawer groups 22 distinct declarations and the OPEN boundary', [
    await drawer.isVisible(), new Set(gids).size, gids.length,
    await drawer.locator('[data-axiom-free] [data-lean-gid]').count(), await drawer.locator('.open .ok').textContent(),
  ], [true, 22, 22, 8, 'OPEN']);
  await page.keyboard.press('Escape');
  equal(label + ' dismisses the evidence drawer', await drawer.isVisible(), false);
}

async function dragScrubber() {
  await T.goto(BOOK, ID, '?lang=en');
  await scrub(0);
  await settle(page);
  const before = await page.evaluate(() => window.__VIZ_API__.getState().camera);
  const handle = await page.locator('#scrubHandle').boundingBox();
  const stage = await page.locator('#stage').boundingBox();
  const x = handle.x + handle.width / 2;
  const y = handle.y + handle.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + stage.width * 0.325, y, { steps: 4 });
  await page.mouse.up();
  const progress = Number(await page.locator('#lam').inputValue());
  check('Dragging the amber ring scrubs to half progress', Math.abs(progress - 0.5) < 0.01, String(progress));
  equal('Dragging the ring keeps the camera still', await page.evaluate(() => window.__VIZ_API__.getState().camera), before);
}

async function stillChecks(lang) {
  for (const [preset, index, expected] of [
    [FREE, 0, '9 / 576'], [WALLS, 0, '384 / 96 / 288'], [MAZE, 3, '0xFFFFFFF0F02FFF0F · 49/64'],
    [THROAT, 5, '7/8 · 0xF7\n0xCC004C0000000000'], [HALT, 1, '0x0000000000000000'],
  ]) {
    const still = await openStill(T, BOOK, ID, preset, lang);
    try {
      equal(lang + ' still shows the captioned result for ' + preset, (await readouts(still))[index], expected);
      if (preset === FREE) await checkTapeLabels(still, lang + ' still');
    } finally {
      await still.context().close();
    }
  }
}

try {
  await T.goto(BOOK, ID, '?lang=en');
  await shellChecks();
  await exactChecks();
  if (T.results.every(result => result.ok)) {
    const citations = vizCitations(resolveBook(BOOK), ID);
    for (const lang of ['zh', 'en']) {
      const frames = citations.filter(citation => citation.lang === lang && citation.preset === null);
      equal(lang + ' publishes both chapter and A196 full lab embeds',
        frames.map(frame => frame.height).sort((a, b) => a - b), [600, 620]);
    }
    await dragScrubber();
    const cover = await T.open(BOOK, ID, '?thumb=1', { viewport: { width: 1280, height: 720 } });
    try {
      await cover.evaluate(() => window.TRV_THUMB());
      equal('The cover paints no canvas labels or tape digits', await overlayText(cover), []);
    } finally {
      await cover.context().close();
    }
    await stageFirstChecks(T, BOOK, ID, { solid: true });
    for (const [size, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
      await page.setViewportSize({ width, height });
      for (const lang of ['zh', 'en']) {
        await T.goto(BOOK, ID, '?lang=' + lang);
        await controlChecks(size + ' ' + lang, lang);
        await T.goto(BOOK, ID, '?embed=1&lang=' + lang);
        await choose('tour', 'next');
        equal(size + ' ' + lang + ' embedded tour moves to face guards', await activePreset(), WALLS);
        await choose('tour', 'prev');
        equal(size + ' ' + lang + ' embedded tour returns to the light cone', await activePreset(), FREE);
      }
    }
    for (const lang of ['zh', 'en']) await stillChecks(lang);
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no browser console, page, request or HTTP errors', T.errors, []);
  await T.finish();
}
