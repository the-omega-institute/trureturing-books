import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import { cjkLeftovers, openStill, overflowX, session, settle, stageFirstChecks, until } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'u64-fractran-prime-zeckendorf-sandbox';
const PRIMES = [2, 3, 5, 7, 11, 13];
const FRACTIONS = [[455, 33], [11, 13], [1, 11], [3, 7], [11, 2], [1, 3]];
const WORDS = Array.from({ length: 64 }, (_, i) => i);
const WEIGHTS = [1, 2, 3, 5, 8, 13];
const COSMIC = 2n ** 88n * 3n ** 54n * 5n ** 33n;
const CODES = [
  { exponents: [1, 1, 1, 1, 0, 1], fields: ['011', '011', '011', '011', '11', '011'], length: 17, value: 2730n },
  { exponents: [88, 54, 33], fields: ['00000000011', '0000000011', '000000011'], length: 30, value: COSMIC },
  { exponents: [87, 53, 32, 1, 0, 1], fields: ['1010101011', '010101011', '10101011', '011', '11', '011'], length: 35, value: COSMIC * 91n / 30n },
];
const CARDS = [
  { id: 'carry-free-bitboard', step: 3, max: 6, lead: '42 → 21', detail: '0x8040201008240201' },
  { id: 'smooth-gaps', step: 0, max: 3, lead: '[5, 7, 11, 13]', detail: / = 9$/u },
  { id: 'conway-fractran', step: 25, max: 25, lead: '15625', detail: /× 1\/3 · (Halt|停机)$/u },
  { id: 'klein64-zeckendorf', step: 42, max: 63, lead: '42 ↦ 20', detail: '101010₂ · 2 + 5 + 13 = 20' },
  { id: 'prime-zeck64', step: 2, max: 2, lead: /35 (bits|位)$/u, detail: '[87, 53, 32, 1, 0, 1]' },
];

const entry = readRegistry(resolveBook(BOOK)).visualizations.find(v => v.id === ID);
const { screen, font } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const T = await session();
const { page, check } = T;
const equal = (label, actual, expected) => check(label, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const state = () => page.evaluate(() => window.__VIZ_API__.state);
const readout = async () => [
  await page.locator('#readout').textContent(),
  await page.locator('#readoutDetail').textContent(),
];
const strip = () => page.locator('#stripData code').allTextContents();
const external = new Set();
T.context.on('request', (request) => {
  // session() serves the shared Google Fonts stylesheet locally.
  if (new URL(request.url()).origin !== T.origin && request.url() !== font['google-fonts-css']) external.add(request.url());
});

async function mathematics() {
  const audit = await page.evaluate(() => window.__VIZ_API__.audit());
  const { bitboard, smooth, fractran, klein64, primeZeck64 } = audit;
  equal('micro-X mask flips odd/even bits and is involutive',
    [bitboard.evenMask, bitboard.flippedMask, bitboard.maskRoundTrip],
    ['0x5555555555555555', '0xaaaaaaaaaaaaaaaa', '0x5555555555555555']);
  equal('diagonal spine and its micro-X image, fixed under macro/micro transpose',
    [bitboard.diagonal, bitboard.flippedDiagonal, bitboard.transposedDiagonal],
    ['0x8040201008040201', '0x4080102004080102', '0x8040201008040201']);
  equal('micro-X permutes each of the 64 individual bits', bitboard.flipIndices, WORDS.map(i => i ^ 1));
  equal('macro/micro transpose permutes each of the 64 individual bits', bitboard.transposeIndices,
    WORDS.map(i => 8 * (i % 8) + Math.floor(i / 8)));
  equal('transpose swaps bits 42 and 21', [bitboard.transposeIndices[42], bitboard.transposeIndices[21]], [21, 42]);

  equal('nine smooth values in 1..16', smooth.lattice.map(({ value }) => value), [1, 2, 3, 4, 6, 8, 9, 12, 16]);
  check('every smooth point has the correct exponent coordinates', smooth.lattice.every(({ a, b, value }) =>
    Number.isInteger(a) && a >= 0 && Number.isInteger(b) && b >= 0 && 2 ** a * 3 ** b === value));
  equal('four holes coprime to six', smooth.holes, [5, 7, 11, 13]);
  equal('Catalan gap', smooth.catalanGap, 1);
  equal('Pythagorean comma', smooth.comma, { numerator: 531441, denominator: 524288, difference: 7153 });

  equal('Conway six-prime program and 25 transitions', [fractran.primes, fractran.fractions, fractran.steps, fractran.trace.length],
    [PRIMES, FRACTIONS, 25, 26]);
  let integer = 108n;
  let applied = null;
  for (const [step, entry] of fractran.trace.entries()) {
    // Select the first fraction whose product divided by the denominator is integral.
    const next = FRACTIONS.findIndex(([n, d]) => integer * BigInt(n) % BigInt(d) === 0n);
    const product = entry.exponents.reduce((p, e, i) => p * BigInt(PRIMES[i]) ** BigInt(e), 1n);
    equal('FRACTRAN state ' + step, [entry.value, entry.applied, entry.next, product.toString()],
      [integer.toString(), applied, next < 0 ? null : next, integer.toString()]);
    if (next >= 0) {
      const [n, d] = FRACTIONS[next];
      integer = integer * BigInt(n) / BigInt(d);
      applied = next;
    }
  }
  equal('FRACTRAN final state is halted at 5^6', fractran.trace.at(-1),
    { value: '15625', applied: 5, next: null, exponents: ['0', '0', '6', '0', '0', '0'] });

  const legal = WORDS.filter(word => !word.toString(2).includes('11')).map(word => ({
    word, value: WEIGHTS.reduce((sum, weight, i) => sum + ((word >> i) & 1) * weight, 0),
  }));
  equal('Klein64 accepts exactly the 21 no-adjacent-ones words', [klein64.count, klein64.valid], [21, legal]);
  equal('Klein64 values biject onto 0..20', klein64.valid.map(({ value }) => value).sort((a, b) => a - b),
    Array.from({ length: 21 }, (_, i) => i));
  equal('Klein64 ceiling 42 maps to 20', [klein64.ceilingWord, klein64.valid.at(-1), klein64.ceilingTerms],
    [42, { word: 42, value: 20 }, [2, 5, 13]]);

  for (const [index, key] of ['pivot', 'cosmic', 'transition'].entries()) {
    const code = primeZeck64[key];
    const expected = CODES[index];
    const stream = expected.fields.join('');
    const word = BigInt('0b' + [...stream].reverse().join('')).toString();
    equal(key + ' exact LSB-first code and lossless round trip',
      [code.exponents, code.fields, code.stream, code.word, code.length, code.terminators, code.value],
      [expected.exponents.map(String), expected.fields, stream, word, expected.length, expected.fields.length, expected.value.toString()]);
    check(key + ' each field ends at its first 11 delimiter', code.fields.every(field =>
      field.endsWith('11') && !field.slice(0, -1).includes('11')));
  }
  equal('2730 occupies 11 payload and 6 terminator bits', [primeZeck64.pivot.length - primeZeck64.pivot.terminators, primeZeck64.pivot.terminators], [11, 6]);
  equal('cosmic integer is 76 decimal digits and exceeds 10^75', [primeZeck64.cosmic.decimalDigits, primeZeck64.cosmic.above10To75], [76, true]);
  equal('prime-exponent transition applies 91/30', [primeZeck64.transition.numerator, primeZeck64.transition.denominator], [91, 30]);
}

async function encodingBoundaries() {
  const result = await page.evaluate(async () => {
    const { packPrimeZeck64: pack, unpackPrimeZeck64: unpack, primeZeckTransition: transition } =
      await import(new URL('./main.js', location.href));
    const rejects = (fn) => {
      try { fn(); return false; } catch (error) { return error instanceof RangeError; }
    };
    // All small exponent vectors on the first three axes, including internal and trailing zeroes.
    let mismatch = null;
    for (let a = 0n; a <= 8n; a++) for (let b = 0n; b <= 8n; b++) for (let c = 0n; c <= 8n; c++) {
      const input = [a, b, c];
      const canonical = input.slice(0, input.findLastIndex(e => e !== 0n) + 1);
      if (String(unpack(pack(input).word)) !== String(canonical)) mismatch = input.map(String);
    }
    return {
      mismatch,
      empty: [String(pack([0n, 0n]).word), unpack(0n)],
      blocked: transition(pack([1n]).word, 91n, 30n),
      invalid: [
        rejects(() => pack([-1n])), rejects(() => pack(Array(7).fill(1n))),
        rejects(() => pack([10n ** 30n])), rejects(() => unpack(-1n)),
        rejects(() => unpack(1n << 64n)), rejects(() => unpack(1n)),
        rejects(() => unpack(3n)),
      ],
    };
  });
  equal('729 small exponent vectors round trip canonically', result.mismatch, null);
  equal('integer one uses the empty code and inapplicable transition is disabled', [result.empty, result.blocked], [['0', []], null]);
  equal('invalid and out-of-width codes reject', result.invalid, Array(7).fill(true));
}

async function cardReadout(label, card) {
  const [lead, detail] = await readout();
  for (const [name, actual, expected] of [['lead', lead, card.lead], ['detail', detail, card.detail]]) {
    check(label + ' exact ' + name, expected instanceof RegExp ? expected.test(actual) : actual === expected, actual);
  }
}

async function bitboardColors(label, step, front = 15) {
  // Reconstruct each socket center from the actual solid, independently of batching.
  const sockets = await page.evaluate(() => {
    const scene = TRV.solids[0];
    const poly = scene.poly;
    const centers = [];
    scene.poly = (key, mesh, style) => {
      for (let k = 0; k < mesh.vertices.length; k += 16) {
        const points = mesh.vertices.slice(k, k+16);
        const center = [0, 1, 2].map(axis => points.reduce((sum, p) => sum + p[axis], 0) / points.length);
        const handle = document.querySelector('#stageHandle').getBoundingClientRect();
        const canvas = document.querySelector('#cv').getBoundingClientRect();
        const covered = [center, ...points].some(point => {
          const [x, y] = scene.p(point);
          return x + canvas.left >= handle.left && x + canvas.left <= handle.right &&
            y + canvas.top >= handle.top && y + canvas.top <= handle.bottom;
        });
        centers.push({ center, covered, color: ['cyan','magenta','violet','faint'].find(c => style.color === TRV.palette[c]) });
      }
      return poly(key, mesh, style);
    };
    try {
      scene.refresh();
      TRV.kit.flush();
    } finally {
      scene.poly = poly;
    }
    return centers;
  });
  const matrix = step === 3 || step === 4;
  if (step >= 5) {
    check(label + ' the scrub handle leaves the value changes visible at step ' + step,
      await page.locator('#stageHandle').isVisible() && sockets.every(s => !s.covered));
  }
  const colors = {};
  for (const { center, color } of sockets) {
    const address = matrix ? Math.round(3.5-center[1])*8 + Math.round(center[0]+3.5)
      : center.reduce((sum, v, axis) => sum + ((v > 0 ? 8 : 0) + (v > Math.sign(v)*1.75 ? 1 : 0)) * 2**axis, 0);
    colors[address] = color;
  }
  equal(label + ' 64 distinct addresses in ' + (matrix ? 'matrix' : 'eight micro-cubes'), [sockets.length, Object.keys(colors).length], [64,64]);
  const diagonal = step === 1 ? 0x4080102004080102n : 0x8040201008040201n;
  const expected = WORDS.map(i => {
    if (step >= 5) {
      const changed = step === 5 ? i <= front : i % 2 === 0;
      if (changed) return i < 15 ? 'magenta' : 'cyan';
      return i < 15 ? 'violet' : 'faint';
    }
    if ([42,43,42,21,42][step] === i) return 'magenta';
    return (diagonal & (1n << BigInt(i))) !== 0n ? 'violet' : 'faint';
  });
  equal(label + ' exact rendered bit values at step ' + step, WORDS.map(i => colors[i]), expected);
}

async function probeBitboard(label, point, expected) {
  const position = await page.evaluate(point => {
    const box = document.querySelector('#cv').getBoundingClientRect();
    const [x, y] = TRV.solids[0].p(point);
    return [box.left + x, box.top + y];
  }, point);
  await page.mouse.move(...position);
  equal(label + ' hover text', (await page.locator('#probe').innerText()).replace(/\s+/gu, ' '), expected);
  return position;
}

async function fractionalClock() {
  const result = await page.evaluate(() => {
    const api = window.__VIZ_API__;
    api.setPreset('conway-fractran');
    api.setStep(3);
    TRV.kit.flush();
    const play = document.querySelector('#play'), slider = document.querySelector('#now');
    const sample = () => [api.state.step, slider.valueAsNumber, api.state.playing];
    const raf = window.requestAnimationFrame, frames = [];
    try {
      window.requestAnimationFrame = callback => frames.push(callback);
      play.click();
      // FRACTRAN runs at 5 steps/s. Two frames of 100 and 50 ms reach 3.75.
      const base = performance.now();
      for (const elapsed of [100, 150]) {
        for (const frame of frames.splice(0)) frame(base + elapsed);
      }
      const running = sample();
      TRV.setLang('zh');
      const relabeled = sample();
      play.click();
      const paused = sample();
      TRV.setLang('en');
      return [running, relabeled, paused, sample()];
    } finally {
      window.requestAnimationFrame = raf;
      for (const frame of frames) window.requestAnimationFrame(frame);
    }
  });
  equal('3.75 stays on step 3 during playback, pause and language changes', result,
    [[3, 3, true], [3, 3, true], [3, 3, false], [3, 3, false]]);
  const slider = page.locator('#now');
  await slider.press('ArrowRight');
  equal('ArrowRight from paused 3.75 advances one step', [(await state()).step, await slider.inputValue()], [4, '4']);
}

async function movingMarkers() {
  const counts = await page.evaluate(() => {
    const api = window.__VIZ_API__, kit = TRV.kit, scene = TRV.solids[0];
    const gl = scene.el.querySelector('canvas.solid-gl');
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    ctx.canvas.width = gl.width;
    ctx.canvas.height = gl.height;
    const pixels = () => {
      kit.flush();
      ctx.clearRect(0, 0, gl.width, gl.height);
      ctx.drawImage(gl, 0, 0);
      return ctx.getImageData(0, 0, gl.width, gl.height).data;
    };
    // Compare identical frames with and without the marker. A buried or
    // sub-pixel primitive contributes too few visible pixels.
    return [[0, 1, 'bead'], [3, 4, 'bead'], [6, 5, 'ring']].map(([from, to, marker]) => {
      api.setStep(from);
      kit.flush();
      const tween = kit.tween, drawMarker = scene[marker];
      try {
        kit.tween = (duration, draw) => { draw(0.5); return { cancel() {} }; };
        api.setStep(to);
        kit.flush();
        const withMarker = pixels();
        scene[marker] = () => {};
        const without = pixels();
        let count = 0;
        for (let i = 0; i < withMarker.length; i += 4) {
          if (Math.abs(withMarker[i] - without[i]) + Math.abs(withMarker[i+1] - without[i+1]) +
            Math.abs(withMarker[i+2] - without[i+2]) > 60) count++;
        }
        return count;
      } finally {
        scene[marker] = drawMarker;
        kit.tween = tween;
        api.setStep(from);
        kit.flush();
      }
    });
  });
  for (const [i, name] of ['Micro-X', 'transpose', 'ADD carry'].entries()) {
    check(name + ' markers visibly change the rendered frame', counts[i] >= 12, counts[i] + ' pixels');
  }
}

async function carryFrames() {
  // Enter ADD from the already unfolded XYZ clusters. Control just the tween
  // input so even a 1 fps browser paints both sides of the cluster boundary.
  await page.evaluate(() => {
    const kit = TRV.kit, tween = kit.tween;
    try {
      kit.tween = (duration, draw) => {
        window.advanceCarry = draw;
        return { cancel() {} };
      };
      window.__VIZ_API__.setStep(5);
    } finally {
      kit.tween = tween;
    }
  });
  for (const [t, front] of [[0.2, 3], [0.8, 12]]) {
    const trail = await page.evaluate(t => {
      const scene = TRV.solids[0], ring = scene.ring, line = scene.line;
      const address = point => point.reduce((sum, v, axis) =>
        sum + ((v > 0 ? 8 : 0) + (v > Math.sign(v)*1.75 ? 1 : 0)) * 2**axis, 0);
      const observed = {};
      scene.ring = (point, style) => {
        if (style.color === TRV.palette.amber) observed.head = address(point);
        return ring(point, style);
      };
      scene.line = (points, style) => {
        if (style.color === TRV.palette.magenta) observed.path = points.map(address);
        return line(points, style);
      };
      try {
        window.advanceCarry(t);
        TRV.kit.flush();
        return observed;
      } finally {
        scene.ring = ring;
        scene.line = line;
      }
    }, t);
    equal('ADD carry front at ' + front, trail, { head: front, path: WORDS.slice(0, front+1) });
    await bitboardColors('ADD front ' + front, 5, front);
  }
  await page.evaluate(() => { window.advanceCarry(1); delete window.advanceCarry; });
  await settle(page);
  await bitboardColors('completed ADD', 5);
}

async function pauseWithSpace(label, target) {
  await target.focus();
  // Capture both sides of the actual key event, including the exact slider value.
  const paused = await page.evaluate(() => {
    const before = [scrollX, scrollY];
    document.addEventListener('keydown', (event) => {
      window.__pauseObservation = [before, [scrollX, scrollY], window.__VIZ_API__.state.playing,
        document.querySelector('#now').value, event.defaultPrevented, document.activeElement.id];
    }, { once: true });
    return before;
  });
  await page.keyboard.press('Space');
  const pause = await page.evaluate(() => window.__pauseObservation);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const targetId = await target.getAttribute('id');
  equal(label + ' Space pauses without scrolling or moving the clock',
    [pause, await page.evaluate(() => [scrollX, scrollY]), (await state()).playing, await page.locator('#now').inputValue(),
      await page.locator('#play').getAttribute('aria-pressed'), await page.evaluate(() => document.activeElement.id)],
    [[paused, paused, false, pause[3], true, targetId], paused, false, pause[3], 'false', targetId]);
}

async function controls(lang) {
  const label = lang + ' standalone';
  const choose = async (id) => {
    await page.locator('#presets [data-preset="' + id + '"]').click();
    await settle(page);
  };
  const jump = async (value) => {
    await page.locator('#choices [data-jump="' + value + '"]').click();
    await settle(page);
  };
  equal(label + ' opens at the stopped bitboard transpose', await state(),
    { preset: CARDS[0].id, lens: 'num', step: 3, max: 6, playing: false });
  equal(label + ' all five preset buttons exist', await page.locator('#presets [data-preset]').evaluateAll(nodes => nodes.map(n => n.dataset.preset)), CARDS.map(c => c.id));
  equal(label + ' 22 unique Lean evidence links', await page.evaluate(() => new Set(window.__VIZ_API__.leanGids).size), 22);
  await cardReadout(label, CARDS[0]);
  await bitboardColors(label, 3);
  const exact = await readout();
  const caption = await page.locator('#stageDetail').textContent();
  await page.locator('#lensToggle [data-lens="model"]').click();
  await settle(page);
  equal(label + ' model lens keeps arithmetic and step', [(await state()).lens, (await state()).step, await readout()], ['model', 3, exact]);
  check(label + ' model lens changes the caption', await page.locator('#stageDetail').textContent() !== caption);
  await page.locator('#lensToggle [data-lens="num"]').click();
  await settle(page);
  equal(label + ' NUM restores exact caption', await page.locator('#stageDetail').textContent(), caption);

  await jump(0);
  await bitboardColors(label, 0);
  const handle = page.locator('#stageHandle');
  await handle.press('ArrowRight');
  await settle(page);
  equal(label + ' stage handle advances to micro-X flip', [(await state()).step, ...(await readout())],
    [1, '42 → 43', '0x4080182004080102']);
  await bitboardColors(label, 1);
  const bit45 = [2.25, -2.25, 2.25], bit44 = [1.25, -2.25, 2.25];
  await probeBitboard(label + ' Micro-X', bit45, '45 = 8 × 5 + 5 ↔ 44');
  await handle.press('ArrowRight');
  await settle(page);
  equal(label + ' second flip restores the bitboard', [ (await state()).step, ...(await readout()) ],
    [2, '43 → 42', '0x8040241008040201']);
  await bitboardColors(label, 2);
  await probeBitboard(label + ' second Micro-X', bit44, '44 = 8 × 5 + 4 ↔ 45');
  await jump(4);
  await settle(page);
  equal(label + ' timeline reaches second transpose', [(await state()).step, ...(await readout())],
    [4, '21 → 42', '0x8040241008040201']);
  await bitboardColors(label, 4);
  await probeBitboard(label + ' transpose', [0.5, -1.5, 0], '44 = 8 × 5 + 4 ↔ 37');
  for (const [step, word] of [[5, '0x0000000000008000'], [6, '0x5555555555552aaa']]) {
    await page.selectOption('#operation', String(step));
    await settle(page);
    equal(label + ' value operation ' + step, [(await state()).step, (await readout())[1], await strip()], [step, word, ['0x0000000000007fff', '→', word]]);
    await bitboardColors(label, step);
    await probeBitboard(label + ' value operation ' + step, bit44, '44 = 8 × 5 + 4 · 0 → ' + (step === 5 ? 0 : 1));
    const bit43 = await probeBitboard(label + ' unchanged odd bit at step ' + step,
      [2.25, -1.25, 1.25], '43 = 8 × 5 + 3 · 0 → 0');
    await page.mouse.click(...bit43);
    equal(label + ' tapping bit 43 keeps operation ' + step, (await state()).step, step);
    await page.locator('#lensToggle [data-lens="model"]').click();
    await settle(page);
    const model = await page.locator('#stageDetail').textContent();
    const phrase = step === 5 ? (lang === 'en' ? /clears.*sets bit 15/ : /清零.*进位到第 15 位/)
      : (lang === 'en' ? /flips.*32 even bits/ : /翻转.*32 个偶数位/);
    check(label + ' MODEL explains operation ' + step,
      phrase.test(model) && model.includes('0x7fff') && model.includes(word) && (await state()).step === step, model);
    await page.locator('#lensToggle [data-lens="num"]').click();
    await settle(page);
  }
  if (lang === 'en') {
    await movingMarkers();
    await carryFrames();
  }

  await choose(CARDS[1].id);
  await cardReadout(label, CARDS[1]);
  equal(label + ' exact smooth lattice strip', await strip(), ['1', '2', '3', '4', '6', '8', '9', '12', '16']);
  await jump(1);
  equal(label + ' on-stage control tracks the selected lattice', await page.locator('#operation').inputValue(), '1');
  await jump(2);
  equal(label + ' Catalan gap readout', await readout(), ['9 − 8 = 1', '2³ · 3² · Δ = 1']);
  await jump(3);
  equal(label + ' comma readout', await readout(), ['531441 / 524288', '2¹⁹ · 3¹² · Δ = 7153']);

  await choose(CARDS[2].id);
  await cardReadout(label, CARDS[2]);
  const pressedJumps = () => page.locator('#choices [aria-pressed="true"]').evaluateAll(nodes => nodes.map(n => n.dataset.jump));
  await choose(CARDS[2].id);
  equal(label + ' reselecting FRACTRAN keeps halt selected', [(await state()).step, await pressedJumps()], [25, ['25']]);
  await jump('next');
  equal(label + ' next at halt keeps halt selected', [(await state()).step, await pressedJumps()], [25, ['25']]);
  await jump(0);
  equal(label + ' start FRACTRAN at 108', [(await state()).step, (await readout())[0]], [0, '108']);
  await jump('previous');
  equal(label + ' previous at zero selects the start chip only', [(await state()).step, await pressedJumps()], [0, ['0']]);
  await jump('next');
  equal(label + ' next FRACTRAN step', [(await state()).step, (await readout())[0], await pressedJumps()], [1, '594', []]);
  await jump('previous');
  equal(label + ' previous FRACTRAN step', [(await state()).step, (await readout())[0], await pressedJumps()], [0, '108', ['0']]);
  await handle.click();
  equal(label + ' pointer use leaves the handle focused', await page.evaluate(() => document.activeElement.id), 'stageHandle');
  await page.keyboard.press('Space');
  const started = await state();
  check(label + ' Space on the focused handle starts and advances playback', started.playing &&
    await until(page, () => window.__VIZ_API__.state.playing && window.__VIZ_API__.state.step > 0));
  await jump(0);
  await page.locator('#play').click();
  check(label + ' clock advances before handle pause', await until(page, () => {
    const s = window.__VIZ_API__.state;
    return s.playing && s.step > 0;
  }));
  await pauseWithSpace(label + ' focused handle', handle);
  await jump(0);
  await page.locator('#play').click();
  check(label + ' play advances the clock', await until(page, () => {
    const s = window.__VIZ_API__.state;
    return s.playing && s.step > 0;
  }));
  await pauseWithSpace(label, page.locator('#stage'));

  await choose(CARDS[3].id);
  await cardReadout(label, CARDS[3]);
  const toggle = await page.evaluate(() => {
    const cv = document.getElementById('cv');
    const box = cv.getBoundingClientRect();
    const hud = document.querySelector('.hud-tl');
    const top = hud.offsetTop + hud.offsetHeight + 8;
    const height = document.querySelector('#legend').offsetTop - top - 8;
    return [box.left + box.width*(0.05 + 0.9*5.5/7), box.top + top + height*0.84];
  });
  await page.mouse.click(...toggle);
  await settle(page);
  equal(label + ' tap last chip turns 101010 into a collision', [(await state()).step, await page.locator('#probe').textContent()], [43, '(w & (w << 1)) = 2']);
  await jump(3);
  check(label + ' illegal word 3 is marked as adjacent ones', /3 · (Adjacent ones|含相邻的 1)/u.test((await readout())[0]));
  await choose(CARDS[4].id);
  for (const [i, code] of CODES.entries()) {
    await jump(i);
    const rendered = await page.evaluate(() => {
      const ctx = document.querySelector('#cv').getContext('2d');
      const rows = new Map();
      const fill = ctx.fillText;
      ctx.fillText = (text, x, y, ...rest) => {
        if (!rows.has(y)) rows.set(y, []);
        rows.get(y).push(String(text));
        fill.call(ctx, text, x, y, ...rest);
      };
      try { TRV.kit.flush(); } finally { ctx.fillText = fill; }
      return [...rows.values()].filter(row => row.length >= 3).map(row => row.slice(1));
    });
    equal(label + ' every plotted field has a real terminator and only visual 00 spacers', rendered,
      code.fields.map((field, axis) => [...field, ...(axis+1 < code.fields.length ? ['00'] : [])]));
    equal(label + ' PrimeZeck64 frame ' + i,
      [(await state()).step, ...(await readout()), await strip()],
      [i, code.length + (lang === 'en' ? ' bits' : ' 位'), '[' + code.exponents.join(', ') + ']',
        code.fields.map((field, axis) => PRIMES[axis] + ' · ' + field)]);
  }
  if (lang === 'en') equal(label + ' no visible Chinese', await cjkLeftovers(page), []);
}

async function embed(lang, card) {
  const label = lang + ' embed ' + card.id;
  await T.goto(BOOK, ID, '?lang=' + lang + '&embed=1&preset=' + card.id);
  await settle(page);
  equal(label + ' loads linked stopped frame', await state(),
    { preset: card.id, lens: 'num', step: card.step, max: card.max, playing: false });
  check(label + ' embed mode', await page.locator('html').getAttribute('data-embed') !== null);
  check(label + ' shows experiment caption', await page.locator('.tour-note').isVisible());
  await cardReadout(label, card);
  const caption = page.locator('#stageDetail');
  const frames = {
    'carry-free-bitboard': [[0, '0x8040241008040201', '0x8040201008040201'],
      [1, '0x4080182004080102', '0x4080102004080102'], [3, '42 → 21', '0x8040201008240201'],
      [5, '0x7fff + 1', '0x0000000000008000'], [6, '0x7fff XOR 0x5555555555555555', '0x5555555555552aaa']],
    'smooth-gaps': [[0, '[5, 7, 11, 13]', '= 9'], [2, '9 − 8 = 1'], [3, '531441 / 524288', 'Δ = 7153']],
    'conway-fractran': [[0, '108', '0/25'], [25, '15625', '25/25']],
    'klein64-zeckendorf': [[42, '42 ↦ 20', '2 + 5 + 13 = 20']],
    'prime-zeck64': [[0, '2730', '17', '(11+6)'], [1, '30', '[88, 54, 33]'], [2, '35', '[87, 53, 32, 1, 0, 1]']],
  };
  for (const [step, ...values] of frames[card.id]) {
    await page.locator('#now').fill(String(step));
    await settle(page);
    const text = await caption.innerText();
    check(label + ' visible exact caption at step ' + step,
      await caption.isVisible() && values.every(value => text.includes(value)), text);
    if (card.id === 'carry-free-bitboard') await bitboardColors(label, step);
  }
  if (card.id === 'carry-free-bitboard') {
    const notePatterns = lang === 'en' ?
      [/42.*eight/, /42.*43/, /43.*42/, /42.*21/, /21.*42/, /ADD.*15/, /XOR.*32/] :
      [/八.*42/, /42.*43/, /43.*42/, /42.*21/, /21.*42/, /加一.*15/, /XOR.*32/];
    for (const [step, pattern] of notePatterns.entries()) {
      await page.selectOption('#operation', String(step));
      await settle(page);
      for (const lens of ['model', 'num']) {
        await page.evaluate(lens => window.__VIZ_API__.setLens(lens), lens);
        await settle(page);
        if (step >= 5 && lens === 'model') {
          check(label + ' MODEL leaves room for the bitboard at step ' + step, await caption.evaluate(el =>
            el.scrollWidth <= el.clientWidth && el.getBoundingClientRect().bottom < document.querySelector('#legend').getBoundingClientRect().top));
        }
        const note = await page.locator('.tour-note').innerText();
        check(label + ' ' + lens + ' note matches operation ' + step,
          pattern.test(note) && note === await page.locator('#presetNote').textContent(), note);
      }
    }
    await page.setViewportSize({ width: 390, height: 500 });
    for (const step of [5, 6]) {
      await page.selectOption('#operation', String(step));
      await settle(page);
      await bitboardColors(label + ' 390×500', step);
    }
    await page.setViewportSize({ width: 334, height: 500 });
    await settle(page);
    const slider = page.locator('#now');
    await slider.press('Home');
    await page.evaluate(() => {
      const samples = [];
      const observer = new MutationObserver(() => {
        const current = window.__VIZ_API__.state;
        if (current.playing) samples.push([current.step, Number(document.querySelector('#now').value)]);
      });
      observer.observe(document.querySelector('#tau'), { childList: true, subtree: true });
      window.__stopSliderWatch = () => { observer.disconnect(); return samples; };
    });
    await page.locator('#play').click();
    check(label + ' playback advances', await until(page, () => window.__VIZ_API__.state.step >= 1));
    await page.locator('#stage').focus();
    await page.keyboard.press('Space');
    const samples = await page.evaluate(() => window.__stopSliderWatch());
    check(label + ' slider and scene stay synchronized during playback',
      samples.length > 0 && samples.every(([step, sliderStep]) => step === sliderStep), JSON.stringify(samples));
    const pausedStep = (await state()).step;
    equal(label + ' paused slider matches the scene', Number(await slider.inputValue()), pausedStep);
    await slider.press('ArrowRight');
    await settle(page);
    equal(label + ' next arrow moves one visible step', (await state()).step, Math.min(pausedStep + 1, card.max));
  }
  equal(label + ' fits the book frame', [await overflowX(page),
    await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)], [0, 0]);
  if (lang === 'en') equal(label + ' no visible Chinese', await cjkLeftovers(page), []);
}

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
  equal(prefix + ' opens on Close with an inert background', await modalState(), [true, 'true', 'drawerClose']);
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
  equal(prefix + ' Tab wraps to Close', await modalState(), [true, 'true', 'drawerClose']);
  await page.keyboard.press('Escape');
  equal(prefix + ' Escape closes the dialog and restores focus', [await drawer.evaluate(el => el.hidden), ...await modalState()],
    [true, false, null, 'infoBtn']);
}

try {
  await T.goto(BOOK, ID, '?lang=en');
  await settle(page);
  await mathematics();
  await encodingBoundaries();
  await fractionalClock();
  if (T.results.every(({ ok }) => ok)) {
    for (const lang of ['zh', 'en']) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await T.goto(BOOK, ID, '?lang=' + lang);
      await settle(page);
      await shellChecks(lang);
      await controls(lang);
      await page.setViewportSize({ width: 334, height: 500 });
      for (const card of CARDS) await embed(lang, card);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await stageFirstChecks(T, BOOK, ID, { solid: true });
    for (const card of CARDS) {
      const still = await openStill(T, BOOK, ID, card.id, 'en');
      const result = await still.evaluate(() => [window.__VIZ_API__.state.step, document.querySelector('#readout').textContent]);
      check(card.id + ' static frame matches the chapter', result[0] === card.step &&
        (card.lead instanceof RegExp ? card.lead.test(result[1]) : card.lead === result[1]), String(result));
      await still.context().close();
    }
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console errors, page errors or failed requests', T.errors, []);
  equal('no unexpected external requests in standalone labs or linked cards', [...external], []);
  await T.finish();
}
