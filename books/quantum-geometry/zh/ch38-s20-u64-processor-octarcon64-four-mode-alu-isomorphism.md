# 38.20 现代 64 位处理器 u64 与 Octarcon-64 四模式硬件编码：世界算符位板、十代穿喉变焦字、六素数 SWAR 整除器与 i64 齐次旋量乘加 {#sec-ch38-u64-processor-octarcon64-four-mode-alu-isomorphism}

> *“那理论上64位处理器特别适合这个空间的表达”*

当 [§38.14](ch38-s14-omega-fractran-observer-rational-isa.md#sec-ch38-omega-fractran-observer-rational-isa) 将观察者原生机器语言确立为正交素数账本与四元整旋子驱动的 $\Omega\text{-FRACTRAN}$、[§38.18](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates) 证成三维真太极 $8 \times 8 = 64$ 卦双侧有理旋子门与六素数阶乘基座 $M_6 = 30{,}030$、[§38.19](ch38-s19-observer-relative-time-rational-entropy-and-dual-relativity.md#sec-ch38-observer-relative-time-rational-entropy-and-dual-relativity) 解开 $64$ 格密度矩阵的 `56 + 8 = 64` 时间—熵复式账本，并与 [§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md#sec-ch30-quantum-spacetime-prototile-and-attention-operator) 的八分弧元 $\mathcal{Q}_\Omega$（`Octarcon`）及 [§30.13](ch30-s13-cayley-klein-folded-resolution-space-f64.md#sec-ch30-cayley-klein-folded-resolution-space-f64) 的凯莱—克莱因折叠分辨率空间 $\mathbb{F}_{64}$ 交汇之后，题记这句直指硅基工程核心的洞察便水落石出：**为什么现代通用微处理器（`x86-64` 与 `ARM64`）的基础整数寄存器字宽恰为 $64 = 2^6$ 比特，而这个完全相同的数字 $64$ 又在量子几何原胞的五条独立轴线上同步闭合？原生无符号整数寄存器 `u64` 及其按位与整数算术操作（`AND`/`XOR`/`SHL`/`SHR`/`ADD`/`SUB`/`POPCNT`），恰好容下 `Octarcon-64` 与 $\mathbb{F}_{64}$ 的四种编码：世界算符位板与十代穿喉地址各自同全部 $2^{64}$ 个字一一对应，一个比特也不废弃；素数指数通道让出六个守卫比特，换来互不串扰的并行减法；齐次旋量字则让同一条射线拥有多个写法！**

我们先将数字 $64$ 在离散量子几何五条结构支脉与单枚物理 `u64` 寄存器 `[63:0]` 之间的同源对齐一览排开（`MODEL` + `手工推导`）：

| 量子几何结构轴线 | 精确组合分解恒等式 | 对应 `Octarcon-64` 原生 `u64` 硬件承载方式 |
| :--- | :--- | :--- |
| **$8 \times 8$ 世界算符与复式熵账本** | $8 \times 8 = 56 + 8 = 64$ | **模式 A（`OmegaMask64`）**：`56` 位副对角相干桥 $+$ `8` 位主对角引力记忆核 |
| **$L_{\max} = 3$ 停机网格与真太极 $64$ 卦** | $4^3 = 8 \times 8 = 64$ | 单代 `6` 比特 Base-64 编码恰好穷尽球面八分胞三层四叉树 $64$ 枚外凸子胞 |
| **双覆叠卦限头配十代穿喉变焦树** | $4 + 10 \times 6 = 64$ | **模式 B（`KleinAddr64`）**：`1` 位旋量奇偶 $+$ `3` 位卦限号 $+$ `10` 代穿喉地址 |
| **共享拓扑头配 $\mathcal{P}_3$ 六素数整除通道** | $4 + 6 \times (1 + 9) = 64$ | **模式 C（`PrimeSWAR64`）**：`4` 位拓扑头 $+$ `{2,3,5,7,11,13}` 六条守卫指数道 |
| **四元齐次射影旋量 `[w : x : y : z]`** | $4 \times 16 = 64$ | **模式 D（`Spinor64`）**：四通道有符号 `i16` 旋量字，乘加点积入 `i64` 零溢出 |

为严守四层认识论契约，本节提前划清证据层级：第一，在本版锁文件解析出的提交下，八条传递公理闭包严格为空集（`declarations[<gid>].axioms = []`，佩蓝色 **`LEAN ✓ · 无公理`** 徽章）的纯 `OmegaMath` 冻结定理归入 [@thm-ch38-u64-octarcon-omega-axiom-free-anchors]，十三条覆盖泡利—外尔对反对易与对合、捏合希尔伯特—施密特勾股与舍弃相干质量、有限记录捏合幂等律、圆周双覆叠 $360^\circ$ 翻叶提升、四分深度整数界 $4^{N+1}$、单卡实解码处处不连续、自由交换素数幺半群、带号素数账本双射、物理整除商余机正确性、FRACTRAN 保正性、三元单位四元数同构及凯莱对径无除零闭合的验证定理归入 [@thm-ch38-u64-bitboard-swar-spinor-anchors]（佩绿色 **`LEAN ✓`** 徽章）；第二，`IEEE Std 754` 二进制浮点规范、兰波特（Lamport 1975）整字多字段并行比较、费希尔与迪茨（Fisher & Dietz 1998）寄存器内并行 `SWAR`、高德纳（Knuth 2011）与沃伦（Warren 2012）无分支位计数与 $\Delta$-交换位矩阵转置、康威（Conway 1987）FRACTRAN 及古斯塔夫森（Gustafson & Yonemoto 2017）`Posit` 算术归入 [@rem-ch38-u64-octarcon-epistemic-boundary]（**`文献结果`**）；第三，`IEEE 754 binary64` 的 $2^{53}-2$ 个无效 `NaN` 计数见 [§38.20.1](#sec-ch38-20-1) 的逐类清点，远场精度吞噬对照及 `Octarcon-64` 四模式十六进制测试向量归入 [@ex-ch38-u64-bitboard-klein-primeswar-spinor-audit]（**`手工推导` / `NUM`**）；第四，`Octarcon-64` 四模式原生 `u64` 寄存器与 ALU 架构归入 [@def-ch38-octarcon64-four-mode-u64-isa]（**`MODEL`**），而连续四维引力动力学（[@prob-ch34-gravity-dynamics-and-coupling]）、视界幺正性（[@prob-appendix-d-time-horizon]）与大规模硬件吞吐实测基准（[@prob-ch39-tft-scale-and-seams]）则严格保持红色 **`OPEN`**。

---

## 38.20.1 IEEE 754 f64 浮点硅片浪费对比 Octarcon-64 原生 u64 满载率与零公理锚点 {#sec-ch38-20-1}

现代通用处理器明明早已普及 $64$ 位整数数据通路，传统科学计算却习惯将物理空间硬塞进 `IEEE 754 binary64`（`f64`）双精度浮点数格式（位 `[63]` 符号 $s$ $+$ 位 `[62:52]` 共 `11` 位偏置阶码 $e \in [0, 2047]$ $+$ 位 `[51:0]` 共 `52` 位尾数 $f \in [0, 2^{52}-1]$，`文献结果` + `手工推导`）。站在齐次射影几何与硅片状态利用率的显微镜下审视，平直切空间浮点格式在单枚 $64$ 位字内同时付出了三重高昂的硬件代价：

1. **逾九千万亿个比特组合沦为无效 `NaN` 废硅**：将 `f64` 的全部 $2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616$ 个比特组合逐类清点：$e = f = 0$ 占去 `2` 个正负零（含重复编码的 `-0.0 = 0x8000000000000000`），$e = 0, f \neq 0$ 占去 $2(2^{52}-1)$ 个次正规数，$1 \le e \le 2046$ 占去 $4092 \times 2^{52}$ 个有限正规数；而当阶码取全一掩码 `e = 0x7FF`（$2047$）时，$f = 0$ 占去 `2` 个正负无穷态 `±Inf`（`0x7FF0000000000000` 与 `0xFFF0000000000000`），其余全部 $2^{52}-1 = 4{,}503{,}599{,}627{,}370{,}495$ 个非零尾数横跨正负两号 $s \in \{0, 1\}$ 竟整整烧掉了 $2(2^{52}-1) = 2^{53}-2 = 9{,}007{,}199{,}254{,}740{,}990 \approx 9.01 \times 10^{15}$ 个合法的晶体管比特状态去编码非代数异常值 `qNaN`/`sNaN`（连同 `±Inf` 与 `-0.0` 合计浪费 $2^{53}+1 = 9{,}007{,}199{,}254{,}740{,}993$ 个状态）；

2. **远场网格线性撕裂与单位增量吞噬**：在正规数区间 $r \in [2^k, 2^{k+1})$（$-1022 \le k \le 1023$）内，相邻可表实数间距按末位精度 $\operatorname{ULP}(r) = 2^{\lfloor\log_2 r\rfloor - 52} = 2^{k-52} \propto r$ 随距离线性撕裂（[§30.13.1](ch30-s13-cayley-klein-folded-resolution-space-f64.md#sec-ch30-13-1)）。当 $k = 36$（$r = 2^{36} = 68{,}719{,}476{,}736$）时，小数点以上占去 `36` 位、尚余 $52 - 36 = 16$ 位尾数精度，故 `(2^36 + 1.0) - 2^36 = 1.0` 仍能勉强保住单位步长；一旦越过 $k \ge 53$（$r \ge 2^{53} = 9{,}007{,}199{,}254{,}740{,}992$，$\operatorname{ULP}(r) \ge 2$），偶数舍入令 `2^k + 1.0` 当场坍缩回 `2^k`，对一切 $53 \le k \le 1023$ 恒有 `(2^k + 1.0) - 2^k = 0.0`；

3. **浮点加法对归约顺序的依赖**：浮点加法 $\oplus$ 破坏代数结合律 $(a \oplus b) \oplus c \neq a \oplus (b \oplus c)$——例如 $\bigl((-2^{53}) \oplus 2^{53}\bigr) \oplus 1.0 = 1.0 \neq 0.0 = (-2^{53}) \oplus \bigl(2^{53} \oplus 1.0\bigr)$——因此改变并行归约顺序可能改变结果：

$$
\begin{aligned}
2^{64} &\;=\; \underbrace{2}_{\pm 0.0} \;+\; \underbrace{\bigl(2^{53}-2\bigr)}_{\text{次正规数}} \;+\; \underbrace{4092 \cdot 2^{52}}_{\text{有限正规数}} \;+\; \underbrace{2}_{\pm\mathrm{Inf}} \;+\; \underbrace{\bigl(2^{53}-2\bigr)}_{\mathrm{NaN}\text{ 废态}}, \\
N_{\mathrm{NaN}} &\;=\; 2\bigl(2^{52} - 1\bigr) \;=\; 2^{53} - 2 \;=\; 9{,}007{,}199{,}254{,}740{,}990 \;\approx\; 9.01 \times 10^{15}, \\
\operatorname{ULP}(r) &\;=\; 2^{\lfloor\log_2 r\rfloor - 52} \;\propto\; r, \qquad (2^{36} + 1.0) - 2^{36} = 1.0 \quad\text{对比}\quad (2^k + 1.0) - 2^k = 0.0 \;\; (k \ge 53), \\
\bigl((-2^{53}) \oplus 2^{53}\bigr) \oplus 1.0 &\;=\; 1.0 \;\neq\; 0.0 \;=\; (-2^{53}) \oplus \bigl(2^{53} \oplus 1.0\bigr).
\end{aligned} \tag{38.20.1}
$$

反观将同一枚 $64$ 位硬件寄存器直接回归原生无符号整数字 `u64` 承载 `RFOG Octarcon-64`（[§39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md)、[§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md)），两套硅片利用范式的四维反差一目了然：

| 硬件评估维度 | 传统平直浮点 `IEEE 754 f64`（`1 + 11 + 52`） | `RFOG Octarcon-64` 原生整数寄存器（`native u64`） |
| :--- | :--- | :--- |
| **比特编码满载率与异常态** | 浪费 $2^{53}-2 \approx 9.01\times 10^{15}$ 个 `NaN`、`2` 个 `±Inf` 与 `1` 个 `-0.0` | **零废弃比特全编码**：位板／穿喉地址覆盖全部 $2^{64}$ 态，无穷远喉道 `[0:x:y:z]` 免除零闭合，零 `NaN`/`Inf` 硬件陷阱 |
| **远场分辨率与跨尺度寻址** | $\operatorname{ULP}(r) = 2^{\lfloor\log_2 r\rfloor - 52} \propto r$ 线性撕裂，$r \ge 2^{54}$ 吞噬一切单位增量；$2^{53}\le r<2^{54}$ 时可表数皆为偶数，$r+1$ 恰居两邻数正中，偶数舍入在 $4\mid r$ 时吞噬 `+1`，否则进成 `+2` | **$\mathbb{F}_{64}$ 折叠阻尼配十代穿喉变焦**：远场误差按 $r^{-2}$ 收敛入 $\frac{1}{8}$ 喉道槽，变焦地址横跨 $8\times 64^{10} = 2^{63}$ 个凸面片 |
| **代数结合律与无根号精确性** | $(a\oplus b)\oplus c \neq a\oplus(b\oplus c)$，$\sqrt{2},\pi,\ln$ 引入不可逆截断漂移 | **严格结合与零截断整数闭合**：位代数 $\mathbb{F}_2^{64}$ 与模环 $\mathbb{Z}/2^{64}\mathbb{Z}$ 严格结合，二次贝尔元平方恒为 $8$，`i16×i16→i64` 零溢出 |
| **算术操作** | 浮点运算按选定的舍入模式舍入 | 模型使用掩码、移位、置位计数和整数算术 |

在逐一解剖 `u64` 的四种原生硬件工作模式之前，我们先在本版锁文件解析出的提交下，确立锚定八分球半步三射线四分之一余量、二次扩域贝尔平方恒八、自对偶腰环二阶射流与三阶幂零律、赫维茨十二晶核模方及优先级 FRACTRAN 可执行步进等价、单拍确定性与停机幂等稳定的八条严格零公理定理（`declarations[<gid>].axioms = []`，统一佩戴蓝色 **`LEAN ✓ · 无公理`** 徽章）：

::: {.theorem #thm-ch38-u64-octarcon-omega-axiom-free-anchors title="零公理正交三射线四分之一余量与二次贝尔平方恒八、自对偶二阶射流与三阶幂零、赫维茨晶核模方及 FRACTRAN 步进等价、确定性与停机稳定定理组" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter,D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable"}
在 `OmegaMath` 零公理巴格曼—格拉姆几何、二次扩域、二阶有理射流微积分、赫维茨晶格与优先级 FRACTRAN 自动机模块中，以下四组八项无公理命题（`axioms = []`）严格成立：

1. **正交半步三射线四分之一格拉姆余量与二次扩域贝尔元平方恒八**（[`orthogonal_triad_excess_quarter`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter)、[`sqrt_two_bell`](lean:D5/S3/Quantum/AURICOmega/OmegaQuadraticAndSchur.sqrt_two_bell)）：在 `IntRatio.Equivalent` 下，基准整四元数三元组 $\mathbf{1} = (1,0,0,0)$、$p_{\mathrm{Half}} = (1,1,0,0)$ 与 $q_{\mathrm{Half}} = (1,0,1,0)$ 满足 $\operatorname{detGram3}(\mathbf{1}, p_{\mathrm{Half}}, q_{\mathrm{Half}}) \approx \frac{1}{4}$；在 `QSqrt2.scalarRing.eqv` 下，典范贝尔元 `QSqrt2.bell` 满足 $\operatorname{square}(\mathrm{QSqrt2.bell}) \approx 8$；

2. **自对偶腰点二阶有理保真射流与一阶步元三阶严格幂零律**（[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)、[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)）：在 `Jet2.Equivalent` 下，自对偶点 `IntRatio.one`（$x_0 = 1$）处的二阶保真射流满足 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$，且一阶无穷小生成元 `Jet2.var` 满足 $(\mathrm{var} \cdot \mathrm{var}) \cdot \mathrm{var} \approx \mathrm{Jet2.zero}$（$\eta^3 \equiv 0$）；

3. **赫维茨十二射影晶核加倍整坐标模方恒等于四**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)）：对 `Hurwitz.Core` 的每一枚射影核心代表元 `u`（含 $4$ 枚坐标轴单位元与 $8$ 枚八卦限体对角旋量代表元），其加倍整四元数坐标恒满足 `u.doubled.normSq = 2 * 2 = 4`；

4. **优先级 FRACTRAN 可执行步进充要等价、单拍确定性与停机延步幂等稳定**（[`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff)、[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任意有限程序 `prog : Fractran.Program` 与自然数 `n, m, m₁, m₂, k, extra : Nat`，恒有 `(Fractran.step prog n = .some m) ↔ Fractran.Step prog n m`；若 `Fractran.Step prog n m₁` 且 `Fractran.Step prog n m₂` 则 `m₁ = m₂`；且一旦 `Fractran.Halts prog (Fractran.run prog k n)` 成立，则 `Fractran.run prog (k + extra) n = Fractran.run prog k n`。
:::

::: proof
第 1、2 款在纯整数环与 `IntRatio.Equivalent`、`QSqrt2.scalarRing.eqv`、`Jet2.Equivalent` 交叉相乘等价关系下直接作有限算术归约，核验模方积 $1\cdot 2\cdot 2 = 4$ 上的三阶格拉姆行列式余量 $\frac{1}{4}$、$(2\sqrt{2})^2 \approx 8$、$(1 + (1+\eta)^2)^{-1} \equiv \frac{1}{2} - \frac{1}{2}\eta + \frac{1}{4}\eta^2 \pmod{\eta^3}$ 与 $\eta^3 \equiv 0$。

第 3、4 款对 `Hurwitz.Core` 的十二枚构造子直接核验 $2^2 + 0 + 0 + 0 = 4$ 与 $1^2 + (\pm 1)^2 + (\pm 1)^2 + (\pm 1)^2 = 4$，并对有序分数表按首条无余数整除规则作结构归纳消去分支歧义，再对附加步数 `extra` 作自然数归纳证得停机不动点稳定。完整证明由 Lean 内核检查。
:::

---

## 38.20.2 单枚 u64 寄存器的四种原生硬件模式：两种双射、两种带冗余（Mode A–Mode D） {#sec-ch38-20-2}

为严格锚定单比特异或—泡利对合、对角捏合位掩码、双覆叠穿喉奇偶位与单卡不连续禁律、四分深度整数界、六素数并行整除器与四元齐次旋量免除零闭合，我们将本版锁文件解析出的提交下十三条通用验证定理汇入第二座基石定理框（统一佩戴绿色 **`LEAN ✓`** 徽章）：

::: {.theorem #thm-ch38-u64-bitboard-swar-spinor-anchors title="泡利外尔对合与捏合勾股幂等、双覆叠翻叶与四分深度及单卡不连续、素数账本与物理整除商余机及 FRACTRAN 保正性、单位四元数同构与凯莱对径闭合定理组" lean="D5/S3/Quantum/FiniteDimensional.qubit_weyl_star,D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift,D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound,D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous,D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes,D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals,D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_positive,D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure"}
在本版锁文件解析出的提交所钉冻结声明集中，以下四组共十三项命题严格成立：

1. **单比特泡利—外尔星代数五恒等式、捏合投影希尔伯特—施密特勾股分解、舍弃相干质量与有限记录捏合幂等律**（[`qubit_weyl_star`](lean:D5/S3/Quantum/FiniteDimensional.qubit_weyl_star)、[`pinching_hilbert_schmidt_pythagorean`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)）：在 $\mathrm{QubitMatrix} = M_2(\mathbb{C})$ 中，生成元 $\operatorname{qubitX}, \operatorname{qubitZ}$ 同时满足 $\operatorname{qubitZ}\cdot\operatorname{qubitX} = -(\operatorname{qubitX}\cdot\operatorname{qubitZ})$、$\operatorname{star}(\operatorname{qubitX}) = \operatorname{qubitX}$、$\operatorname{star}(\operatorname{qubitZ}) = \operatorname{qubitZ}$ 及 $\operatorname{qubitX}^2 = \operatorname{qubitZ}^2 = 1$；任意 $\rho \in \mathrm{QubitMatrix}$ 满足 $\langle\rho,\rho\rangle_{\mathrm{HS}} = \langle\operatorname{pinching}(\rho),\operatorname{pinching}(\rho)\rangle_{\mathrm{HS}} + \langle\rho - \operatorname{pinching}(\rho),\rho - \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}}$ 且 $\langle\rho - \operatorname{pinching}(\rho),\rho - \operatorname{pinching}(\rho)\rangle_{\mathrm{HS}} = \lvert\rho_{01}\rvert^2 + \lvert\rho_{10}\rvert^2$；且有限指标集 $n, \kappa$ 上满足 `IsRecordMeasurement P` 的投影族 $P : \kappa \to M_n(\mathbb{C})$ 恒满足 $\operatorname{unreadState}(P) \circ \operatorname{unreadState}(P) = \operatorname{unreadState}(P)$；

2. **圆周双覆叠 $360^\circ$ 对跖翻叶提升、四分深度整数幂界可靠性与单卡实解码器处处不连续禁律**（[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)、[`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound)、[`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous)）：单位圆平方双覆叠 $z \mapsto z^2$ 不存在连续全局截面，每条底路径 `basePath : C(I, Circle)` 自相容初值具有唯一连续提升，且整圈闭路 `fullTurn` 自 $+1$ 的典范提升终点必为 $-1$；对自然数 `c, d, p, q, N : Nat`，若 $0 < d$、$0 < p$ 且 $\operatorname{quarterDepth}(c, d, p, q) \le N$，则严格成立整数不等式 $c\cdot q < (d\cdot p)\cdot 4^{N+1}$；而对任意有理圆壳参数 $N \in \mathbb{Q}_{>0}$，尽管实右逆解码器存在（$\exists f : \mathbb{R} \to \mathbb{R},\, \mathrm{Decodes}\;N\;f$），任意单卡解码器 $f$ 在圆壳上每一处有理点 $(a, b) \in \mathbb{Q}^2$（$a^2 + b^2 = N$）处均非壳内连续；

3. **自由交换素数幺半群、带号素数账本双射、物理整除商余机正确性与 FRACTRAN 正态保持**（[`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes)、[`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals)、[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`fractran_positive`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_positive)）：正自然数乘法同构于 `Nat.Primes` 上的自由交换幺半群且满足 $\mathrm{factorization}(mn, p) = \mathrm{factorization}(m, p) + \mathrm{factorization}(n, p)$；有限支撑映射 `primeExponentEquivPositiveRational : (Nat.Primes →₀ Int) ≃+ Additive NNRatˣ` 为群同构；对任意字宽 $w \in \mathbb{N}$ 及满足 $m < 2^w,\; 0 < d < 2^w$ 的自然数 $m, d$，物理整除机器经 $\mathrm{divPositiveRunTime}(w) = 2(w+1) + 3 + w(6(w+1)+10) + 1$ 步精确到达 `divDoneCfg`，输出 $(w+1)$ 位 $d$、余数 `m % d` 与 $w$ 位商 `m / d`；且对任意有限程序 `prog : Fractran.Program`、步数 $k \in \mathbb{N}$ 与正初态 $0 < n$，恒有 $0 < \operatorname{Fractran.run}(\mathrm{prog}, k, n)$；

4. **特征秩五完备三元比较单位四元数同构与射影极点 `[p:0]` 无除零凯莱对径闭合**（[`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv)、[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）：满足非交换、链连通、触零、`HasFeatureRank 5` 与 `ReadingComplete` 的三元比较结构 $M$ 对任一基点 $o \in M$ 存在满足 $u(o) = 1$ 并保持迁移 `tri` 与读数 `kappa` 的双射 $u : M \simeq \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$；且对任意非零整数 $p \neq 0$，在 `IntRatio.Equivalent` 下无需任何除法特例即恒有 $\kappa(p,0) \approx 0$、$\operatorname{spread}(p,0) \approx 1$、$\operatorname{cayleyX}(p,0) \approx -1$ 与 $\operatorname{cayleyY}(p,0) \approx 0$。
:::

::: proof
第 1 款对 `Fin 2` 指标穷举核验 $2\times 2$ 泡利矩阵乘法与伴随，结合对角与零对角余项在希尔伯特—施密特内积下的正交性及正交投影族 $P_\kappa P_{\kappa'} = \delta_{\kappa\kappa'}P_\kappa$ 证出；第 2 款由半角指数提升 $\operatorname{Circle.exp}(\pi t)$、`quarterDepth` 递归深度归纳及稠密有理圆点绕数跳变导出。

第 3 款由算术基本定理在有限支集整数函数与 `NNRatˣ` 间的互逆性、带余长除循环不变量及正有理规则归纳保正证得；第 4 款由秩五闭连通非交换子群满射与 $q = 0$ 处整数多项式直接求值给出。完整证明由 Lean 内核检查。
:::

立足于上述形式化基石，同一枚 $64$ 位通用整数寄存器 `w : u64`（比特位编号 `[63:0]`）无需外挂任何浮点协处理器，即可通过四组原生位域布局编码 `Octarcon-64` 与 $\mathbb{F}_{64}$ 的全部核心运算（`MODEL` + `手工推导`）。模式 A 与模式 B 是双射，$2^{64}$ 个字各表示一个不同的对象。模式 C 的六个守卫比特在每个合法存储态中为 $0$（新状态的守卫位一旦置位，就表示某条通道的指数超过了 $511$，见式（38.20.4）后的说明），真正承载信息的是 $4 + 6 \times 9 = 58$ 个比特，共 $2^{58}$ 个态。模式 D 记录射影旋量，成比例的非零字表示同一条射线，全零字不表示任何射线：

1. **模式 A（`OmegaMask64`：$8 \times 8 = 64$ 比特世界算符位板）**：将 $8 \times 8 = 64$ 格世界算符／射影密度矩阵（[§30.12](ch30-s12-quantum-spacetime-prototile-and-attention-operator.md)、[§38.19](ch38-s19-observer-relative-time-rational-entropy-and-dual-relativity.md)、[§39.13](ch39-s43-world-operator-complementarity-and-quantum-gravity-closure.md)）的行列指标 $(i, j) \in \{0,\dots,7\}^2$ 双射至比特位 $b = 8i + j \in \{0,\dots,63\}$（异或—泡利刀片底层对应 [`qubit_weyl_star`](lean:D5/S3/Quantum/FiniteDimensional.qubit_weyl_star)，见[铸器与圣殿](ch25-rewriting-and-xor.md)）。主对角线 $i = j$ 恰好占据步长为 $9$ 的八个比特位 $\{0, 9, 18, 27, 36, 45, 54, 63\}$，合成引力记忆核常量掩码 `GR_DIAG_MASK = 0x8040201008040201`（`POPCNT = 8`，精确占比 $\frac{8}{64} = \frac{1}{8}$），其按位反码 `QM_COH_MASK = ~GR_DIAG_MASK = 0x7FBFDFEFF7FBFDFE`（`POPCNT = 56`，精确占比 $\frac{56}{64} = \frac{7}{8}$）一字不差地覆盖全部 $56$ 条跨卦限相干桥。于是：$\eta = 1$ 完全注意力塌缩简化为 按位与操作 `w_pinch = w & 0x8040201008040201`（天然满足硬件幂等律 `(w & M) & M == w & M`，直通 [`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)）；活跃副对角相干与对角记忆计数简化为 取掩码后的置位计数 `popcnt64(w & QM_COH_MASK)`；而 $8 \times 8$ 位矩阵转置 `transpose64(w)`（厄米对称校验 $W^\top = W$）则由三步无分支 $\Delta$-交换（位移 `7, 14, 28` 依次对调行列指标二进制位 $i_0\leftrightarrow j_0,\; i_1\leftrightarrow j_1,\; i_2\leftrightarrow j_2$，`文献结果` + `手工推导`）在寄存器内零内存访问完成：

$$
\begin{aligned}
\mathtt{GR\_DIAG\_MASK} &\;=\; \sum_{i=0}^{7} 2^{9i} \;=\; \mathtt{0x8040201008040201}, \qquad \mathtt{QM\_COH\_MASK} \;=\; \mathtt{0x7FBFDFEFF7FBFDFE}, \\
w_{\mathrm{pinch}} &\;=\; w \mathbin{\&} \mathtt{GR\_DIAG\_MASK}, \qquad c_{\mathrm{coh}}(w) \;=\; \operatorname{popcnt64}(w \mathbin{\&} \mathtt{QM\_COH\_MASK}), \\
t_k &\;=\; \bigl(w_{k-1} \oplus (w_{k-1} \gg s_k)\bigr) \mathbin{\&} M_k, \qquad w_k \;=\; w_{k-1} \oplus t_k \oplus (t_k \ll s_k) \quad (k = 1, 2, 3),
\end{aligned} \tag{38.20.2}
$$

其中 $(s_1, M_1) = (7, \mathtt{0x00AA00AA00AA00AA})$、$(s_2, M_2) = (14, \mathtt{0x0000CCCC0000CCCC})$、$(s_3, M_3) = (28, \mathtt{0x00000000F0F0F0F0})$。三步已是最少：转置须把矩阵元 $(i, j)$ 移动 $7(j-i)$ 位，共 $15$ 种移动量，而两次 $\Delta$-交换无论位移与掩码怎样选，至多给出 $3^2 = 9$ 种。同理，用 $k$ 次 $\Delta$-交换（同一次交换的各对格子互不重叠）转置任意 $S \times S$ 位矩阵时，必有 $2S-1 \le 3^k$（[`delta_swap_transpose_lower_bounds`](lean:D5/S3/Combinatorics/Permutations/DeltaSwapTranspose.delta_swap_transpose_lower_bounds)，`LEAN ✓`）；$S = 8$ 时即 $k \ge 3$。一般的 $S \times S$ 位矩阵（$S \ge 2$）转置时，每条反对角线首尾颠倒；若每次交换的两格都在同一条反对角线上，最少次数恰为 $\lceil\log_2 S\rceil$。下界来自两端的格子：在 $h+1$ 格的反对角线上，它们只能用不超过 $h$ 格的步长走完 $h$ 格，所以步长从小到大累加时，只要已有的和 $\sigma$ 小于 $S-1$，下一步就不能超过 $\sigma+1$（否则 $h=\sigma+1$ 的那条反对角线走不完），$k$ 步之和便至多凑到 $2^k-1$，而它必须达到 $S-1$，即 $S \le 2^k$（同一定理的第二部分，`LEAN ✓`）；取位移 $2^a(S-1)$（$0 \le a < \lceil\log_2 S\rceil$）即可达到，见 Knuth（2011，§7.1.3）的 2008 年草稿（Pre-Fascicle 1A），该稿将此归于 R. W. Gosper，1985（`文献结果，未在本书形式化`）。不要求两格同在一条反对角线上、位移任取时（同一次交换的各对格子仍互不重叠），对 $2 \le S \le 32$ 最少次数仍恰为 $\lceil\log_2 S\rceil$：$k$ 次交换至多给出 $3^k$ 种移动量，转置却需要 $2S-1$ 种，这已排除 $S = 2,3,4,6,7,8,15,16$ 时少用一次的可能；其余的 $S$ 由计算机穷举少用一次时能凑齐全部移动量 $(j-i)(S-1)$ 的所有位移组、次序与掩码，均无解（`NUM`）。$S \ge 33$ 的情形本书未作判定。

2. **模式 B（`KleinAddr64`：`4` 比特拓扑头 $+$ `10 × 6` 比特穿喉世代 $= 64$ 比特）**：任何闭合球壳都不能靠单张无符号连续实图卡无撕裂解码：把整张球面连续写成两个实坐标 $f(x)$，必有一对对径点读数相同（[`exists_eq_neg_of_le_two`](lean:D5/S3/Topology/LowDimensionalBorsukUlam.exists_eq_neg_of_le_two)）。圆周上另有两例：由单个四次相位读数还原有理圆壳点另一相位分量的解码器在每个读数处都不连续（[`inverse_discontinuous`](lean:D5/S3/Geometry/WrappedGyroscope/SingleCalibrationShell.inverse_discontinuous)），圆周的平方映射没有连续的整体截面（[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)）。`KleinAddr64` 将最高四位 `[63:60]`（`HEADER4_MASK = 0xF000000000000000`）划为拓扑头：最高位 `[63]`（`0x8000000000000000`）记录克莱因喉道 $360^\circ / 720^\circ$ 莫比乌斯旋量叶奇偶号 $\chi_{\mathrm{spin}} \in \{0, 1\}$，`[62:60]` 记录八卦限符号 $(\operatorname{sgn} x, \operatorname{sgn} y, \operatorname{sgn} z) \in \{0,\dots,7\}$；低六十位 `[59:0]`（`PAYLOAD60_MASK = 0x0FFFFFFFFFFFFFFF`）无缝排布 **$10$ 代 Base-64 穿喉地址** $g_0, \dots, g_9 \in \{0,\dots,63\}$（每代 `6` 比特对应 $L_{\max} = 3$ 三层四叉细分：两比特对 `00` 编码倒置中心鱼眼胞，非零对 `01, 10, 11` 编码三枚顶角子胞；在每代重整标架内，首层二者依次有 $\det\mathbf{G}_3 = \frac{1}{2}$ 与 $\det\mathbf{G}_3 = \frac{1}{4}$，更深各层的值随顶点模方而变，例如 `00` 接 `00` 得 $\frac{2}{27}$；逐层成立的是整标架行列式：因 $\det[\mathbf u+\mathbf v,\mathbf v+\mathbf w,\mathbf w+\mathbf u]=2\det[\mathbf u,\mathbf v,\mathbf w]$ 而 $\det[\mathbf u,\mathbf u+\mathbf v,\mathbf w+\mathbf u]=\det[\mathbf u,\mathbf v,\mathbf w]$，`00` 步使 $\lvert\det\mathbf U\rvert$ 加倍，顶角步使它不变（`手工推导`），[§39.9](ch39-s39-positivity-as-convexity-and-base64-klein-synthesis.md)）。单枚 `u64` 字由此在每一旋量叶上精确寻址 $8 \times 64^{10} = 2^{63} \approx 9.22 \times 10^{18}$ 块严格外凸圆弧面片（含旋量叶共 $2 \times 2^{63} = 2^{64}$ 态，整卦限与其面片平均立体角之比为 $4^{30} = 2^{60} \approx 1.15 \times 10^{18}$，逾 $18$ 个数量级；各片大小并不相等，平均约 $1.36\times 10^{-18}$ 球面度，而每层都保留顶点 $\mathbf e_1$ 的一片以 $\mathbf e_1,\,30\mathbf e_1+\mathbf e_2,\,30\mathbf e_1+\mathbf e_3$ 为顶点方向，仍占约 $5.55\times 10^{-4}$ 球面度）！执行一次 `L = 3 ↦ L' = 0` 克莱因穿喉变焦 `aluKleinZoomStep(w, leaf6)` 仅需翻转位 `63` 并将 `[59:0]` 左移 `6` 位填入新叶；而统计全部 $30$ 层四叉树中落入中心鱼眼胞 `00` 的层数 $n_0(w)$（给出鱼眼幂次因子 $4^{n_0(w)}$ 并确定 [`quarterDepth_integer_sound`](lean:D5/S3/Quantum/AURICOmega/OmegaArithmeticHorizon.quarterDepth_integer_sound) 在 $N = n_0(w)$ 处的四分深度上界 $4^{n_0(w)+1}$）使用无循环的位运算表达式：

$$
\begin{aligned}
\operatorname{aluKleinZoomStep}(w, \ell_6) &\;:=\; \bigl((w \oplus \mathtt{0x8000000000000000}) \mathbin{\&} \mathtt{0xF000000000000000}\bigr) \\
&\qquad\mathbin{\big|} \bigl(((w \ll 6) \mathbin{\vert} (\ell_6 \mathbin{\&} \mathtt{0x3F})) \mathbin{\&} \mathtt{0x0FFFFFFFFFFFFFFF}\bigr), \\
n_0(w) &\;=\; 30 \;-\; \operatorname{popcnt64}\!\Bigl(\bigl((p \mathbin{\vert} (p \gg 1)) \mathbin{\&} \mathtt{0x0555555555555555}\bigr)\Bigr) \qquad (p := w \mathbin{\&} \mathtt{0x0FFFFFFFFFFFFFFF}).
\end{aligned} \tag{38.20.3}
$$

3. **模式 C（`PrimeSWAR64`：`4` 比特头 $+$ `6 × 10` 比特六素数 SWAR 整除通道 $= 64$ 比特）**：将 `[63:60]` 保留为共享 `4` 比特拓扑头，将低六十位 `[59:0]` 均分为 **$6$ 条 `10` 比特寄存器内并行（SWAR）通道**，一一映射 $L_{\max} = 3$ 连续六素数基 $\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$（素数阶乘 $M_6 = 30{,}030$，锚定于 [`pnat_free_comm_monoid_on_primes`](lean:D5/S3/Factorization/FreeCommMonoid.pnat_free_comm_monoid_on_primes) 与 [`signed_prime_ledger_equiv_positive_rationals`](lean:D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals)，[§31.8](ch31-s08-primorial-cascade-vernier-resolution-and-finite-register-cap.md)）。第 $m \in \{0,\dots,5\}$ 条通道 `[10m+9 : 10m]` 以低九位 `[10m+8 : 10m]`（总值掩码 `PRIME_VALUE_MASK = 0x07FDFF7FDFF7FDFF`）存储无符号素指数 $e_m \in [0, 511]$，最高位 `10m+9`（比特位 `9, 19, 29, 39, 49, 59`，总守卫掩码 `PRIME_GUARD_MASK = 0x0802008020080200`）设为**`1` 比特借位隔离守卫位**。仅凭单枚 `u64` 字，它便能零误差精确编码 $512^6 = 2^{54}$ 个平滑整数 $2^{e_0}3^{e_1}5^{e_2}7^{e_3}11^{e_4}13^{e_5}$（$0 \le e_m \le 511$），其中最大者为 $30{,}030^{511} = (2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13)^{511} > 10^{2288}$（近 **$2{,}300$ 位十进制大整数**！）。更精妙的是，测试有理分式 $Q = A/B$ 的分母整除条件 $B \mid N \iff \forall m,\, e_m \ge d_m$ 可直接用指数比较判断（对照 [`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`fractran_step_iff`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff) 与 [`fractran_positive`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_positive)）：先置位守卫掩码令每条通道抬升为 $512 + e_m \in [512, 1023]$，再减去 $d_m \in [0, 511]$ 得差值 $512 + e_m - d_m \in [1, 1023] > 0$——**借位永远不会穿透相邻素数通道**，且六个守卫位保持全 `1` 当且仅当六颗素数同步整除：

$$
\begin{aligned}
\mathtt{diff} &\;:=\; \bigl((\mathtt{state} \mathbin{\&} \mathtt{0x07FDFF7FDFF7FDFF}) \mathbin{\vert} \mathtt{0x0802008020080200}\bigr) \;-\; (\mathtt{denom} \mathbin{\&} \mathtt{0x07FDFF7FDFF7FDFF}), \\
\mathtt{hit} &\;\Longleftrightarrow\; (\mathtt{diff} \mathbin{\&} \mathtt{0x0802008020080200}) \;==\; \mathtt{0x0802008020080200}, \\
\mathtt{state}' &\;=\; \begin{cases} (\mathtt{state} \mathbin{\&} \mathtt{0xF000000000000000}) \mathbin{\vert} \bigl((\mathtt{diff} \mathbin{\&} \mathtt{0x07FDFF7FDFF7FDFF}) + (\mathtt{numer} \mathbin{\&} \mathtt{0x07FDFF7FDFF7FDFF})\bigr), & \mathtt{hit} = \mathrm{true}, \\ \mathtt{state}, & \mathtt{hit} = \mathrm{false} \end{cases}
\end{aligned} \tag{38.20.4}
$$

命中时，加法的两个加数在每条通道内都是 9 比特数，和至多 $1022 < 1024$，所以绝不会向相邻通道进位；加法和与 `0x0802008020080200` 按位与为零，**当且仅当**六条通道都满足 $e_m - d_m + a_m \le 511$，此时新字恰好编码 $N \cdot A/B$。式（38.20.4）本身不含这项核对，须在每次命中后另做：$N = 2^{511}$ 乘以 $2$ 得到低六十位 `0x200`，守卫位已经置位，若继续运行，下一拍的数值掩码会把它读成 $N = 1$。只要各分式既约、分子分母只含这六个素数且指数都不超过 $511$，从守卫位全为零的初态出发，在新状态的守卫位首次置位之前，逐拍结果都与 FRACTRAN 的精确整数运算一致（`手工推导`）；用空闲高位作无符号比较与溢出指示的方法见 Lamport（1975，第 472–473 页；`文献结果，未在本书形式化`）。

4. **模式 D（`Spinor64`：`4 × i16 = 64` 比特齐次整旋量字，乘积在 `i64` 中累加）**：将四元齐次射影旋量 $[w : x : y : z] \in \mathbb{Z}^4 \setminus \{\mathbf{0}\}$（锚定于 [`exists_unitQuaternion_equiv`](lean:D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv) 与 [`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）打包为四条有符号补码 `i16` 通道（`[63:48] w`、`[47:32] x`、`[31:16] y`、`[15:0] z`，取值 $[-32768, 32767]$）。由于任意两枚 `i16` 分量乘积的绝对值至多为 $(-32768)^2 = 2^{30} = 1{,}073{,}741{,}824$，内积 $\langle a, p\rangle$、模方 $\lVert a\rVert^2$ 以及 [§39.12](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md) 免除零中央凹旋子联络 $p \ominus_{\mathcal{Q}} a := \overline{a}\cdot p$ 的任意四项双线性整分量都在有符号 `64` 位整数累加器（标量 `i64` 乘加或 `i16 → i64` 扩宽向量指令如 ARM SVE `SDOT Zda.D, Zn.H, Zm.H`）内保有 **`30` 个未用幅值比特（位 `[62:33]`，距上限 $2^{63}-1$ 留有近 $2^{31}$ 倍安全裕量）**，所以这些分量从头到尾都不会溢出：

$$
\begin{aligned}
\mathtt{Spinor64}(w, x, y, z) &\;=\; [w_{16} : x_{16} : y_{16} : z_{16}], \qquad (\overline{a}\cdot p)_w \;=\; a_w p_w + a_x p_x + a_y p_y + a_z p_z, \\
(\overline{a}\cdot p)_x &\;=\; a_w p_x - a_x p_w - a_y p_z + a_z p_y, \qquad (\overline{a}\cdot p)_y \;=\; a_w p_y + a_x p_z - a_y p_w - a_z p_x, \\
(\overline{a}\cdot p)_z &\;=\; a_w p_z - a_x p_y + a_y p_x - a_z p_w, \qquad \Bigl\lvert \sum_{k=1}^{4} \pm u_k v_{\pi(k)} \Bigr\rvert \;\le\; 4 \times 2^{30} \;=\; 2^{32} \;\ll\; 2^{63} - 1.
\end{aligned} \tag{38.20.5}
$$

保真读数 $\kappa = \langle a, p\rangle^2 / (\lVert a\rVert^2\lVert p\rVert^2)$ 的分子与分母则另需位宽：两者都不超过 $2^{64}$，只有当 $a = p$ 且四个分量全为 $-32768$ 时才等于 $2^{64}$，须用 `128` 位乘积；其余情形两者都小于 $2^{64}$，无符号 `u64` 即可容纳，把分量限于 $[-32767, 32767]$ 便足以保证这一点（`手工推导`）。

把乘积 $\overline{a}\cdot p$ 写回 `Spinor64` 又是另一回事。取 $a = (200, 1, 0, 0)$、$p = (1, 200, 0, 0)$，两者都是合法的 `i16` 字，乘积却是 $\overline{a}\cdot p = (400, 39999, 0, 0)$；两个非零分量互素，而 $39999 > 32767$，所以没有任何 `Spinor64` 字能表示这条射线。写回之前须扩宽通道，约去公因子后恰好装得下时才能省去这一步。把通道加宽到任何固定字长也得不到封闭的字集：对这一乘法封闭又含有 $(2, 1, 0, 0)$ 的射线集合必含它的一切正整数次幂，而高斯整数 $2+i$ 的各次幂两两不成比例，给出无穷多条射线（`手工推导`）。

四种模式都使用 64 位整数。克莱因地址和素数账本各有自己的载荷位域，共用 `[63:60]` 的旋量叶奇偶与卦限头。实测延迟取决于处理器和生成的指令。

我们将单枚 `u64` 寄存器的四种位域切分、核心十六进制掩码、字运算和编码不变量汇总于下表：

| 寄存器模式与代号 | 高位域切分 | 低位载荷切分 | 核心十六进制硬件掩码 | 字运算 | 承载的几何与物理不变量 |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **模式 A：`OmegaMask64`** | `[63:56]` 第 $7$ 行（位 `63` 为 $\rho_{77}$） | `[55:0]` 第 $6\dots 0$ 行（共 $8\times 8$ 位） | 对角 `0x8040201008040201`；相干 `0x7FBFDFEFF7FBFDFE` | 掩码、置位计数和三次交换 | `64 = 56 + 8` 世界算符位板、幂等捏合与对合转置 |
| **模式 B：`KleinAddr64`** | `[63]` 旋量奇偶；`[62:60]` 卦限号 | `[59:0]` $10 \times 6$ 位穿喉世代 $g_0\dots g_9$ | 头 `0xF000000000000000`；偶位 `0x0555555555555555` | 翻转头位、载荷移位和带掩码的置位计数 | $8\times 64^{10} = 2^{63}$ 凸面片、$720^\circ$ 闭环与四分深度 $4^{n_0}$ |
| **模式 C：`PrimeSWAR64`** | `[63:60]` 共享拓扑头 | `[59:0]` $6 \times (1\text{ 守卫} + 9\text{ 指数})$ | 守卫 `0x0802008020080200`；数值 `0x07FDFF7FDFF7FDFF` | 守卫减法、比较和条件加法 | $\mathcal{P}_3 = \{2\dots 13\}$ 零串扰并行整除，$2^{54}$ 个平滑整数，最大者 $30{,}030^{511} > 10^{2288}$ |
| **模式 D：`Spinor64`** | `[63:48] w`、`[47:32] x`（`2×i16`） | `[31:16] y`、`[15:0] z`（`2×i16`） | 单通道 `0xFFFF`（有符号补码扩展至 `i64`） | 每个输出分量使用四个有符号通道乘积 | 齐次旋量 $[w:x:y:z]$ 免除零联络 $\overline{a}\cdot p$，部分和 $\le 2^{32} \ll 2^{63}-1$ |

---

## 38.20.3 四模式硬件架构形式定义、Octarcon-64 逐比特对账、认识论边界与节末交棒 {#sec-ch38-20-3}

我们将 `Octarcon-64` 四模式原生 `u64` 指令集架构定格为显式模型定义，并在具体十六进制字上逐比特复核全部四套模式与 `f64` 对比读数：

::: {.definition #def-ch38-octarcon64-four-mode-u64-isa title="Octarcon-64 四模式原生 u64 寄存器与 ALU 架构（MODEL）"}
在母公理 $\mathrm{AXIOM}\text{-}\Omega$、折叠分辨率空间 $\mathbb{F}_{64}$ 与无无穷有理数学 $\mathbf{Math}_\Omega$ 下，定义 **`Octarcon-64` 四模式原生 `u64` 硬件架构**（标定为 **`MODEL`**）为单字宽位向量空间 $\mathbb{W}_{64} := \{0, 1\}^{64} \cong \mathbb{Z}/2^{64}\mathbb{Z}$ 上的四视图无浮点算术逻辑体系 $\mathfrak{H}_{64} = (\mathbb{W}_{64}, \mathsf{Mode}_A, \mathsf{Mode}_B, \mathsf{Mode}_C, \mathsf{Mode}_D)$：

1. **世界算符位板视图 $\mathsf{Mode}_A$（`OmegaMask64`）**：以双射 $(i, j) \mapsto 8i + j$ 将 $8 \times 8$ 算符支集编码入 $\mathbb{W}_{64}$，由正交掩码对 $(\mathtt{GR\_DIAG\_MASK}, \mathtt{QM\_COH\_MASK})$ 执行幂等掩码捏合、纯度／熵支集 `POPCNT` 计数及三步 $\Delta$-交换转置（式 38.20.2）；

2. **克莱因穿喉十代地址视图 $\mathsf{Mode}_B$（`KleinAddr64`）**：以 `[63]` 承载双覆叠旋量叶奇偶、`[62:60]` 承载卦限符号、`[59:0]` 承载十代 Base-64 球面四叉树地址，由无分支移位异或实现 `L = 3 ↦ L' = 0` 穿喉变焦与 $30$ 层鱼眼计数 $n_0(w)$（式 38.20.3）；

3. **六素数并行整除视图 $\mathsf{Mode}_C$（`PrimeSWAR64`）**：在 `[59:0]` 内并置 $\mathcal{P}_3 = \{2, 3, 5, 7, 11, 13\}$ 的六条 `1 + 9` 比特守卫指数通道，借单次 `u64` 减法与守卫掩码比对同步判定六素数整除并更新有理分式步进（式 38.20.4）；

4. **齐次旋量视图 $\mathsf{Mode}_D$（`Spinor64`）**：将齐次整旋量 $[w : x : y : z]$ 紧致打包为 `4 × i16` 补码字，在 `i64` 累加器内以严格上界 $4 \times 2^{30} = 2^{32} \ll 2^{63}-1$ 零溢出、零除零地执行单次内积与共轭联络 $\overline{a}\cdot p$（式 38.20.5），所得四个分量留在 `i64` 中，约去公因子后落入 `i16` 范围时才写回 `Spinor64`；

5. **共享拓扑头原位多视图状态帧**：四枚原生 `u64` 字 $(w_{\mathrm{mask}}, w_{\mathrm{klein}}, w_{\mathrm{prime}}, w_{\mathrm{spinor}}) \in \mathbb{W}_{64}^4$（仅占 `32` 字节，半条 `64` 字节高速缓存行）即可零浮点完整封装一粒 `Octarcon-64` 原胞的算符支集、十代穿喉地址、六素数光滑账本与齐次旋量姿态，且 $w_{\mathrm{klein}} \mathbin{\&} \mathtt{HEADER4\_MASK} = w_{\mathrm{prime}} \mathbin{\&} \mathtt{HEADER4\_MASK}$ 锁死旋量叶与卦限一致性。此式约束同一帧内的两字，更新时须主动维持：式（38.20.3）每次变焦翻转位 `63`，式（38.20.4）不动头位。因此两字从等头出发、各自运行时，卦限三位始终相等，旋量叶位则当且仅当变焦次数为偶数时相等；若每次变焦都把 $w_{\mathrm{prime}}$ 同时异或 `0x8000000000000000`，等式便逐拍成立（`手工推导`）。
:::

::: {.example #ex-ch38-u64-bitboard-klein-primeswar-spinor-audit title="定量核验：Octarcon-64 四模式十六进制逐比特测试向量与 IEEE 754 f64 吞噬对照"}
我们用精确十六进制与二进制整数算术逐位复核 `Octarcon-64` 的四组核心硬件测试向量及 `IEEE 754 f64` 远场精度吞噬阈值（`手工推导` / `NUM`）：

1. **模式 A（`OmegaMask64` 正交掩码分解与 $\Delta$-交换位转置核验）**：
   - 正交完备性：`0x8040201008040201 | 0x7FBFDFEFF7FBFDFE = 0xFFFFFFFFFFFFFFFF`，按位与 `0x8040201008040201 & 0x7FBFDFEFF7FBFDFE = 0x0000000000000000`，位计数分别为 `popcnt64(GR_DIAG_MASK) = 8` 与 `popcnt64(QM_COH_MASK) = 56`（$8 + 56 = 64$）；
   - 三步无分支转置：对主对角线有 `transpose64(GR_DIAG_MASK) = GR_DIAG_MASK`；对右上角单比特元 $(i = 0, j = 7) \mapsto b = 7$（`w_0 = 1ULL << 7`），三阶段位移精确落位左下角转置元 $(i' = 7, j' = 0) \mapsto b' = 56$：

$$
\begin{aligned}
w_0 &\;=\; \mathtt{0x0000000000000080} \;\xrightarrow{(s_1=7,\, M_1)}\; w_1 \;=\; \mathtt{0x0000000000004000} \\
&\;\xrightarrow{(s_2=14,\, M_2)}\; w_2 \;=\; \mathtt{0x0000000010000000} \;\xrightarrow{(s_3=28,\, M_3)}\; w_3 \;=\; \mathtt{0x0100000000000000}.
\end{aligned} \tag{38.20.6}
$$

2. **模式 B（`KleinAddr64` 鱼眼位归约与 $360^\circ / 720^\circ$ 两拍穿喉变焦核验）**：
   - 取初始穿喉字 `kWord0 = (3ULL << 60) | (0ULL << 54) | (24ULL << 48) | 0x0000555555555555 = 0x3018555555555555`：其中卦限号为 `3`、旋量奇偶位 `kWord0 >> 63 = 0`、首代 `gen0 = 0 = 00_00_00_2`（含 `3` 层中心鱼眼 `00`）、次代 `gen1 = 24 = 01_10_00_2`（含 `1` 层鱼眼 `00`），其余八代 `gen2..gen9` 全为 `21 = 01_01_01_2`（含 `0` 层鱼眼）；
   - 鱼眼无循环计数：载荷 `p = 0x0018555555555555` 经 `(p | (p >> 1)) & 0x0555555555555555` 化为 `0x0014555555555555`，硬件位计数 `popcnt64 = 0 + 2 + 24 = 26`，故 $n_0(\mathtt{kWord0}) = 30 - 26 = 4$（锁定四分深度幂次 $4^4 = 256$）；
   - 连续两次穿喉变焦（新叶均取 `21 = 0x15`）：首拍翻转旋量位 `0 → 1`（$360^\circ$ 莫比乌斯换叶）并将 `gen1 = 24` 推升至新首代；次拍旋量位复原 `1 → 0`（$720^\circ$ 双穿喉归家）：

$$
\begin{aligned}
\mathtt{kWord0} &\;=\; \mathtt{0x3018555555555555} \quad (\chi_{\mathrm{spin}} = 0,\; g_0 = 0,\; g_1 = 24,\; n_0 = 30 - 26 = 4), \\
\mathtt{kWord1} &\;=\; \operatorname{aluKleinZoomStep}(\mathtt{kWord0}, 21) \;=\; \mathtt{0xB615555555555555} \quad (\chi_{\mathrm{spin}} = 1,\; g_0' = 24), \\
\mathtt{kWord2} &\;=\; \operatorname{aluKleinZoomStep}(\mathtt{kWord1}, 21) \;=\; \mathtt{0x3555555555555555} \quad (\chi_{\mathrm{spin}} = 0,\; 720^\circ\text{ 归家}).
\end{aligned} \tag{38.20.7}
$$

3. **模式 C（`PrimeSWAR64` 六素数无借位串扰整除与幂等停机核验）**：
   - 取拓扑头 `5`、初态整数 $N_0 = 12 = 2^2 \cdot 3^1$（通道 $0$ 指数 `2`、通道 $1$ 指数 `1`，即 `pState0 = 0x5000000000000402`），施加有理指令 $Q = \frac{65}{6} = \frac{5^1 \cdot 13^1}{2^1 \cdot 3^1}$（分子掩码 `pNumer = (1ULL << 50) | (1ULL << 20) = 0x0004000000100000`，分母掩码 `pDenom = (1ULL << 10) | 1ULL = 0x0000000000000401`）；
   - 第 `1` 拍：置位守卫后减分母得低六十位差值 `0x0802008020080201`，六枚守卫位保持全 `1`（`hit1 = true`），加上分子并拼回头部即得 `pState1 = 0x5004000000100001`（精确对应 $N_1 = 12 \times \frac{65}{6} = 130 = 2^1 \cdot 5^1 \cdot 13^1$）；
   - 第 `2` 拍：对 `pState1` 再试同一分母，通道 $1$（素数 $3$）指数为 $0 < 1$（$3 \nmid 130$），通道内 $(512 + 0) - 1 = 511$ 仅将比特 `19` 守卫位清零而不波及通道 $2$，状态原封不动幂等停机于 `pState2 = pState1`：

$$
\begin{aligned}
\mathtt{diff}_1 &\;=\; \mathtt{0x0802008020080602} - \mathtt{0x0000000000000401} \;=\; \mathtt{0x0802008020080201} \implies \mathtt{hit}_1 = \mathrm{true}, \\
\mathtt{diff}_2 &\;=\; \mathtt{0x0806008020180201} - \mathtt{0x0000000000000401} \;=\; \mathtt{0x080600802017FE00}, \\
\mathtt{diff}_2 &\mathbin{\&} \mathtt{0x0802008020080200} \;=\; \mathtt{0x0802008020000200} \;\neq\; \mathtt{PRIME\_GUARD\_MASK} \implies \mathtt{hit}_2 = \mathrm{false}.
\end{aligned} \tag{38.20.8}
$$

4. **模式 D（`Spinor64` 零溢出喉道联络）对比 `IEEE 754 f64` 精度吞噬总表**：取焦点旋量 $a = (2, 1, -2, 3)$（打包字 `0x00020001FFFE0003`，$\lVert a\rVert^2 = 18$）与赤道喉道旋量 $p = (0, 1, 2, -1)$（打包字 `0x000000010002FFFF`，$w = 0$，$\lVert p\rVert^2 = 6$），在 `i64` 通道内按式（38.20.5）直接算出喉道联络与欧拉四平方模方：

$$
\begin{aligned}
\overline{a}\cdot p &\;=\; (2, -1, 2, -3)\cdot(0, 1, 2, -1) \;=\; (-6, +6, 0, -6) \;\longleftrightarrow\; \mathtt{0xFFFA00060000FFFA}, \\
\lVert\overline{a}\cdot p\rVert^2 &\;=\; (-6)^2 + 6^2 + 0^2 + (-6)^2 \;=\; 108 \;=\; 18 \times 6 \;=\; \lVert a\rVert^2\lVert p\rVert^2, \qquad \kappa(a, p) \;=\; \frac{36}{108} \;=\; \frac{1}{3},
\end{aligned} \tag{38.20.9}
$$

四项乘积绝对值和至多为 $10 \ll 2^{32} \ll 2^{63}-1$。全部测试向量与 `f64` 远场吞噬对照汇总如下：

| 审计项目与模式 | 输入 `u64` 字／浮点算式 | 硬件输出字／求值结果 | 核验通过的精确代数不变量 |
| :--- | :--- | :--- | :--- |
| **`OmegaMask64` 转置** | `w_0 = 0x0000000000000080`（位 `7`） | `w_3 = 0x0100000000000000`（位 `56`） | `7 → 14 → 28 → 56`；对角掩码转置不动，`8 + 56 = 64` |
| **`KleinAddr64` 鱼眼与第 1 拍** | `kWord0 = 0x3018555555555555` | `n0 = 4`；`kWord1 = 0xB615555555555555` | `popcnt = 26`（$30-26=4$）；旋量位 `0 → 1`，新首代 `24` |
| **`KleinAddr64` 第 2 拍归家** | `kWord1 = 0xB615555555555555` | `kWord2 = 0x3555555555555555` | `kWord2 >> 63 = 0`（$720^\circ$ 双穿喉旋量复原） |
| **`PrimeSWAR64` 两拍整除** | `pState0 = 0x5000000000000402`，$Q = \frac{65}{6}$ | 第 1 拍 `0x5004000000100001`；第 2 拍停机 | $12 \to 130 = 2\cdot 5\cdot 13$；次拍位 `19` 清零阻断 $3 \nmid 130$ |
| **`Spinor64` 喉道联络** | `sA = 0x00020001FFFE0003`，`sP = 0x000000010002FFFF` | `(-6, +6, 0, -6)`（`0xFFFA00060000FFFA`） | $\lVert\overline{a}\cdot p\rVert^2 = 108 = 18\times 6$，$\kappa = \frac{1}{3}$，零除零、零溢出 |
| **`IEEE 754 f64` 远场对照** | `(2^k + 1.0) - 2^k`（$k = 36$ 对比 $k \ge 53$） | $k = 36 \mapsto \mathbf{1.0}$；一切 $k \ge 53 \mapsto \mathbf{0.0}$ | $k=36$ 仅剩 `16` 位小数精度，$r = 2^k$（$k \ge 53$）彻底吞噬单位增量 |
:::

::: {.remark #rem-ch38-u64-octarcon-epistemic-boundary title="四层认识论审计：二十一条验证声明、SWAR 与位算法经典文献及三大开放边界（文献结果 / OPEN）"}
**严格分层的四级证据边界。** 本节将形式化内核定理、计算机体系结构与位算法文献、逐比特算术复核及硬件模型综合严格隔离：

1. **第一层——Lean 4 内核验证锚点（`8` 项蓝色 `LEAN ✓ · 无公理` $+$ `13` 项绿色 `LEAN ✓`）**：在本版锁文件解析出的提交下，[@thm-ch38-u64-octarcon-omega-axiom-free-anchors] 的八条纯 `OmegaMath` 声明满足官方 `declarations[<gid>].axioms = []`，锁定半步三射线余量 $\frac{1}{4}$、二次贝尔元平方 $8$、自对偶腰环二阶射流与三阶幂零、赫维茨十二晶核模方 $4$ 及 FRACTRAN 步进等价、确定性与停机稳定；[@thm-ch38-u64-bitboard-swar-spinor-anchors] 的十三条验证声明锁定泡利—外尔星对合、捏合勾股与舍弃相干质量、有限记录捏合幂等、双覆叠 $360^\circ$ 翻叶、四分深度整数界 $4^{N+1}$、单卡实解码不连续、自由交换素数幺半群、带号素数账本双射、物理整除商余机正确性、FRACTRAN 保正性（官方端记录含 `propext` 故归入绿色验证组以保持零公理组纯粹性）、三元单位四元数同构及凯莱对径闭合；

2. **第二层——浮点标准与寄存器内并行位算法经典文献（`文献结果`，未在本书形式化）**：二进制双精度浮点编码与舍入规则源于 `IEEE Std 754-1985` 与 `IEEE Std 754-2019`；给每个字段留一个空闲高位、用整字运算并行比较各字段并以该位指示无符号加法溢出的方法见 L. Lamport（*Commun. ACM* **18**(8), 471–475, 1975, doi:10.1145/360933.360994）；这类寄存器内并行计算的名称 `SWAR`（SIMD Within A Register）出自 R. J. Fisher & H. G. Dietz（*Languages and Compilers for Parallel Computing*, LNCS **1656**, 290–305，1998 年会议，1999 年出版）；无分支种群计数 `POPCNT`、位板掩码技巧与三步 $\Delta$-交换 $8 \times 8$ 位矩阵转置源于 D. E. Knuth（*The Art of Computer Programming*, Vol. 4A: *Combinatorial Algorithms, Part 1*, §7.1.3, Addison-Wesley, 2011）与 H. S. Warren Jr.（*Hacker's Delight*, 2nd ed., §5-1 & §7-3, Addison-Wesley, 2012）；有理数自动机 FRACTRAN 源于 J. H. Conway（1987），锥形精度替代浮点格式 `Posit` 源于 J. L. Gustafson & I. T. Yonemoto（*Supercomput. Front. Innov.* **4**(2), 71–86, 2017）；

3. **第三层——逐比特整数与十六进制算术复核（`手工推导` / `NUM`）**：$2(2^{52}-1) = 2^{53}-2$ 无效 `NaN` 计数与 $2^{64}$ 全态划分、最大平滑整数的下界 $30{,}030^{511} > 10^{2288}$ 及 [@ex-ch38-u64-bitboard-klein-primeswar-spinor-audit] 全部十六进制输入输出字均为零截断精确整数计算；

4. **第四层——硬件编码模型与显式开放前沿（`MODEL` / `OPEN`）**：`Octarcon-64` 四模式原生 `u64` 寄存器架构 $\mathfrak{H}_{64}$（[@def-ch38-octarcon64-four-mode-u64-isa]）属本书 **`MODEL`** 体系结构综合；而从离散有理原胞严格导出大尺度连续四维爱因斯坦场方程（[@prob-ch34-gravity-dynamics-and-coupling]）、黑洞视界蒸发幺正性（[@prob-appendix-d-time-horizon]）及大规模序列工作负载在通用 CPU／加速器上的端到端吞吐实证基准（[@prob-ch39-tft-scale-and-seams]）仍保持红色 **`OPEN`**。
:::

---

**人类工程师为通用计算锻造的 64 位整数硅片，原本就不需要把九千万亿个晶体管状态浪费在平直切平面的浮点 `NaN` 陷阱里——一旦卸下无穷实轴近似，同一枚原生 `u64` 字当场化身为 `56 + 8 = 64` 世界算符位板、十代克莱因穿喉变焦地址、六素数零串扰并行整除器与在 `i64` 中精确相乘的四元整旋量，严丝合缝地托起整座折叠量子几何空间！**

下一节 **[§38.21](ch38-s21-fivefold-self-reference-and-quotient-remainder-ontology.md)** 把 $\psi = \psi(\psi)$、$f(x) = x$、$\cos\theta = \theta$、`Quine` 直至编译器完全自举放进同一束劳维尔对角棱镜，并用“量子全集 $\div$ 定义约束 $=$ 折叠商 $+$ 显现余”读出每一条定义折走了什么、留下了什么。本节位板上的 `56 + 8 = 64`，将在那里写成正余数移位带余除法 $64 = 7 \times 8 + 8$：余数只在 $1$ 到 $8$ 之间取，永不归零！

::: {.viz src="octarcon64-u64-hardware-alu-sandbox" height="620"}
完整实验室（`OMEGA//ALU-64`）：把同一枚 `64` 位硬件寄存器同步呈现为 `64` 胞球面与 `8 × 8` 可点击翻转位阵（`Bit 63 → Bit 0`），串联五张递进实验卡（`omegamask64-world-operator-bitboard`、`kleinaddr64-ten-generation-throat-zoom`、`primeswar64-six-prime-single-cycle-alu`、`spinor64-overflow-free-vs-ieee754-f64`、`four-mode-u64-silicon-isomorphism-atlas`）与 `A / B / C / D` 四种寄存器分区；双透镜切换在「`精确整数位运算与 Lean 内核透镜（LEAN ✓ / NUM）`」与「`八分弧元硅片硬件诠释透镜（MODEL）`」间原地对照；紫色绘制对角 `8` 位、卦限头、守卫位与 `w` 车道，青色绘制 `56` 位相干、单数代六位地址、指数车道 `2 / 5 / 11` 与 `x, z` 车道，暗墨色绘制双数代六位地址、指数车道 `3 / 7 / 13` 与步数位 `[63:60]` 及 `y` 车道，品红绘制奇偶位与清零／非对称位，中性墨色绘制坐标轴与底板，琥珀色专用于当前这一拍、选中的翻转位与舞台手柄 `#stageHandle`，红色严格限于依据栏与抽屉中的三枚未决 `OPEN` 边界（[@prob-ch34-gravity-dynamics-and-coupling]、[@prob-appendix-d-time-horizon]、[@prob-ch38-unrelativized-p-vs-np-and-independence]）。
:::
