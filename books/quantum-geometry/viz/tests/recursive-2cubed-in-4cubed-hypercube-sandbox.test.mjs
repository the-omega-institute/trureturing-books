import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, overflowX, playsAfter, session, settle, stageFirstChecks,
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'recursive-2cubed-in-4cubed-hypercube-sandbox';
const CHAPTER = 'ch38-s24-classical-2cubed-in-quantum-4cubed-and-recursive-nesting';
const APPENDIX = 'appendix-a-s03-verbatim-ledger';
const ANCHOR = 'sec-ch38-classical-2cubed-in-quantum-4cubed-and-recursive-nesting';
const CARDS = [
  ['f2cubed-in-f4cubed-involution-bijection', 'bijection', /8 × 8.*4 × 4 × 4.*\(1, 5\).*\(5, 1\)/u],
  ['concentric-four-shell-8-24-24-8-explosion', 'shells', /8 \+ 24 \+ 24 \+ 8.*\(1, 1, 3\).*\(3, 3, 1\)/u],
  ['f4-quotient-1-plus-7-parallel-coset-worlds', 'cosets', /C₀₀₀.*η = 1.*1\/8/u],
  ['bidirectional-fractal-zoom-169-over-512', 'fractal', /4³.*8 \+ 56(?=.*L = 3)(?=.*169\/512)(?=.*343\/512)/u],
  ['u64-ten-generation-q3d3-slot-inspector', 'u64', /0x900410410410410D.*Q10.*s₉.*0x8/u],
];
const ETAS = ['-1', '0', '1/2', '1'];
const range = (size) => Array.from({ length: size }, (_, i) => i);
const lattice = [-3, -1, 1, 3];
const grid = (axis) => axis.flatMap((x) => axis.flatMap((y) => axis.map((z) => [x, y, z])));
const norm2 = (point) => point.reduce((sum, x) => sum + x ** 2, 0);
const hex = (value, width = 0) => '0x' + value.toString(16).toUpperCase().padStart(width, '0');
const CJK = /[\p{Script=Han}\u3000-\u303f\uff00-\uffef]/u;
const T = await session();
const { check, goto } = T;
const fields = (object, keys) => keys.map((key) => object[key]);
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const read = (page) => page.evaluate(() => window.__CUBE_2IN4_LAB__.state);
const cardButton = (page, id) => page.locator('#presets [data-preset="' + id + '"]');
const source = (relative) => readFileSync(new URL(relative, import.meta.url), 'utf8');
const bookFile = (lang, slug) => source('../../' + lang + '/' + slug + '.md');

function fraction(numerator, denominator) {
  const gcd = (a, b) => b === 0 ? Math.abs(a) : gcd(b, a % b);
  const divisor = gcd(numerator, denominator);
  return divisor === denominator ? String(numerator / divisor)
    : [numerator / divisor, denominator / divisor].join('/');
}

// Independently encode each axis as an ordered pair of binary digits. Squaring
// fixes 0 and 1 and interchanges the two non-real field elements.
function address(row, column) {
  const rows = row.toString(2).padStart(3, '0');
  const columns = column.toString(2).padStart(3, '0');
  const axes = [2, 1, 0].map((axis) => rows[axis] + columns[axis]);
  const coordinate = { '00': -1, '01': -3, '10': 3, '11': 1 };
  const element = { '00': '0', '01': 'ω', '10': 'ω²', '11': '1' };
  const x = axes.map((bits) => coordinate[bits]);
  return { x, f4: axes.map((bits) => element[bits]), norm2: norm2(x) };
}

function bijectionChecks(audit) {
  const addresses = range(64).map((slot) => address(Math.floor(slot / 8), slot % 8));
  const transpose = (slot) => (slot % 8) * 8 + Math.floor(slot / 8);
  const fixed = range(64).filter((slot) => transpose(slot) === slot);
  const pairs = range(64).filter((slot) => transpose(slot) > slot);
  const diagonal = fixed.reduce((mask, slot) => mask | (1n << BigInt(slot)), 0n);
  const square = { '0': '0', '1': '1', ω: 'ω²', 'ω²': 'ω' };
  equal('bijection oracle spans all 64 lattice points',
    addresses.map(({ x }) => x.join(',')).sort(), grid(lattice).map((x) => x.join(',')).sort());
  equal('bijection has 64 points, 8 diagonal fixed points and 28 transpose pairs',
    fields(audit, ['slots', 'distinct', 'onLattice', 'bijective', 'fixed', 'fixedAreDiagonal', 'offDiagonal', 'pairs']),
    [64, grid(lattice).length, true, true, fixed.length, true, 2 * pairs.length, pairs.length]);
  equal('bijection fixes precisely the inner eight corners', audit.fixedPoints, fixed.map((slot) => addresses[slot].x));
  equal('bijection transposition agrees with componentwise squaring',
    audit.equivariant, addresses.every(({ f4 }, slot) =>
      isDeepStrictEqual(f4.map((z) => square[z]), addresses[transpose(slot)].f4)));
  equal('bijection diagonal and off-diagonal mask constants',
    fields(audit, ['grMaskHex', 'qmMaskHex', 'grMatches', 'qmMatches']),
    [hex(diagonal, 16), hex((1n << 64n) - 1n - diagonal, 16), true, true]);
  equal('bijection witness (1,5) to (5,1) preserves norm² 11',
    [audit.witness.a, audit.witness.b, audit.witness.mirror, audit.witness.sameNorm],
    [[1, 5], [5, 1]].map(([row, column]) => ({
      slot: [row, column], b: row * 8 + column, ...address(row, column), shell: 1,
    })).concat([true, true]));
  equal('bijection witness coordinates are the published signed pair',
    [audit.witness.a.x, audit.witness.b.x, audit.witness.a.norm2], [[1, -1, -3], [1, -1, 3], 11]);
}

function shellChecks(audit) {
  const norms = [3, 11, 19, 27];
  const points = grid(lattice);
  const groups = norms.map((n) => points.filter((point) => norm2(point) === n));
  const complement = (point) => point.map((x) => ({ '-3': -1, '-1': -3, 1: 3, 3: 1 })[x]);
  const inversion = (point) => point.map((x) => fraction(9 * x, norm2(point)));
  const images = groups.map((group, shell) => {
    const inverted = group.map(inversion);
    const onGrid = inverted.filter((image) => image.every((x) => lattice.includes(Number(x))));
    return {
      shell, images: group.length, onGrid: onGrid.length, offGrid: group.length - onGrid.length,
      distinct: new Set(inverted.map((point) => point.join(','))).size,
      norm2: [fraction(81, norms[shell])],
      toShell: [...new Set(onGrid.map((point) => norms.indexOf(norm2(point.map(Number)))))],
    };
  });
  equal('shell counts and norms agree with the full grid', fields(audit, ['counts', 'norms', 'total', 'normFormula']),
    [groups.map((group) => group.length), norms, points.length, true]);
  equal('shell complement is a full-grid involution with reversed shells',
    fields(audit.cq, ['involution', 'swapsShells', 'swap', 'example']),
    [points.every((point) => isDeepStrictEqual(complement(complement(point)), point)),
      points.every((point) => norm2(point) + norm2(complement(point)) === 30),
      [[0, 3], [1, 2]], { from: [1, 1, 3], to: complement([1, 1, 3]), norm2: [11, 19] }]);
  equal('shell rational inversion swaps only corner shells and gives two off-grid spheres',
    fields(audit.i9, ['shells', 'cornerSwap', 'offGrid', 'spheres']),
    [images, true, [24, 24], ['81/11', '81/19']]);
  equal('shell rational inversion sends the two interior-shell witnesses to exact fractions',
    audit.i9.probes, { '1,1,3': inversion([1, 1, 3]), '1,3,3': inversion([1, 3, 3]) });
}

function cosetChecks(audits) {
  const groups = range(8).map((q) => range(64).filter((slot) => {
    const { x } = address(Math.floor(slot / 8), slot % 8);
    return x.reduce((sum, v, axis) => sum + (Math.abs(v) === 3 ? 2 ** axis : 0), 0) === q;
  }));
  const scores = ['15/8', '1', '9/16', '1/8'];
  for (const [i, eta] of ETAS.entries()) {
    const audit = audits[i];
    equal('cosets at η=' + eta + ' partition the slots by syndrome',
      audit.cosets.map(({ label, weight, zero, size, slots }) => [label, weight, zero, size, slots]),
      groups.map((slots, q) => {
        const label = q.toString(2).padStart(3, '0');
        return [label, label.replaceAll('0', '').length, q === 0, 8, slots];
      }));
    equal('cosets at η=' + eta + ' have one diagonal kernel and seven parallel cubes',
      fields(audit, ['count', 'kernel', 'kernelIsDiagonal', 'total', 'weights', 'cells']),
      [8, 8, true, 64, [1, 3, 3, 1], [8, 24, 24, 8]]);
    equal('cosets at η=' + eta + ' have the exact score and physical domain',
      fields(audit, ['eta', 'score', 'physical', 'probability', 'scoreAndFlips']),
      [eta, scores[i], i > 0, i > 0, '1']);
  }
}

function fractalChecks(audits) {
  for (const [depth, audit] of audits.entries()) {
    const total = 64 ** depth;
    // Sum paths by the position of the first absorbed generation.
    const determined = range(depth).reduce((sum, i) => sum + 56 ** i * 8 * 64 ** (depth - i - 1), 0);
    equal('fractal first-absorption counts at L=' + depth,
      fields(audit, ['L', 'detPaths', 'qmPaths', 'spinePaths', 'totalPaths', 'recursionAgrees']),
      [depth, ...[determined, total - determined, 8 ** depth, total].map(String), true]);
    const denominator = 8 ** depth;
    equal('fractal closed-form fractions at L=' + depth,
      fields(audit, ['muDet', 'muQm', 'pureSpine', 'sum', 'closedForm']),
      [fraction(denominator - 7 ** depth, denominator), fraction(7 ** depth, denominator),
        fraction(1, denominator), '1', true]);
  }
  equal('fractal L=3 publishes the square identity and all integer counts',
    fields(audits[3], ['muDet', 'muQm', 'pureSpine', 'square', 'detPaths', 'qmPaths', 'spinePaths', 'totalPaths']),
    ['169/512', '343/512', '1/512', '13²/8³', '86528', '175616', '512', '262144']);
  equal('fractal L=4 publishes the depth-four split', fields(audits[4], ['muDet', 'muQm']), ['1695/4096', '2401/4096']);
}

function wordChecks({ modeA, core, ddq, words }) {
  for (const [name, audit] of [['modeA', modeA], ['core', core], ['ddq', ddq], ...words.entries()]) {
    equal('u64 ' + name + ' has the disjoint 60-bit frame masks',
      fields(audit, ['q10', 'd10', 'disjoint60', 'masksBuilt']),
      ['0x0E38E38E38E38E38', '0x01C71C71C71C71C7', true, true]);
  }
  equal('u64 Mode A has the diagonal and transpose masks',
    fields(modeA, ['mode', 'gr', 'qm', 'grCount', 'qmCount', 'disjoint', 'cover', 'diagonal', 'pairs']),
    ['A', '0x8040201008040201', '0x7FBFDFEFF7FBFDFE', 8, 56, true, true, true, 28]);
  equal('u64 core and ddq names select the zero- and one-hit words', [core, ddq], words.slice(0, 2));
  for (const [q, audit] of words.entries()) {
    const slots = [0, 4, 4, 4, 4, 4, 4, 4, 4, 8 * q + 5];
    const hits = [3, 4, 5].filter((bit) => (8 * q & 2 ** bit) !== 0);
    equal('u64 Mode B slots and hits for s₉q=' + q,
      fields(audit, ['mode', 'header', 'slots', 'qMaskHex', 'hitBits', 'popcnt', 'allCore']),
      ['B', 9, slots, hex(BigInt(8 * q)), hits, hits.length, q === 0]);
  }
}

async function arithmeticChecks(page) {
  const data = await page.evaluate(({ etas, words }) => {
    const lab = window.__CUBE_2IN4_LAB__;
    return {
      bijection: lab.bijectionAudit(),
      shells: lab.shellsAudit(),
      cosets: etas.map((eta) => lab.cosetsAudit(eta)),
      fractals: Array.from({ length: 7 }, (_, depth) => lab.fractalAudit(depth)),
      u64: { core: lab.u64Audit('core'), ddq: lab.u64Audit('ddq'), modeA: lab.u64Audit('modeA'),
        words: words.map((word) => lab.u64Audit(word)) },
    };
  }, { etas: ETAS, words: range(8).map((q) => hex(0x9004104104104105n + BigInt(8 * q))) });
  bijectionChecks(data.bijection);
  shellChecks(data.shells);
  cosetChecks(data.cosets);
  fractalChecks(data.fractals);
  wordChecks(data.u64);
}

const playState = () => ({ playing: window.__CUBE_2IN4_LAB__.state.playing, t: Number(document.querySelector('#now').value) });
const options = (lang, viewport) => ({ locale: lang === 'zh' ? 'zh-CN' : 'en-US', viewport });

async function layoutChecks(page, prefix, lang) {
  equal(prefix + ' has zero horizontal overflow', await overflowX(page), 0);
  if (lang === 'en') equal(prefix + ' has zero visible CJK', await cjkLeftovers(page), []);
}

async function figureChecks(lang, id, scene, endpoint) {
  const query = '?lang=' + lang + '&preset=' + id + '&embed=1&figure=1';
  const page = await T.open(BOOK, ID, query, options(lang, { width: 920, height: 500 }));
  const prefix = lang + ' cited ' + scene;
  try {
    check(prefix + ' enters TRV.figure', await page.evaluate(() => window.TRV.figure));
    equal(prefix + ' opens paused at λ=1 on the cited card',
      fields(await read(page), ['preset', 'scene', 'lambda', 'playing']), [id, scene, 1, false]);
    const checkCaption = async (phase) => {
      for (const selector of ['#tourBody', '#presetNote']) {
        const text = await page.locator(selector).innerText();
        const qualifies = lang === 'en' && scene === 'fractal' && selector === '#tourBody'
          ? /4³.*8 \+ 56.*169\/512.*L = 3/u.test(text)
          : /λ\s*=\s*1/u.test(text) && endpoint.test(text);
        check(prefix + ' ' + selector + ' qualifies the endpoint ' + phase,
          qualifies, text);
      }
    };
    await layoutChecks(page, prefix, lang);
    await checkCaption('initially');
    check(prefix + ' advances after Play', await playsAfter(page, () => page.locator('#playBtn').click(),
      playState, { timeout: 8000 }));
    await checkCaption('during playback');
  } finally {
    await page.context().close();
  }
}

async function handleChecks(page, lang) {
  await page.evaluate(() => window.__CUBE_2IN4_LAB__.setState({ scene: 'bijection', lambda: 0.75 }));
  await settle(page);
  const handle = page.locator('#stageHandle');
  const start = await page.evaluate(() => window.__CUBE_2IN4_LAB__.handleBox());
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  try {
    check(lang + ' pointer press starts dragging', await handle.evaluate((el) => el.classList.contains('dragging')));
    // Use the projection frozen by the press and preserve the pointer's offset from the anchor.
    for (const expected of [0.5, 0.25]) {
      const [x, y] = await page.evaluate((target) => {
        const lab = window.__CUBE_2IN4_LAB__;
        const origin = lab.anchorPoint(0.75);
        const point = lab.anchorPoint(target);
        return [point.x - origin.x, point.y - origin.y];
      }, expected);
      await page.mouse.move(start.x + x, start.y + y, { steps: 4 });
      const { lambda, playing } = await read(page);
      check(lang + ' pointer drag reaches λ=' + expected, Math.abs(lambda - expected) <= 0.02 && !playing, String(lambda));
    }
  } finally {
    await page.mouse.up();
  }
  check(lang + ' pointer release ends dragging', await handle.evaluate((el) => !el.classList.contains('dragging')));
  await page.evaluate(() => window.__CUBE_2IN4_LAB__.setState({ lambda: 0.5 }));
  for (const [key, expected] of [['ArrowRight', 0.52], ['ArrowUp', 0.54], ['ArrowLeft', 0.52], ['ArrowDown', 0.5]]) {
    await handle.press(key);
    equal(lang + ' handle ' + key + ' changes λ', (await read(page)).lambda, expected);
  }
}

async function modalChecks(lang) {
  const page = await T.open(BOOK, ID, '?lang=' + lang, options(lang, { width: 320, height: 620 }));
  const prefix = lang + ' 320×620 drawer';
  try {
    await layoutChecks(page, prefix, lang);
    await page.locator('#infoBtn').focus();
    await page.keyboard.press('Enter');
    const dialog = page.locator('#drawer').getByRole('dialog');
    check(prefix + ' Enter opens the modal', await dialog.isVisible() && await dialog.getAttribute('aria-modal') === 'true');
    const focus = () => page.evaluate(() => {
      const app = document.querySelector('#app');
      return [document.activeElement.id, app.inert, app.getAttribute('aria-hidden')];
    });
    equal(prefix + ' starts on Close with an inert background', await focus(), ['drawerClose', true, 'true']);
    const last = dialog.locator('a[href], button, input, select, textarea, [tabindex]').filter({ visible: true }).last();
    await page.keyboard.press('Shift+Tab');
    check(prefix + ' Shift+Tab wraps to the last focusable', await last.evaluate((el) => document.activeElement === el));
    await page.keyboard.press('Tab');
    equal(prefix + ' Tab wraps to Close', await focus(), ['drawerClose', true, 'true']);
    await page.keyboard.press('Escape');
    check(prefix + ' Escape hides the modal', await dialog.isHidden());
    equal(prefix + ' Escape returns focus to the opener', await focus(), ['infoBtn', false, null]);
  } finally {
    await page.context().close();
  }
}

const CONTROLS = {
  bijection: [
    ['pairChips', 'pair', ['0-7', '2-2', '1-5'], 'pair', '#roBij',
      [/\(0,\s*7\)/u, /\(2,\s*2\)/u, /\(1,\s*5\).*11/u]],
  ],
  shells: [
    ['shellChips', 'shell', ['0', '1', '2', '3', 'all'], 'shellFilter'],
    ['invChips', 'inv', ['i9', 'cq'], 'inv', '#roShells', [/81\/11.*81\/19/u, /\(\+3,\s*\+3,\s*\+1\)/u]],
  ],
  cosets: [
    ['cosetChips', 'coset', ['0', '3', '7', 'all'], 'coset', '#roCosets', [/C₀₀₀/u, /C₀₁₁/u, /C₁₁₁/u, /8.*24.*24.*8/u]],
    ['walshChips', 'walsheta', ETAS, 'walshEta', '#roCosets', [/15\/8/u, /7η\/8 = 1\b/u, /9\/16/u, /1\/8/u]],
  ],
  fractal: [
    ['branchChips', 'branch', ['qm', 'out', 'ddd'], 'branch'],
    ['depthChips', 'depth', range(5), 'depth', '#roFractal', [/L = 0:/u, /L = 1:/u, /L = 2:/u, /169\/512/u, /1695\/4096/u]],
  ],
  u64: [
    ['wordChips', 'word', ['modeA', 'ddq', 'core'], 'word', '#roKey', [/^8 \+ 56$/u, /^0x8$/u, /^0x0$/u]],
  ],
};

async function sceneControls(page, prefix, lang, scene) {
  for (const [group, attribute, values, state, selector, patterns] of CONTROLS[scene]) {
    for (const [i, value] of values.entries()) {
      const button = page.locator('#' + group + ' [data-' + attribute + '="' + value + '"]');
      await button.click();
      await settle(page);
      equal(prefix + ' ' + group + ' selects ' + value,
        [(await read(page))[state], await button.getAttribute('aria-pressed')], [value, 'true']);
      if (selector) {
        const text = await page.locator(selector).innerText();
        check(prefix + ' ' + group + ' renders ' + value, patterns[i].test(text), text);
      }
      if (state === 'walshEta' && value === '-1') {
        const text = await page.locator('#roKeySub').innerText();
        check(prefix + ' negative η has a non-probability readout',
          (lang === 'zh' ? /不是概率/u : /not a probability/u).test(text), text);
      }
      if (state === 'word') {
        equal(prefix + ' ' + value + ' has the right q-bit availability',
          await page.locator('#qbitGrp button').evaluateAll((buttons) => buttons.map((b) => b.disabled)),
          Array(3).fill(value === 'modeA'));
      }
    }
  }
  if (scene === 'bijection') {
    const transpose = page.locator('#transposeBtn');
    for (const applied of [true, false]) {
      await transpose.click();
      await page.waitForFunction((target) => window.__CUBE_2IN4_LAB__.state.flipT === target, Number(applied));
      equal(prefix + ' transpose reaches ' + applied,
        [(await read(page)).transposed, await transpose.getAttribute('aria-pressed')], [applied, String(applied)]);
    }
  }
  if (scene === 'u64') {
    let mask = 0n;
    for (const bit of [3, 4, 5, 5, 4, 3]) {
      const button = page.locator('#qbitGrp [data-qbit="' + (bit - 3) + '"]');
      await button.click();
      await settle(page, 60);
      mask ^= 1n << BigInt(bit);
      const { s9q, u64 } = await read(page);
      equal(prefix + ' toggling bit ' + bit + ' gives ' + hex(mask),
        [s9q, u64.slots.at(-1), u64.qMaskHex, await button.getAttribute('aria-pressed'), await page.locator('#roKey').innerText()],
        [Number(mask >> 3n), Number(mask) + 5, hex(mask), String(Boolean(mask & (1n << BigInt(bit)))), hex(mask)]);
    }
  }
}

function lineParityChecks() {
  const lineCount = (lang, slug) => bookFile(lang, slug).trimEnd().split('\n').length;
  const zhChapter = lineCount('zh', CHAPTER);
  const zhAppendix = lineCount('zh', APPENDIX);
  equal('Chinese chapter line count', zhChapter, 219);
  equal('chapter has bilingual line parity', lineCount('en', CHAPTER), zhChapter);
  equal('appendix ledger has bilingual line parity', lineCount('en', APPENDIX), zhAppendix);
  check('appendix ledger has at least 186 lines', zhAppendix >= 186, 'got ' + zhAppendix);
}

async function evidenceChecks(page, lang) {
  const chapter = bookFile(lang, CHAPTER);
  const appendix = bookFile(lang, APPENDIX);
  if (lang === 'en') check('English chapter and ledger have zero CJK', !CJK.test(chapter + appendix));
  const embeds = [...chapter.matchAll(/\{\.viz src="([^"]+)"(?: preset="([^"]+)")?/g)];
  equal(lang + ' chapter embeds five cited cards and one full lab',
    embeds.map(([, id, preset]) => [id, preset]), [...CARDS.map(([id]) => [ID, id]), [ID, undefined]]);
  const ledgerRow = appendix.split('\n').find((line) => line.startsWith('| **A176**'));
  const cells = (ledgerRow ?? '').split('|').slice(1, -1);
  equal(lang + ' A176 has four cells', cells.length, 4);
  check(lang + ' A176 uses an inline-code slug and a section link in cell four',
    (cells[2] ?? '').includes('`' + ID + '`') && (cells[3] ?? '').includes('[§38.24](' + CHAPTER + '.md#' + ANCHOR + ')'));
  check(lang + ' A176 has zero direct visualization links', !/\]\([^)]*viz\//u.test(ledgerRow ?? ''));

  const entry = JSON.parse(source('../visualizations.json')).visualizations.find(({ id }) => id === ID);
  const lock = JSON.parse(source('../../../../trureturing.lock.json'));
  for (const kind of ['num', 'argued', 'model', 'open']) {
    equal(lang + ' basis has one ' + kind + ' box', await page.locator('#basis .lean.' + kind).count(), 1);
  }
  const basis = await page.locator('#basis .lean:has(a[data-lean-gid])').evaluateAll((boxes) => boxes.map((box) => {
    const link = box.querySelector('a[data-lean-gid]');
    const badge = box.querySelector('.ok');
    const probe = box.appendChild(document.createElement('span'));
    const expected = ['--tr-axiom-free', '--ok'].map((token) => {
      probe.style.color = 'var(' + token + ')';
      return getComputedStyle(probe).color;
    });
    probe.remove();
    return [link.dataset.leanGid, link.href, !!badge.querySelector('.af'), getComputedStyle(badge).color, expected];
  }));
  const chapterGids = [...chapter.matchAll(/\blean="([^"]+)"/g)].flatMap(([, gids]) => gids.split(',').map((gid) => gid.trim()));
  const gids = basis.map(([gid]) => gid);
  equal(lang + ' 22 distinct Lean anchors match the chapter and registry', [new Set(gids).size, entry.lean.map(({ gid }) => gid), [...gids].sort()],
    [22, gids, chapterGids.sort()]);
  check(lang + ' Lean citations have a concrete lock commit', /^[0-9a-f]{40}$/u.test(lock.commit));
  equal(lang + ' basis has eight blue axiom-free badges and fourteen green badges',
    basis.map(([, , af, color, [blue, green]]) => [af, color === (af ? blue : green), blue !== green]),
    [...Array(8).fill([true, true, true]), ...Array(14).fill([false, true, true])]);
  for (const [gid, href, af] of basis) {
    const declaration = lock.declarations[gid];
    check(lang + ' pinned theorem and axiom classification for ' + gid,
      href.startsWith('https://github.com/' + lock.repo + '/blob/' + lock.commit + '/') && declaration?.kind === 'theorem'
      && af === (Array.isArray(declaration?.axioms) && declaration.axioms.length === 0), href);
  }
  equal(lang + ' registry card order, theory and capture metadata',
    [entry.code, entry.status, entry.chapter, entry.section, entry.presets, entry.capture_lock, entry.theory[0][lang === 'en' ? 'href_en' : 'href']],
    ['OMEGA//CUBE-2IN4', 'live', 38, '38.24', CARDS.map(([id]) => id), 'links', '../' + lang + '/' + CHAPTER + '.html#' + ANCHOR]);
  const titles = await page.locator('#presets [data-preset] .cn.' + lang).allTextContents();
  const registered = entry.presets.map((id) => entry.preset_titles[id][lang]);
  equal(lang + ' registry titles read like the card titles',
    registered, titles);
  if (lang === 'en') check('English registry metadata has zero CJK', !CJK.test([
    entry.title_en, entry.summary_en, entry.theory[0].label_en, ...registered,
  ].join(' ')));
}

async function labChecks(lang) {
  const page = await T.open(BOOK, ID, '?lang=' + lang, options(lang));
  try {
    await handleChecks(page, lang);
    for (const [id, scene] of CARDS) {
      const button = cardButton(page, id);
      check(lang + ' ' + scene + ' plays after selecting its card',
        await playsAfter(page, () => button.click(), playState, { timeout: 8000 }));
      equal(lang + ' ' + scene + ' selects the matching card',
        [...fields(await read(page), ['preset', 'scene']), await button.getAttribute('aria-pressed')],
        [id, scene, 'true']);
      for (const lens of ['alg', 'phys']) {
        const lensButton = page.locator('#lensToggleBtn');
        if ((await read(page)).lens !== lens) await lensButton.click();
        const prefix = lang + ' ' + scene + ' ' + lens;
        equal(prefix + ' selects the lens without switching scenes', [...fields(await read(page), ['scene', 'lens']),
          await lensButton.getAttribute('aria-pressed')], [scene, lens, String(lens === 'phys')]);
        await sceneControls(page, prefix, lang, scene);
        await layoutChecks(page, prefix, lang);
      }
    }
    await evidenceChecks(page, lang);
  } finally {
    await page.context().close();
  }
}

try {
  lineParityChecks();
  await stageFirstChecks(T, BOOK, ID, { solid: true });
  await goto(BOOK, ID, '?lang=en');
  await arithmeticChecks(T.page);
  for (const lang of ['zh', 'en']) {
    await labChecks(lang);
    await modalChecks(lang);
    for (const card of CARDS) await figureChecks(lang, ...card);
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console, page or request errors', T.errors, []);
  await T.finish();
}
