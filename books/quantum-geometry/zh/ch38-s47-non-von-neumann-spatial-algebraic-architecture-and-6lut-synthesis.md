# 38.47 迈向非冯·诺依曼空间代数计算机体系结构：五项架构对照、`OQR-0` 真值字与逻辑 `6-LUT` `INIT`（`0x82D7D7D77D282828`）及拟议的无 `PC` `ChairTile64` 网格 {#sec-ch38-non-von-neumann-spatial-algebraic-architecture-and-6lut-synthesis}

> “系统性推翻 1945 年《EDVAC 报告初稿》冯·诺依曼架构五大支柱，贯通商用寄存器寄生非冯飞地与原生空间硅片恒等式——`OQR-0` 算出的 6 线 `uint64` 真值表字在可重构硅片上逐比特即为硬件 `6-LUT` 空间单元的 `64-bit` SRAM 配置比特流（`0x82D7D7D77D282828`），并由无 `PC` 自定时 `ChairTile64` 网格乱序汇流收官。”

从[§38.20](ch38-s20-u64-processor-octarcon64-four-mode-alu-isomorphism.md)初探 64 位寄存器的四模式编码，到[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)–[§38.46](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md)逐层建成裸 $(2, \cdot^3)$ 正交张量代数、素数轴间免进位的 `PrimeZeck64`、正交商余计算理论（$\mathbf{OQRC}$）、`Chair44` 立体寻址纸带、`ChairTile64` 全场并行因果引擎、四步去序列化空间升维编译器、无指针三维同像语言 `OrthoLisp-64` 以及零公理纯求值验证微内核 `OQR-0`，这条计算探索链条自然引出一个体系结构问题：**当我们用空间场、进位暂存等专用算术、无指针表示与有界真值表核验替换所选对照中的纸带扫描、行波进位、堆指针与演绎验证时，会得到怎样的架构？**

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A200**（`TURN-209`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）提出了一种架构设想。`385` 次总线传输、`257` 次取指与 `256` 次 `PC` 地址跳变均为本节五指令虚拟机 `VonNeumannVM` 逐格取反扫描的计数。对驻留寄存器的 `u64` 整字取反一次，得到相同的 64 个输出位。[§38.46](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md) 的六输入真值在输入引脚顺序相同时与逻辑 `6-LUT` `INIT` 逐位相同。本节的两个与非门锥均给出 `0x82D7D7D77D282828`。题记中的位流恒等式在逻辑初始化字层面成立，写入器件还需要布局、布线与器件专用位流封装。三砖网格是拟议的执行模型，本节给出两条精确的调度轨迹。循本章四小节体例与四层认识论契约，[§38.47.1](#sec-ch38-47-1) 锚定八项零公理冻结声明（`LEAN ✓ · 无公理`），计量虚拟机的传输与控制开销，并说明取反扫描的地址范围不变量以及共享内存中的指令与数据解释规则；[§38.47.2](#sec-ch38-47-2) 汇集十四项通用冻结声明（组级绿色 `LEAN ✓`），给出拟议的两阶段实现路径及相同输入顺序下的逻辑 `6-LUT` `INIT` 恒等式；[§38.47.3](#sec-ch38-47-3) 核验无 `PC` 三砖 `ChairTile64` 网格模型在两种调度下的汇流，并给出五大计算机体系结构范式全景对照矩阵；[§38.47.4](#sec-ch38-47-4) 汇总非冯空间代数架构模型 $\mathfrak{A}_{\mathrm{NonVN}}$、零浮点核验总账、原生空间芯片互连与 I/O 桥开放课题及四层认识论封账，并为[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)–[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)的分形同构多速率层级与可重整化同像原胞自动机铺平底座。

---

## 38.47.1 八项零公理内核锚点、五项架构对照与 `VonNeumannVM` 扫描实例 {#sec-ch38-47-1}

我们首先将自应用同像逃逸、确定性与停机幂等稳定演化、有理二阶射流三阶幂零、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方与单纯上边缘闭合锚定于本版锁文件中官方声明级公理列表严格为空（`[]`，挂蓝色 **`LEAN ✓ · 无公理`** 徽章）的八项冻结声明：

::: {.theorem #thm-ch38-non-vn-omega-axiom-free-anchors title="劳维尔自应用逃逸包、确定性与停机稳定 FRACTRAN 步进、有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零（零公理组）" lean="D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1"}
在本版锁文件解析出的提交与官方声明公理测量后端下，下列八项声明的官方公理列表均严格为空（`[]`）且同时成立：

1. **劳维尔自应用片段与静态目录逃逸**（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：给定 $f:Y\to Y$ 与目录 $g:A\to A\to Y$，扭转对角线为 $a\mapsto f(g(a,a))$。逃逸等价于这条对角线不在 $g$ 的值域中。若 $f$ 无不动点，则任意这样的目录都无法表示该扭转对角线。另有一个布尔自映射与单元素索引目录的组合不发生逃逸。
2. **确定性状态演化与停机不动点自发静默**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任一 FRACTRAN 程序，从同一自然数出发的任意两个合法单步转移结果相同。若从 $n$ 运行 $k$ 步后已停机，则任意再运行 $r$ 步仍得到第 $k$ 步的状态。
3. **有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)）：三槽有理射流满足 $\varepsilon_{\mathrm{jet}}^3 \approx \langle 0,0,0\rangle$ 与 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，指定半步三元组的归一化格拉姆行列式 $\operatorname{detGram3}(\mathtt{Quad4.one},\mathtt{pHalf},\mathtt{qHalf})$ 与 $\frac{1}{4}$ 有理等价，赫维茨晶核单位坐标加倍后的模平方等于 `4`，对取值于满足群律的加法交换群的任意一阶上链 $c$，$d_2(d_1 c)$ 在任意四个顶点上的值为零。
:::

::: proof
第 1 款在自应用对角元 $a \mapsto f(h(a)(a))$ 上反证；第 2 款对优先级表与停机后步数作归纳；第 3 款逐项核验三槽交叉相乘射流、半步格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方与单纯交错和。完整证明已由 Lean 内核检验。
:::

1977 年图灵奖得主约翰·巴克斯（John Backus）在著名演讲《程序设计能否从冯·诺依曼风格中解放出来？》中指出，处理器与内存之间一次传送一个字的通道构成了**冯·诺依曼瓶颈（von Neumann Bottleneck）**。我们用一台极简五指令存储程序虚拟机 `VonNeumannVM` 逐个取反 64 个布尔格点，并据此计量这台虚拟机的传输与控制开销（EDVAC 存储程序模型与巴克斯瓶颈批判［von Neumann 1945; Backus 1978］属 **`文献结果`**；`385 / 257 / 256` 次总线传输、取指与 `PC` 地址跳变计数属 **`手工推导` / `NUM`**；五大支柱向 $\mathbf{OQRC}$ 的系统替代映射属 **`MODEL`**）：

1. **五指令虚拟机逐格取反 64 次耗费 `385` 次中央总线传输、`257` 次取指与 `256` 次 `PC` 地址跳变（`手工推导` / `NUM`）**：
   在线性内存 `mem[0..68]` 中，地址 `0..4` 存放五条循环程序指令：`mem[0] = instrLoadInd`（取指 $1$ 次 $+$ 按地址 `5 + idx` 读数据 $1$ 次 $= 2$ 次总线传输）、`mem[1] = instrTransform`（将读出的布尔值 $b$ 变为 $1-b$，取指 $1$ 次 $= 1$ 次总线传输）、`mem[2] = instrStoreInd`（取指 $1$ 次 $+$ 按地址 `5 + idx` 写回数据 $1$ 次 $= 2$ 次总线传输）、`mem[3] = instrIncJumpLt`（取指 $1$ 次并递增 `idx`，在 `idx < 64` 时跳回 `PC = 0`，$= 1$ 次总线传输）以及 `mem[4] = instrHalt`（循环结束后取指停机 $= 1$ 次总线传输）；地址 `5..68` 存放 `64` 个布尔格点，每格存 `0` 或 `1`，`idx` 从 `0` 开始。
   - 扫过 `64` 个独立空间格点一遍需要 $64 \times 4 + 1 = \mathbf{257}$ 次取指。取指地址序列重复 `0, 1, 2, 3` 共 64 次，最后取指地址为 `4`。每对相邻取指地址均不同，因此共有 $257 - 1 = \mathbf{256}$ 次 `PC` 地址跳变。中央内存总线共传输 $64 \times (2 + 1 + 2 + 1) + 1 = \mathbf{385}$ 个机器字。
   - 将相同输入打包为驻留寄存器的 `u64` 字 `w`，格点 `idx` 对应第 `idx` 位。执行一次整字取反 `~w`，每个输入位 $b$ 都变为 $1-b$，输出与虚拟机逐格扫描完全一致。输入和输出均驻留寄存器时，取反无须加载或写回格点数据。取指与物理延迟取决于具体实现。

   六邻域模板是另一项工作负载。每格输出依赖该格及其边界内面邻居的上一轮状态，并用掩码排除障碍格。单砖上，六向受保护移位与布尔运算从上一轮的整字状态计算一轮逻辑更新。直接逐格计算模板时，既要读本格，也要读邻居。[§38.43.2](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md#sec-ch38-43-2)

2. **取反扫描的地址范围与共享内存中的字解释**
   数据地址 `5..68` 与指令地址 `0..4` 始终互不重叠，这是这台极简虚拟机取反扫描的不变量。在共享内存中，机器如何把一个字解释为指令或数据，由其设计决定。例如，在 1945 年的 EDVAC 设计中，一个标准数可自动充当立即传送指令。[von Neumann 1945，§15.3(γ)](https://web.mit.edu/STS.035/www/PDFs/edvac.pdf#page=46)在 `OrthoLisp-64`（[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md)）中，单字直接保存语法与帧值，由槽位决定 `4-bit` 码的含义。根 `META_EVAL`（`0xF`）仅分派[§38.45.2](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md#sec-ch38-45-2) 所列的五个原始数据码。

3. **五项架构特征及其拟议替代方案（`MODEL`）**：
   - **支柱一（CPU–内存分离总线）$\longrightarrow$ 计算即存储的 `ChairTile64` 原位并行场**（逻辑更新期间格点数据驻留寄存器）；
   - **支柱二（全局顺序 `PC`）$\longrightarrow$ 无 `PC` 商余自定时数据流**（`(next ⊕ curr) == 0` 检查局部状态是否稳定）；
   - **支柱三（以所选行波进位标量 ALU 为对照）$\longrightarrow$ 裸 `(2, ·³)` 正交连线、`MUX64`、`Posit[X]` 进位暂存与 `PrimeZeck64`**：在逐位并行阶段避免沿整字串行传播进位；
   - **支柱四（无类型一维存储程序）$\longrightarrow$ `ChairAddr64` 三维榫卯无指针寻址配 `OrthoLisp-64` `bit 3` 克莱因同像极性隔离**；
   - **支柱五（盲算执行与事后外部验证分裂）$\longrightarrow$ `OQR-0` 计算即零公理物理真值证明**。

::: {.viz src="non-von-neumann-oqr-spatial-6lut-fabric-sandbox" preset="edvac-385bus-257pc-vs-chairtile64-1tick" height="500"}
中央总线逐格取反扫描与驻留寄存器原位取反（`OMEGA//NON-VN-6LUT` · `edvac-385bus-257pc-vs-chairtile64-1tick`）：五指令虚拟机 `VonNeumannVM` 在地址互不重叠的 `mem[0..4]` 与 `mem[5..68]` 上逐格取反 `64` 个布尔值，耗费 `385` 次中央总线传输、`257` 次取指与 `256` 次 `PC` 地址跳变；对驻留寄存器的 `u64` 执行一次整字取反 `~w` 得到相同的 `64` 个输出位（`NUM` / `MODEL`）。
:::

---

## 38.47.2 十四项通用冻结锚点与两阶段实现设想及同序逻辑 `6-LUT` `INIT`（`0x82D7D7D77D282828`） {#sec-ch38-47-2}

为将物理二进制商余机、递归自映射页表路由、事后全表拷贝非预期失效、齐肯多夫自动机与实线程单射、四元数 `FRACTRAN` 非对易顺序分离、$2\times 2$ 行列式乘性、有限记录未读捏合幂等与相干质量、沃尔什八通道崔矩阵、相容置换不动槽平方律、凯莱单位圆与读出商分解纳入严格锚定，我们汇集本版锁文件所钉十四项通用冻结声明（挂**组级**绿色 **`LEAN ✓`** 徽章，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch38-non-vn-lut6-confluence-anchors title="物理二进制除法器、递归页表遍历与事后查表失效；齐肯多夫自动机、实线程单射与四元数 FRACTRAN 顺序分离；行列式乘性、有限记录捏合幂等、未读正交投影与相干质量；及沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解" lean="D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure,D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes,D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
依据本版 `trureturing.lock.json` 所记录的冻结声明签名，下列按四个主题编排的十四项数学定理在其显式假设下同时成立：

1. **物理二进制商余机、递归自映射页表遍历与静态查表非预期失效**（[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)）：对满足 $a < 2^w$、$0 < d$、$d < 2^w$ 的自然数 $w,a,d$，从 `some (divInitialCfg (fixedBits w a).reverse (fixedBits (w + 1) d) (fixedBits (w + 1) 0))` 出发，迭代 `fun o : Option divMachine.Cfg => o.bind divMachine.step` 恰好 `divPositiveRunTime w` 次，得到 `some (divDoneCfg true (fixedBits (w + 1) d) (fixedBits (w + 1) (a % d)) (fixedBits w (a / d)))`，其中编码了余数和商。若 `lookup root selfSlot = root`、`lookup root i = leaf` 且 `lookup leaf j = data`，则从 `root` 出发，`pageWalk` 沿 `[i,j]` 到达 `data`、沿 `[selfSlot,i]` 到达 `leaf`，沿任意有限次重复的 `selfSlot` 回到 `root`。对有限且相等可判定的索引集，若比较器的逐点自损失为零且承诺的依赖集合包含全部记录，则表拷贝的事后损失为零，且该承诺在每个索引处都违反非预期性。零损失不足以推出表拷贝对每个自然数值收益函数都有正的事前收益。
2. **齐肯多夫无相邻 `1` 合法性、黄金实线程单射与四元数 `FRACTRAN` 顺序分离**（[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)、[`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective)、[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)）：二进制齐肯多夫基自动机求值返回一个状态当且仅当输入字没有两个相邻的 `1`。`zeckendorfRealThread` 为单射。反序四元数字 `psiXY` 与 `psiYX` 的模方都等于 `unwindDenominator` 的平方。在该分母下，`gateUnwindY` 将 `psiXY` 转移到 `psiX`，在 `psiYX` 上则未启用。
3. **行列式乘性同态、有限记录捏合幂等、未读正交投影与副对角相干质量**（[`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)）：整数 $2\times 2$ 矩阵的行列式保持乘法。对有限维复矩阵上的有限完备正交投影族，未读捏合是幂等、自伴的希尔伯特—施密特正交投影，其像恰为满足 $P_i X P_j=0$（$i\ne j$）的矩阵。每个 $X$ 分解为捏合部分与正交残差，两者的平方范数之和等于 $X$ 的平方范数。在计算基下对单比特进行捏合时，丢弃部分的平方范数等于同一基下两个副对角矩阵元的模方之和。
4. **沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解**（[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)、[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：八维计算基接沃尔什基捏合将 $X$ 映为 $\operatorname{tr}(X)\mathbf I_8/8$，其崔矩阵为 $\mathbf I_{64}/8$，秩为 $64$。全部 $64$ 个分支算子非零、两两希尔伯特—施密特正交，平方范数均为 $1/8$。对有限且相等可判定的标签集，若标签置换 $\sigma$ 与有序对置换 $\pi$ 满足 `Compatible π σ`（对每个 $(i,j)$，$\pi(i,j)$ 为 $(\sigma(i),\sigma(j))$ 或其反序），且 $\pi^3=\mathrm{id}$，则 $\pi$ 的不动有序对数等于 $\sigma$ 的不动标签数的平方。对整数对 $(p,q)\ne(0,0)$，有理凯莱坐标的平方和等于 $1$。设 $X$ 非空，且读出与目标概念同以 $X$ 为定义域。目标可经读出分解（存在从读出的陪域到目标类型的恢复函数）当且仅当它从读出的划分拓扑到离散目标空间连续。
:::

::: proof
第 1 款由移位减法不变量、自槽深度归纳与非预期见证证出；第 2 款由齐肯多夫自动机、黄金间隔与四元数整除门导出；第 3 款展开 $2\times 2$ 行列式与正交投影迹恒等式；第 4 款由平坦沃尔什基、相容性与 $\pi^3=\mathrm{id}$ 下的不动有序对刻画、二平方恒等式与商拓扑原像证毕。完整证明由 Lean 内核检验。
:::

拟议架构先在商用寄存器内执行整字运算，再考虑 FPGA 实现。AMD UltraScale 的 `6-LUT` 资源见器件文档，属 **`文献结果`**。双锥 `64/64` 逻辑 `INIT` 核验属 **`手工推导` / `NUM`**，两阶段硬件方案属 **`MODEL`**：

1. **阶段一 · 寄生在现行商用芯片寄存器文件内的“非冯并行飞地”（`MODEL`）**：
   `AND`、`XOR`、`NOT` 和掩码移位等免进位运算可在 CPU 或 GPU 寄存器内更新驻留的砖块字。模型按这条寄存器内数据路径的逻辑更新计数。实际指令数、传输量和耗时取决于目标硬件与寄存器分配。

2. **阶段二 · 相同输入顺序下的六线真值字与逻辑 `6-LUT` `INIT` 恒等式（`手工推导` / `NUM` + `MODEL`）**：
   AMD UltraScale 的逻辑块提供可实现任意六输入布尔函数的 `6-LUT`。本例将其输出行为建模为 64 选 1 逻辑选择器，其真值表是一个 $2^6 = 64$ 位的逻辑 `INIT` 字 $\mathrm{cfg}_{64}$。六个布尔输入 $(i_0, i_1, i_2, i_3, i_4, i_5) \in \mathbb{B}^6$ 按 $m = \sum_{j=0}^5 i_j 2^j \in \{0,\dots,63\}$ 选择输出位。该模型描述输入到输出的映射，物理实现由器件决定。[AMD，UG574 v1.6，Look-Up Table](https://docs.amd.com/r/en-US/ug574-ultrascale-clb/Look-Up-Table)。

   $$
   \mathsf{LUT}_6\bigl(\mathrm{cfg}_{64};\;\; i_0, i_1, i_2, i_3, i_4, i_5\bigr) \;:=\; \bigl(\mathrm{cfg}_{64} \gg (i_0 + 2i_1 + 4i_2 + 8i_3 + 16i_4 + 32i_5)\bigr) \mathbin{\&} 1. \tag{38.47.1}
   $$

   按式（38.47.1）的输入线顺序，[§38.46.1](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md#sec-ch38-46-1) 的六个位向量枚举了同样的 64 个输入组合。因此 `OQR-0` 在合法的六线切口上求得的 $\sigma[g]$ 可直接作为同序 `6-LUT` 的逻辑初始化字 `INIT` $\mathrm{cfg}_{64}$。写入实际器件仍需布局、布线与相应器件的位流封装。

   字级与非在给定地址的位，等于两个操作数在该地址的位做布尔与非的结果。两种求值的输入采用同一索引。每追加一道门就应用一次这个等式，便可推出每根导线的求值一致。[按位与](https://github.com/leanprover/lean4/blob/eb6cafb7290e8bd5f2937522d8d804f58f02bafc/src/Init/Data/BitVec/Lemmas.lean#L1505) · [按位取反](https://github.com/leanprover/lean4/blob/eb6cafb7290e8bd5f2937522d8d804f58f02bafc/src/Init/Data/BitVec/Lemmas.lean#L1750) · [列表折叠同态](https://github.com/leanprover/lean4/blob/eb6cafb7290e8bd5f2937522d8d804f58f02bafc/src/Init/Data/List/Lemmas.lean#L2812)

   考察非对称六变量混合控制逻辑函数

   $$
   f(i_0, i_1, i_2, i_3, i_4, i_5) \;:=\; \operatorname{MUX}\bigl(i_0,\;\; i_1 \oplus i_2,\;\; i_3 \land i_4\bigr) \;\oplus\; i_5 \tag{38.47.2}
   $$

   的两棵拓扑结构截然不同的纯 `NAND` 实现锥。每个锥分别使用一张 `OQR-0` 导线表。常量占用 `0–1`，输入 $i_0$ 至 $i_5$ 占用 `2–7`，门从 `8` 开始顺序追加。
   - **紧凑外异或锥 `cone1`（`14` 枚 `NAND` 门，输出导线 `21`）**：先以 $4$ 门算 $i_1 \oplus i_2$、以 $2$ 门算 $i_3 \land i_4$、以 $4$ 门合成 $\operatorname{MUX}(i_0, i_1\oplus i_2, i_3\land i_4)$，最后在多路器外侧用 $4$ 门与 $i_5$ 异或（$4 + 2 + 4 + 4 = 14$ 门）；
   - **代数分配展开锥 `cone2`（`18` 枚 `NAND` 门，输出导线 `25`）**：利用异或对多路选择器的分配律将 $\oplus\, i_5$ 推入双分支内部，先以 $8$ 门算左支 $(i_1 \oplus i_2) \oplus i_5$、以 $6$ 门算右支 $(i_3 \land i_4) \oplus i_5$，再在末端用 $4$ 门执行 $\operatorname{MUX}(i_0, \text{左支}, \text{右支})$（$8 + 6 + 4 = 18$ 门）。
   在 `OQR-0` 中将两棵外观迥异的门网分别在 $(B_0,\dots,B_5)$ 上作单字位与非求值，二者同时吐出**完全相同的 64 位逻辑 `INIT` 字**（置位数 $\operatorname{popcount} = \mathbf{32}$）：

   $$
   \sigma_{\mathrm{cone}_1}[21] \;=\; \sigma_{\mathrm{cone}_2}[25] \;=\; \mathrm{cfg}_{64}^\star \;=\; \mathtt{0x82D7D7D77D282828}, \qquad \mathsf{LUT}_6(\mathrm{cfg}_{64}^\star;\; m) \equiv f(m) \;\;\forall m \in \{0,\dots,63\}! \tag{38.47.3}
   $$

   两个锥的布尔等价检查与按所述输入顺序映射到单个 `6-LUT` 可复用同一个真值字。器件布局、布线和位流封装由后续 FPGA 工具链处理。

::: {.viz src="non-von-neumann-oqr-spatial-6lut-fabric-sandbox" preset="oqr0-u64-equals-native-6lut-sram-0x82d7" height="500"}
双与非门锥与同序逻辑 `6-LUT` `INIT`（`OMEGA//NON-VN-6LUT` · `oqr0-u64-equals-native-6lut-sram-0x82d7`）。三个视图分别展示 `cone1`（`14` 门，输出导线 `21`）、`cone2`（`18` 门，输出导线 `25`）与逻辑 `INIT` 字 `0x82D7D7D77D282828`。所选地址的三个输出相同，同一输入引脚顺序下共匹配 `64 / 64` 种输入（`NUM` / `MODEL`）。
:::

---

## 38.47.3 无 `PC` 三砖 `ChairTile64` 异步网格模型与汇流与五大计算机体系结构全景对照 {#sec-ch38-47-3}

拟议的无 `PC` 网格在砖块收到新输入时应用局部开域可达规则。残差 `(next ⊕ curr) == 0` 表示该砖在已收到的输入下保持原状。全局不动点取决于消息送达与调度。Kahn 进程网络、Newman 汇流引理［Newman 1942，Kahn 1974］与 Muller 自定时电路［Muller & Bartky 1959，Sutherland 1989］属 **`文献结果`**。下文的两条调度轨迹属此 **`MODEL`** 内的 **`手工推导` / `NUM`**。

1. **三砖喉道耦合网格 `SpatialMesh3` 的乱序调度汇流与局部稳定性核验（`手工推导` / `NUM`）**：
   构建三块通过局部喉道端口点对点直连、无任何全局 `PC` 的 `ChairTile64` 空间砖 $(W_A, W_B, W_C) \in \mathrm{u64}^3$：
   - **局部几何墙与初始源点**：砖 $A$ 设平面隔离墙 $\mathrm{wall}_A = \mathtt{0x2222222222222222}$（沿 $x = 1$ 整面封死，将 $A$ 劈成互不相通的左薄板 $x = 0$［掩码 `0x1111111111111111`］与右厚板 $x \in \{2,3\}$［掩码 `0xCCCCCCCCCCCCCCCC`］），初态仅点亮右板 `bit 43`（$W_A^{(0)} = \mathtt{0x0000080000000000}$）；砖 $B$ 全开放（$\mathrm{wall}_B = \mathtt{0x0}$，$W_B^{(0)} = \mathtt{0x0}$）；砖 $C$ 设[§38.43.3](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md#sec-ch38-43-3)的 `bit 21` 割点针孔迷宫墙 $\mathrm{wall}_C = \mathtt{0x0000000F0FD000F0}$，初态仅点亮针孔核 $W_C^{(0)} = \mathtt{0x0000000000200000}$（在第二组对照墙 $\mathrm{wall}_C' = \mathtt{0x00F000F000D000F0}$ 下同步复核）；
   - **跨砖稀疏喉道端口与局部触发律**：$A \leftrightarrow B$ 与 $B \leftrightarrow C$ 仅共享当下喉道位 **`bit 42`**，$C \leftrightarrow A$ 仅共享原点角 **`bit 0`**。任一砖被异步唤醒时，先将邻砖端口比特按本砖开放格掩码过滤，再执行六向边墙可达闭包扩张 $W_{\mathrm{next}}$；若残差 $(W_{\mathrm{next}} \oplus W_{\mathrm{curr}}) \neq \mathtt{0}$ 则记为一次**活跃翻转（Active Fire）**并通知邻砖，若 $(W_{\mathrm{next}} \oplus W_{\mathrm{curr}}) = \mathtt{0}$ 则记录一次**静默检查（Silent Check）**，即本砖状态未变；
   - **轮转调度 `schedA` vs. 乱序批调度 `schedB` 的汇流对决**：
     * 按顺序轮转调度 $\mathrm{sched}_A = [0, 1, 2, 0, 1, 2, 0, 1, 2]$：首次触发时，砖 $A$（`0`）触发时砖 $C$ 尚未演化（`bit 0 = 0`），故 $A$ 仅填满右厚板 $\mathtt{0xCCCCCCCCCCCCCCCC}$（点亮 `bit 42`）$\to$ 砖 $B$（`1`）接 `bit 42` 填满 $\mathtt{0xFFFFFFFFFFFFFFFF}$ $\to$ 砖 $C$（`2`）穿过 `bit 21` 针孔填满 `49` 格开域 $\mathtt{0xFFFFFFF0F02FFF0F}$（点亮 `bit 0`）$\to$ 第 4 次触发时，砖 $A$（`0`）经 `bit 0` 端口补齐左薄板抵达 $\mathtt{0xDDDDDDDDDDDDDDDD}$，共经历 **`4` 次活跃翻转 $+$ `5` 次静默确认**；
     * 按彻底打乱先后次序的批调度 $\mathrm{sched}_B = [2, 2, 0, 0, 1, 1, 2, 1, 0]$：砖 $C$（`2`）抢先触发点亮 `bit 0`，随后第 2 次触发当场自检静默；接着砖 $A$（`0`）触发时同时握有自身 `bit 43` 与 $C$ 送来的 `bit 0`，**一次局部闭包贯通左右双板直达 $\mathtt{0xDDDDDDDDDDDDDDDD}$**，仅经历 **`3` 次活跃翻转 $+$ `6` 次静默确认**；
     * **共同不动点**：尽管两条异步调度的中间轨迹与活跃次数（`4` 次 vs. `3` 次）完全不同，二者最终 100% 汇流至**逐比特完全相同的全局余数不动点**：

       $$
       \bigl(W_A^\star,\; W_B^\star,\; W_C^\star\bigr) \;=\; \bigl(\mathtt{0xDDDDDDDDDDDDDDDD},\;\; \mathtt{0xFFFFFFFFFFFFFFFF},\;\; \mathtt{0xFFFFFFF0F02FFF0F}\bigr) \tag{38.47.4}
       $$

       对照墙 $\mathrm{wall}_C' = \mathtt{0x00F000F000D000F0}$ 的两条调度也抵达同一个结果 $W_C'^\star = \mathtt{0xFF0FFF0FFF2FFF0F}$。在相邻砖块均取最终状态时，各砖的局部更新不再改变状态。若从初态先触发 $B$，由于两块邻砖尚未送来非零端口位，$B$ 的残差也为零。此时 $A$ 与 $C$ 仍可更新。

       在每块砖都读取邻砖当前端口位的模型中，令 $X$ 为各砖全部开放格组成的有限集。局部闭包 $V_r$ 把收到的端口格加入点亮集合 $S$，并在被调用的砖内扩张至可达闭包。扩大点亮集合只会增加传播源，因此 $V_r$ 单调。改用未点亮的集合 $A=X\setminus S$，更新 $U_r(A)=X\setminus V_r(X\setminus A)$ 单调且只删减元素。若每块砖在任意晚的时刻之后仍会被调用，未点亮集合就会稳定在初始未点亮集合的最大共同不动子集 [@thm-fair-pruning-core]。其补集是包含初始源点且对所有更新封闭的最小点亮集合。被所有更新固定的点亮集合，包含每个点亮格在砖内和经开放端口可达的相邻格。反过来，若点亮集合包含所有这样的相邻格，端口输入和砖内扩张都不会改变它。包含初始源点的最小此类集合，恰为从源点可达的全部格子。协议若允许消息在途，还需要各自的送达与全局终止条件。

       **次序何时无关，仲裁至多要定多少位（`手工推导` / `NUM`）。** 记各砖的更新为 $g_1, \dots, g_n$。若 $g_i$ 是单射，且 $g_i(x) = x^\ast$ 是公共不动点，则 $g_i(x) = g_i(x^\ast)$，故 $x = x^\ast$。所以可逆更新不能从外面进入公共不动点，应当问的是一轮的结果是否依赖次序。

       设一轮中每砖恰被调用一次，且每砖只改写自己的状态。一轮的结果对一切初态都与次序无关，当且仅当任意两砖的更新可交换。必要性的理由是：先调用 $i, j$ 两砖，其后的更新不再改动这两砖的状态，两种次序的差别会留到轮末。这里不需要可逆性。但若更新可以改写整个状态，必要性便不成立：在 $\{0, 1, 2\}$ 上依次列出三点的像，取 $g_1 = (0, 0, 2)$、$g_2 = (0, 2, 2)$、$g_3 = (0, 0, 0)$，六种次序总给出 $0$，而 $g_1 g_2(1) = 2$、$g_2 g_1(1) = 0$。

       把更新不可交换的砖两两连边，得到冲突图 $G$。两种次序若给每条边相同的先后，就只差若干次可交换的相邻对换，结果相同。所以一轮至多有 $a(G)$ 种结果，仲裁每轮至多要定 $\lceil \log_2 a(G) \rceil$ 位；$a(G)$ 是 $G$ 的无圈定向数，等于 $\lvert \chi_G(-1) \rvert$，即色多项式在 $-1$ 处的绝对值（Stanley，*Discrete Math.* 5，171–178，1973，`文献结果`）。对三角形 $K_3$ 与八顶点立方体图 $Q_3$，

       $$
       a(K_3) = 6, \qquad a(Q_3) = 1862,
       $$

       分别至多要定 `3` 位与 `11` 位。三砖网格的冲突图是 $K_3$；从上文初态出发，六种次序在一轮后给出 `4` 种状态，而公平调度的最终不动点仍然相同。以上推导未形式化，不计入 Lean 验证。

::: {.viz src="non-von-neumann-oqr-spatial-6lut-fabric-sandbox" preset="pc-free-spatialmesh3-asynchronous-confluence" height="500"}
无 `PC` 的三砖 `SpatialMesh3`（`OMEGA//NON-VN-6LUT` · `pc-free-spatialmesh3-asynchronous-confluence`）。砖 $C$ 采用默认墙体，轮转调度 `schedA` 经 `4` 次活跃翻转和 `5` 次静默检查，抵达不动点 `(0xDDDDDDDDDDDDDDDD, 0xFFFFFFFFFFFFFFFF, 0xFFFFFFF0F02FFF0F)`（`NUM` / `MODEL`）。
:::

2. **五大计算机体系结构范式全景对照矩阵（`文献结果` + `MODEL`）**：

   | 体系结构核心维度 | 经典冯·诺依曼架构（CPU / GPU 标量核） | 传统数据流与商业 FPGA | 神经形态与模拟存内计算（Analog PIM） | 量子处理器（QPU） | **`OQRC`／`OQR-0` 非冯空间代数织物** |
   | :--- | :--- | :--- | :--- | :--- | :--- |
   | **时间与控制驱动** | 全局 `PC` 顺序取指与分支预测（含大量扫描伪时间） | 静态配置同步时钟网或令牌数据流 | 异步脉冲事件／模拟电流弛豫 | 外部经典控制器编排脉冲门序列 | **无 `PC` 商余自定时数据流**（`(next ⊕ curr) == 0` 表示当前输入下局部稳定） |
   | **存储与寻址几何** | 一维无类型线性字节地址 $+$ 中央总线搬运（五指令虚拟机逐格取反扫描共 `385` 次） | 分布式 BRAM 块 $+$ 二维曼哈顿布线岛 | 交叉阵列模拟电导权重矩阵 | 低温受控物理量子比特阵列 | **`Chair44`／`ChairAddr64` 三维自相似无指针原位立体场** |
   | **基本算术与逻辑** | `64-bit` 行波／超前进位加法器与 IEEE 754 近似浮点 | LUT 输入数与进位资源随器件而异。AMD UltraScale 提供 `6-LUT` 与专用超前进位逻辑 | 模拟基尔霍夫乘加（受热噪声与漂移限制） | 连续复幺正门演化与投影坍缩 | **裸 `(2, ·³)` 正交连线、`Posit[X]` 进位暂存与素数轴间免进位的 `PrimeZeck64`** |
   | **同像性与安全边界** | 共享内存中的指令与数据解释规则由机器设计决定。EDVAC 的标准数可充当立即传送指令 | 在 FPGA 的逻辑模型中，配置位定义电路，用户数据由该电路处理 | 权重与激活物理分离，无符号同像性 | 量子态不可克隆，无经典同像自省 | **`OrthoLisp-64` 单字 `52+12b` 无指针树配 `bit 3` 克莱因受控同像** |
   | **验证与综合合一性** | 盲目运行，事后依赖庞大外部证明器与慢速 EDA 综合 | 布局布线成本取决于目标 FPGA 器件、电路设计与工具链。等价验证可采用 SAT、BDD，或在输入规模有界时直接枚举全部输入组合（本例为 64 种） | 模拟误差不可逐比特重现，极难形式化验证 | 稠密状态的经典模拟所需内存和完整量子态层析所需样本数均可随量子比特数呈指数增长。稳定子电路可以高效地进行经典模拟。见[第 25 章的 Gottesman–Knill 定理](ch25-rewriting-and-xor.md#rem-clifford-stabilizer-literature) | **`OQR-0` 真值字等于相同输入顺序下的逻辑 `6-LUT` `INIT`** |

::: {.viz src="non-von-neumann-oqr-spatial-6lut-fabric-sandbox" preset="five-paradigm-architecture-comparison-matrix" height="500"}
五大计算机体系结构范式全景比较（`OMEGA//NON-VN-6LUT` · `five-paradigm-architecture-comparison-matrix`）：沿时间控制、存储几何、算术逻辑、同像边界与验证综合五根轴对比经典冯·诺依曼、商业数据流／FPGA、神经形态／模拟存内计算、量子处理器与拟议的 `OQRC`／`OQR-0` 空间代数织物（`MODEL`）。
:::

---

## 38.47.4 非冯·诺依曼空间代数架构模型 $\mathfrak{A}_{\mathrm{NonVN}}$、零浮点核验总账、原生芯片开放课题与四层认识论封账 {#sec-ch38-47-4}

我们汇总空间代数架构模型，给出精确核验账本、开放物理流片课题与四层认识论封账：

::: {.definition #def-ch38-non-von-neumann-spatial-fabric-model title="OQRC / OQR-0 非冯·诺依曼空间代数计算机体系结构模型（MODEL）"}
在本书 **`MODEL`** 拟议计算机体系结构层中，**非冯·诺依曼空间代数计算机体系结构**定义为五元组

$$
\mathfrak{A}_{\mathrm{NonVN}} \;:=\; \bigl(\mathcal{F}_{\mathrm{Chair64}},\; \mathcal{I}_{\mathrm{OQR\text{-}0}\equiv\mathrm{LUT}_6},\; \mathcal{E}_{\mathrm{PC\text{-}free}},\; \mathfrak{L}_{\mathrm{Ortho64}},\; \mathcal{H}_{\mathrm{Stage1\to 2}}\bigr), \tag{38.47.5}
$$

其中：

1. **计算—存储合一立体场 $\mathcal{F}_{\mathrm{Chair64}}$**：以 `Chair44` 嵌套寻址（`ChairAddr64`，[§38.42](ch38-s42-chair44-stereoscopic-tape-u64-telescoping-addressing-and-8-in-4096-binary-core.md)）与 `ChairTile64` 64 格原位并行寄存器原胞（[§38.43](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md)）取代 CPU–内存分离总线与一维线性地址；
2. **逻辑 `6-LUT` `INIT` 恒等式 $\mathcal{I}_{\mathrm{OQR\text{-}0}\equiv\mathrm{LUT}_6}$**：按式（38.47.1）至（38.47.3），`OQR-0`（[§38.46](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md)）的六输入真值字等于采用相同输入顺序的 `6-LUT` 逻辑初始化字 `INIT`。写入器件需要布局、布线与器件专用位流封装。
3. **无 `PC` 商余自定时汇流引擎 $\mathcal{E}_{\mathrm{PC\text{-}free}}$**：由局部喉道端口（`bit 42`、`bit 0`）驱动单调更新。异或零残差表示当前输入下的局部稳定。每次调用读取邻砖当前端口，且每块砖在任意晚的时刻之后仍被调用时，网格收敛到有限可达闭包。
4. **受控同像寄存器源语言层 $\mathfrak{L}_{\mathrm{Ortho64}}$**：以[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md)的无指针 `52 + 12 = 64 bits` 三叉砖与 `bit 3` 克莱因极性隔离取代无类型存储程序线性堆；
5. **两阶段硅基落地路径 $\mathcal{H}_{\mathrm{Stage1\to 2}}$**：第一阶段采用驻留寄存器的整字运算，第二阶段拟集成到 FPGA。物理网格的设计与实现仍待完成。
:::

::: {.example #ex-ch38-non-vn-bus-6lut-confluence-audit title="冯·诺依曼扫描（385 次总线传输 / 257 次取指 / 256 次 PC 地址跳变）、OQR-0 双锥逻辑 6-LUT INIT 0x82D7D7D77D282828 恒等及三砖无 PC 异步汇流的零浮点账本（手工推导 / NUM）"}
本节全部冯·诺依曼虚拟机总线计数、`6-LUT` 逻辑初始化字 `INIT` 与三砖异步乱序汇流轨迹均经零浮点精确 64 位整数算术核实（`手工推导` / `NUM`）：

| 非冯体系结构核验维度 | 显式机器模型、门网或异步调度输入 | 零浮点精确核验结果 |
| :--- | :--- | :--- |
| **64 格取反** | `mem[0..4]` 中 `5` 条指令逐格取反 `mem[5..68]` 中的 `64` 个布尔值 | 五指令虚拟机单轮耗费 **`385` 次总线传输**、**`257` 次取指**与 **`256` 次 `PC` 地址跳变**。指令与数据的地址范围互不重叠，这是本次取反扫描的不变量。在共享内存中，机器如何把一个字解释为指令或数据，由其设计决定。对驻留寄存器的 `u64` 整字取反一次，得到相同的 64 个输出位。 |
| **`OQR-0` $\equiv$ `6-LUT` 逻辑 `INIT` 恒等** | $f = \operatorname{MUX}(i_0, i_1\oplus i_2, i_3\land i_4)\oplus i_5$<br>`cone1`（`14` 门，导线 `21`）与 `cone2`（`18` 门，导线 `25`） | 双锥 `OQR-0` 求值同出 **`0x82D7D7D77D282828`**（置位数 `32`），与相同输入顺序的逻辑 `6-LUT` 在 **`64 / 64` 种输入**上逐比特恒等 |
| **无 `PC` 三砖异步乱序汇流** | $(W_A^{(0)}, W_B^{(0)}, W_C^{(0)}) = (\mathtt{1\ll 43}, \mathtt{0}, \mathtt{1\ll 21})$<br>轮转 `schedA` vs. 乱序批处理 `schedB` | `schedA`（`4` 活跃 $+$ `5` 静默）与 `schedB`（`3` 活跃 $+$ `6` 静默）100% 汇流至 **`(0xDDDDDDDDDDDDDDDD, 0xFFFFFFFFFFFFFFFF, 0xFFFFFFF0F02FFF0F)`**，后续活跃数 `= 0` |
:::

::: {.viz src="non-von-neumann-oqr-spatial-6lut-fabric-sandbox" preset="two-stage-enclave-to-3d-chair44-fabric" height="500"}
从商用寄存器整字运算到三维 `Chair44` 织物的两阶段架构设想（`OMEGA//NON-VN-6LUT` · `two-stage-enclave-to-3d-chair44-fabric`）。图中对比第一阶段在 `u64`／`AVX-512` 寄存器内的整字运算与第二阶段拟议的 FPGA／`Chair44` 空间集成（`MODEL`）。
:::

**三维晶格与逐层喉道的平面布线（`手工推导` / `NUM` / `MODEL` / `文献结果`）。** 设每格与面邻各连一条线，$n$ 为偶数。平分 $n \times n \times n$ 晶格至少切断 $n^2$ 条线。单元尺寸有界、双层布线、每个单位线段至多过一条线时，最小版图面积为 $\Theta(n^4)$，下界方法见 Thompson（1980）；有一种版图边长 $2n^2$、最长线 $2n - 2$。再假设各层填满：第 $\ell$ 层边长 $n_\ell = n/2^\ell$（$\ell \le L$），粗层每格都连到下一细层的八格；前文只规定窗口八格如此。$n_L$ 为偶数时，平分全图恰须切断 $S = \sum_\ell n_\ell^2 < \tfrac{4}{3} n^2$ 条线，有一种最优切法不切喉道。$L \ge 1$ 时有边长 $(10n^2 - 4n_L^2)/3$ 的版图，相邻格线之间的任一水平或竖直直线所过喉道线不超过 $S - n_L^2$ 条。固定 $n_L$ 时，最长线必为 $\Omega(n^2/\log n)$，此版图为 $O(n^2)$。若 $k \mid n_L$，堆叠 $k$ 个布线面可使边长缩为 $1/k$。数值核到 $n = 32$。以上推导未形式化，不计入 Lean 验证。

**奇数边长与多面堆叠（`MODEL` / `手工推导` / `NUM` / `文献结果`）。** 设 $m = n_L$ 为奇数，$L \ge 1$，平分指两侧只差一格。此时至少切断四条喉道线。$m \ge 3$ 时，平分宽度 $B$ 满足 $S + m + 5 \le B \le S + m + 1 + 4\min\{(m+1)(4^L-1)/3 + 1,\ m^2\}$，推导用到网格的边等周不等式（Azizoğlu 与 Eğecioğlu，2004；Bollobás 与 Leader，1991）。两种情形下 $B$ 等于这个上界：$4^{L+1} \le 3m + 1$（$L = 1$ 时即 $m \ge 5$，此时 $B = 5m^2 + 5m + 9$）；$2^L \ge 24m + 8$，此时 $B = S + 4m^2 + m + 1$。$m = 3$、$L = 1$ 时 $B = 68$，比上界少一；$m = 1$ 时 $B = S + 3$。再设堆叠 $k$ 个布线面，相邻两面在每个格点至多有一个过孔。不论 $n_L$ 奇偶，对任意 $k \le n_L$ 都有边长 $2n\lceil n/k\rceil + 4\sum_{\ell \ge 1} n_\ell\lceil n_\ell/k\rceil$ 的版图，它不超过 $(10n^2 - 4n_L^2)/(3k) + 6n - 4n_L$；不计过孔，最长线不超过边长的 $2/n_L$ 倍。程序逐线核对了 $n \le 32$ 的 55 组版图。以上推导未形式化，不计入 Lean 验证。

**只加密窗口八格（`MODEL` / `手工推导` / `NUM` / `文献结果`）。** 最粗层边长 $n_L \ge 4$ 取偶数，窗口是其一角的 $2 \times 2 \times 2$ 块。其下依次接 $L \ge 1$ 块 $4 \times 4 \times 4$ 砖，上一层窗口的每格连到下一块砖对应卦限的八格，相邻两层之间共 $64$ 条喉道线。$n_L = 4$ 时，平分宽度对 $L = 1, 2, 3$ 依次为 $25$、$32$、$28$；$L \ge 4$ 时，$L$ 为奇数则为 $29$，为偶数则为 $35$。$L \le 48$ 的值由精确动态规划算出，增删同色整砖即可推到更大的 $L$。$n_L \ge 6$ 且 $128L \le n_L^3$ 时，平分宽度介于 $n_L^2$ 与 $n_L^2 + 26$ 之间，下界用到 Bollobás 与 Leader（1991）。只用一个布线面时，最小面积为 $\Theta(n_L^4 + L)$，最长线必为 $\Omega(n_L)$，有一种版图同时达到这两个阶。各层填满时，最小面积则为 $\Theta(16^L n_L^4)$。以上推导未形式化，不计入 Lean 验证。

**外部流的重排缓冲与写址（`MODEL` / `手工推导` / `NUM`）。** 设每步到达一项（一个体素或一枚 `u64` 字），各项按指定次序送出，到达当步即可送出，缓冲按两步之间留存的项数计。记 $a_k$ 为第 $k$ 个送出项的到达序号，均从 $0$ 计。最小缓冲与不间断送出的最小起始时延都是 $\max_k(a_k-k)$：第 $k$ 项到达前已到 $a_k$ 项，其中至多 $k$ 项能送出；恒定时延达到此界。`ChairTile64` 的位号就是原胞内的光栅序（$x$ 最快、$z$ 最慢），64 位按此序成字到达时只需固定接线。再设边长 $n=2^b$（按项计）的块按机器取块的次序到达，块内为同样的光栅序，并约定块内按 $b$ 级 `ChairAddr64` 地址字递增送出。缓冲便只取决于 $b$，等于 $(n-n/2^t)(n^2+n+1)-8^t+1$，$t=\lfloor 3b/4\rfloor$；$b=2,3,4$ 时为 $35$、$375$、$3311$ 项（公式对 $b\le 9$ 穷举相符）。若机器改按整个立方体的单一 $L$ 级地址序取项，而块按光栅序到达，则缓冲至少为 $(8^b-1)(8^{L-b}-1)$ 项（$b<L$）。每项到达即写入自己的地址时，不需重排缓冲，只需写址逻辑：$4^3$ 块的六个地址位各依赖全部六个坐标位，恰需一级 `6-LUT`；$8^3$ 块恰需两级。以上推导未形式化，不计入 Lean 验证。

::: {.problem #prob-ch38-non-vn-asic-routing-and-io-bridge title="三维 Chair44 喉道互连在二维平面晶圆或 3D 堆叠硅片上的物理布线拥塞界、非单调有状态网格的局部仲裁握手协议与外部高带宽 I/O 桥（OPEN）"}
将逻辑 `6-LUT` 初始化字用于 FPGA 集成或定制空间代数芯片时，三项硬件物理课题严格保持开放（`OPEN`）：

1. **`Chair44` 跨尺度喉道端口在物理晶圆上的三维封装与布线拥塞界**：在本题之前的布线模型中，平分宽度（$n_L$ 为奇数时有上下界，部分情形为精确值）与面积的增长阶已经给出。仍然开放的是：面积上下界的常数；喉道存在时最长线上下界之间的对数因子；$n_L \ge 3$ 为奇数、$L \ge 2$、$4^{L+1} > 3n_L + 1$ 且 $2^L < 24n_L + 8$ 时平分宽度的精确值，包括上文的上界是否取到；堆叠面数 $k > n_L$ 的布局；只加密窗口八格时，面积与最长线上下界的常数，以及上文未给出精确值的平分宽度。长线电容、实际设计规则，以及硅通孔（TSV）／混合键合（Hybrid Bonding）三维堆叠芯片的面积—延迟—功耗帕累托边界，尚待版图级综合实测；
2. **非单调可逆／竞争态更新下的无时钟自定时局部仲裁协议**：每次调用读取邻砖当前端口，且每块砖在任意晚的时刻之后仍被调用时，有限单调模型收敛。一轮结果与次序无关的充要条件，以及仲裁每轮至多要定的位数，见[§38.47.3](#sec-ch38-47-3)。对于竞争共享资源的非交换更新，实现这种仲裁的自定时电路及其亚稳态行为仍待验证；
3. **与外部传统字节流外设（NVMe／以太网／DDR）的线速正交折叠转换桥**：到达次序与送出次序给定后，重排所需的最小缓冲与时延，以及 $4^3$ 与 $8^3$ 块写址逻辑的级数，已在上文的模型内求得。外设能否按所需次序供数，协议成帧、突发、反压与跨时钟域如何处理，以及转换桥的 FPGA 面积与实测线速，仍待原型验证。
:::

::: {.remark #rem-ch38-non-vn-epistemic-boundary title="EDVAC 存储程序报告、巴克斯非冯宣言、Kahn/Newman 汇流定理、自定时微流水线与 FPGA 6-LUT 架构文献归属及四层认识论封账"}
本节严格恪守全书四层认识论边界契约（对应原始命题总账 **[A200](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-209`］；外部计算机体系结构、异步电路与可重构逻辑文献归属第 3 款，三维堆叠晶圆流片版图、非单调亚稳态异步仲裁与线速外设转换桥保持第 4 款及 [@prob-ch38-non-vn-asic-routing-and-io-bridge] 的 `OPEN` 状态）：

1. **机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch38-non-vn-omega-axiom-free-anchors] 的 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方声明公理列表全为 `[]`）与 [@thm-ch38-non-vn-lut6-confluence-anchors] 的 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）严格覆盖其各自陈述的数学结论；
2. **零浮点精确总线计量、`6-LUT` 逻辑 `INIT` 与异步汇流账本（`手工推导` / `NUM`）**：`VonNeumannVM` 逐格取反 64 次的 `385` 次总线传输、`257` 次取指、`256` 次 `PC` 地址跳变、`cone1`（`14` 门）与 `cone2`（`18` 门）同出 `0x82D7D7D77D282828` 并在 `64/64` 输入上匹配相同输入顺序的逻辑 `6-LUT`，以及 `SpatialMesh3` 在 `schedA`（`4` 活跃）与 `schedB`（`3` 活跃）下双双汇流至 `(0xDDDDDDDDDDDDDDDD, 0xFFFFFFFFFFFFFFFF, 0xFFFFFFF0F02FFF0F)`（对照墙 `0x00F000F000D000F0` 下砖 $C$ 的最终占据掩码为 `0xFF0FFF0FFF2FFF0F`）且最终状态下各砖后续更新无变化（[@ex-ch38-non-vn-bus-6lut-confluence-audit]）均由精确 64 位整数算术直接核实；
3. **外部计算机体系结构、数据流、自定时电路与 FPGA 文献归属（文献结果，未在本书形式化）**：存储程序架构归属 J. von Neumann（*First Draft of a Report on the EDVAC*, 1945）；“冯·诺依曼瓶颈”批判与函数式代数编程宣言归属 J. Backus（*Can Programming Be Liberated from the von Neumann Style?*, *CACM* 21(8), 1978）；数据流架构与确定性异步进程网络汇流定理分别归属 J. B. Dennis（1974）、M. H. A. Newman（1942）与 G. Kahn（*The Semantics of a Simple Language for Parallel Programming*, *IFIP 1974*）；不依赖全局时钟的自定时速度无关电路与微流水线归属 D. E. Muller & W. S. Bartky（1959）与 I. E. Sutherland（*Micropipelines*, *CACM* 32(6), 1989）；基于 SRAM 查找表的 FPGA 先例见 R. H. Freeman（US Patent `4,870,302`, 1988），神经形态计算见 C. Mead（*Neuromorphic Electronic Systems*, *Proc. IEEE* 78(10), 1990）。由平分宽度推出版图面积下界的方法归属 C. D. Thompson（*A Complexity Theory for VLSI*, 博士论文, Carnegie-Mellon University, CMU-CS-80-140, 1980, 定理 2、3），多维阵列的精确平分宽度与等周数归属 M. C. Azizoğlu & Ö. Eğecioğlu（*The Bisection Width and the Isoperimetric Number of Arrays*, *Discrete Appl. Math.* 138, 3–12, 2004, 定理 1、2），网格中占总格数四分之一到四分之三的子集的边界下界归属 B. Bollobás & I. Leader（*Edge-Isoperimetric Inequalities in the Grid*, *Combinatorica* 11(4), 299–314, 1991, DOI [10.1007/BF01275667](https://doi.org/10.1007/BF01275667)）。本节所举 AMD UltraScale 的六输入资源与专用超前进位逻辑见 UG574 v1.6 的 [Look-Up Table](https://docs.amd.com/r/en-US/ug574-ultrascale-clb/Look-Up-Table) 与 [Carry Logic](https://docs.amd.com/r/en-US/ug574-ultrascale-clb/Carry-Logic)。
4. **非冯·诺依曼空间代数架构综合模型与开放物理芯片边界（`MODEL` / `OPEN`）**：五元体系结构模型 $\mathfrak{A}_{\mathrm{NonVN}}$（[@def-ch38-non-von-neumann-spatial-fabric-model]）将 `ChairTile64` 立体原位场、`OrthoLisp-64` 同像语言、无 `PC` 商余自定时汇流以及相同输入顺序下的 `OQR-0` 真值字与 `6-LUT` 逻辑 `INIT` 恒等式融为一炉属 **`MODEL`**；FPGA 集成、物理自定时网格、三维堆叠硅片物理布线帕累托边界、非单调异步亚稳态仲裁门与外部字节流线速折叠 I/O 桥严格保持红色 **`OPEN`**（[@prob-ch38-non-vn-asic-routing-and-io-bridge]）。
:::

---

由此，单尺度无 `PC` 的 `ChairTile64` 空间织物与同序逻辑 `6-LUT` `INIT` 恒等式已全部就位。紧接着，我们将沿 `bit 42..63` 穿喉窗口打开这片非冯空间织物的**纵向尺度维**：先在[§38.48](ch38-s48-fractal-isomorphic-hierarchy-and-1to2-spatiotemporal-renormalization.md)证明微观与宏观共用同一套 64 位位运算定律的分形同构多速率层级与 `1 : 2` 时空重整化交换律，再在[§38.49](ch38-s49-fractal-homoiconic-unit-cell-automaton-vs-classical-ca-and-rule110.md)将整套 `ChairTile64 / OQR-0` 架构同经典元胞自动机与 Wolfram `Rule 110` 正面对勘，厘清二者的本质分野与各自的适用范围。

<a id="non-vn-6lut-full-lab"></a>

::: {.viz src="non-von-neumann-oqr-spatial-6lut-fabric-sandbox" height="620"}
完整实验室（`OMEGA//NON-VN-6LUT`）：串联五大非冯·诺依曼空间代数架构实验卡——`edvac-385bus-257pc-vs-chairtile64-1tick`（五指令 `VonNeumannVM` 逐格取反扫描的 `385` 次总线传输、`257` 次取指与 `256` 次 `PC` 跳变对比驻留 `u64` 一次整字取反）、`oqr0-u64-equals-native-6lut-sram-0x82d7`（`cone1` 导线 `21` 与 `cone2` 导线 `25` 同出 `0x82D7D7D77D282828` 同序逻辑 `6-LUT` `INIT`）、`pc-free-spatialmesh3-asynchronous-confluence`（三砖无 `PC` 网格在 `schedA` 与 `schedB` 下的共同不动点）、`two-stage-enclave-to-3d-chair44-fabric`（两阶段架构设想与 `OPEN` 硬件边界）及 `five-paradigm-architecture-comparison-matrix`（五大体系结构范式对照）；支持三维旋转、输入探针与依据抽屉核查。
:::
