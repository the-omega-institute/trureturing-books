import { isDeepStrictEqual as same } from 'node:util';
import {
  cjkLeftovers, openStill, overflowX, session, settle, stageFirstChecks, stageView, until
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'minimal-arc-path-integral-volume-clock-sandbox';
const CARDS = [
  { id: 'global-span-regional-clock-path-bundle', scene: 'bundle', readout: '#roBundle', still: ['h', '3/20', 'tau', '43/50'] },
  { id: 'cayley-rotor-jet2-stationary-geodesic', scene: 'rotor', readout: '#roRotor', still: ['h0', '1/4', 'K', '37/45'] },
  { id: 'plucker-volume-clock-spindle-reciprocity', scene: 'spindle', readout: '#roSpindle', still: ['R', '4/5', 'Td', '3/5'] },
  { id: 'schwarzschild-excess-volume-and-lune-phase', scene: 'schwarz', readout: '#roSchwarz', still: ['clock', '1/2', 'vol', '4096/729'] },
  { id: 'observer-delayed-choice-and-memory-cut', scene: 'memory', readout: '#roMemory', still: ['kTime', '16/25', 'kSpace', '9/25'] }
];
const LANGUAGES = ['zh', 'en'];
const ELLIPSIS = /\u2026|\.{3}/u;
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\u3000-\u303f\uff00-\uffef]/u;
const TEXT = '.stage [class^="hud-"], .stage .tag, #presetNote, #tourBody, #readouts [id], '
  + '#roKey, #roKeySub, #roBundle, #roRotor, #roSpindle, #roSchwarz, #roMemory, #roNote, #tau, #plotMeta, #keyPill';

function installTextProbe(selector) {
  const canvasText = new Set();
  for (const method of ['fillText', 'strokeText']) {
    const draw = CanvasRenderingContext2D.prototype[method];
    CanvasRenderingContext2D.prototype[method] = function (value, ...args) {
      canvasText.add(String(value));
      return draw.call(this, value, ...args);
    };
  }
  window.pathVolumeText = () => {
    const elements = [...document.querySelectorAll(selector)];
    const drawn = [...canvasText];
    canvasText.clear();
    const displayed = elements.filter((el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }));
    return {
      text: [...elements.map((el) => el.textContent), ...drawn].join(' | '),
      visible: [...displayed.map((el) => el.innerText), ...drawn].join(' | ')
    };
  };
}

function number(value) {
  const [p, q = '1'] = value.replace('−', '-').split('/');
  return Number(p) / Number(q);
}

const close = (actual, expected, tolerance = 1e-12) => Math.abs(actual - expected) < tolerance;
const equalNumbers = (actual, expected) =>
  actual.length === expected.length && actual.every((value, i) => close(number(value), expected[i]));
const state = (page) => page.evaluate(() => window.__pathVolumeLab.state());

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });

const lab = await T.open(BOOK, ID, '?lang=en', { reducedMotion: 'reduce' });
async function click(selector) {
  await lab.locator(selector).click();
  await settle(lab);
  return state(lab);
}

await click(`[data-preset="${CARDS[0].id}"]`);
for (const [i, h] of [-3 / 10, 0, 3 / 20, 9 / 20, 3 / 5].entries()) {
  const { bundle: { exact } } = await click(`[data-hs="${i}"]`);
  // Integrate u(1−u) and (1−2u)² separately in the weak-field action.
  const kinetic = (4 * h) ** 2 / 6;
  const potential = 1 / 5 - (6 / 5) * (4 * h) / 6;
  const tau = 4 / 5 + 4 * h / 5 - 8 * h * h / 3;
  const slope = 4 / 5 - 16 * h / 3;
  check(`path bundle station ${i}: action, derivative and three shares agree`,
    equalNumbers([exact.h, exact.tau, exact.j1, exact.kin, exact.mass], [h, tau, slope, kinetic, potential])
    && close(number(exact.tau) + number(exact.kin) + number(exact.mass), 1)
    && (await lab.locator('#roBundle').textContent()).includes(`τ = ${exact.tau}`), JSON.stringify(exact));
  check(`path bundle station ${i}: the completed square has its sole maximum 43/50 at h = 3/20`,
    close(number(exact.tau), 43 / 50 - (8 / 3) * (h - 3 / 20) ** 2)
    && (i === 2 ? exact.tau === '43/50' && exact.j1 === '0' : number(exact.tau) < 43 / 50));
}

await click(`[data-preset="${CARDS[1].id}"]`);
const fidelities = ['25/3393', '97/585', '37/45', '97/585', '25/3393', '2617/40545'];
for (const [i, h] of [0, 1 / 8, 1 / 4, 3 / 8, 1 / 2, 3 / 4].entries()) {
  const { rotor: { exact, K } } = await click(`[data-hz="${i}"]`);
  const action = (x) => 9 / 16 - (x - 1 / 4) ** 2;
  const phases = [h - 1 / 8, h, h + 1 / 8].map((x) => 32 * (action(x) - action(h)));
  const rotors = phases.map((t) => [Math.cos(2 * Math.atan(t)), Math.sin(2 * Math.atan(t))]);
  const [x, y] = rotors.reduce(([a, b], [c, d]) => [a + c, b + d], [0, 0]);
  check(`Cayley station ${i}: three independently rotated rays give fidelity ${fidelities[i]}`,
    exact.K === fidelities[i] && close(K, (x * x + y * y) / 9)
    && equalNumbers([exact.K, exact.h0, ...exact.ts], [K, h, ...phases])
    && exact.psis.every((ray, j) => equalNumbers(ray, rotors[j]))
    && (await lab.locator('#roRotor').textContent()).endsWith(`= ${exact.K}`), JSON.stringify(exact));
  if (i === 2) check('stationary action jet: 9/16, 0, −1', same(exact.jet, ['9/16', '0', '−1']));
}

await click(`[data-preset="${CARDS[2].id}"]`);
for (const [i, nu] of [0, 1 / 3, 1 / 2, 3 / 4, 1].entries()) {
  const { spindle: { exact, ratio } } = await click(`[data-nu="${i}"]`);
  const angle = 2 * Math.atan(nu);
  const R = Math.sin(angle);
  const clock = Math.cos(angle);
  const sagitta = (Math.SQRT2 - 1) * R / 2;
  // Recover the central angle from the sagitta of a unit chord, then divide by 2 sin(angle/2).
  const halfAngle = 2 * Math.atan(2 * sagitta);
  const arc = i === 0 ? 1 : halfAngle / Math.sin(halfAngle);
  check(`spindle station ${i}: Pythagorean aperture, cubic volume and unit-chord arc length`,
    equalNumbers([exact.nu, exact.R, exact.Td, exact.V, exact.vol3],
      [nu, R, clock, R ** 3, Math.sin(angle / 2) ** 6])
    && close(number(exact.Td) ** 2 + number(exact.R) ** 2, 1) && close(ratio, arc)
    && (await lab.locator('#roSpindle').textContent()).includes(arc.toFixed(6)), JSON.stringify({ exact, ratio }));
}

await click(`[data-preset="${CARDS[3].id}"]`);
for (const [i, mu] of [0, 1 / 5, 1 / 3, 1 / 2, 1].entries()) {
  const { schwarz: { exact, vol } } = await click(`[data-mu="${i}"]`);
  const stretch = (1 + mu) ** 2;
  check(`Schwarzschild station ${i}: the conformal volume multiplies three length stretches`,
    equalNumbers([exact.mu, exact.clock, exact.stretch, exact.vol],
      [mu, (1 - mu) / (1 + mu), stretch, stretch ** 3])
    && close(vol, stretch ** 3)
    && (i === 0 ? exact.partner === null : close(number(exact.partner), 1 / mu))
    && (i !== 4 || (exact.vol === '64' && exact.clock === '0')), JSON.stringify(exact));
}
for (const [i, [p, q]] of [[0, 1], [1, 2], [1, 1], [2, 1], [1, 0]].entries()) {
  const { schwarz: { lune } } = await click(`[data-lune="${i}"]`);
  // Normalized squared determinant of the three rays 1, (1,1,0), (n,q²−p²,2pq).
  const n = p * p + q * q;
  const gram = (2 * p * q) ** 2 / (2 * (n ** 2 + (q * q - p * p) ** 2 + (2 * p * q) ** 2));
  check(`lune [${p}:${q}]: normalized Gram determinant`,
    lune.label === `[${p}:${q}]` && close(number(lune.gram), gram)
    && lune.gram === ['0', '4/25', '1/4', '4/25', '0'][i]
    && (await lab.locator('#roSchwarz').textContent()).includes(lune.gram), JSON.stringify(lune));
}
const positive = (await click('[data-lune="2"]')).schwarz.lune;
const negative = (await click('[data-sign="-1"]')).schwarz.lune;
check('lune orientation negates the wedge and preserves its Gram determinant',
  positive.sign === 1 && negative.sign === -1 && negative.gram === positive.gram
  && number(negative.wedge) === -number(positive.wedge));

await click(`[data-preset="${CARDS[4].id}"]`);
for (const [i, [p, q]] of [[0, 1], [1, 3], [3, 4], [1, 1], [4, 3], [1, 0]].entries()) {
  const { memory: { exact, gate } } = await click(`[data-cut="${i}"]`);
  const theta = Math.atan2(p, q);
  const time = Math.cos(theta) ** 2;
  const space = Math.sin(theta) ** 2;
  check(`coherent cut [${p}:${q}]: projection and Born shares agree`,
    gate === null && exact.label === `[${p}:${q}]`
    && equalNumbers([exact.kTime, exact.kSpace, exact.pPlus, exact.pMinus, exact.vol3],
      [time, space, time, space, space ** 3])
    && (await lab.locator('#roMemory').textContent()).includes(`${exact.pPlus} / ${exact.pMinus}`), JSON.stringify(exact));
}
const before = (await click('[data-cut="2"]')).memory.exact;
const swapped = (await click('[data-cut="4"]')).memory.exact;
check('memory-window cut [3:4] ↔ [4:3] swaps 16/25 and 9/25',
  before.kTime === '16/25' && before.kSpace === '9/25'
  && swapped.kTime === before.kSpace && swapped.kSpace === before.kTime);
for (const n of [6, 4]) {
  const program = [[5, 6], [3, 2], [7, 11]];
  const path = program.findIndex(([p, q]) => Number.isInteger(n * p / q));
  const [p, q] = program[path];
  const { memory: { exact, gate } } = await click(`[data-mode="fractran-${n}"]`);
  // Pinching deletes the off-diagonal coherence of an equal-population two-path state.
  // Both symmetric and antisymmetric detectors then receive half the weight.
  check(`FRACTRAN ${n} → ${n * p / q}: first applicable rule and equal pinched weights`,
    same(gate, { n, m: n * p / q, rule: `${p}/${q}`, path: path + 1 })
    && exact.kTime === swapped.kTime && exact.kSpace === swapped.kSpace
    && exact.pPlus === '1/2' && exact.pMinus === '1/2'
    && (await lab.locator('#roMemory').textContent()).includes('1/2 / 1/2'), JSON.stringify({ exact, gate }));
}
const coherent = (await click('[data-mode="coherent"]')).memory;
check('returning to coherence restores the weighted detector probabilities',
  coherent.gate === null && same(coherent.exact, swapped));
await lab.context().close();

for (const card of CARDS) for (const lang of LANGUAGES) {
  const page = await openStill(T, BOOK, ID, card.id, lang);
  const shot = await state(page);
  const [key, param, value, expected] = card.still;
  const text = await page.locator(card.readout).textContent();
  check(`still ${lang} / ${card.scene}: ${param}, ${expected} with the clock parked`,
    shot.lang === lang && shot.preset === card.id && shot.t === 2 && !shot.playing
    && shot[card.scene].exact[key] === param && shot[card.scene].exact[value] === expected
    && text.includes(expected) && !ELLIPSIS.test(text), text);
  await page.context().close();
}

// Extend the shared gate to the full language/palette/viewport matrix. Exercise every interval
// of each rail, including those beyond the cited autoplay's resting frame.
for (const view of [
  { name: 'desk', width: 1440, height: 900 },
  { name: 'phone', width: 390, height: 844 },
  { name: 'embed', width: 740, height: 540 }
]) for (const lang of LANGUAGES) {
  const figure = view.name === 'embed';
  const query = `?lang=${lang}${figure ? `&embed=1&preset=${CARDS[0].id}` : ''}`;
  const page = await T.open(BOOK, ID, query, { viewport: { width: view.width, height: view.height }, reducedMotion: 'reduce' });
  await page.addInitScript(installTextProbe, TEXT);
  await page.evaluate(installTextProbe, TEXT);
  let darkStage;
  for (const palette of ['dark', 'paper']) {
    await page.evaluate((value) => { document.documentElement.dataset.trPalette = value; }, palette);
    await settle(page);
    const stageColor = (await state(page)).palette.stage;
    if (palette === 'dark') {
      darkStage = stageColor;
      check(`${view.name}/${lang}: dark palette is active`, Boolean(stageColor));
    } else {
      check(`${view.name}/${lang}: paper palette recolors the stage`,
        Boolean(stageColor) && stageColor !== darkStage);
    }
    for (const card of CARDS) {
      const label = `${view.name}/${lang}/${palette}/${card.scene}`;
      if (figure) {
        await T.goto(BOOK, ID, `?lang=${lang}&embed=1&preset=${card.id}`, page);
        await page.evaluate((value) => { document.documentElement.dataset.trPalette = value; }, palette);
      } else {
        await page.locator(`[data-preset="${card.id}"]`).click();
        await page.evaluate(() => window.scrollTo(0, 0));
      }
      await settle(page);
      const parked = await state(page);
      const { layout, hud } = await stageView(page, '#stage', figure);
      check(`${label}: card, viewport and stage HUD pass the layout gate`, parked.preset === card.id
        && parked.lang === lang && parked.palette.stage === stageColor
        && await overflowX(page) === 0 && !layout.length && !hud.length, [...layout, ...hud].join(' | '));
      const samples = [];
      for (let i = 0; i < parked.max; i++) {
        const t = i + 0.37;
        await page.locator('#now').evaluate((rail, t) => {
          rail.value = String(t);
          rail.dispatchEvent(new Event('input', { bubbles: true }));
        }, t);
        await settle(page);
        samples.push(await page.evaluate(({ t, scene, selector }) => {
          const probe = window.__pathVolumeLab;
          const current = probe.state();
          const { long, fig } = probe.noteAt(t);
          return { clock: current.clock, moving: current[scene].moving, readout: document.querySelector(selector).textContent,
            long, fig, ...window.pathVolumeText(), expected: t };
        }, { t, scene: card.scene, selector: card.readout }));
      }
      const bad = samples.find((s) => !close(s.clock, s.expected) || !s.moving
        || ![s.readout, s.long.zh, s.long.en, s.fig.zh, s.fig.en].every((value) => value.includes('≈'))
        || ELLIPSIS.test([s.text, ...Object.values(s.long), ...Object.values(s.fig)].join(' | '))
        || (lang === 'en' && CJK.test([s.visible, s.long.en, s.fig.en].join(' | '))));
      const leftovers = lang === 'en' ? await cjkLeftovers(page) : [];
      check(`${label}: every fractional interval shows explicit readings, with no ellipsis or English CJK`,
        !bad && !leftovers.length, bad ? JSON.stringify({ ...bad, text: bad.text.match(ELLIPSIS)?.[0],
          visible: lang === 'en' ? bad.visible.match(CJK)?.[0] : undefined }) : leftovers.join(' | '));
    }
  }
  await page.context().close();
}

// Install the observer before navigation so it sees the first painted frame and every
// subsequent change, including short runs and the final update that parks the clock.
await T.context.addInitScript(installTextProbe, TEXT);
await T.context.addInitScript(() => {
  const frames = [];
  window.pathVolumeFrames = frames;
  new MutationObserver(() => {
    const probe = window.__pathVolumeLab;
    if (!probe) return;
    const { t, playing } = probe.state();
    const { text, visible } = window.pathVolumeText();
    if (frames.at(-1)?.t === t && frames.at(-1)?.playing === playing && frames.at(-1)?.text === text) return;
    const { long, fig } = probe.noteAt(t);
    frames.push({ t, playing, text, visible, long, fig });
  }).observe(document, { childList: true, characterData: true, subtree: true, attributes: true,
    attributeFilter: ['aria-pressed'] });
});

for (const card of CARDS) {
  await Promise.all(LANGUAGES.map(async (lang) => {
    const page = await T.newPage();
    await page.setViewportSize({ width: 740, height: 540 });
    await T.goto(BOOK, ID, `?embed=1&lang=${lang}&preset=${card.id}`, page);
    const parked = await until(page, () => {
      const frames = window.pathVolumeFrames;
      const last = frames.at(-1);
      return frames.some(({ playing }) => playing) && last?.t === 2 && !last.playing;
    }, undefined, 60000);
    const frames = await page.evaluate(() => window.pathVolumeFrames);
    // With 1000 ms frames the clock accumulates tenths, so 0.9999999999999999 is station 1.
    const fractional = frames.filter(({ t, playing }) => playing && Math.abs(t - Math.round(t)) > 1e-9);
    const missingApproximation = fractional.find(({ text, fig }) => !text.includes('≈') || !fig[lang].includes('≈'));
    const bad = frames.find(({ text, visible, long, fig }) => ELLIPSIS.test([text, long.zh, long.en, fig.zh, fig.en].join(' | '))
      || (lang === 'en' && CJK.test([visible, long.en, fig.en].join(' | '))));
    check(`cited autoplay ${lang}/${card.scene}: starts at zero and parks at the declared still`,
      parked && frames.some(({ t, playing }) => t === 0 && playing)
      && (await state(page)).preset === card.id, JSON.stringify(frames.map(({ t, playing }) => ({ t, playing }))));
    check(`cited autoplay ${lang}/${card.scene}: fractional frames have readings, and every frame is free of ellipses and English CJK`,
      fractional.length > 0 && !missingApproximation
      && !bad && (lang !== 'en' || !(await cjkLeftovers(page)).length),
      JSON.stringify(bad ? { t: bad.t, ellipsis: bad.text.match(ELLIPSIS)?.[0],
        cjk: lang === 'en' ? bad.visible.match(CJK)?.[0] : undefined }
        : { frames: frames.length, missingApproximationAt: missingApproximation?.t }));
    await page.close();
  }));
}

check('zero shared quality warnings', T.warnings.length === 0, JSON.stringify(T.warnings));
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
