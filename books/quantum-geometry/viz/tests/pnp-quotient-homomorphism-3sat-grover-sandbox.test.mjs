import { isDeepStrictEqual } from 'node:util';
import { readLock, readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import { cjkLeftovers, overflowX, playsAfter, session, settle, stageFirstChecks, until } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'pnp-quotient-homomorphism-3sat-grover-sandbox';
const PIN = readLock().commit;
const CARDS = [
  ['quotient-decoherence-asymmetry', 'quotient', /56.*8.*3.*42.*8/u, '1 vs 8/8'],
  ['det-vs-perm-phase-boundary', 'detperm', /det\(AB\) = −10.*perm\(AB\) = 130.*70/u, '−10 · 130'],
  ['3sat-32clause-landscape-42-21', 'sat', /21.*30\/32.*29\/32.*32\/32.*42/u, '21: 30/32'],
  ['classical-vs-grover-search', 'grover', /(?:43.*42|42.*43).*6.*0\.996/u, '0.996586'],
  ['p-vs-np-phase-diagram', 'phase', /OPEN.*\[3\.52, 4\.4898\].*32.*(?:16\/3.*42|42.*16\/3)/u, '≈ 0.522962'],
];
const PRESETS = CARDS.map(([id]) => id);
const KEPT = [0, 3, 12, 15, 48, 51, 60, 63];
const PEAK_FRACTION = String(133988401n ** 2n) + '/' + String(2n ** 54n);
const EXPECTATION = String(7n ** 32n) + '/' + String(2n ** 90n);
const T = await session();
const { check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const fields = (object, names) => names.map((name) => object[name]);
const state = (page) => page.evaluate(() => window.__VIZ_API__.getState());
const setState = (page, next) => page.evaluate((value) => window.__VIZ_API__.setState(value), next);
const data = (page, id, names) => page.locator(id).evaluate((el, keys) => keys.map((key) => el.dataset[key]), names);
const readout = (page, id) => page.locator(id).innerText();
const locale = (lang) => lang === 'zh' ? 'zh-CN' : 'en-US';

async function arithmeticChecks(page) {
  const { quotient, detperm, sat, grover64, grover4096, phase } = await page.evaluate(() => {
    const api = window.__VIZ_API__;
    return {
      quotient: [42, 21, 63].map((word) => api.quotientAudit(word)),
      detperm: api.detPermAudit(),
      sat: api.satAudit(),
      grover64: api.groverAudit(64, 6),
      grover4096: api.groverAudit(4096, 50),
      phase: api.phaseAudit(16 / 3),
    };
  });

  equal('Morton quotient keeps precisely the eight diagonal words', quotient[0].kept, KEPT);
  equal('Morton quotient partitions all 64 words into eight equal fibres',
    fields(quotient[0], ['keptCount', 'erased', 'identity', 'bijective', 'fibresOfEight']), [8, 56, true, true, true]);
  equal('Morton focus words distinguish verification from blind reconstruction',
    quotient.map((row) => fields(row, ['Q', 'R', 'verifySteps', 'tries'])), [[7, 0, 3, 8], [7, 7, 3, 8], [0, 7, 3, 1]]);
  equal('Pinching preserves exact diagonal and off-diagonal masses',
    quotient[0].pinch, { kept: '1/8', discarded: '7/8', sum: '1', sumIsOne: true, success: { eta1: '1/8', etaHalf: '9/16', eta0: '1' } });

  equal('Determinant multiplies exactly', detperm.det, { A: -2, B: 5, AB: -10, product: -10 });
  equal('Permanent of AB is 130 and the product of permanents is 70', detperm.perm, { A: 10, B: 7, AB: 130, product: 70 });
  equal('Row elimination preserves the determinant and changes the permanent from 10 to −2',
    fields(detperm.elimination, ['U', 'detU', 'permU', 'detInvariant']),
    [[['1', '2'], ['0', '-2']], '-2', '-2', true]);
  equal('Leibniz, Bareiss and Ryser agree on their respective sums',
    fields(detperm, ['detMultiplicative', 'permMultiplicative', 'bareissAgrees', 'ryserAgrees', 'parity']),
    [true, false, true, true, true]);

  equal('The 32 distinct three-variable clauses have a unique solution at 42',
    fields(sat, ['count', 'distinct', 'threeVars', 'unique', 'sat42', 'sat21']), [32, 32, true, [42], 32, 30]);
  equal('All six one-bit neighbours of 21 score 29',
    sat.neighbours21, [1, 2, 4, 8, 16, 32].map((bit) => [21 ^ bit, 29]));
  equal('Strict ascent from 7 stops at 21', await page.evaluate(() => window.__VIZ_API__.climb(7)), [7, 5, 21]);

  equal('Grover N=64 first peak is step 6 with the exact reduced probability',
    fields(grover64, ['N', 'tStar', 'aStar', 'Pfrac', 'PstarFrac', 'conserved', 'rising', 'classicalHit', 'treeSteps']),
    [64, 6, 133988401 * 2 ** 6, PEAK_FRACTION, PEAK_FRACTION, true, true, 43, 6]);
  check('Grover N=64 probability falls at step 7', Number(grover64.after) < Number(grover64.Pstar));
  equal('Grover N=4096 first peak is step 50 and step 12 stays below 0.15',
    fields(grover4096, ['N', 'tStar', 'P12below015', 'conserved', 'rising', 'classicalHit', 'treeSteps']),
    [4096, 50, true, true, true, 2731, 12]);
  check('Grover N=4096 probability falls at step 51', Number(grover4096.after) < Number(grover4096.Pstar));

  equal('At alpha 16/3 the 32-clause 3-SAT expectation is exactly 7³²/2⁹⁰',
    fields(phase, ['alpha', 'n', 'm', 'E3']), [16 / 3, 6, 32, EXPECTATION]);
  equal('The phase map distinguishes the random expectation, planted solution and XOR count',
    [...fields(phase.phi32, ['alpha', 'E3', 'belowOne', 'planted']), ...fields(phase.xor8, ['count', 'rank'])],
    ['16/3', EXPECTATION, true, 1, 8, 3]);
}

async function readoutChecks(page, lang) {
  await setState(page, { scene: 'quotient', qview: 'pinch', lambda: 1 });
  equal(lang + ' the grid lights exactly the eight diagonal words',
    (await page.locator('#grid64 .vi.on').allTextContents()).map(Number), KEPT);
  equal(lang + ' the grid dims the 56 off-diagonal words', await page.locator('#grid64 .dm').count(), 56);
  equal(lang + ' dephasing displays its exact endpoint', await readout(page, '#roKey'), '1 − 7η/8 = 1/8');
  equal(lang + ' quotient readout shows the focus and counts',
    await data(page, '#roQuot', ['word', 'q', 'r', 'verify', 'tries', 'kept', 'erased']), ['42', '111', '000', '3', '8', '8', '56']);
  equal(lang + ' determinant and permanent readout shows all endpoint values',
    await data(page, '#roDet', ['detA', 'detB', 'detAb', 'detProduct', 'permA', 'permAb', 'permProduct', 'permU']),
    ['-2', '5', '-10', '-10', '10', '130', '70', '-2']);
  const detText = await readout(page, '#roDet');
  check(lang + ' determinant and permanent readout shows equality and inequality',
    /det A = −2, B = 5, AB = −10 = −10.*perm A = 10, B = 7, AB = 130 ≠ 70/u.test(detText), detText);
  equal(lang + ' the SAT readout shows both benchmark scores and the clause count',
    await data(page, '#roSat', ['sat42', 'sat21', 'clauses', 'distinct']), ['32', '30', '32', '32']);
  const satText = await readout(page, '#roSat');
  check(lang + ' the SAT readout shows all six neighbour scores',
    /42: 32\/32 · 21: 30\/32 · .*29, 29, 29, 29, 29, 29/u.test(satText), satText);
  const groverText = await readout(page, '#roGrover');
  check(lang + ' Grover readout shows the exact N=64 peak fraction',
    groverText.includes('N = 64 · t* = 6 · P(t*) = ' + PEAK_FRACTION), groverText);

  await setState(page, { scene: 'phase', alpha: 16 / 3 });
  equal(lang + ' phase readout records the exact 32-clause expectation',
    await data(page, '#roPhase', ['alpha', 'm', 'e3', 'xor']), ['5.3333', '32', EXPECTATION, '8']);
  const phaseText = await readout(page, '#roPhase');
  check(lang + ' phase readout names the expectation and planted instance',
    /α = 5\.33 · m = 32.*Φ₃₂: 7³²\/2⁹⁰.*(?:植入解|planted) 1/u.test(phaseText), phaseText);
  equal(lang + ' phase key displays the rounded exact expectation', await readout(page, '#roKey'),
    '≈ ' + (7 ** 32 / 2 ** 90).toFixed(6));
}

async function playbackStepChecks(page, lang, mode, max) {
  const label = `${lang} ${mode} step slider`;
  const slider = page.locator('#stepField');
  await page.locator(`[data-gmode="${mode}"]`).click();
  await settle(page);
  await slider.press('End');
  await settle(page);
  equal(label + ' reaches its integer endpoint',
    [await slider.inputValue(), await readout(page, '#stepOut')], [String(max), String(max)]);
  await slider.press('Home');
  await settle(page);

  const watch = await slider.evaluateHandle((input) => {
    const output = document.querySelector('#stepOut');
    const play = document.querySelector('footer.rail #play');
    const controls = () => ({ value: input.valueAsNumber, shown: Number(output.value),
      focused: document.activeElement === input, playing: play.getAttribute('aria-pressed') === 'true' });
    const sample = () => {
      const { live } = window.__VIZ_API__.getState();
      return { completed: live.q ?? live.k ?? live.t, ...controls() };
    };
    const start = sample(), record = { start, advances: [], beforeArrow: null, sample };
    let rendered = start;
    const observer = new MutationObserver(() => {
      const next = sample();
      if (next.playing && next.completed > rendered.completed) record.advances.push(next);
      rendered = next;
    });
    observer.observe(output, { childList: true });
    // Capture the rendered step in the same key event that triggers the native range increment.
    const beforeArrow = () => { record.beforeArrow = { completed: rendered.completed, ...controls() }; };
    input.addEventListener('keydown', beforeArrow, { once: true });
    record.stop = () => { observer.disconnect(); input.removeEventListener('keydown', beforeArrow); };
    play.click();
    return record;
  });
  try {
    const advanced = await until(page, (record) => record.advances.length >= 2, watch);
    if (!check(label + ' advances during playback', advanced)) return;
    await page.keyboard.press('ArrowRight');
    await settle(page);
    const { start, advances, beforeArrow, afterArrow } = await watch.evaluate((record) => ({
      start: record.start, advances: record.advances, beforeArrow: record.beforeArrow, afterArrow: record.sample(),
    }));
    equal(label + ' starts at zero with keyboard focus', start,
      { completed: 0, value: 0, shown: 0, focused: true, playing: false });
    check(label + ' stays synchronized and focused across live advances', advances.every((frame) =>
      frame.focused && frame.value === frame.completed && frame.shown === frame.completed), JSON.stringify(advances));
    const next = beforeArrow?.completed + 1;
    check(label + ' ArrowRight advances by one completed step and pauses',
      beforeArrow?.playing && beforeArrow.focused && beforeArrow.value === beforeArrow.completed
      && beforeArrow.shown === beforeArrow.completed && isDeepStrictEqual(afterArrow,
        { completed: next, value: next, shown: next, focused: true, playing: false }),
      JSON.stringify({ beforeArrow, afterArrow }));
  } finally {
    await watch.evaluate((record) => record.stop());
    await watch.dispose();
  }
}

async function raceBoundaryChecks(page, lang, n, target) {
  const zh = lang === 'zh';
  const slider = page.locator('#stepField');
  for (const q of [target, target + 1]) {
    await slider.evaluate((input, value) => {
      input.value = String(value);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }, q);
    await settle(page);
    const hit = q > target;
    const label = `${lang} N=${n} at q=${q}`;
    const targetLabel = zh ? `目标 ${target} · ${hit ? `第 ${q} 次命中` : '未查'}`
      : `target ${target} · ${hit ? `hit at query ${q}` : 'unqueried'}`;
    const stageLabels = await page.locator('#stage .tags .tag:visible').allTextContents();
    check(label + ' names the target and its query state on stage', stageLabels.includes(targetLabel), stageLabels.join(' | '));
    const hud = await readout(page, '#hudBig');
    const classical = hit ? (zh ? `第 ${q} 次命中` : `hit at ${q}`) : `${q}/${n}`;
    check(label + ' gives classical query counts in the HUD',
      hud.includes(`q = ${q} · ${zh ? '经典' : 'classical'} ${classical} ·`), hud);
    equal(label + ' distinguishes target hit from the unqueried next cell', [
      await readout(page, '#roGrid'),
      await page.locator('#grid64 .b.sel').getAttribute('class'),
      await page.locator('#grid64 .b').filter({ hasText: /^43$/u }).getAttribute('class'),
    ], [`q = ${q} · ${hit ? (zh ? '经典已命中' : 'classical hit') : (zh ? '经典未命中' : 'classical miss')}`,
      hit ? 'b vi on sel' : 'b vi sel', 'b dm']);
  }
}

async function controlsChecks(page, lang) {
  const rail = page.locator('footer.rail #now');
  const lens = page.locator('#lensToggleBtn');
  const zh = lang === 'zh';
  await page.locator('[data-scene="detperm"]').click();
  await settle(page);
  const entry = page.locator('#matA input[data-i="0"][data-j="0"]');
  await entry.fill('2');
  await settle(page);
  equal(lang + ' editing A₁₁ recomputes both products',
    await data(page, '#roDet', ['detAb', 'permAb']), ['10', '170']);
  equal(lang + ' matrix edit updates the key readout', await readout(page, '#roKey'), '10 · 170');
  await page.locator('#matReset').click();
  await settle(page);
  equal(lang + ' reset restores the matrix and both products',
    [await entry.inputValue(), ...await data(page, '#roDet', ['detAb', 'permAb'])], ['1', '-10', '130']);
  await page.locator('[data-dmode="elim"]').click();
  await setState(page, { lambda: 1 });
  const elimination = await readout(page, '#hudBig');
  check(lang + ' elimination view shows the change in permanent', /perm: 10 → −2/u.test(elimination), elimination);

  const upperTriangular = zh ? '已是上三角' : 'already upper triangular';
  await page.locator('#matA input[data-i="1"][data-j="0"]').fill('0');
  await settle(page);
  check(lang + ' a triangular matrix with pivots needs no elimination step',
    (await readout(page, '#hudSub')).includes(upperTriangular));
  await page.locator('#matReset').click();
  await page.locator('[data-dmode="product"]').click();
  await page.locator('[data-dsize="3"]').click();
  await settle(page);
  equal(lang + ' switching to dimension three renders all matrix A inputs',
    await page.locator('#matA input').count(), 9);
  await entry.fill('0');
  await settle(page);
  await page.locator('#matA input[data-i="1"][data-j="0"]').fill('0');
  await settle(page);
  equal(lang + ' editing the three-dimensional matrix clears its first column',
    await page.locator('#matA input[data-j="0"]').evaluateAll((inputs) => inputs.map(({ value }) => value)),
    ['0', '0', '0']);
  await page.locator('[data-dmode="elim"]').click();
  await rail.press('End');
  await settle(page);
  const stopped = await readout(page, '#hudSub');
  check(lang + ' elimination reports the missing first pivot with a nonzero lower entry',
    stopped.includes(zh ? '第 1 列没有可用主元' : 'Elimination stopped at column 1 with no available pivot')
      && !stopped.includes(upperTriangular), stopped);
  equal(lang + ' the stopped matrix retains A₃₂ = 1 and det A = 0',
    [await page.locator('#matA input[data-i="2"][data-j="1"]').inputValue(), ...await data(page, '#roDet', ['detA'])],
    ['1', '0']);
  await page.locator('#matReset').click();
  await page.locator('[data-dsize="2"]').click();

  await page.locator('[data-scene="sat"]').click();
  await page.locator('[data-sstart="56"]').click();
  await rail.press('End');
  await settle(page);
  const exactClimb = await readout(page, '#hudSub');
  check(lang + ' exact climb shows 56 → 58 → 42 and its score', exactClimb.includes('56 → 58 → 42 (32/32)'), exactClimb);
  await lens.click();
  await settle(page);
  const climb = await readout(page, '#hudSub');
  check(lang + ' complexity climb from 56 ends at 42 with 32/32',
    climb.includes(zh ? '从 56 出发，停在 42 (32/32)' : 'from 56 ends at 42 (32/32)'), climb);
  await page.locator('[data-sstart="7"]').click();
  await page.locator('[data-sview="moat"]').click();
  await settle(page);
  const rising = await readout(page, '#hudSub');
  check(lang + ' moat at 7 scores 28/32 and has two higher neighbours',
    rising.includes(zh ? '7 (28/32) 的单比特邻点中，2 个更高、0 个同分、4 个更低'
      : '7 (28/32) have 2 higher scores, 0 ties and 4 lower scores'), rising);
  await page.locator('[data-sstart="21"]').click();
  await settle(page);
  const moat = await readout(page, '#hudSub');
  check(lang + ' moat at 21 scores 30/32 and has six lower neighbours',
    moat.includes(zh ? '21 (30/32) 的单比特邻点中，0 个更高、0 个同分、6 个更低'
      : '21 (30/32) have 0 higher scores, 0 ties and 6 lower scores'), moat);
  await lens.click();

  await page.locator('[data-scene="grover"]').click();
  await page.locator('[data-gn="4096"]').click();
  await settle(page);
  equal(lang + ' selecting N=4096 updates the readout',
    await data(page, '#roGrover', ['n', 'tStar', 'classicalHit']), ['4096', '50', '2731']);
  await raceBoundaryChecks(page, lang, 4096, 2730);
  await page.locator('[data-gn="64"]').click();
  await settle(page);
  await raceBoundaryChecks(page, lang, 64, 42);
  const slider = page.locator('#stepField');
  await slider.press('Home');
  await slider.press('ArrowRight');
  await settle(page);
  equal(lang + ' keyboard step input advances both query counters',
    [await slider.inputValue(), await readout(page, '#stepOut'), ...await data(page, '#roGrover', ['q', 't'])],
    ['1', '1', '1', '1']);

  await page.locator('#speedChips [data-speed="2"]').click();
  for (const [mode, max] of [['race', 64], ['grover', 12], ['post', 64], ['tree', 6]]) {
    await playbackStepChecks(page, lang, mode, max);
  }
  await page.locator('#speedChips [data-speed="1"]').click();
  await setState(page, { gmode: 'grover', lambda: 2.75 / 12 });
  equal(lang + ' Grover interpolates past step 2 while the integer slider shows the completed step',
    await slider.evaluate((input) => {
      const { live } = window.__VIZ_API__.getState();
      return [input.valueAsNumber, Number(document.querySelector('#stepOut').value), live.exact, live.x, live.half];
    }), [2, 2, false, 2.75, 'diffusion']);

  await page.locator('[data-gmode="tree"]').click();
  await rail.press('End');
  for (let i = 0; i < 8; i++) await rail.press('ArrowLeft');
  await settle(page);
  equal(lang + ' at λ = 0.92 the tree slider and grid show completed level 5',
    [(await state(page)).lambda, await slider.inputValue(), await readout(page, '#stepOut'), await readout(page, '#roGrid')],
    [0.92, '5', '5', zh ? '层 5 · 2' : 'level 5 · 2']);
  const tree = await readout(page, '#roGrover');
  check(lang + ' at λ = 0.92 the Grover readout reports current level 5',
    tree.includes(zh ? '当前 层 5,' : 'now level 5,'), tree);
  for (const [n, levels] of [[64, 6], [4096, 12]]) {
    await page.locator(`[data-gn="${n}"]`).click();
    await slider.press('Home');
    for (let k = 0; k <= levels; k++) {
      if (k > 0) await slider.press('ArrowRight');
      await settle(page);
      equal(lang + ` N=${n} tree slider, output and grid agree at level ${k}`,
        [await slider.inputValue(), await readout(page, '#stepOut'), await readout(page, '#roGrid')],
        [String(k), String(k), `${zh ? '层' : 'level'} ${k} · ${n / 2 ** k}`]);
    }
  }

  await setState(page, { scene: 'phase', lambda: 0.25 });
  const handle = page.locator('#stageHandle');
  await handle.scrollIntoViewIfNeeded();
  const { start, end } = await page.evaluate(() => {
    const api = window.__VIZ_API__;
    return { start: api.handleBox(), end: api.anchorPoint(0.75) };
  });
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(end.x, end.y, { steps: 5 });
  await page.mouse.up();
  await settle(page);
  const dragged = (await state(page)).lambda;
  check(lang + ' pointer drag moves the stage handle to λ ≈ 0.75', Math.abs(dragged - 0.75) <= 0.01, String(dragged));
  await handle.press('ArrowRight');
  await settle(page);
  equal(lang + ' stage handle right arrow advances λ by 0.02',
    (await state(page)).lambda, Math.round((dragged + 0.02) * 100) / 100);

  await lens.click();
  await settle(page);
  equal(lang + ' lens changes the interpretation in place',
    [...fields(await state(page), ['scene', 'lens']), await lens.getAttribute('aria-pressed')], ['phase', 'cx', 'true']);
  check(lang + ' complexity lens labels the open threshold',
    /(?:开放问题|is open)/u.test(await readout(page, '#hudSub')));
  await lens.click();
  equal(lang + ' lens toggles back to exact algebra',
    [(await state(page)).lens, await lens.getAttribute('aria-pressed')], ['alg', 'false']);

  const card = page.locator('[data-preset="' + PRESETS[0] + '"]');
  check(lang + ' selecting a card autoplays', await playsAfter(page, () => card.click()));
  const pause = page.locator('footer.rail #play');
  await pause.scrollIntoViewIfNeeded();
  const scrollBefore = await page.evaluate(() => [scrollX, scrollY]);
  await pause.click();
  const paused = await state(page);
  equal(lang + ' autoplay pauses in place without scrolling',
    [paused.playing, paused.preset, await pause.getAttribute('aria-pressed'), await page.evaluate(() => [scrollX, scrollY])],
    [false, PRESETS[0], 'false', scrollBefore]);
  await settle(page);
  equal(lang + ' paused autoplay leaves progress unchanged', (await state(page)).lambda, paused.lambda);
}

async function evidenceChecks(page, lang, gids) {
  const opener = page.locator('#infoBtn');
  await opener.press('Enter');
  const drawer = page.locator('#drawer [role="dialog"]');
  check(lang + ' the evidence drawer opens as a modal', await drawer.isVisible() && await drawer.getAttribute('aria-modal') === 'true');
  const anchors = await page.locator('#drawerEvidence a[data-lean-gid]').evaluateAll((links) =>
    links.map((link) => ({ gid: link.dataset.leanGid, url: link.href })));
  equal(lang + ' evidence drawer and registry contain the same 22 ordered Lean GIDs',
    [anchors.length, anchors.map(({ gid }) => gid)], [22, gids]);
  check(lang + ' evidence links point to the pinned declarations', anchors.every(({ gid, url }) => {
    const module = gid.slice(0, gid.lastIndexOf('.'));
    const prefix = 'https://github.com/the-omega-institute/trureturing/blob/' + PIN + '/' + module + '.lean#L';
    return url.startsWith(prefix) && /^[1-9][0-9]*$/u.test(url.slice(prefix.length));
  }));
  await page.keyboard.press('Escape');
  check(lang + ' Escape closes the evidence drawer', !await drawer.isVisible());
}

async function figureChecks(lang, [id, scene, endpoint, key]) {
  const page = await T.open(BOOK, ID, '?embed=1&preset=' + id + '&lang=' + lang,
    { locale: locale(lang), viewport: { width: 334, height: 500 } });
  try {
    for (const width of [334, 740]) {
      await page.setViewportSize({ width, height: 500 });
      await settle(page);
      const label = lang + ' cited ' + scene + ' at ' + width + 'px';
      equal(label + ' opens on its paused final frame',
        [...fields(await state(page), ['preset', 'scene', 'lambda', 'playing']), await page.evaluate(() => window.TRV.figure)],
        [id, scene, 1, false, true]);
      const note = page.locator('.tour .tour-note');
      const copy = await note.innerText();
      check(label + ' shows its Model endpoint', await note.isVisible() && /MODEL/u.test(copy) && endpoint.test(copy), copy);
      equal(label + ' shows its endpoint key', await readout(page, '#roKey'), key);
      equal(label + ' has no horizontal or vertical overflow',
        [await overflowX(page), await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)], [0, 0]);
      if (lang === 'en') equal(label + ' has no visible Chinese', await cjkLeftovers(page), []);
    }
  } finally {
    await page.context().close();
  }
}

async function runSuite() {
  const registry = readRegistry(resolveBook(BOOK)).visualizations.find((entry) => entry.id === ID);
  equal('registry records §38.29 and all five presets', [registry.chapter, registry.section, registry.presets], [38, '38.29', PRESETS]);
  await T.goto(BOOK, ID, '?lang=en');
  await arithmeticChecks(T.page);
  // The readouts and rendered endpoints below rely on these benchmark values.
  if (T.results.some(({ ok }) => !ok)) return;
  for (const lang of ['zh', 'en']) {
    const page = await T.open(BOOK, ID, '?lang=' + lang, { locale: locale(lang) });
    try {
      await settle(page);
      equal(lang + ' standalone lab opens in the requested language with all five cards',
        await page.evaluate(() => {
          const cards = [...document.querySelectorAll('#presets [data-preset]')];
          return [window.TRV.lang(), window.TRV.embed, window.__VIZ_API__.presets, cards.map((card) => card.dataset.preset)];
        }), [lang, false, PRESETS, PRESETS]);
      await readoutChecks(page, lang);
      await controlsChecks(page, lang);
      await evidenceChecks(page, lang, registry.lean.map(({ gid }) => gid));
    } finally {
      await page.context().close();
    }
    for (const card of CARDS) await figureChecks(lang, card);
  }
  await stageFirstChecks(T, BOOK, ID, { solid: true });
}

try {
  await runSuite();
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no console errors, page errors or failed local requests', T.errors, []);
  await T.finish();
}
