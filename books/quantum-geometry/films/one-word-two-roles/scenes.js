/* §38.58. Each pair of bits is a field element 0, 1, ω or ω².
   Digits are drawn most significant first. The right operand acts first. */
'use strict';

const pack = (a, b) => 64 * a + b;
const states = Array.from({ length: 64 }, (_, x) => x);
const digits = x => [x >> 4, x >> 2 & 3, x & 3];
const mul = (a, b) => a && b ? 1 + (a + b - 2) % 3 : 0;
function product(a, x) {
  const b = digits(x);
  return digits(a).reduce((v, u, i) => 4 * v + mul(u, b[i]), 0);
}
const act = (h, x) => product(h >> 6, x) ^ (h & 63);
const star = (h, k) => pack(product(h >> 6, k >> 6), act(h, k & 63));
const rotor = pack(42, 42), square = star(rotor, rotor), unit = star(rotor, square);
const orbit = [0, act(rotor, 0), act(square, 0)];
const fixed = states.find(x => act(rotor, x) === x);
const layers = [3, 2, 1, 0].map(r => ({
  rank: r, size: 4 ** r,
  count: 64 * states.filter(a => digits(a).filter(Boolean).length === r).length
}));

function label(str, x, y, size, c = C.white, a = 1, fam = F.mono, ls = 0) {
  txt(String(str), x, y, { size, c, a, fam, ls, align: 'center', base: 'middle', w: 700 });
}
function heading(str, y = 208, a = 1) {
  label(str, 960, y, 42, C.white, a, F.orb, 3);
}
function disc(x, y, r, color, a = 1) {
  if (a <= 0) return;
  ctx.fillStyle = rgba(color, a);
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
}
function point(x, y, v, color, a = 1, r = 52) {
  disc(x, y, r, C.bg, a);
  disc(x, y, r, color, 0.14 * a);
  ring(x, y, r, color, a, 3);
  ring(x, y, r + 8, color, a * 0.26);
  label(v, x, y, r * (v >= 1000 ? 0.65 : 0.85), C.white, a);
}
function trace(fn, phase, color, a = 1) {
  for (let i = 0; i < 23; i++) {
    const u = (phase + 1 - i * 0.006) % 1;
    disc(...fn(u), 10 - i * 0.37, color, a * (1 - i / 23));
  }
  dot(...fn(phase), 45, 'c', a);
  disc(...fn(phase), 7, C.white, a);
}

// The ribbons cross at each marked state. Only the central path carries a value.
function wheel(x, y, r, values, t, color, a = 1) {
  const n = values.length;
  const path = (u, d = 0) => {
    const angle = TAU * u - Math.PI / 2;
    const radius = r + d * Math.sin(n * Math.PI * u) * (1 + 0.23 * Math.cos(4 * angle + t));
    return [x + radius * Math.cos(angle), y + radius * Math.sin(angle)];
  };
  for (let k = -8; k <= 8; k++)
    curve(u => path(u, k * r * 0.044), 140, color, a * (k ? 0.25 : 0.95), k ? 1.6 : 4);
  for (let i = 0; i < 60; i++) {
    const v = i / 60;
    line(...path(v, 0), ...[x + (r + (i % 5 ? 7 : 14)) * Math.sin(TAU * v),
      y - (r + (i % 5 ? 7 : 14)) * Math.cos(TAU * v)], color, 0.42 * a, 2);
  }
  trace(path, t / (n * 1.65) % 1, C.now, a);
  values.forEach((v, i) => {
    const j = (i + 0.5) / n;
    arrow(...path(j - 0.022), ...path(j), C.white, a, 5);
    point(...path(i / n), v, color, a, Math.min(52, r * 0.29));
  });
}
function half(x, y, value, col, scale = 1, a = 1, progress = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  [...value.toString(2).padStart(6, '0')].forEach((b, i) => {
    const xx = (i - 2.5) * 90 + (Math.floor(i / 2) - 1) * 18;
    const opacity = a * clamp(progress * 7 - i);
    fillBox(xx - 39, -54, 78, 108, col, opacity * (b === '1' ? 0.24 : 0.06));
    box(xx - 39, -54, 78, 108, col, 0.68 * opacity);
    label(b, xx, 0, 68, b === '1' ? C.white : col, opacity);
  });
  ctx.restore();
}

SCENES.word = S => {
  const split = ease(at(S, 1, 1.1)), gap = 294 + split * 103;
  const ask = at(S, 2, 0.5);
  label(rotor, 960, 287, 122, C.white, at(S, 0, 0.9), F.orb, 9);
  for (const side of [-1, 1]) {
    const c = side < 0 ? C.cyan : C.mag, x = 960 + side * gap;
    half(x, 484, 42, c, 1, 1, clamp((S.u - (side < 0 ? 0 : 0.55)) / 1.5));
    line(x - 276, 584, x + 276, 584, c, split, 3);
    label('42', x, 665, 85, c, split, F.orb);
  }
  label('42    →    ?', 960, 788, 59, C.now, ask, F.math);
};

SCENES.local = S => {
  badge(1, 'computed');
  const chain = ease(at(S, 2, 0.65)), rev = ease(at(S, 3, 0.9));
  const start = Q(S, 0, 'right half'), end = Q(S, 0, 'left');
  half(535, 272, 42, C.cyan, 0.86, 1 - chain);
  half(1385, 272, 42, C.mag, 0.86, 1 - chain);
  label('END   42', 535, 392, 45, C.cyan, end * (1 - chain));
  label('START   42', 1385, 392, 45, C.mag, start * (1 - chain));
  arrow(1170, 391, 750, 391, C.white, end * (1 - chain), 4);
  wheel(960, 646, 129, [42], S.u, C.cyan, (1 - chain) * at(S, 1, 0.5));
  if (!chain) return;
  heading('LOCAL   /   64 × 64', 224, chain);
  for (const [i, from, to, c] of [[0, 21, 42, C.cyan], [1, 42, 63, C.mag]]) {
    const x = 960 + (i ? 1 : -1) * (1 - 2 * rev) * 405;
    const y = 505 + (i ? -1 : 1) * Math.sin(Math.PI * rev) * 142;
    const a = chain * at(S, 2, 0.5, i * 0.8);
    arrow(x - 211, y, x + 211, y, c, a, 5);
    label(pack(to, from), x, y - 68, 46, c, a);
    point(x - 280, y, from, c, a); point(x + 280, y, to, c, a);
    disc(x - 209 + 418 * ease(at(S, 2, 0.74, i * 0.8 + 0.15)), y, 9, C.now, a * (1 - rev));
  }
  const result = at(S, 2, 0.5, 1.8);
  label('=', 960, 505, 65, C.now, result * (1 - rev));
  label('21   →   63      /      ' + pack(63, 21), 960, 735, 53, C.white, result * (1 - rev), F.math);
  label('≠', 960, 505, 75, C.now, rev, F.math);
  label('63 ≠ 21     /     UNDEFINED', 960, 735, 48, C.now, rev, F.math);
};

SCENES.count = S => {
  badge(1, 'computed');
  const independent = ease(at(S, 1, 0.8)), field = ease(at(S, 2, 0.9)), total = at(S, 3, 0.7);
  const rows = [['ALL MAPS', '64⁶⁴ = 2³⁸⁴'], ['SEPARATE AXES', '(4⁴)³ = 2²⁴'], ['AFFINE   /   F₄', '16³ = 4096']];
  rows.forEach(([name, count], i) => {
    const a = [1, independent, field][i], next = [independent, field, 0][i];
    const y = 259 + i * 205;
    line(185, y - 24, 185, y + 96, C.now, a * (1 - next), 6);
    label(name, 529, y, 31, C.cyan, a * (1 - next * 0.4), F.mono, 3);
    label(count, 529, y + 79, 58, i === 2 ? C.now : C.white, (i === 2 ? total : a) * (1 - next * 0.5), F.math);
  });
  if (independent < 1) {
    for (let i = 0; i < 64; i++) {
      const y = 237 + i * 8.4, z = 237 + Math.floor(rnd(i) * 64) * 8.4;
      const a = (1 - independent) * (0.35 + 0.65 * clamp(1 - Math.abs(i - 64 * (S.u / 4 % 1)) / 7));
      curve(u => [1050 + 590 * u, lerp(y, z, ease(u))], 40, C.cyan, 0.65 * a, 2);
      disc(1050, y, 3.5, C.white, a); disc(1640, z, 4, C.mag, a);
    }
  }
  if (!independent) return;
  for (let i = 0; i < 3; i++) {
    const x = 1095 + i * 253;
    label('ZYX'[i], x, 255, 38, C.white, independent);
    for (let j = 0; j < 4; j++) {
      const dx = x + (j - 1.5) * 49;
      disc(dx, 336, 9, C.cyan, independent * (1 - field));
      disc(dx, 619, 9, C.mag, independent * (1 - field));
      line(dx, 350, x + ((j * (i + 1) + i) % 4 - 1.5) * 49, 604, C.white, independent * (1 - field), 3);
      for (let k = 0; k < 4; k++) {
        const y = 400 + 49 * k;
        const p = field * clamp((S.u - lineAt(S, 2).s) * 4 - j - k + 1);
        disc(dx, y, 15, j === 2 && k === 2 ? C.now : mix(C.cyan, C.mag, k / 3), p);
      }
    }
    label('4 × 4', x, 681, 43, C.now, field, F.math);
    label('16', x, 768, 50, C.white, total);
  }
};

SCENES.axis = S => {
  badge(1, 'computed');
  const lanes = at(S, 1, 0.65), add = at(S, 2, 0.6);
  const turn = ease(at(S, 5, 0.6)), a = 1 - turn;
  half(575, 259, 42, C.cyan, 0.81, a);
  half(1345, 259, 42, C.mag, 0.81, a);
  label('MULTIPLIER   a', 575, 361, 36, C.cyan, a);
  label('SHIFT   b', 1345, 361, 36, C.mag, a);
  const input = digits(42), m = digits(rotor >> 6), shift = digits(rotor & 63);
  label('F₄', 960, 268, 55, C.now, a, F.math);
  label('×2   /   1 → 2 → 3 → 1', 960, 361, 30, C.white, lanes * a, F.math);
  input.forEach((u, i) => {
    const x = 480 + i * 480, s = 0.12 * i;
    const p = ease(at(S, 1, 0.7, s)), q = Q(S, 3, 'is three', 0.5, s);
    const r = Q(S, 3, 'is one', 0.35, s);
    const v = mul(m[i], u);
    label(['Z  ×  16', 'Y  ×  4', 'X  ×  1'][i], x, 449, 32, C.white, lanes * a * 0.8, F.math);
    line(x - 164, 492, x + 164, 492, C.cyan, p * a, 2);
    label(m[i], x - 140, 563, 64, C.cyan, p * a);
    label('⊙', x - 70, 563, 49, C.white, p * a, F.math);
    label(u, x, 563, 64, C.white, p * a);
    label('⊕', x + 70, 563, 49, C.white, add * a, F.math);
    label(shift[i], x + 140, 563, 64, C.mag, add * a);
    label(v + '  ⊕  ' + shift[i], x, 661, 44, C.white, q * a, F.math);
    label(v ^ shift[i], x, 769, 80, C.now, r * a);
  });
  label('= ' + act(rotor, 42), 1725, 766, 58, C.white, at(S, 4, 0.5) * a);
  if (!turn) return;
  wheel(620, 517, 240, orbit, S.u - lineAt(S, 5).s, C.mag, turn);
  label(rotor, 620, 515, 63, C.white, turn, F.orb);
  label('0 → 42 → 21 → 0', 1320, 440, 61, C.white, turn, F.math);
  label(fixed + '  →  ' + fixed, 1320, 620, 66, C.now, Q(S, 5, 'Sixty-three'), F.math);
};

SCENES.compose = S => {
  badge(1, 'computed');
  const probes = ease(at(S, 2, 0.65)), a = 1 - probes;
  heading('COMPOSITION', 219, a);
  const twice = at(S, 1, 0.8), third = Q(S, 1, 'third', 0.8);
  label('x   →   (a ⊙ x) ⊕ b', 1170, 414, 58, C.cyan, a * (1 - twice), F.math);
  label('then apply (c, d)', 1170, 540, 42, C.white, a * (1 - twice) * at(S, 0, 0.6, 1.1));
  for (const [i, v, vis] of [[0, rotor, 1], [1, square, twice], [2, unit, third]]) {
    const x = 408 + i * 552;
    if (i) {
      arrow(x - 417, 455, x - 145, 455, C.cyan, vis * a, 4);
      label('2730 ⋆', x - 282, 385, 38, C.cyan, vis * a, F.math);
      dot(x - 417 + vis * 272, 455, 31, 'g', vis * a);
    }
    point(x, 455, v, i === 2 ? C.now : C.cyan, vis * a, 110);
    label('(' + (v >> 6) + ', ' + (v & 63) + ')', x, 643, 45, C.white, vis * a);
  }
  label('(c, d) ⋆ (a, b)  =  (c ⊙ a,   (c ⊙ b) ⊕ d)', 960, 776, 52, C.white, a * (1 - third), F.math);
  label('1344    /    IDENTITY', 960, 776, 52, C.now, third * a);
  if (!probes) return;
  const b = act(rotor, 0), one = act(rotor, 21), m = b ^ one;
  const reveal = at(S, 5, 0.75);
  heading('TWO PROBES', 207, probes);
  for (const [i, x, value, name, col] of [[0, 0, b, 'b', C.mag], [1, 21, one, 'a ⊕ b', C.cyan]]) {
    const y = 406 + i * 200;
    const p = ease(at(S, 3 + i, 1.35));
    point(320, y, x, col, probes, 62);
    arrow(404, y, 790, y, col, probes, 4);
    label(x === 0 ? '(0, 0, 0)' : '(1, 1, 1)', 592, y - 50, 35, col, probes);
    dot(405 + p * 385, y, 37, 'g', probes);
    point(896, y, p < 0.92 ? '?' : value, col, probes, 62);
    label(name, 1100, y, 44, col, probes, F.math);
  }
  line(1255, 326, 1255, 675, C.dim, probes, 2);
  label('b = ' + b, 1515, 406, 51, C.mag, at(S, 3, 0.6, 1.4));
  label('a = ' + one + ' ⊕ ' + b, 1515, 569, 48, C.cyan, Q(S, 4, 'XOR'), F.math);
  label('= ' + m, 1515, 648, 53, C.cyan, reveal);
  half(638, 784, m, C.cyan, 0.63, reveal);
  half(1038, 784, b, C.mag, 0.63, reveal);
  label('= ' + pack(m, b), 1420, 784, 60, C.now, reveal);
};

function slots(swap, answer, a) {
  const lift = 128 * Math.sin(Math.PI * swap);
  for (const [word, col, pos, dy] of [[rotor, C.cyan, swap, -lift], [42, C.mag, 1 - swap, lift]]) {
    const x = lerp(470, 1030, pos), y = 408 + dy;
    box(x - 193, y - 78, 386, 156, col, a, 3, C.bg);
    label(word, x, y, 86, col, a, F.orb);
  }
  label('⋆', 750, 408, 84, C.white, a, F.math);
  label('=', 1356, 408, 70, C.white, a);
  label(answer, 1585, 408, 99, C.now, a, F.orb);
}
function journey(left, right, t, a) {
  const x = 3, y = act(right, x), z = act(left, y);
  const c = h => h === 42 ? C.mag : C.cyan;
  for (const [i, h] of [right, left].entries()) {
    const x0 = 424 + 536 * i, p = ease(clamp(t - i));
    arrow(x0 + 78, 706, x0 + 458, 706, c(h), a, 4);
    label(h === 42 ? 'RESET' : 'TURN', x0 + 268, 635, 35, c(h), a, F.mono, 3);
    dot(x0 + 78 + p * 380, 706, 39, 'g', a);
  }
  [x, y, z].forEach((v, i) => point(424 + 536 * i, 706, v, i ? c(i === 1 ? right : left) : C.white, a, 60));
}
SCENES.data = S => {
  badge(1, 'computed');
  const next = at(S, 2, 0.6), a = 1 - next, flip = ease(at(S, 3, 1.4));
  heading('CONSTANT   /   (0, x)', 215, a);
  half(634, 337, 0, C.cyan, 0.92, a); half(1286, 337, 42, C.mag, 0.92, a);
  for (const i of states) {
    const x = 289 + (i % 8) * 41, y = 490 + Math.floor(i / 8) * 42;
    const path = u => [lerp(x, 1515, u), lerp(y, 635, ease(u))];
    curve(path, 28, C.mag, 0.17 * a, 1.7);
    disc(x, y, 7, C.cyan, a);
    disc(...path(ease(at(S, 1, 1.8, i * 0.016))), 7, C.now, a);
  }
  point(1515, 635, 42, C.mag, a, 79);
  const rule = next * (1 - clamp(3 * flip));
  label('H ⋆ x  =  T', 900, 203, 52, C.white, rule, F.math);
  label('H', 1093, 222, 30, C.white, rule, F.math);
  label('(x)', 1165, 203, 52, C.white, rule, F.math);
  slots(flip, flip > 0 ? '?' : star(rotor, 42), next);
  journey(rotor, 42, at(S, 2, 2.9) * 2, next * (1 - clamp(flip * 4)));
  label('RIGHT FIRST', 960, 708, 44, C.white, flip, F.mono, 6);
};
SCENES.swap = S => {
  const model = at(S, 1, 0.6);
  badge(1 - model, 'computed');
  label('MODEL', 960, 115, 28, C.now, model, F.mono, 5);
  slots(1, star(42, rotor), 1);
  journey(42, rotor, at(S, 0, 2.7) * 2, 1);
  label('OPERATION', 470, 234, 37, C.white, model, F.mono, 3);
  label('DATA', 1030, 234, 37, C.white, model, F.mono, 3);
};

// Four independent projections of the same cube. Zeroing a digit fixes that
// coordinate at the shift. A small rotation keeps the four depth planes legible.
function lattice(cx, r, p, t, col) {
  const positions = states.map(x => {
    const v = digits(x).map((d, i) => (d - 1.5) * 61 * (i < r ? 1 : 1 - p));
    return rotX(rotY(v, 0.59 + 0.14 * Math.sin(t * 0.47)), -0.39);
  });
  positions.forEach(([x, y], i) => {
    for (const step of [1, 4, 16]) {
      if (Math.floor(i / step) % 4 === 3) continue;
      const [u, v] = positions[i + step];
      line(cx + x, 480 + y, cx + u, 480 + v, col, 0.15, 1.7);
    }
  });
  for (const [x, y, z] of positions.sort((a, b) => a[2] - b[2])) {
    const radius = 6 + 0.013 * z + 3 * (3 - r) * p;
    disc(cx + x, 480 + y, radius, col);
    disc(cx + x - 1, 479 + y, radius * 0.44, C.white, 0.68);
  }
}
SCENES.rank = S => {
  badge(1, 'computed');
  const counts = at(S, 2, 0.6), active = at(S, 3, 0.6), last = at(S, 4, 0.6);
  heading('DISTINCT OUTPUTS', 199, 1 - active);
  label('104 ⋆ 1282    =    42       /       {x} ∩ {y, z}    =    ∅', 960, 199, 44, C.now, active * (1 - last), F.math);
  heading('4096    /    TRANSFORMATION MONOID', 199, last);
  const progress = [1, ease(at(S, 0, 2, 0.9)), ease(at(S, 1, 1.24)), ease(Q(S, 1, 'Three', 1.16))];
  layers.forEach(({ rank, count, size }, i) => {
    const x = 345 + i * 410, p = progress[i], c = i === 0 ? C.cyan : mix(C.cyan, C.mag, i / 3);
    label('RANK  ' + rank, x, 297, 31, c, p, F.mono, 3);
    lattice(x, rank, p, S.u, c);
    label(size, x, 689, 67, C.white, p, F.orb);
    label(count + ' WORDS', x, 793, 34, i ? c : C.now, counts);
    if (i === 0) line(x - 128, 831, x + 128, 831, C.now, at(S, 2, 0.4, 1.8), 4);
  });
};
function dual(t, y, scale) {
  ctx.save(); ctx.translate(960, y); ctx.scale(scale, scale);
  wheel(-462, 0, 190, [42], t, C.cyan);
  wheel(462, 0, 190, orbit, t, C.mag);
  label('LOCAL', -462, 0, 40, C.cyan, 1, F.orb, 3);
  label('GLOBAL', 462, 0, 37, C.mag, 1, F.orb, 3);
  label(rotor, 0, 0, 76, C.white, 1, F.orb, 3);
  ctx.restore();
}
SCENES.close = S => {
  const model = Q(S, 1, 'Reading'), open = at(S, 2, 0.6);
  badge(1 - model, 'computed');
  badge(open, 'open');
  dual(S.u, 466, 1);
  label('42 → 42', 498, 790, 46, C.cyan, 1 - model, F.math);
  label('42 → 21', 1422, 790, 46, C.mag, 1 - model, F.math);
  label('MODEL    /    DATA  +  OPERATION', 960, 790, 41, C.now, model * (1 - open));
  label('QUANTUM AMPLITUDES FROM WITHIN?', 960, 790, 41, C.open, open);
};
FILM.poster = () => {
  background(7, TL.scenes[0], 0, 0);
  label('O R T H O    / /    Q U A N T U M', 960, 82, 26, C.cyan);
  label(DATA.film.title_zh, 960, 209, 102, C.white, 1, F.zh, 5);
  label(DATA.film.title.toUpperCase(), 960, 324, 57, C.white, 1, F.orb, 7);
  dual(1.04, 692, 1.15);
  half(820, 843, 42, C.cyan, 0.44);
  half(1100, 843, 42, C.mag, 0.44);
  bloom(0.65);
  post(3);
};
