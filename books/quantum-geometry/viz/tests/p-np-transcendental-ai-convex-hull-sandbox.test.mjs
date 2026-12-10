import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, overflowX, playsAfter, session, settle, stageFirstChecks, stageView,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'p-np-transcendental-ai-convex-hull-sandbox';
const CHAPTER = 'ch37-s04-p-np-transcendental-origin-and-ai-convex-hull-breakthrough';
const CARDS = [
  ['scrambled-np-table-vs-origin-6step-lock', 'pnp'],
  ['algebraic-polynomial-roots-vs-transcendental-theta-star', 'transcend'],
  ['softmax-convex-hull-cage-zero-gram-volume', 'convex'],
  ['nonabelian-cross-product-orthogonal-creation', 'cross'],
  ['firsthand-curvature-anomaly-to-new-axiom-synthesis', 'synthesis'],
];
const TABLES = [[37, 19, 41], [5, 63, 13], [29, 34, 54], [1, 1, 63]];
const ANCHORS = [[1, 0, 0], [0, 2, 0], [2, 1, 0]];
const WEIGHTS = [2, 3, 5];
const HULL_NUMERATORS = ANCHORS[0].map((_, axis) =>
  ANCHORS.reduce((total, vertex, i) => total + WEIGHTS[i] * vertex[axis], 0));
const END = HULL_NUMERATORS.map((value) => value / 10);
const CROSS_PAIRS = [
  [ANCHORS[0], ANCHORS[1]], [ANCHORS[1], ANCHORS[0]],
  [[1, 0, 0], [0, 1, 0]], [[1, 0, 0], [2, 0, 0]],
];
const dot = (u, v) => u.reduce((sum, x, i) => sum + x * v[i], 0);
const cross = ([x, y, z], [a, b, c]) => [y * c - z * b, z * a - x * c, x * b - y * a];
const sub = (u, v) => u.map((value, i) => value - v[i]);
const cubic = (x) => x ** 3 + 5 * x ** 2 + 12 * x - 12;

const T = await session();
const { page, check, goto } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const read = (p) => p.evaluate(() => window.PNP_CREATION_DEBUG.state);
const set = (p, state) => p.evaluate((state) => window.PNP_CREATION_DEBUG.setState(state), state);
const fields = (object, keys) => keys.map((key) => object[key]);

async function arithmeticChecks() {
  const sample = await page.evaluate(({ tables, pairs }) => {
    const debug = window.PNP_CREATION_DEBUG;
    return {
      tables: tables.map(([a, b]) => debug.scrambledTableAudit(a, b)),
      pade: debug.padeCubicRationalRootAudit(),
      hull: debug.softmaxConvexHullAudit('1/5', '3/10', '1/2'),
      cross: pairs.map(([u, v]) => debug.orthogonalCrossCreationAudit(u.map(String), v.map(String))),
      synthesis: debug.synthesisAudit(),
    };
  }, { tables: TABLES, pairs: CROSS_PAIRS });

  for (const [i, [a, b, target]] of TABLES.entries()) {
    const row = sample.tables[i];
    const residues = Array.from({ length: 64 }, (_, w) => (a * w + b) % 64);
    const zeros = [...residues.keys()].filter((w) => residues[w] === 0);
    const intervals = Array.from({ length: 7 }, (_, depth) => {
      const width = 64 / 2 ** depth;
      const lo = Math.floor(target / width) * width;
      return [lo, lo + width];
    });
    equal('table ' + target + ' permutation and unique zero', [row.residues, row.zeros, row.uniqueTarget],
      [residues, zeros, target]);
    equal('table ' + target + ' scan and address costs',
      fields(row, ['blindSteps', 'worstCaseSteps', 'originGeodesicSteps', 'viaInverse']),
      [target + 1, 64, 6, target]);
    equal('table ' + target + ' address trace and bits', [row.traceIntervals, row.bits],
      [intervals, target.toString(2).padStart(6, '0')]);
    equal('table ' + target + ' low-bit lifts', row.henselLifts,
      Array.from({ length: 6 }, (_, k) => target % (2 ** (k + 1))));
  }
  equal('table 41 published trace', sample.tables[0].traceIntervals,
    [[0, 64], [32, 64], [32, 48], [40, 48], [40, 44], [40, 42], [41, 42]]);
  equal('table 41 Grover first peak occurs after six iterations', sample.tables[0].groverOptimalIterations, 6);
  check('table 41 Grover first-peak success probability',
    Math.abs(sample.tables[0].groverSuccess - Math.sin(13 * Math.asin(1 / 8)) ** 2) < 1e-12,
    String(sample.tables[0].groverSuccess));

  const { pade, hull, synthesis } = sample;
  const divisors = Array.from({ length: 25 }, (_, i) => i - 12).filter((n) => n && 12 % n === 0);
  const values = divisors.map(cubic);
  equal('Padé cubic divisors and independent evaluations', [pade.divisors, pade.values], [divisors, values]);
  equal('Padé cubic published evaluations', pade.values, [-1164, -120, -44, -30, -24, -20, 6, 40, 96, 180, 456, 2580]);
  equal('Padé cubic excludes rational roots and has minimum absolute value 6',
    [pade.hasRationalRoot, pade.minAbsValue], [false, 6]);
  const [p, q] = [17n, 23n];
  const numerator = p ** 3n + 5n * p ** 2n * q + 12n * p * q ** 2n - 12n * q ** 3n;
  const clearedPade = (12n * q ** 2n + p ** 2n) * p - (12n * q ** 2n - 5n * p ** 2n) * q;
  equal('Padé identity by clearing the denominator at 17/23',
    [pade.padeIdentity, String(clearedPade)], [true, String(numerator)]);
  equal('Padé cubic convergent 17/23 has the exact published residual',
    pade.convergents.find(({ text }) => text === '17/23')?.value, `${numerator}/${q ** 3n}`);
  check('the real cubic root is distinct from the cosine fixed point',
    Math.abs(cubic(pade.realRoot)) < 1e-12 && Math.abs(Math.cos(pade.thetaStar) - pade.thetaStar) < 1e-12
    && pade.thetaStar - pade.realRoot > 0.00018 && pade.thetaStar - pade.realRoot < 0.00020);

  equal('convex combination and planar point', fields(hull, ['point', 'pointF', 'weightsValid', 'weightSum', 'zIsZero']),
    [['6/5', '11/10', '0'], END, true, '1', true]);
  equal('hull ceiling at the reference weights', fields(hull, ['hyperplaneSum', 'ceilingFormula', 'withinCeiling3']),
    ['23/10', END[0] + END[1] < 3, true]);
  const hullTriple = dot(cross(...ANCHORS.slice(0, 2)), HULL_NUMERATORS) / 10;
  equal('coplanar vectors have zero signed volume and both Gram determinants vanish',
    fields(hull, ['tripleProduct', 'euclideanGramDet', 'normalizedBargmannGram']), [String(hullTriple), String(hullTriple ** 2), '0']);

  for (const [i, [u, v]] of CROSS_PAIRS.entries()) {
    const e = cross(u, v);
    const triple = dot(e, e);
    const row = sample.cross[i];
    equal('cross case ' + i + ' components, sign and perpendicularity',
      fields(row, ['eNew', 'reversed', 'anticommutative', 'orthogonalToU', 'orthogonalToV']),
      [e.map(String), cross(v, u).map(String), true, dot(u, e) === 0, dot(v, e) === 0]);
    equal('cross case ' + i + ' Euclidean and normalized Gram determinants',
      fields(row, ['tripleProduct', 'euclideanGramDet', 'normalizedBargmannGram', 'degenerate']),
      [String(triple), String(triple ** 2), triple === 0 ? '0' : '1', triple === 0]);
  }

  // Coordinates in fifths make the unit-sphere and orthogonality checks exact.
  const sphere = [[4, 0, 3], [0, 4, 3], [-4, 0, 3]];
  const midpoint = sphere[0].map((value, axis) => (value + sphere[2][axis]) / 2);
  const axis = sub([0, 0, 5], midpoint);
  const legs = [sub(sphere[0], sphere[1]), sub(sphere[2], sphere[1])];
  equal('sphere anchors, chord midpoint and the polar height gap',
    fields(synthesis, ['anchorsOnSphere', 'midpoint', 'deltaZ']),
    [sphere.every((v) => dot(v, v) === 25), ['0', '0', midpoint[2] + '/5'], axis[2] + '/5']);
  equal('orthogonal legs and new axis give normalized Gram determinant one',
    fields(synthesis, ['legsOrthogonal', 'axisOrthogonal', 'normalizedBargmannGram']),
    [dot(...legs) === 0, legs.every((leg) => dot(axis, leg) === 0), '1']);
}

async function leanStatementChecks(p, lang, container) {
  const prefix = lang + ' ' + container;
  const boxes = p.locator(container + ' .lean:not(.num):not(.argued):not(.model):not(.open)');
  const statements = await boxes.evaluateAll((elements) => elements.map((box) => ({
    gid: box.querySelector('a[data-lean-gid]')?.dataset.leanGid,
    text: box.textContent,
  })));
  equal(prefix + ' has thirteen plain Lean boxes', statements.length, 13);
  const commentary = /(?:\(NUM\)|\(MODEL\)|卡\s*[1-5]|\bcards?\s*[1-5]\b|Softmax|蛛网|cobweb|条带|strip plot|本书把|The book reads)/iu;
  for (const { gid, text } of statements) {
    check(prefix + ' plain Lean box has no card commentary: ' + gid, !commentary.test(text));
  }
  const escape = boxes.filter({ has: p.locator('a[data-lean-gid$=".finite_layer_projection_escape"]') });
  const hypothesis = await escape.locator('.' + lang).textContent();
  const completeSpace = lang === 'zh' ? /完备内积/u : /complete inner-product/iu;
  const missing = [/\bCompleteSpace V\b/u, /\bRCLike\b/u, completeSpace]
    .filter((pattern) => !pattern.test(hypothesis));
  check(prefix + ' finite_layer_projection_escape states the complete-space hypothesis',
    missing.length === 0, 'missing ' + missing.join(', '));
}

async function evidenceChecks(p, lang) {
  const text = readFileSync(new URL('../../' + lang + '/' + CHAPTER + '.md', import.meta.url), 'utf8');
  const gids = new Set([...text.matchAll(/\blean="([^"]+)"/g)].flatMap(([, value]) => value.split(',')));
  const basis = await p.locator('#basis a[data-lean-gid]').evaluateAll((links) => links.map((a) => {
    const badge = a.closest('.lean').querySelector('.ok');
    return { gid: a.dataset.leanGid, href: a.href, color: badge && getComputedStyle(badge).color,
      hasOk: Boolean(badge && badge.textContent.includes('LEAN ✓')),
      visible: Boolean(badge && getComputedStyle(badge).display !== 'none'
        && getComputedStyle(badge).visibility !== 'hidden' && badge.getBoundingClientRect().width > 0),
      axiomFree: Boolean(badge?.querySelector('.af')) };
  }));
  equal(lang + ' basis has thirteen distinct Lean GIDs', new Set(basis.map(({ gid }) => gid)).size, 13);
  for (const { gid, href, hasOk, visible } of basis) {
    check(lang + ' renders visible LEAN ✓ for ' + gid, hasOk && visible);
    check(lang + ' chapter cites ' + gid, gids.has(gid));
    check(lang + ' Lean link has a frozen permalink for ' + gid, /\/blob\/[0-9a-f]{40}\//.test(href));
  }
  const count = (axiomFree) => basis.filter((badge) => badge.axiomFree === axiomFree);
  const palette = await p.evaluate(() => {
    const probe = document.body.appendChild(document.createElement('span'));
    const colors = ['--tr-axiom-free', '--ok'].map((token) => {
      probe.style.color = 'var(' + token + ')';
      return getComputedStyle(probe).color;
    });
    probe.remove();
    return colors;
  });
  check(lang + ' uses separate blue and green badge colors', palette[0] !== palette[1], palette.join(' / '));
  equal(lang + ' basis badge colors in 3 axiom-free and 10 other Lean links',
    [count(true).map(({ color }) => color), count(false).map(({ color }) => color)],
    [Array(3).fill(palette[0]), Array(10).fill(palette[1])]);
  await leanStatementChecks(p, lang, '#basis');

  await p.locator('#infoBtn').click();
  check(lang + ' drawer opens', await p.locator('#drawer').isVisible());
  equal(lang + ' drawer repeats all basis GIDs', await p.locator('#drawer a[data-lean-gid]').evaluateAll(
    (links) => links.map((a) => a.dataset.leanGid)), basis.map(({ gid }) => gid));
  await leanStatementChecks(p, lang, '#drawerEvidence');
  if (lang === 'en') equal('English drawer has no CJK', await cjkLeftovers(p), []);
  await p.keyboard.press('Escape');
  check(lang + ' Escape closes drawer', await p.locator('#drawer').isHidden());
  await p.locator('#infoBtn').click();
  await p.locator('#drawerClose').click();
  check(lang + ' close button closes drawer', await p.locator('#drawer').isHidden());
}

async function modalKeyboardChecks(p, lang) {
  const prefix = lang + ' 320×620 modal';
  const drawer = p.locator('#drawer');
  const modalState = () => p.evaluate(() => {
    const drawer = document.querySelector('#drawer');
    const app = document.querySelector('#app');
    const active = document.activeElement;
    return { active: active?.id, inside: Boolean(active && drawer.contains(active)),
      outsideApp: Boolean(active && !app.contains(active)), inert: app.inert,
      ariaHidden: app.getAttribute('aria-hidden') };
  });
  await p.locator('#infoBtn').focus();
  await p.keyboard.press('Enter');
  check(prefix + ' opens as an aria-modal dialog', await drawer.isVisible()
    && await drawer.getByRole('dialog').getAttribute('aria-modal') === 'true');
  equal(prefix + ' focuses close and makes app inert', await modalState(),
    { active: 'drawerClose', inside: true, outsideApp: true, inert: true, ariaHidden: 'true' });

  // Compute the last reachable element from the rendered language, not hidden translations.
  const focusables = drawer.locator('a[href], button, input, select, textarea, [tabindex]').filter({ visible: true });
  const last = focusables.last();
  check(prefix + ' has a distinct last focusable', await focusables.count() > 1);
  await p.keyboard.press('Shift+Tab');
  const backward = await modalState();
  check(prefix + ' Shift+Tab wraps to the last visible focusable inside the drawer',
    backward.inside && backward.outsideApp && backward.active !== 'now'
    && await last.evaluate((el) => document.activeElement === el), JSON.stringify(backward));
  await last.focus();
  await p.keyboard.press('Tab');
  equal(prefix + ' Tab wraps to close', await modalState(),
    { active: 'drawerClose', inside: true, outsideApp: true, inert: true, ariaHidden: 'true' });
  await p.keyboard.press('Escape');
  check(prefix + ' Escape hides drawer', await drawer.isHidden());
  equal(prefix + ' Escape restores app and opener focus', await modalState(),
    { active: 'infoBtn', inside: false, outsideApp: false, inert: false, ariaHidden: null });
}

async function cardOneCopyChecks(p, lang) {
  const prefix = lang + ' card 1';
  await p.locator('[data-preset="' + CARDS[0][0] + '"]').click();
  await settle(p);
  const copy = await p.locator('#presetNote').innerText();
  const requirements = lang === 'zh' ? {
    drawer: [/黑盒盲查只握着这张表、不知 w\*/, /逐格查.*第 42 次/, /白盒模算术.*37⁻¹ ≡ 45/, /w\* = 41（二进制 101001）作为输入显式给出/, /6 步只计路由，不含找出 w\* 的代价/],
    card: [/只握着表的逐格盲查.*42 步/, /给定的目标地址 w\* = 41（101001/, /白盒.*37⁻¹ ≡ 45/, /用 6 步.*这 6 步不含只凭黑盒表找出 w\* 的代价/],
    note: [/盲查每步查一格/, /已给定的目标地址 w\*.*41 = 101001/, /白盒.*37⁻¹ ≡ 45/, /6 步不含只凭黑盒表找出 w\* 的代价/],
  } : {
    drawer: [/black-box scan holding only the table, without w\*/, /checks w = 0, 1, … in turn.*42nd check/, /white-box modular arithmetic.*37⁻¹ ≡ 45/, /w\* = 41 \(binary 101001\) is supplied as input/, /6 steps count routing only and exclude finding w\*/],
    card: [/blind scan holding only the table.*42 checks/, /supplied target address w\* = 41 \(101001/, /white-box inversion 37⁻¹ ≡ 45/, /in 6 steps.*6 steps exclude finding w\* from the black-box table alone/],
    note: [/scan checks one cell per step/, /supplied target address w\*.*41 = 101001/, /white-box inversion 37⁻¹ ≡ 45/, /6 steps exclude finding w\* from the black-box table alone/],
  };
  const countCopy = lang === 'zh' ? {
    tagline: [/默认逐格盲查 42 次.*最坏 64 次/u, /给定目标 w\*.*6 步/u],
    staleTagline: /逐格盲查 64 格/u,
    aria: [/盲查与给定 w\* 地址树的精确次数对比量子 √N 查询阶/u, /共线 u × v = 0 时为未归一 det G ≡ 0/u],
    staleAria: /盲查、√N 阶、地址树三种步数/u,
    grover: /标准首个成功峰迭代是 6 次/u,
    groverPlot: /Grover 首峰 6 次/u,
    groverBench: /Grover 首峰迭代 6 次.*0\.9966/u,
    title: [/精确步数.*盲查.*地址树/u, /量子\s*√N\s*阶/u],
    drawer: [/42（在所选表上是 w\* \+ 1）是盲查的精确次数/u, /6 是给定 w\* 后地址树的精确路由步数/u,
      /8 = √64.*量子查询的 √N 阶，不是精确步数/u],
  } : {
    tagline: [/42 blind checks by default.*64 worst-case/iu, /target w\* supplied.*6 steps/iu],
    staleTagline: /scans 64 cells blind/iu,
    aria: [/exact counts of the blind scan and supplied-w\* address tree against the quantum √N query scale/iu,
      /unnormalized det G ≡ 0 when collinear u × v = 0/iu],
    staleAria: /step counts of the blind scan, the √N order/iu,
    grover: /standard first-peak Grover count is 6 iterations/iu,
    groverPlot: /Grover first peak at N = 64: 6/iu,
    groverBench: /first-peak Grover count is 6 iterations.*0\.9966/iu,
    title: [/exact counts.*blind scan.*tree/iu, /quantum √N scale/u],
    drawer: [/42 \(w\* \+ 1 on the selected table\) is the exact number of blind checks/u,
      /6 is the exact number of routing steps.*given w\*/u,
      /8 = √64.*√N scale of quantum queries.*not an exact step count/u],
  };
  const matches = (area, content) => {
    const missing = requirements[area].filter((pattern) => !pattern.test(content));
    check(prefix + ' ' + area + ' separates scan, inversion and supplied-address routing',
      missing.length === 0, 'missing ' + missing.join(', '));
  };
  matches('card', copy);
  const note = await p.locator('#roNote').innerText();
  matches('note', note);
  check(prefix + ' readout names the standard first-peak Grover count', countCopy.grover.test(note), note);
  const tagline = await p.locator('.tagline').innerText();
  check(prefix + ' tagline distinguishes default and worst-case checks from supplied-address routing',
    countCopy.tagline.every((pattern) => pattern.test(tagline)) && !countCopy.staleTagline.test(tagline), tagline);
  const aria = await p.locator('#plot').getAttribute('aria-label');
  check(prefix + ' plot accessible label distinguishes exact counts, quantum scale and collinear determinant',
    countCopy.aria.every((pattern) => pattern.test(aria)) && !countCopy.staleAria.test(aria), aria);
  check(prefix + ' readout shows 42 total checks', /\/ 42\b/.test(await p.locator('#roScan').innerText()));
  check(prefix + ' readout shows six levels and target bits',
    /101001.*\/ 6\b/.test(await p.locator('#roTree').innerText()));
  const plotTitle = await p.locator('#plotTitle').innerText();
  check(prefix + ' plot title separates exact example counts from the quantum scale',
    countCopy.title.every((pattern) => pattern.test(plotTitle)), plotTitle);
  const plotMeta = await p.locator('#plotMeta').innerText();
  check(prefix + ' plot metadata shows the first-peak Grover count', countCopy.groverPlot.test(plotMeta), plotMeta);
  const benchmark = await p.locator('#basis .' + lang + ' [data-bench="pnp"]').innerText();
  check(prefix + ' benchmark shows the first-peak Grover count and probability',
    countCopy.groverBench.test(benchmark), benchmark);
  await p.locator('#infoBtn').click();
  const drawerItem = await p.locator('#drawer > .sheet > .' + lang + ' ol li').first().innerText();
  matches('drawer', drawerItem);
  const missingCounts = countCopy.drawer.filter((pattern) => !pattern.test(drawerItem));
  check(prefix + ' drawer distinguishes exact 42 and 6 from the √N scale',
    missingCounts.length === 0, 'missing ' + missingCounts.join(', '));
  await p.keyboard.press('Escape');
}

async function cardTwoBoundChecks(p, lang) {
  const prefix = lang + ' card 2';
  await p.locator('[data-preset="' + CARDS[1][0] + '"]').click();
  await settle(p);
  equal(prefix + ' default polynomial is the Padé cubic',
    await p.locator('[data-poly="p3"]').getAttribute('aria-pressed'), 'true');

  const hasIterateBound = (text) => text.includes('(sin 1)ⁿ⁻²(1 − θ*)')
    && text.includes('n ≥ 2') && !text.includes('(sin 1)ⁿ(1 − θ*)');
  const plotTitle = await p.locator('#plotTitle').innerText();
  check(prefix + ' #plotTitle uses the bound for the n-th iterate', hasIterateBound(plotTitle), plotTitle);
  const numCopy = p.locator('#basis .lean.num .' + lang);
  const num = await numCopy.innerText();
  check(prefix + ' NUM box uses the bound for the n-th iterate',
    await numCopy.isVisible() && hasIterateBound(num), num);
}

async function cardFourCollinearChecks(p, lang) {
  const prefix = lang + ' card 4';
  const quotient = 'det G / ‖u × v‖⁴';
  const title = p.locator('#plotTitle');
  const collinear = p.locator('#orderChips [data-order="collinear"]');
  const noncollinear = p.locator('#orderChips [data-order="c1c2"]');
  await p.locator('[data-preset="' + CARDS[3][0] + '"]').click();
  await settle(p);
  await set(p, { lambda: 1 });
  await settle(p);
  equal(prefix + ' default cross-product order', await noncollinear.getAttribute('aria-pressed'), 'true');
  check(prefix + ' noncollinear plot displays normalized quotient', (await title.innerText()).includes(quotient));

  await collinear.click();
  await set(p, { lambda: 1 });
  await settle(p);
  equal(prefix + ' collinear order is pressed', await collinear.getAttribute('aria-pressed'), 'true');
  const crossReadout = await p.locator('#roCross').innerText();
  check(prefix + ' collinear cross product vanishes', crossReadout.includes('c₁ × 2c₁ = (0, 0, 0)'), crossReadout);
  const collinearTitle = await title.innerText();
  const undefinedQuotient = lang === 'zh' ? /未归一 det G ≡ 0.*‖u × v‖⁴ 商未定义/u
    : /unnormalized det G ≡ 0.*quotient by ‖u × v‖⁴ undefined/iu;
  check(prefix + ' collinear plot title states the quotient is undefined',
    undefinedQuotient.test(collinearTitle) && !collinearTitle.includes(quotient), collinearTitle);
  const meta = await p.locator('#plotMeta').innerText();
  check(prefix + ' collinear plot metadata states zero cross-product norm', meta.includes('‖u × v‖ = 0'), meta);

  await noncollinear.click();
  await settle(p);
  check(prefix + ' switching back restores the normalized quotient', (await title.innerText()).includes(quotient));
}

async function geometryChecks(p, lang) {
  const handle = p.locator('#stageHandle');
  const lens = p.locator('#lensToggleBtn');
  const seek = (lambda) => set(p, { scene: 'convex', weightChoice: '1/5,3/10,1/2', lambda });
  for (const lambda of [0, 0.5, 1]) {
    await seek(lambda);
    const { activePoints } = await read(p);
    const expected = [...ANCHORS, ANCHORS[0].map((v, i) => (1 - lambda) * v + lambda * END[i])];
    const points = fields(activePoints, ['c1', 'c2', 'c3', 'convexPoint']);
    for (const [i, name] of ['c1', 'c2', 'c3', 'convexPoint'].entries()) {
      const point = points[i];
      const residual = Math.hypot(...sub(point, expected[i]));
      check(lang + ' ' + name + ' lies at its expected planar coordinate at λ=' + lambda,
        point.length === 3 && point[2] === 0 && residual < 1e-9, 'residual ' + residual);
    }
  }

  const before = await read(p);
  await lens.click();
  const after = await read(p);
  equal(lang + ' AI lens changes the reading without changing the geometry',
    [after.lens, await lens.getAttribute('aria-pressed'), after.scene, after.lambda, after.activePoints],
    ['ai', 'true', before.scene, before.lambda, before.activePoints]);
  if (lang === 'en') equal('English AI lens has no CJK', await cjkLeftovers(p), []);
  await lens.click();
  equal(lang + ' math lens returns', [(await read(p)).lens, await lens.getAttribute('aria-pressed')], ['math', 'false']);

  // Use the projected endpoints for a real pointer drag across the convex segment.
  await seek(0.25);
  await settle(p);
  await handle.scrollIntoViewIfNeeded({ timeout: 5000 });
  const destination = await handle.boundingBox();
  await seek(0.75);
  await settle(p);
  const origin = await handle.boundingBox();
  check(lang + ' stage drag endpoints are visible', Boolean(destination && origin));
  if (destination && origin) {
    const center = (box) => [box.x + box.width / 2, box.y + box.height / 2];
    const start = center(origin);
    const delta = sub(center(destination), start);
    const distance = Math.hypot(...delta);
    check(lang + ' projected rail has a measurable delta', distance > 20, 'pixels ' + distance);
    const offset = delta.map((d) => 10 * d / distance);
    const grab = start.map((v, i) => v + offset[i]);

    // Capture the actual pointer identity so fractional moves reach the captured handle.
    await handle.evaluate((el) => {
      el.addEventListener('pointerdown', (event) => {
        el.dataset.testPointer = String(event.pointerId);
      }, { once: true });
    });
    await p.mouse.move(...grab);
    await p.mouse.down();
    check(lang + ' off-center press begins handle drag', await handle.evaluate(
      (el) => el.classList.contains('dragging')));
    equal(lang + ' off-center press preserves λ', (await read(p)).lambda, 0.75);
    const microMove = (fraction) => handle.evaluate((el, { grab, offset, fraction }) => {
      el.dispatchEvent(new PointerEvent('pointermove', {
        bubbles: true, pointerId: Number(el.dataset.testPointer),
        clientX: grab[0] + fraction * offset[0], clientY: grab[1] + fraction * offset[1],
      }));
    }, { grab, offset, fraction });
    await microMove(0);
    equal(lang + ' stationary off-center pointermove preserves λ', (await read(p)).lambda, 0.75);
    await microMove(0.025);
    equal(lang + ' 0.25px off-center pointermove preserves λ', (await read(p)).lambda, 0.75);
    // Move the pointer by the projected rail delta while retaining the 10px grab offset.
    await p.mouse.move(grab[0] + delta[0] / 2, grab[1] + delta[1] / 2, { steps: 3 });
    let lambda = (await read(p)).lambda;
    check(lang + ' half rail delta moves λ from 0.75 to approximately 0.50',
      Math.abs(lambda - 0.50) <= 0.02, 'λ = ' + lambda);
    await p.mouse.move(grab[0] + delta[0], grab[1] + delta[1], { steps: 3 });
    await p.mouse.up();
    lambda = (await read(p)).lambda;
    check(lang + ' full rail delta moves λ to approximately 0.25 with offset preserved',
      Math.abs(lambda - 0.25) <= 0.02, 'λ = ' + lambda);
  }
}

async function viewAndCardChecks(lang) {
  const label = (width, height, embed) => lang + ' ' + width + '×' + height + (embed ? ' embedded' : '');
  const locale = lang === 'zh' ? 'zh-CN' : 'en-US';
  for (const [width, height, embed] of [
    [1440, 900, false], [920, 640, true], [920, 500, true], [390, 844, false], [320, 620, false],
  ]) {
    const p = await T.open(BOOK, ID, '?lang=' + lang + (embed ? '&embed=1' : ''),
      { viewport: { width, height }, locale });
    const prefix = label(width, height, embed);
    try {
      await set(p, { lambda: 1 });
      await settle(p);
      const view = await stageView(p, '#stage');
      check(prefix + ' stage, tour and strip layout', view?.layout.length === 0, view?.layout.join(' | '));
      check(prefix + ' stage title, buttons and legend stay clear', view?.hud.length === 0, view?.hud.join(' | '));
      equal(prefix + ' has no horizontal overflow', await overflowX(p), 0);
      if (lang === 'en') equal(prefix + ' has no visible CJK', await cjkLeftovers(p), []);
      if (width === 320) await modalKeyboardChecks(p, lang);
      if (width === 1440) {
        equal(lang + ' five card IDs in order', await p.locator('#presets [data-preset]').evaluateAll(
          (buttons) => buttons.map((button) => button.dataset.preset)), CARDS.map(([id]) => id));
        for (const [id, scene] of CARDS) {
          const card = p.locator('[data-preset="' + id + '"]');
          check(lang + ' card plays: ' + id, await playsAfter(p, () => card.click(),
            () => window.PNP_CREATION_DEBUG.state, { timeout: 8000 }));
          equal(lang + ' active card and scene: ' + id, fields(await read(p), ['preset', 'scene']), [id, scene]);
          equal(lang + ' selected card is pressed: ' + id, await card.getAttribute('aria-pressed'), 'true');
          if (lang === 'en') equal(id + ' has no visible CJK', await cjkLeftovers(p), []);
        }
        await cardOneCopyChecks(p, lang);
        await cardTwoBoundChecks(p, lang);
        await cardFourCollinearChecks(p, lang);
        await geometryChecks(p, lang);
        await evidenceChecks(p, lang);
      }
    } finally {
      await p.context().close();
    }
  }
}

try {
  await goto(BOOK, ID, '?lang=en');
  await arithmeticChecks();
  for (const lang of ['zh', 'en']) await viewAndCardChecks(lang);
  await stageFirstChecks(T, BOOK, ID, { solid: true });
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console, page or request errors', T.errors, []);
  await T.finish();
}
