import { isDeepStrictEqual } from 'node:util';
import { resolveBook, vizCitations } from '../../../../tools/node/viz-common.mjs';
import { cjkLeftovers, overflowX, session, settle, solidPixels, stageFirstChecks, until } from '../../../../tools/node/viz-testkit.mjs';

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
const readouts = () => page.locator('#readouts dd').allTextContents();
const choose = (attribute, value) => page.locator('[data-' + attribute + '="' + value + '"]').click();
const active = () => page.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset');
const external = new Set();
const watchRequests = context => context.on('request', request => {
  if (new URL(request.url()).origin !== T.origin) external.add(request.url());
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

async function exactReadouts(label, index, lang) {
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
    check(label + ' duality stage legend ' + i, /^MODEL · .+ ↔ .+$/u.test(await page.locator('#legend').textContent()));
    equal(label + ' duality stays outside the NUM ledger', await readouts(), expected);
  }
}

async function keyboard(label, target) {
  await page.locator('#rew').click();
  await target.focus();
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

async function evidence(label) {
  await page.locator('#stage').focus();
  await page.keyboard.press('e');
  const drawer = page.locator('#drawer');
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

async function lab(lang, embed) {
  const label = lang + (embed ? ' embedded full lab' : ' standalone');
  await page.setViewportSize({ width: embed ? 740 : 1440, height: embed ? 620 : 900 });
  await T.goto(BOOK, ID, '?lang=' + lang + (embed ? '&embed=1' : ''));
  await settle(page);
  equal(label + ' language, five presets and initial frame',
    [await page.locator('html').getAttribute('lang'), await page.locator('[data-preset]').evaluateAll(nodes => nodes.map(n => n.dataset.preset)), await active()],
    [lang === 'zh' ? 'zh-CN' : 'en', PRESETS, PRESETS[0]]);
  if (embed) await tour(label);
  await keyboard(label, page.locator('#stageHandle'));
  await evidence(label);
  for (const [index, preset] of PRESETS.entries()) {
    if (embed && index) await choose('tour', 'next');
    else if (!embed) await choose('preset', preset);
    await settle(page);
    equal(label + ' active preset', await active(), preset);
    await exactReadouts(label + ' ' + preset, index, lang);
    if (!embed) {
      const exact = await readouts();
      await choose('lens', 'model');
      equal(label + ' MODEL keeps numerical readouts', [await page.locator('#model').isVisible(), await readouts()], [true, exact]);
      if (index === 2) {
        equal(label + ' topology label describes the finite calculation',
          await page.locator('#readouts dt').first().textContent(),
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
            if (key.startsWith('fiber-')) result.push({ points: points.length, radius: style.r });
            return tube(key, points, style);
          };
          try { window.__VIZ_API__.renderNow(); }
          finally { scene.tube = tube; }
          return result;
        });
        equal(label + ' MODEL draws three helical fibers with world-space radii',
          fibers, Array.from({ length: 3 }, () => ({ points: 45, radius: 0.018 })));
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
    check(label + ' shaded solid pixels cover at least 12% of the stage',
      pixel && pixel.share >= 0.12 && pixel.spread >= 0.04, JSON.stringify(pixel));
    await exactReadouts(label, index, lang);
    if (index === 2) {
      const positions = await page.evaluate(() => {
        const scene = TRV.solids[0];
        const bead = scene.bead;
        const vertices = [];
        scene.bead = (point, style) => {
          if (style.r === 4.2) vertices.push(point);
          return bead(point, style);
        };
        try { window.__VIZ_API__.renderNow(); }
        finally { scene.bead = bead; }
        return vertices;
      });
      equal(label + ' 16 Klein vertex markers occupy distinct world positions',
        [positions.length, new Set(positions.map(p => p.map(x => Math.round(x * 1e6)).join(','))).size], [16, 16]);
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
  await settle(page);
  await mathematics();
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
    await stageFirstChecks(T, BOOK, ID, { solid: true });
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console, page, request or HTTP errors', T.errors, []);
  equal('no external requests', [...external], []);
  await T.finish();
}
