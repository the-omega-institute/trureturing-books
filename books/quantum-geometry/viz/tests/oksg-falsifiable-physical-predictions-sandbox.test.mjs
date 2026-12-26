import { readFileSync } from 'node:fs';
import { isDeepStrictEqual as same } from 'node:util';
import { session, stageFirstChecks, settle, openStill, playsAfter } from '../../../../tools/node/viz-testkit.mjs';
import { TOKENS_JSON } from '../../../../tools/node/viz-common.mjs';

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

const book = 'quantum-geometry', id = 'oksg-falsifiable-physical-predictions-sandbox';
const cards = [
  'sterile-nu16-throat-and-3gen-12gauge-cap',
  'geometric-dark-sector-343to169-and-wimp-null',
  'zero-dispersion-lightcone-and-octupole-0x69-noise',
  'same-32bit-entanglement-roughness-clock-redshift',
  'nonsingular-blackhole-throat-core-and-dyadic-echoes'
];
const defaults = [7, 65, 6, 30, 8], maxima = [15, 100, 6, 100, 8];
const T = await session(), { check, page } = T;
const read = p => p.evaluate(() => window.FALSIFIABLE_DEBUG.state);
const range = n => Array.from({ length: n }, (_, i) => i);
const pop = n => n.toString(2).replaceAll('0', '').length;

function spectrum(byte) {
  const energy = [0, 0, 0, 0];
  for (const mask of range(8)) {
    const coeff = range(8).reduce((sum, i) =>
      sum + (-1) ** (pop(i & mask) + ((byte >> i) & 1)), 0);
    energy[pop(mask)] += coeff ** 2;
  }
  return energy;
}

function clockOK(c) {
  const word = BigInt('0x' + c.hex);
  const counts = Array(8).fill(0);
  for (let z = 0; z < 4; z++) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    const octant = (x >> 1) + 2*(y >> 1) + 4*(z >> 1);
    const local = x%2 + 2*(y%2) + 4*(z%2);
    const on = Number((word >> BigInt(x + 4*y + 16*z)) & 1n);
    if (c.occupancy[octant][local] !== on) return false;
    counts[octant] += on;
  }
  const sigma = counts.reduce((m, n, i) => n > 0 && n < 8 ? m | (1 << i) : m, 0);
  return c.pop === pop(word) && c.sigma === sigma && c.load === pop(sigma) &&
    c.rate === [9,4,3,2,1,1,1,1,1][pop(sigma)];
}

function verify(s, i, label) {
  const test = (name, yes) => check(label + ' ' + name, yes);
  if (i === 0) {
    test('16 Weyl occupations and charges', s.weyl.length === 16 && s.weyl.every((v, k) => {
      const bits = range(4).map(j => (k >> j) & 1), n = pop(k & 7);
      const weak = bits[3] ? 3 : -3;
      return same(v.bits, bits) && v.bl6 === 4*n - 6 && v.r6 === (n % 2 ? weak : 0) &&
        v.l6 === (n % 2 ? 0 : weak) && v.y6 === 2*v.r6 + 4*n - 6 &&
        v.q6 === weak + 2*n - 3 && v.color === (n === 0 || n === 3 ? 0 : 8);
    }));
    test('sterile vertex, nilpotency and gauge count', s.weyl[7].transparent &&
      s.weyl.filter(v => v.transparent).length === 1 && s.gauge === 8+3+1 &&
      same(s.jets, [[1,0,0], [0,1,0], [0,0,1], [0,0,0]]));
  } else if (i === 1) {
    const points = new Set(s.crystal.map(({ x, y, z }) => [x,y,z].join(',')));
    test('512 addresses and 169 locked sites', points.size === 512 && s.crystal.length === 512 &&
      s.crystal.filter(p => p.locked).length === 8**3 - 7**3 && s.crystal.every(({ x,y,z,locked }) =>
        [x,y,z].every(n => Number.isInteger(n) && n >= 0 && n < 8) &&
        locked === [1,2,4].some(bit => [x,y,z].every(n => n & bit))));
    test('ordered pairs and opposite bridges', same(s.sectors, [8**2, 2*56*8, 56**2]) &&
      same(s.bridges, [56*8, 8*56]));
  } else if (i === 2) {
    test('nested cone and flat lattice', s.light.length === 7 && s.light.every(({ m,span,ticks,c }, j) =>
      m === j && span === 2**j && ticks === span && c === 1) && same(s.flat, [16,8]));
    test('periodic difference and mode norms', same(s.ring?.map(m => [m.mode,m.gradient,m.norm]),
      [[[2,0,-2,0],16,8],[[1,-1,1,-1],16,4]]));
    test('octupole energy by Walsh degree', same(s.spectra, [0x69,0x96].map(spectrum)));
  } else if (i === 3) {
    test('equal population, distinct clocks', same(s.clocks.map(c => c.hex),
      ['00000000FFFFFFFF','6996966996696996']) && s.clocks.every(c =>
      clockOK(c) && c.pop === 32 && Math.abs(c.elapsed - s.t*c.rate) < 1e-9));
    test('distinct spatial and diagonal carriers and idempotent pinching',
      same(s.carriers?.map(c => [c.hex,c.pop]), [['CC00CC0000000000',8],['9009000000009009',8]]) &&
      s.pinched === '9009000000009009' && s.repeated === s.pinched && s.removed === 56);
  } else {
    const saturation = s.index === 4 ? s.control : defaults[4];
    test('saturation and positive clock', clockOK(s.core) && s.core.pop === 32 + 4*saturation &&
      s.core.hex === '6996966996696996'.slice(0, 16 - 2*saturation) + 'FF'.repeat(saturation));
    const r2 = 3**2 + 4**2 + 12**2;
    test('reciprocal Cayley charts', s.radius2 === r2 && same(s.charts, [1, r2].map(d =>
      [(d*d-r2)/(2*d), 3, 4, 12, (d*d+r2)/(2*d)])));
    test('dyadic echoes', same(s.echoes, range(5).map(n => 2**-n)) &&
      same(s.onsets,[0, 1/2, 3/4, 7/8, 15/16, 31/32]));
  }
}

const click = selector => page.locator(selector).evaluate(b => b.click());
async function slide(selector, value) {
  await page.locator(selector).evaluate((e, n) => {
    e.valueAsNumber = n;
    e.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  await settle(page);
}

async function live(i) {
  const card = cards[i];
  check(card + ' plays', await playsAfter(page, () => click('[data-preset="' + card + '"]'),
    () => window.FALSIFIABLE_DEBUG.state));
  await page.evaluate(() => { if (window.FALSIFIABLE_DEBUG.state.playing) document.querySelector('#play').click(); });
  await slide('#lam', 1);
  const s = await read(page);
  check(card + ' endpoint', s.index === i && s.preset === card && s.t === 1 && !s.playing);
  verify(s, i, card);
  const layout = await page.evaluate(() => ({
    hero: document.querySelectorAll('#readouts .key').length,
    count: document.querySelectorAll('#readouts > div:not(.key)').length,
    separate: !!document.querySelector('#stage ~ .strip #plot'),
    gids: new Set([...document.querySelectorAll('#drawer [data-lean-gid]')].map(a => a.dataset.leanGid)).size
  }));
  check(card + ' evidence and readout limits', layout.hero === 1 && layout.count <= 6 &&
    layout.separate && layout.gids === 22);
  if (i === 3) {
    await slide('#lam', 0.5);
    check('half-time readings', same((await read(page)).clocks.map(c => c.elapsed), [4.5, 0.5]) &&
      (await page.locator('#readouts .key dd').textContent()).trim() === '4.00');
  }
  const bounds = await page.locator('#control').evaluate(e => [+e.min, +e.max, +e.value]);
  check(card + ' range', same(bounds, [0, maxima[i], defaults[i]]));
  if (i === 0) {
    const box = await page.locator('#stage').boundingBox();
    const x = box.x + box.width/2, y = box.y + box.height/2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x+70, y+35, { steps: 4 });
    await page.mouse.up();
    await settle(page);
    check('drag rotates the stage', (await read(page)).cam.yaw !== s.cam.yaw);
  }
  for (const value of i === 4 ? range(9) : [0, maxima[i]]) {
    await slide('#control', value);
    const changed = await read(page);
    check(card + ' selects ' + value, changed.control === value);
    const values = await page.locator('#readouts dd').allTextContents();
    if (i === 0) check('visible vertex charges ' + value,
      values[2] === (value ? '6Q = 6 · 6Y = 12' : '6Q = -6 · 6Y = -6'));
    if (i === 1) check('visible geometric share', values[0] === '66.99%' && values[1] === '169 = 13²');
    if (i === 2) check('visible depth ' + value, values[0] === (2**value)+' / '+(2**value)+' = 1');
    if (i === 4) {
      verify(changed, i, 'filled bytes ' + value);
      const mask = [0xFF,0xFF,0xFF,0xFC,0xF0,0xF0,0xF0,0xC0,0][value];
      check('visible roughness mask ' + value, changed.core.sigma === mask &&
        values[2] === '0x'+mask.toString(16).toUpperCase().padStart(2, '0'));
      check('visible rate ' + value, values[0] === 'N = '+[1,1,1,1,1,1,1,3,9][value]+' ≥ 1');
    }
  }
  await click('#resetView');
  await settle(page);
  const reset = await read(page);
  check(card + ' restores view', reset.control === defaults[i] && same(reset.cam, s.cam));
  await click('#rew');
  await settle(page);
  check(card + ' rewinds', (await read(page)).t === 0);
}

try {
  await T.goto(book, id, '?lang=en');
  await shellChecks();
  for (const how of ['Escape','button','backdrop']) {
    await page.click('#infoBtn');
    check(how + ' theory dialog mirrors visible evidence without duplicate IDs', await page.evaluate(() => {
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
    check(how+' reverse Tab stays in the drawer', await page.evaluate(() =>
      document.querySelector('#app').inert && document.activeElement ===
        [...document.querySelectorAll('#drawer a[href]')].filter(a => a.getClientRects().length).at(-1)));
    await page.keyboard.press('Tab');
    check(how+' forward Tab returns to Close', await page.locator('#closeInfo').evaluate(b => b === document.activeElement));
    if (how === 'Escape') await page.keyboard.press('Escape');
    else if (how === 'button') await page.click('#closeInfo');
    else await page.mouse.click(3,3);
    check(how+' restores the lab and opener', await page.evaluate(() => document.querySelector('#drawer').hidden &&
      !document.querySelector('#app').inert && document.activeElement === document.querySelector('#infoBtn')));
  }
  for (const lang of ['zh', 'en']) {
    const links = await page.locator(`#drawer .${lang} a[target="_top"]`).evaluateAll(
      anchors => anchors.map(a => [a.textContent.trim(), a.getAttribute('href')]));
    check(lang + ' drawer links', same(links, [
      ['§39.17', `../../${lang}/ch39-s47-falsifiable-physical-predictions-vs-continuum-qft-and-flat-lattice.html#sec-ch39-falsifiable-physical-predictions-vs-continuum-qft-and-flat-lattice`],
      ['A204', `../../${lang}/appendix-a-s03-verbatim-ledger.html#sec-appendix-a-verbatim-ledger`]
    ]), JSON.stringify(links));
  }
  const noSection = page.locator('#drawer a[data-lean-gid="D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section"]');
  check('axiom-free and general references stay separate', same(await page.locator('#drawer .basis')
    .evaluateAll(groups => groups.map(g => g.querySelectorAll('[data-lean-gid]').length)), [8,14]));
  check('drawer cites the no-section theorem', same(await noSection.allTextContents(), ['no_continuous_global_section']));
  const initial = await read(page);
  for (const i of range(5)) verify(initial, i, cards[i]);
  // Capture the drawer before a queued animation frame can paint the new preset.
  const darkNotes = await page.evaluate(card => {
    document.querySelector('[data-preset="' + card + '"]').click();
    document.querySelector('#infoBtn').click();
    return [...document.querySelectorAll('#drawerNotes > .lean')].map(el => el.textContent);
  }, cards[1]);
  await settle(page);
  check('The dark sector preset immediately replaces the previous drawer explanation',
    darkNotes.some(text => text.includes('WIMP')) && same(darkNotes, await page.locator('#evidence > .lean').allTextContents()) &&
    await page.locator('#drawerNotes [id]').count() === 0);
  await page.keyboard.press('Escape');
  if (T.results.every(r => r.ok)) {
    for (const i of range(5)) await live(i);
    for (const lang of ['zh', 'en']) for (const [i, card] of cards.entries()) {
      const still = await openStill(T, book, id, card, lang);
      const s = await read(still);
      check(lang + ' still ' + card, !s.playing && s.index === i && s.preset === card &&
        s.control === defaults[i] && s.t === (i === 3 ? 0.8 : 1));
      verify(s, i, lang + ' ' + card);
      const model = await still.locator('.model #model').textContent();
      const challenge = await still.locator('.open #challenge').textContent();
      if (i === 0) {
        const [active, sterile] = [s.weyl[8], s.weyl[7]];
        check(lang + ' the throat pair cancels B−L and the singlet pair changes L by two',
          active.bl6 + sterile.bl6 === 0 && 2 * sterile.bl6 === 12 &&
          (await still.locator('#stageSub').textContent()).includes('ν_L^c = (1,1,1,w=0)') &&
          model.includes('ν_L ↔ ν_L^c') && model.includes('6(B−L) = −6 + 6 = 0') &&
          model.includes('ν_L^c ν_L^c + h.c.') && model.includes('|ΔL| = 2') &&
          model.includes('ΔL = −2') && model.includes('Δ(B−L) = +2') &&
          model.includes(lang === 'en' ? 'Type-I seesaw' : 'I 型跷跷板'));
        check(lang + ' the Majorana test includes Dirac evidence and a null search',
          challenge.includes('0νββ') && challenge.includes(lang === 'en' ? 'Dirac-only' : '狄拉克'));
      } else if (i === 1) {
        check(lang + ' recoil bounds have a finite search range',
          (lang === 'en' ? ['mass', 'coupling', 'finite exposure'] : ['质量', '耦合', '有限曝光'])
            .every(term => challenge.includes(term)));
      } else if (i === 2) {
        check(lang + ' photon propagation and detector prerequisites', /\bII\b/.test(model) && /\bIII\b/.test(model) &&
          (lang === 'en' ? ['handoff','Lorentz','massless','detector response','strain'] :
            ['交接','洛伦兹','无质量','探测器响应','应变']).every(term => challenge.includes(term)));
      } else if (i === 3) {
        check(lang + ' the clock test matches metric and spatial density and certifies extensive cut entanglement',
          challenge.includes('S_cut = Θ(N) ≫ B') &&
          (lang === 'en' ? ['metric-matched', 'spatial density', 'certified extensive cut entanglement'] : ['度规', '空间密度', '横截面纠缠已核证满足体积律'])
            .every(term => challenge.includes(term)));
        check(lang + ' clock response needs calibration',
          (lang === 'en' ? ['weak coupling ε_phys','effective physical bandwidth B_phys','interaction shifts','decoherence floor'] :
            ['弱耦合 ε_phys','有效物理带宽 B_phys','相互作用频移','退相干地板']).every(term => challenge.includes(term)));
      } else if (i === 4) {
        check(lang + ' the echo search depends on reflection and amplitude calibration',
          (lang === 'en' ? ['reflection','relative amplitudes','single period'] :
            ['反射','相对振幅','单周期']).every(term => challenge.includes(term)));
      }
      await still.context().close();
    }
    await stageFirstChecks(T, book, id, { solid: { preset: cards[4] } });
  }
} catch (error) {
  check('suite completes', false, error.stack);
} finally {
  check('no browser errors', !T.errors.length, T.errors.join('\n'));
  await T.finish();
}
