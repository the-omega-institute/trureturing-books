# 38.43 `ChairTile64` 程序究竟怎么跑：“纸带机即空间序列化伪时间”的三重时间分解、原生 `u64` 全场并行状态机与 `bit 42` 母子穿喉中断执行 {#sec-ch38-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time}

> “那这个程序要怎么跑呢?但感觉本质上还是纸带机, 做一个寻址映射?或者是并行的? 但本质上一个uint64现在来看就是并行的了, 我的理解纸带机就是时间”

在[§38.42](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md)中，我们把图灵机的一维无限纸带改造成了原生 64 位嵌套的 `Chair44`／三维椅形铺砌立体寻址带（`ChairTile64` 鲁班拱心石原胞与 `ChairAddr64` 二十级望远镜地址字）。紧接着这一空间改造，一个直击计算物理本质的追问立刻摆在面前：**把存储拓扑折成 `Chair44` 之后，程序究竟是怎么跑起来的？如果只是写一个坐标变换函数把一维下标 `i` 映射成三维椅形坐标 `(x, y, z)`，然后依然在 `for` 循环里用单指针一格接一格读写，那岂不是换汤不换药的纸带机？**

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A196**（`TURN-205`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）把单头纸带扫描与字内并行位通道相对照。`ChairTile64` 用掩码移位和布尔运算读取上一轮的状态，一次逻辑更新覆盖全部 64 格。`bit 42` 窗口用于母子交换，回写摘要取自给定轮数后的子字。对障碍固定且无外部输入的单砖，一轮更新无变化即达到不动点。物理延迟与母子传输开销取决于具体实现。循本章四小节体例与四层认识论契约，[§38.43.1](#sec-ch38-43-1) 锚定八项零公理冻结声明（`LEAN ✓ · 无公理`）并建立纸带机步数的三重时间乘积分解；[§38.43.2](#sec-ch38-43-2) 汇集十四项通用冻结声明（组级绿色 `LEAN ✓`），给出 `ChairTile64` 四步并行执行周期、六向边界保护模板（五枚显式掩码，$-Z$ 方向由无符号右移 `w >> 16` 截断）以及 `0x0000000000330033 << 42 = 0xCC00CC0000000000`（$2 \times 21 = 42$）硬件移位定律与 `PEXT`/`PDEP` 母子穿喉机制；[§38.43.3](#sec-ch38-43-3) 对照核验三维自由光锥（`9` 轮逻辑更新对比 `576` 次格点更新）、`bit 21` 必经割点针孔迷宫（`11`  轮逻辑更新对比 `704` 步立体寻址单头纸带伪时间）与双尺度母子协同绕障（子字预算为三轮，回写摘要 `0xF7`），并列出三类执行架构总对照表；[§38.43.4](#sec-ch38-43-4) 封装并行执行模型 $\mathfrak{X}_{\mathrm{ChairExec64}}$、零浮点精确账本、多字内存总线与存算一体开放问题及四层认识论封账。

---

## 38.43.1 八项零公理内核锚点与“纸带机就是时间”的严格分解：扫描伪时间、进位伪时间与局部依赖深度 {#sec-ch38-43-1}

我们首先以本版锁文件中官方声明级公理列表严格为空（`[]`，挂蓝色 **`LEAN ✓ · 无公理`** 徽章）的八项冻结声明为执行语义奠基，涵盖确定性与停机后幂等稳定的自动机步进、有理 2-射流三阶幂零与凯莱腰部展开、赫维茨晶核单位坐标加倍后的模平方、半步三元组的归一化格拉姆行列式、单纯上边缘幂零及劳维尔自应用对角包：

::: {.theorem #thm-ch38-chair-exec64-omega-axiom-free-anchors title="确定性与停机稳定 FRACTRAN 执行语义、有理 2-射流三阶幂零与凯莱腰部展开、赫维茨晶核单位坐标加倍后的模平方等于四、半步三元组的归一化格拉姆行列式、单纯上边缘幂零及劳维尔自应用包（零公理组）" lean="D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1,D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package"}
在本版锁文件解析出的提交与官方声明公理测量后端下，下列八项声明的官方公理列表均严格为空（`[]`）且同时成立：

1. **确定性单步与停机后幂等稳定执行语义**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任一 FRACTRAN 程序，从同一自然数出发的任意两个合法单步转移结果相同。若从 $n$ 运行 $k$ 步后已停机，则任意再运行 $r$ 步仍得到第 $k$ 步的状态。
2. **有理 2-射流三阶幂零与自对偶腰部展开**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）：在精确三槽有理射流环 `Jet2` 中，$(\varepsilon_{\mathrm{jet}}\cdot\varepsilon_{\mathrm{jet}})\cdot\varepsilon_{\mathrm{jet}} \approx \langle 0, 0, 0\rangle$，且凯莱分母倒数在 $t = 1$ 处精确求值为 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；
3. **赫维茨晶核单位坐标加倍后的模平方等于四、半步三元组的归一化格拉姆行列式、单纯上边缘幂零与劳维尔自应用包**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)、[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：每个赫维茨晶核单位坐标加倍后的模平方等于 `4`，指定半步三元组的归一化格拉姆行列式 $\operatorname{detGram3}(\mathtt{Quad4.one},\mathtt{pHalf},\mathtt{qHalf})$ 与 $\frac{1}{4}$ 有理等价，对取值于满足群律的加法交换群的任意一阶上链 $c$，$d_2(d_1 c)$ 在任意四个顶点上的值为零。给定 $f:Y\to Y$ 与目录 $g:A\to A\to Y$，扭转对角线为 $a\mapsto f(g(a,a))$。逃逸等价于这条对角线不在 $g$ 的值域中。若 $f$ 无不动点，则任意这样的目录都无法表示该扭转对角线。另有一个布尔自映射与单元素索引目录的组合不发生逃逸。
:::

::: proof
第 1 款对优先级列表与停机后延步次数作归纳；第 2 款直接化简三槽整数交叉相乘射流并在 $t = 1$ 求值；第 3 款逐项核验赫维茨晶核单位坐标加倍后的模平方、正交半步格拉姆比例、单纯交错和及劳维尔对角逃逸见证。完整证明已由 Lean 内核检验。
:::

依托上述零公理基石，我们首先对题记的第一句论断——**“纸带机就是时间，而一个 `uint64` 本身就是并行的”**——给出严格的复杂度与硬件时间解剖（有限状态更新步数精确计数属 **`手工推导` / `NUM`**；图灵单头机［Turing 1936］与寄存器内并行 SWAR［Fisher & Dietz 1998］属 **`文献结果`**；将单头扫描与所选行波进位链界定为“空间伪时间”、将免进位并行更新轮数作为局部依赖深度属 **`MODEL`**）：

1. **传统串行程序总耗时的三重因子分解（`MODEL` + `手工推导` / `NUM`）**：
   对固定宽度、逐格扫描、每格工作相同的实现，可用三个量组织成本估计。式 (38.43.1) 是该模型的成本分解。扫描次数、组合门深与逻辑迭代轮数使用不同单位，实际时延取决于实现。

   $$
   T_{\mathrm{tape}} \;\sim\; \underbrace{V_{\mathrm{space}}}_{\text{单读写头空间扫描伪时间}} \;\times\; \underbrace{C_{\mathrm{carry}}}_{\text{字内进位传播伪时间}} \;\times\; \underbrace{D_{\mathrm{causal}}}_{\textbf{局部依赖深度}}. \tag{38.43.1}
   $$

   - **第一重伪时间 · 单读写头空间排队扫描 $V_{\mathrm{space}}$**：面对一块同时并存的 $4 \times 4 \times 4 = 64$ 格三维场，宽度为 `1` 的图灵读写头（或单指针 `for (idx = 0..63)` 循环）每推进一代，都必须逐格访问更新 `64` 次（在严格的一维图灵纸带上还需追加在 $\pm 1, \pm 4, \pm 16$ 邻域跨距之间来回倒带的机械移动步）。即便把数组下标换成了精巧的 `Chair44` 立体寻址双射 $\pi : \{0,\dots,63\} \xrightarrow{\sim} [0,4)^3$，只要执行器仍是单指针双缓冲扫描、每一代只读取上一代，这 **$64\times$ 的排队伪时间**便一拍也不会减少！就地改写则不同：本节的波前只增不减，终态逐位不变，所需趟数却取决于扫描次序。无障碍场从 `bit 0` 出发，按下标升序就地扫一趟（`64` 步）即满铺，按降序仍要 `9` 趟（`手工推导` / `NUM`）。趟数有一般公式：从 $s$ 出发在有限图上就地泛洪，可达的格 $v \ne s$ 在第 $1 + \min_{\pi}\operatorname{des}(\pi)$ 趟点亮，其中 $\pi$ 取遍从 $s$ 到 $v$ 的路径，$\operatorname{des}(\pi)$ 是离开 $s$ 之后走到扫描次序更早的格的步数。同一趟之内，点亮只能沿扫描次序向后传；每往前退一次，就得等下一趟。总趟数是各格的最大值，不超过同步更新的轮数，因为 $k$ 步的路径至多退 $k - 1$ 次（`手工推导`）。若第 $i$ 步访问 `bit` $(13i+7) \bmod 64$，无障碍场要 `3` 趟；式（38.43.5）的针孔迷宫同步更新要 `11` 轮，就地扫描按升序、按这一次序、按降序依次要 `5`、`6`、`9` 趟（`NUM`）。
   - **第二重伪时间 · 标量加法器字内进位传播 $C_{\mathrm{carry}}$**：一枚 `u64` 寄存器可同步保存 $64$ 位。本节选用行波进位 `ADD` 作为对照。其最长进位路径逐级连接相邻位（`bit 0 → bit 1 → ... → bit 63`）。超前进位加法器并行计算各位的进位生成与传播信号，再通过分组组合求出进位，采用树形结构可实现对数级逻辑深度。标量 `MUL` 的时延也取决于实现，例如部分积的归约与末级加法器。无论进位电路采用何种拓扑，算术进位均可能跨越正交槽位边界（[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)）。
   - **局部更新的因果深度 $D_{\mathrm{causal}}$**。每轮只读取上一轮的开放格状态。初始种子先与开放格掩码相交，信息每轮最多沿一条开放边传播。到达某格所需的最少轮数是该格到最近开放种子的开放路径距离。

2. **免进位 `u64` 的 64 路同步逻辑更新**：
   逐位布尔运算和掩码移位让一枚 `u64` 表示 64 个同时更新的逻辑格点，省去了逐格扫描和算术进位。这里的一拍指一次全场逻辑更新。处理器上实现该更新仍须执行一组指令。

::: {.viz src="chairtile64-parallel-execution-vs-turing-tape-time-sandbox" preset="tape-pseudo-time-vs-u64-swar-lightcone" height="500"}
“纸带机即空间扫描伪时间”与 `u64` 自由三维光锥（`OMEGA//CHAIR-EXEC64` · `tape-pseudo-time-vs-u64-swar-lightcone`）：对照单读写头双缓冲逐格扫描（`576` 次格点更新）与免进位 `u64` 全场逻辑更新（第 `3` 轮达 `bit 21`、第 `6` 轮达 `bit 42`、第 `9` 轮满铺 `64` 格 `0xFFFFFFFFFFFFFFFF`）（`NUM` / `MODEL`）。
:::

---

## 38.43.2 十四项通用冻结锚点与 `ChairTile64` 四步并行执行周期：六向边界保护模板与 `0x0000000000330033 << 42` 母子穿喉交换 {#sec-ch38-43-2}

为将多级递归自映射页表寻址、物理二进制商余机、事后全表拷贝非预期失效、齐肯多夫无相邻 `1` 自动机与黄金线程单射、四元数非阿贝尔顺序分离、完备记录捏合幂等与副对角相干质量、沃尔什八模态崔矩阵、轴置换不动槽平方律、最短边场直方图、凯莱单位圆与划分商分解锚定于机器验证基础，我们汇集本版锁文件所钉十四项通用冻结声明（挂**组级**绿色 **`LEAN ✓`** 徽章，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch38-chair-exec64-page-divider-pinching-anchors title="递归页表遍历、物理二进制除法器与事后查表失效；齐肯多夫自动机、实线程单射与四元数 FRACTRAN 顺序分离；有限记录捏合幂等、未读正交投影、丢弃相干质量与沃尔什八通道崔矩阵；及轴置换不动槽平方律、最短边场直方图、凯莱单位圆与划分商分解" lean="D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure,D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes,D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
依据本版 `trureturing.lock.json` 所记录的冻结声明签名，下列按四个主题编排的十四项数学定理在其显式假设下同时成立：

1. **递归自映射页表遍历、物理二进制除法器与全表拷贝非预期失效**（[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)）：若 `lookup root selfSlot = root`、`lookup root i = leaf` 且 `lookup leaf j = data`，则从 `root` 出发，`pageWalk` 沿 `[i,j]` 到达 `data`、沿 `[selfSlot,i]` 到达 `leaf`，沿任意有限次重复的 `selfSlot` 回到 `root`。对满足 $a < 2^w$、$0 < d$、$d < 2^w$ 的自然数 $w,a,d$，从 `some (divInitialCfg (fixedBits w a).reverse (fixedBits (w + 1) d) (fixedBits (w + 1) 0))` 出发，迭代 `fun o : Option divMachine.Cfg => o.bind divMachine.step` 恰好 `divPositiveRunTime w` 次，得到 `some (divDoneCfg true (fixedBits (w + 1) d) (fixedBits (w + 1) (a % d)) (fixedBits w (a / d)))`，其中编码了余数和商。对有限且相等可判定的索引集，若比较器的逐点自损失为零且承诺的依赖集合包含全部记录，则表拷贝的事后损失为零，且该承诺在每个索引处都违反非预期性。零损失不足以推出表拷贝对每个自然数值收益函数都有正的事前收益。
2. **齐肯多夫无相邻 `1` 合法性、黄金实线程单射与四元数 `FRACTRAN` 顺序分离**（[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)、[`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective)、[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)）：二进制齐肯多夫基自动机求值返回一个状态当且仅当输入字没有两个相邻的 `1`。`zeckendorfRealThread` 为单射。反序四元数字 `psiXY` 与 `psiYX` 的模方都等于 `unwindDenominator` 的平方。在该分母下，`gateUnwindY` 将 `psiXY` 转移到 `psiX`，在 `psiYX` 上则未启用。
3. **有限记录捏合幂等、未读正交投影、副对角相干质量与沃尔什八通道崔矩阵**（[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)、[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)）：对有限维复矩阵上的有限完备正交投影族，未读捏合是幂等、自伴的希尔伯特—施密特正交投影，其像恰为满足 $P_i X P_j=0$（$i\ne j$）的矩阵。每个 $X$ 分解为捏合部分与正交残差，两者的平方范数之和等于 $X$ 的平方范数。在计算基下对单比特进行捏合时，丢弃部分的平方范数等于同一基下两个副对角矩阵元的模方之和。八维计算基接沃尔什基捏合将 $X$ 映为 $\operatorname{tr}(X)\mathbf I_8/8$，其崔矩阵为 $\mathbf I_{64}/8$，秩为 $64$。全部 $64$ 个分支算子非零、两两希尔伯特—施密特正交，平方范数均为 $1/8$。
4. **轴置换不动槽平方律、最短边场直方图、凯莱单位圆与划分商分解**（[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`frame_shortestBoundary_field_histogram`](lean:D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram)、[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：对有限且相等可判定的标签集，若标签置换 $\sigma$ 与有序对置换 $\pi$ 满足 `Compatible π σ`（对每个 $(i,j)$，$\pi(i,j)$ 为 $(\sigma(i),\sigma(j))$ 或其反序），且 $\pi^3=\mathrm{id}$，则 $\pi$ 的不动有序对数等于 $\sigma$ 的不动标签数的平方。固定标架含 $64$ 个条目，其系数域在 $\mathbb{Q}$ 上的次数为 $1$、$2$、$4$ 的条目分别有 $1$、$21$、$42$ 个。对每个条目 $t$ 及中间域 $\mathbb{Q}\subseteq F\subseteq\mathbb{R}$，$\operatorname{faceField}(t)\subseteq F$ 当且仅当 $t$ 的最短边界具有 $F$ 中的射影系数。对整数对 $(p,q)\ne(0,0)$，有理凯莱坐标的平方和等于 $1$。设 $X$ 非空，且读出与目标概念同以 $X$ 为定义域。目标可经读出分解（存在从读出的陪域到目标类型的恢复函数）当且仅当它从读出的划分拓扑到离散目标空间连续。
:::

::: proof
第 1 款对自槽深度作归纳、核验二进制除法步进并构造非预期反例；第 2 款由齐肯多夫自动机、黄金间隔与四元数整除门证出；第 3 款由正交投影迹恒等式与沃尔什平坦基展开证出；第 4 款由相容性与 $\pi^3=\mathrm{id}$ 下的不动有序对刻画、有限标架穷举、二平方恒等式与原像开集刻画证毕。完整证明由 Lean 内核检验。
:::

在现有 64 位处理器（或 SIMD / GPU / FPGA 阵列）上，一段原生 `ChairTile64` 程序彻底抛弃了 `tape[addr]` 式的单格寻址读写循环，转而在以下**四步空间场并行状态机**上运行（六向边界保护（五枚显式掩码及 $-Z$ 方向的无符号右移截断）、`0x0000000000330033 << 42` 窗口恒等式属 **`手工推导` / `NUM`**；x86 `BMI2` 指令集与位棋盘元胞模板方法属 **`文献结果`**；跨尺度 `bit 42` 穿喉中断执行架构属 **`MODEL`**）：

1. **第一步 · 立体场驻留（整枚 `u64` 即一块 $4 \times 4 \times 4$ 空间原胞）**：
   程序的基本状态变量不再是单比特 `bool` 或进位标量 `int`，而是驻留在物理 `u64` 寄存器中的 `ChairTile64`（位序 $\operatorname{idx}(x,y,z) = x + 4y + 16z$，[§38.42.1](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md#sec-ch38-42-1)）：低段与侧翼 `56 bits`（$M_{\mathrm{body56}} = \mathtt{0x33FF33FFFFFFFFFF}$）同时保有鲁班拱心石与七外臂的上下文场，右上前 `8 bits`（$M_{\mathrm{bin8}} = \mathtt{0xCC00CC0000000000}$，位 `{42,43,46,47,58,59,62,63}`）充当跨尺度二进制吞吐窗。

2. **第二步 · 全场逻辑更新（六向边界保护模板取代 `for` 寻址循环，`手工推导` / `NUM`）**：
   程序不移动任何读写头，而是直接对整枚 `u64` 发射无进位空间邻域算子。在 $\operatorname{idx} = x + 4y + 16z$ 下，$\pm X, \pm Y, \pm Z$ 六向一步平移分别对应位移 $\ll 1, \gg 1, \ll 4, \gg 4, \ll 16, \gg 16$；为严防立方体边界体素在移位时越界串入相邻行或相邻层（伪进位泄漏），只需配五枚固定边墙拦截掩码（每枚 `popcount = 48`，$-Z$ 方向由 `u64` 的无符号右移 `w >> 16` 舍弃 $z=0$ 面并在高位补零）：

   $$
   \begin{aligned}
   M_{\neg X3} &= \mathtt{0x7777777777777777}\;(\text{拦 }x=3\to 0), & M_{\neg X0} &= \mathtt{0xEEEEEEEEEEEEEEEE}\;(\text{拦 }x=0\to 3), \\
   M_{\neg Y3} &= \mathtt{0x0FFF0FFF0FFF0FFF}\;(\text{拦 }y=3\to 0), & M_{\neg Y0} &= \mathtt{0xFFF0FFF0FFF0FFF0}\;(\text{拦 }y=0\to 3), \\
   M_{\neg Z3} &= \mathtt{0x0000FFFFFFFFFFFF}\;(\text{拦 }z=3\text{ 溢出}). & &
   \end{aligned} \tag{38.43.2}
   $$

   给定障碍掩码 $\mathrm{obs}$ 与原始种子 $s$，初始化为 $w_0=s\mathbin{\&}\neg\mathrm{obs}$。在开放波前模型中，输入满足 $w\mathbin{\&}\mathrm{obs}=0$。该式末尾的障碍掩码过滤目标格，并为下一轮保持这个不变量。

   $$
   \begin{aligned}
   \mathcal{F}_{\mathrm{obs}}(w) \;:=\; \Bigl(&w \;\big|\; \bigl((w \mathbin{\&} M_{\neg X3}) \ll 1\bigr) \;\big|\; \bigl((w \mathbin{\&} M_{\neg X0}) \gg 1\bigr) \\
   &\big|\; \bigl((w \mathbin{\&} M_{\neg Y3}) \ll 4\bigr) \;\big|\; \bigl((w \mathbin{\&} M_{\neg Y0}) \gg 4\bigr) \\
   &\big|\; \bigl((w \mathbin{\&} M_{\neg Z3}) \ll 16\bigr) \;\big|\; (w \gg 16)\Bigr) \;\mathbin{\&}\; \neg\mathrm{obs},
   \end{aligned} \tag{38.43.3}
   $$

   每轮逻辑更新覆盖全部 64 格。逐格扫描共检查 $64\times 6=384$ 个候选方向，其中 $96$ 个被边界拦截，开放立方体内共有 $6\times 48=288$ 条有效有向邻边。

::: {.theorem #thm-ch38-chairtile64-voxel-step title="单砖六邻域更新的逐位等价" lean="D5/S3/Combinatorics/Polycubes/ChairTile64Step.read_step"}
给定任意 64 位障碍字和场字。用 $i=x+4y+16z$ 为 $4\times4\times4$ 单砖的体素编号。对每个 $0\le i<64$，式（38.43.3）的第 $i$ 位等于如下逐格更新的结果。若目标格是障碍，结果为零。其余目标格取原场字中自身与砖内所有面邻格的布尔或。
:::

::: proof
按位读取掩码移位，所得源编号与目标编号相差一、四或十六。五枚掩码与无符号右移的高位补零恰好排除越过各个边界面的邻格。最后对障碍字按位取反，再与传播结果按位相与，清除障碍目标格。完整证明由 Lean 内核检查。
:::


::: {.viz src="chairtile64-parallel-execution-vs-turing-tape-time-sandbox" preset="six-wall-antibleed-384-stencil" height="500"}
进位串扰对比六向边界保护模板（`OMEGA//CHAIR-EXEC64` · `six-wall-antibleed-384-stencil`）：以五枚 `popcount = 48` 的显式边墙掩码配 $-Z$ 方向无符号右移 `w >> 16` 截断，在 `384` 个候选方向中拦截 `96` 个越界探测，保留立方体内 `288` 条有向邻边且零越界回绕（`NUM` / `MODEL`）。
:::

3. **第三步 · `0x0000000000330033 << 42` 硬件移位定律与 `PEXT`/`PDEP` 母子穿喉换帧（`手工推导` / `NUM` + `MODEL`）**：
   当程序跨越多尺度嵌套的多个 `u64` 时，右上前那 `8` 位传统二进制区立刻显露出其真正的动力学职责——**连接母 `u64` 与子 `u64` 的逻辑交换窗口**。移位恒等式确定窗口位序，传输与执行延迟取决于具体实现。核查原点第 $0$ 卦限 $[0, 2)^3$ 的 `8-bit` 掩码 $M_{\mathrm{oct0}} = \mathtt{0x0000000000330033}$（位 `{0, 1, 4, 5, 16, 17, 20, 21}`，最远内顶点恰为鲁班拱心石内极 **`bit 21`**）：将 $M_{\mathrm{oct0}}$ 整体左移 **`42 = 2 × 21` 位**（当下核 **`Now = 42`**），逐比特恰好落在右上前二进制读写窗 $M_{\mathrm{bin8}}$ 上：

   $$
   M_{\mathrm{oct0}} \;\ll\; \mathbf{42} \;=\; \mathtt{0x0000000000330033} \;\ll\; 42 \;\equiv\; \mathtt{0xCC00CC0000000000} \;=\; M_{\mathrm{bin8}} \qquad (42 + 21 = 63)! \tag{38.43.4}
   $$

   更一般地，记 `8-bit` 二进制窗口内第 $k \in \{0, \dots, 7\}$ 颗体素相对 `bit 42` 的位偏移表为 $\mathrm{off} = [0, 1, 4, 5, 16, 17, 20, 21]$（满足 $42 + \mathrm{off}_k \in \{42,43,46,47,58,59,62,63\}$），则子 `u64` 中第 $k$ 个 $2\times 2\times 2$ 卦限的掩码恒为 **$M_{\mathrm{oct}}(k) = M_{\mathrm{oct0}} \ll (2\,\mathrm{off}_k)$**（在 $k = 7,\; \mathrm{off}_7 = 21$ 时重现 $2 \times 21 = 42$）。双尺度转移还接收子字轮数预算 $r_{\mathrm{child}}\in\{0,1,2,\dots\}$，即每次分派给定的有限非负整数。调用分为四步。
   - **窗口中断检测（Trap）**。母字每轮测试 `(macro & 0xCC00CC0000000000) != 0`。窗口八位中任何一位置位都会触发子层细化。
   - **穿喉下潜（`PEXT` 抽取 $+$ 卦限膨胀）**：以位抽取算子 $\operatorname{pext}_8(w) := \sum_{k=0}^7 (((w \gg (42+\mathrm{off}_k))\mathbin{\&}1) \ll k) \in \{0,\dots,255\}$（对应 x86 `BMI2` 单条 `PEXT` 指令）抽出 `8-bit` 焦点字节 $b_8$，再按 $\operatorname{inflate}_{8\to 64}(b_8) := \big|_{b_{8,k}=1} (M_{\mathrm{oct0}} \ll (2\,\mathrm{off}_k))$ 广播，再用子字开放格掩码初始化 $c_0=\operatorname{inflate}_{8\to 64}(b_8)\mathbin{\&}\neg\mathrm{obs}_{\mathrm{micro}}$。
   - **微观并行演化**。在子字障碍固定时，从掩码过滤后的 $c_0$ 出发，恰好应用 $r_{\mathrm{child}}$ 次 $\mathcal{F}_{\mathrm{obs}_{\mathrm{micro}}}$，得到 $c_{r_{\mathrm{child}}}$。预算为零时直接取 $c_0$。若要对任意子字障碍与任意窗口字节都让子字跑到不动点，预算取 $32$ 轮足够，取 $31$ 轮则不够，例如障碍字 `0x64782D42E2BF14B9` 配窗口字节 `0x01`（`NUM`，穷举）。所需轮数是从种子出发在开放格中能走到的最大步距，而最短路没有弦，即路上不相继的两格从不面邻，这样的路称为诱导路；反过来，只开放一条诱导路上的格，波前就得逐格走完它，所以最坏轮数等于只有起点落在播种卦限内的最长诱导路的边数。这两步对任意图都成立：使波前改变的轮数等于各开放格到种子的有限步距（只走开放格）的上确界（[`flood_rounds_eq_largest_distance`](lean:D5/S3/Combinatorics/Graph/Distances/FloodRoundsInducedPath.flood_rounds_eq_largest_distance)，`LEAN ✓`）；对非空种子集 $S$，开放格任选时这一轮数的最大值，等于起点在 $S$ 内、其余各点都在 $S$ 外的最长诱导路的边数，图有限时最大值必存在（[`max_flood_rounds_eq_longest_induced_path`](lean:D5/S3/Combinatorics/Graph/Distances/FloodRoundsInducedPath.max_flood_rounds_eq_longest_induced_path)，`LEAN ✓`）。由 [@thm-ch38-chairtile64-voxel-step]，$\mathcal{F}_{\mathrm{obs}}$ 在每个开放格上取该格自身与砖内各面邻格的布尔或，在障碍格上取零；把字看作置位格的集合，这恰是 $4\times4\times4$ 格点图上的一轮扩散（`手工推导`）。种子若可取任意字，由同一定理，最坏轮数就是 $4\times4\times4$ 格点图中最长诱导路的边数 $35$（共 $36$ 格，`NUM`，穷举），障碍字 `0xCA3452E14F0F2870` 配种子 `bit 0` 即达到它。
   - **降秩上浮（卦限求迹 $+$ `PDEP` 原位回写）**。任意子字 $c$ 的 `8-bit` 卦限摘要定义为 $\operatorname{reduce}_{64\to 8}(c) := \sum_{k=0}^7 [ (c \mathbin{\&} (M_{\mathrm{oct0}}\ll 2\mathrm{off}_k)) \neq 0 ] \cdot 2^k$。预算用完时取摘要 $b_8'=\operatorname{reduce}_{64\to 8}(c_{r_{\mathrm{child}}})$，再经逆投射算子 $\operatorname{pdep}_8(b_8') := \sum_{k=0}^7 (((b_8' \gg k)\mathbin{\&}1) \ll (42+\mathrm{off}_k))$（其往返关系见[八位窗口定理](ch38-s48-s02-frozen-anchors-elevator-and-renormalization.md#thm-ch38-chairtile64-window-roundtrips)）经母字开放格掩码过滤后，原位嵌回母字 `bit 42..63` 窗口：$(w_{\mathrm{macro}} \mathbin{\&} M_{\mathrm{body56}}) \mathbin{|} \bigl(\operatorname{pdep}_8(b_8') \mathbin{\&} \neg\mathrm{obs}_{\mathrm{macro}}\bigr)$，母字 `56-bit` 椅形躯体零污染！若只求回写的摘要正确，子字不必跑到不动点：对任意子字障碍与任意窗口字节，$\operatorname{reduce}_{64\to 8}(c_r)$ 从 $r=29$ 起不再变化，取 $28$ 轮则可能不够，例如障碍字 `0x8F28EF4726D3943B` 配窗口字节 `0x01`（`NUM`，穷举）。摘要的第 $k$ 位恰在波前首次进入第 $k$ 卦限的那一轮置位，此后不变，所以由上一步的推理，最坏轮数等于这样一条最长诱导路的边数：它两端所在的卦限都不含路上的其他格（`手工推导`）。若播种卦限内没有障碍，与它面邻的开放格在第一轮就全部点亮，这两种诱导路从第三格起便都不得与它面邻，子字与摘要的最坏轮数分别降为 $27$ 与 $26$（`手工推导` / `NUM`，穷举）。

::: {.viz src="chairtile64-parallel-execution-vs-turing-tape-time-sandbox" preset="bit42-window-shift-pext-pdep-throat" height="500"}
`0x0000000000330033 << 42` 窗口移位定律与 `PEXT`/`PDEP` 母子穿喉（`OMEGA//CHAIR-EXEC64` · `bit42-window-shift-pext-pdep-throat`）：原点卦限左移 $2 \times 21 = 42$ 位精确落入 `0xCC00CC0000000000` 八位窗口；子字按预算 $r_{\mathrm{child}} = 3$ 绕过封闭的第 `3` 卦限后浓缩回写 `0xF7`，母字 `56-bit` 椅身零污染（`NUM` / `MODEL`）。
:::

上面的 $32$ 轮与 $29$ 轮说的都是一次调用，而母字每一轮都会重新调用子字。对母字最后停在哪里，预算还有没有影响？子字又究竟告诉了它什么？答案出人意料：预算只管快慢；母字终态里来自子字的，只有“哪些卦限被整个堵死”，而这不走一步就能从障碍字里读出。

::: {.remark #rem-ch38-child-call-blocked-octants title="母字从子字学到的只有哪些卦限整个堵死（手工推导）"}
设子字障碍 $X$ 任意，母字障碍 $M$ 不含窗口格，种子 $s$ 是母字椅身上的若干开放格。母字每轮先按式（38.43.3）走一步，窗口非空就以预算 $r$ 调用子字并回写，直到不再变化。记 $B$ 为八格全是障碍的卦限之集，$W$ 为 $M$ 加上 $B$ 所对应的窗口格。

1. **预算只管快慢**：对每个 $r\ge0$，母字都停在同一个终态，即单砖以 $W$ 为障碍时从 $s$ 能走到的全部格。$r$ 增大时，所需轮数不增。
2. **只会多报，不会漏报**：把每个母格看作 $2\times2\times2$ 个细格，窗口八格的 $64$ 个细格就是子字的 $64$ 格，其余细格随所在母格开闭。从 $s$ 的细格出发，沿面邻的开放细格能走进的母格，称为真正可达。真正可达的格都在终态里。子字的外壁 $x=0$、$y=0$、$z=0$ 被卦限分成 $12$ 个 $2\times2$ 的入口，每个入口外恰贴着母字椅身的一格。八个卦限按面邻连成立方体图，去掉 $B$ 后分成若干连通块。终态对一切 $M,s$ 都不多报，当且仅当下面两条同时成立：
   - **(A)** 从未堵死卦限的每个入口进去，沿子字的开放格能走到该卦限所在连通块的每个卦限；
   - **(B)** 任意两个不同的入口，若所属卦限在同一连通块，且外贴的两个母格不相邻，则子字内有开放格的路连接它们。
3. **最小的误报**：$X$ 不超过三格时从不多报。$635376$ 种四格障碍中，恰有 $24$ 种会对某组 $M,s$ 多报：或堵满一个入口（$12$ 种），或在一个入口上只留下子字的角格，再堵上这个角格在入口外的那个邻格（$12$ 种）。对这 $24$ 种，只要窗口仍是八位，子字换用任何回写规则，哪怕记得此前收到的全部字节，也不能对一切 $M,s$ 都让母字停在真正可达的那些格上。
:::

预算为 $0$ 时，一次调用只是抹去堵死卦限的窗口位，所以母字走完一轮，正好等于单砖绕开 $W$ 走一步。预算加大，同样轮数之后亮着的格只多不少；可是子字里的路仍只能在面邻的未堵死卦限之间穿行，而面邻的卦限对应相邻的窗口格，所以子字至多替母字提前走完本来就走得到的几步。上下一夹，终态便与预算无关。第 2 条的依据是：细格的路只能经那 $12$ 个入口进出子字，记下每个入口通到哪些卦限、哪些入口彼此相通，真正可达的格就定了。

下文的 `0xF7` 一例里，障碍恰是整个第 `3` 卦限，两条都成立，母字没有误报：从 `bit 0` 出发，预算取 `0` 时第 `9` 轮，取 `1`、`3`、`32` 时第 `7` 轮，都停在 `0xFFFF7FFFFFFFFFFF`（`NUM`）。换成只堵 `bit 0`、`4`、`16`、`20` 四格的障碍字 `0x0000000000110011`，它堵满第 `0` 卦限在 $x=0$ 上的入口。让母字椅身只开放 `bit 41`，即 $(1,2,2)$，并从它出发。第一步点亮 `bit 42`，第 `0` 卦限还有四格开放，于是无论预算多少，窗口最后都是 `0xFF`；可是从 `bit 41` 通向子字的只有这个入口，细格一步也进不去。上面需要 $32$ 轮的障碍字 `0x64782D42E2BF14B9` 也堵满这个入口，又没有堵死任何卦限，在母字眼里便等于没有障碍，误报相同。

所以细尺度的路况并没有传上来。亮起的窗口位只说“这个卦限到了”，不说能从哪个入口出去，母字下一步却会把贴着它的开放格全部点亮。障碍由整卦限组成时，终态准确；障碍更细时，终态可能只是上界。若把每个入口通到哪些卦限、哪些入口彼此相通都交给母字，并让它照此行走，就不会误报。分层寻路保存的正是这类连通关系，见 A. Botea、M. Müller、J. Schaeffer（“Near optimal hierarchical path-finding”, *J. Game Dev.* **1**(1), 7–28, 2004）。合并状态只会多报可达，是模型检验中的一般原理，见 E. M. Clarke、O. Grumberg、D. E. Long（“Model checking and abstraction”, *ACM Trans. Program. Lang. Syst.* **16**(5), 1512–1542, 1994，[doi:10.1145/186025.186051](https://doi.org/10.1145/186025.186051)）。结论只涉及一母一子，不包括 [§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md) 的多级级联。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/95bc6cc87732356f4f24b52acee70313bb777130/experiments/quantum-geometry/ch38-structure-theorems/two-scale-flooding-through-an-eight-bit-window.md)

4. **第四步 · 余数不动点停机与超寄存器规模的物理边界（`手工推导` / `NUM` + `MODEL`）**：
   在障碍掩码固定、没有外部输入的情况下，`(next ^ curr) == 0` 表明整字状态已达不动点。单枚 `u64` 装下 64 格，`AVX-512` 向量可装下 8 个这样的字，32 线程的 GPU warp 每线程处理一个字时可覆盖 2,048 格。超出寄存器容量后，实际吞吐量受访存和调度制约。活跃波前位图可标记发生内部变化或收到边界输入的砖块。

   **相邻砖要交换多少信息（`手工推导` / `NUM`；隔步同步的设置属 `MODEL`）。** 设两砖以一个 $4\times4$ 面相接，其余邻砖全暗。记收方与送方的位场为 $w$ 与 $u$，$h(u)$ 为移到收方对面的送方边界面（[§38.49.1](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md#sec-ch38-49-1)）。收方的下一状态是

   $$
   \mathcal{F}_{\mathrm{obs}}(w) \;\big|\; \bigl(h(u) \mathbin{\&} \neg\mathrm{obs}\bigr).
   $$

   无墙且 $w = 0$ 时它就是 $h(u)$，$2^{16}$ 个边界面给出 $2^{16}$ 个结果，所以单独一步在最坏情形下，每面每方向恰需 `16` 位。双方都已知两砖的墙与 $w$ 时，恰需 $2^m$ 种消息；$m$ 是满足以下条件的收方边界格的个数：它与送方的对应格都不是墙，且它不在 $\mathcal{F}_{\mathrm{obs}}(w)$ 中。

   连续多步时不必每轮交换。设两砖无墙，且没有其他输入。记 $D(S)$ 为面内集合 $S$ 连同其面内邻格，$S_j$ 为送方边界面自行演化 $j$ 步后的点亮集。$r$ 步后，送方在收方距接触面 $k$ 格的层上（$0 \le k < r$）点亮的恰是 $S_{r-1-k}$。可实现的恰是满足 $D(S_{j-1}) \subseteq S_j$ 的链，其中 $S_j = D(S_{j-1})$ 对 $j \ge 4$ 恒成立。因此开头只发一次信时，所需的消息种数 $N_r$（共 $r$ 步）为

   $$
   N_2 = \sum_{S} 2^{\,16 - \lvert D(S)\rvert} = 536453, \qquad N_3 = 1209830, \qquad N_4 = 1899839,
   $$

   依次需 `20`、`21`、`21` 位，两步已少于 `32` 位。$S_0, \dots, S_3$ 决定其后各项，所以保留自身状态的收方只需在开头收到这 `21` 位，就能算出此后每一步。以上推导未形式化，不计入 Lean 验证。

   **`26` 个邻砖并存（`手工推导` / `NUM`；开头同时各发一信属 `MODEL`）。** 设各砖无墙，每块邻砖的信只依自身状态。更新与按位或可交换，收方 $r$ 步后的状态就是各砖单独贡献的并。因此每块邻砖所需的消息种数，恰是它单独贡献的种数，与其余邻砖无关。$r=2,3,4$ 时，面邻砖仍为 $N_r$ 种，棱邻砖为 $16,41,68$ 种，角邻砖为 $1,2,3$ 种。$r=1$ 时只有面邻砖起作用。逐砖取整后，$r=1,2,3,4$ 合计 `96`、`168`、`206`、`226` 位。各砖都知道全部墙时，并的论证照样成立。$r\le3$ 时，墙不提高任何一类的最坏种数。$r=4$ 时，面邻砖的仍不变，角邻砖的最坏种数从 $3$ 升到 $4$，棱邻砖的从 $68$ 升到恰好 $1024$（`手工推导` / `NUM`）。推导上界时，先由距离论证拆去一批墙而不减少种数，再完整搜索余下的墙形。达到它只需八格墙：收发两砖所夹的两块侧砖中，紧贴公共棱的那两列格全部封死，其余格全部开放。步数再多时，仍只计第 $r$ 步后的状态。先看棱邻砖在 $r=5$ 时的最坏种数。收发两砖自身无墙而其余各砖的墙任意时，它恰为 $3565$（计算机辅助的证明），上述八格墙就达到它。墙可放在任何砖中时，它至少为 $3565$，至多为 $2^{16}$（上界为计算机辅助的证明：先由手工证明的引理约简，再按各格是否为墙分支，对全部墙形作完整的分支定界搜索），是否恰为 $3565$ 未定。角邻砖的最坏种数在 $r=5,6,7$ 时恰为 $16,73,4096$（计算机辅助的证明）。面邻砖在 $r=5,6,7$ 时，无墙依次为 $1209830$、$536453$、$65536$ 种：收方只有四层，已看不到 $S_0,\dots,S_{r-5}$（`手工推导` / `NUM`）。这三步中墙会提高最坏种数，适当的墙形依次给出 $1330082$、$747817$、$84338$ 种（`NUM`），确切的最坏种数未定。以上推导未形式化，不计入 Lean 验证。

::: {.viz src="chairtile64-parallel-execution-vs-turing-tape-time-sandbox" preset="xor-fixedpoint-halt-and-active-wavefront" height="500"}
余数不动点停机与活跃波前位图（`OMEGA//CHAIR-EXEC64` · `xor-fixedpoint-halt-and-active-wavefront`）：在障碍固定且无外部输入时以 `(next ^ curr) == 0` 检测单砖整字稳定，并演示多砖场景下按活跃波前位图标记变化砖块的调度模型（`NUM` / `MODEL`）。
:::

---

## 38.43.3 三组精确执行轨迹核验（自由光锥 `9 : 576`、`bit 21` 割点针孔迷宫 `11 : 704` 与母子穿喉 `0xF7`）及三类执行架构总表 {#sec-ch38-43-3}

为把“伪立体单头寻址纸带机”与“原生 `u64` 全场并行状态机”的差异钉死在零含混的可复现数字上，我们在同一块 $[0,4)^3$ 场上对比双缓冲同步语义下的两种执行器——原生并行机每轮逻辑更新调用一次 $\mathcal{F}_{\mathrm{obs}}$，而对照的**伪立体单头纸带机**即便按仿射互素双射寻址表 $\pi(i) = (13i + 7) \bmod 64$（$\gcd(13,64) = 1$，遍历全部 `64` 格模拟立体坐标解码映射）排布存储，单读写头在每一步仍只能解码并写入 `1` 颗体素，扫满一代固定消耗 `64` 次格点更新（以下状态演进代数 $D_{\mathrm{causal}}$ 精确统计状态发生实质推进 `next != curr` 的跃迁轮数；若将末次确认 `next == curr` 的停机核验轮一并计入，则并行轮数与串行步数同步加 $1$ 轮与 $64$ 步，全字更新次数与格点步数之比为 **`1 : 64`**，`手工推导` / `NUM`）：

1. **实测一 · 三维自由空间光锥传播（`9`  轮逻辑更新 vs. `576` 步纸带扫描伪时间）**：
   取无障碍自由场 $\mathrm{obs} = 0$，从原点种子 $w_0 = 1$（`bit 0 = (0,0,0)`）启动：
   - 原生 `u64` 并行机沿三维曼哈顿光锥 $x + y + z \le t$ 同步扩张：第 `2` 轮时拱心石内极 `bit 21`（$(1,1,1)$，$1+1+1=3$）仍为 `0`，**第 `3` 轮**精准点亮 `bit 21`；第 `5` 轮时二进制窗口焦点 `bit 42`（$(2,2,2)$，$2+2+2=6$）仍为 `0`，**第 `6` 轮**精准点亮 `bit 42`；至**第 `9` 轮**点亮对角顶极点 `bit 63`（$(3,3,3)$，$3+3+3=9$），全场填满 `0xFFFFFFFFFFFFFFFF` 并在停机检测 `(next ^ curr) == 0` 下自然终止——推进状态的逻辑更新共 **`9` 轮**（含停机检测共 `10` 轮）；
   - 单头寻址映射纸带机跑出**逐比特完全一致**的终态 `0xFFFFFFFFFFFFFFFF`，却耗费了 **$9 \times 64 = \mathbf{576}$ 步**单格更新伪时间（含停机核验扫带共 `640` 步）！

2. **实测二 · 隔膜仅在 `bit 21` 开孔的三维迷宫（`11`  轮逻辑更新 vs. `704` 步纸带伪时间）**：
   在 `ChairTile64` 中立起一道由 `15` 颗障碍体素组成的三层立体封锁隔膜

   $$
   M_{\mathrm{pinhole15}} \;=\; \mathtt{0x0000000F0FD000F0}, \qquad \operatorname{popcount}(M_{\mathrm{pinhole15}}) \;=\; 4 + 7 + 4 \;=\; \mathbf{15}, \tag{38.43.5}
   $$

   即在底面 $z = 0$ 封死横墙 $y = 1$（`0x00F0`，`4` 格）、在中层 $z = 1$ 封死满足 $y \in \{1, 2\}$ 且 $(x,y,z) \ne (1,1,1)$ 的格点 而**唯独在鲁班拱心石内极点 `bit 21 = (1,1,1)` 留出唯一一格穿喉针孔**（`0x0FD0`，`7` 格）、并在上层 $z = 2$ 封死前檐 $y = 0$（`0x000F`，`4` 格）以堵死从 $y = 0$ 绕过针孔直接攀爬的路径：
   - **真拓扑割点验证**：若将针孔 `bit 21` 一并封死（障碍变为 `0x0000000F0FF000F0`），波前从 `bit 0` 出发将被彻底囚禁在 $z \in \{0,1\}, y = 0$ 的 **`8` 格**前室（`0x00000000000F000F`）内停死，证明 **`bit 21` 是隔膜的唯一开口，也是迷宫的一个割点**！
   - **`11` 轮对比 `704` 步精确对账**：打开 `bit 21` 针孔后，波前在**第 `3` 轮**穿过唯一针孔 `bit 21 = (1,1,1)`，第 `4` 轮涌入上层 `(1,1,2)`，**第 `6` 轮**叩响二进制窗口焦点 `bit 42 = (2,2,2)`，随后在 $z = 2$ 越过隔墙至后沿 $(3,3,2)$（第 `8` 轮）、沿后壁下潜经 $(3,3,1)$（第 `9` 轮）与 $(3,3,0)$（第 `10` 轮），最终于**第 `11` 轮**折返抵达最深死角体素 $(3, 2, 0)$（`bit 11`），填满全部 $64 - 15 = \mathbf{49}$ 颗可达体素（稳态字 $\neg M_{\mathrm{pinhole15}} = \mathtt{0xFFFFFFF0F02FFF0F}$，`popcount = 49`）自然停机！原生 `u64` 并行机仅耗 **`11` 轮**逻辑更新（含停机核验 `12` 轮），而仅做 `Chair` 寻址映射的单头串行纸带机跑出同一枚 `49-bit` 稳态字却必须苦苦扫描 **$11 \times 64 = \mathbf{704}$ 步**（含停机核验扫带 `768` 步）——多出来的 $64\times$ 步数分毫不差正是被单读写头序列化的三维空间！

3. **实测三 · 双尺度母子 `u64` 穿喉中断与 `0xF7` 降秩回写**：
   母字在自由场从 `bit 0` 并行演化至第 `5` 轮时窗口抽取仍为空（$\operatorname{pext}_8(w_5) = \mathtt{0x00}$），**第 `6` 轮**波前恰好叩响 `bit 42` 触发窗口中断（$\operatorname{pext}_8(w_6) = \mathtt{0x01}$）：
   - 对 `0x01`，膨胀字为 `0x0000000000330033`。与子字开放格掩码相交后，第 `0` 卦限 $[0,2)^3$ 的种子保持原样。若输入改为 `0x08`，原始种子全落在封闭的第 `3` 卦限，故子字初态与后续各轮均为零。
   - 在子 `u64` 内封锁第 `3` 卦限障碍 $M_{\mathrm{oct}}(3) = M_{\mathrm{oct0}} \ll 10 = \mathtt{0x00000000CC00CC00}$（`[2,4)×[2,4)×[0,2)`）。子字预算取 $r_{\mathrm{child}}=3$。种子经掩码过滤后运行 **`3` 轮**微观步进，微观波前经上层 $z = 2$ 绕过障碍（`childFinal & M_oct(3) == 0`），到达其余 $7$ 个子卦限。三轮后子字为 `0x037737FF33FF33FF`，56 个开放格点中到达 45 个，`bit 63` 仍为零。
   - $\operatorname{reduce}_{64\to 8}(\mathrm{childFinal})$ 精确浓缩出 **`0xF7`**（$\mathtt{11110111}_2$，即标记第 `3` 卦限以外的七个已到达卦限），经 $\operatorname{pdep}_8(\mathtt{0xF7})$ 原位写回母字 `bit 42..63` 窗口后，$\operatorname{pext}_8(w_{\mathrm{merged}}) = \mathtt{0xF7}$，且母字 `56-bit` 躯体保持 `(w_merged & M_body56) == (w_6 & M_body56)` 零串扰！

4. **三类执行架构运行机制总对照表（`手工推导` / `NUM` + `MODEL`）**：

   | 执行架构维度 | 传统图灵一维纸带机（Turing 1936） | 伪立体单头机（仅做 `Chair` 坐标寻址映射） | 原生 `ChairTile64` 全场并行状态机（本节） |
   | :--- | :--- | :--- | :--- |
   | **状态读写粒度** | 单读写头每步仅读写 `1 bit` | 单指针查表或解码 `(x,y,z)`，每步仍仅改 `1` 格 | **一次逻辑更新覆盖 `u64` 的 `56 + 8` 格** |
   | **空间与更新顺序** | 空间完全排队化为时间（**纸带即扫描伪时间**） | 存储拓扑折为三维，但运行时间仍被单指针串行化 | **64 格同驻一字，逻辑更新轮数对应局部依赖深度 $D_{\mathrm{causal}}$** |
   | **`bit 21` 针孔迷宫演进步数** | $704$ 次单格写入 $+$ 大量跨距机械倒带步 | **$11 \times 64 = 704$ 步**循环迭代与坐标编解码 | **`11` 轮逻辑更新**无分支六向边界保护位逻辑齐射（产出同一 `49-bit` 稳态） |
   | **跨尺度／母子空间调用** | 需维护堆指针或长距重扫纸带段 | 需递归压栈转换多级三维坐标 | **`0x330033 << 42` 锁定 `bit 42..63` 窗口**。`PEXT` 抽取窗口位，子字按预算运行，`PDEP` 回写摘要 |
   | **不动点停机判定开销** | 读写头须扫过全带逐格核对未变标志 | 须遍历 `64` 格累加布尔变更位（`+64` 步） | **在输入固定时，多更新一轮并比较 `(next ^ curr) == 0` 即可判定单砖稳定** |

::: {.viz src="chairtile64-parallel-execution-vs-turing-tape-time-sandbox" preset="bit21-cutvertex-pinhole-maze-11vs704" height="500"}
`bit 21` 割点针孔三维迷宫竞速（`OMEGA//CHAIR-EXEC64` · `bit21-cutvertex-pinhole-maze-11vs704`）：三层隔膜 `0x0000000F0FD000F0` 以 `bit 21` 为唯一开口和迷宫的一个割点（封孔仅达 `8` 格前室）；开孔后整字逻辑更新 `11` 轮对比单头寻址扫描 `704` 步填满全部 `49` 颗开放格 `0xFFFFFFF0F02FFF0F`（`NUM` / `MODEL`）。
:::

---

## 38.43.4 并行执行模型 $\mathfrak{X}_{\mathrm{ChairExec64}}$、零浮点精确核验账本、多字访存开放问题与四层认识论封账 {#sec-ch38-43-4}

我们将 `ChairTile64` 全场并行执行与双尺度 `bit 42` 穿喉换帧机制汇总为正式模型定义，并列出零浮点精确账本与四层认识论边界：

::: {.definition #def-ch38-chairtile64-parallel-execution-model title="ChairTile64 原生 u64 全场并行状态机与双尺度 bit 42 穿喉执行模型（MODEL）"}
在本书 **`MODEL`** 计算动力学与硬件执行层中，**`ChairTile64` 原生并行执行机**定义为五元组

$$
\mathfrak{X}_{\mathrm{ChairExec64}} \;:=\; \bigl(T_{\mathrm{tape}} \mapsto D_{\mathrm{causal}},\; \mathcal{F}_{\mathrm{obs}},\; M_{\mathrm{oct0}} \ll 42 = M_{\mathrm{bin8}},\; (\operatorname{pext}_8, \operatorname{inflate}_{8\to 64}, \operatorname{reduce}_{64\to 8}, \operatorname{pdep}_8),\; \mathcal{H}_{\oplus = 0}\bigr), \tag{38.43.6}
$$

其中：

1. **伪时间剥离投影 $T_{\mathrm{tape}} \mapsto D_{\mathrm{causal}}$**：在单枚无进位 `u64` SWAR 视界内同步消解单读写头空间扫描因子 $V_{\mathrm{space}} = 64$ 与所选行波加法器的进位链延迟 $C_{\mathrm{carry}}$，以逻辑更新轮数衡量局部依赖深度 $D_{\mathrm{causal}}$；
2. **六向防泄漏全场算子 $\mathcal{F}_{\mathrm{obs}}$**。五枚显式掩码与 $-Z$ 方向的无符号右移共同保护六向边界。种子先经开放格掩码过滤。式（38.43.2）–（38.43.3）在每轮只从开放格传播，再过滤目标格，保持 $w\mathbin{\&}\mathrm{obs}=0$。
3. **`Now = 42` 窗口移位硬件定律 $M_{\mathrm{oct0}} \ll 42 = M_{\mathrm{bin8}}$**：将原点卦限 `0x0000000000330033`（跨 `bit 0..21`）经 $2 \times 21 = 42$ 位左移精确锁定至右上前 `8-bit` 二进制读写窗 `0xCC00CC0000000000`（跨 `bit 42..63`）；
4. **母子 `u64` 穿喉交换管线 $(\operatorname{pext}_8, \operatorname{inflate}_{8\to 64}, \operatorname{reduce}_{64\to 8}, \operatorname{pdep}_8)$**：此转移以有限非负整数 $r_{\mathrm{child}}$ 为子字轮数预算。非零窗口触发细化后，先按子字障碍掩码过滤广播种子，再执行恰好 $r_{\mathrm{child}}$ 轮子字更新。取所得子字的卦限摘要，按母字障碍掩码过滤后回写母窗。
5. **余数不动点停机判据 $\mathcal{H}_{\oplus = 0}$**：用 `(next ^ curr) == 0` 检查输入固定时单砖状态是否稳定。多砖调度还需跟踪入站边界更新。
:::

::: {.example #ex-ch38-chairtile64-parallel-vs-turing-tape-audit title="bit 42 硬件窗口移位定律、PEXT/PDEP 256 态完备互逆、自由光锥 9 : 576、bit 21 割点针孔迷宫 11 : 704 与母子穿喉 0xF7 回写的零浮点精确账本（手工推导 / NUM）"}
本节的位掩码恒等式、串并双机等价性与跨尺度穿喉轨迹均以精确 64 位整数运算核实（`手工推导` / `NUM`）：

| 并行执行核验维度 | 显式算子与测试配置 | 零浮点精确结果 |
| :--- | :--- | :--- |
| **`bit 42` 窗口移位与 `PEXT`/`PDEP`** | $M_{\mathrm{oct0}} = \mathtt{0x0000000000330033}$，$b \in \{0,\dots,255\}$ | $M_{\mathrm{oct0}} \ll \mathbf{42} = \mathtt{0xCC00CC0000000000} = M_{\mathrm{bin8}}$（$2\times 21 = 42$）；$\operatorname{pext}_8(\operatorname{pdep}_8(b)) = b$ 于 **`256 / 256`** 态恒成立 |
| **六向边界保护模板** | 五枚显式掩码 $M_{\neg X3}, M_{\neg X0}, M_{\neg Y3}, M_{\neg Y0}, M_{\neg Z3}$，$-Z$ 方向用无符号右移 `w >> 16` | 每枚掩码精确 `popcount = 48`（屏蔽对应边界面 $16$ 格），`384` 个候选方向中 `96` 个由边界拦截，剩余 **`288`** 条有效有向邻边，无越界回绕 |
| **自由场三维光锥竞速** | $\mathrm{obs} = 0$，种子 $w_0 = 1$（`bit 0`），双缓冲串行表 $\pi(i)=(13i+7)\bmod 64$ | 第 **`3`** 轮达 `bit 21`、第 **`6`** 轮达 `bit 42`、第 **`9`** 轮满铺 `64` 格（`0xFFFFFFFFFFFFFFFF`）；串并终态逐位一致，演进步数 **`9` 轮 vs. `576` 步**（`1 : 64`） |
| **`bit 21` 割点针孔三维迷宫** | $M_{\mathrm{pinhole15}} = \mathtt{0x0000000F0FD000F0}$（`15` 障，`bit 21` 唯一针孔） | 封死 `bit 21` 仅达 `8` 格；开孔后第 `3` 轮穿 `bit 21`、第 `6` 轮达 `bit 42`、第 **`11`** 轮达 `(3,2,0)` 填满 **`49`** 格（`0xFFFFFFF0F02FFF0F`），**`11` 轮 vs. `704` 步** |
| **双尺度母子 `u64` 穿喉协同** | 母 `6` 轮触发中断 $\to$ 子字种子掩去第 `3` 卦限 `0x00000000CC00CC00` 后按预算 $r_{\mathrm{child}}=3$ 更新 | 第 `5→6` 轮窗口 `0x00 → 0x01`；子绕障后浓缩回写 **`0xF7`**（七个已到达卦限的摘要），母字 `56-bit` 躯体 **`0`** 位污染 |
:::

::: {.problem #prob-ch38-chair-exec64-memory-wall-and-pim-fabric title="超寄存器规模下主存总线冯·诺依曼带宽墙、跨块六邻域边界缝合开销与三维存算一体（PIM / FPGA）晶格综合实测（OPEN）"}
当 `ChairTile64` 并行状态机从寄存器内（单枚 `u64` 或 `AVX-512` 寄存器组）扩展至宏观百万体素级工程负载时，三项系统与硬件课题严格保持开放（`OPEN`）：

1. **主存带宽墙（Memory Wall）对多块 `ChairTile64` 波次调度的实测吞吐限制**：一旦活跃原胞总规模超出 CPU 寄存器文件与 L1/L2 缓存容量，主存总线的有限位宽仍会将块间加载重新分批化；活跃波前位图调度相对常规 GPU `3D` 纹理模板内核（CUDA / Metal Stencil Kernels）的真实加速比与带宽利用率尚待实测；
2. **同尺度相邻砖边界面交换的联合信息量与实现开销。** 跨砖模板更新需另行交换对应 $4 \times 4$ 边界面的状态。单独一步在最坏情形下每面每方向恰需 `16` 位，两块无墙砖连续多步时可以更少，见[§38.43.2](#sec-ch38-43-2)。式（38.43.4）仅描述八位母子摘要，不能代替这一交换。[§38.43.2](#sec-ch38-43-2)还给出无墙时 `26` 个邻砖并存、隔 $r\le4$ 步同步、各发一次信的最小信息量。各砖都知道全部墙时，$r\le4$ 的最坏消息种数均已确定。$r=5,6,7$ 的已知值与上下界也列在该处。以下最坏种数的确切值尚未确定：$r=5$ 时面邻砖的，以及收发两砖也可有墙时棱邻砖的（后者是否恰为 $3565$ 未定）；$r=6,7$ 时面邻砖与棱邻砖的；$r\ge8$ 时各类邻砖的。墙只为所在的砖所知，或允许转发与多轮通信时，最小信息量也未确定；SIMD 或 GPU 寄存器洗牌的开销仍待实测。
3. **三维存算一体（3D PIM）与 FPGA 原生无进位 `ChairTile64` 晶格流片**：将无进位 $\mathcal{F}_{\mathrm{obs}}$ 与 `bit 42` 穿喉端口直接综合到大规模 FPGA LUT 网络或三维堆叠存算一体芯片上以彻底消除主存搬运总线，仍属待实证的开放硬件工程。
:::

::: {.remark #rem-ch38-chairtile64-parallel-execution-epistemic-boundary title="图灵单头纸带机、元胞自动机硬件、SWAR 位棋盘与 BMI2 PEXT/PDEP 指令集文献归属及四层认识论封账"}
本节严格恪守全书四层认识论边界契约（对应原始命题总账 **[A196](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-205`］；外部计算模型、元胞自动机与处理器指令集文献归属第 3 款，超寄存器主存带宽墙与三维存算一体硬件落地保持第 4 款及 [@prob-ch38-chair-exec64-memory-wall-and-pim-fabric] 的 `OPEN` 状态）：

1. **机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch38-chair-exec64-omega-axiom-free-anchors] 的 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方公理列表全为 `[]`）与 [@thm-ch38-chair-exec64-page-divider-pinching-anchors] 的 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）严格覆盖其各自陈述的定理结论。[八位窗口定理](ch38-s48-s02-frozen-anchors-elevator-and-renormalization.md#thm-ch38-chairtile64-window-roundtrips)给出抽取与回写的两条往返恒等式。
2. **零浮点精确位棋盘执行与串并竞速账本（`手工推导` / `NUM`）**：原点卦限移位恒等式 `0x0000000000330033 << 42 = 0xCC00CC0000000000`（$2 \times 21 = 42$）、六向边界保护（五枚 `popcount = 48` 的显式掩码及 $-Z$ 方向的无符号右移截断）、自由三维光锥里程碑（第 `3` 轮 `bit 21`、第 `6` 轮 `bit 42`、第 `9` 轮满铺 `64` 格对比单头寻址纸带 `576` 步）、`bit 21` 真割点针孔迷宫 `0x0000000F0FD000F0`（封孔仅达 `8` 格，开孔 `11`  轮逻辑更新填满 `49` 格 `0xFFFFFFF0F02FFF0F` 对比单头寻址纸带 `704` 步）以及双尺度母子穿喉在子字预算为三轮时回写 `0xF7` 且母字 `56-bit` 躯体零污染（[@ex-ch38-chairtile64-parallel-vs-turing-tape-audit]）均由正文精确 64 位整数位运算完备核实；
3. **外部计算理论、元胞自动机与微处理器指令集文献归属（文献结果，未在本书形式化）**：单读写头一维纸带串行图灵机与线性存储程序总线瓶颈分别归属 A. M. Turing（1936）与 J. von Neumann（1945，以及 J. Backus 1977 图灵奖演说对“冯·诺依曼瓶颈”的经典界定）；同步空间并行元胞自动机与专用硬件元胞自动机（CAM）归属 J. von Neumann（1966）、J. H. Conway（1970）与 T. Toffoli & N. Margolus（*Cellular Automata Machines*, MIT Press, 1987）；寄存器内并行 SWAR 与无进位位棋盘邻域掩码移位算法归属 R. J. Fisher & H. G. Dietz（1998）、D. E. Knuth（*TAOCP* Vol. 4A, 2011）与 H. S. Warren Jr.（*Hacker's Delight*, 2012）；硬件位域并行抽取与投射指令 `PEXT` / `PDEP` 遵循 Intel `BMI2` 指令集架构规范（*Intel 64 and IA-32 Architectures Software Developer's Manual*）；
4. **“纸带即伪时间”与 `ChairTile64` 并行因果时间模型及开放工程边界（`MODEL` / `OPEN`）**：五元模型 $\mathfrak{X}_{\mathrm{ChairExec64}}$（[@def-ch38-chairtile64-parallel-execution-model]）将图灵单头扫描与行波进位链诠释为被序列化的空间伪时间、以 `ChairTile64` 的逻辑更新衡量局部依赖深度，并给出 `bit 42` 窗口按子字轮数预算交换的规则属 **`MODEL`**；超寄存器规模下的主存带宽瓶颈、跨块洗牌延迟与三维存算一体流片实测严格保持红色 **`OPEN`**（[@prob-ch38-chair-exec64-memory-wall-and-pim-fabric]）。
:::

---

针孔迷宫的两种实现更新同一个状态序列。逐格实现用了 `704` 次格点更新，整字实现用了 `11` 次全场逻辑更新。跨尺度时，`0x0000000000330033 << 42` 确定了 `PEXT` 与 `PDEP` 使用的八位窗口。

既然原生 `ChairTile64` 状态机能够在单枚 `u64` 上剥离单头扫描与进位伪时间，一个紧随其后的软件工程核心问题随之浮现：**人类几十年来写下的海量传统命令式与函数式程序（充满 `for` 循环、`if-else` 跳转与一维标量加法），能不能被编译器自动翻译到 `OQR-64`／`ChairTile64` 上运行，哪些内核能受益，各自又受到哪些依赖的约束？** 这正是下一节[§38.44 从传统命令式程序到 `OQR-64` 的空间升维编译](ch38-s44-spatial-lifting-compiler-translation-validation-and-nc-pcomplete-boundary.md)即将展开的主题。

<a id="chair-exec64-full-lab"></a>

::: {.viz src="chairtile64-parallel-execution-vs-turing-tape-time-sandbox" height="620"}
完整实验室（`OMEGA//CHAIR-EXEC64`）：串联五大 `ChairTile64` 全场并行执行实验卡——`tape-pseudo-time-vs-u64-swar-lightcone`（自由三维光锥 `9` 轮逻辑更新对比 `576` 步单头扫描）、`six-wall-antibleed-384-stencil`（五枚 `popcount = 48` 显式边墙掩码配 $-Z$ 无符号右移截断的 `288` 有向邻边模板）、`bit21-cutvertex-pinhole-maze-11vs704`（`bit 21` 割点针孔迷宫 `11` 轮对比 `704` 步）、`bit42-window-shift-pext-pdep-throat`（`0x330033 << 42` 窗口移位与 $r_{\mathrm{child}} = 3$ 回写 `0xF7`）及 `xor-fixedpoint-halt-and-active-wavefront`（`(next ^ curr) == 0` 单砖稳定检测与活跃波前位图）；支持三维旋转、`NUM`／`MODEL` 双透镜与 `OPEN` 边界抽屉核查。
:::
