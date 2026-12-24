# A.1.4 算术、统一场与三元数 {#sec-appendix-a-s01-s04-arithmetic-and-fields}

各词条的证据分级沿用[词典说明](appendix-a-s01-master-dictionary.md#rem-appendix-a-master-dictionary)。

**黎曼路径积分与素数极小圆弧体：欧拉绕行算子、半密度平方律与临界线相消**（The Riemann Path Integral & Prime Minimal Arc-Trihedra: Euler Winding Operators, Half-Density Square Law & Critical-Line Cancellation）

**本书几何直觉语言 (Geometric Intuition Term)：**
**素数极小圆弧体 $\Delta\mathcal{T}_p$（步长 $\ln p$）与黎曼路径积分：半密度平方律 $\lvert\psi_n\rvert^2=n^{-1}\iff\sigma=\frac{1}{2}$ 与临界线相消建立算术 `1—3—3—1` 概念塔（经典 RH 的冻结定理见 [@conj-riemann-hypothesis]）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`prime_log_rational_independence`](lean:D5/S3/Weil/PrimeAddress/PrimeLogIndependence.prime_log_rational_independence), [`riemann_zeta_dirichlet_sum_eq_euler_product`](lean:D5/S3/Zeros/ZetaUpgrade.riemann_zeta_dirichlet_sum_eq_euler_product), [`xi_reading_reflection`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection), [`xi_reading_one_sub_conj`](lean:D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.xi_reading_one_sub_conj), [`full_symmetry_not_fixed_line_localization`](lean:D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.full_symmetry_not_fixed_line_localization), [`actual_integrated_explicit_formula`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula), [`tendsto_alternating_partialSums_eta_of_ne_one`](lean:D5/S3/Weil/ZetaBridge/AlternatingZetaContinuation.tendsto_alternating_partialSums_eta_of_ne_one), [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\zeta(\sigma + \hat{\mathbf{i}}t) = \prod_{p\in\mathbb{P}}(1 - p^{-s})^{-1} = \sum_{n=1}^{\infty} e^{-\sigma\ln n}e^{-\hat{\mathbf{i}}t\ln n}\;(\sigma > 1),\quad \lvert\psi_n\rvert^2 = n^{-2\sigma} = n^{-1} \iff \sigma = \frac{1}{2},\quad \operatorname{Im}\operatorname{xiReading}\!\bigl(\tfrac{1}{2}+it\bigr) = 0$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `OPEN` / `MODEL`（[§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md#sec-ch34-riemann-path-integral-and-prime-arcs)、[§29.4](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md#sec-ch34-roundtrip-projection-and-imaginary-blindspot)、[§30.2](ch34-s27-imaginary-chord-tunneling-and-temporal-double-slit.md#sec-ch34-imaginary-chord-tunneling-and-temporal-double-slit)、[§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md#sec-ch34-arithmetic-pivots-and-resonant-tunneling)、[第 22 章 §22.4](ch22-s04-critical-line-and-rh.md#sec-ch22-4)、[附录 C](appendix-c.md)）

**算术枢轴重整与临界带多级共振隧穿：直面图兰芝诺陷阱与叩问 4/7 磨光器墙**（Arithmetic Pivot Renormalization & Multi-Stage Critical-Strip Resonant Tunneling: Confronting the Turán–Zeno Trap & Probing the 4/7 Mollifier Wall）

**本书几何直觉语言 (Geometric Intuition Term)：**
**算术 MERA 舒尔枢轴重整与临界带多级共振隧穿：以分块舒尔补消元与凯莱圆变换穿透图兰部分和假零点并叩问 $\vartheta=\frac{4}{7}$ 磨光器墙（子树面积律 [@prob-ch34-arithmetic-pivot-area-law] 标 `OPEN`；经典 RH 冻结定理见 [@conj-riemann-hypothesis]）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`classical_zeta_unique_simple_pole_residue_one`](lean:D5/S3/Zeros/ZetaUpgrade.classical_zeta_unique_simple_pole_residue_one), [`completedRiemannZeta_ne_zero_of_one_le_re`](lean:D5/S3/Weil/ZetaRvm/CountByIntegral.completedRiemannZeta_ne_zero_of_one_le_re), [`golden_right_half_strip_implies_rh`](lean:D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh), [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line), [`cayley_critical_line_zeta_criterion`](lean:D5/S3/Midline/Cayley/CayleyCriticalLineZetaCriterion.cayley_critical_line_zeta_criterion), [`gram_realizability`](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability), [`exists_posSemidef_completion`](lean:D5/S3/QuadraticForms/ChordalPsdCompletion.exists_posSemidef_completion), [`exists_posSemidef_completion_rank_le`](lean:D5/S3/QuadraticForms/RankBoundedChordalPsdCompletion.exists_posSemidef_completion_rank_le), [`original_zero_robin5040_localA`](lean:D5/S3/Arith/Robin/OffLinePeak/OriginalLocalA.original_zero_robin5040_localA), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\widetilde{G}_{PP}^{(\ell)} = G_{PP}^{(\ell)} - G_{PI}^{(\ell)}\bigl(G_{II}^{(\ell)}\bigr)^+ G_{IP}^{(\ell)} \succeq 0,\quad \lVert w(s)\rVert = \Bigl\lvert\frac{s-1}{s}\Bigr\rvert = 1 \iff \operatorname{Re}(s) = \frac{1}{2},\quad \vartheta = \frac{4}{7}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `OPEN` / `MODEL`（[§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md#sec-ch34-arithmetic-pivots-and-resonant-tunneling)、[§30.1](ch34-s26-chord-tunneling-and-pivot-renormalization.md#sec-ch34-chord-tunneling-and-pivot-renormalization)、[§30.2](ch34-s27-imaginary-chord-tunneling-and-temporal-double-slit.md#sec-ch34-imaginary-chord-tunneling-and-temporal-double-slit)、[§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md#sec-ch34-riemann-path-integral-and-prime-arcs)、[§30.3](ch34-s30-arc-body-calculus-and-finite-stokes.md#sec-ch34-arc-body-calculus-and-finite-stokes)、[第 22 章 §22.4](ch22-s04-critical-line-and-rh.md#sec-ch22-4)、[附录 C](appendix-c.md)）

**极小圆弧体微积分重塑：以旋代差、矢高相变与有限精度斯托克斯定理**（Rebuilding Calculus from Minimal Circular-Arc Bodies: Rotor Differentials, the Sagitta Phase Transition & Finite-Precision Stokes Exactness）

**本书几何直觉语言 (Geometric Intuition Term)：**
**从极小圆弧体重塑微积分：有限孔径旋子微分保留 $(1-v_\epsilon)^2+c_\epsilon^2\equiv 1$，经盲区复步导数、$\alpha=\frac{1}{2}$ 矢高相变与有限网格零误差斯托克斯定理打通离散几何与微积分（超粗糙非阿贝尔面签名 [@prob-ch34-rough-nonabelian-surface-calculus] 标 `OPEN`）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`relativeComplexStructure_square`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_square), [`covariant_commutator_formula`](lean:D5/S3/Quantum/Algebra/CovariantCommutator.covariant_commutator_formula), [`projection_probability_flow`](lean:D5/S3/Quantum/Dynamics/ProjectionProbabilityFlow.projection_probability_flow), [`exp_tail_le`](lean:D5/S3/Observer/Linear/ExactTaylorObservationRemainder.exp_tail_le), [`trotter_product`](lean:D5/S3/Quantum/Analysis/TrotterProduct.trotter_product), [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact), [`cycle_face_sides`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationFaces.cycle_face_sides), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$(1 - v_\epsilon)^2 + c_\epsilon^2 \equiv 1,\quad D_{\mathrm{cs}}[f]\!\bigl(x_0;\epsilon\bigr) = \frac{1}{\epsilon}\operatorname{Im}f(x_0+\hat{\mathbf{i}}\epsilon),\quad \Sigma_{\mathrm{sag}}(\epsilon,\alpha) \sim \frac{1}{2}\sigma_0^2 T\,\epsilon^{2\alpha-1},\quad \sum_{k=1}^M(d_\epsilon\Phi_\epsilon)(\Delta\mathcal{T}_k) \equiv \sum_{e\subset\partial\Sigma}\Phi_\epsilon(e)$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `OPEN` / `MODEL`（[§30.3](ch34-s30-arc-body-calculus-and-finite-stokes.md#sec-ch34-arc-body-calculus-and-finite-stokes)、[§29.9](ch34-s08-clifford-monads.md#sec-ch34-clifford-monad-tiling)、[§29.12](ch34-s11-quantum-arcs-and-macro-integrals.md#sec-ch34-quantum-arc-and-macro-integral)、[§33.1](ch34-s13-point-volume-octave.md#sec-ch34-point-volume-octave-and-particle-field)、[§29.4](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md#sec-ch34-roundtrip-projection-and-imaginary-blindspot)、[§34.9](ch34-s21-perception-action-holonomy.md#sec-ch34-perception-action-holonomy)、[§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md#sec-ch34-arithmetic-pivots-and-resonant-tunneling)、[§31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#sec-ch34-arc-calculus-riemann-and-hermite-biehler)、[附录 C](appendix-c.md)、[附录 E](appendix-e.md)）

**极小圆弧体微积分切入黎曼猜想：二阶弦弧矢高相变、埃尔米特—比勒径向单调锁与有限精度斯托克斯相消**（Minimal Circular-Arc Calculus Applied to the Riemann Hypothesis: Second-Order Sagitta Phase Transition, Hermite–Biehler Radial Monotonicity Lock & Finite-Precision Stokes Cancellation）

**本书几何直觉语言 (Geometric Intuition Term)：**
**极小圆弧体微积分切入黎曼猜想：素数旋子累计矢高在 $\sigma=\frac{1}{2}$ 首次发散，与埃尔米特—比勒径向单调锁 $K_\epsilon\succeq 0\iff\operatorname{RH}$ 及有限网格斯托克斯绕数对消共同收束临界带前半翼（冻结 RH 见 [@conj-riemann-hypothesis]；舒尔修饰核正定桥 [@prob-ch34-schur-hb-kernel-positivity-bridge] 标 `OPEN`）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`riemann_zeta_dirichlet_sum_eq_euler_product`](lean:D5/S3/Zeros/ZetaUpgrade.riemann_zeta_dirichlet_sum_eq_euler_product), [`E₃.bound''`](lean:D5/S3/Weil/Mertens/Third.E₃.bound''), [`xi_reading_differentiable`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_differentiable), [`xi_reading_reflection`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection), [`xi_reading_one_sub_conj`](lean:D5/S3/Zeros/Symmetry/ZetaConjugationCovariance.xi_reading_one_sub_conj), [`xiReading_eq_zero_iff_nontrivial`](lean:D5/S3/Analytic/ShiftedXiPoisson/ShiftedPoissonSemigroup.xiReading_eq_zero_iff_nontrivial), [`full_symmetry_not_fixed_line_localization`](lean:D5/S3/Zeros/SymmetricPolynomial/FullSymmetryNonlocalization.full_symmetry_not_fixed_line_localization), [`golden_right_half_strip_implies_rh`](lean:D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\Sigma_{\mathrm{sag}}(\tfrac{1}{2}; P_\epsilon) = -\frac{1}{2}\ln\varepsilon_{\mathrm{self}} + C_{\mathrm{sag}} + \mathcal{O}(\varepsilon_{\mathrm{self}}),\quad \Delta_\epsilon^{\mathrm{HB}}(u,t) \equiv \epsilon\frac{\partial}{\partial u}\lvert\xi\rvert^2 = 4u\epsilon K_\epsilon(s,s),\quad K_\epsilon \succeq 0 \iff \operatorname{RH},\quad \sum_{e\subset\partial\mathcal{R}}\Phi_\xi(e) \equiv 0$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `OPEN` / `MODEL`（[§31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#sec-ch34-arc-calculus-riemann-and-hermite-biehler)、[§31.1](ch34-s28-riemann-path-integral-and-prime-arcs.md#sec-ch34-riemann-path-integral-and-prime-arcs)、[§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md#sec-ch34-arithmetic-pivots-and-resonant-tunneling)、[§30.3](ch34-s30-arc-body-calculus-and-finite-stokes.md#sec-ch34-arc-body-calculus-and-finite-stokes)、[第 22 章 §22.4](ch22-s04-critical-line-and-rh.md#sec-ch22-4)、[§35.1](ch35-light-pulse-and-self-referential-table.md)、[附录 C](appendix-c.md)）

**内生贝里和乐、有限巴格曼路径乘积与比较公理 $\mathcal{A}_0$ 推论链的后贝里九桥（`H1`–`H9`）审计**（Endogenous Berry Holonomy, Finite Bargmann Path Product & Nine-Bridge (`H1`–`H9`) Post-Berry Audit of $\mathcal{A}_0$ Corollaries）

**本书几何直觉语言 (Geometric Intuition Term)：**
**比较公理 $\mathcal{A}_0$ 推论链的后贝里九桥（`H1`–`H9`）审计：对比未投影克利福德回路消去与第 1 层射影贝里和乐 $\gamma_B\equiv -\frac{1}{2}\Omega\pmod{2\pi}$，以极小反例逐条界定六条条件推论与驻相四阶阶梯（杨—米尔斯质量间隙与非相对化 $\mathrm{P}\stackrel{?}{=}\mathrm{NP}$ 标 `OPEN`）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`triple_bargmann_bloch`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch), [`explicit_qubit_orientation`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.explicit_qubit_orientation), [`bargmann_path_product`](lean:D5/S3/Quantum/Information/BargmannImaginaryMaximizers.bargmann_path_product), [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel), [`relative_semantic_diagonal_ne_listed_decode`](lean:D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.relative_semantic_diagonal_ne_listed_decode), [`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape), [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes), [`effect_density_representation`](lean:D5/S3/Quantum/Foundation/EffectProbabilityExtension.effect_density_representation), [`unitary_phase_of_connected_ray_tests`](lean:D5/S3/Quantum/Foundation/RayPhaseRigidity.unitary_phase_of_connected_ray_tests), [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness), [`two_axis_finite_word`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word), [`trotter_product`](lean:D5/S3/Quantum/Analysis/TrotterProduct.trotter_product), [`finite_poisson_summation`](lean:D5/S3/Fourier/FinitePoisson.finite_poisson_summation), [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity), [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line), [`name_compare_run`](lean:D5/S0/Computability/BinaryNameComparison.name_compare_run)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\operatorname{Tr}\bigl(P(\mathbf{e}_3)P(\mathbf{e}_1)P(\pm\mathbf{e}_2)\bigr) = \frac{1 \pm i}{4},\quad \operatorname{Tr}(R_0\cdots R_n) = \Bigl(\prod_{j=0}^{n-1}\langle\Psi_j,\Psi_{j+1}\rangle\Bigr)\langle\Psi_n,\Psi_0\rangle,\quad \gamma_B \equiv -\frac{1}{2}\Omega = -\frac{3}{2}V_{\mathrm{sector}} \pmod{2\pi},\quad T_{\mathrm{cmp}}(a,b) \le 2(\lvert a\rvert + \lvert b\rvert) + 4$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `OPEN` / `MODEL`（[§28.1](ch32-s01-axiom-of-comparison.md#sec-ch32-axiom-of-comparison)、[§28.3](ch32-s03-axioms-as-corollaries.md#sec-ch32-axioms-as-corollaries)、[§29.7](ch34-s06-berry-sectors-and-path-integrals.md#sec-ch34-berry-sector-volume-and-path-integral)、[§29.11–§29.13](ch34-s10-trihedron-rigidity.md)、[§33.1–§33.4](ch34-s13-point-volume-octave.md)、[§34.6–§34.7](ch34-s17-entanglement-horizon-and-thermodynamics.md)、[§29.4](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md)、[§34.8–§34.11](ch34-s20-single-outcome-and-attractor-basins.md)、[§33.5–§33.6](ch34-s24-interaction-sign-and-sagitta-composition.md)、[§36.8](ch38-s07-blindspot-and-relativization.md#sec-ch38-stereographic-blindspot-relativization-suspension)、[附录 E](appendix-e.md)）

**五阶自指不动点谱系、并查集路径压缩、道蒂实虚等长螺旋与 $[[15, 1, 3]]$ 量子门蒸馏重整**（Fivefold Self-Referential Fixed-Point Spectrum, Pointer Path Compression, Real–Imaginary Dottie Spiral & $[[15, 1, 3]]$ Quantum Gate Distillation）

**本书几何直觉语言 (Geometric Intuition Term)：**
**跨尺度五阶自指不动点相图：按雅可比谱乘子 $\lvert\lambda\rvert$ 统摄 `p ≡ *p` 并查集路径压缩、道蒂余弦螺旋 $\cos\theta^*=\theta^*$、本征态射影相位圆与 $[[15,1,3]]$ 量子门三次蒸馏 $\epsilon_{\mathrm{out}}=35\epsilon^3+\mathcal{O}(\epsilon^4)$**

**Lean 4 形式对象 / 锁定声明 GID：**
[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package), [`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint), [`energy_eigenstate_stationary`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary), [`energy_eigenstate_variance_zero`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_variance_zero), [`two_axis_finite_word`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word), [`Brouwer`](lean:D5/S3/Geometry/FixedPoint/Brouwer.Brouwer), [`equal_superposition_coherence_tendsto_zero`](lean:D5/S3/Quantum/Decoherence/CoherenceDecay.equal_superposition_coherence_tendsto_zero)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$P\bigl(P(x)\bigr) = P(x),\quad \cos\theta^* = \theta^* \approx 0.739085,\quad U\rho U^\dagger = \rho,\quad \epsilon_{\mathrm{out}}(\epsilon) = 35\epsilon^3 + \mathcal{O}(\epsilon^4)$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL`（[§36.9](ch39-s06-fivefold-self-reference-spectrum.md#sec-ch39-fivefold-self-reference-spectrum)、[§38.1](ch39-s01-substrate-free-self-reference.md)、[第 24 章](ch24-cosine-fixed-points-and-self-reference.md)、[§28.1](ch32-s01-axiom-of-comparison.md#sec-ch32-axiom-of-comparison)、[§33.3](ch34-s15-quantum-gates-and-concept-tower.md#sec-ch34-quantum-gate-and-cosmic-concept-tower)、[§36.4](ch38-s03-self-mapped-page-tables.md)、[附录 G](appendix-g.md)）

**自指主动柯西停机精度、时间长河正交折叠、幂迭代特征谱排序与量子芝诺现实雕刻**（Self-Referential Cauchy Halting Precision, Orthogonal Time-River Folding, Power-Iterated Spectral Sorting & Quantum Zeno Reality Sculpting）

**本书几何直觉语言 (Geometric Intuition Term)：**
**有限自定柯西停机精度 $\varepsilon_{\mathrm{self}}$ 划出主体因果裁量窗口：将阈值以下无穷余项正交折入盲平面 $\hat{\mathbf{i}}$ 显影为时间长河，并经幂迭代特征谱排序与频闪芝诺捏合雕刻宏观现实**

**Lean 4 形式对象 / 锁定声明 GID：**
[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass), [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound), [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently), [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight), [`monitored_return_conservation`](lean:D5/S3/QuantumChannels/ProjectionDiagnostics/MonitoredReturnConservation.monitored_return_conservation)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\lVert\mathcal{F}_{\mathbf{I}}(x_{k-1}) - x_{k-1}\rVert \le \varepsilon_{\mathrm{self}},\quad \lVert\Pi_{\ge \varepsilon_{\mathrm{self}}}\Psi\rVert^2 + \lVert\hat{\mathbf{i}}\Pi_{< \varepsilon_{\mathrm{self}}}\Psi\rVert^2 = 1,\quad w_{\mathcal{B}}(k) = \cos^2\theta_k,\quad P_{\mathrm{surv}}(N) = \bigl[\cos^2(\tfrac{\Omega T}{2N})\bigr]^N$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL`（[§36.10](ch39-s07-self-halting-precision-and-spectral-sorting.md#sec-ch39-self-halting-and-spectral-sorting)、[§36.9](ch39-s06-fivefold-self-reference-spectrum.md#sec-ch39-fivefold-self-reference-spectrum)、[第 24 章](ch24-cosine-fixed-points-and-self-reference.md)、[§34.6–§34.7](ch34-s17-entanglement-horizon-and-thermodynamics.md)、[§29.4](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md)、[§34.8–§34.9](ch34-s20-single-outcome-and-attractor-basins.md)）

**普适比较主频 $\nu_0$、光速推理精度下界与引力全息信息密度钟慢**（Universal Comparison Clock Frequency $\nu_0$, Light-Speed Halting-Precision Floor & Gravitational Holographic Information-Density Clock Dilation）

**本书几何直觉语言 (Geometric Intuition Term)：**
**恒定普适比较主频 $\nu_0$ 与光速步幅 $c\equiv\ell_P\nu_0$：在线性记录容量假设下以离散节拍锁定停机容差下界 $\varepsilon_{\mathrm{self}}\ge\frac{\ell_P}{c\Delta\tau}$，并将空间寻址与全息信息密度负载正交复合为级联钟慢 $d\tau/dt=\sqrt{(1-\eta_{\mathrm{info}})(1-\beta_{\mathrm{loc}}^2)}$（完整自旋-$2$ 引力动力学 [@prob-ch34-gravity-dynamics-and-coupling] 标 `OPEN`）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound), [`record_count_upper_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_count_upper_bound), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$c \equiv \ell_P\nu_0,\quad \varepsilon_{\mathrm{self}} \ge \frac{\ell_P}{c\Delta\tau},\quad \eta_{\mathrm{info}}(r) = \frac{2GM}{rc^2} = \frac{r_s}{r},\quad \frac{d\tau}{dt} = \sqrt{\bigl(1 - \eta_{\mathrm{info}}(r)\bigr)\bigl(1 - \beta_{\mathrm{loc}}^2\bigr)}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `OPEN` / `MODEL`（[§33.7](ch39-s08-universal-clock-and-gravitational-dilation.md#sec-ch39-universal-clock-and-gravitational-dilation)、[§36.10](ch39-s07-self-halting-precision-and-spectral-sorting.md#sec-ch39-self-halting-and-spectral-sorting)、[第 7 章](ch07-geometric-time-and-speed-limits.md)、[第 17 章](ch17-lorentz-geometry.md)、[§29.4](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md#sec-ch34-roundtrip-projection-and-imaginary-blindspot)、[§33.5](ch34-s24-interaction-sign-and-sagitta-composition.md#sec-ch34-interaction-sign-and-sagitta-composition)）

**万力归弧：极小圆弧体胞内规范三力、胞间主频折射引力与普朗克单原胞能标合流**（All Forces in One Arc: Intra-Cell Gauge Triad, Inter-Cell Clock-Load Gravity & Planck-Scale Single-Cell Convergence）

**本书几何直觉语言 (Geometric Intuition Term)：**
**万力归弧统一相位泛函 $\delta\Phi_{\mathrm{total}}=0$：胞内 $N\le 3$ 规范三力 $\mathrm{U}(1)\times\mathrm{SU}(2)\times\mathrm{SU}(3)$ 与胞间 $N\ge 5$ 主频折射及雷吉角亏引力在普朗克单胞会师（$\Lambda_{\mathrm{cos}}$、自旋-$2$ 引力与三代耦合 [@prob-ch34-past-hypothesis-and-cosmological-constant]、[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-ch34-sm-generations-and-couplings] 标 `OPEN`）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`two_axis_finite_word`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word), [`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff), [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact), [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight), [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification), [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\delta\Phi_{\mathrm{total}} = \delta\Phi_{\mathrm{intra}} + \delta\Phi_{\mathrm{inter}} = 0,\quad \Delta E(N) = \frac{(N-3)(N-4)}{2},\quad \mathbf{a} = -c^2\nabla\ln\!\bigl(\tfrac{d\tau}{dt}\bigr),\quad \alpha_G(E) = \bigl(\tfrac{E}{E_P}\bigr)^2$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `OPEN` / `MODEL`（[§33.8](ch39-s09-unified-arc-forces-and-planck-convergence.md#sec-ch39-unified-arc-forces-and-planck-convergence)、[§38.3](ch39-s03-spinors-and-spacetime.md)、[§33.7](ch39-s08-universal-clock-and-gravitational-dilation.md#sec-ch39-universal-clock-and-gravitational-dilation)、[§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md#sec-ch39-three-dimensional-field-cap-and-hilbert-ledger)、[§33.9](ch39-s11-af-gut-arc-field-grand-unification.md#sec-ch39-af-gut-arc-field-grand-unification)、[§29.11](ch34-s10-trihedron-rigidity.md#sec-ch34-trihedron-rigidity-and-3d-stability)、[§33.2](ch34-s14-lorentz-and-standard-model-octave.md#sec-ch34-lorentz-pseudoscalar-and-sm-octave)、[§34.11](ch34-s23-cosmological-arrow-and-horizon-floor.md)、[§33.5–§33.6](ch34-s24-interaction-sign-and-sagitta-composition.md)、[附录 E](appendix-e.md)）

**三维概念场封顶原理与希尔伯特多概念混编账本**（Three-Dimensional Concept-Field Cap & Multi-Concept Hilbert Ledger）

**本书几何直觉语言 (Geometric Intuition Term)：**
**三维概念场封顶原理与多概念希尔伯特混编账本：外微分旋度自闭合 $\binom{d}{2}=d\iff d=3$ 与三维叉乘分类使空间、颜色、运动各自封顶于三维，并复用同一希尔伯特账本而不引入跨概念伪旋转**

**Lean 4 形式对象 / 锁定声明 GID：**
[`finite_stage_expansion`](lean:D5/S3/Observer/Tomography/FiniteStageExpansion.finite_stage_expansion), [`local_marginal_correlation_blind_spot`](lean:D5/S3/Quantum/Entanglement/LocalMarginalCorrelationBlindSpot.local_marginal_correlation_blind_spot), [`finite_rank_concentration_mode_bound`](lean:D5/S3/Observer/Tomography/FiniteRankConcentrationModeBound.finite_rank_concentration_mode_bound), [`complete_consequences`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences), [`bloch_geometry_of_isHermitian`](lean:D5/S3/Quantum/Information/ActualPureQubitGeometry.bloch_geometry_of_isHermitian), [`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\binom{d}{2} = d \iff d = 3,\quad N_{\mathrm{spurious}}(k) = \binom{3k}{2} - 3k = 9\binom{k}{2},\quad \operatorname{ncard}\{j \mid \lambda_j \ge \varepsilon_{\mathrm{self}}\} \le \frac{RW}{\pi\varepsilon_{\mathrm{self}}}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL`（[§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md#sec-ch39-three-dimensional-field-cap-and-hilbert-ledger)、[第 13 章](ch13-entanglement-and-chsh.md)、[单量子比特旋转器编译：布洛赫几何定理与 ZYZ 欧拉角编译器](ch26-single-qubit-rotor-compilation.md)、[§27.4](ch31-s04-fairness-and-dimensional-expansion.md#sec-ch31-truncation-shadows)、[§29.11–§29.13](ch34-s10-trihedron-rigidity.md)、[§33.1–§33.2](ch34-s13-point-volume-octave.md)、[附录 F](appendix-f.md)）

**极小圆弧场大统一理论（AF-GUT）、温伯格角 $3/8$ 三色锁死与主频爱因斯坦收口**（Arc-Field Grand Unified Theory (AF-GUT), $N_c=3$ Weinberg $3/8$ Lock & $\nu_0$ Einstein Closure）

**本书几何直觉语言 (Geometric Intuition Term)：**
**极小圆弧场大统一（AF-GUT）：有界并列概念场丛在纯净 $12$ 维规范直和下零轻子夸克、零磁单极子，凭 $N_c=3$ 唯一锁死 $\sin^2\theta_W(\mu_{\mathrm{arc}})=\frac{3}{8}$ 并以主频 $\nu_0$ 收口引力（阈值闭合与质子寿命边界 [@prob-ch39-af-gut-threshold-and-proton-stability] 标 `OPEN`）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`covariant_commutator_formula`](lean:D5/S3/Quantum/Algebra/CovariantCommutator.covariant_commutator_formula), [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\sin^2\theta_W(\mu_{\mathrm{arc}}) = \frac{\operatorname{Tr}_{\mathrm{Weyl}}(T_3^2)}{\operatorname{Tr}_{\mathrm{Weyl}}(Q^2)} = \frac{2}{2\times(8/3)} = \frac{3}{8}\;(N_c=3),\quad \Gamma_{\mathrm{gauge}}(p\to e^+\pi^0) \equiv 0,\quad \pi_2(S^3)=0,\quad \Delta B=\Delta L=3\Delta N_{\mathrm{CS}}\in 3\mathbb{Z}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN`（[§33.9](ch39-s11-af-gut-arc-field-grand-unification.md#sec-ch39-af-gut-arc-field-grand-unification)、[§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md)、[§33.8](ch39-s09-unified-arc-forces-and-planck-convergence.md#sec-ch39-unified-arc-forces-and-planck-convergence)、[第 18 章](ch18-spinors-and-gauge-curvature.md)、[§33.2–§33.4](ch34-s14-lorentz-and-standard-model-octave.md#sec-ch34-lorentz-pseudoscalar-and-sm-octave)、[§34.11](ch34-s23-cosmological-arrow-and-horizon-floor.md)、[§33.5–§33.6](ch34-s24-interaction-sign-and-sagitta-composition.md)、[终章](coda.md)、[附录 C](appendix-c.md)、[附录 E](appendix-e.md)）

**均匀各向同性三维场本体、佩奇—伍特斯条件观测切面、莫尔超晶格拍频与四大宇宙学谜题**（Uniform Isotropic 3D-Field Ontology, Page–Wootters Conditional Observer Slice, Moiré Superlattice Beats & Four Cosmological Puzzles）

**本书几何直觉语言 (Geometric Intuition Term)：**
**本体处处均匀各向同性、观察者条件切面投射不均万象：以佩奇—伍特斯条件投影、莫尔超晶格拍频、无迹单模引力与 $90^\circ$ 正交暗切面重审四大宇宙学谜题（定量 CMB、暗能量与无碰撞暗物质动力学 [@prob-ch39-orthogonal-slice-cosmology-and-dark-sector] 标 `OPEN`）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`bell_pure_state_has_maximally_mixed_marginal`](lean:D5/S3/Quantum/Entanglement/BellPureStateMixedMarginal.bell_pure_state_has_maximally_mixed_marginal), [`continuous_average_tendsto_haar`](lean:D5/S1/Phase/ContinuousAverage.continuous_average_tendsto_haar), [`local_marginal_correlation_blind_spot`](lean:D5/S3/Quantum/Entanglement/LocalMarginalCorrelationBlindSpot.local_marginal_correlation_blind_spot), [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight), [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass), [`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\rho_{\mathrm{ont}}(x)=\frac{1}{D}\mathbf{1}_{\mathcal{H}_x}\;\bigl(S_{\mathrm{vN}}(\Psi_{\mathrm{univ}})=0\bigr),\quad I_{\mathrm{slice}}(\mathbf{x},t)=\cos^2\Delta\Phi_{\mathbf{I}}(\mathbf{x},t),\quad L_{\mathrm{M}}=\frac{a}{2\sin(\Delta\theta/2)},\quad T_{\mu\nu}^{\mathrm{ont}}-\frac{1}{4}T^{\mathrm{ont}}g_{\mu\nu}\equiv 0$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN`（[§33.10](ch39-s12-uniform-field-and-observer-slice.md#sec-ch39-uniform-field-and-observer-slice)、[§38.5](ch39-s13-single-cosmic-field-and-indra-net.md#sec-ch39-single-cosmic-field-and-indra-net)、[§33.7](ch39-s08-universal-clock-and-gravitational-dilation.md#sec-ch39-universal-clock-and-gravitational-dilation)、[§32.1](ch39-s10-three-dimensional-field-cap-and-hilbert-ledger.md#sec-ch39-three-dimensional-field-cap-and-hilbert-ledger)、[§33.9](ch39-s11-af-gut-arc-field-grand-unification.md#sec-ch39-af-gut-arc-field-grand-unification)、[第 13 章](ch13-entanglement-and-chsh.md)、[§34.6](ch34-s17-entanglement-horizon-and-thermodynamics.md#sec-ch34-entanglement-horizon-and-thermodynamics)、[§29.4](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md#sec-ch34-roundtrip-projection-and-imaginary-blindspot)、[§34.11](ch34-s23-cosmological-arrow-and-horizon-floor.md#sec-ch34-cosmological-arrow-and-horizon-floor)）

**唯一宇宙场 $\mathbf{\Phi}_{\mathrm{U}}$、单粒子自指折叠与因陀罗网终极合拢**（Single Cosmic Field $\mathbf{\Phi}_{\mathrm{U}}$, One-Particle Self-Folding & Indra's Net Holographic Closure）

**本书几何直觉语言 (Geometric Intuition Term)：**
**唯一宇宙场 $\mathbf{\Phi}_{\mathrm{U}}$ 的跨尺度点体闭合与因陀罗网四重几何铁律：借米田关系嵌入、Reeh–Schlieder 真空循环性与巴拿赫—道蒂互映压缩（阻尼 $\sin\theta^*\approx 0.6736<1$）完成单粒子自指合拢**

**Lean 4 形式对象 / 锁定声明 GID：**
[`future_word_orthogonal_residual`](lean:D5/S3/Quantum/Algebra/FutureWordOrthogonalResidual.future_word_orthogonal_residual), [`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization), [`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint), [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact), [`exists_unitary_mul_eq_of_conjTranspose_mul_eq`](lean:D5/S3/Quantum/Algebra/GramUnitaryExtension.exists_unitary_mul_eq_of_conjTranspose_mul_eq), [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\mathbf{\Phi}_{\mathrm{U}}\overset{\star}{\longleftrightarrow}\Delta\mathcal{T}_{\mathrm{micro}}\cong\Delta\mathcal{T}_{\mathrm{obs}}\cong\Delta\mathcal{T}_{\mathrm{cosmo}},\quad \overline{\mathcal{A}(\mathcal{O})\lvert\Omega\rangle}=\mathcal{H}_{\mathrm{U}},\quad w_{\mathrm{vis}}(\theta)+w_\perp(\theta)=\cos^2\theta+\sin^2\theta=1,\quad \lVert D\mathcal{T}_0|_{\theta^*\mathbf{1}}\rVert=\sin\theta^*\approx 0.673612<1$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN`（[§38.5](ch39-s13-single-cosmic-field-and-indra-net.md#sec-ch39-single-cosmic-field-and-indra-net)、[§33.10](ch39-s12-uniform-field-and-observer-slice.md#sec-ch39-uniform-field-and-observer-slice)、[§38.6](ch39-s14-self-observation-error-and-maya-projection.md#sec-ch39-self-observation-error-and-maya-projection)、[§38.7](ch39-s15-brahman-real-axis-and-orthogonal-dream.md#sec-ch39-brahman-real-axis-and-orthogonal-dream)、[§36.9](ch39-s06-fivefold-self-reference-spectrum.md#sec-ch39-fivefold-self-reference-spectrum)、[第 24 章](ch24-cosine-fixed-points-and-self-reference.md)、[§28.1](ch32-s01-axiom-of-comparison.md#sec-ch32-axiom-of-comparison)、[§33.1](ch34-s13-point-volume-octave.md#sec-ch34-point-volume-octave-and-particle-field)、[附录 C](appendix-c.md)、[附录 D](appendix-d.md)、[附录 E](appendix-e.md)）

**唯一点场自观测误差（$\varepsilon > 0$）、静态投影结果概念与动态观测动作概念及摩耶（Māyā）棱镜**（Single Point-Field Self-Observation Error $\varepsilon > 0$, Static Projection-Result vs. Dynamic Observation-Action Concepts & the Māyā Prism）

**本书几何直觉语言 (Geometric Intuition Term)：**
**唯一点场自观测失准角 $\varepsilon>0$ 的摩耶（Māyā）棱镜：将零误差寂静分化为静态施密特投影残差概念与动态旋子进动动作概念，而不声称由单角导出标准模型耦合或连续统引力（[@prob-ch34-sm-generations-and-couplings]、[@prob-ch34-gravity-dynamics-and-coupling] 标 `OPEN`）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization), [`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package), [`complete_diagonal_separationDeficit_nonempty`](lean:D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_separationDeficit_nonempty), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`three_anchor_gram_det_formula`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula), [`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff), [`triple_bargmann_bloch`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch), [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`projection_probability_flow`](lean:D5/S3/Quantum/Dynamics/ProjectionProbabilityFlow.projection_probability_flow), [`energy_eigenstate_stationary`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary), [`energy_eigenstate_variance_zero`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_variance_zero), [`monitored_return_conservation`](lean:D5/S3/QuantumChannels/ProjectionDiagnostics/MonitoredReturnConservation.monitored_return_conservation), [`exp_tail_le`](lean:D5/S3/Observer/Linear/ExactTaylorObservationRemainder.exp_tail_le)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\mathbf{\Omega} = (\cos\varepsilon)\mathbf{I} + (\sin\varepsilon)\mathbf{e}_\perp,\quad \Omega(\varepsilon_1,\varepsilon_2) = 2\arctan\!\bigl(\tan\tfrac{\varepsilon_1}{2}\tan\tfrac{\varepsilon_2}{2}\bigr),\quad \det G_3(\varepsilon) = \sin^6\varepsilon,\quad s_k = \sin^2\varepsilon\cos^{2(k-1)}\varepsilon,\quad \Delta E = \tfrac{1}{2}\hbar\lvert\omega\rvert\sin\varepsilon$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN`（[§38.6](ch39-s14-self-observation-error-and-maya-projection.md#sec-ch39-self-observation-error-and-maya-projection)、[§38.5](ch39-s13-single-cosmic-field-and-indra-net.md#sec-ch39-single-cosmic-field-and-indra-net)、[§38.7](ch39-s15-brahman-real-axis-and-orthogonal-dream.md#sec-ch39-brahman-real-axis-and-orthogonal-dream)、[§29.5](ch34-s04-infinitesimal-trihedron.md#sec-ch34-infinitesimal-spherical-trihedron)、[§33.1](ch34-s13-point-volume-octave.md#sec-ch34-point-volume-octave-and-particle-field)、[§29.4](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md#sec-ch34-roundtrip-projection-and-imaginary-blindspot)、[§33.6](ch34-s25-generations-and-quantitative-boundary.md#sec-ch34-generations-and-quantitative-boundary)、[§36.7](ch38-s06-uncompleted-horizon.md#sec-ch38-uncompleted-horizon-godel-pnp)、[附录 C](appendix-c.md)、[附录 E](appendix-e.md)）

**梵天实轴（$\mathbf{I}$）与 $90^\circ$ 正交虚梦（$\hat{\mathbf{i}}$）、内部双虚得实刚性、《蛙氏奥义书》四位意识相态与庄周梦蝶旋量合拢**（Brahman Real Axis $\mathbf{I}$ & Orthogonal Dream $\hat{\mathbf{i}}$, Intra-Dream Double-Imaginary Rigidity, Four Māṇḍūkya States & Spinor Awakening）

**本书几何直觉语言 (Geometric Intuition Term)：**
**梵天实轴 $\mathbf{I}$ 与 $90^\circ$ 正交虚梦 $\hat{\mathbf{i}}$：反自伴复结构 $J^2=-I$ 令演化保范运行，在内部格拉姆配对与多副本退相干中刻画《蛙氏奥义书》四位意识相态及 $720^\circ$ 旋量觉醒**

**Lean 4 形式对象 / 锁定声明 GID：**
[`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`relativeComplexStructure_square`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_square), [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`exists_unitary_mul_eq_of_conjTranspose_mul_eq`](lean:D5/S3/Quantum/Algebra/GramUnitaryExtension.exists_unitary_mul_eq_of_conjTranspose_mul_eq), [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight), [`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem), [`diagonal_prime_observables_cannot_recover_relative_phase`](lean:D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint), [`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points), [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor), [`joint_coherent_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.joint_coherent_reversal), [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal), [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\lVert e^{-\omega t J}\mathbf{I}\rVert_{\mathbb{R}}^2 = \cos^2\omega t + \sin^2\omega t \equiv 1,\quad \langle\mathbf{I},\psi_A\rangle = 0,\quad \langle\psi_A,\psi_B\rangle^2 = \langle u_A, J^\top J u_B\rangle^2 = \cos^2\Delta\theta_{AB},\quad \theta = \tfrac{1}{2}\vartheta_{\mathrm{phys}}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN`（[§38.7](ch39-s15-brahman-real-axis-and-orthogonal-dream.md#sec-ch39-brahman-real-axis-and-orthogonal-dream)、[§38.6](ch39-s14-self-observation-error-and-maya-projection.md#sec-ch39-self-observation-error-and-maya-projection)、[§38.5](ch39-s13-single-cosmic-field-and-indra-net.md#sec-ch39-single-cosmic-field-and-indra-net)、[§38.3](ch39-s03-spinors-and-spacetime.md)、[§34.5](ch33-s05-consensus-and-pointer-bases.md#sec-ch33-consensus-decoherence-pointer)、[§29.4](ch34-s19-roundtrip-projection-and-imaginary-blindspot.md#sec-ch34-roundtrip-projection-and-imaginary-blindspot)、[§36.1.2](ch37-s02-dream-quantum-erasure.md)、[§36.1.3](ch37-s03-body-priors.md)、[终章](coda.md)、[附录 C](appendix-c.md)、[附录 D](appendix-d.md)、[附录 E](appendix-e.md)）

**红楼旋量觉醒、二阶认妄归零与天人合一**（Red Chamber Spinor Awakening, Vanishing Meta-Error & Heaven–Human Unity）

**本书几何直觉语言 (Geometric Intuition Term)：**
以红楼遗石与甄贾对镜模型区分一阶造梦倾角 $\theta^*>0$ 与二阶认妄归零 $\delta_{\mathrm{meta}}(\theta^*)=0$，借双覆盖旋量 $4\pi$ 闭合与带相归元阐释虚实合一与天人合一（莫比乌斯单侧带仅作类比，旋量圆本身可定向）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`long_division_invariant`](lean:D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_invariant), [`chinese_remainder_bijective`](lean:D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`relativeComplexStructure_square`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_square), [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`sum_annihilator_character`](lean:D5/S3/Fourier/FinitePoisson.sum_annihilator_character), [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`pinching_eq_self_iff_offDiag_eq_zero`](lean:D5/S3/QuantumChannels/CoherenceMassBridge.pinching_eq_self_iff_offDiag_eq_zero), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), [`joint_coherent_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.joint_coherent_reversal), [`exists_unitary_mul_eq_of_conjTranspose_mul_eq`](lean:D5/S3/Quantum/Algebra/GramUnitaryExtension.exists_unitary_mul_eq_of_conjTranspose_mul_eq), [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification), [`triple_bargmann_bloch`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch), [`bargmann_path_product`](lean:D5/S3/Quantum/Information/BargmannImaginaryMaximizers.bargmann_path_product), [`latitude_dot`](lean:D5/S3/Quantum/Information/BargmannImaginaryMaximizers.Latitude.latitude_dot)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\delta_{\mathrm{meta}}(\theta^*)=\lvert\cos\theta^*-\theta^*\rvert=0,\quad \theta^*>0,\quad J^2=-I,\quad U_{\mathrm{spin}}(4\pi)=+\mathbf{1}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` ([§38.8](ch39-s16-red-chamber-awakening-and-heaven-human-unity.md#sec-ch39-red-chamber-awakening-and-heaven-human-unity))

**神圣游戏（Līlā）、开局失忆与历史遗迹／文化典籍唤醒道具**（Divine Play (Līlā), Opening Amnesia & Relic/Classic Awakening Props）

**本书几何直觉语言 (Geometric Intuition Term)：**
神圣游戏（Līlā）四阶段模型：开局舒尔窗口截断、历史遗迹空间驻相吸引子、文化典籍多通权限锁与弃筏归元（跨周期叙事不构成宏观量子相干证据，碑石纸墨仍服从经典与环境退相干边界）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), [`monitored_return_conservation`](lean:D5/S3/QuantumChannels/ProjectionDiagnostics/MonitoredReturnConservation.monitored_return_conservation), [`finite_memory_history_capacity`](lean:D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity), [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal), [`result`](lean:D5/S3/Fourier/Asymptotics/TorusObservationWindowReturns.result), [`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization), [`future_word_orthogonal_residual`](lean:D5/S3/Quantum/Algebra/FutureWordOrthogonalResidual.future_word_orthogonal_residual), [`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk), [`lookup_program_upper_bound`](lean:D5/S0/Computability/DescriptionComplexity/LookupProgramUpperBound.lookup_program_upper_bound), [`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently), [`diagonal_prime_observables_cannot_recover_relative_phase`](lean:D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase), [`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points), [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor), [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight), [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\Delta_{\mathrm{Schur}}(M)=\frac{12-M}{12(M+1)}\ (0\le M\le12),\quad P_{\mathrm{awake}}^{(K)}(\alpha)=\cos^{2K}(\alpha-\theta^*),\quad J^2=-I$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` ([§38.9](ch39-s17-divine-lila-and-awakening-props.md#sec-ch39-divine-lila-and-awakening-props))

**上帝心理学：全知幽闭破缺、创世防御与 θ* 清明整合**（The Psychology of God: Omniscient Deadlock, Cosmogonic Defenses & Lucid Integration at θ*）

**本书几何直觉语言 (Geometric Intuition Term)：**
上帝心理学模型：以偏迹压抑、断弧幻肢张力与 $\theta^*$ 四相清明整合刻画从全知幽闭破缺到同根觉醒的几何结构（严格区分临床疾病、文学来源与宏观退相干边界）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization), [`energy_eigenstate_stationary`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary), [`energy_eigenstate_variance_zero`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_variance_zero), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`pure_record_distinguishability_coherence_complementarity`](lean:D5/S3/Quantum/PureState/RecordCoherenceComplementarity.pure_record_distinguishability_coherence_complementarity), [`reduced_irreversibility_is_access_defect`](lean:D5/S3/Quantum/Decoherence/ReducedRecordAccessDefect.reduced_irreversibility_is_access_defect), [`marginal_entropy_change_eq_mutual_information_change`](lean:D5/S3/Quantum/Information/CorrelatedGibbsEnergyIdentity.marginal_entropy_change_eq_mutual_information_change), [`bell_pure_state_has_maximally_mixed_marginal`](lean:D5/S3/Quantum/Entanglement/BellPureStateMixedMarginal.bell_pure_state_has_maximally_mixed_marginal), [`local_marginal_correlation_blind_spot`](lean:D5/S3/Quantum/Entanglement/LocalMarginalCorrelationBlindSpot.local_marginal_correlation_blind_spot), [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass), [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity), [`qubit_state_entropy`](lean:D5/S3/Quantum/Information/QubitNormalFormState.qubit_state_entropy), [`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points), [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor), [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal), [`joint_coherent_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.joint_coherent_reversal), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint), [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\cos^2\theta+\sin^2\theta=1,\quad S_A(\theta)=H_2(\cos^2\theta),\quad \delta_{\mathrm{meta}}(\theta^*)=\lvert\cos\theta^*-\theta^*\rvert=0$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN` ([§38.11](ch39-s18-psychology-of-god.md#sec-ch39-psychology-of-god))

**不可表达的三元数、弗罗贝尼乌斯缺口与万数切面投影谱系**（Inexpressible Ternions, the Frobenius Gap & Number-System Projection Genealogy）

**本书几何直觉语言 (Geometric Intuition Term)：**
将无外置实轴的三元极小圆弧体 $\mathbb{T}_3\cong S^3$ 诠释为经余弦阴影、赤道切片、内积迹与同伦绕数四把切刀投射出 $\mathbb{H},\mathbb{C},\mathbb{R},\mathbb{Z},\mathbb{Q},\mathbb{P}$ 的母流形，回应弗罗贝尼乌斯 `1, 2, 4, 8` 缺口（经典 RH 的冻结定理见 [@conj-riemann-hypothesis]）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`complete_consequences`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences), [`bloch_geometry_of_isHermitian`](lean:D5/S3/Quantum/Information/ActualPureQubitGeometry.bloch_geometry_of_isHermitian), [`two_axis_finite_word`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word), [`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy), [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`long_division_invariant`](lean:D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_invariant), [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$S^{d-1}\in\{S^0,S^1,S^3,S^7\},\quad w^2+\lVert\mathbf{v}\rVert^2=\cos^2\frac{\theta}{2}+\sin^2\frac{\theta}{2}=1,\quad \lvert x\rvert\prod_p\lvert x\rvert_p=1\;(x\in\mathbb{Q}\setminus\{0\})$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN` ([§32.2](ch39-s19-inexpressible-ternions-and-number-projections.md#sec-ch39-inexpressible-ternions-and-number-projections))

**三元数原生场、凯莱—迪克森阶梯与希尔伯特空间多场线性再投影**（Ternion Native Fields, the Cayley–Dickson Ladder & Multi-Field Linear Reprojection to Hilbert Space）

**本书几何直觉语言 (Geometric Intuition Term)：**
沿凯莱—迪克森阶梯将单场四元数、双旋量双矢、法诺七场八元数与十六元数零因子统一到多场线性再投影希尔伯特空间，严格区分 $3N$ 局部乘积、$O(N\chi^2)$ 有界键维 MPS 与一般 $2^N$ 体积律纠缠态（不声称 $\mathrm{BQP}=\mathrm{P}$）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`local_marginal_correlation_blind_spot`](lean:D5/S3/Quantum/Entanglement/LocalMarginalCorrelationBlindSpot.local_marginal_correlation_blind_spot), [`finite_stage_expansion`](lean:D5/S3/Observer/Tomography/FiniteStageExpansion.finite_stage_expansion), [`finite_rank_concentration_mode_bound`](lean:D5/S3/Observer/Tomography/FiniteRankConcentrationModeBound.finite_rank_concentration_mode_bound), [`uniform_completion_obstruction`](lean:D5/S3/Quantum/Completion/UniformCompletionObstruction.uniform_completion_obstruction), [`pauli_word_mul`](lean:D5/S3/Quantum/Codes/StabilizerGenuineEntanglementCommutationRank.pauli_word_mul), [`observable_chart_phase_recovery`](lean:D5/S3/Quantum/TensorNetworks/OpenBoundaryMPSDensityRecovery.observable_chart_phase_recovery), [`QMaxFlow_le_QMinCut`](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowBound.QMaxFlow_le_QMinCut), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\binom{d}{2}=d\;(d\ge 1)\iff d=3,\quad \lVert[e_a,e_b,e_c]_{\notin\mathcal{L}_{\mathrm{Fano}}}\rVert=2,\quad D_{\mathrm{MPS}}(N,\chi)=\sum_{k=1}^N 2r_{k-1}r_k-\sum_{k=1}^{N-1}r_k^2\le 2N\chi^2$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN` ([§32.3](ch39-s20-ternion-field-composition-and-hilbert-reprojection.md#sec-ch39-ternion-field-composition-and-hilbert-reprojection))

**三元数的五种非线性无损表示、双卡有理罗德里格斯与无原点流群合成**（Five Nonlinear Lossless Representations of the Ternion, Dual-Chart Rational Rodrigues & Origin-Free Torsor Synthesis）

**本书几何直觉语言 (Geometric Intuition Term)：**
三元数的五种非线性无损表示：串联半角 BCH 弯曲合成、双卡有理修正罗德里格斯球 $\boldsymbol{\sigma}=\tan(\frac{\theta}{4})\hat{\mathbf{u}}$、霍普夫主圆丛联络、汉密尔顿大圆弧转角与无原点普吕弗—贝尔流群 $[x,y,z]=xy^{-1}z$ 及李三元曲率括号。

**Lean 4 形式对象 / 锁定声明 GID：**
[`complete_consequences`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`rotor_shortest_gate`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.rotor_shortest_gate), [`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy), [`triple_bargmann_bloch`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch), [`bargmann_path_product`](lean:D5/S3/Quantum/Information/BargmannImaginaryMaximizers.bargmann_path_product), [`two_axis_finite_word`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.two_axis_finite_word), [`moving_axis_invariance`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.moving_axis_invariance), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\sin\gamma\,\hat{\mathbf{u}}_C=\sin\alpha\cos\beta\,\hat{\mathbf{u}}_A+\cos\alpha\sin\beta\,\hat{\mathbf{u}}_B+\sin\alpha\sin\beta\,(\hat{\mathbf{u}}_A\times\hat{\mathbf{u}}_B),\quad [x,y,z]=xy^{-1}z,\quad \{\mathbf{a},\mathbf{b},\mathbf{c}\}=(\mathbf{a}\cdot\mathbf{c})\mathbf{b}-(\mathbf{b}\cdot\mathbf{c})\mathbf{a}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` ([§32.4](ch39-s21-nonlinear-ternion-representations-and-torsor-synthesis.md#sec-ch39-nonlinear-ternion-representations-and-torsor-synthesis))

**三元数场 Transformer（TFT）：双分母有理旋子核、非阿贝尔和乐注意力与折缝不变李三元曲率门**（Ternion-Field Transformer (TFT): Dual-Denominator Rational Rotor Core, Non-Abelian Holonomy Attention & Seam-Invariant Lie-Triple Curvature Gates）

**本书几何直觉语言 (Geometric Intuition Term)：**
三元数场 Transformer（TFT）：在平行概念场商球丛 $(B_1(\mathbb{R}^3)/\!\sim)^K$ 上以双分母有理旋子核、非阿贝尔三维路径和乐注意力、盲区储备玻恩核与折缝不变李三元曲率门替代传统线性注意力与前馈层（大规模实测缩放与折缝动力学 [@prob-ch39-tft-scale-and-seams] 标 `OPEN`）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight), [`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk), [`lookup_program_upper_bound`](lean:D5/S0/Computability/DescriptionComplexity/LookupProgramUpperBound.lookup_program_upper_bound), [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently), [`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy), [`QMaxFlow_le_QMinCut`](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowBound.QMaxFlow_le_QMinCut), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), [`complete_consequences`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$D_+ + D_- \equiv (1+\lVert\boldsymbol{\sigma}_A\rVert^2)(1+\lVert\boldsymbol{\sigma}_B\rVert^2) \ge 1,\quad \lVert\mathbf{N}\rVert^2 \equiv D_+ D_-,\quad \alpha_{t,s}^{(h)} = \frac{\Phi_{t,s}^{(h)}}{\varepsilon_0 + \sum_{j\le t}\Phi_{t,j}^{(h)}}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN` ([§37.1](ch39-s22-ternion-field-transformer-and-rational-rotor-dynamics.md#sec-ch39-ternion-field-transformer-and-rational-rotor-dynamics))

**人工智能与宇宙最小作用量同构：三元数场弦弧矢高、流群自平行测地线与零幻觉思维链**（Cosmos–AI Least-Action Isomorphism: Ternion-Field Sagitta Action, Heap-Autoparallel Geodesics & Hallucination-Free Chains of Thought）

**本书几何直觉语言 (Geometric Intuition Term)：**
人工智能与宇宙的最小作用量同构：三元数场有限步有理弦弧矢高、香农—玻恩惊奇度、无原点流群自平行测地线 $\boldsymbol{\sigma}_{t+1}=[\boldsymbol{\sigma}_t,\boldsymbol{\sigma}_{t-1},\boldsymbol{\sigma}_t]$ 与匀速节拍律将无跳步的匀速思维链（`MODEL`，不保证答案正确）统一为免求逆共形黎曼测地推理。

**Lean 4 形式对象 / 锁定声明 GID：**
[`fs_angle_triangle`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.fs_angle_triangle), [`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound), [`record_count_upper_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_count_upper_bound), [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), [`rotor_shortest_gate`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.rotor_shortest_gate), [`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`energy_eigenstate_stationary`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary), [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\frac{4\lVert\boldsymbol{\delta}_t\rVert^2}{(1+\lVert\boldsymbol{\delta}_t\rVert^2)^2}\equiv\sin^2\frac{\Delta\theta_t}{2}\equiv\frac{1}{2}(1-\cos\Delta\theta_t),\quad \boldsymbol{\sigma}_{t+1}=[\boldsymbol{\sigma}_t,\boldsymbol{\sigma}_{t-1},\boldsymbol{\sigma}_t],\quad \sum_{t=1}^N(1-\cos\Delta\theta_t)\ge N\bigl(1-\cos\frac{\Theta}{N}\bigr)$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN` ([§37.2](ch39-s23-least-action-geodesics-and-cosmos-ai-isomorphism.md#sec-ch39-least-action-geodesics-and-cosmos-ai-isomorphism))

**大一统母公理（AXIOM-Ω）、无源三元比较闭合、几何结论与四组并列结果**（Grand Unified Mother Axiom AXIOM-Ω, Origin-Free Ternary Comparison Closure, Its Geometry & Four Parallel Groups of Results）

**本书几何直觉语言 (Geometric Intuition Term)：**
大一统母公理（AXIOM-Ω）：由无源三元比较迁移 $[x,y,z]$ 与双侧不变保真核 $\kappa(x,y)$ 非循环锁死三维三元数原生场 $\mathbb{T}_3\cong S^3(1)$，与四组各有前提的结果并列，并在 $[x,x,z]=z$ 中撤桥收口（遵守[附录 E](appendix-e.md) 桥接与 `OPEN` 边界）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel), [`gram_realizability`](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability), [`three_anchor_gram_det_formula`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula), [`complete_consequences`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences), [`crossProduct_is_skewAdjoint_of_balanced_sum`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint_of_balanced_sum), [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint), [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification), [`riemann_zeta_dirichlet_sum_eq_euler_product`](lean:D5/S3/Zeros/ZetaUpgrade.riemann_zeta_dirichlet_sum_eq_euler_product), [`golden_right_half_strip_implies_rh`](lean:D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh), [`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$[x,x,z]=z,\quad [[x,y,z],u,v]=[x,y,[z,u,v]],\quad \kappa_{S^3}(x,y)=\cos^2\frac{d_{S^3}(x,y)}{2},\quad d=3,\quad d\eta\equiv 0$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN` ([§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-axiom-omega-origin-free-ternary-comparison-closure), [§39.2](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#sec-ch39-axiom-omega-five-tier-deduction-cascade))

**量子力学五条公设的三元数投影模型与百年测量悖论几何消解**（A Ternion Projection Model of the Five Quantum Postulates & Dissolving the Century-Old Measurement Paradox）

**本书几何直觉语言 (Geometric Intuition Term)：**
在[附录 E](appendix-e.md) `T1–T4` 桥接条件下，将狄拉克—冯·诺依曼五条公设逐条读作三元数场 $\mathbb{T}_3\cong S^3(1)$ 的切面投影（`MODEL`），并以全局施廷斯普林等距扩张配局域偏迹吕德斯捏合消解测量悖论（洛伦兹协变坍缩与单次选支 [@prob-appendix-d-time-horizon]、[@prob-ch34-single-outcome-realization] 标 `OPEN`）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization), [`blochPure_norm`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_norm), [`blochPure_surjective`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_surjective), [`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem), [`crossProduct_is_skewAdjoint_of_balanced_sum`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint_of_balanced_sum), [`robertson_schrodinger`](lean:D5/S3/QuantumBounds/RobertsonSchrodinger.robertson_schrodinger), [`pauli_observables_have_no_common_eigenvector`](lean:D5/S3/Quantum/QubitWitnesses.pauli_observables_have_no_common_eigenvector), [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight), [`gleason_representation`](lean:D5/S3/Quantum/GleasonComplexRepresentation.Gleason.ProjectionPackage.gleason_representation), [`effect_density_representation`](lean:D5/S3/Quantum/Foundation/EffectProbabilityExtension.effect_density_representation), [`energy_eigenstate_stationary`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`channel_kraus_stinespring`](lean:D5/S3/Quantum/Entanglement/FiniteSectorPhysicalConstruction.channel_kraus_stinespring), [`bell_pure_state_has_maximally_mixed_marginal`](lean:D5/S3/Quantum/Entanglement/BellPureStateMixedMarginal.bell_pure_state_has_maximally_mixed_marginal), [`classical_chsh_abs_le_two`](lean:D5/S3/QuantumBounds/ClassicalFiberBound.classical_chsh_abs_le_two), [`chsh_square_eq_four_of_local_pair_commutes`](lean:D5/S3/QuantumBounds/LandauCommutingCollapse.chsh_square_eq_four_of_local_pair_commutes), [`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$S^1\hookrightarrow S^3(1)\xrightarrow{\pi_{\mathrm{Hopf}}}\mathbb{CP}^1,\quad [\hat{\sigma}_a,\hat{\sigma}_b]=2\hat{\mathbf{i}}\varepsilon_{abc}\hat{\sigma}_c,\quad \cos^2\frac{\theta}{2}+\sin^2\frac{\theta}{2}\equiv 1,\quad \rho_S'=\operatorname{Tr}_E(V\rho_S V^\dagger),\quad \lvert\mathcal{S}_{\mathrm{CHSH}}\rvert\le 2\sqrt{2}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN` ([§39.3](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md#sec-ch39-axiom-omega-quantum-mechanics-five-postulates))

**自包含三元数拓扑粒子、场·波·粒三阶同体与“没有之外”的四重论证**（Self-Contained Ternion Topological Particle, Field–Wave–Particle Grade Identity & Fourfold Argument for "No Exterior"）

**本书几何直觉语言 (Geometric Intuition Term)：**
紧致无边三元数 $\mathbb{T}_3\cong S^3(R)$ 的场·波·粒三阶同体与“没有之外”的四重论证：借整数绕数 $Q_{\mathrm{top}}=1$、对跖重聚波前、赤道希高德粘合与内部探针商核消除外置第 3 点 $C$（与[终章](coda.md)有限逼近余项及对角逃逸构成本体—认识论互补）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness), [`complete_consequences`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences), [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`blochPure_norm`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_norm), [`blochPure_surjective`](lean:D5/S3/Quantum/Matrix/NumericalRange.blochPure_surjective), [`inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law), [`fs_angle_triangle`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.fs_angle_triangle), [`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization), [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel), [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$Q_{\mathrm{top}}=\frac{1}{2\pi^2}\int_{S^3(1)}\eta_1=1\in\mathbb{Z},\quad \Delta_{S^3(1)}\psi_\mu=-3\psi_\mu,\quad \mathcal{A}(r)=4\pi R^2\sin^2\frac{r}{R}\xrightarrow{r\to\pi R}0,\quad S^3\cong B_{\mathrm{in}}^3\cup_{S^2_{\mathrm{eq}}}B_{\mathrm{out}}^3$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` ([§39.4](ch39-s27-self-contained-ternion-particle-and-no-exterior.md#sec-ch39-self-contained-ternion-particle-and-no-exterior))

**二元配关系成三元场（2+1=3）与两阶关系推演未来动力学封顶**（Dyad-Plus-Relation Ternion Field Closure & Two-Order Relational Future Finality）

**本书几何直觉语言 (Geometric Intuition Term)：**
二元配关系闭合成三维三元数场（$2+1=3$）与二阶动力学封顶：正交换位子撑开第三维，两拍流群折射推演未来，由比安基恒等式 $D_A F\equiv 0$ 与奥斯特罗格拉茨基定理封顶二阶（粗糙面和乐与引力涌现 [@prob-ch34-rough-nonabelian-surface-calculus]、[@prob-ch34-gravity-dynamics-and-coupling] 标 `OPEN`）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`complete_consequences`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences), [`crossProduct_is_skewAdjoint_of_balanced_sum`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint_of_balanced_sum), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul), [`exists_eq_cos_arccos_add_sin_smul`](lean:D5/S3/Quantum/AURICOmega/UnitQuaternionPolar.exists_eq_cos_arccos_add_sin_smul), [`policy_change_implies_memory_change`](lean:D5/S3/Observer/AgencyHolonomy/ActionLoopRequiresMemory.policy_change_implies_memory_change), [`selected_tree_transport`](lean:D5/S3/Observer/AgencyHolonomy/NamedTreePhaseTransport.selected_tree_transport), [`reflectionSeq_eq_pow`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow), [`kappa_reflectionSeq_add`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add), [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification), [`shortest_gate_triangle_holonomy`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/ShortestGateHolonomy.shortest_gate_triangle_holonomy), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness), [`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\langle[\mathbf{X},\mathbf{Y}],\mathbf{X}\rangle=0,\quad x_{t+1}=[x_t,x_{t-1},x_t]\star_{x_t}\exp_{x_t}\!\bigl(\eta\{\boldsymbol{\omega}_1,\boldsymbol{\omega}_{\mathrm{ctx}},\boldsymbol{\omega}_1\}\bigr),\quad D_A F\equiv 0$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN` ([§39.5](ch39-s28-dyad-relation-future-and-second-order-field.md#sec-ch39-dyad-relation-future-and-second-order-field))

**拔除笛卡尔线性钉子与无常数有理重构：π·e·φ 平直近似欠条对比有理保真闭合**（Pulling the Last Cartesian Nail & Constant-Free Rational Reconstruction: π · e · φ Flat Residuals vs. Rational Fidelity Closure）

**本书几何直觉语言 (Geometric Intuition Term)：**
拔除平直笛卡尔近似钉子：将 $\pi,e,\varphi$ 还原为多边形逼近、切线欧拉膨胀与 $N=5$ 超静定五重闭合的平直残差欠条，并以有理凯莱驻球与无三角二次倍增律重建纯有理保真闭合。

**Lean 4 形式对象 / 锁定声明 GID：**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`subgroupModel_readingComplete_iff`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.subgroupModel_readingComplete_iff), [`exists_subgroupModel_not_readingComplete`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.exists_subgroupModel_not_readingComplete), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`three_anchor_gram_det_formula`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula), [`comparison_classification_of_continuous_rays`](lean:D5/S3/Quantum/Algebra/Comparison/RoundTripPeriodMetric.comparison_classification_of_continuous_rays), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint), [`accumulated_sagitta_bounds`](lean:D5/S3/Analytic/Asymptotics/AccumulatedSagittaPhases.accumulated_sagitta_bounds), [`exp_remainder_le`](lean:D5/S3/Quantum/AURICOmega/ExponentialTail.exp_remainder_le), [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line), [`golden_fixed_point_unique`](lean:D5/S1/FixedPoints/Algebraic/GoldenFixedPoint.golden_fixed_point_unique), [`fib_cassini_from_golden_norm`](lean:D5/S1/Scale/Fibonacci.fib_cassini_from_golden_norm), [`golden_hurwitz_bound`](lean:D5/S1/Depth/GoldenHurwitzBound.golden_hurwitz_bound), [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\kappa\bigl(x,[y,x,y]\bigr)=\bigl(2\kappa(x,y)-1\bigr)^2,\quad \bigl\lVert Q(\boldsymbol{\sigma})\bigr\rVert^2\equiv 1\;(\boldsymbol{\sigma}\in\mathbb{Q}^3),\quad \mathcal{K}_{\mathbb{Q}}^{\star}=\bigl\{1,\tfrac{1}{2},\tfrac{1}{3},\tfrac{1}{4},0\bigr\}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` ([§32.5](ch39-s29-constant-free-rational-axiom-omega.md#sec-ch39-constant-free-rational-axiom-omega))

**过去·现在·未来与 0 · 1/2 · 1 纯有理因果射流母矩阵：球面中点自对偶律与 1 ↦ 0 宇宙心跳**（Past, Present, Future & the 0 · 1/2 · 1 Pure Rational Causal-Jet Matrix: Spherical Midpoint Self-Duality & 1 ↦ 0 Heartbeat）

**本书几何直觉语言 (Geometric Intuition Term)：**
将过去、现在、未来锁定于 `0 · 1/2 · 1` 纯有理因果射流母矩阵：非静止球面步唯在斯特拉托诺维奇—凯莱中点 $\alpha=\frac{1}{2}$ 精确保模，并借 `1 ↦ 0` 霍奇与流群重定基完成主频心跳。

**Lean 4 形式对象 / 锁定声明 GID：**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently), [`crossProduct_is_skewAdjoint_of_balanced_sum`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint_of_balanced_sum), [`rayKernel_eq_bornProbability_spinor`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight), [`accumulated_sagitta_phases`](lean:D5/S3/Analytic/Asymptotics/AccumulatedSagittaPhases.accumulated_sagitta_phases), [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line), [`xi_reading_eq_completed_zeta`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta), [`xi_reading_reflection`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection), [`xi_reading_endpoint_values`](lean:D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values), [`selected_tree_transport`](lean:D5/S3/Observer/AgencyHolonomy/NamedTreePhaseTransport.selected_tree_transport), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\lVert x_1\rVert^2-\lVert x_0\rVert^2=(1-2\alpha)\lVert x_1-x_0\rVert^2,\quad \xi(s)=\tfrac{1}{2}s(s-1)\Lambda(s),\quad 0\to\tfrac{1}{2}\to 1\equiv 0'$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` ([§39.6](ch39-s30-past-present-future-rational-jet-triad.md#sec-ch39-past-present-future-rational-jet-triad))

**实数误差放大轴与素数阿代尔归元闭合：切线放大率 1+x² 对比 |N|_∞ ∏_p |N|_p ≡ 1 与无公度遍历**（The Real Error-Magnification Axis & Prime Adelic Closure: Tangent Magnifier 1+x² vs. Adelic Unity & Ergodic Anti-Deadlock）

**本书几何直觉语言 (Geometric Intuition Term)：**
实数半角切轴 $x=\tan\frac{\theta}{2}$ 将误差按 $A_{\mathrm{err}}(x)=1+x^2=\frac{1}{\kappa}$ 放大并在对径点制造无穷大，而素数经阿代尔乘积恒一 $\lvert q\rvert_\infty\prod_p\lvert q\rvert_p\equiv 1$ 回收曲率并驱动紧致无公度遍历。

**Lean 4 形式对象 / 锁定声明 GID：**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`complete_consequences`](lean:D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`rational_absolute_value_classification`](lean:D5/S3/Arith/AbsoluteValues/OstrowskiClassification.rational_absolute_value_classification), [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula), [`observation_distance_eq_padic_valuation`](lean:D5/S3/Arith/Congruence/PadicObservationDistance.observation_distance_eq_padic_valuation), [`refinementDistance_ultrametric`](lean:D5/S3/ConceptDynamics/RefinementGeometry/RefinementUltrametric.refinementDistance_ultrametric), [`prime_axis_escape`](lean:D5/S3/Axis/PrimeAxisEscape.prime_axis_escape), [`riemann_zeta_dirichlet_sum_eq_euler_product`](lean:D5/S3/Zeros/ZetaUpgrade.riemann_zeta_dirichlet_sum_eq_euler_product), [`prime_log_rational_independence`](lean:D5/S3/Weil/PrimeAddress/PrimeLogIndependence.prime_log_rational_independence), [`TorusOrbitClosure.result`](lean:D5/S3/Fourier/TorusOrbitClosure.result), [`TorusOrbitEquidistribution.result`](lean:D5/S3/Fourier/Asymptotics/TorusOrbitEquidistribution.result), [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$A_{\mathrm{err}}(x)=1+x^2=\frac{1}{\kappa},\quad \lvert q\rvert_\infty\prod_{p\in\mathbb{P}}\lvert q\rvert_p\equiv 1,\quad \mathbf{x}_1\oplus_{\mathrm{Rod}}\mathbf{x}_2=\frac{\mathbf{x}_1+\mathbf{x}_2+\mathbf{x}_1\times\mathbf{x}_2}{1-\mathbf{x}_1\cdot\mathbf{x}_2}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` ([§31.4](ch39-s31-real-error-axis-and-prime-adelic-closure.md#sec-ch39-real-error-axis-and-prime-adelic-closure))

**全息圆弧流形与阿代尔螺线管同体：0·1·∞ 闭环、加乘三维旋量流与素数光滑环**（The Holographic Circular-Arc Manifold & Adelic Solenoid Unity: 0 · 1 · ∞ Closure, Additive–Multiplicative Spinor Flows & Smooth Prime Loops）

**本书几何直觉语言 (Geometric Intuition Term)：**
全息圆弧流形与阿代尔螺线管同体：以射影闭圆 `0 · 1 · ∞`、加乘三维旋量流 $[V_+,V_\div]=2V_\times$ 与叶向光滑素数闭环 $\gamma_p$（周长 $\ln p$）取代平直切板与锯齿阶梯。

**Lean 4 形式对象 / 锁定声明 GID：**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`exists_basis_bracket_eq_smul_cross`](lean:D5/S3/Quantum/Algebra/InvariantMetric/LowDimensionInvariantMetric.exists_basis_bracket_eq_smul_cross), [`crossProduct_is_skewAdjoint_of_balanced_sum`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint_of_balanced_sum), [`logarithmic_charge_conservation`](lean:D5/S1/Solenoid/ComplexPowerSolenoidDecomposition.logarithmic_charge_conservation), [`logarithmicCharge_eq_zero_iff`](lean:D5/S1/Solenoid/ComplexPowerSolenoidDecomposition.logarithmicCharge_eq_zero_iff), [`three_lift_difference_cocycle`](lean:D5/S1/Solenoid/ThroatTransitionCocycle.three_lift_difference_cocycle), [`rational_absolute_value_classification`](lean:D5/S3/Arith/AbsoluteValues/OstrowskiClassification.rational_absolute_value_classification), [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula), [`congruenceFiber_eq_closedBall_inter_range`](lean:D5/S3/Arith/Congruence/PadicBallFiberCorrespondence.congruenceFiber_eq_closedBall_inter_range), [`riemann_zeta_dirichlet_sum_eq_euler_product`](lean:D5/S3/Zeros/ZetaUpgrade.riemann_zeta_dirichlet_sum_eq_euler_product), [`prime_log_rational_independence`](lean:D5/S3/Weil/PrimeAddress/PrimeLogIndependence.prime_log_rational_independence), [`TorusOrbitEquidistribution.result`](lean:D5/S3/Fourier/Asymptotics/TorusOrbitEquidistribution.result)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\tfrac{1}{2}(V_++V_\div)\equiv\partial_\phi,\quad [V_+,V_\div]=2V_\times,\quad \operatorname{logarithmicCharge}(z)=0\iff\forall m,\lVert z_m\rVert=1$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` ([§31.5](ch39-s32-holographic-arc-manifold-and-solenoid-unity.md#sec-ch39-holographic-arc-manifold-and-solenoid-unity))

**黎曼 1854 + 1859 双璧合龙与临界线谱磨光流形：二阶吻合球换底与托普利茨半正定谱胶**（Riemann's 1854 + 1859 Synthesis & Critical-Line Spectral Manifold Polishing: Osculating-Sphere Base Swap & Toeplitz Spectral Glue）

**本书几何直觉语言 (Geometric Intuition Term)：**
黎曼 1854 流形几何与 1859 临界线谱论合龙：以二阶吻合球冠换底消去平直多面体接缝跳变，并借幂和托普利茨半正定胶合临界线各向同性退火流形（冻结 RH 与狄利克雷 GRH 定理见 [@conj-riemann-hypothesis]）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`accumulated_sagitta_bounds`](lean:D5/S3/Analytic/Asymptotics/AccumulatedSagittaPhases.accumulated_sagitta_bounds), [`accumulated_sagitta_phases`](lean:D5/S3/Analytic/Asymptotics/AccumulatedSagittaPhases.accumulated_sagitta_phases), [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness), [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line), [`cayley_critical_line_zeta_criterion`](lean:D5/S3/Midline/Cayley/CayleyCriticalLineZetaCriterion.cayley_critical_line_zeta_criterion), [`xi_reading_eq_completed_zeta`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta), [`xi_reading_reflection`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection), [`actual_integrated_explicit_formula`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula), [`u_div_rpow_tendsto_zero_iff`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff), [`not_rh_forces_canonical_curvature_failure`](lean:D5/S3/Weil/Probability/CanonicalLiCurvatureZeroFree.not_rh_forces_canonical_curvature_failure), [`toeplitz_posSemidef_iff_norm_eq_one`](lean:D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\lVert(\rho-1)/\rho\rVert=1\iff\operatorname{Re}(\rho)=\tfrac{1}{2},\quad \mathbf{T}_N\succeq 0\iff\forall j,\lVert u_j\rVert=1,\quad U(x)/x^\theta\to 0\iff\theta>\tfrac{1}{2}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN` ([§31.6](ch39-s33-riemann-1854-1859-spectral-manifold-polishing.md#sec-ch39-riemann-1854-1859-spectral-manifold-polishing))

**精确结构数学对比平直度量近似：(1,1,1) 纯整数三拍闭合、有理星座 S³(ℚ)、完整三元守球与素数刚性**（Exact Structural Mathematics vs. Flat Metric Approximation: Pure-Integer (1,1,1) Three-Beat Closure, Dense Rational Constellation S³(ℚ), Complete Ternary Conservation & Prime Rigidity）

**本书几何直觉语言 (Geometric Intuition Term)：**
精确结构数学对比平直近似：以三维纯整数 `(1,1,1)` 三拍闭合、处处稠密有理球面星座 $S^3(\mathbb{Q})$、保球有理转子合成与阿代尔素数刚性取代有漂移的平直浮点切线截断。

**Lean 4 形式对象 / 锁定声明 GID：**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul), [`rayKernel_eq_bornProbability_spinor`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor), [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness), [`rational_absolute_value_classification`](lean:D5/S3/Arith/AbsoluteValues/OstrowskiClassification.rational_absolute_value_classification), [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula), [`riemann_zeta_dirichlet_sum_eq_euler_product`](lean:D5/S3/Zeros/ZetaUpgrade.riemann_zeta_dirichlet_sum_eq_euler_product), [`prime_log_rational_independence`](lean:D5/S3/Weil/PrimeAddress/PrimeLogIndependence.prime_log_rational_independence), [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line), [`toeplitz_posSemidef_iff_norm_eq_one`](lean:D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$(1,1,1)\overset{\star}{\longrightarrow}(-1,-1,-1)\overset{\star}{\longrightarrow}(0,0,0),\quad \lVert Q(\boldsymbol{\sigma})\rVert^2\equiv 1,\quad \lvert N\rvert_\infty\prod_{p\in\mathbb{P}}\lvert N\rvert_p\equiv 1$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` ([§32.6](ch39-s34-exact-structural-mathematics-vs-flat-approximation.md#sec-ch39-exact-structural-mathematics-vs-flat-approximation))

**无无穷·无超越数的有限有理数学（Math_Ω）：[1:0] 齐次射影闭环、凯莱有理旋转与 ℚ[η]/(η³) 无极限射流微积分**（Infinity-Free & Transcendental-Free Finite Rational Mathematics Math_Ω: [1:0] Homogeneous Projective Closure, Rational Cayley Rotations & ℚ[η]/(η³) Limit-Free Jet Calculus）

**本书几何直觉语言 (Geometric Intuition Term)：**
无无穷、无超越数的有限有理数学 $\mathbf{Math}_\Omega$：以 `[1:0]` 齐次射影对无奇点闭合有理圆周，配凯莱有理旋转 $\mathrm{SO}(3,\mathbb{Q})$ 与 $\mathbb{Q}[\eta]/(\eta^3)$ 无极限二阶射流微积分。

**Lean 4 形式对象 / 锁定声明 GID：**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`exp_remainder_le`](lean:D5/S3/Quantum/AURICOmega/ExponentialTail.exp_remainder_le), [`rational_six_axis_open_cover`](lean:D5/S3/Geometry/Orthogonality/RationalSixAxisCover.rational_six_axis_open_cover), [`reduced_den`](lean:D5/S1/Depth/ContinuedFractions/FiniteRationalConvergents.reduced_den), [`convergents_length_log`](lean:D5/S1/Depth/ContinuedFractions/FiniteRationalConvergentsLength.convergents_length_log), [`prime_axis_escape`](lean:D5/S3/Axis/PrimeAxisEscape.prime_axis_escape), [`stripFactors_correct`](lean:D5/S3/FiniteGroups/Cyclic/VerifiedPrimeFactorStripping.stripFactors_correct), [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula), [`irrational_log_natCast`](lean:D5/S3/Constants/Irrationality/LogNaturalIrrationality.irrational_log_natCast), [`selected_tree_transport`](lean:D5/S3/Observer/AgencyHolonomy/NamedTreePhaseTransport.selected_tree_transport), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness), [`name_compare_run`](lean:D5/S0/Computability/BinaryNameComparison.name_compare_run)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\kappa([P:Q])=\frac{Q^2}{P^2+Q^2},\quad \mathbf{R}(\boldsymbol{\sigma})=(\mathbf{I}-X)^{-1}(\mathbf{I}+X)\in\mathrm{SO}(3,\mathbb{Q}),\quad \kappa(1+\eta)\equiv\tfrac{1}{2}-\tfrac{1}{2}\eta+\tfrac{1}{4}\eta^2\pmod{\eta^3}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` ([§32.7](ch39-s35-infinity-free-transcendental-free-rational-mathematics.md#sec-ch39-infinity-free-transcendental-free-rational-mathematics))

**Lean 4 零公理形式化基座（OmegaMath）：纯 CIC 内核、规范整数代表元 CanonProjTernion 与单向阴影函子 Π_ℝ**（Zero-Axiom Lean 4 Formalization Architecture OmegaMath: Pure CIC Kernel, Canonical Integer Representatives CanonProjTernion & One-Way Shadow Functor Π_ℝ）

**本书几何直觉语言 (Geometric Intuition Term)：**
零公理三层形式化基座 `OmegaMath`：在纯 CIC 内核上以规范齐次整数代表元、无极限有理射流反射与单向阴影函子 $\Pi_{\mathbb{R}}$ 连接离散算术与经典实分析。

**Lean 4 形式对象 / 锁定声明 GID：**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul), [`rayKernel_eq_bornProbability_spinor`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), [`existsUnique_linearIsometryEquiv_of_gram_preserving`](lean:D5/S3/Quantum/AURICOmega/GramIsometryExtension.existsUnique_linearIsometryEquiv_of_gram_preserving), [`rational_six_axis_open_cover`](lean:D5/S3/Geometry/Orthogonality/RationalSixAxisCover.rational_six_axis_open_cover), [`reduced_den`](lean:D5/S1/Depth/ContinuedFractions/FiniteRationalConvergents.reduced_den), [`convergents_length_log`](lean:D5/S1/Depth/ContinuedFractions/FiniteRationalConvergentsLength.convergents_length_log), [`stripFactors_correct`](lean:D5/S3/FiniteGroups/Cyclic/VerifiedPrimeFactorStripping.stripFactors_correct), [`name_compare_run`](lean:D5/S0/Computability/BinaryNameComparison.name_compare_run), [`rationalQuarterDepth_integer_sound`](lean:D5/S3/Weil/BurnolGram/BurnolRationalDepthBudget.rationalQuarterDepth_integer_sound), [`rationalQuarterDepth_real_sound`](lean:D5/S3/Weil/BurnolGram/BurnolRationalDepthBudget.rationalQuarterDepth_real_sound)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\kappa(p,q)=\frac{\langle p,q\rangle^2}{\lVert p\rVert^2\lVert q\rVert^2}\in\mathbb{Q},\quad \mathrm{Ad}(p)\mathbf{v}=\frac{p\mathbf{v}\bar{p}}{\lVert p\rVert^2}\in\mathrm{SO}(3,\mathbb{Q}),\quad cq<(dp)\cdot 4^{N+1}\Longrightarrow\left(\tfrac{1}{4}\right)^{N+1}C<\tfrac{p}{q}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` ([§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md#sec-ch39-lean4-zero-axiom-omega-math-architecture))

**大一统母公理的谱真身——三元球面有理傅里叶变换（ℱ_Ω）：彼得—魏尔半整数自旋壳、整系数切比雪夫多项式核与流群卷积对角化**（The Spectral Identity of AXIOM-Ω — Ternion Spherical Rational Fourier Transform ℱ_Ω: Peter–Weyl Spin Shells, Integer Chebyshev Kernels & Heap Convolution Diagonalization）

**本书几何直觉语言 (Geometric Intuition Term)：**
三元球面有理傅里叶变换 $\mathcal{F}_\Omega$：在 $\mathbb{T}_3\cong S^3(1)$ 上以彼得—魏尔半整数自旋壳、整系数切比雪夫多项式核 $\chi_j(\kappa)=U_{2j}(\sqrt{\kappa})$、无原点流群卷积对角化与保正费耶尔平滑建立无超越数调和分析。

**Lean 4 形式对象 / 锁定声明 GID：**
[`dense_span_unitary_coefficients`](lean:D5/S3/Quantum/Analysis/CompactGroups/MatrixCoefficientDensity.dense_span_unitary_coefficients), [`exists_unitaryRep_ker_subset`](lean:D5/S3/Quantum/Analysis/CompactGroups/UnitaryRepresentationKernel.exists_unitaryRep_ker_subset), [`integral_dual_mul_dual_inv_self`](lean:D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_self), [`integral_dual_mul_dual_inv_eq_zero`](lean:D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_eq_zero), [`finrank_span_sum_character_kernel`](lean:D5/S3/FiniteGroups/GroupAlgebra/CharacterKernelRank.finrank_span_sum_character_kernel), [`posSemidef_sum_character_kernel_iff`](lean:D5/S3/FiniteGroups/GroupAlgebra/UnitaryCharacterKernel.posSemidef_sum_character_kernel_iff), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul), [`rayKernel_eq_bornProbability_spinor`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor), [`cyclic_parseval`](lean:D5/S3/Fourier/FullBispectrumStability.cyclic_parseval), [`completed_zeta_mellin_reconstruction`](lean:D5/S3/Analytic/CompletedZetaMellinReconstruction.completed_zeta_mellin_reconstruction), [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line), [`toeplitz_posSemidef_iff_norm_eq_one`](lean:D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\mathcal{V}_{1/2}\otimes\mathcal{V}_{1/2}\cong\mathcal{V}_0\oplus\mathcal{V}_1,\quad \chi_1(\kappa)=4\kappa-1,\quad \widehat{(f\circledast\bar{g}\circledast h)}_j=\widehat{f}_j\widehat{g}_j^\dagger\widehat{h}_j$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN` ([§39.7](ch39-s37-spherical-fourier-transform-peter-weyl-synthesis.md#sec-ch39-spherical-fourier-transform-peter-weyl-synthesis))

**素数寄存器与黎曼零点的全息对偶及双内禀均匀律：算术暗态谐振模、梅滕斯熵与三元球哈尔均匀、去 π 绕相标尺 ũ_n 与朗道门探针**（Holographic Duality of Prime Registers and Riemann Zeros & Dual Intrinsic Uniformity Laws: Arithmetic Dark-State Modes, Mertens Entropy & S³ Haar Uniformity, π-Free Turn Coordinates ũ_n & Landau Gate Probe）

**本书几何直觉语言 (Geometric Intuition Term)：**
素数硬件寄存器与黎曼零点算术暗态的集体全息对偶（应用 [@conj-riemann-hypothesis] 冻结经典 RH 与狄利克雷 GRH）：素数沿梅滕斯熵与三元球哈尔测度均匀，零点沿去 $\pi$ 整圈绕相标尺均匀，朗道门探针唯在纯素数幂处立峰（希尔伯特—波利亚算子、无限制 GUE、单重性与 `Grand RH` 标 `OPEN`）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`completed_zeta_mellin_reconstruction`](lean:D5/S3/Analytic/CompletedZetaMellinReconstruction.completed_zeta_mellin_reconstruction), [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line), [`toeplitz_posSemidef_iff_norm_eq_one`](lean:D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one), [`actual_integrated_explicit_formula`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula), [`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes), [`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals), [`prime_log_rational_independence`](lean:D5/S3/Weil/PrimeAddress/PrimeLogIndependence.prime_log_rational_independence), [`prime_axis_escape`](lean:D5/S3/Axis/PrimeAxisEscape.prime_axis_escape), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`rayKernel_eq_bornProbability_spinor`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`integral_dual_mul_dual_inv_eq_zero`](lean:D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_eq_zero), [`cyclic_parseval`](lean:D5/S3/Fourier/FullBispectrumStability.cyclic_parseval), [`continuous_average_tendsto_haar`](lean:D5/S1/Phase/ContinuousAverage.continuous_average_tendsto_haar), [`TorusOrbitEquidistribution.result`](lean:D5/S3/Fourier/Asymptotics/TorusOrbitEquidistribution.result), [`TorusOrbitClosure.result`](lean:D5/S3/Fourier/TorusOrbitClosure.result)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\sum_{p\le X}\frac{\ln p}{p}=\ln X+\mathcal{O}(1),\quad d\mu_{\mathrm{Haar}}=\frac{8}{\pi}\sqrt{\kappa_{\mathbb{H}}(1-\kappa_{\mathbb{H}})}\,d\kappa_{\mathbb{H}},\quad \tilde{u}_n=\frac{\vartheta(\gamma_n)}{\pi}+\frac{3}{2}=n-S(\gamma_n),\quad \Lambda_T(p^{\pm m})\to\frac{\ln p}{p^{m/2}}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN` ([§31.7](ch31-s07-prime-register-riemann-zero-duality-and-dual-uniformity.md#sec-ch31-prime-register-riemann-zero-duality-and-dual-uniformity))

**素数阶乘级联自举、平方视界零误差律、有理游标分辨率与有限寄存器视界封顶：零槽位恒等元、有限支撑阿代尔闭合与 CRT 反混叠视界**（Primorial Cascade Bootstrap, Square-Horizon Zero-Error Law, Rational Vernier Resolution & Finite Register Horizon Cap: Zero-Slot Identity, Finite-Support Adelic Closure & CRT Anti-Aliasing Horizon）

**本书几何直觉语言 (Geometric Intuition Term)：**
素数阶乘级联自举与有限寄存器视界封顶（锚点见 [@thm-ch31-primorial-vernier-omega-axiom-free-anchors]、[@thm-ch31-primorial-vernier-omega-arithmetic-anchors] 与 [@thm-ch31-primorial-crt-adelic-anti-deadlock-anchors]）：单种子筛轮在平方视界 $(1,p_{k+1}^2)$ 内零误差自举，配有限支撑阿代尔闭合、有理游标加密与 $\varepsilon_{\mathrm{self}}$ 视界封顶 $K\le K_{\max}$。

**Lean 4 形式对象 / 锁定声明 GID：**
[`bezout_identity`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.bezout_identity), [`euclid_prime_escape`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.euclid_prime_escape), [`cf_convergent_coprime`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_coprime), [`cf_convergent_determinant`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.cf_convergent_determinant), [`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff), [`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic), [`fractran_positive`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_positive), [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable), [`totient_eq_prod_sub_one_of_squarefree`](lean:D5/S3/PrimeGaps/SieveCoefficients.totient_eq_prod_sub_one_of_squarefree), [`chinese_remainder_bijective`](lean:D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective), [`residue_reading_injOn_iff_primorial_gt`](lean:D5/S3/Arith/Coding/HorizontalCompletenessDepth.residue_reading_injOn_iff_primorial_gt), [`primorial_witness_bound`](lean:D5/S3/Arith/Coding/PrimorialWitnessBound.primorial_witness_bound), [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula), [`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals), [`prime_log_rational_independence`](lean:D5/S3/Weil/PrimeAddress/PrimeLogIndependence.prime_log_rational_independence), [`no_finite_dfao_for_exact_prime_division`](lean:D5/S3/Factorization/Automata/ExactPrimeDivisionNoDFAO.no_finite_dfao_for_exact_prime_division)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$1+(T+2)T=(T+1)^2,\quad p_{k+1}=\min\{n>1\mid\gcd(n,P_k\#)=1\},\quad \lvert r\rvert_\infty\prod_{p\mid ab}\lvert r\rvert_p\equiv 1,\quad \operatorname{InjOn}(\mathrm{res}_K,[0,N])\iff N<P_K\#,\quad K\le K_{\max}(\varepsilon_{\mathrm{self}})$

**认识论状态 (Status)：**
`LEAN ✓ · 无公理` / `LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` ([§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md#sec-ch31-primorial-cascade-vernier-resolution-and-finite-register-cap))

**OmegaMath 有理读数、有限射流与全书自指模型：六组有理构造、5d⁸ 四极切片、赫克—拉马努金半正定界与十二晶核图谱的不动点**（OmegaMath Rational Readings, Finite Jets, and a Model of the Book Atlas: Six Groups of Rational Constructions, 5d⁸ Quadrupole Slicing, Hecke–Ramanujan Positive Semidefiniteness & the Fixed Point of the Twelve-Node Atlas）

**本书几何直觉语言 (Geometric Intuition Term)：**
`OmegaMath` 的六组有理构造，各自指明所用的域、精确恒等式与模型选择（含模型中另设的自对偶中点 $\kappa^*=\frac{1}{2}$、$5d^8$ 有理四极切片与 $p=5$ 赫克有理半正定界），并把全书图谱写成有理模型 $\mathfrak{O}_\Omega$，由十二枚射影赫维茨晶核经有限步走到自指不动点（`MODEL`；高阶拉马努金—彼得松与 `Grand RH` 标 `OPEN`）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`rayKernel_eq_bornProbability_spinor`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint), [`posSemidef_sum_character_kernel_iff`](lean:D5/S3/FiniteGroups/GroupAlgebra/UnitaryCharacterKernel.posSemidef_sum_character_kernel_iff), [`finrank_span_sum_character_kernel`](lean:D5/S3/FiniteGroups/GroupAlgebra/CharacterKernelRank.finrank_span_sum_character_kernel), [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound), [`finite_contracting_updates_stabilize`](lean:D5/S1/FixedPoints/FiniteContractingStability.finite_contracting_updates_stabilize), [`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals), [`code_fixed_point`](lean:D5/S0/Computability/CodeFixedPoint.code_fixed_point), [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor), [`completed_zeta_mellin_reconstruction`](lean:D5/S3/Analytic/CompletedZetaMellinReconstruction.completed_zeta_mellin_reconstruction)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\kappa^*=s^*=\tfrac{1}{2},\quad \mathbf{Q}_{\mathrm{phys}}(5d^8)=\operatorname{diag}\!\bigl(-\tfrac{4}{7},-\tfrac{4}{7},+\tfrac{8}{7}\bigr),\quad 4p\langle f,f\rangle_{\mathbb{Q}}-\langle\widehat{T}_p f,\widehat{T}_p f\rangle_{\mathbb{Q}}\ge 0\ \bigl(f\in\bigoplus_{j\ge1}\mathcal{V}_j\otimes\mathcal{V}_j^*\bigr),\quad (N_{16}, b_1, \tau_{16})=\bigl(22, 11, \tfrac{155}{12}\bigr)$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN` ([§39.8](ch39-s38-omega-math-recompilation-and-self-referential-atlas-closure.md#sec-ch39-omega-math-recompilation-and-self-referential-atlas-closure))

**极小圆弧体与黎曼临界线赤道自对偶谱守恒律：0 · 1/2 · 1 同构、m 步 θ-提升拉锯平衡与离轴破缺检验**（The Minimal Circular-Arc Spacetime Body & Riemann Critical-Line Equatorial Spectral Law: 0 · 1/2 · 1 Isomorphism, m-Step Theta-Lift Seesaw Balance & Off-Line Breaking）

**本书几何直觉语言 (Geometric Intuition Term)：**
原初极小圆弧时空体 $\mathcal{B}_\Omega$ 与黎曼临界线 $\operatorname{Re}(\rho)\equiv\frac{1}{2}$ 的 `0 · 1/2 · 1` 赤道谱守恒同构（锚点见 [@thm-ch31-arc-rh-omega-axiom-free-anchors]、[@thm-ch31-arc-rh-critical-adelic-explicit-anchors] 与 [@conj-riemann-hypothesis]）：以朗道斜坡核、格拉姆阿达马上界配阿代尔下界及 $m$ 步 $\theta$-提升拉锯平衡 $\frac{x}{m}+m\ge 2x^{1/2}$ 解释临界线锁死（希尔伯特—波利亚算子、全支集 GUE、单重性、`Grand RH` 与四维连续统引力标 `OPEN`）。

**Lean 4 形式对象 / 锁定声明 GID：**
[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter), [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube), [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five), [`lps_hecke_traces`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces), [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop), [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff), [`xi_reading_eq_completed_zeta`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta), [`xi_reading_reflection`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection), [`xi_reading_endpoint_values`](lean:D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values), [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line), [`actual_integrated_explicit_formula`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula), [`u_div_rpow_tendsto_zero_iff`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/RHPowerThreshold.u_div_rpow_tendsto_zero_iff), [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula), [`toeplitz_posSemidef_iff_norm_eq_one`](lean:D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one), [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis), [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\xi(0)=\xi(1)=\tfrac{1}{2},\quad \bigl\lVert\tfrac{\rho-1}{\rho}\bigr\rVert=1\iff\operatorname{Re}(\rho)=\tfrac{1}{2},\quad \int_1^\infty(u-1)u^{-s}\tfrac{du}{u}=\tfrac{1}{s(s-1)},\quad \tfrac{x}{m}+m\ge 2x^{1/2}\;(m_*=\sqrt{x})$

**认识论状态 (Status)：**
`LEAN ✓ · 无公理` / `LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN` ([§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md#sec-ch31-minimal-arc-body-and-riemann-equatorial-seesaw))
