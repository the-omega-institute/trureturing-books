import { isDeepStrictEqual as same } from 'node:util';
import { readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import { cjkLeftovers, openStill, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-unification';
const ID = 'omega-unification-taiji-hexagram-rh-bridge-lab';
const CARDS = [
  { preset: 'nyquist-projection-bridge', scene: 'bridge', still: 2, reading: 'κ·(1 + x²) = 1' },
  { preset: 'four-step-gram-adelic-seesaw', scene: 'seesaw', still: 4, reading: 'X/m + m = 16 = 2√X' },
  { preset: 'heap-equivalence-double-orthogonality', scene: 'heap', still: 2, reading: '= 0' },
  { preset: 'taiji-clifford-hopf-s-arc', scene: 'taiji', still: 3, reading: 'h³ = (−8, 0, 0, 0)' },
  { preset: 'hexagram-mod4-gates-and-red-lines', scene: 'gates', still: 3, reading: 'G(1) = (0, 0, 0, 1) ∈ ℤ⁴ · PASS' }
];
const FRACTIONAL_FRAME = '1.37';
const FRACTIONAL_READINGS = {
  bridge: '≈ 0.70',
  seesaw: '≈ 26.10',
  heap: '≈ 0.16',
  taiji: '≈ 82°'
};
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\u3000-\u303f\uff00-\uffef]/u;

function gcd(a, b) {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

function fraction(n, d) {
  const factor = gcd(n, d);
  return { num: n / factor, den: d / factor };
}

function ratio(n, d) {
  const { num, den } = fraction(n, d);
  return den === 1 ? String(num) : `${num}/${den}`;
}

const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
const normSq = (q) => dot(q, q);
const overlap = (a, b) => ratio(dot(a, b) ** 2, normSq(a) * normSq(b));
const identity = [1, 0, 0, 0];
const basis = [0, 1, 2, 3].map((i) => identity.map((_, j) => Number(i === j)));
const conjugate = ([w, x, y, z]) => [w, -x, -y, -z];

// Hamilton's basis multiplication table uses signed, one-based coordinate indices.
const productTable = [
  [1, 2, 3, 4],
  [2, -1, 4, -3],
  [3, -4, -1, 2],
  [4, 3, -2, -1]
];

function multiply(a, b) {
  const out = [0, 0, 0, 0];
  for (const [i, x] of a.entries()) {
    for (const [j, y] of b.entries()) {
      const position = productTable[i][j];
      out[Math.abs(position) - 1] += Math.sign(position) * x * y;
    }
  }
  return out;
}

const bracket = (a, b, c) => multiply(multiply(a, conjugate(b)), c);
const octants = [1, -1].flatMap((x) => [1, -1].flatMap((y) => [1, -1].map((z) => [1, x, y, z])));
const quad = (q) => `(${q.join(', ')})`.replaceAll('-', '−');

function gramDeterminant(vectors) {
  const [[a, b, c], [d, e, f], [g, h, i]] = vectors.map((u) => vectors.map((v) => dot(u, v)));
  const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
  return fraction(det, vectors.reduce((product, v) => product * normSq(v), 1));
}

// Each integer contributes log p exactly when repeated division by its least factor p reaches 1.
// Between jumps, (X - psi)/sqrt(X) increases, so both one-sided endpoints suffice for the absolute residual.
function chebyshevResidual(limit) {
  let psi = 0;
  let supremum = -1;
  let at = null;
  for (let x = 2; x <= limit; x++) {
    const p = Array.from({ length: x - 1 }, (_, i) => i + 2).find((d) => x % d === 0);
    let rest = x;
    while (rest % p === 0) rest /= p;
    const left = Math.abs(psi - x) / Math.sqrt(x);
    if (rest === 1) psi += Math.log(p);
    const right = Math.abs(psi - x) / Math.sqrt(x);
    const local = x === 2 ? right : Math.max(left, right);
    if (local > supremum) {
      supremum = local;
      at = x;
    }
  }
  return { endpoint: Math.abs(psi - limit) / Math.sqrt(limit), supremum, at };
}

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true });

const entry = readRegistry(resolveBook(BOOK)).visualizations.find(({ id }) => id === ID);
const gids = entry.lean.map(({ gid }) => gid);
const englishMetadata = [entry.title_en, entry.summary_en, ...entry.tags_en, ...entry.theory.map(({ label_en }) => label_en)];
check('registry: English title, summary, tags and theory label contain no CJK', englishMetadata.every((text) => !CJK.test(text)));

const page = await T.open(BOOK, ID, '?lang=zh', { reducedMotion: 'reduce' });
await settle(page);
const state = (p = page) => p.evaluate(() => window.__omegaUnifyBridge.state());
const read = async (selector, p = page) => (await p.locator(selector).innerText()).trim();
const click = async (selector) => {
  await page.locator(selector).click();
  await settle(page);
};
const pick = ({ preset }) => click(`[data-preset="${preset}"]`);

async function checkFractionalNote(p, { scene }, mode, lang) {
  const label = `${lang} ${scene} (${mode}), #now = ${FRACTIONAL_FRAME}`;
  const before = await p.locator('#tourBody .tour-note, #presetNote').allTextContents();
  await p.locator('#now').evaluate((slider, value) => {
    slider.value = value;
    slider.dispatchEvent(new Event('input', { bubbles: true }));
  }, FRACTIONAL_FRAME);
  await settle(p);

  const actual = await state(p);
  check(`${label}: the slider selects an in-between frame`, actual.scene === scene && actual.lang === lang
    && actual.clock === Number(FRACTIONAL_FRAME) && !actual.exact[scene], JSON.stringify(actual));
  const notes = await p.locator('#tourBody .tour-note, #presetNote').allTextContents();
  const cue = /(?:现在\s*\u2026|\bNow\s*\u2026|\u2026\s*[:：])/u;
  check(`${label}: both notes update with the approximate reading`, notes.length === 2
    && notes.every((note, index) => note !== before[index] && note.includes(FRACTIONAL_READINGS[scene])), notes.join(' | '));
  check(`${label}: the notes never fall back to an ellipsis placeholder`, notes.length === 2
    && notes.every((note) => !cue.test(note)), notes.join(' | '));

  const overflow = await p.locator('#tourBody, #tourBody .tour-note, #presetNote').evaluateAll((nodes) => {
    // The tour body uses display: contents, so also measure the child that can actually clip its text.
    return nodes.map(({ id, className, scrollHeight, clientHeight }) => ({ id: id || className, scrollHeight, clientHeight }));
  });
  const visibleNote = mode === 'figure' ? 'tour-note' : 'presetNote';
  check(`${label}: the visible note fits vertically`, overflow.some(({ id, clientHeight }) => id === visibleNote && clientHeight > 0)
    && overflow.every(({ scrollHeight, clientHeight }) => scrollHeight <= clientHeight + 2), JSON.stringify(overflow));
}

const buttons = await page.locator('[data-preset]').evaluateAll((nodes) => nodes.map((node) => node.dataset.preset));
check('the rail contains the five expected presets in order', same(buttons, CARDS.map(({ preset }) => preset)), buttons.join(', '));
const basisGids = await page.locator('#basis [data-lean-gid]').evaluateAll((nodes) => nodes.map((node) => node.dataset.leanGid));
check('registry: 14 distinct GIDs match #basis in order', new Set(gids).size === 14 && same(gids, basisGids), basisGids.join(', '));

await page.evaluate(() => {
  window.bridgeCanvasText = [];
  for (const method of ['fillText', 'strokeText']) {
    const draw = CanvasRenderingContext2D.prototype[method];
    CanvasRenderingContext2D.prototype[method] = function (text, ...args) {
      window.bridgeCanvasText.push(String(text));
      return draw.call(this, text, ...args);
    };
  }
});
await click('[data-lang-set="en"]');
check('the language switch selects English', (await state()).lang === 'en'
  && await page.locator('[data-lang-set="en"]').getAttribute('aria-pressed') === 'true');

const values = () => page.locator('#readouts output').allInnerTexts();
const geometry = ({ lens, hud, ...snapshot }) => snapshot;
async function checkEnglish(label) {
  const rendered = await page.evaluate(() => {
    const text = [document.title, ...window.bridgeCanvasText.splice(0)];
    const visible = (el) => el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const { parentElement, textContent } = walker.currentNode;
      // The language switch keeps the native label for Chinese.
      if (textContent.trim() && !parentElement.closest('.langs') && visible(parentElement)) text.push(textContent);
    }
    for (const el of document.querySelectorAll('[aria-label], [title], [alt]')) {
      if (visible(el)) {
        text.push(el.getAttribute('aria-label'), el.getAttribute('title'), el.getAttribute('alt'));
      }
    }
    return text.filter(Boolean);
  });
  const leftovers = [...new Set([...await cjkLeftovers(page), ...rendered.filter((text) => CJK.test(text))])];
  check(`${label}: no CJK in English DOM, accessible labels or canvas text`, leftovers.length === 0, leftovers.join(' | '));
}

for (const card of CARDS) {
  await pick(card);
  const before = await state();
  const readouts = await values();
  check(`${card.scene}: the requested preset opens at its declared frame`,
    before.preset === card.preset && before.scene === card.scene && before.clock === card.still && !before.playing,
    JSON.stringify({ scene: before.scene, clock: before.clock, playing: before.playing }));
  await checkEnglish(`${card.scene}, OmegaMath lens`);

  await click('#lens');
  const after = await state();
  const pressed = await page.locator('#lens, #lensMirror').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('aria-pressed')));
  check(`${card.scene}: #lens changes the HUD and preserves geometry and numerical readouts`,
    after.lens === 'cross-ledger' && !same(after.hud, before.hud) && same(geometry(after), geometry(before))
    && same(await values(), readouts) && same(pressed, ['true', 'true']));
  await checkEnglish(`${card.scene}, cross-ledger lens`);
  await click('#lens');
  check(`${card.scene}: switching back restores the OmegaMath lens`, same(await state(), before) && same(await values(), readouts));
}

await pick(CARDS[0]);
const stations = [[0, 1], [1, 2], [1, 1], [2, 1], [3, 1]];
for (const [i, [n, d]] of stations.entries()) {
  await click(`[data-st="${i}"]`);
  const kappa = ratio(d ** 2, d ** 2 + n ** 2);
  const x = ratio(n, d);
  const magnification = ratio(d ** 2 + n ** 2, d ** 2);
  const actual = await state();
  const visible = await read('#roV1');
  check(`bridge: x = ${x} gives κ = ${kappa} and 1 + x² = 1/κ = ${magnification}`,
    actual.exact.bridge && actual.kappa === kappa && actual.x === x && actual.magnification === magnification
    && visible === `${kappa} · ${x} · ${magnification}` && await read('#roV2') === `1× · ${magnification}×`, visible);
}
await click('[data-st="5"]');
check('bridge: κ = 0 is the infinite station', (await state()).kappa === '0' && await read('#roV1') === '0 · ∞ · ∞');
const cheb = chebyshevResidual(100);
const chebText = `≈ ${cheb.endpoint.toFixed(4)} · ≈ ${cheb.supremum.toFixed(3)} (X → ${cheb.at}⁻)`;
check('bridge: the Chebyshev staircase residual at 100 and its left-limit supremum agree with the readout',
  await read('#roV4') === chebText, `expected ${chebText}, got ${await read('#roV4')}`);

await pick(CARDS[0]);
const handle = page.locator('#stageHandle');
const box = await handle.boundingBox();
check('bridge: the stage handle is visible', !!box);
if (box) {
  const destination = await page.evaluate(() => window.__omegaUnifyBridge.dragTarget(3));
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(destination.x, destination.y, { steps: 8 });
  await page.mouse.up();
  await settle(page);
  check('bridge: dragging the handle moves from κ = 1/2 to κ = 1/5',
    (await state()).kappa === '1/5' && await read('#roV1') === '1/5 · 2 · 5');
  await handle.press('ArrowRight');
  await settle(page);
  check('bridge: ArrowRight on the handle advances to κ = 1/10',
    (await state()).kappa === '1/10' && await read('#roV1') === '1/10 · 3 · 10');
}

await pick(CARDS[1]);
await click('[data-sx="64"]');
const gram = gramDeterminant([identity, [1, 1, 0, 0], [1, 0, 1, 0]]);
check('seesaw: detGram3 = 1/4 from the normalized Gram matrix', same(gram, { num: 1, den: 4 })
  && same((await state()).gram, gram) && await read('#roV3') === '1/4');
const energy = (m) => fraction(64 + m ** 2, m);
const minimum = energy(8);
check('seesaw: the displayed scale has a strict minimum at m = 8 among positive integer steps',
  same(minimum, { num: 16, den: 1 }) && (await state()).seesawMin === 16
  && Array.from({ length: 64 }, (_, i) => i + 1).every((m) => m === 8 || 64 + m ** 2 > 16 * m));
for (const m of [7, 8, 9]) {
  await click(`#stepChips button:text-is("m = ${m}")`);
  const actual = await state();
  const { num, den } = energy(m);
  const exact = ratio(num, den);
  const comparison = m === 8 ? '= 2√X' : '> 2√X = 16';
  check(`seesaw: X = 64, m = ${m} gives E_X(m) = ${exact}`, actual.exact.seesaw && actual.scaleX === 64 && actual.stepM === m
    && actual.seesawNum === num && actual.seesawDen === den && await read('#roKey') === `X/m + m = ${exact} ${comparison}`
    && await read('#roV2') === ratio(num - 16 * den, den));
}

await pick(CARDS[2]);
await click('[data-hr="2"]');
const transportPairs = [
  [identity, [1, 1, 0, 0]],
  [[1, 0, 1, 0], [2, 0, 0, 1]],
  [[1, 1, 1, 1], [1, 0, -2, 0]],
  [[3, -1, 0, 1], [1, 2, 2, 0]]
];
for (const [i, axis] of ['i', 'j', 'k'].entries()) {
  await click(`[data-ax="${i}"]`);
  const u = basis[i + 1];
  const q1 = [1, ...u.slice(1)];
  const q2 = bracket(q1, identity, q1);
  const returned = bracket(identity, q1, q2);
  const k01 = overlap(identity, q1);
  const k12 = overlap(q1, q2);
  const k02 = overlap(identity, q2);
  const actual = await state();
  check(`heap: u = ${axis}, successive arcs are equivalent at κ = 1/2 and the endpoints are orthogonal`,
    actual.exact.heap && actual.axis === axis && actual.station === 2 && same(actual.q0, identity)
    && same(actual.q1, q1) && same(actual.q2, u) && k01 === '1/2' && k12 === k01 && k02 === '0'
    && actual.kappa01 === k01 && actual.kappa12 === k12 && actual.kappa02 === k02 && actual.doubling && actual.arcEquiv
    && overlap(returned, q1) === '1' && await read('#roV2') === `${k01} · ${k12} · ${k02}`
    && await read('#roV3') === `${quad(returned)} on the line of q₁`);
  for (const [j, [g, h]] of transportPairs.entries()) {
    await click(`[data-tp="${j}"]`);
    const [t0, t1, t2] = [identity, q1, q2].map((q) => bracket(q, g, h));
    const transported = await state();
    check(`heap: u = ${axis}, transport pair ${j + 1} preserves κ`,
      overlap(t0, t1) === k01 && overlap(t1, t2) === k12 && overlap(t0, t2) === k02
      && transported.transportKappa01 === k01 && transported.transportKappa02 === k02
      && await read('#roV4') === `${k01} = κ(q₀, q₁) · ${k02} = κ(q₀, q₂)`);
  }
}

await pick(CARDS[3]);
for (const [i, h] of octants.entries()) {
  await click(`[data-tg="${i}"]`);
  const cube = multiply(multiply(h, h), h);
  for (const beat of [1, 3]) {
    await click(`[data-bt="${beat}"]`);
    const q = beat === 1 ? h : cube;
    const plus = q[0] ** 2 + q[1] ** 2;
    const minus = q[2] ** 2 + q[3] ** 2;
    const n = normSq(q);
    const actual = await state();
    check(`Taiji: octant ${quad(h)}, beat ${beat}, normSq(h) = 4 and κ₊ + κ₋ = 1`,
      normSq(h) === 4 && plus + minus === n && actual.exact.taiji && actual.beat === beat
      && same(actual.rotor, h) && same(actual.rotorPower, q) && await read('#roV2') === `${ratio(plus, n)} · ${ratio(minus, n)} · 1`);
    if (beat === 3) check(`Taiji: octant ${quad(h)} cubes to (−8, 0, 0, 0)`,
      same(cube, [-8, 0, 0, 0]) && (await read('#roKey')).startsWith(`h³ = ${quad(cube)}`));
  }
}

await pick(CARDS[4]);
const gates = await page.evaluate(() => window.__omegaUnifyBridge.gates());
const observed = new Map(gates.map((gate) => [`${gate.a},${gate.b}`, gate]));
const strata = [0, 0, 0, 0];
const axialCounts = new Map();
// Apply G_{b,a} to the first landing raw/4. Each gate contributes a denominator of 4.
const mirrorOf = (ha, hb, raw) => multiply(multiply(hb, raw), conjugate(ha)).map((x) => x / 16);
let pass = 0;
for (const [a, ha] of octants.entries()) {
  for (const [b, hb] of octants.entries()) {
    const distance = ha.filter((x, i) => x !== hb[i]).length;
    const raw = multiply(ha, conjugate(hb));
    const landing = raw.map((x) => x / 4);
    const integral = landing.every(Number.isInteger);
    const mirror = mirrorOf(ha, hb, raw);
    const gate = observed.get(`${a},${b}`);
    strata[distance]++;
    pass += Number(integral);
    if (distance === 2) axialCounts.set(String(landing), (axialCounts.get(String(landing)) ?? 0) + 1);
    const shape = distance === 0 ? same(landing, identity) : distance === 2
      ? integral && landing[0] === 0 && normSq(landing) === 1
      : raw.every((x) => Math.abs(x) === 2);
    check(`gates: (${a}, ${b}) has dH = ${distance}, the expected landing and an integral mirror composition`,
      shape && integral === (distance % 2 === 0) && mirror.every(Number.isInteger)
      && gate?.dH === distance && gate.pass === integral && same(gate.raw, raw) && same(gate.composed, mirror),
      JSON.stringify(gate));
  }
}
const counts = { total: 64, pass, d0: strata[0], d2: strata[2], odd: strata[1] + strata[3] };
check('gates: 64 unique pairs split into 8 identities, 24 axial landings, and 32 half-integer landings',
  gates.length === 64 && observed.size === 64 && same(strata, [8, 24, 24, 8])
  && same((await state()).all64Counts, counts) && axialCounts.size === 6 && [...axialCounts.values()].every((n) => n === 4));
await click('[data-cp="on"]');
for (const b of [0, 3, 1, 7]) {
  await click(`[data-ob="${b}"]`);
  const ha = octants[0];
  const hb = octants[b];
  const raw = multiply(ha, conjugate(hb));
  const mirror = mirrorOf(ha, hb, raw);
  const actual = await state();
  const target = raw.map((x) => ratio(x, 4));
  const status = raw.every((x) => x % 4 === 0) ? '∈ ℤ⁴ · PASS' : '∉ ℤ⁴ · BLOCKED';
  check(`gates: selected pair (0, ${b}) displays its landing, mod-4 residues, strata and mirror result`,
    actual.innerA === 0 && actual.outerB === b && actual.compose && same(actual.gateTarget, raw.map((x) => x / 4))
    && same(actual.composed, mirror)
    && await read('#roKey') === `G(1) = ${quad(target)} ${status}`
    && await read('#roV2') === `${quad(raw)} · ${quad(raw.map((x) => (x % 4 + 4) % 4))}`
    && (await read('#roV3')).endsWith(strata.join(' + ')) && await read('#roV4') === `${quad(mirror)} ∈ ℤ⁴`);
}
const primorial = [2, 3, 5, 7, 11, 13].reduce((n, p) => n * p, 1);
let sigma = 0;
for (let d = 1; d <= primorial; d++) if (primorial % d === 0) sigma += d;
const robin = fraction(sigma, primorial);
const gateState = await state();
check('gates: summing the divisors of M₆ = 30030 gives the exact Robin ratio 2304/715',
  primorial === 30030 && same(robin, { num: 2304, den: 715 }) && gateState.primorial === primorial
  && same(gateState.robin30030, robin) && gateState.robin.num === robin.num && gateState.robin.den === robin.den
  && (await read('#roV5')).startsWith(`${ratio(sigma, primorial)} ≈`));

await click('#infoBtn');
check('the theory drawer opens with all 14 Lean links', await page.locator('#drawer').isVisible()
  && same(await page.locator('#drawer [data-lean-gid]').evaluateAll((nodes) => nodes.map((node) => node.dataset.leanGid)), gids));
await checkEnglish('theory drawer');
await page.keyboard.press('Escape');
check('Escape closes the theory drawer', await page.locator('#drawer').isHidden());

for (const lang of ['zh', 'en']) {
  await click(`[data-lang-set="${lang}"]`);
  for (const card of CARDS.filter(({ scene }) => Object.hasOwn(FRACTIONAL_READINGS, scene))) {
    await pick(card);
    await checkFractionalNote(page, card, 'lab', lang);

    const figure = await T.open(BOOK, ID, `?embed=1&preset=${card.preset}&lang=${lang}`, {
      viewport: { width: 334, height: 540 }, reducedMotion: 'reduce'
    });
    await settle(figure);
    await checkFractionalNote(figure, card, 'figure', lang);
    await figure.context().close();
  }

  for (const { preset, scene, still, reading } of CARDS) {
    const print = await openStill(T, BOOK, ID, preset, lang);
    const actual = await state(print);
    const displayed = await print.locator('#roKey').textContent();
    check(`${lang} ${scene}: the cited still displays the declared exact reading`, actual.scene === scene
      && actual.clock === still && !actual.playing && actual.exact[scene] && displayed.includes(reading), displayed);
    await print.context().close();
  }
}
await page.context().close();

check('no browser errors while checking the live lab and its stills', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
