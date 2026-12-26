import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import { session, stageFirstChecks, until } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'rank-collapse-4096-sedenion-nullspace-mass-sandbox';
const CARDS = [
  { id: 'sedenion-42-zero-divisor-grid', step: 0, subtitle: 'e₁ + e₁₀ · {rank} 12 · dim ker 4' },
  { id: 'tensor-4096-to-1728-and-512', step: 2, subtitle: '(Lₐ ∘ Lᵦ)⊗³ · {rank} 512' },
  { id: 'galois-trace-12-6-3-rank-stairs', step: 2, subtitle: 'Tr₁₆/₂⁽×³⁾ · {rank} 3 · dim ker 9' },
  { id: 'liouville-choi-64-8-1-duality', step: 2, subtitle: '𝒲₈ · T 1 / J 64' },
  { id: 'jet-nilpotent-rank-nullspace-mass', step: 2, subtitle: 'ℚ[η]/(η³) · {rank} Nη^2 = 1' },
];
const CHANNEL_RANKS = {
  identity: [64, 1], unitary: [64, 1], pinching: [8, 8],
  walsh: [1, 64], reset: [1, 8], selective: [1, 1],
};
const entry = readRegistry(resolveBook(BOOK)).visualizations.find(v => v.id === ID);
const { screen, font } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const state = () => page.evaluate(() => window.__VIZ_API__.getState());
const choose = (attribute, value) => page.locator('[data-' + attribute + '="' + value + '"]').click();
const readouts = () => page.locator('#readouts dd').allTextContents();
const zero = (vector) => vector.every((entry) => entry === 0);
const dot = (row, vector) => row.reduce((sum, entry, i) => sum + entry * vector[i], 0);
const apply = (matrix, vector) => matrix.map((row) => dot(row, vector));
const vector = (entries) => Array.from({ length: 16 }, (_, i) => entries[i] ?? 0);
const modeKey = ({ i, j, sign }) => [i, j, sign].join(',');

// Integer row operations over Q. Multiplying a row by a nonzero pivot preserves rank.
function exactRank(matrix) {
  const rows = matrix.map((row) => row.map(BigInt));
  let rank = 0;
  for (let col = 0; col < rows[0].length && rank < rows.length; col++) {
    const pivot = rows.findIndex((row, i) => i >= rank && row[col] !== 0n);
    if (pivot === -1) continue;
    [rows[rank], rows[pivot]] = [rows[pivot], rows[rank]];
    const leading = rows[rank][col];
    for (let i = rank + 1; i < rows.length; i++) {
      const factor = rows[i][col];
      if (!factor) continue;
      for (let j = col; j < rows[i].length; j++) {
        rows[i][j] = leading * rows[i][j] - factor * rows[rank][j];
      }
    }
    rank++;
  }
  return rank;
}

function fiberHistogram(matrix) {
  const masks = matrix.map((row) => row.reduce((mask, bit, i) => mask | (bit << i), 0));
  const counts = new Map();
  for (let x = 0; x < 4096; x++) {
    const image = masks.reduce((word, mask) => {
      let parity = 0;
      for (let bits = mask & x; bits; bits &= bits - 1) parity ^= 1;
      return (word << 1) | parity;
    }, 0);
    counts.set(image, (counts.get(image) || 0) + 1);
  }
  return [counts.size, [...new Set(counts.values())]];
}

async function exactChecks() {
  const { plus, minus, tensor, trace, liouville, jet, ledger } = await page.evaluate(() => {
    const api = window.__VIZ_API__;
    return {
      plus: api.getSedenionAudit(1), minus: api.getSedenionAudit(-1), tensor: api.getTensorAudit(),
      trace: api.getTraceAudit(), liouville: api.getLiouvilleAudit(), jet: api.getJetAudit(),
      ledger: api.getLedgerAudit(),
    };
  });
  equal('octonion rank census per sign', plus.octonionRankCounts, { plus: { 8: 16 }, minus: { 8: 16 } });
  equal('sedenion rank census per sign', plus.rankCounts, { plus: { 12: 42, 16: 22 }, minus: { 12: 42, 16: 22 } });
  for (const [sign, { dyads }] of [[1, plus], [-1, minus]]) {
    const independentlyComputed = { 12: 0, 16: 0 };
    let verified = 0;
    for (const mode of dyads) {
      const rank = exactRank(mode.matrix);
      independentlyComputed[rank] = (independentlyComputed[rank] || 0) + 1;
      if (mode.sign === sign && mode.rank === rank && mode.nullity === 16 - rank &&
          mode.kernel.length === mode.nullity && mode.kernel.every((basis) => zero(apply(mode.matrix, basis))) &&
          (!mode.kernel.length || exactRank(mode.kernel) === mode.nullity)) verified++;
    }
    equal('signed sedenion dyad ranks and kernel bases for sign ' + sign,
      [new Set(dyads.map(modeKey)).size, independentlyComputed, verified], [64, { 12: 42, 16: 22 }, 64]);
  }
  const modes = [...plus.dyads, ...minus.dyads];
  const byKey = new Map(modes.map((mode) => [modeKey(mode), mode]));
  const witness = plus.witness;
  equal('e1+e10 times e4-e15 is zero with a four-dimensional kernel basis',
    [witness.a, witness.b, witness.product, witness.kernel],
    [vector({ 1: 1, 10: 1 }), vector({ 4: 1, 15: -1 }), vector({}),
      [vector({ 4: 1, 15: -1 }), vector({ 5: 1, 14: 1 }), vector({ 6: 1, 13: -1 }), vector({ 7: 1, 12: 1 })]]);
  equal('witness kernel agrees with left multiplication and contains the right factor',
    [apply(byKey.get('1,2,1').matrix, witness.b), witness.kernel], [vector({}), byKey.get('1,2,1').kernel]);

  equal('tensor ranks and nullities in dimension 4096',
    [tensor.dimension, tensor.singleAxisRanks, tensor.ranks, tensor.nullities],
    [4096, [16, 12, 8], [4096, 1728, 512], [0, 2368, 3584]]);
  equal('ordered pairs have uniform left-composition rank eight',
    [tensor.pairCount, tensor.plusPairCount, tensor.compositionRanks], [336, 84, [8]]);
  const zeroPairs = new Set();
  for (const a of modes) {
    for (const b of modes) {
      if (zero(apply(a.matrix, b.vector))) zeroPairs.add(modeKey(a) + ' × ' + modeKey(b));
    }
  }
  const pairKeys = tensor.pairs.map(({ a, b }) => a.join(',') + ' × ' + b.join(','));
  equal('enumeration includes every ordered zero-product pair exactly once',
    [zeroPairs.size, pairKeys.length, new Set(pairKeys).size, pairKeys.every((key) => zeroPairs.has(key))],
    [336, 336, 336, true]);
  const mismatches = tensor.pairs.filter(({ a, b, composition, rank }) => {
    const left = byKey.get(a.join(','));
    const right = byKey.get(b.join(','));
    if (!left || !right) return true;
    const columns = right.matrix[0].map((_, j) => apply(left.matrix, right.matrix.map((row) => row[j])));
    return rank !== 8 || exactRank(columns) !== 8 ||
      !columns.every((column, j) => column.every((entry, i) => entry === composition[i][j]));
  }).map(({ a, b }) => [a, b]);
  equal('all 336 reported compositions agree with independent multiplication and rank', mismatches, []);
  equal('composed left multiplication survives on e3 and vanishes on the unit input',
    [tensor.witnessAtE3, tensor.annihilatedInputRank, tensor.kernelCubeDimension, tensor.rankOnKernelCube],
    [vector({ 6: -2, 13: -2 }), 0, 64, 0]);

  // For x⁴ = x + 1 the two field traces send the basis (1, x, x², x³) to these values.
  equal('Galois trace sends each polynomial basis element into its target subfield',
    [trace.basisImagesTo4, trace.basisImagesTo2], [[0, 1, 1, 7], [0, 0, 0, 1]]);
  equal('Galois trace ranks, nullities, and fibers',
    [trace.dimension, trace.ranks, trace.nullities, trace.fiberSizes], [12, [12, 6, 3], [0, 6, 9], [1, 64, 512]]);
  equal('trace matrices give uniform fibers across all 4096 inputs',
    trace.matrices.map(fiberHistogram), [[4096, [1]], [64, [64]], [8, [512]]]);
  equal('trace image and fiber recover the ledger size',
    [ledger.rank, ledger.nullity, ledger.imageSize, ledger.fiberSize, ledger.totalSize], [3, 9, 8, 512, 4096]);

  for (const [name, ranks] of Object.entries(CHANNEL_RANKS)) {
    const { T: transfer, J: choi, liouvilleRank, choiRank } = liouville.channels[name];
    equal(name + ' Liouville and Choi ranks', [liouvilleRank, choiRank], ranks);
    equal(name + ' reshuffling and independently computed ranks',
      [choi.every((row, u) => row.every((entry, v) => entry === transfer[(u % 8) * 8 + v % 8][(u >> 3) * 8 + (v >> 3)])),
        exactRank(transfer), exactRank(choi)], [true, ...ranks]);
  }

  equal('jet and three-axis tensor ranks and nullities',
    [jet.ranks, jet.nullities, jet.tensorRanks, jet.tensorNullities, jet.nilpotencyIndex],
    [[3, 2, 1, 0], [0, 1, 2, 3], [27, 8, 1, 0], [0, 19, 26, 27], 3]);
  equal('jet powers act on 1, eta and eta squared',
    jet.matrices.map((matrix) => [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((basis) => apply(matrix, basis))),
    [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, 1, 0], [0, 0, 1], [0, 0, 0]],
      [[0, 0, 1], [0, 0, 0], [0, 0, 0]], [[0, 0, 0], [0, 0, 0], [0, 0, 0]]]);
}

async function standaloneChecks(lang) {
  equal(lang + ' standalone starts on the exact sedenion witness',
    await page.evaluate(() => {
      const { lang, preset, i, j, sign, lens, step, playing } = window.__VIZ_API__.getState();
      return [lang, preset, i, j, sign, lens, step, playing];
    }), [lang, CARDS[0].id, 1, 2, 1, 'exact', 0, false]);
  equal(lang + ' standalone exposes the five cards in order',
    await page.locator('#presets [data-preset]').evaluateAll((buttons) => buttons.map((button) => button.dataset.preset)),
    CARDS.map(({ id }) => id));
  equal(lang + ' sedenion witness, census and octonion readouts', await readouts(), [
    '12 / 4', 'e₄ − e₁₅\ne₅ + e₁₄\ne₆ − e₁₃\ne₇ + e₁₂',
    lang === 'zh' ? '22 个秩 16 + 42 个秩 12' : '22 rank 16 + 42 rank 12',
    lang === 'zh' ? '𝕆₈ · 16/16 · 秩 8' : '𝕆₈ · 16/16 · rank 8', '(e₁ + e₁₀)(e₄ − e₁₅) = 0',
  ]);
  await choose('sign', -1);
  equal(lang + ' sign chip selects the negative dyad',
    [(await state()).sign, await page.locator('[data-sign="-1"]').getAttribute('aria-pressed')], [-1, 'true']);
  await page.locator('#row').selectOption('0');
  await page.locator('#column').selectOption('0');
  equal(lang + ' row and column controls select a full-rank dyad',
    [(await state()).i, (await state()).j, ...(await readouts()).slice(0, 2)], [0, 0, '16 / 0', '{0}']);
  await page.locator('#witness').click();
  equal(lang + ' witness control restores the signed kernel', (await readouts())[0], '12 / 4');

  await choose('preset', CARDS[1].id);
  equal(lang + ' preset button selects the tensor card', (await state()).preset, CARDS[1].id);
  for (const [step, value] of ['4096 / 0', '1728 / 2368', '512 / 3584', '0 / 64'].entries()) {
    await choose('step', step);
    equal(lang + ' tensor rank and nullity at step ' + step, [(await state()).step, (await readouts())[0]], [step, value]);
  }
  check(lang + ' tensor readout gives 336 pairs and composition rank eight',
    /^336 · (?:rank|秩)\(Lₐ ∘ Lᵦ\) = 8$/u.test((await readouts())[3]));

  await choose('preset', CARDS[2].id);
  for (const [step, value] of ['4096 × 1 = 4096', '64 × 64 = 4096', '8′ × 512 = 4096'].entries()) {
    await choose('step', step);
    equal(lang + ' trace fibers at step ' + step, (await readouts()).slice(0, 3),
      [value, '12 → 6 → 3 / 0 → 6 → 9', '1 → 64 → 512']);
  }
  await choose('preset', CARDS[3].id);
  for (const [channel, ranks] of Object.entries(CHANNEL_RANKS)) {
    await page.locator('#channel').selectOption(channel);
    equal(lang + ' channel selector updates ' + channel, [(await state()).channel, (await readouts())[0]],
      [channel, ranks.join(' / ')]);
  }
  await choose('preset', CARDS[4].id);
  for (const [step, value] of ['3 / 27', '2 / 8', '1 / 1', '0 / 0'].entries()) {
    await choose('step', step);
    equal(lang + ' jet readout at power ' + step, (await readouts()).slice(0, 3),
      [value, '[3, 2, 1, 0] → η³ = 0', '[27, 8, 1, 0]']);
  }
  await choose('lens', 'model');
  equal(lang + ' model lens keeps the exact ledger and adds a model interpretation',
    [(await state()).lens, await page.locator('[data-lens="model"]').getAttribute('aria-pressed'),
      ...(await readouts()).slice(-2)],
    ['model', 'true', '2³ × 2⁹ = 8′ × 512 = 4096', lang === 'zh'
      ? 'ker ⇝ 静质量 m₀ · 内禀自旋 · 引力曲率熵'
      : 'ker ⇝ rest mass m₀ · intrinsic spin · gravitational curvature entropy']);
  await choose('lens', 'exact');
  equal(lang + ' exact lens restores the four arithmetic readouts',
    [(await state()).lens, await page.locator('[data-lens="exact"]').getAttribute('aria-pressed'), (await readouts()).length],
    ['exact', 'true', 4]);
  await page.locator('#lam').fill('0.3333333333333333');
  equal(lang + ' progress slider selects the first jet power', [(await state()).step, (await readouts())[0]], [1, '2 / 8']);
  await page.locator('#rew').click();
  equal(lang + ' rewind returns to the identity jet', [(await state()).lambda, (await readouts())[0]], [0, '3 / 27']);
}

async function embeddedChecks(lang) {
  await page.setViewportSize({ width: 740, height: 620 });
  await T.goto(BOOK, ID, '?embed=1&lang=' + lang);
  await page.locator('#play').click();
  check(lang + ' embedded lab playback advances',
    await until(page, () => {
      const { playing, lambda } = window.__VIZ_API__.getState();
      return playing && lambda > 0 && lambda < 1;
    }));
  // A pointer click on a preset hands focus to the stage. Use the same focus for pausing.
  const scroll = await page.locator('#stage').evaluate((stage) => {
    stage.focus({ preventScroll: true });
    return [scrollX, scrollY];
  });
  await page.evaluate(() => {
    window.addEventListener('keydown', (event) => {
      window.spaceCanceled = event.key === ' ' && event.defaultPrevented;
    }, { once: true });
  });
  await page.keyboard.press('Space');
  const paused = await state();
  const after = await page.evaluate(async () => {
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const { playing, lambda } = window.__VIZ_API__.getState();
    return [playing, lambda, [scrollX, scrollY], window.spaceCanceled];
  });
  equal(lang + ' Space pauses the embedded demo without advancing or scrolling', after,
    [false, paused.lambda, scroll, true]);

  await page.setViewportSize({ width: 740, height: 500 });
  for (const { id, step, subtitle } of CARDS) {
    await T.goto(BOOK, ID, '?embed=1&preset=' + id + '&lang=' + lang);
    equal(lang + ' figure opens the cited scene and result ' + id,
      await page.evaluate(() => {
        const { preset, step, playing, lang } = window.__VIZ_API__.getState();
        return [preset, step, playing, lang, document.documentElement.dataset.figure,
          document.getElementById('stageSub').textContent];
      }), [id, step, false, lang, '1', subtitle.replace('{rank}', lang === 'zh' ? '秩' : 'rank')]);
  }
  await choose('tour', 'next');
  equal(lang + ' figure tour wraps to the first card', (await state()).preset, CARDS[0].id);
}

const external = new Set();
T.context.on('request', (request) => {
  // session() serves the shared Google Fonts stylesheet locally.
  if (new URL(request.url()).origin !== T.origin && request.url() !== font['google-fonts-css']) external.add(request.url());
});

async function shellChecks(lang) {
  const prefix = lang + ' standalone';
  const shell = await page.evaluate(keys => {
    const root = getComputedStyle(document.documentElement);
    const required = [
      '.app.lab#app > header.top', '.app.lab#app > aside.col.deck#rail', '.app.lab#app > main.center',
      '.app.lab#app > aside.col.side', '.app.lab#app > footer.rail',
      '.brand .crumb', '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.status .pill', '.status .pill:not(.hot)',
      '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets.presets.cards', '#presetNote',
      '#stage canvas.fill#cv', '#stage .scan', '#stage .vig', '#stage .bracket.tl', '#stage .bracket.tr',
      '#stage .bracket.bl', '#stage .bracket.br', '#stage .hud-tl .big', '#stage .hud-tl .sub',
      '#stage .hud-tr', '#stage .hud-bl', '#tour.tour [data-tour="prev"]', '#tour .what', '#tour [data-tour="next"]',
      'aside.col.side dl.ro#readouts', 'aside.col.side section.panel.sec#evidence',
      'footer.rail .transport', 'footer.rail .clock', 'footer.rail .keys'
    ];
    const all = selector => [...document.querySelectorAll(selector)];
    const boxes = all('aside.col.side #evidence .lean');
    const badges = { lean: 'LEAN ✓', frozen: 'FROZEN', num: 'NUM', model: 'MODEL', argued: 'ARGUED', open: 'OPEN' };
    return {
      tokens: Object.fromEntries(keys.map(key => [key, root.getPropertyValue('--tr-' + key).trim()])),
      missing: required.filter(selector => !document.querySelector(selector)),
      appChildCount: document.getElementById('app').childElementCount,
      center: all('main.center > *').map(el => el.id || el.className),
      cards: Object.fromEntries(all('#presets [data-preset]').map(el => [el.dataset.preset, {
        zh: el.querySelector('.cn.zh').textContent, en: el.querySelector('.cn.en').textContent
      }])),
      visible: boxes.some(box => {
        const r = box.getBoundingClientRect();
        return box.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && r.width > 0 && r.height > 0 &&
          box.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
      }),
      tiers: boxes.every(box => {
        const tier = box.classList[1] || 'lean';
        return box.classList.length <= 2 && Object.hasOwn(badges, tier) &&
          box.querySelector('.ok')?.textContent.trim() === badges[tier];
      }),
      gids: all('#evidence [data-lean-gid]').map(a => a.dataset.leanGid).sort(),
      opener: [!TRV.embed, all('[id="infoBtn"]').length, all('aside.col.side #evidence #infoBtn').length],
      forbidden: all('#palette, .tr-paper, #stage.is-expanded, #stageHandle').length
    };
  }, Object.keys(screen));
  equal(prefix + ' uses all 22 screen tokens', [Object.keys(shell.tokens).length, shell.tokens], [22, screen]);
  equal(prefix + ' has all shell components', shell.missing, []);
  equal(prefix + ' has exactly five direct children in #app', shell.appChildCount, 5);
  equal(prefix + ' stage and tour order', shell.center, ['stage', 'tour']);
  equal(prefix + ' bilingual preset titles match the registry', shell.cards, entry.preset_titles);
  equal(prefix + ' visible evidence with single-tier badges', [shell.visible, shell.tiers], [true, true]);
  equal(prefix + ' has 22 Lean links in evidence', shell.gids.length, 22);
  equal(prefix + ' lists the registered Lean links once', shell.gids, entry.lean.map(link => link.gid).sort());
  equal(prefix + ' has one theory button in Evidence', shell.opener, [true, 1, 1]);
  equal(prefix + ' has no palette or fullscreen override', shell.forbidden, 0);

  const drawer = page.locator('#drawer');
  const modalState = () => page.locator('#app').evaluate(app => [app.inert, app.getAttribute('aria-hidden'), document.activeElement.id]);
  check(prefix + ' starts with a hidden drawer', await drawer.evaluate(el => el.hidden));
  await page.locator('#infoBtn').click();
  const sheet = drawer.locator('.sheet[role="dialog"][aria-modal="true"][aria-labelledby="drawerTitle"]');
  check(prefix + ' shows the disclaimer', await sheet.isVisible() &&
    (await sheet.innerText()).includes(lang === 'zh' ? '不是证明' : 'not a proof'));
  check(prefix + ' centers the theory dialog on both axes', await sheet.evaluate(el => {
    const r = el.getBoundingClientRect();
    return Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 &&
      Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4 && r.width > 0 && r.width <= 760 + 2 && r.height > 0;
  }));
  equal(prefix + ' opens on Close with an inert background', await modalState(), [true, 'true', 'closeInfo']);
  equal(prefix + ' mirrors the evidence and links', await drawer.locator('.lean').allTextContents(),
    await page.locator('#evidence .lean').allTextContents());
  equal(prefix + ' has 22 Lean links in the drawer', await drawer.locator('[data-lean-gid]').count(), 22);
  equal(prefix + ' mirrors all Lean IDs', await drawer.locator('[data-lean-gid]').evaluateAll(links =>
    links.map(link => link.dataset.leanGid).sort()), shell.gids);
  equal(prefix + ' strips cloned IDs', await drawer.locator('#drawerEvidence [id]').count(), 0);
  equal(prefix + ' has no duplicate IDs', await page.locator('[id]').evaluateAll(nodes =>
    nodes.length - new Set(nodes.map(el => el.id)).size), 0);
  const last = sheet.locator(':is(a[href], button:enabled, input:enabled, select:enabled, textarea:enabled, [tabindex]):not([tabindex="-1"]):visible').last();
  await page.keyboard.press('Shift+Tab');
  check(prefix + ' Shift+Tab wraps to the last visible control', await last.evaluate(el => el === document.activeElement));
  await page.keyboard.press('Tab');
  equal(prefix + ' Tab wraps to Close', await modalState(), [true, 'true', 'closeInfo']);
  await page.keyboard.press('Escape');
  equal(prefix + ' Escape closes the dialog and restores focus', [await drawer.evaluate(el => el.hidden), ...await modalState()],
    [true, false, null, 'infoBtn']);
}

try {
  await stageFirstChecks(T, BOOK, ID, { solid: true });
  for (const lang of ['zh', 'en']) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await T.goto(BOOK, ID, '?lang=' + lang);
    await shellChecks(lang);
    if (lang === 'zh') await exactChecks();
    await standaloneChecks(lang);
    await embeddedChecks(lang);
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no unexpected external browser requests', [...external], []);
  equal('no browser console, page or HTTP errors', T.errors, []);
  await T.finish();
}
