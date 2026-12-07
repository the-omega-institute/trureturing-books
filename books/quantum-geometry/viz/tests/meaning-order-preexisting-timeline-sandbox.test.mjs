import { readFileSync } from 'node:fs';
import { isDeepStrictEqual as same } from 'node:util';
import { cjkLeftovers, inkShare, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'meaning-order-preexisting-timeline-sandbox';
const CARDS = [
  ["dead-periodic-crystal-zero-time", 8, "a × b = 0", "Dead crystal"],
  ["meaning-as-nonabelian-commutator", 8, "(−1, −1, 1)", "Commutator"],
  ["origin-locked-eight-step-geodesic-timeline", 8, "(−1, −1, 1)", "Mediant timeline"],
  ["kleinaddr64-foveal-unsealing-slider", 3, "[59:54] = 63", "KleinAddr64"],
  ["target-reaiming-nonfatalistic-freedom", 8, "(−2, 1, 2)", "New target"]
];

const T = await session();
await stageFirstChecks(T, BOOK, ID);
const { check } = T;
const page = await T.open(BOOK, ID, '?lang=en', { reducedMotion: 'reduce' });
const number = value => {
  const [p, q = 1] = Array.isArray(value) ? value : value.replaceAll('−', '-').split('/');
  return Number(p) / Number(q);
};
const near = (actual, expected) => Math.abs(actual - expected) < 1e-12;
const state = () => page.evaluate(() => window.MEANING_DEBUG.state);
const pick = async index => {
  const [id, t] = CARDS[index];
  await page.locator('[data-preset="' + id + '"]').click();
  await page.locator('#now').fill(String(t));
  await settle(page);
};

check('the five cards are available in order', JSON.stringify(await page.locator('[data-preset]').evaluateAll(
  buttons => buttons.map(button => button.dataset.preset))) === JSON.stringify(CARDS.map(([id]) => id)));
const missingBadges = await page.locator('#basis .lean').evaluateAll(boxes =>
  ['num', 'argued', 'model', 'open'].filter(kind => !boxes.some(box => box.classList.contains(kind))));
check('the evidence panel distinguishes numerical, argued, model and open claims', missingBadges.length === 0, missingBadges.join(', '));
const frozenBadges = await page.locator('#basis .lean.frozen').evaluateAll(boxes =>
  boxes.map(box => box.querySelector('.ok')?.textContent.trim()));
check('the evidence panel has 3 FROZEN boxes', frozenBadges.length === 3
  && frozenBadges.every(badge => badge === 'FROZEN'), JSON.stringify(frozenBadges));
const leanBadges = await page.locator('#basis .lean:not(.num):not(.argued):not(.model):not(.open):not(.frozen)').evaluateAll(
  boxes => boxes.map(box => box.querySelector('.ok')?.firstChild?.textContent.trim()));
check('the evidence panel has 17 book-cited Lean boxes', leanBadges.length === 17
  && leanBadges.every(badge => badge === 'LEAN ✓'), JSON.stringify(leanBadges));

for (const [index, [id, , key, detail]] of CARDS.entries()) {
  await pick(index);
  const actual = await page.locator('#roKey').textContent();
  const secondary = await page.locator('#roKeySub').textContent();
  check(id + ' shows its mathematical reading', (await state()).preset === id
    && actual.includes(key) && secondary.includes(detail), actual + secondary);
}

const cross = (u, v) => u.map((_, i) => u[(i + 1) % 3] * v[(i + 2) % 3] - u[(i + 2) % 3] * v[(i + 1) % 3]);
const dot = (u, v) => u.reduce((sum, x, i) => sum + x * v[i], 0);
const start = [1, 0, 1], target = [0, 1, 1];
const mediants = (from, to) => {
  let points = [from, to];
  for (let level = 0; level < 3; level++) {
    points = points.flatMap((point, i) => i === points.length - 1
      ? [point] : [point, point.map((x, j) => x + points[i + 1][j])]);
  }
  return points;
};
const points = mediants(start, target);
const core = await page.evaluate(() => ({
  line: window.MEANING_DEBUG.core.timeline(), words: window.MEANING_DEBUG.core.words()
}));
const meaning = cross(start, target);
const fidelity = points.map(point => dot(point, target) ** 2 / (dot(point, point) * dot(target, target)));
check('three mediant levels produce nine points with strictly increasing fidelity',
  same(core.line.pts, points) && fidelity.every((value, i) => near(value, number(core.line.kappa[i]))
    && (i === 0 || value > fidelity[i - 1])));
check('each timeline edge conserves the same cross product',
  same(core.line.M, meaning) && points.slice(1).every((point, i) => same(cross(points[i], point), meaning)));
const bins = [9n, 27n, 45n, 63n];
let word = bins.reduce((acc, bin, i) => acc | bin << BigInt(54 - 6 * i), 0n);
check('each unsealing beat shifts six bits and flips the sheet flag', core.words.every(hex => {
  const result = BigInt(hex) === word;
  const mask = (1n << 60n) - 1n, sheet = 1n << 63n;
  word = (((word & mask) << 6n) & mask) | ((word & sheet) ^ sheet);
  return result;
}));
await pick(1);
await page.locator('[data-order="ba"]').click();
await settle(page);
check('the reverse-order control negates the current meaning', same((await state()).meaning, cross(target, start)));
await pick(4);
await page.locator('[data-mode="drift"]').click();
await settle(page);
check('the walk control selects the drift model', (await state()).mode === 'drift');

const lens = page.locator('#lensToggleBtn');
const previousLens = await lens.getAttribute('aria-pressed');
await lens.click();
await settle(page);
check('the lens button toggles its pressed state', await lens.getAttribute('aria-pressed') !== previousLens);
await page.locator('[data-cam="edge"]').click();
await settle(page);
check('the camera control applies the edge view', (await state()).cam === 'edge');
const ink = await inkShare(page, '#cv');
check('the stage canvas draws after the controls change', ink > 0.001, String(ink));

const regression = 'T-RG1-MEANING-Q0-TITLE';
const exactKappa = (u, v) => {
  const numerator = dot(u, v) ** 2;
  const denominator = dot(u, u) * dot(v, v);
  let a = numerator, b = denominator;
  while (b !== 0) [a, b] = [b, a % b];
  return [numerator / a, denominator / a];
};
const q0 = [1, 0, 1], driftTarget = [1, 2, 0];
const sharpTurnTarget = [3, 1, 3], sharpTurnTau = 81 / 256;
const selfPoints = mediants(q0, q0);
const selfKappa = selfPoints.map(point => exactKappa(point, q0));
const nineOnes = Array.from({ length: 9 }, () => [1, 1]);
const zero = [0, 0, 0];
const titleA = page.locator('#plotTitle'), titleB = page.locator('#plotTitleB');
const metaA = page.locator('#plotMeta');
for (const lang of ['en', 'zh']) {
  await T.goto(BOOK, ID, '?lang=' + lang, page);
  for (const [lensIndex, lensName] of ['algebra', 'observer'].entries()) {
    await pick(4);
    const cardSelected = (await state()).preset === CARDS[4][0];
    if ((await state()).lens !== lensIndex) await lens.click();
    await page.locator('[data-aim="1,0,1"]').click();
    await page.locator('#now').fill('8');
    await settle(page);
    const label = regression + ' (' + lang + ', ' + lensName + ')';
    const self = await page.evaluate(() => window.MEANING_DEBUG.core.timeline([1, 0, 1]));
    const current = await state();
    check(label + ' self-aim has nine exact unit fidelities and zero cross product',
      cardSelected && current.scene === 'aim' && current.lens === lensIndex && same(current.aim, q0)
      && same(self.pts, selfPoints) && same(selfKappa, nineOnes)
      && same(self.kappa, Array(9).fill('1')) && same(cross(q0, q0), zero)
      && same(self.M, zero) && same(current.meaning, zero), JSON.stringify({ self, current }));
    const meta = await metaA.textContent();
    check(label + ' self-aim fidelity readout is κ = 1', meta === 'κ = 1', meta);
    const fidelityTitle = await titleA.textContent();
    check(label + ' self-aim fidelity title is flat',
      /κ ≡ 1/.test(fidelityTitle)
      && !/rising strictly|严格上升|every step comes closer|每走一步都更近/i.test(fidelityTitle), fidelityTitle);
    const meaningTitle = await titleB.textContent();
    check(label + ' self-aim meaning title states zero',
      /\(0, 0, 0\)|M = 0|0 at every step|每步意义均为 0/.test(meaningTitle)
      && !/in units of M|以 M 为单位|adds one share a step|每步加一份/i.test(meaningTitle), meaningTitle);

    await page.locator('[data-aim="1,2,0"]').click();
    await page.locator('[data-mode="drift"]').click();
    await page.locator('#now').fill('3');
    await settle(page);
    const drift = await page.evaluate(() => window.MEANING_DEBUG.core.drift([1, 2, 0]));
    const driftKappa = drift.pts.map(point => exactKappa(point, driftTarget));
    const driftValues = driftKappa.map(number);
    const ladderValues = mediants(q0, driftTarget).map(point => number(exactKappa(point, driftTarget)));
    const driftState = await state();
    const driftTitle = await titleA.textContent();
    const rising = lang === 'en' ? /mediant (?:ladder rises strictly|line steps) to 1/ : /中项(?:阶梯严格升至|线步步逼近) 1/;
    const wandering = lang === 'en' ? /random drift (?:is non-monotonic|wanders)/ : /随机漂移(?:非单调|来回徘徊)/;
    check(label + ' drift title distinguishes rising mediants and non-monotonic drift',
      ladderValues.every((value, i) => i === 0 || value > ladderValues[i - 1])
      && driftValues.some((value, i) => i > 0 && value < driftValues[i - 1])
      && driftValues.some((value, i) => i > 0 && value > driftValues[i - 1])
      && rising.test(driftTitle) && wandering.test(driftTitle), driftTitle);
    const [p, q] = driftKappa[3];
    const fraction = q === 1 ? String(p) : p + '/' + q;
    const driftMeta = await metaA.textContent();
    check(label + ' active drift readout matches exact κ at whole step 3',
      driftState.mode === 'drift' && same(driftState.aim, driftTarget)
      && driftState.exact && driftState.k === 3 && same(drift.kappa, driftKappa)
      && driftValues[3] !== ladderValues[3]
      && driftMeta === (lang === 'en' ? 'drift' : '漂移') + ' κ = ' + fraction,
      driftMeta + ' (expected ' + fraction + ')');
  }
}
// Sample the actual canvas calls and use the plot transforms to recover data coordinates.
const sampleStrips = (stop = null) => page.evaluate(async stop => {
  const { kit, palette } = TRV;
  const play = document.querySelector('#playBtn');
  const snapshot = () => {
    const plots = {};
    const plot = kit.plot;
    const ctx = CanvasRenderingContext2D.prototype;
    const hooks = {
      beginPath() { plots[this.canvas.id].path = []; },
      moveTo(x, y) { plots[this.canvas.id].path.push([x, y]); },
      lineTo(x, y) { plots[this.canvas.id].path.push([x, y]); },
      stroke() {
        const strip = plots[this.canvas.id];
        const dashed = this.getLineDash().length > 0;
        if (this.strokeStyle === palette.magenta && dashed && strip.path.length > 2) {
          strip.curve = strip.path.map(([x, y]) => [strip.graph.invX(x), strip.graph.invY(y)]);
        }
        if (this.canvas.id === 'plot' && this.strokeStyle === palette.dim && dashed && strip.path.length > 2) {
          strip.comparisonCurve = strip.path.map(([x, y]) => [strip.graph.invX(x), strip.graph.invY(y)]);
        }
        if (this.canvas.id === 'plot' && this.strokeStyle === palette.cyan && !dashed && strip.path.length > 2) {
          strip.mediantCurve = strip.path.map(([x, y]) => [strip.graph.invX(x), strip.graph.invY(y)]);
        }
        if (this.canvas.id === 'plotB' && this.strokeStyle === palette.violet && !dashed && strip.path.length > 2) {
          strip.wordCurve = strip.path.map(([x, y]) => [strip.graph.invX(x), strip.graph.invY(y)]);
        }
      },
      arc(x, y) {
        const strip = plots[this.canvas.id];
        if (this.fillStyle === palette.amber) strip.markers.push([strip.graph.invX(x), strip.graph.invY(y)]);
      },
      fillText(text) {
        if (this.textAlign === 'left') plots[this.canvas.id].labels.push(text);
      }
    };
    const originals = {};
    for (const [name, record] of Object.entries(hooks)) {
      const original = originals[name] = ctx[name];
      ctx[name] = function (...args) {
        if (plots[this.canvas.id]) record.apply(this, args);
        return original.apply(this, args);
      };
    }
    kit.plot = (canvas, options) => {
      const graph = plot(canvas, options);
      if (canvas.id === 'plot' || canvas.id === 'plotB') {
        plots[canvas.id] = { graph, path: [], markers: [], curve: [], labels: [] };
      }
      return graph;
    };
    try {
      kit.flush();
      const { tau, exact, playing, scene, mode, aim, lens, preset, order, meaning, word } = MEANING_DEBUG.state;
      const a = plots.plot, b = plots.plotB;
      return {
        tau, exact, playing, scene, mode, aim, lens, preset, labels: b?.labels, labelsA: a?.labels,
        markerA: a?.markers, markerB: b?.markers, curve: a?.curve, mediantCurve: a?.mediantCurve,
        comparisonCurve: a?.comparisonCurve, sandCurve: b?.curve, wordCurve: b?.wordCurve,
        order, meaning, word,
        stageLegend: [...document.querySelectorAll('#legend > span')].map(el => ({
          cls: el.querySelector('.sw')?.className ?? '',
          text: el.textContent.trim()
        })),
        titleA: document.querySelector('#plotTitle').textContent,
        titleB: document.querySelector('#plotTitleB').textContent,
        metaA: document.querySelector('#plotMeta').textContent,
        metaB: document.querySelector('#plotMetaB').textContent,
        hud: document.querySelector('#hudSub').textContent,
        roKey: document.querySelector('#roKey').textContent,
        roMeaning: document.querySelector('#roMeaning').textContent,
        step: document.querySelector('#roStep').textContent
      };
    } finally {
      kit.plot = plot;
      Object.assign(ctx, originals);
    }
  };
  if (stop === null) return snapshot();

  const rewind = document.querySelector('#rewindBtn');
  rewind.click();
  await new Promise(resolve => requestAnimationFrame(resolve));
  if (stop === 'live') {
    return new Promise((resolve, reject) => {
      let frame;
      const capture = () => {
        const { tau } = MEANING_DEBUG.state;
        if (tau < 0.15) {
          frame = requestAnimationFrame(capture);
          return;
        }
        clearTimeout(timeout);
        try {
          resolve(snapshot());
        } catch (error) {
          reject(error);
        } finally {
          rewind.click();
        }
      };
      const timeout = setTimeout(() => {
        cancelAnimationFrame(frame);
        rewind.click();
        reject(new Error('Play did not produce a fractional frame'));
      }, 15000);
      play.click();
      frame = requestAnimationFrame(capture);
    });
  }

  // Drive the real Play handler with controlled frame timestamps to inspect
  // specified fractional positions on the 1.15-step/s rail.
  const raf = window.requestAnimationFrame, cancel = window.cancelAnimationFrame;
  const now = performance.now();
  let nextId = 0;
  const frames = new Map();
  window.requestAnimationFrame = callback => (frames.set(++nextId, callback), nextId);
  window.cancelAnimationFrame = id => frames.delete(id);
  const perfNow = performance.now;
  performance.now = () => now;
  const drawFrame = time => {
    const pending = [...frames.values()];
    frames.clear();
    for (const callback of pending) callback(time);
  };
  try {
    play.click();
    const duration = 1000 * stop / 1.15;
    const frameCount = Math.ceil(duration / 90);
    for (let i = 1; i <= frameCount; i++) {
      drawFrame(now + i / frameCount * duration);
    }
    return snapshot();
  } finally {
    rewind.click();
    drawFrame(now);
    window.requestAnimationFrame = raf;
    window.cancelAnimationFrame = cancel;
    performance.now = perfNow;
    kit.flush();
  }
}, stop);

const interpolate = (a, b, fraction) => a + (b - a) * fraction;
const along = (points, tau) => {
  const k = Math.min(Math.floor(tau), points.length - 2);
  return points[k].map((value, i) => interpolate(value, points[k + 1][i], tau - k));
};
const kappaAt = (points, aim, tau) => {
  const p = along(points, tau);
  return dot(p, aim) ** 2 / (dot(p, p) * dot(aim, aim));
};
const curveAt = (curve, tau) => {
  const next = curve?.findIndex(([x]) => x >= tau - 1e-12);
  if (!(next > 0)) return NaN;
  const [[x0, y0], [x1, y1]] = curve.slice(next - 1, next + 1);
  return interpolate(y0, y1, (tau - x0) / (x1 - x0));
};
const sandTau = 1.31675;
const sandThresholds = Array.from({ length: 48 }, (_, i) => (2 * i + 1) / 12);
const sandBoundaries = [0, ...sandThresholds, 8];
const segments = (curve = []) => curve.slice(1).map((point, i) => [curve[i], point]);

const swatchText = (legend, color) => legend
  .filter(({ cls }) => cls.split(/\s+/).includes(color))
  .map(({ text }) => text);

const assertCommutatorLegend = (sample, lang, lensIndex, label, expectedOrder) => {
  const { scene, lens: activeLens, order, meaning, stageLegend, hud, roKey, roMeaning } = sample;
  const [a, b] = expectedOrder === 'ab' ? ['q₀', 'q*'] : ['q*', 'q₀'];
  const vector = expectedOrder === 'ab' ? cross(start, target) : cross(target, start);
  const coordinates = '(' + vector.join(', ').replaceAll('-', '−') + ')';
  const product = `${a} × ${b}`;
  const violet = lensIndex ? (lang === 'en' ? 'meaning axis' : '意义轴') : product;
  const magenta = lensIndex ? (lang === 'en' ? 'area of the meaning' : '意义的面积')
    : `${lang === 'en' ? 'parallelogram' : '平行四边形'} ${a} ∧ ${b}`;
  const hudMatches = lensIndex
    ? hud.startsWith(lang === 'en' ? 'swap the order and the meaning turns over' : '换次序意义就反向')
    : hud.includes(`[0 : ${product}]`);
  check(`ARCH-R20-COMMUTATOR-ORDER-LEGEND ${label} ${expectedOrder} stage legend and HUD agree with the ordered meaning`,
    scene === 'commutator' && activeLens === lensIndex && order === expectedOrder && same(meaning, vector)
    && roKey === `M(${a}, ${b}) = ${coordinates}` && roMeaning === `${product} = ${coordinates} · 3`
    && same(swatchText(stageLegend, 'vi'), [violet]) && same(swatchText(stageLegend, 'mg'), [magenta]) && hudMatches,
    JSON.stringify({ order, meaning, stageLegend, hud, roKey, roMeaning }));
};

const wordLevels = [0, 63, 0, 63, 0, 63, 0, 63, 0];
const assertWordShelves = ({ wordCurve, preset, lens: activeLens }, lensIndex, label) => {
  const path = segments(wordCurve);
  const shelves = path.filter((_, i) => i % 2 === 0);
  const risers = path.filter((_, i) => i % 2 === 1);
  const atBeat = (x, beat) => Math.abs(x - beat) <= 1e-8;
  check(`ARCH-R20-WORD-SHELF-TIMING ${label} violet curve has nine alternating shelves and eight integer-beat risers`,
    preset === CARDS[3][0] && activeLens === lensIndex && shelves.length === 9 && risers.length === 8
    && shelves.every(([[x0, y0], [x1, y1]], i) =>
      atBeat(x0, i) && (i === 8 ? x1 > 8 : atBeat(x1, i + 1))
      && near(y0, wordLevels[i]) && near(y1, wordLevels[i]))
    && risers.every(([[x0, y0], [x1, y1]], i) =>
      atBeat(x0, i + 1) && near(x0, x1) && near(y0, wordLevels[i]) && near(y1, wordLevels[i + 1])),
    JSON.stringify({ shelves, risers }));
};

const assertWordPlay = (sample, stop, lensIndex, label) => {
  const { tau, exact, playing, scene, lens: activeLens, word: { beat, sheet }, metaB, markerB, wordCurve } = sample;
  const expectedBeat = Math.floor(stop === 'live' ? tau + 1e-9 : stop);
  const y = wordLevels[expectedBeat];
  const marker = markerB?.[0];
  const shelf = segments(wordCurve).find(([[x0, y0], [x1, y1]]) =>
    x1 > x0 && tau >= x0 - 1e-12 && tau <= x1 + 1e-12 && near(y0, y) && near(y1, y));
  check(`ARCH-R20-WORD-SHELF-TIMING ${label} ${stop === 'live' ? 'live Play' : `Play at τ = ${stop}`} marker lies on the active bit-63 shelf`,
    scene === 'word' && activeLens === lensIndex && playing && !exact && tau > 0 && tau < 8
    && (stop === 'live' || near(tau, stop)) && beat === expectedBeat && sheet === y / 63
    && metaB === `bit 63 = ${sheet}` && !!shelf && markerB?.length === 1
    && Math.abs(marker[0] - tau) <= 1e-9 && Math.abs(marker[1] - shelf[0][1]) <= 1e-9,
    JSON.stringify({ tau, beat, sheet, metaB, marker, shelf, wordCurve: shelf ? undefined : wordCurve }));
};

const assertAimLegend = (sample, lang, lensIndex, label, mode, aim, name) => {
  const { scene, aim: activeAim, mode: activeMode, lens: activeLens, stageLegend } = sample;
  const magenta = swatchText(stageLegend, 'mg');
  const stageText = stageLegend.map(({ text }) => text).join(' · ');
  const selfAim = same(aim, q0);
  const drift = lang === 'en' ? 'random drift' : '随机漂移';
  const step = lensIndex ? (lang === 'en' ? 'meaning of each step' : '每步的意义') : 'sk ∧ sk+1';
  const matches = selfAim
    ? magenta.length === 0 && !/random drift|随机漂移|meaning axis|意义轴|q₀ × q\*′/.test(stageText)
      && stageLegend.some(({ text }) => text.includes('M ≡ 0') && text.includes(lang === 'en' ? 'crystal' : '晶体'))
      && stageText.includes('q*′ = q₀')
    : same(magenta, [mode === 'drift' ? drift : step]);
  check(`ARCH-R20-SELF-AIM-STAGE-LEGEND ${label} ${mode} ${name} stage legend lists the drawn geometry`,
    scene === 'aim' && same(activeAim, aim) && activeMode === mode && activeLens === lensIndex && matches,
    JSON.stringify({ aim: activeAim, mode: activeMode, stageLegend }));
};

const assertCrystalStrips = (sample, lang, lensIndex, label) => {
  const { titleA, titleB, labelsA, comparisonCurve, sandCurve, preset, lens: activeLens } = sample;
  const crystalHeading = lang === 'en' ? /crystal steps κ\(cₖ, cₖ₊₁\) ≡ 1/ : /晶体相邻步 κ\(cₖ, cₖ₊₁\) ≡ 1/;
  const mediantHeading = lang === 'en' ? /mediant κ\(sₖ, q\*\) climbs from 1\/4 to 1/ : /中项线对目标 κ\(sₖ, q\*\) 从 1\/4 升到 1/;
  const neighboringHeading = lang === 'en' ? /fidelity of neighbou?ring steps|κ\(sₖ, sₖ₊₁\)/i : /相邻两步的保真度|κ\(sₖ, sₖ₊₁\)/;
  const expectedLabels = lang === 'en' ? ['crystal κ(cₖ, cₖ₊₁)', 'mediant κ(sₖ, q*)']
    : ['晶体 κ(cₖ, cₖ₊₁)', '中项线 κ(sₖ, q*)'];
  check(`A19-1 ${label} Strip A heading distinguishes adjacent crystal steps from fidelity to the mediant target`,
    preset === CARDS[0][0] && activeLens === lensIndex && crystalHeading.test(titleA)
    && mediantHeading.test(titleA) && !neighboringHeading.test(titleA), titleA);
  check(`A19-1 ${label} Strip A legend names the two fidelity comparisons`, same(labelsA, expectedLabels),
    JSON.stringify({ labelsA, expectedLabels }));
  const first = comparisonCurve?.[0], last = comparisonCurve?.at(-1);
  check(`A19-1 ${label} Strip A dim dashed comparison runs from (0, 1/4) to (8, 1)`,
    first && last && near(first[0], 0) && near(first[1], 0.25) && near(last[0], 8) && near(last[1], 1),
    JSON.stringify({ first, last }));

  const sampleMean = lang === 'en' ? /sample mean/i : /样本平均/;
  const fluctuates = lang === 'en' ? /fluctuat/i : /涨落/;
  const cancels = lang === 'en' ? /cancel/i : /相消/;
  const monotonicDecrease = lang === 'en' ? /shrinks|monotonic(?:ally)?|step.by.step/i : /越平均越小|单调|逐步缩小|粒粒变小/;
  check(`A19-2 ${label} Strip B heading names rounded N and fluctuating, cancelling sample means`,
    titleB.includes('N = round(6τ)') && sampleMean.test(titleB) && fluctuates.test(titleB)
    && cancels.test(titleB) && !monotonicDecrease.test(titleB), titleB);
  const sandSegments = segments(sandCurve);
  const shelves = sandSegments.filter((_, i) => i % 2 === 0);
  const risers = sandSegments.filter((_, i) => i % 2 === 1);
  const invalidShelves = shelves.filter(([[x0, y0], [x1, y1]], i) =>
    !near(x0, sandBoundaries[i]) || !near(x1, sandBoundaries[i + 1]) || !near(y0, y1));
  const invalidRisers = risers.filter(([[x0], [x1]], i) =>
    !near(x0, x1) || !near(x0, sandThresholds[i]));
  check(`A19-2 ${label} Strip B dashed sand curve has 49 horizontal shelves and all 48 rounding risers`,
    shelves.length === 49 && risers.length === 48 && invalidShelves.length === 0 && invalidRisers.length === 0,
    JSON.stringify({ shelves: shelves.length, risers: risers.length,
      firstInvalidShelf: invalidShelves[0], firstInvalidRiser: invalidRisers[0] }));
};

const assertSandPlay = (sample, stop, lensIndex, label) => {
  const { tau, exact, playing, preset, lens: activeLens, metaB, markerB, sandCurve } = sample;
  const n = Math.round(6 * tau);
  const marker = markerB?.[0];
  const shelf = segments(sandCurve).find(([[x0, y0], [x1, y1]]) =>
    x1 - x0 > 1e-12 && tau >= x0 - 1e-12 && tau <= x1 + 1e-12
    && near(y0, y1) && Math.round(6 * (x0 + x1) / 2) === n);
  const discrepancy = shelf && marker ? Math.abs(shelf[0][1] - marker[1]) : null;
  const chordY = shelf ? shelf[0][1] : curveAt(sandCurve, tau);
  const detail = JSON.stringify({ tau, playing, exact, metaB, marker, shelf, discrepancy,
    chordDiscrepancy: marker ? Math.abs(chordY - marker[1]) : null });
  check(`A19-2 ${label} Play readout reports ${stop === 'live' ? 'rounded N' : 'N = 8'}`,
    playing && !exact && preset === CARDS[0][0] && activeLens === lensIndex && tau > 0 && tau < 8
    && (stop === 'live' || (near(tau, sandTau) && n === 8)) && metaB === `N = ${n}`, detail);
  const onShelf = check(`A19-2 ${label} amber marker lies on the dashed sand shelf within 1e-9`,
    markerB?.length === 1 && near(marker[0], tau) && discrepancy !== null && discrepancy < 1e-9, detail);
  if (onShelf) console.log(`A19-2 ${label} sand shelf sample ${detail}`);
};

const assertDriftSum = ({ tau, metaB, hud, markerB }, drift, label) => {
  const k = Math.floor(tau);
  const sum = interpolate(drift.sums[k], drift.sums[k + 1], tau - k);
  const signed = sum.toFixed(2).replace('-', '−');
  const hudSum = hud.match(/≈ ([−+]?\d+\.\d{2})·M′/)?.[1];
  check(`A18-1 ${label} HUD, Strip B readout and amber marker share the signed sum`,
    (near(tau, 7.5) ? near(sum, 4.5) : sum < 0)
    && hudSum === signed && metaB === `Σ ≈ ${signed}·M`
    && markerB?.length === 1 && near(markerB[0][0], tau) && near(markerB[0][1], sum),
    JSON.stringify({ tau, sum, hud, metaB, markerB }));
};
const assertFractionalDrift = (sample, drift, lang, lensIndex, stop, label) => {
  const { tau, exact, playing, scene, mode, aim, lens: activeLens, metaA, markerA, curve } = sample;
  const p = along(drift.pts, tau);
  const kappa = kappaAt(drift.pts, driftTarget, tau);
  const curveY = curveAt(curve, tau);
  const expectedMetaA = (lang === 'en' ? 'drift' : '漂移') + ' κ ≈ ' + kappa.toFixed(3);
  check('A17-1 / Q17-1 ' + label + ' samples the active fractional drift',
    playing && !exact && tau > 0 && tau < 2 && (stop === 'live' || near(tau, stop))
    && scene === 'aim' && mode === 'drift' && same(aim, driftTarget) && activeLens === lensIndex,
    JSON.stringify({ tau, stop, exact, playing, scene, mode, aim, activeLens }));
  assertDriftSum(sample, drift, label);
  check('Q17-2 ' + label + ' Strip A readout and amber marker show continuous fidelity',
    (stop !== 1.5 || (p.every((value, i) => near(value, [-0.5, -2, 0.5][i])) && near(kappa, 9 / 10)))
    && metaA === expectedMetaA && markerA?.length === 1 && near(markerA[0][0], tau) && near(markerA[0][1], kappa),
    JSON.stringify({ tau, p, kappa, expectedMetaA, metaA, markerA }));
  check('Q17-2 ' + label + ' Strip A dashed drift curve meets the amber marker',
    Number.isFinite(curveY) && Math.abs(curveY - kappa) < 1e-3
    && markerA?.length === 1 && Math.abs(curveY - markerA[0][1]) < 1e-3,
    JSON.stringify({ tau, kappa, curveY, markerA }));
};

const assertSharpTurn = (sample, drift, lang, lensIndex, stop, label) => {
  const { tau, playing, exact, scene, mode, aim, lens: activeLens, metaA, markerA, curve } = sample;
  const kappa = kappaAt(drift.pts, sharpTurnTarget, tau);
  const curveY = curveAt(curve, tau);
  const readout = Number(metaA.match(/^(?:drift|漂移) κ ≈ (\d\.\d{3})$/)?.[1]);
  const values = [kappa, curveY, markerA?.[0]?.[1], readout];
  const detail = JSON.stringify({ tau, playing, exact, scene, mode, aim, activeLens, kappa, curveY, markerA, metaA });
  check(`A18-2 / Q18-1 ${label} sharp-turn curve, marker and localized readout agree within 0.001`,
    playing && !exact && tau > 0 && tau < 1 && scene === 'aim' && mode === 'drift'
    && same(aim, sharpTurnTarget) && activeLens === lensIndex
    && (stop === 'live' || (near(tau, stop) && near(kappa, 9 / 131081)))
    && metaA === `${lang === 'en' ? 'drift' : '漂移'} κ ≈ ${kappa.toFixed(3)}`
    && markerA?.length === 1 && near(markerA[0][0], tau)
    && Math.max(...values) - Math.min(...values) < 0.001, detail);
  check(`A18-2 / Q18-1 ${label} dashed curve contains the exact active point`,
    curve?.some(([x, y]) => near(x, tau) && near(y, kappa)), detail);
};

const stepLabel = async lang => {
  const text = await page.locator(`#roStepDt > .${lang}`).filter({ visible: true }).allTextContents();
  return text.join('').replaceAll('sk', 'sₖ');
};

const source = readFileSync(new URL(`../${ID}/main.js`, import.meta.url), 'utf8');
const driftSumLerps = [...source.matchAll(/\blerp\s*\(\s*[\w$.]+\.sums\s*\[/g)];
const computeStart = source.indexOf('function compute(s) {');
const computeEnd = source.indexOf('\n  }', computeStart);
check('A18-1 compute(s) is the sole producer of the interpolated drift sum',
  computeStart >= 0 && computeEnd > computeStart && driftSumLerps.length === 1
  && driftSumLerps[0].index > computeStart && driftSumLerps[0].index < computeEnd,
  JSON.stringify(driftSumLerps.map(({ index, 0: call }) => ({ call, line: source.slice(0, index).split('\n').length }))));

const grid = [0, 1, 2, 3];
const primitiveTargets = grid.flatMap(x => grid.flatMap(y => grid.map(z => [x, y, z])))
  .filter(aim => aim.some(Boolean) && ![2, 3].some(divisor => aim.every(value => value % divisor === 0)));
const handle = page.locator('#stageHandle');
const verifyTargetCurves = async () => {
  const nondegenerate = primitiveTargets.filter(aim => cross(q0, aim).some(Boolean));
  const walks = await page.evaluate(aims => aims.map(aim => MEANING_DEBUG.core.drift(aim).pts), primitiveTargets);
  await handle.press('Home');
  const visited = [], wrongGrid = [];
  let worst = { error: 0 };
  for (const [i, expectedAim] of primitiveTargets.entries()) {
    if (i > 0) await handle.press('ArrowRight');
    if (same(expectedAim, q0)) continue;
    const { aim, curve, mediantCurve } = await sampleStrips();
    visited.push(aim);
    for (const [walk, samples, pts] of [['drift', curve, walks[i]], ['mediant', mediantCurve, mediants(q0, expectedAim)]]) {
      if (samples?.length !== 8 * 256 + 1 || !samples.every(([x, y], j) => near(x, j / 256) && Number.isFinite(y))) {
        wrongGrid.push({ aim, walk, samples: samples?.length });
      }
      for (let j = 1; j < (samples?.length ?? 0); j++) {
        const [x0, y0] = samples[j - 1], [x1, y1] = samples[j];
        const tau = (x0 + x1) / 2;
        const error = Math.abs((y0 + y1) / 2 - kappaAt(pts, expectedAim, tau));
        if (error > worst.error) worst = { error, aim, walk, tau };
      }
    }
  }
  check('A18-2 / Q18-1 both rendered walks use the 256-subdivision grid at all 48 nondegenerate primitive targets',
    nondegenerate.length === 48 && same(visited, nondegenerate) && wrongGrid.length === 0,
    JSON.stringify({ visited, wrongGrid }));
  const bounded = check('A18-2 / Q18-1 maximum rendered midpoint chord error across all 48 targets is below 0.001',
    same(visited, nondegenerate) && Number.isFinite(worst.error) && worst.error < 0.001, JSON.stringify(worst));
  if (bounded) console.log(`A18-2 / Q18-1 midpoint chord error ${JSON.stringify(worst)}`);
};

await page.setViewportSize({ width: 1280, height: 800 });
await page.emulateMedia({ reducedMotion: 'no-preference' });
for (const lang of ['en', 'zh']) {
  await T.goto(BOOK, ID, '?lang=' + lang, page);
  const [drift, sharpDrift] = await page.evaluate(targets => targets.map(aim => MEANING_DEBUG.core.drift(aim)),
    [driftTarget, sharpTurnTarget]);
  const ordinaryLabel = `${lang === 'en' ? 'step k' : '第 k 步'} · sₖ · κ(sₖ, q*)`;
  const reaimedLabel = `${lang === 'en' ? 'step k' : '第 k 步'} · sₖ(q*′) · κ(sₖ, q*′)`;
  const legend = lang === 'en' ? ['mediant timeline', 'random drift', 'crystal'] : ['中项时间线', '随机漂移', '晶体'];
  const selfLegend = lang === 'en' ? 'q*′ = q₀ (M ≡ 0, crystal)' : 'q*′ = q₀（M ≡ 0，晶体）';
  for (const [lensIndex, lensName] of ['algebra', 'observer'].entries()) {
    await pick(4);
    if ((await state()).lens !== lensIndex) await lens.click();
    const label = `(${lang}, ${lensName})`;
    for (const mode of ['purpose', 'drift']) {
      await page.locator(`[data-mode="${mode}"]`).click();
      for (const [name, aim, expected] of [['self-aim', q0, [selfLegend]], ['non-dead aim', driftTarget, legend]]) {
        await page.locator(`[data-aim="${aim.join(',')}"]`).click();
        const sample = await sampleStrips();
        const { labels, aim: activeAim, mode: activeMode, lens: activeLens } = sample;
        check(`Q17-3 ${label} ${mode} ${name} Strip B legend lists the drawn series`,
          same(activeAim, aim) && activeMode === mode && activeLens === lensIndex && same(labels, expected),
          JSON.stringify({ labels, expected }));
        assertAimLegend(sample, lang, lensIndex, label, mode, aim, name);
      }
    }
    const wholeTau = 3, fractionalTau = 1.5;
    const reaimed = mediants(q0, driftTarget);
    await page.locator('#now').fill(String(wholeTau));
    const whole = await sampleStrips();
    const wholeLabel = await stepLabel(lang);
    check(`A18-3 ${label} Card 5 names q*′ and reads mediant κ = 169/250 at step 3`,
      wholeLabel === reaimedLabel && whole.exact && whole.tau === wholeTau && same(whole.aim, driftTarget)
      && same(exactKappa(reaimed[wholeTau], driftTarget), [169, 250]) && whole.step.endsWith('κ = 169/250'),
      JSON.stringify({ label: wholeLabel, step: whole.step }));
    for (const stop of [0.46, 1.5]) {
      await page.locator('#tauRange').fill(String(stop));
      const paused = await state();
      check(`Card 5 ${label} paused slider snaps τ = ${stop} to its whole step`,
        !paused.playing && paused.tau === Math.round(stop), JSON.stringify({ tau: paused.tau, playing: paused.playing }));
      const sample = await sampleStrips(stop);
      assertFractionalDrift(sample, drift, lang, lensIndex, stop, `${label} τ = ${stop}`);
      if (stop === fractionalTau) {
        const currentLabel = await stepLabel(lang);
        check(`A18-3 ${label} Card 5 names q*′ and reads mediant κ ≈ 0.5000 at τ = 1.5`,
          currentLabel === reaimedLabel && !sample.exact && near(sample.tau, fractionalTau)
          && same(sample.aim, driftTarget) && near(kappaAt(reaimed, driftTarget, fractionalTau), 0.5)
          && sample.step.endsWith('κ ≈ 0.5000'), JSON.stringify({ label: currentLabel, step: sample.step }));
      }
    }
    assertFractionalDrift(await sampleStrips('live'), drift, lang, lensIndex, 'live', `${label} live Play`);
    const late = await sampleStrips(7.5);
    check(`A18-1 ${label} samples the active late fractional drift`,
      late.playing && !late.exact && near(late.tau, 7.5) && late.scene === 'aim' && late.mode === 'drift'
    && same(late.aim, driftTarget) && late.lens === lensIndex,
    JSON.stringify({ tau: late.tau, exact: late.exact, playing: late.playing, mode: late.mode, aim: late.aim, lens: late.lens }));
    assertDriftSum(late, drift, `${label} τ = 7.5`);

    // The handle's keyboard navigation cycles through all primitive targets, including those without a chip.
    await handle.press('End');
    const sharpIndex = primitiveTargets.findIndex(aim => same(aim, sharpTurnTarget));
    for (let i = primitiveTargets.length - 1; i > sharpIndex; i--) await handle.press('ArrowLeft');
    assertSharpTurn(await sampleStrips(sharpTurnTau), sharpDrift, lang, lensIndex, sharpTurnTau, `${label} τ = 81/256`);
    assertSharpTurn(await sampleStrips('live'), sharpDrift, lang, lensIndex, 'live', `${label} live Play`);
    if (lang === 'en' && lensIndex === 0) await verifyTargetCurves();

    for (const [index, [id]] of CARDS.slice(0, 4).entries()) {
      await pick(index);
      const currentLabel = await stepLabel(lang);
      check(`A18-3 ${label} Card ${index + 1} names the original target q*`,
        (await state()).preset === id && currentLabel === ordinaryLabel, currentLabel);
      if (index === 0) {
        assertCrystalStrips(await sampleStrips(), lang, lensIndex, label);
        assertSandPlay(await sampleStrips(sandTau), sandTau, lensIndex, `${label} τ = ${sandTau}`);
        assertSandPlay(await sampleStrips('live'), 'live', lensIndex, `${label} live Play`);
      }
      if (index === 1) {
        for (const order of ['ab', 'ba']) {
          await page.locator(`[data-order="${order}"]`).click();
          assertCommutatorLegend(await sampleStrips(), lang, lensIndex, label, order);
        }
      }
      if (index === 3) {
        assertWordShelves(await sampleStrips(), lensIndex, label);
        for (const stop of [0.58, 1.58, 'live']) {
          assertWordPlay(await sampleStrips(stop), stop, lensIndex, label);
        }
      }
    }
  }
}
await page.setViewportSize({ width: 1440, height: 900 });
await page.emulateMedia({ reducedMotion: 'reduce' });
await T.goto(BOOK, ID, '?lang=en', page);
await settle(page);
const leftovers = await cjkLeftovers(page);
check('English controls and readouts have no CJK leakage', leftovers.length === 0, leftovers.join(' | '));

await page.context().close();
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
