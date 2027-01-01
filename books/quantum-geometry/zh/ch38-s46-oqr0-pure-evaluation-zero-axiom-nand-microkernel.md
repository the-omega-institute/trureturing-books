# 38.46 告别 MM0 公理外壳与子句归结：纯求值零公理 `NAND` 微内核 `OQR-0`、`u64` 六线 64 态并行真值表、`EvalMerge6` 切口合并与 `64-bit`（$2^{192}$ 态）进位暂存加法器等价核验 {#sec-ch38-oqr0-pure-evaluation-zero-axiom-nand-microkernel}

> “彻底拒绝 MM0 的未解释符号公理外壳与子句检查器的硬编码门公理表／归结规则，构建仅凭单枚 `uint64` 六线 64 态并行物理真值表、唯一与非门 `NAND` 与 `Posit[X]` 六线切口合并（`EvalMerge6`）运转的纯求值零公理微内核 `OQR-0`。”

[§38.41](ch38-s41-oqrc-oqr64-engineering-applications-and-three-prototypes.md) 和[§38.44](ch38-s44-spatial-lifting-compiler-translation-validation-and-nc-pcomplete-boundary.md) 分别讨论证明检查与翻译验证，[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md) 给出 `OrthoLisp-64` 的位域求值模型。这里考察另一种受信任计算基（TCB）：能否用机器字表示小切口的布尔真值表，并通过逐切口核验来证明更宽电路的等价性？

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A199**（`TURN-208`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）提出纯求值微内核。题记所说的未解释符号和公理属于具体的 MM0 理论。MM0 检查器依据所提供的理论核验证明。题记所说的门到子句转换属于 CNF 编码器。子句反驳检查器接收生成的 CNF 并验证证书。`OQR-0` 模型把二阶原砖 $\mathcal{B}_2 = (\mathbf{2} \times \mathbf{2})^3$ 六根布尔导线的 $2^6 = 64$ 种输入所对应的真值装入一枚 `u64`。只要采用一种功能完备的整字运算，即二输入与非 $\operatorname{NAND}_{64}(a, b) := \neg(a \mathbin{\&} b)$，并配齐两条无循环微内核指令：无条件保守开槽指令 **`PositNand(a, b)`** 与不超过 `6` 根切口导线的局部物理求值合并指令 **`EvalMerge6(pairs, cut, cone)`**，即可在至多包含六个互异的非常量规范导线类的合法切口上直接求值。模型采用所述布尔电路语义，无需外加领域公理、CNF 编码或归结演算。核验规则是在合法切口上直接比较目标导线的真值表，相同即合并，并在后续切口中按共同代表元复用已证等价。假言推理实例每步用两枚 `NAND` 门求出布尔恒等式。每次切口包含一个非常量类，或在常量情形下为空。针对多达 **`192` 根输入导线、状态空间高达 $2^{192} \approx 6.277 \times 10^{57}$** 的全位宽 **`64-bit` 三操作数进位暂存加法器对比双级行波进位加法器的精确整数恒等式 `(A + B) + C == R + Q_wide`**（扩宽进位保留最高位 $q_{64}$，含顶层双溢出进位共 **`66` 个输出比特**），`OQR-0` 凭借 **`14` 门 `Posit[X]` 二比特进位和辅助桥**沿 **`5` 线滑动切口窗口**（首拍 `3` 线，全程严格 $\le 6$ 线）逐层拉链推进，仅用 **`3,840` 枚 `NAND` 门**与 **`128` 次 `EvalMerge6` 调用**便完成了零公理 100% 确定性等价核验！循本章四小节体例与四层认识论契约，[§38.46.1](#sec-ch38-46-1) 锚定八项零公理冻结声明（`LEAN ✓ · 无公理`），区分 MM0 证明、CNF 编码与证书检查，确立 `u64` 六基位棋盘 $B_0\dots B_5$ 与假言推理的纯求值涌现；[§38.46.2](#sec-ch38-46-2) 汇集十四项通用冻结声明（组级绿色 `LEAN ✓`），严格定义 `OQR-0` 的两条原语（严格无环 `PositNand` 与单次写入防伪 `EvalMerge6`）及 $\operatorname{ctz}(v_u \oplus v_v)$ 精确反例定位机制，并写出两条原语的保真不变量与冲突掩码变体，以影子门构造说明单次写入规则以线性代价模拟冲突掩码规则，进而证明两种规则都与扩展弗雷格系统 `EF` 互相多项式模拟、切口宽度降到 `3` 不损失强度；[§38.46.3](#sec-ch38-46-3) 逐门推演 `64-bit`（`192` 线、$2^{192}$ 态、`66` 输出位）与 `6-bit`（`18` 线、$2^{18} = 262{,}144$ 态）三数加法器 `Posit[X]` 滑动切口等价证明，把同一条拉链用到进位暂存树与阵列乘法器的等价上，对按加法单元给出的华莱士树与达达树乘法器给出计数网证书，对无符号基 4 布斯乘法器给出两段证书，给出时序电路的归纳接口，并给出三代验证内核 TCB 对照总表；[§38.46.4](#sec-ch38-46-4) 汇总微内核模型 $\mathfrak{V}_{\mathrm{OQR\text{-}0}}$、零浮点精确核验账本、开放课题（其他编码与更高基的布斯乘法器及经综合优化的乘法器的自动分解，时序不变量的自动综合，硬件信任根）及四层认识论封账。较长的构造、逐步论证与执行记录集中在[附录 S](appendix-s.md)。

---

## 38.46.1 八项零公理内核锚点、MM0 证明与 CNF 证书与 `u64` 六线 64 态并行真值表上的假言推理涌现 {#sec-ch38-46-1}

我们首先将自应用静态目录逃逸、确定性与停机幂等自动机语义、有理二阶射流三阶幂零、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方与单纯上边缘闭合锚定于本版锁文件中官方声明级公理列表严格为空（`[]`，挂蓝色 **`LEAN ✓ · 无公理`** 徽章）的八项冻结声明：

::: {.theorem #thm-ch38-oqr0-omega-axiom-free-anchors title="劳维尔自应用逃逸包、确定性与停机稳定 FRACTRAN 步进、有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零（零公理组）" lean="D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1"}
在本版锁文件解析出的提交与官方声明公理测量后端下，下列八项声明的官方公理列表均严格为空（`[]`）且同时成立：

1. **劳维尔自应用片段与静态查表逃逸**（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：给定 $f:Y\to Y$ 与目录 $g:A\to A\to Y$，扭转对角线为 $a\mapsto f(g(a,a))$。逃逸等价于这条对角线不在 $g$ 的值域中。若 $f$ 无不动点，则任意这样的目录都无法表示该扭转对角线。另有一个布尔自映射与单元素索引目录的组合不发生逃逸。
2. **确定性单步转移与停机后幂等稳定语义**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任一 FRACTRAN 程序，从同一自然数出发的任意两个合法单步转移结果相同。若从 $n$ 运行 $k$ 步后已停机，则任意再运行 $r$ 步仍得到第 $k$ 步的状态。
3. **有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)）：三槽有理射流满足 $\varepsilon_{\mathrm{jet}}^3 \approx \langle 0,0,0\rangle$ 与 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，指定半步三元组的归一化格拉姆行列式 $\operatorname{detGram3}(\mathtt{Quad4.one},\mathtt{pHalf},\mathtt{qHalf})$ 与 $\frac{1}{4}$ 有理等价，赫维茨晶核单位坐标加倍后的模平方等于 `4`，对取值于满足群律的加法交换群的任意一阶上链 $c$，$d_2(d_1 c)$ 在任意四个顶点上的值为零。
:::

::: proof
第 1 款由对角构造 $a \mapsto f(h(a)(a))$ 导出矛盾；第 2 款对优先级分数列表与停机后步数作归纳；第 3 款逐项核验三槽整系数交叉相乘射流、半步格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方与单纯交错和。完整证明已由 Lean 内核检验。
:::

立足上述零公理内核底线，我们比较公理化证明、CNF 反驳证书检查与单字真值表求值（MM0 与 DRAT/LRAT 机制［Carneiro 2019; Wetzler, Heule & Hunt 2014; Cruz-Filipe et al. 2017］及与非门功能完备性［Sheffer 1913］属 **`文献结果`**；`u64` 六基真值表与假言推理位级核验属 **`手工推导` / `NUM`**；`OQR-0` 纯求值微内核范式属 **`MODEL`**）：

1. **公理化推导与子句反驳的验证接口（`文献结果` + `MODEL`）。**
   - **第一代 · MM0 理论的证明检查**。`.mm0` 规范提供原始符号 `term`、定义 `def`、公理和定理陈述。`.mmb` 检查器依据所给理论查验证明步骤，包括展开定义，以及检查对已声明公理和已获准使用的定理的应用。某份规范可以把 `xor`、`shl` 或 `implies` 选作未解释的原始符号，也可选用卢卡西维茨的三条公理和假言推理来表述命题逻辑。若所给理论的公理与预期语义不符，通过检查的证明仍可能导出在该语义下为假的命题。参见 MM0 规范的[定义替换](https://github.com/digama0/mm0/blob/d2ba6e7d019bdd6134dd89b477becb7fc6e71e43/mm0.md#definition-substitution)和[验证](https://github.com/digama0/mm0/blob/d2ba6e7d019bdd6134dd89b477becb7fc6e71e43/mm0.md#verification)。
   - **第二代 · 子句反驳检查器（`DRAT`／`LRAT`）。** 若输入来自电路，编码器先生成合取范式（CNF），例如为 `z = x XOR y` 生成四条 Tseitin 子句。检查器接收 CNF 和反驳证书，依据反向单位传播（RUP）和归结非对称重言式（RAT）规则核验子句添加，并按证书格式处理删除。LRAT 证书另给出传播和归结所用的提示。检查结果适用于输入 CNF。若要据此得出原电路的结论，还须有编码保持相应性质的依据。参见 [DRAT-trim 的输入格式](https://github.com/marijnheule/drat-trim#syntax-of-input-files)。

2. **单枚 `u64` 即二阶原砖 $\mathcal{B}_2 = (\mathbf{2} \times \mathbf{2})^3$ 的 `6` 线 64 态并行物理真值表（`手工推导` / `NUM`）**：
   回到[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)–[§38.40](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md)的裸 $(2, \cdot^3)$ 代数：二阶原砖 $\mathcal{B}_2 = \mathcal{T}_3(\mathbb{B} \times \mathbb{B})$ 恰好拥有 $3 \times 2 = \mathbf{6}$ 根正交布尔轴，总状态数 $2^6 = \mathbf{64}$ 分毫不差填满一枚原生 `u64` 寄存器！固定两枚常量字 $\mathsf{Const}_0 = \mathtt{0x0000000000000000}$、$\mathsf{Const}_1 = \mathtt{0xFFFFFFFFFFFFFFFF}$ 以及 `6` 枚正交基位棋盘：

   $$
   \begin{aligned}
   B_0 &= \mathtt{0xAAAAAAAAAAAAAAAA}, & B_1 &= \mathtt{0xCCCCCCCCCCCCCCCC}, & B_2 &= \mathtt{0xF0F0F0F0F0F0F0F0}, \\
   B_3 &= \mathtt{0xFF00FF00FF00FF00}, & B_4 &= \mathtt{0xFFFF0000FFFF0000}, & B_5 &= \mathtt{0xFFFFFFFF00000000}.
   \end{aligned} \tag{38.46.1}
   $$

   在任意比特位 $m \in \{0, \dots, 63\}$ 上，纵列 $\bigl((B_0)_m, (B_1)_m, (B_2)_m, (B_3)_m, (B_4)_m, (B_5)_m\bigr) = \bigl((m \gg j) \mathbin{\&} 1\bigr)_{j=0}^5$ 恰好一次性遍历 `6` 根布尔导线的**全部 $64$ 种 `0/1` 真值指派**！微内核无需认识 `XOR`、`ADD`、子句或蕴含符号 $\to$，对每个门执行一次整字与非运算。所用指令序列与延迟取决于具体实现：

   $$
   \operatorname{NAND}_{64}(a,\; b) \;:=\; \neg(a \mathbin{\&} b) \;=\; (a \mathbin{\&} b) \oplus \mathtt{0xFFFFFFFFFFFFFFFF}. \tag{38.46.2}
   $$

::: {.viz src="oqr0-pure-eval-zero-axiom-nand-microkernel-sandbox" preset="u64-six-basis-64state-truth-cube" height="500"}
二阶原砖 $\mathcal{B}_2 = (2 \times 2)^3$ 的 `u64` 六线 64 态并行真值立方体（`OMEGA//OQR-0` · `u64-six-basis-64state-truth-cube`）：六枚正交基位棋盘 $B_0\dots B_5$ 在单枚 `u64` 的 `64` 个比特位上遍历全部 $2^6 = 64$ 种六线布尔输入指派，每枚门仅执行一次整字 `NAND_64`（`NUM` / `MODEL`）。
:::

3. **每步用两枚 `NAND` 门求值的假言推理（`手工推导` / `NUM`）**。
   定义 $\neg w:=\operatorname{NAND}(w,w)$ 与 $(u\to v):=\operatorname{NAND}(u,\operatorname{NAND}(v,v))$。对导线 $U=X$ 或 $U=Q$，若 $\operatorname{repr}(U)$ 与两个常量代表元均不同，则用切口 $[U]$，赋 $\sigma[\operatorname{repr}(U)]=B_0$。若其代表元属于常量类，则用空切口 $[]$，直接读取预置的常量值。
   - **重言式 $P$**。令 $P=\operatorname{NAND}(X,\operatorname{NAND}(X,X))$。当 $X$ 的代表元非常量时，$X$ 和 $\neg X$ 的真值字分别为 $B_0=\mathtt{0xAAAAAAAAAAAAAAAA}$ 和 $\mathtt{0x5555555555555555}$。若 $X$ 属常量类，两字仍逐位互补。第二枚与非门因此给出全一字，将 $P$ 合并入 $\mathsf{Const}_1$ 类。
   - **由 $P$ 与 $P\to Q$ 得出 $Q$**。$P$ 已属 $\mathsf{Const}_1$ 类，因此 $\operatorname{NAND}(P,\operatorname{NAND}(Q,Q))$ 对 $\neg Q$ 的真值字再次取反。$Q$ 的代表元非常量时得到 $B_0$，属于常量类时得到预置的常量字。将 $P\to Q$ 合并入 $Q$ 所属的类。

::: {.viz src="oqr0-pure-eval-zero-axiom-nand-microkernel-sandbox" preset="pure-eval-modus-ponens-emergence" height="500"}
零外加公理的纯求值假言推理涌现（`OMEGA//OQR-0` · `pure-eval-modus-ponens-emergence`）：每阶段以两枚 `NAND` 门在单线非常量切口（或空常量切口）上直接求值，先将重言式 $P$ 并入 $\mathsf{Const}_1$ 类，再将 $P \to Q$ 并入 $Q$ 所属等价类（`NUM` / `MODEL`）。
:::

一次真值表求值与带类型的证明检查各有输入约定。[§38.59.1.1](ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md#ch38-typed-sk) 的三个标注项都擦除为同一棵 $S\,K\,K$ 树，其中两个通过检查且类型不同，第三个被拒绝。类型检查器使用原标注和上下文。 [六态机的停机观察](ch38-s59-reconstructing-traditional-mathematics-on-closed-4096-and-throat42-coinduction.md#ch38-word-network-type-observation)同样无法区分前两个通过检查的类型。

---

## 38.46.2 十四项通用冻结锚点与 `OQR-0` 双原语微内核机制：严格无环 `PositNand`、六线单次写入 `EvalMerge6`、$\operatorname{ctz}$ 反例定位、冲突掩码变体与扩展弗雷格强度 {#sec-ch38-46-2}

为支撑有界步精确商余机、递归页表自映射路由、事后全表拷贝非预期失效、齐肯多夫无相邻 `1` 判据与黄金线程单射、四元数 `FRACTRAN` 非对易顺序分离、$2\times 2$ 行列式乘性、完备记录未读捏合幂等与相干质量剥离、沃尔什八通道崔矩阵、相容置换不动槽平方律、凯莱单位圆与读出商拓扑分解，我们汇集本版锁文件所钉十四项通用冻结声明（挂**组级**绿色 **`LEAN ✓`** 徽章，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch38-oqr0-divider-pinching-anchors title="物理二进制除法器、递归页表遍历与事后查表失效；齐肯多夫自动机、实线程单射与四元数 FRACTRAN 顺序分离；行列式乘性、有限记录捏合幂等、未读正交投影与相干质量；及沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解" lean="D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure,D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes,D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
依据本版 `trureturing.lock.json` 所记录的冻结声明签名，下列按四个主题编排的十四项数学定理在其显式假设下同时成立：

1. **物理二进制商余机、递归自映射页表遍历与静态查表非预期失效**（[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)）：对满足 $a < 2^w$、$0 < d$、$d < 2^w$ 的自然数 $w,a,d$，从 `some (divInitialCfg (fixedBits w a).reverse (fixedBits (w + 1) d) (fixedBits (w + 1) 0))` 出发，迭代 `fun o : Option divMachine.Cfg => o.bind divMachine.step` 恰好 `divPositiveRunTime w` 次，得到 `some (divDoneCfg true (fixedBits (w + 1) d) (fixedBits (w + 1) (a % d)) (fixedBits w (a / d)))`，其中编码了余数和商。若 `lookup root selfSlot = root`、`lookup root i = leaf` 且 `lookup leaf j = data`，则从 `root` 出发，`pageWalk` 沿 `[i,j]` 到达 `data`、沿 `[selfSlot,i]` 到达 `leaf`，沿任意有限次重复的 `selfSlot` 回到 `root`。对有限且相等可判定的索引集，若比较器的逐点自损失为零且承诺的依赖集合包含全部记录，则表拷贝的事后损失为零，且该承诺在每个索引处都违反非预期性。零损失不足以推出表拷贝对每个自然数值收益函数都有正的事前收益。
2. **齐肯多夫无相邻 `1` 合法性、黄金实线程单射与四元数 `FRACTRAN` 顺序分离**（[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)、[`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective)、[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)）：二进制齐肯多夫基自动机求值返回一个状态当且仅当输入字没有两个相邻的 `1`。`zeckendorfRealThread` 为单射。反序四元数字 `psiXY` 与 `psiYX` 的模方都等于 `unwindDenominator` 的平方。在该分母下，`gateUnwindY` 将 `psiXY` 转移到 `psiX`，在 `psiYX` 上则未启用。
3. **行列式乘性同态、有限记录捏合幂等、未读正交投影与副对角相干质量**（[`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)）：整数 $2\times 2$ 矩阵的行列式保持乘法。对有限维复矩阵上的有限完备正交投影族，未读捏合是幂等、自伴的希尔伯特—施密特正交投影，其像恰为满足 $P_i X P_j=0$（$i\ne j$）的矩阵。每个 $X$ 分解为捏合部分与正交残差，两者的平方范数之和等于 $X$ 的平方范数。在计算基下对单比特进行捏合时，丢弃部分的平方范数等于同一基下两个副对角矩阵元的模方之和。
4. **沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解**（[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)、[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：八维计算基接沃尔什基捏合将 $X$ 映为 $\operatorname{tr}(X)\mathbf I_8/8$，其崔矩阵为 $\mathbf I_{64}/8$，秩为 $64$。全部 $64$ 个分支算子非零、两两希尔伯特—施密特正交，平方范数均为 $1/8$。对有限且相等可判定的标签集，若标签置换 $\sigma$ 与有序对置换 $\pi$ 满足 `Compatible π σ`（对每个 $(i,j)$，$\pi(i,j)$ 为 $(\sigma(i),\sigma(j))$ 或其反序），且 $\pi^3=\mathrm{id}$，则 $\pi$ 的不动有序对数等于 $\sigma$ 的不动标签数的平方。对整数对 $(p,q)\ne(0,0)$，有理凯莱坐标的平方和等于 $1$。设 $X$ 非空，且读出与目标概念同以 $X$ 为定义域。目标可经读出分解（存在从读出的陪域到目标类型的恢复函数）当且仅当它从读出的划分拓扑到离散目标空间连续。
:::

::: proof
第 1 款由移位减法不变量、自槽深度归纳与非预期见证证出；第 2 款由齐肯多夫自动机、黄金间隔与四元数整除门导出；第 3 款展开 $2\times 2$ 行列式与投影迹恒等式；第 4 款由平坦沃尔什基、相容性与 $\pi^3=\mathrm{id}$ 下的不动有序对刻画、二平方恒等式与商拓扑原像证毕。完整证明由 Lean 内核检验。
:::

整座 `OQR-0` 微内核仅维护一张只增不删的有向无环导线表 $\mathcal{W}$（导线 `0` 固定为 $\mathsf{Const}_0$，导线 `1` 固定为 $\mathsf{Const}_1$，导线 `2..N+1` 为原始输入线）与一张并查集等价代表元表 $\operatorname{repr}[w]$（初始 $\operatorname{repr}[w] = w$），对外仅暴露**两条确定性状态转移原语**（有向无环真值保守性证明与反例位提取属 **`手工推导` / `NUM`**；并查集［Tarjan 1975］与与门反相图（AIG）局部切口扫掠［N. Eén, *Cut Sweeping*, Cadence 技术报告 CDNL-TR-2007-0510, 2007］属 **`文献结果`**；`OQR-0` 零公理微内核定义属 **`MODEL`**）：

1. **原语一 · `PositNand(a, b) -> w_new`（严格无环的 `[设 X]` 保守导线延伸）**：
   - **前置铁律**：必须满足严格拓扑偏序 $a < w_{\mathrm{new}}$ 且 $b < w_{\mathrm{new}}$，从物理结构上杜绝类似 $x = \neg x$ 的自指死锁环路；
   - **保守性**：追加新门节点 $w_{\mathrm{new}} := \operatorname{NAND}(a, b)$ 并置 $\operatorname{repr}[w_{\mathrm{new}}] = w_{\mathrm{new}}$。无论是待验证的主电路门，还是外部求解器为了架桥而发明的任意复杂 **`[设 X]` 辅助引理导线**，在内核眼中都只是对既有导线的一步确定性布尔组合函数命名——**`PositNand` 永远不可能改变任何既有原始输入输出之间的真值关系（100% 语义保守扩域）**！

2. **原语二 · `EvalMerge6(pairs, cut, cone)`（不超过 6 根切口导线的单次写入物理求值与等价类合并）**：
   给定待合并目标对列表 $\mathcal{P} = [(u_1, v_1), \dots, (u_m, v_m)]$、局部切口导线表 $\mathcal{C} = [c_0, \dots, c_{k-1}]$ 与拓扑有序局部求值锥 $\mathcal{G} = [g_1, \dots, g_s]$，内核依序执行四步铁面核验：
   - **六线容量门禁**：核查 $k = \lvert\mathcal{C}\rvert \le \mathbf{6}$ 且各 $\operatorname{repr}(c_j)$ 两两互异（以及不与 $\operatorname{repr}(0), \operatorname{repr}(1)$ 冲突），凡超过 `6` 根切口导线的请求一律当场拒绝；
   - **正交基棋盘播种**：建立局部单次写入求值表 $\sigma$，预置 $\sigma[\operatorname{repr}(0)] = \mathtt{0x0}$、$\sigma[\operatorname{repr}(1)] = \mathtt{0xFFFFFFFFFFFFFFFF}$，并对 $j = 0,\dots,k-1$ 播种 $\sigma[\operatorname{repr}(c_j)] = B_j$；
   - **防伪造单次写入锥求值**：按序遍历 $g_r = \operatorname{NAND}(a_r, b_r) \in \mathcal{G}$，要求输入代表元 $\operatorname{repr}(a_r), \operatorname{repr}(b_r)$ 均已在 $\sigma$ 中就绪，算出物理真值字 $w_r := \neg\bigl(\sigma[\operatorname{repr}(a_r)] \mathbin{\&} \sigma[\operatorname{repr}(b_r)]\bigr)$；若代表类 $R_r = \operatorname{repr}(g_r)$ 尚未赋值则写入 $\sigma[R_r] \leftarrow w_r$，若已赋值（例如同一等价类经先前证明已有另一条导线在切口或前序门中获值）则**强制核验 $\sigma[R_r] = w_r$**（防止非法覆盖伪造已合并等价类的真值）；
   - **位级全等裁决与 $\operatorname{ctz}$ 精确反例吐出**：对每对 $(u, v) \in \mathcal{P}$ 读取 $v_u = \sigma[\operatorname{repr}(u)]$ 与 $v_v = \sigma[\operatorname{repr}(v)]$（二者均须已在 $\sigma$ 中就绪，否则拒绝），计算异或残差 $\Delta = v_u \oplus v_v$：
     * 若 $\Delta = \mathtt{0x0000000000000000}$（`64/64` 个真值表槽位逐比特全等），内核正式执行 $\operatorname{union}(u, v)$ 将二者焊入同一代表元——**由布尔函数复合的单值替换性，此前已合并的等价导线在后续切口中可直接作为单一共享切口线使用！**
     * 若 $\Delta \neq \mathtt{0}$，内核立即拒绝合并，并取 $m^\star = \operatorname{ctz}(\Delta) \in \{0,\dots,63\}$，其中 $\operatorname{ctz}(\Delta)$ 为非零残差 $\Delta$ 的最低置位从 $0$ 起算的位编号。由此**取得编号最小的切口反例指派** $\bigl((m^\star \gg j)\mathbin{\&} 1\bigr)_{j=0}^{k-1}$！例如在 2 线切口 $[c_0, c_1]$ 上误判 $\operatorname{OR}(c_0, c_1) \stackrel{?}{=} \operatorname{XOR}(c_0, c_1)$ 时，$\sigma[\operatorname{OR}] = \mathtt{0xEEEEEEEEEEEEEEEE}$ 而 $\sigma[\operatorname{XOR}] = \mathtt{0x6666666666666666}$，残差 $\Delta = \mathtt{0x8888888888888888}$ 的最低置位恰为 **第 $m^\star = \mathbf{3}$ 位（二进制 `0b11`）**，当场指认反例 $(c_0, c_1) = (1, 1)$（$1 \lor 1 = 1 \neq 0 = 1 \oplus 1$）！ 只有原始输入能够诱导该切口指派时，它才是整个电路的反例。

::: {.viz src="oqr0-pure-eval-zero-axiom-nand-microkernel-sandbox" preset="evalmerge6-ctz3-counterexample-hunter" height="500"}
`EvalMerge6` 六线切口门禁与 $\operatorname{ctz}$ 反例定位（`OMEGA//OQR-0` · `evalmerge6-ctz3-counterexample-hunter`）：在至多含六个互异非常量规范导线类的合法切口上执行单次写入求值；误判 $\operatorname{OR}(c_0, c_1) \stackrel{?}{=} \operatorname{XOR}(c_0, c_1)$ 时由 $\operatorname{ctz}(\mathtt{0x8888888888888888}) = 3$ 定位切口反例 $(c_0, c_1) = (1, 1)$（`NUM` / `MODEL`）。
:::

两条原语为何保真，可以归结为一条不变量（`手工推导`）。任取一组原始输入赋值 $e$，记 $\operatorname{val}_e(w)$ 为导线 $w$ 在 $e$ 下的真值，并把切口各线的真值拼成槽位号 $m(e) := \sum_{j<k} 2^j \operatorname{val}_e(c_j)$。对调用序列归纳可知：同一代表类中的导线在每组 $e$ 下真值相同，且锥求值的每一步之后，求值表中每个已赋值的类 $R$ 都满足

$$
\bigl(\sigma[R]\bigr)_{m(e)} \;=\; \operatorname{val}_e(R).
$$

播种时 $(B_j)_m = (m \gg j) \mathbin{\&} 1$ 管住切口线，两枚常量字管住常量类；整字与非在每个槽位上就是一位与非，管住锥内各门；单次写入核验通过时不改写 $\sigma$。裁决 $\Delta = \mathtt{0}$ 在槽位 $m(e)$ 上读出 $\operatorname{val}_e(u) = \operatorname{val}_e(v)$，而 $e$ 是任取的。因此**每一次成功的合并都对全部原始输入成立**，不论切口上的 $2^k$ 种指派是否都能由输入实现。

同一条不变量也说明单次写入核验拒绝的是什么。若某门算出的 $w_r$ 与其代表类已持有的字在槽位 $m$ 上不同，则该槽位对应的切口指派不能由任何原始输入实现（逻辑综合中称这类取值组合为可满足性无关项，参见［Plaza et al. 2007］的引言）；切口的 $2^k$ 种指派都可实现时，核验从不失败。反过来，实现不了的槽位确实会让核验拒绝一条结论为真的调用，并且与合并的先后有关（`手工推导`）。沿用[§38.46.1](#sec-ch38-46-1)的记号，令 $I := \operatorname{NAND}(P, \operatorname{NAND}(Q, Q))$ 即 $P \to Q$，取 $Q = \operatorname{NAND}(Y, \operatorname{NAND}(Y, Y))$ 为另一根输入 $Y$ 上的重言式，并设 $P$ 已在切口 $[X]$ 上并入 $\mathsf{Const}_1$ 类。

- **先连后证**。先调用切口 $[Q]$、锥 $[\neg Q, I]$、目标对 $(I, Q)$：$I$ 算出 $B_0$，与 $Q$ 的真值字相同，$I$ 并入 $Q$ 所属的类，这正是 §38.46.1 的次序。再在二线切口 $[X, Y]$ 上把 $I$ 并入 $\mathsf{Const}_1$ 类，$Q$ 随之并入。
- **先证后连**。把两步对调：先在切口 $[X, Y]$ 上把 $I$ 并入 $\mathsf{Const}_1$ 类，再发出同一条切口 $[Q]$ 的调用。此时 $I$ 仍算出 $B_0$，而它所在的类已持有全一字，核验失败，调用被拒绝。两字相异的是 $Q = 0$ 的 `32` 个槽位；$Q$ 恒为真，这些槽位无从实现。

同样两条调用，一种次序全部通过，另一种在第二步被拒。单次写入规则下，多合并一对真等价可能使原本通过的调用被拒，证书中调用的先后因此是证明的一部分。同余也受此影响：在“先证后连”的状态下新设 $K := \operatorname{NAND}(\mathsf{Const}_1, \neg Q)$，它与 $I$ 的两个输入逐类相同，但以 $[\neg Q]$ 为切口、锥 $[K, I]$、目标对 $(K, I)$ 的调用同样被拒绝。

这提示一种更宽松而同样保真的核验方式，记作**冲突掩码变体**（`手工推导` / `MODEL`）：核验不一致时不拒绝，保留 $\sigma[R_r]$ 的原值继续求值，并把相异的位记入掩码 $d \leftarrow d \lor (\sigma[R_r] \oplus w_r)$（逐位或，初值 $d = \mathtt{0}$）；裁决改为 $\Delta \mathbin{\&} \neg d = \mathtt{0}$ 时合并，否则以 $\operatorname{ctz}(\Delta \mathbin{\&} \neg d)$ 定位切口反例。它有三条性质：

1. **保真**。上述不变量照旧成立，并给出 $d$ 的第 $m(e)$ 位恒为 $0$，所以掩码之外的比较已覆盖全部原始输入。
2. **不弱于单次写入**。没有冲突时 $d = \mathtt{0}$，两种规则逐步相同；上例“先证后连”的次序在此被接受（$d = \mathtt{0x5555555555555555}$），$Q$ 并入 $\mathsf{Const}_1$ 类。
3. **单调**。一条被接受的调用，在此后又合并了任意多对等价类的状态下重发，只需先去掉切口中因新合并而重合或落入常量类的线，仍被接受。理由是：新调用中掩码之外的每个槽位都给出一组与锥内各门相容的真值；按旧切口各线的取值把它读成旧调用的一个槽位，旧求值在该槽位上逐步与这组真值一致，所以该槽位也在旧掩码之外，目标对在其上相等。

冲突掩码的裁决还可以说得更确切：它恰好给出这次调用查看过的局部数据所能推出的全部结论（`手工推导`）。设一条调用通过了门禁并走完了锥。给被触及的各类（两个常量类、切口各线所在的类与锥内各门所在的类）各指定一个真值，称这样的指派 $\beta$ 是**相容的**，如果它给两个常量类分别取 $0$ 与 $1$，并且对锥内每一门 $g_r = \operatorname{NAND}(a_r, b_r)$ 都有 $\beta(R_r) = \operatorname{NAND}\bigl(\beta(\operatorname{repr}(a_r)),\, \beta(\operatorname{repr}(b_r))\bigr)$。相容指派与掩码之外的槽位一一对应：槽位 $m < 2^k$ 在掩码之外（$d$ 的第 $m$ 位为 $0$）时，它对应 $\beta_m(R) := (\sigma[R])_m$。一方面，在这样的槽位上，每一门算出的位都与其所在类持有的位相同，所以 $\beta_m$ 相容。另一方面，相容的 $\beta$ 在切口各线上的取值拼出一个槽位 $m$，沿锥归纳即得 $\beta = \beta_m$，并且没有一次核验在该槽位上相异，即 $m$ 在掩码之外。于是对被触及的任意两类 $U, V$，

$$
\bigl(\sigma[U] \oplus \sigma[V]\bigr) \mathbin{\&} \neg d = \mathtt{0}
\quad\Longleftrightarrow\quad
\text{每个相容指派 } \beta \text{ 都满足 } \beta(U) = \beta(V).
$$

右边说的是：$U$ 与 $V$ 相等，是锥内各门的定义方程连同已有的类合并的命题逻辑推论。被冲突掩码拒绝的一对，必有一个相容指派把二者分开，单凭这次调用查看的门与类无从断定它们相等。单次写入规则则只在全部 $2^k$ 个槽位都相容时才作裁决。

单次调用上冲突掩码更强，整份证书上却不然（`手工推导`）：**从全体导线各自成类的初始状态出发，冲突掩码证书得到的每一次合并，单次写入证书都能得到：每条带冲突的调用换成至多 $3 + 2c + 2p$ 条，另加每个门一次影子调用；新增的门数是各调用的冲突次数 $c$ 与目标对数 $p$ 之和的线性函数，系数只依赖切口宽度的上限。** 办法是趁每个门独自成类时为它留一份副本（**影子门**），再把每条带冲突的调用换成若干条无冲突的单次写入调用。构造与逐步论证见[附录 S.1](appendix-s.md#sec-appendix-s-1)，那里也记录了改写在 `19` 份证书上的执行（`NUM`）。

有了这两点，`OQR-0` 作为证明系统的强度可以定位（`手工推导`；所引证明复杂性结论属 `文献结果`，未在本书形式化）。把公式按 $\neg A := \operatorname{NAND}(A, A)$、$A \to B := \operatorname{NAND}(A, \neg B)$ 设成导线，一份证书就是设门与调用的一张列表，它证明公式为重言式，如果公式的顶线在末态中落入 $\mathsf{Const}_1$ 类。在这个意义下，**两种规则下的 `OQR-0` 都与[§38.29](ch38-s29-p-vs-np-quotient-homomorphism-3sat-moat-and-three-tier-ladder.md) 的扩展弗雷格系统 `EF` 互相多项式模拟**。取以 $\neg$、$\to$ 为联结词、三条公理模式（各含至多三个元变元）与假言推理一条规则的弗雷格系统；换成别的联结词与公理组，扩展弗雷格系统之间互相多项式模拟，最短证明的长度只差多项式倍［Reckhow 1976；Cook & Reckhow 1979，定理 4.5］。三个方向是：`EF` 的每一行在冲突掩码规则下只花一次调用；冲突掩码到单次写入即上面的影子门构造；反过来为每根导线引入扩展变元，按切口变元的取值分情形逐门导出，全部行数是证书规模的多项式。构造与逐步论证见[附录 S.2](appendix-s.md#sec-appendix-s-2)。

这与“扩展弗雷格系统本质上是在电路上运作的弗雷格系统”这一熟知事实一致：电路弗雷格系统与 `EF` 多项式等价［Jeřábek 2004，引理 2.4、2.5］。由 `EF` 证明得到一条每步只改动局部、可用真值表核对的等价电路链，已见于［Jain & Jin 2022，引理 1］与［Krajíček 2026，定理 3.3］。这里给出反方向的显式构造，并说明单次写入与固定宽度的切口都不损失强度。由此有三条推论。

1. **切口宽度的门槛是 3。** 上面的模拟只用到至多三线的公理实例与单线的假言推理，影子门构造各步的切口不超过原调用的宽度与 `2` 之中较大者，所以把宽度上限从 `6` 降到 `3`，系统仍与 `EF` 多项式等价。降到 `2` 则不再完备（`手工推导`）：把三根输入线上分配律的两侧 $x \wedge (y \vee z)$ 与 $(x \wedge y) \vee (x \wedge z)$ 按 $p \wedge q := \neg\operatorname{NAND}(p, q)$、$p \vee q := \operatorname{NAND}(\neg p, \neg q)$ 各设成网表，则无论追加多少门，两种规则下这两根输出线都不会同类。反例是法诺平面上一个 `16` 元的与非代数：二线切口上的合并在其中都保值，分配律的两侧却取值不同，所以分配律这条重言式在二线切口下没有证书。构造与逐步论证见[附录 S.3](appendix-s.md#sec-appendix-s-3)。
2. **短证明都有短证书，下界同样难。** 凡有多项式长度 `EF` 证明的重言式族，都有多项式规模的 `OQR-0` 证书；对显式重言式族证明 `OQR-0` 证书规模的超多项式下界，等价于证明 `EF` 的同类下界，后者是 [@prob-ch38-ef-proof-automatability-and-unrelativized-separation] 第 1 款的开放问题。
3. **没有通用的高效架桥算法。** 上述互译都可在多项式时间内算出。所以若有算法对一切实例都能在公式长度与最短证书规模之和的多项式时间内找出 `OQR-0` 证书，`EF` 也可自动寻证。按［Krajíček & Pudlák 1998］与［Bonet, Pitassi & Raz 2000，定理 1.1］，除非 RSA 可被多项式规模电路攻破，这不可能。针对特定电路族的专用流程不受此限，[@prob-ch38-oqr0-wide-cutset-multiplier-and-hardware-tcb] 第 1 款问的正是乘法器这一族。

互相模拟给出的是多项式关系；下面是一个不经该模拟、调用数可以数出的例子。鸽巢原理（$n + 1$ 只鸽放不进 $n$ 个巢）的归结反驳有 $2^{\Omega(n)}$ 指数下界［Haken 1985］，扩展弗雷格系统中却有多项式规模的证明［Cook & Reckhow 1979］（均为 `文献结果`）。[附录 S.2](appendix-s.md#sec-appendix-s-2) 把后一个归纳直接写成证书：在冲突掩码规则下用 $n(n^3 + 6n^2 + 7n + 10)/8$ 次调用、切口至多六线，把全部子句的与链 $\Phi_n$ 并入 $\mathsf{Const}_0$（`手工推导`）；$n = 2, \dots, 16$ 与 $n = 24, 32, 48, 64$ 逐条执行通过，$n = 64$ 时为 `2,297,424` 次调用（`NUM`）。证书用到的两样东西正是归结没有的：逐层新设的门 $q^{k-1}$（扩展规则），以及以 $\Phi_n$ 为前提、靠掩码使用的条件事实。

回到第 1 条推论。那里的反例有 `16` 个元素。任取其中两个，布尔代数的规则样样成立；取三个，就可能失效。**这样的代数还能更小吗？`16` 元的又有多少种？**

::: {.remark #rem-ch38-near-boolean-least-size title="任意两个元素都生成布尔代数、整体却不布尔的代数：最少 16 个元素，16 元的恰有 140 种（手工推导）"}
**手工推导。** 设集合 $A$ 带有两个常量 $0, 1$ 与一个二元运算 $\mid$，记 $x' := x \mid x$，$x \wedge y := (x \mid y)'$，$x \vee y := x' \mid y'$。若 $A$ 是以 $0, 1$ 为最小元与最大元的布尔代数，而 $\mid$ 就是其中的与非，则称 $A$ **布尔**（$0 = 1$ 的单元素代数也算）。若 $A$ 的任意两个元素连同 $0, 1$ 经 $\mid$ 生成的子代数都布尔，则称 $A$ **近布尔**。

1. **两个变元管得住什么。** $A$ 近布尔，当且仅当二值逻辑中至多含两个变元的恒等式在 $A$ 中全部成立。对近布尔的 $A$，以下三条等价：$A$ 布尔；分配律 $x \wedge (y \vee z) = (x \wedge y) \vee (x \wedge z)$ 在 $A$ 中成立；结合律 $x \wedge (y \wedge z) = (x \wedge y) \wedge z$ 在 $A$ 中成立。
2. **最小的例子。** 不足 $16$ 个元素的近布尔代数都布尔。$16$ 元近布尔而不布尔的代数，恰好都这样得到：法诺平面的每个点 $P$ 给出一对互补元素 $P^+, P^-$；对每条直线 $\{P, Q, R\}$，从三对里各任意选一个元素，作为 `8` 元布尔代数 $\{0, 1, P^\pm, Q^\pm, R^\pm\}$ 的原子（极小的非零元素，即比它小的只有 $0$）；两个不同点上的元素在过这两点的直线的代数里运算，其余的 $x \mid y$ 在四元布尔代数 $\{0, 1, P^+, P^-\}$ 里计算。同构的算作一种，共有 $140$ 种。
3. **$M$ 的位置。** [附录 S.3](appendix-s.md#sec-appendix-s-3) 的 $M$ 是这样的一种：在每个点上，过它的三条直线选的都是同一个元素。它也是其中唯一有 $168$ 个自同构的一种。$M$ 没有真值指派：不存在映射 $h \colon M \to \{0, 1\}$ 满足 $h(0) = 0$、$h(1) = 1$ 与 $h(x \mid y) = 1 - h(x)h(y)$。
:::

关键在数点。$0 = 1$ 时 $A$ 只有一个元素，以下设 $0 \neq 1$。除 $0, 1$ 外，近布尔代数的元素按 $\{x, x'\}$ 成对，每一对叫一个点。两个不同的点生成的布尔代数已含 $6$ 个元素；它的元素个数是 $2$ 的幂，又因两个变元的真值函数只有 $16$ 个而不超过 $16$，所以是 $8$ 或 $16$。$A$ 不超过 $16$ 个元素时，若有两点生成 $16$ 个，$A$ 就是这个布尔代数。否则每两点恰好确定第三点，全部 $v$ 个点排成任意两点恰在一条三点直线上的构形。$v \le 7$ 时只可能 $v = 0, 1, 3, 7$：前三种给出 $2$、$4$、$8$ 元布尔代数，最后一种只能是法诺平面，元素数是 $2 \times 7 + 2 = 16$。

拿 $M$ 手算。照附录 S.3 的写法，它的元素是 $0$、$1$、七个点 $p_1, \dots, p_7$ 与各点的补，直线的下标取 $123, 145, 167, 246, 257, 347, 356$。令 $x = p_1$，$y = p_2'$，$z = p_4'$。先算后两个，$p_2' \wedge p_4' = p_6$，再得 $p_1 \wedge p_6 = 0$；先算前两个，$p_1 \wedge p_2' = p_1$，再得 $p_1 \wedge p_4' = p_1$。同一串 $\wedge$ 换个括号，值从 $0$ 变成 $p_1$，所以二线切口连三根输入线上 $\wedge$ 的结合律也证不出；换成三线切口 $[x, y, z]$，一次调用就够。$M$ 没有真值指派也只需数一遍：若有，每条直线 $\{a, b, c\}$ 上恰有一个点取 $1$，因为 $a \wedge b = a \wedge c = b \wedge c = 0$，而 $a \vee b \vee c = 1$。设取 $1$ 的点共 $k$ 个，每点在三条直线上，于是 $3k = 7$，不可能。

由此可见附录 S.3 的反例已经最小。要用一个代数说明二线切口不够，就得让二线切口上的合并在其中都保值，却有某条二值逻辑的恒等式（例如分配律）失效。前一要求使它满足全部二元恒等式，按第 1 款它近布尔而不布尔，至少有 $16$ 个元素；反过来，$140$ 种里的每一种都能代替 $M$，分配律与结合律在其中都失效。这里分类的是反例代数；至于给定宽度的切口能证出哪些等式，也由变元个数决定：对每个 $k \ge 2$ 与任一规则，从初始状态出发、允许添门、切口至多 $k$ 根线的证书能把两根导线并入同一类，当且仅当它们的项在二值逻辑中至多含 $k$ 个变元的恒等式全部成立的每个代数里相等（`手工推导`，见[附录 S.3](appendix-s.md#sec-appendix-s-3)）。按第 1 款，$k = 2$ 时这些代数就是近布尔代数；分配律只含三个变元，故 $k \ge 3$ 时就是布尔代数。$k = 1$ 时只剩从并类推出相等这一个方向：两份相同的门 $\operatorname{NAND}(x, y)$ 始终进不了同一类。$M$ 也不是量子测量的模型：若各元素都是投影且 $x \mid y = 1 - xy$，它们就两两对易，合起来生成布尔代数，而 $M$ 不布尔。近布尔而不布尔的代数至少有 `16` 个元素，这一点已写在［Quackenbush 1974］的摘要里；布尔代数不能只用两个变元写出公理，见［Diamond & McKinsey 1947］（`文献结果`）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/2bbf3109c74996b21b2f95b14e3314dcc623ba62/experiments/quantum-geometry/ch38-structure-theorems/near-boolean-algebras-of-least-size.md)

---

## 38.46.3 跨越 $2^{192}$ 状态深渊：`64-bit`（`192` 线、`66` 输出位）三数加法器 `(A + B) + C == R + Q_wide` 的 `14` 门 `Posit[X]` 五线滑窗核验、乘法器计数网证书、时序归纳接口与三代 TCB 总表 {#sec-ch38-46-3}

单枚 `u64` 每次只能直接求值 `6` 根切口导线（$2^6 = 64$ 态），`OQR-0` 如何零公理证明包含数百根输入导线的工业级算术电路等价？答案正是 **[§38.30](ch38-s30-act-of-positing-x-klein-throat-generic-slot-and-conservative-bridge.md) `[设 X]` 架构桥配 `EvalMerge6` 滑动切口拉链**！我们逐门核验扩宽的整数恒等式，其低字长投影给出[§38.44.2](ch38-s44-spatial-lifting-compiler-translation-validation-and-nc-pcomplete-boundary.md#sec-ch38-44-2)的算术下降。两路电路比较**全位宽 `64-bit` 三操作数双级行波进位加法器 `LHS = (A + B) + C` 与进位暂存后接单级行波加法器 `RHS = R + Q_wide` 的精确整数全等**，保留完整位宽的读出（`手工推导` / `NUM`）。第 4 款把同一条拉链推广到乘法器，并对按加法单元给出的华莱士树与达达树乘法器给出计数网证书；第 5 款把它用到时序电路的归纳证明上。

1. **问题规模与直接穷举的不可能性（`192` 根输入线、$2^{192} \approx 6.277 \times 10^{57}$ 态、`66` 根精确输出线）**：
   设 $W\in\{6,64\}$，输入为任意三组 $W$ 位无符号导线向量 $A = (a_0,\dots,a_{W-1})$、$B = (b_0,\dots,b_{W-1})$、$C = (c_0,\dots,c_{W-1})$，在整数表达式中取各向量的无符号整数值。$W=64$ 时共 $3W = \mathbf{192}$ 根原始输入线，连同 `2` 根常量线，三数之和 $A + B + C \in [0, 3(2^{64}-1)]$ 占据 **`66` 个精确二进制输出位**（低 `64` 位和 `sum[0..63]` 外加顶层 `2` 位溢出进位 `top[0..1]`）。对 $0\le i<W$ 定义 $r_i=a_i\oplus b_i\oplus c_i$ 与 $q_{i+1}=\operatorname{maj}(a_i,b_i,c_i)$，令 $q_0=0$。无符号 $W$ 位余和 $R=\sum_{i=0}^{W-1}2^i r_i$ 与扩宽至 $(W+1)$ 位的进位 $Q_{\mathrm{wide}}=\sum_{j=1}^{W}2^j q_j$ 对每组上述输入均满足精确整数恒等式 $A+B+C=R+Q_{\mathrm{wide}}$，以 $W+2$ 位输出。该恒等式由逐位整数恒等式 $a_i+b_i+c_i=r_i+2q_{i+1}$ 加权求和得到。

   $W=64$ 时，$Q_{\mathrm{wide}}$ 保留权重为 $2^{64}$ 的最高位 $q_{64}$。式（38.44.2）的编译器进位字为 $Q=Q_{\mathrm{wide}}\bmod 2^{64}$。将扩宽的恒等式投影至低 $64$ 位，得到 $(A+B+C)\bmod 2^{64}=(R+Q_{\mathrm{wide}})\bmod 2^{64}=(R+Q)\bmod 2^{64}$，即编译器的模字长结果。以下纯 `NAND` 门网表的行波进位初值为 $c_{1,0}=c_{2,0}=c_{3,0}=0$。
   - 标准**半加器 `HalfAdder(x, y) -> (s, c)`** 精确耗费 **`5` 枚 `NAND` 门**（令 $n = \operatorname{NAND}(x, y)$，则 $s = \operatorname{NAND}(\operatorname{NAND}(x, n), \operatorname{NAND}(y, n))$ 占 $4$ 门，进位 $c = \operatorname{NAND}(n, n)$ 复用 $n$ 仅增 $1$ 门）；
   - 标准**全加器 `FullAdder(x, y, z) -> (s, c)`** 精确耗费 **`9` 枚 `NAND` 门**（两级异或各占 $4$ 门得中间与非线 $n_1 = \operatorname{NAND}(x, y)$、$n_2 = \operatorname{NAND}(s_1, z)$，总进位 $c = \operatorname{NAND}(n_1, n_2)$ 仅增 $1$ 门，$4 + 4 + 1 = 9$）；
   - **左路 `LHS = (A + B) + C`**：第 $i$ 位切片含第一级全加器 `FA1(a_i, b_i, c1_i) -> (s1_i, c1_{i+1})`（`9` 门）、第二级全加器 `FA2(s1_i, c_i, c2_i) -> (lhs_i, c2_{i+1})`（`9` 门）以及二比特进位读出半加器 `HA_L(c1_{i+1}, c2_{i+1}) -> (lx_{i+1}, la_{i+1})`（`5` 门），每片共 $9 + 9 + 5 = \mathbf{23}$ 门；
   - **右路 `RHS = R + Q_wide`**：第 $i$ 位切片先以进位暂存全加器 `FA3(a_i, b_i, c_i) -> (r_i, q_{i+1})`（`9` 门）免进位链压出本位余和 $r_i$ 与移位进位商 $q_{i+1}$，再经归约全加器 `FA4(r_i, q_i, c3_i) -> (rhs_i, c3_{i+1})`（`9` 门）及进位读出半加器 `HA_R(q_{i+1}, c3_{i+1}) -> (rx_{i+1}, ra_{i+1})`（`5` 门），每片亦占 $9 + 9 + 5 = \mathbf{23}$ 门。末片的半加器将 $q_W$ 与 $c_{3,W}$ 保留在两个顶层输出位中，以权重 $2^W$ 表示 $q_W+c_{3,W}=rx_W+2ra_W$。

2. **为何无切比对会卡死，以及 `14` 门 `Posit[X]` 二比特进位和规范桥 `(sx_i, sa_i)` 如何破局（`手工推导` / `NUM`）**：
   若不设中间结构 `[X]`，左路跨层进位线对 $(c_{1,i}, c_{2,i})$ 与右路跨层进位线对 $(q_i, c_{3,i})$ **单根导线根本不相等**（早在 $i = 1$ 处，$c_{1,1} = a_0 \land b_0$ 而 $q_1 = \operatorname{maj}(a_0, b_0, c_0) \neq c_{1,1}$）！若试图不作合并一路向高切片回溯，局部依赖锥将在 $i = 2$（`9` 根原始输入线 $> 6$）当场冲破 `u64` 的 6 线门禁！
   真正跨切片守恒的商余不变量，是两侧进位线对的**二比特整数和** $c_{1,i} + c_{2,i} = q_i + c_{3,i} \in \{0, 1, 2\}$——而在布尔代数中，两条导线的整数和 $u + v \equiv (u \oplus v) + 2(u \land v)$ 唯一决定其半加器输出对 $(u \oplus v,\; u \land v)$！据此，在第 $i$ 位切片归纳入口处，左路半加对 $(lx_i, la_i)$ 与右路半加对 $(rx_i, ra_i)$ 已被上一拍合并为同一对规范代表线 **`(sx_i, sa_i)`**（$i = 0$ 时初始化为 $(\mathsf{Const}_0, \mathsf{Const}_0)$）。`Posit[X]` 在第 $i$ 片复用 `FA3` 的 $(r_i, q_{i+1})$，仅用 **`1` 个半加器 $+$ `1` 个全加器 $= 5 + 9 = \mathbf{14}$ 枚 `NAND` 门**架设规范桥：

   $$
   (\mathrm{ref}_i,\; u_{2,i}) \;:=\; \mathsf{HalfAdder}(r_i,\; sx_i)\;(5\text{ 门}), \qquad (sx_{i+1},\; sa_{i+1}) \;:=\; \mathsf{FullAdder}(q_{i+1},\; sa_i,\; u_{2,i})\;(9\text{ 门}), \tag{38.46.3}
   $$

   其带权整数恒等式对**任意** 5 位布尔输入 $(a_i,b_i,c_i,sx_i,sa_i)$ 恒成立，各和均取整数值：

   $$
   \mathrm{ref}_i + 2\,sx_{i+1} + 4\,sa_{i+1} \;=\; (r_i + 2\,q_{i+1}) + (sx_i + 2\,sa_i) \;=\; (a_i + b_i + c_i) + (sx_i + 2\,sa_i)! \tag{38.46.4}
   $$

3. **每切片仅需 `2` 次 `5` 线（首拍 `3` 线）`EvalMerge6` 即可拉链锁死全电路（`128` 次 `EvalMerge6` 调用，`3,840` 枚 `NAND` 门）**：
   首片的两次调用均使用 $\mathcal{C}_{L,0} = \mathcal{C}_{R,0} = [a_0, b_0, c_0]$。每次调用均从单独预置的 $\mathsf{Const}_0$ 代表类读取所需的初始进位和桥接输入。
   - **左切口合并**。$i \ge 1$ 时使用五线切口 $\mathcal{C}_{L,i} = [a_i, b_i, c_i, c_{1,i}, c_{2,i}]$。因 $\operatorname{repr}(sx_i) = \operatorname{repr}(lx_i)$ 且 $\operatorname{repr}(sa_i) = \operatorname{repr}(la_i)$，式（38.46.4）在全部 $64$ 个 `u64` 真值槽位上与 $\mathrm{lhs}_i + 2\,lx_{i+1} + 4\,la_{i+1} = a_i + b_i + c_i + c_{1,i} + c_{2,i}$ 逐比特全等（$\Delta = \mathtt{0}$），一次 `EvalMerge6` 同步焊合三对代表线：$\mathrm{lhs}_i \equiv \mathrm{ref}_i$、$lx_{i+1} \equiv sx_{i+1}$、$la_{i+1} \equiv sa_{i+1}$；
   - **右切口合并**。$i \ge 1$ 时使用五线切口 $\mathcal{C}_{R,i} = [a_i, b_i, c_i, q_i, c_{3,i}]$。同样因 $\operatorname{repr}(sx_i) = \operatorname{repr}(rx_i)$ 且 $\operatorname{repr}(sa_i) = \operatorname{repr}(ra_i)$，**同一组桥导线** $(\mathrm{ref}_i, sx_{i+1}, sa_{i+1})$ 在右切口上与 $(\mathrm{rhs}_i, rx_{i+1}, ra_{i+1})$ 逐比特全等（$\Delta = \mathtt{0}$），第二次 `EvalMerge6` 同步焊合 $\mathrm{rhs}_i \equiv \mathrm{ref}_i \equiv \mathrm{lhs}_i$、$rx_{i+1} \equiv sx_{i+1} \equiv lx_{i+1}$、$ra_{i+1} \equiv sa_{i+1} \equiv la_{i+1}$！
   - 每位切片共有 $23 + 23 + 14 = \mathbf{60}$ 枚 `NAND` 门，需要 **两次 `EvalMerge6` 锥核验调用**。每次调用先以整字运算求出锥内各 `NAND` 门的值，再比较输出。
     * 在教学有界核 **$W = 6$ 位**（`18` 根输入线，$2^{18} = \mathbf{262{,}144}$ 态，`8` 根输出线）上，仅用 **$6 \times 60 = \mathbf{360}$ 枚 `NAND` 门**与 **$6 \times 2 = \mathbf{12}$ 次 `EvalMerge6`** 即完成全证；
     * 在工业全位宽 **$W = 64$ 位**（`192` 根输入线，**$2^{192} \approx 6.277 \times 10^{57}$ 态**，全部 `64` 位和加 `2` 位顶层溢出进位共 **`66` 根输出线**）上，仅用 **$64 \times 60 = \mathbf{3{,}840}$ 枚 `NAND` 门**（总导线节点 $2 + 192 + 3{,}840 = \mathbf{4{,}034}$）与 **$64 \times 2 = \mathbf{128}$ 次 `EvalMerge6` 调用**，零公理核验全部 `66 / 66` 个输出端 $\operatorname{repr}(\mathrm{lhs\_out}_k) = \operatorname{repr}(\mathrm{rhs\_out}_k)$！所得 66 位等式包括 $q_{64}$ 与 $c_{3,64}$ 的顶层半加器输出，投影至低 64 位即为式（38.44.2）。

::: {.viz src="oqr0-pure-eval-zero-axiom-nand-microkernel-sandbox" preset="posit-x-64bit-carrysave-zipper-128evals" height="500"}
`Posit[X]` 进位和拉链跨越 $2^{192}$ 状态深渊（`OMEGA//OQR-0` · `posit-x-64bit-carrysave-zipper-128evals`）：每切片以 $23 + 23 + 14 = 60$ 枚 `NAND` 门（含 `14` 门二比特进位和桥 `(sx_i, sa_i)`）沿首片 `3` 线、余片 `5` 线切口逐层推进，在 $W = 64$（`192` 线、`3,840` 门、`128` 次 `EvalMerge6`）上核验精确整数恒等式 $A + B + C = R + Q_{\mathrm{wide}}$ 的全部 `66 / 66` 个输出位（`NUM` / `MODEL`）。
:::

4. **同一条拉链用到乘法器上：进位暂存树、华莱士树、达达树与基 4 布斯乘法器对阵列乘法器的证书（`文献结果` + `手工推导` / `NUM`）**：
   上面的拉链并不要求 $A, B, C$ 是原始输入。把式（38.46.3）的桥与它所复用的那枚进位暂存全加器合起来（每片 $9 + 14 = 23$ 门）看作一条**参考链**。对任意三组 $W$ 位导线向量 $U, V, T$，按模 $2^W$ 计、弃去顶层进位，下列三种网表的 $W$ 个和位都能逐片并到同一条参考链上：左结合 $(U + V) + T$、右结合 $U + (V + T)$、进位暂存 $R + Q'$（$Q' = Q \ll 1$）。在冲突掩码变体下这对任意已有的合并状态成立；在单次写入规则下还要求各次调用不触发冲突，$U, V, T$ 取互不相同的原始输入、状态中又只有这次互换自身的合并时即是如此。每种网表每片一次调用，切口取本片三个操作数位与流入本片的两根进位，去掉常量线与已同类的线后至多五线；每种网表在第 $1$ 至 $W-1$ 片各设一枚 `5` 门辅助半加器，把流入该片的两根进位相加（第 $0$ 片流入的进位为常量，不设）。所凭的都是式（38.46.4）背后那条守恒量：两根进位之和。于是三种写法中任意两种的互换花 $2W$ 次调用。

   对 $n \times n$ 无符号乘法取 $W = 2n$，部分积行为 $P_j = (A \cdot b_j) \ll j$（$0 \le j < n$）。**阵列乘法器**是左结合的行波进位链 $(\cdots((P_0 + P_1) + P_2) + \cdots) + P_{n-1}$。**进位暂存树**的每一层把当前各行从左到右每相邻三行 $(X, Y, Z)$ 经一个 $W$ 位进位暂存加法器压成两行 $(R, Q')$，不足三行的原样下传，剩两行时接一个行波进位加法器，层数记为 $L$。证书逐层把左结合链改写到新的行表上。每层的第一组三行直接用一次进位暂存互换；其余每组前面带着已累加的前缀 $p$，用五次互换：

   $$
   \begin{aligned}
   ((p + X) + Y) + Z &\equiv (p + X) + (Y + Z) \equiv p + (X + (Y + Z)) \\
   &\equiv p + ((X + Y) + Z) \equiv p + (R + Q') \equiv (p + R) + Q'.
   \end{aligned}
   $$

   第一、二、三、五步是结合律，第四步是进位暂存恒等式。其间出现的加法器都是 `PositNand` 新设的辅助导线；第三、四步发生在外层加法之内，由共同代表元直接带到外层。树共含 $n - 2$ 个进位暂存加法器，其中 $L$ 个是各层的第一组。两路网表各自的部分积门先逐位合并（$n^2$ 次二线调用），最后把链上仅剩的加法器与树的末级加法器逐片合并（$W$ 次至多三线的调用）。`EvalMerge6` 调用总数为

   $$
   n^2 + 2W\bigl[L + 5(n - 2 - L)\bigr] + W \;=\; 21n^2 - 38n - 16nL \qquad (W = 2n),
   $$

   全部切口不超过五线。$n = 4, 8, 16, 32, 64$ 时 $L = 2, 4, 6, 8, 10$，调用数依次为 `56`、`528`、`3,232`、`16,192`、`73,344`；$n = 64$ 时两路乘法器连同全部辅助导线共 `1,849,972` 枚 `NAND` 门（部分积的每个与门计 `2` 门）。按[§38.46.2](#sec-ch38-46-2)的单次写入规则逐条执行，这五个规模上全部调用均被接受，$2n$ 个输出位逐位并入同一代表类（`NUM`）。在冲突掩码变体下，对证书的调用次序归纳可知，对任意 $n$ 每条调用都被接受（`手工推导`）：前面的调用被接受，保证本次调用锥内各门的输入经共同代表元就绪，且流入本片的两个桥输入分别与本网表进位半加器的和位、进位位同类；切口去掉常量线与已同类的线后至多五线；掩码之外的每个槽位都给出一组与锥内各门相容的真值，而局部恒等式对这些导线的任何相容取值都成立，目标对在其上相等。这里三行分组是随证书给定的。上面列出的层数 $L$ 对每个 $n \ge 2$ 都有确切值（`手工推导`）。一层把 $r$ 行变成 $\lceil 2r/3 \rceil$ 行，而 $\lceil 2r/3 \rceil \le h$ 当且仅当 $r \le \lfloor 3h/2 \rfloor$，所以 $L$ 是使 $d_L \ge n$ 的最小下标，其中 $d_0 = 2$、$d_{j+1} = \lfloor 3d_j/2 \rfloor$，即 $2, 3, 4, 6, 9, 13, 19, 28, 42, 63, 94, \ldots$；由此 $\log_{3/2}(n/2) \le L < \log_{3/2} n$：左边用 $d_j \le 2(3/2)^j$；右边用 $d_j + 1 > (3/2)^{j+1}$，它在 $j \le 3$ 时直接核对，此后由 $d_4 - 1 = 8 > (3/2)^5$ 与 $d_{j+1} - 1 \ge \tfrac{3}{2}(d_j - 1)$ 推出。这张行数表见于［B. Parhami, *Computer Arithmetic: Algorithms and Hardware Designs*, 第 2 版, Oxford University Press, 2010，表 8.1］。凡以整行为单位、只用三转二加法器把 $n$ 行压成两行的树，都不少于 $L$ 层：每层至多把行数减少三分之一，而 $r \mapsto \lceil 2r/3 \rceil$ 单调。按位压缩不受此限。每层对各列互不相交的位施行全加器与半加器、其余位原样下传，最后每列至多两位，这样 $T$ 层能处理的最大 $n$ 恰为 $d_T + \lfloor M_T/2 \rfloor$；这里从 $d_{T-1}$ 起往回取连续若干项（可以不取），$M_T$ 是其中奇数个数减偶数个数的最大值。所以最少层数是 $L$ 或 $L - 1$，当 $n > 2$ 时，少一层当且仅当 $n \le d_{L-1} + \lfloor M_{L-1}/2 \rfloor$（`手工推导`，证明见[附录 I.17](appendix-i.md#sec-appendix-i-17)）。最小的例子是 $20 \times 20$：$d_6 = 19$ 之前的 $13$ 与 $9$ 都是奇数，$M_6 = 2$，按位压缩只要 $6$ 层，按行压缩要 $7$ 层。少一层的 $n$ 不都是 $d_j + 1$，第一个例外是 $699\,915 = d_{32} + 2$。证书的长短取决于有多少次压缩落在最前面三行上。考虑每次就地压缩相邻三行、并按上述互换核验的树：最前面三行每次花 $2W$ 次调用，其余每次花 $10W$ 次。压缩最前面三行得到的两行又排在最前，所以这类压缩首尾相接，次数不超过树的深度 $D$；让每层都压最前面三行，其余三行组压几组任选，一层就能把 $r$ 行减少 $1$ 至 $\lfloor r/3 \rfloor$ 中的任意行数；先每层尽量多减、再逐行减，中间一层的减少量可调，层数便取遍 $L \le D \le n - 2$，每次都恰有 $D$ 次这类压缩。压缩总数恒为 $n - 2$，于是深度为 $D$ 时调用数的最小值是 $21n^2 - 38n - 16nD$（`手工推导`）。本款的树取 $D = L$，层数最少，而这个最小值最大；每次都压最前面三行的树取 $D = n - 2$，只要 $5n^2 - 6n$ 次。

   分组未知、或压缩按位而不按行进行时（华莱士树与达达树都是如此），换一种参考结构仍可排出证书（`手工推导` / `NUM`）。前提是网表按**加法单元**给出：部分积之后是一串全加器与半加器，各连同自己的门给出；末级是行波进位加法器，或由生成／传播运算组成的并行前缀加法器。证书用 `PositNand` 造出一张**计数网**，统计各列活位按权计数之和（模 $2^W$）；每个单元满足 $x + y + z = s + 2c$，这个量在单元前后不变。两路乘法器从同一张计数网出发逐单元改写，$m$ 个单元合计 $O(m d^2)$ 次调用，其中 $2^d$ 不小于任何时刻任一列的活位数，$d = O(\log(n + m))$；行波进位末级时切口至多四线，并行前缀末级时至多五线；证书按冲突掩码规则生成。对满足上述前提的任意单元网络，每条调用都被接受（`手工推导`，论证梗概）。阵列乘法器分别对华莱士树接行波进位、达达树接行波进位、达达树接 Kogge–Stone、达达树接 Brent–Kung 与华莱士树接 Sklansky 前缀加法器的五种配对，在 $n = 4, 8, 16, 32, 64$ 上逐条执行，全部调用均被接受，$2n$ 个输出位逐位并入同一代表类（`NUM`）；$n = 64$ 时调用数在 `2,991,872` 至 `3,112,215` 之间。单次写入规则下的证书可经[附录 S.1](appendix-s.md#sec-appendix-s-1)的影子门构造得到，其调用数只由计数公式估计，该改写在这类计数网证书上未执行（改写器本身已在鸽巢与伊甸园证书上执行，见[附录 S.1](appendix-s.md#sec-appendix-s-1)）。构造、逐单元的调用公式、条件推理为何需要冲突掩码规则、执行记录与对照电路见[附录 S.4](appendix-s.md#sec-appendix-s-4)。

   无符号基 4 布斯乘法器也可以这样处理（`手工推导` / `NUM`）。设 $n$ 为偶数，乘数越界的位取 $0$。第 $j$ 行（$0 \le j < n/2$）读 $x = b_{2j-1}$、$y = b_{2j}$、$\beta = b_{2j+1}$，编码器给出 $\mathit{one} = x \oplus y$、$\mathit{two} = (x \wedge y \wedge \neg\beta) \vee (\neg x \wedge \neg y \wedge \beta)$ 与 $\mathit{neg} = \beta$。该行在第 $2j + i$ 列放 $r_i = \bigl((\mathit{one} \wedge a_i) \vee (\mathit{two} \wedge a_{i-1})\bigr) \oplus \mathit{neg}$（$0 \le i \le n$），其上直到第 $2n - 1$ 列都放 $\mathit{neg}$（完整符号扩展），第 $2j$ 列另放一个校正位 $\mathit{neg}$；最后一行是 $b_{n-1} \cdot a$，从第 $n$ 列放起。各行经华莱士树或达达树压缩，末级为行波进位或并行前缀加法器。证书分两段。第一段由证书在同一批布斯叶位上逐行设出一个行波进位乘法器，用上面的计数网证书把待验乘法器的每个输出位并入它的对应位所在的类；这一段是冲突掩码规则下的证书。第二段对行作字级归纳，把这个逐行乘法器的输出并到阵列乘法器的输出上，共 $29n^2/4 + 2n$ 次调用（$n = 64$ 时 `29,824` 次），六线切口只出现在换行一步。冲突掩码规则下，第二段对每个偶数 $n \ge 4$ 都被接受，换行一步的每条调用都是其切口上的重言式（`手工推导`）。把倍加与随后的结合调用排在最前，第二段在单次写入规则下也逐条被接受；这一点与第一段都只在所执行的规模上核验，即 $n = 4$ 至 $64$ 的十一种偶数规模，每种三至四组压缩树与末级的配对（`NUM`）。证书只适用于这一种编码，并要求网表给出布斯叶位与各加法单元。构造、逐片恒等式、调用账本与对照电路见[附录 S.5](appendix-s.md#sec-appendix-s-5)。补码操作数的 Baugh–Wooley 乘法器与有符号基 4 布斯乘法器（完整符号扩展与紧凑符号扩展）也有同类证书，在 $n = 4, 8, 16, 32, 64$ 上逐条执行通过（Baugh–Wooley 证书与布斯证书的第一段在冲突掩码规则下、布斯证书的第二段在单次写入规则下执行；[附录 S.4](appendix-s.md#sec-appendix-s-4)、[S.5](appendix-s.md#sec-appendix-s-5)；`手工推导` / `NUM`）。

   各列活位的加权计数守恒，是乘法器验证里已有的不变量（`文献结果`）：计算机代数一路按列写出部分积之和与进位的递推［Ritirc, Biere & Kauers 2017］；在归结系统中，阵列、对角与布斯乘法器上的二次环恒等式有多项式规模的正则归结证明，华莱士树乘法器上为拟多项式规模［Beame & Liew 2019，定理 3.20、4.2、5.12］；两个乘法器的等价按同一方法，作者称在其例子中两者都不是华莱士树时为多项式规模，否则为拟多项式规模［同上，第 6 节］；在割平面证明系统中，由加法器网络的权守恒可得华莱士树乘法器（末级行波进位）上分配律一类恒等式的 $O(n^2)$ 长证明，作者指出同一证明适用于能高效导出权守恒方程的任何整数乘法器［Liew 2020，引理 5.4.1、§5.9.1 及其末尾的注记］；`64` 位乘法器（含达达树接 Ladner–Fischer 前缀加法器、华莱士树接超前进位加法器，以及其他压缩树接 Kogge–Stone、Brent–Kung 前缀加法器）的带证书核验，已由代数证书与子句证书合用给出［Kaufmann, Biere & Kauers 2019，表 I］。这里做的是把同一个守恒量放进只会求六线真值表的内核里：不用多项式演算，也不用子句归结，辅助量全由 `PositNand` 造出；它覆盖达达树与并行前缀末级，并给出 $O(m d^2)$ 的显式调用数上界（`手工推导` / `NUM`）。

5. **同一条拉链用到时序电路上：拍数无界，证书有限（`文献结果` + `手工推导` / `NUM`）**：
   时序网表在导线表之外多一张寄存器表：第 $i$ 个寄存器有一根输出线 $r_i$（在导线表里是输入线）、一根次态线 $n_i$ 和一个初值 $\iota_i$。第 $t$ 拍各线按寄存器的当前值与本拍输入求值，第 $t+1$ 拍 $r_i$ 的值取第 $t$ 拍 $n_i$ 的值。要证性质线 $P$ 在每一拍、对每个输入序列都为 $1$，可以交出一个归纳不变量作证书，核验三个条件：它在初态成立，它被每一步保持，它推出性质［Yu, Biere & Heljanko 2021，§3、§5］。这三个条件在 `OQR-0` 里是三根线，内核不必改动。对一根线 $w$，用 `PositNand` 逐门设出两种副本：**次态副本** $w'$ 把每根 $r_i$ 换成 $n_i$，**初态副本** $w^0$ 把每根 $r_i$ 换成常量线 $\mathsf{Const}_{\iota_i}$。取一根只依赖寄存器输出线的不变量线 $I$，再设出

   $$
   B := I^0,\qquad S := \operatorname{NAND}(I,\, \neg I'),\qquad Q := \operatorname{NAND}(I,\, \neg P).
   $$

   若一份普通证书（任一规则，从各线自成一类的初态出发）把 $B$、$S$、$Q$ 都并入 $\mathsf{Const}_1$ 类，则 $P$ 在每一拍、对每个输入序列都为 $1$（`手工推导`）。按[§38.46.2](#sec-ch38-46-2)的保真不变量，这三根线对输入线（寄存器输出线也算在内）的一切取值都为 $1$。$B$ 给出第 $0$ 拍 $I = 1$；$I'$ 在第 $t$ 拍的值就是 $I$ 在第 $t+1$ 拍的值，所以 $S$ 把 $I = 1$ 从第 $t$ 拍带到第 $t+1$ 拍；$Q$ 再给出每一拍 $P = 1$。除了运行证书，核验者只需按定义重建两种副本并逐门比对，确认 $B$、$S$、$Q$ 确由 $I$ 与 $P$ 构成，且 $I$ 的锥内没有寄存器输出线以外的输入线。反过来，若 $P$ 在每一拍、对每个输入序列都为 $1$，取 $I$ 为可达状态集的特征电路，$B$、$S$、$Q$ 就都是重言式，按[§38.46.2](#sec-ch38-46-2)都有证书。困难在于 $I$ 的规模与寻找，以及这三条重言式的证书规模；后者与 `EF` 证明长度多项式等价，见[§38.46.2](#sec-ch38-46-2)。

   例：$W$ 位二进制累加器每拍执行 $\mathit{Acc} \leftarrow \mathit{Acc} + x$。进位暂存累加器保存两个字 $U$、$V$，每拍对 $U_i$、$V_i$、$x_i$ 逐位做全加，和位写回 $U_i$，进位写入 $V_{i+1}$（$V_0$ 写 $0$，最高位的进位弃去），读数是 $U + V$。两者的寄存器初值全为 $0$，加法都取模 $2^W$。要证的性质 $P$ 是两者每一拍读数相同，即 $\mathit{Acc}$ 与 $U + V$ 逐位相等。这个性质自身就是归纳不变量：取 $I = P$，写成各位 `XNOR` 的与，记 $I_j$ 为其中低 $j + 1$ 位的与。两路电路的信号逐位对应，这种不变量就是时序等价核验中的信号对应关系［van Eijk 2000］。冲突掩码规则下证书共 $4W + 2$ 次调用（$W = 64$ 时 `258` 次），切口至多六线；经影子门改写后在单次写入规则下为 $23W - 12$ 次；两种规则下在 $W = 4, 8, 16, 32, 64$ 上逐条执行，全部被接受（`NUM`）。这一份有限的证书对任意拍数成立。“$\mathit{Acc}$ 与 $U + V$ 的第 $1$ 位相等”在每个可达状态上都成立，单独拿它作不变量却不是归纳的。各段调用、掩码与门数的账目及对照电路见[附录 S.6](appendix-s.md#sec-appendix-s-6)。

   **次态为仿射映射时，最强奇偶不变量连同证书可在多项式时间内算出（`手工推导` / `文献结果` / `NUM`）。** 设状态 $x \in \mathbb{F}_2^n$ 按 $x' = Ax + Du + c$ 更新，$u$ 为自由输入，初态 $x_0$，次态线是异或门与取反门的网表（`MODEL`）。令 $K$ 为包含 $(A + I)x_0 + c$ 与 $\operatorname{Im} D$ 的最小 $A$ 不变子空间，则 $x_0 + K$ 是可达集的仿射包，也是初态成立的最强奇偶方程组归纳不变量。取它作 $I$，$B$、$S$ 与单个奇偶方程的 $Q$ 都有切口至多三线、单次写入规则下即被接受的证书：$B$ 一次调用，$S$ 的调用数为 $O\bigl((g + n^2)(n + k)^2\bigr)$，$g$、$k$ 为次态网表的门数与输入数。$n \le 12$ 的 `500` 个随机系统与四个具名电路逐条执行通过，$S$ 至多 `1,381` 次调用（`NUM`）。记 $C$ 为包含 $\operatorname{Im} D$ 的最小 $A$ 不变子空间，$r = \dim K - \dim C$，$O$ 为 $x_0 + C$ 在 $\mathbb{F}_2^n / C$ 上沿 $y \mapsto Ay + c$ 的轨道。仿射包等于可达集，当且仅当 $r = 0$；或 $r = 1$，且 $O$ 的循环部分长为 $2$ 或 $D = 0$；或 $r = 2$ 且 $O$ 的循环部分长为 $4$（$n \le 4$、至多两个输入穷举核对，`NUM`）。性质为奇偶方程的合取时可在多项式时间内判定，成立即由仿射包证明；任意网表性质则是 coNP 完全的，故除非 $\mathrm{NP} = \mathrm{coNP}$，并非每个成立实例都有多项式规模的不变量连同证书。可达集本身总有关于 $n$ 多项式规模的识别网表（`手工推导`）：记 $x_t^0$ 为输入恒为零的轨迹、$C_t = \sum_{j < t} A^j \operatorname{Im} D$，可达集等于至多 $n$ 个仿射子空间 $x_t^0 + C_t$（$t < n$）与 $O$ 自第 $n$ 拍起的尾段在商映射 $\mathbb{F}_2^n \to \mathbb{F}_2^n / C$ 下的原像之并，后者的成员判定化为特征 $2$ 有限域乘法群之积中循环子群的成员判定；这是存在性结论，构造要用到形如 $2^d - 1$ 之数的因子分解与 $\mathbb{F}_{2^d}^*$ 中的离散对数，不声称可在多项式时间内构造。因此这一类电路总有多项式规模的归纳不变量，即可达集本身。构造的难处可定位（`手工推导` / `NUM`）：尾段轨道搬到 $R = \mathbb{F}_2[x]/(\mu)$ 上就是单位群中的循环子群 $\langle\alpha\rangle$，线性代数只给必要条件，单位倍数判定恰在 $\alpha$ 生成 $R^\times$ 时充分。$\mu$ 不可约时 $\langle\alpha\rangle = \{y : y^{k} = 1\}$，$k$ 为 $\alpha$ 的阶，只要有 $2^{d} - 1$ 的分解即可多项式时间构造 $O(n^3)$ 规模的网表，不用离散对数；$\mu$ 无平方因子时 $\lvert\{y : y^{k} = 1\}\rvert = \prod_i \gcd(k, 2^{d_i} - 1)$，恰在它等于 $k$ 时精确（$n \le 3$ 穷举、$n \le 8$ 随机核对，`NUM`）。某素数整除两个坐标的阶时，链接离散对数可压到构造期一次，且常常可以免除（`手工推导` / `NUM`）：设已知各 $2^{d_i} - 1$ 的分解，从而各 $k_i$ 已知。$y \in \langle\alpha\rangle$ 当且仅当每个坐标满足 $y_i^{k_i} = 1$，且对每个素数 $p$ 与每个 $p \mid k_i$ 的坐标 $i$，有一条把 $y_i$ 与 $p$ 进赋值最大的坐标 $i^*$ 联系起来的链接条件；这样取法共至多 $\deg\mu \le n$ 条，而某素数整除两个坐标的阶时至少需要一条，因为逐坐标条件只能定出 $\prod_i \langle\alpha_i\rangle$，它对 $\langle\alpha\rangle$ 的指数为 $\prod_i k_i / \operatorname{lcm}_i k_i$。记 $P = p^{c}$ 为 $\gcd(k_i, k_{i^*})$ 的 $p$ 部分、$e$ 为 $2$ 模 $P$ 的阶，则 $e \mid \gcd(d_i, d_{i^*})$，阶整除 $P$ 的元素都落在两坐标域的公共子域 $\mathbb{F}_{2^{e}}$ 内；固定两侧到 $S = \mathbb{F}_2[z]/(h)$ 的 $\mathbb{F}_2$ 线性同构 $\nu_i$、$\nu_{i^*}$ 后，链接条件写成不含离散对数的等式 $\nu_{i^*}^{-1}\bigl(y_{i^*}^{k_{i^*}/P}\bigr) = \bigl(\nu_i^{-1}(y_i^{k_i/P})\bigr)^{s}$，其中 $s \in (\mathbb{Z}/P)^\times$ 由 $\alpha$ 与所选的 $\nu$ 决定（其模 $\langle 2 \rangle$ 的陪集只由 $\alpha$ 决定），与 $y$ 无关。于是识别网表规模为 $O(n^4)$，运行时不含离散对数；构造时间为 $\operatorname{poly}(n)$ 加每条链接一次阶为 $P$ 的离散对数（$O(c\sqrt{p})$ 次群运算），其中把 $\mathbb{F}_{2^{e}}$ 嵌入两个坐标域（即求 $h$ 在其中的根）目前只有拉斯维加斯型随机多项式时间算法，给定这两个根后其余步骤是确定性的；只要各对坐标的 $\gcd(2^{d_i} - 1, 2^{d_j} - 1) = 2^{\gcd(d_i, d_j)} - 1$ 的素因子都是 $n^{O(1)}$，整个构造就是随机多项式时间的。$s$ 落在弗罗贝尼乌斯子群 $\langle 2 \rangle$ 中时这次离散对数可以免除，至多 $e$ 次试探即可；而 $s \in \langle 2 \rangle$ 当且仅当两侧的 $\alpha_i^{k_i/P}$ 与 $\alpha_{i^*}^{k_{i^*}/P}$ 在 $\mathbb{F}_2$ 上共轭，这可在多项式时间内判定；$2$ 为模 $P$ 的原根时（如 $P = 3, 5, 9, 11, 13, 25, 27$）必然免除。其他情形只需求出 $s$ 模 $\langle 2 \rangle$ 的陪集，而这并不更省力：由陪集的任一代表元出发，再至多 $e$ 次弗罗贝尼乌斯试探、共 $O(\log P + e)$ 次乘法即可定出 $s$（`手工推导`）。$\langle\alpha\rangle$ 唯一确定 $s$，而只凭成员判定预言机抽出 $s$ 需 $\Omega(p)$ 次询问，所以仅凭成员判定抽不出 $s$；构造算法却本来就拿到 $\alpha$。按上式输出一条正确的链接等式（即给出 $h$、两个嵌入与指数 $s$，使所示等式确为该链接的成员条件），与在 $\mathbb{F}_{2^{e}}$ 的 $P$ 阶子群中求离散对数，在各 $2^{d} - 1$ 的分解已给定时互为拉斯维加斯型随机多项式时间归约（`手工推导`）：一侧即上文的构造；另一侧在 $\operatorname{ord}_P(2) \ge 3$ 时取两个互异的 $e$ 次不可约多项式之积为 $\mu$、取 $\alpha$ 的两个坐标为给定的底与真数，所得实例恰有一条链接，正确的等式把指数定在所求对数模 $\langle 2 \rangle$ 的陪集内，再按上一句定出该对数（$\operatorname{ord}_P(2) = 2$ 时 $P = 3$，本就免除）。$P = 5, 7, 11, 13, 23, 31$ 的每个目标指数逐一构造、复原，所得指数与目标相符（`NUM`）。所以就这一形式而言，免除那次离散对数与多项式时间求解该离散对数是同一件事；改换识别网表的形式能否免除仍是开问题，上述成员预言机下界只说明这一归约不能以黑箱方式推广到别的形式。换一个角度，$e$ 整除 $\gcd(d_i, d_{i^*}) \le n$，这次离散对数落在固定特征 $2$、次数至多 $n$ 的有限域中，而固定特征有限域的离散对数可在拟多项式期望时间内求解（`文献结果`，Kleinjung 与 Wesolowski 2022，定理 1.1）；于是在各 $2^{d_i} - 1$ 的分解已给定时，整个识别网表对一切输入都可在 $n^{O(\log n)}$ 期望时间内构造，无需素因子为 $n^{O(1)}$ 的假设（`手工推导`），代价是把多项式时间换成拟多项式时间，两者之差仍未填平。免除的频率也可以算出：固定两侧坐标域与各坐标的阶、固定 $\alpha_i$，当 $\alpha_{i^*}$ 在阶为 $k_{i^*}$ 的元素中等概率取值时，$s$ 在 $(\mathbb{Z}/P)^\times$ 上均匀分布，故免除概率恰为 $1/f$，其中 $f = \varphi(P)/e$ 是 $\langle 2 \rangle$ 在 $(\mathbb{Z}/P)^\times$ 中的指数（`手工推导`）；$2$ 为模 $P$ 原根的情形正是 $f = 1$，而随机抽样中 $P = 7$（$f = 2$）的 `119,544` 条链接免除了 `0.50`、$P = 31$（$f = 6$）的 `93,610` 条链接免除了 `0.16`（`NUM`）。$\mu$ 有重因子时不添新困难：单位群按奇部与 $2$ 部分拆，奇部化为无平方因子的情形，$2$ 部中循环子群的成员判定逐位进行，$O(n^2)$ 次环乘法即可。$n \le 12$ 的 $23$ 组模上，对 $2{,}677$ 个 $\alpha$ 共 $5{,}170{,}588$ 次判定与穷举 $\langle\alpha\rangle$ 逐一相符，$1{,}981$ 条链接中 $1{,}640$ 条免除了离散对数（`NUM`）。反之，乘 $\alpha$ 矩阵把它归约为纯线性系统的可达性，故识别网表的多项式时间构造会判定 $\mathbb{F}_{2^{d}}^\times$ 中循环子群的成员，并给出单侧随机的本原元检验。带分解、Pratt 证书与链接数据的见证可多项式时间核验，可达性在 $\mathrm{NP} \cap \mathrm{coNP}$ 中。仍未解决的是：不用 $2^{d} - 1$ 的分解判定 $y \in \langle\alpha\rangle$；以别种形式的识别网表免除那一次链接离散对数（现有形式与该离散对数互为归约）；把上述拟多项式期望时间的构造改进为多项式时间；多项式时间找出该见证；以及 $Q$ 何时有证书。以上推导未形式化，不计入 Lean 验证。

6. **三代形式化验证微内核受信任计算基（TCB）对照总表（`文献结果` + `MODEL`）**：

   | 验证微内核范式 | 底层原语与预设公理层 | 推理／归约机制 | 规范投毒风险与反例能力 |
   | :--- | :--- | :--- | :--- |
   | **MM0 理论的证明检查**<br>（`.mm0`／`.mmb`） | 所给理论的 `term`、`def`、公理与定理 | 检查定义展开与对已声明公理、已获准使用的定理的应用 | 结论的预期语义取决于所给理论。证明检查本身不搜索具体输入反例 |
   | **子句反驳检查器**<br>（`DRAT`／`LRAT`） | 输入为 CNF 与反驳证书 | 核验 RUP／RAT 子句添加，处理证书中的删除 | 验证输入 CNF 的不可满足性。从电路得出该结论还需验证编码的正确性 |
   | **纯求值零公理微内核**<br>**`OQR-0`**（本节） | **`0` 条外加领域公理**，采用所述布尔电路语义、`u64` 六基棋盘 $B_0\dots B_5$ 与 `NAND`。无需 CNF 编码或归结演算 | 无环 `PositNand` 定义桥接导线。`EvalMerge6` 在至多含六个非常量规范导线类的合法切口上直接比较真值表，相等即合并，并按共同代表元复用已证等价 | **信任电路规格、输入绑定与求值实现**。切口不等价时由 $\operatorname{ctz}(v_u \oplus v_v)$ 定位该切口上 k 根导线（k ≤ 6）的反例指派 |

::: {.viz src="oqr0-pure-eval-zero-axiom-nand-microkernel-sandbox" preset="three-gen-tcb-mm0-drat-vs-oqr0" height="500"}
三代验证微内核受信任计算基（TCB）对照（`OMEGA//OQR-0` · `three-gen-tcb-mm0-drat-vs-oqr0`）：对照所给理论上的 MM0 证明检查、编码器生成 CNF 后的 `DRAT`／`LRAT` 反驳证书检查，以及在信任电路规格、输入绑定与求值实现前提下零外加领域公理的 `OQR-0` 切口真值求值（`MODEL`）。
:::

---

## 38.46.4 纯求值零公理微内核模型 $\mathfrak{V}_{\mathrm{OQR\text{-}0}}$、零浮点精确账本、乘法器自动分解与时序不变量综合的开放课题及四层认识论封账 {#sec-ch38-46-4}

本节的开放问题按 §38.46.3 第 4、5 款的结果收窄：乘法器一侧剩下其他编码与更高基的布斯乘法器（$n$ 被 $3$ 整除的无符号基 8，以及[附录 S.5](appendix-s.md#sec-appendix-s-5) 所述逐行相加的基 $2^k$ 网表除外）、浮点乘法器与经综合优化的网表，时序一侧剩下不变量的自动综合。我们将 `OQR-0` 的六基真值表寄存器语义、双原语操作转移与 `Posit[X]` 滑动切口拉链封装为正式微内核定义，并完成四层认识论封账：

::: {.definition #def-ch38-oqr0-pure-eval-microkernel-model title="OQR-0 纯求值零公理 u64 与非门验证微内核模型（MODEL）"}
在本书 **`MODEL`** 零公理计算验证与受信任计算基（TCB）架构层中，**`OQR-0` 纯求值验证微内核**定义为五元组

$$
\mathfrak{V}_{\mathrm{OQR\text{-}0}} \;:=\; \bigl(\mathcal{B}_{2,\mathrm{truth64}},\; \operatorname{NAND}_{64},\; \mathsf{PositNand}_{<},\; \mathsf{EvalMerge}_{\le 6},\; \mathcal{Z}_{\mathsf{Posit}[X]}\bigr), \tag{38.46.5}
$$

其中：

1. **二阶原砖 `u64` 六线并行真值表 $\mathcal{B}_{2,\mathrm{truth64}}$**：以常量字 $(\mathsf{Const}_0, \mathsf{Const}_1) = (\mathtt{0x0}, \mathtt{0xFFFFFFFFFFFFFFFF})$ 与式（38.46.1）的 $6$ 枚正交基位棋盘 $(B_0,\dots,B_5)$ 在单枚 `u64` 内无损并行编码 $\mathcal{B}_2 = (\mathbf{2}\times\mathbf{2})^3$ 的全部 $2^6 = 64$ 个布尔输入态；
2. **整字与非门算子 $\operatorname{NAND}_{64}$。** 按式（38.46.2）对真值表逐位求值。模型在合法切口上直接对布尔门网求值，无需生成 CNF 或检查反驳证书。
3. **严格无环保守延伸原语 $\mathsf{PositNand}_{<}$**：仅当 $a, b < w_{\mathrm{new}}$ 时追加门导线 $w_{\mathrm{new}} = \operatorname{NAND}(a, b)$，为任意主电路与 `[设 X]` 辅助桥提供 100% 语义保守命名；
4. **六线单次写入求值合并原语 $\mathsf{EvalMerge}_{\le 6}$**在合法切口上求值。切口至多包含六个互异的非常量规范导线类，常量类预先赋值，其余类采用单次写入求值。若 $\Delta = 0$，则合并 $\operatorname{union}(u, v)$，供后续切口通过共同代表元复用这项已证等价。若 $\Delta \neq 0$，则由 $m^\star = \operatorname{ctz}(\Delta)$ 提取切口反例指派。
5. **`Posit[X]` 滑动切口拉链协议 $\mathcal{Z}_{\mathsf{Posit}[X]}$**用 §38.46.3 所示的二比特进位和桥 `(sx_i, sa_i)` 核验该 $W$ 位三操作数进位暂存加法器在全部 $2^{3W}$ 种输入上的等价性。每个切片在两个合法切口上各调用一次 `EvalMerge6`，共 $2W$ 次调用，即 $O(W)$。
:::

::: {.example #ex-ch38-oqr0-6wire-sliding-cutset-audit title="u64 六基棋盘完备性、零线或单线切口上的假言推理、ctz=3 反例定位及 6-bit（12 次 `EvalMerge6` 调用）与 64-bit（3,840 门 / 128 次 `EvalMerge6` 调用 / 66 输出位）加法器等价的零浮点账本（手工推导 / NUM）"}
下表以零浮点的精确 `u64` 真值表运算核验各个合法切口并定位切口反例。进位暂存加法器的等价性由 §38.46.3 的桥接切口逐片核验，涵盖扩宽后的输出导线（`手工推导` / `NUM`）。

| `OQR-0` 微内核核验通道 | 显式切口、电路结构与输入规模 | 零浮点精确核验结果 |
| :--- | :--- | :--- |
| **`u64` 六基棋盘正交完备性** | $B_0 = \mathtt{0xAAAA\dots A}$ 至 $B_5 = \mathtt{0xFFFFFFFF00000000}$ | 全部 `64 / 64` 纵列两两互异，每枚 $B_j$ 置位数恒为 **`32`**，精确遍历 $2^6 = 64$ 态 |
| **零逻辑公理假言推理** | 对 $X$ 和 $Q$ 各自按代表元选切口。非常量类用单线切口，常量类用空切口 | 先将 $P$ 合并入 $\mathsf{Const}_1$ 类，再将 $P\to Q$ 合并入 $Q$ 所属的类。$Q$ 在单线切口上的真值字为 $B_0$，在空切口上为预置的常量字 |
| **$\operatorname{ctz}$ 精确反例定位** | 2 线切口 $[c_0, c_1]$ 误判 $\operatorname{OR}(c_0, c_1) \stackrel{?}{=} \operatorname{XOR}(c_0, c_1)$ | $\Delta = \mathtt{0x8888888888888888} \neq 0$，$\operatorname{ctz}(\Delta) = \mathbf{3}$（`0b11`），直指 $(c_0, c_1) = (1, 1)$ |
| **`6-bit` 三数加法器等价（$2^{18}$ 态）** | `18` 根输入线，`(A + B) + C` vs. `R + Q_wide`（$Q_{\mathrm{wide}}$ 为 $7$ 位，含顶层进位共 `8` 精确输出位） | `360` 枚 `NAND` 门，**`12` 次 $\le 5$ 线 `EvalMerge6`**，`8 / 8` 输出代表元全合并（对照 $262{,}144$ 态穷举 `0` 误差） |
| **`64-bit` 全位宽加法器等价（$2^{192}$ 态）** | $A+B+C=R+Q_{\mathrm{wide}}$，`192` 根输入线，$Q_{\mathrm{wide}}$ 为 $65$ 位并保留 $q_{64}$，每片 $23 + 23 + 14 = 60$ 门，滑窗切口首拍 `3` 线、余拍 `5` 线 | **`3,840` 枚 `NAND` 门**（总导线 `4,034`），**`128` 次 `EvalMerge6` 调用**，**`66 / 66` 输出位** 100% 零公理合并 |
:::

::: {.problem #prob-ch38-oqr0-wide-cutset-multiplier-and-hardware-tcb title="其他编码与更高基的布斯乘法器及综合优化乘法器的自动 6 线切口分解、时序状态机归纳不变量的自动综合、物理硅片固化 OQR-0 信任根验证（OPEN）"}
将 `OQR-0` 从算术加法树与编译局部窗口推广至任意工业级软硬件形式化验证栈时，三项前沿课题严格保持开放（`OPEN`）：

1. **其他编码与更高基的布斯乘法器、浮点乘法器，以及经综合优化的门级网表**：[§38.46.3](#sec-ch38-46-3) 第 4 款对三行分组已知的字级进位暂存树给出了五线证书，并对按加法单元给出的任意全加器／半加器压缩网络（含位级华莱士树与达达树），末级为行波进位或该款所述并行前缀加法器，给出了 $O(m \log^2 (n + m))$ 次调用的证书构造（冲突掩码规则；被接受的论证为梗概；单次写入规则下可经[§38.46.2](#sec-ch38-46-2)的影子门改写得到，该改写在这类计数网证书上未执行，改写器本身已在鸽巢与伊甸园证书上执行，见[附录 S.1](appendix-s.md#sec-appendix-s-1)），五种配对在 $n \le 64$ 上逐条执行通过（`NUM`）。同一款还给出无符号基 4 布斯乘法器的两段证书：编码为 $\mathit{one} = x \oplus y$、$\mathit{two} = (x \wedge y \wedge \neg\beta) \vee (\neg x \wedge \neg y \wedge \beta)$、$\mathit{neg} = \beta$，带完整符号扩展与校正位；第二段 $29n^2/4 + 2n$ 次调用，在冲突掩码规则下对每个偶数 $n \ge 4$ 被接受（`手工推导`），第一段是冲突掩码规则下的计数网证书，两段在 $n \le 64$ 的所执行规模上逐条执行通过（`NUM`，[附录 S.5](appendix-s.md#sec-appendix-s-5)）。从拍平的门级网表中逆向识别半加器、全加器与压缩器已有方法［Mahzoon, Große & Drechsler 2019］；在与门反相图（AIG）上成对检出三输入异或与多数函数的做法见［Yu, Ciesielski & Mishchenko 2018］，但据［Kaufmann, Biere & Kauers 2019］所述，基于这类检出的做法在结构复杂的乘法器上失败（第 I 节），相应工具的 `&atree` 选项用于复杂乘法器时不完整（第 VII 节）。识别结果满足第 4 款的前提时即可套用；两者的衔接属于开放部分。有符号操作数不再开放：补码操作数的 Baugh–Wooley 乘法器（阵列、华莱士树或达达树，行波进位或 Kogge–Stone 末级）与有符号基 4 布斯乘法器（完整符号扩展，以及以取反的符号位加常量 $1$ 代替符号扩展的紧凑写法）都有同类证书，在 $n = 4, 8, 16, 32, 64$ 上逐条执行通过（Baugh–Wooley 证书与布斯证书的第一段在冲突掩码规则下、布斯证书的第二段在单次写入规则下执行；[附录 S.4](appendix-s.md#sec-appendix-s-4)、[S.5](appendix-s.md#sec-appendix-s-5)，`手工推导` / `NUM`）。$n$ 被 $3$ 整除的无符号基 8 布斯乘法器也有两段证书，切口至多六线，在 $n \le 66$ 的所执行规模上逐条执行通过（[附录 S.5](appendix-s.md#sec-appendix-s-5)，`手工推导` / `NUM`）。各行依次以行波加法器累加、按同一附录所述译码与倍数构造的基 $2^k$ 布斯乘法器，对一切 $k \ge 2$、$n \ge 1$，无符号与有符号都有至多六线的冲突掩码证书（`手工推导`），在所执行规模（含 $k = 4, 5$、$n = 64$）上逐条执行通过（`NUM`）。仍然开放的是前提之外的情形：别的布斯编码与倍数构造；以压缩树或并行前缀末级求和时，基 4 的奇数 $n$、基 8 的其余情形与基 16 及更高的基；综合优化会把相邻单元合并或打散，使单元边界不再对应全加器与半加器；浮点乘法器还带有规格化与舍入；从拍平的网表中自动找回布斯叶位也尚无方法。相关的已知结果各有范围：正则归结中，阵列、对角与布斯乘法器上的二次恒等式有多项式规模的证明，所论布斯构造未指明基数［Beame & Liew 2019，定理 4.2］；把华莱士树乘法器上 $O(n^2)$ 长的割平面证明推广到布斯编码乘法器，被列为开放问题［Liew 2020，§8.2 问题 4］；`64` 位布斯编码乘法器（四种无符号结构与一种有符号结构，未注明基数）已由代数证书与子句证书合用核验，所报的是实测证书规模，没有规模上界［Kaufmann, Biere & Kauers 2019，表 I］。在本内核里，这些情形下守恒量如何表述、如何自动找回它与网表的对应并排成宽度恒 $\le 6$ 的调用序列，尚无一般方法。
2. **无界时序电路的归纳不变量综合**。[§38.46.3](#sec-ch38-46-3) 第 5 款说明归纳接口不需要新原语：给出不变量线 $I$ 之后，初态、归纳步与性质都是普通的重言式证书。仍然开放的是 $I$ 的自动综合（次态为 $\mathbb{F}_2$ 上仿射映射的一类见第 5 款末：最强的奇偶不变量连同证书可在多项式时间内算出，可达集本身也总有多项式规模的识别网表，因而总有多项式规模的归纳不变量，剩下的是不用 $2^{d} - 1$ 的分解判定尾段轨道的成员、以别种形式的识别网表免除那一次链接离散对数（现有形式与该离散对数互为归约）、把拟多项式期望时间的构造改进为多项式时间、在多项式时间内找出见证，以及 $Q$ 何时有证书）。判定由电路给出的有向图上一点能否到达另一点是 PSPACE 完全的（对 OBDD 表示见［Feigenbaum, Kannan, Vardi & Viswanathan 1999，定理 7］，OBDD 可线性地改写成电路）；把边关系电路 $E(u, v)$ 改写成“状态为 $u$、本拍输入给出 $v$，$E(u, v)$ 为真则转移到 $v$，否则不动”的时序网表，可达性就化成“某条性质线并非在每一拍、对每个输入序列都为 $1$”，PSPACE 又对补封闭，所以判定性质在每一拍都成立是 PSPACE 难的。而不变量连同三份证书可在多项式时间内核验。因此除非 $\mathrm{NP} = \mathrm{PSPACE}$，不可能每个成立的实例都有多项式规模的不变量与证书。只看不变量本身：给定 $I$，核对 $B$、$S$、$Q$ 为重言式属于 coNP，所以若每个成立的实例都有多项式规模的不变量，这个 PSPACE 完全问题就落在 $\Sigma_2^{\mathrm p}$ 中；因此除非 $\mathrm{PSPACE} = \Sigma_2^{\mathrm p}$，多项式规模的不变量也不总存在（`文献结果` + `手工推导`）。对流水线、带旁路的数据通路与算术时序部件这类电路族，如何自动找出规模可控的不变量并排出 $\le 6$ 线的调用序列，尚无一般方法。“最终必然发生”一类的活性性质不在这一接口之内。
3. **CPU／FPGA 物理微码与制造层信任根（Silicon Root of Trust）**：`OQR-0` 模型信任电路规格、输入绑定与求值实现。物理执行还依赖底层芯片 ALU 的 64 位 `AND`／`NOT` 晶体管门阵无硬件木马。如何在开源工艺节点上实现可光学审计的硬化 `OQR-0` 校验核尚待流片验证。
:::

::: {.remark #rem-ch38-oqr0-epistemic-boundary title="与非门功能完备性、MM0 证明内核、DRAT/LRAT 子句检查器及 AIG 6 线切口扫掠文献归属与四层认识论封账"}
本节严格恪守全书四层认识论边界契约（对应原始命题总账 **[A199](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-208`］；外部数理逻辑、定理证明内核与 EDA 等价性检查文献归属第 3 款，其他编码与更高基的布斯乘法器及综合优化乘法器的自动桥综合、时序不变量的自动综合与流片级硬件信任根保持第 4 款及 [@prob-ch38-oqr0-wide-cutset-multiplier-and-hardware-tcb] 的 `OPEN` 状态）：

1. **机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch38-oqr0-omega-axiom-free-anchors] 的 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方声明公理列表全为 `[]`）与 [@thm-ch38-oqr0-divider-pinching-anchors] 的 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）严格覆盖其各自陈述的数学结论；
2. **零浮点精确 `OQR-0` 真值表求值与加法器拉链账本（`手工推导` / `NUM`）**：六基棋盘 $B_0\dots B_5$ 的 `64/64` 正交完备性、假言推理的两次合并（非常量类用单线切口，常量类用空切口）、`OR` 对比 `XOR` 的 $\operatorname{ctz}(\mathtt{0x8888888888888888}) = 3$ 反例提取，以及每切片 $23 + 23 + 14 = 60$ 枚 `NAND` 门配 `2` 次 $\le 5$ 线 `EvalMerge6` 对任意三组 $W$ 位无符号输入核验精确整数恒等式 $A+B+C=R+Q_{\mathrm{wide}}$，其中扩宽进位保留 $q_W$，在 $W = 6$（`360` 门、`12` 次 `EvalMerge6` 调用、`8` 输出位）与 $W = 64$（`3,840` 门、`4,034` 导线、`128` 次 `EvalMerge6` 调用、`66` 输出位、覆盖 $2^{192}$ 输入态）上的完整合并核验（[@ex-ch38-oqr0-6wire-sliding-cutset-audit]）均以精确的 `u64` 真值表运算逐切口核验。$W=64$ 时投影至低 $64$ 位即得编译器的模 $2^{64}$ 恒等式。两条原语的保真不变量、单次写入核验对合并次序的依赖、冲突掩码变体的保真与单调性、冲突掩码裁决与局部命题推论的等价、单次写入规则对冲突掩码证书的线性模拟（改写器在 `19` 份证书与 `12,000` 份随机证书上逐条执行通过，`NUM`）、两种规则与扩展弗雷格系统的多项式等价、二线切口的不完备性、不经该模拟的鸽巢原理显式证书（冲突掩码规则下 $n(n^3 + 6n^2 + 7n + 10)/8$ 次调用，$n = 2, \dots, 16$ 与 $n = 24, 32, 48, 64$ 逐条执行通过；[附录 S.2](appendix-s.md#sec-appendix-s-2)）、近布尔而不布尔的最小代数的分类（[@rem-ch38-near-boolean-least-size]），以及进位暂存树对阵列乘法器的五线证书（调用数 $21n^2 - 38n - 16nL$，$n = 4, 8, 16, 32, 64$ 在单次写入规则下逐条执行通过）、按加法单元给出的全加器／半加器网络的计数网证书（全加器单元 $5(d+1)^2 + 6d + 10$ 次调用，五种配对在 $n = 4, 8, 16, 32, 64$ 上按冲突掩码规则逐条执行通过；补码操作数的 Baugh–Wooley 乘法器与有符号基 4 布斯乘法器的同类证书在同样五个规模上逐条执行通过，布斯证书的第二段用单次写入规则，其余用冲突掩码规则）、时序归纳三线接口的保真与完备、进位暂存累加器对二进制累加器的证书（冲突掩码规则下 $4W + 2$ 次调用；经影子门改写后单次写入规则下 $23W - 12$ 次调用；$W = 4, 8, 16, 32, 64$ 在两种规则下各自逐条执行通过）同属此层，未在本书形式化；
3. **外部数理逻辑、证明检查器与 EDA 等价性核验文献归属（文献结果，未在本书形式化）**：单一与非门（Sheffer stroke）的布尔功能完备性归属 H. M. Sheffer（*A Set of Five Independent Postulates for Boolean Algebras, with Application to Logical Constants*, *Trans. Amer. Math. Soc.* 14(4), 1913）；Metamath Zero（`.mm0`／`.mmb`）极简公理证明检查框架归属 M. Carneiro（*Metamath Zero: The Cartesian Theorem Prover*, `arXiv:1910.10703`, 2019）；Tseitin 线性子句变换及 `DRAT`／`LRAT` 无公理子句反驳证书分别归属 G. S. Tseitin（1968）、N. Wetzler, M. J. H. Heule & W. A. Hunt Jr.（*DRAT-trim*, *SAT 2014*）与 L. Cruz-Filipe 等人（*Efficient Certified RAT Verification*, *CADE-26*, 2017）；有序二叉决策图（OBDD）、并查集等价合并及与门反相图（AIG）的功能归约（FRAIGing）分别归属 R. E. Bryant（1986）、R. E. Tarjan（1975）与 A. Mishchenko, S. Chatterjee, R. Jiang & R. K. Brayton（*FRAIGs: A Unifying Representation for Logic Synthesis and Verification*, 2005）；AIG 的 $k$-切口扫掠（Cut Sweeping）归属 N. Eén（*Cut Sweeping*, Cadence 技术报告 CDNL-TR-2007-0510, 2007），基于切口的 AIG 改写归属 A. Mishchenko, S. Chatterjee & R. K. Brayton（*DAG-Aware AIG Rewriting*, *DAC 2006*）；阵列、对角与布斯乘法器上二次恒等式的多项式规模正则归结证明及华莱士树乘法器上同类恒等式的 $n^{O(\log n)}$ 规模证明归属 P. Beame & V. Liew（*Toward Verifying Nonlinear Integer Arithmetic*, *J. ACM* 66(3), 2019, 第 22 篇, DOI: [10.1145/3319396](https://doi.org/10.1145/3319396)；初版见 *CAV 2017*, Part II, 238–258, `arXiv:1705.04302`），归结演算不引入新变量，`PositNand` 则可为中间结构命名；乘法器网表中半加器与全加器的逆向识别归属 A. Mahzoon, D. Große & R. Drechsler（*RevSCA: Using Reverse Engineering to Bring Light into Backward Rewriting for Big and Dirty Multipliers*, *DAC 2019*）；输入无法激发的内部取值组合即可满足性（可控性）无关项，基于仿真与 SAT 的节点合并天然利用它们，见 S. M. Plaza, K.-H. Chang, I. L. Markov & V. Bertacco（*Node Mergers in the Presence of Don't Cares*, *ASP-DAC 2007*）；扩展弗雷格系统、证明系统间的多项式模拟及不同联结词集上扩展弗雷格系统的相互模拟归属 R. A. Reckhow（*On the Lengths of Proofs in the Propositional Calculus*, 博士论文, University of Toronto, 1976）与 S. A. Cook & R. A. Reckhow（*The Relative Efficiency of Propositional Proof Systems*, *J. Symbolic Logic* 44(1), 1979，定理 4.5），扩展弗雷格系统中鸽巢原理的多项式规模证明亦见该文；鸽巢原理归结反驳的指数下界归属 A. Haken（*The Intractability of Resolution*, *Theor. Comput. Sci.* 39, 1985, 297–308）；电路弗雷格系统与扩展弗雷格系统的多项式等价归属 E. Jeřábek（*Dual Weak Pigeonhole Principle, Boolean Complexity, and Derandomization*, *Ann. Pure Appl. Logic* 129, 2004，引理 2.4、2.5）；由扩展弗雷格证明构造逐步局部可核对的等价电路链归属 A. Jain & Z. Jin（*Indistinguishability Obfuscation via Mathematical Proofs of Equivalence*, *FOCS 2022*，引理 1）与 J. Krajíček（*Extended Frege Proofs, Circuits and Rewriting*, `arXiv:2606.13367`, 2026，定理 3.3）；除非 RSA 可被多项式规模电路攻破，扩展弗雷格系统不具可行插值，归属 J. Krajíček & P. Pudlák（*Some Consequences of Cryptographical Conjectures for $S^1_2$ and EF*, *Inf. Comput.* 140(1), 1998）；不具可行插值的证明系统不可自动寻证，归属 M. L. Bonet, T. Pitassi & R. Raz（*On Interpolation and Automatization for Frege Systems*, *SIAM J. Comput.* 29(6), 2000，定理 1.1）；近布尔代数（任意两个元素都生成布尔代数），以及其中不布尔者至少有 `16` 个元素这一结论，归属 R. W. Quackenbush（*Near-boolean Algebras I: Combinatorial Aspects*, *Discrete Math.* 10(2), 1974, 301–308, DOI: [10.1016/0012-365X(74)90124-1](https://doi.org/10.1016/0012-365X%2874%2990124-1)）；布尔代数不能只用两个变元写出公理，归属 A. H. Diamond & J. C. C. McKinsey（*Algebras and Their Subalgebras*, *Bull. Amer. Math. Soc.* 53(10), 1947, 959–962, DOI: [10.1090/S0002-9904-1947-08916-3](https://doi.org/10.1090/S0002-9904-1947-08916-3)）；等式逻辑的完备性定理归属 G. Birkhoff（*On the Structure of Abstract Algebras*, *Proc. Cambridge Philos. Soc.* 31(4), 1935, 433–454, DOI: [10.1017/S0305004100013463](https://doi.org/10.1017/S0305004100013463)）；达达压缩树出自 L. Dadda（*Some Schemes for Parallel Multipliers*, *Alta Frequenza* 34, 1965, 349–356）；条件和加法器与 Sklansky 前缀结构出自 J. Sklansky（*Conditional-Sum Addition Logic*, *IRE Trans. Electronic Computers* EC-9(2), 1960, 226–231）；Brent–Kung 前缀加法器出自 R. P. Brent & H. T. Kung（*A Regular Layout for Parallel Adders*, *IEEE Trans. Computers* C-31(3), 1982, 260–264）；Ladner–Fischer 前缀加法器出自 R. E. Ladner & M. J. Fischer（*Parallel Prefix Computation*, *J. ACM* 27(4), 1980, 831–838, DOI: [10.1145/322217.322232](https://doi.org/10.1145/322217.322232)）；华莱士树与 Kogge–Stone 前缀加法器的出处见[§38.44](ch38-s44-spatial-lifting-compiler-translation-validation-and-nc-pcomplete-boundary.md)的文献注记；按列的部分积之和与进位递推出自 D. Ritirc, A. Biere & M. Kauers（*Column-Wise Verification of Multipliers Using Computer Algebra*, *FMCAD 2017*, 23–30, DOI: [10.23919/FMCAD.2017.8102237](https://doi.org/10.23919/FMCAD.2017.8102237)，定义 4 与定理 3）；加法器网络的权守恒（引理 5.4.1）、由它得到的乘法器规格的多项式演算推导（定理 5.7.1）、华莱士树乘法器（末级行波进位）上分配律一类恒等式的 $O(n^2)$ 长割平面证明（§5.9.1）以及把这一证明推广到布斯编码乘法器的开放问题（§8.2 问题 4）出自 V. Liew（*A Path Paved by Proof Complexity Towards Verifying Nonlinear Integer Arithmetic*, 博士论文, University of Washington, 2020）；以代数证书与子句证书合用核验 `64` 位乘法器（表 I 所列十二种结构，含华莱士树、达达树、布斯编码与 Kogge–Stone、Brent–Kung、Ladner–Fischer 等末级加法器）以及把复杂末级加法器替换为行波进位加法器的做法，出自 D. Kaufmann, A. Biere & M. Kauers（*Verifying Large Multipliers by Combining SAT and Computer Algebra*, *FMCAD 2019*, 28–36, DOI: [10.23919/FMCAD.2019.8894250](https://doi.org/10.23919/FMCAD.2019.8894250)）；在与门反相图上成对检出三输入异或与多数函数见 C. Yu, M. Ciesielski & A. Mishchenko（*Fast Algebraic Rewriting Based on And-Inverter Graphs*, *IEEE Trans. CAD* 37(9), 2018, 1907–1911）；以归纳不变量作硬件模型检验证书时的三项条件（初态成立、逐步保持、推出性质）见 E. Yu, A. Biere & K. Heljanko（*Progress in Certifying Hardware Model Checking Results*, *CAV 2021*, LNCS 12760, 363–386，§3 与 §5）；以两路电路信号之间的对应关系作归纳的时序等价核验出自 C. A. J. van Eijk（*Sequential Equivalence Checking Based on Structural Similarities*, *IEEE Trans. CAD* 19(7), 2000, 814–819）；简洁表示下图可达性的 PSPACE 完全性见 J. Feigenbaum, S. Kannan, M. Y. Vardi & M. Viswanathan（*Complexity of Problems on Graphs Represented as OBDDs*, *Chicago J. Theor. Comput. Sci.* 1999, 第 5 篇，定理 7）；固定特征有限域离散对数的拟多项式期望时间算法归属 T. Kleinjung & B. Wesolowski（*Discrete Logarithms in Quasi-Polynomial Time in Finite Fields of Fixed Characteristic*, *J. Amer. Math. Soc.* 35(2), 2022, 581–624, DOI: [10.1090/jams/985](https://doi.org/10.1090/jams/985)，定理 1.1）；
4. **`OQR-0` 纯求值零公理微内核模型与开放 EDA／硅片边界（`MODEL` / `OPEN`）**：五元微内核模型 $\mathfrak{V}_{\mathrm{OQR\text{-}0}}$（[@def-ch38-oqr0-pure-eval-microkernel-model]）将二阶原砖 $\mathcal{B}_2$ 的 `u64` 6 线物理真值表与 `Posit[X]` 导线合并统一为等价核验引擎，依据所述电路语义运行，外加领域公理数为零，属 **`MODEL`**，冲突掩码变体是对其核验规则的一种改写，同属 **`MODEL`**；其他编码与更高基的布斯乘法器及综合优化乘法器的自动桥综合、时序不变量的自动综合与硬化硅片信任根流片验证严格保持红色 **`OPEN`**（[@prob-ch38-oqr0-wide-cutset-multiplier-and-hardware-tcb]）。
:::

---

当求值器与 `6-LUT` 采用相同的输入引脚顺序时，`OQR-0` 在合法六线切口上求得的真值字可直接用作该 LUT 的逻辑初始化字 `INIT`。实际写入 FPGA 仍需布局、布线与器件专用位流封装。[§38.47](ch38-s47-non-von-neumann-spatial-algebraic-architecture-and-6lut-synthesis.md) 给出精确的 `INIT` 实例，并以无 `PC` 的 `ChairTile64` 网格提出一种架构模型。

<a id="oqr0-full-lab"></a>

::: {.viz src="oqr0-pure-eval-zero-axiom-nand-microkernel-sandbox" height="620"}
完整实验室（`OMEGA//OQR-0`）：串联五大纯求值零公理微内核实验卡——`u64-six-basis-64state-truth-cube`（$B_0\dots B_5$ 六基 `64/64` 正交真值立方体）、`pure-eval-modus-ponens-emergence`（两枚 `NAND` 门每步的纯求值假言推理）、`evalmerge6-ctz3-counterexample-hunter`（$\le 6$ 线切口门禁与 $\operatorname{ctz} = 3$ 切口反例定位）、`posit-x-64bit-carrysave-zipper-128evals`（$W = 6 / 64$ 扩宽恒等式 $A + B + C = R + Q_{\mathrm{wide}}$ 的 `14` 门 `Posit[X]` 滑窗拉链，`3,840` 门、`128` 次 `EvalMerge6`、`66/66` 输出合并）及 `three-gen-tcb-mm0-drat-vs-oqr0`（三代验证微内核信任面比较）；支持三维旋转、故障注入与依据抽屉核查。
:::
