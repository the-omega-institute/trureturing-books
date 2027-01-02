# 附录 G 稳定子多面体之外：马约拉纳编码、克利福德魔性与转向 {#sec-appendix-g}

在正文的几何脉络中，我们已经从五条彼此呼应的路径触及了有限维量子结构的代数骨架：[第十章](ch10-gram-geometry-and-order.md)剖析了对易顺序、相容格拉姆几何与双比特泡利花边图（doily）的语境奇偶约束；[第十三章](ch13-entanglement-and-chsh.md)揭示了双量子比特余弦圆弧如何突破贝尔（CHSH）折线上界，并把远端条件态塑造成转向椭球；[第十四章](ch14-cloning-codes-and-braids.md)与[14.2 节](ch14-s02-pauli-syndromes.md)建立了广义泡利字综合征与稳定子纠错码的辛正交判据；[第十六章](ch16-qsvt-walks-and-compilation.md)与[16.3 节](ch16-s08-finite-gate-polytopes.md)展示了离散门集如何在三维球面上张成有限割圆多面体；[附录 B](appendix-b.md)则系统汇总了克利福德几何代数 $\mathrm{Cl}_{3,0}(\mathbb{R})$ 的分级基片、异或乘法表与二元辛相空间字典。

一旦把目光投向**稳定子多面体与局域隐态模型的边界之外**，五个紧咬有限维可计算表征的核心数学问题便接踵而至：

1. **有限模数马约拉纳稳定子码的距离上限**：在二元自正交校验子空间含全 $1$ 宇称向量且保有正逻辑维数的条件下，$n \le 14$ 个马约拉纳模式能否容身码距至少为 $4$ 的二元编码？
2. **离散相空间魔性的张量复合律**：当两个单比特密度态都落在布洛赫球赤道平面（$Z$ 分量为 $0$）时，双比特离散 Wigner $\ell^1$ 距离是否遵循精确的乘性复合定律？
3. **非赤道张量缺额的可分解性边界**：一旦第二个单比特因子离开赤道进入正卦限，双比特张量距离与乘性基线之间的缺额（deficit）还能否统一写成“首因子距离乘单变量函数”的因式分解？
4. **奇素数维克利福德三阶矩的逐点正性检验**：在奇素数维量子系统中，任意归一纯态在任意随机拉格朗日子空间置换算子上的三阶矩迹 $\kappa$，是否如 Zhu、Mao 与 Yi（2024）猜想 2 的逐点条款所断言的那样恒满足逐点区间界 $0 \le \kappa \le 1$？
5. **三设置泡利转向的椭球中心临界半径**：在双量子比特系统中，Bob 条件转向椭球中心长度 $t = \|\vec{c}_B\|$ 究竟在哪个尖锐阈值处截断三正交设置转向参数 $F_3 > 1$ 的违背能力？

本附录以纯有限维矩阵手算与已冻结的五条 Lean 4 内核定理（验证边界见[附录 C](appendix-c.md)）逐一回答上述问题。这五个问题都出自已发表文献：问题 1 见 M. B. Hastings（*Quantum Inf. Comput.* **17**, 2017），问题 2 是 S. Dutta 与 Tushar 在 *A Phase-Space Geometric Measure of Magic in Qubit Systems* 中的猜想 5.6，问题 3 在严格正卦限内检验其猜想 5.5 的因式分解条款（[arXiv:2603.20792v4](https://arxiv.org/abs/2603.20792v4)），问题 4 是 H. Zhu、C. Mao 与 C. Yi 的 *Third moments of qudit Clifford orbits and 3-designs based on magic orbits*（[arXiv:2410.13575v1](https://arxiv.org/abs/2410.13575v1)）猜想 2 的逐点条款，问题 5 来自 A. F. Ducuara、C. E. Susa 与 P. Skrzypczyk（*Phys. Rev. A* **110**, 022435, 2024）。需要先行申明认识论边界：这五节串联的共同主线是**有限维代数与凸几何表征的可达边界与精确反例**，本书**不声称**二元编码汉明重、单双比特 Wigner $\ell^1$ 距离、奇素数维克利福德三阶矩与双比特三设置转向参数这五种量在资源论意义下互为充要条件。

G.7 至 G.17 另收十一节手工推导的技术证明（G.15 有两处清单、G.17 中 $N=3$ 的分类是计算机辅助的证明；[G.16](appendix-g-s16-three-setting-shortfall.md) 与 [G.17](appendix-g-s17-stabilizer-product-families.md) 各成一页），G.7、G.8、G.10 与 G.16 服务于[第 39.12 节](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md)，G.9 服务于[第 39.13 节](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)，G.11 服务于[第 38.18 节](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-native-joint-sixth-moments)，G.12 服务于[第 39.17 节](ch39-s47-falsifiable-physical-predictions-vs-continuum-qft-and-flat-lattice.md)，G.13 服务于[第 39.2 节](ch39-s25-axiom-omega-five-tier-deduction-cascade.md)，G.14、G.15 与 G.17 服务于[第 39.3 节](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md)；它们不在上述五条 Lean 定理之列。

---

## G.1 十四模以内马约拉纳码的低重逻辑算子 {#sec-appendix-g-1}

沿用[附录 B](appendix-b.md)的实克利福德生成元语言（文献背景，仅作物理动机说明）：设 $n$ 个马约拉纳费米算子 $\gamma_0, \dots, \gamma_{n-1}$ 满足 $\gamma_i^2 = I$ 与反对易律 $\gamma_i \gamma_j = -\gamma_j \gamma_i$（$i \neq j$）。二元指示串 $x : \operatorname{Fin} n \to \operatorname{ZMod} 2$ 标记单项式乘积中出现的模式指标；当两个指示串的汉明重均为偶数时，对应马约拉纳单项式对易当且仅当两串重合的位数为偶数，即模 $2$ 标准坐标内积为零。若稳定子校验子空间 $c$ 包含代表总费米子宇称的全 $1$ 向量 $\mathbf{1} = (1, \dots, 1)$，且编码至少携带一个非平凡逻辑自由度（$2 \dim_{\mathbb{F}_2} c < n$），任何落在正交补 $c^\perp \setminus c$ 中的向量 $v$ 都代表一个与全部校验算子对易、却不属于稳定子本身的非平凡逻辑算子；此类算子的最小汉明重决定了该二元马约拉纳码能否抵御任意单模与双模联合错误（码距 $\ge 4$ 要求 $c^\perp \setminus c$ 中无汉明重小于 $4$ 的元素）。

在进入一般定理前，先用 $n = 4$ 的最小非平凡情形亲手验算这一代数结构。取四模二元空间 $(\operatorname{Fin} 4 \to \operatorname{ZMod} 2)$，令一维子空间 $c = \operatorname{span}_{\operatorname{ZMod} 2}\{\mathbf{1}\}$，其中 $\mathbf{1} = (1, 1, 1, 1)$：

1. **自正交与总宇称检验**：在 $\operatorname{ZMod} 2$ 中，$\mathbf{1} \cdot \mathbf{1} = 1 + 1 + 1 + 1 = 4 \equiv 0 \pmod{2}$，零向量与自身及 $\mathbf{1}$ 的点积亦为 $0$，故 $c$ 自正交且含全 $1$ 向量；同时 $\dim_{\operatorname{ZMod} 2} c = 1$，满足 $2 \times 1 = 2 < 4 = n$。
2. **显式低重逻辑算子**：考察二元向量 $v = (1, 1, 0, 0)$。它与生成元 $\mathbf{1}$ 的点积为 $\mathbf{1} \cdot v = 1 + 1 + 0 + 0 = 2 \equiv 0 \pmod{2}$，故 $v \in c^\perp$；但 $c = \{(0,0,0,0), (1,1,1,1)\}$，显然 $v \notin c$。计算汉明重得 $\operatorname{wt}(v) = 2 < 4$，直接击穿距离 $4$ 的要求。

为精确陈述 $n \le 14$ 的一般结论，对齐源码模块 `BinaryCharacterCodeDuality` 与 `MajoranaFourteenModeDistanceFour` 中的形式定义：

- 在任意交换半环 $K$ 与有限指标集 $I$（`[Fintype I]`）上，**标准坐标双线性配对** `standardCoordinatePairing K I` 定义为逐分量点积 $\sum_{i \in I} x_i y_i$，子模 `space` 的**特征正交补** `characterOrthogonalComplement K space` 定义为关于该配对与 `space` 正交的子模（在 $K = \operatorname{ZMod} 2$ 上即 $\{v \mid \forall x \in c,\, x \cdot v = 0\}$）；
- 二元子模 $c : \operatorname{Submodule} (\operatorname{ZMod} 2) (\iota \to \operatorname{ZMod} 2)$ 满足**自正交谓词** `IsSelfOrthogonal c`，当且仅当对任意 $x \in c$ 与 $y \in c$ 均有 $x \cdot y = 0$；
- 向量 $v$ 的汉明重由 `hammingNorm v`（非零坐标个数）度量。

::: {.theorem #thm-appg-majorana-fourteen-bound title="十四模以内马约拉纳码的低重逻辑算子" lean="D5/S3/Quantum/Codes/MajoranaFourteenModeDistanceFour.result"}
对任意自然数 $n \le 14$ 及任意二元线性子空间 $c : \operatorname{Submodule} (\operatorname{ZMod} 2) (\operatorname{Fin} n \to \operatorname{ZMod} 2)$，若 $c$ 满足 `IsSelfOrthogonal c`、全一向量 $(\text{fun } \_ \Rightarrow 1) \in c$，且

$$
2 \cdot \operatorname{finrank}_{\operatorname{ZMod} 2}(c) < n,
$$

则存在 $v \in \operatorname{characterOrthogonalComplement} (\operatorname{ZMod} 2)\, c$，使得 $v \notin c$ 且 $\operatorname{hammingNorm}(v) < 4$。
:::

::: proof
设 $n \le 14$ 且子空间 $c$ 满足自正交、$(\text{fun } \_ \Rightarrow 1) \in c$ 与 $2 \cdot \operatorname{finrank}_{\operatorname{ZMod} 2}(c) < n$。由 $(\text{fun } \_ \Rightarrow 1) \in c$ 及自正交性可知 $(\text{fun } \_ \Rightarrow 1) \cdot (\text{fun } \_ \Rightarrow 1) = 0 \in \operatorname{ZMod} 2$，故 $n$ 必为偶数，且正交补中一切向量的汉明重均为偶数；结合维数不等式 $2 \dim c < n$ 可排除 $n = 0$ 与满秩自对偶边界 $\dim c = n/2$，将可能的参数 $(n, \dim c)$ 压缩到 $n \in \{4, 6, 8, 10, 12, 14\}$ 的有限列表。反证假设 $c^\perp \setminus c$ 中所有向量重均至少为 $4$（从而最小非零偶重至少为 $4$），源码结合坐标双线性对偶、重量分布约束与子码约化逐一排除 $n \le 14$ 下全部候选维数，证明必存在 $v \in c^\perp \setminus c$ 满足 $\operatorname{hammingNorm}(v) < 4$。完整证明由 Lean 内核检查。
:::

阅读 [@thm-appg-majorana-fourteen-bound] 时须严守两条边界：

1. **这是不可能定理（阻断定理），绝非存在性构造**：该定理证明在 $n \le 14$、自正交、含全 $1$ 向量且 $2\dim c < n$ 的整族二元编码中，**不存在**最小逻辑重至少为 $4$ 的编码（因为总会漏出重 $< 4$ 的非稳定子正交元；由偶重性可知其重实为 $2$）。严禁把标题或结论误读成“已在十四模内构造出距离为 $4$ 的马约拉纳码”。作为文献与手算对照（不计入本条冻结声明）：一旦跨过 $n = 14$ 来到下一个偶数模数 $n = 16$，一阶 Reed–Muller 码 $RM(1, 4) \subset \mathbb{F}_2^{16}$ 维数为 $5$（$2 \times 5 = 10 < 16$），含全 $1$ 向量且所有码字重属于 $\{0, 8, 16\}$ 因而自正交，其正交补 $RM(2, 4)$ 的最小非零汉明重恰为 $4$——这正是上界 $n \le 14$ 不可随意放宽的代数原因。
2. **离散二元代数与连续物理实现的边界**：定理前提中的 $2 \cdot \operatorname{finrank}_{\operatorname{ZMod} 2}(c) < n$ 不可删去（$n = 4, c = \operatorname{span}\{1100, 0011\}$ 满足 $c^\perp = c$，此时集合 $c^\perp \setminus c$ 为空），自正交性也不可删去（$n = 12$ 时取 $c$ 由全 $1$ 向量与 $\mathbb{F}_2^4$ 中十二个互异点的四个坐标函数张成，则 $\dim c = 5$；任意一、二、三个形如 $(1, p)$ 的互异列之和非零，故 $c^\perp$ 中没有重 $1, 2, 3$ 的向量）。前提 $(\text{fun } \_ \Rightarrow 1) \in c$ 则是多余的：对每个 $n \le 15$ 与每个满足 $2\dim c < n$ 的自正交码 $c$，结论照样成立，而 $n = 16$ 时已被上一条的 $RM(1, 4)$ 打破。证明如下（`手工推导`）：反设 $c^\perp \setminus c$ 的向量重均至少为 $4$，记 $\mathbf{1}$ 为全 $1$ 向量，它总在 $c^\perp$ 中。若 $n$ 为偶数且 $\mathbf{1} \notin c$，把 $\mathbf{1}$ 添入 $c$ 不会给 $c^\perp \setminus c$ 增加元素，维数不等式仍成立时直接用本定理；否则 $\dim c = n/2 - 1$，取奇重的 $a \in c^\perp$，则 $\{(x, 0)\} \cup \{(x + a + \mathbf{1}, 1)\}$（$x \in c$）是长 $n + 1$ 的自正交码，维数为 $n/2$，且同样满足反设，问题化为奇数长。若 $n$ 为奇数，可把 $c$ 扩成维数 $(n-1)/2$ 的自正交码（同样不会给 $c^\perp \setminus c$ 增加元素），此时 $c^\perp \setminus c = \mathbf{1} + c$ 全为奇重，故重至少为 $5$，$c$ 的重至多为 $n - 5$；MacWilliams 恒等式在 $n \le 13$ 时没有非负解，在 $n = 15$ 时只剩重 $0, 6, 8, 10$ 各有 $1, 70, 15, 42$ 个码字，但自正交码中重被 $4$ 整除的码字构成指数至多为 $2$ 的子群，应有 $64$ 或 $128$ 个而不是 $16$ 个，矛盾。同时，本结论纯属有限二元线性码定理，不自动给出连续时间费米子哈密顿动力学或实验硬件容错阈值。

---

## G.2 赤道态的 Wigner 距离张量规则 {#sec-appendix-g-2}

编码子空间刻画的是稳定子群的不变投影面；而在[第十六章 16.3 节](ch16-s08-finite-gate-polytopes.md)中，通用量子门之所以必须借助 $T$ 门冲出克利福德多面体，是因为纯克利福德演化无法凭空制造非稳定子“魔性（magic）”。在单量子比特与双量子比特层面上，如何用离散相空间上的 $\ell^1$ 几何精确度量一个量子态偏离稳定子凸包的距离？

我们严格对齐源码模块 `FiniteDimensional`、`PauliMatrix`、`BinaryStabilizerLocalInequivalence`、`DensitySpan`、`WignerDistanceMinimum` 与 `QubitWignerDistanceTensorRules` 中的对象定义：

- **单双比特矩阵与密度态谓词**：记 `QubitMatrix := Matrix (Fin 2) (Fin 2) ℂ`，`TwoQubitMatrix := Matrix (Fin 2 × Fin 2) (Fin 2 × Fin 2) ℂ`。在任意有限维 $d$ 上，谓词 `IsDensity A` 定义为 `A.PosSemidef ∧ Matrix.trace A = 1`。标准泡利矩阵由 `pauliMatrix` 给出：$\mathrm{I} \mapsto I_2$，$\mathrm{X} \mapsto \bigl(\begin{smallmatrix} 0 & 1 \\ 1 & 0 \end{smallmatrix}\bigr)$，$\mathrm{Z} \mapsto \bigl(\begin{smallmatrix} 1 & 0 \\ 0 & -1 \end{smallmatrix}\bigr)$，$\mathrm{Y} \mapsto i X Z = \bigl(\begin{smallmatrix} 0 & -i \\ i & 0 \end{smallmatrix}\bigr)$；单比特布洛赫分量定义为 $\operatorname{bloch}(\rho, p) = \operatorname{Re}\operatorname{Tr}(\rho \cdot \operatorname{pauliMatrix}(p))$。
- **离散相点算子与 Wigner 准概率**：记单比特离散相空间 `PhasePoint := Fin 2 × Fin 2`。对每个相点 $a = (a_1, a_2) \in \{0, 1\}^2$，单比特相点核 `phasePoint a` 定义为

  $$
  A_{(a_1, a_2)} = \frac{1}{2}\Bigl(I_2 + (-1)^{a_2} X + (-1)^{a_1 + a_2} Y + (-1)^{a_1} Z\Bigr),
  $$

  双比特张量相点核定义为 `phasePointTwo (a, b) := phasePoint a ⊗ₖ phasePoint b`。对一般有限指标集 $\iota$（基数 $|\iota|$），离散 Wigner 映射定义为 `Wigner A ρ a := (ρ * A a).trace.re / Fintype.card ι`；特化到单比特（$|\iota| = 2$）与双比特（$|\iota| = 4$），即得 `WignerOne ρ : PhasePoint → ℝ` 与 `WignerTwo ρ : PhasePoint × PhasePoint → ℝ`。
- **稳定子自由多面体 `Wfree` 与 $\ell^1$ 距离 `COne`、`CTwo`**：记单比特带四相位泡利集 `pauliSet = {c • pauliMatrix p | c ∈ {1, -1, i, -i}}`，双比特泡利张量集 `pauliTwo = {c • (pauliMatrix p ⊗ₖ pauliMatrix q) | c ∈ {1, -1, i, -i}}`。集合 `Stab P` 收集所有由 $P$ 中某阶为 $|\iota|$ 的交换酉子群 $S$ 唯一固定（一维 $+1$ 共同特征子空间）的归一纯态秩一投影 $\psi\psi^\dagger$；自由准概率多面体定义为实凸包 `Wfree A P := convexHull ℝ (Wigner A '' Stab P)`。由此，单比特与双比特 Wigner $\ell^1$ 魔性距离分别定义为赋 $\ell^1$ 范数空间 `WithLp 1` 上的下确界距离：

  $$
  \begin{aligned}
  \operatorname{COne}(\rho) &:= \operatorname{infDist}_{\ell^1}\bigl(\operatorname{WignerOne}(\rho),\; \operatorname{Wfree}(\operatorname{phasePoint}, \operatorname{pauliSet})\bigr), \\
  \operatorname{CTwo}(\tilde{\rho}) &:= \operatorname{infDist}_{\ell^1}\bigl(\operatorname{WignerTwo}(\tilde{\rho}),\; \operatorname{Wfree}(\operatorname{phasePointTwo}, \operatorname{pauliTwo})\bigr).
  \end{aligned}
  $$

让我们拿布洛赫向量为 $(3/5, 4/5, 0)$ 的赤道纯态 $\rho_A$ 做一次彻底的手算检验。写出 $2\times 2$ 矩阵：

$$
\rho_A = \frac{1}{2}\left(I_2 + \frac{3}{5}X + \frac{4}{5}Y\right) = \begin{pmatrix} \frac{1}{2} & \frac{3}{10} - \frac{2}{5}i \\[4pt] \frac{3}{10} + \frac{2}{5}i & \frac{1}{2} \end{pmatrix}.
$$

代入公式 $W_1(\rho)(a_1, a_2) = \frac{1}{4}\bigl(1 + (-1)^{a_2} x + (-1)^{a_1 + a_2} y + (-1)^{a_1} z\bigr)$，依次列出四个相点上的实权重（按 $(0,0), (0,1), (1,0), (1,1)$ 排序）：

$$
\operatorname{WignerOne}(\rho_A) = \left(\frac{1 + 3/5 + 4/5}{4},\; \frac{1 - 3/5 - 4/5}{4},\; \frac{1 + 3/5 - 4/5}{4},\; \frac{1 - 3/5 + 4/5}{4}\right) = \left(\frac{3}{5},\; -\frac{1}{10},\; \frac{1}{5},\; \frac{3}{10}\right).
$$

注意一个极漂亮的凸几何事实：单比特 `Stab pauliSet` 恰由六个轴向纯态 $\lvert\pm X\rangle\langle\pm X\rvert, \lvert\pm Y\rangle\langle\pm Y\rvert, \lvert\pm Z\rangle\langle\pm Z\rvert$ 组成，其 `WignerOne` 像分别是四个坐标中恰有两个取 $\frac{1}{2}$、两个取 $0$ 的六条棱中点（例如 $\lvert +X\rangle\langle +X\rvert \mapsto (\frac{1}{2}, 0, \frac{1}{2}, 0)$，$\lvert +Y\rangle\langle +Y\rvert \mapsto (\frac{1}{2}, 0, 0, \frac{1}{2})$）。因此对任意自由分布 $q \in \operatorname{Wfree}(\operatorname{phasePoint}, \operatorname{pauliSet})$，必有 $0 \le q_a \le \frac{1}{2}$ 对全部四个相点 $a$ 成立！这立刻给出 $\ell^1$ 距离的平凡下界：

$$
\|\operatorname{WignerOne}(\rho_A) - q\|_1 \;\ge\; \left|\frac{3}{5} - q_{(0,0)}\right| + \left|-\frac{1}{10} - q_{(0,1)}\right| \;\ge\; \left(\frac{3}{5} - \frac{1}{2}\right) + \left(0 - \left(-\frac{1}{10}\right)\right) = \frac{1}{10} + \frac{1}{10} = \frac{1}{5}.
$$

反过来，取棱上凸组合 $q_* = \frac{2}{5} W_1(\lvert +X\rangle\langle +X\rvert) + \frac{3}{5} W_1(\lvert +Y\rangle\langle +Y\rvert) = (\frac{1}{2}, 0, \frac{1}{5}, \frac{3}{10}) \in \operatorname{Wfree}$，直接相减得 $\|\operatorname{WignerOne}(\rho_A) - q_*\|_1 = \frac{1}{10} + \frac{1}{10} + 0 + 0 = \frac{1}{5}$，故精确算出 $\operatorname{COne}(\rho_A) = \frac{1}{5}$！若将两个赤道态 $\rho_A \otimes \rho_A$ 张量复合，下面的定理断言无需在 $60$ 个双比特稳定子纯态在 $\mathbb{R}^{16}$ 中张成的多面体中重新盲搜：

$$
\operatorname{CTwo}(\rho_A \otimes \rho_A) = \frac{1}{5} + \frac{1}{5} + \frac{1}{5}\times\frac{1}{5} = \frac{11}{25}, \qquad \text{等价于}\quad 1 + \operatorname{CTwo}(\rho_A \otimes \rho_A) = \bigl(1 + \operatorname{COne}(\rho_A)\bigr)^2 = \frac{36}{25}.
$$

::: {.theorem #thm-appg-wigner-equatorial-tensor title="赤道态的 Wigner 距离张量规则" lean="D5/S3/Quantum/Magic/QubitWignerDistanceTensorRules.resultEquatorial"}
对任意单量子比特矩阵 $\rho, \sigma : \operatorname{QubitMatrix}$，若满足 `IsDensity ρ`、`IsDensity σ`，且两者的 $Z$ 轴布洛赫分量均为零：

$$
\operatorname{bloch}(\rho, \mathrm{Z}) = 0, \qquad \operatorname{bloch}(\sigma, \mathrm{Z}) = 0,
$$

则其克罗内克张量积的双比特 Wigner $\ell^1$ 距离精确满足

$$
\operatorname{CTwo}(\rho \otimes_k \sigma) = \operatorname{COne}(\rho) + \operatorname{COne}(\sigma) + \operatorname{COne}(\rho) \cdot \operatorname{COne}(\sigma).
$$

:::

::: proof
设 $\rho, \sigma$ 为满足 $\operatorname{bloch}(\rho, \mathrm{Z}) = \operatorname{bloch}(\sigma, \mathrm{Z}) = 0$ 的单比特密度矩阵。首先证明普遍乘性上界：对 `Wfree` 中的任意单比特自由分布 $p, q$，张量积分布 $(a, b) \mapsto p_a q_b$ 落在乘积稳定子态凸包中，因而属于双比特 `Wfree phasePointTwo pauliTwo`；由三角不等式与归一化 $\|q\|_1 = 1$（自由顶点分布非负且和为 $1$），展开 $(w_\rho - p) \otimes q + w_\rho \otimes (w_\sigma - q)$ 并利用 $\|w_\rho\|_1 \le 1 + \operatorname{COne}(\rho)$，可得 $\operatorname{CTwo}(\rho \otimes_k \sigma) \le \operatorname{COne}(\rho) + \operatorname{COne}(\sigma) + \operatorname{COne}(\rho)\operatorname{COne}(\sigma)$。反之，当 $\rho, \sigma$ 均位于赤道面（$z = 0$）时，借助 `WignerSimplexNearestEdge` 的最近棱投影刻画单比特达到 $\operatorname{COne}$ 的边缘分布与对偶符号向量 $\eta \in \{-1, +1\}^4$，证明张量积符号泛函 $\eta_\rho \otimes \eta_\sigma$ 在全部双比特稳定子纯态（含乘积稳定子态与纠缠稳定子态）上的配对值均不超过 $1$，从而给出匹配的 $\ell^1$ 对偶下界。完整证明由 Lean 内核检查。
:::

请留意 [@thm-appg-wigner-equatorial-tensor] 的两处精确适用边界：

1. **混态与纯态一并覆盖，但双赤道前提不可无条件删去**：签名只要求 `IsDensity ρ`、`IsDensity σ` 与 $\operatorname{bloch}(\rho, \mathrm{Z}) = \operatorname{bloch}(\sigma, \mathrm{Z}) = 0$，**并未附加纯态假设**——球内赤道圆盘 $x^2 + y^2 < 1, z = 0$ 上的任意混态（包括落在赤道正方形 $|x| + |y| \le 1$ 内使 $\operatorname{COne} = 0$ 的自由混态）一律适用。离开赤道后该乘性等式一般不成立，准确范围如下（`手工推导`）：对任意两个密度态，等式成立当且仅当 $\operatorname{COne}(\rho) = 0$，或 $\operatorname{COne}(\sigma) = 0$，或两者的布洛赫分量都满足 $xyz \le 0$。理由如下。自由多面体恰为 $\{q : \sum_a q_a = 1,\ 0 \le q_a \le \frac{1}{2}\}$：后者的顶点至少有三个坐标取 $0$ 或 $\frac{1}{2}$，和为 $1$ 迫使第四个坐标也是如此，所以正是那六个棱中点。记 $s = \lvert x\rvert + \lvert y\rvert + \lvert z\rvert$、$\delta = \frac{1}{4}(s - 1)$。$s \le 1$ 时四个相点权重都在 $[0, \frac{1}{2}]$ 内，距离为零。$s > 1$ 时有一个权重等于 $\frac{1}{2} + \delta$（$xyz > 0$）或 $-\delta$（$xyz \le 0$）；任两个权重之和是某个 $\frac{1}{2}(1 \pm r)$（$r$ 为一个布洛赫分量），落在 $[0, 1]$ 内，所以其余三个权重至多有一个越出 $[0, \frac{1}{2}]$，方向与它相反，越出量为 $\delta$ 减去某个布洛赫分量绝对值的一半。两个分布的和都是 $1$，所以距离至少为 $2\delta$；把越界的权重都移到边界，再让其余权重同向分担差额，便取到 $2\delta$。因此 $\operatorname{COne} = \max\{0, \frac{1}{2}(\lvert x\rvert + \lvert y\rvert + \lvert z\rvert - 1)\}$。一方为零时，对该因子求边缘即得等式。两者均为正且 $xyz \le 0$ 时，各有一个相点权重等于 $-\frac{1}{2}\operatorname{COne}$，在该点取 $-1$、其余取 $+1$ 的符号向量之张量积在每个稳定子纯态上的配对不超过 $1$（乘积态给出两个 $[0, 1]$ 中的数之积，纠缠态至多为 $\frac{1}{4}(1 + 3)$），给出下界。若有一方 $xyz > 0$，则它与任一最近自由分布 $q$ 的差只在一个相点为正（等于 $\delta$），其余三点合计为 $-\delta$；三点中至多一点权重为负，绝对值又小于 $\delta$，若 $q$ 在该点为零便凑不足 $-\delta$，所以差必在某个 $q_j > 0$ 处为负，展开 $(w_\rho - p) \otimes q + w_\rho \otimes (w_\sigma - q)$（必要时交换两因子）便有同点异号的项相消，上界严格变小。下一节给出后一情形的具体数值。
2. **特定泛函边界**：`COne` 与 `CTwo` 是到指定相点核与泡利集生成的 `Wfree` 凸包的 $\ell^1$ 欧氏下确界距离，既不是矩阵迹距离，也不声称对任意量子信道具有无条件资源单调性；相点核 `phasePoint` 中 $(-1)^{a_2}$、$(-1)^{a_1 + a_2}$、$(-1)^{a_1}$ 的指数约定与 `IsDensity` 前提均不可更改。

---

## G.3 Wigner 张量缺额的单因子分解反例 {#sec-appendix-g-3}

既然双赤道态满足 $1 + \operatorname{CTwo}(\rho \otimes_k \sigma) = (1 + \operatorname{COne}(\rho))(1 + \operatorname{COne}(\sigma))$，一个非常自然的猜想随之浮现：若固定第一个因子 $\rho$ 仍在赤道上（$\operatorname{bloch}(\rho, \mathrm{Z}) = 0$ 且 $\operatorname{COne}(\rho) > 0$），而让第二个因子 $\sigma$ 走出赤道、进入布洛赫球严格正卦限 $\operatorname{bloch}(\sigma, \mathrm{X})\operatorname{bloch}(\sigma, \mathrm{Y})\operatorname{bloch}(\sigma, \mathrm{Z}) > 0$，两者偏离乘性律的**张量缺额（tensor deficit）**是否至少能按首因子魔性 $\operatorname{COne}(\rho)$ 线性拆开，写成 $\operatorname{deficit}(\rho, \sigma) = \operatorname{COne}(\rho)\, f(\sigma)$？

在源码模块 `QubitWignerDeficitFactorRefutation` 中，张量缺额 `deficit` 与待检验的单因子分解命题 `claim` 精确定义为：

$$
\operatorname{deficit}(\rho, \sigma) := \bigl(1 + \operatorname{COne}(\rho)\bigr)\bigl(1 + \operatorname{COne}(\sigma)\bigr) - 1 - \operatorname{CTwo}(\rho \otimes_k \sigma),
$$

以及存在性命题 `claim`：存在单个函数 $f : \operatorname{QubitMatrix} \to \mathbb{R}$，使得对一切满足 `IsDensity ρ`、$\operatorname{bloch}(\rho, \mathrm{Z}) = 0$、$0 < \operatorname{COne}(\rho)$、`IsDensity σ` 及 $0 < \operatorname{bloch}(\sigma, \mathrm{X})\cdot\operatorname{bloch}(\sigma, \mathrm{Y})\cdot\operatorname{bloch}(\sigma, \mathrm{Z})$ 的矩阵 $\rho, \sigma$，恒有 $\operatorname{deficit}(\rho, \sigma) = \operatorname{COne}(\rho)\cdot f(\sigma)$。

为什么这一猜想会破产？我们直接把源码中的三个有理系数 $2\times 2$ 见证矩阵摆上桌面手算核对：

1. **第一个赤道纯态 `rhoA`**：即上一节的 $\rho_A = \bigl(\begin{smallmatrix} 1/2 & 3/10 - 2i/5 \\ 3/10 + 2i/5 & 1/2 \end{smallmatrix}\bigr)$，布洛赫向量为 $(\frac{3}{5}, \frac{4}{5}, 0)$（满足 $(3/5)^2 + (4/5)^2 = 1$ 且 $z = 0$），前已算出 $\operatorname{WignerOne}(\rho_A) = (\frac{3}{5}, -\frac{1}{10}, \frac{1}{5}, \frac{3}{10})$ 且 $\operatorname{COne}(\rho_A) = \frac{1}{5} > 0$。
2. **第二个赤道纯态 `rhoB`**：由勾股数组 $(5, 12, 13)$ 构造

   $$
   \rho_B = \begin{pmatrix} \frac{1}{2} & \frac{5}{26} - \frac{6}{13}i \\[4pt] \frac{5}{26} + \frac{6}{13}i & \frac{1}{2} \end{pmatrix}, \qquad \text{布洛赫向量 } \left(\frac{5}{13},\; \frac{12}{13},\; 0\right).
   $$

   按相点公式算出 $\operatorname{WignerOne}(\rho_B) = (\frac{15}{26}, -\frac{1}{13}, \frac{3}{26}, \frac{5}{13})$。由完全相同的上下界夹逼——任意 $q \in \operatorname{Wfree}$ 满足 $q_{(0,0)} \le \frac{1}{2}$ 与 $q_{(0,1)} \ge 0$ 给出下界 $(\frac{15}{26} - \frac{13}{26}) + \frac{2}{26} = \frac{2}{13}$，而棱点 $\frac{3}{13} W_1(\lvert +X\rangle\langle +X\rvert) + \frac{10}{13} W_1(\lvert +Y\rangle\langle +Y\rvert) = (\frac{1}{2}, 0, \frac{3}{26}, \frac{5}{13})$ 达到该值——立即锁定 $\operatorname{COne}(\rho_B) = \frac{2}{13} > 0$。
3. **严格正卦限非赤道纯态 `sigma`**：由三维勾股四元组 $1^2 + 4^2 + 8^2 = 9^2$ 构造

   $$
   \sigma = \begin{pmatrix} \frac{17}{18} & \frac{1}{18} - \frac{2}{9}i \\[4pt] \frac{1}{18} + \frac{2}{9}i & \frac{1}{18} \end{pmatrix}, \qquad \text{布洛赫向量 } \left(\frac{1}{9},\; \frac{4}{9},\; \frac{8}{9}\right).
   $$

   显然 $\sigma$ 迹为 $1$、行列式为 $\frac{17}{324} - (\frac{1}{324} + \frac{16}{324}) = 0$，故 `IsDensity sigma` 成立，且三轴乘积 $\frac{1}{9}\times\frac{4}{9}\times\frac{8}{9} = \frac{32}{729} > 0$ 严格满足正卦限条件。列出其四相点权重得 $\operatorname{WignerOne}(\sigma) = (\frac{11}{18}, \frac{1}{3}, -\frac{1}{18}, \frac{1}{9})$；由 $\sum_a q_a = 1$ 与 $q_{(0,0)} \le \frac{1}{2}$ 得 $\|W_1(\sigma) - q\|_1 \ge 2(\frac{11}{18} - \frac{1}{2}) = \frac{2}{9}$，而正卦限面内自由分布 $\frac{2}{9} W_1(\lvert +Y\rangle\langle +Y\rvert) + \frac{7}{9} W_1(\lvert +Z\rangle\langle +Z\rvert) = (\frac{9}{18}, \frac{7}{18}, 0, \frac{2}{18})$ 精确达到 $\frac{2}{9}$，故 $\operatorname{COne}(\sigma) = \frac{2}{9}$。

看清破缺的几何根源只需对比 $\rho_A$ 与 $\rho_B$ 的相空间分布：在单比特第一象限赤道弧上，$\operatorname{COne}(\rho) = \frac{x + y - 1}{2}$ **只看见和坐标 $x + y$，对正交差坐标 $x - y$ 完全失明**；然而在双比特 `Stab pauliTwo` 中，除了 $36$ 个非负乘积稳定子顶点外，还包含诸如贝尔态 $\lvert\Phi^+\rangle\langle\Phi^+\rvert = \frac{1}{4}(II + XX - YY + ZZ)$ 这类偶置换纠缠稳定子顶点——它们在 $16$ 个相点上有 $12$ 处取 $+\frac{1}{8}$、**另有 $4$ 处取负值 $-\frac{1}{8}$**！不过对上面这个 $\sigma$，破缺既不需要纠缠顶点，也不来自差坐标 $x - y$：把两个因子关联起来的乘积稳定子混合已经最优，例如 $\rho_A \otimes_k \sigma$ 的最近自由分布可取为 $\frac{4}{45}, \frac{1}{3}, \frac{8}{45}, \frac{2}{5}$ 份的 $\lvert +X, +Y\rangle, \lvert +X, +Z\rangle, \lvert +Y, +Y\rangle, \lvert +Y, +Z\rangle$，距离为 $\frac{7}{18}$，小于乘性律给出的 $\frac{7}{15}$。对 $x, y \ge 0$、$x + y \ge 1$ 的一切赤道态 $\rho$，都有 $\operatorname{deficit}(\rho, \sigma) = \min\{\frac{5}{18}(x + y - 1), \frac{1}{18}(x + y)\}$（有限的精确有理核对：两个分量为 $\pm 1$ 的固定对偶向量在全部 $60$ 个顶点上检验后给出 $\operatorname{CTwo}$ 的下界；同一距离函数在 $(x, y) = (1, 0), (0, 1), (1, \frac{1}{4}), (\frac{1}{4}, 1), (1, \frac{1}{2}), (\frac{1}{2}, 1)$ 六点处的显式凸组合连同凸性给出相同的上界）。缺额同样只看见 $x + y$，但在 $x + y \ge \frac{5}{4}$ 时它正比于 $x + y$ 而不是 $x + y - 1$，于是 $\operatorname{deficit}/\operatorname{COne}$ 在 $\rho_A$ 处为 $\frac{7}{18}$，在 $\rho_B$ 处为 $\frac{17}{36}$。既然 $\operatorname{COne}(\rho_A) = \frac{1}{5} > 0$ 且 $\operatorname{COne}(\rho_B) = \frac{2}{13} > 0$ 均严格非零（教学上无需触碰除零总函数延拓），倘若真有通用函数 $f$ 满足 `claim`，则针对同一 $\sigma$ 必有

$$
\frac{\operatorname{deficit}(\rho_A, \sigma)}{\operatorname{COne}(\rho_A)} = f(\sigma) = \frac{\operatorname{deficit}(\rho_B, \sigma)}{\operatorname{COne}(\rho_B)}.
$$

源码证明该等式不成立，从而彻底否定 `claim`。

::: {.theorem #thm-appg-wigner-deficit-nonfactorization title="Wigner 张量缺额的单因子分解反例" lean="D5/S3/Quantum/Magic/QubitWignerDeficitFactorRefutation.result"}
记 $\operatorname{deficit}(\rho, \sigma) := (1 + \operatorname{COne}(\rho))(1 + \operatorname{COne}(\sigma)) - 1 - \operatorname{CTwo}(\rho \otimes_k \sigma)$。不存在函数 $f : \operatorname{QubitMatrix} \to \mathbb{R}$，使得对任意满足 `IsDensity ρ`、$\operatorname{bloch}(\rho, \mathrm{Z}) = 0$、$0 < \operatorname{COne}(\rho)$、`IsDensity σ` 以及

$$
0 < \operatorname{bloch}(\sigma, \mathrm{X}) \cdot \operatorname{bloch}(\sigma, \mathrm{Y}) \cdot \operatorname{bloch}(\sigma, \mathrm{Z})
$$

的单比特矩阵 $\rho, \sigma : \operatorname{QubitMatrix}$，恒有 $\operatorname{deficit}(\rho, \sigma) = \operatorname{COne}(\rho) \cdot f(\sigma)$（即源码中的 `¬ claim` 成立）。
:::

::: proof
采用反证法，假设存在满足 `claim` 的函数 $f : \operatorname{QubitMatrix} \to \mathbb{R}$。在源码中显式实例化上述三个有理系数单比特矩阵 `rhoA`、`rhoB` 与 `sigma`，逐项核验 `IsDensity rhoA`、`IsDensity rhoB`、`IsDensity sigma`、$\operatorname{bloch}(\rho_A, \mathrm{Z}) = \operatorname{bloch}(\rho_B, \mathrm{Z}) = 0$、$\operatorname{COne}(\rho_A) = 1/5 > 0$、$\operatorname{COne}(\rho_B) = 2/13 > 0$ 以及正卦限乘积条件 $\operatorname{bloch}(\sigma, \mathrm{X})\operatorname{bloch}(\sigma, \mathrm{Y})\operatorname{bloch}(\sigma, \mathrm{Z}) > 0$。将 $(\rho_A, \sigma)$ 与 $(\rho_B, \sigma)$ 分别代入 `claim` 的等式，消去 $f(\sigma)$ 后迫使 $\operatorname{deficit}(\rho_A, \sigma) / \operatorname{COne}(\rho_A) = \operatorname{deficit}(\rho_B, \sigma) / \operatorname{COne}(\rho_B)$。源码通过构造 `Wfree phasePointTwo pauliTwo` 中的显式有理凸组合（给出 $\operatorname{CTwo}$ 上界）与 $16$ 点双比特相空间上的 $\ell^\infty$ 分离超平面证书（给出 $\operatorname{CTwo}$ 下界），严格证出两处归一化缺额严格不等，导出矛盾。完整证明由 Lean 内核检查。
:::

此处同样必须守住逻辑量词边界：`¬ claim` 否定的是“存在一个对所列整族输入普遍适用的单变量因子函数 $f(\sigma)$”（$\neg\exists f\,\forall \rho, \sigma$），**绝不等于**断言“对所有输入均不存在局部比值”（事实上任意固定一对满足 $\operatorname{COne}(\rho) > 0$ 的具体 $(\rho, \sigma)$，平凡标量 $c = \operatorname{deficit}(\rho, \sigma)/\operatorname{COne}(\rho)$ 当然满足单点等式），更不否定 [@thm-appg-wigner-equatorial-tensor] 已经确立的双赤道精确张量律或更一般双变量非线性界的存在可能。

---

## G.4 十一维克利福德三阶矩的负期望反例 {#sec-appendix-g-4}

在偶维单量子比特（$d = 2$）中，我们已经看到离散相点核权重本身就会对纠缠稳定子态取负值；而在奇素数维 $d \ge 3$（如 $d = 3, 5, 7, 11$）的量子位（qudit）系统中，Gross 定理（文献背景，未在本节重复锁定）指出奇素数维稳定子态的离散 Wigner 函数恒非负。正是这一漂亮性质容易诱发一种“正性外推”，Zhu、Mao 与 Yi（2024）猜想 2 的逐点条款便是如此：在奇素数维多拷贝克利福德表示论（Schur–Weyl 对偶）中，张成三拷贝克利福德群换位子代数的**随机拉格朗日子空间置换算子** $R(d, n, T)$，在任意归一纯态的三重张量立方 $\lvert\Psi\rangle^{\otimes 3}$ 上的期望迹 $\kappa(d, n, \Psi, T)$，会不会对一切奇素数 $d$、一切模式数 $n$、一切归一态 $\Psi$ 与一切随机拉格朗日子空间 $T$ 都恒落在闭区间 $[0, 1]$ 内？

先精确对齐源码模块 `CliffordThirdMomentNegativity` 中的五个核心定义：

- **随机拉格朗日子空间 `IsStochasticLagrangian`**：对自然数 $d$ 与 $\operatorname{ZMod} d$-子模 $T \subseteq (\operatorname{Fin} 3 \to \operatorname{ZMod} d) \times (\operatorname{Fin} 3 \to \operatorname{ZMod} d)$，谓词 `IsStochasticLagrangian d T` 要求同时满足三条代数条件：
  1. 二次型迷向性：对任意 $p = (p_1, p_2) \in T$，$\sum_{k \in \operatorname{Fin} 3} p_1(k)^2 - \sum_{k \in \operatorname{Fin} 3} p_2(k)^2 = 0 \in \operatorname{ZMod} d$；
  2. 迷向维数极大性：$\operatorname{finrank}_{\operatorname{ZMod} d}(T) = 3$；
  3. 随机对角包含性：全一对角向量 $(\mathbf{1}, \mathbf{1}) = (\text{fun } \_ \Rightarrow 1,\, \text{fun } \_ \Rightarrow 1) \in T$。
- **子空间关联矩阵 `R d n T`**：在三拷贝 $n$ 模计算基 $(\operatorname{Fin} 3 \to \operatorname{Fin} n \to \operatorname{ZMod} d)$ 上，复矩阵 $R(d, n, T)$ 的 $(X, Y)$ 元定义为逐模指示乘积：

  $$
  R(d, n, T)_{X, Y} := \prod_{j \in \operatorname{Fin} n} \begin{cases} 1, & \text{若 } \bigl((k \mapsto X_{k, j}),\, (k \mapsto Y_{k, j})\bigr) \in T, \\ 0, & \text{否则。} \end{cases}
  $$

- **三拷贝态立方 `stateCube` 与三阶矩泛函 `kappa`**：对波函数 $\Psi : (\operatorname{Fin} n \to \operatorname{ZMod} d) \to \mathbb{C}$，定义矩阵 $(\operatorname{stateCube} \Psi)_{X, Y} := \prod_{k \in \operatorname{Fin} 3} \Psi(X_k)\,\overline{\Psi(Y_k)}$，以及 `[NeZero d]` 下的复数值迹：

  $$
  \kappa(d, n, \Psi, T) := \operatorname{Tr}\bigl(R(d, n, T) \cdot \operatorname{stateCube}(\Psi)\bigr) \in \mathbb{C}.
  $$

- **被证伪的逐点普遍界命题 `claim`**：在复数偏序 `ComplexOrder` 作用域下（复数偏序 $z \le w$ 定义为 $\operatorname{Re}(z) \le \operatorname{Re}(w) \land \operatorname{Im}(z) = \operatorname{Im}(w)$，故 $0 \le \kappa \le 1$ **同时强制 $\operatorname{Im}(\kappa) = 0$ 与 $0 \le \operatorname{Re}(\kappa) \le 1$**），`claim` 断言：对一切素数 $d \neq 2$、一切 $n \in \mathbb{N}$、一切满足 $\sum_x \|\Psi(x)\|^2 = 1$ 的 $\Psi$ 及一切满足 `IsStochasticLagrangian d T` 的子模 $T$，均有 $0 \le \kappa(d, n, \Psi, T) \land \kappa(d, n, \Psi, T) \le 1$。

源码在奇素数维 $d = 11$、单模 $n = 1$ 上给出了一组完全显式的算术反例，我们可以逐项手算验证其前提：

1. **模 $11$ 随机正交矩阵 $O$ 与图子空间 $T$**：考察 $\operatorname{ZMod} 11$ 上的 $3\times 3$ 循环对称矩阵

   $$
   O = \begin{pmatrix} 7 & 8 & 8 \\ 8 & 7 & 8 \\ 8 & 8 & 7 \end{pmatrix} \in M_3(\operatorname{ZMod} 11).
   $$

   直接做模 $11$ 整数算术：
   - 行和检验：$7 + 8 + 8 = 23 = 2 \times 11 + 1 \equiv 1 \pmod{11}$，故 $O\mathbf{1} = \mathbf{1}$；
   - 对角平方和：$7^2 + 8^2 + 8^2 = 49 + 64 + 64 = 177 = 16 \times 11 + 1 \equiv 1 \pmod{11}$；
   - 非对角内积：$7 \times 8 + 8 \times 7 + 8 \times 8 = 56 + 56 + 64 = 176 = 16 \times 11 \equiv 0 \pmod{11}$。

   因此 $O^{\mathsf{T}} O = I_3 \pmod{11}$！令线性图像子空间 $T = \{(O y, y) \mid y \in (\operatorname{ZMod} 11)^3\}$（源码 `LinearMap.range graphMap`）：因投影 $(O y, y) \mapsto y$ 为单射左逆，$\operatorname{finrank}_{\operatorname{ZMod} 11}(T) = 3$；对任意 $(O y, y) \in T$，平方和之差为 $y^{\mathsf{T}}(O^{\mathsf{T}} O - I_3)y = 0 \in \operatorname{ZMod} 11$；取 $y = \mathbf{1}$ 即得 $(\mathbf{1}, \mathbf{1}) \in T$。故 `IsStochasticLagrangian 11 T` 精确成立！同时因 $O^{\mathsf{T}} = O$ 且 $O^2 = I_3$，$R(11, 1, T)$ 为实对称置换矩阵，$\kappa$ 虚部恒为 $0$。
2. **高斯整数归一见证态 `psi` 与精确负有理值**：源码取 $11$ 个高斯整数分量 $v : \operatorname{ZMod} 11 \to \mathbb{Z}[i]$ 依次为

   $$
   (-2,\; 0,\; -2i,\; 1 - 2i,\; -1 - i,\; 1 + 2i,\; -1 - 2i,\; -2,\; -2i,\; 2 - i,\; 1 - i),
   $$

   逐项求模平方和：

   $$
   \sum_{a = 0}^{10} |v(a)|^2 = 4 + 0 + 4 + 5 + 2 + 5 + 5 + 4 + 4 + 5 + 2 = 40.
   $$

   定义归一波函数 $\psi(x) = v(x_0) / \sqrt{40}$，则 $\sum_x \|\psi(x)\|^2 = 40 / 40 = 1$。在三阶矩求和中，分母恰为 $(\sqrt{40})^6 = 40^3 = 64000$，遍历 $(\operatorname{ZMod} 11)^3$ 共 $11^3 = 1331$ 项高斯整数三次乘积 $\prod_{k=0}^2 v(y_k)\overline{v((Oy)_k)}$ 求和得 $-1196$，从而

   $$
   \kappa(11, 1, \psi, T) = -\frac{1196}{64000} = -\frac{299}{16000} < 0,
   $$

   当场击穿 `ComplexOrder` 下的非负下界 $0 \le \kappa$！

::: {.theorem #thm-appg-clifford-third-moment-negative title="十一维克利福德三阶矩的负期望反例" lean="D5/S3/Quantum/Magic/CliffordThirdMomentNegativity.result"}
在复数偏序 `ComplexOrder` 下，并非对一切素数 $d \neq 2$、一切自然数 $n$、一切满足 $\sum_x \|\Psi(x)\|^2 = 1$ 的态 $\Psi : (\operatorname{Fin} n \to \operatorname{ZMod} d) \to \mathbb{C}$ 以及一切满足 `IsStochasticLagrangian d T` 的子模 $T$，都有

$$
0 \le \kappa(d, n, \Psi, T) \;\land\; \kappa(d, n, \Psi, T) \le 1
$$

成立（即源码中的 `¬ claim` 成立）。
:::

::: proof
假设普遍逐点界 `claim` 成立，将其特化到素数 $d = 11$（满足 `Nat.Prime 11` 与 $11 \neq 2$）、模式数 $n = 1$、由模 $11$ 正交随机矩阵 $O = \left(\begin{smallmatrix} 7 & 8 & 8 \\ 8 & 7 & 8 \\ 8 & 8 & 7 \end{smallmatrix}\right)$ 的图像生成的三维子模 $T = \operatorname{range}(\operatorname{graphMap})$，以及高斯整数向量除以 $\sqrt{40}$ 构成的归一态 $\psi$。源码首先验证 $O^{\mathsf{T}} O = I_3$、$O\mathbf{1} = \mathbf{1}$ 与 $\operatorname{finrank}_{\operatorname{ZMod} 11}(T) = 3$，证出 `IsStochasticLagrangian 11 T`；接着验证 $\sum_x \|\psi(x)\|^2 = 1$，并将有限矩阵迹 $\kappa(11, 1, \psi, T)$ 显式归约为复数标量 $-1196 / 64000$。在 `ComplexOrder` 下，$0 \le \kappa$ 要求实部非负，而 $-1196 / 64000 < 0$，导出矛盾。完整证明由 Lean 内核检查。
:::

对 [@thm-appg-clifford-third-moment-negative] 必须明确三点认识论节制：

1. **不能擅自抹去 `ComplexOrder`**：$\kappa$ 的返回类型是 $\mathbb{C}$ 而非 $\mathbb{R}$，原声明中的 $0 \le \kappa \le 1$ 使用 `ComplexOrder` 同时约束实部与虚部，阐述定理本身时不得私自把 $\kappa$ 改写为 $\operatorname{Re}(\kappa)$。
2. **$d = 11$ 是存在性反例，不声称最小维数**：定理用 $d = 11, n = 1$ 的显式见证否定了“对一切奇素数维恒非负”的全称命题，**并未声称** $d = 11$ 是出现负三阶矩的最小奇素数维，也未断言所有维数或所有拉格朗日子空间都取负值。
3. **区分三阶矩负值与 Wigner 准概率负值，且不越界否定聚合不等式**：在奇素数维 $d = 11$ 中，单拷贝离散相点算子与稳定子态 Wigner 分布的结构同三拷贝随机拉格朗日置换算子 $R(d, n, T)$ 属于不同阶的表示论对象；逐点 $0 \le \kappa \le 1$ 的破缺更不自动推翻对全体拉格朗日子空间求和或加权后的聚合魔性单调量不等式。

---

## G.5 三设置转向的椭球中心尖锐阈值 {#sec-appendix-g-5}

前四节分别从二元奇偶编码、单双比特相空间 $\ell^1$ 多面体与高维三拷贝换位子追踪了非经典资源的代数边界；最后一节回到[第十三章](ch13-entanglement-and-chsh.md)的双量子比特关联空间，考察介于“可分态”与“贝尔非定域违背”之间的中间层级——**爱因斯坦—波多尔斯基—罗森（EPR）量子转向（quantum steering）**。

当 Alice 与 Bob 共享双量子比特态 $\rho$ 时，Alice 对自己手中的比特施加各种射影测量，会在 Bob 的布洛赫球内诱导出一个条件态集合——**转向椭球（steering ellipsoid）** $\mathcal{E}_{B|A}$。几何直觉告诉我们：如果椭球中心 $\vec{c}_B$ 紧挨球心（$t = \|\vec{c}_B\|$ 很小）且椭球本身足够饱满，Bob 沿三条两两正交轴做自旋测量就能侦测到任何局域隐态（LHS）模型都无法仿造的转向关联；反之，如果椭球中心被推向布洛赫球面边缘（$t$ 接近 $1$），球壳曲率会把椭球半径挤压得扁薄狭小，直至彻底丧失三设置转向违背能力。问题在于：**中心长度 $t = \|\vec{c}_B\|$ 的精确生死分水岭究竟落在哪里？**

我们严格对齐源码模块 `SteeringEllipsoidFullyEntangledFraction`、`PauliThreeWeightBayesianInverseUniqueness` 与 `SteeringEllipsoidFThreeThreshold` 中的全部对象定义：

- **双比特局部布洛赫向量与关联张量**：记 `TwoQubit := Matrix (Fin 2 × Fin 2) (Fin 2 × Fin 2) ℂ`，三轴泡利矩阵族 `pauli : Fin 3 → Matrix (Fin 2) (Fin 2) ℂ` 依次取 $(X, Y, Z)$，三维欧氏向量模长记为 $\operatorname{vlen}(v) := \sqrt{\sum_{i \in \operatorname{Fin} 3} v_i^2}$。对任意 $\rho : \operatorname{TwoQubit}$，定义局部边缘向量与关联矩阵：

  $$
  \begin{aligned}
  \operatorname{blochA}(\rho)_i &:= \operatorname{Re}\operatorname{Tr}\bigl(\rho \cdot (\operatorname{pauli}_i \otimes_k I_2)\bigr), \\
  \operatorname{blochB}(\rho)_j &:= \operatorname{Re}\operatorname{Tr}\bigl(\rho \cdot (I_2 \otimes_k \operatorname{pauli}_j)\bigr), \\
  \operatorname{corr}(\rho)_{i, j} &:= \operatorname{Re}\operatorname{Tr}\bigl(\rho \cdot (\operatorname{pauli}_i \otimes_k \operatorname{pauli}_j)\bigr).
  \end{aligned}
  $$

- **含纯边缘显式分支的椭球中心 `centreB`**：为避免 Alice 约化态为纯态（$\operatorname{vlen}(\operatorname{blochA}(\rho)) = 1$）时分母 $1 - \|\vec{a}\|^2 = 0$ 退化为 Lean 的除零总函数值 `0`，源码显式分两支定义 Bob 端转向椭球中心 `centreB ρ : Fin 3 → ℝ`：

  $$
  \operatorname{centreB}(\rho) := \begin{cases}
  \operatorname{blochB}(\rho), & \text{若 } \operatorname{vlen}(\operatorname{blochA}(\rho)) = 1, \\[6pt]
  \displaystyle j \mapsto \frac{\operatorname{blochB}(\rho)_j - \sum_{i \in \operatorname{Fin} 3} \operatorname{corr}(\rho)_{i, j}\,\operatorname{blochA}(\rho)_i}{1 - \operatorname{vlen}(\operatorname{blochA}(\rho))^2}, & \text{若 } \operatorname{vlen}(\operatorname{blochA}(\rho)) \neq 1.
  \end{cases}
  $$

- **三设置转向集合 `fThreeValues` 与上确界 `fThree`**：对三维实向量 $r : \operatorname{Fin} 3 \to \mathbb{R}$，记自旋算子 $\operatorname{spin}(r) := r_0 X + r_1 Y + r_2 Z$。定义可达读数集合：

  $$
  \operatorname{fThreeValues}(\rho) := \left\{\, r \in \mathbb{R} \;\middle|\; \begin{aligned}
  &\exists \alpha, \beta : \operatorname{Fin} 3 \to \operatorname{Fin} 3 \to \mathbb{R}, \\
  &(\forall i,\, \operatorname{vlen}(\alpha_i) = 1) \;\land\; (\forall i, j,\, \beta_i \cdot \beta_j = \delta_{i j}) \;\land \\
  &r = \frac{\left\|\sum_{i \in \operatorname{Fin} 3} \operatorname{Tr}\bigl(\rho \cdot (\operatorname{spin}(\alpha_i) \otimes_k \operatorname{spin}(\beta_i))\bigr)\right\|}{\sqrt{3}}
  \end{aligned} \,\right\},
  $$

  并定义三设置转向参数 $\operatorname{fThree}(\rho) := \operatorname{sSup}(\operatorname{fThreeValues}(\rho))$（注意 Alice 的三个方向 $\alpha_i$ 仅要求各自为单位向量，而 Bob 的三个方向 $\beta_i$ 要求构成标准正交三脚架；当 $\operatorname{fThree}(\rho) > 1$ 时即违背三正交设置局域隐态界）。

先手算三个锚点状态，看清公式中每一项的物理与形式角色：

1. **最大纠缠贝尔态 $\rho_{\Phi^+} = \lvert\Phi^+\rangle\langle\Phi^+\rvert = \frac{1}{4}(II + XX - YY + ZZ)$**：此时 $\operatorname{blochA} = \operatorname{blochB} = (0, 0, 0)$，走第二分支得 $\operatorname{centreB}(\rho_{\Phi^+}) = (0, 0, 0)$，中心长度 $t = 0$。关联矩阵为 $\operatorname{diag}(1, -1, 1)$；取 $\beta = (e_1, e_2, e_3)$、$\alpha = (e_1, -e_2, e_3)$，得 $r = |1 + 1 + 1|/\sqrt{3} = \sqrt{3}$，恰好贴合 $t = 0$ 时的统一上界 $\max(\sqrt{3(1 - 0)}, 1) = \sqrt{3}$，故 $\operatorname{fThree}(\rho_{\Phi^+}) = \sqrt{3} > 1$。
2. **纯乘积态 $\rho_{00} = \lvert 00\rangle\langle 00\rvert$（检验 `vlen = 1` 分支与 `, 1` 保底项）**：此时 $\operatorname{blochA}(\rho_{00}) = (0, 0, 1)$，模长恰为 $1$，显式触发第一分支给出 $\operatorname{centreB}(\rho_{00}) = \operatorname{blochB}(\rho_{00}) = (0, 0, 1)$，即 $t = 1$。尽管 $\sqrt{3(1 - 1)} = 0$，但若令 Alice 三个单位向量全取 $\alpha_i = (0, 0, 1)$（允许重合！），并令 Bob 的标准正交三脚架对称倾斜使每个 $\beta_i$ 的 $Z$ 分量均等于 $1/\sqrt{3}$，则 $r = \frac{1}{\sqrt{3}}(\frac{1}{\sqrt{3}} + \frac{1}{\sqrt{3}} + \frac{1}{\sqrt{3}}) = 1$！这直观解释了为什么统一上界必须写成 $\max(\sqrt{3(1 - t)}, 1)$ 而非单纯的 $\sqrt{3(1 - t)}$。
3. **尖锐阈值 $t = \frac{2}{3}$ 与混态反例 $\rho_{\mathrm{mix}} = \frac{1}{4} I_4$**：令两支上界相等：

   $$
   \sqrt{3(1 - t)} = 1 \;\Longleftrightarrow\; 3(1 - t) = 1 \;\Longleftrightarrow\; t = \frac{2}{3}.
   $$

   一旦 $t \ge \frac{2}{3}$，统一上界恒收缩为 $\max(\sqrt{3(1 - t)}, 1) = 1$，任何双比特密度态都不可能再产生 $\operatorname{fThree}(\rho) > 1$。反过来，最大混态 $\rho_{\mathrm{mix}} = \frac{1}{4} I_4$ 同样满足 $t = 0 < \frac{2}{3}$，却给出 $\operatorname{fThree}(\rho_{\mathrm{mix}}) = 0 \le 1$——说明 $t < \frac{2}{3}$ 只是能够出现三设置转向违背的**中心长度范围（每个 $t \in [0, 2/3)$ 上均存在违背态）**，绝非每个满足 $t < \frac{2}{3}$ 的态都自动违背！

::: {.theorem #thm-appg-steering-fthree-threshold title="三设置转向的椭球中心尖锐阈值" lean="D5/S3/Quantum/Contextuality/SteeringEllipsoidFThreeThreshold.result"}
双量子比特三设置转向参数 $\operatorname{fThree}$ 与椭球中心长度 $\operatorname{vlen}(\operatorname{centreB}(\rho))$ 满足以下两条精确性质：

1. **普遍椭球中心上界**：对任意双量子比特矩阵 $\rho : \operatorname{TwoQubit}$，若 $\rho.\operatorname{PosSemidef}$ 且 $\operatorname{Tr}(\rho) = 1$，则

   $$
   \operatorname{fThree}(\rho) \le \max\!\left(\sqrt{3\bigl(1 - \operatorname{vlen}(\operatorname{centreB}(\rho))\bigr)},\; 1\right).
   $$

2. **阈值 $2/3$ 的逐点可达尖锐性**：对任意实数 $t \in \mathbb{R}$，若 $0 \le t < \frac{2}{3}$，则存在双量子比特矩阵 $\rho : \operatorname{TwoQubit}$，使得

   $$
   \rho.\operatorname{PosSemidef} \;\land\; \operatorname{Tr}(\rho) = 1 \;\land\; \operatorname{vlen}\bigl(\operatorname{centreB}(\rho)\bigr) = t \;\land\; 1 < \operatorname{fThree}(\rho).
   $$

:::

::: proof
定理分为普遍上界与尖锐性见证两部分。第一部分：对满足半正定与迹一条件的双比特密度态 $\rho$，证明首先验证 `fThreeValues ρ` 非空且有上界（保证实数上确界 `sSup` 行为良定）。当 $\operatorname{vlen}(\operatorname{blochA}(\rho)) = 1$ 时，利用双比特密度态纯边缘分解确定关联张量退化为乘积形式，由单位向量点积与正交三脚架的柯西—施瓦茨不等式证得 $\operatorname{fThree}(\rho) \le 1 \le \max(\dots, 1)$；当 $\operatorname{vlen}(\operatorname{blochA}(\rho)) < 1$ 时，调用 `SteeringEllipsoidCHSH` 中的自旋翻转纯度恒等式 `flip_purity_identity`、椭球半径界 `bob_radius_le` 与 `delta_le_centre`，将任意正交三脚架上的三设置关联和控制在 $\max(\sqrt{3(1 - \operatorname{vlen}(\operatorname{centreB}(\rho)))}, 1)$ 以内。第二部分：对任意 $0 \le t < 2/3$，调用紧致见证态族 `tightState`（及其半正定性 `tight_psd`、迹一性与精确中心长度 `tight_centre`），在该参数区间上显式给出对称正交三脚架读数 `tight_readouts`，使输出值达到 $\sqrt{3(1 - t)} > \sqrt{3(1 - 2/3)} = 1$，从而证得 $1 < \operatorname{fThree}(\rho)$。完整证明由 Lean 内核检查。
:::

总函数与物理解释边界同样清楚：条件实数上确界 `sSup` 与平方根 `Real.sqrt`（在 Lean 中对负输入取默认值 `0`）仅在满足 `PosSemidef` 与 `trace ρ = 1` 的密度态集合上承载转向测量语义，不能外推至非半正定或非迹一算子；此外，$F_3 > 1$ 专门刻画 Bob 端三正交投影测量下的线性转向不等式违背，**不等同于**无穷多测量设置下的全部单向转向判据或一般贝尔非定域性。

---

## G.6 正向定律、精确反例与认识论边界总表 {#sec-appendix-g-6}

回望 G.1 至 G.5 五节，我们看到了一幅极具张力的有限维几何图景：在稳定子多面体与局域隐态模型的外部，既有像**双赤道张量乘性律**（[@thm-appg-wigner-equatorial-tensor]）和**双比特椭球中心 $2/3$ 尖锐转向阈值**（[@thm-appg-steering-fthree-threshold]）这样严丝合缝的精确正向定律，也潜伏着三条专门击碎朴素直觉外推的精确阻断与反例——**十四模以内自正交宇称二元码必漏出重 $< 4$ 的逻辑算子**（[@thm-appg-majorana-fourteen-bound]）、**离开赤道后张量缺额拒绝单因子普遍分解**（[@thm-appg-wigner-deficit-nonfactorization]），以及**奇素数维 $d = 11$ 克利福德三阶矩可以严格跌破零线**（[@thm-appg-clifford-third-moment-negative]）。

下表逐条汇总本附录五项内核验证定理的精确前提、正向或反向结论及不可逾越的认识论边界，供跨章核查（切记：五种量分属二元线性码、单双比特离散 Wigner 凸几何、奇素数维三拷贝表示论与双比特条件椭球几何，彼此之间**未声明**任何等价或单调互推关系）：

| 节次与定理环境 | 冻结 Lean 声明（`LEAN ✓`） | 定理性质 | 核心前提与作用对象 | 已验证的精确结论 | 严禁越界的认识论红线 |
| :--- | :--- | :---: | :--- | :--- | :--- |
| G.1 [@thm-appg-majorana-fourteen-bound] | [`MajoranaFourteenModeDistanceFour.result`](lean:D5/S3/Quantum/Codes/MajoranaFourteenModeDistanceFour.result) | 阻断上限 | $n \le 14$，二元子模 $c \subseteq \mathbb{F}_2^n$ 自正交、含全 $1$ 向量且 $2\dim c < n$ | 必存在 $v \in c^\perp \setminus c$ 使 $\operatorname{hammingNorm}(v) < 4$ | 排除该族编码达到距离 $\ge 4$，绝非构造十四模距离 $4$ 码；不自动给连续动力学或硬件容错率 |
| G.2 [@thm-appg-wigner-equatorial-tensor] | [`QubitWignerDistanceTensorRules.resultEquatorial`](lean:D5/S3/Quantum/Magic/QubitWignerDistanceTensorRules.resultEquatorial) | 正向等式 | 单比特 `IsDensity ρ`、`IsDensity σ`，且 $\operatorname{bloch}(\rho,\mathrm{Z}) = \operatorname{bloch}(\sigma,\mathrm{Z}) = 0$ | $\operatorname{CTwo}(\rho \otimes_k \sigma) = \operatorname{COne}(\rho) + \operatorname{COne}(\sigma) + \operatorname{COne}(\rho)\operatorname{COne}(\sigma)$ | 涵盖赤道纯态与混态（勿暗加纯态条件），但严禁无条件推广到非赤道态（准确范围见 G.2）或任意量子资源度量 |
| G.3 [@thm-appg-wigner-deficit-nonfactorization] | [`QubitWignerDeficitFactorRefutation.result`](lean:D5/S3/Quantum/Magic/QubitWignerDeficitFactorRefutation.result) | 存在反例（`¬ claim`） | 赤道密度态 $\rho$（$\operatorname{COne}(\rho) > 0$）与正卦限密度态 $\sigma$（$xyz > 0$） | 不存在通用函数 $f$ 使 $\operatorname{deficit}(\rho,\sigma) = \operatorname{COne}(\rho)f(\sigma)$ | 仅否定普遍单因子分解公式，不否定固定单点比值或一般双变量张量规则 |
| G.4 [@thm-appg-clifford-third-moment-negative] | [`CliffordThirdMomentNegativity.result`](lean:D5/S3/Quantum/Magic/CliffordThirdMomentNegativity.result) | 全称反例（`¬ claim`） | 奇素数 $d \neq 2$、归一态 $\Psi$、随机拉格朗日子空间 $T$（见证取 $d=11, n=1$） | 否定 `ComplexOrder` 下普遍逐点界 $0 \le \kappa \le 1$（见证 $\kappa = -1196/64000 < 0$） | 保留复数 `ComplexOrder`；$d=11$ 不声称为最小反例维数；不混淆于 Wigner 负性或聚合界 |
| G.5 [@thm-appg-steering-fthree-threshold] | [`SteeringEllipsoidFThreeThreshold.result`](lean:D5/S3/Quantum/Contextuality/SteeringEllipsoidFThreeThreshold.result) | 上界 + 尖锐阈值 | 双比特半正定迹一矩阵 $\rho$；`centreB` 含 `vlen(blochA)=1` 显式分支 | $\operatorname{fThree}(\rho) \le \max(\sqrt{3(1-t)}, 1)$，且对每个 $0 \le t < 2/3$ 存在违背态 $\operatorname{fThree} > 1$ | 严禁说所有 $t < 2/3$ 的态均违背（如 $\frac{1}{4}I_4$ 有 $t=0, F_3=0$），也不等同全部非局域性 |

---

## G.7 有限方向集上的链式最小值与限高复合的可达射线 {#sec-appendix-g-7}

本节证明[§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md)的三条结论：每侧设置数固定时链式量 $I_n^{(1)}$ 的精确最小值，只限制每一步的高度时平面上能到达的射线、它们的高度界与步数指数，以及 $\mathbb{QP}^3$ 上能到达的射线与步数律。

**链式最小值（`手工推导`）。** 设同一平面内可用的偏振方向组成有限集 $D$，对取正交方向封闭；把相差 $90^\circ$ 的方向视为同一个，得到长 $\pi/2$ 的圆周上的 $N$ 个点。从中取 $k$ 个点，相邻间隔为 $g_1,\dots,g_k$，$\sum_jg_j=\pi/2$，以 $V(k)$ 记 $\sum_j\sin^2g_j$ 在所有取法下的最小值。每侧 $n$ 个设置的链是 $D$ 中允许重复的 $2n$ 个方向 $x_0,\dots,x_{2n-1}$，$I_n^{(1)}=\sum_{i=1}^{2n-1}\sin^2(x_i-x_{i-1})+\cos^2(x_{2n-1}-x_0)$，末项是收尾一对通过的比例。要证的是：$I_n^{(1)}$ 的最小值恰为 $V(\min(2n,N))$；并且 $V(1)=1$，$N\ge2$ 时 $V(2)=1$，此后 $V(2)>V(3)>\cdots>V(N)$（最小值与严格递减见 [`minimal_chained_sum`](lean:D5/S3/Quantum/Contextuality/ChainedDirectionMinimum.minimal_chained_sum)，`LEAN ✓`；$V(1)$ 与 $V(2)$ 的值为手工推导）。

把收尾项换成走到 $x_0+\pi/2$ 的一步，链就成为从 $x_0$ 出发的 $2n$ 步路，每步转过 $\lvert\delta_i\rvert\le\pi/2$，代价为 $\sin^2\delta_i$。把它提升到实数轴上，必要时取反射，使终点不小于 $x_0+\pi/2$。在首次到达或越过 $x_0+\pi/2$ 之前，把停留过且落在 $[x_0,x_0+\pi/2)$ 内的点排成 $x_0=t_0<\cdots<t_{r-1}$，再记 $t_r=x_0+\pi/2$，则 $r\le\min(2n,N)$。首次到达或越过 $t_j$ 的那一步从不高于 $t_{j-1}$ 的位置出发，所以盖住整段 $[t_{j-1},t_j]$。

对 $x,y\ge0$、$x+y\le\pi/2$ 有 $\sin^2(x+y)-\sin^2x-\sin^2y=2\sin x\sin y\cos(x+y)\ge0$，故一步的代价不小于它盖住的各段的 $\sin^2$ 之和；往回走的和没有盖住新间隔的步代价非负。总代价因此不小于 $V(r)$。同一恒等式还说明，在小于 $\pi/2$ 的间隔里插入一点会使和严格减小，所以 $V(r)\ge V(\min(2n,N))$。反过来，依次停在最优的那些点上，多余的步原地不动，便取到这个值。

取到最小值且 $\min(2n,N)\ge3$ 时，非零的步只能朝同一方向依次走过一组最优点：若一步盖住两段而不增加代价，它必转过 $\pi/2$，单这一步的代价已是 $1$。

**限高复合（`手工推导`）。** 射线 $[P:Q]$ 由互素整数 $P,Q$ 表示，对应高斯整数 $P+Qi$，复合就是相乘后约去公因子。每一步是高度不超过 $M$（$M\ge2$）的射线 $[s:t]$，即 $s,t$ 互素且绝对值不超过 $M$。记 $c_M=M^2+(M-1)^2$，$\mathcal P(M)$ 为能写成 $a^2+b^2$（$1\le b<a\le M$）的奇素数的集合，$r$ 为它的元素个数。要证的是：步数不限时，能到达的既约射线正是 $P^2+Q^2$ 的奇素因子都在 $\mathcal P(M)$ 中的那些，它们构成群 $\mathbb Z/4\times\mathbb Z^r$；$n$ 步复合所得的既约射线满足 $P^2+Q^2\le c_M^n$，对每个 $n$ 都由 $[M:M-1]$ 自身复合 $n$ 次取到等号。

设 $s,t$ 互素、绝对值不超过 $M$，奇素数 $p$ 整除 $s^2+t^2$，则 $p=a^2+b^2$，$a>b$。若 $s^2+t^2=p$，由表示唯一得 $a\le M$；否则 $M^2\ge(s^2+t^2)/2\ge p>a^2$。复合后的 $P^2+Q^2$ 整除各步的 $s^2+t^2$ 之积，必要性由此得出。

反过来，互素的 $P+Qi$ 分解为单位、至多一个 $1+i$ 和若干 $a\pm bi$，每个因子都是一步。$(a+bi)(a-bi)=p$ 使两个共轭因子互为逆元，而 $(1+i)^4=-4$，所以由分解唯一，全部能到达的射线构成群 $\mathbb Z/4\times\mathbb Z^r$：$[1:1]$ 生成 $\mathbb Z/4$，每个 $p\in\mathcal P(M)$ 贡献一个无限阶生成元。

高度的论证如下。既约的一步 $[s:t]$ 若 $\lvert s\rvert=\lvert t\rvert$ 则 $s^2+t^2=2$，否则 $s^2+t^2\le c_M$。$M+(M-1)i$ 既约，模方 $c_M$ 为奇数；奇素数在高斯整数中没有平方因子，所以整除它的 $n$ 次幂的有理素数必整除它自身。它的 $n$ 次幂因此仍既约，等号成立。

**平面步数的精确指数（`手工推导`；其中两处引用 `文献结果`）。** 沿用上文的记号，$\kappa=Q^2/(P^2+Q^2)$，$S(\varepsilon)$ 为做出 $0<\kappa\le\varepsilon$ 所需的最少步数。把 $\mathcal P(M)$ 的素数写成 $a_j^2+b_j^2$（$a_j>b_j\ge1$，$1\le j\le r$），令 $x_j=\frac4\pi\arg(a_j+b_ji)$。对整向量 $e\in\mathbb Z^r$ 记 $\lvert e\rvert=\max_j\lvert e_j\rvert$，$\lVert y\rVert$ 为 $y$ 到最近整数的距离。$\omega$ 是使 $\lVert e\cdot x\rVert\le\lvert e\rvert^{-w}$ 有无穷多个解 $e\ne0$ 的 $w$ 的上确界；$\hat\omega$ 是满足下述条件的 $w$ 的上确界：对每个充分大的 $H$，都有 $0<\lvert e\rvert\le H$ 使 $\lVert e\cdot x\rVert\le H^{-w}$。由鸽笼原理 $r\le\hat\omega\le\omega$；由[§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md)所引的 Baker 与 Wüstholz 定理（`文献结果`），$\omega<\infty$。要证的是：$\varepsilon\to0$ 时，$\ln S(\varepsilon)/\ln(1/\varepsilon)$ 的下极限为 $1/(2\omega)$，上极限为 $1/(2\hat\omega)$。

先看 $e\ne0$ 时 $e\cdot x$ 不是整数。否则把 $e_j>0$ 的 $(a_j+b_ji)^{e_j}$ 与 $e_j<0$ 的 $(a_j-b_ji)^{-e_j}$ 相乘得到 $z$，它的辐角是 $\pi/4$ 的整数倍，$z^4$ 为实数，$z^4=\bar z^4$；但 $z$ 与 $\bar z$ 的素因子两两不相伴，与分解唯一矛盾。再看一条射线的转角。既约的 $P+Qi$ 中，$a_j+b_ji$ 与 $a_j-b_ji$ 至多出现一个，以 $e_j$ 记带符号的次数，则转角模 $\pi$ 等于 $\frac\pi4(k+e\cdot x)$，$k$ 为整数。复合时 $e$ 相加，约去公因子不改变它；一步的 $s^2+t^2\le2M^2$，奇素因子都不小于 $5$，所以 $n$ 步复合满足 $\sum_j\lvert e_j\rvert\le cn$，$c=\log_5(2M^2)$。$e=0$ 时 $\kappa$ 只取 $0$、$\frac12$、$1$；$e\ne0$ 时 $\kappa\ge\sin^2(\frac\pi4\lVert e\cdot x\rVert)$。反过来，给定 $e\ne0$，用 $\sum_j\lvert e_j\rvert$ 步 $[a_j:\pm b_j]$，再用 $[1:0]$、$[1:1]$、$[0:1]$、$[1:-1]$ 中的一步调整 $k$，便取到 $\kappa=\sin^2(\frac\pi4\lVert e\cdot x\rVert)>0$。

所以 $S(\varepsilon)$ 与使 $\sin^2(\frac\pi4\lVert e\cdot x\rVert)\le\varepsilon$ 的非零 $e$ 的最小 $\lvert e\rvert$，在 $\varepsilon\to0$ 时相差至多只依赖 $M$ 的倍数。若 $w<\omega$，取无穷多个满足 $\lVert e\cdot x\rVert\le\lvert e\rvert^{-w}$ 的 $e$ 与 $\varepsilon=\sin^2(\frac\pi4\lvert e\rvert^{-w})$，得下极限不超过 $1/(2w)$；若 $w>\omega$，除有限个外 $\lVert e\cdot x\rVert>\lvert e\rvert^{-w}$，得下极限不小于 $1/(2w)$。若 $w<\hat\omega$，对小的 $\varepsilon$ 取 $H=\varepsilon^{-1/(2w)}$，得上极限不超过 $1/(2w)$；若 $w>\hat\omega$，有任意大的 $H$，使 $0<\lvert e\rvert\le H$ 时总有 $\lVert e\cdot x\rVert>H^{-w}$，取 $\varepsilon=\sin^2(\frac\pi4H^{-w})$，得上极限不小于 $1/(2w)$。证毕。

因此 $S(\varepsilon)=\varepsilon^{-1/(2r)+o(1)}$ 当且仅当 $\omega=r$。上、下极限相等也只有这一种情形：$1,x_1,\dots,x_r$ 在有理数上线性无关（各 $a_j+b_ji$ 是高斯素数，范数是互不相同且模 $4$ 余 $1$ 的素数，故 [`linearIndependent_arg_prime_div_pi_iff`](lean:D5/S3/Arith/DiophantineApproximation/GaussianArgumentIndependence.linearIndependent_arg_prime_div_pi_iff)，`LEAN ✓`，给出 $1$ 与各 $\frac1\pi\arg(a_j+b_ji)=\frac{x_j}4$ 线性无关；乘以 $4$ 不影响结论），而 $\hat\omega>r$ 时 $\omega>\hat\omega$（A. Marnat 与 N. Moshchevitin，*Mathematika* **66**，818–854，2020，定理 1，[10.1112/mtk.12045](https://doi.org/10.1112/mtk.12045)，`文献结果`）。$\omega=r$ 对几乎所有 $x\in\mathbb R^r$ 成立，对这里的 $x$ 没有判定。$M=2$ 时 $r=1$，$x=\frac4\pi\arctan\frac12$。设 $q_k$ 为它的渐近分数的分母，$0<q<q_{k+1}$ 时 $\lVert qx\rVert\ge\lVert q_kx\rVert>1/(2q_{k+1})$，所以 $\hat\omega=1$，上极限恒为 $\frac12$；下极限为 $1/(2(\mu-1))$，$\mu$ 是 $x$ 的无理性指数。

**$\mathbb{QP}^3$ 上的限高复合（`手工推导`；其中三处引用 `文献结果`）。** 射线 $[w:x:y:z]$ 由坐标互素的整四元数 $q=w+xi+yj+zk$ 表示，差一个符号；记 $N(q)=w^2+x^2+y^2+z^2$，高度为坐标绝对值的最大值。复合是四元数相乘后约去坐标的最大公因子。这正是有理四元数乘法群模去非零有理数后的乘法，所以复合满足结合律，有限次复合与加括号的方式无关，$[\bar q]$ 是 $[q]$ 的逆。设 $M\ge1$，每一步是高度不超过 $M$ 的射线，$G_M$ 是有限个步的复合的集合，$\mathcal S_M$ 是步的范数的素因子的集合。要证的是：射线 $[q]$ 属于 $G_M$，当且仅当 $N(q)$ 的素因子都在 $\mathcal S_M$ 中；并且 $\mathcal S_M$ 由不超过 $M^2$ 的素数，以及满足 $M^2<p\le4M^2$、且 $p$、$2p$ 或 $3p$ 是四个绝对值不超过 $M$ 的整数的平方和的素数 $p$ 组成。

若 $q_1\cdots q_n=c\,q$，$q$ 的坐标互素、$c$ 为整数，则 $c^2N(q)=\prod_kN(q_k)$，必要性由此得出。步的共轭仍是步，所以 $G_M$ 是群。由拉格朗日四平方定理（J. Voight，*Quaternion Algebras*，Springer GTM **288**，2021，定理 11.4.3，[10.1007/978-3-030-56694-4](https://doi.org/10.1007/978-3-030-56694-4)，`文献结果`），素数 $p\le M^2$ 是四个平方之和，每个平方不超过 $M^2$，坐标公因子的平方整除 $p$ 故为 $1$，这就是范数为 $p$ 的一步。若 $p>M^2$ 整除某一步的范数 $n$，则 $n\le4M^2<4p$，故 $n\in\{p,2p,3p\}$。反过来，$p\ge5$ 且 $p$、$2p$ 或 $3p$ 是四个绝对值不超过 $M$ 的整数的平方和时，这个数没有大于 $1$ 的平方因子，所以四个整数互素，给出一步，$p\in\mathcal S_M$。$2=1^2+1^2$ 与 $3=1^2+1^2+1^2$ 总在 $\mathcal S_M$ 中。于是每个 $p\in\mathcal S_M$、$p\ge5$ 都有一步，其范数恰为 $p$、$2p$ 或 $3p$。

设 $p$ 为奇素数。$a^2$ 与 $-1-b^2$ 模 $p$ 各取 $(p+1)/2$ 个值，故有整数 $a,b$ 使 $a^2+b^2\equiv-1\pmod p$。令 $\varphi(i)=\begin{pmatrix}a&b\\b&-a\end{pmatrix}$、$\varphi(j)=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$、$\varphi(k)=\varphi(i)\varphi(j)$。它们满足 $\varphi(i)^2=\varphi(j)^2=-1$、$\varphi(i)\varphi(j)=-\varphi(j)\varphi(i)$，与单位矩阵线性无关，所以 $\varphi$ 是从模 $p$ 的整四元数到 $\mathbb F_p$ 上二阶矩阵的环同构，$\det\varphi(q)\equiv N(q)$，而 $\varphi(\bar q)$ 是 $\varphi(q)$ 的伴随矩阵。$q$ 坐标互素且 $p\mid N(q)$ 时，$\varphi(q)$ 非零而行列式为零，秩为一；记它的像为 $\ell(q)\in\mathbb P^1(\mathbb F_p)$。秩一矩阵 $X$ 的伴随矩阵非零且 $\operatorname{adj}(X)X=0$，所以它的核恰是 $X$ 的像。因此若 $s$ 也坐标互素、$p\mid N(s)$ 且 $\ell(s)=\ell(q)$，则 $\bar sq$ 的坐标都被 $p$ 整除。记 $q'$ 为 $\bar sq$ 约去公因子所得，则 $[q]=[s][q']$，$N(q')=N(s)N(q)/c^2$ 且 $p\mid c$。$N(s)$ 恰含一个因子 $p$ 时，$N(q')$ 中 $p$ 的次数比 $N(q)$ 中少，不整除 $N(s)$ 的素数的次数不增。

平方数模 $8$ 只取 $0$、$1$、$4$，四个平方之和被 $8$ 整除时四个数都是偶数，所以坐标互素时 $N(q)$ 不被 $8$ 整除。范数为 $2$ 的幂的射线因此只有范数为 $1$、$2$、$4$ 的二十四条，它们的高度都是一。

十六条高度为一、范数为 $3$ 的射线取遍 $\mathbb P^1(\mathbb F_3)$ 的四个点，例如 $1+i+j$、$1-i+j$、$1+i-j$、$1+i+k$ 各对应一个点。设 $N(q)=2^a3^b$，$b\ge1$，取其中 $\ell(s)=\ell(q)$ 的一条 $s$，则 $[q]=[s][q']$，$N(q')$ 只含素因子 $2$、$3$，且 $3$ 的次数更小。至多 $b$ 次后余下范数为 $2$ 的幂的射线。所以 $N(q)$ 只含素因子 $2$、$3$ 的射线都属于 $G_1$。

取 $R=\mathbb Z[1/3]$、$O=R+Ri+Rj+Rk$。哈密顿四元数代数只在 $2$ 与 $\infty$ 分歧（Voight，定理 14.3.8 的证明，`文献结果`），在 $3$ 不分歧，所以强逼近定理适用：对素数 $p\ge5$，$O$ 中范数为一的元素模 $p$ 取遍 $\mathrm{SL}_2(\mathbb F_p)$（Voight，推论 28.5.14，`文献结果`）。这样的元素是 $3^{-e}q$，$q$ 坐标互素且 $N(q)=3^{2e}$，所以 $[q]\in G_1$，而 $\varphi(q)$ 与该元素的矩阵只差一个非零常数。$\mathrm{SL}_2(\mathbb F_p)$ 在 $\mathbb P^1(\mathbb F_p)$ 上可迁，所以对 $\mathbb P^1(\mathbb F_p)$ 的任意两点，有 $[k]\in G_1$ 使 $\varphi(k)$ 把前一点送到后一点。

设 $N(q)$ 的素因子都在 $\mathcal S_M$ 中，且某个素数 $p\ge5$ 整除 $N(q)$。取范数为 $pm$（$m\in\{1,2,3\}$）的一步 $s$，再取 $[k]\in G_1$ 使 $\varphi(k)\ell(s)=\ell(q)$，令 $t$ 为 $ks$ 约去公因子所得。$\varphi(k)$ 可逆、$\varphi(s)\ne0$，所以约去的公因子不含 $p$，$N(t)$ 恰含一个因子 $p$，其余素因子只有 $2$、$3$，并且 $\ell(t)=\ell(q)$。于是 $[q]=[k][s][q']$，$N(q')$ 的素因子仍在 $\mathcal S_M$ 中，而它的不小于 $5$ 的素因子的次数之和比 $N(q)$ 的小。重复下去，最后余下的射线的范数只含素因子 $2$、$3$，属于 $G_1\subseteq G_M$。所以 $[q]\in G_M$。

**$\mathbb{QP}^3$ 上的步数律（`手工推导`；其中三处引用 `文献结果`）。** 对 $q=w+xi+yj+zk$ 记 $\kappa(q)=(x^2+y^2+z^2)/N(q)$。要证的是：$n$ 步复合的非零 $\kappa$ 不小于 $(4M^2)^{-n}$；对每个偶数 $n\ge2$，有 $n$ 个高度为一的步，其复合满足 $0<\kappa<2\cdot3^{-n/2}$。前一条由 $\kappa(q)\ge1/N(q)$ 和 $N(q)\le\prod_kN(q_k)\le(4M^2)^n$ 得出。

再看后一条。设 $n=2m$，$w=3^m-1$，则 $3^n-w^2=2\cdot3^m-1$。$3^m$ 模 $8$ 余 $1$ 或 $3$，所以 $2\cdot3^m-1$ 模 $8$ 余 $1$ 或 $5$，由三平方和定理（Voight，定理 14.3.8，`文献结果`）它等于某个 $x^2+y^2+z^2$。令 $q=w+xi+yj+zk$，则 $N(q)=3^n$。坐标的公因子的平方整除 $3^n$，而 $w$ 不被 $3$ 整除，所以坐标互素，并且 $\kappa(q)=(2\cdot3^m-1)/3^{2m}<2\cdot3^{-m}$。按上文对范数 $2^a3^b$ 的论证，$[q]$ 是至多 $n$ 个范数为 $3$ 的高度为一的步与一条范数为 $1$ 的射线的复合；这条范数为 $1$ 的射线并入最后一步，高度仍是一。步数不足 $n$ 时用 $[1:0:0:0]$ 补足。

最后看速率。记 $\kappa_{\min}(n)$ 为 $n$ 个高度不超过 $M$ 的步的复合的最小非零 $\kappa$；$[1:0:0:0]$ 是一步，所以 $\kappa_{\min}$ 随 $n$ 不增，由上一条，$M=1$、$n\ge2$ 时 $\kappa_{\min}(n)\le\kappa_{\min}(2\lfloor n/2\rfloor)<2\sqrt3\cdot3^{-n/2}$。反过来，设 $[q]$ 是 $n$ 个高度为一的步 $q_k$ 的复合，$q=w+xi+yj+zk$ 坐标互素，$\kappa(q)>0$。由 $c^2N(q)=\prod_kN(q_k)$ 与 $N(q_k)\in\{1,2,3,4\}$，$N=N(q)=2^a3^b$，$b$ 不超过范数为 $3$ 的步数；$N$ 不被 $8$ 整除，故 $a\le2$；$a\ge1$ 时至少有一步范数为偶数，$b\le n-1$。所以 $N\le\frac43\cdot3^n$。$\kappa>0$ 即 $\lvert w\rvert<\sqrt N$，而 $\kappa=(\sqrt N-\lvert w\rvert)(\sqrt N+\lvert w\rvert)/N\ge(\sqrt N-\lvert w\rvert)/\sqrt N$。$N$ 是平方数时 $\sqrt N-\lvert w\rvert\ge1$。否则 $N=dQ^2$，$d\in\{2,3,6\}$，$Q=2^{\lfloor a/2\rfloor}3^{\lfloor b/2\rfloor}$，$\xi=\lvert w\rvert/Q$ 是既约分母只含素因子 $2$、$3$ 的有理数，$0\le\xi<\sqrt d$，它的高度 $H(\xi)$（既约分子与分母的绝对值的较大者）小于 $3Q$。Ridout 定理（D. Ridout，*Mathematika* **4**，125–131，1957，[10.1112/S0025579300001182](https://doi.org/10.1112/S0025579300001182)，`文献结果`）的一个特例是：给定代数数 $\alpha$、有限的素数集 $S$ 与 $\delta>0$，既约分母只含 $S$ 中素数且满足 $\lvert\alpha-\xi\rvert<H(\xi)^{-1-\delta}$ 的有理数 $\xi$ 只有有限个。取 $\alpha=\sqrt d$、$S=\{2,3\}$。$\sqrt d$ 是无理数，有限个例外到它的距离也是正的，所以有 $c_\delta>0$，使 $\lvert\sqrt d-\xi\rvert\ge c_\delta H(\xi)^{-1-\delta}$ 对所有这样的 $\xi$ 与三个 $d$ 成立。于是 $\sqrt N-\lvert w\rvert=Q\lvert\sqrt d-\xi\rvert\ge c_\delta3^{-1-\delta}Q^{-\delta}\ge c_\delta3^{-1-\delta}N^{-\delta/2}$，$\kappa\ge c_\delta3^{-1-\delta}N^{-(1+\delta)/2}$，代入 $N\le\frac43\cdot3^n$ 得 $\kappa_{\min}(n)\ge c'_\delta3^{-(1+\delta)n/2}$。$\delta$ 任意，所以 $\frac1n\ln\kappa_{\min}(n)\to-\frac12\ln3$。Ridout 定理的证明只说明例外为有限个，没有给出它们大小的上界，所以 $c_\delta$ 无法由证明算出。$n$ 步高度为一的复合恰是 $N=2^a3^b$、$a\le2$、$b\le n$、且 $a\ge1$ 时 $b\le n-1$ 的全部射线：上面的约去法每约去一个因子 $3$ 用一个范数为 $3$ 的步，剩下一条范数为 $1$、$2$ 或 $4$ 的射线；范数为 $2$ 或 $4$ 的是再一步，范数为 $1$ 的并入最后一步。称 $w$ 对 $N$ 可用，若 $0\le w<\sqrt N$ 且 $N-w^2=x^2+y^2+z^2$、$\gcd(w,x,y,z)=1$。于是存在固定的 $K>0$ 使对一切 $n$ 有 $\kappa_{\min}(n)\ge K\cdot3^{-n/2}$，当且仅当在 $\lfloor\sqrt N\rfloor$ 对 $N$ 可用的非平方数 $N=2^a3^b$（$a\le2$）上，$\sqrt N-\lfloor\sqrt N\rfloor$ 有正的下界 $c$。若有，则 $\kappa>0$ 的复合或者 $\lvert w\rvert\le\sqrt N-1$，或者 $\lvert w\rvert=\lfloor\sqrt N\rfloor$ 可用而 $\sqrt N-\lvert w\rvert\ge c$，由 $N\le4\cdot3^{n-1}$ 得 $\kappa\ge\min(1,c)/\sqrt N\ge\frac{\sqrt3}2\min(1,c)\,3^{-n/2}$。反之，若沿这样的 $N_j=2^{a_j}3^{b_j}$ 有 $c_j=\sqrt{N_j}-\lfloor\sqrt{N_j}\rfloor\to0$，可用的表示给出一个 $\kappa\le2c_j/\sqrt{N_j}$ 的复合，它用 $n_j$ 步，$a_j=0$ 时 $n_j=b_j$，否则 $n_j=b_j+1$；由 $N_j\ge\frac23\cdot3^{n_j}$ 得 $\kappa_{\min}(n_j)\le\sqrt6\,c_j\,3^{-n_j/2}$。

$M\ge2$ 时，四个坐标都是 $\pm M$ 的四元数有公因子 $M$，所以坐标互素、高度不超过 $M$ 的射线范数不超过 $P_M=3M^2+(M-1)^2=4M^2-2M+1$，由 $[M:M:M:M-1]$ 取到。于是 $N(q)\le P_M^n$，$N(q)$ 的素因子都在 $\mathcal S_M$ 中，$d$ 只取有限个无平方因子的数，同样的论证给出 $\kappa_{\min}(n)\ge c_{M,\delta}P_M^{-(1+\delta)n/2}$。这个范数界取得到：$q_0=M+Mi+Mj+(M-1)k$ 的范数 $P_M$ 是奇数，且模 $M$ 余 $1$；对 $P_M$ 的素因子 $p$，$\varphi(q_0)$ 秩为一，迹为 $2M\not\equiv0\pmod p$，而秩一矩阵满足 $X^2=(\operatorname{tr}X)X$，所以 $\varphi(q_0)^n\ne0$，$q_0^n$ 坐标互素，范数为 $P_M^n$。所以 $M\ge2$ 时，$n$ 步复合约去公因子后的最大范数恰为 $P_M^n$（[`isGreatest_normSq_reduced_product`](lean:D5/S3/Geometry/Rotations/BoundedHeightQuaternionNorm.isGreatest_normSq_reduced_product)）。一般地，$n\ge2$ 时整四元数 $q$ 的幂 $q^n$ 坐标互素，当且仅当 $q$ 坐标互素且 $2\operatorname{Re}q$ 与 $N(q)$ 互素（[`primitive_pow_iff`](lean:D5/S3/Geometry/Rotations/BoundedHeightQuaternionNorm.primitive_pow_iff)）；对 $q_0$，这就是 $2M$ 与 $P_M=2M(2M-1)+1$ 互素。另一方向，令 $Q=Q_M$ 为最大的奇数，使坐标互素、范数为 $Q$ 的整四元数都是步。不超过 $(M+1)^2$ 的最大奇数有这个性质：坐标 $c$ 满足 $c^2\le(M+1)^2$，而 $\lvert c\rvert=M+1$ 会迫使其余坐标为零，坐标就不互素；有这个性质的奇数都是某个步的范数，不超过 $P_M$，所以 $Q_M$ 存在，且可由有限次检验求出。例如 $Q_3=23$：$23-4^2=7$ 不是三个平方数之和，$5^2>23$，所以坐标的绝对值都不超过 $3$，而不超过 $P_3=31$ 的更大奇数 $25$、$27$、$29$、$31$ 都有含坐标 $4$ 或 $5$ 的互素表示。对整除 $Q$ 的最高素数幂 $p^e$，把 $a^2+b^2\equiv-1$ 提升到模 $p^e$（亨泽尔引理，导数 $2a$ 或 $2b$ 可逆），$\varphi$ 就成为模 $p^e$ 的整四元数到 $\mathbb Z/p^e$ 上 $2\times2$ 矩阵的环同构，且 $\det\varphi(q)\equiv N(q)$、$\varphi(\bar q)$ 是伴随矩阵。坐标互素且 $p^e\mid N(q)$ 时，$\varphi(q)$ 模 $p$ 不为零、行列式模 $p^e$ 为零，它的像是一条自由的秩一直线 $\ell_{p^e}(q)\in\mathbb P^1(\mathbb Z/p^e)$，共 $p^{e-1}(p+1)$ 个可能，而伴随矩阵把这条直线映为零。所以若范数为 $Q$ 的 $s$、$s'$ 在每个 $p^e$ 上的点相同，则 $\bar ss'$ 的坐标都被 $Q$ 整除，$s'=su$，$u$ 的范数为一，每组点至多含四条射线。由雅可比四平方定理（M. D. Hirschhorn，*Proc. Amer. Math. Soc.* **101**，436–438，1987，[10.1090/S0002-9939-1987-0908644-9](https://doi.org/10.1090/S0002-9939-1987-0908644-9)，`文献结果`），范数为奇数 $r$ 的整四元数有 $8\sigma(r)$ 个，$\sigma$ 为因数和；由默比乌斯反演，坐标互素、范数为 $Q$ 的整四元数有 $8\sum_{d^2\mid Q}\mu(d)\sigma(Q/d^2)=8\prod p^{e-1}(p+1)$ 个，即 $4\prod p^{e-1}(p+1)$ 条射线，所以每组点都取到。若 $t$ 坐标互素、$N(t)=Q^j$，取点与 $t$ 相同的 $s$，同理 $t'=\bar st/Q$ 是整四元数、坐标互素、范数为 $Q^{j-1}$，$t=st'$；$j$ 次之后剩下的单位并入最后一步。取 $n=2m$、$w=Q^m-1$，则 $Q^n-w^2=2Q^m-1$ 模 $8$ 余 $1$ 或 $5$，由三平方和定理是某个 $x^2+y^2+z^2$；$Q$ 与 $w$ 互素，所以 $q=w+xi+yj+zk$ 坐标互素，$\kappa(q)=(2Q^m-1)/Q^{2m}<2Q^{-m}$。$M=1$ 时 $Q_1=3$，就是上一条。

---

## G.8 有理测量方向的 CHSH 取值集 {#sec-appendix-g-rational-chsh}

本节证明[§39.12.2](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md#sec-ch39-42-2)的一条结论：四个测量方向各自取遍三维单位球面上的有理点时，CHSH 读数取到哪些有理数，以及它们离 $2\sqrt2$ 有多远。

**取值集。** 对种子 $\lvert00\rangle+\lvert11\rangle$ 和有理测量方向，读数在 $\lvert s\rvert<2\sqrt2$ 之内受到的唯一算术限制来自素数 $2$：$s=a_0\cdot b_0+a_0\cdot b_1+a_1\cdot b_0-a_1\cdot b_1$（$a_i,b_j\in\mathbb{Q}^3$ 为单位向量）恰好取遍 $s^2<8$ 且既约分母为奇数的有理数（`手工推导`）。种子的关联是 $a_xb_x-a_yb_y+a_zb_z$，把 $b_y$ 换成 $-b_y$ 就化为点积；单态的关联是 $-a\cdot b$，读数集合相同。

**必要性。** 把有理单位向量写成 $A/m$，$A$ 是本原整向量，$A\cdot A=m^2$。平方数模 $4$ 余 $0$ 或 $1$，所以 $A$ 恰有一个坐标是奇数，$m$ 是奇数（Godsil 与 Zaks，*Colouring the sphere*，引理 1.2 的证明，[arXiv:1201.0486](https://arxiv.org/abs/1201.0486) ），$s$ 的分母便是奇数。又 $\lvert b_0+b_1\rvert^2+\lvert b_0-b_1\rvert^2=4$ 给出 $\lvert s\rvert\le\lvert b_0+b_1\rvert+\lvert b_0-b_1\rvert\le2\sqrt2$，而 $8$ 不是有理数的平方，所以 $s^2<8$。四个方向共面时，取与它们都正交的本原整向量 $n$。$A/m$ 模 $2$ 等于奇坐标所在的基向量，由 $n\cdot A=0$ 知 $n$ 在该位置的坐标是偶数；$n$ 至少有一个奇坐标，所以四个奇坐标至多占两个位置。此时 $b_0+b_1$ 与 $a_0+a_1$ 模 $2$ 各为零或同为这两个基向量之和，$s\equiv(a_0+a_1)\cdot(b_0+b_1)\equiv0$，分子是偶数。

**充分性。** 设 $s=p/q$ 既约，$q$ 为奇数，$p^2<8q^2$。$p$ 为偶数时取 $k=0$、$e=1$；$p$ 为奇数时取 $m=2n^2+1$、$k=1/m$、$e=(2n^2+2n\mathrm{i})/m$，$n$ 大到使 $8-4k^2-s^2>0$。两种情形都有 $\lvert e\rvert^2+k^2=1$。前者 $8-s^2=(2/q)^2\bigl(2q^2-(p/2)^2\bigr)$，括号内的正整数模 $8$ 余 $1$、$2$ 或 $6$；后者 $(qm)^2(8-4k^2-s^2)=8q^2m^2-p^2m^2-4q^2$ 模 $8$ 余 $3$。它们都不是 $4^a(8b+7)$ 形的数，所以[是三个有理数的平方和](lean:D5/S3/QuadraticForms/LegendreThreeSquares.rational_ternary_iff)，于是 $8-4k^2-s^2=v_1^2+v_2^2+v_3^2$，$v_i$ 为有理数。在四元数中令 $v=v_1\mathrm{i}+v_2\mathrm{j}+v_3\mathrm{k}$、$G=e+\mathrm{j}$，$\lvert G\rvert^2=2-k^2$，并令 $G(s+v)/\lvert G\rvert^2$ 的四个坐标依次组成两个复数 $x$、$y$。范数可乘，所以 $\lvert x\rvert^2+\lvert y\rvert^2=4$；它与 $G$ 的内积是 $s$，即 $\operatorname{Re}(\bar e x)+\operatorname{Re}y=s$。取 $b_0=(1,0,0)$、$b_1=\bigl(\tfrac14(\lvert x\rvert^2-\lvert y\rvert^2),\tfrac12\operatorname{Re}(xy),\tfrac12\operatorname{Im}(xy)\bigr)$，把 $\mathbb{C}\times\mathbb{R}$ 与 $\mathbb{R}^3$ 等同，则 $\lvert b_1\rvert=1$、$\lvert b_0+b_1\rvert=\lvert x\rvert$、$\lvert b_0-b_1\rvert=\lvert y\rvert$。两个等长的有理向量相等，或由沿其差的反射互换，这个反射是有理的。把送 $(x,0)$ 到 $b_0+b_1$ 的变换作用在 $(e,k)$ 上得 $a_0$，把送 $(y,0)$ 到 $b_0-b_1$ 的变换作用在 $(1,0,0)$ 上得 $a_1$，四个方向都是有理单位向量，读数就是 $s$。

**亏格。** 对取到的既约读数 $s=p/q$，$8-s^2=(8q^2-p^2)/q^2$。$p$ 为奇数时分子模 $8$ 余 $7$，所以不小于 $7$；$p=2j$ 时分子是 $4(2q^2-j^2)\ge4$，取等即 $j^2-2q^2=-1$，正整数解由 $j+q\sqrt2=(1+\sqrt2)^{2r+1}$ 给出，$r=0$ 是 $s=\pm2$，$r\ge1$ 是[§39.12.2](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md#sec-ch39-42-2) 的佩尔阶梯。

---

## G.9 捏合圆律的等距判据与 CHSH 纯度上界的等号情形 {#sec-appendix-g-circle-law}

本节证明[§39.13.1](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md#sec-ch39-43-1)的两条结论：哪些线性映射在全部态上满足捏合的圆律，以及哪些两量子比特态取到 CHSH 的纯度上界。除注明的文献结果与下一段所引的 Lean 声明外，全部为 `手工推导`。

**圆律即等距。** 设 $\mathcal L$ 是 $d$ 阶厄米矩阵空间上的实线性映射，内积取 $\operatorname{Tr}(XY)$，$\mathcal L_\eta=(1-\eta)\,\mathrm{id}+\eta\mathcal L$，$A=2\mathcal L-\mathrm{id}$，$S_{\mathrm{lin}}(X)=1-\operatorname{Tr}X^2$。圆律是等式 $S_{\mathrm{lin}}(\mathcal L_\eta(X))-S_{\mathrm{lin}}(X)=\eta(2-\eta)\,(S_{\mathrm{lin}}(\mathcal L(X))-S_{\mathrm{lin}}(X))$。代入 $\mathcal L=\tfrac12(\mathrm{id}+A)$ 与 $\mathcal L_\eta=(1-\tfrac\eta2)\,\mathrm{id}+\tfrac\eta2A$ 并展开，两边 $\operatorname{Tr}(XA(X))$ 的系数相同，左边减右边恰为 $\tfrac12\eta(1-\eta)(\lVert A(X)\rVert^2-\lVert X\rVert^2)$。所以 $A$ 是希尔伯特—施密特等距时，圆律对一切厄米矩阵与一切实数 $\eta$ 成立。反过来，设它在某一个 $\eta\ne0,1$ 处对全部秩不超过 $2$ 的态成立，令 $B(X,Y)=\operatorname{Tr}(A(X)A(Y))-\operatorname{Tr}(XY)$，则对每个这样的态 $\rho$ 有 $B(\rho,\rho)=0$。取纯态 $p,q$ 与 $(p+q)/2$，得 $B(p,q)=0$；纯态张成厄米矩阵空间，故 $B=0$，$A$ 是等距。差额公式与这两个方向都由 Lean 内核验证（[`circle_law_iff_reflection_isometry`](lean:D5/S3/QuantumChannels/CircleLawIsometry.circle_law_iff_reflection_isometry)，`LEAN ✓`）。

**保迹的解。** 设 $\mathcal L$ 保迹，则伴随满足 $A^*(I)=I$，等距又给出 $A(I)=AA^*(I)=I$。所以保迹的解恰是 $\mathcal L=\tfrac12(\mathrm{id}+A)$，其中 $A$ 固定 $I$，在无迹厄米矩阵上是任意正交变换 $R\in O(d^2-1)$；它们必定保单位元。

**量子比特。** $d=2$ 时 $R\in O(3)$ 作用在布洛赫矢量上。若 $\det R=1$，则 $\mathcal L(\rho)=\tfrac12(\rho+U\rho U^*)$，$U$ 幺正，总是完全正的。若 $\det R=-1$，则 $-R$ 是某个 $V\in\mathrm{SU}(2)$ 的旋转，$\mathcal L(\rho)=\tfrac12(\rho+V(\operatorname{Tr}(\rho)I-\rho)V^*)$。后者是任意维数下 $\mathcal L(\rho)=\tfrac12\bigl(\rho+V(\tfrac2d\operatorname{Tr}(\rho)I-\rho)V^*\bigr)$ 的特例，$V$ 幺正。记 $\Omega=\sum_ie_i\otimes e_i$、$v=(I\otimes V)\Omega$，它的 Choi 矩阵的两倍是 $\tfrac2dI+\Omega\Omega^*-vv^*$。两个向量的范数平方都是 $d$，内积是 $\operatorname{Tr}V$，所以 $\Omega\Omega^*-vv^*$ 的秩不超过 $2$、迹为零，非零特征值是 $\pm\sqrt{d^2-\lvert\operatorname{Tr}V\rvert^2}$。按 Choi 判据（M.-D. Choi, *Linear Algebra Appl.* **10**, 285–290, 1975，[DOI](https://doi.org/10.1016/0024-3795%2875%2990075-0)，`文献结果`），完全正当且仅当 $\lvert\operatorname{Tr}V\rvert^2\ge d^2-4/d^2$。$d=2$ 时这就是 $\lvert\operatorname{Tr}V\rvert^2\ge3$，即 $V$ 的布洛赫转角不超过 $60^\circ$。对全部态满足圆律的保迹量子比特信道恰是第一族，以及第二族中满足这一转角条件的那些。

**更高维。** 设 $d\ge2$，$J(\mathcal L)=\sum_{i,j}E_{ij}\otimes\mathcal L(E_{ij})$。$J(\mathcal L)-I/d$ 是厄米且迹为零的 $d^2$ 阶矩阵，希尔伯特—施密特范数等于 $\tfrac12\lVert\mathrm{id}+R\rVert_{\mathrm{HS}}$，而迹为零的 $n$ 阶厄米矩阵 $D$ 的最小特征值不小于 $-\sqrt{(n-1)/n}\,\lVert D\rVert_{\mathrm{HS}}$。因此 $\lVert\mathrm{id}+R\rVert_{\mathrm{HS}}\le2/\sqrt{d^2-1}$ 时 $\mathcal L$ 完全正。这只是充分条件。它说明解集在完全去极化（$R=-\mathrm{id}$）附近含有 $O(d^2-1)$ 的一个非空开集，维数为 $(d^2-1)(d^2-2)/2$；$d\ge3$ 时这大于 $d^2-1$，所以有限多个各由一个幺正矩阵参数化的光滑族不能穷尽它。$A$ 本身完全正的情形则很少：这时 $J(A)\ge0$、$\operatorname{Tr}J(A)=d$、$\operatorname{Tr}J(A)^2=d^2$，迫使 $J(A)$ 秩一，从而 $A(X)=UXU^*$。若只要求 $A$ 为正映射，它把纯态送到纯态并保持 $\operatorname{Tr}(pq)$，由维格纳定理（Gy. P. Gehér, *Phys. Lett. A* **378**, 2054–2057, 2014，[DOI](https://doi.org/10.1016/j.physleta.2014.05.039)，`文献结果`）得 $A(X)=UXU^*$ 或 $UX^{\mathsf T}U^*$。

**只检验纯态。** 设 $\mathcal L$ 保迹。圆律在纯态上（某个 $\eta\ne0,1$ 处）成立即 $B(p,p)=0$ 对一切纯态 $p$ 成立。若 $\mathcal L$ 还保单位元且 $d\le3$，则圆律对全部态成立：此时 $B(I,\cdot)=0$，对任一态的谱投影 $p_1,\dots,p_d$ 有 $\sum_{j\ne i}B(p_i,p_j)=0$，$d\le3$ 时由此得每个 $B(p_i,p_j)=0$。两个条件都不能去掉。取定单位向量 $u$，信道 $\rho\mapsto\tfrac12(\rho+\operatorname{Tr}(\rho)uu^*)$ 在纯态上满足圆律，在每个混合态上（$\eta\ne0,1$）都不满足。$d\ge4$ 时，令 $A(I)=I$；对无迹厄米矩阵 $X$，令 $A(X)=-X$，只把第 $3,4$ 行、第 $1,2$ 列的块 $X_b=\begin{pmatrix}a&b\\c&e\end{pmatrix}$ 换成 $-(\cos\theta\,X_b+\sin\theta\,K(X_b))$，$K(X_b)=\begin{pmatrix}\bar e&-\bar c\\-\bar b&\bar a\end{pmatrix}$，共轭块相应改变。由 $K^2=\mathrm{id}$、$K$ 保范数以及 $\operatorname{Re}\operatorname{Tr}(X_b^*K(X_b))=2\operatorname{Re}\det X_b$，得 $\lVert A(X)\rVert^2-\lVert X\rVert^2=4\sin2\theta\,\operatorname{Re}\det X_b$。秩一矩阵的 $2$ 阶子式为零，所以纯态满足圆律；$0<\theta<\pi/2$ 时，$\tfrac12(vv^*+ww^*)$（$v=(e_1+e_3)/\sqrt2$，$w=(e_2+e_4)/\sqrt2$）的 $\det X_b=1/16$，不满足。映射 $\mathcal L=\tfrac12(\mathrm{id}+A)$ 与完全去极化之差的希尔伯特—施密特范数是 $2\sqrt2\sin(\theta/2)$，它不超过 $1/d$ 时 $\mathcal L$ 是保单位元的信道。

**CHSH 的纯度上界。** 设 $\rho$ 是两量子比特态，$\mathbf r,\mathbf s$ 是两侧的布洛赫向量，$T_{ij}=\operatorname{Tr}\rho(\sigma_i\otimes\sigma_j)$，$\langle\mathcal C\rangle_{\max}$ 是对全部自旋测量方向取的最大 CHSH 读数。要证的是：$\langle\mathcal C\rangle^2\le8\operatorname{Tr}\rho^2$，且某组方向取到等号，当且仅当局域幺正变换能把 $\rho$ 化为 $D_\eta(\lvert\Phi^+\rangle\langle\Phi^+\rvert)=(1-\eta)\lvert\Phi^+\rangle\langle\Phi^+\rvert+\eta\operatorname{diag}(\tfrac12,0,0,\tfrac12)$，$\eta\in[0,1]$，这个 $\eta$ 由 $\rho$ 唯一确定。不等式本身是 Santos 的结果（E. Santos, [arXiv:quant-ph/0301171v5](https://arxiv.org/abs/quant-ph/0301171v5), 2004，定理 1、式 (11)，`文献结果`），下面的缺额公式也给出它。

取局域基使 $T=\operatorname{diag}(t_1,t_2,t_3)$，$|t_3|$ 最小，符号不限。由 [§13.2 的 Horodecki 判据](ch13-s02-bell-states.md)，$\langle\mathcal C\rangle_{\max}^2=4(t_1^2+t_2^2)$。纯度满足 $4\operatorname{Tr}\rho^2=1+|\mathbf r|^2+|\mathbf s|^2+t_1^2+t_2^2+t_3^2$。态在该基下四个贝尔态上的权重 $p_\beta=\langle\beta\rvert\rho\lvert\beta\rangle$ 只含 $t_i$：$4p_{\Psi^\mp}=1-t_3\mp(t_1+t_2)$，$4p_{\Phi^\pm}=1+t_3\pm(t_1-t_2)$。于是 $16(p_{\Psi^-}p_{\Psi^+}+p_{\Phi^-}p_{\Phi^+})=2(1+t_3^2-t_1^2-t_2^2)$，从而

$$
8\operatorname{Tr}\rho^2-\langle\mathcal C\rangle_{\max}^2=2(|\mathbf r|^2+|\mathbf s|^2)+16\,(p_{\Psi^-}p_{\Psi^+}+p_{\Phi^-}p_{\Phi^+})\ge0 .
$$

某组方向取到等号时，$\langle\mathcal C\rangle_{\max}$ 也取到等号，右边各项为零。这时 $\mathbf r=\mathbf s=0$ 且 $T$ 对角，态在贝尔基下对角，并且至多两个权重非零。四个贝尔态的 $(t_1,t_2,t_3)$ 是正四面体的顶点。一侧绕坐标轴转 $180^\circ$ 改变其中两个分量的符号，两侧同时轮换坐标轴则轮换三个分量；这些局域旋转生成四面体的旋转群，能把任意两个顶点依次变为任意另外两个。所以可把权重较大的贝尔态变为 $\Phi^+$，另一个变为 $\Phi^-$，而 $D_\eta(\lvert\Phi^+\rangle\langle\Phi^+\rvert)$ 正是二者以权重 $1-\eta/2$ 与 $\eta/2$ 的混合。

反过来，这一混合的 $T=\operatorname{diag}(1-\eta,-(1-\eta),1)$，$\mathbf r=\mathbf s=0$，所以 $\langle\mathcal C\rangle_{\max}^2=4\bigl(1+(1-\eta)^2\bigr)=8\operatorname{Tr}\rho^2$。局域幺正变换不改变 $T$ 的奇异值 $1,1-\eta,1-\eta$，所以 $\eta$ 唯一。

## G.10 限制成对相对高度时 CHSH 最大值的佩尔阶梯 {#sec-appendix-g-pell-staircase}

本节证明 [§39.12.3](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md#sec-ch39-42-3) 读法二中的最大值（`手工推导`）。

**陈述。** 角 $\theta\in[0,\pi]$ 的高度不超过 $M$，是指 $\tan(\theta/2)=t/s$，其中 $s,t\ge0$ 是互素整数，$\max(s,t)\le M$；$s=0$ 表示 $\theta=\pi$。它的射线是 $(s,t)$，也写作 $[s:t]$。记 $P_0=0$、$P_1=1$、$P_{k+1}=2P_k+P_{k-1}$，$H_k=P_k+P_{k-1}$。设 $a_0,a_1,b_0,b_1$ 是维数至少为 $2$ 的实内积空间中的单位向量，$\theta_{ij}$ 是 $a_i$ 与 $b_j$ 的夹角，$S=a_0\cdot b_0+a_0\cdot b_1+a_1\cdot b_0-a_1\cdot b_1$。只要求四个角 $\theta_{ij}$ 的高度不超过 $M$。若 $M\ge3$ 且 $H_k\le M<H_{k+1}$，则

$$
\lvert S\rvert\le S^*:=\frac{2H_{2k-1}}{P_{2k-1}},\qquad 8-(S^*)^2=\frac{4}{P_{2k-1}^2}.
$$

$S=S^*$ 当且仅当 $\theta_{00},\theta_{01},\theta_{10},\pi-\theta_{11}$ 中有两个的射线是 $(P_k,P_{k-1})$，另两个的射线是 $(H_k,H_{k-1})$，并且 $\theta_{11}=\theta_{00}+\theta_{01}+\theta_{10}$。这时四个向量共面，这样的角度表共六张。$-S^*$ 恰在六张取补角的表上取到。$M=1$ 时 $\lvert S\rvert$ 的最大值是 $2$；$M=2$ 时，维数至少为 $3$ 则最大值是 $12/5$，平面内是 $2$。

**第一步：几何只进入一条不等式。** 设 $x,y,z$ 是单位向量，$x,y$ 的夹角为 $\alpha$，$y,z$ 的夹角为 $\beta$。写 $x=\cos\alpha\,y+\sin\alpha\,x'$、$z=\cos\beta\,y+\sin\beta\,z'$，其中 $x',z'$ 是与 $y$ 正交的单位向量。于是 $x\cdot z\ge\cos\alpha\cos\beta-\sin\alpha\sin\beta=\cos(\alpha+\beta)$，所以 $x,z$ 的夹角不超过 $\alpha+\beta$（$\alpha+\beta>\pi$ 时显然成立）。若 $\alpha,\beta>0$、$\alpha+\beta<\pi$ 且等号成立，则 $x'=-z'$，$x,y,z$ 在同一平面内。

记 $\theta_1,\theta_2,\theta_3=\theta_{00},\theta_{01},\theta_{10}$，$\theta_4=\pi-\theta_{11}$。取补角只是交换 $s$ 与 $t$，所以 $\theta_4$ 的高度也不超过 $M$。从 $a_1$ 经 $b_0$、$a_0$ 走到 $b_1$，得 $\theta_{11}\le\theta_{10}+\theta_{00}+\theta_{01}$，即 $\sum_i\theta_i\ge\pi$。这个必要条件在任何维数都成立，下面的上界只用到这一条几何事实，因此覆盖一切配置，不论是否共面。令 $u_i=\theta_i-\frac\pi4\in[-\frac\pi4,\frac{3\pi}4]$，$G(u)=1-\cos u+\sin u-u$，则

$$
S=\sum_{i=1}^4\cos\bigl(\tfrac\pi4+u_i\bigr),\qquad \sum_iu_i\ge0,\qquad \sqrt2\,(2\sqrt2-S)=\sum_i(1-\cos u_i+\sin u_i)=\sum_iu_i+\sum_iG(u_i).
$$

反过来，若 $\sum_iu_i=0$，把 $a_1,b_0,a_0,b_1$ 依次放在圆上角度 $0$、$\theta_3$、$\theta_3+\theta_1$、$\theta_3+\theta_1+\theta_2=\pi-\theta_4$ 处，就在平面内实现了这四个角。若 $\sum_iu_i=0$ 且各 $\theta_i$ 都在 $(0,\pi)$ 内，则所用的两次三角不等式都取等号，且和都小于 $\pi$。所以 $a_1,b_0,a_0$ 共面，$a_1,a_0,b_1$ 也共面；$a_0,a_1$ 线性无关，四个向量于是同在一个平面内。最后，把 $a_0,a_1$ 换成 $-a_0,-a_1$，每个角变成补角，$S$ 变成 $-S$，所以只需从上方估计 $S$。

**第二步：两条佩尔射线。** 设 $k\ge2$，$p=P_k$，$q=P_{k-1}$，$r=q/p$，$e_1=(p,q)$，$e_2=(p+q,p-q)$。由递推式，$e_2=(H_k,H_{k-1})$，$P_{k+1}=2p+q$，$H_{k+1}=3p+q$。又 $k=2$ 时 $r=\frac12$，$k=3$ 时 $r=\frac25$，$k$ 加一时 $r$ 变成 $1/(2+r)$。所以总有 $r\in[\frac25,\frac12]$，$k\ge3$ 时 $r\in[\frac25,\frac5{12}]$。需要三条恒等式。

- $p^2-2pq-q^2=(-1)^{k-1}$：这个二次型在 $(p,q)\mapsto(2p+q,p)$ 下变号，在 $(1,0)$ 处等于 $1$。
- $P_{2k-1}=p^2+q^2$：取 $A=\begin{pmatrix}2&1\\1&0\end{pmatrix}$，当 $n\ge1$ 时 $A^n=\begin{pmatrix}P_{n+1}&P_n\\P_n&P_{n-1}\end{pmatrix}$，比较 $A^{k-1}A^{k-1}=A^{2k-2}$ 的左上角即得。
- $H_n^2-2P_n^2=(-1)^n$：因为 $(p+q)^2-2p^2=-(p^2-2pq-q^2)$。

对射线 $(s,t)$，令 $u=2\arctan(t/s)-\frac\pi4$，则 $\sin u=-(s^2-2st-t^2)/(\sqrt2\,(s^2+t^2))$。用 $\sin\delta=1/(\sqrt2\,P_{2k-1})$ 定义 $\delta\in(0,\frac\pi4)$。由 $q<p$，$e_1$ 的角小于 $\frac\pi2$，前两条恒等式于是给出 $u(e_1)=(-1)^k\delta$。由 $(p+iq)\bigl((p+q)+i(p-q)\bigr)=(1+i)(p^2+q^2)$，$e_1$ 与 $e_2$ 的半角之和是 $\frac\pi4$，所以 $u(e_2)=-u(e_1)$。第三条恒等式给出 $\cos\delta=H_{2k-1}/(\sqrt2\,P_{2k-1})$。因此取 $e_1,e_1,e_2,e_2$ 时 $\sum_iu_i=0$，$S=2\sqrt2\cos\delta=S^*$。各坐标都不超过 $H_k\le M$，所以 $S^*$ 在平面内取到。第三条恒等式还给出 $8-(S^*)^2=4(2P_{2k-1}^2-H_{2k-1}^2)/P_{2k-1}^2=4/P_{2k-1}^2$。

由第一步，$S\ge S^*$ 等价于

$$
C:=\sum_iu_i+\sum_iG(u_i)\le B:=4(1-\cos\delta).
$$

余下要证：$C\le B$ 与 $\sum_iu_i\ge0$ 迫使四条射线是 $e_1,e_1,e_2,e_2$。$k=2$ 时 $\sin\delta=1/(5\sqrt2)$，$k\ge3$ 时 $\sin\delta\le1/(29\sqrt2)$。用 $\sin x\ge x-x^3/6$，得一切 $k\ge2$ 有 $\delta<0.1419$，$k\ge3$ 有 $\delta<0.0244$，并且 $\sin\delta>0.9966\,\delta$。又 $B\le2\delta^2<0.0403$。

**第三步：$45^\circ$ 附近有哪些射线。** 由于 $\tan\frac\pi8=\sqrt2-1$ 是无理数，没有射线满足 $u=0$。若一条射线的 $u$ 与 $u(e_1)$ 同号，称它为甲类，否则称为乙类。令 $w=e_1+e_2=(P_{k+1},P_k)$。以下射线的高度都不超过 $M<H_{k+1}$。

*严格夹在 $e_1$ 与 $e_2$ 之间的这种射线只有 $w$，而且只在 $M\ge P_{k+1}$ 时可用。* $e_1,e_2$ 的行列式是 $p(p-q)-q(p+q)=\pm1$，所以它们是 $\mathbb Z^2$ 的一组基，严格夹在中间的射线是 $xe_1+ye_2$，$x,y\ge1$ 为整数。若 $(x,y)\ne(1,1)$，它的第一个坐标至少是 $2p+(p+q)=H_{k+1}>M$，高度就超过 $M$。

*$w$ 属于乙类，且 $g=\lvert u(w)\rvert/\delta$ 满足 $\frac16<g<\frac15$。* 对 $k+1$ 用第二步，得 $u(w)=(-1)^{k+1}\gamma$，$\sin\gamma=1/(\sqrt2\,P_{2k+1})$。令 $\varrho=P_{2k-1}/P_{2k+1}$。由 $P_{2k+1}=6P_{2k-1}-P_{2k-3}$ 与 $P_1=1$、$P_3=5$ 归纳，得 $5P_{2k-3}\le P_{2k-1}\le6P_{2k-3}$，因此 $\frac6{35}\le\varrho\le\frac5{29}$。$\sin x/x$ 递减，所以 $g\le\sin\gamma/\sin\delta=\varrho<\frac15$；另一方面 $g\ge\sin\gamma/\delta=\varrho\sin\delta/\delta>0.9966\cdot\frac6{35}>\frac16$。

所以除 $w$ 外的乙类射线都有 $\lvert u\rvert\ge\delta$，等号只在 $e_2$ 处成立；除 $e_1$ 外的甲类射线都有 $\lvert u\rvert>\delta$。

*除 $e_1$ 外的甲类射线 $z=(s,t)$ 都有 $\lvert u(z)\rvert\ge1.8\,\delta$。* 设不然。$e_1$ 的半角 $\varphi_1$ 与 $z$ 的半角 $\varphi$ 相差 $d=\frac12(\lvert u(z)\rvert-\delta)\in(0,0.4\,\delta)$。$e_1,z$ 的行列式是非零整数，所以 $\sin d\ge1/(\lvert e_1\rvert\lvert z\rvert)$。由 $\varphi\le\varphi_1+d$ 与 $\tan\varphi_1=r\le\frac12$，

$$
\frac{\lvert z\rvert}{\lvert e_1\rvert}=\frac sp\cdot\frac{\cos\varphi_1}{\cos\varphi}\le\frac{s/p}{\cos d-\frac12\sin d},\qquad\text{所以}\qquad \sin d\ge\sqrt2\,\sin\delta\cdot\frac ps\,\bigl(\cos d-\tfrac12\sin d\bigr),
$$

这里用了 $\lvert e_1\rvert^2=P_{2k-1}=1/(\sqrt2\sin\delta)$。$k=2$ 时 $s\le6=3p$，$d<0.0568$，所以 $\sin d\ge\frac{\sqrt2}3\cdot0.969\cdot0.9966\,\delta>0.45\,\delta$。$k\ge3$ 时 $s<H_{k+1}=(3+r)p\le\frac{41}{12}p$，$d<0.0098$，所以 $\sin d\ge\frac{12\sqrt2}{41}\cdot0.995\cdot0.9966\,\delta>0.41\,\delta$。两者都与 $\sin d<d<0.4\,\delta$ 矛盾。

**第四步：没有用到 $w$。** 这时每个 $\lvert u_i\rvert\ge\delta$。令

$$
c(u)=1-\cos u+\sin u-\frac{\sin\delta}\delta\,u-(1-\cos\delta),
$$

则 $c(\pm\delta)=0$。在 $[-\frac\pi4,\frac\pi4]$ 上 $c''=\cos u-\sin u\ge0$，只在 $\frac\pi4$ 处为零，所以 $c$ 在这里严格凸，$\delta<\lvert u\rvert\le\frac\pi4$ 时 $c>0$。在 $[\frac\pi4,\frac{3\pi}4]$ 上 $c$ 是凹的，$c(\frac\pi4)>0$，$c(\frac{3\pi}4)>1+\sqrt2-\frac{3\pi}4-\frac B4>0.058-0.011>0$，所以 $c$ 在这里也为正。于是

$$
C=\sum_ic(u_i)+\frac{\sin\delta}\delta\sum_iu_i+B\ge B,
$$

等号只在每个 $u_i=\pm\delta$ 且 $\sum_iu_i=0$ 时成立，也就是两条 $e_1$ 与两条 $e_2$。

**第五步：$w$ 用到 $m\ge1$ 次。** 要证 $C>B$。假设 $C\le B$。$G'(u)=\sin u+\cos u-1$ 在 $[-\frac\pi4,0)$ 上为负，在 $(0,\frac\pi2)$ 上为正，在 $(\frac\pi2,\frac{3\pi}4]$ 上为负。所以 $G\ge0$，在 $0$ 的两侧随 $\lvert u\rvert$ 增大，直到 $\frac\pi2$；在 $[\frac\pi2,\frac{3\pi}4]$ 上，$G$ 至少是 $G(\frac{3\pi}4)=1+\sqrt2-\frac{3\pi}4>0.058>B$。因此 $0\le\sum_iu_i\le B\le2\delta^2$，$\sum_iG(u_i)\le B\le2\delta^2$，并且每个 $u_i<\frac\pi2$。由正弦与余弦的泰勒估计，

$$
G(-v)\ge\tfrac{v^2}{2}\ \ (0\le v\le\tfrac\pi4),\qquad G(v)\ge\tfrac{v^2}{2}\left(1-\tfrac{v}{3}-\tfrac{v^2}{12}\right)\ \ (0\le v\le\tfrac\pi2).
$$

代入 $\delta<0.1419$：不论哪一类，$\lvert u\rvert\ge\kappa\delta$ 的射线在 $\kappa=1$、$1.116$、$1.516$、$1.8$ 时，$G(u)$ 依次至少是 $0.475\,\delta^2$、$0.588\,\delta^2$、$1.062\,\delta^2$、$1.473\,\delta^2$。

对乙类射线令 $x_i=\lvert u_i\rvert/\delta$，对甲类射线令 $x_i=-\lvert u_i\rvert/\delta$，则 $\lvert\sum_ix_i\rvert\le2\delta<0.284$。由第三步，每个 $x_i$ 或等于 $g\in(\frac16,\frac15)$（射线 $w$），或至少是 $1$（其他乙类射线），或等于 $-1$（射线 $e_1$），或至多是 $-1.8$。

- $m=4$：和是 $4g>0.66$，不可能。
- $m=3$：第四项至少是 $1$ 或至多是 $-1$，和大于 $1$ 或小于 $-0.4$，不可能。
- $m=2$：另两项若同号，和大于 $2$ 或小于 $-1.6$，不可能。所以它们是 $y\ge1$ 与 $x\le-1$。若 $x=-1$，和至少是 $2g>0.33$，不可能。所以 $x\le-1.8$，$y\ge1.8-0.4-0.284=1.116$。于是 $\sum_iG(u_i)\ge(1.473+0.588)\delta^2>2\delta^2$，矛盾。
- $m=1$，另三条射线中没有甲类或全是甲类：和大于 $3$ 或小于 $-2.8$，不可能。
- $m=1$，另三条中至少有一条满足 $x\le-1.8$：$\sum_iG(u_i)\ge(1.473+2\cdot0.475)\delta^2>2\delta^2$，矛盾。
- $m=1$，另三条中恰有一条是 $e_1$，其余两条是乙类：和至少是 $g-1+2>1$，不可能。
- $m=1$，另三条中恰有两条是 $e_1$，最后一条是乙类，值为 $y$：$y\ge2-0.2-0.284=1.516$，所以 $\sum_iG(u_i)\ge(2\cdot0.475+1.062)\delta^2=2.012\,\delta^2>2\delta^2$，矛盾。

所以 $S\ge S^*$ 只在取 $e_1,e_1,e_2,e_2$ 且 $\sum_iu_i=0$ 时成立。由第一步，四个向量共面，且 $\theta_{11}=\theta_{00}+\theta_{01}+\theta_{10}$。两条 $e_1$ 的位置有 $\binom{4}{2}=6$ 种。

**第六步：亏格的大小。** 由 $H_k\le M<H_{k+1}$，

$$
\frac{29}{289}\le\frac{1+r^2}{(3+r)^2}<\frac{P_{2k-1}}{M^2}\le\frac{1+r^2}{(1+r)^2}\le\frac{29}{49},
$$

因为在 $[\frac25,\frac12]$ 上，左边的分式随 $r$ 递增，右边的分式随 $r$ 递减。所以 $(98/29)^2M^{-4}\le8-(S^*)^2<(578/29)^2M^{-4}$，下界在 $M=7$ 时取到。

**第七步：$M=1$ 与 $M=2$。** $M=1$ 时各余弦是 $0$ 或 $\pm1$，$S$ 是整数。由 $\sum_iu_i\ge0$ 与 $G\ge0$，第一步给出 $S\le2\sqrt2$，所以 $S\le2$；四个向量相同时取到 $2$。

$M=2$ 时 $\theta_i\in\{0,\alpha,\frac\pi2,\pi-\alpha,\pi\}$，其中 $\cos\alpha=\frac35$，$\frac\pi4<\alpha<\frac\pi3$。若没有 $\theta_i$ 为 $0$，则 $S\le\frac{12}5$，等号只在四个角都是 $\alpha$ 时成立。若恰有一个为 $0$，由 $3\alpha<\pi$，另三个中至少有一个不小于 $\frac\pi2$，所以 $S\le1+0+\frac65=\frac{11}5$。若恰有两个为 $0$，另两个之和至少是 $\pi$，余弦之和不超过 $0$，$S\le2$。若三个为 $0$，第四个是 $\pi$，$S=2$。取 $a_0=(1,0,0)$、$a_1=(0,1,0)$、$b_0=\frac15(3,3,\sqrt7)$、$b_1=\frac15(3,-3,\sqrt7)$，得到 $\frac{12}5$。

在平面内，沿 $a_0,b_0,a_1,b_1,a_0$ 绕一圈，可知对某组正负号，$\pm\theta_{00}\pm\theta_{10}\pm\theta_{11}\pm\theta_{01}$ 是 $2\pi$ 的整数倍。由上一段，$S>2$ 时不计次序只剩 $(\theta_i)=(\alpha,\alpha,\alpha,\alpha)$ 与 $(0,\frac\pi2,\alpha,\alpha)$。因为 $\theta_{11}=\pi-\theta_4$，这个带符号的和在前一情形是 $j\alpha$ 加 $\pi$ 的奇数倍，在后一情形是 $j\alpha$ 加 $\frac\pi2$ 的奇数倍，$j$ 为整数。$j=0$ 时它不是 $2\pi$ 的整数倍。$j\ne0$ 时，$j\alpha$ 须是 $\frac\pi2$ 的整数倍，于是 $(3+4i)^{4\lvert j\rvert}=5^{4\lvert j\rvert}$。但 $(3+4i)^2=-7+24i\equiv3+4i\pmod{5}$，所以 $3+4i$ 的每个正整数次幂都与 $3+4i$ 同余，不被 $5$ 整除，矛盾。所以平面内的最大值是 $2$，四个向量相同时取到。

---

## G.11 有理六阶射影设计：坐标变号对称下至少十三条线 {#sec-appendix-g-rational-six-designs}

本节证明[第 38.18 节](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-native-joint-sixth-moments)的三条结论（`手工推导`），并列出坐标变号对称的全部十一线实设计，还证明十一条有理方向总是不够（计算机辅助的证明）。设计指单位方向 $x_i\in\mathbb R^3$ 与权重 $w_i>0$，使 $\sum_iw_if(x_i)=\mathbb E f(x)$ 对每个六次齐次多项式 $f$ 成立，右端的 $x$ 在 $S^2$ 上均匀分布。

**十一条线的判据。** 令 $K(z)=5z(7z^2-3)/2$。单位方向 $x_1,\dots,x_{11}$ 承载正权设计，当且仅当存在实数 $\beta_i$，使 $K(x_i\cdot x_j)=-\beta_i\beta_j$ 对所有 $i\ne j$ 成立。此时权重唯一，$w_i=1/(10+\beta_i^2)$。

证明用三次齐次多项式在 $S^2$ 上张成的十维空间，其重生核为 $K(x\cdot y)$，$K(1)=10$。取它的标准正交基 $Y_1,\dots,Y_{10}$，令 $B=(\sqrt{w_i}\,Y_k(x_i))$，$G=B^{\mathsf T}B$，则 $G_{ij}=\sqrt{w_iw_j}\,K(x_i\cdot x_j)$。三次式两两相乘张成全部六次式，所以设计条件就是 $BB^{\mathsf T}=I_{10}$。

若条件成立，$G$ 是十一维空间上秩为十的正交投影，$G=I_{11}-vv^{\mathsf T}$，$\lvert v\rvert=1$。取 $\beta_i=v_i/\sqrt{w_i}$，比较对角元与非对角元即得所求。反过来，由 $\beta_i$ 定义 $w_i=1/(10+\beta_i^2)$ 与 $v_i=\beta_i\sqrt{w_i}$，则 $G=I_{11}-vv^{\mathsf T}$。$G$ 的秩至多为十，故 $\lvert v\rvert=1$，$G$ 是秩为十的投影，$BB^{\mathsf T}=I_{10}$。若同一组线有两组权重，沿过它们的直线移动到第一次有权重变为零，便得到至多十条线的设计，与第 38.18 节的下界矛盾。同理，满足判据的十一条线必两两不同。

**坐标变号对称的有理支持集。** 设正权设计的支持集在三个坐标各自变号下不变，且每条线都有有理方向向量，则它至少含十三条线。第 38.18 节的十三线设计达到此界。$T$ 含绕三根坐标轴的半周转动，它们在线上的作用就是坐标变号，所以 $T$ 不变的支持集满足这里的对称条件。

**化为三角形上的求积。** 对变号群平均权重，支持集与目标矩都不变。把线 $\pm x$ 记为点 $p=(x_1^2,x_2^2,x_3^2)$，它落在三角形 $p_i\ge0$、$p_1+p_2+p_3=1$ 上。内部点、边内点、顶点的轨道分别含 $4$、$2$、$1$ 条线，个数依次记为 $I,E,V$，总线数为 $4I+2E+V$。含奇次幂的六次单项式在两端都为零，其余恰是 $p$ 的三次单项式。所以设计条件等价于正权求积对 $p$ 的三次式精确，目标矩为

$$
\mathbb E\,p_i^3=\frac17,\qquad \mathbb E\,p_i^2p_j=\frac1{35},\qquad \mathbb E\,p_1p_2p_3=\frac1{105}.
$$

方向有理时，$p$ 与某个 $(a^2,b^2,c^2)$ 成比例，$a,b,c$ 为有理数，因此 $p$ 的两个非零坐标之比总是有理平方。以下设线数至多为十二。$p_1p_2p_3$ 在边界上为零而矩为正，故 $1\le I\le3$。

**$I=1$。** 设内部点为 $p$，其权重必为 $1/(105p_1p_2p_3)$。记 $\{i,j,k\}=\{1,2,3\}$。扣除内部点后，$p_i^2p_j$ 的矩只能由边 $p_k=0$ 上的点提供，须等于

$$
A_{ij}=\frac{3p_k-p_i}{105\,p_k}.
$$

若这条边内没有点，则 $A_{ij}=A_{ji}=0$，$p_i=p_j=3p_k$，比值 $3$ 不是有理平方。所以每条边内都有点。由 $2E+V\le8$，或者三边各一点且 $V\le2$，或者三边点数为 $2,1,1$ 且 $V=0$。两种情形都有一个不在支持集中的顶点，它的两条邻边各含一点。设它是 $p_1=1$ 的顶点。边 $p_k=0$ 上唯一的点对 $p_1^3$ 的矩贡献 $A_{1j}^2/A_{j1}$，所以

$$
0=\frac17-\frac{p_1^2}{105\,p_2p_3}-\frac{A_{12}^2}{A_{21}}-\frac{A_{13}^2}{A_{31}}
=\frac{4\,\bigl(2p_1^2-3p_1(p_2+p_3)+9p_2^2-24p_2p_3+9p_3^2\bigr)}{105\,(p_2-3p_3)(3p_2-p_3)}.
$$

代入 $p\propto(a^2,b^2,c^2)$，$a,b,c$ 取为没有公因子的正整数，得到

$$
2a^4-3a^2(b^2+c^2)+9b^4-24b^2c^2+9c^4=0.
$$

模 $3$ 得 $3\mid a$。再模 $9$ 得 $3\mid b^2c^2$，由对称性设 $3\mid b$。再模 $27$ 得 $9c^4\equiv0$，故 $3\mid c$，与没有公因子矛盾。

**一个线性泛函。** $I\ge2$ 时，取在两个内部点上为零的非零线性式 $\ell=xp_1+yp_2+zp_3$，对二次齐次式 $C$ 令 $F(C)=105\,\mathbb E[\ell C]$。若 $C$ 在其余节点上都为零，则 $\ell C$ 在全部节点上为零，$F(C)=0$。因此 $F$ 是其余节点处取值的线性组合。它的值为

$$
\begin{aligned}
F(p_1^2)&=15x+3y+3z, & F(p_2^2)&=3x+15y+3z, & F(p_3^2)&=3x+3y+15z,\\
F(p_1p_2)&=3x+3y+z, & F(p_1p_3)&=3x+y+3z, & F(p_2p_3)&=x+3y+3z.
\end{aligned}
$$

后三个式子的系数行列式为 $-28$，所以它们不能同时为零。

**$I=2$。** 此时 $2E+V\le4$，其余节点都在边界上。顶点处 $p_ip_j$（$i\ne j$）全为零，故 $E\ge1$。

- 边内点都在同一条边上，设为 $p_3=0$。由 $F(p_1p_3)=F(p_2p_3)=0$ 得 $y=x$，$z=-4x/3$，且 $x\ne0$。取 $x=1$，则 $F(p_1^2)=F(p_2^2)=14$，$F(p_1p_2)=14/3$，$F(p_3^2)=-14$。最后一个值不为零，所以顶点 $p_3=1$ 在支持集中，从而 $E=1$，且顶点 $p_1=1$ 与 $p_2=1$ 至少缺一个。设边内点为 $(r,1-r,0)$，系数为 $\alpha$。若缺 $p_1=1$，则 $\alpha r^2=14$，$\alpha r(1-r)=14/3$，$r/(1-r)=3$。若缺 $p_2=1$，同理 $(1-r)/r=3$。$3$ 不是有理平方。
- $E=2$，两点在不同的边上，$V=0$。设两点为 $(0,q_2,q_3)$ 与 $(r_1,0,r_3)$，系数为 $\alpha,\beta$。令 $d=x-y$，$e=x+y$。由 $F(p_1p_2)=0$ 得 $z=-3e$，其余各式为 $\beta r_1^2=6d$，$\alpha q_2^2=-6d$，$\beta r_1r_3=d-7e$，$\alpha q_2q_3=-d-7e$，$\alpha q_3^2+\beta r_3^2=-42e$。若 $d=0$，则 $\alpha=\beta=0$，$e=0$，$\ell=0$，矛盾。若 $d\ne0$，前四式给出 $\alpha q_3^2+\beta r_3^2=-14e/3$，与末式比较得 $e=0$，于是 $r_1/r_3=q_2/q_3=6$。$6$ 不是有理平方。

**$I=3$。** 此时 $E=V=0$，设第三个内部点为 $(u,v,w)$，$F$ 是它处取值的 $\kappa$ 倍。由行列式不为零知 $\kappa\ne0$，缩放 $\ell$ 使 $\kappa=1$。记 $\sigma=3(x+y+z)$，则 $u^2=\sigma+12x$，$vw=\sigma-2x$，其余类推。于是

$$
u^2+6vw=v^2+6uw=w^2+6uv=7\sigma=3(uv+vw+wu).
$$

最后一个等号来自 $uv+vw+wu=3\sigma-2(x+y+z)=7\sigma/3$。两两相减得 $(u-v)(u+v-6w)=0$ 及其轮换。若三数相等，则 $7u^2=9u^2$。若恰有两数相等，设 $u=v\ne w$，则 $w=5u$，$31u^2=33u^2$。若三数互不相同，则 $v+w=6u$，$u+w=6v$，相减得 $u=v$。三种情形都与 $u,v,w>0$ 矛盾。证毕。

**有理性不可去掉。** 每线权重取 $e_1,e_2$ 各 $1/10$，$e_3$ 为 $2/27$，$(\sqrt3,0,\pm2)$、$(0,\sqrt3,\pm2)$、$(\sqrt3,\pm\sqrt3,\pm1)$ 这八条线各 $49/540$，就得到坐标变号不变的十一线实设计。它来自 Reznick 的恒等式（`文献结果，未在本书形式化`）

$$
\begin{aligned}
540(X^2+Y^2+Z^2)^3={}&378X^6+378Y^6+280Z^6+\sum_{\pm}(\sqrt3X\pm2Z)^6\\
&+\sum_{\pm}(\sqrt3Y\pm2Z)^6+\sum_{\pm,\pm}(\sqrt3X\pm\sqrt3Y\pm Z)^6.
\end{aligned}
$$

上面的论证依赖坐标变号对称。换成下面两种有理对称，十一条有理方向仍然不够（`手工推导`）。**其一，任意有理正交轴。** 设 $n_1,n_2,n_3$ 是两两正交的非零有理向量，支持集在关于平面 $n_i^\perp$ 的三个反射下不变，记 $c_i=\lvert n_i\rvert^2$。令 $p_i=(a\cdot n_i)^2/(c_i\lvert a\rvert^2)$，化为三角形求积的论证原样成立，只是有理方向给出的 $p$ 与某个 $(c_1A^2,c_2B^2,c_3C^2)$ 成比例，$A,B,C$ 为有理数。设 $4I+2E+V=11$，与前面同理 $I\ge1$，故 $I=1$ 或 $2$。$I=2$ 时 $E=V=1$，设边内点在 $p_3=0$ 上，上面的论证给出顶点 $p_3=1$ 在支持集中，顶点 $p_1=1$ 与 $p_2=1$ 都缺席，于是 $\alpha r^2=\alpha(1-r)^2=14$ 而 $\alpha r(1-r)=14/3$，矛盾。$I=1$ 时，若某条边内没有点，则 $p_i=p_j=3p_k$。否则三条边内各一点，$V=1$，设缺席的是顶点 $p_1=1$ 与 $p_2=1$。两条缺顶点方程括号内的式子之差为 $(p_2-p_1)\bigl(7(p_1+p_2)-21p_3\bigr)$。第二个因子为零时，代回得 $p\propto(x,3-x,1)$，$7x^2-21x+9=0$，两个根都违反边内点存在所需的 $\max p<3\min p$；$p_1=p_2$ 时得 $8p_1^2-27p_1p_3+9p_3^2=0$，可用的根给出 $p\propto(3,3,8)$。两种情形都使 $c_i/c_k$ 与 $c_j/c_k$ 同属 $d\,\mathbb Q^{\times2}$，$d=3$ 或 $6$。各 $n_i$ 构成 $\mathbb Q^3$ 的正交基，所以 $\langle c_1,c_2,c_3\rangle\cong\langle1,1,1\rangle$，判别式 $c_1c_2c_3$ 是有理平方，这迫使 $c_k$ 是有理平方，从而 $\langle d,d,1\rangle\cong\langle1,1,1\rangle$。由 Witt 消去律得 $\langle d,d\rangle\cong\langle1,1\rangle$，$d$ 便是两个有理数的平方和，而 $3$ 与 $6$ 都不是。这种对称下十二条线也不够，证明见下文列出十一线实设计之后，那里的标架可以是任意正交标架。**其二，有理的四阶转动。** 设有理正交矩阵 $R$ 是四阶转动，支持集在 $R$ 下不变，线数至多为十二。它的轴有有理单位方向，经一个有理反射可设 $R(x,y,z)=(-y,x,z)$。对单位方向令 $t=z^2$，$s=1-t$，$x+iy=\sqrt s\,e^{i\varphi}$，$\zeta=e^{4i\varphi}$。线的轨道是转轴（一条）、平面 $z=0$ 内的两条和其余的四条（称为环）。把权重对 $R$ 生成的群平均，支持集与目标矩都不变，此后只剩 $w^j\bar w^kz^\ell$（$w=x+iy$）中 $j-k=0,\pm4$ 的六次项：$j=k$ 的四项要求 $\sum Wt^m=1/(2m+1)$，$0\le m\le3$；$w^4z^2$ 与 $w^4\lvert w\rvert^2$ 要求 $\sum Wts^2\zeta=\sum Ws^3\zeta=0$。这里对轨道求和，$W$ 是轨道总权。若没有环，前一组条件在 $m=1$ 与 $m=2$ 时要求转轴的权既是 $1/3$ 又是 $1/5$，矛盾；只有一个环时 $\sum Wts^2\zeta\ne0$。两个环时 $\zeta_2=-\zeta_1$，$W_it_is_i^2$ 相等，而 $\sum Wts^2=1/3-2/5+1/7=8/105$，故两者都是 $4/105$。令 $u_i=1/s_i$，由 $\sum Wts=2/15$ 得 $u_1+u_2=7/2$。没有转轴时 $\sum Wt=1/3$ 给出 $u_1^2+u_2^2=35/4$，$u_i=(7\pm\sqrt{21})/4$，其中一个小于 $1$，与 $s_i<1$ 矛盾，所以连实解也没有。有转轴时平面内至多一个轨道，它的总权是 $\lvert W_1s_1^3-W_2s_2^3\rvert$，总权为一的条件化为 $36P^2-188P+245=0$，$P=u_1u_2$。根 $P=5/2$ 使某个 $t_i=0$，所以 $P=49/18$，$t_1=4/7$。这个环上的有理方向满足 $3z^2=4(x^2+y^2)$，$3$ 便是两个有理数的平方和，矛盾。三个环已有十二条线，没有别的轨道。此时向量 $(W_rt_rs_r^2)$ 与 $(W_rs_r^3)$ 不成比例，否则三个 $t_r$ 相等，与 $\sum Wt^2\ne(\sum Wt)^2$ 矛盾，所以三个 $\zeta_r$ 只差正负号，恰有一个与另两个反号。设它是第三个，则 $\sum Ws^2=8/15$ 与 $\sum Ws^3=16/35$ 都恰有一半来自它，$s_3=6/7$，$W_3=49/135$，另外两个 $s_r$ 是 $77s^2-90s+18=0$ 的根，判别式 $2556=36\cdot71$ 不是平方。线数为十一时转轴必在，为十二时转轴必不在，所以四阶转动对称下十一条和十二条都不够。另外，绕任意轴的三阶转动下连十一线实设计也没有，因为线的轨道只有转轴一条或三条一组，而 $11$ 不是 $3k$ 或 $3k+1$。

**对称的标架若是任意一副正交标架呢？** 上面的论证都要求对称轴是有理方向。标架任意时，有理的十一线设计会不会出现？把有这种对称的十一线实设计全部列出，就能回答。

::: {.remark #rem-ch38-sign-symmetric-eleven-line-designs title="坐标变号对称的十一线设计，以及经过它们的一圈设计（手工推导）"}
**手工推导。** 记上面的十一线设计为 $R$。对模为 $1$ 的复数 $\zeta$，保留 $R$ 在平面 $x_1=0$ 之外的七条线及其权重，把平面内的四条换成 $(0,\cos\theta,\sin\theta)$，其中 $z=e^{2i\theta}$ 取遍方程

$$
z^4+\tfrac27\zeta z^3-\tfrac27z-\zeta=0
$$

的根，每条的权重为 $4/(47-7\cos6\theta)$。所得的加权线组记为 $\mathcal D_\zeta$。

1. 方程有四个互不相同的根，模都是 $1$。每个 $\mathcal D_\zeta$ 都是十一线设计，$\mathcal D_1=R$。对模为 $1$ 的 $\zeta,\eta$，$\mathcal D_\zeta$ 与 $\mathcal D_\eta$ 可由转动互变，当且仅当 $\operatorname{Re}(\zeta^3)=\operatorname{Re}(\eta^3)$。
2. 支持集在三个坐标各自变号下不变的十一线设计，除坐标置换外恰有三个，即 $R$、$\mathcal D_{-1}$ 与 $R$ 绕 $e_3$ 转 $45^\circ$ 的像。所以在转动之外恰有两个，$R$ 与 $\mathcal D_{-1}$。
3. 任何一个 $\mathcal D_\zeta$ 的十一条线都不能靠转动全部变成有理方向。所以方向全为有理的十一线设计，在任何一副正交标架下都没有坐标变号对称。
:::

$\mathcal D_{-1}$ 可以手算。令 $t=z+z^{-1}=2\cos2\theta$，方程化为 $t^2-\frac27t-2=0$，$t=(1\pm3\sqrt{11})/7$。平面内的四条线是 $(0,\sqrt s,\pm\sqrt{1-s})$，$s=\cos^2\theta=\frac12+\frac t4$，其中 $s=(15+3\sqrt{11})/28$ 的两条各重 $\frac4{45}-\frac{4\sqrt{11}}{1485}$，$s=(15-3\sqrt{11})/28$ 的两条各重 $\frac4{45}+\frac{4\sqrt{11}}{1485}$。四个权重合计 $\frac{16}{45}$，与换下的 $\frac1{10}+\frac2{27}+2\cdot\frac{49}{540}$ 相等。

换线只涉及一个平面。平面内的加权线组，六次矩由 $\sum wz^m$（$m=0,1,2,3$）四个数决定，$R$ 的四条线给出 $\frac{16}{45}\,(1,0,0,\frac27)$。在平面内任意指定一条线，含它而矩相同的四线组恰有一个，它的四条线使 $z(z^3-\frac27)/(1-\frac27z^3)$ 取同一个值 $\zeta$。第 2 条回到上面的三角形。$4I+2E+V=11$ 时，泛函 $F$ 排除 $I=2$，唯一的内部点除置换外只能是 $\frac17(3,3,1)$ 或 $\frac1{14}(3,3,8)$。

第 3 条只用每个 $\mathcal D_\zeta$ 都有的三条线，$a=(\sqrt3,\sqrt3,1)$、$b=(\sqrt3,\sqrt3,-1)$、$c=(\sqrt3,-\sqrt3,1)$。假设转动后 $\lambda a,\mu b,\nu c$ 都成为非零有理向量。由 $a\cdot b=5$ 知 $\lambda\mu$ 为有理数，由 $\det(a,b,c)=-12$ 知 $\lambda\mu\nu$ 为有理数，所以 $\nu$ 为有理数，$\lvert c\rvert^2=7$ 便是三个有理平方之和。通分得 $7d^2=k^2+l^2+m^2$，四个整数没有公因子，模 $8$ 即得矛盾。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2af907c0c87c9a8f1c58bc3206773040143d7618/experiments/quantum-geometry/ch38-structure-theorems/eleven-line-sixth-moment-designs.md)

**正交标架的反射对称下的十二条有理线（`手工推导`）。** 设正权设计的支持集由至多十二条有理方向的线组成，并且对三条两两正交的轴，在关于各轴的正交平面的三个反射下不变。这不可能，而第 38.18 节的十三线设计说明十三条够用。轴不必预先假定为有理方向。与前面同理，$1\le I\le3$。内部点的轨道是四条有理线，任意三条线性无关，绕一条轴的半周转动置换它们，所以它等于 $\mu M$，$M$ 是有理矩阵。正交性使 $\mu^2$ 为有理数，行列式为一使 $\mu^3$ 为有理数，所以 $\mu$ 是有理数，轴有有理方向。于是可以沿用前面的有理向量 $n_i$、$c_i=\lvert n_i\rvert^2$ 与 $p$。两个非零坐标 $p_i,p_j$ 之比总属于 $c_ic_j\mathbb Q^{\times2}$。各 $n_i$ 构成 $\mathbb Q^3$ 的正交基，所以 $\langle c_1,c_2,c_3\rangle\cong\langle1,1,1\rangle$，$c_1c_2c_3$ 是有理平方。若 $c_i,c_j$ 同属 $dc_k\mathbb Q^{\times2}$，上面的 Witt 消去论证使 $d$ 成为两个有理数的平方和，所以 $d\ne3,6$。前面对 $I=3$ 的排除没有用到有理性。设 $I=2$。若边内点全在 $p_3=0$ 上，上面的论证给出顶点 $p_3=1$ 在支持集中。由 $2E+V\le4$ 得 $E=1$，且顶点 $p_1=1$ 与 $p_2=1$ 至少有一个缺席。两个都缺席时 $\alpha r^2=\alpha(1-r)^2=14$ 而 $\alpha r(1-r)=14/3$，矛盾。只有 $p_1=1$ 缺席时 $r/(1-r)=3$，并且因为 $\ell\propto3p_1+3p_2-4p_3$，两个内部点都满足 $p_3=\frac37$。把它们写成 $\frac17(2+e,2-e,3)$。$p_1^2p_3$、$p_1p_2p_3$、$p_2^2p_3$ 的矩给出这两点的总权为 $\frac{49}{90}$，$e$ 与 $e^2$ 的加权平均为 $0$ 与 $2$。设 $e^3$ 的加权平均为 $m$，则边内点须为 $p_1^2p_2$ 的矩提供 $\frac{14+m}{630}$，为 $p_1p_2^2$ 的矩提供 $\frac{14-m}{630}$。两者之比为 $3$，所以 $m=7$。于是 $e$ 的两个值积为 $-2$、和为 $\frac72$，即 $4$ 与 $-\frac12$，与 $\lvert e\rvert<2$ 矛盾。只有 $p_2=1$ 缺席的情形与此对称。若两条边内都有点，与上面一样得 $r_1/r_3=q_2/q_3=6$，所以 $c_1,c_2$ 同属 $6c_3\mathbb Q^{\times2}$，已被排除。设 $I=1$。若某条边内没有点，则 $p_i=p_j=3p_k$，所以 $c_i,c_j$ 同属 $3c_k\mathbb Q^{\times2}$，也已被排除。因此每条边内都有点，并且与前面同理，有一个顶点缺席，而它的两条边内各恰有一点，设它是 $p_1=1$。设 $p\propto(x,y,z)$。缺顶点方程是 $2x^2-3x(y+z)+9y^2-24yz+9z^2=0$。边 $p_3=0$ 内那一点的坐标之比为 $A_{12}/A_{21}=(3z-x)/(3z-y)$，它与 $x/y$ 一样属于 $c_1c_2\mathbb Q^{\times2}$。所以 $xy(3z-x)(3z-y)$ 是非零的有理平方，同理 $xz(3y-x)(3y-z)$ 也是。把 $x,y,z$ 取成没有公因子的整数。方程模 $3$ 给出 $3\mid x$，再模 $9$ 给出 $3\mid yz$。由对称性设 $3\mid y$，于是 $3\nmid z$。以下在 $3$ 进数域 $\mathbb Q_3$ 中计算，除以 $z$ 并写成 $x=3x'$，$y=3y'$，$z=1$。方程化为 $2x'^2-3x'y'-x'+9y'^2-8y'+1=0$，所以 $y'\equiv x'^2+x'-1\pmod3$。除去公共因子与平方因子，$(c_1,c_2,c_3)$ 就是 $(x,y,z)$，又因为 $c_1c_2c_3$ 是平方，每个 $c_i$ 与另两个之积只差平方因子，这给出 $(3y',3x',x'y')$。若 $3\nmid x'$，则 $y'\equiv x'\equiv\varepsilon$，$\varepsilon=\pm1$，这个型就是 $\langle3\varepsilon,3\varepsilon,1\rangle$。它在 $\mathbb Q_3$ 上没有非平凡零点，因为那里非零的两平方和的 $3$ 进赋值是偶数。但 $-2$ 在 $\mathbb Q_3$ 中是平方，所以 $\langle1,1,1\rangle$ 有非平凡零点，矛盾。若 $3\mid x'$，则 $y'\equiv-1$。第一个平方是 $81x'y'(1-x')(1-y')$，其中 $y'(1-x')(1-y')\equiv1\pmod3$，所以 $x'$ 是 $\mathbb Q_3$ 中的平方，赋值为偶数，从而至少为 $2$。第二个平方是 $9x'(3y'-x')(9y'-1)$，它各因子的赋值之和却是奇数，矛盾。证毕。这里的有理性同样不能去掉，因为上面 Reznick 的十一线设计就有这种对称。

**十二条有理线的转动对称（`手工推导`）。** 设正权设计的支持集恰是十二条有理方向的线。保持这组线的转动除恒等外至多只有一个，它是半周转动。设支持集由 $a$ 对被它互换的线、垂直于轴的平面内的 $e$ 条线和 $z\in\{0,1\}$ 条轴线组成，则 $(a,e,z)$ 只能是 $(5,2,0)$、$(4,4,0)$ 或 $(4,3,1)$。

**准备。** 支持集含四条线，其中任意三条线性无关。否则除至多一条外，其余的线都共面，两个线性式之积 $q$ 在支持集上为零，$q^2\lvert x\rvert^2$ 却有正的平均值。所以与上一段对轴的论证同理，保持支持集的转动都是有理矩阵。它们置换有限条线，因而阶有限，只能是 $1,2,3,4,6$。设 $R$ 是其中一个，把权重对 $R$ 生成的群平均，支持集与目标矩不变。设 $E$ 是三次式空间中 $R$ 不变的部分，$R$ 是半周转动时也可取变号的部分。$E$ 中两式之积是 $R$ 不变的六次式，所以把 $E$ 的标准正交基在各轨道上的取值乘以轨道总权的平方根，所得矩阵的各行标准正交。因此，若 $E$ 只在 $N$ 个轨道上不全为零，则 $\dim E\le N$。等号成立时这是正交矩阵，它的各列也标准正交，即 $E$ 的重生核在不同轨道之间为零，在同一轨道上等于总权的倒数。

**没有三阶转动。** 设 $R$ 是三阶的。轨道是轴或三条一组，$12$ 不是 $3k+1$，所以支持集是四个三线轨道。设 $\nu$ 是轴上的有理向量，$p\ne0$ 是垂直于轴的有理向量，则 $p\times Rp$ 是 $\nu$ 的有理倍，长度为 $\frac{\sqrt3}2\lvert p\rvert^2$，所以 $\lvert\nu\rvert^2\in3\mathbb Q^{\times2}$。由 Witt 定理，经有理正交变换可设轴为 $(1,1,1)$，$R$ 是坐标轮换或其逆。取三次本原单位根 $\omega$，对方向 $x=(x_1,x_2,x_3)$ 令 $s=x_1+x_2+x_3$，$\eta=x_1+\omega x_2+\bar\omega x_3$，$b=\eta\bar\eta$，则 $3\lvert x\rvert^2=s^2+2b$，$R$ 保持 $s$ 与 $\eta^3$。不变的三次式由 $s^3$、$sb$、$\operatorname{Re}\eta^3$、$\operatorname{Im}\eta^3$ 张成，恰是四维，所以核在不同轨道之间为零。把 $\frac13\sum_rK(R^rx\cdot y)$ 展开，这就是

$$
ss'\bigl(2s^2s'^2-3s^2b'-3s'^2b+15bb'\bigr)+7\operatorname{Re}(\eta^3\bar\eta'^3)=0 .
$$

同一轨道上的核给出总权 $W=(s^2+2b)^3/(5F)$，$F=2s^6-6s^4b+15s^2b^2+7b^3$。$x$ 与轴夹角余弦的平方是 $s^2/(s^2+2b)$，它的平方与立方的平均值为 $\frac15$ 与 $\frac17$，所以对四个轨道求和得 $\sum s^6/F=\frac57$，$\sum s^4b/F=\frac17$。

以下把每个 $x$ 伸缩成本原的 $2$ 进整向量，在 $\mathbb Q_2(\omega)$ 中计算。由于 $3$ 可逆，$s$ 与 $\eta$ 不同时被 $2$ 整除；$2$ 在 $\mathbb Z_2[\omega]$ 中仍是素元，所以 $b$ 为偶数时 $2\mid\eta$，$4\mid b$。轨道于是分成三类：甲类 $s$ 奇 $b$ 偶，乙类 $s$ 与 $b$ 都奇，丙类 $s$ 偶 $b$ 奇。

- 甲类至多一个。两个甲类轨道使上式的第一项模 $4$ 余 $2$，第二项却被 $32$ 整除。
- 没有一个乙类与两个丙类并存。一个乙类与一个丙类，或两个丙类，都使第一项被 $4$ 整除。记三个轨道的 $\eta_i^3\bar\eta_j^3=\rho_{ij}+h_{ij}\sqrt{-3}$，则 $4\mid\rho_{ij}$，$h_{ij}\in\mathbb Z_2$，而 $\rho_{ij}^2+3h_{ij}^2=(b_ib_j)^3$ 为奇数，所以 $h_{ij}$ 是奇数。比较 $(\eta_1^3\bar\eta_2^3)(\eta_2^3\bar\eta_3^3)=b_2^3\,\eta_1^3\bar\eta_3^3$ 的实部，$\rho_{12}\rho_{23}-3h_{12}h_{23}=b_2^3\rho_{13}$，左奇右偶，矛盾。
- 乙类恰有两个，丙类恰有两个。$7\tau^3+15\tau^2-6\tau+2$ 在 $\tau=-1$ 处的值是 $16$，导数是 $-15$，由 Hensel 引理它有根 $\tau\in\mathbb Z_2$，$\tau\equiv-1\pmod8$。于是 $F=(b-\tau s^2)U$，$U=7b^2+(15+7\tau)bs^2-\frac2\tau s^4$，其中 $15+7\tau\equiv0$，$-\frac2\tau\equiv2\pmod8$。由上面两个和式得 $\sum s^4/U=(1-5\tau)/7\equiv2\pmod8$。乙类的 $U\equiv1\pmod8$，这一项模 $8$ 余 $1$。丙类的 $U$ 是奇数，$16\mid s^4$，这一项模 $8$ 余 $0$。甲类的 $U\equiv2\pmod4$，这一项是奇数的一半。所以甲类有偶数个，由第一条知一个也没有；乙类的个数模 $8$ 余 $2$，只能是两个，余下两个是丙类。

第三条与第二条矛盾。六阶转动的平方是三阶的，所以六阶也排除了。

**半周转动的轨道类型。** 设 $R$ 是半周转动，$n$ 是轴向单位向量。变号的三次式有六维，在轴上为零；不变的三次式有四维，在平面 $n^\perp$ 上为零。所以 $a+e\ge6$，$a+z\ge4$，与 $2a+e+z=12$ 合起来只剩 $(6,0,0)$、$(5,1,1)$、$(5,2,0)$、$(4,4,0)$、$(4,3,1)$、$(3,5,1)$。对支持集中的单位向量 $x_i$，记 $t_i=(x_i\cdot n)^2$，$s_i=1-t_i$，$\varphi_i$ 为它在 $n^\perp$ 内投影的方位角。

**排除 $(6,0,0)$ 与 $(5,1,1)$。** 这时 $a+e=6$，变号部分的核在六个轨道之间为零。对两个不同的轨道，这表示它们的投影互相垂直，或者 $u_iu_j+7s_is_j\cos2(\varphi_i-\varphi_j)=0$，$u_i=1-7t_i$。后一式说 $\mathbb R^3$ 中的非零向量 $h_i=(u_i,\sqrt7s_i\cos2\varphi_i,\sqrt7s_i\sin2\varphi_i)$ 互相垂直，所以投影两两不垂直的轨道至多三个。把投影的每个方向与它的垂直方向合为一组，两侧各有 $a_k$ 与 $b_k$ 个轨道。由 $\sum_k\max(a_k,b_k)\le3$ 与 $\sum_k(a_k+b_k)=6$ 得 $a_k=b_k$，$\sum_ka_k=3$。只有一组时，三个互相垂直的 $h_i$ 落在一个二维子空间内，不可能。有三组时，把一组中的轨道换成它垂直方向上的轨道，仍得三个互相垂直的向量，所以这两个轨道的 $h$ 平行，方向相反，$1/s_k+1/s_k'=\frac73$。令 $r_k=6/s_k-7$，$r_k'=6/s_k'-7$，则 $r_k'=-r_k$。由 $s_k,s_k'\le1$ 得 $\lvert r_k\rvert\le1$，而单位化后三个第一分量的平方和为 $1=\sum_kr_k^2/(r_k^2+7)\le\frac38$，矛盾。有两组时，设第一组每侧两个轨道。一侧的两个 $h$ 张成含 $(1,0,0)$ 的平面，所以第二组的两个轨道都有 $u=0$，即 $t=\frac17$，投影与第一组成 $45^\circ$。平面 $n^\perp$ 内的线若有，$t=0$，必在第一组。于是支持集在关于 $n^\perp$ 与第一组两个方向的三个反射下不变，这已被上面正交标架的结论排除。

**排除 $(3,5,1)$。** 这时 $a+z=4$，不变部分的核在轴与三对线之间为零。轴与一对线给出 $7t_i=3$，两对线给出 $\cos2(\varphi_i-\varphi_j)=-\frac12$。取轴上的有理向量 $\nu$，$N=\lvert\nu\rvert^2$，把有理方向写成 $p_i+\lambda_i\nu$，$p_i\perp\nu$。投影 $p_i,p_j$ 的夹角是 $60^\circ$ 或 $120^\circ$，所以 $\lvert p_i\rvert\lvert p_j\rvert=2\lvert p_i\cdot p_j\rvert$ 为有理数，$p_i\times p_j$ 是 $\nu$ 的有理倍，长度为 $\frac{\sqrt3}2\lvert p_i\rvert\lvert p_j\rvert$，$N\in3\mathbb Q^{\times2}$。由 $t_i/s_i=\frac34$ 得 $\lvert p_i\rvert^2=\frac43\lambda_i^2N$，是有理平方。于是三个有理平方之和 $\lvert p_i+\lambda_i\nu\rvert^2=\frac74\lvert p_i\rvert^2$ 等于 $7$ 乘非零平方，模 $8$ 即得矛盾。

**合起来。** 四阶、三阶与六阶都已排除，所以不同于恒等的转动都是半周转动。若有两个，它们的积也是半周转动，两轴便互相垂直，支持集在一副正交标架的三个反射下不变，也已排除。证毕。

**十一条有理方向不够，十二条尚未判定。** 不论有无对称，十一条有理方向都不能承载正权设计（计算机辅助的证明，不是形式化验证）。障碍在素数 $2$ 处，所以对方向取自任何能嵌入 $2$ 进数域 $\mathbb Q_2$ 的实域，结论同样成立；Reznick 设计所用的 $\sqrt3$ 不在 $\mathbb Q_2$ 中。记方向向量为 $a_i$，$n_i=\lvert a_i\rvert^2$，$m_{ij}=a_i\cdot a_j$，$\Phi_{ij}=m_{ij}(7m_{ij}^2-3n_in_j)$。由本节开头的判据，$i\ne j$ 时 $\Phi_{ij}=-\frac25\gamma_i\gamma_j$，其中 $\gamma_i=\beta_in_i^{3/2}$，所以任意四条不同的线满足 $\Phi_{ij}\Phi_{lk}=\Phi_{ik}\Phi_{lj}$。$\mathbb Q_2$ 上没有十一条不同的线满足全部这些等式。把每个 $a_i$ 伸缩成本原的 $2$ 进整向量。$x^2+y^2+z^2$ 在这样的向量上不被 $4$ 整除，因此反射保持这些向量的集合，并且总有一个反射把其中一个变到范数相同的另一个。于是除坐标置换外，可以把一条线放到七个标准位置之一：$(1,0,0)$、$(1,2,0)$、$(1,1,1)$、$(1,1,0)$、$(1,1,2)$、$(1,3,0)$、$(1,3,2)$。模 $2$ 看，线分成七类，每一类有坐标图 $\mathbb Z_2^2$。在坐标图里，$\Phi_{ij}\Phi_{lk}-\Phi_{ik}\Phi_{lj}$ 是整系数多项式，同类的第 $i,l$ 条线重合时为零，第 $j,k$ 条线也是如此。所以它被系数的公共 $2$ 幂整除，还被衡量这两对线各自距离的 $2$ 幂整除。除去这些因子后，它模 $2^r$ 的值只依赖各点与这些线对的方向模 $2^r$ 的值。方向中尚未定下的数字一律任取，任意靠近的线便也包括在内，剩下的是逐位进行的有限搜索。取 $r\le4$，结果是同一类里不能有六条线（其中一类再按模 $4$ 细分，共 $107$ 次搜索），每类至多五条的十一条线也不存在（在坐标置换之下有 $1675$ 种分布，共 $2195$ 次搜索）。两个互不共用代码的程序都以这个归约为基础，都走完了全部情形；程序不在书库中。所以有理方向的最少条数是十二或十三。十二条能否承载正权设计，一般情形尚未判定。上面的搜索不能照搬到十二条线：那时 $\Phi_{ij}=-\frac25\gamma_i\cdot\gamma_j$ 中的 $\gamma_i$ 是平面向量，与此对应的必要条件只是 $\Phi$ 的行标与列标互不相交的三阶子式都为零；这一论证不再给出 $\Phi_{ij}\Phi_{lk}=\Phi_{ik}\Phi_{lj}$，在数值求得的实十二线设计上这一关系不成立（`NUM`）。由前面关于转动对称的结论，这样的设计若存在，除恒等外至多只有一个转动保持它，而且是半周转动。没有转动对称的情形，以及只有一个半周转动且 $(a,e,z)$ 为 $(5,2,0)$、$(4,4,0)$ 或 $(4,3,1)$ 的情形，都还没有判定（`OPEN`）。对十一条线，不用计算机也能得到一部分限制：有理的十一线设计若存在，它的转动对称除恒等外至多只有一个半周转动（`手工推导`）。保持它的转动都是有理矩阵，阶只能是 $1,2,3,4,6$（见上引证明）；三阶与四阶已在前面排除，六阶转动的平方是三阶，也就排除了。两个不同的半周转动之积仍须是半周转动，两轴因而垂直，合起来就是某副标架下的坐标变号对称，与第 3 条矛盾。坐标为绝对值不超过 $8$ 的整数的线共 $2017$ 条，其中选不出十一线设计（`NUM`，精确的有限搜索）。

**设计 $R$ 不是孤立的。** 这一圈 $\mathcal D_\zeta$ 只是一条曲线。在 $R$ 附近，带编号的正权十一线实设计在转动之外构成二维光滑族（`手工推导`）。Elzenaar 与 Waldron（2025，第 6.1 节）的数值计算已提示十一线设计有无穷多个。在转动之外，足够靠近 $R$ 而有四条共面线的设计，都在 $\mathcal D_\zeta$ 或交换前两个坐标所得的另一圈上。有非平凡转动对称的，都在这两圈或另外两条光滑曲线上（`手工推导`，见上引证明）。$R$ 附近其余的设计既没有四条共面线，也没有非平凡转动对称，上面关于对称性的论证对它们不起作用。但十一条有理方向总是不够（见上一段），所以这个族里没有十一条方向全为有理的设计。

四条共面线为什么只出现在这两圈上？不共面的四条线稍加移动仍不共面，所以先看哪些平面含 $R$ 的四条线。答案是只有 $x_1=0$ 与 $x_2=0$，可以手算。把前两个坐标除以 $\sqrt3$，共面关系不变，十一条线变成 $(1,0,0)$、$(0,1,0)$、$(0,0,1)$、$(1,0,\pm2)$、$(0,1,\pm2)$ 与 $(1,\pm1,\pm1)$。含 $(0,0,1)$ 的平面逐个看即得。其余平面写成 $x_3=px_1+qx_2$。条件 $p\in\{0,\pm2\}$、$q\in\{0,\pm2\}$、$p+q=\pm1$、$p-q=\pm1$ 每成立一个，平面就恰含一条线，此外不含别的线。前两个同时成立时 $p\pm q$ 都是偶数，后两个都不成立。所以这样的平面至多含三条线。对 $x_1=0$ 与 $x_2=0$ 中的每一个，“四条线仍共面”在 $R$ 附近的二维族里只切出一条光滑曲线，它就是相应那一圈在 $R$ 附近的一段（见上引证明）。

二维族的证明如下。第 $i$ 条线取方向向量 $a_i\in\mathbb R^3$ 与系数 $\lambda_i>0$，设计条件写成 $\sum_i\lambda_i(a_i\cdot y)^6=\lvert y\rvert^6$，权重为 $\lambda_i\lvert a_i\rvert^6/7$。这是 $44$ 个未知数的 $28$ 个方程。左边对 $(a_i,\lambda_i)$ 的微分的像由全部 $(a_i\cdot y)^6$ 与 $(a_i\cdot y)^5(b\cdot y)$ 张成，$b\in\mathbb R^3$。六次型空间上的线性泛函都由某个六次型 $\Phi$ 给出，把 $(a\cdot y)^6$ 映到 $\Phi(a)$，把 $(a\cdot y)^5(b\cdot y)$ 映到 $b\cdot\nabla\Phi(a)/6$。所以只需证明，若 $\Phi$ 与 $\nabla\Phi$ 在十一条线上都为零，则 $\Phi=0$。

十一条线在坐标变号下不变，$\Phi$ 按各变量奇偶性分出的每一部分也满足这些条件，可以分别处理。记 $p_i=x_i^2$。八条非坐标轴的线给出点 $P=(3,0,4)$、$P'=(0,3,4)$ 与 $D=(3,3,1)$。

- $\Phi=x_1x_2\,g(p)$，$g$ 为二次型。在 $D$ 处 $g$ 与 $\nabla g$ 为零，在 $e_1,e_2,P$ 处 $x_1,x_2$ 恰有一个为零，由 $\nabla\Phi=0$ 得 $g$ 为零。于是 $g$ 在直线 $De_1$、$De_2$、$DP$ 上恒为零。这三条直线互不相同，所以 $g=0$。
- $\Phi=x_1x_3\,g(p)$。限制到 $p_2=0$，$g$ 在 $P$ 处有二重零点，又在 $e_1,e_3$ 处为零，所以恒为零，$g=p_2\ell$，$\ell$ 为一次型。在 $D$ 处 $\nabla\ell=0$，所以 $\ell=0$。交换前两个坐标就得到 $x_2x_3\,g(p)$ 的情形。
- $\Phi=h(p)$，$h$ 为三次型。限制到 $p_2=0$，$h$ 在 $P$ 处有二重零点，又在 $e_1,e_3$ 处为零，所以恒为零。同理 $h$ 在 $p_1=0$ 上恒为零。于是 $h=p_1p_2\ell$，由 $D$ 处的条件得 $\ell=0$。

因此微分是满射。由隐函数定理，附近的解构成 $44-28=16$ 维光滑流形，权重仍为正。各线的伸缩 $(a_i,\lambda_i)\mapsto(ta_i,t^{-6}\lambda_i)$ 占 $11$ 维，转动占 $3$ 维。两者的切向量合起来线性无关，因为 $\lambda_i$ 的分量先迫使伸缩部分为零，而 $a_i$ 张成 $\mathbb R^3$，又迫使无穷小转动为零。转动群紧致，保持这十一条线中每一条的转动只有恒等。所以商去两者后得到 $16-14=2$ 维光滑族。证毕。

文献：Reznick, B. 1992. “Sums of Even Powers of Real Linear Forms.” *Memoirs of the American Mathematical Society* 96 (463). [doi:10.1090/memo/0463](https://doi.org/10.1090/memo/0463)。恒等式与权重转引自 Cheng, Z., and D. Yu. 2026. “Positive Cubature on $S^2$: Low-Degree Rigidity and Uniform Bounds.” 式 (4.1)、(4.2) 与命题 4.3，[arXiv:2609.40210](https://arxiv.org/abs/2609.40210)。Elzenaar, A., and S. Waldron. 2025. “Putatively Optimal Projective Spherical Designs with Little Apparent Symmetry.” *Journal of Combinatorial Designs* 33: 222–234. [doi:10.1002/jcd.21979](https://doi.org/10.1002/jcd.21979)，节号据 [arXiv:2405.19353](https://arxiv.org/abs/2405.19353) 第 1 版，其第 6.2 节也给出第 38.18 节极点与两环设计的精确系数。

## G.12 保真度认证体积律纠缠的门槛 {#sec-appendix-g-fidelity-thresholds}

本节证明[第 39.17 节](ch39-s47-falsifiable-physical-predictions-vs-continuum-qft-and-flat-lattice.md)所用的两个保真度门槛（`手工推导`）。对数以 $2$ 为底。$N$ 个量子比特分成两侧，$A$ 有 $aN$ 个，$B$ 有 $(1-a)N$ 个，$0<a<1$，$aN$ 为整数，$m=\min(a,1-a)$。目标纯态 $\Psi$ 满足 $S(\Psi_A)\ge c_0N$，其中 $c_0>0$，所以 $c_0\le m$。实际态 $\rho$ 满足 $\langle\Psi\rvert\rho\lvert\Psi\rangle\ge1-\varepsilon$，$0\le\varepsilon<1$。固定 $a,c_0,\varepsilon$。说某个纠缠量必有线性下界，指存在 $\kappa>0$ 与 $N_0$，使它在 $N\ge N_0$ 时对所有这样的 $\Psi,\rho$ 都至少为 $\kappa N$。

**结论。** 相干信息 $I_c(A\rangle B)=S(\rho_B)-S(\rho_{AB})$ 必有线性下界，当且仅当 $\varepsilon<c_0/(a+m)$。双向可蒸馏纠缠 $E_D$ 必有线性下界，当且仅当 $\varepsilon<c_0/m$，生成纠缠 $E_F$ 也是如此。由 $a+m\le1$ 与 $m\le1/2$，对任何切分，$\varepsilon<c_0$ 足以保证前者，$\varepsilon<2c_0$ 足以保证后者。$a=1/2$ 时这两个数就是精确门槛。

**按施密特系数分组。** 写 $\Psi=\sum_i\sqrt{\lambda_i}\,\lvert ii\rangle$，至多 $2^{mN}$ 项非零。设 $N\ge2$。把满足 $2^{-(s+1)/N^2}<\lambda_i\le2^{-s/N^2}$ 的 $i$ 归入第 $s$ 组，$0\le s<2N^3$。其余 $\lambda_i\le2^{-2N}$ 归入尾组。对非空的组，记 $P_s$ 为组内 $\lambda_i$ 之和，$\Psi_s=P_s^{-1/2}\sum_{i\in s}\sqrt{\lambda_i}\,\lvert ii\rangle$，$y_s=\log(P_s/\max_{i\in s}\lambda_i)$，尾组改取 $y_s=0$。于是 $0\le y_s\le mN$。第 $s$ 组内 $\lambda_i/P_s$ 的熵至多为 $y_s+N^{-2}$，尾组总重至多为 $2^{-3N/2}$，组数至多为 $2N^3+1$，所以

$$
\bar y:=\sum_sP_sy_s\ \ge\ S(\Psi_A)-3\log N-2 .
$$

令 $p_s=\langle\Psi_s\rvert\rho\lvert\Psi_s\rangle$，则 $\sum_sp_s\le1$。由 $\lvert\langle\Psi_s\rvert\rho\lvert\Psi_t\rangle\rvert\le\sqrt{p_sp_t}$ 得

$$
\sqrt{1-\varepsilon}\ \le\ \sum_s\sqrt{P_sp_s}.\qquad(1)
$$

**相干信息的下界。** 若 $T>0$ 且 $\operatorname{Tr}_AT\le I_B$，则 $I_c(A\rangle B)\ge\operatorname{Tr}\rho\log T$。由连续性可设 $\rho_B>0$。取 $K=\log(I\otimes\rho_B)+\log T$，吉布斯变分原理给出 $I_c-\operatorname{Tr}\rho\log T=-S(\rho)-\operatorname{Tr}\rho K\ge-\log\operatorname{Tr}2^K$，戈尔登—汤普森不等式给出 $\operatorname{Tr}2^K\le\operatorname{Tr}(I\otimes\rho_B)T\le1$。现在取

$$
T=\tfrac12\Bigl(\sum_s2^{y_s}\lvert\Psi_s\rangle\langle\Psi_s\rvert+2^{-aN}\bigl(I-\sum_s\lvert\Psi_s\rangle\langle\Psi_s\rvert\bigr)\Bigr).
$$

$2^{y_s}\operatorname{Tr}_A\lvert\Psi_s\rangle\langle\Psi_s\rvert$ 是对角阵，元素不超过 $1$，不同组的支集正交；第二项的部分迹也不超过 $I_B$。所以 $\operatorname{Tr}_AT\le I_B$，从而

$$
I_c(A\rangle B)\ \ge\ \sum_sp_s(y_s+aN)-aN-1 .
$$

对 (1) 用柯西—施瓦茨不等式，$1-\varepsilon\le h\sum_sp_s(y_s+aN)$，其中 $h=\sum_sP_s/(y_s+aN)$。函数 $1/(y+aN)$ 在 $[0,mN]$ 上位于弦的下方，故 $h\le\bigl((a+m)N-\bar y\bigr)/\bigl(a(a+m)N^2\bigr)$。代入 $\bar y\ge c_0N-O(\log N)$ 得

$$
I_c(A\rangle B)\ \ge\ \frac{a\,\bigl(c_0-(a+m)\varepsilon\bigr)}{a+m-c_0}\,N-O(\log N).
$$

**相干信息的门槛不能放宽。** 记 $q=c_0/m$，$w=a+m-c_0$。取 $\Psi=\sqrt{1-q}\,\lvert00\rangle+\sqrt q\,\lvert\Phi\rangle$，其中 $\Phi$ 是与 $\lvert00\rangle$ 两侧都正交的 $2^{mN}-1$ 维最大纠缠态；$q=1$ 时 $\Phi$ 改取满 $2^{mN}$ 维。$N$ 充分大时 $S(\Psi_A)\ge c_0N$。令

$$
\rho=\lvert\varphi\rangle\langle\varphi\rvert+\mu\,2^{-N}I,\quad
\varphi=\sqrt{p_0}\,\lvert00\rangle+\sqrt{p_1}\,\lvert\Phi\rangle,\quad
p_0=\frac{(1-q)(a+m)}w,\quad p_1=\frac{qa^2}{(a+m)w},\quad \mu=\frac{mp_1}a .
$$

直接计算得 $p_0+p_1+\mu=1$，且 $\langle\Psi\rvert\rho\lvert\Psi\rangle\ge\bigl(\sqrt{(1-q)p_0}+\sqrt{qp_1}\bigr)^2=1-c_0/(a+m)$。熵的上界给出 $S(\rho_B)\le2+p_1mN+\mu(1-a)N$，凹性给出 $S(\rho_{AB})\ge\mu N$，所以 $I_c\le2+(p_1m-\mu a)N=2$。在 $\varepsilon=c_0/(a+m)$ 处已没有线性下界。$\varepsilon$ 更大时，再按比例 $t>0$ 混入 $2^{-N}I$，使保真度仍至少为 $1-\varepsilon$。$I_c$ 是态的凸函数，$2^{-N}I$ 的相干信息是 $-aN$，故 $I_c\le2-taN$，它随 $N$ 线性趋于负无穷。

**可蒸馏纠缠的下界。** 双方各自测量组号并比对，丢弃不一致的结果与尾组。设同得 $s$ 的概率为 $w_s$，余下的态为 $\sigma_s$，组的大小为 $D_s$，$\Phi_s$ 是该组上的最大纠缠态，$f_s=\langle\Phi_s\rvert\sigma_s\lvert\Phi_s\rangle$。组内系数之比小于 $2^{1/N^2}$，所以 $\lvert\langle\Phi_s\vert\Psi_s\rangle\rvert^2\ge2^{-1/(2N^2)}$，两态的迹距离小于 $0.6/N$，$w_sf_s\ge p_s-0.6\,w_s/N$。又 $\log D_s\ge y_s$。

丢弃 $D_s<N^2$ 的组，它们对 $\sum_sp_sy_s$ 的贡献不超过 $2\log N$。对其余的组，双方施加共同的随机 $U\otimes\bar U$，$\sigma_s$ 化为 $\alpha\Phi_s+(1-\alpha)D_s^{-2}I$，$f_s$ 不变，$\alpha\ge f_s-1/(D_s^2-1)$。若 $\alpha<0$，则 $f_s<D_s^{-2}$，丢弃该组只损失 $O(1)$。若 $\alpha\ge0$，把基矢分成 $N$ 块，每块 $d=\lfloor D_s/N\rfloor$ 个，双方测量块号并比对，丢弃不一致的结果与剩余基矢。每个块号留下最大纠缠态的权重 $\alpha d/D_s$ 与噪声的权重 $(1-\alpha)d^2/D_s^2$，所以各块相干信息的加权和至少为

$$
\alpha\frac{Nd}{D_s}\log d-(1-\alpha)\frac{Nd^2}{D_s^2}\log d-1\ \ge\ f_s\log D_s-O(\log N).
$$

这里用到 $Nd/D_s\ge1-N/D_s$、$Nd^2/D_s^2\le1/N$ 与 $D_s\ge N^2$。比对块号把噪声的权重压低到约 $1/N$，代价只有 $O(\log N)$。对带有组号与块号的态使用哈希不等式 $E_D\ge I_c$（Devetak 与 Winter 2005，`文献结果，未在本书形式化`），得到

$$
E_D(\rho)\ \ge\ \sum_sp_sy_s-O(\log N).
$$

令 $\bar q=\bar y/(mN)$，$r=\sum_sp_sy_s/(mN)$。把 (1) 的每一项按 $y_s/(mN)$ 与 $1-y_s/(mN)$ 拆开，分别用柯西—施瓦茨不等式，得 $\sqrt{1-\varepsilon}\le\sqrt{\bar qr}+\sqrt{(1-\bar q)(1-r)}$。所以当 $\bar q>\varepsilon$ 时

$$
r\ \ge\ \Bigl(\sqrt{\bar q(1-\varepsilon)}-\sqrt{(1-\bar q)\varepsilon}\Bigr)^2 ,
$$

右端为正，且随 $\bar q$ 不减。若 $\varepsilon<c_0/m$，取定 $q'$ 使 $\varepsilon<q'<c_0/m$，则 $N$ 充分大时 $\bar q\ge q'$，$r$ 有与 $N$ 无关的正下界，$E_D$ 便有线性下界。$E_F\ge E_D$，所以 $E_F$ 也有。

**可蒸馏纠缠的门槛不能放宽。** 若 $\varepsilon\ge c_0/m$，由 $\varepsilon<1$ 知 $q<1$。取上面的 $\Psi$，乘积态 $\lvert00\rangle$ 对它的保真度为 $1-q\ge1-\varepsilon$，而 $E_D=E_F=0$。证毕。

目标态为最大纠缠态（$c_0=m$）时，问题归结到各向同性态。它的生成纠缠的上下界见 Rains 1999 引理 1，精确值见 Terhal 与 Vollbrecht 2000 定理 1（`文献结果，未在本书形式化`）。

文献：Devetak, I., and A. Winter. 2005. “Distillation of Secret Key and Entanglement from Quantum States.” *Proceedings of the Royal Society A* 461: 207–235. [doi:10.1098/rspa.2004.1372](https://doi.org/10.1098/rspa.2004.1372)，所用为 [arXiv:quant-ph/0306078](https://arxiv.org/abs/quant-ph/0306078) 的定理 10 与定理 15。Rains, E. M. 1999. “Rigorous Treatment of Distillable Entanglement.” *Physical Review A* 60: 173–178. [doi:10.1103/PhysRevA.60.173](https://doi.org/10.1103/PhysRevA.60.173)。Terhal, B. M., and K. G. H. Vollbrecht. 2000. “Entanglement of Formation for Isotropic States.” *Physical Review Letters* 85: 2625–2628. [doi:10.1103/PhysRevLett.85.2625](https://doi.org/10.1103/PhysRevLett.85.2625)。

## G.13 尺度倒置的中心与它选出的圆周模权 {#sec-appendix-g-scale-inversion}

本节证明[第 39.2 节](ch39-s25-axiom-omega-five-tier-deduction-cascade.md)关于倒置中心的结论（`手工推导`）。设 $w_n=w_{-n}\in\mathbb C$，且 $\sum_n\lvert w_n\rvert e^{-\pi tn^2}<\infty$ 对每个 $t>0$ 成立。记 $\Theta_w(t)=\sum_nw_ne^{-\pi tn^2}$，取 $\lambda>0$ 与 $\varepsilon=\pm1$，考虑条件

$$
\Theta_w(t)=\varepsilon(\lambda t)^{-1/2}\,\Theta_w\!\left(\frac1{\lambda^2t}\right)\qquad(t>0).
$$

偶性不可省去，因为奇序列的 $\Theta_w$ 恒为零。

**分类。** 若 $\lambda$ 不是整数，则 $w=0$。若 $\lambda=N$ 是正整数，则条件成立当且仅当 $w$ 以 $N$ 为周期且

$$
w_j=\frac{\varepsilon}{\sqrt N}\sum_{k\bmod N}w_k\cos\frac{2\pi jk}N\qquad(j\in\mathbb Z).
$$

解空间的复维数在 $\varepsilon=1$ 时为 $\lfloor N/4\rfloor+1$，在 $\varepsilon=-1$ 时为 $\lfloor(N+2)/4\rfloor$。

**平移一个周期。** 令

$$
U(t,x)=\frac{\varepsilon}{\sqrt{\lambda t}}\sum_nw_ne^{-\pi(x-n/\lambda)^2/t},\qquad
V(t,x)=\sum_nw_ne^{-\pi tn^2}\cos(2\pi nx).
$$

在 $\operatorname{Re}t>0$、$x\in\mathbb C$ 的任一紧集上，两个级数的第 $n$ 项都不超过 $C\lvert w_n\rvert e^{-\pi\delta n^2}$，其中 $C,\delta>0$ 只依赖该紧集与 $\lambda$。因此两式全纯，可以逐项求导，并满足 $\partial_x^2u=4\pi\partial_tu$。条件就是 $U(t,0)=V(t,0)$。对 $t$ 逐次求导得到 $x=0$ 处全部偶数阶空间导数相等，奇数阶导数因 $w$ 为偶而为零，两式又都是 $x$ 的整函数，故 $U=V$。$V$ 对 $x$ 的周期为一，所以 $U(t,x+1)=U(t,x)$。

两边乘 $\varepsilon\sqrt{\lambda t}$，再令 $t\downarrow0$。当 $t\le1$ 时各项不超过它在 $t=1$ 的绝对值，故可逐项取极限。左边只留下满足 $n=\lambda(x+1)$ 的项，右边只留下满足 $n=\lambda x$ 的项。取 $x=j/\lambda$，右边是 $w_j$。若 $\lambda$ 不是整数，则 $j+\lambda$ 不是整数，左边为零，故每个 $w_j=0$。若 $\lambda=N$，则得 $w_{j+N}=w_j$。

**周期权重的判据。** 设 $w$ 为偶且以 $N$ 为周期，记 $\widehat w_m=\sum_{k\bmod N}w_k\cos(2\pi mk/N)$。对模 $N$ 的每个剩余类作泊松求和，得到

$$
\Theta_w(t)=\frac1{N\sqrt t}\sum_m\widehat w_m\,e^{-\pi m^2/(N^2t)}.
$$

令 $s=1/(N^2t)$，条件化为 $\sum_mc_me^{-\pi m^2s}=0$ 对所有 $s>0$ 成立，其中 $c_m=N^{-1/2}\widehat w_m-\varepsilon w_m$ 是有界偶序列。若 $c$ 不为零，取 $\lvert m\rvert$ 最小的非零 $c_m$，乘以 $e^{\pi m^2s}$ 并令 $s\to\infty$，即得矛盾。所以条件等价于全部 $c_m=0$，这就是分类中的等式。

**维数。** 以 $N$ 为周期的偶序列构成 $\lfloor N/2\rfloor+1$ 维空间。映射 $F:w\mapsto N^{-1/2}\widehat w$ 在其上满足 $F^2=1$，它的迹是 $N^{-1/2}\operatorname{Re}\sum_{j\bmod N}e^{2\pi ij^2/N}$。由高斯和的取值，$N\equiv0,1,2,3\pmod4$ 时迹依次为 $1,1,0,0$。两个特征空间的维数之和与差由此确定，即得所述公式。

**零模标定。** 令 $\delta_n$ 在 $N\mid n$ 时为 $1$，其余为 $0$。由 $F\delta=N^{-1/2}\cdot1$ 与 $F1=N^{1/2}\delta$，序列 $\delta+\varepsilon N^{-1/2}\cdot1$ 是 $\varepsilon$ 特征向量。除 $N=1$、$\varepsilon=-1$ 外，它在 $0$ 处非零，标定 $w_0=1$ 后，$N\nmid n$ 的权都是 $\varepsilon/(\sqrt N+\varepsilon)$。标定后的解构成仿射空间，维数比特征空间少一。$\varepsilon=1$ 时，解唯一当且仅当 $N\le3$。$\varepsilon=-1$ 时，$N=1$ 无解，解唯一当且仅当 $2\le N\le5$。$\varepsilon=1$ 且 $N\ge4$ 时，上述特解全部为正，沿实特征向量作小扰动仍保持为正，因此只考虑非负权重也不能恢复唯一性。

**推论。** 若 $w\ge0$ 且 $w\ne0$，则 $\lvert w_j\rvert\le N^{-1/2}\sum_{k\bmod N}w_k=\varepsilon w_0$，故 $\varepsilon=1$，且每个 $w_j\le w_0$。$\lambda=1$ 时，$\varepsilon=1$ 的解恰为常数序列，$\varepsilon=-1$ 只有零解。趋于零的非零权重对任何 $\lambda$ 都不满足条件，因为解必有周期。最后，若 $w\ne0$ 满足 $\Theta_w(t)=\kappa t^{-1/2}\Theta_w(c/t)$，$c>0$，连用两次得 $\kappa^2=c^{1/2}$，所以这种倒置总可写成 $\lambda=c^{-1/2}$、$\varepsilon=\pm1$ 的上述形式。

---

## G.14 有误差的射线校准：失败概率与记录误差 {#sec-appendix-g-ray-calibration}

本节证明 [@rem-ch39-luders-ray-calibration] 中三条带误差的结论：三条射线、两条射线各能把二维块控制到什么精度，以及记录概率的误差怎样累加。除注明的文献结果外，全部为 `手工推导`。

**约定。** 设某个结果的效应恰为投影，其像空间 $H_P\subseteq H$ 是二维的，$e_1,e_2$ 是 $H_P$ 的正交归一基，$e_\pm=(e_1\pm e_2)/\sqrt2$。这一分支在 $H_P$ 上由等距映射 $V:H_P\to H\otimes E$ 给出，$\Phi(\rho)=\operatorname{Tr}_E V\rho V^\dagger$，输出可以离开 $H_P$。单位向量 $v\in H_P$ 的失败概率是

$$
D(v)=1-\langle v|\Phi(|v\rangle\langle v|)|v\rangle=\bigl\|\bigl((I-|v\rangle\langle v|)\otimes I\bigr)Vv\bigr\|^2 .
$$

下面 $0\le\delta\le1$，$s=\sqrt\delta$。

**三条射线：$D(v)\le9\delta$。** 设 $D(e_1),D(e_2),D(e_+)\le\delta$，则块内每个单位向量 $v$ 都满足 $D(v)\le9\delta$。写 $Ve_j=e_1\otimes V_{1j}+e_2\otimes V_{2j}+l_j$，其中 $l_j\in H_P^\perp\otimes E$，再令 $g=(V_{21}-V_{12}+V_{22}-V_{11})/2$。$-g$ 是 $Ve_+$ 沿 $e_-$ 的分量，所以三次检验给出 $\|V_{21}\|^2+\|l_1\|^2\le\delta$、$\|V_{12}\|^2+\|l_2\|^2\le\delta$、$\|g\|^2\le\delta$。对 $v=\alpha e_1+\beta e_2$，$Vv$ 沿块内正交方向 $-\bar\beta e_1+\bar\alpha e_2$ 的分量是

$$
f=\alpha(\alpha-\beta)V_{21}+\beta(\alpha-\beta)V_{12}+2\alpha\beta\,g ,
$$

离开块的部分是 $\alpha l_1+\beta l_2$，$D(v)$ 是两者范数的平方和。对平面向量 $(\|f\|,\|\alpha l_1+\beta l_2\|)$ 用三角不等式，得

$$
\sqrt{D(v)}\le s\bigl[(|\alpha|+|\beta|)\max(1,|\alpha-\beta|)+2|\alpha\beta|\bigr].
$$

若 $|\alpha-\beta|\ge1$，由 $|\alpha-\beta|\le|\alpha|+|\beta|$ 知方括号不超过 $1+4|\alpha\beta|\le3$。否则它不超过 $\sqrt2+1<3$。两种情形都有 $D(v)\le9\delta$。

常数 $9$ 不能再小。设 $\delta=\sin^2\theta\le1/4$，$\sigma_1,\sigma_2,\sigma_3$ 为泡利矩阵，取

$$
K_0=\cos\theta\,|e_+\rangle\langle e_+|+\cos3\theta\,|e_-\rangle\langle e_-|,\qquad
K_1=\sin\theta\cos2\theta\,\sigma_2+2\mathrm{i}\sin\theta\cos^2\theta\,\sigma_3 .
$$

直接相乘得 $K_0^\dagger K_0+K_1^\dagger K_1=I$，$D(e_1)=D(e_2)=D(e_+)=\delta$，而 $D(e_-)=\sin^23\theta=\delta(3-4\delta)^2$。$\delta\to0$ 时它与 $9\delta$ 之比趋于 $1$。

**泡利坐标。** 以下把 $V$ 写成 $Vv=v\otimes k+\sum_j\sigma_jv\otimes\kappa_j+Lv$，其中 $k,\kappa_j\in E$，$L$ 是离开块的部分。记 $T=\sum_j\|\kappa_j\|^2$，$L^\dagger L=\ell_0I+\sum_j\ell_j\sigma_j$，半正定性给出 $|\ell|\le\ell_0$。对实单位向量 $r$，令 $v_r$ 是布洛赫向量为 $r$ 的态，$(m,n,r)$ 是右手正交归一标架，$N=m+\mathrm{i}n$，并对 $u\in\mathbb C^3$ 写 $u\cdot\kappa=\sum_ju_j\kappa_j$。展开 $Vv_r$ 与 $V^\dagger V=I$ 得

$$
\begin{aligned}
D(v_r)&=\|N\cdot\kappa\|^2+\ell_0+\ell\cdot r,\\
D(v_r)+D(v_{-r})&=2\bigl(T+\ell_0-\|r\cdot\kappa\|^2\bigr),\\
\|k\|^2+T+\ell_0&=1,\qquad 2\operatorname{Re}\langle k,\kappa_j\rangle=-w_j-\ell_j,
\end{aligned}
$$

其中 $w_1=-2\operatorname{Im}\langle\kappa_2,\kappa_3\rangle$，$w_2,w_3$ 由下标轮换得到。特别地，$D(e_1)=\|\kappa_1+\mathrm{i}\kappa_2\|^2+\ell_0+\ell_3$，$D(e_2)=\|\kappa_1-\mathrm{i}\kappa_2\|^2+\ell_0-\ell_3$，$D(e_+)=\|\kappa_2+\mathrm{i}\kappa_3\|^2+\ell_0+\ell_1$。

**四条射线：$D(v)\le4\delta$。** 再测 $e_-$，则

$$
D(v_r)+D(v_{-r})\le2(T+\ell_0)\le D(e_1)+D(e_2)+D(e_+)+D(e_-)\le4\delta .
$$

常数 $4$ 也不能再小：$K_0=(1-\delta)I-\delta\sigma_2$、$K_1=\sqrt{\delta(1-\delta)}\,(\sigma_1+\mathrm{i}\sigma_3)$ 在四条射线上的失败概率都是 $\delta$，在 $(e_1+\mathrm{i}e_2)/\sqrt2$ 上是 $4\delta(1-\delta)$。与此相近的文献结果是 van Dam 等人的引理 5：单量子比特信道若把两对对径纯态 $\pm u,\pm v$（$u\perp v$）各移动至多 $\varepsilon$（迹范数），则它与恒等信道之差的超算子范数不超过 $241\varepsilon$（`文献结果，未在本书形式化`）。

**两条射线：误差从 $\delta$ 放大到 $\sqrt\delta$。** 只设 $D(e_1),D(e_+)\le\delta$，并令 $Y=\bigl(s+\sqrt{4s+3\delta}\bigr)/2$，则

$$
D(e_2)\le(2Y+s)^2+(3+2\sqrt2)\delta,\qquad
D(v)\le\bigl((1+\sqrt2)Y+2s\bigr)^2+(4+2\sqrt2)\delta .
$$

$\delta\to0$ 时 $Y^2=\sqrt\delta\,(1+o(1))$，两个上界的首项是 $4\sqrt\delta$ 与 $(1+\sqrt2)^2\sqrt\delta$。证明如下。令 $g_1=\kappa_1+\mathrm{i}\kappa_2$，$g_2=\kappa_2+\mathrm{i}\kappa_3$，两者范数都不超过 $s$，且 $\kappa_1=g_1-\mathrm{i}\kappa_2$，$\kappa_3=\mathrm{i}\kappa_2-\mathrm{i}g_2$。把约束 $2\operatorname{Re}\langle k,\kappa_j\rangle=-w_j-\ell_j$ 的 $j=1,3$ 两式相加，代入后得

$$
2\|\kappa_2\|^2=\operatorname{Re}\langle k,g_1-\mathrm{i}g_2\rangle+\operatorname{Re}\langle\kappa_2,g_2\rangle-\operatorname{Im}\langle g_1,\kappa_2\rangle+\tfrac12(\ell_1+\ell_3).
$$

检验给出 $\ell_1,\ell_3\le\delta$，故 $\|\kappa_2\|^2\le s+s\|\kappa_2\|+\delta/2$，即 $\|\kappa_2\|\le Y$。对任意 $r$，

$$
N\cdot\kappa=N_1g_1-\mathrm{i}N_3g_2+(-\mathrm{i}N_1+N_2+\mathrm{i}N_3)\kappa_2,\qquad
|-\mathrm{i}N_1+N_2+\mathrm{i}N_3|^2=2(1-r_1)(1-r_3)\le(1+\sqrt2)^2,
$$

且 $|N_1|,|N_3|\le1$，所以块内部分的范数不超过 $(1+\sqrt2)Y+2s$。对 $e_2$，这一部分是 $g_1-2\mathrm{i}\kappa_2$，范数不超过 $2Y+s$。离开块的部分由 $\|Le_1\|\le s$、$\|L(e_1+e_2)\|\le\sqrt2s$ 得 $\|Le_2\|\le(1+\sqrt2)s$，从而 $\|Lv\|^2\le\|Le_1\|^2+\|Le_2\|^2\le(4+2\sqrt2)\delta$。

两个首项都能取到。设 $\delta\le1/2$，$K=\bigl(\sqrt{4+\delta}-3s\bigr)/2$，于是 $K^2+3Ks+2s^2=1$。取

$$
K_0=KI+s(\sigma_1+\sigma_3),\qquad K_1=\sqrt{Ks}\,(-\mathrm{i}\sigma_1+\sigma_2+\mathrm{i}\sigma_3).
$$

直接相乘得 $K_0^\dagger K_0+K_1^\dagger K_1=I$，$D(e_1)=D(e_+)=\delta$，$D(e_2)=4K\sqrt\delta+\delta$，并且在 $\cos\frac{3\pi}8e_1-\sin\frac{3\pi}8e_2$ 上 $D=(1+\sqrt2)^2K\sqrt\delta$，而 $K\to1$。

**一次更新的迹距离。** 设三条射线 $e_1,e_2,e_+$ 的失败概率都不超过 $\delta$。对块内单位向量 $v$，令 $\tau$ 为 $\Phi(|v\rangle\langle v|)$ 与 $|v\rangle\langle v|$ 之差的迹范数的一半，则

$$
\tau\le3\sqrt\delta,\qquad \tau\le\sqrt{3\delta}+18\delta .
$$

第一式：把 $Vv$ 投影到 $v\otimes E$ 并归一化，得到的纯态与 $Vv$ 的迹距离是 $\sqrt{D(v)}$，对 $E$ 取偏迹不增加迹距离（$D(v)=1$ 时该式显然成立）。第二式：令 $M=\Phi(|v\rangle\langle v|)-|v\rangle\langle v|$，它的迹为零，$\langle v|M|v\rangle=-D$，在 $v^\perp$ 上半正定，所以至多有一个负特征值。记 $o$ 为 $Mv$ 在 $v^\perp$ 中的部分，则

$$
\tau=-\lambda_{\min}(M)\le\tfrac D2+\sqrt{\tfrac{D^2}4+\|o\|^2}\le D+\|o\| .
$$

写 $Vv=v\otimes A+R$，$R\in v^\perp\otimes E$，$\|R\|^2=D$，$A=k+a$，$a=r\cdot\kappa$，则 $o$ 由 $R$ 的 $E$ 分量与 $A$ 作内积得到。分三步估计。

1. $D(e_1)+D(e_2)\le2\delta$ 即 $\|\kappa_1\|^2+\|\kappa_2\|^2+\ell_0\le\delta$。又 $\|\kappa_2+\mathrm{i}\kappa_3\|\le s$，故 $\|\kappa_3\|\le\|\kappa_2\|+s$，$T+\ell_0\le\delta+(2s)^2=5\delta$。
2. $a$ 对 $\|o\|$ 的贡献不超过 $\|a\|\sqrt D$。由 $D\le2(T-\|a\|^2+\ell_0)\le2(5\delta-\|a\|^2)$ 得 $\|a\|\sqrt D\le\sqrt{25/2}\,\delta<3.54\,\delta$。
3. 对 $k$ 的贡献，写 $\langle k,\kappa_j\rangle=\rho_j+\mathrm{i}t_j$，并令 $L_k$ 为 $L$ 的 $E$ 分量与 $k$ 作内积所得的算子，$L_k^\dagger L_k=\lambda_0I+\sum_j\lambda_j\sigma_j$，$|\lambda|\le\lambda_0$。对任意单位向量 $u$，柯西不等式给出 $|w\cdot u|\le T$，所以 $|\rho|\le(|w|+|\ell|)/2\le(T+\ell_0)/2\le5\delta/2$。因 $\|k\|\le1$，与 $k$ 作内积不增加检验中的失败振幅，于是 $t_1^2+t_2^2+\lambda_0\le\delta$，$t_2^2+t_3^2+\lambda_0+\lambda_1\le\bigl(s+\tfrac52\delta\bigr)^2$。两式相加，用 $|\lambda\cdot r-\lambda_1|\le2\lambda_0$ 与 $\lambda_0\le\delta$，得

$$
|t|^2-(t\cdot r)^2+\lambda_0+\lambda\cdot r\le2\delta+\bigl(s+\tfrac52\delta\bigr)^2\le\bigl(\sqrt{3\delta}+\tfrac52\delta\bigr)^2 .
$$

左边是 $k$ 的贡献去掉 $\rho$ 之后的范数平方，$\rho$ 的部分不超过 $5\delta/2$。所以 $k$ 的贡献不超过 $\sqrt{3\delta}+5\delta$。

合计 $\tau\le9\delta+3.54\,\delta+\sqrt{3\delta}+5\delta<\sqrt{3\delta}+18\delta$。

系数 $\sqrt3$ 不能再小。取与块正交的单位向量 $e_3\in H$，$H_s=s\bigl(|e_+\rangle\langle e_-|+|e_-\rangle\langle e_+|\bigr)-\mathrm{i}\sqrt2\,s\bigl(|e_3\rangle\langle e_-|-|e_-\rangle\langle e_3|\bigr)$，更新为酉变换 $e^{\mathrm{i}H_s}$。若 $\lambda,\lambda'$ 独立服从 $H_s$ 在态 $v$ 上的谱分布，则 $|\langle v|e^{\mathrm{i}H_s}|v\rangle|^2=\mathbb E\cos(\lambda-\lambda')\ge1-\operatorname{Var}_v(H_s)$，而 $H_s$ 在 $e_1,e_2,e_+$ 上的方差都是 $\delta$，三次检验都通过。另一方面 $H_se_-$ 与 $e_-$ 正交，$H_s^2e_-=3\delta e_-$，所以 $e_-$ 移动的迹距离是 $\sin\sqrt{3\delta}$（$\sqrt{3\delta}\le\pi/2$）。

**$n$ 次测量的记录。** 设实际仪器与理想吕德斯仪器使用同一初态和同一组投影效应，每个结果块至多二维，二维块都满足上面的三射线条件，一维块的基态失败概率不超过 $\delta$。则任何 $n$ 次测量的记录事件，其概率差不超过

$$
(n-1)\min\bigl(3\sqrt\delta,\ \sqrt{3\delta}+18\delta\bigr).
$$

证明逐次把实际更新换成理想更新。给定此前的记录，状态先被投影到某个块上，是块内纯态的混合。由迹距离的联合凸性，换掉这一次更新时状态的迹距离至多改变上面的一次更新界（一维块为 $\sqrt\delta$）。其余步骤相同，迹距离不会再增大，而记录事件的概率差不超过迹距离。最后一次测量之后的更新不进入记录，所以只需换 $n-1$ 次。$\delta=10^{-5}$、$n=3$ 时上式等于 $0.01131\ldots$。

对 $n$ 的线性增长也确实出现。在一个二维块上取更新 $U=e^{\mathrm{i}s(\sigma_1+\sigma_3)}$，三条射线上的方差都是 $\delta$。初态取 $(e_1+\mathrm{i}e_2)/\sqrt2$，重复同一测量 $n-1$ 次，再用区分两个末态的最佳投影作最后一次测量，概率差恰为 $\sin\bigl((n-1)\sqrt{2\delta}\bigr)$，只要 $(n-1)\sqrt{2\delta}\le\pi/2$。固定 $n\ge2$ 而 $\delta\to0$ 时，若各次测量可以不同且 $\dim H\ge3$，每次更新的最佳系数是 $\sqrt2+(\sqrt3-\sqrt2)/(n-1)$；若前 $n-1$ 次测量的投影相同且 $n\ge3$，或者 $\dim H=2$，它就是 $\sqrt2$，证明见下。

**每次更新的精确系数。** 固定 $\dim H\ge3$ 的空间 $H$。在上一条界的条件下，让初态、$n$ 次测量和允许的更新任意变化，记录事件概率差的上确界记为 $\Delta_n(\delta)$。对 $n\ge2$，令 $L_n=\sqrt3+(n-2)\sqrt2$，则

$$
\sin\bigl(L_n\sqrt\delta\bigr)\le\Delta_n(\delta)\le L_n\sqrt\delta+100(n-1)^2\delta ,
$$

其中下界在 $L_n\sqrt\delta\le\pi/2$ 时成立。所以固定 $n$ 而 $\delta\to0$ 时，每次更新的最佳系数是 $L_n/(n-1)=\sqrt2+(\sqrt3-\sqrt2)/(n-1)$。若前 $n-1$ 次测量的投影相同且 $n\ge3$，或者 $\dim H=2$，首项则是 $(n-1)\sqrt{2\delta}$。这两种情形由上面的例子达到。一般情形取初态 $e_-$，第一次更新取 $e^{\mathrm{i}H_s}$。它把 $e_-$ 朝 $\mathrm{i}u$ 转过角 $\sqrt{3\delta}$，其中 $u=H_se_-/\sqrt{3\delta}$。第 $2$ 至第 $n-1$ 次测量都含 $e_-$ 与 $u$ 张成的块，更新为 $e^{\mathrm{i}G}$，$G=\sqrt{2\delta}\,\bigl(|u\rangle\langle e_-|+|e_-\rangle\langle u|\bigr)$。在这个块的适当正交归一基下 $G=s(\sigma_1+\sigma_3)$，所以三项检验都通过，而每次更新沿同一方向再转 $\sqrt{2\delta}$。理想态始终是 $e_-$，最后一次测量取区分两个末态的最佳投影，就得到下界。

*上界：一次更新。* 可设 $\delta\le1/100$ 且 $3(n-1)^2s'^2\le1$，其中 $s'=s+5\delta$，否则 $100(n-1)^2\delta\ge1$。在二维块上，把 $V$ 的 $E$ 分量与 $k/\|k\|$ 配对，所得算子记为 $W$。由上面第 1、3 步，$W=I+X+Q$，$\Phi(\rho)=W\rho W^\dagger+R(\rho)$。这里 $X=\mathrm{i}\,t\cdot\sigma+L'$，$t\in\mathbb R^3$，$L'$ 是块外部分，$\|Q\|\le9\delta$，$R$ 完全正且 $\operatorname{Tr}R(\rho)\le15\delta\operatorname{Tr}\rho$。去掉 $Q$，各项检验的失败振幅至多改变 $5\delta$。所以以 $s'$ 为单位，并记 $(L')^\dagger L'=\lambda_0I+\sum_j\lambda_j\sigma_j$，就有 $t_1^2+t_2^2+\lambda_0\le1$ 与 $t_2^2+t_3^2+\lambda_0+\lambda_1\le1$，从而 $|t|^2\le2-2\lambda_0-\lambda_1$，$\|X\|^2\le|t|^2+2\lambda_0\le3$。对块内单位向量 $v$，设 $z$ 与 $\ell$ 是 $Xv$ 中与 $v$ 正交的部分在块内和块外的范数，$S=z^2+\ell^2$。由 $z\le|t|$、$\ell^2\le2\lambda_0$ 与 $|\lambda_1|\le\lambda_0\le1$ 得 $S\le2-\lambda_1\le3$ 和 $z^2\le2+\lambda_1$，所以 $S+z^2\le4$，$z\le\sqrt2$。一维块有 $z=0$、$S\le1$。

*上界：多次更新。* 由凸性可设初态为纯态。对记录 $a$，设 $v_a$ 是未归一化的理想向量，$d_a$ 是一阶误差，开始时 $d=0$，以后 $d_{ab}=P_bd_a+XP_bv_a$。$v_a\ne0$ 时，把 $d_a$ 去掉沿 $\mathrm{i}v_a$ 的分量，其范数记为 $y_as'\|v_a\|$。若 $y$ 是 $P_bd_a$ 相对于 $P_bv_a$ 的这个数，则块 $b$ 中的更新把它至多变为 $\bigl(y^2+2yz+S\bigr)^{1/2}$。令 $x\ge3$ 时 $\varphi(x)=\sqrt x$，$x<3$ 时 $\varphi(x)=\frac{\sqrt3}2+\frac x{2\sqrt3}$。这个函数递增且凹，并且 $\varphi(x)\ge\sqrt x$。于是 $\varphi(y^2+2yz+S)\le\varphi(y^2)+\sqrt2$。理由是 $S+2\sqrt2z\le S+z^2+2\le6$。$y\ge\sqrt2$ 时，由此式与 $z\le\sqrt2$ 得 $y^2+2yz+S\le(y+\sqrt2)^2$。$y<\sqrt2$ 时，在 $S\le3$ 与 $S+2\sqrt2z\le6$ 之间插值得 $y^2+2yz+S\le M=y^2+\frac3{\sqrt2}y+3$，而 $\sqrt M\le\frac{M+8}{4\sqrt2}\le\sqrt2+\frac{\sqrt3}2+\frac{y^2}{2\sqrt3}$。最后两式之差在 $[0,\sqrt2]$ 上递减，在右端点等于 $\frac{5\sqrt3}6-\sqrt2>0$。投影 $P_b$ 不增大误差的平方和，所以由凹性，$\sum_a\|v_a\|^2\varphi(y_a^2)$ 每次更新至多增加 $\sqrt2$。它在第一次更新后至多为 $\varphi(3)=\sqrt3$，最后至多为 $L_n$。因此 $\sum_a\bigl(|v_a\rangle\langle d_a|+|d_a\rangle\langle v_a|\bigr)$ 的迹范数的一半至多为 $L_ns'\le L_ns+9(n-1)\delta$。$k$ 次更新后 $\sum_a\|d_a\|^2\le3k^2s'^2\le1$，所以第 $k+1$ 次更新时把实际状态换成 $|v_a+d_a\rangle\langle v_a+d_a|$，误差的迹范数至多增加 $(132+27k)\delta$，而 $\sum_a|d_a\rangle\langle d_a|$ 的迹范数的一半至多为 $\frac{27}8(n-1)^2\delta$。全部余项之和小于 $100(n-1)^2\delta$。若前 $n-1$ 次测量的投影相同，下一次测量会去掉 $d_a$ 的块外部分，所以最后一次更新之前 $y$ 每次至多增加 $z\le\sqrt2$。$n\ge3$ 时，最后一次更新从至多 $(n-2)\sqrt2\ge\sqrt2$ 出发，到至多 $(n-1)\sqrt2$ 为止。若 $\dim H=2$，则二维块上 $S=z^2\le2$，每次更新把 $y$ 至多变为 $y+\sqrt2$。

文献：van Dam, W., F. Magniez, M. Mosca, and M. Santha. 2007. “Self-Testing of Universal and Fault-Tolerant Sets of Quantum Gates.” *SIAM Journal on Computing* 37 (2): 611–629. [doi:10.1137/S0097539702404377](https://doi.org/10.1137/S0097539702404377)。引理 5 的编号与常数依预印本 [arXiv:quant-ph/9904108](https://arxiv.org/abs/quant-ph/9904108)。

---

## G.15 往返封闭集何时有限 {#sec-appendix-g-round-trip-finiteness}

本节证明[第 39.3 节](ch39-s26-axiom-omega-quantum-mechanics-five-postulates.md)在 [@rem-ch39-round-trip-root-systems-or-spheres] 之后给出的断言，沿用那里的定义。重叠指实内积 $(x,y)=\operatorname{Re}\langle x,y\rangle$。由该注的第 1 款，连成一片的一组态 $S$ 生成的集合只有两种可能：其实张成的整个单位球面，或其上一个有限不可约根系（根取单位长）。根系的类型用到那里所引 Coxeter 1934 年论文的分类（该文定理 9，`文献结果，未在本书形式化`）：秩为 $4$ 的只有 $A_4,B_4,D_4,F_4,H_4$，单位根依次有 $20,32,24,48,120$ 个；秩不小于 $5$ 的只有 $A_n,B_n,D_n$ 与 $E_6,E_7,E_8$。两处清单与末尾引自 G.17 的个数注明是计算机辅助的证明，其余论证都是 `手工推导`；全节不是形式化验证。

**判据。** 设 $S$ 是有限维实内积空间中的一组单位向量，$G$ 是重叠矩阵。$S$ 生成有限集，当且仅当 $S$ 有限，每个 $2G_{xy}$ 是代数整数，并且 $G$ 的每个伽罗瓦共轭 $\sigma(G)$ 都是实半正定矩阵。

充分性。数域 $K=\mathbb Q(G_{xy})$ 的每个嵌入 $\sigma$ 都是实的。令 $M=\sum_{x\in S}\mathcal O_Kx$，$B(u,v)=\sum_\sigma2\sigma\bigl((u,v)\bigr)$。$u,v\in M$ 时 $2(u,v)\in\mathcal O_K$，故 $B(u,v)=\operatorname{Tr}_{K/\mathbb Q}2(u,v)$ 是整数；$\sigma(G)$ 半正定使 $B(u,u)\ge2(u,u)$，故 $B$ 正定。$M$ 是有限生成的无挠阿贝尔群，所以 $(M,B)$ 是格。$M$ 中的单位向量都满足 $B(u,u)=2[K:\mathbb Q]$，只有有限个，它们的集合又对 $u\mapsto-u$ 与一切 $s_x$ 封闭，且包含 $S$。

必要性。设生成的集合 $A$ 有限。$s_ys_x$ 在 $x,y$ 的平面内转过二者夹角的两倍并置换 $A$，所以夹角是 $\pi$ 的有理倍数，$2G_{xy}$ 是分圆域中的实代数整数，它的共轭也都是实数。不同的片两两正交，互不影响，故可设 $S$ 连成一片。各 $s_x$（$x\in S$）生成的群作用在 $S$ 的张成上，忠实地置换 $A$，是有限群；在取自 $S$ 的一组基下，它的矩阵与内积的系数都在 $K$ 中。施以 $\sigma$，得到空间 $V^\sigma$ 上由各 $x^\sigma$ 的反射生成的有限群，它保持非退化的对称型 $\sigma(\cdot,\cdot)$。不变子空间 $U$ 对每个 $x$ 或含 $x^\sigma$，或与 $x^\sigma$ 正交，而重叠非零的两个态情形相同，所以 $U=V^\sigma$ 或 $U=0$。与这个群交换的线性映射保持 $x^\sigma$ 的直线，在其上是某个倍数 $c$；它属于 $c$ 的特征空间不变且非零，所以它就是 $c$。因此不变对称型至多差一个倍数，而对群求平均可得一个正定的；由 $\sigma\bigl((x,x)\bigr)=1$，$\sigma(\cdot,\cdot)$ 正定。

两条都不能省。重叠为 $\frac14$ 的两个态违反第一条。三个态的夹角为 $72^\circ,45^\circ,90^\circ$ 时第一条成立，但 $\sqrt5\mapsto-\sqrt5$ 把 $\det G$ 变成 $\frac{1-\sqrt5}8<0$，生成的是整个球面。

**稳定子态的乘积。** 单比特稳定子态（布洛赫球三条坐标轴的六个端点）用向量 $\lvert0\rangle$、$\lvert1\rangle$、$\frac1{\sqrt2}(\lvert0\rangle+i^b\lvert1\rangle)$ 代表。设 $S$ 的每个态都是 $N$ 个这样的向量（共六个可选）的乘积，再乘 $\omega=e^{i\pi/4}$ 的幂。每个因子的复重叠是 $0$、$1$ 或 $\frac1{\sqrt2}$ 乘 $\omega$ 的幂，所以实重叠是 $0$ 或 $\pm2^{-k/2}$，其二倍为代数整数恰当 $k\le2$。$\sqrt2\mapsto-\sqrt2$、$i\mapsto i$ 与复共轭交换，把 $G$ 变成另一组单位向量的重叠矩阵，第二条自动成立。于是 $S$ 生成有限集，当且仅当没有两个态满足 $0<\lvert(u,v)\rvert<\frac12$。

$N=2$ 时可以列全。把 $288$ 个向量 $\omega^ka\otimes b$ 按两个因子所在的轴放进 $3\times3$ 的格子，并令 $g$ 为 $k$ 加上处在 $Z$ 轴的因子个数的奇偶性。两个向量的重叠被禁止，恰当它们的格既不同行也不同列而 $g$ 不同。极大的有限族因此对应两组格子 $F_0,F_1$（分别放 $g=0,1$ 的全部向量），其中每一组恰由与另一组的每一格同行或同列的格组成。这样的 $(F_0,F_1)$ 共 $44$ 个：一组为空、另一组为全部九格，$2$ 个；一组为一格、另一组为它的整行整列，$18$ 个；两组同为一行或同为一列，$6$ 个；两组各为一个 $2\times2$ 子格的一条对角，$18$ 个。理由是：若一组中有两格既不同行也不同列，另一组就落在它们所在 $2\times2$ 子格的另一条对角上；若一组中没有这样的两格，它就是空集、一格，或落在一行或一列之内。按精确整数运算逐族作反射直到封闭，依次生成 $240,128,96,96$ 个向量，类型为 $E_8$、$B_8$、$F_4+F_4$、$F_4+F_4$（计算机辅助的证明）。

**引理。** 设 $L_1,L_2$ 各自连成一片，$L_1$ 不落在一条射线（复直线）上，$L_2$ 的实张成 $W$ 的维数 $m\ge3$。全部乘积 $x\otimes y$ 生成的集合不会是 $A_n,B_n,D_n$ 型的有限根系。

反设如此，把根写成 $\pm e_i$ 与 $\frac1{\sqrt2}(\pm e_i\pm e_j)$。一组连成一片、用到坐标集 $I$ 的根，其张成是 $\mathbb R^I$，或者是 $\mathbb R^I$ 中与某个 $u\in\{\pm1\}^I$ 正交的超平面，因为与它们都正交的向量在每个 $\frac1{\sqrt2}(\pm e_i\pm e_j)$ 的两个坐标上绝对值相同，在每个 $\pm e_i$ 的坐标上为零。由连通性，可取 $x,x'\in L_1$ 不在同一射线上而 $p=(x,x')\ne0$。记 $x\otimes W$ 与 $x'\otimes W$ 的坐标集为 $I,I'$。因 $(x\otimes y,x'\otimes y)=p\lVert y\rVert^2$，$x'\otimes W$ 中没有非零向量与 $x\otimes W$ 正交，更没有非零向量的坐标全落在 $I$ 之外。若 $x'\otimes W=\mathbb R^{I'}$，则 $I'\subseteq I$，$\lvert I'\rvert=m$；若它是超平面，则 $\lvert I'\rvert=m+1$，而 $I'\setminus I$ 至多一个元素。所以 $\lvert I\cap I'\rvert\ge m$，两个子空间的交至少 $m-2\ge1$ 维，即有 $x\otimes y=x'\otimes y'\ne0$，$x'$ 与 $x$ 在同一射线上，矛盾。

**三个以上因子。** 设各因子的态各自连成一片，其中至少三组不落在一条射线上。全部乘积生成其实张成的整个单位球面。证明：逐个因子改变可知乘积连成一片，只需证明固定其余因子后，这三组的乘积 $L_1\otimes L_2\otimes L_3$ 已生成无限集。每组含两个在复数上线性无关的态。若某组的实张成不少于 $3$ 维，乘积的实张成就不少于 $2\cdot2\cdot3=12$ 维，有限时只能是 $A_n,B_n,D_n$ 型，对这一组与另两组的乘积用引理即得矛盾。若三组都张成实平面，乘积张成 $8$ 维，对其中一组与另两组的乘积（张成 $4$ 维）用引理，只剩 $E_8$，重叠都在 $\{0,\pm\frac12,\pm1\}$ 中，于是每组生成六个相隔 $60^\circ$ 的向量。记 $t_k<1$ 为第 $k$ 个平面一组标准正交基的复重叠的绝对值。固定第三个因子，前两个因子各取相隔 $60^\circ$ 的两个向量，重叠是 $\frac14\pm\frac34t_1t_2$，两种符号都出现，所以 $t_1t_2=\frac13$；另两对相同。三个因子都取相隔 $60^\circ$ 的向量，重叠为 $\frac18-\frac18(\varepsilon_1\varepsilon_2+\varepsilon_1\varepsilon_3+\varepsilon_2\varepsilon_3)=\pm\frac14$（$\varepsilon_k=\pm1$），矛盾。

**高维因子。** 设 $d_1,d_2\ge2$ 且不全为 $2$，$L_1,L_2$ 各自连成一片，并在实数上张成 $\mathbb C^{d_1},\mathbb C^{d_2}$。乘积的实张成有 $2d_1d_2\ge12$ 维，有限时只能是 $A_n,B_n,D_n$ 型，与引理矛盾，所以生成整个 $S^{2d_1d_2-1}$。

**两个因子的其余有限情形。** 设 $L_1,L_2$ 各自连成一片，都不落在一条射线上，实张成的维数为 $m_1,m_2$。落在射线上的因子只贡献相位，可并入别的因子。

$m_1=m_2=2$ 时乘积张成 $4$ 维。两组态各自生成夹角为 $\pi/r_1$、$\pi/r_2$ 倍数的向量，$r_k\in\{3,4,5\}$，因为 $\cos\frac\pi{r_k}$ 本身也是下面所列的重叠之一；记 $t=t_1t_2<1$。取相邻向量，$\cos\frac\pi{r_1}\cos\frac\pi{r_2}\pm t\sin\frac\pi{r_1}\sin\frac\pi{r_2}$ 都须是秩 $4$ 根系中的重叠，即属于 $0,\pm\frac12,\pm\frac1{\sqrt2},\pm\frac{\sqrt5\pm1}4,\pm1$。解出的有限情形恰有七个：$(r_1,r_2)=(3,3)$ 时 $t=\frac13$（$D_4$）或 $\frac{\sqrt5}3$（$H_4$）；$(3,4)$ 时 $t=\frac1{\sqrt3}$（$F_4$）；$(3,5)$ 时 $t^2=\frac13\pm\frac{2\sqrt5}{15}$（$H_4$）；$(4,4)$ 时 $t=0$（$F_4$）；$(5,5)$ 时 $t=\frac1{\sqrt5}$（$H_4$）。有限性由判据得出，只需用于每个因子取两个相邻向量所得的四个乘积，它们已生成全部。重叠中出现 $\sqrt5$ 的，类型就是 $H_4$；其余三个由作反射数出的向量个数 $24,48,48$ 认出。

某个 $m_k\ge3$ 时，乘积至少张成 $2\max(m_1,m_2)\ge6$ 维，由引理只剩 $E_6,E_7,E_8$，$m_1,m_2\le4$，两组态各自生成 $A_2,A_3,A_4,D_4$ 型根系。记虚部 $q=\operatorname{Im}\langle x,x'\rangle$，$Q=\operatorname{Im}\langle y,y'\rangle$。两对根的重叠都是 $\pm\frac12$ 时，$\frac14\pm qQ$ 属于 $\{0,\pm\frac12,\pm1\}$，所以 $\lvert qQ\rvert$ 为 $\frac14$ 或 $\frac34$；若总是 $\frac34$，两组态都落在射线上。因此可写 $q=\lambda n$，$Q=n'/(4\lambda)$，$n,n'$ 是根格上的整值反对称型，在重叠为 $\pm\frac12$ 的根对上取 $\pm1,\pm3$（$\pm1$ 必出现），在正交的根对上取 $0,\pm2,\pm4$。这样的型在 $A_2,A_3,A_4,D_4$ 上有 $2,38,752,444$ 个。用整数运算枚举全部型对，保留重叠全在 $\{0,\pm\frac12,\pm1\}$ 中、重叠矩阵半正定且秩不小于 $2\max(m_1,m_2)$ 的，剩下恰好六种类型组合：$(A_2,A_3)$ 给 $E_6$，$(A_3,A_3)$ 给 $E_7$，$(A_2,A_4)$、$(A_2,D_4)$、$(A_3,D_4)$、$(D_4,D_4)$ 给 $E_8$。记 $\mu,\nu$ 为 $n,n'$ 相对于实内积的特征值绝对值的最大值。重叠矩阵半正定恰当 $\mu\nu\le4$，这时取 $\lambda=1/\mu$，两组态都由复向量实现。某个 $m_k=2$ 时，秩的条件迫使 $\mu\nu<4$，把 $\lambda$ 略微取小，两组态就都不落在一条射线上；所以六种都出现（计算机辅助的证明）。

**两个因子各取两个态，其中一对不连成一片。** 设第一个因子的两个态 $a_1,b_1$ 满足 $\operatorname{Re}\langle a_1,b_1\rangle=0$、$a_1\ne\pm b_1$（$\langle a_1,b_1\rangle$ 可以是非零纯虚数），第二个因子取任意两个态 $a_2,b_2$。由 $s_{x\otimes y}(x'\otimes y)=s_x(x')\otimes y$，逐个因子地封闭，可知这四个乘积与 $H_1,H_2$ 的全部乘积生成同一个集合，其中 $H_1=\{\pm a_1,\pm b_1\}$ 与 $H_2$ 是两对态各自生成的集合。$a_2=\pm b_2$ 时得到四个向量；$a_2,b_2$ 的夹角不是 $\pi$ 的有理倍数时，$H_2$ 已是整个圆。其余情形把夹角写成既约的 $\pi p/q$（$q\ge2$），$H_2$ 就是 $a_2,b_2$ 的实平面中从 $a_2$ 起夹角为 $\pi/q$ 倍数的 $2q$ 个单位向量。记 $t_1=\lvert\langle a_1,b_1\rangle\rvert$，$t_2$ 为该平面一组单位正交基的复重叠的绝对值，$t=t_1t_2$；乘积之间的重叠是 $\pm\cos\frac{m\pi}q$（第一个因子的态相同或相反）与 $\pm t\sin\frac{m\pi}q$（不同）。生成有限集恰在以下情形：$t=0$，得到 $H_2$ 的两个正交副本；$t=1$，乘积落在一个实平面中，生成 $2\operatorname{lcm}(2,q)$ 个向量；$q=2$ 且 $\arccos t$ 是 $\pi$ 的有理倍数；$q=3$ 且 $t=\frac1{\sqrt3}$（$D_4$）、$\sqrt{\frac23}$（$F_4$）或 $\frac{\sqrt5\pm1}{2\sqrt3}$（$H_4$）；$q=4$ 且 $t=\frac1{\sqrt2}$（$F_4$）；$q=5$ 且 $t\sin\frac\pi5=\frac{\sqrt5-1}4$ 或 $\frac12$（$H_4$）。$q=2$、$0<t<1$ 时，四个乘积是两对互相正交的向量，每对的重叠为 $\pm t$。$q\ge3$、$0<t<1$ 时，乘积连成一片并张成 $4$ 维，有限集只能是秩 $4$ 的根系，所以 $\cos\frac\pi q$ 与每个 $t\sin\frac{m\pi}q$ 都属于上面秩 $4$ 的重叠值。前者给出 $q\le5$；$q=4,5$ 时 $t\sin\frac\pi q$ 与 $t\sin\frac{2\pi}q$ 须同时属于这些值，两者之比是 $2\cos\frac\pi q$；这就只剩所列的 $t$，其余的 $t$ 都生成整个 $S^3$。反过来，$a_1,b_1$ 与 $H_2$ 中两个相邻向量的四个乘积已生成全部；记 $c=\cos\frac\pi q$，$\kappa=t\sin\frac\pi q$，它们的重叠矩阵的特征值是 $1\pm\sqrt{c^2+\kappa^2}$，各出现两次。在所列七种情形中 $2c,2\kappa$ 是代数整数，$c^2+\kappa^2$ 是 $\frac12$、$\frac34$ 或 $\frac{5\pm\sqrt5}8$，它与它的共轭都小于 $1$，所以判据成立。类型这样认出：重叠中出现 $\sqrt5$ 的是 $H_4$。$(q,t)=(3,\frac1{\sqrt3})$ 时，四个乘积的重叠矩阵乘以 $2$ 后元素为整数，行列式为 $4$，生成的向量都是这四个乘积的整系数组合，所以是 $D_4$（$A_4$ 的行列式是 $5$）。其余两种情形有重叠 $\pm\frac1{\sqrt2}$，而四个乘积中每一个都与另一个重叠为 $\pm\frac12$；在 $B_4$ 中有重叠 $\pm\frac12$ 的根都形如 $\frac1{\sqrt2}(\pm e_i\pm e_j)$，它们之间没有重叠 $\pm\frac1{\sqrt2}$，所以是 $F_4$。其他情形中某组态自己不连成一片时（因子更多，或态更多），它的乘积仍可逐片用判据判定，这里没有给出清单。稳定子态的乘积中，极大的有限族在 $N=2$ 时已列在上面；$N=3$ 时恰有 $68175693$ 个，各有 $16$ 至 $288$ 个向量，其中连成一片的恰有 $54$ 个，类型都是 $B_{16}$（计算机辅助的证明，见 [G.17](appendix-g-s17-stabilizer-product-families.md)）。对每个 $N\ge2$，至少有 $\frac13\cdot78^{2^{N-2}}$ 个极大有限族，其中有 $2\cdot3^N$ 个连成一片、类型为 $B_{2^{N+1}}$；极大有限族个数的对数是 $2^N\log N$ 阶，至多再乘一个 $\log\log N$ 阶的因子（`手工推导`，同见 G.17）。$N\ge4$ 的稳定子态，以及其他态的部分乘积，没有极大有限族的清单（`OPEN`）。
