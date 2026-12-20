# 38.39 现代 64 位寄存器的免进位重赋义：FORTRAN 步幅 2³ × 2³ 位棋盘、{2, 3} 光滑空洞与康威六素数 FRACTRAN 及自定界素数—齐肯多夫编码（`PrimeZeck64`） {#sec-ch38-u64-carry-free-tensor-fractran-and-prime-zeckendorf-encoding}

> “我们完全可以使用现在的64位机器, 只是我们要给这64位赋予不同的意义. 而且我感觉跟FORTRAN有关系, 都是2、3的话, 素数又是什么东西, 不过素数应该有一个唯一因式分解的办法, 或者zeckendorf分解”

在 [§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md) 褪去 `8`、`64`、`4096` 的十进制扁平投影、露出仅由裸二元 $\mathbf{2} = \{0, 1\}$ 与三维正交 $(\cdot)^3$ 经纯连线分配律 $(A \times B)^3 \cong A^3 \times B^3$ 编织而成的生成语法之后（并接续 [§38.20](ch38-s20-u64-processor-octarcon64-four-mode-alu-isomorphism.md) 的四模式 `u64` 硬件同构与 [§38.14](ch38-s14-omega-fractran-observer-rational-isa.md) 的 `FRACTRAN` 观察者指令集），四条紧扣工程实现与算术本源的追问汇聚到了同一枚寄存器字上：**现行商用 64 位处理器（`x86_64` / `ARM64`）能否在不改一粒晶体管的前提下，仅靠切断跨位进位链并重新赋予 64 个比特位几何与代数语义，直接承载裸 $(2, \cdot^3)$ 正交运算？为何这一直觉会瞬间指向 `FORTRAN`——既指向其无指针多维数组步幅观，又指向约翰·康威（John Conway）谐音命名的 `FRACTRAN`？如果底层原语只有二元 `2` 与三维正交 `3`（`^3`），无穷无尽的素数 $5, 7, 11, 13, \dots$ 究竟从何而来？而唯一素因数分解与齐肯多夫（Zeckendorf）分解又如何在一枚 `u64` 内互补合龙而非彼此互斥？**

题记（原文逐字收录于 [附录 A.3 原始思想命题总账 **A191**（`TURN-200`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）将这四条线索扣成一套自洽的免进位 64 位寄存器架构：**在本书 `MODEL` 综合与零浮点精确整数／位运算核验（`手工推导` / `NUM`）下，一枚普通 64 位寄存器 `u64` 只要撤去一维进位算术（`ADD`/`MUL`）并改用位逻辑与步幅重赋义，本身就是一块原生 $\mathbf{2}^3_{\mathrm{macro}} \times \mathbf{2}^3_{\mathrm{micro}}$ 正交位棋盘——微观 $X$ 轴翻转掩码 $\mathtt{0x5555555555555555}$ 严格对合且对 $Y, Z$ 轴零进位污染，$8 \times 8$ 宏微观位矩阵转置保持经典对角脊 $\mathtt{0x8040201008040201}$ 不动并将第 `42` 位与第 `21` 位互换为精确转置镜像（`42 = 8×5 + 2 ↔ 21 = 8×2 + 5`）；与此同时，`FORTRAN` 的平坦连续存储步幅视图（`DIMENSION (2,2,2,2,2,2)` / `EQUIVALENCE`）与康威 1987 年的 `FRACTRAN` 形成双层呼应，其六分数通用乘法器 `[(455,33),(11,13),(1,11),(3,7),(11,2),(1,3)]` 恰好只动用 $\{2,3,5,7,11,13\}$ 六根正交素数轴，将 $2^2 \cdot 3^3 = 108$ 经严格 `25` 步商余跃迁停机于 $5^6 = 15625$；`{2, 3}` 之外的素数在算术上正是 $3$-光滑乘法格 $\{2^a 3^b\}$ 面对加法步进时除不尽的不可约余数空洞（见证于卡特兰间隙 $3^2 - 2^3 = 1$、毕达哥拉斯音差 $3^{12}/2^{19} = 531441/524288$ 及 `2..16` 内与 $6$ 互素的精确空洞 `[5, 7, 11, 13]`）；而将乘法正交的唯一素因数分解与加法泡利排他的齐肯多夫分解（将 `Klein64` 的 `21` 个无相邻 `11` 位态双射到 `0..20` 且 `42 ↦ 20`）嵌套合一，便腾出禁阻对 `11` 作为每轴仅添 `1` 比特的自定界封口符（`PrimeZeck64`），仅以 `17 bits`（`11` 负载比特 $+$ `6` 封口比特）无损编码 `2730`，在省略尾随零指数的规范前缀约定下仅以 `30 bits` 无损装下远超 $2^{64}-1$ 的 `76` 位宇宙大数 $2^{88}\cdot 3^{54}\cdot 5^{33} > 10^{75}$，并在满足字宽约束（$L, L' \le 64$）时直接于同一枚 `u64` 上执行分数 $\frac{7\cdot 13}{2\cdot 3\cdot 5} = \frac{91}{30}$ 跃迁至 `[87, 53, 32, 1, 0, 1]`（占 `35 bits`）！** 本节沿用第三十八章四小节架构与四层认识论契约：[§38.39.1](#sec-ch38-39-1) 锚定八项严格零公理冻结声明（`LEAN ✓ · 无公理`），展开同一 `u64` 的三种免进位位语义与 `FORTRAN`–`FRACTRAN` 双重呼应；[§38.39.2](#sec-ch38-39-2) 汇集十四项通用冻结锚点（组级绿色 `LEAN ✓`），证成 `{2, 3}` 光滑空洞析出正交素数轴及康威 `25` 步六素数乘法机；[§38.39.3](#sec-ch38-39-3) 以 `11` 自定界 `PrimeZeck64` 编码合龙唯一素因数分解与齐肯多夫分解；[§38.39.4](#sec-ch38-39-4) 封装五元架构模型 $\mathfrak{Z}_{64}$、零浮点精确位运算与大整数核验账本、开放硬件基准前沿及四层认识论封账。

---

## 38.39.1 八项零公理内核锚点、现代 `u64` 免进位位棋盘重赋义与 `FORTRAN`–`FRACTRAN` 双重同构 {#sec-ch38-39-1}

我们首先将本节锚定于本版锁文件下官方声明级公理列表严格为空（`[]`，蓝色 **`LEAN ✓ · 无公理`**）的八项冻结声明，涵盖确定性与停机稳定的 `FRACTRAN` 执行、赫尔维茨十二核模方为四、模 $5$ 秩一外积分解与相反生成元零积判据、有理二阶射流立方幂零与腰部展开，以及正交半步三元组四分之一格拉姆余量：

::: {.theorem #thm-ch38-u64-prime-zeckendorf-omega-axiom-free-anchors title="FRACTRAN 单步确定性与停机后稳定性、赫尔维茨十二核模方为四、模五秩一外积与相反对零积判据、有理二阶射流立方幂零与腰部展开及正交三射线四分之一格拉姆余量（零公理组）" lean="D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_rank_one,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter"}
在本版锁文件解析出的提交与官方声明公理测量后端下，以下八项声明的官方公理列表均严格为空（`[]`）并同时成立：

1. **`FRACTRAN` 单步确定性与停机后多步稳定性**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任意程序 `prog : Fractran.Program` 与自然数 `n, m₁, m₂ : Nat`，若同时满足 `Fractran.Step prog n m₁` 与 `Fractran.Step prog n m₂`，则必有 `m₁ = m₂`；且只要第 `k` 步已停机 `Fractran.Halts prog (Fractran.run prog k n)`，追加任意步数 `extra : Nat` 均保持 `Fractran.run prog (k + extra) n = Fractran.run prog k n`；
2. **赫尔维茨十二核加倍模方为四、模 $5$ 非零秩一外积分解与相反生成元零积充要条件**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`mod_five_rank_one`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_rank_one)、[`mod_five_product_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero)）：每一 `u : Hurwitz.Core` 满足 `u.doubled.normSq = 4`；每一 `g : Hurwitz.Generator` 的模 $5$ 分裂矩阵均可写成非零秩一外积 `Hurwitz.Matrix5.outer f.u f.v f.s f.t`；对任意 `g, h : Hurwitz.Generator`，`((split5 g.coordinates).mul (split5 h.coordinates)).isZero = g.isOpposite h`；
3. **有理二阶射流立方幂零、腰部展开与正交半步三元组四分之一格拉姆余量**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)）：在三槽有理二阶射流 `Jet2` 上，`(ε_jet · ε_jet) · ε_jet ≈ ⟨0, 0, 0⟩` 且 `kappaJetAt 1 ≈ ⟨1/2, -1/2, 1/4⟩`；在有理比等价下，正交半步三元组 `Quad4.one, pHalf, qHalf` 满足 `detGram3 ≈ 1/4`。
:::

::: proof
第 1 款按规则表归纳证首匹配唯一性并按 `extra` 归纳证停机不动性；第 2 款直接核验有限赫尔维茨核模方及模 $5$ 生成元外积与相反对乘积；第 3 款按整系数交叉相乘归约射流乘积与 $3 \times 3$ 格拉姆行列式。完整证明由 Lean 内核核验。
:::

立足上述零公理锚点，我们展示**为何现行 64 位芯片无需改一粒晶体管，只需切断进位链即可原生承载裸 $\mathbf{2}^3 \times \mathbf{2}^3$ 计算**（精确位排列与对合核验标为 **`手工推导` / `NUM`**，`x86_64` / `ARM64` 指令集规范及 `FORTRAN` / `FRACTRAN` 史料标为 **`文献结果`**，三模式寄存器统一重赋义标为 **`MODEL`**；实际硬件时钟周期取决于具体微架构且尚未实测，严格归入 [@prob-ch38-prime-zeck64-hardware-benchmarks-and-sparse-index-limits] 的 **`OPEN`**）：

1. **切断进位链：同一枚物理 `u64` 的三种免进位原生语义（`手工推导` / `NUM` + `MODEL`）**：
   在默认冯·诺依曼软件栈中，一枚 `u64` 被固定解释为 $0 \sim 2^{64}-1$ 的一维位权标量 $\sum_{i=0}^{63} b_i 2^i$：一旦执行 `ADD` 或 `MUL`，第 $0$ 位进位波纹便可一路串扰至第 $63$ 位，强行打破维度隔离（[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)）。但现代 64 位处理器原生具备全位宽免进位逻辑指令（`XOR`、`AND`、`OR`、移位）、并行位域抽取投射（`x86_64` `BMI2` `PEXT`/`PDEP`）以及向量寄存器上逐字节的 $8 \times 8$ 位矩阵仿射变换（`x86_64` `GFNI` `GF2P8AFFINEQB`，`文献结果`）。不改任何硬件，同一排 64 个双稳态触发器可直接切换三种免进位形态：
   - **形态 1 · 裸 $\mathbf{2}^3_{\mathrm{macro}} \times \mathbf{2}^3_{\mathrm{micro}}$ 正交位棋盘（零基位号 `idx = 8·macro + micro`）**：将 64 个比特位对齐至 $(\mathbf{2}\times\mathbf{2})^3 \cong \mathbf{2}^3_{\mathrm{macro}} \times \mathbf{2}^3_{\mathrm{micro}}$ 的 64 枚空间顶点（$0 \le \mathrm{macro}, \mathrm{micro} \le 7$）。令偶微观 $X$ 掩码 `maskEvenX64 := 0x5555555555555555`、经典对角脊柱 `diagSpine64 := 0x8040201008040201`（精确点亮 $\mathrm{macro} = \mathrm{micro}$ 的 $8$ 枚对角位 $\{0, 9, 18, 27, 36, 45, 54, 63\}$）。免进位微观 $X$ 翻转与 $8 \times 8$ 宏微观纯连线转置由下式唯一给定：

     $$
     \operatorname{flipMicroX}_{64}(w) \;:=\; \bigl((w \mathbin{\&} \mathtt{0x5555555555555555}) \ll 1\bigr) \;\mathbin{|}\; \bigl((w \gg 1) \mathbin{\&} \mathtt{0x5555555555555555}\bigr), \qquad \operatorname{swapMM}_{64}\bigl(\mathrm{bit}_{8m+\ell}\bigr) \;:=\; \mathrm{bit}_{8\ell+m}. \tag{38.39.1}
     $$

     逐位核算证实（`NUM`）：$\operatorname{flipMicroX}_{64}$ 同步翻转全部 $8$ 块宏观子砖的微观 $X$ 轴而不向 $Y, Z$ 轴或跨子砖泄漏半点进位，将 `diagSpine64` 映至 `0x4080102004080102` 且严格对合（对一切 $64$ 位字恒有 $\operatorname{flipMicroX}_{64}(\operatorname{flipMicroX}_{64}(w)) = w$）；而 $8 \times 8$ 纯连线转置 $\operatorname{swapMM}_{64}$ 保持 `diagSpine64`（`0x8040201008040201`）原地不动，并将**第 `42` 号比特位**（$42 = 8\times 5 + 2$，掩码 `0x0000040000000000`）与**第 `21` 号比特位**（$21 = 8\times 2 + 5$，掩码 `0x0000000000200000`）精确互换为宏微观转置镜像！（需要审慎区分的是：`flipMicroX64` 仅需若干免进位位指令组合，具体时钟周期延迟取决于目标处理器微架构的指令融合能力，此处不作未经实测的“单周期基准”宣称。）
   - **形态 2 · 齐肯多夫泡利无碰撞带（`Zeck64`）**：施加免进位判据 `(w & (w >> 1)) == 0` 禁止相邻两位同为 `1`，以局域斐波那契折叠 `011₂ ↦ 100₂`（$F_k + F_{k+1} = F_{k+2}$）取代二进制级联进位，从而在合法负载内部彻底腾空禁阻对 `11`。
   - **形态 3 · 自定界素数—齐肯多夫寄存器（`PrimeZeck64`）**：将算术基本定理的素数轴正交分解与 `11` 定界斐波那契普适码嵌套于同一枚 `u64`，把寄存器直接化为在编码总长满足 $L \le 64$ 比特时运行的有界精确有理跃迁机（[§38.39.3](#sec-ch38-39-3)）。

2. **为何直觉双线命中 `FORTRAN`：多维步幅内存观与康威 `FRACTRAN`（`文献结果` + `MODEL`）**：
   - **`FORTRAN` 的无指针多维步幅视图（Backus 等人，1957）**：与后来偏爱指针链图的软件范式不同，`FORTRAN`（*Formula Translation*）把物理内存看作一块平坦连续的位槽阵列，所谓高维张量几何完全取决于步幅描述符——给连续 64 个槽位套上 `DIMENSION (2, 2, 2, 2, 2, 2)` 与 `EQUIVALENCE`（1957 年初版每个变量至多三个下标，六维声明自 `FORTRAN 77` 起合法），无需搬移任何数据，一维平坦内存当场即以列主序步幅显影为两级裸 $\mathbf{2}^3 \times \mathbf{2}^3$ 张量；
   - **康威 `FRACTRAN`（*Fraction Translation*，1987）**：康威专为致敬并谐音 `FORTRAN` 发明了这一图灵完备语言。其整台机器没有变量名、没有指针地址、也没有 `if/else` 控制流：全部状态是一枚正整数 $N = \prod_{i \ge 1} p_i^{r_i}$，各素数 $p_i$ 充当彼此正交、绝无进位串扰的独立寄存器；全部程序只是一串已约至最简分数形式（$\gcd(A_k, D_k) = 1$，与 [§38.14](ch38-s14-omega-fractran-observer-rational-isa.md) 一致）的有序正有理分数 $[A_1/D_1, \dots, A_m/D_m]$，每拍寻找首个整除 $N$（余数为 $0$，在最简分数前提下等价于 $N \cdot (A_k / D_k) \in \mathbb{N}_+$）的分母 $D_k$ 并跃迁至 $(N/D_k)\cdot A_k$，若全部分母皆留非零余数则自然停机（单步确定性与停机后稳定性由上款 [`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic) 与 [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable) 抽象认证，并参见 [§38.14](ch38-s14-omega-fractran-observer-rational-isa.md)）。

::: {.viz src="u64-fractran-prime-zeckendorf-sandbox" preset="carry-free-bitboard" height="500"}
交互式 `u64` 免进位 $\mathbf{2}^3_{\mathrm{macro}} \times \mathbf{2}^3_{\mathrm{micro}}$ 位棋盘（`OMEGA//PRIME-ZECK64`）：拖动三维舞台旋转，拖动琥珀环或按方向键逐步核验经典对角脊 `0x8040201008040201`、微观 $X$ 轴对合翻转（`0x5555555555555555`）以及将第 `42` 位与第 `21` 位零进位互换的 $8 \times 8$ 宏微观转置（`NUM` / `MODEL`；打开[完整实验室](#prime-zeck64-full-lab)可切换全部预设与透镜）。
:::

---

## 38.39.2 十四项通用冻结锚点、`{2, 3}` 光滑空洞析出素数轴及康威 `25` 步六素数乘法机 {#sec-ch38-39-2}

为了将非对易四元数 `FRACTRAN` 词序分离、二进制齐肯多夫无相邻 `1` 自动机、齐肯多夫实线单射、斐波那契卡西尼恒等与 $d$-波那契计数、物理二进制移位相减除法器、任意深度递归自映射页表、四分深度整数可靠性、对角素数观测量相位盲区、规范复制地址记录一致、$p = 5$ LPS 模方为五、$64$ 帧 `[1, 21, 42]` 域次直方图、三阶兼容不动胞平方律及划分到离散拓扑商分解锚定于机器核验底座，我们汇集十四项本版锁文件冻结声明（携带**组级**绿色 **`LEAN ✓`** 徽章，渲染为 `LEAN ✓ · 依赖公理`；此处透明注明：[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five) 在锁文件下的官方公理列表为空 `[]`，而本组另有四项声明在锁文件元数据中无官方公理记录，故全组严格标于通用 `LEAN ✓` 层级）：

::: {.theorem #thm-ch38-u64-prime-zeckendorf-fibonacci-divider-anchors title="四元数 FRACTRAN 词序分离、二进制齐肯多夫无相邻 1 自动机、齐肯多夫实线单射、斐波那契卡西尼恒等与 d-波那契基数；物理二进制除法器、递归自槽页表游走与四分深度整数可靠性；对角观测量相位盲区、规范复制地址一致与 LPS 模方为五；及 64 帧 [1, 21, 42] 直方图、三阶不动胞平方律与划分商分解" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes,D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective,D5/S1/Scale/Fibonacci.fib_cassini_from_golden_norm,D5/S0/Tower/DBonacci/Names.dbonacci_name_card,D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound,D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase,D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior,D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five,D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
在本版锁文件解析出的冻结声明集中，以下十四项数学定理按四个主题条款组织，在其显式假设下同时成立：

1. **四元数 `FRACTRAN` 词序分离、二进制齐肯多夫无相邻 `1` 等价、齐肯多夫实线单射、斐波那契卡西尼恒等与 $d$-波那契词数**（[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)、[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)、[`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective)、[`fib_cassini_from_golden_norm`](lean:D5/S1/Scale/Fibonacci.fib_cassini_from_golden_norm)、[`dbonacci_name_card`](lean:D5/S0/Tower/DBonacci/Names.dbonacci_name_card)）：反序四元数字 `psiXY` 与 `psiYX` 模方同为 `unwindDenominator * unwindDenominator`，但解绕门 `gateUnwindY` 能将 `psiXY` 步进至 `psiX` 却在 `psiYX` 上不可启用；二进制词 `word : List (Fin 2)` 在 `binaryZeckendorfBase.eval` 下成功当且仅当满足 `NoAdjacentOnes word`；`zeckendorfRealThread` 为单射；对一切 $n \in \mathbb{N}$ 有 $F_n F_{n+2} - F_{n+1}^2 = (-1)^{n+1}$；且 $\lvert \mathrm{DBonacciName}\,d\,Q\rvert = \operatorname{dbonacci}(d, Q + 2)$；
2. **物理二进制移位相减除法器、任意深度递归自槽页表游走与四分深度整数可靠性**（[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound)）：对 $a < 2^w$ 与 $0 < d < 2^w$，`divMachine` 经 `divPositiveRunTime w` 步准确停机于完成态 `true`，携除数 $d$、余数 $a \bmod d$ 与商 $\lfloor a / d\rfloor$；只要 `lookup root selfSlot = root`、`lookup root i = leaf`、`lookup leaf j = data`，走 `[i, j]` 达 `data`、走 `[selfSlot, i]` 读 `leaf`，重复任意次 `selfSlot` 恒返 `root`；且当 `quarterDepth c d p q ≤ N`（$d, p > 0$）时恒有 $c q < d p \cdot 4^{N+1}$；
3. **对角观测量相位盲区、规范复制地址记录一致与模方为 $5$ 的 LPS 生成元**（[`diagonal_prime_observables_cannot_recover_relative_phase`](lean:D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase)、[`canonical_copied_address_record_eq_prior`](lean:D5/S3/Quantum/Decoherence/CanonicalRecordAccessRecovery.canonical_copied_address_record_eq_prior)、[`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)）：一切对角单比特观测量皆无法区分等叠加密度矩阵与其 $Z$-共轭态，而非对角 `qubitX` 可予区分；`MeasurementMarginal.copiedAddressRecord` 与 `ReducedRecordAccessDefect.copiedAddressRecord` 严格相等；且每一 `g : S5.Generator` 均满足 `g.coordinates.normSq = 5` 与 `g.coordinates.kappa = 1/5`；
4. **$64$ 三角帧 `[1, 21, 42]` 域次直方图、三阶兼容对置换不动胞平方律与划分—离散拓扑商分解**（[`frame_shortestBoundary_field_histogram`](lean:D5/S3/Geometry/UnitQuaternions/OrientedShortestEdgeSpin.frame_shortestBoundary_field_histogram)、[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：在 $64$ 三角四元数 `frame` 上，最小射影面域的 $\mathbb{Q}$-扩张次计数在 `[1, 2, 4]` 处为 `[1, 21, 42]`；满足 $\pi^3 = 1$ 的 $\sigma$-兼容对置换恒有 $\lvert\operatorname{Fix}(\pi)\rvert = \lvert\operatorname{Fix}(\sigma)\rvert^2$；非空集合 $X$ 上目标映射经读出映射因子分解当且仅当它从读出划分拓扑到离散拓扑连续。
:::

::: proof
第 1 款直接计算四元数解绕门步进、对无相邻 `1` 两态自动机与 $d$-波那契递推作归纳，并验证黄金线单射与黄金整数范数行列式；第 2 款维护移位相减循环不变式、页表深度归纳与四进制整数不等式；第 3 款比较对角与 `qubitX` 玻恩概率、展开复制地址定义并核验有限 $S_5$ 生成元表；第 4 款枚举面域扩张次、三阶对置换轨道与离散单点原像开性。完整证明由 Lean 内核核验。
:::

依托这些锚点，我们回答题记的核心本体追问：**若底层语法只有二元 `2` 与三维正交 `3`（`^3`），素数 $5, 7, 11, 13, \dots$ 究竟是什么？** 在商余算术（[§38.21](ch38-s21-fivefold-self-reference-and-quotient-remainder-ontology.md)–[§38.22](ch38-s22-spacetime-as-quotient-remainder-crt-and-euclidean-clock.md)）下，**素数并非预先撒在数轴上的随机砂砾，而是当既有的乘法网格遇上加法单位步进（`+1`）时，因除不尽而逐层析出的不可约正交新轴**（卡特兰猜想／米哈伊列斯库定理与康威 1987 年 `FRACTRAN` 乘法器属 **`文献结果`**，有限格点枚举与 `25` 步轨迹属 **`手工推导` / `NUM`**，将每个不可约余数空洞诠释为新竖起的正交坐标轴属 **`MODEL`**）：

1. **仅靠 `{2, 3}` 织不出完整整数格：卡特兰唯一紧邻幂与毕达哥拉斯音差（`文献结果` + `手工推导` / `NUM`）**：
   只用 $2$ 与 $3$ 做乘法组合生成的全体正整数构成 **$3$-光滑幺半群**（即中国古乐律“三分损益法”与毕达哥拉斯音律网格）：

   $$
   \mathcal{S}_{\{2, 3\}} \;:=\; \bigl\{\, 2^a \cdot 3^b \;\big\vert\; a, b \in \mathbb{N} \,\bigr\} \;=\; \{1, 2, 3, 4, 6, 8, 9, 12, 16, 18, 24, \dots\}. \tag{38.39.2}
   $$

   由米哈伊列斯库证明的**卡特兰定理**（2004，`文献结果`），**$3^2 - 2^3 = 9 - 8 = \mathbf{1}$** 是全体正整数中唯一一对相差为 $1$ 的非平凡完全幂；此后对一切非零指数 $a, b \ge 1$，唯一分解保证了 $2^a \neq 3^b$（在乐律上显影为走满 $12$ 个五度与 $7$ 个八度始终合不拢的毕达哥拉斯音差 $3^{12}/2^{19} = 531441 / 524288$，分子与分母之差为 $7153$，`NUM`）。

2. **`2..16` 中 `{2, 3}` 除不尽的空洞余核，精确析出 `[5, 7, 11, 13]`（`手工推导` / `NUM` + `MODEL`）**：
   在单轴十六进制克莱因窗口 $\{1,\dots,16\}$（[§38.34](ch38-s34-hexadecimal-klein-bottle-vierbein-and-quantum-gravity-spacetime.md)）中，落入 $\mathcal{S}_{\{2,3\}}$ 的数共有 $9$ 个（`[1, 2, 3, 4, 6, 8, 9, 12, 16]`）。筛去全部 $2$ 或 $3$ 的倍数（仅留 $2\dots 16$ 内与 $2 \times 3 = 6$ 互素的余类 $6k \pm 1$），留下的四处不可约空洞分毫不差正是：

   $$
   \{2, \dots, 16\} \;\cap\; \{n \mid \gcd(n, 6) = 1\} \;=\; \bigl\{\,\mathbf{5,\; 7,\; 11,\; 13}\,\bigr\}! \tag{38.39.3}
   $$

   （事实上直到首个空洞平方 $5^2 = 25$ 出现前，`2..24` 内一切与 $6$ 互素的余数 `[5, 7, 11, 13, 17, 19, 23]` 清一色全是素数。）一般地，每当对既有素数基 $\{p_1,\dots,p_k\}$ 迈出不可整除的加法步（如欧几里得构造 $M = p_1 p_2 \cdots p_k \pm 1$ 处处余 $\pm 1 \neq 0$），其素因子无法落入旧网格，只能在乘法自由交换幺半群 $(\mathbb{N}_+, \times) \cong \bigoplus_p \mathbb{N}\cdot\mathbf{e}_p$ 中垂直立起新的正交素数轴（`MODEL`，首颗新素数 $p = 5$ 对应 [`lps_norm_five`](lean:D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five)）。

3. **康威六素数 `FRACTRAN` 乘法机恰好运转在 `{2, 3, 5} × {7, 11, 13}` 上（`文献结果` + `手工推导` / `NUM`）**：
   考察康威（1987）的六分数通用乘法程序：

   $$
   \Pi_{\mathrm{mul}} \;=\; \left[\,\frac{455}{33},\;\; \frac{11}{13},\;\; \frac{1}{11},\;\; \frac{3}{7},\;\; \frac{11}{2},\;\; \frac{1}{3}\,\right], \qquad \bigl(455 = 5 \cdot 7 \cdot 13,\;\; 33 = 3 \cdot 11\bigr). \tag{38.39.4}
   $$

   将全部六对分子分母分解，恰好只动用**`{2, 3, 5, 7, 11, 13}` 这六颗素数**——即底基 `{2, 3}` 并上 `2..16` 的四处空洞 `{5, 7, 11, 13}`（正与 [§38.20](ch38-s20-u64-processor-octarcon64-four-mode-alu-isomorphism.md) 的六素数核 $M_6 = 30{,}030$ 字母表严丝合缝！）。从初态 $N_0 = 2^2 \cdot 3^3 = 108$ 按首匹配精确整除逐步追踪：
   - 规则 `11/2` 启动（$108 \to 594$），随后三轮 `(455/33, 11/13)` 将 $3^3$ 耗尽并累积出 $5^3 \cdot 7^3$（$594 \to 8190 \to 6930 \to 95550 \to 80850 \to 1114750 \to 943250$）；
   - 规则 `1/11` 清空循环标志（$943250 \to 85750$），随后三步 `3/7` 复原 $3^3$（$85750 \to 36750 \to 15750 \to 6750 = 2^1\cdot 3^3\cdot 5^3$）；
   - 第二轮完全对称的外循环消耗剩余 $2^1$ 并再添 $5^3$（$6750 \to 37125 \to \dots \to 421875 = 3^3\cdot 5^6$）；
   - 最后三步 `1/3` 剥除复原的 $3^3$（$421875 \to 140625 \to 46875 \to \mathbf{15625} = 5^6$），此时 $\{33, 13, 11, 7, 2, 3\}$ 全部除不尽 $5^6$，机器在**严格第 `25` 步**自然停机（`手工推导` / `NUM`，其单步唯一性与停机后不变性由 [`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic) 与 [`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable) 认证）！

::: {.viz src="u64-fractran-prime-zeckendorf-sandbox" preset="smooth-gaps" height="500"}
交互式 `{2, 3}` 光滑格与互素于 $6$ 的余数空洞（`OMEGA//PRIME-ZECK64`）：直观对照 `1..16` 内 $9$ 枚光滑数、卡特兰间隙 $3^2 - 2^3 = 1$、毕达哥拉斯音差 $531441/524288$ 以及在 $\{2^a 3^b\}$ 之外析出的四处不可约空洞 `[5, 7, 11, 13]`（`NUM` / `MODEL`）。
:::

将底基 `{2, 3}` 与这四处新析出的空洞 `{5, 7, 11, 13}` 合流，便正好组成驱动康威 `25` 步乘法器的六素数字母表：

::: {.viz src="u64-fractran-prime-zeckendorf-sandbox" preset="conway-fractran" height="500"}
交互式康威六素数 `FRACTRAN` 乘法机（`OMEGA//PRIME-ZECK64`）：拖动琥珀环或按方向键逐步审阅从 $N_0 = 2^2 \cdot 3^3 = 108$ 经严格 `25` 步商余跃迁停机于 $5^6 = 15625$ 的完整六素数轴 `{2, 3, 5, 7, 11, 13}` 轨迹（`NUM` / `MODEL`）。
:::

---

## 38.39.3 唯一素因数分解与齐肯多夫分解在单枚 `u64` 内合龙：自定界 `PrimeZeck64` 编码 {#sec-ch38-39-3}

唯一素因数分解与齐肯多夫分解并非二选一的竞争方案，而是正好互补了免进位寄存器表示的**正交两半**（`手工推导` / `NUM`，配 Zeckendorf 1972 与 Fraenkel & Klein 1996 斐波那契普适编码 `文献结果` 以及 [`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes) 与 [`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective) `LEAN ✓`）：

1. **乘法正交（算术基本定理）配合加法正交（齐肯多夫定理）**：
   - 唯一素因数分解 $N = \prod_{i=1}^k p_i^{e_i}$ 消除了素数轴间的乘法进位，但若把指数向量 $[e_1, e_2, \dots]$ 塞入传统固定位宽槽位（例如每轴固定 $6$ 位），空轴既浪费比特，单个高次幂（如 $e_1 = 88$）又会立刻溢出；
   - 齐肯多夫定理把每个正整数 $m \ge 1$ 唯一写成互不相邻斐波那契数之和 $m = \sum_{j \ge 0} z_j F_{j+2}$（$F_2=1, F_3=2, F_4=3, F_5=5, F_6=8, F_7=13, \dots$），严格服从泡利无相邻 `1` 律 $z_j \cdot z_{j+1} = 0$（由自动机定理 [`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes) 认证）。在 `Klein64` 的 $6$-bit 窗口 $\{0,\dots,63\}$ 内，满足 `(w & (w >> 1)) == 0` 的合法位态恰好有 **`21` 个**，按 $\operatorname{zeckSum}_6(w) := \sum_{i=0}^5 b_i F_{i+2}$ 求和与整数区间 `{0, 1, ..., 20}` 构成严格双射，其中峰值位态 **`42`**（$\mathtt{101010}_2$，点亮第 $1, 3, 5$ 位）精确对应 $F_3 + F_5 + F_7 = 2 + 5 + 13 = \mathbf{20}$（`NUM`）！

2. **拿泡利禁阻对 `11` 当每轴 1 比特自定界封口符（`PrimeZeck64`，`手工推导` / `NUM` + `文献结果`）**：
   既然任何合法齐肯多夫负载内部**绝不出现相邻的两个 `1`（`11`）**，只需对每根素数轴的移位指数 $m_i = e_i + 1 \ge 1$ 写出从低位到高位的齐肯多夫位串，并在最高位 `1` 之后紧补一枚封口比特 `1`（每条编码轴恰开销 `1` 比特封口位），便构成了无歧义的段尾分水岭 **`11`**（即信息论中的 Fraenkel–Klein 斐波那契普适码，`文献结果`）。解码器自低位向高位**逐字段顺序消费**——每遇到当前字段内的首个 `11` 即结束该轴并重置状态读取下一字段，因此相邻两字段接缝处若恰好连成额外的 `11` 也不会误切出多余字段：
   - **编码规范（固定素数序 `[2, 3, 5, 7, 11, 13, ...]`、低位优先 LSB-first 写入、规范极简前缀省略尾随零指数、单字位宽上限 $L \le 64$）**：对直到最高非零素数轴的每一指数 $e_i \ge 0$（中间零指数 $e_i = 0$ 显式编为 $m_i = 1 \mapsto \mathtt{11}$，含 `1` 负载 $+$ `1` 封口共 `2 bits`；$e_i = 1 \mapsto \mathtt{011}$，含 `2` $+$ `1` 共 `3 bits`；$e_i = 3 \mapsto \mathtt{1011}$，含 `3` $+$ `1` 共 `4 bits`；最后一枚非零素数之后的尾随零指数予以省略，确保每一 $N \ge 1$ 具有唯一极简前缀码，且 $N = 1$ 对应 `0`-bit 空字 `0`），将各轴码字按素数序首尾拼接，并在总长 $L \le 64$ 时将流中零基位置 `pos` 的比特放入 `u64` 的第 `pos` 位：

     $$
     \operatorname{packPrimeZeck}_{64}\bigl([e_1, \dots, e_k]\bigr) \;:=\; \sum_{\mathrm{pos}=0}^{L-1} s_{\mathrm{pos}} \cdot 2^{\mathrm{pos}} \;\in\; \{0, \dots, 2^{64}-1\} \qquad (L \le 64). \tag{38.39.5}
     $$

     因此，单字 `PrimeZeck64` 上的 `FRACTRAN` 跃迁是**受位宽约束的偏算子**：仅当跃迁后的规范指数向量总长同样满足 $L' \le 64$ 比特时才能在单枚寄存器内原位闭合，否则需溢写至多字 `List u64` 存储（例如合法的 `64` 位单素数态 $[F_{64} - 1]$——其移位值 $m_1 = F_{64}$ 占 `63` 负载 $+$ `1` 封口 $= 64$ 比特——在康威最简规则 `11/2` 下跃迁至 $[F_{64}-2, 0, 0, 0, 1]$，首坐标移位值 $F_{64}-1 = \sum_{j=1}^{31} F_{2j+1}$ 以 $F_{63}$ 为最高项占 `63` 比特，总规范编码需 $63 + 2 + 2 + 2 + 3 = 72 > 64$ 比特，`NUM`）。
   - **冯·施陶特枢纽 `2730` 无损往返（`17 bits` $=$ `11` 负载 $+$ `6` 封口比特）**：$2730 = 2^1 \cdot 3^1 \cdot 5^1 \cdot 7^1 \cdot 11^0 \cdot 13^1$ 的指数表为 `[1, 1, 1, 1, 0, 1]`，生成比特流 `011 011 011 011 11 011`（`3+3+3+3+2+3 = 17 bits`，含 `11` 负载比特 $+$ `6` 枚追加封口比特，整字仍余 `47 bits` 空闲；注意拼接后的原始串共有 $7$ 处裸相邻 `11`，比 `6` 段边界多出的 $1$ 处落在 `011|11` 接缝，经逐字段消费并重置后精确解析为 `6` 段边界）并零误差解码还原为 `[1, 1, 1, 1, 0, 1]`；
   - **单寄存器编码 `76` 位宇宙大数 $N_{\mathrm{cosmic}} = 2^{88}\cdot 3^{54}\cdot 5^{33} > 10^{75}$（`30 bits`）**：尽管 $N_{\mathrm{cosmic}} = 2095065071188668445187017844383342072430592000000000000000000000000000000000$ 高达 **`76` 位十进制数字**（超出传统标量 `u64` 上限 $2^{64}-1 \approx 1.84 \times 10^{19}$ 逾 $56$ 个数量级！），其移位指数 $(89, 55, 34) = (F_{11}, F_{10}, F_9)$ 恰为三枚单斐波那契数，按规范极简前缀编为 `00000000011`（`11 bits`）$+$ `0000000011`（`10 bits`）$+$ `000000011`（`9 bits`）$= \mathbf{30\text{ bits}}$（含 `27` 负载 $+$ `3` 封口比特，不到一枚 `u64` 的一半；若显式保留末尾三个零指数 `[88, 54, 33, 0, 0, 0]`，则附加三枚 `11` 共占 `36 bits`）；
   - **字宽界内原位 `FRACTRAN` 跃迁（`30 -> 35 <= 64 bits`）**：在指数空间直接施加最简有理门 $\frac{7 \cdot 13}{2 \cdot 3 \cdot 5} = \frac{91}{30}$，减去 `[1, 1, 1, 0, 0, 0]` 并加上 `[0, 0, 0, 1, 0, 1]` 得 `[87, 53, 32, 1, 0, 1]`；其移位指数 $(88, 54, 33, 2, 1, 2)$ 编为 `1010101011`（`10 bits`，$1+3+8+21+55=88$）$+$ `010101011`（`9 bits`，$2+5+13+34=54$）$+$ `10101011`（`8 bits`，$1+3+8+21=33$）$+$ `011`（`3 bits`）$+$ `11`（`2 bits`）$+$ `011`（`3 bits`）$= \mathbf{35\text{ bits}}$（`29` 负载 $+$ `6` 封口比特，仍在 $L' \le 64$ 界内），解码严格还原为 `[87, 53, 32, 1, 0, 1]`（`手工推导` / `NUM`）！

**位宽界（`手工推导` / `NUM`）。** 记 $\ell(m)$ 为 $m \ge 1$ 的码字长度（齐肯多夫位串加封口位）：$F_{t+2} \le m < F_{t+3}$ 时 $\ell(m) = t + 2$，于是 $\log_\varphi m < \ell(m) \le \log_\varphi m + 2$。$\pi(x)$ 是不超过 $x$ 的素数个数，$P^+(N)$ 是 $N$ 的最大素因子，$\omega(N)$ 是 $N$ 的不同素因子个数。上面规定的编码称为稠密码，其长度记作 $L_d(N) = \sum_{i \le \pi(P^+(N))} \ell(e_i + 1)$。

- **(a) 稠密码恰好是以 `011` 结尾的位串。** $N \ge 2$ 的码字（按流的次序）与以 `0`、`1`、`1` 结尾的有限位串一一对应。证明：规范码的末字段 $m \ge 2$，所以以 `011` 结尾；反过来，设位串以 `011` 结尾，逐字段消费时没有字段能在倒数第二、第三位结束（倒数第三位是 `0`），所以含倒数第三位的那个字段恰好在串尾结束，整串被消费完，末字段长度至少 $3$，即 $e \ge 1$；先解码再编码是恒等。于是码长恰为 $n$ 的整数有 $2^{n-3}$ 个（$n \ge 3$）；一个 $W$ 位字是规范码字，当且仅当它是 $0$，或其最高置位位 $h \ge 2$ 且第 $h - 1$ 位为 $1$、第 $h - 2$ 位为 $0$。连同 $N = 1$ 的空字，单个 `u64` 恰好表示 $2^{62}$ 个整数，即全部 $2^{64}$ 个字的四分之一。
- **(b) 码长公式与单字范围。** 零指数的字段占 $2$ 位，指数 $1$ 的字段占 $3$ 位，所以

  $$
  L_d(N) = 2\,\pi\bigl(P^+(N)\bigr) + \omega(N) + \sum_{e_i \ge 2} \bigl(\ell(e_i + 1) - 3\bigr).
  $$

  素数 $p$ 的码长是 $2\pi(p) + 1$。$L_d \le 64$ 迫使 $\pi(P^+) \le 31$，而第 $31$ 个素数是 $127$：能装进一个字的整数都是 $127$-光滑的。$1, \dots, 130$ 都能装进一个字（$127$ 占 $63$ 位），$131$ 需要 $65$ 位，是最小的装不下的正整数；$127$-光滑而装不下的最小整数是 $508 = 4 \cdot 127$（$65$ 位）。能装下的最大整数是 $2^{F_{65} - 2}$，$F_{65} - 2 = 17{,}167{,}680{,}177{,}563$。
- **(c) 稠密码的最坏情形是精确的。** 对一切 $X \ge 2$，

  $$
  \max_{2 \le N \le X} L_d(N) = 2\,\pi(X) + 1,
  $$

  在不超过 $X$ 的最大素数处取到。证明：记 $p = P^+(N)$、$M = N / p$。由 (b)，$L_d(N) - (2\pi(p) + 1)$ 是各素因子的贡献之和：$N$ 中 $p$ 以外的素因子 $q$ 若指数为 $e$，贡献 $1$（$e = 1$）或 $\ell(e + 1) - 2$（$e \ge 2$）；$p$ 自身在指数 $e \ge 2$ 时贡献 $\ell(e + 1) - 3$。由 $\ell(m) \le \log_\varphi m + 2$，前者不超过 $2e \le 2\lfloor \log_2 q^e \rfloor$，后者不超过 $2(e - 1) \le 2\lfloor \log_2 p^{e-1} \rfloor$，合计不超过 $2\lfloor \log_2 M \rfloor$。由伯特兰—切比雪夫定理（`文献结果`），$(2^i p,\ 2^{i+1} p]$ 中各有一个素数，所以 $\pi(X) - \pi(p) \ge \pi(pM) - \pi(p) \ge \lfloor \log_2 M \rfloor$。两式相加即得 $L_d(N) \le 2\pi(X) + 1$（`NUM`：$X \le 10^8$ 逐个核对，无例外）。由素数定理（`文献结果`），稠密码在最坏情形下需要约 $2X / \ln X$ 位，而二进制只需 $\log_2 X$ 位。
- **(d) 稀疏码。** 开放问题第 2 款所说的“素数下标差与指数配对”定为：$N \ge 2$ 的素因子为 $p_{i_1} < \dots < p_{i_r}$、指数 $e_j \ge 1$，记 $g_j = i_j - i_{j-1}$（$i_0 = 0$），依次写出 $g_1, e_1, \dots, g_r, e_r$ 的码字，码长 $L_s(N) = \sum_j \bigl(\ell(g_j) + \ell(e_j)\bigr)$。它与“偶数个（至少两个）码字的拼接”一一对应。长度为 $\ell$ 的码字有 $F_{\ell - 1}$ 个，生成函数为 $C(x) = x^2 / (1 - x - x^2)$，所以码长恰为 $n$ 的整数的个数是 $x^n$ 在 $C^2 / (1 - C^2)$ 中的系数：

  $$
  \left\lfloor \frac{2^{n-2}}{3} \right\rfloor \qquad (n \ge 4).
  $$

  单个 `u64` 表示的 $N \ge 2$ 恰有 $\sum_{n=4}^{64} \lfloor 2^{n-2} / 3 \rfloor = (2^{63} - 95)/3$ 个。
- **(e) 稀疏码的最坏情形。** 对一切 $N \ge 2$，

  $$
  L_s(N) \le \log_\varphi N + 4\,\omega(N).
  $$

  证明：$g_j \le i_j \le p_{i_j}$，$e \le 2^{e-1} \le p^{e-1}$，所以 $g_j e_j \le p_{i_j}^{e_j}$，$\ell(g_j) + \ell(e_j) \le \log_\varphi (g_j e_j) + 4$，对 $j$ 求和。由 $\omega(N) = O(\ln N / \ln\ln N)$（`文献结果`）得 $\limsup_{N \to \infty} L_s(N) / \log_2 N \le \log_\varphi 2 \approx 1.4404$；素数 $p_k$ 的码长 $\ell(k) + 2 > \log_\varphi k + 2$，而 $k = \pi(p_k)$，所以上极限恰为 $\log_\varphi 2$：最坏情形下稀疏码比二进制长约 $44\%$，这个倍数来自码字本身（$\ell(m) \approx \log_\varphi m$）。收敛很慢（`NUM`）：$N \le 10^8$ 时不等式无例外，余量最小为 $1.283$（$N = 3$）；$[10^7, 10^8)$ 内 $L_s / \log_2 N$ 的最大值仍是 $1.677$，在 $10{,}007{,}790 = 2 \cdot 3 \cdot 5 \cdot 13 \cdot 67 \cdot 383$ 处取到；各十进区间的最大者从 $[10, 100)$ 起都是无平方因子的合数。
- **(f) 平均码长（`手工推导`；所用的素数分布估计为 `文献结果`）。** 记 $M_s(X)$、$M_d(X)$ 为两种码长在 $2 \le N \le X$ 上之和除以 $X$。对一切 $X$ 成立的显式下界：码长不超过 $n$ 的 $N \ge 2$ 少于 $2^{n-1}/3$ 个（由 (d)），对 $n = 0, \dots, \lfloor \log_2 X \rfloor + 1$ 累计码长大于 $n$ 的个数，得 $M_s(X) > \log_2 X - \tfrac{2}{3}$。渐近地，

  $$
  M_s(X) = \log_\varphi X - \frac{(\ln\ln X)^2}{2 \ln\varphi} + O(\ln\ln X),
  $$

  于是 $M_s(X) / \log_2 X \to \log_\varphi 2 \approx 1.4404$：平均码长的主项常数与最坏情形相同，稀疏码平均也比二进制长约 $44\%$；次级项是负的，收敛很慢。

  证明。上界：$g_j \le i_j = \pi(p_{i_j})$，$\ell(m) \le \log_\varphi m + 2$，所以 $L_s(N) \le \sum_{p \mid N} \log_\varphi \pi(p) + 4\omega(N) + \sum_j \log_\varphi e_j$。对任何函数 $h \ge 0$，$\sum_{N \le X} \sum_{p \mid N} h(p) = \sum_{p \le X} h(p) \lfloor X / p \rfloor$，所以 $\sum_{p \mid N} h(p)$ 的平均在 $\sum_{p \le X} h(p)/p - \tfrac{1}{X}\sum_{p \le X} h(p)$ 与 $\sum_{p \le X} h(p)/p$ 之间。取 $h = \ln \pi$：由切比雪夫估计，$\ln \pi(p) = \ln p - \ln\ln p + O(1)$，且 $\tfrac{1}{X}\sum_{p \le X} \ln \pi(p) \le \pi(X) \ln X / X = O(1)$；由默滕斯定理，$\sum_{p \le X} \ln p / p = \ln X + O(1)$，$\sum_{p \le X} 1/p = \ln\ln X + B + O(1/\ln X)$（$B$ 为常数），分部求和得 $\sum_{p \le X} \ln\ln p / p = \tfrac12 (\ln\ln X)^2 + O(1)$。所以 $\sum_{p \mid N} \ln \pi(p)$ 的平均是 $\ln X - \tfrac12(\ln\ln X)^2 + O(\ln\ln X)$。$\omega$ 的平均是 $\sum_{p \le X} 1/p + O(1) = \ln\ln X + O(1)$；$\sum_j \log_\varphi e_j$ 的平均不超过 $\sum_p \sum_{e \ge 2} \log_\varphi e / p^e = O(1)$。下界：$\ell(m) > \log_\varphi m$，所以 $L_s(N) > \sum_j \log_\varphi g_j$。设 $p' < p$ 是 $N$ 的相邻素因子（或 $p$ 是最小素因子、$p'$ 不存在），$g = \pi(p) - \pi(p')$。若 $p' \le p/2$ 或 $p'$ 不存在，由切比雪夫估计有与 $p$ 无关的常数 $c > 0$ 使 $g \ge \pi(p) - \pi(p/2) \ge c\,\pi(p)$；否则只用 $g \ge 1$，损失不超过 $\ln \pi(p) \le \ln p$。于是

  $$
  \sum_j \ln g_j \ \ge\ \sum_{p \mid N} \ln \pi(p) - \omega(N) \ln\tfrac{1}{c} - \sum_{\substack{p' p \mid N \\ p/2 < p' < p}} \ln p ,
  $$

  最后一项对一切满足条件的素数对求和（非负项多算不影响不等式），其平均不超过 $\sum_{p \le X} \tfrac{\ln p}{p} \sum_{p/2 < p' < p} \tfrac{1}{p'} \le \sum_{p \le X} \tfrac{\ln p}{p} \cdot \tfrac{2\pi(p)}{p}$；由切比雪夫估计 $\pi(p) \ln p = O(p)$，这是 $O\bigl(\sum_{p \le X} 1/p\bigr) = O(\ln\ln X)$。两边合起来即得。

  稠密码：

  $$
  M_d(X) \sim \zeta(2)\, \frac{X}{\ln^2 X}.
  $$

  证明。由 (b)，$L_d(N) = 2\pi(P^+(N)) + O(\log N)$。第 $k$ 个素数的下标是 $k$，所以 $\sum_{p \le y} \pi(p) = \pi(y)(\pi(y) + 1)/2$，从而

  $$
  \sum_{p \le X} \pi(p) \left\lfloor \frac{X}{p} \right\rfloor = \sum_{m \le X} \frac{\pi(X/m)\,\bigl(\pi(X/m) + 1\bigr)}{2} =: U(X).
  $$

  $P^+(N) = p$ 的 $N \le X$ 至多 $\lfloor X/p \rfloor$ 个，$p > \sqrt{X}$ 时恰为 $\lfloor X/p \rfloor$ 个（$N = pm$，$m \le X/p < p$）；又 $\pi(p) \le p$，所以 $\sum_{p \le \sqrt{X}} \pi(p) \lfloor X/p \rfloor \le X\,\pi(\sqrt{X})$，于是 $U(X) - X\,\pi(\sqrt{X}) \le \sum_{2 \le N \le X} \pi(P^+(N)) \le U(X)$。由素数定理（`文献结果`），$m \le \ln^3 X$ 的各项一致地是 $(1 + o(1))\, X^2 / (2 m^2 \ln^2 X)$；其余各项用 $\pi(y)(\pi(y) + 1)/2 \le y^2/2$ 估计，和为 $O(X^2 / \ln^3 X)$。所以 $U(X) \sim \zeta(2) X^2 / (2 \ln^2 X)$，而 $X\,\pi(\sqrt{X})$ 与 $O(X \log X)$ 都是低阶量。

  `NUM`（精确整数计算，分母为 $X$）：$X = 10^4, 10^6, 10^8, 10^9$ 时，$M_s$ 依次为 `18.5988`、`27.2606`、`36.0055`、`40.4103`，$\log_\varphi X - (\ln\ln X)^2/(2\ln\varphi)$ 依次为 `14.0176`、`21.5459`、`29.4600`、`33.5175`，两者之差与 $\ln\ln X$ 之比依次为 `2.063`、`2.176`、`2.247`、`2.274`（在 $10^2$ 到 $10^9$ 上由 `1.836` 单调上升）；$X = 10^8$ 时 $M_s / \log_2 X \approx 1.355$。稠密码 $M_d$ 依次为 `301.92`、`11,380.01`、`590,830.54`、`4,551,625.30`，$2U(X)/X$ 依次为 `308.07`、`11,404.91`、`590,926.93`、`4,551,824.24`（$10^9$ 处相对差 $4.4 \times 10^{-5}$），$\zeta(2) X / \ln^2 X$ 依次为 `193.91`、`8,618.16`、`484,771.57`、`3,830,293.90`；$M_d / (\zeta(2) X / \ln^2 X)$ 依次为 `1.557`、`1.320`、`1.219`、`1.188`，自 $10^2$ 处的 `2.078` 单调下降，收敛很慢。
- **(g) 两种码的对照。** 本节的三个算例上稀疏码都更长：$2730$ 是 `21` 位对 `17` 位，$2^{88} \cdot 3^{54} \cdot 5^{33}$ 是 `33` 对 `30`，`[87, 53, 32, 1, 0, 1]` 是 `42` 对 `35`；稠密码赢在小下标的光滑数，稀疏码赢在大素因子。

::: {.viz src="u64-fractran-prime-zeckendorf-sandbox" preset="klein64-zeckendorf" height="500"}
交互式 `Klein64` 泡利—齐肯多夫双射（`OMEGA//PRIME-ZECK64`）：检视 `0..63` 内 `21` 枚无相邻 `1` 位态双射到 `0..20` 的精确落位，其中峰值字 `42`（`101010₂`）映至 $2 + 5 + 13 = 20$，从而彻底腾出禁阻对 `11`（`NUM` / `MODEL`）。
:::

| `u64` 位语义模式 | 比特位拓扑组织 | 进位与边界特征 | 代表性代数／位操作 | 表达范围与显影结构（`NUM` / `MODEL`） |
| :--- | :--- | :--- | :--- | :--- |
| **传统一维标量模式**（默认 CPU 语义） | $\sum_{i=0}^{63} b_i 2^i$ 线性位权 | 全局进位链跨轴串扰 | `ADD` / `MUL` / `DIV` | $0 \dots 2^{64}-1$ 均匀整数；隐藏多轴与素因数结构 |
| **裸 $\mathbf{2}^3 \times \mathbf{2}^3$ 张量位棋盘**（`FORTRAN` 步幅） | $8_{\mathrm{macro}} \times 8_{\mathrm{micro}}$ 顶点（`idx = 8m + l`） | 零进位；三轴与双尺度隔离 | `XOR`、`flipMicroX64`（`0x5555...`）、$8\times 8$ 转置（`42 ↔ 21`） | 64 顶点双尺度正交场，保对角脊 `0x8040201008040201` 不动 |
| **纯齐肯多夫泡利带**（`Zeck64`） | $\sum_{k=0}^{63} z_k F_{k+2}$ 斐波那契槽 | `(w & (w >> 1)) == 0`；局域折叠 `011₂ ↦ 100₂` | 无相邻 `1` 判别与局域斐波那契正规化 | 唯一无碰撞加法正则形（`0..63` 含 `21` 态，`42 ↦ 20`）；腾出 `11` |
| **素数—齐肯多夫模式**（`PrimeZeck64` $\times$ `FRACTRAN`） | 各素数指数 LSB-first 紧拼，`11` 自定界 | 素数轴间零串扰；单轴位宽弹性伸缩 | 扫描 `11` 分隔符；指数增减实现 $N \cdot A/D$ | 无损承载 `2730`（`17 bits`）与 $2^{88}3^{54}5^{33} > 10^{75}$（`30 bits`；跃迁后 `35 bits`） |

::: {.viz src="u64-fractran-prime-zeckendorf-sandbox" preset="prime-zeck64" height="500"}
交互式 `11` 自定界 `PrimeZeck64` 编码板（`OMEGA//PRIME-ZECK64`）：拖动琥珀环或按方向键逐步对比 `2730`（`17 bits`）、`76` 位宇宙大数 $2^{88} \cdot 3^{54} \cdot 5^{33}$（`30 bits`）以及经 `91/30` 原位跃迁后的 `[87, 53, 32, 1, 0, 1]`（`35 bits`）在单枚低位优先 `u64` 寄存器中的分段布局（`NUM` / `MODEL`）。
:::

---

## 38.39.4 `PrimeZeck64` 免进位寄存器五元架构模型、零浮点定量账本、开放前沿与四层认识论封账 {#sec-ch38-39-4}

我们将免进位 `u64` 位棋盘、`{2,3}` 空洞生素数、康威六素数 `FRACTRAN` 机、`Klein64` 齐肯多夫双射与 `11` 自定界 `PrimeZeck64` 编码封装为正式结构模型，并附上零浮点定量账本、开放前沿与四层认识论封账：

::: {.definition #def-ch38-u64-prime-zeckendorf-fractran-architecture title="现代 u64 免进位张量重赋义、{2,3} 空洞生素数、FRACTRAN 六素数机与自定界 PrimeZeck64 编码五元模型（MODEL）"}
**免进位 `u64` 素数—齐肯多夫架构**定义为五元组 $\mathfrak{Z}_{64} := \bigl(\mathcal{T}_{8\times 8},\; \mathcal{H}_{\{2,3\}},\; \Pi_{\mathrm{mul}}^{(6)},\; \mathcal{Z}_{21},\; \mathcal{P}\mathcal{Z}_{64}\bigr)$（将现行商用 64 位寄存器统一诠释为免进位正交张量与素数指数状态机标为 **`MODEL`**，位棋盘对合、光滑空洞枚举、`25` 步 `FRACTRAN` 轨迹、`21` 态齐肯多夫双射与 `PrimeZeck64` 比特流往返核验标为 **`手工推导` / `NUM`** 并锚定于 [@thm-ch38-u64-prime-zeckendorf-omega-axiom-free-anchors]–[@thm-ch38-u64-prime-zeckendorf-fibonacci-divider-anchors]）：

1. **免进位 $\mathbf{2}^3 \times \mathbf{2}^3$ 位棋盘视图 $\mathcal{T}_{8\times 8}$**：以 `idx = 8·macro + micro` 重赋标准 `u64`，配备对合微观 $X$ 翻转 $\operatorname{flipMicroX}_{64}$（`0x5555555555555555`）与保 `diagSpine64 = 0x8040201008040201` 不动且互换第 `42 ↔ 21` 位的 $8 \times 8$ 转置 $\operatorname{swapMM}_{64}$（式 38.39.1）；
2. **光滑空洞素数生成子 $\mathcal{H}_{\{2,3\}}$**：从 $3$-光滑网格 $\mathcal{S}_{\{2,3\}} = \{2^a 3^b\}$ 之外（卡特兰间隙 $3^2 - 2^3 = 1$、毕达哥拉斯音差 $3^{12}/2^{19}$）析出 `2..16` 与 $6$ 互素的不可约空洞 `[5, 7, 11, 13]`（式 38.39.2–38.39.3）作为正交乘法轴；
3. **六素数 `FRACTRAN` 商余引擎 $\Pi_{\mathrm{mul}}^{(6)}$**：在 $\{2,3,5,7,11,13\}$ 上无变量、无指针运行康威六分数乘法器 `[(455,33),(11,13),(1,11),(3,7),(11,2),(1,3)]`（式 38.39.4）；
4. **泡利—齐肯多夫双射核 $\mathcal{Z}_{21}$**：将 `Klein64`（`0..63`）内 `21` 个无相邻 `1` 位态双射到 `{0, ..., 20}`（`42 ↦ 20`），腾出禁阻对 `11`；
5. **自定界弹性编码器 $\mathcal{P}\mathcal{Z}_{64}$**：以 `11` 为段尾封口符（每轴 `1` 封口比特，逐字段解析），在单枚 `u64` 内按 LSB-first 紧拼规范素数指数向量 `[e₁, …, eₖ]` 的斐波那契码字（式 38.39.5），在满足位宽约束 $L, L' \le 64$ 时直接支持远超标量 $2^{64} - 1$ 的原位指数空间 `FRACTRAN` 跃迁（超出 $64$ 位则溢写多字存储）。
:::

::: {.example #ex-ch38-u64-bitboard-fractran-prime-zeckendorf-audit title="免进位 u64 位棋盘转置、{2,3} 光滑空洞、25 步康威 FRACTRAN 乘法、21 态齐肯多夫双射与 17 / 30 / 35 位 PrimeZeck64 往返编码的零浮点精确账本（手工推导 / NUM）"}
我们在零浮点精确整数、位运算与任意精度大整数算术下逐项核实本节全部定量断言（`手工推导` / `NUM`，采用零基位号与低位优先 LSB-first 比特流写入约定）：

| 核验通道 | 显式定义与见证输入 | 零浮点精确核算结果 |
| :--- | :--- | :--- |
| **`u64` 微观 $X$ 翻转与 $8\times 8$ 转置** | `diagSpine64 = 0x8040201008040201`，`bit42 = 1<<42`，`bit21 = 1<<21` | `flipMicroX64(diagSpine64) = 0x4080102004080102`（严格对合）；`swapMM64(diagSpine64) = 0x8040201008040201`；`swapMM64(bit42) = bit21`（`0x200000`）且 `swapMM64(bit21) = bit42`（`0x40000000000`） |
| **`{2,3}` 光滑格与不可约空洞** | $3^2-2^3$；$3^{12}/2^{19}$；`1..16` 光滑数与 `2..16` 互素于 $6$ 的整数 | $9-8=\mathbf{1}$；$531441/524288$（差 $7153$）；$9$ 枚光滑数 `[1,2,3,4,6,8,9,12,16]`；互素空洞精确为 **`[5, 7, 11, 13]`** |
| **康威六素数 `FRACTRAN`** | `[(455,33),(11,13),(1,11),(3,7),(11,2),(1,3)]`，输入 $2^2\cdot 3^3 = 108$ | $455=5\cdot 7\cdot 13$、$33=3\cdot 11$；经**严格 `25` 步**准确停机于 $5^6 = \mathbf{15625}$ |
| **`Klein64` 齐肯多夫双射** | `w ∈ 0..63` 满足 `(w & (w >> 1)) == 0`，权重 `[1,2,3,5,8,13]` | 精确 **`21`** 枚合法位态双射至 **`0..20`**；`zeckSum6(42) = 2+5+13 = 20` |
| **`PrimeZeck64` `2730` 往返** | 素数序 `[2,3,5,7,11,13]`，`2730 → [1,1,1,1,0,1]` | 比特流 `01101101101111011`（**`17 bits`** $=$ `11` 负载 $+$ `6` 封口比特；逐字段扫描解析出 `6` 段边界）；无损解码还原 `[1, 1, 1, 1, 0, 1]` |
| **`PrimeZeck64` $2^{88}3^{54}5^{33}$ 与 `91/30` 跃迁** | 规范 `[88,54,33]`（省略尾随零），再乘 $\frac{7\cdot 13}{2\cdot 3\cdot 5}$ | $N_{\mathrm{cosmic}}$ 共 **`76` 位十进制数**（$>10^{75}$）；编为 `000000000110000000011000000011`（**`30 bits`**，含三尾零则为 `36 bits`）；跃迁态 `[87,53,32,1,0,1]` 编为 `10101010110101010111010101101111011`（**`35 bits`**），无损往返 |

1. **`35` 位跃迁比特流逐段验算**：减去 `[1, 1, 1]` 再加上 `[0, 0, 0, 1, 0, 1]` 得指数表 `[87, 53, 32, 1, 0, 1]`，移位和为 $[88, 54, 33, 2, 1, 2]$。拆解 $88 = 1 + 3 + 8 + 21 + 55$（`101010101` $+$ `1`，`10 bits`）、$54 = 2 + 5 + 13 + 34$（`01010101` $+$ `1`，`9 bits`）、$33 = 1 + 3 + 8 + 21$（`1010101` $+$ `1`，`8 bits`）、$2$（`01` $+$ `1`，`3 bits`）、$1$（`1` $+$ `1`，`2 bits`）与 $2$（`01` $+$ `1`，`3 bits`），总长 $10 + 9 + 8 + 3 + 2 + 3 = \mathbf{35\text{ bits}}$（`29` 负载 $+$ `6` 封口比特），经逐字段扫描唯一解码还原 `[87, 53, 32, 1, 0, 1]`；
2. **$N_{\mathrm{cosmic}}$ 的 `76` 位精确量级**：直接任意精度整数连乘得 $2^{88} \cdot 3^{54} \cdot 5^{33} = 2095065071188668445187017844383342072430592000000000000000000000000000000000 > 2.095 \times 10^{75} > 10^{75}$，直观表明 `PrimeZeck64` 仅耗用单枚 `u64` 中 `30 / 64` 比特即可零误差锁住 `76` 位光滑大数的完整素因数分解。
:::

::: {.problem #prob-ch38-prime-zeck64-hardware-benchmarks-and-sparse-index-limits title="PrimeZeck64 与位棋盘核在真实微架构上的吞吐实测基准及稀疏大素数间隙编码界限问题（OPEN）"}
本节确立的免进位 `u64` 架构 $\mathfrak{Z}_{64}$（`MODEL`）诚实标明两项工程与算法开放前沿（`OPEN`，并参见 [@prob-ch38-bare-binary-wiring-to-signed-gauge-dynamics] 与 [@prob-ch39-tft-scale-and-seams]）：

1. **真实 `x86_64` / `ARM64` 处理器微架构的端到端周期与吞吐实测基准**：尽管位棋盘变换（`flipMicroX64`、`swapMM64`）与 `11` 分隔符扫描完全规避进位算术，但 `PrimeZeck64` 在真实 `x86_64`（`BMI2`/`GFNI`）与 `ARM64`（`SVE2`）核心上相对常规 `SIMD` 及大整数库的实际指令延迟、吞吐率与内存带宽权衡尚未实测，严格保持开放；
2. **多字间隙编码的平均常数与溢写格式**：稠密顺序素数表与“素数下标差配指数”的稀疏码的最坏位宽已经刻画（[§38.39.3](#sec-ch38-39-3) 的位宽界，`手工推导` / `NUM`）：稠密码在 $N \le X$ 上的最大码长恰为 $2\pi(X) + 1$，单个 `u64` 恰好表示 $2^{62}$ 个整数、都是 $127$-光滑数；稀疏码满足 $L_s(N) \le \log_\varphi N + 4\omega(N)$，$L_s / \log_2 N$ 的上极限是 $\log_\varphi 2 \approx 1.44$，平均码长是 $\log_\varphi X - (\ln\ln X)^2/(2\ln\varphi) + O(\ln\ln X)$，主项常数是 $\log_\varphi 2$；稠密码的平均码长渐近于 $\zeta(2) X/\ln^2 X$。仍然开放的是：稀疏码平均码长中 $\ln\ln X$ 一项的系数与常数项；以一位标志在两种码之间切换、或以别的自定界码代替齐肯多夫码时的最优界；以及跨多字 `List u64` 溢写时的编解码成本，后者有待实测。
:::

::: {.remark #rem-ch38-u64-prime-zeckendorf-epistemic-boundary title="FORTRAN 步幅、康威 FRACTRAN、卡特兰—米哈伊列斯库、齐肯多夫与斐波那契普适编码文献归属及四层认识论封账"}
本节严格恪守全书四层认识论契约（对应原始命题总账 **[A191](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-200`］；第 3 款所列外部计算机体系结构、数论与信息论文献单列归属，第 4 款与 [@prob-ch38-prime-zeck64-hardware-benchmarks-and-sparse-index-limits] 所列硬件基准与稀疏编码界均未在本书 Lean 仓库形式化）：

1. **机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch38-u64-prime-zeckendorf-omega-axiom-free-anchors] 的 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方声明公理列表全为 `[]`）与 [@thm-ch38-u64-prime-zeckendorf-fibonacci-divider-anchors] 的 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`，注明其中 `lps_norm_five` 官方公理为空且四项声明在锁文件无官方记录）严格覆盖其各自陈述的定理结论；
2. **零浮点精确位运算、整数与大整数推导（`手工推导` / `NUM`）**：`flipMicroX64` 对合、`swapMM64` 固定 `0x8040201008040201` 并互换第 `42 ↔ 21` 位、$3^2 - 2^3 = 1$ 与毕达哥拉斯音差 `531441/524288`、`2..16` 互素于 $6$ 的空洞 `[5, 7, 11, 13]`、康威六素数 `FRACTRAN` 经 `25` 步由 `108` 停机于 `15625`、`Klein64` 的 `21` 态齐肯多夫双射（`42 ↦ 20`）以及 `17 / 30 / 35` 位 `PrimeZeck64` 往返编码（含 $2^{88}3^{54}5^{33}$ 的 `76` 位精确量级，[@ex-ch38-u64-bitboard-fractran-prime-zeckendorf-audit]）均由正文直接有限算术证出；稠密码与稀疏码的位宽界及两种码平均码长的渐近式（[§38.39.3](#sec-ch38-39-3) 末段）同属 `手工推导` / `NUM`，所用素数分布估计为 `文献结果`，执行范围在该段逐条写明；
3. **外部文献归属（文献结果，未在本书形式化）**：`FORTRAN` 连续数组步幅与 `EQUIVALENCE` 视图源于 J. W. Backus 等人（*The FORTRAN Automatic Coding System*, 1957）；`FRACTRAN` 及其六素数乘法器由 J. H. Conway 提出（*"FRACTRAN: A Simple Universal Programming Language for Arithmetic"*, *Open Problems in Communication and Computation*, Springer, 1987）；卡特兰猜想（$3^2 - 2^3 = 1$ 唯一性）由 P. Mihăilescu 证成（*J. Reine Angew. Math.* 572, 2004）；齐肯多夫定理见 C. G. Lekkerkerker（1952）与 E. Zeckendorf（*Bull. Soc. Roy. Sci. Liège* 41, 1972）；`11` 自定界斐波那契普适编码源于 A. Apostolico & A. S. Fraenkel（*IEEE Trans. Inform. Theory* 33(2), 238–245, 1987），并见 A. S. Fraenkel & S. T. Klein（*Discrete Appl. Math.* 64, 1996）；位宽界与平均码长所用的素数分布估计见 P. L. Chebyshev（伯特兰公设与切比雪夫估计，*J. Math. Pures Appl.* 17, 1852）、F. Mertens（*J. Reine Angew. Math.* 78, 1874）以及 J. Hadamard 与 C. de la Vallée Poussin 的素数定理（1896）；`x86_64` `BMI2`/`GFNI` 与位矩阵转置技术见 Intel SDM 及 H. S. Warren（*Hacker's Delight*, 2nd ed., 2012）；
4. **结构综合模型与开放前沿（`MODEL` / `OPEN`）**：整合 `FORTRAN` 步幅位棋盘、`{2,3}` 空洞生素数、`FRACTRAN` 与 `PrimeZeck64` 的五元架构 $\mathfrak{Z}_{64}$（[@def-ch38-u64-prime-zeckendorf-fractran-architecture]）严格属 **`MODEL`** 综合；真实芯片微架构吞吐实测与稀疏码平均码长的低阶项及溢写成本保持红色 **`OPEN`**（[@prob-ch38-prime-zeck64-hardware-benchmarks-and-sparse-index-limits]）。
:::

---

**在本书免进位寄存器 `MODEL`（[@def-ch38-u64-prime-zeckendorf-fractran-architecture]）的视域下，四枚原本分属不同学科的拼图紧扣于同一枚商用 64 位字：硬件无需推倒重来，切断进位链并套上 `FORTRAN` 步幅即得原生 $\mathbf{2}^3 \times \mathbf{2}^3$ 正交位棋盘（连 `42` 与 `21` 都是它的 $8\times 8$ 转置镜像对）；`{2, 3}` 之外的素数作为光滑网格除不尽的不可约空洞（`5, 7, 11, 13`）自然竖起正交乘法轴，支撑康威六素数 `FRACTRAN` 的无变量商余跃迁；而唯一素因数分解与齐肯多夫分解互补合龙，腾出泡利禁阻对 `11` 充当每轴 1 比特的弹性自定界封口门（`PrimeZeck64`），让普通 `u64` 仅用 `30 bits` 便无损承载 `76` 位宇宙级大数 $2^{88}3^{54}5^{33} > 10^{75}$，并在满足字宽界（$L, L' \le 64$）时直接完成精确分数跃迁。**

[]{#prime-zeck64-full-lab}
::: {.viz src="u64-fractran-prime-zeckendorf-sandbox" height="620"}
§38.39 / A191 完整交互式 `OMEGA//PRIME-ZECK64` 实验室：自由切换五张实验卡（`carry-free-bitboard`、`smooth-gaps`、`conway-fractran`、`klein64-zeckendorf`、`prime-zeck64`）与 `NUM` / `MODEL` 透镜，借助当前对象按钮或底部播放滑块逐步核验位棋盘、FRACTRAN 与 `PrimeZeck64` 编码，并逐条审阅关联的 `22` 项 Lean 冻结锚点（`NUM` / `MODEL`）。
:::

凭借这第三十九重从裸二元三维布线（[§38.38](ch38-s38-bare-binary-3d-orthogonality-and-exponent-distributivity.md)）直抵现行 64 位硅基寄存器的工程桥梁，我们迈入下一节 **[38.40 正交商余计算理论（OQRC）与 `OQR-64` 类型化寄存器架构](ch38-s40-orthogonal-quotient-remainder-computation-theory-oqrc-and-oqr64.md)**，抽离一切物理隐喻，将全套结构正式公理化为可执行计算理论！
