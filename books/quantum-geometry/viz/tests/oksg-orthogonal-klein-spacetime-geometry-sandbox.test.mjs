import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { resolveBook, vizCitations, TOKENS_JSON } from '../../../../tools/node/viz-common.mjs';
import { cjkLeftovers, overflowX, session, openStill, settle, solidPixels, stageFirstChecks, until } from '../../../../tools/node/viz-testkit.mjs';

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
const ID = 'oksg-orthogonal-klein-spacetime-geometry-sandbox';
const PRESETS = [
  'sphereless-cayley-waist-and-3d-duality',
  'core-field-and-shell-chair44-now42',
  'throat-klein16-spinor-wall-breaking',
  'rank-collapse-12to3plus9-and-sedenion42',
  'sectors-1-14-49-primes-logics-oqrc-duality',
];
const SIGHTLINES = ['(0, 0, 1)', '(3/5, 4/5, 0)', '(2/3, 2/3, 1/3)', '(2/7, 3/7, 6/7)'];
const DUALITY = [
  ['Primitives and metric', 'Orthogonal axes and Cayley fold', 'Carry-free type signature and temporary chart contracts'],
  ['Tier 1 · Core', 'Tri-rectangular octant and field section', 'Residual state core and Boolean cross product'],
  ['Tier 2 · Shell', 'Two-sided shell and seven-cell chairs', 'TENSOR_2C2C / BILOCAL_Q64 bitboards'],
  ['Tier 3 · Throat', 'One-sided Klein surface and spinor loops', 'Superoperators and Posit[X]'],
  ['Cross-scale closure', 'Parent core and folded fibers', 'SUPEROP_12x5 five-ring fold'],
];
const T = await session();
const { page, check } = T;
page.setDefaultTimeout(10000);
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const state = () => page.evaluate(() => window.__VIZ_API__.getState());
const readouts = () => page.locator('#ledger dd').allTextContents();
const choose = (attribute, value) => page.locator('[data-' + attribute + '="' + value + '"]').click();
const active = () => page.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset');
const external = new Set();
const watchRequests = context => context.on('request', request => {
  // The test kit serves the shared stylesheet request from local Fontsource files.
  const url = new URL(request.url());
  if (url.origin === 'https://fonts.googleapis.com' && url.pathname === '/css2' && request.resourceType() === 'stylesheet') return;
  if (url.origin !== T.origin) external.add(request.url());
});
watchRequests(T.context);
// The shared checks open additional browser contexts. Register before their first navigation.
const newContext = T.browser.newContext.bind(T.browser);
T.browser.newContext = async options => {
  const context = await newContext(options);
  watchRequests(context);
  return context;
};

async function mathematics() {
  const { waist, shell, throat, rank, sectors } = await page.evaluate(() =>
    JSON.parse(JSON.stringify(window.__VIZ_API__.mathAudit(), (_, v) => typeof v === 'bigint' ? String(v) : v)));
  const rational = (n, d = 1) => [String(n), String(d)];
  equal('both carry-free wiring round trips exhaust tier 2 and tier 3',
    waist.wiring, [64, 4096].map(total => ({ total, groupInverse: total, axisInverse: total })));
  equal('positive-dimensional self-duality holds only at d=3',
    waist.dimensions.filter(({ d, pairs }) => d === pairs), [{ d: 3, pairs: 3 }]);
  equal('octant spherical excess, area fraction and cyclic Boolean cross products',
    [waist.quarterArc, waist.excess, waist.octant, waist.crossBasis],
    [rational(1, 2), rational(1, 2), rational(1, 8), [[0, 0, 1], [1, 0, 0], [0, 1, 0]]]);
  equal('Cayley inversion of (2,3,6) preserves the spatial coordinates and reflects w',
    [waist.outer, waist.inner, waist.outerNorm, waist.innerNorm, waist.outerImage, waist.innerImage, waist.imageNorms, waist.identified],
    [[2, 3, 6].map(n => rational(n)), [2, 3, 6].map(n => rational(n, 49)), rational(49), rational(1, 49),
      [-24, 2, 3, 6].map(n => rational(n, 25)), [24, 2, 3, 6].map(n => rational(n, 25)),
      [rational(1), rational(1)], true]);
  equal('far field chord and ten alternating six-bit zoom slots',
    [waist.farDistance, waist.belowHorizon, waist.generations, waist.word, waist.stepped, waist.delta],
    [rational(250000, 1250002250001), true, 10, '762701918432221845', '762701918432221845', '0']);
  equal('all four rational sightlines conserve field cross-section',
    shell.sightlines.map(({ norm, lines, point, total }) => [norm, lines, point, total]),
    Array.from({ length: 4 }, () => [1, 2, 1, 3].map(n => rational(n))));
  const topology = ({ V, E, F, chi, orientations, assignments, mod2Closed }) =>
    [V, E, F, chi, orientations, assignments, mod2Closed];
  equal('octahedral sphere is two-sided', topology(shell.sphere), [6, 12, 8, 2, 2, 256, true]);
  equal('exact diagonal, core and chair fractions, Now and antipode',
    [shell.diagonalWords, shell.coreFraction, shell.chairFraction, shell.present, shell.now, shell.antipode],
    [[0, 3, 12, 15, 48, 51, 60, 63], rational(1, 8), rational(7, 8), [42], 42, 21]);
  equal('eight chairs each contain seven distinct cells', shell.chairGroups.map(c => c.length), Array(8).fill(7));
  const corner = Array.from({ length: 8 }, (_, i) => [2 + (i & 1), 2 + ((i >> 1) & 1), 2 + (i >> 2)]);
  equal('removed core is exactly the upper binary corner', shell.coreCells, corner);
  for (const [i, chair] of shell.chairGroups.entries()) {
    const minimum = [0, 1, 2].map(axis => Math.min(...chair.map(cell => cell[axis])));
    const normalized = chair.map(cell => cell.map((coordinate, axis) => coordinate - minimum[axis]));
    check('chair ' + i + ' is a 2×2×2 cube with one missing corner',
      new Set(normalized.map(cell => cell.join(','))).size === 7 &&
      normalized.every(cell => cell.every(coordinate => coordinate === 0 || coordinate === 1)));
  }
  const cells = [...shell.coreCells, ...shell.chairGroups.flat()];
  equal('chairs and removed corner partition the 4-cube lattice',
    cells.map(([x, y, z]) => x + 4 * y + 16 * z).sort((a, b) => a - b), Array.from({ length: 64 }, (_, i) => i));
  equal('K16 is closed mod 2 with zero integral orientations', topology(throat.klein), [16, 32, 16, 0, 0, 65536, true]);
  equal('K16 monodromy on every vertex and 8+8 periods',
    [throat.monodromy, throat.returns, throat.spine, throat.wall],
    [Array.from({ length: 16 }, (_, i) => [(4 - i % 4) % 4, i >> 2]),
      Array.from({ length: 16 }, (_, i) => 1 + i % 2), 8, 8]);
  equal('Clifford and Vierbein dimensions', [throat.clifford, throat.vierbein], [[1, 4, 6, 4, 1], [10, 6]]);
  equal('nilpotent jet and exact fidelity coefficients', [rank.etaCubed, rank.kappaJet],
    [[rational(0), rational(0), rational(0)], [rational(1, 2), rational(-1, 2), rational(1, 4)]]);
  equal('all 64 cross-shell dyads: 42 singular rank-12 and 22 full rank', rank.rankCounts, { 12: 42, 16: 22 });
  equal('sedenion witness AB=0, (AA)B=-2B, A(AB)=0',
    [rank.witness.ab, rank.witness.leftAssociated, rank.witness.rightAssociated],
    [Array(16).fill(0), rank.witness.b.map(x => x ? -2 * x : 0), Array(16).fill(0)]);
  equal('rank-nullity 12=3+9 and eight 512-element fibers',
    [rank.width, rank.projectionRows, rank.imageRank, rank.nullity, rank.parentStates, rank.fiberStates, rank.projectionFibers, rank.removed, rank.squareRoot],
    [12, [8, 128, 2048], 3, 9, 8, 512, Array(8).fill(512), 169, 13]);
  equal('sector census, balance, total and reduced ratio',
    [sectors.visible, sectors.outward, sectors.inward, sectors.dark, sectors.balance, sectors.ratio,
      sectors.visible + sectors.outward + sectors.inward + sectors.dark],
    [64, 448, 448, 3136, 0, [1, 14, 49], 4096]);
  equal('Catalan gap, remainder primes and 2730 prime lock',
    [sectors.catalanGap, sectors.smoothNumbers, sectors.remainderPrimes, sectors.hubPrimes, sectors.hub, sectors.endpointHub, sectors.endpointMultiplier],
    [1, [2, 3, 4, 6, 8, 9, 12, 16], [5, 7, 11, 13], [2, 3, 5, 7, 13], 2730, 2730, 65]);
  equal('Boolean count, orthomodular witness and fixed negations',
    [sectors.booleanConnectives, sectors.distributiveSides, sectors.negNow, sectors.fixedNegations, sectors.classicalFixed],
    [16, [1, 0], 42, [21, 22, 25, 26, 37, 38, 41, 42], []]);
}

// The surface shared by the page and the film: reference points worked out by hand, then its periods in v.
async function kleinModel() {
  const R3 = Math.sqrt(3), PI = Math.PI;
  const near = (a, b) => a.length === 3 && a.every((x, i) => Math.abs(x - b[i]) < 1e-10);
  const ring = (r, z) => [-r / 2, r * R3 / 2, z];
  const reference = [
    [[0, 0], [0.89, 0, 0]],
    [[PI, PI / 2], [0, 0.63, 0]],
    [[PI / 2, PI / 3], [0.38 + 0.0875 * R3, 0.38 * R3 + 0.2625, 0.22]],
    [[PI / 6, 2 * PI / 3], ring(0.585 + 0.065 * R3, 0.22 * R3)],
    [[-PI / 6, 2 * PI / 3], ring(0.935 + 0.065 * R3, -0.22 * R3)],
  ];
  // None of these is a vertex of the drawn 112 × 128 mesh. The spine u ∈ {0, π} is what the reflection fixes.
  const wall = [[0.37, 0.91], [1.13, -2.3], [2.41, 4.07], [-0.83, 5.6], [4.9, 1.77], [5.71, -0.49]];
  const spine = [[0, 0.91], [PI, 4.07]];
  const evaluate = points => page.evaluate(list => list.map(([u, v]) => OKSGKleinPoint(u, v)), points);
  const turned = (points, turns) => evaluate(points.map(([u, v]) => [u, v + turns * 2 * PI]));
  const at = await evaluate(reference.map(([angles]) => angles));
  check('Klein model passes through five hand-computed points',
    at.every((point, i) => near(point, reference[i][1])), JSON.stringify(at));
  const start = await evaluate(wall), once = await turned(wall, 1), twice = await turned(wall, 2);
  const mirror = await evaluate(wall.map(([u, v]) => [-u, v]));
  check('Klein model returns every sampled wall point after two turns',
    twice.every((point, i) => near(point, start[i])), JSON.stringify([start, twice]));
  check('Klein model glues one turn to the reflected meridian (u, v + 2π) ~ (−u, v)',
    once.every((point, i) => near(point, mirror[i])), JSON.stringify([once, mirror]));
  // The two walls are 2·√(0.35²·a² + 0.44²·b²) apart with a² + b² = sin²u + sin²2u, so at least 0.7·√(a² + b²).
  const gaps = once.map((point, i) => Math.hypot(...point.map((x, j) => x - start[i][j])));
  check('Klein model does not return a wall point after one unreflected turn', gaps.every((gap, i) => {
    const least = 0.7 * Math.hypot(Math.sin(wall[i][0]), Math.sin(2 * wall[i][0]));
    return least > 0.5 && gap > least - 1e-10;
  }), JSON.stringify(gaps));
  const spineStart = await evaluate(spine), spineOnce = await turned(spine, 1);
  check('Klein model returns spine points after one turn',
    spineOnce.every((point, i) => near(point, spineStart[i])), JSON.stringify([spineStart, spineOnce]));
  for (const [preset, lift] of [[PRESETS[0], -0.36], [PRESETS[2], 0]]) {
    await choose('preset', preset);
    await settle(page);
    await page.locator('#lam').fill('1');
    await settle(page);
    const drawn = await page.evaluate(points => {
      const sc = TRV.solids[0], { surface } = sc;
      let seen = null;
      sc.surface = (key, f, style) => {
        if (key === 'klein') seen = points.map(([u, v]) => f(u / (2 * Math.PI), v / (2 * Math.PI)));
        return surface(key, f, style);
      };
      try { window.__VIZ_API__.renderNow(); } finally { sc.surface = surface; }
      return seen;
    }, wall);
    check('The surface drawn in ' + preset + ' is the shared Klein model',
      drawn?.every((point, i) => near(point, start[i].map((x, j) => j === 2 ? x + lift : x))), JSON.stringify(drawn));
  }
}

async function exactReadouts(label, index, lang, { narrowFigure = false } = {}) {
  const rows = await readouts();
  const expected = [
    ['d > 0: C(d,2) = d ⇔ d = 3',
      'unzip₃ ∘ zip₃: 64/64\nzip₃ ∘ unzip₃: 64/64\nunzip₃ ∘ zip₃: 4096/4096\nzip₃ ∘ unzip₃: 4096/4096',
      'E₁/₈ · 1/8 · S²\n1/2 π = (3/2 − 1) π = 1/2 π\nex ×ᴮ ey = ez\ney ×ᴮ ez = ex\nez ×ᴮ ex = ey',
      'uₒ = (2, 3, 6), ‖uₒ‖² = 49\nuᵢ = (2/49, 3/49, 6/49), ‖uᵢ‖² = 1/49',
      'Mₖ = S³(ℚ)/⟨J⟩ · J(w,x) = (−w,x)\nΦ(uₒ) = (-24/25, 2/25, 3/25, 6/25)\nΦ(uᵢ) = (24/25, 2/25, 3/25, 6/25)\n‖Φ(uₒ)‖² = 1 = ‖Φ(uᵢ)‖²\nJ(Φ(uₒ)) = Φ(uᵢ)',
      '(1000, 0, 0) ↔ (1000, 500, 0)\nd_F² = 250000/1250002250001 < 1/8',
      'W* = 0x0A95A95A95A95A95\nkleinZoomStep(W*) = 0x0A95A95A95A95A95\nΔ = 0'],
    ['n = (0, 0, 1)\n(L_lines, P_point) = (2, 1)\n2 + 1 = 3', 'S_oct\nV=6 · E=12 · F=8 · χ=2\nℤ: 2 / 256',
      '8 / 64 = 1/8\n56 / 64 = 7/8', '56 = 8 × 7\n' + (lang === 'zh' ? '中央一把，外侧 7 把' : 'One central chair and 7 outer chairs'),
      '{42}\nNow = 42 = 222₄ = 101010₂\n' + (lang === 'zh' ? '对径' : 'Antipode') + ' = 21 = 111₄ = 010101₂'],
    ['χ: 0 ← 2\n' + (lang === 'zh' ? '整系数定向数' : 'Integral orientations') + ': 2 → 0',
      'K₁₆ · (u, 4) ∼ ((4 − u) mod 4, 0)\nV=16 · E=32 · F=16 · χ=0\nℤ: 0 / 65,536\n∂ΣF mod 2 = 0',
      'M₃₆₀(u,v) = ((4 − u) mod 4,v)\n0 ↦ 0  ·  1 ↦ 3  ·  2 ↦ 2  ·  3 ↦ 1',
      '8 × 360° · u ∈ {0,2}\n8 × 720° · u ∈ {1,3}', 'Vierbein: 10 + 6 = 16\nCl(1,3): 1 + 4 + 6 + 4 + 1 = 16'],
    ['ℚ[η]/(η³)\nη³ = (0, 0, 0)\nκJetAt(1) = (1/2, -1/2, 1/4)', 'eᵢ + e₈₊ⱼ · 64\n22 × rank 16 + 42 × rank 12',
      'A = e1 +e10, B = e4 −e15\nAB = 0\n(AA)B = -2B  ≠  A(AB) = 0',
      'π_macro : F₂^12 → F₂^3\n12 = rank 3 + nullity 9', '8′ × 512 = 4096\n8³ − 7³ = 169 = 13²'],
    ['64 : [448 + 448] : 3136\n1 : 14 : 49 · 448 − 448 = 0', '3² − 2³ = 1\n{5, 7, 11, 13} ∩ [2,16]',
      '42 × 65 = 2 × 3 × 5 × 7 × 13 = 2730 = 0xAAA',
      lang === 'zh' ? '布尔：16 个二元联结词\n正交模：分配律两侧维数 1 ≠ 0\n次协调 · ¬ₖ(42) = 42\n不动点 8 · 经典 0\n非结合 · (AA)B ≠ A(AB)' :
        'Boolean · 16 binary connectives\nOrthomodular · distributivity dimensions 1 ≠ 0\nParaconsistent · ¬ₖ(42) = 42\nFixed points 8 · classical 0\nNon-associative · (AA)B ≠ A(AB)'],
  ][index];
  equal(label + ' exact displayed arithmetic', rows, expected);
  if (index === 1) for (const [i, n] of SIGHTLINES.entries()) {
    await page.locator('#inspect').selectOption(String(i));
    equal(label + ' unit sightline ' + n, (await readouts())[0], 'n = ' + n + '\n(L_lines, P_point) = (2, 1)\n2 + 1 = 3');
  }
  if (index === 4) for (const [i, [title, geometry, computation]] of DUALITY.entries()) {
    await page.locator('#inspect').selectOption(String(i));
    const row = await page.locator('#dualityNote').textContent();
    if (lang === 'en') equal(label + ' duality ' + title, row, 'OKSG · ' + geometry + '\nOQRC · ' + computation);
    else check(label + ' Chinese duality tier ' + i, /^OKSG · .+\nOQRC · .+$/u.test(row) && /[㐀-鿿]/u.test(row), row);
    check(label + ' shows both sides of tier ' + i + ' on the stage', await page.locator('#stageDuality').isVisible());
    equal(label + ' marks the correspondence as a model', await page.locator('#stageDuality > b:visible').innerText(), 'MODEL');
    check(label + ' uses neutral model text', await page.locator('#stageDuality > b').evaluate(el =>
      getComputedStyle(el).color === getComputedStyle(el.parentElement).color));
    equal(label + ' stage duality ' + i, await page.locator('#stageDuality span').allTextContents(),
      lang === 'en' ? [geometry, computation] : row.split('\n').map(text => text.slice(text.indexOf(' · ') + 3)));
    check(label + ' duality legend remains visible ' + i, await page.locator('#legend').isVisible());
    if (narrowFigure) await checkNarrowTier(label, i);
    equal(label + ' duality stays outside the NUM ledger', await readouts(), expected);
  }
}

async function keyboard(label, target) {
  await page.locator('#rew').click();
  await settle(page);
  await target.focus();
  const focus = await target.evaluate(control => [
    document.activeElement === control, Boolean(control.getClientRects().length), document.querySelector('#lam').value
  ]);
  equal(label + ' keyboard target is visible and focused at zero', focus, [true, true, '0']);
  if (await target.getAttribute('id') === 'scrubHandle') {
    check(label + ' scrub and radius handles all accept a pointer at zero', await page.evaluate(() =>
      ['scrubHandle', 'outer', 'inner'].every(id => {
        const button = document.getElementById(id);
        const { x, y, width, height } = button.getBoundingClientRect();
        return button.contains(document.elementFromPoint(x + width / 2, y + height / 2));
      })));
  }
  const before = await page.evaluate(() => [scrollX, scrollY]);
  await page.keyboard.press('Space');
  check(label + ' Space plays and advances', await until(page, () => {
    const s = window.__VIZ_API__.getState();
    return s.playing && s.t > 0;
  }));
  equal(label + ' Space play does not scroll', await page.evaluate(() => [scrollX, scrollY]), before);
  await page.evaluate(() => document.addEventListener('keydown', event => {
    window.__pauseObservation = [event.defaultPrevented, document.querySelector('#lam').value, scrollX, scrollY];
  }, { once: true }));
  await page.keyboard.press('Space');
  await settle(page);
  const paused = await page.evaluate(() => window.__pauseObservation);
  equal(label + ' Space pauses without scrolling or moving the slider',
    [paused[0], (await state()).playing, await page.locator('#play').getAttribute('aria-pressed'),
      await page.locator('#lam').inputValue(), ...await page.evaluate(() => [scrollX, scrollY])],
    [true, false, 'false', paused[1], ...before]);
}

async function inkBounds(p) {
  return p.evaluate(() => {
    const stage = document.querySelector('#stage');
    const cv = stage.querySelector('canvas.solid-gl') || stage.querySelector('#cv');
    const copy = document.createElement('canvas');
    copy.width = cv.width;
    copy.height = cv.height;
    const ctx = copy.getContext('2d');
    ctx.drawImage(cv,0,0);
    const { data } = ctx.getImageData(0,0,cv.width,cv.height);
    let x0 = cv.width, x1 = 0, y0 = cv.height, y1 = 0;
    let painted = 0;
    for (let i=0; i<data.length; i+=4) if (data[i+3] > 32) {
      painted++;
      const x = i/4 % cv.width, y = Math.floor(i/4/cv.width);
      x0 = Math.min(x0,x); x1 = Math.max(x1,x);
      y0 = Math.min(y0,y); y1 = Math.max(y1,y);
    }
    const canvas = cv.getBoundingClientRect();
    const titleBottom = Math.max(...[...document.querySelectorAll('#stage :is(.hud-tl, .hud-tr)')]
      .filter(hud => getComputedStyle(hud).opacity !== '0').map(hud => hud.getBoundingClientRect().bottom));
    const legendTop = document.querySelector('#stage .hud-bl').getBoundingClientRect().top;
    const inkTop = canvas.top + canvas.height * y0 / cv.height;
    const inkBottom = canvas.top + canvas.height * (y1 + 1) / cv.height;
    return {
      share: painted / (cv.width * cv.height),
      extent: [(x1-x0)/cv.width,(y1-y0)/cv.height],
      clearHud: y0 <= y1 && inkTop > titleBottom && inkBottom < legendTop,
    };
  });
}

async function checkNarrowTier(label, i, enlarged = false) {
  await settle(page);
  const { extent, clearHud } = await inkBounds(page);
  const overflow = await overflowX(page);
  const control = await page.locator('#inspect').evaluate(select => {
    const title = document.querySelector('#stage .hud-tl').getBoundingClientRect();
    const { left, height } = select.getBoundingClientRect();
    return { tier: select.selectedIndex, gap: left - title.right, height };
  });
  check(label + ' tier ' + i + ' fills the 334×500 frame between HUD bands' + (enlarged ? ' at +18%' : ''),
    extent[0] > 0.48 && extent[1] > 0.48 && clearHud && overflow === 0 &&
      control.tier === i && control.gap >= 0 && control.height >= 38,
    JSON.stringify({ extent, clearHud, overflow, control }));
  check(label + ' tier ' + i + ' retains 10 percentage points of headroom' + (enlarged ? ' at +18%' : ''),
    extent.every(x => x >= 0.52), JSON.stringify(extent));
}

async function enlargedSectors(label) {
  await page.evaluate(() => {
    // Snapshot inherited sizes before changing parents so each dimension grows only once.
    const hud = '#stage :is(.hud-tl, .hud-tr, .hud-bl)';
    const sizes = Array.from(document.querySelectorAll(hud + ', ' + hud + ' *'), el => {
      const style = getComputedStyle(el);
      return [el, parseFloat(style.fontSize), parseFloat(style.lineHeight)];
    });
    for (const [el, size, line] of sizes) {
      el.style.fontSize = size * 1.18 + 'px';
      if (Number.isFinite(line)) el.style.lineHeight = line * 1.18 + 'px';
    }
  });
  for (const i of DUALITY.keys()) {
    await page.selectOption('#inspect', String(i));
    await checkNarrowTier(label, i, true);
  }
}

async function cardTransition(label, selector) {
  const result = await page.evaluate(sel => {
    const { kit } = TRV;
    const snapshot = () => {
      const { t, camera } = window.__VIZ_API__.getState();
      return [t, camera.zoom];
    };
    const button = document.querySelector(sel);
    button.click();
    const start = snapshot();
    kit.flush();
    const end = snapshot();
    document.querySelector('[data-tour="prev"]').click();
    const range = document.querySelector('#lam');
    range.value = '0.40';
    range.dispatchEvent(new Event('input', { bubbles: true }));
    kit.flush();
    return [start, end, snapshot()];
  }, selector);
  equal(label + ' selection animates to its still and the range interrupts the next transition', result,
    [[0, 0.88], [1, 1], [0.4, 1]]);
}

async function scrubInterruptsWaist(label) {
  const result = await page.evaluate(card => {
    const api = window.__VIZ_API__;
    const snap = () => {
      const { t, playing, camera } = api.getState();
      return [t, playing, camera.zoom];
    };
    document.querySelector(`[data-preset="${card}"]`).click();
    api.renderNow();
    const handle = document.querySelector('#scrubHandle');
    handle.focus({ preventScroll: true });
    const focus = document.activeElement === handle;
    const sendSpace = () => handle.dispatchEvent(new KeyboardEvent('keydown', {
      key: ' ', code: 'Space', bubbles: true, cancelable: true
    }));
    const start = snap();
    sendSpace();
    const playing = snap();
    sendSpace();
    TRV.kit.flush();
    return [focus, start, playing, snap()];
  }, PRESETS[0]);
  equal(label + ' scrub Space takes over an active waist transition', result,
    [true, [0, false, 0.88], [0, true, 1], [0, false, 1]]);
}

async function rankFrame(p, label, expected, inputs, centers) {
  equal(label + ' shows the jet and sedenion census', await p.locator('#rankCensus:visible').innerText(),
    'η³ = (0, 0, 0) · 22 × rank 16 + 42 × rank 12');
  const seen = await p.evaluate(() => {
    const sc = TRV.solids[0], { poly, bead } = sc;
    const points = [];
    let inputVertices = 0;
    sc.poly = (key, mesh, style) => {
      if (key.startsWith('words-')) inputVertices += mesh.vertices.length;
      return poly(key, mesh, style);
    };
    sc.bead = (point, style) => {
      if (style.color === (TRV.css('--tr-cyan') || TRV.palette.cyan)) points.push(point);
      return bead(point, style);
    };
    try { window.__VIZ_API__.renderNow(); } finally { Object.assign(sc, { poly, bead }); }
    return [document.querySelector('#stageFact').textContent, inputVertices / 6,
      points.length, new Set(points.map(point => point.map(v => v.toFixed(7)).join())).size];
  });
  equal(label, seen, [expected, inputs, centers, centers]);
}

async function shellFrame(p, label) {
  const drawing = await p.evaluate(() => {
    const sc = TRV.solids[0], { poly, line, bead } = sc;
    const chairs = [], sets = [[], []];
    let intersection;
    const color = role => TRV.css('--tr-' + role) || TRV.palette[role];
    sc.poly = (key, mesh, style) => {
      if (key.startsWith('chair-') || key === 'binary-corner') {
        const cells = [];
        for (let first = 0; first < mesh.vertices.length; first += 8) {
          const a = mesh.vertices[first], b = mesh.vertices[first + 7];
          cells.push(a.map((v, axis) => (v + b[axis]) / 2));
        }
        chairs.push({ cells, alpha: style.alpha });
      }
      return poly(key, mesh, style);
    };
    sc.line = (points, style) => {
      if (style.width === 1.7) sets[style.color === color('cyan') ? 0 : 1].push(...points);
      return line(points, style);
    };
    sc.bead = (point, style) => {
      if (style.r === 6 && style.color === color('amber')) intersection = point;
      return bead(point, style);
    };
    try { window.__VIZ_API__.renderNow(); } finally { Object.assign(sc, { poly, line, bead }); }
    return { chairs, sets, intersection };
  });
  const groups = Array.from({ length: 9 }, () => []);
  for (let i = 0; i < 64; i++) {
    const cell = [i % 4, Math.floor(i / 4) % 4, Math.floor(i / 16)];
    const octant = (i & 2 ? 1 : 0) + (i & 8 ? 2 : 0) + (i & 32 ? 4 : 0);
    groups[octant === 7 ? 8 : cell.every(v => v === 1 || v === 2) ? 0 : octant + 1].push(cell);
  }
  const mean = cells => [0, 1, 2].map(j => cells.reduce((sum, p) => sum + p[j], 0) / cells.length);
  const latticeOrigin = drawing.chairs[0]?.cells && mean(drawing.chairs[0].cells);
  const central = mean(groups[0]);
  const key = point => point.map(v => Math.round(v * 1000)).join();
  const expectedChairs = groups.map(group => group.map(cell => key(cell.map((v, j) =>
    (v - mean(group)[j]) * 0.24 + (mean(group)[j] - central[j]) * 0.37))).sort());
  equal(label + ' renders all eight disjoint chairs and the corner', drawing.chairs.map(({ cells }) =>
    cells.map(cell => key(cell.map((v, j) => v - latticeOrigin[j]))).sort()), expectedChairs);
  check(label + ' all chair geometry is translucent', drawing.chairs.every(({ alpha }) => alpha > 0 && alpha < 1));
  const allPoints = drawing.sets.flat();
  const min = [0, 1, 2].map(j => Math.min(...allPoints.map(point => point[j])));
  const voxel = p => p.reduce((word, v, j) => word + 4 ** j * Math.round((v - min[j]) / 0.24), 0);
  equal(label + ' shows both eight-voxel cubes and their unique common vertex', [
    ...drawing.sets.map(points => [points.length, [...new Set(points.map(voxel))].sort((a, b) => a - b)]),
    drawing.intersection && voxel(drawing.intersection),
  ], [[24, [0,2,8,10,32,34,40,42]], [24, [42,43,46,47,58,59,62,63]], 42]);
  check(label + ' labels the intersection on the stage', await p.locator('#stage .tag:visible').filter({ hasText: /^42$/ }).isVisible());
}

async function evidence(label) {
  await page.locator('#stage').focus();
  await page.keyboard.press('e');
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
  const links = await drawer.locator('a[data-lean-gid]').evaluateAll(nodes => nodes.map(n => [n.dataset.leanGid, n.href]));
  equal(label + ' E opens evidence with 22 unique pinned Lean links',
    [await drawer.isVisible(), new Set(links.map(([gid]) => gid)).size, links.length,
      links.every(([, href]) => /\/blob\/[0-9a-f]{40}\//.test(href)), await drawer.locator('[data-axiom-free]').count()],
    [true, 22, 22, true, 8]);
  const commit = links[0][1].match(/\/blob\/([0-9a-f]{40})\//)?.[1];
  equal(label + ' eight empty axiom lists identify the pinned commit and official backend',
    [await page.locator('#axiomCommit').textContent(), await drawer.locator('code').filter({ hasText: 'declarations[].axioms = []' }).count()],
    [commit, 1]);
  await page.keyboard.press('Escape');
  check(label + ' Escape closes evidence', await drawer.isHidden());
}

async function tour(label) {
  await choose('tour', 'prev');
  equal(label + ' previous wraps first to last', await active(), PRESETS[4]);
  await choose('tour', 'next');
  equal(label + ' next wraps last to first', await active(), PRESETS[0]);
}

async function stills() {
  const zh = await openStill(T, BOOK, ID, PRESETS[4], 'zh');
  try {
    equal('Chinese print duality keeps its evidence class', await zh.locator('#stageDuality > b:visible').innerText(), 'MODEL');
  } finally { await zh.context().close(); }
  for (const [index, preset] of PRESETS.entries()) {
    const p = await openStill(T, BOOK, ID, preset, 'en');
    try {
      const info = await p.evaluate(() => [
        window.__VIZ_API__.getState().preset, window.__VIZ_API__.getState().t,
        document.querySelector('#readouts .key dd').textContent,
        document.querySelectorAll('#readouts > div:not(.key)').length <= 6,
        !document.querySelector('#stage .strip') && Boolean(document.querySelector('#stage ~ .strip'))
      ]);
      equal('Print still and key quantity ' + preset, info, [preset, TIMES[index], KEYS[index], true, true]);
      if (index === 0) {
        const still = await p.evaluate(card => {
          const snap = () => {
            const { t, playing, camera } = window.__VIZ_API__.getState();
            return [t, playing, camera.zoom];
          };
          const first = snap();
          document.querySelector(`[data-preset="${card}"]`).click();
          return [first, snap()];
        }, preset);
        equal('Print waist selection settles immediately', still, [[1, false, 1], [1, false, 1]]);
        check('Print waist hides the scrub control', !(await p.locator('#scrubHandle').isVisible()));
      }
      if (index === 1) await shellFrame(p, 'Print shell');
      if (index === 3) await rankFrame(p, 'Print rank', '3 bit · 8 × 512', 0, 8);
      if (index === 4) {
        check('Print keeps both sides of the duality', await p.locator('#stageDuality').isVisible());
        equal('English print duality keeps its evidence class', await p.locator('#stageDuality > b:visible').innerText(), 'MODEL');
        equal('Print starts with the primitives and metric pair', await p.locator('#stageDuality span').allTextContents(), DUALITY[0].slice(1));
        const pixels = await solidPixels(p);
        const { extent, clearHud } = await inkBounds(p);
        check('Print sectors geometry fills the height between the HUD bands',
          pixels?.spread >= 0.04 && extent[1] > 0.42 && clearHud, JSON.stringify({ pixels, extent, clearHud }));
      }
    } finally { await p.context().close(); }
  }
}

async function drag(selector, dx) {
  const b = await page.locator(selector).boundingBox();
  const x = b.x + b.width / 2, y = b.y + b.height / 2;
  await page.mouse.move(x,y);
  await page.mouse.down();
  await page.mouse.move(x + dx,y,{steps: 3});
  await page.mouse.up();
  await settle(page);
}

const TIMES = [1,1,1,1,1];
const KEYS = ['2 → 1', '2 lines + 1 point = 3', '8 + 8 = 16', '2⁹ = 512', '1 : 14 : 49'];

async function fold() {
  await choose('preset',PRESETS[0]);
  await settle(page);
  const cam = (await state()).camera;
  const accessible = await page.evaluate(() => {
    const scene = TRV.solids[0], saved = { ...scene.cam };
    try {
      // Looking along the line through both sources projects them onto one point.
      Object.assign(scene.cam, { yaw: -Math.PI / 4, pitch: 0 });
      window.__VIZ_API__.renderNow();
      return ['outer', 'inner', 'scrubHandle'].map(id => {
        const control = document.getElementById(id);
        const { x, y, width, height } = control.getBoundingClientRect();
        return control.contains(document.elementFromPoint(x + width / 2, y + height / 2));
      });
    } finally { Object.assign(scene.cam, saved); window.__VIZ_API__.renderNow(); }
  });
  equal('All three waist controls remain reachable when the projections coincide', accessible, [true, true, true]);
  await drag('#outer',36);
  equal('Outer handle increases the radius without orbiting', [(await state()).radius,(await state()).camera], [10,cam]);
  await drag('#inner',24);
  equal('Inner handle increases reciprocal radius', (await state()).radius,8);
  await page.locator('#outer').press('ArrowRight');
  await settle(page);
  equal('Keyboard radius', (await state()).radius,9);
  const result = await page.evaluate(() => {
    const sc = TRV.solids[0], tube = sc.tube, surface = sc.surface;
    const api = window.__VIZ_API__, pair = api.mathAudit().waist;
    const arcs = [], arrivals = [];
    let seam = 0, tangent = 0, samples = 0;
    sc.tube = (key,pts,style) => {
      if (key.startsWith('chart-')) arrivals.push(pts.at(-1));
      if (key.startsWith('quarter-')) arcs.push(pts);
      return tube(key,pts,style);
    };
    sc.surface = (key,f,style) => {
      if (key === 'klein') for (let i = 0; i <= 16; i++) {
        samples++;
        const u = i / 16, eps = 1e-6;
        for (let j = 0; j < 3; j++) {
          const a = f(u,1)[j], b = f(1-u,0)[j];
          seam = Math.max(seam,Math.abs(a-b));
          tangent = Math.max(tangent,Math.abs((a-f(u,1-eps)[j])-(f(1-u,eps)[j]-b))/eps);
        }
      }
      return surface(key,f,style);
    };
    try { api.renderNow(); }
    finally { sc.tube = tube; sc.surface = surface; }
    const asText = a => a.map(([n,d]) => n + '/' + d);
    return { seam,tangent,samples,arcs,arrivals,outer:asText(pair.outerImage),inner:asText(pair.innerImage) };
  });
  equal('Radius nine gives opposite w and equal spatial coordinates', [result.outer,result.inner],
    [['-40/41','18/287','27/287','54/287'],['40/41','18/287','27/287','54/287']]);
  check('Reflected surface closes with matching tangent', result.samples === 17 && result.seam < 1e-10 && result.tangent < 0.001);
  check('All three circular edges are quarter arcs', result.arcs.length === 3 && result.arcs.every(pts => {
    const radii = pts.map(([x,y,z]) => Math.hypot(x,y,z-0.42));
    return radii.every(r => Math.abs(r-0.88)<1e-9) &&
      Math.abs(Math.hypot(...pts[0].map((v,i) => v-pts.at(-1)[i]))-Math.SQRT2*radii[0]) < 1e-9;
  }));
  check('Both drawn paths reach one point', result.arrivals.length === 2 &&
    result.arrivals[0].every((x,i) => Math.abs(x-result.arrivals[1][i])<1e-10));
  for (const [t, expectedLabel, folded] of [[0.65, 'Through the waist', false], [0.70, 'Same folded point', true]]) {
    await page.locator('#lam').fill(String(t));
    await settle(page);
    const drawing = await page.evaluate(() => {
      const sc = TRV.solids[0], { bead, tube } = sc;
      const moving = [], arrivals = [];
      sc.tube = (key, points, style) => {
        if (key.startsWith('chart-')) arrivals.push(points.at(-1));
        return tube(key, points, style);
      };
      sc.bead = (point, style) => {
        if ([6, 8].includes(style.r) || (style.r === 5 && style.color === (TRV.css('--tr-amber') || TRV.palette.amber))) {
          moving.push(point);
        }
        return bead(point, style);
      };
      try { window.__VIZ_API__.renderNow(); } finally { Object.assign(sc, { bead, tube }); }
      return { moving, arrivals };
    });
    equal('Waist label at ' + t, await page.locator('#stageSub').textContent(), expectedLabel);
    const { moving, arrivals } = drawing;
    check('Waist marker agrees with its quotient phase at ' + t, folded
      ? moving.length === 1 && arrivals.length === 2 && arrivals.every(p => p.every((v, j) => Math.abs(v - moving[0][j]) < 1e-10))
      : new Set(moving.map(point => point.join())).size >= 2);
  }
  await choose('preset',PRESETS[0]);
}

async function lab(lang, embed) {
  const label = lang + (embed ? ' embedded full lab' : ' standalone');
  await page.setViewportSize({ width: embed ? 740 : 1440, height: embed ? 620 : 900 });
  await T.goto(BOOK, ID, '?lang=' + lang + (embed ? '&embed=1' : ''));
  await settle(page);
  equal(label + ' language, five presets and initial frame',
    [await page.locator('html').getAttribute('lang'), await page.locator('[data-preset]').evaluateAll(nodes => nodes.map(n => n.dataset.preset)), await active()],
    [lang === 'zh' ? 'zh-CN' : 'en', PRESETS, PRESETS[0]]);
  if (embed) await tour(label);
  await settle(page);
  await keyboard(label, page.locator('#stage'));
  if (!embed && lang === 'en') await keyboard(label + ' scrub ring', page.locator('#scrubHandle'));
  await evidence(label);
  for (const [index, preset] of PRESETS.entries()) {
    if (embed && index) await choose('tour', 'next');
    else if (!embed) await choose('preset', preset);
    await settle(page);
    equal(label + ' active preset', await active(), preset);
    await exactReadouts(label + ' ' + preset, index, lang);
    if (!embed && lang === 'en' && index === 4) {
      await solidPixels(page);
      const bounds = await inkBounds(page);
      check(label + ' sectors geometry clears the HUD after tier changes', bounds.clearHud, JSON.stringify(bounds));
    }
    if (!embed) {
      const exact = await readouts();
      await choose('lens', 'model');
      equal(label + ' MODEL keeps numerical readouts', [await page.locator('#model').isVisible(), await readouts()], [true, exact]);
      if (index === 2) {
        equal(label + ' topology label describes the finite calculation',
          await page.locator('#ledger dt').first().textContent(),
          lang === 'zh' ? '球面与克莱因面的拓扑对照' : 'Sphere and Klein surface topology');
        check(label + ' Heisenberg cut interpretation belongs to MODEL',
          (await page.locator('#modelNote').textContent()).includes(lang === 'zh' ? '海森堡切口模型' : 'Heisenberg cut model'));
      }
      if (index === 3) {
        const fibers = await page.evaluate(() => {
          const scene = TRV.solids[0];
          const tube = scene.tube;
          const result = [];
          scene.tube = (key, points, style) => {
            if (key.startsWith('fiber-')) result.push(points.at(-1).map(x => x.toFixed(6)).join());
            return tube(key, points, style);
          };
          try { window.__VIZ_API__.renderNow(); }
          finally { scene.tube = tube; }
          return result;
        });
        const counts = Object.values(Object.groupBy(fibers,x => x)).map(group => group.length);
        equal(label + ' eight bundles converge on eight outputs', counts, Array(8).fill(8));
      }
      await choose('lens', 'num');
    }
  }
  if (lang === 'en') equal(label + ' no visible Chinese', await cjkLeftovers(page), []);
}

async function figures(lang) {
  for (const [index, preset] of PRESETS.entries()) {
    const label = lang + ' cited figure ' + preset;
    await page.setViewportSize({ width: 334, height: 500 });
    await T.goto(BOOK, ID, '?embed=1&lang=' + lang + '&preset=' + preset);
    await settle(page);
    equal(label + ' starts in its stopped preset',
      [await active(), (await state()).t, (await state()).playing, await page.locator('html').getAttribute('data-figure')],
      [preset, 1, false, '1']);
    equal(label + ' fits citation frame',
      [await overflowX(page), await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)], [0, 0]);
    const pixel = await solidPixels(page);
    const { extent, clearHud, share } = await inkBounds(page);
    // Glass and fibers count toward area. Require opaque shading too, even on sparse scenes.
    check(label + ' shaded geometry spans the stage including glass and thin fibers',
      pixel && pixel.share >= 0.01 && pixel.spread >= 0.04 && share >= 0.12 && extent.every(x => x > 0.42 && x < 1),
      JSON.stringify({ pixel, share, extent }));
    if (index === 4) check(label + ' sectors geometry clears the HUD bands', clearHud, JSON.stringify(extent));
    await exactReadouts(label, index, lang, { narrowFigure: true });
    if (index === 4) await enlargedSectors(label);
    if (lang === 'en' && index === 1) {
      await page.locator('#lam').fill('1');
      await settle(page);
      await shellFrame(page, 'Cited shell');
      const directions = [[0, 0, 1], [3, 4, 0], [2, 2, 1], [2, 3, 6]];
      for (const [i, n] of directions.entries()) {
        await page.selectOption('#inspect', String(i));
        await page.locator('#lam').fill('0');
        await settle(page);
        equal(label + ' labels the sightline view ' + i, await page.locator('#legend:visible').innerText(),
          'Transverse projection and depth');
        const axes = await page.evaluate(() => {
          const sc = TRV.solids[0], { tube } = sc;
          const endpoints = [null, null, null];
          sc.tube = (key, points, style) => {
            if (key.startsWith('circle-')) endpoints[Number(key.slice(7))] = points.at(-1);
            return tube(key, points, style);
          };
          try { window.__VIZ_API__.renderNow(); } finally { sc.tube = tube; }
          return endpoints;
        });
        const norm2 = n.reduce((sum, v) => sum + v * v, 0);
        check(label + ' projected axes for ' + n, axes.every((point, j) =>
          n[j] ** 2 === norm2 ? point === null : point?.every((v, k) =>
            Math.abs(v - (Number(j === k) - n[j] * n[k] / norm2)) < 1e-10)), JSON.stringify(axes));
      }
    }
    if (lang === 'en' && index === 3) for (const [t, fact, inputs, centers] of [
      [0.18, '12 bit · 4096', 4096, 0], [0.35, '6 bit · 64', 0, 64], [0.40, '6 bit · 64', 0, 64],
      [0.60, '3 bit · 8 × 512', 0, 8], [1, '3 bit · 8 × 512', 0, 8],
    ]) {
      await page.locator('#lam').fill(String(t));
      await settle(page);
      await rankFrame(page, 'Cited rank at ' + t, fact, inputs, centers);
    }
    if (index === 2) {
      const { positions, grid } = await page.evaluate(() => {
        const scene = TRV.solids[0];
        const { bead, surface } = scene;
        const vertices = [];
        let grid;
        scene.surface = (key, point, style) => {
          if (key === 'klein') grid = [style.nu / style.grid.every[0], style.nv / style.grid.every[1]];
          return surface(key, point, style);
        };
        scene.bead = (point, style) => {
          if (style.r === 4.2) vertices.push(point);
          return bead(point, style);
        };
        try { window.__VIZ_API__.renderNow(); }
        finally { Object.assign(scene, { bead, surface }); }
        return { positions: vertices, grid };
      });
      equal(label + ' draws the four-by-four Klein cellulation', grid, [4, 4]);
      await page.locator('#stage').focus();
      for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowLeft');
      await settle(page);
      equal(label + ' keyboard reaches the first wall swap', (await state()).t, 0.625);
      await page.locator('#lam').fill('0.5');
      await settle(page);
      check(label + ' occluded path keeps a dashed drag target',
        await page.locator('#scrubHandle.behind:visible').isVisible());
      equal(label + ' 16 Klein vertex markers occupy distinct world positions',
        [positions.length, new Set(positions.map(p => p.map(x => Math.round(x * 1e6)).join(','))).size], [16, 16]);
      for (const [t, vertex, zh, en] of [
        [0.25, 1, '0° · 第一圈', '0° · First turn'],
        [0.625, 3, '360° · 一圈后换壁', '360° · One turn swaps the wall'],
        [0.8125, null, '540° · 第二圈', '540° · Second turn'],
        [1, 1, '720° · 二圈后回位', '720° · Two turns return']
      ]) {
        await page.locator('#lam').fill(String(t));
        await settle(page);
        equal(label + ' Klein turn at ' + t, await page.locator('#stageSub').textContent(), lang === 'zh' ? zh : en);
        if (vertex == null) continue;
        const marker = await page.evaluate(() => {
          const sc = TRV.solids[0], bead = sc.bead;
          let point;
          sc.bead = (p, style) => {
            if (style.r === 5.5) point = p;
            return bead(p, style);
          };
          try { window.__VIZ_API__.renderNow(); } finally { sc.bead = bead; }
          return point;
        });
        check(label + ' wall marker at ' + t, marker?.every((x, i) => Math.abs(x - positions[vertex][i]) < 1e-8));
        check(label + ' wall control visible at ' + t, await page.locator('#scrubHandle').isVisible());
      }
    }
    if (index === 0) {
      await tour(label);
      await keyboard(label, page.locator('#scrubHandle'));
    }
    if (lang === 'en') equal(label + ' no visible Chinese', await cjkLeftovers(page), []);
  }
}

try {
  await T.goto(BOOK, ID, '?lang=en');
  await shellChecks();
  await mathematics();
  await kleinModel();
  await fold();
  await cardTransition('Standalone card', '[data-preset="' + PRESETS[3] + '"]');
  await scrubInterruptsWaist('Standalone card');
  await T.goto(BOOK, ID, '?embed=1&lang=en&preset=' + PRESETS[2]);
  await settle(page);
  await cardTransition('Embedded tour', '[data-tour="next"]');
  if (T.results.every(result => result.ok)) {
    const citations = vizCitations(resolveBook(BOOK), ID);
    for (const lang of ['zh', 'en']) equal(lang + ' published chapter cites five figures and the full lab',
      citations.filter(c => c.lang === lang).map(({ preset, height }) => [preset, height]),
      [...PRESETS.map(preset => [preset, 500]), [null, 620]]);
    for (const lang of ['zh', 'en']) {
      await lab(lang, false);
      await lab(lang, true);
      await figures(lang);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await stills();
    await stageFirstChecks(T, BOOK, ID, { solid: { preset: PRESETS[2] } });
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console, page, request or HTTP errors', T.errors, []);
  equal('no external requests beyond the locally routed font stylesheet', [...external], []);
  await T.finish();
}
