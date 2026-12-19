import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, overflowX, session, settle, solidPixels, stageFirstChecks, until, viewportShare,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'ouroboros-4096-closure-fractal-klein-chair44-sandbox';
const RINGS = [0, 1, 1365, 2730, 4095];
const PACKED = '0xAFFFAAA555001000';
const OCTANTS = Array.from({ length: 8 }, (_, i) => i);
const WORDS = Array.from({ length: 4096 }, (_, i) => i);
const CARDS = [
  {
    id: 'ouroboros-four-phase-scrubber',
    readout: /4096 → 64 → 8′\n64:1 +· +8:1 +· +512:1[\s\S]*512 = 8³ = 169 \+ 343/u,
  },
  {
    id: 'unit-cell-core-shell-throat-s1',
    readout: /4096 → 64 → 8′[\s\S]*\{0₄, 3₄\}³ = 8\n24 \+ 24 \+ 8 = 56[\s\S]*512 \/ 3584/u,
  },
  {
    id: 'convection-448-cassini-x65-hub',
    readout: /64 \+ 448 \+ 448 \+ 3136 = 4096[\s\S]*ΔΦ = 0[\s\S]*\(1, 21, 42\) ↦ \(1, 1365, 2730\)\n1 \+ 0x555 \+ 0xAAA = 4096/u,
  },
  {
    id: 'five-ring-u64-register-inspector',
    readout: new RegExp(String.raw`5 × 12 \+ 4 = 64\n${PACKED}\n[\s\S]*H₁₂→₃\(r₄\) = 7\n10 ⊕ 7 = 13[\s\S]*512:1 / 4096:1`, 'u'),
  },
  {
    id: 'fractal-klein-chair44-sponge-zoom',
    readout: /1 \+ 7 = 8\n8 × 7 = 56[\s\S]*4096 ÷ 512 = 8′ → 64′ → 4096′/u,
  },
];

const T = await session();
const { check, page } = T;
const equal = (label, actual, expected) => {
  const matches = isDeepStrictEqual(actual, expected);
  return check(label, matches, matches ? '' : `got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
};
const state = () => page.evaluate(() => window.__VIZ_API__.getState());
const readouts = async () => (await page.locator('#readouts dd').allTextContents()).join('\n');

const external = new Set();
T.context.on('request', (request) => {
  if (new URL(request.url()).origin !== T.origin) external.add(request.url());
});

// In the polynomial basis 1, ζ, ζ², ζ³, the relative trace has columns
// 0, 1, 1, 7 and the absolute trace has columns 0, 0, 0, 1.
const expectedField = Array.from({ length: 16 }, (_, z) => {
  const coefficient = (z >> 1 ^ z >> 2) & 1;
  return [coefficient ^ (z >= 8 ? 7 : 0), Number(z >= 8)];
});
const nibbles = (word) => [word % 16, Math.floor(word / 16) % 16, Math.floor(word / 256)];
const traceMask = (word) => nibbles(word).reduce((mask, z, axis) => mask + 2 ** axis * expectedField[z][1], 0);

async function traceAndQuotientChecks() {
  const { phases, s1 } = await page.evaluate(() => {
    const api = window.__VIZ_API__;
    return { phases: Array.from({ length: 8 }, (_, i) => api.ouroborosPhaseAudit(i)), s1: api.systemS1Audit() };
  });
  const [phase] = phases;
  equal('four phases have sizes 8, 64, 4096 and 8', phase.phaseSizes, [8, 64, 4096, 8]);
  equal('Frobenius fixed subfields have sizes 2, 4 and 16', phase.frobeniusFixedCounts, [2, 4, 16]);
  const monomial = phase.field.find(({ z }) => z === 8);
  equal('Tr16/2(ζ³) is 1', monomial.to2, 1);
  equal('both field traces and the composite agree on all sixteen inputs',
    phase.field.map(({ to4, to2, via4 }) => [to4, to2, via4]),
    expectedField.map(([to4, to2]) => [to4, to2, to2]));
  equal('relative and product fiber factors are exact',
    [phase.relativeFiberSizes, phase.productFiberSizes, phase.fibers], [[4, 2], [64, 8], Array(8).fill(512)]);
  for (const parent of OCTANTS) {
    const audit = phases[parent];
    const expected = WORDS.filter((word) => traceMask(word) === parent);
    equal(`trace octant ${parent} contains exactly its 512 labeled microstates`,
      audit.microstates.map(({ word }) => word), expected);
    const incorrect = audit.microstates.find(({ word, local, boundary }) => {
      const coordinates = nibbles(word).map((z) => z % 8);
      return !isDeepStrictEqual(local, coordinates) || boundary !== coordinates.includes(7);
    });
    equal(`trace octant ${parent} has cubic local coordinates and 169 boundary labels`,
      [audit.fiberSize, audit.boundary, audit.interior, incorrect ?? null], [512, 169, 343, null]);
  }

  const quaternaryLabel = { 0: 0, 1: 3, 6: 1, 7: 2 };
  const expectedCells = WORDS.map((word) => nibbles(word).reduce(
    (cell, z, axis) => cell + 4 ** axis * quaternaryLabel[expectedField[z][0]], 0));
  equal('all 4096 first quotient labels agree with the relative trace',
    [s1.vertexToBase.length, s1.vertexToBase.findIndex((cell, word) => cell !== expectedCells[word])], [4096, -1]);
  equal('the second quotient gives the absolute trace on all 4096 words',
    s1.vertexToBase.findIndex((cell, word) => s1.baseToParent[cell] !== traceMask(word)), -1);
  equal('S1 has 64 vertices per base cell and three 4 by 4 throats',
    [s1.vertices, s1.verticesPerCell, s1.throats, s1.throatGrid, s1.quotientCommutes],
    [4096, Array(64).fill(64), 3, [4, 4], true]);
  equal('S1 groups 8 core and 0 shell over 000₂, with 0 core and 8 shell elsewhere',
    s1.octants, OCTANTS.map((parent) => ({
      parent, core: parent === 0 ? 8 : 0, shell: parent === 0 ? 0 : 8, cells: 8, vertices: 512,
    })));
  equal('S1 shell tiers and attached vertices have exact counts',
    [s1.coreCells, s1.shellCells, s1.shellBreakdown, s1.coreAttached, s1.shellAttached],
    [8, 56, [24, 24, 8], 512, 3584]);
}

async function flowAndRegisterChecks() {
  const { flow, register, packed, unpacked, invalid, shifts } = await page.evaluate(({ rings, packed }) => {
    const api = window.__VIZ_API__;
    function rejects(callback) {
      try {
        callback();
        return false;
      } catch (error) {
        return error instanceof RangeError;
      }
    }
    return {
      flow: api.convectionCassiniAudit(),
      register: api.u64RegisterAudit(rings, 10, 8),
      packed: api.pack64(rings, 10).toString(16).toUpperCase(),
      unpacked: api.unpack64(BigInt(packed)),
      invalid: [
        rejects(() => api.pack64(rings.slice(1), 10)),
        rejects(() => api.pack64([4096, ...rings.slice(1)], 10)),
        rejects(() => api.pack64(rings, 16)),
        rejects(() => api.unpack64(-1n)),
        rejects(() => api.unpack64(1n << 64n)),
        rejects(() => api.u64RegisterAudit(rings, 10, 4096)),
      ],
      shifts: Array.from({ length: 16 }, (_, header) => {
        const nextHeaders = [];
        let mismatch = null;
        for (let evicted = 0; evicted < 4096; evicted++) {
          const current = api.u64RegisterAudit([0, 1, 1365, 2730, evicted], header, 8);
          const { next, bit3Invariant } = current;
          nextHeaders.push(next.header);
          if (mismatch === null && (!bit3Invariant || next.evicted !== evicted ||
              next.rings.join(',') !== '8,0,1,1365,2730' || next.mask !== (header ^ next.header))) {
            mismatch = evicted;
          }
        }
        return { nextHeaders, mismatch };
      }),
    };
  }, { rings: RINGS, packed: PACKED });
  equal('cut has 448 in and 448 out, with zero net flux under symmetric weights',
    [flow.sectors, flow.exampleFlux, flow.netFlux, flow.stationary, flow.symmetricWeights, flow.total],
    [{ coreCore: 64, inflow: 448, outflow: 448, shellShell: 3136 },
      { inflow: [448, 4096], outflow: [448, 4096] }, 0, [1, 64], true, 4096]);
  equal('Cassini multiplier maps (1, 21, 42) to (1, 1365, 2730) with sum 4096',
    [flow.tier2, flow.harmonic, flow.harmonicTotal, flow.cassini, flow.cassiniFactors, flow.cassiniDifference, flow.hub],
    [[1, 21, 42], [1, 1365, 2730], 4096, 65, [5, 13], 1, 2730]);
  equal('three-axis trace masks distinguish 2730, 8 and 2048',
    flow.masks, { '0xAAA': 7, '0x008': 1, '0x800': 4 });
  equal('u64 packing fixes lane order and preserves all 64 bits',
    [register.packed, register.decimal, register.bits, register.widths, register.roundTrip, '0x' + packed, unpacked],
    [PACKED, BigInt(PACKED).toString(), BigInt(PACKED).toString(2), [12, 12, 12, 12, 12, 4], true,
      PACKED, { rings: RINGS, header: 10 }]);
  equal('packing, unpacking and stepping reject fields outside their widths', invalid, Array(6).fill(true));
  equal('predecessor counts distinguish fixed compatible and unrestricted old headers',
    register.predecessorFibers, { fixedCompatible: 512, fixedIncompatible: 0, unrestricted: 4096 });
  equal('each of 65,536 shifts moves the five lanes and XORs only the three trace bits',
    shifts.map(({ nextHeaders, mismatch }, header) =>
      [mismatch, nextHeaders.findIndex((next, evicted) => next !== (header ^ traceMask(evicted)))]),
    Array.from({ length: 16 }, () => [null, -1]));
  equal('enumerating actual shifts gives 512 compatible and zero incompatible fixed predecessors',
    shifts.map(({ nextHeaders }, oldHeader) => Array.from({ length: 16 }, (_, nextHeader) =>
      nextHeaders.filter((header) => header === nextHeader).length)),
    shifts.map((_, oldHeader) => Array.from({ length: 16 }, (_, nextHeader) => (oldHeader ^ nextHeader) < 8 ? 512 : 0)));
}

async function spongeChecks() {
  const scales = await page.evaluate(() =>
    ['parent', 'current', 'child'].map((scale) => window.__VIZ_API__.spongeScaleAudit(scale)));
  const expectedShell = [];
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) {
    if (x < 2 || y < 2 || z < 2) expectedShell.push([x, y, z].join(','));
  }
  for (const [index, audit] of scales.entries()) {
    const label = ['parent', 'current', 'child'][index];
    equal(`Chair44 ${label} scale preserves the 1/8 + 7/8 rep-tiling and return counts`,
      [audit.scale, audit.depth, audit.ratio, audit.central, audit.outer, audit.counts, audit.chairCells,
        audit.uniqueCells, audit.exactPartition, audit.returnSizes, audit.fiberSize],
      [label, index - 1, [1, 7, 8], 1, 7, Array(8).fill(7), 56, 56, true, [4096, 8, 64, 4096], 512]);
    equal(`Chair44 ${label} parts cover the unmarked shell exactly once`,
      audit.parts.flat().map((cell) => cell.join(',')).sort(), expectedShell);
    const [central, ...outer] = audit.parts;
    equal(`Chair44 ${label} central and outer pieces each form a seven-cube chair`,
      [central, ...outer].map((part) => [0, 1, 2].map((axis) => new Set(part.map((cell) => cell[axis])).size)),
      Array.from({ length: 8 }, () => [2, 2, 2]));
  }
}

async function controls(lang) {
  const label = `${lang} standalone`;
  const stage = page.locator('#stage');
  const handle = page.locator('#stageHandle');
  const focused = () => page.evaluate(() => document.activeElement.id);
  await handle.press('Enter');
  equal(label + ' Enter expands via the focused handle', [(await state()).expanded, await focused()], [true, 'stageHandle']);
  await page.keyboard.press('Space');
  equal(label + ' Space on the focused handle collapses without starting playback',
    [(await state()).expanded, (await state()).playing, await focused()], [false, false, 'stageHandle']);

  const phase = page.locator('[data-phase="2"]');
  await phase.click();
  await settle(page);
  equal(label + ' phase selector sets the third phase', [(await state()).phase, await phase.getAttribute('aria-pressed')], [2, 'true']);
  await page.locator('#lam').press('ArrowRight');
  check(label + ' timeline scrubs within the selected phase', (await state()).lambda > 0 && (await state()).phase === 2);
  const exact = await readouts();
  await page.locator('[data-lens="model"]').click();
  equal(label + ' model lens changes the label and retains exact arithmetic',
    [(await state()).lens, await page.locator('#stageSub').textContent(), await readouts()],
    ['model', lang === 'zh' ? '四相衔尾闭合 · MODEL' : 'Four-phase Ouroboros closure · MODEL', exact]);
  await page.locator('[data-lens="exact"]').click();
  equal(label + ' exact lens restores the jet label',
    [(await state()).lens, await page.locator('#stageSub').textContent()], ['exact', '16³ = 4096 · a₂η² · η³ = 0']);

  await page.locator('#rew').click();
  await stage.focus();
  await page.keyboard.press('Space');
  check(label + ' playback advances', await until(page, () => {
    const current = window.__VIZ_API__.getState();
    return current.playing && current.lambda > 0;
  }));
  const initialStage = await stage.boundingBox();
  await handle.click();
  const expandedStage = await stage.boundingBox();
  const active = await state();
  equal(label + ' pointer-expands during playback and focuses the stage',
    [await handle.getAttribute('aria-expanded'), active.expanded, active.playing, await focused()],
    ['true', true, true, 'stage']);
  check(label + ' enlarged stage uses more screen area',
    expandedStage.width * expandedStage.height > initialStage.width * initialStage.height);
  const viewport = () => stage.evaluate((el) => [scrollX, scrollY, el.getBoundingClientRect().top]);
  const before = await viewport();
  await page.keyboard.press('Space');
  const paused = await state();
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  const held = await state();
  equal(label + ' Space pauses in the expanded stage without scrolling or advancing the frame',
    [held.expanded, await handle.getAttribute('aria-expanded'), await viewport(), paused.playing,
      held.playing, held.lambda, await page.locator('#play').getAttribute('aria-pressed')],
    [true, 'true', before, false, false, paused.lambda, 'false']);

  await page.keyboard.press('Escape');
  equal(label + ' closes the expanded stage with Escape',
    [await handle.getAttribute('aria-expanded'), (await state()).expanded], ['false', false]);

  await page.locator('#microDetails summary').click();
  await page.locator('#octant').selectOption('7');
  equal(label + ' octant selector updates all labeled microstates',
    [(await state()).parent, await page.locator('#microGrid span').count(), await page.locator('#microGrid .outer').count()],
    [7, 512, 169]);
  await page.locator(`[data-preset="${CARDS[1].id}"]`).click();
  const layer = page.locator('[data-layer="throat"]');
  await layer.click();
  equal(label + ' throat control hides and restores its layer',
    [(await state()).layers.throat, await layer.getAttribute('aria-pressed')], [false, 'false']);
  await layer.click();
  equal(label + ' restores the throat layer', (await state()).layers.throat, true);

  await page.locator(`[data-preset="${CARDS[3].id}"]`).click();
  async function editField(selector, value) {
    const input = page.locator(selector);
    await input.fill(String(value));
    await input.press('Tab');
    await settle(page);
  }
  const ringZero = '#registerFields input[aria-label="r₀"]';
  await editField(ringZero, 17);
  equal(label + ' number editor changes the first ring', (await state()).rings[0], 17);
  await page.locator(`[data-preset="${CARDS[2].id}"]`).click();
  await page.locator(`[data-preset="${CARDS[3].id}"]`).click();
  equal(label + ' retains the edited first ring across preset switches',
    [(await state()).rings[0], await page.locator(ringZero).inputValue()], [17, '17']);
  for (const [i, ring] of RINGS.entries()) {
    await editField(`#registerFields input[aria-label="r${'₀₁₂₃₄'[i]}"]`, ring);
  }
  check(label + ' displays the exact packed user input', (await readouts()).includes(PACKED));
  await page.getByRole('button', { name: 'h [0]', exact: true }).click();
  equal(label + ' header bit editor updates and focuses the header', [(await state()).header, (await state()).focus], [11, 5]);
  await editField('#incoming', 8);
  await page.locator('#stageStep').click();
  const shifted = await state();
  equal(label + ' stage step shifts the visible ring fields and XORs the header',
    [shifted.rings, shifted.header, await page.locator('#registerStep').textContent()],
    [[8, 0, 1, 1365, 2730], 12, 'h: 11 ⊕ 7 = 12 · r₄ = 0xFFF']);

  await page.locator(`[data-preset="${CARDS[4].id}"]`).click();
  for (const [scale, depth] of [['parent', -1], ['child', 1], ['current', 0]]) {
    const chip = page.locator(`[data-scale="${scale}"]`);
    await chip.click();
    equal(label + ' sets scale ' + scale,
      [(await state()).scale, (await state()).depth, await chip.getAttribute('aria-pressed')], [scale, depth, 'true']);
  }
  if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
}

async function figureChecks(lang, card) {
  const label = `${lang} embed ${card.id}`;
  await T.goto(BOOK, ID, `?lang=${lang}&embed=1&preset=${card.id}`);
  await settle(page);
  const current = await state();
  equal(label + ' selects the linked stopped frame',
    [current.lang, current.preset, current.phase, current.lambda, current.playing, await page.locator('html').getAttribute('data-embed') !== null],
    [lang, card.id, 0, 0, false, true]);
  const note = page.locator('.tour-note');
  check(label + ' shows a tour caption', await note.isVisible() && (await note.innerText()).trim().length > 0);
  const text = await readouts();
  check(label + ' keeps the exact numerical readout', card.readout.test(text), text);
  if (card === CARDS[0]) {
    check(label + ' displays the ζ³ trace in the orbit table', /^8 → C → F → A +\| +7 → 1$/mu.test(text), text);
  }
  if (card === CARDS[1]) {
    const rows = OCTANTS.map((i) => `${i.toString(2).padStart(3, '0')}₂ · ${i === 0 ? '8 / 0' : '0 / 8'} / 512`);
    check(label + ' displays every S1 octant count', text.includes(rows.join('\n')), text);
  }
  if (card === CARDS[2]) {
    check(label + ' displays both anchor trace masks',
      text.includes('H₁₂→₃(0x008) = 1') && text.includes('H₁₂→₃(0xAAA) = 7'), text);
  }
  if (card === CARDS[3]) {
    const packed = page.locator('#stageSub');
    equal(label + ' shows the chapter packed word on the stage',
      [await packed.isVisible(), await packed.textContent()], [true, PACKED]);
  }
  if (card === CARDS[4]) equal(label + ' displays the Chair44 ratio',
    await page.locator('#stageSub').textContent(), '1/8 + 7/8 · Chair44');
  equal(label + ' fits the book frame', [await overflowX(page),
    await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)], [0, 0]);
  const share = await viewportShare(page, '#stage');
  check(label + ' gives the stage at least 60% of the frame', share >= 0.6, String(share));
  const pixels = await solidPixels(page);
  check(label + ' renders a lit solid', pixels && pixels.share > 0.01 && pixels.spread >= 0.04, JSON.stringify(pixels));
  if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
}

try {
  await T.goto(BOOK, ID, '?lang=en');
  await settle(page);
  await traceAndQuotientChecks();
  await flowAndRegisterChecks();
  await spongeChecks();
  if (T.results.every(({ ok }) => ok)) {
    for (const lang of ['zh', 'en']) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await T.goto(BOOK, ID, `?lang=${lang}`);
      await settle(page);
      const current = await state();
      equal(`${lang} standalone opens the first experiment`, [current.lang, current.preset, current.expanded],
        [lang, CARDS[0].id, false]);
      await controls(lang);

      await page.setViewportSize({ width: 334, height: 500 });
      for (const card of CARDS) await figureChecks(lang, card);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await stageFirstChecks(T, BOOK, ID, { solid: true });
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console errors, page errors or failed requests', T.errors, []);
  equal('no external requests', [...external], []);
  await T.finish();
}
