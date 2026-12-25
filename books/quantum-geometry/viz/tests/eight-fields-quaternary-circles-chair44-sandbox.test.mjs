import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, labelOverlaps, overflowX, playsAfter, session, settle, solidPixels, stageFirstChecks, until,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'eight-fields-quaternary-circles-chair44-sandbox';
const CARDS = [
  { id: 'binary-one-point-two-lines-field', scene: 'sight', result: /2 \+ 1 = 3/u, note: /e₁.*2.*1/u },
  { id: 'quaternary-12-arcs-64-isotropy', scene: 'circles', result: /4 × 3 = 12 · 4³ = 64/u, note: /12.*8.*6/u },
  { id: 'minimal-arc-body-polar-hodge-duality', scene: 'polar', result: /det G₃ = 1 · Ω = π\/2/u, note: /δ = 0.*det G₃ = 1/u },
  { id: 'superchair-56-eight-subchairs', scene: 'chair', result: /64 = 8 \+ 56 · 56 = 1 × 7 \+ 7 × 7/u, note: /56.*7.*7/u },
  { id: 'cross-scale-chair-quotient-bl', scene: 'scale', result: /L = 3:.*448 = 7 · 8²/u, note: /448.*7.*64/u },
];
const SIGHTS = [
  { key: 'e1', squares: ['0', '1', '1'], poles: ['+e1'], collapsed: [1] },
  { key: 'e2', squares: ['1', '0', '1'], poles: ['+e2'], collapsed: [2] },
  { key: 'e3', squares: ['1', '1', '0'], poles: ['+e3'], collapsed: [3] },
  { key: 'p345', squares: ['16/25', '9/25', '1'], poles: ['+e1', '+e2'], collapsed: [] },
  { key: 'p221', squares: ['5/9', '5/9', '8/9'], poles: ['+e1', '+e2', '+e3'], collapsed: [] },
  { key: 'p236', squares: ['45/49', '40/49', '13/49'], poles: ['+e1', '+e2', '+e3'], collapsed: [] },
];
const LEVELS = [
  { level: 1, cells: 7, fibre: 1 },
  { level: 2, cells: 56, fibre: 8 },
  { level: 3, cells: 448, fibre: 64 },
  { level: 4, cells: 3584, fibre: 512 },
];

const { font } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const state = () => page.evaluate(() => window.__VIZ_API__.state);
const choose = async (attribute, value) => {
  await page.locator(`[data-${attribute}="${value}"]`).click();
  await settle(page);
};
const slide = async (id, value) => {
  await page.locator(id).fill(String(value));
  await settle(page);
};
async function matches(name, selector, pattern) {
  const value = await page.locator(selector).innerText();
  check(name, pattern.test(value), value);
}

async function exactChecks() {
  const audit = await page.evaluate(({ sights, levels }) => {
    const api = window.__VIZ_API__;
    return {
      sights: sights.map(({ key }) => api.sightlineAudit(key)),
      sweep: api.sightlineSweep(),
      negative: api.sightlineAudit([-3, 4, 0]),
      zero: api.sightlineAudit([0, 0, 0]),
      circles: api.quaternaryIsoAudit(),
      corner: api.vertexAudit([0, 0, 0]),
      polar: [api.polarDualityAudit(0), api.polarDualityAudit(0.45)],
      chair: api.superchair56Audit(),
      scales: levels.map(({ level }) => api.scaleQuotientAudit(level)),
    };
  }, { sights: SIGHTS, levels: LEVELS });

  for (const [i, sight] of SIGHTS.entries()) {
    const a = audit.sights[i];
    equal(sight.key + ' exact screen squares, visible poles and collapsed axes',
      [a.exact, a.screenSq, a.visiblePoles, a.visibleCount, a.collapsed],
      [true, sight.squares, sight.poles, sight.poles.length, sight.collapsed]);
    equal(sight.key + ' projection trace and orthogonality',
      [a.lines, a.point, a.total, a.formulaOk, a.orthogonalOk, a.allUnit],
      ['2', '1', '3', true, true, false]);
    if (sight.collapsed.length) equal(sight.key + ' keeps two perpendicular unit lines',
      [a.keepsOthers, a.othersOrthogonal], [true, true]);
  }
  equal('integer sightline sweep', audit.sweep, {
    total: 342, linesTwo: 342, pointOne: 342, neverAllUnit: 342, orthogonal: 342,
    visibleEqualsNonzero: 342, collapseIffParallel: 342, formula: 342,
    visibleHistogram: { 1: 18, 2: 108, 3: 216 },
  });
  equal('signed sightline keeps only poles in its open half-space', audit.negative.visiblePoles, ['-e1', '+e2']);
  equal('zero vector has no sightline', audit.zero, null);

  const { sphere, eulerCircuit, z4, f4, openGrid } = audit.circles;
  equal('six poles, twelve arcs and eight octants give Euler characteristic two', sphere,
    { V: 6, E: 12, F: 8, euler: 2, arcsPerOctant: 3, sharedTwice: true, arcRadians: 'π/2' });
  equal('Euler tour closes after walking every quarter-arc', [eulerCircuit.arcs, eulerCircuit.coversAll], [12, true]);
  equal('all 64 toroidal vertices have six distinct neighbours', [z4.vertices, z4.degree6, z4.distinctNeighbours], [64, 64, 64]);
  equal('signed coordinate maps give 3072 symmetries with a single ordered-edge orbit',
    [z4.symmetries, z4.bijective, z4.adjacencyPreserving, z4.orderedEdges, z4.orderedEdgeOrbit, z4.stabilizer],
    [3072, 3072, 3072, 384, 384, 8]);
  equal('open grid distinguishes boundary from interior degrees', openGrid.degreeHistogram, { 3: 8, 4: 24, 5: 24, 6: 8 });
  equal('origin neighbours include negative steps across each seam', audit.corner.neighbours,
    [[1, 0, 0], [3, 0, 0], [0, 1, 0], [0, 3, 0], [0, 0, 1], [0, 0, 3]]);
  equal('F4 projective lines partition nonzero vectors and GL has order 181440',
    [f4.omegaSquared, f4.nonzero, f4.lines, f4.lineSizes, f4.check, f4.glOrder, f4.glFormula],
    [true, 63, 21, [3], 64, 181440, 181440]);

  const [upright, tilted] = audit.polar;
  equal('orthogonal triad is self-polar with determinant one and the oriented Hodge signs',
    [upright.delta, upright.detG3, upright.detG3Exact, upright.selfPolar, upright.atZero],
    [0, 1, '1', true, { crossProducts: true, detG3: 1, hodgeSigns: ['+', '−', '+'], solidAngle: 'π/2', arc: 'π/2', ratio: 1 }]);
  // At delta = 9/20 the squared volume is (47/20)^2 / (1003/400)^3.
  equal('tilted Gram determinant has the exact rational value', tilted.detG3Exact, '353440000/1009027027');
  check('tilted triad has a smaller determinant and is not self-polar',
    tilted.delta === 0.45 && tilted.detG3 > 0 && tilted.detG3 < 1 && !tilted.selfPolar &&
    Math.abs(tilted.detG3 - 353440000 / 1009027027) < 1e-12, JSON.stringify(tilted));

  const ch = audit.chair;
  equal('superchair 64 = 8 + 56 = 8 + (1 × 7 + 7 × 7)',
    [ch.cells, ch.corner, ch.body, ch.pieces, ch.center, ch.outer, ch.sum],
    [64, 8, 56, 8, 7, { '000': 7, 100: 7, '010': 7, 110: 7, '001': 7, 101: 7, '011': 7 }, '1 × 7 + 7 × 7 = 56']);
  equal('exact multiplicity one on body and zero on lifted corner',
    [ch.multiplicityOne, ch.overlaps, ch.gaps, ch.cornerCovered, ch.congruentToC3], [56, 0, 0, 0, true]);
  equal('two subdivision sizes agree on all cells in their tested windows',
    ch.subdivision.map(({ childCells, parentCells, unique }) => [childCells, parentCells, unique]), [[7, 56, true], [56, 448, true]]);

  for (const [i, { level, cells, fibre }] of LEVELS.entries()) {
    const s = audit.scales[i];
    equal('level ' + level + ' has seven uniform block quotient fibres',
      [s.L, s.cells, s.removed, s.fibreEach, s.fibres, s.fibresUniform, s.surjective, s.memberIff],
      [level, cells, fibre, fibre, Array(7).fill(fibre), true, true, true]);
  }
  const lattice = audit.scales[0].lambda7;
  equal('index-seven lattice tiles uniquely with seven residue representatives',
    [lattice.index, lattice.c3Weights, lattice.uniqueDecompositions, lattice.window, lattice.periodsClassified],
    [7, [0, 1, 2, 3, 4, 5, 6], 3375, 3375, { tested: 343, agree: 343 }]);
}

async function controls(lang) {
  for (const { key, squares, poles, collapsed } of SIGHTS) {
    await choose('sight', key);
    const s = await state();
    equal(lang + ' sightline selector sets ' + key, s.sight, key);
    await matches(lang + ' projection budget for ' + key, '#hudBig', /2 \+ 1 = 3/u);
    const hud = await page.locator('#hudSub').innerText();
    check(lang + ' stage shows exact screen squares and pole count for ' + key,
      hud.includes(`(${squares.join(', ')})`) && hud.includes(`${poles.length}/6`), hud);
    await matches(lang + ' sightline readout is exact', '#roSight', /(?:精确|exact)$/u);
    if (collapsed.length) {
      const axis = '₁₂₃'[collapsed[0] - 1];
      const point = page.locator('#stage .tag.c-mg:visible').filter({ hasText: `|Π(e${axis})|² = 0 ·` });
      equal(lang + ' stage labels the collapsed axis for ' + key, await point.count(), 1);
    }
  }
  await choose('sight', 'free');
  await slide('#azField', 0.5);
  const free = await state();
  check(lang + ' azimuth slider changes the floating-point sightline',
    free.az === 0.5 && !free.sightAudit.exact && Math.abs(free.sightAudit.total - 3) < 1e-12);
  await matches(lang + ' free readout identifies floating point', '#roSight', /(?:浮点|floating point)$/u);
  await slide('#azField', 0.03);
  await slide('#elField', 0);
  await slide('#lamField', 1);
  const shortProjection = page.locator('#stage .tag.c-cy:visible').filter({ hasText: /^\|Π\(e₁\)\|² = 0\.001$/u });
  equal(lang + ' stage labels the short projection as nonzero', await shortProjection.count(), 1);
  const falseCollapse = page.locator('#stage .tag:visible').filter({ hasText: /^\|Π\(e₁\)\|² = 0 ·/u });
  equal(lang + ' stage omits a collapse label for the short projection', await falseCollapse.count(), 0);

  await page.locator('#lensToggleBtn').click();
  await settle(page);
  equal(lang + ' lens toggle selects the model reading',
    [(await state()).lens, await page.locator('#lensToggleBtn').getAttribute('aria-pressed')], ['phys', 'true']);
  await matches(lang + ' model lens labels its interpretation', '#hudTag', /MODEL/u);
  await page.locator('#stage').focus();
  await page.keyboard.press('l');
  equal(lang + ' keyboard shortcut restores the arithmetic lens', (await state()).lens, 'num');

  await choose('scene', 'circles');
  await choose('vert', 'v000');
  equal(lang + ' cyclic grid highlights six neighbours', await page.locator('#grid64 .cy.on').count(), 6);
  await matches(lang + ' sphere and quaternary arithmetic readout', '#roCircles',
    /V = 6, E = 12, F = 8, χ = 2.*64\/64.*3072.*21 × 3 \+ 1 = 64.*181,440/u);
  await choose('qmode', 'f4');
  await matches(lang + ' zero belongs to no projective line', '#roGrid', /(?:0 不在任何射影线上|0 lies on no projective line)/u);
  await choose('vert', 'v123');
  equal(lang + ' F4 selector shows the expected nonzero line',
    (await state()).vertexAudit.f4Line, [[1, 2, 3], [2, 3, 1], [3, 1, 2]]);
  equal(lang + ' F4 grid highlights the other two points', await page.locator('#grid64 .vi.on').count(), 2);

  await choose('scene', 'polar');
  await slide('#deltaField', 0.45);
  equal(lang + ' tilt slider rewinds the transition', (await state()).lambda, 0);
  await matches(lang + ' tilted determinant is below one', '#hudBig', /δ = 0\.450 · Δ\* ≠ Δ · det G₃ < 1 \(≈ 0\.3503\)$/u);
  await matches(lang + ' tilted readout distinguishes the decimal from the exact quantized determinant', '#roPolar',
    /det G₃ ≈ 0\.350278 \((?:精确分数|exact fraction) 353440000\/1009027027 (?:对应量化值|at quantized) δ = 9\/20\)/u);
  await slide('#deltaField', 0.002);
  await matches(lang + ' near-orthogonal HUD retains the strict inequality', '#hudBig',
    /δ = 0\.002 · Δ\* ≠ Δ · det G₃ < 1$/u);
  for (const [delta, hudTilt, readoutTilt, determinant] of [
    [0.0004, '4.00e−4', '0.0004', '0.999998'],
    [0.00004, '4.00e−5', '4.00e−5', '1.000000'],
    [1e-20, '1.00e−20', '1.00e−20', '1.000000'],
  ]) {
    await slide('#deltaField', delta);
    equal(`${lang} HUD shows the nonzero tilt ${delta}`, await page.locator('#hudBig').innerText(),
      `δ = ${hudTilt} · Δ* ≠ Δ · det G₃ < 1`);
    equal(`${lang} slider output shows the nonzero tilt ${delta}`,
      await page.locator('output[for="deltaField"]').innerText(), hudTilt);
    const readout = await page.locator('#roPolar').innerText();
    check(`${lang} polar readout shows tilt ${delta}, an approximate determinant and distinct triangles`,
      readout.startsWith(`δ = ${readoutTilt} · det G₃ ≈ ${determinant} (`) && readout.includes(' · Δ* ≠ Δ · '), readout);
  }
  await matches(lang + ' HUD shows the tiny positive normal gap', '#hudSub',
    /(?:夹角|angle between n and b) ≈ [1-9]\.\d{2}e−\d+°/u);
  await matches(lang + ' unit fraction applies to the quantized zero tilt', '#roPolar',
    /(?:精确分数|exact fraction) 1 (?:对应量化值|at quantized) δ = 0\)/u);
  await choose('pmode', 'hodge');
  await matches(lang + ' tilted Hodge view describes the distinct directions', '#hudSub',
    /b₁ × b₂ (?:偏离|tilts away from) b₃/u);
  await slide('#deltaField', 0);
  await matches(lang + ' Hodge view shows oriented cross-products', '#hudSub', /e₁ = e₂ × e₃.*★eᵢ = eⱼ ∧ eₖ/u);
  await matches(lang + ' upright determinant readout', '#roPolar', /δ = 0\.0000 · det G₃ = 1.*Δ\* = Δ/u);

  await choose('scene', 'chair');
  await choose('piece', 'c');
  equal(lang + ' centre selector highlights just seven chair cells', await page.locator('#grid64 .sel').count(), 7);
  await slide('#explodeField', 0.5);
  equal(lang + ' chair separation slider updates spread', (await state()).explode, 0.5);
  await matches(lang + ' chair readout shows exact multiplicity', '#roChair',
    /64 = 8 \+ 56 · 1 × 7 \+ 7 × 7 = 56 · (?:multiplicity 1|重数 1) 56\/56/u);

  await slide('#lamField', 0.3);
  const handle = page.locator('#stageHandle');
  await handle.press('ArrowUp');
  equal(lang + ' stage handle responds to the keyboard', (await state()).lambda, 0.32);
  await settle(page);
  const { from, to } = await page.evaluate(() => {
    const api = window.__VIZ_API__;
    return { from: api.handleBox(), to: api.anchorPoint(0.8) };
  });
  if (!from) throw new Error('Stage handle has no hit target');
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(to.x, to.y, { steps: 4 });
  await page.mouse.up();
  const dragged = (await state()).lambda;
  check(lang + ' pointer drag follows the stage handle path', Math.abs(dragged - 0.8) <= 0.015, String(dragged));

  await choose('scene', 'scale');
  for (const { level, cells, fibre } of LEVELS) {
    await choose('level', level);
    equal(lang + ' level ' + level + ' updates the active quotient', (await state()).level, level);
    const output = await page.locator('#roScale').innerText();
    const sizes = Array(7).fill(fibre).join(', ');
    check(lang + ' level ' + level + ' readout shows size and all seven fibres',
      output.includes(`= ${cells} ·`) && output.includes(sizes), output);
  }
  await choose('lat', 'l7');
  await matches(lang + ' lattice selector shows index seven', '#hudBig', /\[ℤ³ : Λ₇\] = 7/u);
  await matches(lang + ' lattice readout counts unique decompositions', '#roScale', /Λ₇: 3375\/3375/u);
}

async function embedChecks(lang) {
  await T.goto(BOOK, ID, '?embed=1&lang=' + lang);
  check(lang + ' full lab embed autoplays while visible', await until(page, () => {
    const s = window.__VIZ_API__?.state;
    return s?.playing && s.lambda > 0 && s.lambda < 1;
  }));
  const scroll = await page.evaluate(() => scrollY);
  await page.keyboard.press('Space');
  const paused = await state();
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const after = await state();
  equal(lang + ' Space pauses autoplay without scrolling or advancing',
    [after.playing, after.lambda, await page.evaluate(() => scrollY)], [false, paused.lambda, scroll]);

  await page.setViewportSize({ width: 740, height: 500 });
  for (const card of CARDS) {
    const label = lang + ' card ' + card.id;
    await T.goto(BOOK, ID, '?embed=1&preset=' + card.id + '&lang=' + lang);
    await settle(page);
    const s = await state();
    equal(label + ' opens paused at its endpoint',
      [s.preset, s.scene, s.lambda, s.playing], [card.id, card.scene, 1, false]);
    equal(label + ' language and figure mode',
      await page.locator('html').evaluate((root) => [root.dataset.lang, root.dataset.figure]), [lang, '1']);
    await matches(label + ' shows the computed result', '#hudBig', card.result);
    await matches(label + ' shows the localized figure note', '#tour .what', card.note);
    equal(label + ' fits without scrolling',
      [await overflowX(page), await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)], [0, 0]);
    equal(label + ' has no overlapping stage labels', await labelOverlaps(page), []);
    const pixels = await solidPixels(page);
    check(label + ' renders lit solid geometry', pixels && pixels.share >= 0.04 && pixels.spread >= 0.04, JSON.stringify(pixels));
    if (lang === 'en') equal(label + ' has no untranslated visible text', await cjkLeftovers(page), []);
  }
  const play = page.locator('#playBtn:visible, footer.rail #play:visible');
  check(lang + ' figure transport plays', await playsAfter(page, () => play.click()));
  await play.click();
  check(lang + ' figure transport pauses', !(await state()).playing);
}

try {
  const external = new Set();
  page.context().on('request', (request) => {
    const url = request.url();
    // routeLocalFonts fulfills these requests offline.
    if (url === font['google-fonts-css'] || url.startsWith('https://fonts.gstatic.com/')) return;
    if (!url.startsWith(T.origin + '/')) external.add(url);
  });
  for (const lang of ['zh', 'en']) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await T.goto(BOOK, ID, '?lang=' + lang);
    await settle(page);
    equal(lang + ' standalone starts on the first card',
      [(await state()).lang, (await state()).preset], [lang, CARDS[0].id]);
    equal(lang + ' standalone exposes exactly the five preset buttons',
      await page.locator('#presets [data-preset]').evaluateAll((buttons) => buttons.map((button) => button.dataset.preset)),
      CARDS.map((card) => card.id));
    if (lang === 'zh') await exactChecks();
    else equal('English standalone has no untranslated visible text', await cjkLeftovers(page), []);
    await controls(lang);
    await embedChecks(lang);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await stageFirstChecks(T, BOOK, ID, { solid: true });
  equal('all browser requests stay on the test origin', [...external], []);
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console errors, page errors or HTTP errors', T.errors, []);
  await T.finish();
}
