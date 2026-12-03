# 30.9 The Spectre, the 3D Chair44, and the Taiji–Klein Unfolding Model {#sec-ch30-spectre-chair44-and-taiji-klein-aperiodic-projection}

> *"The Spectre strictly chiral aperiodic monotile ought to be connected to the boundaryless Klein manifold formed by interlocking the Yin and Yang Möbius bands of the Taiji minimal circular-arc body—both are foundational elements; the Spectre is a two-dimensional projection, and there ought to be a three-dimensional counterpart, or something analogous to a Klein-bottle counterpart."*

Three orthogonal cuts give the one-eighth spherical cell $\mathcal{E}_{1/8}$ in [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md). In [§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md), two Möbius strips glued along their common boundary form a closed Klein bottle $\mathcal{K}_{\mathrm{Klein}}\cong\mathcal M_+\sqcup_{S^1}\mathcal M_-$. How do the homochiral substitution of the planar `Spectre` and the contact rules of the three-dimensional `Chair44` rule out periods? Could a Taiji–Klein model recover either mechanism?

Smith and coauthors and Tsiokos establish Euclidean tiling results for `Spectre` and `Chair44`, respectively. Their matching rules and hierarchies motivate an unfolding model for the proposed Taiji–Klein solenoid cell $\mathcal K_{\mathrm{sol}}$. Closing and embedding the cell and defining how to read out a full Euclidean tiling remain open. See the cut-and-project windows in [§35.6](ch39-s05-pisot-clifford-rauzy.md), the solenoidal lifts in [§31.5](ch39-s32-holographic-arc-manifold-and-solenoid-unity.md), and the rational projective ternion background in [§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md).

Frozen declarations give identities for closed chains, matrices and double covers. The literature establishes the aperiodicity of the Spectre and Chair44. A computer-assisted written derivation below shows that one substitution hull contains every native registered Chair44 tiling. The nine-type strip counterexample, the inradius criterion, the classification of dyadic-solenoid readouts, and the Chair44 phase-coloring readout and its continuity obstruction are manual derivations. Reading a full Euclidean tiling from a Taiji–Klein solenoid cell is a MODEL whose construction remains OPEN. [@thm-ch30-spectre-klein-omega-axiom-free-anchors] · [@thm-ch30-spectre-klein-cut-project-double-cover-anchors] · [@rem-ch30-spectre-chair44-baake-sadun-literature]

---

## 30.9.1 Klein Stripes and S-Arc Matching {#sec-ch30-9-1}

The lockfile identifies the version of these eight OmegaMath declarations. [{commit}](trureturing:)

::: {.theorem #thm-ch30-spectre-klein-omega-axiom-free-anchors title="Zero-Axiom Self-Dual Waist Rational 2-Jet, Orthogonal-Triad Excess, Hurwitz Core Doubled Norm Four, FRACTRAN Post-Halting Stability, and Simplicial Two-Cochain Exactness" lean="D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
Across the zero-axiom rational jet calculus, Bargmann–Gram geometry, Hurwitz lattice and FRACTRAN machine, and simplicial coboundary modules of `OmegaMath`, the following three groups of eight axiom-free propositions hold:

1. **Self-Dual `[1:1]` Waist Second-Order Rational Fidelity Jet and Orthogonal Half-Turn Triad Quarter Excess** ([`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)): Under `Omega.Jet2.Equivalent`, the second-order fidelity jet at $x_0 = 1$ (`IntRatio.one`) satisfies $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$; under `Omega.IntRatio.Equivalent`, the integral quaternions $\mathbf{1} = (1,0,0,0)$, $p_{1/2} = (1,1,0,0)$, and $q_{1/2} = (1,0,1,0)$ satisfy $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$;

2. **Hurwitz Twelve-Core Doubled Norm Four and FRACTRAN Post-Halting Idempotent Stability** ([`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)): Every Hurwitz core element `u : Hurwitz.Core` satisfies `u.doubled.normSq = 2 * 2 = 4` on its doubled integer coordinates; for every `prog : Fractran.Program` and `k, n, extra : Nat`, whenever `Fractran.Halts prog (Fractran.run prog k n)` holds at beat `k`, one has `Fractran.run prog (k + extra) n = Fractran.run prog k n`;

3. **Two-Step Simplicial Coboundary Nilpotency, Closed Vertex-Chain Vanishing, and Explicit-Basepoint Two-Cochain Exactness** ([`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0), [`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1), [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop), [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)): Over any vertex type $V$ and `G : AddCommGroup A` obeying `laws : G.Laws`, every $f : C^0(V, A)$ and $e : C^1(V, A)$ satisfy $d_1(G, d_0(G, f))(x, y, z) = G.\mathrm{zero}$ and $d_2(G, d_1(G, e))(x, y, z, w) = G.\mathrm{zero}$; every closed finite chain `chain : VertexChain V base base` at `base : V` satisfies `chain.sum G (d0 G f) = G.zero`; and given an explicit vertex `base : V`, every $F : C^2(V, A)$ satisfies $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$.
:::

::: proof
Clause 1 reduces by finite integer cross-multiplication under `Jet2.Equivalent` and `IntRatio.Equivalent`; Clause 2 checks `u.doubled.normSq = 2 * 2 = 4` across the finite constructors of `Hurwitz.Core` and inducts on `extra : Nat` once halted; Clause 3 cancels alternating coboundary terms via `G.Laws` to obtain $d_1 d_0 = 0$ and $d_2 d_1 = 0$, inducts on finite closed vertex chains for loop vanishing, and witnesses choice-free exactness via $e(x, y) := F(\mathrm{base}, x, y)$ and $d_1 H_2 + H_3 d_2 = \mathrm{id}$. The full proof is checked by the Lean kernel.
:::

The Smith et al. family Tile(a,b) has eight $a$ edges and six $b$ edges. The model readout $\kappa(a,b)=b^2/(a^2+b^2)$ gives $\kappa=3/4$ for the Hat with $(a,b)=(1,\sqrt3)$, $\kappa=1/4$ for the Turtle with $(a,b)=(\sqrt3,1)$ and $\kappa=1/2$ for the flat parent Tile(1, 1), whose $14$ edges are unit length. Walking once around the boundary gives zero total displacement. The discrete closed-chain identity appears in [@thm-ch30-spectre-klein-omega-axiom-free-anchors].

$$
\begin{aligned}
& T_1(x,y)=(x+\ell_\parallel,-y),\\
& T_2(x,y)=(x,y+\ell_\perp),\\
& T_1T_2T_1^{-1}=T_2^{-1},\\
& \mathbb E^2/\langle T_1,T_2\rangle\cong\mathcal K^2.
\end{aligned}
$$

With translations and rotations alone, flat Tile(1, 1) tiles the plane and every such tiling has no nonzero translation period. It is therefore a weakly chiral aperiodic monotile. Allowing reflected placements retains the homochiral aperiodic tilings and also admits a periodic tiling with equal numbers of tiles of the two hands. [Smith et al., arXiv:2305.17743v2, §1 and §2.1](https://arxiv.org/abs/2305.17743v2)

The lab builds a translation cell for its periodic stripes from one tile and its mirror. In the display, $\ell_\parallel,\ell_\perp>0$. The translation subgroup is generated by $T_1^2$ and $T_2$. Taking the quotient by the glide as well gives the Klein bottle.

Smith and coauthors obtain the strictly chiral aperiodic Spectre by modifying the edges of the flat parent. Even when reflected placements are admissible, every curved-edge Spectre tiling uses a single hand and has no nonzero translation period. Reflecting an entire tiling gives a tiling of the other hand. [Smith et al., arXiv:2305.17743v2, Lemma 2.1 and Theorem 2.2](https://arxiv.org/abs/2305.17743v2)

The lab illustrates local matching with the signed heights of two semicircular lobes. Let $t\in[0,1]$ be the coordinate along the unit chord, $h_\sigma(t)$ the signed normal height of the S-arc and $\sigma\in[0,1]$ the height scale. Reflection in the chord sends $(t,h_\sigma(t))$ to the Z-arc $(t,-h_\sigma(t))$. The half-turn $(t,y)\mapsto(1-t,-y)$ preserves the original profile. Write $d_\sigma(t)$ for the normal separation at the same chord coordinate.

$$
\begin{aligned}
& h_\sigma(1-t)=-h_\sigma(t),\\
& d_\sigma(t)=2|h_\sigma(t)|,\\
& \max_{t\in[0,1]}d_\sigma(t)=\frac{\sigma}{2}.
\end{aligned}
$$

The ideal profiles meet at $t=0,\tfrac12,1$ and reach the maximum separation at $t=\tfrac14,\tfrac34$. At $\sigma=0$ they coincide along the chord. For $\sigma>0$ the signed difference changes sign, giving a gap on one lobe and an overlap on the other. Each unscaled semicircle has radius $\tfrac14$, so the absolute area between the profiles is $2\int_0^1|h_\sigma(t)|\,dt=\sigma\pi/8$. Approximating each lobe by four segments preserves the maximum matched-coordinate separation $\sigma/2$. The absolute area between the polylines before the stage applies its transforms is $\sigma\sqrt2/4$. The full tiling result uses the actual matching rules and substitution hierarchy in the literature.

The chiral and topological bifurcation across `Tile(a, b)`, flat `Tile(1, 1)`, and curved-arc `Spectre` is summarized below:

| Monotile variant and channel ratio | Fidelity reading $\kappa$ | Reflected-tile share | Tiling result and model reading of structural time |
| --- | --- | --- | --- |
| **Hat / Turtle** | $3/4$ and $1/4$ | Mixed hands | Aperiodic (Smith et al., literature result) |
| **Flat-edged self-dual `Tile(1, 1)`** | $\mathbf{\frac{1}{2}}$ (`[1:1]` self-dual waist) | Each hand has share $\frac12$ in the exhibited stripes | The stripes have a glide reflection and Klein-bottle quotient $\mathcal K^2$ ($\Delta\tau=0$ is a MODEL reading) |
| **`Spectre`** | $\mathbf{\frac12}$ (fidelity of the flat parent) | Strictly homochiral | No nonzero translation period (Smith et al., literature result). $\Delta\tau>0$ is a MODEL reading with derivation OPEN |

The first card compares the periodic stripes of the flat tile with the S/Z-arc mismatch at the same seam.

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="tile11-klein-stripes-to-spectre-s-arc-lock" height="540"}
**Periodic Klein stripes and S/Z arcs.** At $\sigma=0$ the left panel shows the mixed-hand stripes. The square of the glide $g$ belongs to the translation lattice $\Lambda$. Increasing $\sigma$ lifts the mirrored tiles in the drawing, with a same-hand comparison on the right. Both drawings space the meshes apart and use four line segments per half-arc. Some stage readouts and the full lab's plot give the absolute area $\sigma\pi/8$ between the ideal profiles.
:::

---

## 30.9.2 The Mystic Substitution and Strip Translation Groups {#sec-ch30-9-2}

The next declarations concern circle closure, integer matrices, cut-and-project, solenoid lifts and double covers.

::: {.theorem #thm-ch30-spectre-klein-cut-project-double-cover-anchors title="Circle Overlap–Spread Unity & Cayley Circle, 2x2 Determinant & Cayley–Hamilton & Convergent Determinant, Minkowski Cut-and-Project & Rauzy Null Frontier, Universal Solenoid Cocycle, and Double-Cover Two-Step Orientation Restoration" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.cayley_hamilton D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_determinant D5/S1/Scale/MinkowskiModelSet.minkowski_model_set_spec D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_prefix_cover D5/S3/Geometry/Rauzy/TribonacciNullBoundary.rauzyFractal_frontier_volume_zero D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift D5/S3/CompletionDynamics/GoldenMobius/GoldenHelixParityReadout.golden_helix_two_step_orientation_complete_state_distinct"}
Across the frozen projective-circle, $2\times 2$ integer matrix and continued-fraction, cut-and-project and Rauzy fractal, universal-solenoid, and double-cover dynamics modules, the following four groups of twelve theorems hold:

1. **Projective Circle Overlap–Spread Unity and Cayley Unit-Circle Identity** ([`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one), [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)): For every pair `p, q : Int` obeying `Nonzero p q`, under `IntRatio.Equivalent` one has $\kappa(p, q) + \operatorname{spread}(p, q) \approx 1$ and $\operatorname{cayleyX}(p, q)^2 + \operatorname{cayleyY}(p, q)^2 \approx 1$;

2. **$2\times 2$ Integer Determinant Multiplicativity, Cayley–Hamilton Identity, and Continued-Fraction Convergent $\pm 1$ Determinant** ([`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul), [`cayley_hamilton`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.cayley_hamilton), [`cf_convergent_determinant`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_determinant)): Every `A, B : Mat2` satisfy $(A B).\mathrm{det} = A.\mathrm{det}\cdot B.\mathrm{det}$ and $A^2 - (\operatorname{trace} A)A + (\det A)\mathbf{I}_2 = \mathbf{0}_2$; every finite `coeffs : NatList` satisfies `(convergentPair coeffs).determinant = alternatingSign (coefficientCount coeffs)`;

3. **Minkowski Cut-and-Project Model Set, Exponent-Zero Tribonacci Rauzy Three-Branch Self-Coverage, and Null Frontier Measure** ([`minkowski_model_set_spec`](lean:D5/S1/Scale/MinkowskiModelSet.minkowski_model_set_spec), [`rauzyFractal_prefix_cover`](lean:D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_prefix_cover), [`rauzyFractal_frontier_volume_zero`](lean:D5/S3/Geometry/Rauzy/TribonacciNullBoundary.rauzyFractal_frontier_volume_zero)): `minkowskiEmbedding` is injective with range `goldenLattice`, satisfying $y \in \operatorname{modelSet}(W) \iff \exists x \in \mathrm{GoldenInt},\; \operatorname{embedding}(x) = y \land \operatorname{embedding}(\operatorname{conj} x) \in W$ (alongside the matching `jointCoordinates` characterization on `labeledModelSet W`); for every root $z \in \mathbb{C}$ of $X^3 - X^2 - X - 1$ with $z \neq \beta_3$, the exponent-zero closure $\mathcal{R}_3(z) = \operatorname{rauzyFractal}(z)$ satisfies $f_0(\mathcal{R}_3(z)) \cup f_{10}(\mathcal{R}_3(z)) \cup f_{110}(\mathcal{R}_3(z)) = \mathcal{R}_3(z)$ and planar frontier measure $\operatorname{volume}(\operatorname{frontier}(\mathcal{R}_3(z))) = 0$;

4. **Universal Solenoid Throat Transition 1-Cocycle, Circle Double-Cover Obstruction & $360^\circ$ Lift, and Two-Step Golden-Helix Orientation Restoration Without State Repetition** ([`three_lift_difference_cocycle`](lean:D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle), [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`golden_helix_two_step_orientation_complete_state_distinct`](lean:D5/S3/CompletionDynamics/GoldenMobius/GoldenHelixParityReadout.golden_helix_two_step_orientation_complete_state_distinct)): Any three lifts $s_\alpha, s_\beta, s_\gamma : U \to \mathrm{UniversalSolenoid}$ sharing identical base projection admit unique kernel-valued differences $k_{\alpha\beta}, k_{\beta\gamma}, k_{\alpha\gamma}$ obeying $s_\beta = s_\alpha + k_{\alpha\beta}$, $s_\gamma = s_\beta + k_{\beta\gamma}$, $s_\gamma = s_\alpha + k_{\alpha\gamma}$, and $k_{\alpha\gamma}(u) = k_{\alpha\beta}(u) + k_{\beta\gamma}(u)$; `Circle` admits no continuous global square-root section and lifts one $360^\circ$ loop from $+1$ uniquely to $-1$; and on the universal-cover record `GoldenHelixState = (level : ℕ, scaleLift : ℝ, orientation : Bool)` under `goldenHelixStep` (`level + 1`, `scaleLift + 2 log φ`, `!orientation`), every `state` satisfies `(goldenHelixStep (goldenHelixStep state)).orientation = state.orientation` while `goldenHelixStep (goldenHelixStep state) ≠ state`.
:::

::: proof
Clauses 1 and 2 follow by integer cross-multiplication polynomial identities on `IntRatio` and `Mat2` together with list-length induction on continued-fraction convergent matrices.

Clauses 3 and 4 follow from `GoldenInt` conjugate injectivity, `111`-free prefix decomposition with area conservation $|z|^2 + |z|^4 + |z|^6 = 1$, unique fiber subtraction on `UniversalSolenoid`, connected-line lifting on `Circle`, and `orientation` involution paired with projection onto `GoldenHelixState.level` (`level + 2 ≠ level`, alongside `scaleLift + 4 log φ`). The full proof is checked by the Lean kernel.
:::

The Taiji–Klein model compares the planar `Spectre`, the three-dimensional `Chair44`, and a proposed solenoidal cell in three steps.

::: {.definition #def-ch30-spectre-chair44-klein-solenoid-duality title="The Spectre–Chair44–Taiji Klein-Solenoid Topological-Frustration Unfolding Triad (MODEL)"}
The **cross-dimensional aperiodic unfolding triad** $\mathfrak A_\Omega=(\mathrm{Spectre}_{2\mathrm D},\,\mathrm{Chair44}_{3\mathrm D},\,\mathcal K_{\mathrm{sol}})$ is a **`MODEL`**. Homogeneous projective ternion space $\mathbb T_3(\mathbb Q)\cong\mathbb{QP}^3$ supplies rational projective coordinates. The lens space $L(4,1)=S^3/\mathbb Z_4$ is a real three-manifold. A solenoid would supply a separately specified lift.

1. **Planar substitution and the scale throat (MODEL).** The matrix on the left counts single tiles $S$ and two-tile compounds $M$ in the `Spectre` substitution. The matrix on the right counts them by sign when each parent-to-child step reverses relative orientation. The model compares this discrete reversal to passage through a Klein scale throat.

   $$
   \begin{aligned}
   & \mathbf M=\begin{pmatrix}7&6\\1&1\end{pmatrix}\in\mathrm{SL}(2,\mathbb Z),\\
   & \boldsymbol\Sigma_{\mathrm{Klein}}
   =\begin{pmatrix}\mathbf 0&\mathbf M\\\mathbf M&\mathbf 0\end{pmatrix}.
   \end{aligned}
   $$

2. **Three-dimensional chair comparison.** The undecorated `Chair44` carrier $C_3=[0,2]^3\setminus(1,2]^3$ has seven unit cubes and $24$ unit-square panels. In the doubled chair, a translated central child fills the inward notches of the seven outer children. The literature supplies the contact rules and frame lock for the relief-marked `Chair44`.

3. **Tiling readout from an unfolded Klein cell (MODEL / OPEN).** Suppose the proposed cell $\mathcal K_{\mathrm{sol}}$ gives rise to an extended configuration $X$ and a chirality-preserving readout $\pi_\parallel^\chi$ takes $X$ to a decorated tiling $\mathcal T$ of all of $\mathbb E^d$ ($d\in\{2,3\}$). A single value of the readout is a whole tiling, with continuity measured in the tiling space. Below we classify the outputs when the source is the dyadic solenoid with its standard translation flow. The **projection hierarchy hypothesis** requires $\mathcal T$ to determine its level partitions uniquely and equivariantly under translation. The supertiles are bounded and have disjoint interiors within each level, and supertiles containing arbitrarily large open balls occur across the hierarchy. We show that

   $$
   \begin{aligned}
   & \mathcal T=\pi_\parallel^\chi(X),\\
   & \mathcal T+p=\mathcal T\ \Longrightarrow\ p=0.
   \end{aligned}
   $$

   To apply the conclusion to an undecorated tiling, its translation periods must also preserve the decorations. Translation-equivariant recovery of the decorations from the underlying tiling suffices. Klein-bottle nonorientability $w_1(\mathcal K)\ne0$ motivates the model. The cell's closure and embedding in the proposed lift, the unfolding and readout, the identification with either actual tiling, and the derivation of structural time $\Delta\tau>0$ remain OPEN.
:::

In the `Spectre` hierarchy described by Smith and coauthors and by Baake, Gähler and Sadun, the `Mystic` compound ($M$) consists of two homochiral Spectres at a relative rotation of $30^\circ$. Grouping the other types as single tiles $S$ gives the column counts $S\mapsto7S+1M$ and $M\mapsto6S+1M$. The first rule has eight children, one of them a two-tile compound, for a total of nine base tiles. The matrix satisfies

$$
\begin{aligned}
& \operatorname{tr}(\mathbf M)=8,\qquad \det(\mathbf M)=1,\\
& \mathbf M^2-8\mathbf M+\mathbf I_2=\mathbf 0_2,\\
& \mu_\pm=4\pm\sqrt{15},\qquad \mu_+\mu_-=1,\\
& \boldsymbol\Sigma_{\mathrm{Klein}}
\binom{\mathbf v_+}{\mathbf v_-}
=\binom{\mathbf M\mathbf v_-}{\mathbf M\mathbf v_+},\\
& \boldsymbol\Sigma_{\mathrm{Klein}}^2
=\begin{pmatrix}\mathbf M^2&\mathbf 0\\\mathbf 0&\mathbf M^2\end{pmatrix}.
\end{aligned}
$$

The trace $7+1=8$ echoes the octant count in [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md). The determinant $\det(\mathbf M)=1$ gives unit product for the two eigenvalues $\mu_+=4+\sqrt{15}\approx7.872983$ and $\mu_-=4-\sqrt{15}\approx0.127017$. The signed matrix $\boldsymbol{\Sigma}_{\mathrm{Klein}}$ exchanges relative orientation signs at each step. After two steps the sign recurs at a new level, with dominant count growth factor $\mu_+^2=31+8\sqrt{15}$. Reading the steps as $360^\circ$ and $720^\circ$ is a MODEL analogy. Continuous circle lifting and the discrete helical state have their own theorems ([@thm-ch30-spectre-klein-cut-project-double-cover-anchors]).

**A periodic counterexample with all nine child words (manual derivation).** The square of the Klein stripe glide is a nonzero translation. Even recognizable ordered child words and reversing parent-to-child frames can coexist with a translation period. Read the lab's nine rules in slot order as a substitution $\sigma$, dropping only the third, empty slot of the $\Gamma$ rule. [The lab's RULES](https://github.com/the-omega-institute/trureturing-books/blob/06e8efd21c3ff5129fdd334732e7b5353318fcad/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js#L374-L386)

| Parent | Child word |
| --- | --- |
| $\Gamma$ | $\Pi\Delta\Theta\Sigma\Xi\Phi\Gamma$ |
| $\Delta$ | $\Xi\Delta\Xi\Phi\Sigma\Pi\Phi\Gamma$ |
| $\Theta$ | $\Psi\Delta\Pi\Phi\Sigma\Pi\Phi\Gamma$ |
| $\Lambda$ | $\Psi\Delta\Xi\Phi\Sigma\Pi\Phi\Gamma$ |
| $\Xi$ | $\Psi\Delta\Pi\Phi\Sigma\Psi\Phi\Gamma$ |
| $\Pi$ | $\Psi\Delta\Xi\Phi\Sigma\Psi\Phi\Gamma$ |
| $\Sigma$ | $\Xi\Delta\Xi\Phi\Sigma\Pi\Lambda\Gamma$ |
| $\Phi$ | $\Psi\Delta\Psi\Phi\Sigma\Pi\Phi\Gamma$ |
| $\Psi$ | $\Psi\Delta\Psi\Phi\Sigma\Psi\Phi\Gamma$ |

Give $\Gamma$ width $m=\sqrt{15}-3$ and each of the other eight types width $1$. Set $\mu=4+\sqrt{15}$. Each word ends in its only $\Gamma$, preceded by six or seven long tiles. The identities $6+m=\mu m$ and $7+m=\mu$ make each word fill its parent's interval expanded horizontally by $\mu$. Cutting at the right endpoint of each short tile recovers the parent intervals from the widths. The nine words are distinct, so the labels also recover the parent type. Repeating the rule recovers any fixed level and commutes with horizontal translation.

Start with $\Delta$ on $[0,1]$ and put the current $\Delta$ in slot two of an expanded parent $\Delta$ at each step. The nested level-$n$ interval has width $\mu^n$, and its left endpoint $L_n$ moves left by the width of the first child $\Xi$ at each step. The right endpoint advances by at least $m\mu^n$. The nested intervals thus exhaust the real line and define a two-sided row $R$. Write $P_1(R)$ for its first parent tiling. On a finite nested patch, recognizing one level replaces the child word by the preceding word with all widths multiplied by $\mu$, positioned at $L_{n+1}=\mu L_n-1$. Taking the union gives

$$
\begin{aligned}
& L_n=-\frac{\mu^n-1}{\mu-1},\\
& P_1(R)=\mu R-1.
\end{aligned}
$$

If $R+a=R$ for $a\ne0$, take $n$ with $m\mu^n>|a|$. The interior of any recognized level-$n$ interval $C$ meets the interior of the same-level interval $C+a$. They must coincide, which contradicts boundedness.

The unlabelled row also has no reflection symmetry. If $H_c(x)=2c-x$ preserves $R$, its center $c$ is unique because distinct reflections compose to a nonzero translation. Let $E$ be the right endpoints of the short tiles. Then $H_c(E)=E-m$, the set of their left endpoints. Thus $H_{c+m/2}$ preserves the parent boundaries $E$. Applying $x\mapsto(x+1)/\mu$ to the parent tiling gives a reflection of $R$ with center $c'=(c+m/2+1)/\mu$. Hence $c=c'$ gives

$$
c=\frac{1+m/2}{\mu-1}\in(0,1/2).
$$

The center lies in the interior of the initial interval $[0,1]$. Reflection must preserve this interval, whose center is $1/2$.

Take the product of the intervals of $R$ with a strip of unit height. Give each level-$n$ rectangle the centered frame $(e_x,(-1)^ne_y)$ and read labels in the $+x$ direction. The relative parent-child frame is the reflection $\operatorname{diag}(1,-1)$, and all base tiles have the same hand. Counting $\Gamma$ as an $M$ with two primitive marks and every other type as $S$ gives $(S_n,M_n)^\mathsf T=\mathbf M^n(1,0)^\mathsf T$ from the $\Delta$ seed. The relative sign reverses at each step and recurs after two. The signed counts therefore follow $\boldsymbol\Sigma_{\mathrm{Klein}}$.

Let $T$ repeat the strip at every integer height. In $T_g$, put the image of the first strip under $g^j$ in row $j$, where $g(x,y)=(-x,y+1)$. Carry the labels, frames and reading directions with each strip. The odd rows read along $-x$, and the relative parent-child sign is still $-1$. Cutting after each short tile in its row’s reading direction recovers the same hierarchy. In both tilings, horizontal tile edges occur exactly at integer heights, so any period $(a,b)$ has $b\in\mathbb Z$. A period of the repeated rows, or a period of the glide rows with even $b$, requires $R+a=R$, hence $a=0$. Odd $b$ in the glide rows would require $R+a=-R$, giving a reflection of $R$. Conversely, every integer vertical shift is a period of the repeated rows, and even shifts of the glide rows come from $g^2(x,y)=(x,y+2)$. The full translation groups are

$$
\begin{aligned}
\operatorname{Per}(T)&=\{0\}\times\mathbb Z,\\
\operatorname{Per}(T_g)&=\{0\}\times 2\mathbb Z.
\end{aligned}
$$

Both groups have rank one, and the glide $g$ is an orientation-reversing symmetry of $T_g$. At every fixed level $n$ the row is a scaled translate of $R$ by iterating $P_1(R)=\mu R-1$. The group calculation applies at each level, with or without the frame and type marks.

**Reading the routes in a finite strip window (MODEL).** Now take the row signs from a contiguous factor of the binary substitution $S\mapsto S^7M$, $M\mapsto S^6M$. Put $R$ in each unit-height strip marked $S$ and its reflection $-R$ in each strip marked $M$, both with zero horizontal offset. Keep the row order and erase the starting row index. Assign the endpoint- and length-matched one- and two-turn waist routes to $S$ and $M$, respectively. At equal constant subluminal speed, with instantaneous joins and the static product metric $-dt^2+g_{\mathrm{waist}}$, the routes have equal proper time. Reset the unit-gain normal clock at each join. Its terminal readings differ by $\Delta=\log(3757/3325)$.

By classical RH, each nontrivial zero has real part $1/2$, so its centered prime factor has unit modulus. Fix a positive zero ordinate $\gamma\in[43.327072,43.327074]$ common to the whole window. In a calibrated real plane, set the detector ray angle for prime $p$ to $\theta=\gamma(c+b)\log p+\phi$, where $c$ is the reset-clock reading, $b$ is the clock bias and $\phi$ is the mounting angle. The labeled analyzers at $0$ and $\pi/8$ each report an unordered pair of squared projections. If $h$ is the absolute difference within a pair, $2h^2-1$ gives $\cos 4\theta$ and $\sin 4\theta$ at the two analyzers, respectively. [Classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

Use primes $7,11,19,29$ and keep the prime labels and erasure positions. Within a row, all primes share $\phi,b$. Each route fit and each row can choose them independently. Allow clock bias $|b|\le 0.0018$ and circular error $0.6$ radians in each recovered phase per fit. Let $t$ be the difference of the two fitted biases. After any one channel is erased, the three phase differences $4\gamma(\Delta+t)\log p$ modulo $2\pi$ require a covering arc longer than $2.4$ radians throughout $|t|\le 0.0036$. For any relative mounting, at least one channel therefore has fit centers more than $1.2$ radians apart. A row report can fit only one row sign.

With this readout, one $1{,}360$-row factor has a $433$-row periodic completion, and every $1{,}361$-row factor rules out completions with periods of $1$ through $495$ rows. Repeating any finite observed block gives a periodic completion, so the window excludes the short vertical shifts tested here. [Covering-arc bounds and factor enumeration](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7368326862)

**A geometric condition excluding translation periods (manual derivation).** Suppose a tiling $\mathcal T$ determines a translation-equivariant hierarchy, with $\mathcal P_n(\mathcal T+p)=\mathcal P_n(\mathcal T)+p$. Suppose the supertiles are bounded, their interiors at each level are disjoint, and for every $r>0$ some supertile at some level contains an open ball of radius greater than $r$. If $p\ne0$ is a translation period, take $r=|p|/2$. The supertile $C$ containing that ball and the same-level supertile $C+p$ have overlapping interiors, so $C=C+p$. Iteration contradicts boundedness. The rectangular counterexamples have arbitrarily large supertile diameters and inradii at most $1/2$.

**Full-space readout from the standard dyadic solenoid (manual derivation).** For $d\ge1$, take the source to be the standard dyadic solenoid $G$, the inverse limit of doubling on the torus $\mathbb R^d/\mathbb Z^d$. Its points are sequences $z=(z_j)_{j\ge0}$ of torus coordinates with $2z_{j+1}=z_j$ for every $j\ge0$. Addition is coordinatewise and the topology is inherited from the product of the tori. Translation by $t\in\mathbb R^d$ adds $i(t)$, where $i(t)_j=2^{-j}t\bmod\mathbb Z^d$. Suppose $F$ is continuous and $F(g+i(t))=F(g)+t$. Its outputs tile all of $\mathbb R^d$ by translates of finitely many decorated prototiles, with orientations included among the types. Tile supports are compact with nonempty, pairwise disjoint interiors. In the local matching topology, convergence means exact agreement of all whole decorated tiles meeting increasingly large balls after translations tending to zero. A tiling $T$ can occur as an output of such a readout if and only if, for some integer $K\ge0$,

$$
2^K\mathbb Z^d\subseteq\operatorname{Per}(T)
=\{v\in\mathbb R^d:T+v=T\}.
$$

Fix a puncture in the interior of each prototile, labeled by its type. Equal-radius balls about these punctures fit inside their tiles, so distinct punctures have a common separation bound $r>0$. The tiles have bounded size and cover space, so choose $D>0$ such that every open ball $B_D(x)$ contains a puncture. Fix $\varepsilon>0$ with $3\varepsilon<r$, and $R>3D+3$. Compactness of $G$ and continuity of $F$ give a $K$ such that any two inputs agreeing in their first $K+1$ coordinates have outputs that match exactly on $B_R(0)$ after a shift of length less than $\varepsilon$. Otherwise, choose a counterexample pair for each $K$. Compactness gives a subsequence on which both inputs converge to the same limit. The two outputs then each match the limiting tiling on $B_{R+\varepsilon}(0)$ after shifts of length less than $\varepsilon/2$. Combining the shifts gives the required match.

Take $T=F(g)$ and any $v\in2^K\mathbb Z^d$. The coordinates of $i(v)$ from $0$ through $K$ vanish. At each center $x$, compare $g+i(-x)$ with $g+i(v-x)$ and translate the outputs back. This gives a shift $|u_x|<\varepsilon$ such that $T+v+u_x$ matches $T$ on $B_R(x)$. If $|x-x'|\le D$, choose a puncture $p$ of $T$ in $B_D(x)$. It is within $2D$ of $x'$ and lies in both matching balls. Its two proposed matches $p-u_x$ and $p-u_{x'}$ in $T+v$ are less than $2\varepsilon<r$ apart, so they coincide and $u_x=u_{x'}$. Join any two centers by steps of length at most $D$. The same correction $u(v)$ then matches the entire tiling, making $v+u(v)$ a period.

Every nonzero period moves one puncture to another and has length at least $r$. The difference of the periods $2v+u(2v)$ and $2(v+u(v))$ is $u(2v)-2u(v)$, of length less than $3\varepsilon<r$. Thus $u(2v)=2u(v)$. All $2^nv$ belong to $2^K\mathbb Z^d$ and all their corrections are shorter than $\varepsilon$, so $u(v)=0$. In particular, the exact periods include $2^Ke_j$ along every coordinate axis $e_j$.

Conversely, if $T$ has these periods, lift $z_K$ to a real vector $\tilde z_K$ and set $F(z)=T+2^K\tilde z_K$. Changing the lift adds a period. Translation of a tiling is continuous in the local matching topology, so the formula gives a continuous readout, with equivariance following from the formula for $i(t)_K$. The last coordinate of any finite initial block determines all earlier ones, and $i(t)$ can realize any value of that last coordinate. Thus $i(\mathbb R^d)$ is dense in $G$, and continuity and equivariance determine this formula once $T=F(0)$ is fixed. For example, tile the line by unit intervals and mark the first of every three. The period group is exactly $3\mathbb Z$, which contains no $2^K\mathbb Z$.

The Spectre proof uses its actual edge matching and unique composition into supertiles. The Chair44 proof uses global integer-lattice registration (Theorem 5.6), unique parent composition and legality-preserving coarsening (Theorems 6.4–6.6). Successive normalization requires $p/2^n\in\mathbb Z^3$ for every $n\ge0$, forcing $p=0$ (Theorem 7.1). This excludes both monotiles as outputs in their finite-orientation tiling spaces with a fixed global frame. A hierarchy satisfying the inradius criterion also precludes such a readout. A legal full-space tiling from the proposed Taiji–Klein cell remains OPEN, with other source flows, additional state, or discontinuous window readouts to be specified separately. [Smith et al., Theorem 5.1](https://arxiv.org/abs/2305.17743v2) · [Tsiokos, §7](https://arxiv.org/abs/2609.19214v1)

The second card shows how the lab draws the finite substitution patches.

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="mystic-seven-plus-one-chiral-scale-flip" height="540"}
**Mystic substitution and orientation signs.** At each $L\in\{0,1,2,3\}$ the card shows the $(S,M)$ counts and the outline color. A magenta outline marks an odd level with negative determinant relative to the root frame. The world frame has the same parity and cancels that sign, so the displayed base tiles all have one hand. The full lab also shows the plot of $S_L/M_L$ and the sources for the matrix identities.
:::

---

## 30.9.3 Chair44 Contacts and the Klein Throat {#sec-ch30-9-3}

Chair44 supplies an independent result on aperiodic tiling in Euclidean three-space. The Taiji–Klein model asks whether a common geometric construction can recover it and the Spectre.

1. **The three-dimensional Euclidean monotile `Chair44` (literature result).** With reflections forbidden, the Schmitt–Conway–Danzer convex biprism admits no tiling whose symmetry group has a cocompact discrete subgroup, and it admits a tiling with screw symmetry. Allowing reflected placements admits a periodic tiling by the biprism. The `Chair44` theorem allows all Euclidean isometries. Within each tiling the linear parts of the placement isometries have determinants either all $+1$ or all $-1$, giving the native and uniformly reflected sectors. Every tiling excludes infinite-order Euclidean symmetries, including nonzero translations and screw motions of infinite order. [Tsiokos, arXiv:2609.19214v1, §1.1, Theorem 1.2, Theorem 7.4, Corollary 7.5, and §10(3)](https://arxiv.org/abs/2609.19214v1)

   Its carrier $C_3$ shares the eight-minus-one count of the octant decomposition in [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md). Removing $(1,2]^3$ takes away one unit cube and replaces three exterior panels with three newly exposed interior panels.

   $$
   \begin{aligned}
   & C_3=[0,2]^3\setminus(1,2]^3,\\
   & \operatorname{Vol}(C_3)=2^3-1=7,\\
   & F_\square(C_3)=24-3+3=24.
   \end{aligned}
   $$

   The carrier of `Superchair44` is $[0,4]^3\setminus(2,4]^3$. The seven unit cubes of the translated central child $[1,3]^3\setminus(2,3]^3$ fill the seven inward notches, one per outer child. The deleted corner $(2,4]^3$ of the parent stays empty. Section 3.1 lists $44$ relief-compatible relative poses among $2{,}388$ nonoverlapping face-neighbor candidates. Call this atlas $A_{44}$. With the central pose and seven outer carriers fixed as in Table 1, each outer slot has $3$ proper frames with the same carrier. Checking all internal face contacts of the $3^7=2{,}187$ assignments against Figure 7's $A_{44}$ leaves just the Table 1 assignment (finite enumeration). Iterating the eight-child substitution $L$ times gives $8^L$ base tiles. [Tsiokos, arXiv:2609.19214v1, §3.1 Table 1 and Figure 7](https://arxiv.org/abs/2609.19214v1)

   The substitution hull realizes $30$ face-contact types, as in Theorem 3.1 and Appendix E.1. For any legal tiling, Theorems 6.4–6.5 put each fine contact either inside a parent or across a pair of parents whose coarsened relative pose belongs to $A_{44}$. Refining all $44$ parent pairs in Figure 7 by Table 1 gives exactly the same $30$ types (finite enumeration). The argument below checks coarse cell blocks across persistent boundaries to place every finite whole-chair patch in the substitution language. [Tsiokos, arXiv:2609.19214v1, Theorems 3.1 and 6.4–6.5, Appendix E.1, and §10(2)](https://arxiv.org/abs/2609.19214v1)

2. **The Taiji–Klein solenoid cell (MODEL / OPEN).** Gluing two Möbius strips gives a compact Klein bottle. The lab draws it with a figure-eight parametrization in $\mathbb R^3$ and tracks a normal along the regular throat loop. A closed Klein bottle embeds smoothly in $\mathbb R^4$ and in the lens space $L(4,1)$. Its nonorientability precludes a smooth embedding in $\mathbb R^3$ (see [§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)). The construction of the proposed $\mathcal K_{\mathrm{sol}}$, its embedding in $L(4,1)$ or a solenoidal lift, and its unfolding readout remain OPEN. The frozen transition cocycle for the universal solenoid satisfies the following identity ([@thm-ch30-spectre-klein-cut-project-double-cover-anchors]).

   $$
   \begin{aligned}
   & k_{\alpha\gamma}(u)=k_{\alpha\beta}(u)+k_{\beta\gamma}(u),\\
   & k_{\alpha\gamma}(u)\in\ker\pi_{\mathrm{sol}}.
   \end{aligned}
   $$

   An extended configuration and readout satisfying the hierarchy hypothesis in §30.9.2 would yield a tiling with no nonzero translation period. The throat transition relation is an independent topological identity, and the throat dynamics remain open.

   On a fixed integer lattice, dyadic addresses give a way to assign labels (manual derivation). Let $d\ge1$ and give each site $n\in\mathbb Z^d$ the parent address formed by the compatible residues of $n-a$ modulo $2^k$. The space of all compatible residues is $\mathbb Z_2^d$. A continuous map from this compact space to a finite discrete label set is constant on some residue class around each address. A finite subcover of such classes gives a greatest depth $K$. Two addresses agreeing modulo $2^K$ must then have the same label. Thus every shift in $2^K\mathbb Z^d$ preserves the readout. Conversely, a lattice label with this common modulus extends by assigning its value to each residue class.

   A label can need only finitely many levels at each site and still lack a common depth. Take $a=(1/3,0,\ldots,0)$, with $1/3$ given by the inverse of $3$ at each level. Its first residues modulo $2,4,8,16$ are $1,3,3,11$. For a nonzero vector $w\in\mathbb Z_2^d$, write $v_2(w)$ for the greatest depth $k$ at which every coordinate is divisible by $2^k$. Every integer site $n$ differs from $a$, so we can set $k(n)=v_2(n-a)$ and read the bit $b_a(n)=k(n)\bmod2$. In three dimensions, for instance, $(7,0,0)$ has depth $2$ since $3\cdot7-1=20$. Moving to $(7,2,0)$ lowers the depth to $1$. With $e_1$ the first coordinate vector, the classes $n-a\equiv 2^ke_1\pmod{2^{k+1}}$ approach the missing address with alternating bits, precluding a continuous extension there.

   At a phase $p\in\mathbb Z_2^d$, color each site $n\ne p$ by $b_p(n)=v_2(n-p)\bmod2$. If $p=m$ belongs to the embedded $\mathbb Z^d$, allow either bit at the single site $m$. Every $1$ lies in the class $n\equiv p\pmod2$, so reducing the coordinates of any site labeled $1$ modulo $2$ gives the first digit $r\in\{0,1\}^d$. In a box of three consecutive sites along each axis, if the parity of $p$ along some axis occurs twice, the box contains two sites that agree with $p$ modulo $2$ and are spaced two units apart along that axis. At most one agrees with $p$ modulo $4$, so at least one has depth exactly one. If every label in the three-site box is $0$, take the parity that occurs once along each axis to obtain $r$. Keep that residue class, relabel $n=r+2u$ as $u$, and complement each bit. Since $n-p=2(u-(p-r)/2)$, the new coloring follows the same rule with phase $(p-r)/2$. If there is an exceptional site $m$, it moves to $(m-r)/2$ and its bit is complemented as well. Starting from a box with $3\cdot2^{k-1}$ consecutive sites along each axis, use a three-site subbox to read one digit in each of the first $k-1$ rounds, then halve the full box along every axis. Three sites per axis remain for the last round. The successive representatives $r_0,\ldots,r_{k-1}$ give $p\equiv\sum_{j=0}^{k-1}2^jr_j\pmod{2^k}$.

   This side length is minimal. Let $L=2^{k-1}$, take $p=(L,\ldots,L)$ and $q=p+Le_1$, and use the coordinates $1,\ldots,3L-1$ along each axis. Outside the common class modulo $L$, the two phases give the same depths. In the box, each site in that class has coordinates $L$ or $2L$, so the only sites in the box congruent to $p$ or $q$ modulo $2L$ are their respective centers. For each phase, all other sites in the common class have depth $k-1$. Filling both centers with $(k-1)\bmod2$ gives identical patches although the two phases differ modulo $2^k$.

   Let $X$ be the closure of the integer translates of $b_a$, where convergence means eventual agreement on each finite patch. Use the convention $(T_t b)(n)=b(n-t)$, so $T_t b_a$ has phase $a+t$. For any configuration in $X$, choose translates agreeing with it on successively larger boxes. Compactness of $\mathbb Z_2^d$ provides a subsequence whose phases $a+t_j$ converge to $p$. At a site $n\ne p$, agreement of the phase modulo $2^{v_2(n-p)+1}$ fixes the depth and hence the bit prescribed by $p$. Conversely, for $p\notin\mathbb Z^d$, choose an integer vector $t_j$ with $a+t_j\equiv p\pmod{2^j}$ to obtain the corresponding coloring. At an integer phase $m$, choose an integer vector $t_j$ with $a+t_j\equiv m-2^je_1\pmod{2^{j+1}}$, so that $m$ has depth exactly $j$. Letting $j$ tend to infinity along even and odd values gives the two bits at $m$. The finite-box readout thus gives a continuous surjection $X\to\mathbb Z_2^d$. Each noninteger phase has one preimage and each integer phase $m$ has two, differing only at $m$. By the coloring formula, $T_t$ adds $t$ to the phase and carries any exceptional bit from $m$ to $m+t$. If any configuration has period $t$, then $p+t=p$. Since $\mathbb Z^d$ embeds in $\mathbb Z_2^d$, this forces $t=0$.

   For the initial coloring $b_a$, a shift $t\ne0$ of depth $h=v_2(t)$ changes a fraction $2/(2^{dh}(2^d+1))$ of sites in the limit of growing cubes. If either endpoint has depth below $h$, the two depths agree. If either has depth above $h$, the other has depth exactly $h$. Thus a bit changes precisely when one endpoint has depth $h+1,h+3,\ldots$. The classes at depth exactly $k$ have total density $2^{-dk}-2^{-d(k+1)}$. Summing over those depths and doubling for the two endpoints gives the fraction above. The omitted depths $k\ge K$ occupy at most two classes modulo $2^K$, so this count converges. The shift $(0,2,0)$ changes $1/36$ of sites in three dimensions.

   **The actual Chair44 phase, variable-depth coloring, and the continuity obstruction (literature and manual derivation).** Fix a cubic coordinate frame. Take the decorated prototype $Q$ of Tsiokos's §2 as the native hand. Let $Y$ be the space of tilings by placements $GQ+t$ where $G$ is one of the $24$ proper cubic rotations (signed coordinate permutations of determinant $+1$) and $t\in\mathbb Z^3$. One orientation-reversing ambient isometry registers a uniformly reflected tiling in this convention (Theorems 5.6 and 7.4). Index a cell midpoint $n+(1/2,1/2,1/2)$ by the lower corner $n$, and label it by its owner's frame and native cell position ($24\cdot7=168$ labels). This encoding determines every decorated tile pose. Consistency of the poses and legality of contacts are finite-neighborhood conditions, so $Y$ is compact in the topology of agreement on finite cell patches. Tsiokos's Theorems 6.4–6.6 give unique parents and legality-preserving coarsening at every level. Proposition 9.1 places the level-$k$ parent anchors of $T$ in a common coset $\alpha_k(T)+2^k\mathbb Z^3$, with $\alpha_{k+1}\equiv\alpha_k\pmod{2^k}$. Parent recognition at each fixed level uses a finite neighborhood. Thus $p(T)=(\alpha_k(T))_k$ is continuous and $p(T+t)=p(T)+t$. Its closed image contains a dense integer-translation orbit, so it is onto $\mathbb Z_2^3$. The paper's observation $q_k^T(v)=v-\alpha_k(T)$ modulo $2^k$ varies the probe origin $v$ within one tiling. It is the level-$k$ residue of $-p(T-v)$. The $8^k$ count describes probe phase classes. The paper's Corollary 8.3 establishes regular model sets for the fixed-point label classes. The derivation below extends substitution-hull membership to the entire native registered space. [Tsiokos, arXiv:2609.19214v1, §§2, 3.1, 3.4, Theorems 5.6, 6.4–6.6, and 7.4, §8.2, Proposition 9.1](https://arxiv.org/abs/2609.19214v1)

   At site $n$, test $q_j^T(n)$ for $j=1,2,\ldots$ in order. If the first nonzero residue occurs at level $j$, then $v_2(n-p(T))=j-1$ and the output is $(j-1)\bmod2$. After translating to $T-n$, each fixed level can be recognized from a finite cell patch about the origin. At a noninteger phase, every site stops after finitely many levels. At an integer phase $p(T)=m$, only site $m$ waits forever for a nonzero residue.

   Set the exceptional bit to $0$. The description of the fibers of $X$ above gives a readout $F:Y\to X$. Each coordinate's stopping events are clopen, and its exceptional event $\{T:p(T)=n\}$ is closed, so $F$ is Borel. Integer translation adds $t$ to both $n$ and $p(T)$ and carries the exceptional bit along, giving $F(T+t)=T_tF(T)$. At a noninteger phase, fixing the residues through the largest stopping level in a finite output patch fixes the whole patch. Thus $F$ is continuous at every point of $p^{-1}(\mathbb Z_2^3\setminus\mathbb Z^3)$. Any integer period of $T$ would be a period of $F(T)$, so a nonzero integer period is impossible.

   After $k$ tests the unresolved sites are exactly $\alpha_k(T)+2^k\mathbb Z^3$. A box of $2^k$ consecutive sites along each axis contains one site from each residue class. Thus in every $T$ the unresolved sites have density $8^{-k}$ in expanding cubes. For $k=1$ and $\alpha_1(T)=(0,0,0)$, the seven parity classes with an odd coordinate already read $0$, and the all-even class needs another test.

   For any integer-translation-invariant probability $\mu$, the pushforward $p_*\mu$ is uniform modulo each $2^k$ because integer translations act transitively on the classes. These classes determine the measure, so $p_*\mu$ is Haar probability. Each singleton has mass at most $8^{-k}$ at every level, and there are countably many integer phases. Thus for $\mu$-almost every $T$ the test stops at every site. At any fixed site, summing the tail probabilities gives $\sum_{k\ge0}8^{-k}=8/7$ levels observed on average.

   With only the site's residue modulo $2^k$, the resolved classes can be colored exactly. Under Haar probability, conditional on the site being unresolved, depth $k+r$ has probability $(7/8)8^{-r}$ for $r\ge0$, since seven of the eight lifts at each level break the congruence. The probabilities for odd $r$ sum to $1/9$, so guessing $k\bmod2$ in the unresolved class minimizes the overall error at $8^{-k}/9$. Here $k$ counts substitution levels. A spatial patch has its own radius and may supply information beyond the residue.

   **Reading full Chair44 labels from the phase (manual derivation and finite enumeration).** Let $S$ be the eight-child substitution of Table 1. The child poses of $(G,t)$ are $(GH,2t+Gu)$, where $(H,u)$ is a relative pose from the table. Take a substitution fixed point $T_*$ grown from a legal seed in §8.2 and let $Y_0\subseteq Y$ be its integer-translation closure. Substitution is continuous and $S(T+t)=S(T)+2t$. By uniqueness of parents, the level-$(k+1)$ anchors of $S(T)$ are twice the level-$k$ anchors of $T$. Thus $p(S(T))=2p(T)$ and in particular $p(T_*)=0$. Compactness and integer translation give $p(Y_0)=\mathbb Z_2^3$. [Tsiokos, §3.1 Table 1, Theorems 6.4–6.6, §8.2, and Proposition 9.1](https://arxiv.org/abs/2609.19214v1)

   Put $B=\{0,1\}^3$ and $U=B\setminus\{(1,1,1)\}$. Let $L$ be the 168 labels $(G,c)$ with $c\in U$. Number them from zero in the certificate's `orientation_group` order and then lexicographically by $c$. For $(Gx)_i=s_i x_{\pi_i}$, put $b_G(c)_i=s_i c_{\pi_i}+\min(0,s_i)$. This is the rotated cell's lower corner, obtained from the upper endpoint when the sign is negative. The site $z$ and label $(G,c)$ determine the anchor $t=z-b_G(c)$ and the seven carrier sites $t+b_G(U)$. To construct $f_d$, set the parent anchor to zero. For each Table 1 entry $(H,a)$, place the child at $(GH,Ga)$ and record $(GH,c'')$ at $Ga+b_{GH}(c'')$ for each $c''\in U$. Check that the eight `children` cover all 56 sites of the refined parent with no duplicates. The record at $2b_G(c)+d$ gives $f_d(G,c)$ for $d\in B$. Match the certificate's `children` and `legal_contacts` to Table 1 and Figure 7, respectively. The certificate has SHA-256 `44e9b3f6048497de02d1be72d0c80ddc94aaaf235382138c7468ffdbc5de5ff2`. [Table 1](https://arxiv.org/pdf/2609.19214v1#page=12) · [Figure 7](https://arxiv.org/pdf/2609.19214v1#page=14) · [Author's pinned certificate](https://github.com/ioannist/six-birds-tiles/blob/d90313a717994936f254990f88d2624bbcce5bcd/certificates/candidate_certificate.json)

   Write $u=p(T)$ and let $[w]_j$ be the coordinatewise least nonnegative representative of $w$ modulo $2^j$. At site $n$, write $n-u=\sum_{j\ge0}2^jd_j$. The anchor coset puts the lower corner of the containing level-$j$ carrier cell at $c_j=n-[n-u]_j$. Since $c_j-c_{j+1}=2^jd_j$, the child offset in global coordinates is $d_j$. Unique composition and registration at each level give the following relation between the level-$k$ label $\ell_k$ and the site label for every $T\in Y$.

   $$
   \ell_0(n)=f_{d_0}\circ f_{d_1}\circ\cdots\circ f_{d_{k-1}}(\ell_k).
   $$

   For the low-first prefix $w=(d_0,\ldots,d_{k-1})$, write $f_w$ for this composite. The possible labels are exactly $f_w(L)$. By primitivity every label occurs in $T_*$. If $\ell$ occurs at coarse site $q$, set $a=[n-u]_k$ and translate $T_*$ by $n-a-2^kq$. This realizes $f_w(\ell)$ at $n$ with the prescribed prefix. The candidate sets shrink as digits arrive. Let $N$ be the first depth at which the set is a singleton. For example, $n-u\equiv(0,0,2)\pmod 8$ gives the composite $f_0\circ f_{(0,0,1)}\circ f_0$, which is constant with label $78$. [Tsiokos, Theorem 8.1 and Figure 12](https://arxiv.org/abs/2609.19214v1)

   At fixed $n$, each length-$k$ prefix has Haar probability $8^{-k}$. For counting, start at $L$ and form the eight images $f_d(D)$ of every new set $D$ until the family closes. This adds each new map on the left of the composite. Reversing all length-$k$ words is a bijection, so it gives the same counts by image size as the low-first readout. Our finite enumeration groups the sets by size, splitting the six-element sets into class $A$ with seven singleton images and class $B$ with none. All eight first-step images have size 42, and each has two successors of size 24 and six of class $A$. Checking every reachable set gives the following recurrence, where $(c_k,a_k,b_k)$ counts words ending in size 24, class $A$, and class $B$ at depth $k$.

   $$
   \begin{aligned}
   (c_2,a_2,b_2)&=(16,48,0),\\
   (c_{k+1},a_{k+1},b_{k+1})&=(c_k,6c_k+a_k+6b_k,c_k+2b_k)
   \qquad (k\ge2).
   \end{aligned}
   $$

   Singletons remain singletons. Let $U_k$ count the nonconstant prefixes of length $k$. The recurrence gives $U_k=c_k+a_k+b_k=28\cdot2^k-48$ for $k\ge2$, with $U_0=1$ and $U_1=8$. Thus $\Pr(N>k)=U_k/8^k$. Summing the tails gives $\mathbb E[N]=73/21$ levels. At $k=3$ there are $512-176=336$ constant addresses, as in Figure 12. A reader that starts at the lowest digit and waits for the first constant block among disjoint triples uses $3\cdot512/336=32/7$ levels on average. Checking for the earliest forcing prefix gives the exact mean above. The earlier mean of $8/7$ levels is for the parity bit. [Tsiokos, Figure 12](https://arxiv.org/abs/2609.19214v1)

   Reading six bits at a time gives exactly two levels of the Chair44 phase, the same address width as three levels of the octant subdivision. Since $U_2=64$, every first block still permits at least two labels. Discarding the prefix at every reset leaves each isolated block ambiguous. If all low digits are retained and the label is tested at block boundaries, the first decisive block $M$ satisfies $\Pr(M>j)=U_{2j}/64^j$ for $j\ge1$. Summing gives $\mathbb E[M]=1+28/15-48/63=221/105$ blocks. The probability of remaining undecided after two blocks is $25/256$. [Six-bit observations and retained prefixes](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7370170986)

   Let $\mathcal P$ be the phases at which $N$ is finite at every site. Stopping at a site is an open union of residue classes. The tail tends to zero and the sites are countable, so $\mathcal P$ is Haar-conull and Borel. It is invariant under integer translation because translating both the site and phase preserves the relative address. For any finite patch, reading to the greatest stopping depth of its sites fixes the patch in all tilings with that phase residue. Each phase in $\mathcal P$ therefore has a single preimage in all of $Y$, and the preimage lies in $Y_0$. The inverse is continuous in the relative topology on $\mathcal P$, Borel, and translation equivariant. It sends Haar probability to an invariant probability concentrated on $Y_0$. Every translation-invariant probability on $Y$ pushes forward by $p$ to Haar and is concentrated over these singleton fibers, so it is unique.

   Since $T_*$ grows from a legal seed, every finite patch of $Y_0$ occurs in a single-label substitution block. Primitivity places it inside every sufficiently deep substitution block, so it recurs with bounded gaps in every tiling of $Y_0$. Every translation orbit in $Y_0$ is therefore dense. For a given prefix and candidate label, the tilings realizing both form a nonempty open subset of $Y_0$. Finitely many translates of that set cover $Y_0$, giving the set positive probability. Thus $73/21$ is also optimal for a reader that observes consecutive phase digits alone and must be accurate Haar-almost surely.

   In any translated integer cube of side $2^k$, the addresses $[n-u]_k$ visit every residue once. Two tilings of phase $u$ can therefore differ at at most $U_k$ full labels in the cube. If the patterns on a finite support $H$ differ at an origin, that origin lies in a translate by $-h$ of the label disagreement set for some $h\in H$. Thus at most $|H|U_k$ origins in such a cube have differing patterns. Enlarge a cube of integer side $M$ to the least power of two at least $M$. The bound $U_k\le28\cdot2^k$ gives at most $56|H|M$ origins, uniformly in the cube's position and the two tilings of the same phase. These origins have zero upper Banach density. For any tiling, keep the labels on constant prefixes and fill each remaining residue class with a single label. The resulting labeling has period $2^k$ along each axis and differs from the original on a set of density at most $U_k/8^k$, which tends to zero.

   **Equality of the substitution hull and the native registered space (this book's computer-assisted written derivation).** For every $T\in Y$, every finite patch of whole decorated chairs occurs by integer translation in a refinement of the native chair. Hence $Y=Y_0$, answering the substitution-hull membership part of Tsiokos's §10(2). The paper proves registration, the unique hierarchy and legality-preserving coarsening. For arbitrary Euclidean placements, apply the result after the single ambient registration of Theorems 5.6 and 7.4. [Tsiokos, Theorems 5.6, 6.4–6.6 and 7.4, and §10(2)](https://arxiv.org/pdf/2609.19214v1#page=46)

   **Which coarse boundaries can split a finite patch?** Let $J=\{i:u_i\in\mathbb Z\}$, with $\mathbb Z$ embedded in $\mathbb Z_2$, and put $r=|J|$. Enclose all carrier cells of the chairs in the patch in an integer cell box. If its lower corners range from $m_i$ to $M_i$ in coordinate $i$, a level-$k$ cut through the box has integer position $m_i<b\le M_i$ and $b\equiv u_i\pmod{2^k}$. These finite sets shrink as $k$ grows. The only persistent cut along an axis is $x_i=u_i$ when $i\in J$. For all large $k$ the box fits in one level-$k$ interval on each other axis. On each persistent axis use the two intervals adjoining the cut, even if the box lies entirely on one side. This covers the patch by a block of $2^r$ coarse cells. Subtract the level's lattice representative in the original coordinates, then rescale to unit cells. The resulting tiling is in $Y$ by legal coarsening, so the block uses the same 168 labels. [Tsiokos, Theorems 6.4–6.6 and Proposition 9.1](https://arxiv.org/abs/2609.19214v1)

   If the coarse block occurs in an iterate of a single label, refine that occurrence $k$ more times. A matching unit-cell lower corner and full label recover the chair's frame and anchor, so this copies each chair's whole pose and rigid decoration. A finite cell pattern can be enlarged to include its whole owners before applying the same argument. A single-label iterate lies inside the iterate of its owner chair. Primitivity puts every label in an iterate of the native chair and in $T_*$. An identity-frame chair in $T_*$ gives native chair iterates of every depth because $T_*=S^j(T_*)$. Conversely, the legal seed of $T_*$ ensures that all of its finite patches occur in substitution iterates. Thus the whole-chair patch language of the substitution characterizes the orbit closure $Y_0$. For $r=0$ the coarse block is a single label, which proves membership immediately. [Tsiokos, Theorems 3.1 and 8.1, and §8.2](https://arxiv.org/abs/2609.19214v1)

   **One or two persistent axes.** For $r=1,2$ put $P_J=\{v\in B:v_i=0\text{ for all }i\notin J\}$. Translate the coarse block onto $P_J$ and order its sites lexicographically. To construct $X_J$, enumerate ordered label pairs on each positive-axis edge from the lower to the upper site. Accept two labels inferring the same whole-chair pose. For distinct poses require their seven-cell supports to be disjoint. If any two cells of the supports have sites differing by a signed unit vector, require $(G^{-1}H,G^{-1}(t'-t))\in A_{44}$ for the two poses $(G,t)$ and $(H,t')$ in that order. This tests face contacts throughout the supports, including beyond the block. Distinct owners of adjacent sites necessarily share a face. For a thin square, join the ordered-pair tables on its four edges, then apply the same whole-pose rule to both diagonals in lexicographic site order to check overlap and any face contact. Lemmas 5.3–5.5 ensure that every coarse word from an actual tiling is in $X_J$. [Tsiokos, Lemmas 5.3–5.5](https://arxiv.org/abs/2609.19214v1) · [Figure 7](https://arxiv.org/pdf/2609.19214v1#page=14)

   Obtain the substitution language $L_J$ independently from Table 1. Start with the 168 eight-cell images of single labels. Refine each known eight-cell block $w$ to a block of side four by assigning $f_{x\bmod2}(w_{\lfloor x/2\rfloor})$ at $x$. Adjoin all 27 eight-cell windows with lower corners in $\{0,1,2\}^3$ and repeat until stable. The cumulative sizes are $168,600,1278,1398,1410,1410$. Every adjoined block occurs in a single-label iterate. Conversely, any eight-cell window at greater depth projects to at most two parent cells along each axis. That parent box extends to an eight-cell window inside the preceding single-label block, so the recurrence exhausts the language. Restrict each eight-cell block to all translates of $P_J$ it contains to obtain $L_J$. Any ordered pair or thin square in a single-label iterate extends to such an eight-cell window along the missing axes. [Tsiokos, Table 1](https://arxiv.org/pdf/2609.19214v1#page=12) · [Author's central-block checker for §8.2](https://github.com/ioannist/six-birds-tiles/blob/d90313a717994936f254990f88d2624bbcce5bcd/paper/scripts/seed_language_closure.py)

   In a forward refinement across a persistent plane, take child offset $1$ from the lower parent cell and $0$ from the upper one. Along each other axis the child offset $e_i\in\{0,1\}$ is common to the block. For $v\in P_J$ use $d_i(v)=1-v_i$ for $i\in J$ and $d_i(v)=e_i$ on the other axes, and form $F_e(w)_v=f_{d(v)}(w_v)$. Applying this rule to each word in $X_J$ and comparing with $L_J$ gives the following counts for every axis choice and every $e$.

   | $r$ | Four-edge join | $\lvert X_J\rvert$ | $\lvert L_J\rvert$ | $\lvert F_e(X_J)\rvert$ for each $e$ | $\lvert F_e(X_J)\setminus L_J\rvert$ for each $e$ |
   | --- | --- | --- | --- | --- | --- |
   | $1$ (any axis) | — | $612$ | $444$ | $75$ | $0$ |
   | $2$ (any two axes) | $4102$ | $4098$ | $860$ | $186$ | $0$ |

   Let $W_k$ be the level-$k$ word covering the original patch. At two successive sufficiently large levels the persistent planes coincide and the intervals on the other axes are nested. Thus $W_k=F_e(W_{k+1})$. Legal coarsening gives $W_{k+1}\in X_J$, and the computed inclusion gives $W_k\in L_J$. Refining an occurrence of $W_k$ in the substitution language reproduces the whole-chair patch.

   **Three persistent axes and the fibers at integer phases.** When $r=3$, translate the phase to zero by an integer translation. At every level the anchor coset has residue zero, so coarsening by division by two preserves zero phase and refinement is centered at the origin. In the central eight-cell block $C=\{-1,0\}^3$, the coarse site of each $x$ is $x$ and its child offset is $x\bmod2$. The block map is therefore $\Phi(w)_x=f_{x\bmod2}(w_x)$. Checking the 168 labels in each of the eight tables gives $f_d^2=f_d^3$, and hence $\Phi^2=\Phi^3$. Each central block is the $\Phi^2$ image of the block two levels coarser. It is thus fixed by $\Phi$ and coincides with the fixed block at the adjacent level. Its $k$-fold iterate gives all labels in $[-2^k,2^k)^3$ and determines the whole tiling.

   A fixed central label forces its owner's entire pose to recur as a child at that site. The only Table 1 offsets with $H=I$ are $0$ and $\mathbf 1=(1,1,1)$, and $2t+Gu=t$ gives $t=-Gu$. An outer chair anchored at zero covers one cell of $C$, while a central chair anchored at $-G\mathbf 1$ covers seven. Two central chairs would overlap. If a central chair is present, an outer chair fills the missing cell and shares a unit panel with it. Normalize the central chair. The outer chair has relative offset $\mathbf 1$, and Figure 7 entry 10 forces its frame to agree, giving at most 24 seeds. If all chairs are outer, those in adjacent octants share a unit panel. Use one chair's inverse frame to rotate it to the positive octant. Its neighbor then lies in the octant with just the corresponding coordinate negative. The zero-offset entries 16, 18 and 21 of Figure 7 give exactly one relative frame for each of those three adjacencies. The octant adjacency graph is connected, so the three even coordinate permutations in the positive octant give at most three seeds. [Tsiokos, Table 1](https://arxiv.org/pdf/2609.19214v1#page=12) · [Figure 7](https://arxiv.org/pdf/2609.19214v1#page=14)

   Exactly 27 of the 1410 language blocks satisfy $\Phi(w)=w$ when placed on $C$. The same set is obtained by filling the cells of $C$ in lexicographic order, restricting each label to the fixed points of its $f_{x\bmod2}$ and testing its whole pose against all earlier entries. This gives 24 seeds with two owners and 3 with eight. Section 8.2 realizes the language seeds as nested tilings, in two proper cubic rotation orbits of sizes 24 and 3. They attain the $24+3$ upper bound and comprise the entire zero-phase fiber in $Y$. At any integer phase $m$ the fiber consists of their translates by $m$, fixed by $T\mapsto S(T-m)+m$. If $T\in Y$ satisfies $S^k(T)=T$ for $k\ge1$, then $(2^k-1)p(T)=0$. The odd multiplier is a unit in $\mathbb Z_2$, so $p(T)=0$ and $S(T)=T$. [Tsiokos, §8.2](https://arxiv.org/pdf/2609.19214v1#page=42)

   The four phase strata exhaust $Y$, and the fixed-point orbit closure already lies in $Y$, so $Y=Y_0$. At the orbit-closure level the entire native registered space is the hull of this limit-periodic substitution. Tsiokos's Corollary 8.3 gives regular model sets and pure point diffraction for the label classes of the substitution fixed point. Diffraction in arbitrary fibers requires a separate argument. [Tsiokos, Corollary 8.3](https://arxiv.org/pdf/2609.19214v1#page=43)

   Fix any zero-phase fixed point in $Y$ and let $w$ be its legal central seed. Since $p(Y_0)=\mathbb Z_2^3$, choose $V\in Y_0$ with $p(V)\in\mathbb Z_2^3\setminus\mathbb Z^3$. This is a noninteger phase, meaning that at least one coordinate lies outside the embedded $\mathbb Z$. By patch recurrence in $Y$, some integer translate $U=V+t$ has central block $w$. This translate belongs to $Y$, and $p(U)=p(V)+t$ still lies outside $\mathbb Z^3$. Then $S^j(U)$ agrees with the fixed point on growing cubes, while the parity bit at the origin alternates since $v_2(p(S^j(U)))=j+v_2(p(U))$. Translating the argument to any integer phase shows discontinuity of the parity readout at every member of those fibers in $Y$, for either choice of the exceptional bit.

   The whole-tiling inverse can be continuous on $\mathcal P$ and still have several limiting tilings at an exceptional phase. If a site's prefixes keep several candidates, every label in the intersection of the nested candidate sets is realized in the fiber in $Y$. Take tilings realizing that label at successively longer prefixes and pass to a convergent subsequence. The orbit of any inverse value over $\mathcal P$ is dense in $Y$ and stays over $\mathcal P$. Each of these tilings in $Y$ is therefore a limit of inverse values along $\mathcal P$, precluding a continuous extension across that phase.

   For example, at $u=(1/3,1/3,1/3)$ the origin address $-u$ alternates between $(1,1,1)$ and $(0,0,0)$ from the lowest digit, since $-1/3=\sum_{j\ge0}4^j$. Let $C(x,y,z)=(y,z,x)$. In Table 1 the children at offsets $(0,0,0)$ and $(1,1,1)$ inherit the parent frame, and $I,C,C^2$ all fix both offsets. The three labels $(G,(0,0,0))$ for $G=I,C,C^2$ are therefore fixed by both digit maps and survive in every candidate set for $-u$. By the compactness argument, at least three tilings in $Y$ have phase $u$ and distinct origin labels. [Tsiokos, §3.1 Table 1](https://arxiv.org/abs/2609.19214v1)

   The geometric part of §10(2) remains open. When the successive supertiles containing a fixed chair fail to exhaust space, what shapes can their union have, and how can these regions meet in a legal tiling? Section 6 gives one example with an ancestor union equal to a closed octant and another filling the closure of its complement. Constructing a Chair44 phase and a legal full-space unfolding from a Taiji–Klein cell remains a separate open question. [Tsiokos, §6](https://arxiv.org/pdf/2609.19214v1#page=28) · [§10(2)](https://arxiv.org/pdf/2609.19214v1#page=46)

   **Spectre on a fixed observation lattice (literature and manual derivation).** The fixed-lattice comparison starts by asking whether such a dyadic phase exists. Fix the global orientation and handedness of a Spectre tiling and let $\Omega$ be its translation hull, with the canonical full-support $\mathbb R^2$-invariant probability $\mu$. Translation has pure-point spectrum on $L^2(\Omega,\mu)$. Its Fourier module $\mathcal F$ comes from the dual of the rank-four cut-and-project lattice in $\mathbb R^2\times\mathbb R^2$, so at most four frequencies generate it. In the physical coordinates of this hull, a frequency $\beta\in\mathcal F$ gives the multiplier $e^{2\pi i\beta\cdot x}$ for translation by $x$. [Baake, Gähler, Mazáč and Sadun, arXiv:2411.15503v3, §5, Theorem 9 and Remark 10, §6, Corollary 11](https://arxiv.org/abs/2411.15503v3)

   For any fixed full-rank lattice embedding $A:\mathbb Z^2\to\mathbb R^2$, restrict to translations by $An$. The original eigenbasis still spans $L^2(\Omega,\mu)$, and its characters take the values $(e^{2\pi i\beta\cdot Ae_1},e^{2\pi i\beta\cdot Ae_2})$ on the two generators. Distinct frequencies may give the same character, and the sampled action can be nonergodic. Expand any nonzero joint eigenfunction in the original basis and compare coefficients under each generator. Every nonzero coefficient must have the character of the function. Thus the realized characters are exactly the restriction image $\Gamma_A$ of $\mathcal F$. This is a finitely generated abelian group, so its torsion subgroup is finite.

   Suppose a measurable phase $p:\Omega\to\mathbb Z_2^2$ satisfied $p(T+An)=p(T)+n$ almost everywhere. Let $r_k(T)$ be the first coordinate of $p(T)\bmod 2^k$. The function $e^{2\pi i r_k(T)/2^k}$ has modulus one and multipliers $e^{2\pi i/2^k}$ and $1$ under $Ae_1$ and $Ae_2$, so its character has exact order $2^k$. At $k=2$, for example, one step along the first axis multiplies the function by $i$. For fixed $A$, $2^k$ must divide the exponent of the torsion subgroup of $\Gamma_A$. The exponent is fixed, so a phase in $\mathbb Z_2^2$ is impossible.

   An equivariant coloring into the two-dimensional parity hull $X$ above would yield such a phase by composition with the continuous recovery map $X\to\mathbb Z_2^2$. Thus even an almost-everywhere measurable coloring on the prescribed lattice is impossible, which also rules out global Borel and continuous colorings of this kind. Readouts on a tile-puncture transversal, readouts using a varying observation lattice or a cocycle, and other aperiodic outputs require their own analysis. Here the map runs from a tiling to a dyadic phase. The readout in §30.9.2 runs from the standard dyadic solenoid to a tiling.

The third card shows the plain chair assembly. The full lab checks its cover cell by cell.

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="chair44-seven-eighths-octant-superchair" height="540"}
**Assembling seven-octant chairs.** At $\lambda=0$ all eight carriers are offset from their seats. In the same-hand mode all eight seat at $\lambda=1$, forming a superchair with $96$ exposed unit-square panels. At the endpoint of the full lab's mirror mode, one outer chair has its flags reversed and is shifted out. The six other outer chairs and the central chair seat. Moving the outer chair breaks nine face contacts, exposing two panels per contact and bringing the total to $114$. The flags and displacement are drawing choices. Tsiokos enumerates the relief contacts.
:::

::: {.example #ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit title="Quantitative Audit: Five-Step Spectre–Mystic Convergents, Exact Pell Invariant, and Cross-Dimensional Chair44 Ledger"}
Integer matrix arithmetic checks the aggregated `Spectre` substitution counts. Unit cubes and their higher-dimensional counterparts check the undecorated chair carriers (`manual derivation` / `NUM`).

1. **Exact Pell invariant $(S_n - 3M_n)^2 - 15M_n^2 \equiv 1$ of the `(Spectre, Mystic)` substitution**: Starting from $(S_0, M_0) = (1, 0)$ under $S_{n+1} = 7S_n + 6M_n,\; M_{n+1} = S_n + M_n$, setting $X_n := S_n - 3M_n$ yields an exact Pell automorphism of determinant $4^2 - 15\cdot 1^2 = +1$ (matching [`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul) and [`cf_convergent_determinant`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_determinant)):

   $$
   \begin{aligned}
   & \binom{X_{n+1}}{M_{n+1}}
   =\begin{pmatrix}4&15\\1&4\end{pmatrix}\binom{X_n}{M_n},\\
   & X_{n+1}^2-15M_{n+1}^2=X_n^2-15M_n^2=1,\\
   & T_n=S_n+2M_n,\\
   & \lim_{n\to\infty}\frac{S_n}{M_n}=3+\sqrt{15}.
   \end{aligned}
   $$

   Set $q_n=S_n/M_n$ for $n\ge1$ and let $\alpha=3+\sqrt{15}$. The recurrence gives $q_{n+1}=7-1/(q_n+1)$. Starting from $q_1=7>\alpha$, every $q_n>\alpha$ gives $\alpha<q_{n+1}<q_n$, so the ratios decrease to $\alpha$ from above. The relative orientation signs in the table alternate.

2. **Substitution counts, orientation relative to the root frame, and the Pell invariant at the first five levels ($n=0,\ldots,4$).**

| Level $n$ | $(S_n:M_n)$ | $T_n$ | $S_n/M_n$ | Relative sign | Pell invariant |
| --- | --- | --- | --- | --- | --- |
| $n = 0$ | $(1 : 0)$ | $\mathbf{1}$ | Undefined ($M_0=0$) | $+$ | $\mathbf{1}$ |
| $n = 1$ | $(7 : 1)$ | $\mathbf{9}$ | $7.000000$ | $-$ | $\mathbf{1}$ |
| $n = 2$ | $(55 : 8)$ | $\mathbf{71}$ | $6.875000$ | $+$ | $\mathbf{1}$ |
| $n = 3$ | $(433 : 63)$ | $\mathbf{559}$ | $6.873016$ | $-$ | $\mathbf{1}$ |
| $n = 4$ | $(3409 : 496)$ | $\mathbf{4{,}401}$ | $6.872984$ | $+$ | $\mathbf{1}$ |

3. **Volumes, boundary panels, and substitutions of the chair $[0,2]^N\setminus(1,2]^N$ for $N=1,2,3,4$.**

| Spatial dimension $N$ | Chair volume $2^N - 1$ | Unit $(N-1)$-panels | Geometric substitution and contact constraints |
| --- | --- | --- | --- |
| $N = 1$ (line) | $2^1 - 1 = \mathbf{1}$ | $2$ endpoints | A tiling of the line by unit intervals has period $1$ |
| $N=2$ | $2^2-1=3$ (L-tromino) | $8$ unit edges | Four copies of the plain L-chair give an exact $3+1=4$ substitution. The `Spectre` uses `Mystic` under separate matching rules |
| $N=3$ | $2^3-1=\mathbf7$ ($\frac78$ of the cube) | $24-3+3=\mathbf{24}$ unit-square panels | The plain carrier has an exact $7+1=8$ substitution. The frame lock of the relief-marked `Chair44` is a literature result |
| $N = 4$ (hyperchair) | $2^4 - 1 = \mathbf{15}$ ($+1 = 16$) | $8\times 8 - 4 + 4 = \mathbf{64}$ cubic cells | Undecorated $15 + 1 = 16$ holds; tested symmetric lock families fail coarsening, general 4D open (`Literature` / `OPEN`) |
:::

The same counts describe a one-dimensional readout experiment. Start from $S$ and substitute $S\mapsto S^7M$ and $M\mapsto S^6M$. Both images contain both letters, so the letter frequencies of the infinite fixed word are given by the positive leading eigenvector of the count matrix. The ratio above gives $M$ frequency $1/(4+\sqrt{15})$. Its irrationality rules out eventual periodicity. Whether this is visible in a record of individual letters depends on their encoding. Assign the rays $(3,4,12)$ and $(3,-4,12)$ to $S,M$. Both have normalized squares $(9,16,144)/169$. Taking $s=\sqrt{P_z/P_x}$ in the [throat fidelity](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#sec-ch30-8-3) produces the constant record $25/34$, also produced by the periodic all-$S$ word. With rays $(1,2,1)$ and $(1,4,1)$ and scale $s=\sqrt{P_y/P_x}$, the readings are $9/10$ for $S$ and $25/34$ for $M$. When the absolute error at every position is below half their difference, $7/85$, a threshold at the midpoint $139/170$ recovers this one-dimensional word letter by letter. [Exact verification for the two letter readouts](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356430763)

Along the regular throat $v=0$, $F_u$ is azimuthal. The radial and axial components of $F_v$ have a common scale factor multiplying $\cos(u/2)-2\sin(u/2)$ and $\sin(u/2)+2\cos(u/2)$, whose squares sum to $5$. The seam identity $F(u+2\pi,v)=F(u,-v)$ preserves $F_u$ and reverses $F_v$ after one lap. The continuous unit normal $n$ therefore reverses after one lap and returns after two. The comparison with physical spin $1/2$ is a MODEL analogy.

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="klein-solenoid-frustration-aperiodic-projection" height="540"}
**Klein-bottle throat normal and finite spiral shells.** The card shows $1$, $72$ and $568$ marks at $0^\circ$, $360^\circ$ and $720^\circ$. The onstage readout and the full lab's plot give the normal dot products $+1,-1,+1$ there. The four shells contain $1,8,63,496$ marks, positioned by an independent drawing rule. The full lab switches between Vogel shells, with odd shells winding in the opposite direction and a height step of $0.045$, and a grid at one height.
:::

Four congruent copies of the undecorated L-chair make a doubled chair even though $\mathrm{SO}(2)$ is Abelian. The `Spectre` matching rules and composition determine the role of `Mystic`. The relief contact constraints of `Chair44` determine which $\mathrm{SO}(3)$ frame assignment is legal. The group comparison is a MODEL analogy. The undecorated four-dimensional chair $C_4=[0,2]^4\setminus(1,2]^4$ has an exact $15+1=16$ substitution covering $240$ unit hypercubes. Kamenetsky's coarsening obstruction concerns the symmetric lock-marking families examined there. General four-dimensional lock marking remains OPEN. The splitting $\mathfrak{so}(4)\cong\mathfrak{su}(2)_L\oplus\mathfrak{su}(2)_R$ supplies a further structural comparison.

The fifth card shows a curved Spectre, a seven-cube chair, and a four-dimensional hyperchair shown in two slices.

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="dimension-three-homochiral-lock-vs-4d-obstruction" height="540"}
**Substitutions across dimensions.** Switch among $d\in\{2,3,4\}$ to highlight the corresponding single tile. The plot in the full lab compares $8$ Spectre metatiles, $8$ three-dimensional child chairs and $16$ four-dimensional child chairs, alongside the $14$, $24$ and $64$ boundary cells of the respective single tiles. Its evidence panel separately checks the plain chairs cell by cell. The $4$, $8$ and $16$ children cover the $12$, $56$ and $240$ unit cells of the doubled chairs, respectively.
:::

---

## 30.9.4 Tiling Results, Model Boundaries, and Prime Arcs {#sec-ch30-9-4}

The table puts the two monotile results alongside the proposed Taiji–Klein unfolding.

| **2D Strictly Chiral `Spectre`** | **3D Strongly Aperiodic `Chair44` (2026)** | **Proposed Taiji–Klein Solenoid Cell $\mathcal{K}_{\mathrm{sol}}$** |
| --- | --- | --- |
| **Geometry**. The Euclidean plane $\mathbb E^2$, with a separate cyclotomic lattice lift in $\mathbb C^2$ | **Geometry**. A polycube carrier in Euclidean space $\mathbb E^3$ | **Proposed ambient spaces**. Lens space $L(4,1)$ or a separately specified solenoidal lift for the solenoid cell (MODEL) |
| **Parent tile**. `Tile(1, 1)` with $14$ equal edges and $\kappa=\frac12$ | **Carrier**. The seven-octant chair $C_3$, with $24$ unit-square panels | **Topology**. Two Möbius strips form a closed Klein bottle with $\chi=0$ that embeds smoothly in $L(4,1)$ |
| **Periodic comparison**. The flat parent admits mixed-hand periodic tilings when reflections are allowed. The lab's stripes have glide quotient $\mathcal K^2$ | **Periodic comparison**. The plain chair admits periodic tilings. `SCD` admits screw symmetry with proper placements alone and a periodic tiling when reflections are allowed | **Closure and embedding**. Closure, embedding, and unfolding readout of $\mathcal K_{\mathrm{sol}}$ (OPEN) |
| **Matching**. S/Z arcs show a local mismatch. The actual matching rules enter the `Spectre` theorem | **Matching**. Of $2{,}388$ face-neighbor candidates, $44$ match the reliefs and the union of face contacts across all native registered tilings comprises $30$ of those types (§30.9.3) | **Topological comparison**. Klein-bottle $w_1\ne0$ and the circle double cover without a section |
| **Hierarchy**. $7S+1M$, with $M$ a two-tile compound and $\mathbf M=\begin{pmatrix}7&6\\1&1\end{pmatrix}$ | **Hierarchy**. The central child fills seven inward notches. With the central pose and outer carriers fixed, one of $2{,}187$ proper frame assignments passes the contact check (§30.9.3) | **Model comparison**. Waist inversion $[1:k]\leftrightarrow[k:1]$ and the independent solenoid cocycle $k_{\alpha\gamma}=k_{\alpha\beta}+k_{\beta\gamma}$ |
| **Orientation**. $\boldsymbol{\Sigma}_{\mathrm{Klein}}$ reverses the orientation sign relative to the root frame at each step, with the sign recurring after two steps | **Orientation**. With reflections allowed, each `Chair44` tiling is uniformly native or uniformly reflected | **Throat normal**. One lap of the regular throat reverses it and two restore it. Comparing $360^\circ$ and $720^\circ$ to spin is a MODEL analogy |
| **Spatial aperiodicity**. No nonzero translation period in the Euclidean plane (Smith et al., literature result) | **Spatial aperiodicity**. Every legal three-dimensional `Chair44` tiling excludes infinite-order Euclidean symmetries (Tsiokos, literature result) | **Spatial aperiodicity**. The hierarchy hypothesis rules out nonzero translation periods. Continuous equivariant readouts from the standard dyadic solenoid have full-rank periods. Other constructions remain OPEN |
| **Structural time**. $\Delta\tau>0$ is a MODEL reading with derivation OPEN | **Structural time**. $\Delta\tau>0$ is a MODEL reading with derivation OPEN | **Structural time**. $\Delta\tau>0$ is a MODEL hypothesis with dynamics OPEN |

We close by sealing every formal declaration, monotile and solenoid citation, and open problem boundary inside our four-tier epistemic audit box:

::: {.remark #rem-ch30-spectre-chair44-baake-sadun-literature title="Literature Lineage and Four-Tier Epistemic Audit for Spectre, Chair44 (2026), Baake–Gähler–Sadun Solenoidal Hulls, and Cut-and-Project Quasicrystals (Literature / OPEN)"}
Every claim in this section is partitioned strictly across four epistemic tiers:

1. **Lean declarations.** The eight OmegaMath declarations have empty axiom lists in the lockfile. The twelve further declarations give the results cited in §30.9.2. [@thm-ch30-spectre-klein-omega-axiom-free-anchors] · [@thm-ch30-spectre-klein-cut-project-double-cover-anchors]

2. **Two-dimensional `Hat`/`Spectre` monotiles and $\mathbb{C}^2$ solenoidal hull literature (`Literature`, not formalized beyond the declarations above)**: The `Tile(a, b)` continuum, `Hat = Tile(1, √3)` (mixed-hand tilings), weak chiral aperiodicity of flat `Tile(1, 1)` under proper placements, its mixed-hand periodic tiling with reflections allowed, and strictly chiral curved-edge `Spectre` monotile (with `Mystic` matrix $\mathbf{M} = \begin{pmatrix}7&6\\1&1\end{pmatrix}$) were established by D. Smith, J. S. Myers, C. S. Kaplan & C. Goodman-Strauss (*Combinatorial Theory* **4**(1), #6, 2024 [arXiv:2303.10798, 2023]; *Combinatorial Theory* **4**(2), #13, 2024 [arXiv:2305.17743v2, 2023]). The Klein-bottle glide stripes are the lab's periodic example. The $\mathbb{C}^2$ lifted control points, `CASPr` cut-and-project reprojections, inverse-limit solenoidal hulls, pure-point diffraction, and integer Čech cohomology of `Hat` and `Spectre` were proved by M. Baake, F. Gähler & L. Sadun (arXiv:2305.05639, 2023; *Israel J. Math.* **270**, 449–485, 2025) and M. Baake, F. Gähler, J. Mazáč & L. Sadun (arXiv:2411.15503, 2024; cf. M. Baake, F. Gähler, J. Mazáč & A. Mitchell, arXiv:2502.03268, 2025);

3. **Three-dimensional chair tilings, screw-periodic precursors, and the 2026 `Chair44` monotile (`Literature`)**: Classical aperiodic and self-similar chair tilings stem from R. M. Robinson (*Invent. Math.* **12**, 177–209, 1971), R. Ammann, B. Grünbaum & G. C. Shephard (*Discrete Comput. Geom.* **8**, 1–25, 1992), and J.-Y. Lee, R. V. Moody & B. Solomyak (*Ann. Henri Poincaré* **3**, 1003–1018, 2002; *Discrete Comput. Geom.* **29**, 525–560, 2003); the 3D convex biprism, admitting screw symmetry with proper placements alone and a periodic tiling when reflections are allowed, is due to P. Schmitt (1988) and J. H. Conway & L. Danzer (1993; L. Danzer, 1995); non-embeddability of closed non-orientable hypersurfaces in $\mathbb{R}^n$ is due to H. Samelson (*Proc. Amer. Math. Soc.* **22**, 300–301, 1969); and the 3D strongly aperiodic strictly chiral monotile `Chair44` was constructed and proved by I. Tsiokos (arXiv:2609.19214v1, September 2026). See §30.9.3 for the relief contact atlas, the substitution hull contact count, and the enumeration with the central pose fixed. The monotile was independently verified and analyzed by F. Flicker (arXiv:2609.23783, September 2026) and C. Goodman-Strauss (arXiv:2609.24779, September 2026), with D. Kamenetsky (arXiv:2610.00916, October 2026) proving coarsening failure across tested symmetric lock-marked $N = 4$ frame families while unrestricted 4D lock-marked monotiles remain open;

4. **Manual derivations and numerical checks (`manual derivation` / `NUM`)**: Equilateral `Tile(1, 1)` reduction at $\kappa = \frac{1}{2}$, the $\mathbb{E}^2 / \langle T_1, T_2\rangle \cong \mathcal{K}^2$ deck relation, signed S/Z height symmetry and maximum chord-normal separation $\sigma/2$, the $2\times 2$ proof of the Pell invariant $(S_n - 3M_n)^2 - 15M_n^2 \equiv 1$, the asymptotic ratio $\frac{6}{\mu_+ - 7} = 3 + \sqrt{15}$, and five-step convergents in [@ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit], plus the $2^N - 1$ volume and panel counts of $C_N$, follow by elementary geometry and exact arithmetic. Section 30.9.3 derives the Chair44 full-label readout from modular coincidence and Haar probability. This book's finite whole-chair contact checks and written argument across the four phase strata establish $Y=Y_0$, answering the substitution-hull membership part of Tsiokos's §10(2). His limit-periodicity and pure point diffraction corollary concerns the label classes of the substitution fixed point.

5. **Unified model and open frontiers (`MODEL` / `OPEN`)**: The cross-dimensional unfolding triad $\mathfrak{A}_\Omega$ ([@def-ch30-spectre-chair44-klein-solenoid-duality]) and the 4D semisimple-splitting structural parallel belong to **`MODEL`**; fractal-horizon entanglement scaling on Pisot/Rauzy windows ([@prob-ch39-p2e-fractal-horizon]), continuum 4D spin-$2$ Einstein gravitational emergence ([@prob-ch34-gravity-dynamics-and-coupling]), black-hole horizon unitarity ([@prob-appendix-d-time-horizon]), and wormhole–entanglement duality $\mathrm{ER}=\mathrm{EPR}$ ([@conj-er-equals-epr]) remain strictly **`OPEN`**.
:::

The strip construction realizes the substitution counts and relative orientation signs while retaining a rank-one translation group. A Euclidean readout of the proposed Klein cell still needs its own mechanism to exclude periods in every direction.

A time projection admits a direct count. Give the six prime clocks $p=2,3,5,7,11,13$ uniform initial phases on their torus. At each exposure clock $p$ advances by $\lambda\log p$ turns and reports its semicircle as a bit. The [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) places the nontrivial zeros on the critical line. Sample the initial zero uniformly with multiplicity from a fixed macroscopic interval $[\epsilon T,T]$, $0<\epsilon<1$. With index gap $k$ and $k/\log(T/2\pi)\to\lambda$, the distribution for any fixed number of exposures converges to this clock model. At $\lambda=1$, each clock admits $2m$ distinct words of positive measure over $m$ exposures, one per open arc cut out by the $m$ distinct diameters. The full address gives $(2m)^6$ words, growing polynomially with length. Retaining just the bitwise XOR from clocks $7,11,13$ gives all 16 words of length four, but only 30 of length five. The missing words are $01010$ and $10101$. These counts follow from the cyclic order of the clock cuts. [Sampling by zero index](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7368575731) · [Finite word count](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7368859297)

Why do six uniform initial phases emerge from a single sequence of zeros? Each nonzero integer mode $h$ has nonzero frequency $\sum_p h_p\log p$ by unique factorization. Landau's fixed-frequency zero sum is $O_h(T)$, including any prime-power term. The macroscopic interval contains $\asymp T\log T$ zeros, so Weyl's criterion gives six-dimensional Haar measure in the limit. Put $L=\log(T/(2\pi))$. The Riemann–von Mangoldt count and the RH bound $S(t)=O(\log t/\log\log t)$ give $\gamma_{j+rk}-\gamma_j=2\pi rk/L+o(1)$ uniformly in the starting index in the interval for each fixed $r$. The limiting semicircle boundaries have Haar measure zero. Each word probability converges, giving total variation convergence on the finite alphabet. At $\lambda=1$, the cuts $1/4-j\log p$ and $3/4-j\log p$ modulo one are distinct because $\log p$ is irrational. The intersection of prescribed open semicircles, when nonempty, is a connected arc. Thus distinct arcs give distinct sign words. Sort the cuts for each prime, evaluate the signs at each arc midpoint and take the bitwise XOR of the three prime words to obtain the stated counts.

Two timing protocols quantify the gap. Start with ideal heights spaced by $2\pi$ and perturb each exposure height separately, with all three clocks sharing the perturbation at that exposure. The infimum of the maximum absolute height change that admits an alternating word is $\pi(1-5/(2\log13))=0.07955105\ldots$. Alternatively keep the five heights exactly equidistant and increase the common step $\lambda$ from one. Each specified alternating word has zero probability through $\lambda_*={21}/({8\log13})=1.02341202\ldots$ and positive probability on $\lambda_*<\lambda<2/\log7$. Just above the threshold, eight triples of clock words contribute. For each triple the allowed arc for prime 13 grows linearly from zero while the arcs for 7 and 11 have positive lengths. Each alternating word therefore has probability $0.03218969\ldots(\lambda-\lambda_*)+O((\lambda-\lambda_*)^2)$. [Sharp tolerance for individual exposures](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7368859297) · [First opening for equidistant exposures](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7368890680)

For the individual perturbations, let $G$ be the largest circular gap between the five centers $w_j/2-j\log p$ of a proposed single-clock word $w$. The shortest covering arc has length $1-G$, so the maximum absolute height change is at least $(2\pi/\log p)\max(0,1/4-G/2)$. Over all three-clock decompositions of XOR mask $10$ in decimal, the minimum of the largest of the three bounds is the stated infimum $E$. With the first exposure in the least significant bit, the masks $(1,9,2)$ reach two boundaries at height changes $(0,0,0,E,-E)$. Increasing both of the last two absolute changes slightly makes every constraint strict. Flipping one clock gives the complementary alternating word.

For equidistant exposures the arc order changes only when $\lambda\log p=h/(2d)$ for an integer $h$ and $1\le d\le4$. No decomposition of mask $10$ has positive length from $1$ through $\lambda_*$. Between that boundary and $2/\log7$, the eight mask triples are $(3,13,4),(3,18,27),(7,9,4),(7,22,27),(28,13,27),(28,18,4),(24,9,27),(24,22,4)$. Each contributes the same three arc lengths $2-\lambda\log7$, $5/2-\lambda\log11$, and $4\lambda\log13-21/2$. The exact right derivative for one alternating word is therefore $32\log13\,(2-\lambda_*\log7)(5/2-\lambda_*\log11)$.

[Chapter 31](ch31-arc-calculus-and-riemann-hypothesis.md) uses prime minimal circular-arc bodies $\Delta\mathcal T_p$ to explore a geometric relation between the equatorial waist and zeros. The MODEL / OPEN spectral-lock question asks for a construction that reads the zeros of $\xi$ from these prime cells and accounts for the unit modulus of the Cayley ratio. The functional equation pairs $\rho$ with $1-\rho$. For example, $(s-\tfrac14)(s-\tfrac34)$ is also symmetric under $s\mapsto1-s$ and has two off-line zeros. The book's frozen critical-line theorem independently locates the nontrivial Riemann zeros ([@conj-riemann-hypothesis]). The Cayley equivalence assumes $\rho\ne0$. [@thm-cayley-critical-line-criterion]

$$
\begin{aligned}
& \xi(s)=\xi(1-s),\\
& \left|\frac{\rho-1}{\rho}\right|=1
\ \Longleftrightarrow\ \operatorname{Re}(\rho)=\frac12
.
\end{aligned}
$$

The laboratory below gathers the seams, substitutions, superchair assembly, and spiral-shell drawing; [§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md) next closes the octant Berry path integral, hierarchical attention antigravity, and root self-referential $\theta^*$ temporal gravity before [Chapter 31](ch31-arc-calculus-and-riemann-hypothesis.md) continues with [prime-arc path integrals](ch34-s28-riemann-path-integral-and-prime-arcs.md) and [the equatorial waist and Riemann spectrum](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md).

::: {.viz src="spectre-chair44-taiji-klein-sandbox" height="620"}
**Laboratory for the Spectre, Chair44, and the Taiji–Klein unfolding model (`spectre-chair44-taiji-klein-sandbox`).** The five cards let you adjust the arc height scale $\sigma\in[0,1]$, `Mystic` substitution level $L\in\{0,1,2,3\}$, `Chair44` carrier assembly $\lambda\in[0,1]$, Klein-bottle throat phase $\theta\in[0^\circ,720^\circ]$, and dimension $d\in\{2,3,4\}$. The assembly card can show the homochiral or mirror-defect drawing. The throat card can switch between finite spiral shells and a grid at one height.
:::
