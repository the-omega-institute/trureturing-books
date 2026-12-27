import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { cjkLeftovers, overflowX, playsAfter, openStill, session, stageFirstChecks, solidPixels, settle } from '../../../../tools/node/viz-testkit.mjs';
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

const BOOK = 'quantum-geometry';
const ID = 'chair44-stereoscopic-tape-u64-addressing-sandbox';
const PRESETS = [
  'chairtile64-u64-folding-bit42-socket',
  'luban-keystone-7arms-inward-flip',
  'chairaddr64-20level-telescoping-zoom',
  'telescoping-4096-peeler-73chairs-plus-8',
  'f16-boolean-idempotent-8-core-vs-turing',
];
const T = await session();
const { page, check } = T;
page.setDefaultTimeout(5000);
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const choose = (attribute, value) => page.locator('[data-' + attribute + '="' + value + '"]').click();
const activePreset = () => page.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset');
const readouts = async () => {
  await settle(page);
  return page.locator('#ledger dd').allTextContents();
};
const scrub = (fraction) => page.locator('#lam').fill(String(fraction));

async function tileFrame(p, label) {
  const pixels = await solidPixels(p);
  check(label + ' lit markers meet the solid coverage gate', pixels?.share >= 0.12 && pixels.spread >= 0.04,
    JSON.stringify(pixels));
  const frame = await p.evaluate(() => {
    const stage = document.querySelector('#stage');
    const cv = stage.querySelector('canvas.solid-gl') || stage.querySelector('#cv');
    const copy = document.createElement('canvas');
    copy.width = cv.width;
    copy.height = cv.height;
    const ctx = copy.getContext('2d');
    ctx.drawImage(cv, 0, 0);
    const { data } = ctx.getImageData(0, 0, copy.width, copy.height);
    const edgeClear = (x, y) => data[4 * (y * copy.width + x) + 3] <= 32;
    const clearBorder = Array.from({ length: copy.width }, (_, x) => x).every(x => edgeClear(x, 0) && edgeClear(x, copy.height - 1)) &&
      Array.from({ length: copy.height }, (_, y) => y).every(y => edgeClear(0, y) && edgeClear(copy.width - 1, y));
    const sc = TRV.solids[0], { poly, bead } = sc;
    const tiles = [], markers = [];
    sc.poly = (key, mesh, style) => {
      tiles.push([key, mesh.faces.length / 6, style.alpha]);
      return poly(key, mesh, style);
    };
    sc.bead = (point, style) => {
      markers.push({ point, radius: style.r * sc.lw / sc.unit });
      return bead(point, style);
    };
    try { window.__VIZ_API__.renderNow(); }
    finally { Object.assign(sc, { poly, bead }); }
    const separated = markers.every(({ point, radius }, i) => markers.slice(i + 1).every(other =>
      Math.hypot(...point.map((coordinate, axis) => coordinate - other.point[axis])) > radius + other.radius));
    return { tiles, markers: markers.length, separated, clearBorder };
  });
  equal(label + ' keeps 64 separate markers inside the canvas', [frame.markers, frame.separated, frame.clearBorder],
    [64, true, true]);
  equal(label + ' keeps the 56 body and eight head cells translucent',
    frame.tiles.filter(([, , alpha]) => alpha > 0 && alpha < 1).map(([key, count]) => [key, count]).sort(),
    [['amber', 1], ['cyan', 55], ['magenta', 8]]);
}

async function litGeometry(p, label) {
  const pixels = await solidPixels(p);
  const painted = await p.evaluate(() => {
    const cv = document.querySelector('#stage canvas.solid-gl');
    const surface = document.createElement('canvas');
    surface.width = cv.width;
    surface.height = cv.height;
    const ctx = surface.getContext('2d');
    ctx.drawImage(cv,0,0);
    const data = ctx.getImageData(0,0,cv.width,cv.height).data;
    let covered = 0;
    for (let i=3;i<data.length;i+=4) if (data[i] > 32) covered++;
    return 4 * covered / data.length;
  });
  check(label + ' visible lit geometry including glass', pixels && painted > 0.04 && pixels.spread > 0.01, JSON.stringify([pixels,painted]));
}

async function figureFrame(p, label, lang, index) {
  const info = await p.evaluate(() => {
    const { preset, t, playing } = window.__VIZ_API__.getState();
    const stage = document.querySelector('[data-thumb]').getBoundingClientRect();
    const fits = TRV.shot
      ? stage.x === 0 && stage.y === 0 && stage.width === innerWidth && stage.height === innerHeight
      : document.documentElement.scrollHeight === innerHeight;
    return [preset, t, playing, document.querySelector('#readouts .key dd').textContent,
      document.querySelector('#stageTitle').innerText, fits];
  });
  equal(label + ' shows the stopped card with its localized title and key quantity', info,
    [PRESETS[index], TIMES[index], false, KEYS[index], TITLES[lang][index], true]);
  equal(label + ' fits width and hides the auxiliary strip',
    [await overflowX(p), await p.locator('.strip').isVisible()], [0, false]);
  const facts = ['bit 21 → 42 · 56 + 8 = 64', '1 + 7 = 8 · 8 × 7 = 56', '0o 12400000000000000070',
    '4096 = 3584 + 448 + 56 + 8', '8 / 4096 = 1/512'];
  equal(label + ' displays the computed result on stage',
    (await p.locator('#stageFact:visible').innerText()).replace(/\s+/g, ' '), facts[index]);
  if (lang === 'en') equal(label + ' no visible Chinese', await cjkLeftovers(p), []);
  if (index === 0) await tileFrame(p, label);
  else await litGeometry(p, label);
  if (index === 2) await addressFrame(p, label, 0, ADDRESS_CASES[0]);
}

async function figures(lang) {
  await page.setViewportSize({ width: 334, height: 500 });
  for (const [index, preset] of PRESETS.entries()) {
    const label = lang + ' ' + preset;
    await T.goto(BOOK, ID, '?embed=1&lang=' + lang + '&preset=' + preset);
    await settle(page);
    equal(label + ' enters cited figure mode', await page.locator('html').getAttribute('data-figure'), '1');
    await figureFrame(page, 'Cited ' + label, lang, index);
    if (index === 4) {
      const stage = await page.locator('#stage').boundingBox();
      await page.mouse.move(stage.x + stage.width / 2, stage.y + 94);
      await page.mouse.down();
      await page.mouse.move(stage.x + stage.width / 2, stage.y + 219, { steps: 5 });
      await page.mouse.up();
      await settle(page);
      const bounds = await page.locator('#stage .tags .tag:visible').evaluateAll(tags => tags
        .filter(tag => /^[01]$/.test(tag.textContent)).map(tag => tag.getBoundingClientRect().toJSON())
        .sort((a, b) => a.top - b.top));
      check(label + ' all eight tape digits stay separate after orbit', bounds.length === 8 &&
        bounds.every((box, i) => box.top >= stage.y && box.bottom <= stage.y + stage.height &&
          (!i || bounds[i - 1].bottom <= box.top)), JSON.stringify(bounds));
    }
    if (index === 2 && lang === 'en') {
      await page.selectOption('#sample', '3');
      await scrub(0.95);
      await settle(page);
      await addressFrame(page, 'Cited binary core at level twenty', 19, ADDRESS_CASES[2]);
      const stage = await page.locator('#stage').boundingBox();
      await page.mouse.move(stage.x + stage.width / 2, stage.y + 92);
      await page.mouse.down();
      await page.mouse.move(stage.x + stage.width / 2, stage.y + 212, { steps: 5 });
      await page.mouse.up();
      await settle(page);
      await addressFrame(page, 'Tilted binary core', 19, ADDRESS_CASES[2]);
      await cardTransition('Embedded tour', '[data-tour="next"]', TIMES[3], 'rewind');
    }
    const p = await openStill(T, BOOK, ID, preset, lang);
    try {
      await figureFrame(p, 'Print ' + label, lang, index);
      check(label + ' compact readouts and strip outside stage', await p.evaluate(() =>
        document.querySelectorAll('#readouts > div:not(.key)').length <= 6 &&
        !document.querySelector('#stage .strip') && Boolean(document.querySelector('#stage ~ .strip'))));
      if (index === 0) {
        const still = await p.evaluate(card => {
          const { t, playing } = window.__VIZ_API__.getState();
          document.querySelector(`[data-preset="${card}"]`).click();
          const next = window.__VIZ_API__.getState();
          return [t, playing, next.t, next.playing];
        }, preset);
        equal('Print tile selection settles immediately', still, [TIMES[0], false, TIMES[0], false]);
        check('Print tile hides the scrub control', !(await p.locator('#scrubHandle').isVisible()));
      }
    } finally { await p.context().close(); }
  }
}

async function drag(selector, dx) {
  const b = await page.locator(selector).boundingBox();
  const x = b.x + b.width / 2, y = b.y + b.height / 2;
  await page.mouse.move(x,y);
  await page.mouse.down();
  await page.mouse.move(x + dx,y,{steps: 3});
  await page.mouse.up();
  await settle(page);
}

const TIMES = [0.59,0.21,0.04,0.16,0.55];
const TITLES = {
  en: ['ChairTile64 · Body and head', 'Luban lock · Keystone and arms', 'ChairAddr64 · Twenty levels',
    '4,096 voxels · Shell peeler', 'Boolean core · Carry comparison'],
  zh: ['ChairTile64 · 椅身与读写头', '鲁班锁 · 一榫七臂', 'ChairAddr64 · 二十层', '4096 格 · 伸缩剥壳', '布尔核心 · 进位对照']
};
const KEYS = ['56 + 8 = 64','1 + 7 = 8','1 / 20','8 / 4096 ≈ 0.195%','1 / 512'];

// In §38.42 the deep witness enters outer arms 1, 2 and 4, then uses
// the origin arm down to the side-four keystone. The other paths use corner shells.
const ADDRESS_CASES = [
  { sample: '0', header: '7', digits: '124' + '0'.repeat(15) + '70', spatial: 20 },
  { sample: '2', header: 'F', digits: '7'.repeat(18) + '34', spatial: 19 },
  { sample: '3', header: 'F', digits: '2' + '5'.repeat(19), spatial: 1 },
];

async function addressFrame(p, label, level, { header, digits, spatial }) {
  const frame = await p.evaluate(() => {
    const sc = TRV.solids[0], { line, bead } = sc;
    const canvas = document.querySelector('#trace');
    const ctx = canvas.getContext('2d'), fillText = ctx.fillText;
    const color = role => TRV.css('--tr-' + role) || TRV.palette[role];
    const ray = [], stationDots = [], glyphs = [];
    let connector;
    const across = ([x, y]) => x * Math.cos(sc.cam.yaw) - y * Math.sin(sc.cam.yaw);
    sc.line = (points, style) => {
      if (style.width === 2 && [color('cyan'), color('violet')].includes(style.color)) {
        ray.push({ count: points.length, dashed: Boolean(style.dash) });
      }
      if (style.width === 1.5 && style.color === color('amber')) connector = points[0];
      return line(points, style);
    };
    sc.bead = (point, style) => {
      if (across(point) < -0.9) stationDots.push({ point, active: style.color === color('amber') });
      return bead(point, style);
    };
    ctx.fillStyle = color('amber');
    const amber = ctx.fillStyle;
    ctx.fillText = function (text, ...args) {
      glyphs.push({ text, active: this.fillStyle === amber });
      return fillText.call(this, text, ...args);
    };
    try { window.__VIZ_API__.renderNow(); }
    finally { Object.assign(sc, { line, bead }); ctx.fillText = fillText; }
    const word = document.querySelector('#ledger dd').textContent.split('\n')[1].slice(2);
    const stage = document.querySelector('#stage').getBoundingClientRect();
    const ribbon = canvas.getBoundingClientRect();
    const ratio = canvas.width / canvas.clientWidth;
    const bitValues = !canvas.clientWidth ? null : Array.from({ length: 64 }, (_, i) => {
      const x = 2 + (i + 0.60) * (canvas.clientWidth - 4) / 64;
      const y = 5 + 0.25 * (canvas.clientHeight - 10);
      return Number(ctx.getImageData(Math.floor(x * ratio), Math.floor(y * ratio), 1, 1).data[3] > 128);
    });
    return { word, ray, stationDots, connector, glyphs, bitValues,
      across: stationDots.map(({ point }) => across(point)),
      heights: stationDots.map(({ point }) => sc.p(point)[1]),
      hud: document.querySelector('#stageFact mark').textContent,
      address: document.querySelector('#stageFact').innerText,
      figure: TRV.figure || TRV.still,
      ribbonVisible: ribbon.width > 0 && ribbon.top >= stage.bottom - 1 && (!(TRV.figure || TRV.still) || ribbon.bottom <= innerHeight + 1) };
  });
  const bits = Number.parseInt(header, 16).toString(2).padStart(4, '0') +
    Array.from(digits, digit => Number(digit).toString(2).padStart(3, '0')).join('');
  const exactHex = BigInt('0b' + bits).toString(16).toUpperCase().padStart(16, '0');
  equal(label + ' exact word and visible octal slots', [frame.word, frame.address, frame.hud],
    ['0x' + exactHex, '0o ' + digits, digits[level]]);
  if (!frame.figure) {
    equal(label + ' phase follows the active station', await p.locator('#phases .current').textContent(),
      level === 0 ? 'Root slot' : level < spatial ? 'Descend levels' : 'Throat suffix');
    equal(label + ' exact u64 and canvas ribbon bits', frame.bitValues?.join(''), bits);
    equal(label + ' highlights the active digit on the actual ribbon',
      [frame.glyphs.map(({ text }) => text).join(''), frame.glyphs.flatMap(({ active }, i) => active ? [i] : [])],
      [header + digits, [level + 1]]);
    check(label + ' ribbon is visible below the scene', frame.ribbonVisible && await p.locator('#trace').isVisible());
  }
  const expectedRay = [];
  if (spatial > 1) expectedRay.push({ count: spatial, dashed: false });
  if (spatial < 20) expectedRay.push({ count: 21 - spatial, dashed: true });
  equal(label + ' separates the spatial ray and suffix', frame.ray, expectedRay);
  equal(label + ' marks all 20 stations and connects the active one', [
    frame.stationDots.length, frame.stationDots.flatMap(({ active }, i) => active ? [i] : []),
    frame.connector,
  ], [20, [level], frame.stationDots[level]?.point]);
  let orientation = 7;
  const offsets = Array.from(digits, (value, i) => {
    const digit = Number(value);
    const offset = i < spatial - 1 && digit === orientation ? 0.25 : (digit % 2) / 2;
    orientation = digit === orientation ? orientation : 7 - digit;
    return offset;
  });
  check(label + ' stations follow the specified slots and occupy different heights',
    frame.stationDots.every((_, i) => (i === 0 || frame.heights[i] - frame.heights[i - 1] > 5) &&
      Math.abs(frame.across[i] - (-1.07 + offsets[i] * 0.25)) < 1e-9));
}

async function tapRootCells() {
  const picks = await page.evaluate(() => {
    const sc = TRV.solids[0], api = window.__VIZ_API__;
    const rect = document.querySelector('#cv').getBoundingClientRect();
    const hits = [], cells = new Set();
    for (let y = 50; y < rect.height - 40 && hits.length < 12; y += 12) {
      for (let x = 20; x < rect.width - 20 && hits.length < 12; x += 12) {
        const clientX = rect.left + x, clientY = rect.top + y;
        const target = document.elementFromPoint(clientX, clientY);
        if (!sc.el.contains(target) || target.closest('button, select')) continue;
        const hit = sc.hit({ clientX, clientY });
        if (!hit) continue;
        // The nearest cell center gives the root coordinates independently of mesh face ordering.
        const xyz = hit.point.map(v => Math.floor(v / 0.405 + 2));
        if (cells.has(xyz.join())) continue;
        cells.add(xyz.join());
        for (const type of ['pointerdown', 'pointerup']) {
          target.dispatchEvent(new PointerEvent(type, {
            pointerId: 44, pointerType: 'mouse', isPrimary: true, bubbles: true, clientX, clientY
          }));
        }
        api.renderNow();
        const point = document.querySelector('#ledger dd').textContent.split('\n')[0];
        hits.push({ material: hit.id, xyz, point });
      }
    }
    api.setSample(0);
    return hits;
  });
  const materials = new Set(picks.map(h => h.material));
  check('Taps reach repeated cells in multiple materials', materials.size >= 2 && picks.length >= 6 &&
    [...materials].some(id => picks.filter(h => h.material === id).length >= 3));
  equal('Picked coordinates match the displayed root cells', picks.map(h => h.point), picks.map(({ xyz }) =>
    '(' + xyz.map(v => (v * 2 ** 18).toLocaleString('en-US')).join(', ') + ')'));
  await settle(page);
}

async function tapBeforeLevelRenders() {
  await choose('preset', PRESETS[2]);
  await settle(page);
  await page.locator('#stage').scrollIntoViewIfNeeded();
  await tapRootCells();
  const race = await page.evaluate(() => {
    const sc = TRV.solids[0], api = window.__VIZ_API__;
    api.renderNow();
    const rect = document.querySelector('#cv').getBoundingClientRect();
    const p = sc.p([0.6075, -0.6075, 0.6075]);
    for (let dy = -16; dy <= 16; dy += 2) for (let dx = -16; dx <= 16; dx += 2) {
      const clientX = rect.left + p[0] + dx, clientY = rect.top + p[1] + dy;
      const target = document.elementFromPoint(clientX, clientY);
      if (!sc.el.contains(target) || target.closest('button, select')) continue;
      const hit = sc.hit({ clientX, clientY });
      if (!hit || hit.point.map(v => Math.round(v / 0.405 + 1.5)).join() !== '3,0,3') continue;
      sc.el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
      const pending = api.getState().level;
      const visible = [document.querySelector('#stageSub').textContent,
        document.querySelector('#stageFact mark').textContent];
      // The synthetic tap is in the same browser task, before the renderer can consume the pending level.
      for (const type of ['pointerdown', 'pointerup']) {
        target.dispatchEvent(new PointerEvent(type, {
          pointerId: 41, pointerType: 'mouse', isPrimary: true, bubbles: true, clientX, clientY
        }));
      }
      api.renderNow();
      return [pending, visible, api.getState().level, ...document.querySelector('#ledger dd').textContent.split('\n')];
    }
    return null;
  });
  // Root cell (3, 0, 3) starts at octants 5, 5, then eighteen zeros, with header 7.
  equal('A tap between frames addresses the displayed root voxel', race,
    [1, ['Level 1 / 20', '1'], 0, '(786,432, 0, 786,432)', '↔ 0x7B40000000000000', '↔ (786,432, 0, 786,432)']);
}

async function cardTransition(label, selector, still, interrupt) {
  const trace = await page.evaluate(({ selector, interrupt }) => {
    const sc = TRV.solids[0], api = window.__VIZ_API__;
    const snap = () => [api.getState().t, Math.round(sc.cam.zoom * 100)];
    const button = document.querySelector(selector);
    button.click();
    const start = snap();
    TRV.kit.flush();
    const end = snap();
    if (interrupt === 'sample') {
      button.click();
      const sample = document.querySelector('#sample');
      sample.value = '3';
      sample.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
      document.querySelector('[data-tour="prev"]').click();
      document.querySelector('#rew').click();
    }
    TRV.kit.flush();
    return [start, end, snap(), ...(interrupt === 'sample' ? [api.getState().sample] : [])];
  }, { selector, interrupt });
  equal(label + ' animates into the still and responds to interruption', trace,
    [[0, 84], [still, 100], [0, 100], ...(interrupt === 'sample' ? [3] : [])]);
}

async function geometry() {
  const meshes = () => page.evaluate(() => {
    const sc = TRV.solids[0], poly = sc.poly, objects = [];
    sc.poly = (key,m,s) => {
      objects.push({ key, alpha: s.alpha, count: m.faces.length, vertices: m.vertices });
      return poly(key,m,s);
    };
    try { window.__VIZ_API__.renderNow(); } finally { sc.poly = poly; }
    return objects;
  });
  await choose('preset',PRESETS[1]);
  await settle(page);
  await drag('#scrubHandle',-65);
  check('Dragging the arm explodes the joint', Number(await page.locator('#lam').inputValue()) < 0.21);
  const samples = [];
  for (const t of [0,0.5,1]) {
    await scrub(t);
    await settle(page);
    const parts = await meshes();
    check('All pieces translucent at ' + t, parts.length >= 9 && parts.every(p => p.alpha > 0 && p.alpha < 1));
    const joint = parts.filter(p => p.key.startsWith('arm-') || p.key === 'keystone');
    const center = joint.find(p => p.key === 'keystone');
    equal('Each sub-chair has 24 exterior faces',joint.map(p => p.count),Array(8).fill(24));
    const cells = p => p.vertices.filter((_,i) => i % 8 === 0);
    const step = Math.abs(center.vertices[1][0]-center.vertices[0][0]);
    const first = cells(center)[0];
    const coords = p => cells(p).map(v => v.map((x,j) => (x-first[j])/step+1));
    samples.push(coords(joint.find(p => p.key==='arm-0'))[0][0]);
    if (t === 1) {
      const code = v => v.map(Math.round).join('');
      const keys = coords(center).map(code);
      equal('Seven inner voxels, socket 222 vacant',keys.sort(),['111','112','121','122','211','212','221']);
      const all = joint.flatMap(p => coords(p).map(code));
      check('The seven arms each give up their interior corner',new Set(all).size === 56 &&
        joint.filter(p => p !== center).every(p => {
          const d = Number(p.key.at(-1));
          return coords(p).every(v => v.every((x,i) => (Math.round(x) >> 1) === (d >> i & 1)));
        }));
    }
  }
  check('Arms travel continuously toward a fixed center',samples[0]<samples[1] && samples[1]<samples[2] &&
    Math.abs(samples[1]-(samples[0]+samples[2])/2)<1e-8);
  await choose('preset',PRESETS[2]);
  await settle(page);
  for (const fixture of ADDRESS_CASES) {
    await page.selectOption('#sample', fixture.sample);
    for (let level = 0; level < 20; level++) {
      await scrub(level / 20);
      await settle(page);
      await addressFrame(page, 'Live witness ' + fixture.sample + ' level ' + (level + 1), level, fixture);
    }
  }
  await page.selectOption('#sample', '0');
  await tapBeforeLevelRenders();
  await choose('preset',PRESETS[3]);
  await settle(page);
  const parts = await meshes();
  equal('Visible nested chair count and four selectable layers',
    [parts.filter(p=>p.key.startsWith('chair-')).length,parts.filter(p=>p.key.startsWith('layer-')).length],[73,4]);
  const click = await page.evaluate(() => {
    const scene = TRV.solids[0], rect = scene.el.getBoundingClientRect();
    for (let x = 0.25; x < 0.75; x += 0.03) {
      const clientX = rect.left + x*rect.width, clientY = rect.top + 0.52*rect.height;
      if (scene.hit({clientX,clientY})?.id === 'layer-3') return [clientX,clientY];
    }
    return null;
  });
  check('3D outer shell is pickable', Boolean(click));
  if (click) await page.mouse.click(...click);
  await settle(page);
  equal('Click peels the outer layer',await page.locator('#shell').inputValue(),'1');
  for (const i of [3,2,1,0]) {
    await page.selectOption('#shell',String(i));
    await settle(page);
    equal('Shell selection ' + i, (await meshes()).filter(p=>p.key.startsWith('layer-')).length,4-i);
  }
  const histogram = await page.evaluate(() => {
    const counts = [0,0,0,0], unique = new Set();
    for (let n=0; n<4096; n++) {
      const {point} = window.__VIZ_API__.decodeChair12WithShell(n);
      const m = Math.min(...point);
      counts[m < 8 ? 0 : m < 12 ? 1 : m < 14 ? 2 : 3]++;
      unique.add(point.join());
    }
    return [...counts,unique.size];
  });
  equal('Geometric shell census over all words',histogram,[3584,448,56,8,4096]);
}

async function exactChecks() {
  const mismatch = await page.evaluate(() => {
    const { encodeChairAddr64, decodeChairAddr64 } = window.__VIZ_API__;
    let seed = 193;
    const next = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) >>> 12;
    const side = 2 ** 20;
    const points = Array.from({ length: 2048 }, () => [next(), next(), next()]);
    for (let size = 2; size < side; size *= 2) {
      const edge = side - size;
      for (const delta of [-1, 0, 1]) {
        points.push(Array(3).fill(edge + delta), [edge, edge + delta, side - 1]);
      }
    }
    for (const p of points) {
      const word = encodeChairAddr64(p);
      const result = decodeChairAddr64(word);
      const depth = 20 - Math.ceil(Math.log2(Math.max(2, side - Math.min(...p))));
      if (result.depth !== depth || result.point.some((v, i) => v !== p[i])) return [p, word.toString(16), result.point, depth, result.depth];
    }
    return null;
  });
  equal('Twenty-bit coordinates preserve points and geometric depth at every shell boundary', mismatch, null);
  await choose('preset', PRESETS[0]);
  equal('ChairTile64 partitions all 64 bits with disjoint body and head masks', await readouts(), [
    '56 + 8 = 64', '0x33FF33FFFFFFFFFF', '0xCC00CC0000000000',
    'idx = x + 4y + 16z\n(1, 1, 1) → 111₄ = 21\n(2, 2, 2) → 222₄ = 42',
    '0x0000000000000000\n0xFFFFFFFFFFFFFFFF',
  ]);

  await choose('preset', PRESETS[1]);
  let rows = await readouts();
  equal('Luban lock has a seven-cell keystone and seven disjoint seven-cell arms',
    [rows[0], rows[1], rows[2].split('\n'), rows[3], rows[4]],
    ['8 × 7 = 56', '0x0000026006600000\n{21, 22, 25, 26, 37, 38, 41}',
      ['0 → 7 · 0x0000000000130033', '1 → 6 · 0x00000000008C00CC',
        '2 → 5 · 0x0000000031003300', '3 → 4 · 0x00000000C800CC00',
        '4 → 3 · 0x0033001300000000', '5 → 2 · 0x00CC008C00000000',
        '6 → 1 · 0x3300310000000000'], 'Pass', '0D · (2, 2, 2)']);

  await choose('preset', PRESETS[2]);
  await settle(page);
  rows = await readouts();
  const roundTrip = rows[0].split('\n');
  equal('Twenty-level deep witness survives encoding and decoding',
    [roundTrip[0], roundTrip[2], rows[1]],
    ['(524,289, 262,145, 131,073)', '↔ (524,289, 262,145, 131,073)', '4 + 20 × 3 bits\nHeader 0x7 · Throat flag 0']);
  check('Deep witness has a sixteen-digit u64 address', /^↔ 0x[0-9A-F]{16}$/.test(roundTrip[1]));
  await scrub(1);
  await settle(page);
  equal('Address scrubber reaches level twenty', await page.locator('#stageSub').textContent(), 'Level 20 / 20');
  const sample = page.locator('#sample');
  equal('Address picker offers four witnesses', await sample.locator('option').count(), 4);
  for (const [value, point] of [['1', '(0, 0, 0)'], ['2', '(786,432, 786,432, 786,431)'], ['3', '(1,048,574, 1,048,575, 1,048,574)']]) {
    await sample.selectOption(value);
    rows = await readouts();
    equal('Round-trip witness ' + value, [rows[0].split('\n')[0], rows[0].split('\n')[2]], [point, '↔ ' + point]);
  }
  await sample.selectOption('0');

  await choose('preset', PRESETS[3]);
  await settle(page);
  rows = await readouts();
  equal('All 4096 address words round-trip to unique coordinates', rows[0], '4,096 / 4,096 · 4,096 / 4,096');
  await page.evaluate(() => {
    const shell = document.querySelector('#shell');
    shell.value = '1';
    shell.dispatchEvent(new Event('change', { bubbles: true }));
    document.querySelector('#rew').click();
  });
  await settle(page);
  const rewound = await page.evaluate(() => {
    const scene = TRV.solids[0], poly = scene.poly, layers = [];
    scene.poly = (key, ...args) => {
      if (key.startsWith('layer-')) layers.push(key);
      return poly(key, ...args);
    };
    try { window.__VIZ_API__.renderNow(); } finally { scene.poly = poly; }
    return [document.querySelector('#shell').value, document.querySelector('#stageSub').textContent,
      Number(document.querySelector('#lam').value), layers.includes('layer-3')];
  });
  equal('Select and rewind in one event restores the outer shell', rewound, ['0', 'Shell 3 · 3,584', 0, true]);
  equal('Peeler accounts for 73 chairs and eight throat escapes', rows.slice(2), [
    '3,584 = 64 × 56\n448 = 8 × 56\n56 = 1 × 56\n8',
    '4088 = 73 × 56 = 584 × 7\n73 = |PG(2, F₈)|',
    '{511, 950, 1389, 1828, 2267, 2706, 3145, 4095}\nOuter-arm prime step · 439 = 512 − 73',
  ]);
  const shells = [];
  for (const fraction of [0, 0.25, 0.5, 1]) {
    await scrub(fraction);
    shells.push(Number((await readouts())[1].split(' · ')[1].replace(/[, ]/g, '').replace('voxels', '')));
  }
  equal('Scrubbing peels the four shells in order', shells, [3584, 448, 56, 8]);

  await choose('preset', PRESETS[4]);
  equal('F16 Boolean core and carry comparison', await readouts(), [
    '8 / 4096 = 1/512 = 0.1953125%',
    'F₁₆ = F₂[z]/(z⁴ + z + 1)\nz² = z ⇒ z ∈ {0, 1}\n{0, 1}³ · {0x0, 0xF}³',
    '4088 = 56 + 4032 = (1 + 72) × 56',
    '01111111 → 10000000\n8 bit flips',
    '(1, 1, 1) → (2, 1, 1)\n(21 & ~3) | 2 = 22',
  ]);
  for (const [fraction, caption, expected] of [
    [0, 'Initial addresses', '01111111'],
    [0.1, 'Initial addresses', '01111111'],
    [0.12, 'Ripple carry', '01111110'],
    [0.25, 'Ripple carry', '01111100'],
    [0.35, 'Ripple carry', '01111000'],
    [0.45, 'Ripple carry', '01110000'],
    [0.56, 'Ripple carry', '01100000'],
    [0.67, 'Ripple carry', '01000000'],
    [0.78, 'Ripple carry', '00000000'],
    [0.89, 'Read result', '10000000'],
    [1, 'Read result', '10000000'],
  ]) {
    await scrub(fraction);
    await settle(page);
    const digits = (await page.locator('#stage .tags .tag:visible').allTextContents())
      .filter(text => /^[01]$/.test(text)).reverse().join('');
    equal('Carry phase matches displayed tape at ' + fraction, [
      await page.locator('#stageSub').textContent(),
      await page.locator('#phases .current').textContent(),
      digits,
    ], [caption, caption, expected]);
  }
}

async function controlChecks(label, lang) {
  equal(label + ' opens with all five presets', [
    await page.locator('html').getAttribute('lang'),
    await page.locator('[data-preset]').evaluateAll(buttons => buttons.map(button => button.dataset.preset)),
    await activePreset(),
  ], [lang === 'zh' ? 'zh-CN' : 'en', PRESETS, PRESETS[0]]);
  for (const preset of PRESETS) {
    await choose('preset', preset);
    await settle(page);
    equal(label + ' selects ' + preset, await activePreset(), preset);
    const model = page.locator('#model');
    equal(label + ' NUM hides model ' + preset, await model.isVisible(), false);
    const values = await readouts();
    await choose('lens', 'model');
    equal(label + ' MODEL shows explanation and preserves NUM values ' + preset,
      [await model.isVisible(), await page.locator('[data-lens="model"]').getAttribute('aria-pressed'), await readouts()],
      [true, 'true', values]);
    await choose('lens', 'num');
    equal(label + ' restores NUM ' + preset,
      [await model.isVisible(), await page.locator('[data-lens="num"]').getAttribute('aria-pressed')], [false, 'true']);
    await settle(page);
    await litGeometry(page, label + ' ' + preset);
  }
  await choose('preset', PRESETS[0]);
  const title = await page.locator('#stageTitle').textContent();
  const target = lang === 'en' ? 'zh' : 'en';
  await choose('lang-set', target);
  equal(label + ' switches language in place', [
    await page.locator('html').getAttribute('lang'), await page.locator('#stageTitle').textContent(), await activePreset(),
  ], [target === 'zh' ? 'zh-CN' : 'en', target === 'zh' ? 'ChairTile64 · 椅身与读写头' : 'ChairTile64 · Body and head', PRESETS[0]]);
  await choose('lang-set', lang);
  equal(label + ' restores title', await page.locator('#stageTitle').textContent(), title);

  await page.locator('#rew').click();
  equal(label + ' rewind resets progress', await page.locator('#tau').textContent(), 'λ 0%');
  check(label + ' play advances progress', await playsAfter(page, () => page.locator('#play').click()));
  await page.locator('#rew').click();
  equal(label + ' rewind stops playback', await page.locator('#play').getAttribute('aria-pressed'), 'false');
  await page.locator('#infoBtn').focus();
  await page.keyboard.press('Space');
  equal(label + ' Space opens theory without starting playback',
    [await page.locator('#tau').textContent(), await page.locator('#play').getAttribute('aria-pressed')], ['λ 0%', 'false']);
  const drawer = page.locator('#drawer');
  check(label + ' theory dialog mirrors visible evidence without duplicate IDs', await page.evaluate(() => {
    const side = [...document.querySelectorAll('#evidence .lean')];
    const dialog = document.querySelector('#drawer .sheet[role="dialog"]');
    const copies = [...dialog.querySelectorAll('#drawerNotes .lean, #drawerEvidence .lean')];
    const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
    return dialog.checkVisibility() && new Set(ids).size === ids.length &&
      side.length === copies.length && side.every((box, i) => box.checkVisibility() &&
        box.className === copies[i].className && box.innerText === copies[i].innerText &&
        box.querySelector('a')?.href === copies[i].querySelector('a')?.href);
  }));
  const gids = await drawer.locator('[data-lean-gid]').evaluateAll(links => links.map(link => link.dataset.leanGid));
  equal(label + ' evidence dialog contains distinct declarations and open boundary',
    [await drawer.isVisible(), gids.length, new Set(gids).size, await drawer.locator('[data-axiom-free] [data-lean-gid]').count(), await drawer.locator('.open .ok').textContent()],
    [true, 22, 22, 8, 'OPEN']);
  await page.keyboard.press('Escape');
  equal(label + ' closes evidence dialog', await drawer.isVisible(), false);
}

try {
  await T.goto(BOOK, ID, '?lang=en');
  await shellChecks();
  await exactChecks();
  if (T.results.every(result => result.ok)) {
    await geometry();
    for (const lang of ['en', 'zh']) await figures(lang);
    await page.setViewportSize({ width: 1440, height: 900 });
    await T.goto(BOOK, ID, '?lang=en');
    await settle(page);
    await tileFrame(page, 'Standalone tile');
    await cardTransition('Standalone address card', '[data-preset="' + PRESETS[2] + '"]', TIMES[2], 'sample');
    await stageFirstChecks(T, BOOK, ID, { solid: true });
    for (const [size, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
      await page.setViewportSize({ width, height });
      for (const lang of ['zh', 'en']) {
        await T.goto(BOOK, ID, '?lang=' + lang);
        await controlChecks(size + ' ' + lang, lang);
        if (size === 'desktop') await T.goto(BOOK, ID, '?embed=1&lang=' + lang);
        await choose('tour', 'next');
        equal(size + ' ' + lang + ' tour next activates lock', await activePreset(), PRESETS[1]);
        await choose('tour', 'prev');
        equal(size + ' ' + lang + ' tour previous returns to tile', await activePreset(), PRESETS[0]);
      }
    }
  }
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
} finally {
  equal('no browser console, page, request or HTTP errors', T.errors, []);
  await T.finish();
}
