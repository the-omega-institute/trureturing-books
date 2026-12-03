# 30.8 Dissolving Five Euclidean Projection Illusions, Twin-Möbius Taiji Klein-Bottle Sewing, Throat Scale Reflux, and 720° Spinor Closure {#sec-ch30-mobius-klein-taiji-and-projective-throat-reflux}

> *"Yet we know that point, line, plane, sphere, and sphere-beyond-sphere are all actually projections, whereas the Taiji-sphere minimal circular-arc body feels to me like a Möbius strip and a Klein bottle."*

After [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) fused the one-eighth octant information atom $\mathcal{E}_{1/8}$ and the self-similar *Taiji* sphere into the minimal circular-arc body $\mathcal{B}_\Omega$, Chapter 30 probes the intrinsic manifold beneath its circular-arc geometry: **why are the five familiar Euclidean primitives on low-dimensional screens—"isolated point, severing line, two-sided plane, hollow spherical shell, and nested Russian-doll spheres-beyond-spheres"—all truncated projections in ontology? And why does the container-free, wall-free *Taiji* minimal circular-arc body close topologically and spinorially like two Möbius strips sewn into a single Klein bottle?**

Interlocking the $720^\circ$ one-sided spinor double cover of [§38.3](ch39-s03-spinors-and-spacetime.md), the Möbius mirror unity of [§38.8](ch39-s16-red-chamber-awakening-and-heaven-human-unity.md), the three-dimensional Clifford–Hopf *Taiji* manifold of [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md), and the self-contained "no-exterior" ternion particle of [§39.4](ch39-s27-self-contained-ternion-particle-and-no-exterior.md), we bring the two halves of the epigraph together. Homogeneous projective ternion space $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ supplies rational projective data, while continuous rotation loops run in $\mathbb{RP}^3$.

Enforcing our four-tier epistemic contract at the `trureturing@dev` revision selected by the book’s lockfile, we demarcate every claim upfront: unmasking the five Euclidean primitives as low-dimensional shadows of $\mathbb{T}_3(\mathbb{Q})$ and modeling the *Taiji* minimal circular-arc body as a boundaryless twin-Möbius Klein reflux cavity sewn along the `1/2` critical waist is designated **`MODEL` (interpretive model)** ([@def-ch30-mobius-klein-taiji-and-throat-reflux-model]); the lockfile records `axioms = []` for each of the six frozen `OmegaMath` theorems (blue **`LEAN ✓ · Axiom-free`**) grouped in [@thm-ch30-mobius-klein-omega-axiom-free-anchors], paired with eleven frozen theorems covering circle double-cover section nonexistence and history lifting, bilateral quaternion sign equivalence, six-beat and eight-beat spinor orbits, Cayley antipodal closure, positive homogeneous scaling, isotropic Schwarzschild throat inversion, spherical cycle two-sided separation, the Hopf ray kernel, and the rank-ten projective quaternion model in [@thm-ch30-mobius-klein-double-cover-throat-anchors] (green **`LEAN ✓`**); antipodal sign equivalence, Euler-characteristic additivity, Lawson's radial embedding, the fourth-coordinate embedding criterion for the laboratory bottle, the fixed-axis spinor endpoints, and the orientation-reversing integral isometry $\mathcal{J}$ follow by manual derivation. The five reflux benchmarks appear in [@ex-ch30-mobius-720-spinor-and-klein-throat-reflux-audit], and the lab's crossing and near-pair readings are marked **`NUM`**; and Möbius bands, Klein bottles, Jordan–Brouwer–Samelson separation and orientability theorems, the hairy-ball theorem, Lawson's $\tau_{2,1}$ surface, and $4\pi$ neutron spinor interferometry are isolated in [@rem-ch30-mobius-klein-lawson-jordan-brouwer-literature] (**`Literature` / `OPEN`**), while continuum 4D spin-$2$ gravitational emergence, horizon unitarity, and wormhole–entanglement duality remain strictly **`OPEN`** ([@prob-ch34-gravity-dynamics-and-coupling], [@prob-appendix-d-time-horizon], [@conj-er-equals-epr]).

---

## 30.8.1 Dissolving Five Euclidean Projection Illusions: Why Point, Line, Plane, Hollow Sphere, and "Spheres-Beyond-Spheres" Are Low-Dimensional Shadows {#sec-ch30-8-1}

The six frozen `OmegaMath` declarations below anchor simplicial coboundary nilpotency, finite closed-loop vanishing, choice-free two-cochain exactness, the `1/2` waist second-order rational jet, and orthogonal triad excess. At the `trureturing@dev` revision selected for publication, the book’s lockfile records `axioms = []` for each declaration, giving the blue **`LEAN ✓ · Axiom-free`** badge.

::: {.theorem #thm-ch30-mobius-klein-omega-axiom-free-anchors title="Zero-Axiom Simplicial Two-Step Coboundary Nilpotency, Closed-Loop Vanishing, Choice-Free Two-Cochain Exactness, Self-Dual Waist Rational 2-Jet, and Orthogonal-Triad Excess" lean="D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1 D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter"}
The six `OmegaMath` results fall into three groups.

1. **Two-Step Simplicial Coboundary Nilpotency, Closed Vertex-Chain Vanishing, and Explicit-Basepoint Two-Cochain Exactness** ([`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0), [`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1), [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop), [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)): Over any vertex type $V$ and `G : AddCommGroup A` obeying `laws : G.Laws`, every $f : C^0(V, A)$ and $e : C^1(V, A)$ satisfy $d_1(G, d_0(G, f))(x, y, z) = G.\mathrm{zero}$ and $d_2(G, d_1(G, e))(x, y, z, w) = G.\mathrm{zero}$ pointwise; every closed finite chain `chain : VertexChain V base base` at $\mathrm{base} \in V$ satisfies `chain.sum G (d0 G f) = G.zero`; and given an explicit vertex `base : V`, every $F : C^2(V, A)$ satisfies $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$;

2. **Self-Dual Waist Second-Order Rational Fidelity Jet** ([`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)): Under `Omega.Jet2.Equivalent`, the second-order fidelity jet at $x_0 = 1$ (`IntRatio.one`) satisfies $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$;

3. **Orthogonal Half-Turn Triad Quarter Gram Excess** ([`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)): Under `Omega.IntRatio.Equivalent`, the canonical integral quaternions $\mathbf{1} = (1,0,0,0)$, $p_{1/2} = (1,1,0,0)$, and $q_{1/2} = (1,0,1,0)$ satisfy $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$.
:::

::: proof
Clause 1 cancels alternating coboundary terms via commutativity and associativity in `G` to obtain $d_1 d_0 = 0$ and $d_2 d_1 = 0$, inducts structurally on finite vertex chains with `first = last = base` for loop vanishing, and witnesses exactness without choice via the explicit cone homotopy $e(x, y) := F(\mathrm{base}, x, y)$ and $d_1 H_2 + H_3 d_2 = \mathrm{id}$. Clauses 2 and 3 reduce directly by finite integer cross-multiplication under `Jet2.Equivalent` and `IntRatio.Equivalent`. The full proof is checked by the Lean kernel.
:::

Why does the opening half of the epigraph declare that "point, line, plane, sphere, and sphere-beyond-sphere are all actually projections"? Homogeneous projective ternion space $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3 = (\mathbb{Q}^4 \setminus \{\mathbf{0}\}) / \mathbb{Q}^\times$ supplies rational data. Every rational ray admits an integer representative. The continuous comparison below uses $\mathbb{R}^3$ and $\mathbb{RP}^3$ (`manual derivation` + `LEAN ✓` + `Literature`). On `ProjTernion`, positive integer scaling $(p(k+1), q(k+1))$ preserves projective overlap via [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale) (`LEAN ✓`), while **antipodal ray identification** under sign scaling $\lambda = -1$ holds identically on integer $4$-tuples by quadratic evenness (`manual derivation`, matching the unit-quaternion quotient `ProjectiveQuaternion` in [`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten) and [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff), `LEAN ✓`):

$$
\begin{aligned}
[w : x : y : z] &\;\equiv\; [-w : -x : -y : -z] \;\in\; \mathbb{QP}^3, \qquad \kappa(-p, -q) \;=\; \frac{\langle -p, -q\rangle^2}{\lVert -p\rVert^2\,\lVert -q\rVert^2} \;\equiv\; \kappa(p, q), \\
\mathbb{R}^3 \setminus S^2 &\;=\; U_{\mathrm{in}} \sqcup U_{\mathrm{out}} \;\;(\text{two-sided split}), \qquad\quad\; \mathbb{RP}^3 \setminus \mathbb{RP}^2 \;\cong\; B^3 \;\;(\text{one-sided connected}).
\end{aligned}
$$

In flat $\mathbb{R}^3$ and finite spherical rotation graphs ([`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides) `LEAN ✓` and the Jordan–Brouwer separation theorem, `Literature`), every closed embedded sphere severs ambient space into a disconnected interior and exterior; inside compact boundaryless $\mathbb{RP}^3$ ($\partial\mathbb{RP}^3 = \emptyset$), by contrast, an embedded projective plane $\mathbb{RP}^2 \subset \mathbb{RP}^3$ carries a nontrivial normal line bundle, so its complement $\mathbb{RP}^3 \setminus \mathbb{RP}^2 \cong B^3$ **remains connected**! Three dimension-dropping projections manufacture the five Euclidean illusions (`MODEL`):

1. **Longitudinal sightline collapse along Hopf fibers (producing `0D` points and hollow $S^2$ shells)**: Viewing head-on down the Hopf circle fiber $S^1 \hookrightarrow S^3 \to S^2$ ([`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)) crushes an entire internal phase circle into a featureless `0D` point and flattens the solid 3-manifold into a two-sided hollow $S^2$ rind ($\chi(S^2) = 2$);

2. **An affine chart on the real projective line and local charts on the real projective plane.** Deleting the point at infinity $[1:0]$ from the real projective circle $\mathbb{RP}^1\cong S^1$ leaves an affine chart parametrized by the real coordinate $p/q$ of $[p:q]$. The countable subset $\mathbb{QP}^1$ gives the rational coordinates in that chart. The Cayley formula sends the point at infinity to the antipode ([`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)). On $\mathbb{RP}^2$, local Euclidean charts hide the antipodal gluing that makes the surface one-sided.

3. **Extrinsic radial norm redundancy and scale slicing (producing nested "spheres-beyond-spheres")**: Treating concentric coordinate shells $\lVert q\rVert = R_n$ in $\mathbb{R}^4$ and cross-waist pairs $[1:k] \leftrightarrow [k:1]$ as nested Russian-doll containers (note: the strict observation-topology refinement of [Chapter 21](ch21-diagonalization-and-escape.md) never requires external spatial boxes, operating instead by refining rational resolution lattices **inside** the same boundaryless projective manifold, `MODEL`). By the definition of real projectivization, two nonzero representatives give the same ray exactly when they lie on the same line through the origin. Each such line meets every positive-radius shell at exactly two antipodal points, so each shell maps onto $\mathbb{RP}^3$ with antipodal pairs as fibers. For $p,q,k\in\mathrm{Omega.Nat}$, scaling $p,q$ simultaneously by $k+1$ preserves overlap up to `Omega.Ratio.Equivalent` ([`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)).

| Apparent object on a Euclidean screen | Corresponding projective or geometric object | Suppressed dimension and resulting cognitive illusion |
| --- | --- | --- |
| **`0D` isolated point** | Full Hopf phase-circle fiber $S^1 \hookrightarrow S^3 \to S^2$ ([`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)) | Longitudinal sightline projection erases internal rotor phase and $\pm 1$ spinor sheet |
| **`1D` infinite cut line** | The real projective circle $\mathbb{RP}^1\cong S^1$ and its rational subset $\mathbb{QP}^1$ | Deleting $[1:0]$ leaves the coordinate $p/q$ in $\mathbb{R}$ for the real chart and in $\mathbb{Q}$ for its rational subset |
| **`2D` two-sided planar patch** | One-sided non-orientable slice $\mathbb{RP}^2 \subset \mathbb{RP}^3$ ($\mathbb{RP}^3 \setminus \mathbb{RP}^2 \cong B^3$ connected) | Local Euclidean charts hide antipodal gluing, splitting one side into front and back |
| **Hollow two-sided $S^2$ shell** | Hopf base quotient $\pi_{\mathrm{Hopf}} : S^3 \to S^2$ ($\chi(S^2) = 2$, [`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides)) | Dropping $S^1$ fiber twist invokes Jordan–Brouwer separation to invent an outside void |
| **Nested "spheres-beyond-spheres"** | Extrinsic $\mathbb{R}^4$ shells $\lVert q\rVert = R_n$ and cross-waist scale pairs $[1:k] \leftrightarrow [k:1]$ | Each positive-radius shell maps onto $\mathbb{RP}^3$ with antipodal pairs as fibers. Across shells, two representatives give the same ray exactly when they lie on the same line through the origin. Simultaneous positive natural scaling preserves overlap on natural inputs ([`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)). Klein throat reflux exchanges the scale pair within the model cavity. |

Peel away all five Euclidean projection screens directly in the first preset experiment card below:

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="five-euclidean-projections-unmasked" height="540"}
**Unmasking the Five Euclidean Projection Shadows Against the Homogeneous Projective Ternion Mother Body (`five-euclidean-projections-unmasked`).** Inside a translucent central sphere floats Steiner's violet Roman projective surface $(yz, xz, xy)$ representing `[w:x:y:z] ≡ [-w:-x:-y:-z]` (where cyan $p$ and magenta antipode $-p$ land on the same ink image $f(p) = f(-p)$), ringed by five ink Euclidean shadow screens (`0D` point, `1D` cut line, `2D` two-sided patch, `S²` inside/outside shell, and `S² ⊂ S²` with four violet concentric rings); step across all five shadow screens along the bottom tour bar and timeline rail while $\kappa(q, -q) \equiv 1$ holds invariant (blue `LEAN ✓ · Axiom-free` and green `LEAN ✓` badges anchor [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter), [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf), and [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)).
:::

---

## 30.8.2 Yang Möbius Strip $\oplus$ Yin Möbius Strip $\equiv$ Boundaryless Taiji Klein Bottle ($\chi = 0$) and Zero-Self-Intersection 4D Lift {#sec-ch30-8-2}

We next assemble the eleven general frozen theorems at the `trureturing@dev` revision selected by the book’s lockfile (each carrying the green **`LEAN ✓`** badge) certifying double-cover sheet reversal, bilateral quaternion automorphisms, six-beat and eight-beat spinor closure, antipodal closure, positive homogeneous scaling, Schwarzschild throat inversion isometry, spherical cycle two-sided separation, and the rank-ten projective quaternion quotient:

::: {.theorem #thm-ch30-mobius-klein-double-cover-throat-anchors title="Circle Double-Cover Obstruction & History Lift, Bilateral Quaternion Sign Criterion, Hopf Kernel & Rank-10 Projective Model, 6-Beat & 8-Beat Spinor Closure, Cayley Antipode & Scaling, and Schwarzschild Throat Inversion & Spherical Cycle Separation" lean="D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten"}
Across the frozen concept-topology, quaternion and projective comparison, quadratic-extension, Lorentzian-gravity, and planar rotation-system modules, the following five groups of eleven theorems hold:

1. **Circle Double-Cover Section Obstruction, Unique History Lift, and $360^\circ$ Antipodal Sheet Flip** ([`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)): Under $\operatorname{square}(z) = z^2$ on `Circle`, no continuous map $s : \mathrm{Circle} \to \mathrm{Circle}$ satisfies $\forall z,\; (s(z))^2 = z$; every continuous base path $\gamma : [0, 1] \to \mathrm{Circle}$ with $w_0^2 = \gamma(0)$ admits a unique continuous lift $\tilde{\gamma}$ satisfying $\tilde{\gamma}(0) = w_0$ and $(\tilde{\gamma}(t))^2 = \gamma(t)$, and lifting $\operatorname{fullTurn}(t) = \operatorname{Circle.exp}(2\pi t)$ from $w_0 = 1$ terminates at the antipodal negative sheet $\tilde{\gamma}(1) = -1$;

2. **Bilateral Unit-Quaternion Sign Pair Criterion, Hopf Ray Kernel, and Rank-Ten Projective Quaternion Model** ([`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff), [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf), [`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten)): For $p, q, p', q' \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$, $(\forall x \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}],\; p x q = p' x q') \iff (p' = p \land q' = q) \lor (p' = -p \land q' = -q)$; with $\operatorname{rayKernel}(x, y) := (2\kappa(x, y) - 1)^2 + (2\kappa(x, y\mathbf{i}) - 1)^2$ and $\operatorname{hopf}(x) := x\mathbf{i}\bar{x}$, every $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ satisfies $\operatorname{rayKernel}(x, y) = \frac{1}{2}(1 + \langle\operatorname{hopf}(x), \operatorname{hopf}(y)\rangle_{\mathbb{R}})$; and `projectiveModel` on `ProjectiveQuaternion` is noncommutative, chain-connected, touches zero, and is reading-complete, satisfies $\operatorname{HasFeatureRank}(r) \iff 10 \le r$ for all $r \in \mathbb{N}$, and for every $p$ admits $a \neq b$ with $\kappa(p, a) = \kappa(p, b) = 0$;

3. **Body-Diagonal $120^\circ$ Six-Beat Signed Spinor Orbit and `QSqrt2` Right-Angle $90^\circ$ Eight-Beat Spinor Closure** ([`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit), [`sqrt_two_spinor`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor)): `PythSpinor.SixBeatOrbit` holds for $g_{120} = (1,1,1,1;\,2)$ over $e = (1,0,0,0;\,1)$ (its six signed powers match $(1,1,1,1;\,2)$, $(-1,1,1,1;\,2)$, $(-1,0,0,0;\,1)$, $(-1,-1,-1,-1;\,2)$, $(1,-1,-1,-1;\,2)$, and $(1,0,0,0;\,1)$, with $\kappa_{\mathrm{spin}}(e, g_{120}^3) \approx 0$ and $\kappa_{\mathrm{spin}}(e, g_{120}^6) \approx 1$ under `IntRatio.Equivalent`); in `QSqrt2`, the $90^\circ$ spinor $u_{90}$ satisfies $\operatorname{normSq}(u_{90}) \equiv 1$ and $u_{90}^{4+4} \equiv 1$;

4. **Cayley Antipodal Horizon Closure and Positive Natural Homogeneous Overlap Scaling** ([`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure), [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale)): For every nonzero integer $p \neq 0$, $\kappa(p, 0) \approx 0$, $\operatorname{spread}(p, 0) \approx 1$, $\operatorname{cayleyX}(p, 0) \approx -1$, and $\operatorname{cayleyY}(p, 0) \approx 0$ under `IntRatio.Equivalent`; for all $p, q, k \in \mathrm{Omega.Nat}$ (multiplier $k + 1$), $\kappa(p(k+1), q(k+1)) \approx \kappa(p, q)$ under `Omega.Ratio.Equivalent`;

5. **Isotropic Schwarzschild Throat Inversion Isometry and Spherical Simple-Cycle Two-Sided Separation** ([`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry), [`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides)): For $M > 0$ and $r > 0$, with $\psi_M(r) = 1 + \frac{M}{2r}$, $R_{\mathrm{areal}}(M, r) = r\psi_M(r)^2$, and $I_M(r) = \frac{M^2}{4r}$, one has $R_{\mathrm{areal}}(M, I_M(r)) = R_{\mathrm{areal}}(M, r)$, $\psi_M(I_M(r))^4 (I_M'(r))^2 = \psi_M(r)^4$, $I_M(I_M(r)) = r$, $(I_M(r) < \frac{M}{2} \iff \frac{M}{2} < r)$, $(r < \frac{M}{2} \iff \frac{M}{2} < I_M(r))$, $2M \le R_{\mathrm{areal}}(M, r)$, and $(R_{\mathrm{areal}}(M, r) = 2M \iff r = \frac{M}{2})$; on any finite connected simple graph with nonempty darts and spherical rotation system satisfying $|V| - |E| + |F| = 2$, every simple cycle $p$ admits a $\mathbb{Z}_2$ face coloring $x : F \to \mathbb{Z}_2$ (both color classes nonempty, boundary $\mathbf{1}_{E(p)}$) partitioning off-cycle vertices into non-adjacent sides $I \sqcup J = V \setminus C(p)$, each with regional Euler characteristic $1$, and with $|I|, |J|$ both even whenever $G[V \setminus C(p)]$ admits a perfect matching.
:::

::: proof
Clause 1 derives $r(2\pi) = -r(0)$ on the connected real line for $r(t) = s(\operatorname{Circle.exp}(t))/\operatorname{Circle.exp}(t/2) \in \{\pm 1\}$, and locks the full-turn lift endpoint $-1$ via $\operatorname{Circle.exp}(\pi t)$. Clause 2 follows from the center $Z(\mathrm{Sp}(1)) = \{\pm 1\}$, inner-product expansion of $\operatorname{hopf}(x) = x\mathbf{i}x^*$, and symmetric quadratic space dimension $\binom{4+1}{2} = 10$.

Clauses 3 and 4 reduce by finite integer arithmetic and cross-multiplication in `PythSpinor`, `QSqrt2`, `IntRatio`, and `Omega.Ratio`. Clause 5 substitutes $I_M'(r) = -\frac{M^2}{4r^2}$ and $(\sqrt{r} - \frac{M}{2\sqrt{r}})^2 \ge 0$ for throat isometry, and combines spherical face-cycle exactness with regional cycle-rank identities to establish two-sided separation and even parity. The full proof is checked by the Lean kernel.
:::

We now crystallize the second half of the epigraph—"the Taiji-sphere minimal circular-arc body feels like a Möbius strip and a Klein bottle"—into a three-tier topological–algebraic model:

::: {.definition #def-ch30-mobius-klein-taiji-and-throat-reflux-model title="Twin-Möbius Taiji Klein-Bottle Sewing, Throat Scale Reflux, and Antipodal Spinor Closure Model (MODEL)"}
The **Taiji Klein–throat reflux model** $\mathfrak{K}_\Omega$ (designated **`MODEL`**) uses homogeneous projective ternion space $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ for rational rays and draws its spinor comparison from the real double cover $S^3 \to \mathbb{RP}^3$. It has three structural rules.

1. **Fivefold Euclidean projection reduction.** The model interprets isolated points, two-sided planes, hollow $S^2$ shells, and extrinsic nested shells as projections that suppress Hopf $S^1$ fibers, antipodal gluing on $\mathbb{RP}^2$, fiber twist, and homogeneous scale reflux, respectively. The open cut line is the real affine chart of $\mathbb{RP}^1$ obtained by deleting $[1:0]$, with $\mathbb{QP}^1$ giving the rational coordinates.

2. **Twin Yang–Yin Möbius sewing along the `1/2` Taiji S-critical waist into a Klein bottle**: The Yang Möbius band $\mathcal{M}_+$ and Yin Möbius band $\mathcal{M}_-$, centered on their fish-eye normal-reversing soul circles $C_\pm \cong S^1$, glue seamlessly along their shared single boundary circle—the `1/2` *Taiji* S-critical waist $\partial\mathcal{M}_+ \cong S^1 \cong \partial\mathcal{M}_-$—into a compact, boundaryless, zero-Euler-characteristic *Taiji* Klein bottle:

   $$
   \mathcal{K}_{\mathrm{Klein}} \;\cong\; \mathcal{M}_+ \;\sqcup_{S^1}\; \mathcal{M}_-, \qquad \partial\mathcal{K}_{\mathrm{Klein}} \;=\; \emptyset, \qquad \chi\bigl(\mathcal{K}_{\mathrm{Klein}}\bigr) \;=\; 0;
   $$

3. **Orientation-reversing integer Klein throat reflux and $720^\circ$ antipodal spinor closure**: The map $q\mapsto\overline{q}\mathbf{i}$ gives an orientation-reversing integral isometry $\mathcal{J}\in\mathrm{O}(4,\mathbb{Z})\setminus\mathrm{SO}(4,\mathbb{Z})$. On the meridian plane $y=z=0$, it is a reflection. On the positive-scale part used in the experiment it fixes the `1/2` waist ray $[1:1:0:0]$ and exchanges $[1:k:0:0]$ ($x/w=k$) and $[k:1:0:0]$ ($x/w=1/k$), for $k\in\mathbb{Z}_{\ge1}$, at equal fidelity to the waist. The model uses the antipodal identification at $w=0$ to picture the throat and compares it with the sign flip at $360^\circ$ and the restoration at $720^\circ$ on the chosen fixed-axis rotation path below. The fidelity of each scale ray to the waist is

   $$
   \mathcal{J}(w, x, y, z) \;=\; (x, w, -z, y), \qquad \kappa\bigl([1:k:0:0], [1:1:0:0]\bigr) \;=\; \kappa\bigl([k:1:0:0], [1:1:0:0]\bigr) \;=\; \frac{(1+k)^2}{2(1+k^2)},
   $$

   The model brings these two readings together in one compact *Taiji* arc cavity.
:::

Let us dissect step by step why returning the two *Taiji* halves to projective topology sews them into an **inside-out-free Taiji Klein bottle** (`Literature` + `manual derivation` + `MODEL`):

1. **Punctured projective planes are Möbius bands, and Yang–Yin sewing cancels all boundaries along `1/2`**: In surface topology, excising an open polar disk $\operatorname{int}(D^2)$ from the real projective plane $\mathbb{RP}^2$ leaves a compact **Möbius strip** $\mathcal{M}$, and gluing a Yang Möbius strip $\mathcal{M}_+$ to a Yin Möbius strip $\mathcal{M}_-$ along a homeomorphism of their single boundary circles $S^1$ (matching the `1/2` *Taiji* S-critical divider of [§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)) forms the closed, boundaryless **Klein bottle**:

   $$
   \mathbb{RP}^2 \setminus \operatorname{int}(D^2) \;\cong\; \mathcal{M}, \qquad \mathcal{K}_{\mathrm{Klein}} \;\cong\; \mathcal{M}_+ \;\sqcup_{S^1}\; \mathcal{M}_- \;\cong\; \mathbb{RP}^2 \,\#\, \mathbb{RP}^2, \qquad \partial\mathcal{K}_{\mathrm{Klein}} \;=\; \emptyset.
   $$

   Inside each half-band $\mathcal{M}_\pm$, the fish-eye core ring $C_\pm \cong S^1$ is the central **soul circle** of the Möbius strip: transporting a transverse normal once around $C_\pm$ ($360^\circ$) reverses its sign $+1 \mapsto -1$ (isomorphic to the double-cover sheet flip of [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section) and [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)), whereas its single boundary circle $\partial\mathcal{M}_\pm \cong S^1$ wraps **twice** ($720^\circ$) around $C_\pm$ before closing; when $\mathcal{M}_+$ and $\mathcal{M}_-$ are intrinsically glued along their common `1/2` waist circle $S^1$, their boundary half-neighborhoods join into full neighborhoods. Each shared boundary occurs twice in mod-two boundary incidence, giving $\partial\mathcal{K}_{\mathrm{Klein}}=\emptyset$.

2. **Vanishing Euler characteristic $\chi = 0$ escapes the $\chi(S^2) = 2$ hairy-ball singularity**: Since $\mathcal{M}_+$ and $\mathcal{M}_-$ each deformation-retract onto $S^1$, one has $\chi(\mathcal{M}_+) = \chi(\mathcal{M}_-) = \chi(S^1) = 0$, so cellular Euler additivity gives (`manual derivation` + `Literature`):

   $$
   \chi\bigl(\mathcal{K}_{\mathrm{Klein}}\bigr) \;=\; \chi(\mathcal{M}_+) + \chi(\mathcal{M}_-) - \chi(S^1) \;=\; 0 + 0 - 0 \;=\; \mathbf{0} \;=\; \chi(\mathbb{RP}^3) \;=\; \chi(S^3) \;\neq\; \chi(S^2) = 2.
   $$

   Whereas the hollow sphere $S^2$ is trapped at $\chi(S^2) = 2$ (discrete counterpart $|V| - |E| + |F| = 2$ in [`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides))—forcing every simple cycle to split inside from outside and forcing every continuous tangent flow on $S^2$ to stall at a Poincaré–Brouwer zero—the $\chi(\mathcal{K}_{\mathrm{Klein}}) = 0$ Klein bottle (though non-orientable with $w_1 \neq 0$, hence lacking two globally independent frame fields) supports a **nowhere-vanishing continuous tangent circulation**, matching its globally parallelizable 3D hosts $S^3$ and $\mathbb{RP}^3$!

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="twin-mobius-sewing-taiji-klein-bottle" height="540"}
**Sewing the Yang Möbius Band $\mathcal{M}_+$ and Yin Möbius Band $\mathcal{M}_-$ Along the `1/2` Taiji Waist into a Boundaryless Klein Bottle (`twin-mobius-sewing-taiji-klein-bottle`).** The cyan right-handed Yang Möbius strip $\mathcal{M}_+$ and magenta left-handed Yin Möbius strip $\mathcal{M}_-$ zip together along their shared violet `1/2` boundary circle $S^1$ into the cyan-and-magenta boundaryless Klein bottle $\mathcal{K}_{\mathrm{Klein}}$ ($\partial\mathcal{K} = \emptyset,\; \chi = 0$) carrying ink nowhere-vanishing tangent circulation arrows, while an ink walker carrying normal `n` (against dashed reference `n₀`) flips normal sign after one $360^\circ$ lap and restores it at $720^\circ$ (green `LEAN ✓` badges anchor [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section) and [`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides)).
:::

Seeing a 3D glass Klein bottle's neck pierce its own wall tempts beginners to think the Klein bottle is inherently torn. By Alexander duality and Samelson's orientability theorem (Alexander 1924; Samelson 1969, `Literature`), every closed hypersurface embedded without self-intersection in simply connected $\mathbb{R}^3$ or $S^3$ must be orientable and two-sided—so **neck self-intersection in $\mathbb{R}^3$ is $100\%$ a low-dimensional projection artifact**! Indeed, inside $S^3 \subset \mathbb{C}^2$, Lawson (1970, `Literature`) constructed the celebrated **immersed minimal Klein bottle** $\tau_{2,1}$ with vanishing mean curvature ($H \equiv 0$), and adding an arbitrarily gentle even-cosine radial breathing lift $\Phi_\varepsilon$ ($0 < \varepsilon < 1$) removes every self-intersection smoothly in $\mathbb{R}^4$ (`manual derivation`):

$$
\begin{aligned}
\tau_{2,1}(x, y) &\;=\; \bigl(\cos y\cos 2x,\, \cos y\sin 2x,\, \sin y\cos x,\, \sin y\sin x\bigr) \;\in\; S^3, \\
\Phi_\varepsilon(x, y) &\;:=\; (1 + \varepsilon\cos y)\,\tau_{2,1}(x, y) \;\in\; \mathbb{R}^4 \qquad (0 < \varepsilon < 1), \\
T_1(x, y) &\;=\; (x + \pi, -y), \qquad T_2(x, y) \;=\; (x, y + 2\pi), \qquad T_1 T_2 T_1^{-1} \;=\; T_2^{-1}.
\end{aligned}
$$

Checking the Klein-bottle deck generators $T_1, T_2$ directly, $\cos(-y) = \cos y$ and $\sin(-y)e^{i(x+\pi)} = \sin y\,e^{ix}$ ensure that both $\tau_{2,1}$ and $\Phi_\varepsilon$ descend smoothly to $\mathcal{K}_{\mathrm{Klein}} = \mathbb{R}^2 / \langle T_1, T_2\rangle$. On the simply connected $S^3$ shell ($\varepsilon = 0$), the parameter circles $y = 0$ and $y = \pi$ map onto the same great circle $\{z_2 = 0\}$. The corresponding surface sheets meet transversely along it. Taking any $0 < \varepsilon < 1$ separates $y = 0$ (outer norm $1 + \varepsilon$) from $y = \pi$ (inner norm $1 - \varepsilon$) via $\lVert\Phi_\varepsilon(x, y)\rVert_{\mathbb{R}^4} = 1 + \varepsilon\cos y$, yielding a **smooth embedding of $\mathcal{K}_{\mathrm{Klein}}$ in $\mathbb{R}^4$ with zero self-intersections**!

For Lawson's round model $\tau_{2,1}=(e^{2ix}\cos y,e^{ix}\sin y)$, when $\sin y\ne0$ the twisted deck generator can bring the sines of two candidate preimages into agreement. The second complex coordinate then fixes $x$, and the first fixes $\cos y$, so the point of the quotient is unique. Its entire double locus is the great circle $z_2=0$, with preimages $(x,0)$ and $(x+\pi/2,\pi)$ and transverse $y$-tangents $(0,e^{ix})$ and $(0,-ie^{ix})$. The radial lift separates these sheets by their norms.

**The laboratory bottle's crossing and its fourth coordinate (manual derivation with an exact interval certificate).** The bottle neck passes through the wall. Where do the two sheets meet, and which heights separate them? Use the real-valued map $B(u,v)$ from the laboratory's `bottle` function. [Laboratory bottle source](https://github.com/the-omega-institute/trureturing-books/blob/7e8bceeeb63f274f19bf1dc296cacff149c9dc30/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

The Klein quotient identifies $(u+\pi,v)\sim(u,\pi-v)$, with $v$ taken modulo $2\pi$. Put $a=\sin u$, $c=\cos u$, $f=a^3(1-16c^4)$ and $q=3+5ac$. Expansion gives

$$
\begin{aligned}
B(u,v)&=(P+Rh\cos v,\ R\sin v),&
P&=(4a^5c(1+2c^2),4a^2),\\
h&=(-c,-f/2),&
R&=2q/15,\qquad w=\sin 2u=2ac .
\end{aligned}
$$

The seam fixes $P,R,w$ and reverses $h$, so the formula and the fourth coordinate descend smoothly. Each section at fixed $u$ is an embedded ellipse since $R\ge 1/15$ and $h\ne0$.

Check regularity in the lab chart $0\le u<\pi$. Put $g=(2c,f),\ N=(-f,2c),\ \zeta=c^2,\ \mu=|g|^2=4\zeta+(1-\zeta)^3(1-16\zeta^2)^2$. Differentiation gives $P_u=4aN$ and $g_u\cdot N=2a^2j(\zeta)$, where $j(\zeta)=1+2\zeta+48\zeta^2-96\zeta^3$. For $0<u<\pi$,

$$
(B_u)_{xy}\cdot N=4a\mu-\tfrac{2q}{15}a^2j(\zeta)\cos v>0.
$$

To check $30\mu>qa|j|$, split the range into four intervals. For $\zeta\le1/16$ use $\mu\ge(15/16)^5$ and $|j|\le21/16$. On $[1/16,1/4]$ and $[1/4,1/2]$, respectively, the following concave quadratics bound $30\mu-qa|j|$ from below and are positive at both endpoints:

$$
109\zeta-264\zeta^2-\tfrac{11}2,\qquad109\zeta-132\zeta^2-\tfrac{11}2.
$$

Finally, for $\zeta\ge1/2$ use $|j|\le48\zeta^2$ and $\zeta\sqrt{1-\zeta}\le2/(3\sqrt3)<5/11$. Since $B_v$ is nonzero and its horizontal component is orthogonal to $N$, the two derivatives are independent. At the seam $u=0$ their first and third coordinates give determinant $-4/15$, and the twisted identity carries rank two to $u=\pi$. Thus $B$ is an immersion on the entire quotient.

**Finding all crossings.** In the signed chart $u=2\arctan t$, $-1\le t\le1$, use $a=2t/(1+t^2)$ and $c=(1-t^2)/(1+t^2)$. Subscripts $1,2$ denote sections at $t_1<t_2$. If they meet, $q_i=R_i\cos v_i$ obeys $h_1 q_1-h_2 q_2=K=P_2-P_1$ and $R_1^2-q_1^2=R_2^2-q_2^2$. With $D=\det(h_1,h_2)$, $N_1=\det(K,h_2)$ and $N_2=\det(K,h_1)$, coincidence requires

$$
|K_j|\le |R_1h_{1,j}|+|R_2h_{2,j}|,\qquad
|N_i|\le R_i|D|,\qquad
(R_1^2-R_2^2)D^2-N_1^2+N_2^2=0.
$$

These tests also apply at $D=0$. Near equal sections, project onto a horizontal normal $n$ to $h(t_1)$. If on the intervening interval $n\cdot P'$ has fixed sign and $|n\cdot P'|>|n\cdot(Rh)'|$, then the projection moves strictly monotonically at each fixed $v_2$, starting from a projected value common to the whole first ellipse. The same test across the seam uses $(t,v)\sim(-1/t,\pi-v)$ in the continued chart. Near $t=0$ use the $xz$ ellipse with horizontal semiaxis $A=Rc>0$. At a fixed $(x,z)$ its level function is $G(t)=((x-P_x)/A)^2+(z/R)^2$. At $G=1$, writing $C=(x-P_x)/A$, we have

$$
G'=-2\big[(P_x'/A)C+(A'/A)C^2+(R'/R)(1-C^2)\big].
$$

If $\min(A'/A,R'/R)>|P_x'/A|$, the level-one crossings are all strictly descending, hence there is at most one. The certificate uses outward rounding to multiples of $2^{-52}$. It bisects $[-1,1]^2$ into closed boxes, discarding a box when the order, the seam identification or one of the separation tests excludes distinct coincident preimages. Of $1828$ terminal boxes, only two are retained, both inside the rectangle

$$
m\in M=[-5/16,-9/32],\qquad p\in T=[7/32,9/32],
$$

where $m$ denotes the neck section and $p$ the wall section. Save the certificate as `klein-bottle-crossing-gap.py` and run `python3 klein-bottle-crossing-gap.py` with Python 3.7 or newer to replay the cover and the bounds below. [Exact interval certificate at a fixed revision](https://github.com/the-omega-institute/trureturing-books/blob/286d735e24b32677ee77043d1ebcf59cb0a9f9e3/books/quantum-geometry/replay/klein-bottle-crossing-gap.py)

**Matching the two sheets.** On $M\times T$ the certificate bounds the whole neck ellipse at $x<0$, the wall center at $x>0$, and $h_x(p)<0$. Thus the wall angle must have positive cosine. The certificate also checks $R(p)^2>R(m)^2$. With signed neck angle $v_-$ and $k=\cos v_-$, matching the raw $z$ coordinates leaves two horizontal equations in $(m,p)$:

$$
\begin{aligned}
Q&=\sqrt{R(p)^2-R(m)^2(1-k^2)},\\
F(m,p;k)&=P(p)+h(p)Q-P(m)-R(m)h(m)k=0 .
\end{aligned}
$$

Conversely, any such root gives one match for each neck angle with cosine $k$. The wall angle $v_+$ is determined by $\cos v_+=Q/R(p)>0$ and $\sin v_+=R(m)\sin v_-/R(p)$.

For each $k$, write $J=D_{(m,p)}F$ and take the invertible matrix $A_0=\bigl(\begin{smallmatrix}-145&54\\115&76\end{smallmatrix}\bigr)/1000$. On a partition of $M$, $T$ and $[-1,1]$ into $8$, $16$ and $16$ closed intervals respectively, the certificate checks $\|I-A_0J\|_\infty<2/5$ on every product box. Thus $J$ is invertible, and the derivative bound gives at most one fixed point of $(m,p)\mapsto(m,p)-A_0F$ in the rectangle. For existence, partition $[-1,1]$ into $128$ closed intervals. On each, the certificate uses a dyadic center near $(-0.29575+0.0087k_0,\,0.2490-0.0133k_0)$ with $k_0$ the interval midpoint. The closed box of radius $r=1/512$ is inside $M\times T$, and the derivative norm bound $L$ and center displacement bound $e$ satisfy $L<1$ and $e+Lr<r$ uniformly on that interval. The contraction theorem gives a root for every $k$. Uniqueness and the implicit function theorem give smooth $m(k),p(k)$, extending across both endpoints.

<a id="ch30-bottle-double-circle"></a>

Every self-intersection has exactly two preimages. Three would force two preimages in the same band, since each section is injective and every distinct coincidence joins the two bands. Therefore $\Gamma(v_-)=B(2\arctan m(\cos v_-),v_-)$ is one-to-one. The neck preimage curve has $v_-$ as its angular coordinate, and $B$ is an immersion. Thus $\Gamma$ is a one-to-one immersion of a compact circle and its image is a smooth embedded circle. Its neck and wall preimages trace two disjoint embedded circles in the domain. The *unordered* coincidence locus is one circle, and the *ordered* locus has two circle components, exchanged by swapping wall and neck. The matching equation for $z$ has derivative $Q>0$ in $v_+$, and eliminating it leaves the invertible $J$. Hence the derivative of the three coincidence equations has rank three, so the sheet tangent planes span $\mathbb R^3$ and the crossing is transverse everywhere. Along $\Gamma$, $z=R(m)\sin v_-$. The open halves $0<v_-<\pi$ and $\pi<v_-<2\pi$ have $z>0$ and $z<0$, respectively, and meet the raw waist plane $z=0$ transversely at $v_-=0,\pi$. The lab's world coordinates put this plane at world $y=0$.

For any smooth height $H$ on the quotient, the graph $(B,H)$ is a smooth embedding exactly when the wall-minus-neck height has one strict sign around the circle. A continuous gap with no zeros has a single sign because the circle is connected. The graph inherits immersion from $B$. Once the height separates every coincident pair, compactness of the domain gives the embedding.

**The gap around the circle.** Write $w(t)=4t(1-t^2)/(1+t^2)^2$ in the signed chart. The wall-minus-neck difference $W(k)=w(p(k))-w(m(k))$ is positive since $w(p)>0>w(m)$. Differentiating $F=0$ gives $(m',p')^\mathsf{T}=-J^{-1}F_k$. Substitution into $W'=w'(p)p'-w'(m)m'$ on the $128$ proved solution boxes gives $-0.060<W'(k)<-0.027$. Thus the exact range is $[W(1),W(-1)]$, with endpoints defined by the unique matches $P(p)+R(p)h(p)=P(m)+kR(m)h(m)$ at $k=\pm1$. Refining those root boxes gives

$$
\begin{aligned}
1.69771152929 &< W(1) < 1.69771152932,\\
1.77992246392 &< W(-1) < 1.77992246395 .
\end{aligned}
$$

Each extreme occurs at one unordered preimage pair. Outside the exact range there are zero pairs. Every interior value occurs at exactly two unordered pairs, one on each side of the raw waist, because each $-1<k<1$ has two neck angles with opposite signs of sine. Ordering wall before neck gives $W$, and reversing the order gives $-W$. The lab uses $u_2=\pi+2\arctan m$ and $v_2=\pi-v_-$ modulo $2\pi$ for the neck, so $k=-\cos v_2$. The gap therefore increases with $\cos v_2$. In that chart the minimum is at $v_2=\pi$ and the maximum at $v_2=0$, both with wall angle $v_1=0$. Thus the laboratory graph $\widehat B_\lambda=(B,\lambda\sin 2u)$ is a smooth embedding exactly when $\lambda\ne0$. The absolute fourth-coordinate separation of its two sheets over the double circle has minimum $|\lambda|W(1)$ and maximum $|\lambda|W(-1)$. At $\lambda=0$ the entire double circle persists.

For the individual sheets, the same root boxes give $m'>0$ and $p'<0$, while $w'(t)=4(1-6t^2+t^4)/(1+t^2)^3>0$ for $|t|\le5/16$. The exact neck height range is $[w(m(-1)),w(m(1))]$ and the wall height range is $[w(p(1)),w(p(-1))]$.

**Which phases separate the sheets?** For real constants $c_0,\lambda,\phi$, take the height $H(u)=c_0+\lambda\sin(2u+\phi)$. If $\lambda=0$, the height is constant. For $\lambda\ne0$, embedding depends on the zeros of the difference below. Put $u_+=2\arctan p(k)$, $u_-=2\arctan m(k)$ and $S(k)=u_++u_-$, so that

$$
\begin{aligned}
\sin(2u_++\phi)-\sin(2u_-+\phi)
   &=2\sin(u_+-u_-)\cos(S(k)+\phi),\\
S'&=\frac{2m'}{1+m^2}+\frac{2p'}{1+p^2}.
\end{aligned}
$$

The bands give $0<u_+-u_-<\pi$. The certificate divides $[-1,1]$ into $256$ closed intervals and uses root boxes of radius $1/2048$ and the same implicit differentiation formula to bound $-0.013429<S'<-0.005305$. Thus the angle sum has exact range $[S(1),S(-1)]$. Use the unique roots for $k=\pm1$ above to define

$$
\begin{aligned}
\alpha&=\pi/2-S(-1), & 1.649268536930&\le\alpha\le1.649268536938,\\
\beta&=\pi/2-S(1),  & 1.667212588587&\le\beta\le1.667212588595.
\end{aligned}
$$

The bounds are in radians and follow from the endpoint root boxes, the alternating arctangent series and Machin's formula. In degrees, $\alpha\approx94.49612645^\circ$ and $\beta\approx95.52424488^\circ$. In particular $-\pi/2<S(k)<0$. Adding $\pi$ to the phase reverses the sign of the difference, so take $0\le\phi<\pi$. In this range the heights coincide exactly when $\phi=\pi/2-S(k)$. The right-hand side is strictly increasing, giving these counts of surviving unordered pairs.

- For $\phi\in[0,\alpha)\cup(\beta,\pi)$ there are zero pairs, and the graph is a smooth embedding.
- At $\phi=\alpha$ or $\phi=\beta$ there is one pair, at $k=-1$ and $k=1$ respectively.
- For $\alpha<\phi<\beta$ there are two pairs. The unique interior cosine gives two neck angles, one on each side of the waist plane.

For example, $\phi=\pi/2$ gives an embedding, while $\phi=\pi/2+\arctan(9/100)$ lies in the interval with two pairs.

**Exact separation along the double circle.** For the laboratory immersion $B$ and the second-harmonic heights above that depend only on $u$, keep $k\in[-1,1]$ and $0\le\phi<\pi$. Represent the sine and cosine differences for each coincident pair by a point in the plane,

$$
V(k)=(X(k),Y(k))=(W(k),\cos(2u_+)-\cos(2u_-)).
$$

Its projection $L_\phi(k)=X(k)\cos\phi+Y(k)\sin\phi$ along $(\cos\phi,\sin\phi)$ gives the signed wall-minus-neck gap at unit amplitude. Implicit differentiation of the matching equation and exact interval bounds give $X,Y>0$, $X'<0<Y'$ and $\det(V',V'')<0$ throughout the cosine interval. The arc is therefore strictly convex as a graph over $X$, since $d^2Y/dX^2=\det(V',V'')/(X')^3>0$. [Exact interval certificate at a fixed revision](https://github.com/the-omega-institute/trureturing-books/blob/4ae84fc8bd41df3584f185e1f5f71e13407935a6/books/quantum-geometry/replay/klein-bottle-crossing-gap.py)

Slide lines perpendicular to the projection direction in from either side. Their first contacts give the signed extrema. Write $X_\pm=X(\pm1)$ and $Y_\pm=Y(\pm1)$, and set $r=Y'/(-X')$. Since $r'=-\det(V',V'')/(X')^2>0$, the derivative $L_\phi'=(-X')\sin\phi\,(r-\cot\phi)$ can change sign only once, from negative to positive, for $0<\phi<\pi$. At $\phi=0$, $L_0=X$ decreases strictly. The endpoint tangents and the endpoint chord give the angles

$$
\begin{aligned}
\tau_\pm&=\pi/2-\arctan r(\pm1),\\
\gamma&=\pi/2-\arctan\frac{Y_+-Y_-}{X_--X_+}.
\end{aligned}
$$

The chord ratio is the weighted mean of $r$ with weight $-X'$, so $0<\tau_+<\gamma<\tau_-<\pi/2$. The signed minimum is at $k=1$ on $[0,\tau_+]$ and at $k=-1$ on $[\tau_-,\pi)$. In between it occurs at the unique interior point $k_*=k_*(\phi)$ with $r(k_*)=\cot\phi$. Each endpoint tangency gives a unique minimum. The signed maximum is at $k=-1$ before $\gamma$ and at $k=1$ after it. At $\gamma$ the endpoint projections are equal, and only the endpoints attain the maximum.

The equal-height condition above gives $L_\phi>0$ everywhere before $\alpha$ and $L_\phi<0$ everywhere after $\beta$. For $\phi\in[\alpha,\beta]$ the projection increases strictly with $k$. Its unique zero $k_0=k_0(\phi)$ satisfies $S(k_0)=\pi/2-\phi$, moving from $k_0(\alpha)=-1$ to $k_0(\beta)=1$. In this interval the maximum absolute gap is the larger of $L_\phi(1)$ and $-L_\phi(-1)$. They tie when the projection of the endpoint sum vanishes, at

$$
\delta=\pi/2+\arctan\frac{Y_-+Y_+}{X_-+X_+}.
$$

This projection is positive at $\alpha$ and negative at $\beta$, so $\alpha<\delta<\beta$. The certificate prints this angle as `eta` in its phase output. The table gives the locations of the absolute extrema for $\lambda\ne0$.

| Extremum | Phase | Attaining $k$ |
| --- | --- | --- |
| Absolute minimum | $[0,\tau_+]$ or $(\beta,\pi)$ | $1$ |
| Absolute minimum | $(\tau_+,\tau_-)$ | $k_*$ |
| Absolute minimum | $[\tau_-,\alpha)$ | $-1$ |
| Absolute minimum | $[\alpha,\beta]$ | $k_0$ |
| Absolute maximum | $[0,\gamma)$ or $(\delta,\pi)$ | $-1$ |
| Absolute maximum | $\gamma$ or $\delta$ | $-1$ and $1$ |
| Absolute maximum | $(\gamma,\delta)$ | $1$ |

Evaluate $|\lambda|\lvert L_\phi(k)\rvert$ at the listed cosines for the exact absolute gaps. Continuity gives every value between the extrema. An endpoint cosine represents one unordered pair, and an interior cosine represents two, one on each side of the waist plane. At $\gamma$ the two signed endpoint projections are equal and positive. At $\delta$ they have equal magnitude and opposite signs. The offset $c_0$ cancels, and the signed gap is $\lambda L_\phi(k)$, so a negative amplitude exchanges the signed minimizers and maximizers. At $\lambda=0$ the gap vanishes along the entire circle.

**What is the lowest Fourier degree?** On the parameter space with $u,v$ both taken modulo $2\pi$, consider smooth real heights with a finite Fourier expansion in $u$, $H(u,v)=\sum_{|n|\le d}c_n(v)e^{inu}$. The degree in $u$ is the largest $|n|$ with a nonzero coefficient function, with constants of degree zero. Comparing Fourier coefficients across the seam gives $c_n(\pi-v)=(-1)^n c_n(v)$ as the necessary and sufficient condition for descent to the Klein quotient. For heights depending only on $u$, only even frequencies occur. A constant leaves the double circle, and $\sin 2u$ separates the sheets, so this class has minimum degree two.

If the smooth coefficients can depend on the fiber angle $v$, a degree-zero height $H=f_0(v)$ satisfies $f_0(\pi-v)=f_0(v)$. At the pair with $k=-1$ the two angles are $v_-=\pi$ and $v_+=0$, so the heights agree. The degree-one height $H(u,v)=\cos u\cos v$ descends because both factors change sign across the seam. Since $S(k)<0$ and both signed angles are in $(-\pi/2,\pi/2)$, we have $0<u_+<-u_-$ and thus $\cos u_+>\cos u_->0$. For $|k|<1$ the matching equations give $\cos v_+>|k|$ because $R(p)>R(m)>0$. Hence the wall height $\cos u_+\cos v_+$ exceeds the neck height $\cos u_-\,k$. At $k=\pm1$ we have $\cos v_+=1$ and the strict inequality still holds. This height separates all coincident pairs, so the minimum degree with fiber-dependent coefficients is one.

**Laboratory readings (`NUM`).** The playback control moves $\lambda$ from $0$ to $1$, and the magnifier represents $\lambda\sin 2u$ by a displacement in the three-dimensional view (`MODEL`). The floating-point Newton trace takes $96$ equal angular steps and evaluates $97$ samples including both endpoints. The endpoints represent the same point on the circle, so the readout reports $96$ distinct angular positions. The sampled wall-minus-neck difference $\Delta w$ ranges from about $1.6977$ to $1.7799$, and multiplying by $\lambda$ gives the fourth-coordinate difference. The $26\to0$ readout compares same-bucket pairs on a $360\times180$ grid in 3D and with $w=\sin 2u$ appended, using the distance threshold $0.012$ and the parameter-distance filter. For example, grid indices $(58,3)$ and $(293,22)$ pass the parameter filter and have 3D distance about $0.01063$, but occupy different buckets and are omitted. The exact interval certificate is independent of both numerical measurements.

Bredon and Wood (1969, `Literature`) give embedding criteria for $\mathbb{RP}^3\cong L(2,1)$ and for lens spaces. If a connected closed non-orientable surface $i:\Sigma\hookrightarrow\mathbb{RP}^3$ embeds smoothly, its normal line bundle $\nu$ is non-orientable and $w_1(\nu)=w_1(T\Sigma)$ because the ambient manifold is orientable. Let $\alpha$ be the mod-two Poincaré dual of $i_*[\Sigma]$. The self-intersection formula gives $i^*\alpha=w_1(\nu)$, so $\alpha$ is the nonzero generator of $H^1(\mathbb{RP}^3;\mathbb{F}_2)$. Hence $\chi(\Sigma)\equiv \langle w_1(T\Sigma)^2,[\Sigma]\rangle=\langle\alpha^3,[\mathbb{RP}^3]\rangle=1\pmod 2$. The standard projective plane $\mathbb{RP}^2\subset\mathbb{RP}^3$ gives such an embedding, and deleting an open disk gives an embedded Möbius band. The Klein bottle has $\chi=0$, which rules out an embedding in $\mathbb{RP}^3$. The abstract Klein bottle admits smooth embeddings in $L(4n,2n\pm1)$ ($n\ge1$) and in $S^2\times S^1$. In $L(4,1)$ the quotient of $S^3\subset\mathbb C^2$ uses the free scalar action generated by $(z_1,z_2)\mapsto(iz_1,iz_2)$. The operator $\mathcal J$ below has fixed unit vectors. The four-dimensional proofs above concern the specific maps $\Phi_\varepsilon$ for Lawson’s immersion and $\widehat B_\lambda$ for the laboratory immersion.

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="lawson-s3-lift-zero-self-intersection" height="540"}
**Bottle Immersion Crossings and Fourth-Coordinate Embedding (`lawson-s3-lift-zero-self-intersection`).** At $\lambda=0$ the neck and wall have coincident points along a three-dimensional crossing. Advancing $\lambda$ to $1$ illustrates the fourth-coordinate displacement $w=\sin 2u$ in the magnifier's three-dimensional view (`MODEL`). The sampled minimum gap along the traced crossing is about $1.698$, and the same-bucket grid near-pair count falls to zero. The manual derivation in the text establishes the smooth embedding for every $\lambda\ne0$.
:::

---

## 30.8.3 Klein Throat Scale Reflux (`[1:k] ↔ [k:1]`), Antipodal $\mathcal{E}_{1/8}$ Twist, and 360° Flip / 720° Spinor Restoration {#sec-ch30-8-3}

The throat model represents the inner and outer sheets by meridian rays. Write the quaternion $q=w+x\mathbf i+y\mathbf j+z\mathbf k$ as $(w,x,y,z)$ and define the real linear operator $\mathcal{J}(q)=\overline q\mathbf i$. Its left-multiplied counterpart $\mathcal{J}_L(q)=\mathbf i\overline q=(x,w,z,-y)$ is $\mathcal J^{-1}$. It preserves the norm, has the same determinant $-1$, and acts the same way on the meridian plane. Direct expansion gives the following identities (`manual derivation`).

$$
\begin{aligned}
\mathcal{J}(w, x, y, z) &\;:=\; (w - x\mathbf{i} - y\mathbf{j} - z\mathbf{k})\mathbf{i} \;=\; (x,\, w,\, -z,\, y), \qquad \mathcal J \;\in\; \mathrm{O}(4, \mathbb{Z}) \setminus \mathrm{SO}(4, \mathbb{Z}), \\
\det\mathcal{J} &\;=\; (-1)\cdot(+1) \;=\; -1, \qquad \lVert\mathcal{J}(q)\rVert^2 \;=\; \lVert q\rVert^2, \qquad \mathcal{J}^2(w, x, y, z) \;=\; (w, x, -y, -z), \\
\kappa\bigl([1:k:0:0],\, [1:1:0:0]\bigr) &\;=\; \frac{(1 + k)^2}{2(1 + k^2)} \;\equiv\; \kappa\bigl([k:1:0:0],\, [1:1:0:0]\bigr) \qquad (k \in \mathbb{Z}_{\ge 1}).
\end{aligned}
$$

The formula for the square shows that $\mathcal J$ has order four on $\mathbb R^4$. Its fixed vectors form the line $\mathbb R(1,1,0,0)$, which meets $S^3$ at $\pm(1,1,0,0)/\sqrt2$. Since $\mathcal J(-q)=-\mathcal J(q)$, it induces an orientation-reversing map on $\mathbb{RP}^3$. The square sends $[1:0:1:0]$ to the distinct ray $[1:0:-1:0]$, so the projective map also has order four. Solving $\mathcal Jq=\pm q$ gives exactly two fixed rays, $[1:1:0:0]$ and $[1:-1:0:0]$. The two rays are orthogonal and have mutual fidelity zero.

On the real projective meridian $y=z=0$, $\mathcal J$ swaps $w$ and $x$. The scale $t=x/w$ goes to $1/t$, with $0$ and $\infty$ exchanged. The experiment uses $t>0$, where its only fixed point is the waist $t=1$, or $[1:1:0:0]$. The waist has fidelity $1$ to itself. Relative to the identity ray $[1:0:0:0]$, the meridian fidelity is $1/(1+t^2)$, with value $1/2$ at $t=1$ and second-order jet given by [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one). For comparison with Schwarzschild, match $t>0$ with the dimensionless radius $\tilde r=2r/M$. In that coordinate the isotropic radius inversion $I_M(r)=M^2/(4r)$ gives the same scalar rule $\tilde r\mapsto1/\tilde r$. See [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry).

Complexifying the meridian swap $[w:x]\mapsto[x:w]$ gives the holomorphic involution $\zeta\mapsto1/\zeta$ on the Riemann sphere $\mathbb{CP}^1$. It exchanges $0$ with $\infty$ and fixes $\pm1$. Conjugate inversion $\zeta\mapsto1/\bar\zeta$ fixes the unit circle. The real operator $\mathcal J$ on $S^3$ fails to induce a map on the Hopf quotient. For the Hopf map $q\mapsto q\mathbf i\bar q$, write $q=a+\mathbf j b$ with $a=w+ix$ and $b=y-iz$. After normalization, $(1,1)$ and $(i,i)$ represent points on the same fiber. Since $\mathcal J(a,b)=(i\bar a,-ib)$, their images lie on distinct complex rays $[1:-1]$ and $[1:1]$.

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="klein-throat-reflux-dissolving-nested-spheres" height="540"}
**Orientation-Reversing Klein Throat Scale Reflux `[1:k] ↔ [k:1]` Dissolving Nested Russian-Doll Spheres (`klein-throat-reflux-dissolving-nested-spheres`).** Moving the timeline from $\lambda=0$ to $\lambda=1$ shows the shell equators sliding onto one throat funnel (`MODEL`). For $k>1$, the cyan outer sheet `[1:k]` and magenta inner sheet `[k:1]` represent the two rays exchanged by meridian reflection. At $k=1$ the two rays coincide at the violet self-dual waist `[1:1]`. The full workbench offers $k\in\{1,2,3,4,8\}$, with shared fidelity $\frac{(1+k)^2}{2(1+k^2)}$. See [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one) and [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry).
:::

::: {.example #ex-ch30-four-labelled-throat-readings title="How accurately can four labeled throat readings determine a direction?"}
Work in one calibrated $jk$ frame and keep the labels of two orthogonal transported lines. The first makes angle $\theta\bmod\pi$ with $j$. Represent it by the doubled-angle vector $v(t)=(\cos t,\sin t)$, where $t=2\theta$. The transverse rotor $[1:0:2:0]$ turns about $j$. Projection back to the $jk$ plane gives the absolute component weights $1,3/5$. For projected amplitudes $(y,z)$, the throat fidelity minus $1/2$ is $|yz|/(y^2+z^2)$. Insert $(\cos\theta,-3\sin\theta/5)$ for the first line and $(-\sin\theta,-3\cos\theta/5)$ for the second. The two lines give $P_\pm(t)=15|\sin t|/(34\pm16\cos t)$. At the second setting, apply the axial rotor $[1:2:0:0]$ before the transverse turn. This replaces $t$ by $t+\beta$, where $(\cos\beta,\sin\beta)=(-7/25,-24/25)$. In the fixed route order the data are $G(t)=(P_+(t),P_-(t),P_+(t+\beta),P_-(t+\beta))$. The following calculation is a written derivation for this calibrated instrument. [Instrument and route calibration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356514264)

Keeping both route labels at both settings gives stable recovery for every real direction. The Euclidean chord distance of any two doubled-angle vectors and the largest coordinate change satisfy
$$
\|v(t)-v(u)\|_2\le \frac{\sqrt{4581161}}{70}\,\|G(t)-G(u)\|_\infty .
$$
The coefficient is about $30.576638407885$, and equality is attained. With only the first three readings, rational slopes can still be recovered exactly, but real collisions occur. Write $z=\tan\theta$, so the preturn sends the slope to $T(z)=(3z-4)/(3+4z)$. For nonzero finite reflected slopes $z,-z$, the third-reading collision equation $|T(z)T(-z)|=25/9$ gives $z^2=81/319$ or $369/481$, neither a rational square. The third reading distinguishes the two coordinate axes. Rational states approaching either real collision pair have readings converging together while their directions stay apart. [What the third and fourth readings determine](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356839506)

Why do antipodal doubled-angle vectors attain the worst ratio? Fix the midpoint of the shorter arc joining two states on the doubled-angle circle, and divide the change in each reading by the chord length. Write $m,h$ for the shifted midpoint angle and half the short arc length, and put $c=|\cos m|$, $x=\cos h$, $D_0=900+256c^2$, $D=D_0+1088cx+256x^2$. The antipodal difference per unit chord length at that setting is $B=240c|\sin m|/D_0$. For the label whose denominator sign agrees with $\cos m$, equal endpoint sine signs give the ratio $15(34c+16x)/D$. Here $c\le x$ and $D\le2500$, so this ratio is at least $3c/10\ge B$. Opposite endpoint sine signs give $15|\sin m|(34x+16c)/(D\sin h)$. It is at least $B$ because $(34x+16c)D_0-16cD=x(30600-8704c^2-4096cx)\ge0$. For antipodal states the chord length is $2$ and the route labels interchange. The largest of the four changes reduces to the separation of the two routes at the two settings, whose minimum is $140/\sqrt{4581161}$. Put $p=\tan t$. The two antipodal gaps are $|H(p)|,|H(p')|$, where $H(p)=480p/(900+1156p^2)$ and $p'=(7p+24)/(7-24p)$ comes from $t+\beta$. On every smooth positive lobe, $|H(\tan t)|$ has a single stationary point, a maximum. Its translate has the same property and the two curves have no common zero. Their pointwise maximum can therefore attain its minimum only where they cross, with parameter poles checked separately. Clearing denominators in $H(p)=\pm H(p')$ leaves real roots of $2023p^2+12336p-1575=0$, plus $p=4/3$ and $p=-3/4$. The last two give maximal gaps $1440/6649$ and $160/689$. At $p=\infty$ or at the pole of the shifted parameter, the maximal gap is $20160/143761$. All three values exceed $140/\sqrt{4581161}$. The positive root $p=(-6168+3\sqrt{4581161})/2023$ of $2023p^2+12336p-1575=0$ gives $140/\sqrt{4581161}$ in both gaps by substitution. Dividing the chord length by that separation gives the sharp coefficient. If two candidate states both fit an observed vector to within $\epsilon$ in every coordinate, their doubled-angle chord distance is at most $2(\sqrt{4581161}/70)\epsilon$. For transverse weights $1,r$ with $0<r<1$, reduction to the antipodal chord at every midpoint holds exactly when $r\ge\sqrt2-1$. Put $k=(1-r^2)/(1+r^2)$. For $k\le1/\sqrt2$ the minimum on the equal-sign branch lies at $x=c$ or $x=1$, and $1-2k^2\ge0$ gives the opposite-sign bound. If $k>1/\sqrt2$, choose $c=\sqrt{1-k^2}/k$. For both labels the ratio to the antipodal divided difference then has quadratic coefficient $(1-2k^2)/(2(1-k^2))<0$ at $x=0$. The present weight $r=3/5$ satisfies the condition. [Verification across all secants](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357330516) [Exact derivation of the sharp constant](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357440793)

How many settings can correct one arbitrarily misreported pair? Apply the axial turn zero, one, two and three times, reading both routes at each setting. At a nonzero pair the ratio of its two readings gives the cosine of the shifted angle, leaving a reflection ambiguity. A zero pair corresponds to either direction on the cosine axis. Two settings whose shift difference is nonzero modulo $\pi/2$ remove both ambiguities. The first three nontrivial powers of $(-7-24i)/25$ have nonzero real and imaginary parts, so any two settings determine the direction. Distinct directions therefore differ in at least three of the four pairs. One corrupted pair can then be corrected. With only three settings, reflect a direction across the measurement axis of one setting so that the two candidates agree there. Split the two remaining pairs between the candidates, corrupting one pair on each side, to obtain a common report. For the four consecutive settings, if each honest coordinate has error at most $\epsilon$, the candidate doubled-angle chord distance is still at most $2(\sqrt{4581161}/70)\epsilon$. Two candidates fitting the same report share at least two honest settings. The three possible differences in turn count are one, two and three. Their sharp inverse constants are respectively $\sqrt{4581161}/70$, $17.6080357\ldots$ and $14.21821\ldots$, by the same antipodal separation calculation. [Minimum settings and sharp bounds for corrupted pairs](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7357800841)
:::

The lab chooses a unit pure imaginary quaternion $\mathbf n$ as its rotation axis. Turning through $\theta$ about that axis traces $[q(\theta)]$ in the real rotation space $\mathrm{SO}(3,\mathbb{R}) \cong \mathbb{RP}^3$. In the unit-quaternion double cover $S^3 \to \mathbb{RP}^3$, the lift starting at $+1$ is given by the half-angle formula.

$$
\begin{aligned}
q(\theta)&=\cos(\theta/2)+\mathbf n\sin(\theta/2),\qquad 0\le\theta\le4\pi,\\
q(0)&=+1,\qquad q(2\pi)=-1,\qquad q(4\pi)=+1.
\end{aligned}
$$

The first turn therefore represents the nontrivial element of $\pi_1(\mathbb{RP}^3)\cong\mathbb Z_2$. Two turns return the lift to its starting point. This agrees with path lifting on the fixed-axis circle. The lab marks discrete stations with rational projective classes of integer quaternion powers and reads the endpoint signs from the unit spinors. See [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift).

At $\theta=\pi$, the horizon point satisfies $[0:\mathbf n]=[0:-\mathbf n]$. A loop that turns from $0$ to $3\pi/2$ about the same axis and retraces its path passes through the same horizon point and lifts back to $+1$. The lift endpoint depends on the homotopy class of the loop. The book's `MODEL` relates this fixed-axis loop to the antipodal octants of [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md), the Taiji throat, and fermion spin. The normal reversal along the Möbius core gives an independent geometric comparison.

The neck and wall of the lab bottle each have a preimage circle. In space they trace the same unknot $\Gamma$ (manual derivation). Set $v=v_-$ and $k=\cos v$. Move the neck graph to the central section by $\Gamma_s(v)=B(u_s(k),v)$, where $u_s(k)=(1-s)u_-(k)$ and $0\le s\le1$. The interval certificate gives $m'(k)>0$, so $u_s'(k)>0$ for $s<1$. [Exact crossing and transversality calculation](#ch30-bottle-double-circle)

Why does the curve stay embedded as it moves? In the neck band traversed for $s<1$, put $b=-\sin u>0$ and $c=\cos u$. Then $b<3/5$ and $c>4/5$. The raw $y$ coordinate is $4b^2-kRf/2$, with $f=b^3(16c^4-1)>0$. Using $R\le2/5$, $|R_u|\le2/3$ and $|f_u|\le45b^2c$ gives

$$
\left|\partial_u(Rf/2)\right|\le5b^3+9b^2c\le(153/20)bc<8bc.
$$

Thus the partial derivatives of $y$ with respect to $u$ and $k$ are both negative. On $\Gamma_s$, equal $y$ coordinates force equal $k$, and $z=R\sin v$ distinguishes the angles. Immersion keeps the tangent of $\Gamma_s$ nonzero. The endpoint $\Gamma_1(v)=\frac25(-\cos v,0,\sin v)$ is a plane circle.

Let $T$ be the unit tangent in the direction of increasing $v$ and $n$ a unit surface normal. The neck normal deforms along $\Gamma_s$ to the constant $\pm e_y$. On $\Gamma$, the two transverse sheets have linearly independent normals in $T^\perp$, so normalized linear interpolation joins them. Compactness gives a common sufficiently small width within the tubular neighborhoods, keeping the ribbon embedded throughout both deformations. The final plane circle and its normal push-off bound disjoint parallel disks. Hence the integer linking number of $\Gamma$ with either sheet's normal push-off is $0$.

At the plane circle with zero self-linking, the frame $(T,n\times T,n)$ makes one turn about raw $+y$. A framing of self-linking number $\ell$ adds $\ell$ signed turns of the normal about $T$ relative to this zero-linking framing, so one lap multiplies the spin lift by $(-1)^{1+\ell}$. Both sheets here have $\ell=0$. Their lifts end at $-q_0$ after one lap and return to $q_0$ after two. Right-translating each frame loop $F(v)$ to $F(v)F(0)^{-1}$ gives the same based homotopy class as the fixed-axis loop above.

::: {.example #ex-ch30-mobius-720-spinor-and-klein-throat-reflux-audit title="Quantitative Audit: Half-Turn and Quarter-Turn Integer Spinor 360° Flip / 720° Restoration and Five-Rung Klein Throat Reflux Ledger"}
We verify two-lap spinor closure and the five-rung throat reflux ledger by pure integer quaternion arithmetic (`manual derivation` / `NUM`):

1. **Two-lap closure of the half-turn step $\mathrm{step} = (0, 1, 0, 0) = \mathbf{i}$ and integer $90^\circ$ generator $g = (1, 1, 0, 0)$**: The generator $\mathbf{i}$ ($180^\circ$ spatial turn per beat) obeys $\mathbf{i}^1 = (0,1,0,0) \sim [0:1:0:0]$, $\mathbf{i}^2 = (-1,0,0,0) \sim [1:0:0:0]$ ($360^\circ$: projective return with negative spinor sign), and $\mathbf{i}^4 = (+1,0,0,0)$ ($720^\circ$ restoration); meanwhile $g = (1,1,0,0)$ ($\lVert g\rVert^2 = 2$, inducing the exact integer $90^\circ$ spatial rotation $\mathrm{Ad}(g)(v_1,v_2,v_3) = (v_1,-v_3,v_2) \in \mathrm{SO}(3,\mathbb{Z})$ per beat) has exact eight-beat powers:

   $$
   \begin{aligned}
   g^1 &= (1, 1, 0, 0), & g^2 &= (0, 2, 0, 0), & g^3 &= (-2, 2, 0, 0), & g^4 &= (-4, 0, 0, 0) \sim [1:0:0:0], \\
   g^5 &= (-4, -4, 0, 0), & g^6 &= (0, -8, 0, 0), & g^7 &= (8, -8, 0, 0), & g^8 &= (+16, 0, 0, 0) \sim [1:0:0:0].
   \end{aligned}
   $$

2. **Synchronized sheet-sign ledger across three exact spinor families** (cross-checked against $u_{90}^8 \equiv 1$ in [`sqrt_two_spinor`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor) and the $120^\circ$ six-beat orbit in [`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit)). The waist and horizon coordinates in the table are for the paths about $\mathbf i$. The table uses the identity ray $[1:0:0:0]$ as the fidelity reference. The body-diagonal path advances by $120^\circ$ per step, with unit rotor $g_{120}=(1+\mathbf i+\mathbf j+\mathbf k)/2$.

| Cumulative spatial turn | Half-turn $\mathbf{i}^m$ | Quarter-turn $g^m = (1,1,0,0)^m$ | Body-diagonal $g_{120}^m$ | Projective ray and signed spinor sheet |
| --- | --- | --- | --- | --- |
| $0^\circ$ (initial) | $(+1, 0, 0, 0)$ | $(+1, 0, 0, 0)$ | $(1, 0, 0, 0;\, 1)$ | Reference ray $[1:0:0:0]$, positive sheet $+\psi_0$ |
| $90^\circ$ (`1/2` waist) | — (mid-beat) | $(1, 1, 0, 0)$ ($m=1$) | — (before $120^\circ$ beat 1) | Self-dual waist $[1:1:0:0]$, fidelity $\frac{1}{2}$ to the identity ray |
| $180^\circ$ (horizon) | $(0, 1, 0, 0)$ ($m=1$) | $(0, 2, 0, 0)$ ($m=2$) | — (between $120^\circ$ and $240^\circ$) | Antipodal horizon $[0:1:0:0]$, $\kappa = 0$ |
| **$360^\circ$ (1 lap)** | **$(-1, 0, 0, 0)$ ($m=2$)** | **$(-4, 0, 0, 0)$ ($m=4$)** | **$(-1, 0, 0, 0;\, 1)$ ($m=3$)** | **Projective return $[1:0:0:0]$, negative sheet $-\psi_0$** |
| $540^\circ$ (2nd horizon) | $(0, -1, 0, 0)$ ($m=3$) | $(0, -8, 0, 0)$ ($m=6$) | — (between $480^\circ$ and $600^\circ$) | Second horizon crossing $[0:1:0:0]$, $\kappa = 0$ |
| **$720^\circ$ (2 laps)** | **$(+1, 0, 0, 0)$ ($m=4$)** | **$(+16, 0, 0, 0)$ ($m=8$)** | **$(+1, 0, 0, 0;\, 1)$ ($m=6$)** | **Two turns about the fixed axis, positive sheet $+\psi_0$ restored** |

3. **Five-rung Klein throat scale reflux ledger ($k \in \{1, 2, 3, 4, 8\}$)**: Auditing identical rational fidelity to the `1/2` waist $[1:1:0:0]$ across outer $[1:k:0:0]$ ($x/w = k$) and Klein-inverted inner $[k:1:0:0] = [\mathcal{J}(1,k,0,0)]$ ($x/w = 1/k$):

| Scale rung $k$ | Outer scale ray $[1:k:0:0]$ | Klein-inverted inner ray $[k:1:0:0]$ | Shared waist fidelity $\frac{(1+k)^2}{2(1+k^2)}$ | Six-decimal readout and Schwarzschild $\tilde{r} \leftrightarrow \tilde{r}^{-1}$ mirror |
| --- | --- | --- | --- | --- |
| $k = 1$ | $[1:1:0:0]$ | $[1:1:0:0]$ | $\mathbf{1}$ | $1.000000$ (fidelity of the waist to itself. $I_M$ fixes the corresponding radius at $r=M/2$, where $\tilde r=1$) |
| $k = 2$ | $[1:2:0:0]$ | $[2:1:0:0]$ | $\mathbf{\frac{9}{10}}$ | $0.900000$ (octave mirror shell pair, $\tilde{r} = \frac{1}{2} \leftrightarrow 2$) |
| $k = 3$ | $[1:3:0:0]$ | $[3:1:0:0]$ | $\mathbf{\frac{4}{5}}$ | $0.800000$ (`3-4-5` Pythagorean dual shell, $\tilde{r} = \frac{1}{3} \leftrightarrow 3$) |
| $k = 4$ | $[1:4:0:0]$ | $[4:1:0:0]$ | $\mathbf{\frac{25}{34}}$ | $0.735294$ (fourfold deep-well / far-field reflux pair, $\tilde{r} = \frac{1}{4} \leftrightarrow 4$) |
| $k = 8$ | $[1:8:0:0]$ | $[8:1:0:0]$ | $\mathbf{\frac{81}{130}}$ | $0.623077$ (octant-scale reflux shell, approaching polar floor $\frac{1}{2}$ as $k \to \infty$) |
:::

Fix two equal-time routes and parallel-transport each initial tangent along its own route. In waist-sphere coordinates $e_1,e_2,e_3$, take $0<C<\pi/4$, $q=(e_1+e_3)/\sqrt2$ and $q_*=\cos C\,e_2-\sin C\,e_3$. Follow minor great-circle arcs from $q$ to $q_*$ via $e_3$ on one route and via $e_1,e_2$ on the other. Both total central angles are $3\pi/4+C$, so equal speeds give equal travel times. The transported initial tangents lie along $-e_1$ and $-\sin C\,e_2-\cos C\,e_3$, respectively, hence are orthogonal. At the endpoint choose a common ordered measurement frame in which the two lines are $j,k$. This experiment applies the [prime rotor of §30.6](ch30-s06-information-generability-and-missing-arc-gaps.md) $[1:2:0:0]$ to both. Each step multiplies the $jk$ plane by $(-3+4i)/5$. Write $A_n+iB_n=(-3+4i)^n$. The [ordered squared readings of §30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) are $(A_n^2,B_n^2)/25^n$ for the first route and the reverse pair for the second. Since $A_n^2+B_n^2=25^n$ is odd, the two entries always differ. The first step already gives $(9/25,16/25)$ and $(16/25,9/25)$. [The equal-time routes and their common calibration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353692840)

Define the scale $s$ as the ratio of the absolute components and use the throat readout in the table, $F(s)=(1+s)^2/[2(1+s^2)]$, with continuous value $1/2$ on either axis. For normalized squares $x,y$ this is $F=1/2+\sqrt{xy}$. Exchanging the coordinates preserves their product, so both routes give $F_n=1/2+|A_nB_n|/25^n$, including $49/50$ at the first step. This rational number still identifies the step. From $A_1=-3,B_1=4$ and Gaussian integer multiplication, $B_n\equiv2A_n\pmod5$ and $A_{n+1}\equiv4A_n\pmod5$ for $n\ge1$, so $5\nmid A_nB_n$. The numerator $25^n+2|A_nB_n|$ is odd. Thus the reduced denominator is exactly $2\cdot25^n$, also valid at $n=0$. Sampling at the [Pell counts in the next section](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md#sec-ch30-9-3) $0,1,8,63,496,\ldots$ gives successive exponents of 5 in the denominator of $0,2,16,126,992,\ldots$. The readout identifies the clock position while giving the same time series for both routes. [Rational readings and integer verification](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356430763)

The fourth experiment card shows the lift of the fixed-axis rotation alongside the twist of the Möbius band.

::: {.viz src="taiji-klein-mobius-reflux-sandbox" preset="antipodal-octant-twist-and-720-spinor-loop" height="540"}
**Antipodal $\mathcal{E}_{1/8}$ Octant Twist and $360^\circ$ Flip / $720^\circ$ Two-Lap Spinor Restoration (`antipodal-octant-twist-and-720-spinor-loop`).** Twin violet antipodal octant wedges $\mathcal{E}_{1/8}(+,+,+)$ and $\mathcal{E}_{1/8}(-,-,-)$ sit encircled by a violet Möbius spinor band with an ink rotation axis and frame flag (`MODEL`). Advancing the selected fixed-axis rotation along the timeline through one full $360^\circ$ turn ($g^4 = (-4,0,0,0)$, $g_{120}^3=-1$) returns the spatial frame while flipping the spinor bead and readout from cyan $+1$ through ink zero onto the magenta negative sheet $-1$, restoring the cyan positive sheet $+1$ only at $720^\circ$ ($g^8 = (+16,0,0,0)$, $g_{120}^6=+1$; green `LEAN ✓` badges anchor [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit), and [`sqrt_two_spinor`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor)).
:::

---

## 30.8.4 Four-Tier Epistemic Audit and Baton Handoff to §30.9 Chiral Aperiodic Unfolding {#sec-ch30-8-4}

We synthesize all four geometric–topological pillars of this section in a compact overview table:

| Structural pillar | Core exact identity and quantitative benchmark | Formal anchors and epistemic grade |
| --- | --- | --- |
| **Unmasking 5 projections** | $[w:x:y:z] \equiv [-w:-x:-y:-z]$; $\mathbb{RP}^3 \setminus \mathbb{RP}^2 \cong B^3$ vs. two-sided $S^2$ split | [`kappa_scale`](lean:D5/S3/Quantum/AURICOmega/ProjectiveOverlapScaling.kappa_scale), [`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides), [`projectiveModel_featureRank_ten`](lean:D5/S3/Quantum/AURICOmega/ProjectiveQuaternionModel.projectiveModel_featureRank_ten) (`LEAN ✓` + `MODEL`) |
| **Twin-Möbius Klein sewing** | $\mathcal{K}_{\mathrm{Klein}} \cong \mathcal{M}_+ \sqcup_{S^1} \mathcal{M}_-$, $\partial\mathcal{K} = \emptyset$, $\chi = 0$; radial embedding $\Phi_\varepsilon$ for $0<\varepsilon<1$, and smooth laboratory bottle embedding $\widehat B_\lambda$ exactly when $\lambda\ne0$ | The gluing is a `Literature` result. Both embeddings follow by `manual derivation`. |
| **Klein throat scale reflux** | $\mathcal{J}(q) = \overline{q}\mathbf{i}$ is an integral isometry of order four with $\det\mathcal{J}=-1$. Its meridian reflection exchanges $[1:k]$ and $[k:1]$ with $\kappa = \frac{(1+k)^2}{2(1+k^2)}$, giving $1, \frac{9}{10}, \frac{4}{5}, \frac{25}{34}, \frac{81}{130}$ at $k=1,2,3,4,8$ | `manual derivation` establishes the integral isometry, its order in four dimensions and determinant, the meridian reflection, and the general formula for the shared fidelity. The five tabulated values are `NUM`. The rational 2-jet of $x\mapsto 1/(1+x^2)$ at $x=1$ is equivalent to $\langle 1/2,-1/2,1/4\rangle$ under `Jet2.Equivalent` (`LEAN ✓` [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)). For real $M,r>0$, $I_M(r)=M^2/(4r)$ is an involution. It preserves the areal radius and the radial metric coefficient under pullback, and exchanges the two sides of $r=M/2$. The areal radius is at least $2M$, with equality exactly at $r=M/2$ (`LEAN ✓` [`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)). |
| **$720^\circ$ antipodal spinor loop** | The fixed-axis lift gives $q(2\pi)=-1$ and $q(4\pi)=+1$, with both endpoints projecting to the identity rotation. The lab stations give $g^4=(-4,0,0,0)$ and $g^8=(16,0,0,0)$. | The fixed-axis lift is a manual derivation. The antipodal octant and throat interpretation is `MODEL`. See the frozen anchors [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`sqrt_two_spinor`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_spinor), [`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit). |

We conclude by sealing every formal declaration, classical mathematical and physical citation, and open problem boundary inside our four-tier epistemic audit box:

::: {.remark #rem-ch30-mobius-klein-lawson-jordan-brouwer-literature title="Literature Lineage and Four-Tier Epistemic Audit for Möbius Bands, Klein Bottles, Lawson Minimal Surfaces, Jordan–Brouwer Separation, and 4π Spinor Interferometry (Literature / OPEN)"}
Every claim in this section is partitioned strictly across four epistemic tiers:

1. **Lean 4 kernel anchors (the `trureturing@dev` revision selected by the book’s lockfile).** The lockfile records `axioms = []` for each of the six theorems in [@thm-ch30-mobius-klein-omega-axiom-free-anchors] (blue **`LEAN ✓ · Axiom-free`**). Of the eleven theorems in [@thm-ch30-mobius-klein-double-cover-throat-anchors], `g120_spin_six_beat_orbit`, `sqrt_two_spinor`, `cayley_antipodal_closure`, and `kappa_scale` each record `["propext"]`. The entry for `isotropic_schwarzschild_throat_and_inversion_isometry` records `["Classical.choice", "Quot.sound", "propext"]`. The other six entries omit `axioms`, leaving their exact dependencies unknown within the three permitted standard axioms.

2. **Classical topological, differential-geometric, and spinor-interferometry literature (`Literature`, not formalized beyond the declarations above)**: The one-sided non-orientable band was discovered independently by A. F. Möbius (1858 Paris Academy memoir, in *Gesammelte Werke* II, 1886) and J. B. Listing (1858, *Abh. K. Ges. Wiss. Göttingen* **10**, 97–182, 1862); the closed boundaryless surface sewn from two Möbius bands was introduced by F. Klein (*Math. Ann.* **21**, 141–218, 1882); two-sided separation and orientability obstructions in simply connected $\mathbb{R}^3$ and $S^3$ stem from C. Jordan (*Cours d'analyse*, 1887), L. E. J. Brouwer (*Math. Ann.* **71**, 314–319, 1911), J. W. Alexander (*Proc. Natl. Acad. Sci. USA* **10**, 6–8, 1924), and H. Samelson (*Proc. Amer. Math. Soc.* **22**, 300–301, 1969), while smooth embeddings of non-orientable closed surfaces in $\mathbb{RP}^3$ (odd crosscap genus only) versus lens spaces $L(4n, 2n\pm 1)$ (embedding the Klein bottle) were classified by G. E. Bredon & J. W. Wood (*Invent. Math.* **7**, 83–110, 1969); tangent vector-field index theorems on $S^2$ versus $\chi = 0$ manifolds stem from H. Poincaré (*J. Math. Pures Appl.* (4) **1**, 167–244, 1885) and L. E. J. Brouwer (*Math. Ann.* **71**, 97–115, 1912); the immersed minimal Klein bottle $\tau_{2,1} \subset S^3$ was constructed by H. B. Lawson Jr. (*Ann. of Math.* **92**, 335–374, 1970); and the $720^\circ$ belt trick and neutron-interferometry $4\pi$ spinor sign flip stem from P. A. M. Dirac (*The Principles of Quantum Mechanics*, 1930), Y. Aharonov & L. Susskind (*Phys. Rev.* **158**, 1237–1238, 1967), and H. Rauch et al. (*Phys. Lett. A* **54**, 425–427, 1975);

3. **Exact rational algebra and four-dimensional zero-crossing lift (`manual derivation`)**: Antipodal overlap invariance $\kappa(-p, -q) = \kappa(p, q)$, Euler additivity $\chi(\mathcal{K}_{\mathrm{Klein}}) = 0$, injectivity of $\Phi_\varepsilon(x, y) = (1 + \varepsilon\cos y)\tau_{2,1}(x, y)$ on $\mathbb{R}^2 / \langle T_1, T_2\rangle$, the smooth embedding criterion $\lambda\ne0$ for the laboratory bottle lift $\widehat B_\lambda$, the fixed-axis spinor endpoints, the determinant, order, fixed loci and reciprocal meridian action of the orientation-reversing integral isometry $\mathcal J$, and the spinor power tables and five-rung reflux ratios in [@ex-ch30-mobius-720-spinor-and-klein-throat-reflux-audit] follow by elementary exact arithmetic and analytic identities;

4. **Unified model and open frontiers (`MODEL` / `OPEN`)**: The *Taiji* Klein–throat reflux model $\mathfrak{K}_\Omega$ ([@def-ch30-mobius-klein-taiji-and-throat-reflux-model]) is a cross-domain **`MODEL`**; continuum 4D spin-$2$ Einstein gravitational dynamics ([@prob-ch34-gravity-dynamics-and-coupling]), black-hole horizon unitarity ([@prob-appendix-d-time-horizon]), and holographic Einstein–Rosen wormhole–entanglement equivalence $\mathrm{ER}=\mathrm{EPR}$ ([@conj-er-equals-epr]) remain strictly **`OPEN`**.
:::

From interior-chord pivot tunneling, attosecond temporal double slits, rotor sagitta calculus, the corner-free minimal circular-arc spacetime body $\mathcal{B}_\Omega$, and transcendental-free rational path integrals with volume–clock reciprocity, to the $\mathcal{E}_{1/8}$ octant information atom, unmasking the five Euclidean projection shadows, and sewing the *Taiji* Klein bottle with throat scale reflux, flat-tangent creases, singularities, inside/outside walls, and Russian-doll container illusions have been swept clear!

[§30.9](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) presents projection of the Taiji Klein manifold onto flat slices as a `MODEL` and compares it with the $7+1$ Mystic core of the chiral 2D **`Spectre`** and the missing octant and $24$-panel homochiral locks of the strongly aperiodic 3D **`Chair44`**. The two monotiles have independently established substitution rules. [§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md) then closes octant Berry path integrals and root self-referential $\theta^*$ temporal gravity before [Chapter 31](ch31-arc-calculus-and-riemann-hypothesis.md) returns to prime circular arcs. Explore the five experiment cards in the laboratory below.

::: {.viz src="taiji-klein-mobius-reflux-sandbox" height="620"}
**Full Interactive Laboratory for Unmasking Five Euclidean Projections, Twin-Möbius Taiji Klein-Bottle Sewing, Klein Throat Scale Reflux, and $720^\circ$ Spinor Closure (`taiji-klein-mobius-reflux-sandbox`).** The full three-column dark laboratory integrates dual-lens projection switching, the central 3D solid stage, the bottom comparative curve strip plot (`.strip`) and playback rail (`footer.rail`), the right-column parameter panel (`#ctlPanel`) and live readouts, and the formal evidence boxes (`#basis`) plus theory drawer, letting you traverse all five progressive experiment cards and bidirectionally sweep five-screen shadow stations, twin-Möbius sewing $\lambda$ and bottle vs. figure-8 immersion mode across the `1/2` waist, Klein throat reflux $\lambda$ and scale rung $k \in \{1, 2, 3, 4, 8\}$, $0^\circ \to 720^\circ$ fixed-axis spinor paths, and fourth-coordinate lift $\lambda$ ($w = \sin 2u$) (violet renders Steiner's Roman projective surface, concentric `S² ⊂ S²` rings, the `1/2` boundary and throat ring $S^1$, antipodal octant wedges, and the Möbius spinor band; cyan marks point $p$, the Yang Möbius band $\mathcal{M}_+$, outer sheet `[1:k]`, $0^\circ / 720^\circ$ positive spinor bead, and wall ring in the magnifier; magenta marks antipode $-p$, the Yin Möbius band $\mathcal{M}_-$, inner sheet `[k:1]`, $360^\circ$ negative spinor bead, and neck ring in the magnifier; ink renders image $f(p)$ and shadow screens, the walker/normal and nowhere-vanishing tangent circulation, the $\mathcal{J}$ meridian curve, the spinor axis/flag, and the fourth-coordinate $w$-axis; amber is strictly reserved for active controls and draggable 3D stage handles; red is strictly reserved for the three `OPEN` conjecture and problem badges inside the evidence panel and theory drawer; and blue `LEAN ✓ · Axiom-free` plus green `LEAN ✓` badges anchor the six zero-axiom theorems and eleven general frozen theorems).
:::
