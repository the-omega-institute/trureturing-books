const WORD_BITS = 64;
const EVEN_X = 0x5555555555555555n;
const DIAGONAL = 0x8040201008040201n;
const PRIMES = [2, 3, 5, 7, 11, 13];
const PROGRAM = [[455, 33], [11, 13], [1, 11], [3, 7], [11, 2], [1, 3]];
const POWERS = [1n, 2n];
for (let i = 2; i <= WORD_BITS; i++) POWERS.push(POWERS[i - 1] + POWERS[i - 2]);

const bit = (index) => 1n << BigInt(index);
const hasBit = (word, index) => (word & bit(index)) !== 0n;
const hex = (word) => '0x' + word.toString(16).padStart(16, '0');
const words = Array.from({ length: WORD_BITS }, (_, i) => i);

function flipMicroX64(word) {
  return ((word & EVEN_X) << 1n) | ((word >> 1n) & EVEN_X);
}

function transposeIndex(i) {
  return (i % 8) * 8 + Math.floor(i / 8);
}

function swapMM64(word) {
  return words.reduce((result, i) => hasBit(word, i) ? result | bit(transposeIndex(i)) : result, 0n);
}

function factorExponents(integer) {
  if (integer < 1n) throw new RangeError('Expected a positive integer');
  const exponents = PRIMES.map((prime) => {
    const p = BigInt(prime);
    let exponent = 0n;
    while (integer % p === 0n) {
      integer /= p;
      exponent++;
    }
    return exponent;
  });
  if (integer !== 1n) throw new RangeError('Integer uses a prime outside the six-axis lab');
  return exponents;
}

function fromExponents(exponents) {
  return exponents.reduce((product, exponent, i) => product * BigInt(PRIMES[i]) ** exponent, 1n);
}

function fractranTrace(start) {
  const trace = [];
  let value = start;
  let applied = null;
  for (;;) {
    const exponents = factorExponents(value);
    const next = PROGRAM.findIndex(([, d]) => value % BigInt(d) === 0n);
    trace.push({ value, applied, next: next < 0 ? null : next, exponents });
    if (next < 0) return trace;
    const [n, d] = PROGRAM[next];
    value = (value / BigInt(d)) * BigInt(n);
    applied = next;
  }
}

const noAdjacentOnes = (word) => (word & (word >> 1n)) === 0n;
const zeckSum = (word, width) => POWERS.slice(0, width)
  .reduce((sum, weight, i) => hasBit(word, i) ? sum + weight : sum, 0n);

function zeckPayload(value) {
  if (value < 1n || value >= POWERS.at(-1)) throw new RangeError('Payload exceeds the register');
  let top = POWERS.findLastIndex((weight) => weight <= value);
  const bits = Array(top + 1).fill(0);
  for (; top >= 0; top--) {
    if (POWERS[top] <= value) {
      bits[top] = 1;
      value -= POWERS[top];
    }
  }
  return bits.join('');
}

function packPrimeZeck64(exponents) {
  if (exponents.length > PRIMES.length || exponents.some((e) => typeof e !== 'bigint' || e < 0n)) {
    throw new RangeError('Expected up to six nonnegative BigInt exponents');
  }
  const count = exponents.findLastIndex((e) => e !== 0n) + 1;
  const fields = exponents.slice(0, count).map((exponent) => zeckPayload(exponent + 1n) + '1');
  const stream = fields.join('');
  if (stream.length > WORD_BITS) throw new RangeError('Code exceeds 64 bits');
  const word = Array.from(stream).reduce((result, b, i) => b === '1' ? result | bit(i) : result, 0n);
  return { word, stream, length: stream.length, fields, terminators: fields.length };
}

function unpackPrimeZeck64(word) {
  if (typeof word !== 'bigint' || word < 0n || word >= bit(WORD_BITS)) throw new RangeError('Expected a u64');
  if (word === 0n) return [];
  // The last terminator is always 1, so the highest set bit gives the length.
  const length = word.toString(2).length;
  const exponents = [];
  let payload = 0n;
  let previous = false;
  let offset = 0;
  for (let i = 0; i < length; i++) {
    const set = hasBit(word, i);
    if (set && previous) {
      exponents.push(payload - 1n);
      payload = 0n;
      offset = 0;
      previous = false;
    } else {
      if (set) payload += POWERS[offset];
      offset++;
      previous = set;
    }
  }
  if (offset !== 0 || exponents.length > PRIMES.length || exponents.at(-1) === 0n) {
    throw new RangeError('Noncanonical or incomplete code');
  }
  return exponents;
}

function primeZeckTransition(word, numerator, denominator) {
  const before = unpackPrimeZeck64(word);
  const increment = factorExponents(numerator);
  const decrement = factorExponents(denominator);
  if (decrement.some((exponent, i) => (before[i] ?? 0n) < exponent)) return null;
  const after = increment.map((exponent, i) => (before[i] ?? 0n) - decrement[i] + exponent);
  return packPrimeZeck64(after);
}

function smoothLattice() {
  const points = [];
  for (let a = 0; 2 ** a <= 16; a++) {
    for (let b = 0; 2 ** a * 3 ** b <= 16; b++) points.push({ a, b, value: 2 ** a * 3 ** b });
  }
  return points.sort((left, right) => left.value - right.value);
}

const SMOOTH = smoothLattice();
const HOLES = Array.from({ length: 15 }, (_, i) => i + 2).filter((n) => n % 2 !== 0 && n % 3 !== 0);
const GAPS = [[2 ** 3, 3 ** 2], [2 ** 19, 3 ** 12]];
const TRACE = fractranTrace(108n);
const KLEIN = words.filter((word) => noAdjacentOnes(BigInt(word)))
  .map((word) => ({ word, value: Number(zeckSum(BigInt(word), 6)) }));
const PAULI = KLEIN.at(-1).word;
const PAULI_WEIGHTS = POWERS.slice(0, 6).filter((_, i) => hasBit(BigInt(PAULI), i)).map(Number);
const COSMIC = [88n, 54n, 33n];
const ENCODINGS = [
  packPrimeZeck64(factorExponents(2730n)),
  packPrimeZeck64(COSMIC)
];
ENCODINGS.push(primeZeckTransition(ENCODINGS[1].word, 91n, 30n));
const CODES = ENCODINGS.map((encoding) => {
  const exponents = unpackPrimeZeck64(encoding.word);
  return { ...encoding, exponents, value: fromExponents(exponents) };
});

// BigInts in the public audit are decimal strings so the entire result can be serialized.
const report = (data) => JSON.parse(JSON.stringify(data, (_, value) => typeof value === 'bigint' ? value.toString() : value));

function mathAudit() {
  return report({
    bitboard: {
      evenMask: hex(EVEN_X),
      flippedMask: hex(flipMicroX64(EVEN_X)),
      maskRoundTrip: hex(flipMicroX64(flipMicroX64(EVEN_X))),
      diagonal: hex(DIAGONAL),
      flippedDiagonal: hex(flipMicroX64(DIAGONAL)),
      transposedDiagonal: hex(swapMM64(DIAGONAL)),
      flipIndices: words.map((i) => flipMicroX64(bit(i)).toString(2).length - 1),
      transposeIndices: words.map((i) => swapMM64(bit(i)).toString(2).length - 1)
    },
    smooth: {
      lattice: SMOOTH,
      holes: HOLES,
      catalanGap: GAPS[0][1] - GAPS[0][0],
      comma: { numerator: GAPS[1][1], denominator: GAPS[1][0], difference: GAPS[1][1] - GAPS[1][0] }
    },
    fractran: { primes: PRIMES, fractions: PROGRAM, steps: TRACE.length - 1, trace: TRACE },
    klein64: { count: KLEIN.length, valid: KLEIN, ceilingWord: PAULI, ceilingTerms: PAULI_WEIGHTS },
    primeZeck64: {
      pivot: CODES[0],
      cosmic: { ...CODES[1], decimalDigits: CODES[1].value.toString().length, above10To75: CODES[1].value > 10n ** 75n },
      transition: { ...CODES[2], numerator: 91, denominator: 30 }
    }
  });
}

export { flipMicroX64, swapMM64, noAdjacentOnes, packPrimeZeck64, unpackPrimeZeck64, primeZeckTransition, mathAudit };

const BIT_WORD = DIAGONAL | bit(42);
const BIT_FRAMES = [
  BIT_WORD, flipMicroX64(BIT_WORD), flipMicroX64(flipMicroX64(BIT_WORD)),
  swapMM64(BIT_WORD), swapMM64(swapMM64(BIT_WORD))
];
const BIT_FOCUS = [42, 42 ^ 1, 42, transposeIndex(42), 42];
const BIT_DIAGONALS = [DIAGONAL, flipMicroX64(DIAGONAL), DIAGONAL, DIAGONAL, DIAGONAL];
const PAIR_SYMBOLS = ['2³ · 3²', '2¹⁹ · 3¹²'];
const PRESETS = {
  'carry-free-bitboard': {
    title: ['免进位位棋盘', 'Carry-free bitboard'],
    note: ['对角脊在转置下不动，第 42 位移到第 21 位。', 'The transpose fixes the diagonal and moves bit 42 to bit 21.'],
    model: ['两组三轴坐标交换，寄存器的容量保持 64 位。', 'Swapping the two triples of axes leaves the register at 64 bits.'],
    max: 4, still: 3, rate: 1.25,
    choices: [['原字', 'Input'], ['微观 X', 'Micro-X'], ['再翻转', 'Flip again'], ['转置', 'Transpose'], ['再转置', 'Transpose again']]
  },
  'smooth-gaps': {
    title: ['光滑格与空洞', 'Smooth lattice and gaps'],
    note: ['青色是 2ᵃ3ᵇ，品红凹格标出与 6 互素的空洞。', 'Cyan marks 2ᵃ3ᵇ. Magenta recesses mark the holes coprime to 6.'],
    model: ['两个指数轴生成格点，四个空洞引出新的素数轴。', 'Two exponent axes generate the lattice. The four holes supply new prime axes.'],
    max: 3, still: 0, rate: 1,
    choices: [['空洞', 'Holes'], ['指数格', 'Exponent lattice'], ['幂差', 'Power gap'], ['音差', 'Comma']]
  },
  'conway-fractran': {
    title: ['康威六素数 FRACTRAN', 'Conway’s six-prime FRACTRAN'],
    note: ['沿时间轴查看从 108 到 15625 的 25 步。', 'Scrub the 25 steps from 108 to 15625.'],
    model: ['每条规则在六个互相独立的素数轴上移动指数。', 'Each rule shifts exponents on six independent prime axes.'],
    max: TRACE.length - 1, still: TRACE.length - 1, rate: 5,
    choices: [['起点', 'Start'], ['上一步', 'Previous'], ['下一步', 'Next'], ['停机', 'Halt']]
  },
  'klein64-zeckendorf': {
    title: ['Klein64 齐肯多夫双射', 'Klein64–Zeckendorf bijection'],
    note: ['64 个候选字中，21 个无相邻 1 的字凸起。', 'The 21 words without adjacent ones rise above the 64-word board.'],
    model: ['剔除相邻的 1，再用斐波那契权重标记余下的字。', 'Exclude neighboring ones, then label each surviving word by Fibonacci weights.'],
    max: WORD_BITS - 1, still: PAULI, rate: 12,
    choices: [['字 0', 'Word 0'], ['字 3', 'Word 3'], ['字 42', 'Word 42'], ['字 63', 'Word 63']]
  },
  'prime-zeck64': {
    title: ['PrimeZeck64 编码', 'PrimeZeck64 coding'],
    note: ['逐行低位优先读取。品红标记每轴追加的 1 位。', 'Read each row low bit first. Magenta marks the extra bit per prime axis.'],
    model: ['每根素数轴占一个可变宽字段，末尾的空轴从字中省去。', 'Each prime axis takes a variable-width field. Trailing zero axes use no space.'],
    max: CODES.length - 1, still: 2, rate: 1,
    choices: [['2730', '2730'], ['76 位十进制数', '76-digit integer'], ['乘以 91/30', 'Apply 91/30']]
  }
};

function boardPoint(i, width = 8, rows = width, pitch = 8 / width) {
  return [
    (i % width - (width - 1) / 2) * pitch,
    ((rows - 1) / 2 - Math.floor(i / width)) * pitch
  ];
}

const BOX_FACES = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
function addBox(mesh, x, y, width, depth, low, high) {
  const a = x - width / 2, b = x + width / 2;
  const c = y - depth / 2, d = y + depth / 2;
  const start = mesh.vertices.length;
  mesh.vertices.push([a, c, low], [b, c, low], [b, d, low], [a, d, low],
    [a, c, high], [b, c, high], [b, d, high], [a, d, high]);
  for (const face of BOX_FACES) mesh.faces.push(face.map((index) => start + index));
}

function start(TRV) {
  const { kit, L } = TRV;
  const $ = (id) => document.getElementById(id);
  const stage = $('stage');
  const handle = $('stageHandle');
  const choices = $('choices');
  const title = $('stageTitle');
  const legend = $('legend');
  const range = $('now');
  const ids = Object.keys(PRESETS);
  let presetId = ids[0];
  let lens = 'num';
  let drag = null;
  let cachedReadout = '';
  const view = [-0.14, 1.02];
  let stretch = 1;
  const worldPoint = ([x, y, z]) => [x * stretch, y, z];
  const options = { canvas: $('cv'), yaw: view[0], pitch: view[1], onChange: () => paint() };
  const sc = kit.solid(stage, options);
  const paint = kit.painter(draw, [stage, title.parentElement, legend]);

  const clock = kit.clock({
    range, play: $('play'), label: $('tau'), rangeStep: '1', step: 1, keys: false,
    format: (value, max) => Math.floor(value) + ' <small>/ ' + max + '</small>',
    onChange: (value) => {
      // Show the same completed step in the integer slider and on the stage.
      range.value = String(Math.floor(value));
      sc.refresh();
    }
  });

  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: Object.fromEntries(ids.map((id) => [id, PRESETS[id].note])),
    noteEl: $('presetNote'), tour: $('tour'), onPick: showPreset
  });
  const lenses = kit.chips($('lensToggle'), 'lens', (value) => {
    lens = value;
    sc.refresh();
  });
  const jumps = kit.chips(choices, 'jump', (value) => {
    if (value === 'previous' || value === 'next') {
      seek(currentStep() + (value === 'previous' ? -1 : 1));
    } else seek(Number(value));
  });

  function showPreset(id) {
    presetId = id;
    const preset = PRESETS[id];
    clock.pause();
    clock.setMax(preset.max, true);
    clock.rate = preset.rate;
    clock.set(preset.still);
    sc.view(view, 0);
    const values = id === 'conway-fractran' ? [0, 'previous', 'next', preset.max]
      : id === 'klein64-zeckendorf' ? [0, 3, PAULI, 63] : preset.choices.map((_, i) => i);
    choices.replaceChildren(...preset.choices.map(([zh, en], i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip';
      button.dataset.jump = values[i];
      for (const [lang, text] of [['zh', zh], ['en', en]]) {
        const span = document.createElement('span');
        span.className = lang;
        span.textContent = text;
        button.append(span);
      }
      return button;
    }));
    sc.refresh();
  }

  function seek(value) {
    if (!Number.isFinite(value)) return;
    clock.pause();
    clock.set(Math.round(value));
  }

  function currentStep() {
    return Math.floor(clock.t);
  }

  function addLabel(key, point, value, accent = '') {
    if (TRV.thumbMode) return;
    const world = worldPoint(point);
    const projected = sc.p(world);
    if (projected[0] < 12 || projected[0] > sc.W - 12 ||
        projected[1] < 40 || projected[1] > sc.H - 22) return;
    sc.tag(key, world, String(value), 'num tile-label ' + accent);
  }

  function drawBitboard(tile) {
    const step = currentStep();
    const focus = BIT_FOCUS[step];
    const mirror = transposeIndex(focus);
    let anchor;
    for (const i of words) {
      const [x, y] = boardPoint(i);
      const top = hasBit(BIT_FRAMES[step], i) ? 0.62 : 0.04;
      const color = i === focus ? 'magenta' : hasBit(BIT_FRAMES[step], i) ? (hasBit(BIT_DIAGONALS[step], i) ? 'violet' : 'cyan') : 'dim';
      tile(color, x, y, 0.94, 0.94, -0.16, top);
      if (i === focus) anchor = [x, y, top + 0.10];
      if (i === mirror && i !== focus) addLabel('mirror', [x, y, top + 0.04], i);
    }
    if (step >= 3) {
      const [x, y] = boardPoint(mirror);
      sc.line([[x, y, 0.13], [x, y, 1.10], [anchor[0], anchor[1], 1.10], anchor].map(worldPoint),
        { color: TRV.palette.magenta, width: 2, dash: [5, 4] });
    }
    return anchor;
  }

  function drawSmooth(tile) {
    const step = currentStep();
    const lattice = step === 1;
    const gap = GAPS[step === 3 ? 1 : 0];
    const showPowers = step >= 2;
    const side = lattice ? 5 : 4;
    if (showPowers) {
      // The posts compare each exact value to the larger power on a common scale.
      return gap.map((value, i) => {
        const x = (2 * i - 1) * 2;
        const top = 0.3 + 1.4 * value / gap[1];
        tile(i ? 'magenta' : 'cyan', x, 0, 3.7, 7.1, -0.15, top);
        addLabel('power-' + i, [x, 0, top + 0.05], value);
        return [x, 1.9, top + 0.14];
      })[1];
    }
    let anchor;
    for (let i = 0; i < side * side; i++) {
      const n = i + 1;
      const point = lattice ? SMOOTH.find(({ a, b }) => a === i % side && b === Math.floor(i / side))
        : SMOOTH.find(({ value }) => value === n);
      const hole = !lattice && HOLES.includes(n);
      const top = point ? 0.65 : hole ? -0.25 : 0.02;
      const [x, y] = boardPoint(i, side);
      const width = 7.7 / side;
      tile(point ? 'cyan' : hole ? 'magenta' : 'dim', x, y, width, width, -0.37, top);
      if (point || hole) addLabel('smooth-' + i, [x, y, top + 0.06], point ? point.value : n);
      if (i === (lattice ? 0 : HOLES[0] - 1)) anchor = [x + 0.56, y - 0.31, top + 0.12];
    }
    return anchor;
  }

  function drawFractran(tile) {
    const step = currentStep();
    const exponents = TRACE[step].exponents;
    const previous = TRACE[Math.max(0, step - 1)].exponents;
    const exponentLevels = 7;
    let activeAxis = exponents.findIndex((n, i) => n > previous[i]);
    if (activeAxis < 0) activeAxis = exponents.findIndex((n, i) => n !== previous[i]);
    if (activeAxis < 0) activeAxis = 0;
    let anchor;
    PRIMES.forEach((prime, axis) => {
      const x = (axis - 2.5) * 1.28;
      const exponent = Number(exponents[axis]);
      const old = Number(previous[axis]);
      for (let level = 0; level < exponentLevels; level++) {
        const y = (level - 3) * 1.04;
        const present = level <= exponent;
        const top = level === 0 ? 0.13 : present ? 0.48 + level * 0.13 : 0.02;
        const color = level === 0 ? 'violet' : level > exponent && level <= old ? 'magenta' : present ? 'cyan' : 'dim';
        tile(color, x, y, 1.18, 0.96, -0.14, top);
        if (axis === activeAxis && level === exponent) anchor = [x, y, top + 0.16];
      }
      addLabel('axis-' + prime, [x, -3.12, 0.28], prime, 'c-vi');
    });
    return anchor;
  }

  function drawKlein(tile) {
    const step = currentStep();
    let anchor;
    for (const i of words) {
      const valid = noAdjacentOnes(BigInt(i));
      const [x, y] = boardPoint(i);
      const top = valid ? 0.47 + Number(zeckSum(BigInt(i), 6)) / 38 : 0.02;
      tile(valid ? 'cyan' : 'dim', x, y, 0.94, 0.94, -0.16, top);
      if (i === step) anchor = [x, y, top + 0.14];
    }
    return anchor;
  }

  function drawCode(tile) {
    const code = CODES[currentStep()];
    let anchor;
    let pos = 0;
    code.fields.forEach((field, axis) => {
      const [x, y] = boardPoint(pos);
      drawBitField(field, axis);
      if (sc.W >= 420) addLabel('field-' + axis, [x - 0.21, y + 0.24, 0.69], PRIMES[axis], 'c-vi');
    });

    function drawBitField(field, axis) {
      for (let i = 0; i < field.length; i++, pos++) {
        const [x, y] = boardPoint(pos);
        const end = i === field.length - 1;
        const set = field[i] === '1';
        const top = end ? 0.90 : set ? 0.57 : 0.19;
        tile(end ? 'magenta' : axis % 2 ? 'violet' : 'cyan', x, y, 0.94, 0.94, -0.16, top);
        if (pos === code.length - 1) anchor = [x, y, top + 0.16];
      }
    }

    for (; pos < WORD_BITS; pos++) {
      const [x, y] = boardPoint(pos);
      tile('dim', x, y, 0.94, 0.94, -0.16, 0.02);
    }
    return anchor;
  }

  const scenes = [drawBitboard, drawSmooth, drawFractran, drawKlein, drawCode];

  function fitBoard() {
    const W = stage.clientWidth, H = stage.clientHeight;
    // Widen the spacing between register columns in short, wide frames.
    // The bit coordinates and row-major order stay the same.
    const pitch = view[1], yaw = view[0];
    const top = TRV.thumbMode ? 12 : title.parentElement.offsetTop + title.parentElement.offsetHeight + 8;
    const bottom = TRV.thumbMode ? 12 : H - legend.offsetTop + 9;
    const usable = Math.max(40, H - top - bottom);
    stretch = kit.clamp(W / usable * 0.85, 1, 3.1);
    const xSpan = 8.2 * (stretch * Math.cos(yaw) - Math.sin(yaw));
    const ySpan = 8.2 * (Math.cos(yaw) - stretch * Math.sin(yaw)) * Math.sin(pitch) + 2.2 * Math.cos(pitch);
    const unit = Math.min(Math.max(24, W - 34) / xSpan, usable / ySpan);
    options.cx = 0.5;
    options.cy = (top + usable / 2 + unit * 0.47 * Math.cos(pitch)) / H;
    options.radius = unit / Math.min(W, H);
  }

  function draw() {
    syncReadout();
    fitBoard();
    const groups = new Map();
    const tile = (color, x, y, width, depth, low, high) => {
      if (!groups.has(color)) groups.set(color, { vertices: [], faces: [] });
      addBox(groups.get(color), x * stretch, y, width * stretch, depth, low, high);
    };
    sc.begin();
    tile('dim', 0, 0, 8.06, 8.06, -0.60, -0.38);
    const anchor = scenes[ids.indexOf(presetId)](tile);
    for (const [name, mesh] of groups) {
      sc.poly(name, mesh, { color: TRV.palette[name], edges: false });
    }
    sc.end();
    const [x, y] = sc.p(worldPoint(anchor));
    handle.hidden = TRV.still || (!drag && (x < 16 || x > sc.W - 16 || y < 38 || y > legend.offsetTop - 12));
    if (!handle.hidden) {
      handle.style.left = x + 'px';
      handle.style.top = y + 'px';
    }
  }

  function renderReadout(step) {
    const legendBit = ['凸起 = 1', 'Raised = 1'];
    switch (presetId) {
      case 'carry-free-bitboard': {
        const from = step === 1 ? 42 : step === 2 ? 43 : step === 3 ? 42 : step === 4 ? transposeIndex(42) : 42;
        const movement = step === 0 ? 'idx = 8m + ℓ' : from + ' → ' + BIT_FOCUS[step];
        return {
          lead: movement, detail: hex(BIT_FRAMES[step]),
          label: L('当前寄存器字', 'Current register word'),
          caption: movement + ' · ' + hex(BIT_FRAMES[step]) + '\n' +
            L('对角脊', 'Diagonal') + ' ' + hex(BIT_DIAGONALS[step]),
          strip: [hex(EVEN_X), hex(DIAGONAL)],
          legend: [['vi', '对角脊', 'Diagonal'], ['cy', ...legendBit], ['mg', '重排位', 'Permuted bit']]
        };
      }
      case 'smooth-gaps': {
        const [a, b] = GAPS[step === 3 ? 1 : 0];
        const grouping = step === 3 ? b + ' / ' + a : step === 2 ? b + ' − ' + a + ' = ' + (b - a)
          : step === 1 ? '2ᵃ3ᵇ ≤ 16' : '[' + HOLES.join(', ') + ']';
        return {
          lead: grouping, label: L('当前算例', 'Current example'),
          detail: step >= 2 ? PAIR_SYMBOLS[step - 2] + ' · Δ = ' + (b - a) : L('格内光滑数', 'Smooth values in range') + ' = ' + SMOOTH.length,
          caption: step === 3 ? grouping + ' · Δ = ' + (b - a)
            : step < 2 ? grouping + ' · ' + L('光滑数', 'Smooth') + ' = ' + SMOOTH.length : grouping,
          strip: step >= 2 ? [a, b, 'Δ ' + (b - a)] : SMOOTH.map(({ value }) => value),
          legend: step >= 2 ? [['cy', '2 的幂', 'Power of 2'], ['mg', '3 的幂', 'Power of 3']]
            : [['cy', '光滑数', 'Smooth'], ['mg', '互素空洞', 'Coprime holes']]
        };
      }
      case 'conway-fractran': {
        const { value, applied, next, exponents } = TRACE[step];
        const stepLabel = L('步 ', 'Step ') + step + '/' + (TRACE.length - 1);
        const rule = applied === null ? L('输入', 'Input') : '× ' + PROGRAM[applied].join('/');
        const continuation = next === null ? L('停机', 'Halt') : L('下条规则 ', 'Next rule ') + PROGRAM[next].join('/');
        return {
          lead: String(value), label: stepLabel,
          detail: rule + ' · ' + continuation,
          caption: value + ' · ' + stepLabel + ' · ' + (next === null ? continuation : rule),
          strip: exponents.map((exponent, i) => PRIMES[i] + '^' + exponent),
          legend: [['cy', '当前指数', 'Current powers'], ['vi', '素数轴', 'Prime axes'], ['mg', '本步移除', 'Removed this step']]
        };
      }
      case 'klein64-zeckendorf': {
        const binary = step.toString(2).padStart(6, '0');
        const valid = noAdjacentOnes(BigInt(step));
        const sum = valid ? zeckSum(BigInt(step), 6) : null;
        const lead = valid ? step + ' ↦ ' + sum : step + ' · ' + L('含相邻的 1', 'Adjacent ones');
        return {
          lead, label: L('六位字', 'Six-bit word'),
          detail: step === PAULI ? binary + '₂ · ' + PAULI_WEIGHTS.join(' + ') + ' = ' + sum : binary + '₂',
          caption: lead + (step === PAULI ? ' · ' + PAULI_WEIGHTS.join(' + ') + ' = ' + sum : ''),
          strip: Array.from(binary).reverse().map((b, i) => b + ' × ' + POWERS[i]),
          legend: [['cy', '21 个合法字', '21 valid words'], ['dm', '含相邻的 1', 'Adjacent ones']]
        };
      }
      case 'prime-zeck64': {
        const code = CODES[step];
        const length = code.length + L(' 位', ' bits');
        const name = step === 0 ? '2730' : step === 1 ? L('76 位十进制数', '76-digit integer') : '× 91/30';
        return {
          lead: length, label: name,
          detail: '[' + code.exponents.join(', ') + ']',
          caption: name + ' · ' + length +
            (step === 0 ? ' (' + (code.length - code.terminators) + '+' + code.terminators + ')' : '') +
            ' · [' + code.exponents.join(', ') + ']',
          strip: code.fields.map((field, i) => PRIMES[i] + ' · ' + field),
          legend: [['cy', '指数负载', 'Exponent payload'], ['vi', '相邻字段', 'Alternate field'], ['mg', '追加位', 'Terminator'], ['dm', '空位', 'Free']]
        };
      }
    }
  }

  function syncReadout() {
    const step = currentStep();
    const key = [presetId, step, lens, TRV.lang()].join('/');
    if (key === cachedReadout) return;
    cachedReadout = key;
    const preset = PRESETS[presetId];
    const data = renderReadout(step);
    title.textContent = L(...preset.title);
    $('stageDetail').textContent = lens === 'model' ? L(...preset.model) : data.caption;
    $('readout').textContent = data.lead;
    $('readoutLabel').textContent = data.label;
    $('readoutDetail').textContent = data.detail;
    $('stripTitle').textContent = L('精确读数', 'Exact readout');
    $('stripData').replaceChildren(...data.strip.map((value) => {
      const item = document.createElement('code');
      item.textContent = value;
      return item;
    }));
    legend.replaceChildren(...data.legend.map(([color, zh, en]) => {
      const item = document.createElement('span');
      const swatch = document.createElement('i');
      swatch.className = 'sw box ' + color;
      item.append(swatch, L(zh, en));
      return item;
    }));
    range.setAttribute('aria-valuetext', data.caption);
    jumps.set(step, true);
  }

  handle.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    handle.focus({ preventScroll: true });
    handle.setPointerCapture(event.pointerId);
    drag = { x: event.clientX, y: event.clientY, step: currentStep(), pointer: event.pointerId };
  });
  handle.addEventListener('pointermove', (event) => {
    if (!drag || drag.pointer !== event.pointerId) return;
    const travel = Math.max(100, sc.W * 0.62);
    const delta = (event.clientX - drag.x) + (drag.y - event.clientY);
    seek(drag.step + delta * clock.max / travel);
  });
  handle.addEventListener('lostpointercapture', () => {
    drag = null;
    sc.refresh();
  });
  handle.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key === ' ') {
      event.preventDefault();
      clock.toggle();
      return;
    }
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(key)) return;
    event.preventDefault();
    const step = currentStep();
    seek(key === 'Home' ? 0 : key === 'End' ? clock.max : step + (key === 'ArrowUp' || key === 'ArrowRight' ? 1 : -1));
  });

  $('rew').addEventListener('click', () => seek(0));
  kit.keys({
    ' ': () => clock.toggle(),
    ArrowRight: () => seek(currentStep() + 1),
    ArrowLeft: () => seek(currentStep() - 1),
    Home: () => seek(0),
    End: () => seek(clock.max),
    l: () => lenses.set(lens === 'num' ? 'model' : 'num')
  });
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  if (TRV.still) stage.classList.add('still');

  window.__VIZ_API__ = Object.freeze({
    presets: Object.freeze(ids),
    leanGids: Object.freeze(Array.from(document.querySelectorAll('[data-lean-gid]'), (a) => a.dataset.leanGid)),
    audit: mathAudit,
    get state() {
      return { preset: presetId, lens, step: currentStep(), max: clock.max, playing: clock.playing };
    },
    setPreset(id) { if (Object.hasOwn(PRESETS, id)) cards.pick(id); },
    setStep: seek,
    setLens(value) { if (value === 'num' || value === 'model') lenses.set(value); }
  });
  window.TRV_THUMB = () => {
    cards.pick(ids[0]);
    paint.now();
  };
  cards.pick(cards.initial(ids[0]));
}

if (typeof window !== 'undefined') start(window.TRV);
