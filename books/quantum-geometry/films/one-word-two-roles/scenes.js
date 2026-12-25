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

// Both trials run the very same maps. Colour names a key, gold marks the display.
const setKey = 42;
function pressKey(x, y, value, zh, en, col, press, a = 1) {
  const dy = 14 * press, left = x - 230, top = y - 100;
  const slab = (yy, r, inset, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(left + inset, yy + inset, 460 - 2 * inset, 200 - 2 * inset, r);
    ctx.fill();
  };
  ctx.save();
  ctx.globalAlpha = a;
  slab(top + 16, 29, 0, mix(col, C.bg, 0.65));
  const gloss = ctx.createLinearGradient(0, top + dy, 0, top + dy + 200);
  gloss.addColorStop(0, mix(col, C.white, 0.3));
  gloss.addColorStop(1, mix(col, C.bg, 0.55));
  slab(top + dy, 28, 0, gloss);
  slab(top + dy, 19, 9, mix(C.bg, col, 0.14 + 0.27 * press));
  ctx.restore();
  disc(x + 188, y - 59 + dy, 24, C.now, 0.34 * press * a);
  disc(x + 188, y - 59 + dy, 10, press > 0.15 ? C.now : col, a);
  label(value, x, y - 28 + dy, 90, C.white, a, F.orb);
  label(zh, x - 67, y + 59 + dy, 49, C.white, a, F.zh);
  label(en, x + 73, y + 59 + dy, 41, col, a, F.mono, 3);
}
function keys(pink, blue) {
  pressKey(685, 577, setKey, '写入', 'SET', C.mag, pink);
  pressKey(1235, 577, rotor, '前进', 'STEP', C.cyan, blue);
}
function display(value, pink, blue) {
  const active = Math.max(pink, blue), col = pink > blue ? C.mag : C.cyan;
  badge(1, 'computed');
  box(615, 182, 690, 232, mix(C.dim, col, 0.38 + active * 0.62), 1, 4, C.bg);
  for (const [x, c, hit] of [[685, C.mag, pink], [1235, C.cyan, blue]]) {
    line(x, 414, x, 476, c, 0.5, 6);
    disc(x, 476 - 62 * hit, 12, c, hit);
  }
  label(value, 960, 306, 181 + 12 * active, C.now, 1, F.orb);
  keys(pink, blue);
}
// The key cap travels down before the new value appears, then springs back.
function push(t) { return ease(clamp(t / 0.25)) * (1 - ease(clamp((t - 0.35) / 0.56))); }
function pathReadout(values, colors, alpha = 1) {
  const start = 960 - (values.length - 1) * 184;
  values.forEach((v, i) => {
    const x = start + i * 368;
    if (i) arrow(x - 263, 805, x - 105, 805, colors[i - 1], alpha, 7);
    label(v, x, 805, 84, v === '?' ? C.now : C.white, alpha, F.mono);
  });
}
function equation(left, right, answer, y, active = 1, a = 1) {
  const colour = h => h === setKey ? C.mag : C.cyan;
  for (const [i, h] of [left, right].entries()) {
    const x = 465 + i * 493;
    box(x - 180, y - 80, 360, 160, colour(h), a * active, 4, C.bg);
    label(h, x, y, 92, colour(h), a, F.orb);
  }
  label('⋆', 712, y, 86, C.white, a, F.math);
  label('=', 1242, y, 78, C.white, a);
  label('写入', 1427, y - 29, 49, C.now, a, F.zh);
  label('SET', 1427, y + 35, 42, C.now, a);
  label(answer, 1640, y, 107, C.now, a, F.orb);
}
SCENES.write = S => {
  const first = S.u - lineAt(S, 1).e + 0.52;
  const again = S.u - lineAt(S, 2).e + 0.57;
  const initial = Q(S, 2, 'Start from zero', 0.3) > 0.5 ? 0 : 63;
  const hit = initial ? first : again;
  display(hit < 0.22 ? initial : act(setKey, initial), push(hit), 0);
  const intro = 1 - at(S, 1, 0.35), all = at(S, 3, 0.45);
  label('数字也能发指令？', 960, 805, 68, C.white, intro, F.zh);
  if (intro < 1) {
    label(all > 0.5 ? '任意输入    ANY INPUT' : initial, 692, 805, all > 0.5 ? 50 : 80,
      C.white, 1 - intro, F.zh);
    arrow(986, 805, 1170, 805, C.mag, 1 - intro, 7);
    label(hit < 0.22 ? '?' : setKey, 1300, 805, 87, C.now, 1 - intro);
  }
};
SCENES.order = S => {
  const demo = at(S, 0, 0.6), start = lineAt(S, 1).s;
  const set = S.u - lineAt(S, 1).e + 1.02;
  const step = S.u - lineAt(S, 2).s - 1.1;
  const explain = at(S, 3, 0.38);
  const b = act(setKey, 21), z = act(rotor, b);
  const times = ['forty-two', 'twenty-one', 'back to zero'].map(s => S.u - phraseAt(S, 0, s));
  const k = times.filter(t => t >= 0).length;
  const blue = S.u < start ? Math.max(...times.map(t => push(t + 0.22))) : push(step);
  display(S.u < start ? orbit[k % 3] : step > 0.22 ? z : set > 0.22 ? b : 21, push(set), blue);
  if (S.u < start) pathReadout([...orbit, orbit[0]], [C.cyan, C.cyan, C.cyan], demo);
  else pathReadout([21, set > 0.22 ? b : '?', step > 0.22 ? z : '?'], [C.mag, C.cyan], 1 - explain);
  if (explain) {
    equation(rotor, setKey, star(rotor, setKey), 806, 1, explain);
    arrow(1090, 710, 383, 710, C.white, explain, 4);
  }
};
SCENES.predict = S => {
  const step = S.u - lineAt(S, 0).e + 0.65;
  const v = step > 0.22 ? act(rotor, 21) : 21;
  display(v, 0, push(step));
  pathReadout([21, step > 0.22 ? v : '?', '?'], [C.cyan, C.mag]);
  const pulse = Q(S, 1, 'pink') * (0.6 + 0.35 * Math.cos(5 * S.u));
  box(432, 455, 506, 258, C.mag, pulse, 4);
};
SCENES.answer = S => {
  const first = at(S, 1, 0.55), flip = at(S, 2, 0.4), general = at(S, 3, 0.45);
  if (first < 0.5) {
    const v = act(rotor, 21);
    display(S.u > 0.22 ? act(setKey, v) : v, push(S.u), 0);
    pathReadout([21, v, S.u > 0.22 ? setKey : '?'], [C.cyan, C.mag]);
    return;
  }
  badge(1, 'computed');
  const a = 1 - general;
  label('先写入    SET FIRST', 960, 206, 56, C.mag, a, F.zh);
  equation(rotor, setKey, star(rotor, setKey), 354, 1 - 0.8 * flip, a);
  label('后写入    SET LAST', 960, 576, 56, C.mag, a * flip, F.zh);
  equation(setKey, rotor, star(setKey, rotor), 726, 1, flip * a);
  if (general) {
    const result = at(S, 4, 0.45);
    label('x  ∈  { 0, 1, … , 63 }', 960, 244, 58, C.white, general, F.math);
    label('规则    RULE', 397, 386, 45, C.cyan, general, F.zh);
    label('写入   SET (0, x)', 891, 386, 43, C.mag, general, F.zh);
    label('写入答案    SET RESULT', 1518, 386, 43, C.now, result, F.zh);
    label('H', 397, 529, 108, C.cyan, general, F.math);
    label('⋆', 612, 529, 85, C.white, general, F.math);
    label('x', 891, 529, 108, C.mag, general, F.math);
    label('=', 1206, 529, 75, C.white, result);
    label('T', 1415, 529, 100, C.now, result, F.math);
    label('H', 1482, 574, 54, C.now, result, F.math);
    label('(x)', 1600, 529, 98, C.now, result, F.math);
    label('2730', 397, 748, 85, C.cyan, general, F.orb);
    label('⋆', 612, 748, 76, C.white, general, F.math);
    label('42', 891, 748, 85, C.mag, general, F.orb);
    label('=', 1206, 748, 75, C.white, result);
    label(star(rotor, setKey), 1518, 748, 85, C.now, result, F.orb);
  }
};

SCENES.local = S => {
  badge(1, 'computed');
  const chain = ease(at(S, 2, 0.65)), rev = ease(at(S, 3, 0.9));
  const start = Q(S, 1, 'right half'), end = Q(S, 1, 'left');
  label('2730  =  64 × 42  +  42', 960, 568, 76, C.white, 1 - start, F.math);
  half(535, 272, 42, C.cyan, 0.86, 1 - chain);
  half(1385, 272, 42, C.mag, 0.86, 1 - chain);
  label('END   42', 535, 392, 45, C.cyan, end * (1 - chain));
  label('START   42', 1385, 392, 45, C.mag, start * (1 - chain));
  arrow(1170, 391, 750, 391, C.white, end * (1 - chain), 4);
  wheel(960, 646, 129, [42], S.u, C.cyan, (1 - chain) * start);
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
  if (S.u >= lineAt(S, 6).s) {
    pressKey(960, 348, setKey, '写入', 'SET', C.mag, push(S.u - lineAt(S, 6).s));
    label('0  ⊙  x  ⊕  42  =  42', 960, 644, 101, C.white, 1, F.math);
    label('任意输入    ANY INPUT', 960, 798, 53, C.mag, 1, F.zh);
    return;
  }
  wheel(620, 517, 240, orbit, S.u - lineAt(S, 5).s, C.cyan, turn);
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
  label('合并后无法复原    NO WAY BACK', 960, 215, 51, C.now, active * (1 - last), F.zh);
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
SCENES.close = S => {
  const model = at(S, 1, 0.4), open = at(S, 2, 0.6);
  badge(1 - model, 'computed');
  badge(open, 'open');
  label('MODEL', 960, 130, 36, C.now, model * (1 - open));
  pressKey(960, 340, setKey, '写入', 'SET', C.mag, push(S.u - 0.42));
  if (open < 0.5) {
    label('写入 42', 960, 604, 99, C.white, 1, F.zh);
    label('存一个数，就是存一条写入指令', 960, 787, 60, C.now, model, F.zh);
  } else {
    label('量子振幅从何而来？', 960, 618, 82, C.white, open, F.zh);
    label('ORIGIN OF QUANTUM AMPLITUDES?', 960, 790, 48, C.open, open);
  }
};
FILM.poster = () => {
  background(7, TL.scenes[0], 0, 0);
  label(DATA.film.title_zh, 960, 259, 131, C.white, 1, F.zh, 6);
  label(DATA.film.title.toUpperCase(), 960, 387, 56, C.white, 1, F.orb, 5);
  pressKey(496, 586, setKey, '写入', 'SET', C.mag, 0);
  pressKey(1424, 586, rotor, '前进', 'STEP', C.cyan, 0);
  label('？', 960, 584, 140, C.now, 1, F.zh);
  label('交换次序，结果会变吗？', 960, 815, 67, C.white, 1, F.zh);
  bloom(0.45);
  post(3);
};
