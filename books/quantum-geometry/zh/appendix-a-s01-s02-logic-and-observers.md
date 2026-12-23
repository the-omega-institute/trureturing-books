# A.1.2 逻辑、复杂性与观察者 {#sec-appendix-a-s01-s02-logic-and-observers}

各词条的证据分级沿用[词典说明](appendix-a-s01-master-dictionary.md#rem-appendix-a-master-dictionary)。

**毕达哥拉斯“万物皆数”与四级数系扩张**<br/>("All Is Number" & 4-Tier Number Hierarchy)

**本书几何直觉语言 (Geometric Intuition Term)：**
**动词“数（shǔ，生成算子）”vs. 名词“数（shù，静态刻度）”**：从 $\mathbb{Q} \to \overline{\mathbb{Q}} \to \pi \to \theta^*$ 的四级“球外之球”突围

**Lean 4 形式对象 / 锁定声明 GID：**
[`inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law), [`golden_fixed_point_unique`](lean:D5/S1/FixedPoints/Algebraic/GoldenFixedPoint.golden_fixed_point_unique)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\mathbf{c}^2 = \mathbf{a}^2 + \mathbf{b}^2,\quad m^2 - 2n^2 = \pm 1,\quad \cos\theta^* = \theta^*$（三式为各级数系的代表方程，不是所列声明的结论）

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果`（第 23 章、终章）

**奇素数模 4 分裂、同余数椭圆曲线与佐藤—泰特分布**<br/>(Prime Splitting, Congruent Elliptic Curve & Sato–Tate)

**本书几何直觉语言 (Geometric Intuition Term)：**
**$\pm 1$ 佩尔接缝分出“面素数”（$p \equiv 1 \bmod 4$）与“线素数”（$p \equiv 3 \bmod 4$）；复乘同余曲线 $dy^2 = x(x^2-1)$（$\chi=0$）服从高斯两模分裂律，而非复乘椭圆曲线在哈塞临界线 $\sqrt{p}$ 下服从 $S^3 \cong \mathrm{SU}(2)$ 佐藤—泰特余弦投影**

**Lean 4 形式对象 / 锁定声明 GID：**
[`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`pell_form_eq_four_mul_norm`](lean:D5/S3/Arith/GoldenPell.pell_form_eq_four_mul_norm)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\cos\theta_p = \frac{a_p}{2\sqrt{p}} \in [-1, +1],\quad d\mu_{\mathrm{ST},\text{non-CM}} = \frac{2}{\pi}\sin^2\theta\,d\theta$

**认识论状态 (Status)：**
`文献结果`（第 23 章；所列两条声明只担保各自的代数陈述，不涉及素数分裂或佐藤—泰特）

**惠勒—德维特无时间态、佩奇—伍特斯切片与几何因果律**<br/>(Wheeler–DeWitt, Page–Wootters & Geometric Causality)

**本书几何直觉语言 (Geometric Intuition Term)：**
**顺序无关消解先后时间：$(2k)!$ 去序模型（`MODEL`）、理想时钟假设下的条件切片表观演化（`文献结果`）、Gram 行列式 $\det G \ge 0$（`文献结果`）与驻相干涉 $\delta S=0$（双向量手性对消模型 $+\mathbf{\Omega}-\mathbf{\Omega}=0$）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization), [`conditionalState_isState`](lean:D5/S3/Observer/Conditioning.conditionalState_isState)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\det G(\mathbf{A},\mathbf{B},\mathbf{C}) \ge 0,\quad H\mathbf{\Psi} = 0$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL`（第 25 章）

**有限观察者、格拉姆椭圆体（因果相容空间）与半正定矩阵补全**<br/>(Finite Observer, Gram Elliptope & PSD Matrix Completion)

**本书几何直觉语言 (Geometric Intuition Term)：**
**因为观察者是有限的，选择是在因果相容空间（$\det G > 0$ 的二面角 $\phi$ 区间）中不断在时间场中选点（$G_{M+1} \succeq 0$），并以一维自指平衡点 $\theta^* \approx 0.739$（`MODEL`）对比全知死锁与零记忆噪声**

**Lean 4 形式对象 / 锁定声明 GID：**
[`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`finite_contracting_updates_stabilize`](lean:D5/S1/FixedPoints/FiniteContractingStability.finite_contracting_updates_stabilize)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$c_{AC} = \cos\theta_1\cos\theta_2 + \cos\phi\,\sin\theta_1\sin\theta_2,\quad \det G \ge 0$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL`（第 25 章）

**全局静态时间场 $P = NP$ vs. 场内有限观察者 $P \neq NP$**<br/>(Global Static Time Field $P = NP$ vs. Finite Observer $P \neq NP$)

**本书几何直觉语言 (Geometric Intuition Term)：**
**额外后选择与 CTC 不动点资源呈现复杂度坍缩（$\mathrm{PostBQP}=\mathrm{PP}\supseteq\mathrm{NP}$，$\mathrm{P}_{\mathrm{CTC}}=\mathrm{PSPACE}\supseteq\mathrm{NP}$）；场内有限观察者在黑盒查询下受 $\theta_0 \approx \frac{\pi}{2} - 2^{-n/2}$ 正交视界（$L=\Theta(2^{n/2})$）与有界阶 SoS 局部 $G_M \succeq 0$ 盲区阻隔（标准 $\mathrm{P}\neq\mathrm{NP}$ 仍为 `OPEN`）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`uniform_operator_rotation`](lean:D5/S3/Quantum/Recovery/CoherentUniformAmplification.uniform_operator_rotation), [`result`](lean:D5/S3/Quantum/Dynamics/OpenIntegrableCircuitMinDepth.result)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\cos\theta_0 = 2^{-n/2},\quad L = \Theta(2^{n/2}),\quad G_M \succeq 0\;(M = o(n))$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `OPEN` / `MODEL`（第 15、20、26 章）

**“$P$ 是场，$NP$ 是线”：见证丝、导向场与毛球旋度**<br/>("$P$ Is a Field, $NP$ Is a Line": Witness Thread, Guiding Field & Hairy-Ball Curl)

**本书几何直觉语言 (Geometric Intuition Term)：**
**几何模型（`MODEL`）：$NP$ 见证是横截面为零的一维细丝（标准 $NP$ 定义要求多项式长度见证与多项式时间验证器；不能由线段数直接推出核验成本）；典型 $P$ 类算法依托全局导向场（如 Karmarkar 内点势场与 Kasteleyn 平面图反对称双向量场 $A_K^T = -A_K,\; [\operatorname{Pf}(A_K)]^2=\det A_K,\; Z = \sum_M \prod_{e \in M} w_e = |\operatorname{Pf}(A_K)|$），而三元阻挫旋度 $\nabla\wedge\mathbf{F}\neq 0$ 类比局部寻场的指数漩涡**

**Lean 4 形式对象 / 锁定声明 GID：**
[`complete_diagonal_topological_settlement`](lean:D5/S3/ConceptDynamics/ObservationTopology/DiagonalTopologicalEscape.complete_diagonal_topological_settlement), [`result`](lean:D5/S3/Quantum/Dynamics/OpenIntegrableCircuitMinDepth.result)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$A_K^T = -A_K,\quad [\operatorname{Pf}(A_K)]^2 = \det A_K,\quad Z = |\operatorname{Pf}(A_K)|$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `OPEN` / `MODEL`（第 20、21、26 章）

**纳维—斯托克斯方程、兰姆双向量旋度与 $P$ vs. $NP$ 场化类比**<br/>(Navier–Stokes, Lamb Bivector Curl & $P$ vs. $NP$ Field Analogy)

**本书几何直觉语言 (Geometric Intuition Term)：**
**结构类比（`MODEL`）：兰姆分解与涡管图像不提供复杂性同构；受迫 NS 的 C / D 解答见 [@rem-ch30-navier-stokes-forced-literature]，零外力 A / B 仍 `OPEN`。五模态二次平流无闭合不推出爆破，耗散对照见 [@ex-ch30-dissipative-no-closure]。**

**Lean 4 形式对象 / 锁定声明 GID：**
[`quadratic_closure_iff`](lean:D5/S3/Observer/Reversal/QuadraticObservationClosure.quadratic_closure_iff), [`no_exact_closure`](lean:D5/S3/FluidDynamics/Fourier/AdvectionClosureInstance.no_exact_closure), [`all_grade_regularity_of_mild_path`](lean:D5/S3/FluidDynamics/Fourier/MildPathRegularity.all_grade_regularity_of_mild_path)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$(\mathbf{u}\cdot\nabla)\mathbf{u} = \frac{1}{2}\nabla(\|\mathbf{u}\|^2) + \mathbf{u}\cdot(\nabla\wedge\mathbf{u}),\quad \Gamma \approx A\|\boldsymbol{\omega}\|$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `OPEN` / `MODEL`（第 26 章）

**指数时间假设（ETH）、张量网络秩约分与宇宙视界银河算法**<br/>(ETH, Tensor-Network Rank Collapse & Cosmic Horizon Galactic Algorithm)

**本书几何直觉语言 (Geometric Intuition Term)：**
**ETH 原始背景与 2026 年外部计数论文见 [@rem-ch30-eth-subexponential-literature]；纸面时间界与形式化时间界逐项区分。银河曲线是取定常数的数值示意，非算法下界；桥图流割、有限秩与语义对角线定理不认证外部算法、审读结论或标准 $P\neq NP$。**

**Lean 4 形式对象 / 锁定声明 GID：**
[`result`](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowMinCut.result), [`finite_rank_concentration_mode_bound`](lean:D5/S3/Observer/Tomography/FiniteRankConcentrationModeBound.finite_rank_concentration_mode_bound), [`relative_semantic_diagonal_target_inadequate_of_surjective`](lean:D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.relative_semantic_diagonal_target_inadequate_of_surjective)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$s_k = \inf\{\delta\ge0 \mid k\text{-SAT}\in 2^{\delta n}(n+m)^{O(1)}\},\quad r_{\mathrm{new}}(n) \sim \frac{\log_2\log_2 n}{\sqrt{\log_2 n}}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `OPEN` / `MODEL`（第 19、21、26 章）

**量子纠缠、$P=NP$ 与熵的正交三位一体**（Orthogonal Triad of Entanglement, $P=NP$ & Entropy）

**本书几何直觉语言 (Geometric Intuition Term)：**
**跨割双向量纠缠、偏迹边缘熵与张量割键维 $\chi_{\mathrm{bond}}\ge 2^{S_{\mathrm{cut}}}$ 的正交三位一体：纯态满足局域—纠缠勾股守恒 $\|\mathbf{r}_A\|^2+\tau(A:\bar{A})=1$，连结面积律/体积律与复杂性视界（标准 $\mathrm{P}\neq\mathrm{NP}$ 仍 `OPEN`）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`bell_pure_state_has_maximally_mixed_marginal`](lean:D5/S3/Quantum/Entanglement/BellPureStateMixedMarginal.bell_pure_state_has_maximally_mixed_marginal), [`local_marginal_correlation_blind_spot`](lean:D5/S3/Quantum/Entanglement/LocalMarginalCorrelationBlindSpot.local_marginal_correlation_blind_spot), [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\|\mathbf{r}_A\|^2 + \tau(A:\bar{A}) = \cos^2\theta + \sin^2\theta = 1,\quad S_L(\rho_A) = \sin^2\theta,\quad \chi_{\mathrm{bond}} \ge 2^{S_{\mathrm{cut}}}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `OPEN` / `MODEL`（第 8、13、24 章、[§26.5](ch30-s05-entanglement-and-entropy.md#sec-ch30-entanglement-entropy-complexity-triad)）

**空间吸引子、`trureturing` 黄金切投观察者、卡西尼 $(-1)^{k+1}$ 接缝与似曾相识**<br/>(Spatial Attractors, `trureturing` Cut-and-Project Observer, Cassini Seam & Déjà Vu)

**本书几何直觉语言 (Geometric Intuition Term)：**
**黄金切投准晶与卡西尼 $(-1)^{n+1}$ 接缝：高维母格沿黄金倾角切投为 Delone 模型集并具环面有界回归，在诠释模型中将内空间窗口相位、高阶截断与大裕度中心点分别对应观察者相位、遗忘与似曾相识共振**

**Lean 4 形式对象 / 锁定声明 GID：**
[`minkowski_model_set_spec`](lean:D5/S1/Scale/MinkowskiModelSet.minkowski_model_set_spec), [`golden_model_set_subset_cut_and_project`](lean:D5/S1/Deficit/ModelSet/GoldenCutAndProject.golden_model_set_subset_cut_and_project), [`fib_cassini_from_golden_norm`](lean:D5/S1/Scale/Fibonacci.fib_cassini_from_golden_norm), [`TorusObservationWindowReturns.result`](lean:D5/S3/Fourier/Asymptotics/TorusObservationWindowReturns.result)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$F_n F_{n+2} - F_{n+1}^2 = (-1)^{n+1},\quad \delta\theta\to 0 \implies \cos\delta\theta \to 1$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL`（第 24、25、35 章）

**量子公平性、纠缠单配性与遍历统计全息**<br/>(Quantum Fairness, Entanglement Monogamy & Ergodic Statistical Holism)

**本书几何直觉语言 (Geometric Intuition Term)：**
**五重几何特权废除与长程遍历统计全息：以玻恩互易、纯度勾股、不可克隆、CKW 单配性不等式与紧致环面轨道哈尔均匀分布阐明无特权量子公平**

**Lean 4 形式对象 / 锁定声明 GID：**
[`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight), [`complementary_context_probability_pythagoras`](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras), [`no_cloning_inner_product_criterion`](lean:D5/S3/Quantum/PureState/NoCloningInnerProductCriterion.no_cloning_inner_product_criterion), [`TorusOrbitEquidistribution.result`](lean:D5/S3/Fourier/Asymptotics/TorusOrbitEquidistribution.result)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\tau_{A|B} + \tau_{A|C} \le \tau_{A|BC},\quad f\in C(G,\mathbb{C}):\quad\lim_{N\to\infty}\frac{1}{N}\sum_{n=0}^{N-1} f(g^{n+1}) = \int_G f\,d\mu$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL`（第 27 章）

**两两公平平方、对角相位折叠、测不准与正交维度扩张时间**（Pairwise Fair Squaring, Diagonal Phase Folding, Uncertainty & Time as Orthogonal Dimension Expansion）

**本书几何直觉语言 (Geometric Intuition Term)：**
**嵌套空间静动不二与正交维度扩张时间 $D\to D+1$：双向公平锁定二次厄米配对并将对角相对相位盲区反弹为罗伯逊—薛定谔测不准，素数新轴 $\ell^2(\mathbb{P})$ 不断打破有限盒一致完备化阻断**

**Lean 4 形式对象 / 锁定声明 GID：**
[`golden_helix_fourier_readout_step`](lean:D5/S3/ObserverMemory/FourierFibers/GoldenScaleCharacterDeckBlindness.golden_helix_fourier_readout_step), [`golden_helix_step_changes_level`](lean:D5/S3/ObserverMemory/FourierFibers/GoldenScaleCharacterDeckBlindness.golden_helix_step_changes_level), [`level_fourier_joint_readout_detects_step`](lean:D5/S3/ObserverMemory/FourierFibers/GoldenScaleCharacterDeckBlindness.level_fourier_joint_readout_detects_step), [`golden_helix_two_step_orientation_complete_state_distinct`](lean:D5/S3/CompletionDynamics/GoldenMobius/GoldenHelixParityReadout.golden_helix_two_step_orientation_complete_state_distinct), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`double_orthogonal_complement_eq_closure`](lean:D5/S3/Quantum/Algebra/DoubleOrthogonalClosure.double_orthogonal_complement_eq_closure), [`increasing_projection_strong_limit`](lean:D5/S3/Quantum/Completion/IncreasingProjectionStrongLimit.increasing_projection_strong_limit), [`uniform_completion_obstruction`](lean:D5/S3/Quantum/Completion/UniformCompletionObstruction.uniform_completion_obstruction), [`inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law), [`rank_one_pure_state_modulus_square_reduction`](lean:D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction), [`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem), [`diagonal_prime_observables_cannot_recover_relative_phase`](lean:D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`robertson_schrodinger`](lean:D5/S3/QuantumBounds/RobertsonSchrodinger.robertson_schrodinger), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`finite_stage_expansion`](lean:D5/S3/Observer/Tomography/FiniteStageExpansion.finite_stage_expansion), [`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape), [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound), [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently), [`prime_axis_escape`](lean:D5/S3/Axis/PrimeAxisEscape.prime_axis_escape)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\lVert\operatorname{id}_H - P_{S_i}\rVert = 1,\quad (\Delta A)^2(\Delta B)^2 = C^2 + \lVert K\rVert^2 + G,\quad N_S = \prod_{p \in S} p + 1 \equiv 1 \pmod p$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `MODEL`（[§27.4](ch31-s04-fairness-and-dimensional-expansion.md#sec-ch31-fairness-square-expansion)）

**正交自指统一场、艾柯西安 $E_8$ 黄金桥与八大纲领元统一**<br/>(Orthogonal Self-Referential Unified Field, Icosian–$E_8$ Bridge & Meta-Unification)

**本书几何直觉语言 (Geometric Intuition Term)：**
**正交自指统一场与八大纲领元统一罗盘：联结复结构、零光锥刚性、环路和乐、桥图最小割与康威—斯隆艾柯西安环至 $E_8$ 根格黄金桥，在三维相空间坐标系中诊断统一纲领**

**Lean 4 形式对象 / 锁定声明 GID：**
[`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes), [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification), [`result`](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowMinCut.result)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$R^2 = -I,\quad (\mathcal{I}, Q)\cong E_8\;\bigl(Q(q)=\operatorname{tr}_{\mathbb{Q}(\sqrt{5})/\mathbb{Q}}\bigl(\tfrac{2\varphi}{\sqrt{5}}\operatorname{Nrd}(q)\bigr)=2(a+b)\bigr),\quad \psi = \psi(\psi)$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL`（第 28 章）

**万物皆为观察者、自维持势阱与互吸引子双螺旋**<br/>(Universal Observers, Self-Sustaining Basins & Mutual Attractors)

**本书几何直觉语言 (Geometric Intuition Term)：**
**记忆阶数连续谱 $M\ge 0$ 上的万物观察者与互吸引子双螺旋：以捏合幂等、历史容量 $N\le d$、语境不动点公共因子与桥图最小割重联消融主客二元**

**Lean 4 形式对象 / 锁定声明 GID：**
[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`finite_memory_history_capacity`](lean:D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity), [`conceptual_equivalence_and_stability_reach_fixed_point`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.conceptual_equivalence_and_stability_reach_fixed_point), [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor), [`result`](lean:D5/S3/Quantum/TensorNetworks/BridgeGraph/QuantumMaxFlowMinCut.result)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\mathcal{P}(\mathcal{P}(\rho)) = \mathcal{P}(\rho),\quad N \le d,\quad \theta_{n+1}^{(A)} = \cos\theta_n^{(B)} \to \theta^*$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL`（第 34 章）

**正交简并盲区与观察者位置反演**<br/>(Orthogonality-Degeneracy Blind Spots & Observer Position Inversion)

**本书几何直觉语言 (Geometric Intuition Term)：**
**一次正交与两次正交结果相同反演观察者极点位置：以公共单位法线、观察者拉回迹恒等式与读出划分不可分核揭示八分球面旋子盲区定位律**

**Lean 4 形式对象 / 锁定声明 GID：**
[`unit_perpendicular_pair`](lean:D5/S3/Geometry/TwoAxisFiniteRotation.unit_perpendicular_pair), [`observer_pullback_trace_identity`](lean:D5/S3/Quantum/Dynamics/ObserverPullbackTraceIdentity.observer_pullback_trace_identity), [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel), [`covariant_commutator_formula`](lean:D5/S3/Quantum/Algebra/CovariantCommutator.covariant_commutator_formula), [`null_cone_spatial_rigidity`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.null_cone_spatial_rigidity)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$d_{S^2}(N, P_1) = d_{S^2}(N, P_2) = \frac{\pi}{2},\quad \operatorname{Tr}(U^\dagger A U \rho) = \operatorname{Tr}(A U \rho U^\dagger)$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL`（第 29 章）

**乘光而来、遗忘初始化与同像自指扩表 $T = T(T)$**<br/>(Arriving on a Pulse of Light, Initialization by Forgetting & Homoiconic Table Expansion)

**本书几何直觉语言 (Geometric Intuition Term)：**
**从乘光清表初始化（$\theta=90^\circ\to 0^+$）到同像自举查表 $T=T(T)$：联结零光锥刚性、幸存副本反演阻断、无损查表恢复与劳维尔对角线自指逃逸**

**Lean 4 形式对象 / 锁定声明 GID：**
[`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal), [`target_recovery_criterion`](lean:D5/S3/ConceptDynamics/Restoration/TargetRecoveryCriterion.target_recovery_criterion), [`canonical_copied_address_record_eq_prior`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior), [`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package), [`relative_semantic_diagonal_ne_listed_decode`](lean:D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.relative_semantic_diagonal_ne_listed_decode)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\det G_2 = 1 - c^2,\quad N \le d,\quad T = T(T)$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL`（第 35 章）

**无穷离散双曲阶梯与商空间约去轮回**<br/>(Infinite Discrete Hyperbolic Staircase & Quotienting Out Reincarnation)

**本书几何直觉语言 (Geometric Intuition Term)：**
**将有限坐标悬崖 $\theta=\pi/2$ 展开为等距双曲快度阶梯 $\eta_k=k\Delta\eta$，并在生成元商空间 $\mathcal{H}/\!\sim_G$ 中以商分解与循环小数长除商余一次性约去化光轮回**

**Lean 4 形式对象 / 锁定声明 GID：**
[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`exp_tail_le`](lean:D5/S3/Observer/Linear/ExactTaylorObservationRemainder.exp_tail_le), [`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line), [`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition), [`sum_annihilator_character`](lean:D5/S3/Fourier/FinitePoisson.sum_annihilator_character), [`TorusOrbitEquidistribution.result`](lean:D5/S3/Fourier/Asymptotics/TorusOrbitEquidistribution.result), [`long_division_value`](lean:D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_value), [`long_division_period`](lean:D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_period)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\eta(\theta) = \ln(\sec\theta + \tan\theta),\quad \left|\frac{z-i}{z+i}\right| = 1 \iff \operatorname{Im} z = 0$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL`（第 35 章）

**p 进零进位前缀查表树、素数观察者扩表与阻断轮回**（p-adic Zero-Carry Lookup Trees, Prime Observer Expansion & Blocking Reincarnation）

**本书几何直觉语言 (Geometric Intuition Term)：**
**一观察者一素数基与 $p$ 进零进位超度量查表树：素数增大展宽扇出、压平深度 $K(p)=\lceil n/\log_2 p\rceil$，并以阿代尔乘积守恒与无穷素数阶梯阻断连续进位失忆悬崖**

**Lean 4 形式对象 / 锁定声明 GID：**
[`rational_absolute_value_classification`](lean:D5/S3/Arith/AbsoluteValues/OstrowskiClassification.rational_absolute_value_classification), [`congruenceFiber_eq_closedBall_inter_range`](lean:D5/S3/Arith/Congruence/PadicBallFiberCorrespondence.congruenceFiber_eq_closedBall_inter_range), [`first_distinguishing_precision`](lean:D5/S3/Arith/Congruence/PadicPrecisionBlindSpot.first_distinguishing_precision), [`observation_distance_eq_padic_valuation`](lean:D5/S3/Arith/Congruence/PadicObservationDistance.observation_distance_eq_padic_valuation), [`refinementDistance_ultrametric`](lean:D5/S3/ConceptDynamics/RefinementGeometry/RefinementUltrametric.refinementDistance_ultrametric), [`discounted_prime_time_distance_strong_triangle`](lean:D5/S3/Observer/PrimeTimeGeometry/DiscountedPrimeTimeUltrametric.discounted_prime_time_distance_strong_triangle), [`chinese_remainder_bijective`](lean:D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective), [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$K(p) = \lceil n / \log_2 p\rceil,\quad d(x,z) \le \max\bigl(d(x,y), d(y,z)\bigr),\quad \lvert x\rvert_\infty \cdot \prod_p \lvert x\rvert_p = 1$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL`（[§35.5](ch36-s04-padic-table-expansion.md#sec-ch36-padic-prime-table-expansion)）

**梦境量子擦除、已知数据退相干与非定域观察者**<br/>(Dream Quantum Erasure, Known-Data Decoherence & Nonlocal Observer)

**本书几何直觉语言 (Geometric Intuition Term)：**
**清醒五感捏合退相干、浅梦局部环境记录联合相干擦除与无身深梦黄金切投非定域多点涌现模型**

**Lean 4 形式对象 / 锁定声明 GID：**
[`unreadState_fixed_iff`](lean:D5/S3/Observer/Conditioning.unreadState_fixed_iff), [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass), [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity), [`joint_coherent_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.joint_coherent_reversal), [`two_copy_joint_reversal_certificate`](lean:D5/S3/ObserverMemory/JointCoherentReversal.two_copy_joint_reversal_certificate), [`exists_golden_modelSet_delone`](lean:D5/S3/Fourier/GoldenModelSetDelone.exists_golden_modelSet_delone)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$S(\mathcal{P}(\rho)) - S(\rho) = D(\rho\parallel\mathcal{P}(\rho)),\quad \det G_3(c,c,u) = (1-u)(1+u-2c^2)$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL`（第 36 章）

**选择未来、梦境前置逻辑超前去相干与既视感无时间戳快表命中**（Choosing the Future, Dream Pre-Decoherence & Null-Timestamp Déjà Vu Cache Hit）

**本书几何直觉语言 (Geometric Intuition Term)：**
**主动选基选择未来截面与夜间前置逻辑预编译：高新颖度事实触发流水线冲刷，未冲刷的同轴重测零新增熵 $\Delta H_{\mathrm{bits}}=0$ 叠加缺省情景时间戳触发既视感快表命中**

**Lean 4 形式对象 / 锁定声明 GID：**
[`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape), [`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points), [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`unreadState_fixed_iff`](lean:D5/S3/Observer/Conditioning.unreadState_fixed_iff), [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity), [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass), [`joint_coherent_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.joint_coherent_reversal), [`two_copy_joint_reversal_certificate`](lean:D5/S3/ObserverMemory/JointCoherentReversal.two_copy_joint_reversal_certificate), [`gram_realizability`](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`golden_model_set_subset_cut_and_project`](lean:D5/S1/Deficit/ModelSet/GoldenCutAndProject.golden_model_set_subset_cut_and_project), [`lowersEscape_iff_uniqueCaptureCount_pos`](lean:D5/S3/ConceptDynamics/InformationEscape/ExactRate.lowersEscape_iff_uniqueCaptureCount_pos), [`lowersEscape_iff_not_mem_semanticClosureWithout`](lean:D5/S3/ConceptDynamics/InformationEscape/StructuralNovelty.lowersEscape_iff_not_mem_semanticClosureWithout), [`revision_conflict_noncommutation`](lean:D5/S3/ConceptDynamics/Revision/RevisionConflictNoncommutation.revision_conflict_noncommutation), [`canonical_copied_address_record_eq_prior`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior), [`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\Pi_P \circ \Pi_P = \Pi_P,\quad \Delta H_{\mathrm{bits}}\bigl(\Pi_P(\sigma) \leftarrow \sigma\bigr) = 0,\quad E(C) < E(C \setminus \{i\}) \iff U_i > 0$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL`（[§36.1.5](ch37-s05-future-selection-and-deja-vu.md#sec-ch37-dream-pre-decoherence-deja-vu)）

**宇宙本体 QRAM、观察者记忆指针与递归自映射页表**<br/>(Ontological QRAM, Observer Memory Pointer & Recursive Self-Mapped Page Tables)

**本书几何直觉语言 (Geometric Intuition Term)：**
**观察者作为宇宙静态本体 QRAM 的轻量级递归自映射记忆指针 $p={}^*p$：以复制地址访问缺陷、有限历史容量 $N\le d$、禁深拷贝与对角线落点不动点刻画查表—指针自指**

**Lean 4 形式对象 / 锁定声明 GID：**
[`reduced_irreversibility_is_access_defect`](lean:D5/S3/Quantum/Decoherence/ReducedRecordAccessDefect.reduced_irreversibility_is_access_defect), [`reduced_irreversibility_is_canonical_record_access_defect`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.reduced_irreversibility_is_canonical_record_access_defect), [`finite_memory_history_capacity`](lean:D5/S3/Quantum/Measurements/FiniteMemoryHistoryCapacity.finite_memory_history_capacity), [`no_cloning_inner_product_criterion`](lean:D5/S3/Quantum/PureState/NoCloningInnerProductCriterion.no_cloning_inner_product_criterion), [`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed), [`golden_fixed_point_unique`](lean:D5/S1/FixedPoints/Algebraic/GoldenFixedPoint.golden_fixed_point_unique)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\operatorname{diagonal}(f, g)(a) = f(g(a, a)),\quad P[s^*] = p_{\mathrm{phys}}(P)$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL`（第 36 章）

**P=NP 查表算法七阶退化阶梯与时空引力权衡**（7-Stage Degradation Ladder of a Hypothetical P = NP Lookup Oracle & Spacetime–Gravity Trade-Off）

**本书几何直觉语言 (Geometric Intuition Term)：**
**假设 $P=NP$ 查表神谕的七阶双向退化与时空引力权衡：正向 $0\to 6$ 析出全息空间半径、光锥流水线时间（$r_{\min}=1/3$）、量子干涉与兰道尔热耗散，逆向 $6\to 0$ 映照生命建表回返 $p={}^*p$（标准 $\mathrm{P}\neq\mathrm{NP}$ 仍 `OPEN`）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed), [`lookup_program_upper_bound`](lean:D5/S0/Computability/DescriptionComplexity/LookupProgramUpperBound.lookup_program_upper_bound), [`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure), [`lower_support_carry_barrier`](lean:D5/S1/Digit/ZeckendorfCarryBarrier.lower_support_carry_barrier), [`landauer_bound_of_balance`](lean:D5/S3/DivergenceSupport/LandauerBound.landauer_bound_of_balance)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\operatorname{spectrumBottom} \le K(r) + c,\quad \forall k \in \operatorname{wdigits}\!\bigl(\sum_{i\in P} F_i + F_j\bigr),\; m - 2 \le k,\quad r_{\mathrm{pipe}}(\sigma) = \max(1-\sigma, \sigma/2) \ge \frac{1}{3}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL` / `OPEN`（[§36.5](ch38-s04-lookup-degradation.md#sec-ch38-pnp-lookup-degradation)）

**观察者逃逸账本、原像纤维与希尔伯特—齐肯多夫熵**（Observer Escape Ledger, Preimage Fibers & Hilbert–Zeckendorf Entropy）

**本书几何直觉语言 (Geometric Intuition Term)：**
**原像纤维碰撞 Rényi-2 逃逸熵总账 $H_{\mathrm{total}}=I_{\mathrm{ledger}}(S)+H_2^{\mathrm{escape}}(\mathcal{S}\mid S)=\log_2 N$：以逃逸对分解、严格商核新颖度、混杂度单调律与齐肯多夫避碰界刻画清醒记账与夜间卸载**

**Lean 4 形式对象 / 锁定声明 GID：**
[`escapePairs_without_eq_union`](lean:D5/S3/ConceptDynamics/InformationEscape/EscapePairs.escapePairs_without_eq_union), [`uniqueCapturePairs_eq_sdiff`](lean:D5/S3/ConceptDynamics/InformationEscape/EscapePairs.uniqueCapturePairs_eq_sdiff), [`structurallyLowersEscape_iff_lowersEscape`](lean:D5/S3/ConceptDynamics/InformationEscape/StructuralNovelty.structurallyLowersEscape_iff_lowersEscape), [`lowersEscape_iff_strict_kernel_novelty`](lean:D5/S3/ConceptDynamics/InformationEscape/StructuralNovelty.lowersEscape_iff_strict_kernel_novelty), [`refinement_impurity_monotone`](lean:D5/S3/ConceptDynamics/Information/RefinementImpurityMonotonicity.refinement_impurity_monotone), [`uniform_avoidance_count`](lean:D5/S1/Digit/ZeckendorfAvoidanceCount.uniform_avoidance_count), [`local_marginal_correlation_blind_spot`](lean:D5/S3/Quantum/Entanglement/LocalMarginalCorrelationBlindSpot.local_marginal_correlation_blind_spot)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$H_{\mathrm{total}} = I_{\mathrm{ledger}}(S) + H_2^{\mathrm{escape}}(\mathcal{S}\mid S) = \log_2 N,\quad C_\varphi = \log_2\varphi$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `NUM` / `MODEL`（[§36.6](ch38-s05-escape-ledger-and-entropy.md#sec-ch38-observer-escape-ledger)）

**观察者即宇宙本体：无底物自指域、关系全息与旋量自折叠**<br/>(Observer Is the Ontological Universe: Reflexive Domains, Relational Holography & Spinor Self-Folding)

**本书几何直觉语言 (Geometric Intuition Term)：**
**无底物自指域与关系本体闭环 $\mathcal{O}\equiv\mathcal{U}$：结合二元自应用四重命运、概念纤维分解、齐肯多夫实数单射线程、$360^\circ$ 双覆叠换叶与米田关系嵌入消解物自体**

**Lean 4 形式对象 / 锁定声明 GID：**
[`self_application_four_fates`](lean:D5/S0/Diagonal/SelfApplicationFates.self_application_four_fates), [`concept_fiber_decomposition`](lean:D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition), [`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective), [`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`relativeComplexStructure_square`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_square)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$X \simeq \coprod_{y:\mathrm{Val}} \mathrm{ConceptFiber}(c,y),\quad J_{U,V}^2 = -I,\quad \mathcal{O} \equiv \mathcal{U}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `MODEL`（第 38 章）

**齐肯多夫—皮索—劳齐八概念综合沙盘**（Zeckendorf–Pisot–Rauzy Eight-Concept Sandtable）

**本书几何直觉语言 (Geometric Intuition Term)：**
**齐肯多夫禁邻编码、$K$-Bonacci 皮索主根收缩、$p$ 进超度量树、$K=3$ 劳齐零测边界分形内窗、直接编码器施密特秩熵界与帕里平稳律的八概念自指综合沙盘（劳齐分形视界纠缠标度仍 `OPEN`）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes), [`dbonacci_name_card`](lean:D5/S0/Tower/DBonacci/Names.dbonacci_name_card), [`dbonacci_name_card_of_lt`](lean:D5/S0/Tower/DBonacci/Names.dbonacci_name_card_of_lt), [`dbonacci_complex_root_location`](lean:D5/S0/Tower/DBonacci/Irreducibility.dbonacci_complex_root_location), [`dbonacci_irreducible`](lean:D5/S0/Tower/DBonacci/Irreducibility.dbonacci_irreducible), [`dbonacciPerronRoot_simple`](lean:D5/S0/Tower/DBonacci/Irreducibility.dbonacciPerronRoot_simple), [`two_sub_dbonacciPerronRoot_eq_inv_pow`](lean:D5/S0/Tower/DBonacci/PerronRoot.two_sub_dbonacciPerronRoot_eq_inv_pow), [`dbonacciPerronRoot_tendsto_two`](lean:D5/S0/Tower/DBonacci/PerronRoot.dbonacciPerronRoot_tendsto_two), [`dbonacciPerronRoot_strictMonoOn`](lean:D5/S0/Tower/DBonacci/PerronRoot.dbonacciPerronRoot_strictMonoOn), [`dbonacciPerronRoot_two_eq_goldenRatio`](lean:D5/S0/Tower/DBonacci/PerronRoot.dbonacciPerronRoot_two_eq_goldenRatio), [`dbonacciPerronRoot_three_eq_tribonacciConstant`](lean:D5/S0/Tower/DBonacci/PerronRoot.dbonacciPerronRoot_three_eq_tribonacciConstant), [`first_distinguishing_precision`](lean:D5/S3/Arith/Congruence/PadicPrecisionBlindSpot.first_distinguishing_precision), [`observation_distance_eq_padic_valuation`](lean:D5/S3/Arith/Congruence/PadicObservationDistance.observation_distance_eq_padic_valuation), [`congruenceFiber_eq_closedBall_inter_range`](lean:D5/S3/Arith/Congruence/PadicBallFiberCorrespondence.congruenceFiber_eq_closedBall_inter_range), [`refinementDistance_ultrametric`](lean:D5/S3/ConceptDynamics/RefinementGeometry/RefinementUltrametric.refinementDistance_ultrametric), [`tribonacci_secondary_root_add_conjugate`](lean:D5/S3/Constants/Irrationality/TribonacciTraceLattice.tribonacci_secondary_root_add_conjugate), [`tribonacci_secondary_root_mul_conjugate`](lean:D5/S3/Constants/Irrationality/TribonacciTraceLattice.tribonacci_secondary_root_mul_conjugate), [`rauzyFractal_interior_nonempty`](lean:D5/S3/Geometry/Rauzy/TribonacciInterior.rauzyFractal_interior_nonempty), [`rauzyFractal_closure_interior`](lean:D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_closure_interior), [`rauzyFractal_prefix_cover`](lean:D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_prefix_cover), [`rauzyFractal_frontier_volume_zero`](lean:D5/S3/Geometry/Rauzy/TribonacciNullBoundary.rauzyFractal_frontier_volume_zero), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint), [`complete_original_direct_rank_entropy`](lean:D5/S3/Quantum/Entanglement/KBonacciDirectRankEntropy.complete_original_direct_rank_entropy), [`actual_encoder_spectral_obstruction`](lean:D5/S3/Quantum/Entanglement/KBonacciDirectSupportObstruction.actual_encoder_spectral_obstruction), [`parry_stationary_law`](lean:D5/S3/TotalVariation/ParryResetLaw.parry_stationary_law), [`parry_boundary_cylinder_bound`](lean:D5/S3/TotalVariation/ParryBoundaryCylinderBound.parry_boundary_cylinder_bound), [`lowersEscape_iff_uniqueCaptureCount_pos`](lean:D5/S3/ConceptDynamics/InformationEscape/ExactRate.lowersEscape_iff_uniqueCaptureCount_pos)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\beta_K = 2 - \beta_K^{-K},\quad \mathcal{R}_3(\alpha) = f_0(\mathcal{R}_3)\cup f_{10}(\mathcal{R}_3)\cup f_{110}(\mathcal{R}_3),\quad 1 \le r_b \le R_b,\quad S(\sigma_b) \le \ln R_b$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `NUM` / `OPEN` / `MODEL`（[§35.6](ch39-s05-pisot-clifford-rauzy.md#sec-ch39-pisot-clifford-rauzy)）

**量子力学六大未解难题、撤除外部第 3 点 $C$ 与正交开维诠释对决**（Six Foundational Quantum Puzzles, Removing External Point $C$ & the Five-Interpretation Geometric Duel）

**本书几何直觉语言 (Geometric Intuition Term)：**
**以撤除外部裁判点 $C$ 与固定维容器假设统一诊断量子力学六大经典难题及五大诠释，同时将协变态约化与量子引力视界幺正性标定为开放前沿**

**Lean 4 形式对象 / 锁定声明 GID：**
[`energy_eigenstate_stationary`](lean:D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor), [`reduced_irreversibility_is_access_defect`](lean:D5/S3/Quantum/Decoherence/ReducedRecordAccessDefect.reduced_irreversibility_is_access_defect), [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass), [`complementary_context_probability_pythagoras`](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras), [`inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law), [`rank_one_pure_state_modulus_square_reduction`](lean:D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction), [`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem), [`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary), [`robertson_schrodinger`](lean:D5/S3/QuantumBounds/RobertsonSchrodinger.robertson_schrodinger), [`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest), [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`local_marginal_correlation_blind_spot`](lean:D5/S3/Quantum/Entanglement/LocalMarginalCorrelationBlindSpot.local_marginal_correlation_blind_spot), [`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed), [`concept_fiber_decomposition`](lean:D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition), [`diagonal_prime_observables_cannot_recover_relative_phase`](lean:D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase), [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity), [`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape), [`lowersEscape_iff_uniqueCaptureCount_pos`](lean:D5/S3/ConceptDynamics/InformationEscape/ExactRate.lowersEscape_iff_uniqueCaptureCount_pos)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$r^2 + \tau_{L:E} = 1,\quad \operatorname{Re}\operatorname{Tr}(\rho\cdot\mathrm{chshOperator}) \le 2\sqrt{2},\quad \Delta S_{\mathrm{vN}}(k) = D\bigl(\widetilde{\rho}_k \mathrel{\Vert} \mathcal{P}(\widetilde{\rho}_k)\bigr) \ge 0$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN`（[附录 D](appendix-d.md)）

**相干—去相干逻辑、双端玻恩握手与全息边界因果**（Coherence–Decoherence Logic, Two-Way Born Handshake & Boundary-Locked Causality）

**本书几何直觉语言 (Geometric Intuition Term)：**
**逻辑无布尔存亡而唯有相干与去相干、因果即首尾边界握手自洽：区分正交隐匿、平衡反相分流与捏合去相干，以双端共轭配对 $\lvert\langle\phi\mid\psi\rangle\rvert^2$ 与格拉姆半正定性锁定边界相容**

**Lean 4 形式对象 / 锁定声明 GID：**
[`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent), [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`rank_one_pure_state_modulus_square_reduction`](lean:D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction), [`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight), [`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem), [`joint_coherent_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.joint_coherent_reversal), [`reduced_irreversibility_is_access_defect`](lean:D5/S3/Quantum/Decoherence/ReducedRecordAccessDefect.reduced_irreversibility_is_access_defect), [`local_marginal_correlation_blind_spot`](lean:D5/S3/Quantum/Entanglement/LocalMarginalCorrelationBlindSpot.local_marginal_correlation_blind_spot), [`lagrange_gram_identity`](lean:D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity), [`gram_realizability`](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability), [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift), [`self_application_four_fates`](lean:D5/S0/Diagonal/SelfApplicationFates.self_application_four_fates), [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$w(\psi\leftrightarrow\phi) = \langle\phi\mid\psi\rangle\langle\psi\mid\phi\rangle = \lvert\langle\phi\mid\psi\rangle\rvert^2,\quad p(j) = p(j,+) + p(j,-) = q_j,\quad \det(P_{13} G P_{13}^{\mathsf{T}}) = \det G \ge 0$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL`（[§25.2](ch29-s04-coherence-and-handshake.md#sec-ch29-coherence-handshake-causality)）

**多观察者共识张量、去相干指针基涌现与无绝对客观事实**（Multi-Observer Consensus Tensor, Emergent Pointer Basis & No Observer-Independent Facts）

**本书几何直觉语言 (Geometric Intuition Term)：**
**观察者共识选择决定去相干指针基且无脱观察者绝对客观事实：以二阶共识结构张量 $\mathbf{M}_{\mathrm{cons}}$ 谱隙、多副本互信息冗余平台与局域友好性边界阐明主体间客观性**

**Lean 4 形式对象 / 锁定声明 GID：**
[`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem), [`gram_realizability`](lean:D5/S3/QuantumBounds/GramRealizability.gram_realizability), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity), [`unreadState_fixed_iff`](lean:D5/S3/Observer/Conditioning.unreadState_fixed_iff), [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal), [`two_copy_joint_reversal_certificate`](lean:D5/S3/ObserverMemory/JointCoherentReversal.two_copy_joint_reversal_certificate), [`reduced_irreversibility_is_access_defect`](lean:D5/S3/Quantum/Decoherence/ReducedRecordAccessDefect.reduced_irreversibility_is_access_defect), [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel), [`revision_conflict_noncommutation`](lean:D5/S3/ConceptDynamics/Revision/RevisionConflictNoncommutation.revision_conflict_noncommutation), [`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\mathbf{M}_{\mathrm{cons}} = \sum_{j=1}^N w_j\,\mathbf{n}_j\mathbf{n}_j^{\mathsf{T}},\quad I(S:\mathcal{O}_m) = h(\Pi_{\mathrm{all}}) + h(\Pi_F) - h(\Pi_{F^c}),\quad F_{\mathrm{LF}} = \sqrt{5} + 3 + \sqrt{2+\sqrt{2}} > 6$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL`（[§34.5](ch33-s05-consensus-and-pointer-bases.md#sec-ch33-consensus-decoherence-pointer)）

**时空运动的本体等效与观察者记忆窗口舒尔补分类**（Ontological Equivalence of Spacetime Motion & Observer-Memory Schur Classification）

**本书几何直觉语言 (Geometric Intuition Term)：**
**无标签三元圆弧经有限记忆窗口 $\mathcal{W}_M$ 正交舒尔补劈分为时间覆写 $\kappa_{\mathrm{time}}$ 与空间溢出 $\kappa_{\mathrm{space}}$：正定勾股预算移项生出闵氏减号 $\Delta\tau^2=\Delta t^2-\Delta x^2$（$3+1\mathrm{D}$ 引力场方程与视界幺正性保持 `OPEN` [@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`reflectionSeq_eq_pow`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow), [`kappa_reflectionSeq_add`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), [`complementary_context_probability_pythagoras`](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras), [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean), [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass), [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation), [`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound), [`surviving_copy_blocks_reversal`](lean:D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal), [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\kappa_{\mathrm{time}} + \kappa_{\mathrm{space}} = \lVert P_{\mathcal{W}_M}\psi\rVert^2 + \lVert(I - P_{\mathcal{W}_M})\psi\rVert^2 \equiv 1,\quad \Delta\tau^2 = \Delta t^2 - \Delta x^2$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN`（[§38.12](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md#sec-ch38-spacetime-motion-equivalence-and-memory-schur-split)）

**自包含观察者五元组、有理结构信息时间与观察者即宇宙**（Port-Free Self-Contained Observer Pentad, Rational Structural Time & Observer Is Universe）

**本书几何直觉语言 (Geometric Intuition Term)：**
**零外部端口五元组 $\mathfrak{O}=(\mathcal{S},[-,-,-],\kappa,\mathcal{K}_0,\Phi_\varepsilon)$ 的自包含观察者公理化：以有理舒尔创新度加贝蒂环增量定义内禀结构时间 $\tau(\mathfrak{O})\in\mathbb{Q}_{\ge 0}$，并在按约定删去常值剩余类的忠实比较商中得到 $\mathfrak{O}\cong\mathcal{U}_\Omega$（`MODEL`）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul), [`rayKernel_eq_bornProbability_spinor`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound), [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently), [`face_cycle_exact`](lean:D5/S3/Combinatorics/Graph/PlanarMatching/RotationBoundary.face_cycle_exact), [`tetra_defects_incidence_repair_and_exactness`](lean:D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness), [`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification), [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel), [`unit_gram_overlap_characterization`](lean:D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization), [`concept_fiber_decomposition`](lean:D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition), [`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points), [`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\mathfrak{O} = (\mathcal{S},[-,-,-],\kappa,\mathcal{K}_0,\Phi_\varepsilon),\quad \tau(\mathfrak{O}) = \sum(\Delta\mathcal{I}_{\mathrm{Schur}} + \alpha_{\mathrm{topo}}\Delta\mathcal{I}_{\mathrm{topo}}) \in \mathbb{Q}_{\ge 0},\quad \mathfrak{O} \cong \mathcal{U}_\Omega$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL`（[§38.13](ch38-s13-self-contained-observer-definition-and-observer-is-universe.md#sec-ch38-self-contained-observer-definition-and-observer-is-universe)）

**康威 FRACTRAN 与三维非阿贝尔 $\Omega\text{-FRACTRAN}$ 观察者原生有理机器语言**（Conway's FRACTRAN & Non-Abelian $\Omega\text{-FRACTRAN}$ Observer Rational ISA）

**本书几何直觉语言 (Geometric Intuition Term)：**
**以正交素数绕数寄存器与整四元数有理旋子右分式表构建三维非阿贝尔 $\Omega\text{-FRACTRAN}$ 观察者原生语言：凭 $p=5$ 拉马努金素旋子分数裂口两拍分辨非对易词序**

**Lean 4 形式对象 / 锁定声明 GID：**
[`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals), [`prime_ledger_direction_and_groupification`](lean:D5/S3/Factorization/Embeddings/PrimeLedgerGroupification.prime_ledger_direction_and_groupification), [`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes), [`rational_recovered_from_sign_and_finite_valuations`](lean:D5/S3/Factorization/Embeddings/RationalValuationRecovery.rational_recovered_from_sign_and_finite_valuations), [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula), [`prime_log_rational_independence`](lean:D5/S3/Weil/PrimeAddress/PrimeLogIndependence.prime_log_rational_independence), [`prime_axis_escape`](lean:D5/S3/Axis/PrimeAxisEscape.prime_axis_escape), [`no_finite_dfao_for_exact_prime_division`](lean:D5/S3/Factorization/Automata/ExactPrimeDivisionNoDFAO.no_finite_dfao_for_exact_prime_division), [`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct), [`order_descent_criterion`](lean:D5/S3/Factorization/Combinatorics/PrimeWordOccupationDescent.order_descent_criterion), [`no_prime_history_reconstruction`](lean:D5/S3/Factorization/Combinatorics/PrimeWordOccupationDescent.no_prime_history_reconstruction), [`injective_iff_noncommuting`](lean:D5/S0/Computability/Coding/TwoWordCode.injective_iff_noncommuting), [`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`quaternionModel_noncommutative`](lean:D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.quaternionModel_noncommutative), [`code_fixed_point`](lean:D5/S0/Computability/CodeFixedPoint.code_fixed_point), [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\mathbf{\Psi}' = \mathbf{\Psi}\cdot\mathbf{A}_i\overline{\mathbf{B}_i}/\lVert\mathbf{B}_i\rVert^2 \in \mathbb{Z}^4,\quad \lVert\mathbf{\Psi}'\rVert^2 = \lVert\mathbf{\Psi}\rVert^2\cdot\frac{\lVert\mathbf{A}_i\rVert^2}{\lVert\mathbf{B}_i\rVert^2}$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL`（[§38.14](ch38-s14-omega-fractran-observer-rational-isa.md#sec-ch38-omega-fractran-observer-rational-isa)）

**静止画布与无腿球观察者：时空同一梯度、古尔斯特兰德—潘勒韦倾倒视界锥与惠勒—德维特无时间画布**（Static Canvas & Legless Sphere Observer: Unified Spacetime Gradient, Gullstrand–Painlevé Tilted Horizon Cone & Wheeler–DeWitt Timeless Canvas）

**本书几何直觉语言 (Geometric Intuition Term)：**
**静止全息画布 $\hat{\mathcal{H}}\lvert\mathbf{\Psi}\rangle=0$ 上的无腿三元球观察者：同一道保真度梯度 $\nabla\kappa$ 经记忆切口劈分为空间重力与时间推进，并在有理倾倒视界锥上呈现 $O(1)$ 焦点步进**

**Lean 4 形式对象 / 锁定声明 GID：**
[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv), [`kappa_eq_one_sub_dist_sq`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq), [`tri_eq_mul_inv_mul`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul), [`normSq_and_chebyshev`](lean:D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev), [`reflectionSeq_eq_pow`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.reflectionSeq_eq_pow), [`kappa_reflectionSeq_add`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonReflection.kappa_reflectionSeq_add), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least), [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation), [`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound), [`record_count_upper_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_count_upper_bound), [`ReversibleQram.correctness`](lean:D5/S3/Quantum/Routing/ReversibleQram.correctness), [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound), [`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently), [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\lVert\nabla_\parallel\kappa\rVert^2+\lVert\nabla_\perp\kappa\rVert^2=\lVert\nabla\kappa\rVert^2,\quad \bigl(\tfrac{\Delta r}{c\Delta T_{\mathrm{GP}}}, \tfrac{v_\perp}{c}\bigr)=\bigl(\beta_{\mathrm{loc}}\tfrac{1-u^2}{1+u^2}-\eta_{\mathrm{grad}}, \beta_{\mathrm{loc}}\tfrac{2u}{1+u^2}\bigr),\quad \hat{\mathcal{H}}\lvert\mathbf{\Psi}\rangle=0$

**认识论状态 (Status)：**
`LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN`（[§38.15](ch38-s15-static-canvas-and-legless-sphere-observer.md#sec-ch38-static-canvas-and-legless-sphere-observer)）

**恒定信息速率观察者、唱针式静态波纹解码与零根号凯莱有理引力钟慢**（Constant-Information-Rate Observer, Phonograph-Needle Static-Groove Decoding & Radical-Free Rational Cayley Gravity）

**本书几何直觉语言 (Geometric Intuition Term)：**
**恒定信息速率带宽分账 $\kappa_{\mathrm{self}}+\kappa_{\mathrm{mass}}+\kappa_{\mathrm{kin}}\equiv 1$ 与唱针式静态声槽解码：在各向同性有理负载 $\mu=\frac{r_s}{4R}$ 下导出零根号凯莱钟慢 $\frac{1-\mu}{1+\mu}$ 与向心波前折射（$3+1\mathrm{D}$ 引力动力学与视界幺正性仍 `OPEN` [@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one), [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit), [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure), [`rational_schur_complete`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_complete), [`rational_schur_min`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.rational_schur_min), [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg), [`quaternion_fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_deterministic), [`heap_norm_preserved`](lean:D5/S3/Quantum/AURICOmega/OmegaCayleyRotation.heap_norm_preserved), [`ReversibleQram.correctness`](lean:D5/S3/Quantum/Routing/ReversibleQram.correctness), [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null), [`bogoliubov_norm_conservation`](lean:D5/S3/Quantum/Bogoliubov/BogoliubovNormConservation.bogoliubov_norm_conservation), [`record_time_lower_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_time_lower_bound), [`record_count_upper_bound`](lean:D5/S3/QuantumBounds/FubiniStudyRecordTime.record_count_upper_bound), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities), [`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound), [`partition_inseparable_iff_kernel`](lean:D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\kappa_{\mathrm{self}} + \kappa_{\mathrm{mass}} + \kappa_{\mathrm{kin}} \equiv 1,\quad \frac{\Delta\tau}{\Delta t}\big|_{\kappa_{\mathrm{kin}}=0} = \frac{1-\mu}{1+\mu} \in \mathbb{Q},\quad v_{\mathrm{traverse}}(\mu) = \frac{1-\mu}{(1+\mu)^3} \in \mathbb{Q}$

**认识论状态 (Status)：**
`LEAN ✓ · 无公理` / `LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN`（[§38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md#sec-ch38-constant-info-rate-observer-and-rational-cayley-gravity)）

**AURIC 破晓词源、三价金相对论平面破缺与 `0 · 1/2 · 1` 观察者焦点签名**（AURIC Dawn Etymology, Trivalent Gold Relativistic Square-Planar Breaking & `0 · 1/2 · 1` Observer-Focus Signature）

**本书几何直觉语言 (Geometric Intuition Term)：**
**破晓词源、相对论 $D_{4h}$ 三价金 $5d^8$ 四极切片与 `0 · 1/2 · 1` 观察者焦点签名：对比 $5d^{10}$ 闭壳归零，将赤道半值接收视界与轴向 $d_2 F=0$ 记忆结晶脊线合拢（三代费米子参数与 AF-GUT 阈值仍 `OPEN` [@prob-ch34-sm-generations-and-couplings]、[@prob-ch39-af-gut-threshold-and-proton-stability]）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter), [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five), [`lps_hecke_traces`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces), [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube), [`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), [`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic), [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff), [`orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole), [`full_orbital_quadrupole`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.full_orbital_quadrupole), [`spin_two_character`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.spin_two_character), [`haar_evenChar_expectation`](lean:D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation), [`triad_left_absorption`](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption), [`p_omega_halts_at_22`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.p_omega_halts_at_22), [`DimensionRankRealization.exists_model_tfae`](lean:D5/S3/Quantum/AURICOmega/DimensionRankRealization.exists_model_tfae), [`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\mathbf{Q}(5d^{10}) = \mathbf{0},\quad \mathbf{Q}_{\mathrm{phys}}(5d^8) = \operatorname{diag}(-\tfrac{4}{7},-\tfrac{4}{7},+\tfrac{8}{7}) = \tfrac{12}{7}\mathbf{Q}_{\mathrm{Auric}},\quad \operatorname{kappaJetAt}(1) \approx \langle \tfrac{1}{2}, -\tfrac{1}{2}, \tfrac{1}{4}\rangle$

**认识论状态 (Status)：**
`LEAN ✓ · 无公理` / `LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN`（[§38.17](ch38-s17-auric-trivalent-gold-and-observer-focus-signature.md#sec-ch38-auric-trivalent-gold-and-observer-focus-signature)）

**三维真太极克利福德—霍普夫流形、零 π S 弧恒定速率律与 64 卦双侧旋子 Ω-FRACTRAN 极简门编码**（3D True *Taiji* Clifford–Hopf Manifold, Pi-Free Constant-Rate S-Arc Law & Minimal 64-Hexagram Bilateral Rotor Encoding in Ω-FRACTRAN）

**本书几何直觉语言 (Geometric Intuition Term)：**
**三维球面 $\mathbb{T}_3\cong S^3$ 沿平坦克利福德环面等分与霍普夫链环互锁切出太极双鱼眼、零 $\pi$ S 弧等长守恒，以及 $8\times 8=64$ 卦双侧有理旋转配 $M_6=30{,}030$ 与四枚手征赫维茨旋子门的极简编码（引力动力学、视界幺正性与三代参数仍 `OPEN` [@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]、[@prob-ch34-sm-generations-and-couplings]）**

**Lean 4 形式对象 / 锁定声明 GID：**
[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit), [`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff), [`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic), [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable), [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter), [`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one), [`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop), [`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff), [`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one), [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure), [`rayKernel_eq_hopf`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf), [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff), [`g120_spin_six_beat_orbit`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit), [`haar_evenChar_expectation`](lean:D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation), [`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals), [`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)

**一行核心不变量 / 恒等式 (One-Line Invariant)：**
$\kappa_+ + \kappa_- \equiv 1,\quad L_{\mathrm{S}} = \tfrac{1}{2}L_{\mathrm{outer}} + \tfrac{1}{2}L_{\mathrm{outer}} \equiv L_{\mathrm{outer}},\quad \langle\kappa\rangle_{64} = \tfrac{16}{64} = \tfrac{1}{4},\quad M_6 = 30{,}030$

**认识论状态 (Status)：**
`LEAN ✓ · 无公理` / `LEAN ✓` / `文献结果` / `手工推导` / `NUM` / `MODEL` / `OPEN`（[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates)）
