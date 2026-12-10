// Browser behavior and geometry for the five cards in §36.11.
import { isDeepStrictEqual } from 'node:util';
import {
  cjkLeftovers, labelOverlaps, overflowX, session, settle, stageFirstChecks, stageView, viewportShare
} from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'quantum-geometry';
const ID = 'dream-osculating-arc-consciousness-sandbox';
const CARDS = [
  ['tangent-plane-divergence-vs-cayley-arc', 'tangent', 'uChoice', '10'],
  ['unequal-spheres-singleton-now-kissing', 'kissing', 'rNearChoice', '4/3'],
  ['seven-eighths-arc-gap-and-hypocycloid-rolling', 'rolling', 'ratioChoice', '1/8'],
  ['coincidence-crystal-silence-at-equal-radii', 'silence', 'silenceChoice', '1'],
  ['projective-scale-release-t3q-awakening', 'projective', 'rayChoice', '8:16:24:40']
];
const RADII = ['1/8', '1/4', '1/2', '1', '2', '8'];
const RAYS = ['8:16:24:40', '-8:-16:-24:-40', '0:-4:6:-10', '4:0:0:0'];
const TAU = 2 * Math.PI;
const EPSILON = 1e-9;
const ORIGIN = [0, 0, 0];
const WORLD_CENTER = [0, 0, 1];
const T = await session();
const { page, check } = T;

function equal(label, actual, expected) {
  check(label, isDeepStrictEqual(actual, expected), JSON.stringify({ actual, expected }));
}

function fraction(value) {
  const [numerator, denominator = 1] = String(value).split('/');
  return Number(numerator) / Number(denominator);
}

function near(actual, expected) {
  return Number.isFinite(actual) && Math.abs(actual - expected) < EPSILON;
}

function closePoint(actual, expected) {
  return Array.isArray(actual) && actual.length === 3 && actual.every((x, i) => near(x, expected[i]));
}

function sphereResidual(point, center, radius) {
  return point.reduce((sum, x, i) => sum + (x - center[i]) ** 2, 0) - radius ** 2;
}

function meridianArc(radius, u) {
  const heading = 2 * Math.atan(u / radius);
  return [radius * Math.sin(heading), 0, radius * (1 - Math.cos(heading))];
}

function rollingReference(radius, phi) {
  const contact = [Math.sin(phi), 0, 1 - Math.cos(phi)];
  const center = contact.map((x, i) => (1 - radius) * x + radius * WORLD_CENTER[i]);
  const spin = -(1 / radius - 1) * phi;
  const marker = [center[0] + radius * Math.sin(spin), 0, center[2] - radius * Math.cos(spin)];
  return { contact, center, marker, spin };
}

function pointOnRay(direction, radius) {
  const squaredLength = direction.reduce((sum, component) => sum + component ** 2, 0);
  return direction.map((x) => x * (2 * radius * direction[2] / squaredLength));
}

async function mathChecks() {
  const result = await page.evaluate(() => {
    const D = window.DREAM_ARC_DEBUG;
    const xyz = ({ x, y, z }) => [x, y, z];
    const points = ['1/16', 10, 0, 10000].map((u) => {
      const flat = D.flatTangentPoint(u, 0);
      const arc = D.arcSurfacePoint('1/8', u, 0);
      return {
        flat: xyz(flat), arc: xyz(arc), onSphere: arc.onSphere, residual: arc.residual,
        flatError: D.worldSphereError(1, flat).str, arcError: D.worldSphereError(1, arc).str,
        mismatch: D.relativeArcMismatch('1/8', 1, u, 0)?.str ?? null
      };
    });
    return {
      points, supremum: D.globalErrorSupremum('1/8', 1).str,
      offMeridian: D.arcSurfacePoint('1/8', 2, '3/5'),
      jet: D.jet2SagittaMismatch('4/3', 1), pool: D.radiusPoolMatrix(),
      rolling: Array.from({ length: 9 }, (_, m) => D.hypocycloidKinematics('1/8', 1, m * Math.PI / 4)),
      betweenCusps: D.hypocycloidKinematics('1/8', 1, Math.PI / 8),
      coincident: [0, Math.PI / 4, Math.PI / 2, 2 * Math.PI].map((phi) => D.hypocycloidKinematics(1, 1, phi)),
      primitive: [[8, 16, 24, 40], [-8, -16, -24, -40], [0, -4, 6, -10], [4, 0, 0, 0], [0, 0, 0, 0]]
        .map((q) => D.releaseScaleFixation(...q))
    };
  });
  const [nearStep, farStep, origin, largeStep] = result.points;
  equal('u = 1/16 gives the exact arc point and world residual', nearStep, {
    flat: ['1/16', '0', '0'], arc: ['1/10', '0', '1/20'], onSphere: true, residual: '0',
    flatError: '1/256', arcError: '-7/80', mismatch: '7/8'
  });
  equal('u = 10 gives the exact arc point and unbounded tangent residual', farStep, {
    flat: ['10', '0', '0'], arc: ['20/6401', '0', '1600/6401'], onSphere: true, residual: '0',
    flatError: '100', arcError: '-2800/6401', mismatch: '7/8'
  });
  equal('both residuals vanish at the common tangent point', [origin.flatError, origin.arcError], ['0', '0']);
  equal('relative mismatch is undefined at zero height', origin.mismatch, null);
  equal('exact global supremum of the arc error', result.supremum, '7/16');
  const bound = fraction(result.supremum);
  check('the large tangent step grows as u² while the arc approaches its strict bound',
    largeStep.flatError === '100000000' && Math.abs(fraction(largeStep.arcError)) < bound
    && near(Math.abs(fraction(largeStep.arcError)), bound));
  const offMeridian = result.offMeridian;
  const projection = meridianArc(1 / 8, Math.hypot(2, 3 / 5));
  const heading = Math.atan2(3 / 5, 2);
  check('the two-parameter Cayley chart preserves azimuth and stays on the sphere',
    offMeridian.onSphere && offMeridian.residual === '0'
    && closePoint(offMeridian.num, [projection[0] * Math.cos(heading), projection[0] * Math.sin(heading), projection[2]]));

  const { jet, pool } = result;
  equal('Jet2 solves both sagitta jets and has zero cubic increment', [jet.model, jet.world, jet.solves, jet.etaCubeZero],
    [['0', '0', '3/8'], ['0', '0', '1/2'], true, true]);
  equal('the Jet2 sagitta difference is exact', jet.str, '-1/8');
  check('the Jet2 sagitta difference has magnitude 1/8 < 1/2', Math.abs(fraction(jet.str)) === 1 / 8);
  equal('radius pool order', pool.radii, RADII);
  equal('radius pool counts diagonal zeros and off-diagonal nonzeros',
    [pool.diagonalZeros, pool.offDiagonalNonzeros], [6, 30]);
  check('all 36 radius-pool entries match the independent sphere equation',
    pool.matrix.length === RADII.length && pool.matrix.every((row, i) => row.length === RADII.length
      && row.every((error, j) => {
        const world = fraction(RADII[j]);
        const point = meridianArc(fraction(RADII[i]), 1);
        return (error === '0') === (i === j) && near(fraction(error), sphereResidual(point, [0, 0, world], world));
      })));

  for (const [m, sample] of result.rolling.entries()) {
    const phi = m * Math.PI / 4;
    const expected = rollingReference(1 / 8, phi);
    check(`rolling at ${m}π/4 has the correct cusp, contact, and turns`,
      sample.kExact === '8' && sample.cusps === 8 && sample.centerOffsetExact === '7/8'
      && near(sample.perimeterTurn, 8 * phi) && near(sample.ambientSpin, expected.spin)
      && sample.contactOnWorld && sample.contactOnSelf && sample.markerOnSelf && sample.onWorldSphere
      && closePoint(sample.center, expected.center) && closePoint(sample.contactNow, expected.contact)
      && closePoint(sample.markerPos, expected.contact), JSON.stringify(sample));
  }
  const mid = result.betweenCusps;
  check('between cusps the marker lies inside the world sphere',
    mid.markerOnSelf && !mid.onWorldSphere && sphereResidual(mid.markerPos, WORLD_CENTER, 1) < 0
    && closePoint(mid.markerPos, rollingReference(1 / 8, Math.PI / 8).marker));
  check('equal radii pin the marker at the origin throughout the orbit', result.coincident.every((sample) =>
    sample.coincident && sample.centerOffsetExact === '0' && sample.ambientSpin === 0
    && closePoint(sample.center, WORLD_CENTER) && closePoint(sample.markerPos, ORIGIN)));
  equal('projective release divides by the gcd and makes the first nonzero coordinate positive',
    result.primitive, [[1, 2, 3, 5], [1, 2, 3, 5], [0, 2, -3, 5], [1, 0, 0, 0], [0, 0, 0, 0]]);
}

function expectedLoci({ scene, value, lambda }) {
  const plane = { plane: 'z = 0' };
  const world = { centre: WORLD_CENTER, radius: 1 };
  const radius = fraction(value);
  if (scene === 'tangent') return {
    kissingNow: plane, flatTangentProbe: plane,
    selfArcProbe: { centre: [0, 0, 1 / 8], radius: 1 / 8 }, worldSphereMatch: world
  };
  if (scene === 'kissing') return {
    kissingNow: plane, selfArcProbe: { centre: [0, 0, radius], radius }, worldSphereMatch: world
  };
  if (scene !== 'projective') {
    if (radius === 1) return { kissingNow: world, hypocycloidTip: world };
    const self = { centre: rollingReference(radius, TAU * lambda).center, radius };
    return { kissingNow: world, rollingContactNow: self, hypocycloidTip: self };
  }
  const zoom = 2 ** (4 * lambda - 3);
  const zoomSphere = { centre: [0, 0, zoom], radius: zoom };
  const loci = { kissingNow: plane, zoomSpherePole: zoomSphere };
  if (value !== RAYS[3]) {
    loci.zoomPoint = zoomSphere;
    for (const name of RADII.slice(0, 5)) {
      const r = fraction(name);
      loci[`pierce_${name.replace('/', '_')}`] = { centre: [0, 0, r], radius: r };
    }
  }
  return loci;
}

async function stageGeometryChecks() {
  const plans = [
    ['tangent', 'uChoice', ['1/16', '1', '2', '10']],
    ['kissing', 'rNearChoice', ['1/8', '1/4', '1/2', '4/3', '2']],
    ['rolling', 'ratioChoice', ['1/8', '1/4', '1/2', '3/4', '1']],
    ['silence', 'silenceChoice', ['1/8', '1/2', '7/8', '1']],
    ['projective', 'rayChoice', RAYS]
  ];
  let sampled = 0;
  let worst = 0;
  const failures = [];
  for (const [scene, key, values] of plans) {
    for (const value of values) {
      for (const lambda of [0, 0.13, 0.5, 0.875, 1]) {
        const state = await page.evaluate(({ scene, key, value, lambda }) => {
          const D = window.DREAM_ARC_DEBUG;
          D.setState({ scene, [key]: value, lambda });
          return D.state;
        }, { scene, key, value, lambda });
        sampled++;
        const loci = expectedLoci({ scene, value, lambda });
        const points = state.activePoints;
        const tag = `${scene} ${value} λ=${lambda}`;
        if (state.scene !== scene || state[key] !== value || !near(state.lambda, lambda)
          || Object.keys(loci).length !== state.activeChecks.length) failures.push(tag);
        for (const item of state.activeChecks) {
          const locus = loci[item.name];
          const point = points[item.name];
          const residual = !locus || !closePoint(point, item.point) ? Infinity
            : locus.plane ? point[2] : sphereResidual(point, locus.centre, locus.radius);
          worst = Math.max(worst, Math.abs(residual));
          if (!near(residual, 0) || !near(item.residual, residual)) failures.push(`${tag} ${item.name}: ${residual}`);
          delete loci[item.name];
        }
        if (Object.keys(loci).length) failures.push(`${tag} missing ${Object.keys(loci).join(', ')}`);
        if (scene === 'rolling' || scene === 'silence') {
          const radius = fraction(value);
          const expected = rollingReference(radius, TAU * lambda);
          if (!closePoint(points.rollingCenter, expected.center) || !closePoint(points.hypocycloidTip, expected.marker)
            || (radius === 1 ? points.rollingContactNow !== null : !closePoint(points.rollingContactNow, expected.contact))) {
            failures.push(`${tag} rolling geometry`);
          }
        }
        if (scene === 'projective' && value !== RAYS[3]) {
          const direction = value === RAYS[2] ? [2, -3, 5] : [2, 3, 5];
          if (!closePoint(points.zoomPoint, pointOnRay(direction, 2 ** (4 * lambda - 3)))) failures.push(`${tag} zoom ray`);
          for (const name of RADII.slice(0, 5)) {
            if (!closePoint(points[`pierce_${name.replace('/', '_')}`], pointOnRay(direction, fraction(name)))) {
              failures.push(`${tag} ray at R=${name}`);
            }
          }
        }
      }
    }
  }
  check(`stage geometry in ${sampled} states, maximum residual ${worst.toExponential(3)}`,
    failures.length === 0, failures.slice(0, 8).join(' | '));

  const readouts = await page.evaluate(() => {
    const D = window.DREAM_ARC_DEBUG;
    D.setState({ scene: 'tangent', uChoice: '10', lambda: 1 });
    const tangent = D.snapshot.hud.big;
    D.setState({ scene: 'silence', silenceChoice: '1', lambda: 0.6 });
    const silence = D.snapshot.hud.big;
    D.setState({ scene: 'projective', rayChoice: '-8:-16:-24:-40', lambda: 0.75 });
    return { tangent, silence, projective: D.snapshot.readouts[4], zoom: D.state.activePoints.zoomPoint };
  });
  check('the tangent HUD shows the exact endpoint errors',
    readouts.tangent.includes('100') && readouts.tangent.includes('−2800/6401'), readouts.tangent);
  check('the coincidence HUD shows zero error', readouts.silence.includes('ℰ ≡ 0'), readouts.silence);
  check('zoom at R = 1 shows the ray intersection and its invariant',
    closePoint(readouts.zoom, [10 / 19, 15 / 19, 25 / 19])
    && /25\/38/.test(readouts.projective) && /10\/19, 15\/19, 25\/19/.test(readouts.projective), readouts.projective);
}

async function controlsChecks() {
  equal('the five experiment cards appear in order',
    await page.locator('#presets [data-preset]').evaluateAll((buttons) => buttons.map((button) => button.dataset.preset)),
    CARDS.map(([id]) => id));
  const evidence = await page.locator('#basis a[data-lean-gid]').evaluateAll((links) => ({
    blue: links.filter((link) => link.closest('.lean').querySelector('.ok .af')).length,
    green: links.filter((link) => {
      const ok = link.closest('.lean').querySelector('.ok');
      return Boolean(ok && ok.textContent.includes('LEAN ✓') && !ok.querySelector('.af'));
    }).length,
    gids: new Set(links.map((link) => link.dataset.leanGid)).size
  }));
  equal('the basis has 3 blue and 9 green distinct Lean links', evidence, { blue: 3, green: 9, gids: 12 });

  await page.locator('#infoBtn').click();
  check('the theory drawer opens on click', await page.locator('#drawer').isVisible());
  equal('the English drawer contains zero CJK strings', await cjkLeftovers(page), []);
  await page.locator('#drawerClose').click();
  check('the theory drawer closes on click', await page.locator('#drawer').isHidden());

  await page.evaluate(() => window.DREAM_ARC_DEBUG.setState({ scene: 'rolling', ratioChoice: '1/8', lambda: 0.1, lens: 'math' }));
  const lens = page.locator('#lensToggleBtn');
  const geometry = () => page.evaluate(() => {
    const { scene, ratioChoice, lambda, activePoints } = window.DREAM_ARC_DEBUG.state;
    return { scene, ratioChoice, lambda, activePoints };
  });
  const before = await geometry();
  const mathHud = await page.locator('#hudSub').textContent();
  await lens.click();
  await settle(page);
  equal('the lens button selects the ego reading', await lens.getAttribute('aria-pressed'), 'true');
  check('switching lenses changes the reading', await page.locator('#hudSub').textContent() !== mathHud);
  equal('switching lenses preserves the scene, parameters and geometry', await geometry(), before);
  await lens.click();
  equal('the lens button returns to the math reading', await lens.getAttribute('aria-pressed'), 'false');

  const handle = page.locator('#stageHandle');
  await handle.scrollIntoViewIfNeeded();
  await settle(page);
  const box = await handle.boundingBox();
  const to = await page.evaluate(() => window.DREAM_ARC_DEBUG.anchorPoint(0.4));
  check('the rolling handle exposes a drag path', box !== null && to !== null);
  if (box && to) {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(to.x, to.y, { steps: 12 });
    await page.mouse.up();
    const lambda = await page.evaluate(() => window.DREAM_ARC_DEBUG.state.lambda);
    check('dragging the stage handle moves λ from 0.1 toward 0.4', Math.abs(lambda - 0.4) < 0.03, String(lambda));
  }
}

async function layoutChecks() {
  for (const lang of ['zh', 'en']) {
    for (const [width, height, embed] of [[1440, 900, false], [920, 640, true], [920, 500, true], [390, 844, false]]) {
      const tag = `${lang} ${width}×${height}${embed ? ' embed' : ''}`;
      const view = await T.open(BOOK, ID, `?lang=${lang}${embed ? '&embed=1' : ''}`, {
        viewport: { width, height }, locale: lang === 'zh' ? 'zh-CN' : 'en-US', reducedMotion: 'reduce'
      });
      try {
        await settle(view, 120);
        const share = await viewportShare(view, '#stage');
        check(`${tag} gives the stage the required viewport share`, share >= (embed ? 0.4 : 0.28), String(share));
        for (const [i, [id, scene, key, value]] of CARDS.entries()) {
          const card = view.locator(`[data-preset="${id}"]`);
          if (!embed) await card.click();
          else if (i > 0) await view.locator('.tour [data-tour="next"]').click();
          await settle(view, 120);
          const state = await view.evaluate(() => window.DREAM_ARC_DEBUG.state);
          equal(`${tag} applies ${id}`, [state.preset, state.scene, state[key]], [id, scene, value]);
          const layout = await stageView(view, '#stage');
          const labels = await labelOverlaps(view, '#stage .tag');
          check(`${tag} ${scene} keeps the stage, controls and labels clear`,
            layout && !layout.layout.length && !layout.hud.length && !labels.length && (await overflowX(view)) <= 0,
            JSON.stringify({ layout, labels }));
          if (lang === 'en') equal(`${tag} ${scene} contains zero CJK strings`, await cjkLeftovers(view), []);
        }
      } finally {
        await view.context().close();
      }
    }
  }
}

async function interactionRegressions() {
  for (const [id, scene] of CARDS) {
    await page.locator(`#presets [data-preset="${id}"]`).click();
    await settle(page);
    equal(`${scene} legend has no amber swatches`, await page.locator('#legend .sw.am').count(), 0);
  }

  await page.locator('#rayChips [data-ray="4:0:0:0"]').click();
  await settle(page);
  const origin = await page.locator('#roProjective').innerText();
  check('the projective origin uses the primitive representative and belongs to every S(R)',
    origin.includes('[4:0:0:0] → [1:0:0:0]') && /∩.*S\(R\)/u.test(origin), origin);
  check('the projective origin readout has no null radius', !/null/i.test(origin), origin);

  const note = page.locator('#roNote');
  const hudRadius = page.locator('#hudBig');
  const visibleStageTags = page.locator('#stage .tag:visible');
  await page.locator('#rayChips [data-ray="8:16:24:40"]').click();
  for (const [lang, kissingPoint, piercingPoint, rationalCondition, scaleInvariant] of [
    ['en', 'affine kissing origin', 'rational point', 'if and only if', 'is invariant across every real scale R > 0'],
    ['zh', '公共吻点', '有理点', '当且仅当', '对一切实尺度 R > 0 均恒定不变']
  ]) {
    await page.locator(`[data-lang-set="${lang}"]`).click();
    await page.locator('#rayChips [data-ray="4:0:0:0"]').click();
    await settle(page);
    const originNote = await note.innerText();
    check(`${lang} projective origin note gives zero direction and the common kissing point`,
      originNote.includes('d = (0, 0, 0)') && /∈ ∩.*S\(R\)/u.test(originNote)
      && originNote.includes(kissingPoint), originNote);
    check(`${lang} projective origin note omits the piercing quotient and 2R`,
      !/\/\|d\|²|2R/u.test(originNote), originNote);

    for (const [lambda, radius, sphere] of [[0.125, 'R ≈ 0.177', 'S(≈0.177)'], [1, 'R = 2', 'S(2)']]) {
      await page.evaluate((lambda) => window.DREAM_ARC_DEBUG.setState({ lambda }), lambda);
      await settle(page);
      const hud = await hudRadius.innerText();
      const tags = await visibleStageTags.allInnerTexts();
      check(`${lang} projective origin HUD shows ${radius} at λ = ${lambda}`,
        hud.includes(radius) && !hud.includes('R = 0.177'), hud);
      check(`${lang} projective origin stage shows ${sphere} at λ = ${lambda}`,
        tags.includes(sphere), JSON.stringify(tags));
    }

    await page.locator('#rayChips [data-ray="8:16:24:40"]').click();
    // At λ = 0.125 the zoom radius is 2^(-5/2), outside the rational domain.
    for (const lambda of [1, 0.125, 1]) {
      await page.evaluate((lambda) => window.DREAM_ARC_DEBUG.setState({ lambda }), lambda);
      await settle(page);
      equal(`${lang} projective scale λ = ${lambda} is reached`,
        await page.evaluate(() => window.DREAM_ARC_DEBUG.state.lambda), lambda);
      const radius = lambda === 1 ? 'R = 2' : 'R ≈ 0.177';
      const hud = await hudRadius.innerText();
      const tags = await visibleStageTags.allInnerTexts();
      check(`${lang} projective upward HUD shows ${radius} at λ = ${lambda}`,
        hud.includes(radius) && !hud.includes('R = 0.177'), hud);
      check(`${lang} projective upward stage shows ${radius} and κ = 25/38 at λ = ${lambda}`,
        tags.includes(`${radius} · κ = 25/38`) && tags.every((tag) => !tag.includes('R = 0.177')),
        JSON.stringify(tags));
      const upwardNote = await note.innerText();
      check(`${lang} projective upward ray restores the piercing note at λ = ${lambda}`,
        upwardNote.includes('dz > 0') && upwardNote.includes('PR = (2R dz/|d|²)d')
        && upwardNote.includes(piercingPoint), upwardNote);
      check(`${lang} projective piercing has a rational-radius domain at λ = ${lambda}`,
        upwardNote.includes('PR ∈ ℚ³') && upwardNote.includes(rationalCondition)
        && upwardNote.includes('R ∈ ℚ>0'), upwardNote);
      check(`${lang} projective κ is invariant across every real scale at λ = ${lambda}`,
        upwardNote.includes('κ = z/(2R) = dz²/|d|² ∈ ℚ')
        && upwardNote.includes(scaleInvariant), upwardNote);
    }
    await page.locator('#infoBtn').click();
    const drawerItem = await page.locator(`#drawer .${lang} ol > li`).nth(4).innerText();
    check(`${lang} drawer item 5 states the rational-radius piercing domain`,
      drawerItem.includes('PR ∈ ℚ³') && drawerItem.includes(rationalCondition)
      && drawerItem.includes('R ∈ ℚ>0'), drawerItem);
    await page.locator('#drawerClose').click();
  }
  await page.locator('[data-lang-set="en"]').click();

  await page.locator(`#presets [data-preset="${CARDS[0][0]}"]`).click();
  await page.locator('#uChips [data-u="10"]').click();
  await page.locator('#now').press('End');
  const handle = page.locator('#stageHandle');
  await handle.scrollIntoViewIfNeeded();
  await settle(page);
  const state = () => page.evaluate(() => window.DREAM_ARC_DEBUG.state);
  const start = await state();
  equal('the tangent drag starts at u = 10 and λ = 1', [start.scene, start.uChoice, start.lambda], ['tangent', '10', 1]);
  const box = await handle.boundingBox();
  const [endpoint, midpoint] = await page.evaluate(() => {
    const debug = window.DREAM_ARC_DEBUG;
    return [debug.anchorPoint(1), debug.anchorPoint(0.5)];
  });
  check('the projected tangent anchors and room for a 10 CSS pixel off-center grab are available',
    box !== null && box.width > 20 && endpoint !== null && midpoint !== null);
  if (box && box.width > 20 && endpoint && midpoint) {
    const x = box.x + box.width / 2 - 10;
    const y = box.y + box.height / 2;
    equal('the off-center press point hits the tangent handle',
      await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.id, { x, y }), 'stageHandle');
    await page.mouse.move(x, y);
    await page.mouse.down();
    try {
      await page.mouse.move(x, y);
      equal('a stationary off-center tangent drag preserves exact λ = 1', (await state()).lambda, 1);
      await page.mouse.move(x, y + 1);
      await page.mouse.move(x, y);
      equal('returning to the off-center tangent press point restores exact λ = 1 before release',
        (await state()).lambda, 1);
    } finally {
      await page.mouse.up();
    }
    equal('releasing at the off-center tangent press point preserves exact λ = 1', (await state()).lambda, 1);

    await page.mouse.down();
    try {
      await page.mouse.move(x + midpoint.x - endpoint.x, y + midpoint.y - endpoint.y, { steps: 12 });
    } finally {
      await page.mouse.up();
    }
    const { lambda } = await state();
    check('moving the off-center tangent grab by the projected anchor delta selects λ within 0.03 of 0.5',
      Math.abs(lambda - 0.5) <= 0.03, String(lambda));
  }
}

await stageFirstChecks(T, BOOK, ID, { solid: true });
await layoutChecks();
await T.goto(BOOK, ID, '?lang=en');
await settle(page, 150);
await mathChecks();
await stageGeometryChecks();
await controlsChecks();
await interactionRegressions();
equal('zero browser console errors, page errors and failed requests', T.errors, []);
await T.finish();
