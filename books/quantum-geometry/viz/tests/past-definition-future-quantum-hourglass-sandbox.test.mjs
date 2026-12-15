import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, overflowX, playsAfter, session, settle, stageFirstChecks, stageView,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'past-definition-future-quantum-hourglass-sandbox';
const CHAPTER = 'ch38-s23-past-as-definition-and-future-as-quantum';
const ANCHOR = 'sec-ch38-past-as-definition-and-future-as-quantum';
const CARDS = [
  ['noetherian-past-chain-64-conservation', 'hourglass'],
  ['nonabelian-history-order-cone-tilt', 'order'],
  ['gr-past-qm-future-unity-ledger', 'ledger'],
  ['klein-throat-lemma-encapsulation-reopen', 'throat'],
  ['dual-ended-goal-42-timeline-lock', 'goal'],
];
const STATES = Array.from({ length: 64 }, (_, n) => n);
const CORE = [2, 10, 18, 26, 34, 42, 50, 58];
const CHAINS = {
  A: { sizes: [64, 32, 16, 8, 8, 8], tauStar: 3 },
  B: { sizes: [64, 32, 16, 8, 4, 2, 1, 1, 1], tauStar: 6 },
  B9: { sizes: [64, 32, 16, 8, 4, 2, 1, 1, 1, 0], tauStar: 9 },
};
const AMPLITUDES = {
  uni: [1, 1, 1, 1, 1, 1, 1, 1],
  skew: [1, 1, 1, 1, 1, 1, 1, 3],
  e0: [1, 0, 0, 0, 0, 0, 0, 0],
};
const ETAS = ['0', '1/3', '1/2', '1'];
const GOALS = Array.from({ length: 8 }, (_, n) => [(n >> 2) & 1, (n >> 1) & 1, n & 1]);
const HYPOTHESES = GOALS.map(([k3, amp, eta1]) => ({
  k3: Boolean(k3), amp: Boolean(amp), eta1: Boolean(eta1),
}));

const T = await session();
const { page, check, goto } = T;
const fields = (object, keys) => keys.map((key) => object[key]);
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const matches = (name, content, ...patterns) => {
  const missing = patterns.filter((pattern) => !pattern.test(content));
  check(name, missing.length === 0, 'missing ' + missing.join(', ') + ' in ' + content);
};
const read = (p) => p.evaluate(() => window.__PAST_FUTURE_LAB__.state);
const set = (p, state) => p.evaluate((state) => window.__PAST_FUTURE_LAB__.setState(state), state);
const cardButton = (p, id) => p.locator('#presets [data-preset="' + id + '"]');
const bit = (state, i) => (state >> i) & 1;

// The independent cuts constrain the low bits of 42. The dependent cuts keep
// those solutions, and B9 imposes the opposite value on the already fixed B₀.
function continuations(chain, tau) {
  if (chain === 'B9' && tau === 9) return [];
  const modulus = 2 ** Math.min(tau, chain === 'A' ? 3 : 6);
  return STATES.filter((state) => state % modulus === 42 % modulus);
}

function chainChecks({ finite, infinite }) {
  for (const [name, { sizes, tauStar }] of Object.entries(CHAINS)) {
    const { audit, permitted, final, step } = finite[name];
    const sets = sizes.map((_, tau) => continuations(name, tau));
    const strict = sets.slice(1).map((set, i) => set.length < sets[i].length);
    const jumps = strict.flatMap((grows, i) => grows ? [i + 1] : []);
    const ranks = sizes.map((size) => size ? Math.log2(64 / size) : null);
    const fibres = ranks.map((rank) => rank == null ? 64 : 2 ** rank);
    const consistent = sets.map((set) => set.length > 0);
    equal(name + ' chainAudit enumerates the permitted sets, sizes and strict jumps',
      fields(audit, ['sets', 'sizes', 'strict', 'jumps', 'strictJumps']),
      [sets, sizes, strict, jumps, jumps.length]);
    equal(name + ' permittedContinuations at each step and at its default endpoint',
      [permitted, final], [sets, sets.at(-1)]);
    equal(name + ' stabilizationStep and chainAudit report the last strict jump',
      [step, audit.tauStar, audit.stableFrom, jumps.at(-1)], Array(4).fill(tauStar));
    equal(name + ' affine ranks, record fibres and conservation at every step',
      fields(audit, ['ranks', 'fibres', 'consistent', 'products']),
      [ranks, fibres, consistent, consistent.map((ok) => ok ? 64 : 0)]);
  }
  equal('A stabilizes with eight continuations and 2³ × 8 = 64',
    [finite.A.audit.sets.slice(3), finite.A.audit.fibres[3], finite.A.audit.products[3]],
    [[CORE, CORE, CORE], 2 ** 3, 64]);
  equal('B stabilizes on 42 with 2⁶ × 1 = 64',
    [finite.B.audit.sets.slice(6), finite.B.audit.fibres[6], finite.B.audit.products[6]],
    [[[42], [42], [42]], 2 ** 6, 64]);
  equal('B9 combines B₀ and B₀ − 1 to generate the unit ideal at step 9',
    [finite.B9.final, finite.B9.audit.witness[8], finite.B9.audit.consistent[9]],
    [[], { terms: [0], unit: true }, false]);
  const { audit, permitted, final, step } = infinite;
  equal('NN has no stabilization step or finite continuation set',
    [audit.infinite, audit.tauStar, step, permitted, final],
    [true, null, null, Array(9).fill(null), null]);
  equal('NN grows strictly at every displayed step and retains a new variable at each quotient',
    [audit.n, audit.strict, audit.jumps, audit.quotient],
    [8, Array(8).fill(true), STATES.slice(1, 9), Array.from({ length: 9 }, (_, i) => {
      const subscript = (n) => String(n).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
      return 'ℚ[X' + subscript(i + 1) + ', X' + subscript(i + 2) + ', …]';
    })]);
}

function orderChecks(audit) {
  const eA = [1, 1, 0, 0], eB = [1, 0, 1, 0];
  // Expand (1 + i)(1 + j) and (1 + j)(1 + i) using ij = k and ji = −k.
  const hAB = [1, 1, 1, 1], hBA = [1, 1, 1, -1];
  const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
  equal('order audit gives the integer quaternion events, products and commutator',
    fields(audit, ['eA', 'eB', 'hAB', 'hBA', 'commutator']),
    [eA, eB, hAB, hBA, hAB.map((x, i) => x - hBA[i])].map((v) => v.map(String)));
  equal('quaternion products preserve the same norm squared',
    fields(audit, ['normAB', 'normBA']), [dot(hAB, hAB), dot(hBA, hBA)].map(String));
  for (const [key, q, admitted] of [
    ['cand', [0, 0, -1, 1], [true, false]], ['alt', [0, 0, 1, 1], [false, true]],
  ]) {
    const { q: probe, ab, ba } = audit.probes[key];
    equal(key + ' exact admission-plane pairings', [probe, ab, ba],
      [q.map(String), String(dot(q, hAB)), String(dot(q, hBA))]);
    equal(key + ' admission is zero in exactly one order', [ab === '0', ba === '0'], admitted);
  }
}

function fraction(numerator, denominator) {
  const gcd = (a, b) => b === 0n ? a : gcd(b, a % b);
  const divisor = gcd(numerator, denominator);
  return denominator === divisor ? String(numerator / divisor)
    : [numerator / divisor, denominator / divisor].join('/');
}

// Work with the shared entry denominator bN² for η = a/b. The trace of Ω²
// counts each off-diagonal pair twice, so only enumerate the upper triangle.
function ledgerExpected(psi, eta) {
  const squares = psi.map((x) => BigInt(x) ** 2n);
  const norm2 = squares.reduce((sum, x) => sum + x, 0n);
  const fourth = squares.reduce((sum, x) => sum + x ** 2n, 0n);
  const [a, b = 1n] = eta.split('/').map(BigInt);
  let coherence = 0n;
  let offDiagNonzero = 0;
  for (const [i, square] of squares.entries()) {
    for (const other of squares.slice(i + 1)) {
      const term = square * other * (b - a) ** 2n;
      coherence += 2n * term;
      if (term !== 0n) offDiagNonzero += 2;
    }
  }
  const denominator = (b * norm2) ** 2n;
  const purity = b ** 2n * fourth + coherence;
  return {
    N2: String(norm2), D4: String(fourth), ratio: fraction(fourth, norm2 ** 2n),
    S: fraction(denominator - purity, denominator), P: fraction(purity, denominator),
    sum: '1', trace: '1', unity: true, diagFloor: fraction(fourth, norm2 ** 2n),
    floorIsRatio: true, bridges: fraction(coherence, denominator), offDiagNonzero,
  };
}

async function arithmeticChecks() {
  const result = await page.evaluate(({ chains, etas, amplitudes, hypotheses, goals }) => {
    const lab = window.__PAST_FUTURE_LAB__;
    const sampleChain = (name, length) => ({
      audit: lab.chainAudit(name),
      permitted: Array.from({ length }, (_, tau) => lab.permittedContinuations(name, tau)),
      final: lab.permittedContinuations(name),
      step: lab.stabilizationStep(name),
    });
    return {
      finite: Object.fromEntries(Object.entries(chains).map(([name, spec]) =>
        [name, sampleChain(name, spec.sizes.length)])),
      infinite: sampleChain('NN', 9),
      order: lab.orderAudit(),
      ledgers: Object.fromEntries(amplitudes.map((key) => [key, etas.map((eta) => lab.pastFutureLedger(key, eta))])),
      throats: hypotheses.map((h) => lab.throatAudit(h)),
      goals: goals.map((bits) => lab.goalAudit(...bits)),
    };
  }, { chains: CHAINS, etas: ETAS, amplitudes: Object.keys(AMPLITUDES), hypotheses: HYPOTHESES, goals: GOALS });
  chainChecks(result);
  orderChecks(result.order);

  for (const [key, psi] of Object.entries(AMPLITUDES)) {
    for (const [i, eta] of ETAS.entries()) {
      const expected = ledgerExpected(psi, eta);
      equal(key + ' at η=' + eta + ' agrees with exact trace and coherence calculations',
        fields(result.ledgers[key][i], Object.keys(expected)), Object.values(expected));
    }
  }
  equal('uniform ledger has the four published rational splits',
    result.ledgers.uni.map(({ S, P, offDiagNonzero }) => [S, P, offDiagNonzero]),
    [['0', '1', 56], ['35/72', '37/72', 56], ['21/32', '11/32', 56], ['7/8', '1/8', 0]]);
  equal('skew ledger has N² = 16, D₄ = 88 and diagonal floor 11/32',
    result.ledgers.skew.map((row) => fields(row, ['N2', 'D4', 'ratio', 'sum'])),
    ETAS.map(() => ['16', '88', '11/32', '1']));
  equal('basis-vector purity stays one with no off-diagonal support',
    result.ledgers.e0.map(({ P, offDiagNonzero }) => [P, offDiagNonzero]), ETAS.map(() => ['1', 0]));

  const freshSlots = ledgerExpected(AMPLITUDES.uni, '0').offDiagNonzero;
  for (const [i, h] of HYPOTHESES.entries()) {
    const { k3, amp, eta1 } = h;
    const core = continuations('A', k3 ? 3 : 2);
    const ledger = ledgerExpected(AMPLITUDES[amp ? 'uni' : 'e0'], eta1 ? '1' : '0');
    const triggered = k3 && amp && eta1;
    const row = result.throats[i];
    const label = 'throat ' + GOALS[i].join('');
    equal(label + ' independent conditions, Boolean core and operator purity',
      fields(row, ['hypotheses', 'k', 'core', 'coreSize', 'P', 'offDiagonalNonzero', 'triggered']),
      [h, k3 ? 3 : 2, core, core.length, ledger.P, ledger.offDiagNonzero, triggered]);
    equal(label + ' tag and reset counts with fresh η′ = 0 coherence',
      fields(row, ['tag', 'tagBits', 'resetBits', 'reopened', 'folded', 'bridges']),
      [2, '010', ...(triggered ? [6, 2 ** 6, 64 - core.length, freshSlots] : [0, 0, 0, 0])]);
  }
  equal('all three conditions give Ω with purity 1/8 and zero nonzero off-diagonals',
    fields(result.throats.at(-1), ['P', 'offDiagonalNonzero', 'epsilonSelf']), ['1/8', 0, true]);

  for (const [i, bits] of GOALS.entries()) {
    const goal = STATES.filter((state) => bits.every((value, j) => bit(state, 5 - j) === value));
    const intersection = CORE.filter((state) => goal.includes(state));
    const [target] = intersection;
    equal('goal ' + bits.join('') + ' filters all 64 states by the two constraints',
      fields(result.goals[i], ['U_Past', 'U_Goal', 'intersection', 'unique', 'target', 'binary', 'formula']),
      [CORE, goal, intersection, true, target, target.toString(2).padStart(6, '0'), target]);
  }
  equal('goal 101 locks onto 42', result.goals[5].intersection, [42]);
  equal('all eight goals bijectively cover the past core', result.goals.flatMap(({ intersection }) => intersection), CORE);
}

async function modalKeyboardChecks(p, lang) {
  const prefix = lang + ' 320×620 modal';
  const drawer = p.locator('#drawer');
  const modalState = () => p.evaluate(() => {
    const app = document.querySelector('#app');
    const active = document.activeElement;
    return [active.id, document.querySelector('#drawer').contains(active), app.inert, app.getAttribute('aria-hidden')];
  });
  const closeState = ['drawerClose', true, true, 'true'];
  await p.locator('#infoBtn').focus();
  await p.keyboard.press('Enter');
  check(prefix + ' Enter opens the visible aria-modal dialog',
    await drawer.isVisible() && await drawer.getByRole('dialog').getAttribute('aria-modal') === 'true');
  equal(prefix + ' starts on Close with the background inert', await modalState(), closeState);
  const focusables = drawer.locator('a[href], button, input, select, textarea, [tabindex]').filter({ visible: true });
  const last = focusables.last();
  await p.keyboard.press('Shift+Tab');
  check(prefix + ' Shift+Tab wraps to the last visible focusable',
    await focusables.count() > 1 && await last.evaluate((el) => document.activeElement === el));
  await p.keyboard.press('Tab');
  equal(prefix + ' Tab wraps to Close', await modalState(), closeState);
  await p.keyboard.press('Escape');
  check(prefix + ' Escape hides the drawer', await drawer.isHidden());
  equal(prefix + ' Escape restores the opener and the background', await modalState(), ['infoBtn', false, false, null]);
}

async function hourglassChecks(p, lang) {
  const english = lang === 'en';
  const tagline = await p.locator('.tagline > .' + lang).innerText();
  matches(lang + ' tagline gives 64 on consistent steps and 0 for the empty locus', tagline,
    english ? /consistent step \(Uτ ≠ ∅\).* give 64/u : /相容步 Uτ ≠ ∅.*恒得 64/u,
    english ? /0 when Uτ = ∅/u : /矛盾步 Uτ = ∅ 时为 0/u);

  await cardButton(p, CARDS[0][0]).click();
  const step = p.locator('#stepBtn'), reset = p.locator('#resetBtn');
  for (const name of ['A', 'B']) {
    const { sizes, tauStar } = CHAINS[name];
    const prefix = lang + ' Card 1 Chain ' + name;
    const chain = p.locator('[data-chain="' + name + '"]');
    await chain.click();
    await reset.click();
    equal(prefix + ' selected chain is pressed', await chain.getAttribute('aria-pressed'), 'true');
    for (const [tau, size] of sizes.entries()) {
      if (tau > 0) await step.click();
      const { hourglass, playing } = await read(p);
      const permitted = continuations(name, tau);
      equal(prefix + ' interactive quotient at τ=' + tau,
        [hourglass.tau, hourglass.U, hourglass.size, hourglass.tauStar, playing],
        [tau, permitted, size, tauStar, false]);
      const marked = p.locator('#u64 .b.on');
      equal(prefix + ' rendered permitted continuations at τ=' + tau, (await marked.allTextContents()).map(Number), permitted);
      equal(prefix + ' rendered record fibres × continuation count at τ=' + tau,
        await p.locator('#roKey').innerText(), (64 / size) + ' × ' + size + ' = 64');
      equal(prefix + ' stabilization highlighting at τ=' + tau,
        await p.locator('#u64').evaluate((el) => el.classList.contains('stable')), tau >= tauStar);
      if (tau === tauStar) {
        equal(prefix + ' names the minimal stabilization step',
          await p.locator('#roU .vi').innerText(),
          'τ* = ' + tauStar + (lang === 'zh' ? '（已稳定）' : ' (stable)'));
        const stage = p.locator('#stage');
        matches(prefix + ' stage shows the current quotient, stabilizing ideal and future continuation set',
          await stage.innerText(), /R₆₄\/ℐτ ≅ 𝔽₂Uτ/u, /τ\* = [36] · ℐ[₃₆] = ℐ[₄₇] = ℐ[₅₈]/u,
          new RegExp('U[₃₆] = \\{' + permitted.join(', ') + '\\}', 'u'));
      }
    }
    check(prefix + ' Step disables at the end of the chain', await step.isDisabled());
    await reset.click();
    equal(prefix + ' Reset restores the visible 0 through 63 continuations',
      (await p.locator('#u64 .b:visible.on').allTextContents()).map(Number), STATES);
    check(prefix + ' Step is enabled after reset', await step.isEnabled());
  }
  matches(lang + ' Card 1 stage legend identifies the past, the future and the Now',
    await p.locator('#legend').innerText(), ...(lang === 'zh'
      ? [/过去定义理想/u, /允许延续态/u, /当下 ÷/u, /最小稳定步/u]
      : [/past defining ideal/u, /permitted continuations/u, /Now ÷/u, /minimal stabilization step/u]));
}

async function dynamicReadoutChecks(p, lang) {
  const english = lang === 'en';
  const legend = p.locator('#legend');
  const targetPill = p.locator('#targetPill');
  const formula = p.locator('#formula');
  await set(p, { scene: 'goal', mode: 'two', bits: [1, 0, 1], lambda: 1 });
  await settle(p);
  const goalTarget = async (target, range) => {
    const lock = english ? 'lock on ' : '锁定 ';
    check(lang + ' goal legend locks on ' + target, (await legend.innerText()).includes(lock + target));
    equal(lang + ' goal pill shows ' + target, await targetPill.innerText(), target);
    const intersection = await formula.textContent();
    check(lang + ' goal footer shows the intersection at ' + target,
      intersection.endsWith('∩ ' + range + ' = ' + target), intersection);
  };
  await goalTarget('{42}', '{40, …, 47}');
  await p.locator('#bitGrp [data-bit="3"]').click();
  await settle(p);
  await goalTarget('{34}', '{32, …, 39}');

  await p.locator('#modeChips [data-mode="one"]').click();
  await settle(p);
  const oneEndedLegend = await legend.innerText();
  check(lang + ' one-ended legend marks the goal cone inactive',
    (english ? /off in one-ended/ : /单端未启用/).test(oneEndedLegend) && !/\{(?:34|42)\}/u.test(oneEndedLegend), oneEndedLegend);
  matches(lang + ' third legend entry names the past-permitted continuations',
    await legend.locator(':scope > span').nth(2).innerText(),
    english ? /^past-permitted continuations UPast$/u : /^过去允许延续态 UPast$/u);
  matches(lang + ' one-ended goal readout labels |U_Past| as past-permitted continuations',
    await p.locator('#roKeyLabel').innerText(),
    english ? /^past-permitted continuations \|UPast\|$/iu : /^过去允许延续态数 \|UPast\|$/u);
  equal(lang + ' one-ended goal pill counts all eight past branches', await targetPill.textContent(), '|UPast| = 8');
  const oneEndedFormula = await formula.textContent();
  check(lang + ' one-ended footer counts all eight past branches without a singleton target',
    oneEndedFormula.endsWith('|U_Past| = 8') && !/\{(?:34|42)\}/u.test(oneEndedFormula), oneEndedFormula);

  const hudBig = p.locator('#hudBig');
  const hudSub = p.locator('#hudSub');
  const roKey = p.locator('#roKey');
  const roKeySub = p.locator('#roKeySub');
  const plotMeta = p.locator('#plotMeta');
  const stageTags = p.locator('#stage .tag:visible');
  const railLambda = async () => (await p.locator('#tau').innerText()).replace(/\s+/g, ' ').trim();
  const progressLambda = async () => (await p.locator('output[for="lamField"]').innerText()).trim();
  const blocked = english ? 'blocked' : '阻断';
  const admitted = english ? 'admitted' : '准入';
  const endpoint = english ? 'at λ = 1: 2 : 0' : '终态 λ = 1：2 : 0';
  await set(p, { scene: 'order', order: 'both', probe: 'cand', lens: 'alg', lambda: 0.98 });
  await p.locator('[data-probe="alt"]').click();
  for (const [lambda, ab, ba] of [[0.98, '1.96', '0.02'], [0.9995, '1.999', '0.0005']]) {
    const prefix = lang + ' q′ at λ = ' + lambda;
    await set(p, { lens: 'alg', lambda });
    await settle(p);
    equal(prefix + ' rail shows the interpolated progress', await railLambda(), 'λ ' + lambda + ' / 1');
    equal(prefix + ' Progress control shows the interpolated value', await progressLambda(), String(lambda));
    equal(prefix + ' live inner products stay nonzero', await roKey.innerText(), ab + ' : ' + ba);
    equal(prefix + ' readout distinguishes the blocked pair from the endpoint',
      (await roKeySub.innerText()).trim(), '· ' + blocked + ' : ' + blocked + ' (' + endpoint + ')');
    equal(prefix + ' plot keeps both interpolated inner products', await plotMeta.innerText(),
      '⟨h_AB(λ), q⟩ = ' + ab + ' · ⟨h_BA(λ), q⟩ = ' + ba);
    matches(prefix + ' HUD shows the interpolation formula',
      await hudBig.innerText(), /^h\(λ\) = \(1 − λ\)eX \+ λ eXeY/u);
    for (const [order, value] of [['AB', ab], ['BA', ba]]) {
      const tag = '⟨h' + order + '(λ), q′⟩ = ' + value;
      check(prefix + ' algebra stage shows ' + tag, await stageTags.getByText(tag, { exact: true }).count() === 1);
    }

    await set(p, { lens: 'phys' });
    await settle(p);
    for (const [order, value] of [['A → B', ab], ['B → A', ba]]) {
      const tag = order + (english ? ': blocked by the past · ' : '：被过去切刀排除 · ') + value;
      check(prefix + ' physical stage shows ' + tag, await stageTags.getByText(tag, { exact: true }).count() === 1);
    }
    matches(prefix + ' physical HUD explains both blocked pairings and the endpoint admission',
      await hudSub.innerText(), ...(english
        ? [/λ < 1/u, /both ⟨h\(λ\), q⟩ pairings.*nonzero \(both blocked\)/u, /at λ = 1, B → A reaches 0 \(admitted\)/u]
        : [/λ < 1/u, /⟨h\(λ\), q⟩ 两侧均非零（均阻断）/u, /λ = 1 时 B → A 归零准入/u]));
  }

  await set(p, { lens: 'alg', lambda: 0.0005 });
  await settle(p);
  equal(lang + ' order rail shows progress near zero', await railLambda(), 'λ 0.0005 / 1');
  equal(lang + ' order Progress control shows progress near zero', await progressLambda(), '0.0005');
  await set(p, { lens: 'phys', lambda: 0.0005 });
  await settle(p);
  equal(lang + ' physical rail shows progress near zero', await railLambda(), 'λ 0.0005 / 1');
  equal(lang + ' physical Progress control shows progress near zero', await progressLambda(), '0.0005');

  await set(p, { lens: 'alg', lambda: 1 });
  await settle(p);
  equal(lang + ' q′ algebra rail shows the endpoint', await railLambda(), 'λ 1.00 / 1');
  equal(lang + ' q′ algebra Progress control shows the endpoint', await progressLambda(), '1.00');
  equal(lang + ' q′ algebra HUD shows exact endpoint inner products',
    await hudBig.textContent(), '⟨hAB, q⟩ = 2 · ⟨hBA, q⟩ = 0');
  matches(lang + ' q′ algebra HUD shows the order difference at λ = 1',
    await hudSub.innerText(), /hAB − hBA = \(0, 0, 0, \+2\)/u);
  equal(lang + ' q′ algebra readout shows the two inner products at λ = 1', await roKey.innerText(), '2 : 0');
  equal(lang + ' q′ algebra readout reports blocked : admitted at λ = 1', (await roKeySub.innerText()).trim(),
    '· ' + blocked + ' : ' + admitted);
  equal(lang + ' q′ algebra plot shows exact endpoint inner products',
    await plotMeta.innerText(), '⟨h_AB, q⟩ = 2 · ⟨h_BA, q⟩ = 0');
  for (const tag of ['⟨hAB, q′⟩ = 2', '⟨hBA, q′⟩ = 0']) {
    equal(lang + ' q′ algebra endpoint stage shows ' + tag, await stageTags.getByText(tag, { exact: true }).count(), 1);
  }

  await set(p, { lens: 'phys', lambda: 1 });
  await settle(p);
  equal(lang + ' q′ physical HUD shows exact endpoint inner products',
    await hudBig.textContent(), '⟨hAB, q⟩ = 2 · ⟨hBA, q⟩ = 0');
  equal(lang + ' q′ physical readout shows the two inner products at λ = 1', await roKey.innerText(), '2 : 0');
  equal(lang + ' q′ physical readout reports blocked : admitted at λ = 1', (await roKeySub.innerText()).trim(),
    '· ' + blocked + ' : ' + admitted);
  matches(lang + ' q′ physical HUD identifies the split in admission at λ = 1',
    await hudSub.innerText(), english ? /one order admits, the other blocks/u : /一个顺序准入，另一个阻断/u);
  for (const tag of [
    'A → B' + (english ? ': blocked by the past · 2' : '：被过去切刀排除 · 2'),
    'B → A' + (english ? ': admitted · ⟨h, q⟩ = 0' : '：准入未来锥 · ⟨h, q⟩ = 0'),
  ]) {
    equal(lang + ' q′ physical endpoint stage shows ' + tag, await stageTags.getByText(tag, { exact: true }).count(), 1);
  }

  await set(p, { scene: 'ledger', psi: 'uni', lambda: 0.95 });
  await settle(p);
  const ledger = p.locator('#roLedger');
  const exact = await ledger.innerText();
  matches(lang + ' ledger at η = 19/20 gives the exact complementary fractions', exact,
    /η = 19\/20/u, /2793\/3200/u, /407\/3200/u);
  check(lang + ' ledger leaves no stale fractions at η = 19/20', !/\b(?:1\/3|35\/72)\b/u.test(exact), exact);
  const note = await p.locator('#roNote').innerText();
  check(lang + ' ledger note identifies the 1/3600 grid',
    note.includes('1/3600') && !/\b1\/(?:7200|144)\b/u.test(note), note);
  await set(p, { scene: 'ledger', psi: 'uni', lambda: 0.12345 });
  await settle(p);
  const offGrid = await ledger.innerText();
  check(lang + ' off-grid ledger gives an approximation in place of a snapped η',
    offGrid.includes('η ≈ 0.123') && !offGrid.includes('η = 1/3'), offGrid);

  for (const [chain, expected] of [
    ['A', '(Uτ ≠ ∅)'],
    ['B9', 'U_τ = ∅ · |𝒬_Past| × |U_τ| = 64 × 0 = 0'],
    ['NN', 'R_∞/ℐ_τ ≅ ℚ[X_{τ+1}, X_{τ+2}, …]'],
  ]) {
    await set(p, { scene: 'hourglass', chain, lambda: 1 });
    await settle(p);
    const text = await formula.textContent();
    check(lang + ' hourglass footer qualifies chain ' + chain, text.endsWith(expected), text);
    if (chain === 'B9') {
      const meta = await plotMeta.innerText();
      const title = await p.locator('#plotTitle').innerText();
      matches(lang + ' B9 plot reports the empty locus and unit ideal', meta, /^U₉ = ∅ · ℐ₉ = \(1\)/u,
        english ? /no permitted continuation/u : /没有允许延续态/u);
      matches(lang + ' B9 plot title limits the bit counts to consistent steps', title,
        english ? /consistent Uτ ≠ ∅/u : /相容步 Uτ ≠ ∅/u);
      const plotCopy = title + '\n' + meta;
      check(lang + ' B9 plot does not count zero future bits at the empty locus',
        !/\b0 future bits\b|未来(?:比特(?:数)?\s*(?:为|=)?\s*0|\s*0\s*(?:个)?\s*比特)|6 − k\s*=\s*0\b/iu.test(plotCopy), plotCopy);
    }
  }
}

async function geometryChecks(p, lang) {
  await set(p, { scene: 'hourglass', chain: 'A', lambda: 0.75 });
  await settle(p);
  const lens = p.locator('#lensToggleBtn');
  const geometry = () => p.evaluate(() => {
    const lab = window.__PAST_FUTURE_LAB__;
    const { scene, lambda, camera, hourglass, stageFrame: { unit } } = lab.state;
    const origin = lab.project([0, 0, 0]);
    // The translated HUD can refit the stage. Compare projections in world units about its origin.
    const points = [[0, 0, -1.8], [0, 0, 1.8], [1, 0, 0], [0, 1, 0]].map((point) => lab.project(point));
    points.push(...[0, lambda, 1].map((value) => lab.anchorPoint(value)));
    const projection = points.map(({ x, y }) => [
      Math.round(1e8 * (x - origin.x) / unit), Math.round(1e8 * (y - origin.y) / unit),
    ]);
    return { scene, lambda, camera, hourglass, projection };
  });
  const before = await geometry();
  equal(lang + ' algebra lens is initially selected', [(await read(p)).lens, await lens.getAttribute('aria-pressed')],
    ['alg', 'false']);
  await lens.click();
  await settle(p);
  equal(lang + ' physical lens is pressed', [(await read(p)).lens, await lens.getAttribute('aria-pressed')],
    ['phys', 'true']);
  equal(lang + ' physical lens preserves the projected geometry and quotient', await geometry(), before);
  matches(lang + ' physical lens describes the crystallized Past, open Future and Now wavefront',
    await p.locator('#hudSub').innerText(), ...(lang === 'zh'
      ? [/已结晶的过去定义/u, /尚未被禁止的未来/u, /当下.*求余锋面/u]
      : [/crystallized past/u, /future not yet forbidden/u, /Now is where they meet/u]));
  if (lang === 'en') equal('English physical lens has no CJK', await cjkLeftovers(p), []);
  await lens.click();
  await settle(p);
  equal(lang + ' algebra lens returns with the same geometry',
    [(await read(p)).lens, await lens.getAttribute('aria-pressed'), await geometry()], ['alg', 'false', before]);

  // The order rail is a straight segment in the current camera projection.
  await set(p, { scene: 'order', order: 'ab', lambda: 0.75 });
  await settle(p);
  const handle = p.locator('#stageHandle');
  await handle.scrollIntoViewIfNeeded();
  const { start, midpoint, end } = await p.evaluate(() => {
    const lab = window.__PAST_FUTURE_LAB__;
    return { start: lab.handleBox(), midpoint: lab.anchorPoint(0.5), end: lab.anchorPoint(0.25) };
  });
  if (!check(lang + ' handle and projected drag targets are visible', Boolean(start && midpoint && end))) return;
  const travel = Math.hypot(end.x - start.x, end.y - start.y);
  if (!check(lang + ' projected drag path spans over 20 pixels', travel > 20, 'pixels ' + travel)) return;
  const dx = 10 * (end.x - start.x) / travel, dy = 10 * (end.y - start.y) / travel;
  await handle.evaluate((el) => {
    el.addEventListener('pointerdown', (event) => {
      el.dataset.testPointer = JSON.stringify([event.pointerId, event.clientX, event.clientY]);
    }, { once: true });
  });
  await p.mouse.move(start.x + dx, start.y + dy);
  await p.mouse.down();
  try {
    check(lang + ' real off-center press captures the pointer', await handle.evaluate((el) => {
      if (!el.dataset.testPointer) return false;
      const [pointerId] = JSON.parse(el.dataset.testPointer);
      return el.classList.contains('dragging') && el.hasPointerCapture(pointerId);
    }));
    equal(lang + ' off-center press preserves λ', (await read(p)).lambda, 0.75);
    // Playwright mouse coordinates may be rounded. Dispatch a subpixel movement with the captured ID.
    for (const distance of [0, 0.25]) {
      await handle.evaluate((el, { distance, dx, dy }) => {
        const [pointerId, x, y] = JSON.parse(el.dataset.testPointer);
        el.dispatchEvent(new PointerEvent('pointermove', {
          bubbles: true, pointerId,
          clientX: x + distance * dx / 10, clientY: y + distance * dy / 10,
        }));
      }, { distance, dx, dy });
      equal(lang + ' λ is unchanged by ' + distance + 'px movement at the off-center grab', (await read(p)).lambda, 0.75);
    }
    for (const [point, expected] of [[midpoint, 0.5], [end, 0.25]]) {
      await p.mouse.move(point.x + dx, point.y + dy, { steps: 3 });
      const lambda = (await read(p)).lambda;
      check(lang + ' real drag preserves the grab offset at λ=' + expected,
        Math.abs(lambda - expected) <= 0.02, 'λ = ' + lambda);
    }
  } finally {
    await p.mouse.up();
  }
  check(lang + ' pointer release ends the drag', await handle.evaluate((el) => !el.classList.contains('dragging')));
}

async function leanBoxes(p, lang, container) {
  const prefix = lang + ' ' + container;
  const boxes = await p.locator(container + ' .lean:not(.num, .model, .argued, .open, .frozen)')
    .evaluateAll((elements, lang) => elements.map((box) => {
      const a = box.querySelector('a[data-lean-gid]');
      const badge = box.querySelector('.ok');
      const rect = badge?.getBoundingClientRect();
      return {
        gid: a?.dataset.leanGid, href: a?.href, axiomFree: Boolean(badge?.querySelector('.af')),
        visible: Boolean(rect?.width && rect.height && getComputedStyle(badge).visibility === 'visible'
          && badge.textContent.includes('LEAN ✓')),
        color: badge && getComputedStyle(badge).color, text: box.textContent,
        statement: box.querySelector('span > .' + lang + ':not(.af *)')?.textContent,
      };
    }), lang);
  equal(prefix + ' has 14 distinct plain Lean boxes', [boxes.length, new Set(boxes.map(({ gid }) => gid)).size], [14, 14]);
  const palette = await p.evaluate(() => {
    const probe = document.body.appendChild(document.createElement('span'));
    const colors = ['--tr-axiom-free', '--ok'].map((token) => {
      probe.style.color = 'var(' + token + ')';
      return getComputedStyle(probe).color;
    });
    probe.remove();
    return colors;
  });
  check(prefix + ' blue and green badge colors differ', palette[0] !== palette[1], palette.join(' / '));
  equal(prefix + ' renders four blue axiom-free badges and ten green Lean badges',
    [true, false].map((axiomFree) => boxes.filter((box) => box.axiomFree === axiomFree).map(({ color }) => color)),
    [Array(4).fill(palette[0]), Array(10).fill(palette[1])]);
  for (const box of boxes) {
    check(prefix + ' visible badge and frozen permalink for ' + box.gid,
      box.visible && /\/blob\/[0-9a-f]{40}\//u.test(box.href), box.href);
    check(prefix + ' plain theorem has no card, NUM or MODEL commentary for ' + box.gid,
      !/\b(?:NUM|MODEL|cards?)\b|实验卡|卡\s*[1-5]/iu.test(box.text), box.text);
  }
  const statement = (name) => boxes.find(({ gid }) => gid?.endsWith('.' + name))?.statement || '';
  matches(prefix + ' quantum focusing explicitly defines generalized entropy and quantum expansion',
    statement('qfc_implies_gsl'), /Sgen\(u\) = A\(u\)\/\(4Għ\) \+ S\(u\)/u,
    /Θ\(u\) = \(4Għ\/A\(u\)\) · Sgen′\(u\)/u);
  for (const name of ['observable_krylov_strict_growth_bound', 'observable_krylov_once_stable_permanently']) {
    matches(prefix + ' ' + name + ' requires RCLike', statement(name), /\bRCLike\b/u);
  }
  return boxes.map(({ gid, href }) => ({ gid, href }));
}

async function evidenceChecks(p, lang) {
  const manuscript = (slug) => readFileSync(new URL('../../' + lang + '/' + slug + '.md', import.meta.url), 'utf8');
  const chapter = manuscript(CHAPTER);
  const gids = new Set([...chapter.matchAll(/\blean="([^"]+)"/g)].flatMap(([, value]) =>
    value.split(',').map((gid) => gid.trim())));
  const embeds = [...chapter.matchAll(new RegExp('\\{\\.viz src="' + ID + '"(?: preset="([^"]+)")?', 'g'))];
  equal(lang + ' §38.23 embeds all five cards and the full lab',
    embeds.map(([, preset]) => preset ?? null), [...CARDS.map(([id]) => id), null]);
  const row = manuscript('appendix-a-s03-verbatim-ledger').split('\n')
    .find((line) => line.startsWith('| **A175**'));
  const cells = (row ?? '').split('|').slice(1, -1).map((cell) => cell.trim());
  equal(lang + ' ledger A175 has four cells', cells.length, 4);
  const cell3 = cells[2] ?? '';
  check(lang + ' ledger A175 identifies the sandbox in cell 3',
    cell3.includes('`' + ID + '`') && cell3.includes('`OMEGA//PAST-FUTURE`'));
  check(lang + ' ledger A175 marks NUM and MODEL as inline code in cell 3',
    cell3.includes('`NUM` / `MODEL`'));
  check(lang + ' ledger A175 cell 3 has no direct visualization-page Markdown hyperlinks',
    !/\]\([^)]*(?:viz\/|index\.html)/u.test(cell3)
    && !/\[`?(?:lawvere-quotient-remainder-ontology-sandbox|past-definition-future-quantum-hourglass-sandbox)/u.test(cell3));
  check(lang + ' ledger A175 links to §38.23 in cell 4',
    cells[3]?.includes('[§38.23](' + CHAPTER + '.md#' + ANCHOR + ')'));

  const basis = await leanBoxes(p, lang, '#basis');
  const uncited = basis.filter(({ gid }) => !gids.has(gid)).map(({ gid }) => gid);
  equal(lang + ' chapter cites every displayed Lean theorem', uncited, []);
  await p.locator('#infoBtn').click();
  check(lang + ' drawer opens', await p.locator('#drawer').isVisible());
  equal(lang + ' drawer clones all 14 Lean badges in order with the same permalinks',
    await leanBoxes(p, lang, '#drawerEvidence'), basis);
  const theoryLink = p.locator('#drawer .refs:visible a');
  matches(lang + ' drawer links to §38.23 in the current edition', await theoryLink.getAttribute('href'),
    new RegExp('/' + lang + '/' + CHAPTER + '\\.html(?:#' + ANCHOR + ')?$'));
  const throatCopy = await p.locator('#drawer > .sheet > .' + lang + ' ol li').nth(3).innerText();
  matches(lang + ' throat copy distinguishes the zero matrix count from the MODEL reset and fresh operator', throatCopy,
    /ητ = 1.*Ω = I₈\/8/u, ...(lang === 'zh'
      ? [/非零非对角元为 0 个/u, /另立的 MODEL.*6 个全新的局部比特.*64 个候选态/u, /η′ = 0.*56 个非对角槽位/u]
      : [/0 nonzero off-diagonal entries/u, /separate MODEL.*6 fresh local (?:sub-horizon )?bits.*64 candidate states/iu,
        /η′ = 0.*56 off-diagonal slots/iu]));
  if (lang === 'en') equal('English drawer has no CJK', await cjkLeftovers(p), []);
  await p.locator('#drawerClose').click();
  check(lang + ' Close button hides the drawer', await p.locator('#drawer').isHidden());
}

async function throatControls(p, lang) {
  await set(p, { scene: 'throat', lambda: 1, hyp: HYPOTHESES.at(-1) });
  await settle(p);
  const button = p.locator('#reopenBtn');
  const legend = p.locator('#legend');
  check(lang + ' throat Reopen is available with all three hypotheses', await button.isVisible() && await button.isEnabled());
  matches(lang + ' throat readout shows zero nonzero off-diagonal entries and the six fresh bits',
    await p.locator('#roThroat').innerText(), /η = 1/u, ...(lang === 'zh'
      ? [/非零非对角元 0/u, /6 个新比特重置 64 个候选态/u]
      : [/nonzero off-diagonal entries of Ω 0/u, /6 fresh bits reset 64 candidate states/u]));
  for (const key of Object.keys(HYPOTHESES[0])) {
    const toggle = p.locator('[data-hyp="' + key + '"]');
    await toggle.click();
    await settle(p);
    check(lang + ' switching off ' + key + ' disables the reset', !(await read(p)).throat.triggered
      && (await button.isHidden() || await button.isDisabled()));
    if (key === 'k3') {
      const inactive = await legend.innerText();
      matches(lang + ' without k3 the legend gives 16 core states, 48 non-core states and no reset', inactive,
        ...(lang === 'zh' ? [/16 态余核（未触发重置）/u, /48 个非余核态/u]
          : [/core of 16 \(reset not triggered\)/u, /48 non-core states/u]));
      check(lang + ' without k3 the legend drops the active reset counts',
        !/\b(?:8|56|64)\b/u.test(inactive), inactive);
    }
    await toggle.click();
    await settle(p);
    if (key === 'k3') {
      matches(lang + ' restoring k3 restores the 8 core, 56 non-core and 64 reset counts', await legend.innerText(),
        ...(lang === 'zh' ? [/8 态余核/u, /56 个非余核态/u, /重置的 64 个候选态/u]
          : [/core of 8\b/u, /56 folded non-core states/u, /64 reset candidates/u]));
    }
  }
  check(lang + ' Reopen starts playback with the MODEL reset enabled',
    await playsAfter(p, () => button.click(), () => window.__PAST_FUTURE_LAB__.state, { timeout: 8000 }));
}

async function citedOrderFigureChecks(lang) {
  const p = await T.open(BOOK, ID, `?lang=${lang}&embed=1&preset=nonabelian-history-order-cone-tilt`,
    { viewport: { width: 920, height: 500 }, locale: lang === 'zh' ? 'zh-CN' : 'en-US' });
  try {
    const prefix = lang + ' cited order figure';
    equal(prefix + ' explicitly enters TRV.figure', await p.evaluate(() => window.TRV.figure), true);
    const tour = p.locator('#tourBody');
    const title = lang === 'zh'
      ? /终态 λ = 1 时，同一个 qcand 在 A → B 下内积 0，在 B → A 下 −2/u
      : /at λ = 1, the same qcand has inner product 0 under A → B and −2 under B → A/iu;
    const note = lang === 'zh'
      ? /MODEL：终态 λ = 1 时，q = .*在青盘 A → B 上内积为 0，离品红盘 B → A 差 −2/u
      : /MODEL: at λ = 1, q = .*has inner product 0 on the cyan A → B disc and −2 against the magenta B → A disc/u;

    const registry = JSON.parse(readFileSync(new URL('../visualizations.json', import.meta.url), 'utf8'));
    const entry = registry.visualizations.find(({ id }) => id === ID);
    matches(prefix + ' registry title qualifies the endpoint pairings',
      entry?.preset_titles?.['nonabelian-history-order-cone-tilt']?.[lang], title);
    matches(prefix + ' tour qualifies the endpoint pairings', await tour.innerText(), title, note);
    matches(prefix + ' preset note qualifies the endpoint pairings', await p.locator('#presetNote').innerText(), note);

    const played = await playsAfter(p, () => p.locator('#playBtn').click(),
      () => window.__PAST_FUTURE_LAB__.state, { timeout: 8000 });
    check(prefix + ' Play starts and advances the clock', played && (await read(p)).playing);
    matches(prefix + ' tour still qualifies the endpoint pairings during playback', await tour.innerText(), title, note);
    matches(prefix + ' preset note still qualifies the endpoint pairings during playback', await p.locator('#presetNote').innerText(), note);
  } finally {
    await p.context().close();
  }
}

async function viewAndCardChecks(lang) {
  const model = lang === 'zh' ? /§38\.23 模型表示（MODEL）/u : /MODEL representation of §38\.23/u;
  for (const [width, height, embed] of [
    [1440, 900, false], [920, 640, true], [920, 500, true], [390, 844, false], [320, 620, false],
  ]) {
    const p = await T.open(BOOK, ID, '?lang=' + lang + (embed ? '&embed=1' : ''),
      { viewport: { width, height }, locale: lang === 'zh' ? 'zh-CN' : 'en-US' });
    const prefix = lang + ' ' + width + '×' + height + (embed ? ' embedded' : '');
    try {
      await set(p, { lambda: 1 });
      await settle(p);
      const view = await stageView(p, '#stage');
      equal(prefix + ' stage, tour and strip layout has no overlaps', view?.layout, []);
      equal(prefix + ' HUD has no overlaps', view?.hud, []);
      equal(prefix + ' horizontal overflow', await overflowX(p), 0);
      const label = p.locator('#hudTl .mrep');
      check(prefix + ' stage has a visible §38.23 MODEL representation label',
        await label.isVisible() && model.test(await label.innerText()));
      if (lang === 'en') equal(prefix + ' has no visible CJK', await cjkLeftovers(p), []);
      if (width === 320) await modalKeyboardChecks(p, lang);
      if (width !== 1440) continue;

      equal(lang + ' five card IDs in order', await p.locator('#presets [data-preset]').evaluateAll(
        (buttons) => buttons.map((button) => button.dataset.preset)), CARDS.map(([id]) => id));
      for (const [id, scene] of CARDS) {
        const card = cardButton(p, id);
        check(lang + ' card plays: ' + id, await playsAfter(p, () => card.click(),
          () => window.__PAST_FUTURE_LAB__.state, { timeout: 8000 }));
        equal(lang + ' active preset, scene and selected card: ' + id,
          [...fields(await read(p), ['preset', 'scene']), await card.getAttribute('aria-pressed')], [id, scene, 'true']);
        equal(lang + ' only the active preset is pressed: ' + id,
          await p.locator('#presets [aria-pressed="true"]').count(), 1);
        check(lang + ' card identifies the §38.23 model: ' + id, model.test(await card.locator('.mrep').innerText()));
        if (id === 'nonabelian-history-order-cone-tilt') {
          matches(lang + ' order card caption limits the candidate probe pairings to the endpoint',
            await p.locator('#presetNote').innerText(), lang === 'en'
              ? /At the endpoint λ = 1, the ink bead qcand.*inner product 0.*inner product −2/u
              : /终态 λ = 1 时，墨色珠 qcand.*内积 0.*内积 −2/u);
        }
        if (lang === 'en') equal(id + ' has no visible CJK', await cjkLeftovers(p), []);
      }
      await hourglassChecks(p, lang);
      await geometryChecks(p, lang);
      await dynamicReadoutChecks(p, lang);
      await throatControls(p, lang);
      await evidenceChecks(p, lang);
    } finally {
      await p.context().close();
    }
  }
}

try {
  await stageFirstChecks(T, BOOK, ID, { solid: true });
  await goto(BOOK, ID, '?lang=en');
  await arithmeticChecks();
  for (const lang of ['zh', 'en']) {
    await viewAndCardChecks(lang);
    await citedOrderFigureChecks(lang);
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console, page or request errors', T.errors, []);
  await T.finish();
}
