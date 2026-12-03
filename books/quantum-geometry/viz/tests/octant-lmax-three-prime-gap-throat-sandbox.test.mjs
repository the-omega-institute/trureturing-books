import { session, stageFirstChecks, settle, openStill, playsAfter } from '../../../../tools/node/viz-testkit.mjs';
const BOOK = 'quantum-geometry', ID = 'octant-lmax-three-prime-gap-throat-sandbox';
const T = await session();
const { check } = T;
const PRESETS = [
  'aperture-eighth-and-fractran-halting-lock',
  'jet-cubic-nilpotency-and-chiral-c1-floor',
  'bilateral-sixty-four-gate-register-bijection',
  'contiguous-six-prime-ceiling-vs-l4-fracture',
  'klein-throat-renormalization-breathing-cycle'
];
await stageFirstChecks(T, BOOK, ID, { solid: true, settle: 0 });

// Build the edge-sum subdivision independently of the browser.
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const norm2 = (v) => v.reduce((sum, x) => sum + x * x, 0);
const det = ([a, b, c]) =>
  a[0] * (b[1] * c[2] - b[2] * c[1]) -
  a[1] * (b[0] * c[2] - b[2] * c[0]) +
  a[2] * (b[0] * c[1] - b[1] * c[0]);
const reduced = (p, q) => {
  const g = gcd(p, q);
  return q === g ? String(p / g) : `${p / g}/${q / g}`;
};
const curvature = (cell) => reduced(det(cell) ** 2, cell.map(norm2).reduce((a, b) => a * b, 1));
const add = (a, b) => a.map((x, i) => x + b[i]);
function subdivide([a, b, c]) {
  const ab = add(a, b), bc = add(b, c), ca = add(c, a);
  return [[a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]];
}
const levels = [[[[1, 0, 0], [0, 1, 0], [0, 0, 1]]]];
for (let depth = 1; depth <= 4; depth++) {
  levels.push(levels[depth - 1].flatMap(subdivide));
}
const unique = (items) => [...new Set(items)];
const numeric = (items) => [...items].sort((a, b) => a - b);
const isPrime = (n) => {
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return n >= 2;
};
const expectedLevels = levels.map((cells) => {
  const vertices = unique(cells.flat().map((v) => v.join(','))).sort();
  const norms = numeric(unique(vertices.map((v) => norm2(v.split(',').map(Number)))));
  const candidates = Array.from({ length: norms.at(-1) + 1 }, (_, n) => n).filter(isPrime);
  const primes = candidates.filter((p) => norms.some((n) => n % p === 0));
  const gaps = candidates.filter((p) => p < primes.at(-1) && !primes.includes(p));
  return { vertices, norms, primes, gaps, species: unique(cells.map(curvature)).length };
});
const same = (actual, expected) => JSON.stringify(actual) === JSON.stringify(expected);
check('L = 0 to 4: vertices 3, 6, 15, 45, 153 and cells 1, 4, 16, 64, 256',
  same(expectedLevels.map((l) => l.vertices.length), [3, 6, 15, 45, 153]) &&
  same(levels.map((l) => l.length), [1, 4, 16, 64, 256]));
check('L = 3 reaches the first six primes and L = 4 skips 31, 37, 47',
  same(expectedLevels[3].primes, [2, 3, 5, 7, 11, 13]) &&
  expectedLevels[3].gaps.length === 0 && same(expectedLevels[4].gaps, [31, 37, 47]) &&
  expectedLevels[4].norms.length === 28 && expectedLevels[4].norms.at(-1) === 86);

const lab = await T.open(BOOK, ID, '?lang=en', { locale: 'en-US', reducedMotion: 'reduce' });
await settle(lab);
check('The five experiment cards are present in chapter order',
  same(await lab.locator('#presets [data-preset]').evaluateAll((cards) => cards.map((card) => card.dataset.preset)), PRESETS));
const probe = (fn, arg) => lab.evaluate(([f, a]) => window.__LMAX3_TEST__[f](a), [fn, arg]);
for (const [depth, expected] of expectedLevels.entries()) {
  const actual = await probe('level', depth);
  const vertices = (await probe('vertices', depth)).map((v) => v.join(',')).sort();
  check(`L = ${depth}: V_L, N_L and P_L equal the independently recomputed sets`,
    same(vertices, expected.vertices) && same(numeric(actual.norms), expected.norms) &&
    same(actual.primes, expected.primes) && same(actual.gaps, expected.gaps), JSON.stringify(actual));
  check(`L = ${depth}: cell count, primitive vertex count and curvature species`,
    actual.cells === levels[depth].length && actual.primitive === expected.vertices.length &&
    actual.species === expected.species, JSON.stringify(actual));
}

const parent = [[1, 1, 0], [2, 1, 1], [2, 1, 0]];
const cellKey = (cell) => cell.map((v) => v.join(',')).sort().join(';');
const t12 = await probe('T12');
const expectedChildren = subdivide(parent);
const childCurvatures = expectedChildren.map(curvature).sort();
check('T12 has curvature 1/60 and its exact four children have the stated C1 curvatures',
  cellKey(t12.vertices) === cellKey(parent) && t12.detGram3 === curvature(parent) &&
  same(t12.children.map((child) => cellKey(child.vertices)).sort(), expectedChildren.map(cellKey).sort()) &&
  same(childCurvatures, ['2/1911', '1/364', '1/1764', '1/1365'].sort()) &&
  same(t12.children.map((child) => child.detGram3).sort(), childCurvatures) &&
  t12.children.every((child) => child.cls === 'C1' && child.detGram3 === curvature(child.vertices)),
  JSON.stringify(t12));

// Compute the bilateral actions on the quaternion basis using scalar, dot and cross products.
function multiply([a, x, y, z], [b, u, v, w]) {
  return [a * b - x * u - y * v - z * w,
    a * u + b * x + y * w - z * v,
    a * v + b * y + z * u - x * w,
    a * w + b * z + x * v - y * u];
}
const registers = await lab.evaluate(() => Array.from({ length: 64 }, (_, n) => window.__LMAX3_TEST__.register(n)));
const basis = [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => Number(i === j)));
const computedGates = registers.map(({ alphaDoubled, betaDoubled }) =>
  basis.map((e) => multiply(multiply(alphaDoubled, e), betaDoubled)));
const computedDivisors = Array.from({ length: 30030 }, (_, n) => n + 1).filter((n) => 30030 % n === 0);
check('The 64 bilateral gates are distinct and match the independent quaternion products',
  unique(computedGates.map((gate) => JSON.stringify(gate))).length === 64 &&
  registers.every((entry, n) => same(entry.gate, computedGates[n])));
check('The register contains each divisor of 30,030 exactly once',
  computedDivisors.length === 64 && same(numeric(registers.map((entry) => entry.divisor)), computedDivisors));

const points = [[8, 1], [2, 1], [1, 1], [1, 2], [1, 8]];
const stations = await probe('stations');
const throatFidelity = points.map(([p, q]) => reduced((p + q) ** 2, 2 * (p * p + q * q)));
const throatSpread = points.map(([p, q]) => reduced((p - q) ** 2, 2 * (p * p + q * q)));
check('Throat inversion preserves areal radius and yields fidelity 81/130 at both ends',
  same(stations.map((s) => s.areal), points.map(([p, q]) => reduced((p + q) ** 2, p * q))) &&
  same(stations.map((s) => s.fidelity), throatFidelity) &&
  same(throatFidelity, ['81/130', '9/10', '1', '9/10', '81/130']));
const throatNotes = await lab.evaluate(() => {
  const p = window.__LMAX3_TEST__;
  p.setPreset('klein-throat-renormalization-breathing-cycle');
  return [0, 4].map((n) => p.setStation(n).hud.sub);
});
check('Both end stations report the independently computed spread 49/130',
  throatSpread[0] === '49/130' && throatNotes.every((note) => note.includes('spread ' + throatSpread[0])),
  throatNotes.join(' | '));
check('FRACTRAN [2/3] runs 27, 18, 12, 8 and stays at 8', (await lab.evaluate(() => {
  const f = window.__LMAX3_TEST__.fractran;
  return [0, 1, 2, 3, 4, 7].map((k) => f.run(k, 27)).join() + (f.halts(8) ? 'H' : '');
})) === '27,18,12,8,8,8H');

/* ---------- controls ---------- */
const S = () => lab.evaluate(() => window.__LMAX3_TEST__.state());
const primeTags = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53];
async function checkPanoramaPrimeTags(level) {
  const { camera, corridor } = await S();
  const tags = await lab.locator('#stage .tags .tag:not([hidden])').evaluateAll((elements) => {
    const stage = document.querySelector('#stage').getBoundingClientRect();
    return elements.filter((tag) => /^\d+$/.test(tag.textContent)).map((tag) => {
      const box = tag.getBoundingClientRect();
      return {
        prime: Number(tag.textContent),
        visible: tag.checkVisibility({ visibilityProperty: true }) &&
          box.left >= stage.left && box.right <= stage.right &&
          box.top >= stage.top && box.bottom <= stage.bottom,
        // The solid renderer sets opacity to 0.28 where a solid blocks the tag's anchor.
        opacity: getComputedStyle(tag).opacity
      };
    });
  });
  check(`card 4 panorama at L = ${level}: all 16 prime tags are visible and undimmed`,
    camera.view === 'panorama' && corridor.level === level &&
    same(numeric(tags.map(({ prime }) => prime)), primeTags) &&
    tags.every(({ visible, opacity }) => visible && opacity === '1'),
    JSON.stringify({ view: camera.view, level: corridor.level, tags }));
}
await lab.evaluate(() => window.__LMAX3_TEST__.setPreset('contiguous-six-prime-ceiling-vs-l4-fracture'));
await settle(lab);
check('card 4 still: L = 4 override with gaps 31, 37, 47', (await S()).corridor.gaps.join() === '31,37,47' && (await S()).corridor.override);
await checkPanoramaPrimeTags(4);
await lab.locator('#overrideBtn').evaluate((b) => b.click()); await settle(lab);
let s4 = await S();
check('override switch off: L = 3, contiguous, no gaps', s4.corridor.level === 3 && s4.corridor.gapCount === 0 && (await lab.getAttribute('#overrideBtn', 'aria-pressed')) === 'false');
await checkPanoramaPrimeTags(3);
await lab.locator('#overrideBtn').evaluate((b) => b.click()); await settle(lab);
check('override switch on again: L = 4 and the switch is pressed', (await S()).corridor.level === 4 && (await lab.getAttribute('#overrideBtn', 'aria-pressed')) === 'true');
// handle drag on card 4: to the station of L = 2
const h2 = await lab.evaluate(() => window.__LMAX3_TEST__.handleAt(2));
const hb = await lab.locator('#stageHandle').boundingBox();
await lab.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2); await lab.mouse.down();
await lab.mouse.move(h2.x, h2.y, { steps: 6 }); await lab.mouse.up(); await settle(lab);
check('dragging the amber handle moves card 4 to L = 2', (await S()).corridor.level === 2, JSON.stringify((await S()).at));
await lab.focus('#stageHandle'); await lab.keyboard.press('ArrowRight'); await settle(lab);
check('arrow key on the handle steps to L = 3', (await S()).corridor.level === 3);
// card 3: click a cell on the octant
await lab.evaluate(() => window.__LMAX3_TEST__.setPreset('bilateral-sixty-four-gate-register-bijection')); await settle(lab);
const c7 = await lab.evaluate(() => window.__LMAX3_TEST__.cellAt(7));
await lab.mouse.click(c7.x, c7.y); await settle(lab);
const s3 = await S();
check('clicking cell 7 on the octant selects it: address (0, 1, 3), divisor 715', s3.register.n === 7 && s3.register.address.join() === '0,1,3' && s3.register.divisor === 715, JSON.stringify(s3.register));
await lab.click('#alphaChips [data-alpha="7"]'); await settle(lab);
check('alpha chip −−− keeps beta and moves to its cell', (await S()).register.alpha === 7 && (await S()).register.beta === s3.register.beta);
// card 5: renormalize plays the breath
await lab.evaluate(() => window.__LMAX3_TEST__.setPreset('klein-throat-renormalization-breathing-cycle')); await settle(lab);
await lab.locator('#cellChips [data-cell="corner"]').evaluate((b) => b.click()); await settle(lab);
const s5 = await S();
check('cell chip: the corner child of T12 (1/364) at λ = 0 as [8:1:0:0]', s5.throat.cell.detGram3 === '1/364' && s5.throat.exact.point === '[8:1:0:0]' && s5.throat.renorm.ok);
const throatOverline = await lab.evaluate(() => {
  const stage = document.querySelector('#stage');
  const formula = document.querySelector('#formula');
  const label = stage.querySelector('.tag:not([hidden]) span.ov');
  const style = label && getComputedStyle(label);
  return {
    label: label?.textContent,
    visible: label?.checkVisibility({ opacityProperty: true, visibilityProperty: true }),
    border: style?.borderTopStyle,
    width: parseFloat(style?.borderTopWidth),
    formula: formula.querySelector('span.ov')?.textContent,
    hasMacron: (stage.innerText + formula.textContent).includes('\u0304')
  };
});
check('card 5 renders the conjugate with a visible CSS overline and no combining macron',
  throatOverline.label === 'q' && throatOverline.visible &&
  throatOverline.border === 'solid' && throatOverline.width > 0 &&
  throatOverline.formula === 'q' && !throatOverline.hasMacron, JSON.stringify(throatOverline));
// lens: names change, state stays
const before = await S();
await lab.locator('#lens').evaluate((b) => b.click()); await settle(lab);
const after = await S();
check('The lens changes the names and keeps the state',
  before.lens === 'omega' && after.lens === 'klein-breath' &&
  same(after.at, before.at) && after.hud.big !== before.hud.big);
await lab.locator('#lens').evaluate((b) => b.click());
await settle(lab);
const restored = await S();
check('Switching the lens back restores the original names', restored.lens === 'omega' && same(restored.hud, before.hud));
await lab.context().close();

const page = await T.open(BOOK, ID, '', {});
await settle(page);
check('card 5 plays after a click', await playsAfter(page, () => page.click('[data-preset="klein-throat-renormalization-breathing-cycle"]'), () => window.__LMAX3_TEST__.state()));
await page.context().close();

const STILLS = [['aperture-eighth-and-fractran-halting-lock', 'roAperture', '8 = 2'], ['jet-cubic-nilpotency-and-chiral-c1-floor', 'roJet', '1/1365, 1/364, 1/1764, 2/1911'], ['bilateral-sixty-four-gate-register-bijection', 'roRegister', 'd = 30030'], ['contiguous-six-prime-ceiling-vs-l4-fracture', 'roCorridor', '31, 37, 47'], ['klein-throat-renormalization-breathing-cycle', 'roThroat', '81/130']];
for (const [preset, out, text] of STILLS) for (const lang of ['zh', 'en']) {
  const p = await openStill(T, BOOK, ID, preset, lang);
  const r = await p.locator('#' + out).textContent();
  const s = await p.evaluate(() => window.__LMAX3_TEST__.state());
  await p.context().close();
  const want = lang === 'zh' && out === 'roCorridor' ? text.replace(/, (?=\d)/g, '、') : text;
  check(`still ${lang} ${preset} reads ${want}`, s.preset === preset && !s.playing && r.includes(want), r);
}
check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
