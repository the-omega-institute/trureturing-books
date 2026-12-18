import { isDeepStrictEqual } from 'node:util';
import { readLock } from '../../../../tools/node/viz-common.mjs';
import {
  cjkLeftovers, overflowX, session, settle, solidPixels, stageFirstChecks,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'hitchhikers-guide-klein64-dont-panic-sandbox';
const { commit: PIN } = readLock();
const CARDS = [
  {
    id: 'orphan-remainder-42-preimages-and-meaning-collapse',
    scene: 'orphan',
    endpoint: /21.*21.*42/u,
    scope: {
      '#hudBig': [/42 ≤ 127.*21 \+ 21 = 42/u],
      '#hudSub': [/\(0, 0, 0\)/u],
      '#roOrphan': [/Klein64: 21.*21 \+ 21 = 42.*q ≥ 2.*128/u, /C\(6, 3\) = 20 \(10\)/u, /\(−1, −1, 1\)/u],
      '#presetNote': [/MODEL/u, /\(−1, −1, 1\).*(?:坍缩为 0|collapse to 0)/u],
    },
  },
  {
    id: 'base13-six-times-nine-54-anti-cancellation-clock',
    scene: 'base13',
    endpoint: /b = 13.*54 = 6 × 9.*\[1; 3, 2\]/u,
    scope: {
      '#hudBig': [/42₁₃ = 4 × 13 \+ 2 = 54 = 6 × 9/u],
      '#hudSub': [/54 = 1 × 42 \+ 12.*42 = 3 × 12 \+ 6.*12 = 2 × 6 \+ 0.*\[1; 3, 2\]/u],
      '#roBase13': [/4b \+ 2 = 54 ⟹ b ∈ \{13\}/u],
      '#presetNote': [/MODEL/u, /(?:三拍|three beats).*\[1; 3, 2\].*42 ÷ 42.*(?:一拍就余 0|remainder is 0 after one beat)/u],
    },
  },
  {
    id: 'dont-panic-f64-farfield-damping-and-foveal-recenter',
    scene: 'dontpanic',
    endpoint: /250000\/1250002250001 < 1\/8/u,
    scope: {
      '#hudBig': [/d𝔽² = 250000\/1250002250001 < 1\/8/u],
      '#hudSub': [
        /(?:两点都需 \|u\|²|needs \|u\|², \|v\|²) > 7/u,
        /8\|u − v\|² < \(1 \+ \|u\|²\)\(1 \+ \|v\|²\)/u,
        /d𝔽²\(0, u\) = 1000000\/1000001/u,
      ],
      '#roDont': [/250000.*d𝔽² = 250000\/1250002250001.*(?:两法一致|both ways agree)/u],
      '#presetNote': [
        /MODEL/u, /(?:两个远点|two far points).*1000, 0, 0.*1000, 500, 0/u,
        /(?:四分之一弦长平方，度量是 d𝔽|quarter squared chord on the chart and the metric is d𝔽)/u,
        /d𝔽²\(e₁, −e₁\) = 1/u,
      ],
    },
  },
  {
    id: 'improbability-56-bridges-and-bistromathics-voucher',
    scene: 'improb',
    endpoint: /η = 0.*56.*42.*\+1\/8/u,
    scope: {
      '#hudBig': [/1 − 7η\/8 = 1\.000/u],
      '#hudSub': [/Π₁ … Π₆: 32, 16, 8, 4, 2, 1 · 6 (?:步对|vs) 43/u],
      '#roImprob': [/Π₆ = P₄₂: 6 (?:步对|vs) 43.*txDemo: S′ₖ = 1\/8, \+11\/40, 7\/8, \+1\/8/u],
      '#presetNote': [
        /MODEL/u, /0 ≤ η ≤ 1/u, /1 − 7η\/8.*η = 1.*1\/8.*η = 0.*η = 1\/2.*9\/16/u,
        /(?:给定目标位|given target bits) 42 = 101010₂.*Π₆ = P₄₂.*43/u,
        /txDemo = \(7\/8, 3\/4, 1\/8\).*(?:净熵增|net entropy gain) \+1\/8/u,
      ],
    },
  },
  {
    id: 'towel-double-cover-babel-pinch-and-marvin-osculation',
    scene: 'triad',
    endpoint: /720°.*\+1.*1\/8 \+ 7\/8 = 1/u,
    scope: {
      '#hudBig': [/\+1 → −1 → \+1 · 1\/8 \+ 7\/8 = 1 · ℰ → 0/u],
      '#hudSub': [/R₁ = 1\.000 · ℰ\(1\.00, 0\) = 0\.000.*−28\/65/u],
      '#roKeySub': [/-28\/65 → 0/u],
      '#presetNote': [
        /MODEL/u, /z ↦ z².*720°.*360°.*−1.*720°.*\+1/u,
        /(?:投影类比，不消除未耦合的外部经典危险|projection analogy that does not remove uncoupled external classical hazards)/u,
        /(?:计算基秩一投影|rank-one computational projections).*1\/8 \+ 7\/8 = 1/u,
        /ℰ\(1, 0\) = −28\/65.*(?:R₁ = R₂ = 1 时 ℰ ≡ 0|ℰ ≡ 0 at R₁ = R₂ = 1)/u,
      ],
    },
  },
];

// Module and declaration line from the frozen §38.26 anchors, in basis order.
const LEAN = [
  ['D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses', 'orthogonal_triad_excess_quarter', 44],
  ['D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur', 'sqrt_two_bell', 52],
  ['D5/S3/Quantum/AURICOmega/OmegaJetCalculus', 'kappa_jet_one', 45],
  ['D5/S3/Quantum/AURICOmega/OmegaJetCalculus', 'var_cube', 19],
  ['D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran', 'hurwitz_core_unit', 35],
  ['D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness', 'd2_d1', 37],
  ['D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran', 'fractran_deterministic', 58],
  ['D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran', 'fractran_stable', 68],
  ['D5/S0/Computability/PhysicalDivider/Positive', 'divMachine_positive_correct', 35],
  ['D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient', 'long_division_invariant', 39],
  ['D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure', 'lookup_copy_zero_loss_and_nonanticipating_failure', 73],
  ['D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke', 'quaternion_fractran_order_separation', 84],
  ['D5/S1/Scale/Fibonacci', 'fib_cassini_from_golden_norm', 37],
  ['D5/S3/DivergenceSupport/LandauerIdentity', 'landauer_identity_from_balances', 23],
  ['D5/S3/Observer/Conditioning/RankOneBornPairingWeight', 'rank_one_born_pairing_weight', 36],
  ['D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection', 'unread_state_orthogonal_projection', 148],
  ['D5/S3/QuantumChannels/PinchingProjection', 'pinching_discarded_coherence_mass', 104],
  ['D5/S3/Quantum/Measurement/Dephasing/FlatBasisDephasingDiscrimination', 'walsh_eight_optimal_success', 340],
  ['D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift', 'circle_double_cover_history_lift', 36],
  ['D5/S3/Quantum/AURICOmega/OmegaCircleClosure', 'cayley_antipodal_closure', 34],
  ['D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D', 'isotropic_schwarzschild_throat_and_inversion_isometry', 464],
  ['D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization', 'target_factors_iff_continuous_partition', 73],
];

const CHOICES = {
  orphan: { omode: ['qxa', 'axq', 'axa', 'erase'], oframe: ['f64', 'splits20', 'f128'] },
  base13: { bpair: ['42-42', '42-7', '54-42'], bradix: ['b10', 'cassini', 'b13'] },
  dontpanic: { dtarget: ['k8', 'teacup', 'antipode', 'far1000'], dmode: ['recenter', 'fold'] },
  improb: { ieta: ['e1', 'ehalf', 'e0', 'rail'], iview: ['prefix6', 'voucher', 'both'] },
  triad: { tfocus: ['towel', 'babel', 'marvin', 'all3'], tradius: ['r18', 'r1', 'morph'] },
};

const T = await session();
const { check } = T;
const equal = (label, actual, expected) => check(label, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const fields = (obj, keys) => keys.map((key) => obj[key]);
const state = (page) => page.evaluate(() => window.__DONT_PANIC_LAB__.state);
const options = (lang, viewport) => ({ locale: lang === 'zh' ? 'zh-CN' : 'en-US', viewport });

async function arithmeticChecks(page) {
  const audits = await page.evaluate(() => {
    const lab = window.__DONT_PANIC_LAB__;
    const triad = [0, 0.5, 1].map((lambda) => {
      lab.setState({ scene: 'triad', lambda });
      return lab.triadAudit('all3', 'morph');
    });
    return {
      single: lab.orphanAudit('erase', 'f64'),
      double: lab.orphanAudit('erase', 'f128'),
      base13: lab.base13Audit('54-42', 'b13'),
      balanced: lab.base13Audit('42-42', 'b13'),
      far: lab.dontPanicAudit('far1000', 'fold'),
      recenter: lab.dontPanicAudit('k8', 'recenter'),
      improb: lab.improbAudit('e0'),
      triad,
    };
  });

  // If the remainder is 42, the smallest divisor is 43. The first
  // possible q=2 dividend is 128, above the two-frame upper limit of 127.
  const divisors = Array.from({ length: 63 - 42 }, (_, i) => 43 + i);
  const zeroQuotient = divisors.map((d) => [42, d, 0]);
  const unitQuotient = divisors.map((d) => [42 + d, d, 1]);
  equal('orphan single frame measures the 21 exact preimages', audits.single.preimages, zeroQuotient);
  equal('orphan two frames measure the 21 + 21 exact preimages', audits.double.preimages, [...zeroQuotient, ...unitQuotient]);
  equal('orphan counts and bounds both frames', fields(audits.double, ['q0', 'q1', 'count', 'q1Range', 'q2Min']),
    [21, 21, 42, [85, 105], 128]);
  equal('orphan partitions the six bits into ordered and unordered triples',
    fields(audits.double, ['splits', 'unorderedSplits', 'allMeet42', 'allEight']), [6 * 5 * 4 / (3 * 2), 10, true, true]);
  equal('orphan erasure collapses the signed cross product',
    fields(audits.double, ['crossStart', 'crossEnd', 'axq', 'axa', 'normSq']),
    [[-1, -1, 1], [0, 0, 0], [1, 1, -1], [0, 0, 0], 3]);

  equal('base 13 is the unique radix of the digit pair for 6 × 9', fields(audits.base13, ['solutions54', 'sixTimesNine', 'thirteenIndex']),
    [[(6 * 9 - 2) / 4], 54, 6]);
  equal('base 13 has a three-beat Euclidean chain with quotients 1, 3, 2',
    fields(audits.base13, ['steps', 'quotients', 'beats', 'gcd', 'cf']),
    [[[54, 42, 1, 12], [42, 12, 3, 6], [12, 6, 2, 0]], [1, 3, 2], 3, 6, '9/7']);
  equal('base 13 contrasts the balanced division that stops in one beat',
    fields(audits.balanced, ['steps', 'beats', 'gcd']), [[[42, 42, 1, 0]], 1, 42]);

  const normalizer = (1n + 1000n ** 2n) * (1n + 1000n ** 2n + 500n ** 2n);
  const separation = 500n ** 2n;
  equal('Cayley far pair has the exact normalized quarter squared chord',
    fields(audits.far, ['flat', 'numerator', 'denominator', 'pairD2', 'chordAgrees']),
    [String(separation), String(separation), String(normalizer), String(separation) + '/' + String(normalizer), true]);
  equal('Cayley far pair lies in both throat caps with the strict pairwise bound',
    fields(audits.far, ['bothBeyondSeven', 'belowEighth', 'fromOrigin', 'toThroat']),
    [true, 8n * separation < normalizer, '1000000/1000001', ['1/1000001', '1/1250001']]);
  equal('Cayley distinguishes the teacup step and antipodes', fields(audits.far, ['teacup', 'antipode']), ['1/2', '1']);
  equal('Cayley recentering preserves the complementary budget and a real product',
    [audits.recenter.k8, audits.recenter.uvIrUnity, audits.recenter.pbarP],
    [{ toOrigin: '64/65', toThroat: '1/65', phi: ['-63/65', '16/65', '0', '0'] }, true, ['65', '0', '0', '0']]);

  for (const [key, expected] of Object.entries({
    e1: ['1', '1/8', '1/8', '7/8'],
    ehalf: ['1/2', '9/16', '11/32', '21/32'],
    e0: ['0', '1', '1', '0'],
  })) {
    equal('Walsh exact row ' + key, fields(audits.improb.rows[key], ['eta', 'success', 'purity', 'entropy']), expected);
  }
  equal('Walsh prefix halves to 42 using six known target bits versus 43 scan steps',
    fields(audits.improb, ['windows', 'ranks', 'targetBits', 'prefixSteps', 'sequentialSteps', 'bridges']),
    [[[0, 63], [32, 63], [32, 47], [40, 47], [40, 43], [42, 43], [42, 42]], [32, 16, 8, 4, 2, 1], '101010', 6, 43, 56]);
  equal('txDemo tallies child remainder, margin, parent debit, face and net exactly',
    fields(audits.improb.voucher, ['Sk', 'v', 'tau', 'SkPrime', 'margin', 'parent', 'face', 'net']),
    ['7/8', '3/4', '1/8', '1/8', '11/40', '7/8', '0', '1/8']);

  const [start, midpoint, end] = audits.triad;
  equal('towel lifts 0°, 360° and 720° to +1, −1 and +1', [start.liftNow, midpoint.liftNow, end.liftNow], [1, -1, 1]);
  equal('towel detects zero orthogonal overlap and unit aligned overlap',
    fields(start.towel, ['orthogonalOverlap', 'alignedOverlap', 'liftSquares']), [0, 1, true]);
  equal('Babel pinching keeps eight squared entries and discards fifty-six',
    fields(start.babel, ['kept', 'discarded', 'total', 'bridges']), ['1/8', '7/8', '1', 8 * 7]);
  equal('Marvin contrasts -28/65 at radius 1/8 with exact equal-radius zero',
    [start.marvin.eps18, start.marvin.supAbs, end.marvin.equalRadiiZero, end.epsNow], ['-28/65', '7/16', true, 0]);
}

async function evidenceChecks(page, lang) {
  const boxes = await page.locator('#basis .lean:has(a[data-lean-gid])').evaluateAll((items) => items.map((box) => {
    const link = box.querySelector('a[data-lean-gid]');
    const badge = box.querySelector('.ok');
    const sample = box.appendChild(document.createElement('span'));
    const [blue, green] = ['--tr-axiom-free', '--ok'].map((token) => {
      sample.style.color = 'var(' + token + ')';
      return getComputedStyle(sample).color;
    });
    sample.remove();
    const axiomFree = !!badge.querySelector('.af');
    const correctColor = blue !== green && getComputedStyle(badge).color === (axiomFree ? blue : green);
    return { gid: link.dataset.leanGid, href: link.href, axiomFree, correctColor };
  }));
  equal(lang + ' basis cites exactly 22 GIDs in frozen order', boxes.map(({ gid }) => gid),
    LEAN.map(([module, name]) => module + '.' + name));
  for (const [i, [module, name, line]] of LEAN.entries()) {
    equal(lang + ' exact frozen href for ' + name, boxes[i]?.href,
      'https://github.com/the-omega-institute/trureturing/blob/' + PIN + '/' + module + '.lean#L' + line);
  }
  equal(lang + ' basis has eight blue .af badges and fourteen green badges',
    boxes.map(({ axiomFree, correctColor }) => [axiomFree, correctColor]),
    [...Array(8).fill([true, true]), ...Array(14).fill([false, true])]);
  equal(lang + ' basis contains the four scoped evidence labels',
    await page.locator('#basis .lean:is(.num,.argued,.model,.open) .ok').allTextContents(),
    ['NUM', 'ARGUED', 'MODEL', 'OPEN']);
}

async function disclosureChecks(page, lang, selector, exact, approximate) {
  const disclosure = page.locator(selector);
  const text = await disclosure.innerText();
  const label = lang + ' ' + selector;
  check(label + ' identifies exact integer and BigInt benchmarks as NUM', exact.test(text), text);
  check(label + ' identifies approximate IEEE-754 transitions as MODEL', approximate.test(text), text);
  check(label + ' makes no blanket exactness claim',
    !text.includes('Every number is computed exactly on the page') && !text.includes('每个数由页面精确算出'), text);
}

async function drawerChecks(page, lang) {
  const opener = page.locator('#infoBtn');
  const dialog = page.locator('#drawer [role="dialog"]');
  const focus = () => page.evaluate(() => {
    const app = document.querySelector('#app');
    return [document.activeElement.id, app.inert, app.getAttribute('aria-hidden')];
  });
  await opener.focus();
  await page.keyboard.press('Enter');
  check(lang + ' Enter opens the modal theory drawer',
    await dialog.isVisible() && await dialog.getAttribute('aria-modal') === 'true');
  await disclosureChecks(page, lang, '#drawer .lede:not(.refs):visible',
    lang === 'zh' ? /整数与 BigInt 精确分数当场算出（NUM）.*有理基准/u
      : /computed exactly.*integers and BigInt fractions \(NUM\).*rational benchmark/u,
    lang === 'zh' ? /连续过渡读数.*用 IEEE-754 浮点算并四舍五入显示（MODEL）/u
      : /slider transitions.*use IEEE-754 floating-point arithmetic and are shown rounded \(MODEL\)/u);
  equal(lang + ' the drawer focuses Close and makes the background inert', await focus(), ['drawerClose', true, 'true']);
  await page.keyboard.press('Shift+Tab');
  check(lang + ' Shift+Tab wraps to the last control',
    await dialog.locator('a[href]:visible, button:visible').last().evaluate((el) => el === document.activeElement));
  await page.keyboard.press('Tab');
  equal(lang + ' Tab wraps to Close', await focus(), ['drawerClose', true, 'true']);
  if (lang === 'en') equal('English modal has no visible Chinese', await cjkLeftovers(page), []);
  await page.keyboard.press('Escape');
  check(lang + ' Escape hides the theory drawer', await dialog.isHidden());
  equal(lang + ' Escape restores focus and interaction', await focus(), ['infoBtn', false, null]);
  await opener.click();
  await page.locator('#drawerClose').click();
  check(lang + ' Close hides the theory drawer', await dialog.isHidden());
}

async function chipChecks(page, lang, scene) {
  for (const [group, values] of Object.entries(CHOICES[scene])) {
    for (const value of values) {
      const chip = page.locator('#choiceChips [data-' + group + '="' + value + '"]');
      await chip.click();
      equal(lang + ' ' + scene + ' applies ' + group + ' ' + value,
        [(await state(page))[group], await chip.getAttribute('aria-pressed')], [value, 'true']);
    }
  }
}

async function orphanMidpointChecks(page, lang, lens) {
  // The probe leaves the selected card while preserving its scene and choices.
  await page.evaluate(() => window.__DONT_PANIC_LAB__.setState({ lambda: 0.5 }));
  await settle(page);
  const hud = page.locator('#hudSub');
  const labels = page.locator('#stage .tags .tag:visible');
  const vector = '(−0.5, −0.5, 0.5)';
  const algHud = await hud.innerText();
  const algLabels = (await labels.allInnerTexts()).join('\n');
  check(lang + ' orphan alg midpoint HUD shows the signed vector', algHud.includes(vector), algHud);
  check(lang + ' orphan alg midpoint stage labels show the signed vector', algLabels.includes(vector), algLabels);
  check(lang + ' orphan alg midpoint HUD and stage labels have no NaN',
    !algHud.includes('NaN') && !algLabels.includes('NaN'), JSON.stringify({ algHud, algLabels }));

  await lens.click();
  await settle(page);
  equal(lang + ' orphan midpoint switches to phys without moving the clock',
    fields(await state(page), ['lens', 'lambda']), ['phys', 0.5]);
  const physHud = await hud.innerText();
  const physLabels = (await labels.allInnerTexts()).join('\n');
  check(lang + ' orphan phys midpoint stage labels show the signed vector', physLabels.includes(vector), physLabels);
  check(lang + ' orphan phys midpoint HUD and stage labels have no NaN',
    !physHud.includes('NaN') && !physLabels.includes('NaN'), JSON.stringify({ physHud, physLabels }));

  await page.evaluate(() => window.__DONT_PANIC_LAB__.setState({ lens: 'alg', lambda: 1 }));
  await settle(page);
  equal(lang + ' orphan restores the paused algebraic endpoint',
    fields(await state(page), ['lens', 'lambda', 'playing']), ['alg', 1, false]);
}

async function triadDisclosureChecks(page, lang, id, card) {
  equal(lang + ' triad card defaults to morph', (await state(page)).tradius, 'morph');
  const readout = page.locator('#roTriad');
  const showAt = async (lambda) => {
    await page.evaluate((value) => window.__DONT_PANIC_LAB__.setState({ lambda: value }), lambda);
    return readout.innerText();
  };
  try {
    const quarter = await showAt(0.25);
    const [benchmarks, transition] = quarter.split('[MODEL ≈]');
    check(lang + ' triad at λ = 0.25 labels both exact benchmarks NUM',
      /^\[NUM\] 1\/8 \+ 7\/8 = 1.*−28\/65/u.test(benchmarks), quarter);
    check(lang + ' triad at λ = 0.25 labels rounded Born overlap and residual MODEL',
      /\|⟨φ, ψ⟩\|² ≈ 0\.854 · .*ℰ ≈ −0\.8070$/u.test(transition ?? ''), quarter);
    const eighth = await showAt(0.125);
    check(lang + ' triad at λ = 0.125 labels the rounded lift MODEL',
      /\[MODEL ≈\] (?:提升|lift) ≈ 0\.71 ·/u.test(eighth), eighth);
  } finally {
    await T.goto(BOOK, ID, '?lang=' + lang + '&preset=' + id, page);
    await settle(page);
  }
  equal(lang + ' triad restores the selected paused morph card',
    [await card.getAttribute('aria-pressed'), ...fields(await state(page), ['preset', 'scene', 'lens', 'lambda', 'playing', 'tradius'])],
    ['true', id, 'triad', 'alg', 1, false, 'morph']);
}

async function scopeChecks(page, lang, { id, scene, scope }) {
  // The full lab opens a linked card at its paused endpoint.
  await T.goto(BOOK, ID, '?lang=' + lang + '&preset=' + id, page);
  await settle(page);
  const card = page.locator('[data-preset="' + id + '"]');
  equal(lang + ' ' + scene + ' scope is measured with its named card selected at the endpoint',
    [await card.getAttribute('aria-pressed'), ...fields(await state(page), ['preset', 'scene', 'lens', 'lambda', 'playing'])],
    ['true', id, scene, 'alg', 1, false]);
  for (const [selector, patterns] of Object.entries(scope)) {
    const output = page.locator(selector);
    const displayed = await output.innerText();
    const visible = await output.isVisible();
    for (const pattern of patterns) {
      check(lang + ' ' + scene + ' visible ' + selector + ' matches ' + pattern.source,
        visible && pattern.test(displayed), displayed);
    }
  }
  const lens = page.locator('#lensToggleBtn');
  for (const target of ['phys', 'alg']) {
    await lens.click();
    equal(lang + ' ' + scene + ' switches to ' + target + ' without leaving the card',
      [...fields(await state(page), ['preset', 'scene', 'lens']), await lens.getAttribute('aria-pressed')],
      [id, scene, target, String(target === 'phys')]);
  }
  if (scene === 'orphan') await orphanMidpointChecks(page, lang, lens);
  if (scene === 'triad') await triadDisclosureChecks(page, lang, id, card);
}

async function layoutChecks(page, lang) {
  for (const [width, height] of [[1080, 480], [1081, 500], [320, 620], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await settle(page);
    const label = lang + ' full lab ' + width + ' × ' + height;
    equal(label + ' has zero horizontal overflow', await overflowX(page), 0);
    const stage = await page.locator('#stage').boundingBox();
    const deck = await page.locator('.deck').boundingBox();
    check(label + ' stage renders and precedes the controls on phones',
      stage && stage.height > 0 && (width > 390 || (deck && stage.y < deck.y)), JSON.stringify({ stage, deck }));
    if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
  }
}

async function figureChecks(lang, { id, scene, endpoint }) {
  const query = '?lang=' + lang + '&embed=1&preset=' + id;
  const page = await T.open(BOOK, ID, query, options(lang, { width: 334, height: 500 }));
  try {
    for (const width of [334, 740]) {
      await page.setViewportSize({ width, height: 500 });
      await settle(page);
      const label = lang + ' cited ' + scene + ' ' + width + ' × 500';
      equal(label + ' opens on the paused final frame',
        [...fields(await state(page), ['preset', 'scene', 'lambda', 'playing']), await page.evaluate(() => window.TRV.figure)],
        [id, scene, 1, false, true]);
      const tour = page.locator('.tour');
      const note = tour.locator('.tour-note');
      const text = await note.innerText();
      check(label + ' shows the Model endpoint', await note.isVisible() && /MODEL.*λ = 1/u.test(text) && endpoint.test(text), text);
      const box = await tour.boundingBox();
      check(label + ' keeps tour controls inside the frame', box && box.y + box.height <= 501, JSON.stringify(box));
      equal(label + ' has zero horizontal overflow', await overflowX(page), 0);
      equal(label + ' has zero vertical overflow', await page.evaluate(() => document.documentElement.scrollHeight - innerHeight), 0);
      const pixels = await solidPixels(page);
      check(label + ' draws a lit solid', pixels && pixels.share > 0.01 && pixels.spread >= 0.04, JSON.stringify(pixels));
      if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
    }
  } finally {
    await page.context().close();
  }
}

try {
  await T.goto(BOOK, ID, '?lang=en');
  await arithmeticChecks(T.page);
  for (const lang of ['zh', 'en']) {
    const page = await T.open(BOOK, ID, '?lang=' + lang, options(lang));
    try {
      await disclosureChecks(page, lang, '.tagline',
        lang === 'zh' ? /离散样本与有理基准点.*整数及 BigInt 分数精确算出（NUM）/u
          : /Discrete samples and rational benchmarks are computed exactly.*integers and BigInt fractions \(NUM\)/u,
        lang === 'zh' ? /连续过渡、三角函数读数.*IEEE-754 浮点近似（MODEL）/u
          : /continuous .*transitions, trigonometric readouts.*IEEE-754 floating-point approximations \(MODEL\)/u);
      equal(lang + ' live readouts show both evidence labels',
        await page.locator('#readouts h2 .aside').innerText(), 'NUM · MODEL');
      equal(lang + ' full lab has the five ordered cards',
        await page.locator('#presets [data-preset]').evaluateAll((cards) => cards.map((card) => card.dataset.preset)),
        CARDS.map(({ id }) => id));
      for (const card of CARDS) {
        await scopeChecks(page, lang, card);
        await chipChecks(page, lang, card.scene);
      }
      await evidenceChecks(page, lang);
      await drawerChecks(page, lang);
      await layoutChecks(page, lang);
    } finally {
      await page.context().close();
    }
    for (const card of CARDS) await figureChecks(lang, card);
  }
  await stageFirstChecks(T, BOOK, ID, { solid: true });
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console, page or request errors', T.errors, []);
  await T.finish();
}
