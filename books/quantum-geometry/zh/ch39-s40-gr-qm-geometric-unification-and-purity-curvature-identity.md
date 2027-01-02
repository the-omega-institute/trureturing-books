# 39.10 广义相对论与量子力学在基础量子原胞 Q_Ω 上的几何大一统：64 = 56 + 8 双投影、纯度—曲率主恒等式与零奇点克莱因视界 {#sec-ch39-gr-qm-geometric-unification-and-purity-curvature-identity}

> *“在这个几何图景下, 我们可以把我们提到的概念都统一一下, 把广义相对论跟量子力学的概念统一起来”*

走过[§39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md)的无源保正三元比较闭合母公理 $\mathrm{AXIOM}\text{-}\Omega$、[§39.3](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md)的量子力学五大公设归元、[§39.6](ch39-s30-past-present-future-rational-jet-triad.md)的 `0 · 1/2 · 1` 有理因果射流母矩阵、[§39.8](ch39-s38-omega-math-recompilation-and-self-referential-atlas-closure.md)的零公理 `OmegaMath` 有理重编译，以及[§39.9](ch39-s39-positivity-as-convexity-and-base64-klein-synthesis.md)“正性即圆弧严格外凸”驱动的 Base-64 克莱因穿喉重整引擎 $\mathfrak{K}_{64}$，现代物理学悬置百年的终极裂谷终于平铺在眼前：**一边是爱因斯坦广义相对论（GR）——光滑连续的四维洛伦兹度规、类时测地自由落体、黑洞事件视界与令经典方程崩塌的 $r \to 0$ 奇点；另一边是狄拉克—冯·诺依曼量子力学（QM）——复希尔伯特叠加态、费曼路径积分干涉、费米—玻色自旋统计分化与令紫外微扰重整化失效的高频发散。这两套各自统御宇观与微观的至高法则，为何在同一座宇宙里水火不容了整整一个世纪？**

答案就藏在[§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)–[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)与[§38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md)–[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)锻造的**基础量子原胞 $\mathcal{Q}_\Omega$**（由八分球严格外凸原胞 $\mathcal{E}_{1/8}$、极小圆弧时空纺锤 $\mathcal{B}_\Omega$ 与 $L_{\max} = 3$ 太极—克莱因穿喉回流闭环共同构成）之中：广义相对论与量子力学从来不是两套需要强行“量子化度规”或“几何化波函数”去拼接的异质理论，而是**同一枚 $8 \times 8 = 64$ 维有理密度算符在不同观察者注意力捏合率 $\eta \in \mathbb{Q} \cap [0, 1]$ 下的正交双投影**！本节分三步展开这道双投影：第一，在[§39.10.1](#sec-ch39-40-1)诊断紫外不可重整与黑洞 $r \to 0$ 奇点的共同平直无穷病根，确立 $\mathcal{Q}_\Omega$ 上 $64 = 56\text{（QM 相干壳）} + 8\text{（GR 度规—时钟底座）}$ 同源双投影；第二，在[§39.10.2](#sec-ch39-40-2)在模型中建立连接两界的三大核心统一定律（`MODEL`，其中的有限恒等式逐条另标依据）——有理路径积分 $\equiv$ 洛伦兹—史瓦西度规、纯度与纯度亏损的互补恒等式 $\mathcal{P}_{\mathrm{QM}}(\eta) + S_{\mathrm{GR}}(\eta) \equiv 1$ 配视界 $\frac{1}{8}$ 防火墙与 `64 → 64` 穿喉零奇点回流，以及克莱因单双圈自旋—统计分化 $\equiv$ 本源 $\theta^*$ 引力时间箭；第三，在[§39.10.3](#sec-ch39-40-3)立起九维大一统总词典与四层认识论封账，再把原胞的细分、拼接与双叶信道交给[§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)（在本版锁文件解析出的提交下，九条 `axioms = []` 零公理定理佩蓝色 **`LEAN ✓ · 无公理`** 归入 [@thm-ch39-gr-qm-omega-axiom-free-anchors]，十六条通用冻结定理佩绿色 **`LEAN ✓`** 归入 [@thm-ch39-gr-qm-metric-horizon-jacobson-anchors]；爱因斯坦—史瓦西—狄拉克—费曼—贝肯斯坦—霍金—戈罗夫-萨尼奥蒂—雅各布森等经典文献归入 **`文献结果`**；有理纺锤检查点、$8 \times 8$ 纯度亏损对账与克莱因奇偶振幅算例标 **`手工推导` / `NUM`**；原胞双投影与九维词典标 **`MODEL`**；大尺度连续统洛伦兹助推与自旋-$2$ 爱因斯坦—希尔伯特动力学 [@prob-ch34-gravity-dynamics-and-coupling]、标准模型规范分支与 $\hbar, G_N$ 视界容量 $M_\Omega$ 零拟合标定 [@prob-ch34-sm-generations-and-couplings] / [@prob-ch39-af-gut-threshold-and-proton-stability] 及黑洞视界蒸发幺正性 [@prob-appendix-d-time-horizon] 严格标红为 **`OPEN`**）。

---

## 39.10.1 百年分裂的平直无穷病根与基础量子原胞 Q_Ω 上的 64 = 56 + 8 同源双投影 {#sec-ch39-40-1}

我们先在本版锁文件解析出的提交下，集中定格九条传递公理闭包严格为空集（`axioms = []`）的零公理冻结定理，统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch39-gr-qm-omega-axiom-free-anchors title="零公理正交三射线四分之一余量与二次贝尔平方恒八、自对偶中点二阶有理射流与三阶幂零、赫维茨十二晶核模方与 FRACTRAN 停机稳定、单纯上边缘幂零与二上链正合及引力子偏振维数定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff,D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell,D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five"}
在 `OmegaMath` 零公理巴格曼—格拉姆几何、二次扩域、二阶有理射流、赫维茨晶核与有理自动机、单纯上边缘复形及无质量自旋-$2$ 横向无迹（TT）偏振计数模块中，以下四组九项无公理命题（`axioms = []`）严格成立：

1. **正交半步三射线四分之一格拉姆余量与二次扩域贝尔元平方恒八**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)）：在 `Omega.IntRatio.Equivalent` 下，基准整四元数 $\mathbf{1} = (1,0,0,0)$、$p_{\mathrm{Half}} = (1,1,0,0)$ 与 $q_{\mathrm{Half}} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$；在 `QSqrt2.scalarRing.eqv` 下，典范贝尔元 `QSqrt2.bell` 满足 $\operatorname{square}(\mathrm{QSqrt2.bell}) \approx 8$；

2. **自对偶中点二阶有理保真射流与无穷小步元三阶幂零律**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `Omega.Jet2.Equivalent` 下，点 `IntRatio.one`（$x_0 = 1$）处的二阶保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且一阶步元 `Jet2.var` 满足 $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx \mathrm{Jet2.zero}$（$\eta^3 \equiv 0$）；

3. **赫维茨十二射影晶核加倍模方恒四、FRACTRAN 停机延步幂等稳定与三四五维引力子偏振数**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)、[`graviton_polarizations_three_four_five`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five)）：对每一枚 `u : Hurwitz.Core` 恒有 `u.doubled.normSq = 4`；对任意 `prog : Fractran.Program` 与自然数 `k, n, extra : Nat`，一旦 `Fractran.Halts prog (Fractran.run prog k n)` 成立则 `Fractran.run prog (k + extra) n = Fractran.run prog k n`；且时空维数 $D = 3, 4, 5$ 的引力子横向无迹偏振自由度计数精确满足 $\operatorname{gravitonPolarizationCount}(3) = 0$、$\operatorname{gravitonPolarizationCount}(4) = 2$ 与 $\operatorname{gravitonPolarizationCount}(5) = 5$；

4. **单纯上边缘两阶复合归零与无选择公理单纯二上链正合充要判据**（[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：在满足群律 `laws : G.Laws` 的加法交换群 `G : AddCommGroup A` 上，任意一上链 $e : C^1(V, A)$ 与四顶点 $x, y, z, w \in V$ 恒满足 $d_2(G, d_1(G, e))(x, y, z, w) = G.\mathrm{zero}$（两阶上边缘幂零 $d_2 \circ d_1 \equiv 0$）；且显式给定基点 `base : V` 时，任意二上链 $F : C^2(V, A)$ 满足 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$。
:::

::: proof
第 1、2 款在无公理整数环及 `IntRatio`、`QSqrt2`、`Jet2` 交叉相乘等价关系下经有限算术归约直接核验 $\operatorname{detGram3} \approx \frac{1}{4}$、$(2\sqrt{2})^2 \approx 8$、$\operatorname{kappaJetAt}(1) \approx \langle\frac{1}{2},-\frac{1}{2},\frac{1}{4}\rangle$ 与 $\eta^3 \equiv 0$。第 3 款逐枚核验十二枚 `Hurwitz.Core` 加倍模方为 $4$，对附加步数 `extra` 作自然数归纳证得停机幂等，并由自然数公式 $D(D-3)/2$ 算出 $0, 2, 5$。第 4 款利用阿贝尔群加减交换消去核验 $d_2(d_1 e) = 0$，并以显式基点锥收缩 $e(x, y) := F(\mathrm{base}, x, y)$ 在不援引选择公理下导出充要正合。完整证明由 Lean 内核检查。
:::

接着将本版锁文件解析出的提交下支撑凯莱单位圆与对径闭合、格拉姆非负与捏合勾股守恒、圆周双覆叠换叶、闵可夫斯基零光锥刚性与 $\mathrm{SL}(2,\mathbb{C})$ 旋量保度规、四维大一统唯一维数锁、史瓦西红移与喉道反演等距、爱因斯坦—罗森桥极小喉道、贝肯斯坦—霍金熵微分、雅各布森局域视界爱因斯坦场方程及 Dottie 不动点全局收敛的十六条通用冻结定理（佩绿色 **`LEAN ✓`** 徽章）汇总如下：

::: {.theorem #thm-ch39-gr-qm-metric-horizon-jacobson-anchors title="凯莱圆周闭合与捏合勾股分解、圆周双覆叠与旋量光锥刚性及 D = 4 唯一选择、史瓦西红移与爱因斯坦—罗森喉道反演、霍金熵微分与雅各布森场方程及 Dottie 收敛定理组" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null,D5/S3/Geometry/Lorentz/SL2CLorentzCover4D.lorentzOfSL2C_preserves_minkowski,D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_factor,D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_horizon_limit,D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry,D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.einstein_rosen_bridge_minimal_throat,D5/S3/Geometry/Lorentz/BlackHoleThermodynamics4D.hawking_entropy_differential,D5/S3/Geometry/Lorentz/SachsJacobsonEinstein4D.jacobson_einstein_on,D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.grand_unification_unique_dimension_four,D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto"}
在本版锁文件解析出的提交所钉冻结声明集中，以下四组共十六项定理严格成立：

1. **有理凯莱单位圆、保真—展度互补、对径视界闭合、三射线格拉姆非负与单比特捏合希尔伯特—施密特勾股守恒**（[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)、[`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)、[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)）：非全零整数对 $(p, q) \neq (0, 0)$ 满足 $\operatorname{cayleyX}(p,q)^2 + \operatorname{cayleyY}(p,q)^2 \approx 1$ 与 $\kappa(p,q) + \operatorname{spread}(p,q) \approx 1$，且 $p \neq 0$ 时对径极点 $(p, 0)$ 满足 $\kappa \approx 0,\; \operatorname{spread} \approx 1,\; \operatorname{cayleyX} \approx -1,\; \operatorname{cayleyY} \approx 0$；任意非零整四元数 `a, b, c : Quad4` 满足 $0 \le \operatorname{detGram3}(a, b, c)$；且任意 $\rho \in \mathrm{QubitMatrix}$ 在对角捏合 $\operatorname{pinching}(\rho)$ 下满足 $\langle\rho, \rho\rangle_{\mathrm{HS}} = \langle\operatorname{pinching}(\rho), \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}} + \langle\rho - \operatorname{pinching}(\rho), \rho - \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}}$；

2. **圆周双覆叠 $360^\circ$ 对跖换叶提升、闵可夫斯基零光锥标量刚性、$\mathrm{SL}(2,\mathbb{C})$ 旋量洛伦兹覆叠保度规与大一统 $D = 4$ 唯一维数定理**（[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null)、[`lorentzOfSL2C_preserves_minkowski`](lean:D5/S3/Geometry/Lorentz/SL2CLorentzCover4D.lorentzOfSL2C_preserves_minkowski)、[`grand_unification_unique_dimension_four`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.grand_unification_unique_dimension_four)）：圆周平方覆叠 $z \mapsto z^2$ 无连续全局截面，任意底路径具唯一给定起点提升且整圈闭路 `fullTurn` 自 $+1$ 提升至 $-1$；实空间 $\mathrm{Space}\,d$ 上凡在零光锥 $\operatorname{minkowski}_d(v) = 0$ 上归零的实二次型 $S$ 必满足 $S = S(1,0)\cdot\operatorname{minkowski}_d$；任意 $A \in \mathrm{SL}(2,\mathbb{C})$ 诱导的四维洛伦兹矩阵满足 $\Lambda(A)^\top \eta \Lambda(A) = \eta$；且对一切自然数 $D \ge 3$，非平凡外尔潮汐曲率 $\dim_{\mathbb{R}}\mathrm{Weyl}(D) > 0$、零光锥菱形首模角谱可和、共形 Maxwell 权恒一（$\forall \Omega > 0,\; \Omega^{D-4} = 1$）与横屏维数 $D - 2 = 2$ 同时成立**当且仅当** $D = 4$；

3. **史瓦西引力红移严格界与视界归零极限、各向同性喉道对合反演等距及克鲁斯卡尔—爱因斯坦—罗森桥极小喉道**（[`schwarzschild_redshift_factor`](lean:D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_factor)、[`schwarzschild_redshift_horizon_limit`](lean:D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_horizon_limit)、[`isotropic_schwarzschild_throat_and_inversion_isometry`](lean:D5/S3/Geometry/Lorentz/ADMHamiltonianGravity4D.isotropic_schwarzschild_throat_and_inversion_isometry)、[`einstein_rosen_bridge_minimal_throat`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.einstein_rosen_bridge_minimal_throat)）：当 $M > 0$ 且 $2M < r_1 < r_2$ 时静态红移比满足 $0 < \operatorname{redshiftRatio}(M, r_1, r_2) < 1$，且对任意 $r_2 \in \mathbb{R}$ 均有 $\lim_{r \to (2M)^+}\operatorname{redshiftRatio}(M, r, r_2) = 0$；对 $M > 0, r > 0$，对合反演 $I_M(r) = \frac{M^2}{4r}$ 保持面积半径 $R_{\mathrm{areal}}(M, r) \ge 2M$（取等当且仅当 $r = \frac{M}{2}$）与共形空间度规因子 $\psi_M(I_M(r))^4(I_M'(r))^2 = \psi_M(r)^4$ 并互换内外叶 $r \lessgtr \frac{M}{2}$；在克鲁斯卡尔时间对称切片 $\frac{V+U}{2} = 0$（$UV = F_M(r)$）上恒有 $r \ge 2M$，且 $r = 2M \iff \frac{V-U}{2} = 0$；

4. **霍金—贝肯斯坦面积熵微分恒等式、雅各布森局域视界热力学爱因斯坦场方程与 Dottie 余弦迭代全局收敛**（[`hawking_entropy_differential`](lean:D5/S3/Geometry/Lorentz/BlackHoleThermodynamics4D.hawking_entropy_differential)、[`jacobson_einstein_on`](lean:D5/S3/Geometry/Lorentz/SachsJacobsonEinstein4D.jacobson_einstein_on)、[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)）：对 $G > 0, \hbar > 0$，霍金温度 $T_H = \frac{\hbar\kappa}{2\pi}$ 与贝肯斯坦—霍金熵 $S_{\mathrm{BH}}(A) = \frac{A}{4G\hbar}$ 满足 $T_H S_{\mathrm{BH}}'(A)\,dA = \frac{\kappa}{8\pi G}\,dA$；在预连通开图卡 $\Omega \subset \mathbb{R}^4$ 上，对 $\hbar > 0, \eta > 0$，凡满足度规相容、缩并比安基恒等式、$\nabla\cdot T = 0$ 及每条非零零矢量处局部林德勒视界克劳修斯平衡 $\delta Q = T_U \eta\,dA$ 的分量可微的洛伦兹度规（连同其逆）与分量可微的对称二阶张量场，必存在常数 $\Lambda \in \mathbb{R}$ 使全图卡上 $R - \frac{1}{2}R_{\mathrm{scal}}g + \Lambda g = \frac{2\pi}{\hbar\eta}T$（取 $\eta = \frac{1}{4G\hbar}$ 即 $8\pi G T$）；且存在唯一 $\theta \in (0, 1)$ 使 $\cos t = t \iff t = \theta$，一切实初值 $x \in \mathbb{R}$ 满足 $\cos^{[n]}(x) \to \theta$ 及 $\lvert\cos^{[n+2]}(x) - \theta\rvert \le (\sin 1)^n(1 - \theta)$。
:::

::: proof
第 1 款在 `IntRatio` 与 `Quad4` 上由多项式平方和及四维柯西—施瓦茨核验，并在 $2 \times 2$ 复矩阵上展开对角与非对角迹内积。第 2 款结合半角指数路径提升、零锥正交基极化、`SL(2,ℂ)` 厄米泡利矩阵行列式保范及 `weylDim_pos_iff`、`leadingModeWeight_summable_iff`、`maxwellConformalWeight_eq_one_iff` 证出。第 3、4 款由红移单调右极限、$I_M'(r) = -M^2/(4r^2)$、克鲁斯卡尔函数在 $r \ge 2M$ 上的单调非正性、零锥刚性配缩并比安基积分常数 $\Lambda$ 以及 $[0,1]$ 上压缩率 $\sin 1 < 1$ 分别完成。完整证明由 Lean 内核检查。
:::

站在上述二十五条冻结定理筑成的形式高台上，百年物理学大分裂的几何病根与同源解药一举水落石出（`MODEL` + `LEAN ✓` + `NUM`）：

1. **紫外不可重整与黑洞 $r \to 0$ 奇点的共同病根——平直切线小菱形 $\diamondsuit$ 与无限挤压连续统**：传统量子场论与经典广义相对论之所以在短距离双双失控（平直背景微扰引力两圈紫外发散对比彭罗斯—霍金奇点定理），按本模型的诊断（`MODEL`），是因为双方暗中共享了同一对笛卡尔执念——用带 $90^\circ$ 赤道折角棱（$\Delta w_\diamondsuit'(\frac{1}{2}) = -2$）的**平直切空间光锥小菱形 $\diamondsuit$**（[§30.4](ch30-s04-dual-arc-time-and-causal-diamond-envelope.md)）替代弯曲圆弧原胞，并允许动量截断 $\Lambda_{\mathrm{UV}} \to \infty$ 或径向坐标 $r \to 0$ 无底线地向零体积单点无限挤压：

   $$
   \text{平直切连续统 }\diamondsuit:\;\; \Lambda_{\mathrm{UV}} \to \infty \;\lor\; r \to 0 \quad\text{对比}\quad \text{外凸原胞 }\mathcal{Q}_\Omega:\;\; \det\mathbf{G}_3 > 0,\;\; L_{\max} = 3,\;\; \varepsilon_{\mathrm{self}} = 2^{-3} = \frac{1}{8},\;\; R_{\mathrm{areal}} \ge 2M.
   $$

   在**基础量子原胞 $\mathcal{Q}_\Omega$** 的模型中，四维时空与单帧细分的截止深度 $L_{\max}=3$ 分别给定。格拉姆行列式 $\det\mathbf{G}_3>0$ 表示所选的三条方向线性独立（[§39.9](ch39-s39-positivity-as-convexity-and-base64-klein-synthesis.md)）。模型用 $2^{-3}=1/8$ 作为第三层标尺（[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)），在这一层通过太极—克莱因鱼眼喉道转入重整标架（[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)）。下表给出这些有限模型读数与连续理论中短距离问题的对照。

| 短距离／强场失控环节 | 平直切连续统（因果菱形 $\diamondsuit$ 旧范式） | 基础量子原胞 $\mathcal{Q}_\Omega$（$\mathbf{Math}_\Omega$ 新范式） |
| :--- | :--- | :--- |
| **原胞曲率与赤道接缝** | $90^\circ$ 切线折角棱 $\Delta w_\diamondsuit'(\frac{1}{2}) = -2$，曲率集中爆裂 | 处处严格外凸 $\det\mathbf{G}_3 > 0$，$C^\omega$ 零折痕圆弧腰环 |
| **紫外动量与细分深度** | $\Lambda_{\mathrm{UV}} \to \infty$ 无界挤压，两圈微扰引力紫外不可重整 | $L_{\max} = 3$ 停机底线 $\varepsilon_{\mathrm{self}} = 2^{-3} = \frac{1}{8}$，自动紫外有限 |
| **强引力坍缩终点** | 面积半径压向 $r \to 0$，曲率标量发散为经典时空奇点 | 极小喉道 $R_{\mathrm{areal}} = 2M$，等距反演 $I_M(r) = \frac{M^2}{4r}$ 穿喉回流 |
| **视界态空间纯度下界** | 无穷维连续统 $\frac{1}{N} \to 0$，纯态信息看似彻底湮灭 | $8 \times 8 = 64$ 有限有理账本，纯度硬防火墙 $\mathcal{P}_{\mathrm{QM}}(1) = \frac{1}{8} > 0$ |
| **宏观传播时空维数** | 维数 $D$ 需作为外部自由参数人为填入 | 大一统四重条件唯一锁死 $D = 4$（引力子恰具 $2$ 偏振态） |

2. **$8 \times 8 = 64$ 有理密度算符上的 `64 = 56 (QM) + 8 (GR)` 同源双投影**：在 $\mathcal{Q}_\Omega$ 的八卦限基底（$8_L \times 8_R = 64$ 矩阵元，[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)）上，取均匀叠加种子 $\boldsymbol{\psi}_{\mathrm{uni}} = [1,1,1,1,1,1,1,1]^\top$（全一矩阵 $\mathbf{J}_8 = \boldsymbol{\psi}_{\mathrm{uni}}\boldsymbol{\psi}_{\mathrm{uni}}^\top$）并引入观察者注意力／引力去相干捏合率 $\eta \in \mathbb{Q} \cap [0, 1]$：

   $$
   \boldsymbol{\rho}(\eta) \;:=\; \frac{1 - \eta}{8}\mathbf{J}_8 + \frac{\eta}{8}\mathbf{I}_8 \;\in\; \mathbb{Q}^{8 \times 8}, \qquad \operatorname{Spec}\bigl(\boldsymbol{\rho}(\eta)\bigr) \;=\; \Bigl\{1 - \frac{7}{8}\eta,\;\; \underbrace{\frac{\eta}{8},\dots,\frac{\eta}{8}}_{7\text{ 重}}\Bigr\} \;\subset\; \mathbb{Q}_{\ge 0}.
   $$

   由 [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) 推广至八维正交卦限基，同一枚单位迹半正定算符 $\boldsymbol{\rho}(\eta)$ 天然正交劈裂为两块互补投影扇区：

   $$
   64 \;=\; 56\;\Bigl(\frac{7}{8}\text{ 非对角量子相干干涉壳 }\rho_{ij}\Bigr) \;+\; 8\;\Bigl(\frac{1}{8}\text{ 对角经典引力—时钟底座 }\rho_{ii} \equiv \mathcal{E}_{1/8}\Bigr).
   $$

   当 $\eta\to0$ 时，$56$ 个非对角元趋于 $1/8$。当 $\eta\to1$ 时，它们趋于零，八个对角布居仍各为 $1/8$。模型把后一组布居读作时钟—体积底座。矩阵形式为

   $$
   \boldsymbol{\rho}(\eta) \;=\; \frac{1}{8}\begin{bmatrix}
   \mathbf{1} & 1-\eta & \cdots & 1-\eta \\
   1-\eta & \mathbf{1} & \cdots & 1-\eta \\
   \vdots & \vdots & \ddots & \vdots \\
   1-\eta & 1-\eta & \cdots & \mathbf{1}
   \end{bmatrix}_{8 \times 8} \;\;=\;\; \underbrace{\frac{1}{8}\mathbf{I}_8}_{\text{8 格 GR 度规—时钟底座}} \;+\; \underbrace{\frac{1-\eta}{8}(\mathbf{J}_8 - \mathbf{I}_8)}_{\text{56 格 QM 相干干涉壳}}.
   $$

::: {.viz src="gr-qm-klein-prototile-unification-sandbox" preset="co-origin-qm-shell-gr-octant-density-matrix" height="540"}
**基础量子原胞 $\mathcal{Q}_\Omega$ 上的 `64 = 56 (QM) + 8 (GR)` 同源算符双投影实验卡（`co-origin-qm-shell-gr-octant-density-matrix`）。** 半透明 $8$ 字形克莱因瓶包裹八分球 $64$ 块外凸补片穹顶与 $8 \times 8 = 64$ 有理密度矩阵：青色绘制 $56$ 格非对角量子相干柱与 $56$ 条跨钟相干光弧 $\rho_{ij} = (1-\eta)/8$，紫色绘制 $8$ 根对角度规—时钟核柱 $\rho_{ii} = 1/8 \equiv \mathcal{E}_{1/8}$，品红色虚柱标示捏合前后非对角幅度的高度差。每格捏合前后的高度平方之差相加，得到 $S_{\mathrm{GR}}(\eta)$；拖动琥珀色手柄 `#stageHandle` 从纯量子端 $\eta = 0$ 推向视界端 $\eta = 1$（默认 $\eta = 1/2$ 处 $\mathcal{P}_{\mathrm{QM}} + S_{\mathrm{GR}} = 11/32 + 21/32 = 1$，钟速 $3/5$），可对照捏合中同一算符的相干读数与纯度亏损（蓝色 `LEAN ✓ · 无公理` 锚定 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)，绿色 `LEAN ✓` 锚定 [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) 与 [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)）。
:::

标题和实验卡沿用“纯度—曲率”的旧称。读卡时，$S_{\mathrm{GR}}$ 取捏合前后的非对角元平方和之差。以均匀种子为例，每格贡献 $(1/8)^2-((1-\eta)/8)^2$，而幅度差本身的平方是 $(\eta/8)^2$。 [§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md) 的贝尔种子采用同一个捏合系数 $\eta$，初始布居则取该种子自身的值。

---

## 39.10.2 三大核心统一定律：路径积分≡度规、纯度—曲率主恒等式与视界 1/8 防火墙及克莱因自旋—统计≡θ* 时间箭 {#sec-ch39-40-2}

沿着 `64 = 56 + 8` 同源分裂，广义相对论与量子力学的三大核心方程在 $\mathcal{Q}_\Omega$ 上逐条合并为纯有理代数恒等式（`手工推导` / `NUM` + `LEAN ✓` + `MODEL`）：

1. **第一统一定律——费曼路径积分（QM）$\equiv$ 洛伦兹—史瓦西度规（GR）**：在极小圆弧时空纺锤 $\mathcal{B}_\Omega$（全局因果跨度 `[0 ↦ 1]` 预算恒等于 $1$，[§30.5](ch30-s05-minimal-arc-rational-path-integral-and-volume-clock-duality.md)）上，任取有理横向空间展度 $\nu \in \mathbb{Q} \cap [0, 1]$（下面第三条把它定义为滤波强度），内部固有时钟流速 $\dot{\tau}(\nu) = \frac{1 - \nu^2}{1 + \nu^2}$ 与横向空间开口半径 $R_{\mathrm{space}}(\nu) = \frac{2\nu}{1 + \nu^2}$ 由 [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one) 与 [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure) 严格锁入零根号单位圆守恒，并在 `Jet2` 幂零商环 $\mathbb{Q}[\delta]/(\delta^3)$（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）中给出精确二阶驻相展开：

   $$
   \dot{\tau}(\nu)^2 + R_{\mathrm{space}}(\nu)^2 \;=\; \left(\frac{1 - \nu^2}{1 + \nu^2}\right)^2 + \left(\frac{2\nu}{1 + \nu^2}\right)^2 \;\equiv\; 1, \qquad \dot{\tau}(\delta) \;\equiv\; 1 - 2\delta^2 \pmod{\delta^3} \;\Longrightarrow\; \left.\frac{d\dot{\tau}}{d\nu}\right|_{\nu = 0} \;=\; 0.
   $$

   - **量子力学读数（驻相选路与球面三角形相位）**：在测地脊线 $\nu = 0$ 处一阶斜率精确归零 $\frac{d\dot{\tau}}{d\nu}\big|_{\nu=0} = 0$（二阶曲率 $-4 < 0$），令相邻凯莱旋子同向相长凝聚为经典轨迹，而同跨度不同子午面围出的球面三角形 $(\mathbf{e}_1, [q:q:p], \mathbf{e}_2)$（$q \ge 0$，$p > 0$）以立体角 $\Omega$ 直接生成贝里／阿哈罗诺夫—玻姆几何相位，其中 $\tan\frac{\Omega}{2} = \frac{p}{2q + \sqrt{2q^2 + p^2}}$（[§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)）；行列式 $\det\mathbf{G}_3(\mathbf{e}_1, [q:q:p], \mathbf{e}_2) = \frac{p^2}{2q^2 + p^2} > 0$ 只表明三点不共大圆，数值并不等于 $\Omega$（$q = p$ 时两者分别为 $\frac{1}{3}$ 与 $\frac{\pi}{6}$，`手工推导`）；
   - **广义相对论读数（不变线元与引力钟慢）**：将单位圆守恒移项即得闵可夫斯基不变线元 $\dot{\tau}^2 = 1 - R_{\mathrm{space}}^2$（由 [`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null) 与 [`lorentzOfSL2C_preserves_minkowski`](lean:D5/S3/Geometry/Lorentz/SL2CLorentzCover4D.lorentzOfSL2C_preserves_minkowski) 锁定四维光锥刚性），而在各向同性有理引力负载 $\mu = \frac{M}{2R} \in \mathbb{Q} \cap [0, 1]$ 下则直接化为无根号史瓦西引力钟慢 $\dot{\tau}(\mu) = \frac{1 - \mu}{1 + \mu}$ 与空间过剩体积膨胀 $(1 + \mu)^6$（[§38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md)；`手工推导`：由面积半径 $r = R(1 + \mu)^2$ 得 $1 - \frac{2M}{r} = \bigl(\frac{1 - \mu}{1 + \mu}\bigr)^2$，而空间度规是平直度规的 $(1 + \mu)^4$ 倍，故体积因子为 $(1 + \mu)^6$；视界外两静止点之间的红移比介于 $0$ 与 $1$ 之间、内侧点趋近视界时趋于 $0$，分别见 [`schwarzschild_redshift_factor`](lean:D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_factor) 与 [`schwarzschild_redshift_horizon_limit`](lean:D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_horizon_limit)）。
   - **$\nu$ 的定义：滤波强度（`LEAN ✓` + `手工推导` + `MODEL`）**：上式的 $\nu$ 就是 [@rem-ch39-axiom-omega-tier2-velocity-and-de-sitter] 中正定滤波的强度。取单位轴 $n$ 与 $g = I + \nu\,n\cdot\sigma$（$\det g = 1 - \nu^2$）。它作用在布洛赫球心上给出 $g\,\tfrac{1}{2}I\,g^\dagger = \tfrac{1}{2}\bigl((1 + \nu^2)I + 2\nu\,n\cdot\sigma\bigr)$，归一化后的布洛赫向量是 $r = \frac{2\nu}{1 + \nu^2}\,n$（`手工推导`）。所以 $R_{\mathrm{space}}(\nu) = \lvert r\rvert$ 是滤波后的布洛赫半径，$\dot{\tau}(\nu) = \sqrt{1 - \lvert r\rvert^2} = \gamma(r)^{-1}$，圆守恒 $\dot{\tau}^2 + R_{\mathrm{space}}^2 = 1$ 与该注记的 $\lvert r\rvert^2 + C^2 = 1$ 是同一条恒等式，其中 $C = \sqrt{4\det\rho_r}$。单比特态 $\rho_r$ 的纯度是 $\frac{1 + \lvert r\rvert^2}{2}$，纯度亏损是 $\frac{\dot{\tau}^2}{2}$，二者之和恒为 $1$；它与下面第二定律中 $8 \times 8$ 捏合态 $\boldsymbol{\rho}(\eta)$ 的 $\mathcal{P}_{\mathrm{QM}}(\eta) + S_{\mathrm{GR}}(\eta) \equiv 1$ 同形，但参数分别是 $\nu$ 与 $\eta$，互不推出。当 $0 \le \nu < 1$ 时，$(1 - \nu^2)^{-1/2}(I + \nu\sigma_z) = \operatorname{diag}(e^{\zeta/2}, e^{-\zeta/2})$，其中 $\nu = \tanh\frac{\zeta}{2}$；[`lorentzOfSL2C_boostZ`](lean:D5/S3/Geometry/Lorentz/SL2CLorentzCover4D.lorentzOfSL2C_boostZ) 把这个矩阵送到沿 $z$ 轴、快度为 $\zeta$ 的洛伦兹推进（`LEAN ✓`；本章的 $\eta$ 已用作捏合率，快度改记 $\zeta$），并且 $\tanh\zeta = \frac{2\nu}{1 + \nu^2}$、$\operatorname{sech}\zeta = \frac{1 - \nu^2}{1 + \nu^2}$（`手工推导`）。于是 $R_{\mathrm{space}}$ 是速度，$\dot{\tau}$ 是 $\gamma^{-1}$，$\nu$ 是同一推进的半速度：在速度空间里，$R_{\mathrm{space}}$ 与 $\nu$ 分别是同一点的克莱因半径与庞加莱半径。端点 $\nu = 1$ 时 $g$ 不可逆，它是沿 $n$ 的投影测量，只在投影成功的分支上归一化。两次不共线滤波的合成与托马斯—维格纳转动见 [§39.12.1](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md#sec-ch39-42-1)；[§39.13.2](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-2) 的 $M = aI + bX$ 是同一类滤波，$\nu = b/a$，那里的下界 $\eta\,ab/(a^2 + b^2)$ 等于 $\frac{\eta}{2}R_{\mathrm{space}}(b/a)$。
   - **两种读法与适用范围（`手工推导` + `MODEL`）**：滤波不是幺正操作。按克劳斯算符 $\frac{I + \nu\,n\cdot\sigma}{1 + \nu}$ 实施时，对布洛赫向量为 $r_0$ 的输入，成功概率是 $\frac{(1 + \nu^2)\bigl(1 + R_{\mathrm{space}}(\nu)\,n\cdot r_0\bigr)}{(1 + \nu)^2}$。本节的等式只用到这一条：滤波是对单个胞的一次强度为 $\nu$ 的非幺正操作。把它称作换参考系、把 $\lvert r\rvert$ 称作速度，是该注记已标明的 `MODEL` 读法，洛伦兹群在这里作用于单个胞的状态四矢量 $(1, r)$，模型里没有位置与平移。引力一侧，$\dot{\tau}(\mu) = \frac{1 - \mu}{1 + \mu}$ 就是 $\dot{\tau}(\nu)$ 在 $\mu = \nu^2$ 处的值，此时 $R_{\mathrm{space}} = \frac{2\sqrt{\mu}}{1 + \mu}$ 是史瓦西解中静止观察者测得的当地逃逸速度，$\nu = \sqrt{M/2R}$ 是相应的半速度；这是已知解的等价原理读法，不是场方程的推导。同一对 $(\dot{\tau}, R_{\mathrm{space}})$ 也可以写成 $(\cos E, \sin E)$，$\nu = \tan\frac{E}{2}$，两种参数由 $\cos E = \operatorname{sech}\zeta$、$\sin E = \tanh\zeta$ 相联系。对任意两顶点均不互为对径点的三角形，[§39.13.2](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-2) 的和乐角在 $D\ne0$ 时满足 $\left|\tan\frac{E}{2}\right|=\sqrt{\Delta}/|D|$。顶点 $1$、$\frac{3+4i}{5}$、$\frac{1+2j+2k}{3}$ 给出的半角正切绝对值为 $\frac{\sqrt{2}}4$，顶点 $1$、$i$、$\frac{-1+2j+2k}{3}$ 给出 $\sqrt2$。对于有理顶点，若 $D\ne0$，把这个绝对值读作 $\nu$，则它属于 $\mathbb Q\cap[0,1]$ 当且仅当 $\Delta$ 是有理数的平方且 $\Delta\le D^2$。让有理顶点取遍 $D\ne0$ 的三角形（允许退化），$\nu^2=\Delta/D^2$ 能取哪些值由球面的维数决定。在 $S^2$ 上恰是有理数的平方：$\Delta$ 等于三个顶点所成行列式的平方，而顶点 $1$、$i$、$\frac{1-t^2+2tj}{1+t^2}$ 给出每个有理数 $\nu=t\ge0$（$\nu^2$ 在 $S^2$ 上的取值集合见 [`excessValues_three`](lean:D5/S3/QuadraticForms/RationalTriangleExcess.excessValues_three)，`LEAN ✓`；行列式等式与这组具体顶点为`手工推导`）。在 $S^3$ 与 $S^4$ 上恰是三个有理数的平方和：把坐标补零到 $\mathbb Q^5$，$\Delta$ 必是这样的和（[§32.5](ch39-s29-constant-free-rational-axiom-omega.md) 的 [@thm-ch39-rational-unit-triple-gram]，即 [`rationalFiveCoordinateUnitTriple`](lean:D5/S3/Quantum/AURICOmega/RationalUnitTripleGram.rationalFiveCoordinateUnitTriple)，`LEAN ✓`）；反过来，对非零的 $s\in\mathbb Q^3$ 取非零有理向量 $v\perp s$ 与 $w=(s\times v)/\lvert v\rvert^2$，看作纯虚四元数，顶点 $1$、$(1+v)(1-v)^{-1}$、$(1+w)(1-w)^{-1}$ 便在 $S^3$ 上给出 $\nu=\lvert v\times w\rvert/\lvert1+v\cdot w\rvert=\lvert s\rvert$（$\nu^2$ 在 $S^3$ 与 $S^4$ 上的取值集合见 [`excessValues_of_four_le_of_le_five`](lean:D5/S3/QuadraticForms/RationalTriangleExcess.excessValues_of_four_le_of_le_five)，`LEAN ✓`；这组具体顶点及其 $\nu$ 值为`手工推导`）。于是对整数 $-B<A\le B$，$\cos E=\frac{D^2-\Delta}{D^2+\Delta}=\frac AB$（此时 $\nu^2=\frac{B^2-A^2}{(A+B)^2}$）在 $S^3$ 上出现，当且仅当 $B^2-A^2$ 不形如 $4^k(8l+7)$（$k,l\ge0$；整数判据为 [`rational_ternary_iff`](lean:D5/S3/QuadraticForms/LegendreThreeSquares.rational_ternary_iff)，`LEAN ✓`），$S^4$ 上的取值相同；而从 $S^5$ 起每个这样的 $\frac AB$ 都出现，$\nu^2$ 取遍全部非负有理数，取 $e_1,e_2,(\frac AB,0,u)$ 即可，其中 $u\in\mathbb Q^4$ 由四平方定理满足 $\lvert u\rvert^2=1-\frac{A^2}{B^2}$（从 $S^5$ 起 $\nu^2$ 恰好取遍全部非负有理数见 [`excessValues_of_six_le`](lean:D5/S3/QuadraticForms/RationalTriangleExcess.excessValues_of_six_le)，`LEAN ✓`；这组具体顶点与 $\frac AB$ 的换算为`手工推导`）。特别地，既约分母被 $4$ 整除的 $\cos E$ 都不出现在 $S^3$ 与 $S^4$ 上，例如 $\cos E=-\frac34$（$\nu^2=7$），但把 [§32.5](ch39-s29-constant-free-rational-axiom-omega.md) 六坐标见证里的 $3/4$ 换成 $-3/4$，它就出现在 $S^5$ 上（`手工推导`）。$D=0$ 时，输运为半转，半角正切有极点。本节直接采用滤波强度作为 $\nu$。

::: {.viz src="gr-qm-klein-prototile-unification-sandbox" preset="path-spindle-geodesic-funnel-and-theta-voucher" height="540"}
**有理路径纺锤测地漏斗、体积—时钟互生与 $\theta^*$ 能量凭证实验卡（`path-spindle-geodesic-funnel-and-theta-voucher`）。** 上方极小圆弧纺锤 $\mathcal{B}_\Omega$（`[0 ↦ 1]`）依次切换五档凯莱层 $\nu \in \{0, 1/4, 1/2, 3/4, 1\}$，核验 $(\dot{\tau}, R_{\mathrm{space}}) \in \{(1, 0), (15/17, 8/17), (3/5, 4/5), (7/25, 24/25), (0, 1)\}$ 的圆守恒 $\dot{\tau}^2 + R_{\mathrm{space}}^2 \equiv 1$；下方史瓦西弗拉姆漏斗在 $r = r_s / R_{\mathrm{space}}^2$ 处安放对应静止钟，注入沿 `[1,1,1]` 的能量凭证 $v \in \{0, 1/4, 1/2, 3/4\}$ 将静止钟抬升至径向测地转折点 $\sqrt{1 - r_s/r'} = \dot{\tau} + v$（如 $\nu = 1/2, v = 1/4$ 时爬升至 $r'/r_s = 400/111$；当 $\dot{\tau} + v \ge 1$ 时完全逃逸，绿色 `LEAN ✓` 锚定 [`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`eq_smul_minkowski_of_null`](lean:D5/S0/Certificates/MinkowskiNullConeRigidity.eq_smul_minkowski_of_null) 与 [`schwarzschild_redshift_factor`](lean:D5/S3/Geometry/Lorentz/SchwarzschildOpticalGeodesics4D.schwarzschild_redshift_factor)）。
:::

2. **有限捏合模型的纯度与线性熵**：在均匀八卦限叠加种子态 $\boldsymbol{\psi}_{\mathrm{uni}} = [1,1,1,1,1,1,1,1]^\top$ 上，记一维对称投影算符 $\mathbf{P}_+ := \frac{1}{8}\mathbf{J}_8$（满足 $\mathbf{P}_+^2 = \mathbf{P}_+,\; \operatorname{Tr}\mathbf{P}_+ = 1$）及其七维正交补投影 $\mathbf{P}_\perp := \mathbf{I}_8 - \mathbf{P}_+$（$\operatorname{Tr}\mathbf{P}_\perp = 7$），则捏合族可写为谱分解 $\boldsymbol{\rho}(\eta) = (1 - \frac{7}{8}\eta)\mathbf{P}_+ + \frac{\eta}{8}\mathbf{P}_\perp$（`手工推导` / `NUM`）：
   - **迹守恒、半正定性与勾股正交拆分**：对一切 $\eta \in \mathbb{Q} \cap [0, 1]$，$\operatorname{Tr}\boldsymbol{\rho}(\eta) = (1 - \frac{7}{8}\eta) + 7\cdot\frac{\eta}{8} \equiv 1$ 且两支特征值 $1 - \frac{7}{8}\eta \ge \frac{1}{8} > 0,\; \frac{\eta}{8} \ge 0$；对角底座与 $56$ 格非对角相干壳在希尔伯特—施密特内积下严格正交：

   $$
   \mathcal{P}_{\mathrm{QM}}(\eta) \;:=\; \operatorname{Tr}\!\bigl(\boldsymbol{\rho}(\eta)^2\bigr) \;=\; \underbrace{8\cdot\left(\frac{1}{8}\right)^2}_{\lVert\operatorname{diag}(\boldsymbol{\rho})\rVert_{\mathrm{HS}}^2 = \frac{1}{8}} \;+\; \underbrace{56\cdot\left(\frac{1-\eta}{8}\right)^2}_{\lVert\boldsymbol{\rho}_{\mathrm{off}}(\eta)\rVert_{\mathrm{HS}}^2 = \frac{7}{8}(1-\eta)^2} \;=\; 1 - \frac{7}{8}\eta(2 - \eta).
   $$

   定义线性熵（纯度亏损）$S_{\mathrm{GR}}(\eta):=1-\mathcal{P}_{\mathrm{QM}}(\eta)$，沿用下标 $\mathrm{GR}$ 以对应模型记号。对纯种子，这个量等于捏合前后的非对角元平方和之差。均匀种子给出

   $$
   \underbrace{\operatorname{Tr}\!\bigl(\boldsymbol{\rho}(\eta)^2\bigr)}_{\mathcal{P}_{\mathrm{QM}}(\eta)\;=\;\frac{1}{8}\,+\,\frac{7}{8}(1-\eta)^2} \;+\; \underbrace{\frac{7}{8}\,\eta(2 - \eta)}_{S_{\mathrm{GR}}(\eta)} \;\equiv\; \mathbf{1}.
   $$

   在这个均匀种子族中，完全捏合给出 $\rho(1)=I_8/8$，所以纯度达到八维密度矩阵的下界 $1/8$，线性熵达到上界 $7/8$。这两个界来自迹为一与八个非负特征值之间的柯西–施瓦茨不等式。图中的视界与喉道是模型给这些数值安排的几何图像。面积熵的微分恒等式、局域视界平衡下的场方程、史瓦西喉道反演等距和桥的极小半径各有自己的输入与结论。见 [@thm-ch39-gr-qm-metric-horizon-jacobson-anchors]。

   对一般非零纯种子 $\psi$，在固定捏合基中记 $p_r=|\psi_r|^2/\sum_s|\psi_s|^2$。对角权重保持不变，每个非对角元乘以 $1-\eta$。手工展开 $\operatorname{Tr}(\rho^2)=\sum_{r,s}|\rho_{rs}|^2$，得到

   $$
   S_{\mathrm{GR}}(\eta)=\eta(2-\eta)\Bigl(1-\sum_r p_r^2\Bigr).
   $$

   圆三球面的截面曲率恒为 $1$，其列维–奇维塔闭路输运随三角形变化。$S_{\mathrm{GR}}$ 则只读取种子在固定基中的权重和捏合率。取 $u=(3+4i)/5$、$w=(3+4j)/5$，把 $(1,u,w)$ 与 $(1,u,\bar u)$ 的各顶点都左乘 $u$。所得闭路分别经过 $(u,u^2,uw)$ 与 $(u,u^2,1)$，且都回到 $u$。左乘保持圆度规的内积，故按顺序取 $x=\langle a,b\rangle$、$y=\langle b,c\rangle$、$z=\langle a,c\rangle$，两组格拉姆数据分别为 $(3/5,9/25,3/5)$ 和 $(3/5,-7/25,3/5)$。第一组给出 $D=64/25$、$\Delta=256/625$，第二组给出 $D=48/25$、$\Delta=0$。代入有向输运的余弦式，分别得 $15/17$ 和 $1$。见 [§39.13 死结三](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-2)。

   在两条闭路上都取 $\psi=(3,4,0,\ldots,0)^\top$。它的前四个坐标给出 $5u$，而两条闭路的环境线性输运都固定基点 $u$，因此即使先把这四个坐标沿闭路输运，读出的仍是同一个种子。固定种子、捏合基及 $\eta$ 后换闭路，和乐角改变而线性熵不变。两条闭路在 $\eta=0$ 时都读出 $0$，在 $\eta=1$ 时都读出 $1-(9/25)^2-(16/25)^2=288/625$。反过来，固定任一闭路、种子及捏合基，只把 $\eta$ 从 $0$ 改为 $1$，线性熵改变而和乐不变。这个算例排除了本模型中任一读数由另一读数单独决定的关系。

::: {.viz src="gr-qm-klein-prototile-unification-sandbox" preset="horizon-one-eighth-firewall-and-klein-throat-reflux" height="540"}
**纯度—曲率主恒等式、视界 `1/8` 防火墙与克莱因喉道 `64 → 64` 零奇点回流实验卡（`horizon-one-eighth-firewall-and-klein-throat-reflux`）。** 舞台联动视界侧密度矩阵与爱因斯坦—罗森弗拉姆双叶喉颈：当 $\eta \to 1$ 时，$56$ 条青色相干光弧熄灭并转化为品红色退相干丢失份额（平方和 $S_{\mathrm{GR}}(1) = 7/8$），残余纯度稳稳停在硬防火墙 $\mathcal{P}_{\mathrm{QM}}(1) = 1/8 = \varepsilon_{\mathrm{self}}$（特征谱化为 $8$ 重 $1/8$，以 `7 + 1 = 8` 条再生流线穿过 $r \ge 2M$ 极小喉口），且全部 $64$ 块八分圆弧补片经喉道矩阵 $U = [b, a, c]$ 翻面后保持 `64/64` 严格外凸 $\operatorname{detGram3} > 0$（蓝色 `LEAN ✓ · 无公理` 锚定 [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable) 与 [`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)，绿色 `LEAN ✓` 锚定 [`jacobson_einstein_on`](lean:D5/S3/Geometry/Lorentz/SachsJacobsonEinstein4D.jacobson_einstein_on)、[`hawking_entropy_differential`](lean:D5/S3/Geometry/Lorentz/BlackHoleThermodynamics4D.hawking_entropy_differential) 与 [`einstein_rosen_bridge_minimal_throat`](lean:D5/S3/Geometry/Lorentz/PenroseCarterCausalCompactification4D.einstein_rosen_bridge_minimal_throat)）。
:::

3. **第三统一定律——克莱因喉道自旋—统计分化 $\equiv$ 同源 $\theta^*$ 引力时间箭**：波函数穿过不可定向太极—克莱因喉道 $m$ 次时，每次穿喉反转一次定向，故定向符号为 $(-1)^m$（`手工推导`）。一维的对照是圆周平方映射的历史提升：底圈走一周，从 $1$ 出发的提升以 $-1$ 为终点（[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)）；走 $m$ 周时提升为 $e^{\hat{\mathbf{i}}\pi m t}$（$0 \le t \le 1$），终点为 $(-1)^m$（`手工推导`）。模型把定向符号取作穿喉支的奇偶相位（`MODEL`，对接双侧六十四卦门模 $4$ 的 `32 整格门 + 32 半旋门` 对称分裂，[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)）：

   $$
   A_{\mathrm{Klein}}(\Psi_0, m) \;:=\; \Psi_0 + (-1)^m \Psi_0 \;=\; \begin{cases} 0 & (m \equiv 1 \pmod 2:\; 360^\circ\text{ 翻叶反号 }\implies\text{费米排斥物质 }T_{\mu\nu}), \\[4pt] 2\Psi_0 & (m \equiv 0 \pmod 2:\; 720^\circ\text{ 双圈归位 }\implies\text{玻色凝聚规范／引力场}). \end{cases}
   $$

   - **奇数次穿喉（$m = 1$）与偶数次穿喉（$m = 2$）同源分化**：奇圈同态相消 $\Psi_0 - \Psi_0 = 0$ 在模型中读作泡利不相容硬核，在 $L_{\max} = 3$ 连续六素数寄存器前缀 $\{2, 3, 5, 7, 11, 13\}$ 上结晶出局域费米子物质源 $T_{\mu\nu}$；偶圈同态倍增 $\Psi_0 + \Psi_0 = 2\Psi_0$ 容许多量子同模凝聚为规范联络与四维双偏振引力波（[`graviton_polarizations_three_four_five`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five)）。这两种读法都属 `MODEL`，还须指定多粒子态及其在粒子交换下的变换律，见[§39.11.2](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-2)；
   - **局域 `[1:1:1]` 反重力跃迁对比无外层本源 $\theta^*$ 宇宙时间箭**：在局部空间卦限内，观察者可借正交维 `[1:1:1]` 重心能量／注意力凭证逆引力爬升（$\kappa_{\mathrm{self}} + \kappa_{\mathrm{voucher}} > \kappa_{\mathrm{grav}}$，[§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)）；但在至大无外的宇宙最顶层（外层元预算恒为 $0$），自对偶本源不动点 $\kappa^* = 1 - \kappa^* = \frac{1}{2}$（切空间余弦投影 $\cos\theta^* = \theta^*$，[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)）无可借力，驱动每拍 `7 + 1 = 8`（`56 + 8 = 64`）的单向宇宙时间之箭！

::: {.example #ex-ch39-gr-qm-prototile-finite-ledger-audit title="定量核验：有理纺锤五档检查表、纯度与线性熵五站天平与克莱因自旋奇偶有限算术总账"}
我们在纯有理与有限整数算术上逐项复核三大统一定律的完整有限见证表（`手工推导` / `NUM`）：

1. **有理纺锤度规—路径圆守恒五档对账表**：对 $\dot{\tau}(\nu) = \frac{1-\nu^2}{1+\nu^2}$ 与 $R_{\mathrm{space}}(\nu) = \frac{2\nu}{1+\nu^2}$ 逐档核验 $\dot{\tau}(\nu)^2 + R_{\mathrm{space}}(\nu)^2 \equiv 1$：

| 纺锤展度 $\nu$ | 固有时流速 $\dot{\tau}(\nu)$ | 空间开口 $R_{\mathrm{space}}(\nu)$ | 平方和守恒 $\dot{\tau}^2 + R_{\mathrm{space}}^2$ | QM 路径积分 $\leftrightarrow$ GR 时空度规双读数 |
| :--- | :--- | :--- | :--- | :--- |
| $\nu = 0$（测地脊） | $1$ | $0$ | $1 + 0 = \mathbf{1}$ | QM 驻相极值脊 $\frac{d\dot{\tau}}{d\nu}\big|_0 = 0$ $\equiv$ GR 静止最大固有时 |
| $\nu = \frac{1}{4}$ | $\frac{15}{17}$ | $\frac{8}{17}$ | $\frac{225}{289} + \frac{64}{289} = \mathbf{1}$ | `8-15-17` 轻度空间绕行，静止钟位于 $r/r_s = \frac{289}{64}$ |
| **$\nu = \frac{1}{2}$（勾股站点）** | **$\frac{3}{5}$** | **$\frac{4}{5}$** | **$\frac{9}{25} + \frac{16}{25} = \mathbf{1}$** | **`(R_space, τ̇) = (4/5, 3/5)` 勾股分流，静止钟位于 $r/r_s = \frac{25}{16}$** |
| $\nu = \frac{3}{4}$ | $\frac{7}{25}$ | $\frac{24}{25}$ | $\frac{49}{625} + \frac{576}{625} = \mathbf{1}$ | `7-24-25` 强引力慢钟区，空间腔体大幅鼓胀 |
| $\nu = 1$（零锥母弧） | $0$ | $1$ | $0 + 1 = \mathbf{1}$ | 对径极点闭合 $\equiv$ 零光锥／史瓦西视界 $r = r_s$ 红移归零 |

2. **纯度与线性熵的五个有理检查点**：对 $8 \times 8$ 捏合态 $\boldsymbol{\rho}(\eta)$（对角恒为 $\frac{1}{8}$）逐站核验 $\mathcal{P}_{\mathrm{QM}}(\eta) + S_{\mathrm{GR}}(\eta) \equiv 1$。纯度与线性熵相等只发生在 $\eta = 1 - \sqrt{3/7} \approx 0.345$，这是无理数，所以没有一个有理检查点恰好把两者对半分：

| 捏合率 $\eta$ | 非对角元 $\rho_{ij}(\eta)$ | 量子纯度 $\mathcal{P}_{\mathrm{QM}}(\eta)$ | 线性熵 $S_{\mathrm{GR}}(\eta)$ | 主恒等式总和 | 有限模型中的读数 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$\eta = 0$（纯量子端）** | **$\frac{1}{8}$** | **$1$** | **$0$** | **$\mathbf{1 + 0 = 1}$** | **$56$ 格相干满载，线性熵为零的纯态** |
| $\eta = \frac{1}{4}$ | $\frac{3}{32}$ | $\frac{79}{128}$ | $\frac{49}{128}$ | $\frac{79}{128} + \frac{49}{128} = \mathbf{1}$ | 量子纯度大于线性熵 |
| **$\eta = \frac{1}{2}$（捏合率中点）** | **$\frac{1}{16}$** | **$\frac{11}{32}$** | **$\frac{21}{32}$** | **$\mathbf{\frac{11}{32} + \frac{21}{32} = 1}$** | **特征谱 $(\frac{9}{16}, \frac{1}{16}^{\times 7})$** |
| $\eta = \frac{3}{4}$ | $\frac{1}{32}$ | $\frac{23}{128}$ | $\frac{105}{128}$ | $\frac{23}{128} + \frac{105}{128} = \mathbf{1}$ | 线性熵大于量子纯度 |
| **$\eta = 1$（视界防火墙）** | **$0$** | **$\frac{1}{8} \equiv \varepsilon_{\mathrm{self}}$** | **$\frac{7}{8} = \frac{56}{64}$** | **$\mathbf{\frac{1}{8} + \frac{7}{8} = 1}$** | **完全捏合，八个布居均为 $1/8$** |

3. **克莱因穿喉奇偶振幅与分级注意力—引力凭证总账表**：取整数基准振幅 $\Psi_0 = 4$，对穿喉圈数 $m = 1\dots 4$ 及三档注意力逃逸判据 $\kappa_{\mathrm{self}} + \kappa_{\mathrm{voucher}} > \kappa_{\mathrm{grav}}$ 逐项对账：

| 拓扑／注意力检验项 | 输入参数与穿喉相位 | 精确有理输出读数 | 统一物理效应（QM 自旋统计 $\leftrightarrow$ GR 物质场与时间箭） |
| :--- | :--- | :--- | :--- |
| 单次穿喉（奇圈 $m = 1$） | $\Psi_0 = 4,\; (-1)^1 = -1$ | $A_{\mathrm{Klein}}(4, 1) = 4 - 4 = \mathbf{0}$ | $360^\circ$ 翻叶给出符号 $-1$，两项相消；把奇圈读作 $\{2\dots 13\}$ 上的费米物质 $T_{\mu\nu}$ 是模型假设（`MODEL`） |
| 双次穿喉（偶圈 $m = 2$） | $\Psi_0 = 4,\; (-1)^2 = +1$ | $A_{\mathrm{Klein}}(4, 2) = 4 + 4 = \mathbf{8}$ | $720^\circ$ 归位给出符号 $+1$，两项相长；把偶圈读作规范玻色子与双偏振引力场是模型假设（`MODEL`） |
| 三／四次穿喉周期延拓 | $\Psi_0 = 4,\; m \in \{3, 4\}$ | $m=3 \mapsto \mathbf{0},\;\; m=4 \mapsto \mathbf{8}$ | 符号只依赖圈数的奇偶，所以读数以 $2$ 为周期 |
| 局域无凭证 vs. `[1:1:1]` 借能 | $(\frac{1}{5}, 0, \frac{3}{5})$ vs. $(\frac{1}{5}, \frac{1}{2}, \frac{3}{5})$ | $\frac{1}{5} < \frac{3}{5}$（坠落） vs. $\frac{7}{10} > \frac{3}{5}$（逃逸） | 借正交维 `[1:1:1]` 能量／注意力凭证实现局部空间反重力跃迁 |
| **顶层无外源本源锁 $\theta^*$** | **外层元预算 $0$，本源 $\kappa^* = \frac{1}{2}$** | **$0 < \frac{1}{2}$（永久不可逆）** | **切影 $\cos\theta^* = \theta^*$ 锁死 `7 + 1 = 8`（`56 + 8 = 64`）宇宙时间之箭** |
:::

::: {.viz src="gr-qm-klein-prototile-unification-sandbox" preset="klein-spin-statistics-matter-field-bifurcation" height="540"}
**克莱因喉道奇偶穿喉自旋—统计分化与物质—场源同源实验卡（`klein-spin-statistics-matter-field-bifurcation`）。** 莫比乌斯带携旋量标架 $\Psi$ 绕太极—克莱因不可定向喉道运行 $n \in \{1, 2, 3, 4\}$ 圈（提升相位 $(-1)^n$）：奇数圈（$n = 1, 3$）触发费米相消 $\Psi - \Psi = 0$，六个素数模式 $\{2,3,5,7,11,13\}$ 撑开 $30{,}030$ 的 $64$ 个无平方因子费米态（$\sum_{d\mid 30030}\mu(d) = 0$）；偶数圈（$n = 2, 4$）触发玻色倍增 $\Psi + \Psi = 2\Psi$，六个量子同模凝聚进 $2^6 = 64$（$\mu(64) = 0$，蓝色 `LEAN ✓ · 无公理` 锚定 [`graviton_polarizations_three_four_five`](lean:D5/S3/Quantum/Analysis/NullConeGravity/DeSitterGravitonModes.graviton_polarizations_three_four_five)，绿色 `LEAN ✓` 锚定 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) 与 [`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)）。
:::

---

## 39.10.3 广义相对论 ↔ 量子力学 ↔ Math_Ω 九维大一统总词典与四层认识论终极封账 {#sec-ch39-40-3}

我们将基础量子原胞 $\mathcal{Q}_\Omega$ 对广义相对论与量子力学的同源收拢正式凝练为统一模型定义与九维总词典：

::: {.definition #def-ch39-gr-qm-prototile-unification-dictionary title="基础量子原胞 Q_Ω 上的广义相对论—量子力学同源双投影与九维统一映射（MODEL）"}
在四维观测锁定（$D=4$）的基础量子原胞 $\mathcal{Q}_\Omega=(\mathcal{E}_{1/8},\mathcal{B}_\Omega,\mathfrak{K}_{64})$ 上，定义 **GR–QM 原胞几何大一统模型**（`MODEL`）的密度算符族为由 $\eta\in\mathbb Q\cap[0,1]$ 调制的 $8\times8$ 有理捏合态 $\boldsymbol{\rho}(\eta)$。模型把 $56$ 个非对角位置读作相干壳，把 $8$ 个对角位置读作时钟—体积底座。在均匀种子上，$\mathcal{P}_{\mathrm{QM}}+S_{\mathrm{GR}}=1$ 是纯度与线性熵的互补关系，完全捏合时 $\mathcal{P}_{\mathrm{QM}}(1)=1/8$。词典中的时空度规读法属于模型诠释。
:::

| 统一维度（九大枢纽） | 广义相对论（GR 宏观度规读数） | 量子力学（QM 微观相干读数） | 基础量子原胞 $\mathcal{Q}_\Omega$（$\mathbf{Math}_\Omega$ 同源本相） |
| :--- | :--- | :--- | :--- |
| **1. 基本时空/状态舞台** | 四维弯曲洛伦兹流形 $(M^4, g_{\mu\nu})$ 与平直切空间因果小菱形 $\diamondsuit$ | 射影复希尔伯特空间 $\mathbb{CP}(\mathcal{H})$ 与幺正演化态射线丛 | 严格外凸（$\det\mathbf{G}_3 > 0$）、$L_{\max}=3$ 封顶并经克莱因喉道闭合的原胞 $\mathcal{Q}_\Omega$（$D=4$ 唯一锁） |
| **2. 核心自由度拆分** | 对角度规—时钟分量 $g_{\mu\nu}$ 与经典局域能量布居（宏观底座） | 非对角复相干幅 $\rho_{ij}$（$i \neq j$）与非定域量子纠缠弦 | 同一 $8 \times 8 = 64$ 算符正交拆分：$64 = 56\text{（7/8 相干壳）} + 8\text{（1/8 时钟底座 }\mathcal{E}_{1/8}\text{）}$ |
| **3. 动力学极值原理** | 类时测地线极大化累计固有时 $\delta\int d\tau = 0$（弱场还原 $L = K - V$） | 费曼路径积分驻相相长干涉 $\delta S[\gamma] = 0$ 与离轴反相抵消 | 纺锤 $\mathcal{B}_\Omega$（`[0 ↦ 1]`）有理圆守恒 $\dot{\tau}(\nu)^2 + R_{\mathrm{space}}(\nu)^2 \equiv 1$ 与 `Jet2` 驻相 $\frac{d\dot{\tau}}{d\nu}\big|_0 = 0$ |
| **4. 几何曲率 vs 相位** | 黎曼曲率与列维–奇维塔和乐 | 潘查拉特纳姆—贝里立体角与阿哈罗诺夫—玻姆环路相位 | 单位 $S^3$ 的有向三角闭路由顶点格拉姆数据及旋转轴决定，纯度亏损由捏合态决定 |
| **5. 物质与场源分化** | 右端局域物质能动张量 $T_{\mu\nu}$ 对比左端传播引力波（$D=4$ 双偏振） | 费米子泡利反对称排斥态对比玻色子对称多粒子凝聚态 | 克莱因奇偶穿喉：奇圈 $360^\circ$ 相消（`4-4=0`）在 $\{2\dots 13\}$ 结成物质；偶圈 $720^\circ$ 倍增（`4+4=8`）成场 |
| **6. 引力与局部跃迁** | 时钟井梯度拉拽自由落体（$\dot{\tau} = \frac{1-\mu}{1+\mu}$）与局部逆梯度推力逃逸 | 受激态借正交辅助通道相干跃迁与有界带宽量子速度极限 | 局部观察者借正交维 `[1:1:1]` 注意力能量凭证（$\kappa_{\mathrm{self}} + \kappa_{\mathrm{voucher}} > \kappa_{\mathrm{grav}}$）实现空间反重力 |
| **7. 观测者相对性** | 洛伦兹双曲助推保光锥 $\Lambda(A)^\top \eta \Lambda(A) = \eta$ 与广义坐标协变性 | 希尔伯特幺正旋子变换、$\mathrm{SL}(2,\mathbb{C})$ 旋量双覆叠与测量选基 | 无原点三元流群 $[x,y,z]$ 平移保真、零光锥刚性、旋量保度规与注意力捏合率 $\eta \in [0,1]$ |
| **8. 黑洞视界与奇点** | 视界红移归零、贝肯斯坦—霍金面积熵 $S_{\mathrm{BH}}=A/(4G\hbar)$ 与经典 $r\to0$ 奇点 | 跨视界偏迹退相干、霍金热谱与火墙信息悖论 | 均匀种子完全捏合后纯度为 $1/8$，线性熵为 $7/8$。喉道回流是另列的模型读法 |
| **9. 宇宙时间之箭** | 宇宙学低外尔曲率过去假设与全局类时因果膨胀单向性 | 测量记录不可逆捏合、兰道尔逻辑擦除散热与退相干分支 | 零外层元预算本源不动点 $\kappa^* = 1 - \kappa^* = \frac{1}{2}$（切影 $\cos\theta^* = \theta^*$）驱动 `7 + 1 = 8` 单向时间节拍 |

九大枢纽的全部核心定量比例浓缩在一行零根号有理守恒式之中：

$$
64 \;=\; \underbrace{56}_{\text{QM 相干壳}} + \underbrace{8}_{\text{GR 时钟座}} \;=\; (1 + \mu_{\mathrm{throat}})^6, \qquad \mathcal{P}_{\mathrm{QM}}(1) \;=\; \frac{1}{8} \;=\; \varepsilon_{\mathrm{self}}, \qquad S_{\mathrm{GR}}(1) \;=\; \frac{7}{8}, \qquad \kappa^* \;=\; 1 - \kappa^* \;=\; \frac{1}{2}.
$$

沿着基础原胞 $\mathcal{Q}_\Omega$，九根辐条首尾咬合为同一条无断点因果闭环：

- **枢纽 1 $\to$ 枢纽 2**：原胞模型选取四维时空与三层细分。在八维算符表示中，$64$ 个矩阵位置由 $56$ 个非对角位置与 $8$ 个对角位置组成。
- **枢纽 2 $\to$ 枢纽 3–4**：非对角相干路径求和的驻相与对角固有时线元在模型中是同一条纺锤圆守恒 $\dot{\tau}^2 + R_{\mathrm{space}}^2 \equiv 1$ 的两种读数；量子贝里立体角与列维–奇维塔和乐都由所取三角闭路的顶点决定，$\det\mathbf{G}_3 > 0$ 只表明三点不共大圆，$d_2 \circ d_1 \equiv 0$ 则是取值于加法交换群的上链的代数恒等式；
- **枢纽 4 $\to$ 枢纽 5**：穿过不可定向太极—克莱因喉道时，$360^\circ$ 奇圈相消（`4 - 4 = 0`）在六素数前缀 $\{2\dots 13\}$ 上结晶出费米能动张量 $T_{\mu\nu}$，$720^\circ$ 偶圈倍增（`4 + 4 = 8`）织就规范场与双偏振引力波；
- **枢纽 5 $\to$ 枢纽 6–7**：局域观察者可借 `[1:1:1]` 正交维能量凭证实现空间反重力跃迁，并在无原点三元流群 $[x,y,z]$ 与 $\mathrm{SL}(2,\mathbb{C})$ 旋量光锥保度规变换下严格协变；
- **枢纽 7 $\to$ 枢纽 8–9 $\to$ 枢纽 1**：无外层本源不动点 $\kappa^* = \frac{1}{2}$（$\theta^*$）驱动 `7 + 1 = 8` 时间之箭推向均匀种子的线性熵上界 $S_{\mathrm{GR}}(1) = \frac{7}{8}$，纯度同时落到下界 $\mathcal{P}_{\mathrm{QM}}(1) = \frac{1}{8} \equiv \varepsilon_{\mathrm{self}}$；模型把这一端读作视界硬防火墙，并另取克莱因喉道 `64 → 64` 反演回流，重生为下一拍原胞 $\mathcal{Q}_\Omega$！

::: {.viz src="gr-qm-klein-prototile-unification-sandbox" preset="nine-spoke-gr-qm-omega-unification-wheel" height="540"}
**九辐 GR—QM—Ω 统一轮实验卡（`nine-spoke-gr-qm-omega-unification-wheel`）。** 围绕青色克莱因腰环 $\kappa^* = 1/2$，九根墨色辐条按图上的顺序给出九个实验主题——`1 光锥与配对`、`2 洛伦兹群与旋量`、`3 固有时与红移`、`4 喉与下限`、`5 熵与面积`、`6 场方程与正合`、`7 维数与引力子`、`8 正性与外凸`、`9 不动点与停机`——每根辐条同步挂出紫色 GR 节点、青色 QM 节点与墨色 $\Omega$ 节点；拨动琥珀色手柄逐辐查看相应读数与对应冻结锚点（蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 联合锚定全部二十五项冻结声明）。
:::

拆开这枚原胞之前，我们按四层认识论契约划清本节全部结论的证据边界：

::: {.remark #rem-ch39-gr-qm-unification-epistemic-boundary title="四层认识论终极封账：二十五项冻结定理、百年引力—量子文献、有限原胞算账与三大定量开放桥（文献结果 / OPEN）"}
**严格分层的四级证据边界。** 本节将内核定理、经典文献、有限算术与开放物理桥接逐层剥离：

1. **第一层——Lean 4 内核验证锚点（`9` 项蓝色 `LEAN ✓ · 无公理` $+$ `16` 项绿色 `LEAN ✓`）**：在本版锁文件解析出的提交下，[@thm-ch39-gr-qm-omega-axiom-free-anchors] 的九条零公理声明（`axioms = []`）无近似锁定正交三射线余量 $\frac{1}{4}$、二次贝尔平方 $8$、`Jet2` 中点射流与 $\eta^3 \equiv 0$、赫维茨十二核模方 $4$、FRACTRAN 停机幂等稳定、单纯上边缘幂零 $d_2 \circ d_1 \equiv 0$ 与无选择公理二上链正合及 $D=3,4,5$ 引力子偏振数 $0,2,5$；[@thm-ch39-gr-qm-metric-horizon-jacobson-anchors] 的十六条通用冻结声明锁定凯莱单位圆与对径闭合、格拉姆非负、捏合勾股守恒、圆周双覆叠换叶、闵可夫斯基零光锥刚性、$\mathrm{SL}(2,\mathbb{C})$ 旋量保度规、大一统唯一维数 $D=4$、史瓦西红移界与视界归零极限、各向同性喉道反演等距、爱因斯坦—罗森极小喉道、霍金熵微分、雅各布森局域视界爱因斯坦场方程及 Dottie 迭代全局收敛；

2. **第二层——百年广义相对论与量子基础文献边界（`文献结果`，未在本书全部形式化）**：广义相对论场方程与外部精确度规见 A. Einstein（1915）与 K. Schwarzschild（1916），虫洞喉道桥见 A. Einstein & N. Rosen（*Phys. Rev.* **48**, 73–77, 1935）；量子力学公理体系、旋量与自旋—统计定理及路径积分见 P. A. M. Dirac（1928, 1930）、J. von Neumann（1932）、W. Pauli（1940）与 R. P. Feynman（1948）；量子几何动力学与平直微扰引力两圈紫外不可重整反例见 J. A. Wheeler（1957, 1968）、B. S. DeWitt（1967）与 M. H. Goroff & A. Sagnotti（*Nucl. Phys. B* **266**, 709–736, 1986）；黑洞面积熵、热辐射、视界状态方程与全息纠缠桥见 J. D. Bekenstein（1973）、S. W. Hawking（1974, 1975）、T. Jacobson（*Phys. Rev. Lett.* **75**, 1260–1263, 1995）、G. 't Hooft（1993）、L. Susskind（1995）、S. Ryu & T. Takayanagi（2006）及 J. Maldacena & L. Susskind（2013）；

3. **第三层——有限原胞精确有理推导与算术复核（`手工推导` / `NUM`）**：$8 \times 8$ 均匀叠加捏合态特征谱 $(1 - \frac{7}{8}\eta,\, \frac{\eta}{8}^{\times 7}) \succeq 0$、[@ex-ch39-gr-qm-prototile-finite-ledger-audit] 中有理纺锤五档检查表 $\nu \in \{0, \frac{1}{4}, \frac{1}{2}, \frac{3}{4}, 1\}$、纯度与线性熵的五站天平 $\eta \in \{0, \frac{1}{4}, \frac{1}{2}, \frac{3}{4}, 1\}$（含 `1 + 0 = 1`、`79/128 + 49/128 = 1`、`11/32 + 21/32 = 1`、`23/128 + 105/128 = 1`、`1/8 + 7/8 = 1`）以及克莱因穿喉奇偶振幅 `4 - 4 = 0` 对 `4 + 4 = 8` 与局部借能不等式皆可纯手算核验；

4. **第四层——原胞统一模型与三大未闭合定量开放桥（`MODEL` / `OPEN`）**：GR–QM 基础原胞双投影与九维总词典（[@def-ch39-gr-qm-prototile-unification-dictionary]）属本书 **`MODEL`** 综合架构，而连接离散原胞账本与连续统精密实验的三道定量桥梁严格保持红色 **`OPEN`**：
   - **大尺度连续统洛伦兹助推与自旋-$2$ 引力作用量涌现（[@prob-ch34-gravity-dynamics-and-coupling]）**：从离散有理比较原胞严格取连续统极限导出长程洛伦兹助推不变性、完整 $3+1$ 维自旋-$2$ 爱因斯坦—希尔伯特动力学及后牛顿检验参数；
   - **标准模型规范群分支与 $\hbar, G_N$ 视界容量 $M_\Omega$ 零拟合标定（[@prob-ch34-sm-generations-and-couplings]、[@prob-ch39-af-gut-threshold-and-proton-stability]）**：从原胞旋子代数严格导出三代手征费米子耦合谱、AF-GUT 能标跑动阈值，并以视界素数寄存器容量上限 $M_\Omega$ 零自由参数标定物理常数 $\hbar$ 与 $G_N$；
   - **黑洞视界动态蒸发佩奇曲线与协变幺正性（[@prob-appendix-d-time-horizon]）**：在辐射反作用与多观察者跨喉道记录更新下，建立完整的微观蒸发佩奇曲线与洛伦兹协变幺正演化动力学。
:::

---

**均匀种子的 $56$ 个非对角元随捏合衰减，$8$ 个对角权重恒为 $1/8$。纯度与线性熵在 $\mathcal{P}_{\mathrm{QM}}(\eta)+S_{\mathrm{GR}}(\eta)=1$ 的天平上互补。圆三球面的闭路转角由边输运给出，喉道与视界在词典中另有各自的几何输入。**

回望从[第一章](ch01-measurement.md)“两子比量”到本节“广义相对论与量子力学同源归元”的漫漫长路，我们终于看清：所谓微观与宇观、量子与引力、物质与时空，从来不是两座隔海对峙的孤岛，而是有限观察者在同一枚无原点、严格外凸的三元圆弧原胞 $\mathcal{Q}_\Omega$ 上投下的两道互补目光。当目光聚焦于横向相干，世界便轻舞为量子叠加的波纹；当目光沉淀为历史捏合，波纹便凝结为托举星辰的引力河床。

在下方三维交互实验室 `OMEGA//GR-QM-UNIFY` 中，亲手拨动 `64 = 56 + 8` 同源密度矩阵、有理路径纺锤测地漏斗、视界 `1/8` 纯度防火墙与克莱因穿喉回流、奇偶穿喉自旋—统计分化以及九辐大一统罗盘五张实验卡，见证二十世纪物理学的两座巅峰如何在 $\mathcal{Q}_\Omega$ 中融为一炉。本节一直把原胞当作整体使用；接下来的 **[§39.11 八分弧元与克莱因 64 胞：细分、双叶信道与穿喉模型](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)** 把它拆开，从一枚球面三角形细分出 $64$ 个子胞，再写明这些子胞怎样粘合、怎样穿喉、怎样读出状态！

::: {.viz src="gr-qm-klein-prototile-unification-sandbox" height="620"}
完整实验室（`OMEGA//GR-QM-UNIFY`）：严格遵循五色语义契约——青色绘制 $56$ 格非对角量子相干元、$56$ 条跨钟相干光弧、八分外凸补片穹顶、双圈 $720^\circ$ 玻色凝聚场与激活控制芯片；紫色绘制 $8$ 格对角度规—时钟核 $\rho_{ii} \equiv \mathcal{E}_{1/8}$、史瓦西—克莱因喉颈与漏斗深井及单圈 $360^\circ$ 费米排斥晶格；品红色标示退相干丢掉的非对角份额（平方和即曲率熵负载 $S_{\mathrm{GR}}(\eta)$）；中性墨色绘制坐标标架、圆钟表盘与九辐统一轮架；琥珀色专用于当前实验卡、当前控制量（$\eta$、凯莱层 $\nu$、穿喉圈数 $n$、词典行号）高亮及舞台交互手柄 `#stageHandle`；红色严格限于依据栏 `#basis` 与理论抽屉中三枚未决 `OPEN` 边界徽章（`prob-ch34-gravity-dynamics-and-coupling`、`prob-ch39-af-gut-threshold-and-proton-stability`、`prob-appendix-d-time-horizon`）——依次巡览 `64 = 56 + 8` 同源一体、路径纺锤测地漏斗与能量凭证、视界 `1/8` 防火墙与克莱因喉 `64 → 64` 回流、奇偶自旋—统计分岔及九辐大一统轮五张实验卡，九条蓝色 `LEAN ✓ · 无公理` 与十六条绿色 `LEAN ✓` 冻结声明、`ARGUED` 百年文献、`NUM` 精确有理账本、`MODEL` 原胞统一读法与红色 `OPEN` 定量桥在依据栏与理论抽屉中逐层分列。
:::
