/* OMEGA//BALANCE · 阈值与谱配平
   Four cards, each one hand computation of chapters 4–6 with one quantity on the rail:
     blind-threshold (§4.1)  the projection c = (1, −3, 2) of a multiplet whose three components share one weight w;
     split-threshold (§4.1)  the color-triplet threshold of a complete scalar 5 moved above its weak-doublet threshold;
     trace-balance  (§5.1)   the right-handed trace weight W_R against the fixed left-handed weight W_L = 1;
     equal-depth    (§6.2)   a probe on the tree potential u = x(x − 1)², x = 2s/v², in units of m_H²v²/8.
   c·v, L + R and the slope projections are exact fractions of small integers; everything that moves with the rail is
   computed live in double precision (NUM). The stage and the strip are drawn with kit.plot; the reader drags the amber
   mark on the stage. window.GB_DEBUG is the read-only probe of the browser suite. */
(() => {
  'use strict';
  const { kit, L } = TRV, { fix, sgn, clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const stage = $('stage'), cv = $('cv'), plotCv = $('plot');
  const PI = Math.PI, LN10 = Math.log(10), LN100 = Math.log(100);

  /* ---------- exact fractions of small integers: [numerator, denominator], reduced, denominator > 0 ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const Q = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return [n / g, d / g]; };
  const qadd = (a, b) => Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
  const qmul = (a, b) => Q(a[0] * b[0], a[1] * b[1]);
  const qval = (a) => a[0] / a[1];
  const minus = (s) => String(s).replace('-', '−');
  const qtext = (a) => (a[1] === 1 ? minus(a[0]) : `${minus(a[0])}/${a[1]}`);
  const qsgn = (a) => (a[0] > 0 ? '+' : '') + qtext(a);
  const qdot = (c, v) => c.reduce((s, ci, i) => qadd(s, qmul(ci, v[i])), Q(0));
  const vtext = (v) => `(${v.map(qtext).join(', ')})`;
  /** "a + b − c" of exact fractions, the first without a sign of its own unless negative */
  const qsum = (parts) => parts.map((p, i) => (i === 0 ? qtext(p) : `${p[0] < 0 ? '−' : '+'} ${qtext([Math.abs(p[0]), p[1]])}`)).join(' ');

  /* ---------- numbers in words ---------- */
  const num = (x, d) => fix(x, d);
  const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sci = (x, d = 3) => { if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); return `${fix(x / 10 ** e, d)} × 10${String(e).split('').map((c) => SUP[c]).join('')}`; };
  const sub = (s) => `<sub>${s}</sub>`;
  const part = (t) => sgn(t, Math.abs(t) >= 9.995 ? 1 : 2);   // a signed part of the projection, as the stage labels it

  /* ---------- §4.1 the projection c = (1, −3, 2) of C(μ) = α₁⁻¹ − 3α₂⁻¹ + 2α₃⁻¹ ---------- */
  const WMAX = 3;
  const CPROJ = [Q(1), Q(-3), Q(2)];
  const MULTI = {
    family: { v: [Q(1), Q(1), Q(1)], short: ['(1, 1, 1)', '(1, 1, 1)'], name: ['完整家族', 'complete family'] },
    neutral: { v: [Q(0), Q(2), Q(3)], short: ['(0, 2, 3)', '(0, 2, 3)'], name: ['中性重矢量', 'neutral heavy vector'] },
    charged: { v: [Q(5), Q(3), Q(2)], short: ['(5, 3, 2)', '(5, 3, 2)'], name: ['带荷重矢量 (X, Y)', 'charged heavy vector (X, Y)'] },
    light: { v: [Q(41, 10), Q(-19, 6), Q(-7)], short: ['轻场 b', 'light b'], name: ['标准模型轻场斜率 b', 'Standard Model light slope b'], light: true }
  };
  const MULTI_ORDER = Object.keys(MULTI);
  for (const k of MULTI_ORDER) {
    const m = MULTI[k];
    m.parts = CPROJ.map((c, i) => qmul(c, m.v[i]));    // c_i v_i, exact
    m.per = qdot(CPROJ, m.v);                          // c·v, exact
    m.unit = m.parts.map(qval);
    const run = [m.unit[0], m.unit[0] + m.unit[1], qval(m.per)];
    const lo = Math.min(0, ...run) * WMAX, hi = Math.max(0, ...run) * WMAX, pad = 0.2 * (hi - lo);
    m.range = [lo - pad, hi + pad];                    // fixed per multiplet, so the bars visibly grow with w
  }
  function blindAt(w, key) {
    const m = MULTI[key], terms = m.unit.map((t) => t * w), sum = w * qval(m.per);
    return { key, w, v: m.v.map(qval), terms, run: [terms[0], terms[0] + terms[1], sum], per: m.per, sum, zero: m.per[0] === 0, k2: m.unit[0] + m.unit[1] };
  }

  /* ---------- §4.1 the split scalar 5: doublet H = (3/10, 1/2, 0), triplet C = (1/5, 0, 1/2), one-loop increments /3 ---------- */
  const H5 = [Q(3, 10), Q(1, 2), Q(0)], C5 = [Q(1, 5), Q(0), Q(1, 2)];
  const PROJ_H = qmul(qdot(CPROJ, H5), Q(1, 3)), PROJ_C = qmul(qdot(CPROJ, C5), Q(1, 3));   // −2/5 and +2/5
  const SLOPE = -qval(PROJ_H) / (2 * PI);                                                    // dC/d ln μ = −(c·Δb)/(2π) = 1/(5π)
  const shiftAt = (mu, ell) => SLOPE * clamp(mu, 0, ell);                                     // ln μ measured from m_H
  const splitAt = (ell) => ({ ell, ratio: Math.exp(ell), shift: shiftAt(ell, ell) });

  /* ---------- §5.1 trace balance: L = (2/5, 2, 1), R = (8/5, 0, 1), L + R = (2, 2, 2) ---------- */
  const LV = [Q(2, 5), Q(2), Q(1)], RV = [Q(8, 5), Q(0), Q(1)], LR = LV.map((l, i) => qadd(l, RV[i]));
  const WL = 1;
  function traceAt(WR) {
    const Lp = LV.map((l) => WL * qval(l)), Rp = RV.map((r) => WR * qval(r)), T = Lp.map((l, i) => l + Rp[i]);
    return { WL, WR, Lp, Rp, T, weakColor: T[1] - T[2], yColor: T[0] - T[2], spread: Math.max(...T) - Math.min(...T), balanced: Math.abs(WR - WL) < 1e-9 };
  }

  /* ---------- §6.2 equal depth: U₀ = (m_H²v²/8)·u(x), u = x(x − 1)², x = 2s/v² ≥ 0 ---------- */
  const MH = 125.25, VEV = 246.22, SCALE = (MH * MH * VEV * VEV) / 8;
  const u = (x) => x * (x - 1) * (x - 1), du = (x) => (x - 1) * (3 * x - 1);
  const BAR_X = Q(1, 3), BAR_U = Q(4, 27);
  const near = (a, b) => Math.abs(a - b) < 1e-9;
  function depthAt(x) {
    const basin = near(x, 0) ? 'well0' : near(x, 1) ? 'well1' : near(x, qval(BAR_X)) ? 'top' : x < qval(BAR_X) ? 'to0' : 'to1';
    return { x, u: u(x), slope: du(x), pull: -du(x), U: SCALE * u(x), r: VEV * Math.sqrt(x), basin };
  }

  /* ---------- the rail of each card ---------- */
  const RAILS = {
    blind: { max: WMAX, step: 0.25, rate: 0.5 },
    split: { max: LN100, step: 0.5, rate: 0.9 },
    trace: { max: 2, step: 0.25, rate: 0.4 },
    depth: { max: 1.5, step: 1 / 6, rate: 0.25 }
  };
  const SCENES = {
    blind: { sec: '§4.1', pill: ['第 4 章 · 共同阈值', 'Ch. 4 · common threshold'], hint: ['拖动琥珀节点改变 w', 'drag the amber node to change w'] },
    split: { sec: '§4.1', pill: ['第 4 章 · 分裂阈值', 'Ch. 4 · split threshold'], hint: ['拖动琥珀竖线移动三重态阈值', 'drag the amber line to move the triplet threshold'] },
    trace: { sec: '§5.1', pill: ['第 5 章 · 迹配平', 'Ch. 5 · trace balance'], hint: ['拖动琥珀把手改变右手迹权', 'drag the amber handle to change the right-handed weight'] },
    depth: { sec: '§6.2', pill: ['第 6 章 · 等深双阱', 'Ch. 6 · equal depth'], hint: ['拖动琥珀探针沿场移动', 'drag the amber probe along the field'] }
  };
  const state = { scene: 'blind', multi: 'charged', sm: false, at: { blind: 1, split: LN100, trace: 1, depth: 1 / 3 } };

  /* ---------- experiment cards: one hand computation each; still = the frame the figure of a chapter shows ---------- */
  const PRESETS = {
    'blind-threshold': { scene: 'blind', at: 1, multi: 'charged', still: 1 },
    'split-threshold': { scene: 'split', at: 0, play: true, still: 'end' },
    'trace-balance': { scene: 'trace', at: 1, still: 1 },
    'equal-depth': { scene: 'depth', at: 1 / 3, still: 1 / 3 }
  };
  const NOTES = {
    'blind-threshold': ['投影 c = (1, −3, 2) 把多重态 w·v 拆成三步，青色向上、品红向下。完整家族与两种重矢量的三步对任何共同权重 w 都回到零；换成轻场斜率 b，和停在 −2/5·w。拖动琥珀节点改变 w，舞台右上角的按钮换多重态。',
      'The projection c = (1, −3, 2) splits the multiplet w·v into three steps, cyan up and magenta down. For the complete family and both heavy vectors the steps return to zero at every common weight w; for the light slope b the sum stops at −2/5·w. Drag the amber node to change w; the button at the top right switches the multiplet.'],
    'split-threshold': ['三重态阈值从双重态阈值处往上移。只开双重态的品红区间里，C 以斜率 1/(5π) 上升；两者都开启后斜率相消，位移 ln(三重态质量/双重态质量)/(5π) 留下来，质量比 100 时为 0.293。',
      'The triplet threshold moves up from the doublet threshold. In the magenta window where only the doublet is open, C rises with slope 1/(5π); once both are open the slopes cancel and the shift ln(triplet mass / doublet mass)/(5π) stays, 0.293 at a mass ratio of 100.'],
    'trace-balance': ['左手迹权固定为 1，拖动琥珀把手改变右手迹权。青色 L 与品红 R 叠成三条迹，只有右手迹权也等于 1 时，三条迹才同在虚线 2 上。',
      'The left-handed weight stays at 1; drag the amber handle to change the right-handed weight. The cyan L and magenta R parts stack into three traces, which all reach the dashed line at 2 only when the right-handed weight is 1 as well.'],
    'equal-depth': ['等深势 u = x(x − 1)²，x = 2s/v²：青色两阱 x = 0 与 x = 1 同深为 0，品红势垒在 x = 1/3、高 4/27。沿场拖动琥珀探针，紫色箭头指向它滚去的阱。',
      'The equal-depth potential u = x(x − 1)² with x = 2s/v²: the cyan wells at x = 0 and x = 1 both sit at 0, and the magenta barrier at x = 1/3 has height 4/27. Drag the amber probe along the field; the violet arrow points to the well it rolls into.']
  };
  const IDLE = ['自由探索：拖动舞台上的琥珀标记或时间轴，随时可以再选一张卡。', 'Free play: drag the amber mark on the stage or the rail, and pick a card again at any time.'];

  /* ---------- the state of every card, from the rail values ---------- */
  const model = () => ({ blind: blindAt(state.at.blind, state.multi), split: splitAt(state.at.split), trace: traceAt(state.at.trace), depth: depthAt(state.at.depth) });

  /* ---------- writing the DOM only when it changes (the HUD observer refits on every write) ---------- */
  const put = (el, html) => { if (el && el._html !== html) { el.innerHTML = html; el._html = html; } };

  /* ---------- HUD: the title block, the scene button and the legend ---------- */
  const depthText = (d) => ({
    x: d.basin === 'top' ? '1/3' : d.basin === 'well0' ? '0' : d.basin === 'well1' ? '1' : num(d.x, 3),
    u: d.basin === 'top' ? '4/27' : d.basin === 'well0' || d.basin === 'well1' ? '0' : num(d.u, 4)
  });
  const sumText = (b) => (b.zero ? '0' : num(b.sum, 2));
  function hud(m) {
    let big = '', small = '';
    if (state.scene === 'blind') {
      const b = m.blind, mm = MULTI[b.key];
      const terms = b.terms.map((t, i) => (i === 0 ? num(t, 2) : `${t < 0 ? '−' : '+'} ${num(Math.abs(t), 2)}`)).join(' ');
      big = L(`投影和 c·(w v) = ${sumText(b)}`, `projected sum c·(w v) = ${sumText(b)}`);
      small = `${mm.light ? 'b' : 'v'} = ${vtext(mm.v)} · w = ${num(b.w, 2)} · <span class="nb">${terms} = ${sumText(b)}</span>`;
    } else if (state.scene === 'split') {
      const s = m.split;
      big = L(`三重态阈值 m${sub('C')} = ${num(s.ratio, 1)} m${sub('H')}`, `triplet threshold m${sub('C')} = ${num(s.ratio, 1)} m${sub('H')}`);
      small = L(`留下的位移 ΔC = ln(m${sub('C')}/m${sub('H')})/(5π) = ${num(s.shift, 3)}`, `retained shift ΔC = ln(m${sub('C')}/m${sub('H')})/(5π) = ${num(s.shift, 3)}`);
    } else if (state.scene === 'trace') {
      const tr = m.trace, T = tr.T.map((t) => num(t, 2)).join(' · ');
      big = `W${sub('L')} = 1 · W${sub('R')} = ${num(tr.WR, 2)}`;
      small = tr.balanced ? L(`三条迹 ${T}，同为 2`, `traces ${T}, all equal to 2`) : L(`三条迹 ${T}，最大差 ${num(tr.spread, 2)}`, `traces ${T}, spread ${num(tr.spread, 2)}`);
    } else {
      const t = depthText(m.depth);
      big = L(`探针 x = ${t.x} · u = ${t.u}`, `probe x = ${t.x} · u = ${t.u}`);
      small = L('两阱 x = 0、1 同深为 0 · 势垒在 x = 1/3，高 4/27', 'wells at x = 0 and 1, both at depth 0 · barrier at x = 1/3, height 4/27');
    }
    put($('hudBig'), big);
    put($('hudSub'), small);
    // the scene button: switch the multiplet (blind) or show the Standard Model for comparison (depth)
    const act = $('stageAct'), tr = $('hudTr');
    let label = '';
    if (state.scene === 'blind') { const next = MULTI_ORDER[(MULTI_ORDER.indexOf(state.multi) + 1) % MULTI_ORDER.length]; label = L(`换成 ${MULTI[next].short[0]}`, `Switch to ${MULTI[next].short[1]}`); }
    else if (state.scene === 'depth') label = state.sm ? L('隐藏标准模型', 'Hide the SM') : L('对照标准模型', 'Compare the SM');
    const hide = !label || TRV.still;
    if (tr.hidden !== hide) tr.hidden = hide;
    put(act, label || '—');
    const item = (sw, zh, en) => `<span><i class="sw ${sw}"></i>${L(zh, en)}</span>`;
    const legends = {
      blind: item('cy', '向上一步', 'step up') + item('mg', '向下一步', 'step down') + item('ik', '和', 'sum') + item('am', '权重 w（拖动）', 'weight w (drag)'),
      split: item('cy', 'C 的位移', 'shift of C') + item('mg', '只开双重态', 'doublet alone') + item('am', '三重态阈值（拖动）', 'triplet threshold (drag)'),
      trace: item('cy', 'L 部分', 'L part') + item('mg', 'R 部分', 'R part') + item('ik', '共同值 2', 'common value 2') + item('am', '右手迹权（拖动）', 'right weight (drag)'),
      depth: item('cy', '势能与两阱', 'potential, wells') + item('mg', '势垒', 'barrier') + item('vi', '拉力', 'pull') + item('am', '探针（拖动）', 'probe (drag)') + (state.sm ? item('dm', '标准模型', 'SM') : '')
    };
    put($('legend'), legends[state.scene]);
  }

  /* the band of the title and the button, and the legend: the room the picture may use. Within one card, language and
     size the top only grows, so a readout that wraps differently never moves the picture under a dragging pointer. */
  const title = { key: '', top: 0 };
  function room() {
    const W = stage.clientWidth, H = stage.clientHeight, box = stage.getBoundingClientRect();
    if (TRV.thumbMode) return { W, H, top: 16, bottom: 16 };
    const shown = (el) => !!el && !el.hidden && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    const tl = $('hudTl'), tr = $('hudTr'), bl = $('legend');
    const key = [state.scene, state.multi, state.sm, TRV.lang(), W, H].join();
    if (key !== title.key || TRV.still) Object.assign(title, { key, top: 14 });
    if (shown(tl)) title.top = Math.max(title.top, tl.getBoundingClientRect().bottom - box.top + 8);
    if (shown(tr)) title.top = Math.max(title.top, tr.getBoundingClientRect().bottom - box.top + 8);
    const bottom = shown(bl) && bl.textContent.trim() ? Math.max(14, box.bottom - bl.getBoundingClientRect().top + 6) : 14;
    return { W, H, top: title.top, bottom };
  }

  /* ---------- drawing helpers ---------- */
  function niceTicks(lo, hi, n) {
    const raw = (hi - lo) / Math.max(1, n), mag = 10 ** Math.floor(Math.log10(raw)), f = raw / mag;
    const step = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * mag, out = [];
    for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) { const r = Math.abs(v) < 1e-9 ? 0 : Number(v.toPrecision(10)); out.push([r, minus(r)]); }
    return out;
  }
  /** axes with names: the y name above the y axis, the x name under the tick labels at the right; none on the cover */
  function axes(g, o) {
    const blank = (ts) => (ts || []).map((t) => [Array.isArray(t) ? t[0] : t, '']);
    g.axes(TRV.thumbMode ? { yTicks: blank(o.yTicks), xTicks: blank(o.xTicks), xGrid: o.xGrid } : o);
    if (TRV.thumbMode) return;
    if (o.yName) g.text(g.x0, g.y1, o.yName, P.dim, { align: 'left', base: 'bottom', dx: -g.pl + 4, dy: -5, size: 10.5, face: 'body' });
    if (o.xName) g.text(g.x1, g.y0, o.xName, P.dim, { align: 'right', base: 'top', dy: 18, size: 10.5, face: 'body' });
  }
  /** the amber mark the reader drags: the current value of the card */
  function handle(g, x, y) {
    g.dot(x, y, P.amber, 8.5, { ring: true, width: 2.4 });
    g.dot(x, y, P.amber, 3.6, { glow: 12 });
  }
  const labels = () => !TRV.thumbMode;
  const fontOf = (g) => (g.iw < 300 ? 10 : 11);

  /* ---------- the stage, one picture per card ---------- */
  let view = null;
  const DX = [-0.07, 1.56], DY = [-0.07, 0.43];
  const SX = [-1, 5.4], SY = [-0.05, 0.45];

  // §4.1: a waterfall of the three signed parts c_i·w·v_i and their sum
  function drawBlind(m, pad) {
    const b = m.blind, mm = MULTI[b.key], g = kit.plot(cv, { x: [0.35, 4.65], y: mm.range, pad, minHeight: 150 });
    view = g;
    const fs = fontOf(g), hw = 0.26;
    axes(g, { yTicks: niceTicks(mm.range[0], mm.range[1], g.ih < 220 ? 4 : 6), xTicks: [[1, '+1·Y'], [2, '−3·SU(2)'], [3, '+2·SU(3)'], [4, L('和', 'sum')]], yName: L('对 c·(w v) 的贡献', 'part of c·(w v)') });
    g.hline(0, P.ink, { alpha: 0.5 });
    let prev = 0;
    for (let i = 0; i < 3; i++) {
      const x = i + 1, end = b.run[i], up = end > prev + 1e-12, down = end < prev - 1e-12, col = down ? P.magenta : up ? P.cyan : P.dim;
      if (up || down) g.rect(x - hw, prev, x + hw, end, col, { alpha: 0.3, stroke: col, width: 1.6 });
      else g.line([[x - hw, end], [x + hw, end]], P.dim, { width: 2 });
      g.line([[x + hw, end], [x + 1 - hw, end]], P.dim, { width: 1, dash: [3, 3], alpha: 0.85 });   // carried to the next column
      const gap = i === 1 ? 15 : 5;   // the amber node sits on the end of the weak step
      if (labels()) g.text(x, down ? end : Math.max(prev, end), part(b.terms[i]), col, { align: 'center', base: down ? 'top' : 'bottom', dy: down ? gap : -gap, size: fs });
      prev = end;
    }
    if (b.zero) {
      g.dot(4, 0, P.ink, 7, { ring: true, width: 2.2 });
      if (labels()) g.text(4, 0, L('0 · 抵消', '0 · cancels'), P.ink, { align: 'center', base: 'bottom', dy: -11, size: fs });
    } else {
      if (Math.abs(b.sum) > 1e-12) g.rect(4 - hw, 0, 4 + hw, b.sum, P.ink, { alpha: 0.35, stroke: P.ink, width: 1.6 });
      else g.line([[4 - hw, 0], [4 + hw, 0]], P.ink, { width: 2 });
      if (labels()) g.text(4, b.sum, num(b.sum, 2), P.ink, { align: 'center', base: b.sum < 0 ? 'top' : 'bottom', dy: b.sum < 0 ? 5 : -5, size: fs });
    }
    handle(g, 2, b.run[1]);
  }

  // §4.1: the shift of C against the log of the scale, with the doublet threshold at 0 and the triplet threshold at ℓ
  function drawSplit(m, pad) {
    const s = m.split, e = s.ell, top = s.shift, g = kit.plot(cv, { x: SX, y: SY, pad, minHeight: 150 });
    view = g;
    const fs = fontOf(g);
    axes(g, { yTicks: [0, 0.1, 0.2, 0.3, 0.4].map((v) => [v, v ? v.toFixed(1) : '0']), xTicks: [0, LN10, LN100].map((v) => [v, '']), xGrid: true, yName: L('C 的位移 ΔC', 'shift ΔC of C') });
    if (labels()) {
      for (const [v, lab] of [[0, 'm_{H}'], [LN10, '10 m_{H}'], [LN100, '100 m_{H}']]) g.text(v, g.y0, lab, P.dim, { align: 'center', base: 'top', dy: 5, size: 10 });
      g.text(g.x1, g.y0, L('能标 μ（对数）', 'scale μ (log)'), P.dim, { align: 'right', base: 'top', dy: 18, size: 10.5, face: 'body' });
    }
    if (e > 1e-9) g.rect(0, SY[0], e, SY[1], P.magenta, { alpha: 0.1 });
    g.hline(0, P.dim, { alpha: 0.6 });
    g.line([[0, SY[0]], [0, SY[1]]], P.ink, { dash: [4, 3], alpha: 0.75, width: 1.2 });
    g.line([[e, SY[0]], [e, SY[1]]], P.amber, { width: 1.6, alpha: 0.85 });
    const curve = [SX[0], 0, e, SX[1]].map((mu) => [mu, shiftAt(mu, e)]);
    g.line(curve, P.cyan, { width: 2.6, glow: 8 });
    if (labels()) {
      g.text(0, SY[1], L('双重态开启', 'doublet opens'), P.ink, { align: 'left', base: 'top', dx: 5, dy: 4, size: fs, face: 'body' });
      const right = e < SX[1] - 1.9;
      g.text(e, SY[1], L('三重态开启', 'triplet opens'), P.amber, { align: right ? 'left' : 'right', base: 'top', dx: right ? 5 : -5, dy: 20, size: fs, face: 'body' });
      const lead = e < 1.6;
      g.text(e, top, `ΔC = ${num(top, 3)}`, P.cyan, { align: lead ? 'left' : 'right', base: 'bottom', dx: lead ? 12 : -12, dy: -8, size: fs });
      if (e > 1.4) g.text(e / 2, shiftAt(e / 2, e), L('斜率 1/(5π)', 'slope 1/(5π)'), P.magenta, { align: 'left', base: 'top', dx: 8, dy: 8, size: fs, face: 'body' });
    }
    handle(g, e, top);
  }

  // §5.1: the three traces Y, SU(2), SU(3), each the left part W_L·L_i under the right part W_R·R_i
  function drawTrace(m, pad) {
    const tr = m.trace, g = kit.plot(cv, { x: [0.35, 3.65], y: [0, 4.2], pad, minHeight: 150 });
    view = g;
    const fs = fontOf(g), hw = 0.27;
    axes(g, { yTicks: [0, 1, 2, 3, 4].map((v) => [v, String(v)]), xTicks: [[1, 'Y'], [2, 'SU(2)'], [3, 'SU(3)']], yName: L('规范动能迹', 'gauge kinetic trace') });
    g.hline(2, P.ink, { dash: [6, 4], alpha: 0.7, width: 1.2 });
    for (let i = 0; i < 3; i++) {
      const x = i + 1, l = tr.Lp[i], t = tr.T[i];
      g.rect(x - hw, 0, x + hw, l, P.cyan, { alpha: 0.3, stroke: P.cyan, width: 1.5 });
      if (tr.Rp[i] > 1e-9) g.rect(x - hw, l, x + hw, t, P.magenta, { alpha: 0.3, stroke: P.magenta, width: 1.5 });
      if (labels()) {
        const tall = (a, c) => Math.abs(g.Y(a) - g.Y(c)) > 16;
        if (tall(0, l)) g.text(x, l / 2, 'L', P.cyan, { align: 'center', size: fs });
        if (tall(l, t)) g.text(x, (l + t) / 2, 'R', P.magenta, { align: 'center', size: fs });
        g.text(x, t, num(t, 2), P.ink, { align: 'center', base: 'bottom', dy: i === 2 ? -15 : -5, size: fs });
      }
    }
    handle(g, 3, tr.T[2]);
  }

  // §6.2: the potential u(x) = x(x − 1)² on x ≥ 0, its two wells, its barrier and the probe
  function drawDepth(m, pad) {
    const d = m.depth, g = kit.plot(cv, { x: DX, y: DY, pad, minHeight: 150 });
    view = g;
    const fs = fontOf(g);
    axes(g, { yTicks: [[0, '0'], [4 / 27, '4/27'], [0.3, '0.3']], xTicks: [[0, '0'], [1 / 3, '1/3'], [1, '1'], [1.5, '1.5']], yName: 'U₀ / (m_{H}²v²/8)', xName: 'x = 2s/v²' });
    g.line([[0, DY[0]], [0, DY[1]]], P.dim, { alpha: 0.45, width: 1 });   // x = 0 is the symmetric point s = 0
    const pts = []; for (let i = 0; i <= 300; i++) { const x = (1.5 * i) / 300; pts.push([x, u(x)]); }
    g.area(pts, P.cyan, { alpha: 0.07, base: 0 });
    if (state.sm) {
      const sm = []; for (let i = 0; i <= 300; i++) { const x = (1.5 * i) / 300, y = (x - 1) ** 2; sm.push(y <= DY[1] - 0.005 ? [x, y] : null); }
      g.line(sm, P.dim, { width: 1.6, dash: [5, 4] });
      g.arrow([0.03, DY[1] - 0.1], [0.03, DY[1] - 0.012], { color: P.dim, width: 1.4, headSize: 7 });
      if (labels()) g.text(0.03, DY[1] - 0.055, L('标准模型：x = 0 处为 1', 'SM: 1 at x = 0'), P.dim, { align: 'left', dx: 9, size: fs, face: 'body' });
    }
    g.line(pts, P.cyan, { width: 2.6, glow: 8 });
    g.line([[1 / 3, 0], [1 / 3, 4 / 27]], P.magenta, { width: 1.3, dash: [4, 3] });
    g.line([[DX[0], 4 / 27], [1 / 3, 4 / 27]], P.magenta, { width: 1, dash: [4, 3], alpha: 0.55 });
    g.dot(1 / 3, 4 / 27, P.magenta, 5.5);
    if (labels()) g.text(1 / 3, 4 / 27, L('势垒 4/27', 'barrier 4/27'), P.magenta, { align: 'center', base: 'bottom', dy: -14, size: fs, face: 'body' });
    for (const x of [0, 1]) {
      g.dot(x, 0, P.cyan, 6);
      if (labels()) g.text(x, 0, L(`阱 x = ${x}`, `well x = ${x}`), P.cyan, { align: x ? 'center' : 'left', base: 'top', dx: x ? 0 : 5, dy: 8, size: fs, face: 'body' });
    }
    if (!TRV.thumbMode && (d.basin === 'to0' || d.basin === 'to1')) {
      const end = Math.max(0, d.x + 0.14 * d.pull);
      if (Math.abs(end - d.x) > 0.006) g.arrow([d.x, d.u], [end, d.u], { color: P.violet, width: 2, headSize: 8 });
    }
    handle(g, d.x, d.u);
  }

  function drawStage(m) {
    const r = room(), names = state.scene === 'depth' || state.scene === 'split';
    const pad = [48, 18, r.top + 18, r.bottom + (names ? 34 : 20)];
    ({ blind: drawBlind, split: drawSplit, trace: drawTrace, depth: drawDepth })[state.scene](m, pad);
  }

  /* ---------- the strip: what changes along the rail ---------- */
  const SPAD = [44, 12, 18, 30];
  function drawStrip(m) {
    let head = '', meta = '';
    if (state.scene === 'blind') {
      const b = m.blind, g = kit.plot(plotCv, { x: [0, WMAX], y: [-1.35, 0.4], pad: SPAD });
      axes(g, { xTicks: [0, 1, 2, 3].map((v) => [v, String(v)]), yTicks: [[-1.2, '−1.2'], [-0.8, '−0.8'], [-0.4, '−0.4'], [0, '0']], yName: 'c·(w v)', xName: L('共同权重 w', 'common weight w') });
      g.line([[0, 0], [WMAX, blindAt(WMAX, 'charged').sum]], P.cyan, { width: 2.4 });
      g.line([[0, 0], [WMAX, blindAt(WMAX, 'light').sum]], P.magenta, { width: 2 });
      g.vline(b.w, P.amber, { alpha: 0.7 });
      g.dot(b.w, b.sum, P.amber, 4.5);
      if (labels()) g.legend([[P.cyan, L('三个重多重态', 'three heavy multiplets')], [P.magenta, L('轻场斜率 b', 'light slope b')]], { right: false, bottom: true });
      head = L('和随共同权重：重多重态恒为零', 'The sum against the weight: zero for heavy multiplets');
      meta = `c·${MULTI[b.key].light ? 'b' : 'v'} = ${qtext(b.per)}`;
    } else if (state.scene === 'split') {
      const s = m.split, e = s.ell, g = kit.plot(plotCv, { x: SX, y: [-0.025, 0.1], pad: SPAD });
      axes(g, { xTicks: [0, LN10, LN100].map((v) => [v, '']), yTicks: [[0, '0'], [SLOPE, '1/5π']], xGrid: true, yName: 'dC/d ln μ' });
      if (labels()) {
        for (const [v, lab] of [[0, 'm_{H}'], [LN10, '10 m_{H}'], [LN100, '100 m_{H}']]) g.text(v, g.y0, lab, P.dim, { align: 'center', base: 'top', dy: 5, size: 10 });
        g.text(g.x1, g.y0, 'μ', P.dim, { align: 'right', base: 'top', dy: 18, size: 10.5, face: 'body' });
      }
      if (e > 1e-9) g.rect(0, 0, e, SLOPE, P.magenta, { alpha: 0.22 });
      const net = [[SX[0], 0], [0, 0], [0, SLOPE], [e, SLOPE], [e, 0], [SX[1], 0]];
      g.line(net, P.ink, { width: 2 });
      g.vline(e, P.amber, { alpha: 0.75 });
      if (labels() && g.X(e) - g.X(0) > 96) g.text(e / 2, SLOPE / 2, L('面积 = ΔC', 'area = ΔC'), P.ink, { align: 'center', size: 10.5, face: 'body' });
      head = L('净斜率：只开双重态时为 1/(5π)，面积就是位移', 'Net slope: 1/(5π) while only the doublet is open; its area is the shift');
      meta = `ΔC = ${num(s.shift, 4)}`;
    } else if (state.scene === 'trace') {
      const tr = m.trace, a = traceAt(0), z = traceAt(2), g = kit.plot(plotCv, { x: [0, 2], y: [-1.15, 1.7], pad: SPAD });
      axes(g, { xTicks: [0, 0.5, 1, 1.5, 2].map((v) => [v, String(v)]), yTicks: [[-1, '−1'], [0, '0'], [1, '1']], yName: L('迹差', 'trace difference'), xName: 'W_{R}' });
      g.hline(0, P.dim, { alpha: 0.7 });
      g.line([[0, a.weakColor], [2, z.weakColor]], P.violet, { width: 2.2 });
      g.line([[0, a.yColor], [2, z.yColor]], P.ink, { width: 1.8, dash: [5, 4] });
      g.vline(tr.WR, P.amber, { alpha: 0.7 });
      g.dot(tr.WR, tr.weakColor, P.amber, 4);
      g.dot(tr.WR, tr.yColor, P.amber, 4);
      if (labels()) g.legend([[P.violet, L('弱减色', 'weak − color')], [P.ink, L('超荷减色', 'Y − color'), 'dash']]);
      head = L('两道配平方程：弱减色、超荷减色', 'The two balance equations: weak − color, Y − color');
      meta = `W${sub('L')} − W${sub('R')} = ${sgn(tr.WL - tr.WR, 2)}`;
    } else {
      const d = m.depth, g = kit.plot(plotCv, { x: DX, y: [-1.95, 0.8], pad: SPAD });
      axes(g, { xTicks: [[0, '0'], [1 / 3, '1/3'], [1, '1'], [1.5, '1.5']], yTicks: [[-1.5, '−1.5'], [-1, '−1'], [-0.5, '−0.5'], [0, '0'], [0.5, '0.5']], yName: L('拉力 −u′(x)', 'pull −u′(x)'), xName: 'x' });
      g.hline(0, P.dim, { alpha: 0.7 });
      const pts = []; for (let i = 0; i <= 200; i++) { const x = (1.5 * i) / 200; pts.push([x, -du(x)]); }
      g.line(pts, P.violet, { width: 2.2 });
      g.dot(1 / 3, 0, P.magenta, 4.5);
      g.dot(1, 0, P.cyan, 4.5);
      g.vline(d.x, P.amber, { alpha: 0.7 });
      g.dot(d.x, d.pull, P.amber, 4.5);
      if (labels()) g.legend([[P.violet, L('正值推向更大的 x', 'positive: pushed to larger x')]], { right: false });
      head = L('拉力 −u′(x)：在势垒 1/3 与阱 1 处为零', 'The pull −u′(x): zero at the barrier 1/3 and the well 1');
      meta = `−u′ = ${sgn(d.pull, 3)}`;
    }
    put($('plotTitle'), head);
    put($('plotMeta'), meta);
  }

  /* ---------- readouts: one key line and five rows per card ---------- */
  const tone = (t) => (t > 1e-12 ? 'c' : t < -1e-12 ? 'm' : '');
  function readouts(m) {
    let key = [], rows = [], note = '';
    if (state.scene === 'blind') {
      const b = m.blind, mm = MULTI[b.key];
      key = [L('投影和 c·(w v)', 'Projected sum c·(w v)'), b.zero ? '0' : `${qtext(b.per)} · w = ${num(b.sum, 3)}`, b.zero ? L('对每个 w 都为零', 'zero for every w') : L('随 w 线性变化', 'linear in w')];
      rows = [
        [tone(b.terms[0]), L('Y 项 +1 · w v₁', 'Y part +1 · w v₁'), sgn(b.terms[0], 3)],
        [tone(b.terms[1]), L('弱项 −3 · w v₂', 'Weak part −3 · w v₂'), sgn(b.terms[1], 3)],
        [`${tone(b.terms[2])} wide`, L('色项 +2 · w v₃', 'Color part +2 · w v₃'), sgn(b.terms[2], 3)],
        ['v wide', L('每单位权重 c·v（精确分数）', 'Per unit weight c·v (exact fractions)'), `${qsum(mm.parts)} = ${qtext(mm.per)}`],
        ['wide', L('多重态与权重', 'Multiplet and weight'), `${L(mm.name[0], mm.name[1])} ${vtext(mm.v)} · w = ${num(b.w, 2)}`]
      ];
      note = b.zero ? L('三个分量用同一个 w 放缩，所以和等于 w·(c·v)，而 c·v = 0。', 'The three components are scaled by the same w, so the sum is w·(c·v), and c·v = 0.')
        : L('轻场斜率不是共同阈值下的完整多重态：c·b = −2/5，和随 w 线性下降。', 'The light slope is not a complete multiplet at a common threshold: c·b = −2/5, and the sum falls linearly with w.');
    } else if (state.scene === 'split') {
      const s = m.split;
      key = [L('留下的位移 ΔC', 'Retained shift ΔC'), num(s.shift, 4), `= ln(m${sub('C')}/m${sub('H')})/(5π)`];
      rows = [
        ['wide', L(`质量比 m${sub('C')}/m${sub('H')}`, `Mass ratio m${sub('C')}/m${sub('H')}`), num(s.ratio, 2)],
        [`${tone(qval(PROJ_H))} wide`, L('只开双重态：斜率投影', 'Doublet alone: slope projection'), `(1, −3, 2)·(3/10, 1/2, 0)/3 = ${qtext(PROJ_H)}`],
        [`${tone(qval(PROJ_C))} wide`, L('三重态：斜率投影', 'Triplet: slope projection'), `(1, −3, 2)·(1/5, 0, 1/2)/3 = ${qsgn(PROJ_C)}`],
        ['', L('中间段 dC/d ln μ', 'dC/d ln μ in between'), `1/(5π) = ${num(SLOPE, 4)}`],
        ['', L('两者都开启后', 'Once both are open'), qtext(qadd(PROJ_H, PROJ_C))]
      ];
      note = L('质量比每乘一个 e，留下的位移就增加 1/(5π) ≈ 0.0637；等质量时位移为零。', 'Each factor e in the mass ratio adds 1/(5π) ≈ 0.0637 to the retained shift; equal masses leave none.');
    } else if (state.scene === 'trace') {
      const tr = m.trace;
      key = [L('三条迹 Y · SU(2) · SU(3)', 'Traces Y · SU(2) · SU(3)'), tr.T.map((t) => num(t, 2)).join(' · '), tr.balanced ? L(`同为 2；L + R = ${vtext(LR)}`, `all equal to 2; L + R = ${vtext(LR)}`) : L(`最大差 ${num(tr.spread, 3)}`, `spread ${num(tr.spread, 3)}`)];
      rows = [
        ['wide', L(`Y 迹 2/5 + 8/5 · W${sub('R')}`, `Y trace 2/5 + 8/5 · W${sub('R')}`), num(tr.T[0], 3)],
        ['wide', L(`弱迹 2 + 0 · W${sub('R')}`, `Weak trace 2 + 0 · W${sub('R')}`), num(tr.T[1], 3)],
        ['wide', L(`色迹 1 + W${sub('R')}`, `Color trace 1 + W${sub('R')}`), num(tr.T[2], 3)],
        ['v', L(`弱减色 W${sub('L')} − W${sub('R')}`, `Weak − color W${sub('L')} − W${sub('R')}`), sgn(tr.weakColor, 3)],
        ['v', L(`超荷减色 3/5·(W${sub('R')} − W${sub('L')})`, `Y − color 3/5·(W${sub('R')} − W${sub('L')})`), sgn(tr.yColor, 3)]
      ];
      note = tr.balanced ? L('右手迹权等于左手迹权：两道配平方程同时为零，三条迹同为 2。', 'The right-handed weight equals the left-handed one: both balance equations vanish and all three traces equal 2.')
        : L('两道配平方程都不为零：没有任何别的右手迹权能让三条迹相等。', 'Neither balance equation vanishes: no other right-handed weight makes the three traces equal.');
    } else {
      const d = m.depth, t = depthText(d);
      const where = { well0: L('停在阱 x = 0', 'rests in the well x = 0'), well1: L('停在阱 x = 1', 'rests in the well x = 1'), top: L('停在势垒顶（不稳定）', 'balanced on the barrier top (unstable)'), to0: L('滚向阱 x = 0', 'rolls to the well x = 0'), to1: L('滚向阱 x = 1', 'rolls to the well x = 1') }[d.basin];
      key = [L('势能 u(x) = x(x − 1)²', 'Potential u(x) = x(x − 1)²'), t.u, `U₀ = (m${sub('H')}²v²/8)·u = ${sci(d.U)} GeV⁴`];
      rows = [
        ['wide', L('场 x = 2s/v²', 'Field x = 2s/v²'), t.x],
        ['wide', L('径向场 r = v√x', 'Radial field r = v√x'), `${num(d.r, 2)} GeV`],
        [`${tone(d.slope)} wide`, L('斜率 u′ = (x − 1)(3x − 1)', 'Slope u′ = (x − 1)(3x − 1)'), sgn(d.slope, 4)],
        ['wide', L('探针去向', 'Where the probe goes'), where],
        ['v wide', L('势垒（精确）', 'Barrier (exact)'), `x = ${qtext(BAR_X)}, u = ${qtext(BAR_U)} · ${sci(SCALE * qval(BAR_U))} GeV⁴`]
      ];
      note = state.sm ? L('对照的标准模型树级势 (x − 1)² 在 x = 1 有同样的曲率 2，但在 x = 0 处高 1：那里不是第二个阱。', 'The Standard Model tree potential (x − 1)² for comparison has the same curvature 2 at x = 1 but stands at 1 at x = 0: there is no second well.')
        : L('两阱同深为 0；u′ = (x − 1)(3x − 1) 的两个零点给出势垒 x = 1/3 与阱 x = 1。', 'Both wells sit at depth 0; the zeros of u′ = (x − 1)(3x − 1) give the barrier x = 1/3 and the well x = 1.');
    }
    put($('roKeyL'), key[0]); put($('roKey'), key[1]); put($('roKeySub'), key[2]);
    rows.forEach(([cls, dt, dd], i) => {
      const row = $(`roRow${i + 1}`);
      if (row.className !== cls) row.className = cls;
      put($(`roL${i + 1}`), dt); put($(`roV${i + 1}`), dd);
    });
    put($('roNote'), note);
    put($('scenePill'), L(SCENES[state.scene].pill[0], SCENES[state.scene].pill[1]));
    const pill = { blind: `c·(w v) = ${sumText(m.blind)}`, split: `ΔC = ${num(m.split.shift, 3)}`, trace: m.trace.T.map((t) => num(t, 2)).join(' · '), depth: `u = ${depthText(m.depth).u}` }[state.scene];
    put($('keyPill'), pill);
    put($('ctlAside'), SCENES[state.scene].sec);
    put($('hint'), L(SCENES[state.scene].hint[0], SCENES[state.scene].hint[1]));
  }

  const paint = kit.painter(() => {
    const m = model();
    hud(m);
    TRV.hudFit();   // the title may stack under the scene button: measure the room after that
    drawStage(m);
    drawStrip(m);
    readouts(m);
  }, [stage, plotCv]);

  /* ---------- the rail: one quantity per card ---------- */
  const railText = (t) => ({
    blind: () => `w = ${num(t, 2)} <small>/ ${WMAX}</small>`,
    split: () => `m${sub('C')}/m${sub('H')} = ${num(Math.exp(t), 1)} <small>/ 100</small>`,
    trace: () => `W${sub('R')} = ${num(t, 2)} <small>/ 2</small>`,
    depth: () => `x = ${num(t, 3)} <small>/ 1.5</small>`
  })[state.scene]();
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'),
    max: RAILS.blind.max, t: state.at.blind, rate: RAILS.blind.rate, step: RAILS.blind.step,
    format: railText,
    onChange: (t) => { state.at[state.scene] = t; syncField(); paint(); }
  });
  function setScene(scene) {
    state.scene = scene;
    for (const grp of document.querySelectorAll('#ctlPanel .grp')) { const hide = grp.dataset.scene !== scene; if (grp.hidden !== hide) grp.hidden = hide; }
    const r = RAILS[scene];
    clock.rate = r.rate;
    clock.step = r.step;
    clock.setMax(r.max, true);
    clock.set(Math.min(state.at[scene], r.max), true);
    state.at[scene] = clock.t;
    syncField();
  }

  /* ---------- the dials on the right: each moves the rail of its card ---------- */
  const fromDial = (v) => { stopBootPlay(); clock.pause(); clock.set(v); };
  const FIELDS = {
    blind: kit.field($('fW'), { fmt: () => num(state.at.blind, 2), onInput: fromDial }),
    split: kit.field($('fEll'), { fmt: () => L(`质量比 ${num(Math.exp(state.at.split), 1)}`, `mass ratio ${num(Math.exp(state.at.split), 1)}`), onInput: fromDial }),
    trace: kit.field($('fWR'), { fmt: () => num(state.at.trace, 2), onInput: fromDial }),
    depth: kit.field($('fX'), { fmt: () => num(state.at.depth, 3), onInput: fromDial })
  };
  function syncField() { const f = FIELDS[state.scene]; if (f) f.set(state.at[state.scene]); }
  function setMulti(k) { state.multi = k; multiChips.set(k, true); paint(); }
  const multiChips = kit.chips($('multiChips'), 'multi', (v) => { if (v) setMulti(v); });
  const smChips = kit.chips($('smChips'), 'sm', (v) => { state.sm = v === 'on'; paint(); });
  $('stageAct').addEventListener('click', (ev) => {
    if (state.scene === 'blind') setMulti(MULTI_ORDER[(MULTI_ORDER.indexOf(state.multi) + 1) % MULTI_ORDER.length]);
    else if (state.scene === 'depth') { state.sm = !state.sm; smChips.set(state.sm ? 'on' : 'off', true); paint(); }
    if (ev.detail > 0) { if (!stage.hasAttribute('tabindex')) stage.setAttribute('tabindex', '-1'); stage.focus({ preventScroll: true }); }   // Space then plays, as after a card
  });
  $('rew').addEventListener('click', () => { stopBootPlay(); clock.pause(); clock.set(0); });

  /* ---------- direct manipulation: drag the amber mark (vertical on the bar cards, along the axis on the curves) ---------- */
  let dragging = false;
  function valueAt(ev) {
    if (!view) return NaN;
    const b = cv.getBoundingClientRect(), px = ev.clientX - b.left, py = ev.clientY - b.top;
    if (state.scene === 'blind') return view.invY(py) / blindAt(1, state.multi).k2;
    if (state.scene === 'trace') return view.invY(py) - qval(LV[2]);   // the color trace is 1 + W_R
    return view.invX(px);
  }
  const dragTo = (ev) => { const v = valueAt(ev); if (Number.isFinite(v)) clock.set(clamp(v, 0, clock.max)); };
  cv.addEventListener('pointerdown', (ev) => {
    if (TRV.still) return;
    dragging = true;
    try { cv.setPointerCapture(ev.pointerId); } catch (e) { /* synthetic events */ }
    stopBootPlay(); clock.pause(); dragTo(ev);
  });
  cv.addEventListener('pointermove', (ev) => { if (dragging) dragTo(ev); });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(type, () => { dragging = false; });

  /* ---------- cards: the frame a still shows; inside a chapter the sweep starts once its stage is in view ---------- */
  let booting = true, bootIO = null;
  function stopBootPlay() { if (bootIO) { bootIO.disconnect(); bootIO = null; } }
  function bootPlay() {
    if (TRV.still) return;
    if (!TRV.embed || !window.IntersectionObserver) { clock.play(); return; }
    bootIO = new IntersectionObserver((entries) => {
      if (entries[entries.length - 1].intersectionRatio >= 0.5) { stopBootPlay(); clock.play(); }
    }, { threshold: [0, 0.5, 1] });
    bootIO.observe(stage);
  }
  function applyPreset(id) {
    const p = PRESETS[id];
    stopBootPlay(); clock.pause();
    if (p.multi) { state.multi = p.multi; multiChips.set(p.multi, true); }
    if (p.scene === 'depth') { state.sm = false; smChips.set('off', true); }
    state.at[p.scene] = p.at;
    setScene(p.scene);
    const still = p.still === 'end' ? RAILS[p.scene].max : p.still;
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the whole page show the telling frame;
    // inside a chapter a sweeping card starts once the reader has scrolled it into view; a click plays at once
    if (TRV.still || (booting && !TRV.embed && p.play)) clock.set(still != null ? still : p.at);
    else { clock.set(p.at); if (p.play) { if (booting) bootPlay(); else clock.play(); } }
    paint();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset, idle: IDLE });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));
  if (TRV.still) stage.classList.add('still');

  /* ---------- probe for the browser suite (read-only), cover, start ---------- */
  const handleOf = (t) => {
    if (state.scene === 'blind') return [2, blindAt(t, state.multi).run[1]];
    if (state.scene === 'trace') return [3, traceAt(t).T[2]];
    if (state.scene === 'split') return [t, shiftAt(t, t)];
    return [t, u(t)];
  };
  window.GB_DEBUG = {
    get state() {
      const m = model(), b = m.blind, s = m.split, tr = m.trace, d = m.depth;
      return {
        scene: state.scene, card: cards.current, t: clock.t, max: clock.max, step: clock.step, playing: clock.playing,
        blind: { multi: b.key, v: b.v, w: b.w, terms: b.terms, running: b.run, perUnit: b.per.slice(), sum: b.sum, zero: b.zero },
        split: { ell: s.ell, ratio: s.ratio, shift: s.shift, slope: SLOPE, projDoublet: PROJ_H.slice(), projTriplet: PROJ_C.slice() },
        trace: { WL: tr.WL, WR: tr.WR, left: tr.Lp, right: tr.Rp, traces: tr.T, sumLR: LR.map((q) => q.slice()), weakColor: tr.weakColor, yColor: tr.yColor, spread: tr.spread, balanced: tr.balanced },
        depth: { x: d.x, u: d.u, slope: d.slope, U: d.U, r: d.r, basin: d.basin, scale: SCALE, barrier: { x: BAR_X.slice(), u: BAR_U.slice() }, sm: state.sm },
        hud: `${$('hudBig').textContent} | ${$('hudSub').textContent}`,
        action: $('hudTr').hidden ? null : $('stageAct').textContent
      };
    },
    seek(t) { stopBootPlay(); clock.pause(); clock.set(t); },
    /** Viewport coordinates of the amber mark of the current card at rail value t (null before the first frame). */
    at(t) { if (!view) return null; const b = cv.getBoundingClientRect(), [x, y] = handleOf(t); return [b.left + view.X(x), b.top + view.Y(y)]; },
    /** The values the stage draws at the abscissae xs: ΔC(μ) on the split card, u(x) on the depth card. */
    curve(xs) { return xs.map((x) => (state.scene === 'split' ? shiftAt(x, state.at.split) : u(x))); }
  };
  window.TRV_THUMB = () => { stopBootPlay(); clock.pause(); state.multi = 'charged'; multiChips.set('charged', true); state.at.blind = 1.6; setScene('blind'); paint.now(); };
  cards.pick(cards.initial('blind-threshold'));   // a chapter cites a card: ::: {.viz src="gauge-balance" preset="trace-balance"}
  booting = false;
  paint();
})();
