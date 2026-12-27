# 38.40 正交商余计算理论（OQRC）与 `OQR-64` 类型化寄存器架构：裸 `(2, ·³)` 张量代数、素数幺半群时空并发、`Posit[X]` 扩域压缩与携带证明的 64 位多视图 {#sec-ch38-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64}

> “将此前推演中浮现的代数、逻辑、几何与寄存器洞见，抽离一切物理隐喻与文学修辞，按理论计算机科学与数理逻辑的学术规范，完整构建为一套自洽、可执行的正式计算理论——正交商余计算理论（$\mathbf{OQRC}$）与 `OQR-64` 类型化寄存器架构，涵括类型数据公理（$\mathcal{K}_{2,3}$）、商余操作语义（$\mathcal{M}_{\mathrm{QR}}$）、有切扩域证明复杂性（$\mathsf{Posit}[X]$）与四视图 64 位寄存器语义。”

从[§38.21](ch38-s21-fivefold-self-reference-and-quotient-remainder-ontology.md)一路推进至[§38.39](ch38-s39-u64-carry-free-tensor-fractran-and-prime-zeckendorf-encoding.md)，第三十八章沿着几何与物理脉络先后揭示了商余带余除法、裸 $(\mathbf{2}, (\cdot)^3)$ 正交布线、`Posit[X]` 扩域压缩、行列式与积和式同态分界及免进位 `u64` / `PrimeZeck64` 寄存器视图五项核心结构。后续各节要把它们用作计算底座，在此之前，站在理论计算机科学（TCS）的严格立场上必须提出一道去滤镜检验：**倘若抽离一切物理学隐喻与宇宙论修辞，这组结构能否独立站稳为一门具显式类型签名、小步操作语义、证明复杂性演算与类型化 64 位寄存器架构的正式可执行计算理论？**

节首题记（原文台账见[附录 A.3 原始命题对照表 **A192**（`TURN-201`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）以正式构建 **正交商余计算理论（$\mathbf{OQRC}$）** 与 **`OQR-64`** 架构给出肯定回答：**在本书 `MODEL` 形式化综合与零浮点有限算术核验（`手工推导` / `NUM`）下，$\mathbf{OQRC}$ 以四层紧耦合正式结构取代一维进位标量字——（一）以二元基 $\mathbb{B} = \{0,1\}$ 的笛卡尔积为类型，并以三维正交积 $\mathcal{T}_3(A) = A_x \times A_y \times A_z$ 为指定三轴构造的裸正交张量代数 $\mathcal{K}_{2,3}$，经零算术指数分配同构 $\Upsilon_{A,B}$ 重组为 $\mathcal{B}_1$（$\mathbb{F}_2$-维数 $3$，$8$ 态）、$\mathcal{B}_2 \cong \mathcal{B}_1^{\mathrm{out}} \times \mathcal{B}_1^{\mathrm{in}}$（$\mathbb{F}_2$-维数 $6$，$64$ 态）与 $\mathcal{B}_3 \cong \mathcal{T}_3(\mathcal{B}_1)\times \mathcal{B}_1$（$\mathbb{F}_2$-维数 $12$，$4096$ 态），其右投影 $\pi_{\mathrm{macro}}$ 严格满足 $12 = 3 + 9$ 秩—零度分解与均匀 $512$ 态纤维；（二）定义于素数指数自由交换幺半群 $\mathcal{S} = \bigoplus_{p\in\mathbb{P}}\mathbb{N}\cdot\mathbf{e}_p$ 上的商余抽象机 $\mathcal{M}_{\mathrm{QR}}$，按一条规则的分母素数是否落入另一条规则的支撑，将空间 CRT 可交换并行（互素支撑的 `5/2` 与 `7/3` 在 `[2, 2, 0, 1]` 上双序同落 `[1, 1, 1, 2]`）与时间不可交换因果序（`5/2` 写入 `3/5` 的分母素数 `5`，两种次序给出 `[1, 3, 0, 1] != [1, 2, 1, 1]`）精准切分，以 `[5/2, 5/3]` 在 `9` 步内免进位将 `[4, 5, 0]` 算至 `[0, 0, 9]`，并按规范 `PrimeZeck64` 将 `[2, 2, 0, 1]` 无损压入精确 `13 bits`（`0011001111011`）；（三）保守扩域演算 $\mathsf{Posit}[X]$，在 $6$-bit 前缀异或契约上核实 `64/64` 偶校验等价（`32` 偶态各具唯一见证、`32` 奇态零见证），将 $n = 12$ 偶校验 CNF 由 `2048` 条原生子句压至 `42` 条扩域子句，并对照行列式行消元求余不变性（`-2 = -2`）与积和式破缺（`10 != -2`）及 `32` 子句 `3-CNF` 护城河（`42` 处 `32/32` 唯一解对比 `21` 陷于 `30/32` 且六邻皆 `29/32`）；（四）涵盖 `TENSOR_2C2C`、`BILOCAL_Q64`、`PRIME_ZECK64`、`SUPEROP_12x5` 四视图的 `OQR-64` 类型化寄存器架构，支撑有限视界携带证明验证（Proof-Carrying Verification）！** 恪守第三十八章四小节架构与四层认识论契约，[§38.40.1](#sec-ch38-40-1)定格八项零公理冻结锚点（蓝色 `LEAN ✓ · 无公理`）并公理化 $\mathcal{K}_{2,3}$ 数据本体；[§38.40.2](#sec-ch38-40-2)汇集十四项通用冻结锚点（组级绿色 `LEAN ✓`）并展开 $\mathcal{M}_{\mathrm{QR}}$ 操作语义、时空对易切分与 `PrimeZeck64` 存储律；[§38.40.3](#sec-ch38-40-3)构建 $\mathsf{Posit}[X]$ 证明压缩与商余同态复杂性诊断；[§38.40.4](#sec-ch38-40-4)给出 `OQR-64` 规格、五元模型 $\mathfrak{C}_{\mathrm{OQRC}}$、零浮点定量核验账本、开放前沿与四层认识论封账。

---

## 38.40.1 八项零公理内核锚点与公理化数据本体 $\mathcal{K}_{2,3}$ {#sec-ch38-40-1}

我们首先将 $\mathbf{OQRC}$ 锚定于本版锁文件官方声明公理列表严格为空（`[]`，蓝色 **`LEAN ✓ · 无公理`**）的八条冻结声明，覆盖确定性与停机稳定 `FRACTRAN` 跃迁、赫维茨晶核与模 $5$ 生成元代数、二阶射流三次幂归零及劳维尔自应用对角逃逸：

::: {.theorem #thm-ch38-oqrc-omega-axiom-free-anchors title="确定性与停机稳定 FRACTRAN 跃迁、赫维茨晶核模方恒四、模五秩一分解与逆对零积、有理二阶射流三次幂归零与腰点展开及劳维尔自应用片段总包定理组（零公理组）" lean="D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_rank_one,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package"}
在本版锁文件解析出的提交与官方声明公理测量后端下，以下八条声明的官方公理列表均严格为空（`[]`）并同时成立：

1. **确定性单步与停机稳定 `FRACTRAN` 操作语义**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任意 `prog : Fractran.Program` 与自然数 $n, m_1, m_2$，若 `Step prog n m₁` 与 `Step prog n m₂` 同成立则 $m_1 = m_2$；一旦在步数 $k$ 停机（`Halts prog (run prog k n)`），对一切 `extra : Nat` 恒有 `run prog (k + extra) n = run prog k n`；
2. **赫维茨晶核加倍模方恒四、模 $5$ 秩一分解与逆对零积**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`mod_five_rank_one`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_rank_one)、[`mod_five_product_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero)）：任一 `u : Hurwitz.Core` 满足 `u.doubled.normSq = 4`；任一 `g : Hurwitz.Generator` 的模 $5$ 矩阵分解为非零秩一外积；且 `((split5 g.coordinates).mul (split5 h.coordinates)).isZero = g.isOpposite h`；
3. **有理二阶射流三次幂归零、腰点展开与劳维尔自应用逃逸包**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：在三槽有理二阶射流 `Jet2` 上，$(\varepsilon_{\mathrm{jet}}\cdot\varepsilon_{\mathrm{jet}})\cdot\varepsilon_{\mathrm{jet}} \approx \langle 0, 0, 0\rangle$ 且 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；在任意自应用片段上，凡无不动点自映射 $f$ 必逃逸任意表格目录 $h : A \to A \to Y$。
:::

::: proof
第 1 款按优先级分数表归纳证出首项匹配唯一性与停机不变性；第 2 款核验有限赫维茨晶核模方及模 $5$ 外积与逆对乘积；第 3 款以整数交叉相乘化简二阶射流乘积，并对劳维尔对角项 $a \mapsto f(h(a)(a))$ 反证。完整证明由 Lean 内核检查。
:::

传统计算模型（一维图灵磁带与冯·诺依曼位权字 $\sum_i b_i 2^i$）默认将多维结构压平为进位耦合标量，使跨轴进位波纹破坏坐标独立性（[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)）。$\mathbf{OQRC}$ 转而以无进位正交张量类型宇宙 $\mathcal{K}_{2,3}$ 为起点（有限空间维数、秩与纤维计数属 **`手工推导` / `NUM`**，范畴积分配律属 **`文献结果`**，将三级包络确立为 $\mathbf{OQRC}$ 原生数据本体属 **`MODEL`**）：

1. **最小类型签名与纯连线指数分配同构（`手工推导` / `NUM` + `MODEL`）**：
   $\mathcal{K}_{2,3}$ 从二值类型 `Two` 出发，对笛卡尔积封闭。指定的三轴运算 `Ortho3` 是笛卡尔立方。
   - **二元极性基（`Two`）**。$\mathbb{B} := \{0, 1\}$，配备免进位布尔异或（$\oplus$）与合取（$\land$）；
   - **三维正交积（`Ortho3`）**。对任意类型 $A$，构造三轴解耦积 $\mathcal{T}_3(A) := A_x \times A_y \times A_z$。

   对任意类型 $A, B$，零算术**指数分配转置算子**仅做连线分束与合束，不改写任何比特值：

   $$
   \Upsilon_{A,B} \;:\; \mathcal{T}_3(A \times B) \;\xrightarrow{\;\sim\;}\; \mathcal{T}_3(A) \times \mathcal{T}_3(B), \qquad \bigl((a_x, b_x),\, (a_y, b_y),\, (a_z, b_z)\bigr) \;\longmapsto\; \bigl((a_x, a_y, a_z),\, (b_x, b_y, b_z)\bigr). \tag{38.40.1}
   $$

2. **单代三级标准数据包络与秩—零度闭合（`手工推导` / `NUM`）**：
   以下三级寄存器类型由笛卡尔积构成。$\Upsilon_{A,B}$ 将各级类型重排为所示的砖块乘积。
   - **一阶状态余数核 (`Brick1`) $\mathcal{B}_1 := \mathcal{T}_3(\mathbb{B})$**（$\mathbb{F}_2$-维数 $3$，$2^3 = 8$ 态）：配备免进位布尔交错叉积 $(u \times_{\mathbb{B}} v)_x := (u_y \land v_z) \oplus (u_z \land v_y)$（轮换对称），满足基循环闭合 $\mathbf{e}_x \times_{\mathbb{B}} \mathbf{e}_y = \mathbf{e}_z$ 与全 $8$ 态自湮灭 $u \times_{\mathbb{B}} u = \mathbf{0}$（[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)）；实值函数空间 $\mathcal{B}_1 \to \mathbb{R}$ 在 $8 \times 8$ 沃尔什—阿达马变换下正交分解为 $1_{\text{单极}} + 3_{\text{偶极}} + 3_{\text{四极}} + 1_{\text{八极}}$ 多体壳层；
   - **二阶双端转移核 (`Brick2`) $\mathcal{B}_2 := \mathcal{T}_3(\mathbb{B} \times \mathbb{B}) \xrightarrow{\sim} \mathcal{B}_1^{\mathrm{out}} \times \mathcal{B}_1^{\mathrm{in}}$**（$\mathbb{F}_2$-维数 $6$，$64$ 态）：对角集 $\Delta := \{(u, u) \mid u \in \mathcal{B}_1\} \cong \mathcal{B}_1$ 有 $8$ 个元素，补集有 $56$ 个元素。按行索引 $8m+\ell$ 将 $(101_2,010_2)$ 映至 $42$，将 $(010_2,101_2)$ 映至 $21$。在顶点 $(m,111_2)$ 上，用 $\ell \oplus 1$ 翻转最低位轴得到 $(m,110_2)$。若对展平索引加 $1$，当 $0 \le m < 7$ 时得到 $(m+1,000_2)$，进位传入宏观坐标。
   - **三阶粗粒化超算符包络 (`Brick3`) $\mathcal{B}_3 := \mathcal{T}_3(\mathcal{B}_1 \times \mathbb{B}) \xrightarrow{\sim} \mathcal{T}_3(\mathcal{B}_1) \times \mathcal{B}_1$**（$\mathbb{F}_2$-维数 $12$，$4096$ 态）：右连线投影 $\pi_{\mathrm{macro}} : \mathcal{B}_3 \twoheadrightarrow \mathcal{B}_1$ 为精确 $\mathbb{F}_2$-线性满射，其秩 $\operatorname{rank}_{\mathbb{F}_2}(\pi_{\mathrm{macro}}) = \mathbf{3}$、零度 $\dim_{\mathbb{F}_2}\ker(\pi_{\mathrm{macro}}) = \mathbf{9}$（`3 + 9 = 12`），将全部 $4096$ 微态均匀折叠为 $8$ 条大小恒为 $2^9 = \mathbf{512}$ 的等势纤维（$4096 = 8 \times 512$，在单项基半字节解码下与[§38.35](ch38-s35-fourfold-4096-ouroboros-closure-512-trace-and-fractal-klein-chair44-sponge.md)及[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)逐位一致）！

::: {.viz src="oqrc-formal-computation-and-oqr64-architecture-sandbox" preset="tensor-fibers" height="500"}
交互式 $\mathcal{K}_{2,3}$ 正交张量与 $\pi_{\mathrm{macro}}$ 纤维舞台（`OMEGA//OQRC-64`）：拖动三维模型旋转，拖动圆环手柄或按方向键逐步检视 $8$ 条均匀 $512$ 态纤维（$\operatorname{rank}_{\mathbb{F}_2} = 3$、$\operatorname{nullity} = 9$、$8 \times 512 = 4096$）（`NUM` / `MODEL`；打开[完整实验室](#oqrc-64-full-lab)可切换全部实验与透镜）。
:::

---

## 38.40.2 十四项通用冻结锚点与商余操作语义（$\mathcal{M}_{\mathrm{QR}}$） {#sec-ch38-40-2}

为将非对易四元数 `FRACTRAN` 顺序分离、二进制齐肯多夫自动机与实数线单射性、物理移位减法整除机、任意深度递归页表回根、$2\times 2$ 行列式乘法同态、回溯查表非前瞻失效、对角相位盲区、未读正交投影与捏合相干亏损、八通道沃尔什崔矩阵、三阶不动槽平方律及划分商分解锚定于机器验证基础，我们汇集本版锁文件所钉十四条通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch38-oqrc-quotient-machine-complexity-anchors title="四元数 FRACTRAN 词序分离、二进制齐肯多夫自动机与线程单射；物理整除机、递归页表与 2×2 行列式乘法同态；回溯查表非前瞻失效、对角相位盲区、未读正交投影、记录捏合幂等与相干亏损；以及八通道沃尔什崔矩阵、三阶不动槽平方律与划分商分解定理组" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes,D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective,D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul,D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure,D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
在本版锁文件解析出的提交所钉冻结声明集中，以下十四条数学定理按四组主题分列，在各自显式前提下同时成立：

1. **四元数 `FRACTRAN` 顺序分离、二进制齐肯多夫无相邻 `1` 等价与齐肯多夫线程单射**（[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)、[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)、[`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective)）：反序四元数字 `psiXY` 与 `psiYX` 模方相等而 `gateUnwindY` 仅在 `psiXY` 上触发；二进制字在 `binaryZeckendorfBase.eval` 下接受当且仅当满足 `NoAdjacentOnes word`；且 `zeckendorfRealThread` 单射；
2. **物理二进制整除机、任意深度递归页表回根与 $2\times 2$ 行列式乘法同态**（[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul)）：对 $a < 2^w$ 与 $0 < d < 2^w$，`divMachine` 经 `divPositiveRunTime w` 步到达完成配置 `divDoneCfg` 并输出精确余数 $a \bmod d$ 与商 $\lfloor a/d\rfloor$；自映射页表将 `[i,j]` 路由至 `data`、`[selfSlot,i]` 路由至 `leaf`、任意深度 `selfSlot` 均回根 `root`；且一切 $A, B : \mathrm{Mat2}$ 满足 $\det(AB) = \det(A)\det(B)$；
3. **回溯查表非前瞻失效、对角相位盲区、未读正交投影、记录捏合幂等与相干亏损**（[`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)、[`diagonal_prime_observables_cannot_recover_relative_phase`](lean:D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)）：全表抄写的回溯损失为零，而依赖集合包含全部记录的承诺在每条记录处都违背非前瞻性；对角单比特可观测量无法区分 $\rho_+$ 与 $Z\rho_+ Z$；完备记录捏合满足五项正交投影与幂等律；且 $2\times 2$ 对角捏合丢弃 $\lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$；
4. **八通道沃尔什 $64\times 64$ 崔矩阵、三阶不动槽平方律与划分商分解**（[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)、[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：$M_8(\mathbb{C})$ 上计算基接沃尔什基未读捏合的崔矩阵为秩 $64$ 阵 $J = \frac{1}{8}\mathbf{I}_{64}$；与 $\sigma$ 相容且满足 $\pi^3 = 1$ 的对置换满足 $\lvert\operatorname{Fix}(\pi)\rvert = \lvert\operatorname{Fix}(\sigma)\rvert^2$；非空集 $X$ 上目标映射沿读出分解等价于划分拓扑至离散拓扑连续。
:::

::: proof
第 1–4 款分别由四元数步进求值、双态齐肯多夫自动机归纳、移位减法循环不变量、$2\times 2$ 行列式展开、对角迹消去、正交投影幂等性、$|W_{ij}|^2 = \frac{1}{8}$、三阶对置换轨道计数与单点原像开性证毕。完整证明由 Lean 内核检查。
:::

立足上述锚点，我们正式定义 **商余抽象机 $\mathcal{M}_{\mathrm{QR}}$**（小步规则、对易见证、`9` 步加法轨迹与 `13`-bit `PrimeZeck64` 见证属 **`手工推导` / `NUM`**，经明斯基双计数器模拟导出的图灵完备性属 **`文献结果`**，将规则能否交换的分界（分母素数是否落入对方支撑）诠释为并发空间与因果时间属 **`MODEL`**）：

1. **状态空间与小步商余操作语义（`手工推导` / `NUM` + `LEAN ✓ · 无公理`）**：
   机器状态取自素数指数自由交换幺半群 $\mathcal{S} := \bigoplus_{p \in \mathbb{P}} \mathbb{N}\cdot\mathbf{e}_p \cong (\mathbb{N}_+, \times)$ 中的有限支撑向量 $s = [e_1, e_2, \dots, e_k] \leftrightarrow \prod_{i=1}^k p_i^{e_i}$。程序为有限条正有理数既约规则构成的优先级表 $\Pi = [r_1, \dots, r_m]$，其中 $r_j = \mathcal{A}_j / \mathcal{D}_j$（$\gcd(\mathcal{A}_j, \mathcal{D}_j) = 1$，分子分母指数向量 $\mathbf{a}_j, \mathbf{d}_j \in \mathcal{S}$）。当且仅当 $\mathbf{d}_j \le s$ 逐分量成立（即精确零余整除 $\mathcal{D}_j \mid N$）时规则 $r_j$ **就绪**；每拍选取**首条**就绪规则执行原子跃迁 `Step-Quotient`。

   $$
   s \;\xrightarrow{\;r_j\;}\; s' := (s - \mathbf{d}_j) + \mathbf{a}_j \qquad \bigl(\text{即 } N \mapsto (N / \mathcal{D}_j)\cdot\mathcal{A}_j\bigr); \tag{38.40.2}
   $$

   若无规则就绪，`Halt-Remainder` 在当前状态停机（单步确定性与停机后幂等稳定由 [`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic) 与 [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable) 认证）。

2. **时空对易分解与免进位可计算性（`手工推导` / `NUM` + `文献结果` + `MODEL`）**：
   定义规则 $r = (\mathbf{a}, \mathbf{d})$ 的**素数支撑集** $\operatorname{supp}(r) := \{p_i \mid a_i > 0 \lor d_i > 0\}$。以下比较中的 $T_r$ 在规则 $r$ 就绪时执行跃迁，否则返回原状态。
   - **空间 CRT 并行律（互素支撑规则严格可交换）**：只要 $\operatorname{supp}(r_1) \cap \operatorname{supp}(r_2) = \emptyset$，两转移算子对任意状态严格对易 $T_{r_2}(T_{r_1}(s)) = T_{r_1}(T_{r_2}(s))$！在 $\mathrm{reg}_0 = [2, 2, 0, 1]$（素数序 $[2,3,5,7]$）上取互素规则 $T_A = 5/2$（`[-1, 0, +1, 0]`）与 $T_B = 7/3$（`[0, -1, 0, +1]`），两种执行顺序恒落同一终态 **`[1, 1, 1, 2]`**（`NUM`）；
   - **时间因果序（共享素数支撑可能破坏对易性）**：规则的支撑集有交集时，一条规则可能改变另一条规则的就绪条件。在同一 $\mathrm{reg}_0 = [2, 2, 0, 1]$ 上取共享素数 $5$ 的 $T_A = 5/2$ 与 $T_C = 3/5$（`[0, +1, -1, 0]`）：先 $T_A$ 后 $T_C$ 得 $T_C([1, 2, 1, 1]) = \mathbf{[1, 3, 0, 1]}$；反之 $T_C$ 在 $\mathrm{reg}_0$ 上因 $p_5$ 指数为 $0$ 不可触发（保持原态），随后执行 $T_A$ 得 $\mathbf{[1, 2, 1, 1]} \neq [1, 3, 0, 1]$（`NUM`，对照 [`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation) 的非阿贝尔顺序分离）。共享素数并不总是破坏交换：只出现在两个分子里的素数没有妨碍，`5/2` 与 `5/3` 就可交换。精确判据见 [@rem-ch38-commuting-guarded-rules]；
   - **图灵通用性与显式免进位加法见证**：在指数无界的模型中，$\mathcal{M}_{\mathrm{QR}}$ 可模拟任意明斯基双计数器机，因而具有图灵完备性（Conway 1987，`文献结果`）。对给定的有限步数上限 $H$，至多模拟 $H$ 步即可判定机器是否在该步数内停机。具体地，双规则程序 $\Pi_{\mathrm{add}} = [5/2,\, 5/3]$ 从初态 $\mathrm{addInit} = [4, 5, 0]$（$2^4 \cdot 3^5$）出发，经 **`9` 步确定性跃迁**（$4$ 次 `5/2` 接 $5$ 次 `5/3`）停机于 **`[0, 0, 9]`**（$5^9$），纯靠指数搬运完成 $4 + 5 = 9$ 而全程无进位（`NUM`）！

加法程序的两条规则共用素数 $5$，却可以交换。这引出一个一般问题：**如果一张规则表里任意两条都可交换，它会怎样运行，又能算出什么？** 答案是，步数与终态都能从初态直接读出，能算出的函数也因此可以全部列出。

::: {.remark #rem-ch38-commuting-guarded-rules title="两两可交换的规则表：交换判据、停机步数、终态、逆命题与可算函数"}
**附引用的陈述由 Lean 内核验证，其余为手工推导。** 设有限程序的规则 $r_j = \mathcal{A}_j/\mathcal{D}_j$ 都是既约分数，每个 $\mathcal{D}_j > 1$。规则未就绪时，$T_r$ 不改变状态。记 $s_p$ 与 $d_{j,p}$ 为素数 $p$ 在状态 $s$ 与分母 $\mathcal{D}_j$ 中的指数。令

$$
\begin{aligned}
k_j(s)&=\min_{p\mid\mathcal{D}_j}\left\lfloor\frac{s_p}{d_{j,p}}\right\rfloor,\qquad K(s)=\sum_j k_j(s),\\
F(s)&=s+\sum_j k_j(s)\,(\mathbf{a}_j-\mathbf{d}_j).
\end{aligned}
$$

$k_j(s)$ 就是从 $s$ 出发只用 $r_j$ 时它能触发的次数。

1. **两条规则。** 设 $r_1 \ne r_2$，这里分母可以是 $1$。$T_{r_1}$ 与 $T_{r_2}$ 在每个状态上都可交换，当且仅当 $\gcd(\mathcal{D}_1,\mathcal{D}_2) = \gcd(\mathcal{A}_1,\mathcal{D}_2) = \gcd(\mathcal{A}_2,\mathcal{D}_1) = 1$。若素数 $p$ 整除这三个数之一，两种次序在 $N = \mathcal{D}_1\mathcal{D}_2/p$ 处结果不同（[`advance_commute_iff`](lean:D5/S0/Computability/GuardedRules/FractionCommutation.advance_commute_iff)）。
2. **整张表。** 设规则两两不同且两两可交换。无论每一步选哪条就绪规则，机器都恰好在 $K(s) \le \sum_p s_p$ 步后停机于 $F(s)$，其中 $r_j$ 触发 $k_j(s)$ 次；这些触发的每一种排列都是一条运行（[`halts_of_commuting`](lean:D5/S0/Computability/GuardedRules/ReducedSchedules.halts_of_commuting)）。所以共有 $K(s)!/\prod_j k_j(s)!$ 条运行，这个数由 [`maximal_firing_sequences`](lean:D5/S0/Computability/GuardedRules/FiringSequences.maximal_firing_sequences) 手工推出。若每轮让所有就绪规则同时各触发一次，恰需 $\max_j k_j(s)$ 轮。只要每条规则每轮至多触发一次，就不能更少（[`rounds_of_commuting`](lean:D5/S0/Computability/GuardedRules/ReducedSchedules.rounds_of_commuting)）。
3. **逆命题。** 反过来也成立。下面四句等价（[`commuting_tfae`](lean:D5/S0/Computability/GuardedRules/ScheduleCharacterisation.commuting_tfae)）：
   - 规则两两不同且两两可交换；
   - 对每个状态 $s$，没有无限长的运行，而且一串规则是从 $s$ 走到停机的运行，当且仅当其中每条 $r_j$ 恰好出现 $k_j(s)$ 次；
   - 对每个状态 $s$，没有无限长的运行，而且每条从 $s$ 走到停机的运行都停在 $F(s)$；
   - 对每个状态 $s$，$F(s)$ 的各分量都非负，且 $F(s)$ 处没有规则就绪。
4. **能算出的函数。** 在第 2 款的程序中，把输入 $x_1,\dots,x_n \in \mathbb{N}$ 放在 $n$ 个不同的固定素数的指数上，其余指数取固定值，停机后从一个固定素数的指数读出 $f(x)$。用 $\mu$ 或 $\mu_j$ 表示形如 $\min\bigl(C,\,\min_{i\in I}\lfloor x_i/m_i\rfloor\bigr)$ 的项，其中 $I \subseteq \{1,\dots,n\}$，各 $m_i$ 是正整数，$C$ 是自然数或 $\infty$，空集上的最小值算作 $\infty$，每一项的 $C$、$I$ 与 $m_i$ 各自选定。再设 $c$ 是自然数，$m$ 与各 $b_j$ 是正整数，$o$ 是某个输入的下标。这样算出的函数，恰好就是以下三种形式的全部函数，末尾的线性上界也出自同一声明（[`computed_by_commuting_iff`](lean:D5/S0/Computability/GuardedRules/ComputedFunctions.computed_by_commuting_iff)）：
   - $c+\sum_j b_j\,\mu_j(x)$ 或 $x_o+c+\sum_j b_j\,\mu_j(x)$，其中只有有限多项，也可以一项都没有；各项的 $I$ 非空、两两不相交，且都不含 $o$；
   - $x_o-m\min\bigl(\lfloor x_o/m\rfloor,\,\mu(x)\bigr)$，其中 $I$ 不含 $o$，可以为空；
   - $c-m\,\mu(x)$，其中 $C$ 有限且 $mC \le c$，$I$ 可以为空。

   所以 $f$ 至多线性增长：有常数 $c_0, B$ 使 $f(x) \le c_0 + B(x_1+\dots+x_n)$ 恒成立。
:::

证明的关键是计数互不干扰。规则可交换时，触发 $r_j$ 既不会让别的规则就绪，也不会让别的规则失效，所以 $k_j$ 减 $1$，其余计数不变，全部归零时停机。加法程序从 $[4, 5, 0]$ 出发，计数是 $4$ 与 $5$，于是 $9!/(4!\,5!) = 126$ 种次序都在第 $9$ 步落到 $[0, 0, 9]$，两条规则同时触发则只需 $5$ 轮。换成不可交换的 `5/2` 与 `3/5`，从 $[2, 2, 0, 1]$ 出发的计数是 $2$ 与 $0$，公式给出 $F = [0, 2, 2, 1]$。可是 `5/2` 写入的两个 $5$ 已使 `3/5` 在那里就绪，它还要触发两次，机器才停在 $[0, 4, 0, 1]$。

第 4 款的三种形式，各用一条规则就能看到。`5/6` 从 $2^x3^y$ 出发，在 $5$ 的指数上写出 $\min(x,y)$，这是第一种。`1/4` 从 $2^x$ 出发，每次拿走两个 $2$，最后留下 $x \bmod 2$ 个，这是第二种。`1/10` 从 $2^x5^3$ 出发，$5$ 的指数最后是 $3-\min(3,x)$，这是第三种。加法程序有两条规则，算出 $x_1+x_2$，也属于第一种。

$\mathcal{M}_{\mathrm{QR}}$ 的通用性离不开不可交换的规则，这由第 2 款看出。两两可交换的有限程序，若含分母为 $1$ 的规则便永不停机，否则从每个状态出发都会停机（[`halts_of_commuting`](lean:D5/S0/Computability/GuardedRules/ReducedSchedules.halts_of_commuting)，`LEAN ✓`），因此停机问题不可判定的程序必含一对不可交换的规则。由第 4 款，计算乘法的程序也是如此：[§38.14](ch38-s14-omega-fractran-observer-rational-isa.md) 的康威乘法器里，`11/13` 写入的 $11$ 正是 `1/11` 的分母。反过来，结果与次序无关并不等于可交换：有两条既约规则，从每个状态出发，所有运行都停在同一个终态，每条规则的触发次数也都相同，这两条规则却不可交换（[`agreement_without_commuting`](lean:D5/S0/Computability/GuardedRules/ScheduleIndependence.agreement_without_commuting)，`LEAN ✓`）。`15/2`、`7/3`、`7/25` 从 $2^x$ 出发，按任何次序都停机于 $5^{x \bmod 2}\cdot 7^{x+\lfloor x/2\rfloor}$，而 `15/2` 写入了 `7/3` 的分母素数 $3$。$7$ 的指数 $x+\lfloor x/2\rfloor$ 在 $x = 0, 1, 2$ 处取值 $0, 1, 3$，第 4 款的三种形式都取不到这组值，所以两两可交换的程序算不出这个函数，而按任何次序都能算出它的程序确实存在（[`commuting_class_strict`](lean:D5/S0/Computability/GuardedRules/ScheduleIndependence.commuting_class_strict)，`LEAN ✓`）。[完整证明与复算](https://github.com/the-omega-institute/trureturing-experiments/blob/aaf64d5ebf47c5ddc109c7963272223111f5973d/experiments/quantum-geometry/ch38-structure-theorems/commuting-guarded-rules.md)

3. **规范 `PrimeZeck64` 存储律（`[2, 2, 0, 1]` 精确占 `13 bits`，`手工推导` / `NUM`）**：
   沿用[§38.39.3](ch38-s39-u64-carry-free-tensor-fractran-and-prime-zeckendorf-encoding.md#sec-ch38-39-3)确立的 LSB-first、逐轴以 `11` 封口的规范斐波那契普适编码（素数序 `[2, 3, 5, 7, ...]`，每轴附 `1` 比特封口位，省略尾部零指数），`encodePZ64` 将状态 $s = [e_1, \dots, e_k]$ 经平移 $m_i = e_i + 1$ 编码的总位宽为 $L(s) = \sum_{i=1}^k (\lvert\operatorname{Zeck}(e_i+1)\rvert + 1)$。当且仅当 $L(s) \le 64$，编码能存入单字。`decodePZ64` 逐字段读至首个 `11`，去掉封口位，再将所得斐波那契数值减 $1$。对 $\mathrm{reg}_0 = [2, 2, 0, 1]$，平移向量 $[3, 3, 1, 2]$ 逐轴编为 `0011`（`4 bits`，$3 = F_4$）$+$ `0011`（`4 bits`）$+$ `11`（`2 bits`，$1 = F_2$）$+$ `011`（`3 bits`，$2 = F_3$）$= \mathtt{0011001111011}$——精确占用 **`13 bits`**（`9` 载荷 $+$ `4` 封口位，在 `64` 位上限以内）并逐位无损解码还原为 `[2, 2, 0, 1]`！

::: {.viz src="oqrc-formal-computation-and-oqr64-architecture-sandbox" preset="qr-spacetime" height="500"}
交互式 $\mathcal{M}_{\mathrm{QR}}$ 规则次序舞台（`OMEGA//OQRC-64`）：在舞台右上角切换“互素”（`5/2` 与 `7/3` 对易同落 `[1, 1, 1, 2]`）、“共享 5”（`5/2` 与 `3/5` 分叉 `[1, 3, 0, 1] != [1, 2, 1, 1]`）与“加法”（`9` 步免进位 `[4, 5, 0] -> [0, 0, 9]`）模式，并拖动圆环手柄逐步步进（`NUM` / `MODEL`）。
:::

将同一基准状态 $\mathrm{reg}_0 = [2, 2, 0, 1]$ 装入规范 `11` 自定界 `PrimeZeck64` 位布局，即可直观审视 $\mathcal{M}_{\mathrm{QR}}$ 状态如何在单枚 $64$ 位字内无损往返：

::: {.viz src="oqrc-formal-computation-and-oqr64-architecture-sandbox" preset="prime-zeck64" height="500"}
交互式规范 `PrimeZeck64` `13` 位编码舞台（`OMEGA//OQRC-64`）：拖动圆环手柄逐步追踪平移指数 `[3, 3, 1, 2]` 编成 `0011001111011`（`9` 载荷 $+$ `4` 封口位）并逐字段无损解码还原 `[2, 2, 0, 1]` 的全过程（`NUM` / `MODEL`）。
:::

---

## 38.40.3 有切扩域证明语义（$\mathsf{Posit}[X]$）与商余同态复杂性分离 {#sec-ch38-40-3}

在 $\mathbf{OQRC}$ 中，**计算**与**证明**按“是否保守引入并消隐正交辅助维度”严格区分（[§38.28](ch38-s28-computation-vs-proof-quotient-origin-of-x-and-lost-quaternary-time.md)–[§38.30](ch38-s30-act-of-positing-x-klein-throat-generic-slot-and-conservative-bridge.md)；有限奇偶校验、矩阵与 `32` 子句账本属 **`手工推导` / `NUM`**，根岑消切、库克—雷克豪、蔡廷与瓦利安定理属 **`文献结果`**，将商余同态对照用作 $\mathbf{OQRC}$ 复杂性诊断属 **`MODEL`**，而无相对化 $\mathrm{P} \stackrel{?}{=} \mathrm{NP}$ 严格保持 **`OPEN`**）：

1. **保守扩域演算 $\mathsf{Posit}[X]$ 与指数至线性奇偶压缩（`手工推导` / `NUM` + `文献结果`）**：
   - **无切计算（$\mathsf{Calc}_0$）**：全程局限于原始输入变量 $w \in \mathbb{B}^n$ 子公式凸包内的推导，不引入新辅助符号；
   - **$\mathsf{Posit}[X]$ 保守扩域**：引入新辅助变量 $X = (x_1, \dots, x_m)$ 并以局域显式定义契约 $\mathcal{D}_X(w, X) = 0$ 绑定（对函数式门定义满足全域存在唯一性 $\forall w,\; \exists! X,\; \mathcal{D}_X(w, X) = 0$），在扩域中导出目标命题 $C(w)$ 后保守消隐 $\exists X$（Gentzen 1935；Tseitin 1968；Cook & Reckhow 1979，`文献结果`）。
   - **$n = 6$ 与 $n = 12$ 前缀异或压缩精确见证（`NUM`）**：对于 $n$-bit 偶校验 $w_0 \oplus w_1 \oplus \dots \oplus w_{n-1} = 0$，无辅助变量的原生 CNF 须为每个奇权赋值列出一条排除该赋值的子句——共 **$2^{n-1}$ 条子句**（$n = 6$ 为 `32` 条；**$n = 12$ 高达 `2048` 条**）。引入 $n - 2$ 枚前缀异或 `Posit[X]` 门 $X_1 \leftrightarrow w_0 \oplus w_1$、$X_k \leftrightarrow X_{k-1} \oplus w_k$（$2 \le k \le n-2$），并将目标奇偶条件写成扩域中的等价式 $X_{n-2} \leftrightarrow w_{n-1}$，整张 CNF 骤缩为 **$4(n - 2) + 2$ 条子句**（$n = 6$ 为 `18` 条；**$n = 12$ 仅 `42` 条**，精确压缩比 `2048 : 42`！）。前缀门本身为每个输入字确定唯一的 $X$。末位等价式恰在输入字为偶校验时接受该赋值。对 $n = 6$ 全部 $2^6 = 64$ 个字穷举核验确认 **`64 / 64` 严格等价**：`32` 个偶校验字各自拥有**唯一 `1` 个** $4$-bit 见证 `xMask`，而 `32` 个奇校验字均有 **`0`** 个见证！

   **两类可自动综合的反驳（`手工推导` / `NUM` / `文献结果`）**：两类不可满足 CNF 可在多项式时间内识别并综合出[§38.46](ch38-s46-oqr0-pure-evaluation-zero-axiom-nand-microkernel.md)微内核冲突掩码规则下的反驳证书，切口至多六线，新设的门即辅助线 $X$。一是线性类：至多五个变量上的子句族蕴含的 $\mathbb{F}_2$ 方程，连同错奇偶模式全列为子句的宽奇偶约束，组成不相容方程组，含奇电荷蔡廷公式，以及上例的原生偶校验子句并上断言奇校验的前缀异或链；方程全来自局部时调用至多 $M + n(n+1)$ 次（$M$ 条子句，$n$ 个变量）。二是图鸽巢类：正子句变量互不相交，负二元子句按巢成团，每只鸽在每巢至多一个变量，二部图无覆盖全部鸽的匹配。新生成的 `26` 个线性类与 `8` 个鸽巢类实例的证书经独立核验器全部通过（`NUM`）。另一方面，判定解集是否仿射是 coNP 难的；子句可任意重叠的一般“至少一个、至多一个”约束若有总能成功的多项式时间综合，则 $\mathrm{P} = \mathrm{NP}$。按[附录 S.1](appendix-s.md#sec-appendix-s-1)改写成单次写入证书的一步未执行。异或推理证书已有先例［Philipp & Rebola-Pardo 2016；Gocht & Nordström 2021］。以上推导未形式化，不计入 Lean 验证。

2. **代数商余同态存续对比受挫局部搜索护城河（`手工推导` / `NUM` + `文献结果` + `MODEL`）**：
   - **行列式同态对比积和式破缺**：在整数环 $\mathbb{Z}$ 上，行列式满足乘法同态 $\det(AB) = \det(A)\det(B)$（[`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul)），且初等行求余消元 $R_2 \leftarrow R_2 - 3R_1$ 将 $A = \bigl(\begin{smallmatrix}1&2\\3&4\end{smallmatrix}\bigr)$ 化为上三角阵 $U = \bigl(\begin{smallmatrix}1&2\\0&-2\end{smallmatrix}\bigr)$ 时严格保持 $\det(A) = \mathbf{-2} = \det(U)$——支撑多项式时间高斯／巴雷斯三角化；抹除交错负号后，$R_2 \leftarrow R_2 + tR_1$ 对一切矩阵保持积和式，当且仅当 $2t=0$（[`weightedPermSum_rowAdd_invariant_iff`](lean:D5/S3/Combinatorics/Permanental/WeightedPermutationSums.weightedPermSum_rowAdd_invariant_iff)，取各置换的权全为 $1$）；$t=-3$ 在 $\mathbb{Z}$ 上不满足，行求余不变性当场坍塌（$\operatorname{perm}(A) = \mathbf{10} \neq \mathbf{-2} = \operatorname{perm}(U)$，整数 $\{0,1\}$ 矩阵积和式精确求值为 `#P`-完全见 Valiant 1979，`文献结果`；如[§38.29.1](ch38-s29-p-vs-np-quotient-homomorphism-3sat-moat-and-three-tier-ladder.md#sec-ch38-29-1)明示，此结构诊断并不主张充当 $\mathrm{P}$ 与 $\mathrm{NP}$ 的充要刻画）；
   - **`Klein64` 上 `32` 子句植入 `3-CNF` 护城河（`42` 对比 `21`）**：沿用[§38.29.1](ch38-s29-p-vs-np-quotient-homomorphism-3sat-moat-and-three-tier-ladder.md#sec-ch38-29-1)显式构造的 `32` 子句植入公式 $\Phi_{32}(w)$（以 $y_i(w) = ((w \oplus 21) \gg i)\mathbin{\&}1$ 定义），全 `64` 态穷举核实 **`w = 42`** 是唯一满足全部 `32/32` 子句的全局真解，而对径 **`w = 21`** 构成 `30/32` 伪局部极大值，其全部 `6` 个海明距离 $1$ 邻居 $\{20, 23, 17, 29, 5, 53\}$ 一律跌至 **`29/32`**，将单比特局部爬山彻底困死！

::: {.viz src="oqrc-formal-computation-and-oqr64-architecture-sandbox" preset="posit-x" height="500"}
交互式 $\mathsf{Posit}[X]$ 保守扩域与复杂性分离舞台（`OMEGA//OQRC-64`）：在舞台右上角切换“奇偶”（`64/64` 见证等价与 `2048 -> 42` CNF 压缩）、`det / perm`（行求余下 `-2 = -2` 对比 `10 != -2`）与“陷阱”（`w = 42` 处 `32/32` 对比 `w = 21` 陷于 `30/32`）模式（`NUM` / `MODEL`）。
:::

---

## 38.40.4 `OQR-64` 类型化寄存器架构、五元模型 $\mathfrak{C}_{\mathrm{OQRC}}$、零浮点账本、开放前沿与四层认识论封账 {#sec-ch38-40-4}

我们将 $\mathcal{K}_{2,3}$、$\mathcal{M}_{\mathrm{QR}}$ 与 $\mathsf{Posit}[X]$ 收束为 **`OQR-64`** 类型化 64 位寄存器架构规格——这一架构 `MODEL` 在同一枚标准 64 位硬件字上提供四种零拷贝免进位视图（并显式标明真实芯片周期数与吞吐倍率依赖具体微架构、尚未实测，归入 [@prob-ch38-oqrc-silicon-isa-benchmarks-and-pnp-separation] 的 `OPEN`）：

| `OQR-64` 寄存器视图 | 类型签名与 64 位布局 | 核心免进位操作原语 | 主要计算职责（`MODEL`） |
| :--- | :--- | :--- | :--- |
| **`TENSOR_2C2C`** | $\mathbf{2}^3_{\mathrm{macro}} \times \mathbf{2}^3_{\mathrm{micro}}$（`idx = 8m + l`） | `XOR`、`AND`、`flipMicroX64`（`0x5555...`）、$8\times 8$ 位转置（`42 ↔ 21`） | 64 顶点并发正交位棋盘、布尔叉积与 `Posit[X]` 电路契约校验 |
| **`BILOCAL_Q64`** | $\mathcal{B}_2 \cong \mathcal{B}_1^{\mathrm{out}} \times \mathcal{B}_1^{\mathrm{in}}$（$8\times 8$ 算符位板） | 对角掩码 `0x8040201008040201` 捏合对比 `56` 位非对角桥抽取 | 经典落锁与相干跃迁划分、捏合幂等性与双端边界匹配 |
| **`PRIME_ZECK64`** | LSB-first `11` 自定界斐波那契素数指数流（$L \le 64$） | 逐字段 `11` 扫描；字宽界内（$L, L' \le 64$）的指数加减在素数轴之间免进位，单轴内须作斐波那契正规化，可贯穿整个字段并改变码长 | 光滑大数精确有理跃迁（`FRACTRAN` $\mathcal{M}_{\mathrm{QR}}$）、无硬件 `DIV` 之 `gcd`/`lcm` |
| **`SUPEROP_12x5`** | $5 \times 12\text{-bit}$ $\mathcal{B}_3$ 环 $+$ $4\text{-bit}$ 克莱因帧头（`60 + 4 = 64`） | 静态无损 `pack64`/`unpack64`；环移位配 $\pi_{\mathrm{macro}}$（`12 → 3 + 9`）异或折入帧头 | 五代滑窗，对移出环做 `512 : 1` 投影 |

依托该类型化寄存器层，$\mathbf{OQRC}$ 天然确立了一种**携带证明的有限视界验证模型**（`MODEL`）：非受信任外部求解器或启发式搜索器离线寻获辅助见证 $X$，而极小零公理确定性微内核直接在 `OQR-64` 寄存器字内逐位核验 $\mathcal{D}_X(w, X) = 0$ 与目标结论，并在验证通过后保守消隐 $X$。

::: {.viz src="oqrc-formal-computation-and-oqr64-architecture-sandbox" preset="oqr64-register" height="500"}
交互式四视图 `OQR-64` 类型化寄存器舞台（`OMEGA//OQRC-64`）：在舞台右上角切换“张量”（`TENSOR_2C2C`）、“双局域”（`BILOCAL_Q64`）、`Zeck`（`PRIME_ZECK64`）与“超算符”（`SUPEROP_12x5`）视图，直观对照同一枚商用 `u64` 字的零拷贝位分组（`NUM` / `MODEL`）。
:::

::: {.definition #def-ch38-oqrc-formal-computation-and-oqr64-model title="正交商余计算理论（OQRC）与 OQR-64 类型化寄存器架构五元模型（MODEL）"}
**正交商余计算理论（$\mathbf{OQRC}$）** 封装为正式五元组 $\mathfrak{C}_{\mathrm{OQRC}} := \bigl(\mathcal{K}_{2,3},\; \mathcal{M}_{\mathrm{QR}},\; \mathsf{Posit}[X],\; \mathfrak{R}_{\mathrm{OQR\text{-}64}},\; \mathcal{V}_{\mathrm{TCB}}\bigr)$（将裸正交类型、素数幺半群跃迁、保守扩域证明、四视图 `OQR-64` 寄存器架构与有限视界携带证明核验统一为正式计算体系标为 **`MODEL`**；全部有限维数、秩—零度、对易轨迹、`13` 位 `PrimeZeck64` 编码、`64/64` 偶校验等价、行列式／积和式求值及 `32` 子句 `3-CNF` 计数标为 **`手工推导` / `NUM`** 并锚定于 [@thm-ch38-oqrc-omega-axiom-free-anchors]–[@thm-ch38-oqrc-quotient-machine-complexity-anchors]）：

1. **公理化正交数据代数 $\mathcal{K}_{2,3}$**：以 $\mathbb{B}$ 的笛卡尔积形成类型，用三轴立方 $\mathcal{T}_3$ 与纯连线分配同构 $\Upsilon_{A,B}$（式 38.40.1）组织 $\mathcal{B}_1(8)$、$\mathcal{B}_2(64)$、$\mathcal{B}_3(4096)$，并以 $\pi_{\mathrm{macro}}$ 闭合 $12 = 3 + 9$ 秩—零度与均匀 $512$ 态纤维；
2. **商余抽象机 $\mathcal{M}_{\mathrm{QR}}$**：在 $\bigoplus_{p\in\mathbb{P}}\mathbb{N}\cdot\mathbf{e}_p$ 上按优先级执行既约分数跃迁（式 38.40.2），以“分母素数是否落入对方支撑”分离可交换的空间并发与不可交换的因果序，并以规范 `PrimeZeck64` 编码状态；
3. **保守扩域证明演算 $\mathsf{Posit}[X]$**：划分无切子公式计算与辅助契约 $\mathcal{D}_X(w, X) = 0$ 引入／$\exists X$ 消隐，并配以商余同态诊断（行列式对比积和式及植入 `3-CNF` 护城河）；
4. **类型化 64 位寄存器架构 $\mathfrak{R}_{\mathrm{OQR\text{-}64}}$**：在商用 `u64` 字上提供 `TENSOR_2C2C`、`BILOCAL_Q64`、`PRIME_ZECK64`、`SUPEROP_12x5` 四种零拷贝免进位视图；
5. **有限视界携带证明核验器 $\mathcal{V}_{\mathrm{TCB}}$**：将不可信见证搜索与零公理确定性位棋盘检验彻底解耦。
:::

::: {.example #ex-ch38-oqrc-oqr64-formal-audit title="K_{2,3} 秩—零度、M_{QR} 对易与 9 步加法、13 位 PrimeZeck64、64/64 Posit[X] 奇偶压缩、行列式对比积和式及 32 子句护城河的零浮点精确账本（手工推导 / NUM）"}
本节 $\mathbf{OQRC}$ 的全部有限代数、操作语义与证明复杂性见证均经零浮点精确整数与位算术直接核实（`手工推导` / `NUM`）：

| $\mathbf{OQRC}$ 核验维度 | 显式见证定义与输入 | 零浮点精确结果 |
| :--- | :--- | :--- |
| **$\mathcal{K}_{2,3}$ 投影 $\pi_{\mathrm{macro}}$** | $\mathcal{B}_3 \twoheadrightarrow \mathcal{B}_1$（$12$-bit 至 $3$-bit 宏观连线） | $\operatorname{rank}_{\mathbb{F}_2} = \mathbf{3}$，$\operatorname{nullity} = \mathbf{9}$，全 `8` 纤维皆含 **$512$** 态（$8 \times 512 = 4096$） |
| **$\mathcal{M}_{\mathrm{QR}}$ 空间可交换** | `reg0 = [2,2,0,1]`，互素 $T_A = 5/2$、$T_B = 7/3$ | $T_B(T_A(\mathrm{reg}_0)) = T_A(T_B(\mathrm{reg}_0)) = \mathbf{[1, 1, 1, 2]}$ |
| **$\mathcal{M}_{\mathrm{QR}}$ 时间因果序** | `reg0 = [2,2,0,1]`，共享 $5$ 之 $T_A = 5/2$、$T_C = 3/5$ | $T_C(T_A(\mathrm{reg}_0)) = \mathbf{[1, 3, 0, 1]} \neq \mathbf{[1, 2, 1, 1]} = T_A(T_C(\mathrm{reg}_0))$ |
| **$\mathcal{M}_{\mathrm{QR}}$ 免进位加法** | $\Pi_{\mathrm{add}} = [5/2, 5/3]$ 作用 `[4, 5, 0]`（$2^4\cdot 3^5$） | 精确 **`9` 步**停机于 **`[0, 0, 9]`**（$5^9$） |
| **规范 `PrimeZeck64` 位宽** | `reg0 = [2,2,0,1]` $\to$ 平移 `[3,3,1,2]` | 位流 `0011001111011`：**`13 bits`**（`4+4+2+3`，`9` 载荷 $+$ `4` 封口位），无损解码还原 |
| **$\mathsf{Posit}[X]$ 偶校验契约** | $n = 6$ 前缀异或（`0..63`）与 $n = 12$ CNF 子句数 | **`64 / 64`** 严格等价（`32` 偶态唯一见证、`32` 奇态零见证）；$n=12$：**`2048` 原生对比 `42` 扩域子句** |
| **$\det$ 对比 $\operatorname{perm}$ 行求余** | $A = \bigl(\begin{smallmatrix}1&2\\3&4\end{smallmatrix}\bigr)$，$R_2 \leftarrow R_2 - 3R_1 \mapsto U = \bigl(\begin{smallmatrix}1&2\\0&-2\end{smallmatrix}\bigr)$ | $\det(A) = -2 = \det(U)$（不变）；$\operatorname{perm}(A) = 10 \neq -2 = \operatorname{perm}(U)$（破缺） |
| **植入 `32` 子句 `3-CNF` 护城河** | `Klein64`（`0..63`，§38.29.1）上 $\Phi_{32}(w)$ | 唯一 `32/32` 真解 **`w = 42`**；对径 **`w = 21`** 陷于 **`30/32`**（全 `6` 邻皆 **`29/32`**） |
:::

::: {.problem #prob-ch38-oqrc-silicon-isa-benchmarks-and-pnp-separation title="OQR-64 真实芯片微架构实测基准、Posit[X] 辅助见证自动综合与无相对化 P vs. NP 分离（OPEN）"}
$\mathbf{OQRC}$ 诚实标明三项开放计算机科学与系统工程前沿（`OPEN`，并参见 [@prob-ch38-prime-zeck64-hardware-benchmarks-and-sparse-index-limits] 与[§38.29.3](ch38-s29-p-vs-np-quotient-homomorphism-3sat-moat-and-three-tier-ladder.md#sec-ch38-29-3)）：

1. **真实硅片上 `OQR-64` 微架构吞吐与编译器后端基准**：将 `OQR-64` 四视图（`TENSOR_2C2C`、`BILOCAL_Q64`、`PRIME_ZECK64`、`SUPEROP_12x5`）编译至真实 `x86_64` / `ARM64` 核心后，相对传统标量／浮点与向量化库的端到端周期延迟、指令级并行度与缓存表现尚未实测，严格保持开放；
2. **$\mathsf{Posit}[X]$ 辅助见证的自动多项式时间综合**：奇偶校验示例通过显式门定义将 CNF 子句数从指数级降至线性级。扩展弗雷格等强证明系统的不可自动化结果依赖密码学假设（Krajíček & Pudlák 1998，`文献结果`）。线性类与图鸽巢类的反驳证书已可在多项式时间内自动综合（[§38.40.3](#sec-ch38-40-3)，`手工推导` / `NUM`）；超出这两类的结构化子类，例如局部子句族导不出所需方程的奇偶与一般子句混合约束、层叠的基数约束，以及刻画可由 $\mathcal{K}_{2,3}$ 对称性引导自动合成 $X$ 的子类，仍待攻克；
3. **无相对化 $\mathrm{P} \stackrel{?}{=} \mathrm{NP}$ 与 $\mathrm{NP} \stackrel{?}{=} \mathrm{coNP}$ 分离**：行列式—积和式同态对照与有限 `3-CNF` 护城河揭示结构障碍，但并未解决无相对化复杂性类分离问题，严格保持开放。
:::

::: {.remark #rem-ch38-oqrc-oqr64-epistemic-boundary title="范畴积、FRACTRAN 通用性、根岑／蔡廷／库克—雷克豪证明复杂性与瓦利安积和式文献归属及四层认识论封账"}
本节严格恪守全书四层认识论契约（对应原始命题总账 **[A192](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-201`］；第 3 款归属外部理论计算机与数理逻辑经典文献，第 4 款与 [@prob-ch38-oqrc-silicon-isa-benchmarks-and-pnp-separation] 的真实芯片基准及复杂性分离问题未在本书 Lean 仓库形式化）：

1. **机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch38-oqrc-omega-axiom-free-anchors] 的 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方公理列表全为 `[]`）与 [@thm-ch38-oqrc-quotient-machine-complexity-anchors] 的 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）严格覆盖其各自陈述的定理结论；
2. **零浮点精确有限算术与位运算账本（`手工推导` / `NUM`）**：$\mathcal{K}_{2,3}$ 布尔叉积与 $\pi_{\mathrm{macro}}$ 秩 $3$／零度 $9$（$512$ 纤维）分解、$\mathcal{M}_{\mathrm{QR}}$ 互素对易（`[1,1,1,2]`）、共享素数非对易（`[1,3,0,1] != [1,2,1,1]`）与 `9` 步免进位加法（`[0,0,9]`）、`[2,2,0,1]` 的规范 `PrimeZeck64` 精确 **`13` 位**编码（`0011001111011`）、$n=6$ 的 `64/64` 偶校验等价与 $n=12$ 的 `2048 : 42` CNF 压缩、$2\times 2$ 行列式对比积和式行求余检验及 `32` 子句植入 `3-CNF` 护城河（`42` 对比 `21`，[@ex-ch38-oqrc-oqr64-formal-audit]）均由正文精确有限算术证出；两两可交换规则表的一般结论（[@rem-ch38-commuting-guarded-rules]）由其中所引的 Lean 声明给出，运行条数由手工推导得出，都不依赖有限核验；
3. **外部理论计算机科学与数理逻辑文献归属（文献结果，未在本书形式化）**：笛卡尔闭范畴积分配同构见 S. Mac Lane（*Categories for the Working Mathematician*, 1971）；双计数器通用性与 `FRACTRAN` 图灵完备性见 M. L. Minsky（1961）与 J. H. Conway（1987）；分数规则也是 Petri 网的变迁，变迁互不使对方失效的网见 L. H. Landweber & E. L. Robertson（*Properties of Conflict-Free and Persistent Petri Nets*, 1978, [doi:10.1145/322077.322079](https://doi.org/10.1145/322077.322079)）；结果与次序无关的反应程序恰好计算半线性函数，见 H.-L. Chen, D. Doty & D. Soloveichik（*Deterministic Function Computation with Chemical Reaction Networks*, 2014, [doi:10.1007/s11047-013-9393-6](https://doi.org/10.1007/s11047-013-9393-6)）；斐波那契普适编码见 A. S. Fraenkel & S. T. Klein（1996）；消切定理与扩域变量见 G. Gentzen（1935）、G. S. Tseitin（1968）、S. A. Cook & R. A. Reckhow（1979）与 J. Krajíček & P. Pudlák（1998）；`3-SAT` NP-完全性与整数积和式 `#P`-完全性见 S. A. Cook（1971）、L. A. Levin（1973）与 L. G. Valiant（1979）；携带证明代码（PCC）源于 G. C. Necula（*POPL*, 1997）；由高斯消元记录生成、规模为输入 CNF 多项式的异或推理 `DRAT` 证明见 T. Philipp & A. Rebola-Pardo（*DRAT Proofs for XOR Reasoning*, *JELIA 2016*, LNCS 10021, 415–429, DOI: [10.1007/978-3-319-48758-8_27](https://doi.org/10.1007/978-3-319-48758-8_27)），以带扩展变元的伪布尔证明简洁核验异或推理见 S. Gocht & J. Nordström（*Certifying Parity Reasoning Efficiently Using Pseudo-Boolean Proofs*, *AAAI 2021*, 35(5), 3768–3777, DOI: [10.1609/aaai.v35i5.16494](https://doi.org/10.1609/aaai.v35i5.16494)）；
4. **正式计算架构模型与开放前沿（`MODEL` / `OPEN`）**：五元模型 $\mathfrak{C}_{\mathrm{OQRC}}$ 与四视图 `OQR-64` 寄存器架构（[@def-ch38-oqrc-formal-computation-and-oqr64-model]）严格属 **`MODEL`**；真实硅片微架构实测基准、一般情形的 `Posit[X]` 见证自动综合与无相对化 $\mathrm{P}$ vs. $\mathrm{NP}$ 分离保持红色 **`OPEN`**（[@prob-ch38-oqrc-silicon-isa-benchmarks-and-pnp-separation]）。
:::

---

**抽离一切物理隐喻之后，正交商余计算理论（$\mathbf{OQRC}$）在四根正式支柱上巍然自立：以无进位 $(\mathbf{2}, (\cdot)^3)$ 张量代数 $\mathcal{K}_{2,3}$ 闭合秩 $3$／零度 $9$（$512$ 纤维）粗粒化；以素数幺半群商余语义 $\mathcal{M}_{\mathrm{QR}}$ 按分母素数是否落入对方支撑切分空间并发与因果序，并在 `PrimeZeck64` 中以 `13 bits` 无损编码 `[2,2,0,1]`；以保守扩域 $\mathsf{Posit}[X]$ 将指数偶校验 CNF（`2048 → 42`）压缩至线性并配以同态／护城河复杂性诊断；以四视图 `OQR-64` 类型化寄存器架构支撑有限视界携带证明验证。**

<a id="oqrc-64-full-lab"></a>

::: {.viz src="oqrc-formal-computation-and-oqr64-architecture-sandbox" height="620"}
§38.40 / A192 完整交互式 `OMEGA//OQRC-64` 实验室：自由切换五组实验（`tensor-fibers`、`qr-spacetime`、`prime-zeck64`、`posit-x`、`oqr64-register`）与 `NUM` / `MODEL` 透镜，通过圆环手柄或底部播放栏逐步步进，并同步查验实时读数与全部 `22` 项关联 Lean 锚点（`NUM` / `MODEL`）。
:::

随着 $\mathbf{OQRC}$ 与 `OQR-64` 确立起正式理论计算机科学基石，我们即将在 **[§38.41 正交商余计算理论（OQRC）与 `OQR-64` 在商用 64 位芯片上的工程落地](ch38-s41-oqrc-oqr64-engineering-applications-and-three-prototypes.md)** 中将其直接推进至五大软件与系统工程场景、混合双轨分工及三大实证原型。
