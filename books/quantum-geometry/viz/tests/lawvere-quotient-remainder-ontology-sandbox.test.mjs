import { readFileSync } from 'node:fs';
import { inspect, isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, openStill, overflowX, playsAfter, session, settle, stageFirstChecks, stageView,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'lawvere-quotient-remainder-ontology-sandbox';
const CHAPTER = 'ch38-s21-fivefold-self-reference-and-quotient-remainder-ontology';
const CARDS = [
  ['lawvere-fivefold-self-reference-prism', 'prism'],
  ['polynomial-ideal-quotient-remainder-slicer', 'slicer'],
  ['octarcon-shifted-division-64-eq-7x8-plus-8', 'octarcon'],
  ['reflexive-bytecode-quine-fixed-point-stepper', 'quine'],
  ['thompson-parasitic-residue-vs-ddc-clean-bootstrap', 'ddc'],
];
const VIEWPORTS = [
  [1440, 900, false], [920, 640, true], [920, 500, true], [390, 844, false], [320, 620, false],
];
const POLYNOMIALS = [
  ['2X − 1', ['2', '-3', '4', '6'], ['-1', '2'], ['1/4', '7/2', '3'], ['9/4']],
  ['η³', ['1', '2', '3', '4', '5'], ['0', '0', '0', '1'], ['4', '5'], ['1', '2', '3']],
  ['3x³ − 1 (scalar remainder)', ['0', '0', '0', '3'], ['-1', '0', '0', '3'], ['1'], ['1']],
  ['3x³ − 1 (linear remainder)', ['0', '1', '0', '3'], ['-1', '0', '0', '3'], ['1'], ['1', '1']],
  ['unit ideal', ['2', '-3', '4', '6'], ['1'], ['2', '-3', '4', '6'], []],
  ['zero ideal', ['2', '-3', '4', '6'], [], null, ['2', '-3', '4', '6']],
  ['large rational coefficients', ['1/3', '9007199254740993/7', '2/3'], ['0', '2/3'],
    ['27021597764222979/14', '1'], ['1/3']],
];
const PROGRAMS = [
  [0, 99, 99], [0, 42, 99], [0, 99, 42], [0, 99, 0], [42, 42, 42],
];

const T = await session();
const { page, check, goto } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + inspect(actual) + ', expected ' + inspect(expected));
const fields = (object, keys) => keys.map((key) => object[key]);
const read = (p) => p.evaluate(() => window.__QUOTIENT_REM_LAB__.state);
const set = (p, state) => p.evaluate((state) => window.__QUOTIENT_REM_LAB__.setState(state), state);
const manuscript = (lang, name) => readFileSync(new URL('../../' + lang + '/' + name + '.md', import.meta.url), 'utf8');

function diagonalChecks({ prism, fates, escape }) {
  const table = ['10110', '00101', '11100', '01001', '10011'].map((row) => Array.from(row, Number));
  const center = Math.floor(table.length / 2);
  equal('prism evaluates its central diagonal cell', prism.core, { p: center, value: table[center][center] });

  let numerator = 1n;
  let denominator = 1n;
  const golden = Array.from({ length: 9 }, () => {
    const term = denominator === 1n ? String(numerator) : numerator + '/' + denominator;
    [numerator, denominator] = [numerator + denominator, numerator];
    return term;
  });
  const affine = Array.from({ length: 9 }, (_, n) => n === 0 ? '0' :
    (2n ** BigInt(n) - 1n) + '/' + 2n ** BigInt(n + 1));
  equal('golden and affine slices match exact rational sequences', [prism.id.iterates, prism.f.iterates], [golden, affine]);
  equal('affine fixed point and closed form', fields(prism.f, ['fixedPoint', 'fixedExact', 'closedForm']), ['1/2', true, true]);
  const phi = prism.id.phi;
  check('golden root satisfies its polynomial and the final gap', phi > 1 &&
    Math.abs(phi ** 2 - phi - 1) < 1e-14 && Math.abs(prism.id.lastGap - Math.abs(55 / 34 - phi)) < 1e-14);
  equal('golden discriminant', prism.id.discriminant, 5);

  // Bisection supplies a root independently of the page's Newton iteration.
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 52; i++) {
    const mid = (lo + hi) / 2;
    if (Math.cos(mid) > mid) lo = mid;
    else hi = mid;
  }
  const theta = (lo + hi) / 2;
  const iterates = [1];
  for (let i = 0; i < 14; i++) iterates.push(Math.cos(iterates.at(-1)));
  check('cosine root, residual, and each iterate match the independent reference',
    Math.abs(prism.cos.thetaStar - theta) < 1e-14 && prism.cos.residual < 1e-14 &&
    prism.cos.from1.length === iterates.length && iterates.every((x, i) => Math.abs(x - prism.cos.from1[i]) < 1e-14));
  check('cosine iterates satisfy the contraction bound', prism.cos.boundHolds &&
    iterates.every((x, n) => Math.abs(x - theta) <= Math.sin(1) ** n * (1 - theta) + 1e-15));
  equal('prism shows the two discrete fixed points and the escape', [prism.quine, prism.boot, prism.escape],
    [true, [64, 0], true]);

  const diagonal = table.map((row, i) => row[i]);
  const flipped = diagonal.map((bit) => bit ^ 1);
  const differingColumns = table.map((row) => row.flatMap((bit, i) => bit === flipped[i] ? [] : [i]));
  equal('flipped diagonal differs from each row at its own index',
    fields(escape, ['table', 'diagonal', 'flipped', 'differsAt', 'diagonalMismatch', 'inRange', 'flipHasFixedPoint']),
    [table, diagonal, flipped, differingColumns, true, false, false]);
  for (const size of [2, 3]) {
    const tables = 2 ** (size * size);
    let identityDiagonalInRange = 0;
    let escaped = 0;
    for (let word = 0; word < tables; word++) {
      const rows = word.toString(2).padStart(size * size, '0').match(new RegExp('.{' + size + '}', 'g'));
      const diagonal = rows.map((row, i) => row[i]).join('');
      if (rows.includes(diagonal)) identityDiagonalInRange++;
      if (!rows.includes(diagonal.replace(/[01]/g, (bit) => bit === '0' ? '1' : '0'))) escaped++;
    }
    equal('exhaustive ' + size + '×' + size + ' Boolean tables', escape['sweep' + size],
      { tables, escaped, identityDiagonalInRange });
  }

  const counts = { empty: 0, dead: 0, collapse: 0, live: 0 };
  const live = [];
  const matrices = Array.from({ length: 16 }, (_, index) => Array.from(index.toString(2).padStart(4, '0'), Number));
  equal('four fates audit enumerates the sixteen binary matrices in order', fates.maps.map((row) => row.abcd), matrices);
  for (const [i, [a, b, c, d]] of matrices.entries()) {
    const row = fates.maps[i];
    const coeffs = [c, d - a, 0 - b];
    const discriminant = coeffs[1] ** 2 - 4 * coeffs[0] * coeffs[2];
    const invertible = a * d !== b * c;
    // The constant cases give every solution or none. The other cases have rational or irrational solutions.
    const fate = c === 0 && a === d ? (b === 0 ? 'empty' : 'dead') :
      (Number.isInteger(Math.sqrt(discriminant)) ? 'collapse' : 'live');
    // JSON serialization normalizes negative zero.
    equal('fixed equation and discriminant for ' + [a, b, c, d], fields(row, ['nondegenerate', 'coeffs', 'disc']),
      [invertible, coeffs, discriminant]);
    if (!invertible) continue;
    equal('unique fate of invertible matrix ' + [a, b, c, d], row.fates, [fate]);
    counts[fate]++;
    if (fate === 'live') live.push({ abcd: [a, b, c, d], coeffs, disc: discriminant });
  }
  equal('nondegenerate fates and golden pair', fields(fates, ['nondegenerate', 'uniqueFate', 'counts', 'liveIffPhi', 'live']),
    [Object.values(counts).reduce((sum, n) => sum + n, 0), true, counts, true, live]);
  equal('only the two golden matrices have the live fate', live.map((row) => row.abcd), [[0, 1, 1, 1], [1, 1, 1, 0]]);
}

function polynomialChecks(polynomials) {
  for (const [i, [label, input, divisor, quotient, remainder]] of POLYNOMIALS.entries()) {
    const actual = polynomials[i];
    equal(label + ' exact coefficients', fields(actual, ['input', 'divisor', 'quotient', 'remainder']),
      [input, divisor, quotient, remainder]);
    if (quotient === null) {
      equal(label + ' leaves the input with no division', fields(actual, ['zeroIdeal', 'steps', 'identity', 'degreeBound']),
        [true, 0, null, null]);
      continue;
    }

    // Clear denominators in Q and D separately, then verify P = QD + R by integer convolution.
    const rational = (coefficients) => coefficients.map((text) => {
      const [n, d = '1'] = text.split('/');
      return [BigInt(n), BigInt(d)];
    });
    const denominator = (coefficients) => coefficients.reduce((product, [, d]) => product * d, 1n);
    const cleared = (coefficients, scale) => coefficients.map(([n, d]) => n * (scale / d));
    const q = rational(actual.quotient);
    const d = rational(divisor);
    const p = rational(input);
    const r = rational(actual.remainder);
    const qScale = denominator(q);
    const dScale = denominator(d);
    const scale = qScale * dScale * denominator(p) * denominator(r);
    const quotientInts = cleared(q, qScale);
    const divisorInts = cleared(d, dScale);
    const inputInts = cleared(p, scale);
    const remainderInts = cleared(r, scale);
    const degrees = Math.max(inputInts.length, remainderInts.length, quotientInts.length + divisorInts.length - 1);
    const rebuilt = Array.from({ length: degrees }, (_, k) => quotientInts.reduce(
      (sum, value, j) => sum + value * (divisorInts[k - j] ?? 0n) * (scale / (qScale * dScale)),
      remainderInts[k] ?? 0n));
    equal(label + ' BigInt reconstruction', rebuilt, Array.from({ length: degrees }, (_, i) => inputInts[i] ?? 0n));
    equal(label + ' canonical remainder degree and step invariants',
      fields(actual, ['zeroIdeal', 'degD', 'degR', 'identity', 'degreeBound', 'stepInvariant', 'remainderIsZero', 'steps']),
      [false, divisor.length - 1, remainder.length - 1, true, remainder.length < divisor.length, true,
        remainder.length === 0, Math.max(0, input.length - divisor.length + 1)]);
  }
}

function integerChecks({ shift, shiftBoundary, fractran, orderedFractran }) {
  const N = 64n;
  const d = 8n;
  const euclidR = N % d;
  const positiveR = euclidR || d;
  equal('64 / 8 shifted and Euclidean quotients and remainders',
    [fields(shift.shifted, ['q', 'r']), fields(shift.euclid, ['q', 'r'])],
    [[(N - positiveR) / d, positiveR].map(String), [(N - euclidR) / d, euclidR].map(String)]);
  equal('56 non-diagonal cells and 8 diagonal cells',
    [shift.shifted.quotientBlock, shift.shares, shift.shifted.identity, shift.shifted.inRange, shift.euclid.identity, shift.euclid.inRange],
    ['56', { quotient: '7/8', remainder: '1/8' }, true, true, true, true]);
  equal('shifted division below the first divisor block', fields(shiftBoundary.shifted, ['q', 'r']), ['0', '1']);

  const result = 12n / 6n * 65n;
  const run = [12n, ...Array(4).fill(result)];
  const divisions = run.map((n) => ({ n: String(n), q: String(n / 6n), r: String(n % 6n) }));
  equal('FRACTRAN fires 65/6 once and remains halted at 130 with remainder 4',
    fields(fractran, ['program', 'run', 'divisions', 'haltAt', 'stableAfterHalt', 'machine']),
    [['65/6'], run.map(String), divisions, 1, true, { w: 8, fits: true, divPositiveRunTime: 534 }]);
  equal('FRACTRAN chooses the first enabled rule', fields(orderedFractran, ['run', 'haltAt']), [['12', '21', '21'], 1]);
}

function quineChecks({ vm, enumerations }) {
  const outputs = [[0, 99, 99], [0, 42, 42], [42], [], [42, 42, 42]];
  for (const [i, program] of PROGRAMS.entries()) {
    const out = outputs[i];
    const deficit = out.length - program.length;
    const residual = deficit === 0 ? out.map((byte, j) => byte - program[j]) : null;
    equal('VM program ' + program + ' output, residual, length and fixed point',
      fields(vm[i], ['prog', 'out', 'residual', 'lengthDeficit', 'isQuine']),
      [program, out, residual, deficit, residual !== null && residual.every((delta) => delta === 0)]);
  }
  equal('Quine traces a load followed by an emit at the last byte', vm[0].trace, [
    { pc: 0, reg: 0, out: [], op: 'INIT', at: null },
    { pc: 2, reg: 99, out: [], op: 'LOAD_QUOTE_LIT', at: 0 },
    { pc: 3, reg: 99, out: [0, 99, 99], op: 'EMIT_QUOTED_SELF', at: 2 },
  ]);
  equal('mismatched candidate leaves a signed residual', vm[1].residual, [0, 0, -57]);
  for (const [i, [lo, hi]] of [[-128, 255], [98, 99], [100, 101]].entries()) {
    // Only the emitter at b = 99 can produce three slots; its last slot is d.
    const quines = lo <= 99 && hi >= 99 ? [[0, 99, 99]] : [];
    equal('loader-first family [0, d, b] with d, b in ' + [lo, hi], enumerations[i],
      { range: [lo, hi], programs: (hi - lo + 1) ** 2, quines });
  }
}

async function arithmeticChecks() {
  const audits = await page.evaluate(({ polynomials, programs }) => {
    const lab = window.__QUOTIENT_REM_LAB__;
    return {
      prism: lab.prismAudit(), fates: lab.fatesAudit(), escape: lab.escapeAudit(),
      polynomials: polynomials.map(([, input, divisor]) => lab.polynomialDivisionAudit(input, divisor)),
      shift: lab.shiftedDivisionAudit(64, 8),
      shiftBoundary: lab.shiftedDivisionAudit(1, 8),
      fractran: lab.fractranAudit(12, [['65', '6']], 4),
      orderedFractran: lab.fractranAudit(12, [['7', '4'], ['65', '6']], 2),
      vm: programs.map((program) => lab.quineVMAudit(program)),
      enumerations: [[-128, 255], [98, 99], [100, 101]].map(([lo, hi]) => lab.quineEnumerationAudit(lo, hi)),
      ddc: [[1, 0], [1, 404]].map((seed) => lab.ddcAudit([64, 404], seed)),
    };
  }, { polynomials: POLYNOMIALS, programs: PROGRAMS });
  diagonalChecks(audits);
  polynomialChecks(audits.polynomials);
  integerChecks(audits);
  quineChecks(audits);
  const test = [64, 404];
  for (const [i, seed] of [[1, 0], [1, 404]].entries()) {
    const reference = [64, seed[1]];
    const diff = test.map((slot, j) => slot - reference[j]);
    const detected = diff.some((slot) => slot !== 0);
    equal((detected ? 'independent seed rejects' : 'colluding seed misses') + ' the untouched (64, 404)',
      fields(audits.ddc[i], ['test', 'seed', 'selfCompile', 'testIsFixedPoint', 'B1', 'B2', 'reference',
        'B2IsFixedPoint', 'cleanIsFixedPoint', 'behaviouralProjectionAgrees', 'diff', 'detected']),
      [test, seed, test, true, reference, reference, reference, true, true, true, diff, detected]);
  }
}

async function evidenceChecks(p, lang, chapter) {
  const citations = new Set([...chapter.matchAll(/\blean="([^"]+)"/g)].flatMap(([, gids]) => gids.split(/\s*,\s*/)));
  const palette = await p.evaluate(() => {
    const probe = document.body.appendChild(document.createElement('span'));
    const colors = ['--tr-axiom-free', '--ok'].map((token) => {
      probe.style.color = 'var(' + token + ')';
      return getComputedStyle(probe).color;
    });
    probe.remove();
    return colors;
  });
  check(lang + ' axiom-free blue differs from Lean green', palette[0] !== palette[1], palette.join(' / '));

  const badges = (container) => p.locator(container + ' .lean').filter({ has: p.locator('a[data-lean-gid]') })
    .evaluateAll((boxes) => boxes.map((box) => {
      const link = box.querySelector('a[data-lean-gid]');
      const badge = box.querySelector('.ok');
      return {
        gid: link.dataset.leanGid, href: link.href, className: box.className,
        axiomFree: Boolean(badge.querySelector('.af')),
        statement: box.lastElementChild.innerText.replace(/\s+/g, ' ').trim(),
        marked: badge.innerText.includes('LEAN ✓'),
        color: getComputedStyle(badge).color,
        visible: badge.checkVisibility({ visibilityProperty: true }) && badge.getBoundingClientRect().width > 0,
      };
    }));
  const basis = await badges('#basis');
  equal(lang + ' twelve distinct Lean GIDs', new Set(basis.map(({ gid }) => gid)).size, 12);
  equal(lang + ' axiom-free group', basis.filter((badge) => badge.axiomFree).map(({ gid }) => gid.split('.').at(-1)),
    ['var_cube', 'fractran_step_iff', 'fractran_deterministic', 'fractran_stable']);
  const commentary = /\b(?:NUM|MODEL)\b|卡片|卡\s*[1-5]|\bcards?\s*[1-5]\b|本书把|the book reads/iu;
  for (const badge of basis) {
    const { gid, href, className, visible, axiomFree, statement, marked, color } = badge;
    check(lang + ' chapter cites ' + gid, citations.has(gid));
    check(lang + ' frozen permalink for ' + gid, /^https:\/\/github\.com\/the-omega-institute\/trureturing\/blob\/[0-9a-f]{40}\//.test(href), href);
    check(lang + ' plain visible LEAN ✓ for ' + gid, className === 'lean' && visible && marked);
    equal(lang + ' badge color for ' + gid, color, palette[axiomFree ? 0 : 1]);
    check(lang + ' no card or model commentary for ' + gid, !commentary.test(statement));
  }

  const numerical = await p.locator('#basis .lean.num').innerText();
  const arithmetic = lang === 'zh' ? [
    ['BigInt', /有理数、多项式带余、正余移位与 FRACTRAN 用 BigInt 精确计算/u],
    ['exact integers', /字节码虚拟机与双槽自举用精确整数/u],
    ['floating point', /余弦迭代用浮点/u],
  ] : [
    ['BigInt', /rationals, polynomial division, shifted division and FRACTRAN use exact BigInt/u],
    ['exact integers', /bytecode VM and two-slot bootstrap use exact integers/u],
    ['floating point', /cosine iterates use floating point/u],
  ];
  for (const [kind, description] of arithmetic) {
    check(lang + ' NUM evidence identifies computations using ' + kind, description.test(numerical), numerical);
  }

  await p.locator('#infoBtn').click();
  check(lang + ' opens the evidence drawer', await p.locator('#drawer').isVisible());
  const drawerLede = await p.locator('#drawer .' + lang + ' .lede').first().innerText();
  for (const [kind, description] of arithmetic) {
    check(lang + ' drawer NUM evidence identifies computations using ' + kind, description.test(drawerLede), drawerLede);
  }
  const clones = await badges('#drawerEvidence');
  equal(lang + ' drawer clones all twelve plain badges and their frozen links', clones, basis);
  if (lang === 'en') equal('English drawer has no visible CJK', await cjkLeftovers(p), []);
  await p.keyboard.press('Escape');
  check(lang + ' closes the evidence drawer', await p.locator('#drawer').isHidden());
}

async function modalKeyboardChecks(p, lang) {
  const prefix = lang + ' 320×620 modal';
  const drawer = p.locator('#drawer');
  const opener = p.locator('#infoBtn');
  const close = p.locator('#drawerClose');
  const focused = (locator) => locator.evaluate((element) => document.activeElement === element);
  const app = () => p.locator('#app').evaluate((element) => [element.inert, element.getAttribute('aria-hidden')]);
  await opener.focus();
  await p.keyboard.press('Enter');
  check(prefix + ' opens an aria-modal dialog by keyboard', await drawer.isVisible() &&
    await drawer.getByRole('dialog').getAttribute('aria-modal') === 'true');
  check(prefix + ' focuses Close', await focused(close));
  equal(prefix + ' makes the app inert and hidden to assistive technology', await app(), [true, 'true']);

  const focusables = drawer.locator('a[href], button, input, select, textarea, [tabindex]').filter({ visible: true });
  const last = focusables.last();
  check(prefix + ' has additional focus targets', await focusables.count() > 1);
  await p.keyboard.press('Shift+Tab');
  check(prefix + ' Shift+Tab wraps to the last drawer target', await focused(last));
  await p.keyboard.press('Tab');
  check(prefix + ' Tab wraps back to Close', await focused(close));
  await p.keyboard.press('Escape');
  check(prefix + ' Escape closes the drawer and restores opener focus', await drawer.isHidden() && await focused(opener));
  equal(prefix + ' Escape restores the app', await app(), [false, null]);
}

async function copyChecks(p, lang, chapter) {
  const english = lang === 'en';
  const fixedPoint = chapter.split('\n').find((line) => line.includes('[`code_fixed_point`]') &&
    (english ? line.includes('acts intensionally') : line.includes('作用于内涵代码指标')));
  check(lang + ' code_fixed_point allows a code transformation that need not descend',
    (english ? /need not imply.*need \*?not\*? factor/ : /未必蕴涵.*未必.*分解/).test(fixedPoint ?? ''));

  const expectedPresets = [...CARDS.map(([id]) => id), null];
  const embeds = [...chapter.matchAll(new RegExp('^::: \\{\\.viz src="' + ID + '"(?: preset="([^"]+)")?', 'gm'))];
  equal(lang + ' chapter embeds five cards followed by the complete lab', embeds.map((match) => match[1] ?? null), expectedPresets);
  const transition = chapter.slice(embeds[4].index, embeds[5].index);
  check(lang + ' final embed follows the transition to §38.22', /38\.22/.test(transition));
  const row = manuscript(lang, 'appendix-a-s03-verbatim-ledger').split('\n')
    .find((line) => line.startsWith('| **A173**'));
  const cells = (row ?? '').split('|').slice(1, -1).map((cell) => cell.trim());
  equal(lang + ' ledger A173 has four cells', cells.length, 4);
  const cell3 = cells[2] ?? '';
  check(lang + ' ledger A173 identifies the sandbox in cell 3',
    cell3.includes('`' + ID + '`') && cell3.includes('`OMEGA//QUOTIENT-REM`'));
  check(lang + ' ledger A173 marks NUM and MODEL as inline code in cell 3',
    cell3.includes('`NUM` / `MODEL`'));
  check(lang + ' ledger A173 cell 3 has no direct visualization-page Markdown hyperlinks',
    !/\]\([^)]*(?:viz\/|index\.html)/u.test(cell3)
    && !/\[`?(?:lawvere-quotient-remainder-ontology-sandbox|past-definition-future-quantum-hourglass-sandbox)/u.test(cell3));
  check(lang + ' ledger A173 links to §38.21 in cell 4', cells[3]?.includes(
    '[§38.21](' + CHAPTER + '.md#sec-ch38-fivefold-self-reference-and-quotient-remainder-ontology)'));

  const hudBig = p.locator('#hudBig');
  const formula = p.locator('#formula');
  const polynomialCard = p.locator('[data-preset="' + CARDS[1][0] + '"]');
  const cardText = await polynomialCard.innerText();
  const noDivisor = english ? 'no nonzero divisor' : '无非零除式';
  const noFold = english ? 'folds nothing' : '不折叠';
  check(lang + ' polynomial card states both zero-ideal boundary facts',
    cardText.includes(noDivisor) && cardText.includes(noFold), cardText);

  await polynomialCard.click();
  await p.locator('[data-ideal="zero"]').click();
  await settle(p);
  const plotTitle = await p.locator('#plotTitle').innerText();
  check(lang + ' zero ideal plot title shows zero steps and unchanged degree',
    (english ? /\b0 (?:division )?steps\b/u : /0 步/u).test(plotTitle) &&
    plotTitle.includes('R = P') && plotTitle.includes('deg P = 3') &&
    !/falls step by step|逐步下降/iu.test(plotTitle), plotTitle);
  const ctlNote = await p.locator('#ctlNote').innerText();
  check(lang + ' zero ideal control note shows zero steps, R = P, no nonzero divisor and no folding',
    ctlNote.includes(english ? '0 steps' : '0 步') && ctlNote.includes('R = P') &&
    ctlNote.includes(english ? 'no nonzero divisor' : '没有非零除式') && ctlNote.includes(noFold), ctlNote);
  const zeroLegend = await p.locator('#legend').innerText();
  check(lang + ' zero ideal legend shows R = P and a zero folded part',
    zeroLegend.includes('R = P') && zeroLegend.includes(english ? 'folded part 0' : '折叠部 0') &&
    !/Q[ₛ]?\s*·\s*D/u.test(zeroLegend), zeroLegend);

  const stepNo = p.locator('#stepNo');
  const stepButton = p.locator('#stepBtn');
  equal(lang + ' zero ideal shows zero division steps', await stepNo.innerText(), '0 / 0');
  equal(lang + ' zero ideal disables Step', await stepButton.isDisabled(), true);
  equal(lang + ' zero ideal step state has no steps', (await read(p)).step, { index: 0, of: 0 });

  await set(p, { lambda: 1 });
  await settle(p);
  await p.locator('#resetBtn').click();
  await settle(p);
  equal(lang + ' zero ideal Reset returns λ to zero', (await read(p)).lambda, 0);
  equal(lang + ' zero ideal Reset preserves the zero step count', await stepNo.innerText(), '0 / 0');
  equal(lang + ' zero ideal Reset leaves Step disabled', await stepButton.isDisabled(), true);

  await stepButton.evaluate((el) => el.click());
  await settle(p);
  equal(lang + ' programmatic Step click leaves λ at zero for the zero ideal', (await read(p)).lambda, 0);
  equal(lang + ' programmatic Step click does not add a zero ideal step', await stepNo.innerText(), '0 / 0');

  await p.locator('[data-ideal="waist"]').click();
  await settle(p);
  equal(lang + ' nonzero ideal re-enables Step', await stepButton.isDisabled(), false);
  equal(lang + ' nonzero ideal starts at step zero of three', await stepNo.innerText(), '0 / 3');
  await stepButton.click();
  await settle(p);
  equal(lang + ' Step advances the nonzero ideal division', await stepNo.innerText(), '1 / 3');

  await p.locator('[data-ideal="zero"]').click();
  await settle(p);
  equal(lang + ' returning to the zero ideal restores zero steps', await stepNo.innerText(), '0 / 0');
  equal(lang + ' returning to the zero ideal disables Step again', await stepButton.isDisabled(), true);

  for (const lens of ['math', 'model']) {
    await set(p, { lens, lambda: 1 });
    await settle(p);
    for (const selector of ['#hudBig', '#roPoly']) {
      const text = await p.locator(selector).innerText();
      check(lang + ' ' + lens + ' zero ideal renders mod (0) in ' + selector,
        text.includes('mod (0)') && !/÷\s*\(0\)/u.test(text), text);
    }
    const subtitle = await p.locator('#hudSub').innerText();
    check(lang + ' ' + lens + ' zero ideal says it folds nothing',
      subtitle.includes(english ? 'no nonzero divisor' : '没有非零除式') && subtitle.includes(noFold), subtitle);
  }
  equal(lang + ' zero ideal footer states that R = P', await formula.textContent(),
    'ℐ₀ = (0) · ℚ[X]/(0) ≅ ℚ[X] · R = P');

  await set(p, { scene: 'octarcon', divChoice: 'shifted', lens: 'math', lambda: 1 });
  await settle(p);
  const shifted = await formula.textContent();
  check(lang + ' shifted division footer shows q₊', shifted.includes('q₊'), shifted);

  await p.locator('[data-div="euclid"]').click();
  await settle(p);
  const euclid = await formula.textContent();
  check(lang + ' Euclidean footer shows N = q · d + r', euclid.includes('N = q · d + r'), euclid);
  const legend = await p.locator('#legend').innerText();
  check(lang + ' Euclidean legend gives quotient 8 and remainder 0', legend.includes('64 = 8 × 8') &&
    legend.includes(english ? 'Euclidean remainder 0' : '欧氏余数 0') && !legend.includes('56 = 7 × 8'), legend);

  await p.locator('[data-div="fractran"]').click();
  await set(p, { lambda: 0 });
  await settle(p);
  const fractran = await formula.textContent();
  check(lang + ' FRACTRAN footer shows D | N', fractran.includes('D | N'), fractran);
  const roKey = p.locator('#roKey');
  const fractranReadout = async () => {
    const { lambda, current: { fractran: { now, step } } } = await read(p);
    return [lambda, step, now, await stepNo.innerText(), await roKey.innerText()];
  };
  equal(lang + ' FRACTRAN starts at step 0 with N = 12 and quotient 2, remainder 0',
    await fractranReadout(), [0, 0, 12, '0 / 1', '2 · 0']);

  const transitionLabel = english ? /transition/i : /跃迁过渡/u;
  for (const lambda of [0.0000005, 0.5, 0.9999995]) {
    await set(p, { lambda });
    await settle(p);
    equal(lang + ' FRACTRAN keeps step 0 while the quotient and remainder preview the transition at λ=' + lambda,
      await fractranReadout(), [lambda, 0, 12, '0 / 1', '2 · 0 → 21 · 4']);
    const hud = await hudBig.innerText();
    check(lang + ' FRACTRAN HUD labels the transition at λ=' + lambda,
      transitionLabel.test(hud) && hud.includes('12 ↦ 130') && !/N\s*=\s*71\b/u.test(hud), hud);
  }

  await stepButton.click();
  await settle(p);
  equal(lang + ' FRACTRAN Step reaches λ = 1, N = 130 and quotient 21, remainder 4',
    await fractranReadout(), [1, 1, 130, '1 / 1', '21 · 4']);
  const halted = await hudBig.innerText();
  check(lang + ' FRACTRAN HUD shows the discrete halt at 130',
    halted.includes('130 = 21 × 6 + 4') && halted.includes('halt') && !transitionLabel.test(halted), halted);
  await stepButton.click();
  await settle(p);
  equal(lang + ' FRACTRAN Step keeps the halted state at N = 130',
    await fractranReadout(), [1, 1, 130, '1 / 1', '21 · 4']);
  await p.locator('#resetBtn').click();
  await settle(p);
  equal(lang + ' FRACTRAN Reset returns to step 0 and N = 12',
    await fractranReadout(), [0, 0, 12, '0 / 1', '2 · 0']);

  await set(p, { scene: 'quine', progChoice: '0,99,99', lambda: 0.5 });
  await settle(p);
  const preview = await p.locator('#roQuine').innerText();
  check(lang + ' Quine midpoint labels out − prog as the final outcome',
    (english ? /final out − prog/i : /终态 out − prog/).test(preview), preview);

  await set(p, { scene: 'quine', lens: 'model', lambda: 1 });
  await settle(p);
  const family = english ? /loader-first family \[0, d, b\]/ : /装载首字节族 \[0, d, b\]/;
  check(lang + ' uniqueness in the HUD is scoped to the loader-first family', family.test(await p.locator('#hudSub').innerText()));
  const quineCaption = chapter.slice(embeds[3].index, chapter.indexOf('\n:::', embeds[3].index + 1));
  check(lang + ' Quine figure caption scopes the loader-first family', /\[0, d, b\]/.test(quineCaption) &&
    (english ? /loader-first/i : /装载首字节族/).test(quineCaption));

  await set(p, { scene: 'ddc', seedChoice: 'honest', lens: 'math', lambda: 1 });
  await settle(p);
  const note = await p.locator('#roNote').innerText();
  const caption = chapter.slice(embeds[4].index, chapter.indexOf('\n:::', embeds[4].index + 1));
  const detection = english ? /detects and rejects \(64, 404\)/ : /检出并拒斥\s*\(64, 404\)/;
  check(lang + ' DDC note detects and rejects the original compiler', detection.test(note) &&
    (english ? /DDC does not rewrite it/ : /DDC 并不改写它/).test(note), note);
  check(lang + ' DDC figure caption describes detection and rejection',
    (english ? /detecting .* and rejecting/ : /检出.*拒斥/).test(caption), caption);
  equal(lang + ' honest DDC scene has an untouched test compiler and a different reference',
    fields((await read(p)).current.ddc, ['test', 'selfCompile', 'B2', 'diff', 'detected']),
    [[64, 404], [64, 404], [64, 0], [0, 404], true]);

  const readouts = await p.locator('#readouts').innerText();
  check(lang + ' DDC readouts use coordinate difference terminology',
    (english ? /coordinate difference/i : /坐标差/).test(readouts) && !/bitwise/i.test(readouts), readouts);
  await set(p, { scene: 'ddc', lens: 'model', seedChoice: 'clean', lambda: 1 });
  await settle(p);
  const clean = await p.locator('#hudSub').innerText();
  check(lang + ' clean DDC model HUD reports zero coordinate difference and no parasitic residue',
    clean.includes('(0, 0)') && (english ? /clean with no parasitic residue/ : /洁净无寄生余数/).test(clean) &&
    !(english ? /detects|detected|rejects/i : /检出|拒斥/).test(clean), clean);
}

async function lensChecks(p, lang) {
  const button = p.locator('#lensToggleBtn');
  const invariant = ['current', 'camera', 'lambda'];
  const normalizedAnchor = () => p.evaluate(() => {
    const lab = window.__QUOTIENT_REM_LAB__;
    const { lambda, stageFrame: { unit } } = lab.state;
    const origin = lab.project([0, 0, 0]);
    const anchor = lab.anchorPoint(lambda);
    return [(anchor.x - origin.x) / unit, (anchor.y - origin.y) / unit];
  });
  const sameAnchor = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-10;
  for (const [, scene] of CARDS) {
    await set(p, { scene, lens: 'math', lambda: 0.37 });
    await settle(p);
    const math = await read(p);
    const anchor = await normalizedAnchor();
    const initialHud = await p.locator('#hudSub').innerText();
    await button.click();
    await settle(p);
    const model = await read(p);
    equal(lang + ' ' + scene + ' activates model lens', [model.lens, await button.getAttribute('aria-pressed')], ['model', 'true']);
    equal(lang + ' ' + scene + ' model lens preserves camera, progress and numerical state',
      fields(model, invariant), fields(math, invariant));
    check(lang + ' ' + scene + ' model lens preserves the geometric anchor under refitting',
      sameAnchor(anchor, await normalizedAnchor()));
    check(lang + ' ' + scene + ' model lens changes explanatory copy', await p.locator('#hudSub').innerText() !== initialHud);
    await button.click();
    await settle(p);
    const restored = await read(p);
    equal(lang + ' ' + scene + ' restores math lens and state', [restored.lens, await button.getAttribute('aria-pressed'),
      ...fields(restored, invariant)], ['math', 'false', ...fields(math, invariant)]);
    check(lang + ' ' + scene + ' restored math lens preserves the geometric anchor',
      sameAnchor(anchor, await normalizedAnchor()));
  }
}

async function pointerChecks(p, lang) {
  const start = 0.18;
  const target = 0.34;
  await set(p, { scene: 'quine', progChoice: '0,99,99', lambda: start });
  await settle(p);
  const handle = p.locator('#stageHandle');
  await handle.scrollIntoViewIfNeeded();
  const { from, to } = await p.evaluate(([start, end]) => {
    const lab = window.__QUOTIENT_REM_LAB__;
    return { from: lab.anchorPoint(start), to: lab.anchorPoint(end) };
  }, [start, target]);
  const distance = Math.hypot(to.x - from.x, to.y - from.y);
  check(lang + ' quine handle has a visible drag path', await handle.isVisible() && distance > 20);
  const dx = 10 * (to.x - from.x) / distance;
  const dy = 10 * (to.y - from.y) / distance;
  await p.mouse.move(from.x + dx, from.y + dy);
  await p.mouse.down();
  try {
    check(lang + ' off-center pointer down grabs the ring', await handle.evaluate((el) => el.classList.contains('dragging')));
    equal(lang + ' off-center grab keeps initial progress', (await read(p)).lambda, start);
    await p.mouse.move(to.x + dx, to.y + dy, { steps: 5 });
    await settle(p);
    const dragged = await read(p);
    check(lang + ' off-center drag moves to the target progress', Math.abs(dragged.lambda - target) <= 0.01, String(dragged.lambda));
    const ring = await p.evaluate(() => window.__QUOTIENT_REM_LAB__.handleBox());
    check(lang + ' dragged ring preserves the grab offset', Math.hypot(ring.x - to.x, ring.y - to.y) < 3,
      inspect({ ring, to, dx, dy }));
  } finally {
    await p.mouse.up();
  }
  check(lang + ' pointer up releases the handle', await handle.evaluate((el) => !el.classList.contains('dragging')));
}

async function stillChecks(lang) {
  const endpoints = [
    (state) => state.current.prism.iterate === 14 && state.current.prism.residual < 0.002,
    (state) => isDeepStrictEqual(state.current.poly.working, ['9/4']),
    (state) => state.current.shift.folded === 7 && state.current.shift.remaining === 8,
    (state) => state.current.quine.finished && isDeepStrictEqual(state.current.quine.out, [0, 99, 99]),
    (state) => state.current.ddc.detected && isDeepStrictEqual(state.current.ddc.diff, [0, 404]) &&
      isDeepStrictEqual(state.current.ddc.B2, [64, 0]),
  ];
  for (const [i, [id, scene]] of CARDS.entries()) {
    const p = await openStill(T, BOOK, ID, id, lang);
    try {
      const state = await read(p);
      check(lang + ' printed still for ' + scene + ' shows its captioned result',
        state.scene === scene && state.lambda === 1 && !state.playing && endpoints[i](state));
    } finally {
      await p.context().close();
    }
  }
}

async function viewAndCardChecks(lang) {
  for (const [width, height, embed] of VIEWPORTS) {
    const prefix = lang + ' ' + width + '×' + height + (embed ? ' embedded' : '');
    const p = await T.open(BOOK, ID, '?lang=' + lang + (embed ? '&embed=1' : ''), {
      viewport: { width, height }, locale: lang === 'zh' ? 'zh-CN' : 'en-US',
    });
    try {
      await set(p, { lambda: 1 });
      await settle(p);
      const view = await stageView(p, '#stage');
      equal(prefix + ' stage, tour and strip layout', view?.layout, []);
      equal(prefix + ' stage title, controls and legend stay clear', view?.hud, []);
      equal(prefix + ' no horizontal overflow', await overflowX(p), 0);
      if (lang === 'en') equal(prefix + ' no visible CJK', await cjkLeftovers(p), []);
      if (width === 320) await modalKeyboardChecks(p, lang);
      if (width !== 1440) continue;

      equal(lang + ' five experiment cards in order', await p.locator('#presets [data-preset]').evaluateAll(
        (buttons) => buttons.map((button) => button.dataset.preset)), CARDS.map(([id]) => id));
      for (const [id, scene] of CARDS) {
        const card = p.locator('[data-preset="' + id + '"]');
        check(lang + ' card plays ' + id, await playsAfter(p, () => card.click(), () => window.__QUOTIENT_REM_LAB__.state,
          { timeout: 8000 }));
        equal(lang + ' card and scene activate ' + id, fields(await read(p), ['preset', 'scene']), [id, scene]);
        equal(lang + ' card and scene are pressed ' + id, [await card.getAttribute('aria-pressed'),
          await p.locator('#sceneChips [data-scene="' + scene + '"]').getAttribute('aria-pressed')], ['true', 'true']);
        if (lang === 'en') equal(id + ' no visible CJK', await cjkLeftovers(p), []);
      }
      const chapter = manuscript(lang, CHAPTER);
      await copyChecks(p, lang, chapter);
      await lensChecks(p, lang);
      await pointerChecks(p, lang);
      await evidenceChecks(p, lang, chapter);
    } finally {
      await p.context().close();
    }
  }
}

try {
  await goto(BOOK, ID, '?lang=en');
  await arithmeticChecks();
  for (const lang of ['zh', 'en']) {
    await viewAndCardChecks(lang);
    await stillChecks(lang);
  }
  await stageFirstChecks(T, BOOK, ID, { solid: true });
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console, page or request errors', T.errors, []);
  await T.finish();
}
