import { isDeepStrictEqual } from 'node:util';
import { openStill, playsAfter, session, settle, stageFirstChecks } from '../../../../tools/node/viz-testkit.mjs';

const T = await session();
const book = 'quantum-geometry';
const id = 'formula42-bare-coproduct-and-staircase-sandbox';
const presets = [
  'four-term-coproduct-assembly-42',
  'code-equals-matter-d3-uniqueness-lock',
  'chairtile64-prefix-staircase-to-bit42',
  'catalan-18-plus-24-antipodal-21-split',
  'ontology42-bijection-and-epistemic-matrix'
];
const { check } = T;
const eq = (name, got, want) => check(name, isDeepStrictEqual(got, want),
  JSON.stringify(got) + ' expected ' + JSON.stringify(want));
const select = i => '[data-preset="' + presets[i] + '"]';
const state = page => page.evaluate(() => window.FORMULA42_DEBUG.state);
const range = n => Array.from({ length: n }, (_, i) => i);
const word = n => '0x' + n.toString(16).toUpperCase().padStart(16, '0');

async function exercise(p) {
  async function click(selector) {
    await p.click(selector);
    await settle(p);
    return state(p);
  }
  async function input(selector, value) {
    await p.locator(selector).fill(String(value));
    await settle(p);
    return state(p);
  }
  async function choose(selector, value) {
    await p.selectOption(selector, String(value));
    await settle(p);
    return state(p);
  }
  await settle(p);
  for (const lang of ['zh', 'en']) {
    const links = await p.locator(`#drawer .${lang} a[target="_top"]`).evaluateAll(
      anchors => anchors.map(a => [a.textContent.trim(), a.getAttribute('href')]));
    eq(lang + ' drawer links', links, [
      ['§38.51', `../../${lang}/ch38-s51-formula-42-bare-coproduct-code-matter-lock-and-bit42-staircase.html#sec-ch38-formula-42-bare-coproduct-code-matter-lock-and-bit42-staircase`],
      ['A207', `../../${lang}/appendix-a-s03-verbatim-ledger.html#sec-appendix-a-verbatim-ledger`]
    ]);
  }
  eq('five ordered presets', await p.locator('[data-preset]').evaluateAll(nodes => nodes.map(x => x.dataset.preset)), presets);
  eq('two baseline groups', await p.locator('#drawer .lean:not(.num):not(.model)').evaluateAll(
    boxes => boxes.map(b => b.querySelectorAll('[data-lean-gid]').length)), [8, 14]);
  eq('22 distinct anchors', await p.locator('#drawer [data-lean-gid]').evaluateAll(
    a => new Set(a.map(el => el.dataset.leanGid)).size), 22);
  await p.focus(select(0));
  await p.keyboard.press('Tab');
  await p.keyboard.press('Enter');
  await settle(p);
  eq('Tab and Enter select the next preset', (await state(p)).card, presets[1]);
  const yaw = () => p.evaluate(() => window.TRV.solids[0].cam.yaw);
  const before = await yaw();
  await p.locator('#stage').press('Shift+ArrowRight');
  await settle(p);
  check('keyboard turns the 3D stage', await yaw() > before);
  eq('initial English reset tooltip', await p.getAttribute('#reset', 'title'), 'Reset view');
  await p.locator('#infoBtn').press('Enter');
  check('keyboard opens the drawer on its close button', await p.locator('#drawer #close:focus').isVisible());
  await p.keyboard.press('Shift+Tab');
  check('reverse Tab wraps to the last drawer link', await p.locator('#drawer a:visible').last().evaluate(a => a === document.activeElement));
  await p.keyboard.press('Tab');
  check('forward Tab wraps to Close', await p.locator('#close:focus').isVisible());
  await p.keyboard.press('Escape');
  check('Escape returns focus to the opener', await p.locator('#infoBtn:focus').isVisible());
  for (let i = 0; i < presets.length; i++) {
    const s = await click(select(i));
    eq('card ' + i + ' applies', s.card, presets[i]);
    eq('one hero ' + i, await p.locator('dl.ro .key').count(), 1);
    check('at most six values ' + i, await p.locator('dd').count() <= 6);
  }
  const first = await click(select(0));
  eq('four blocks', first.sizes, [16, 16, 8, 2]);
  for (const form of [0, 1, 2]) {
    const s = await click('[data-form="' + form + '"]');
    eq('notation ' + form, s.form, form);
    check('expression ' + form, (await p.textContent('#subtitle')).includes(['2⁵', '2^(2²+1) + 2^(2+1) + 2', '⊔'][form]));
  }
  for (const n of [0, 50, 100]) {
    const s = await input('#morph', n);
    eq('assembly preserves size ' + n, [s.t, s.total], [n, 42]);
  }
  eq('step back', (await click('#prev')).t, 95);
  eq('step forward', (await click('#next')).t, 100);
  await click(select(1));
  for (const d of [1, 2, 4, 3]) {
    const s = await click('[data-d="' + d + '"]');
    eq('capacity d=' + d, [s.d, s.capacity, s.locked], [d, [0, 4, 8, 16, 32][d], d === 3]);
  }
  for (const k of range(16)) {
    const s = await choose('#gate', k);
    const gate = s.gates[s.t];
    const truth = k.toString(2).padStart(4, '0').split('').reverse().map(Number);
    eq('gate ' + k, [gate.cell.corner, gate.cell.polarity, gate.outputs, gate.back],
      [k % 8, Math.floor(k / 8), truth, k]);
    if ([6, 7, 8].includes(k)) eq('Boolean operator ' + k, gate.name, ['XOR', 'NAND', 'AND'][k - 6]);
  }

  const staircase = await click(select(2));
  eq('physical slab legend', await p.locator('#legend span').evaluateAll(nodes =>
    nodes.map(node => [node.textContent, node.querySelector('i').classList.item(2)])),
    [['Logic floor', 'vi'], ['Pinhole', 'cy'], ['Brick', 'mg'], ['Lead', 'ik']]);
  // Capture the colors passed to the solid renderer, independently of its camera and lighting.
  const slabs = await p.evaluate(() => {
    const { solids: [scene], kit, palette } = window.TRV;
    const poly = scene.poly, colors = {};
    scene.poly = (name, mesh, style) => {
      colors[name] = style.color;
      return poly(name, mesh, style);
    };
    try {
      kit.flush();
      return [7, 16, 32, 40].map(i =>
        ['violet', 'cyan', 'magenta', 'sigma'].find(key => palette[key] === colors['voxel' + i]));
    } finally {
      scene.poly = poly;
    }
  });
  eq('physical voxel colors', slabs, ['violet', 'cyan', 'magenta', 'sigma']);
  const masks = ['0x000000000000FFFF', '0x00000000FFFF0000', '0x000000FF00000000', '0x0000030000000000'];
  eq('prefix slabs', staircase.masks, masks);
  eq('prefix union', staircase.prefix, '0x000003FFFFFFFFFF');
  for (const [i, mask] of staircase.masks.entries()) {
    eq('slab selector ' + i, (await choose('#slab', i)).slab, i);
    for (const before of staircase.masks.slice(0, i)) check('disjoint ' + before + ' and ' + mask, !(BigInt(before) & BigInt(mask)));
  }
  for (let z = 0; z < 4; z++) for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    const i = z * 16 + y * 4 + x;
    eq('tile ' + i, staircase.tile[i], [x, y, z]);
  }
  check('adding one starts the carry', await playsAfter(p, () => p.click('#plus'), () => window.FORMULA42_DEBUG.state));
  // Arithmetic subtraction supplies an oracle independent of the ripple implementation.
  for (let n = 0; n <= 42; n++) {
    const s = await input('#tick', n);
    const expected = 2n ** 42n - (n === 42 ? 0n : 2n ** BigInt(n));
    eq('carry step ' + n, s.word, word(expected));
  }
  check('landing word visible', (await p.textContent('#subtitle')).includes('0x0000040000000000'));
  eq('restore prefix', (await click('#prefix')).word, '0x000003FFFFFFFFFF');

  const split = await click(select(3));
  eq('Catalan groups', split.groups, [2 * 9, 3 * 8]);
  eq('half-period', split.half, 0b010101);
  eq('one semicircle by type', range(4).map(b => split.pairType.filter(v => v === b).length), [8, 8, 4, 1]);
  check('ring is solid', split.solid);
  check('pair projection uses the plane', !(await click('[data-plane="1"]')).solid);
  for (const i of range(21)) eq('antipode ' + i, (await input('#tick', i)).partner, i + 21);
  check('back to solid', (await click('[data-plane="0"]')).solid);

  const inspect = await click(select(4));
  eq('typed round trips', inspect.passed, 42);
  eq('four evidence levels', await p.locator('#matrix th').allTextContents(), ['LEAN ✓', 'NUM', 'MODEL', 'OPEN']);
  const reference = [['kleinCell', 16], ['logicTower', 16], ['spaceBrick', 8], ['polarity', 2]]
    .flatMap(([type, n]) => range(n).map(local => ({ type, local })));
  for (const [idx, expected] of reference.entries()) {
    const s = await input('#idx', idx);
    eq('decode and encode ' + idx, s.records[s.t], { ...expected, back: idx });
    check('visible address ' + idx, (await p.textContent('#subtitle')).includes(expected.type + '[' + expected.local + '] → ' + idx));
  }
  await click('[data-lang-set="zh"]');
  eq('Chinese reset tooltip', await p.getAttribute('#reset', 'title'), '复位视角');
  check('Chinese readout', (await p.textContent('#values')).includes('往返'));
  await click('[data-lang-set="en"]');
  eq('English reset tooltip', await p.getAttribute('#reset', 'title'), 'Reset view');
  check('English readout', (await p.textContent('#values')).includes('Round trips'));
}

try {
  const page = await T.goto(book, id, '?lang=en');
  await exercise(page);
  await stageFirstChecks(T, book, id, { solid: { preset: presets[0] } });
  for (const lang of ['zh', 'en']) {
    const frame = await T.open(book, id, `?embed=1&lang=${lang}&preset=${presets[2]}`,
      { viewport: { width: 360, height: 500 } });
    await settle(frame);
    eq(lang + ' narrow embed opens on the staircase', (await state(frame)).card, presets[2]);
    check(lang + ' staircase fits the 360px frame', await frame.evaluate(() => {
      const rect = document.querySelector('#stage').getBoundingClientRect();
      return document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight
        && rect.width > 0 && rect.height > 0 && rect.left >= 0 && rect.right <= innerWidth && rect.bottom <= innerHeight;
    }));
    await frame.context().close();
  }
  for (const [i, name] of presets.entries()) {
    const p = await openStill(T, book, id, name, 'en');
    const s = await state(p);
    eq('still ' + name, [s.card, s.t, s.playing], [name, [18, 7, 0, 4, 21][i], false]);
    await p.context().close();
  }
  check('no browser errors', !T.errors.length, T.errors.join('\n'));
} catch (error) {
  check('browser suite completes', false, error.stack || String(error));
}
await T.finish();
