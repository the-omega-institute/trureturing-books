/* OMEGA//DREAM-ARC · 梦的密切球 · Osculating spheres of the dream
   One rail, λ ∈ [0, 1], and one choice per scene drive five scenes drawn as lit solids (kit.solid). World units: the
   world sphere S(R₂) has R₂ = 1, centre (0, 0, 1), and touches the floor z = 0 at the kissing point 0 = (0, 0, 0).
   Every sphere S(R) of the page is x² + y² + z² − 2Rz = 0 (centre (0, 0, R)); every bowl is its far half about the view
   direction (opaque), the near half is glass, so what lies inside stays visible.
     tangent     the floor z = 0, the violet world sphere S(1) and the cyan arc sphere S(1/8). λ moves a floor probe to
                 (λu, 0, 0) (magenta bar: the residual ℰ₁ = x², capped with an arrow off the frame) and a cyan probe to
                 p₁/₈(λu, 0) on S(1/8), joined by a magenta chord to its radial match on S(1) (choice: u). The handle
                 runs along the floor x axis to (λs, 0, 0), s = max(0.6, min(u, 1.45)), one position for each λ.
     kissing     S(1) and S(R₁) tangent at 0; λ moves a cyan probe along the meridian of S(R₁) to u = 4R₁λ, a magenta chord
                 joins it to its radial match on S(1) (choice: R₁).
     rolling     S(R₁) rolls without slip inside S(1) in the meridian plane (x, z); φ = 2πλ; the marker that starts at 0
                 traces the hypocycloid of ratio k = 1/R₁ (choice: R₁/R₂).
     silence     the same rolling with a dial for φ; at R₁/R₂ = 1 the spheres coincide and nothing moves (choice: ratio).
     projective  the family S(R), R ∈ {1/8, 1/4, 1/2, 1, 2}, the primitive ray of the chosen representative and its rational
                 piercing points P_R = (2R z/|d|²) d; λ zooms R = 2^(4λ − 3) (choice: the representative [w : x : y : z]).
   Every rational is exact (BigInt). Every point drawn on S(R), on the world sphere or on z = 0 is drawn at its exact
   coordinates, with no offset along the normal. Colours come from TRV.palette at every frame: violet, cyan, magenta,
   ink and dim on the stage and in the strip; amber only for the active controls and the handle, never in the legend or the strip.
   Read-only probe: window.DREAM_ARC_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { v3, fix, clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const PI = Math.PI, TAU = 2 * PI;
  const O3 = [0, 0, 0], CW = [0, 0, 1];                      // the kissing point 0 and the world centre (R₂ = 1)
  const SCENES = ['tangent', 'kissing', 'rolling', 'silence', 'projective'];
  const SUB = (s) => `<sub>${s}</sub>`;
  const XMAX = 1.45, BAR_CAP = 1.8;                          // the floor probe and its bar stay in the frame

  /* ---------- exact rationals (BigInt) ---------- */
  const bgcd = (a, b) => { if (a < 0n) a = -a; if (b < 0n) b = -b; while (b) { const t = a % b; a = b; b = t; } return a; };
  function Q(n, d = 1n) {
    n = BigInt(n); d = BigInt(d);
    if (d === 0n) throw new RangeError('zero denominator');
    if (d < 0n) { n = -n; d = -d; }
    const g = bgcd(n, d) || 1n;
    return { n: n / g, d: d / g };
  }
  /** A rational from '−7/80', '-2', '0.125', 3, 3n or { n, d }. */
  function qparse(s) {
    if (s && typeof s === 'object' && 'n' in s) return Q(s.n, s.d);
    if (typeof s === 'bigint') return Q(s);
    const t = String(s).replace(/−/g, '-').trim();
    let m = /^(-?\d+)(?:\/(\d+))?$/.exec(t);
    if (m) return Q(m[1], m[2] || 1);
    m = /^(-?)(\d*)\.(\d+)$/.exec(t);
    if (m) return Q(`${m[1]}${m[2] || '0'}${m[3]}`, 10n ** BigInt(m[3].length));
    throw new RangeError(`not a rational: ${s}`);
  }
  const qadd = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d);
  const qsub = (a, b) => Q(a.n * b.d - b.n * a.d, a.d * b.d);
  const qmul = (a, b) => Q(a.n * b.n, a.d * b.d);
  const qdiv = (a, b) => Q(a.n * b.d, a.d * b.n);
  const qabs = (a) => (a.n < 0n ? Q(-a.n, a.d) : a);
  const qeq = (a, b) => a.n === b.n && a.d === b.d;
  const qsign = (a) => (a.n > 0n ? 1 : a.n < 0n ? -1 : 0);
  const qnum = (a) => Number(a.n) / Number(a.d);
  const qascii = (a) => (a.d === 1n ? `${a.n}` : `${a.n}/${a.d}`);
  const qstr = (a) => qascii(a).replace(/-/g, '−');
  /** A rational for a machine reader: ASCII string, float, numerator and denominator. */
  const qout = (a) => ({ str: qascii(a), num: qnum(a), n: String(a.n), d: String(a.d) });
  const QZ = Q(0), Q1 = Q(1), Q2 = Q(2), Q4 = Q(4);
  const qsq = (a) => qmul(a, a);

  /* ---------- the geometry kernel ---------- */
  /** p_R(u, v) = (2R²u, 2R²v, 2R(u² + v²)) / (R² + u² + v²), exactly. */
  function arcQ(R, u, v) {
    const s = qadd(qsq(u), qsq(v)), D = qadd(qsq(R), s), R2 = qmul(Q2, qsq(R));
    return [qdiv(qmul(R2, u), D), qdiv(qmul(R2, v), D), qdiv(qmul(qmul(Q2, R), s), D)];
  }
  /** (x² + y² + z²) − 2Rz: zero exactly on S(R); the power of the point with respect to S(R). */
  const sphereResQ = (R, p) => qsub(qadd(qadd(qsq(p[0]), qsq(p[1])), qsq(p[2])), qmul(qmul(Q2, R), p[2]));
  const arcF = (R, u, v) => { const s = u * u + v * v, D = R * R + s; return [2 * R * R * u / D, 2 * R * R * v / D, 2 * R * s / D]; };
  const sphereResF = (R, p) => p[0] * p[0] + p[1] * p[1] + p[2] * p[2] - 2 * R * p[2];
  /** The radial match of p on the sphere of centre c and radius r (null at the centre). */
  const radialMatch = (p, c, r) => { const w = v3.sub(p, c), n = v3.len(w); return n < 1e-12 ? null : v3.add(c, v3.scale(w, r / n)); };
  /** The three chords from 0 to p_R(u, 0), p_R(0, u), p_R(−u, 0): det of the 3 × 3 matrix and det G₃ = det². */
  function chordGram(R, u) {
    const a = arcQ(R, u, QZ), b = arcQ(R, QZ, u), c = arcQ(R, qmul(Q(-1), u), QZ);
    const det = qadd(qsub(qmul(a[0], qsub(qmul(b[1], c[2]), qmul(b[2], c[1]))), qmul(a[1], qsub(qmul(b[0], c[2]), qmul(b[2], c[0])))),
      qmul(a[2], qsub(qmul(b[0], c[1]), qmul(b[1], c[0]))));
    const fl = [[u, QZ, QZ], [QZ, u, QZ], [qmul(Q(-1), u), QZ, QZ]];
    const dflat = qadd(qsub(qmul(fl[0][0], qsub(qmul(fl[1][1], fl[2][2]), qmul(fl[1][2], fl[2][1]))), qmul(fl[0][1], qsub(qmul(fl[1][0], fl[2][2]), qmul(fl[1][2], fl[2][0])))),
      qmul(fl[0][2], qsub(qmul(fl[1][0], fl[2][1]), qmul(fl[1][1], fl[2][0]))));
    return { det: qstr(det), gram: qstr(qsq(det)), positive: qsign(det) !== 0, flatGram: qstr(qsq(dflat)) };
  }

  /* second-order jets: Jet2 = ℚ[η]/(η³) as [j0, j1, j2] */
  const jadd = (a, b) => a.map((x, i) => qadd(x, b[i]));
  const jscale = (k, a) => a.map((x) => qmul(k, x));
  const jmul = (a, b) => [qmul(a[0], b[0]), qadd(qmul(a[0], b[1]), qmul(a[1], b[0])), qadd(qadd(qmul(a[0], b[2]), qmul(a[1], b[1])), qmul(a[2], b[0]))];
  const ETA = [QZ, Q1, QZ];
  /** The sagitta jet z_R(η) of S(R) at 0: solve η² + z² − 2Rz ≡ 0 (mod η³) with z(0) = 0, then check the residual jet. */
  function sagittaJet(R) {
    // η-coefficient: −2R·z₁ = 0 → z₁ = 0; η²-coefficient: 1 + z₁² − 2R·z₂ = 0 → z₂ = (1 + z₁²)/(2R)
    const z1 = QZ, z2 = qdiv(qadd(Q1, qsq(z1)), qmul(Q2, R)), z = [QZ, z1, z2];
    const F = jadd(jadd(jmul(ETA, ETA), jmul(z, z)), jscale(qmul(Q(-2), R), z));
    const cube = jmul(jmul(ETA, ETA), ETA);
    return { z, residual: F, solves: F.every((c) => c.n === 0n), etaCubeZero: cube.every((c) => c.n === 0n) };
  }
  const jetMismatchQ = (Rm, Rw) => qsub(qdiv(Q1, qmul(Q2, Rm)), qdiv(Q1, qmul(Q2, Rw)));

  const POOL = ['1/8', '1/4', '1/2', '1', '2', '8'];
  let poolCache = null;
  /** ℰ_{Rᵢ→Rⱼ}(1, 0) over the 6 × 6 radius pool: the self radius Rᵢ by row, the world radius Rⱼ by column. */
  function radiusPool() {
    if (poolCache) return poolCache;
    const R = POOL.map(qparse), M = R.map((ri) => R.map((rj) => sphereResQ(rj, arcQ(ri, Q1, QZ))));
    let diagZero = 0, offNonzero = 0, zeros = 0, nonzeros = 0;
    M.forEach((row, i) => row.forEach((e, j) => { const z = e.n === 0n; if (z) zeros++; else nonzeros++; if (i === j && z) diagZero++; if (i !== j && !z) offNonzero++; }));
    poolCache = { radii: POOL.slice(), matrix: M.map((r) => r.map(qascii)), sign: M.map((r) => r.map(qsign)), diagonalZeros: diagZero, offDiagonalNonzeros: offNonzero, zeros, nonzeros,
      ok: diagZero === 6 && offNonzero === 30 };
    return poolCache;
  }

  /** Rolling without slip of S(R₁) inside S(R₂) (meridian plane y = 0), in floating point. */
  function hypoF(r1, r2, phi) {
    const k = r2 / r1, off = r2 - r1, s = Math.sin(phi), c = Math.cos(phi);
    const centre = [off * s, 0, r2 - off * c];
    const marker = [off * s - r1 * Math.sin((k - 1) * phi), 0, r2 - off * c - r1 * Math.cos((k - 1) * phi)];
    const contact = [r2 * s, 0, r2 * (1 - c)];
    return { k, centre, marker, contact, perimeterTurn: k * phi, ambientSpin: -(k - 1) * phi };
  }
  /** The ratio k = p/q in lowest terms (for the period of the ghost curve), from the exact ratio R₁/R₂ = q/p. */
  function ratioOf(str) { const r = qparse(str), k = qdiv(Q1, r); return { r, rf: qnum(r), k, kf: qnum(k), p: Number(k.n), q: Number(k.d) }; }

  /** The primitive representative of [w : x : y : z]: divide by the gcd, make the first nonzero coordinate positive. */
  function releaseQ(q) {
    const b = q.map((x) => BigInt(x));
    const g = b.reduce((a, x) => bgcd(a, x), 0n);
    if (g === 0n) return { canon: [0n, 0n, 0n, 0n], g: 0n, sign: 1 };
    const first = b.find((x) => x !== 0n), s = first < 0n ? -1n : 1n;
    return { canon: b.map((x) => (x / g) * s), g, sign: Number(s) };
  }
  const RAYS = ['8:16:24:40', '-8:-16:-24:-40', '0:-4:6:-10', '4:0:0:0'];
  const rayCache = new Map();
  function rayOf(key) {
    if (rayCache.has(key)) return rayCache.get(key);
    const raw = key.split(':').map((s) => BigInt(s)), rel = releaseQ(raw), c = rel.canon, d = [c[1], c[2], c[3]];
    const dd = d.reduce((s, x) => s + x * x, 0n), usable = dd > 0n && d[2] > 0n;
    // the ray from 0 along d meets S(R) again at P_R = t_R d with t_R = 2R z_d / |d|²; z/(2R) = z_d²/|d|² at every R
    const pierce = (R) => { const t = qdiv(qmul(qmul(Q2, R), Q(d[2])), Q(dd)); return d.map((x) => qmul(t, Q(x))); };
    const radii = ['1/8', '1/4', '1/2', '1', '2'].map(qparse);
    const pts = usable ? radii.map((R) => ({ R: qstr(R), p: pierce(R).map(qstr), pf: pierce(R).map(qnum), onSphere: sphereResQ(R, pierce(R)).n === 0n, kappa: qstr(qdiv(pierce(R)[2], qmul(Q2, R))) })) : [];
    const affine = c[0] !== 0n ? d.map((x) => Q(x, c[0])) : null;
    const affineR = affine && affine[2].n !== 0n ? qdiv(qadd(qadd(qsq(affine[0]), qsq(affine[1])), qsq(affine[2])), qmul(Q2, affine[2])) : null;
    const out = { key, raw: raw.map(Number), canon: c.map(Number), g: Number(rel.g), sign: rel.sign, d: d.map(Number), df: v3.unit(d.map(Number)), usable,
      kappa: usable ? qstr(Q(d[2] * d[2], dd)) : null, kappaF: usable ? Number(d[2] * d[2]) / Number(dd) : null, pierce: pts, affine: affine ? affine.map(qstr) : null, affineR: affineR ? qstr(affineR) : null,
      atInfinity: c[0] === 0n && dd > 0n, isNow: dd === 0n };
    rayCache.set(key, out);
    return out;
  }
  const fmtRay = (a) => `[${a.map((x) => String(x).replace(/-/g, '−')).join(':')}]`;
  const zoomR = (lam) => Math.pow(2, 4 * clamp(lam, 0, 1) - 3);
  const zoomRExact = (lam) => Math.abs(4 * lam - 3 - Math.round(4 * lam - 3)) < 1e-9;
  const zoomRStr = (lam) => { const e = 4 * lam - 3; if (Math.abs(e - Math.round(e)) < 1e-9) { const n = Math.round(e); return n >= 0 ? `${2 ** n}` : `1/${2 ** -n}`; } return fix(zoomR(lam), 3); };
  const zoomRRel = (lam) => `${zoomRExact(lam) ? '=' : '≈'} ${zoomRStr(lam)}`;

  /* ---------- exact cards of the scenes ---------- */
  const R_SELF = Q(1, 8), R_WORLD = Q1;
  const U_CHOICES = ['1/16', '1', '2', '10'], RN_CHOICES = ['1/8', '1/4', '1/2', '4/3', '2'], RATIO_CHOICES = ['1/8', '1/4', '1/2', '3/4', '1'], SIL_CHOICES = ['1/8', '1/2', '7/8', '1'];
  const tanCache = new Map();
  function tangentExact(uStr) {
    if (tanCache.has(uStr)) return tanCache.get(uStr);
    const u = qparse(uStr), p = arcQ(R_SELF, u, QZ), E = sphereResQ(R_WORLD, p), Ef = sphereResQ(R_WORLD, [u, QZ, QZ]);
    const sup = qmul(qmul(Q4, R_SELF), qabs(qsub(R_SELF, R_WORLD))), mu = p[2].n === 0n ? null : qdiv(qabs(E), qmul(qmul(Q2, R_WORLD), p[2]));
    const out = { u: qstr(u), p: p.map(qstr), pf: p.map(qnum), selfRes: qstr(sphereResQ(R_SELF, p)), E: qstr(E), Ef: qnum(E), Eflat: qstr(Ef), EflatF: qnum(Ef), sup: qstr(sup), below: qsign(qsub(qabs(E), sup)) < 0,
      mu: mu ? qstr(mu) : null, gram: chordGram(R_SELF, u) };
    tanCache.set(uStr, out);
    return out;
  }
  const kisCache = new Map();
  function kissingExact(rStr) {
    if (kisCache.has(rStr)) return kisCache.get(rStr);
    const R = qparse(rStr), u = qmul(Q4, R), p = arcQ(R, u, QZ), E = sphereResQ(R_WORLD, p), jm = jetMismatchQ(R, R_WORLD), jw = sagittaJet(R_WORLD), js = sagittaJet(R);
    const out = { R: qstr(R), Rf: qnum(R), uEnd: qstr(u), pEnd: p.map(qstr), Eend: qstr(E), coef: qstr(jm), coefAbs: qstr(qabs(jm)), coefF: qnum(jm), zSelf: qstr(js.z[2]), zWorld: qstr(jw.z[2]),
      jetOk: js.solves && jw.solves && js.etaCubeZero, sup: qstr(qmul(qmul(Q4, R), qabs(qsub(R, R_WORLD)))) };
    kisCache.set(rStr, out);
    return out;
  }
  function rollExact(rStr) {
    const { r, k } = ratioOf(rStr), off = qsub(R_WORLD, r), mu = qdiv(qabs(qsub(r, R_WORLD)), R_WORLD), spin = qsub(k, Q1);
    return { r: qstr(r), k: qstr(k), offset: qstr(off), mu: qstr(mu), spinRate: qstr(spin), cusps: k.d === 1n ? Number(k.n) : null, closesAfter: Number(k.d), sup: qstr(qmul(qmul(Q4, r), qabs(qsub(r, R_WORLD)))) };
  }

  /* ---------- state ---------- */
  const S = { scene: 'tangent', lens: 'math', lam: 1, u: '10', rNear: '4/3', ratio: '1/8', silence: '1', ray: '8:16:24:40' };
  const ego = () => S.lens === 'ego';
  function model() {
    const lam = S.lam, M = { lam };
    if (S.scene === 'tangent') {
      const ex = tangentExact(S.u), uf = qnum(qparse(S.u)), lu = lam * uf, xs = Math.min(lu, XMAX), arc = arcF(1 / 8, lu, 0);
      M.tan = { ex, uf, lu, flatTarget: [lu, 0, 0], flat: [xs, 0, 0], clipped: lu > XMAX + 1e-12, Eflat: lu * lu, arc, Earc: sphereResF(1, arc), match: radialMatch(arc, CW, 1) || [0, 0, 0] };
    } else if (S.scene === 'kissing') {
      const ex = kissingExact(S.rNear), r = ex.Rf, u = 4 * r * lam, p = arcF(r, u, 0);
      M.kis = { ex, r, u, p, E: sphereResF(1, p), match: radialMatch(p, CW, 1) || [0, 0, 0], eta: p[0] };
    } else if (S.scene === 'rolling' || S.scene === 'silence') {
      const key = S.scene === 'rolling' ? S.ratio : S.silence, ro = ratioOf(key), phi = TAU * lam;
      M.roll = { key, ro, phi, kin: hypoF(ro.rf, 1, phi), ex: rollExact(key), equal: ro.q === 1 && ro.p === 1 };
    } else {
      const ray = rayOf(S.ray), R = zoomR(lam);
      let zoom = null;
      if (ray.usable) { const dd = ray.d.reduce((s, x) => s + x * x, 0), t = 2 * R * ray.d[2] / dd; zoom = ray.d.map((x) => x * t); }
      M.proj = { ray, R, zoom, pole: [0, 0, 2 * R] };
    }
    return M;
  }

  /* ---------- stage ---------- */
  const stageEl = $('stage');
  const tagBox = document.createElement('div'); tagBox.className = 'tags'; stageEl.appendChild(tagBox);
  const probe = document.createElement('div'); probe.hidden = true; probe.style.position = 'absolute'; tagBox.appendChild(probe);
  function viewOf(scene) {
    if (scene === 'projective') {
      const ray = rayOf(S.ray);
      if (!ray.usable) return [-0.62, 0.3];
      return [Math.atan2(-ray.d[1], ray.d[0]) - 0.32, 0.3];   // the ray nearly in the screen plane, pointing right
    }
    return { tangent: [-0.62, 0.36], kissing: [-0.5, 0.3], rolling: [-0.2, 0.22], silence: [-0.2, 0.22] }[scene];
  }
  const v0 = viewOf('tangent');
  const options = { canvas: $('cv'), yaw: v0[0], pitch: v0[1], wheel: false, radius: 0.3, cx: 0.5, cy: 0.5, onChange: () => paint() };
  const sc = kit.solid(stageEl, options);
  if (TRV.still) stageEl.classList.add('still');

  function boxOf(el, sr) {
    if (!el || el.hidden || !el.getClientRects().length) return null;
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return null;
    const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return null;
    return { x: r.left - sr.left, y: r.top - sr.top, w: r.width, h: r.height };
  }
  function hudBoxes() {
    const sr = stageEl.getBoundingClientRect(), out = [];
    const legend = $('legend');
    for (const el of [$('hudTl'), $('targetChips')]) { const b = boxOf(el, sr); if (b) out.push(b); }
    if (legend.textContent.trim()) for (const it of legend.children) { const b = boxOf(it, sr); if (b) out.push(Object.assign(b, { legend: true })); }
    return out;
  }
  /** The largest band between the title row and the legend, clear of the HUD. */
  function safeRect(W, H, huds) {
    let top = 10, bottom = H - 10;
    for (const b of huds) { if (b.y + b.h / 2 < H / 2) top = Math.max(top, b.y + b.h + 6); else bottom = Math.min(bottom, b.y - 6); }
    return { x: 14, y: top, w: Math.max(40, W - 28), h: Math.max(60, bottom - top) };
  }

  /* labels: placed after drawing by priority, off each other, the HUD and the handle */
  const sizes = new Map();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { sizes.clear(); paint(); });
  TRV.onLang(() => sizes.clear());
  function sizeOf(html, cls) {
    const k = `${TRV.lang()}|${cls}|${html}`;
    let s = sizes.get(k);
    if (!s) { probe.className = 'tag ' + cls; probe.innerHTML = html; probe.hidden = false; s = [probe.offsetWidth, probe.offsetHeight]; probe.hidden = true; if (s[0] > 0) sizes.set(k, s); }
    return s;
  }
  let LB = [], OBST = [], BOUNDS = null, PLACED = [];
  const meets = (a, b, m) => a.x < b.x + b.w + m && b.x < a.x + a.w + m && a.y < b.y + b.h + m && b.y < a.y + a.h + m;
  function placeLabels() {
    const placed = [];
    LB.sort((a, b) => b.pri - a.pri);
    for (const l of LB) {
      const [w, h] = sizeOf(l.html, l.cls);
      if (!w) continue;
      const base = Math.atan2(l.dir[1], l.dir[0]), cands = [];
      for (const r of l.near ? [l.r, l.r + 8] : [l.r, l.r + 10, l.r + 22, l.r + 36, l.r + 54]) for (const da of [0, 0.45, -0.45, 0.9, -0.9, 1.4, -1.4, 2.0, -2.0, 2.6, -2.6, PI]) {
        const ux = Math.cos(base + da), uy = Math.sin(base + da), ext = Math.abs(ux) * w / 2 + Math.abs(uy) * h / 2;
        cands.push([ux * (r + ext), uy * (r + ext)]);
      }
      let ok = null;
      for (const [dx, dy] of cands) {
        const b = { x: l.q[0] + dx - w / 2, y: l.q[1] + dy - h / 2, w, h };
        if (b.x < BOUNDS.x || b.y < BOUNDS.y || b.x + w > BOUNDS.x + BOUNDS.w || b.y + h > BOUNDS.y + BOUNDS.h) continue;
        if (placed.some((p) => meets(p, b, 3)) || OBST.some((p) => meets(p, b, 2))) continue;
        ok = b; break;
      }
      if (!ok) continue;
      placed.push(Object.assign({ key: l.key }, ok));
      sc.tag(l.key, [ok.x + w / 2, ok.y + h / 2], l.html, l.cls, { screen: true });
    }
    PLACED = placed;
  }

  function camAxes() {
    const cy = Math.cos(sc.cam.yaw), sy = Math.sin(sc.cam.yaw), cp = Math.cos(sc.cam.pitch), sp = Math.sin(sc.cam.pitch);
    return { R: [cy, -sy, 0], U: [sy * sp, cy * sp, cp], D: [-sy * cp, -cy * cp, sp] };
  }
  const SPHERE_DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].concat(
    [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1], [-1, 1, 1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1]].map((v) => v3.unit(v)),
    Array.from({ length: 12 }, (_, k) => [Math.cos(k * PI / 6), Math.sin(k * PI / 6), 0]));
  const ballPts = (c, r) => SPHERE_DIRS.map((d) => v3.add(c, v3.scale(d, r)));
  const plateOf = (scene) => {
    if (scene === 'tangent') return [-1.2, 1.62, -1.1, 1.1];
    if (scene === 'kissing') { const h = 1.2 * Math.max(1, qnum(qparse(S.rNear))); return [-h, h, -h, h]; }
    if (scene === 'projective') return [-2.3, 2.3, -2.3, 2.3];
    return [-1.25, 1.25, -1.15, 1.15];
  };
  const plateCorners = (pl) => [[pl[0], pl[2], 0], [pl[1], pl[2], 0], [pl[1], pl[3], 0], [pl[0], pl[3], 0]];
  const FIT = {
    tangent: () => [...plateCorners(plateOf('tangent')), ...ballPts(CW, 1), [XMAX, 0, BAR_CAP + 0.12]],
    kissing: () => { const r = qnum(qparse(S.rNear)); return [...plateCorners(plateOf('kissing')), ...ballPts(CW, 1), ...ballPts([0, 0, r], r)]; },
    rolling: () => [...plateCorners(plateOf('rolling')), ...ballPts(CW, 1.04)],
    silence: () => [...plateCorners(plateOf('silence')), ...ballPts(CW, 1.14)],
    projective: () => [...ballPts([0, 0, 2], 2), ...plateCorners(plateOf('projective'))]
  };
  const fitCache = new Map();
  const fitKey = () => `${S.scene}|${S.scene === 'kissing' ? S.rNear : ''}`;
  const fitPts = () => { const k = fitKey(); if (!fitCache.has(k)) fitCache.set(k, FIT[S.scene]()); return fitCache.get(k); };
  function fitTo(area, W, H) {
    const { R, U } = camAxes();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of fitPts()) { const x = v3.dot(p, R), y = v3.dot(p, U); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const px = 0.04 * (x1 - x0), py = 0.04 * (y1 - y0);
    const unit = Math.max(16, Math.min(area.w / (x1 - x0 + 2 * px), area.h / (y1 - y0 + 2 * py)));
    const u = unit * (sc.cam.zoom || 1);
    options.radius = unit / Math.max(1, Math.min(W, H));
    options.cx = (area.x + area.w / 2 - u * (x0 + x1) / 2) / Math.max(1, W);
    options.cy = (area.y + area.h / 2 + u * (y0 + y1) / 2) / Math.max(1, H);
    return unit;
  }
  function sceneCentre() { const pts = fitPts(); return v3.scale(pts.reduce((s, p) => v3.add(s, p), O3), 1 / pts.length); }

  /* solids shared by the scenes */
  /** A sphere of centre c and radius r: its far half about the view direction is an opaque lit bowl (seen from inside),
      its near half glass. Every vertex lies on the sphere (no offset). */
  function cutSphere(key, c, r, col, o = {}) {
    const D = sc.facing(), e1 = v3.unit(v3.cross(D, Math.abs(D[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), e2 = v3.cross(D, e1);
    const at = (a, b) => { const sa = Math.sin(a), w = v3.add(v3.scale(D, -Math.cos(a)), v3.add(v3.scale(e1, sa * Math.cos(b)), v3.scale(e2, sa * Math.sin(b)))); return v3.add(c, v3.scale(w, r)); };
    const lo = c[2] - r;
    sc.surface(`${key}-bowl`, (u, v) => at(u * PI / 2, v * TAU), { u: [0, 1], v: [0, 1], nu: o.nu || 14, nv: o.nv || 44, colors: [P.stage, col],
      value: (u, v) => (at(u * PI / 2, v * TAU)[2] - lo) / (2 * r) + 0.12 * Math.sin(u * PI / 2) ** 2 * Math.cos(v * TAU * 3), range: o.range || [-0.7, 1.7], pick: false });
    sc.glass(`${key}-glass`, c, r, { color: col, alpha: o.glass == null ? 0.05 : o.glass, rim: o.rim == null ? 0.32 : o.rim });
  }
  function floor(scene) {
    const pl = plateOf(scene);
    sc.surface('floor', (u, v) => [pl[0] + (pl[1] - pl[0]) * u, pl[2] + (pl[3] - pl[2]) * v, 0], { u: [0, 1], v: [0, 1], nu: 12, nv: 10,
      value: (u, v) => u - 0.6 * v, colors: [P.faint, P.dim], range: [-0.9, 1.3], grid: { every: [1, 1], color: P.ink, alpha: 0.14 }, pick: false });
  }
  /** Points on the meridian of S(R) (y = 0 plane) from u = 0 to u = u1, exact parameterization. */
  const meridianArc = (R, u1, n = 48) => Array.from({ length: n + 1 }, (_, i) => arcF(R, u1 * i / n, 0));

  let FRAME = null, FITTED = null, dragging = null, LAST = { points: {}, checks: [] };
  /** Record an exact point passed to the renderer with the surface it lies on (residual checked by the probe). */
  function record(name, p, surface) {
    LAST.points[name] = p ? p.slice() : null;
    if (!p || !surface) return;
    const res = surface.plane != null ? p[2] - surface.plane : (p[0] - surface.c[0]) ** 2 + (p[1] - surface.c[1]) ** 2 + (p[2] - surface.c[2]) ** 2 - surface.r * surface.r;
    LAST.checks.push({ name, point: p.slice(), surface: surface.plane != null ? { plane: 'z = 0' } : { centre: surface.c.slice(), radius: surface.r }, residual: res });
  }
  function drawStage(Mx) {
    const W = stageEl.clientWidth, H = stageEl.clientHeight, thumb = TRV.thumbMode;
    const huds = thumb ? [] : hudBoxes();
    const area = thumb ? { x: 24, y: 24, w: W - 48, h: H - 48 } : safeRect(W, H, huds);
    if (!dragging || !FITTED) { FITTED = { area }; fitTo(area, W, H); }
    OBST = huds.slice(); BOUNDS = { x: 6, y: 6, w: W - 12, h: H - 12 }; LB = [];
    LAST = { points: {}, checks: [] };
    const tags = [];
    const at = (p, html, cls, pri, dir, near) => { if (!thumb) tags.push({ p, html, cls, pri, dir, near }); };
    sc.begin();
    const anchor = S.scene === 'tangent' ? drawTangent(Mx, at) : S.scene === 'kissing' ? drawKissing(Mx, at) : S.scene === 'projective' ? drawProjective(Mx, at) : drawRolling(Mx, at);
    sc.end();
    const hq = anchor && !thumb ? sc.p(anchor) : null;
    if (hq) OBST.push({ x: hq[0] - 18, y: hq[1] - 18, w: 36, h: 36 });
    placeHandle(hq);
    if (!thumb) {
      const cen = sc.p(sceneCentre());
      tags.forEach((t, k) => {
        const q = sc.p(t.p), dir = t.dir ? [t.dir[0], t.dir[1]] : [q[0] - cen[0] || 0.01, q[1] - cen[1] || -1];
        LB.push({ key: `t${k}`, q, html: t.html, cls: t.cls, pri: t.pri || 0, dir, r: 10, near: !!t.near });
      });
      placeLabels();
    }
    FRAME = { W, H, area: FITTED.area, handle: hq ? { x: hq[0], y: hq[1] } : null, unit: sc.unit, cx: sc.cx, cy: sc.cy };
  }

  /* -- scene 1: the tangent plane against the Cayley arc -- */
  function drawTangent(Mx, at) {
    const t = Mx.tan, e = ego();
    floor('tangent');
    cutSphere('world', CW, 1, P.violet);
    cutSphere('self', [0, 0, 1 / 8], 1 / 8, P.cyan, { nu: 10, nv: 32, glass: 0.1 });
    sc.ring(O3, { color: P.ink, r: 7, normal: [0, 0, 1], key: 'now' });
    record('kissingNow', O3, { plane: 0 });
    // the x axis of the floor and the floor probe with its residual bar ℰ₁ = x²
    sc.line([O3, [XMAX + 0.12, 0, 0]], { color: P.ink, width: 1.2, dash: [5, 4], alpha: 0.7 });
    const f = t.flat;
    sc.bead(f, { key: 'flat', color: P.ink, r: 4.6 });
    record('flatTangentProbe', f, { plane: 0 });
    const h = Math.min(t.Eflat, BAR_CAP);
    if (h > 0.004) sc.tube('bar', [f, [f[0], 0, h / 2], [f[0], 0, h]], { color: P.magenta, width: 7, glow: 0.3, pick: false });
    if (t.Eflat > BAR_CAP) sc.arrow([f[0], 0, BAR_CAP - 0.02], [f[0], 0, BAR_CAP + 0.14], { color: P.magenta, width: 2, headSize: 9 });
    // the arc probe on S(1/8), its path from 0, and the magenta chord to its radial match on S(1)
    sc.line(meridianArc(1 / 8, t.lu, 40), { color: P.cyan, width: 2, alpha: 0.95 });
    sc.bead(t.arc, { key: 'arc', color: P.cyan, r: 4.6 });
    record('selfArcProbe', t.arc, { c: [0, 0, 1 / 8], r: 1 / 8 });
    if (v3.len(v3.sub(t.arc, t.match)) > 1e-6) {
      sc.line([t.arc, t.match], { color: P.magenta, width: 2.2 });
      sc.bead(t.match, { key: 'match', color: P.violet, r: 3.8 });
    }
    record('worldSphereMatch', t.match, { c: CW, r: 1 });
    at([0.7, 0, 1.72], e ? L('世界球 S(1)', 'world sphere S(1)') : 'S(1): x² + y² + (z − 1)² = 1', 'raw c-vi backed small', 6, [0.4, -1]);
    at([0.05, 0, 0.27], e ? L('自我弧面 S(1/8)', 'self arc S(1/8)') : 'S(1/8)', 'raw c-cy backed small', 7, [-1, -0.5]);
    at(O3, e ? L('0 · 当下', '0 · Now') : '0', 'raw c-ik backed small', 8, [-1, 0.6]);
    at([-0.9, 0.9, 0], e ? L('z = 0 · 平的错觉', 'z = 0 · flat delusion') : 'z = 0 · K = 0', 'raw c-dm small', 3, [-0.6, 1]);
    const barTop = [f[0], 0, h];
    at(barTop, t.clipped || t.lu >= 0.3 ? `ℰ${SUB('1')}(${fix(t.lu, 2)}, 0, 0) = ${fix(t.Eflat, 2)}${t.Eflat > BAR_CAP ? ' ↑' : ''}` : `ℰ${SUB('1')} = ${fix(t.Eflat, 3)}`, 'raw c-mg backed', 9, [1, -0.6]);
    if (t.clipped) at([XMAX + 0.12, 0, 0], L(`→ x = ${fix(t.lu, 2)}（出框）`, `→ x = ${fix(t.lu, 2)} (off frame)`), 'raw c-ik small', 5, [1, 0.8]);
    at(t.arc, `ℰ = ${fix(t.Earc, 4)}`, 'raw c-cy backed small', 8, [1, 0.3]);
    return tangentAnchor(Mx.lam);
  }
  // The handle runs along the floor x axis linearly in λ, so every λ ∈ [0, 1] has its own position (the floor probe
  // itself stops at XMAX, which would merge λ ∈ [XMAX/u, 1] into one point at u = 2 or 10); at u = 1 it sits on the probe.
  const tangentSpan = () => Math.max(0.6, Math.min(qnum(qparse(S.u)), XMAX));
  const tangentAnchor = (lam) => [clamp(lam, 0, 1) * tangentSpan(), 0, 0];

  /* -- scene 2: two unequal spheres kiss only at 0 -- */
  function drawKissing(Mx, at) {
    const k = Mx.kis, r = k.r, e = ego(), big = r > 1;
    floor('kissing');
    cutSphere('world', CW, 1, P.violet);
    cutSphere('self', [0, 0, r], r, P.cyan, { glass: big ? 0.035 : 0.08, nu: r < 0.3 ? 10 : 14, nv: r < 0.3 ? 32 : 44 });
    sc.ring(O3, { color: P.ink, r: 7, normal: [0, 0, 1], key: 'now' });
    record('kissingNow', O3, { plane: 0 });
    sc.line(meridianArc(r, k.u, 48), { color: P.cyan, width: 2.2 });
    sc.bead(k.p, { key: 'arc', color: P.cyan, r: 4.8 });
    record('selfArcProbe', k.p, { c: [0, 0, r], r });
    if (v3.len(v3.sub(k.p, k.match)) > 1e-6) {
      sc.line([k.p, k.match], { color: P.magenta, width: 2.4 });
      sc.bead(k.match, { key: 'match', color: P.violet, r: 4 });
    }
    record('worldSphereMatch', k.match, { c: CW, r: 1 });
    at([0, 0, 2], e ? L('世界 S(1)', 'world S(1)') : 'S(1)', 'raw c-vi backed small', 6, [-0.5, -1]);
    at([0, 0, 2 * r], e ? L(`自我 S(${k.ex.R})`, `self S(${k.ex.R})`) : `S(${k.ex.R})`, 'raw c-cy backed small', 7, [0.6, -1]);
    at(O3, e ? L('0 · 唯一的当下', '0 · the only Now') : 'S(R₁) ∩ S(1) = {0}', 'raw c-ik backed small', 9, [-1, 0.7]);
    if (k.u > 1e-6) at(v3.lerp(k.p, k.match, 0.5), `ℰ = ${fix(k.E, 4)}`, 'raw c-mg backed small', 8, null);
    return k.p;
  }
  const kissingAnchor = (lam) => { const r = qnum(qparse(S.rNear)); return arcF(r, 4 * r * lam, 0); };

  /* -- scenes 3 and 4: rolling without slip inside the world sphere -- */
  const ghostCache = new Map();
  function ghostOf(ro) {
    const key = `${ro.p}/${ro.q}`;
    if (ghostCache.has(key)) return ghostCache.get(key);
    const n = Math.min(1600, 120 * ro.q * Math.max(2, ro.p)), out = [];
    for (let i = 0; i <= n; i++) out.push(hypoF(ro.rf, 1, TAU * ro.q * i / n).marker);
    ghostCache.set(key, out);
    return out;
  }
  const DIAL = 1.12;
  const dialAt = (phi) => [DIAL * Math.sin(phi), 0, 1 - DIAL * Math.cos(phi)];
  function drawRolling(Mx, at) {
    const R = Mx.roll, ro = R.ro, kin = R.kin, e = ego(), silence = S.scene === 'silence';
    floor(S.scene);
    cutSphere('world', CW, 1, P.violet);
    sc.circle(CW, [0, 1, 0], 1, { color: P.violet, width: 1.3, alpha: 0.75 });
    sc.ring(O3, { color: P.ink, r: 6.5, normal: [0, 0, 1], key: 'now0' });
    if (R.equal) {
      // R₁ = R₂: one sphere (a second shell of the same radius would z-fight with the bowl); the self is its cyan meridian,
      // drawn over the violet one; the marker stays at 0, no trail, no spin
      sc.circle(CW, [0, 1, 0], 1, { color: P.cyan, width: 2, alpha: 0.95 });
      sc.bead(O3, { key: 'marker', color: P.magenta, r: 5.2 });
      record('kissingNow', O3, { c: CW, r: 1 });
      record('rollingCenter', CW, null);
      record('rollingContactNow', null, null);
      record('hypocycloidTip', O3, { c: CW, r: 1 });
      at(O3, e ? L('1 = 1 · 静默', '1 = 1 · silence') : L('k = 1：标记停在 0', 'k = 1: the marker stays at 0'), 'raw c-mg backed small', 9, [-1, 0.6]);
      at([0, 0, 2], e ? L('自我 = 世界', 'self = world') : 'S(R₁) = S(R₂)', 'raw c-cy backed small', 7, [0.4, -1]);
    } else {
      const r = ro.rf, c = kin.centre;
      cutSphere('self', c, r, P.cyan, { nu: r < 0.3 ? 10 : 14, nv: r < 0.3 ? 30 : 44, glass: 0.08 });
      // the full hypocycloid (dim) and the trail of this orbit (magenta)
      sc.line(ghostOf(ro), { color: P.dim, width: 1.1, dash: [4, 4], alpha: 0.8 });
      const n = Math.max(2, Math.ceil(R.phi / TAU * 40 * Math.max(2, ro.kf)));
      const trail = Array.from({ length: n + 1 }, (_, i) => hypoF(r, 1, R.phi * i / n).marker);
      if (R.phi > 1e-4) sc.tube('trail', trail, { color: P.magenta, width: 3.2, glow: 0.35, pick: false });
      // the cusps of an integer ratio sit on the world sphere
      if (ro.q === 1) for (let m = 0; m < ro.p; m++) { const q = hypoF(r, 1, TAU * m / ro.p).contact; sc.bead(q, { key: `cusp-${m}`, color: P.dim, r: 2.6 }); }
      // the line of centres, the spoke from the centre to the marker
      sc.line([CW, c, kin.contact], { color: P.ink, width: 1.2, dash: [4, 3], alpha: 0.75 });
      sc.bead(c, { key: 'centre', color: P.ink, r: 3 });
      sc.line([c, kin.marker], { color: P.cyan, width: 2.2 });
      sc.bead(kin.marker, { key: 'marker', color: P.magenta, r: 5 });
      record('kissingNow', kin.contact, { c: CW, r: 1 });
      record('rollingCenter', c, null);
      record('rollingContactNow', kin.contact, { c, r });
      record('hypocycloidTip', kin.marker, { c, r });
      at(kin.marker, e ? L('自我的标记', 'marker of the self') : L('标记点', 'marker'), 'raw c-mg backed small', 7, null);
      at([0.82, 0, 1.6], e ? L(`世界 S(1) · 弧差 ${R.ex.mu}`, `world S(1) · gap ${R.ex.mu}`) : `S(1) · μ = ${R.ex.mu}`, 'raw c-vi backed small', 6, [1, -0.6]);
      at(c, e ? L(`自我 S(${R.ex.r})`, `self S(${R.ex.r})`) : `S(${R.ex.r})`, 'raw c-cy backed small', 8, null);
      if (!silence) at(kin.contact, e ? L('当下', 'Now') : 'c(φ)', 'raw c-ik backed small', 9, null, true);
    }
    // the silence scene, and any rolling at ratio 1 (where nothing moves), carry λ on a dial around the world sphere
    if (silence || R.equal) {
      sc.circle(CW, [0, 1, 0], DIAL, { color: P.ink, width: 1.1, dash: [3, 5], alpha: 0.6 });
      at(dialAt(R.phi), `φ = ${Math.round(R.phi * 180 / PI)}°`, 'raw c-ik backed small', 8, null, true);
      return dialAt(R.phi);
    }
    return kin.contact;
  }
  const rollAnchor = (lam) => {
    const phi = TAU * lam;
    const ro = ratioOf(S.ratio);
    if (S.scene === 'silence' || (ro.p === 1 && ro.q === 1)) return dialAt(phi);
    return hypoF(ro.rf, 1, phi).contact;
  };

  /* -- scene 5: the sphere family, the primitive ray and the zoom -- */
  const FAMILY = [2, 1, 1 / 2, 1 / 4, 1 / 8];
  function drawProjective(Mx, at) {
    const pr = Mx.proj, ray = pr.ray, e = ego();
    floor('projective');
    FAMILY.forEach((R) => cutSphere(`fam-${R}`, [0, 0, R], R, R === 1 ? P.violet : P.cyan, { nu: R < 0.3 ? 8 : 12, nv: R < 0.3 ? 26 : 40, glass: 0.035, range: R === 1 ? [-0.7, 1.7] : [-1.1, 1.9] }));
    sc.ring(O3, { color: P.ink, r: 6.5, normal: [0, 0, 1], key: 'now' });
    record('kissingNow', O3, { plane: 0 });
    const nrm = ray.usable ? v3.unit([-ray.d[1], ray.d[0], 0]) : [0, 1, 0];
    sc.circle([0, 0, pr.R], v3.len(nrm) > 1e-9 ? nrm : [0, 1, 0], pr.R, { color: P.cyan, width: 1.8, alpha: 0.95 });
    record('zoomSpherePole', pr.pole, { c: [0, 0, pr.R], r: pr.R });
    if (ray.usable) {
      const end = v3.scale(ray.pierce[4].pf, 1.12);
      sc.line([O3, end], { color: P.ink, width: 1.3, dash: [6, 4], alpha: 0.85 });
      sc.arrow(v3.scale(end, 0.94), end, { color: P.ink, width: 1.3, headSize: 9 });
      ray.pierce.forEach((pt, i) => {
        const R = FAMILY[4 - i];
        sc.bead(pt.pf, { key: `pierce-${i}`, color: R === 1 ? P.violet : P.cyan, r: R === 1 ? 4.4 : 3.8 });
        record(`pierce_${pt.R.replace('/', '_')}`, pt.pf, { c: [0, 0, R], r: R });
      });
      record('zoomPoint', pr.zoom, { c: [0, 0, pr.R], r: pr.R });
      at(end, ray.atInfinity ? L(`→ ∞ · ${fmtRay(ray.canon)}`, `→ ∞ · ${fmtRay(ray.canon)}`) : (e ? L(`本原射线 ${fmtRay(ray.canon)}`, `primitive ray ${fmtRay(ray.canon)}`) : `${fmtRay(ray.canon)} · d = (${ray.d.join(', ').replace(/-/g, '−')})`), 'raw c-ik backed small', 8, [1, -0.4]);
      at(ray.pierce[3].pf, `P${SUB('1')} = (${ray.pierce[3].p.join(', ')})`, 'raw c-vi backed small', 7, [-1, -0.3]);
      at(pr.zoom, `R ${zoomRRel(S.lam)} · κ = ${ray.kappa}`, 'raw c-cy backed small', 9, [1, 0.6]);
    } else {
      at(O3, e ? L('[1:0:0:0] = 0 · 当下', '[1:0:0:0] = 0 · Now') : L('[1:0:0:0] 是吻点 0', '[1:0:0:0] is the kissing point 0'), 'raw c-ik backed small', 9, [-1, 0.6]);
      at(pr.pole, zoomRExact(S.lam) ? `S(${zoomRStr(S.lam)})` : `S(≈${zoomRStr(S.lam)})`, 'raw c-cy backed small', 7, [0.6, -1]);
    }
    at([0, 0, 4], e ? L('尺度族 S(R)', 'scale family S(R)') : 'S(1/8) … S(2)', 'raw c-cy backed small', 5, [0.5, -1]);
    return ray.usable ? pr.zoom : pr.pole;
  }
  const projAnchor = (lam) => {
    const ray = rayOf(S.ray), R = zoomR(lam);
    if (!ray.usable) return [0, 0, 2 * R];
    const dd = ray.d.reduce((s, x) => s + x * x, 0), t = 2 * R * ray.d[2] / dd;
    return ray.d.map((x) => x * t);
  };

  /* ---------- the handle: λ along the path of the scene ---------- */
  const handle = $('stageHandle');
  const anchorAt = (lam) => (S.scene === 'tangent' ? tangentAnchor(lam) : S.scene === 'kissing' ? kissingAnchor(lam) : S.scene === 'projective' ? projAnchor(lam) : rollAnchor(lam));
  function placeHandle(q) {
    const show = !!q && !TRV.still;
    handle.hidden = !show;
    if (!show) return;
    handle.style.left = `${q[0].toFixed(1)}px`; handle.style.top = `${q[1].toFixed(1)}px`;
  }
  function pointerXY(ev) { const b = stageEl.getBoundingClientRect(); return [ev.clientX - b.left - stageEl.clientLeft, ev.clientY - b.top - stageEl.clientTop]; }
  // the λ whose projected anchor lies nearest the stage point (x, y)
  function valueAtPoint(x, y) {
    let best = S.lam, bd = Infinity;
    for (let k = 0; k <= 200; k++) { const a = anchorAt(k / 200); if (!a) continue; const q = sc.p(a), dd = Math.hypot(q[0] - x, q[1] - y); if (dd < bd - 1e-9) { bd = dd; best = k / 200; } }
    return best;
  }
  const endDrag = (ev) => {
    if (!dragging || (ev && ev.pointerId != null && ev.pointerId !== dragging.pointer)) return;
    try { if (handle.hasPointerCapture(dragging.pointer)) handle.releasePointerCapture(dragging.pointer); } catch (e) { /* already released */ }
    dragging = null; handle.classList.remove('dragging'); paint();
  };
  handle.addEventListener('pointerdown', (ev) => {
    if (ev.button > 0 || TRV.still) return;
    ev.preventDefault(); ev.stopPropagation();
    leave();
    // keep the grab offset: an off-centre press moves λ by the pointer's displacement, not by where it landed in the ring
    const [px0, py0] = pointerXY(ev);
    const a0 = anchorAt(S.lam);
    const q0 = a0 ? sc.p(a0) : [px0, py0];
    dragging = { pointer: ev.pointerId, startX: px0, startY: py0, startLam: S.lam, offsetX: q0[0] - px0, offsetY: q0[1] - py0 };
    handle.classList.add('dragging');
    try { handle.setPointerCapture(ev.pointerId); } catch (e) { /* synthetic events carry no capture */ }
  });
  handle.addEventListener('pointermove', (ev) => {
    if (!dragging || ev.pointerId !== dragging.pointer) return;
    ev.preventDefault();
    const [px, py] = pointerXY(ev);
    // zero net displacement (a stationary move or a return to the press point) keeps the starting λ
    if (Math.hypot(px - dragging.startX, py - dragging.startY) < 0.5) { clock.set(dragging.startLam); return; }
    const next = valueAtPoint(px + dragging.offsetX, py + dragging.offsetY);
    clock.set(Math.round(next * 200) / 200);
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) handle.addEventListener(type, endDrag);
  handle.addEventListener('keydown', (ev) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(ev.key)) return;
    ev.preventDefault(); ev.stopPropagation(); leave();
    const k = ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 1 : -1;
    clock.set(clamp(Math.round((S.lam + 0.02 * k) * 100) / 100, 0, 1));
  });

  /* ---------- HUD, legend, readouts ---------- */
  const atEnd = () => Math.abs(S.lam - 1) < 1e-9;
  const deg = (phi) => `${Math.round(phi * 180 / PI)}°`;
  const LEGENDS = {
    tangent: () => [['vi', ego() ? L('世界球 S(1)', 'world sphere S(1)') : L('世界球 S(1)', 'world sphere S(1)')], ['cy', ego() ? L('自我弧面 S(1/8) · 探针', 'self arc S(1/8) · probe') : L('凯莱弧面 S(1/8) · 探针', 'Cayley arc S(1/8) · probe')], ['mg', ego() ? L('预测误差 ℰ', 'prediction error ℰ') : L('残差 ℰ：柱与弦', 'residual ℰ: bar and chord')], ['ik', L('地板 z = 0 · 吻点 0', 'floor z = 0 · kissing point 0')]],
    kissing: () => [['vi', L('世界球 S(1)', 'world sphere S(1)')], ['cy', L('S(R₁) · 探针', 'S(R₁) · probe')], ['mg', ego() ? L('失配：预测误差', 'mismatch: prediction error') : L('失配弦 ℰ', 'mismatch chord ℰ')], ['ik', ego() ? L('当下 0', 'Now 0') : L('吻点 0', 'kissing point 0')]],
    rolling: () => [['vi', L('世界球 S(1)', 'world sphere S(1)')], ['cy', ego() ? L('自我球 · 辐条', 'self-sphere · spoke') : L('S(R₁) · 辐条', 'S(R₁) · spoke')], ['mg', L('内摆线 · 标记', 'hypocycloid · marker')], ['ik', L('中心连线 · 尖点', 'line of centres · cusps')]],
    silence: () => [['vi', L('世界球 S(1)', 'world sphere S(1)')], ['cy', ego() ? L('自我球', 'self-sphere') : 'S(R₁)'], ['mg', L('内摆线 · 标记', 'hypocycloid · marker')], ['ik', L('表盘 φ', 'dial φ')]],
    projective: () => (rayOf(S.ray).usable
      ? [['cy', L('球族 S(R) · 穿刺点', 'family S(R) · piercings')], ['vi', 'S(1) · P₁'], ['ik', ego() ? L('本原射线 · 当下 0', 'primitive ray · Now 0') : L('本原射线 · 吻点 0', 'primitive ray · point 0')]]
      : [['cy', L('球族 S(R)', 'family S(R)')], ['vi', 'S(1)'], ['ik', ego() ? L('d = 0 · 当下 0', 'd = 0 · Now 0') : L('d = 0 · 公共吻点 0', 'd = 0 · shared kissing point 0')]])
  };
  function hudText(Mx) {
    const e = ego();
    let big, sub;
    if (S.scene === 'tangent') {
      const t = Mx.tan, ex = t.ex;
      big = atEnd() ? `ℰ${SUB('1')}(${ex.u}, 0, 0) = ${ex.Eflat} · ℰ(p${SUB('1/8')}) = ${ex.E}` : `ℰ${SUB('1')} = ${fix(t.Eflat, 3)} · ℰ(p${SUB('1/8')}) = ${fix(t.Earc, 4)}`;
      sub = e ? L(`平的错觉：离开“当下”误差无界膨胀；弧面自我把误差收在 ${ex.sup} 以内`, `flat delusion: away from "Now" the error swells without bound; the arc self keeps it within ${ex.sup}`)
        : L(`平面残差 x² 无界；弧面残差 |ℰ| ≤ 4R₁|R₁ − R₂| = ${ex.sup}`, `plane residual x² unbounded; arc residual |ℰ| ≤ 4R₁|R₁ − R₂| = ${ex.sup}`);
    } else if (S.scene === 'kissing') {
      const k = Mx.kis, ex = k.ex;
      big = `S(${ex.R}) ∩ S(1) = {0} · ℰ = ${atEnd() ? ex.Eend : fix(k.E, 4)}`;
      sub = e ? L('两个尺度只在“当下”一点相吻，离开它处处失配', 'two scales kiss only at "Now"; away from it they mismatch everywhere')
        : L(`Jet2：z ≡ η²/(2R) · 失配系数 (R₂ − R₁)/(2R₁R₂) = ${ex.coef}`, `Jet2: z ≡ η²/(2R) · mismatch coefficient (R₂ − R₁)/(2R₁R₂) = ${ex.coef}`);
    } else if (S.scene === 'rolling' || S.scene === 'silence') {
      const R = Mx.roll, ex = R.ex;
      if (R.equal) {
        big = `R₁ = R₂ · ℰ ≡ 0 · μ = 0 · φ = ${deg(R.phi)}`;
        sub = e ? L('重合：误差为零，自我不再滚动，1 = 1', 'coincidence: zero error, the self stops rolling, 1 = 1') : L('中心偏移 0 · 环境自转 −(k − 1)φ = 0 · 内摆线缩成 0', 'centre offset 0 · ambient spin −(k − 1)φ = 0 · the hypocycloid shrinks to 0');
      } else {
        big = `k = ${ex.k} · φ = ${deg(R.phi)} · μ = ${ex.mu}`;
        sub = e ? L(`钉住 R₁ = ${ex.r}：${ex.mu} 的弧差推着自我球滚动${ex.cusps ? `，一圈触壁 ${ex.cusps} 次` : ''}（MODEL）`, `fixed at R₁ = ${ex.r}: the gap ${ex.mu} drives the self-sphere to roll${ex.cusps ? `, touching the wall ${ex.cusps} times an orbit` : ''} (MODEL)`)
          : L(`相对接触 kφ = ${fix(R.kin.perimeterTurn / TAU, 2)} 圈 · 环境 −(k − 1)φ = ${fix(R.kin.ambientSpin / TAU, 2)} 圈`, `relative to contact kφ = ${fix(R.kin.perimeterTurn / TAU, 2)} turns · ambient −(k − 1)φ = ${fix(R.kin.ambientSpin / TAU, 2)} turns`);
      }
    } else {
      const pr = Mx.proj, ray = pr.ray;
      big = `${fmtRay(ray.raw)} → ${fmtRay(ray.canon)} · R ${zoomRRel(S.lam)}`;
      sub = ray.usable ? (e ? L(`放下固定尺度：每个尺度上 κ = ${ray.kappa}，读数不变`, `scale released: κ = ${ray.kappa} at every scale, the reading unchanged`) : L(`κ = z/(2R) = ${ray.kappa} 在每个尺度上相同`, `κ = z/(2R) = ${ray.kappa} at every scale`))
        : L('[1:0:0:0] 落在吻点 0：所有球 S(R) 的公共点', '[1:0:0:0] lands on the kissing point 0, common to every S(R)');
    }
    $('hudBig').innerHTML = big; $('hudSub').innerHTML = sub;
    const items = LEGENDS[S.scene]();
    $('legend').innerHTML = items.map(([k, s]) => `<span><i class="sw ${k}"></i>${s}</span>`).join('');
  }
  const KEYS = {
    tangent: ['两个残差（平面 · 弧面）', 'Two residuals (plane · arc)'],
    kissing: ['离开 0 的失配 ℰ', 'Mismatch ℰ away from 0'],
    rolling: ['相对弧差 μ 与环境自转', 'Relative arc gap μ and ambient spin'],
    silence: ['残差、偏移与自转', 'Residual, offset and spin'],
    projective: ['本原代表', 'Primitive representative']
  };
  const NOTES_RO = {
    tangent: ['ℰ 是点对世界球的幂 |p − (0, 0, 1)|² − 1：地板上它等于 x² + y²；弧面上它等于 2(R₁ − R₂)z，z ≤ 2R₁ 把它整体压住。', 'ℰ is the power of the point with respect to the world sphere, |p − (0, 0, 1)|² − 1: on the floor it equals x² + y²; on the arc it equals 2(R₁ − R₂)z, held down everywhere by z ≤ 2R₁.'],
    kissing: ['两球方程相减得 2(R₂ − R₁)z = 0，代回得 x² + y² = 0：交集只有 0。Jet2 里 η 的系数迫使 z 没有一次项。', 'Subtracting the two sphere equations gives 2(R₂ − R₁)z = 0, and substituting back gives x² + y² = 0: the intersection is 0 alone. In Jet2 the coefficient of η forces z to have no linear term.'],
    rolling: ['μ = |ℰ|/(2R₂z) = |R₁ − R₂|/R₂ 与 (u, v) 无关。纯滚动：弧长 R₂φ = R₁ψ<sub>rel</sub>，所以 ψ<sub>rel</sub> = kφ，环境中的转角是 φ − kφ = −(k − 1)φ。', 'μ = |ℰ|/(2R₂z) = |R₁ − R₂|/R₂ does not depend on (u, v). Rolling without slip: arc length R₂φ = R₁ψ<sub>rel</sub>, so ψ<sub>rel</sub> = kφ, and the ambient angle is φ − kφ = −(k − 1)φ.'],
    silence: ['k = 1 时中心偏移 R₂ − R₁ = 0，环境自转 −(k − 1)φ = 0：表盘照走，球上什么都不动。', 'At k = 1 the centre offset R₂ − R₁ = 0 and the ambient spin −(k − 1)φ = 0: the dial keeps turning, nothing on the sphere moves.'],
    projective: ['除以四个坐标的最大公约数，再让第一个非零坐标为正；w = 0 也照此处理。对非零上升方向 d（d<sub>z</sub> &gt; 0，|d|² &gt; 0），射线与 S(R)（R &gt; 0）的非原点交点为 P<sub>R</sub> = (2R d<sub>z</sub>/|d|²)d（当且仅当有理半径 R ∈ ℚ<sub>&gt;0</sub> 时为有理点 P<sub>R</sub> ∈ ℚ³，如五个有理球 R ∈ {1/8, 1/4, 1/2, 1, 2}），而高度比 κ = z/(2R) = d<sub>z</sub>²/|d|² ∈ ℚ 对一切实尺度 R &gt; 0 均恒定不变。', 'Divide by the gcd of the four coordinates and make the first nonzero coordinate positive; w = 0 is handled the same way. For a nonzero upward direction d (d<sub>z</sub> &gt; 0, |d|² &gt; 0), the ray meets S(R) (R &gt; 0) away from 0 at P<sub>R</sub> = (2R d<sub>z</sub>/|d|²)d—a rational point P<sub>R</sub> ∈ ℚ³ if and only if R ∈ ℚ<sub>&gt;0</sub> (as on the five rational spheres R ∈ {1/8, 1/4, 1/2, 1, 2})—while the height ratio κ = z/(2R) = d<sub>z</sub>²/|d|² ∈ ℚ is invariant across every real scale R &gt; 0.'],
    // [4:0:0:0] → [1:0:0:0] has d = 0: no ray, no piercing quotient, only the point shared by every sphere
    projectiveOrigin: ['除以最大公约数 4 后，[4:0:0:0] 化为本原代表 [1:0:0:0]，空间方向 d = (0, 0, 0)（无方向射线穿刺，不适用穿刺分式）：它直接对应仿射接触原点 (0, 0, 0) ∈ ∩<sub>R&gt;0</sub> S(R)，即整族球唯一的公共吻点 0。', 'Dividing by gcd 4 reduces [4:0:0:0] to [1:0:0:0] with zero spatial direction d = (0, 0, 0) (no directional ray or piercing quotient applies): it represents the affine kissing origin (0, 0, 0) ∈ ∩<sub>R&gt;0</sub> S(R) shared by every sphere in the family.']
  };
  const FORMULA = {
    tangent: `ℰ = x² + y² + z² − 2R₂z · p${SUB('R')}(u, v) = (2R²u, 2R²v, 2R(u² + v²))/(R² + u² + v²)`,
    kissing: 'S(R₁) ∩ S(R₂) = {0} · z ≡ η²/(2R) (mod η³)',
    rolling: 'x = (R₂ − R₁) sin φ − R₁ sin((k − 1)φ) · z = R₂ − (R₂ − R₁) cos φ − R₁ cos((k − 1)φ)',
    silence: 'R₁ = R₂ ⇒ ℰ ≡ 0 · k − 1 = 0',
    projective: '[w : x : y : z] ↦ ±[w : x : y : z]/gcd · κ(kp, kq) = κ(p, q)'
  };
  const CTL_NOTES = {
    tangent: ['λ 把两个探针从 0 推出去：地板上到 x = λu，弧面上到 p₁/₈(λu, 0)。右上角选 u。', 'λ pushes both probes out of 0: on the floor to x = λu, on the arc to p₁/₈(λu, 0). Choose u top right.'],
    kissing: ['λ 把青色探针沿 S(R₁) 推到 u = 4R₁λ（子午角到 2 arctan 4 ≈ 152°）。右上角选 R₁，世界球 R₂ = 1。', 'λ pushes the cyan probe along S(R₁) to u = 4R₁λ (meridian angle up to 2 arctan 4 ≈ 152°). Choose R₁ top right; the world sphere has R₂ = 1.'],
    rolling: ['λ 是公转的份额，φ = 2πλ。右上角选半径比 R₁/R₂。', 'λ is the share of the orbit, φ = 2πλ. Choose the radius ratio R₁/R₂ top right.'],
    silence: ['λ 是表盘上的 φ = 2πλ。右上角选半径比，1 是重合。', 'λ is the dial angle φ = 2πλ. Choose the radius ratio top right; 1 is coincidence.'],
    projective: ['λ 让缩放 R = 2<sup>4λ − 3</sup> 从 1/8 长到 2；λ = 0、1/4、1/2、3/4、1 落在五个有理球上。右上角选射线的一个代表。', 'λ grows the zoom R = 2<sup>4λ − 3</sup> from 1/8 to 2; λ = 0, 1/4, 1/2, 3/4 and 1 land on the five rational spheres. Choose a representative of the ray top right.']
  };
  const PILLS = {
    tangent: () => `u <strong>${qstr(qparse(S.u))}</strong>`, kissing: () => `R₁ <strong>${qstr(qparse(S.rNear))}</strong>`, rolling: () => `R₁/R₂ <strong>${qstr(qparse(S.ratio))}</strong>`,
    silence: () => `R₁/R₂ <strong>${qstr(qparse(S.silence))}</strong>`, projective: () => `<strong>${fmtRay(rayOf(S.ray).canon)}</strong>`
  };
  const tauText = (t) => `λ ${fix(clamp(t, 0, 1), 2)} <small>/ 1</small>`;
  function drawText(Mx) {
    const e = ego();
    $('roKeyLabel').innerHTML = L(...KEYS[S.scene]);
    let key, ksub;
    if (S.scene === 'tangent') { const t = Mx.tan; key = `${fix(t.Eflat, 2)} · ${fix(t.Earc, 4)}`; ksub = ` · ${L('弧面上确界', 'arc supremum')} ${t.ex.sup}`; }
    else if (S.scene === 'kissing') { const k = Mx.kis; key = `ℰ = ${fix(k.E, 4)}`; ksub = ` · ${k.u < 1e-9 ? L('在 0：两球相吻', 'at 0: the spheres kiss') : L('离开 0：不为零', 'away from 0: nonzero')}`; }
    else if (S.scene === 'rolling') { const R = Mx.roll; key = `μ = ${R.ex.mu}`; ksub = ` · ${L('环境自转', 'ambient spin')} ${fix(R.kin.ambientSpin / TAU, 2)} ${L('圈', 'turns')}`; }
    else if (S.scene === 'silence') { const R = Mx.roll; key = R.equal ? 'ℰ ≡ 0' : `μ = ${R.ex.mu}`; ksub = ` · ${L('偏移', 'offset')} ${R.ex.offset} · ${L('自转速率', 'spin rate')} ${R.ex.spinRate}`; }
    else { const ray = Mx.proj.ray; key = fmtRay(ray.canon); ksub = ` · gcd ${ray.g}${ray.sign < 0 ? ` · ${L('变号', 'sign flipped')}` : ''}`; }
    $('roKey').innerHTML = key; $('roKeySub').innerHTML = ksub;
    const tx = tangentExact(S.u), kx = kissingExact(S.rNear), rx = rollExact(S.ratio), sx = rollExact(S.silence), ray = rayOf(S.ray);
    $('roTangent').innerHTML = `u = ${tx.u}: ${L('平面', 'plane')} ℰ${SUB('1')}(${tx.u}, 0, 0) = ${tx.Eflat} · p${SUB('1/8')}(${tx.u}, 0) = (${tx.p.join(', ')}) · ℰ = ${tx.E} · ${L('上确界', 'sup')} ${tx.sup}`;
    $('roKissing').innerHTML = `R₁ = ${kx.R}: Δz = ${kx.coef} η² · |${kx.zSelf} − ${kx.zWorld}| = ${kx.coefAbs} · 6 × 6: ${radiusPool().diagonalZeros} ${L('个零', 'zeros')}, ${radiusPool().offDiagonalNonzeros} ${L('个非零', 'nonzero')}`;
    $('roRolling').innerHTML = `R₁/R₂ = ${rx.r}: k = ${rx.k} · ${L('偏移', 'offset')} ${rx.offset} · ψ${SUB('rel')} = ${rx.k}φ · θ${SUB('spin')} = −${rx.spinRate}φ · μ = ${rx.mu}`;
    $('roSilence').innerHTML = `R₁/R₂ = ${sx.r}: ${sx.r === '1' ? 'ℰ ≡ 0' : `|ℰ| ≤ ${sx.sup}`} · μ = ${sx.mu} · ${L('偏移', 'offset')} ${sx.offset} · ${L('自转', 'spin')} −${sx.spinRate}φ`;
    $('roProjective').innerHTML = `${fmtRay(ray.raw)} → ${fmtRay(ray.canon)} · ${ray.usable ? `κ = ${ray.kappa} · P${SUB('1')} = (${ray.pierce[3].p.join(', ')})` : L('吻点 0', 'the kissing point 0')}${ray.affine ? ` · ${L('仿射点', 'affine point')} (${ray.affine.join(', ')}) ∈ ${ray.affineR ? `S(${ray.affineR})` : `∩${SUB('R>0')} S(R)`}` : ray.atInfinity ? ` · ${L('无穷远方向', 'direction at infinity')}` : ''}`;
    $('roNote').innerHTML = L(...(S.scene === 'projective' && !ray.usable ? NOTES_RO.projectiveOrigin : NOTES_RO[S.scene]));
    $('ctlNote').innerHTML = L(...CTL_NOTES[S.scene]);
    $('targetPill').innerHTML = PILLS[S.scene]();
    $('lensPill').innerHTML = e ? '<span class="zh">观察者意识读法</span><span class="en">CONSCIOUSNESS READING</span>' : '<span class="zh">几何与射流透镜</span><span class="en">GEOMETRY &amp; JET LENS</span>';
    $('hint').innerHTML = L('拖琥珀圆环改 λ · 拖空白处转视角 · 按 L 切透镜', 'drag the amber ring for λ · drag empty space to orbit · press L for the lens');
    $('formula').innerHTML = FORMULA[S.scene];
    $('tau').innerHTML = tauText(S.lam);
    fLam.set(S.lam);
  }
  /* the NUM box lists what the page computes, from the probes themselves */
  function benches() {
    const t10 = tangentExact('10'), t16 = tangentExact('1/16'), k43 = kissingExact('4/3'), pool = radiusPool(), r8 = rollExact('1/8'), r1 = rollExact('1');
    const cusps = Array.from({ length: 8 }, (_, m) => hypoF(1 / 8, 1, TAU * m / 8)).map((h) => Math.abs(v3.len(v3.sub(h.marker, CW)) - 1));
    const cuspErr = Math.max(...cusps), muSame = ['1/16', '1', '10'].every((u) => tangentExact(u).mu === '7/8');
    const still = [PI / 3, PI, 5 * PI / 3].every((ph) => v3.len(hypoF(1, 1, ph).marker) < 1e-12);
    const zeroE = ['1/16', '1', '10'].map((u) => qstr(sphereResQ(Q1, arcQ(Q1, qparse(u), QZ))));
    const r1235 = rayOf('8:16:24:40'), rneg = rayOf('-8:-16:-24:-40'), r0 = rayOf('0:-4:6:-10'), rnow = rayOf('4:0:0:0');
    const allOn = r1235.pierce.every((p) => p.onSphere) && r0.pierce.every((p) => p.onSphere);
    const inv = (() => { const p = arcQ(Q1, Q(3, 2), Q(1, 2)), n2 = qadd(qadd(qsq(p[0]), qsq(p[1])), qsq(p[2])); return { p: p.map(qstr), n2: qstr(n2), q: p.map((c) => qstr(qdiv(c, n2))) }; })();
    const zh = {
      tangent: `ℰ₁(10, 0, 0) = ${t10.Eflat}；p₁/₈(10, 0) = (${t10.p.join(', ')}) 在 S(1/8) 上（残差 ${t10.selfRes}），ℰ = ${t10.E}，|ℰ| ${t10.below ? '<' : '≥'} ${t10.sup}；p₁/₈(1/16, 0) = (${t16.p.join(', ')})，ℰ = ${t16.E}；从 0 到 p(±1/16, 0)、p(0, 1/16) 的三条弦 det G₃ = ${t16.gram}，平面上对应三点 det G₃ = ${t16.flatGram}`,
      kissing: `Jet2 解 η² + z² − 2Rz ≡ 0 ${k43.jetOk ? '成立' : '不成立'}：R = 4/3 给 z ≡ ${k43.zSelf} η²，R = 1 给 ${k43.zWorld} η²，系数之差 ${k43.coef}；半径池 6 × 6 对角 ${pool.diagonalZeros} 个零、非对角 ${pool.offDiagonalNonzeros} 个非零`,
      rolling: `R₁/R₂ = 1/8：k = ${r8.k}，中心偏移 ${r8.offset}，自转速率 ${r8.spinRate}，μ = ${r8.mu}，在 u = 1/16、1、10 上相同${muSame ? '' : '（不同）'}；8 个尖点到世界球心的距离与 1 之差 ≤ ${cuspErr.toExponential(1)}`,
      silence: `R₁ = R₂ = 1：ℰ(u = 1/16, 1, 10) = ${zeroE.join('、')}；k − 1 = ${r1.spinRate}；标记点在 φ = π/3、π、5π/3 ${still ? '都停在 0' : '没有停在 0'}`,
      projective: `${fmtRay(r1235.raw)}、${fmtRay(rneg.raw)} → ${fmtRay(r1235.canon)}、${fmtRay(rneg.canon)}；${fmtRay(r0.raw)} → ${fmtRay(r0.canon)}；${fmtRay(rnow.raw)} → ${fmtRay(rnow.canon)}；两条射线在 S(1/8) … S(2) 上的穿刺点${allOn ? '都' : '不都'}在各自球面上，κ = ${r1235.kappa}；反演把 S(1) 上的点 p₁(3/2, 1/2) = (${inv.p.join(', ')})（|p₁|² = ${inv.n2}）送到 (${inv.q.join(', ')})（z = ${inv.q[2]}）`
    };
    const en = {
      tangent: `ℰ₁(10, 0, 0) = ${t10.Eflat}; p₁/₈(10, 0) = (${t10.p.join(', ')}) lies on S(1/8) (residual ${t10.selfRes}), ℰ = ${t10.E}, |ℰ| ${t10.below ? '<' : '≥'} ${t10.sup}; p₁/₈(1/16, 0) = (${t16.p.join(', ')}), ℰ = ${t16.E}; the three chords from 0 to p(±1/16, 0), p(0, 1/16) give det G₃ = ${t16.gram}, the matching three floor points det G₃ = ${t16.flatGram}`,
      kissing: `Jet2 solution of η² + z² − 2Rz ≡ 0 ${k43.jetOk ? 'holds' : 'fails'}: R = 4/3 gives z ≡ ${k43.zSelf} η², R = 1 gives ${k43.zWorld} η², coefficient difference ${k43.coef}; radius pool 6 × 6: ${pool.diagonalZeros} zeros on the diagonal, ${pool.offDiagonalNonzeros} nonzero entries off it`,
      rolling: `R₁/R₂ = 1/8: k = ${r8.k}, centre offset ${r8.offset}, spin rate ${r8.spinRate}, μ = ${r8.mu}, the same at u = 1/16, 1 and 10${muSame ? '' : ' (not the same)'}; the 8 cusps lie at distance 1 from the world centre to within ${cuspErr.toExponential(1)}`,
      silence: `R₁ = R₂ = 1: ℰ(u = 1/16, 1, 10) = ${zeroE.join(', ')}; k − 1 = ${r1.spinRate}; the marker ${still ? 'stays at 0' : 'does not stay at 0'} at φ = π/3, π and 5π/3`,
      projective: `${fmtRay(r1235.raw)} and ${fmtRay(rneg.raw)} → ${fmtRay(r1235.canon)} and ${fmtRay(rneg.canon)}; ${fmtRay(r0.raw)} → ${fmtRay(r0.canon)}; ${fmtRay(rnow.raw)} → ${fmtRay(rnow.canon)}; the piercing points of both rays on S(1/8) … S(2) ${allOn ? 'all lie' : 'do not all lie'} on their spheres, κ = ${r1235.kappa}; inversion sends p₁(3/2, 1/2) = (${inv.p.join(', ')}) (|p₁|² = ${inv.n2}) on S(1) to (${inv.q.join(', ')}) (z = ${inv.q[2]})`
    };
    document.querySelectorAll('[data-bench]').forEach((el) => { const k = el.dataset.bench, inEn = !!el.closest('.en'); el.textContent = (inEn ? en : zh)[k] || '—'; });
  }

  /* ---------- strip plot ---------- */
  const PLOTS = {
    tangent: ['平面残差 ℰ₁ = u² 对比弧面残差 4R₁(R₁ − R₂)u²/(R₁² + u²)', 'Plane residual ℰ₁ = u² against the arc residual 4R₁(R₁ − R₂)u²/(R₁² + u²)'],
    kissing: ['Jet2 矢高 z ≡ η²/(2R) 的两条抛物线，与半径池的 6 × 6 矩阵', 'The two Jet2 sagitta parabolas z ≡ η²/(2R) and the 6 × 6 matrix of the radius pool'],
    rolling: ['一圈公转里的转数：相对接触 kφ、环境反转 (k − 1)φ 与公转 φ', 'Turns in one orbit: relative to the contact kφ, ambient counter-rotation (k − 1)φ and the orbit φ'],
    silence: ['四个半径比的环境自转 (k − 1)φ：比为 1 时是一条平线', 'Ambient spin (k − 1)φ of four radius ratios: a flat line at ratio 1'],
    projective: ['缩放代表的四个坐标与各尺度上的 κ = z/(2R)', 'The four coordinates of a scaled representative and κ = z/(2R) at every scale'],
    projectiveOrigin: ['缩放代表的四个坐标；d = 0 时没有 κ，只剩公共吻点 0', 'The four coordinates of a scaled representative; d = 0 has no κ, only the shared kissing point 0']
  };
  function drawPlot(Mx) {
    const cv = $('plot');
    if (TRV.thumbMode || !cv.clientWidth || !cv.clientHeight) return;
    const pad = [34, 12, 10, 22], sc0 = S.scene, W = cv.clientWidth;
    $('plotTitle').innerHTML = L(...(sc0 === 'projective' && !Mx.proj.ray.usable ? PLOTS.projectiveOrigin : PLOTS[sc0]));
    let meta = '';
    if (sc0 === 'tangent') {
      const t = Mx.tan, uMax = Math.max(1, t.uf), r = 1 / 8, sup = 7 / 16;
      const g = kit.plot(cv, { x: [0, uMax * 1.04], y: [-0.62, 2.3], pad });
      const ticks = uMax >= 10 ? [0, 2, 4, 6, 8, 10] : uMax >= 2 ? [0, 0.5, 1, 1.5, 2] : [0, 0.25, 0.5, 0.75, 1];
      g.axes({ xTicks: ticks, yTicks: [[-sup, '−7/16'], 0, 1, 2], xLabel: 'u' });
      g.hline(0, P.dim, { dash: [3, 3] });
      g.hline(-sup, P.cyan, { dash: [4, 3], alpha: 0.7 });
      const xs = Array.from({ length: 241 }, (_, i) => uMax * 1.04 * i / 240);
      g.line(xs.filter((x) => x * x <= 2.3).map((x) => [x, x * x]), P.magenta, { width: 2.2 });
      g.line(xs.map((x) => [x, 4 * r * (r - 1) * x * x / (r * r + x * x)]), P.cyan, { width: 2.2 });
      g.vline(t.lu, P.ink, { alpha: 0.8 });
      if (t.lu * t.lu <= 2.3) g.dot(t.lu, t.lu * t.lu, P.ink, 3.4);
      g.dot(t.lu, t.Earc, P.ink, 3.4);
      g.text(Math.min(Math.sqrt(2.3), uMax) * 0.98, 2.0, L('ℰ₁ = u²', 'ℰ₁ = u²'), P.magenta, { align: 'right', size: 10.5 });
      g.text(uMax, -0.25, L('弧面 ℰ → −7/16', 'arc ℰ → −7/16'), P.cyan, { align: 'right', size: 10.5 });
      meta = `λu = ${fix(t.lu, 3)} · ℰ₁ = ${fix(t.Eflat, 2)} · ℰ = ${fix(t.Earc, 4)}`;
    } else if (sc0 === 'kissing') {
      const k = Mx.kis, r = k.r, split = Math.round(W * 0.5);
      const g = kit.plot(cv, { x: [-1.1, 1.1], y: [0, 0.95], pad: [34, W - split + 6, 10, 22] });
      g.axes({ xTicks: [-1, 0, 1], yTicks: [0, 0.5], xLabel: 'η' });
      const xs = Array.from({ length: 121 }, (_, i) => -1.1 + 2.2 * i / 120);
      const zs = (x) => Math.min(0.95, x * x / (2 * r)), zw = (x) => Math.min(0.95, x * x / 2);
      g.poly([...xs.map((x) => [x, zs(x)]), ...xs.slice().reverse().map((x) => [x, zw(x)])], P.magenta, { alpha: 0.22 });
      g.line(xs.map((x) => [x, zw(x)]), P.violet, { width: 2 });
      g.line(xs.map((x) => [x, zs(x)]), P.cyan, { width: 2 });
      g.vline(clamp(k.eta, -1.1, 1.1), P.ink, { alpha: 0.8 });
      g.text(-1.05, 0.85, `η²/(2 · ${k.ex.R})`, P.cyan, { align: 'left', size: 10 });
      g.text(1.05, 0.12, 'η²/2', P.violet, { align: 'right', size: 10 });
      const pool = radiusPool(), m = kit.plot(cv, { x: [-1.6, 6.2], y: [0, 6], pad: [split + 4, 8, 10, 22], clear: false, equal: true });
      pool.sign.forEach((row, i) => row.forEach((s, j) => {
        const x0 = j, y0 = 5 - i;
        if (s === 0) m.rect(x0 + 0.08, y0 + 0.08, x0 + 0.92, y0 + 0.92, P.ink, { alpha: 0, stroke: P.ink, strokeAlpha: 0.8 });
        else m.rect(x0 + 0.08, y0 + 0.08, x0 + 0.92, y0 + 0.92, s > 0 ? P.cyan : P.magenta, { alpha: 0.8 });
      }));
      // the column of the world radius R₂ = 1 in ink; the cell of the current R₁ (when it is in the pool) in violet
      const col = POOL.indexOf('1'), row = POOL.indexOf(S.rNear);
      m.rect(col + 0.02, 0.02, col + 0.98, 5.98, P.ink, { alpha: 0, stroke: P.ink, strokeAlpha: 0.55 });
      if (row >= 0) m.rect(col + 0.02, 5 - row + 0.02, col + 0.98, 5 - row + 0.98, P.violet, { alpha: 0, stroke: P.violet, strokeAlpha: 0.95, width: 1.8 });
      POOL.forEach((s, i) => m.text(-0.15, 5.5 - i, s, P.dim, { align: 'right', size: 9 }));
      meta = `|${k.ex.zSelf} − ${k.ex.zWorld}| = ${k.ex.coefAbs} · 6 × 6: ${pool.diagonalZeros} × 0, ${pool.offDiagonalNonzeros} × ≠ 0`;
    } else if (sc0 === 'rolling') {
      const R = Mx.roll, kf = R.ro.kf, top = Math.max(1.4, kf + 0.6);
      const g = kit.plot(cv, { x: [0, 1], y: [0, top], pad });
      const yt = kf >= 4 ? [0, 1, Math.round(kf - 1), Math.round(kf)] : [0, 1, 2].filter((y) => y <= top);
      g.axes({ xTicks: [0, 0.25, 0.5, 0.75, 1], yTicks: [...new Set(yt)], xLabel: 'φ/2π' });
      g.line([[0, 0], [1, kf]], P.cyan, { width: 2.2 });
      g.line([[0, 0], [1, kf - 1]], P.magenta, { width: 2.2 });
      g.line([[0, 0], [1, 1]], P.violet, { width: 2 });
      g.vline(S.lam, P.ink, { alpha: 0.8 });
      g.dot(S.lam, S.lam * kf, P.ink, 3.2);
      g.text(0.02, top * 0.88, `kφ = ${R.ex.k}φ`, P.cyan, { align: 'left', size: 10.5 });
      g.text(0.98, Math.max(0.2, (kf - 1) * 0.55), `(k − 1)φ = ${R.ex.spinRate}φ`, P.magenta, { align: 'right', size: 10.5 });
      meta = R.equal ? L('k = 1：两球重合，标记停在 0，环境自转为 0', 'k = 1: spheres coincide, marker stays at 0, ambient spin 0') : `${R.ex.k} = ${R.ex.spinRate} + 1 · φ = ${deg(R.phi)}`;
    } else if (sc0 === 'silence') {
      const g = kit.plot(cv, { x: [0, 1.18], y: [0, 7.6], pad });
      g.axes({ xTicks: [0, 0.25, 0.5, 0.75, 1], yTicks: [0, 1, 7], xLabel: 'φ/2π' });
      SIL_CHOICES.forEach((key) => {
        const ex = rollExact(key), rate = qnum(qparse(ex.spinRate)), cur = key === S.silence;
        g.line([[0, 0], [1, rate]], cur ? (key === '1' ? P.violet : P.magenta) : (key === '1' ? P.violet : P.cyan), { width: cur ? 2.6 : 1.5, alpha: cur ? 1 : 0.65 });
        g.text(1.02, Math.max(0.25, rate) + (key === '7/8' ? 0.35 : 0), key === '1' ? '0' : ex.spinRate, cur ? P.ink : P.dim, { align: 'left', size: 10 });
      });
      g.vline(S.lam, P.ink, { alpha: 0.75 });
      meta = L(`R₁/R₂ = ${rollExact(S.silence).r} · 自转 ${fix(Mx.roll.kin.ambientSpin / TAU, 2)} 圈`, `R₁/R₂ = ${rollExact(S.silence).r} · spin ${fix(Mx.roll.kin.ambientSpin / TAU, 2)} turns`);
    } else {
      const ray = Mx.proj.ray, split = Math.round(W * 0.5), lam = S.lam;
      const big = Math.max(...ray.raw.map((x) => Math.abs(x)), 1) * 1.12;
      const g = kit.plot(cv, { x: [-0.6, 3.6], y: [-big, big], pad: [34, W - split + 6, 10, 22] });
      g.axes({ xTicks: [[0, 'w'], [1, 'x'], [2, 'y'], [3, 'z']], yTicks: [-Math.round(big / 1.12), 0, Math.round(big / 1.12)] });
      g.hline(0, P.dim, { dash: [3, 3] });
      const gcd = Math.max(1, ray.g), flip = ray.sign < 0 && lam >= 0.5 ? -1 : 1, cur = ray.raw.map((x) => flip * x / Math.pow(gcd, lam));
      ray.raw.forEach((x, i) => { g.rect(i - 0.3, 0, i + 0.3, x, P.ink, { alpha: 0, stroke: P.dim, strokeAlpha: 0.8 }); });
      cur.forEach((x, i) => { g.rect(i - 0.2, 0, i + 0.2, x, x >= 0 ? P.cyan : P.magenta, { alpha: 0.85 }); });
      const k = kit.plot(cv, { x: [-3.3, 1.3], y: [0, 1.05], pad: [split + 30, 10, 10, 22], clear: false });
      k.axes({ xTicks: [[-3, '1/8'], [-2, '1/4'], [-1, '1/2'], [0, '1'], [1, '2']], yTicks: [0, 1], xLabel: 'R' });
      if (ray.usable) {
        k.line([[-3, ray.kappaF], [1, ray.kappaF]], P.cyan, { width: 2.2 });
        [-3, -2, -1, 0, 1].forEach((x) => k.dot(x, ray.kappaF, x === 0 ? P.violet : P.cyan, 3));
        k.dot(4 * lam - 3, ray.kappaF, P.ink, 3.6);
        k.text(-3.2, Math.min(0.97, ray.kappaF + 0.16), `κ = ${ray.kappa}`, P.cyan, { align: 'left', size: 10.5 });
      } else k.text(-1, 0.5, L('d = 0：只剩吻点 0', 'd = 0: only the point 0'), P.ink, { align: 'center', size: 10.5 });
      meta = `${fmtRay(cur.map((x) => (Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : Number(x.toFixed(2)))))} → ${fmtRay(ray.canon)}`;
    }
    $('plotMeta').innerHTML = meta;
  }

  // the progress field shares λ and its text with the rail label (#tau)
  const fLam = kit.field($('lamField'), { fmt: (v) => fix(v, 2), onInput: (v) => { leave(); clock.set(clamp(v, 0, 1)); } });
  const paint = kit.painter(() => {
    const Mx = model();
    hudText(Mx); TRV.hudFit();
    drawStage(Mx); drawText(Mx); drawPlot(Mx);
  }, [stageEl, $('plot')]);

  /* ---------- the rail: λ ---------- */
  const playBtn = $('playBtn');
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 1, t: 1, rate: 0.14, step: 0.05, loop: true,
    format: tauText,
    onChange: (t, C) => {
      S.lam = clamp(t, 0, 1);
      fLam.set(S.lam);
      playBtn.textContent = C.playing ? '❚❚' : '▷'; playBtn.setAttribute('aria-pressed', String(C.playing)); paint();
    }
  });
  playBtn.addEventListener('click', () => { stopBootPlay(); clock.toggle(); });
  $('rewindBtn').addEventListener('click', () => { leave(); clock.set(0); });
  $('rew').addEventListener('click', () => { leave(); clock.set(0); });
  // a reader who touches the rail ends the boot autoplay (its observer would otherwise restart the clock)
  let bootIO = null;
  function bootPlay() {
    if (TRV.still || TRV.figure) return;
    if (!TRV.embed || !window.IntersectionObserver) { clock.play(); return; }
    let started = false;
    bootIO = new IntersectionObserver((entries) => {
      const seen = entries[entries.length - 1].intersectionRatio >= 0.5;
      if (seen && !started) { started = true; clock.play(); } else if (!seen && clock.playing) clock.pause();
    }, { threshold: [0, 0.5, 1] });
    bootIO.observe(stageEl);
  }
  function stopBootPlay() { if (bootIO) { bootIO.disconnect(); bootIO = null; } }
  $('play').addEventListener('click', stopBootPlay, true);
  document.querySelector('footer.rail').addEventListener('pointerdown', stopBootPlay, true);
  $('now').addEventListener('pointerdown', stopBootPlay, true);
  // a manual seek on the rail leaves the card like #lamField does; clock.set and play ticks write the range without an input event
  $('now').addEventListener('input', () => { stopBootPlay(); cards.mark(null); }, true);
  document.addEventListener('keydown', (ev) => {
    if (ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    if (ev.key === ' ') { stopBootPlay(); return; }
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(ev.key)) {
      const t = ev.target, tag = t && t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable) || document.querySelector('.drawer:not([hidden])')) return;
      stopBootPlay(); cards.mark(null);
    }
  }, true);

  /* ---------- controls ---------- */
  let booting = true;
  function leave() { stopBootPlay(); cards.mark(null); clock.pause(); }
  function showGroup() { document.querySelectorAll('#targetChips .grp').forEach((g) => { g.hidden = g.dataset.for !== S.scene; }); }
  function setScene(v, quiet) {
    S.scene = SCENES.includes(v) ? v : 'tangent'; sceneChips.set(S.scene, true); showGroup(); FITTED = null;
    S.lam = clamp(clock.t, 0, 1);
    if ($('now').value !== String(S.lam)) $('now').value = String(S.lam);
    fLam.set(S.lam);
    $('tau').innerHTML = tauText(S.lam);
    if (!quiet) paint();
  }
  function setLens(v, quiet) { S.lens = v === 'ego' ? 'ego' : 'math'; $('lensToggleBtn').setAttribute('aria-pressed', String(S.lens === 'ego')); if (!quiet) paint(); }
  const pick = (list, v, dflt) => (list.includes(String(v).replace(/−/g, '-')) ? String(v).replace(/−/g, '-') : dflt);
  function setU(v) { S.u = pick(U_CHOICES, v, '10'); uChips.set(S.u, true); FITTED = null; }
  function setRNear(v) { S.rNear = pick(RN_CHOICES, v, '4/3'); rNearChips.set(S.rNear, true); FITTED = null; }
  function setRatio(v) { S.ratio = pick(RATIO_CHOICES, v, '1/8'); ratioChips.set(S.ratio, true); }
  function setSilence(v) { S.silence = pick(SIL_CHOICES, v, '1'); silenceChips.set(S.silence, true); }
  function setRay(v) { S.ray = pick(RAYS, v, '8:16:24:40'); rayChips.set(S.ray, true); FITTED = null; }
  const touch = () => { stopBootPlay(); cards.mark(null); };
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { touch(); setScene(v, true); sc.view(viewOf(S.scene), TRV.still ? 0 : 600); paint(); });
  const uChips = kit.chips($('uChips'), 'u', (v) => { touch(); setU(v); paint(); });
  const rNearChips = kit.chips($('rNearChips'), 'rnear', (v) => { touch(); setRNear(v); paint(); });
  const ratioChips = kit.chips($('ratioChips'), 'ratio', (v) => { touch(); setRatio(v); paint(); });
  const silenceChips = kit.chips($('silenceChips'), 'silence', (v) => { touch(); setSilence(v); paint(); });
  const rayChips = kit.chips($('rayChips'), 'ray', (v) => { touch(); setRay(v); sc.view(viewOf('projective'), TRV.still ? 0 : 600); paint(); });
  $('lensToggleBtn').addEventListener('click', () => { stopBootPlay(); setLens(S.lens === 'math' ? 'ego' : 'math'); });
  kit.keys({ l: () => setLens(S.lens === 'math' ? 'ego' : 'math') });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    'tangent-plane-divergence-vs-cayley-arc': { scene: 'tangent', u: '10', play: true, still: 'end' },
    'unequal-spheres-singleton-now-kissing': { scene: 'kissing', rNear: '4/3', play: true, still: 'end' },
    'seven-eighths-arc-gap-and-hypocycloid-rolling': { scene: 'rolling', ratio: '1/8', play: true, still: 'end' },
    'coincidence-crystal-silence-at-equal-radii': { scene: 'silence', silence: '1', play: true, still: 'end' },
    'projective-scale-release-t3q-awakening': { scene: 'projective', ray: '8:16:24:40', play: true, still: 'end' }
  };
  const NOTES = {
    'tangent-plane-divergence-vs-cayley-arc': ['地板是平的切平面 z = 0，紫色世界球 S(1) 与青色小球 S(1/8) 都在 0 处切于它。λ 让地板上的墨色探针沿 x 轴走到 x = λu，品红柱高是平面残差 ℰ₁ = x²，出框后柱顶加箭头，u = 10 时它是 100。同一个 λu 下，青色探针沿 S(1/8) 的子午线走到 p₁/₈(λu, 0)，品红短弦连到紫色球面上的对应点，残差 ℰ = −(7/4)z 的大小始终不超过 7/16；u = 10 时青色探针停在小球北极旁 (20/6401, 0, 1600/6401)。', 'The floor is the flat tangent plane z = 0; the violet world sphere S(1) and the small cyan sphere S(1/8) both touch it at 0. λ moves the ink probe on the floor along the x axis to x = λu; the magenta bar is the plane residual ℰ₁ = x², capped with an arrow once it leaves the frame, and it is 100 at u = 10. For the same λu the cyan probe moves along a meridian of S(1/8) to p₁/₈(λu, 0), and a short magenta chord joins it to the matching point on the violet sphere: the residual ℰ = −(7/4)z never exceeds 7/16 in size. At u = 10 the cyan probe stops next to the north pole of the small sphere, at (20/6401, 0, 1600/6401).'],
    'unequal-spheres-singleton-now-kissing': ['青色球 S(4/3) 与紫色世界球 S(1) 在 0 处相吻（墨环），λ = 0 时琥珀手柄就在这一点。λ 让青色探针沿 S(4/3) 的子午线离开 0，品红弦连到紫色球面上沿球心方向的对应点：弦只在 0 处长度为零。条带左边是两条 Jet2 矢高抛物线 z = η²/(2R)，品红夹缝的系数是 |3/8 − 1/2| = 1/8；右边是半径池的 6 × 6 矩阵，对角 6 格是空框（零），其余 30 格着色（不为零）。', 'The cyan sphere S(4/3) and the violet world sphere S(1) kiss at 0 (ink ring); at λ = 0 the amber handle sits on that point. λ moves the cyan probe along a meridian of S(4/3) away from 0, and a magenta chord joins it to the matching point of the violet sphere towards its centre: the chord has length zero only at 0. On the left of the strip are the two Jet2 sagitta parabolas z = η²/(2R), with the magenta gap of coefficient |3/8 − 1/2| = 1/8; on the right the 6 × 6 matrix of the radius pool, with 6 empty diagonal frames (zero) and 30 filled cells (nonzero).'],
    'seven-eighths-arc-gap-and-hypocycloid-rolling': ['世界球的前半已切开，子午面 (x, z) 露在里面。青色自我球 S(1/8) 沿紫色内壁纯滚动，琥珀手柄是吻点 c(φ)，φ = 2πλ。青色辐条从自我球心指向品红标记点，标记点画出品红的 8 尖内摆线，每个尖点都碰到内壁（灰点）。一圈公转里，接触在自我球上转 8 圈，自我球在环境中反转 7 圈：8 = 7 + 1。离开接触点的相对弧差处处是 7/8。', 'The front of the world sphere is cut away and the meridian plane (x, z) shows inside. The cyan self-sphere S(1/8) rolls without slip along the violet inner wall; the amber handle is the kissing point c(φ), φ = 2πλ. A cyan spoke points from the self centre to the magenta marker, which traces the magenta 8-cusped hypocycloid; every cusp touches the wall (grey dots). In one orbit the contact runs 8 times around the self-sphere, and the self-sphere counter-rotates 7 times in the ambient frame: 8 = 7 + 1. Away from the contact the relative arc gap is 7/8 everywhere.'],
    'coincidence-crystal-silence-at-equal-radii': ['半径比为 1：青色自我球与紫色世界球是同一个球（青色子午圆叠在紫色子午圆上），品红标记点停在 0，没有内摆线，也没有自转；墨色表盘上的手柄照样走完 φ 的一圈，球上什么都不动。按 1/8、1/2、7/8 对照：半径比越接近 1，中心偏移 1 − R₁ 与条带里的环境自转线越小。', 'Radius ratio 1: the cyan self-sphere and the violet world sphere are one sphere (the cyan meridian circle lies on the violet meridian), the magenta marker stays at 0, with no hypocycloid and no spin; the handle on the ink dial still runs through a full turn of φ while nothing on the sphere moves. Press 1/8, 1/2 or 7/8 to compare: the closer the ratio is to 1, the smaller the centre offset 1 − R₁ and the flatter the ambient-spin line in the strip.'],
    'projective-scale-release-t3q-awakening': ['青色与紫色的五个球是同一族 S(R)，R = 1/8、1/4、1/2、1、2，全在 0 处相切。墨色虚线是本原射线 [1:2:3:5] 的方向 d = (2, 3, 5)，d 的 z 分量 5 为正，所以它与每个球再交于一个有理点（青珠，S(1) 上是紫珠），后一个是前一个的 2 倍。λ 让缩放 R 从 1/8 连续长到 2，琥珀手柄沿射线穿过所有球，青色圆是当前尺度的球；条带左边，[8:16:24:40] 的四个坐标随 λ 缩成 [1:2:3:5]，右边的 κ = z/(2R) 在每个尺度上都是 25/38。换成 [4:0:0:0]，它化为 [1:0:0:0]，d = 0，没有射线可穿刺，只剩全族共有的吻点 0。', 'The five cyan and violet spheres are one family S(R), R = 1/8, 1/4, 1/2, 1 and 2, all tangent at 0. The dashed ink line is the direction d = (2, 3, 5) of the primitive ray [1:2:3:5]; its z component 5 is positive, so it meets each sphere again at a rational point (cyan beads, violet on S(1)), each twice the one before. λ grows the zoom R from 1/8 to 2, the amber handle runs along the ray through every sphere, and the cyan circle is the sphere of the current scale; on the left of the strip the four coordinates of [8:16:24:40] shrink to [1:2:3:5] as λ runs, and on the right κ = z/(2R) is 25/38 at every scale. Choose [4:0:0:0] instead: it reduces to [1:0:0:0] with d = 0, so no ray pierces the spheres and only the kissing point 0 shared by the whole family remains.']
  };
  // A cited figure has a fixed frame: one short sentence per card, no sub- or superscripts.
  const FIGURE_NOTES = {
    'tangent-plane-divergence-vs-cayley-arc': ['平面残差在 u = 10 时是 100，弧面残差 −2800/6401 不超过 7/16。', 'The plane residual is 100 at u = 10; the arc residual −2800/6401 stays within 7/16.'],
    'unequal-spheres-singleton-now-kissing': ['S(4/3) 与 S(1) 只在 0 相吻，品红弦在别处都不为零。', 'S(4/3) and S(1) kiss only at 0; the magenta chord is nonzero everywhere else.'],
    'seven-eighths-arc-gap-and-hypocycloid-rolling': ['自我球 S(1/8) 在内壁滚一圈，标记点画出 8 尖内摆线。', 'The self-sphere S(1/8) rolls once inside the wall and its marker traces an 8-cusped hypocycloid.'],
    'coincidence-crystal-silence-at-equal-radii': ['半径比为 1 时两球重合，标记点停在 0，滚动停止。', 'At radius ratio 1 the spheres coincide, the marker stays at 0 and the rolling stops.'],
    'projective-scale-release-t3q-awakening': ['射线 [1:2:3:5] 在五个有理球上穿出有理点，κ = 25/38 不随实尺度改变。', 'The ray [1:2:3:5] pierces the five rational spheres at rational points, and κ = 25/38 is unchanged across scales.']
  };
  function applyPreset(id) {
    const p = PRESETS[id];
    if (!booting) stopBootPlay();
    clock.pause();
    if (p.u != null) setU(p.u);
    if (p.rNear != null) setRNear(p.rNear);
    if (p.ratio != null) setRatio(p.ratio);
    if (p.silence != null) setSilence(p.silence);
    if (p.ray != null) setRay(p.ray);
    setScene(p.scene, true);
    sc.view(viewOf(p.scene), booting || TRV.still ? 0 : 600);
    if (TRV.still || (booting && (TRV.figure || !TRV.embed))) clock.set(p.still === 'end' ? clock.max : p.still);
    else clock.set(0);
    if (p.play && !TRV.still && (!booting || TRV.embed)) { if (booting) bootPlay(); else clock.play(); }
    paint();
  }
  const cards = kit.cards($('presets'), {
    presets: PRESETS, notes: TRV.figure ? Object.assign({}, NOTES, FIGURE_NOTES) : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、在舞台右上角换 u、R₁、半径比或射线代表，切透镜，拉 λ，拖琥珀圆环。随时可以再选一张卡。', 'Free play: switch the scene, change u, R₁, the radius ratio or the representative of the ray top right on the stage, flip the lens, pull λ, drag the amber ring. Pick a card again at any time.']
  });
  const tourBody = $('tourBody');
  const markStep = () => { const b = tourBody.querySelector('b'); if (b && b.id !== 'tourStep') b.id = 'tourStep'; };
  if (window.MutationObserver) new MutationObserver(markStep).observe(tourBody, { childList: true });
  // the pinned commit named in the evidence note and the drawer is read from the Lean links the build points at the lock,
  // before the drawer copies the evidence boxes
  function syncLockCommit() {
    const a = document.querySelector('a[data-lean-gid]');
    const m = a && /\/blob\/([0-9a-f]{40})\//.exec(a.getAttribute('href') || '');
    if (m) document.querySelectorAll('[data-lock-commit]').forEach((el) => { el.textContent = m[1]; });
  }
  syncLockCommit();
  // the drawer carries a copy of the evidence boxes, so a reader on a phone or in a book sees every layer there too
  const drawerEv = $('drawerEvidence');
  document.querySelectorAll('#basis .lean').forEach((b) => drawerEv.appendChild(b.cloneNode(true)));
  function syncMeta() {
    const m = document.querySelector('meta[name="description"]');
    if (!m || !m.dataset.contentEn) return;
    if (!m.dataset.contentZh) m.dataset.contentZh = m.getAttribute('content') || '';
    m.setAttribute('content', TRV.lang() === 'en' ? m.dataset.contentEn : m.dataset.contentZh);
  }
  syncMeta();
  benches();
  TRV.onLang(() => { syncMeta(); benches(); });
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe, cover, start ---------- */
  const stateNow = () => ({ preset: cards.current, scene: S.scene, lens: S.lens, lambda: S.lam, t: clock.t, playing: clock.playing,
    uChoice: S.u, rNearChoice: S.rNear, ratioChoice: S.ratio, silenceChoice: S.silence, rayChoice: S.ray });
  const rat = (x) => qparse(x);
  const pointOf = (pt) => (Array.isArray(pt) ? pt : [pt.x, pt.y, pt.z]).map(rat);
  const SAFE_MIN = BigInt(Number.MIN_SAFE_INTEGER), SAFE_MAX = BigInt(Number.MAX_SAFE_INTEGER);
  const releaseArgs = (...q) => releaseQ(q.map((s) => String(s).replace(/−/g, '-'))).canon;
  window.DREAM_ARC_DEBUG = Object.freeze({
    get state() {
      return JSON.parse(JSON.stringify(Object.assign(stateNow(), {
        activePoints: LAST.points, activeChecks: LAST.checks,
        camera: Object.assign({}, sc.cam), handle: FRAME ? FRAME.handle : null, labels: PLACED, stageFrame: FRAME
      })));
    },
    get snapshot() {
      return JSON.parse(JSON.stringify({ state: stateNow(), frame: FRAME, labels: PLACED, hud: { big: $('hudBig').textContent, sub: $('hudSub').textContent }, key: $('roKey').textContent,
        readouts: ['roTangent', 'roKissing', 'roRolling', 'roSilence', 'roProjective'].map((id) => $(id).textContent) }));
    },
    /** p_r(u, v) exactly, with the check x² + y² + z² − 2rz = 0. */
    arcSurfacePoint(r, u, v = 0) {
      const R = rat(r); if (qsign(R) <= 0) throw new RangeError('r must be positive');
      const p = arcQ(R, rat(u), rat(v)), res = sphereResQ(R, p);
      return { x: qascii(p[0]), y: qascii(p[1]), z: qascii(p[2]), num: p.map(qnum), residual: qascii(res), onSphere: res.n === 0n };
    },
    flatTangentPoint(x, y = 0) { const X = rat(x), Y = rat(y); return { x: qascii(X), y: qascii(Y), z: '0', num: [qnum(X), qnum(Y), 0] }; },
    /** (x² + y² + z²) − 2·rWorld·z for a point { x, y, z } or [x, y, z] of rationals. */
    worldSphereError(rWorld, pt) { return qout(sphereResQ(rat(rWorld), pointOf(pt))); },
    /** |ℰ_{rSelf→rWorld}(u, v)| / (2·rWorld·z) at p_rSelf(u, v); null at (u, v) = (0, 0), where z = 0. */
    relativeArcMismatch(rSelf, rWorld, u, v = 0) {
      const Rs = rat(rSelf), Rw = rat(rWorld), p = arcQ(Rs, rat(u), rat(v));
      if (p[2].n === 0n) return null;
      const E = sphereResQ(Rw, p), mu = qdiv(qabs(E), qmul(qmul(Q2, Rw), p[2]));
      return Object.assign(qout(mu), { E: qascii(E), point: p.map(qascii) });
    },
    globalErrorSupremum(rSelf, rWorld) { const Rs = rat(rSelf), Rw = rat(rWorld); return qout(qmul(qmul(Q4, Rs), qabs(qsub(Rs, Rw)))); },
    /** 1/(2·rModel) − 1/(2·rWorld), with the two sagitta jets solved in Jet2 = ℚ[η]/(η³). */
    jet2SagittaMismatch(rModel, rWorld) {
      const Rm = rat(rModel), Rw = rat(rWorld), jm = sagittaJet(Rm), jw = sagittaJet(Rw);
      return Object.assign(qout(jetMismatchQ(Rm, Rw)), { model: jm.z.map(qascii), world: jw.z.map(qascii), solves: jm.solves && jw.solves, etaCubeZero: jm.etaCubeZero });
    },
    radiusPoolMatrix() { return JSON.parse(JSON.stringify(radiusPool())); },
    /** Rolling of S(rSelf) inside S(rWorld) at orbit angle phi (radians), floating point; the ratio k also exactly. */
    hypocycloidKinematics(rSelf, rWorld, phi) {
      const Rs = rat(rSelf), Rw = rat(rWorld), r1 = qnum(Rs), r2 = qnum(Rw), h = hypoF(r1, r2, phi), cw = [0, 0, r2];
      const dWorld = v3.len(v3.sub(h.marker, cw)) - r2, k = qdiv(Rw, Rs);
      return { k: h.k, kExact: qascii(k), centerOffset: r2 - r1, centerOffsetExact: qascii(qsub(Rw, Rs)), perimeterTurn: h.perimeterTurn, ambientSpin: h.ambientSpin,
        center: h.centre, contactNow: h.contact, markerPos: h.marker, coincident: qeq(Rs, Rw),
        contactOnWorld: Math.abs(v3.len(v3.sub(h.contact, cw)) - r2) < 1e-9, contactOnSelf: Math.abs(v3.len(v3.sub(h.contact, h.centre)) - r1) < 1e-9,
        markerOnSelf: Math.abs(v3.len(v3.sub(h.marker, h.centre)) - r1) < 1e-9, onWorldSphere: Math.abs(dWorld) < 1e-9, cusps: k.d === 1n ? Number(k.n) : null };
    },
    /** The primitive representative of [w : x : y : z] with first nonzero coordinate positive ([0, 0, 0, 0] for zero):
        numbers while every entry is a safe integer, otherwise every entry as a decimal string (no rounding). */
    releaseScaleFixation(w, x, y, z) {
      const c = releaseArgs(w, x, y, z);
      return c.every((v) => SAFE_MIN <= v && v <= SAFE_MAX) ? c.map(Number) : c.map(String);
    },
    /** The same primitive representative, always as exact decimal strings. */
    releaseScaleFixationExact(w, x, y, z) { return releaseArgs(w, x, y, z).map(String); },
    /** Set the state as a reader would with the controls (leaves the card, pauses the clock). */
    setState(o) {
      leave();
      if (o.uChoice != null) setU(o.uChoice);
      if (o.rNearChoice != null) setRNear(o.rNearChoice);
      if (o.ratioChoice != null) setRatio(o.ratioChoice);
      if (o.silenceChoice != null) setSilence(o.silenceChoice);
      if (o.rayChoice != null) { setRay(o.rayChoice); if (S.scene === 'projective' && o.scene == null) sc.view(viewOf('projective'), 0); }
      if (o.scene != null) { setScene(o.scene, true); sc.view(viewOf(S.scene), 0); }
      if (o.lens != null) setLens(o.lens, true);
      if (o.lambda != null) clock.set(clamp(o.lambda, 0, 1));
      paint();
      if (paint.now) paint.now();
    },
    /** Viewport coordinates of the handle (for pointer tests), or null when hidden. */
    handleBox() { if (handle.hidden) return null; const r = handle.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    /** Viewport coordinates of the handle's anchor at λ. */
    anchorPoint(lam) { const a = anchorAt(lam); return a ? this.project(a) : null; },
    /** Viewport coordinates of a world point under the current camera. */
    project(v) { const b = stageEl.getBoundingClientRect(), q = sc.p(v); return { x: b.left + stageEl.clientLeft + q[0], y: b.top + stageEl.clientTop + q[1] }; }
  });
  window.TRV_THUMB = () => { cards.pick('tangent-plane-divergence-vs-cayley-arc'); clock.pause(); clock.set(1); sc.view([viewOf('tangent')[0], viewOf('tangent')[1], 1], 0); paint.now(); };
  showGroup();
  cards.pick(cards.initial('tangent-plane-divergence-vs-cayley-arc'));
  booting = false;
  paint();
})();
