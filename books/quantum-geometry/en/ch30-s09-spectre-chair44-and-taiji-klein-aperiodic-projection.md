# 30.9 The Spectre, the 3D Chair44, and the Taiji–Klein Unfolding Model {#sec-ch30-spectre-chair44-and-taiji-klein-aperiodic-projection}

> *"The Spectre strictly chiral aperiodic monotile ought to be connected to the boundaryless Klein manifold formed by interlocking the Yin and Yang Möbius bands of the Taiji minimal circular-arc body—both are foundational elements; the Spectre is a two-dimensional projection, and there ought to be a three-dimensional counterpart, or something analogous to a Klein-bottle counterpart."*

Three orthogonal cuts give the one-eighth spherical cell $\mathcal{E}_{1/8}$ in [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md). In [§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md), two Möbius strips glued along their common boundary form a closed Klein bottle $\mathcal{K}_{\mathrm{Klein}}\cong\mathcal M_+\sqcup_{S^1}\mathcal M_-$. How do the homochiral substitution of the planar `Spectre` and the contact rules of the three-dimensional `Chair44` rule out periods? Could a Taiji–Klein model recover either mechanism?

Smith and coauthors and Tsiokos establish Euclidean tiling results for `Spectre` and `Chair44`, respectively. Their matching rules and hierarchies motivate an unfolding model for the proposed Taiji–Klein solenoid cell $\mathcal K_{\mathrm{sol}}$. Closing and embedding the cell and defining how to read out a full Euclidean tiling remain open. See the cut-and-project windows in [§35.6](ch39-s05-pisot-clifford-rauzy.md), the solenoidal lifts in [§31.5](ch39-s32-holographic-arc-manifold-and-solenoid-unity.md), and the rational projective ternion background in [§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md).

Enforcing our four-tier epistemic contract at pinned `trureturing@dev` commit `97ee7a9e55ad`, we demarcate every claim upfront: unifying `Spectre`, `Chair44`, and the intrinsic *Taiji* Klein-solenoid prototile into the topological-frustration unfolding triad $\mathfrak{A}_\Omega$ is designated **`MODEL` (interpretive model)** ([@def-ch30-spectre-chair44-klein-solenoid-duality]); eight pure `OmegaMath` theorems with strictly empty transitive axiom closure (lockfile `declarations[<gid>].axioms = []` and zero axioms in the strict kernel, earning the blue **`LEAN ✓ · Axiom-free`** badge) are grouped in [@thm-ch30-spectre-klein-omega-axiom-free-anchors], paired with twelve frozen theorems covering projective circle overlap–spread unity and the Cayley unit circle, $2\times 2$ integer determinant multiplicativity and Cayley–Hamilton, continued-fraction convergent determinants, Minkowski cut-and-project model sets, Tribonacci Rauzy three-branch self-coverage and null frontier measure, the universal solenoid throat transition 1-cocycle, circle double-cover section obstruction and history lifting, and two-step golden-helix orientation restoration without state repetition in [@thm-ch30-spectre-klein-cut-project-double-cover-anchors] (green **`LEAN ✓`**); equilateral `Tile(1, 1)` reduction, the periodic $\mathcal{K}^2$ glide-reflection quotient, the chord-normal separation of S/Z arcs, the `Mystic` unimodular matrix $\mathbf{M} = \begin{pmatrix}7&6\\1&1\end{pmatrix}$ with Pell invariant $(S_n - 3M_n)^2 - 15M_n^2 \equiv 1$, and the $7$-octant $24$-panel count of `Chair44` carry **`manual derivation` / `NUM`** ([@ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit]); and `Hat`/`Spectre`, $\mathbb{C}^2$ solenoidal cohomology, and the 2026 `Chair44` enumeration are isolated in [@rem-ch30-spectre-chair44-baake-sadun-literature] (**`Literature` / `OPEN`**), while fractal-horizon entanglement scaling, continuum 4D gravity, horizon unitarity, and wormhole–entanglement duality remain strictly **`OPEN`** ([@prob-ch39-p2e-fractal-horizon], [@prob-ch34-gravity-dynamics-and-coupling], [@prob-appendix-d-time-horizon], [@conj-er-equals-epr]).

---

## 30.9.1 Klein Stripes from the Flat Parent Tile and S-Arc Matching in the Spectre {#sec-ch30-9-1}

We first record the eight strictly zero-axiom `OmegaMath` theorems at pinned `trureturing@dev` commit `97ee7a9e55ad` (with lockfile `declarations[<gid>].axioms = []` and zero axioms in the strict kernel, each carrying the blue **`LEAN ✓ · Axiom-free`** badge) anchoring the `[1:1]` self-dual waist rational 2-jet, orthogonal triad excess, doubled Hurwitz core norm four, FRACTRAN post-halting stability, and simplicial two-cochain exactness:

::: {.theorem #thm-ch30-spectre-klein-omega-axiom-free-anchors title="Zero-Axiom Self-Dual Waist Rational 2-Jet, Orthogonal-Triad Excess, Hurwitz Core Doubled Norm Four, FRACTRAN Post-Halting Stability, and Simplicial Two-Cochain Exactness" lean="D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
Across the zero-axiom rational jet calculus, Bargmann–Gram geometry, Hurwitz lattice and FRACTRAN machine, and simplicial coboundary modules of `OmegaMath`, the following three groups of eight axiom-free propositions hold:

1. **Self-Dual `[1:1]` Waist Second-Order Rational Fidelity Jet and Orthogonal Half-Turn Triad Quarter Excess** ([`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)): Under `Omega.Jet2.Equivalent`, the second-order fidelity jet at $x_0 = 1$ (`IntRatio.one`) satisfies $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$; under `Omega.IntRatio.Equivalent`, the integral quaternions $\mathbf{1} = (1,0,0,0)$, $p_{1/2} = (1,1,0,0)$, and $q_{1/2} = (1,0,1,0)$ satisfy $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$;

2. **Hurwitz Twelve-Core Doubled Norm Four and FRACTRAN Post-Halting Idempotent Stability** ([`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)): Every Hurwitz core element `u : Hurwitz.Core` satisfies `u.doubled.normSq = 2 * 2 = 4` on its doubled integer coordinates; for every `prog : Fractran.Program` and `k, n, extra : Nat`, whenever `Fractran.Halts prog (Fractran.run prog k n)` holds at beat `k`, one has `Fractran.run prog (k + extra) n = Fractran.run prog k n`;

3. **Two-Step Simplicial Coboundary Nilpotency, Closed Vertex-Chain Vanishing, and Explicit-Basepoint Two-Cochain Exactness** ([`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0), [`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1), [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop), [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)): Over any vertex type $V$ and `G : AddCommGroup A` obeying `laws : G.Laws`, every $f : C^0(V, A)$ and $e : C^1(V, A)$ satisfy $d_1(G, d_0(G, f))(x, y, z) = G.\mathrm{zero}$ and $d_2(G, d_1(G, e))(x, y, z, w) = G.\mathrm{zero}$; every closed finite chain `chain : VertexChain V base base` at `base : V` satisfies `chain.sum G (d0 G f) = G.zero`; and given an explicit vertex `base : V`, every $F : C^2(V, A)$ satisfies $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$.
:::

::: proof
Clause 1 reduces by finite integer cross-multiplication under `Jet2.Equivalent` and `IntRatio.Equivalent`; Clause 2 checks `u.doubled.normSq = 2 * 2 = 4` across the finite constructors of `Hurwitz.Core` and inducts on `extra : Nat` once halted; Clause 3 cancels alternating coboundary terms via `G.Laws` to obtain $d_1 d_0 = 0$ and $d_2 d_1 = 0$, inducts on finite closed vertex chains for loop vanishing, and witnesses choice-free exactness via $e(x, y) := F(\mathrm{base}, x, y)$ and $d_1 H_2 + H_3 d_2 = \mathrm{id}$. The full proof is checked by the Lean kernel.
:::

Start with the equal-edge member of the Smith et al. family `Tile(a,b)`, then consider the lab's Klein-bottle stripes. Inside the twelfth-cyclotomic ring $\mathbb{Z}[\zeta_{12}] = \mathbb{Z}[\zeta_6] \oplus \hat{\mathbf{i}}\mathbb{Z}[\zeta_6]$ (Minkowski-embedded into $\mathbb{C}^2 \cong \mathbb{R}^4$), the closed $14$-step boundary walk of each polykite monotile ($\sum_{m=1}^{14}\Delta z_m = 0$, discrete counterpart [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)) uses two orthogonal hexagonal channels with **$8$ even-parity base-channel edges** and **$6$ $90^\circ$-rotated ($\hat{\mathbf{i}}$-multiplied) odd-parity orthogonal-channel edges** ($8 + 6 = 14$ edges). On the irrational $\sqrt{3}$ wings, under `OmegaCircleClosure` fidelity $\kappa(a, b) = \frac{b^2}{a^2 + b^2}$, both the `Hat = Tile(1, √3)` ($\kappa = \frac{3}{4}$, $\operatorname{spread} = \frac{1}{4}$) and the `Turtle = Tile(√3, 1)` ($\kappa = \frac{1}{4}$, $\operatorname{spread} = \frac{3}{4}$) **require mirror-reflected tiles in golden-ratio fourth-power proportion $1 : \varphi^4$** ($\varphi^4 = \frac{7+3\sqrt{5}}{2}$, irrational reflected share $\frac{1}{1+\varphi^4} = \frac{3-\sqrt{5}}{6} \approx 12.73\%$, e.g. $1$ reflected tile per $7$-/$8$-hat metacluster) to tile the plane; only when the quadratic surd $\sqrt{3}$ collapses onto the **`[1:1]` self-dual Taiji waist** ($a : b = 1 : 1,\; \kappa = 1 - \kappa = \frac{1}{2}$, locked by [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)) do the two wings merge into the pure-rational equilateral $14$-gon `Tile(1, 1)`:

$$
\begin{aligned}
\mathrm{Hat}\;\mathrm{Tile}(1, \sqrt{3})\;\Bigl(\kappa = \tfrac{3}{4}\Bigr) \;\oplus\; \mathrm{Turtle}\;\mathrm{Tile}(\sqrt{3}, 1)\;\Bigl(\kappa = \tfrac{1}{4}\Bigr) &\;\xrightarrow{\;a : b \,\to\, [1 : 1]\;}\; \mathrm{Tile}(1, 1)\;\Bigl(\kappa = 1 - \kappa = \tfrac{1}{2},\; 8 + 6 = 14\;\text{equal edges}\Bigr), \\
T_1(x, y) \;=\; (x + \ell_\parallel,\, -y), \qquad T_2(x, y) \;=\; (x,\, y + \ell_\perp), &\qquad T_1 T_2 T_1^{-1} \;=\; T_2^{-1} \;\Longrightarrow\; \mathbb{E}^2 / \langle T_1, T_2\rangle \;\cong\; \mathcal{K}^2.
\end{aligned}
$$

Flat-edged `Tile(1, 1)` admits a periodic mixed-hand tiling. In the construction shown in the lab, the fundamental translation cell consists of one positive-handed tile and one mirror image. The glide reflection $T_1(x,y)=(x+\ell_\parallel,-y)$ and transverse translation $T_2(x,y)=(x,y+\ell_\perp)$ satisfy $T_1T_2T_1^{-1}=T_2^{-1}$, giving these stripes the compact Klein-bottle quotient $\mathbb E^2/\langle T_1,T_2\rangle\cong\mathcal K^2$. The same flat tile also admits homochiral aperiodic tilings (Smith et al., literature result).

Smith and coauthors obtain the strictly chiral aperiodic `Spectre` by modifying the edges of the flat parent tile. The lab uses two tangent Taiji semicircular arcs to illustrate local matching. Let $t\in[0,1]$ be the coordinate along the unit chord, $h_\sigma(t)$ the signed height of the S-arc normal to the chord, and $\sigma\in[0,1]$ the scale factor. The S-arc is $(t,h_\sigma(t))$, and reflection across the chord gives the Z-arc $(t,-h_\sigma(t))$. The half-turn $(t,y)\mapsto(1-t,-y)$ takes the S-arc to itself. The mirror separation is measured at matched chord coordinates.

$$
h_\sigma(1-t)=-h_\sigma(t), \qquad \max_{t\in[0,1]}\lvert h_\sigma(t)-(-h_\sigma(t))\rvert=\frac{\sigma}{2}.
$$

The profiles meet at $t=0,\tfrac12,1$ and reach the maximum separation at $t=\tfrac14,\tfrac34$. At $\sigma=0$ they coincide along the whole chord. At $\sigma>0$ they separate everywhere else. Each unscaled semicircle has radius $\tfrac14$, so the area between the profiles is $2\int_0^1 |h_\sigma(t)|\,dt=\sigma\pi/8$. The full tiling result uses the actual matching rules and substitution hierarchy in the literature.

The chiral and topological bifurcation across `Tile(a, b)`, flat `Tile(1, 1)`, and curved-arc `Spectre` is summarized below:

| Monotile variant and channel ratio | Fidelity reading $\kappa$ | Reflected-tile share | Tiling result and model reading of structural time |
| --- | --- | --- | --- |
| **`Hat` `Tile(1, √3)` / `Turtle` `Tile(√3, 1)`** | $\frac{3}{4}$ and $\frac{1}{4}$ (off-waist) | Mandatory $1 : \varphi^4$ reflected share ($\frac{3-\sqrt{5}}{6} \approx 12.73\%$) | Aperiodic quasicrystal, but heterochiral mixture |
| **Flat-edged self-dual `Tile(1, 1)`** | $\mathbf{\frac{1}{2}}$ (`[1:1]` self-dual waist) | Each hand has share $\frac12$ in the exhibited stripes | The stripes have a glide reflection and Klein-bottle quotient $\mathcal K^2$ ($\Delta\tau=0$ is a MODEL reading) |
| **`Spectre`** | $\mathbf{\frac12}$ (fidelity of the flat parent) | Strictly homochiral | No nonzero translation period (Smith et al., literature result). $\Delta\tau>0$ is a MODEL reading with derivation OPEN |

The first card compares the periodic stripes of the flat tile with the S/Z-arc mismatch at the same seam.

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="tile11-klein-stripes-to-spectre-s-arc-lock" height="540"}
**Periodic Klein stripes and the S/Z-arc mismatch (`tile11-klein-stripes-to-spectre-s-arc-lock`).** At $\sigma=0$ the left panel shows the mixed-hand stripes. The square of the glide $g$ belongs to the translation lattice $\Lambda$. Increase the arc height scale $\sigma$ to see the reflected arcs separate at the selected seam. The strip plot shows its mismatch area $\sigma\pi/8$, and the right panel shows the same-hand comparison.
:::

---

## 30.9.2 The `7 + 1 = 8` Mystic Cluster, Its Incidence Matrix, and Orientation Signs Across Levels {#sec-ch30-9-2}

We next assemble the twelve general frozen theorems at pinned `trureturing@dev` commit `97ee7a9e55ad` (each carrying the green **`LEAN ✓`** badge) certifying projective circle closure, $2\times 2$ unimodular integer algebra, cut-and-project and Rauzy fractal windows, the universal solenoid throat cocycle, circle double-cover sheet reversal, and two-step helical orientation restoration:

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
   \mathbf{M} \;:=\; \begin{pmatrix}7 & 6 \\ 1 & 1\end{pmatrix} \in \mathrm{SL}(2, \mathbb{Z}), \qquad \boldsymbol{\Sigma}_{\mathrm{Klein}} \;:=\; \begin{pmatrix}\mathbf{0} & \mathbf{M} \\ \mathbf{M} & \mathbf{0}\end{pmatrix}.
   $$

2. **Three-dimensional chair comparison.** The undecorated `Chair44` carrier $C_3=[0,2]^3\setminus(1,2]^3$ has seven unit cubes and $24$ unit-square panels. In the doubled chair, a translated central child fills the inward notches of the seven outer children. The literature supplies the contact rules and frame lock for the relief-marked `Chair44`.

3. **Tiling readout from an unfolded Klein cell (MODEL / OPEN).** Suppose the proposed cell $\mathcal K_{\mathrm{sol}}$ gives rise to an extended configuration $X$ and a chirality-preserving readout $\pi_\parallel^\chi$ takes $X$ to a decorated tiling $\mathcal T$ of all of $\mathbb E^d$ ($d\in\{2,3\}$). A continuous Euclidean image of a compact cell is compact, so producing a full tiling requires additional unfolding structure. The **projection hierarchy hypothesis** requires $\mathcal T$ to determine its level partitions uniquely and equivariantly under translation. The supertiles are bounded and have disjoint interiors within each level, and supertiles containing arbitrarily large open balls occur across the hierarchy. We show that

   $$
   \mathcal T=\pi_\parallel^\chi(X)\text{ satisfies the projection hierarchy hypothesis}
   \quad\Longrightarrow\quad
   (\mathcal T+p=\mathcal T\ \Longrightarrow\ p=0).
   $$

   To apply the conclusion to an undecorated tiling, its translation periods must also preserve the decorations. Translation-equivariant recovery of the decorations from the underlying tiling suffices. Klein-bottle nonorientability $w_1(\mathcal K)\ne0$ motivates the model. The cell's closure and embedding in the proposed lift, the unfolding and readout, the identification with either actual tiling, and the derivation of structural time $\Delta\tau>0$ remain OPEN.
:::

In the `Spectre` hierarchy described by Smith and coauthors and by Baake, Gähler and Sadun, the `Mystic` compound ($M$) consists of two homochiral Spectres at a relative rotation of $30^\circ$. Grouping the other types as single tiles $S$ gives the column counts $S\mapsto7S+1M$ and $M\mapsto6S+1M$. The first rule has eight children, one of them a two-tile compound, for a total of nine base tiles. The matrix satisfies

$$
\begin{aligned}
\operatorname{Tr}(\mathbf{M}) &\;=\; 7 + 1 \;=\; \mathbf{8}, \qquad \det(\mathbf{M}) \;=\; 7\cdot 1 - 6\cdot 1 \;=\; \mathbf{+1}, \qquad \mathbf{M}^2 - 8\mathbf{M} + \mathbf{I}_2 \;=\; \mathbf{0}_2, \\
\mu_\pm &\;=\; 4 \pm \sqrt{15}\;\;(\mu_+\mu_- = 1), \qquad \boldsymbol{\Sigma}_{\mathrm{Klein}}\begin{pmatrix}\mathbf{v}_+ \\ \mathbf{v}_-\end{pmatrix} \;=\; \begin{pmatrix}\mathbf{M}\mathbf{v}_- \\ \mathbf{M}\mathbf{v}_+\end{pmatrix}, \qquad \boldsymbol{\Sigma}_{\mathrm{Klein}}^2 \;=\; \begin{pmatrix}\mathbf{M}^2 & \mathbf{0} \\ \mathbf{0} & \mathbf{M}^2\end{pmatrix}.
\end{aligned}
$$

The trace $7+1=8$ echoes the octant count in [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md). The determinant $\det(\mathbf M)=1$ gives unit product for the two eigenvalues $\mu_+=4+\sqrt{15}\approx7.872983$ and $\mu_-=4-\sqrt{15}\approx0.127017$. The signed matrix $\boldsymbol{\Sigma}_{\mathrm{Klein}}$ exchanges relative orientation signs at each step. After two steps the sign recurs at a new level, with dominant count growth factor $\mu_+^2=31+8\sqrt{15}$. Reading the steps as $360^\circ$ and $720^\circ$ is a MODEL analogy. Continuous circle lifting and the discrete helical state have their own theorems ([@thm-ch30-spectre-klein-cut-project-double-cover-anchors]).

**Signed substitution and spatial aperiodicity (manual derivation).** In the Klein deck group, $T_1T_2T_1^{-1}=T_2^{-1}$, while $T_1^2$ and $T_2$ are both nonzero translations. Orientation reversal itself is thus compatible with periodicity. Even all nine ordered child words from the experiment and genuinely reversing frames at successive levels can be realized by a planar tiling with a translation period.

Use RULES in the laboratory's main.js and denote its nine metatile types by $\Gamma,\Delta,\Theta,\Lambda,\Xi,\Pi,\Sigma,\Phi,\Psi$. Delete only the null slot of the $\Gamma$ rule (its original third slot remains identifiable from the parent type). The nine nonempty words in slot order are as follows.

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

Give $\Gamma$ width $m=\sqrt{15}-3$ and each of the other eight types width $1$, and let $\mu=4+\sqrt{15}$. Since $7+m=\mu$ and $6+m=\mu m$, each word exactly subdivides its parent's interval enlarged horizontally by $\mu$. The nine words are distinct and each contains precisely one $\Gamma$, at its end. Cutting immediately after each $\Gamma$ therefore recovers the parent type and boundaries uniquely from the row. Repeating this recognition uses a finite neighborhood at any fixed level and commutes with translations.

Start with $\Delta$ and successively place the current level-$n$ $\Delta$ in the second slot of a larger $\Delta$. Each step gains a $\Xi$ of width $\mu^n$ on the left and at least one child of width $m\mu^n$ on the right. These nested intervals exhaust the real line. Taking the product of each interval with $[j,j+1]$ for every $j\in\mathbb Z$ yields a rectangular tiling of the entire plane by identical rows.

Give each level-$n$ rectangle the local frame $(e_x,(-1)^ne_y)$ at its center and read its type in the $+x$ direction. The relative parent-child frame is the reflection $\operatorname{diag}(1,-1)$. Subdivision takes place in coordinates that stretch horizontally and reflect across the strip's midline. The frames and types can be marked inside the rectangles, with all base rectangles bearing the same hand. Count $\Gamma$ as $M$ (two primitive marks) and the other types as $S$ (one mark). The level-$n$ counts starting from $\Delta$ are exactly

$$
(S_n,M_n)^\mathsf{T}=\mathbf M^n(1,0)^\mathsf{T},\qquad T_n=S_n+2M_n.
$$

Each child frame has the opposite sign to its parent, so $\boldsymbol\Sigma_{\mathrm{Klein}}$ governs the signed counts and the sign recurs after two levels. The identical-row construction keeps a common base hand and the nonzero period $(0,1)$ at every decorated level. A second construction takes row $j$ to be the image of the first row under $g^j$, where $g(x,y)=(-x,y+1)$. The type label travels with the tile, while the frame and reading arrow transform by $Dg^j$. Odd rows therefore read in the global $-x$ direction and have the opposite base hand to even rows. Reading along the transported arrows and cutting at terminal $\Gamma$ makes the parent partition equivariant under $g$. The relative sign stays $-1$ because both frames transform by the same $Dg^j$. The resulting decorated tiling has the orientation-reversing symmetry $g$ and the translation period $(0,2)$ from $g^2$. Both rectangular constructions preserve the nine words and the signed counts relative to each row's root frame. Actual Spectre tiles have specific shapes and edge-matching constraints.

**A geometric condition excluding translation periods (manual derivation).** Suppose a decorated tiling $\mathcal T$ uniquely determines partitions $\mathcal P_n(\mathcal T)$ into bounded supertiles with disjoint interiors, and every translation $p$ satisfies $\mathcal P_n(\mathcal T+p)=\mathcal P_n(\mathcal T)+p$. Suppose also that, for every $R>0$, some supertile $C$ at some level contains an open ball of radius greater than $R$. If $p\ne0$ were a period, choose $R=|p|/2$. The two balls in $C$ and $C+p$ overlap in their interiors. These same-level supertiles must therefore coincide. Iterating $C+p=C$ contradicts boundedness. Hence $\mathcal T$ has no nonzero translation period. The rectangular counterexample has supertiles of unbounded diameter whose inradii never exceed $1/2$.

The Spectre proof of Smith and coauthors uses the actual boundary matching and uniquely composed supertile hierarchy (arXiv:2305.17743v2, Theorem 5.1). Tsiokos's Chair44 proof uses integer lattice registration and a translation-equivariant parent partition. Successive normalization divides a period $p\in\mathbb Z^3$ by $2$, and $p/2^n\in\mathbb Z^3$ for every $n$ forces $p=0$ (arXiv:2609.19214v1, §7). If the proposed Klein unfolding readout satisfies the projection hierarchy hypothesis, the inradius criterion gives a separate way to exclude nonzero translations.

The second card shows the substitution levels and their local frame signs.

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="mystic-seven-plus-one-chiral-scale-flip" height="540"}
**Mystic substitution and orientation signs across levels (`mystic-seven-plus-one-chiral-scale-flip`).** Step through $L\in\{0,1,2,3\}$ to see the accumulated determinant sign relative to the root frame alternate between $-1$ at odd levels and $+1$ at even levels. The world frame that aligns successive levels follows the same parity, so the displayed base tiles retain a common hand. The basis panel links independent frozen results on the matrix identities and two-step orientation restoration.
:::

---

## 30.9.3 Contact Locking in the 3D Chair44 and the Taiji–Klein Unfolding Model {#sec-ch30-9-3}

The epigraph asks whether "the Spectre is a two-dimensional projection, and there ought to be a three-dimensional counterpart, or something analogous to a Klein-bottle counterpart." `Chair44` supplies an independent result on aperiodic tiling in Euclidean three-space. The Taiji–Klein unfolding model proposes a possible geometric connection.

1. **The three-dimensional Euclidean monotile `Chair44` (literature result).** The Schmitt–Conway–Danzer convex biprism rules out pure translation periods but permits periodic stacks under a screw motion. Tsiokos's `Chair44` construction gives a strictly chiral strongly aperiodic monotile in three dimensions, excluding infinite-order Euclidean isometries, including translations and screw motions. Its carrier $C_3$ shares the eight-minus-one count of the octant decomposition in [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md). Removing $(1,2]^3$ takes away one unit cube and replaces three exterior panels with three newly exposed interior panels.

   $$
   \begin{aligned}
   C_3 &\;:=\; [0, 2]^3 \setminus (1, 2]^3, \qquad \operatorname{Vol}(C_3) \;=\; 2^3 - 1^3 \;=\; \mathbf{7}\;\Bigl(\tfrac{7}{8}\;\text{octant share}\Bigr), \qquad F_\square(C_3) \;=\; 24 - 3 + 3 \;=\; \mathbf{24}, \\
   \text{Literature enumeration}\qquad 2{,}388\;\text{raw contacts} &\;\longrightarrow\; \mathbf{44}\;\text{legal local contacts} \;\longrightarrow\; \mathbf{30}\;\text{realized}, \qquad \text{one valid assignment out of }3^7=2{,}187.
   \end{aligned}
   $$

   The carrier of `Superchair44` is $[0,4]^3\setminus(2,4]^3$. The seven unit cubes of the translated central child $[1,3]^3\setminus(2,3]^3$ fill the seven inward notches, one per outer child. The deleted corner $(2,4]^3$ of the parent stays empty. Tsiokos enumerates the contact rules with reliefs. The literature reports that mixing in a mirrored tile produces a contradiction in the second coordination shell and that only one of the $3^7$ homochiral assignments of outer frames relative to the central child is legal. Iterating the eight-child substitution gives $8^L$ base tiles.

2. **The Taiji–Klein solenoid cell (MODEL / OPEN).** Gluing two Möbius strips gives a compact Klein bottle. The lab draws it with a figure-eight parametrization in $\mathbb R^3$ and tracks a normal along the regular throat loop. A closed Klein bottle embeds smoothly in $\mathbb R^4$ and in the lens space $L(4,1)$. Its nonorientability precludes a smooth embedding in $\mathbb R^3$ (see [§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)). The construction of the proposed $\mathcal K_{\mathrm{sol}}$, its embedding in $L(4,1)$ or a solenoidal lift, and its unfolding readout remain OPEN. The frozen transition cocycle for the universal solenoid satisfies the following identity ([@thm-ch30-spectre-klein-cut-project-double-cover-anchors]).

   $$
   k_{\alpha\gamma}(u)=k_{\alpha\beta}(u)+k_{\beta\gamma}(u)\in\ker\pi_{\mathrm{sol}}.
   $$

   An extended configuration and readout satisfying the hierarchy hypothesis in §30.9.2 would yield a tiling with no nonzero translation period. The transition relation is an independent topological identity. The unfolding readout and throat dynamics remain open.

The third card checks the undecorated `Chair44` carrier and its doubled chair cell by cell.

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="chair44-seven-eighths-octant-superchair" height="540"}
**The `7 + 1 = 8` assembly of seven-octant chairs (`chair44-seven-eighths-octant-superchair`).** Move $\lambda\in[0,1]$ to see the violet central child fit into the inward notches of the seven outer children. All eight children are off their seats for $0\le\lambda<1$. At $\lambda=1$ in the homochiral mode they cover the $56$ unit cubes of the doubled chair exactly.
:::

To compare the endpoints, use **Open full screen** below the figure, set $\lambda=1$, and select **Mirror defect**. Six outer chairs and the central chair are seated, while the magenta outer chair remains off its seat. The plot’s current marker shows $114$ exposed panels and the homochiral reference remains at $96$. Moving that outer chair removes nine face adjacencies, giving $96+2\cdot9=114$ exposed panels. The frame flags and displacement are model markers. The $2{,}388\to44\to30$ contact counts and the one-in-$2{,}187$ frame lock come from Tsiokos's enumeration.

::: {.example #ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit title="Quantitative Audit: Five-Step Spectre–Mystic Convergents, Exact Pell Invariant, and Cross-Dimensional Chair44 Ledger"}
Integer matrix arithmetic checks the aggregated `Spectre` substitution counts. Unit cubes and their higher-dimensional counterparts check the undecorated chair carriers (`manual derivation` / `NUM`).

1. **Exact Pell invariant $(S_n - 3M_n)^2 - 15M_n^2 \equiv 1$ of the `(Spectre, Mystic)` substitution**: Starting from $(S_0, M_0) = (1, 0)$ under $S_{n+1} = 7S_n + 6M_n,\; M_{n+1} = S_n + M_n$, setting $X_n := S_n - 3M_n$ yields an exact Pell automorphism of determinant $4^2 - 15\cdot 1^2 = +1$ (matching [`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul) and [`cf_convergent_determinant`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_determinant)):

   $$
   \begin{aligned}
   \begin{pmatrix}X_{n+1} \\ M_{n+1}\end{pmatrix} &\;=\; \begin{pmatrix}4 & 15 \\ 1 & 4\end{pmatrix}\begin{pmatrix}X_n \\ M_n\end{pmatrix}, \qquad X_{n+1}^2 - 15M_{n+1}^2 \;=\; (4X_n + 15M_n)^2 - 15(X_n + 4M_n)^2 \;=\; X_n^2 - 15M_n^2 \;\equiv\; \mathbf{1}, \\
   T_n &\;:=\; S_n + 2M_n, \qquad\qquad\quad\; \lim_{n\to\infty}\frac{S_n}{M_n} \;=\; \frac{6}{\mu_+ - 7} \;=\; \mu_+ - 1 \;=\; 3 + \sqrt{15} \;\approx\; \mathbf{6.872983} \quad (\mu_+ = 4 + \sqrt{15}).
   \end{aligned}
   $$

2. **Substitution counts, orientation relative to the root frame, and the Pell invariant at the first five levels ($n=0,\ldots,4$).**

| Substitution level $n$ | Metatile pair $(S_n : M_n)$ | Raw tile count $T_n = S_n + 2M_n$ | Convergent ratio $S_n / M_n$ (6 decimals) | Orientation sign relative to the root frame | Exact Pell invariant $(S_n - 3M_n)^2 - 15M_n^2$ |
| --- | --- | --- | --- | --- | --- |
| $n = 0$ | $(1 : 0)$ | $\mathbf{1}$ | Undefined ($M_0=0$) | $+$ | $1^2 - 15\cdot 0^2 = 1 - 0 = \mathbf{1}$ |
| $n = 1$ | $(7 : 1)$ | $\mathbf{9}$ | $7.000000$ (first `7 + 1 = 8` shell) | $-$ | $4^2 - 15\cdot 1^2 = 16 - 15 = \mathbf{1}$ |
| $n = 2$ | $(55 : 8)$ | $\mathbf{71}$ | $6.875000$ | $+$ | $31^2 - 15\cdot 8^2 = 961 - 960 = \mathbf{1}$ |
| $n = 3$ | $(433 : 63)$ | $\mathbf{559}$ | $6.873016$ | $-$ | $244^2 - 15\cdot 63^2 = 59{,}536 - 59{,}535 = \mathbf{1}$ |
| $n = 4$ | $(3409 : 496)$ | $\mathbf{4{,}401}$ | $6.872984$ | $+$ | $1921^2 - 15\cdot 496^2 = 3{,}690{,}241 - 3{,}690{,}240 = \mathbf{1}$ |

3. **Volumes, boundary panels, and substitutions of the chair $[0,2]^N\setminus(1,2]^N$ for $N=1,2,3,4$.**

| Spatial dimension $N$ | Chair volume $2^N - 1$ | Unit $(N-1)$-panels | Geometric substitution and contact constraints |
| --- | --- | --- | --- |
| $N = 1$ (line) | $2^1 - 1 = \mathbf{1}$ | $2$ endpoints | Every 1D single-tile packing is strictly periodic (no chiral freedom) |
| $N=2$ | $2^2-1=3$ (L-tromino) | $8$ unit edges | Four copies of the plain L-chair give an exact $3+1=4$ substitution. The `Spectre` uses `Mystic` under separate matching rules |
| $N=3$ | $2^3-1=\mathbf7$ ($\frac78$ of the cube) | $24-3+3=\mathbf{24}$ unit-square panels | The plain carrier has an exact $7+1=8$ substitution. The frame lock of the relief-marked `Chair44` is a literature result |
| $N = 4$ (hyperchair) | $2^4 - 1 = \mathbf{15}$ ($+1 = 16$) | $8\times 8 - 4 + 4 = \mathbf{64}$ cubic cells | Undecorated $15 + 1 = 16$ holds; tested symmetric lock families fail coarsening, general 4D open (`Literature` / `OPEN`) |
:::

The fourth card compares a figure-eight parametrization of a Klein bottle, a finite spiral-shell drawing, and a grid.

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="klein-solenoid-frustration-aperiodic-projection" height="540"}
**Klein-bottle throat normal and finite spiral-shell drawing (`klein-solenoid-frustration-aperiodic-projection`).** The figure-eight parametrization satisfies $F(u+2\pi,v)=F(u,-v)$. Choose a continuous unit normal along the regular throat loop $v=0$. Its dot product with the initial normal is $+1$, $-1$, and $+1$ at $0^\circ$, $360^\circ$, and $720^\circ$, respectively. The comparison with physical spin-$\frac12$ is a MODEL analogy. At $\theta=720^\circ$, the four counts $S_L+M_L$ give $1,8,63,496$ marks, $568$ in all. The spiral mode draws them at Vogel coordinates, with odd shells winding in the opposite direction and a drawing height step of $0.045$.
:::

Use **Open full screen** below the figure, set $\theta=720^\circ$, and select **Grid at one height** to see the same $568$ marks in violet on a single plane.

Four congruent copies of the undecorated L-chair make a doubled chair even though $\mathrm{SO}(2)$ is Abelian. The `Spectre` matching rules and composition determine the role of `Mystic`. The relief contact constraints of `Chair44` determine which $\mathrm{SO}(3)$ frame assignment is legal. The group comparison is a MODEL analogy. The undecorated four-dimensional chair $C_4=[0,2]^4\setminus(1,2]^4$ has an exact $15+1=16$ substitution covering $240$ unit hypercubes. Kamenetsky's coarsening obstruction concerns the symmetric lock-marking families examined there. General four-dimensional lock marking remains OPEN. The splitting $\mathfrak{so}(4)\cong\mathfrak{su}(2)_L\oplus\mathfrak{su}(2)_R$ supplies a further structural comparison.

The fifth card shows a curved Spectre, a seven-cube chair, and a four-dimensional hyperchair shown in two slices.

::: {.viz src="spectre-chair44-taiji-klein-sandbox" preset="dimension-three-homochiral-lock-vs-4d-obstruction" height="540"}
**Substitutions across dimensions (`dimension-three-homochiral-lock-vs-4d-obstruction`).** Switching among $d\in\{2,3,4\}$ highlights the corresponding single tile.
:::

Use **Open full screen** below the figure to see the plot and readouts. The plot compares $8$ Spectre metatiles, $8$ three-dimensional child chairs, and $16$ four-dimensional child chairs, alongside the $14$, $24$, and $64$ boundary cells of the corresponding single tiles. The evidence readout separately checks the undecorated L-chair, chair, and hyperchair substitutions cell by cell. Their $4$, $8$, and $16$ children cover the $12$, $56$, and $240$ cells of the doubled chairs, respectively.

---

## 30.9.4 Tiling Results, Model Boundaries, and Prime Arcs {#sec-ch30-9-4}

The table puts the two monotile results alongside the proposed Taiji–Klein unfolding.

| **2D Strictly Chiral `Spectre`** | **3D Strongly Aperiodic `Chair44` (2026)** | **Proposed Taiji–Klein Solenoid Cell $\mathcal{K}_{\mathrm{sol}}$** |
| --- | --- | --- |
| **Geometry**. The Euclidean plane $\mathbb E^2$, with a separate cyclotomic lattice lift in $\mathbb C^2$ | **Geometry**. A polycube carrier in Euclidean space $\mathbb E^3$ | **Proposed ambient spaces**. Lens space $L(4,1)$ or a separately specified solenoidal lift for the solenoid cell (MODEL) |
| **Parent tile**. `Tile(1, 1)` with $14$ equal edges and $\kappa=\frac12$ | **Carrier**. The seven-octant chair $C_3$, with $24$ unit-square panels | **Topology**. Two Möbius strips form a closed Klein bottle with $\chi=0$ that embeds smoothly in $L(4,1)$ |
| **Periodic comparison**. The flat parent admits mixed-hand periodic stripes with glide quotient $\mathcal K^2$ | **Periodic comparison**. The plain chair admits periodic tilings, and `SCD` admits screw stacks | **Closure and embedding**. Closure, embedding, and unfolding readout of $\mathcal K_{\mathrm{sol}}$ (OPEN) |
| **Matching**. S/Z arcs show a local mismatch. The actual matching rules enter the `Spectre` theorem | **Matching**. Asymmetric reliefs filter contacts $2{,}388\to44\to30$ (literature result) | **Topological comparison**. Klein-bottle $w_1\ne0$ and the circle double cover without a section |
| **Hierarchy**. $7S+1M$, with $M$ a two-tile compound and $\mathbf M=\begin{pmatrix}7&6\\1&1\end{pmatrix}$ | **Hierarchy**. The central child fills seven inward notches. The reliefs select one of $2{,}187$ frame assignments (literature result) | **Model comparison**. Waist inversion $[1:k]\leftrightarrow[k:1]$ and the independent solenoid cocycle $k_{\alpha\gamma}=k_{\alpha\beta}+k_{\beta\gamma}$ |
| **Orientation**. $\boldsymbol{\Sigma}_{\mathrm{Klein}}$ reverses the orientation sign relative to the root frame at each step, with the sign recurring after two steps | **Orientation**. `Chair44` tiles with one hand using proper isometries | **Throat normal**. One lap of the regular throat reverses it and two restore it. Comparing $360^\circ$ and $720^\circ$ to spin is a MODEL analogy |
| **Spatial aperiodicity**. No nonzero translation period in the Euclidean plane (Smith et al., literature result) | **Spatial aperiodicity**. Every legal three-dimensional `Chair44` tiling excludes infinite-order Euclidean symmetries (Tsiokos, literature result) | **Spatial aperiodicity**. The hierarchy hypothesis rules out nonzero translations. The construction is OPEN |
| **Structural time**. $\Delta\tau>0$ is a MODEL reading with derivation OPEN | **Structural time**. $\Delta\tau>0$ is a MODEL reading with derivation OPEN | **Structural time**. $\Delta\tau>0$ is a MODEL hypothesis with dynamics OPEN |

We close by sealing every formal declaration, monotile and solenoid citation, and open problem boundary inside our four-tier epistemic audit box:

::: {.remark #rem-ch30-spectre-chair44-baake-sadun-literature title="Literature Lineage and Four-Tier Epistemic Audit for Spectre, Chair44 (2026), Baake–Gähler–Sadun Solenoidal Hulls, and Cut-and-Project Quasicrystals (Literature / OPEN)"}
Every claim in this section is partitioned strictly across four epistemic tiers:

1. **Machine-checked Lean 4 kernel anchors (pinned `trureturing@dev` commit `97ee7a9e55ad`)**: The $8$ pure `OmegaMath` theorems in [@thm-ch30-spectre-klein-omega-axiom-free-anchors] satisfy lockfile map `declarations[<gid>].axioms = []` (and zero axioms in the strict kernel, earning blue **`LEAN ✓ · Axiom-free`**); among the $12$ frozen theorems in [@thm-ch30-spectre-klein-cut-project-double-cover-anchors], `kappa_add_spread_eq_one`, `cayley_circle_unit`, `mat2_det_mul`, `cayley_hamilton`, and `cf_convergent_determinant` record only `["propext"]` in the lockfile (zero axioms in the strict kernel), while the remaining seven omit the lockfile `axioms` field with `{propext, Classical.choice, Quot.sound}` as upper bound, each carrying green **`LEAN ✓`**;

2. **Two-dimensional `Hat`/`Spectre` monotiles and $\mathbb{C}^2$ solenoidal hull literature (`Literature`, not formalized beyond the declarations above)**: The `Tile(a, b)` continuum, `Hat = Tile(1, √3)` (reflected share $1 : \varphi^4$), periodic Klein-bottle glide stripes of flat `Tile(1, 1)`, and strictly chiral curved-edge `Spectre` monotile (with `Mystic` matrix $\mathbf{M} = \begin{pmatrix}7&6\\1&1\end{pmatrix}$) were established by D. Smith, J. S. Myers, C. S. Kaplan & C. Goodman-Strauss (*Combinatorial Theory* **4**(1), #6, 2024 [arXiv:2303.10798, 2023]; *Combinatorial Theory* **4**(2), #13, 2024 [arXiv:2305.17743, 2023]); the $\mathbb{C}^2$ lifted control points, `CASPr` cut-and-project reprojections, inverse-limit solenoidal hulls, pure-point diffraction, and integer Čech cohomology of `Hat` and `Spectre` were proved by M. Baake, F. Gähler & L. Sadun (arXiv:2305.05639, 2023; *Israel J. Math.* **270**, 449–485, 2025) and M. Baake, F. Gähler, J. Mazáč & L. Sadun (arXiv:2411.15503, 2024; cf. M. Baake, F. Gähler, J. Mazáč & A. Mitchell, arXiv:2502.03268, 2025);

3. **Three-dimensional chair tilings, screw-periodic precursors, and the 2026 `Chair44` monotile (`Literature`)**: Classical aperiodic and self-similar chair tilings stem from R. M. Robinson (*Invent. Math.* **12**, 177–209, 1971), R. Ammann, B. Grünbaum & G. C. Shephard (*Discrete Comput. Geom.* **8**, 1–25, 1992), and J.-Y. Lee, R. V. Moody & B. Solomyak (*Ann. Henri Poincaré* **3**, 1003–1018, 2002; *Discrete Comput. Geom.* **29**, 525–560, 2003); the screw-periodic 3D convex biprism is due to P. Schmitt (1988) and J. H. Conway & L. Danzer (1993; L. Danzer, 1995); non-embeddability of closed non-orientable hypersurfaces in $\mathbb{R}^n$ is due to H. Samelson (*Proc. Amer. Math. Soc.* **22**, 300–301, 1969); and the 3D strongly aperiodic strictly chiral monotile `Chair44` ($2{,}388 \to 44$ legal contacts and $30$ realized contacts across $24$ sculpted panels on $C_3 = [0, 2]^3 \setminus (1, 2]^3$, unique $1$-of-$2{,}187$ outer homochiral `7 + 1 = 8` `Superchair44` frame lock around the translated central child) was constructed and proved via enumeration by I. Tsiokos (arXiv:2609.19214, September 2026), independently verified and analyzed by F. Flicker (arXiv:2609.23783, September 2026) and C. Goodman-Strauss (arXiv:2609.24779, September 2026), with D. Kamenetsky (arXiv:2610.00916, October 2026) proving coarsening failure across tested symmetric lock-marked $N = 4$ frame families while unrestricted 4D lock-marked monotiles remain open;

4. **Exact integer/rational algebra and combinatorial ledgers (`manual derivation` / `NUM`)**: Equilateral `Tile(1, 1)` reduction at $\kappa = \frac{1}{2}$, the $\mathbb{E}^2 / \langle T_1, T_2\rangle \cong \mathcal{K}^2$ deck relation, signed S/Z height symmetry and maximum chord-normal separation $\sigma/2$, the $2\times 2$ proof of the Pell invariant $(S_n - 3M_n)^2 - 15M_n^2 \equiv 1$, the asymptotic ratio $\frac{6}{\mu_+ - 7} = 3 + \sqrt{15}$, and five-step convergents in [@ex-ch30-spectre-mystic-matrix-and-chair44-octant-audit], plus the $2^N - 1$ volume and panel counts of $C_N$, follow by elementary geometry and exact arithmetic;

5. **Unified model and open frontiers (`MODEL` / `OPEN`)**: The cross-dimensional unfolding triad $\mathfrak{A}_\Omega$ ([@def-ch30-spectre-chair44-klein-solenoid-duality]) and the 4D semisimple-splitting structural parallel belong to **`MODEL`**; fractal-horizon entanglement scaling on Pisot/Rauzy windows ([@prob-ch39-p2e-fractal-horizon]), continuum 4D spin-$2$ Einstein gravitational emergence ([@prob-ch34-gravity-dynamics-and-coupling]), black-hole horizon unitarity ([@prob-appendix-d-time-horizon]), and wormhole–entanglement duality $\mathrm{ER}=\mathrm{EPR}$ ([@conj-er-equals-epr]) remain strictly **`OPEN`**.
:::

Chapter 30 moves from interior-chord instanton tunneling ([§30.1](ch34-s26-chord-tunneling-and-pivot-renormalization.md)), attosecond temporal double slits, rotor sagitta calculus, and finite-grid Stokes exactness, through the corner-free primordial spacetime body $\mathcal{B}_\Omega$ ([§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)), transcendental-free rational path integrals with volume–clock reciprocity, and $p = 5$ prime-rotor completeness ([§30.6](ch30-s06-information-generability-and-missing-arc-gaps.md)), to the $\mathcal{E}_{1/8}$ octant atom ([§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)), and the twin-Möbius *Taiji* Klein throat reflux ([§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)). The unbounded-inradius criterion gives a condition for a hierarchy to exclude nonzero translations. The rectangular counterexample shows how relative orientation reversal can coexist with a period.

The next chapter uses prime minimal circular-arc bodies $\Delta\mathcal T_p$ to explore a geometric relation between the equatorial waist and zeros. The MODEL / OPEN spectral-lock question asks for a construction that reads the zeros of $\xi$ from these prime cells and accounts for the unit modulus of the Cayley ratio. The functional equation pairs $\rho$ with $1-\rho$. For example, $(s-\tfrac14)(s-\tfrac34)$ is also symmetric under $s\mapsto1-s$ and has two off-line zeros. The book's frozen critical-line theorem independently locates the nontrivial Riemann zeros ([@conj-riemann-hypothesis]). The Cayley equivalence is [@thm-cayley-critical-line-criterion].

$$
\begin{aligned}
\text{Chapter 30 MODEL} &\quad \mathcal B_\Omega,\ \kappa=\tfrac12,\ \mathcal K_{\mathrm{sol}}\quad \text{proposed readout of }\mathrm{Spectre}_{2\mathrm D},\ \mathrm{Chair44}_{3\mathrm D}, \\
\text{Chapter 31 MODEL / OPEN} &\quad \prod_{p\in\mathbb P}\Delta\mathcal T_p \quad \text{proposed geometric spectral lock}, \\
\text{Functional equation} &\quad \xi(s)=\xi(1-s), \\
\text{Cayley equivalence }(\rho\ne0) &\quad \left\lVert\frac{\rho-1}{\rho}\right\rVert=1 \ \Longleftrightarrow\ \operatorname{Re}(\rho)=\frac12.
\end{aligned}
$$

The laboratory below gathers the seams, substitutions, superchair assembly, and spiral-shell drawing. [Chapter 31](ch31-arc-calculus-and-riemann-hypothesis.md) continues with [prime-arc path integrals](ch34-s28-riemann-path-integral-and-prime-arcs.md) and [the equatorial waist and Riemann spectrum](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md).

::: {.viz src="spectre-chair44-taiji-klein-sandbox" height="620"}
**Laboratory for the Spectre, Chair44, and the Taiji–Klein unfolding model (`spectre-chair44-taiji-klein-sandbox`).** The five cards let you adjust the arc height scale $\sigma\in[0,1]$, `Mystic` substitution level $L\in\{0,1,2,3\}$, `Chair44` carrier assembly $\lambda\in[0,1]$, Klein-bottle throat phase $\theta\in[0^\circ,720^\circ]$, and dimension $d\in\{2,3,4\}$. The assembly card can show the homochiral or mirror-defect drawing. The throat card can switch between finite spiral shells and a grid at one height.
:::
