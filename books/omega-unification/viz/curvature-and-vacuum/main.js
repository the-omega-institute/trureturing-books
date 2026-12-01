/* OMEGA//CURVATURE · 铰链曲率与真空抵消
   Two scenes on one two-dimensional stage (kit.plot), one per chapter:
     hinge   chapter 10. The normal section of one triangular hinge of the equilateral four-simplex complex: q wedges
             of the dihedral angle θ = arccos(1/4), laid anticlockwise from the ray pointing right. What is left of the
             full turn is the deficit 2π − qθ: a gap (cyan) when positive, an overlap (magenta, drawn on a second,
             outer layer) when negative. The rail runs the valence q from 3 to 7; between whole numbers it only draws
             the next wedge on its way in.
     vacuum  chapter 11. The four-layer stencil: net polarization weights (−1, 3, −3, 1), unit multiplicity D = 1, at
             the squared masses 0, μ², 2μ², 3μ²; at the dimensionless proper time X = a t layer k contributes
             g_k exp(−kX) to the heat trace. Left: the four signed bars, their X = 0 outlines and the running sum;
             right: the net heat trace H(X) = −(1 − e^{−X})³, evaluated as expm1(−X)³ (no cancellation near 0),
             with the bound −X³. The rail runs X from 0 to 3.
   window.OCV_DEBUG lets the browser suite read the state. Method: skills/book-viz/SKILL.md. */
(() => {
  'use strict';
  const { kit, L } = TRV, { fix, sgn } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const TAU = 2 * Math.PI, DEG = 180 / Math.PI;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const cv = $('cv'), stage = $('stage'), handle = $('stageHandle');

  /* ---------- chapter 10: q wedges of the dihedral angle round one hinge ---------- */
  const THETA = Math.acos(0.25);           // dihedral angle of the equilateral four-simplex along a triangle
  const Q0 = 3, Q1 = 7;                     // the valences on the rail
  const QFLAT = TAU / THETA;                // 4.7668…: the valence a flat hinge would need (not a whole number)
  const deficit = (q) => TAU - q * THETA;
  /** The wedges of valence q (the last one partial when q is not whole), the swept angle and the deficit. */
  function hinge(q) {
    const sweep = q * THETA, d = TAU - sweep, wedges = [];
    for (let k = 0; k < Math.ceil(q - 1e-9); k++) wedges.push([k * THETA, Math.min((k + 1) * THETA, sweep)]);
    return { q, sweep, d, wedges, whole: Math.abs(q - Math.round(q)) < 1e-9, kind: d > 1e-12 ? 'gap' : d < -1e-12 ? 'overlap' : 'flat' };
  }

  /* ---------- chapter 11: the four-layer stencil ---------- */
  const W4 = [-1, 3, -3, 1];                // net polarization weights (D = 1) at the squared masses k μ², k = 0…3
  const XMAX = 3;
  /** Each layer's heat contribution g_k e^{−kX}, the running sums, and the net −(1 − e^{−X})³. */
  function stencil(X) {
    const layers = W4.map((w, k) => w * Math.exp(-k * X)), partial = [];
    let s = 0;
    for (const v of layers) { s += v; partial.push(s); }
    const e = Math.expm1(-X);                // e^{−X} − 1, accurate near X = 0
    return { X, layers, partial, net: e * e * e, naive: s };
  }
  /** Σ g_k kⁿ for n = 0…3: the mass moments of the weights (0, 0, 0, 6). */
  const MOMENTS = [0, 1, 2, 3].map((n) => W4.reduce((a, w, k) => a + w * k ** n, 0));

  /* ---------- numbers in words ---------- */
  const fdeg = (r, d = 2) => `${fix(r * DEG, d)}°`;
  const sdeg = (r, d = 2) => `${sgn(r * DEG, d)}°`;
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  /** d decimals, or a power of ten for tiny values; a true minus. */
  function num(v, d = 4) {
    if (v === 0) return '0';
    if (Math.abs(v) >= 10 ** -d) return fix(v, d);
    const [m, e] = v.toExponential(3).split('e');
    return `${m.replace('-', '−')} × 10${String(Number(e)).replace(/./g, (c) => SUP[c])}`;
  }
  const snum = (v, d = 4) => (v > 0 ? '+' : '') + num(v, d);

  /* ---------- the rail: the valence q on the hinge cards, X on the heat cards ---------- */
  const RAILS = { hinge: { max: Q1 - Q0, rate: 0.5, step: 1 }, vacuum: { max: XMAX, rate: 0.5, step: 0.25 } };
  const state = { scene: 'hinge', at: { hinge: 2, vacuum: 1 } };
  const qOf = (t) => Q0 + t;

  const paint = kit.painter(draw, [stage, $('plot')]);
  let stopAt = null;   // a card that plays parks on its still frame
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'),
    max: RAILS.hinge.max, t: state.at.hinge, rate: RAILS.hinge.rate, step: RAILS.hinge.step,
    format: (t, max) => (state.scene === 'hinge' ? `q ${fix(Q0 + t, 2)} <small>/ ${Q1}</small>` : `X ${fix(t, 2)} <small>/ ${fix(max, 0)}</small>`),
    onChange: (t, c) => {
      if (stopAt != null && c.playing && t >= stopAt - 1e-9) {
        const s = stopAt;
        stopAt = null;
        if (boot === 'running') boot = 'done';
        c.pause();
        c.set(s);
        return;
      }
      if (!c.playing) stopAt = null;
      state.at[state.scene] = t;
      paint();
    }
  });
  function setScene(scene) {
    clock.pause();
    state.scene = scene;
    const r = RAILS[scene];
    clock.rate = r.rate;
    clock.step = r.step;
    clock.setMax(r.max, true);
    clock.set(state.at[scene], true);
    for (const el of document.querySelectorAll('#ctlPanel .grp')) el.hidden = el.dataset.scene !== scene;
    $('ctlAside').textContent = scene === 'hinge' ? 'q' : 'X';
  }

  /* a card that plays inside a book starts once its stage is half in view and parks on its still frame when it
     leaves; the first touch of the reader ends this for good (kit.autoplay keeps its observer: this one is dropped) */
  let bootIO = null, boot = 'none';   // boot: none | armed | running | done | stopped (read by the browser suite)
  function bootAutoplay(from, to) {
    if (TRV.still || !window.IntersectionObserver) return;
    let started = false;
    boot = 'armed';
    bootIO = new IntersectionObserver((entries) => {
      const seen = entries[entries.length - 1].intersectionRatio >= 0.5;
      if (seen && !started) { started = true; boot = 'running'; clock.set(from); stopAt = to; clock.play(); }
      else if (!seen && clock.playing) { clock.pause(); clock.set(to); boot = 'done'; }
    }, { threshold: [0, 0.5, 1] });
    bootIO.observe(stage);
  }
  function stopBootPlay() { if (bootIO) { bootIO.disconnect(); bootIO = null; if (boot !== 'done') boot = 'stopped'; } }
  $('play').addEventListener('click', () => { stopBootPlay(); stopAt = null; }, true);
  $('rew').addEventListener('click', () => { stopBootPlay(); cancelSnap(); clock.pause(); clock.set(0); });
  $('now').addEventListener('input', () => { stopBootPlay(); cancelSnap(); cards.mark(null); });
  document.addEventListener('keydown', (ev) => { if ([' ', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) stopBootPlay(); }, true);

  /** The reader takes over: no card is marked, the clock stops, a card's playback is forgotten. */
  function leave() { stopBootPlay(); stopAt = null; cards.mark(null); clock.pause(); }

  /* a hinge released between two whole valences settles on the nearer one; the chips swing to theirs */
  let snapT = null;
  function cancelSnap() { if (snapT) { snapT.cancel(); snapT = null; } }
  function glide(t1, ms) {
    const t0 = clock.t;
    cancelSnap();
    if (Math.abs(t1 - t0) < 1e-12) { clock.set(t1); return; }
    snapT = kit.tween(ms, (e) => clock.set(e >= 1 ? t1 : t0 + (t1 - t0) * e), () => { snapT = null; });
  }
  const snapHinge = () => { if (state.scene === 'hinge') glide(Math.round(clock.t), 220); };

  /* ---------- drawing helpers ---------- */
  const pol = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
  function arcPts(r, a0, a1) {
    const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 0.03)), out = [];
    for (let i = 0; i <= n; i++) out.push(pol(r, a0 + ((a1 - a0) * i) / n));
    return out;
  }
  /** An annular sector between radii r0 < r1 (r0 = 0: a pie slice) from angle a0 to a1. */
  const sector = (r0, r1, a0, a1) => (r0 > 0 ? [...arcPts(r1, a0, a1), ...arcPts(r0, a1, a0)] : [[0, 0], ...arcPts(r1, a0, a1)]);
  /** A canvas label kept inside the plot box (the cover is wordless). */
  function tag(g, x, y, str, color, o = {}) {
    if (TRV.thumbMode) return;
    const size = o.size || 11, ctx = g.ctx;
    ctx.font = `${size}px ${o.face === 'body' ? TRV.fonts.body : TRV.fonts.data}`;
    const w = ctx.measureText(str.replace(/[_^]\{([^{}]*)\}/g, '$1')).width;
    const align = o.align || 'center';
    let left = g.X(x) + (o.dx || 0) - (align === 'left' ? 0 : align === 'right' ? w : w / 2);
    left = clamp(left, g.pl + 2, Math.max(g.pl + 2, g.pl + g.iw - w - 2));
    const mid = clamp(g.Y(y) + (o.dy || 0), g.pt + size * 0.6, g.pt + g.ih - size * 0.6);
    g.text(g.invX(left), g.invY(mid), str, color, { align: 'left', size, face: o.face });
  }
  /** A heading above a plot box, in the pad: the long form where it fits, else the short one. */
  function heading(g, long, short) {
    if (TRV.thumbMode) return;
    g.ctx.font = `10.5px ${TRV.fonts.body}`;
    const str = g.ctx.measureText(long.replace(/[_^]\{([^{}]*)\}/g, '$1')).width <= g.iw + 24 ? long : short;
    g.text(g.x0, g.y1, str, P.dim, { align: 'left', size: 10.5, face: 'body', dy: -10, dx: -24 });
  }

  /* ---------- the stage ---------- */
  let frame = { scene: null };
  /** Room the title block (top) and the legend (bottom) take from the stage; kept at its largest for one layout, so
      the drawing does not jump while a readout in the title changes length. */
  const room = { key: '', top: 0, bottom: 0 };
  function hudRoom(W, H) {
    if (TRV.thumbMode) return { top: 18, bottom: 18 };
    const sb = stage.getBoundingClientRect(), tl = $('hudTl').getBoundingClientRect(), bl = $('legend').getBoundingClientRect();
    const top = Math.max(18, tl.height ? tl.bottom - sb.top + 8 : 18), bottom = Math.max(16, bl.height ? sb.bottom - bl.top + 6 : 16);
    const key = [state.scene, document.documentElement.dataset.lang, Math.round(W), Math.round(H)].join('|');
    if (key !== room.key) Object.assign(room, { key, top, bottom });
    else { room.top = Math.max(room.top, top); room.bottom = Math.max(room.bottom, bottom); }
    return room;
  }

  const RIM = 1, IN = 1.1, OUT = 1.3;       // the first layer, and the outer layer for what runs past 360°
  function drawHinge(W, H, rm) {
    const h = hinge(qOf(clock.t)), thumb = !!TRV.thumbMode, k = thumb ? 2 : 1, over = Math.max(0, h.sweep - TAU);
    const g = kit.plot(cv, { x: [-1.55, 1.55], y: [-1.55, 1.55], equal: true, pad: [14, 14, rm.top, rm.bottom] });
    const onFirst = (a0, a1) => (a0 < TAU ? [a0, Math.min(a1, TAU)] : null);
    const onOuter = (a0, a1) => (a1 > TAU ? [Math.max(a0, TAU) - TAU, a1 - TAU] : null);
    g.line(arcPts(RIM, 0, TAU), P.lineHot, { width: 1 });                                   // the full turn
    for (const [a0, a1] of h.wedges) {                                                       // the simplices
      const f = onFirst(a0, a1), o = onOuter(a0, a1);
      if (f) g.poly(sector(0, RIM, f[0], f[1]), P.violet, { alpha: thumb ? 0.32 : 0.2 });
      if (o) g.poly(sector(IN, OUT, o[0], o[1]), P.violet, { alpha: thumb ? 0.38 : 0.28 });
    }
    if (h.kind === 'gap') g.poly(sector(0, RIM, h.sweep, TAU), P.cyan, { alpha: thumb ? 0.32 : 0.2, stroke: P.cyan, strokeAlpha: 0.95, width: 1.6 * k, dash: [5, 4] });
    if (over > 0) {   // covered twice: the outer layer lies on the first wedges
      g.poly(sector(IN, OUT, 0, over), P.magenta, { alpha: thumb ? 0.6 : 0.45, stroke: P.magenta, strokeAlpha: 0.95, width: 1.4 * k });
      g.poly(sector(0, RIM, 0, over), P.magenta, { alpha: 0.14, stroke: P.magenta, strokeAlpha: 0.85, width: 1.2 * k, dash: [4, 3] });
    }
    g.line([[0, 0], [1.5, 0]], P.ink, { width: 1.1 * k, dash: [6, 4], alpha: 0.7 });          // 0° = 360°: where a flat hinge closes
    const face = (a, color, w, s) => {
      if (a <= TAU) g.line([[0, 0], pol(RIM, a)], color, Object.assign({ width: w }, s));
      else g.line([pol(IN, a - TAU), pol(OUT, a - TAU)], color, Object.assign({ width: w }, s));
    };
    for (let i = 0; i * THETA < h.sweep - 1e-9; i++) face(i * THETA, P.violet, 1.5 * k);
    // the two whole valences on either side of flat: four fall short, five run past
    g.line(arcPts(1.035, 4 * THETA, TAU), P.cyan, { width: 2 * k, dash: [3, 3] });
    g.line(arcPts(1.035, 0, 5 * THETA - TAU), P.magenta, { width: 2 * k, dash: [3, 3] });
    // the wedge being placed, and its leading face
    const [l0, l1] = h.wedges[h.wedges.length - 1], lf = onFirst(l0, l1), lo = onOuter(l0, l1);
    if (lf) g.poly(sector(0, RIM, lf[0], lf[1]), P.amber, { alpha: 0.07, stroke: P.amber, strokeAlpha: 0.9, width: 1.5 * k });
    if (lo) g.poly(sector(IN, OUT, lo[0], lo[1]), P.amber, { alpha: 0.1, stroke: P.amber, strokeAlpha: 0.9, width: 1.5 * k });
    face(h.sweep, P.amber, 2.6 * k, { glow: 10 });
    g.line(arcPts(0.24, 0, THETA), P.violet, { width: 1.4 * k });
    g.dot(0, 0, P.violet, 4.5 * k, { glow: 8 });                                             // the hinge, seen end on
    // labels
    tag(g, ...pol(0.36, THETA / 2), 'θ', P.violet, { size: 13 });
    tag(g, 0, -0.15, L('铰链', 'hinge'), P.dim, { size: 10, face: 'body' });
    h.wedges.forEach(([a0, a1], i) => {
      const f = onFirst(a0, a1), o = onOuter(a0, a1);
      if (f && f[1] - f[0] > 0.3 && (f[0] + f[1]) / 2 > over) tag(g, ...pol(0.86, (f[0] + f[1]) / 2), String(i + 1), P.ink, { size: 11 });
      else if (!f && o && o[1] - o[0] > 0.3) tag(g, ...pol((IN + OUT) / 2, (o[0] + o[1]) / 2), String(i + 1), P.ink, { size: 10.5 });
    });
    if (h.kind === 'gap') {
      const wide = TAU - h.sweep > 0.45, [x, y] = pol(wide ? 0.62 : 1.24, (h.sweep + TAU) / 2);
      tag(g, x, y, L('缺口', 'gap'), P.cyan, { dy: -7, size: 11, face: 'body' });
      tag(g, x, y, sdeg(h.d), P.cyan, { dy: 7, size: 12 });
    } else if (over > 0) {
      const [x, y] = pol(0.74, over / 2);   // in the part of the first layer that is covered twice
      tag(g, x, y, L('重叠', 'overlap'), P.magenta, { dy: -7, size: 11, face: 'body' });
      tag(g, x, y, sdeg(h.d), P.magenta, { dy: 7, size: 12 });
    }
    if (!(h.whole && Math.round(h.q) === 4)) tag(g, ...pol(1.17, (4 * THETA + TAU) / 2), `4θ: ${sdeg(deficit(4))}`, P.cyan, { align: 'left', size: 10.5 });
    if (h.q <= QFLAT) tag(g, ...pol(1.2, 0.44), `5θ: ${sdeg(deficit(5))}`, P.magenta, { align: 'left', size: 10.5 });
    const tip = h.sweep <= TAU ? pol(RIM, h.sweep) : pol((IN + OUT) / 2, h.sweep - TAU);
    frame = { scene: 'hinge', g, h, anchor: [g.X(tip[0]), g.Y(tip[1])] };
  }

  function drawVacuum(W, H, rm) {
    const X = clock.t, s = stencil(X), thumb = !!TRV.thumbMode, k = thumb ? 2 : 1;
    const x0 = 14, x1 = W - 14, y0 = rm.top, y1 = H - rm.bottom, pw = x1 - x0, ph = y1 - y0;
    let bars, net;
    if (pw >= 0.9 * ph) { const m = x0 + pw * 0.57; bars = [x0, y0, m - 12, y1]; net = [m + 12, y0, x1, y1]; }
    else { const m = y0 + ph * 0.56; bars = [x0, y0, x1, m - 10]; net = [x0, m + 10, x1, y1]; }
    const pad = (r) => [r[0] + (thumb ? 6 : 34), W - r[2], r[1] + (thumb ? 6 : 18), H - r[3] + (thumb ? 6 : 20)];

    // left: the four signed layers at their squared masses, their X = 0 outlines and the running sum
    const gB = kit.plot(cv, { x: [-0.6, 3.62], y: [-3.35, 3.35], pad: pad(bars) });
    if (!thumb) gB.axes({ yTicks: [[-3, '−3'], [-1, '−1'], [0, '0'], [1, '1'], [3, '3']], xTicks: [[0, '0'], [1, 'μ²'], [2, '2μ²'], [3, '3μ²']] });
    gB.hline(0, P.ink, { alpha: 0.55 });
    heading(gB, L('四层 g_{k}e^{−kX}，按平方质量', 'Layers g_{k}e^{−kX} by squared mass'), 'g_{k}e^{−kX}');
    s.layers.forEach((v, i) => {
      const c = W4[i] > 0 ? P.cyan : P.magenta;
      gB.rect(i - 0.28, 0, i + 0.28, W4[i], c, { fill: false, stroke: c, strokeAlpha: 0.5, width: 1, dash: [3, 3] });   // X = 0
      gB.rect(i - 0.28, 0, i + 0.28, v, c, { alpha: thumb ? 0.7 : 0.55, stroke: c, strokeAlpha: 0.95, width: 1.2 * k });
      tag(gB, i, v, sgn(v, 3), c, { dy: v >= 0 ? -9 : 9, size: 10 });
    });
    const sx = 0.36, path = [[-0.55, 0], [sx, 0]];
    s.partial.forEach((v, i) => { if (i) path.push([i + sx, s.partial[i - 1]]); path.push([i + sx, v]); });
    path.push([3.6, s.net]);
    gB.line(path, P.violet, { width: 2 * k });
    s.partial.forEach((v, i) => { if (i < 3) gB.dot(i + sx, v, P.violet, 3.2 * k); });
    gB.dot(3 + sx, s.net, P.amber, 5 * k, { glow: 12 });
    tag(gB, 3, s.net, `H = ${num(s.net, 4)}`, P.amber, { dy: 15, size: 10.5 });

    // right: the net heat trace against X, with the bound −X³ and the massless layer alone (−1)
    const gN = kit.plot(cv, { x: [0, XMAX], y: [-1.1, 0.14], pad: pad(net), clear: false });
    if (!thumb) gN.axes({ yTicks: [[0, '0'], [-0.5, '−0.5'], [-1, '−1']], xTicks: [[0, '0'], [1, '1'], [2, '2'], [3, 'X = 3']] });
    heading(gN, L('净热迹 H(X) = −(1 − e^{−X})^{3}', 'Net heat trace H(X) = −(1 − e^{−X})^{3}'), L('净热迹 H(X)', 'Net trace H(X)'));
    gN.hline(0, P.ink, { alpha: 0.55 });
    gN.hline(-1, P.dim, { dash: [4, 3] });
    const curve = [], onset = [];
    for (let i = 0; i <= 150; i++) {
      const x = (XMAX * i) / 150, e = Math.expm1(-x);
      curve.push([x, e * e * e]);
      if (x ** 3 <= 1.1) onset.push([x, -(x ** 3)]);
    }
    gN.area(curve, P.magenta, { alpha: 0.14, base: 0 });
    gN.line(onset, P.violet, { width: 1.4 * k, dash: [5, 4] });
    gN.line(curve, P.magenta, { width: 2.4 * k, glow: 6 });
    gN.vline(X, P.amber, { alpha: 0.6 });
    gN.dot(X, s.net, P.amber, 5 * k, { glow: 12 });
    tag(gN, 0.6, -0.216, '−X³', P.violet, { align: 'right', dx: -6, size: 11 });
    tag(gN, 2.3, -0.728, 'H', P.magenta, { dy: 12, size: 12 });
    frame = { scene: 'vacuum', gB, gN, X, anchor: [gB.X(1), gB.Y(s.layers[1])] };
  }

  /* ---------- the strip: what changes along the rail ---------- */
  function stripHinge() {
    const q = qOf(clock.t), dd = (v) => deficit(v) * DEG;
    const g = kit.plot($('plot'), { x: [2.6, 7.4], y: [-205, 170], pad: [46, 14, 10, 20] });
    g.axes({ yTicks: [[-180, '−180°'], [-90, '−90°'], [0, '0°'], [90, '+90°']], xTicks: [3, 4, 5, 6, 7].map((v) => [v, `q = ${v}`]) });
    g.poly([[2.6, 0], [2.6, dd(2.6)], [QFLAT, 0]], P.cyan, { alpha: 0.16 });
    g.poly([[QFLAT, 0], [7.4, dd(7.4)], [7.4, 0]], P.magenta, { alpha: 0.16 });
    g.hline(0, P.ink, { alpha: 0.5 });
    g.line([[2.6, dd(2.6)], [7.4, dd(7.4)]], P.violet, { width: 1.6 });
    g.vline(QFLAT, P.violet, { dash: [3, 3], alpha: 0.85 });
    g.text(QFLAT, 150, `2π/θ ≈ ${fix(QFLAT, 3)}`, P.violet, { align: 'left', dx: 5, size: 10 });
    for (let v = Q0; v <= Q1; v++) {
      const c = v <= 4 ? P.cyan : P.magenta;
      g.dot(v, dd(v), c, 4);
      g.text(v, dd(v), sdeg(deficit(v), 1), c, { align: 'left', dx: 7, dy: dd(v) > 0 ? -8 : 9, size: 10 });
    }
    g.vline(q, P.amber, { alpha: 0.7 });
    g.dot(q, dd(q), P.amber, 5, { glow: 10 });
  }
  function stripVacuum() {
    const X = clock.t, g = kit.plot($('plot'), { x: [0, XMAX], y: [-3.3, 3.3], pad: [34, 14, 10, 20] });
    g.axes({ yTicks: [[-3, '−3'], [-1, '−1'], [0, '0'], [1, '1'], [3, '3']], xTicks: [0, 0.5, 1, 1.5, 2, 2.5, 3].map((v) => [v, v === 3 ? 'X = 3' : fix(v, 1)]) });
    g.hline(0, P.ink, { alpha: 0.5 });
    const names = ['−1', '+3e^{−X}', '−3e^{−2X}', '+e^{−3X}'];
    W4.forEach((w, k) => {
      const pts = [];
      for (let i = 0; i <= 120; i++) { const x = (XMAX * i) / 120; pts.push([x, w * Math.exp(-k * x)]); }
      const c = w > 0 ? P.cyan : P.magenta;
      g.line(pts, c, { width: 1.3, alpha: 0.8 });
      g.text(0, w, names[k], c, { align: 'left', dx: 6, dy: w > 0 ? 8 : -8, size: 10 });
    });
    const net = [];
    for (let i = 0; i <= 120; i++) { const x = (XMAX * i) / 120, e = Math.expm1(-x); net.push([x, e * e * e]); }
    g.line(net, P.magenta, { width: 2.6, glow: 6 });
    g.text(2.4, Math.expm1(-2.4) ** 3, 'H', P.magenta, { align: 'center', dy: 11, size: 11 });
    g.vline(X, P.amber, { alpha: 0.7 });
    const e = Math.expm1(-X);
    g.dot(X, e * e * e, P.amber, 5, { glow: 10 });
  }

  /* ---------- the words: title, legend, pills, readouts, dials ---------- */
  const LEGENDS = {
    hinge: () => [
      ['vi box', `单形楔 θ = arccos(1/4) ≈ ${fdeg(THETA)}`, `simplex wedge θ = arccos(1/4) ≈ ${fdeg(THETA)}`],
      ['cy box', `缺口 2π − 4θ = ${sdeg(deficit(4))}`, `gap 2π − 4θ = ${sdeg(deficit(4))}`],
      ['mg box', `重叠 2π − 5θ = ${sdeg(deficit(5))}`, `overlap 2π − 5θ = ${sdeg(deficit(5))}`],
      ['am', '正在放的楔', 'wedge being placed']
    ],
    vacuum: () => [
      ['cy box', '正层 +3e<sup>−X</sup>、+e<sup>−3X</sup>', 'positive layers +3e<sup>−X</sup>, +e<sup>−3X</sup>'],
      ['mg box', '负层 −1、−3e<sup>−2X</sup>；净热迹 H', 'negative layers −1, −3e<sup>−2X</sup>; net trace H'],
      ['vi', '累加和；下界 −X³', 'running sum; bound −X³'],
      ['am', '当前 X 的 H', 'H at this X']
    ]
  };
  let legendKey = '';
  function writeLegend() {
    if (legendKey === state.scene) return;
    legendKey = state.scene;
    $('legend').innerHTML = LEGENDS[state.scene]().map(([sw, zh, en]) => `<span><i class="sw ${sw}"></i><span class="zh">${zh}</span><span class="en">${en}</span></span>`).join('');
  }
  const ROWS = [1, 2, 3, 4, 5];
  function rows(list) {
    list.forEach(([cls, label, value], i) => {
      $(`roRow${ROWS[i]}`).className = `${cls} wide`;
      $(`roL${ROWS[i]}`).innerHTML = label;
      $(`roV${ROWS[i]}`).innerHTML = value;
    });
  }
  const qChips = kit.chips($('qChips'), 'q', (v) => { leave(); glide(Number(v) - Q0, 380); });
  const fX = kit.field($('xIn'), { out: $('xOut'), fmt: (v) => fix(v, 2), onInput: (v) => { leave(); cancelSnap(); clock.set(v); } });

  function writeHinge() {
    const h = hinge(qOf(clock.t)), qs = h.whole ? fix(h.q, 0) : fix(h.q, 2);
    const word = h.kind === 'gap' ? L('缺口', 'gap') : h.kind === 'overlap' ? L('重叠', 'overlap') : L('平直', 'flat');
    $('hudBig').textContent = L(`铰链 · q = ${qs}`, `HINGE · q = ${qs}`);
    $('hudSub').innerHTML = `<span class="nb">${qs}θ = ${fdeg(h.sweep)}</span> · <span class="nb">2π − ${qs}θ = ${sdeg(h.d)}</span>${L(`（${word}）`, ` (${word})`)}`;
    $('pillA').textContent = `q = ${qs}`;
    $('pillB').textContent = `δ = ${sdeg(h.d)}`;
    $('roKeyL').innerHTML = L('角亏 δ = 2π − qθ', 'Deficit δ = 2π − qθ');
    $('roKey').textContent = `${sdeg(h.d)} = ${sgn(h.d, 5)} rad`;
    $('roKeySub').textContent = !h.whole ? L('两个整数价数之间：下一个楔正在放进来', 'between whole valences: the next wedge is on its way in')
      : h.kind === 'gap' ? L(`${qs} 个楔合不拢一整圈，留下缺口`, `${qs} wedges do not close the turn: a gap is left`)
        : L(`${qs} 个楔越过 360°，压到第一个楔上`, `${qs} wedges run past 360° onto the first one`);
    rows([
      ['v', L('二面角 θ = arccos(1/4)', 'Dihedral angle θ = arccos(1/4)'), `${fdeg(THETA, 4)} = ${fix(THETA, 6)} rad`],
      ['', L('q 个楔合计 qθ', 'q wedges fill qθ'), fdeg(h.sweep, 4)],
      ['v', L('平直所需价数 2π/θ', 'Valence a flat hinge needs, 2π/θ'), `${fix(QFLAT, 5)}${L('，不是整数', ', not a whole number')}`],
      ['c', L('q = 4：缺口', 'q = 4: gap'), sdeg(deficit(4), 4)],
      ['m', L('q = 5：重叠', 'q = 5: overlap'), sdeg(deficit(5), 4)]
    ]);
    $('roNote').textContent = L('只有整数价数 3 到 7 是真实的铰链；2π − qθ 只在 4 与 5 之间变一次号。', 'Only the whole valences 3 to 7 are real hinges; 2π − qθ changes sign once, between 4 and 5.');
    qChips.set(h.whole ? String(Math.round(h.q)) : null, true);
    $('plotTitle').textContent = L('角亏 2π − qθ：只在 q = 4 与 5 之间变号', 'Deficit 2π − qθ: one sign change, between q = 4 and 5');
    $('plotMeta').textContent = `q = ${qs} · ${sdeg(h.d)}`;
  }
  function writeVacuum() {
    const X = clock.t, s = stencil(X), bound = -Math.min(X ** 3, 1);
    $('hudBig').textContent = L(`四层热迹 · X = ${fix(X, 2)}`, `FOUR LAYERS · X = ${fix(X, 2)}`);
    $('hudSub').innerHTML = `<span class="nb">H = −(1 − e<sup>−X</sup>)³ = ${num(s.net, 4)}</span>${X > 0 ? ' <span class="nb">&lt; 0</span>' : L('（四层恰好抵消）', ' (the four layers cancel)')}`;
    $('pillA').textContent = `X = ${fix(X, 2)}`;
    $('pillB').textContent = `H = ${num(s.net, 4)}`;
    $('roKeyL').innerHTML = L('净热迹 H = −(1 − e<sup>−X</sup>)³', 'Net heat trace H = −(1 − e<sup>−X</sup>)³');
    $('roKey').textContent = num(s.net, 6);
    $('roKeySub').textContent = X > 0 ? L('X > 0 时为负；ρ 带前导负号，真空读数为正', 'negative for X > 0; ρ carries a leading minus, so the vacuum reading is positive')
      : L('X = 0：四层恰好抵消', 'X = 0: the four layers cancel exactly');
    rows([
      ['', L('四层 g<sub>k</sub>·exp(−kX)，k = 0…3', 'Layers g<sub>k</sub>·exp(−kX), k = 0…3'), s.layers.map((v) => snum(v, 4)).join(', ')],
      ['v', L('累加和 S<sub>0</sub>…S<sub>3</sub>', 'Running sums S<sub>0</sub>…S<sub>3</sub>'), s.partial.map((v) => snum(v, 4)).join(', ')],
      ['c', L('权重的矩 Σ g<sub>k</sub>kⁿ，n = 0…3', 'Moments Σ g<sub>k</sub>kⁿ, n = 0…3'), MOMENTS.join(', ')],
      ['m', L('夹在 −min(X³, 1) 与 0 之间', 'Between −min(X³, 1) and 0'), `${num(bound, 4)} ≤ ${num(s.net, 4)} ≤ 0`],
      ['', L('真空读数的符号', 'Sign of the vacuum reading'), L('∫ H t⁻³ dt &lt; 0，所以 ρ &gt; 0', '∫ H t⁻³ dt &lt; 0, so ρ &gt; 0')]
    ]);
    $('roNote').textContent = L('净值按 expm1(−X)³ 计算：X = 0 时精确为 0，X 很小时不因四项相减丢失有效数字。', 'The net is evaluated as expm1(−X)³: exactly 0 at X = 0, and without the digits that subtracting four terms would lose at small X.');
    fX.set(Number(X.toFixed(2)));
    $('plotTitle').textContent = L('各层按 exp(−kX) 衰减，四层之和 H 始终不高于 0', 'Each layer decays as exp(−kX); their sum H never rises above 0');
    $('plotMeta').textContent = `H(${fix(X, 2)}) = ${num(s.net, 4)}`;
  }

  function draw() {
    writeLegend();
    if (state.scene === 'hinge') writeHinge(); else writeVacuum();
    const W = cv.clientWidth, H = cv.clientHeight, rm = hudRoom(W, H);
    if (state.scene === 'hinge') { drawHinge(W, H, rm); stripHinge(); } else { drawVacuum(W, H, rm); stripVacuum(); }
    const a = frame.anchor;
    handle.hidden = !!TRV.still || !a;
    if (a) { handle.style.left = `${a[0]}px`; handle.style.top = `${a[1]}px`; }
  }

  /* ---------- direct manipulation: the wedge round the hinge, a bar's height, a point on the net trace ---------- */
  /** The valence whose leading face points at a viewport position, unwrapped next to the current sweep. */
  function qAt(cx, cy) {
    const g = frame.g;
    if (!g || frame.scene !== 'hinge') return null;
    const b = cv.getBoundingClientRect(), x = g.invX(cx - b.left), y = g.invY(cy - b.top);
    if (Math.hypot(x, y) < 0.04) return null;
    let a = Math.atan2(y, x);
    if (a < 0) a += TAU;
    a += TAU * Math.round((qOf(clock.t) * THETA - a) / TAU);
    return clamp(a / THETA, Q0, Q1);
  }
  /** X from a viewport position: on the net trace by its abscissa, on bar k by its height (g_k e^{−kX} = height). */
  function xAt(cx, cy, mode) {
    const b = cv.getBoundingClientRect(), px = cx - b.left, py = cy - b.top;
    if (mode.kind === 'net') return clamp(frame.gN.invX(px), 0, XMAX);
    const w = W4[mode.k], v = frame.gB.invY(py);
    if (Math.sign(v) !== Math.sign(w)) return XMAX;   // dragged through zero: as far as the rail goes
    return clamp(Math.log(Math.abs(w) / Math.abs(v)) / mode.k, 0, XMAX);
  }
  function canvasMode(ev) {
    if (frame.scene === 'hinge') return { kind: 'angle' };
    if (frame.scene !== 'vacuum') return null;
    const b = cv.getBoundingClientRect(), px = ev.clientX - b.left, py = ev.clientY - b.top;
    const inside = (g) => px >= g.pl - 8 && px <= g.pl + g.iw + 8 && py >= g.pt - 8 && py <= g.pt + g.ih + 8;
    if (inside(frame.gN)) return { kind: 'net' };
    if (inside(frame.gB)) {
      const k = Math.round(frame.gB.invX(px));
      if (k >= 1 && k < W4.length) return { kind: 'bar', k };
    }
    return null;
  }
  let drag = null;
  function startDrag(ev, el, mode) {
    if (ev.button !== 0 || TRV.still || !mode) return;
    ev.preventDefault();
    ev.stopPropagation();
    leave();
    cancelSnap();
    const rect = cv.getBoundingClientRect();
    const offsetX = el === handle ? rect.left + frame.anchor[0] - ev.clientX : 0;
    const offsetY = el === handle ? rect.top + frame.anchor[1] - ev.clientY : 0;
    drag = { id: ev.pointerId, el, offsetX, offsetY, ...mode };
    try { el.setPointerCapture(ev.pointerId); } catch (e) { /* a synthetic event carries no capturable pointer */ }
    el.classList.add('dragging');
    if (el === cv) moveDrag(ev);
  }
  function moveDrag(ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    const x = ev.clientX + drag.offsetX, y = ev.clientY + drag.offsetY;
    if (drag.kind === 'angle') { const q = qAt(x, y); if (q != null) clock.set(q - Q0); }
    else clock.set(xAt(x, y, drag));
  }
  function endDrag(ev) {
    if (!drag || (ev && ev.pointerId !== drag.id)) return;
    const { el, kind } = drag;
    drag = null;
    el.classList.remove('dragging');
    if (kind === 'angle') snapHinge();
  }
  cv.addEventListener('pointerdown', (ev) => startDrag(ev, cv, canvasMode(ev)));
  handle.addEventListener('pointerdown', (ev) => startDrag(ev, handle, frame.scene === 'hinge' ? { kind: 'angle' } : { kind: 'bar', k: 1 }));
  for (const el of [cv, handle]) {
    el.addEventListener('pointermove', moveDrag);
    el.addEventListener('pointerup', (ev) => { try { if (el.hasPointerCapture(ev.pointerId)) el.releasePointerCapture(ev.pointerId); } catch (e) { /* not captured */ } endDrag(ev); });
    el.addEventListener('pointercancel', endDrag);
    el.addEventListener('lostpointercapture', endDrag);
  }
  // the ring answers the arrow keys: one whole valence, or 0.25 in X (up raises the bar, so X falls)
  handle.addEventListener('keydown', (ev) => {
    const key = ev.key;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(key)) return;
    ev.preventDefault();
    ev.stopPropagation();
    leave();
    cancelSnap();
    if (key === 'Home') clock.set(0);
    else if (key === 'End') clock.set(clock.max);
    else {
      const up = key === 'ArrowRight' || key === 'ArrowUp';
      clock.stepBy(state.scene === 'vacuum' && (key === 'ArrowUp' || key === 'ArrowDown') ? (up ? -1 : 1) : up ? 1 : -1);
    }
  });

  /* ---------- experiment cards: a scene, a frame, whether it plays, and the frame its still shows ---------- */
  const PRESETS = {
    'hinge-gap': { scene: 'hinge', still: 1 },
    'hinge-deficit': { scene: 'hinge', play: true, from: 1, still: 2 },
    'vacuum-cancel': { scene: 'vacuum', still: 0 },
    'vacuum-stencil': { scene: 'vacuum', play: true, from: 0, still: 1 }
  };
  const NOTES = {
    'hinge-gap': ['四个单形各占一个紫色楔 θ = arccos(1/4) ≈ 75.52°，合计 302.09°；到 360° 还差青色缺口 2π − 4θ = +57.91°，角亏为正。',
      'Four simplices, one violet wedge θ = arccos(1/4) ≈ 75.52° each, fill 302.09°; the cyan gap left before 360° is 2π − 4θ = +57.91°, a positive deficit.'],
    'hinge-deficit': ['琥珀色的第五个楔转进来：补满 57.91° 的青色缺口后越过 360°，在外圈压住第一个楔 17.61°，2π − 5θ = −17.61°，角亏为负。平直要 q = 2π/θ ≈ 4.767，没有整数取到它。',
      'The amber fifth wedge swings in: it fills the cyan 57.91° gap, runs past 360° and lies 17.61° over the first wedge on the outer layer, so 2π − 5θ = −17.61°, a negative deficit. Flat would need q = 2π/θ ≈ 4.767, which no whole number reaches.'],
    'vacuum-cancel': ['X = 0：平方质量 0、μ²、2μ²、3μ² 上的四层 −1、+3、−3、+1 恰好抵消，紫色累加和 −1、2、−1、0 回到零；权重的 0、1、2 阶矩为零，3 阶矩为 6。',
      'X = 0: the four layers −1, +3, −3, +1 at the squared masses 0, μ², 2μ², 3μ² cancel exactly, and the violet running sum −1, 2, −1, 0 returns to zero; the 0th, 1st and 2nd moments of the weights vanish, the 3rd is 6.'],
    'vacuum-stencil': ['X 从 0 走到 1：第 k 层按 exp(−kX) 衰减，累加和不再回到零，停在 −(1 − exp(−1))³ ≈ −0.2526；品红的净热迹曲线在每个 X > 0 都为负，落在紫色虚线 −X³ 与 0 之间。',
      'X runs from 0 to 1: layer k shrinks by exp(−kX), the running sum no longer returns to zero and ends at −(1 − exp(−1))³ ≈ −0.2526; the magenta net heat trace is negative for every X > 0, between the violet dashed −X³ and 0.']
  };
  const DEFAULT = 'hinge-deficit';
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    stopBootPlay();
    stopAt = null;
    cancelSnap();
    setScene(p.scene);
    // a still, a reader who asked for reduced motion and a freshly opened page park on the declared frame; inside a
    // book a card that plays starts once it is in view
    if (!p.play || TRV.still || TRV.reduceMotion || booting) {
      clock.set(p.still);
      if (p.play && booting && TRV.embed && !TRV.still && !TRV.reduceMotion) bootAutoplay(p.from, p.still);
    } else {
      clock.set(p.from);
      stopAt = p.still;
      clock.play();
    }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：拖动琥珀圆环、时间轴或右栏的旋钮；随时可以再选一张卡。', 'Free play: drag the amber ring, the rail or the dials on the right; pick a card again at any time.']
  });

  /* ---------- the NUM box (computed once, when the page opens) and the drawer ---------- */
  function numText(zh) {
    const list = [3, 4, 5, 6, 7].map((q) => sdeg(deficit(q))).join(zh ? '、' : ', ');
    return zh
      ? `打开页面时由脚本按双精度现算：θ = arccos(1/4) = ${fdeg(THETA, 4)} = ${fix(THETA, 6)} rad，2π/θ = ${fix(QFLAT, 4)}；q = 3、4、5、6、7 时 2π − qθ 依次为 ${list}。四层热迹：每层 g<sub>k</sub>·exp(−kX) 逐项用指数函数计算，净值用 expm1(−X)³ 计算，X = 0 时精确为 0，X 很小时也不因四项相减丢失有效数字；权重 (−1, 3, −3, 1) 的 0 至 3 阶矩为 ${MOMENTS.join('、')}。这是数值演示，不是证明。`
      : `Computed by the script in double precision when the page opens: θ = arccos(1/4) = ${fdeg(THETA, 4)} = ${fix(THETA, 6)} rad and 2π/θ = ${fix(QFLAT, 4)}; for q = 3, 4, 5, 6, 7, 2π − qθ is ${list}. Four-layer heat trace: each layer g<sub>k</sub>·exp(−kX) is evaluated term by term with the exponential, the net as expm1(−X)³, exactly 0 at X = 0 and without losing digits to the subtraction of four terms at small X; the 0th to 3rd moments of the weights (−1, 3, −3, 1) are ${MOMENTS.join(', ')}. A numerical illustration, not a proof.`;
  }
  document.querySelector('#basisNum .zh').innerHTML = numText(true);
  document.querySelector('#basisNum .en').innerHTML = numText(false);
  // the drawer repeats every evidence box of the panel (the copies drop their ids)
  $('drawerEvidence').append(...[...document.querySelectorAll('#basis .lean')].map((el) => { const c = el.cloneNode(true); c.removeAttribute('id'); return c; }));
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));
  TRV.onLang(() => { legendKey = ''; paint(); });
  if (TRV.still) stage.classList.add('still');

  /* ---------- probe for the browser suite, cover, start ---------- */
  const viewport = (g, x, y) => { const b = cv.getBoundingClientRect(); return { x: b.left + g.X(x), y: b.top + g.Y(y) }; };
  window.OCV_DEBUG = Object.freeze({
    get state() {
      const t = clock.t, base = { scene: state.scene, preset: cards.current, t, max: clock.max, playing: clock.playing, boot,
        hud: $('hudBig').textContent, sub: $('hudSub').textContent, key: $('roKey').textContent, drawn: frame.scene };
      if (state.scene === 'hinge') {
        const h = hinge(qOf(t));
        return Object.assign(base, { q: h.q, theta: THETA, qFlat: QFLAT, sweepDeg: h.sweep * DEG, deficitDeg: h.d * DEG, deficitRad: h.d,
          kind: h.kind, whole: h.whole, wedges: h.wedges.map(([a, b]) => [a * DEG, b * DEG]),
          ladder: [3, 4, 5, 6, 7].map((q) => ({ q, deficitDeg: deficit(q) * DEG, kind: deficit(q) > 0 ? 'gap' : 'overlap' })) });
      }
      const s = stencil(t);
      return Object.assign(base, { X: t, weights: W4.slice(), layers: s.layers, partial: s.partial, net: s.net, naive: s.naive, moments: MOMENTS.slice() });
    },
    /** Move the rail (as the reader does with a control: no card stays marked). */
    seek: (t) => { leave(); cancelSnap(); clock.set(t); },
    /** Viewport centre of the amber ring. */
    handle: () => { const b = handle.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, hidden: handle.hidden }; },
    /** Viewport position of the polar point (deg, r) on the hinge (r = 1 is the first layer's rim). */
    hingePoint: (deg, r) => (frame.scene === 'hinge' ? viewport(frame.g, r * Math.cos(deg / DEG), r * Math.sin(deg / DEG)) : null),
    /** Viewport position of the point (k, v) of the bar chart, and of (X, v) on the net trace. */
    barPoint: (k, v) => (frame.scene === 'vacuum' ? viewport(frame.gB, k, v) : null),
    netPoint: (x, v) => (frame.scene === 'vacuum' ? viewport(frame.gN, x, v) : null)
  });
  window.TRV_THUMB = () => { cards.pick(DEFAULT); clock.pause(); clock.set(PRESETS[DEFAULT].still); paint.now(); };
  cards.pick(cards.initial(DEFAULT));   // a chapter cites a card with ::: {.viz src="curvature-and-vacuum" preset="hinge-deficit"}
  booting = false;
  paint.now();
})();
