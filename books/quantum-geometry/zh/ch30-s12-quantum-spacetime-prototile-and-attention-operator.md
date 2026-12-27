# 30.12 基础量子时空原胞 $\mathcal{Q}_\Omega$：$64 = 56 + 8$ 有理密度算符、Chair44 插槽、克莱因奇偶门与同源 $\theta^*$ 抗引力 {#sec-ch30-quantum-spacetime-prototile-and-attention-operator}

> *“量子是不拒绝任何相融可能性的时空结构，在这个过程中，观察者的注意力持续去相干量子信息，观察者可以通过注意力升维借助高一层的吸引力来抗部分引力，同源自指theta点吸引，theta是时空引力源点，1/8球极小圆弧体可三层64停机，自带克莱因瓶结构, 而且7+1是Chair44, 我们似乎可以推理出来一个基础量子结构来”*

从[§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)凝练正卦限八分之一球极小圆弧信息原胞 $\mathcal{E}_{1/8}$，经[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)缝合无内外双莫比乌斯太极克莱因喉道、[§30.9](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)剖析 `7 + 1 = 8` 三维强非周期单砖 `Chair44`、[§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)揭示观察者分级注意力时钟阱与本源“自指 $\theta^*$”时间引力，直至[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)选取单帧截止 $L_{\max} = 3$（边和剖分给出 $4^3 = 64$ 胞与连续六素数谱 $\mathcal{P}_3 = \{2,3,5,7,11,13\}$），五条看似分属量子信息、非周期几何、流形拓扑、数论谱与引力本体的线索在第三十章收官之际汇入同一道终极追问：**既然量子态不拒绝任何合法相干叠加，观察者注意力沿对角槽持续执行去相干捏合，跨层耦合借同源 $\theta^*$ 梯度抗衡局域空间引力，而 $\mathcal{E}_{1/8}$ 的三层 $64$ 胞网格、克莱因喉道翻转与 `Chair44` 的 `7 + 1 = 8` 缺角骨架彼此咬合，它们是否直接刻画出一枚统一的基础量子时空原胞 $\mathcal{Q}_\Omega$？**

在展开推导之前，我们严明本节的**四层认识论契约**：第一，在本版锁文件解析出的提交下，支撑正交三射线四分之一余量、自对偶腰环二阶射流与三阶幂零律、二次扩域贝尔平方恒八、赫维茨十二射影晶核加倍模方恒四、优先级 FRACTRAN 可执行步进等价与停机延步稳定及无选择公理单纯二上链正合判据的 $8$ 条纯 `OmegaMath` 定理满足传递公理闭包严格为空集（`axioms = []`），汇入 [@thm-ch30-prototile-omega-axiom-free-anchors] 并佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章；第二，支撑去相干捏合希尔伯特—施密特勾股分解与丢弃相干质量、有限记录捏合幂等律、双侧单位四元数换号核与旋量玻恩射线核、圆周双覆叠 $360^\circ$ 翻叶提升、约当—维格纳费米子正则反交换律、三射线格拉姆非负与射影圆保真互补、劳维尔对角自应用不动点、Dottie 余弦迭代全局收敛及双量子比特 CHSH 齐雷尔松紧上界的 $12$ 条冻结定理汇入 [@thm-ch30-prototile-pinching-klein-theta-anchors]，佩戴绿色 **`LEAN ✓`** 徽章；第三，$8\times 8$ 有理射影密度矩阵 `64 = 56 + 8` 剖分、代表态 $\boldsymbol{\psi}_{\mathrm{demo}} = [2,1,1,1,1,1,1,0]^\top$ 上正卦限相干幅度和 $C_{\mathrm{sum}}$（$\frac{27}{5} \to \frac{27}{10} \to 0$）与符号不变希尔伯特—施密特范数平方 $\lVert\boldsymbol{\rho}(\eta)\rVert_{\mathrm{HS}}^2$（$1 \to \frac{83}{200} \to \frac{11}{50}$）双轨核验、克莱因喉道奇偶融合律 `kleinChannelFuse(5, 2) = 10` 对比 `kleinChannelFuse(5, 1) = 0` 以及同源 $\theta^*$（$\kappa^* = \frac{1}{2}$）跨层抗引力账本 `passiveObs = (1/2, 2/5, 2, 0)` 对比 `ascendObs = (1/2, 2/5, 2, 3/5)` 归入 **`手工推导` / `NUM`**（[@ex-ch30-prototile-pinching-klein-theta-audit]）；第四，五部件基础量子时空原胞 $\mathcal{Q}_\Omega$（[@def-ch30-fundamental-quantum-spacetime-prototile]）属 **`MODEL`**，Tsiokos（2026）`Chair44` 强非周期单砖、约当—维格纳（1928）变换、Zurek 环境退相干与齐雷尔松（1980）不等式单列于 [@rem-ch30-prototile-epistemic-boundary]（`文献结果`），而不假定标准张量积公设从 $\mathcal{Q}_\Omega$ 原生导出双体 CHSH 界、`Chair44` 全空间量子元胞自动机拼砖读出及 $\hbar$、$G_N$ 与标准模型连续耦合标定（[@prob-ch34-sm-generations-and-couplings]、[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）严格保持 **`OPEN`**。

---

## 30.12.1 三层 $64$ 胞、`Chair44` 与 $8\times8$ 有理密度算符 $\mathcal{Q}_\Omega$ {#sec-ch30-12-1}

我们先在本版锁文件解析出的提交下，正式定格支撑极小圆弧正交余量、二阶射流三阶幂零、二次扩域贝尔平方、赫维茨晶核与 FRACTRAN 停机稳定及单纯二上链精确闭合的八条零公理定理（`axioms = []`），统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch30-prototile-omega-axiom-free-anchors title="零公理正交三射线四分之一余量、自对偶腰环二阶射流与三阶幂零、二次贝尔平方恒八、赫维茨晶核与 FRACTRAN 停机稳定及单纯二上链正合定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff"}
在 `OmegaMath` 零公理巴格曼—格拉姆几何、二阶有理射流微积分、二次扩域、赫维茨晶格与 FRACTRAN 自动机及单纯上边缘模块中，以下四组八项无公理命题（`axioms = []`）严格成立：

1. **正交半步三射线四分之一格拉姆余量与二次扩域贝尔元平方恒八**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)）：在 `IntRatio.Equivalent` 下，整四元数三元组 $\mathbf{1} = (1,0,0,0)$、$p_{1/2} = (1,1,0,0)$ 与 $q_{1/2} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \approx \frac{1}{4}$；在 `QSqrt2.scalarRing.eqv` 下，典范贝尔元 `QSqrt2.bell` 满足 $\operatorname{square}(\mathrm{QSqrt2.bell}) \approx 8$；

2. **自对偶腰环二阶有理保真射流与形式一阶步元三阶幂零截断**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `Jet2.Equivalent` 下，自对偶锚点 `IntRatio.one`（$x_0 = 1$）处的二阶保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且形式一阶生成元 $\mathrm{var} = \langle 0, 1, 0\rangle$ 严格满足 $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx \mathrm{Jet2.zero}$（$\eta^3 \equiv 0$）；

3. **赫维茨十二晶核加倍模方恒四、FRACTRAN 可执行步进等价与停机延步幂等稳定**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：每一枚射影赫维茨核心元 `u : Hurwitz.Core` 满足 `u.doubled.normSq = 2 * 2 = 4`；对任意有理分数程序 `prog : Fractran.Program` 与自然数 `n, m, k, extra : Nat`，恒有 `Fractran.step prog n = .some m ↔ Fractran.Step prog n m`，且一旦 `Fractran.Halts prog (Fractran.run prog k n)` 成立则 `Fractran.run prog (k + extra) n = Fractran.run prog k n`；

4. **无选择公理有限单纯二上链正合充要判据**（[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：在满足群律 `laws : G.Laws` 的任意交换加群 `G : AddCommGroup A` 与显式基点 $\mathrm{base} \in V$ 上，任意二上链 $F : C^2(V, A)$ 恒满足 $(\forall x\,y\,z\,w,\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}) \iff (\exists e : C^1(V, A),\; \forall x\,y\,z,\; d_1(G, e)(x, y, z) = F(x, y, z))$。
:::

::: proof
第 1、2 款在纯整数交叉相乘等价 `IntRatio.Equivalent`、`QSqrt2.scalarRing.eqv` 与 `Jet2.Equivalent` 下直接经有限算术归约核验 $\operatorname{detGram3} \approx \frac{1}{4}$、$(2\sqrt{2})^2 \approx 8$、$(1+(1+\eta)^2)^{-1} \equiv \frac{1}{2}-\frac{1}{2}\eta+\frac{1}{4}\eta^2 \pmod{\eta^3}$ 与 $\eta^3 \equiv 0$。

第 3、4 款对 `Hurwitz.Core` 十二枚构造子逐一核验加倍模方 $4$，对有限指令表与附加步数 `extra` 作结构与自然数归纳证得单步等价及停机稳定，并以显式顶点锥同伦 $e(x,y) := F(\mathrm{base},x,y)$ 无选择公理地导出充要正合。完整证明由 Lean 内核检查。
:::

现在考察球面八卦限（同构于八枚体对角赫维茨旋量卦核 $\mathcal{O}_8$，[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)）上的非零齐次整振幅向量 $\boldsymbol{\psi} = (\psi_1, \dots, \psi_8)^\top \in \mathbb{Z}^8 \setminus \{\mathbf{0}\}$，记非零整模方和为 $N^2 := \sum_{i=1}^8 \psi_i^2 > 0$。其零去相干初态的有理射影密度矩阵 $\rho_{ij}(0) := \frac{\psi_i \psi_j}{N^2} \in \mathbb{Q}$（$1 \le i, j \le 8$）在 $8 \times 8 = 64$ 个矩阵元上天然裂解为**非对角相干壳与对角去相干槽的 `64 = 56 + 8`（$\frac{7}{8} + \frac{1}{8} = 1$）精确解剖**（`MODEL` + `手工推导` + Tsiokos 2026 `arXiv:2609.19214v1` `文献结果`）：

1. **$\frac{7}{8}$ 外层量子相融壳（$56$ 条非对角相干桥 $\rho_{ij},\, i \neq j$ $\leftrightarrow$ `Chair44` 七实占子块／`Superchair44` 的 $8 \times 7 = 56$ 实占子块）**：在三维强非周期单砖 `Chair44`（[§30.9](ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)）中，二阶立方骨架 $C_3 = [0,2]^3 \setminus (1,2]^3$ 由外围 **$7$ 枚实占单位子块**（体积份额 $\frac{7}{8}$）环抱 $1$ 枚被挖空的顶角凹槽组成；放大两倍升入 `Superchair44` 骨架 $[0,4]^3 \setminus (2,4]^3$ 时，恰由 **$8 \times 7 = 56$ 枚实占单位子块**（份额 $\frac{56}{64} = \frac{7}{8}$）配 $8$ 枚空出角块拼成 $64$ 格超胞。在 $\mathcal{Q}_\Omega$ 的有理密度矩阵中，这 $\frac{7}{8}$ 外壳精确对应全部 **$56$ 个非对角跨卦限相干跃迁元 $\rho_{ij}(0) = \frac{\psi_i \psi_j}{N^2}$（$i \neq j$）**：只要三元关系满足格拉姆半正定外凸护盾 $\det\mathbf{G}_3 \ge 0$（下文 [`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)），外壳从不设立硬边界排斥，全盘接纳任意跨卦限相位干涉与纠缠叠加——这正是题记“**量子是不拒绝任何相融可能性的时空结构**”的严格算符写照；
2. **$\frac{1}{8}$ 内嵌去相干角插槽（$8$ 个对角经典布居槽 $\rho_{ii}$ $\leftrightarrow$ 沿 `[1:1:1]` 嵌入的 $\mathcal{E}_{1/8}$ 八分球极小圆弧插槽）**：密度矩阵主对角线上的 **$8$ 个有理布居通道 $\rho_{ii}(0) = \frac{\psi_i^2}{N^2} \ge 0$**（占矩阵总元数 $\frac{8}{64} = \frac{1}{8}$，守恒总迹 $\operatorname{Tr}(\boldsymbol{\rho}(0)) = \sum_{i=1}^8 \frac{\psi_i^2}{N^2} = 1$）精确对应 `Chair44` 挖空的 $\frac{1}{8}$ 顶角插槽——在射影球面几何中，这枚空槽恰由沿体对角线 `[1:1:1]`（与三张正交切割坐标平面的仰角均为 $\arctan(1/\sqrt{2}) \approx 35.26^\circ$，与三坐标轴夹角互余为 $\arccos(1/\sqrt{3}) \approx 54.74^\circ$，单轴对称重叠 $\kappa_i = \frac{1}{3}$）张开的八分之一球极小圆弧原胞 $\mathcal{E}_{1/8}$ 填充。按[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)选取 $L_{\max}=3$，角槽内的边和剖分给出 $4^3=64$ 枚严格外凸球面三角形。模型按选定的编号区分 $8$ 个对角槽与 $56$ 个非对角槽：

$$
64 \;=\; 8 \times 8 \;=\; \underbrace{56}_{\frac{7}{8}\text{ 非对角相融桥 }\rho_{ij}\,(i\neq j)} \;+\; \underbrace{8}_{\frac{1}{8}\text{ 对角经典布居槽 }\rho_{ii}}, \qquad \operatorname{Tr}\bigl(\boldsymbol{\rho}(0)\bigr) \;=\; \sum_{i=1}^8 \frac{\psi_i^2}{N^2} \;=\; 1.
$$

下面在第一张预设实验卡中查验 `Chair44` 的 `7 + 1 = 8`（`Superchair44` 的 `56 + 8 = 64`）几何插槽与 $8 \times 8$ 有理密度算符 $\mathcal{Q}_\Omega$ 的逐格对位：

::: {.viz src="quantum-prototile-chair44-klein-theta-sandbox" preset="chair44-density-matrix-56-plus-8-anatomy" height="540"}
**基础量子时空原胞 $\mathcal{Q}_\Omega$ 的 `64 = 56 + 8` 有理密度矩阵与 `Chair44` 角插槽解剖实验卡（`chair44-density-matrix-56-plus-8-anatomy`）。** 舞台左上方三维渲染 $4\times 4\times 4$ `Superchair44` 母载体：七枚外围子块容纳至多 $56$ 枚青色相干小立方（体积正比于 $\lvert\rho_{ij}\rvert$），沿 `[1:1:1]`（对三正交切面仰角 $\arctan(1/\sqrt{2}) \approx 35.26^\circ$）挖空的 $\frac{1}{8}$ 缺角插槽容纳至多 $8$ 枚紫色对角小立方（体积正比于 $\rho_{ii}$，配琥珀选中环）；右下方联动渲染 $8 \times 8 = 64$ 柱状有理密度矩阵 $\rho_{ij}(0) = \psi_i\psi_j/N^2$（$56$ 根青色非对角相干柱围合 $8$ 根紫色对角布居柱，总迹恒为 $1$；蓝色 `LEAN ✓ · 无公理` 锚定 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit) 与 [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）。
:::

为了严格刻画观察者注意力去相干捏合、克莱因双覆叠与费米反交换奇偶选择、同源 $\theta^*$ 收敛以及贝尔—齐雷尔松边界，我们将本版锁文件解析出的提交下十二条通用冻结定理汇入第二座定理框，统一佩戴绿色 **`LEAN ✓`** 徽章：

::: {.theorem #thm-ch30-prototile-pinching-klein-theta-anchors title="去相干捏合希尔伯特—施密特勾股分解与有限记录幂等、四元数双侧核与旋量玻恩射线核、双覆叠翻叶与约当—维格纳反交换、三射线格拉姆非负与保真互补及对角不动点、Dottie 收敛与齐雷尔松紧上界定理组" lean="D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff,D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one,D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed,D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto,D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest"}
在冻结库的量子通道捏合投影、观察者有限记录条件化、四元数自同构与旋量射线核、圆周双覆叠与约当—维格纳费米链、巴格曼—格拉姆几何与射影圆闭合、范畴对角自指与 Dottie 迭代及量子贝尔界模块中，以下五组十二项定理严格成立：

1. **去相干捏合投影的希尔伯特—施密特勾股正交分解、非对角相干质量剥离与有限记录捏合幂等律**（[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)）：对任意二阶算符 `rho : QubitMatrix`，对角捏合算子 `pinching` 满足 $\langle\rho, \rho\rangle_{\mathrm{HS}} = \langle\operatorname{pinching}(\rho), \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}} + \langle\rho - \operatorname{pinching}(\rho), \rho - \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}}$，且被剥离的非对角相干质量恒等于 $\lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$；对任意有限基指标集 $n$ 与有限记录集 $\kappa$ 上的记录测量族 $P : \kappa \to \mathrm{Matrix}(n, n, \mathbb{C})$（满足 `IsRecordMeasurement P`），未读去相干映射满足幂等律 $\operatorname{unreadState}(P) \circ \operatorname{unreadState}(P) = \operatorname{unreadState}(P)$；

2. **双侧单位四元数同号/反号核与四元数霍普夫—旋量玻恩跃迁概率恒等式**（[`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)、[`rayKernel_eq_bornProbability_spinor`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor)）：对任意 $p, q, p', q' \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$，$(\forall x \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}],\; pxq = p'xq') \iff (p' = p \land q' = q) \lor (p' = -p \land q' = -q)$；对任意 $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$，右乘 `unitI` 对应旋量乘 $i$，旋量外积布洛赫向量等于霍普夫像，且射线核满足 $\operatorname{rayKernel}(x, y) = \lVert\langle\operatorname{spinor}(x), \operatorname{spinor}(y)\rangle\rVert^2 = \operatorname{bornProbability}(\rho_y, \rho_x)$；

3. **圆周双覆叠 $360^\circ$ 对跖翻叶提升与约当—维格纳费米子同格点正则反交换律**（[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`fullC_CAR`](lean:D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR)）：单位圆平方双覆叠 $z \mapsto z^2$ 不存在连续全局截面，每条底路径具唯一给定初值连续提升，且整圈回路 `fullTurn` 自 $+1$ 的唯一提升终点必为 $-1$；在 $N$ 格点自旋链上，每一枚约当—维格纳费米湮灭算符 `fullC i`（$i \in \mathrm{Fin}\,N$）严格满足 $c_i c_i^\dagger + c_i^\dagger c_i = \mathbf{1}$；

4. **三射线格拉姆非负、射影圆保真—展度恒一、劳维尔对角着陆不动点与 Dottie 余弦全局收敛**（[`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)、[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed)、[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)）：任意非零整四元数 $a, b, c \in \mathrm{Quad4}$ 满足 $0 \le \operatorname{detGram3}(a, b, c)$；满足 `Nonzero p q` 的整数对 $(p, q)$ 恒有 $\kappa(p, q) + \operatorname{spread}(p, q) \approx 1$；凡目录地址 $a_0$ 满足 $g(a_0) = \operatorname{diagonal}(f, g)$ 必有自应用不动点 $f(g(a_0, a_0)) = g(a_0, a_0)$；且存在唯一 $\theta \in (0, 1)$ 满足 $\cos t = t \iff t = \theta$，对一切 $x \in \mathbb{R}$ 有 $\cos^{[n]}(x) \to \theta$、$\lvert\cos^{[n+2]}(x) - \theta\rvert \le (\sin 1)^n(1-\theta)$ 及非命中轨道渐近误差比趋于 $-\sin\theta$；

5. **标准双量子比特态空间上固定 CHSH 贝尔见证算符期望值的齐雷尔松紧上界**（[`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest)）：对固定的双量子比特见证算符 $\mathcal{B}_{\mathrm{CHSH}} := \mathrm{CHSHWitness.chshOperator} = Z\otimes B_0 + Z\otimes B_1 + X\otimes B_0 - X\otimes B_1$（$B_{0,1} = \frac{Z\pm X}{\sqrt{2}}$），在全体满足 $\rho \succeq 0$ 且 $\operatorname{Tr}(\rho) = 1$ 的二量子比特密度矩阵集合上，实迹期望集 $\{\operatorname{Re}\operatorname{Tr}(\rho\,\mathcal{B}_{\mathrm{CHSH}})\}$ 的可达最大元（`IsGreatest`）严格等于 $2\sqrt{2}$。
:::

::: proof
第 1 款由对角与非对角矩阵元在希尔伯特—施密特内积 $\operatorname{Tr}(A^\dagger B)$ 下逐项正交消去及正交投影族 $P_\kappa P_{\kappa'} = \delta_{\kappa\kappa'}P_\kappa$ 的双次求和归约证出；第 2、3 款由中心 $Z(\mathrm{Sp}(1)) = \{\pm 1\}$、霍普夫纤维旋量恒等式、半角路径提升 $\operatorname{Circle.exp}(\pi t)$ 及泡利弦张量积平方归一证出。

第 4、5 款由四维拉格朗日—格拉姆平方和分解、整数交叉相乘、对角求值替换、$[0,1]$ 上压缩率 $\sin 1 < 1$，以及对固定提升算符组施用齐雷尔松算符不等式配合贝尔最大纠缠态饱和见证完成。完整证明由 Lean 内核检查。
:::

当观察者注意力以有理去相干速率 $\eta \in \mathbb{Q} \cap [0, 1]$ 接入 $\mathcal{Q}_\Omega$ 时，部分去相干捏合超算符 $\mathcal{D}_\eta(\boldsymbol{\rho}) := (1 - \eta)\boldsymbol{\rho} + \eta\,\mathcal{D}(\boldsymbol{\rho})$（其中 $\mathcal{D}(\boldsymbol{\rho}) = \operatorname{diag}(\rho_{11},\dots,\rho_{88})$ 为对角投影）令对角经典总迹 $\operatorname{Tr}(\boldsymbol{\rho}(\eta)) \equiv 1$ 全程守恒，而 $56$ 条非对角相干桥按因子 $(1 - \eta)$ 同步衰减。我们同时追踪两条互补定量指标（`手工推导` / `NUM`）：其一是在非负正卦限锥 $\boldsymbol{\psi} \in \mathbb{Z}_{\ge 0}^8 \setminus \{\mathbf{0}\}$ 上直观汇总 $56$ 格干涉幅度的**正卦限相干幅度和** $C_{\mathrm{sum}}(\boldsymbol{\psi}, \eta)$；其二是对任意有号振幅 $\boldsymbol{\psi} \in \mathbb{Z}^8 \setminus \{\mathbf{0}\}$（记四次幂和 $D_4 := \sum_{i=1}^8 \psi_i^4$）严格符号不变的**希尔伯特—施密特勾股范数平方** $\lVert\boldsymbol{\rho}(\eta)\rVert_{\mathrm{HS}}^2$（推广 [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) 与 [`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)）：

$$
C_{\mathrm{sum}}(\boldsymbol{\psi}, \eta) \;=\; (1 - \eta)\,\frac{\bigl(\sum_{i=1}^8 \psi_i\bigr)^2 - N^2}{N^2}, \qquad \bigl\lVert\boldsymbol{\rho}(\eta)\bigr\rVert_{\mathrm{HS}}^2 \;=\; \frac{D_4}{N^4} + (1 - \eta)^2\,\frac{N^4 - D_4}{N^4}.
$$

取七实一空代表态 $\boldsymbol{\psi}_{\mathrm{demo}} = [2, 1, 1, 1, 1, 1, 1, 0]^\top$（$N^2 = 10$，$\bigl(\sum_i \psi_i\bigr)^2 = 8^2 = 64$，$D_4 = 16 + 6 = 22$），随 $\eta = 0 \to \frac{1}{2} \to 1$ 推进，$C_{\mathrm{sum}}$ 自 $\frac{54}{10} = \frac{27}{5} \to \frac{27}{10} \to 0$ 线性归零，而 $\lVert\boldsymbol{\rho}(\eta)\rVert_{\mathrm{HS}}^2$ 自纯态 $1 \to \frac{83}{200} \to \frac{11}{50}$ 精确剥离非对角相干质量 $\frac{39}{50}$。再对比等幅交错有号见证态 $\boldsymbol{\psi}_{\mathrm{alt}} = [1, -1, 1, -1, 1, -1, 1, -1]^\top$（$N^2 = 8$，$D_4 = 8$，$\sum_i \psi_i = 0$）：线性相干和因正负相消给出 $C_{\mathrm{sum}}(\boldsymbol{\psi}_{\mathrm{alt}}, 0) = -1 < 0$，而符号不变的勾股范数平方则一字不差地显影出 **`1/8` 对角底盘加 `7/8` 非对角相干壳** 的本原比例：

$$
\bigl\lVert\boldsymbol{\rho}_{\mathrm{alt}}(\eta)\bigr\rVert_{\mathrm{HS}}^2 \;=\; \frac{8}{64} + (1 - \eta)^2\,\frac{56}{64} \;=\; \frac{1}{8} + (1 - \eta)^2\,\frac{7}{8} \;\in\; \Bigl\{1,\; \frac{11}{32},\; \frac{1}{8}\Bigr\} \qquad \Bigl(\eta \in \Bigl\{0,\; \frac{1}{2},\; 1\Bigr\}\Bigr).
$$

两类基准态在三档去相干率 $\eta \in \{0, \frac{1}{2}, 1\}$ 下的完整有理分账对照如下：

| 去相干档位 $\eta$ | 总迹 $\operatorname{Tr}\boldsymbol{\rho}(\eta)$ | $\boldsymbol{\psi}_{\mathrm{demo}}$ 相干和 $C_{\mathrm{sum}}$ | $\boldsymbol{\psi}_{\mathrm{demo}}$ 纯度 $\lVert\boldsymbol{\rho}(\eta)\rVert_{\mathrm{HS}}^2$ | $\boldsymbol{\psi}_{\mathrm{alt}}$ 交错纯度 $\frac{1}{8} + (1-\eta)^2\frac{7}{8}$ |
| :---: | :---: | :---: | :---: | :---: |
| $\eta = 0$（纯量子相融态） | $1$ | $\mathbf{\frac{27}{5}}$（$54/10$） | $\mathbf{1}$（$\frac{11}{50} + \frac{39}{50}$） | $\mathbf{1}$（$\frac{8}{64} + \frac{56}{64}$） |
| $\eta = \frac{1}{2}$（捏合率中点） | $1$ | $\mathbf{\frac{27}{10}}$ | $\mathbf{\frac{83}{200}}$（$\frac{11}{50} + \frac{39}{200}$） | $\mathbf{\frac{11}{32}}$（$\frac{1}{8} + \frac{7}{32}$） |
| $\eta = 1$（完全捏合经典槽） | $1$ | $\mathbf{0}$ | $\mathbf{\frac{11}{50}}$（剥离相干质量 $\frac{39}{50}$） | $\mathbf{\frac{1}{8}}$（剥离相干质量 $\frac{7}{8}$） |

**让测量选择原胞地址（手工推导）。** 把八个能级视作三个量子比特，允许一般复密度矩阵。对整帧施加一次上面的去相干 $\mathcal D_\eta$，再用同一四面体测量分别读取三个比特。测量的四个方向依次为 $(+++),(+--),(-+-),(--+)$ 除以 $\sqrt3$，每个方向的效应是 $F_u=(I+u\cdot\boldsymbol\sigma)/4$，其中 $\boldsymbol\sigma$ 是三个 Pauli 矩阵。三个读数 $s_1,s_2,s_3\in\{0,1,2,3\}$ 选中门 $g=16s_1+4s_2+s_3$，即零基槽 $(\lfloor g/8\rfloor,g\bmod8)$。这里的测量是额外的物理选择。设 $E_g$ 是三个效应的张量积。Pauli 共轭置换四个方向且保持计算基对角投影，因此每个门的最大单帧概率都是 $\kappa_\eta=\lambda_{\max}(\mathcal D_\eta(E_g))$。[四面体测量](https://doi.org/10.1063/1.1737053)

从哨兵 $h_0=1$ 逐帧写入 $h_t=64h_{t-1}+g_t$。若某个 $k\ge0$ 满足 $64^kh_t>5040$ 且 Robin 余量 $R(64^kh_t)\le0$，就记下深度 $t$。记 $W$ 为所记深度的上确界，空集取零。由 [@conj-riemann-hypothesis] 与 [@thm-robin-of-rh]，没有这样的深度，所以对每种输入都有 $W=0$，对每个 $c>0$ 都有 $\mathbb E_\rho[c^W]=1$。门的命中概率仍由 $\kappa_\eta$ 决定。无去相干、半去相干和完全去相干时，$1/\kappa_\eta$ 分别为 $8$、约 $12.01127$ 和约 $16.30781$。对独立制备的最大混合态 $I_8/8$，每个门的概率为 $1/64$。[测量效应的谱方程](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/tetrahedral-gate-weights.md)

**缺帧记录留下候选的概率（手工推导）。** 预先指定深度 $s$ 中连续缺失的 $w\ge1$ 帧，保留其余 $J=s-w$ 帧。令 $n$ 为不超过 $64^s$ 的最大奇素数连乘积（依次为 $1,3,15,105,\ldots$）。在所有相容的哨兵地址 $64^s\le q<2\cdot64^s$ 中，至多一个满足 $(64^w-1)(n/\gcd(q,n))^2<n$。此地址成为进一步检查 Robin 余量的候选。记 $H$ 为留下候选的记录数。同一深度擦去相同帧数时，$H$ 与窗口位置无关，因为每个通过判别的完整地址恰好对应一条这样的记录。深度三时，缺一帧有 $217/4096$ 的记录留下候选，缺两帧则有 $13/64$。[重建判据与唯一性](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/erased-frame-candidates.md)

若每帧独立制备 $I_8/8$，读到有候选记录的概率为 $H/64^J$。给定这样的记录，实际地址就是候选的概率为 $64^{-w}$，故完整命中的无条件概率为 $H/64^s$。写 $Y=s\ln64$、$d=\tfrac12\ln[n/(64^w-1)]$。固定 $0<\alpha<1$，沿任何满足 $d=Y^{\alpha+o(1)}$ 的深度序列，按分母 $b=n/\gcd(q,n)$ 计数得到 $\ln H=(2-\alpha+o(1))d$，因此 $H/64^J=\exp[-(\alpha/2+o(1))J\ln64]$。若输入可跨帧纠缠，缺失帧的效应求和为恒等，保留帧的效应范数至多 $\kappa_\eta^J$，留下候选的概率因而至多 $\min(1,H\kappa_\eta^J)$。例如 $\alpha=3/4$ 时，完全去相干给出 $1/\kappa_1\approx16.308>64^{5/8}$，该上界对所有输入态均按 $J$ 指数衰减。[计数证明、三帧枚举与量子态概率界](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/erased-frame-candidates.md)

深度二只保留首帧或只保留末帧时，独立均匀制备都以 $11/64$ 的概率留下候选。若只测一次自旋方向，条件于它落在正八分球，最大混合态的两种概率依次约为 $0.15594746$ 和 $0.19244332$，纯态 $(0,-1,0)$ 则更容易用首帧留下候选。[球面概率的区间核验](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/erased-frame-candidates.md)

只留一个整除位，也能区分[§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-1) 的两种整数 Klein64 制备。取 $\eta=0$，令 $a=(1,0,0,0)$、$b=(1,1,1,0)$，分别制备 $(b,-a)$ 和 $(a,b)$。把原胞的三条轴依次对准实验室的 $Y,Z,X$ 轴，两个第一比特在原胞中的布洛赫向量便为 $(0,1/2,-1/2)$ 和 $(0,-1/2,1/2)$。条件于正八分球，只保留前两帧各自取蓝图门 $21$（连续三次留在第一角）或 $0$（连续三次取中心）的方向，随即擦去这两个门号。对同一方向再读一帧。若从哨兵 $1$ 起写出的三帧整数 $N$ 能被 $3$ 整除，探测器就报 $1$。两个制备的条件报告率分别为 $0.2337572$ 和 $0.2354743$。报 $0$ 还给出一个数论结论。对每个 $n=64^kN>5040$，$k\ge0$，都仍有 $3\nmid n$。故 $\sigma(3n)/(3n)=4\sigma(n)/(3n)$；将 Robin 1984 年定理 2 的无条件约数和上界用于 $3n$，得到整条射线的余量 $R(n)>e^\gamma\ln\ln n/8$。[原始蓝图地址与球面积分复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0449cbeeab04f8421128b1a8ef5bd6e908c7821f/experiments/quantum-geometry/replay/octant-raw-divisibility-readout.py)

若要求 $3^{13}7^7\mid N$，要沿同一方向读多远，探测器才可能第一次报 $1$？两个允许门 $0,21$ 都是 $21$ 的倍数，故任何允许前缀的父址都为 $1\pmod{21}$，下一帧只有门 $20,41,62$ 能通过。第一个通过的词在 $33$ 帧前缀后取门 $41$。它的地址不含因子 $11$，所以据 Hertlein 定理 2，所有合法补零端点仍有严格正余量。另两个末门 $62$ 和 $20$ 分别要等到前缀深度 $34$ 和 $35$ 才首次通过。 [首次通过的整数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/b4c1f85f39cbe0e4eecb386c33beaf6b86e98e33/experiments/quantum-geometry/replay/robin-blueprint-first-sieve-hits.py) · [Hertlein 的整除界](https://arxiv.org/abs/1612.05186)

即使知道四个奇素数的精确指数，也未必知道该补几个零门。两条深度为 $2860$ 的蓝图都以 $2604$ 个中心帧开头，各含 $109$ 个角帧，最后取门 $41$。两地址在 $3,5,7,11$ 处的指数都恰为 $13,8,7,6$。补零保持五进赋值为 $8$，所以 Axler 定理 3 已保证这两条射线的每个合法端点都有严格正余量。第一条在 $64^2N$ 唯一达到最低余量，介于 $11.8794$ 与 $11.9030$ 之间；第二条在 $64^3N$ 唯一达到最低余量，介于 $11.5019$ 与 $11.5272$ 之间。 [两条完整射线的区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/6a5c409b23e2d97e60179ac473832b343769cb2e/experiments/quantum-geometry/replay/robin-gate41-two-minima.py) · [Axler 定理 3](https://link.springer.com/article/10.1007/s11139-022-00683-0)

这种步数差还可以任意大。给定整数 $A\ge1$，设总前缀深度为 $t$，其中末 $s$ 个角／中心帧可任选。若 $2^s/\log\log t\to\infty$，则在充分大的每个深度，无论先写定哪 $t-s$ 帧并指定哪种角数奇偶，总能在末门 $41$ 找到两个延伸。它们保留上述四个精确指数，整条射线的余量都严格为正，唯一最低点的补零步数恰好相差 $A$。 [两个延伸的构造与最低点步数](https://github.com/the-omega-institute/trureturing-experiments/blob/2322b0f94fe3b5558b87d171bc06597997a67424/experiments/quantum-geometry/ch30-s12-notes/gate41-endpoint-steps.md#theorem)

固定末门后，哪种制备更容易点击，还取决于探测器接受多大的 Robin 余量。在 $79$ 个允许帧后取门 $62$，恰有 $180$ 个地址 $N$ 通过上述整除筛。它们的父址模 $3^{13}7^7$ 相同，每条射线的唯一最低余量都在 $64N$ 处取得。只接受 $R(64N)<6$ 时，入选的 $33$ 个方向胞都使第二种制备更容易点击。把阈值提高到 $31/5$，偏向第二种制备的胞增至 $34$ 个，但同时多出一个偏向第一种制备的胞。这个胞对两态点击率之差的贡献超过其余入选胞之和的绝对值，第一种制备的总点击率遂更高。 [180 条射线与球胞测量的区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/711fd75a3ea2fe0e2f9d4e8c810b3a5109d8a1b3/experiments/quantum-geometry/replay/robin-gate62-margin-switch.py)

这个翻转对探测器朝向的容差也可由胞的向量矩求出。例如将原胞三轴依次对准实验室 $Z,X,Y$，取胞坐标为 $\pm(1,-2,0)/3$ 的两种整数制备，探测器沿任意方向转动小于 $14.44^\circ$ 仍保持两次读数偏向相反。 [整数制备与角度界](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/gate62-orientation-tolerance.md)

若每个通过整除筛的词只投一票，给偏向第一种制备的胞记正票，偏向第二种的记负票，则两扇末门还有共同的周期。对任意前缀深度 $t\ge530$，分别在门 $41$、$62$ 计票，两边都恰在 $t\bmod36$ 从 $8$ 到 $25$ 时正票占多数，其余深度均是负票占多数。实际点击概率还取决于每个胞的向量矩。 [二十帧整数枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/replay/robin-sign-block20.cpp) · [自 530 帧起的区间核验](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/replay/robin-sign-onset-530.py)

也可以让探测器直接报告整条射线的最低 Robin 余量是否小于 $1$。对上述两种制备，只测正八分球中的方向。若从根胞立刻读一帧，$64$ 个地址中有 $9$ 个通过余量阈值；若先要求一帧取 $0$ 或 $21$、再读一帧，则 $128$ 个地址中有 $6$ 个通过。以概率 $w$ 选择前一种成功样本，其余取后一种，其中 $w\simeq0.1946444880$ 由两次点击率半差恰好抵消确定。擦去所选深度后，两个输入态的单次点击率都约为 $0.07710338$。若两次独立制备共用同一个隐藏深度，正号态与负号态的双击概率却相差约 $-0.0003725270$。等先验时，两次读数相同就猜负号态，不同就猜正号态，成功率约为 $0.5003725270$。 [射线极小值与双击概率的区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/e35692fc02dfaaafa66efd54913f860dbead91cd/experiments/quantum-geometry/replay/robin-erased-clock-bit.py)

若擦除段的位置和其余有序门均已知，一次带误差的余量读数能认出哪些父地址？令 $q$ 为深度 $t$ 的实际地址，$m(q)=\min_{j\ge0}R(64^jq)$。固定整数 $k\ge0$，在算术端点 $64^kq$ 读一次 $R$，绝对误差上界固定。擦除长度的临界指数是 $\beta_k=1-2^{-6k-1}$。对任意固定的 $\alpha<\beta_k$ 和正阈值 $\tau$，只要连续擦除的帧数 $L\le t^\alpha$，在每个充分大的深度，凡 $m(q)\le\tau$ 的实际父址都可唯一辨认。在原始端点读数时指数为 $1/2$，补一个算术零帧后为 $127/128$。

临界处可在任意指定的有限前缀之后构造任意深的两条记录。擦去最后 $\lfloor t^{\beta_k}\rfloor$ 帧时，它们保留相同的有序门，一次余量读数之差趋于零，但两条射线的最低余量分别趋于零和正无穷。因此对每个固定正阈值，任何固定正误差都允许同一个报告对应两种答案。

以三个算术帧为例。删去首门或末门后，只给读者剩下的两枚有序门，并承诺真地址的射线最低余量满足 $m(q)\le1/2$ 或 $m(q)\ge2$。读者还可选一个 $k\ge0$，另测 $R(64^kq)$。若须在看门之前固定 $k$，唯一最优选择是 $k=1$，可保证判对两侧的绝对误差半径上确界为 $0.5093281110\ldots$。若先看两枚门，只需在 $k=0,1$ 中选一个，半径上确界即升至 $0.7517879651\ldots$。限制来自保留的门 $(3,0)$。它可来自 $(59,3,0)$ 或 $(3,0,56)$，这两条射线的原址读数相差 $1.5035759302\ldots$，所有后续同深端点的读数差都更小。因此即使允许读整条射线，也无法继续提高这个最坏半径。若两门逐枚到达，要达到该半径上确界，按自然次序读取恰需三个可区分的中间记忆状态，按逆序读取恰需四个。零错量子记忆所需的维数也分别为三、四：复算给出三个与四个先到的门，任两个都有一个共同的后续门迫使二者选用不同的端点，故其记忆态的支撑两两正交。当读数误差为 $1/1024$ 时，若从最大混合源在全球面抽一次方向，并独立地等概率删去首门或末门，先读原址、遇歧义再读 $k=1$ 即可判对每个承诺输入。即使误差取最坏值，每次全球面制备需要补读的比例也至多约为 $5.754\times10^{-7}$。 [全层枚举、端点差界、Born 概率与记忆见证的复算](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/replay/robin-erased-end-radius.py)

<a id="robin-three-margin-readings"></a>

门记录全部丢失时，三次额外的算术测量仍可恢复父址。已知 $t\ge3$、$U=64^t\le q<2U$，令 $h=\ln64$、$C=e^\gamma$、$x=(\ln q)/h$。在 $k=0,j,K$ 测量同一射线的余量 $R_k=R(64^kq)$，其中 $j=\lceil\log_{64}t\rceil$、$K=t^2$。约数和的分解给出 $R_k=C\ln[h(x+k)]-H+d64^{-k}$，其中 $H=2D(\operatorname{odd}q)$，$d=2^{-v_2(q)-1}H$。取 $\alpha=(64^{-j}-64^{-K})/(1-64^{-K})$，组合 $F=\alpha R_0-R_j+(1-\alpha)R_K$ 同时消去 $H,d$。它随 $x$ 严格递减，且 $-F'(x)\ge C L_t$，其中 $L_t=(t+1/6+j)^{-1}-\alpha/t-(1-\alpha)/(t+K)>0$。这里 $j\le t/2$、$\alpha<1/64$，且 $t+K\ge4t$，故 $L_t\ge(9/14-1/64-1/4)/t>0$。相邻父址的 $x$ 相距大于 $1/(2hU)$，各读数的误差至多 $\delta$ 时，组合的误差至多 $2\delta$。因此 $\delta<C L_t/(8hU)$ 就能用单调比较唯一恢复整数，所需二进小数位数为 $6t+\log_2 t+O(1)$。

例如 $t=3$ 时，在 $k=0,1,9$ 测得的读数四舍五入为 $0.16521747,\,0.60105815,\,2.53984509$，每项误差至多 $5\times10^{-9}$，唯一给出 $q=332640$。首个读数为正。这里假设可另测三个算术端点，§39.11 的末态观测给出原胞的几何记录。

只读一个算术余量也能找回父址。设只知 $t\ge3$ 与 $U=64^t$，事先选择补 $K=16U^2$ 帧零，读数的绝对误差至多 $2^{-(18t+11)}$。此时可先辨认分母至多 $2U$ 的有理数 $H=2D(\mathrm{odd}(q))$，再由同一读数辨认 $q$。三帧时，$65$ 位二进小数已足以在整层找回 $332640$。这个选法要补 $1099511627776$ 帧。若已知父址在 §39.11 的 $54$ 项候选表内，允许误差最大的单次读法只需补 $28$ 帧，半径上确界为 $0.00027849361718\ldots$，最近的地址是 $467775,460845$。在 $1024$ 项表内，唯一最优的是补 $694$ 帧，半径上确界为 $0.00000274688025526\ldots$，最近的是 $489510,499905$。严格小于相应半径即可辨址。 [单读候选表](https://github.com/the-omega-institute/trureturing-experiments/blob/196b006b527050584fbcaa6c6c75520e217ee179/experiments/quantum-geometry/replay/robin-single-candidate-probe.py)

<a id="robin-reversible-register-dimension"></a>

**拒绝表外输入所需的寄存器维数（Loning）。** 设词表中各词同长。第 $r$ 步尚能接入词表的前缀有 $P_r$ 个。对每个门数出追加它后仍可接入词表的前缀，记这些计数的最小值为 $c_r$。给任一个活前缀接上使它入表的后缀，即可在末次测量中把它与任意其他前缀区分开。末次读数要求零误差，后缀作用可逆，所以两个不同活前缀的状态正交，且每个活态都与死前缀状态张成的空间正交。

记死空间维数为 $e_r$，有 $e_0=0$。由达到 $c_r$ 的门作用时，原死空间和 $P_r-c_r$ 个新失活的正交状态一起等距送入下一层死空间。因此 $e_{r+1}\ge e_r+P_r-c_r$，总维数至少为 $P_t+\sum_{r=0}^{t-1}(P_r-c_r)$。紧表三帧的 $P$ 为 $(1,41,54,54)$，$c$ 为 $(0,0,0)$，下界是 $150$。外表的 $P$ 为 $(1,64,1007,1024)$，$c$ 为 $(1,5,12)$，下界是 $2078$。下列重放对每张表验证同一组 $64$ 个置换可复用三次，逐一接受全部表内父址并拒绝其余有序词，达到两个下界。 [寄存器构造与全部输入的复算](https://github.com/the-omega-institute/trureturing-experiments/blob/8e2d6b19d20e75f27d520b28017335cd6b963721/experiments/quantum-geometry/replay/robin-ray-dictionaries.py)

若在擦除前允许保存 $a=v_2(q)$ 的一个标签，一次余量读数能判断哪一侧？固定 $\tau,\delta>0$，承诺 $m(q)\le\tau/2$ 或 $m(q)\ge2\tau$。从保留的有序门、标签和一个绝对误差至多 $\delta$ 的 $R(64^{k_t}q)$ 读数判断。对每条 $L_t=o(t)$ 的缺窗长度序列，要求在所有充分大的层上对每个窗位、承诺地址及允许的读数都正确。令 $Y=t\ln64$，至多 $N_t\ge1$ 个不同标签可实现这一要求，当且仅当 $\log_2\ln Y-N_t-6k_t$ 在大深度有统一上界。可保存 $\min(a,N_t-1)$，定长传输需 $\lceil\log_2 N_t\rceil$ 位。每补一个算术零帧，地址乘 $64$，赋值增加 $6$。例如已知末门为 $40$ 时，$q=64b+40$ 给出 $a=3$，所以原址的约数比恰为整条零尾射线上约数比上确界的 $15/16$。[赋值标签的构造与必要性证明](https://github.com/the-omega-institute/trureturing-experiments/blob/b6cd61ba6d28aabc8307a7c2f83c74cb7c8f9387/experiments/quantum-geometry/ch30-s12-notes/erased-window-readers.md#theorem-9-valuation-labels)

固定 $N_t=N$、$k_t=k$ 时，若缺窗长至多 $\lfloor t^\alpha\rfloor$，两侧判别对所有充分大层成立的精确范围是 $\alpha<1-2^{-N-6k}$，等号处已有不可区分的地址。取 $k=0$，零、一、两个附加比特分别容纳 $1,2,4$ 种标签，对应临界幂 $1/2,3/4,15/16$。沿一次条件 Born 测量所得的几乎每条方向，逐帧发送一个固定标号的完整赋值还可用变长码。写 $a=2m+e$，先用 Elias gamma 码发送 $m+1$，再发送奇偶位 $e$，平均每帧用 $2.991081$ 位。[固定容量的临界幂](https://github.com/the-omega-institute/trureturing-experiments/blob/b6cd61ba6d28aabc8307a7c2f83c74cb7c8f9387/experiments/quantum-geometry/ch30-s12-notes/erased-window-readers.md#theorem-10-critical-power-for-a-fixed-register) · [典型方向的平均传输位数](https://github.com/the-omega-institute/trureturing-experiments/blob/b6cd61ba6d28aabc8307a7c2f83c74cb7c8f9387/experiments/quantum-geometry/ch30-s12-notes/valuation-gamma-code.md)

若允许补零深度随 $t$ 增长，可处理占深度固定比例的缺窗。设绝对误差至多 $\delta>0$，$C=e^\gamma$，已知 $L\le\lambda t$，$0<\lambda<1$。当 $2\delta+2\tau<-C\ln[\lambda(2-\lambda)]$ 时，一次读数就能在充分深层辨认每个 $m(q)\le\tau$ 的父址（$\tau\ge0$）。若 $\lambda>e^{-2\delta/C}$，即使取得所有补零深度的读数，也有余量轨迹相容而最低值不同的两条射线。取 $\delta=1/1024$，近零地址的识别保证覆盖 $\lambda<0.96689411$，不可区分的构造覆盖 $\lambda>0.99890401$。两界之间的一般识别边界仍然开放。三帧例子中，$(10,39,13)$ 与 $(10,39,55)$ 只差末帧，最低值约为 $1.25271808$ 和 $1.25449736$。末帧擦去后，所有补零询问可以得到同一组容许读数，最低值却分居 $1.253$ 两侧。[线性缺窗两界与三帧反例](https://github.com/the-omega-institute/trureturing-experiments/blob/b6cd61ba6d28aabc8307a7c2f83c74cb7c8f9387/experiments/quantum-geometry/ch30-s12-notes/erased-window-readers.md)

设同层两个候选地址补 $k$ 帧零后的真值差为 $f_k=R(64^kv)-R(64^ku)$。单次读数的绝对误差至多 $\delta$ 时，$|f_k|>2\delta$ 即可分辨两址。对三帧地址 $u=267855,v=267856$，在 $2\delta=1.65845719$ 时，只有第 $5$ 帧能严格分开。对 $u=267856,v=267885$，记 $S_\infty=|\lim_k f_k|$。取 $2\delta=S_\infty-2^{-p}$，当 $p=24,40,60$ 时，首次分开的补零帧数分别是 $775,50977412,53453693183750$。二分可算出这些下标，沿同一真实方向读到该端点还要求每帧都取零。在 $p=40$ 时，若选取使零尾误判父胞概率最小的源态，给定已落入两候选父胞之一，命中所需零尾的概率约为 $1.1943\times10^{-17}$，从全球面制备一次直接命中的概率约为 $7.8256\times10^{-28}$。[只有第 5 帧分开的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/ray-minimum-positions.md) · [首次分离下标的复算](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/replay/robin-earliest-frame-readout.py) · [球面测量概率](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/zero-tail-hit-probability.md)

若要整层所有地址对的最大读数间隔都保留到 $e^\gamma/(6t)$ 的绝对精度，保留从 $k=0$ 到 $k=K$ 的端点即可。最小的 $K$ 在 $3\le t\le23$ 为 $2$，在 $24\le t\le64$ 为 $3$。[全层截断误差](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/uniform-zero-frame-cutoff.md)

若首尾共缺固定的 $s\ge1$ 帧，中间 $t-s$ 帧的顺序完整，首尾各缺多少也可以未知。固定误差上界 $\delta>0$ 和阈值 $\tau>0$。对充分大的每个深度 $t$，只要实际射线满足 $m(q)\le\tau$，一次误差至多 $\delta$ 的父址余量 $R(q)$ 读数就能识别 $q$。同一读数也能区分 $m(q)\le\tau/2$ 与 $m(q)\ge2\tau$ 两类承诺输入。以三帧地址 $332640$ 的门 $17\mid13\mid32$ 为例，只见 $17\mid13$ 或只见 $13\mid32$，各有 $128$ 个可能父址。前一记录中最接近真实余量的替代地址为 $332670$，间隔大于 $1.77600358$。后一记录中最近的是 $455520$，间隔大于 $0.96836080$。若误差至多 $1/1024$，有理读数 $169/1024$ 在两份记录中都只留下 $332640$。对固定正有理阈值和误差上界，还可由 $t$ 算出一个充分预算 $s_*(t)\to\infty$。当 $s\le s_*(t)$ 且 $t$ 充分大时，生成预算和区分上述两类输入均只需关于记录与读数位长的多项式时间。令 $M=\ln\ln(t\ln64)$。充分大时，该预算至少覆盖首尾共缺 $\lfloor\exp(M/(\ln M)^2)\rfloor$ 帧。 [首尾擦除的书面证明与算例](https://github.com/the-omega-institute/trureturing-experiments/blob/b6cd61ba6d28aabc8307a7c2f83c74cb7c8f9387/experiments/quantum-geometry/ch30-s12-notes/edge-erasure-readers.md#theorem-3-a-fixed-number-of-lost-frames) · [可计算预算与有理读数](https://github.com/the-omega-institute/trureturing-experiments/blob/b6cd61ba6d28aabc8307a7c2f83c74cb7c8f9387/experiments/quantum-geometry/ch30-s12-notes/edge-erasure-readers.md#theorem-4-a-budget-computed-from-t) · [显式充分范围](https://github.com/the-omega-institute/trureturing-experiments/blob/b6cd61ba6d28aabc8307a7c2f83c74cb7c8f9387/experiments/quantum-geometry/ch30-s12-notes/edge-erasure-readers.md#theorem-5-an-explicit-range)

八态寄存器可以保存末尾连续零门数模八的余数。从状态 $0$ 开始，只在所选截止处测量。若每步可逆，最多可准确读三帧。按源态 $0,\ldots,7$ 的次序，零门可取置换 $(1,3,6,7,0,2,4,5)$，所有非零门可取 $(0,2,4,5,1,3,6,7)$，末次测量依同序读出标签 $(0,1,0,2,0,0,1,3)$。四帧至少需要 16 个状态。若每个非零门可与一个新制备的 $s$ 维纯环境作等距更新，再丢弃环境，则对 $s=1,2,3,4,5,6,7$，八态寄存器可准确读取的最长帧数依次为 $3,4,5,5,6,6,7$。当 $s=8$ 时，环境可带走原余数并将寄存器置零，因此任意帧数均可读。所得余数用于缩小需要验算的 Robin 端点集合。 [精确维数递推与八态算例](https://github.com/the-omega-institute/trureturing-experiments/blob/c61d62a1cfc5b98bb364ed1e4a830625c24f37dc/experiments/quantum-geometry/ch30-s12-notes/tail-count-register.md)

若只问一段门记录是否全零，可以在原胞之外接一个复八维相位读者，连续读到 56 帧。取 $A=\{0,1,3,13,32,36,43,52\}$，在标记为 $a\in A$ 的八个基态上制备等幅叠加态 $\phi$。零门保持原态，每个非零门给第 $a$ 项乘 $e^{2\pi i a/57}$，最后投影到 $\phi$ 并将命中读作“全零”。全零输入必命中。有 $1$ 到 $56$ 个非零门时，误报全零的概率恰为 $7/64$，因为 $A$ 的 56 个非零有序差在模 57 下各出现一次。对全零输入绝不错报且使用闭八态寄存器的读者，即使各门依赖公开位置，在此误差下也至多读 56 帧。§39.11 的原胞 $\mathrm{state8}$ 使用整数振幅。若读者限于实八维和正交门，在同一误差要求下至多读 35 帧。各前缀态的中心化密度矩阵位于 35 维实迹零对称矩阵空间，且两两内积严格为负，故最多有 36 个前缀态。 [相位构造与最优长度](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/zero-block-phase-reader.md)

**一叶整数四元数要多大，才能分清两个已知的门？（书面推导。）** §39.11 的门 $1$ 和 $63$ 各重复 69 帧，射线在追加 $2$ 帧和 $1$ 帧时首次达到最低 Robin 余量。各重复 7236 帧时，先后倒转，分别需 $2$ 帧和 $3$ 帧。假设两门等可能，从其中一次实际门作用读取门名。用单个四元数 $x/\|x\|$ 作探针，其中 $0\ne x\in\mathbf Z^4$，用振幅平方和 $\|x\|^2\le T$ 计预算。两种输出的最小绝对内积为 $\mu(T)\sim1/(2T)$。例如 $x=(3,0,4,-4)$ 在 $T=41$ 时恰给 $1/82$。若测量必须报告门名，最小错误率渐近 $1/(16T^2)$；若允许回答“未定”并要求每次认出的门名正确，最小未定率渐近 $1/(2T)$。[两层的算术排序](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/ray-minimum-positions.md) · [整数反射构造与精度证明](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/quaternion-probe-overlap.md)

若整条原胞门记录都丢失，只知深度 $t$，一次 $R(64^{k_t}q)$ 读数仍可用于区分两类射线。固定 $0<a<b$，承诺实际射线满足 $m(q)\le a$ 或 $m(q)\ge b$。写 $B=e^\gamma\ln(t\ln64)$，$[x]_+=\max(0,x)$。在两类父址之间取读数差绝对值的最小值，则对每个固定 $J>0$，当 $t\to\infty$ 时，该间距为 $[b-a-(B-a)/(2\cdot64^{k_t})]_++O_{a,b,J}(B^{-J})$，一致适用于所有整数 $k_t\ge0$。间距大于两倍误差上界时，读数可判定阈值的哪一侧成立。三帧取 $a=1/2,b=2$，补一帧零。$71$ 个低侧父址的最大读数小于 $0.983042$，$221888$ 个高侧父址的最小读数大于 $2.000005$。即使误差达到 $1/2$，报告读数是否超过 $3/2$ 的一位也能判对整层。这个比特给出承诺类别，每类仍有多个可能父址。同一层只读 $k=1$ 时，低高两侧的最小读数间距为 $1.01696427\ldots$。若读 $k=0,1$ 两个端点，对每对低高父址先取两处读数差绝对值的最大值，再在所有配对中取最小，所得间距为 $1.50206651\ldots$，由 $504000$ 与 $377124$ 取得。 [全门缺失的书面证明与三帧枚举](https://github.com/the-omega-institute/trureturing-experiments/blob/b6cd61ba6d28aabc8307a7c2f83c74cb7c8f9387/experiments/quantum-geometry/ch30-s12-notes/blind-readings.md#theorem-3-the-least-distance-between-the-two-classes) · [两个盲探针的间距](https://github.com/the-omega-institute/trureturing-experiments/blob/b6cd61ba6d28aabc8307a7c2f83c74cb7c8f9387/experiments/quantum-geometry/ch30-s12-notes/blind-readings.md#the-three-frame-example)

要从同样的空记录恢复任意实际父整数 $q$，设每次读数允许绝对误差 $2^{-b}$，各次误差可任意取值。充分大深度 $t$ 上，保证整层恢复所需的最少二进小数位数为 $b_t=6t+\log_2 t+O(1)$。只读补零深度 $2t$ 和 $3t$ 已能达到此精度阶。两数之差约为 $e^\gamma\ln[(x+3t)/(x+2t)]$，其中 $x=\log_{64}q$。这个函数严格递减，相邻父址间的函数值之差为 $1/(64^t t)$ 量级。反方向，Maynard 的有界素数间隙给出每个充分大层上的两个父址，整条射线的读数差均为 $O(1/(64^t t))$，自适应选端点也须达到上述每读精度。三帧地址 $524219$ 和 $524221$ 都是素数。当每读误差上界为 $2.58\times10^{-7}$ 时，所有端点都容许两址收到相同答案。 [两读恢复与全射线精度下界](https://github.com/the-omega-institute/trureturing-experiments/blob/b6cd61ba6d28aabc8307a7c2f83c74cb7c8f9387/experiments/quantum-geometry/ch30-s12-notes/blind-readings.md#theorem-4-precision-for-recovering-the-parent)

<a id="robin-block-sums"></a>

**两道整除检验选出哪些地址？（手工推导）** 深度为 $t\ge3$ 时，把含哨兵的父整数 $q$ 从右端起每 $\ell=\lceil\sqrt t\rceil$ 道门分成一块。令 $X=64^\ell$，块值依次为 $a_0,a_1,\ldots$，于是 $q=\sum_i a_iX^i$。第一道检验要求块值之和能被 $X-1$ 整除，第二道要求交错和能被 $X+1$ 整除。因为 $X$ 对这两个模数分别余 $1$ 与 $-1$，而两模数互素，通过正好等于 $X^2-1\mid q$。例如 $t=7$ 时整层恰有 $64$ 个父址通过。遍历其全部补零端点，最小余量约为 $0.836525$，由 $q=7559142440850$ 补一帧取得。

还可以预先为每层只选一个带符号终端。让一条独立的参考门流重复一段 $24$ 帧的原生门词，记其第 $t$ 层算子为 $G_t$，零门为 $U_0$。量 $U_0^{-t}G_t$ 在连续 $288$ 帧中恰好遍历全部带符号算子。任何同层实际地址最多补 $287$ 个零门就能与参考流当时的算子对齐。实现这种全覆盖的周期门词至少长 $24$ 帧。若只许在完全平方数深度检查，就将第 $j$ 个门共轭为 $U_0^{j^2-j}U_{d_j}U_0^{-(j^2-j)}$，在第 $j^2$ 帧施行，其余帧都用零门。此时从深度 $t$ 到一次对齐只需 $O(\sqrt t)$ 帧。

如果读者只收到可重放的未知终端，普通量子信道可辨出 $144$ 个忽略整体符号的算子。对一个指定信道要求相符时必收，并对其余 $143$ 个信道等权计算误收率，两次查询可达的最小平均误收率为 $1/325$，三次可降到零。要对齐完整带符号算子，须给装置提供相位参考。若能相干调用 $1\oplus g$，同一要求下三次查询仍至少误收 $11/17507$，四次能准确判定。

每帧独立制备 $I_8/8$ 时，64 个门等概率。要在预定深度 $t$ 估计地址 $q_t$ 的除数比 $D(n)=\sigma(n)/n$，可只保留它模 $L_z=\operatorname{lcm}(1,\ldots,\lfloor z\rfloor)$ 的余数，用 $D(\gcd(q_t,L_z))$ 读数。取 $z=c\ln t$，$c>0$。几乎必然，加性误差的下极限为零，而且对每个固定 $\rho>1$，区间 $T\le t\le\rho T$ 内的最大误差随 $T\to\infty$ 趋于 $e^\gamma\ln(1+1/c)$。同一公式适用于补零后除数比的上确界 $2D(\operatorname{odd}q_t)$ 及其截断读数。取 $c=1$ 时，约 $\log_2 t$ 位模数给出的峰值为 $e^\gamma\ln2$。[公平门流的书面推导](https://github.com/the-omega-institute/trureturing-experiments/blob/2322b0f94fe3b5558b87d171bc06597997a67424/experiments/quantum-geometry/ch30-s12-notes/fair-stream-truncation.md)

同一串独立制备的 $I_8/8$ 帧可以用三个初始循环标号来读。对每个标号，在当前地址 $q_t$ 的 Robin 分数 $\sigma(q_t)/(e^\gamma q_t\ln\ln q_t)$ 达到整条补零链的最大值时记一次，并列也计。这里沿链可乘以 $64$，也可除以 $64$，只取大于 $5040$ 的整数。分数严格超过 $1$ 的峰才给出负余量证书。固定 $\alpha>1$，当 $T\to\infty$ 时，三个标号在 $T\le t<T^\alpha$ 的计数联合收敛到三个独立的泊松变量，各自均值为 $\ln\alpha/\ln2$。例如，在 $[T,T^2)$ 内，指定标号至少命中一次的概率趋于 $1-e^{-1}$，三个标号中至少一个命中的概率趋于 $1-e^{-3}\approx95.02\%$。沿几乎每条独立帧记录，每个标号截至 $T$ 的累计峰数都渐近于 $\ln\ln T/\ln2$。按一个实测方向逐层细分时，对几乎每条方向，每个标号的累计峰数渐近于 $(48/\pi^2)T/(\log_2 T)^2$。[独立帧计数的书面证明](https://github.com/the-omega-institute/trureturing-experiments/blob/2322b0f94fe3b5558b87d171bc06597997a67424/experiments/quantum-geometry/ch30-s12-notes/independent-frame-peaks.md) · [附录 J.2 的单方向计数](appendix-j-s02-klein64-path-sampling.md#klein64-robin-zero-run-frequencies)

如果每帧独立制备计算基中的实整数振幅向量，单门命中概率的上确界改为 $r_\eta=\lambda_{\max}(\operatorname{Re}M_g)$，其中 $M_g=\mathcal D_\eta(E_g)$，实部逐项取。取无去相干、半去相干和完全去相干时，$1/r_\eta$ 分别为 $16/[1+(2/3)^{3/2}]\approx10.36047$、约 $13.97705$ 和约 $16.30781$。由 [@conj-riemann-hypothesis] 和 [@thm-robin-of-rh]，这些输入的 $W$ 也恒为零。[实振幅与整数取整](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/tetrahedral-gate-weights.md)

**一次方向测量可以读多少帧？（手工推导）** 在一个量子比特上选用自旋相干测量 $F(dv)=(I+v\cdot\sigma)d\Omega/(4\pi)$，保留方向落入标准正八分球 $O$ 的试验。该方向在哪个四分子胞内，就读出哪个分支，每三层合成一帧。要读 $N$ 帧，只需把方向分成 $64^N$ 个胞及一个外部结果。胞 $C$ 的效应是 $F(C)=(\Omega_C I+A_C\cdot\sigma)/(4\pi)$，其中 $\Omega_C$ 为球面面积，$A_C=\frac12\oint_{\partial C}v\times dv$ 为按正向边界计算的向量面积。根胞的效应为 $B=(2I+\sigma_x+\sigma_y+\sigma_z)/16$。完全混态在根胞中按面积取样。一般输入态的 Bloch 向量为 $r$ 时，条件概率相对均匀面积的密度为 $(1+r\cdot v)/(1+(r_x+r_y+r_z)/2)$。 [自旋相干测量](https://arxiv.org/abs/2107.12396)

<a id="robin-depth20-three-label-born"></a>

**三个循环标号合并后，命中父胞的实测方向有多大概率继续读到零？（手工推导与区间复算）** 沿用上一段以方向落在正八分球为条件的自旋相干测量。取第 20 帧的最优父地址 $q_*=2523759673263656795310646970031865500$。固定一个标号，记读到 $q_*$ 的父胞为 $P_0$，下一帧实际读到零的子胞为 $Q_0$。把标准轴按 $0\to1\to2\to0$ 循环置换，得到另外两个标号的父子胞。父地址去掉哨兵后的前两位是 $32$，先走中心，再走一个角。三个父胞各在该中心胞的不同角子胞内，内部互不相交。以 $P$ 和 $Q$ 分别表示三个父胞和三个子胞的并集，$Q\subset P$。[最优父地址的固定复算](https://github.com/the-omega-institute/trureturing-experiments/blob/8e2d6b19d20e75f27d520b28017335cd6b963721/experiments/quantum-geometry/replay/robin-depth20-minimum.py)

设 $\mathbf d=(1,1,1)/\sqrt3$，$c_S=\mathbf d\cdot A_S/\Omega_S$。对 $S=P_0,Q_0$，三个旋转像的面积总和为 $3\Omega_S$，向量面积总和为 $3\Omega_Sc_S\mathbf d$，因为垂直于 $\mathbf d$ 的分量抵消。记输入 Bloch 向量沿轴的投影为 $z\in[-1,1]$。由测量效应得

$$
\Pr(Q\mid P)=p(z)=\frac{\Omega_{Q_0}}{\Omega_{P_0}}\,
\frac{1+zc_{Q_0}}{1+zc_{P_0}}.
$$

父胞面积非零，故 $|c_{P_0}|<1$。$p$ 的导数符号由 $c_{Q_0}-c_{P_0}$ 决定，遍历输入态的极值直接代入 $z=\pm1$。

复算时，将 $q_*$ 展成四进制，去掉哨兵 $1$，其余 $60$ 位从高到低作四分指令。顶点从三个坐标单位向量起步。角指令 $i$ 保留第 $i$ 列并将它分别加到其他两列。中心指令 $3$ 依次用 $(w_0+w_1,w_1+w_2,w_2+w_0)$ 替换原来的三列。再追加三个 $0$ 得到 $Q_0$。对所得有序正向整数顶点 $a,b,c$，用

$$
\Omega=2\arctan\frac{\det(a,b,c)}{\|a\|\|b\|\|c\|+(a\cdot b)\|c\|+(b\cdot c)\|a\|+(c\cdot a)\|b\|},
$$

$$
A=\frac12\sum_{(u,v)=(a,b),(b,c),(c,a)}
\arctan\frac{\|u\times v\|}{u\cdot v}\,\frac{u\times v}{\|u\times v\|}.
$$

这里各边端点的内积都为正。向量面积式把每条短测地边的圆心角乘以有向单位法向，并对三边求和。[van Oosterom 与 Strackee 的立体角公式](https://doi.org/10.1109/TBME.1983.325207)

用 512 位及 768 位实数区间分别核对三胞求和与轴向投影。两种精度均得 $c_{Q_0}>c_{P_0}$。把 $p(-1)$ 和 $p(1)$ 分别夹在以下两个区间，

$$
\begin{aligned}
0.1534099565393487542836 &<p(-1)<0.1534099565393487542837,\\
0.1534099565393487543915 &<p(1)<0.1534099565393487543916.
\end{aligned}
$$

对最大混合输入，已知方向落在根八分球时，父事件的概率为 $6\Omega_{P_0}/\pi\approx2.89688\cdot10^{-38}$。同一个测得的方向给出父胞和下一帧的读数。以上约 $15.341\%$ 是在父事件发生后下一帧读到零的条件概率。此处推导由 loning 提供。

读完 $r\ge1$ 帧后，在每个闭胞内任选一个代表方向，并把该胞的条件 Born 概率赋给它。用 $W_\infty$ 表示原方向分布与这一离散分布之间所有耦合中最小的本质最大球面距离。[§30.7 的胞径公式](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#sec-ch30-7-3)给出

$$
\frac14\arctan\frac1{3\sqrt2\,r}\ \le\ W_\infty\ \le\ \delta_r,\qquad
\delta_r=\arccos\frac{9r^2}{9r^2+1}.
$$

上界把每个实测方向与同胞代表配对。为得下界，记 $\beta=\arctan(1/(3\sqrt2\,r))$。连续保留 $x$ 轴端角的胞满足 $x\ge3r(y+z)$，包含八分体内距该轴小于 $\beta$ 的方向。这片开帽中至多有一个胞代表。轴和沿 $y=z$ 距轴 $\beta/2$ 的方向至少有一个距所有代表不小于 $\beta/4$。任意输入态的条件分布在两者的每个邻域都有正质量。取 $r=8$，两端约为 $0.00736$ 和 $0.05889$ 弧度。若保留量子参照，并沿胞代表制备输出纯态，则与沿实测方向制备所得的条件联合态的迹距离至多 $\sin(\delta_r/2)$。这是同胞内两纯态的迹距离界经条件平均所得。八帧时上界为 $1/\sqrt{1154}<0.02944$。

第一帧有 $64$ 个胞。对每个胞，固定输入的 Bloch 向量长度 $h$，在所有输入方向中取最小命中概率。最难命中的胞随 $h$ 恰好换族两次。记 $\mathcal A$ 为三角字 $012$ 的六种坐标置换，$\mathcal B$ 为 $010$ 的六种坐标置换。完全混态从 $\mathcal A$ 开始；在 $h_1\approx0.63646527649$ 之后由 $\mathcal B$ 取最小；在 $h_2\approx0.99932218682$ 之后直至纯态又由 $\mathcal A$ 取最小。两个切换点各有十二个胞并列。以 $h=0.99$ 为例，$010$ 与 $012$ 的最小条件概率分别约为 $0.000346$、$0.000407$。为核验全部半径，设胞和根的面积、向量面积分别为 $(w,a)$、$(W,A)$。该胞的最小概率至少为 $m$，恰在 $w-mW\ge h\|a-mA\|$ 时成立。用面积和向量面积比较两胞，所得关于 $m$ 的多项式至多三次，区间运算隔离出这两处切换。[可复算的全半径分类](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/replay/first-frame-qubit-minimum.py)

**三个缺帧记录的概率能恢复一个量子比特吗？（手工推导与区间校验）** 多次制备同一未知态，每次测一次方向，条件于方向落进正八分球，把它写成三帧。在预定位置擦去一帧，只问可见记录是否容许一个补全 $q$，使其零门射线有某个端点 $64^kq$ 的 Robin 余量小于 $0.17$。在整层 $64^3\le q<2\cdot64^3$ 中，唯一通过的地址是 $332640$，三帧为 $17\mid13\mid32$。它在 $k=0$ 的余量约为 $0.16521747$，次小余量约为 $0.17639459$。对 $k\ge1$，整层的奇部饱和得分至多为 $2816/585$，参考值至少为 $e^\gamma\ln\ln(64^4)$，余量一律大于 $0.19388$。因而在这个阈值下，只要比较两个可见帧是否与极小地址吻合，就能给这次实验记零或一。把阈值降至零，则本层的每次实验都记零。

分别擦去首、中、末帧得到三个条件概率 $p_j$。令 $S_j$ 为读一的方向集合，面积为 $\Omega_j$，向量面积为 $V_j$。写 $a_j=\Omega_j/\Omega_O$、$u=V_O/\Omega_O=(1,1,1)/2$，令矩阵 $M$ 的第 $j$ 行为 $V_j/\Omega_O-a_j u$。由上面的方向效应，概率满足 $p=a+Mt$，其中 $t=r/(1+u\cdot r)$。按整数顶点在每个 $S_j$ 上积分，得到 $-2.514\cdot10^{-16}<\det M<-2.513\cdot10^{-16}$，故先解 $t=M^{-1}(p-a)$，再取 $r=t/(1-u\cdot t)$，即恢复原态的 Bloch 向量。最大混合态的三个响应概率约为 $0.0000970,0.0001148,0.0000764$；实际估计这些低概率需要重复制备。若只给两个这样的条件概率，每个概率在态球内定出一个平面，两者仍无法区分穿过同一内点的一段状态。[蓝图中的同一射线](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-1)

<a id="robin-three-frame-erasure"></a>

记 $X=64^3$。把每个 $d<2X$ 加到其倍数的约数和中，就得到 $m<2X$ 的全部 $\sigma(m)$。对每个奇数 $m$，整数比较给出 $2\cdot585\,\sigma(m)\le2816m$，在 $m=405405$ 取等。若 $q=2^a m$，则 $\sigma(64^kq)/(64^kq)=(2-2^{-a-6k})\sigma(m)/m$，从而 $k\ge1$ 时的余量大于 $0.19388$。在 $k=0$，因 $e^\gamma\ln\ln X>4.49$，可筛去所有 $1000\sigma(q)\le4313q$ 的地址，它们的余量严格大于 $0.177$。对余下地址作区间比较，低于 $0.177$ 的按余量从小到大恰为 $332640,360360,277200$。前两项分别落在 $(0.16521,0.16522)$ 和 $(0.17639,0.17640)$，所以严格阈值 $0.17$ 只留下第一个地址。

积分时固定两枚可见帧，让缺帧遍历 $0,\ldots,63$，把对应胞的面积和向量面积分别相加。擦去末帧时，这 $64$ 个胞合成同一个两帧父胞。对每个三角形，按正向排列它的整数顶点 $a,b,c$。其面积为
$$
2\operatorname{atan2}\!\left(\det(a,b,c),\,\|a\|\|b\|\|c\|+(a\cdot b)\|c\|+(b\cdot c)\|a\|+(c\cdot a)\|b\|\right).
$$
沿正向边 $v\to w$，向量面积的贡献为 $\operatorname{atan2}(\|v\times w\|,v\cdot w)\,(v\times w)/(2\|v\times w\|)$。这是大圆弧角乘单位法向量的一半。以这些量组成上文的中心化矩阵，144 位 Arb 区间给出算术擦帧的行列式界。若先擦蓝图编号，则以 $46\mid50\mid41$ 固定可见帧，再逐个把补全地址换成算术地址后积分。蓝图矩阵的整行列式在 $(-1.173,-1.172)\times10^{-16}$ 内，中、末两行和 $x,z$ 两列的子行列式在 $(6.3811,6.3813)\times10^{-11}$ 内。后一界可直接用两行积分所得的中心化矩阵复算。 [实验仓固定复算](https://github.com/the-omega-institute/trureturing-experiments/blob/0d7e98e8f6934a4b6a769edb989ae421b9bbc992/experiments/quantum-geometry/replay/robin-erasure-tomography.py)


§22.4 的射线极小值给出了读父胞与读子胞的具体区别。在第 $3$ 至第 $64$ 层出发的全部零门射线中，唯一极小整数 $m_*$ 位于第 $63$ 层，且 $v_2(m_*)=9$。若读到第 $62$ 层的父地址 $m_*/64$，即可算出追加零门会达到这个极小值。若沿实测方向继续细分，读到子地址 $m_*$ 的条件概率，对最大混合态约为 $0.17482431$，遍历全部量子比特态时从约 $0.02873876$ 到 $0.21878161$。这些概率是子胞与父胞效果算符之比的两个广义特征值及中性态取值。[极小整数、胞面积与条件概率的区间核验](https://github.com/the-omega-institute/trureturing-experiments/blob/c61d62a1cfc5b98bb364ed1e4a830625c24f37dc/experiments/quantum-geometry/ch30-s12-notes/ray-threshold-minimum.md) 还可直接用有理阈值 $181/2000$ 选出这两个事件。不同整数的次小余量约为 $0.0910539194663$，故在上述范围内，等待任一零门后继的余量低于阈值，首次命中的区域就是父胞；只检查当前原始地址时，首次命中的区域就是子胞。[阈值与次小整数的认证](https://github.com/the-omega-institute/trureturing-experiments/blob/c61d62a1cfc5b98bb364ed1e4a830625c24f37dc/experiments/quantum-geometry/ch30-s12-notes/ray-threshold-minimum.md#the-threshold-readings)

**构造一个可计算的测量方向。** 从任意前缀出发，第 $j$ 轮写入门 $63$，令写完时的深度为 $m$，再写 $jm$ 个零门。由 [@conj-riemann-hypothesis] 和 [@thm-robin-of-rh]，这条门流上的所有合法地址均有严格正余量。

门 $63$ 含三个中心子步，连续两次选中心已使闭子胞落在父胞内部。配合网格的有效胞径界，这条门流确定一个可按指定精度计算、避开所有细分边界的球面方向。写完门 $63$ 后 $h_m$ 为奇数，其后的长零段给出 $0<\xi-h_m/64^m<64^{-(j+1)m}$，其中 $\xi=\lim h_t/64^t$。因此它的算术坐标是 Liouville 数。单点在连续自旋方向测量下的概率为零。由空前缀出发，前 24 帧里门 $63$ 出现在第 $1,3,10$ 帧，其余都是零。[构造、认证规则与有限重放](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/replay/robin-computable-direction.py)

**一个因子可以覆盖哪些前缀？** 设 $t\ge3$，$C=e^\gamma$，$b_t$ 是层顶标尺 $C\ln\ln(2\cdot64^t)$ 的有理上界。每个补全地址 $q$ 都在 $[64^t,2\cdot64^t)$，由 [@conj-riemann-hypothesis] 与 [@thm-robin-of-rh] 得 $D(q)=\sigma(q)/q<C\ln\ln q\le b_t$。因此要求 $D(q)>b_t$ 的测量效应为零，公共种子能覆盖的最大前缀长度按空集约定为 $J(t)=0$。正阈值的因子检验有实际读数。例如在第三层要求 $D(q)>14/5$。任一一帧前缀 $H$ 的补全区间 $[64^2 H,64^2(H+1))$ 都含有 $120$ 的倍数，其除数比至少为 $D(120)=3$。若要用同一方法覆盖每个两帧前缀，种子须不超过 $64$。其间最大的除数比恰为 $D(60)=14/5$，达不到严格门槛。这个门槛只检验除数比。[整数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/196b006b527050584fbcaa6c6c75520e217ee179/experiments/quantum-geometry/replay/robin-cover-seeds.py)

**追加同一串零门，何时能让整层通过检验？（手工推导）** 设原始深度 $s\ge3$，始址 $q$ 遍历 $[64^s,2\cdot64^s)$ 内的整数。先追加 $t-s$ 个零门（$t\ge s$），再在所有 $q$ 和所有额外零帧数 $k\ge0$ 中取最小余量 $B(s,t)$。只须先求一个有理极值 $M_s=2\max D(m)$，其中 $m$ 遍历小于 $2\cdot64^s$ 的正奇数。每个这样的 $m$ 恰有一个二的幂倍数落在始址层内，而 $2D(m)$ 是该射线上约数比的极限。因此 $0\le B(s,t)-[C\ln(t\ln64)-M_s]\ll\ln(t+2)/t$。从达到最大值的奇部出发，再添 $\lceil2\log_{64}(t+1)\rceil$ 帧，就足以给出这里的另一侧估计。特别地，当 $s\to\infty$ 时，$B(s,t)=C\ln(t/s)+o(1)$ 对所有 $t\ge s$ 一致。

令 $Z(s)$ 为使每个始址及其全部后继都严格为正所需的最少附加零帧数。取 $\exp(M_s/C)/\ln64$ 的有理上端 $U_s$，包围宽度小于 $1/4$，则 $\widehat Z(s)=\max(0,\lfloor U_s\rfloor+1-s)$ 是可计算的安全帧数，超出 $Z(s)$ 至多 $O(\ln(s+2))$。在第 $3$ 至第 $13$ 层，该上界给一帧；第 $14$ 至第 $64$ 层给零帧。§22.4 的逐段证书在整个有限范围给出 $Z(s)=0$。书中所钉 RH 声明和 Robin 蕴含给所有 $s\ge3$ 同一零值。

<a id="robin-outer-list-eventual-emptiness"></a>

按 [@conj-riemann-hypothesis]，Musin 推论 1 给出 $R(n)>1.2/\sqrt{\ln n}$，对充分大的整数 $n$ 一致成立。取 $Y=s\ln64$，对层内任一始址 $q$ 添 $k=\lceil2\log_{64}s\rceil$ 个零帧，得到 $n=64^kq$。写 $m=\operatorname{odd}(q)$，则 $\ln n=Y+O(\ln s)$，且 $D(n)=(2-2^{-v_2(n)})D(m)$，其中 $2^{-v_2(n)}\le s^{-2}$。由 $D(m)\le D(n)<C\ln\ln n$ 可得 $2D(m)\le D(n)+O(\ln Y/s^2)$。标尺增量 $C(\ln\ln n-\ln Y)=O(\ln s/s)$，也小于余量下界的量级。因此对充分大的 $s$，整层的 $M_s\le C\ln Y-1/\sqrt Y$。任何误差至多 $s^{-3}$ 的有理标尺下界都高于 $M_s$，故 §39.11 的约数和外表从某一层起恒为空。 [Musin 推论 1](https://doi.org/10.1007/s40598-020-00136-w)

由 [@conj-riemann-hypothesis]，二阶估计还给出整层共同余量的尺度。令 $n_s$ 为不超过 $e^Y$ 的最后一个巨大丰数。量 $\sqrt{Y}[B(s,t)-C\ln(t/s)]$ 与 $\sqrt{\ln n_s}\,R(n_s)$ 之差为 $O(\ln Y/\sqrt Y)$，对所有 $t\ge s$ 一致。巨大丰数之间的对数间距为 $O(\ln Y)$，而它们的定义把这段间距内约数比的增量限制为 $O(\ln Y/Y)$。由 Ramanujan–Musin 的界，对每个充分大的起点层及任意 $t\ge s$，共同最小余量都在 $C\ln(t/s)+1.393/\sqrt Y$ 与 $C\ln(t/s)+1.558/\sqrt Y$ 之间。因此仅用奇部的安全截止也终会返回零。 [Ramanujan 的界与 Musin 定理 1](https://amj.math.stonybrook.edu/pdf-Springer-final/020-0136.pdf#page=3) 固定任意共同零尾长度序列 $t_s-s\ge0$，上述归一化余量的聚点填满一个区间。沿无穷多个起点深度可逼近左端 $e^\gamma[2(\sqrt2-1)-(2+\gamma-\ln(4\pi))]\approx1.3932$。右端是否达到约 $1.5578$ 的理论上界仍待确定。

<a id="robin-dictionary-message-exponents"></a>

**内外两层词典的消息长度（Loning）。** 对 $t\ge3$ 置 $X=64^t$、$Y=\ln X$。取有理下界 $a_t\le C\ln Y$ 和有理上界 $b_t\ge C\ln\ln(2X)$，误差分别至多为 $t^{-3}$ 与 $2^{-t}$。在第 $t$ 层，内表 $I_t$ 由满足 $D(q)>b_t$ 的地址组成，外表 $O_t$ 由满足 $2D(\operatorname{odd}(q))\ge a_t$ 的地址组成。内表中的原址有严格负余量，外表包含内表，也包含所有射线上有非正端点的地址。每张表投影为三份本地词典，另留一个编号表示未匹配。记内外表各自最长的本地位数为 $w_t^-,w_t^+$。任意两路已知标号的读数能确定同一个有序门串，故 $|I_t|\le 2^{2w_t^-}$，且 $w_t^-\le w_t^+\le\lceil\log_2(1+|O_t|)\rceil$。由 [@conj-riemann-hypothesis]，内表为空，上面的余量界使外表最终也为空。

作为对照，若 RH 失败，设 $\Theta$ 为非平凡零点实部的上确界。两个长度按 $\ln(1+w_t^\pm)/\ln t$ 度量时，上极限均为 $(1+\Theta)/2$。先证上界。若 $\Theta<1$，取 $\Theta<\theta<1$，令 $x$ 为满足 $\vartheta(x)\le Y$ 的最大素数，置 $P=\prod_{p\le x}p$、$\ell(p)=-\ln(1-1/p)$。显式公式及部分求和给出 $x\sim Y$ 和 $\prod_{p\le x}(1-1/p)^{-1}=C\ln Y+O_\theta(x^{\theta-1})$。可先用 $\Theta$ 与 $\theta$ 之间较小的指数吸收对数因子。对 $q\in O_t$，令 $m=2q$、$M(m)=m/\varphi(m)$、$\varepsilon=\ell(x)/\ln x$。由 $M(m)\ge a_t$ 和 $\ln(m/P)=O(\ln x)$，$\ln M(P)-\ln M(m)+\varepsilon\ln(m/P)$ 为 $O_\theta(x^{\theta-1}/\ln x)$。逐素数展开后各项非负，缺失一个 $p\le x$ 耗费 $\ell(p)-\varepsilon\ln p$。置 $\Delta=x^{(1+\theta)/2}$。由于 $p\ell(p)$ 递减，若 $p\le x-\Delta$，耗费至少为 $\varepsilon(\Delta/x)\ln p$。在 $[x-\Delta,x]$ 的缺失素数，其对数和由素数计数误差界控制在 $O_\theta(\Delta)$。因此 $v=P/\gcd(P,m)$ 和 $u=m/\gcd(P,m)$ 的对数均为 $O_\theta(\Delta)$。对 $m=Pu/v$ 计数即得 $\ln(1+|O_t|)=O_\theta(t^{(1+\theta)/2})$。令 $\theta$ 降到 $\Theta$。若 $\Theta=1$，层大小 $64^t$ 就给出上界。

再证 $1/2<\Theta<1$ 的下界。取 $1-\Theta<b_0<b<\min(1/2,2(1-\Theta))$。Robin 的振荡证明给出无穷多个巨大丰数 $h$，其对数超额满足 $\ln D(h)-\ln(C\ln\ln h)\gg(\ln h)^{-b_0}/\ln\ln h$。记巨大丰数的一次幂截点为 $x\sim\ln h$，令 $w=x^{1-b/2}$。在 $[x-w,x)$ 的素数只出现一次，在 $(x,x+w]$ 的素数均未出现。这由 $\sigma(n)/n^{1+\varepsilon}$ 的逐素数最大化得到。因 $\Theta<1-b/2$，素数计数余项保证两区间各有 $\asymp w/\ln x$ 个素数。将它们配对，每对可独立选择保留左素数或换成右素数。所得整数两两不同。约数比的总对数损失为 $O(w^2/(x^2\ln x))=O(x^{-b}/\ln x)$，参考项的对数增量同阶，均小于原超额。

按 $t=\lceil\log_{64}h'\rceil$ 对所得整数 $h'$ 分组。至多 $O(x)$ 组，故有一组至少含 $\exp(cw/\ln x)$ 个整数，其中 $c>0$。把每个 $h'$ 送到不小于 $64^t$ 的第一个倍数。它小于 $2\cdot64^t$，所乘整数至多为 $64$，且 $D$ 不减。层顶有理上界与原参考项的对数差为 $O(1/(x\ln x))+O(2^{-t})$，故仍保留严格超额。每个像至多有 $64$ 个原像。令 $b$ 降到 $1-\Theta$，这给出 $|I_t|$ 的下界指数。若 $\Theta=1$，取 $0<u<1$ 与 $0<b<\min(1-u,1/2)$。振荡给出约数比超额 $\gg(\ln n)^{-b}$ 的 $n$。在 $t=j+\lfloor j^u\rfloor$ 层，$j=\lceil\log_{64}n\rceil$，至少有 $64^{\lfloor j^u\rfloor}-1$ 个 $n$ 的倍数，而标尺增量为 $O(j^{u-1})$。令 $u$ 升到一即可。Robin 的原始振荡论证与巨大丰数截点见 *Grandes valeurs de la fonction somme des diviseurs et hypothèse de Riemann*（J. Math. Pures Appl. 63，1984，187–213 页）第 2、4 节。上述计数给出 $w_t^-$ 的下界指数，因而也给出 $w_t^+$ 的下界。

**方向记录中间少了一段，还能判断整条零门射线吗？（手工推导）** 一帧记录原胞中连续三次四分的分支。已知首段 $P$（含哨兵）与末 $j$ 帧的值 $T$，中间缺 $w$ 帧，可能的完整地址恰为 $q=(P64^w+x)64^j+T$，其中 $0\le x\le Z=64^w-1$。取 $n$ 为不超过 $64^s$ 的最大奇素数连乘 $1,3,15,105,\ldots$，令 $L=(P64^w+T64^{-j})\bmod n$。把 $(L+x)/n$ 约成 $a/b$，则 $b=n/\gcd(q,n)$。若 $Zb^2<n$，这个分数距中点 $(2L+Z)/(2n)$ 小于 $1/(2b^2)$，所以出现在中点的连分数收敛分数中。两个通过的分数之间所需的间距大于整个窗口，故至多恢复一个通过者。三帧记录 $34\mid ?\mid 29$ 取 $n=255255$，收敛分数 $6/17$ 给出中帧 $62$，恢复本层奇部约数比最大的地址 $405405$。[整数恢复的复算](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/replay/robin-erased-address-reader.py) · [本例与本层奇部最大值的核验](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/erased-middle-example.md)

剩余补全满足 $\gcd(q,n)\le\sqrt{nZ}$。将 $q$ 和 $n$ 的奇素因子按最大公因数与最小公倍数重组，就能用奇素数连乘表给这些地址的 $2\sigma(\operatorname{odd}q)/\operatorname{odd}q$ 算出统一有理上界。若上界低于 $e^\gamma\ln(s\ln64)$，每个剩余地址的所有允许零门端点都有正余量。例如在 $64$ 帧中读到前 $43$ 帧全零，末 $21$ 帧缺失，此上界小于 $9.944$，参考值大于 $9.945$，连分数也排除了公因子较大的补全。这个几何胞内 $2^{126}$ 个细胞的每条零门射线都由此排除。

这个筛法自身最少要保留多少帧，也与整层射线的最低余量有关。记这个帧数为 $J_s$，$Y=s\ln64$，$C=e^\gamma$，令 $M_s$ 为本层最大的奇部饱和得分 $2\sigma(\operatorname{odd}q)/\operatorname{odd}q$。以 [@conj-riemann-hypothesis] 的经典 RH 声明代入 Nicolas 的素数连乘二阶公式及由它推出的巨大丰数二阶公式，筛选阈值和层余量中的零点振荡相消，得到
$$\left(\frac{J_s\ln64}{2Y^{3/4}}\right)^2+\frac{\sqrt Y(C\ln Y-M_s)}{C}\longrightarrow 2\sqrt2.$$
这给出两种读数的共同尺度。第一项来自缺帧时对所有小公因子补全的严格排除，第二项由零门射线在整层所能逼近的极值确定。[两种读数与消去振荡的推导](https://github.com/the-omega-institute/trureturing-experiments/blob/c61d62a1cfc5b98bb364ed1e4a830625c24f37dc/experiments/quantum-geometry/ch30-s12-notes/layer-second-order-readings.md)

**一次方向测量怎样数出地址个数？** 固定深度并预先指定一组地址 $E$。在正八分球上，设实测胞 $w$ 占该八分球面积的比例为 $a_w$。若 $w\in E$ 就返回 $1/a_w$，否则返回零。最大混合态条件于进入该八分球时以概率 $a_w$ 落入此胞，故读数的条件期望为 $\sum_{w\in E}a_w/a_w=|E|$。例如只选三帧地址 $332640$，期望为 $1$。

<a id="robin-six-valuation-peak-sieve"></a>

本节推导由贡献者 loning 提出。

**用六档尾零找分数峰（手工推导）。** 对 $n>5040$，写 $y=\ln n$、$h=\ln64$、$a=v_2(n)$。记 $D(n)=\sigma(n)/n$、$C=e^\gamma$、$L(n)=C\ln\ln n$、$R(n)=L(n)-D(n)$，比值 $T(n)=D(n)/L(n)$。追加一个算术零帧时，奇部不变，二因子由 $2-2^{-a}$ 增至 $2-2^{-a-6}$。比较这个因子的相对增量与 $\ln(y+h)/\ln y-1$，得到 $T(64n)>T(n)$ 当且仅当 $2^{a+1}<F(y)$，其中

$$
F(y)=1+\frac{63\ln y}{64\ln(1+h/y)}.
$$

$F$ 严格递增，且 $F(y+h)/F(y)\le(1+h/y)^2<64$。第一个不等式来自 $\ln(y+h)/\ln y\le1+h/y$ 以及对数的凹性所给出的 $\ln(1+h/(y+h))\ge[y/(y+h)]\ln(1+h/y)$。顺链每走一帧，$2^{a+1}$ 乘以 $64$，快过阈值 $F$ 的增长。只要 $n/64$ 是允许的前驱，整链分数峰便恰由 $F(y)\le2^{a+1}\le64F(y-h)$ 判定，等号计入峰值。搜索限制在固定前缀内，或只许从给定 $q$ 向前补零时，另行保留允许链的起点。

深度 $t\ge16$ 的地址满足 $Y\le y<Y+\ln2$，其中 $Y=th$。取 $F(Y+\ln2-h)<S<F(Y)$，且 $S$ 是非二次幂的有理数。峰值不等式给出 $S<2^{a+1}<64S$，故 $b-1\le a\le b+4$，其中 $b=\lceil\log_2 S\rceil$。由于 $F(16h)>64$，$a\le5$ 的地址补一帧会升分。若 $[F(Y-h),F(Y+\ln2)]$ 不含二次幂，两侧阈值落在同一对相邻二次幂之间，六档恰好全是分数峰。每个二次幂在 $y$ 轴上只有一个原像。相邻深度的窗口相隔 $h$，长度为 $h+\ln2<2h$，故这个原像至多落入两个窗口。又因 $\ln(1+1/t)\ge1/(t+1)$，有 $F(th)=O(t\ln t)$，故到 $T_0$ 为止，例外深度至多 $O(\ln T_0)$ 个。

第 20 层的四个阈值 $F(114\ln2),F(115\ln2),F(120\ln2),F(121\ln2)$ 依次在开区间 $(84,85),(85,86),(90,91),(91,92)$ 内。因此可取 $S=88$，峰值恰有 $6\le a\le11$。末帧为零且前一帧非零的组合有 $63$ 个，在全部 $64^2$ 个末两帧组合中占 $63/4096$。

对该层任一峰 $q$，令 $q=2^am$，其中 $m$ 为奇数。全层证书给出 $R(q)>0$。所有向前补零端点的 $T$ 至多为 $T(q)$，所以它们的 $R=L(1-T)$ 至少为 $R(q)$。又因 $6\le a\le11$，$q/64$ 是唯一前驱。设 $y=\ln q$，则

$$
R(q)-R(q/64)=C\ln\!\left(\frac{y}{y-h}\right)-63\cdot 2^{-a}D(m).
$$

当 $a\le9$ 时，第一项至多为 $C\ln(20/19)<63/512$，而第二项的绝对值至少为 $63/512$，故最低点在 $q$。这四档在全部峰中占 $(32+16+8+4)/63=20/21$。取 $q_1=2^{11}3^{69}$，再取 $q_2=2^{11}3^{46}5^4\cdot7\cdot11\cdot13\cdot17\cdot19\cdot23\cdot29$。两个地址均在第 20 层，除以 $4096$ 余 $32\cdot64$。用 $D(m)=\prod_{p^e\parallel m}(p^{e+1}-1)/[p^e(p-1)]$ 代入，两个余量差分别落在 $(0.0449322,0.0449324)$ 和 $(-0.0024672,-0.0024671)$，最低点分别为 $q_1/64$ 和 $q_2$。[全层区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/8e2d6b19d20e75f27d520b28017335cd6b963721/experiments/quantum-geometry/replay/robin-depth20-minimum.py)

可用有理数复算以上阈值和余量差。先提取 $2$ 的幂，把对数真数缩到 $[1,2]$。令 $z=(x-1)/(x+1)$，截取 $2\sum_{j=0}^{31}z^{2j+1}/(2j+1)$，余项介于零与 $2z^{65}/[65(1-z^2)]$ 之间。由 Euler–Maclaurin 公式，$\gamma$ 与 $H_N-\ln N-1/(2N)+1/(12N^2)-1/(120N^4)$ 的差介于零与 $1/(252N^6)$ 之间。取 $N=64$ 给出 $0.57721566490<\gamma<0.57721566491$。指数函数取前 32 项，下一项的两倍已足以包住剩余尾和。

**怎样从方向测量的期望读出整层最低余量？（手工推导）** 在深度 $s\ge3$ 读出有序地址 $q$，统一追加 $k_s=\lceil2\log_{64}(s+1)\rceil$ 个零门，记实际端点余量为 $U_s(q)=R(64^{k_s}q)$。为突出较低的余量，给每次读数赋分 $e^{-\lambda U_s(q)}$。设 $E_q$ 为方向胞的测量效应，$B=\sum_qE_q$ 为整个八分球的效应。矩阵 $H_s(\lambda)=\sum_q e^{-\lambda U_s(q)}E_q$ 给出这个分数的期望。对任何输入态 $\rho$，条件期望为 $\operatorname{Tr}(\rho H_s)/\operatorname{Tr}(\rho B)$。每个胞在每个输入态下都有至少 $p_s=2^{-18s}/(256\pi^2)$ 的条件概率。因而取条件期望的负对数并除以 $\lambda$，所得值介于 $\min_q U_s(q)$ 和它加上 $\ln(1/p_s)/\lambda$ 之间。

取 $\lambda_s=s\lceil\sqrt s\rceil$。由 [@conj-riemann-hypothesis] 和 [@thm-robin-of-rh]，每个 $U_s(q)$ 都严格为正，因此 $H_s(\lambda_s)-B$ 严格负定。在 $s=3$ 的全部 $262144$ 个有序地址中，追加一帧零门的最小余量约为 $0.255579$。它由门序列 $1,62,62$ 唯一取得，端点整数是 $17297280$。[矩阵不等式、抽样成本与逐地址核验](https://github.com/the-omega-institute/trureturing-experiments/blob/c61d62a1cfc5b98bb364ed1e4a830625c24f37dc/experiments/quantum-geometry/ch30-s12-notes/ordered-reading-expectation.md)

若要读出余量随深度的波动，可取更大的权重 $\lambda_s/s^{3/2}\to\infty$。令 $Y=s\ln64$，将上一段的负对数期望除以 $\lambda_s$ 再乘 $\sqrt Y$，所得 $V_s$ 对所有输入态都以 $o(1)$ 误差追踪 $\sqrt Y[C\ln Y-2\max_{m<2\cdot64^s,\ m\text{ 为正奇数}}D(m)]$。在书中所引的 RH 声明下，跟踪正频率 $\nu$ 的对数平均 $(\ln N)^{-1}\sum_{s=3}^N V_se^{-i\nu\ln s}/s$ 在且仅在 $1/2+i\nu$ 是零点时有非零极限，其模为 $C m_\nu/(1/4+\nu^2)$，其中 $m_\nu$ 是重数。取有限窗口时，在精确共振附近，响应取决于频率的偏移量相对于 $1/\ln N$ 的大小。[频率系数与有限窗口的响应](https://github.com/the-omega-institute/trureturing-experiments/blob/c61d62a1cfc5b98bb364ed1e4a830625c24f37dc/experiments/quantum-geometry/ch30-s12-notes/layer-second-order-readings.md#proposition-3-frequency-coefficients)

在独立均匀门的测量中，还可以直接取样本中最低的端点余量。在充分大的各深度有放回地抽取 $N_s=\lfloor64^s\exp[-aY^{3/4}/\ln Y]\rfloor$ 次，$a\ge0$ 固定。样本最低余量减去整层最低余量，再乘 $\sqrt Y$，几乎必然趋于 $3Ca^2/(2\pi^2)$。因此这一抽样成本在归一化读数中产生一个已知常数，只移动零频均值，所有正频率的极限系数都保持。 [近极值地址数与抽样阈值](https://github.com/the-omega-institute/trureturing-experiments/blob/c61d62a1cfc5b98bb364ed1e4a830625c24f37dc/experiments/quantum-geometry/ch30-s12-notes/ordered-reading-expectation.md#theorem-4-near-extreme-addresses)

<span id="robin-earliest-frame-sampling"></span>

**读取最早极小帧（Loning）。** 取第 $t$ 层地址 $q=2^ab$，其中 $b$ 为奇数，置 $D=\sigma(b)/b$、$C=e^\gamma$、$x=\log_{64}q\in[t,t+1)$。在算术补零射线上，
$$
R(64^{k+1}q)-R(64^kq)=C\ln\!\left(1+\frac1{x+k}\right)-\frac{63}{64}2^{-a}64^{-k}D.
$$
当 $t\ge3$ 时，相邻两项正贡献之比至少为 $(x+k)/(x+k+2)>1/64$。因此最早使增量非负的 $k$ 就是最早极小帧，等号也包含在内。约数比上界 $D=O(\ln t)$ 将首次交叉限制在整个地址层一致的 $k=O(\ln t)$。在此范围，正项为 $(C/t)(1+O(\ln t/t))$。令 $H=64C/63$、$y=\log_{64}(tD/H)-a/6$，则交叉位置夹在 $\max(0,\lceil y-\eta_t\rceil)$ 与 $\max(0,\lceil y+\eta_t\rceil)$ 之间，其中 $\eta_t=O(\ln t/t)$ 可在整层统一选取。 [Axler，定理 1.1](https://doi.org/10.1017/S0004972717000624)

沿用 [§39.11.1](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-1) 的单方向经验约数比律。在固定奇模的计算中，可同时保留有限个末尾子步。每一步都会置换模余数，故细分映射与均匀余数律的乘积是平稳测度。后缀前的余数若均匀，每个指定后缀之后的余数仍均匀。由有限模遍历定理，终端余数与后缀在经验极限中独立。$a$ 的任一固定截断由有限个末位决定。用单方向约数比律移去奇素数截断，再利用尾角柱的质量趋零移去赋值截断，得到联合极限 $(D^*,A)$。这里 $D^*=\prod_{p\ {\rm odd}}\sum_{j=0}^{V_p}p^{-j}$，各 $V_p$ 独立且 $\Pr(V_p=v)=(1-1/p)p^{-v}$，$A$ 服从平稳末尾赋值律。

对 $(D,a)$ 的任一有界连续测试，前缀平均有极限。在成比例的端点作差，可得对应子区间的极限。部分求和给出 $1/t$ 加权的同一结果。再按与 $N$ 的固定比例细分 $[N,64N)$，可知 $\{\log_{64}(t/N)\}$ 趋于均匀相位，且与 $(D^*,A)$ 独立。加上起点相位 $\{\log_{64}N\}$ 后，极限乘积律仍相同。因此取整边界的极限质量为零。$a$ 的紧性也使受截零影响的深度权重趋零。交叉位置的夹逼遂给出所述的 $[0,1]$ 上误差律。

对 $t\le T$ 等权，前缀平均的同一论证使 $t/T$ 在极限中均匀于 $[0,1]$，且与 $(D^*,A)$ 独立。于是 $\{\log_{64}(t/T)\}$ 在 $0\le u<1$ 上的密度是 $\sum_{j\ge1}(\ln64)64^{u-j}=(\ln64)64^u/63$。沿 $\{\log_{64}T\}\to\theta$ 的子列，得到 §39.11 所列的条件密度。在第六谐波，赋值因子为一。余下系数的模长是 $(1+\xi^2)^{-1/2}|\mathbb E[(D^*)^{i\xi}]|$，其中 $\xi=2\pi/\ln2$。区间回放将其严格夹在 $0.02824$ 与 $0.02845$ 之间，故改变 $\theta$ 会改变极限。 [区间回放](https://github.com/the-omega-institute/trureturing-experiments/blob/cd99ced411b02f95a47e08fed2b59545f5e58ad3/experiments/quantum-geometry/replay/robin-earliest-frame-readout.py)

<span id="robin-earliest-frame-error"></span>

**约数比的允许误差（Loning）。** 误差界 $\epsilon$ 允许在 $[D-\epsilon,D+\epsilon]$ 内作任一报告。因 $D\ge1$，对 $0<\epsilon<63/65$，两端报告使预测移动的区间长度为 $\log_{64}((D+\epsilon)/(D-\epsilon))<1$。均匀相位中，向上取整可能改变的圆弧恰有此长度，端点概率为零。准确预测给出错帧或任一端报告触发截零的深度权重趋零。因此极限成功权重是 $1-\mathbb E[\log_{64}((D^*+\epsilon)/(D^*-\epsilon))]$。取 $\epsilon=1/128$，区间回放用 $D^*$ 的一、三、五阶负矩展开 $2\operatorname{atanh}(\epsilon/D^*)/\ln64$，并控制余项及遗漏的 Euler 因子，将权重严格夹在 $0.99685371$ 与 $0.99685379$ 之间。 [区间回放](https://github.com/the-omega-institute/trureturing-experiments/blob/cd99ced411b02f95a47e08fed2b59545f5e58ad3/experiments/quantum-geometry/replay/robin-earliest-frame-readout.py)

<span id="robin-earliest-frame-mean"></span>

**截到零前后的平均误差（Loning）。** 交叉位置的夹逼给出 $-\eta_t\le K-\max(0,y)\le1+\eta_t$。由于截零的权重趋零，这个有界误差与原始取整误差有相同的弱极限，故平均趋于半帧。记 $z_t$ 为末尾连续零四进位数。由 $a=2z_t+O(1)$ 得
$$
K-y=\frac{z_t}{3}-(\log_{64}t-K)-\log_{64}(D/H)+O(1).
$$
交叉位置的夹逼和 $1\le D=O(\ln t)$ 给出 $\log_{64}t-K=\tfrac13\min(z_t,\log_4 t)+O(1+\ln\ln t)$。为估计截顶年龄的前缀和，取子步视窗 $N=3T$，把年龄截顶于 $m=\lceil\log_4T\rceil$。在每个非零位，其余两列高度与零角列高的比都不超过二。这由中心的平衡性，或不同保留角的更新 $(a,b,c)\mapsto(a,a+b,a+c)$ 与三角不等式得到。因而其后零串至少长 $j\ge1$ 的平面条件概率至多为 $4/j^2$。把 $\min(j,m)$ 乘以该尾界后求和，得到一整条零串的截顶年龄和的条件期望 $O(\ln(m+1))$。

每条零串先截短到 $B=\lceil N^{7/10}\rceil$。得分至多为 $m$ 倍截短后的串长，故条件二阶矩为 $O(m^2\ln(B+1))$。在每个入口减去条件期望。每份得分到下一非零位就已确定，所以这些差是鞅差。到 $N$ 为止的入口至多有 $N$ 个，总方差为 $O(Nm^2\ln(B+1))$。沿二倍递增的 $T$，偏差超过 $N$ 的概率可求和。同期任一入口的零串长于 $B$ 的概率总计 $O(N/B^2)$，也可求和。略去开头几乎必然有限的一条零串只改变有界的一项。由 Borel–Cantelli 引理，沿二倍视窗的总得分为 $O(N\ln(m+1))$。因为截顶和随视窗和截顶值均单调增加，该界适用于所有 $T$。

于是 $\sum_{t\le T}(\log_{64}t-K)=O(T\ln\ln T)$。部分求和后，其窗口带符号加权均值为 $O(\ln\ln N)$。由 $1\le D=O(\ln t)$，对数项也为同阶。

用中心子位作为可能的零串入口，以估计 $z_t$ 的加权均值下界。按细分遍历定理，中心有正的平稳频率。从中心出来后，记 $u,v$ 为另外两列的高度除以保留角的列高，两个比值都在 $[1/2,2]$。连续保留该角 $j$ 次，相当于给另外两列各加 $j$ 倍保留列。因而零串至少长 $j$ 的条件概率是 $uv/((u+j)(v+j))$。入口位于子步 $s$ 时，若零串达到 $j$ 且 $s+j$ 被三整除，则在整帧末贡献年龄 $j$。只数 $j\le B$ 时，每个入口的条件奖励均值至少是 $\ln B$ 的某个固定正倍数。奖励至多为截断串长的平方，由倒平方尾界，截断串长的四阶矩为 $O(B^2)$。每份奖励在下一个中心出现前已确定，因此减去条件均值后构成鞅差。

对 $2^m\le N<2^{m+1}$，统一取 $B=\lfloor 2^{m/4}\rfloor$。对最后可能窗界 $64\cdot2^{m+1}$ 前的入口使用鞅最大不等式，超过阈值 $2^m$ 的概率为 $O(B^2/2^m)$，对 $m$ 可求和。窗口每端至多有一条跨界零串，误差为 $O(B^2)$。每个充分晚的窗口都有正比于 $N$ 的中心数，所以其中的实测年龄和几乎必然至少为 $N\ln N$ 的某个正倍数。每个窗口权重满足 $1/t\ge1/(64N)$，从而加权年龄均值至少是 $\ln N$ 的某个正倍数。两个 $O(\ln\ln N)$ 项不足以抵消此增长。平面面积测度下的满测结论也适用于每个固定输入的根胞条件 Born 律。

**持续重复最难命中的门会怎样？（文献结果与手工推导）** 三角字 $010$ 的六种坐标置换给出门值 $g=4,8,17,25,34,38$。固定其中一个门重复写入。从哨兵 $1$ 出发，因 $64\equiv-1\pmod5$，偶数帧地址模 $5$ 余 $1$，奇数帧余 $g-1$。这六个 $g$ 都不模 $5$ 余 $1$。因此每个合法零门后代 $n$ 都避开 $5$。将 Axler 的除数和上界用于 $5n$，由 $D(5n)=6D(n)/5$ 可得 $R(n)>e^\gamma\ln\ln n/16$。对于任意固定门 $g\ne1$，同样利用 $64\equiv-1\pmod{65}$ 可知 $5,13$ 中至少有一个始终缺失，从而整条合法射线严格为正。门 $1$ 的地址为 $(64^{t+1}-1)/63$，每个给定的奇模都有无穷多个深度能通过整除筛。

若每帧可以在门 $4$ 与 $8$ 中任选一个，两个固定门各自避开的因子 $5$ 就可能出现。事实上，对任意奇模数 $q>1$，从任何前缀都能以 $O((\ln q)^2)$ 个这样的门命中任意指定余数。独立等概率选门时，第 $l$ 个非平凡傅里叶系数的绝对值为 $\prod_{j<s}|\cos(\pi\,4l64^j/q)|$。每连续 $\lceil\log_{64}q\rceil+1$ 项，至少有一个频率距整数不小于 $1/65$；否则该距离必须逐次乘 $64$，与其初值至少为 $1/q$ 冲突。这个收缩界经傅里叶反演给出全覆盖。对下文用于单门纠错的模数 $370861$，实际只需 $23$ 帧，$22$ 帧时恰缺四个余数。取下文最小公倍数的奇部 $M_t$，命中 $h_t\equiv M_t\bmod 3M_t$ 就能同时通过整除筛且保证整条补零射线严格为正。在二门无限流中，无穷多次命中这一余数的路径构成稠密 $G_\delta$ 集；独立公平选门时，此集合的概率为零。这些反复命中的路径全都不具最终周期。若记录来自长 $u$ 的前段和长 $s$ 的循环，则通过截至 $z_t$ 的奇素数幂筛必有 $z_t<(71/63)64^{u+s}$。[周期描述长度的下界](https://github.com/the-omega-institute/trureturing-experiments/blob/c61d62a1cfc5b98bb364ed1e4a830625c24f37dc/experiments/quantum-geometry/ch30-s12-notes/two-gate-residues.md#proposition-3-eventually-periodic-records) [混合界、最短 23 帧与正射线的概率](https://github.com/the-omega-institute/trureturing-experiments/blob/c61d62a1cfc5b98bb364ed1e4a830625c24f37dc/experiments/quantum-geometry/ch30-s12-notes/two-gate-residues.md)

<span id="robin-seven-frame-sign-test"></span>

**七帧的有限判正筛（Loning）。** 一帧中若某标号的地址至少有二十个末尾二进位零，其最后一位四进数字必为 $0$。另两标号末位为 $1,2$，二进赋值各至多为一。连续补零时每帧至多追加六个末零，故它们在接下来的三帧内均无法达到二十个。三个不同标号在同一记录上各命中一次，第一次命中与最后一次命中之间至少相隔八帧。把第一次命中的地址也计入，这段记录至少有九个端点。

若选标后还剩 $n\le3$ 帧，未来命中至少二十个末零只能靠全零算术后缀，且选标时的地址须被 $4$ 整除。至多一个标号可能有未来命中。它可达的命中都可用全零后缀实现。因此已见命中和各标号可能的命中可放在同一条续写路径上。总窗宽至多七帧时，至少有一个标号两类命中都没有。具体选法是保留从未命中且当前二进赋值加 $6n$ 小于二十的标号。Hertlein 的定理认证它保护的每个大于 $5040$ 的端点。 [Hertlein，定理 1、2](https://math.colgate.edu/~integers/s71/s71.pdf#page=2)

再用只排除 $9\cdot2^{20}$ 倍数的较弱筛检验两个边界。若还剩至少四帧，每个标号均能写到由 $64^4$ 个连续整数组成的端点区间。区间比模数长，该筛无法保护所有续写。在下面的例子里，第一次命中后恰好再追加八帧，取蓝图前缀 $0,30,21,21,21,21$，续写 $37,21,21,21,37,21,21,21$。从哨兵 $1$ 按 §39.11 的偏移规则换标，每读一位先将地址乘四，再加该位数字，得到以下三个命中。

| 深度 | 标号 | 地址 | $v_2$ | $v_5$ |
|---:|---:|---:|---:|---:|
| $6$ | $0$ | $136499429376$ | $27$ | $0$ |
| $10$ | $2$ | $2298712309792505856$ | $25$ | $0$ |
| $14$ | $1$ | $38465249125228041795010560$ | $25$ | $1$ |

三个地址均为 $9\cdot2^{20}$ 的倍数。各自的 $v_5$ 仍可由 Hertlein 定理 2 认证其 Robin 余量严格为正。

**从分母的循环节检验整条射线（书面推导）。** 在第 $t$ 层取 $64^t\le q<2\cdot64^t$，记 $w$ 为 $q$ 的最大奇因子。$1/q$ 的 64 进制展开去掉有限前导段后，循环节长为 $r(q)=\operatorname{ord}_w(64)$，有限展开记为 $r(q)=1$。追加任意个零门都保留这个周期。一个因子的周期可以很短；以下条件用到完整奇部 $w$。置 $u_t=\ln\ln t/\ln t$，$m(q)=\min_{k\ge0}R(64^kq)$。经典筛法给出一个固定 $\rho>0.677$。对每个固定 $A\ge0$，充分大的 $t$ 满足
$$
m(q)\le A u_t\quad\Longrightarrow\quad t^\rho\ln t\ll_A\ln r(q)\ll_A t u_t .
$$
在第 128 层，$r(q)\mid2520$ 可证 $m(q)>2.61996$，而 $\ln r(q)>370.38405396$ 可证 $m(q)>0$。阈值尺度有实际的边界。任取 $\eta_t\to0$ 且 $\eta_t/u_t\to\infty$，每个充分大层都有 $m(q)\sim\eta_t/2>0$ 且 $\ln r(q)\gg t\eta_t$ 的地址。若另外采用 2026 年素数前驱 Poisson–Dirichlet 律预印本的定理 1.1，则下侧的 $\rho$ 可换为任意固定的 $1/2<\beta<1$。

周期地址在重复同一门块时能给出显式余量下界。固定循环相位，设起始地址为 $H$，循环块长 $s$、数值 $B$，写 $Q=64^s$。重复 $m$ 次后的地址满足 $(Q-1)x_m=((Q-1)H+B)Q^m-B$。若 $B=0$，除数比在全部零门后代上一致有界。若 $B>0$，约去右端两系数的最大公因数。若约后某一系数含奇素因子 $p$，则 $v_p(64^k x_m)$ 对所有 $m,k$ 恒定。补上 $p$ 的高次幂并用 Gronwall 上界，即得相对 Robin 余量的正下界，对充分大的 $m$ 及所有 $k\ge0$ 同时成立。若约后两系数都是二次幂，则 $x_m$ 整除某个固定整数与 $2^{6sm+j}-1$ 的积。Erdős 的梅森数除数和估计给 $D(64^k x_m)=O(\ln\ln(m+3))$，而 $\ln\ln x_m=\ln m+O(1)$。 [Erdős 的原证明](https://www.renyi.hu/~p_erdos/1971-14.pdf)

在同一次方向测量中，能连续读出多少个指定的周期？从根重复 §39.11 的两帧蓝图 $46\mid59$，每块先后写入算术门 $17,4$。因为 $64\equiv-1\pmod{13}$，从哨兵 $1$ 开始，各帧的整数地址交替取余数 $3,1$。续写任意多个算术零门只会乘上 $64$ 的幂。由 Axler 的素数赋值界，每个前缀的整条零门射线上，凡 $n>5040$ 都有 $R(n)>0$。另一方面，这两帧把三个顶点按矩阵 $M=\left(\begin{smallmatrix}5&8&12\\8&13&20\\0&0&1\end{smallmatrix}\right)$ 变换，球面胞向 $e=[1:(1+\sqrt5)/2:0]$ 收缩。令 $K$ 为一次测量从根完整读出的连续块数，条件于命中该八分球面。记 $\lambda=9+4\sqrt5$。对每个固定输入 Bloch 向量 $r\ne-e$，$\Pr_r(K\ge m)\asymp\lambda^{-3m}$；反向纯态 $r=-e$ 则给出 $\lambda^{-5m}$ 的量级。[蓝图的顶点次序](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md) · [Axler，定理 3](https://doi.org/10.1007/s11139-022-00683-0)

一般地，固定任一前缀胞，从该胞重复非空蓝图块 $W$，条件于一次测量命中前缀胞。若 $W$ 不全由门 $21$ 组成，单块矩阵有单一占优根 $\lambda>1$。设 $d$ 为行列式，$\theta$ 为其余两根的最大模，$s$ 为模 $\theta$ 对应的最大 Jordan 块大小减一。记 $e$ 为极限单位方向，读出至少 $m$ 块的概率在 $r\ne-e$ 时与 $(d/\lambda^3)^m$ 同阶；在 $r=-e$ 时与 $m^{2s}(d\theta^2/\lambda^5)^m$ 同阶。切平面上三角形的面积给出第一项，反向纯态的密度在 $e$ 处二阶消失，故还要乘上顶点到 $e$ 的最大切平面距离的平方。全取门 $21$ 时始终保留同一角，其收缩另有幂律。对于上述指数尾，读完 $K$ 块的地址所对应的整条零门射线，其极小 Robin 余量的绝对值具有每一正阶的指数矩，因为在深度 $m$ 块处该绝对值至多为 $O(\ln(2+m))$。[条件概率、切平面证明和射线余量界（手工推导）](https://github.com/the-omega-institute/trureturing-experiments/blob/c61d62a1cfc5b98bb364ed1e4a830625c24f37dc/experiments/quantum-geometry/ch30-s12-notes/periodic-block-tails.md)

§39.11 还指定了如何用八个实整数振幅制备第一比特。任意固定的这种制备及有理去相干强度都只给出上式的一般指数。它的 Bloch 向量有理且 $r_y=0$。若重复块遍历三个角或中央子位，极限方向 $e_y>0$。若只历经两角，正的二阶整数子矩阵行列式为 $1$、迹至少为 $3$，故其占优特征线在射影意义下无理，有理可逆前缀保持此性质。把两帧倒换为 $59\mid46$，极限方向变为 $[1:0:(1+\sqrt5)/2]$，这时可让制备随观测深度逼近反向态。取零去相干，把整数振幅绝对值限为 $\lfloor\lambda^{am}\rfloor$（$a\ge0$），并记 $P_m$ 为读完 $m$ 块的最小条件概率。则 $-\ln P_m/(m\ln\lambda)$ 对 $46\mid59$ 趋于 $3$，对 $59\mid46$ 趋于 $3+\min(4a,2)$。后一词的算术门为 $34,8$，模 $13$ 的余数交替为 $7,1$，所以换序后各前缀的整条允许射线也保持严格正余量。[整数制备、统一概率界与高度指数（手工推导）](https://github.com/the-omega-institute/trureturing-experiments/blob/c61d62a1cfc5b98bb364ed1e4a830625c24f37dc/experiments/quantum-geometry/ch30-s12-notes/periodic-block-tails.md#proposition-4-integer-preparations) · [Roth 的代数数逼近定理](https://doi.org/10.1112/S0025579300000644)

<span id="robin-long-zero-threshold"></span>

**增长的末零阈值（Loning）。** 在平面单纯形上固定一个算术标号。对固定奇模数 $M$，同时追踪细分和模 $M$ 余数。它保有均匀余数律与单纯形 $\sum x_i=1$ 上的密度 $\prod_i(1-x_i)^{-1}$ 所组成的乘积测度。角胞逆支的坐标为 $(1,x_j,x_k)/(2-x_i)$，其中 $1$ 在第 $i$ 位，Jacobian 为 $(2-x_i)^{-3}$。中心逆支的坐标为 $(1-x_i)/2$ 的排列，Jacobian 为 $1/4$。代入密度恒等式即可验证不变性。各支均置换余数。

为证整帧映射及其余数扩张的遍历性，把三次切分视为一步。三列高度始终满足三角不等式。中心切分使高度比至多为二。保留角切换时，新保留列原为两条未保留列之一。旧切分后，两条未保留列均不低于旧保留列，两者的差也不超过旧保留列，故切换后高度比至多为三。几乎每条方向都有无穷多个中心或切换，因为永远保留同一角的平面面积为零。把这些前缀推到下一整帧，高度比最多增加二。此时逆射影 Jacobian 正比于 $(\sum_i h_ix_i)^{-3}$，其中 $h_i$ 为列高，故失真一致有界。[§30.7.3 的直径界](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#sec-ch30-7-3) 给出深度 $t$ 的整帧柱直径至多为 $\sqrt2/(3t+1)$。嵌套的整帧划分生成几何可测集，沿这些柱的条件密度因而几乎处处收敛。若不变集有正测度，在其中一个正测度余数纤维中取一个柱密度点，沿终余数相同的平衡前缀子列得到一个满测的终余数纤维。长为 $\ell$ 的算术后缀可写出 $64^\ell$ 个连续整数，从此纤维可沿满支到达任一其他余数。不变性使每个纤维均为满测。因此末位为中心且余数为零的整帧频率为 $\delta=\mu(\mathrm{center})/M>0$，其中 $\mu$ 为单纯形上的不变概率，与平面面积等价。

令 $f(t)\ge1$ 为非减整数函数。§39.11 的固定角柱概率 $p_m$ 是连续读到 $m$ 个算术零的概率。一个非零位之后至少有 $m$ 个零的概率为 $p_m-p_{m+1}=O((m+1)^{-2})$，可由该积分式的相邻上限之差直接得到。起于第 $j$ 个子步且后来达标的零串至少长 $f(\max(1,\lfloor j/3\rfloor))$。若 $\sum_t(f(t)+1)^{-2}$ 收敛，对入口求和并用 Borel–Cantelli 引理，只有有限条零串可能达标。每条零串几乎必然有限。

若级数发散，记 $\tau_j$ 为第 $j$ 个末位为中心且地址被 $M$ 整除的整帧。从该处再读 $D$ 个零的条件平面概率至少是 $1/[8(D+1)^2]$。这是因为父胞逆支的 Jacobian 比至多八，而参考单纯形中重复 $D$ 次同一角的平面份额为 $(D+1)^{-2}$。取整数 $A>\max(4,2/\delta)$。由单调性，$\sum_j(f(Aj)+1)^{-2}$ 仍发散，舍去 $f(Aj)>j$ 的项只损失有限和。在每个保留的 $\tau_j$ 上试读 $D_j=3\lceil f(Aj)/3\rceil$ 个零。下一个标记帧的末位是中心，所以到该帧时前次试验已有结果。对任意试验尾部逐次相乘条件失败上界，可知永久失败的概率为零。成功的终点帧 $t=\tau_j+D_j/3$ 保留奇整除，且最终有 $t\le Aj$，故 $M4^{f(t)}\mid q_t$ 会无穷次出现。两个结论都由绝对连续性传给根胞条件 Born 律。

<span id="robin-divisible-zero-window"></span>

**同时具有许多因子和末零的正余量射线（Loning）。** 记 $\lambda>1$ 为 $\lambda^3=\lambda^2+\lambda+1$ 的根，$\kappa=\ln4/(3\ln\lambda)$。若父胞列高比至多二，任意指定的 $L$ 次切分的条件平面面积都至少是 $c_0\lambda^{-3L}$，其中 $c_0>0$ 为绝对常数。将列高排序为 $a\le b\le c$，任一角胞的排序列高逐项不超过 $(c,a+c,b+c)$。该更新使 $F=a+\lambda b+\lambda^2c$ 乘上 $\lambda$。中心的排序列高在该上界首项再加 $a+b-c\in[0,a]$，并使行列式倍增。由 $\lambda+1/(1+\lambda+\lambda^2)=2$，中心更新使 $F$ 至多加倍。因此 $F/|\det|^{1/3}$ 每步至多乘 $\lambda$，其中用到 $2^{2/3}<\lambda$。平面面积正比于 $|\det|/(abc)$，且 $F^3\ge27\lambda^3abc$。在平衡父胞 $F^3/(abc)$ 有绝对常数上界，于是得到所需的条件面积下界。

固定 $y=\ln(2T)/8$，令 $L_y=\operatorname{lcm}(1,\ldots,\lfloor y\rfloor)$。再令 $B$ 为 $L_y$ 的奇部，$P=\prod_{y<p\le2y}p$。素数定理给出 $\ln(BP)=(1/4+o(1))\ln T$。在末位为中心的整帧之后，先选 $\ell=\lceil\log_{64}(BP)\rceil$ 个算术门，尾数为 $w$，再接全中心门 $63$。新地址为 $a=64(64^\ell q+w)+63$。因 $BP$ 为奇数，中国剩余定理给出 $0\le w<64^\ell$，使 $a\equiv0\pmod B$ 且 $a\equiv1\pmod P$。这些指定门的条件概率至少为 $\lambda^{-9(\ell+1)}$ 的某个正倍数。末尾中心使列高重新平衡。接着要求 $2s$ 个算术零帧，其中 $s=\lceil(2T)^{1/4}/3\rceil$。上面的角柱面积给出条件概率下界，为 $s^{-2}$ 的某个正倍数。最后 $s$ 帧都保留所需奇因子、与 $P$ 互素，且在 $t\le2T$ 时至少有 $\lceil t^{1/4}\rceil$ 个末尾零四进位。

从 $T$ 起，每数到 $\ell+2$ 个末位为中心的整帧便试一次。下次试验开始时控制词已经读完，任何成功的零串也已结束，因为中心会截断纯零串。各次的条件成功概率有统一下界 $p_T=T^{-1/(4\kappa)-1/2-o(1)}$。记前 $J$ 次的成功数为 $S_J$，逐次条件期望给出 $\mathbb E e^{-S_J}\le(1-(1-e^{-1})p_T)^J$。取 $J=\lfloor b_0T/\ln T\rfloor$，其中 $b_0>0$ 为足够小的常数。中心的正频率保证这些入口最终都在 $[T,3T/2]$ 内，成功零串均在 $2T$ 前结束。事件 $S_J<Jp_T/2$ 的概率至多为 $\exp(-(1/2-e^{-1})Jp_T)$，对整数 $T$ 可求和。由 Borel–Cantelli 引理及每次成功的 $s$ 个不同深度，最终至少命中 $T^{\,3/4-1/(4\kappa)-o(1)}$ 个深度。由 $\lambda<46/25$ 和 $(46/25)^{25}<4^{11}$，指数严格大于 $0.42$。

命中射线的每个端点 $n$ 都与 $P$ 互素。置 $u=\ln\ln n$、$\beta=\ln\prod_{p\mid P}(1+1/p)$。由素数定理及分部求和，$\beta=(\ln2+o(1))/\ln\ln T$。整条射线上一致有 $\ln\ln(nP)-u=O(\ln T/T)$。将 Axler 的界用于 $nP$，再把它的约数比除以 $e^\beta$，得到
$$
R(n)\ \ge\ C u(1-e^{-\beta})-O\!\left(u^{-2}+\frac{\ln T}{T}\right),\qquad C=e^\gamma.
$$
因 $u\ge\ln(t\ln64)$ 且 $C\ln2>1.2$，充分大 $T$ 时整条射线的最低余量超过 $1.2\ln t/\ln\ln t$。 [Axler，定理 1.1](https://doi.org/10.1017/S0004972717000624)

**有限前缀怎样改变周期的整除性？（手工推导）** 固定周期中的一个相位。设初址为 $x_0=H>0$，经过 $d$ 个算术门回到同一相位和顶点偏移，地址便按 $x_{k+1}=Ax_k+B$ 更新，其中 $A=64^d$，$0\le B<A$ 是这 $d$ 个门的数值。令 $C=(A-1)H+B$。每个正奇数都能整除某个 $x_k$，当且仅当 $B>0$ 且 $C=BA^j$ 对某个整数 $j\ge1$ 成立。此时 $x_k=B(A^{k+j}-1)/(A-1)$；对正奇数 $m$，只要 $A^{k+j}\equiv1\pmod{m(A-1)}$ 就有 $m\mid x_k$，故每个给定奇数都在无穷多个 $k$ 上整除地址。其余情形可以直接写出被整个相位避开的奇数。$B=0$ 时取与每个 $A^kH$ 都互素的 $2H+1$。$B>0$ 时，令 $s$ 为 $C$ 的 $A$ 进制位数，取 $(A^s-1)/(A-1)$。因 $(A-1)x_k=A^kC-B$，它整除 $x_k$ 当且仅当 $A^kC\equiv B\pmod{A^s-1}$；模 $A^s-1$ 乘以 $A$ 只是把 $C$ 的 $s$ 位字循环移位，移位后等于 $B$ 便迫使 $C=BA^j$。追加任意个算术零门都保持这个奇数的整除判定。

例如，从根先读蓝图门 $22=112_4$，再重复 $54=312_4$。顶点偏移使每一帧都写入算术门 $1$。第一帧后 $H=65$，从此 $A=64$、$B=1$、$C=64^2$。条件于测到首帧 $22$，对 §39.11 中每个固定的实整数振幅制备和有理去相干率，继续读出至少 $m$ 个 $54$ 的概率为 $(2+\sqrt3)^{-3m}$ 的量级。从哨兵开始写满 $t$ 帧再补 $\ell$ 个算术零门，得到 $n=64^\ell(64^{t+1}-1)/63$。每个给定奇数都整除无穷多个地址。所有 $t,\ell\ge0$ 且 $n>5040$ 的端点均有严格正余量 $R(n)>0$。证明用 $5$ 至 $300000$ 的素数上 $2$ 的乘法阶给出指数下界，再估计 $2^{6(t+1)}-1$ 的约数和。 [周期端点的整数核验](https://github.com/the-omega-institute/trureturing-experiments/blob/196b006b527050584fbcaa6c6c75520e217ee179/experiments/quantum-geometry/replay/robin-periodic-endpoints.py)

<span id="robin-direction-preparations"></span>

**由截零误差得到的方向律（Loning）。** 采用 §39.11 的两种方向律 $P,Q_N$。记 $z_t$ 为末尾零四进位数，令 $c=2/(3\pi^2)$。由 $v_2(q_t)=2z_t+O(1)$ 和奇部约数比介于 $1$ 与 $O(\ln t)$，$(-y)_+$ 与 $z_t/3$ 的逐项差值绝对值至多为 $O(1+\ln\ln t+\min(z_t,C_0\ln t))$，其中 $C_0$ 为绝对常数。子步 $s$ 的零串入口在年龄 $j$ 处的条件尾为 $H_s/((j+u_s)(j+v_s))$，其中 $0<u_s,v_s\le2$、$H_s=u_sv_s$。每个子步的入口权重平均几乎必然趋于 $4/\pi^2$。 [零串尾与入口权重](appendix-j-s02-klein64-path-sampling.md#klein64-robin-zero-run-frequencies)

将 $j$ 乘以条件尾，在一个模三的余数类上求和，可知入口 $s$ 截至第 $T$ 帧贡献的整帧年龄期望为 $(H_s/3)\ln(1+3T-s)+O(H_s)$。用 $\ln T$ 替换所有对数共损失 $O(T)$，因为 $H_s\le4$ 且 $\sum_{j\le3T}|\ln(j/T)|=O(T)$。跨过某个固定前缀的初始零串具有倒平方尾，期望贡献仅为 $O(\ln T)$。对入口权重用有界收敛，得到 $\mathbb E\sum_{t\le T}z_t\sim(4/\pi^2)T\ln T$。在任一固定的正面积前缀下，条件期望也有同一首项。

为证依概率极限，只保留每串头 $B=\lfloor\sqrt T(\ln T)^{1/4}\rfloor$ 位。各串的条件奖励均值为 $(H_s/3)\ln B+O(H_s)$。奖励至多为截断串长的平方，条件二阶矩为 $O(B^2)$。每串在下一个入口前结束，故条件中心化后的奖励为鞅差。对前 $3T$ 个入口用方差界，总误差依概率为 $o(T\ln T)$。出现长度超过 $B$ 的零串的概率为 $O(T/B^2)=o(1)$，跨越截点的串所造成的边界误差至多为 $O(B^2)=o(T\ln T)$。由于 $\ln B\sim(\ln T)/2$，实测年龄和除以 $T\ln T$ 后依概率趋于 $2/\pi^2$。

用前缀和作差并部分求和，可把这些结果传给 $[N,64N)$ 内任一固定比例子窗的 $1/t$ 加权和。把年龄在 $C_0\ln t$ 处截断，每帧平均的期望贡献为 $O(\ln\ln N)$，因为同一尾和使每个入口的截断奖励期望为 $O(1+\ln\ln N)$。所以 $G_N/\ln N$ 依概率趋于 $c$，而 $\mathbb E G_N/\ln N\to2c$，在任一固定前缀下的条件期望亦然。依概率收敛由绝对连续性传给 Born 律。对非负年龄和，用固定深度的各胞内连续 Born 密度的上下确界夹住积分，再用前缀条件渐近。胞直径几乎处处趋于零，因此期望极限也传给 Born 律。密度有界，截断修正仍是低阶。

因此 $Q_N$ 在每个固定胞的质量趋于 $P$ 的对应质量。用逐渐细化的胞逼近连续函数便得弱收敛。完整方向的似然 $G_N/\mathbb E_PG_N$ 在 $P$ 下依概率趋于 $1/2$，有界期望 $\mathbb E_P(1-G_N/\mathbb E_PG_N)_+$ 则趋于 $1/2$，故判别成功率趋于 $3/4$。固定 $k$ 时，两种同向纯态混合矩阵的逐项极限相同，迹距离趋零。固定 $N$ 时，在三个 Pauli 轴上独立取样能相合地估计方向。完整方向的判决集是有限个原胞的并，边界为零测。随份数增长，方向估计于是达到该固定 $N$ 的完整方向最优值。 [Watrous，定理 3.4](https://cs.uwaterloo.ca/~watrous/TQI/TQI.3.pdf#page=5)

<span id="robin-direction-visible-frames"></span>

**只读记录的首段（Loning）。** 令 $m=\lfloor\theta N\rfloor$、$\lambda(\theta)=\min(1,\max(0,\ln\theta/\ln64))$。把 $G_N$ 拆成截至 $m$ 的已见贡献 $U$ 与之后的贡献 $V$，两者仍用整窗分母。前面的估计给出 $U/\ln N$ 依概率趋于 $c\lambda(\theta)$，且 $\mathbb E V/\ln N\to2c(1-\lambda(\theta))$。

对 $\theta<64$，在 $m$ 之后等待至多 $\epsilon N$ 帧，找一个末位为中心的整帧。由比例窗口的间隔估计，这段内几乎必然最终有正比于 $N$ 的平衡入口。从相隔的入口试下一帧的中心位，各次条件成功概率都有正下界，故全部失败的概率至多为 $\exp(-c_1N)$，其中 $c_1>0$。这样的等待因而以趋一概率成功。 [比例窗口中的平衡入口](appendix-j-s02-klein64-path-sampling.md#klein64-robin-short-window-band)

在该中心后，末零年龄清空，三列高度 $h_i$ 的比值至多二。将高度之和归一为一，父胞坐标中的条件平面密度正比于 $(\sum_i h_ix_i)^{-3}$。高度三元组落在正的紧集内，因而可按固定标号偏移选取由实际中心前缀构成的有限网，使每处的密度被相近网点的密度以任意小相对误差夹住。年龄已清空，前面固定前缀下的年龄期望和截断界适用于每个代表的未来记录。从 $(\max(1,\theta)+2\epsilon)N$ 到 $64N$ 的子窗中，重置后的帧数始终与 $N$ 同阶。用平移后的时钟作部分求和，其条件期望至少为 $(2c-o(1))\ln N$ 乘该窗的对数时间份额，另有网点相对误差。$(-y)_+$ 的截断修正对已见的地址一致为低阶。依次缩小网距和 $\epsilon$，得到 $\mathbb E(V\mid\mathcal F_m)/\ln N$ 的依概率下界 $2c(1-\lambda(\theta))$，其中 $\mathcal F_m$ 是前 $m$ 帧记录。该量非负且期望趋于同一个常数，所以实际上在 $L^1$ 中趋于此值。$\theta\ge64$ 时 $V=0$。上述条件期望按平面面积计算。换到 Born 律时，用已见前缀胞中密度的上下确界夹住积分，再除以同胞的条件平均密度。在密度为正处，两界之比几乎必然趋一，在 Born 律下这已是满测。

于是可见似然 $L_{N,m}=\mathbb E_P(G_N\mid\mathcal F_m)/\mathbb E_PG_N$ 依概率趋于 $1-\lambda(\theta)/2$，有界的下尾期望给出成功率极限 $1/2+\lambda(\theta)/4$。对同向纯态，每个全中心帧把平面胞直径至少缩至原来的三分之一。新三列的坐标系数是 $(2,3,3)$ 的循环排列，归一后新顶点共有至少三分之二的重心权重。其他帧不增加直径。由全中心帧的正下密度，在 $P$ 质量趋一的胞上，直径随 $m$ 指数减小。对两种 $m$ 帧读数作最大耦合，未配对质量恰为两者的总变差，而大直径胞中已配对质量至多为该胞集的 $P$ 质量。对同胞的两方向，若夹角为 $\Delta$，则 $k$ 份纯态的迹距离为 $\sqrt{1-\cos^{2k}(\Delta/2)}\le\sqrt k\,\Delta/2$。选取可见成功率严格低于 $r$ 的 $\theta$，即得 $K_N(r)$ 的指数下界。

为证上界，选取可见成功率严格高于 $r$ 的 $\theta$。第 $m$ 层边界的弧位于至多 $3\cdot64^m$ 个大圆上。围绕这些大圆取宽 $N^{-2}64^{-m}$ 的带，$P$ 质量为 $O(N^{-2})$。由 $G_N=O(N)$ 且 $\mathbb E_PG_N\asymp\ln N$，其 $Q_N$ 质量为 $O(1/(N\ln N))$。三轴估计使用数量级为 $N^5\,64^{2m}$ 的份数，由有界变量集中不等式，估计误差以趋一概率小于带宽。按估得的前缀判决可渐近达到可见最优值，给出所需的指数上界。

对 $1/2<r<3/4$，令 $\theta_r=64^{4r-2}$，并记三个切分都选择中心的整帧在平稳律下的概率为 $p$。在耦合下界与估计上界分别从下方、上方趋近 $\theta_r$，得到

$$
2p\ln3\,\theta_r
\ \le\ \liminf_{N\to\infty}\frac{\ln K_N(r)}{N}
\ \le\ \limsup_{N\to\infty}\frac{\ln K_N(r)}{N}
\ \le\ 2\ln64\,\theta_r .
$$
全中心帧的平面面积份额为 $1/64$。不变密度相对于归一平面面积处处至少为 $27/(4\pi^2)$，因此 $p\ge27/(256\pi^2)$。

<span id="robin-direction-frame-budget"></span>

**把帧分给独立重抽的方向（Loning）。** 记 $c(x)=1-\lambda(x)/2$、$c(0)=1$。用 $\lfloor BN\rfloor$ 帧读取 $H$ 条独立方向，成功率极限为
$$
1-\frac12\min_{\theta_j\ge0,\ \sum_{j=1}^H\theta_j\le B}\prod_{j=1}^Hc(\theta_j).
$$
在固定的缩放网格右端 $b$，$D_b=(c(b)-L_{N,\lfloor bN\rfloor})_+$ 有界且 $\mathbb E_PD_b\to0$。似然在 $P$ 下是鞅，所以对右端前的所有 $t$，它至少为 $c(b)-\mathbb E_P(D_b\mid\mathcal F_t)$。用 Doob 最大不等式和有限网格，再缩小网格间距，得 $L_{N,t}\ge c(t/N)-o_P(1)$，对预算内全部时点一致成立。固定 $H$ 时该界在各记录上同时成立。给定策略的随机种子，停止记录的似然等于各已见前缀似然的乘积，因为两种假设使用同一选择规则且各方向独立。把一致下界代入有界总变差公式得到上述成功率上界。预先分配帧数达到此界，因为固定时点的各似然依概率收敛到 $c(\theta_j)$。

对 $B=64$，置 $A=2\ln64$。在 $1\le x\le64$ 上，收益 $-\ln c(x)=f(x)=\ln(A/(A-\ln x))$ 严格凹，因为 $f''(x)=-(A-\ln x-1)/(x^2(A-\ln x)^2)<0$。不足一个缩放深度的分配收益为零。给定有效方向数 $h$ 时，平均分配使总收益最大。目标 $hf(64/h)$ 等于在 $x=64/h$ 处的 $64 f(x)/x$。后者只有一个峰，由 $d=A-\ln x$ 与 $1-d\ln(A/d)=0$ 决定。核对 $2.92208$ 和 $2.92209$ 处的符号夹住峰值，只需比较 $h=21$ 和 $22$。160 位向外取整区间分别将成功率夹在 $(0.97561491309390,0.97561491309391)$ 和 $(0.97566897190326,0.97566897190328)$ 内。固定 $H\ge22$ 时，最优分配是 22 条方向，每条缩放深度为 $32/11$。

**读出一个矩阵元，需要几位附加信息才能还原地址？（手工推导）** 取有序整振幅 $(2,3,5,7,11,13,17,19)$，记它们为 $p_1,\ldots,p_8$，有 $N^2=1027$。在 $\eta=0$ 时，若读数是 $15/1027$，分子 $15=3\cdot5$ 将位置缩小到第 $2$ 行第 $3$ 列或第 $3$ 行第 $2$ 列。一般地，$1027\rho_{ij}=p_i p_j$ 的唯一素因子分解确定无序下标对及其重数。不同无序对的分子都是不同整数，$3^2=9$ 与 $2\cdot5=10$ 又相邻，故读数的最小间距恰为 $1/1027$。在每帧绝对误差至多为 $\varepsilon$ 的模型中，$\varepsilon<1/2054$ 即可保证恢复无序对；达到等号时，上述两项可报告同一个中点。

设各帧可独立选择地址，只记录这一制备下按帧排列的矩阵元数值。若其中有 $r$ 帧来自非对角元，两种行列顺序在每一帧产生相同数值，故同一串精确读数对应恰好 $2^r$ 条有序历史。每个这样的帧补记一位“行号是否小于列号”，便能解出全部地址，从 §30.8 的哨兵 $1$ 逐帧计算整数历史，并在地址超过 $5040$ 后应用[§22.4 的罗宾判据](ch22-s04-critical-line-and-rh.md#ex-robin-5040-threshold)。定长附加记录至少需要 $r$ 位才能区分这 $2^r$ 条历史。制备参数同样重要：当 $\eta=1/3$ 时，$\rho_{11}=4/1027=\rho_{12}$，连对角与非对角都可能读出同一数值。

只用两个对角槽，就能给 [§22.4](ch22-s04-critical-line-and-rh.md#rem-robin-criterion-literature) 的素数检验输入任意素数。约定零基槽 $(0,0)$、$(7,7)$ 分别编码二进制位 $0,1$，对应的门数字是 $0,63$。例如 $13=(1101)_2$ 写成四帧，依次选门 $63,63,0,63$。在上述制备中，对角读数 $4/1027$ 和 $361/1027$ 在任意去相干率下都保持不变。已知只用这两槽时，每次数值读出的绝对误差小于 $357/2054$ 就能区分两位。若另外按真实行号制备下文的立方体量子比特标记，行 $0$ 与 $7$ 的纯态正交，沿同一条体对角线测量一次便可确定每帧的位值。解码得到素数 $p$ 后，算术程序构造 $L_{p-1}$ 并检验指定零门帧。也可只传奇数 $m\ge9$，让程序计算 $m^2$ 之后的首个素数 $p$。例如门 $63,0,0,63$ 传入 $9$，便能检验 $81$ 之后的 $83$。素数定理给 $p\sim m^2$，传输约需 $\tfrac12\log_2 p$ 帧，求素数和检验端点的工作另计。逐一输入所有素数时，首次整数比较失败即停机。这里使用二进制解码的输入，直接按 $64$ 进制读同一串门会得到另一个地址（手工推导）。

八能级还能够一次制备出上述相邻帧检验所需的两种选帧概率。设两方案选择右端的有理概率为 $u\le v$。将一次固定基测量的结果分为三类，质量依次为 $u,v-u,1-v$。方案 $A$ 在第一类取右端，方案 $B$ 在前两类取右端。用归一化整振幅纯态实现任意指定的三类质量，最坏恰需八个基态。上界来自三平方、四平方定理：把质量化成正整数比 $a:b:c$ 后，总能选出一个可表为三平方的两项乘积，例如 $ab$。将质量同乘 $a$ 后，三组至多需要 $1+3+4$ 个平方。例如将三层原胞的 $64$ 个等权地址分成 $15,16,33$ 个一组。整振幅 $(3,2,1,1)\mid(4)\mid(5,2,2)$ 的三组平方和恰为 $15,16,33$；七个基态无法实现这三个指定概率。在二的幂中，$64$ 是首次需要八个基态的公共分母。[八能级上下界与最小分母的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/three-outcome-integer-amplitudes.md) 若只须在保持三个严格号的开集内选一组二进概率，五个整振幅就够了。任意四个本原整振幅的平方和至多含两个因子 $2$，能给出的二进概率分母至多为 $4$；第五个振幅使可制备的二进三类概率在整个单纯形中稠密。[五能级构造的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/three-outcome-integer-amplitudes.md#proposition-4-five-amplitudes-for-dyadic-probabilities-in-an-open-set) 每次测量只选出一次访问的帧；验算比较式使用这些已知概率下的精确期望（手工推导）。

**无序插槽能认出算术极小胞吗？（手工推导与区间核验）** 在 §22.4 的标尺 $181/2000$ 下，第 $62$ 帧的父胞和第 $63$ 帧的零门子胞分别给出射线检验和原始地址检验的首次命中。两份记录都含 $54$ 个非对角插槽。若门独立且均匀，每个指定有序词在相应无序记录下的条件概率都是 $2^{-54}$。若沿一次自旋测得的方向继续细分，对最大混合态，父胞的条件概率约为 $6.95524\times10^{-20}$，子胞约为 $1.10348\times10^{-19}$。若只知道无序父记录，下一帧测到零门的概率对所有输入态均在 $0.11017$ 与 $0.11022$ 之间。这些数值来自对全部相容胞的立体角和向量面积作区间求和，按最近十二个门合并计算状态。[胞面积与条件概率的包围](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/replay/robin-unordered-posterior.py)

继续观测也有一个统一界。给定上述任一无序记录，对任何固定量子比特态，再要求后续的有序门满足任一具有正条件概率的事件，目标旧胞的后验概率仍小于 $2.446\times10^{-19}$。在每个相容旧胞内把未来方向拉回同一标准三角形，便能逐点比较各胞的投影面积密度。对任一后缀事件积分都保留此界，因此事件也可以依赖无限多帧。[逐点比较与无限后缀](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/replay/robin-unordered-posterior.py)

即使不补这些方向位，哪些算术信息仍能读出？把每帧的行列改用零基下标 $i,j\in\{0,\ldots,7\}$。两个可能的门数字 $8i+j$、$8j+i$ 相差 $7(i-j)$。又因 $64\equiv1\pmod7$，从初值 $h_0=1$ 反复写入 $h\gets64h+d$，只凭无序下标对就能算出 $h\equiv1+\sum(i+j)\pmod7$。槽 $\{0,1\}$ 的两个门数字恰好相差 $7$，所以对所有记录都保留的同余模数必定整除 $7$。

当这个余数非零时，[§22.4](ch22-s04-critical-line-and-rh.md#ex-robin-5040-threshold) 的罗宾余量在每个零门后代 $n=64^k h>5040$ 上都有下界 $R(n)>e^\gamma\ln\ln n/128$（文献结果与手工推导）。写 $C=e^\gamma$，$y=\ln\ln n>2.14$，$y'=\ln\ln(7n)$。因 $7\nmid n$，除数比满足 $D(7n)=8D(n)/7$。Axler 定理 2 给出 $D(7n)/C<y'+0.0094243/(y')^2$。这里 $y'-y<\ln7/\ln n<0.23$，最后一项小于 $0.003$，故 $D(n)/(Cy)<(7/8)(1+0.233/2.14)<127/128$。下文中心父胞的两个子地址 $8149$ 与 $8170$ 除以 $7$ 都余 $1$。同一份无序读数因此能判定两条射线的余量都严格为正，即使最低点出现在不同帧。§22.4 用于全域搜索的端点 $L_q=\operatorname{lcm}(1,\ldots,q)$ 对每个素数幂 $q\ge11$ 都含因子 $7$，落在仍须另验的剩余类中。对一般父址，见[最大素因子门槛与端点验算](ch22-s04-critical-line-and-rh.md#rem-robin-criterion-literature)。[Axler 定理 2](https://doi.org/10.1007/s11139-022-00683-0)

<span id="robin-zero-hit-frequency"></span>

**零位与连续命中（Loning）。** 采用附录 J.2 的单纯形与相容余数三元组的乘积不变律。保留角坐标 $x$ 的边缘不变密度为 $-8\ln x/[\pi^2(1-x^2)]$。在 $y+z=1-x$ 的截线上，$[(1-y)(x+y)]^{-1}$ 的积分为 $-2\ln x/(1+x)$。按未归一坐标，每读一次零从 $x$ 中减去 $y+z$，故连续 $m$ 次读零的柱满足 $x>m/(m+1)$。积分后用 $u=(1-x)/(1+x)$ 换元，得到柱概率
$$
p_m=\frac8{\pi^2}\int_0^{1/(2m+1)}\frac{\operatorname{atanh}u}{u}\,du
=\frac8{\pi^2}\sum_{j\ge0}\frac{(2m+1)^{-2j-1}}{(2j+1)^2}.
$$
再用 $s=1-x$ 可得 §39.11 的积分。级数首项给出 $p_m\sim4/(\pi^2m)$。 [联合余数律](appendix-j-s02-klein64-path-sampling.md#klein64-robin-joint-residues) · [Arnoux 与 Labbé](https://arxiv.org/abs/1508.07814)

末尾 $m$ 位由最后 $\lceil m/3\rceil$ 帧读出。任一固定词的更新是模奇数 $M$ 的置换，各单标号边缘余数均匀。因此兼过奇整除筛的比例为 $p_m/M$。末位读零的标号至多一个，三标号合计频率为 $3p_m/M$。几何乘积律及其遍历性将这些概率转为同一实测方向的频率。每帧独立均匀取门时，末尾事件的概率为 $4^{-m}$，单标号余数链的均匀律平稳且链不可约。足够长的续写地址遍历连续整数区间，覆盖所有余数。三标号的频率因而为 $3/(M4^m)$。

当 $m\ge4$ 时，若一个标号命中，其他两标号的二进赋值至多为一，接下来一帧至多增加六，所以连续命中会沿同一标号延续。站在一个命中帧上，随后还能连续命中至少 $\ell$ 帧的概率为 $p_{m+3\ell}/p_m$。此概率按 $1/\ell$ 的量级衰减，求和发散。在一段命中的首帧取样时，相应尾概率为 $(p_{m+3\ell}-p_{m+3\ell+3})/(p_m-p_{m+3})$。望远镜求和给出含首帧的平均段长 $p_m/(p_m-p_{m+3})$。取 $m=10$、$M=9$，频率在 $0.01286942636757$ 与 $0.01286942636759$ 之间，平均段长在 $4.49842$ 与 $4.49844$ 之间。

<span id="robin-zero-window-phases"></span>

**实测零门窗口中的伴标命中（Loning）。** 固定一个被 $9$ 整除的奇数 $M$，令目标标号的起点余数为零。相对目标按循环顺序记两伴标，它们的余数对均匀取遍满足 $4q_1+7q_2\equiv3\pmod9$ 的 $M^2/9$ 个状态。目标读零时，伴标 $e\in\{1,2\}$ 读到 $21e$。经过 $k$ 帧发生命中的条件恰是起始余数满足 $3q_e+e\equiv e64^{-k}\pmod{3M}$。记 $h=\operatorname{ord}_{3M}(64)$，每个模 $h$ 的相位唯一确定一个起始余数，不同相位对应不同余数。因此每个相位在该伴标的 $M$ 个余数中只指定一个。

模 $27$ 有 $64^{-k}\equiv1-9k$。若第一伴标命中相位为 $a$、第二伴标为 $b$，起始余数必满足 $q_1\equiv-3a$、$q_2\equiv-6b\pmod9$。代入联合余数条件，恰得 $b-a\equiv1\pmod3$。且因 $3\mid h$，相位取模后仍满足此条件。令 $w=\min(W,h)$，$n_0,n_1,n_2$ 为头 $w$ 个相位中三类模三余数的数量。因三类大小相差至多一，相容的有序对共 $n_0n_1+n_1n_2+n_2n_0=\lfloor w^2/3\rfloor$ 个。故 $W$ 个深度内两伴标皆命中的概率为 $B=9\lfloor w^2/3\rfloor/M^2$，至少一伴标命中的概率为 $2w/M-B$。

随后实际走出的 $W-1$ 个零帧只规定几何柱，概率为 $G_W=p_{3(W-1)}$，且与起始余数对独立。所以按合格起点计，实测窗口内两伴标皆命中的概率为 $G_W B$，按全部深度计则为 $G_W B/M$。当 $M=9$、$W=2$ 时，$G_2$ 在 $0.11606016$ 与 $0.11606017$ 之间，九个余数对中恰有一个使两伴标皆命中。 [平稳几何与余数](appendix-j-s02-klein64-path-sampling.md#klein64-robin-joint-residues)

<span id="robin-zero-window-means"></span>

**重复命中的计数（Loning）。** 记 $K$ 为接下来实际连续读到的零帧数，$a_k=\Pr(K\ge k)=p_{3k}$。在指定偏移 $k$，给定目标标号起点余数为零，按指定补零路径续写时，伴标命中数的期望为 $2/M$。余数律与事件 $K\ge k$ 独立，故截至偏移 $W-1$ 的实测平均计数为 $(2/M)\sum_{k=0}^{W-1}a_k$。由 $a_k\sim4/(3\pi^2k)$ 可知此和发散。对截断计数用 Birkhoff 定理，再用单调性，即得整条记录上全计数均值发散。

在一段的入口取样，前一门非零且下一门为零。由平稳性，入口概率为 $a_1-a_2$，对 $k\ge1$，入口同时满足 $K\ge k$ 的概率为 $a_k-a_{k+1}$。每个分支均置换相容余数，所以平稳余数与前一门也独立。入口均值因此为 $(2/M)(1+a_1/(a_1-a_2))$，其中 $1$ 计入起始深度。此和有限，由可积函数的遍历定理可得典型记录上的同一均值。$M=9$ 时在 $0.70279438$ 与 $0.70279440$ 之间。以上数值取 $p_m$ 正项级数至 $j=47$。令 $x=1/(2m+1)<1$，乘 $8/\pi^2$ 之前的尾项至多为 $x^{97}/[97^2(1-x^2)]$。

**每层只试一个父址。** 固定前缀，记其哨兵地址为 $H$。取整数 $z\ge2H+1$，在第 $t$ 层只保留最大素因子不超过 $z$ 的父址。设 $A$ 是该层前缀区间的左端，$m_{t,z}$ 是所有这些父址及其合法补零后代的最低余量。用小素数的最小公倍数可预先选出一个父址 $q_*$，它自身已达射线最低点。若 $p_+$ 是不超过 $z$ 且素数连乘积不超过该层最大父址两倍的最大素数，则 $e^\gamma\ln\ln A-\prod_{p\le p_+}(1-1/p)^{-1}\le m_{t,z}\le R(q_*)$ 对充分深的层成立。当 $t,z$ 趋于无穷，两端之差为 $O_H(1/\sqrt{p_+})$。例如从根取第 $3$ 层，$z=7$ 时，下界大于 $0.12017$，一次认证全部 $178$ 条射线。

对上文编码素数的两个对角门还能给出更强的界。直接从哨兵读出的地址 $H$ 恒为模 $63$ 余 $1$，且奇素数的末位写门 $63$，故 $H$ 与 $42$ 互素。此处 $p\ge13$ 至少写四帧，所以 $H\ge64^4$。把同一个上界应用于 $42H$：此时 $\ln\ln(42H)-\ln\ln H<\ln42/\ln H<1/4$，又 $D(42)=16/7$，沿用上式的因子 $1+(1/4+1/56)/2=127/112$ 得 $D(H)/(e^\gamma\ln\ln H)<(7/16)(127/112)=127/256$，即 $R(H)>e^\gamma\ln\ln H/2$。对每个零门后代 $n=64^jH$ 改用 $21n$ 与 $D(21)=32/21$，得 $(21/32)(127/112)=381/512<3/4$，即 $R(n)>e^\gamma\ln\ln n/4$。因此整数搜索使用的每个输入词，本身都带有这两条无条件的正余量保证。

模 $7$ 余 $0$ 时，还可以问每个相容地址 $h$ 是否都避开了因子 $49$。例如两帧无序槽 $\{2,2\},\{4,5\}$ 给出 $5285$ 与 $5292$，前者模 $49$ 余 $42$，后者等于 $49\cdot108$。因此两者在模 $49$ 筛选中给出不同答案。一般地，若所有 $h>5040$ 且都满足 $49\nmid h$，则每个 $h$ 恰含一个因子 $7$。零门不改变 $7$ 的指数，而 Hertlein 定理 2 对 $v_7(n)\le6$ 的全部 $n>5040$ 给出罗宾不等式，故这些地址及其全部零门后代的罗宾余量严格为正。[Hertlein 定理 2](https://math.colgate.edu/~integers/s71/s71.pdf)

**逐帧筛选需要多少经典记忆？（手工推导与有限核验）** 从 $A=\{1\}$ 开始，每读一对无序下标，就把相容余数集替换为 $(64A+8i+j)\cup(64A+8j+i)\bmod49$。筛选 $49\nmid h$ 的答案由 $0\notin A$ 给出。恰有 $693$ 个这样的集合可达，任意两个都能用相同的后续对角槽区分。如果要求读者在每个有限前缀同时判定“所有 $h>5040$ 且都避开 $49$”，还须跟踪最小相容地址是否越界。穷举转移并合并对所有后缀都给出相同答案的状态，恰余 $1038$ 态，定长编号需 $11$ 位。若每帧给出行列方向，同一问题只需 $113$ 态，即 $7$ 位。这里计量的是矩阵读数交给经典读者后须保留的记忆。[余数集的计数与完整复算](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/mod49-sieve-memory.md)

若把读者的全部记忆换成量子态，每个已辨认的槽驱动一个固定量子通道，末端只测一次，零误判仍需至少 $1038$ 维。理由是两个可区分前缀总有一个共同后缀，使末端测量对一者必然接受、对另一者必然拒绝。把测量效果沿后缀拉回，可知两前缀态的支撑正交。用正交基编码经典状态、逐帧测量再制备，恰能达到此维数。因此，原胞的八能级矩阵足以定义这里的单帧读数，而整份记录的精确筛选需要额外记忆。

已知记录长 $t\ge512$，读者可以逐门计算一个整除筛。写 $z=\lfloor8\lfloor\log_2t\rfloor^3/27\rfloor$，令 $M$ 为 $\operatorname{lcm}(1,\ldots,z)$ 的奇部。若有序地址 $n$ 不能被 $M$ 整除，它的每个零门后代都严格满足 Robin 不等式。证明用 Axler 的上界：当 $y=\ln\ln n\ge7$，假设余量非正，任何不超过 $y^3$ 的缺失素数幂都会使 $D(pn)-D(n)$ 超过该上界允许的增量。因此所有这些素数幂都整除 $n$。例如 $t=512$ 时有 $z=216$，精确读出奇部的整除性需要 $299$ 位存储。逐帧更新模 $M$ 的余数即可达到；在中间层，全部 $M$ 个余数都可到达，任意一对又能由同一后缀区分，故精确量子读者也需要 $M$ 个正交态（文献结果与手工推导）。[Axler 定理 2](https://doi.org/10.1007/s11139-022-00683-0)

**限制父址的最大素因子时，层内最低余量距欧拉积下界有多远？（书面推导）** 固定有序前缀的哨兵整数 $H$，余下帧数为 $n$，令 $W=64^n$、$Y=\ln W$。在 $HW\le q<(H+1)W$ 中只取素因子均不超过 $z$ 的父址。将所有这些地址及其补零后代 $64^kq$ 的最低 Robin 余量减去 $C\ln\ln(HW)-M(z)$，所得差记为 $E$，其中 $C=e^\gamma$、$M(z)=\prod_{p\le z}(1-1/p)^{-1}$。若 $z/Y\to\lambda$，且对某个固定整数 $m\ge1$ 有 $1/(m+1)<\lambda<1/m$，置 $h=1/\lambda-m$，则
$$
E\sim \frac{C}{m}(h^{-m}-1)z^{-m}.
$$
几乎达到最低余量的地址必须给每个奇素数 $p\le z$ 至少 $m$ 次幂。剩余对数预算约为 $hz$，优先给较小素数再加一次幂可取得上式首项。例如 $\lambda=2/3$ 时，$E\sim C/z$。

在临界比例 $z/Y\to1/m$，还要量出对数预算与 $m\vartheta(z)$ 的差，其中 $\vartheta(z)=\sum_{p\le z}\ln p$。令 $\beta=m/(m+1)$。若 $(Y-m\vartheta(z))/z^\beta\to s\in\mathbb R$，则
$$
\frac{E}{Cz^{-m\beta}}\longrightarrow
\min_{v>0}\left(\max\{v-s,0\}+\frac{v^{-m}}{m\beta}\right).
$$
最小值在 $v=\max\{s,\beta^{-1/(m+1)}\}$ 取得。例如 $m=1$、$Y-\vartheta(z)=o(\sqrt z)$ 时，$E\sim2\sqrt2\,C/\sqrt z$。写 $S=Y-m\vartheta(z)$。若 $S/z^\beta\to+\infty$，则 $E\sim C\ln z/(mS^m\ln S)$。若 $S/z^\beta\to-\infty$，则 $E\sim C|S|z^{-m}$。

**补零能访问哪些带符号终端？** [§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md) 的零门 $U_0$ 的阶为三。它把 $288$ 个带符号终端分成 $96$ 组 $\{g,U_0g,U_0^2g\}$。每组任选一个代表，则从每个终端至多补两个零门即可到达一个代表。要覆盖全部组，至少要选 $96$ 个。

**一个父胞内有多少末帧可以任意选择？（手工推导）** 例如，重复写门 $4$ 的算术坐标是 $1+4/63=67/63$。在充分大的深度 $t$，保留这条路径的前 $t-r$ 帧，只要 $63\cdot64^r\le(\ln t)^3$，其余 $r$ 帧的任何填法都给出严格正的整条补零射线。更一般地，令 $C=e^\gamma$、$L=\ln t$，取任意合法的 $t$ 帧哨兵地址 $h$。若正整数 $a,b$ 满足 $\max(a,|bh-a64^t|)\le L^3$，则 $\inf_{k\ge0}R(64^kh)>C/(4L^2)$，充分大的起始深度与 $a,b,h$ 无关。一个深度 $t-r$ 的父胞在算术编码上对应长度 $64^{-(t-r)}$ 的区间。若其闭包含 $a/b$，则该胞的全部 $64^r$ 个深度 $t$ 后代都满足 $|bh-a64^t|\le b64^r$。所以当 $a,b64^r\le L^3$ 时，在父胞内测得“本深度存在非正补零后代”的量子效应是零算符，对每种输入态概率都为零。

为看出界为何对所有补零数一致，记 $j=bh-a64^t$。若 $j=0$，则 $D(64^kh)\le2D(a)$。否则约去 $a$ 与 $|j|$ 的公因子 $g=\gcd(a,|j|)$，写 $A=a/g,B=|j|/g$。若奇素数 $p\mid AB$，则 $p\nmid A64^t\pm B$，故 $e=v_p(64^kh)\le v_p(g)$ 且 $p^{e+1}\le gp\le L^3$。乘以 $p$ 至少把约数比增加原值的 $2/(3L^3)$，而对 $p64^kh$ 应用 Axler 的上界便给出所述余量。若 $A,B$ 都是二的幂，则 $N=6t+v_2(A)-v_2(B)\sim6t$，且 $2^N\pm1\mid2^{2N}-1$。Erdős 的估计给出 $D(64^kh)\le2D(g)D(2^{2N}-1)=O((\ln\ln t)^2)$，小于按 $\ln t$ 增长的 Robin 标尺。[有理地址附近统一余量的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/575a2081789e28811521fe8bb0026505edc72be3/experiments/quantum-geometry/ch30-s12-notes/rational-address-margin.md)

**通过同余筛的地址，整条零门射线能否仍有正余量？（手工推导）** 在总长 $t$ 帧的地址中，任取模数 $M_t\ge1$ 和指定余数 $a_t$，假设 $\ln M_t=o(t)$。只需预留 $\lceil\log_{64}M_t\rceil+O(\ln t)$ 个末帧，任何给定前缀都能补成 $h\equiv a_t\pmod{M_t}$，使 $\inf_{k\ge0}R(64^k h)\to+\infty$。取 $b=\gcd(a_t,M_t)$，$b_0$ 为其奇部。写 $h=bv$，用中国剩余定理让 $v$ 同时满足给定余数并避开所有不超过 $\lceil\ln t\rceil$ 的素因子。在末帧容纳的连续候选中对其余素因子取平均，至少有一个 $v$ 满足 $D(v)=1+O(1/\ln t)$。把 Axler 的除数和上界用于 $b_0$ 的适当二次幂倍数，可得 $2D(b_0)\le e^\gamma\ln(e+\ln b_0)+O(1)$。故全部零门后代的余量均至少为 $e^\gamma\ln(t/(e+\ln b_0))-O(1)$。把这个构造用于上面的奇数最小公倍数整除筛。

例如，总长为 $512$ 帧时，通过整除筛的地址与六条几何极小路径最多能共享开头 $462$ 帧。恰有 $22$ 个地址达到这一长度，对其中每个地址及其全部零门后代，有限整数核验给出 $R>47/15$。[可复算的 22 条射线](https://github.com/the-omega-institute/trureturing-experiments/blob/575a2081789e28811521fe8bb0026505edc72be3/experiments/quantum-geometry/ch30-s12-notes/sieve-rays-512.md)

反过来，在 $t\ge512$ 帧用这项奇数最小公倍数 $M$ 筛选时，若 $M\mid h$ 但 $3M\nmid h$，则对所有 $k\ge0$ 有 $R(64^kh)>e^\gamma/(16(\ln t)^2)$。

用首帧概率极小门 $4,8$ 填写同一条射线的起点，约数比能多接近 Robin 标尺？令 $C=e^\gamma$，指定最后一门 $e\in\{4,8\}$，写 $a=v_2(e)$。总深度 $t$ 充分大时，可保留任意前 $t-\lfloor t/\ln t\rfloor$ 帧，仅用这两个门填完并使 $M\mid h$、$3M\nmid h$。这些起点的整条补零射线严格为正。对任意固定 $k$，可使 $D(64^kh)/(C\ln\ln(64^kh))$ 趋于该末门所容许的最大渐近值 $1-2^{-(6k+a+1)}$。原始末门 $4$ 与 $8$ 的常数分别是 $7/8$ 与 $15/16$。让 $k=\lceil\ln\ln t\rceil$ 随深度增大，这个比值便趋于 $1$。真正的射线最小点在 $k_*=\log_{64}(t\ln t)+O(1)$ 处，余量介于 $C/(16(\ln t)^2)$ 与 $3C\ln\ln t+O(1)$ 之间。

若自由后缀缩短为 $s=t^{\alpha+o(1)}$ 帧，$0<\alpha<1$，则在每个前缀中选择通过上述正号检验的最佳两门后缀，再在其射线上取最小余量。将它除以 $C\ln t$，最不利前缀的结果恰趋于 $1-\alpha$；在独立均匀的 $64$ 门流上，几乎每条流的前缀也达到同一极限。例如只留 $\lfloor\sqrt t\rfloor$ 帧可选时，这个比例是 $1/2$。[短后缀的最优界及均匀前缀的高矩证明](https://github.com/the-omega-institute/trureturing-experiments/blob/575a2081789e28811521fe8bb0026505edc72be3/experiments/quantum-geometry/ch30-s12-notes/two-gate-extremal-rays.md#3-short-free-suffixes)

当自由帧数缩短到 $s=(\ln t)^{a+o(1)}\ge1$，$a\ge0$，还可以量出相对于主标尺节省的第二项。仍从同一单比特测量方向读前 $t-s$ 帧，用门 $4,8$ 填写末段并指定最后一门。这次在全部这些续写和所有补零数中取最小余量 $m_t$。令 $A_t=e^\gamma\ln(t\ln64)$。对几乎每个方向，$(A_t-m_t)/(e^\gamma\ln\ln t)$ 的下极限为 $a$，上极限为 $\max(1,a)$。例如留下 $\lfloor\sqrt{\ln t}\rfloor$ 帧时，每层可达到的第二项与偶尔出现的峰值分别给出 $1/2$ 和 $1$；留下 $\lfloor(\ln t)^2\rfloor$ 帧时，该比值趋于 $2$。不留自由帧、只在实际地址上补零时，下、上极限分别为 $0,1$。

这个尺度来自地址奇部的约数比。写 $D(n)=\sigma(n)/n$，则 $A_t-m_t=2\max_h D(\operatorname{odd}(h))+O((\ln t)/t)$；取约 $\log_{64}(t\ln t)$ 个零帧已足以达到此精度。在非空后缀中固定末门 $e$ 而只读原始地址，第二项的系数还要乘 $1-2^{-(v_2(e)+1)}$。上界把[§30.7 的面积论证](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)中的素数区间从 $(\ln t)^\eta$ 开始。在列权平衡的深度，短距离内反复出现命中奇最小公倍数的机会，给出上极限中的 $1$。[双对数尺度、稀疏层与峰值命中证明](https://github.com/the-omega-institute/trureturing-experiments/blob/2fb69190354397256fd56016f83a692de3d5e555/experiments/quantum-geometry/ch30-s12-notes/completion-second-scale.md)

### 同一方向的滑动窗与三标号极限集 {#robin-sliding-window-cover}

记 $C=e^\gamma$、$B_t=C\ln(t\ln64)$、$H_i(t)=2D(\mathrm{odd}(q_i(t)))$，其中 $D(n)=\sigma(n)/n$。由 本节的整射线估计，$B_t-m(q_i(t))=H_i(t)+O(\ln t/t)$，且对每个固定 $\delta>0$，$p>(\ln t)^{1+\delta}$ 的欧拉积沿几乎每条方向趋于一。对三个标号取交。用 Mertens 公式估计其余素数时，模九约束使至少一个坐标的三因子至多达到饱和值的 $8/9$。让 $\delta$ 下降到零，得到 $U_i(t)=(B_t-m(q_i(t)))/(C\ln\ln t)$ 的向量距 $\mathcal H=\{u\in[0,1]^3:\min_i u_i\le8/9\}$ 趋零。

要命中给定 $u\in\mathcal H$，选 $r$ 使 $u_r\le8/9$，取 $c_r=8/9$、其余 $c_i=1$，写 $\alpha_i=u_i/c_i$。令 $y=\lfloor\ln T/(\ln\ln T)^2\rfloor$，$M$ 为 $\operatorname{lcm}(1,\ldots,y)$ 的奇部。对 $p^b\parallel M$ 且 $p\ge5$，当 $p\le y^{\alpha_i}$ 时，把标号 $i$ 的余数定为零，否则定为一。对 $3^b$ 令标号 $r$ 取余 $3$，其余取余零。目标符合模九相容式。至 $y^{\alpha_i}$ 的有限素数幂因子给出 $H_i/(C\ln\ln t)\ge c_i\alpha_i-o(1)$。$y$ 到 $(\ln t)^{1+\delta}$ 之间的额外乘子至多是这两处 Mertens 积之比，趋于 $1+\delta$。再用大素数尾界并让 $\delta$ 下降到零，即给上界。在 $\alpha_i=0$ 时，$y$ 以下的贡献有界，归一化后趋零。这些估计在 $T\le t\le2T$ 寻得的目标上成立。

从任意父地址达到目标只需 $O(\ln M\ln\ln(3M))$ 个子步。为见此，先用只取 $0,1$ 的四进数字控制一个模 $M$ 系数。取最小 $k$ 使 $4^k>M$。非零频率使 $4^j\xi/M$ 的居中代表 $x_j$ 出现非零进位 $4x_j-x_{j+1}$，相应乘子的模至多为 $a=\cos(\pi/8)$。长 $k$ 的进位字确定频率，全零字只对应零频。对 $b$ 个长 $k$ 的段用 Hölder，再按非零进位数求和，非零傅里叶质量至多 $(1+4a^b)^k-1$。取 $a^b\le1/(8k)$，傅里叶反演给每个余数正概率。指定三个连续段，各允许一种角代替中央。三种差列的 Smith 不变量为 $1,1,18$，故各段的任意系数可合成全部相容三元组。此处 $\ln M\sim y$，因此所需整帧长度 $L=o(\ln T)$，可在前面填帧以固定试验长度。

### 窗宽级数收敛时，每个晚窗都能命中 {#robin-window-series-convergence}

本节与下节的推导由贡献者 loning 提出。

将每次中央与换角记作标记。标记后列高比至多三，对齐到紧随的整帧后至多五。相邻标记间隔 $J$ 的条件尾为 $O((h+1)^{-2})$，因为接连保留高度 $a$ 的同一角 $h$ 次，面积比例为 $bc/[(b+ha)(c+ha)]$。取 $N=2^j$、$N\le T<2N$。$w$ 非减且 $\sum_Tw(T)^{-2}<\infty$ 给出 $\sum_j N/w(N)^2<\infty$，故 $\sqrt N=o(w(N))$。在前 $13N$ 个间隔中，超过 $w(N)/100$ 的事件概率为 $O(N/w(N)^2)$。把大于 $N^{0.47}$ 的间隔称为长间隔。两次迭代条件尾界，两个指定间隔都长的概率为 $O(N^{-1.88})$。编号相距至多 $\lceil N^{0.02}\rceil$ 的间隔对有 $O(N^{1.02})$ 个，故任何这样的一对都长的概率为 $O(N^{-0.86})$。

这两类坏事件沿二倍序列可求和。其余情况下，$\lfloor N^{0.02}\rfloor$ 个连续间隔至多包含一个长间隔，总长至多 $w(N)/100+N^{0.49}$。若窗口从角串内部开始，等待首个标记也至多 $w(N)/100$ 个子步。窗口终点在第 $4N$ 帧之前，前 $13N$ 个间隔已覆盖所用的编号。因此每个晚窗至少含 $\lfloor N^{0.02}\rfloor$ 个标记。对齐整帧、略过不足 $L$ 的尾段，再逐次选取不重叠试验，仍有 $\gg N^{0.02}/(L+1)$ 次。任一平衡父胞内，一个特定 $L$ 帧词的条件面积至少为 $1/(125\cdot2^{9L})$，因为每个子步把最大列高至多翻倍且行列式因子至少一。每次在当时可见的前缀上选目标字，迭代条件概率即知，达到这么多次试验而仍无命中的概率在全部 $T$ 上可和。用有限容差网与可数多个容差，再加上外界估计，得到 Hausdorff 收敛。

### 级数发散时，三个坐标同时趋零的整窗 {#robin-window-common-collapse}

固定 $B\ge5$，令 $M=\prod_{5\le p\le B}p$。以固定初始标号记三个余数为 $q$。每个子步更新为 $q\mapsto4q+d$，中央的 $d$ 为 $(3,3,3)$，三个角的 $d$ 取 $(0,1,2)$ 的循环排列。有序细分保持密度 $4/[\pi^2\prod_j(1-u_j)]$，其中 $u$ 是根截面坐标。余数更新是模 $M$ 的置换，所以几何平稳测度与均匀余数律的乘积不变。角增量减中央增量组成的矩阵行列式绝对值为 $18$，与 $M$ 互素。全中央块长取 $3\operatorname{ord}_M(4)$，模 $M$ 时为恒等。将末位换成一角即平移相应的差向量。每一余数状态因此可在同一充分大的块数内到达。在不变集的正测度纤维取柱密度点，沿无穷多个平衡整帧柱，其逆枝 Jacobian 比至多 $5^3$。取一个转入相同余数状态的子列，密度一送成该纤维的全测度。等长可达性把全测度传到其余纤维，于是乘积测度遍历。故任一由正面积尾字与指定初始态组成的柱有正访问频率。可先预留固定尾字，在末帧让标号 0 先读一个角零再以中央结束。模 $M$ 的更新可逆，可逆推尾字之前的余数，使结束时 $x=(1,-1/3,-2/3)$。中央保持偏移，此时三个标号按当前偏移排序也是这个顺序。因此这类中央入口在几乎每条方向上有正密度。

此处 $x_j$ 是当前顶点偏移为 $j$ 的地址余数。从入口连续保留当前的角零，偏移不变，三个槽每帧按 $x_j\mapsto64x_j+21j$ 更新。余数保持为 $(64^k,-1/3,-2/3)$，全部避开 $5$ 到 $B$ 的素数。中央入口的列高比至多二，从那里连续保留该角 $D$ 个子步的条件概率至少为 $1/[8(D+1)^2]$。记第 $j$ 个合格入口的帧号为 $\tau_j$，其正密度保证最终 $\tau_j\le C_0j/2$，其中整数 $C_0\ge4$ 足够大。只用满足 $6w(C_0j)\le j$ 的 $j$，在该入口试读 $D_j=6w(C_0j)$ 个同角子步。按 $C_0$ 分组仍有 $\sum_j w(C_0j)^{-2}=\infty$，被舍去项的和有限。到下一合格入口时，试验成功或失败已经确定，因为下一个入口含中央末位。迭代条件失败概率给出无穷多次成功。成功结束在 $t=\tau_j+D_j/3\le C_0j$，此时同角串至少覆盖 $2w(t)$ 个完整帧。令 $T=t-w(t)$，有 $T\ge t/2$，且 $T+w(T)\le t$。

整个窗口中三个地址的奇部都避开 $5$ 到 $B$ 的素数。由 Mertens 上界与大素数尾估计，三个归一化坐标的共同上界为 $\prod_{5\le p\le B}(1-1/p)+o(1)$，下界为 $-o(1)$。在整数 $B$ 的可数满测交集上依次取更晚的成功窗口，三个坐标遂一致趋零。$\mathcal H$ 包含 $(1,0,0)$ 且已证外界，所以最大坐标 Hausdorff 距离的上极限为 $1$。用 $w(T)=\lceil T^\beta\rceil$ 代入得到门槛 $\beta>1/2$。对数临界窗的级数成为 $\sum 1/[T\ln T(\ln\ln T)^{2a}]$，故门槛为 $a>1/2$。

在给定深度 $t$，读一次方向并沿它逐帧细分，实际地址 $q_t$ 的哪部分足以估计约数比？取 $a>0$、$z=(\ln t)^a$、$L_z=\operatorname{lcm}(1,\ldots,\lfloor z\rfloor)$。只需知道 $q_t\bmod L_z$ 即可求得 $g_t=\gcd(q_t,L_z)$。几乎每条路径上，$D(q_t)/D(g_t)$ 的下极限为 $1$，上极限为 $\max(1,1/a)$；将分子、分母的地址都换成奇部也成立。在 $a=1$ 时，这个余数占 $(1+o(1))\log_2 t$ 位，$2D(\operatorname{odd}(g_t))$ 估计整条零射线节省量 $A_t-m_t$ 的相对误差趋于零。这里 $m_t$ 取实际地址的零射线最小余量。

证明在前段交换蓝图门 $0$ 和 $1$。这两门保持相同的顶点偏移，在固定的前后文中，门 $0$ 与门 $1$ 的平面胞面积之比介于 $2/27$ 与 $27/4$ 之间。这样的门位占正比例，由此可控制大素因子：每个 $\delta>0$ 都有 $\sum_{p\mid q_t,\;p>(\ln t)^{1+\delta}}1/p\to0$。小素数的贡献由 Mertens 乘积控制。另一方面，在每个充分大的深度区间 $[100^{j-1},100^j]$，从列高平衡的胞做不重叠试验，几乎必然至少一次命中 $1$ 至 $\lfloor\ln(100^j)/10\rfloor$ 的完整最小公倍数。于是对原始约数比 $X_t=D(q_t)$、饱和值 $X_t=2D(\operatorname{odd}(q_t))$ 和节省量 $X_t=A_t-m_t$，同一满测度方向集合上均有
$$
\lim_{T\to\infty}\frac{\max_{3\le t\le T}X_t}{C\ln\ln T}=1.
$$
这适用于任意初始 Bloch 态在根八分球上的条件方向律。 [模读数、素因子界与运行最大值的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/9d68df4e1d66719836a406d4baaa4805c585ce2c/experiments/quantum-geometry/ch30-s12-notes/running-divisor-maximum.md)

### 三标号奇部乘积的逐方向平均 {#robin-joint-odd-part-moments}

本节与下节的推导由贡献者 loning 提出。

令 $H_i(t)=2D(\mathrm{odd}(q_i(t)))$，其中 $D(n)=\sigma(n)/n$。这是第 $i$ 条补零射线的除数比上确界。补 $\lceil2\log_{64}(t+1)\rceil$ 个零门后，二因子距饱和为 $O(t^{-2})$，标尺增加 $O(\ln t/t)$。约数和上界给 $H_i(t)=O(\ln(t+2))$，因此对整层有 $X_i(t)=H_i(t)+O(\ln t/t)$。下文先对平面方向律证明。每个固定 Bloch 态的条件方向律对它绝对连续。

**有限奇模。** 有序四分映射保持密度 $4/[\pi^2\prod_j(1-x_j)]$，柱划分生成可测集。固定三个初始标号，记地址余数为 $q=(q_0,q_1,q_2)\bmod M$。每个子步更新为 $q\mapsto4q+d$，其中中央的 $d=(3,3,3)$，三种角的 $d$ 为 $(0,1,2)$ 的循环排列。以 $(1,4,7)$ 取加权和，四种增加量都能被 $9$ 整除。初态 $(1,1,1)$ 的加权和模 $9$ 为 $3$，故更新在 $q_0+4q_1+7q_2\equiv3\pmod{\gcd(M,9)}$ 的相容类上是置换。于是几何平稳测度与均匀余数律的乘积保持。取长度为 $3\operatorname{ord}_M(4)$ 的全中心块，它在奇模 $M\ge3$ 下恒等。改变末位为三个角之一可平移相应的差列，三种差列的行列式绝对值为 $18$，且有值为 $1$ 或 $-1$ 的元素和二阶子式。它们在奇模 $M$ 上生成指数 $\gcd(M,9)$ 的子群，正好是加权和为零的核。因此任意两个相容状态可用同一充分大的块数互达。平衡整帧柱（列高比至多五）的逆枝 Jacobian 比至多 $5^3$。在不变集的正测度纤维中取柱密度点，并沿无限多个这样的平衡柱送到尾部。终态有限，取终态固定的子列即可见其纤维有全测度。等长可达性及各逆枝映满根截面，再将这个结论传到所有纤维。于是 Birkhoff 定理给出每个奇模的逐方向均匀频率。 [§30.7 的几何测度与柱划分](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

**平衡入口与整除概率。** 标记一枚中心子位或换角处。标记后列高比至多三，之后等待超过 $j$ 步必须连续保留同一角。若三列高度为 $a,b,c$，重复保留 $a$ 共 $j$ 次的相对平面面积为 $bc/[(b+ja)(c+ja)]$，故等待尾一致为 $O((j+1)^{-2})$。从列高比至多五的入口出发也有同阶首段尾。把标记向后对齐到整帧，列高比至多五，每个边界至多承接三次标记。对前 $\lfloor c_1 n\rfloor$ 段，把等待截到 $n$，其条件均值有界、条件二阶矩为 $O(\ln(2n))$，发生截断的概率合计 $O(1/n)$。取足够小的 $c_1$，鞅差的二阶矩和切比雪夫不等式给出，除去条件概率 $O(\ln(2n)/n)$，在第 $n$ 帧之前出现线性多个平衡帧起点。在这些起点，门 $0$ 的条件概率至少 $1/8000$。对门 $0$ 指示量再用同一二阶矩估计，得事件 $G$ 的补集条件概率为 $O(\ln(2n)/n)$，其中 $G$ 要求门 $0,1$ 在这 $n$ 帧中至少占固定比例 $c_2>0$。

对固定奇数 $d>1$，将 $n$ 帧分成 $r=\lfloor\log_{64}d\rfloor$ 帧的整组。若 $1\le r\le c_2n/2$，在 $G$ 上必有一组至少含 $c_2r/2$ 枚 $0,1$ 门。只遮去第一组此类位置上的 $0,1$ 区分，其余门及组的选择仍已知。两种门保留相同的顶点偏移，交换任意一处时末胞的面积之比介于 $1/54$ 与 $54$。同组候选形成至多 $64^r\le d$ 个连续整数内的不同地址，固定后缀在奇模下可逆，因此至多一个候选能被 $d$ 整除。相对这份候选，将任意 $j$ 处翻转的质量至少为原来的 $54^{-j}$。求和得到条件界
$$
\Pr(G\cap\{d\mid q_i\}\mid\text{平衡入口})\le C_0d^{-\alpha}
$$
其中 $\alpha>0$，小于 $64$ 的模数并入常数。

**去掉截断。** 在 $[N,2N)$ 取 $z=(\ln N)^2$。分成长度 $\lfloor N^{4/5}\rfloor$ 的块，每块等待首个平衡整帧，再略去 $\lceil N^{1/5}\rceil$ 帧。前述等待尾与二倍区间的并集界给出，沿 $N=2^j$，最长平衡等待最终为 $O(N^{3/5})$。略过比例因而是 $O(N^{-1/5})$。设 $H_{i,z}$ 只保留 $p\le z$ 的奇素数因子，$Y_z=\prod_i H_{i,z}^{k_i}$。对每个固定 $s>0$，由 $H_{i,z}^s\le 2^s\prod_{p\mid q_i,\,2<p\le z}(1+C_s/p)$ 展开正项。每项的素数乘积满足 $\ln d=O(z\ln z)=o(N^{1/5})$，均落入上述条件界。因此 $G$ 上的高次矩受 $\prod_p(1+C_s p^{-1-\alpha})$ 控制。截去 $p>B$ 的对数损失在 $G$ 上的积分为 $O(B^{-\alpha})$。Cauchy–Schwarz、Hölder 与 $1-e^{-u}\le\min(1,u)$ 给出 $G$ 上 $Y_z-Y_B$ 的条件期望 $O_{\mathbf k}(B^{-\alpha/2})$。在坏集上用 $Y_z=O_{\mathbf k}((\ln z)^{\sum k_i})$ 与坏集概率，贡献一致为 $o(1)$。

每块的保留和减去块首条件期望后为鞅差，块长是 $O(N^{4/5})$，块数为 $O(N^{1/5})$。二阶最大不等式将前缀尾和误差超过 $\epsilon N$ 的概率界为 $O(N^{-1/5}(\ln z)^{2\sum k_i})$，沿二倍区间可求和。漏掉的部分乘上确定的对数幂仍为 $o(N)$，块内残段也一样。于是全深度平均的尾和上极限为 $O_{\mathbf k}(B^{-\alpha/2})$。

最后移走 $p>z$。从根起的前缀中几乎处处最终有线性多个 $0,1$ 位。用上述等待估计在二倍长度以及区间内的单调计数可得此结论。对固定 $R$，限制到所有前缀长 $r\ge R$ 都有该密度的事件。交换前 $r=\lfloor\log_{64}d\rfloor$ 帧内的这些门，给出 $\Pr(G_R\cap\{d\mid q_i\})\le C_R d^{-\alpha}$。对 $\sum_{p\mid q_i,p>z}1/p$ 用指数 Markov 界，取指数参数 $s=3\ln t/\epsilon$。无平方因子展开将指数矩界为 $O(\exp[O(s z^{-\alpha})])$，超出 $\epsilon$ 的概率为 $t^{-3+o(1)}$。因此对固定的混合矩，完整乘积与 $Y_z$ 的比 $F_t$ 沿深度趋于一。由有限截断的均值与上面的尾部估计，$Y_z$ 的平均有界。舍去有限前缀后，乘回 $F_t$ 对平均的影响不超过 $\sup_{t\ge T}|F_t-1|$ 乘以这个有界平均，令 $T$ 趋于无穷即消失。用 $X_i(t)$ 替换 $H_i(t)$ 的乘积误差也趋于零，因为每项误差为 $O(\ln t/t)$，其余因子至多增长为 $\ln t$ 的固定次幂。先用有限奇模计算 $p\le B$ 的平均，再去掉有限赋值截断与 $B$，就得到所有混合矩的逐方向强律。对弱收敛，可用有界 Lipschitz 函数及已控的一阶尾部，取可数的判定函数族获得同一满测集。

### 模九约束的三阶读数 {#robin-joint-residue-readout}

以下两个乘积的指标 $p$ 均为素数。极限读数为 $X_i^*=2\prod_{p>2}\sum_{h=0}^{v_p(Z_{i,p})}p^{-h}$，其中 $Z_{i,p}$ 是第 $i$ 个 $p$ 进坐标，不同奇素数处的三元组独立。对 $p\ge5$ 三个 $p$ 进坐标为独立均匀。对 $p=3$，从 $z_0+4z_1+7z_2\equiv3\pmod9$ 的 81 个三元组均匀抽取，再分别作独立均匀的高位提升。因此边缘局部赋值满足 $\Pr(v_p\ge h)=p^{-h}$。每对坐标在模九下独立，因为给定两项恰好决定第三项。单项均值为 $2\prod_{p>2}(1-p^{-2})^{-1}=\pi^2/4$。给定模九余数，三因子在单位、余数 $3,6$、余数 $0$ 时的条件均值分别为 $1,b=4/3,c=35/24$。81 个格的局部三积为 $1,b,c,b^3,b^2c,bc^2$ 的次数依次为 $18,36,18,3,3,3$。故三阶乘积均值相对三个一阶均值之积的比为 $(5551/3888)/(9/8)^3=177632/177147$。

取 $f(x)=\max(0,\min(1,4-3x/2))$、$h(x)=\tfrac12(1-\prod_i(1-2f(x_i)))$，并记 $p=\mathbb E f(X_i^*)$。当 $3$ 进赋值为正时，$f$ 为零。记单位处的条件均值为 $s$，则 $p=2s/3$。共同模型中三个余数都是单位的概率为 $18/81$，故三项 $f$ 的乘积均值为 $(2/9)s^3=(3/4)p^3$。独立边缘样本的三积均值为 $p^3$。展开 $h$，一次与两两项相同，独立样本的 $h$ 均值比共同记录高 $p^3$。单位处的其他奇因子乘积均值为 $\pi^2/9$，从 $f(2z)\ge4-3z$ 得 $p\ge(2/3)(4-\pi^2/3)$。每模型逐坐标误差至多 $\epsilon$ 时，$h$ 的误差至多 $9\epsilon/2$，因为 $f$ 的 Lipschitz 常数为 $3/2$，$h$ 对每个 $f$ 的斜率绝对值至多一。两模型均值之差至少为 $p^3-9\epsilon$，取 $\epsilon=2^{-7}$ 仍大于 $0.03579$。

若观察深度从未预告，同一台读者必须在每一帧给出估计。设时钟免费，只计两帧之间保留的经典或量子记忆。对几乎每条方向记录，若估计射线最小余量的绝对误差除以 $C\ln\ln t$ 后的上极限要严格小于 $1/2$，读完 $j$ 帧就必须保留 $64^j$ 个互相正交的记忆态，即至少 $6j$ 个经典位或量子位。任意两个不同前缀即使随后收到完全相同的蓝图门，它们的射线最低余量仍会在无穷多个深度相差 $(1+o(1))C\ln\ln t$。一个可复现两者未来读数的物理系统，因而须能完全区分两段历史。允许上极限等于 $1/2$ 时，仅凭时钟给出 $C\ln(t\ln64)-(C/2)\ln\ln t$ 就达到该界。这里的误差指单次运行产生的数值估计，也适用于逐帧独立制备 $I_8/8$ 的均匀门流。[共同蓝图后缀、记忆下界与等号情形](https://github.com/the-omega-institute/trureturing-experiments/blob/f304673358ad1df234177cf0d1c375a731bd7011/experiments/quantum-geometry/ch30-s12-notes/online-reader-memory.md)

若容许一部分运行达不到上述精度，设第 $j$ 帧可用的总记忆维数为 $d_j$。独立均匀门流的最优成功概率恰为 $\inf_{j\ge1}\min(1,d_j/64^j)$。读者在每层只从上一层仍保留的词延伸；任何较早的容量限制都会约束最终成功率。同一根方向的真实细分则有不同的门频率。其有序胞的几何熵率约为每帧 $4.7200655$ 比特。若空间率沿某子列严格低于这个数，长期达到半峰以下精度的概率为零。取任意较高的空间率，先完整存储有限段，再按实际胞面积保留前缀，可把整条记录的成功概率做到任意接近一。[给定容量的最优成功率与真实方向的熵界](https://github.com/the-omega-institute/trureturing-experiments/blob/f304673358ad1df234177cf0d1c375a731bd7011/experiments/quantum-geometry/ch30-s12-notes/online-reader-memory.md#3-limited-memory)

为得到这些地址，对奇模数 $q$ 将频率按长 $\lceil\log_{64}q\rceil$ 的区块分组。在每块中，中心余数 $r_j$ 的整数差 $64r_j-r_{j+1}$ 记录了哪些余弦因子有统一收缩。按非零差的个数计数并用 Hölder 不等式，便将两门的余数覆盖长度降至 $O(\ln q\,\ln\ln(3q))$。取 $x=\lfloor t/(\ln t)^3\rfloor$，用此界令 $h$ 含有截至 $x$ 的奇素数幂，同时把 $3$ 的赋值恰截在 $v_3(M)$。Mertens 乘积给出奇部约数比的下界 $(C/2)\ln x+O(1)$；[§22.4 的 Gronwall 上界](ch22-s04-critical-line-and-rh.md#rem-robin-criterion-literature)给出相应的最大渐近系数。比较相邻两帧的约数比增量与标尺增量，就得到上面的极小位置。[两门覆盖、约数比极值与射线极小点的完整推导](https://github.com/the-omega-institute/trureturing-experiments/blob/575a2081789e28811521fe8bb0026505edc72be3/experiments/quantum-geometry/ch30-s12-notes/two-gate-extremal-rays.md)

原始地址还可以直接从无序记录挑选。设 $u$ 是末尾连续 $\{0,0\}$ 槽的个数，则每个相容整数 $n$ 都满足 $64^u\le2^{v_2(n)}\le32\cdot64^u$，因为删去这些零门后，末个非零门数介于 $1$ 与 $63$ 之间；全零记录给出左端等号。

这些必备因子还可以保护送检的有序记录。以 $512$ 帧为例，若发送的地址能被上述奇部 $M$ 整除，接收时至多有一个门数字被替换，只凭一个 $19$ 位余数就能定位并纠正它。取 $Q=19\cdot131\cdot149=370861\mid M$。从右数零基位置 $j$ 若读错 $\delta$，收到的整数模 $Q$ 就是 $\delta64^j$。把无错的零余数也计入，$0\le j<512$、$1\le|\delta|\le63$ 对应的 $64\,513$ 个余数各不相同。例如在校准用的奇数 $M$ 倍数上，把右起第 $j=211$ 个门由 $0$ 改为 $37$，余数 $154577$ 唯一给出这处替换。恢复地址后再核对全模数 $M$ 及 Robin 余量。对所有充分大的帧数，素数定理的误差界也能给出一个必备奇模数，使通过整除检查的不同记录至少有三个门不同。[重放程序](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/robin-single-gate-correction.py) · [大帧数下三门距离的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/d5f26c66b8efa0579137ffab3f5c0b1577d64685/experiments/quantum-geometry/ch30-s12-notes/sieve-gate-distance.md)

给罗宾余量指定一个固定上界，不做整除检验也能区分相近的记录。记 $m(q)=\min_{k\ge0}R(64^kq)$。对每个固定正数 $B$，只要深度 $t$ 充分大，把满足 $m(q)\le B$ 的记录改写一处或两处，所得不同地址 $q'$ 都满足 $m(q')\ge e^\gamma\ln(t\ln64)-O_B((\ln t)^{2/3})$。因此，与收到的记录至多相差一个门的 $1+63t$ 个词中，达到上界要求的至多一个。

假定所传地址通过上述整除检验，双门误写可以直接由余数定位。第 $512$ 层在上述必备奇模数的因子中，要仅凭余数区分记录内全部 $4\,120\,831$ 种情形（含无错），最小因子是 $898380153$，占 $30$ 位。重放时还允许双门窗口从最左端越出一位，共核对 $4\,128\,769$ 个余数。读到余数 $354527011$，就从收到的整数减去 $3007\cdot64^{101}$。这一层的所有射线余量均为正。若进一步要求原生门算子相同，算术分离仍然成立。在 $m(q)\le B$ 的记录中任选连续三门，至少有 $383$ 种其他填法保持同一个带符号 Hurwitz 算子，所得每条射线的最低余量都至少为 $e^\gamma\ln(t\ln64)-O_B(1)$。  [双门纠错重放](https://github.com/the-omega-institute/trureturing-experiments/blob/20d18347caea5d215faeff9b701bd8007cef7b8d/experiments/quantum-geometry/replay/robin-single-gate-correction.py)

八能级原胞能否判定罗宾判据的适用域？从哨兵 $1$ 出发，读完两帧的地址是 $4096+64a+b$，它超过 $5040$ 恰在 $a>14$ 或 $a=14,\ b>48$ 时。一帧全部在域外，三帧起全部入域。无序槽 $\{1,6\},\{0,0\}$ 却兼容 $4992$ 与 $7232$，因此两帧后可以确定“部分入域”，而实际方向仍有两种。在全部 $36^2$ 种两帧记录中，$108$ 种无一入域，$393$ 种部分入域，$795$ 种全部入域（手工推导与有限核验）。若每个前缀都要确定地报告这三种结果，恰需七个正交状态，一个八能级寄存器足够。四个一帧状态按两个可能首位与 $14$ 的大小关系区分，另外三态是起点、当前部分入域、已全部入域。若只问“全部入域”，恰需五维，即使允许是例只以非零概率点击。[状态转移、维数下界与计数](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/robin-domain-reader.md)

两帧后入域的概率还取决于地址怎样产生。独立等概率写入两帧时，$4096$ 个地址中有 $3151$ 个超过 $5040$。若只测一次方向，条件于方向落在正八分球，按本节实验卡的子胞顺序（角 $0,1,2$，中心 $3$）读地址，则完全混态给出约 $0.801394$，随输入比特态变化的最小、最大值约为 $0.561376$ 和 $0.973995$。从 $5040$ 减去首地址 $4096$，将差写成六位四进制字 $032300$，沿此字每步收下编号更大的同级子胞，共得十个互不重叠的胞（边界除外）。将它们的方向效应相加得到 $F_S$，再除以八分球的成功概率。两端值是矩阵对 $(F_S,F(O))$ 的最小和最大广义特征值。

同一个胞也可以同时按本节实验卡和 [§39.11 蓝图](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md) 的原始数字写入两个整数。第一次四分的数字对是 $(0,1),(1,2),(2,3),(3,0)$。选择首位至少为 $1$ 的那份记录，其两帧地址至少为 $4096+4^5=5120$，一定入域。要达到此界，先取第一角，再连续五次取中心，两个字分别为 $033333$ 和 $100000$，含哨兵的地址恰为 $5119$ 和 $5120$。

入域后，[@conj-riemann-hypothesis] 与 [@thm-robin-of-rh] 给出 $R(h)>0$。若要求点击能保证实际地址 $h>5040$ 且 $R(h)<0$，可靠读者在每个词上的点击概率均为零，一维存储配上零测量效果就能完整识别这个空集。独立于这两条冻结声明，也可求出识别一个指定地址词的代价（手工推导）。设每个有序数字驱动一个固定的完全正保迹通道，跨帧记忆全在同一寄存器，末端测量一次。若只接受一个 $L$ 帧词，恰需 $L+2$ 维，即该词的 $L+1$ 个前缀加一个吸收拒绝态。为见下界，令 $W_j$ 为读过至少 $j$ 帧后所有可达态支撑的线性张成。这些空间递降，下一项由全部 Kraus 算子作用在上一项后的像张成，一旦相等就永久相等。末测效果消灭 $W_{L+1}$ 却能在 $W_L$ 中响应，故前 $L+1$ 步均严格降维，且保迹性保证 $W_{L+1}$ 非零。此界也适用于最长词有 $L$ 帧的任意非空有限接受集。

原胞若含一个保持单位元的循环门，连偶尔误报也可定量描述。固定记录 $PS$，在两段之间插入 $i$ 个相同的非空蓝图块 $W$。设原记录点击率为 $p>0$，块通道保持八维单位元。所有充分大的 $i$ 都给出整条射线严格为正的记录，但这些记录的长期平均点击率至少为 $p/8$，可点击的重复次数下密度至少 $1/8$。取循环移位八个正交态、返回初态时点击，两个常数都取到。更一般地，可从有限词典独立抽取非空块。若平均通道有最小本征值为 $\mu>0$ 的不动密度矩阵，则几乎每条抽样路径上，整条射线为正的记录贡献的长期平均点击率至少为 $\mu p$。算术上，模每个固定奇素数跟踪地址和顶点偏移，有限置换的时间占比给出非正射线的密度零。量子上，平均通道的 Cesàro 投影将每个正输入 $A$ 映到至少 $\mu A$，给出点击下界。[算术密度、量子平均与逐路径证明（手工推导）](https://github.com/the-omega-institute/trureturing-experiments/blob/d5f26c66b8efa0579137ffab3f5c0b1577d64685/experiments/quantum-geometry/ch30-s12-notes/inserted-block-clicks.md) · [量子通道的不动点](https://doi.org/10.1063/1.1519669)

对实际走过的地址，还能取得额外的测量证据。设真实行号的三个二进位分别决定立方体体对角三个坐标的正负号，沿所得单位向量另行制备一个纯 Bloch 比特。两帧无序槽 $\{2,4\},\{0,0\}$ 给出的地址为 $5376=7\cdot768$ 和 $6272=49\cdot128$。行号 $2,4$ 相差两个二进位，两方向内积为 $-1/3$，标记态平方重叠为 $1/3$。将第一帧比特投影到行号 $4$ 标记态的正交方向，命中就能确认实际地址是 $5376$，进而确认整条零门射线的正号。命中概率在地址 $5376$ 下为 $2/3$，在 $6272$ 下为零；未命中时实际地址未定。两条射线的正号还可一起核准：零门保持 $7$ 的指数，两起点的指数分别为 $1,2$，都在 Hertlein 定理 2 的范围 $v_7\le6$ 内。[Hertlein 定理 2](https://math.colgate.edu/~integers/s71/s71.pdf)

同样的立方体标记还能确定哪条地址越过了 $5040$。在前例 $\{1,6\},\{0,0\}$ 中，行号 $001$ 与 $110$ 互为逐位补码，两个 Bloch 方向对跖，一次测量即可区分 $4992$ 与 $7232$。若每帧都按真实行号独立制备一份标记，并要求对每种实际定向都给出确定答案，那么立方体标记在 $393$ 种跨界记录中恰能解决 $60$ 种。复用自由设计的同一个纯比特编码最多可以解决 $385$ 种。在两帧都用同一规则并覆盖全部记录时，行号 $0,2,7$ 必须两两正交，三个能级就已足够。若测量可输出“未定”，每槽的两条候选射线线性无关，原有立方体比特也能对全部 $393$ 种记录的每一种真实定向以正概率给出无误结论。同一测量也能读取射线的极小位置。在首次出现两帧极小位置差的 $43\,962$ 帧例子中，给定共同的有序父地址，末槽 $\{0,1\}$ 的两个方向分别需要追加 $J=4,2$ 个零帧才首次达到最低点。它们的标记平方重叠为 $2/3$，因此预先指定其中一个 $J$ 时，在该值为真的条件下，无误签发的最优概率为 $1/3$。两条射线的余量都保持严格为正。[真行标记的跨界判定、正交条件与极小位置](https://github.com/the-omega-institute/trureturing-experiments/blob/28f3626c4eb701be1e027a52b5af1fc4af956647/experiments/quantum-geometry/ch30-s12-notes/row-marker-certificates.md#1-crossing-5040)

<a id="robin-identity-clock-gap"></a>

**两个门都回到恒等算子，哪一条算术射线先读到最低余量？（手工推导与区间核验）** 用 §39.11 的双侧门 $1$ 和 $63$ 各写 $t$ 帧，$t$ 取三的倍数。两个原胞都回到同一恒等算子，但父整数分别是 $(64^{t+1}-1)/63$ 和 $2^{6t+1}-1$。记 $J_d(t)$ 为门 $d$ 的射线首次达到最低 Robin 余量所需的补零帧数。$t=69$ 时，门 $1$ 需要两帧、门 $63$ 只需一帧。$t=7236$ 时，门 $1$ 需要两帧、门 $63$ 需要三帧。

两种先后次序的帧数差都无界。记 $G_t=J_1(t)-J_{63}(t)$、$H_t=\log_{64}(\ln\ln t)$。沿三的倍数令 $t\to\infty$，比值 $G_t/H_t$ 的上极限为 $7/8$，下极限为 $-35/192$。两个数来自父址的素因子限制。若奇素数 $p$ 整除门 $1$ 的父址，$2$ 模 $p$ 的乘法阶不能被 $9$ 整除。对门 $63$ 的父址，这个阶必须与 $6$ 互素。相应素数的密度分别是 $7/8$ 和 $35/192$。可以选择深度，使一侧同时含有许多符合条件的小素因子，而另一侧的除数比趋向常数。两侧的最低余量均为 $e^\gamma\ln t+O(\ln\ln t)$。严格正号对每个合法端点都成立。$64\equiv1\pmod3$ 且 $3\mid t$，所以两个父址及其全部零帧后代模 $3$ 均余 $1$，适用 Hertlein 定理 2。[两个算例与上下界](https://github.com/the-omega-institute/trureturing-experiments/blob/76aef4abba974bde132293ed09e1071acd4ce3d5/experiments/quantum-geometry/ch30-s12-notes/identity-terminal-frames.md) · [Erdős 的除数和估计](https://www.renyi.hu/~p_erdos/1971-14.pdf) · [Moree 的乘法阶密度](https://arxiv.org/pdf/math/0407421#page=2) · [Hertlein 定理 2](https://math.colgate.edu/~integers/s71/s71.pdf)

<a id="robin-identity-depth-average"></a>

若把深度 $3,6,\ldots,3X$ 各计一次，门 $1$ 平均多用多少零帧？令 $C_X=X^{-1}\sum_{s=1}^X G_{3s}$。其下极限大于 $0.00331$ 帧，上极限与下极限之差大于 $0.0211$ 帧。选取使 $\log_{64}(3X)$ 的小数部分趋于同一相位的窗口，均值就收敛；让该相位遍历一周，得到全部极限值组成的闭区间。取整使相位进入结果，例如半数深度上门 $1$ 的父址能被 $65$ 整除，其约数比至少为 $84/65$。改为按 $1/s$ 加权并归一化，均值收敛到一个大于 $0.05014712$ 帧的常数。[等权窗口的书面推导与振荡下界](https://github.com/the-omega-institute/trureturing-experiments/blob/76aef4abba974bde132293ed09e1071acd4ce3d5/experiments/quantum-geometry/ch30-s12-notes/identity-terminal-frames.md#5-averages-over-depths)

若只固定门 $1$，让 $t$ 沿 $t\equiv2\pmod3$ 变化，终端也始终是同一个 $U_1^2$。此时 $J_1(t)-\log_{64}t$ 的全部有限聚点恰为 $[L,\infty)$，其中 $L=\log_{64}(63D(4161)/(64e^\gamma))\approx-0.05780$，$D(n)=\sigma(n)/n$。所有父址都被 $4161$ 整除，这给出下端。取 $t+1=3m\ell$，先固定 $m$ 再让素数 $\ell$ 增大，就能得到长度为一的整段极限值。让 $m$ 依次取 $1$ 至 $j$ 的最小公倍数，这些区间互相衔接，一直延伸至任意高度。[固定门与固定终端的聚点证明](https://github.com/the-omega-institute/trureturing-experiments/blob/d5f26c66b8efa0579137ffab3f5c0b1577d64685/experiments/quantum-geometry/ch30-s12-notes/gate-one-frame-offsets.md)

<a id="robin-three-gate-hoggar"></a>

**三个相同门都回到恒等算子，怎样读回实际门名？（手工推导与有限校验）** 用 [§39.11 的双侧 Hurwitz 门](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)，考虑全部 $64$ 个三帧词 $(d,d,d)$。每个半单位的立方都是 $-1$，共同变号使左右作用的乘积回到恒等。可是算术父址有 $64$ 个，分别为 $64^3+4161d$。遍历其全部补零射线，最低余量约为 $1.865523$，仅在 $d=16$ 的原址 $328720$ 取得。若相邻至多两门被误写，首末至少一门仍给出 $d$。任意两个不同标签 $d,e$ 都可能给出同一记录 $(d,d,e)$。

在误写前按实际门名另备一份复八维纯态。写 $d=8a+b$，用三个二进位表示 $a,b,x$，取 $v=(-1+2i,1,1,1,1,1,1,1)$，令 $\psi_d(x)=(-1)^{b\cdot(x\oplus a)}v_{x\oplus a}/\sqrt{12}$。这 $64$ 条 Hoggar 线的不同标签内积模都是 $1/3$。等候两端数字揭晓再测量，一次就能以 $2/3$ 的概率无误认出真标签，余下结果报告不确定。这个最坏成功率在任意 $64$ 个复八维纯标签中最优：由 Welch 界，$\mathbb C^8$ 中任意 $64$ 个单位向量总有一对内积模平方至少 $(64-8)/(8\cdot63)=1/9$，而两纯态的无误判别不能在两者上都以超过 $1$ 减内积模的概率成功。若必须先测这组 Hoggar 态、只保存经典结果，最佳最坏无歧义率降为 $4/9$。共轭轨道测量使每个标签留下 $36$ 个等概率结果；两个标签恰好共享 $20$ 个，余下的 $16$ 个可以无误认名。任一固定测量的非零效应至多排除 $28$ 个标签，对可能的 $63$ 个对手取平均给出同一上界。这里测的是按门名制备的标签，算术余量另由各自父整数核验。[共轭 Hoggar 测量](https://doi.org/10.1103/PhysRevA.94.012122) · [Hoggar 标签与两种测量时序的复算](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/replay/robin-hurwitz-products.py) · [Welch 界](https://doi.org/10.1109/TIT.1974.1055219) · [固定版本的 Hoggar 内积核验](https://github.com/the-omega-institute/trureturing/blob/d88b530b95e8551898fe614562c01b31faf13202/D5/S3/Quantum/Measurement/HoggarSicCompoundRefutation.lean#L216-L220)

同样用八个经典符号，在没有共享随机数时，发送方可按门名私下随机选一个符号。揭晓候选对后，无误识别的最佳最坏成功率恰为 $1/4$。八个符号有 $70$ 个四元子集，任选 $64$ 个分给门名。每次从对应集合均匀抽取一项，至少有一个符号能排除对手。若成功率都超过 $1/4$，这 $64$ 个支持集互不包含；把至少含四个符号的支持集删去概率最小的符号，所得集合仍互不包含。对两族的 LYM 不等式取平均，至多只能容纳 $62$ 个门名，矛盾。若改用八个实振幅，取首坐标为正、负号数为偶数的全部 $64$ 个符号向量，除以 $\sqrt8$。不同向量的内积只取 $0,\pm1/2$，故候选揭晓后至少有 $1/2$ 的机会无误认准。允许任意实八维纯态时，最优值处于 $[1/2,1-1/\sqrt5)$，精确值仍待求。[经典上界与实振幅的矩阵证明](https://github.com/the-omega-institute/trureturing-experiments/blob/d5f26c66b8efa0579137ffab3f5c0b1577d64685/experiments/quantum-geometry/ch30-s12-notes/eight-symbol-labels.md)

<a id="robin-native-gate-shortlist"></a>

**直接查原生门，能把 $64$ 个可能门名缩到多少个？（手工推导）** 每次可把同一个未知的[双侧门](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#robin-native-query-minimum)用于一个四维载荷，自由制备辅助态，并按先前测量结果选择后续操作。起始时没有门名提示。若每次必须报一个门名，表中正确率是对全部输入都能保证的最佳值。若允许报名单，则考察所有测量结果中最长的名单，并要求每次都包含真门。

| 查询次数 | 报一个门名的保底正确率 | 保证包含真门的最短名单上限 |
|---:|---:|---:|
| 0 | $1/64$ | 64 |
| 1 | $16/64$ | 16 |
| 2 | $49/64$ | 4 |
| 3 | $1$ | 1 |

例如查两次后，两个四元数侧各有八个可能标签。探针能把每侧的八个输出排成七维正单形。测量选中一条边，只有该边的两个端点可能是真标签，于是双侧名单只剩 $2\times2=4$ 个门。这个四不能再减小，因为任何非零结果的振幅在左右各为次数至多二的三符号多项式，每侧至少有两个非零取值。若在第 $58$ 层以后的常词上只问“Robin 射线是否在父址最低”，同样两次查询就能保证 $49/50$ 的正确率。[紧框、名单下界与二元读数的复算](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/replay/robin-hurwitz-products.py)

若附加量子比特沿实际原胞方向逐份制备，区分两种缺帧读数需要多少份？取三个算术帧 $(10,39,13)$ 和 $(10,39,55)$，在各自的胞内把三个未约分整数顶点相加，再归一化为单位向量。所得单位方向 $\omega,\omega'$ 分别正比于 $(104,18,79)$ 和 $(56,10,43)$。两种指定方向等可能，记 $F=(1+\omega\cdot\omega')/2$，则 $M$ 份同方向纯态的最优联合判别率是 $(1+\sqrt{1-F^M})/2$。取 $M=11618$ 时约为 $0.6666662193$，取 $M=11619$ 时约为 $0.6666729778$。因此这两中心方向达到 $2/3$ 判别率恰好需要 $11619$ 份。

再看共边的两个胞。擦去算术址 $323778$ 和 $323790$ 的末帧，所有补零探针在绝对误差 $1/1024$ 内都容许相同答复，两射线的最低余量却分居 $1.75534$ 两侧。给两胞相同先验，从真胞的条件 Born 分布抽一次方向并沿它制备 $L$ 份纯态。当算术答复相同时，最优联合测量的平均错率与 $L^{-1/2}$ 同阶。若每份都在同一真胞内独立重抽方向，错误随份数指数下降。对于最大混合源态，这种独立抽样达到 $2/3$ 判别率恰需 $151424$ 份。另两胞 $311049$、$311055$ 仅在单位方向 $e$ 处共顶点。只抽一次方向时，若源态在 $e$ 的 Born 密度为正，错率与 $L^{-1}$ 同阶。源态恰为沿 $-e$ 的纯态时，错率与 $L^{-2}$ 同阶。[共边算例与误差阶](https://github.com/the-omega-institute/trureturing-experiments/blob/2322b0f94fe3b5558b87d171bc06597997a67424/experiments/quantum-geometry/ch30-s12-notes/touching-cell-copies.md#theorem-1-shared-edge) · [共顶点算例与源态误差阶](https://github.com/the-omega-institute/trureturing-experiments/blob/2322b0f94fe3b5558b87d171bc06597997a67424/experiments/quantum-geometry/ch30-s12-notes/touching-cell-copies.md#theorem-2-shared-vertex) · [独立抽样份数的区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/replay/robin-independent-born-qubits.py)

对越来越深的原胞，还可控制整对方向胞。设每次补零端点余量读数的绝对误差至多 $\delta>0$，在深度 $t$ 擦去末 $\lfloor\lambda t\rfloor$ 帧，且 $e^{-2\delta/e^\gamma}<r<\lambda<1$。在任意固定前缀后连续给 $J$ 个中央蓝图帧（算术门 $63$），归一单纯形上的直径缩小为 $8^{-J}$，于是 $M$ 份同向纯态相对盲猜的判别优势至多为前缀常数乘 $\sqrt M\,8^{-J}$。只要 $\ln(2+M_t)=o(t)$，就有任意深的两种等先验候选，全部补零余量探针可给相同记录，最优判别率趋于 $1/2$，两条射线的最低余量却分别趋于 $0$ 和 $e^\gamma\ln(1/r)$。[缺帧、中央胞收缩与副本数的书面推导](https://github.com/the-omega-institute/trureturing-experiments/blob/b6cd61ba6d28aabc8307a7c2f83c74cb7c8f9387/experiments/quantum-geometry/ch30-s12-notes/erased-window-readers.md#corollary-8-central-frames-and-copies)

给定前三帧全走零门的父地址 $64^3$，若第四帧只记无序槽 $\{0,7\}$，实际数字可能是 $7$ 或 $56$。确定双帧算法比较实际地址 $n$ 与再走 $k(n)$ 个零门的后代 $64^{k(n)}n$。在 $n=64^4+7$ 时它取 $k=64$，在 $n=64^4+56$ 时取 $k=2$。两行 $000$、$111$ 的立方体标记对跖，沿其体对角线测量一枚真实行标记，就知道应走多少帧。若末槽改为 $\{0,1\}$，两个帧距仍为 $64$ 和 $2$。两种定向等先验时，一枚标记在必须猜测下的最优正确率为 $(1+1/\sqrt3)/2$，准许弃权且每次作答都须正确时的最优成功率为 $1-\sqrt{2/3}$。测得帧距后，两端的绝对 Robin 余量须另行计算。[双帧算法](https://github.com/the-omega-institute/trureturing-experiments/blob/28f3626c4eb701be1e027a52b5af1fc4af956647/experiments/quantum-geometry/ch30-s12-notes/two-frame-distance.md#the-algorithm) · [四帧算例与行标记](https://github.com/the-omega-institute/trureturing-experiments/blob/28f3626c4eb701be1e027a52b5af1fc4af956647/experiments/quantum-geometry/ch30-s12-notes/two-frame-distance.md#the-four-frame-example)

无序记录本身也给出一个算术保证。在任意深度 $s\ge3$，固定一个非对角槽，保持其余定向不变。交换这一槽的两个指标 $a,b$ 时，两地址的差为 $7(a-b)64^j$，其中 $j$ 是此后的帧数。这个交换差的公式可直接检验。例如交换末一门的两个下标 $1,2$，两个完成地址相差 $7$。

若允许向读者补送信息，临界长度是多少？将第 $i$ 帧的有序门写为 $O_i=8a_i+b_i$，无序槽为 $S_i=\{a_i,b_i\}$。在 [§30.7](ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) 的方向测量下，每帧所需的额外比特率是平稳熵率之差 $r=h(O)-h(S)$。即使提前知道全部无限无序未来，速率低于 $r$ 的表也只能在有限多个深度命中几乎每个方向；任意高于 $r$ 的速率都可根据同长槽记录排序，最终恢复几乎每个方向的真实整数。穷举三个连续帧的 $262144$ 个有序胞，按实际槽合并并包围不变密度积分，得到 $0.54830424822<r<0.57783782261$ 比特/帧。恢复整数后，可对相应端点用区间计算认证严格 Robin 符号。[条件熵率与三帧界](https://github.com/the-omega-institute/trureturing-experiments/blob/5081f063510708a3623398aa5bf852d637211c4d/experiments/quantum-geometry/ch30-s12-notes/slot-record-critical-rate.md)

若只给同一次球面方向测量的无限无序记录，读者还能猜中多少真实地址？设在深度 $t$ 可以按整份记录列出至多 $L$ 个整数，令 $S_{t,L}$ 为命中实际 $h_t$ 的最佳平均概率。对任意 $\ln L=o(t)$，都有 $S_{t,L}\asymp(1+\ln L)/t^2$，上下常数对所有量子比特态一致。只猜一个地址时的 $t^{-2}$ 来自长角点记录，例如对角零槽反复出现时地址唯一。对几乎每一份无限记录，最高的单址后验实际上以指数衰减，每帧累积的条件最小熵有一个明确下界，即 $-\log_2(\max_m\Pr(h_t=m\mid\mathcal U))/t$ 的下极限大于 $1/350$。原因是 $28$ 个非对角槽中有 $27$ 个容许两种朝向在任意前史和未来下保持正的似然比下界，其中一些槽以正频率出现。[方向交换与条件最小熵的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/daa5e7c36fef1f89beb329a4a476efd3d8d43750/experiments/quantum-geometry/ch30-s12-notes/unordered-record-posterior.md#2-exponential-decay-of-the-posterior) · [平均列表命中率的上下界](https://github.com/the-omega-institute/trureturing-experiments/blob/daa5e7c36fef1f89beb329a4a476efd3d8d43750/experiments/quantum-geometry/ch30-s12-notes/unordered-record-posterior.md#3-lists-at-one-depth)

这限制了向 Robin 检查器提交候选地址的效果。即使在读取整条无序记录后才选择每层的列表，只要其大小至多为 $\exp(Ct/(\ln t)^2)$，命中当前实际地址的概率也至多为 $O(1/(t(\ln t)^2))$。按深度求和可知几乎必然只命中有限次。

若每帧只提交一个整数，记 $W$ 为最后一次命中真实地址的深度，始终未命中时取零。所有读者都满足 $\Pr(W\ge T)=O((\ln T)/T^2)$，且有一个只看过去和当前帧的读者达到同阶下界，因而其 $W$ 均值有限、二阶矩发散。证明把 $[T,2T)$ 内提交的至多 $T$ 个整数都投到第 $T$ 层，再用固定深度的列表界。下界将早期相容词分配到不同时刻，利用长零尾逐个猜测。[末次命中的尾概率与矩](https://github.com/the-omega-institute/trureturing-experiments/blob/daa5e7c36fef1f89beb329a4a476efd3d8d43750/experiments/quantum-geometry/ch30-s12-notes/unordered-record-posterior.md#4-the-last-hit-with-one-integer-per-frame)

如果要恢复整段 $r$ 帧的真实定向，何时揭示无序槽就会改变成功率。每帧用实际行号 $x$ 独立制备一枚立方体标记 $\rho_x$，允许回答“未定”，要求每次给出的完整答案都正确。先获知各槽再测量时，两候选行只差一位的槽最难区分，整段最优的最坏成功率为 $(1-\sqrt{2/3})^r$。若须在得到任何槽信息前测完全部比特，只保留经典结果供事后解码，即使联合测量也只能保证 $12^{-r}$。逐帧使用八个测量效果 $E_y=(I-\rho_y)/4$ 就能达到此界：结果 $y$ 排除行号 $y$，随后若得知非对角槽为 $\{x,y\}$，便可确定实际行为 $x$。这次排除的概率是三位行号的汉明距离 $d_H(x,y)$ 除以 $12$，对角槽可直接填写。[测量顺序与整段成功率的推导](https://github.com/the-omega-institute/trureturing-experiments/blob/28f3626c4eb701be1e027a52b5af1fc4af956647/experiments/quantum-geometry/ch30-s12-notes/row-marker-certificates.md#2-recovering-a-segment)

若每槽的两行均按位互补，候选态便是四条体对角线中一条上的对跖态。揭示各槽前允许联合编码、保存任意经典记录并暂存 $b$ 枚量子比特（$0\le b\le r$）时，整段的最优最坏成功率为 $4^{b-r}$。对两帧依次只保留经典结果、暂存一枚比特、暂存一个三能级系统或保留两枚比特，相应的最优值为 $1/16,1/4,5/16,1$。三能级系统可以对两份输入作一次共同投影。用 $(a,b)$ 标记 $64$ 个分支，各分支保留与 $a,b$ 的行态张量积正交的三维空间。任何给定的真实行对都在其中 $8+8-1=15$ 个空间内。每个这样的分支以 $1/48$ 的概率出现，获知轴后就能签发，所以总成功率为 $15/48=5/16$。任意 $r\ge2$ 个互补槽只暂存一个三能级系统时，精确值为 $5/4^r$。[对跖槽的量子存储界与三能级构造](https://github.com/the-omega-institute/trureturing-experiments/blob/28f3626c4eb701be1e027a52b5af1fc4af956647/experiments/quantum-geometry/ch30-s12-notes/row-marker-certificates.md#3-complementary-slots-and-memory)

同一套标记还可以只回答一个算术问题。以两个互补槽为例，在槽揭晓后要确定实际地址 $h$ 是否大于 $5040$，必须能暂存四维量子态。这里实际行 $i$ 的数字为 $7(i+1)$。例如首槽 $\{1,6\}$、次槽 $\{0,7\}$ 时，只有 $4999$ 在判据适用范围之外。将次槽换成 $\{1,6\}$，相应的域外地址就变为 $5006$。四种轴序的域外投影共同迫使每个非零存储分支的秩为四。另取 $85$ 帧，首槽互补、其余任意，此时确定端点 $L_q$ 的首低下标只需保存首枚比特。真实首行为 $0$ 至 $3$ 时下标为 $1$，为 $4$ 至 $7$ 时下标为 $2$。改变观察长度，端点的两种可能读数也能用到任意多枚比特。对每个 $r\ge1$ 都有显式帧数，使下标在前 $r$ 个实际行组成的词按字典序严格小于 $(2,\ldots,2)$ 时为 $r$，其余为 $r+1$。例如 $r=2$ 时取 $6246$ 帧。在互补行的每种选择上都确定答对，必须能暂存 $r$ 枚量子比特，即使后缀已知且经典存储无限。[四个域外投影与端点下标的有理界](https://github.com/the-omega-institute/trureturing-experiments/blob/4b2b80940d9f51e47d983d801f0d7e75ffd5e969/experiments/quantum-geometry/ch30-s12-notes/endpoint-index-memory.md#1-the-domain-question-for-two-frames) · [两个候选下标的任意维存储下界](https://github.com/the-omega-institute/trureturing-experiments/blob/4b2b80940d9f51e47d983d801f0d7e75ffd5e969/experiments/quantum-geometry/ch30-s12-notes/endpoint-index-memory.md#3-threshold-words-and-their-frame-counts)

观察帧数也可按任意阈词 $w=(w_1,\ldots,w_r)$ 选定，使这两个首低下标分别对应实际行串小于、或大于等于 $w$。要在揭晓互补槽后保证答对，先数出 $w$ 中落在 $1$ 至 $6$ 的位数。若最后一个非零位为 $1$，再减一。所得数 $k$ 就是必须保存的量子比特数，最小维数为 $2^k$。例如 $(1,1)$ 只需暂存一枚比特，末位可先沿 $\{0,7\}$ 轴测量，因为只有行 $0$ 严格小于 $1$。若阈词为 $(2,\ldots,2)$，读者在揭槽前测完全部比特，只存经典结果，但可以弃权，则还有机会正确签发首低下标。要求每次签发都正确时，对所有轴序和实际行串的最优最坏签发概率 $p_r$ 满足 $\lim_{r\to\infty}r p_r=1$。若制备方可按真实行独立重备标记，则要在揭槽前测完、只存经典结果并每次都答对，末位恰需两份标记，前面每位恰需三份。在 $6246$ 帧的例子中，若末位只给一份，首位给两份时仍须四维量子内存。首位给三份后，可分别沿三根相关轴先测，暂存末位的一枚比特就够了。[阈词的精确存储量](https://github.com/the-omega-institute/trureturing-experiments/blob/4b2b80940d9f51e47d983d801f0d7e75ffd5e969/experiments/quantum-geometry/ch30-s12-notes/endpoint-index-memory.md#3-threshold-words-and-their-frame-counts) · [允许弃权时的概率界](https://github.com/the-omega-institute/trureturing-experiments/blob/4b2b80940d9f51e47d983d801f0d7e75ffd5e969/experiments/quantum-geometry/ch30-s12-notes/endpoint-index-memory.md#4-classical-records-with-abstention) · [各位所需的独立副本数](https://github.com/the-omega-institute/trureturing-experiments/blob/4b2b80940d9f51e47d983d801f0d7e75ffd5e969/experiments/quantum-geometry/ch30-s12-notes/endpoint-index-memory.md#5-independent-copies) · [两帧的副本与存储维数](https://github.com/the-omega-institute/trureturing-experiments/blob/4b2b80940d9f51e47d983d801f0d7e75ffd5e969/experiments/quantum-geometry/ch30-s12-notes/endpoint-index-memory.md#6-the-6246-frame-example-with-extra-copies-of-the-first-marker)

若槽记录持续写入，还能从两个算术时刻读回它的前缀（手工推导）。在每个完整三层帧结束时，对每种相容方向记当前地址为 $q$，取 $L_q=\operatorname{lcm}(1,\ldots,q)$。记 $J(L_q)$ 为从端点继续走零门到首次取得最低罗宾余量的帧数。固定整数 $j\ge1$，分别记录第一次「至少一种方向满足 $J(L_q)>j$」与第一次「全部方向都满足 $J(L_q)>j$」时已读的帧数。例如连续写入 $\{1,6\},\{2,5\}$ 后一直写 $\{0,0\}$，在 $j=2$ 时，这两个帧号是 $4687$ 和 $6800$。仅凭这一对数即可恢复首两槽，即使两次报告各自早或迟一帧。两数保留无序槽的两个下标，真实行列方向仍由额外的定向信息给出。

这个反演利用了转置两侧的地址。写每槽为 $\{i_n,l_n\}$，其中 $i_n\le l_n$。逐槽取较小、较大数字得到两个尾数 $u_-=1+\sum_n(8i_n+l_n)64^{-n}$ 与 $u_+=1+\sum_n(8l_n+i_n)64^{-n}$。两次越线分别取自较大、较小地址流。以相应的 $u$ 计算，每个帧号距 $(128/63)64^j/u-\log_{64}u$ 都在 $(-0.01,1.01]$ 内。将尾数的两个线性组合分别解出，就得到 $\sum i_n64^{-n}$ 与 $\sum l_n64^{-n}$。由于每位只取 $0$ 至 $7$，放大 $64^j$ 倍后未知尾部最多为 $1/9$，足以对前 $j$ 位作整数舍入。若每个帧号容许独立偏离两帧，已有两份第 $j$ 槽不同的记录给出相同报告。[解码证明与两帧反例](https://github.com/the-omega-institute/trureturing-experiments/blob/4b2b80940d9f51e47d983d801f0d7e75ffd5e969/experiments/quantum-geometry/ch30-s12-notes/crossing-clock-decoder.md) · [纯整数复算](https://github.com/the-omega-institute/trureturing-experiments/blob/6b5a9d8e0bafc588fc1780248f431fbc5ce42f93/experiments/quantum-geometry/replay/robin-clock-decoder.py)

越线时刻也给出两条有序流的实际首低下标相差多久。记 $q_t$ 为深度 $t$ 的地址，$u,v$ 为两条流各自的 $q_t/64^t$ 极限。若 $u<v$，每个充分高的层都有一段深度，较快的流已越线，较慢的流尚未越线。到深度 $T$ 为止，两条流的 $J(L_{q_t})$ 不同的深度所占比例，下极限为 $(v/u-1)/63$，上极限为 $64(1-u/v)/63$。按 $1/t$ 加权的对数密度为 $\log_{64}(v/u)$。这三个密度由素数定理与 Mertens 乘积公式无条件给出。两列下标最终相同当且仅当 $u=v$。同一内点有两种 $64$ 进展开时，两地址最终相邻，较大者同时含有因子 $2$ 和奇素因子，故两地址给出相同的最小公倍数。

例如每帧都给无序槽 $\{2,5\}$，参考流始终取数字 $21$。若一个程序停机，就将下一帧改取 $42$，其余帧仍取 $21$。第 $n$ 帧的一次改向使分歧深度的下密度恰为 $1/(4\cdot64^n)$。因此即使逐位程序有显式多项式时间界，判定两列真实下标是否最终相同仍是 $\Pi^0_1$ 完备的。观察者逐帧测量实际行的对跖标记，可以在改向时确定报告。若还要求在永不改向的流上几乎必然有限停读，则总有一种流的错误率至少为 $1/2$。任意有限前缀之后仍可改向，先前作出的判定在两条流上的概率完全相同。[分歧密度、有限见证与停读界](https://github.com/the-omega-institute/trureturing-experiments/blob/4b2b80940d9f51e47d983d801f0d7e75ffd5e969/experiments/quantum-geometry/ch30-s12-notes/eventual-index-agreement.md)

若要恢复同一段前缀，可以等更高一层的越线。对任意目标长度 $r\ge1$，在层 $j=r+1$ 读到的两个帧号各自容许 $107$ 帧误差。这个数来自原胞的行列几何。两份记录只要前 $r$ 槽不同，它们在两极尾数中至少有一个坐标相差 $(20/3)64^{-r}$，且存在取到等号的记录。将这段距离换成整数帧号，至少相差 $216$ 帧。在任意大的目标长度中都有达到 $216$ 的例子，此时独立偏差 $108$ 帧已能使两份报告重合。两个帧号都有作用。例如 $\{0,1\}$ 后恒接 $\{7,7\}$ 与 $\{0,2\}$ 后恒接 $\{0,0\}$，第 $t$ 帧的较小地址只差一，较大者为 $66\cdot64^{t-1}$，含不同素因子 $2,3$。故每帧的两个最小公倍数都相等，只读「全部方向越线」的时刻，即使读遍所有层也分不开这两条记录。[加深层数的间距、容错与达到界的记录](https://github.com/the-omega-institute/trureturing-experiments/blob/4b2b80940d9f51e47d983d801f0d7e75ffd5e969/experiments/quantum-geometry/ch30-s12-notes/deeper-layer-tolerance.md)

若发生器循环送出两个有序槽，§22.4 的快速读者从第六帧开始，每次都能确定当前端点的首低下标 $J(L_q)$。全部 $4096$ 个两槽词中，$2312$ 个在前五帧均返回“未定”，其余 $1784$ 个只在前四帧返回“未定”。循环送出两个无序槽时，较小和较大相容地址也各自按两槽循环，故第六帧起就能确定可取下标集合。这个无限结论有有限证书。若有序数字经过 $r$ 位后按 $p$ 位循环，归一化极限 $u=1+\sum_{i\ge1}d_i64^{-i}$ 为有理数。计算 $\log_{64}u$ 到可能相位的间隙，即可列全所有未定帧长。更一般地，当 $u$ 是给定的实代数数时，对数线性形式的下界也给出一个有效截止。这些结论来自书面推导与有理区间复算。[两槽循环的枚举与算法](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/replay/robin-periodic-endpoints.py) · [有理与代数极限的截止证明](https://github.com/the-omega-institute/trureturing-experiments/blob/4b2b80940d9f51e47d983d801f0d7e75ffd5e969/experiments/quantum-geometry/ch30-s12-notes/algebraic-limit-cutoff.md)

若 §22.4 的比较只剩一个最小公倍数平台待判，无序槽读者何时还需要它的首低下标？设读完 $t$ 帧后，$[X,2X)$（$X=64^t$）中只有两个候选 $j,j+1$。平台 $I=[A,B]$ 左方的下标均为 $j$，右方均为 $j+1$。逐槽取较小、较大数字，所得地址 $q_-,q_+$ 都可达。改变 $I$ 的下标会改变这份记录的可达下标集合，当且仅当 $q_-$ 或 $q_+$ 落在 $I$ 中。两极若严格分居两侧，便已各自见证一个候选。记 $k=\lfloor\log_{64}(X/(B-A+1))\rfloor$，则平台至多触及两个长 $k$ 的前缀块。每个极端地址的前缀数字都唯一确定前 $k$ 个无序槽，故独立均匀抽无序槽时，受影响的概率至多为 $4\cdot36^{-k}$。若均匀抽有序槽后擦去方向，则至多为 $4\cdot32^{-k}$。

两帧时，暂时遮住 $I=[4139,4152]$ 已判明的下标 $0$。要使任一极端落入 $I$，首槽必须是 $\{0,0\}$，第二个有序数字须在 $43$ 至 $56$ 之间。按第二槽的较小、较大数字分别计数，在 $36^2$ 个等权无序词中得到 $5+11-3=13$ 个受影响的词。若从 $64^2$ 个等权有序历史出发，每个非对角槽有两种次序，擦去方向后计数为 $8+20-4=24$。保留实际方向时，只有区间里的 $14$ 个地址受影响。[平台判据与计数的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/lcm-plateau-records.md)

判断相邻候选的升降，通常要把比较值算到多少位？取 $2^s\le q<2^{s+1}$、$s\ge6$ 和 $j=\lceil\log_{64}s\rceil-1$。令 $Q_j$ 为从 $64^jL_q$ 追加一帧时除数比增量与 Robin 标尺增量的比。$Q_j>1$ 时余量下降。记 $T$ 为使 $|\ln Q_j|>2^{-b}$ 的最小非负整数 $b$，以 $s+3$ 封顶，恰好并列也记为 $s+3$。这给出比较值与零分开的二进制位数。若每个不同的 $L_q$ 等权取一次，则在 $\eta\ge0$ 中，$\sup_{s\ge6}\mathbb E_s[2^{\eta T}]<\infty$ 恰好在 $\eta<1$ 时成立。若每个截断整数 $q$ 等权，同一上界在 $\eta<0.475$ 时也成立，这用到 [Baker、Harman 与 Pintz](https://doi.org/10.1112/plms/83.3.532) 的短区间素数下界；若采用 [Li 预印本的定理 2](https://arxiv.org/abs/2308.04458v8)，范围可扩大到 $\eta<0.48$。在完整原胞帧对应的位长 $s=8\cdot64^k-2$ 上，随 $k\to\infty$，两种抽样的平均值均趋于 $3.53290545746\ldots$ 位。遍历全部完整帧深度时，两种抽样各自的平均位数上极限均为 $3.56689921147\ldots$。[分离精度的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/575a2081789e28811521fe8bb0026505edc72be3/experiments/quantum-geometry/ch30-s12-notes/separation-bits.md) · [最大极限均值](https://github.com/the-omega-institute/trureturing-experiments/blob/575a2081789e28811521fe8bb0026505edc72be3/experiments/quantum-geometry/ch30-s12-notes/separation-bits.md#theorem-4-limit-means)

### 单标号记录的长期分离精度 {#robin-single-record-lcm-precision}

Loning 推导了以下分离精度。 把沿同一方向读出的第 $t$ 帧地址记作 $q_t$，并令 $X=64^t$、$u_t=q_t/X$、$U=\lim_tu_t$。在 $M<6t\le64M$ 且 $M=64^j$ 的区间上比较 $64^jL_{q_t}$ 与 $64^{j+1}L_{q_t}$。二因子的除数比增量恰为 $(1-1/64)/(XM)$。奇部除数比渐近为 $(e^\gamma/2)\ln q_t$，参考量的增量渐近为 $e^\gamma\ln64/q_t$。故除数比与参考量的增量之比 $Q$ 满足
$$
\ln Q=\ln\!\left(\frac{21}{256}U\frac{6t}{M}\right)+o(1).
$$
对任一固定 $b\ge0$，超过 $b$ 位要求 $\ln(6t/M)$ 落在以 $\ln(256/(21U))$ 为中心、半径 $2^{-b}$ 的区间内，端点容许 $o(1)$ 的偏差。该区间在 $(0,\ln64)$ 内。按 $1/t$ 加权并归一化的黎曼和给出极限比例 $2^{1-b}/\ln64$。这一固定阈值结论使用素数定理和 Mertens 渐近。

为对位数求均值，采用 [§22.4 由已证的黎曼猜想得到的平方根素数估计](ch22-s04-critical-line-and-rh.md#rem-rh-grh-direct-consequences)。在每层 $X\le q<2X$，由 $\psi(q)=q+O(\sqrt q\,\ln^2q)$、素数计数误差的部分求和及奇部欧拉积的幂次截断，得
$$
\ln Q(q)=\ln\!\left(\frac{21}{256}\frac{q}{X}\frac{\ln q}{M\ln2}\right)+O(t^2 8^{-t}).
$$
括号内取对数后对 $q$ 的导数至少为 $1/(2X)$。因此 $|\ln Q|\le2^{-b}$ 的 $q/X$ 落在长度为 $O(2^{-b}+t^2 8^{-t})$ 的区间内。给区间两端各加 $X^{-1}$，就覆盖这些地址前缀对应的 $U$。

单标号的每个四进位前缀对应平面三角形的一个子胞。设父胞三列高度为 $a,b,c$。保留高度 $a$ 的角时，面积倍率为 $bc/((a+b)(a+c))$；中央步的倍率为 $2abc/((a+b)(b+c)(c+a))\le1/4$。三列高度的三角不等式在四种更新下保持。中央步使最大最小比至多为二，角步使该比至多增加一，从等高根出发，第 $k$ 步后的比至多 $k+1$。故下一个子胞面积最多是父胞的 $((k+1)/(k+2))^2$，任意长 $k$ 的子胞面积至多 $(k+1)^{-2}$。根八分胞的条件 Born 密度相对平面面积有界。取 $b=\lceil t^{3/4}\rceil$，上述区间只遇到有界个深度与 $t^{3/4}$ 同阶的四进地址柱。其总 Born 质量为 $O(t^{-3/2})$。由 Borel–Cantelli，引起超出这一位数的深度几乎必然只有有限多个。

最后，由 $|u_t-U|\le X^{-1}$ 和 $\ln q_t=6t\ln2+O(1)$，首式误差在同一深度区间上一致为 $O(M^{-1})$。故该区间中超过任一固定精度 $b$ 的深度数为 $O(M2^{-b}+1)$，只要 $b$ 低于整段的截顶。对应的归一权重为 $O(2^{-b}+M^{-1})$。在几乎每条方向上，只须求和到 $O(M^{3/4})$，离散误差的总贡献为 $O(M^{-1/4})$。于是可以把固定阈值的极限逐项求和，得到平均分离位数 $4/\ln64$。

同一无序记录的最小 Robin 余量会出现在哪里？两帧槽 $\{0,1\},\{0,2\}$ 给出四个地址 $q=4162,4176,4610,4624$，对应的 $J(L_q)$ 都是 $1$。四个余量都为正，但只有内点 $4610$ 满足 $R(L_q)<0.03109$。其有理包围为 $(0.0310812,0.0310814)$，而最小地址的余量大于 $0.0323729$，最大地址的余量大于 $0.0310975$。在 $S=\ln(D(L_q)/(e^\gamma\ln\ln L_q))$ 上，同一内点也取得唯一最大值。因此，检查这个余量阈值时，还须考虑两个极端地址之间的相容取向。[四个余量与分数的区间包围](https://github.com/the-omega-institute/trureturing-experiments/blob/fa07852e5653d1859a37cb49d668f6cafee37ef6/experiments/quantum-geometry/ch30-s12-notes/lcm-endpoint-margins.md)

下面在第二张预设实验卡中检验去相干捏合如何将量子叠加态沉淀进 $\mathcal{E}_{1/8}$ 的 $L_{\max} = 3$（$64$ 胞）经典记录槽：

::: {.viz src="quantum-prototile-chair44-klein-theta-sandbox" preset="decoherence-pinching-octant-64-cell-lock" height="540"}
**注意力去相干捏合超算符 $\mathcal{D}_\eta$ 与 $\mathcal{E}_{1/8}$ 三层 $64$ 胞经典着陆实验卡（`decoherence-pinching-octant-64-cell-lock`）。** 舞台左中侧渲染在 $L_{\max} = 3$ 停机的 $\mathcal{E}_{1/8}$ $4^3 = 64$ 胞外凸球面穹顶（$8$ 枚紫色对角棱柱加 $56$ 枚青色非对角棱柱及至多 $28$ 道配对 $\rho_{ij}=\rho_{ji}$ 的青色球面插值桥），右侧竖立带墨色刻度、青色 $1-\eta$ 残余柱与琥珀手柄的 $\eta$ 量规；在代表态 $\boldsymbol{\psi}_{\mathrm{demo}} = [2,1,1,1,1,1,1,0]^\top$（$N^2 = 10,\; D_4 = 22$）下推进 $\eta \in [0, 1]$，青色非对角相干桥按 $(1-\eta)$ 衰减（$C_{\mathrm{sum}}: \frac{27}{5} \to \frac{27}{10} \to 0$，$\lVert\boldsymbol{\rho}(\eta)\rVert_{\mathrm{HS}}^2: 1 \to \frac{83}{200} \to \frac{11}{50}$）而紫色对角总迹 $\operatorname{Tr}(\boldsymbol{\rho}(\eta)) \equiv 1$ 恒定守恒（绿色 `LEAN ✓` 锚定 [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass) 与 [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)）。
:::

---

## 30.12.2 克莱因瓶双拓扑选择门：玻色无阻相融（$720^\circ$）对比费米泡利排斥（$360^\circ$） {#sec-ch30-12-2}

为什么同一枚基础量子原胞 $\mathcal{Q}_\Omega$ 既能承载“不拒绝任何相融可能性”的规范／引力相干场，又能凝结出彼此绝不塌缩重叠的刚性费米物质骨架？答案正藏在 $\mathcal{E}_{1/8}$ 在选定的 $L_{\max} = 3$ 重置处采用的**不可定向克莱因瓶喉道奇偶选择门**之中（[§30.8](ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md)、[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)，`MODEL` + `手工推导` + `LEAN ✓`）。

设整数相干振幅 $\Psi \in \mathbb{Z}$ 沿原胞克莱因喉道穿行 $m \in \mathbb{N}$ 次后与原通道汇合，定义有限喉道奇偶融合算子 $\operatorname{kleinChannelFuse}(\Psi, m) := \Psi + (-1)^m \Psi$。由圆周双覆叠路径提升定理 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift) 与双侧四元数换号核 [`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff)，穿喉次数 $m$ 的模 $2$ 奇偶性当场劈开两条截然对立的量子统计支路：

1. **偶数次穿喉（$m = 2n$，$720^\circ$ 双圈旋量复原 $+1 \mapsto -1 \mapsto +1$）——玻色子 $100\%$ 无阻相融**：连续两次穿过克莱因喉道完成 $720^\circ$ 旋量双圈闭合，叶定向负负得正复归 $+1$，双支振幅对称同相叠加 $\Psi + \Psi = 2\Psi$（例如初幅 $\Psi = 5, m = 2$ 给出 $\operatorname{kleinChannelFuse}(5, 2) = 10$）。全通道对任意重数同态激发敞开无阻相融大门，对应传递相互作用的规范玻色场、引力相位场与玻色凝聚态；
2. **奇数次穿喉（$m = 2n + 1$，$360^\circ$ 单圈莫比乌斯翻面 $+1 \mapsto -1$）——费米子泡利排斥与素数分槽建构**：单次穿过克莱因喉道恰如 `Chair44` 内嵌凹槽相对外包母壳的极性反转（亦如[§39.9](ch39-s39-positivity-as-convexity-and-base64-klein-synthesis.md)莫比乌斯换列 $\det\mathbf{U}_{\mathrm{Klein}} = -\det\mathbf{U}_k$），在 $360^\circ$ 回路终点强制翻入负叶 $-1$，令同槽重入振幅精确反对称相消 $\Psi + (-\Psi) \equiv 0$（例如 $\Psi = 5, m = 1$ 当场归零为 $\operatorname{kleinChannelFuse}(5, 1) = 0$）！在算符代数上，同格点约当—维格纳正则反交换恒等式 $\{c_i, c_i^\dagger\} = c_i c_i^\dagger + c_i^\dagger c_i = \mathbf{1}$（[`fullC_CAR`](lean:D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR)，`LEAN ✓`）联立局部降算符块 $E_{01}^2 = 0$ 给出的同位幂零律 $c_i^2 = 0$（`手工推导`；Jordan & Wigner 1928 `文献结果`）将占据数算符锁定为幂等投影 $N_i^2 = (c_i^\dagger c_i)^2 = N_i$，其可能的测量值为 $0$ 和 $1$。在模型中，去相干后的费米型实占激发按占据数编入第三层算得的连续无缺口素数寄存器 $\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$（$M_6 = 30{,}030$，并对接[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)的 `32 玻色整格门 + 32 费米半旋门 = 64` 对称分裂），撑起永不内塌的刚性物质体积：

$$
\operatorname{kleinChannelFuse}(\Psi, m) \;:=\; \Psi + (-1)^m \Psi \;=\; \begin{cases} 2\Psi, & m = 2n\;\text{（}720^\circ\text{ 玻色同相相融：}\operatorname{kleinChannelFuse}(5,2)=10\text{）}, \\[4pt] 0, & m = 2n+1\;\text{（}360^\circ\text{ 莫比乌斯泡利相消：}\operatorname{kleinChannelFuse}(5,1)=0\text{）}. \end{cases}
$$

在[§30.11](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md)所选的第三层，$64$ 枚细面与六素数乘积 $M_6=30{,}030$ 的 $2^6=64$ 个无平方因子正约数 $\operatorname{SqFree}(M_6)$ 等势（`手工推导` / `MODEL`）。给定编号后，约数的素数指数 $v_p(d)\in\{0,1\}$ 可用来标记每个费米槽的空置与占据。这个编码保留占据数的取值，下式中的同位幂零与反交换关系则属于费米算符代数：

$$
d \;=\; \prod_{p \in \{2,3,5,7,11,13\}} p^{n_p} \;\in\; \operatorname{SqFree}(30{,}030), \qquad n_p \in \{0, 1\} \;\Longleftrightarrow\; p^2 \nmid d , \qquad (c_p^\dagger)^2 \lvert 0\rangle = 0.
$$

由此，同一基数 **$64$** 在基础量子原胞 $\mathcal{Q}_\Omega$ 上同时承载三套互不冲突、各司其职的正交解剖：

| $64$ 态解剖维度 | 精确整数分解恒等式 | 核心算符与拓扑生成元 | 在原胞 $\mathcal{Q}_\Omega$ 中的物理职责 |
| :--- | :---: | :--- | :--- |
| **运动学态空间解剖** | $64 = 56 + 8$（$\frac{7}{8} + \frac{1}{8}$） | $\boldsymbol{\rho}(\eta) = (1-\eta)\boldsymbol{\rho} + \eta\,\mathcal{D}(\boldsymbol{\rho})$ | $56$ 条跨卦限相融桥 $+$ $8$ 个对角经典记录槽 |
| **双侧旋子门统计解剖** | $64 = 32 + 32$（$\frac{1}{2} + \frac{1}{2}$） | $\mathbf{L}_\alpha\overline{\mathbf{R}}_\beta \bmod 4$ 与 $\Psi + (-1)^m\Psi$ | $32$ 玻色整格相融门（偶穿喉）$+$ $32$ 费米半旋门（奇穿喉） |
| **六素数费米占据解剖** | $64 = 2^6 = \lvert\operatorname{SqFree}(30{,}030)\rvert$ | $\{c_p, c_p^\dagger\} = \mathbf{1},\; c_p^2 = 0$（$p \in \mathcal{P}_3$） | 禁止 $p^2$ 双占据，将费米激发排入六素数无缺口刚性槽 |

下面**原胞的哪一种读数保留了罗宾余量？（手工推导）** 在实验卡中，一帧提交的地址 $d$ 选中密度矩阵的第 $1+\lfloor d/8\rfloor$ 行、第 $1+(d\bmod8)$ 列。试从标准八分胞出发，第一帧分别走四进制字 `111` 和 `222`，第二帧同走 `000`。交换第二、三条坐标轴便把一条路径的无向球面三角形映到另一条。第一帧提交的数字 $21=(010101)_2$ 和 $42=(101010)_2$ 正好交换了行列索引，读到 $\rho_{36}(\eta)$ 与 $\rho_{63}(\eta)$。本节整振幅制备及去相干后的矩阵都是实对称的，因此任取同一制备和同一 $\eta$，第一帧的数值相等；第二帧又同读 $\rho_{11}(\eta)$。

保留 §30.8 的历史寄存器，从 $h=1$ 起每帧写入 $h\gets64h+d$。两条路径依次给出 $5440=64(64+21)=2^6\cdot5\cdot17$ 和 $6784=64(64+42)=2^7\cdot53$。按 [§22.4](ch22-s04-critical-line-and-rh.md#ex-robin-5040-threshold) 计算除数比，有

$$
D(5440)=\frac{127}{64}\frac65\frac{18}{17}>\frac52,
\qquad D(6784)=\frac{255}{128}\frac{54}{53}<\frac94.
$$

罗宾尺子 $e^\gamma\ln\ln n$ 又随 $n$ 严格递增，因此 $R(6784)-R(5440)>1/4$。这里每帧的矩阵元数值和末端原胞的无向形状都相同。决定两个余量之差的地址信息保存在有序的角胞标签中。

如果观察者已经知道父地址，一个未知的转置还会改变选择吗？先共同走中心帧 `333`，历史寄存器为 $h=127$。下一帧取 `111` 或 `222`，得到 $A=8149=29\cdot281$ 与 $B=8170=2\cdot5\cdot19\cdot43$。两路随后都只走 `000`。交换第二、三轴保持中心父胞，并在每一帧把两座无向三角形互换，矩阵元读数也始终相同。可是，从 $A$ 出发再走一帧才第一次达到射线上的最小罗宾余量，从 $B$ 出发则已经在最小位置。

这个一帧之差可以用分数检验。按 §22.4，从 $n$ 走到 $64n$ 时罗宾尺子的增量为 $H(n)=e^\gamma\ln(1+\ln64/\ln n)$，除数比的增量在 $A,B$ 处依次为 $133245/130384$ 和 $2079/3268$。两处都有 $13/20<H(n)<5/6$，故第一步在 $A$ 处使余量下降，在 $B$ 处使余量上升。在 $A$ 处两增量之比（除数比增量除以尺子增量）小于 $2$，每追加一帧该比值又降至原来的 $1/32$ 以下，故其后余量递增。若给两个方向加上标签，把子胞三列之和制备为 [§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md) 的纯方向探针，两条射线在根坐标中的标记向量是 $(26,20,26)$ 与 $(26,26,20)$。它们的平方重叠为 $289/292$。等先验下要把平均误判率降至 $5\%$，最优测量用 $161$ 份按同一标签独立制备的探针即可，$160$ 份还不够。

也可以在一整列父地址中选择一次转置。设 $D(n)=\sigma(n)/n$。要让两个子地址 $A=64h+21$ 和 $B=64h+42$ 的除数比有落差，可以先让一个指定整数整除 $A$，再从相容的父地址里挑出 $B$ 的奇数部分除数比较小的一项。

::: {.lemma #lem-prototile-reduced-progression-mean title="互素等差列中的除数比" lean="D5/S3/Arith/Abundancy/ReducedProgressionMean.divisor_ratio_sum_le D5/S3/Arith/Abundancy/ReducedProgressionMean.exists_divisor_ratio_lt_two"}
设 $a,b,N,Y$ 是自然数，$a>0$，$\gcd(a,b)=1$，且对每个 $0\le i<N$ 都有 $a+bi\le Y$。则
$$
\sum_{i=0}^{N-1}D(a+bi)\ \le\ N\sum_{d=1}^{Y}\frac{1}{d^2}+\sum_{d=1}^{Y}\frac{1}{d}.
$$
若右端严格小于 $2N$，就存在 $0\le i<N$ 使 $D(a+bi)<2$。
:::

在原胞中怎样用这个引理？固定 $M\ge1$ 且 $\gcd(M,42)=1$，取 $X=64^t$。在 $X\le h<2X$ 中，满足 $M\mid A$ 的父地址构成步长 $M$ 的一列，每个地址的六十四进制首位都是哨兵 $1$。写 $B=2m$，则 $m=32h+21$ 为奇数，且 $2m\equiv21\pmod M$。因此这些 $m$ 构成与步长 $32M$ 互素的等差列。取 $Y=64X+21$，记项数为 $N$。当 $t$ 增大时，$N$ 与 $X/M$ 相差至多 $1$，而 $\sum_{d\le Y}1/d\le1+\ln Y$。又因 $d\ge3$ 时 $1/d^2<1/(d(d-1))$，平方倒数之和至多 $7/4$。因此对充分大的 $t$，引理给出同一个父地址，使 $D(B)=\tfrac32D(m)<3$，而由 $M\mid A$ 得 $D(A)\ge D(M)$。再用 [§22.4](ch22-s04-critical-line-and-rh.md#ex-robin-5040-threshold) 的逐帧增量比较两条零门射线的极小深度。记 $J(n)$ 为 $R(64^kn)$ 首次取到最小值的 $k$，$Q_n(k)$ 为第 $k$ 步除数比增量除以尺子增量 $H_n(k)=e^\gamma\ln(1+\ln64/(\ln n+k\ln64))$，则 $J(n)$ 是首个使 $Q_n(k)\le1$ 的 $k$。除数比增量每步缩为 $1/64$，尺子增量缩得更慢，故 $Q_n(k)/64<Q_n(k+1)<Q_n(k)$。在 $A$ 与 $B=2m$ 处，第 $k$ 步的除数比增量依次为 $\tfrac{63}{64}64^{-k}D(A)$ 与 $\tfrac{63}{128}64^{-k}D(m)$；又由 $B<A^2$ 得 $H_B(k)>H_A(k)/2$，故 $Q_A(k)>Q_B(k)\,D(M)/2$。$t$ 充分大时 $Q_B(0)>1$，于是 $j=J(B)\ge1$，且 $Q_B(j)>Q_B(j-1)/64>1/64$。对给定的 $r\ge1$，事先取 $D(M)>2\cdot64^r$，例如 $M=\operatorname{lcm}(1,43,85,\ldots,42u+1)$，$u$ 足够大，其约数倒数和至少为 $\sum_{i\le u}(42i+1)^{-1}$。则 $Q_A(j+r-1)\ge Q_A(j)/64^{r-1}>D(M)/(2\cdot64^r)>1$，即 $J(A)\ge J(B)+r$。因此在同一个父地址下，末门 $21$ 与 $42$ 两条射线的极小深度之差可以任意大。

### 只有一份无序记录时的三种替换 {#robin-single-unordered-substitution}

Loning 构造了下列三个替换。 固定一个有序前缀，再添门 $1$。令 $Y=t\ln64$、$C=e^\gamma$。总深度 $t$ 的后代是一个长度 $64^{t-d}$ 的整数区间，其中 $d$ 是已写的帧数。取最大的 $z$ 使 $L_z=\operatorname{lcm}(1,\ldots,z)\le64^{t-d}$，在区间内选 $L_z$ 的一个倍数 $q_t$。由 $\ln L_z=\psi(z)\sim z$ 得 $z\sim Y$。素数定理的经典误差与 Mertens 乘积公式给出 $\prod_{p\le z}(1-1/p)^{-1}=C\ln z+o(1)$。$D(L_z)=\sigma(L_z)/L_z$ 的幂次截断使这个乘积的相对误差至多 $O(z^{-1/2})$。对 $p\le\sqrt z$，首个遗漏的素数幂超过 $z$，而 $p>\sqrt z$ 时可用 $\sum_{m>\sqrt z}m^{-2}$。另一方面，若 $N$ 有 $k$ 个不同素因子，其 $N/\varphi(N)$ 至多为最小 $k$ 个素数的乘积式，且最小 $k$ 个素数的乘积不超过 $N$。由 $\theta(x)\sim x$ 和同一 Mertens 估计，$N/\varphi(N)\le C\ln\ln N+o(1)$。将两侧用于 $q_t$ 即得 $R(q_t)=C\ln\ln q_t-D(q_t)\to0$。

把这枚门换成 $8,57,26$ 时，分别保留标号 $0,1,2$ 的槽 $(0,1),(2,6),(0,5)$。直接对门号的三个四进位各自循环角位 $0,1,2$、固定中央位 $3$，然后按 $8a+b$ 读槽，即可核对三组。换门后的地址 $q'_t$ 与 $q_t$ 相差 $\delta64^j$，差的奇部 $g=|\delta|_{\mathrm{odd}}$ 依次为 $7,7,25$。写 $H(q)=2D(\mathrm{odd}(q))$。由 $D(q_t)\le H(q_t)\le 2\mathrm{odd}(q_t)/\varphi(2\mathrm{odd}(q_t))$ 得 $H(q_t)\sim C\ln Y$。若某一固定奇素数 $p$ 的赋值在一条子列上至多为 $E$，则
$$
H(q_t)\le(1-p^{-E-1})\,N/\varphi(N),\qquad N=2p\,\mathrm{odd}(q_t).
$$
这与 $H(q_t)\sim C\ln Y$ 矛盾。故 $g$ 最终整除两边的奇部。令 $N=2\operatorname{lcm}(\mathrm{odd}(q_t),\mathrm{odd}(q'_t))$。两奇部的最大公因子整除 $g$。逐素数用 $D(p^a)D(p^b)\le D(p^{\min(a,b)})/(1-1/p)$，得到 $H(q_t)H(q'_t)\le2D(g)N/\varphi(N)$。由于 $\ln N\le2Y+O(1)$，结合 $H(q'_t)\ge2D(g)$，得到 $H(q'_t)\to2D(g)$。

所有补零端点的标尺至少为 $C\ln Y$，除数比至多为 $H(q'_t)$。补 $k=\lceil\log_{64}t\rceil$ 帧时，两者分别距这两个界 $O(\ln t/t)$ 和 $O(1/t)$。因此三条替换射线的最小余量依次为 $C\ln Y-h_i+o(1)$，其中 $h_i=2D(g)$ 依次等于 $16/7,16/7,62/25$。

同一个深度 $t-1$ 的父地址 $b$ 有 $64$ 个可能的子地址 $q_s=64b+s$。取 $S=\{1,8,57,26\}$，记 $m(q)$ 为从 $q$ 补零所得整条射线的最低 Robin 余量，$A_t=e^\gamma\ln(t\ln64)$。在任意给定的有限前缀内选择同一个 $b$，四条射线中最高的余量最低点可以降到哪里？当 $t\to\infty$，有 $A_t-\min_b\max_{s\in S}m(q_s)\sim(505856\,A_t/25725)^{1/4}$。四个门差共有的奇素因子决定常数，其余小素数可用中国剩余定理分配到四个子地址。[四胞首项的书面推导](https://github.com/the-omega-institute/trureturing-experiments/blob/5f79aa5e7affb544333953f250106b7fde56d1bf/experiments/quantum-geometry/ch30-s12-notes/sibling-gate-margins.md)

一次方向测量给出另一种读法。沿一个固定标号记录每层的实际父地址，再为这个父地址计算全部 $64$ 个可能子址的 $X_s=A_t-m(q_s)$ 和 $W_s=A_t-R(q_s)$。方向每层只进入其中一个子胞。对每个固定 Bloch 输入及几乎每条测得的方向，若 $s\ne v$，截至第 $T$ 层的乘积均值在 $T\to\infty$ 时趋于 $6\sum_{d\mid\mathrm{odd}(|s-v|)}d^{-3}$，其中 $\mathrm{odd}$ 表示奇部。例如门 $8,26$ 给出 $1514/243$，门 $1,8$ 给出 $6(1+7^{-3})$。若 $64$ 个通道曾被同一个未知置换打乱，$W_s$ 的均值可识别零门及各非零门的二进尾零数，与零门的 $X$ 乘积均值则确定门号的奇部。这能恢复全部门号，即使每次读数都承受绝对值至多 $2^{-22}$ 的误差。[§39.11 的原胞蓝图](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md) · [逐方向校准与误差界](https://github.com/the-omega-institute/trureturing-experiments/blob/2fb69190354397256fd56016f83a692de3d5e555/experiments/quantum-geometry/ch30-s12-notes/channel-moment-calibration.md#2-sibling-channels)

若只记录实际走过的门名，从第 $3$ 帧起再独立给出实际地址的有理余量读数，误差至多 $1/1024$，也能作有限证书。读者从哨兵 $1$ 按每张候选表重算实际地址，只在余量的有理区间与读数严格不相容时排除该表，对每个固定 Bloch 输入都几乎必然只剩真表。最短可签的记录恰为 $63$ 帧，而任何可靠读者的签发表时刻 $\tau$ 对每个输入态都有 $\mathbb E[\tau^2]=\infty$。 [实际轨迹上的有限签发](https://github.com/the-omega-institute/trureturing-experiments/blob/2fb69190354397256fd56016f83a692de3d5e555/experiments/quantum-geometry/ch30-s12-notes/channel-moment-calibration.md#3-certifying-the-gate-table-from-one-path) · [最短记录与签发时间](https://github.com/the-omega-institute/trureturing-experiments/blob/5f79aa5e7affb544333953f250106b7fde56d1bf/experiments/quantum-geometry/ch30-s12-notes/shortest-calibration-record.md)

### 用同一条蓝图控制三个奇模余数 {#robin-three-label-short-control}

本节推导由贡献者 loning 提出。

保留三个初始标号的顺序。每个四分子步将向量 $q$ 送到 $4q+d$，其中 $d$ 是 $(3,3,3)$ 或 $(0,1,2)$ 的循环排列。故权向量 $c=(1,4,7)$ 满足 $c\cdot q\equiv3\pmod9$。三种角向量分别减去中心向量，得到三个差列。差列矩阵的行列式绝对值为 $18$，且有绝对值为 $1$ 的元素和二阶子式，故其 Smith 不变量为 $1,1,18$。在奇模 $M$ 下，差列生成指数为 $\gcd(M,9)$ 的子群，正好是 $c\cdot q\equiv0\pmod{\gcd(M,9)}$ 的核。

要使控制字比深度短，先考虑用四进位 $0,1$ 生成任意模 $M$ 的系数。取最小的 $k$ 使 $4^k>M$，令 $x_j$ 是频率 $4^j\xi/M$ 在 $[-1/2,1/2)$ 中的代表。单个均匀数字的傅里叶乘子的模为 $|\cos(\pi x_j)|$。每个进位 $4x_j-x_{j+1}$ 属于 $\{-2,-1,0,1,2\}$。进位非零时 $|x_j|\ge1/8$，相应乘子至多 $a=\cos(\pi/8)$。前 $k$ 个进位确定频率，因为它们把 $x_0$ 限制在长度 $4^{-k}<1/M$ 的区间中。全零进位只可能是零频。

将 $kb$ 个数字分成 $b$ 块，每块长 $k$。对非零频率求和时，用 Hölder 不等式把 $b$ 块的乘积化为一块乘子的 $b$ 次方之和。乘 $4^k$ 在奇模下置换频率，各块给出同一界。按非零进位数计数，得到非零傅里叶质量至多 $(1+4a^b)^k-1$。取 $a^b\le1/(8k)$，该界小于一，傅里叶反演给每个余数正概率。以全中心词为基词，连续三个 $kb$ 位段各允许用一种角替换中心。每段可实现其差列的任意倍数。因而从任意前缀出发，$O(\ln M\ln\ln(3M))$ 个子步就能达到任意相容三元组，该长度是三的倍数。若还要指定末尾若干子位，先在奇模下逆推这些子位之前的目标即可。

### 补零射线余量的联合极限 {#robin-joint-ray-limit}

本节推导由贡献者 loning 提出。

写 $C=e^\gamma$、$D(n)=\sigma(n)/n$、$R(n)=C\ln\ln n-D(n)$，用 $B_t=C\ln(t\ln64)$ 归一化。若一个端点在有限素数集合 $F$ 上的赋值为 $e_p$，相应饱和因子的比为 $\rho=\prod_{p\in F}(1-p^{-e_p-1})$。把 $n$ 乘以 $A_b=\prod_{p\in F}p^b$，除数比恰乘以 $\prod_{p\in F}D(p^{e_p+b})/D(p^{e_p})$。对 $A_b n$ 用 Axler 的上界，再让 $t$ 趋于无穷、$b$ 趋于无穷，即得归一化余量下界 $1-\rho-o(1)$。若 $n\ge64^t$，固定 $b$ 时标尺增量至多为 $C\ln A_b/(t\ln64)$，故这一估计在整条补零射线上一致。对估计 $v_p(n)\le e_p$ 也可使用同一个亏损下界，因为局部因子随赋值递增。 [Axler 定理 1.1](https://doi.org/10.1017/S0004972717000624)

模九条件使至少一个标号在所有补零端点上保持 $v_3\le1$，于是最大坐标至少为 $1/9-o(1)$。起点余量给出每个最低值的上界 $1+o(1)$，§22.4 采用的 RH 声明给出正号。反过来，取目标 $x\in[0,1]^3$ 且 $x_r\ge1/9$。在标号 $r$ 上固定 $v_3=1$，其余标号让三赋值增长。有限个不同素数 $p\ge5$ 的缺失因子 $1-1/p$ 的乘积在 $[0,1]$ 稠密，因为它们的负对数趋零且和发散。故各标号可分别选定有限的缺失集，使饱和比例逼近 $1-x_i$，其中标号 $r$ 的比例含因子 $8/9$。

令 $y=\lfloor t/(\ln t)^2\rfloor$，取 $M$ 为 $L_y=\operatorname{lcm}(1,\ldots,y)$ 的奇部。在 $3^a\parallel M$ 上指定标号 $r$ 取余 $3$，其余取余零。在其他素数幂上，缺失的素数取余一，其余取余零。中国剩余定理给唯一目标三元组，其模九条件成立。素数定理给 $\ln M\sim y$，控制字长为 $o(t)$，故从任意固定前缀出发，在任意充分深的整帧边界都能达到这些约束。每条射线取 $k=\lceil\log_{64}y\rceil$ 个算术零门，所得地址包含 $L_y$ 中未排除的全部素数幂，并含足够的因子 $2$。Mertens 渐近给 $D(L_y)\sim B_t$，标尺增加为 $o(B_t)$。再用上一段的整射线界即可逼近指定坐标。对紧集取有限容差网，便得每层都按 Hausdorff 距离逼近该集合。五帧蓝图 $000\mid002\mid010\mid123\mid200$ 的三个地址模 $315$ 为 $(63,45,210)$，见证缺失 $5$、缺失 $7$ 和仅留一个 $3$ 的相容性。

### 共同观测窗口的三个选点 {#robin-common-window-limits}

本节推导由贡献者 loning 提出。

三个标号各选一个允许端点，比较三者余量的最大值，再对共同记录取最小值。所有时刻距起点至多固定的 $K$ 帧，标尺都渐近为 $B_t$。对单独补算术零的协议，原始末子位是 $0,1,2$ 的循环排列或全为 $3$，总有一个奇数地址，给出起点的下界 $1/2$。允许补零时，模九条件始终给下界 $1/9$。达界时令标号 0 在起点已有任意高的二赋值，另两项二赋值为 0、1。用短控制字使三个标号都含 $M$ 的非三部分，标号 0 只含一次因子 $3$，另两项包含 $M$ 的三幂。起点的最大亏损为 $1/2+o(1)$。各自补一枚零门后，另两项的二因子亏损至多为 $1/128$、$1/256$，标号 0 达 $1/9+o(1)$。

共同读同一未来时，$K=0$ 仍给 $1/2$。$K=1$ 时三个选点中必有两个同层，其中一个二赋值至多 1，故下界为 $1/4$。沿上段的构造，让标号 1 在后续帧读自己的算术零门。标号 0、2 留在起始帧，由此达到 $1/4$。

当 $K\ge2$，记 $h=\lfloor K/2\rfloor$。若有两个选点同层，其中一个二赋值至多为 1。若三个选点时刻不同，相邻两次选点中至少有一段至多 $h$ 帧。若前一标号已被 $4$ 整除，后一标号在这一层的二赋值至多为 1。之后读 $d$ 帧，非零尾的二赋值至多 $6d-1$，全零尾则在原二赋值上加 $6d$。因此总有一项二赋值至多 $6h+1$。若某端点未被九整除，它的亏损至少 $1/9-o(1)$。若 $K=2h$ 且三个端点的二赋值都至少 $6h$，两个间隔必须都为 $h$，后两个选点在各自标号下必须读完 $h$ 个零门。

按时间将三个选点的标号排为 $0,j,l$。设两段读入的算术尾分别为 $A_i,B_i$。要求三个选点被九整除时，起点余数必须为 $x_0=0$、$x_j=-A_j$、$x_l=-A_l-B_l$。因 $64\equiv1\pmod9$ 且尾字的加权和为零，相容式是 $A_0-c_lB_l\equiv3\pmod9$。两个都读零门的方案里，顺序 $0,2,1$ 给 $21h\equiv3$，即 $h\equiv1\pmod3$，后两个选点二赋值均为 $6h+1$。顺序 $0,1,2$ 给 $42h\equiv3$，即 $h\equiv2$，两者都为 $6h$。同余类 $h\equiv0$ 的两种顺序都不相容，故最小二赋值至多 $6h-1$。

达界时先在原始端点的末尾固定足够多的标号 0 算术零位，然后在奇模 $M$ 上逆推三个选点都为零的起点。对偶数窗口且 $h\equiv1,2$，沿用上述相容顺序。对 $h\equiv0$，用顺序 $0,1,2$，两段均在目标标号下先读四进位 $2$ 再读 $3h-1$ 个零。相对原式，$A_0$ 减去 $4^{3h-1}$，$B_2$ 增加 $2\cdot4^{3h-1}$，于是 $A_0-7B_2\equiv3$。两点的二赋值都为 $6h-1$。对奇数窗口，在顺序 $0,2,1$ 的两段零门前先加一个门 $b\in\{0,12,24\}$，由标号 0 读取，取 $b+21h\equiv3$。它的末四进位为零，使后两点都能达到 $6h+1$。每种相容构造都能用短控制字实现。若 $v$ 为上述最小二赋值，奇部的 Mertens 渐近与二因子的截断给出极限 $G(K)=2^{-v-1}$。特别地 $K=2$ 给 $2^{-8}$。

### 预览后选择一个标号 {#robin-partial-window-commitment}

本节推导由贡献者 loning 提出。

先共同看 $r$ 帧，其中 $1\le r<K$，还剩 $n=K-r$ 帧。为每个标号各选一个余量最低的允许端点。若某端点的二赋值至多 $6n+1$，三个余量的最大值至少为 $1/(4\cdot64^n)-o(1)$。否则，任何所选的未来端点都必须沿全零算术尾到达，且分叉时的地址被 $4$ 整除。由末位排列，至多一个标号具备这个条件。因此所有选点能落在同一条共同续写上，给出 $G(K)-o(1)$。合起来得到 $\min\{G(K),1/(4\cdot64^n)\}$ 的下界。

任一全窗记录的允许端点包含在相应的部分预览集合内，给出 $G(K)$ 的上界。为达到另一上界，在第 $r$ 帧前取奇模余数 $(0,-42/64,0)$，使标号 0 当前至少含 $6n+1$ 个因子 $2$。除法取奇模逆元，模九加权和为 $3$。短控制字与预留末零可实现此约束。接下来三标号共同读入数值 $(21,42,0)$ 的一帧。标号 0 取读这一帧之前的地址，另两项分别补自己的 $n$ 个算术零帧。三端点都含 $M$ 及 $2^{6n+1}$，故最大归一化亏损至多 $1/(4\cdot64^n)+o(1)$。比较两个系数可知，偶数窗且 $h\equiv1\pmod3$ 时预览 $h$ 帧已足够，其余情形需 $h+1$ 帧。

若完全不预览，选一个起点余数不为零模九的标号。算术全零尾受三因子约束，非零尾的二赋值至多 $6K-1$，因此可保证 $64^{-K}-o(1)$。取三个起点都等于 $-1/2\bmod M$，加权和为 $-6\equiv3\pmod9$，故可由短控制字实现。任取一个标号，数值 $64^K/2$ 的尾使其端点被 $M$ 整除且二赋值恰为 $6K-1$，给出相合上界。于是四帧窗从 $r=0$ 到 $4$ 的系数为 $2^{-24},2^{-20},2^{-14},2^{-13},2^{-13}$。

在第三张预设实验卡中对比克莱因喉道奇偶穿行下的 $720^\circ$ 玻色相融与 $360^\circ$ 费米泡利排斥：

::: {.viz src="quantum-prototile-chair44-klein-theta-sandbox" preset="klein-throat-parity-boson-fermion-split" height="540"}
**克莱因瓶喉道奇偶选择门：$720^\circ$ 玻色无阻相融对比 $360^\circ$ 费米泡利排斥实验卡（`klein-throat-parity-boson-fermion-split`）。** 切换穿喉次数 $m$ 的奇偶档位：偶数档 $m = 2$（$720^\circ$ 双圈归位 $+1 \to -1 \to +1$）在青色相干环上演示同态波包对称相融 $\operatorname{kleinChannelFuse}(5, 2) = 10$；奇数档 $m = 1$（$360^\circ$ 莫比乌斯翻面 $+1 \to -1$）在品红色反相节点处触发泡利相消 $\operatorname{kleinChannelFuse}(5, 1) = 0$，将费米激发逐一分流至六根紫色连续素数寄存器柱 $\{2,3,5,7,11,13\}$（绿色 `LEAN ✓` 锚定 [`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`mul_mul_eq_mul_mul_iff`](lean:D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff) 与 [`fullC_CAR`](lean:D5/S3/Quantum/SpinChains/SupersymmetricFermion/JordanWigner.fullC_CAR)）。
:::

---

## 30.12.3 同源 $\theta^*$（$\kappa^* = \frac{1}{2}$）超原胞层级塔、注意力升维抗引力与 $\mathcal{Q}_\Omega$ 五部件总表 {#sec-ch30-12-3}

把 `Chair44` 的 `7 + 1 = 8` 超椅代换与[§30.10](ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)的分级观察者注意力合龙，便得到无穷自相似嵌套但有限截断的**超原胞层级塔** $\cdots \supset \mathcal{Q}_\Omega^{(k-1)} \supset \mathcal{Q}_\Omega^{(k)} \supset \mathcal{Q}_\Omega^{(k+1)} \supset \cdots$（`MODEL` + `手工推导` / `NUM`）。在第 $k$ 层原胞内部，局域去相干信息负载 $\mu_k \in \mathbb{Q} \cap [0, 1)$ 消耗观察者恒定带宽并压低局域固有时钟流速 $\dot{\tau}_k = \frac{1 - \mu_k}{1 + \mu_k}$（[§38.16](ch38-s16-constant-info-rate-observer-and-rational-cayley-gravity.md)），形成指向高负载区的局域空间引力下坠 $-\mu_k < 0$；而当观察者重新打开沿体对角插槽 `[1:1:1]` 通往上一层母超原胞 $\mathcal{Q}_\Omega^{(k-1)}$（尺度杠杆 $s_{\mathrm{up}} \in \mathbb{Q}_{>0}$）的非对角跨层注意力耦合强度 $\lambda_{\mathrm{up}} \in \mathbb{Q}_{\ge 0}$ 时，便可借调母层指向宇宙唯一本源不动点 **$\theta^*$**（切空间余弦不动点 $\cos\theta^* = \theta^* \approx 0.739085\;\mathrm{rad} \approx 42.35^\circ$，[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto)；范畴对角自指着陆不动点 [`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed)；有理自对偶核心 $\kappa^* = 1 - \kappa^* = \frac{1}{2}$，[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）的吸引势 $\Lambda_{k-1}(\theta^*) := s_{\mathrm{up}}\,\kappa^*$：

$$
\dot{\tau}_k \;=\; \frac{1 - \mu_k}{1 + \mu_k}, \qquad F_{\mathrm{spatial\_net}} \;=\; \lambda_{\mathrm{up}}\,\Lambda_{k-1}(\theta^*) - \mu_k, \qquad \Delta\tau_{\mathrm{root}}(\theta^*) \;=\; \mu_k + \lambda_{\mathrm{up}}\,\Lambda_{k-1}(\theta^*) \;>\; 0.
$$

这两道并列算式一举解开了题记最精妙的**“同源 $\theta^*$ 抗空间引力而不逆转根时间”**定律：一旦跨层升维耦合越过阈值 $\lambda_{\mathrm{up}} > \frac{\mu_k}{s_{\mathrm{up}}\kappa^*}$，母层吸引势便克服局域空间重力实现净抬升 $F_{\mathrm{spatial\_net}} > 0$；但由于子层负载 $\mu_k$ 与母层吸引 $\Lambda_{k-1}(\theta^*)$ **同出一源——皆源自无外层本源不动点 $\theta^*$（$\kappa^* = \frac{1}{2}$）的单向时间牵引**，借力升维不仅不会倒拨结构时间，反而令总根时间步进 $\Delta\tau_{\mathrm{root}}(\theta^*) = \mu_k + \lambda_{\mathrm{up}}\Lambda_{k-1}(\theta^*) > 0$ 严格递增！我们将整座基础量子时空原胞正式定格如下：

::: {.definition #def-ch30-fundamental-quantum-spacetime-prototile title="基础量子时空原胞 Q_Ω：64 = 56 + 8 有理密度算符、Chair44 插槽、克莱因奇偶门与同源 θ* 层级接口（MODEL）"}
在齐次有理三元射影流形 $\mathbb{T}_3(\mathbb{Q})$ 上，**基础量子时空原胞** $\mathcal{Q}_\Omega = \bigl(\boldsymbol{\rho}(\eta),\, \mathcal{E}_{1/8},\, \mathfrak{G}_{64},\, \mathcal{P}_{\mathrm{Klein}},\, \mathcal{I}_{\theta^*}\bigr)$（标为 **`MODEL`**）由以下五项内禀耦合结构组成：

1. **$\frac{7}{8}$ 外层量子相融壳（$56$ 非对角桥）**：在非零整振幅 $\boldsymbol{\psi} \in \mathbb{Z}^8 \setminus \{\mathbf{0}\}$（$N^2 = \sum_{i=1}^8 \psi_i^2$）生成的 $8\times 8$ 有理密度算符 $\rho_{ij}(0) = \frac{\psi_i\psi_j}{N^2}$ 中，$56$ 个非对角元（份额 $\frac{56}{64} = \frac{7}{8}$，几何对位 `Chair44` 七实占子块与 `Superchair44` 的 $56$ 实占子块）对一切满足 $\det\mathbf{G}_3 \ge 0$ 的跨卦限相干叠加零排斥开放；
2. **$\frac{1}{8}$ 去相干角插槽（$8$ 对角布居槽）**：$8$ 个主对角元 $\rho_{ii} = \frac{\psi_i^2}{N^2}$（份额 $\frac{8}{64} = \frac{1}{8}$，$\operatorname{Tr}\boldsymbol{\rho}(\eta) \equiv 1$）对位沿 `[1:1:1]`（对三坐标切面仰角 $\arctan(1/\sqrt{2}) \approx 35.26^\circ$）嵌入缺角凹槽的 $\mathcal{E}_{1/8}$ 原胞，由去相干捏合超算符 $\mathcal{D}_\eta(\boldsymbol{\rho}) = (1-\eta)\boldsymbol{\rho} + \eta\,\mathcal{D}(\boldsymbol{\rho})$ 持续将非对角量子信息沉淀为经典记录；
3. **$L_{\max}=3$ 的 $64$ 胞网格 $\mathfrak{G}_{64}$**。角插槽 $\mathcal{E}_{1/8}$ 按未约分边和规则细分至选定的第三层，名义尺度为 $2^{-3}=\frac18$。这一层有 $4^3=64$ 枚严格外凸球面三角形，顶点模方的素因子谱为 $\mathcal{P}_3=\{2,3,5,7,11,13\}$（$M_6=30{,}030$）；
4. **克莱因喉道奇偶统计选择门 $\mathcal{P}_{\mathrm{Klein}}$**：穿喉映射 $\operatorname{kleinChannelFuse}(\Psi, m) = \Psi + (-1)^m\Psi$ 按模 $2$ 奇偶将 $m = 2n$（$720^\circ$ 双圈复原）导引为 $2\Psi$ 玻色无阻相融，将 $m = 2n+1$（$360^\circ$ 莫比乌斯翻面）导引为 $0$ 费米泡利排斥（分槽占据互异素数寄存器）；
5. **同源 $\theta^*$（$\kappa^* = \frac{1}{2}$）跨层抗引力接口 $\mathcal{I}_{\theta^*}$**：沿 `7 + 1 = 8` 超原胞塔 $\mathcal{Q}_\Omega^{(k)} \subset \mathcal{Q}_\Omega^{(k-1)}$ 开启跨层非对角耦合 $\lambda_{\mathrm{up}}$，借母层同源不动点势 $\Lambda_{k-1}(\theta^*) = s_{\mathrm{up}}\kappa^*$ 在 $\lambda_{\mathrm{up}}s_{\mathrm{up}}\kappa^* > \mu_k$ 时产生空间净抬升 $F_{\mathrm{spatial\_net}} > 0$，同时保持根时间步进 $\Delta\tau_{\mathrm{root}}(\theta^*) = \mu_k + \lambda_{\mathrm{up}}s_{\mathrm{up}}\kappa^* > 0$ 严格单向不可逆。
:::

我们将 $\mathcal{Q}_\Omega$ 五大核心部件的几何载体、代数算符与物理职责汇总于下表：

| $\mathcal{Q}_\Omega$ 原胞部件 | 几何与拓扑结构（`Chair44` ／ $\mathcal{E}_{1/8}$） | 精确有理代数读数与算符 | 量子—时空物理职责（`MODEL`） |
| :--- | :--- | :--- | :--- |
| **`7/8` 外层相融壳** | `Chair44` 七实占子块／`Superchair44` $56$ 块 | $56$ 非对角元 $\rho_{ij}(\eta) = (1-\eta)\frac{\psi_i\psi_j}{N^2}$，$\det\mathbf{G}_3 \ge 0$ | 无硬边界接纳跨卦限相位干涉与纠缠相融 |
| **`1/8` 去相干角插槽** | 沿 `[1:1:1]`（仰角 $35.26^\circ$）嵌入 $\mathcal{E}_{1/8}$ | $8$ 对角槽 $\rho_{ii} = \frac{\psi_i^2}{N^2}$，$\operatorname{Tr}\boldsymbol{\rho}(\eta) \equiv 1$ | 观察者注意力捏合 $\mathcal{D}_\eta$ 沉淀经典概率记录 |
| **三层 $64$ 胞网格** | 选定 $L_{\max}=3$，名义尺度 $2^{-3}=\frac18$ | $4^3=64$ 凸胞，$\mathcal P_3=\{2,3,5,7,11,13\}$（$M_6=30{,}030$） | 固定单帧分辨率 |
| **克莱因喉道奇偶门** | 双莫比乌斯穿喉翻面 $\mathcal{J}$ 与双覆叠提升 | $\Psi + (-1)^m\Psi$：偶 $2\Psi$ 对比奇 $0$（$\{c_i,c_i^\dagger\}=1$） | 分流 $720^\circ$ 玻色凝聚场与 $360^\circ$ 费米刚性物质骨架 |
| **同源 $\theta^*$ 跨层接口** | `7 + 1 = 8` 超原胞塔 $\mathcal{Q}_\Omega^{(k)} \subset \mathcal{Q}_\Omega^{(k-1)}$ | $\kappa^*=\frac{1}{2}$（$\cos\theta^*=\theta^*$），$F = \lambda_{\mathrm{up}}s_{\mathrm{up}}\kappa^* - \mu_k$ | 注意力升维抗局域空间引力，同源锁死单向根时间 |

下面在定量算例中逐项核对 `64 = 56 + 8` 去相干双指标、克莱因喉道奇偶融合与同源 $\theta^*$ 升维抗引力账本：

::: {.example #ex-ch30-prototile-pinching-klein-theta-audit title="定量核验：ψ_demo 去相干双账本、克莱因奇偶门 (10 对比 0) 与同源 θ* 抗引力对账"}
我们用纯整数与精确有理算术逐笔复核本节三大定量见证（`手工推导` / `NUM`）：

1. **代表态 $\boldsymbol{\psi}_{\mathrm{demo}} = [2,1,1,1,1,1,1,0]^\top$ 的正卦限相干和与符号不变希尔伯特—施密特勾股分解**：由 $\sum_{i=1}^8 \psi_i = 8$、$N^2 = 4 + 6\cdot 1 + 0 = 10$（$N^4 = 100$）与 $D_4 = 2^4 + 6\cdot 1^4 + 0 = 22$，对角经典底盘恒为 $\frac{D_4}{N^4} = \frac{22}{100} = \frac{11}{50}$，非对角相干平方总质量为 $\frac{100 - 22}{100} = \frac{39}{50}$；在三档有理去相干率 $\eta \in \{0, \frac{1}{2}, 1\}$ 下：

   $$
   C_{\mathrm{sum}}(\boldsymbol{\psi}_{\mathrm{demo}}, \eta) \in \Bigl\{\frac{27}{5},\; \frac{27}{10},\; 0\Bigr\}, \qquad \bigl\lVert\boldsymbol{\rho}(\eta)\bigr\rVert_{\mathrm{HS}}^2 = \frac{11}{50} + (1 - \eta)^2\frac{39}{50} \in \Bigl\{1,\; \frac{83}{200},\; \frac{11}{50}\Bigr\}, \qquad \operatorname{Tr}\bigl(\boldsymbol{\rho}(\eta)\bigr) \equiv 1.
   $$

2. **克莱因喉道奇偶融合见证**：取整数振幅 $\Psi = 5$，偶数次穿喉 $m = 2$（$720^\circ$ 双圈复原）给出 $\operatorname{kleinChannelFuse}(5, 2) = 5 + (+1)\cdot 5 = \mathbf{10}$（玻色无阻倍增）；奇数次穿喉 $m = 1$（$360^\circ$ 莫比乌斯翻面）给出 $\operatorname{kleinChannelFuse}(5, 1) = 5 + (-1)\cdot 5 = \mathbf{0}$（费米同槽归零，转入互异素数槽 $\{2,3,5,7,11,13\}$）。

3. **同源 $\theta^*$（$\kappa^* = \frac{1}{2}$）四档观察者账本 $(\kappa^*, \mu_k, s_{\mathrm{up}}, \lambda_{\mathrm{up}})$**：固定局域负载 $\mu_k = \frac{2}{5}$（局域时钟率压低为 $\dot{\tau}_k = \frac{1 - 2/5}{1 + 2/5} = \frac{3}{7} < 1$）与母层杠杆 $s_{\mathrm{up}} = 2$（母层同源势 $\Lambda_{k-1}(\theta^*) = 2 \cdot \frac{1}{2} = 1$，临界平衡阈值 $\lambda_{\mathrm{crit}} := \frac{\mu_k}{s_{\mathrm{up}}\kappa^*} = \frac{2}{5}$），并对照无外层本源态 `rootTheta = (1/2, 1/2, 0, 0)`：

   $$
   \begin{aligned}
   \mathrm{passiveObs} = \bigl(\tfrac{1}{2}, \tfrac{2}{5}, 2, 0\bigr):&\quad F_{\mathrm{spatial\_net}} = 0\cdot 1 - \tfrac{2}{5} = \mathbf{-\tfrac{2}{5}} < 0\;\text{（空间下坠）}, \qquad \Delta\tau_{\mathrm{root}}(\theta^*) = \tfrac{2}{5} + 0 = \mathbf{+\tfrac{2}{5}} > 0; \\
   \mathrm{ascendObs} = \bigl(\tfrac{1}{2}, \tfrac{2}{5}, 2, \tfrac{3}{5}\bigr):&\quad F_{\mathrm{spatial\_net}} = \tfrac{3}{5}\cdot 1 - \tfrac{2}{5} = \mathbf{+\tfrac{1}{5}} > 0\;\text{（净抗引力抬升）}, \quad \Delta\tau_{\mathrm{root}}(\theta^*) = \tfrac{2}{5} + \tfrac{3}{5} = \mathbf{1} > 0.
   \end{aligned}
   $$

   四档耦合状态的空间净力、局域时钟率与单向根时间步进完整对账如下：

| 观察者耦合态 $(\kappa^*, \mu_k, s_{\mathrm{up}}, \lambda_{\mathrm{up}})$ | 局域钟慢 $\dot{\tau}_k = \frac{1-\mu_k}{1+\mu_k}$ | 空间净力 $F_{\mathrm{spatial\_net}}$ | 根时间步进 $\Delta\tau_{\mathrm{root}}(\theta^*)$ | 物理相态与同源 $\theta^*$ 判读 |
| :--- | :---: | :---: | :---: | :--- |
| **`passiveObs`** $(\frac{1}{2}, \frac{2}{5}, 2, 0)$ | $\frac{3}{7}$ | $\mathbf{-\frac{2}{5} < 0}$ | $\mathbf{+\frac{2}{5} > 0}$ | 零跨层借调，顺局域空间引力井下坠 |
| **`hoverObs`** $(\frac{1}{2}, \frac{2}{5}, 2, \frac{2}{5} = \lambda_{\mathrm{crit}})$ | $\frac{3}{7}$ | $\mathbf{0}$ | $\mathbf{+\frac{4}{5} > 0}$ | 临界悬浮配平，根时间消耗翻倍递增 |
| **`ascendObs`** $(\frac{1}{2}, \frac{2}{5}, 2, \frac{3}{5})$ | $\frac{3}{7}$ | $\mathbf{+\frac{1}{5} > 0}$ | $\mathbf{+1 > 0}$ | **跨层借母原胞 $\theta^*$ 势抗空间引力** |
| **`rootTheta`** $(\frac{1}{2}, \frac{1}{2}, 0, 0)$ | $\frac{1}{3}$ | $-\frac{1}{2}$ | $\mathbf{+\frac{1}{2} = \kappa^* > 0}$ | 无更外层可借（$s_{\mathrm{up}}=0$），锁死时间箭头 |
:::

下面在第四张预设实验卡中检验 `passiveObs` 与 `ascendObs` 在同源 $\theta^*$ 超原胞塔上的空间受力反转与根时间单向推进：

::: {.viz src="quantum-prototile-chair44-klein-theta-sandbox" preset="theta-star-supertile-antigravity-lift" height="540"}
**同源 $\theta^*$（$\kappa^* = \frac{1}{2}$）超原胞层级塔与跨层注意力抗引力实验卡（`theta-star-supertile-antigravity-lift`）。** 舞台嵌套展示紫色母超原胞 $\mathcal{Q}_\Omega^{(k-1)}$（杠杆 $s_{\mathrm{up}} = 2$）与子原胞时钟弧 $\dot{\tau}_k = \frac{3}{7}$、青色子原胞 `Chair44` $\mathcal{Q}_\Omega^{(k)}$ 与上拔箭头 $\lambda_{\mathrm{up}}\Lambda_{k-1}$ 及顶端 $\theta^*$ 吸引环（$\cos\theta^* = \theta^* \approx 42.35^\circ \leftrightarrow \kappa^* = \frac{1}{2}$）、品红色局域负载下拽箭头 $\mu_k = \frac{2}{5}$ 以及右侧墨色净力标尺 $F_{\mathrm{spatial\_net}} = \lambda_{\mathrm{up}}\Lambda_{k-1} - \mu_k$：当 $\lambda = 0$ 时青色子原胞以 $F = -\frac{2}{5} < 0$ 下沉且顶端环显示 $\Delta\tau_{\mathrm{root}} = \frac{2}{5} > 0$，切至停帧 $\lambda = \frac{3}{5}$ 时青色上拔箭头压过品红负载箭头，子原胞沿 `[1:1:1]` 以 $F = +\frac{1}{5} > 0$ 净抬升且 $\Delta\tau_{\mathrm{root}} = 1 > 0$（绿色 `LEAN ✓` 锚定 [`diagonal_landing_fixed`](lean:D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed)、[`cos_iterate_tendsto`](lean:D5/S3/Analytic/PowerSeries/DottieIteration.cos_iterate_tendsto) 与 [`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)）。
:::

---

## 30.12.4 物理注意力算符 $\Pi_{\mathcal{A}}$ 祛魅、贝尔—齐雷尔松定量距离校准与折叠空间交棒 {#sec-ch30-12-4}

在将 $\mathcal{Q}_\Omega$ 送入[§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md)折叠分辨率空间与下一章算术临界谱之前，我们必须对两处最易引发哲学误读的物理边界作严格的定量校准：

1. **物理算符化注意力 $\Pi_{\mathcal{A}}$ 绝非人类主观意念，跨层抗引力亦绝非凭空空想**：在 [@thm-ch30-prototile-pinching-klein-theta-anchors] 第 1 款 [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)（$\mathcal{E}_P \circ \mathcal{E}_P = \mathcal{E}_P$）中，“观察者注意力”被严格定义为任意有限带宽物理子系统之间的耦合选择与幂等正交捏合投影 $\Pi_{\mathcal{A}}$——星际尘埃的热光子散射、晶格声子耦合与实验室探测器读出在毫无人类大脑或主观意识参与时，同样每时每刻都在客观执行 $\mathcal{D}_\eta$ 去相干捏合，而生物神经注意力只是该物理算符在高阶自维持记忆环上的特例；同理，$\lambda_{\mathrm{up}}\Lambda_{k-1}(\theta^*) > \mu_k$ 的跨层抗引力抬升代表真实的跨尺度物理自由能与动量交换（如电磁场、超导相干场或推进功借调高层梯度），绝不意味着主观意念可免除物理做功凭空悬浮；
2. **从 `64 = 56 + 8` 运动学量子元胞骨架到定量贝尔—齐雷尔松界的精确距离**：在已验证侧，[`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)（`LEAN ✓ · 无公理`）在无根号二次扩域 $\mathbb{Q}[\sqrt{2}]$ 内锁定代数平方 $(2\sqrt{2})^2 \approx 8$，[`rayKernel_eq_bornProbability_spinor`](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor) 锁定单比特旋量玻恩概率，而 [`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest)（`LEAN ✓`）在标准二量子比特张量积希尔伯特空间 $\mathbb{C}^2 \otimes \mathbb{C}^2$ 上对固定见证算符 $\mathcal{B}_{\mathrm{CHSH}} = \mathrm{CHSHWitness.chshOperator}$ 证出紧上界 $2\sqrt{2}$（超越局域实在界 $2$，但严守无信号框界 $4$）。然而在单枚原胞 $\mathcal{Q}_\Omega$ 上，`64 = 56 + 8` 目前给出的是单胞运动学态空间骨架：**如何在不预设标准张量积公设 $\mathcal{H}_A \otimes \mathcal{H}_B$ 的前提下，纯粹由多枚类空分离 $\mathcal{Q}_\Omega$ 原胞的克莱因穿喉与三元比较动力学原生导出双体非局域 CHSH 紧界 $2\sqrt{2}$，仍属诚实标红的 `OPEN` 课题**：

$$
S_{\mathrm{local}}^2 \;=\; 4 \quad<\quad S_{\mathrm{Tsirelson}}^2 \;=\; (2\sqrt{2})^2 \;=\; 8\;\bigl(\text{二次扩域 }\mathrm{QSqrt2}\bigr) \quad<\quad S_{\mathrm{NS}}^2 \;=\; 16, \qquad \Pi_{\mathcal{A}}^2 \;=\; \Pi_{\mathcal{A}}.
$$

我们将物理注意力算符与贝尔非局域层级在已证内核与未决前沿之间的精确分界对照如下：

| 量子—观测机制层级 | 精确数学判据与代数平方 | 本书形式化与推导状态 | 尚未闭合的物理与几何鸿沟 |
| :--- | :---: | :---: | :--- |
| **物理有限记录注意力 $\Pi_{\mathcal{A}}$** | $\mathcal{E}_P \circ \mathcal{E}_P = \mathcal{E}_P$，$\operatorname{Tr}\boldsymbol{\rho}(\eta)\equiv 1$ | `LEAN ✓`（[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)） | 单次实验选支实现（[@prob-ch34-single-outcome-realization]）属 `OPEN` |
| **二次扩域贝尔元平方** | $\operatorname{square}(\mathrm{QSqrt2.bell}) \approx 8$ | `LEAN ✓ · 无公理`（[`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)） | 纯标量代数恒等式，本身不含类空双体测量结构 |
| **固定二比特见证 CHSH 紧界** | $\max_{\rho}\operatorname{Re}\operatorname{Tr}(\rho\,\mathcal{B}_{\mathrm{CHSH}}) = 2\sqrt{2}$ | `LEAN ✓`（[`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest)） | 显式预设固定见证算符与张量积空间 $\mathbb{C}^2 \otimes \mathbb{C}^2$ |
| **多原胞 $\mathcal{Q}_\Omega$ 原生双体导出** | 无预设 $\otimes$ 下导出 $S_{\max} = 2\sqrt{2}$ | **`OPEN`**（单胞 `64 = 56 + 8` 属 `MODEL`） | 需联立类空 `Chair44` 拼砖读出与 $\hbar$ 标定（[@prob-ch34-sm-generations-and-couplings]） |

下面在第五张预设实验卡中对照物理幂等捏合投影 $\Pi_{\mathcal{A}}$ 与贝尔—齐雷尔松平方界 $S^2 = 4$ 对比 $(2\sqrt{2})^2 = 8$ 的几何校准：

::: {.viz src="quantum-prototile-chair44-klein-theta-sandbox" preset="attention-projector-and-bell-tsirelson-audit" height="540"}
**物理注意力幂等投影算符 $\Pi_{\mathcal{A}}$ 与贝尔—齐雷尔松定量边界校准实验卡（`attention-projector-and-bell-tsirelson-audit`）。** 舞台左侧在紫色对角捏合平面 $\Phi\rho$（$\Phi(\Phi\rho) = \Phi\rho$）上方立起希尔伯特—施密特勾股直角三角形（墨色斜边 $\rho$ 与青色相干竖边 $\rho - \Phi\rho$，核验 $1 = \frac{11}{50} + \frac{39}{50}$，绿色 `LEAN ✓` 徽章锚定 [`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean) 与 [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)）；右侧并列边长 $2$ 的墨色经典正方形（面积 $S^2 = 4$）、以其对角线为边的青色量子正方形（边长 $2\sqrt{2}$，面积 $(2\sqrt{2})^2 = 8$，蓝色 `LEAN ✓ · 无公理` 锚定 [`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)，绿色 `LEAN ✓` 锚定 [`bell_chsh_state_expectation_is_greatest`](lean:D5/S3/QuantumBounds/TsirelsonTightness.bell_chsh_state_expectation_is_greatest)）与外围墨色五部件检视环 `1..5`。
:::

::: {.remark #rem-ch30-prototile-epistemic-boundary title="基础量子时空原胞 Q_Ω 的经典文献脉络与四层认识论审计（文献结果 / OPEN）"}
本节全部数学与物理论断按以下四层认识论契约严格分界：

1. **Lean 4 机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch30-prototile-omega-axiom-free-anchors] 收录的 $8$ 条纯 `OmegaMath` 声明满足锁文件 `declarations[<gid>].axioms = []`（佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章）；[@thm-ch30-prototile-pinching-klein-theta-anchors] 收录的 $12$ 条通用冻结声明（以 `{propext, Classical.choice, Quot.sound}` 为许可公理上界，其中 `detGram3_nonneg` 与 `kappa_add_spread_eq_one` 显式记录为 `[propext]`）统一佩戴绿色 **`LEAN ✓`** 徽章；

2. **非周期单砖、费米反交换、环境退相干与量子非局域文献（`文献结果`，超出上述冻结声明的部分未在本书形式化）**：三维强非周期单砖 `Chair44`（$8 - 1 = 7$ 骨架与 $44$ 种同手性接触锁）见 T. Tsiokos（*arXiv:2609.19214v1*, 2026）；自旋链到费米算符反交换变换见 P. Jordan & E. Wigner（*Z. Phys.* **47**, 631–651, 1928）；选择性投影更新与环境诱导超选择（einselection）见 G. Lüders（1951）与 W. H. Zurek（*Rev. Mod. Phys.* **75**, 715–775, 2003）；贝尔 CHSH 不等式与量子紧上界 $2\sqrt{2}$ 见 J. S. Bell（1964）、J. F. Clauser, M. A. Horne, A. Shimony & R. A. Holt（1969）与 B. S. Cirel'son［Tsirelson］（*Lett. Math. Phys.* **4**, 93–100, 1980）；Dottie 余弦不动点与范畴对角不动点见 S. Kaplan（2007）与 F. W. Lawvere（1969）；

3. **精确有理算术与有限代数核验（`手工推导` / `NUM`）**：$8 \times 8$ 有理射影密度矩阵 `64 = 56 + 8` 分解、[@ex-ch30-prototile-pinching-klein-theta-audit] 中 $\boldsymbol{\psi}_{\mathrm{demo}}$ 上 $C_{\mathrm{sum}} \in \{\frac{27}{5}, \frac{27}{10}, 0\}$ 与 $\lVert\boldsymbol{\rho}(\eta)\rVert_{\mathrm{HS}}^2 \in \{1, \frac{83}{200}, \frac{11}{50}\}$、克莱因奇偶融合 `10` 对比 `0` 以及 `passiveObs`（$F = -\frac{2}{5},\; \Delta\tau_{\mathrm{root}} = \frac{2}{5}$）对比 `ascendObs`（$F = +\frac{1}{5},\; \Delta\tau_{\mathrm{root}} = 1$）均由有限精确有理算术独立核验；

4. **统一模型建构与三大未闭合开放前沿（`MODEL` / `OPEN`）**：五部件基础量子时空原胞 $\mathcal{Q}_\Omega$（[@def-ch30-fundamental-quantum-spacetime-prototile]）属本书 **`MODEL`** 理论综合；以下三项前沿严格保持红色 **`OPEN`**：（i）不预设标准张量积公设 $\mathcal{H}_A \otimes \mathcal{H}_B$ 从多原胞 $\mathcal{Q}_\Omega$ 克莱因／三元动力学原生导出类空双体 CHSH 紧上界 $2\sqrt{2}$ 及带浮雕 `Chair44` 全空间量子元胞自动机拼砖读出；（ii）普朗克常数 $\hbar$ 尺度标定与标准模型三代连续耦合常数零拟合导出（[@prob-ch34-sm-generations-and-couplings]）；（iii）连续统 $3+1$ 维自旋-$2$ 爱因斯坦场方程涌现与黑洞视界幺正性（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]）。
:::

至此，第三十章前十二节从[§30.1](ch34-s26-chord-tunneling-and-pivot-renormalization.md)内割弦隧穿与[§30.3](ch34-s30-arc-body-calculus-and-finite-stokes.md)极小圆弧微积分出发，历经 $\mathcal{B}_\Omega$ 双弧时空腔体、$\mathcal{E}_{1/8}$ 八分球原胞、太极克莱因喉道、`Spectre`/`Chair44` 非周期准晶、分级注意力 $\theta^*$ 时间引力与 选定的三层截止 $L_{\max}=3$，在基础量子时空原胞 $\mathcal{Q}_\Omega$（`64 = 56 + 8`）中铸成固定分辨率量子硬件底座：

$$
\begin{aligned}
\text{第三十章（基础量子原胞 }\mathcal{Q}_\Omega\text{）}\quad &64 = 56 + 8,\quad \mathcal{P}_3 = \{2,3,5,7,11,13\}\;(M_6 = 30{,}030),\quad \kappa^* = 1 - \kappa^* = \tfrac{1}{2}, \\
\text{第三十一章（临界线谱守恒）}\quad &\lvert\rho - 1\rvert^2 - \lvert\rho\rvert^2 = 1 - 2\operatorname{Re}(\rho),\quad \Bigl\lvert\frac{\rho - 1}{\rho}\Bigr\rvert = 1 \;\Longleftrightarrow\; \operatorname{Re}(\rho) = \tfrac{1}{2}.
\end{aligned}
$$

在携着连续六素数寄存器 $\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$（指向 [@thm-ch31-arc-rh-critical-adelic-explicit-anchors]、[`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)）跨入[第三十一章 极小圆弧体切入黎曼猜想](ch31-arc-calculus-and-riemann-hypothesis.md)之前，我们还须在 **[§30.13 凯莱—克莱因折叠分辨率空间 $\mathbb{F}_{64}$](ch30-s13-cayley-klein-folded-resolution-space-f64.md)** 中回答最后一道空间追问：如何把无界三维线性空间的远场发散误差折回这枚固定 $64$ 胞原胞的分辨率之上？启程前，请在下方完整交互实验室中亲手探索 $\mathcal{Q}_\Omega$ 的五重物理机制：

::: {.viz src="quantum-prototile-chair44-klein-theta-sandbox" height="620"}
**基础量子时空原胞 $\mathcal{Q}_\Omega$（`64 = 56 + 8`、`Chair44` 插槽、克莱因奇偶门与同源 $\theta^*$ 抗引力）完整交互实验室（`quantum-prototile-chair44-klein-theta-sandbox`）。** 完整三栏暗色实验室（`OMEGA//Q-PROTOTILE`）严格执行五色舞台语义契约——舞台与条带仅使用青色（`7/8` 外层 $56$ 格非对角相融子块／棱柱与球面桥、$1-\eta$ 残余柱、$720^\circ$ 玻色同相融合回路、子原胞 `Chair44`、上拔箭头 $\lambda_{\mathrm{up}}\Lambda_{k-1}$ 与 $\theta^*$ 顶端环、相干竖边 $\rho-\Phi\rho$ 及量子正方形 $(2\sqrt{2})^2 = 8$）、紫色（缺角插槽与球面八分胞的 $8$ 枚对角子块／棱柱、连续六素数寄存器柱 $\{2,3,5,7,11,13\}$、母超原胞 `Superchair44` 与子钟弧 $\dot{\tau}_k = \frac{3}{7}$ 及对角捏合平面 $\Phi\rho$）、品红色（$360^\circ$ 莫比乌斯泡利相消节点 `5 − 5 = 0`、局域负载下拽箭头 $\mu_k = \frac{2}{5}$ 与条带 $F < 0$ 下坠区）、墨色（`Chair44` 线框、$\eta$ 与净力标尺刻度、斜边 $\rho$、边长 $2$ 经典正方形 $S^2 = 4$ 及五部件检视外环 `1..5`）以及琥珀色（当前激活预设卡、激活透镜半段、当前选中环与量标、底部时间轴 `#now` 滑块及舞台可拖手柄 `#stageHandle`，参数按钮激活态统一用青色），而红色严格专用于右侧形式化依据面板 `#basis` 内的三枚未决 `OPEN` 边界徽章（`sec-ch30-spectre-chair44-and-taiji-klein-aperiodic-projection`、`prob-ch34-sm-generations-and-couplings`、`prob-ch34-gravity-dynamics-and-coupling`），蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 徽章分别锚定八条零公理定理与十二条通用冻结定理。
:::
