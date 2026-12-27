import { readFileSync } from 'node:fs';
import { isDeepStrictEqual as equal } from 'node:util';
import { session, stageFirstChecks, settle, overflowX, cjkLeftovers, labelOverlaps, playsAfter } from '../../../../tools/node/viz-testkit.mjs';
import { readLock, TOKENS_JSON } from '../../../../tools/node/viz-common.mjs';

async function shellChecks() {
  await settle(page);
  const { screen } = JSON.parse(readFileSync(TOKENS_JSON, 'utf8'));
  const shell = await page.evaluate(tokens => {
    const css = getComputedStyle(document.documentElement);
    const required = [
      '.app.lab > header.top', '.app.lab > aside.col.deck', '.app.lab > main.center',
      '.app.lab > aside.col.side', '.app.lab > footer.rail',
      '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.status .pill', '.status .pill:not(.hot)',
      '.langs [data-lang-set="zh"] .zh', 'aside.col.deck #presets', '#stage .scan', '#stage .vig',
      '#stage .bracket.tl', '#stage .bracket.tr', '#stage .bracket.bl', '#stage .bracket.br',
      '#stage .hud-tr', '#tour', 'aside.col.side dl.ro', 'div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]'
    ];
    const evidence = [...document.querySelectorAll('aside.col.side #evidence .lean')];
    return {
      mismatches: Object.keys(tokens).filter(key => css.getPropertyValue('--tr-' + key).trim() !== tokens[key]),
      missing: required.filter(selector => !document.querySelector(selector)),
      standalone: !TRV.embed,
      infoButtonCount: document.querySelectorAll('[id="infoBtn"]').length,
      sideInfoButtonCount: document.querySelectorAll('aside.col.side #evidence #infoBtn').length,
      forbidden: document.querySelectorAll('#stage.is-expanded, #palette, .tr-paper').length,
      visible: evidence.length > 0 && evidence.every(el => {
        const style = getComputedStyle(el);
        return el.getClientRects().length > 0 && style.visibility === 'visible' && style.display !== 'none';
      })
    };
  }, screen);
  check('All 22 screen tokens match the theme', Object.keys(screen).length === 22 && !shell.mismatches.length, shell.mismatches.join(', '));
  check('The canonical lab shell is complete', !shell.missing.length, shell.missing.join(', '));
  if (shell.standalone) {
    check('The standalone lab has exactly one #infoBtn in the sidebar evidence',
      shell.infoButtonCount === 1 && shell.sideInfoButtonCount === 1,
      'infoBtn=' + shell.infoButtonCount + ', side=' + shell.sideInfoButtonCount);
  }
  check('No expanded stage, palette or paper layer', shell.forbidden === 0);
  check('All sidebar evidence boxes are visible', shell.visible);

  await page.locator('#infoBtn').click();
  check('The drawer opens with the lab inert', await page.evaluate(() => {
    const app = document.querySelector('#app');
    return !document.querySelector('#drawer').hidden && app.inert && app.getAttribute('aria-hidden') === 'true' &&
      document.activeElement === document.querySelector('#closeInfo');
  }));
  check('The sheet is centered on both axes and at most 760 px wide plus borders', await page.locator('.drawer .sheet').evaluate(el => {
    const r = el.getBoundingClientRect();
    return Math.abs((r.left + r.right) / 2 - innerWidth / 2) <= 4 &&
      Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) <= 4 && r.width > 0 && r.width <= 760 + 2;
  }));
  await page.keyboard.press('Shift+Tab');
  check('Shift+Tab wraps to the last visible drawer link', await page.locator('#drawer a[href]:visible').last()
    .evaluate(el => el === document.activeElement));
  await page.keyboard.press('Tab');
  check('Tab wraps to the close button', await page.locator('#closeInfo').evaluate(el => el === document.activeElement));
  await page.keyboard.press('Escape');
  check('Escape closes the drawer and restores the lab and opener', await page.evaluate(() => {
    const app = document.querySelector('#app');
    return document.querySelector('#drawer').hidden && !app.inert && !app.hasAttribute('aria-hidden') &&
      document.activeElement === document.querySelector('#infoBtn');
  }));
}

const book = 'quantum-geometry', id = 'discrete-nested-gr-qm-selfref-universe-sandbox';
const cards = [
  'discrete-tile-infinite-nesting-and-scale-invariant-c1',
  'classical-gr-nullspace-mass-lapse-and-geodesic-deflection',
  'quantum-subhorizon-chair44-coherence-and-window-collapse',
  'selfref-observer-512to1-homoiconic-42-and-uv-ir-klein-loop',
  'trinity-gr-qm-selfref-paradigm-synthesis-matrix'
];
const T = await session();
const { check, page } = T;
const seq = n => Array.from({ length: n }, (_, i) => i);
const sum = xs => xs.reduce((s, x) => s + x, 0);
const count = n => n.toString(2).split('1').length - 1;
const coords = i => [i % 4, Math.floor(i / 4) % 4, Math.floor(i / 16)];
const distance = (u, v) => sum(u.map((x, i) => Math.abs(x - v[i])));
const sites = seq(64), corners = seq(8);
const state = () => page.evaluate(() => NESTED_DEBUG.state);
const click = async selector => {
  await page.click(selector);
  await settle(page);
  return state();
};
const pick = i => click('[data-preset="' + cards[i] + '"]');
const slide = async (selector, value) => {
  await page.locator(selector).evaluate((input, x) => {
    input.value = x;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  await settle(page);
  return state();
};
const hero = () => page.locator('#readouts .key dd').innerText();

await T.goto(book, id, '?lang=en');
await shellChecks();
const audit = await page.evaluate(() => NESTED_DEBUG.audit);
const focused = sel => page.locator(sel).evaluate(el => el === document.activeElement);
await page.focus('#infoBtn');
await page.keyboard.press('Enter');
check('keyboard opens drawer on close button', await focused('#closeInfo'));
check('theory dialog mirrors visible evidence without duplicate IDs', await page.evaluate(() => {
  const side = [...document.querySelectorAll('#evidence .lean')];
  const dialog = document.querySelector('#drawer .sheet[role="dialog"]');
  const copies = [...dialog.querySelectorAll('#drawerNotes .lean, #drawerEvidence .lean')];
  const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
  return dialog.checkVisibility() && new Set(ids).size === ids.length &&
    side.length === copies.length && side.every((box, i) => box.checkVisibility() &&
      box.className === copies[i].className && box.innerText === copies[i].innerText &&
      box.querySelector('a')?.href === copies[i].querySelector('a')?.href);
}));
await page.keyboard.press('Shift+Tab');
check('reverse Tab wraps to last declaration', await focused('#drawer .basis .lean:last-child a'));
await page.keyboard.press('Tab');
check('Tab wraps to drawer close', await focused('#closeInfo'));
await page.keyboard.press('Escape');
check('drawer restores opener', await focused('#infoBtn'));
const lock = readLock();
for (const lang of ['zh', 'en']) {
  const links = await page.locator(`#drawer .${lang} a[target="_top"]`).evaluateAll(
    anchors => anchors.map(a => [a.textContent.trim(), a.getAttribute('href')]));
  check(lang + ' drawer links', equal(links, [
    ['§39.16', `../../${lang}/ch39-s46-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis.html#sec-ch39-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis`],
    ['A203', `../../${lang}/appendix-a-s03-verbatim-ledger.html#sec-appendix-a-verbatim-ledger`]
  ]), JSON.stringify(links));
}
const drawer = await page.evaluate(() => ({
  commit: document.querySelector('#axiomCommit').textContent,
  links: [...document.querySelectorAll('#drawer [data-lean-gid]')].map(a =>
    [a.dataset.leanGid, a.href, !!a.closest('[data-axiom-free]')])
}));
const anchors = [
  'D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube',
  'D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one',
  'D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0',
  'D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1',
  'D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop',
  'D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter',
  'D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit',
  'D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package',
  'D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit',
  'D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure',
  'D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section',
  'D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_iff',
  'D5/S3/Quantum/AURICOmega/Klein64KleinLoopLifts.loop_sign_invariant',
  'D5/S3/Geometry/Lorentz/DiracCliffordSpinors4D.clifford16_components',
  'D5/S3/Geometry/Lorentz/DiracCliffordSpinors4D.clifford16_linearIndependent',
  'D5/S3/Quantum/Gauge/PatiSalamUnification4D.ps16_left_right_dims',
  'D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi',
  'D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent',
  'D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass',
  'D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram',
  'D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk',
  'D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition'
];
check('drawer displays the pinned revision', drawer.commit === lock.commit);
check('22 distinct declarations in chapter order', equal(drawer.links.map(l => l[0]), anchors));
for (const [i, [gid, href, free]] of drawer.links.entries()) {
  const d = lock.declarations[gid];
  check('revision, declaration, line and group for ' + gid, d?.kind === 'theorem' &&
    href.includes('/blob/' + lock.commit + '/') && href.endsWith('#L' + d.line) && free === (i < 8));
}

check('the corner is a sparse window', equal(audit.portal, [42,43,46,47,58,59,62,63]));
for (const t of [1, 2, 3]) {
  const ball = sites.filter(i => sum(coords(i)) <= t);
  check('hard-face Manhattan ball at t=' + t, equal(sites.filter(i => (audit.fronts[t] >> BigInt(i)) & 1n), ball));
  const s = await click('#step' + t);
  check('advance front to ' + t, s.step === t && audit.reach[t] === t && (await hero()) === 'c = 1');
}
for (const k of [0, 1, 2, 3, 6, 5]) {
  const s = await slide('#lam', k);
  const units = await page.locator('#readouts dd').allTextContents();
  check('same units after scale change to ' + k, s.k === -k && (await page.innerText('#stageSub')).startsWith('L' + (-k) + ' ·') &&
    units[0] === 'c = 1' &&
    units[1] === (k ? '1/' + 2 ** k : '1') && units[1] === units[2]);
}
check('two exhaustive counts', audit.hits === 256 && audit.evenHits === 256 && audit.trials.length === 256);
check('missing bit breaks commutation', equal(audit.defect, { macro: 0, micro: 23 }));
for (const byte of seq(256)) {
  const seeds = corners.filter(i => byte & (1 << i));
  const expected = sum(corners.filter(i => seeds.some(j => count(i ^ j) <= 1)).map(i => 2 ** i));
  const t = audit.trials[byte];
  const inflated = sites.reduce((w, i) => {
    const [x,y,z] = coords(i).map(v => Number(v >= 2));
    return seeds.includes(x + 2*y + 4*z) ? w | (1n << BigInt(i)) : w;
  }, 0n);
  check('child section ' + byte, t.inflated === inflated && t.section === byte);
  check('broadcast AND and even sampling agree with Hamming ball for byte ' + byte,
    t.byte === byte && t.roundtrip === byte && t.lifted === byte &&
    [t.parent, t.coarse, t.cube, t.sample].every(w => w === expected));
}
for (const b of [0, 1, 85, 255]) {
  const s = await slide('#byte', b);
  check('window input ' + b, s.selected.byte === b && await page.locator('#bits').innerText() === b.toString(2).padStart(8, '0'));
  check('child portal follows octant 7 for ' + b, s.selected.childWindow === (b & 128 ? 255 : 0));
}

await pick(1);
// Open in the same task as the change, before a queued animation frame can run.
const vacuumNotes = await page.evaluate(() => {
  document.querySelector('#mass0').click();
  document.querySelector('#infoBtn').click();
  return [...document.querySelectorAll('#drawerNotes > .lean')].map(el => el.textContent);
});
await settle(page);
check('Vacuum immediately replaces the core explanation in the drawer',
  vacuumNotes.some(text => text.includes('In vacuum')) && equal(vacuumNotes, await page.locator('#evidence > .lean').allTextContents()) &&
  await page.locator('#drawerNotes [id]').count() === 0);
await page.keyboard.press('Escape');
const words = [0n, 257n, 0x50500000505n];
const masses = [0, 2, 8];
check('one site distinguishes octant roughness from parity loss',
  audit.single?.mass === 1 && audit.single.loss === 0 && audit.single.rate === 4);
for (const level of seq(3)) {
  const s = await click('#mass' + level);
  const { field: f, rays } = s.field;
  if (level === 0) check('vacuum has no phase lag', rays[1].every(r => r.lag === 0 && r.transit === 4) &&
    (await page.innerText('#interpret')).includes('flat'));
  let parity = 0;
  for (const i of sites) if ((words[level] >> BigInt(i)) & 1n) {
    const [x, y, z] = coords(i);
    parity ^= 1 << (x % 2 + 2 * (y % 2) + 4 * (z % 2));
  }
  const sample = audit.samples[level];
  check('folded mass and local rate ' + level, s.level === level && BigInt(sample.word) === words[level] &&
    sample.parity === parity && sample.loss === count(words[level]) - count(parity) &&
    sample.any === [0,5,255][level] && sample.all === 0 && sample.mass === masses[level] && sample.rate === [9,3,1][level]);
  const [centre, arm] = [[0,0], [-1,0], [-4,-1]][level];
  const lap = [6 * (arm - centre), ...Array(6).fill(centre - 6 * arm)];
  check('outward flux over 30 exterior edges ' + level, equal(f.laplacian, lap) && f.volume === sum(lap) &&
    f.boundary === -30 * arm && (await hero()) === f.volume + ' = ' + f.boundary);
  for (const z of seq(4)) for (const y of seq(4)) {
    const r = rays[z][y];
    const mass = seq(4).map(x => masses[level - distance([x,y,z], [1,1,1])] ?? 0);
    const rates = mass.map(n => 9 / (1 + n));
    check('ray ' + [level, y, z], equal(r.rates, rates) && r.transit === 4 + sum(mass) &&
      r.phase === sum(rates) && r.lag === sum(rates.map(v => 9 - v)));
  }
}
const { rays } = (await state()).field;
check('central phase and transit rows', equal(rays[1].map(r => r.phase), [30,16,30,36]) &&
  equal(rays[1].map(r => r.transit), [6,16,6,4]) && equal(rays[2].map(r => r.phase), [36,30,36,36]));
check('separate Lean potential sample', equal(audit.verification.laplacian, [30,0,0,0,0,0,0]) &&
  audit.verification.volume === 30 && audit.verification.boundary === 30);

await pick(2);
await page.focus('#order');
await page.keyboard.press('Enter');
check('Enter keeps order control focused', await focused('#order') && (await state()).sign === 1);
await page.keyboard.press('Space');
check('Space repeats focused action without playback', await focused('#order') && !(await state()).playing && (await state()).sign === -1);
await pick(2);
const diag = sites.filter(i => ((i ^ (i >> 1)) & 21) === 0);
check('diagonal and corner window differ', equal(diag, audit.diagonal) && diag.length === 8 && !equal(diag, audit.portal));
for (const h of seq(7)) {
  const s = await slide('#lam', h);
  const walsh = sites.map(i => (i >> h) !== (21 >> h) ? 0 : (-1) ** count(i & 21 & ((1 << h) - 1)));
  check('Walsh character at stage ' + h, equal(s.wave, walsh) && audit.energies[h] === 2 ** h && s.measured.rank === 64);
}
check('ZX ket 0', (await state()).sign === -1 && equal(audit.zx, sites.map(i => i === 1 ? -1 : 0)));
check('XZ ket 0', (await click('#order')).sign === 1 && equal(audit.xz, sites.map(i => +(i === 1))));
check('commutator residual', equal(audit.residual, sites.map(i => i === 1 ? -2 : 0)));
const first = (await click('#project')).measured;
const second = (await click('#project')).measured;
check('projection erases exactly 56 entries', first.rank === 8 &&
  equal(first.output, sites.map(i => diag.includes(i) ? (-1) ** count(i & 21) : 0)));
check('idempotence', equal(first.output, second.output) && equal(first.repeated, first.output));
const pole = await click('#pole');
check('single address selected', pole.measured.rank === 1 && equal(pole.measured.output, sites.map(i => +(i === 0))));
check('pulse runs', await playsAfter(page, () => page.click('#pulse')));
await slide('#lam', 6);

await pick(3);
check('all 4096 observer addresses', audit.observerMap.every((n, w) =>
  n === parseInt(w.toString(2).padStart(12, '0').match(/.{4}/g).map(s => s[0]).join(''), 2)));
check('eight equal fibres', equal(audit.fibers, Array(8).fill(512)));
check('tag is removed before excitation', equal(audit.feedback, ['0x3','0xB','0x7']));
check('axis closure for all eight masks', equal(audit.triads, [0,1,2,7,4,7,7,7]));
check('row feedback and guarded spatial dilation differ from axis closure',
  equal(audit.rowStencil, [1n,7n,15n,12n]) && audit.dilated === 0xF000Fn);
check('Klein fixed set', equal(audit.fixed, sites.filter(i => coords(i).every(d => d === 1 || d === 2))) &&
  !audit.classical.length && audit.fixed.includes(42));
check('rotate six and complement', audit.timeless === 0x0A95A95A95A95A95n && audit.next === audit.timeless &&
  audit.motifs.every((v, i, a) => v + a[(i + 1) % 10] === 63));
check('Cayley rational coordinates', equal(audit.ir, { radius: [49,1], point: [-24,2,3,6], den: 25 }) &&
  equal(audit.uv, { radius: [1,49], point: [24,2,3,6], den: 25 }));
for (const i of [0,1,2]) {
  const [start, next] = audit.arc[i], [, , prev, end] = audit.arc[2 - i];
  const diff = (a, b) => a.map((x, j) => (x - b[j]) / 1e-5);
  check('reversed seam and matching tangents ' + i,
    distance(start, end) < 1e-10 && distance(diff(next, start), diff(end, prev)) < 0.0001);
}
for (const id of ['ir', 'uv']) {
  const s = await click('#' + id);
  check('chart ' + id, s.topic === +(id === 'uv') && (await page.innerText('#stageSub')).includes(id === 'uv' ? '+24' : '-24'));
}
check('activation tag at the halfway point', (await click('#activate')).t === 5 && (await page.locator('.tags').textContent()).includes('0xB'));
check('observer orbit runs', await playsAfter(page, () => page.click('#loop')));
await pick(4);
for (const r of seq(4)) for (const c of seq(5)) {
  const btn = page.locator('#matrix button').nth(5 * r + c);
  await btn.click();
  await settle(page);
  const s = await state();
  check('matrix ' + [r,c], s.row === r && s.column === c && (await hero()) === (await btn.innerText()));
}

// Report all mathematical and control failures before starting the viewport checks.
for (const i of seq(4)) {
  await pick(i);
  const handle = page.locator('#stage button.handle');
  const box = await handle.isVisible() && await handle.boundingBox();
  check('projected handle on card ' + i, !!box);
  if (!box) continue;
  await slide('#lam', 2.46);
  check('projected handle stays reachable in motion ' + i, await handle.evaluate(el => {
    const h = el.getBoundingClientRect(), s = el.closest('#stage').getBoundingClientRect();
    return h.top >= s.top && h.left >= s.left && h.bottom <= s.bottom && h.right <= s.right &&
      document.elementFromPoint(h.x + h.width / 2, h.y + h.height / 2) === el;
  }));
  await handle.press('Home');
  await handle.press('ArrowRight');
  await settle(page);
  check('handle key drives rail ' + i, (await state()).t === 1 && Number(await page.inputValue('#lam')) === 1);
  const a = await handle.boundingBox();
  await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
  await page.mouse.down();
  await page.mouse.move(a.x + a.width / 2 + 65, a.y + a.height / 2, { steps: 5 });
  await page.mouse.up();
  await settle(page);
  const t = (await state()).t;
  check('drag changes rail ' + i, t > 1 && Math.abs(Number(await page.inputValue('#lam')) - t) < 1e-5);
  await slide('#lam', 0);
  check('rail updates handle ' + i, await handle.getAttribute('aria-valuenow') === '0');
}
if (T.results.some(result => !result.ok)) await T.finish();
for (const lang of ['zh', 'en']) for (const [view, width, height] of [['desk',1440,900], ['phone',390,844], ['embed',740,620]]) {
  const p = await T.open(book, id, '?lang=' + lang + (view === 'embed' ? '&embed=1' : '') + '&preset=' + cards[0],
    { viewport: { width, height }, reducedMotion: 'reduce' });
  for (const [i, name] of cards.entries()) {
    if (i) await p.locator('[data-tour=next]').evaluate(b => b.click());
    await settle(p);
    const tag = [lang, view, i + 1].join(' ');
    const info = await p.evaluate(() => {
      const stage = document.querySelector('#stage');
      const canvas = stage.querySelector('.solid-gl') || stage.querySelector('#cv');
      const canvas2 = document.createElement('canvas');
      canvas2.width = 100;
      canvas2.height = 80;
      const ctx = canvas2.getContext('2d');
      ctx.drawImage(canvas, 0, 0, 100, 80);
      const ink = ctx.getImageData(0, 0, 100, 80).data.filter((a, j) => j % 4 === 3 && a > 0).length;
      return { id: NESTED_DEBUG.state.preset, solid: TRV.solids[0].active(), ink,
        labels: document.querySelectorAll('#readouts div:not(.key)').length,
        keys: document.querySelectorAll('#readouts .key').length, evidence: ['num', 'model'].every(k =>
          document.querySelector('#evidence .lean.' + k)?.innerText.trim() && document.querySelector('#drawer .lean.' + k)),
        height: document.documentElement.scrollHeight, strip: !!document.querySelector('.strip').offsetHeight };
    });
    check(tag + ' preset, renderer and pixels', info.id === name && info.solid === (i !== 4) && info.ink > 60, JSON.stringify(info));
    check(tag + ' concise readouts and evidence', info.keys === 1 && info.labels <= 6 && !!info.evidence);
    check(tag + ' layout', (await overflowX(p)) <= 0 && !(await labelOverlaps(p)).length &&
      (view === 'embed' ? !info.strip && info.height <= height + 1 : info.strip), JSON.stringify(info));
    if (lang === 'en') check(tag + ' translated', !(await cjkLeftovers(p)).length);
  }
  if (view === 'desk') {
    await p.setViewportSize({ width: 1081, height: 500 });
    await p.locator('[data-preset="' + cards[0] + '"]').click();
    await settle(p);
    check(lang + ' short desktop keeps the front label clear of the legend and handle', await p.evaluate(() => {
      const label = document.querySelector('.tags .tag.c-cy:not([hidden])').getBoundingClientRect();
      const legend = document.querySelector('#legend').getBoundingClientRect();
      const handle = document.querySelector('#stage .handle').getBoundingClientRect();
      return label.width > 0 && label.bottom < legend.top &&
        (label.left > handle.right || label.right < handle.left || label.top > handle.bottom || label.bottom < handle.top);
    }));
  }
  await p.context().close();
}
await stageFirstChecks(T, book, id, { solid: { preset: cards[3] } });
check('no browser errors', !T.errors.length, T.errors.join(', '));
await T.finish();
