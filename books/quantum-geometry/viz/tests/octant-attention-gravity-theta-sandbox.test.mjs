import { isDeepStrictEqual as same } from 'node:util';
import { openStill, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'octant-attention-gravity-theta-sandbox';
const CARDS = [
  ['octant-short-vs-long-berry-path-spectrum', 'berry', 2, 'roPath', '[1:1:1] · 1/3 · Ω = π/6 · −π/12'],
  ['attention-choice-as-gravitational-clock-well', 'well', 4, 'roWell', '4/5 · 1/5 · 1 · 10/10 · 1/4'],
  ['hierarchical-attention-orthogonal-escape', 'escape', 2, 'roEscape', '1/2 · 7/10 > 3/5 · [1:1:1] · 1/3'],
  ['root-attention-no-exterior-theta-funnel', 'funnel', 10, 'roFunnel', 'n = 10 · ≈ 0.731404'],
  ['psi-self-application-lawvere-fixed-point-lock', 'lock', 4, 'roLock', 'g(a₀, a₀) = 1/2']
];
const OMEGA = 'D5/S3/Quantum/AURICOmega/';
const LEAN = [
  OMEGA + 'OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter',
  OMEGA + 'OmegaJetCalculus.kappa_jet_one',
  OMEGA + 'OmegaMatrixAndFractran.fractran_step_iff',
  OMEGA + 'OmegaMatrixAndFractran.fractran_deterministic',
  OMEGA + 'OmegaMatrixAndFractran.fractran_stable',
  OMEGA + 'OmegaSimplicialExactness.sum_d0',
  OMEGA + 'OmegaSimplicialExactness.sum_d0_loop',
  OMEGA + 'OmegaBargmannHaarHecke.detGram3_nonneg',
  OMEGA + 'OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero',
  OMEGA + 'OmegaCircleClosure.kappa_add_spread_eq_one',
  OMEGA + 'OmegaBargmannHaarHecke.quaternion_fractran_order_separation',
  'D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula',
  'D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.explicit_qubit_orientation',
  'D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy',
  'D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_factor',
  'D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed',
  'D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package',
  'D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto'
];

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID, { solid: true, settle: 0 });

const calmEnglish = { locale: 'en-US', reducedMotion: 'reduce' };
const lab = await T.open(BOOK, ID, '?lang=en', calmEnglish);
await settle(lab);

const evidence = await lab.evaluate(() => ({
  lean: Array.from(document.querySelectorAll('#basis .lean:not(.argued, .model, .num, .open)'), (box) => ({
    gids: Array.from(box.querySelectorAll('[data-lean-gid]'), (link) => link.dataset.leanGid),
    axiomFree: box.querySelectorAll('.af').length
  })),
  open: document.querySelectorAll('#basis .open').length
}));
const expectedLean = LEAN.map((gid, i) => ({ gids: [gid], axiomFree: Number(i < 7) }));
check('the basis has exactly 18 ordered Lean boxes with axiom-free badges on the first seven',
  same(evidence.lean, expectedLean), JSON.stringify(evidence.lean));
check('the basis has exactly three open problem boxes', evidence.open === 3, String(evidence.open));

const apexes = [[1, 1, 0], [2, 2, 1], [1, 1, 1], [1, 1, 2], [0, 0, 1]];
const spectrum = await lab.evaluate((vectors) => {
  const { detGram3, stations } = window.__ATTN_THETA_TEST__;
  return {
    determinants: vectors.map((apex) => detGram3([1, 0, 0], apex, [0, 1, 0])),
    stations: stations().map(({ label, detGram3 }) => [label, detGram3])
  };
}, apexes);
const gram = ['0', '1/9', '1/3', '2/3', '1'];
check('detGram3 gives the exact five rational stations in order',
  same(spectrum.determinants, gram)
  && same(spectrum.stations, apexes.map((apex, i) => [`[${apex.join(':')}]`, gram[i]])),
  JSON.stringify(spectrum));

const traces = await lab.evaluate(() => {
  const { tripleBargmann } = window.__ATTN_THETA_TEST__;
  return [1, -1].map((sign) => tripleBargmann([0, 0, 1], [1, 0, 0], [0, sign, 0]));
});
check('the oriented triple Bargmann traces are exactly (1 + i)/4 and (1 - i)/4',
  same(traces, [{ re: '1/4', im: '1/4' }, { re: '1/4', im: '-1/4' }]), JSON.stringify(traces));

const kappas = ['0', '1/5', '1/3', '1/2', '4/5'];
const well = await lab.evaluate((levels) => {
  const { g00, budget } = window.__ATTN_THETA_TEST__;
  return levels.map((kappa) => [g00(kappa), budget(kappa)]);
}, kappas);
check('each clock well has exact g00 = 1 - kappa_attn and budget 1',
  same(well, ['1', '4/5', '2/3', '1/2', '1/5'].map((g00) => [g00, '1'])), JSON.stringify(well));

const escape = await lab.evaluate(() => {
  const { canEscapeSpatialGravity } = window.__ATTN_THETA_TEST__.AttentionHierarchy;
  return ['0', '1/4', '1/2', '3/4'].map((borrow) => canEscapeSpatialGravity('1/5', borrow, '3/5'));
});
check('hierarchical attention escapes at b3 = 1/2 and 3/4, and stays bound at 0 and 1/4',
  same(escape, [false, false, true, true]), JSON.stringify(escape));

const starts = [0, 1.2, Math.PI / 2, Math.atan(1 / Math.SQRT2)];
const dottie = await lab.evaluate((starts) => {
  const probe = window.__ATTN_THETA_TEST__;
  return {
    thetaStar: probe.thetaStar,
    orbits: starts.map((start) => Array.from({ length: 11 }, (_, n) => probe.cosIterate(start, n))),
    bounds: Array.from({ length: 9 }, (_, n) => probe.errorBound(n + 2)),
    canAlterRootTimeGravity: probe.canAlterRootTimeGravity(0, '1/2')
  };
}, starts);
const thetaStar = 0.7390851332151607;
const tolerance = 1e-12;
check('Dottie theta* is the cosine fixed point',
  Math.abs(dottie.thetaStar - thetaStar) <= tolerance, String(dottie.thetaStar));
const bounds = dottie.bounds.map((_, n) => Math.sin(1) ** n * (1 - thetaStar));
check('the Dottie error bounds are (sin 1)^n * (1 - theta*) after the first two steps',
  dottie.bounds.every((bound, n) => Math.abs(bound - bounds[n]) <= tolerance), JSON.stringify(dottie.bounds));
for (const [i, orbit] of dottie.orbits.entries()) {
  check(`cosIterate from ${starts[i]} follows cosine and stays within the contraction bound`,
    orbit[0] === starts[i]
    && orbit.slice(1).every((theta, n) => Math.abs(theta - Math.cos(orbit[n])) <= tolerance)
    && orbit.slice(2).every((theta, n) => Math.abs(theta - thetaStar) <= bounds[n] + tolerance),
    JSON.stringify(orbit));
}
check('zero exterior budget cannot alter root time gravity', dottie.canAlterRootTimeGravity === false);

const diagonal = await lab.evaluate(() => {
  const { catalog, root, isEscaped, landingRow, twisted, fixedCell } = window.__ATTN_THETA_TEST__.diagonal;
  return {
    catalog: { escaped: isEscaped(catalog), landing: landingRow(catalog), cell: fixedCell(catalog) },
    root: { escaped: isEscaped(root), landing: landingRow(root), cell: fixedCell(root) },
    twistedRoot: twisted(root),
    rowA0: root[3]
  };
});
check('the twisted diagonal escapes the finite catalog',
  same(diagonal.catalog, { escaped: true, landing: -1, cell: null }), JSON.stringify(diagonal.catalog));
check('the root table lands on row a₀ and fixes its diagonal cell at 1/2',
  same(diagonal.root, { escaped: false, landing: 3, cell: { row: 3, value: '1/2', fixed: true } })
  && same(diagonal.twistedRoot, diagonal.rowA0), JSON.stringify(diagonal));

const lensView = (page) => page.evaluate(() => {
  const { preset, scene, at, playing, lens, hud } = window.__ATTN_THETA_TEST__.state();
  return {
    lens,
    title: hud.big,
    pressed: ['lens', 'lensMirror'].map((id) => document.getElementById(id).getAttribute('aria-pressed')),
    reading: { preset, scene, at, playing, outputs: Array.from(document.querySelectorAll('#readouts output'), (output) => output.textContent) }
  };
});

async function checkLens(page, control, layout) {
  const before = await lensView(page);
  await page.locator(control).click();
  await settle(page);
  const changed = await lensView(page);
  check(`${layout} switches from the Berry path spectrum to the clock tax with the same state and readings`,
    before.lens === 'omega' && same(before.pressed, ['false', 'false']) && before.title.includes('BERRY PATH SPECTRUM')
    && changed.lens === 'gr-attention' && same(changed.pressed, ['true', 'true']) && changed.title.includes('CLOCK TAX')
    && same(changed.reading, before.reading), JSON.stringify({ before, changed }));
  await page.locator(control).click();
  await settle(page);
  const restored = await lensView(page);
  check(`${layout} restores the OmegaMath lens`, same(restored, before), JSON.stringify(restored));
}

await checkLens(lab, '#lens', 'desktop lens');
for (const lang of ['zh', 'en']) {
  const { clocks, berry } = await lab.evaluate(({ lang, wellCard, berryCard }) => {
    TRV.setLang(lang);
    const probe = window.__ATTN_THETA_TEST__;
    const text = (id) => document.getElementById(id).textContent;
    probe.setPreset(wellCard);
    const clocks = [4, 3].map((station) => {
      probe.setStation(station);
      return { caption: text('presetNote'), legend: text('legend'), title: text('plotTitle'), metric: text('plotMeta') };
    });
    probe.setPreset(berryCard);
    probe.setStation(4);
    const berry = { hud: text('hudSub'), caption: probe.noteAt(4).fig[lang] };
    return { clocks, berry };
  }, { lang, wellCard: CARDS[1][0], berryCard: CARDS[0][0] });

  const dialLabel = lang === 'zh' ? '井底预算盘' : 'Well budget dial';
  const legendLabel = lang === 'zh' ? '模型预算盘' : 'model budget dials';
  const metricLabel = lang === 'zh' ? '静态度规下' : 'under the static metric';
  check(`${lang} well caption and stage legend name the budget dials and the chart reads static proper time`,
    clocks.every(({ caption, legend, title, metric }, i) =>
      caption.includes(dialLabel) && caption.includes('3/4') && caption.includes(['3/20', '3/8'][i])
      && legend.includes(legendLabel) && title.includes(metricLabel)
      && metric.includes(['0.447214', '0.707107'][i]) && metric.includes(['0.335410', '0.530330'][i])),
    JSON.stringify(clocks));
  check(`${lang} pole HUD and figure caption give both phases of the oriented loop`,
    Object.values(berry).every((reading) => /e₁ → e₂ → e₃ → e₁.*−π\/4.*\+π\/4/u.test(reading)),
    JSON.stringify(berry));
}
const liveEscape = await lab.evaluate(() => {
  const probe = window.__ATTN_THETA_TEST__;
  const atChip = Array.from(document.querySelectorAll('#borrowChips [data-borrow]'), (chip) => {
    chip.click();
    const { escape } = probe.state();
    return [escape.exact?.b3, escape.canEscape];
  });
  // 1.6 is in [1, 2), where adjacent doubles are one Number.EPSILON apart.
  const rail = [1.6 - Number.EPSILON, 1.6, 1.6 + Number.EPSILON, 1.600000002];
  const betweenChips = rail.map((t) => {
    const { at, escape } = probe.setRail(t);
    return { t: at.escape, moving: escape.moving, canEscape: escape.canEscape };
  });
  return { atChip, rail, betweenChips };
});
check('the borrow chips produce their exact shares and escape outcomes',
  same(liveEscape.atChip, [['0', false], ['1/4', false], ['1/2', true], ['3/4', true]]),
  JSON.stringify(liveEscape.atChip));
check('the live rail escapes immediately above 2/5 and stays bound at equality',
  liveEscape.betweenChips.every(({ t, moving }, i) => t === liveEscape.rail[i] && moving)
  && same(liveEscape.betweenChips.map(({ canEscape }) => canEscape), [false, false, true, true]),
  JSON.stringify(liveEscape.betweenChips));

await lab.context().close();

for (const [layout, query, viewport] of [
  ['embed lens', '?embed=1&lang=en', { width: 740, height: 620 }],
  ['phone lens', '?lang=en', { width: 390, height: 844 }]
]) {
  const page = await T.open(BOOK, ID, query, { ...calmEnglish, viewport });
  await settle(page);
  await checkLens(page, '#lensMirror', layout);
  await page.context().close();
}

for (const [preset, scene, station, output, expected] of CARDS) {
  for (const lang of ['zh', 'en']) {
    const errorStart = T.errors.length;
    const page = await openStill(T, BOOK, ID, preset, lang);
    const shot = await page.evaluate(() => window.__ATTN_THETA_TEST__.state());
    const reading = await page.locator(`#${output}`).textContent();
    await page.context().close();
    const errors = T.errors.slice(errorStart);
    check(`still ${lang} / ${scene} parks at station ${station} with its reading and zero errors`,
      shot.lang === lang && shot.preset === preset && shot.scene === scene
      && shot.t === station && shot.at[scene] === station && shot[scene].k === station
      && !shot.playing && !shot.blending && !shot[scene].moving
      && reading.includes(expected) && errors.length === 0,
      JSON.stringify({ preset: shot.preset, lang: shot.lang, t: shot.t, reading, errors }));
  }
}

check('zero console, page or request errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
