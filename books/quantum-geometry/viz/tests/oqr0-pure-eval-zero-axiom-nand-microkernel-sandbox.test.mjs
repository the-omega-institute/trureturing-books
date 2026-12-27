import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { openStill, playsAfter, session, settle, solidPixels, stageFirstChecks, until } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'oqr0-pure-eval-zero-axiom-nand-microkernel-sandbox';
const PRESETS = [
  'u64-six-basis-64state-truth-cube',
  'pure-eval-modus-ponens-emergence',
  'evalmerge6-ctz3-counterexample-hunter',
  'posit-x-64bit-carrysave-zipper-128evals',
  'three-gen-tcb-mm0-drat-vs-oqr0',
];
const BASIS_WORDS = [
  '0xAAAAAAAAAAAAAAAA', '0xCCCCCCCCCCCCCCCC', '0xF0F0F0F0F0F0F0F0',
  '0xFF00FF00FF00FF00', '0xFFFF0000FFFF0000', '0xFFFFFFFF00000000',
];
const ZERO = '0x0000000000000000';
const ONES = '0xFFFFFFFFFFFFFFFF';
const { screen } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));

const T = await session();
const { page, check } = T;
page.setDefaultTimeout(5000);
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const text = (selector) => page.locator(selector).textContent();
async function readouts(p = page) {
  const rows = await p.locator('#readouts dd').allTextContents();
  const extra = await p.locator('#ledger span').allTextContents();
  const card = PRESETS.indexOf(await p.evaluate(() => window.__VIZ_API__.getState().preset));
  if (card === 0) rows.splice(1, 0, ...extra);
  if (card === 1) rows.splice(5, 0, ...extra);
  if (card === 2) rows.push(...extra);
  if (card === 3) {
    rows.splice(1, 0, extra[0]);
    rows.splice(5, 0, extra[1]);
    rows.push(...extra.slice(2));
  }
  if (card === 4) return [...extra, rows[5]];
  return rows;
}
const press = (selector) => page.locator(selector).click();
const preset = (i) => press('[data-preset="' + PRESETS[i] + '"]');
const selectedPreset = () => page.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset');
const scrub = (tick) => page.locator('#timeline').fill(String(tick));
const choose = (selector, value) => page.locator(selector).selectOption(String(value));

function sliceWords(first) {
  // Scalar addition gives the expected sum and outgoing carry bits at each lane.
  const words = [0n, 0n, 0n];
  for (let lane = 0; lane < 64; lane++) {
    const inputs = first ? 3 : 5;
    let sum = 0;
    for (let bit = 0; bit < inputs; bit++) sum += (lane >> bit) & 1;
    for (let bit = 0; bit < 3; bit++) {
      if ((sum >> bit) & 1) words[bit] |= 1n << BigInt(lane);
    }
  }
  return words.map((word, i) => ['sum', 'sx', 'sa'][i] + ' · 0x' +
    word.toString(16).toUpperCase().padStart(16, '0') + '\nΔ = ' + ZERO).join('\n');
}

async function exactChecks() {
  await T.goto(BOOK, ID, '?lang=en');
  // Inspect the actual rendered polygons, independently of the readout words.
  await page.evaluate(() => {
    const scene = TRV.solids[0], draw = scene.poly;
    scene.poly = (key, mesh, style) => {
      if (key === 'states') {
        window.crystal = Array.from({length:64}, (_, m) => {
          const vertices = mesh.vertices.slice(m*12, m*12+12);
          const point = [0,1,2].map(j => vertices.reduce((s,p) => s+p[j], 0)/12);
          return {point, xy:scene.p(point), color:style.colors[14*m]};
        });
      }
      return draw(key, mesh, style);
    };
  });
  equal('six basis words have distinct columns and 32 set bits each', (await readouts()).slice(0, 2), [
    '64/64', BASIS_WORDS.map((word, i) => 'B' + i + ' = ' + word + ' · 32').join('\n'),
  ]);
  for (const [i, word] of [...BASIS_WORDS, '0x7777777777777777'].entries()) {
    await choose('#basis', i);
    await settle(page);
    const sites = await page.evaluate(() => window.crystal);
    equal('crystal assigns each lit lane for basis ' + i, sites.map(s => s.color === screen.cyan),
      sites.map((_, m) => i === 6 ? m % 4 !== 3 : Math.floor(m / 2**i) % 2 === 1));
    if (i === 0) {
      const step = sites[1].point[0] - sites[0].point[0];
      check('three pairs of input bits address a 4 × 4 × 4 crystal',
        step > 0 && sites.every((s,m) => s.point.every((v,j) =>
          Math.abs((v-sites[0].point[j])/step - Math.floor(m/4**j)%4) < 1e-8)));
      const box = await page.locator('#cv').boundingBox();
      await page.mouse.click(box.x + sites[0].xy[0], box.y + sites[0].xy[1]);
      await settle(page);
      equal('clicking the zero site selects lane 0',await page.locator('#lane').inputValue(),'0');
      await choose('#lane',63);
      await settle(page);
      equal('lane picker exposes all six coordinates', await text('#laneValue'), 'B₅…B₀ = 111111 · u64[63] = 1');
    }
    equal('basis picker evaluates word ' + i, [(await readouts())[2], await text('#tick')],
      [word + ' · popcount = ' + (i === 6 ? 48 : 32), i + ' / 6']);
  }

  await preset(1);
  equal('Modus Ponens merges the tautology and implication with two NAND gates per stage', await readouts(), [
    '0', ONES, BASIS_WORDS[0],
    'repr(P) = repr(Const1) = 1\nrepr(P → Q) = repr(Q) = 3',
    'Per stage: 1 wire for a nonconstant, empty 0-wire cut for a constant',
    'Q = 0 · ' + ZERO + '\nQ = 1 · ' + ONES, '2 + 2 = 4',
  ]);
  await press('#reset');
  equal('Modus Ponens resets before either merge', await text('#stagePhase'), '0 / 2 · stages');
  await press('#step');
  equal('Modus Ponens steps to the tautology merge', await text('#stagePhase'), '1 / 2 · stages');
  await page.keyboard.press('s');
  equal('Modus Ponens steps to the implication merge', await text('#stagePhase'), '2 / 2 · stages');

  await preset(2);
  await settle(page);
  equal('all 16 repeated OR/XOR disagreements are red',await page.evaluate(() =>
    window.crystal.flatMap(({color},i) => color === TRV.css('--warn') ? [i] : [])),
    Array.from({length:16},(_,i) => i*4+3));
  const spotlight = () => page.evaluate(() => {
    const scene = TRV.solids[0], [x,y] = window.crystal[3].xy;
    const overlay = scene.overlay();
    const alpha = overlay.getContext('2d').getImageData(x*overlay.width/overlay.clientWidth,
      y*overlay.height/overlay.clientHeight,1,1).data[3];
    return [Math.floor(scene.hitAt(x,y).face / 14), alpha > 0, document.querySelector('#stageAudit').textContent];
  });
  const witness = 'ctz(Δ) = 3 · (c₀, c₁) = (1, 1)';
  equal('the visible first counterexample is lit', await spotlight(), [3,true,witness]);
  const box = await page.locator('#stage').boundingBox();
  await page.mouse.move(box.x + 310, box.y + 270);
  await page.mouse.down();
  await page.mouse.move(box.x + 171, box.y + 242);
  await page.mouse.up();
  await settle(page);
  equal('orbit hides lane 3 behind lane 0 without painting lane 0 as a fault', await spotlight(), [0,false,witness]);
  await press('#reset');
  await settle(page);
  equal('returning to the initial view restores the spotlight', await spotlight(), [3,true,witness]);
  equal('OR versus XOR exposes the lowest cut counterexample', (await readouts()).slice(0, 8), [
    'Merge rejected · 48/64', '2 / 6', '0xEEEEEEEEEEEEEEEE', '0x6666666666666666',
    '0x8888888888888888', '3 · 0b11', '(c₀, c₁) = (1, 1)',
    'The circuit also fails if primary inputs realize the assignment. Here c₀ and c₁ are primary inputs.',
  ]);
  await press('#fault');
  equal('fault toggle merges equivalent OR cones', (await readouts()).slice(0, 8), [
    'Merged · 64/64', '2 / 6', '0xEEEEEEEEEEEEEEEE', '0xEEEEEEEEEEEEEEEE', ZERO, '—', '—', '—',
  ]);
  const guard = page.locator('#guard');
  await guard.press('Space');
  equal('Space activates the focused seven-wire button and leaves the clock stopped', [
    await guard.getAttribute('aria-pressed'), await guard.evaluate(button => button === document.activeElement),
    await page.locator('#play').getAttribute('aria-pressed'),
  ], ['true', true, 'false']);
  equal('the seven-wire guard rejects before reading any evaluated words', (await readouts()).slice(0, 8),
    ['Rejected · 7 > 6', '7 / 6', '—', '—', '—', '—', '—', '—']);
  await press('#fault');
  equal('the guard still rejects with the fault active', (await readouts())[0], 'Rejected · 7 > 6');
  await guard.press('Enter');
  equal('reopening the legal cut restores the ctz witness', (await readouts())[5], '3 · 0b11');

  await preset(3);
  await page.evaluate(() => {
    const plot = TRV.kit.plot;
    TRV.kit.plot = (canvas, opts) => {
      const graph = plot(canvas, opts);
      if (canvas !== TRV.solids[0].overlay()) return graph;
      const dot = graph.dot, poly = graph.poly, label = graph.text;
      const glyphs = window.overview = {reps:0, fans:0, verdict:''};
      graph.dot = (...args) => { glyphs.reps++; return dot(...args); };
      graph.poly = (...args) => {
        if (args[0][1][1] < graph.H / 2) glyphs.fans++;
        return poly(...args);
      };
      graph.text = (...args) => { glyphs.verdict = args[2]; return label(...args); };
      return graph;
    };
  });
  for (const [width, expected] of [
    [64, ['66/66', '192 inputs · 2^192\n6277101735386680763835789423207666416102355444464034512896',
      '3,840 / 4,034', '128 calls · 2 / slice']],
    [6, ['8/8', '18 inputs · 2^18 = 262,144', '360 / 380', '12 calls · 2 / slice']],
  ]) {
    await choose('#width', width);
    const rows = await readouts();
    equal('W = ' + width + ' exact verification ledger', rows.slice(0, 4),
      ['0/' + (width+2), expected[1], expected[2] + '\n23 + 23 + 14 = 60 / slice', expected[3]]);
    equal('W = ' + width + ' widened identity and carry retention', [await text('#equation'), ...rows.slice(6)],
      ['A + B + C = R + Q_wide', '14 NAND · (sxᵢ, saᵢ)\ni = 0: 3 wires · i ≥ 1: 5 wires',
        'Q_wide · retains q_' + width + ' · ' + (width + 1) + ' bits',
        ...(width === 64 ? ['Q = Q_wide mod 2^64\n(A + B + C) mod 2^64 = (R + Q) mod 2^64'] : [])]);
    equal('W = ' + width + ' first slice binds three inputs on each side',
      [rows[4], rows[5], await text('#tick')],
      ['i = 0 · 3 wires · LHS\nw2, w3, w4', 'LHS check pending', '0 / ' + (2 * width)]);
    for (const [tick, slice, side] of [[0,0,'LHS'], [1,0,'LHS'], [2, 0, 'RHS'], [3, 1, 'LHS'],
      [width,width/2-1,'RHS'],[2*width-1,width-1,'LHS'],[2 * width, width - 1, 'RHS']]) {
      await scrub(tick);
      await settle(page);
      const current = await readouts();
      const wires = slice === 0 ? 3 : 5;
      const complete = Math.floor(tick / 2);
      equal('W = ' + width + ' completed pairs and pending cones after ' + tick + ' checks',
        [current[0], ...await page.evaluate(() => {
          const {reps, fans, verdict} = window.overview;
          return [reps, fans, verdict.startsWith('Δ = 0'), TRV.solids[0].marks().some(m => m.key === 'merged')];
        })], [complete === width ? expected[0] : complete+'/'+(width+2),
          complete,2*(width-complete),tick>0,tick>0]);
      equal('cut and NAND cones at call ' + tick,await page.evaluate(() => {
        const keys = TRV.solids[0].marks().map(m => m.key);
        return ['wire-', 'cone-0-', 'cone-1-', 'cone-2-'].map(prefix => keys.filter(k => k.startsWith(prefix)).length);
      }),[wires,23,14,23]);
      equal('zipper progress labels match the active slice',await text('#expression'),
        'Slice ' + (slice+1) + '/' + width + ' · ' + tick + '/' + (2*width) + ' checks · ' + (60*width).toLocaleString('en-US') + ' NAND');
      equal('W = ' + width + ' timeline cut at call ' + tick,
        [current[4].split('\n')[0], current[4].split('\n')[1].split(', ').length, current[5], await text('#tick')],
        ['i = ' + slice + ' · ' + wires + ' wires · ' + side, wires, tick ? sliceWords(slice === 0) : 'LHS check pending', tick + ' / ' + (2 * width)]);
    }
  }

  await preset(4);
  equal('TCB gives zero supplied domain axioms and names the remaining trust boundary',
    await page.locator('#readouts.ro dd').allTextContents(), ['0', 'Check a proof against a theory',
      'Check a CNF refutation', 'Evaluate all cut assignments', 'Circuit spec, input binding, evaluator', 'MODEL · ARGUED']);
  equal('TCB distinguishes the supplied proof theory, CNF encoder, certificate checker and Boolean evaluator', await readouts(), [
    'Checks definition unfolding and axiom and theorem applications against a supplied theory.',
    'Generates Tseitin clauses from the circuit. A circuit conclusion depends on correct encoding.',
    'Checks the supplied CNF and refutation certificate, validating RUP / RAT additions and processing deletions.',
    'Evaluates directly on B₀…B₅ with NAND64 under the stated Boolean circuit semantics. EvalMerge6 merges equivalent wires on legal cuts.',
    '0 supplied domain axioms. Trusts the circuit specification, input binding and evaluator implementation.',
    'MODEL · ARGUED',
  ]);
}

async function playbackChecks() {
  const query = '?embed=1&lang=en&preset=' + PRESETS[0];
  const cited = await T.newPage();
  try {
    await cited.setViewportSize({width:740,height:500});
    await cited.addInitScript(() => {
      document.addEventListener('readystatechange', () => {
        if (document.readyState === 'interactive') document.querySelector('#stage').style.transform = 'translateY(200vh)';
      });
    });
    await T.goto(BOOK,ID,query,cited);
    await settle(cited);
    equal('offscreen citation waits at the first basis', await cited.evaluate(() => {
      const {playing, tick} = window.__VIZ_API__.getState();
      return [playing,tick];
    }), [false,0]);
    await cited.evaluate(() => {
      const scene = TRV.solids[0], draw = scene.poly;
      window.phases = [];
      scene.poly = (key,mesh,style) => {
        if (key === 'states' && window.__VIZ_API__.getState().tick === 6) {
          const colors = style.colors.filter((_,i) => i%14 === 0);
          const phase = colors.map(c => c === TRV.css('--cyan') ? '1' : c === TRV.css('--violet') ? 'v' : '0').join('');
          if (window.phases.at(-1) !== phase) window.phases.push(phase);
        }
        return draw(key,mesh,style);
      };
    });
    check('the cited cube plays on entry',await playsAfter(cited, () =>
      cited.locator('#stage').evaluate(el => { el.style.transform = ''; })));
    // Observe the actual sequence. settle() here would skip the transient intersection.
    check('clock reaches the NAND complement',await until(cited, () => window.phases.length >= 2));
    equal('one pulse marks the 16 intersections, then lights all other lanes',
      await cited.evaluate(() => window.phases), ['000v'.repeat(16),'111v'.repeat(16)]);
  } finally { await cited.close(); }
  const reduced = await T.open(BOOK,ID,query,{reducedMotion:'reduce'});
  try {
    await settle(reduced);
    equal('reduced motion opens the citation on the paused NAND result',await reduced.evaluate(() => {
      const {playing,tick} = window.__VIZ_API__.getState();
      return [playing,tick];
    }),[false,6]);
  } finally { await reduced.context().close(); }
}

async function stillChecks(lang) {
  const en = lang === 'en';
  const frames = [
    {
      tick: 6,
      audit: (en ? 'Distinct columns ' : '独立列 ') + '64/64 · popcount = 48',
      readouts: { 1: BASIS_WORDS.map((word, i) => 'B' + i + ' = ' + word + ' · 32').join('\n'), 3: '0x7777777777777777' },
    },
    {
      tick: 2,
      audit: en ? '2 NAND gates per stage · 1 wire nonconstant / 0 wires constant' : '每阶段 2 枚 NAND 门 · 非常量 1 线 / 常量 0 线',
      readouts: { 1: ONES, 2: BASIS_WORDS[0], 3: 'repr(P) = repr(Const1) = 1\nrepr(P → Q) = repr(Q) = 3' },
    },
    {
      tick: 3,
      audit: 'ctz(Δ) = 3 · (c₀, c₁) = (1, 1)',
      readouts: { 1: '2 / 6', 2: '0xEEEEEEEEEEEEEEEE', 3: '0x6666666666666666', 4: '0x8888888888888888', 5: '3 · 0b11' },
    },
    {
      tick: 128,
      audit: en ? '192 inputs · 2^192 · 3,840 NAND · 4,034 nodes · 128 evals · 66/66' : '192 线 · 2^192 · 3,840 NAND · 4,034 节点 · 128 次求值 · 66/66',
      phase: en ? 'W = 64 · i = 63 · RHS · 5 wires' : 'W = 64 · i = 63 · RHS · 5 线',
      readouts: { 5: sliceWords(false) },
    },
    {
      tick: 3,
      audit: en ? 'OQR-0 · 0 supplied domain axioms' : 'OQR-0 · 0 条给定领域公理',
      readouts: { 4: en ? '0 supplied domain axioms. Trusts the circuit specification, input binding and evaluator implementation.' :
        '0 条给定领域公理。信任电路规格、输入绑定和求值器实现。', 5: 'MODEL · ARGUED' },
    },
  ];
  for (const [i, id] of PRESETS.entries()) {
    const still = await openStill(T, BOOK, ID, id, lang);
    try {
      const { tick, audit, phase, readouts: expected } = frames[i];
      const [actualTick, playing] = await still.evaluate(() => {
        const state = window.__VIZ_API__.getState();
        return [state.tick, state.playing];
      });
      const rows = await readouts(still);
      equal(lang + ' still shows the captioned result for ' + id, [
        await still.locator('html').getAttribute('lang'), actualTick, playing,
        await still.locator('#stageAudit').textContent(),
        ...(phase ? [await still.locator('#stagePhase').textContent()] : []),
        ...Object.keys(expected).map(row => rows[row]),
      ], [en ? 'en' : 'zh-CN', tick, false, audit, ...(phase ? [phase] : []), ...Object.values(expected)]);
    } finally {
      await still.context().close();
    }

    await T.goto(BOOK, ID, '?lang=' + lang + '&preset=' + id);
    equal(lang + ' full-screen link opens the paused telling frame for ' + id, await page.evaluate(() => {
      const { preset, tick, playing } = window.__VIZ_API__.getState();
      return [preset, tick, playing];
    }), [id, frames[i].tick, false]);
  }
}

async function controlChecks(lang) {
  const en = lang === 'en';
  await T.goto(BOOK, ID, '?lang=' + lang);
  equal(lang + ' opens with all five cards', [
    await page.locator('html').getAttribute('lang'),
    await page.locator('[data-preset]').evaluateAll(buttons => buttons.map(button => button.dataset.preset)),
    await selectedPreset(),
  ], [en ? 'en' : 'zh-CN', PRESETS, PRESETS[0]]);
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
  check('The lab is in standalone mode', await page.evaluate(() => !TRV.embed));
  equal('The standalone lab has exactly one #infoBtn', await page.locator('[id="infoBtn"]').count(), 1);
  equal('The theory button is in the sidebar evidence panel', await page.locator('aside.col.side #evidence #infoBtn').count(), 1);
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
  for (const [i, id] of PRESETS.entries()) {
    await preset(i);
    equal(lang + ' selects ' + id, await selectedPreset(), id);
    await settle(page);
    const pixels = await solidPixels(page);
    check(lang + ' draws a shaded canvas for ' + id,
      pixels && pixels.share > 0.01 && pixels.spread > 0.01, JSON.stringify(pixels));
  }

  await preset(0);
  const title = en ? 'Six wires · 64-state truth cube' : '六线 · 64 态真值立方体';
  equal(lang + ' localizes the stage and readout heading',
    [await text('#stageTitle'), await page.locator('#readouts dt').first().textContent()],
    [title, en ? 'Distinct columns' : '独立列']);
  await press('[data-lang-set="' + (en ? 'zh' : 'en') + '"]');
  equal(lang + ' switches in place and preserves the selected preset',
    [await page.locator('html').getAttribute('lang'), await selectedPreset(), await text('#stageTitle')],
    [en ? 'zh-CN' : 'en', PRESETS[0], en ? '六线 · 64 态真值立方体' : 'Six wires · 64-state truth cube']);
  await press('[data-lang-set="' + lang + '"]');

  check(lang + ' play advances the timeline', await playsAfter(page, () => press('#play')));
  await press('#reset');
  equal(lang + ' reset stops playback', [await text('#tick'), await page.locator('#play').getAttribute('aria-pressed')],
    ['0 / 6', 'false']);
  const camera = () => page.evaluate(() => ({ ...TRV.solids[0].cam }));
  const initial = await camera();
  await page.evaluate(() => TRV.solids[0].view([1.4, 0.6, 1.3], 0));
  await settle(page);
  check(lang + ' rotates the camera', !isDeepStrictEqual(await camera(), initial));
  await page.locator('#resetView').press('Space');
  await settle(page);
  const restored = await camera();
  check(lang + ' resets the camera with the keyboard while keeping time at zero',
    Object.keys(initial).every(axis => Math.abs(restored[axis] - initial[axis]) < 1e-10) &&
    await page.locator('#timeline').inputValue() === '0', JSON.stringify(restored));

  await press('#infoBtn');
  const drawer = page.locator('#drawer');
  const axiomScope = await drawer.locator('#axiomScope').innerText();
  check(lang + ' attributes the eight axiom-free declarations to the pinned official measurement',
    (en ? ['pinned by this edition’s lockfile', 'official Lean declaration axiom-measurement backend', 'eight declarations marked Axiom-free'] :
      ['本版锁文件解析出的提交', 'Lean 官方声明公理测量后端', '标有「无公理」的八条声明'])
      .every(phrase => axiomScope.includes(phrase)) && axiomScope.includes('declarations[].axioms'), axiomScope);
  const chapter = readFileSync(new URL('../../' + lang + '/ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md', import.meta.url), 'utf8');
  const expectedGroups = [...chapter.matchAll(/\blean="([^"]+)"/g)].map(match => match[1].split(','));
  equal(lang + ' drawer shows the chapter’s 8 zero-axiom and 14 general GIDs in order', [
    await drawer.isVisible(),
    await drawer.locator('.open .ok').textContent(),
    ...await drawer.locator('#leanAnchors .lean').evaluateAll(boxes => [true, false].map(axiomFree =>
      boxes.filter(box => box.hasAttribute('data-axiom-free') === axiomFree).map(box => box.querySelector('a').dataset.leanGid))),
  ], [true, 'OPEN', ...expectedGroups]);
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
}

try {
  await exactChecks();
  if (T.results.every(result => result.ok)) {
    await playbackChecks();
    await stageFirstChecks(T, BOOK, ID, { solid: {preset: PRESETS[0]} });
    for (const lang of ['zh', 'en']) {
      await controlChecks(lang);
      await stillChecks(lang);
    }
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no browser console, page, request or HTTP errors', T.errors, []);
  await T.finish();
}
