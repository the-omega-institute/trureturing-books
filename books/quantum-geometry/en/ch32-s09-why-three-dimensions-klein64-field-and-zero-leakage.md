# 32.9 Why Space Is Uniquely Three-Dimensional: Co-Dimensional Field Self-Closure, the d = 4 Octahedral Core-Shattering Obstruction, and Zero-Leakage Uniqueness in Klein64 {#sec-ch32-why-three-dimensions-klein64-field-and-zero-leakage}

> *"Now it seems we can answer why space is three-dimensional: because we have found a closed Klein-64 space whose interior consists entirely of three-dimensional fields, nesting self-similarly with zero information leakage."*

From the three-dimensional concept-field ceiling established in [§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md), through infinity-free rational mathematics $\mathbf{Math}_\Omega$ and the zero-axiom Lean 4 foundation `OmegaMath` in [§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md), back to the fivefold $L_{\max} = 3$ halting and prime-register lock of [§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md) and the Cayley–Klein folded-resolution space $\mathbb{F}_{64}$ of [§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md), this closing section of Chapter 32 confronts one of the oldest ontological questions in physics and geometry: **why is macroscopic physical space itself uniquely three-dimensional ($d = 3$), rather than a two-dimensional plane, a four-dimensional Euclidean bulk, or a seven-dimensional octonionic arena?**

The epigraph delivers the structural answer in a single stroke: spatial three-dimensionality is neither a contingent initial accident nor an a posteriori anthropic filter appealing to planetary orbital stability; rather, inside the closed Klein-64 space (`Klein64`, the compact closure uniting the fundamental prototile $\mathcal{Q}_\Omega / \mathcal{K}_{64}$ with folded space $\mathbb{F}_{64}$), **$d = 3$ is the unique arithmetic–topological fixed point where co-dimensional internal fields, Hurwitz associative spinor transport, simplex-preserving midpoint self-similarity, and the zero-leakage `64 ≡ 64` operator–geometry bijection close simultaneously**!

Up front, we enforce our **four-tier epistemic contract**: first, at the commit resolved by this edition's lockfile, $8$ pure `OmegaMath` / zero-axiom declarations on orthogonal half-step triad quarter excess, the self-dual waist 2-jet and cubic nilpotency, Hurwitz twelve-core norms, norm-$5$ prime rotors, graviton polarizations in $D = 3, 4, 5$, two-step simplicial coboundary vanishing, and post-halting `Fractran` stability satisfy `declarations[<gid>].axioms = []`, assembled in [@thm-ch32-dim3-klein64-omega-axiom-free-anchors] under the blue **`LEAN ✓ · Axiom-free`** badge; second, $12$ general frozen declarations on three-anchor Gram positivity, two-axis finite rotation words, unit-quaternion ternary isomorphism and heap invariance, Grand Unification uniqueness of $D = 4$, the Hopf ray kernel and double-cover sheet flip, pinching Hilbert–Schmidt Pythagoras, the free commutative monoid on primes, integer dyadic quarter-depth, division-free Cayley antipodal closure, and universal discontinuity of single-chart shell decoders carry green **`LEAN ✓`** in [@thm-ch32-dim3-klein64-hopf-gram-primes-anchors]; third, all five cross-dimensional finite algebraic and integer witnesses of closed `Klein64` carry **`manual derivation` / `NUM`** ([@ex-ch32-why-three-dimensions-finite-audit]); fourth, the six-criterion `Klein64` dimensionality sieve ([@def-ch32-klein64-three-dimensional-uniqueness-sieve]) is marked **`MODEL`**, classical and modern Kant–Ehrenfest–Hurwitz–Fermat–Legendre–Hopf–Tsiokos–Kamenetsky references carry **`Literature`**, and continuum gravitational dynamics, three-generation couplings, and AF-GUT running thresholds remain strictly red **`OPEN`** ([@rem-ch32-why-three-dimensions-epistemic-boundary]).

---

## 32.9.1 Why Every Internal Field Is Three-Dimensional: Co-Dimensional Curl Closure ($\binom{d}{2} = d$), Hurwitz Associative Filtering, and the $d = 4$ Octahedral Core-Shattering Obstruction {#sec-ch32-09-1}

At the commit resolved by this edition's lockfile, we first establish eight zero-axiom frozen declarations whose transitive axiom closure is strictly empty (`axioms = []`), each carrying the blue **`LEAN ✓ · Axiom-free`** badge:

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

Standing on the zero-axiom arithmetic bedrock of [@thm-ch32-dim3-klein64-omega-axiom-free-anchors], we first derive across exterior differential algebra, norm-preserving spinor transport, and positive-orthant midpoint subdivision the three local closure laws that force every internal field and elementary cell inside `Klein64` onto **$d = 3$**:

1. **Law 1 — Zero-leakage exterior co-dimensionality $\dim\Lambda^2(\mathbb{Q}^d) = \dim\Lambda^1(\mathbb{Q}^d) \iff d = 3$ (`MODEL` + `manual derivation`)**: Inside an exteriorless $d$-dimensional rational carrier $\mathbb{Q}^d$ ($d \ge 1$) forbidden from borrowing extra ambient dimensions, polar force vectors and displacement gradients inhabit the $1$-vector space $\Lambda^1(\mathbb{Q}^d)$ of dimension $\binom{d}{1} = d$, whereas oriented circulation planes, magnetic curls, Berry-curvature plaquettes, and spin-precession bivectors inhabit the $2$-vector space $\Lambda^2(\mathbb{Q}^d)$ of dimension $\binom{d}{2} = \frac{d(d-1)}{2}$. Requiring every planar circulation and curl flux to fold losslessly **back into a vector field of the exact same space** without external component leakage (an isomorphic rational Hodge duality $\star : \Lambda^2(\mathbb{Q}^d) \xrightarrow{\sim} \Lambda^1(\mathbb{Q}^d)$) imposes the quadratic co-dimensional closure equation:

   $$
   \dim\Lambda^2(\mathbb{Q}^d) \;=\; \dim\Lambda^1(\mathbb{Q}^d) \;\Longleftrightarrow\; \frac{d(d - 1)}{2} \;=\; d \;\Longleftrightarrow\; d^2 - 3d \;=\; 0 \;\Longrightarrow\; d \;=\; \mathbf{3} \quad (d \ge 1). \tag{32.9.1}
   $$

   Auditing each positive integer dimension $d$ exposes the exact algebraic filter of (32.9.1) (`manual derivation`):

   - **$d = 1$ (irrotational dead line)**: $\binom{1}{2} = 0 \neq 1$; not a single rotational plane exists, so excitations collide head-on with zero internal curl;
   - **$d = 2$ (out-of-plane curl puncture and Abelian order loss)**: $\binom{2}{2} = 1 < 2$; two planar axes span only $1$ scalar plane whose curl $\nabla\times\mathbf{u}$ pierces orthogonally out of the plane, while Abelian $\mathrm{SO}(2)$ erases non-commuting causal gate order;
   - **$d = 3$ (unique co-dimensional self-closing field carrier!)**: $\binom{3}{2} = \mathbf{3} = d$! The rational Hodge star $\star : \Lambda^2(\mathbb{Q}^3) \xrightarrow{\sim} \mathbb{Q}^3$ keeps polar gradients, axial curl/Berry/magnetic fields, and the foveal spinor precession cross product $-\mathbf{u}\times\mathbf{v}$ $100\%$ inside $\mathbb{Q}^3$, pairing with simplicial nilpotency $d_2 \circ d_1 \equiv 0$ (Clause 4 of [@thm-ch32-dim3-klein64-omega-axiom-free-anchors], [`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)) to form the palindrome $\dim\Lambda^\bullet(\mathbb{Q}^3) = (\mathbf{1, 3, 3, 1})$, while $D = d + 1 = 4$ unlocks $\operatorname{gravitonPolarizationCount}(4) = 2$ propagating graviton polarizations (Clause 3, [`graviton_polarizations_three_four_five`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five), vs. $0$ in $D = 3$);
   - **$d \ge 4$ (bivector overflow leakage and $d = 4$ reducible fission)**: At $d = 4$, rotational planes jump to $\binom{4}{2} = \mathbf{6} > 4$, leaking $+2$ unmatched components, while for $d \ge 5$, $\binom{d}{2} = 10, 15, 21, \dots$ overflows quadratically:

   $$
   \begin{aligned}
   d = 3:\quad &\dim\Lambda^\bullet(\mathbb{Q}^3) = (\mathbf{1, 3, 3, 1}), \qquad \star : \Lambda^2(\mathbb{Q}^3) \xrightarrow{\;\sim\;} \Lambda^1(\mathbb{Q}^3), \qquad \mathfrak{so}(3) \cong \mathfrak{su}(2)\;\;(\text{simple}), \\
   d = 4:\quad &\dim\Lambda^\bullet(\mathbb{Q}^4) = (1, 4, \mathbf{6}, 4, 1), \qquad \star^2\big|_{\Lambda^2} = +1 \;\Longrightarrow\; \mathfrak{so}(4) \;\cong\; \mathfrak{su}(2)_L \oplus \mathfrak{su}(2)_R \;\;(6 = 3 + 3).
   \end{aligned}
   $$

   Here lies the first algebraic meaning of "whose interior consists entirely of three-dimensional fields": even if one writes the six-dimensional bivector space at $d = 4$, Euclidean Hodge duality $\star^2 = +1$ immediately cleaves it back into two decoupled **three-dimensional self-dual and anti-self-dual fields** ([§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md); differential $2$-form electrodynamics can still be written in any dimension without this co-dimensional vector-return stipulation, losing intrinsic vector–curl self-duality, `MODEL`).

2. **Law 2 — Hurwitz norm-multiplicative and associative spinor connection filter (`Literature` + `manual derivation`)**: Across closed `Klein64` and $\mathbb{F}_{64}$, singularity-free throat traversal and foveal recentering rely on the homogeneous spinor connection $p \ominus_{\mathcal{Q}} a := \overline{a}\cdot p$ carrying $1$ scalar focal/waist coordinate $w$ plus $d$ imaginary spatial coordinates $\mathbf{x} \in \mathbb{Q}^d$ (total dimension $1 + d$). Preventing zero divisors and probability-norm leakage under composition demands exact norm multiplicativity $\lVert a \cdot b\rVert^2 = \lVert a\rVert^2\,\lVert b\rVert^2$. By Hurwitz's composition-algebra theorem (Hurwitz 1898, `Literature`), norm composition restricts $1 + d \in \{1, 2, 4, 8\}$, immediately paring spatial candidates down to $d \in \{0, 1, 3, 7\}$—so **$d = 4$ ($1 + 4 = 5$) possesses no normed division algebra at all**! Testing non-Abelian axial locking ($ab \neq ba$) and multi-step path associativity ($(ab)c = a(bc)$) across the four survivors eliminates commutative $d = 0$ ($\mathbb{Q}$) and $d = 1$ ($\mathbb{Q}(i)$); and at the sole higher survivor $d = 7$ (rational Cayley octonions $\mathbb{O}(\mathbb{Q}) = \mathbb{H}(\mathbb{Q}) \oplus \mathbb{H}(\mathbb{Q})\ell$ under Cayley–Dickson multiplication $(a,b)(c,d) := (ac - \overline{d}b,\, da + b\overline{c})$ on basis units $o_1 = (i,0),\, o_2 = (j,0),\, o_4 = (0,1)$), associativity collapses:

   $$
   \begin{aligned}
   d = 3\;\bigl(\mathbb{H}(\mathbb{Q})\bigr):&\quad ij = k \neq -k = ji, \qquad (ij)k = k^2 = \mathbf{-1} \;=\; i^2 = i(jk), \\
   d = 7\;\bigl(\mathbb{O}(\mathbb{Q})\bigr):&\quad (o_1 o_2)o_4 = (k, 0)(0, 1) = \mathbf{+(0, k)} \;\neq\; \mathbf{-(0, k)} = (0, ji) = (i, 0)(0, j) = o_1(o_2 o_4).
   \end{aligned} \tag{32.9.2}
   $$

   The nonzero octonionic associator $[o_1, o_2, o_4] := (o_1 o_2)o_4 - o_1(o_2 o_4) = 2(0, k) \neq (0, 0)$ means composing three consecutive zoom or transport steps in $d = 7$ flips the normal component depending on parenthesization, inflicting unremovable associator path leakage! Hence **$d = 3$ alone** (rational quaternions $\mathbb{H}(\mathbb{Q})$, anchored by `Hurwitz.Core` [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit) and `S5.Generator` [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five) in [@thm-ch32-dim3-klein64-omega-axiom-free-anchors] Clause 2) is simultaneously **norm-multiplicative, non-Abelian, and strictly associative**.

3. **Law 3 — Simplex-preserving midpoint self-similarity and the $d = 4$ octahedral core-shattering obstruction ($\Delta(d, 2)$, `manual derivation` / `NUM`)**: Inspect next what "self-similar nesting" demands on the $(d-1)$-dimensional right-angled spherical orthant simplex $\mathcal{E}_{2^{-d}} \subset S^{d-1}$ with $d$ basis vertices $\mathbf{e}_1, \dots, \mathbf{e}_d$ and $\binom{d}{2}$ unreduced edge-sum midpoints $\mathbf{m}_{ij} := \mathbf{e}_i + \mathbf{e}_j$ ($1 \le i < j \le d$, each of squared norm $2$). Slicing off the $d$ corner sub-simplices $\operatorname{conv}\{\mathbf{e}_i, \mathbf{m}_{ij} : j \neq i\}$ leaves at the center the **second hypersimplex** $\Delta(d, 2) := \operatorname{conv}\{\mathbf{m}_{ij} : 1 \le i < j \le d\}$ with $V_{\mathrm{core}}(d) = \binom{d}{2}$ vertices. For midpoint subdivision to **preserve simplicial combinatorial type across every generation without ad hoc diagonal cuts**, $\Delta(d, 2)$ must itself remain a $d$-vertex $(d-1)$-simplex—forcing $\binom{d}{2} = d \iff \mathbf{d = 3}$ once again:

   - **$d = 2$ (zero interior simplex core)**: A quadrant $1$-arc has $\binom{2}{2} = 1$ midpoint $(1, 1)$; removing the $2$ corner sub-arcs leaves a $0$-point with zero $1$-simplex interior;
   - **$d = 3$ (`1 + 3 = 4` pure spherical triangles preserving full $S_3$ isotropy!)**: On $\mathcal{E}_{1/8} \subset S^2$, the $\binom{3}{2} = 3$ midpoints $(1,1,0),\, (0,1,1),\, (1,0,1)$ have all pairwise dot products equal to $1$, bounding $1$ inverted equilateral spherical triangle ($\det\mathbf{G}_3 = \frac{1}{2}$) framed by $3$ right-angled corner triangles ($\det\mathbf{G}_3 = \frac{1}{4}$, [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter))—`1 + 3 = 4` pure $2$-simplices with unbroken $S_3$ symmetry;
   - **$d = 4$ (central core shatters into a $6$-vertex regular octahedron breaking $S_4$ isotropy!)**: On the 4D orthant spherical tetrahedron $\mathcal{E}_{1/16} \subset S^3$, $4$ parent vertices generate $\binom{4}{2} = \mathbf{6} \neq 4$ edge midpoints:

   $$
   \begin{aligned}
   d = 3:\quad &\bigl\lvert\mathcal{M}_3\bigr\rvert = \binom{3}{2} = \mathbf{3} = d, \qquad \det\mathbf{G}_3^{\mathrm{core}} = \frac{1}{2}, \qquad \det\mathbf{G}_3^{\mathrm{corner}} = \frac{1}{4} \quad (\mathbf{1 + 3 = 4}\text{ pure }2\text{-simplices, }S_3\text{-isotropic}), \\
   d = 4:\quad &\bigl\lvert\mathcal{M}_4\bigr\rvert = \binom{4}{2} = \mathbf{6} \neq 4, \qquad \operatorname{dot}_4\bigl((1,1,0,0),(0,0,1,1)\bigr) = \mathbf{0} \;\neq\; \mathbf{1} = \operatorname{dot}_4\bigl((1,1,0,0),(1,0,1,0)\bigr), \\
   &\Delta(4, 2) \cong \text{regular octahedron (pick }1\text{ of }3\text{ diagonals)} \;\Longrightarrow\; S_4\;(24) \;\longrightarrow\; D_4\;(8)\;\text{isotropy broken!}
   \end{aligned} \tag{32.9.3}
   $$

   As (32.9.3) reveals, the six 4D midpoints split into three mutually orthogonal antipodal pairs $\{(1,1,0,0),(0,0,1,1)\}$, $\{(1,0,1,0),(0,1,0,1)\}$, and $\{(1,0,0,1),(0,1,1,0)\}$ (antipodal dot $= 0$, squared chord $= 4$, vs. adjacent dot $= 1$, squared chord $= 2$), shattering the interior into a **$6$-vertex regular octahedron $\Delta(4, 2)$** carrying half the parent affine volume! Triangulating that central octahedron into $4$ sub-tetrahedra without extra vertices **forces an arbitrary choice of $1$ of its $3$ internal diagonals** $(12\mid 34),\, (13\mid 24),\, (14\mid 23)$, spontaneously breaking symmetric $S_4$ axis isotropy (order $24$) down to dihedral $D_4$ (order $8$)—exposing at the simplicial root why 3D `Chair44` ($7 + 1 = 8$) locks homochirally ([§30.9](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)) whereas tested symmetric lock-marked 4D $15 + 1 = 16$ hyperchair families fail coarse-graining closure (`Literature`)!

---

## 32.9.2 Zero Information Leakage in Closed `Klein64` Space: The `64 ≡ 64` Bijection, Fermat Prime Blind Holes, and Hopf Unlinking {#sec-ch32-09-2}

With local fields and simplicial cores locked to $d = 3$, we turn to global quantum-information accounting and manifold topology: **why does closed `Klein64` achieve literal zero information leakage across density operators, prime registers, and dual fish-eye loops exclusively at $d = 3$?** We first assemble twelve general frozen declarations at the commit resolved by this edition's lockfile, each carrying the green **`LEAN ✓`** badge:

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

Clauses 4 and 5 apply unique prime factorization on $\mathbb{N}_+$, induct on recursion fuel in `quarterDepth` for $4^{N+1}$, evaluate homogeneous ratios directly at $q = 0$, and use winding-branch jumps across dense rational circle points to break continuity of every single-valued right inverse. The full proof is checked by the Lean kernel.
:::

Anchored by [@thm-ch32-dim3-klein64-omega-axiom-free-anchors] and [@thm-ch32-dim3-klein64-hopf-gram-primes-anchors], three global zero-leakage laws seal the uniqueness of $d = 3$ inside closed `Klein64`:

1. **Law 4 — The `64 ≡ 64` operator–geometry zero-leakage bijection and $\frac{1}{8}$ aperture lock (`MODEL` + `manual derivation`)**: Cutting $d$-dimensional space along $d$ orthogonal binary planes yields $2^d$ orthants, so the orthant-indexed rational world operator $\mathbf{\Omega} \in \mathbb{Q}^{2^d \times 2^d}$ (whose $2\times 2$ `QubitMatrix` prototype diagonal–off-diagonal Pythagorean budget is anchored by [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) and extends by trace orthogonality to $2^d \times 2^d$) contains $N_{\mathrm{op}}(d) := (2^d)^2 = 2^{2d}$ independent entries. Independently of $d$, universal `Jet2` cubic nilpotency $\eta^3 \equiv 0$ ([`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)) and three-beat halting ([`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)) cap unrenormalized subdivision at $L_{\max} = 3$ ($\varepsilon_{\mathrm{self}} = 2^{-3} = \frac{1}{8}$), multiplying the $(d-1)$-dimensional orthant boundary by $2^{d-1}$ per step into $N_{\mathrm{cell}}(d) := (2^{d-1})^3 = 2^{3d-3}$ cells. Demanding **zero coherence truncation leakage** ($N_{\mathrm{cell}}(d) \ge N_{\mathrm{op}}(d)$) and **zero unanchored ghost redundancy** ($N_{\mathrm{cell}}(d) \le N_{\mathrm{op}}(d)$) solves uniquely to:

   $$
   \begin{aligned}
   N_{\mathrm{cell}}(d) = N_{\mathrm{op}}(d) &\;\Longleftrightarrow\; \bigl(2^{d-1}\bigr)^3 = \bigl(2^d\bigr)^2 \;\Longleftrightarrow\; 2^{3d - 3} = 2^{2d} \;\Longleftrightarrow\; 3d - 3 = 2d \;\Longleftrightarrow\; d = \mathbf{3}, \\
   \bigl(N_{\mathrm{cell}}(d),\, N_{\mathrm{op}}(d)\bigr)_{d=1,2,3,4,7} &\;=\; \bigl((1,4),\; (8,16),\; \mathbf{(64,64)},\; (512,256),\; (262{,}144,\, 16{,}384)\bigr).
   \end{aligned} \tag{32.9.4}
   $$

   Inspect both failure modes: at $d = 2$, $N_{\mathrm{cell}}(2) = 2^3 = \mathbf{8} < \mathbf{16} = 2^4 = N_{\mathrm{op}}(2)$, so the $8$ boundary arcs cannot house the $16$-entry operator and **leak $50\%$ ($8/16$) of quantum coherence**; at $d = 4$, $N_{\mathrm{cell}}(4) = 2^9 = \mathbf{512} > \mathbf{256} = 2^8 = N_{\mathrm{op}}(4)$, spawning **$256$ unanchored ghost cells** (exploding at $d = 7$ to $262{,}144 > 16{,}384$)! Exclusively at **$d = 3$** do cells and operator entries lock in **`64 ≡ 64`** bijection ($4^3 = 8^2 = 64 = 56 + 8$) while the orthant share $2^{-d} = \frac{1}{8}$ coincides identically with $\varepsilon_{\mathrm{self}} = 2^{-3} = \frac{1}{8}$!

2. **Law 5 — $d = 2$ Fermat $4k + 3$ prime blind holes vs. the $d = 3$ contiguous six-prime register (`Literature` + `manual derivation` / `NUM`)**: By [`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes), multiplicative arithmetic memory rests on the orthogonal prime basis. Yet on $d = 2$ quadrant arcs starting from $(1,0), (0,1)$, Fermat's two-square theorem (`Literature`) forbids **every prime $p \equiv 3 \pmod 4$ from ever dividing a coprime sum $x^2 + y^2$**! Consequently, at $L_{\max} = 3$, 2D midpoint splitting produces norms $\{1, 2, 5, 10, 13\}$, lighting only `{2, 5, 13}` inside `[2..13]` and **leaking `3, 7, 11` into permanent arithmetic blind holes**; only at **$d = 3$** do interior lattice triples `(1, 1, 2)`, `(1, 2, 3)`, and `(2, 3, 3)` hit even composite three-square norms $6 = 2\cdot 3$, $14 = 2\cdot 7$, and $22 = 2\cdot 11$ to light all six primes without a single gap while preserving $N \equiv 1, 2 \pmod 4$ (whereas in $d \ge 4$, triangulating $\Delta(4, 2)$ along an internal diagonal forms $(1,1,0,0)+(0,0,1,1)=(1,1,1,1)$ of squared norm $4 \equiv 0 \pmod 4$; [§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)):

   $$
   \begin{aligned}
   d = 2\;(L_{\max} = 3):&\quad \mathcal{N}_3^{(2\mathrm{D})} = \{1, 2, 5, 10, 13\} \;\Longrightarrow\; \mathcal{P}_3^{(2\mathrm{D})} = \{2, 5, 13\} \quad\bigl(\text{leaking primes }\mathbf{3, 7, 11}\bigr), \\
   d = 3\;(L_{\max} = 3):&\quad (1,1,2)\mapsto 6,\; (1,2,3)\mapsto 14,\; (2,3,3)\mapsto 22 \;\Longrightarrow\; \mathcal{P}_3^{(3\mathrm{D})} = \mathbf{\{2, 3, 5, 7, 11, 13\}}\;\;(M_6 = 30{,}030).
   \end{aligned} \tag{32.9.5}
   $$

3. **Law 6 — $\chi = 0$ singularity-free Klein topology and $d \ge 4$ Hopf link unlinking (`LEAN ✓` + `Literature`)**: Universal single-chart discontinuity [`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous) and division-free throat closure [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure) seal global space via projective antipodal folding $\mathbf{q} \equiv -\mathbf{q}$ into $\mathbb{RP}^d \cong S^d / \{\pm 1\}$. At $d = 2$ (and every even $d = 2k$), $\chi(\mathbb{RP}^{2k}) = 1 \neq 0$ forces polar hairy-ball singularities; at **$d = 3$**, $\chi(\mathbb{RP}^3) = \chi(\mathcal{K}_\Omega) = 0$ is everywhere singularity-free AND the dual *Yang*/*Yin* fish-eye core circles $\Gamma_+ \cong S^1, \Gamma_- \cong S^1$ ([§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md), anchored by [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf) and [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)) have codimension $3 - 1 = 2$ with $\pi_1(S^{3-2}) = \pi_1(S^1) \cong \mathbb{Z}$, locking into an unbreakable **Hopf link** ($\mathrm{Lk} = \pm 1$)! For **every $d \ge 4$**, $\pi_1(S^{d-2}) = 0$ lets any two disjoint $1$-circles slip apart along the fourth dimension without crossing:

   $$
   \begin{aligned}
   \chi(\mathbb{RP}^d) = \frac{1 + (-1)^d}{2} = 0 &\;\Longleftrightarrow\; d \equiv 1 \pmod 2 \qquad\bigl(d = 2 \implies \chi(\mathbb{RP}^2) = 1 \neq 0\text{ polar singularity}\bigr), \\
   d \ge 2 \;\land\; \pi_1\bigl(S^{d-2}\bigr) \cong \mathbb{Z} &\;\Longleftrightarrow\; d = \mathbf{3}\;\;\bigl(\mathrm{Lk}(\Gamma_+, \Gamma_-) = \pm 1\bigr), \qquad \forall d \ge 4,\;\; \pi_1\bigl(S^{d-2}\bigr) = 0\;\;(\text{unlinked!}).
   \end{aligned} \tag{32.9.6}
   $$

All six independent uniqueness criteria and their joint verdict across $d \in \{1, 2, 3, 4, 7\}$ align in our **seven-row cross-dimensional uniqueness sieve table**:

| Uniqueness Sieve Criterion | $d = 1$ (Line) | $d = 2$ (Plane) | **$d = 3$ (Closed `Klein64`)** | $d = 4$ (4D Bulk) | $d = 7$ (Imaginary $\mathbb{O}$) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **1. Co-dimensional curl $\binom{d}{2}$ vs. $d$** | $0 \neq 1$ (dead line) | $1 < 2$ (pierces plane) | **`3 = 3` (Hodge self-closure)** | $6 > 4$ (leaks; splits $3+3$) | $21 > 7$ (leaks $+14$) |
| **2. Hurwitz $1+d$ spinor algebra** | Abelian $\mathbb{Q}(i)$ | $1+2=3$ no div. alg. | **$\mathbb{H}(\mathbb{Q})$ normed, non-Ab., assoc.** | $1+4=5$ no normed div. alg. | $\mathbb{O}(\mathbb{Q})$ non-associative |
| **3. Midpoint core $\Delta(d,2)$ vertices** | $0$ (no core) | $1 \neq 2$ (single point) | **`3 = 3` ($2$-simplex, $S_3$-iso.)** | **`6 ≠ 4` (octahedron breaks $S_4$)** | $21 \neq 7$ (core shatters) |
| **4. $L_{\max}=3$ cells vs. operator** | $1 < 4$ ($75\%$ leaked) | $8 < 16$ (**$50\%$ leaked**) | **`64 ≡ 64` ($\varepsilon_{\mathrm{self}}=\frac{1}{8}$ exact)** | $512 > 256$ ($256$ ghost cells) | $262{,}144 > 16{,}384$ (ghosts) |
| **5. $L=3$ primes in `[2..13]`** | $\emptyset$ (none) | `{2,5,13}` (**loses `3,7,11`**) | **`{2,3,5,7,11,13}` gap-free** | 3D faces hit 6; $4\equiv 0\pmod 4$ | 3D faces hit 6; $4\equiv 0\pmod 4$ |
| **6. $\chi(\mathbb{RP}^d)$ & $S^1$ Hopf link** | $\chi=0$, no link | $\chi=1\neq 0$ (polar sing.) | **$\chi=0$ & $\mathrm{Lk}=\pm 1$ locked** | $\chi=1\neq 0$ & $\pi_1(S^2)=0$ unlinks | $\chi=0$, $\pi_1(S^5)=0$ unlinks |
| **7. `Klein64` zero-leakage verdict** | `0 / 6` rejected | `0 / 6` rejected | **`6 / 6` UNIQUE LOCK!** | `0 / 6` rejected | `0 / 6` rejected |

---

## 32.9.3 Formal Uniqueness Synthesis, Cross-Dimensional Finite Audit, Epistemic Closure, and Baton Pass to Chapter 33 {#sec-ch32-09-3}

We now record the formal six-criterion `Klein64` dimensionality sieve, verify all five finite witnesses of the closed `Klein64` uniqueness sieve by hand, and seal our four-tier epistemic boundary:

::: {.definition #def-ch32-klein64-three-dimensional-uniqueness-sieve title="Six-Criterion Klein64 Spatial Three-Dimensionality Uniqueness Sieve (MODEL)"}
Within Rational Folded-Octarcon Geometrodynamics (`RFOG`) and the fundamental prototile $\mathcal{Q}_\Omega$ (`Klein64`), a positive integer spatial dimension $d \in \mathbb{Z}_{\ge 1}$ supports a **self-similarly nested, zero-leakage closed Klein space** (designated **`MODEL`**) if and only if it satisfies six intrinsic compatibility conditions simultaneously:

1. **Co-dimensional internal field closure**: Bivector curl planes match vector axes $\binom{d}{2} = d$, folding every internal circulation back into $\mathbb{Q}^d$ without external leakage;
2. **Normed non-Abelian associative spinor transport**: The $(1 + d)$-dimensional homogeneous spinor carrier forms a non-Abelian, associative normed division algebra so foveal transport $\overline{a}\cdot p$ is division-free and associator-free;
3. **Isotropic simplex-preserving midpoint self-similarity**: Removing $d$ corner sub-simplices from the spherical orthant $(d-1)$-simplex leaves a central hypersimplex $\Delta(d, 2)$ that remains a $d$-vertex $(d-1)$-simplex preserving $S_d$ axis-permutation symmetry;
4. **`64 ≡ 64` operator–geometry bijection**: At the universal cubic-nilpotent halting depth $L_{\max} = 3$, boundary cells $N_{\mathrm{cell}}(d) = 2^{3d-3}$ equal world-operator entries $N_{\mathrm{op}}(d) = 2^{2d}$ (with $2^{-d} = \varepsilon_{\mathrm{self}} = \frac{1}{8}$);
5. **Blind-hole-free contiguous prime register**: Primitive edge-sum squared norms at $L_{\max} = 3$ activate all six contiguous primes `{2, 3, 5, 7, 11, 13}` without Fermat $4k + 3$ blind holes while preserving $N \equiv 1, 2 \pmod 4$;
6. **Singularity-free Klein–Hopf topological lock**: The projective quotient satisfies $\chi(\mathbb{RP}^d) = 0$ while for $d \ge 2$ dual $1$-circle cores link nontrivially in codimension $d - 1 = 2$ ($d \ge 2 \land \pi_1(S^{d-2}) \cong \mathbb{Z}$).

Across all positive integers $d \ge 1$, the joint solution set collapses uniquely to the singleton (pairing with $1$ irreversible diagonal pinching-time readout to yield $D = 3 + 1 = 4$, matching `grand_unification_unique_dimension_four` in [@thm-ch32-dim3-klein64-hopf-gram-primes-anchors] Clause 2):

$$
\bigcap_{k=1}^{6} \mathcal{S}_k(\mathbb{Z}_{\ge 1}) \;=\; \Bigl\{\, d \in \mathbb{Z}_{\ge 1} \;\Big|\; \binom{d}{2} = d \;\land\; 2^{3d-3} = 2^{2d} \;\land\; \bigl(d \ge 2 \land \pi_1(S^{d-2}) \cong \mathbb{Z}\bigr) \,\Bigr\} \;=\; \mathbf{\{3\}}.
$$
:::

We next verify by exact integer and finite rational arithmetic all five quantitative witnesses of the closed `Klein64` uniqueness sieve (`manual derivation` / `NUM`):

::: {.example #ex-ch32-why-three-dimensions-finite-audit title="Quantitative Audit: Step-by-Step Verification of All Five Finite Witnesses of the Klein64 Uniqueness Sieve"}
We check each finite witness across $d \in \{1, \dots, 8\}$ and low-dimensional integer lattices with zero floating-point approximation (`manual derivation` / `NUM`):

1. **Witness 1 (Exterior curl co-dimensionality filter)**: Evaluating $\bigl(\binom{d}{2}\bigr)_{d=1}^8 = (0, 1, \mathbf{3}, 6, 10, 15, 21, 28)$ against $(1, 2, \mathbf{3}, 4, 5, 6, 7, 8)$ isolates the unique root:

   $$
   \Bigl\{\, d \in \{1,\dots,8\} \;\Big|\; \frac{d(d - 1)}{2} = d \,\Bigr\} \;=\; \mathbf{\{3\}};
   $$

2. **Witness 2 ($L_{\max} = 3$ cell-to-operator zero-leakage filter)**: Evaluating $\bigl(N_{\mathrm{cell}}(d), N_{\mathrm{op}}(d)\bigr) = \bigl(2^{3d-3}, 2^{2d}\bigr)$ across $d \in \{1, \dots, 8\}$ gives `(8, 16)` at $d = 2$, **`(64, 64)`** at $d = 3$, `(512, 256)` at $d = 4$, and `(262144, 16384)` at $d = 7$, isolating:

   $$
   \bigl\{\, d \in \{1,\dots,8\} \;\big|\; 2^{3d - 3} = 2^{2d} \,\bigr\} \;=\; \mathbf{\{3\}} \qquad \bigl(N_{\mathrm{cell}}(3) = 64 = N_{\mathrm{op}}(3)\bigr);
   $$

3. **Witness 3 (3D equilateral midpoint core vs. 4D octahedral core shattering)**: Enumerating $\mathcal{M}_3 = \{(1,1,0), (1,0,1), (0,1,1)\}$ against $\mathcal{M}_4 = \{(1,1,0,0), (1,0,1,0), (1,0,0,1), (0,1,1,0), (0,1,0,1), (0,0,1,1)\}$ separates their counts and inner products explicitly:

   $$
   \lvert\mathcal{M}_3\rvert = \mathbf{3},\quad \lvert\mathcal{M}_4\rvert = \mathbf{6} \neq 4,\quad \operatorname{dot}_4\bigl((1,1,0,0),(0,0,1,1)\bigr) = \mathbf{0} \neq \mathbf{1} = \operatorname{dot}_4\bigl((1,1,0,0),(1,0,1,0)\bigr);
   $$

4. **Witness 4 ($L = 3$ active primes among `[2, 3, 5, 7, 11, 13]`)**: Three-level unreduced mediant splitting on the 2D quadrant arc yields $9$ coprime vertices $\{(1,0),(3,1),(2,1),(3,2),(1,1),(2,3),(1,2),(1,3),(0,1)\}$ with norms $\{1, 2, 5, 10, 13\}$, giving $\mathcal{P}_3^{(2\mathrm{D})} = \{2, 5, 13\}$ (missing **`3, 7, 11`**); three-level splitting on the 3D octant yields $45$ primitive vertices with norms $\{1, 2, 5, 6, 10, 13, 14, 18, 21, 22\}$, giving **$\mathcal{P}_3^{(3\mathrm{D})} = \{2, 3, 5, 7, 11, 13\}$** (`6 / 6` complete);

5. **Witness 5 (Hurwitz quaternion associativity vs. octonion associator leakage)**: On quaternion units, $i j = k \neq -k = j i$ while $(i j) k = k \cdot k = \mathbf{-1}$ equals $i (j k) = i \cdot i = \mathbf{-1}$; on Cayley–Dickson octonion pairs $(a,b)(c,d) = (ac - \overline{d}b,\, da + b\overline{c})$ with $o_1 = (i, 0),\, o_2 = (j, 0),\, o_4 = (0, 1)$, direct multiplication yields:

   $$
   (o_1 o_2) o_4 = (k, 0)(0, 1) = \mathbf{+(0, k)} \;\neq\; \mathbf{-(0, k)} = (i, 0)(0, j) = o_1 (o_2 o_4), \qquad [o_1, o_2, o_4] = \mathbf{2(0, k)} \neq (0, 0).
   $$

| Cross-Dimensional Finite Witness | $d = 2$ or $d = 4 / 7$ Contrast Output | $d = 3$ (`Klein64`) Exact Output | Uniqueness Verdict |
| :--- | :---: | :---: | :--- |
| **1. Curl filter $\{d \le 8 : \binom{d}{2}=d\}$** | $d=2 \mapsto 1\neq 2$; $d=4 \mapsto 6\neq 4$ | $d = 3 \mapsto \mathbf{3 = 3}$ | Singleton **$\{3\}$** |
| **2. Zero-leakage $\{d \le 8 : 2^{3d-3}=2^{2d}\}$** | $d=2:(8,16)$; $d=4:(512,256)$; $d=7:(262144,16384)$ | $d = 3 : \mathbf{(64, 64)}$ | Singleton **$\{3\}$** |
| **3. Midpoint core count & dot spectrum** | $\lvert\mathcal{M}_4\rvert = \mathbf{6 \neq 4}$, dots $\{0, 1\}$ | $\lvert\mathcal{M}_3\rvert = \mathbf{3}$, dots $\{1\}$ | $d=4$ octahedron shatters |
| **4. $L=3$ active primes (`[2..13]`)** | $\mathcal{P}_3^{(2\mathrm{D})} = \{2, 5, 13\}$ (misses `3,7,11`) | **$\mathcal{P}_3^{(3\mathrm{D})} = \{2, 3, 5, 7, 11, 13\}$** | $d=3$ zero blind holes |
| **5. Hurwitz basis associativity check** | Octonions $(o_1 o_2)o_4 = +(0,k) \neq -(0,k) = o_1(o_2 o_4)$ | Quaternions $ij = -ji = k$, **$(ij)k = -1 = i(jk)$** | $d=7$ associator leaks |
:::

::: {.remark #rem-ch32-why-three-dimensions-epistemic-boundary title="Historical Lineage of Spatial Three-Dimensionality and Four-Tier Epistemic Boundary (Literature / OPEN)"}
Every mathematical derivation and physical synthesis in this section is partitioned across four strict epistemic tiers:

1. **Tier 1 — Blue zero-axiom and green general Lean 4 kernel anchors (`8` blue `LEAN ✓ · Axiom-free` $+$ `12` green `LEAN ✓`)**: At the commit resolved by this edition's lockfile, the $8$ declarations in [@thm-ch32-dim3-klein64-omega-axiom-free-anchors] satisfy `declarations[<gid>].axioms = []`, certifying orthogonal half-step triad excess $\frac{1}{4}$, the `Jet2` waist jet and cubic nilpotency $\eta^3 \equiv 0$, Hurwitz twelve-core norm $4$, norm-$5$ prime rotors, TT graviton polarizations $(0, 2, 5)$ in $D = 3, 4, 5$, simplicial coboundary nilpotency $d_2 \circ d_1 \equiv 0$, and post-halting `Fractran` stability; the $12$ general frozen declarations in [@thm-ch32-dim3-klein64-hopf-gram-primes-anchors] (bounded by `{propext, Classical.choice, Quot.sound}`) certify three-anchor Gram positivity, two-axis finite rotation words, unit-quaternion ternary isomorphism and heap invariance, Grand Unification uniqueness of $D = 4$, the Hopf ray kernel, double-cover sheet lifting, pinching Pythagoras, the free commutative monoid on primes, integer dyadic quarter-depth, division-free Cayley antipodal closure, and universal single-chart decoder discontinuity;

2. **Tier 2 — Classical history of spatial dimensionality and pure-mathematics literature (`Literature`, not formalized beyond the declarations above)**: Dynamical arguments singling out $d = 3$ via inverse-square flux, stable Newtonian/Bohr central-force orbits, and tail-free Huygens wave propagation originate with I. Kant (*Gedanken von der wahren Schätzung der lebendigen Kräfte* §§9–11, 1747) and P. Ehrenfest (*Proc. Amsterdam Acad.* **20**, 200–209, 1917; *Ann. Phys.* **366**, 440–446, 1920); the $\{1, 2, 4, 8\}$ normed division-algebra theorem is due to A. Hurwitz (*Nachr. Ges. Wiss. Göttingen*, 309–316, 1898; associative case by F. G. Frobenius, 1878); the two-square modulo-$4$ prime obstruction and three-square modulo-$8$ theorem stem from P. de Fermat (1640), L. Euler (1749/1754), and A.-M. Legendre (*Essai sur la théorie des nombres*, 1797/1798); the $S^3 \to S^2$ linking invariant and ambient unlinking of disjoint $1$-circles in $\mathbb{R}^d$ ($d \ge 4$) follow H. Hopf (*Math. Ann.* **104**, 637–665, 1931) and H. Seifert & W. Threlfall (*Lehrbuch der Topologie*, Teubner, 1934); and 3D `Chair44` homochiral locking versus symmetric lock-marked 4D hyperchair coarse-graining failure follows I. Tsiokos (*arXiv:2609.19214v1*, 2026), F. Flicker (*arXiv:2609.23783*, 2026), C. Goodman-Strauss (*arXiv:2609.24779*, 2026), and D. Kamenetsky (*arXiv:2610.00916*, 2026);

3. **Tier 3 — Exact finite integer and algebraic audits (`manual derivation` / `NUM`)**: The quadratic lock $\binom{d}{2} = d$, the exponential lock $2^{3d-3} = 2^{2d}$, the antipodal orthogonality and $S_4 \to D_4$ triangulation symmetry breaking of the octahedral core $\Delta(4, 2)$, and all five cross-dimensional finite witnesses in [@ex-ch32-why-three-dimensions-finite-audit] follow by exact integer and rational arithmetic;

4. **Tier 4 — Unified spatial model and three unclosed open frontiers (`MODEL` / `OPEN`)**: The six-criterion `Klein64` spatial uniqueness sieve ([@def-ch32-klein64-three-dimensional-uniqueness-sieve]), advancing the explanation of $d = 3$ from Ehrenfest's a posteriori orbital stability to a priori zero-leakage arithmetic–topological self-closure, belongs to **`MODEL`**, while deriving continuum $3+1$D nonlinear Einstein dynamics and matter couplings from the discrete `Klein64` grid ([@prob-ch34-gravity-dynamics-and-coupling]), deriving three-generation fermion masses and continuous Standard Model couplings without free parameters ([@prob-ch34-sm-generations-and-couplings]), and closing AF-GUT renormalization-group thresholds and proton-stability bounds ([@prob-ch39-af-gut-threshold-and-proton-stability]) remain strictly red **`OPEN`**.
:::

This section has now locked the macroscopic spatial dimension of closed `Klein64` space uniquely at $d = 3$. Once physical space is fixed at $d = 3$, however, a hidden algebraic coincidence from two-dimensional complex intuition immediately demands resolution: along the planar positive diagonal ray $x_1 = x_2 = x > 0$, the unit-circle equation $x_1^2 + x_2^2 = 1 \iff 2x^2 = 1$ conflates spatial dimension $d = 2$ with quadratic norm degree $p = 2$. What happens inside $d = 3$ along the positive diagonal ray $x_1 = x_2 = x_3 = x > 0$ when that planar coincidence splits into the **quadratic metric skeleton $3x^2 = 1$** versus the **cubic ternary volume law $3x^3 = 1$**—and how do positive rational three-cubes heal the global mod-$8$ obstruction $N \equiv 7 \pmod 8$ beyond $L_{\max} = 3$, while $\mathbb{Q}[x]/(3x^3 - 1)$ and the circulant cubic determinant $N_3$ generate scalar confinement and a sign-free ambient Hessian null cone?

$$
\begin{aligned}
\text{§32.9 (closed }\mathrm{Klein64}\text{ spatial lock)}\quad &\binom{d}{2} = d \;\land\; 2^{3d-3} = 2^{2d} \;\Longleftrightarrow\; d = \mathbf{3}\;\;(\mathbf{64 \equiv 64},\; \mathcal{P}_3 = \{2,3,5,7,11,13\}), \\
\text{§32.10 (3D quadratic–cubic split)}\quad &2x^2 = 1\;(d = p = 2) \;\xrightarrow{d = 3,\, x_i = x > 0}\; 3x^2 = 1\;(p = 2) \;\oplus\; 3x^3 = 1\;(p = 3).
\end{aligned}
$$

Carrying this uniquely locked, zero-leakage three-dimensional Klein prototile forward, we enter the closing section of Chapter 32: **[§32.10 From 2x² = 1 to 3x² = 1 and 3x³ = 1: Splitting the Dimension–Degree Degeneracy, Rational Three-Cube Prime Completion, ℚ[x]/(3x³ − 1) Quark Confinement, and Sign-Free Emergent Lorentzian Cones](ch32-s10-cubic-ternary-norm-3x3-confinement-and-lorentz-cone.md#sec-ch32-cubic-ternary-norm-3x3-confinement-and-lorentz-cone)**!

::: {.viz src="klein64-why-three-dimensions-sieve-sandbox" height="620"}
Complete laboratory (`OMEGA//DIM3-SIEVE`): across candidate dimensions $d \in \{1, 2, 3, 4, 7\}$, the three-column dark laboratory runs five progressive dimension-sieve cards (`codimensional-bivector-field-closure`, `midpoint-simplex-vs-d4-octahedron-shattering`, `klein64-operator-geometry-zero-leakage`, `fermat-prime-blind-holes-vs-six-primes`, `hopf-link-and-associator-master-sieve`); the dual-lens toggle switches in place between `Math sieve: counts, Gram determinants and Lean (LEAN ✓ / NUM)` and `Physical reading: curl fields, coherence and topological locks (MODEL)`; cyan renders in-space axes, the `56` off-diagonal cells, and the six gap-free primes `{2, 3, 5, 7, 11, 13}`, magenta renders overflowing rotation planes, `d = 2` empty slots, `d = 4` ghost cells, and two-square blind holes `{3, 7, 11}`, violet renders rotation axes, duals, corner simplices, and the `8` diagonal cells, amber is reserved for the active dimension, active preset, and `#stageHandle`, and red is confined to the three `OPEN` boundaries in `#basis` and `#drawerEvidence` ([@prob-ch34-gravity-dynamics-and-coupling], [@prob-ch34-sm-generations-and-couplings], [@prob-ch39-af-gut-threshold-and-proton-stability]).
:::
