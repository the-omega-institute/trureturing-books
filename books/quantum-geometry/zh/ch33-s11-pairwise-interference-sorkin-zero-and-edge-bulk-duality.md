# 33.11 量子力学为何严格两两干涉：索尔金三阶相消（I₃ ≡ 0）、8 × 8 双端共轭握手、无超光速信令锁与“1-单形边传波 vs 胞内 3x³ = 1 体成物”合龙 {#sec-ch33-pairwise-interference-sorkin-zero-and-edge-bulk-duality}

> *“量子力学之所以严格表现为两两干涉——即多路径叠加中只存在成对交叉项 I₂ ≠ 0，而索尔金三阶参数恒等于零（I₃ ≡ 0……）——根本原因在于一切可抵达探测器的自由传播观测都是‘发射源右矢 |ψ⟩’与‘接收锚左矢 ⟨ψ|’之间的二元双端握手：……而上一轮引入的三次体闭合 3x³ = 1 之所以不在宏观屏幕上制造三阶干涉条纹，恰恰因为它掌管的是禁闭在原胞腔内部的三元强子成体法则。”*

从[§33.1](ch34-s13-point-volume-octave.md)的 `1—3—3—1` 点体霍奇八度、[§33.8](ch39-s09-unified-arc-forces-and-planck-convergence.md)–[§33.9](ch39-s11-af-gut-arc-field-grand-unification.md)的极小圆弧场大统一（AF-GUT）直至[§33.10](ch39-s12-uniform-field-and-observer-slice.md)的均匀三维场观测切面显影，回望[第三十二章](ch32-inexpressible-ternions-and-three-dimensional-field.md)的原生三元数与[§32.9](ch32-s09-why-three-dimensions-klein64-field-and-zero-leakage.md)的闭合 `Klein64` 三维唯一性锁，整个第八部收官之际还悬着最后一道表面看似尖锐对立、实则点破波与物质边界的几何叩问：**既然物理空间唯一锁死为三维（$d = 3$）且在本书单形分工模型（`MODEL`）中强子依靠三色三次闭合（$3x^3 = 1$）成体，为什么在固定路径振幅加性叠加玻恩模型下多缝量子干涉最多只呈现成对路径交叉项（$I_2$ 可非零）且拉斐尔·索尔金（Rafael Sorkin）的三阶及更高阶干涉项恒等于零（$I_3 \equiv 0$），而物理多路径干涉实验在抑制孔径近场边界扰动后亦将偏离压低在紧实验上界之内？**

章末题记（原话台账见[附录 A](appendix-a-s03-verbatim-ledger.md) `A170`）在本书单形分工模型（`MODEL`）中拆开了这道迷思：宏观探测器记录的自由传播波沿着**一维边（`1`-单形，二次内积配对 $p = 2$，对称等幅基准记作 $2x^2 = 1$）**跨胞行进，每一次探测读数都是发射右矢 $\lvert\psi\rangle$ 与接收锚左矢 $\langle\phi\rvert$ 的**二元双端共轭握手**（[§25.2](ch29-s04-coherence-and-handshake.md)、[§27.4](ch31-s04-fairness-and-dimensional-expansion.md)），故八分弧元世界算符 $\mathbf{\Omega}_{64}$（[§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md)、[§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)）是含 $8$ 枚对角顶点与 $56$ 条有向成对相干桥的 **$8 \times 8$ 二指标矩阵**而非 $8^3 = 512$ 分量的三指标张量 $\rho_{ijk}$；而在同一 **`MODEL`** 诠释下，三次体闭合 **$3x^3 = 1$** 驻守在**二维面／三维原胞腔体（`2/3`-单形）**内部，借有理标量单态准入公设将分数范数的非标量激发限制于原胞之内，仅放行零阶标量单态进入 `1`-单形边网并服从二阶检测读数（$I_3 \equiv 0$）。

在展开严格论证之前，我们先行申明本节的**四层认识论契约**：第一，在本版锁文件解析出的提交与官方声明公理测量后端下，支撑正交半步三射线四分之一格拉姆余量、`IntRatio` 三元载体 `Jet2` 上腰点二阶射流与一阶步元三次幂等价归零、单纯闭环归零与两阶上边缘幂零正合及赫维茨十二晶核模方恒四的 $8$ 条零公理声明满足 `declarations[<gid>].axioms = []`（汇入 [@thm-ch33-sorkin-omega-axiom-free-anchors]，佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章），联立支撑索尔金三阶相消、平行四边形范数律、共同相位多项式分类、秩一玻恩握手配对、右局域偏迹无信令、环境哈达玛去相干与捏合勾股幂等、三锚格拉姆与巴格曼三边闭环积、电弱分数电荷消迹及三次弗罗伊登塔尔齐次不变量的 $16$ 条通用冻结声明（汇入 [@thm-ch33-sorkin-born-nosignaling-bargmann-confinement-anchors]，佩戴绿色 **`LEAN ✓`** 徽章），共同构成形式内核层；第二，玻恩—格里森—巴格曼—索尔金—Sinha—Kauten—盖尔曼—威尔逊经典与三缝实验文献归入 **`文献结果`**；第三，索尔金容斥展开、$(3,4,5)$ 有理旋转积态原始归一与纠缠态归一化边缘核验及 `8 × 8` 去相干算符全账本归入 **`手工推导` / `NUM`**（[@ex-ch33-sorkin-pairwise-interference-witness-audit]）；第四，单形“边传波 vs 体成物”分工系统与强子禁闭诠释 $\mathfrak{S}_{\mathrm{I2/I3}}$（[@def-ch33-sorkin-simplex-edge-bulk-system]）标为 **`MODEL`**，而单次测量选支、连续统四维杨—米尔斯质量间隙与三代耦合、AF-GUT 阈值、连续四维引力动力学及大质量物质波／弯曲时空高阶索尔金实验界五大前沿严格保持红色 **`OPEN`**（[@rem-ch33-sorkin-epistemic-boundary]）。

---

## 33.11.1 双端共轭握手与索尔金容斥阶梯：为什么 `Octarcon` 世界算符是 `8 × 8` 矩阵（`56` 对相干桥）而非 `8 × 8 × 8` 立方体？ {#sec-ch33-11-1}

我们先在本版锁文件解析出的提交与官方声明公理测量后端下，集中定格八条传递公理闭包严格为空集（`axioms = []`）的纯 `OmegaMath` 零公理冻结声明，统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章：

::: {.theorem #thm-ch33-sorkin-omega-axiom-free-anchors title="零公理正交三射线四分之一格拉姆余量、二阶射流与三阶幂零律、单纯闭环归零与两阶上边缘正合及赫维茨十二晶核模方恒四定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit"}
在本版锁文件解析出的提交与官方声明公理测量后端下，上述八条声明的公理列表均严格为空（`axioms = []`），在各自精确绑定变量与假设下给出以下四组无公理保证：

1. **正交半步三射线四分之一有理格拉姆余量**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：在免商集整数比等价关系 `IntRatio.Equivalent` 下，极点基准 $\mathrm{Quad4.one} = (1,0,0,0)$ 与两支正交半步射线 $p_{\mathrm{Half}} = (1,1,0,0)$、$q_{\mathrm{Half}} = (1,0,1,0)$ 的三射线格拉姆行列式 `Geometry.BargmannGram.detGram3` 等价于 `IntRatio.value Int.one Nat.one.succ.succ.succ`（即有理值 $\frac{1}{4}$）；

2. **自对偶腰点二阶有理保真射流与形式步元三次幂等价归零**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在免商集三元 `IntRatio` 载体 `Jet2`（以逐系数交叉相乘等价关系 `Jet2.Equivalent` 刻画二阶截断射流）上，`IntRatio.one`（$x_0 = 1$）处的保真射流与形式增量 `Jet2.var` 的三次乘积分别满足：

   $$
   \operatorname{detGram3}(\mathrm{Quad4.one}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \;\approx\; \frac{1}{4}, \qquad \operatorname{kappaJetAt}(1) \;\approx\; \Bigl\langle \frac{1}{2},\; -\frac{1}{2},\; \frac{1}{4} \Bigr\rangle, \qquad (\mathrm{Jet2.var} \cdot \mathrm{Jet2.var}) \cdot \mathrm{Jet2.var} \;\approx\; \mathrm{Jet2.zero};
   $$

3. **单纯闭合顶点链零和、两阶上边缘恒等幂零与带基点二上链无选择公理正合判据**（[`sum_d0_loop`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop)、[`d1_d0`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d1_d0)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`d2_eq_zero_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff)）：对任意 `{V : Sort u} {A : Type v}` 及满足群律 `(laws : G.Laws)` 的交换加群 `(G : AddCommGroup A)`，任意零上链 `f : C0 V A`、隐式基点 `{base : V}` 与闭合链 `chain : VertexChain V base base`、任意一上链 `e : C1 V A` 及顶点 `x y z w : V` 恒满足

   $$
   \mathrm{chain}.\operatorname{sum}\bigl(G,\, d_0(G, f)\bigr) = G.\mathrm{zero}, \qquad d_1\bigl(G,\, d_0(G, f)\bigr)(x,y,z) = G.\mathrm{zero}, \qquad d_2\bigl(G,\, d_1(G, e)\bigr)(x,y,z,w) = G.\mathrm{zero},
   $$

   且给定显式基点 `(base : V)` 与二上链 `(F : C2 V A)`，有充要判据：

   $$
   \bigl(\forall x\,y\,z\,w,\;\; d_2(G, F)(x, y, z, w) = G.\mathrm{zero}\bigr) \;\Longleftrightarrow\; \bigl(\exists e : C^1(V, A),\;\; \forall x\,y\,z,\;\; d_1(G, e)(x, y, z) = F(x, y, z)\bigr);
   $$

4. **赫维茨射影十二晶核加倍整模方恒等于四**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)）：对每一枚射影赫维茨核心代表元 `(u : Hurwitz.Core)`（含 $4$ 枚坐标轴代表元与 $8$ 枚卦限体对角旋量代表元），其加倍整坐标模方恒满足：

   $$
   \forall u : \mathrm{Hurwitz.Core},\qquad u.\mathrm{doubled.normSq} \;=\; \mathrm{Int.two.mul}\;\mathrm{Int.two} \;=\; 4.
   $$
:::

::: proof
第 1、2 款在 `IntRatio.Equivalent` 与 `Jet2.Equivalent` 整数交叉相乘等价关系下直接完成有限算术归约，核实三射线格拉姆余量 $\frac{1}{4}$、$(1 + (1+\eta)^2)^{-1}$ 的二阶有理泰勒系数 $\langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$ 以及 `Jet2.var` 三次乘积全零。

第 3、4 款对有限顶点链结构归纳消去内部中继点，在交换加群中配对抵消 $d_1(d_0 f)$ 与 $d_2(d_1 e)$ 的正负项，借显式基点锥构造 $e(x, y) := F(\mathrm{base}, x, y)$ 完成无选择公理正合互推，并逐枚核验十二个 `Hurwitz.Core` 构造子的四平方整模方等于 $4$。完整证明由 Lean 内核检查。
:::

现在把目光投向理想固定路径振幅加性叠加模型下的三缝干涉屏（即各通道振幅 $\psi_r$ 固定、不随其余狭缝开闭而改变；实际狭缝装置中跨掩码的孔径近场边界扰动可在标准量子力学内诱发微小表观偏移，实验需专门抑制该效应并以实测不确定度给出偏差上界，见 Sawant 等人 2014 与 Kauten 等人 2017 §2，`文献结果`）。设三道互不相交的狭缝通道分别为 $A, B, C$，开关组合遍历布尔三立方体 $\{0, 1\}^3$ 的全部 $2^3 = 8$ 种狭缝掩码 $\{\emptyset, A, B, C, AB, BC, CA, ABC\}$（其基数恰好同构于三维空间正交三平面切出的 $8$ 个卦限顶点）。索尔金于 1994 年利用容斥原理定义了逐阶剥离低阶贡献的**多缝干涉阶梯**（`文献结果`）：

$$
I_2(A, B) \;:=\; P_{AB} - P_A - P_B + P_\emptyset, \qquad I_3(A, B, C) \;:=\; P_{ABC} - (P_{AB} + P_{BC} + P_{CA}) + (P_A + P_B + P_C) - P_\emptyset, \tag{33.11.1}
$$

其中对零暗计数的正齐次幂次检测律恒有 $P_\emptyset = 0$。在固定加性路径振幅下，为什么标准量子力学的玻恩二次强度 $P_R = \bigl\lVert\sum_{r \in R}\psi_r\bigr\rVert^2$ 在允许双缝条纹 $I_2(A, B) = 2\operatorname{Re}\langle\psi_A, \psi_B\rangle$ 取非零值（当 $\operatorname{Re}\langle\psi_A, \psi_B\rangle \neq 0$ 时非零，正交贡献时为 $0$）的同时，却令 $I_3(A, B, C)$ 乃至一切高阶 $I_k$（$k \ge 3$）精确归零？展开二次范数与反事实带号三次规则 $P_R^{(3)} := \bigl(\sum_{r \in R}\psi_r\bigr)^3$ 直接比对每一类单项式的容斥净系数（`手工推导`）：

$$
\begin{aligned}
p = 2:\quad &\Bigl\lVert\sum_{r \in R}\psi_r\Bigr\rVert^2 = \sum_{r \in R}\lVert\psi_r\rVert^2 + \sum_{\{r,s\}\subseteq R}\! 2\operatorname{Re}\langle\psi_r,\psi_s\rangle \;\Longrightarrow\; I_3 = (1 - 2 + 1)\!\sum_r \lVert\psi_r\rVert^2 + (1 - 1)\!\sum_{r < s} 2\operatorname{Re}\langle\psi_r,\psi_s\rangle \;\equiv\; \mathbf{0}, \\
p = 3:\quad &(\psi_A + \psi_B + \psi_C)^3 = \sum_r \psi_r^3 + 3\!\sum_{r \neq s}\psi_r^2\psi_s + 6\psi_A\psi_B\psi_C \;\Longrightarrow\; I_3^{(3)}(A, B, C) \;=\; \mathbf{6\,\psi_A\psi_B\psi_C}.
\end{aligned} \tag{33.11.2}
$$

在（33.11.2）第一行中，单缝对角项 $\lVert\psi_r\rVert^2$ 在 $P_{ABC}$、$(P_{AB}+P_{BC}+P_{CA})$ 与 $(P_A+P_B+P_C)$ 中分别出现 $1, 2, 1$ 次（$1 - 2 + 1 = 0$），双缝成对交叉项 $2\operatorname{Re}\langle\psi_r, \psi_s\rangle$ 在三缝与对应双缝中各出现 $1$ 次（$1 - 1 = 0$），且对任意 $k \ge 3$ 缝，每个 $m \in \{1, 2\}$ 元子集的容斥总权重恒为 $\sum_{j=0}^{k-m}(-1)^{k-m-j}\binom{k-m}{j} = (1-1)^{k-m} = 0$，故 $I_k \equiv 0$（$\forall k \ge 3$）；反观第二行的三次展开，三体交叉项 $6\psi_A\psi_B\psi_C$ 唯有在三缝全开 $P_{ABC}^{(3)}$ 时才登场，留下 $I_3^{(3)} = 6\psi_A\psi_B\psi_C$（当且仅当 $\psi_A\psi_B\psi_C \neq 0$ 时非零，例如在 $(1, 2, 0)$ 处为 $0$ 而在 $(1, 2, 3)$ 处等于 $36$）！

这一代数相消绝非形式巧合，而是自由传播观测之**二元双端握手几何**的直接推论（`MODEL` + `手工推导`）：如[§25.2](ch29-s04-coherence-and-handshake.md)与[§27.4](ch31-s04-fairness-and-dimensional-expansion.md)所证，任何抵达探测器锚态 $\lvert\phi\rangle$ 的物理记录都不是单侧振幅的独白，而是发射源右矢 $\lvert\psi\rangle = \sum_r \lvert\psi_r\rangle$ 与接收锚左矢 $\langle\phi\rvert$ 跨越首尾边界缔结的共轭往返握手权重

$$
w(\psi \leftrightarrow \phi) \;=\; \langle\phi \mid \psi\rangle\langle\psi \mid \phi\rangle \;=\; \sum_{r, s} \langle\phi \mid \psi_r\rangle\langle\psi_s \mid \phi\rangle \;=\; \operatorname{Tr}(\rho_\psi P_\phi), \qquad \boldsymbol{\psi}\in\mathbb{Q}^8\;(\mathtt{MODEL})\implies\mathbf{\Omega}_{64} \in \mathbb{Q}^{8 \times 8}\;(\mathbf{8 + 56 = 64}\;\text{vs.}\;8^3 = 512). \tag{33.11.3}
$$

因为一次握手恰好只有**一正一反两个端点槽位**（在模型结构上恰与[§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md)固定自对偶对称轴 $\operatorname{Re}(s) = \frac{1}{2}$ 的二元函数反射 $s \leftrightarrow 1 - \bar{s}$ 形成跨领域双端对偶，`MODEL`），多路径叠加填入双槽后最多只能同时配对**两条路径 $(r, s)$**！落回三维八卦限原胞 `Octarcon`（[§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md)、[§32.9](ch32-s09-why-three-dimensions-klein64-field-and-zero-leakage.md)、[§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)），这正是世界算符 $\mathbf{\Omega}_{64}$ 严格取 **$8 \times 8$ 二指标矩阵**（$8$ 枚对角 `0`-单形布居槽 $+$ $8 \times 7 = 56$ 条有向 `1`-单形成对相干桥，严丝合缝匹配 $L_{\max} = 3$ 的 $4^3 = 64$ 原胞双射），而绝不膨胀为 $8 \times 8 \times 8 = 512$ 分量三指标立方张量 $\rho_{ijk}$ 的根本原因！

---

## 33.11.2 十六项通用冻结锚点与排除坐标幂次自由波检测拟设（带号奇次幂与 $p > 0,\; p \neq 2$ 绝对值幂）的三条几何—因果判据 {#sec-ch33-11-2}

有人自然会追问：既然三次型 $(\sum\psi_r)^3$ 会变负，那如果改取绝对值三次幂 $\lvert\sum\psi_r\rvert^3$，或者取既保正又满足共同相位不变的四次偶幂 $\lvert\sum\psi_r\rvert^4$，宇宙为何依然弃而不用？我们将本版锁文件解析出的提交下十六条通用冻结声明汇入第二座定理框，统一佩戴绿色 **`LEAN ✓`** 徽章：

::: {.theorem #thm-ch33-sorkin-born-nosignaling-bargmann-confinement-anchors title="索尔金三阶相消、平行四边形律与共同相位多项式、秩一玻恩握手、右局域偏迹无信令与去相干捏合、三锚格拉姆与巴格曼三边环积及分数电荷消迹与三次齐次不变量定理组" lean="D5/S3/Quantum/SorkinThirdOrder.sorkin_third_order_cancellation,D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law,D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem,D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction,D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight,D5/S3/Quantum/Dynamics/KickedIsingNegativityRefutation.trace_local_right,D5/S3/Quantum/Decoherence/EnvironmentMarginalChannel.environment_marginal_channel,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula,D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff,D5/S3/Quantum/Information/BargmannImaginaryMaximizers.bargmann_path_product,D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch,D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_electric_charge_traceless,D5/S3/Quantum/Gauge/E6TrinificationUnification4D.freudenthalCubic_homogeneous_degree_3"}
在本版锁文件解析出的提交所钉冻结声明集中，以下五组共十六项定理在各自精确前提下成立：

1. **交换星环索尔金三阶恒等相消、实内积平行四边形律与共同相位不变多项式完全定理**（[`sorkin_third_order_cancellation`](lean:D5/S3/Quantum/SorkinThirdOrder.sorkin_third_order_cancellation)、[`inner_product_norm_parallelogram_law`](lean:D5/S3/QuantumContext/ParallelogramNormLaw.inner_product_norm_parallelogram_law)、[`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem)）：在 `{α R : Type*} [DecidableEq α] [CommRing R] [StarRing R]` 上，对任意 `v : α → R` 及两两不相交有限集 `A B C : Finset α`（`Disjoint A B`、`Disjoint A C`、`Disjoint B C`，记 $w_v := \operatorname{amplitudeWeight}(v)$，其空集星二次权重按定义为 $0$），以及任意实内积空间 `[NormedAddCommGroup E] [InnerProductSpace ℝ E]` 中向量 `x y : E`，恒有

   $$
   w_v(A\cup B\cup C) - w_v(A\cup B) - w_v(A\cup C) - w_v(B\cup C) + w_v(A) + w_v(B) + w_v(C) = 0, \qquad \lVert x+y\rVert^2 + \lVert x-y\rVert^2 = 2\bigl(\lVert x\rVert^2 + \lVert y\rVert^2\bigr);
   $$

   且在有限指标集 `[Fintype ι]` 上，`p : Poly ι` 拥有保总次数与各阶齐次性的唯一笛卡尔坐标代表元，满足 `Invariant p ↔ Balanced p ↔ p ∈ quadraticAlgebra`、`Invariant p → actual p ∈ actualQuadraticAlgebra`、非常数不变量次数下界 `2 ≤ p.totalDegree` 及对角生成元 `quadraticGenerator (i,i)` 二次不变性（仅凭共同相位不变性允许拼出更高偶次多项式）；而当同时满足**二次齐次 `p.IsHomogeneous 2`、实值 `∀ z, (actual p z).im = 0` 与 `Invariant p`** 时，存在唯一矩阵 $H \in M_\iota(\mathbb{C})$ 使 $H$ 厄米、$H_{ji} = p.\operatorname{coeff}(\operatorname{pairExponent}(i,j))$、$\operatorname{actual}(p)(z) = \operatorname{star}(z) \mathbin{\cdot_v} (H \mathbin{*_v} z)$（在一切表示矩阵 $K$ 中亦唯一），且 $(\forall z,\, 0 \le (\operatorname{actual}(p)(z)).\mathrm{re}) \iff H.\mathrm{PosSemidef}$；

2. **秩一纯态模平方约化与完备记录族玻恩握手条件分解**（[`rank_one_pure_state_modulus_square_reduction`](lean:D5/S3/Observer/BornReduction.rank_one_pure_state_modulus_square_reduction)、[`rank_one_born_pairing_weight`](lean:D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight)）：在 `[Fintype n]` 上，凡满足 $P_k = \operatorname{vecMulVec}(\phi,\operatorname{star}\phi)$ 与 $\rho = \operatorname{vecMulVec}(\psi,\operatorname{star}\psi)$ 的分支（无需预假定归一化或完备性）均满足模平方约化；在 `[Fintype n] [DecidableEq n] [Fintype kappa]` 下再满足 `IsRecordMeasurement P` 与 `rho.PosSemidef ∧ Matrix.trace rho = 1` 时，同时成立：

   $$
   \operatorname{recordWeight}(P,\rho,k) = \bigl((\lVert\operatorname{star}\phi \mathbin{\cdot_v} \psi\rVert^2 : \mathbb{R}) : \mathbb{C}\bigr) = \operatorname{Tr}(\rho P_k), \qquad \operatorname{unreadState}(P,\rho) = \sum_j \operatorname{recordWeight}(P,\rho,j)\bullet\operatorname{conditionalState}(P,\rho,j);
   $$

3. **右局域等距偏迹不变（无信令核）、环境哈达玛去相干与捏合勾股守恒及幂等律**（[`trace_local_right`](lean:D5/S3/Quantum/Dynamics/KickedIsingNegativityRefutation.trace_local_right)、[`environment_marginal_channel`](lean:D5/S3/Quantum/Decoherence/EnvironmentMarginalChannel.environment_marginal_channel)、[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)）：在 `[Fintype a] [Fintype b] [DecidableEq a] [DecidableEq b]` 上，对任意二分矩阵 $\rho$、左算符 $U$ 及满足等距条件 $V^{\mathrm{H}} V = 1$ 的右算符 $V$（特化 $U = 1$ 即给出右端局域操作下的精确左边缘不变性），恒有

   $$
   \operatorname{partialTraceRight}\bigl((U \otimes_k V)\,\rho\,(U \otimes_k V)^{\mathrm{H}}\bigr) \;=\; U \cdot \operatorname{partialTraceRight}(\rho) \cdot U^{\mathrm{H}},
   $$

   对任意 `{d e : ℕ}`、记录族 `record : Fin d → Fin e → ℂ` 与系统矩阵 `rho : Matrix (Fin d) (Fin d) ℂ`，由对角受控记录映射 `recording : Matrix (Fin d × Fin e) (Fin d) ℂ` 诱导的联合方阵 $\mathrm{recording}\cdot\mathrm{rho}\cdot\mathrm{recording}^{\mathrm{H}}$ 之环境偏迹 `partialTraceEnv (recording * rho * recordingᴴ)` 同时等于 `recordChannel record rho` 与整矩阵哈达玛乘积 `Matrix.hadamard (fun i j => recordGram record i j) rho`（逐元等于 $\operatorname{recordGram}(\mathrm{record})_{ij}\,\rho_{ij}$）；任意 `rho : QubitMatrix` 满足 $\langle\rho,\rho\rangle_{\mathrm{HS}} = \langle\operatorname{pinching}(\rho),\operatorname{pinching}(\rho)\rangle_{\mathrm{HS}} + \langle\rho - \operatorname{pinching}(\rho),\rho - \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}}$ 且丢弃相干质量为 $\lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$；任意 `{n kappa : Type*} [Fintype n] [DecidableEq n] [Fintype kappa]` 上满足 `IsRecordMeasurement P` 的有限投影族 `P : kappa → Matrix n n ℂ` 恒满足函数复合幂等律 $\operatorname{unreadState}(P) \circ \operatorname{unreadState}(P) = \operatorname{unreadState}(P)$；

4. **三锚实格拉姆行列式展开、正定判据与巴格曼连续成对内积闭环乘积公式**（[`three_anchor_gram_det_formula`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula)、[`three_anchor_gram_det_pos_iff`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff)、[`bargmann_path_product`](lean:D5/S3/Quantum/Information/BargmannImaginaryMaximizers.bargmann_path_product)、[`triple_bargmann_bloch`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch)）：实内积空间中 $u, v, w \in E$ 满足 $\det(\operatorname{threeAnchorGram}(u,v,w)) = \lVert u\rVert^2\lVert v\rVert^2\lVert w\rVert^2 + 2\langle u,v\rangle_{\mathbb{R}}\langle u,w\rangle_{\mathbb{R}}\langle v,w\rangle_{\mathbb{R}} - \lVert u\rVert^2\langle v,w\rangle_{\mathbb{R}}^2 - \lVert v\rVert^2\langle u,w\rangle_{\mathbb{R}}^2 - \lVert w\rVert^2\langle u,v\rangle_{\mathbb{R}}^2$ 且 $0 < \det \iff \operatorname{LinearIndependent}_{\mathbb{R}}(!\,[u, v, w])$；旋量链 `(n : ℕ) (Ψ : Fin (n+1) → Fin 2 → ℂ)` 与布洛赫三矢 $r_1, r_2, r_3 \in \mathbb{R}^3$ 分别满足：

   $$
   \operatorname{bargmann}(\Psi) = \Bigl(\prod_{j : \operatorname{Fin} n} \operatorname{star}(\Psi_{j.\mathrm{castSucc}})\mathbin{\cdot_v}\Psi_{j.\mathrm{succ}}\Bigr)\bigl(\operatorname{star}(\Psi_{\operatorname{Fin.last}\,n})\mathbin{\cdot_v}\Psi_0\bigr), \quad \operatorname{tripleBargmann}(r_1,r_2,r_3) = \frac{1 + r_1\cdot r_2 + r_2\cdot r_3 + r_3\cdot r_1}{4} + \frac{r_1\cdot(r_2\times_3 r_3)}{4}i;
   $$

5. **三色分数电荷 $-\frac{1}{3}$ 消迹律与弗罗伊登塔尔三次型齐次三阶缩放律**（[`su5_electric_charge_traceless`](lean:D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_electric_charge_traceless)、[`freudenthalCubic_homogeneous_degree_3`](lean:D5/S3/Quantum/Gauge/E6TrinificationUnification4D.freudenthalCubic_homogeneous_degree_3)）：五维对角电荷算符与三叶矩阵 `Q L Qc : TrinifMatrix` 对任意复标量 $z \in \mathbb{C}$ 分别满足：

   $$
   Q_{\mathrm{em}} = \operatorname{diag}\!\Bigl(-\frac{1}{3},\, -\frac{1}{3},\, -\frac{1}{3},\, 1,\, 0\Bigr) \;\land\; \operatorname{Tr}(Q_{\mathrm{em}}) = 0, \qquad \operatorname{freudenthalCubic}(zQ, zL, zQ^c) = z^3\,\operatorname{freudenthalCubic}(Q, L, Q^c).
   $$
:::

::: proof
第 1、2 款将两两不相交集合上的星二次和按块展开逐项相消，结合实内积展开、全纯—反全纯次数平衡与厄米极化，并重排秩一外积矩阵乘积的迹证得；第 3 款在积指标上利用 $V^{\mathrm{H}} V = 1$ 求和消去右因子，展开受控环境偏迹的格拉姆内积与二阶矩阵对角—非对角迹正交分解及正交投影幂等律。

第 4、5 款直接展开三阶实格拉姆行列式与柯西—施瓦茨零核判据，对旋量环路连乘与泡利—布洛赫迹公式化简，并核验五维对角迹 $-\frac{1}{3} - \frac{1}{3} - \frac{1}{3} + 1 + 0 = 0$ 及三块矩阵三次行列式—迹项的 $z^3$ 齐次提出。完整证明由 Lean 内核检查。
:::

联立 [@thm-ch33-sorkin-omega-axiom-free-anchors] 与 [@thm-ch33-sorkin-born-nosignaling-bargmann-confinement-anchors]（其中冻结声明分别锚定星二次索尔金三阶相消，以及在二次齐次、实值与共同相位不变三项共同前提下的唯一厄米矩阵表示——其半正定性当且仅当该多项式处处非负），再配对线性正交基变换 $\mathbf{R}(\theta)$ 下的精确有理边缘计算（`手工推导`），以下**三条几何—因果判据**在所声明的坐标幂次拟设族内排除了全部替代幂次——判据一以负权重鞍点排除整数奇次带号幂 $x^{2m+1}$，判据二对一切正实指数 $p > 0,\; p \neq 2$ 的非负绝对值幂次规则 $\lvert\cdot\rvert^p$（涵盖未归一加性与全局重归一化两套规则）证明原始归一或无信令破缺：

1. **铁律一：外凸半正定保正性对比奇次幂负概率幽灵鞍点（`LEAN ✓` + `手工推导`）**。相消干涉要求路径振幅可正可负。在二次型 $p = 2$ 下，$(a + b + c)^2 \ge 0$ 对一切带号振幅满足非负条件（对应 [`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem) 中非负条件下的 `H.PosSemidef` 判据；对比负定型 $-\lvert z\rvert^2$ 的 $H = -1$）；反观任何带号奇次幂如 $(a + b + c)^3$，只要两缝相消令总振幅变负——例如 $(a, b, c) = (1, -2, 0)$——便会给出**负权重鞍点**：

   $$
   \forall (a, b, c) \in \mathbb{Q}^3,\quad P_2([a, b, c]) = (a + b + c)^2 \;\ge\; 0, \qquad\text{而}\qquad P_3([1, -2, 0]) = (1 - 2 + 0)^3 = \mathbf{-1} \;<\; 0!
   $$

2. **铁律二：相对论无超光速信令与 $(3, 4, 5)$ 有理正交旋转双准则检验——同时淘汰原始与全局归一化的 $\lvert\cdot\rvert^3$ 及四次偶幂 $p = 4$（`LEAN ✓` + `手工推导`）**。正如 [`complete_common_phase_polynomial_theorem`](lean:D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem) 所揭示的：仅凭共同相位不变性 `Invariant p` 仍允许四次偶幂 $\lvert z\rvert^4 = (z\bar{z})^2 \in \mathrm{quadraticAlgebra}$，取绝对值 $\lvert\cdot\rvert^3$ 亦能保非负。令类空分离处的远端 Bob 将本地测量正交基切换至旋转矩阵 $\mathbf{R}_{345} := \frac{1}{5}\begin{pmatrix}3 & -4\\4 & 3\end{pmatrix}$ 的两列正交基矢 $\mathbf{b}_0 = (\frac{3}{5}, \frac{4}{5})^{\mathsf{T}},\, \mathbf{b}_1 = (-\frac{4}{5}, \frac{3}{5})^{\mathsf{T}}$（对应任意二体实态振幅矩阵右乘变换 $\boldsymbol{\Psi}' = \boldsymbol{\Psi}\mathbf{R}_{345}$），我们分别核验**未归一原始幂次权重拟设** $w_p(a,b) = \lvert\Psi_{ab}\rvert^p$（在积态 $\lvert 0\rangle_A \otimes \lvert 0\rangle_B$ 即 $\boldsymbol{\Psi}_0 = \operatorname{diag}(1,0)$ 上，$0_A$ 行变至 $(1,0)\mathbf{R}_{345} = (\frac{3}{5}, -\frac{4}{5})$；因 $1_A$ 行为零，若除以总权重虽仍得 $\tilde{P}_p(0_A)=1$，但完备基原始总和已失守）与**全局重归一化概率规则** $\tilde{P}_p(a,b) := \lvert\Psi_{ab}\rvert^p / \sum_{a',b'} \lvert\Psi_{a'b'}\rvert^p$（作用在精确有理单位纠缠态振幅矩阵 $\boldsymbol{\Psi} := \begin{pmatrix}3/5 & 0\\12/25 & 16/25\end{pmatrix}$ 上，满足 $\frac{9}{25} + \frac{144+256}{625} = 1,\; \det\boldsymbol{\Psi} = \frac{48}{125} \neq 0$，经同一右乘 $\boldsymbol{\Psi}' = \boldsymbol{\Psi}\mathbf{R}_{345} = \begin{pmatrix}9/25 & -12/25\\20/25 & 0\end{pmatrix}$ 旋转后）：

   $$
   \begin{aligned}
   p = 2\;\;(\text{二次玻恩律}):&\quad w_2(\lvert 00\rangle): \frac{9+16}{25} = \mathbf{1}, \qquad \tilde{P}_2(0_A\mid\boldsymbol{\Psi}): \frac{9}{25} \;\longmapsto\; \frac{81+144}{625} = \mathbf{\frac{9}{25}} \quad\bigl(\text{精确无信令，对接 }\texttt{trace\_local\_right}\bigr), \\
   p = 3\;\;(\lvert\cdot\rvert^3\text{ 绝对三次律}):&\quad w_3(\lvert 00\rangle): \mathbf{\frac{91}{125}} \neq 1\;\Bigl(-\frac{34}{125}\Bigr), \quad \tilde{P}_3(0_A\mid\boldsymbol{\Psi}): \mathbf{\frac{3375}{9199} \longmapsto \frac{2457}{10457}}, \quad I_3^{\lvert 3\rvert}(1,1,1) = \mathbf{6} \neq 0, \\
   p = 4\;\;(\lvert\cdot\rvert^4\text{ 四次偶幂律}):&\quad w_4(\lvert 00\rangle): \mathbf{\frac{337}{625}} \neq 1\;\Bigl(-\frac{288}{625}\Bigr), \quad \tilde{P}_4(0_A\mid\boldsymbol{\Psi}): \mathbf{\frac{50625}{136897} \longmapsto \frac{27297}{187297}}, \quad I_3^{(4)}(1,1,1) = \mathbf{36} \neq 0!
   \end{aligned} \tag{33.11.4}
   $$

   结论在所声明的坐标幂次拟设族内对一切正指数 $p > 0,\; p \neq 2$ 完全闭合（`手工推导`）：记 $S_p := (\frac{3}{5})^p + (\frac{4}{5})^p = (\frac{3}{5})^{p-2}\frac{9}{25} + (\frac{4}{5})^{p-2}\frac{16}{25} > 0$，因对区间 $(0,1)$ 内的正底数关于 $p$ 严格单调递减且 $S_2 = 1$，凡 $p > 0,\; p \neq 2$ 恒有 $S_p \neq 1$——故未归一加性幂次拟设在积态 $\lvert 00\rangle$ 上的原始总和变为 $S_p \neq 1$；而在全局重归一化规则下，有理纠缠态 $\boldsymbol{\Psi} = \bigl(\begin{smallmatrix}3/5&0\\12/25&16/25\end{smallmatrix}\bigr)$ 经右乘 $\boldsymbol{\Psi}' = \boldsymbol{\Psi}\mathbf{R}_{345}$ 后，Alice 两行权重之比从 $(\frac{3}{5})^p / [(\frac{12}{25})^p + (\frac{16}{25})^p] = (\frac{3}{4})^p S_p^{-1}$ 变为 $[(\frac{9}{25})^p + (\frac{12}{25})^p] / (\frac{20}{25})^p = (\frac{3}{4})^p S_p$，行优势比严格乘上因子 $S_p^2 \neq 1$（特化至 $p = 3, 4$ 即令归一化边缘 $\tilde{P}_p(0_A)$ 分别从 $\frac{3375}{9199}$ 跳变为 $\frac{2457}{10457}$、从 $\frac{50625}{136897}$ 跳变为 $\frac{27297}{187297}$），对一切 $p > 0,\; p \neq 2$ 产生可观测的超光速边缘信令！（在超越该具体幂次拟设的一般操作重构文献中，S. Aaronson 2004［*arXiv:quant-ph/0401062*］独立考察了保 $p$-范数线性映射与修改概率规则下的信令效应，而 L. Masanes & M. P. Müller 2011［DOI `10.1088/1367-2630/13/6/063001`］则在无超光速信令复合系统框架［§II.D，式 (2)］下由含局域层析［§III 公设 2］在内的五项编号操作公设重构出量子与经典概率论，`文献结果`。）

3. **判据三：巴格曼不变量是三条 `1`-单形边的有向闭环迹（当不变量 $B(a,b,c)$ 非零时其辐角给出三射线几何相位），并与单纯及射流幂零恒等式并列对照（`LEAN ✓ · 无公理` + `LEAN ✓` + `手工推导`）**。量子力学中的潘查拉特纳姆—贝里立体角与巴格曼三射线不变量（格拉姆行列式一侧见 [`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter) 与 [`three_anchor_gram_det_formula`](lean:D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula)，巴格曼不变量一侧见 [`bargmann_path_product`](lean:D5/S3/Quantum/Information/BargmannImaginaryMaximizers.bargmann_path_product)、[`triple_bargmann_bloch`](lean:D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch)）同样不违背两两干涉：对同一单量子比特载体中非零三射线代表元 $a, b, c \in \mathbb{C}^2 \setminus \{0\}$（取左共轭线性内积 $\langle u, v\rangle := \operatorname{star}(u)\mathbin{\cdot_v} v$ 与归一化秩一投影 $P_u := \frac{u u^{\dagger}}{\lVert u\rVert^2}$），[`bargmann_path_product`](lean:D5/S3/Quantum/Information/BargmannImaginaryMaximizers.bargmann_path_product)（$n = 2$）归一化后恰等于**按同一定向依次复合的三条 `1`-单形成对内积闭环迹** $\operatorname{Tr}(P_a P_b P_c P_a) = \operatorname{Tr}(P_a P_b P_c)$（反向迹 $\operatorname{Tr}(P_a P_c P_b P_a) = \overline{B(a,b,c)}$ 取复共轭），而固定路径振幅下的三缝同屏 $I_3 \equiv 0$ 则由二阶星二次容斥律（[`sorkin_third_order_cancellation`](lean:D5/S3/Quantum/SorkinThirdOrder.sorkin_third_order_cancellation) 与（33.11.2））独立给出，与单纯两阶上边缘恒等式及 `Jet2` 步元三次幂归零形成结构并列对照：

   $$
   B(a, b, c) \;=\; \frac{\langle a, b\rangle\,\langle b, c\rangle\,\langle c, a\rangle}{\lVert a\rVert^2\,\lVert b\rVert^2\,\lVert c\rVert^2} \;=\; \operatorname{Tr}(P_a P_b P_c P_a), \qquad I_3(A,B,C) \equiv \mathbf{0} \;\;\bigl(\text{并列对照：}d_2 \circ d_1 = 0,\;\; \mathrm{Jet2.var}^3 \approx 0\bigr). \tag{33.11.5}
   $$

---

## 33.11.3 单形“边传波 vs 体成物”总合龙、有限有理见证审计与四层认识论封账 {#sec-ch33-11-3}

至此，“二次双端握手 $2x^2 = 1$”与“三次胞内成体 $3x^3 = 1$”在同一座单纯复形上各司其职、严丝合缝合龙（`MODEL` + `手工推导`）：

- **`0`-单形（顶点对角布居，$1\cdot x^1 = 1$）**：沿八卦限秩一坐标投影族 $P_i = \mathbf{e}_i\mathbf{e}_i^{\mathsf{T}}$（$i=1,\dots,8$）执行完全去相干捏合（$\eta = 1$，[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)）抹除全部 $56$ 条跨卦限非对角相干桥，仅余 $8$ 枚对角权重 $\sum_{i=1}^8 \Omega_{ii} = 1$；对**卦限支集两两不相交**（或由分辨路径的正交记录投影族直接捏合）的多缝通道，双缝与三缝干涉双双归零（$I_2 = 0,\; I_3 = 0$；若两道路径共享同一卦限基矢则仍保留该卦限内叠加）；
- **`1`-单形（跨胞圆弧传播边，二次配对 $p = 2$）**：自由传播波沿连接源与屏幕的一维边叠加，对称等幅基准 $2x^2 = 1$ 在二次扩域 $\mathbb{Q}(\sqrt{2})$（$x = \frac{1}{\sqrt{2}} \notin \mathbb{Q}$）上给出 $I_2(x, x) = 2x^2 = 1$，而在有理载体 $\mathbb{Q}^8$ 上取勾股双缝振幅 $(\frac{3}{5}, \frac{4}{5})$（$(\frac{3}{5})^2 + (\frac{4}{5})^2 = 1$）则给出精确有理成对干涉 $I_2 = \frac{24}{25} \neq 0$，且二次检测读数在全 $\mathbb{Q}^8$ 上恒令 $I_3 \equiv 0$；
- **`2/3`-单形（原胞腔体色禁闭，`MODEL`，$3\cdot x^3 = 1$）**：考察纯三次有理扩域 $\mathcal{R}_3 := \mathbb{Q}[x]/(3x^3 - 1)$（因逆生成元满足 $T^3 - 3 = 0$ 在素数 $3$ 处满足爱森斯坦不可约判据，$\mathcal{R}_3$ 为 $\mathbb{Q}$ 上三维可除域，基为 $\{1, x, x^2\}$）。任一元素 $\alpha = c_0 + c_1 x + c_2 x^2 \in \mathcal{R}_3$ 的左乘矩阵与有理行列式域范数精确给出：

$$
L_\alpha = \begin{pmatrix} c_0 & \frac{1}{3}c_2 & \frac{1}{3}c_1 \\[2pt] c_1 & c_0 & \frac{1}{3}c_2 \\[2pt] c_2 & c_1 & c_0 \end{pmatrix}, \quad N_{\mathcal{R}_3/\mathbb{Q}}(\alpha) = \det L_\alpha = c_0^3 + \frac{1}{3}c_1^3 + \frac{1}{9}c_2^3 - c_0 c_1 c_2 \in \mathbb{Q}, \quad q\bar{q} = x(3x^2) = \mathbf{1},\;\; 3q^3 = 3x^3 = \mathbf{1}. \tag{33.11.6}
$$

如（33.11.6）所示（`手工推导`），$q := x \notin \mathbb{Q}$（$\operatorname{Tr} = 0,\; N(x) = \frac{1}{3}$，在结构上呼应 [`su5_electric_charge_traceless`](lean:D5/S3/Quantum/Gauge/SU5SO10GrandUnification4D.su5_electric_charge_traceless) 的三份 $-\frac{1}{3}$ 对角电荷）与 $x^2 \notin \mathbb{Q}$（$\operatorname{Tr} = 0,\; N(x^2) = \frac{1}{9}$）均携带非零三次阶次，而乘积 $q\bar{q} = x\cdot(3x^2) = \mathbf{1} \in \mathbb{Q}$（$\bar{q} := 3x^2,\; N(3x^2) = 3$）与 $3q^3 = 3x^3 = \mathbf{1} \in \mathbb{Q}$（呼应 [`freudenthalCubic_homogeneous_degree_3`](lean:D5/S3/Quantum/Gauge/E6TrinificationUnification4D.freudenthalCubic_homogeneous_degree_3) 的三阶齐次性）精确落回有理标量子环 $\mathbb{Q}\cdot 1$。在 [@def-ch33-sorkin-simplex-edge-bulk-system] 单独设立的 **`MODEL` 有理标量单态准入公设与强子诠释**下，非标量激发禁闭于原胞腔内，唯有介子型 $q\bar{q}=1$ 与重子型 $3q^3=1$ 标量单态获准进入 `1`-单形自由传播振幅 $\boldsymbol{\psi} \in \mathbb{Q}^8$，并在二阶检测读数 $P_{\mathrm{det}}$ 下容许非零成对干涉 $I_2$ 而恒满足 $I_3 \equiv 0$。

| 单形层级与代数闭合律 | 几何载体与 `Octarcon` 槽位 | 自由度／范数结构 | 索尔金阶梯读数 | 物理显影角色（`MODEL`） |
| :--- | :---: | :---: | :---: | :--- |
| **`0`-单形顶点（$1x^1 = 1$）** | $8$ 枚对角顶点 $\Omega_{ii}$（$\eta = 1$） | $\sum_{i=1}^8 \Omega_{ii} = 1$ | 不相交支集下 $I_2 = 0,\; I_3 = 0$ | 捏合去相干经典粒子计数（`MODEL`） |
| **`1`-单形传播边（$p = 2$，$2x^2 = 1$）** | $56$ 条成对相干桥 $\Omega_{ij}$（$i \neq j$） | 双端握手 $\lvert\langle\phi\mid\psi\rangle\rvert^2$（$p=2$） | **$I_2$ 可非零，$\; I_3 \equiv 0$** | 跨胞自由波两两干涉与无信令锁（`MODEL`） |
| **`2/3`-单形胞腔体（$3x^3 = 1$）** | 胞内三次扩域 $\mathcal{R}_3 = \mathbb{Q}[x]/(3x^3-1)$ | $N(x)=\frac{1}{3},\; q\bar{q}=3q^3=1\in\mathbb{Q}$ | 胞内成物；出胞后 $I_3 \equiv 0$ | 夸克禁闭与色单态强子成体（`MODEL`，[§33.8](ch39-s09-unified-arc-forces-and-planck-convergence.md)） |

::: {.definition #def-ch33-sorkin-simplex-edge-bulk-system title="单形双端边传波与胞内三次体禁闭分工系统（MODEL）"}
在闭合三维原胞 `Octarcon`（$\mathcal{Q}_\Omega$，[§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md)）与有理数学框架（[§32.7](ch39-s35-infinity-free-transcendental-free-rational-mathematics.md)–[§32.8](ch39-s36-lean4-zero-axiom-omega-math-architecture.md)）下，定义**单形干涉—禁闭分工系统** $\mathfrak{S}_{\mathrm{I2/I3}} := \bigl(\mathbb{Q}^8,\, P_{\mathrm{det}},\, \mathcal{R}_3,\, \mathcal{R}_3^{\mathrm{singlet}}\bigr)$（整体及物理对位标为 **`MODEL`**）：

1. **`8 × 8` 去相干双端二次检测读数**：对八卦限有理振幅 $\boldsymbol{\psi} \in \mathbb{Q}^8$、探测器锚矢 $\mathbf{d} \in \mathbb{Q}^8$ 及物理有理去相干率 $\eta \in [0, 1] \cap \mathbb{Q}$，定义关于 $\boldsymbol{\psi}$ 严格二次齐次的二指标世界算符读数（由于关于 $\boldsymbol{\psi}$ 为二阶二次型，在固定 $(\mathbf{d}, \eta \in [0, 1] \cap \mathbb{Q})$ 下全 $\mathbb{Q}^8$ 上已直接给出 $I_3(A, B, C; \eta) \equiv 0$，且该多项式恒等式形式上对任意 $\eta \in \mathbb{Q}$ 亦成立）：

   $$
   P_{\mathrm{det}}(\boldsymbol{\psi}; \mathbf{d}, \eta) \;:=\; \sum_{i=1}^8 d_i^2 \psi_i^2 \;+\; (1 - \eta)\!\!\sum_{1 \le i \neq j \le 8}\!\! d_i d_j \psi_i \psi_j \;=\; \eta\sum_{i=1}^8 d_i^2 \psi_i^2 \;+\; (1 - \eta)\Bigl(\sum_{i=1}^8 d_i \psi_i\Bigr)^2; \tag{33.11.7}
   $$

2. **胞内三次成体单态准入独立公设（`MODEL`）**：原胞内部代数取 $\mathcal{R}_3 := \mathbb{Q}[x]/(3x^3 - 1)$，并另行设定有理标量子环 $\mathcal{R}_3^{\mathrm{singlet}} := \mathbb{Q}\cdot 1 = \{c_0 + 0\cdot x + 0\cdot x^2 : c_0 \in \mathbb{Q}\} \subset \mathcal{R}_3$ 为准入门——规定唯有零阶有理标量单态（模型中对位介子型 $x\cdot 3x^2 = 1$ 与重子型 $3x^3 = 1$）获准进入 `1`-单形自由传播振幅空间 $\mathbb{Q}^8$，而一切 $c_1 \neq 0$ 或 $c_2 \neq 0$ 的非标量元素在模型中解释为胞内禁闭激发。
:::

::: {.example #ex-ch33-sorkin-pairwise-interference-witness-audit title="定量核验：索尔金三阶相消、三次破坏反例、(3,4,5) 边缘旋转、8 × 8 Octarcon 去相干与 3x³ = 1 单态五联复算"}
我们在零浮点近似的纯整数与精确有理算术下，逐项复核本节全部五组定量见证（`手工推导` / `NUM`）：

1. **见证一（二次律 $p = 2$ 成对干涉与 $125$ 组整三元全零核验）**：取 $(a, b) = (2, 3)$，双缝交叉项给出 $I_2(2, 3) = (2+3)^2 - 2^2 - 3^2 = 25 - 4 - 9 = \mathbf{12} \neq 0$；遍历整数盒 $\{-2, -1, 0, 1, 2\}^3$ 全部 $5^3 = \mathbf{125}$ 组三元组 $(a, b, c)$，容斥余项恒满足：

   $$
   \forall (a, b, c) \in \{-2,-1,0,1,2\}^3,\qquad (a+b+c)^2 - (a+b)^2 - (b+c)^2 - (c+a)^2 + a^2 + b^2 + c^2 \;=\; \mathbf{0} \quad (\mathbf{125 / 125});
   $$

2. **见证二（带号与绝对值三次规则双重破缺核验）**：对 $(1, 2, 3)$、相消输入 $(1, -2, 0)$ 与等幅输入 $(1, 1, 1)$ 分别求值，三次幂与绝对三次幂双双失守：

   $$
   I_3^{(3)}(1, 2, 3) = 216 - (27 + 125 + 64) + (1 + 8 + 27) = \mathbf{36} \neq 0, \qquad P_3([1, -2, 0]) = \mathbf{-1} < 0, \qquad I_3^{\lvert 3\rvert}(1, 1, 1) = 27 - 24 + 3 = \mathbf{6} \neq 0;
   $$

3. **见证三（$(3, 4, 5)$ 远端正交旋转积态原始归一与纠缠边缘无信令核验）**：统一采用右乘变换 $\boldsymbol{\Psi}' = \boldsymbol{\Psi}\mathbf{R}_{345}$。在积态 $\lvert 00\rangle$（$\boldsymbol{\Psi}_0 = \operatorname{diag}(1,0)$）上，$0_A$ 行 $(1, 0)\mathbf{R}_{345} = (\frac{3}{5}, -\frac{4}{5})$ 的未归一原始边缘和 $\lvert\frac{3}{5}\rvert^p + \lvert-\frac{4}{5}\rvert^p$ 在 $p = 2$ 守恒为 $\frac{9}{25} + \frac{16}{25} = \mathbf{1}$，而在 $p = 3, 4$ 分别跌至 $\mathbf{\frac{91}{125}}$（亏损 $-\frac{34}{125}$）与 $\mathbf{\frac{337}{625}}$（亏损 $-\frac{288}{625}$），显露原始归一化随远端基底破缺；在有理单位纠缠态 $\boldsymbol{\Psi} = \bigl(\begin{smallmatrix}3/5&0\\12/25&16/25\end{smallmatrix}\bigr) \mapsto \boldsymbol{\Psi}\mathbf{R}_{345} = \bigl(\begin{smallmatrix}9/25&-12/25\\20/25&0\end{smallmatrix}\bigr)$ 上，全局归一化边缘 $\tilde{P}_p(0_A)$ 在 $p = 2$ 恒为 $\mathbf{\frac{9}{25}}$，而在 $p = 3$ 从 $\frac{3375}{3375+5824} = \mathbf{\frac{3375}{9199}}$ 跳变为 $\frac{2457}{2457+8000} = \mathbf{\frac{2457}{10457}}$，在 $p = 4$ 从 $\frac{50625}{50625+86272} = \mathbf{\frac{50625}{136897}}$ 跳变为 $\frac{27297}{27297+160000} = \mathbf{\frac{27297}{187297}}$，直接违背无超光速信令；

4. **见证四（`8 × 8` `Octarcon` 算符 `8 + 56 = 64` 三档去相干与免商集 `IntRatio` 清分母核验）**：取支集两两不相交的三缝卦限矢 $\boldsymbol{\psi}_A = (2,0,0,1,0,0,0,0)$（和 $s_A = 3$，对角模方 $5$）、$\boldsymbol{\psi}_B = (0,3,0,0,-1,0,0,0)$（$s_B = 2$，模方 $10$）、$\boldsymbol{\psi}_C = (0,0,-2,0,0,2,0,0)$（$s_C = 0$，模方 $8$）与全一锚矢 $\mathbf{d} = (1,\dots,1)$。代入（33.11.7）得 $P_A(\eta) = 9 - 4\eta,\, P_B(\eta) = 4 + 6\eta,\, P_C(\eta) = 8\eta$ 及 $P_{AB}(\eta) = 25 - 10\eta,\, P_{BC}(\eta) = 4 + 14\eta,\, P_{CA}(\eta) = 9 + 4\eta,\, P_{ABC}(\eta) = 25 - 2\eta$（其中正交对 $I_2(A, C; \eta) \equiv 0$），故在 $\eta \in \{0, \frac{1}{3}, 1\}$ 及免商集 `IntRatio`（$\eta = p/q,\, q > 0$）清分母形式下：

   $$
   I_2(A, B; \eta) = 12(1 - \eta)\big|_{\eta = 0, \frac{1}{3}, 1} = \mathbf{(12,\; 8,\; 0)}, \qquad q\,I_2\Bigl(A, B; \frac{p}{q}\Bigr) = 12(q - p) \in \mathbb{Z}, \qquad q\,I_3\Bigl(A, B, C; \frac{p}{q}\Bigr) \equiv \mathbf{0} \in \mathbb{Z};
   $$

5. **见证五（巴格曼有向闭环迹与 $\mathbb{Q}[x]/(3x^3 - 1)$ 单态核验）**：对实三射线 $a = (1,0,0,0),\, b = (1,1,0,0),\, c = (1,0,1,0)$，成对保真度为 $\kappa_{ab} = \frac{1}{2},\, \kappa_{ac} = \frac{1}{2},\, \kappa_{bc} = \frac{1}{4}$，$B(a,b,c) = \frac{1\cdot 1\cdot 1}{1\cdot 2\cdot 2} = \mathbf{\frac{1}{4}}$，归一化三射线格拉姆余量 $1 + 2\cdot\frac{1}{4} - \frac{1}{2} - \frac{1}{2} - \frac{1}{4} = \mathbf{\frac{1}{4}}$；对高斯有理三射线 $a=(1,0),\, b=(1,1),\, c=(1,i)$，正向迹 $\operatorname{Tr}(P_a P_b P_c P_a) = B(a,b,c) = \mathbf{\frac{1+i}{4}}$，反向迹 $\operatorname{Tr}(P_a P_c P_b P_a) = \mathbf{\frac{1-i}{4}} = \overline{B}$；在 $\mathcal{R}_3 = \mathbb{Q}[x]/(3x^3 - 1)$ 中，$N(x) = \frac{1}{3},\, N(x^2) = \frac{1}{9} \notin \mathbb{Z}$，而 $x(3x^2) = \mathbf{1}$ 与 $3x^3 = \mathbf{1}$ 精确闭合为有理单位标量。

| 定量见证审计项 | 输入配置与测试域 | 精确有理／整数计算结果 | 物理与几何判据结论 |
| :--- | :---: | :---: | :--- |
| **1. 二次玻恩律 $p = 2$** | $(2,3)$ 及 $\{-2,\dots,2\}^3$（`125` 组） | $I_2(2,3) = \mathbf{12}$；`125 / 125` 组 $I_3 = \mathbf{0}$ | 可现成对干涉，三阶恒零 |
| **2. 三次律 $p = 3$ 破缺** | $(1,2,3)$、$(1,-2,0)$ 与 $\lvert\cdot\rvert^3(1,1,1)$ | $I_3^{(3)}=\mathbf{36}$；$P_3=\mathbf{-1}<0$；$I_3^{\lvert 3\rvert}=\mathbf{6}$ | 负权重鞍点与残留三阶项 |
| **3. $(3,4,5)$ 远端旋转双边缘** | $\lvert 00\rangle$ 原始和与纠缠态 $\boldsymbol{\Psi}$ 归一化边缘 | $p=2:\mathbf{1},\mathbf{\frac{9}{25}}$；$p=3:\mathbf{\frac{91}{125}},\mathbf{\frac{3375}{9199}\!\to\!\frac{2457}{10457}}$；$p=4:\mathbf{\frac{337}{625}},\mathbf{\frac{50625}{136897}\!\to\!\frac{27297}{187297}}$ | 唯 $p=2$ 兼保积态原始归一与纠缠无信令 |
| **4. `8 × 8` `Octarcon` 去相干** | 不相交支集 $\boldsymbol{\psi}_{A,B,C} \in \mathbb{Z}^8$，$\eta \in \{0, \frac{1}{3}, 1\}$ | $I_2(A,B;\eta) = \mathbf{12, 8, 0}$；全档 $I_3(\eta) \equiv \mathbf{0}$ | `56` 桥退相干全程保持 $I_3 = 0$ |
| **5. 巴格曼环迹与 $\mathcal{R}_3$ 单态** | 实／高斯有理三射线；$\mathbb{Q}[x]/(3x^3-1)$ | $B=\mathbf{\frac{1}{4}}$，$\operatorname{Tr}(P_a P_b P_c)=\mathbf{\frac{1+i}{4}}$；$q\bar{q}=3q^3=\mathbf{1}$ | 三边有向成环，单态落回 $\mathbb{Q}\cdot 1$ |
:::

::: {.remark #rem-ch33-sorkin-epistemic-boundary title="多阶量子干涉理论、三缝实验检验与胞内色禁闭的四层认识论边界审计（文献结果 / OPEN）"}
本节关于两两干涉、索尔金三阶相消与单形边体分工的全部结论严格遵循四层认识论边界：

1. **第一层——蓝色零公理与绿色通用 Lean 4 内核锚点（`8` 项蓝色 `LEAN ✓ · 无公理` $+$ `16` 项绿色 `LEAN ✓`）**：在本版锁文件解析出的提交与官方声明公理测量后端下，[@thm-ch33-sorkin-omega-axiom-free-anchors] 的 $8$ 条声明满足 `declarations[<gid>].axioms = []`，锁定正交半步三射线余量 $\frac{1}{4}$、`IntRatio` 三元载体 `Jet2` 在 `Jet2.Equivalent` 下的腰点射流与步元三次幂归零、单纯闭环零和与两阶上边缘幂零正合及赫维茨十二核模方恒四；[@thm-ch33-sorkin-born-nosignaling-bargmann-confinement-anchors] 的 $16$ 条通用冻结声明（其中两项规范声明显式记录 `[Classical.choice, Quot.sound, propext]`，其余十四项属未单列公理字段的通用冻结定理）锁定交换星环索尔金三阶相消 `sorkin_third_order_cancellation`、平行四边形律、共同相位多项式分类（仅凭共同相位不变性允许高阶偶次生成元多项式，而当同时满足二次齐次、实值与共同相位不变性 `Invariant p` 时共同给出唯一厄米矩阵 $H$，且当且仅当多项式非负时 $H$ 半正定）、有限维秩一玻恩握手配对、`trace_local_right` 右局域等距偏迹不变、有限维环境记录通道 `partialTraceEnv (recording * rho * recordingᴴ)` 与整矩阵哈达玛乘积恒等式及有限完备记录捏合函数幂等律、三锚格拉姆与巴格曼成对内积闭环乘积、$-\frac{1}{3}$ 三色电荷消迹及三次弗罗伊登塔尔齐次性；

2. **第二层——量子概率公理化、高精度多路径实验与夸克色禁闭经典文献（`文献结果`，超出上述冻结声明的部分未在本书形式化）**：概率模平方律、平行四边形内积刻画与闭子空间迹测度定理源于 M. Born（*Z. Phys.* **37**, 863, 1926）、P. Jordan & J. von Neumann（*Ann. of Math.* **36**, 719, 1935）与 A. M. Gleason（*J. Math. Mech.* **6**, 885, 1957）；多顶点规范不变射线环积源于 V. Bargmann（*J. Math. Phys.* **5**, 862, 1964）；量子测度论高阶干涉阶梯 $I_k$ 由 R. D. Sorkin（*Mod. Phys. Lett. A* **9**, 3119, 1994）提出，实际狭缝跨掩码孔径近场边界效应分析见 R. Sawant, J. Samuel, A. Sinha, S. Sinha & U. Sinha（*Phys. Rev. Lett.* **113**, 120406, 2014，DOI `10.1103/PhysRevLett.113.120406`），高精度实验偏差上界见 U. Sinha, C. Couteau, T. Jennewein, R. Laflamme & G. Weihs（*Science* **329**, 418, 2010，DOI `10.1126/science.1190545`，三缝归一化界 $\lvert\kappa_3\rvert < 10^{-2}$）与 T. Kauten 等人（*New J. Phys.* **19**, 033017, 2017，DOI `10.1088/1367-2630/aa5d98` §2 及表 3：在抑制近场效应的五路径干涉仪路径组合三阶统计中，经探测器非线性校正后的三阶不确定度在相干激光态为 $3.1\times 10^{-5}$、预示单光子态为 $1.6\times 10^{-3}$）；关于 $p \neq 2$ 规则的文献分析，S. Aaronson（*arXiv:quant-ph/0401062*, 2004）考察了保 $p$-范数线性变换与修改规则下的信令效应，而 L. Masanes & M. P. Müller（*New J. Phys.* **13**, 063001, 2011，DOI `10.1088/1367-2630/13/6/063001`）在无超光速信令复合系统框架（§II.D，式 (2)）下由含局域层析（§III 公设 2）在内的五项编号操作公设重构出量子与经典概率论；组元夸克方案源于 M. Gell-Mann（1964）—G. Zweig（1964），色三元组夸克与胶子八重态 $\mathrm{SU}(3)_C$ 理论见 H. Fritzsch, M. Gell-Mann & H. Leutwyler（*Phys. Lett. B* **47**, 365, 1973，DOI `10.1016/0370-2693(73)90625-4`），强耦合晶格规范面积律禁闭论证见 K. G. Wilson（*Phys. Rev. D* **10**, 2445, 1974，DOI `10.1103/PhysRevD.10.2445`）；

3. **第三层——有限精确整数与免商集有理对账（`手工推导` / `NUM`）**：（33.11.2）–（33.11.7）的容斥系数消去、$(3, 4, 5)$ 有理旋转积态原始归一破缺与纠缠边缘无信令分岔、$\mathcal{R}_3 = \mathbb{Q}[x]/(3x^3 - 1)$ 的行列式范数 $c_0^3 + \frac{1}{3}c_1^3 + \frac{1}{9}c_2^3 - c_0 c_1 c_2$ 以及 [@ex-ch33-sorkin-pairwise-interference-witness-audit] 的全部五项见证与 `IntRatio` 清分母恒等式均由精确整数与有理代数直接核验；

4. **第四层——单形边体分工模型与五大开放前沿（`MODEL` / `OPEN`）**：单形“边传波（$2x^2 = 1$）vs 胞内体成物（$3x^3 = 1$）”统一系统 $\mathfrak{S}_{\mathrm{I2/I3}}$（[@def-ch33-sorkin-simplex-edge-bulk-system]）及双端握手同[§31.9](ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md)二元反射的结构类比属本书 **`MODEL`** 理论综合；而单次实验测量记录的动力学选支实现（[§34.8](ch34-s20-single-outcome-and-attractor-basins.md) [@prob-ch34-single-outcome-realization]）、连续统四维 $\mathrm{SU}(3)_C$ 杨—米尔斯质量间隙严格证明与标准模型三代连续耦合参数导出（[@prob-ch34-sm-generations-and-couplings]）、AF-GUT 重整化群跑动阈值与质子稳定性界（[@prob-ch39-af-gut-threshold-and-proton-stability]）、连续四维爱因斯坦引力涌现（[@prob-ch34-gravity-dynamics-and-coupling]），以及更重复合强子／大分子物质波与强引力弯曲时空背景下的超高精度索尔金 $I_3$ 实验上界，均诚实保持红色 **`OPEN`**。
:::

至此，第三十三章全部十一节与整个**第八部（第 29–33 章）**从极小三角弧面体、内割弦微积分、黎曼路径积分、闭合 `Klein64` 三维空间直至万力归弧、均匀三维场切面与两两干涉锁的整幅几何长卷圆满收官：

$$
\begin{aligned}
\text{跨胞 }1\text{-单形传播边（}p = 2,\; 2x^2 = 1\text{）}\quad &w(\psi \leftrightarrow \phi) = \lvert\langle\phi \mid \psi\rangle\rvert^2 \;\;(I_2\;\text{可非零},\; I_3 \equiv \mathbf{0}) \;\xrightarrow{\mathtt{MODEL}\text{ 八卦限有理载体 }\mathbb{Q}^8}\; \mathbf{\Omega}_{64} \in \mathbb{Q}^{8 \times 8}\;(\mathbf{8 + 56 = 64}), \\
\text{胞内 }2/3\text{-单形腔体（MODEL，}3x^3 = 1\text{）}\quad &\mathcal{R}_3 = \mathbb{Q}[x]/(3x^3 - 1) \;\Longrightarrow\; N(x) = \frac{1}{3}\;\text{（单态门下禁闭）},\quad q\bar{q} = 3q^3 = \mathbf{1} \in \mathbb{Q}\;\text{单态出胞!}
\end{aligned}
$$

在本书的单形分工模型（`MODEL`）中，原胞腔内的三次闭合 $3x^3 = 1$ 给出了色单态强子成体的代数图景，而原胞之间的 `1`-单形双端共轭握手（$p = 2$）则由精确算术与冻结定理锚定出严守因果无信令的成对量子相干之海。手握这枚 `8 × 8` 世界算符与清晰的观测切面，现在让我们推开第九部的大门——翻开 **[第三十四章 万物皆为观察者与受限认知闭环](ch33-all-beings-observers-and-mutual-attractors.md)**！

::: {.viz src="sorkin-pairwise-interference-vs-cubic-confinement-sandbox" height="620"}
完整实验室（`OMEGA//SORKIN-I3`）：围绕玻恩二次双端握手（$p = 2$）与原胞内三次体禁闭（$3x^3 = 1$）的单形分工串联五张递进实验卡（`sorkin-three-slit-eight-mask-cancellation`、`convex-positivity-vs-cubic-negative-saddle`、`pythagorean-345-no-signaling-lock`、`bargmann-three-edge-loop-and-world-op64`、`simplex-edge-wave-vs-cubic-baryon-confinement`）与三缝 $A, B, C$ 开关、$2^3 = 8$ 掩模选择、四档幂次强度法则（$p = 2: (\sum\psi)^2$、$p = 3: (\sum\psi)^3$、$p = 3: \lvert\sum\psi\rvert^3$、$p = 4: (\sum\psi)^4$）及去相干率 $\eta$ 控制；双透镜切换在「`双端圆弧与单形几何读法`」与「`三缝干涉与无信令实验读法`」间原地对照而不改变物理状态；青色绘制两两玻恩干涉桥、打开的狭缝、$I_3 \equiv 0$ 二次条纹与 $(3, 4, 5)$ 旋转下守恒的未重整边缘幂和，品红绘制假想高次法则留下的三阶残差、负概率鞍坑、未重整边缘幂和亏损与去相干剥离的非对角质量，紫色绘制对角顶点槽、巴格曼三边闭环与 $\mathbb{Q}[x]/(3x^3 - 1)$ 禁闭腔，墨色绘制挡板、探测屏、参照球与经典单缝和，琥珀色专用于当前选项与舞台拖动进度手柄 `#stageHandle`，红色严格限于依据栏 `#basis` 与抽屉 `#drawerEvidence` 中的未决 `OPEN` 边界（[@prob-ch34-single-outcome-realization]、[@prob-ch34-sm-generations-and-couplings]、[@prob-ch39-af-gut-threshold-and-proton-stability]）。
:::
