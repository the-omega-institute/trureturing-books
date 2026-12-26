# 38.44 从传统命令式程序到 `OQR-64` 的空间升维编译：四步去序列化管线、`Posit[X]` 进位暂存与超算符平方倍增、有界窗口翻译等价验证及 $\mathbf{NC}$ 对比 $\mathbf{P}$-完全可并行化边界 {#sec-ch38-spatial-lifting-compiler-translation-validation-and-nc-pcomplete-boundary}

> “可以把传统程序翻译过来，但这种翻译不能是‘逐条汇编指令的一对一仿射模拟’，而是一场‘去序列化与空间升维（Spatial Lifting）’的编译变换：在静态分析阶段把传统程序里的三种伪时间（循环排队、分支跳转、算术进位链）剥离折叠为单枚或多枚 `uint64` 的并行空间连线，只把不可交换的真因果依赖留给时钟节拍。”

在[§38.43](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md)中，我们证成了原生 `ChairTile64` 全场并行状态机如何剥离单读写头纸带的 $64\times$ 空间排队伪时间（将 `bit 21` 割点针孔迷宫从 `704` 次串行格点更新改为 `11` 轮全字逻辑更新）。面对人类过去数十年间积累的浩瀚软件生态，下一个最实际的编译器工程问题随之而来：**现有的传统命令式与函数式代码（C、Rust 子集或 LLVM SSA 中间表示）能不能自动翻译到 `OQR-64` / `ChairTile64` 上运行？**

卷首题记（原文完整收录于[附录 A.3 原始命题总账 **A197**（`TURN-206`）](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)）给出了精确的编译学判据：**绝不能做逐条机器指令的一对一表层模拟（那无异于在 `ChairTile64` 上用软件模拟一台慢速纸带机），而必须执行一场“去序列化与空间升维（Spatial Lifting）”的静态编译变换！** 对于 `for (int i = 0; i != 64; i++)`、`if (cond) A else B` 或连加链 `a + b + c`，编译器依据源语义判断哪些依赖可以消除。真正的 `OQR-64` 空间化编译器通过四道确定性编译关卡——（一）静态单赋值（SSA）与素数轴支撑集商余依赖分流；（二）控制流空间化（可安全先求值两分支的 `if/else` 编译为无跳转 `MUX64`、空间 `for` 循环编译为 `ChairTile64` 六向边界保护移位、在至多八个状态的闭合状态集上运行的串行递推循环编译为单枚 `u64` 内 $8 \times 8$ 布尔转移超算符矩阵的 $O(\log_2 T)$ 次布尔矩阵乘法（平方倍增与选幂复合））；（三）算术进位链切断（多操作数加法编译为 `Posit[X]` 零进位传播的 `(R, Q)` 模字长进位暂存砖、光滑有理乘除在满足有限素数基与 64 位编码预算、并证实精确指数运算保留源语言整数位宽及溢出语义时降级至 `PRIME_ZECK64`，仅编码超宽时可溢写至多字 `List u64`，无法证实等价性则保留经验证的宿主路径）；（四）有界窗口内的翻译等价性验证——均以各内核已核实的依赖关系为前提。一般布尔电路求值（CVP）是 $\mathbf{P}$-完全问题。若它存在一致的多项式规模、多对数深度电路族，则 $\mathbf{P}=\mathbf{NC}$。拟议的分流器依据每个内核已核实的依赖和估算的实现成本选择执行路径。循本章四小节体例与四层认识论契约，[§38.44.1](#sec-ch38-44-1) 锚定八项零公理冻结声明（`LEAN ✓ · 无公理`）并详述前两道编译关卡（SSA 依赖商余分流、`MUX64` 分支消解与 $8 \times 8$ 超算符矩阵快速幂）；[§38.44.2](#sec-ch38-44-2) 汇集十四项通用冻结声明（组级绿色 `LEAN ✓`），建立第三与第四道关卡（`Posit[X]` 三转二进位暂存折叠与有界窗口翻译等价验证，`192` 步串行带分支循环精确编译为 `3` 轮无分支位棋盘齐射）；[§38.44.3](#sec-ch38-44-3) 给出六类传统语法构造的空间化编译对照表及 $\mathbf{NC}$ 对比 $\mathbf{P}$-完全混合 AOT/JIT 分流边界；[§38.44.4](#sec-ch38-44-4) 汇总空间升维编译器模型 $\mathfrak{K}_{\mathrm{Lift64}}$、零浮点翻译验证账本、开放编译器课题与四层认识论封账。

---

## 38.44.1 八项零公理内核锚点、SSA 支撑集商余分流与控制流空间化（`MUX64` 无分支混合及 `u64` $8\times 8$ 超算符对数倍增） {#sec-ch38-44-1}

我们首先将编译变换的确定性步进、有理射流幂零、模 $5$ 秩一生成元代数与劳维尔自应用逃逸底线锚定于本版锁文件中官方声明级公理列表严格为空（`[]`，挂蓝色 **`LEAN ✓ · 无公理`** 徽章）的八项冻结声明：

::: {.theorem #thm-ch38-spatial-compiler-omega-axiom-free-anchors title="确定性与停机稳定 FRACTRAN 语义、有理 2-射流三阶幂零与凯莱腰部展开、赫维茨晶核单位坐标加倍后的模平方等于四、模五秩一分解与对立零积及劳维尔自应用包（零公理组）" lean="D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube,D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_rank_one,D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero,D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package"}
在本版锁文件解析出的提交与官方声明公理测量后端下，下列八项声明的官方公理列表均严格为空（`[]`）且同时成立：

1. **确定性单步与停机稳定执行语义**（[`fractran_deterministic`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic)、[`fractran_stable`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable)）：对任一 FRACTRAN 程序，从同一自然数出发的任意两个合法单步转移结果相同。若从 $n$ 运行 $k$ 步后已停机，则任意再运行 $r$ 步仍得到第 $k$ 步的状态。
2. **有理 2-射流三阶幂零与凯莱腰部展开**（[`var_cube`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.var_cube)、[`kappa_jet_one`](lean:D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one)）：三槽有理射流环满足 $(\varepsilon_{\mathrm{jet}}\cdot\varepsilon_{\mathrm{jet}})\cdot\varepsilon_{\mathrm{jet}} \approx \langle 0, 0, 0\rangle$ 与 $\operatorname{kappaJetAt}(1) \approx \langle \frac{1}{2}, -\frac{1}{2}, \frac{1}{4}\rangle$；
3. **赫维茨晶核单位坐标加倍后的模平方等于四、模 $5$ 秩一分解、对立零积与劳维尔自应用逃逸包**（[`hurwitz_core_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit)、[`mod_five_rank_one`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_rank_one)、[`mod_five_product_zero`](lean:D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.mod_five_product_zero)、[`self_application_fragment_package`](lean:D5/S0/Diagonal/Lawvere/QualitativeEscape.self_application_fragment_package)）：每个赫维茨晶核单位坐标加倍后的模平方等于 `4`，每个赫维茨生成元的模 $5$ 矩阵是非零外积，且两个生成元的模 $5$ 矩阵乘积为零当且仅当二者互为对立生成元。给定 $f:Y\to Y$ 与目录 $g:A\to A\to Y$，扭转对角线为 $a\mapsto f(g(a,a))$。逃逸等价于这条对角线不在 $g$ 的值域中。若 $f$ 无不动点，则任意这样的目录都无法表示该扭转对角线。另有一个布尔自映射与单元素索引目录的组合不发生逃逸。
:::

::: proof
第 1 款对优先级列表与停机后步数作归纳；第 2 款直接归约三槽整数交叉相乘射流并在 $t = 1$ 求值；第 3 款核验赫维茨晶核单位坐标加倍后的模平方与模 $5$ 矩阵恒等式并构造劳维尔对角见证。完整证明已由 Lean 内核检验。
:::

立足上述零公理锚点，空间升维编译管线的前两道关卡分别消除可安全重排的**文本书写次序**和可改写的**控制流跳转／循环排队**（布尔位掩码恒等式与 $8 \times 8$ 位矩阵乘幂核验属 **`手工推导` / `NUM`**；SSA 中间表示［Cytron et al. 1991］与并行前缀／矩阵平方算法［Kogge & Stone 1973; Blelloch 1990］属 **`文献结果`**；将命令式 AST 自动下降至 `OQR-64` 视图的编译架构属 **`MODEL`**）：

1. **Pass 1 · 静态单赋值（SSA）与素数轴支撑集商余分流（`MODEL` + `文献结果`）**：
   给定从上往下书写的传统语句序列 $S_1;\, S_2;\, \dots;\, S_m$，前端先将可变局部状态改写为无隐式覆盖的静态单赋值（SSA）数据流图，再按[§38.41.2](ch38-s41-oqrc-oqr64-engineering-applications-and-three-prototypes.md#sec-ch38-41-2)的无锁掩码规则提取各节点读写的状态轴支撑集掩码：
   - **空间合并**。读写掩码可辅助判断资源冲突。只有并入同一波次能保持数据与控制依赖及可观察行为时，编译器才合并操作。
   - **纯 SSA 值与效果顺序**。在可安全移动的纯 SSA 值运算中，按写后读（RAW）的定义—使用边调度。对内存和其他效果，保留可能别名的读写、写读和写写依赖，以及异常与 I/O 等可观察效果的源程序顺序，除非已证明重排保持语义。例如，向同一可观察位置先写 `1` 再写 `2` 必须留下 `2`，即使它们之间没有 RAW 边。

2. **Pass 2 · 控制流空间化：`MUX64` 无分支混合、六向边界保护模板与 $8 \times 8$ 超算符矩阵对数折叠（`手工推导` / `NUM` + `MODEL`）**：
   下面给出三种控制流构造及其寄存器位运算转换的适用条件。
   - **条件分支与 `MUX64`。** 条件在 $64$ 个槽位上的取值组成掩码 $M \in \mathrm{u64}$。若两分支在每个槽位上都能终止并返回确定值，且提前求值不会增加可观察的副作用或错误，便可先求出 $A$ 与 $B$，再用下式逐位选择。

     $$
     \mathsf{MUX}_{64}(M,\; A,\; B) \;:=\; (M \mathbin{\&} A) \;\mathbin{|}\; (\neg M \mathbin{\&} B) \;\equiv\; B \;\oplus\; \bigl(M \mathbin{\&} (A \oplus B)\bigr), \tag{38.44.1}
     $$

     混合本身只需固定数量的整字位运算。若上述条件不满足，编译须保留逐槽位的分支保护，并验证被选分支的值、错误及副作用与源程序一致。例如，`if x != 0 { 1 / x } else { 0 }` 在 `x = 0` 的槽位上须跳过除法，即使另一个槽位选中了该分支。
   - **空间邻域 `for` 循环 $\longrightarrow$ `ChairTile64` 六向边界保护移位**：带边界保护的数组邻域读取（如 `x > 0 ? a[idx - 1] : false`、`y < 3 ? a[idx + 4] : false`）逐比特精确映射为[§38.43.2](ch38-s43-chairtile64-parallel-field-execution-vs-turing-tape-pseudo-time.md#sec-ch38-43-2)的六向边界保护移位，使用五枚显式掩码及传播方向 $-Z$ 的无符号右移截断（`negX` 为 `(w & 0x7777777777777777) << 1`、`posX` 为 `(w & 0xEEEEEEEEEEEEEEEE) >> 1`、`negY` 为 `(w & 0x0FFF0FFF0FFF0FFF) << 4`、`posY` 为 `(w & 0xFFF0FFF0FFF0FFF0) >> 4`、`negZ` 为 `(w & 0x0000FFFFFFFFFFFF) << 16`、`posZ` 为 `w >> 16`）。同尺度跨砖邻域读取另行交换对应边界面的上一轮 `16` 位状态。八位 `PEXT`/`PDEP` 窗口仅交换母子摘要。例如，A 砖的 `(3,0,0)` 点亮时，沿 `+X` 的 B 砖须在本地 `bit 0` 收到该值。
   - **有限状态串行递推 `for t in 0..T-1: s = f(s)` $\longrightarrow$ 单 `u64` $8 \times 8$ 超算符平方倍增（$O(T) \to O(\log_2 T)$）**：单字矩阵编译要求状态集 $S$ 至多包含八个状态，覆盖所有允许的初态，并满足 $f(S)\subseteq S$。为各状态分配 $0,\dots,7$ 中互异的编号，未用编号上的转移补成自环。所得编号上的转移仍记作 $f$。编译器将其空间提升为**单枚 `u64` 承载的 $8 \times 8$ 布尔转移超算符矩阵** $\mathbf{\Lambda}_f := \big|_{i=0}^{7} \bigl(1 \ll (8i + f(i))\bigr)$（单位阵为对角脊 $I_8 = \mathtt{0x8040201008040201}$），利用布尔矩阵乘法结合律 $(\mathbf{\Lambda}_{A} \odot \mathbf{\Lambda}_{B})_{i,j} = \bigvee_{k=0}^7 (\mathbf{\Lambda}_{A,i,k} \land \mathbf{\Lambda}_{B,k,j})$ 执行**二进制快速幂平方倍增**（$\mathbf{\Lambda}_f \to \mathbf{\Lambda}_f^2 \to \mathbf{\Lambda}_f^4 \to \cdots \to \mathbf{\Lambda}_f^{2^r}$）！对整数 $T\ge 1$，按 $T$ 的二进制各位选出相应的幂并以 $\odot$ 复合，随 $T$ 增大所需布尔矩阵乘法次数为 $O(\log_2 T)$。例如对兼具一条包含两个瞬态状态 $0,3$ 的入链（$0 \to 3 \to 5$）与双周期环（$5 \leftrightarrow 7$ 二拍环及 $1 \to 6 \to 4 \to 2 \to 1$ 四拍环）的非平庸递推映射 $f = [3, 6, 1, 5, 2, 7, 4, 5]$（编码为单字 $\mathbf{\Lambda}_f = \mathtt{0x2010800420024008}$），原本串行必须跑满 `64` 拍的循环仅需 **`6` 次 `u64` 位矩阵自乘平方**即一步算出 $\mathbf{\Lambda}_f^{64}$。对 $T = 42 = 32 + 8 + 2$，先经五次平方得到直至 $\mathbf{\Lambda}_f^{32}$ 的各幂，再经两次布尔矩阵乘法形成 $\mathbf{\Lambda}_f^{32}\odot\mathbf{\Lambda}_f^8\odot\mathbf{\Lambda}_f^2$。两种乘幂在**全部 `8 / 8` 种初始状态**上输出 `[5, 4, 6, 7, 1, 5, 2, 7]`（$T = 42$）与 `[5, 1, 2, 7, 4, 5, 6, 7]`（$T = 64$），与串行跑满 `42` 步和 `64` 步逐状态 100% 恒等！若先约化指数，所需的乘法次数便有与 $T$ 无关的上界（`手工推导`；平方与复合都计数，单位阵不计，求 $t,p$ 另计）：设 $t$ 为各状态进入环所需步数的最大值，$p$ 为各环长的最小公倍数，则 $T\ge t$ 时 $\mathbf{\Lambda}_f^{T}=\mathbf{\Lambda}_f^{t+((T-t)\bmod p)}$，而环上至多有 $8-t$ 个状态，逐一核对 $t=0,\dots,7$ 得 $t+p\le 15$，指数降到至多 $14$，所以每个 $T$ 至多用 `5` 次乘法，这个数在三拍环加五拍环、$T=11$ 时不能再减（四次乘法只到指数 $16$，其中模 $15$ 余 $11$ 的只有 $11$，而 $11$ 需要五次）。上例中 $t=2$、$p=4$，故 $\mathbf{\Lambda}_f^{42}=\mathbf{\Lambda}_f^{2}$ 用一次平方即得，$\mathbf{\Lambda}_f^{64}=\mathbf{\Lambda}_f^{4}$ 用两次平方即得。若要求同一约化适用于全部八态映射，则 $f^a=f^b$ 对每个 $f$ 成立，当且仅当 $a=b$，或 $a,b\ge 7$ 且 $a\equiv b\pmod{840}$，其中 $840=\operatorname{lcm}(1,\dots,8)$（$0\to1\to\cdots\to7$ 且 $7$ 不动的映射给出门槛 $7$，长度 $1$ 至 $8$ 的环给出模数；[`forall_iterate_eq_iff`](lean:D5/S3/ObserverMemory/Prediction/IterateCoincidence.forall_iterate_eq_iff)，`LEAN ✓`，对任意 $n\ge1$ 个状态成立，门槛为 $n-1$，模数为 $\operatorname{lcm}(1,\dots,n)$；其中 $a=n-1$、$b=n-1+\operatorname{lcm}(1,\dots,n)$ 的情形见 Bulatov、Karpova、Shur 与 Startsev，2017，*Electron. J. Combin.* 24(3)，P3.35，[doi:10.37236/6450](https://doi.org/10.37236/6450)，arXiv:1609.03199v1 中的式 (1)）。所以在全部八态映射上，不同的乘幂运算 $f\mapsto f^a$（$a\ge0$）恰有 $7+840=847$ 种（[`ncard_range_iterate`](lean:D5/S3/ObserverMemory/Prediction/IterateCoincidence.ncard_range_iterate)，`LEAN ✓`），指数可约化到至多 $846$；此时二进制乘幂至多用 `17` 次乘法（`手工推导`），改用最短的乘法次序时最坏的 $T$ 仍需 `13` 次（`NUM`）。

**确定性递推的单字上限（`手工推导` / `NUM`）。** $8 \times 8$ 布尔矩阵装得下 $8$ 个状态上的任意二元关系（共 $2^{64}$ 个）；确定性递推只用到其中每行恰有一个 $1$ 的 $8^8 = 2^{24}$ 个。改用半字表：对 $f : \{0, \dots, 15\} \to \{0, \dots, 15\}$ 令

$$
\Phi_f = \sum_{i=0}^{15} f(i) \cdot 16^i,
$$

即第 $i$ 个半字存 $f(i)$。这是 $16$ 个状态上全部 $16^{16} = 2^{64}$ 个自映射与全部 `u64` 值之间的双射，恒等映射是 `0xFEDCBA9876543210`；状态少于 $16$ 个时，未用的编号补成自环。$\Phi_{f \circ g}$ 的第 $i$ 个半字是 $(\Phi_f \gg 4 g(i)) \mathbin{\&} \mathtt{0xF}$，复合共取十六次半字。复合满足结合律，平方倍增照旧：$f^T$ 用 $\lfloor \log_2 T \rfloor$ 次平方与 $\operatorname{popcount}(T) - 1$ 次复合。与上面矩阵表示的对应是 $\mathbf{\Lambda}_f \odot \mathbf{\Lambda}_g = \mathbf{\Lambda}_{g \circ f}$。这个上限是紧的（`手工推导`）：$n$ 个状态上的自映射有 $n^n$ 个，$n^n \le 2^{64}$ 当且仅当 $n \le 16$（$17^{17} = 827{,}240{,}261{,}886{,}336{,}764{,}177 > 2^{64} = 18{,}446{,}744{,}073{,}709{,}551{,}616$），且 $n = 16$ 时没有空余的位。二元关系有 $2^{n^2}$ 个，上限是 $n = 8$。双射有 $n!$ 个，$n! \le 2^{64}$ 当且仅当 $n \le 20$（$20! = 2{,}432{,}902{,}008{,}176{,}640{,}000$，$21! = 51{,}090{,}942{,}171{,}709{,}440{,}000$）。

**可逆递推的单字写法（`手工推导` / `NUM`）。** $n$ 个状态上的双射（可逆递推的一步）在 $n \le 20$ 时可以存进一个 `u64` 并在其上复合。对置换 $\sigma$（一行写法 $\sigma(0), \dots, \sigma(n-1)$）取莱默码 $c_i = \#\{ j > i : \sigma(j) < \sigma(i) \}$，$0 \le c_i \le n - 1 - i$，只存 $i = 0, \dots, n - 2$（$c_{n-1} = 0$ 不存）。按位数分两档：

- **$n \le 19$：定宽字段，不用乘除法。** 第 $i$ 个字段宽 $\lceil \log_2 (n - i) \rceil$ 位，由低位到高位依次排列，总位数 $B(n) = \sum_{m=2}^{n} \lceil \log_2 m \rceil$；$B(16), \dots, B(20) = 49, 54, 59, 64, 69$。所以这种写法恰好到 $n = 19$ 为止；$n = 19$ 时 $64$ 位每一位都有合法码取 $1$。
- **$n = 20$：阶乘进位制。** 码取 $\sum_{i=0}^{n-2} c_i\,(n - 1 - i)! \in [0, n!)$，它等于 $\sigma$ 在字典序中的名次；$20! - 1 < 2^{62}$，$21! > 2^{64}$，所以这种写法恰好到 $n = 20$ 为止，与计数上限重合（$n = 20$ 时只用到低 $62$ 位）。

两种写法里恒等置换的码都是 $0$。

解码、编码与复合：维护一个 $n$ 位的掩码 $u$，置位表示尚未用过的值。解码时，$\sigma(i)$ 是 $u$ 中第 $c_i + 1$ 个置位的位置（即 $\operatorname{select}$），取出后清掉该位；最后剩下的一位用 $\operatorname{tzcnt}$ 取出，就是 $\sigma(n-1)$。编码时，$c_i$ 是 $u$ 中低于 $\sigma(i)$ 的置位个数（$\operatorname{popcount}$），再清掉第 $\sigma(i)$ 位。复合 $\sigma \circ \tau$：两个码各解码一次，逐项取 $\sigma(\tau(i))$，再编码一次。一次复合用 $2(n-1)$ 次 $\operatorname{select}$、$n - 1$ 次编码用的 $\operatorname{popcount}$、$2$ 次 $\operatorname{tzcnt}$ 与 $n$ 次查表；定宽字段写法另有 $3(n-1)$ 次移位与掩码，没有乘除法；阶乘进位制写法另有 $2(n-1)$ 次除以常数（每次同时得商与余数）与 $n - 2$ 次乘法。这些操作数与码值无关。$\operatorname{select}$ 可以用 $\operatorname{tzcnt}(\operatorname{pdep}(1 \ll k, u))$ 两条指令完成（`PDEP`），也可以用五次 $\operatorname{popcount}$ 的二分。复合满足结合律，平方倍增照旧。

与半字表有两点差别。其一，半字表是全部 `u64` 值与全部 $16$ 态自映射之间的双射，而这里只是单射：合法的码只占全部取值的一部分（定宽字段写法在 $n = 19$ 时约占 $19!/2^{64} \approx 6.594 \times 10^{-3}$），不合法的字（某个字段超出 $n - 1 - i$，或阶乘进位制下不小于 $n!$）不代表任何置换，外来输入须先检查。其二，上述复合先解码再编码，不像半字表那样直接在字上取半字。

**不展开左因子的复合与下界（`手工推导` / `NUM` / `文献结果`）。** 复合包含求值：对换 $(0\;t)$ 的码是常数，而 $\sigma \circ (0\;t)$ 的 $c_0$ 就是 $\sigma(t)$。但不必把 $\sigma$ 解成一行写法：右乘位置 $p, p+1$ 的对换只把 $(c_p, c_{p+1})$ 换成 $(c_{p+1}+1,\, c_p)$（$c_p \le c_{p+1}$ 时）或 $(c_{p+1},\, c_p-1)$（否则）；对 $i = 0, \dots, n-2$ 依次取 $p = i + c_i(\tau) - 1, \dots, i$，共 $\sum_i c_i(\tau) \le n(n-1)/2$ 次更新即得 $\sigma \circ \tau$。下界方面，$c_k(\sigma \circ \tau)$ 恰好依赖 $\sigma$ 的全部 $c_i$ 与 $\tau$ 的 $c_0, \dots, c_k$；两种写法都有一个输出位依赖两个码所用的全部位，它就是 $c_{n-2}(\sigma \circ \tau) = [\sigma(\tau(n-2)) > \sigma(\tau(n-1))]$，在定宽写法里是最高位，在阶乘进位制里是最低位。证明如下（`手工推导`）。

- **$\sigma$ 一侧。** 对 $\sigma$ 的码的任意一位，取只差这一位的两个合法码，记这一位的位权为 $2^q$（定宽写法在字段内计，阶乘进位制在整个码内计）。定宽写法让该位所在的字段 $i$ 取 $0$ 与 $2^q \le n - 1 - i$，其余字段取 $0$；阶乘进位制取 $0$ 与 $2^q < n!$。它们代表两个不同的置换，必有两个位置 $a \ne b$ 上的大小次序相反。取 $\tau(n-2) = a$、$\tau(n-1) = b$，这个输出位就不同。
- **$\tau$ 一侧。** 同样取只差一位的两个合法码，并使有序对 $(\tau(n-2), \tau(n-1))$ 不同。定宽写法让字段 $i$ 取 $0$ 与 $2^q$，其后的字段 $j$（$i < j \le n-3$）取最大值 $n - 1 - j$，其余取 $0$：$i \le n-3$ 时 $\tau(n-2)$ 分别是 $i+1$ 与 $i$，$i = n-2$ 时两个值对换。阶乘进位制取 $0$ 与 $2^q$：码为 $0$ 时 $\tau(n-2) = n-2$；$q = 0$ 时最后两个值对换，$q \ge 1$ 时 $c_{n-2} = 0$ 而 $c_{n-3} = 2^{q-1} \bmod 3 \ne 0$，所以 $\tau(n-2)$ 是最后三个值中最小的一个，至多为 $n-3$。两个有序对 $(a, b) \ne (a', b')$ 总容得下一个 $\sigma$ 使 $\sigma(a) > \sigma(b)$ 而 $\sigma(a') < \sigma(b')$，这个输出位就不同。

两层六输入查找表的每个输出至多读 $36$ 个输入位，而一个码就有 $49, 54, 59, 64$ 位（定宽，$n = 16, \dots, 19$）或 $45, 49, 53, 57, 62$ 位（阶乘进位制，$n = 16, \dots, 20$），所以两种写法都至少三层。这个论证到三层为止：三层可读 $216$ 位，多于两个码的位数之和。查找表的个数至少是输出的位数（`手工推导`）：$\sigma$ 或 $\tau$ 取恒等时输出就是另一个码，而每个只有一位为 $1$ 的码都合法，所以各输出位互不相同，不是常数，也不等于任何输入位。

已有构造给出上界（`NUM`）。定宽写法在 $n = 16, 17, 18, 19$ 时依次为 $15, 16, 16, 16$ 层、$7{,}639$、$9{,}235$、$11{,}305$、$13{,}021$ 个查找表。阶乘进位制在 $n = 17, 18, 19, 20$ 时依次为 $43, 46, 49, 50$ 层、$43{,}243$、$53{,}886$、$65{,}411$、$79{,}583$ 个查找表；$n = 16$ 另有一个 $47$ 层、$37{,}469$ 个查找表的网表，也可以直接用 $n = 17$ 的网表而只要 $43$ 层，因为在最前面添一个不动点（$c_0 = 0$）不改变阶乘进位制的码。另一种逐位相除的构造更省查找表而层数更多：$n = 16, \dots, 20$ 时依次为 $28{,}330$、$35{,}952$、$44{,}497$、$54{,}339$、$65{,}945$ 个，$87, 89, 98, 105, 113$ 层。每个网表都由两个互不共用代码的程序在随机合法输入上与逐状态的直接复合比对，每个程序至少比对 $19{,}200$ 对，无一不符；这是数值核对，不是网表正确性的证明，这些层数与个数也未必最小。

半字表的复合恰好两层，只用于 $16$ 态置换时也是如此（`手工推导`）。任取六个输入位和一个输出位（第 $i$ 个半字的第 $b$ 位），$\sigma$ 的十六个半字中至少有十个的第 $b$ 位没有被取到；任选其中两个半字 $j, j'$，把 $\sigma(j), \sigma(j')$ 取成只差第 $b$ 位的两个值，再将它们互换，并令 $\tau(i) = j$。前后两组输入只在没有取到的位上不同，这个输出位却不同，所以一层不够。两层时，每个输出位用四个查找表各做一次四选一，再用一个查找表从四个结果中选一个，共 $5 \times 64 = 320$ 个查找表。

$n$ 增长时，定宽写法的复合能算多数函数（`手工推导`；$n = 3, \dots, 16$ 的全部情形已由两个程序逐个核对）。令 $\sigma$ 的码为 $c_0 = t$、$c_i = x_i(n-1-i)$（$1 \le i \le n-2$，$x_i \in \{0, 1\}$），于是每个字段位或是 $x_i$ 或是常数；令 $\tau(k) = k + 1$（$k < n-2$）、$\tau(n-2) = 0$、$\tau(n-1) = n-1$。位置 $1, \dots, n-2$ 依次取走剩余值中最小（$x_i = 0$）或最大（$x_i = 1$）的一个，最后留下的 $\sigma(n-1)$ 在去掉 $t$ 之后的 $n-1$ 个值中恰有 $\#\{i : x_i = 0\}$ 个比它小，所以 $c_{n-2}(\sigma \circ \tau) = [\sigma(0) > \sigma(n-1)] = [x_1 + \dots + x_{n-2} \ge n-1-t]$。阶乘进位制的复合能算模 $3$ 与模 $5$ 的计数（`手工推导`）。取 $\sigma$ 的码 $N = 2\sum_s y_s 4^s < n!$（$y_s \in \{0, 1\}$），则 $c_{n-2}(\sigma) = 0$、$c_{n-3}(\sigma) = \bigl(\sum_s y_s\bigr) \bmod 3$；取 $\tau$ 为对换 $(n-3\;\, n-2)$，复合结果的码的最低位就是 $[\sum_s y_s \equiv 2 \pmod 3]$。取 $N = 24\sum_s y_s 16^s < n!$ 与 $\tau = (n-5\;\, n-2)$，最低位则是 $[\sum_s y_s \equiv 4 \pmod 5]$。对素数 $p$，由与或非门和模 $p$ 计数门（扇入不限）组成的多项式规模常数深度电路算不出多数函数，也算不出模另一个素数的计数（$p = 2$ 时的多数函数见 A. A. Razborov, *Math. Notes* 41 (1987), 333–338, DOI 10.1007/BF01137685；一般情形见 R. Smolensky, *Proc. 19th ACM STOC* (1987), 77–82, DOI 10.1145/28395.28404；`文献结果`）。所以对每个素数 $p$，两种写法的复合都没有这样的电路，更没有多项式规模的常数深度与或非电路。

上界方面，解码可以沿位置只带一个计数器（`手工推导`）。对固定的 $v$ 令 $M_0 = 0$、$M_{j+1} = M_j + [M_j + c_j < v]$，则 $M_j$ 是 $\tau(0), \dots, \tau(j-1)$ 中小于 $v$ 的个数，并且 $[\tau(j) < v] = [M_j + c_j < v]$：$\tau(j)$ 是未用值中第 $c_j + 1$ 小的一个，而小于 $v$ 的未用值恰有 $v - M_j$ 个。所以定宽写法的复合可以在对数空间内完成。阶乘进位制多出的除以常数与编码求和有一致的多项式规模常数深度阈值电路（W. Hesse, E. Allender & D. A. M. Barrington, *J. Comput. Syst. Sci.* 65 (2002), 695–716, DOI 10.1016/S0022-0000(02)00025-9；`文献结果`），因而也可以在对数空间内完成。解码、复合与上述计数递推在常数深度阈值归约下相互等价：$\sigma(t)$ 就是 $\sigma \circ (0\;t)$ 的 $c_0$，而复合由解码、取值与计数得到。两种写法之间也相互等价（`手工推导`，写法之间的转换用到刚引的文献）。它们有没有多项式规模的常数深度阈值电路或扇入为二的对数深度电路，这里没有确定。

字运算方面，设字长不超过 $n$ 的某个多项式，程序是由 $\ell$ 条加减、按位运算与移位组成的直线程序，不查表。每条运算都有多项式规模、常数深度的与或非电路：每个进位是若干合取的析取，移位对每个移位量各设一项。整个程序因此是深度 $O(\ell)$ 的与或非电路（`手工推导`）。定宽写法的复合并行 $n$ 份并再加常数层就能算 $n - 2$ 个变量的奇偶，而深度 $d$ 的奇偶电路规模至少为 $2^{\Omega(n^{1/(d-1)})}$（Håstad 1986，出处见 [@rem-ch38-act-of-positing-x-epistemic-boundary]；`文献结果`）；阶乘进位制用模 $3$ 的计数，相应的下界是 $2^{\Omega(m^{1/(2d)})}$，$m$ 为变量个数（Smolensky 1987；`文献结果`）。所以只用这些运算时，两种写法的一次复合都至少要 $\Omega(\log n / \log\log n)$ 条，不存在与 $n$ 无关的固定条数。乘法、`popcount`、`PDEP` 与 `PEXT` 都有多项式规模的常数深度阈值电路（乘法见上引 Hesse–Allender–Barrington 2002；`popcount` 是计数，`PDEP` 与 `PEXT` 由掩码的前缀计数选位），所以允许它们时，若有固定条数的做法，复合就有这样的阈值电路（各个 $n$ 的电路可以没有统一的构造）；这种做法是否存在没有确定。以上推导未形式化，不计入 Lean 验证。

上限是紧的（`手工推导`）：直接存一行写法需要 $n \lceil \log_2 n \rceil$ 位，$n = 16$ 时是 $64$，$n = 17$ 时是 $85$，省去最后一项也要 $80$ 位，所以 $17$ 态以上必须换写法；定宽字段写法的位数在 $n = 20$ 时是 $B(20) = 69$；任何单射写法都受 $n! \le 2^{64}$ 限制，即 $n \le 20$，阶乘进位制达到了这个上限。

算例（`NUM`）：上面的 $f = [3, 6, 1, 5, 2, 7, 4, 5]$ 补自环后 $\Phi_f = \mathtt{0xFEDCBA9854725163}$，$\Phi_{f^{42}} = \mathtt{0xFEDCBA9872517645}$，$\Phi_{f^{64}} = \mathtt{0xFEDCBA9876547215}$，低八个半字与矩阵算出的 `[5, 4, 6, 7, 1, 5, 2, 7]`、`[5, 1, 2, 7, 4, 5, 6, 7]` 相同。$16$ 态的例子：$g(i) = (i^2 + 1) \bmod 16$，$\Phi_g = \mathtt{0x25A1A52125A1A521}$，唯一的环是 $\{5, 10\}$，前周期至多 $3$；$\Phi_{g^3} = \mathtt{0xA5A5A5A5A5A5A5A5}$，$\Phi_{g^4} = \Phi_{g^{10^9}} = \mathtt{0x5A5A5A5A5A5A5A5A}$（$T = 10^9$ 用 $29$ 次平方与 $12$ 次复合）。核对范围（`NUM`）：全部 `16,777,216` 个 $8$ 态映射的平方在两种表示下逐个相同；$10^7$ 对随机 $8$ 态映射的复合相同；$10^6$ 对随机 $16$ 态映射的复合与逐状态直接复合相同；$10^4$ 个随机 $16$ 态映射在 $T \in \{1, 2, 5, 100, 12345, 10^9\}$ 上与“先求各状态的前周期与周期、再约化步数”的独立算法相同。可逆递推的算例：$n = 19$ 时 $\sigma(i) = (3i + 5) \bmod 19$ 是一个 $18$-轮换加不动点 $7$，阶为 $18$，定宽字段码为 $\mathtt{0xA9243B2A18EDA4E5}$，$\sigma^{10^9}$ 的码为 $\mathtt{0xC14EB81234E00CC9}$（$29$ 次平方与 $12$ 次复合）；$n = 20$ 时 $\tau(i) = (7i + 3) \bmod 20$ 的轮换型为 $4 + 4 + 4 + 4 + 2 + 2$，阶为 $4$，阶乘进位制码为 $427{,}966{,}361{,}568{,}116{,}676$，$\tau^2 = \tau^{42}$ 的码为 $564{,}309{,}166{,}147{,}998{,}106$，$\tau^{10^9}$ 是恒等置换（码 $0$）。边界：$n = 19$ 时反序置换的码是 $\mathtt{0xDCBBC4D5E6F7C232}$，最高位为 $1$；$n = 20$ 时反序置换的码是 $20! - 1 = 2{,}432{,}902{,}008{,}176{,}639{,}999$。核对范围（`NUM`）：$n \le 9$ 的全部置换上，编码与解码互逆，阶乘进位制的码等于字典序名次并取遍 $[0, n!)$；定宽字段写法扫描全部 $2^{B(n)}$ 个取值（$n = 9$ 时 `2,097,152` 个），合法的恰好 $n!$ 个；$n \le 7$ 的全部有序对（$n = 7$ 时 `25,401,600` 对）上复合与逐状态直接复合相同；$n = 10, \dots, 20$ 每个取 $2 \times 10^6$ 个随机置换核对往返与复合，$n \le 19$ 时还核对两种写法互转；$n = 1, \dots, 20$ 每个取 $10^5$ 组核对结合律、单位元与逆元；$n = 17, 18, 19$（定宽字段）与 $n = 20$（阶乘进位制）各取 $10^4$ 个随机置换，在 $T \in \{1, 2, 5, 100, 12345, 10^9\}$ 上共 `240,000` 次比较，平方倍增与按轮换长度约化步数的独立算法逐个相同；两种 $\operatorname{select}$ 实现互相核对了 $2 \times 10^6$ 次。无一不符。

::: {.viz src="imperative-to-oqr64-spatial-compiler-sandbox" preset="cfg-spatial-lift" height="500"}
循环与分支空间升维（`OMEGA//OQR-COMPILER` · `cfg-spatial-lift`）：当两分支在各槽位上均可安全先求值时，将内层条件跳转降为无分支 `MUX64` 混合，并将三维邻域 `for` 循环映射为五枚显式掩码配 $-Z$ 无符号右移截断的六向受保护移位（`NUM` / `MODEL`）。
:::

模板的每一轮都读取上一轮的位板。有限状态示例则复合同一转移的各次幂。

::: {.viz src="imperative-to-oqr64-spatial-compiler-sandbox" preset="superop-squaring" height="500"}
单 `u64` $8 \times 8$ 布尔超算符平方倍增（`OMEGA//OQR-COMPILER` · `superop-squaring`）：对至多八态闭合集上的递推 $\mathbf{\Lambda}_f = \mathtt{0x2010800420024008}$（含入链 $0 \to 3 \to 5$、二拍环 $5 \leftrightarrow 7$ 与四拍环 $1 \to 6 \to 4 \to 2 \to 1$），以 `6` 次布尔矩阵平方求 $T = 64$、以 `5` 次平方加 `2` 次复合求 $T = 42$，在 `8/8` 初态上与串行循环恒等（`NUM` / `MODEL`）。
:::

---

## 38.44.2 十四项通用冻结锚点、`Posit[X]` 算术进位暂存切桥与有界翻译等价性验证（`192` 步 $\to$ `3` 轮） {#sec-ch38-44-2}

为支撑物理二进制商余机、递归页表遍历、事后查表非预期失效、齐肯多夫合法性与单射实线程、四元数 `FRACTRAN` 顺序分离、$2\times 2$ 行列式乘性同态、未读捏合正交投影与相干质量、沃尔什八通道崔矩阵、相容置换不动槽平方律、凯莱单位圆与划分商分解，我们汇集本版锁文件所钉十四项通用冻结声明（挂**组级**绿色 **`LEAN ✓`** 徽章，渲染为 `LEAN ✓ · 依赖公理`）：

::: {.theorem #thm-ch38-spatial-compiler-carrysave-validation-anchors title="物理二进制除法器、递归页表遍历与事后查表失效；齐肯多夫自动机、实线程单射与四元数 FRACTRAN 顺序分离；行列式乘性、未读正交投影、有限记录捏合幂等与相干质量；及沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解" lean="D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct,D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk,D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure,D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes,D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective,D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation,D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul,D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection,D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent,D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass,D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi,D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count,D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit,D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition"}
依据本版 `trureturing.lock.json` 所记录的冻结声明签名，下列按四个主题编排的十四项数学定理在其显式假设下同时成立：

1. **物理二进制商余机、递归自映射页表遍历与静态查表非预期失效**（[`divMachine_positive_correct`](lean:D5/S0/Computability/PhysicalDivider/Positive.divMachine_positive_correct)、[`recursive_page_table_walk`](lean:D5/S0/Diagonal/RecursivePageTable.recursive_page_table_walk)、[`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)）：对满足 $a < 2^w$、$0 < d$、$d < 2^w$ 的自然数 $w,a,d$，从 `some (divInitialCfg (fixedBits w a).reverse (fixedBits (w + 1) d) (fixedBits (w + 1) 0))` 出发，迭代 `fun o : Option divMachine.Cfg => o.bind divMachine.step` 恰好 `divPositiveRunTime w` 次，得到 `some (divDoneCfg true (fixedBits (w + 1) d) (fixedBits (w + 1) (a % d)) (fixedBits w (a / d)))`，其中编码了余数和商。若 `lookup root selfSlot = root`、`lookup root i = leaf` 且 `lookup leaf j = data`，则从 `root` 出发，`pageWalk` 沿 `[i,j]` 到达 `data`、沿 `[selfSlot,i]` 到达 `leaf`，沿任意有限次重复的 `selfSlot` 回到 `root`。对有限且相等可判定的索引集，若比较器的逐点自损失为零且承诺的依赖集合包含全部记录，则表拷贝的事后损失为零，且该承诺在每个索引处都违反非预期性。零损失不足以推出表拷贝对每个自然数值收益函数都有正的事前收益。
2. **齐肯多夫无相邻 `1` 合法性、黄金实线程单射与四元数 `FRACTRAN` 顺序分离**（[`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes)、[`zeckendorf_real_thread_injective`](lean:D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective)、[`quaternion_fractran_order_separation`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation)）：二进制齐肯多夫基自动机求值返回一个状态当且仅当输入字没有两个相邻的 `1`。`zeckendorfRealThread` 为单射。反序四元数字 `psiXY` 与 `psiYX` 的模方都等于 `unwindDenominator` 的平方。在该分母下，`gateUnwindY` 将 `psiXY` 转移到 `psiX`，在 `psiYX` 上则未启用。
3. **行列式乘性同态、未读正交投影、有限记录捏合幂等与相干质量**（[`mat2_det_mul`](lean:D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.mat2_det_mul)、[`unread_state_orthogonal_projection`](lean:D5/S3/Observer/Conditioning/UnreadStateOrthogonalProjection.unread_state_orthogonal_projection)、[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)、[`pinching_discarded_coherence_mass`](lean:D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass)）：整数 $2\times 2$ 矩阵的行列式保持乘法。对有限维复矩阵上的有限完备正交投影族，未读捏合是幂等、自伴的希尔伯特—施密特正交投影，其像恰为满足 $P_i X P_j=0$（$i\ne j$）的矩阵。每个 $X$ 分解为捏合部分与正交残差，两者的平方范数之和等于 $X$ 的平方范数。在计算基下对单比特进行捏合时，丢弃部分的平方范数等于同一基下两个副对角矩阵元的模方之和。
4. **沃尔什八通道崔矩阵、轴置换不动槽平方律、凯莱单位圆与划分商分解**（[`walsh_eight_channel_and_choi`](lean:D5/S3/Quantum/Measurement/Dephasing/UnreadProjectiveComposition.walsh_eight_channel_and_choi)、[`fixed_cell_count`](lean:D5/S3/Quantum/AURICOmega/Klein64/PhysicalReadoutPermutations.fixed_cell_count)、[`cayley_circle_unit`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_circle_unit)、[`target_factors_iff_continuous_partition`](lean:D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition)）：八维计算基接沃尔什基捏合将 $X$ 映为 $\operatorname{tr}(X)\mathbf I_8/8$，其崔矩阵为 $\mathbf I_{64}/8$，秩为 $64$。全部 $64$ 个分支算子非零、两两希尔伯特—施密特正交，平方范数均为 $1/8$。对有限且相等可判定的标签集，若标签置换 $\sigma$ 与有序对置换 $\pi$ 满足 `Compatible π σ`（对每个 $(i,j)$，$\pi(i,j)$ 为 $(\sigma(i),\sigma(j))$ 或其反序），且 $\pi^3=\mathrm{id}$，则 $\pi$ 的不动有序对数等于 $\sigma$ 的不动标签数的平方。对整数对 $(p,q)\ne(0,0)$，有理凯莱坐标的平方和等于 $1$。设 $X$ 非空，且读出与目标概念同以 $X$ 为定义域。目标可经读出分解（存在从读出的陪域到目标类型的恢复函数）当且仅当它从读出的划分拓扑到离散目标空间连续。
:::

::: proof
第 1 款核验长除不变量、自槽深度归纳与非预期反例；第 2 款由齐肯多夫自动机、黄金线程间隔与四元数整除门证出；第 3 款展开 $2\times 2$ 行列式与正交投影迹恒等式；第 4 款由平坦沃尔什基、相容性与 $\pi^3=\mathrm{id}$ 下的不动有序对刻画、二平方恒等式与商拓扑原像证毕。完整证明由 Lean 内核检验。
:::

编译管线的第三道关卡在适用的内核中推迟进位合拢，第四道关卡在有界窗口内执行**翻译等价性验证（Translation Validation）**（三转二进位暂存模 $2^{64}$ 恒等式与 `192 → 3` 编译核逐比特核验属 **`手工推导` / `NUM`**；华莱士进位暂存加法树［Wallace 1964］与编译器翻译验证［Pnueli, Siegel & Singerman 1998; Leroy 2009］属 **`文献结果`**；`Posit[X]` 进位槽与保留源语义且受编码位宽约束的 `PRIME_ZECK64` 算术下降属 **`MODEL`**）：

1. **Pass 3 · 算术进位链切断：`Posit[X]` 三转二进位暂存折叠与保留源语义且受编码位宽约束的 `PRIME_ZECK64` 光滑有理降级（`手工推导` / `NUM` + `文献结果` + `MODEL`）**：
   - **多操作数整数累加 `a + b + c + ...` $\longrightarrow$ `Posit[X]` 进位暂存对 $(R, Q)$**：沿用 §38.43 所选的行波进位基线，每个 `+` 采用的加法器最长进位路径从 `bit 0` 逐级到 `bit 63`。编译器引入辅助扩域槽 **`[Posit X = Q]`**，将 $a,b,c,R,Q\in\mathrm{u64}$ 的模 $2^{64}$ 三输入加法直接改写为零进位链传播的 $O(1)$ 门深局部三端口布尔砖（华莱士 3:2 压缩器）：

     $$
     R \;:=\; a \oplus b \oplus c \quad (\text{本位空间余数}), \qquad Q \;:=\; \bigl((a\mathbin{\&}b)\mathbin{|}(b\mathbin{\&}c)\mathbin{|}(a\mathbin{\&}c)\bigr) \ll 1 \quad (\text{暂存辅助槽 }[X]\text{ 的进位商}), \tag{38.44.2}
     $$

     式（38.44.2）中的左移为 `u64` 字内左移，舍弃从 `bit 63` 移出的最高进位。将各字解释为无符号整数，对一切 $a, b, c \in \mathrm{u64}$ 严格满足模 $2^{64}$ 守恒恒等式 **$(R + Q) \bmod 2^{64} \equiv (a + b + c) \bmod 2^{64}$**（例如全 `1` 强级联三元组 `(0xFFFF..., 0xFFFF..., 0xFFFF...)` 析出 $R = \mathtt{0xFFFFFFFFFFFFFFFF}$、$Q = \mathtt{0xFFFFFFFFFFFFFFFE}$，按模 $2^{64}$ 合拢为 $\mathtt{0xFFFFFFFFFFFFFFFD}$；特征常数三元组 `(42, 2730, 65)` 析出 $R = 2753$、$Q = 84$，合拢为 $2753 + 84 = \mathbf{2837} = 42 + 2730 + 65$）！对 $k$ 个 $W$ 位操作数，逐次使用行波加法器的门深为 $\Theta(k + W)$（相邻加法器的进位在时间上重叠，最长路径沿操作数与位两个方向单调前进），逐次使用树形超前进位加法器则为 $O(k\log W)$。平衡进位暂存树逐层使用 $O(1)$ 门深的压缩器，末级采用树形超前进位加法器时，总门深为 $O(\log k + \log W)$。最后一次进位合拢 `R + Q` 返回完整的 64 位字 $(R + Q) \bmod 2^{64}$ 并消隐辅助槽 `Q`。独立的八位 `PEXT`/`PDEP` 窗口用于交换母子摘要。
   - **光滑分数乘除与约分 `(a * b) / gcd(a, c)` $\longrightarrow$ `PRIME_ZECK64` 视图**：对因子落在有限素数基内的有理与量纲核（[§38.39.3](ch38-s39-u64-carry-free-tensor-fractran-and-prime-zeckendorf-encoding.md#sec-ch38-39-3)、[§38.41](ch38-s41-oqrc-oqr64-engineering-applications-and-three-prototypes.md)），单字降级还须满足式（38.39.5）的 `PrimeZeck64` 编码预算：各输入的规范极简前缀编码长度 $L$ 与精确输出的编码长度 $L'$ 均不超过 64 位（含封口位）。只有源运算本身采用等价的精确语义，或已证明对接纳的所有输入保留源整数位宽、中间溢出行为及可观察的结果与错误，才使用 `11`-自定界素数指数运算替代硬件 `DIV`。例如，若 `uint64_t` 乘积按模 $2^{64}$ 回绕且 $a=b=c=2^{32}$，源表达式得 $(2^{64}\bmod 2^{64})/2^{32}=0$，精确指数运算得 $2^{32+32-32}=2^{32}$。各输入与精确输出都只用到素数 2，编码均符合预算。无法证实等价性或遇到基外因子时，保留经验证的宿主路径。仅编码超宽时，可按 §38.39 溢写至多字 `List u64` 存储或保留宿主路径。

2. **Pass 4 · 翻译等价性验证实例：嵌套 `3 × 64 = 192` 步带分支邻域循环编译为 `3` 轮无分支 `OQR-64` 内核（`手工推导` / `NUM`）**：
   考察一段典型的双区异构三维场传统程序：外层循环 `repeatSteps 3`，内层 `for idx in 0..63` 先读取四向边界保护邻域波 `nbrWave = a[x-1] || a[x+1] || a[y-1] || a[z-1]`，再执行区域分支 `if chairBodyMask[idx] then nxt[idx] = a[idx] ^ nbrWave else nxt[idx] = a[idx] | nbrWave`（即在 `56-bit` `Chair44` 躯体区 $M_{\mathrm{body56}} = \mathtt{0x33FF33FFFFFFFFFF}$ 用上一轮的邻域值做异或混合，在右上前 `8-bit` 二进制窗口区执行单调或门吸收）：
   - **串行单头解释器**必须执行 $3 \times 64 = \mathbf{192}$ 次带条件分支与边界判断的单格循环迭代；
   - **SSA 空间升维编译器**自动将内层 64 次循环连同 `if/else` 折叠为 **`1` 轮无分支位棋盘内核**（未共享树展开含 `17` 条 SSA 位指令；对公共子表达式 `nbrWave` 的 `7` 条移位或指令做标准 DAG 共享后，每轮含 **`10` 条无分支位指令**：`4` 条 `SHIFT_WALL` $+$ `3` 条 `OR64` $+$ `1` 条 `XOR64` $+$ `1` 条 `OR64` $+$ `1` 条 `MUX64`），整段三步程序仅跑 **`3` 轮逻辑更新**！
   - **逐比特零差异核验**：两种执行器都读取上一轮状态，并将结果写入独立的下一轮缓冲区。此例两分支仅含整字异或与或运算，在所有槽位上均可安全先求值。由于每条 `SHIFT_WALL` 与 `MUX64` 在全部 $64$ 个比特槽位上均与串行边界判断及 `if/else` 语义逐位同构，对任意初态 $w_0 \in \mathrm{u64}$ 恒有 `Serial_Out XOR OQR64_Out == 0x0000000000000000`（在四组代表性测试场 `0x0000000000000001`、`0x0123456789ABCDEF`、`0xAAAAAAAAAAAAAAAA`、`0xCC00CC0000200001` 上全部逐比特精确验证，见 [@ex-ch38-spatial-lifting-compiler-audit]）。

::: {.viz src="imperative-to-oqr64-spatial-compiler-sandbox" preset="posit-carry-save" height="500"}
`Posit[X]` 三转二模字长进位暂存折叠（`OMEGA//OQR-COMPILER` · `posit-carry-save`）：将三输入加法 $(a, b, c) \in \mathrm{u64}^3$ 拆为本位空间余数 $R$ 与暂存进位商 $Q$，满足 $(R + Q) \bmod 2^{64} \equiv (a + b + c) \bmod 2^{64}$（如 `(42, 2730, 65) ↦ (2753, 84) ↦ 2837`）（`NUM` / `MODEL`）。
:::

若移除边界防护导致结果变化，翻译验证器会显示输出异或值，并标出首次产生差异的轮次。

::: {.viz src="imperative-to-oqr64-spatial-compiler-sandbox" preset="translation-verifier" height="500"}
有界窗口翻译等价验证（`OMEGA//OQR-COMPILER` · `translation-verifier`）：将 `3 × 64 = 192` 步带分支四邻域循环折叠为 `3` 轮无分支 `OQR-64` 逻辑更新（CSE 共享 `10` 条／未共享 `17` 条 SSA 位指令），核验 `Serial_Out XOR OQR64_Out == 0` 及故障注入定位（`NUM` / `MODEL`）。
:::

---

## 38.44.3 传统程序语法空间化编译对照表与 $\mathbf{NC}$ 对比 $\mathbf{P}$-完全的双轨混合编译边界 {#sec-ch38-44-3}

在标准的对数空间归约下，一般布尔电路求值问题（CVP）属于 $\mathbf{P}$-完全问题。若它存在一致的多项式规模、多对数深度电路族，则 $\mathbf{P} = \mathbf{NC}$。这是对一般输入电路的条件性结论。固定宽度内核的编译与调度仍须逐例分析（Greenlaw、Hoover 与 Ruzzo，1995，`文献结果`）。

| 传统程序语法构造 | 传统串行耗时根源 | `OQR-64` / `ChairTile64` 编译目标 | 有界窗口内时间深度变化 | 适用前提与双轨混合编译分流策略 |
| :--- | :--- | :--- | :--- | :--- |
| **数据并行与三维邻域循环**<br>`for i: out[i] = f(a[i±k])` | $O(N)$ 单指针排队迭代 | **六向边界保护移位 $+$ 位逻辑齐射**<br>同尺度跨块另行交换上一轮 `16` 位边界面 | 单字 `64` 格压至 **一轮逻辑更新**<br>（多字按活跃波前位图并行） | 迭代间无随机远距写冲突；最契合场仿真、模板滤波与规则网格推理 |
| **循环内数据相关分支**<br>`if (c[i]) A else B` | 分支预测失败冲刷流水线 | **无分支正交混合指令 `MUX64`**<br>`B ^ (M & (A ^ B))` | **固定次数的整字运算**（零控制流跳转） | 两分支在每个槽位上均可安全先求值。否则保留并验证逐槽位分支保护 |
| **多操作数累加与内积链**<br>`sum = a + b + c + ...` | 所选行波进位基线中，每个 `+` 的最长进位路径跨整字 | **`Posit[X]` 模字长进位暂存对 `(R, Q)`**<br>最终单次合拢返回完整字 $(R + Q) \bmod 2^{64}$ | $k$ 项串加采用行波／树形超前进位时门深分别为 $\Theta(k + W)$／$O(k\log W)$。平衡暂存树加一次树形超前进位合拢为 **$O(\log k + \log W)$** | 契合定点累加与位切片逻辑网；高精度连续超越浮点仍路由至宿主 FPU |
| **有限状态串行递推循环**<br>`for t in 0..T-1: s = f(s)` | 表观逐步推进需 $T$ 次转移 | **单 `u64` $8\times 8$ 布尔超算符矩阵**<br>平方倍增并复合选定幂以求 $\mathbf{\Lambda}_f^T$ | 由 $O(T)$ 步折叠为 **$O(\log_2 T)$ 次矩阵乘法** | 所有允许的初态都属于同一状态集。该集合至多包含八个互异编码的状态，且每次转移都留在集合内 |
| **光滑有理乘除与约分**<br>`(a * b) / gcd(a, c)` | 宿主可能执行 `DIV`，并按源语义处理固定位宽溢出 | **`PRIME_ZECK64` 素数指数舱步进**<br>`11`-自定界指数加减与极值比较 | 在满足等价性时可省去硬件 `DIV` | 须证实保留源位宽与溢出语义，且因子在有限基内、各输入与精确输出的规范编码均不超过 64 位（§38.39）。无法证实等价性或遇到基外因子时走经验证的宿主路径。仅编码超宽时可溢写至多字 `List u64` 或走宿主路径。一般大互素整数的非结构化加法保留在标量 ALU |
| **动态指针链**<br>`p = p->next` | 下一次读取的地址来自前一次读取 | **保留于宿主 CPU 标量路径** | 逐次读取的实现有 $T$ 层依赖 | 当编译器无法证明可并行变换且有收益时，保留原调度 |

结合前缀扫描是另一种编译方案。它要求步进摘要的表示经过验证，复合运算满足结合律，并保持源递推的顺序和语义。分派器估算包括摘要复合在内的扫描成本，只有成本合适时才选用该方案。

该模型采用双轨 AOT/JIT 编译。空间模板、纯分支、进位暂存累加器，以及满足打包矩阵或扫描条件的递推，可送往经翻译验证的 `OQR-64` 内核。操作系统 I/O 和未经证明可重排的动态指针链由宿主执行。

::: {.viz src="imperative-to-oqr64-spatial-compiler-sandbox" preset="nc-pcomplete-dispatch" height="500"}
双轨混合编译分流与依赖边界（`OMEGA//OQR-COMPILER` · `nc-pcomplete-dispatch`）：依据各内核已核实的数据依赖及估算实现成本，将可并行空间模板、纯 `MUX64` 分支、进位暂存累加与有界状态递推派发至 `OQR-64` 轨，其余动态指针链与系统 I/O 保留于宿主路径（`MODEL`）。
:::

---

## 38.44.4 空间升维编译器模型 $\mathfrak{K}_{\mathrm{Lift64}}$、零浮点翻译验证账本、开放编译课题与四层认识论封账 {#sec-ch38-44-4}

我们将传统程序至 `OQR-64` 的四步空间升维编译与翻译验证体系封装为正式架构模型，并汇总零浮点核验账本与认识论边界：

::: {.definition #def-ch38-spatial-lifting-oqr64-compiler-model title="传统程序至 OQR-64 / ChairTile64 的四步空间升维与双轨混合编译器模型（MODEL）"}
在本书 **`MODEL`** 编译原理与软硬件协同层中，**`OQR-64` 空间升维混合编译器**定义为五元组

$$
\mathfrak{K}_{\mathrm{Lift64}} \;:=\; \bigl(\mathcal{P}_{\mathrm{SSA/QR}},\; \mathcal{L}_{\mathrm{MUX/Wall/\Lambda}},\; \mathcal{C}_{\mathrm{CSA/Zeck}},\; \mathcal{V}_{\mathrm{TransVal}},\; \mathcal{D}_{\mathbf{NC}/\mathbf{P}}\bigr), \tag{38.44.3}
$$

其中：

1. **SSA 商余依赖分流器 $\mathcal{P}_{\mathrm{SSA/QR}}$**。按定义—使用边调度可安全移动的纯 SSA 值运算。只有已证明可交换时才并入同一波次，并保留无法消除的内存依赖和可观察效果的源程序顺序。
2. **控制流空间升维器 $\mathcal{L}_{\mathrm{MUX/Wall/\Lambda}}$**：将可安全先求值两分支的条件表达式编译为 $\mathsf{MUX}_{64}$，其余情形保留逐槽保护。空间邻域循环在砖内使用五枚显式掩码与 $-Z$ 方向的无符号右移截断保护六向边界，跨同尺度砖另行交换上一轮边界面。若串行递推的所有允许初态均在同一状态集内，集合包含至多八个互异编码的状态且对转移封闭，则将该递推编译为单 `u64` $8\times 8$ 超算符矩阵 $\mathbf{\Lambda}_f$ 的 $O(\log_2 T)$ 快速幂；
3. **免进位算术下降器 $\mathcal{C}_{\mathrm{CSA/Zeck}}$**：将多操作数累加链下降至 `Posit[X]` 进位暂存对 $(R, Q)\in\mathrm{u64}^2$ 并延迟进位合拢，直至最终返回完整的 64 位字 $(R + Q) \bmod 2^{64}$。光滑有理核仅在精确指数运算经证实保留源整数位宽与溢出语义、因子在有限基内且各输入及精确输出的规范 `PrimeZeck64` 编码均不超过 64 位（§38.39）时，才下降至单字 `PRIME_ZECK64`。无法证实等价性或遇到基外因子时，保留经验证的宿主路径。仅编码超宽时，可溢写至多字 `List u64` 或保留宿主路径。
4. **有界窗口翻译等价核验器 $\mathcal{V}_{\mathrm{TransVal}}$**。比较有界窗口内的源与目标语义。对已求得的整字结果检查 `Serial_Out XOR OQR64_Out == 0`。另核对可观察的内存结果、效果及其顺序与错误，包括受保护求值时各槽选中分支的行为。
5. **$\mathbf{NC}$ 对比 $\mathbf{P}$-完全混合分流器 $\mathcal{D}_{\mathbf{NC}/\mathbf{P}}$**：根据各内核已核实的数据依赖及估算的实现成本，在 `OQR-64` 协处理轨与宿主标量或 FPU 轨之间选择。
:::

::: {.example #ex-ch38-spatial-lifting-compiler-audit title="192 步带分支三维循环编译至 3 轮无分支内核、Posit[X] 进位暂存模 2⁶⁴ 等价与 u64 8×8 超算符 42/64 步对数折叠的零浮点精确账本（手工推导 / NUM）"}
本节编译原型的三大翻译等价性定理与精确输出见证均经零浮点 64 位整数与位运算完备核实（`手工推导` / `NUM`）：

| 编译核验关卡 | 源程序规格与测试输入 | `OQR-64` 编译目标与零浮点精确核验结果 |
| :--- | :--- | :--- |
| **Pass 1–2 · 循环＋分支空间升维** | `repeatSteps 3` $\times$ `for 0..63` 四邻域 `if chairBodyMask` `XOR`/`OR` | **`192` 步**串行分支循环 $\to$ **`3` 轮**无分支内核（DAG 共享 `10` 条／未共享 `17` 条 SSA 位指令） |
| **Pass 4 · 翻译逐比特等价性** | 掩码 `0x33FF33FFFFFFFFFF`，初态 `{0x1, 0x0123456789ABCDEF, 0xAAAA..., 0xCC00CC0000200001}` | 全部测试场（及任意 `u64` 初态）严格满足 **`Serial_Out == OQR64_Out`**（异或差恒为 `0x0`） |
| **Pass 3 · `Posit[X]` 进位暂存切断** | `(0xFFFF..., 0xFFFF..., 0xFFFF...)`、`(0x1234..., 0xFEDC..., 0x0F0F...)`、`(42, 2730, 65)` | `(42, 2730, 65)` 析出 $(R, Q) = (2753, 84)$，最终合拢返回完整的 64 位结果 $2753 + 84 = \mathbf{2837}$；三组样例均满足式（38.44.2）对全部 $(a,b,c)\in\mathrm{u64}^3$ 的恒等式 **$(R+Q)\equiv(a+b+c)\pmod{2^{64}}$** |
| **Pass 2 · 串行递推超算符折叠** | $f = [3,6,1,5,2,7,4,5]$（一条含两个瞬态状态的入链 $0 \to 3 \to 5$，及 $5 \leftrightarrow 7$ 二拍环、$1 \to 6 \to 4 \to 2 \to 1$ 四拍环），$T = 42$ 与 $T = 64$ | $\mathbf{\Lambda}_f = \mathtt{0x2010800420024008}$；`6` 次布尔矩阵平方得到 $\mathbf{\Lambda}_f^{64}$，$T=64$ 输出 **`[5,1,2,7,4,5,6,7]`**；复合 $\mathbf{\Lambda}_f^{32}\odot\mathbf{\Lambda}_f^8\odot\mathbf{\Lambda}_f^2$，$T=42$ 得 **`[5,4,6,7,1,5,2,7]`**，两者均与全部 `8/8` 初态的串行结果一致 |
:::

::: {.problem #prob-ch38-llvm-mlir-spatial-lifting-and-alias-analysis title="生产级 LLVM/MLIR 自动空间升维成本模型、任意指针别名静态消解与超 16 态递推压缩边界（OPEN）"}
将本节有界窗口空间升维编译原型扩展为通用工业级编译器时，三项核心编译技术课题严格保持开放（`OPEN`）：

1. **真实 C/Rust 代码中的指针别名分析（Pointer Aliasing）与跨块数据布局自动重排**：生产级命令式程序广泛混用任意堆指针与动态步幅切片；在不要求程序员手工改写为无指针数组的前提下，静态证明无跨远距写冲突并将一维数组自动重排为 `ChairTile64` 内存布局的精确边界与编译耗时仍属开放课题；
2. **LLVM / MLIR 双轨混合分流的硬件精确成本模型**：在真实微架构上自动权衡 `PEXT`/`PDEP` 打包转换成本、寄存器压力与 `OQR-64` 位并行收益，防止在短循环或内存带宽受限核上产生负加速（Slowdown），尚待实测标定；
3. **超过 $16$ 态的递推压缩**。$9$ 至 $16$ 个状态的确定性递推不需要分块：半字表把 $16$ 个状态上的任意自映射装进一个 `u64`，这是单字的上限；可逆递推（双射）用莱默码可以到 $19$ 态（定宽字段）与 $20$ 态（阶乘进位制），$20$ 是单字的上限（[§38.44.1](#sec-ch38-44-1)，`手工推导` / `NUM`）；非确定性的转移关系仍以 $8 \times 8$ 布尔矩阵为限。状态数更多时，是否值得采用分块存储或利用转移图的稀疏性，取决于具体转移函数与实现成本；半字表复合、置换码复合与布尔矩阵乘法在真实微架构上的相对成本本节没有测量，置换码复合的最小代价也只有上下界（[§38.44.1](#sec-ch38-44-1)），下面三个问题没有确定。其一，$n = 16, \dots, 20$ 时六输入查找表的最少层数与个数：两种莱默写法都至少三层，个数至少为输出的位数，已有构造在定宽写法用 $15$ 至 $16$ 层，在阶乘进位制用 $43$ 至 $50$ 层。其二，$n$ 增长时，莱默写法的复合（等价地，解码，或计数递推 $M_{j+1} = M_j + [M_j + c_j < v]$）能否用多项式规模的常数深度阈值电路或扇入为二的对数深度电路完成；已知它可以在对数空间内完成，而对任何素数 $p$，由与或非门和模 $p$ 计数门组成的多项式规模常数深度电路都做不到。其三，允许 `popcount`、`PDEP` 或乘法时，能否用与 $n$ 无关的固定条数的字运算完成；只用加减、按位运算与移位时不能。
:::

::: {.remark #rem-ch38-spatial-lifting-compiler-epistemic-boundary title="SSA 中间表示、无分支位掩码、进位暂存树、翻译验证与 NC/P-完全复杂性文献归属及四层认识论封账"}
本节严格执行全书四层认识论边界契约（对应原始命题总账 **[A197](appendix-a-s03-verbatim-ledger.md#sec-appendix-a-verbatim-ledger)**［`TURN-206`］；外部编译原理、计算机算术与并行复杂性文献单列于第 3 款，工业级 LLVM/MLIR 别名消解与成本模型保持第 4 款及 [@prob-ch38-llvm-mlir-spatial-lifting-and-alias-analysis] 的 `OPEN` 状态）：

1. **机器验证内核锚点（本版锁文件解析出的提交）**：[@thm-ch38-spatial-compiler-omega-axiom-free-anchors] 的 $8$ 项零公理声明（蓝色 **`LEAN ✓ · 无公理`**，官方公理列表全为 `[]`）与 [@thm-ch38-spatial-compiler-carrysave-validation-anchors] 的 $14$ 项通用冻结声明（组级绿色 **`LEAN ✓`**，渲染为 `LEAN ✓ · 依赖公理`）严格覆盖其各自陈述的定理结论；
2. **零浮点精确编译原型与翻译等价账本（`手工推导` / `NUM`）**：`192` 步带分支四邻域循环编译为 `3` 轮无分支 `OQR-64` 内核（DAG 共享 `10` 条／树展开 `17` 条指令）并在 `Chair44` 掩码 `0x33FF33FFFFFFFFFF` 下逐比特等价、`Posit[X]` 三转二进位暂存在式（38.44.2）的字长表示下满足 $(R + Q) \equiv (a + b + c) \pmod{2^{64}}$，合拢返回完整字 $(R + Q) \bmod 2^{64}$（如 `(42, 2730, 65) ↦ (2753, 84) ↦ 2837`），以及单字超算符 $\mathbf{\Lambda}_f = \mathtt{0x2010800420024008}$ 经 $\mathbf{\Lambda}_f^{32}\odot\mathbf{\Lambda}_f^8\odot\mathbf{\Lambda}_f^2$ 复合得到 `T = 42` 的输出（`[5,4,6,7,1,5,2,7]`）与六次布尔矩阵平方得到 `T = 64` 的输出（`[5,1,2,7,4,5,6,7]`），两者与 `8/8` 初态的串行结果一致（[@ex-ch38-spatial-lifting-compiler-audit]），均由正文精确 64 位算术完备证出；$16$ 态半字表的单字上限、$17$ 至 $20$ 态置换的单字写法及其算例与核对范围（[§38.44.1](#sec-ch38-44-1)）同属此层；
3. **外部编译原理、计算机算术与并行复杂性文献归属（文献结果，未在本书形式化）**：静态单赋值（SSA）形式归属 R. Cytron, J. Ferrante, B. K. Rosen, M. N. Wegman & F. K. Zadeck（*ACM TOPLAS*, 1991）；多面体与循环向量化依赖分析归属 L. Lamport（1974）与 R. Allen & K. Kennedy（*Optimizing Compilers for Modern Architectures*, 2001）；无分支位选择与并行前缀递推倍增归属 P. M. Kogge & H. S. Stone（1973）、G. E. Blelloch（1990）与 H. S. Warren Jr.（2012）；3:2 进位暂存加法树（CSA）归属 C. S. Wallace（*IEEE Trans. Electron. Comput.*, 1964）；编译器翻译验证与机械化验证后端归属 A. Pnueli, M. Siegel & E. Singerman（*TACAS*, 1998）与 X. Leroy（*CACM*, `CompCert`, 2009）；$\mathbf{NC}$ 类与 $\mathbf{P}$-完全内禀串行边界归属 N. Pippenger（1979）、R. E. Ladner（1975）与 R. Greenlaw, H. J. Hoover & W. L. Ruzzo（*Limits to Parallel Computation: P-Completeness Theory*, Oxford University Press, 1995）；
4. **空间升维编译架构诠释与开放系统课题（`MODEL` / `OPEN`）**：五元混合编译架构 $\mathfrak{K}_{\mathrm{Lift64}}$（[@def-ch38-spatial-lifting-oqr64-compiler-model]）将编译器诠释为剥离三种纸带伪时间的“时间提纯器”属 **`MODEL`**；通用指针别名自动消解、微架构精确成本模型与超过 $16$ 态的递推压缩严格保持红色 **`OPEN`**（[@prob-ch38-llvm-mlir-spatial-lifting-and-alias-analysis]）。
:::

---

本节的实例用掩码移位和 `MUX64` 取代显式逐格扫描，用模字长 `(R, Q)` 暂缓进位传播，并用平方倍增与选幂复合求八态转移的幂。每项变换保留的依赖关系决定了对应模型中的深度。执行路径还取决于可用实现的成本。

既然旧有的命令式代码需要经过这样一场空间升维才能脱去一维纸带的外壳，一个更加迷人的语言设计问题自然水到渠成：**倘若我们直接为 `OQR-64` 与 `ChairTile64` 量身定制一门高层同像源语言，它在计算机科学史上的最近亲是谁？** 下一节（[§38.45](ch38-s45-ortholisp64-pointer-free-homoiconic-ternary-lisp-on-u64.md)）将揭示麦卡锡 1958 年的 **LISP** 如何早已触及寄存器位域赋义与 `Code == Data` 克莱因穿喉本相、却因二元 `cons` 堆指针追逐跌回一维纸带，并给出 **`OrthoLisp-64`** 的有界单字模型（`52 + 12 = 64 bits`）。该模型的求值无需堆回收。

<a id="oqr-compiler-full-lab"></a>

::: {.viz src="imperative-to-oqr64-spatial-compiler-sandbox" height="620"}
完整实验室（`OMEGA//OQR-COMPILER`）：串联五张空间升维编译实验卡——`cfg-spatial-lift`（`192` 步带分支四邻域循环折叠为 `3` 轮无分支更新，并列出六向受保护移位规则）、`posit-carry-save`（`Posit[X]` 模 $2^{64}$ 三转二进位暂存 `(42, 2730, 65) ↦ (2753, 84) ↦ 2837`）、`superop-squaring`（单字 $8 \times 8$ 超算符 `0x2010800420024008` 的 $T = 42 / 64$ 快速幂）、`translation-verifier`（`10` 条 CSE 共享 SSA 指令的有界翻译等价验证）及 `nc-pcomplete-dispatch`（双轨混合编译分流）；支持三维旋转、精确读数与 `OPEN` 边界核查。
:::
