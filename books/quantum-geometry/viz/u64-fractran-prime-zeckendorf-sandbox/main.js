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
// Use the same fifteen trailing ones for the two value operations.
const SAMPLE = 0x7fffn;
const BIT_FRAMES = [
  BIT_WORD, flipMicroX64(BIT_WORD), flipMicroX64(flipMicroX64(BIT_WORD)),
  swapMM64(BIT_WORD), swapMM64(swapMM64(BIT_WORD)), SAMPLE + 1n, SAMPLE ^ EVEN_X
];
const BIT_FOCUS = [42, 42 ^ 1, 42, transposeIndex(42), 42, 15, 0];
const BIT_DIAGONALS = [DIAGONAL, flipMicroX64(DIAGONAL), DIAGONAL, DIAGONAL, DIAGONAL];
const BIT_NOTES = [
  ['输入字的八个对角位以外，第 42 位也为 1。', 'Bit 42 is set along with the eight diagonal bits.'],
  ['微观 X 交换每对相邻地址，第 42 位移到第 43 位。', 'Swapping each adjacent pair moves bit 42 to 43.'],
  ['再交换一次，重排位从 43 回到 42。', 'Swapping again returns bit 43 to 42.'],
  ['对角脊在转置下不动，第 42 位移到第 21 位。', 'The transpose fixes the diagonal and moves bit 42 to bit 21.'],
  ['再次转置，对角脊不动，第 21 位回到第 42 位。', 'Transposing again keeps the diagonal fixed and returns bit 21 to 42.'],
  ['加一清零低 15 位，进位跨过组界，点亮第 15 位。', 'ADD clears the low 15 bits. The carry crosses a cluster boundary and sets bit 15.'],
  ['XOR 同时翻转 32 个偶数位，奇数位不变。', 'XOR toggles all 32 even bits together and leaves odd bits unchanged.']
];
const PAIR_SYMBOLS = ['2³ · 3²', '2¹⁹ · 3¹²'];
const PRESETS = {
  'carry-free-bitboard': {
    title: ['免进位位棋盘', 'Carry-free bitboard'],
    note: BIT_NOTES[3],
    model: ['两组三轴坐标交换，寄存器的容量保持 64 位。', 'Swapping the two triples of axes leaves the register at 64 bits.'],
    max: BIT_FRAMES.length - 1, still: 3, rate: 0.52,
    choices: [['原字', 'Input'], ['微观 X', 'Micro-X'], ['再翻转', 'Flip again'], ['转置', 'Transpose'], ['再转置', 'Transpose again'], ['加一', 'ADD +1'], ['异或偶位', 'XOR even bits']]
  },
  'smooth-gaps': {
    title: ['光滑格与空洞', 'Smooth lattice and gaps'],
    note: ['青色是 2ᵃ3ᵇ，品红空圈标出与 6 互素的空洞。', 'Cyan marks 2ᵃ3ᵇ. Magenta rings mark the holes coprime to 6.'],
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
    note: ['点击下方的六位字。只要相邻两位都是 1，就会碰撞。', 'Tap a digit below the grid. Neighboring ones collide.'],
    model: ['剔除相邻的 1，再用斐波那契权重标记余下的字。', 'Exclude neighboring ones, then label each surviving word by Fibonacci weights.'],
    max: WORD_BITS - 1, still: PAULI, rate: 12,
    choices: [['字 0', 'Word 0'], ['字 3', 'Word 3'], ['字 42', 'Word 42'], ['字 63', 'Word 63']]
  },
  'prime-zeck64': {
    title: ['PrimeZeck64 编码', 'PrimeZeck64 coding'],
    note: ['每行从低位读到首个 11 即换轴。虚线 00 仅示意隔板，不占位。', 'Read low bits first. The first 11 closes each field. Dashed 00 spacers cost no bits.'],
    model: ['每根素数轴占一个可变宽字段，末尾的空轴从字中省去。', 'Each prime axis takes a variable-width field. Trailing zero axes use no space.'],
    max: CODES.length - 1, still: 2, rate: 1,
    choices: [['2730', '2730'], ['76 位十进制数', '76-digit integer'], ['乘以 91/30', 'Apply 91/30']]
  }
};

// Coordinates of the eight macro centers and of a micro vertex use the same axis order.
const vertex = (i) => [0, 1, 2].map(axis => ((i >> axis) & 1) - 0.5);
const crystal = words.map(i => vertex(i >> 3).map((v, axis) => 3.5 * v + vertex(i)[axis]));
const matrix = words.map(i => [(i & 7) - 3.5, 3.5 - (i >> 3), 0]);
const mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);
const flat = step => step === 3 || step === 4;
const view = step => flat(step) ? [-0.08, 1.19] : [-0.58, 0.90];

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
  const P = TRV.palette;
  const operation = $('operation');
  const targets = new Map();
  const hitAreas = [];
  let summary = '', progress = 1, move, source;
  const options = { canvas: $('cv'), wheel: false, onPick: () => presetId !== ids[0], onChange: () => paint() };
  const sc = kit.solid(stage, options);
  const paint = kit.painter(draw, [stage, title.parentElement, legend]);

  let lastStep = 0;
  const clock = kit.clock({
    play: $('play'), label: $('tau'), step: 1, keys: false,
    format: (value, max) => Math.floor(value) + ' <small>/ ' + max + '</small>',
    onChange: (value) => {
      // The native integer slider would round the clock's fractional time up.
      const step = Math.floor(value);
      range.value = String(step);
      if (step !== lastStep) {
        move?.cancel();
        source = lastStep;
        progress = 0;
        if (presetId === ids[0] && flat(step) !== flat(source)) sc.view(view(step), 500);
        const duration = presetId === ids[0] ? (step === 5 ? 1500 : 700) : 170;
        move = kit.tween(TRV.still ? 0 : duration, (t) => { progress = t; sc.refresh(); });
      }
      lastStep = step;
      sc.refresh();
    }
  });
  range.addEventListener('input', () => seek(range.valueAsNumber));

  const notes = Object.fromEntries(ids.map((id) => [id, PRESETS[id].note]));
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes,
    noteEl: $('presetNote'), tour: $('tour'), onPick: showPreset
  });
  const lenses = kit.chips($('lensToggle'), 'lens', (value) => {
    lens = value;
    $('lensPill').textContent = value.toUpperCase();
    sc.refresh();
  });
  const jumps = kit.chips(choices, 'jump', (value) => {
    if (value === 'previous' || value === 'next') {
      seek(currentStep() + (value === 'previous' ? -1 : 1));
      // These commands are momentary, even when the clock stays at an endpoint.
      jumps.set(currentStep(), true);
    } else seek(Number(value));
  });

  function showPreset(id) {
    presetId = id;
    cachedReadout = ''; // Rebuilding the choices also replaces their pressed states.
    const preset = PRESETS[id];
    clock.pause();
    clock.setMax(preset.max, true);
    range.max = String(preset.max);
    clock.rate = preset.rate;
    lastStep = preset.still;
    move?.cancel();
    progress = 1;
    clock.set(preset.still);
    source = preset.still;
    sc.view(view(preset.still), 0);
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

  operation.addEventListener('change', () => seek(Number(operation.value)));

  function seek(value) {
    if (!Number.isFinite(value)) return;
    clock.pause();
    clock.set(Math.round(value));
  }

  function currentStep() {
    return Math.floor(clock.t);
  }

  function drawBitboard(step, width, height, top) {
    const face = flat(step);
    const microX = step === 1 || step === 2;
    const fold = Number(flat(source)) + (Number(face) - Number(flat(source))) * progress;
    const points = crystal.map((v, i) => mix(v, matrix[i], fold));
    // Fit the projected vertices at the current angle, with room for the moving bit.
    const { yaw, pitch } = sc.cam;
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const span = fn => 2 * Math.max(...points.map(p => Math.abs(fn(...p)))) + 1.15;
    const unit = Math.min((width - 16) / span((x, y) => x*c - y*s),
      height / span((x, y, z) => (x*s + y*c)*Math.sin(pitch) + z*Math.cos(pitch)));
    options.cy = (top + height / 2) / stage.clientHeight;
    options.radius = unit / Math.min(width, stage.clientHeight);
    sc.begin();
    const focus = BIT_FOCUS[step];
    const changed = SAMPLE ^ BIT_FRAMES[step];
    const front = Math.floor(progress * 15);
    let ringRadius;
    const groups = new Map();
    for (const i of words) {
      const [x, y, z] = points[i];
      const toggled = step >= 5 && hasBit(changed, i) && (step === 6 || i <= front);
      const on = hasBit(step >= 5 && !toggled ? SAMPLE : BIT_FRAMES[step], i);
      const role = step >= 5 ? (toggled ? (on ? 'cyan' : 'magenta') : on ? 'violet' : 'faint')
        : i === focus ? 'magenta' : hasBit(BIT_DIAGONALS[step], i) ? 'violet' : 'faint';
      const r = (role === 'faint' ? 0.154 : 0.228) + fold * 0.232;
      const h = r * (1 - fold * 0.7);
      // The ring's inner radius is 72% of its CSS-pixel radius.
      if (step === 5 && i === front) ringRadius = Math.max(6, sc.unit * Math.hypot(r, h) / 0.72);
      if (!groups.has(role)) {
        groups.set(role, { vertices: [], faces: [] });
        targets.set(role, []);
      }
      targets.get(role).push({
        text: i + ' = 8 × ' + (i >> 3) + ' + ' + (i & 7) + (step >= 5 ?
          '   ·   ' + Number(hasBit(SAMPLE, i)) + ' → ' + Number(hasBit(BIT_FRAMES[step], i))
          : '   ↔   ' + (microX ? i ^ 1 : transposeIndex(i))),
        step: step >= 5 ? undefined : i === 21 ? 3 : i === 42 ? 4 : i === 43 ? 1 : undefined
      });
      // An eight-sided socket at each address, separated even in the unfolded view.
      const { vertices, faces } = groups.get(role);
      const start = vertices.length;
      for (const dz of [-h, h]) for (let j = 0; j < 8; j++) {
        const a = Math.PI * (j + 0.5) / 4;
        vertices.push([x + r*Math.cos(a), y + r*Math.sin(a), z + dz]);
      }
      const rim = words.slice(0, 8).map(j => j + start);
      faces.push(rim.slice().reverse(), rim.map(j => j + 8));
      rim.forEach((v, j) => {
        const w = rim[(j + 1) % 8];
        faces.push([v, w, w + 8, v + 8]);
      });
      if (face && i % 9 === 0 && !TRV.thumbMode && sc.unit * Math.sin(pitch) > 28) {
        sc.tag('spine' + i, [x, y, z + h + 0.02], String(i), 'digit');
      }
    }
    for (const [role, mesh] of groups) sc.poly(role, mesh, { color: P[role], edges: P.panelEdge });

    if (face) {
      for (let k = 0; k < 8; k++) {
        sc.line([points[8*k], points[8*k + 7]], { color: P.dim, alpha: 0.33 });
        sc.line([points[k], points[k + 56]], { color: P.dim, alpha: 0.33 });
      }
      sc.line([points[0], points[63]], { color: P.violet, width: 4, glow: 1 });
      const start = points[transposeIndex(focus)];
      const end = points[focus];
      const path = words.map(i => {
        const t = i / 63, p = mix(start, end, t);
        p[2] += 0.22 + 0.53 * Math.sin(t * Math.PI);
        return p;
      });
      sc.line(path, { color: P.magenta, width: 3, dash: [6, 4] });
      sc.arrow(path[48], path[58], { color: P.magenta, width: 3 });
      if (progress < 1) sc.bead(path[Math.round(63 * progress)], { color: P.amber, r: kit.clamp(sc.unit * 0.14, 4, 8) });
      if (!TRV.thumbMode) sc.tag('mirror', path[0], String(transposeIndex(focus)), 'num tile-label backed');
    } else {
      for (const i of words) for (const axis of [1, 2, 4]) {
        if (i & axis) continue;
        const parallel = axis === 1 && microX;
        sc.line([points[i], points[i | axis]], {
          color: parallel ? P.cyan : P.dim, width: parallel ? 2.6 : 1.4, alpha: parallel ? 1 : 0.58
        });
        if (parallel && progress < 1) {
          const t = step === 1 ? progress : 1 - progress;
          sc.bead(mix(points[i], points[i | axis], t), { r: kit.clamp(sc.unit * 0.072, 2.5, 5), color: P.cyan });
        }
      }
      if (step === 5) {
        if (front > 0) sc.line(points.slice(0, front + 1), { color: P.magenta, width: 3.5 });
        sc.ring(points[front], { normal: sc.facing(), r: ringRadius, color: P.amber });
      } else if (step === 6) {
        for (let i = 0; i < 64; i += 8) {
          sc.fan([0, 2, 6, 4].map(k => points[i+k]), { fill: P.cyan, alpha: 0.18 });
        }
      }
    }
    const anchor = sc.p(points[focus]);
    if (step >= 5) {
      // Keep the entire changed plane visible. Place the control just outside
      // the projected silhouette at this height, on the selected bit's side.
      const side = anchor[0] < width / 2 ? -1 : 1;
      const margin = sc.unit * 0.34 + 20;
      const edge = Math.max(...points.map(p => sc.p(p))
        .filter(([, y]) => Math.abs(y - anchor[1]) <= margin)
        .map(([x]) => side * x));
      anchor[0] = kit.clamp(side * (edge + margin), 20, width - 20);
    }
    if (TRV.still && !TRV.thumbMode) sc.tag('pick', anchor, String(focus), 'num tile-label backed', { screen: true });
    sc.end();
    handle.textContent = focus;
    return anchor;
  }

  function drawPlot(step, width, height, top) {
    const g = kit.plot($('cv'), { x: [0, width], y: [height, 0], pad: [0, 0, top, stage.clientHeight - top - height] });
    const label = (x, y, text, color = P.ink, size = 15) => g.text(x, y, String(text), color, { size, align: 'center', base: 'middle' });
    const hit = (x, y, w, h, text, step) => hitAreas.push({ x, y: y + top, w, h, text, step });
    const small = height < 290 || width < 430;
    const size = small ? 12 : 16;
    const left = width * 0.05;
    const span = width - left * 2 - (small && ['smooth-gaps', 'conway-fractran'].includes(presetId) ? 22 : 0);
    const anchor = (x, y) => [x, y + top];

    if (presetId === 'smooth-gaps') {
      if (step >= 2) {
        const [a, b] = GAPS[step - 2];
        const start = left + 10, end = width - start;
        const low = end - (end - start) * (b - a) / b;
        const bar = (y, x, value, color) => {
          g.line([[start, y], [x, y]], color, { width: small ? 7 : 12 });
          label(start + 38, y - 21, value, color, size);
        };
        bar(0.20 * height, low, a, P.cyan);
        bar(0.42 * height, end, b, P.magenta);
        // Magnify only the exact nonzero interval between the two endpoints.
        const y = 0.77 * height;
        g.poly([[low, height*0.48], [end, height*0.48], [width*0.84, y], [width*0.16, y]], P.violet,
          { alpha: 0.11, stroke: P.violet });
        g.line([[width*0.16, y], [width*0.84, y]], P.violet, { width: 3 });
        label(width/2, y+21, 'Δ = ' + (b-a), P.ink, size);
        return anchor(width * 0.16, y);
      }
      const lattice = step === 1;
      const pos = i => [left + (i % (lattice ? 5 : 4) + 0.5) * span / (lattice ? 5 : 4),
        height * (lattice ? 0.8 - 0.3 * Math.floor(i/5) : 0.14 + 0.24 * Math.floor(i/4))];
      const r = Math.min(span / 12, height * 0.092);
      if (lattice) {
        for (const {a, b} of SMOOTH) {
          const i = a + 5*b;
          if (a) g.line([pos(i-1), pos(i)], P.cyan, { alpha: 0.46, width: 2 });
          if (b) g.line([pos(i-5), pos(i)], P.cyan, { alpha: 0.46, width: 2 });
        }
        label(width/2, height*0.95, '× 2 →', P.cyan, size);
        label(left+4, height*0.35, '↑ ×3', P.cyan, size);
      }
      for (let i = 0; i < (lattice ? 15 : 16); i++) {
        const n = i + 1;
        const point = SMOOTH.find(p => lattice ? p.a + 5*p.b === i : p.value === n);
        if (!point && lattice) continue;
        const [x, y] = pos(i);
        const hole = !lattice && HOLES.includes(n);
        const color = point ? P.cyan : hole ? P.magenta : P.faint;
        g.dot(x, y, color, r, { ring: !point, width: hole ? 3 : 1.5 });
        if (hole) g.dot(x, y, color, r * 1.16, { ring: true, alpha: 0.38 });
        label(x, y, point ? point.value : n, point ? P.void : hole ? color : P.dim, size);
        hit(x, y, r*2, r*2, point ? point.value + ' = 2^' + point.a + ' × 3^' + point.b :
          'gcd(' + n + ', 6) = ' + (hole ? 1 : n % 2 ? 3 : 2), point ? 1-step : undefined);
      }
      return anchor(width - 22, height * 0.13);
    }

    if (presetId === 'conway-fractran') {
      const previous = TRACE[Math.max(0, step - 1)].exponents;
      const dx = span / 6, dy = height / 8.7;
      const r = Math.min(dx * 0.27, dy * 0.36);
      PRIMES.forEach((prime, axis) => {
        const x = left + dx * (axis + 0.5);
        const count = Number(TRACE[step].exponents[axis]);
        const old = Number(previous[axis]);
        label(x, 0.55 * dy, count, P.ink, size);
        label(x, 8.15 * dy, prime, P.violet, size);
        g.rect(x-dx*0.41, dy, x+dx*0.41, dy*7.55, P.violet, { alpha: 0.05, stroke: P.lineHot });
        for (let k = 1; k <= 6; k++) {
          const y = dy * (7.8 - k);
          const removed = k > count && k <= old;
          const color = removed ? P.magenta : k <= count ? P.cyan : P.faint;
          g.dot(x, y, color, r, { ring: k > count, width: removed ? 2 : 1, alpha: k <= Math.max(old, count) ? 1 : 0.45 });
          if (removed) g.line([[x-r, y+r], [x+r, y-r]], color, { width: 2 });
          if (k <= count && k > old) g.dot(x, y, P.cyan, r * (1.6 - progress*0.35), { ring: true });
        }
        hit(x, 4.25 * dy, dx, 6.5 * dy, prime + '^' + old + ' → ' + prime + '^' + count);
      });
      return anchor(width - 19, dy * 0.55);
    }

    if (presetId === 'klein64-zeckendorf') {
      const dx = span / 8, dy = height * 0.73 / 8;
      const r = Math.min(dx, dy) * 0.37;
      for (const i of words) {
        const x = left + (i%8 + 0.5)*dx, y = ((i>>3)+0.5)*dy;
        const valid = noAdjacentOnes(BigInt(i));
        const value = zeckSum(BigInt(i), 6);
        g.dot(x, y, valid ? P.cyan : P.faint, r, { ring: !valid, alpha: valid ? 1 : 0.56 });
        if (valid && r > 9) label(x, y, value, P.void, Math.min(size, r));
        if (i === step) g.dot(x, y, P.amber, r*1.27, { ring: true, width: 2 });
        hit(x, y, dx, dy, i + ' · ' + i.toString(2).padStart(6, '0') + '₂' + (valid ? ' ↦ ' + value : L(' · 含 11', ' · contains 11')), i);
      }
      const y = height*0.84, w = span / 7;
      const bits = step.toString(2).padStart(6, '0');
      for (let i = 0; i < 6; i++) {
        const x = left + (i + 0.5)*w;
        const set = bits[i] === '1', collision = set && (bits[i-1] === '1' || bits[i+1] === '1');
        const color = collision ? P.magenta : set ? P.cyan : P.faint;
        if (set && bits[i-1] === '1') g.line([[x-w*0.6, y], [x-w*0.4, y]], P.magenta, { width: 4 });
        const h = Math.min(height*0.064, w*0.39);
        g.rect(x-w*0.4, y-h, x+w*0.4, y+h, color, { stroke: color, alpha: set ? 1 : 0.07 });
        label(x, y, bits[i], set ? P.void : P.ink, size);
        label(x, height*0.96, POWERS[5-i], set ? color : P.dim, size);
        hit(x, y, w, h*2, bits[i] + ' × ' + POWERS[5-i], step ^ (1 << (5-i)));
      }
      return anchor(left + 6.5*w, y);
    }

    const code = CODES[step];
    const dy = height / code.fields.length;
    const dx = Math.min(span / (Math.max(...code.fields.map(field => field.length)) + 5), dy*0.68);
    const x0 = left + 2.85*dx;
    let offset = 0;
    code.fields.forEach((field, axis) => {
      const y = (axis+0.5)*dy;
      const h = Math.min(dx*0.54, dy*0.31);
      const end = x0 + field.length*dx;
      label(left+dx*1.25, y, PRIMES[axis] + '^{' + code.exponents[axis] + '}', P.ink, size+2);
      g.rect(x0-0.11*dx, y-h-2, end+0.11*dx, y+h+2, P.cyan, { stroke: P.lineHot, alpha: 0.05 });
      for (let i = 0; i < field.length; i++, offset++) {
        const x = x0 + (i + 0.5)*dx;
        const set = field[i] === '1';
        const color = i === field.length-1 ? P.magenta : set ? P.cyan : P.faint;
        g.rect(x-dx*0.43, y-h, x+dx*0.43, y+h, color, { alpha: set ? 1 : 0.13 });
        label(x, y, field[i], set ? P.void : P.dim, size);
        hit(x, y, dx, h*2, 'p = ' + PRIMES[axis] + ' · ' + field + ' · b' + offset + ' = ' + field[i]);
      }
      // The bracket covers the payload's last one and the appended one. Dashed
      // spacers are outside this boundary, never part of the physical stream.
      g.line([[end-1.92*dx, y+h+2], [end-1.92*dx, y+h+6], [end-0.08*dx, y+h+6], [end-0.08*dx, y+h+2]], P.magenta);
      if (axis < code.fields.length - 1) {
        g.rect(end+dx*0.45, y-h, end+dx*1.95, y+h, P.violet, { stroke: P.violet, fill: false, dash: [3, 4] });
        label(end+dx*1.2, y, '00', P.violet, size-1);
      }
    });
    return anchor(width - 21, height - dy/2);
  }

  function drawStrip(step) {
    const cv = $('timeline');
    if (!cv.clientWidth) return;
    const g = kit.plot(cv, { x: [0, 64], y: [0, 2], pad: [0, 0, 1, 1] });
    if (presetId === 'conway-fractran') {
      PRIMES.forEach((_, axis) => TRACE.forEach(({ exponents }, k) => {
        if (exponents[axis]) g.rect(k*64/26, axis/3, (k+0.93)*64/26, (axis+0.82)/3, P.cyan, { alpha: 0.35 + Number(exponents[axis])/10 });
      }));
      g.vline((step+0.5)*64/26, P.amber, { width: 3 });
      return;
    }
    if (presetId === 'carry-free-bitboard') {
      const input = step >= 5 ? SAMPLE : BIT_FRAMES[Math.max(0, step-1)];
      for (const i of words) {
        const a = hasBit(input, i), b = hasBit(BIT_FRAMES[step], i);
        g.rect(i, 1.07, i+0.84, 1.9, a ? P.violet : P.faint, { alpha: a ? 1 : 0.28 });
        g.rect(i, 0.10, i+0.84, 0.93, b ? P.cyan : a ? P.magenta : P.faint, { alpha: a || b ? 1 : 0.28 });
      }
      return;
    }
    if (presetId === 'prime-zeck64') {
      let pos = 0;
      for (const field of CODES[step].fields) {
        for (let i = 0; i < field.length; i++, pos++) {
          g.rect(pos, 0.2, pos+0.85, 1.8, i === field.length-1 ? P.magenta : P.cyan, { alpha: field[i] === '1' ? 1 : 0.24 });
        }
      }
      for (; pos < 64; pos++) g.rect(pos, 0.2, pos+0.85, 1.8, P.faint);
      return;
    }
    if (presetId === 'smooth-gaps') {
      for (let i = 0; i < 16; i++) {
        const color = HOLES.includes(i+1) ? P.magenta : SMOOTH.some(p => p.value === i+1) ? P.cyan : P.faint;
        g.rect(4*i, 0.32, 4*i+3.7, 1.68, color, { alpha: 0.75 });
        const textColor = HOLES.includes(i+1) || SMOOTH.some(p => p.value === i+1) ? P.void : P.ink;
        g.text(4*i+1.85, 1, String(i+1), textColor, { align: 'center', base: 'middle', size: 11 });
      }
      return;
    }
    for (const i of words) {
      const valid = noAdjacentOnes(BigInt(i));
      g.rect(i, 0.2, i+0.85, valid ? 1.8 : 0.6, i === step ? P.amber : valid ? P.cyan : P.faint, { alpha: 1 });
    }
  }

  function draw() {
    syncReadout();
    const top = TRV.thumbMode ? 10 : title.parentElement.offsetTop + title.parentElement.offsetHeight + 8;
    const height = Math.max(36, (TRV.thumbMode ? stage.clientHeight : legend.offsetTop) - top - 8);
    const solid = presetId === ids[0];
    sc.active(solid);
    targets.clear();
    hitAreas.length = 0;
    handle.textContent = '↔';
    const step = currentStep();
    const [x, y] = (solid ? drawBitboard : drawPlot)(step, stage.clientWidth, height, top);
    handle.hidden = TRV.still || (!drag && (x < 16 || x > stage.clientWidth - 16 || y < top || y > legend.offsetTop - 12));
    if (!handle.hidden) {
      handle.style.left = x + 'px';
      handle.style.top = y + 'px';
    }
    drawStrip(step);
  }

  function renderReadout(step) {
    switch (presetId) {
      case 'carry-free-bitboard': {
        if (step >= 5) {
          const add = step === 5;
          const count = words.filter(i => hasBit(SAMPLE ^ BIT_FRAMES[step], i)).length;
          return {
            lead: count + L(' 位变化', ' bits changed'), label: add ? 'ADD +1' : 'XOR',
            detail: hex(BIT_FRAMES[step]),
            model: add ? L('加一时，低 15 位清零，进位到第 15 位。', 'ADD clears bits 0-14 and sets bit 15.')
              : L('XOR 同时翻转 32 个偶数位。', 'XOR flips all 32 even bits.'),
            caption: '0x7fff ' + (add ? '+ 1' : 'XOR ' + hex(EVEN_X)) + '\n= ' + hex(BIT_FRAMES[step]),
            strip: [hex(SAMPLE), '→', hex(BIT_FRAMES[step])],
            legend: [['mg', '清零', '1 → 0'], ['cy', '置位', '0 → 1'], ['vi', '保留 1', 'Unchanged 1']]
          };
        }
        const from = BIT_FOCUS[Math.max(0,step - 1)];
        const movement = step === 0 ? 'idx = 8m + ℓ' : from + ' → ' + BIT_FOCUS[step];
        return {
          lead: movement, detail: hex(BIT_FRAMES[step]),
          label: L('当前寄存器字', 'Current register word'),
          caption: movement + ' · ' + hex(BIT_FRAMES[step]) + '\n' +
            L('对角脊', 'Diagonal') + ' ' + hex(BIT_DIAGONALS[step]),
          strip: [hex(BIT_FRAMES[Math.max(0, step-1)]), '→', hex(BIT_FRAMES[step])],
          legend: [['vi', step === 1 ? '换位后的脊' : '对角脊', step === 1 ? 'Shifted spine' : 'Diagonal'], ['mg', '重排位', 'Permuted bit']]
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
          legend: [['cy', '21 个合法字', '21 valid words'], ['mg', '相邻的 1', 'Adjacent ones']]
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
          legend: [['cy', '指数负载', 'Exponent payload'], ['mg', '追加位', 'Terminator'], ['vi', '00 仅为示意', '00 guide only']]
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
    if (presetId === ids[0] || presetId === ids[1]) {
      notes[presetId] = presetId === ids[0] ? BIT_NOTES[step] : [
        preset.note,
        ['向右乘 2，向上乘 3，得到九个光滑数。', 'Multiply by 2 to the right and by 3 upward to reach all nine smooth values.'],
        ['紫色区域放大 8 和 9 之间的一格。', 'The violet wedge magnifies the unit gap between 8 and 9.'],
        ['紫色区域放大两个幂之间的差 7153。', 'The violet wedge magnifies the gap of 7153 between the two powers.']
      ][step];
      cards.mark(presetId);
    }
    summary = {
      [ids[0]]: () => step === 5 ? L('进位从 0 跨到 15', 'Carry runs from bit 0 to bit 15')
        : step === 6 ? L('仅翻转每组中 X = 0 的值', 'Toggle X = 0 in every cluster')
        : BIT_FOCUS[step] + ' = 8 × ' + (BIT_FOCUS[step] >> 3) + ' + ' + (BIT_FOCUS[step] & 7),
      [ids[1]]: () => step === 1 ? L('向右乘 2，向上乘 3', 'Right ×2 · Up ×3') : step === 0 ? '2ᵃ × 3ᵇ ≤ 16' : PAIR_SYMBOLS[step - 2],
      [ids[2]]: () => data.detail,
      [ids[3]]: () => '(w & (w << 1)) = ' + (step & (step << 1)),
      [ids[4]]: () => 'LSB → MSB · ' + L('11 封口', '11 ends a field')
    }[presetId]();
    inspect(null);
    operation.hidden = presetId !== ids[0] && presetId !== ids[1];
    if (!operation.hidden) {
      operation.replaceChildren(...preset.choices.map((names, i) => new Option(L(...names), String(i))));
      operation.value = String(step);
    }
    title.textContent = presetId === ids[0] ? (flat(step) ? L('转置 · 8 × 8', 'Transpose · 8 × 8') : 'FORTRAN · 2³ × 2³') : L(...preset.title);
    const model = presetId === ids[0] && !flat(step)
      ? (data.model ? data.model + '\n' + data.caption : L('八组各有八位，最低位给出微观 X。', 'Eight clusters of eight bits. The low address bit gives micro-X.'))
      : L(...preset.model);
    $('stageDetail').textContent = lens === 'model' ? model : data.caption;
    $('readout').textContent = data.lead;
    $('readoutLabel').textContent = data.label;
    $('readoutDetail').textContent = data.detail;
    $('stripTitle').textContent = L(...[
      ['上方输入，下面哪些位变了？', 'Input above · Which bits changed below?'],
      ['1 至 16 中还缺哪些数？', 'Which values are missing from 1–16?'],
      ['每步还剩哪些素数？', 'Which primes remain at each step?'],
      ['64 个候选字中哪些合法？', 'Which of the 64 words are legal?'],
      ['低位在左，还剩多少位？', 'Low bit first · How much room is left?']
    ][ids.indexOf(presetId)]);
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

  // Resolve a face in its batched mesh. Leave drags and pinches to the orbit camera.
  let tap;
  function inspect(event) {
    let item;
    if (event && !TRV.still && !event.target.closest('button, select')) {
      if (sc.active()) {
        const hit = sc.hit(event);
        if (hit) item = targets.get(hit.id)?.[Math.floor(hit.face / 10)];
      } else {
        const box = $('cv').getBoundingClientRect();
        item = hitAreas.find(({ x, y, w, h }) => Math.abs(event.clientX - box.left - x) <= w/2 &&
          Math.abs(event.clientY - box.top - y) <= h/2);
      }
    }
    const value = item?.text ?? summary;
    if ($('probe').textContent !== value) $('probe').textContent = value;
    stage.classList.toggle('inspecting', Boolean(item));
    return item;
  }
  stage.addEventListener('pointerdown', (event) => {
    tap = event.isPrimary && event.button === 0 && !event.target.closest('button, select') ?
      [event.pointerId, event.clientX, event.clientY] : null;
    inspect(null);
  });
  stage.addEventListener('pointermove', (event) => {
    if (tap && Math.hypot(event.clientX - tap[1], event.clientY - tap[2]) > 5) tap = null;
    if (!event.buttons && event.pointerType !== 'touch') inspect(event);
  });
  stage.addEventListener('pointerleave', (event) => { if (event.pointerType !== 'touch') inspect(null); });
  stage.addEventListener('pointercancel', () => { tap = null; });
  stage.addEventListener('pointerup', (event) => {
    if (tap?.[0] !== event.pointerId) return;
    tap = null;
    const item = inspect(event);
    if (item?.step != null) seek(item.step);
  });

  handle.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    handle.focus({ preventScroll: true });
    handle.setPointerCapture(event.pointerId);
    drag = { x: event.clientX, y: event.clientY, step: currentStep(), pointer: event.pointerId };
  });
  handle.addEventListener('pointermove', (event) => {
    if (!drag || drag.pointer !== event.pointerId) return;
    const travel = Math.max(100, stage.clientWidth * 0.62);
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

  // Both languages live in each box. Copy the resolved links before the drawer can open.
  const drawerEl = $('drawer'), appEl = $('app'), infoBtn = $('infoBtn');
  function syncEvidence() {
    const boxes = [...$('evidence').querySelectorAll('.lean')].map((box) => {
      const copy = box.cloneNode(true);
      copy.removeAttribute('id');
      copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
      return copy;
    });
    $('drawerEvidence').replaceChildren(...boxes);
  }
  syncEvidence();
  new MutationObserver(() => {
    if (!drawerEl.hidden) syncEvidence();
  }).observe($('evidence'), { childList: true, subtree: true, characterData: true, attributes: true });
  infoBtn.addEventListener('click', syncEvidence);
  TRV.drawer({ drawer: drawerEl, open: infoBtn, close: $('drawerClose') });

  function syncDrawerModal() {
    const wasInert = appEl.inert;
    appEl.inert = !drawerEl.hidden;
    if (!drawerEl.hidden) {
      appEl.setAttribute('aria-hidden', 'true');
    } else {
      appEl.removeAttribute('aria-hidden');
      // TRV.drawer tries to restore focus while the opener is still inert.
      if (wasInert) infoBtn.focus();
    }
  }
  new MutationObserver(syncDrawerModal).observe(drawerEl, { attributes: true, attributeFilter: ['hidden'] });
  syncDrawerModal();
  document.addEventListener('keydown', (event) => {
    if (drawerEl.hidden || event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
    const targets = [...drawerEl.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')]
      .filter((el) => el.tabIndex >= 0 && !el.matches(':disabled') && el.getClientRects().length && getComputedStyle(el).visibility === 'visible');
    const first = targets[0], last = targets.at(-1);
    if (!targets.includes(document.activeElement) || document.activeElement === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }, true);

  if (TRV.still) stage.classList.add('still');

  window.__VIZ_API__ = Object.freeze({
    presets: Object.freeze(ids),
    leanGids: Object.freeze(Array.from($('evidence').querySelectorAll('[data-lean-gid]'), (a) => a.dataset.leanGid)),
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
