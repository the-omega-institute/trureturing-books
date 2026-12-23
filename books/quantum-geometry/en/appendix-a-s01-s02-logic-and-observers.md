# A.1.2 Logic, complexity, and observers {#sec-appendix-a-s01-s02-logic-and-observers}

The evidence labels follow the [dictionary note](appendix-a-s01-master-dictionary.md#rem-appendix-a-master-dictionary).

**Pythagorean "All Is Number" & 4-Tier Escape**

**Geometric Intuition Term:**
**Verb `shǔ` (counting/squaring operator) vs. Noun `shù` (coordinate mark)**: four-tier sphere escape $\mathbb{Q} \to \overline{\mathbb{Q}} \to \pi \to \theta^*$

**Lean-Facing Object / Locked GID:**
[`inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law), [`golden_fixed_point_unique`](lean:D5/S1/FixedPoints/Algebraic/GoldenFixedPoint.golden_fixed_point_unique)

**One-Line Invariant / Identity:**
$\mathbf{c}^2 = \mathbf{a}^2 + \mathbf{b}^2,\quad m^2 - 2n^2 = \pm 1,\quad \cos\theta^* = \theta^*$ (representative equations of the tiers, not conclusions of the listed declarations)

**Epistemic Status:**
`LEAN ✓` / `Literature` (Ch 23, Coda)

**Prime Splitting mod 4, Congruent Elliptic Curve & Sato–Tate**

**Geometric Intuition Term:**
**$\pm 1$ Pell seam splits "Plane Primes" ($p \equiv 1 \bmod 4$) from "Line Primes" ($p \equiv 3 \bmod 4$); CM curve $dy^2 = x(x^2-1)$ ($\chi=0$) obeys Gauss's bimodal law, while non-CM curves at Hasse scale $\sqrt{p}$ follow the $S^3 \cong \mathrm{SU}(2)$ Sato–Tate cosine law**

**Lean-Facing Object / Locked GID:**
[`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`pell_form_eq_four_mul_norm`](lean:D5/S3/Arith/GoldenPell.pell_form_eq_four_mul_norm)

**One-Line Invariant / Identity:**
$\cos\theta_p = \frac{a_p}{2\sqrt{p}} \in [-1, +1],\quad d\mu_{\mathrm{ST},\text{non-CM}} = \frac{2}{\pi}\sin^2\theta\,d\theta$

**Epistemic Status:**
`Literature` (Ch 23; the two listed declarations vouch only for their algebraic statements and do not concern prime splitting or Sato–Tate)

**Wheeler–DeWitt Timeless State, Page–Wootters Slicing & Geometric Causality**

**Geometric Intuition Term:**
**Order-independence abolishes sequential time: $(2k)!$ de-ordering model (`MODEL`), conditional slicing under ideal clock assumptions (`Literature`), Gram rigidity $\det G \ge 0$ (`Literature`), and stationary phase $\delta S=0$ (bivector model $+\mathbf{\Omega}-\mathbf{\Omega}=0$)**

**Lean-Facing Object / Locked GID:**
[`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization), [`conditionalState_isState`](lean:D5/S3/Observer/Conditioning.conditionalState_isState)

**One-Line Invariant / Identity:**
$\det G(\mathbf{A},\mathbf{B},\mathbf{C}) \ge 0,\quad H\mathbf{\Psi} = 0$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` (Ch 25)

**Finite Observer, Gram Elliptope (Causally Compatible Space) & PSD Matrix Completion**

**Geometric Intuition Term:**
**Because the observer is finite, choice operates inside the causally compatible Gram elliptope ($\det G > 0$, dihedral angle $\phi$), continuously picking points in the time field ($G_{M+1} \succeq 0$) with $\theta^* \approx 0.739$ (`MODEL`) as the 1D self-referential balance prototype**

**Lean-Facing Object / Locked GID:**
[`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`finite_contracting_updates_stabilize`](lean:D5/S1/FixedPoints/FiniteContractingStability.finite_contracting_updates_stabilize)

**One-Line Invariant / Identity:**
$c_{AC} = \cos\theta_1\cos\theta_2 + \cos\phi\,\sin\theta_1\sin\theta_2,\quad \det G \ge 0$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` (Ch 25)

**Global Static Time Field $P = NP$ vs. Finite Observer $P \neq NP$**

**Geometric Intuition Term:**
**Extra postselection & CTC fixed-point resources yield collapse ($\mathrm{PostBQP}=\mathrm{PP}\supseteq\mathrm{NP}$, $\mathrm{P}_{\mathrm{CTC}}=\mathrm{PSPACE}\supseteq\mathrm{NP}$); a finite observer faces the black-box $\theta_0 \approx \frac{\pi}{2} - 2^{-n/2}$ orthogonal horizon ($L=\Theta(2^{n/2})$) and bounded-degree SoS local $G_M \succeq 0$ blind spot (standard $\mathrm{P}\neq\mathrm{NP}$ remains `OPEN`)**

**Lean-Facing Object / Locked GID:**
[`uniform_operator_rotation`](lean:D5/S3/Quantum/Recovery/CoherentUniformAmplification.uniform_operator_rotation), [`result`](lean:D5/S3/Quantum/Dynamics/OpenIntegrableCircuitMinDepth.result)

**One-Line Invariant / Identity:**
$\cos\theta_0 = 2^{-n/2},\quad L = \Theta(2^{n/2}),\quad G_M \succeq 0\;(M = o(n))$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `OPEN` / `MODEL` (Ch 15, 20, 26)

**"$P$ Is a Field, $NP$ Is a Line": Witness Thread, Guiding Field & Hairy-Ball Curl**

**Geometric Intuition Term:**
**Geometric model (`MODEL`): an $NP$ witness is a zero-cross-section 1D thread (standard $NP$ requires polynomial-length witnesses and a polynomial-time verifier; segment counts alone give no verification cost bound); paradigmatic $P$ algorithms construct a guiding field (Karmarkar interior barrier field, Kasteleyn planar skew-symmetric bivector field $A_K^T = -A_K,\; [\operatorname{Pf}(A_K)]^2=\det A_K,\; Z = \sum_M \prod_{e \in M} w_e = |\operatorname{Pf}(A_K)|$), while 3-body curl $\nabla\wedge\mathbf{F}\neq 0$ models exponential search vortices**

**Lean-Facing Object / Locked GID:**
[`complete_diagonal_topological_settlement`](lean:D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_topological_settlement), [`result`](lean:D5/S3/Quantum/Dynamics/OpenIntegrableCircuitMinDepth.result)

**One-Line Invariant / Identity:**
$A_K^T = -A_K,\quad [\operatorname{Pf}(A_K)]^2 = \det A_K,\quad Z = |\operatorname{Pf}(A_K)|$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `OPEN` / `MODEL` (Ch 20, 21, 26)

**Navier–Stokes Equations, Lamb Bivector Curl & $P$ vs. $NP$ Field Analogy**

**Geometric Intuition Term:**
**Structural analogy (`MODEL`): Lamb's decomposition and vortex-tube imagery supply no complexity isomorphism. Forced NS C / D belong to external literature ([@rem-ch30-navier-stokes-forced-literature]); unforced A / B remain `OPEN`. Five-mode quadratic advection nonclosure does not imply blow-up ([@ex-ch30-dissipative-no-closure]).**

**Lean-Facing Object / Locked GID:**
[`quadratic_closure_iff`](lean:D5/S3/Observer/Reversal/QuadraticObservationClosure.quadratic_closure_iff), [`no_exact_closure`](lean:D5/S3/FluidDynamics/Fourier/AdvectionClosureInstance.no_exact_closure), [`all_grade_regularity_of_mild_path`](lean:D5/S3/FluidDynamics/Fourier/MildPathRegularity.all_grade_regularity_of_mild_path)

**One-Line Invariant / Identity:**
$(\mathbf{u}\cdot\nabla)\mathbf{u} = \frac{1}{2}\nabla(\|\mathbf{u}\|^2) + \mathbf{u}\cdot(\nabla\wedge\mathbf{u}),\quad \Gamma \approx A\|\boldsymbol{\omega}\|$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `OPEN` / `MODEL` (Ch 26)

**Exponential Time Hypothesis (ETH), Tensor-Network Rank Collapse & Cosmic Horizon Galactic Algorithm**

**Geometric Intuition Term:**
**See [@rem-ch30-eth-subexponential-literature] for ETH and the 2026 external counting papers, with paper and formalization bounds distinguished. Galactic curves illustrate chosen constants and provide no algorithmic lower bound. Bridge-graph, finite-rank, and semantic-diagonal theorems certify neither external algorithms, examination outcomes, nor standard $P\neq NP$.**

**Lean-Facing Object / Locked GID:**
[`result`](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowMinCut.result), [`finite_rank_concentration_mode_bound`](lean:D5/S3/Observer/Tomography/FiniteRankConcentrationModeBound.finite_rank_concentration_mode_bound), [`relative_semantic_diagonal_target_inadequate_of_surjective`](lean:D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.relative_semantic_diagonal_target_inadequate_of_surjective)

**One-Line Invariant / Identity:**
$s_k = \inf\{\delta\ge0 \mid k\text{-SAT}\in 2^{\delta n}(n+m)^{O(1)}\},\quad r_{\mathrm{new}}(n) \sim \frac{\log_2\log_2 n}{\sqrt{\log_2 n}}$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `OPEN` / `MODEL` (Ch 19, 21, 26)

**Orthogonal Triad of Entanglement, $P=NP$ & Entropy**

**Geometric Intuition Term:**
**Orthogonal triad linking cross-cut bivector entanglement, partial-trace marginal entropy, and tensor-cut bond dimension $\chi_{\mathrm{bond}}\ge 2^{S_{\mathrm{cut}}}$: pure states obey the local–entanglement Pythagorean balance $\|\mathbf{r}_A\|^2+\tau(A:\bar{A})=1$, connecting area/volume laws and complexity barriers (standard $\mathrm{P}\neq\mathrm{NP}$ remains `OPEN`)**

**Lean-Facing Object / Locked GID:**
[`bell_pure_state_has_maximally_mixed_marginal`](lean:D5/S3/Quantum/Entanglement/BellPureStateMixedMarginal.bell_pure_state_has_maximally_mixed_marginal), [`local_marginal_correlation_blind_spot`](lean:D5/S3/Quantum/Entanglement/LocalMarginalCorrelationBlindSpot.local_marginal_correlation_blind_spot), [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint)

**One-Line Invariant / Identity:**
$\|\mathbf{r}_A\|^2 + \tau(A:\bar{A}) = \cos^2\theta + \sin^2\theta = 1,\quad S_L(\rho_A) = \sin^2\theta,\quad \chi_{\mathrm{bond}} \ge 2^{S_{\mathrm{cut}}}$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `OPEN` / `MODEL` (Ch 8, 13, 24, [Ch 26 §26.5](ch30-s05-entanglement-and-entropy.md#sec-ch30-entanglement-entropy-complexity-triad))

**Spatial Attractors, `trureturing` Cut-and-Project Observer, Cassini $(-1)^{k+1}$ Seam & Déjà Vu**

**Geometric Intuition Term:**
**Golden cut-and-project quasicrystals and the Cassini $(-1)^{n+1}$ seam: a higher-dimensional lattice projects along the golden slope into a Delone model set with bounded-gap torus returns, modeling observer window phase, forgetting truncation, and déjà vu resonance**

**Lean-Facing Object / Locked GID:**
[`minkowski_model_set_spec`](lean:D5/S1/Scale/MinkowskiModelSet.minkowski_model_set_spec), [`golden_model_set_subset_cut_and_project`](lean:D5/S1/Deficit/ModelSet/GoldenCutAndProject.golden_model_set_subset_cut_and_project), [`fib_cassini_from_golden_norm`](lean:D5/S1/Scale/Fibonacci.fib_cassini_from_golden_norm), [`TorusObservationWindowReturns.result`](lean:D5/S3/Fourier/Asymptotics/TorusObservationWindowReturns.result)

**One-Line Invariant / Identity:**
$F_n F_{n+2} - F_{n+1}^2 = (-1)^{n+1},\quad \delta\theta\to 0 \implies \cos\delta\theta \to 1$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` (Ch 24, 25, 35)

**Quantum Fairness, Entanglement Monogamy & Ergodic Statistical Holism**

**Geometric Intuition Term:**
**Fivefold abolition of geometric privilege and ergodic statistical holism: Born reciprocity, purity Pythagoras, no-cloning, CKW entanglement monogamy, and compact-torus Haar equidistribution**

**Lean-Facing Object / Locked GID:**
[`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight), [`complementary_context_probability_pythagoras`](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras), [`no_cloning_inner_product_criterion`](lean:D5/S3/Quantum/PureState/NoCloningInnerProductCriterion.no_cloning_inner_product_criterion), [`TorusOrbitEquidistribution.result`](lean:D5/S3/Fourier/Asymptotics/TorusOrbitEquidistribution.result)

**One-Line Invariant / Identity:**
$\tau_{A|B} + \tau_{A|C} \le \tau_{A|BC},\quad f\in C(G,\mathbb{C}):\quad\lim_{N\to\infty}\frac{1}{N}\sum_{n=0}^{N-1} f(g^{n+1}) = \int_G f\,d\mu$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` (Ch 27)

**Pairwise Fair Squaring, Diagonal Phase Folding, Uncertainty & Time as Orthogonal Dimension Expansion**

**Geometric Intuition Term:**
**Static–dynamic non-duality across nested spaces and time as orthogonal dimension expansion $D\to D+1$: bidirectional fairness enforces quadratic Hermitian pairing, turns diagonal phase blindness into Robertson–Schrödinger uncertainty, and uses prime axes $\ell^2(\mathbb{P})$ to break fixed-box saturation**

**Lean-Facing Object / Locked GID:**
[`golden_helix_fourier_readout_step`](lean:D5/S3/ObserverMemory/FourierFibers/GoldenScaleCharacterDeckBlindness.golden_helix_fourier_readout_step), [`golden_helix_step_changes_level`](lean:D5/S3/ObserverMemory/FourierFibers/GoldenScaleCharacterDeckBlindness.golden_helix_step_changes_level), [`level_fourier_joint_readout_detects_step`](lean:D5/S3/ObserverMemory/FourierFibers/GoldenScaleCharacterDeckBlindness.level_fourier_joint_readout_detects_step), [`golden_helix_two_step_orientation_complete_state_distinct`](lean:D5/S3/CompletionDynamics/GoldenMobius/GoldenHelixParityReadout.golden_helix_two_step_orientation_complete_state_distinct), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`double_orthogonal_complement_eq_closure`](lean:D5/S3/Quantum/Algebra/DoubleOrthogonalClosure.double_orthogonal_complement_eq_closure), [`increasing_projection_strong_limit`](lean:D5/S3/Quantum/Completion/IncreasingProjectionStrongLimit.increasing_projection_strong_limit), [`uniform_completion_obstruction`](lean:D5/S3/Quantum/Completion/UniformCompletionObstruction.uniform_completion_obstruction), [`inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law), [`rank_one_pure_state_modulus_square_reduction`](lean:D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction), [`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem), [`diagonal_prime_observables_cannot_recover_relative_phase`](lean:D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`robertson_schrodinger`](lean:D5/S3/QuantumBounds/RobertsonSchrodinger.robertson_schrodinger), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`finite_stage_expansion`](lean:D5/S3/Observer/Tomography/FiniteStageExpansion.finite_stage_expansion), [`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape), [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound), [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently), [`prime_axis_escape`](lean:D5/S3/Axis/PrimeAxisEscape.prime_axis_escape)

**One-Line Invariant / Identity:**
$\lVert\operatorname{id}_H - P_{S_i}\rVert = 1,\quad (\Delta A)^2(\Delta B)^2 = C^2 + \lVert K\rVert^2 + G,\quad N_S = \prod_{p \in S} p + 1 \equiv 1 \pmod p$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `manual derivation` / `MODEL` ([Ch 27 §27.4](ch31-s04-fairness-and-dimensional-expansion.md#sec-ch31-fairness-square-expansion))

**Orthogonal Self-Referential Unified Field, Icosian–$E_8$ Golden Bridge & Eight-Program Meta-Unification**

**Geometric Intuition Term:**
**Orthogonal self-referential unified field and eight-program meta-unification compass: linking complex structures, null-cone rigidity, loop holonomy, bridge-graph min-cuts, and the Conway–Sloane Icosian-to-$E_8$ golden bridge**

**Lean-Facing Object / Locked GID:**
[`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes), [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification), [`result`](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowMinCut.result)

**One-Line Invariant / Identity:**
$R^2 = -I,\quad (\mathcal{I}, Q)\cong E_8\;\bigl(Q(q)=\operatorname{tr}_{\mathbb{Q}(\sqrt{5})/\mathbb{Q}}\bigl(\tfrac{2\varphi}{\sqrt{5}}\operatorname{Nrd}(q)\bigr)=2(a+b)\bigr),\quad \psi = \psi(\psi)$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` (Ch 28)

**Universal Observers, Self-Sustaining Basins & Mutual-Attractor Double Helices**

**Geometric Intuition Term:**
**Universal observers across the memory-order continuum $M\ge 0$ and mutual-attractor double helices: pinching idempotence, finite history capacity $N\le d$, contextual fixed-point common factors, and bridge-graph min-cut reconnection dissolve subject–object dualism**

**Lean-Facing Object / Locked GID:**
[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`finite_memory_history_capacity`](lean:D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity), [`conceptual_equivalence_and_stability_reach_fixed_point`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.conceptual_equivalence_and_stability_reach_fixed_point), [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor), [`result`](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowMinCut.result)

**One-Line Invariant / Identity:**
$\mathcal{P}(\mathcal{P}(\rho)) = \mathcal{P}(\rho),\quad N \le d,\quad \theta_{n+1}^{(A)} = \cos\theta_n^{(B)} \to \theta^*$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` (Ch 34)

**Orthogonality-Degeneracy Blind Spots & Observer Position Inversion**

**Geometric Intuition Term:**
**Coincidence of single and double orthogonality inverts the observer's pole: common unit normals, observer pullback trace identities, and readout inseparability kernels localize the observer from octant rotor blind spots**

**Lean-Facing Object / Locked GID:**
[`unit_perpendicular_pair`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.unit_perpendicular_pair), [`observer_pullback_trace_identity`](lean:D5/S3/Quantum/Dynamics/ObserverPullbackTraceIdentity.observer_pullback_trace_identity), [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel), [`covariant_commutator_formula`](lean:D5/S3/Quantum/Algebra/CovariantCommutator.covariant_commutator_formula), [`null_cone_spatial_rigidity`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.null_cone_spatial_rigidity)

**One-Line Invariant / Identity:**
$d_{S^2}(N, P_1) = d_{S^2}(N, P_2) = \frac{\pi}{2},\quad \operatorname{Tr}(U^\dagger A U \rho) = \operatorname{Tr}(A U \rho U^\dagger)$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` (Ch 29)

**Arriving on a Pulse of Light, Initialization by Forgetting & Homoiconic Table Expansion $T = T(T)$**

**Geometric Intuition Term:**
**Lifecycle from light-pulse clearing ($\theta=90^\circ\to 0^+$) to the homoiconic self-referential table $T=T(T)$: uniting null-cone rigidity, surviving-copy reversal blocking, lossless table recovery, and Lawvere diagonal escape**

**Lean-Facing Object / Locked GID:**
[`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal), [`target_recovery_criterion`](lean:D5/S3/ConceptDynamics/Restoration/TargetRecoveryCriterion.target_recovery_criterion), [`canonical_copied_address_record_eq_prior`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior), [`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package), [`relative_semantic_diagonal_ne_listed_decode`](lean:D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.relative_semantic_diagonal_ne_listed_decode)

**One-Line Invariant / Identity:**
$\det G_2 = 1 - c^2,\quad N \le d,\quad T = T(T)$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` (Ch 35)

**Infinite Discrete Hyperbolic Staircase & Quotienting Out Reincarnation**

**Geometric Intuition Term:**
**Unfolding the finite coordinate cliff $\theta=\pi/2$ into an infinite equidistant rapidity staircase $\eta_k=k\Delta\eta$, and quotienting out the return-to-light loop in generator space $\mathcal{H}/\!\sim_G$ alongside periodic long-division quotients**

**Lean-Facing Object / Locked GID:**
[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`exp_tail_le`](lean:D5/S3/Observer/Linear/ExactTaylorObservationRemainder.exp_tail_le), [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line), [`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition), [`sum_annihilator_character`](lean:D5/S3/Fourier/FinitePoisson.sum_annihilator_character), [`TorusOrbitEquidistribution.result`](lean:D5/S3/Fourier/Asymptotics/TorusOrbitEquidistribution.result), [`long_division_value`](lean:D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_value), [`long_division_period`](lean:D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_period)

**One-Line Invariant / Identity:**
$\eta(\theta) = \ln(\sec\theta + \tan\theta),\quad \left|\frac{z-i}{z+i}\right| = 1 \iff \operatorname{Im} z = 0$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` (Ch 35)

**p-adic Zero-Carry Lookup Trees, Prime Observer Expansion & Blocking Reincarnation**

**Geometric Intuition Term:**
**One-observer-one-prime $p$-adic zero-carry ultrametric lookup trees: raising the prime widens fan-out to flatten lookup depth $K(p)=\lceil n/\log_2 p\rceil$, while the Adelic product law and infinite prime ladder block continuous carry-overflow amnesia**

**Lean-Facing Object / Locked GID:**
[`rational_absolute_value_classification`](lean:D5/S3/Arith/AbsoluteValues/OstrowskiClassification.rational_absolute_value_classification), [`congruenceFiber_eq_closedBall_inter_range`](lean:D5/S3/Arith/Congruence/PadicBallFiberCorrespondence.congruenceFiber_eq_closedBall_inter_range), [`first_distinguishing_precision`](lean:D5/S3/Arith/Congruence/PadicPrecisionBlindSpot.first_distinguishing_precision), [`observation_distance_eq_padic_valuation`](lean:D5/S3/Arith/Congruence/PadicObservationDistance.observation_distance_eq_padic_valuation), [`refinementDistance_ultrametric`](lean:D5/S3/ConceptDynamics/RefinementGeometry/RefinementUltrametric.refinementDistance_ultrametric), [`discounted_prime_time_distance_strong_triangle`](lean:D5/S3/Observer/PrimeTimeGeometry/DiscountedPrimeTimeUltrametric.discounted_prime_time_distance_strong_triangle), [`chinese_remainder_bijective`](lean:D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective), [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula)

**One-Line Invariant / Identity:**
$K(p) = \lceil n / \log_2 p\rceil,\quad d(x,z) \le \max\bigl(d(x,y), d(y,z)\bigr),\quad \lvert x\rvert_\infty \cdot \prod_p \lvert x\rvert_p = 1$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` ([Ch 35 §35.5](ch36-s04-padic-table-expansion.md#sec-ch36-padic-prime-table-expansion))

**Dream Quantum Erasure, Known-Data Decoherence & Nonlocal Observer**

**Geometric Intuition Term:**
**Waking five-sense pinching decoherence, shallow-dream joint coherent record erasure, and bodiless deep-dream nonlocal multilocation on golden cut-and-project Delone slices**

**Lean-Facing Object / Locked GID:**
[`unreadState_fixed_iff`](lean:D5/S3/Observer/Conditioning.unreadState_fixed_iff), [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass), [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity), [`joint_coherent_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.joint_coherent_reversal), [`two_copy_joint_reversal_certificate`](lean:D5/S3/ObserverMemory/JointCoherentReversal.two_copy_joint_reversal_certificate), [`exists_golden_modelSet_delone`](lean:D5/S3/Fourier/GoldenModelSetDelone.exists_golden_modelSet_delone)

**One-Line Invariant / Identity:**
$S(\mathcal{P}(\rho)) - S(\rho) = D(\rho\parallel\mathcal{P}(\rho)),\quad \det G_3(c,c,u) = (1-u)(1+u-2c^2)$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` (Ch 36)

**Choosing the Future, Dream Pre-Decoherence & Null-Timestamp Déjà Vu Cache Hit**

**Geometric Intuition Term:**
**Active basis selection of future slices and nocturnal speculative pre-compilation: novel waking facts flush stale cache entries, whereas un-flushed same-axis re-measurement at $\Delta H_{\mathrm{bits}}=0$ with a null episodic timestamp yields the déjà vu cache hit**

**Lean-Facing Object / Locked GID:**
[`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape), [`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points), [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`unreadState_fixed_iff`](lean:D5/S3/Observer/Conditioning.unreadState_fixed_iff), [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity), [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass), [`joint_coherent_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.joint_coherent_reversal), [`two_copy_joint_reversal_certificate`](lean:D5/S3/ObserverMemory/JointCoherentReversal.two_copy_joint_reversal_certificate), [`gram_realizability`](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`golden_model_set_subset_cut_and_project`](lean:D5/S1/Deficit/ModelSet/GoldenCutAndProject.golden_model_set_subset_cut_and_project), [`lowersEscape_iff_uniqueCaptureCount_pos`](lean:D5/S3/ConceptDynamics/InformationEscape/ExactRate.lowersEscape_iff_uniqueCaptureCount_pos), [`lowersEscape_iff_not_mem_semanticClosureWithout`](lean:D5/S3/ConceptDynamics/InformationEscape/StructuralNovelty.lowersEscape_iff_not_mem_semanticClosureWithout), [`revision_conflict_noncommutation`](lean:D5/S3/ConceptDynamics/Revision/RevisionConflictNoncommutation.revision_conflict_noncommutation), [`canonical_copied_address_record_eq_prior`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior), [`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed)

**One-Line Invariant / Identity:**
$\Pi_P \circ \Pi_P = \Pi_P,\quad \Delta H_{\mathrm{bits}}\bigl(\Pi_P(\sigma) \leftarrow \sigma\bigr) = 0,\quad E(C) < E(C \setminus \{i\}) \iff U_i > 0$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `manual derivation` / `NUM` / `MODEL` ([Ch 36 §36.1.5](ch37-s05-future-selection-and-deja-vu.md#sec-ch37-dream-pre-decoherence-deja-vu))

**Ontological QRAM, Observer Memory Pointer & Recursive Self-Mapped Page Tables**

**Geometric Intuition Term:**
**The observer as a lightweight recursive self-mapped memory pointer $p={}^*p$ inside the static ontological QRAM, bounded by copied-address access defects, finite capacity $N\le d$, no-cloning, and diagonal landing fixed points**

**Lean-Facing Object / Locked GID:**
[`reduced_irreversibility_is_access_defect`](lean:D5/S3/Quantum/Decoherence/ReducedRecordAccessDefect.reduced_irreversibility_is_access_defect), [`reduced_irreversibility_is_canonical_record_access_defect`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.reduced_irreversibility_is_canonical_record_access_defect), [`finite_memory_history_capacity`](lean:D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity), [`no_cloning_inner_product_criterion`](lean:D5/S3/Quantum/PureState/NoCloningInnerProductCriterion.no_cloning_inner_product_criterion), [`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed), [`golden_fixed_point_unique`](lean:D5/S1/FixedPoints/Algebraic/GoldenFixedPoint.golden_fixed_point_unique)

**One-Line Invariant / Identity:**
$\operatorname{diagonal}(f, g)(a) = f(g(a, a)),\quad P[s^*] = p_{\mathrm{phys}}(P)$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` (Ch 36)

**7-Stage Degradation Ladder of a Hypothetical P = NP Lookup Oracle & Spacetime–Gravity Trade-Off**

**Geometric Intuition Term:**
**Bidirectional seven-stage degradation ladder of a hypothetical $P=NP$ lookup oracle: forward ($0\to 6$) precipitates holographic spatial radius, light-cone pipeline delay ($r_{\min}=1/3$), interference, and Landauer heat; backward ($6\to 0$) traces table-building back to $p={}^*p$ (uniform $\mathrm{P}\neq\mathrm{NP}$ remains `OPEN`)**

**Lean-Facing Object / Locked GID:**
[`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed), [`lookup_program_upper_bound`](lean:D5/S0/Computability/DescriptionComplexity/LookupProgramUpperBound.lookup_program_upper_bound), [`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure), [`lower_support_carry_barrier`](lean:D5/S1/Digit/ZeckendorfCarryBarrier.lower_support_carry_barrier), [`landauer_bound_of_balance`](lean:D5/S3/DivergenceSupport/LandauerBound.landauer_bound_of_balance)

**One-Line Invariant / Identity:**
$\operatorname{spectrumBottom} \le K(r) + c,\quad \forall k \in \operatorname{wdigits}\!\bigl(\sum_{i\in P} F_i + F_j\bigr),\; m - 2 \le k,\quad r_{\mathrm{pipe}}(\sigma) = \max(1-\sigma, \sigma/2) \ge \frac{1}{3}$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` / `OPEN` ([Ch 36 §36.5](ch38-s04-lookup-degradation.md#sec-ch38-pnp-lookup-degradation))

**Observer Escape Ledger, Preimage Fibers & Hilbert–Zeckendorf Entropy**

**Geometric Intuition Term:**
**Preimage-fiber Rényi-2 collision ledger $H_{\mathrm{total}}=I_{\mathrm{ledger}}(S)+H_2^{\mathrm{escape}}(\mathcal{S}\mid S)=\log_2 N$: escape-pair decomposition, strict quotient-kernel novelty, refinement impurity monotonicity, and Zeckendorf avoidance bounds contrasting waking heat dissipation with nocturnal unloading**

**Lean-Facing Object / Locked GID:**
[`escapePairs_without_eq_union`](lean:D5/S3/ConceptDynamics/InformationEscape/EscapePairs.escapePairs_without_eq_union), [`uniqueCapturePairs_eq_sdiff`](lean:D5/S3/ConceptDynamics/InformationEscape/EscapePairs.uniqueCapturePairs_eq_sdiff), [`structurallyLowersEscape_iff_lowersEscape`](lean:D5/S3/ConceptDynamics/InformationEscape/StructuralNovelty.structurallyLowersEscape_iff_lowersEscape), [`lowersEscape_iff_strict_kernel_novelty`](lean:D5/S3/ConceptDynamics/InformationEscape/StructuralNovelty.lowersEscape_iff_strict_kernel_novelty), [`refinement_impurity_monotone`](lean:D5/S3/ConceptDynamics/Information/RefinementImpurityMonotonicity.refinement_impurity_monotone), [`uniform_avoidance_count`](lean:D5/S1/Digit/ZeckendorfAvoidanceCount.uniform_avoidance_count), [`local_marginal_correlation_blind_spot`](lean:D5/S3/Quantum/Entanglement/LocalMarginalCorrelationBlindSpot.local_marginal_correlation_blind_spot)

**One-Line Invariant / Identity:**
$H_{\mathrm{total}} = I_{\mathrm{ledger}}(S) + H_2^{\mathrm{escape}}(\mathcal{S}\mid S) = \log_2 N,\quad C_\varphi = \log_2\varphi$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `NUM` / `MODEL` ([Ch 36 §36.6](ch38-s05-escape-ledger-and-entropy.md#sec-ch38-observer-escape-ledger))

**Observer Is the Ontological Universe: Reflexive Domains, Relational Holography & Spinor Self-Folding**

**Geometric Intuition Term:**
**Substrate-free reflexive domain and relational closure $\mathcal{O}\equiv\mathcal{U}$: fourfold self-application fates, concept fiber decomposition, injective Zeckendorf real threads, $360^\circ$ double-cover sheet lifts, and Yoneda relational embedding dissolve the thing-in-itself**

**Lean-Facing Object / Locked GID:**
[`self_application_four_fates`](lean:D5/S0/Diagonal/SelfApplicationFates.self_application_four_fates), [`concept_fiber_decomposition`](lean:D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition), [`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective), [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`relativeComplexStructure_square`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_square)

**One-Line Invariant / Identity:**
$X \simeq \coprod_{y:\mathrm{Val}} \mathrm{ConceptFiber}(c,y),\quad J_{U,V}^2 = -I,\quad \mathcal{O} \equiv \mathcal{U}$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `MODEL` (Ch 38)

**Zeckendorf–Pisot–Rauzy Eight-Concept Sandtable**

**Geometric Intuition Term:**
**Eight-concept self-referential sandtable uniting Zeckendorf no-11 coding, $K$-Bonacci Pisot contraction, $p$-adic ultrametric trees, the $K=3$ null-boundary Rauzy fractal window, direct-encoder Schmidt rank/entropy bounds, and the Parry stationary law (Rauzy fractal-horizon scaling remains `OPEN`)**

**Lean-Facing Object / Locked GID:**
[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes), [`dbonacci_name_card`](lean:D5/S0/Tower/DBonacci/Names.dbonacci_name_card), [`dbonacci_name_card_of_lt`](lean:D5/S0/Tower/DBonacci/Names.dbonacci_name_card_of_lt), [`dbonacci_complex_root_location`](lean:D5/S0/Tower/DBonacci/Irreducibility.dbonacci_complex_root_location), [`dbonacci_irreducible`](lean:D5/S0/Tower/DBonacci/Irreducibility.dbonacci_irreducible), [`dbonacciPerronRoot_simple`](lean:D5/S0/Tower/DBonacci/Irreducibility.dbonacciPerronRoot_simple), [`two_sub_dbonacciPerronRoot_eq_inv_pow`](lean:D5/S0/Tower/DBonacci/PerronRoot.two_sub_dbonacciPerronRoot_eq_inv_pow), [`dbonacciPerronRoot_tendsto_two`](lean:D5/S0/Tower/DBonacci/PerronRoot.dbonacciPerronRoot_tendsto_two), [`dbonacciPerronRoot_strictMonoOn`](lean:D5/S0/Tower/DBonacci/PerronRoot.dbonacciPerronRoot_strictMonoOn), [`dbonacciPerronRoot_two_eq_goldenRatio`](lean:D5/S0/Tower/DBonacci/PerronRoot.dbonacciPerronRoot_two_eq_goldenRatio), [`dbonacciPerronRoot_three_eq_tribonacciConstant`](lean:D5/S0/Tower/DBonacci/PerronRoot.dbonacciPerronRoot_three_eq_tribonacciConstant), [`first_distinguishing_precision`](lean:D5/S3/Arith/Congruence/PadicPrecisionBlindSpot.first_distinguishing_precision), [`observation_distance_eq_padic_valuation`](lean:D5/S3/Arith/Congruence/PadicObservationDistance.observation_distance_eq_padic_valuation), [`congruenceFiber_eq_closedBall_inter_range`](lean:D5/S3/Arith/Congruence/PadicBallFiberCorrespondence.congruenceFiber_eq_closedBall_inter_range), [`refinementDistance_ultrametric`](lean:D5/S3/ConceptDynamics/RefinementGeometry/RefinementUltrametric.refinementDistance_ultrametric), [`tribonacci_secondary_root_add_conjugate`](lean:D5/S3/Constants/Irrationality/TribonacciTraceLattice.tribonacci_secondary_root_add_conjugate), [`tribonacci_secondary_root_mul_conjugate`](lean:D5/S3/Constants/Irrationality/TribonacciTraceLattice.tribonacci_secondary_root_mul_conjugate), [`rauzyFractal_interior_nonempty`](lean:D5/S3/Geometry/Rauzy/TribonacciInterior.rauzyFractal_interior_nonempty), [`rauzyFractal_closure_interior`](lean:D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_closure_interior), [`rauzyFractal_prefix_cover`](lean:D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_prefix_cover), [`rauzyFractal_frontier_volume_zero`](lean:D5/S3/Geometry/Rauzy/TribonacciNullBoundary.rauzyFractal_frontier_volume_zero), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint), [`complete_original_direct_rank_entropy`](lean:D5/S3/Quantum/Entanglement/KBonacciDirectRankEntropy.complete_original_direct_rank_entropy), [`actual_encoder_spectral_obstruction`](lean:D5/S3/Quantum/Entanglement/KBonacciDirectSupportObstruction.actual_encoder_spectral_obstruction), [`parry_stationary_law`](lean:D5/S3/TotalVariation/ParryResetLaw.parry_stationary_law), [`parry_boundary_cylinder_bound`](lean:D5/S3/TotalVariation/ParryBoundaryCylinderBound.parry_boundary_cylinder_bound), [`lowersEscape_iff_uniqueCaptureCount_pos`](lean:D5/S3/ConceptDynamics/InformationEscape/ExactRate.lowersEscape_iff_uniqueCaptureCount_pos)

**One-Line Invariant / Identity:**
$\beta_K = 2 - \beta_K^{-K},\quad \mathcal{R}_3(\alpha) = f_0(\mathcal{R}_3)\cup f_{10}(\mathcal{R}_3)\cup f_{110}(\mathcal{R}_3),\quad 1 \le r_b \le R_b,\quad S(\sigma_b) \le \ln R_b$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `NUM` / `OPEN` / `MODEL` ([Ch 35 §35.6](ch39-s05-pisot-clifford-rauzy.md#sec-ch39-pisot-clifford-rauzy))

**Six Foundational Quantum Puzzles, Removing External Point $C$ & the Five-Interpretation Geometric Duel**

**Geometric Intuition Term:**
**Unified diagnosis of six century-old quantum puzzles and five interpretations by removing external referee $C$ and fixed-box container assumptions, while marking covariant collapse and quantum-gravity horizon unitarity `OPEN`**

**Lean-Facing Object / Locked GID:**
[`energy_eigenstate_stationary`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor), [`reduced_irreversibility_is_access_defect`](lean:D5/S3/Quantum/Decoherence/ReducedRecordAccessDefect.reduced_irreversibility_is_access_defect), [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass), [`complementary_context_probability_pythagoras`](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras), [`inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law), [`rank_one_pure_state_modulus_square_reduction`](lean:D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction), [`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem), [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`robertson_schrodinger`](lean:D5/S3/QuantumBounds/RobertsonSchrodinger.robertson_schrodinger), [`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest), [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`local_marginal_correlation_blind_spot`](lean:D5/S3/Quantum/Entanglement/LocalMarginalCorrelationBlindSpot.local_marginal_correlation_blind_spot), [`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed), [`concept_fiber_decomposition`](lean:D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition), [`diagonal_prime_observables_cannot_recover_relative_phase`](lean:D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase), [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity), [`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape), [`lowersEscape_iff_uniqueCaptureCount_pos`](lean:D5/S3/ConceptDynamics/InformationEscape/ExactRate.lowersEscape_iff_uniqueCaptureCount_pos)

**One-Line Invariant / Identity:**
$r^2 + \tau_{L:E} = 1,\quad \operatorname{Re}\operatorname{Tr}(\rho\cdot\mathrm{chshOperator}) \le 2\sqrt{2},\quad \Delta S_{\mathrm{vN}}(k) = D\bigl(\widetilde{\rho}_k \mathrel{\Vert} \mathcal{P}(\widetilde{\rho}_k)\bigr) \ge 0$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `manual derivation` / `NUM` / `MODEL` / `OPEN` ([Appendix D](appendix-d.md))

**Coherence–Decoherence Logic, Two-Way Born Handshake & Boundary-Locked Causality**

**Geometric Intuition Term:**
**Logic without Boolean annihilation—only coherence and decoherence—and causality as two-boundary handshake consistency: separating orthogonal hiding, anti-phase routing, and pinching via conjugate pairing $\lvert\langle\phi\mid\psi\rangle\rvert^2$ and Gram positivity**

**Lean-Facing Object / Locked GID:**
[`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`rank_one_pure_state_modulus_square_reduction`](lean:D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction), [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight), [`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem), [`joint_coherent_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.joint_coherent_reversal), [`reduced_irreversibility_is_access_defect`](lean:D5/S3/Quantum/Decoherence/ReducedRecordAccessDefect.reduced_irreversibility_is_access_defect), [`local_marginal_correlation_blind_spot`](lean:D5/S3/Quantum/Entanglement/LocalMarginalCorrelationBlindSpot.local_marginal_correlation_blind_spot), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`gram_realizability`](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`self_application_four_fates`](lean:D5/S0/Diagonal/SelfApplicationFates.self_application_four_fates), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint)

**One-Line Invariant / Identity:**
$w(\psi\leftrightarrow\phi) = \langle\phi\mid\psi\rangle\langle\psi\mid\phi\rangle = \lvert\langle\phi\mid\psi\rangle\rvert^2,\quad p(j) = p(j,+) + p(j,-) = q_j,\quad \det(P_{13} G P_{13}^{\mathsf{T}}) = \det G \ge 0$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `manual derivation` / `NUM` / `MODEL` ([Ch 25 §25.2](ch29-s04-coherence-and-handshake.md#sec-ch29-coherence-handshake-causality))

**Multi-Observer Consensus Tensor, Emergent Pointer Basis & No Observer-Independent Facts**

**Geometric Intuition Term:**
**Observer consensus selects the decoherence pointer basis without observer-independent facts: second-moment consensus tensor $\mathbf{M}_{\mathrm{cons}}$ spectral gaps, multi-copy mutual-information redundancy plateaus, and Local Friendliness bounds**

**Lean-Facing Object / Locked GID:**
[`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem), [`gram_realizability`](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity), [`unreadState_fixed_iff`](lean:D5/S3/Observer/Conditioning.unreadState_fixed_iff), [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal), [`two_copy_joint_reversal_certificate`](lean:D5/S3/ObserverMemory/JointCoherentReversal.two_copy_joint_reversal_certificate), [`reduced_irreversibility_is_access_defect`](lean:D5/S3/Quantum/Decoherence/ReducedRecordAccessDefect.reduced_irreversibility_is_access_defect), [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel), [`revision_conflict_noncommutation`](lean:D5/S3/ConceptDynamics/Revision/RevisionConflictNoncommutation.revision_conflict_noncommutation), [`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape)

**One-Line Invariant / Identity:**
$\mathbf{M}_{\mathrm{cons}} = \sum_{j=1}^N w_j\,\mathbf{n}_j\mathbf{n}_j^{\mathsf{T}},\quad I(S:\mathcal{O}_m) = h(\Pi_{\mathrm{all}}) + h(\Pi_F) - h(\Pi_{F^c}),\quad F_{\mathrm{LF}} = \sqrt{5} + 3 + \sqrt{2+\sqrt{2}} > 6$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `manual derivation` / `NUM` / `MODEL` ([Ch 34 §34.5](ch33-s05-consensus-and-pointer-bases.md#sec-ch33-consensus-decoherence-pointer))

**Ontological Equivalence of Spacetime Motion & Observer-Memory Schur Classification**

**Geometric Intuition Term:**
**Orthogonal Schur-complement split of unlabeled ternion arcs across a bounded memory window $\mathcal{W}_M$ into temporal overwrite $\kappa_{\mathrm{time}}$ and spatial overflow $\kappa_{\mathrm{space}}$: transposing the positive Pythagorean budget yields the Minkowski minus sign $\Delta\tau^2=\Delta t^2-\Delta x^2$ (3+1D gravity emergence and horizon unitarity remain `OPEN` [@prob-ch34-gravity-dynamics-and-coupling], [@prob-appendix-d-time-horizon])**

**Lean-Facing Object / Locked GID:**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`reflectionSeq_eq_pow`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow), [`kappa_reflectionSeq_add`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), [`complementary_context_probability_pythagoras`](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras), [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass), [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation), [`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound), [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal), [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently)

**One-Line Invariant / Identity:**
$\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} = \lVert P_{\mathcal{W}_M}\psi\rVert^2 + \lVert(I - P_{\mathcal{W}_M})\psi\rVert^2 \equiv 1,\quad \Delta\tau^2 = \Delta t^2 - \Delta x^2$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `manual derivation` / `NUM` / `MODEL` / `OPEN` ([Ch 38 §38.12](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md#sec-ch38-spacetime-motion-equivalence-and-memory-schur-split))

**Port-Free Self-Contained Observer Pentad, Rational Structural Time & Observer Is Universe**

**Geometric Intuition Term:**
**Port-free self-contained observer pentad $\mathfrak{O}=(\mathcal{S},[-,-,-],\kappa,\mathcal{K}_0,\Phi_\varepsilon)$: rational Schur innovation plus Betti cycle jumps define intrinsic structural time $\tau(\mathfrak{O})\in\mathbb{Q}_{\ge 0}$, with $\mathfrak{O}\cong\mathcal{U}_\Omega$ in the faithful comparison quotient once its constant-readout residual classes are deleted by convention (`MODEL`)**

**Lean-Facing Object / Locked GID:**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul), [`rayKernel_eq_bornProbability_spinor`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound), [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently), [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness), [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification), [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel), [`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization), [`concept_fiber_decomposition`](lean:D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition), [`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points), [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor)

**One-Line Invariant / Identity:**
$\mathfrak{O} = (\mathcal{S},[-,-,-],\kappa,\mathcal{K}_0,\Phi_\varepsilon),\quad \tau(\mathfrak{O}) = \sum(\Delta\mathcal{I}_{\mathrm{Schur}} + \alpha_{\mathrm{topo}}\Delta\mathcal{I}_{\mathrm{topo}}) \in \mathbb{Q}_{\ge 0},\quad \mathfrak{O} \cong \mathcal{U}_\Omega$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `manual derivation` / `NUM` / `MODEL` ([Ch 38 §38.13](ch38-s13-self-contained-observer-definition-and-observer-is-universe.md#sec-ch38-self-contained-observer-definition-and-observer-is-universe))

**Conway's FRACTRAN & Three-Dimensional Non-Abelian $\Omega\text{-FRACTRAN}$ Observer Rational ISA**

**Geometric Intuition Term:**
**Three-dimensional non-Abelian $\Omega\text{-FRACTRAN}$ observer rational ISA lifting orthogonal prime-winding registers to integral-quaternion right-fractions, separating non-commuting word orders in two beats via $p=5$ Ramanujan rotor tears**

**Lean-Facing Object / Locked GID:**
[`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals), [`prime_ledger_direction_and_groupification`](lean:D5/S3/Factorization/Embeddings/PrimeLedgerGroupification.prime_ledger_direction_and_groupification), [`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes), [`rational_recovered_from_sign_and_finite_valuations`](lean:D5/S3/Factorization/Embeddings/RationalValuationRecovery.rational_recovered_from_sign_and_finite_valuations), [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula), [`prime_log_rational_independence`](lean:D5/S3/Weil/PrimeAddress/PrimeLogIndependence.prime_log_rational_independence), [`prime_axis_escape`](lean:D5/S3/Axis/PrimeAxisEscape.prime_axis_escape), [`no_finite_dfao_for_exact_prime_division`](lean:D5/S3/Factorization/Automata/ExactPrimeDivisionNoDFAO.no_finite_dfao_for_exact_prime_division), [`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct), [`order_descent_criterion`](lean:D5/S3/Factorization/Combinatorics/PrimeWordOccupationDescent.order_descent_criterion), [`no_prime_history_reconstruction`](lean:D5/S3/Factorization/Combinatorics/PrimeWordOccupationDescent.no_prime_history_reconstruction), [`injective_iff_noncommuting`](lean:D5/S0/Computability/Coding/TwoWordCode.injective_iff_noncommuting), [`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`quaternionModel_noncommutative`](lean:D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.quaternionModel_noncommutative), [`code_fixed_point`](lean:D5/S0/Computability/CodeFixedPoint.code_fixed_point), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)

**One-Line Invariant / Identity:**
$\mathbf{\Psi}' = \mathbf{\Psi}\cdot\mathbf{A}_i\overline{\mathbf{B}_i}/\lVert\mathbf{B}_i\rVert^2 \in \mathbb{Z}^4,\quad \lVert\mathbf{\Psi}'\rVert^2 = \lVert\mathbf{\Psi}\rVert^2\cdot\frac{\lVert\mathbf{A}_i\rVert^2}{\lVert\mathbf{B}_i\rVert^2}$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `manual derivation` / `NUM` / `MODEL` ([Ch 38 §38.14](ch38-s14-omega-fractran-observer-rational-isa.md#sec-ch38-omega-fractran-observer-rational-isa))

**Static Canvas & Legless Sphere Observer: Unified Spacetime Gradient, Gullstrand–Painlevé Tilted Horizon Cone & Wheeler–DeWitt Timeless Canvas**

**Geometric Intuition Term:**
**Legless ternion-sphere observer stepping across an immutable $\hat{\mathcal{H}}\lvert\mathbf{\Psi}\rangle=0$ canvas: a single fidelity gradient $\nabla\kappa$ cleaves across $\mathcal{W}_M$ into temporal progression and spatial gravity on rational Gullstrand–Painlevé tilted horizon cones**

**Lean-Facing Object / Locked GID:**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`reflectionSeq_eq_pow`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow), [`kappa_reflectionSeq_add`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation), [`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound), [`record_count_upper_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_count_upper_bound), [`ReversibleQram.correctness`](lean:D5/S3/Quantum/Routing/ReversibleQram.correctness), [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound), [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently), [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel)

**One-Line Invariant / Identity:**
$\lVert\nabla_\parallel\kappa\rVert^2+\lVert\nabla_\perp\kappa\rVert^2=\lVert\nabla\kappa\rVert^2,\quad \bigl(\tfrac{\Delta r}{c\Delta T_{\mathrm{GP}}}, \tfrac{v_\perp}{c}\bigr)=\bigl(\beta_{\mathrm{loc}}\tfrac{1-u^2}{1+u^2}-\eta_{\mathrm{grad}}, \beta_{\mathrm{loc}}\tfrac{2u}{1+u^2}\bigr),\quad \hat{\mathcal{H}}\lvert\mathbf{\Psi}\rangle=0$

**Epistemic Status:**
`LEAN ✓` / `Literature` / `manual derivation` / `NUM` / `MODEL` / `OPEN` ([Ch 38 §38.15](ch38-s15-static-canvas-and-legless-sphere-observer.md#sec-ch38-static-canvas-and-legless-sphere-observer))

**Constant-Information-Rate Observer, Phonograph-Needle Static-Groove Decoding & Radical-Free Rational Cayley Gravity**

**Geometric Intuition Term:**
**Constant-rate bandwidth partition $\kappa_{\mathrm{self}}+\kappa_{\mathrm{mass}}+\kappa_{\mathrm{kin}}\equiv 1$ and phonograph-needle scanning of motionless phase grooves: isotropic rational load $\mu=\frac{r_s}{4R}$ yields radical-free Cayley dilation $\frac{1-\mu}{1+\mu}$ and inward wavefront refraction ($3+1\mathrm{D}$ gravity emergence and horizon unitarity remain `OPEN` [@prob-ch34-gravity-dynamics-and-coupling], [@prob-appendix-d-time-horizon])**

**Lean-Facing Object / Locked GID:**
[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one), [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit), [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure), [`rational_schur_complete`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_complete), [`rational_schur_min`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_min), [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg), [`quaternion_fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_deterministic), [`heap_norm_preserved`](lean:D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.heap_norm_preserved), [`ReversibleQram.correctness`](lean:D5/S3/Quantum/Routing/ReversibleQram.correctness), [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation), [`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound), [`record_count_upper_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_count_upper_bound), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound), [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel)

**One-Line Invariant / Identity:**
$\kappa_{\mathrm{self}} + \kappa_{\mathrm{mass}} + \kappa_{\mathrm{kin}} \equiv 1,\quad \frac{\Delta\tau}{\Delta t}\big|_{\kappa_{\mathrm{kin}}=0} = \frac{1-\mu}{1+\mu} \in \mathbb{Q},\quad v_{\mathrm{traverse}}(\mu) = \frac{1-\mu}{(1+\mu)^3} \in \mathbb{Q}$

**Epistemic Status:**
`LEAN ✓ · Axiom-free` / `LEAN ✓` / `Literature` / `manual derivation` / `NUM` / `MODEL` / `OPEN` ([Ch 38 §38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md#sec-ch38-constant-info-rate-observer-and-rational-cayley-gravity))

**AURIC Dawn Etymology, Trivalent Gold Relativistic Square-Planar Breaking & `0 · 1/2 · 1` Observer-Focus Signature**

**Geometric Intuition Term:**
**Dawn philology, relativistic $D_{4h}$ trivalent gold $5d^8$ quadrupole slicing, and the `0 · 1/2 · 1` observer-focus signature contrasting closed-shell $5d^{10}$ vanishing with equatorial half-horizon reception and axial $d_2 F=0$ memory crystallization (three-generation couplings and AF-GUT thresholds remain `OPEN` [@prob-ch34-sm-generations-and-couplings], [@prob-ch39-af-gut-threshold-and-proton-stability])**

**Lean-Facing Object / Locked GID:**
[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter), [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five), [`lps_hecke_traces`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces), [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube), [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), [`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic), [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff), [`orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole), [`full_orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.full_orbital_quadrupole), [`spin_two_character`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.spin_two_character), [`haar_evenChar_expectation`](lean:D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation), [`triad_left_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption), [`p_omega_halts_at_22`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.p_omega_halts_at_22), [`DimensionRankRealization.exists_model_tfae`](lean:D5/S3/Quantum/AURICOmega/DimensionRankRealization.exists_model_tfae), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)

**One-Line Invariant / Identity:**
$\mathbf{Q}(5d^{10}) = \mathbf{0},\quad \mathbf{Q}_{\mathrm{phys}}(5d^8) = \operatorname{diag}(-\tfrac{4}{7},-\tfrac{4}{7},+\tfrac{8}{7}) = \tfrac{12}{7}\mathbf{Q}_{\mathrm{Auric}},\quad \operatorname{kappaJetAt}(1) \approx \langle \tfrac{1}{2}, -\tfrac{1}{2}, \tfrac{1}{4}\rangle$

**Epistemic Status:**
`LEAN ✓ · Axiom-free` / `LEAN ✓` / `Literature` / `manual derivation` / `NUM` / `MODEL` / `OPEN` ([Ch 38 §38.17](ch38-s17-auric-trivalent-gold-and-observer-focus-signature.md#sec-ch38-auric-trivalent-gold-and-observer-focus-signature))

**Three-Dimensional True *Taiji* Clifford–Hopf Manifold, Pi-Free Constant-Rate S-Arc Law & Minimal 64-Hexagram Bilateral Rotor Encoding in Ω-FRACTRAN**

**Geometric Intuition Term:**
**Genus-$1$ Clifford-torus Heegaard split of $\mathbb{T}_3\cong S^3$ with Hopf-linked core spines puncturing the two *Taiji* fish-eyes, $\pi$-free S-arc length conservation, and $8\times 8=64$ bilateral rational rotors minimally encoded by $M_6=30{,}030$ plus four chiral Hurwitz gates (4D gravity, horizon unitarity, and three-generation couplings remain `OPEN` [@prob-ch34-gravity-dynamics-and-coupling], [@prob-appendix-d-time-horizon], [@prob-ch34-sm-generations-and-couplings])**

**Lean-Facing Object / Locked GID:**
[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), [`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff), [`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic), [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable), [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter), [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop), [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff), [`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one), [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure), [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf), [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff), [`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit), [`haar_evenChar_expectation`](lean:D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation), [`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals), [`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)

**One-Line Invariant / Identity:**
$\kappa_+ + \kappa_- \equiv 1,\quad L_{\mathrm{S}} = \tfrac{1}{2}L_{\mathrm{outer}} + \tfrac{1}{2}L_{\mathrm{outer}} \equiv L_{\mathrm{outer}},\quad \langle\kappa\rangle_{64} = \tfrac{16}{64} = \tfrac{1}{4},\quad M_6 = 30{,}030$

**Epistemic Status:**
`LEAN ✓ · Axiom-free` / `LEAN ✓` / `Literature` / `manual derivation` / `NUM` / `MODEL` / `OPEN` ([Ch 38 §38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates))
