import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import { openStill, playsAfter, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'oqrc-formal-computation-and-oqr64-architecture-sandbox';
const REG0 = [2, 2, 0, 1];
const STREAM = '0011001111011';
const WORD = '0x0000000000001bcc';
const VIEWS = ['TENSOR_2C2C', 'BILOCAL_Q64', 'PRIME_ZECK64', 'SUPEROP_12x5'];
const CARDS = [
  { id: 'tensor-fibers', step: 0, subtitle: '8 {macro} × 512 {micro}' },
  { id: 'qr-spacetime', step: 1, subtitle: '[1, 1, 1, 2] = [1, 1, 1, 2]' },
  { id: 'prime-zeck64', step: 0, subtitle: STREAM + ' · {bits}' },
  { id: 'posit-x', step: 42, subtitle: '64/64 · 2048 → 42' },
  { id: 'oqr64-register', step: 0, subtitle: WORD },
];
const entry = readRegistry(resolveBook(BOOK)).visualizations.find(v => v.id === ID);
const { screen, font } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const state = () => page.evaluate(() => window.__VIZ_API__.getState());
const choose = async (group, attribute, value) => {
  await page.locator(group + ' [data-' + attribute + '="' + value + '"]').click();
  await settle(page);
};
const geometry = () => page.evaluate(() => window.__VIZ_API__.geometry());
const preset = (id) => choose('#presets', 'preset', id);
const mode = (group, value) => choose(group, 'mode', value);
const readouts = () => page.locator('#readouts dd').allTextContents();
const subtitle = () => page.locator('#stageSub').textContent();
const moatProbe = () => page.locator('#probe').textContent();
const seek = async (step) => {
  await page.locator('#time').fill(String(step));
  await settle(page);
};

async function fractionalKeys() {
  await preset('prime-zeck64');
  for (const [target, t, key, next] of [
    ['#stage', 1.25, 'ArrowLeft', 0], ['#stage', 0.75, 'ArrowRight', 2],
    ['#stageHandle', 1.25, 'ArrowLeft', 0], ['#time', 0.75, 'ArrowRight', 2]
  ]) {
    const samples = await page.evaluate(t => {
      const api = window.__VIZ_API__, play = document.querySelector('#play');
      const sample = () => {
        const { step, playing, t } = api.getState();
        return [Math.round(100 * t) / 100, playing, step, document.querySelector('#time').valueAsNumber,
          document.querySelector('#stageHandle').getAttribute('aria-valuenow'), document.querySelector('#tau').textContent];
      };
      api.setStep(0);
      const raf = window.requestAnimationFrame, frames = [];
      try {
        window.requestAnimationFrame = fn => frames.push(fn);
        play.click();
        // Three steps per second, with the runtime capping each frame at 100 ms.
        const start = performance.now();
        for (const ms of t === 0.75 ? [100, 200, 250] : [100, 200, 300, 400, 1250 / 3]) {
          for (const frame of frames.splice(0)) frame(start + ms);
        }
        const running = sample();
        api.setLang('en');
        const translated = sample();
        play.click();
        api.setLang('zh');
        return [running, translated, sample()];
      } finally {
        window.requestAnimationFrame = raf;
        for (const frame of frames.splice(0)) frame(performance.now());
      }
    }, t);
    const shown = [1, 1, '1', '1 / 3'];
    equal(target + ' agrees at ' + t + ' during playback, translation and pause', samples,
      [[t, true, ...shown], [t, true, ...shown], [t, false, ...shown]]);
    await page.locator(target).press(key);
    await settle(page);
    const { step, playing } = await state();
    equal(target + ' ' + key + ' from ' + t + ' moves once from displayed step 1',
      [step, playing, await page.locator('#time').inputValue(), await page.locator('#stageHandle').getAttribute('aria-valuenow')],
      [next, false, String(next), String(next)]);
  }
}

async function exactChecks() {
  const { tensor, machine, zeck, parity, matrix, moat, register } = await page.evaluate(() => window.__VIZ_API__.audit());
  equal('tensor dimensions, rank, nullity, basis images and uniform fibers', tensor, {
    dimensions: [3, 6, 12], tiers: [8, 64, 4096], rank: 3, nullity: 9,
    basisImages: [1, 0, 0, 0, 2, 0, 0, 0, 4, 0, 0, 0],
    fiberSizes: Array(8).fill(512), total: 4096,
  });
  equal('eight uniform fibers recover all 4096 microstates', tensor.fiberSizes.reduce((sum, n) => sum + n, 0), 8 * 512);
  equal('QR machine starts with the four prime exponents', machine.reg0, REG0);
  equal('coprime rules commute, including both intermediate states',
    machine.coprime.map(({ states, final, steps }) => [states, final, steps.map(({ ratio, fired }) => [ratio, fired])]), [
      [[REG0, [1, 2, 1, 1], [1, 1, 1, 2]], [1, 1, 1, 2], [['5/2', true], ['7/3', true]]],
      [[REG0, [2, 1, 0, 2], [1, 1, 1, 2]], [1, 1, 1, 2], [['7/3', true], ['5/2', true]]],
    ]);
  equal('shared-prime rules diverge when 3/5 starts disabled',
    machine.shared.map(({ states, final, steps }) => [states, final, steps.map(({ ratio, fired }) => [ratio, fired])]), [
      [[REG0, [1, 2, 1, 1], [1, 3, 0, 1]], [1, 3, 0, 1], [['5/2', true], ['3/5', true]]],
      [[REG0, REG0, [1, 2, 1, 1]], [1, 2, 1, 1], [['3/5', false], ['5/2', true]]],
    ]);
  equal('nine carry-free addition steps conserve the exponent sum',
    [machine.addition.states, machine.addition.final, machine.addition.steps.map(({ ratio, fired }) => [ratio, fired])],
    [[[4, 5, 0], [3, 5, 1], [2, 5, 2], [1, 5, 3], [0, 5, 4], [0, 4, 5],
      [0, 3, 6], [0, 2, 7], [0, 1, 8], [0, 0, 9]], [0, 0, 9],
      [...Array(4).fill(['5/2', true]), ...Array(5).fill(['5/3', true])]]);
  equal('canonical PrimeZeck64 encoding and lossless decode', zeck, {
    input: REG0, shifted: [3, 3, 1, 2], fields: ['0011', '0011', '11', '011'],
    stream: STREAM, width: 13, payloadBits: 9, terminatorBits: 4, decoded: REG0, wordHex: '0x1bcc',
  });

  equal('parity equivalence and CNF compression counts',
    [parity.equivalent, parity.unique, parity.zero, parity.raw12, parity.extension12], [64, 32, 32, 2048, 42]);
  // The auxiliary variables encode successive prefix parities independently of the CNF implementation.
  const expectedWords = Array.from({ length: 64 }, (_, word) => {
    const bits = Array.from({ length: 6 }, (_, i) => (word >> i) & 1);
    const even = bits.reduce((sum, bit) => sum + bit, 0) % 2 === 0;
    const mask = bits.slice(1, 5).reduce((out, _, i) =>
      out + ((bits.slice(0, i + 2).reduce((sum, bit) => sum + bit, 0) % 2) << i), 0);
    return { word, even, witnesses: even ? [mask] : [] };
  });
  equal('all 64 inputs have exactly their expected prefix witness or none', parity.words, expectedWords);
  equal('row remainder preserves determinant but changes permanent', matrix,
    { A: [[1, 2], [3, 4]], U: [[1, 2], [0, -2]], multiplier: 3, det: [-2, -2], perm: [10, -2] });
  equal('planted 32-clause moat has a unique root and a strict six-neighbor trap',
    [moat.clauses.length, moat.roots, moat.trap, moat.scores[42], moat.scores[21], moat.neighbors, moat.neighbors.map(w => moat.scores[w])],
    [32, [42], 21, 32, 30, [20, 23, 17, 29, 5, 53], Array(6).fill(29)]);
  const scores = Array.from({ length: 64 }, (_, word) => {
    const assignment = (word ^ 21).toString(2).padStart(6, '0').split('').reverse();
    return moat.clauses.filter(clause => clause.some(literal => assignment[Math.abs(literal) - 1] === (literal > 0 ? '1' : '0'))).length;
  });
  equal('all moat scores agree with independent Boolean evaluation', moat.scores, scores);
  check('moat consists of 32 distinct three-variable clauses',
    moat.clauses.every(c => c.length === 3 && new Set(c.map(Math.abs)).size === 3 && c.every(l => Math.abs(l) >= 1 && Math.abs(l) <= 6)) &&
    new Set(moat.clauses.map(c => [...c].sort((a, b) => a - b).join(','))).size === 32);

  equal('four register views share one eight-byte word and round-trip losslessly', register, {
    word: WORD, byteLength: 8, zeroCopy: true,
    views: [
      { id: VIEWS[0], word: WORD, shape: [8, 8], flip: '0x00000000000027cc', transpose: '0x0101000203010202' },
      { id: VIEWS[1], word: WORD, mask: '0x8040201008040201', diagonal: '0x0000000000000200', offDiagonal: '0x00000000000019cc' },
      { id: VIEWS[2], word: WORD, stream: STREAM, exponents: REG0 },
      { id: VIEWS[3], word: WORD, rings: [3020, 1, 0, 0, 0], header: 0, macro: 4, repacked: WORD },
    ],
  });
}

async function cubeChecks() {
  // Observe the renderer inputs for a complete frame. Bind each wire's endpoints
  // to the actual bit beads in world coordinates, including highlighted wires.
  const { edges, highlights, clearance } = await page.evaluate(() => {
    const sc = TRV.solids[0];
    const { bead, line } = sc;
    const points = new Map(), lines = [];
    try {
      sc.bead = (p, s) => {
        points.set(String(p), { index: Number(s.key.slice(4)), center: sc.p(p), radius: s.r });
        bead(p, s);
      };
      sc.line = (path, style) => {
        lines.push({ path, style });
        line(path, style);
      };
      window.__VIZ_API__.renderNow();
    } finally {
      Object.assign(sc, { bead, line });
    }
    const edges = [], highlights = [];
    let clearance = Infinity;
    for (const { path, style } of lines) {
      const ends = [path[0], path.at(-1)].map(p => points.get(String(p)).index).sort((a, b) => a - b);
      edges.push(ends.join('-'));
      if (style.color === TRV.palette.magenta) highlights.push(ends.join('-'));
      for (let k = 1; k < path.length; k++) {
        const [x, y] = sc.p(path[k - 1]), [u, v] = sc.p(path[k]);
        const dx = u - x, dy = v - y;
        for (const { index, center: [cx, cy], radius } of points.values()) {
          if (ends.includes(index)) continue;
          const t = Math.min(1, Math.max(0, ((cx - x) * dx + (cy - y) * dy) / (dx * dx + dy * dy)));
          clearance = Math.min(clearance, Math.hypot(x + t * dx - cx, y + t * dy - cy) - radius - style.width / 2);
        }
      }
    }
    return { edges: edges.sort(), highlights: highlights.sort(), clearance };
  });
  const expected = [], selected = [];
  for (let a = 0; a < 64; a++) for (let b = a + 1; b < 64; b++) {
    const left = a.toString(2).padStart(6, '0'), right = b.toString(2).padStart(6, '0');
    if ([...left].filter((c, i) => c !== right[i]).length === 1) {
      expected.push(a + '-' + b);
      if (a === 42 || b === 42) selected.push(a + '-' + b);
    }
  }
  equal('truth cube draws each of the 192 one-bit edges exactly once', edges, expected.sort());
  equal('truth cube highlights only the six wires incident to 42', highlights, selected.sort());
  check('truth cube wires clear unrelated beads in the home projection', clearance > 0, String(clearance));
}

async function halfway(action, value) {
  const sample = await page.evaluate(([action, value]) => {
    const api = window.__VIZ_API__, sc = TRV.solids[0];
    const raf = window.requestAnimationFrame, frames = [];
    try {
      window.requestAnimationFrame = fn => frames.push(fn);
      api[action](value);
      const now = performance.now() + (action === 'setMode' ? 370 : 150);
      for (const frame of frames.slice()) frame(now);
      api.renderNow();
      return { ...api.geometry(), marks: sc.marks().filter(m => m.kind === 'bead') };
    } finally { window.requestAnimationFrame = raf; }
  }, [action, value]);
  await settle(page);
  return sample;
}

async function treeChecks() {
  const parents = await page.evaluate(() => {
    const sc = TRV.solids[0], { line } = sc;
    const lines = [];
    try {
      sc.line = (path, style) => { lines.push(path); line(path, style); };
      window.__VIZ_API__.renderNow();
    } finally { sc.line = line; }
    const beads = sc.marks().filter(m => m.kind === 'bead');
    const centers = Array.from({ length: 13 }, (_, i) => {
      const node = beads.slice(5 * i, 5 * i + 5);
      return [0, 1, 2].map(d => node.reduce((sum, m) => sum + m.p[d], 0) / node.length);
    });
    const identify = p => centers.findIndex(c => c.every((x, i) => Math.abs(x - p[i]) < 1e-6));
    return lines.map(path => path.map(identify)).filter(pair => pair.some(id => id >= 0));
  });
  equal('the 13 node centers form one binary tree with 12 parent links', parents,
    [[1, 0], [2, 0], [3, 1], [4, 1], [5, 2], [6, 2], [7, 3], [8, 3], [9, 4], [10, 4], [11, 5], [12, 5]]);
}

async function diagramChecks() {
  await settle(page);
  const { slices } = await geometry();
  const words = slices.flat();
  check('eight separate sheets cover exactly the first 512-state fiber', slices.length === 8 &&
    slices.every((slice, k) => slice.length === 64 && slice.every(w => w >> 9 === k)) &&
    new Set(words).size === 512 && words.every(w => (w & 0x111) === 0));
  await preset('qr-spacetime');
  const wave = await geometry();
  equal('one parallel wave with two orders and a single shared end', wave.nodes.map(n => n.values),
    [[1, 2, 1, 1], [2, 1, 0, 2], [1, 1, 1, 2], REG0]);
  check('coprime square closes spatially', wave.links.length === 4 &&
    wave.links.every(e => e.fired && e.tick === 1) &&
    isDeepStrictEqual(wave.links[1].to, wave.links[3].to));
  equal('the coprime clock commits both operations by tick one',
    [await page.locator('#time').getAttribute('max'), wave.nodes.map(n => n.tick)], ['1', [null, null, 1, 0]]);
  await seek(0);
  const waveMid = await halfway('setStep', 1);
  check('both rules travel together through both paths of the square',
    waveMid.links.every(e => e.pulse && e.pulse[1] > e.from[1] && e.pulse[1] < e.to[1]) &&
    await subtitle() === '[1, 1, 1, 2] = [1, 1, 1, 2]');
  await mode('#machineModes', 'shared');
  const locked = await geometry();
  equal('shared prime emits a disabled read, separate endpoints and two causal ticks',
    locked.links.map(e => [e.rule, e.fired, e.tick]), [['A', true, 1], ['C', true, 2], ['C', false, 1], ['A', true, 2]]);
  check('shared ticks descend vertically into different lanes',
    locked.links[1].from[0] === locked.links[1].to[0] && locked.links[1].to[1] > locked.links[1].from[1] &&
    locked.links[1].to[0] !== locked.links[3].to[0]);
  await seek(0);
  for (const tick of [1, 2]) {
    const mid = await halfway('setStep', tick);
    equal('shared rule motion at tick ' + tick, mid.links.filter(e => e.pulse).map(e => e.rule),
      tick === 1 ? ['A'] : ['C', 'A']);
  }
  await fractionalKeys();
  await preset('oqr64-register');
  const beads = () => page.evaluate(() => TRV.solids[0].marks().filter(m => m.kind === 'bead'));
  for (const [id, name] of [['2', 'ribbon'], ['4', 'truth cube'], ['5', 'tree']]) {
    const start = await beads();
    const mid = await halfway('setMode', id);
    const end = await beads();
    check('the same 64 rendered beads travel continuously into the ' + name, mid.progress > 0 && mid.progress < 1 &&
      mid.marks.length === 64 && mid.marks.every(({ x, y, key }, i) => {
        const a = start[i], b = end[i];
        return key === a.key && key === b.key && Math.hypot(x - a.x, y - a.y) > 0 && Math.hypot(x - b.x, y - b.y) > 0 &&
          mid.sites[i].digit === Number((BigInt(WORD) >> BigInt(i)) & 1n);
      }));
  }
  await treeChecks();
  const layouts = new Set();
  for (const [index, view] of [...VIEWS, 'POSIT_CUT6', 'ORTHO_AST64'].entries()) {
    await mode('#registerModes', index);
    const { sites } = await geometry();
    const marks = await page.evaluate(() => TRV.solids[0].marks().filter(m => m.kind === 'bead'));
    const positions = sites.map(s => [Math.round(s.x), Math.round(s.y)].join(','));
    layouts.add(positions.join('/'));
    equal(view + ' makes all 64 flip-flops visible at distinct positions',
      [sites.length, new Set(positions).size, marks.filter(m => !m.hidden).length], [64, 64, 64]);
    equal(view + ' carries exactly one unchanged register', sites.map(s => s.digit).reverse().join(''),
      BigInt(WORD).toString(2).padStart(64, '0'));
    check(view + ' tracks the selected address', sites.every((s, i) => s.step === i) &&
      (await state()).registerView === view);
  }
  equal('six distinct projections including both illustrative views', layouts.size, 6);
  await mode('#registerModes', '4');
  const cube = await geometry();
  const bounds = await page.locator('#cv').boundingBox();
  await page.mouse.click(bounds.x + cube.sites[42].x, bounds.y + cube.sites[42].y);
  await settle(page);
  equal('directly selecting address 42 shows all six one-bit neighbors', await readouts(),
    [WORD, '42 → 0', '101010', '[43, 40, 46, 34, 58, 10]']);
  await cubeChecks();
  await mode('#registerModes', '5');
  equal('tree retains address 42 as the third cell of node 9', await readouts(),
    [WORD, '42 → 0', '9 / 13', '12 × 5 + 4 = 64']);
  await mode('#registerModes', '1');
  await page.mouse.move(bounds.x + 120, bounds.y + 200);
  await page.mouse.down();
  await page.mouse.move(bounds.x + 315, bounds.y + 200, { steps: 5 });
  await page.mouse.up();
  await settle(page);
  const turned = await beads();
  const back = turned.find(m => m.key === 'bit-0'), front = turned.find(m => m.key === 'bit-7');
  check('Bilocal orbit puts bit 7 in front of the center of bit 0',
    Math.hypot(front.x - back.x, front.y - back.y) < (await geometry()).sites[7].beadRadius);
  await page.mouse.click(back.x, back.y);
  await settle(page);
  equal('a tap in the overlap selects visible bit 7', [(await state()).step, (await readouts())[1]], [7, '7 → 1']);
  await T.goto(BOOK, ID, '?lang=zh');
}

async function standaloneChecks(lang) {
  const initial = await state();
  equal(lang + ' standalone opens paused on the first preset',
    [initial.lang, initial.preset, initial.step, initial.lens, initial.playing], [lang, CARDS[0].id, 0, 'num', false]);
  equal(lang + ' five presets in order',
    await page.locator('#presets [data-preset]').evaluateAll(buttons => buttons.map(b => b.dataset.preset)), CARDS.map(c => c.id));
  equal(lang + ' tensor readouts', await readouts(), ['8 → 64 → 4096', '3 + 9 = 12', '000₂', '512', '8 × 512 = 4096']);
  await choose('#lenses', 'lens', 'model');
  equal(lang + ' model lens selects the localized interpretation',
    [(await state()).lens, await page.locator('#lensReadout').textContent(), await subtitle()],
    ['model', 'MODEL', lang === 'zh' ? '从三块残余坐标中读出母态' : 'Read one macro bit from each residual axis']);
  await choose('#lenses', 'lens', 'num');
  equal(lang + ' numeric lens restores numeric readout', [(await state()).lens, await page.locator('#lensReadout').textContent()], ['num', 'NUM']);

  const handle = page.locator('#stageHandle');
  await handle.press('End');
  equal(lang + ' handle End reaches the last fiber', [(await state()).step, await handle.getAttribute('aria-valuenow'), (await readouts())[2]], [7, '7', '111₂']);
  await handle.press('Home');
  const box = await handle.boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 - 112, box.y + box.height / 2);
  await page.mouse.up();
  equal(lang + ' negative handle drag clamps at zero', (await state()).step, 0);
  await seek(7);
  const endBox = await handle.boundingBox();
  await page.mouse.move(endBox.x + endBox.width / 2, endBox.y + endBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(endBox.x + endBox.width / 2 - 48, endBox.y + endBox.height / 2);
  await page.mouse.up();
  equal(lang + ' pointer scrubs three fibers backwards', [(await state()).step, (await readouts())[2]], [4, '100₂']);
  for (let step = 0; step < 8; step++) {
    await seek(step);
    equal(lang + ' tensor fiber ' + step, [(await state()).step, ...(await readouts()).slice(2)],
      [step, step.toString(2).padStart(3, '0') + '₂', '512', '8 × 512 = 4096']);
  }

  await preset(CARDS[1].id);
  equal(lang + ' coprime final readout', await subtitle(), '[1, 1, 1, 2] = [1, 1, 1, 2]');
  await mode('#machineModes', 'shared');
  equal(lang + ' shared-prime final readout', await subtitle(), '[1, 3, 0, 1] ≠ [1, 2, 1, 1]');
  await seek(1);
  equal(lang + ' disabled shared-prime transition', (await readouts())[2],
    '[2, 2, 0, 1] · 3/5 · ' + (lang === 'zh' ? '未启用' : 'Disabled'));
  await mode('#machineModes', 'add');
  equal(lang + ' addition final and slider limit', [await subtitle(), await page.locator('#time').getAttribute('max')],
    ['[4, 5, 0] → [0, 0, 9]', '9']);
  await seek(4);
  equal(lang + ' addition intermediate readout', await subtitle(), '[4, 5, 0] → [0, 5, 4]');
  await page.locator('#rew').click();
  equal(lang + ' rewind returns to addition input', [(await state()).step, await subtitle()], [0, '[4, 5, 0] → [4, 5, 0]']);

  await preset(CARDS[2].id);
  for (const [step, field] of ['0011', '0011', '11', '011'].entries()) {
    await seek(step);
    equal(lang + ' Zeck field ' + step, await readouts(), ['[2, 2, 0, 1]', '[3, 3, 1, 2]', field, STREAM, '9 + 4', '[2, 2, 0, 1]']);
  }

  await preset(CARDS[3].id);
  equal(lang + ' parity card starts on word 42', await readouts(), ['101010', '∅', '64/64', '32 / 32', '2048 → 42']);
  await seek(3);
  equal(lang + ' even word has its unique witness', (await readouts()).slice(0, 2), ['000011', '0000']);
  await seek(1);
  equal(lang + ' odd word has no witness', (await readouts()).slice(0, 2), ['000001', '∅']);
  await mode('#proofModes', 'row');
  await seek(1);
  equal(lang + ' row-reduction readouts', await readouts(), ['U = [[1, 2], [0, −2]]', 'R₂ ← R₂ − 3R₁', '[-2, -2]', '[10, -2]']);
  await mode('#proofModes', 'moat');
  equal(lang + ' local moat readouts', await readouts(), ['32/32', '30/32', '[20, 23, 17, 29, 5, 53]', '[29, 29, 29, 29, 29, 29]']);
  for (const [step, word] of [21, 20, 23, 17, 29, 5, 53, 42].entries()) {
    await seek(step);
    const expected = 'w = ' + word + ' · ' + (step === 0 ? 30 : step === 7 ? 32 : 29) + ' / 32';
    equal(lang + ' moat candidate ' + word, [await subtitle(), await moatProbe()], [expected, expected]);
  }
  await choose('#lenses', 'lens', 'model');
  await seek(1);
  equal(lang + ' model lens keeps the moat explanation and updates the probe', [await subtitle(), await moatProbe()],
    [lang === 'zh' ? '从 21 翻转任一位都少满足一个子句。' : 'Any single-bit flip from 21 loses one satisfied clause.', 'w = 20 · 29 / 32']);
  const trap = (await geometry()).sites.find(site => site.step === 0);
  const canvas = await page.locator('#cv').boundingBox();
  await page.mouse.move(canvas.x + trap.x, canvas.y + trap.y);
  equal(lang + ' hovering the trap previews its own score', await moatProbe(), 'w = 21 · 30 / 32');
  await page.locator('#lenses').hover();
  equal(lang + ' leaving the moat restores the selected neighbor', await moatProbe(), 'w = 20 · 29 / 32');
  await choose('#lenses', 'lens', 'num');

  await preset(CARDS[4].id);
  const registers = [
    ['0x0101000203010202', '0x00000000000027cc'],
    ['0x8040201008040201', '0x0000000000000200 / 0x00000000000019cc'],
    [STREAM, '[2, 2, 0, 1]'],
    ['[3020, 1, 0, 0, 0] / 0', '4'],
  ];
  await seek(2);
  for (const [index, readings] of registers.entries()) {
    await mode('#registerModes', index);
    equal(lang + ' register view ' + VIEWS[index],
      [(await state()).registerView, (await state()).word, (await state()).step, await page.locator('#stageTitle').textContent(), await readouts()],
      [VIEWS[index], WORD, 2, VIEWS[index], [WORD, '2 → 1', ...readings]]);
  }
}

async function embeddedChecks(lang) {
  await page.setViewportSize({ width: 740, height: 620 });
  await T.goto(BOOK, ID, '?embed=1&lang=' + lang);
  await preset(CARDS[4].id);
  check(lang + ' full embedded lab plays', await playsAfter(page, () => page.locator('#play').click(),
    () => window.__VIZ_API__.getState()));
  const scroll = await page.locator('#stage').evaluate(stage => {
    stage.focus({ preventScroll: true });
    window.addEventListener('keydown', event => { window.spaceCanceled = event.key === ' ' && event.defaultPrevented; }, { once: true });
    return [scrollX, scrollY];
  });
  await page.keyboard.press('Space');
  const paused = await state();
  const after = await page.evaluate(async () => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const { playing, t } = window.__VIZ_API__.getState();
    return [playing, t, [scrollX, scrollY], window.spaceCanceled];
  });
  equal(lang + ' Space pauses without advancing or scrolling', after, [false, paused.t, scroll, true]);

  await preset(CARDS[3].id);
  await mode('#proofModes', 'moat');
  await choose('#lenses', 'lens', 'model');
  await seek(1);
  equal(lang + ' embedded model lens tracks the moat neighbor', await moatProbe(), 'w = 20 · 29 / 32');

  await page.setViewportSize({ width: 740, height: 500 });
  for (const { id, step, subtitle: text } of CARDS) {
    await T.goto(BOOK, ID, '?embed=1&preset=' + id + '&lang=' + lang);
    const expected = text.replace('{macro}', lang === 'zh' ? '个母态' : 'macrostates')
      .replace('{micro}', lang === 'zh' ? '个微态' : 'microstates').replace('{bits}', lang === 'zh' ? '13 位' : '13 bits');
    const current = await state();
    equal(lang + ' embedded figure ' + id,
      [current.lang, current.preset, current.step, current.playing, await page.locator('html').getAttribute('data-figure'), await subtitle()],
      [lang, id, step, false, '1', expected]);
    const still = await openStill(T, BOOK, ID, id, lang);
    equal(lang + ' chapter still and matching live figure agree for ' + id,
      await still.locator('#stageSub').textContent(), expected);
    await still.context().close();
    if (id === 'posit-x') {
      await mode('#proofModes', 'moat');
      equal(lang + ' embedded figure opens the moat on the trap', await moatProbe(), 'w = 21 · 30 / 32');
      await page.locator('#stageHandle').press('ArrowRight');
      await settle(page);
      equal(lang + ' embedded figure handle selects the first neighbor', await moatProbe(), 'w = 20 · 29 / 32');
    }
  }
  await choose('#tour', 'tour', 'next');
  equal(lang + ' figure tour wraps to the first experiment', (await state()).preset, CARDS[0].id);
}

const external = new Set();
T.context.on('request', request => {
  // session() serves the shared Google Fonts stylesheet locally.
  if (new URL(request.url()).origin !== T.origin && request.url() !== font['google-fonts-css']) external.add(request.url());
});

async function shellChecks(lang) {
  const prefix = lang + ' standalone';
  const shell = await page.evaluate(keys => {
    const root = getComputedStyle(document.documentElement);
    const required = [
      '.app.lab#app > header.top', '.app.lab#app > aside.col.deck#rail', '.app.lab#app > main.center',
      '.app.lab#app > aside.col.side', '.app.lab#app > footer.rail',
      '.brand .crumb', '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.status .pill', '.status .pill:not(.hot)',
      '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets.presets.cards', '#presetNote',
      '#stage canvas.fill#cv', '#stage .scan', '#stage .vig', '#stage .bracket.tl', '#stage .bracket.tr',
      '#stage .bracket.bl', '#stage .bracket.br', '#stage .hud-tl .big', '#stage .hud-tl .sub',
      '#stage .hud-tr', '#stage .hud-bl', '#tour.tour [data-tour="prev"]', '#tour .what', '#tour [data-tour="next"]',
      'aside.col.side dl.ro#readouts', 'aside.col.side section.panel.sec#evidence',
      'footer.rail .transport', 'footer.rail .clock', 'footer.rail .keys'
    ];
    const all = selector => [...document.querySelectorAll(selector)];
    const boxes = all('aside.col.side #evidence .lean');
    const badges = { lean: 'LEAN ✓', frozen: 'FROZEN', num: 'NUM', model: 'MODEL', argued: 'ARGUED', open: 'OPEN' };
    return {
      tokens: Object.fromEntries(keys.map(key => [key, root.getPropertyValue('--tr-' + key).trim()])),
      missing: required.filter(selector => !document.querySelector(selector)),
      appChildCount: document.getElementById('app').childElementCount,
      center: all('main.center > *').map(el => el.id || el.className),
      cards: Object.fromEntries(all('#presets [data-preset]').map(el => [el.dataset.preset, {
        zh: el.querySelector('.cn.zh').textContent, en: el.querySelector('.cn.en').textContent
      }])),
      visible: boxes.some(box => {
        const r = box.getBoundingClientRect();
        return box.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && r.width > 0 && r.height > 0 &&
          box.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
      }),
      tiers: boxes.every(box => {
        const tier = box.classList[1] || 'lean';
        return box.classList.length <= 2 && Object.hasOwn(badges, tier) &&
          box.querySelector('.ok')?.textContent.trim() === badges[tier];
      }),
      gids: all('#evidence [data-lean-gid]').map(a => a.dataset.leanGid).sort(),
      opener: [!TRV.embed, all('[id="infoBtn"]').length, all('aside.col.side #evidence #infoBtn').length],
      forbidden: all('#palette, .tr-paper, #stage.is-expanded, #stageHandle[aria-expanded]').length
    };
  }, Object.keys(screen));
  equal(prefix + ' uses all 22 screen tokens', [Object.keys(shell.tokens).length, shell.tokens], [22, screen]);
  equal(prefix + ' has all shell components', shell.missing, []);
  equal(prefix + ' has exactly five direct children in #app', shell.appChildCount, 5);
  equal(prefix + ' stage and tour order', shell.center, ['stage', 'tour', 'strip']);
  equal(prefix + ' bilingual preset titles match the registry', shell.cards, entry.preset_titles);
  equal(prefix + ' visible evidence with single-tier badges', [shell.visible, shell.tiers], [true, true]);
  equal(prefix + ' has 22 Lean links in evidence', shell.gids.length, 22);
  equal(prefix + ' lists the registered Lean links once', shell.gids, entry.lean.map(link => link.gid).sort());
  equal(prefix + ' has one theory button in Evidence', shell.opener, [true, 1, 1]);
  equal(prefix + ' has no palette or fullscreen override', shell.forbidden, 0);

  const drawer = page.locator('#drawer');
  const modalState = () => page.locator('#app').evaluate(app => [app.inert, app.getAttribute('aria-hidden'), document.activeElement.id]);
  check(prefix + ' starts with a hidden drawer', await drawer.evaluate(el => el.hidden));
  await page.locator('#infoBtn').click();
  const sheet = drawer.locator('.sheet[role="dialog"][aria-modal="true"][aria-labelledby="drawerTitle"]');
  check(prefix + ' shows the disclaimer', await sheet.isVisible() &&
    (await sheet.innerText()).includes(lang === 'zh' ? '不是证明' : 'not a proof'));
  check(prefix + ' centers the theory dialog on both axes', await sheet.evaluate(el => {
    const r = el.getBoundingClientRect();
    return Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 &&
      Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4 && r.width > 0 && r.width <= 760 + 2 && r.height > 0;
  }));
  equal(prefix + ' opens on Close with an inert background', await modalState(), [true, 'true', 'closeInfo']);
  equal(prefix + ' mirrors the evidence and links', await drawer.locator('.lean').allTextContents(),
    await page.locator('#evidence .lean').allTextContents());
  equal(prefix + ' has 22 Lean links in the drawer', await drawer.locator('[data-lean-gid]').count(), 22);
  equal(prefix + ' mirrors all Lean IDs', await drawer.locator('[data-lean-gid]').evaluateAll(links =>
    links.map(link => link.dataset.leanGid).sort()), shell.gids);
  equal(prefix + ' strips cloned IDs', await drawer.locator('#drawerEvidence [id]').count(), 0);
  equal(prefix + ' has no duplicate IDs', await page.locator('[id]').evaluateAll(nodes =>
    nodes.length - new Set(nodes.map(el => el.id)).size), 0);
  const last = sheet.locator(':is(a[href], button:enabled, input:enabled, select:enabled, textarea:enabled, [tabindex]):not([tabindex="-1"]):visible').last();
  await page.keyboard.press('Shift+Tab');
  check(prefix + ' Shift+Tab wraps to the last visible control', await last.evaluate(el => el === document.activeElement));
  await page.keyboard.press('Tab');
  equal(prefix + ' Tab wraps to Close', await modalState(), [true, 'true', 'closeInfo']);
  await page.keyboard.press('Escape');
  equal(prefix + ' Escape closes the dialog and restores focus', [await drawer.evaluate(el => el.hidden), ...await modalState()],
    [true, false, null, 'infoBtn']);
}

try {
  await T.goto(BOOK, ID, '?lang=zh');
  await exactChecks();
  if (T.results.every(result => result.ok)) await diagramChecks();
  // Fail promptly on an invariant violation before running the more expensive rendering checks.
  if (T.results.every(result => result.ok)) {
    await stageFirstChecks(T, BOOK, ID, { solid: true });
    for (const lang of ['zh', 'en']) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await T.goto(BOOK, ID, '?lang=' + lang);
      await shellChecks(lang);
      await standaloneChecks(lang);
      await embeddedChecks(lang);
    }
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no unexpected external browser requests', [...external], []);
  equal('no browser console, page or HTTP errors', T.errors, []);
  await T.finish();
}
