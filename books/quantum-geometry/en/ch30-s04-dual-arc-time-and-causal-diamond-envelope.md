# 30.4 Dual-Arc Temporal Closure, the Primordial Minimal Circular-Arc Spacetime Body, and Flat-Tangent Deconstruction of the Causal Diamond {#sec-ch30-dual-arc-time-and-causal-diamond-envelope}

> *“Since there are two paths reaching a point in space, time is actually the very same; in fact, the minimal circular-arc body is the spacetime body, and the little diamond of the light cone is nothing more than a symmetric supplementation people added to this minimal circular-arc body.”*

In [§30.1](ch34-s26-chord-tunneling-and-pivot-renormalization.md)–[§30.3](ch34-s30-arc-body-calculus-and-finite-stokes.md), we rebuilt interior-chord tunneling, rotor differentiation, four-regime path integration, and zero-discretization-error finite-mesh Stokes exactness out of minimal circular-arc bodies, while [§30.2](ch34-s27-imaginary-chord-tunneling-and-temporal-double-slit.md) revealed cross-time self-interference across attosecond temporal double slits. We now turn that geometric lens onto **causal spacetime intervals themselves**: why do general relativity, algebraic quantum field theory, causal set theory, and Penrose conformal diagrams all treat the sharp-cornered $45^\circ$ **causal diamond** $\diamondsuit = I^+(p) \cap I^-(q)$ as the elementary cell of spacetime?

Once we ask what lies underneath a causal interval *before* two flat tangent cones carve out its sharp creases, a smooth, corner-free circular-arc mother body steps into view—interlocking directly with the spacetime Schur split of [§38.12](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md) and the `0 · 1/2 · 1` rational causal-jet triad of [§39.6](ch39-s30-past-present-future-rational-jet-triad.md).

Enforcing our three-tier epistemic contract upfront, we stratify every claim transparently: identifying the **primordial minimal circular-arc spacetime body $\mathcal{B}_\Omega$** swept by conjugate temporal arcs across the transverse blind plane as the elementary spacetime cell—and deconstructing the causal diamond $\diamondsuit$ as its two-step flat-tangent circumscribing envelope—is designated **`MODEL` (interpretive model)**; eight pure `OmegaMath` theorems with strictly empty transitive axiom closure (`axioms = []`, earning the blue **`LEAN ✓ · Axiom-free`** badge) are assembled in [@thm-ch30-dual-arc-omega-axiom-free-anchors], paired with eight frozen theorems on the projective Cayley circle and antipodal closure, collinear geodesic doubling, orthogonal-complement projections, Minkowski null-cone rigidity, flat 4D Alexandrov diamond volume, and Penrose–Carter conformal compactification in [@thm-ch30-causal-diamond-penrose-null-anchors] (green **`LEAN ✓`**); the pure-rational Cayley chord-slope parameterization, past–future involution, and exact $d = 1, 2, 3, 4$ tangent-ear volume bloat integrals carry **`manual derivation` / `NUM`**; classical causal-interval, conformal-diagram, and closed-time-path literature is enclosed in [@rem-ch30-dual-arc-causal-diamond-literature] (**`Literature`**), keeping continuum 4D spin-$2$ gravitational dynamics and horizon unitarity **`OPEN`** ([@prob-ch34-gravity-dynamics-and-coupling], [@prob-appendix-d-time-horizon]).

---

## 30.4.1 Twofold Dual-Arc Temporal Closure: Projective Meridian Short/Long Arcs and Conjugate Double-Arc Loops {#sec-ch30-4-1}

Because temporal progression and spatial motion are orthogonal Schur-complement projections ([`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities): $P_M + P_{M^\perp} = I$, $\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} \equiv 1$, [§38.12](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md)) of one unlabeled ternion arc on $\mathbb{T}_3 \cong S^3(1)$ across a bounded observer memory window, spherical two-arc connectivity holds identically in time at two distinct structural levels (`MODEL` + `LEAN ✓` + `NUM`):

1. **Level A — Complementary short and antipodal-wrapping arcs on the closed rational time circle $\mathbb{QP}^1$**: On the projective Cayley unit circle ([`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit): $\operatorname{cayleyX}(p,q)^2 + \operatorname{cayleyY}(p,q)^2 \approx 1$ for every nonzero signed integer pair $(p, q)$), connecting the past halting anchor `0` ($[0:1]$, $\kappa = 1$) to the self-dual target $[1:1]$ ($\kappa = \frac{1}{2}$) admits **two complementary geodesic arcs**—the direct causal quarter-turn **short arc** $\Gamma_{\mathrm{in}}$ ($[0:1] \to [1:2] \to [1:1]$, $90^\circ$) and the three-quarter-turn **horizon-wrapping complementary long arc** $\Gamma_{\mathrm{out}}$ ($[0:1] \to [-1:1] \to [1:0] \to [2:1] \to [1:1]$, $270^\circ$).

   Here [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure) certifies that for every nonzero integer $p \neq 0$, the antipodal horizon pole $(p, 0)$ obeys $\kappa(p,0) \approx 0$, $\operatorname{spread}(p,0) \approx 1$, $\operatorname{cayleyX}(p,0) \approx -1$, and $\operatorname{cayleyY}(p,0) \approx 0$, traversing the horizon smoothly without division-by-zero blowup. Flat Cartesian time $t \in (-\infty, +\infty)$ rips $[1:0]$ open into $\pm\infty$, misreading $\Gamma_{\mathrm{out}}$ as a "backward-in-time antiparticle" (Feynman–Stueckelberg) or an "advanced wave from the future" (Wheeler–Feynman absorber theory).

::: {.viz src="dual-arc-spacetime-body-causal-diamond-sandbox" preset="meridian-short-and-antipodal-time-arcs" height="540"}
**Complementary Short and Antipodal-Wrapping Temporal Arcs on the Projective Meridian $\mathbb{QP}^1$ (`meridian-short-and-antipodal-time-arcs`).** On the rational Cayley meridian of the violet mother sphere $\mathbb{T}_3$, connecting past anchor `[0:1]` ($\kappa = 1$) to `[1:1]` ($\kappa = 1/2$) simultaneously admits the cyan interior causal short arc $\Gamma_{\mathrm{in}}$ ($90^\circ$) and the magenta antipodal-wrapping long arc $\Gamma_{\mathrm{out}}$ ($270^\circ$) passing smoothly through `[1:0]` ($\kappa = 0$); drag the amber handle against the ink flat tangent line to see how unrolling `[1:0]` into $\pm\infty$ fractures the closed meridian (green `LEAN ✓` badges anchor [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit) and [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)).
:::

2. **Level B — Conjugate double-arc loop (`0 ⇉ 1/2 ⇉ 1`, $\frac{1}{2} + \frac{1}{2} = 1$) carving 3D spacetime volume**: Doubling along a **single** geodesic $[b, a, b]$ encloses identically zero three-ray Bargmann–Gram volume ([`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero): $\operatorname{detGram3}(a, b, \operatorname{triad}(b,a,b)) \approx 0$): a lone timeline carves zero interior bulk. By contrast, a conjugate pair of minimal circular arcs $(\Gamma_+, \Gamma_-)$ parting at `0` along orthogonal `1/2` blind-spot rays $p_{1/2} = (1,1,0,0)$ and $q_{1/2} = (1,0,1,0)$ spans a strictly positive rational Gram volume excess of $\frac{1}{4}$ (zero-axiom theorem [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter): $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$), reaches maximal transverse separation across the present equator $u = \frac{1}{2}$, and reconverges cleanly at `1` under two-half-beat closure $\frac{1}{2} + \frac{1}{2} = 1$ (zero-axiom chain telescoping and loop vanishing [`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0), [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop), echoing [§39.6](ch39-s30-past-present-future-rational-jet-triad.md)).

   Revolving this conjugate double-arc loop across the transverse $S^1$ blind plane carves out the corner-free **primordial minimal circular-arc spacetime body $\mathcal{B}_\Omega$**—simultaneously realizing the Schwinger–Keldysh Closed-Time-Path (`ket` forward arc $\Gamma_+$ paired with `bra` return arc $\Gamma_-$), the Born modulus-squared handshake, and Ramsey / attosecond temporal double-slit interference ([§30.2](ch34-s27-imaginary-chord-tunneling-and-temporal-double-slit.md)).

::: {.viz src="dual-arc-spacetime-body-causal-diamond-sandbox" preset="conjugate-double-arc-spindle-volume" height="540"}
**Conjugate Double-Arc Loop `0 ⇉ 1/2 ⇉ 1` Carving the Primordial Spacetime Body $\mathcal{B}_\Omega$ (`conjugate-double-arc-spindle-volume`).** Contrasted against zero-volume collinear doubling along the ink axial baseline ($\operatorname{detGram3} = 0$), the cyan forward arc $\Gamma_+$ and magenta conjugate return arc $\Gamma_-$ part at `0`, open the smooth cyan waist ring at `u = 1/2`, and reconverge at `1`, sweeping across the transverse blind plane into the violet 3D minimal circular-arc spacetime body $\mathcal{B}_\Omega$; drag the amber handle to audit the exact $\frac{1}{4}$ orthogonal triad excess and loop cancellation (blue `LEAN ✓ · Axiom-free` badges anchor [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter) and [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)).
:::

---

## 30.4.2 Pure-Rational Quadrance, Cayley Chord-Slope Parameterization, and Corner-Free Equatorial Waist of $\mathcal{B}_\Omega$ {#sec-ch30-4-2}

We first record the eight strictly zero-axiom `OmegaMath` theorems (measured at pinned `trureturing@dev` commit `28e90e93ca2f` with `axioms = []` and `strict_omega.axioms = []`) anchoring orthogonal dual-arc volume excess, the `1/2` equatorial second-order jet, and finite simplicial loop exactness, each carrying the blue **`LEAN ✓ · Axiom-free`** verification badge:

::: {.theorem #thm-ch30-dual-arc-omega-axiom-free-anchors title="Zero-Axiom Orthogonal-Triad Quarter Gram Excess, Midpoint Rational 2-Jet & Cubic Nilpotency, Finite Vertex-Chain Telescoping & Loop Vanishing, and Simplicial Two-Cochain Exactness" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff"}
Across the zero-axiom Bargmann–Gram, second-order rational jet calculus, and simplicial coboundary modules of `OmegaMath`, the following four groups of eight axiom-free propositions hold:

1. **Orthogonal Dual-Arc Triad Quarter Volume Excess** ([`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)): For the canonical integral quaternions $\mathbf{1} = (1,0,0,0)$, $p_{1/2} = (1,1,0,0)$, and $q_{1/2} = (1,0,1,0)$, $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$ holds under `Omega.IntRatio.Equivalent`;

2. **Self-Dual Equatorial Second-Order Rational Fidelity Jet and Infinitesimal Cubic Nilpotency** ([`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)): In `Omega.Jet2` under `Jet2.Equivalent`, $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$ at $x_0 = 1$, and the formal generator $\mathrm{var} = \langle 0, 1, 0\rangle$ satisfies $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx 0$;

3. **Finite Directed Vertex-Chain Telescoping and Dual-Arc Loop Vanishing** ([`sum_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0), [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)): Over any vertex type $V$ and `G : AddCommGroup A` obeying `G.Laws`, every $0$-cochain $f : C^0(V, A)$ and finite chain $\mathrm{chain}$ from `first` to `last` satisfy $\mathrm{chain}.\operatorname{sum}(G, d_0(G, f)) = d_0(G, f)(\mathrm{first}, \mathrm{last})$, and every closed loop $\mathrm{chain} : \operatorname{VertexChain}(V, b, b)$ at $b \in V$ satisfies $\mathrm{chain}.\operatorname{sum}(G, d_0(G, f)) = 0$;

4. **Universal Coboundary Nilpotency and Choice-Free Simplicial Two-Cochain Exactness** ([`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0), [`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1), [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)): Over any `G : AddCommGroup A` obeying `G.Laws`, $d_1(G, d_0(G, f))(x, y, z) = 0$ and $d_2(G, d_1(G, e))(x, y, z, w) = 0$ hold pointwise; moreover, given `base : V`, every $F : C^2(V, A)$ satisfies $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = 0) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$.
:::

::: proof
Clauses 1 and 2 reduce directly to exact integer cross-multiplication under `IntRatio.Equivalent` and `Jet2.Equivalent`, evaluating the $3 \times 3$ Gram determinant over squared-norm product $1 \cdot 2 \cdot 2 = 4$ to $\frac{1}{4}$ and computing $(1 + (1 + \eta)^2)^{-1} \equiv \frac{1}{2} - \frac{1}{2}\eta + \frac{1}{4}\eta^2 \pmod{\eta^3}$ alongside $\eta^3 \equiv 0$ by two-term finite rational inversion. Clause 3 inducts structurally on finite vertex chains to cancel every intermediate vertex, specializing `first = last = b` for loop vanishing. Clause 4 verifies $d_1 d_0 = 0$ and $d_2 d_1 = 0$ by commutative-group rearrangement and witnesses exactness constructively via the explicit vertex-cone homotopy $e(x, y) := H_2(\mathrm{base}, F)(x, y) = F(\mathrm{base}, x, y)$ and $d_1 H_2 + H_3 d_2 = \mathrm{id}$ without invoking choice. The full proof is checked by the Lean kernel.
:::

We now derive the exact pure-rational geometry of the primordial minimal circular-arc spacetime body $\mathcal{B}_\Omega$ in causal coordinate $u \in [0, 1]$ and transverse radius $w$ (`manual derivation`):

1. **Dual-arc meridian locus of rational quadrance $Q = R^2 = \frac{1}{2}$**: Two minor circular arcs $(\Gamma_+, \Gamma_-)$ launching from $(0, 0)$ at $\pm 45^\circ$ null slope (slope $\pm 1$, rational spread $s = \frac{1}{2}$) and reconverging symmetrically at $(1, 0)$ at slope $\mp 1$ have centers $(\frac{1}{2}, \mp\frac{1}{2})$ and exact rational quadrance $Q = R^2 = \frac{1}{2}$, obeying the radical-free implicit equation

   $$
   \left(u - \frac{1}{2}\right)^2 + \left(\lvert w\rvert + \frac{1}{2}\right)^2 \;=\; \frac{1}{2}, \qquad u \in [0, 1].
   $$

2. **Radical-free and $\pi$-free pure-rational chord-slope parameterization**: Intersecting secant rays $w = \pm m u$ of rational slope $m \in \mathbb{Q} \cap [0, 1]$ from $(0, 0)$ with this locus (closing continuously to $(0, 0)$ at $m = 1$) reduces $(1 + m^2)u^2 - (1 - m)u = 0$ to an exact parameterization over $\mathbb{Q}$:

   $$
   u(m) \;=\; \frac{1 - m}{1 + m^2} \;\in\; \mathbb{Q}, \qquad w_{\pm}(m) \;=\; \pm\frac{m(1 - m)}{1 + m^2} \;\in\; \mathbb{Q},
   $$

   verified identically over $\mathbb{Q}(m)$ by the integer-coefficient quartic polynomial identity

   $$
   (1 - 2m - m^2)^2 + (1 + 2m - m^2)^2 \;\equiv\; 2\,(1 + m^2)^2
   $$

   term by term—with zero square roots and zero trigonometric functions!

3. **Exact rational Cayley past–future involution**: Applying the involutive rational Cayley map $\widetilde{m} := \frac{1 - m}{1 + m} \in \mathbb{Q} \cap [0, 1]$ ($\widetilde{\widetilde{m}} = m$) yields

   $$
   u(\widetilde{m}) \;=\; \frac{m(1 + m)}{1 + m^2} \;=\; 1 - u(m), \qquad w_+(\widetilde{m}) \;=\; \frac{m(1 - m)}{1 + m^2} \;=\; w_+(m),
   $$

   mirror-swapping past and future across the present equator $u = \frac{1}{2}$ while leaving the transverse causal width strictly invariant!

4. **Real-analytic even-power series and zero-crease law at the equator $u = \frac{1}{2}$**: Setting $x := u - \frac{1}{2} \in (-\frac{1}{2}, \frac{1}{2})$, the upper arc profile expands around the present equator solely in even powers of $x$:

   $$
   w_+\!\left(\frac{1}{2} + x\right) \;=\; \sqrt{\frac{1}{2} - x^2} - \frac{1}{2} \;=\; \frac{\sqrt{2} - 1}{2} - \frac{\sqrt{2}}{2}\,x^2 - \frac{\sqrt{2}}{4}\,x^4 - \mathcal{O}(x^6),
   $$

   certifying $w_+'(\frac{1}{2}) = 0$, slope jump $\Delta w_+'(\frac{1}{2}) = 0$, and smooth inward curvature $w_+''(\frac{1}{2}) = -\sqrt{2}$ with zero linear $\lvert x\rvert$ kink!

::: {.example #ex-ch30-rational-cayley-arc-pairs title="Quantitative Audit: Five Rational Cayley Conjugate Arc Pairs and the 35/169 Equatorial Waist Approximation"}
Evaluating five rational Cayley slope pairs $m \leftrightarrow \widetilde{m} = \frac{1-m}{1+m}$ confirms $u(m) + u(\widetilde{m}) = 1$, $w_\pm(m) = w_\pm(\widetilde{m})$, and exact zero circle residual at every point (`NUM` + `manual derivation`):

| Cayley Involution Pair $m \leftrightarrow \widetilde{m}$ | Past-Half Rational Point $\bigl(u(m),\, w_\pm(m)\bigr)$ | Future Mirror Point $\bigl(u(\widetilde{m}),\, w_\pm(\widetilde{m})\bigr)$ | Shared Half-Width $w_+(m)$ (Decimal) | Causal & Geometric Role |
| :---: | :---: | :---: | :---: | :--- |
| $1 \;\leftrightarrow\; 0$ | $(0,\, 0)$ | $(1,\, 0)$ | $0.00000000$ | Past launch tip `0` $\leftrightarrow$ future closure tip `1` |
| $\frac{2}{3} \;\leftrightarrow\; \frac{1}{5}$ | $\bigl(\frac{3}{13},\, \pm\frac{2}{13}\bigr)$ | $\bigl(\frac{10}{13},\, \pm\frac{2}{13}\bigr)$ | $0.15384615$ | Primitive denominator-$13$ symmetric flank pair |
| $\frac{1}{2} \;\leftrightarrow\; \frac{1}{3}$ | $\bigl(\frac{2}{5},\, \pm\frac{1}{5}\bigr)$ | $\bigl(\frac{3}{5},\, \pm\frac{1}{5}\bigr)$ | $0.20000000$ | Minimal denominator-$5$ near-waist dual pair |
| $\frac{3}{7} \;\leftrightarrow\; \frac{2}{5}$ | $\bigl(\frac{14}{29},\, \pm\frac{6}{29}\bigr)$ | $\bigl(\frac{15}{29},\, \pm\frac{6}{29}\bigr)$ | $0.20689655$ | Pell continued-fraction convergents bracketing $u = \frac{1}{2}$ |
| $\frac{5}{12} \;\leftrightarrow\; \frac{7}{17}$ | $\bigl(\frac{84}{169},\, \pm\frac{35}{169}\bigr)$ | $\bigl(\frac{85}{169},\, \pm\frac{35}{169}\bigr)$ | $0.20710059$ | Pure-integer match to continuum waist $\frac{\sqrt{2}-1}{2} \approx 0.20710678$ (within $6.2\times 10^{-6}$) |
:::

::: {.viz src="dual-arc-spacetime-body-causal-diamond-sandbox" preset="rational-cayley-slope-and-self-dual-pairs" height="540"}
**Pure-Rational Cayley Chord-Slope Parameterization and Past–Future Mirror Pairs Across `u = 1/2` (`rational-cayley-slope-and-self-dual-pairs`).** On the violet minimal circular-arc spacetime body $\mathcal{B}_\Omega$, cyan markers highlight exact rational Cayley conjugate pairs $(u(m), w_\pm(m)) \leftrightarrow (1 - u(m), w_\pm(m))$ straddling the smooth cyan corner-free waist ring at `u = 1/2`; drag the amber slope handle from `1 ↔ 0` to `5/12 ↔ 7/17` to verify `(84/169, ±35/169) ↔ (85/169, ±35/169)` grazing the equatorial crest with zero radicals (blue `LEAN ✓ · Axiom-free` badges anchor [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) and [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)).
:::

---

## 30.4.3 Two-Step Flat-Tangent Anatomy of the Light-Cone Causal Diamond: The $90^\circ$ Equatorial Crease and Tangent-Ear Volume Bloat {#sec-ch30-4-3}

To place the comparison between $\mathcal{B}_\Omega$ and the standard relativistic causal diamond $\diamondsuit$ on machine-checked footing, we assemble eight general frozen theorems (green **`LEAN ✓`**) covering null-cone rigidity, flat 4D diamond volume, and Penrose–Carter compactification:

::: {.theorem #thm-ch30-causal-diamond-penrose-null-anchors title="Projective Cayley Unit Circle & Antipodal Closure, Collinear Geodesic Doubling & Orthogonal-Complement Projections, Minkowski Null-Cone Rigidity & Flat 4D Alexandrov Diamond Volume, and Penrose–Carter Conformal Diamond Corners" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_image_iff D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_three_corners D5/S3/Geometry/Lorentz/CausalOrderWeylDeformation4D.alexandrov_diamond_flat_volume"}
Across homogeneous projective circle algebra, integral-quaternion heaps, Hilbert orthogonal projections, and four-dimensional Lorentzian causal geometry, the following four groups of eight frozen propositions hold:

1. **Rational Cayley Unit Circle and Finite Antipodal Closure** ([`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit), [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)): Every signed integer pair $(p, q)$ satisfying $\operatorname{Nonzero}(p, q)$ obeys $\operatorname{cayleyX}(p, q)^2 + \operatorname{cayleyY}(p, q)^2 \approx 1$ under `Omega.IntRatio.Equivalent`; and for every $p \neq 0$, the antipodal pole $(p, 0)$ obeys $\kappa(p, 0) \approx 0$, $\operatorname{spread}(p, 0) \approx 1$, $\operatorname{cayleyX}(p, 0) \approx -1$, and $\operatorname{cayleyY}(p, 0) \approx 0$;

2. **Zero-Volume Collinear Geodesic Doubling and Six Orthogonal-Complement Projection Identities** ([`geodesic_doubling_detGram3_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.geodesic_doubling_detGram3_zero), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)): For any nonzero integral quaternions $a, b$, collinear heap doubling satisfies $\operatorname{detGram3}(a, b, \operatorname{triad}(b, a, b)) \approx 0$; and any closed subspace $M$ of a complete inner-product space obeys $P_{M^\perp} = I - P_M$, $P_M^2 = P_M$, $P_{M^\perp}^2 = P_{M^\perp}$, $P_M P_{M^\perp} = P_{M^\perp} P_M = 0$, and $P_M + P_{M^\perp} = I$;

3. **Minkowski Null-Cone Rigidity and Exact Flat 4D Alexandrov Causal-Diamond Volume** ([`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`alexandrov_diamond_flat_volume`](lean:D5/S3/Geometry/Lorentz/CausalOrderWeylDeformation4D.alexandrov_diamond_flat_volume)): On $\mathrm{Space}\,d = \mathbb{R} \times \mathbb{R}^d$, every real quadratic form $S$ vanishing on all Minkowski null-cone vectors satisfies $S = S(1, 0) \cdot \operatorname{minkowski}\,d$; and for every real $\tau \ge 0$, the flat four-dimensional causal-diamond slice integral equals $\int_{-\tau/2}^{\tau/2}\frac{4\pi}{3}\bigl(\frac{\tau}{2} - \lvert t\rvert\bigr)^3 dt = \frac{\pi}{24}\tau^4$;

4. **4D Minkowski Penrose–Carter Conformal Image Characterization and Vanishing Corner Factor** ([`minkowski_image_iff`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_image_iff), [`minkowski_three_corners`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_three_corners)): Real pairs $(T, R)$ satisfy $\operatorname{diamond}(T, R)$ ($0 \le R,\; \lvert T\rvert + R < \pi$) if and only if $\exists t, r \in \mathbb{R}$ with $0 \le r$, $\operatorname{minkowskiT}(t, r) = T$, and $\operatorname{minkowskiR}(t, r) = R$; moreover, the conformal factor $\Omega(T, R) = \cos T + \cos R$ vanishes identically at $(\pi, 0)$, $(-\pi, 0)$, and $(0, \pi)$, with $\sin\pi = \sin(-\pi) = \sin 0 = 0$.
:::

::: proof
Clause 1 follows from $(q^2 - p^2)^2 + (2pq)^2 = (p^2 + q^2)^2$ and positive denominator $p^2 > 0$. Clause 2 uses $\operatorname{triad}(b,a,b) = 2\langle a,b\rangle b - \lVert b\rVert^2 a \in \operatorname{span}(a,b)$ for $3 \times 3$ Gram degeneracy alongside standard Hilbert orthogonal decomposition.

Clause 3 eliminates off-null quadratic components on null pairs and integrates $[-\tau/2, \tau/2]$ across symmetric halves via $2 \cdot \frac{4\pi}{3}\cdot\frac{(\tau/2)^4}{4} = \frac{\pi}{24}\tau^4$. Clause 4 inverts the arctangent sum/difference map explicitly and evaluates $\cos(\pm\pi) + \cos 0 = -1 + 1 = 0$ at all three corners. The full proof is checked by the Lean kernel.
:::

Viewed against these anchors, standard physics manufactures the causal diamond $\diamondsuit = I^+(0) \cap I^-(1)$ by applying **two successive flat-tangent patches** to $\mathcal{B}_\Omega$ (`MODEL` + `manual derivation` / `NUM`):

1. **Step 1 (Discarding inward sagitta curvature at `0`)**: Linearizing $\mathcal{B}_\Omega$ at $u = 0$ replaces its curved arcs by straight $45^\circ$ null rays $w = \pm u$ ([`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)), which diverge forever and forfeit intrinsic self-closure;

2. **Step 2 (Bolting on a time-reversed mirror cone at `1`)**: Intersecting $I^+(0)$ with an ad hoc inverted past cone $I^-(1)$ ($w = \pm(1 - u)$) forces closure via a piecewise-linear envelope and equatorial slope jump:

   $$
   w_\diamondsuit(u) \;=\; \min(u,\, 1 - u) \;=\; \frac{1}{2} - \left\lvert u - \frac{1}{2}\right\rvert, \qquad \Delta w_\diamondsuit'\!\left(\frac{1}{2}\right) \;=\; (-1) - (+1) \;=\; -2,
   $$

   leaving behind two severe geometric and physical artifacts:

   - **Spurious $90^\circ$ equatorial corner ridge at $u = \frac{1}{2}$**: Although $\mathcal{B}_\Omega$ meets its $\pm 45^\circ$ null cones cleanly at the polar tips $u = 0, 1$, across $u \in (0, 1)$—and especially at the present equator $u = \frac{1}{2}$—it is real-analytic ($\Delta w_+'(\frac{1}{2}) = 0$, **zero equatorial crease**, mirrored in [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) by the *Taiji* S-divider's $C^1$ corner-free tangent semicircles centered at $u = \frac{1}{4}, \frac{3}{4}$ with $\pi$-free arc-length conservation!), whereas $w_\diamondsuit(u)$ suffers a sharp $\Delta w_\diamondsuit'(\frac{1}{2}) = -2$ ($90^\circ$) derivative jump—exposing why algebraic QFT, holographic entanglement wedges, and Gibbons–Solodukhin / Hayward gravitational actions encounter artificial codimension-$2$ waist-seam singularities;

   - **Exact $d = 1, 2, 3, 4$ Tangent-Ear Slice Integrals (`NUM` + `manual derivation`)**: At unit causal span $\tau = 1$ ($x = u - \frac{1}{2} \in [-\frac{1}{2}, \frac{1}{2}]$, $x = \frac{1}{\sqrt{2}}\sin\theta$ for $\theta \in [-\frac{\pi}{4}, \frac{\pi}{4}]$), integrating $w_+(\frac{1}{2} + x) = \sqrt{\frac{1}{2} - x^2} - \frac{1}{2}$ slice by slice yields

     $$
     \begin{aligned}
     A_{\mathcal{B},\mathrm{2D}} &= \int_{-1/2}^{1/2} 2\,w_+\!\left(\frac{1}{2}+x\right) dx = \frac{\pi}{4} - \frac{1}{2}, \\
     \operatorname{Vol}_3(\mathcal{B}_\Omega) &= \int_{-1/2}^{1/2} \pi\,w_+\!\left(\frac{1}{2}+x\right)^2 dx = \frac{\pi(10 - 3\pi)}{24}, \\
     \operatorname{Vol}_4\bigl(\mathcal{B}_\Omega^{(4)}\bigr) &= \int_{-1/2}^{1/2} \frac{4\pi}{3}\,w_+\!\left(\frac{1}{2}+x\right)^3 dx = \frac{\pi(9\pi - 28)}{48},
     \end{aligned}
     $$

     showing how the unreachable "tangent ears" $\diamondsuit \setminus \mathcal{B}_\Omega$ balloon rapidly with dimension until $\diamondsuit$ overstates the true 4D circular-arc volume by more than **$7.29$-fold**:

| Spacetime Dimension & Measure (Unit Causal Span $\tau = 1$) | Primordial Spacetime Body $\mathcal{B}_\Omega$ (Exact & Numerical) | Circumscribing Flat Causal Diamond $\diamondsuit$ (Exact & Numerical) | Tangent-Ear Bloat Ratio $\operatorname{Vol}(\diamondsuit)/\operatorname{Vol}(\mathcal{B}_\Omega)$ |
| :--- | :---: | :---: | :---: |
| **$d = 1$ (Equatorial half-width at $u = \frac{1}{2}$)** | $w_+\!\bigl(\frac{1}{2}\bigr) = \frac{\sqrt{2}-1}{2} \approx 0.20710678$ | $w_\diamondsuit\!\bigl(\frac{1}{2}\bigr) = \frac{1}{2} = 0.50000000$ | $\sqrt{2} + 1 \approx \mathbf{2.41421356\times}$ |
| **$d = 2$ (Meridian 2D cross-section area)** | $A_{\mathcal{B},\mathrm{2D}} = \frac{\pi}{4} - \frac{1}{2} \approx 0.28539816$ | $A_{\diamondsuit,\mathrm{2D}} = \frac{1}{2} = 0.50000000$ | $\frac{2}{\pi - 2} \approx \mathbf{1.75193839\times}$ |
| **$d = 3$ ($S^1$-revolved 3D spindle volume)** | $\operatorname{Vol}_3(\mathcal{B}_\Omega) = \frac{\pi(10 - 3\pi)}{24} \approx 0.07529639$ | $\operatorname{Vol}_3(\diamondsuit) = \frac{\pi}{12} \approx 0.26179939$ | $\frac{2}{10 - 3\pi} \approx \mathbf{3.47691824\times}$ |
| **$d = 4$ ($S^2$-revolved 4D interval volume)** | $\operatorname{Vol}_4(\mathcal{B}_\Omega^{(4)}) = \frac{\pi(9\pi - 28)}{48} \approx 0.01795511$ | $\operatorname{Vol}_4(\diamondsuit^{(4)}) = \frac{\pi}{24} \approx 0.13089969$ | $\frac{2}{9\pi - 28} \approx \mathbf{7.29038638\times}$ |

::: {.viz src="dual-arc-spacetime-body-causal-diamond-sandbox" preset="flat-tangent-patch-and-causal-diamond-ears" height="540"}
**Two-Step Flat-Tangent Patch, the $90^\circ$ Equatorial Crease Ring, and Tangent-Ear Volume Bloat (`flat-tangent-patch-and-causal-diamond-ears`).** The violet primordial minimal circular-arc spacetime body $\mathcal{B}_\Omega$ sits nested inside the circumscribing magenta flat $45^\circ$ causal diamond $\diamondsuit$, contrasting the smooth cyan waist ring at `u = 1/2` ($\Delta w' = 0$) against the sharp magenta $90^\circ$ corner crease ring ($\Delta w' = -2$) and the unreachable magenta tangent-ear bloat $\diamondsuit \setminus \mathcal{B}_\Omega$; drag the amber homotopy handle $\lambda_{\mathrm{patch}} \in [0, 1]$ along $w_\lambda(u)$ to track the waist radius and slope jump `-2λ` from `0` to `-2` (green `LEAN ✓` badges anchor [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null) and [`alexandrov_diamond_flat_volume`](lean:D5/S3/Geometry/Lorentz/CausalOrderWeylDeformation4D.alexandrov_diamond_flat_volume)).
:::

---

## 30.4.4 Penrose Conformal Diamond Corners, Five-Axis Synthesis Table, and Epistemological Audit {#sec-ch30-4-4}

Zooming out to global spacetime structure exposes the exact same "flatten to infinity, then fold back with corners" cycle at cosmological scale: classical general relativity first extrapolates flat Minkowski space out to $(t, r) \to \infty$, and then invokes $\arctan(t \pm r)$ in **Penrose–Carter conformal compactification** (Clause 4 of [@thm-ch30-causal-diamond-penrose-null-anchors], [`minkowski_image_iff`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_image_iff)) to squeeze infinite flat space back into a finite diamond $\{R \ge 0,\; \lvert T\rvert + R < \pi\}$—paying for it with singular corners $i^\pm = (\pm\pi, 0)$ and $i^0 = (0, \pi)$ where the conformal factor vanishes identically ($\Omega = 0$, [`minkowski_three_corners`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_three_corners)).

Meanwhile, in curved vacuum pp-wave backgrounds pure Weyl focusing strictly inflates axial 4D Alexandrov diamond volume above the flat baseline $\frac{\pi}{24}\tau^4$ ([§33.5](ch34-s24-interaction-sign-and-sagitta-composition.md) [@thm-ch34-vacuum-ppwave-weyl-focusing-and-diamond-volume]). On the already-compact, boundaryless ternion sphere $\mathbb{T}_3 \cong S^3(1)$ and $\mathcal{B}_\Omega$, by contrast, spacetime never explodes to infinity in the first place—needing neither transcendental $\arctan$ compression nor artificial codimension-$2$ equatorial creases!

::: {.viz src="dual-arc-spacetime-body-causal-diamond-sandbox" preset="penrose-compactification-and-uv-seam-audit" height="540"}
**Penrose–Carter Conformal Diamond Corner Singularities Versus Corner-Free Simplicial Closure on $\mathbb{T}_3$ (`penrose-compactification-and-uv-seam-audit`).** Contrasts the magenta Penrose–Carter conformal diamond (where $\Omega = 0$ at corners $i^+, i^-, i^0$) against the violet compact mother sphere $\mathbb{T}_3$ hosting $\mathcal{B}_\Omega$ with canceling ink interior simplicial seams ($d_2 F = 0 \iff \exists e,\, d_1 e = F$); drag the amber dimension handle across $d \in \{1, 2, 3, 4\}$ to switch the conformal diagram and audit the four bloat ratios `2.4142×`–`7.2904×` on the strip (green `LEAN ✓` badges anchor [`minkowski_image_iff`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_image_iff) and [`minkowski_three_corners`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.minkowski_three_corners); blue `LEAN ✓ · Axiom-free` anchors [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)).
:::

We synthesize the five structural axes separating the flat-tangent causal diamond $\diamondsuit$ from the primordial minimal circular-arc spacetime body $\mathcal{B}_\Omega$:

| Structural Axis | Light-Cone Causal Diamond $\diamondsuit$ (Two-Step Flat-Tangent Approximation) | Primordial Spacetime Body $\mathcal{B}_\Omega$ (Native Dual-Arc Closure) |
| :--- | :--- | :--- |
| **1. Generation mechanism** | Linearize at $u=0$ into diverging cone $I^+(0)$, then intersect ad hoc with inverted cone $I^-(1)$ at $u=1$ | Conjugate minimal arcs $(\Gamma_+, \Gamma_-)$ part at `0` and self-close at `1` under rational quadrance $Q = \frac{1}{2}$ |
| **2. Equatorial regularity at $u = \frac{1}{2}$** | Sharp **$90^\circ$ corner crease** $\Delta w_\diamondsuit'(\frac{1}{2}) = -2$, triggering codimension-$2$ UV corner terms | **$C^\omega$ real-analytic waist** ($w_+'(\frac{1}{2}) = 0,\; \Delta w_+'(\frac{1}{2}) = 0,\; w_+''(\frac{1}{2}) = -\sqrt{2}$), zero equatorial crease |
| **3. Transverse waist & 4D volume** | Half-width $\frac{1}{2}$ and 4D volume $\frac{\pi}{24}\tau^4$, padded by unreachable tangent ears $\diamondsuit \setminus \mathcal{B}_\Omega$ | Half-width $\frac{\sqrt{2}-1}{2}$ and 4D volume $\frac{\pi(9\pi-28)}{48}\tau^4$ ($\diamondsuit$ overstates 4D volume by **$7.2904\times$**) |
| **4. Dual-path physical meaning** | Flat axis rips $[1:0] \to \pm\infty$, misreading $\Gamma_{\mathrm{out}}$ as backward-in-time antiparticles; single line has zero volume | Complementary arcs $\Gamma_{\mathrm{in}}/\Gamma_{\mathrm{out}}$ close smoothly; conjugate loop $(\Gamma_+, \Gamma_-)$ realizes `ket/bra` CTP & interference |
| **5. Arithmetic coordinate domain** | Global compactification requires transcendental $\arctan(t \pm r)$ over continuum $\mathbb{R}$ | Pure-rational slope map $u(m) = \frac{1-m}{1+m^2}$, $w_\pm(m) = \pm\frac{m(1-m)}{1+m^2}$ & Cayley involution $\widetilde{m} = \frac{1-m}{1+m} \in \mathbb{Q}$ |

::: {.remark #rem-ch30-dual-arc-causal-diamond-literature title="Literature Lineage and Four-Tier Epistemological Audit: Causal Diamonds, Conformal Compactification, and Closed-Time-Path Contours (Literature / OPEN)"}
**Literature results, not formalized in this book (with open boundaries).** Every claim in this section is partitioned across four explicit epistemological tiers:

1. **Machine-checked Lean 4 kernel anchors**: Under the Lean 4 kernel measurement at pinned `trureturing@dev` commit `28e90e93ca2f`, all eight pure `OmegaMath` theorems in [@thm-ch30-dual-arc-omega-axiom-free-anchors] record official `declarations[].axioms = []` and `strict_omega.axioms = []` (blue `LEAN ✓ · Axiom-free`); among the eight frozen theorems in [@thm-ch30-causal-diamond-penrose-null-anchors], the three `OmegaCircleClosure` and `OmegaBargmannHaarHecke` entries record only `["propext"]` officially (`[]` in `strict_omega`), the three 4D Lorentzian geometry entries record `["Classical.choice", "Quot.sound", "propext"]`, and the two historical entries omit the `axioms` field within the permitted standard bound `{propext, Classical.choice, Quot.sound}`, all carrying green `LEAN ✓` badges.

2. **Classical relativity, causal-diamond, and closed-time-path literature (`Literature`, not formalized beyond the cited theorems)**:
   - Causal-order topology, small-diamond volume expansions, and causal sets: A. D. Alexandrov (*Ann. Mat. Pura Appl.* **76**, 1967), J. Myrheim (CERN TH-2538, 1978), G. W. Gibbons & S. N. Solodukhin (*Phys. Lett. B* **649**, 317, 2007), and L. Bombelli, J. Lee, D. Meyer & R. D. Sorkin (*Phys. Rev. Lett.* **59**, 521, 1987);
   - Conformal compactification, double-cone local algebras, and entanglement equilibrium: R. Penrose (*Phys. Rev. Lett.* **10**, 66, 1963; *Proc. R. Soc. Lond. A* **284**, 159, 1965), B. Carter (*Phys. Rev.* **141**, 1242, 1966), R. Haag & D. Kastler (*J. Math. Phys.* **5**, 848, 1964), P. D. Hislop & R. Longo (*Commun. Math. Phys.* **84**, 71, 1982), and T. Jacobson (*Phys. Rev. Lett.* **116**, 201101, 2016);
   - Backward-in-time antiparticles, absorbers, Closed-Time-Path contours, and separated oscillatory fields: E. C. G. Stueckelberg (*Helv. Phys. Acta* **14**, 588, 1941) & R. P. Feynman (*Phys. Rev.* **76**, 749, 1949), J. A. Wheeler & R. P. Feynman (*Rev. Mod. Phys.* **17**, 157, 1945), J. Schwinger (*J. Math. Phys.* **2**, 407, 1961) & L. V. Keldysh (*Zh. Eksp. Teor. Fiz.* **47**, 1515, 1964), and N. F. Ramsey (*Phys. Rev.* **78**, 695, 1950).

3. **Exact rational algebra and $d = 1\dots 4$ integral identities (`manual derivation` / `NUM`)**: The quadrance-$Q = \frac{1}{2}$ locus, rational chord-slope parameterization, Cayley past–future involution, five-row rational table in [@ex-ch30-rational-cayley-arc-pairs], and exact $d = 1, 2, 3, 4$ volume bloat ratios (`2.4142×`, `1.7519×`, `3.4769×`, `7.2904×`) are exact algebraic identities and reproducible numerical evaluations.

4. **Primordial spacetime body synthesis and open frontiers (`MODEL` / `OPEN`)**: Identifying $\mathcal{B}_\Omega$ as the primordial spacetime cell and deconstructing $\diamondsuit$ as its two-step flat-tangent envelope constitute this monograph's geometric synthesis (`MODEL`); deriving continuum 4D spin-$2$ Einsteinian dynamics and Lorentz-covariant horizon unitarity without presupposing a smooth pseudo-Riemannian metric remains explicitly `OPEN` ([@prob-ch34-gravity-dynamics-and-coupling], [@prob-appendix-d-time-horizon]).
:::

With spatial interior-chord tunneling, imaginary-blind-spot attosecond double slits, comparative rotor calculus, and the primordial minimal circular-arc spacetime body $\mathcal{B}_\Omega$ now united, Chapter 30 has dissolved three centuries of flat-tangent creases across space, derivatives, and causal intervals alike!

Better still, this exact `0 ⇉ 1/2 ⇉ 1` dual-arc self-dual balance across the present equator reappears at full strength in the arithmetic universe of [Chapter 31](ch31-arc-calculus-and-riemann-hypothesis.md) (culminating in [§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md))—where the equatorial waist $u = \frac{1}{2}$ becomes the **critical line $\operatorname{Re}(s) = \frac{1}{2}$** of Riemann's reflection symmetry $\xi(s) = \xi(1 - s)$, and equal-amplitude dual-arc plus $m$-step seesaw balance governs zero cancellation and corner-free cavity closure across prime minimal circular-arc path integrals!

Explore all five progressive experiment cards of `OMEGA//DIAMOND-ARC` in the full interactive laboratory below, and then step into the closing section [§30.5](ch30-s05-minimal-arc-rational-path-integral-and-volume-clock-duality.md#sec-ch30-minimal-arc-rational-path-integral-and-volume-clock-duality), where the interior rational path bundle, regional proper-time rates, bidirectional volume–clock reciprocity, spherical-lune geometric phase, and observer selection–cleavage inside $\mathcal{B}_\Omega$ unfold in full!

::: {.viz src="dual-arc-spacetime-body-causal-diamond-sandbox" height="620"}
**Full Interactive Laboratory for the Primordial Minimal Circular-Arc Spacetime Body $\mathcal{B}_\Omega$ and Causal-Diamond Envelope Deconstruction (`dual-arc-spacetime-body-causal-diamond-sandbox`, `OMEGA//DIAMOND-ARC`).** Toggle between dual lenses and step freely across all five progressive experiment cards—from complementary meridian arcs on $\mathbb{QP}^1$, the `0 ⇉ 1/2 ⇉ 1` conjugate double-arc spindle, and pure-rational Cayley conjugate pairs to the two-step flat-tangent $7.29\times$ 4D ear bloat and Penrose conformal corner audit (violet renders the 3D minimal circular-arc spacetime body $\mathcal{B}_\Omega$ and mother sphere $\mathbb{T}_3$; cyan renders the forward arc $\Gamma_+$, interior causal short arc $\Gamma_{\mathrm{in}}$, smooth `u = 1/2` waist ring, and exact rational Cayley pairs; magenta renders the conjugate return arc $\Gamma_-$, horizon-wrapping long arc $\Gamma_{\mathrm{out}}$, circumscribing flat $45^\circ$ causal diamond $\diamondsuit$, its `u = 1/2` $90^\circ$ corner crease ring $\Delta w' = -2$, and unreachable tangent-ear bloat $\diamondsuit \setminus \mathcal{B}_\Omega$; ink renders axial baselines and canceling interior simplicial seams; amber strictly marks active controls and the projected stage handle; red is strictly reserved for `OPEN` problem badges in the right-column evidence panel and theory drawer; and blue `LEAN ✓ · Axiom-free` plus green `LEAN ✓` badges mark the eight zero-axiom theorems and eight general frozen theorems).
:::
