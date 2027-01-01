# 38.45 从麦卡锡 1958 年 LISP（`CAR`/`CDR` 与二元 `cons` 指针追逐）到 `OrthoLisp-64`：单枚 `u64` 内的 `52 + 12 = 64 bits` 无指针 13 节点三维同像语法树、`bit 3` 克莱因单比特 `quote`/`unquote` 编码和受限的 `META_EVAL` 分派与非结合括号手性 {#sec-ch38-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64}

> “想到 LISP 非常自然——麦卡锡 1958 年设计的 LISP 是经典范式中最接近正交代数本体的语言，却在落地最后一公里被二元链表指针（`cons` 指针追逐）拖回一维纸带机；将底层载体替换为裸 `(2, ^3)` 三端口正交砖 `Ortho3(X, Y, Z)` 与 `uint64` 位域嵌套，即铸成单枚 `u64`（`52 + 12 = 64 bits`）无指针零 GC 三维同像语言 `OrthoLisp-64`。”

在[§38.44](ch38-s44-spatial-lifting-compiler-translation-validation-and-nc-pcomplete-boundary.md)中，我们打通了将传统命令式代码（`for` 循环、`if-else` 跳转与串行进位加法）经四步去序列化空间升维编译到 `OQR-64`／`ChairTile64` 的路径。然而，那终究是在替面向一维纸带机书写的旧语言“刮骨脱壳”。一个顺理成章的语言学追问随即浮现：**倘若不再迁就图灵纸带，而是直接为 `OQR-64` 与 `ChairTile64` 设计一门供人类与 AI 共同书写的原生高层源语言，它在计算机科学史上的最近亲究竟是谁，又曾在哪一处物理落地上功亏一篑？**

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A198**（`TURN-207`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）以麦卡锡 1958 年创立的 **LISP** 为起点。早期 LISP 用 S-表达式表示代码和数据，`CAR` 和 `CDR` 的名称来自 IBM 704 的 36 位字中的地址和减量字段。后来的 Scheme 采用词法作用域，`let*` 让后续初始化表达式可以引用前面的绑定。受这些设计启发，本节提出有界单字 `OrthoLisp-64` 模型，用四位编码的 `bit 3` 实现 `quote` 和 `unquote`，具体求值由槽位和分派规则决定。模型用 `Posit[X,Y,Z]` 寄存器帧实现示例中的顺序绑定，返回时丢弃局部帧。单字求值不分配堆对象，因此无需堆回收。二元对 `cons(car, cdr)` 可将三操作数形式 `(op X Y Z)` 表示为以 `nil` 结尾的右倾链表 `(op . (X . (Y . (Z . nil))))`。[§38.45.1](#sec-ch38-45-1) 所示的补齐式二层表示使用 **`16` 个双指针 `ConsCell`（每个 `16 Bytes`，共 `256 Bytes`）**，**完整遍历访问 `16` 个单元**。将底层载体升级为裸 `(2, \cdot^3)` 的三端口正交砖 `Ortho3(X, Y, Z)` 后，整棵二层完备三叉抽象语法树（$3^0 + 3^1 + 3^2 = 1 + 3 + 9 = \mathbf{13} = \lvert\mathrm{PG}(2,\mathbb{F}_3)\rvert$ 个 `4-bit` 节点 $= \mathbf{52\text{ bits}}$）连同 `3` 枚 `Posit[X,Y,Z]` 局部绑定帧（$3 \times 4 = \mathbf{12\text{ bits}}$）分毫不差锁入**单枚 `u64`（`52 + 12 = 64 bits = 8 Bytes`，无指针）**，铸成无指针三维正交同像寄存器语言 **`OrthoLisp-64`**！循本章四小节体例与四层认识论契约，[§38.45.1](#sec-ch38-45-1) 锚定八项零公理冻结声明（`LEAN ✓ · 无公理`），比较早期 LISP 的表示、`OrthoLisp-64` 的编码与二元 `cons` 指针追逐的开销；[§38.45.2](#sec-ch38-45-2) 汇集十四项通用冻结声明（组级绿色 `LEAN ✓`），定义 `OrthoLisp-64` 的 `52 + 12 = 64 bits` 位域布局、`4-bit` 克莱因同像指令表与元循环求值语义（含 `META_EVAL` `0xF` 动态唤醒算子与 `LET_POSIT` `0xE` 链式架桥）；[§38.45.3](#sec-ch38-45-3) 逐比特对账四大定量实证（`256 Bytes` 与 `8 Bytes` 的表示开销对比、`Code == Data` 动态算子合成、$\mathbb{F}_2^3$ 布尔叉积非结合左右括号手性分离、将 `let*` 示例编译为 `LET_POSIT`）及经典堆 LISP 对比 `OrthoLisp-64` 五维架构总表；[§38.45.4](#sec-ch38-45-4) 汇总语言模型 $\mathfrak{L}_{\mathrm{Ortho64}}$、零浮点精确核验账本、跨字求值与卫生宏开放课题及四层认识论封账。

---

## 38.45.1 八项零公理内核锚点、早期 LISP 与 `OrthoLisp-64` 的表示及二元 `cons` 指针追逐 {#sec-ch38-45-1}

我们首先将同像自应用对角结构、确定性与停机幂等执行语义、有理二阶射流幂零、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方与单纯上边缘闭合锚定于本版锁文件中官方声明级公理列表严格为空（`[]`，挂蓝色 **`LEAN ✓ · 无公理`** 徽章）的八项冻结声明：

::: {.theorem #thm-ch38-ortholisp64-omega-axiom-free-anchors title="劳维尔自应用同像片段总包、确定性与停机稳定 FRACTRAN 步进、有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零（零公理组）" lean="D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1"}
在本版锁文件解析出的提交与官方声明公理测量后端下，下列八项声明的官方公理列表均严格为空（`[]`）且同时成立：

1. **劳维尔自应用同像片段与静态查表逃逸**（[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：给定 $f:Y\to Y$ 与目录 $g:A\to A\to Y$，扭转对角线为 $a\mapsto f(g(a,a))$。逃逸等价于这条对角线不在 $g$ 的值域中。若 $f$ 无不动点，则任意这样的目录都无法表示该扭转对角线。另有一个布尔自映射与单元素索引目录的组合不发生逃逸。
2. **确定性单步归约与停机后幂等稳定语义**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任一 FRACTRAN 程序，从同一自然数出发的任意两个合法单步转移结果相同。若从 $n$ 运行 $k$ 步后已停机，则任意再运行 $r$ 步仍得到第 $k$ 步的状态。
3. **有理 2-射流三阶幂零与凯莱腰部展开、半步三元组的归一化格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方等于四及单纯上边缘幂零**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`d2_d1`](lean:D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_d1)）：三槽有理射流满足 $\varepsilon_{\mathrm{jet}}^3 \approx \langle 0,0,0\rangle$ 与 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，指定半步三元组的归一化格拉姆行列式 $\operatorname{detGram3}(\mathtt{Quad4.one},\mathtt{pHalf},\mathtt{qHalf})$ 与 $\frac{1}{4}$ 有理等价，赫维茨晶核单位坐标加倍后的模平方等于 `4`，对取值于满足群律的加法交换群的任意一阶上链 $c$，$d_2(d_1 c)$ 在任意四个顶点上的值为零。
:::

::: proof
第 1 款在自应用对角元 $a \mapsto f(h(a)(a))$ 上反证；第 2 款对优先级表与停机后步数作归纳；第 3 款逐项核验三槽射流交叉相乘、正交半步格拉姆行列式、赫维茨晶核单位坐标加倍后的模平方与单纯交错和。完整证明已由 Lean 内核检验。
:::

下文比较早期 LISP 的表示与本节提出的 `OrthoLisp-64` 编码。IBM 704 的 `CAR`／`CDR` 位域和 S-表达式语义［McCarthy 1960］属 **`文献结果`**。`ConsCell` 单元数、表示字节数与完整遍历访问数属 **`手工推导` / `NUM`**。用四位编码的第 3 位实现 `quote` 与 `unquote` 属 **`MODEL`**。

1. **早期 LISP 的表示与 `OrthoLisp-64` 的编码（`文献结果` + `MODEL`）**
   - **IBM 704 的位域与早期 LISP。** `CAR`（*Contents of the Address part of Register*）和 `CDR`（*Contents of the Decrement part of Register*）得名于 IBM 704 的 36 位字中已有的地址和减量字段。早期 LISP 借用这两个字段保存 `cons` 单元的两个部分，机器字另有 *Prefix* 和 *Tag* 字段。[§38.39](ch38-s39-u64-carry-free-tensor-fractran-and-prime-zeckendorf-encoding.md)–[§38.40](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md)讨论现代 `u64` 位域的结构用途。
   - **由数据依赖决定的求值深度。** 纯函数式 S-表达式 `(op X Y Z)` 无需在表示中编码全局 `PC`，相互独立的子树可以并行求值。逻辑深度取决于所选求值图中最长的数据依赖链。例如，`(xor (xor 5 2) 0)` 的内层结果已是三比特值，外层异或可以消去，因而语法树高度只描述逐层直接求值的调度。见[§38.43.1](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md#sec-ch38-43-1)。
   - **用 `bit 3` 编码 `quote` 与 `unquote`。** 在 `OrthoLisp-64` 模型中，单轴十六进制微胞 $\{0,\dots,15\} \cong \mathbb{B}^4$ 的低三位保存数据码，最高位区分低半区与高半区。高半区的码可能表示算子、帧引用或字面量，取决于槽位。参见[§38.34](ch38-s34-hexadecimal-klein-bottle-vierbein-and-quantum-gravity-spacetime.md)。

     $$
     \operatorname{quote}(u) \;:=\; u \mathbin{\&} \mathtt{0x7} \quad (\text{抹除 }\mathtt{bit\;3}:\;\text{动词冻结为名词}), \qquad \operatorname{unquote}(a) \;:=\; (a \mathbin{\&} \mathtt{0x7}) \mathbin{|} \mathtt{0x8} \quad (\text{点亮 }\mathtt{bit\;3}:\;\text{名词唤醒为动词})! \tag{38.45.1}
     $$

2. **补齐式二元 `cons(car, cdr)` 链表表示（`16` 个单元 / `256 Bytes` / 完整遍历访问 `16` 个单元，`手工推导` / `NUM`）**
   在对照表示中，算子每出现一次，就用一条补齐为四项的正规表存放算子码与三个操作数槽，形如 `(op . (X . (Y . (Z . nil))))`。叶节点的编码以原子形式直接放在操作数槽中。
   - 二层掩码混合表达式 `(cond (xor 5 2) (cross 1 2) (and 7 3))` 表示为 `(0xC (0x9 5 0 2) (0xB 1 0 2) (0xA 7 0 3))`。每条子表中间的 `0` 补齐未使用的 `Y` 槽。每条表占 $4$ 个 `ConsCell`，合计 **$4 + 4 + 4 + 4 = \mathbf{16}$ 个 `ConsCell`**。
   - 按每个无压缩双指针单元 `16 Bytes`（`car` 与 `cdr` 各 `8 Bytes`）计算，所示链表的单元共占 **$16 \times 16 = \mathbf{256\text{ Bytes}}$**，未计对象头。
   - 完整结构遍历访问这 `16` 个单元各一次。沿地址从根走到任一单元的路径至多经过 `4` 个外层单元和 `4` 个子表单元。遍历的总访问数与具体求值器的依赖深度是两个量。

---

## 38.45.2 十四项通用冻结锚点与 `OrthoLisp-64` 寄存器语言架构：`52 + 12 = 64 bits` 无指针 13 节点三叉树、`META_EVAL` 与 `LET_POSIT` {#sec-ch38-45-2}

为将递归自映射页表寻址、回溯查表非前瞻失效、物理二进制除法器、四元数 `FRACTRAN` 非对易顺序分离、齐肯多夫无相邻 `1` 自动机与单射实线程、$2\times 2$ 行列式乘性、完备记录未读捏合幂等与相干质量、沃尔什八通道崔矩阵、相容置换不动槽平方律、凯莱单位圆与划分商分解纳入严格锚定，我们汇集本版锁文件所钉十四项通用冻结声明（挂**组级**绿色 **`LEAN ✓`** 徽章，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch38-ortholisp64-page-cross-pinching-anchors title="递归自映射页表遍历、事后查表失效与物理二进制除法器；四元数 FRACTRAN 顺序分离、齐肯多夫自动机与实线程单射；行列式乘性、有限记录捏合幂等、未读正交投影与相干质量；及沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解" lean="D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure,D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes,D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
依据本版 `trureturing.lock.json` 所记录的冻结声明签名，下列按四个主题编排的十四项数学定理在其显式假设下同时成立：

1. **递归自映射页表遍历、全表拷贝非预期失效与物理二进制商余机**（[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)、[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)）：若 `lookup root selfSlot = root`、`lookup root i = leaf` 且 `lookup leaf j = data`，则从 `root` 出发，`pageWalk` 沿 `[i,j]` 到达 `data`、沿 `[selfSlot,i]` 到达 `leaf`，沿任意有限次重复的 `selfSlot` 回到 `root`。对有限且相等可判定的索引集，若比较器的逐点自损失为零且承诺的依赖集合包含全部记录，则表拷贝的事后损失为零，且该承诺在每个索引处都违反非预期性。零损失不足以推出表拷贝对每个自然数值收益函数都有正的事前收益。对满足 $a < 2^w$、$0 < d$、$d < 2^w$ 的自然数 $w,a,d$，从 `some (divInitialCfg (fixedBits w a).reverse (fixedBits (w + 1) d) (fixedBits (w + 1) 0))` 出发，迭代 `fun o : Option divMachine.Cfg => o.bind divMachine.step` 恰好 `divPositiveRunTime w` 次，得到 `some (divDoneCfg true (fixedBits (w + 1) d) (fixedBits (w + 1) (a % d)) (fixedBits w (a / d)))`，其中编码了余数和商。
2. **四元数 `FRACTRAN` 顺序分离、齐肯多夫无相邻 `1` 判据与黄金实线程单射**（[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)、[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)、[`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective)）：反序四元数字 `psiXY` 与 `psiYX` 的模方都等于 `unwindDenominator` 的平方。在该分母下，`gateUnwindY` 将 `psiXY` 转移到 `psiX`，在 `psiYX` 上则未启用。二进制齐肯多夫基自动机求值返回一个状态当且仅当输入字没有两个相邻的 `1`。`zeckendorfRealThread` 为单射。
3. **行列式乘法同态、有限记录捏合幂等、未读正交投影与副对角相干质量**（[`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)）：整数 $2\times 2$ 矩阵的行列式保持乘法。对有限维复矩阵上的有限完备正交投影族，未读捏合是幂等、自伴的希尔伯特—施密特正交投影，其像恰为满足 $P_i X P_j=0$（$i\ne j$）的矩阵。每个 $X$ 分解为捏合部分与正交残差，两者的平方范数之和等于 $X$ 的平方范数。在计算基下对单比特进行捏合时，丢弃部分的平方范数等于同一基下两个副对角矩阵元的模方之和。
4. **沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解**（[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)、[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：八维计算基接沃尔什基捏合将 $X$ 映为 $\operatorname{tr}(X)\mathbf I_8/8$，其崔矩阵为 $\mathbf I_{64}/8$，秩为 $64$。全部 $64$ 个分支算子非零、两两希尔伯特—施密特正交，平方范数均为 $1/8$。对有限且相等可判定的标签集，若标签置换 $\sigma$ 与有序对置换 $\pi$ 满足 `Compatible π σ`（对每个 $(i,j)$，$\pi(i,j)$ 为 $(\sigma(i),\sigma(j))$ 或其反序），且 $\pi^3=\mathrm{id}$，则 $\pi$ 的不动有序对数等于 $\sigma$ 的不动标签数的平方。对整数对 $(p,q)\ne(0,0)$，有理凯莱坐标的平方和等于 $1$。设 $X$ 非空，且读出与目标概念同以 $X$ 为定义域。目标可经读出分解（存在从读出的陪域到目标类型的恢复函数）当且仅当它从读出的划分拓扑到离散目标空间连续。
:::

::: proof
第 1 款对自槽深度作归纳、构造非预期反例并核验长除不变量；第 2 款由四元数整除门、齐肯多夫自动机与黄金间隔证出；第 3 款展开 $2\times 2$ 行列式与正交投影迹恒等式；第 4 款由平坦沃尔什基、相容性与 $\pi^3=\mathrm{id}$ 下的不动有序对刻画、二平方恒等式与原像开性证毕。完整证明由 Lean 内核检验。
:::

将底层结构原语从二元堆指针 `cons(car, cdr)` 直接升级为裸 `(2, \cdot^3)` 的三端口正交砖 `Ortho3(X, Y, Z)`，整座 **`OrthoLisp-64`** 寄存器语言在单枚 `u64` 上严丝合缝地闭合（位域算术与 13 节点打包恒等式属 **`手工推导` / `NUM`**；早期 LISP 的元循环求值［McCarthy 1960］与后来 Scheme 的词法作用域［Sussman & Steele 1975］属 **`文献结果`**；`OrthoLisp-64` 位级 ISA 设计属 **`MODEL`**）：

1. **`52 + 12 = 64 bits`：单枚 `u64` 零指针装填 13 节点完备二层三叉 AST 与 `Posit[X,Y,Z]` 环境帧（`手工推导` / `NUM` + `MODEL`）**：
   考察一棵完备的二层三叉正交抽象语法树（`1` 个根节点 $+$ `3` 个正交分支算子节点 `X, Y, Z` $+$ $3 \times 3 = 9$ 个叶节点）：
   - 节点总数精确等于 **$3^0 + 3^1 + 3^2 = 1 + 3 + 9 = \mathbf{13}$**（恰与三元射影平面点数 $\lvert\mathrm{PG}(2, \mathbb{F}_3)\rvert = 13$ 及三阶结晶分子 $8^3 - 7^3 = 169 = 13^2$ 的素因子 $13$ 相等）；
   - 每个节点分配 `1` 枚 **`4-bit` 十六进制克莱因同像半字节（Nibble）**：每棵一阶正交子树 `sub = [op:4 | leafX:4 | leafY:4 | leafZ:4]` 占 $4 \times 4 = \mathbf{16\text{ bits}}$，根算子 `rootOp`（`bits 0..3`）加三棵正交子树 `subX`（`bits 4..19`）、`subY`（`bits 20..35`）、`subZ`（`bits 36..51`）合计精确占用 $4 + 3 \times 16 = 13 \times 4 = \mathbf{52\text{ bits}}$；
   - 剩余 `12` 位是 `Posit[X,Y,Z]` 词法帧。对输入 `u64` 字 `w`，初始帧 `(e0,e1,e2)` 分别为 `(w >> 52) & 0xF`、`(w >> 56) & 0xF`、`(w >> 60) & 0xF`，依次对应 `envX`、`envY`、`envZ`。每槽的 `0x0..0xF` 都是有效输入，共 `4096` 种帧。

     $$
     \underbrace{\mathtt{bits\;0..3}}_{\text{根算子 } \mathrm{rootOp}\;(4\mathrm{b})} \;\Big|\; \underbrace{\mathtt{bits\;4..19}}_{\text{X 正交子树}\;(16\mathrm{b})} \;\Big|\; \underbrace{\mathtt{bits\;20..35}}_{\text{Y 正交子树}\;(16\mathrm{b})} \;\Big|\; \underbrace{\mathtt{bits\;36..51}}_{\text{Z 正交子树}\;(16\mathrm{b})} \;\Big|\; \underbrace{\mathtt{bits\;52..63}}_{\mathsf{Posit}[X,Y,Z]\text{ 帧}\;(12\mathrm{b})} \;\equiv\; \mathbf{64\text{ bits}}! \tag{38.45.2}
     $$

   - 对已驻留的字 `w`，以下固定移位与掩码提取子树，无须沿堆指针读取。指令选择和延迟由目标实现决定。

     $$
     \operatorname{projX}_{16}(w) = (w \gg 4) \mathbin{\&} \mathtt{0xFFFF}, \quad \operatorname{projY}_{16}(w) = (w \gg 20) \mathbin{\&} \mathtt{0xFFFF}, \quad \operatorname{projZ}_{16}(w) = (w \gg 36) \mathbin{\&} \mathtt{0xFFFF}. \tag{38.45.3}
     $$

2. **`4-bit` 克莱因同像原语与有界单字求值规则（`手工推导` / `NUM` + `MODEL`）**
   求值器只读取一个 `u64` 及由该字初始化的当前局部帧，返回四位值或错误，无需分配或回收堆对象。任意 `u64` 字均可按式（38.45.2）解码，根码为 `w & 0xF`。子树字 `s` 的低四位为算子码，叶槽 `X`、`Y`、`Z` 分别从偏移 `4`、`8`、`12` 右移后用 `0xF` 掩码提取。`evalSub16` 按子树算子规则解释这四槽，整字求值则按根规则解释 `rootOp`。
   - **低半区 `0x0..0x7`（`bit 3 = 0`）。** 这些码在根、子树算子或叶槽位置都直接返回自身。作为根或子树算子时，忽略其子槽。三比特数据的基矢为 $\mathbf{e}_x = \mathtt{1}$、$\mathbf{e}_y = \mathtt{2}$、$\mathbf{e}_z = \mathtt{4}$。
   - **高半区 `0x8..0xF`（`bit 3 = 1`）。** 在叶槽中，`0x8`、`0x9`、`0xA` 分别返回当前帧的 `envX`、`envY`、`envZ`，保留全部四位。叶码 `0xB..0xF` 返回 `quote(code) = code & 0x7`。下列普通算子在根处对子树求值，在子树内对叶码求值。按 `X`、`Y`、`Z` 顺序只求值算子使用的槽。`ID` 只用 `X`，`COND` 使用三槽，其余普通算子使用 `X`、`Z`。特殊算子按各自规则求值。 该顺序规定错误传播。对成功且彼此独立的操作数，可并行求值。
     * `0x8`（`ID`，可提升的数据码 **`0`**）：恒等投影 $v_x \mathbin{\&} \mathtt{0x7}$；
     * `0x9`（`XOR`，对应未唤醒数据码 **`1`**）：三维逐位异或 $(v_x \oplus v_z) \mathbin{\&} \mathtt{0x7}$；
     * `0xA`（`AND`，对应数据码 **`2`**）：三维逐位合取 $(v_x \mathbin{\&} v_z) \mathbin{\&} \mathtt{0x7}$；
     * `0xB`（`CROSS`，对应数据码 **`3`**）：取两个输入的低三位，计算 $\mathbb{F}_2^3$ 霍奇布尔叉积 $v_x \times_{\mathbb{B}} v_z$（其中 $(a \times_{\mathbb{B}} b)_x = (a_y\land b_z)\oplus(a_z\land b_y)$ 轮换闭合）；
     * `0xC`（`COND`，对应数据码 **`4`**，仅显式调用）：先对三个操作数求值，再以 `X` 的低三位为掩码，对 `Y` 和 `Z` 的低三位逐位混合。掩码位为 1 时取 `Y` 的对应位，为 0 时取 `Z` 的对应位。三位掩码混合的公式为 $((v_x \mathbin{\&} v_y) \mathbin{|} ((v_x \oplus \mathtt{0x7}) \mathbin{\&} v_z)) \mathbin{\&} \mathtt{0x7}$（即[§38.44.1](ch38-s44-spatial-lifting-compiler-translation-validation-and-nc-pcomplete-boundary.md#sec-ch38-44-1)的三比特版 `MUX`）；
     * `0xD`（`EQ`，对应数据码 **`5`**）：比较完整四位值，若 $v_x = v_z$ 输出全掩码 `0x7`，否则输出 `0x0`；
     * `OrthoLisp-64` 用根算子 `0xE`（`LET_POSIT`）实现有界顺序绑定。先在帧 `(e0,e1,e2)` 下对 `subX` 求值得到 `xBound`，再在 `(xBound,e1,e2)` 下对 `subY` 求值得到 `yBound`，最后返回帧 `(xBound,yBound,e2)` 下的 `subZ` 求值结果。绑定保留完整四位，局部帧随返回释放，无需堆分配。子树算子 `0xE` 表示 `ENV_X`，直接返回当前 `envX` 的四位值，忽略三个叶槽。
     * `0xF` 在根处表示 `META_EVAL`。先在当前帧中对 `subY` 求值得到完整四位值 `opData`。仅接受 `0`、`1`、`2`、`3`、`5`，由 `unquote` 依次映射到 `ID`、`XOR`、`AND`、`CROSS`、`EQ`。若接受，依次在同一帧下对 `subX`、`subZ` 求值，再应用分派出的值算子。动态 `ID` 也先对两个槽求值，然后取左值的低三位。其他数据码 `4`、`6`、`7`、`8..15` 均立即报错。子树算子 `0xF` 被求值时也报错。任一实际求值的操作数出错即停止并传播错误，忽略的槽不会引发错误。这两类拒绝及其传播覆盖全部求值错误。

除 `ID` 外，上面列出了五个值算子：`XOR`、`AND`、`CROSS`、`COND`、`EQ`。它们够不够写出一切函数？其中有没有多余的？

::: {.remark #rem-ch38-ortholisp64-complete-operators title="哪些算子足以写出三位值上的一切函数（手工推导）"}
设 $A=\{0,\dots,7\}$，$n\ge 1$。从上述五个算子中选出一组，用变量、字面量 `0..7` 和组内算子写表达式，树的深度不限。

1. **三位输入**：这组算子能写出每一个函数 $A^n\to A$，当且仅当它包含 $\{\mathtt{XOR},\mathtt{CROSS}\}$、$\{\mathtt{COND},\mathtt{CROSS}\}$、$\{\mathtt{COND},\mathtt{EQ}\}$、$\{\mathtt{XOR},\mathtt{AND},\mathtt{EQ}\}$ 之一。全部 $32$ 组中恰有 $17$ 组如此，与 $n$ 无关。
2. **四位输入**：变量取 $0,\dots,15$ 时，这组算子能写出每一个函数 $\{0,\dots,15\}^n\to A$，当且仅当它满足第 1 款的条件并含有 `EQ`。

再添上 `ID`，两款的答案都不变。
:::

先看 `XOR` 与 `CROSS` 为什么已经够了。把 $a\in A$ 看作 $\mathbb{F}_2^3$ 中的向量，分量 $a_1,a_2,a_3$ 是它从低到高的三个二进制数字；$\mathbf{e}_1,\mathbf{e}_2,\mathbf{e}_3$ 即上文的 $\mathbf{e}_x,\mathbf{e}_y,\mathbf{e}_z$（$1,2,4$）。对 $j\ne k$ 有 $\mathbf{e}_k\times_{\mathbb{B}}(\mathbf{e}_j\times_{\mathbb{B}}a)=a_k\mathbf{e}_j$，所以两次叉积就能取出第 $k$ 个分量，放到第 $j$ 根轴上。例如 $4\times_{\mathbb{B}}(1\times_{\mathbb{B}}5)=4\times_{\mathbb{B}}2=1$：$5=101_2$ 的第三个分量是 $1$，搬到了第一根轴上；$3=011_2$ 的第三个分量是 $0$，同一式给出 $4\times_{\mathbb{B}}4=0$。把 $a$ 与 $b$ 的第 $k$ 个分量分别搬到另外两根轴上，再叉乘一次，就在第 $k$ 根轴上得到乘积 $a_kb_k$。用 `XOR` 合并三根轴上的结果，便是 `AND`；把 $a\oplus b\oplus 7$ 的三个分量连乘，便知 $a$ 与 $b$ 是否相等，由此得到 `EQ`。有了这两个，任何函数都可以逐个取值地写出，例如一元函数 $f(a)=\bigoplus_{c\in A}f(c)\mathbin{\&}\mathtt{EQ}(a,c)$。

不够的 $15$ 组，每组都含在下面三组之一里，理由用一元函数 $f$ 就能看清。只用 `XOR`、`AND`、`COND`，各位互不相通，$f(a)$ 的最低位只取决于 $a$ 的最低位。只用 `XOR`、`EQ`，$f(a)\oplus f(a\oplus 7)$ 只能是 $0$ 或 $7$。只用 `AND`、`CROSS`、`EQ`，$f(0)$ 与 $f(a)$ 若不相等，必有一个是 $0$。

因此在三位值上，单独去掉五个算子中的任何一个都不损失函数。例如 $\mathtt{COND}(a,b,c)=(a\mathbin{\&}(b\oplus c))\oplus c$，用 `XOR` 与 `AND` 就能写出。在四位输入上，唯有 `EQ` 不可少：别的值算子只读低三位，分不清 `0` 与 `8`。

叉积的这种能力不限于 $\mathbb{F}_2$：对任何有限域 $\mathbb{F}_q$，$\mathbb{F}_q^3$ 上的加法、叉积与常数能写出每一个函数 $(\mathbb{F}_q^3)^n\to\mathbb{F}_q^3$（`手工推导`）。像这样带有群运算的有限代数，其运算与常数何时能写出一切函数，有一条一般判据，见 H. Werner（*Congruences on products of algebras and functionally complete algebras*, *Algebra Universalis* 4, 99–105, 1974，[doi:10.1007/BF02485711](https://doi.org/10.1007/BF02485711)；转述见 S. Burris 与 H. P. Sankappanavar, *A Course in Universal Algebra*, [2012 年网络版](https://www.math.uwaterloo.ca/~snburris/htdocs/UALG/univ-algebra2012.pdf), 定理 IV.11.12，`文献结果`）。

定理说的是任意深度的树。一个字只有 $52$ 位用来写树，所以单字程序至多写出三个帧变量的 $2^{52}$ 个函数，而函数 $A^3\to A$ 共有 $8^{512}=2^{1536}$ 个，绝大多数要用不止一个字。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/36b0ee0ace9521151cc0a94adfa4b5c45c415374/experiments/quantum-geometry/ch38-structure-theorems/cross-product-functional-completeness.md)

**三槽重命名与卫生宏展开（`MODEL` / `手工推导` / `NUM`）。** 把绑定推广到任意深的树形项：$\mathtt{let}\;x=a\;\mathtt{in}\;b$ 可写任一槽，只在 $b$ 内有效，其余规则照旧。各输入占一槽，只许为绑定选槽。一个项放得进三槽，当且仅当它的自由变量至多 `3` 个，且每个绑定处 $\lvert\operatorname{FV}(b)\cup\{x\}\rvert\le 3$（$x$ 未用也计入）。自顶向下为 $x$ 选一个未存放 $b$ 中其他自由变量的槽即可，求值不变。宏体与实参都已写成三槽项且共用输入帧时，只改宏体绑定的槽，实参照抄。展开放得下，当且仅当宏体每个绑定处，上述集合并上 $b$ 内实参的自由变量仍至多 `3` 个。印出的 `LET_POSIT` 更窄。单字两层链的三段各为一个普通算子时，若可重排输入帧，条件是 `subZ` 至多读一个输入，`subY` 与 `subZ` 合计至多读两个。例如宏 `(let ((t h1)) (cond t t h2))` 取 `h1 = (xor y 3)`、`h2 = x`，帧为 `(1,1,0)`。直接代入得 `0x011888C00983099E → 2`，`h2` 误读 `t`。把 `t` 改放 `envY` 得 `0x011899C3099000EE → 3`，结果正确。以上推导未形式化，不计入 Lean 验证。

---

## 38.45.3 四大零指针求值核验（`0x000307A201B2059C` 压缩、`META_EVAL` 动态造算子、$\mathbb{F}_2^3$ 非结合手性与 `let*` 架桥）及五维架构对照表 {#sec-ch38-45-3}

四项核验采用零浮点精确 64 位整数运算（`手工推导` / `NUM`）。第一项的链表解释器从 [§38.45.1](#sec-ch38-45-1) 所示的补齐式 `cons` 链表读取算子码和操作数，采用 [§38.45.2](#sec-ch38-45-2) 定义的同一套有界 `OrthoLisp-64` 语义，包括操作数槽的选取和求值顺序。

1. **核验一 · 无指针表示与求值等价（单字 `8 Bytes` 与所示补齐链表的 `256 Bytes`）**：
   按以下步骤将二层掩码混合表达式 `(cond (xor 5 2) (cross 1 2) (and 7 3))` 打包为单字。
   - 三棵 `16-bit` 正交子树分别为 $\mathrm{subX} = \operatorname{packSub16}(\mathtt{0x9}, 5, 0, 2) = \mathtt{0x2059}$（求值 $5 \oplus 2 = \mathbf{7}$）、$\mathrm{subY} = \operatorname{packSub16}(\mathtt{0xB}, 1, 0, 2) = \mathtt{0x201B}$（求值 $\mathbf{e}_x \times_{\mathbb{B}} \mathbf{e}_y = \mathbf{e}_z = \mathbf{4}$）、$\mathrm{subZ} = \operatorname{packSub16}(\mathtt{0xA}, 7, 0, 3) = \mathtt{0x307A}$（求值 $7 \mathbin{\&} 3 = \mathbf{3}$）；
   - 连同根算子 `0xC`（`COND`）与空环境帧 `0x000` 打包为单枚 64 位机器字：

     $$
     w_{\mathrm{ortho}} \;=\; \mathtt{0x000307A201B2059C} \;\in\; \mathrm{u64} \qquad (\text{仅占 }\mathbf{8\text{ Bytes}},\;\mathbf{0}\text{ 次指针解引用}), \tag{38.45.4}
     $$

     在所示调度中，第一逻辑阶段求出三棵独立子树的值 `(7, 4, 3)`，第二阶段经根 `COND` 得到 $(7 \mathbin{\&} 4) \mathbin{|} ((7 \oplus 7) \mathbin{\&} 3) = \mathbf{4}$，与采用相同规则对补齐式 `cons` 链表求值的结果相同。`32 : 1` 比较链表单元的 `256 Bytes` 与寄存器字的 `8 Bytes`。

::: {.viz src="ortholisp64-pointer-free-homoiconic-3d-lisp-sandbox" preset="cons-vs-ortho64" height="500"}
补齐式 `cons` 链表与 `OrthoLisp-64` 驻留单字对照（`OMEGA//ORTHOLISP-64` · `cons-vs-ortho64`）：对照 `16` 个双指针 `ConsCell`（`256 Bytes`，未计对象头，完整遍历访问 `16` 个单元）与单枚无指针 `u64` 字 `0x000307A201B2059C`（`52 + 12 = 64 bits = 8 Bytes`），两种表示按同一套有界算子规则求值均得 `4`（`NUM` / `MODEL`）。
:::

2. **核验二 · `Code == Data` 克莱因单比特翻转动态合成算子（`META_EVAL = 0xF`）**：
   首先 $\operatorname{quote}(\mathtt{0xB}) = \mathtt{0xB} \mathbin{\&} \mathtt{0x7} = \mathbf{3}$ 将三维叉积算子冻结为纯数据 `3`，而 $\operatorname{unquote}(3) = (3 \mathbin{\&} \mathtt{0x7}) \mathbin{|} \mathtt{0x8} = \mathtt{0xB}$ 将数据 `3` 重新唤醒为 `CROSS` 算子。现固定左右输入为 $\mathrm{subX} = \mathtt{0x0001}$（$\mathbf{e}_x = 1$）与 $\mathrm{subZ} = \mathtt{0x0002}$（$\mathbf{e}_y = 2$），令根算子为 `0xF`（`META_EVAL`）：
   - 当中间 `Y` 分支取数据表达式 `(xor 1 2)`（$\mathrm{subY} = \mathtt{0x2019}$，整字 $w_{\mathrm{metaCross}} = \mathtt{0x000000220190001F}$）时，`Y` 分支算出纯数据 $1 \oplus 2 = \mathbf{3}$，经 `bit 3` 穿喉唤醒为 `0xB`（`CROSS`），输出 $1 \times_{\mathbb{B}} 2 = \mathbf{4}$；
   - 当仅将 `Y` 分支的数据表达式改为 `(xor 0 1)`（$\mathrm{subY} = \mathtt{0x1009}$，整字 $w_{\mathrm{metaXor}} = \mathtt{0x000000210090001F}$）时，`Y` 分支算出纯数据 $0 \oplus 1 = \mathbf{1}$，经 `bit 3` 唤醒为 `0x9`（`XOR`），输出 $1 \oplus 2 = \mathbf{3}$！**程序无需任何字符串解析或 JIT 重编译，仅靠翻转一枚比特就把算出的结果直接变成了下一拍的几何定律。**
   - 边界输入 `0x0080000000E0000F` 的 `subY = 0x000E` 返回 `envX = 8`，故根 `META_EVAL` 报错。`0x0000000000F0000F` 在求值中间子树时因算子 `0xF` 报错。把后一字的根改为字面量 `0x1` 得到 `0x0000000000F00001`，此时直接返回 `1`。
   - 帧为 `(9,10,11)` 时，`0xBA9000200880001F`、`0xBA9000200980001F`、`0xBA9000200A80001F` 分别用子树 `ID` 读取 `X`、`Y`、`Z`。该算子取低三位，分派码依次为 `1`、`2`、`3`，对外层操作数 `(1,2)` 得到 `3`、`0`、`4`。

::: {.viz src="ortholisp64-pointer-free-homoiconic-3d-lisp-sandbox" preset="klein-meta-eval" height="500"}
`bit 3` 克莱因 `quote`/`unquote` 编码与受限 `META_EVAL` 分派（`OMEGA//ORTHOLISP-64` · `klein-meta-eval`）：根 `0xF` 仅接受原始数据码 `0, 1, 2, 3, 5`（如 `0x000000220190001F → 4`、`0x000000210090001F → 3`），对其余完整四位值（如读得 `envX = 8` 的 `0x0080000000E0000F`）立即报错（`NUM` / `MODEL`）。
:::

3. **核验三 · 原生三维非结合括号手性显影（左倾树 `= 0` vs. 右倾树 `= 2`）**：
   三维叉积天生满足非结合性（雅可比恒等式取代结合律）。两种括号之差为 $(\mathbf{a}\times\mathbf{b})\times\mathbf{c}-\mathbf{a}\times(\mathbf{b}\times\mathbf{c})=(\mathbf{a}\cdot\mathbf{b})\,\mathbf{c}-(\mathbf{b}\cdot\mathbf{c})\,\mathbf{a}$，所以在任意域上，两种括号的结果相等当且仅当 $\mathbf{a},\mathbf{c}$ 线性相关，或 $\mathbf{b}$ 与 $\mathbf{a},\mathbf{c}$ 的点积都为零。在 $\mathbb{F}_2^3$ 中，`22` 对线性相关的 $(\mathbf{a},\mathbf{c})$ 各容许全部 `8` 个 $\mathbf{b}$，其余 `42` 对各容许 `2` 个，故 `512` 个有序三元组中恰有 $22\cdot 8+42\cdot 2=260$ 个使两种括号的结果相等（`手工推导`）。在 `OrthoLisp-64` 中，括号的左结合与右结合直接体现为三叉树的空间几何左右倾角而无需 `nil` 链表转义：
   - **左结合树 `(cross (cross 1 1) 2)`**（即 $(\mathbf{e}_x \times_{\mathbb{B}} \mathbf{e}_x) \times_{\mathbb{B}} \mathbf{e}_y$，整字 $w_{\mathrm{left}} = \mathtt{0x00000020000101BB}$）：左子树 `subX = 0x101B` 因幂零自湮灭 $\mathbf{e}_x \times_{\mathbb{B}} \mathbf{e}_x = \mathbf{0}$ 归零，整树输出 **`0`**；
   - **右结合树 `(cross 1 (cross 1 2))`**（即 $\mathbf{e}_x \times_{\mathbb{B}} (\mathbf{e}_x \times_{\mathbb{B}} \mathbf{e}_y)$，整字 $w_{\mathrm{right}} = \mathtt{0x000201B00000001B}$）：右子树 `subZ = 0x201B` 先算出 $\mathbf{e}_x \times_{\mathbb{B}} \mathbf{e}_y = \mathbf{e}_z = 4$，根部再在 $\mathbb{F}_2$ 上的三维向量空间 $\mathbb{F}_2^3$（$-1 \equiv +1 \pmod 2$）上算出 $\mathbf{e}_x \times_{\mathbb{B}} \mathbf{e}_z = \mathbf{e}_y = \mathbf{2} \neq 0$！

::: {.viz src="ortholisp64-pointer-free-homoiconic-3d-lisp-sandbox" preset="chirality-cross" height="500"}
$\mathbb{F}_2^3$ 三维布尔叉积非结合括号手性（`OMEGA//ORTHOLISP-64` · `chirality-cross`）：左结合树 `0x00000020000101BB` 因 $\mathbf{e}_x \times_{\mathbb{B}} \mathbf{e}_x = \mathbf{0}$ 归零输出 `0`，右结合树 `0x000201B00000001B` 在 $\mathbb{F}_2^3$ 上算出 $\mathbf{e}_x \times_{\mathbb{B}} \mathbf{e}_z = \mathbf{e}_y = 2$（`NUM` / `MODEL`）。
:::

4. **核验四 · 将 `let*` 示例编译为 `LET_POSIT`，以 `Posit[X, Y]` 槽顺序绑定**
   编译带两级顺序依赖的词法绑定 `(let* ((X (cross 1 2)) (Y (xor X 1))) (cond X Y 2))`：根取 `0xE`（`LET_POSIT`），`subX = 0x201B`（算出 $X = 1 \times_{\mathbb{B}} 2 = \mathbf{4}$ 暂存入 `envX` 槽），`subY = 0x1089`（以叶码 `0x8` 引用 `envX = 4`，算出 $Y = 4 \oplus 1 = \mathbf{5}$ 暂存入 `envY` 槽），`subZ = 0x298C`（同时引用 `0x8 -> 4` 与 `0x9 -> 5`，计算逐位掩码混合 `cond(4, 5, 2) = (4 & 5) | ((4 ^ 7) & 2) = 4 | 2`），整棵 `let*` 程序仅占单字 **$w_{\mathrm{let}} = \mathtt{0x000298C1089201BE}$**，按上述绑定顺序求值得到 **`6`**，出作用域时辅助绑定 `(X, Y)` 随值寄存器自然消隐！
   - `0x008000E000E000EE` 的三个子树均为 `ENV_X`。根 `LET_POSIT` 保留 `X` 的四位值，依次绑定 `X = 8`、`Y = 8` 并返回 `8`。把第一棵子树的算子改为 `0xF`，即 `0x008000E000E000FE`，求值在第一次绑定前报错。

::: {.viz src="ortholisp64-pointer-free-homoiconic-3d-lisp-sandbox" preset="let-posit-frame" height="500"}
`LET_POSIT` 寄存器内顺序词法绑定（`OMEGA//ORTHOLISP-64` · `let-posit-frame`）：单字 `0x000298C1089201BE` 在高 `12-bit` `Posit[X,Y,Z]` 帧中顺序绑定 `X = 4`、`Y = 5`，主体经逐位掩码混合 `cond(4, 5, 2)` 返回 `6`，有界单字求值返回时直接丢弃局部帧而无需堆回收（`NUM` / `MODEL`）。
:::

5. **拟议的多字布局与单字模型的五维架构对照（`MODEL` / `OPEN`）**
   对于超过单字两层（`13` 节点）的 S-表达式，拟用 `ChairTile64`／`ChairAddr64` 连续数组存放多个 `u64`，每个字保存一块两层三叉树。叶槽编码给出字面值或从当前帧取值。如何把操作数绑定到另一字中的计算并求值，仍属 `OPEN`。素数幂乘积 $2^{\ulcorner X \urcorner} \cdot 3^{\ulcorner Y \urcorner} \cdot 5^{\ulcorner Z \urcorner}$ 用三个素数的指数编码有序子节点 $(X,Y,Z)$，其指数向量可按 **`PrimeZeck64`** 打包（[§38.39](ch38-s39-u64-carry-free-tensor-fractran-and-prime-zeckendorf-encoding.md)）。完整的代数 AST 编码仍是开放问题，尚需节点类型标签、算子标签、解码器，以及超出式（38.39.5）中 $L \le 64$ 位宽限制时的多字处理方案。

   | 语言与硬件架构维度 | 二元 `cons` 表示（McCarthy 1960）及后来的 Lisp 家族语义 | `OrthoLisp-64`（`OQR-64` 无指针三维正交同像语言） |
   | :--- | :--- | :--- |
   | **最小组合结构原语** | 二元对 `cons(car, cdr)`（2 端口，多分支须串成右倾 `nil` 链表） | **三维正交砖 `Ortho3(X, Y, Z)`**（3 端口对称，原生承载非结合括号手性） |
   | **物理存储与位宽布局** | 所示补齐链表采用无压缩双指针单元（**`16` 个单元 `= 256 Bytes`**，未计对象头） | **单枚 `u64` 直装 `13` 节点二层三叉树 `52b` $+$ `12b` 环境帧（`8 Bytes` 值类型）** |
   | **子树投影与求值调度** | 完整遍历所示补齐链表访问 `16` 个单元 | 对驻留字按 `4`、`20`、`36` 位固定右移并掩码，无须指针解引用 |
   | **同像性（`quote`, `unquote`, `META_EVAL`）** | 解释器 AST 符号表查找、装箱标签分发或运行时重编译 | **`bit 3` 编码 `quote` 与 `unquote`**。`META_EVAL` 仅接受完整四位值 `0`、`1`、`2`、`3`、`5`，其余值报错 |
   | **`let*` 绑定与生命周期** | Scheme 的 `let*` 按顺序引入词法绑定，存储与回收方式取决于实现 | **高 `12-bit` `Posit[X,Y,Z]` 帧寄存器原位暂存**，单字求值返回时丢弃局部帧，无需堆回收 |

::: {.viz src="ortholisp64-pointer-free-homoiconic-3d-lisp-sandbox" preset="multiscale-wavelet" height="500"}
拟议的多字 `ChairTile64` 树块布局与单字模型对照（`OMEGA//ORTHOLISP-64` · `multiscale-wavelet`）：展示超两层深树在连续 `ChairTile64`／`ChairAddr64` 数组上的拟议分块排布，同时标明跨字操作数绑定、跨字求值与完整代数 AST 编码保持 `OPEN`（`MODEL` / `OPEN`）。
:::

---

## 38.45.4 无指针三维同像语言模型 $\mathfrak{L}_{\mathrm{Ortho64}}$、零浮点精确账本、超深宏展开开放课题与四层认识论封账 {#sec-ch38-45-4}

我们将 `OrthoLisp-64` 的寄存器位域语法、单比特克莱因同像翻转与 `Posit[X]` 环境帧语义封装为正式模型定义，并完成本节的四层认识论封账：

::: {.definition #def-ch38-ortholisp64-homoiconic-register-language-model title="OrthoLisp-64 单寄存器无指针三维正交同像语言模型（MODEL）"}
**`OrthoLisp-64`** 的设计用以下五元组表示（`MODEL`）。前四项给出单字模型的布局与求值原语，第五项记录拟议的多字布局。

$$
\mathfrak{L}_{\mathrm{Ortho64}} \;:=\; \bigl(\mathcal{W}_{52+12},\; (\operatorname{projX}_{16}, \operatorname{projY}_{16}, \operatorname{projZ}_{16}),\; (\operatorname{quote}_{\&\mathtt{7}}, \operatorname{unquote}_{|\mathtt{8}}),\; (\mathsf{LET\_POSIT}_{\mathtt{0xE}}, \mathsf{META\_EVAL}_{\mathtt{0xF}}),\; \mathcal{A}_{\mathrm{Chair}/\mathrm{PZ}}\bigr), \tag{38.45.5}
$$

其中：

1. **`52 + 12 = 64 bits` 正交三叉字布局 $\mathcal{W}_{52+12}$**：按式（38.45.2）将 `1 + 3 + 9 = 13` 个 `4-bit` 克莱因同像节点（`52 bits` 完备二层三叉 AST）与 `3` 个 `4-bit` 局部词法环境槽 `(envX, envY, envZ)`（`12 bits`）无指针封装入单枚值类型 `u64`；
2. **驻留字无指针子树投影 $(\operatorname{projX}_{16}, \operatorname{projY}_{16}, \operatorname{projZ}_{16})$**：以式（38.45.3）的固定移位与掩码进行子树提取，无需堆内存 `car`/`cdr` 指针解引用。
3. **克莱因 `bit 3` 同像对偶 $(\operatorname{quote}_{\&\mathtt{7}}, \operatorname{unquote}_{|\mathtt{8}})$**：在 `4-bit` 槽内以 `bit 3 = 0`（`0..7` 静态 $\mathcal{B}_1$ 数据原子）与 `bit 3 = 1`（`8..15` 活跃原语算子／环境槽引用）编码代码与数据的转换。求值还取决于槽位与操作数规则。
4. **词法架桥与元循环唤醒原语 $(\mathsf{LET\_POSIT}_{\mathtt{0xE}}, \mathsf{META\_EVAL}_{\mathtt{0xF}})$**。`LET_POSIT` 在单字顶部 `12-bit` 帧内实现 `Posit[X, Y]` 顺序绑定，返回时丢弃局部帧，无需堆回收。`META_EVAL` 将 `subY` 算出的 `0`、`1`、`2`、`3`、`5` 提升为值算子。`META_EVAL` 仅在根处执行，拒绝其余完整四位值。被求值的子树算子 `0xF` 也报错。
5. **拟议的多字布局 $\mathcal{A}_{\mathrm{Chair}/\mathrm{PZ}}$**。对于更深的树，拟用 `ChairTile64`／`ChairAddr64` 连续数组存放树块，并考虑用 `PrimeZeck64` 的素数幂形式编码有序子节点。跨字操作数绑定、跨字求值和完整的代数 AST 编码保持 `OPEN`。
:::

::: {.example #ex-ch38-ortholisp64-vs-cons-heap-audit title="52+12=64 位锁合、256B 与 8B 的表示开销对比、META_EVAL 单比特动态造算子、F_2^3 非结合左右手性及 let* 架桥的零浮点精确账本（手工推导 / NUM）"}
下表所示机器字编码与求值结果经零浮点精确 64 位整数算术核实（`手工推导` / `NUM`）。首行对照寄存器求值与补齐式 `cons` 链表按同一套有界算子规则求值的结果。

| 同像语言核验维度 | 显式 `OrthoLisp-64` 字与对照输入 | 零浮点精确核验结果 |
| :--- | :--- | :--- |
| **13 节点位宽锁合与零指针压缩** | `(cond (xor 5 2) (cross 1 2) (and 7 3))`<br>$w_{\mathrm{ortho}} = \mathtt{0x000307A201B2059C}$ | $(1+3+9)\times 4 + 12 = \mathbf{52 + 12 = 64\text{ bits}}$（`1` 枚 `u64 = 8B`，无指针解引用），对照所示补齐链表的 **`16` 个 `ConsCell`（`256B`，未计对象头，完整遍历访问 `16` 个单元）**。两种表示按同一套有界算子规则求值均得 **`4`** |
| **`Code == Data` `bit 3` 同像翻转** | $\operatorname{quote}(\mathtt{0xB}),\;\operatorname{unquote}(3)$；`META_EVAL` `0xF`<br>$\mathtt{0x000000220190001F}$ vs. $\mathtt{0x000000210090001F}$ | $\operatorname{quote}(\mathtt{0xB}) = \mathbf{3}$，$\operatorname{unquote}(3) = \mathtt{0xB}$；`Y` 算出 `3` 唤醒 `CROSS` 得 **`4`**，`Y` 算出 `1` 唤醒 `XOR` 得 **`3`**。`0x0080000000E0000F` 读得 `envX = 8` 并报错 |
| **$\mathbb{F}_2^3$ 三维叉积非结合括号手性** | 左倾 `((e_x × e_x) × e_y)`：$\mathtt{0x00000020000101BB}$<br>右倾 `(e_x × (e_x × e_y))`：$\mathtt{0x000201B00000001B}$ | 左结合树因幂零自湮灭输出 **`0`**；右结合树在 $\mathbb{F}_2^3$ 上经 $\mathbf{e}_x \times_{\mathbb{B}} \mathbf{e}_z$ 输出 **`2`**（$\mathbf{e}_y$），手性零歧义分离 |
| **`let*`／`Posit[X, Y]` 寄存器内架桥** | `(let* ((X (cross 1 2)) (Y (xor X 1))) (cond X Y 2))`<br>$w_{\mathrm{let}} = \mathtt{0x000298C1089201BE}$ | $X = \mathbf{4} \to \mathrm{envX}$，$Y = 4\oplus 1 = \mathbf{5} \to \mathrm{envY}$，主体的逐位掩码混合 `cond(4,5,2)` 输出 **`6`**。单字求值器在返回时丢弃局部帧，无需堆回收 |
:::

::: {.problem #prob-ch38-ortholisp64-macro-hygiene-and-deep-tree-spill title="任意深度高阶闭包跨 ChairTile64 数组溢出协议、卫生宏（Hygienic Macros）展开的剩余部分与通用符号工作负载端到端吞吐基准（OPEN）"}
将 `OrthoLisp-64` 扩展到多字时，首先要确定如何绑定和求值跨字操作数。值算子不必增加：[@rem-ch38-ortholisp64-complete-operators] 表明，现有算子的表达式树已能写出三位值上的每一个函数，只是三变量函数的绝大多数装不进一个字。跨字操作数的绑定与求值，以及以下三项课题，均属 `OPEN`。

1. **跨字逃逸高阶函数闭包的线性所有权管理**：当内层函数捕获的环境生命周期超出单枚 `u64` 顶部 `12-bit` 帧且跨越多块 `ChairTile64` 原胞逃逸时，如何在保持免追踪式 GC 的前提下结合线性类型／区域内存（Linear / Region Memory）静态回收跨字闭包仍待完整编译器实现；
2. **位棋盘级卫生宏展开（Bit-Level Hygienic Macro Expansion）的剩余部分**：[§38.45.2](#sec-ch38-45-2) 已手工推出树形项放进三个环境槽的条件、不引发变量捕获的展开方法和单字两层链的条件。仍待解决的是多字项的编码，放不下时在内联、重算与跨字存放之间的最优取舍，逃逸闭包、生成宏的宏以及 `META_EVAL` 根与绑定组合时的卫生性，以及经形式化验证的宏展开器；
3. **大规模符号代数与定理证明工作负载上的端到端实测**：`OrthoLisp-64` 数组表示相对现代压缩指针（Compressed-OOP / NaN-boxing）与竞技场分配（Arena-allocated）LISP／Rust AST 内核在百万节点级改写任务上的真实缓存命中率与墙钟加速比尚待基准实测。
:::

::: {.remark #rem-ch38-ortholisp64-epistemic-boundary title="麦卡锡 IBM 704 LISP、Scheme 词法闭包、无 GC 线性 LISP 与扁平数据并行函数式编译文献归属及四层认识论封账"}
本节严格恪守全书四层认识论边界契约（对应原始命题总账 **[A198](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-207`］；外部编程语言史与编译器文献归属第 3 款，跨字操作数绑定与求值、高阶闭包生命周期和百万节点级工业吞吐基准保持第 4 款及 [@prob-ch38-ortholisp64-macro-hygiene-and-deep-tree-spill] 的 `OPEN` 状态）：

1. **机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch38-ortholisp64-omega-axiom-free-anchors] 的 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方声明公理列表全为 `[]`）与 [@thm-ch38-ortholisp64-page-cross-pinching-anchors] 的 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）严格覆盖其各自陈述的数学结论；
2. **零浮点精确 `OrthoLisp-64` 位级编码与元循环求值账本（`手工推导` / `NUM`）**：`52 + 12 = 64 bits`（$13 \times 4 + 3 \times 4 = 64$）位域锁合、`0x000307A201B2059C`（`8 Bytes`，无指针解引用）与所示补齐式 `cons` 链表（`16` 个 `ConsCell`，`256 Bytes`，未计对象头，完整遍历访问 `16` 个单元）按同一套有界算子规则求值均得 `4`、`quote(0xB) = 3` 与 `unquote(3) = 0xB` 及 `META_EVAL` 动态合成算子（`0x000000220190001F -> 4`、`0x000000210090001F -> 3`）、$\mathbb{F}_2^3$ 布尔叉积非结合左右手性（`0x00000020000101BB -> 0` vs. `0x000201B00000001B -> 2`）以及 `LET_POSIT` 链式绑定 `0x000298C1089201BE -> 6`（[@ex-ch38-ortholisp64-vs-cons-heap-audit]）均由精确 64 位整数算术直接核实；
3. **外部编程语言与体系结构文献归属（文献结果，未在本书形式化）**：LISP 语言、S-表达式元循环求值器 `eval`/`apply` 及 IBM 704 36 位字 `CAR`/`CDR` 位段起源归属 J. McCarthy（*Recursive Functions of Symbolic Expressions and Their Computation by Machine, Part I*, *CACM* 3(4), 1960）；后来 Scheme 的词法作用域和 λ 演算闭包语义见 G. J. Sussman & G. L. Steele Jr.（*Scheme: An Interpreter for Extended Lambda Calculus*, MIT AI Memo 349, 1975）与 G. L. Steele Jr. & G. J. Sussman（*Lambda: The Ultimate Imperative*, 1976）。`let*` 是 Scheme 中顺序引入词法绑定的形式。紧凑链表编码（CDR-coding）与免追踪式 GC 线性 LISP 探索归属 W. J. Hansen（1969）、G. L. Steele Jr.（1977）与 H. G. Baker（*Lively Linear Lisp — 'Look Ma, No Garbage!'*, *ACM SIGPLAN Notices* 27(8), 1992）；嵌套数据并行函数式树扁平化编译与寄存器位运算技巧分别归属 G. E. Blelloch（*NESL*, 1990/1994）与 H. S. Warren Jr.（*Hacker's Delight*, 2012）；
4. **`OrthoLisp-64` 三维同像寄存器语言模型与开放语言工程边界（`MODEL` / `OPEN`）**：五元模型 $\mathfrak{L}_{\mathrm{Ortho64}}$（[@def-ch38-ortholisp64-homoiconic-register-language-model]）将麦卡锡同像 S-表达式从二元 `cons` 指针堆提升至单枚 `u64` 的 `52 + 12 = 64 bits` 三叉正交砖，并规定 `bit 3` 的克莱因翻转与 `Posit[X,Y,Z]` 的局部帧规则。单字模型的求值无需堆回收，多字数组属于拟议布局。跨字操作数绑定与求值、逃逸高阶闭包所有权、卫生宏展开的剩余部分（多字项、放不下时的最优取舍与形式化验证等）和大规模通用符号负载基准严格保持红色 **`OPEN`**（[@prob-ch38-ortholisp64-macro-hygiene-and-deep-tree-spill]）。
:::

---

`OrthoLisp-64` 的单字模型借鉴早期 LISP 用位域表达结构、让代码和数据共享 S-表达式表示的做法。模型还用自己的寄存器帧实现了 Scheme 式的顺序词法绑定示例。子树之间的数据依赖决定逻辑调度。实际的指令选择与延迟取决于目标硬件。

[§38.41](ch38-s41-oqrc-oqr64-engineering-applications-and-three-prototypes.md) 和[§38.44](ch38-s44-spatial-lifting-compiler-translation-validation-and-nc-pcomplete-boundary.md)涉及证明检查与翻译验证。`.mm0` 证明可使用显式领域公理。在基于 CNF 的电路验证中，编码器生成 Tseitin 子句，`DRAT`／`LRAT` 检查器接收 CNF 并检查证书。[§38.46](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md) 提出的 `OQR-0` 直接对 `u64` 中的有界真值表执行 `NAND` 求值和切口合并。

<a id="ortholisp64-full-lab"></a>

::: {.viz src="ortholisp64-pointer-free-homoiconic-3d-lisp-sandbox" height="620"}
完整实验室（`OMEGA//ORTHOLISP-64`）：串联五大无指针三维同像语言实验卡——`cons-vs-ortho64`（`16` 单元 `256B` 补齐链表对比 `8B` 单字 `0x000307A201B2059C` 求值 `= 4`）、`klein-meta-eval`（`bit 3` `quote`/`unquote` 与受限 `META_EVAL` 数据码 `{0,1,2,3,5}` 分派）、`chirality-cross`（$\mathbb{F}_2^3$ 布尔叉积非结合左右手性 `0` vs. `2`）、`let-posit-frame`（`LET_POSIT` 单字帧绑定 `0x000298C1089201BE → 6`）及 `multiscale-wavelet`（拟议多字深树布局与 `OPEN` 跨字求值边界）；支持三维旋转、逐步归约追踪与依据抽屉核查。
:::
