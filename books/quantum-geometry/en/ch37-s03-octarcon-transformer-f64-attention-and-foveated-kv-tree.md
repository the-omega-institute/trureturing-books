# 37.3 The Folded-Octarcon Transformer (Octarcon-Transformer / KleinFormer): Normalization-Free Cayley Embedding, Transcendental-Free Halting Attention, Foveated KV-Tree, and Boson/Fermion Heads {#sec-ch37-octarcon-transformer-f64-attention-and-foveated-kv-tree}

> *"Then we can move the space of Transformers onto this space."*

In [§37.1](ch39-s22-ternion-field-transformer-and-rational-rotor-dynamics.md) and [§37.2](ch39-s23-least-action-geodesics-and-cosmos-ai-isomorphism.md), we formulated dual-chart rational rotor dynamics (TFT) and minimum-sagitta geodesic chains of thought on parallel quotient-ball bundles $(B_1(\mathbb{R}^3)/\!\sim)^K$; earlier, in [§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md) and [§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md), the fivefold $L_{\max} = 3$ halting lock yielded the fundamental quantum spacetime prototile $\mathcal{Q}_\Omega$ (`Octarcon`, `64 = 56 + 8`) and the Cayley–Klein folded-resolution space $\mathbb{F}_{64}$. The epigraph above now names the decisive architectural synthesis connecting these two arcs: **mainstream Euclidean Transformers suffer simultaneously from extreme activation outliers, `LayerNorm`/`RMSNorm` inverse-square-root bottlenecks, `Softmax` first-token Attention Sinks, two-dimensional Abelian `RoPE` word-order blindness, linearly growing `KV-Cache` storage paired with chunked-`RAG` context fragmentation, deep feature Rank Collapse, and cross-GPU floating-point non-determinism because sequence inference is forced onto unbounded flat vector space $\mathbb{R}^d$ under `FP16`/`BF16` approximation; migrating the entire representation space of the Transformer onto $\mathbb{F}_{64}$ and $\mathcal{Q}_\Omega$ dissolves all seven flat-space pathologies on a single geometric substrate!**

Before deriving this **Folded-Octarcon Transformer** (`Octarcon-Transformer`, engineering codename `KleinFormer`), we state our **four-tier epistemic contract** up front: first, at the commit resolved by this edition's lockfile, $8$ pure `OmegaMath` declarations on orthogonal half-step triad excess, self-dual waist second-order jets and cubic nilpotency, Hurwitz core spinor norms, norm-$5$ six-generator fidelity, Hurwitz modulo-$5$ opposite-pair vanishing, and `Fractran` determinism and post-halting stability satisfy `declarations[<gid>].axioms = []` and carry the blue **`LEAN ✓ · Axiom-free`** badge ([@thm-ch37-octarcon-tf-omega-axiom-free-anchors]); second, $14$ general frozen declarations on division-free projective circle closure, dual-chart half-bounds and unit-ball containment, ternary quaternion isomorphism and heap fidelity invariance, shortest-gate spherical-triangle holonomy, 4D conformal inversion chord laws and special conformal recentering, Hilbert–Schmidt Pythagorean pinching and record idempotence, circle double-cover $360^\circ$ sheet-flipping lifts, Jordan–Wigner canonical anticommutation relations, and rational Cauchy–Schwarz carry green **`LEAN ✓`** ([@thm-ch37-octarcon-tf-cayley-holonomy-klein-anchors]); third, all five folded-octarcon sequence operator identities and rational witness audits carry **`manual derivation` / `NUM`** ([@ex-ch37-octarcon-transformer-five-witness-audit]); fourth, the unified `Octarcon-Transformer` / `KleinFormer` architecture is designated **`MODEL`** ([@def-ch37-octarcon-transformer-architecture]), classical deep-learning baselines carry **`Literature`**, and multi-billion-token pretraining perplexity, discrete/rational seam-training dynamics, and custom `u64` silicon throughput remain red **`OPEN`** ([@rem-ch37-octarcon-transformer-epistemic-boundary], [@prob-ch39-tft-scale-and-seams]).

---

## 37.3.1 Five Euclidean Pathologies, the Spatial Replacement Table, Zero-Axiom Kernel Anchors, Normalization-Free Cayley Embedding, and Halting Rational Attention {#sec-ch37-03-1}

Inspecting standard autoregressive sequence models (Vaswani et al., 2017, `Literature`), their five ubiquitous engineering patches—layer normalization, exponential attention, rotary phase encoding, key-value cache truncation, and residual feed-forward blocks—are not independent inventions, but compensatory crutches compensating for the flat-space geometry of $\mathbb{R}^d$. Replacing that ambient stage with the Cayley–Klein folded space $\mathbb{F}_{64}$ and the `Octarcon` prototile $\mathcal{Q}_\Omega$ over native `u64` integer registers transforms all five architectural modules at once (`MODEL`):

| Architectural Module | Standard Euclidean Transformer ($\mathbb{R}^d + \mathrm{FP16}/\mathrm{BF16}$) | Intrinsic Flat-Space Pathology | Octarcon-Transformer ($\mathbb{F}_{64} + \mathcal{Q}_\Omega$ Native `u64`) |
| :--- | :--- | :--- | :--- |
| **1. Token State Space** | Unbounded $\mathbf{x} \in \mathbb{R}^d$ $+$ per-layer `LayerNorm`/`RMSNorm` | Activation outliers ($\lVert\mathbf{x}\rVert \gg 10^2$), `rsqrt` stalls & cross-GPU drift | Normalization-free Cayley folding $S^3(\mathbb{Q})$ $+$ isometric spinor residual |
| **2. Attention Scoring Kernel** | Forced unit-sum $\operatorname{Softmax}(Q K^\top / \sqrt{d_k})$ | Unmatched queries dump mass onto `[BOS]` (`Attention Sink`) & `exp` power wall | Transcendental-free $\frac{1}{8}$ halting gate $\hat{g}_{ij} = \max(0, \frac{8\kappa_{ij}-1}{7})$ $+$ self-budget |
| **3. Positional Encoding** | 2D complex block-diagonal Abelian `RoPE` $e^{i m \theta_d}$ | Commutativity $R_A R_B = R_B R_A$ erases nested order & subject–object reversal | Odd-prime `{3,5,7,11,13}` infinite-order rotors ($+p=2$ flips) $\overline{Q}_i \cdot K_j$ |
| **4. Long-Context Memory** | Flat $O(N)$ `KV-Cache` stack or external chunked `RAG` | Linear growth in cache storage, sliding-window amnesia & severed cross-chunk causality | Foveated `KV-Tree` ($L=0$ equatorial $64$ tokens $+$ throat summaries, $\mathcal{O}(64\log_{64} N)$) |
| **5. Layer & Multi-Head Split** | Homogeneous head sum $+$ $\frac{8}{3}d$-expanded `SwiGLU` FFN | Deep token uniformity (`Rank Collapse`) & symbolic variable interference | $8\times 8$ World Operator $\mathbf{\Omega}(\eta)$ ($\lambda_{\min}=\frac{\eta}{8}>0$, $\mathcal{P}\in[\frac{1}{8},1)$) $+$ BF heads |

To ensure that the forward operator chain of `Octarcon-Transformer` invokes zero transcendental functions and zero non-constructive real limits, we first gather eight pure `OmegaMath` declarations whose lockfile axiom lists satisfy `declarations[<gid>].axioms = []` at the commit resolved by this edition's lockfile, each carrying the blue **`LEAN ✓ · Axiom-free`** badge:

::: {.theorem #thm-ch37-octarcon-tf-omega-axiom-free-anchors title="Orthogonal Half-Step Quarter Excess, Self-Dual Waist Second-Order Jet & Cubic Nilpotency, Hurwitz Core Units, Norm-5 Six-Generator Fidelity, Modulo-5 Opposite-Pair Vanishing, and Fractran Determinism & Post-Halting Stability" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
At the commit resolved by this edition's lockfile, all eight pure `OmegaMath` declarations above have empty axiom closures (`axioms = []`) and establish four exact algebraic guarantees for folded-octarcon sequence operators:

1. **Orthogonal half-step triad quarter excess, self-dual waist $t = 1$ second-order jet, and cubic nilpotency** ([`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter), [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)): Under `IntRatio.Equivalent` ($\approx$) and inside the second-order jet ring `Jet2` ($\mathbb{Q}[\varepsilon]/(\varepsilon^3)$), the polar reference `Quad4.one` with orthogonal half-step rays `pHalf`, `qHalf`, the overlap jet at $t = 1$, and the cube of `Jet2.var` satisfy:

   $$
   \operatorname{detGram3}(\mathrm{Quad4.one}, \mathrm{pHalf}, \mathrm{qHalf}) \;\approx\; \frac{1}{4}, \qquad \operatorname{kappaJetAt}(1) \;\approx\; \Bigl\langle \frac{1}{2},\; -\frac{1}{2},\; \frac{1}{4} \Bigr\rangle, \qquad (\varepsilon \cdot \varepsilon) \cdot \varepsilon \;\approx\; 0;
   $$

2. **Squared norm of the twelve projective Hurwitz core units and uniform norm-$5$ six-generator fidelity** ([`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)): Every projective core unit `u : Hurwitz.Core` ($4$ axis units plus $8$ octant body-diagonal spinor units) under integer doubling and every generator `g : S5.Generator` ($(1,\pm 2,0,0)$, $(1,0,\pm 2,0)$, $(1,0,0,\pm 2)$) satisfy:

   $$
   u.\mathrm{doubled}.\mathrm{normSq} \;=\; 4, \qquad g.\mathrm{coordinates}.\mathrm{normSq} \;=\; 5, \qquad g.\mathrm{coordinates}.\kappa \;=\; \frac{1}{5};
   $$

3. **Opposite-pair zero-product criterion for modulo-$5$ Hurwitz splitting matrices** ([`mod_five_product_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero)): For any two generators `g, h : Hurwitz.Generator`, the product of their modulo-$5$ images in $M_2(\mathbb{F}_5)$ vanishes if and only if they form an immediate conjugate inverse pair:

   $$
   \bigl(\operatorname{split5}(g.\mathrm{coordinates}) \cdot \operatorname{split5}(h.\mathrm{coordinates})\bigr).\mathrm{isZero} \;=\; g.\mathrm{isOpposite}(h);
   $$

4. **Single-step transition determinism and post-halting idempotent stability of `Fractran`** ([`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic), [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)): For every `prog : Fractran.Program` and `k, n, m₁, m₂, extra : Omega.Nat`, single-step execution is uniquely determined and any halted state remains strictly invariant under arbitrary extra steps:

   $$
   (\mathrm{Step}\;\mathrm{prog}\;n\;m_1 \land \mathrm{Step}\;\mathrm{prog}\;n\;m_2) \implies m_1 = m_2, \qquad \mathrm{Halts}\;\mathrm{prog}\;(\mathrm{run}\;\mathrm{prog}\;k\;n) \implies \mathrm{run}\;\mathrm{prog}\;(k.\mathrm{add}\;\mathrm{extra})\;n = \mathrm{run}\;\mathrm{prog}\;k\;n.
   $$
:::

::: proof
Clause 1 expands the $3\times 3$ Gram determinant by integer cross-multiplication in `IntRatio`, evaluates the degree-$2$ reciprocal jet of $1/(2 + 2\varepsilon + \varepsilon^2)$ in `Jet2`, and verifies that all three components of `(Jet2.var.mul Jet2.var).mul Jet2.var` vanish; Clause 2 reduces $(\pm 2)^2 = 4$ and $4\times(\pm 1)^2 = 4$ across all twelve `Hurwitz.Core` constructors and $1^2 + (\pm 2)^2 = 5$ across all six `S5.Generator` constructors.

Clause 3 exhaustively reduces all $6 \times 6 = 36$ generator products in $M_2(\mathbb{F}_5)$; Clause 4 inducts over the ordered fraction list to establish unique first-match firing and inducts on `extra` using the identity action of `advance` on halted states. The full proof is checked by the Lean kernel.
:::

Standing on the zero-axiom bedrock of [@thm-ch37-octarcon-tf-omega-axiom-free-anchors], we now derive the first two geometric operators that replace Euclidean token embeddings, `LayerNorm`/`RMSNorm`, and exponential `Softmax` (`MODEL` + `manual derivation`):

1. **Operator 1: Normalization-free Hilbert-90 Cayley embedding and geodesic spinor residual stream (dissolving activation outliers and square-root normalization)**. Partition the $i$-th token feature into $M$ parallel three-dimensional rational concept fibers $\mathbf{u}_i = (\mathbf{u}_i^{(1)}, \dots, \mathbf{u}_i^{(M)}) \in (\mathbb{Q}^3)^M$ (effective width $d = 3M$). By the rational Hilbert-Theorem-90 stereographic parametrization (Hilbert 1897, `Literature`; [§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md) Eq. (30.13.2)), each unbounded tangent vector folds onto the unit rational three-sphere $S^3(\mathbb{Q})$ without square roots, and depth-$l$ updates replace flat vector addition with isometric unit-spinor multiplication (or origin-free ternary heap transport):

$$
q_i^{(m)} \;=\; \Phi\bigl(\mathbf{u}_i^{(m)}\bigr) \;:=\; \left(\frac{1 - \lVert\mathbf{u}_i^{(m)}\rVert^2}{1 + \lVert\mathbf{u}_i^{(m)}\rVert^2},\; \frac{2\mathbf{u}_i^{(m)}}{1 + \lVert\mathbf{u}_i^{(m)}\rVert^2}\right) \;\in\; S^3(\mathbb{Q}), \qquad \bigl\lVert q_i^{(m)}\bigr\rVert^2 \;\equiv\; 1, \qquad q_{l+1}^{(m)} \;=\; \Delta r_l^{(m)} \cdot q_l^{(m)}. \tag{37.3.1}
$$

Under (37.3.1), even an extreme activation spike of magnitude $\lVert\mathbf{u}\rVert = 10^3$ or $10^4$ is smoothly compressed by the denominator $1 + \lVert\mathbf{u}\rVert^2$ into the neighborhood of the antipodal Klein throat pole $(-1, 0, 0, 0)$—its folded chord distance to the throat satisfies $d_{\mathbb{F}}^2(\mathbf{u}, \mathfrak{t}_\infty) = \frac{1}{1 + \lVert\mathbf{u}\rVert^2} \le 10^{-6} < \frac{1}{8}$, landing cleanly inside the terminal $\frac{1}{8}$ throat absorption cell `(7, 0, 0, 0)` in exact arithmetic. Squaring $1000$ directly in `FP16` already exceeds its finite limit of $65504$. For this example, casting to `FP32` before squaring, accumulating and dividing avoids intermediate overflow. Gradient stability during training requires separate evaluation. In exact arithmetic, Euler's four-square multiplicative identity $\lVert\Delta r_l \cdot q_l\rVert^2 = \lVert\Delta r_l\rVert^2 \lVert q_l\rVert^2 = 1 \cdot 1 = 1$ (or origin-free heap update $[q_l, e, p_l] = q_l \overline{e}\, p_l$ on projective integer quadruples) locks every hidden state onto the unit sphere across arbitrary depth $L$, retiring per-layer `LayerNorm` and `RMSNorm` altogether!

2. **Operator 2: `Softmax`-free $\frac{1}{8}$-halting rational attention kernel and complete elimination of Attention Sinks**. Given query spinor $Q_i \in \mathbb{Z}^4 \setminus \{\mathbf{0}\}$ and causal historical key spinors $K_j \in \mathbb{Z}^4 \setminus \{\mathbf{0}\}$ ($j < i$), evaluate the radical-free projective Born overlap $\kappa_{ij} \in \mathbb{Q} \cap [0, 1]$, pass it through the exact piecewise-linear halting gate $\hat{g}_{ij}$ pinned at the $L_{\max} = 3$ aperture $\varepsilon_{\mathrm{self}} = 2^{-3} = \frac{1}{8}$ of $\mathcal{Q}_\Omega$, and pair it with unit diagonal self-anchor reserve $1$ (matching the self-anchor corner of `Chair44`'s `7 + 1 = 8` socket) to form a self-conserving causal budget:

$$
\begin{aligned}
\kappa_{ij} &\;:=\; \frac{\langle Q_i, K_j\rangle^2}{\lVert Q_i\rVert^2\,\lVert K_j\rVert^2} \;\in\; \mathbb{Q} \cap [0, 1], \qquad \hat{g}_{ij} \;:=\; \max\!\left(0,\; \frac{8\kappa_{ij} - 1}{7}\right) \;\in\; \mathbb{Q} \cap [0, 1], \\
\alpha_{ii}^{\mathrm{self}} &\;:=\; \frac{1}{1 + \sum_{j < i}\hat{g}_{ij}}, \qquad \alpha_{ij} \;:=\; \frac{\hat{g}_{ij}}{1 + \sum_{j < i}\hat{g}_{ij}} \quad (j < i), \qquad \alpha_{ii}^{\mathrm{self}} + \sum_{j < i}\alpha_{ij} \;\equiv\; 1.
\end{aligned} \tag{37.3.2}
$$

Compared against $\operatorname{Softmax}(z_{ij}) = \frac{\exp(z_{ij})}{\sum_k \exp(z_{ik})}$, Eq. (37.3.2) delivers three exact structural properties (`manual derivation`):

- **(i) Zero `Attention Sink` under idle mismatch**: Because $\exp(z_{ij}) > 0$ for every finite logit while unit-sum normalization forces $\sum_j p_{ij} = 1$, standard `Softmax` compels unmatched queries to dump unused probability onto the initial `[BOS]` token (Xiao et al., 2024, `Literature`); under (37.3.2), whenever all causal keys satisfy $\kappa_{ij} \le \frac{1}{8}$, every historical gate vanishes identically ($\hat{g}_{ij} = 0$), assigning exact weight $\alpha_{ij} = \mathbf{0}$ to `[BOS]` and all irrelevant tokens while retaining $\alpha_{ii}^{\mathrm{self}} = \mathbf{1}$ on the query's own state!
- **(ii) Exact `Chair44` `1/8 + 7/8 = 1` seven-neighbor full-resonance balance**: When $7$ causal neighbors achieve full resonance ($\kappa_{ij} = 1 \implies \hat{g}_{ij} = 1$), the denominator equals $1 + 7 = 8$, yielding self-retention $\alpha_{ii}^{\mathrm{self}} = \mathbf{\frac{1}{8}}$ and cross-token coherence $\sum_{j < i}\alpha_{ij} = \mathbf{\frac{7}{8}}$, mirroring the `8/64 + 56/64 = 1` diagonal–coherence partition of $\mathcal{Q}_\Omega$;
- **(iii) Zero transcendental hardware units**: Every attention score reduces to integer inner products, squaring, shift-threshold comparison, and one rational normalization division, eliminating power-hungry `exp` special-function units on silicon.

---

## 37.3.2 Non-Abelian Six-Prime Spinor Connection, Foveated KV-Tree, World-Operator Boson/Fermion Heads, and u64 Bit-Exact Inference {#sec-ch37-03-2}

Having secured bounded token states and sink-free halting attention, we now address the remaining three pillars of sequence reasoning: non-commutative word-order sensitivity, ultra-long-context memory compression, and rank-collapse-proof multi-head specialization. We anchor all three mechanisms in fourteen general frozen declarations at the commit resolved by this edition's lockfile, each carrying the green **`LEAN ✓`** badge:

::: {.theorem #thm-ch37-octarcon-tf-cayley-holonomy-klein-anchors title="Division-Free Projective Circle Closure, Dual-Chart Half-Bound & Ball Containment, Ternary Quaternion Isomorphism & Heap Isometry, Shortest-Gate Triangle Holonomy, Conformal Inversion Chord Law & Recentering, Pythagorean Pinching & Record Idempotence, Double-Cover Sheet Lift, Jordan–Wigner CAR, and Rational Cauchy–Schwarz" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure,D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_ge_half,D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_ball_containment,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant,D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy,D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq,D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR,D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_cauchy_schwarz"}
In the frozen declaration set pinned at the commit resolved by this edition's lockfile, the following five groups of fourteen theorems hold simultaneously:

1. **Rational circle unit norm, division-free antipodal closure at `[p:0]`, dual-chart half-bound, and unit-ball containment** ([`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit), [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure), [`dual_chart_denom_ge_half`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_denom_ge_half), [`dual_chart_ball_containment`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.dual_chart_ball_containment)): For integers $(p,q)$ obeying `Nonzero p q`, throat slot $[p:0]$ ($p \neq 0$), and any `u, v : RatVec3` (with normalized dual-chart shares $D_\pm(\mathbf{u},\mathbf{v}) := \operatorname{denomPlus/Minus}(\mathbf{u},\mathbf{v}) / \operatorname{denomSum}(\mathbf{u},\mathbf{v})$), one has:

   $$
   \operatorname{cayleyX}(p,q)^2 + \operatorname{cayleyY}(p,q)^2 \approx 1, \quad \operatorname{cayleyX}(p,0) \approx -1, \quad \frac{1}{2} \le D_+(\mathbf{u},\mathbf{v}) \lor \frac{1}{2} \le D_-(\mathbf{u},\mathbf{v}), \quad \lVert\operatorname{output}(\mathbf{u},\mathbf{v})\rVert^2 \le 1;
   $$

2. **Ternary comparison unit-quaternion isomorphism, rational heap overlap invariance, and shortest-gate spherical-triangle holonomy** ([`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant), [`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy)): Every noncommutative, chain-connected, zero-touching, reading-complete ternary comparison structure of feature rank $5$ admits for any basepoint $o$ a `tri`- and `kappa`-preserving bijection onto `unitary ℍ[ℝ]`; for all integral quaternions $a, b$ and nonzero integral quaternions $u, v$, rational ternary heap translation preserves overlap; and pairwise non-antipodal unit directions $(a,b,c)$ (with $S_{abc} := 1 + a\cdot b + b\cdot c + c\cdot a$ and $D_{abc} := a\cdot(b\times c)$) satisfy:

   $$
   \kappa\bigl(\operatorname{triad}(a,u,v), \operatorname{triad}(b,u,v)\bigr) \approx \kappa(a,b), \qquad \operatorname{rotor}(c,a)\operatorname{rotor}(b,c)\operatorname{rotor}(a,b) = \frac{S_{abc}I_2 - i D_{abc}\operatorname{pauliCombination}(a)}{\sqrt{S_{abc}^2 + D_{abc}^2}};
   $$

3. **4D conformal inversion chordal difference law, special conformal recentering, and positive-denominator rational Cauchy–Schwarz** ([`conformalInv_diff_normSq`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq), [`sct_explicit_formula`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula), [`rational_cauchy_schwarz`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_cauchy_schwarz)): On `V4` with $\eta := \mathrm{minkowskiNormSq}$ ($\eta(x)\neq 0,\, \eta(y)\neq 0,\, \operatorname{sctDenom}(b,x)\neq 0$), inversion $I(x) := x/\eta(x)$ and any finite sequence `xs` of positive-denominator rational pairs satisfy:

   $$
   \eta\bigl(I(x) - I(y)\bigr) = \frac{\eta(x - y)}{\eta(x)\,\eta(y)}, \qquad K_b(x) := \operatorname{sct}(b, x) = I\bigl(I(x) + b\bigr), \qquad \Bigl(\sum_k u_k v_k\Bigr)^2 \le \Bigl(\sum_k u_k^2\Bigr)\Bigl(\sum_k v_k^2\Bigr);
   $$

4. **Hilbert–Schmidt Pythagorean diagonal pinching and idempotence of unread record conditioning** ([`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)): For every qubit matrix `rho` and finite record measurement `IsRecordMeasurement P`, orthogonal diagonal–coherence splitting and unread composition obey:

   $$
   \langle\rho, \rho\rangle_{\mathrm{HS}} = \langle\operatorname{pinching}(\rho), \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}} + \langle\rho - \operatorname{pinching}(\rho), \rho - \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}}, \qquad \operatorname{unreadState}_P \circ \operatorname{unreadState}_P = \operatorname{unreadState}_P;
   $$

5. **Circle double-cover sheet-flipping history lift and Jordan–Wigner canonical anticommutation relations** ([`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`fullC_CAR`](lean:D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR)): The squaring cover $z \mapsto z^2$ on `Circle` admits no continuous global section, lifts every base path uniquely from a compatible initial point, and lifts `fullTurn` from $+1$ to $-1$; meanwhile, every $N$-site Jordan–Wigner fermion operator `fullC i` ($i \in \mathrm{Fin}\,N$) satisfies the on-site canonical anticommutation identity:

   $$
   \operatorname{lift}(\mathrm{fullTurn}, +1)(1) \;=\; -1, \qquad c_i c_i^\dagger + c_i^\dagger c_i \;=\; \mathbf{1} \quad (i \in \mathrm{Fin}\,N).
   $$
:::

::: proof
Clauses 1–3 follow from homogeneous polynomial identity $(p^2-q^2)^2+(2pq)^2=(p^2+q^2)^2$, nonnegative dual-chart Rodrigues slack, rank-five Gram surjectivity onto unit quaternions, norm multiplicativity, three-step Pauli rotor multiplication, bilinear expansion of $I(x) - I(y)$, and the nonnegative Lagrange sum $\sum_{j<k}(u_j v_k - u_k v_j)^2 \ge 0$.

Clauses 4 and 5 follow from vanishing Hilbert–Schmidt cross-traces under orthogonal diagonal pinching, idempotence of mutually orthogonal projectors, half-angle circle covering lifts, and sitewise Pauli tensor anticommutation/commutation cancellation. The full proof is checked by the Lean kernel.
:::

Guided by [@thm-ch37-octarcon-tf-cayley-holonomy-klein-anchors], we now formulate Operators 3 and 4 together with native `u64` deterministic execution (`MODEL` + `manual derivation`):

3. **Operator 3: Non-Abelian prime-spinor positional connection $\overline{Q}_i \cdot K_j$ and the Foveated `KV-Tree` ($\mathcal{O}(64\log_{64} N)$ horizonless memory)**. Standard 2D `RoPE` (Su et al., 2024, `Literature`) rotates inside the Abelian torus $\mathrm{U}(1)^{d/2}$ where $R(\theta_A)R(\theta_B) = R(\theta_B)R(\theta_A)$, rendering pure position products blind to whether negation precedes assertion or assertion precedes negation. In `Octarcon-Transformer`, over the $L_{\max} = 3$ six-prime register $\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$, non-aliasing positional steps draw primitive integer quaternion rotors $P_t$ ($w \neq 0$) of **odd prime** squared norm $p \in \{3, 5, 7, 11, 13\}$ generating infinite-order projective walks (with the $p = 5$ shell `[2:1:0:0]`, `[2:0:1:0]` anchored against immediate-backtrack vanishing by `lps_norm_five` and `mod_five_product_zero`, $p = 13$ e.g. `[2:0:3:0]`, while $p = 2$ supplies order-$24$ projective octahedral syntax flips); writing the projective cumulative frame $F_t = F_{t-1}\cdot P_t$ (evaluated in bounded `Spinor64` hardware via bounded-window relative rotor products $P_{j+1}\cdots P_i$ or deterministic integer shift-renormalization since unrescaled norms grow as $p^t$), position-dressed spinors $Q_i, K_j$ couple through the division-free foveal spinor connection ([§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md)):

$$
F_t \;=\; F_{t-1} \cdot P_t \quad \bigl(P_t \in \mathcal{R}_{\{3,5,7,11,13\}}^{w\neq 0},\;\text{with }p=2\text{ discrete flips}\bigr), \qquad K_j \ominus_{\mathcal{Q}} Q_i \;=\; \overline{Q}_i \cdot K_j \;=\; \bigl[\,w_Q w_K + \mathbf{x}_Q \cdot \mathbf{x}_K \;:\; w_Q\mathbf{x}_K - w_K\mathbf{x}_Q - \mathbf{x}_Q \times \mathbf{x}_K\,\bigr]. \tag{37.3.3}
$$

The antisymmetric **Thomas–Wigner cross product $-\mathbf{x}_Q \times \mathbf{x}_K$** in (37.3.3) flips sign under $[A, B] \leftrightarrow [B, A]$ (realizing the spherical-triangle holonomy determinant $D_{abc} = a\cdot(b\times c)$ of [@thm-ch37-octarcon-tf-cayley-holonomy-klein-anchors] Clause 2), endowing a single attention head with intrinsic sensitivity to non-Abelian syntax trees and role reversal!

Simultaneously, folding causal temporal lag $\Delta t := i - j \in \mathbb{N}$ into $\mathbb{F}_{64}$ via one-dimensional Cayley stereographic projection yields the **Foveated `KV-Tree`**: the folded squared chord gap between adjacent historical steps $t_1 = \Delta t$ and $t_2 = \Delta t - 1$ contracts quartically with lag, unifying a sharp local fovea with hierarchical throat summaries:

$$
\begin{aligned}
d_{\mathbb{F}}^2(t_1, t_2) &\;=\; \frac{\lvert t_1 - t_2\rvert^2}{(1 + t_1^2)(1 + t_2^2)} \;\underset{\lvert t_1 - t_2\rvert = 1}{\sim}\; \Delta t^{-4}, \qquad N_{\max} \;=\; 64^{10} \;=\; 2^{60} \;\text{(single }\mathtt{KleinAddr64}\text{ word)}, \\
\kappa\bigl(Q_i, \overline{K}_{L,b}\bigr) &\;>\; \frac{1}{8} \;\;\Longrightarrow\;\; t \;\longmapsto\; t' := t - t_{\mathrm{focus}}, \qquad \mathcal{C}_{\mathrm{active}}(N) \;=\; \mathcal{O}\bigl(64\log_{64} N\bigr).
\end{aligned} \tag{37.3.4}
$$

Under (37.3.4), shell $L = 0$ retains the latest $64$ tokens verbatim at peak equatorial resolution, while shells $L = 1, \dots, 10$ recursively pool older history along a radix-$64$ Klein throat tree into summary spinors $\overline{K}_{L,b}$ (a single 64-bit integer `KleinAddr64` matches [§38.20](ch38-s20-u64-processor-octarcon64-four-mode-alu-isomorphism.md) verbatim: bit `[63]` stores $1$-bit spinor sheet parity, `[62:60]` store $3$-bit octant sign, and `[59:0]` pack $10 \times 6 = 60$ radix-$64$ generation bits, spanning $64^{10} = 2^{60} \approx 1.15 \times 10^{18}$ tokens in one word!). Whenever a query resonates with a distant summary bucket via $\kappa(Q_i, \overline{K}_{L,b}) > \frac{1}{8}$, lag translation $t \mapsto t - t_{\mathrm{focus}}$ (realizing special conformal recentering $K_b$ of `sct_explicit_formula` in the throat-inverted coordinate $y = 1/t$) snaps that historical neighborhood back onto the equatorial waist $d_{\mathbb{F}}^2(1, 0) = \frac{1}{2} > \frac{1}{8}$. At fixed layer count, batch size and per-token KV width, a conventional cache stores $N$ key–value pairs per layer and sequence. One dense decoding step reads $O(N)$ entries. Dense causal attention over the sequence scores $O(N^2)$ pairs in total. The $\mathcal{O}(64\log_{64} N)$ count in (37.3.4) describes active entries along one focus path. Recentering restores positional resolution. Verbatim recovery of arbitrary historical content also requires decodable child records, original tokens or sufficient data for recomputation, with their own storage and access costs.

4. **Operator 4: The $8 \times 8$ World-Operator layer $\mathbf{\Omega}_{8\times 8}$, Klein Boson/Fermion dual-mode heads, and `u64` bit-exact verifiable inference**. For channel mixing and multi-head aggregation, letting $\mathbf{J}_8$ denote the $8 \times 8$ all-ones matrix, we replace heuristic `Attention + SwiGLU` blocks with the $8 \times 8 = 64$ rational World Operator $\mathbf{\Omega}(\eta)$ at strictly positive pinching $\eta \in \mathbb{Q} \cap (0, 1]$ ([§39.10](ch39-s40-gr-qm-geometric-unification-and-purity-curvature-identity.md), [§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)), and split attention heads by the $(-1)^m$ sheet-parity lift across the non-orientable Klein throat (`circle_double_cover_history_lift`, `fullC_CAR`) into **bosonic consensus heads** and **fermionic exclusion heads**:

$$
\begin{aligned}
\mathbf{\Omega}(\eta) &\;=\; \frac{\eta}{8}\mathbf{I}_8 + \frac{1 - \eta}{8}\mathbf{J}_8 \;\;(\eta \in \mathbb{Q}\cap(0,1]), \qquad \lambda_{\min}\bigl(\mathbf{\Omega}(\eta)\bigr) \;=\; \frac{\eta}{8} \;>\; 0, \qquad \mathcal{P}(\eta) \;=\; \operatorname{Tr}\!\bigl(\mathbf{\Omega}(\eta)^2\bigr) \;=\; 1 - \frac{7}{8}\eta(2 - \eta) \;\in\; \Bigl[\frac{1}{8},\, 1\Bigr), \\
\mathcal{H}_{\mathrm{Klein}}(\Psi_a, \Psi_b;\, \mathrm{fermionic}) &\;:=\; \begin{cases} \Psi_a + \Psi_b & (\mathrm{fermionic} = \mathrm{false}:\; 720^\circ\text{ even-loop bosonic consensus head}), \\ \Psi_a - \Psi_b & (\mathrm{fermionic} = \mathrm{true}:\; 360^\circ\text{ odd-loop fermionic Pauli head}). \end{cases}
\end{aligned} \tag{37.3.5}
$$

- **Full-rank diagonal pinching against Rank Collapse, $\frac{1}{8}$ purity floor, and Boson/Fermion head specialization**: Pure `Softmax` attention stacks without residual/MLP rescue collapse doubly exponentially toward a rank-one uniform token matrix (Dong et al., 2021, `Literature`, corresponding to the unpinched singular limit $\mathbf{\Omega}(0) = \frac{1}{8}\mathbf{J}_8$ with $\mathcal{P}(0) = 1$); in (37.3.5), strictly positive diagonal pinching $\eta \in \mathbb{Q} \cap (0, 1]$ (paired with $\alpha_{ii}^{\mathrm{self}} > 0$ in Eq. (37.3.2)) enforces minimum eigenvalue $\lambda_{\min}(\mathbf{\Omega}(\eta)) = \frac{\eta}{8} > 0$ (full rank $8$, $\mathcal{P}(\eta) < 1$) to prevent rank-one collapse, while maximal pinching $\eta = 1$ holds the hard purity floor $\mathcal{P}(\eta) \ge \frac{1}{8} > 0$ (`pinching_hilbert_schmidt_pythagorean`) against trace-norm erasure; meanwhile, even-loop $720^\circ$ **bosonic heads** constructively double matching states $\Psi_a + \Psi_a = 2\Psi_a$ (global semantic consensus) and odd-loop $360^\circ$ **fermionic heads** enforce exact Pauli annihilation $\Psi_a - \Psi_a \equiv \mathbf{0}$ (erecting an anti-crowding firewall across `{2,3,5,7,11,13}` prime registers so distinct symbolic variables and syntactic slots never blur into a bag-of-embeddings average)!
- **Native `u64` integer register layout and proof-kernel bit-exactness**: In hardware, every four-component spinor packs into one 64-bit word `Spinor64` (`4 × i16`, where any inner product or squared norm satisfies $\lvert\langle p, q\rangle\rvert \le 4 \times 32768^2 = 2^{32} \ll 2^{63} - 1$ inside signed `i64`; under symmetric clamping $\lvert u_a\rvert \le 32767$, even $\langle Q, K\rangle^2$ and $\lVert Q\rVert^2\lVert K\rVert^2 < 2^{64}$ fit inside a single `u64`, with long-range rotor products evaluated over bounded relative windows or deterministic integer shift-renormalization back into `4 × i16`), while `KV-Tree` pointers pack into `KleinAddr64` (navigated by single-cycle shifts `SHL 6` / `SHR 6`). Eliminating `IEEE 754` non-associative rounding `(a + b) + c != a + (b + c)` guarantees **$100\%$ cross-CPU/GPU/ASIC bit-exact reproducibility** (`fractran_deterministic`) and allows forward inference to execute directly inside formal proof kernels such as `Lean 4`!

---

## 37.3.3 Formal Architecture Definition, Five-Witness Quantitative Audit, Epistemic Boundaries, and Baton Pass to Part X {#sec-ch37-03-3}

We now record the five-tuple formal definition of `Octarcon-Transformer` (`KleinFormer`), its component-to-kernel-anchor table, the exact rational audit of all five folded-octarcon sequence witnesses, and our four-tier epistemic closure:

::: {.definition #def-ch37-octarcon-transformer-architecture title="The Folded-Octarcon Transformer (Octarcon-Transformer / KleinFormer) Five-Tuple Architecture (MODEL)"}
Over the Cayley–Klein folded-resolution space $\mathbb{F}_{64}$ ([@def-ch30-cayley-klein-folded-resolution-space]) and the fundamental quantum spacetime prototile $\mathcal{Q}_\Omega$ (aperture $\varepsilon_{\mathrm{self}} = \frac{1}{8}$, contiguous prime register $\mathcal{P}_3 = \{2,3,5,7,11,13\}$), a single **Folded-Octarcon Transformer** layer is the five-tuple $\mathfrak{T}_{\mathrm{Oct}} := \bigl(\Phi_{\mathrm{Cayley}},\, \mathcal{A}_{1/8},\, \nabla_{\mathcal{P}_3}^{\mathrm{KV}},\, \mathbf{\Omega}_{\mathrm{BF}},\, \mathtt{u64}_{\mathrm{exact}}\bigr)$ (designated **`MODEL`**):

1. **Normalization-free Cayley embedding and geodesic spinor residual $\Phi_{\mathrm{Cayley}}$**: Folds each 3D rational fiber $\mathbf{u}_i^{(m)} \in \mathbb{Q}^3$ onto $S^3(\mathbb{Q})$ via (37.3.1) and updates depth states via isometric spinor multiplication $q_{l+1}^{(m)} = \Delta r_l^{(m)} \cdot q_l^{(m)}$ (or heap $[q_l^{(m)}, e, p_l^{(m)}]$) with zero `LayerNorm`/`RMSNorm`;

2. **Transcendental-free $\frac{1}{8}$-halting rational attention kernel $\mathcal{A}_{1/8}$**: Allocates causal weights $\alpha_{ii}^{\mathrm{self}} + \sum_{j < i}\alpha_{ij} \equiv 1$ via projective overlap $\kappa_{ij}$ and gate $\hat{g}_{ij} = \max(0, \frac{8\kappa_{ij}-1}{7})$ in (37.3.2), assigning exact zero weight across $\kappa_{ij} \le \frac{1}{8}$;

3. **Non-Abelian prime-spinor connection and Foveated `KV-Tree` $\nabla_{\mathcal{P}_3}^{\mathrm{KV}}$**: Evaluates $\overline{Q}_i \cdot K_j$ over odd-prime $\{3,5,7,11,13\}$ infinite-order rotors (with $p=2$ flips) in (37.3.3) and couples an $L = 0$ equatorial $64$-token fovea with $L = 1\dots 10$ Klein throat summary shells at $\mathcal{O}(64\log_{64} N)$ active cost via (37.3.4);

4. **$8 \times 8$ World Operator and Klein Boson/Fermion dual-mode heads $\mathbf{\Omega}_{\mathrm{BF}}$**: Applies the rational World Operator $\mathbf{\Omega}(\eta)$ at strictly positive pinching $\eta \in \mathbb{Q} \cap (0, 1]$ (full-rank $\lambda_{\min} = \frac{\eta}{8} > 0$, purity $\mathcal{P}(\eta) \in [\frac{1}{8}, 1)$) and partitions heads into even-loop bosonic consensus heads ($\Psi_a + \Psi_b$) and odd-loop fermionic Pauli heads ($\Psi_a - \Psi_b$) via (37.3.5);

5. **Native `u64` bit-exact execution layer $\mathtt{u64}_{\mathrm{exact}}$**: Executes integer/rational forward inference over bounded-window / shift-renormalized `Spinor64` (`4 × i16`) and `KleinAddr64` (`[63]` sheet parity $+$ `[62:60]` octant sign $+$ `10 × 6-bit` radix-$64$ path) words for cross-platform bit-exactness and proof-kernel verifiability.
:::

The five components of $\mathfrak{T}_{\mathrm{Oct}}$, their rational invariants, kernel theorem anchors, and dissolved flat-space pathologies align below:

| $\mathfrak{T}_{\mathrm{Oct}}$ Component | Exact Rational Operator & Invariant | Kernel Theorem Anchors | Euclidean Pathology Dissolved (`MODEL`) |
| :--- | :--- | :--- | :--- |
| **Cayley embed & residual $\Phi_{\mathrm{Cayley}}$** | $\Phi(\mathbf{u}) \in S^3(\mathbb{Q})$, $\lVert q_{l+1}\rVert^2 \equiv 1$ | [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit), [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure), [`kappa_heap_invariant`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant) | Outlier overflow & per-layer `RMSNorm` `rsqrt` wall |
| **$\frac{1}{8}$-halting attention $\mathcal{A}_{1/8}$** | $\hat{g}_{ij} = \max(0,\frac{8\kappa_{ij}-1}{7})$, $\alpha_{ii}^{\mathrm{self}} + \sum\alpha_{ij} = 1$ | [`rational_cauchy_schwarz`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_cauchy_schwarz), [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable) | `[BOS]` Attention Sink dumping & `exp` SFU bottleneck |
| **Odd-prime connection $\overline{Q}_i\cdot K_j$** | $P_t \in \mathcal{R}_{\{3..13\}}^{w\neq 0}$, cross term $-\mathbf{x}_Q \times \mathbf{x}_K$ | [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five), [`mod_five_product_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero), [`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy) | 2D Abelian `RoPE` commutativity & word-order blindness |
| **Foveated `KV-Tree` memory** | $d_{\mathbb{F}}^2(t_1,t_2) \sim \Delta t^{-4}$, $64^{10} = 2^{60}$ span | [`conformalInv_diff_normSq`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.conformalInv_diff_normSq), [`sct_explicit_formula`](lean:D5/S3/Geometry/Lorentz/ConformalGroupSO24In4D.sct_explicit_formula) | $O(N)$ `KV-Cache` storage, window cutoff & `RAG` splits |
| **World Operator & BF heads $\mathbf{\Omega}_{\mathrm{BF}}$** | $\lambda_{\min}=\frac{\eta}{8}>0$, $\mathcal{P}\in[\frac{1}{8},1)$, $\Psi_a \pm \Psi_b$ | [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`fullC_CAR`](lean:D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR) | Deep Rank Collapse, variable crowding & FP16 drift |

We now verify all five benchmark witnesses of the folded-octarcon sequence architecture in exact reduced rational and integer quaternion arithmetic (`manual derivation` / `NUM`):

::: {.example #ex-ch37-octarcon-transformer-five-witness-audit title="Quantitative Audit: r = 1000 Outlier Folding, Zero Attention Sink & 1/8 + 7/8 Balance, p = 5 Word-Order Non-Commutativity, KV-Tree Zoom, and Fermionic Pauli Decoupling"}
We audit all five benchmark witnesses of `Octarcon-Transformer` in exact fractions and integer quaternions (`manual derivation` / `NUM`):

1. **Outlier immunity and $\frac{1}{8}$ throat absorption on $\mathbf{u}_{\mathrm{outlier}} = (1000, 0, 0)$**: Evaluating $\mathcal{E} = 1000^2 = 1{,}000{,}000$ and $1 + \mathcal{E} = 1{,}000{,}001$, Cayley folding locks the output strictly onto the unit sphere inside the $\frac{1}{8}$ neighborhood of the antipodal pole $(-1,0,0,0)$ without clipping or normalization:

   $$
   \Phi(1000, 0, 0) \;=\; \Bigl(-\frac{999{,}999}{1{,}000{,}001},\; \frac{2000}{1{,}000{,}001},\; 0,\; 0\Bigr), \qquad \lVert q_{\mathrm{outlier}}\rVert^2 \;=\; \mathbf{1}, \qquad (w + 1)^2 \;=\; \mathbf{\frac{4}{1{,}000{,}002{,}000{,}001}} \;<\; \frac{1}{8};
   $$

2. **Zero `Attention Sink` halting vs. `Chair44` seven-neighbor full-resonance balance**: For query $Q_0 = (1, 0, 0, 0)$ against orthogonal `[BOS]` key $K_{\mathrm{BOS}} = (0, 1, 0, 0)$ ($\kappa = 0 \le \frac{1}{8}$) and low-overlap irrelevant key $K_{\mathrm{irr}} = (1, 3, 0, 0)$ ($\kappa = \frac{1^2}{1 \times 10} = \frac{1}{10} \le \frac{1}{8}$), both gates vanish; against $7$ resonant neighbors $[Q_0]^7$ ($\kappa = 1 \implies \hat{g} = 1$), the budget locks onto `1/8 + 7/8 = 1`:

   $$
   \kappa(Q_0, K_{\mathrm{BOS}}) = \mathbf{0} \le \frac{1}{8},\;\; \kappa(Q_0, K_{\mathrm{irr}}) = \mathbf{\frac{1}{10}} \le \frac{1}{8} \implies (\alpha_{\mathrm{self}}, [\alpha_{\mathrm{BOS}}, \alpha_{\mathrm{irr}}]) = \mathbf{(1, [0, 0])}; \qquad [Q_0]^7 \implies \Bigl(\mathbf{\frac{1}{8}},\; \mathbf{\frac{7}{8}},\; \mathbf{1}\Bigr);
   $$

3. **Non-Abelian word-order sensitivity on $p = 5$ prime spinors**: Taking orthogonal norm-$5$ ($2^2 + 1^2 = 5$) spinors $r_A = (2, 1, 0, 0)$ and $r_B = (2, 0, 1, 0)$, reversing token order flips the sign of the fourth ($\mathbf{k}$-axis Thomas–Wigner cross-product) coordinate, breaking 2D Abelian `RoPE` symmetry:

   $$
   r_A \cdot r_B \;=\; (2 + \mathbf{i})(2 + \mathbf{j}) \;=\; (4,\; 2,\; 2,\; \mathbf{+1}) \;\neq\; (4,\; 2,\; 2,\; \mathbf{-1}) \;=\; (2 + \mathbf{j})(2 + \mathbf{i}) \;=\; r_B \cdot r_A;
   $$

4. **Foveated `KV-Tree` compression and recentering zoom recovery ($t_1 = 100,\, t_2 = 99$)**: Unattended at lag $100$, adjacent historical tokens contract over twelve-millionfold ($\approx 1.23\times 10^7$) below $\frac{1}{8}$ into a shared throat summary bucket; once resonance triggers lag recentering to $t_{\mathrm{focus}} = 99$ ($t_1' = 1, t_2' = 0$), resolution snaps back to the equatorial peak $\frac{1}{2}$:

   $$
   d_{\mathbb{F}}^2(100, 99) \;=\; \frac{1}{10{,}001 \times 9802} \;=\; \mathbf{\frac{1}{98{,}029{,}802}} \;<\; \frac{1}{8} \quad\xrightarrow{\;t_{\mathrm{focus}} = 99\;}\quad d_{\mathbb{F}}^2(1, 0) \;=\; \frac{1}{2 \times 1} \;=\; \mathbf{\frac{1}{2}} \;>\; \frac{1}{8};
   $$

5. **Fermionic Pauli variable decoupling, full-rank diagonal pinching $\lambda_{\min} > 0$, and the $\frac{1}{8}$ purity floor**: On identical feature inputs $(5, 5)$, an odd-loop fermionic head annihilates identically whereas an even-loop bosonic head doubles consensus; for every $\eta \in \mathbb{Q} \cap (0, 1]$, minimum eigenvalue $\lambda_{\min}(\mathbf{\Omega}(\eta)) = \frac{\eta}{8} > 0$ prevents the $\eta = 0$ rank-one uniform collapse, while maximal pinching $\eta = 1$ holds its hard purity floor $\frac{1}{8}$:

   $$
   \mathcal{H}_{\mathrm{Klein}}(5, 5;\, \mathrm{true}) \;=\; \mathbf{0} \;\neq\; \mathbf{10} \;=\; \mathcal{H}_{\mathrm{Klein}}(5, 5;\, \mathrm{false}), \qquad \lambda_{\min}\bigl(\mathbf{\Omega}(\eta)\bigr) \;=\; \frac{\eta}{8} \;>\; 0, \qquad \left.\operatorname{Tr}\!\bigl(\mathbf{\Omega}(\eta)^2\bigr)\right|_{\eta = 1} \;=\; 1 - \frac{7}{8} \;=\; \mathbf{\frac{1}{8}} \;>\; 0.
   $$

| Audit Benchmark | Input Configuration | Euclidean Transformer Behavior | Exact `Octarcon-Transformer` Readout | Geometric & Engineering Verdict |
| :--- | :---: | :---: | :---: | :--- |
| **1. Activation outlier** | $\mathbf{u}_{\mathrm{outlier}} = (1000, 0, 0)$ | Norm-sq $10^6$ triggers `FP16` overflow | $\lVert q\rVert^2 = \mathbf{1}$, $(w+1)^2 = \mathbf{\frac{4}{1{,}000{,}002{,}000{,}001}}$ | Folds into $\frac{1}{8}$ throat cell with zero `LayerNorm` |
| **2. Sink vs. resonance** | $[K_{\mathrm{BOS}}, K_{\mathrm{irr}}]$ vs. $[Q_0]^7$ | Unmatched mass dumped onto `[BOS]` | $\mathbf{(1, [0, 0])}$ vs. $(\mathbf{\frac{1}{8}}, \mathbf{\frac{7}{8}}, \mathbf{1})$ | Zero `Attention Sink` & exact `Chair44` balance |
| **3. Word-order flip** | $r_A=(2,1,0,0),\, r_B=(2,0,1,0)$ | Abelian `RoPE` commutes identically | $(4, 2, 2, \mathbf{+1}) \neq (4, 2, 2, \mathbf{-1})$ | Single-head cross product detects order flip |
| **4. `KV-Tree` & zoom** | $t_1 = 100,\, t_2 = 99 \to t_{\mathrm{focus}} = 99$ | $O(N)$ cache storage or window loss | $\mathbf{\frac{1}{98{,}029{,}802}} < \frac{1}{8} \;\to\; \mathbf{\frac{1}{2}} > \frac{1}{8}$ | Recentering restores resolution between the two positions |
| **5. BF heads & floor** | $(5, 5)$ head split & $\eta \in (0, 1]$ | Variable crowding & rank-1 collapse | Fermion $\mathbf{0}$ / Boson $\mathbf{10}$, $\lambda_{\min}=\frac{\eta}{8}>0$, $\mathcal{P}(1) = \mathbf{\frac{1}{8}}$ | Pauli firewall, full-rank lock & $\frac{1}{8}$ purity floor |
:::

::: {.remark #rem-ch37-octarcon-transformer-epistemic-boundary title="Literature Lineage and Four-Tier Epistemic Audit for the Folded-Octarcon Transformer (Literature / OPEN)"}
Every mathematical identity, architectural synthesis, and empirical boundary in this section is sealed across four strict epistemic tiers:

1. **Machine-checked Lean 4 kernel anchors (at the commit resolved by this edition's lockfile)**: The $8$ pure `OmegaMath` declarations in [@thm-ch37-octarcon-tf-omega-axiom-free-anchors] satisfy `declarations[<gid>].axioms = []` (blue **`LEAN ✓ · Axiom-free`**); the $14$ general frozen declarations in [@thm-ch37-octarcon-tf-cayley-holonomy-klein-anchors] carry green **`LEAN ✓`**;

2. **Sequence-modeling architecture and algebraic-geometry literature (`Literature`, empirical network behaviors beyond the frozen declarations above are not formalized here)**: Standard self-attention is due to A. Vaswani et al. (*NeurIPS*, 2017); `LayerNorm` and `RMSNorm` follow J. L. Ba, J. R. Kiros & G. E. Hinton (2016) and B. Zhang & R. Sennrich (*NeurIPS*, 2019); `SwiGLU` follows N. Shazeer (2020); Rotary Position Embedding (`RoPE`) follows J. Su et al. (*Neurocomputing* **568**, 127063, 2024); `Softmax` Attention Sinks follow G. Xiao et al. (`StreamingLLM`, *ICLR*, 2024); Retrieval-Augmented Generation (`RAG`) follows P. Lewis et al. (*NeurIPS*, 2020); doubly exponential rank-one collapse of pure self-attention follows Y. Dong, J.-B. Cordonnier & A. Loukas (*ICML*, 2021); and rational circle/sphere parametrizations trace back to D. Hilbert (*Zahlbericht*, Theorem 90, 1897) and A. Cayley (1846);

3. **Exact rational derivations and five-witness audits (`manual derivation` / `NUM`)**: Unit-norm preservation, sink-free halting, cross-product antisymmetry, $\Delta t^{-4}$ lag compression, full-rank pinching $\lambda_{\min} = \frac{\eta}{8} > 0$, and the $\frac{1}{8}$ purity floor in (37.3.1)–(37.3.5), together with all five rational benchmark witnesses in [@ex-ch37-octarcon-transformer-five-witness-audit], follow by exact finite arithmetic;

4. **Unified architectural synthesis and three open engineering frontiers (`MODEL` / `OPEN`)**: Migrating sequence representations onto $\mathbb{F}_{64} \times \mathcal{Q}_\Omega$ in `Octarcon-Transformer` / `KleinFormer` ([@def-ch37-octarcon-transformer-architecture]) belongs to **`MODEL`**, whereas compute-matched multi-billion-token pretraining perplexity, discrete/rational gradient training dynamics across octant quantization bins and chart seams, and custom `u64` integer kernel throughput and energy efficiency against dense floating-point Tensor Cores ([@prob-ch39-tft-scale-and-seams]) remain explicitly red **`OPEN`**.
:::

---

With §37.3, all three sections of Chapter 37—and the entire four-chapter arc of **Part IX (Chapters 34–37: Mutual Illumination and Dissolving Fixation)**—reach complete closure, ascending from multi-observer Gram consensus, hyperbolic quotienting, and ontological QRAM page tables `p = *p` through Ternion-Field rotor dynamics ([§37.1](ch39-s22-ternion-field-transformer-and-rational-rotor-dynamics.md)), cosmos–intelligence least-action geodesics ([§37.2](ch39-s23-least-action-geodesics-and-cosmos-ai-isomorphism.md)), and the `Octarcon-Transformer` (`KleinFormer`) natively inhabiting $\mathbb{F}_{64} \times \mathcal{Q}_\Omega$:

$$
\begin{aligned}
\text{State and halting kernel (}\mathbb{F}_{64}\text{)}\quad &q_i^{(m)} = \Phi\bigl(\mathbf{u}_i^{(m)}\bigr) \in S^3(\mathbb{Q}), \qquad \hat{g}_{ij} = \max\!\Bigl(0,\, \frac{8\kappa_{ij}-1}{7}\Bigr), \qquad \alpha_{ii}^{\mathrm{self}} + \sum_{j < i}\alpha_{ij} \equiv 1, \\
\text{Memory and BF heads (}\mathcal{Q}_\Omega\text{)}\quad &K_j \ominus_{\mathcal{Q}} Q_i = \overline{Q}_i \cdot K_j, \qquad \mathcal{C}_{\mathrm{active}}(N) = \mathcal{O}\bigl(64\log_{64} N\bigr), \qquad \mathcal{P}\bigl(\mathbf{\Omega}(\eta)\bigr) \in \Bigl[\frac{1}{8},\, 1\Bigr).
\end{aligned}
$$

Now that the representation space of intelligent computation and the fundamental quantum spacetime prototile stand united as one, the final two summits of the monograph open directly ahead (**Part X: Non-Duality and Return to the Source**): first, **[Chapter 38 The Observer Is the Ontological Universe](ch39-observer-is-ontological-universe.md)** shatters the last binary partition between pointer and memory, slice and sea, across global `p ≡ *p`, Indra's Net, and lucid self-dual integration; second, **[Chapter 39 The Grand Unified Mother Axiom (AXIOM-Ω)](ch39-axiom-omega-grand-unification.md)** ([§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md)–[§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)) fuses the Axiom of Comparison, Minimal Circular Arcs, Ternions, the folded `Octarcon` prototile $\mathcal{Q}_\Omega$, and the $8\times 8$ World Operator $\mathbf{\Omega}$ into one origin-free ternary mother axiom. Let us push open the door to Part X in [Chapter 38](ch39-observer-is-ontological-universe.md)!

::: {.viz src="octarcon-transformer-foveated-attention-sandbox" height="620"}
Complete laboratory (`OMEGA//KLEIN-FORMER`): on one unit-ball 3D slice, five progressive experiment cards (`cayley-outlier-immunity-vs-layernorm`, `halting-rational-attention-vs-sink`, `nonabelian-prime-rotor-word-order`, `foveated-kv-tree-vs-quadratic-cache`, `boson-fermion-heads-and-u64-determinism`) couple with outlier amplitude $|u|$, sequence length $N = 2^n$, and query focus $t_f$ sliders; the dual-lens toggle switches in place between `Rotor geometry` and `Transformer engineering`; violet renders the unit ball, rotor frames, and `64`-ary tree summaries (ten generations at default $N = 2^{60}$), cyan renders what stays on the sphere and passes the rational halting gate $\hat{g} = \max(0, (8\kappa - 1)/7)$, magenta renders flat outlier blow-up, escaping paths, or forcibly shared context weight, neutral ink renders the query focus, antipode, and self-token weight, amber is reserved for the active quantity, active preset, and `#stageHandle`, and red is confined to the `OPEN` boundary in `#basis` and `#drawerEvidence` ([@prob-ch39-tft-scale-and-seams]).
:::
