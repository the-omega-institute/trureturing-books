import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { openStill, session, settle, solidPixels, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const { screen } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const BOOK = 'quantum-geometry';
const ID = 'fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox';
const presets = [
  'flat-512-96updates-vs-fractal-1to4-renormalization',
  'frozen-2d-rule-deadlock-vs-bit3-homoiconic-breakthrough',
  'oqr0-64universe-rule110-attractor-and-23-eden-states',
  'reversible-feistel-bijection-zero-eden-toggle',
  'four-automata-paradigm-comparison-matrix',
];
const axiomFree = [
  'self_application_fragment_package', 'fractran_deterministic', 'fractran_stable', 'var_cube',
  'kappa_jet_one', 'orthogonal_triad_excess_quarter', 'hurwitz_core_unit', 'd2_d1',
];
const general = [
  'divMachine_positive_correct', 'recursive_page_table_walk', 'lookup_copy_zero_loss_and_nonanticipating_failure',
  'base_success_iff_noAdjacentOnes', 'zeckendorf_real_thread_injective', 'quaternion_fractran_order_separation',
  'mat2_det_mul', 'finite_record_pinching_idempotent', 'unread_state_orthogonal_projection',
  'pinching_discarded_coherence_mass', 'walsh_eight_channel_and_choi', 'fixed_cell_count',
  'cayley_circle_unit', 'target_factors_iff_continuous_partition',
];
const eden = [1, 2, 4, 5, 8, 9, 10, 16, 17, 18, 20, 21, 23, 29, 32, 34, 36, 40, 42, 43, 46, 53, 58];
const cycles = [[0], [7, 37, 55, 28, 22, 31, 49, 25, 61], [11, 47, 56, 44, 62, 35, 50, 59, 14]];
const sequence = n => Array.from({ length: n }, (_, i) => i);
const universes = sequence(64);
const T = await session();
const { check } = T;
const printable = value => JSON.stringify(value, (_, v) => typeof v === 'bigint' ? '0x' + v.toString(16) : v);
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + printable(actual)?.slice(0, 400) + ', expected ' + printable(expected)?.slice(0, 400));

const read = (page, id) => page.locator('[data-readout="' + id + '"]').textContent();
const state = page => page.evaluate(() => FRACTAL_CA_DEBUG.state);
async function card(page, index) {
  await page.locator('[data-preset="' + presets[index] + '"]').click();
  await settle(page);
}
async function scrub(page, tick) {
  await page.locator('#tick').fill(String(tick));
  await settle(page);
}

// Independent soluble reference. A voxel lights exactly when its L1 distance to an initially full tile
// is at most the elapsed ticks. Pack the resulting voxels only at the observation boundary.
const coords = (i, side) => [i % side, Math.floor(i / side) % side, Math.floor(i / (side * side))];
const gap = (x, lo, hi) => Math.max(lo - x, 0, x - hi);
const distances = sequence(8).map(tile => {
  const lo = coords(tile, 2).map(x => x * 4);
  return sequence(8).map(other => {
    const origin = coords(other, 2).map(x => x * 4);
    return universes.map(i => coords(i, 4).reduce((sum, x, axis) => sum + gap(origin[axis] + x, lo[axis], lo[axis] + 3), 0));
  });
});
function referenceTiles(seed, tick) {
  const sources = distances.filter((_, tile) => (seed >> tile) % 2);
  return sequence(8).map(tile => universes.reduce((word, i) =>
    sources.some(d => d[tile][i] <= tick) ? word + 2n ** BigInt(i) : word, 0n));
}

function referenceStep(macro) {
  return sequence(8).reduce((out, tile) => {
    const target = coords(tile, 2);
    const neighbor = sequence(8).some(i => ((macro >> i) % 2)
      && coords(i, 2).reduce((d, x, axis) => d + Math.abs(x - target[axis]), 0) <= 1);
    return neighbor ? out + 2 ** tile : out;
  }, 0);
}

function pinholeReference(rewrite) {
  // Scalar coordinates with a wall plane y = 1 and a hole at (1, 1, 1).
  let active = [0];
  return sequence(11).map(tick => {
    if (tick) {
      active = universes.filter(cell => {
        const [x, y, z] = coords(cell, 4);
        if (y === 1 && (x !== 1 || z !== 1)) return false;
        return active.some(source => {
          const [a, b, c] = coords(source, 4);
          return ((rewrite && tick >= 4) || c === z) && Math.abs(x - a) + Math.abs(y - b) + Math.abs(z - c) <= 1;
        });
      });
    }
    return active.reduce((word, cell) => word + 2n ** BigInt(cell), 0n);
  });
}

const ruleBits = '01110110';
function scalarRule(source, reversible) {
  const bits = sequence(6).map(i => Math.floor(source / 2 ** i) % 2);
  return bits.reduce((word, c, i) => {
    const l = bits[(i + 5) % 6], r = bits[(i + 1) % 6];
    const next = reversible ? (i % 2 ? (c + Math.max(l, r)) % 2 : c) : Number(ruleBits[4 * l + 2 * c + r]);
    return word + next * 2 ** i;
  }, 0);
}

async function verifyModels(page) {
  const model = await page.evaluate(() => {
    const { flat, commutations, pinhole, rule110, feistel, basis64 } = FRACTAL_CA_DEBUG;
    return { flat, commutations, pinhole, rule110, feistel, basis64 };
  });
  const full = 2n ** 64n - 1n;
  equal('Flat six-face halo exchange matches all 13 scalar voxel frames',
    model.flat.flat, sequence(13).map(tick => referenceTiles(1, tick)));
  equal('All 256 macro masks commute against independent geometric references', model.commutations,
    sequence(256).map(seed => ({
      coarse: referenceTiles(seed, 4).reduce((mask, word, tile) => mask + (word === full ? 2 ** tile : 0), 0),
      macro: referenceStep(seed),
    })));
  equal('Default macro cadence and the seven-octant Chair word are exact', model.flat.macro, [1, 0x17, 0x7F, 0xFF]);
  equal('The bit-3 stall evaluates the Boolean cross product and enables the z-axis at tick 4',
    model.pinhole.map(f => [f.rule, f.syndrome, f.cross]),
    sequence(11).map(t => [t < 4 ? 3 : 7, t === 4 ? 11 : null, t === 4 ? 4 : null]));
  equal('Every rewritten pinhole frame agrees with scalar growth', model.pinhole.map(f => f.word), pinholeReference(true));
  equal('The frozen rule grows from the same seed and stalls at tick 3', model.pinhole.map(f => f.fixed), pinholeReference(false));
  equal('Rule 110 packed outputs equal scalar Wolfram lookup for all 64 universes', model.rule110.next,
    universes.map(i => scalarRule(i, false)));
  equal('Rule 110 exact predecessor-free list and bitmap', [model.rule110.eden, model.rule110.reachable], [eden, 0xFBDFB2EADF48F8C9n]);
  const basins = model.rule110.basins.sort((a, b) => a.cycle[0] - b.cycle[0]);
  equal('Rule 110 attractor periods and basin sizes', basins
    .map(({ cycle, members }) => [cycle, members.length]), cycles.map((cycle, i) => [cycle, i === 0 ? 10 : 27]));
  const rotateCell = word => ((word << 1) | (word >> 5)) & 63;
  equal('Shifting every state by one cell maps the first Rule 110 9-cycle onto the second',
    basins[1].cycle.map(rotateCell), [basins[2].cycle.at(-1), ...basins[2].cycle.slice(0, -1)]);
  equal('Feistel packed outputs equal the scalar partition for all 64 universes', model.feistel.next,
    universes.map(i => scalarRule(i, true)));
  equal('Feistel is an involution with one predecessor per universe',
    [model.feistel.next.map(i => model.feistel.next[i]), model.feistel.predecessors.map(sources => sources.length)],
    [universes, Array(64).fill(1)]);
  equal('Feistel has 28 distinct transpositions and 8 fixed points',
    [model.feistel.basins.filter(b => b.cycle.length === 2).length, universes.filter(i => model.feistel.next[i] === i)],
    [28, [0, 2, 8, 10, 32, 34, 40, 42]]);
  equal('Packed basis bitboards enumerate the six inputs', model.basis64,
    [0xAAAAAAAAAAAAAAAAn, 0xCCCCCCCCCCCCCCCCn, 0xF0F0F0F0F0F0F0F0n, 0xFF00FF00FF00FF00n, 0xFFFF0000FFFF0000n, 0xFFFFFFFF00000000n]);
}

async function evidence(page, tag, expected = true) {
  await page.locator('#infoBtn').click();
  const drawer = page.locator('#drawer');
  await drawer.locator('#axiomScope:not([aria-busy])').waitFor();
  const names = group => drawer.locator(group + ' [data-lean-gid]').evaluateAll(links =>
    links.map(link => link.dataset.leanGid.split('.').at(-1)));
  equal(tag + ' names the exact 8 + 14 Lean declarations',
    [await names('#axiomScope'), await names('#generalEvidence')], [axiomFree, general]);
  const linkedCommits = await drawer.locator('#axiomScope [data-lean-gid]').evaluateAll(links =>
    links.map(link => /\/blob\/([0-9a-f]{40})\//.exec(link.href)?.[1]));
  const commit = await drawer.locator('#axiomProvenance code').textContent();
  equal(tag + ' gates all eight axiom-free badges and the commit disclosure on the frozen lock',
    [await drawer.locator('#axiomProvenance').isVisible(), await drawer.locator('.axiom-badge:visible').count(), new Set(linkedCommits).size, commit],
    [expected, expected ? 8 : 0, 1, expected ? linkedCommits[0] : '']);
  const appState = () => page.locator('#app').evaluate(el => [el.inert, el.getAttribute('aria-hidden')]);
  equal(tag + ' makes the background inert and hidden', await appState(), [true, 'true']);
  check(tag + ' opens a centered modal dialog', await page.evaluate(() => {
    const sheet = document.querySelector('div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]');
    if (!sheet?.checkVisibility()) return false;
    const r = sheet.getBoundingClientRect();
    return Math.abs(r.left + r.right - innerWidth) <= 2 && Math.abs(r.top + r.bottom - innerHeight) <= 2;
  }));
  const focused = element => element.evaluate(el => document.activeElement === el);
  const close = page.locator('#drawer #closeInfo');
  check(tag + ' focuses Close on opening', await focused(close));
  await page.keyboard.press('Shift+Tab');
  check(tag + ' Shift+Tab wraps to the last visible drawer link', await focused(page.locator('#drawer a[href]:visible').last()));
  await page.keyboard.press('Tab');
  check(tag + ' Tab wraps back to Close', await focused(close));
  await page.keyboard.press('Escape');
  equal(tag + ' Escape closes the drawer and restores the app and opener focus',
    [await page.locator('#drawer').isHidden(), ...await appState(), await focused(page.locator('#infoBtn'))],
    [true, false, null, true]);
}

async function solidCheck(page, tag) {
  await page.locator('#stage').scrollIntoViewIfNeeded();
  await settle(page);
  const pixels = await solidPixels(page);
  check(tag + ' has lit 3D canvas pixels', pixels?.share > 0.004 && pixels.spread > 0.03, printable(pixels));
  const info = await page.evaluate(() => {
    const scene = TRV.solids[0];
    const canvas = scene.el.querySelector('.solid-gl');
    const box = canvas.getBoundingClientRect();
    const hud = [...document.querySelectorAll('.hud-tl,.hud-tr,#lanes,#legend,#trace')].filter(el => el.offsetWidth);
    const clear = hud.every(el => {
      const r = el.getBoundingClientRect();
      return r.bottom <= box.top + 1 || r.top >= box.bottom - 1;
    });
    const copy = document.createElement('canvas');
    const { width, height } = canvas;
    copy.width = width;
    copy.height = height;
    const ctx = copy.getContext('2d');
    ctx.drawImage(canvas, 0, 0);
    const rgba = ctx.getImageData(0, 0, width, height).data;
    let left = width, right = 0, top = height, bottom = 0;
    for (let i = 3; i < rgba.length; i += 4) {
      if (rgba[i] < 32) continue;
      const x = (i >> 2) % width, y = Math.floor((i >> 2) / width);
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
    const { geo } = FRACTAL_CA_DEBUG.state;
    const hits = geo.map(([x, y]) => scene.hitAt(x, y));
    const tags = [...scene.el.querySelectorAll('.tag:not([hidden])')].map(el => el.textContent);
    return { clear, width, height, left, right, top, bottom, geo, tags,
      faces: hits.map(hit => hit?.face), ids: hits.map(hit => hit?.id) };
  });
  const { width, height, left, right, top, bottom, geo } = info;
  check(tag + ' keeps all drawn pixels inside the canvas and clear of the HUD',
    info.clear && left > 0 && top > 0 && right < width - 1 && bottom < height - 1, printable(info).slice(0, 160));
  check(tag + ' fills the available stage', right - left > width * 0.64 && bottom - top > Math.min(height, width / 2) * 0.72);
  if (!geo.length) return;
  // Each universe is an octahedron with eight consecutive triangle faces.
  check(tag + ' all 64 centers raycast to their own universe nodes',
    universes.every(i => info.ids[i] === 'universes' && Math.floor(info.faces[i] / 8) === i));
  if ((await state(page)).preset === presets[2]) {
    const winding = cycles.slice(1).map(cycle => Math.sign(cycle.reduce((sum, id, i) => {
      const [x, y] = geo[id], [u, v] = geo[cycle[(i + 1) % cycle.length]];
      return sum + x * v - y * u;
    }, 0)));
    equal(tag + ' displays the two 9-cycles with opposite winding', winding, [1, -1]);
    check(tag + ' labels both roots, the merger, the sink and both 9-cycles',
      ['21', '42', '63', '0', '↻ 9', '↺ 9'].every(label => info.tags.includes(label)), printable(info.tags));
  }
}

async function cameraControls(page, tag) {
  const camera = () => page.evaluate(() => ({ ...TRV.solids[0].cam }));
  const view = await camera(), before = await state(page);
  const box = await page.locator('#space').boundingBox();
  const [x, y] = before.geo[42];
  await page.mouse.move(box.x + x, box.y + y);
  await page.mouse.down();
  await page.mouse.move(box.x + x + 42, box.y + y + 18, { steps: 4 });
  await page.mouse.up();
  await settle(page);
  check(tag + ' drag from a node orbits without changing the starting state',
    (await camera()).yaw !== view.yaw && (await state(page)).universe === before.universe);
  await page.focus('#stage');
  await page.keyboard.press('Shift+ArrowUp');
  await page.keyboard.press('=');
  await settle(page);
  const moved = await camera();
  check(tag + ' keyboard orbit and zoom change the projection', moved.pitch > view.pitch && moved.zoom > view.zoom);
  await page.keyboard.press('r');
  await settle(page);
  equal(tag + ' keyboard reset restores the projection', await camera(), view);
  await page.keyboard.press('ArrowUp');
  await settle(page);
  equal(tag + ' keyboard selects the next universe at tick zero', await read(page, 'path'), '22 · 010110₂');
}

async function compactFigures(lang) {
  for (const [i, preset] of presets.entries()) {
    const page = await T.open(BOOK, ID, '?embed=1&lang=' + lang + '&preset=' + preset, { viewport: { width: 920, height: 500 } });
    await settle(page);
    const tag = '920×500 ' + lang + ' ' + preset;
    check(tag + ' fits the chapter frame without scrolling', await page.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight
      && document.querySelector('#matrix').scrollHeight <= document.querySelector('#matrix').clientHeight
      && document.querySelector('.rail').getBoundingClientRect().bottom <= innerHeight));
    if (i < 4) await solidCheck(page, tag);
    if (i === 2 || i === 3) {
      await page.locator('#universe').selectOption('42');
      await settle(page);
      equal(tag + ' exposes the selected universe inside the figure', await page.locator('#orbit').textContent(), '42');
    }
    await page.context().close();
  }
}
async function pickNode(page, tag, target, touch) {
  await page.locator('#stage').scrollIntoViewIfNeeded();
  await settle(page);
  const point = await page.evaluate(id => {
    const [x, y] = FRACTAL_CA_DEBUG.state.geo[id];
    const stage = document.querySelector('#cv').getBoundingClientRect();
    return [stage.left + x, stage.top + y];
  }, target);
  if (touch) {
    // T.open installs slow frames but does not expose hasTouch for touchscreen.tap.
    const input = await page.context().newCDPSession(page);
    try {
      await input.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: point[0], y: point[1] }] });
      await input.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    } finally {
      await input.detach();
    }
  } else await page.mouse.click(...point);
  await settle(page);
  const selected = await state(page);
  equal(tag + ' ray-picks a real 3D universe node', [selected.universe, selected.tick], [target, 0]);
}

async function checkTape(page, tag, source, reversible) {
  // Read the painted cells, including the future of a just-picked universe at t=0.
  const words = await page.locator('#stripCanvas').evaluate(canvas => {
    const ctx = canvas.getContext('2d');
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const alpha = (x, y) => ctx.getImageData(Math.floor(x * canvas.width / w), Math.floor(y * canvas.height / h), 1, 1).data[3];
    return Array.from({ length: 13 }, (_, t) => {
      let word = 0;
      for (let i = 0; i < 6; i++) {
        if (alpha(45 + (w - 57) * (t + 0.5) / 13, 5 + (h - 22) * (5.5 - i) / 6) > 150) word |= 1 << i;
      }
      return word;
    });
  });
  const expected = [source];
  while (expected.length < 13) expected.push(scalarRule(expected.at(-1), reversible));
  equal(tag + ' paints all six cells through tick 12', words, expected);
  const end = expected.findIndex((id, i) => expected.indexOf(id) < i);
  equal(tag + ' traces the selected branch up to and including the first repeated state',
    (await state(page)).trajectory, expected.slice(0, end + 1));
}

async function exerciseControls(page, lang, size, touch) {
  const tag = size + ' ' + lang;
  const zh = lang === 'zh';
  equal(tag + ' exposes the five chapter presets', await page.locator('[data-preset]').evaluateAll(cards => cards.map(b => b.dataset.preset)), presets);
  equal(tag + ' localizes the timeline and starts at the final macro frame',
    [await page.locator('#tick').getAttribute('aria-label'), await page.locator('#time').textContent()],
    [zh ? '演化步' : 'Evolution tick', '12 / 12']);
  equal(tag + ' shows 96 flat tile updates, 3 macro updates and full quiescence',
    [await read(page, 'fine-updates'), await read(page, 'macro-updates'), await read(page, 'quiescent')], ['96', '3', '8 / 8']);
  await solidCheck(page, tag + ' flat/macro');
  const plot = page.locator('#stripCanvas');
  await plot.click({ position: await plot.evaluate(el => ({ x: 45 + (el.clientWidth - 57) * 8.5 / 13, y: 24 })) });
  await settle(page);
  equal(tag + ' the strip selects tick 8 and the 3D scene leaves the last octant empty',
    [(await state(page)).tick, await page.evaluate(() => TRV.solids[0].marks().filter(m => m.key?.startsWith('octant-')).map(m => m.key))],
    [8, sequence(7).map(i => 'octant-' + i)]);
  equal(tag + ' exhibits the seven-of-eight Chair at tick 8',
    [await read(page, 'macro-updates'), await read(page, 'macro-path')], ['2', '0x01 → 0x17 → 0x7F']);
  await page.locator('#macroSeed').selectOption('128');
  await settle(page);
  equal(tag + ' explores a selected high octant seed and shows exhaustive commutation',
    [(await state(page)).macroSeed, await read(page, 'commutations'), await read(page, 'coarsened'), await read(page, 'macro-step')],
    [128, '256 / 256', '0xE8', '0xE8']);
  await page.locator('#macroBits [data-bit="7"]').click();
  await settle(page);
  equal(tag + ' toggles macro bit 7 and recomputes the selected case',
    [(await state(page)).macroSeed, await read(page, 'coarsened'), await read(page, 'macro-step')], [0, '0x00', '0x00']);

  await card(page, 1);
  await solidCheck(page, tag + ' pinhole');
  equal(tag + ' shows the exact firewall, terminal 64-bit words and frozen target',
    [await read(page, 'wall'), await read(page, 'welded'), await read(page, 'rewritten'), await read(page, 'targets')],
    ['0x00F000F000D000F0', '0x000000000000000F', '0x7F0FFF0FFF2FFF0F', '0 / 1']);
  await scrub(page, 4);
  equal(tag + ' scrubs to the syndrome and Boolean cross product',
    [await read(page, 'rewritten'), await read(page, 'syndrome')], ['0x00000000000F000F', '0x3 | 0x8 = 0xB · 0x1 ×𝔹 0x2 = 0x4']);
  await page.locator('#forward').click();
  await settle(page);
  equal(tag + ' steps to the exact bit-21 breakthrough at tick 5', await read(page, 'rewritten'), '0x0000000F002F000F');
  for (const t of [7, 8]) {
    await scrub(page, t);
    equal(tag + ' two open rings and a target first lit at tick 8, t=' + t,
      await page.evaluate(() => TRV.solids[0].marks().filter(m => m.key === 'reached' || m.key?.startsWith('portal-')).map(m => m.key)),
      ['portal-0', 'portal-1', ...(t === 8 ? ['reached'] : [])]);
  }
  await scrub(page, 9);
  equal(tag + ' sees bit 42 lit at tick 9', [await read(page, 'rewritten'), await read(page, 'targets')], ['0x270F7F0FFF2F7F0F', '0 / 1']);

  await card(page, 2);
  await solidCheck(page, tag + ' Rule 110');
  equal(tag + ' renders all 64 Rule 110 universes and the exact reachability results',
    [(await state(page)).geo.length, await read(page, 'packed'), await read(page, 'reachable'), await read(page, 'reachable-count'), await read(page, 'eden'), await read(page, 'eden-list')],
    [64, '64 / 64', '0xFBDFB2EADF48F8C9', '41 / 64', '23', eden.join(', ')]);
  if (!touch) await cameraControls(page, tag);
  await pickNode(page, tag, 40, touch);
  await checkTape(page, tag + ' Rule 110', 40, false);
  await pickNode(page, tag, 42, touch);
  await scrub(page, 1);
  equal(tag + ' sends the picked 42 to 63 at step 1', await read(page, 'path'), '42 → 63 · 111111₂');
  await scrub(page, 2);
  equal(tag + ' sends 63 into fixed point 0 at step 2', await read(page, 'path'), '42 → 63 → 0 · 000000₂');
  await page.locator('#edenRoots [data-universe="21"]').click();
  await settle(page);
  equal(tag + ' exposes the conjugate 21 root via a keyboard-accessible button',
    [await read(page, 'path'), await read(page, 'predecessors')], ['21 · 010101₂', zh ? '无' : 'None']);

  await page.locator('#graphRules [data-rule="feistel"]').click();
  await settle(page);
  await solidCheck(page, tag + ' Feistel');
  equal(tag + ' switches to the Feistel bijection with zero Eden states',
    [(await state(page)).preset, await read(page, 'reachable'), await read(page, 'reachable-count'), await read(page, 'eden'),
      await page.locator('#exact [data-readout="involution"]').textContent()],
    [presets[3], '0xFFFFFFFFFFFFFFFF', '64 / 64', '0', zh ? '完全一致' : 'Exact match']);
  equal(tag + ' morph ends on the reversible layout', (await state(page)).blend, 1);
  await checkTape(page, tag + ' Feistel', 21, true);
  await pickNode(page, tag + ' fixed point', 32, touch);
  equal(tag + ' the selected fixed point has itself as its only predecessor', await read(page, 'predecessors'), '32');
  await page.locator('#universe').selectOption('37');
  await settle(page);
  await scrub(page, 2);
  equal(tag + ' follows a nontrivial Feistel orbit back to its input', await read(page, 'path'), '37 → 15 → 37 · 100101₂');
  await page.locator('#graphRules [data-rule="110"]').click();
  await settle(page);
  equal(tag + ' keeps the selected universe when toggling back to 23 Eden states',
    [(await state(page)).universe, await read(page, 'eden')], [37, '23']);

  if (touch) await page.locator('#tour [data-tour="next"]').click();
  else await card(page, 3);
  await settle(page);
  equal(tag + ' tours forward to the reversible card', (await state(page)).preset, presets[3]);
  if (touch) await page.locator('#tour [data-tour="next"]').click();
  else await card(page, 4);
  await settle(page);
  equal(tag + ' tours forward to the interactive four-by-five matrix',
    [(await state(page)).preset, await page.locator('#matrix button').count()], [presets[4], 20]);
  check(tag + ' all 20 comparison controls cover painted diagrams', await page.evaluate(() => {
    const cv = document.querySelector('#cv'), rect = cv.getBoundingClientRect();
    const sx = cv.width / rect.width, sy = cv.height / rect.height;
    const ctx = cv.getContext('2d');
    return [...document.querySelectorAll('#matrix button')].every(button => {
      const b = button.getBoundingClientRect();
      const data = ctx.getImageData((b.left - rect.left) * sx, (b.top - rect.top) * sy, b.width * sx, b.height * sy).data;
      return data.some((v, i) => i % 4 === 3 && v > 128);
    });
  }));
  const cell = page.locator('#matrix button[data-cell="4,3"]');
  await cell.focus();
  await page.keyboard.press('Enter');
  await settle(page);
  equal(tag + ' selects a matrix cell with the keyboard',
    [await cell.getAttribute('aria-pressed'), await read(page, 'dimension')],
    ['true', zh ? '有界割集验证' : 'Bounded-Cutset verification']);
  check(tag + ' explains packed cutset enumeration', (await page.locator('#matrixDetail').innerText()).includes('64'));
  await evidence(page, tag);
}

async function verifyStills() {
  const outputs = [
    ['macro-path', '0x01 → 0x17 → 0x7F → 0xFF'],
    ['rewritten', '0x7F0FFF0FFF2FFF0F'],
    ['path', '21 → 63 → 0 · 000000₂'],
    ['path', '21 → 63 → 21 · 010101₂'],
    ['paradigm-3', ['立体原胞与八分体', '3D tiles and octants']],
  ];
  for (const lang of ['zh', 'en']) {
    for (const [i, [id, value]] of outputs.entries()) {
      const page = await openStill(T, BOOK, ID, presets[i], lang);
      const rows = await page.locator('#readouts > div').count();
      check(lang + ' limits live readouts to six for ' + presets[i], rows > 0 && rows <= 6, String(rows));
      equal(lang + ' still applies the declared frame for ' + presets[i],
        [await read(page, id), (await state(page)).playing], [Array.isArray(value) ? value[Number(lang === 'en')] : value, false]);
      await page.context().close();
    }
  }
}

try {
  const page = await T.goto(BOOK, ID, '?lang=en');
  await settle(page);
  await verifyModels(page);
  equal('The root uses the shared screen colors', await page.evaluate(tokens => {
    const root = getComputedStyle(document.documentElement);
    const keys = ['void', 'stage', 'panel-solid', 'sheet', 'ink', 'dim', 'cyan', 'magenta', 'amber', 'ok', 'warn', 'violet', 'sigma'];
    return keys.filter(key => root.getPropertyValue('--tr-' + key).trim() !== tokens[key]);
  }, screen), []);
  equal('The lab has the required header, controls, stage and readouts', await page.evaluate(() => [
    '.brand .logo[data-text]', '.tagline em', '.status .pill.hot', '.langs [data-lang-set="zh"] .zh',
    'aside.col.deck #presets', '#stage .scan', '#stage .vig', '#tour', 'aside.col.side dl.ro',
  ].filter(selector => !document.querySelector(selector))), []);
  equal('The stage has four corner brackets', await page.locator('#stage .bracket').count(), 4);
  check('The sidebar shows evidence', await page.locator('aside.col.side .lean:visible').count() > 0);
  check('The lab is in standalone mode', await page.evaluate(() => !TRV.embed));
  equal('The standalone lab has exactly one #infoBtn', await page.locator('[id="infoBtn"]').count(), 1);
  equal('The theory button is in the sidebar evidence panel', await page.locator('aside.col.side #evidence #infoBtn').count(), 1);
  equal('No palette, paper theme or expanded stage', await page.locator('#palette, .tr-paper, #stage.is-expanded').count(), 0);
  check('The sidebar exposes the evidence tiers and links also available in the theory sheet', await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
    const links = [...document.querySelectorAll('.side #evidence [data-lean-gid]')];
    const sheet = document.querySelector('#drawer[hidden] .sheet[role="dialog"]');
    return new Set(ids).size === ids.length && links.length > 0 && links.every(a =>
      a.checkVisibility() && [...sheet.querySelectorAll('[data-lean-gid]')].some(b =>
        a.dataset.leanGid === b.dataset.leanGid && a.href === b.href)) &&
      ['num', 'model', 'argued', 'open'].every(tier => document.querySelector('#evidence .lean.' + tier)?.checkVisibility());
  }));
  await stageFirstChecks(T, BOOK, ID, { solid: true });
  for (const lang of ['zh', 'en']) {
    await compactFigures(lang);
    for (const [size, width, height, touch] of [['desktop', 1440, 900, false], ['mobile', 390, 844, true]]) {
      const view = await T.open(BOOK, ID, '?lang=' + lang, { viewport: { width, height } });
      try {
        await settle(view);
        await exerciseControls(view, lang, size, touch);
      } finally {
        await view.context().close();
      }
    }
  }
  const unverified = await T.open(BOOK, ID, '?lang=en');
  await unverified.route('**/assets/trureturing.json', async route => {
    const response = await route.fetch();
    const lock = await response.json();
    const gid = Object.keys(lock.declarations).find(gid => gid.endsWith('.fractran_stable'));
    lock.declarations[gid].axioms = ['propext'];
    await route.fulfill({ response, json: lock });
  });
  await evidence(unverified, 'Altered lock', false);
  await unverified.context().close();
  await verifyStills();
  check('browser emits no page or resource errors', T.errors.length === 0, T.errors.join('\n'));
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
}
await T.finish();
