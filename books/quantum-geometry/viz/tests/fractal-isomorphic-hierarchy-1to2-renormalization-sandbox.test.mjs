import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { cjkLeftovers, openStill, overflowX, session, settle, solidPixels, stageFirstChecks, until } from '../../../../tools/node/viz-testkit.mjs';

const { screen } = JSON.parse(readFileSync(new URL('../../../../theme/tokens.json', import.meta.url), 'utf8'));
const BOOK = 'quantum-geometry';
const ID = 'fractal-isomorphic-hierarchy-1to2-renormalization-sandbox';
const PRESETS = [
  'heterogeneous-stack-vs-isomorphic-chairtile64-tower',
  'one-to-two-renormalization-commutation-256',
  'roughness-syndrome-adaptive-refinement',
  'four-level-4096-cascade-4words-vs-64words',
  'abstraction-as-rank-nullity-hierarchy-matrix',
];
const ANCHORS = [
  'self_application_fragment_package', 'fractran_deterministic', 'fractran_stable', 'var_cube',
  'kappa_jet_one', 'orthogonal_triad_excess_quarter', 'hurwitz_core_unit', 'd2_d1',
];
const GENERAL = [
  'divMachine_positive_correct', 'recursive_page_table_walk', 'lookup_copy_zero_loss_and_nonanticipating_failure',
  'base_success_iff_noAdjacentOnes', 'zeckendorf_real_thread_injective', 'quaternion_fractran_order_separation',
  'mat2_det_mul', 'finite_record_pinching_idempotent', 'unread_state_orthogonal_projection',
  'pinching_discarded_coherence_mass', 'walsh_eight_channel_and_choi', 'fixed_cell_count', 'cayley_circle_unit',
  'target_factors_iff_continuous_partition',
];

// Independent reference uses sets of coordinates and Manhattan distance.
const POINTS = Array.from({ length: 64 }, (_, i) => [i % 4, Math.floor(i / 4) % 4, Math.floor(i / 16)]);
const PORT = [42, 43, 46, 47, 58, 59, 62, 63];
const SLOTS = [0, 1, 2, 3, 4, 5, 6, 7];
const SLOT = ([x, y, z]) => Math.floor(x / 2) + 2 * Math.floor(y / 2) + 4 * Math.floor(z / 2);
const DISTANCE = POINTS.map((a) => POINTS.map((b) => a.reduce((sum, v, j) => sum + Math.abs(v - b[j]), 0)));
const binary = (byte, i) => Math.floor(byte / 2 ** i) % 2 === 1;
const pack = (set) => [...set].reduce((sum, index) => sum + 2n ** BigInt(index), 0n);
const hex = (n, width = 2) => '0x' + n.toString(16).toUpperCase().padStart(width, '0');
const deposit = (byte) => new Set(PORT.filter((_, i) => binary(byte, i)));
const extract = (set) => PORT.reduce((byte, index, i) => byte + Number(set.has(index)) * 2 ** i, 0);
const expand = (byte) => new Set(POINTS.flatMap((xyz, i) => binary(byte, SLOT(xyz)) ? [i] : []));
const step = (set, wall = new Set()) => new Set(POINTS.flatMap((_, i) =>
  !wall.has(i) && [...set].some((j) => DISTANCE[i][j] <= 1) ? [i] : []));
function collapse(set) {
  const occupancy = SLOTS.map((i) => [...set].filter((j) => SLOT(POINTS[j]) === i).length);
  return {
    all: occupancy.reduce((byte, n, i) => byte + Number(n === 8) * 2 ** i, 0),
    any: occupancy.reduce((byte, n, i) => byte + Number(n > 0) * 2 ** i, 0),
  };
}
function reference(initial) {
  const parent = [deposit(initial)];
  parent.push(step(parent[0]));
  const child = [expand(initial)];
  child.push(step(child[0]), step(step(child[0])));
  return {
    parent: parent.map((set) => hex(pack(set), 16)),
    child: child.map((set) => hex(pack(set), 16)),
    macro: extract(parent[1]),
    ...collapse(child[2]),
  };
}

function expectedCascade(fault, policy) {
  function trap(seed) {
    let set = seed;
    while (extract(set) === 0) set = step(set);
    return set;
  }
  const outer = trap(new Set([0]));
  const middle = trap(expand(extract(outer)));
  const inner = trap(expand(extract(middle)));
  const wall = expand(2 ** fault);
  let micro = new Set([...expand(extract(inner))].filter((i) => !wall.has(i)));
  for (let i = 0; i < 3; i++) micro = step(micro, wall);
  const { all, any } = collapse(micro);
  let summary = any;
  const summaries = [];
  let top;
  for (const target of [inner, middle, outer]) {
    if (policy === 'corners' && target === outer) {
      summary = extract(outer) | (top.has(PORT[7]) ? 128 : 0);
    }
    top = new Set([...target].filter((i) => !PORT.includes(i)).concat([...deposit(summary)]));
    summaries.push(hex(summary));
    summary = policy === 'relay' ? extract(top) : collapse(top)[policy === 'all' ? 'all' : 'any'];
  }
  return [
    hex(pack(wall), 16), hex(pack(micro), 16), hex(all ^ any) + ' · ' + hex(any),
    summaries.join(' → '), hex(pack(top), 16),
  ];
}

const T = await session();
const { page, check } = T;
const equal = (name, actual, expected) => check(name, isDeepStrictEqual(actual, expected),
  'got ' + JSON.stringify(actual) + ', expected ' + JSON.stringify(expected));
const read = (view, id) => view.locator('#' + id).textContent();
const texts = (view, ids) => Promise.all(ids.map((id) => read(view, id)));
const active = (view) => view.locator('[data-preset][aria-pressed="true"]').getAttribute('data-preset');
const choose = async (view, index) => {
  await view.locator('[data-preset="' + PRESETS[index] + '"]').click();
  await settle(view);
};
const setRange = async (view, id, value) => {
  await view.locator('#' + id).fill(String(value));
  await settle(view);
};
const setSelect = async (view, id, value) => {
  await view.locator('#' + id).selectOption(String(value));
  await settle(view);
};

// Sample actual WebGL pixels before CSS clipping. An overflowing board must fail even
// if the visible canvas is cropped or the caption has an opaque background.
async function checkStage(view, name) {
  const report = await view.evaluate(() => {
    TRV.kit.flush();
    const stage = document.querySelector('#stage');
    const solid = TRV.solids[0].active();
    const canvas = stage.querySelector(solid ? 'canvas.solid-gl' : '#cv');
    const rect = canvas.getBoundingClientRect();
    const copy = document.createElement('canvas');
    const w = copy.width = canvas.width, h = copy.height = canvas.height;
    const ctx = copy.getContext('2d');
    ctx.drawImage(canvas, 0, 0);
    const pixels = ctx.getImageData(0, 0, w, h).data;
    const labels = [...stage.querySelectorAll('.tag:not([hidden]),.hud-tl,.hud-bl')].map(el => el.getBoundingClientRect());
    const outside = labels.some(b => b.left < rect.left || b.right > rect.right || b.top < rect.top || b.bottom > rect.bottom);
    let ink = 0, collisions = 0, edge = 0;
    for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
      if (pixels[4 * (y * w + x) + 3] < 245) continue;
      ink++;
      if (x < 2 || x >= w - 2 || y < 2 || y >= h - 2) edge++;
      const u = rect.left + x, v = rect.top + y;
      if (labels.some(b => u >= b.left && u <= b.right && v >= b.top && v <= b.bottom)) collisions++;
    }
    const clipped = [...document.querySelectorAll('#stageResult,#stageCaption,.tour-note,.tour .what b,.tbtn')]
      .filter(el => el.clientHeight && (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1))
      .map(el => el.id || el.className);
    const strip = document.querySelector('#trend');
    const chart = strip.clientWidth > 0 && strip.getContext('2d').getImageData(0, 0, strip.width, strip.height)
      .data.some((c, j) => j % 4 === 3 && c > 128);
    const rows = document.querySelectorAll('#readouts dd').length;
    const hero = document.querySelectorAll('#readouts > .key').length;
    return { outside, edge, collisions, clipped, share: ink * 4 / (w * h), rows, hero, chart, figure: TRV.figure || TRV.still, solid,
      matrix: FRACTAL_HIERARCHY_DEBUG.state.preset === document.querySelectorAll('[data-preset]')[4].dataset.preset,
      fit: document.documentElement.scrollWidth <= innerWidth && (!TRV.figure ||
        (document.documentElement.scrollHeight === innerHeight && document.querySelector('footer').getBoundingClientRect().bottom <= innerHeight)) };
  });
  check(name + ' shows at most six readouts including one hero, with a chart only in the lab',
    report.rows <= 6 && report.hero === 1 && report.chart === !report.figure, JSON.stringify(report));
  check(name + ' uses the correct canvas and keeps geometry clear of text',
    report.solid !== report.matrix && !report.outside && !report.edge && !report.collisions && report.share > 0.05, JSON.stringify(report));
  check(name + ' fits the labels, note and transport', report.fit && !report.clipped.length, JSON.stringify(report));
}

const cameraState = view => view.evaluate(() => ({ ...TRV.solids[0].cam }));
async function pickBoard(id) {
  const point = await page.evaluate(id => {
    const sc = TRV.solids[0];
    const rect = document.querySelector('#cv').getBoundingClientRect();
    for (let y = 0; y < sc.H; y += 10) for (let x = 0; x < sc.W; x += 10) {
      const hit = sc.hitAt(x, y);
      if (hit?.id === id) return [x + rect.left, y + rect.top, Math.floor(hit.face / 6)];
    }
  }, id);
  if (!point) throw new Error('No visible geometry for ' + id);
  await page.mouse.click(point[0], point[1]);
  await settle(page);
  return point[2];
}

await stageFirstChecks(T, BOOK, ID, { solid: true });
await T.goto(BOOK, ID, '?lang=en');
await settle(page);
equal('Exactly five requested presets', await page.locator('[data-preset]').evaluateAll((nodes) => nodes.map((el) => el.dataset.preset)), PRESETS);
equal('Tower opens at L3', await active(page), PRESETS[0]);
const initialCamera = await cameraState(page);
await page.focus('#stage');
await page.keyboard.press('d');
await settle(page);
await page.keyboard.press('=');
await settle(page);
const adjusted = await cameraState(page);
check('Keyboard orbit and zoom move the camera without changing the level',
  adjusted.yaw !== initialCamera.yaw && adjusted.zoom > initialCamera.zoom && (await read(page, 'stageResult')).endsWith('L₃'));
await page.keyboard.press('0');
await settle(page);
equal('Keyboard reset restores the full camera', await cameraState(page), initialCamera);
const towerMarks = () => page.evaluate(() => TRV.solids[0].marks().filter(m => m.key?.startsWith('cell-')).map(m => m.key));
equal('The nested tower has three 56-voxel bodies and a 64-voxel terminal tile', (await towerMarks()).length, 232);
await setRange(page, 'lam', 0.5);
equal('Half-level scrubbing retains fractional depth', await page.evaluate(() => FRACTAL_HIERARCHY_DEBUG.state.t), 0.5);
await setRange(page, 'lam', 0);
await pickBoard('portal-0');
equal('Entering the corner removes exactly the outer shell', (await towerMarks()).length, 176);
await pickBoard('portal-1');
check('Picking a scale focuses L1', (await read(page, 'stageResult')).endsWith('L₁'));
equal('Tower partitions 4096 into shells of 3584, 448, 56 and 8', await read(page, 'shells'), '4096 = 3584 + 448 + 56 + 8');
equal('Tower has the bit-exact Chair44 body and bit-42 window', await texts(page, ['body', 'mask', 'windowIndices']),
  ['0x33FF33FFFFFFFFFF', '0xCC00CC0000000000', PORT.join(', ')]);
equal('Octal address shift appends and removes exactly three bits', await texts(page, ['address', 'returnAddress']),
  ['0o7521 (0xF51) → 0o75215 (0x7A8D)', '0o75215 → 0o7521']);
await setSelect(page, 'subOctant', 7);
equal('Changing the suboctant preserves the parent address', await texts(page, ['address', 'returnAddress']),
  ['0o7521 (0xF51) → 0o75217 (0x7A8F)', '0o75217 → 0o7521']);
await setRange(page, 'lam', 3);
check('Tower transport reaches L0', (await read(page, 'stageResult')).endsWith('L₀'));

await choose(page, 1);
equal('One face fills and the diagonal still has a distant outer corner',
  await page.locator('.tag.shift:visible,.tag.fault:visible').allTextContents(), ['Face  8/8', 'Inner 2 · outer 4 > 2']);
equal('The diagonal inner and outer corners have distances two and four',
  await texts(page, ['inner', 'outer']), ['(2, 2, 1) · 2', '(3, 3, 0) · 4']);
equal('W8 = 0x01 yields parent 0x17, all-filled 0x17 and any-filled 0x7F',
  await texts(page, ['windowValue', 'macro', 'all', 'any']), ['0x01', '0x17', '0x17', '0x7F']);
equal('The live verifier counts 256 matches and 72 any-filled divergences',
  await texts(page, ['matches', 'divergences']), ['256 / 256', '72 / 256']);
equal('Exact values record zero all-filled exceptions', await page.locator('#words dd#exceptions').textContent(), '0');
const oracle = Array.from({ length: 256 }, (_, i) => reference(i));
const audit = await page.evaluate(() => FRACTAL_HIERARCHY_DEBUG.audit);
const mismatch = oracle.findIndex((trial, i) => !isDeepStrictEqual(trial, audit[i]));
check('Independent voxel simulation agrees on every word and projection across all 256 states',
  audit.length === 256 && mismatch === -1, 'first differing W8 ' + mismatch);
equal('Independent enumeration establishes the universal identity and 72 existential differences',
  [oracle.filter((t) => t.macro === t.all).length, oracle.filter((t) => t.macro !== t.any).length], [256, 72]);
await setRange(page, 'lam', 1);
equal('First shell fills half the adjacent octant', await page.locator('.tag.shift:visible').textContent(), 'Face  4/8');
equal('At child tick 1 only the source is full, three face neighbors are partial',
  await texts(page, ['macro', 'all', 'any']), ['0x17', '0x01', '0x17']);
const childPick = await pickBoard('child');
equal('A child voxel toggles its parent octant', await read(page, 'windowValue'), hex(1 ^ (1 << SLOT(POINTS[childPick]))));
await setRange(page, 'windowByte', 1);
await page.getByRole('button', { name: 'Toggle octant 7' }).click();
await settle(page);
equal('Octant chip toggles bit 7 of W8', await read(page, 'windowValue'), '0x81');
await setRange(page, 'windowByte', 255);
equal('W8 slider reaches full occupancy', await texts(page, ['windowValue', 'macro', 'all', 'any']), ['0xFF', '0xFF', '0xFF', '0xFF']);
await setRange(page, 'lam', 1);
equal('Parent holds one tick while child is at its intermediate tick',
  await page.locator('.tag.lane:visible').allTextContents(), ['Parent · 1', 'Child · 1']);
await setRange(page, 'windowByte', 0);
equal('W8 slider reaches the empty field', await texts(page, ['windowValue', 'macro', 'all', 'any']), ['0x00', '0x00', '0x00', '0x00']);
await page.locator('[data-lang-set="zh"]').click();
await settle(page);
equal('Desktop Chinese control and stage labels switch together', [
  await page.getByRole('button', { name: '切换卦限 7' }).count(), await read(page, 'stageTitle'),
], [1, '一拍与两拍']);
await page.getByRole('button', { name: '切换卦限 7' }).click();
await settle(page);
equal('Desktop Chinese octant control updates W8', await read(page, 'windowValue'), '0x80');
await page.locator('[data-lang-set="en"]').click();
await settle(page);

await choose(page, 2);
equal('Punching bit 34 produces syndrome 0x20 and wakes octant 5',
  await texts(page, ['defectValue', 'microField', 'all', 'any', 'syndrome', 'awake']),
  ['34', '0xFFFFFFFBFFFFFFFF', '0xDF', '0xFF', '0x20', '5']);
const signals = () => page.evaluate(() => TRV.solids[0].marks().filter(m => m.key === 'awake' || m.key === 'void').map(m => m.key));
equal('There is one flagged output and one empty location', await signals(), ['awake', 'void']);
equal('Exact values record 256 syndrome-free uniform fields', await page.locator('#words dd#uniform').textContent(), '256 / 256');
check('Independent uniform-field results round-trip every byte',
  oracle.every((_, i) => isDeepStrictEqual(collapse(expand(i)), { all: i, any: i })));
await page.locator('#inject').click();
await settle(page);
equal('All eight cages are calm after repair', await signals(), []);
equal('Clearing the defect restores a full field and zero syndrome',
  await texts(page, ['microField', 'all', 'any', 'syndrome', 'awake']), ['0xFFFFFFFFFFFFFFFF', '0xFF', '0xFF', '0x00', '∅']);
await setRange(page, 'defectBit', 63);
equal('Keyboard-accessible defect slider selects the highest index and updates the 64-bit field',
  await texts(page, ['defectValue', 'microField', 'syndrome', 'awake']), ['63', '0x7FFFFFFFFFFFFFFF', '0x80', '7']);

async function pickableVoxel(view) {
  return view.evaluate(() => {
    const sc = TRV.solids[0];
    const rect = document.querySelector('#cv').getBoundingClientRect();
    const current = Number(document.querySelector('#defectBit').value);
    for (let y = 0.35 * rect.height; y < 0.8 * rect.height; y += 6) {
      for (let x = 0.14 * rect.width; x < 0.52 * rect.width; x += 6) {
        const point = { clientX: rect.left + x, clientY: rect.top + y };
        const hit = sc.hit(point);
        const index = Math.floor(hit?.face / 6);
        if (hit?.id === 'micro' && index !== current) return { ...point, index };
      }
    }
    return null;
  });
}

const point = await pickableVoxel(page);
check('Roughness has a raycast-visible voxel', point !== null);
if (point) {
  const camera = await page.evaluate(() => ({ ...TRV.solids[0].cam }));
  await page.mouse.click(point.clientX, point.clientY);
  await settle(page);
  const expectedOctant = SLOT(POINTS[point.index]);
  equal('A raycast click injects the picked voxel and wakes its exact octant',
    await texts(page, ['defectValue', 'syndrome', 'awake']), [String(point.index), hex(2 ** expectedOctant), String(expectedOctant)]);
  await page.mouse.click(point.clientX, point.clientY);
  await settle(page);
  equal('Clicking the same 3D voxel repairs it without orbiting', [await read(page, 'syndrome'),
    await page.evaluate(() => ({ ...TRV.solids[0].cam }))], ['0x00', camera]);
}

await choose(page, 3);
equal('Four active words against the pre-expansion grid', await read(page, 'ratio'), '4 / 64 · 16 : 1');
equal('Four active words against uniform L0 resolution', await page.locator('#words dd#uniformRatio').textContent(), '4 / 512 · 128 : 1');
equal('Downward traps are exact and each exports 0x01',
  await texts(page, ['trap3', 'trap2', 'trap1']),
  ['0x137F37FF7FFFFFFF (0x01)', '0x037737FF7FFF7FFF (0x01)', '0x037737FF7FFF7FFF (0x01)']);
const cascadeReads = ['microWall', 'microDone', 'microSummary', 'writeback', 'macroWord'];
equal('Exact L0 wall, healed state and top Coarsen-exists writeback',
  await texts(page, cascadeReads),
  ['0x00CC00CC00000000', '0x033337337FFF7FFF', '0xC8 · 0xDF', '0xDF → 0xFF → 0xFF', '0xDF7FFFFF7FFFFFFF']);
const faultPick = await pickBoard('cascade-3');
equal('Picking L0 moves the wall to the hit octant and shows its three-tick field',
  await texts(page, cascadeReads.slice(0, 2)), expectedCascade(SLOT(POINTS[faultPick]), 'any').slice(0, 2));
await setSelect(page, 'faultOctant', 5);
await setRange(page, 'lam', 0);
equal('The cascade scrubs to the first trap', await read(page, 'stageResult'), 'L₃  0x137F37FF7FFFFFFF   ·   0x01');
await page.locator('#step').click();
await settle(page);
check('Step advances the cascade to L2', (await read(page, 'stageResult')).startsWith('L₂'));
await setSelect(page, 'projection', 'relay');
equal('Window relay retains 0xDF across all three PDEP hops', await read(page, 'writeback'), '0xDF → 0xDF → 0xDF');
await setSelect(page, 'projection', 'all');
equal('Full-tile universal coarsening retains only full octants at the two upper hops',
  await read(page, 'writeback'), '0xDF → 0x17 → 0x17');
await setSelect(page, 'projection', 'corners');
equal('Entry and octant-7 exit leave the 0x81 summary at L3 only',
  await read(page, 'writeback'), '0xDF → 0xFF → 0x81');

for (const policy of ['any', 'relay', 'all', 'corners']) {
  await setSelect(page, 'projection', policy);
  for (const fault of SLOTS) {
    await setSelect(page, 'faultOctant', fault);
    equal('Independent cascade matches fault octant ' + fault + ' with ' + policy + ' projection',
      await texts(page, cascadeReads), expectedCascade(fault, policy));
  }
}

await choose(page, 4);
const diagram = page.locator('#cv');
const box = await diagram.boundingBox();
await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
await settle(page);
equal('Picking the six-wire row focuses the common gate', await read(page, 'stageResult'), 'Posit[X] → EvalMerge6');
equal('Equivalent cones agree over every six-wire assignment', await read(page, 'cut'), '64 / 64');
equal('Rank 3 leaves 512 states per fiber', await read(page, 'fiber'), '2⁹ = 512');
equal('The matrix compares software abstraction, OQR-0 and OKSG',
  await page.locator('#matrixTable tbody th').allTextContents(), ['Software abstraction', 'OQR-0 cone folding', 'OKSG projection']);
check('The matrix compares computer layers with an invariant ChairTile64 rule',
  (await read(page, 'stackRow')).split(' → ').length === 5 && (await read(page, 'chairRow')).includes('Same bitboard and update rule'));
for (const [i, expected] of ['64 → 8', 'Posit[X] → EvalMerge6', '12 = 3 + 9'].entries()) {
  await setSelect(page, 'abstraction', i);
  equal('The projection selector displays ' + expected, await read(page, 'stageResult'), expected);
  equal('The matrix highlights the current projection ' + i,
    await page.locator('#matrixTable [aria-current="true"] th').textContent(),
    ['Software abstraction', 'OQR-0 cone folding', 'OKSG projection'][i]);
}

const suffixes = (selector) => page.locator(selector).evaluateAll((links) =>
  links.map((link) => link.dataset.leanGid.split('.').at(-1)));
equal('Evidence includes exactly eight measured anchors in scope', await suffixes('#axiomScope [data-lean-gid]'), ANCHORS);
equal('Evidence includes exactly fourteen other declarations', await suffixes('#generalLinks [data-lean-gid]'), GENERAL);
const lockGlob = '**/assets/trureturing.json';
await T.goto(BOOK, ID, '?lang=en');
await settle(page);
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
await page.locator('#infoBtn').click();
check('Pinned empty axiom arrays disclose the measurement', await until(page, () => !document.querySelector('#axiomProvenance').hidden));
check('Evidence is fully localized in English', (await cjkLeftovers(page)).length === 0);
await page.keyboard.press('ArrowRight');
await settle(page);
equal('The open dialog isolates timeline keys', await page.locator('#lam').inputValue(), '0');
const appState = () => page.locator('#app').evaluate(el => [el.inert, el.getAttribute('aria-hidden')]);
equal('The hierarchy lab makes the background inert and hidden', await appState(), [true, 'true']);
check('The hierarchy lab opens a centered modal dialog', await page.evaluate(() => {
  const sheet = document.querySelector('div.drawer#drawer > .sheet[role="dialog"][aria-modal="true"]');
  if (!sheet?.checkVisibility()) return false;
  const r = sheet.getBoundingClientRect();
  return Math.abs(r.left + r.right - innerWidth) <= 2 && Math.abs(r.top + r.bottom - innerHeight) <= 2;
}));
const focused = element => element.evaluate(el => document.activeElement === el);
const close = page.locator('#drawer #closeInfo');
check('The hierarchy lab focuses Close on opening', await focused(close));
await page.keyboard.press('Shift+Tab');
check('Shift+Tab wraps to the last visible drawer link', await focused(page.locator('#drawer a[href]:visible').last()));
await page.keyboard.press('Tab');
check('Tab wraps back to Close', await focused(close));
await page.keyboard.press('Escape');
equal('Escape closes the drawer and restores the app and opener focus',
  [await page.locator('#drawer').isHidden(), ...await appState(), await focused(page.locator('#infoBtn'))],
  [true, false, null, true]);

for (const failure of ['missing', 'nonempty', 'mismatched commit']) {
  await page.route(lockGlob, async (route) => {
    const response = await route.fetch();
    const lock = await response.json();
    const anchor = Object.keys(lock.declarations).find((gid) => gid.endsWith('.' + ANCHORS[0]));
    if (failure === 'missing') delete lock.declarations[anchor].axioms;
    if (failure === 'nonempty') lock.declarations[anchor].axioms = ['propext'];
    if (failure === 'mismatched commit') lock.commit = 'a'.repeat(40);
    await route.fulfill({ json: lock });
  });
  await T.goto(BOOK, ID, '?lang=zh');
  await settle(page);
  await Promise.all([page.waitForResponse((response) => response.url().endsWith('/assets/trureturing.json')),
    page.locator('#infoBtn').click()]);
  check('Axiom disclosure is withheld for ' + failure, await until(page, () => !document.querySelector('#axiomScope').hasAttribute('aria-busy'))
    && await page.locator('#axiomProvenance').isHidden());
  equal('All links remain available with ' + failure, await page.locator('#drawer a[data-lean-gid]:visible').count(), 22);
  await page.unroute(lockGlob);
}

for (const lang of ['zh', 'en']) {
  for (const [width, height] of [[1440, 900], [920, 500], [390, 844]]) {
    const query = '?lang=' + lang + (height === 500 ? '&embed=1&preset=' + PRESETS[0] : '');
    const view = await T.open(BOOK, ID, query, { viewport: { width, height } });
    for (const [i, id] of PRESETS.entries()) {
      if (i) await view.keyboard.press(String(i + 1));
      await settle(view);
      const name = lang + ' ' + width + '×' + height + ' card ' + (i + 1);
      equal(name + ' opens with the number key or URL', await active(view), id);
      await checkStage(view, name);
    }
    await view.context().close();
  }
  const phone = await T.open(BOOK, ID, '?lang=' + lang, { viewport: { width: 390, height: 844 } });
  await settle(phone);
  const mobile = () => overflowX(phone);
  const landing = await phone.locator('#stage').boundingBox();
  check(lang + ' mobile places the stage before the controls', landing.y < (await phone.locator('#inspector').boundingBox()).y);
  await phone.locator('.tour [data-tour="next"]').click();
  await settle(phone);
  equal(lang + ' mobile tour opens one versus two ticks', await active(phone), PRESETS[1]);
  await phone.getByRole('button', { name: lang === 'zh' ? '切换卦限 7' : 'Toggle octant 7' }).click();
  await settle(phone);
  equal(lang + ' mobile octant controls update W8', await read(phone, 'windowValue'), '0x81');
  await choose(phone, 2);
  await setRange(phone, 'defectBit', 0);
  equal(lang + ' mobile defect controls operate at narrow width', await read(phone, 'syndrome'), '0x01');
  await phone.locator('#stage').scrollIntoViewIfNeeded();
  const touchPoint = await pickableVoxel(phone);
  check(lang + ' mobile stage exposes a voxel to the raycast', Boolean(touchPoint));
  if (touchPoint) {
    const input = await phone.context().newCDPSession(phone);
    await input.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: touchPoint.clientX, y: touchPoint.clientY }] });
    await input.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await input.detach();
    await settle(phone);
    equal(lang + ' mobile touch selects the expected voxel', await texts(phone, ['defectValue', 'syndrome']),
      [String(touchPoint.index), hex(2 ** SLOT(POINTS[touchPoint.index]))]);
  }
  await choose(phone, 3);
  const shells = lang === 'en' ? 'pre-expansion three-shell' : '展开前三层壳';
  const uniform = lang === 'en' ? 'full uniform L₀' : '全域均匀 L₀';
  const caption = (await read(phone, 'stageCaption')).toLowerCase();
  const liveLabel = await phone.locator('#readouts dt:has(+ #ratio)').textContent();
  const exactLabel = await phone.locator('#words dt:has(+ #uniformRatio)').textContent();
  check(lang + ' distinguishes the 64-word three-shell grid from the 512-word uniform grid',
    [caption, liveLabel].every(t => t.includes(shells) && t.includes('16³ = 4096')) && caption.includes('64') &&
    exactLabel.includes(uniform) && exactLabel.includes('32³ = 32,768'));
  await setSelect(phone, 'faultOctant', 7);
  equal(lang + ' mobile wall selector moves the fault', await read(phone, 'microWall'), '0xCC00CC0000000000');
  await setSelect(phone, 'projection', 'relay');
  equal(lang + ' mobile writeback selector sets relay', await phone.locator('#projection').inputValue(), 'relay');
  await choose(phone, 4);
  await setSelect(phone, 'abstraction', 2);
  equal(lang + ' mobile matrix selector reaches OKSG', await read(phone, 'stageResult'), '12 = 3 + 9');
  check(lang + ' mobile has no horizontal overflow', await mobile() === 0);
  if (lang === 'en') check('Mobile English controls and options contain no Chinese', (await cjkLeftovers(phone)).length === 0);
  const other = lang === 'en' ? 'zh' : 'en';
  await phone.locator('[data-lang-set="' + other + '"]').click();
  await settle(phone);
  equal(lang + ' mobile language toggle updates inspector labels',
    await phone.locator('label[for="abstraction"]').innerText(), other === 'en' ? 'Projection model' : '投影视角');
  await phone.context().close();
}

const embedAlias = await T.open(BOOK, ID, '?mode=embed&lang=en&preset=' + PRESETS[3],
  { viewport: { width: 334, height: 500 } });
await settle(embedAlias);
check('Compact embed alias opens the correct card without internal scrolling',
  await active(embedAlias) === PRESETS[3] && await embedAlias.evaluate(() =>
    document.documentElement.dataset.figure === '1' && document.documentElement.scrollHeight === innerHeight));
await embedAlias.context().close();

const stillResults = ['4096 = 3584 + 448 + 56 + 8  ·  L₃', 'W₈ 0x01   ·   0x17 = 0x17   ·   ∃ 0x7F',
  'Σrough 0x20   ·   Awake 5', 'L₃  0xDF → 0xFF → 0xFF', '64 → 8'];
for (const [i, preset] of PRESETS.entries()) {
  const still = await openStill(T, BOOK, ID, preset, 'en');
  equal('Still frame captures the reference readout for card ' + (i + 1), await read(still, 'stageResult'), stillResults[i]);
  if (i === 4) {
    await checkStage(still, 'Static projection diagram');
  } else {
    const pixels = await solidPixels(still);
    check('Card ' + (i + 1) + ' renders shaded WebGL solids in its still', pixels && pixels.share > 0.025 && pixels.spread > 0.03,
      JSON.stringify(pixels));
  }
  await still.context().close();
}

check('No browser errors', T.errors.length === 0, T.errors.join(' | '));
await T.finish();
