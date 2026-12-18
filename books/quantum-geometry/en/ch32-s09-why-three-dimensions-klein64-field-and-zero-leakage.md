# 32.9 Why Klein64 Uses Three Dimensions: Curl, Spherical Subdivision, and Six Model Conditions {#sec-ch32-why-three-dimensions-klein64-field-and-zero-leakage}

> *"Now it seems we can answer why space is three-dimensional: because we have found a closed Klein-64 space whose interior consists entirely of three-dimensional fields, nesting self-similarly with zero information leakage."*

How do three dimensions enter the closed Klein-64 space (`Klein64`)? The [mother model in §39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md) starts with a noncommutative, chain-connected ternary comparison structure that touches zero and is reading-complete. The mother axiom selects the minimum feature rank, which is $5$. The isomorphism cited below identifies the structure with the real unit quaternions. The chordal distance $2\sqrt{1-\kappa(x,y)}$ induced by the readings identifies the carrier with the three-dimensional manifold $S^3$. Three-dimensionality follows under these hypotheses.

In the more general rational folded-arc model (`RFOG`), this section chooses $d=3$ for the `Klein64` construction. The epigraph's same-dimensional fields, self-similar nesting, and zero leakage become geometric constructions and counts with explicit conditions. The three-dimensional direction space $\mathbb Q^3$, the octant of the readout sphere $S^2$, and the mother model's unit-quaternion carrier $S^3$ each play a different role.

The evidence consists of two groups of Lean declarations, literature results, five finite checks (`manual derivation` / `NUM`), and six `MODEL` conditions. Continuum gravity, three-generation couplings, and the AF-GUT running thresholds remain `OPEN`, as recorded in [@rem-ch32-why-three-dimensions-epistemic-boundary].

---

## 32.9.1 Same-Dimensional Curl, Associative Spinors, and Midpoint Subdivision {#sec-ch32-09-1}

At this edition's pin, the following eight declarations have empty official axiom lists. Seven list `[Init, OmegaMath]` in their official records and have empty strict-backend axiom lists as well. The graviton polarization count lists only `[Init]` in the official record and has no strict-backend record.

::: {.theorem #thm-ch32-dim3-klein64-omega-axiom-free-anchors title="Zero-Axiom Orthogonal-Triad Quarter Excess, Self-Dual Waist 2-Jet & Cubic Nilpotency, Hurwitz Twelve-Core & Norm-5 Prime Rotors, Graviton Polarizations, Simplicial Coboundary Vanishing, and Post-Halting Fractran Stability" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five,D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
At the commit resolved by this edition's lockfile, all eight declarations above have empty axiom lists (`axioms = []`) and establish four exact algebraic guarantees:

1. **Orthogonal half-step triad quarter Gram excess, self-dual waist second-order fidelity jet, and strict cubic nilpotency** ([`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter), [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)): Under `IntRatio.Equivalent`, $\mathrm{Quad4.one} = (1,0,0,0)$ with $p_{\mathrm{Half}} = (1,1,0,0)$ and $q_{\mathrm{Half}} = (1,0,1,0)$ satisfies $\operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$; under `Jet2.Equivalent` in the second-order rational jet ring `Jet2` ($\mathbb{Q}[\varepsilon]/(\varepsilon^3)$), the overlap jet at `IntRatio.one` ($x_0 = 1$) and the cube of `Jet2.var` satisfy:

   $$
   \operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \;\approx\; \frac{1}{4}, \qquad \operatorname{kappaJetAt}(1) \;\approx\; \Bigl\langle \frac{1}{2},\; -\frac{1}{2},\; \frac{1}{4} \Bigr\rangle, \qquad (\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \;\approx\; 0;
   $$

2. **Hurwitz twelve-node projective core doubled norm four and norm-$5$ prime-rotor uniform fidelity** ([`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)): Every projective core representative `u : Hurwitz.Core` ($4$ axial representatives plus $8$ octant body-diagonal spinor representatives) and every norm-$5$ prime-rotor generator `g : S5.Generator` (the six integer quadruples $(1,\pm 2,0,0),(1,0,\pm 2,0),(1,0,0,\pm 2)$) satisfy:

   $$
   \forall u : \mathrm{Hurwitz.Core},\quad u.\mathrm{doubled.normSq} = 4, \qquad \forall g : \mathrm{S5.Generator},\quad g.\mathrm{coordinates.normSq} = 5,\;\; g.\mathrm{coordinates.kappa} = \frac{1}{5};
   $$

3. **Exact transverse-traceless massless graviton polarization counts in spacetime dimensions $D = 3, 4, 5$** ([`graviton_polarizations_three_four_five`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five)): Evaluating the transverse-traceless (TT) graviton polarization count $\operatorname{gravitonPolarizationCount}(D) = \frac{D(D-3)}{2}$ at $D = 3, 4, 5$ yields:

   $$
   \operatorname{gravitonPolarizationCount}(3) \;=\; 0, \qquad \operatorname{gravitonPolarizationCount}(4) \;=\; 2, \qquad \operatorname{gravitonPolarizationCount}(5) \;=\; 5;
   $$

4. **Simplicial two-step coboundary nilpotency and post-halting idempotent stability of scalar `Fractran`** ([`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1), [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)): Over any commutative additive group `G : AddCommGroup A` obeying `laws : G.Laws`, every $1$-cochain $e : C^1(V, A)$ and every halted scalar `prog : Fractran.Program` state satisfy:

   $$
   d_2\bigl(G,\, d_1(G, e)\bigr)(x, y, z, w) \;=\; G.\mathrm{zero}, \qquad \mathrm{Fractran.Halts}\;\mathrm{prog}\;(\mathrm{run}\;\mathrm{prog}\;k\;n) \;\Longrightarrow\; \mathrm{run}\;\mathrm{prog}\;(k + \mathrm{extra})\;n \;=\; \mathrm{run}\;\mathrm{prog}\;k\;n.
   $$
:::

::: proof
Clauses 1 and 2 reduce by finite integer cross-multiplication under `IntRatio.Equivalent` and `Jet2.Equivalent`, checking the $3 \times 3$ Gram determinant $\frac{1}{4}$, the degree-$2$ reciprocal of $1 + (1 + \varepsilon)^2$ alongside vanishing `(Jet2.var.mul Jet2.var).mul Jet2.var`, and the four-square integer norms across all twelve `Hurwitz.Core` and six `S5.Generator` constructors.

Clauses 3 and 4 evaluate $\frac{D(D-3)}{2}$ at $D = 3, 4, 5$ to $0, 2, 5$, cancel signed abelian pairs in $d_2(d_1 e)$, and induct on `extra` using the identity action of `advance` on halted states. The full proof is checked by the Lean kernel.
:::

The next three geometric checks have their own hypotheses. A prescribed target space for curl or a prescribed transport algebra gives a conditional dimension result. Midpoint subdivision checks a particular construction.

1. **Same-dimensional curl (`MODEL` + `manual derivation`).** Suppose the bivector components of oriented circulation must correspond one-to-one to vector components of the same $d$-dimensional Euclidean direction space. Then $\Lambda^2(\mathbb Q^d)$ and $\Lambda^1(\mathbb Q^d)$ must have equal dimension. For $d\ge2$, the standard metric and orientation give a Hodge star from degree two to degree $d-2$. Including the zero-dimensional second exterior power at $d=1$ gives the following comparison.

   $$
   \dim\Lambda^2(\mathbb{Q}^d) \;=\; \dim\Lambda^1(\mathbb{Q}^d) \;\Longleftrightarrow\; \frac{d(d - 1)}{2} \;=\; d \;\Longleftrightarrow\; d^2 - 3d \;=\; 0 \;\Longrightarrow\; d \;=\; \mathbf{3} \quad (d \ge 1). \tag{32.9.1}
   $$

   The exterior powers show how this condition treats each dimension.

   - **$d=1$.** $\binom{1}{2}=0$, so there are no bivector components.
   - **$d=2$.** $\binom{2}{2}=1$, and Hodge duality gives an intrinsic scalar curl. The planar rotation group $\mathrm{SO}(2)$ is abelian.
   - **$d=3$.** $\binom{3}{2}=3$, and the Hodge star takes bivectors to vectors. Counting the independent basis elements in each degree gives $(1,3,3,1)$. [`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1) gives a separate identity, the vanishing of two successive simplicial coboundaries, with no dimension condition on the vertex set. If we also take $D=d+1=4$, the polarization count in [`graviton_polarizations_three_four_five`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five) is $2$.
   - **$d\ge4$.** There are more bivector than vector components, so the stipulated one-to-one correspondence fails. In four Euclidean dimensions the two-forms still split into Hodge eigenspaces.

   $$
   \begin{aligned}
   d = 3:\quad &\dim\Lambda^\bullet(\mathbb{Q}^3) = (\mathbf{1, 3, 3, 1}), \qquad \star : \Lambda^2(\mathbb{Q}^3) \xrightarrow{\;\sim\;} \Lambda^1(\mathbb{Q}^3), \qquad \mathfrak{so}(3) \cong \mathfrak{su}(2)\;\;(\text{simple}), \\
   d = 4:\quad &\dim\Lambda^\bullet(\mathbb{Q}^4) = (1, 4, \mathbf{6}, 4, 1), \qquad \star^2\big|_{\Lambda^2} = +1 \;\Longrightarrow\; \mathfrak{so}(4) \;\cong\; \mathfrak{su}(2)_L \oplus \mathfrak{su}(2)_R \;\;(6 = 3 + 3).
   \end{aligned}
   $$

   The $3+3$ split in four dimensions counts components of self-dual and anti-self-dual two-forms. The `MODEL` condition asks curl to return a vector in the same space. More general two-form field equations can be stated in other dimensions. See [§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md).

2. **Norm-preserving, noncommutative, associative spinor transport (`MODEL` + `Literature` + `manual derivation`).** For recentering $p\ominus_{\mathcal Q}a=\overline a\cdot p$, the model requires a bilinear, unital, associative, noncommutative multiplication on a carrier of dimension $1+d$, with a multiplicative Euclidean norm squared $\lVert ab\rVert^2=\lVert a\rVert^2\lVert b\rVert^2$. The rational multiplication and the norm identity extend to the reals. The positive multiplicative norm makes left and right multiplication by any nonzero element invertible. Hurwitz's theorem restricts the total real dimension of a normed division algebra to $\{1,2,4,8\}$. Frobenius's associative case leaves $\mathbb R,\mathbb C,\mathbb H$, among which only $\mathbb H$ is noncommutative (`Literature`). These assumptions therefore select $d=3$, with the rational quaternions as an example. For comparison, the rational Cayley octonions $\mathbb O(\mathbb Q)=\mathbb H(\mathbb Q)\oplus\mathbb H(\mathbb Q)\ell$ have multiplication $(a,b)(c,d)=(ac-\overline d b,\, da+b\overline c)$. The basis elements $o_1=(i,0)$, $o_2=(j,0)$, and $o_4=(0,1)$ give the following associator by direct multiplication.

   $$
   \begin{aligned}
   d = 3\;\bigl(\mathbb{H}(\mathbb{Q})\bigr):&\quad ij = k \neq -k = ji, \qquad (ij)k = k^2 = \mathbf{-1} \;=\; i^2 = i(jk), \\
   d = 7\;\bigl(\mathbb{O}(\mathbb{Q})\bigr):&\quad (o_1 o_2)o_4 = (k, 0)(0, 1) = \mathbf{+(0, k)} \;\neq\; \mathbf{-(0, k)} = (0, ji) = (i, 0)(0, j) = o_1(o_2 o_4).
   \end{aligned} \tag{32.9.2}
   $$

   The nonzero associator $[o_1,o_2,o_4]=2(0,k)$ means the two bracketings give opposite components. On the imaginary quaternions, with the standard orientation, the Hodge identification is $\star(u\wedge v)=\tfrac12(uv-vu)$. The first two checks thus share this geometric structure in three dimensions. [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit) and [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five) check norms of specific representatives.

3. **Midpoint subdivision and the central core $\Delta(d,2)$ (`MODEL` + `manual derivation` / `NUM`).** Project the positive orthant of $S^{d-1}$ radially onto $\sum_i x_i=1$ to obtain the affine simplex with vertices $\mathbf e_i$. Each spherical midpoint ray is represented by $\mathbf m_{ij}=\mathbf e_i+\mathbf e_j$, with affine midpoint $\mathbf m_{ij}/2$. Cutting off the $d$ corner simplices leaves the core $\tfrac12\Delta(d,2)$ with $\binom d2$ vertices. Requiring the core itself to be a simplex of the parent's dimension gives $\binom d2=d$. This is the same count as in the first check, once for pairs of vertices and once for pairs of coordinate axes. If we require only that the full-dimensional pieces produced directly by the midpoint cuts are simplices, the nondegenerate cases $d=2,3$ both qualify.

   - **$d=2$.** The quadrant arc splits into two arcs at the ray $(1,1)$. Both are simplices. The core is a point, so the additional same-dimensional core condition fails.
   - **$d=3$.** An octant of the readout sphere $S^2$ splits into a central triangle and three corner triangles. Axis permutations $S_3$ preserve the subdivision. The three central midpoint representatives have pairwise inner product $1$, so their normalized overlaps are $\frac12$ and their Gram determinant is $\frac12$. A corner triangle has determinant $\frac14$, as in [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter).
   - **$d=4$.** The positive orthant of $S^3$ in the four-coordinate carrier is a spherical tetrahedron. Its affine image has six edge midpoints, which form an octahedral core.

   $$
   \begin{aligned}
   d = 3:\quad &\bigl\lvert\mathcal{M}_3\bigr\rvert = \binom{3}{2} = \mathbf{3} = d, \qquad \det\mathbf{G}_3^{\mathrm{core}} = \frac{1}{2}, \qquad \det\mathbf{G}_3^{\mathrm{corner}} = \frac{1}{4} \quad (\mathbf{1 + 3 = 4}\text{ pure }2\text{-simplices, }S_3\text{-isotropic}), \\
   d = 4:\quad &\bigl\lvert\mathcal{M}_4\bigr\rvert = \binom{4}{2} = \mathbf{6} \neq 4, \qquad \operatorname{dot}_4\bigl((1,1,0,0),(0,0,1,1)\bigr) = \mathbf{0} \;\neq\; \mathbf{1} = \operatorname{dot}_4\bigl((1,1,0,0),(1,0,1,0)\bigr), \\
   &\Delta(4, 2) \cong \text{regular octahedron}, \qquad \text{choose one diagonal for a triangulation with no new vertices}\;\Longrightarrow\; S_4\;(24) \;\longrightarrow\; D_4\;(8).
   \end{aligned} \tag{32.9.3}
   $$

   The six midpoint representatives form three pairs of opposite vertices $\{(1,1,0,0),(0,0,1,1)\}$, $\{(1,0,1,0),(0,1,0,1)\}$, and $\{(1,0,0,1),(0,1,1,0)\}$. An opposite pair has inner product $0$ and squared distance $4$. Adjacent vertices have inner product $1$ and squared distance $2$. In the affine simplex, each corner tetrahedron occupies $\frac18$ of the parent volume, so the core occupies half. A subdivision into four tetrahedra using only the six given vertices must choose one of the three inner diagonals. Its stabilizer in $S_4$ is the group $D_4$ of order eight. The resulting triangulation breaks the symmetry of the octahedron, which itself retains $S_4$. The chair-tiling constructions in [§30.9](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) give a comparison (`Literature`).

   **The 24-cell on the unit-quaternion carrier (manual derivation).** Across the sixteen sign orthants of $S^3$, all edge midpoint directions are represented by the $24$ vectors $\pm\mathbf e_i\pm\mathbf e_j$ with $i<j$ and independent signs. Their convex hull is the regular 24-cell, described by $|x_i|\le1$ and $\sum_i |x_i|\le2$. In each sign orthant the resulting vertices have at most two nonzero coordinates, each of absolute value $1$. The origin and the single-coordinate points are averages of two-coordinate points. Expanding the absolute values gives eight axial and sixteen sign-vector supporting hyperplanes. On each hyperplane six vertices form a regular octahedron. The sixteen diagonal facets are the cores $\Delta(4,2)$ of the orthants. The eight axial cells are the radial images of the facets assembled from the corner tetrahedra around each axis. The outward unit normals are the eight signed coordinate units and the sixteen vectors $(\pm1,\pm1,\pm1,\pm1)/2$, precisely the $24$ Hurwitz units. Left and right multiplication $x\mapsto ux\overline v$ by these units is orthogonal and permutes the normals, hence the octahedral cells. Antipodal identification pairs the cells, giving the four axial and eight diagonal representatives of `Hurwitz.Core`. These octahedra lie on the $S^3$ carrier. Four-way subdivision of triangles takes place on the readout sphere $S^2$.

---

## 32.9.2 Third-Level Counts, the Six-Prime Register, and the Hopf Link {#sec-ch32-09-2}

At the third level we can compare the face count with the number of matrix slots, then ask what the prime factors and linking number record. The following twelve frozen declarations give the relevant mathematical results within their respective domains.

::: {.theorem #thm-ch32-dim3-klein64-hopf-gram-primes-anchors title="Three-Anchor Gram Positivity & Two-Axis Finite Words, Ternary Quaternion Isomorphism & Heap Invariance, Grand Unification D = 4 Uniqueness, Hopf Ray Kernel & Double-Cover Pinching Pythagoras, Prime Free Monoid & Quarter-Depth, and Cayley Antipodal Closure & Single-Chart Discontinuity" lean="D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff,D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant,D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.grand_unification_unique_dimension_four,D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes,D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure,D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous"}
Within the frozen declaration set pinned at the commit resolved by this edition's lockfile, the following five groups of twelve theorems hold:

1. **Three-anchor real Gram determinant positivity and two-axis finite rotation word generation on $\mathbb{R}^3$** ([`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff), [`two_axis_finite_word`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word)): In any real inner-product space $E$, vectors $u, v, w \in E$ satisfy $0 < \det(\operatorname{threeAnchorGram}(u, v, w)) \iff \operatorname{LinearIndependent}_{\mathbb{R}}(!\,[u, v, w])$; on $\mathrm{Space} = \mathbb{R}^3$, any axes $a, b$ satisfying $\langle a, b\rangle_{\mathbb{R}}^2 < \lVert a\rVert^2\lVert b\rVert^2$ generate for every $R \in \mathrm{Orthogonal}$ with $\operatorname{determinant}(R) = 1$ a finite list $l$ satisfying $\operatorname{IsAxisWord}(a, b, l)$ and $l.\mathrm{prod} = R$;

2. **Ternary-comparison unit-quaternion isomorphism, rational heap overlap invariance, and Grand Unification uniqueness of $D = 4$** ([`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant), [`grand_unification_unique_dimension_four`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.grand_unification_unique_dimension_four)): Every noncommutative, chain-connected, zero-touching, feature-rank-$5$, reading-complete ternary comparison structure $M$ admits for any $o \in M$ a `tri`- and `kappa`-preserving bijection $u : M \simeq \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ with $u(o) = 1$; for all integral quaternions $a, b$ and nonzero integral quaternions $u, v$, rational heap translation preserves overlap, and for $D \ge 3$ the fourfold conjunction of positive Weyl dimension, summable leading null-cone weight, unit Maxwell conformal weight, and transverse dimension $D - 2 = 2$ holds exclusively at $D = 4$:

   $$
   \kappa\bigl(\operatorname{triad}(a,u,v),\, \operatorname{triad}(b,u,v)\bigr) \approx \kappa(a, b), \quad \Bigl(0 < \dim_{\mathbb{R}}\mathrm{Weyl}(D) \land \operatorname{Summable}\bigl(\operatorname{leadingModeWeight}(D)\bigr) \land \bigl(\forall\Omega > 0,\, \operatorname{maxwellConformalWeight}(D,\Omega)=1\bigr) \land D - 2 = 2\Bigr) \iff D = 4;
   $$

3. **Quaternion Hopf ray kernel, circle double-cover $360^\circ$ sheet flip, and pinching Hilbert–Schmidt Pythagorean decomposition** ([`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)): The unique continuous lift of `fullTurn` under the squaring double cover from $+1$ ends at $-1$, while every $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ and every `rho : QubitMatrix` obey:

   $$
   \operatorname{rayKernel}(x, y) = \frac{1}{2}\bigl(1 + \langle\operatorname{hopf}(x), \operatorname{hopf}(y)\rangle_{\mathbb{R}}\bigr), \qquad \langle\rho, \rho\rangle_{\mathrm{HS}} = \langle\operatorname{pinching}(\rho), \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}} + \langle\rho - \operatorname{pinching}(\rho), \rho - \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}};
   $$

4. **Free commutative monoid on primes and arithmetic-horizon integer dyadic quarter-depth soundness** ([`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes), [`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound)): Multiplicative $\mathbb{N}_+$ is isomorphic to the free commutative monoid on `Nat.Primes` with $\operatorname{factorization}(mn, p) = \operatorname{factorization}(m, p) + \operatorname{factorization}(n, p)$; and for naturals $c, d, p, q, N$ with $0 < d$ and $0 < p$, $\operatorname{quarterDepth}(c, d, p, q) \le N$ implies $c \cdot q < (d \cdot p) \cdot 4^{N+1}$;

5. **Division-free projective antipodal closure and universal discontinuity of single-chart real shell decoders** ([`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure), [`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous)): For every nonzero integer $p \neq 0$, the antipodal slot $(p, 0)$ evaluates without division by zero to $\kappa(p, 0) \approx 0$, $\operatorname{spread}(p, 0) \approx 1$, $\operatorname{cayleyX}(p, 0) \approx -1$, and $\operatorname{cayleyY}(p, 0) \approx 0$; and on any rational circle shell $N \in \mathbb{Q}_{>0}$, although a real right-inverse decoder on `shellReadings N` exists, **every** single-chart right-inverse decoder $f : \mathbb{R} \to \mathbb{R}$ fails relative shell continuity (`¬ ContinuousWithinAt f (shellReadings N) (measured N a b)`) at every rational shell point $(a, b) \in \mathbb{Q}^2$ ($a^2 + b^2 = N$).
:::

::: proof
Clauses 1 and 2 combine Gram kernel triviality, alternating spherical-band conjugation, rank-five Gram quaternion embedding, integral-quaternion norm cancellation, and the fourfold intersection of `weylDim_pos_iff` ($D \ge 4$), `leadingModeWeight_summable_iff` ($D \le 5$), `maxwellConformalWeight_eq_one_iff` ($D = 4$), and $D - 2 = 2$; Clause 3 expands $\operatorname{hopf}(x) = x\mathbf{i}x^*$, the half-angle lift $\operatorname{Circle.exp}(\pi t)$, and diagonal/off-diagonal Hilbert–Schmidt orthogonality.

Clauses 4 and 5 apply unique prime factorization on $\mathbb{N}_+$, induct on recursion fuel in `quarterDepth` for $4^{N+1}$, evaluate homogeneous ratios directly at $q = 0$, and use a rational mirror sequence approaching the same reading with a different decoded limit to establish relative discontinuity on the shell. The full proof is checked by the Lean kernel.
:::

The next three checks make the assumptions on depth, prime factors, and topology explicit.

1. **Face and matrix slot counts at a fixed depth (`MODEL` + `manual derivation`).** Under the model's counting rule, the faces of one $(d-1)$-dimensional spherical orthant multiply by $2^{d-1}$ at each level, giving $N_{\mathrm{cell}}(d,L)=2^{(d-1)L}$ after $L$ subdivisions. The matrix uses all $2^d$ orthants as row and column indices and has $N_{\mathrm{op}}(d)=2^{2d}$ slots. These are entries of a full matrix. Density operators also satisfy constraints such as symmetry, positivity, and normalization. [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) gives the pinching identity for a two-by-two operator.

   [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube) gives cubic nilpotency of the step variable in the chosen second-order jet algebra. [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable) gives stability once a program reaches a halting state. Both results concern their own algebra or program and provide no identification with geometric subdivision. The table uses the single-frame cutoff $L_{\max}=3$ chosen in [§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md).

   $$
   \begin{aligned}
   N_{\mathrm{cell}}(d,3) = N_{\mathrm{op}}(d) &\;\Longleftrightarrow\; \bigl(2^{d-1}\bigr)^3 = \bigl(2^d\bigr)^2 \;\Longleftrightarrow\; 2^{3d - 3} = 2^{2d} \;\Longleftrightarrow\; 3d - 3 = 2d \;\Longleftrightarrow\; d = \mathbf{3}, \\
   \bigl(N_{\mathrm{cell}}(d,3),\, N_{\mathrm{op}}(d)\bigr)_{d=1,2,3,4,7} &\;=\; \bigl((1,4),\; (8,16),\; \mathbf{(64,64)},\; (512,256),\; (262{,}144,\, 16{,}384)\bigr).
   \end{aligned} \tag{32.9.4}
   $$

   With $L$ free, equality requires $(d-1)L=2d$. There is no solution for $d=1$. For $d\ge2$, $L=2+2/(d-1)$, so the positive integer solutions are $(d,L)=(2,4),(3,3)$. The aperture alignment $2^{-L}=2^{-d}$ used in [§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md) imposes $L=d$. Starting from $d=3$ to select $L=3$ by that alignment, then substituting the chosen depth in (32.9.4) to justify $d=3$, makes the two arguments circular.

   At $d=L=3$, the $64$ fine faces of one octant and the $64$ slots of an $8\times8$ matrix have the same cardinality. In the level-by-level reading of [§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md), the addresses label Pauli strings on three two-level factors and the slots label matrix units. The two bases describe the same complex matrix algebra. [@thm-klein64-slot-symmetry] gives the parity restriction when a labeling must preserve slot multiplication. The comparisons $8<16$ at $d=2$ and $512>256$ at $d=4$ concern the two counts at the fixed depth used here. Aperture alignment gives $\varepsilon_{\mathrm{self}}=2^{-3}=\tfrac18$, and $M_6$ denotes the six-prime product.

2. **The two-square obstruction and the third-level prime register (`Literature` + `manual derivation` / `NUM`).** [`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes) describes prime factorization in the multiplicative monoid of positive naturals. For coprime integers $x,y$, no prime $p\equiv3\pmod4$ divides $x^2+y^2$, since that would make $-1$ a square modulo $p$. This obstruction applies at every depth of the planar edge-sum subdivision. The chosen three-dimensional octant and three levels of primitive edge sums produce the squared norms $6,14,22$, recovering the primes $3,7,11$ missed in two dimensions.

   $$
   \begin{aligned}
   d = 2,\ L = 3:\quad &\mathcal{N}_3^{(2\mathrm{D})} = \{1,2,5,10,13\} \;\Longrightarrow\; \mathcal{P}_3^{(2\mathrm{D})} = \{2,5,13\}, \\
   d = 3,\ L = 3:\quad &(1,1,2)\mapsto 6,\; (1,2,3)\mapsto 14,\; (2,3,3)\mapsto 22 \;\Longrightarrow\; \mathcal{P}_3^{(3\mathrm{D})} = \{2,3,5,7,11,13\},\quad M_6 = 30{,}030.
   \end{aligned} \tag{32.9.5}
   $$

   A construction in $d\ge4$ that includes the same three-coordinate faces can also cover the six primes in $[2,13]$. The additional rule requires every generated squared norm to satisfy $N\equiv1,2\pmod4$. If the octahedral core is triangulated and the edge sum is taken along an inner diagonal, the result is $(1,1,1,1)$, of squared norm $4$. This violates the additional congruence. Its normalized direction $\tfrac12(1,1,1,1)$ is a Hurwitz unit on $S^3$.

3. **Euler characteristic of the projective quotient and the Hopf link (`MODEL` + `Literature`).** This check takes the antipodal quotient $\mathbb{RP}^d=S^d/\{\pm1\}$ as a model choice. [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure) computes four rational readings at the slot $(p,0)$ for $p\ne0$. [`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous) gives existence of decoders on positive rational circle shells and relative discontinuity at each rational shell-point reading. The quotient has one cell in each degree, so its Euler characteristic depends on parity. In even dimensions the nonzero Euler characteristic obstructs a nowhere-vanishing tangent vector field.

   The two solid tori of [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md) lie in $S^3$. Their core circles can be taken as $\{(z,0):|z|=1\}$ and $\{(0,z):|z|=1\}$. In the complement of the first core, the phase $z_2/|z_2|$ winds once along the second core, giving linking number $\pm1$ according to orientation. Codimension two gives a transverse circle. For $d\ge4$ the transverse sphere is simply connected, and the classical Hopf link, when embedded in higher-dimensional Euclidean space, can be unlinked using an extra dimension. The link calculation concerns $S^3$, the Euler characteristic concerns the carrier's projective quotient, and the readout sphere is $S^2$. [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf) verifies a ray-kernel identity and [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) verifies path lifting in the circle double cover. The linking number comes from classical topology.

   $$
   \begin{aligned}
   \chi(\mathbb{RP}^d) = \frac{1 + (-1)^d}{2} = 0 &\;\Longleftrightarrow\; d \equiv 1 \pmod 2, \\
   d \ge 2 \;\land\; \pi_1\bigl(S^{d-2}\bigr) \cong \mathbb{Z} &\;\Longleftrightarrow\; d = 3, \qquad \forall d \ge 4,\;\; \pi_1\bigl(S^{d-2}\bigr) = 0.
   \end{aligned} \tag{32.9.6}
   $$

The table gives the conditions and finite counts. Its final row records the parts that hold and where the combined check fails.

| Model Condition and Count | $d=1$ | $d=2$ | $d=3$ | $d=4$ | $d=7$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Same-dimensional curl** | $0\ne1$ | $1<2$, scalar curl | $3=3$, Hodge duality | $6>4$, split $3+3$ | $21>7$ |
| **2. Norm-preserving associative transport in $1+d$ dimensions** | $\mathbb Q(i)$ is commutative | Total dimension $3$ is excluded | $\mathbb H(\mathbb Q)$ preserves norms and is noncommutative and associative | Total dimension $5$ is excluded | Octonions are nonassociative |
| **3. Same-dimensional midpoint core** | No midpoints | Two simplices meeting at a point | Triangular core with $S_3$ symmetry | Octahedral core, with $S_4$ broken by choosing a diagonal | A $21$-vertex hypersimplex |
| **4. Faces and matrix slots at $L=3$** | $1<4$ | $8<16$ | $64=64$ | $512>256$ | $262{,}144>16{,}384$ |
| **5. Primes at $L=3$ and the extra congruence** | Norm $1$ has no prime factors | $\{2,5,13\}$, missing $3,7,11$ | $\{2,3,5,7,11,13\}$, norms squared are $1,2\bmod4$ | Three-coordinate faces contain all six primes, and the stated diagonal split gives $4\equiv0\bmod4$ | Contains the same faces and congruence counterexample |
| **6. Euler characteristic of the quotient and linking in the carrier** | $\chi=0$, no codimension-two core circle | $\chi=1$, no Hopf link | $\chi=0$, linking number $\pm1$ in $S^3$ | $\chi=1$, transverse sphere $S^2$ | $\chi=0$, transverse sphere $S^5$ |
| **Joint outcome** | Euler condition holds, and none of the other full conditions holds | Both pieces of the arc are simplices, and the extra same-dimensional core condition fails | All conditions are compatible at the chosen $L=3$ | Octahedral cells and the six primes persist, while same-dimensional curl and other conditions fail | Prime coverage and $\chi=0$ hold, while associative transport and other conditions fail |

---

## 32.9.3 Model Conditions, Finite Checks, and the Transition to Quadratic and Cubic Laws {#sec-ch32-09-3}

Taken together, the conditions give a compatibility check for the `Klein64` construction.

::: {.definition #def-ch32-klein64-three-dimensional-uniqueness-sieve title="Six Compatibility Conditions for the Klein64 Construction (MODEL)"}
For the `RFOG` comparison, take a positive integer $d\ge1$ and check these conditions.

1. **Same-dimensional curl.** Require $\binom d2=d$ so Hodge duality can send bivectors to vectors.
2. **Spinor transport.** Require a unital, norm-preserving, noncommutative, associative division multiplication on the $(1+d)$-dimensional carrier.
3. **Midpoint core.** Require the midpoint subdivision of a positive orthant in $S^{d-1}$ to leave a simplex core of the parent's dimension and to preserve $S_d$ axis-permutation symmetry.
4. **Equal counts.** Fix the single-frame depth $L_{\max}=3$ and require the $2^{3d-3}$ faces of one orthant to match the $2^{2d}$ matrix slots indexed by all the orthants.
5. **Six primes and a congruence.** For the chosen third-level primitive edge-sum rule, require coverage of $\{2,3,5,7,11,13\}$ and require every generated squared norm to satisfy $N\equiv1,2\pmod4$.
6. **Quotient and link.** Require $\chi(\mathbb{RP}^d)=0$ and a nontrivial Hopf link of the specified core circles in the carrier, in codimension two.

The first condition already forces $d=3$. The three-dimensional constructions above meet the other conditions. The core count in the third condition uses the same equation as the first, the fourth fixes the depth, and the Euler condition on its own only constrains parity. The singleton solution concerns this conjunction of model conditions. If the model also assigns one time dimension, $D=d+1=4$. [`grand_unification_unique_dimension_four`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.grand_unification_unique_dimension_four) verifies a conjunction for natural-number dimensions $D\ge3$. Its Hodge two-form degree condition $D-2=2$ already fixes $D=4$. The graviton polarization count is a separate result.
:::

The next five checks use integer and rational arithmetic (`manual derivation` / `NUM`).

::: {.example #ex-ch32-why-three-dimensions-finite-audit title="Five Finite Arithmetic Checks"}
We check each finite witness across $d \in \{1, \dots, 8\}$ and low-dimensional integer lattices with zero floating-point approximation (`manual derivation` / `NUM`):

1. **Witness 1 (Exterior curl co-dimensionality filter)**: Evaluating $\bigl(\binom{d}{2}\bigr)_{d=1}^8 = (0, 1, \mathbf{3}, 6, 10, 15, 21, 28)$ against $(1, 2, \mathbf{3}, 4, 5, 6, 7, 8)$ isolates the unique root:

   $$
   \Bigl\{\, d \in \{1,\dots,8\} \;\Big|\; \frac{d(d - 1)}{2} = d \,\Bigr\} \;=\; \mathbf{\{3\}};
   $$

2. **Witness 2 (face and matrix slot counts at fixed $L=3$)**: Evaluating $\bigl(N_{\mathrm{cell}}(d,3), N_{\mathrm{op}}(d)\bigr) = \bigl(2^{3d-3}, 2^{2d}\bigr)$ across $d \in \{1, \dots, 8\}$ gives `(8, 16)` at $d = 2$, **`(64, 64)`** at $d = 3$, `(512, 256)` at $d = 4$, and `(262144, 16384)` at $d = 7$, isolating:

   $$
   \bigl\{\, d \in \{1,\dots,8\} \;\big|\; 2^{3d - 3} = 2^{2d} \,\bigr\} \;=\; \mathbf{\{3\}} \qquad \bigl(N_{\mathrm{cell}}(3) = 64 = N_{\mathrm{op}}(3)\bigr);
   $$

3. **Witness 3 (triangular and octahedral midpoint cores)**: Enumerating $\mathcal{M}_3 = \{(1,1,0), (1,0,1), (0,1,1)\}$ against $\mathcal{M}_4 = \{(1,1,0,0), (1,0,1,0), (1,0,0,1), (0,1,1,0), (0,1,0,1), (0,0,1,1)\}$ separates their counts and inner products explicitly:

   $$
   \lvert\mathcal{M}_3\rvert = \mathbf{3},\quad \lvert\mathcal{M}_4\rvert = \mathbf{6} \neq 4,\quad \operatorname{dot}_4\bigl((1,1,0,0),(0,0,1,1)\bigr) = \mathbf{0} \neq \mathbf{1} = \operatorname{dot}_4\bigl((1,1,0,0),(1,0,1,0)\bigr);
   $$

4. **Witness 4 ($L = 3$ active primes among `[2, 3, 5, 7, 11, 13]`)**: Three-level unreduced mediant splitting on the 2D quadrant arc yields $9$ coprime vertices $\{(1,0),(3,1),(2,1),(3,2),(1,1),(2,3),(1,2),(1,3),(0,1)\}$ with norms $\{1, 2, 5, 10, 13\}$, giving $\mathcal{P}_3^{(2\mathrm{D})} = \{2, 5, 13\}$ (missing **`3, 7, 11`**); three-level splitting on the 3D octant yields $45$ primitive vertices with norms $\{1, 2, 5, 6, 10, 13, 14, 18, 21, 22\}$, giving **$\mathcal{P}_3^{(3\mathrm{D})} = \{2, 3, 5, 7, 11, 13\}$** (`6 / 6` complete);

5. **Witness 5 (Hurwitz quaternion associativity vs. octonion associator leakage)**: On quaternion units, $i j = k \neq -k = j i$ while $(i j) k = k \cdot k = \mathbf{-1}$ equals $i (j k) = i \cdot i = \mathbf{-1}$; on Cayley–Dickson octonion pairs $(a,b)(c,d) = (ac - \overline{d}b,\, da + b\overline{c})$ with $o_1 = (i, 0),\, o_2 = (j, 0),\, o_4 = (0, 1)$, direct multiplication yields:

   $$
   (o_1 o_2) o_4 = (k, 0)(0, 1) = \mathbf{+(0, k)} \;\neq\; \mathbf{-(0, k)} = (i, 0)(0, j) = o_1 (o_2 o_4), \qquad [o_1, o_2, o_4] = \mathbf{2(0, k)} \neq (0, 0).
   $$

| Cross-Dimensional Finite Witness | $d = 2$ or $d = 4 / 7$ Contrast Output | $d = 3$ (`Klein64`) Exact Output | Result |
| :--- | :---: | :---: | :--- |
| **1. Curl filter $\{d \le 8 : \binom{d}{2}=d\}$** | $d=2 \mapsto 1\neq 2$; $d=4 \mapsto 6\neq 4$ | $d = 3 \mapsto \mathbf{3 = 3}$ | Singleton **$\{3\}$** |
| **2. Fixed-depth count $\{d \le 8 : 2^{3d-3}=2^{2d}\}$** | $d=2:(8,16)$; $d=4:(512,256)$; $d=7:(262144,16384)$ | $d = 3 : \mathbf{(64, 64)}$ | Singleton **$\{3\}$** |
| **3. Midpoint core count & dot spectrum** | $\lvert\mathcal{M}_4\rvert = \mathbf{6 \neq 4}$, dots $\{0, 1\}$ | $\lvert\mathcal{M}_3\rvert = \mathbf{3}$, dots $\{1\}$ | $d=4$ has an octahedral core |
| **4. $L=3$ active primes (`[2..13]`)** | $\mathcal{P}_3^{(2\mathrm{D})} = \{2, 5, 13\}$ (misses `3,7,11`) | **$\mathcal{P}_3^{(3\mathrm{D})} = \{2, 3, 5, 7, 11, 13\}$** | All six listed primes occur |
| **5. Hurwitz basis associativity check** | Octonions $(o_1 o_2)o_4 = +(0,k) \neq -(0,k) = o_1(o_2 o_4)$ | Quaternions $ij = -ji = k$, **$(ij)k = -1 = i(jk)$** | The $d=7$ octonion example is nonassociative |
:::

::: {.remark #rem-ch32-why-three-dimensions-epistemic-boundary title="Literature and Evidence for Dimensional Claims (Literature / OPEN)"}
The claims in this section have the following support.

1. **Kernel verification.** The eight declarations in [@thm-ch32-dim3-klein64-omega-axiom-free-anchors] have empty axiom lists on the official backend. Seven use `OmegaMath`, and the graviton polarization count uses only `Init`. The twelve declarations in [@thm-ch32-dim3-klein64-hopf-gram-primes-anchors] give general results including the rank-five isomorphism, the Hopf ray reading, and single-chart decoding.

2. **Tier 2 — Classical history of spatial dimensionality and pure-mathematics literature (`Literature`, not formalized beyond the declarations above)**: Dynamical arguments singling out $d = 3$ via inverse-square flux, stable Newtonian/Bohr central-force orbits, and tail-free Huygens wave propagation originate with I. Kant (*Gedanken von der wahren Schätzung der lebendigen Kräfte* §§9–11, 1747) and P. Ehrenfest (*Proc. Amsterdam Acad.* **20**, 200–209, 1917; *Ann. Phys.* **366**, 440–446, 1920); the $\{1, 2, 4, 8\}$ normed division-algebra theorem is due to A. Hurwitz (*Nachr. Ges. Wiss. Göttingen*, 309–316, 1898; associative case by F. G. Frobenius, 1878); the two-square modulo-$4$ prime obstruction and three-square modulo-$8$ theorem stem from P. de Fermat (1640), L. Euler (1749/1754), and A.-M. Legendre (*Essai sur la théorie des nombres*, 1797/1798); the $S^3 \to S^2$ linking invariant and ambient unlinking of disjoint $1$-circles in $\mathbb{R}^d$ ($d \ge 4$) follow H. Hopf (*Math. Ann.* **104**, 637–665, 1931) and H. Seifert & W. Threlfall (*Lehrbuch der Topologie*, Teubner, 1934); and 3D `Chair44` homochiral locking versus symmetric lock-marked 4D hyperchair coarse-graining failure follows I. Tsiokos (*arXiv:2609.19214v1*, 2026), F. Flicker (*arXiv:2609.23783*, 2026), C. Goodman-Strauss (*arXiv:2609.24779*, 2026), and D. Kamenetsky (*arXiv:2610.00916*, 2026);

3. **Manual derivation and finite arithmetic (`NUM`).** The dimension equation, fixed-depth counts, supporting hyperplanes of the 24-cell, and five checks in [@ex-ch32-why-three-dimensions-finite-audit] have explicit calculations.

4. **Model and open problems (`MODEL` / `OPEN`).** [@def-ch32-klein64-three-dimensional-uniqueness-sieve] gives compatibility conditions for the construction. The open problems are deriving continuum $3+1$D nonlinear Einstein dynamics and matter couplings from the discrete `Klein64` grid ([@prob-ch34-gravity-dynamics-and-coupling]), deriving three-generation fermion masses and continuous Standard Model couplings without free parameters ([@prob-ch34-sm-generations-and-couplings]), and closing AF-GUT renormalization-group thresholds and proton-stability bounds ([@prob-ch39-af-gut-threshold-and-proton-stability]).
:::

With $d=3$ chosen, the positive diagonal ray $x_1=x_2=x_3=x>0$ separates the quadratic metric condition $3x^2=1$ from the cubic ternary volume condition $3x^3=1$. On the planar unit circle, $2x^2=1$ gives a coincidence of dimension and degree. The next section uses this distinction to discuss rational three-cubes and models built from a pure cubic field and a circulant cubic determinant.

$$
\begin{aligned}
\text{§32.9 (taking }d=L=3\text{)}\quad &4^3=8^2=64,\qquad \mathcal P_3=\{2,3,5,7,11,13\}, \\
\text{§32.10 (3D quadratic–cubic split)}\quad &2x^2 = 1\;(d = p = 2) \;\xrightarrow{d = 3,\, x_i = x > 0}\; 3x^2 = 1\;(p = 2) \;\oplus\; 3x^3 = 1\;(p = 3).
\end{aligned}
$$

See **[§32.10 From 2x² = 1 to 3x² = 1 and 3x³ = 1: Splitting the Dimension–Degree Degeneracy, Rational Three-Cube Prime Completion, ℚ[x]/(3x³ − 1) Quark Confinement, and Sign-Free Emergent Lorentzian Cones](ch32-s10-cubic-ternary-norm-3x3-confinement-and-lorentz-cone.md#sec-ch32-cubic-ternary-norm-3x3-confinement-and-lorentz-cone)**.

::: {.viz src="klein64-why-three-dimensions-sieve-sandbox" height="620"}
Complete laboratory (`OMEGA//DIM3-SIEVE`): across candidate dimensions $d \in \{1, 2, 3, 4, 7\}$, the three-column dark laboratory runs five progressive dimension-sieve cards (`codimensional-bivector-field-closure`, `midpoint-simplex-vs-d4-octahedron-shattering`, `klein64-operator-geometry-zero-leakage`, `fermat-prime-blind-holes-vs-six-primes`, `hopf-link-and-associator-master-sieve`); the dual-lens toggle switches in place between `Math sieve: counts, Gram determinants and Lean (LEAN ✓ / NUM)` and `Physical reading: curl fields, coherence and topological locks (MODEL)`; cyan renders in-space axes, the `56` off-diagonal cells, and the six gap-free primes `{2, 3, 5, 7, 11, 13}`, magenta renders overflowing rotation planes, `d = 2` empty slots, `d = 4` ghost cells, and two-square blind holes `{3, 7, 11}`, violet renders rotation axes, duals, corner simplices, and the `8` diagonal cells, amber is reserved for the active dimension, active preset, and `#stageHandle`, and red is confined to the three `OPEN` boundaries in `#basis` and `#drawerEvidence` ([@prob-ch34-gravity-dynamics-and-coupling], [@prob-ch34-sm-generations-and-couplings], [@prob-ch39-af-gut-threshold-and-proton-stability]).
:::
