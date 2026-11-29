# 第三章 黎曼零点谱底座：费耶尔碰撞、兰道围道与候选零点窗 {#sec-ou-ch03}

[第二章](ch02-quaternion-clocks-and-haar-zeros.md)用一个极其诱人的结果收尾：借助十九点贝伦德球壳的 $22$ 个有理独立频率，沿密度为 $1/(2\pi)$ 的正黎曼零点子序列做无权平均，即可复现整个标准模型规范群的哈尔积分。然而老练的解析数论学家和物理学家都会在同一秒提出尖锐质疑：**无穷远处的等分布极限是一回事，有限截断高度 $T$ 下的定量相位抵消、四阶碰撞矩与真实零点窗口的选点行为则是另一回事！**

本章正式摊开第一卷最底层的解析数论谱底座，并同时把**形式化证明的疆界**与**有限物理窗的实算证据**放在一张对照图上。我们按四步层层推进：

1. 先明确界定经典黎曼猜想（RH）与狄利克雷广义黎曼猜想（Dirichlet GRH）的**外部形式化事实状态**，用 Lean 4 冻结定理立起费耶尔临界差额与凯莱单位圆判据，再借 theta 提升说明算术核如何接到谱内积，并核对经典特化仍保留的二次素数余项；
2. 再沿 `trureturing@dev` 冻结的四条核心解析定理，完整走通“调和权配对矩比 $\to$ 倒高度与周期相位亏损 $\to$ 无条件兰道左右竖边积分界 $\to$ 调和加权零点谱的高斯硬碰撞极限 $1/\sqrt{\pi}$”的严密链条，并求出固定原弧模态的截断端点项；
3. 随后把镜头拉进具体的有限零点窗口，展示第 $11431$ 枚零点在 $[10000, 12999]$ 中的中点隔离、费耶尔对角占比、最大额外配对份额与有限观察半径（$111521$ / $111532$），以及第 $8236$ 与第 $8359$ 枚零点如何踏入三物理窗口筛选；
4. 最后毫不粉饰地划出**全局调和平均界**与**单枚零点双钟选点**之间仍未合龙的比较定理鸿沟。

## 3.1 RH 与狄利克雷 GRH：外部形式化状态、费耶尔—凯莱判据与 theta 提升 {#sec-ou-3-1}

按[前言](README.md#rem-ou-epistemic-contract)立下的六层认识论诚实契约，我们在动用任何带 `RiemannHypothesis` 前提的定理之前，先清点它的外部形式化凭证（`EXT-LEAN`）：

- 经典黎曼猜想与狄利克雷广义黎曼猜想的 Lean 形式化主仓库由 Lean 社群维护。[leanprover-community/riemann-hypothesis](https://github.com/leanprover-community/riemann-hypothesis)
- **权威出处与联合认证**：Levent Alpöge 于 2026 年 11 月 20 日公布覆盖经典黎曼猜想（RH）与有理数域 $\mathbb{Q}$ 上全体狄利克雷 $L$ 函数广义黎曼猜想（Dirichlet GRH）的 Lean 4（`v4.33.1`，共 $175{,}187$ 个模块）形式化证明；2026 年 11 月 21 日，Lean FRO 与 Mathlib Initiative 发表[联合声明](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)，确认经 `comparator` 与 `con-leche --compare` 双重核验，该证明导出的终端命题与纯 Mathlib 陈述 `RiemannHypothesis` 完全一致。
- **独立重放与公理边界**：组织镜像与可复现构建仓库 [`the-omega-institute/riemann-hypothesis`](https://github.com/the-omega-institute/riemann-hypothesis) 的源码静态扫描与公理审计证实全库零 `sorry`、零 `admit`、零自定义公理，公理闭包仅为 Lean 标准三公理 $\{\mathrm{propext}, \mathrm{Classical.choice}, \mathrm{Quot.sound}\}$，并已通过多支独立团队在 `leanchecker`、`lean4lean`、`nanoda` 与 `con-leche` 上的全模块重放。
- **本书的严格书写纪律**：因该外部工程尚未冻结进入 `the-omega-institute/trureturing@dev`，**RH 与狄利克雷 GRH 本身不佩戴本书的绿色 `lean=` 徽章**；同时，其范围严格止于 $\mathbb{Q}$ 上的 $\zeta(s)$ 与狄利克雷 $L$ 函数——戴德金 $\zeta_K$ 函数的扩展黎曼猜想（ERH）、自守 $L$ 函数的全广义黎曼猜想（Grand RH）、零点单重性、蒙哥马利 GUE 对关联、希尔伯特—波利亚算子以及物理大统一假说均保持 `OPEN` 或 `MODEL`。

在 `trureturing@dev` 内部，下列 Lean 4 冻结定理直接把经典 RH 等价地改写为两道几何—分析刚性判据：一侧是实轴上积分曼戈尔特（Mangoldt）余项 $U(x)$ 相对第一李质量包络 $M\sqrt{x}$ 的**对数平方费耶尔差额**，另一侧则是复平面上凯莱变换把临界线 $\operatorname{Re} s = \frac{1}{2}$ 精确卷成单位圆的**零径向亏量准则**。

下面的算子条件把逐点临界线条件提升为真正的无限维算子恒等式，但其希尔伯特空间与对角算子都以完整零点数据为输入；该定理本身不构造这组数据及额外的覆盖证明。要由此获得独立的希尔伯特—波利亚路线，仍须从不预设零点位置的算术或几何构造出发，建立相应的谱识别与酉性。外部 RH 证明并未替代这一构造问题。

::: {.theorem #thm-ou-ch03-fejer-gap title="曼戈尔特费耶尔临界差额与凯莱单位圆临界线判据" lean="D5/S3/Weil/Mertens/IntegratedExplicit/MangoldtFejerGap.rh_iff_eventually_fejer_gap D5/S3/Midline/Cayley/CayleyCriticalLineZetaCriterion.cayley_critical_line_zeta_criterion D5/S3/Midline/Cayley/ZeroHilbertCayleyUnitarity.cayley_unitarity_defect_formula_on_zero_hilbert_space"}
1. **费耶尔临界差额充要判据**（[`rh_iff_eventually_fejer_gap`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/MangoldtFejerGap.rh_iff_eventually_fejer_gap)）：记第一李质量 $M := \mathrm{firstLiMass} = 2 + \gamma_{\mathrm{EM}} - \ln(4\pi)$，记 $U(x)$ 为完整积分曼戈尔特余项。经典黎曼假设（`RiemannHypothesis`）成立，当且仅当对每个实数 $c < \frac{1}{48}$，存在充分大的门槛使所有充分大的实数 $x$ 均满足

   $$
   U(x) \;\le\; M\sqrt{x} - c\,(\log x)^2.
   $$

2. **凯莱单位圆临界线判据**（[`cayley_critical_line_zeta_criterion`](lean:D5/S3/Midline/Cayley/CayleyCriticalLineZetaCriterion.cayley_critical_line_zeta_criterion)）：对一切复数 $s \in \mathbb{C}$，凯莱系数 $\mathrm{cayleyCoefficient}(s)$ 满足单位圆条件

   $$
   \bigl|\mathrm{cayleyCoefficient}(s)\bigr| = 1 \;\Longleftrightarrow\; \operatorname{Re} s = \frac{1}{2};
   $$

   且经典黎曼假设（`RiemannHypothesis`）成立，当且仅当对每一个满足 $\zeta(\rho) = 0$、$\rho \neq 1$ 且对一切自然数 $n$ 有 $\rho \neq -2(n + 1)$ 的非平凡零点 $\rho \in \mathbb{C}$，其对数径向亏量恒为零：

   $$
   \mathrm{logarithmicRadialDefect}(\rho) = 0.
   $$

3. **零点希尔伯特空间上的酉性判据**（[`cayley_unitarity_defect_formula_on_zero_hilbert_space`](lean:D5/S3/Midline/Cayley/ZeroHilbertCayleyUnitarity.cayley_unitarity_defect_formula_on_zero_hilbert_space)）：给定库中的 `ZeroData` 数据 $Z$，其中互异零点为 $\rho_n$，正解析重数为 $m_n$；额外假设第二款所量化的每个非平凡零点都等于某个 $\rho_n$。令 $I_Z=\{(n,k)\in\mathbb N^2:k<m_n\}$，$H_Z=\ell^2(I_Z;\mathbb C)$，$e_{n,k}$ 为标准单位向量。在 $H_Z$ 上，系数 $c_n=(\rho_n-1)/\rho_n$ 定义有界对角算子 $C_Z$，且

   $$
   \begin{aligned}
   C_Ze_{n,k}&=c_ne_{n,k},\\
   (C_Z^*C_Z-I)e_{n,k}
     &=(|c_n|^2-1)e_{n,k}
      =\frac{1-2\operatorname{Re}\rho_n}{|\rho_n|^2}e_{n,k}.
   \end{aligned}
   $$

   经典 RH、所有 $|c_n|=1$、$C_Z^*C_Z=I$、$C_Z$ 为酉算子，以及对所有 $(n,k)\in I_Z$ 有 $\|C_Ze_{n,k}\|=\|e_{n,k}\|$，彼此等价。

:::

::: proof
第一款正向在 RH 下对谱中各零点的余弦项赋非负权，取 $N \ge 2$ 个等距相位构成非负费耶尔核 $\sum_{j,k=0}^{N-1} \cos((j-k)\theta) = |\sum_{j=0}^{N-1} e^{ij\theta}|^2 \ge 0$。取步长 $b_{jk} y e^{-y/2}$（其中 $y = \log x$、$b_{jk} = |j-k|/(2N)$），将谱亏量的二阶差分与曼戈尔特斜坡的中点上界逐对比较并按 $y^2 e^{-y/2}$ 归一化，平均系数给出 $C_N = \frac{1 - N^{-2}}{48} \to \frac{1}{48}$；对任意给定 $c < 1/48$ 选定有限 $N$ 使 $c < C_N$ 即可得出最终尾部不等式。反向取 $c = 1/128$ 即可推出差额趋于正无穷并由临界包络判据回到 RH。第二款由凯莱莫比乌斯映射 $(s - 1)/s$ 把有限临界线 $\operatorname{Re} s = 1/2$ 逐点双射映到除去 $1$ 点的单位圆 $S^1 \setminus \{1\}$，再将对数径向亏量归零等价于 $|\mathrm{cayleyCoefficient}(\rho)| = 1$ 代入全部非平凡零点即得。

第三款先用 $\zeta$ 在 $0$ 附近的连续性与非零性给出全部 $|\rho_n|$ 的一致正下界，从而使凯莱系数有界；逐坐标取共轭得到伴随与缺陷公式。当全部 $|c_n|=1$ 时，共轭系数还给出双侧逆，因此这里的等距条件确实推出酉性。反向在每个零点的任一重数坐标上测试范数，并用额外的完整覆盖假设回到 RH 的全部量化域。完整证明由 Lean 内核检查。
:::

### 3.1.1 Theta 提升：从算术核到谱内积 {#sec-ou-3-1-1-rallis-bridge}

费耶尔与凯莱判据刻画零点应满足的条件；算术证明还需要把可构造的形式同可估计的范数连接起来。Theta 提升提供一种具体机制：用 Weil 表示的 theta 核对源空间上的自守形式积分，得到目标空间上的形式。Rallis 倍增公式把两个提升的内积还原为源群上的矩阵系数积分。这里的 Weil 表示与显式公式中的 Weil 二次型是不同对象，不能仅凭同名互换正性结论。

::: {.theorem #thm-ou-ch03-rallis-bridge title="Rallis 倍增内积公式" lean="D5/S3/Zeros/GRH/Lib/SiegelWeil/RallisInner/SharpData.inner_product_formula"}
设 $E$ 带有所引库的域、CM 型及 Weil 数据结构，$n,m$ 为有限指标类型，$S=\operatorname{Space}(E,n,s)$、$T=\operatorname{Space}(E,m,t)$ 为相应空间。取自守特征 $a,b$、Schwartz 数据 $f,f'$ 与源空间上的自守形式 $y,y'$。假设 $2|n|<|m|$，$f$ 满足库中洁净条件 `IsClean`，且 $y,y'$ 属于 `S.rapidFunctions`，即快速衰减自守形式。记 $R(g)$ 为右平移，$\omega_{1,b}$ 为相应 Weil 表示，$\langle\cdot,\cdot\rangle_S$、$\langle\cdot,\cdot\rangle_T$ 为库中的 Petersson 内积，则

$$
k(g)=\langle f',\omega_{1,b}(g,1)f\rangle\,\langle y',R(g)y\rangle_S
$$

在 $U(S)(\mathbb A)$ 上可积，且参数为 $a,b$ 的 theta 提升满足

$$
\langle\theta_{f'}y',\theta_fy\rangle_T
=\operatorname{vol}([U(T)])\int_{U(S)(\mathbb A)}k(g)\,dg.
$$

这里第一因子的配对为库中的 `dataInner`；$[U(T)]$ 为目标群的自守商空间，体积使用 Petersson 内积所采用的商测度；$f'$ 不要求洁净。
:::

::: proof
将两个 theta 核倍增并应用 Siegel–Weil 公式。洁净条件排除边界轨道，留下由源空间有理等距映射给出的图轨道；展开这些轨道得到矩阵系数积分。严格秩不等式与快速衰减假设保证可积性。完整证明由 Lean 内核检查。
:::

取 $f'=f$、$y'=y$，左边就是提升形式的范数平方（手工代入，`ARGUED`）。恒等式本身不保证提升非零；关键是选取什么数据，使右边不仅可计算，而且不消灭源形式。约 $76\,000$ 行的 [`grh-compact` 导读 §2](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/GUIDE.md#2-folders-and-reading-order)把“短形式”“足够多的形式”与“整形式必须长”列为算术证明的三项输入。下面的结论给出最后一项所用的一个基础机制。

::: {.theorem #thm-ou-ch03-rallis-sharp-control title="尖锐数据下 theta 提升的单射性与 Gram 公式" lean="D5/S3/Zeros/GRH/Lib/Weil/CompactLift/RallisFormula.rallis_inner_product_euler"}
沿用上述域与空间结构，假设 $2|n|<|m|$。给定实处 Fock 数据 $v$、源与目标的类型核 $e,e'$，以及库中的边条件

$$
K:\operatorname{IsEdge}(\operatorname{realPairWeil}(\gamma,\gamma'),e,e',v).
$$

存在 $A\in\mathbb C\setminus\{0\}$，使对所有带相容权重 `a.HasWeight γ ψ`、`b.HasWeight γ' ψ'` 的自守特征 $a,b$，及满足 `IsSharp b S₀ F J c` 的有限数据 $F$、等级子群 $J$、处集合 $S_0$ 与质量 $c$，令

$$
L=\operatorname{formLift}(\operatorname{pairThetaKer}(S,T,a,b),e,e',\operatorname{integrated}(v,F)).
$$

则对每个满足 `HasLevel y J` 的 $y\in S.\operatorname{Form}(e)$，有 $Ly=0\Rightarrow y=0$；对任意 $y'\in S.\operatorname{Form}(e)$，还有

$$
\sum_{\eta} A c\,\operatorname{cosetTerm}(|m|,b,S_0^c,y',y,\eta)
=\langle Ly',Ly\rangle_T.
$$

求和按库中的 `HasSum` 理解，指标为 $G_f(E,n)/\operatorname{localLevel}(n,S_0^c)$。`IsSharp` 包含 $\langle F,F\rangle\ne0$、有限部分与真空条件、全部 $\operatorname{integrated}(v,F)$ 的洁净性；对 $g\in\operatorname{localLevel}(n,S_0^c)$，其矩阵系数在 $J\cap K_f$ 上等于 $\operatorname{dataInner}(F,F)$，其余为零，且 $c=\operatorname{dataInner}(F,F)/\operatorname{stdLevelIndex}(J)$。常数 $A$ 在选择 $a,b,F,J,c$ 之前确定；这里不把它另行归一化为 $1$。
:::

::: proof
把尖锐数据的有限处矩阵系数代入倍增公式，得到陪集和。若提升为零，该公式先迫使实处矩阵系数与源形式的卷积为零；边条件使此卷积在指定类型上具有非零标量，因而源形式也为零。完整证明由 Lean 内核检查。
:::

**这提供哪一种范数控制？** 以下为手工推导（`ARGUED`），$y$ 仍是上述 $J$ 不变源形式。写 $g_\eta=\operatorname{cosetRep}(\eta)$、$\rho_\eta=\operatorname{vacuumCoeff}(|m|,b,g_\eta)$；陪集项是 $\rho_\eta\langle y',R(g_\eta)y\rangle_S$。若额外知道 $B_\rho=\sum_\eta|\rho_\eta|<\infty$，右平移的酉性与 Cauchy–Schwarz 不等式给出

$$
\|Ly\|_T^2\le |Ac|B_\rho\,\|y\|_S^2.
$$

这里保留了额外的绝对可求和条件；不能只凭上述某个矩阵系数和收敛就省略它。另一方面，固定全部数据，并取非零有限维子空间 $W\subset\{y:\operatorname{HasLevel}(y,J)\}$。在其正交归一基 $u_1,\ldots,u_d$ 下，Gram 矩阵 $G_{ij}=\langle Lu_i,Lu_j\rangle_T$ 正定：对非零 $z$，$z^*Gz=\|L\sum_i z_i u_i\|_T^2>0$，严格不等式来自单射性。因此

$$
\lambda_{\min}(G)\|y\|_S^2
\le\|Ly\|_T^2\le\lambda_{\max}(G)\|y\|_S^2
\qquad(y\in W),\qquad\lambda_{\min}(G)>0.
$$

这只给出固定 $W$ 上的正下界，并未给出随等级、秩或扭曲变化的一致常数。[附录 B 的紧 Schur 算例](appendix-b.md#ex-ou-appb-schur-norm-budget)已经说明，有限能量本身不控制所需响应的范数；这里同样不能从逐个单射直接跳到像上的一致逆范数界。

从范数估计走到零点排除，还要保证目标零点不会被辅助扭曲抵消。[附录 B.2.3](appendix-b.md#sec-ou-appb-twist-noncancellation)给出素数余项的极点重数公式、无零扭曲的选择与单侧 Landau 引理，并解释为何经典 $\zeta$ 的余项模数取 $1$ 时，选择辅助素数仍可使用模 $8$ 的同余类。

**解析尾段与算术模数的作用。** Brox 所讨论的固定模数素数定理路线，可在可读版 [`OneSidedBound.lean`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/OneSidedBound.lean) 中读到：先固定辅助素数与模数，再用素数余项在第二尺度的衰减结束归约。这与改变 theta 构造的小素数条件是两项不同的简化。Rubinstein 的 *An outline of the shortened proof of the Riemann Hypothesis*（v1.5，2026 年 11 月 27 日，§6）报告以 $1680$ 替换 $18480$ 的重编译；要把这一报告与本书所引紧凑版对接，必须核对下面仍被使用的接口。

::: {.theorem #thm-ou-ch03-small-prime-splitting title="辅助模数保证的小素数分裂" lean="D5/S3/Zeros/GRH/New/Data/Different.Parameters.chiK_eq_one_of_dvd D5/S3/Zeros/GRH/New/Data/Different.Parameters.thirteen_le_of_chiK_ne_one"}
设 $N_0,d$ 为自然数，满足 $18480\mid N_0$、$d$ 为素数、$N_0\mid2(d+1)$ 且 $N_0\nmid d+1$。令 $K=\mathbb Q(\sqrt{-d})$，$\chi_d$ 为其二次特征，$N_1=N_0\,3^{\lfloor\log_3 s\rfloor+5}2^s$，其中 $s\in\mathbb N$（$s=0$ 时对数项取 $0$）。对每个素数 $p$，有

$$
\begin{aligned}
p\mid N_1&\ \Longrightarrow\ \chi_d(p)=1,\\
\chi_d(p)\ne1&\ \Longrightarrow\ p\ge13.
\end{aligned}
$$
:::

::: proof
参数条件给出 $d\equiv7\pmod8$，并使每个整除 $N_1$ 的素数整除 $(d+1)/4$；二次互反律给出第一式。小于 $13$ 的素数恰为 $2,3,5,7,11$，均整除 $18480$，第二式由第一式得到。完整证明由 Lean 内核检查。
:::

只把上述假设中的 $18480$ 改为 $1680$，第二式就不再成立。以下为手工推导（`ARGUED`）：$839$ 是素数，$2(839+1)=1680$ 而 $839+1=840$，故 $N_0=1680,d=839$ 满足修改后的同余条件。但在 $p=11$ 处，二次互反律给出

$$
\chi_{839}(11)
=\left(\frac{11}{839}\right)
=\left(\frac{-839}{11}\right)
=\left(\frac{8}{11}\right)=-1,
$$

因为模 $11$ 的非零平方为 $1,3,4,5,9$。这不是原定理的反例，而是删去因子 $11$ 后保留其结论的反例。紧凑版的 [`thetaProducts_normal_form`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Curve/ThetaProducts.lean#L95)、[`DepthPairs`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Curve/DepthPairs.lean#L39) 与 [`IsMarked.hasType_markOperator`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Columns/MarkedPrimeType.lean#L22) 实际调用了这条 $13$ 下界（外部源码依据，`EXT-LEAN`）。

一个足以排除该反例的选择是把几何模数与选择 $d$ 的模数分开：保留 $N_0=1680$，另要求素数 $d\equiv9239\pmod{18480}$。手工同余计算给出 $d\equiv839\pmod{1680}$ 与 $d\equiv-1\pmod{11}$，因而 $11$ 在 $K$ 中分裂。这只修补了所展示的小素数条件；其余构造与消费者仍须逐项核对，不能仅由 $\varphi(18480)=3840$ 降为 $\varphi(1680)=384$ 就宣称获得十倍代码压缩或已验收的替代证明。

在紧凑证明的实际用法中，[`Data.auxLift_injective_and_hasSum_inner`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/CharacterLiftNorm.lean)把这一机制用于辅助伴随提升，保留无扭曲依赖的常数、显式等级因子与 Hecke 和。[`New/Main.lean` 的证明骨架](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Main.lean)说明，后续以提升链的体积、扭曲比值及高度的乘积公式建立“整形式必须长”的余体积下界，再与短且足够多的形式给出的上界比较，最后进入素数余项和 Dirichlet GRH 的解析归约。这些是外部源码中的用途说明（`EXT-LEAN`），不是上方定理盒另行证明的结论。[附录 B 的三角链公式](appendix-b.md#sec-ou-appb-theta-chain-volume)给出首步 Gram 恒等式到整条链行列式的接口；将整体体积控制转为最弱方向的统一下界，还需算子范数与维数的定量控制。

上述体积下界的算术输入可由一条短链明确。[附录 B 的行列式高度界](appendix-b.md#thm-ou-appb-volume-height)把所有复共轭下的 Gram 界与各素数处的整性接成高度界，再与反向体积比的高度界相乘，对恒等族 $1$ 使用乘积公式，得到 Theorem C。仅把目标特征取平凡并不会消去辅助扭曲、同余分母与 Hecke 特殊值控制。这也区分了两种简化任务：Brox（2026 年 11 月 26 日）的固定模数素数定理归约与 Rubinstein v1.5（11 月 27 日）的纲要为解析终局提供简化方向；上述约 $76\,000$ 行紧凑版的算术高度输入仍须逐项保留或另证可替代。

同一外部模块中的 `LValueData.inner_trivialLift_self_eq_L` 在规定的特征与偶数目标秩下，把来自 $U(1)$ 的提升范数平方写为整数点 $k>1$ 处的 CM 域 Hecke $L$-值及显式因子；这类特殊值恒等式没有给出一般 Hecke $L$-函数的全部零点位置。因此，theta 提升的 Gram 正性与算术体积控制已有明确机制，但仍不构造以黎曼零点为谱的自伴算子，也不单独构成独立的人类可读 RH 证明。一般 Dedekind、Hecke、Artin GRH 与零点单重性仍各需新的论证。

### 3.1.2 经典 $\zeta$ 特化仍保留二次素数权重 {#sec-ou-3-1-2-prime-error}

把最终目标取为模 $q=1$ 的平凡特征，只选择了要证明非消失的 $L$ 函数。[紧凑版的 `New.grh`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Main.lean#L171)仍将它提升到辅助模数 $N_0=18480q=18480$。误差函数中另一个模数 $M=1$ 则只去掉同余类筛选；它不去掉辅助素数 $d$ 的二次特征。

::: {.theorem #thm-ou-ch03-quadratic-prime-error title="带二次权重的有限和与模一常数" lean="D5/S3/Zeros/GRH/New/Endgame/PrimeError.primeError_eq_sum D5/S3/Zeros/GRH/New/Endgame/PrimeError.re_logDerivMean_one"}
设 $d$ 为素数，$M\ge1$ 为整数，$\chi_d=\operatorname{chiK}(d)$ 为库中的整数值二次特征，$\Lambda$ 为 von Mangoldt 函数。记

$$
\begin{aligned}
\lambda_{d,M}(n)&=\mathbf1_{n\equiv1\pmod M}\Lambda(n)(1-\chi_d(n)),\\
R_{d,M}(x)&=\operatorname{primeError}(d,M,x),\\
\kappa_{d,M}&=\operatorname{Re}\operatorname{logDerivMean}(d,M,1),\qquad
\ell_d=\operatorname{chowlaSelbergConst}(d).
\end{aligned}
$$

对任意自然数 $A$ 和实数 $0<z\le A$，有

$$
R_{d,M}(z)=\frac1A\sum_{n=1}^{A}\lambda_{d,M}(n)
\left(\frac A n-\frac A z\right)_+
-\frac{\log z}{\varphi(M)}-\kappa_{d,M},
$$

其中 $u_+=\max(u,0)$。此外，$\kappa_{d,1}=-1-\ell_d$。
:::

::: proof
第一条展开定义中的两个有限和；$n>z$ 时正部核为零，故可将求和上限延到 $A$。第二条利用模一特征的唯一性及库中主特征 $L$ 函数在 $1$ 处的正则化恒等式。完整证明由 Lean 内核检查。
:::

以下代入为手工推导（`ARGUED`）。取 $M=1$，对 $x>0$ 得

$$
R_{d,1}(x)=\sum_{1\le n\le x}\Lambda(n)(1-\chi_d(n))
\left(\frac1n-\frac1x\right)-\log x+1+\ell_d.
$$

因此即使同余筛选消失，素数幂求和与二次权重仍在。对这里使用的奇素数 $d$，$\chi_d(n)=(n/d)$，且[展开常数的定义](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Lib/General/NumberTheory/QuadField.lean#L32)得到 $\ell_d=\gamma_{\mathrm{EM}}-\operatorname{Re}(L'(1,\chi_d)/L(1,\chi_d))$，其中 $\gamma_{\mathrm{EM}}$ 为 Euler 常数。对实际参数中的 $d\equiv7\pmod8$，在 $K=\mathbb Q(\sqrt{-d})$ 中分裂的素数 $p\ne d$ 权重为 $0$，惰性素数的权重为 $2\log p$；分歧素数 $p=d$ 的权重为 $\log d$。这并非普通的 Chebyshev 余项。

这一区别直接进入算术体积与解析终局的连接。[`Data.remainder_eq`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/ShortAndEnough.lean#L84)对可容许数据给出下式，证据为外部形式化源码（`EXT-LEAN`）。记 $a=D.a$、$h=\#D.\mathrm{thick}$、$t=\#D.\mathrm{tops}$，则

$$
\operatorname{rem}(D)=a\left[h\bigl(R_{d,N_0}(x)-R_{d,N_0}(x_1)\bigr)
+tR_{d,1}(x_1)\right].
$$

体积上下界控制的正是这个组合。采用 Brox 的[固定模数素数定理终局](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/OneSidedBound.lean#L91)时，对固定 $d,N_0$ 的误差控制仍须覆盖这两个带扭曲的余项；把目标特征取平凡并不把它们变成无扭曲的素数计数。解析简化与辅助算术的删减必须分别核对。接下来转回本书使用的零点相位和：其定量抵消仍需各自的解析估计。

## 3.2 调和权配对矩比、倒高度亏损与兰道围道竖边界 {#sec-ou-3-2}

把目光从实轴素数余项转向零点纵坐标自身：若要量化零点相位和 $Z_T(t) = \sum_{0 < \gamma \le T} w_\gamma e^{i\gamma t}$ 在多大时间窗口内绝不会重新同步回峰（即 $1 - |Z_T(t)|$ 保持严格正下界），最自然的全局权选法是**临界线调和权**。对所有满足 $0 < \gamma \le T$ 的正零点纵坐标，按解析重数 $m_\gamma$ 赋权

$$
a_\gamma := \frac{m_\gamma \gamma}{\frac{1}{4} + \gamma^2}, \qquad W(T) := \sum_{0 < \gamma \le T} a_\gamma, \qquad w_\gamma := \frac{a_\gamma}{W(T)},
$$

并定义第 $k$ 阶频率差配对矩 $P_k(T) := \sum_{\gamma, \gamma'} w_\gamma w_{\gamma'} (\gamma - \gamma')^k$。以下冻结定理在 RH 前提下先锁定四阶与二阶配对矩的比值上界，并立即推导出短非中心时间区间的定量相位亏损：

::: {.theorem #thm-ou-ch03-harmonic-pair-ratio title="调和加权零点配对矩比与倒高度时间相位亏损界" lean="D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHHarmonicPairMoment.harmonic_pair_ratio D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHHarmonicPairMoment.harmonic_reciprocal_time_deficit"}
假设经典黎曼假设（`RiemannHypothesis`）成立，沿用上述截至高度 $T$ 的归一化调和权重 $w_\gamma$、配对矩 $P_2(T), P_4(T)$ 与复相位得分 $Z_T(t) := \sum_{0 < \gamma \le T} w_\gamma e^{i\gamma t}$。则以下两条结论成立：

1. **四阶与二阶配对矩比值上界**（[`harmonic_pair_ratio`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHHarmonicPairMoment.harmonic_pair_ratio)）：对所有充分大的实数 $T$，归一化权重非负且和为 $1$，$P_2(T) > 0$，且满足

   $$
   \frac{P_4(T)}{P_2(T)^2} \;\le\; 4096\,\log T.
   $$

2. **倒高度时间区的相位亏损下界**（[`harmonic_reciprocal_time_deficit`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHHarmonicPairMoment.harmonic_reciprocal_time_deficit)）：存在常数 $L > 1$，使对所有满足 $T \ge L$ 与 $\frac{1}{T} \le |t| \le \frac{1}{L}$ 的实数 $T, t$，皆有

   $$
   1 - |Z_T(t)| \;\ge\; \frac{\log(|t|^{-1})}{524288\,(\log T)^2}.
   $$

:::

::: proof
记 $c = 1/(2\pi)$。在第一款中，黎曼—冯·曼戈尔特计数渐近式给出充分大 $T$ 时上段 $(3T/4, T]$ 的计数至少为 $cT\log T / 8$，且该段内 $a_\gamma \ge m_\gamma / (2T)$，结合总质量界 $W(T) \le c(\log T)^2$ 与下段质量下界 $W(T/2) \ge c(\log T)^2 / 16$，知下段与上段的归一化权重分别至少为 $1/16$ 与 $1/(16\log T)$、段间频差至少为 $T/4$。仅保留跨段有序对即得 $P_2(T) \ge T^2 / (4096\log T) > 0$；又因全部正纵坐标不超过 $T$，恒有 $P_4(T) \le T^2 P_2(T)$，两式相除即得 $P_4(T)/P_2(T)^2 \le 4096\log T$。在第二款中，令截断高度 $X := 1/|t| \in [L, T]$。因为 $X^2 t^2 = 1$，四阶余项界对截断和 $Z_X(t)$ 给出 $1 - |Z_X(t)| \ge 1/(32768\log X)$；将全和 $Z_T(t)$ 按高度 $X$ 拆为保留项与尾项并施三角不等式得 $W(T)(1 - |Z_T(t)|) \ge W(X)(1 - |Z_X(t)|)$，代入 $W(X) \ge c(\log X)^2/16$ 与 $W(T) \le c(\log T)^2$ 即得所述亏损下界。完整证明由 Lean 内核检查。
:::

为了把相位亏损的控制一路推过中间时间 $b/\log T$ 直到对数时间 $\log T$，必须把兰道（Landau）有限矩形围道上的 $-\zeta'(s)/\zeta(s)$ 积分误差一项项钉牢。下面这条 Lean 4 冻结定理**完全不依赖 RH**，无条件给出有限兰道围道左、右两条竖边的显式范数上界：

::: {.theorem #thm-ou-ch03-landau-vertical title="有限兰道围道左、右竖边积分的显式上界" lean="D5/S3/Weil/ZetaExplicit/LandauLeftVertical.norm_left_vertical_integral D5/S3/Weil/ZetaExplicit/LandauRightVertical.norm_right_vertical_integral"}
以下两条估计无条件成立（不预设 RH）：

1. **左竖边 $\operatorname{Re} s = -\frac{1}{4}$ 上界**（[`norm_left_vertical_integral`](lean:D5/S3/Weil/ZetaExplicit/LandauLeftVertical.norm_left_vertical_integral)）：对一切实数 $x > 1$ 与 $V \ge 1$，令 $s = -\frac{1}{4} + i u$，则

   $$
   \left|\int_1^V x^s \frac{-\zeta'(s)}{\zeta(s)}\,du\right| \;\le\; x^{-1/4}\left(80(V - 1) + \frac{20(1 + \log V)}{\log x}\right).
   $$

2. **右竖边 $\operatorname{Re} s = 1 + \frac{1}{\log(3x)}$ 上界**（[`norm_right_vertical_integral`](lean:D5/S3/Weil/ZetaExplicit/LandauRightVertical.norm_right_vertical_integral)）：对一切实数 $x > 1$ 与 $V > 1$，令 $c := 1 + \frac{1}{\log(3x)}$ 与 $s = c + i u$，则

   $$
   \left|\int_1^V x^s \frac{-\zeta'(s)}{\zeta(s)}\,du\right| \;\le\; 400\Bigl(V\log(2x) + x\bigl(\log(2x)\bigr)^2\Bigr).
   $$

:::

::: proof
在第一款中，借助 $\zeta$ 函数的函数方程将 $-\zeta'(s)/\zeta(s)$ 拆成 $\log(\frac{3}{4} + iu) + r(u)$；由双伽马递推、Binet 估计与反射直线 $\operatorname{Re}(1 - s) = \frac{5}{4}$ 上的绝对收敛级数可得一致界 $|r(u)| \le 80$。提出 $x^{-1/4}$ 后，余项积分至多为 $80(V - 1)$，而对数项用原函数 $e^{iu\log x}/(i\log x)$ 分部积分并利用 $|\frac{d}{du}\log(\frac{3}{4} + iu)| \le 1/u$ 给出 $\frac{20(1+\log V)}{\log x}$。在第二款中，在绝对收敛半平面 $\operatorname{Re} s = c > 1$ 逐项积分冯·曼戈尔特级数：最接近 $x$ 的整数项由区间长度控制（$n = 1$ 时 $\Lambda(1) = 0$）；$[x/2, 2x]$ 内其余整数以 $|\log x - \log n| \ge |x - n|/(2x)$ 化为两段调和和；区间外则 $|\log x - \log n| \ge 1/2$ 由积分判别控制，最后代入 $x^c \le 3x$ 即得统一界。完整证明由 Lean 内核检查。
:::

[§2.3 的外尔平均](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3)用到固定非零弧度频率 $\lambda$ 的零点和。令 $S_\lambda(T)=\sum_{0<\gamma\le T}e^{i\lambda\gamma}$，按解析重数计并纳入上端点。

先看计数误差如何进入这项相位读数。记 $N(t)$ 为同一右闭截断下的零点数，$L(t)=\frac{t}{2\pi}(\log\frac{t}{2\pi}-1)+\frac78$，$Q(t)=N(t)-L(t)$。黎曼–冯·曼戈尔特公式给出 $Q(t)=S(t+0)+O(1/t)$，其中 $S(t+0)$ 是计数公式中辐角项的右极限。Littlewood 的积分界给出 $\int_1^T Q(t)\,dt=O(\log T)$。[Brent、Platt 与 Trudgian，*Accurate Estimation of Sums over Zeros of the Riemann Zeta-Function*（2021），§2，引理 2 与式 (12)](https://doi.org/10.1090/mcom/3652)

对 $dN=dL+dQ$ 分部积分，将误差拆成端点读数与频率累积（手工推导，`ARGUED`）。

$$
\begin{aligned}
S_\lambda(T)-\frac{e^{i\lambda T}}{2\pi i\lambda}\log\frac{T}{2\pi}
  &=e^{i\lambda T}Q(T)-i\lambda\int_1^T e^{i\lambda t}Q(t)\,dt\\
  &\quad+O_\lambda(1).
\end{aligned}
$$

若左侧沿全部实数高度为 $o_\lambda(\log T)$，则在任意固定长度 $H$ 内，可以对相邻硬窗作差，再乘反相位分部求和，得到 $Q(T+u)=Q(T)+o_{\lambda,H}(\log T)$，对 $0\le u\le H$ 一致。用上面的积分界取 $[T,T+H]$ 的平均，再令 $H$ 趋于无穷，便有 $Q(T)=o(\log T)$。因此端点渐近式要求且只要求 $Q(T)$ 和 $\int_1^T e^{i\lambda t}Q(t)\,dt$ 都是 $o(\log T)$。

取 $\lambda=1$ 可看出为何普通积分界不够。在合成谱中，令 $t\ge32$ 时的计数为 $\lfloor L(t)+1/2+\cos(t)/(10t)\rfloor$。取整产生的零均值锯齿在相位 $1$ 和 $e^{it}$ 下积分都有界，因为其各非零谐波的相位导数单调且远离零。剩下的 $\cos(t)/(10t)$ 使普通积分有界，却在乘上 $e^{it}$ 后留下 $\frac1{20}\log T+O(1)$。这个例子刻画的是仅靠计数输入的边界。对实际 $\zeta$ 零点，仍需控制带相位的积分。

设冯·曼戈尔特函数满足 $\Lambda(e^{|\lambda|})=0$。在 RH 下，沿全部实数高度 $T\to\infty$ 有（手工推导，`ARGUED`）

$$
S_\lambda(T)=\frac{e^{i\lambda T}}{2\pi i\lambda}\log\frac{T}{2\pi}
  +O_\lambda\!\left(\frac{\log T}{\log\log T}\right).
$$

[§2.3](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3) 已由原弧的代数相位推出本书任一非零整数模态都满足 $\Lambda(e^{|\lambda|})=0$。

保留每枚零点的实部权重，取固定 $X=e^\lambda>1$ 且 $\Lambda(X)=0$。以下手工推导（`ARGUED`）刻画端点渐近式沿全部实数高度成立的条件。

$$
\sum_{0<\gamma\le T}X^{\rho-1/2}
=\frac{e^{i\lambda T}}{2\pi i\lambda}\log\frac{T}{2\pi}+o_X(\log T)
\quad\Longleftrightarrow\quad
\text{Lindelöf 猜想成立}.
$$

这里按解析重数计且纳入上端点。令 $\delta_\rho=\operatorname{Re}\rho-1/2$。Backlund 的局部零点计数判据等价于 $\sum_{|\gamma-T|\le1}\delta_\rho^2=o(\log T)$。临界线反射把两侧配对，且半径为 $1$ 的高度窗共有 $O(\log T)$ 枚零点，因此可以先固定距临界线的阈值，再让阈值趋零。Lindelöf 猜想还给出计数公式的辐角余项 $S(T)=o(\log T)$。[Titchmarsh，第二版，定理 13.5 与 13.6(A)](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf)

充分性沿用下文的平滑窗口，先固定带宽 $B$。无条件显式公式在 $\gamma-i\delta_\rho$ 处取样。把窗口值移回实轴时，同高反射消去关于 $\delta_\rho$ 的一次项，二次误差由距端点的衰减核加权。局部平方质量界使这项误差为 $o_{X,B}(\log T)$。实轴上恢复硬窗的代价为 $O_X(\log T/B)+o_{X,B}(\log T)$，其中第二项来自 $S$。先令 $T$ 趋于无穷，再令 $B$ 趋于无穷。[Carneiro 与 Milinovich，引理 4](https://arxiv.org/pdf/2403.17803v1#page=5)

必要性来自一个正差。设 $P_a(u)=a/(\pi(a^2+u^2))$，取 $a>1/2$ 且 $a^2-1/4\ge4/\lambda^2$。若硬窗渐近式成立，分部求和给出 $\sum_{\gamma>0}e^{\lambda\delta_\rho}P_a(\gamma-T)=\log(T/(2\pi))/(2\pi)+o_X(\log T)$。另一方面，$\xi$ 的哈达玛积在 $1/2+a+iT$ 处的对数导数给出 $\sum_\rho\operatorname{Re}P_a(\gamma-T-i\delta_\rho)=\log(T/(2\pi))/(2\pi)+O_a(1)$。负纵坐标的贡献是 $O_a(\log T/T)$。配对后，前一和的权重变为 $\cosh(\lambda\delta_\rho)$，并有

$$
\cosh(\lambda\delta)P_a(u)-\operatorname{Re}P_a(u-i\delta)
\ \ge\ \frac{\lambda^2}{4}\delta^2P_a(u)
\qquad (u\in\mathbb R,\ |\delta|\le1/2).
$$

事实上，$\operatorname{Re}P_a(u-i\delta)/P_a(u)\le 1+\delta^2/(a^2-1/4)$，而 $\cosh(\lambda\delta)\ge1+\lambda^2\delta^2/2$。两和之差为 $o_X(\log T)$ 就迫使半径为 $1$ 的窗内平方质量同样为 $o(\log T)$。[Titchmarsh，第二版，式 (2.12.5)](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf) · [NIST DLMF，式 5.11.2](https://dlmf.nist.gov/5.11.E2)

上面的 RH 估计还给出了定量余项。

把窗口 $(0,T]$ 的指标函数同非负、积分为 $1$ 的核 $K_B(u)=\frac{3B}{8\pi}\bigl(\frac{\sin(Bu/4)}{Bu/4}\bigr)^4$ 卷积，再乘 $e^{i\lambda u}$。在核对应的角频带 $[-B,B]$ 内，Guinand–Weil 显式公式的素幂项采样的是离 $\lambda$ 至多 $B$ 的有符号对数频率 $\pm\log n$。每项包含 $\int_0^T e^{i(\lambda\mp\log n)v}\,dv$，因固定频率与所有素幂频率有正距离，该积分关于 $T$ 一致有界。因此素幂项合计为 $O_\lambda((1+B)e^{B/2})$。测试函数在 $\pm i/2$ 的极点项由核在这两条水平线上的衰减界为 $O_\lambda(e^{B/2})$。[Carneiro、Chandee 与 Milinovich，引理 5](https://arxiv.org/pdf/1309.1526#page=6)

窗口平移 $u$ 只影响两个端点各 $|u|$ 以内的零点。对 $|u|\le T/2$，RH 下的零点计数余项将这些零点的总数界为 $O(|u|\log T+\log T/\log\log T)$，并允许端点计入。对更大的 $|u|$，全局计数给出 $O(|u|\log(2+|u|))$。用 $K_B$ 平均，凭其 $O(1/B)$ 的一阶绝对矩及四次衰减，恢复硬截断的代价为 $O(\log T/B+\log T/\log\log T)$。[Carneiro、Chandee 与 Milinovich，第 1 节及定理 1](https://arxiv.org/pdf/1503.00955)

对显式公式中的伽马密度 $\bigl(\operatorname{Re}(\Gamma^\prime/\Gamma)(1/4+it/2)-\log\pi\bigr)/(2\pi)$ 同样恢复硬截断，误差为 $O(\log T/B)$。在 $t\ge 1$ 时该密度为 $\log(t/(2\pi))/(2\pi)+O(t^{-2})$。分部积分给出上式中的端点项及 $O_\lambda(1)$。剩余的振荡积分 $\int_1^T e^{i\lambda t}\,dt/t$ 一致有界。取 $B=\log\log T$，各项误差合并即得所示余项。因此固定模态的 $|S_\lambda(T)|/\log T$ 收敛到 $1/(2\pi|\lambda|)$。[NIST DLMF，式 5.11.2](https://dlmf.nist.gov/5.11.E2)

同一个端点项在无权和与带权和中的差别，可以从临界线反射直接读出。固定 $X=e^\lambda>1$ 且 $\Lambda(X)=0$，记 $\rho=\beta+i\gamma$，$\delta_\rho=\beta-1/2$，并将带权和记作 $W_\lambda(T)=\sum_{0<\gamma\le T}X^{\rho-1/2}$。按重数配对同高的 $\delta_\rho$ 与 $-\delta_\rho$，得到

$$
C_\lambda(T)=W_\lambda(T)-S_\lambda(T)
=\sum_{0<\gamma\le T}\bigl(\cosh(\lambda\delta_\rho)-1\bigr)e^{i\lambda\gamma}.
$$

经典兰道公式在这里给出 $W_\lambda(T)=O_\lambda(\log T)$。因此，要为无权和取得同一阶上界，恰好需要 $C_\lambda(T)=O_\lambda(\log T)$。Selberg 密度界给出 $\sum_{0<\gamma\le T}\delta_\rho^2=O(T/\log T)$，而双曲余弦差至多是常数乘 $\delta_\rho^2$，所以逐项取绝对值只能给出 $O_\lambda(T/\log T)$ 的上界。要降低这一尺度，需要控制偏离临界线的零点在同一频率下的相位抵消。[Gonek，式 (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1) · [Ford 与 Zaharescu，§3 引理 2 与式 (3.8)](https://www.ford126.web.illinois.edu/wwwpapers/fz.pdf#page=9)

对这些输入，$T/\log T$ 的尺度可以达到（合成谱，`ARGUED`）。取 $\lambda=1$，在每个 $2\pi$ 周期里轻推等间距的纵坐标，使未加权的相位和偏向负实轴。点仍按同高镜像成对放置，实部偏移取 $O(1/\log T)$，并随相位调整，让带权和在周期端点恰好跟随光滑端点项的增量。该谱的计数余项有界，满足 Selberg 型密度界，带权和在所有高度以 $O(1)$ 的误差跟随端点项，而 $C_1(T)\sim T/(4\pi\log T)$。[构造与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239117179)

在固定无素幂频带上，即使显式公式在所有平滑窗上都匹配到一致的 $O_{J,B}(U^{-3})$ 精度，仍可能出现偏轴二次矩的累积。取围住 $\lambda$、避开所有 $\pm\log(p^m)$ 的紧频带 $J$，并让平滑窗 $h(z)=e^{i\nu z}(K_B*\mathbf 1_{(U,V]})(z)$ 的傅里叶支撑落在带内，$B$ 固定。以下合成谱的构造为手工推导（`ARGUED`）。同一个谱对所有这些平滑窗复现伽马密度积分与两项极点值，误差为 $O_{J,B}(U^{-3})$，对允许的 $\nu$ 及 $U\le V\le 2U$ 一致。构造在每个相位周期末端放一对偏轴点。对带内的测试函数，同高镜像对的复取样等于实轴上某个带限核的积分。将补偿核从光滑密度中扣除，记剩余密度为 $g$，令 $G(t)=\int_0^t g(x)\,dx$。取充分大的 $A$ 使 $G(A)=K$ 为正整数。在 $(0,A)$ 补入 $K$ 枚临界线点，在 $A$ 以上按 $G(t)+1/2$ 的整数层取点，再作负高度镜像。于是高处的正临界线点数为 $\lfloor G(t)+1/2\rfloor$，全谱也满足累计计数界 $\int_1^T(N(t)-L(t))\,dt=O(\log T)$。计数的有界余差、Selberg 型密度和带权硬窗端点首项仍同时成立。[合成谱构造与一致离散误差](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240279673) · [低高度归一化与累计计数界](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240573705) · [黎曼 $\zeta$ 函数的显式公式，Carneiro 与 Milinovich 引理 4](https://arxiv.org/pdf/2403.17803v1#page=5)

右闭窗中的偏轴二次矩却会累积，因为周期末端的相位都是 $1$。取偏移大小 $4\log\log\gamma/\log\gamma$，手工推导（`ARGUED`）给出

$$
\sum_{\substack{U<\gamma\le 2U\\ \delta_\rho>0}}\delta_\rho^2e^{i\lambda\gamma}
\sim\frac{8\lambda}{\pi}\frac{U(\log\log U)^2}{(\log U)^2}
\quad\text{（合成谱）}.
$$

若采用第 3.1 节的黎曼假设，实际 $\zeta$ 零点的偏轴二次矩恒为零。考虑独立于该假设的显式公式论证，令调制频率 $\nu=\lambda$。单位窗计数与核的端点衰减给出 $O(\log U)$ 的平滑二次矩与右闭窗之差。实轴无权平滑相位和扣除伽马密度积分后，等于右闭窗二次矩的 $-\lambda^2$ 倍加上 $O_{\lambda,B}(U/(\log U)^3+\log U)$ 的余差。余差已计入显式公式的两项极点贡献。要用这条等式得到 $O_\lambda(U/(\log U)^2)$ 的二次矩界，仍需控制扣除伽马积分后的无权相位和。[构造、端点估计与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240279673)

对实际 $\zeta$，可以用横向积分把需要相消的部分定位到临界线附近。令 $L=\log T$、$c=1/2+a$，其中 $0\le a\le 1/2$。把 $J_c(t)=\int_c^\infty\log|\zeta(\sigma+it)|\,d\sigma$ 用素幂多项式 $P_{x,c}(t)=\operatorname{Re}\sum_{2\le n\le x^3}\Lambda_x(n)n^{-c-it}/(\log n)^2$ 近似，$\Lambda_x$ 为 Selberg 的二次截断权。固定非共振 $\lambda$，对充分大的 $T$，当 $2\le x$ 且 $x^3\le L^2$ 时，余项有以下手工推导（`ARGUED`）。

$$
\int_3^T e^{i\lambda t}\bigl(J_c(t)-P_{x,c}(t)\bigr)\,dt
=\frac{2\pi}{\lambda^2}
  \sum_{\substack{3<\gamma\le T\\ \beta>c}}
  \bigl(\cosh(\lambda(\beta-c))-1\bigr)e^{i\lambda\gamma}
  +O_\lambda(L).
$$

横向积分把 $\log\zeta$ 在零点左侧的割线跳跃变为与 $\beta-\sigma$ 成正比。分别移过两种指数相位，再取实部对应的半和，割线就给出上式的双曲余弦权重。水平边界由局部对数导数控制在 $O_\lambda(L)$，上界取右极限。非共振使素幂多项式的相位积分也在这一预算内。[Korolev，引理 4 前的截断权](https://www.mathnet.ru/links/2bb06e5a975dd807fe74eae4c1f9fd1f/im2766_eng.pdf#page=9) · [割线推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239342305)

对实际 $\zeta$，更强的近临界线密度定理已能控制一定距离外的单层读数。设 $L_U=\log U$、$0\le a\le1/2$、$U\le V\le 2U$，并按重数取右闭窗。写 $N_+(u,T)$ 为 $0<\gamma\le T$ 且 $\delta_\rho>u$ 的零点个数。对每个固定 $0<\theta<4/7$，有一致界 $N_+(u,T)\ll_\theta T^{1-2\theta u}\log T$（$0\le u\le1/2$）。取计数上界 $3U$ 可覆盖右闭窗的端点。[Baluyot，*On the Zeros of Riemann’s Zeta-function*（2017），定理 1.2.1 与 §3.6](https://hdl.handle.net/1802/32855)

逐零点把超过阈值的偏移写成分层积分，再取绝对值，得到以下手工推导（`ARGUED`）。

$$
\begin{aligned}
\left|\sum_{\substack{U<\gamma\le V\\\delta_\rho>a}}
(\delta_\rho-a)e^{i\lambda\gamma}\right|
&\le \int_a^{1/2} N_+(u,3U)\,du \\
&\ll_\theta U e^{-2\theta a L_U}.
\end{aligned}
$$

固定在实部 $1/2+a$ 时，割线权重为 $\sinh(\lambda(\delta_\rho-a))/\lambda$（只计 $\delta_\rho>a$）。它至多是 $\cosh(\lambda/2)$ 倍的线性权重，因此同频对数模积分也受此界控制，另加水平边界的 $O_\lambda(L_U)$。取 $a=b\log L_U/L_U$，每个固定 $b>7/8$ 都可选 $2\theta b>1$，从而得到 $o(U/L_U)$。在 $b=2$，一次矩为 $O_\varepsilon(U/L_U^{16/7-\varepsilon})$，无需假定 RH 或利用零点之间的相位抵消。[单层割线与分层推导](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240931083)

在阈值 $b=7/8$，这族固定指数的界给出 $O_\varepsilon(U/L_U^{1-\varepsilon})$。用合成谱可以检验这些输入的边界（手工推导）。每周期两组偏轴点的相位相反，点数相差一枚。调节两组略高于 $a$ 的偏移，使二次权重恰好相等。这个谱满足上方整族密度界，且隐含常数至多随 $\theta$ 按 $(4/7-\theta)^{-1}$ 增长，但右闭窗一次矩仍可达到 $U\log L_U/L_U$ 量级。实际 $\zeta$ 在这条线上的 $O(U/L_U)$ 无 RH 估计需要额外输入。[阈值构造与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7241173664)

磨光器均方将临界层的一次矩归约到一个谱常数的增长率（条件推导，`ARGUED`）。令 $K_{\mathrm{DI}}(r)\ge1$ 为 Baluyot 引理 3.1.6 中系数模至多为 1、指数余量为 $r>0$ 的一致常数。若存在固定 $K>0$，使充分小的 $r$ 满足 $\log K_{\mathrm{DI}}(r)\le\exp(K/r)$，取足够大的固定 $c_0$，令 $h=c_0/\log L_U$、$y=U^{4/7-h}$、$r=h/256$。按此追踪二进块与平滑端点的代价，归一化磨光器均方的非主余项为 $o(1/L_U)$，主误差为 $O(y^{-2a})=O(e^{7c_0/4}/L_U)$。Littlewood 引理于是给出 $\sum_{U<\gamma\le2U}(\delta_\rho-a)_+=O(U/L_U)$，直接控制每个右闭子窗的一次矩。[Baluyot §3.4–3.6 与引理 3.2.1](https://hdl.handle.net/1802/32855) · [条件归约](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7241441718)

两条积分线的误差可以直接比较。取 $\eta=4r$、$\delta=h/8$、$\Delta=U^{1-\delta}$，记 $\sigma=1/2+a$。在 $z=xe^{\pm i/U}$ 上，核的角距由 $x\sin(1/U)/|z-1|$ 下界控制。将虚部积分后的幂权交给 Gaussian 的绝对矩，实部为 $c$ 的核 $G_j$ 的双重绝对积分（带权 $1+|s|$）至多为 $O(\eta^{-2}U^{-c+\delta(c+d)})$，其中 $d=c-2\sigma+5/2$。从 $c=2\sigma+\eta$ 换到 $c-1$ 后，核的界增大 $U^{1-2\delta}$，分块系数的界缩小 $U$，合起来节省 $U^{-2\delta}$。右线的大块和小块分别保有至少 $h/4$ 和 $h$ 的指数余量，足以吸收浮动常数。[Baluyot，引理 3.1.4 与 (3.4.30)–(3.4.61)](https://hdl.handle.net/1802/32855) · [角距估计与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7243432306)

换线留数中，令 $v=\Delta\log z/2$，频率与实部移位合成 $\xi=(1-\sigma+iu)/\Delta$，其中 $u$ 是 Gaussian 的高度中心。归一化积分的偶矩给出《OMEGA 数学》§8.1 的指数系数，奇矩因对称性消失。对有理的实部与虚部，射流卷积检查指数的模与相位如何分离。实积分的解析计算给出其模 $e^{((1-\sigma)^2-u^2)/\Delta^2}$。在 $U/2\le u\le4U$，这个衰减压过留数的多项式因子。主项中的两支幂也可合并，合量的 $\sin(\pi a)$ 因子抵消绝对矩的 $1/a$ 增长。去平滑时，扩大 Gaussian 中心区间只增加相对宽度 $2\Delta L_U/U$。Littlewood 引理在两个高度均取右极限，因而纳入 $2U$ 的重数并排除 $U$ 的重数。[Baluyot，引理 3.1.8、3.2.1 与 §3.5–3.6](https://hdl.handle.net/1802/32855) · [留数、主项与端点推导](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7243432306)

所需的不完全 Kloosterman 和只用 Deshouillers–Iwaniec 定理 12 中模数因子固定为 $1$ 的情形。泊松完备化后，高频块只需两次分部积分，所得常数由完全和的定理 11 及一个除数界控制。定理 11 所用的常规谱大筛在尖点 $\infty$ 可取远离驻点的固定截断。用有限射流控制反复分部积分产生的导数，定理 2 的常数 $B_2(\rho)$ 满足 $\log B_2(\rho)\le\exp(C/\rho)$。定理 7 的归纳每步节省模数尺度的 $10\epsilon^2$ 次幂，将这一增长界传给层平均例外谱。[Deshouillers–Iwaniec §§5、8.3、9.2](https://doi.org/10.1007/BF01390728) · [泊松完备化](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7241812505) · [层平均归纳](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7242050047) · [大筛常数与射流证书](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7242312088)

固定层也可用同一个大筛常数控制（手工推导）。当 $Y=8\pi N/q$ 足够小时，取支撑在 $(Y,2Y)$ 内的对数导数权 $-x\partial_x\Phi(x/Y)$。此时 Kloosterman 和的核自变量均不超过 $Y$，几何侧消失。对数导数权经分部积分消去实谱核在零阶附近的对数增长，对例外谱参数 $\kappa=-iv$、$0<v\le1/4$ 仍给出与 $Y^{-2v}$ 同阶的正下界。由此所得定理 5 常数满足 $K_5(\eta)\ll B_2(\eta/2)$。Fricke 变换把这个估计传给固定模数因子 $1$ 时定理 11 所用的尖点 $1$。[Deshouillers–Iwaniec §8.1](https://doi.org/10.1007/BF01390728) · [固定层的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7242491319)

在完全和中，逐变量以区间截断分离两族光滑权，层平均大筛的系数仍是区间特征序列。对常规谱，有限射流的乘积律控制 Bessel 方程两次迭代后的四次谱频率衰减。对例外谱，设 $X$ 为 Bessel 自变量的倒数尺度，$N$ 为差值尺度，$R$ 为层尺度。在 (9.5) 保留低谱因子 $1+\max(0,\log X)$，用指数余量吸收。把拆权参数取为 $1+R/N$，在 $N$ 大于 $R$ 时也保留定理 11 所需的例外谱尺度。这给出 $\log K_{11}(r)\le\exp(C_*/r)$，并经泊松完备化传给固定模数因子 $1$ 的定理 12（手工推导）。[Deshouillers–Iwaniec §§9.1–9.2](https://doi.org/10.1007/BF01390728) · [光滑权、谱尾与拆权的推导及复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7242687670)

这项谱估计通过平方展开进入 Baluyot 引理 3.1.6。内和中两项相乘后，$\ell_1/a_1$ 与 $\ell_2/a_2$ 的差由分子 $n=\ell_1a_2-\ell_2a_1$ 和乘积 $q=a_1a_2$ 记录。当模数 $v$ 与 $qb$ 互素时，相应相位为 $e(n\overline{qb}/v)$，其中 $b$ 是外和的第二个整数指标。按《OMEGA 数学》§8.1 的柯西卷积，固定 $(a_1,a_2)$ 时可从两行系数的乘积读出每个差值的权重，第二行先共轭并反转指数。同一差值的重复次数由步长 $(a_1,a_2)/\gcd(a_1,a_2)$ 控制。分开零差值后，固定形状的平滑权只需固定阶的导数界。对非零差值应用定理 12，再从平方和开方，得到下列手工推导。

$$
K_{\mathrm{DI}}(r)\ll r^{-1/2}
\left(1+D_2(r/8)^{1/4}K_{12}^{(s=1)}(r/8)^{1/2}\right),
\qquad D_2(\eta)=\sup_{m\ge1}\tau(m)m^{-\eta}.
$$

因而固定模数因子的谱常数若有上述增长界，Baluyot 引理的常数也满足同级增长。把它用于 $b=7/8$ 还需在同一参数路径上复核磨光器均方及其高度端点的误差。[Deshouillers–Iwaniec 1984，Lemma 1，pp. 310–311](https://doi.org/10.4064/aa-43-3-305-312) · [Baluyot，引理 3.1.6，p. 103](https://hdl.handle.net/1802/32855) · [常数传递与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7243166212)

近临界线上的磨光器均方还可以按傅里叶频率分解（手工推导，`ARGUED`）。取 $\sigma=1/2+1/\log U$、磨光器长度参数 $y=U^\theta$，用总质量为 $1$、宽度 $\Delta=U^{1-\delta}$ 的 Gaussian 对高度取平均。将均方乘以 $e^{it\log(p/q)}$，其中 $p>q>1$ 互素。设 $A=hm$、$B=kn$ 为磨光器和 $\zeta$ 的两列总指标。直接支与对偶支的相位都是 $t\log(pB/(qA))$，所以精确相消发生在 $qA=pB$。在两支和式中先扣除这些格点。对固定 $0<\theta<1/2$、$0<\delta<1/3$ 和任意 $\varepsilon>0$，在 $[U,V]$ 上对 Gaussian 中心积分后，非对角余项为 $O(U^{1/2+\theta+\varepsilon})$，对 $U\le V\le2U$ 一致。

两支光滑截断把可比的 $A,B$ 限在 $U^{1/2+\theta+\varepsilon}$ 尺度。按《OMEGA 数学》§8.1 的柯西乘法，把两列放在次数 $qA$ 和 $p(C-B)$，其中整数 $C$ 截住总指标。乘积的 $pC+r$ 次系数计数差值为 $r=qA-pB$ 的格点。每个 $A$ 至多匹配一个 $B$，所以按 $1/|r|$ 求和只产生一个调和因子。该倒数来自一次分部积分，中心窗的两个 Gaussian 边界把权重的总变差控制在 $2$ 以内。若逐个中心估计，$\theta+\delta<1/2$ 时最小非零频差乘 $\Delta$ 仍按正幂增长，可反复分部积分。例如 $p/q=3/2$、$\theta=\delta=1/4$ 时，中心窗估计仍成立，完整窗的首项来自精确比值，量级为 $U/\log U$，系数严格为正。原弧频率则需要控制超越数与有理比值的距离。 [Baluyot，(1.2.6)–(1.2.7)、(3.3.9)–(3.3.12)](https://hdl.handle.net/1802/32855) · [两支推导与格点复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7243713386)

回到横向积分的公式，在 $a=0$ 时，零点和经同高反射还原 $C_\lambda(T)$，只差归一化系数和有界的低高度项。增大 $a$ 会把每个右侧零点的权重改成 $\cosh(\lambda(\delta_\rho-a)_+)-1$，其中 $v_+=\max(v,0)$。将该权重的导数与 Selberg 密度界配对，右侧余项至多为 $O_\lambda((T/L)e^{-aL/4}+L)$。取 $a=1/L$ 只降低密度估计中的常数，合成谱上窄带与右侧余项均可达到 $T/L$ 量级。取 $a=8\log L/L$ 时，右侧上界降到 $O_\lambda(T/L^3+L)$。在这一宽度下，窄带的同频积分由偏移的二次矩决定。具体地，令 $D_\lambda(u,T)=\sum_{0<\gamma\le T,\,\delta_\rho>u}e^{i\lambda\gamma}$，按重数计并纳入高度上端点。相减两个横向积分的割线公式，再以 $\cosh(\lambda d)-1=\lambda^2 d^2/2+O_\lambda(d^4)$ 展开，得到以下手工推导（`ARGUED`）。

$$
\int_3^T e^{i\lambda t}\int_{1/2}^{1/2+a}\log|\zeta(\sigma+it)|\,d\sigma\,dt
=\pi\sum_{\substack{0<\gamma\le T\\\delta_\rho>0}}\delta_\rho^2 e^{i\lambda\gamma}
+O_\lambda(T/L^3+L),
\qquad a=8\log L/L.
$$

这里 $\sum_{\delta_\rho>0,\,0<\gamma\le T}\delta_\rho^4=O(T/L^3)$ 来自同一个 Selberg 密度界，固定素幂多项式的同频积分为 $O_\lambda(1)$。[Simonič，式 (3)，引 Selberg 密度界](https://arxiv.org/pdf/1910.08274v2#page=1)

二次矩等于 $2\int_0^{1/2}uD_\lambda(u,T)\,du$。若在 $0<u\le a$ 内只有一致界 $D_\lambda(u,T)=O_\lambda(T)$，分层积分给出 $O_\lambda(T(\log L)^2/L^2)$。双对数因子可以达到。每个相位周期只在末端放一对偏轴零点，偏移为 $\pm 4\log\log t/\log t$，其中 $t$ 是周期末端。这样的点数和偏移符合密度界，两枚临界线点的微移可精确抵消这对零点给带权和增加的部分。由此可同时保留光滑计数（误差 $O_\lambda(1)$）和同频带权端点首项（误差 $O_\lambda(1)$），而模型的二次矩仍为 $(8\lambda/\pi+o(1))T(\log L)^2/L^2$。要把实际 $\zeta$ 的窄带积分控制到 $O_\lambda(T/L^2)$，需要对二次矩取得同阶估计。[构造、端点与数值复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240157206)

在 $a=1/\log U$，双钟差 $\lambda=\theta_{804}-\theta_{724}$ 的短磨光器均方有无条件的同频估计（手工推导，`ARGUED`）。取固定 $0<\theta<1/2$、$0<\delta<1/3$，令 $M$ 为长度参数 $U^\theta$ 的 Baluyot 磨光器。用总质量为 $1$、宽度 $\Delta=U^{1-\delta}$ 的 Gaussian 平均 $e^{i\lambda t}|\zeta(1/2+a+it)M(1/2+a+it)|^2$。将读数对中心在 $[U,V]$ 上积分，所得量为 $O(Ue^{-c\log U/\log\log U})$，对 $U\le V\le2U$ 一致，某个 $c>0$ 只依赖固定参数。直接对高度取硬窗也有同阶界。若 $\theta+\delta<1/2$，逐中心的归一化读数为 $O(e^{-c'\log U/\log\log U})$，其中 $c'>0$。[Baluyot 的磨光器与平滑权，(1.2.6)–(1.2.7)、(3.3.5)](https://hdl.handle.net/1802/32855) · [双钟角的定义](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3)

近似函数方程的两支频差同为 $\lambda-\log(A/B)$，其中 $A=hm$、$B=kn$ 为两列总指标。对可比的 $A,B$，光滑截断给出上界 $C\ll_\varepsilon U^{1/2+\theta+\varepsilon}$。取 $X=e^\lambda$，选最后一个分母 $q\le2C$ 的渐近分数 $p/q$。《OMEGA 数学》§13.3 的欧拉–沃利斯单位行列式给出 $|X-p/q|<1/(2qC)$，所以 $qA-pB=r\ne0$ 时，$|A-XB|\ge |r|/(2q)$。每个 $r$ 只占 $B$ 的一个模 $q$ 剩余类。分部积分并按差值求和，给出 $O_\varepsilon(C^{1+\varepsilon}\log(2C))$ 的窗贡献。逐中心取两次分部积分，对 $B$ 分二进块求和，得到 $O_\varepsilon(C^{1+\varepsilon}\log(2C)/\Delta)$。渐近分数还会无限多次给出 $O(q^{-2})$ 的频差，所以整个整数格上的逐项分离无法为逐中心积分提供所需的正幂余量。[《OMEGA 数学》§13.3 的有限递推](https://github.com/the-omega-institute/trureturing-books/blob/d1913b2e462ab53900a8c07113c36f47fbcdc533/books/omega-math/zh/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant)

剩余格点为 $(A,B)=(p\ell,q\ell)$。它们的除数权之和 $\sum_\ell\tau(p\ell)\tau(q\ell)/(\sqrt{pq}\,\ell)$ 为 $O(q^{-1/2}(1+\log C)^4)$。在 $C=10^{12}$ 时，条带 $|A-XB|<1/(2q)$ 在 $1\le A,B\le C$ 内恰含一对 $(904311948389,855338904489)$，频差绝对值夹在 $(2.62109,2.62110)\times10^{-25}$ 内（有理区间复算）。把 $-i\log(e^{i\lambda})-\log(p/q)$ 代入 Waldschmidt 的对数线性型估计，其中底数 $e^{i\lambda}$ 为代数数，支取 $\log(e^{i\lambda})=i\lambda$。结合渐近分数误差界得到 $\log q\gg_\lambda\log C/\log\log C$，因此这组格点的总权重比任意固定对数负幂都小。要把均方界传回下文的一次偏移矩，还需控制相位加权的对数线性化误差与磨光器自身的对数模。[Waldschmidt，定理 1.1，第 466–467 页](https://doi.org/10.1017/S1446788700021443) · [推导与有理区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7243880151)

若要从同频均方进一步读出小振幅，可在幅度平面上做一次傅里叶变换。令 $Z(t)=\zeta(1/2+1/\log U+it)M(1/2+1/\log U+it)$，取长度参数 $U^{1/4}$ 的 Baluyot 原权。写 $H(t)=|Z(t)|^2$、$E_0=\int_U^V e^{i\lambda t}e^{-6H(t)}\,dt$。这就是以 $H/(1/4)$ 为振幅变量、阻尼点取 $3/2$ 时的第零阶读数。将《OMEGA 数学》§8.1 的指数柯西乘积应用到 $\exp(i r\sqrt{H}\,e^{\pm i\varphi}/2)$ 两因子，在归一圆周平均中只有阶数相等的项留存。所得读数是零阶贝塞尔函数 $J_0(r\sqrt H)$，它的绝对值至多为 $1$，并且只依赖幅度。均方提供的是这个读数在 $r=0$ 处的二次项。记 $\Phi(r;U,V)=\int_U^V e^{i\lambda t}J_0(r\sqrt{H(t)})\,dt$。两坐标的 Gaussian 傅里叶公式转成极坐标后给出（手工推导，`ARGUED`）

$$
E_0=\int_0^\infty \frac r{12}e^{-r^2/24}\Phi(r;U,V)\,dr,\qquad
\left|E_0-\int_0^R\frac r{12}e^{-r^2/24}\Phi(r;U,V)\,dr\right|
\le (V-U)e^{-R^2/24}.
$$

取 $R=\sqrt{24\log\log U}$，目标便等价于将该保留复相位的截内积分控制到 $O_\lambda(U/\log U)$，对 $U\le V\le2U$ 一致。半径平方中的系数 $24$ 对一般幅度已有前导阶障碍。对每个 $R\ge1$，把有界总变差的幅度平面符号测度调制到 $R<|\xi|<R+4/R$，再将正负部分安排在相位相反的两段弧上，得到周期幅度。整周期的同频均方和所有 $0\le r\le R$ 的 $\Phi$ 都消失，同时无权均方除以窗长后有一致上界。取 $U$ 为相位周期 $2\pi/\lambda$ 的整数倍，则 $E_0(U,2U)\ge cU R^{-4}e^{-R^2/24}$，其中 $c>0$ 与 $R,U$ 无关。因此对任意固定 $0<\epsilon<24$，只要 $1\le R^2\le(24-\epsilon)\log\log U$，即便整个 $0\le r\le R$ 的读数都相消，$E_0$ 仍可超出目标阶。实际磨光信号的截内积分仍待估计。[Baluyot，式 (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [《OMEGA 数学》§8.1](https://github.com/the-omega-institute/trureturing-books/blob/4260ecd591e0a1d63ac0fc2eaf2a6ec961c857c0/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#thm-ch08-dfinite-calculus-laws) · [反例与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244935701)

固定实部上的同频积分读出的是一次偏移矩。固定上文的非共振频率 $\lambda>0$。对充分大的 $U$，令 $L_U=\log U$、$0\le a\le 1/2$，零点按重数计，并设 $M_a(U,V)=\sum_{U<\gamma\le V}(\delta_\rho-a)_+e^{i\lambda\gamma}$。同一割线计算（`ARGUED`）在 $U\le V\le 2U$ 上一致给出

$$
\int_U^V e^{i\lambda t}\log|\zeta(1/2+a+it)|\,dt
=2\pi M_a(U,V)+O_\lambda(U/L_U^2+L_U).
$$

固定实部后，每条割线贡献的是 $\sinh(\lambda(\delta_\rho-a)_+)/\lambda$。用 Selberg 密度界控制偏移的三阶绝对矩，即得线性化余差。右边界的对数欧拉级数只有素幂频率，非共振使其积分一致有界。水平边界耗费 $O_\lambda(L_U)$，两端均取右极限以恢复 $(U,V]$。因此 $a=1/L_U$ 处的 $O_\lambda(U/L_U)$ 积分目标等价于同阶的一次矩估计。若只补充一致阈值界 $|D_\lambda(u,V)-D_\lambda(u,U)|\ll_\lambda U$，在 $u=4\log L_U/L_U$ 处切开分层积分，得到 $O_\lambda(U\log L_U/L_U)$。 [割线推导与密度估计](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240412364)

在高度尺度上，即使先合并相同总指标，再对窗贡献取绝对值，四次矩的条带仍可能累积大权重（手工推导，`ARGUED`）。取上文实际双钟差，令 $y=U^{1/4}$、$\sigma=1/2+1/\log U$、$I=[U/64,U/32)$。将 Baluyot 原权写成 $M(s)=\sum_h b_h h^{-s}$。《OMEGA 数学》§8.1 的柯西乘法把相同素数幂次相加，给出 $M^2$ 的系数 $B(h)=\sum_{uv=h}b_ub_v$。在 Hughes–Young 近似函数方程的每一支中，先限制 $m,n\in I$，再按 $(A,B)=(hm,kn)$ 合并。固定 $(A,B)$ 后，所有分解共用相位 $\lambda-\log(A/B)$，平滑权仍随 $mn=AB/(hk)$ 变化。 [Baluyot，式 (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [Hughes–Young，命题 2.1 与式 (38)–(41)](https://arxiv.org/pdf/0709.2345#page=6) · [《OMEGA 数学》§8.1](https://github.com/the-omega-institute/trureturing-books/blob/811235aaaf1ceb66cd91cfa864b5ac4cd21d4a25/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#def-ch08-dfinite-jets)

在 $|\lambda-\log(A/B)|\le1/U$ 的条带内，取窗 $[U,3U/2]$ 并除以 $U$。若 $A,B\in I$，唯一分解是 $h=k=1$。若 $U/32<A<3U/64$、$U/33\le B\le2U/65$，有贡献的格点只允许 $h=2,k=1$。原权满足 $B(1)=1$、$B(2)=2b_2=-2+O(1/\log U)$。两支的平滑权在这些格点上一致为正，窗内相位的余弦也为正。以欧拉–沃利斯渐近分数数出 $|A-XB|\le1/128$ 内的小除数见证后，第一块的归一和实部至少为常数乘 $(\log U/\log\log U)^2$，第二块的实部至多为同阶负量。$U=2^{20}$ 时，有理区间复算在完整 $1/U$ 条带的两块中分别找到 $696$ 和 $16$ 对有贡献的总指标。逐总指标取绝对值因而无法给出 $O_\lambda(1/\log U)$。全条带的带符号估计需要控制不同总指标对之间的相消。 [推导与有理区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7245818471)

用磨光器估计一次偏移矩时，相位加权的对数模必须处理小值。固定的深度区间可以单独估计。固定双钟差 $\lambda=\theta_{804}-\theta_{724}$ 和 $a=1/L_U$，取 $H(t)=|\zeta(1/2+a+it)M(1/2+a+it)|^2$ 及 Baluyot 原权的长度参数 $y=U^{1/4}$。在 $U\le V\le 2U$ 上，先对深度 $0\le s\le1$ 积分 $e^{i\lambda t}\mathbf1_{H(t)<e^{-2s}/4}$，再对高度积分。把 $H$ 截在 $[A,B]=[e^{-2}/4,1/4]$，记为 $H_c$，则该带符号积分 $I$ 恰为 $\int_U^V e^{i\lambda t}\tfrac12\log(B/H_c)\,dt$。这一步也涵盖 $H=0$，此时深度积分的权为 $1$。[Baluyot，印刷页 17，式 (1.2.6)–(1.2.7)](https://urresearch.rochester.edu/fileDownloadForInstitutionalItem.action?itemFileId=183460&itemId=33320#page=26)

令 $H_c=(A+B)/2+(B-A)\cos u/2$，其中 $u\in[0,\pi]$。把 $\cos u$ 作为《OMEGA 数学》§5.4 单位四元数轨道的首步内积，则 $T_n(\cos u)=\cos(nu)$ 是第 $n$ 步的读数。记 $C_n=\int_U^V e^{i\lambda t}\cos(nu(t))\,dt$、$W=\int_U^V e^{i\lambda t}\,dt$。取 $q_0=(1-e^{-1})/(1+e^{-1})$，则 $H_c/B=|1+q_0e^{iu}|^2/(1+q_0)^2$。展开对数并用 $|C_n|\le V-U$，得到手工推导（`ARGUED`）。[《OMEGA 数学》§5.4 的切比雪夫闭式](https://github.com/the-omega-institute/trureturing-books/blob/ff56d868871dc26a32772455db67e22b8358a81d/books/omega-math/zh/ch05-rational-cayley-rotations.md#thm-ch05-chebyshev-heap-recurrence)

$$
\begin{aligned}
I &= \log(1+q_0)W-\sum_{n=1}^{N}(-1)^{n+1}\frac{q_0^n}{n}C_n+R_N,\\
|R_N| &\le \frac{(V-U)q_0^{N+1}}{(N+1)(1-q_0)}.
\end{aligned}
$$

取 $N=\lceil\log L_U/|\log q_0|\rceil$，则 $W$ 项和尾项已有所需的 $O_\lambda(U/L_U)$ 界，只剩有限加权和。截平端点解释了这一步为何需要新的读数。令 $\phi=\lambda t/m$、$H=B(1+\cos\phi/2)$，其中 $m\ge6$ 为偶数。该模型只跨过上端点 $B$。原模幂 $H^j$ 在 $j<m$ 时缺少第 $m$ 阶谐波，因此整周期上的同频积分都为零。截平对数在 $\phi=\pi/2$ 处的导数却有大小为 $1/4$ 的跳跃。分部积分给出整周期上的 $I/(V-U)=-\cos(m\pi/2)/(4\pi m^2)+O(m^{-3})$。取 $m$ 为大于 $N$ 的最小偶数且 $m\ge6$，便得到 $N^{-2}$ 量级的归一化误差。实际 $\zeta M$ 的有限加权和仍需单独估计。[分部积分与数值复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244339442)

在 $a=1/L_U$ 处，给磨光器均方加上相位会产生另一种算术读数（手工推导，`ARGUED`）。取 $y=U^\theta$、$0<\theta<4/7$，沿用 Baluyot 的磨光器。若频率为 $\log(p/q)$，其中 $p>q>1$ 互素，则正负两列的总指标 $m,n$ 在 $qm=pn$ 时精确共振。磨光器指标为 $h,k$ 时，其权重由 $\gcd(qh,pk)$ 决定。《OMEGA 数学》§8.1 的柯西卷积逐项记录每个素数在 $h,k$ 中的四种出现方式。分子和分母中的素因子分别消掉一个 Mellin 极点，剩下直接项与对偶项共用的卷积积分。若 $p,q$ 各为不同素数的幂，积分由两个正核的互相关给出，严格为正。

例如 $p/q=3/2$、$\theta=1/2$ 时，取宽度 $\Delta=U^{1-\delta}$（固定 $0<\delta<1/3$），对 Gaussian 高度中心在 $[U,2U]$ 上积分，精确共振项等于 $cU/L_U+O(U/L_U^2)$，其中 $c\approx0.09277$（`NUM`）。这给出了完整均方中需要扣除的有理频率首项。对原弧模态，$e^\lambda$ 为超越数，剩余的是非对角误差。从均方通向上式的对数模积分还需要控制相位加权的对数误差及磨光器自身的对数模。 [Baluyot，(1.2.6)–(1.2.7)、(3.3.6)–(3.3.12) 与 §3.5](https://hdl.handle.net/1802/32855) · [留数推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7243570123) · [原弧频率的超越性](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3)

有理频率的例子表明，一次配对的算术权重能够决定同频均方的量级。幅度的非线性读数还会把更多指标配在一起。取 $Z(t)=\zeta(1/2+1/\log U+it)M(1/2+1/\log U+it)$，其中 $M$ 取长度参数 $U^{1/4}$ 的 Baluyot 原权。用《OMEGA 数学》§8.1 的指数射流乘积做归一化圆周平均，定义 $\Phi_Z(r;U,V)=\int_U^V e^{i\lambda t}J_0(r|Z(t)|)\,dt$。贝塞尔展开的 $r^2$ 项来自同频均方，$r^4$ 项则读出同频四次矩。对狄利克雷多项式，四次矩的频率由两个指标的乘积比值决定。一次配对的分离无法单独将 $\int_1^2(r/12)e^{-r^2/24}|\Phi_Z(r;U,V)|\,dr$ 控制到 $O_\lambda(U/\log U)$。[《OMEGA 数学》§8.1](https://github.com/the-omega-institute/trureturing-books/blob/a6eb7b490095b784755b2272a6c63ddcf63d053a/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#thm-ch08-dfinite-calculus-laws) · [Baluyot，式 (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855)

取 $e^\lambda$ 的渐近分数 $p/q$，令 $U=q^2/8$、$b=1/32$，并用四项狄利克雷多项式 $P(t)=b\sum_{n\in\{1,2,q,2p\}}n^{-it}$ 作对照（手工推导，`ARGUED`）。当 $q$ 增长时，单指标比值的对数与 $\lambda$ 保持固定正距离。由此 $P$ 的同频均方对所有右端点为 $O_\lambda(1)$。到了 $|P|^4$，乘积比值 $(2p\cdot1)/(2\cdot q)$ 出现四次。欧拉–沃利斯行列式给出的相邻渐近分数夹逼使 $|\lambda-\log(p/q)|<1/q^2$，所以这个相位在 $[U,2U]$ 上的实部至少为 $31/32$。其余比值的频差保持固定正距离。由于 $|P|\le1/8$，贝塞尔级数从六次项起的余差小于上述四次近共振项的九分之一（以未乘相位的系数计）。于是对充分大的 $q$ 及全部 $1\le r\le2$，有

$$
\operatorname{Re}\Phi_P(r;U,2U)\ge \frac{r^4b^4}{32}U.
$$

因此，即使最大指标只有 $O_\lambda(\sqrt U)$，而且振幅有一致上界，固定半径上的加权绝对积分仍可达到 $U$ 量级。这个例子的高指标系数固定为 $b$。沿乘积展开估计实际 $\zeta M$ 的固定半径读数时，还需控制算术权下的四次近共振、更高项和幅度尾部。[四项构造、复算与充分条件](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7245068745)

实际磨光四次矩在 $m,n\asymp U$ 处也有乘积近共振。沿用实际双钟差、$\sigma=1/2+1/\log U$ 和长度参数 $y=U^{1/4}$ 的 Baluyot 原权（手工推导，`ARGUED`）。按《OMEGA 数学》§8.1 的柯西乘法，以各素数的幂次为次数，得到 $M^2$ 的乘积系数与 $\zeta^2$ 的约数系数 $d_2(m)$。在 Hughes–Young 的近似函数方程中取四个偏移皆为 $1/\log U$、$G(z)=e^{z^2}$，两支的频差均为 $\lambda-\log(hm/(kn))$，其中 $h,k$ 是 $M^2$ 的指标。仅取系数为 $1$ 的 $h=k=1$，并限制 $U/64\le n\le U/32$、$|m-Xn|\le1/128$。由 Stirling 估计，两支光滑权在该条带上最终各至少为 $1/4$，对偶支的额外因子一致上下有界。频差绝对值至多为 $1/(2U)$，故 $[U,2U]$ 内每项的窗积分除以 $U$ 后，实部至少为常数乘 $d_2(m)d_2(n)/U$。[Baluyot，式 (1.2.6)–(1.2.7)](https://urresearch.rochester.edu/fileDownloadForInstitutionalItem.action?itemFileId=183460&itemId=33320#page=26) · [Hughes–Young，命题 2.1 与式 (40)–(41)](https://arxiv.org/pdf/0709.2345#page=6) · [《OMEGA 数学》§8.1](https://github.com/the-omega-institute/trureturing-books/blob/f0c5841b0d89ea10c21981931ff14cbc4a498e83/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#def-ch08-dfinite-jets)

沿用欧拉–沃利斯行列式的夹逼，取最后一个分母 $q\le\sqrt U$ 的渐近分数 $p/q$。对于 $d\mid n$、$e\mid m$，写 $n=dj$，把 $Xdj/e$ 的模一轨道按有理步长 $pd/(qe)$ 的周期分块。若 $1\le d,e\le\lfloor q^{1/4}\rfloor$，条带中至少有常数乘 $U/(de)$ 对满足整除条件。对 $d,e$ 求和，再用上文的对数线性型界得到 $\log q\gg_\lambda\log U/\log\log U$。因此在频带 $|\lambda-\log(hm/(kn))|\le1/U$ 内，两支分别对 $(h,k,m,n)$ 的窗积分逐项取模再求和，所得归一化质量各有下界 $\gg_\lambda(\log U/\log\log U)^2$。在 $U=2^{20}$ 的有理区间复算中，上述 $h=k=1$ 条带有 $256$ 对，截到 $d,e\le5$ 的除数权总和为 $1347$。[条带计数、解析权重与有理区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7245385715)

若两列总指标 $A=hm,B=kn$ 都不超过 $U^{1-\delta}$，其中 $0<\delta<1$ 固定，同一频带在两支中的归一化逐项绝对质量各为 $O_{\lambda,\delta,J}((\log U)^{-J})$，对任意固定 $J>0$ 成立。这个上界来自总指标处的除数权 $d_4(A)d_4(B)/\sqrt{AB}$ 与按整数差 $qA-pB$ 的分解，此时选取分母 $q\le2\lfloor U^{1-\delta}\rfloor$ 的最后一个渐近分数。要在高度尺度获得归一化 $O_\lambda(1/\log U)$ 界，仍需估计带符号的四次矩，特别是按 $A,B$ 聚合后保留算术权与复相位的条带和。[低指标上界与两支推导](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7245385715)

在实际磨光四次矩中，频差条带会收进同一既约比值的多个公共倍数。固定上述双钟差 $\lambda$，取 $a=1/L_U$、$\sigma=1/2+a$、$y=U^{1/4}$。固定 Baluyot 原权的截断指数余量，将 $|M|^4$ 乘入 Hughes–Young 的直接支和对偶支，只取 $m,n\in I=[U/64,U/32)$ 及 $|\lambda-\log(A/B)|\le1/U$，其中 $A=hm$、$B=kn$，$h,k$ 为 $M^2$ 的指标。按《OMEGA 数学》§13.3 的既约分母公式，令 $(A,B)=(gp,gq)$，其中 $g=\gcd(A,B)$。所有公共倍数共用频差 $\lambda-\log(p/q)$。对每个固定 $J>0$，在 $q\le U/L_U^{174+3J}$ 的范围内，两支各自的逐项绝对窗质量在除以 $U$ 后都为 $O(L_U^{-J})$，对 $U\le V\le2U$ 一致，并包含原截断内的全部公共倍数（手工推导，`ARGUED`）。[Baluyot，印刷页 17，(1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [Hughes–Young，命题 2.1 与 (37)–(41)](https://arxiv.org/pdf/0709.2345#page=6) · [《OMEGA 数学》§13.3](https://github.com/the-omega-institute/trureturing-books/blob/b3517680495c854f2cb34aa68953c449ae39c07f/books/omega-math/zh/ch13-computable-arithmetic-horizon.md#thm-ch13-reduced-den)

原权系数绝对值至多为 $1$，两支的平滑核在 $I\times I$ 上一致有界。令 $d_k$ 为有序 $k$ 因子分解数，卷积给出总指标对的归一绝对权上界 $C d_4(A)d_4(B)/\sqrt{AB}$。对公共倍数求和，用 $d_4(gp)\le d_4(g)d_4(p)$、$d_4(g)^2\le d_{16}(g)$ 和 $g$ 的多项式上限，得到每个既约比值的权至多为 $C L_U^{16}d_4(p)d_4(q)/q$。在 $Q\le q<2Q$ 时，不同既约比值相隔至少 $1/(4Q^2)$，因此条带内至多有 $O_\lambda(1+Q^2/U)$ 枚。若 $Q=o(U)$，固定任一列时另一列仅有长度 $O_\lambda(Q/U)$ 的取值区间，两列各自都无重复。由 $d_4^3\le d_{64}$ 及 63 个调和和，两列的三次矩各为 $O(Q(1+\log Q)^{63})$。Hölder 不等式给出整块绝对权 $O(L_U^{58}[Q^{-1/3}+(Q/U)^{1/3}])$。[推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246075767)

Waldschmidt 的对数线性型下界迫使入带分母满足 $\log q\gg_\lambda L_U/\log L_U$。据此把块权按二进尺度加到 $U/L_U^{174+3J}$ 即得所述节省。例如 $U=2^{20}$ 时，$1071/1013$ 在 $I	imes I$ 内有 14 个公共倍数，两列总指标均超过 $1024$。同一尺度下，$U=2^{20}$、$2^{14}\le q<2^{15}$ 的条带含 492 枚既约比值，分子与分母均各有 492 个不同整数（`CERT`）。对 $J=1$，该高度块的带符号四次矩估计余下 $q>U/L_U^{177}$ 的相关和，仍需控制其中原磨光器系数的相消。[Waldschmidt，定理 1.1](https://doi.org/10.1017/S1446788700021443) · [整数复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246075767)

即使二次矩在每个右闭窗中都很小，一次矩仍可达到 $U\log L_U/L_U$ 量级（合成谱，`ARGUED`）。令 $P=2\pi/\lambda$、$t_j=jP$、$d_j=4\log\log t_j/\log t_j$。从此后恒有 $d_j<1/2$ 的指标起，在每个周期末端放一对偏移 $\pm d_j$，两点均在临界带内。在 $t_j-P/2$ 处放两对偏移 $\pm d_j/\sqrt{2}$，相位与末端相反。完整周期的二次矩恰为零，一次矩却为 $(1-\sqrt{2})d_j+a$，只要两组正偏移都大于 $a$。于是二进窗内的二次矩只剩边界贡献，而 $M_{1/L_U}(U,2U)\sim-4(\sqrt{2}-1)U\log L_U/(P L_U)$。用带限核补偿这些偏轴点，可同时保留光滑计数、Selberg 型密度、同频带权硬窗首项和固定无素幂频带的平滑显式公式读数。[构造与数值复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240412364)

把阈值推广为 $a_\kappa=\kappa\log L_U/L_U$ 可直接检验下一目标。对每个固定的 $0<\kappa<2\sqrt{2}$ 及充分大的 $U$，二进窗内两组右侧偏移均超过 $a_\kappa$，并且每个完整周期的一次矩为
$$
(d_j-a_\kappa)-2(d_j/\sqrt{2}-a_\kappa)
=\bigl[\kappa-4(\sqrt{2}-1)+o(1)\bigr]\frac{\log L_U}{L_U}.
$$
因此在 $\kappa=2$ 时
$$
M_{a_2}(U,2U)=\frac{2-4(\sqrt{2}-1)+o(1)}{P}\frac{U\log L_U}{L_U},
\qquad 2-4(\sqrt{2}-1)=0.3431457505\ldots.
$$
同一构造的完整周期二次矩仍为 $d_j^2-2(d_j/\sqrt{2})^2=0$，任意右闭二进窗的二次矩只有两个边界部分，大小为 $O((\log L_U/L_U)^2)$。因此，单靠计数、指数 $1/4$ 的 Selberg 型密度、固定无素幂频带复取样和带权端点补偿，仍允许 $a_2$ 处的一次矩达到 $U\log\log U/\log U$。对实际 $\zeta$ 零点，从 $a$ 起积分零点计数的绝对上界，Jutila 指数为 $3/4$ 的密度界给出 $|M_a(U,V)|\ll U\exp(-3aL_U/4)$。在 $a_2$ 处已得 $O(U/L_U^{3/2})$，在 $a=1/L_U$ 处这一步给出 $O(U)$。[零点密度，定理 2.4](https://arxiv.org/pdf/1404.3080#page=5) · [参数化推导](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240636139) · [临界带内的右闭窗复算与密度积分](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240967665)

从磨光器均方过渡到小值估计时，可先检验振幅的一个平滑读数。取实际双钟差 $\lambda=\theta_{804}-\theta_{724}$、长度参数 $U^{1/4}$ 的 Baluyot 原权和 $a=1/L_U$。记 $H(t)=|\zeta(1/2+a+it)M(1/2+a+it)|^2$、$B=1/4$、$Y=H/B$。在正阻尼点 $s_0=3/2$ 定义射流所需的积分

$$
F(s)=\int_U^V e^{i\lambda t}e^{-sY(t)}\,dt,\qquad
E_k=\int_U^V e^{i\lambda t}e^{-s_0Y(t)}\frac{(s_0Y(t))^k}{k!}\,dt .
$$

目标是 $L_1=F(1)$。换元 $s=s_0(1+z)/(1-z)$ 将单位圆盘映到 $\operatorname{Re}s>0$，故 $F(s(z))$ 在圆盘上有界于 $V-U$。沿用《OMEGA 数学》§8.1 的逆元与指数系数展开，逐项展开 $e^{-s_0Y}\exp(-2s_0Yz/(1-z))$。所得第零阶系数为 $f_0=E_0$，第 $n\ge1$ 阶为 $f_n=\sum_{k=1}^{n}(-2)^k\binom{n-1}{k-1}E_k$。圆周平方平均给出 $\sum_{n\ge0}|f_n|^2\le(V-U)^2$。在 $s=1$ 对应的 $z=-1/5$ 处，柯西–施瓦茨不等式于是给出（手工推导，`ARGUED`）

$$
\left|L_1-\sum_{n=0}^N f_n(-1/5)^n\right|
\le \frac{V-U}{\sqrt{1-1/25}}\,5^{-(N+1)} .
$$

将有限和按 $E_k$ 收集后，权重绝对值之和至多为 $1+\sum_{n=1}^{N}5^{-n}2\cdot3^{n-1}\le2$。因此取 $N=\lceil\log L_U/\log 5\rceil$，只需对实际磨光信号的 $E_0,\ldots,E_N$ 在所有右端点上一致给出 $O_\lambda(U/L_U)$，即可得到同阶的 $L_1$ 界。这一归约允许任意有限非负可测振幅，包含 $H=0$ 和无界的情形。实际信号上的正阻尼估计仍待证明。[《OMEGA 数学》§8.1](https://github.com/the-omega-institute/trureturing-books/blob/97e8dfe150f1f03a9f18d0ac883ee9f80b3f9cbb/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#thm-ch08-dfinite-calculus-laws) · [误差阶、反例与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244794799)

在 $a=1/L_U$ 的磨光器路线中，可先控制一段固定的对数小值区间。取 $\lambda=\theta_{804}-\theta_{724}$、$Z(t)=\zeta(1/2+a+it)M(1/2+a+it)$，其中 $M$ 取长度参数 $U^{1/4}$ 的 Baluyot 原权。把 $H=|Z|^2$ 截在 $[A,B]=[e^{-2}/4,1/4]$，记为 $H_c$。令 $c=(A+B)/2$、$d=(B-A)/2$、$x=(H_c-c)/d$。于是 $x$ 可以作为《OMEGA 数学》§5.4 单位四元数轨道的首步内积，其第 $n$ 步读数为 $T_n(x)=\cos(n\arccos x)$。对 $U\le V\le2U$，写 $C_n=\int_U^V e^{i\lambda t}T_n(x(t))\,dt$、$W=\int_U^V e^{i\lambda t}\,dt$，以及 $D(s)=\int_U^V e^{i\lambda t}\mathbf1_{H(t)<Be^{-2s}}\,dt$。[Baluyot，式 (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [《OMEGA 数学》§5.4](https://github.com/the-omega-institute/trureturing-books/blob/97637c65aa6a7a9e8ff8ed3941c3e12621e06af3/books/omega-math/zh/ch05-rational-cayley-rotations.md#thm-ch05-chebyshev-heap-recurrence)

首条截平读数 $C_1$ 可以用原信号的拉普拉斯矩来估计。取 $q=e^{-H/B}$，把 $2q-1=\cos v$ 作为单位四元数轨道的首步内积。第 $n$ 步读数 $T_n(2q-1)$ 是 $q$ 的 $n$ 次多项式，即使 $H$ 无界也仍在 $[-1,1]$ 内取值。把截平坐标写成 $v$ 的偶函数 $F(v)$。它在 $q\notin[e^{-1},e^{-A/B}]$ 时为常数，故其活跃区间远离对数在 $q=0$ 的奇点。

设在 $[U,2U]$ 上，$H$ 距 $\{A,B\}$ 至多 $\varepsilon$ 的时间不超过 $KU\varepsilon$，其中 $K$ 固定。将 $F$ 与度数至多 $N$ 的归一化偶 Jackson 核 $J$ 卷积。步长 $s$ 的中心二阶差分在不跨折点处为 $O(s^2)$。跨折点时，差分为 $O(|s|)$，而对充分小的 $|s|$，$q=(1+\cos v)/2$ 的变化至多 $|s|/2$，对应的 $H$ 距截点至多 $eB|s|$。积分后的差分仍为 $O_K(U s^2)$。用核的二阶矩可得（手工推导，`ARGUED`）

$$
C_1=\sum_{j=0}^N b_{Nj}L_j
       +O_K\!\left(\frac{U}{(N+1)^2}\right),\qquad
L_j=\int_U^V e^{i\lambda t}e^{-jH(t)/B}\,dt .
$$

这里 $b_{Nj}$ 是 $\sum_{n=0}^N a_n\widehat J(n)T_n(2q-1)$ 的 $q^j$ 系数，$a_n$ 为 $F$ 的余弦系数，$L_0=W$。取 $N=\lceil\sqrt{L_U}\rceil$，只需将带符号的加权和估计到 $O_\lambda(U/L_U)$。误差阶可由无界的周期信号达到。令 $q=e^{-1}(1+\cos(\lambda t/m))$，其中 $m$ 是大于 $N$ 的最小偶数。此信号满足同一驻留界。整周期窗内 $L_0,\ldots,L_N$ 全部消失，上截点的导数跳跃给出 $C_1/(V-U)=B(-1)^{m/2}/(\pi d m^2)+O(m^{-3})$。实际磨光信号的驻留界和同频拉普拉斯估计仍待证明。[显式权重、证明与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244655409)

沿 $Be^{-2s}=c+d\cos u$ 换元，$D(s)$ 成为角阈值 $\arccos x>u$ 的相位积分，其奇延拓的第 $n$ 个正弦系数为 $2(W-C_n)/(\pi n)$。每个单点的阈值阶跃总变差至多为 $4$。用归一化的四次方 Jackson 核截到 $N$ 阶，核的一阶绝对矩为 $O(1/N)$，再对保留的正弦项用正交性，得到手工推导（`ARGUED`）

$$
\int_0^1 |D(s)|\,ds
\ll \frac{V-U}{N}
+\left(\sum_{n=1}^N\frac{|C_n-W|^2}{n^2}\right)^{1/2},\qquad N\ge1.
$$

截断误差的阶数可在 $H=c+d\cos(\lambda t/(N+1))$ 上达到。整周期窗内，$W$ 和前 $N$ 个 $C_n$ 都消失，$D(s)=-(V-U)\sin((N+1)u)/(\pi(N+1))$，其绝对值积分与 $(V-U)/(N+1)$ 同阶。因此，取 $N=\lceil L_U\rceil$ 后，实际 $Z$ 的加权平方和若在所有右端点上具有 $O(U/L_U)$ 的平方根，便足以控制这段小值积分。该同频估计仍待证明。[推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244202454)

若原模平方有固定上界，且在两个截点附近停留的时间随邻域宽度线性缩小，首条截平读数 $C_1$ 可以由原模平方的有限矩逼近。设 $0\le H\le2B$，且在 $[U,2U]$ 内，$H$ 距 $\{A,B\}$ 至多 $\varepsilon$ 的时间长度不超过 $KU\varepsilon$，其中 $K$ 固定。将原模平方写成 $H=B(1+\cos v)$，记原读数 $R_n=\int_U^V e^{i\lambda t}T_n(H(t)/B-1)\,dt$。此处《OMEGA 数学》§5.4 的首步内积取原坐标 $\cos v$，第 $n$ 步内积给出原模平方的 $n$ 次多项式。上一段的截平坐标给出被逼近的量 $C_1$。

把同一个偶 Jackson 核作用于 $v$ 的截平函数。除折点附近外，中心二阶差分为 $O(s^2)$。步长 $s$ 跨过折点时，差分可为 $O(|s|)$，此时 $H$ 距截点至多 $B|s|$，所以按高度积分后的差分仍为 $O(U s^2)$。核的二阶矩为 $O((N+1)^{-2})$，截平函数的第 $n$ 个余弦系数为 $O(n^{-2})$。于是对 $U\le V\le2U$ 一致得到（手工推导，`ARGUED`）

$$
|C_1|\ll \frac{(1+K)U}{(N+1)^2}+|W|+\sum_{n=1}^N\frac{|R_n|}{n^2},
\qquad N\ge1.
$$

取 $N=\lceil\sqrt{L_U}\rceil$，只需加权原读数之和达到 $O_\lambda(U/L_U)$。令 $H=B(1+\cos(\lambda t/m)/2)$，其中 $m$ 为大于 $N$ 的最小偶数。此模型在整周期窗满足上述时间长度条件，$W$ 和前 $N$ 个原读数全部消失。截过上端点 $B$ 后，直接积分得 $C_1/(V-U)=B(-1)^{m/2}/(2\pi d(m^2-1))$，达到二次误差的阶数。实际 $\zeta M$ 的同频均方只提供 $R_1$ 的信息。要应用此判据，仍需处理实际 $H$ 超出固定区间的部分、两个截点附近的时间长度及更高的原读数。[推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244477073)

对实际 $\zeta$ 零点，保留实部权重时，无须用 RH 作为解析输入也可在高度平均下读出端点项。令 $S(t)$ 为黎曼–冯·曼戈尔特公式中的辐角项，即离开零点高度时 $N(t)=1+\vartheta(t)/\pi+S(t)$，其中 $\vartheta$ 是黎曼–西格尔 $\vartheta$ 函数。从带权和中扣除光滑端点项

$$
R_X(t)=\sum_{0<\gamma\le t} X^{\rho-1/2}
       -\frac{e^{it\lambda}}{2\pi i\lambda}\log\frac{t}{2\pi}.
$$

手工推导（`ARGUED`）给出

$$
\frac1U\int_U^{2U}\bigl|e^{-it\lambda}R_X(t)-S(t)\bigr|^2\,dt=O_X(1),
\qquad
\frac1U\int_U^{2U}|R_X(t)|^2\,dt\sim\frac{\log\log U}{2\pi^2}.
$$

这次固定带宽 $B=1$。无条件的 Guinand–Weil 公式在复纵坐标 $\gamma-i(\beta-1/2)$ 处取样。恢复尖锐窗口时，同高的镜像零点 $\beta+i\gamma$ 与 $1-\beta+i\gamma$ 使复移位误差的一阶项抵消，只留下按 $(\beta-1/2)^2$ 加权的端点误差。Selberg 零点密度界给出 $\sum_{0<\gamma\le U}(\beta-1/2)^2=O(U/\log U)$。将这些权重按距窗口上端点的距离作立方衰减加权，所得误差的高度平均为 $O(1/\log U)$，逐点上界为 $O(\log U)$。二者相乘给出均方上界，下端点的误差则一致有界。[Carneiro 与 Milinovich，*On Littlewood's Estimate for the Modulus of the Zeta Function on the Critical Line*（2024），引理 4](https://arxiv.org/pdf/2403.17803v1#page=5) · [Simonič，*Explicit Zero Density Estimate for the Riemann Zeta-Function Near the Critical Line*（2019），式 (3)](https://arxiv.org/pdf/1910.08274v2)

实轴上的截断修正可用零点计数公式分部积分。上端点留下 $e^{it\lambda}S(t)$，其余为有界项和 $S_1(t)=\int_0^t S(u)\,du$ 与一个有限测度的卷积。该测度在原点有一个原子，其余部分的密度呈立方衰减。Selberg 对 $S_1$ 的均方界控制后一项，对 $S$ 的二阶矩给出上式的渐近常数。因此，对任意固定 $\varepsilon>0$，误差超过 $\varepsilon\log t$ 的高度在 $[U,2U]$ 中所占比例至多为 $O_X(\varepsilon^{-2}\log\log U/(\log U)^2)$。逐高度界仍需控制这些例外处的误差。[Selberg（1946），定理 6、7，见 Chirre 与 Quesada-Herrera 的 *The Second Moment of $S_n(t)$ on the Riemann Hypothesis*（2021），式 (1.4)–(1.5)](https://arxiv.org/pdf/2006.08503v2#page=2)

当每枚零点只保留纵坐标时，实部权重的差可以用同一个 $S_1$ 的横向积分表示。令 $J(t)=\int_{1/2}^{\infty}\log|\zeta(\sigma+it)|\,d\sigma$。在上述固定非共振频率下，对右闭截断有以下手工推导（`ARGUED`）。

$$
\sum_{0<\gamma\le T}\bigl(e^{\lambda\delta_\rho}-1\bigr)e^{i\lambda\gamma}
=\frac{\lambda^2}{\pi}\int_3^T e^{i\lambda t}J(t)\,dt+O_\lambda(\log T).
$$

同高反射把左侧化为临界线右边的两倍加权计数，单点权重为 $g(x)=\cosh(\lambda x)-1$，其中 $x=\beta-1/2>0$。把 $g$ 在 $x\le0$ 延拓为零，由 $g(0)=g'(0)=0$ 可知临界线上没有分布边界项。对 $\log|\zeta|$ 的分布拉普拉斯用 $e^{i\lambda t}g(x)$ 检验，体积分的系数由 $g''-\lambda^2g=\lambda^2$ 给出。取右边界 $\sigma=2$，其边界项与 $J$ 在 $\sigma\ge2$ 的尾部均可用绝对收敛的欧拉级数积分，非共振使相位积分一致有界。两条水平边界由局部对数导数估计控制在 $O_\lambda(\log T)$，上边界取右极限，纳入该高度的全部重数。[Titchmarsh，《黎曼 ζ 函数理论》第二版，§9.6(A)](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf) · [边界项推导](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239241148)

由柯西–黎曼方程，$J(t)/\pi$ 与 $S_1(t)$ 相差常数。把实部权重的差压到 $O_\lambda(\log T)$，等价于在同一频率下把 $\int_3^T e^{i\lambda t}S_1(t)\,dt$ 控制到这一阶。这一步需要在高度区间内累积相位抵消。

若在一个固定紧频带 $I\subset\mathbb R$ 内平均，可用密度界定量控制这种抵消。对 $U\ge3$，由手工推导（`ARGUED`）得到

$$
\int_I\max_{0\le T\le U}|C_\lambda(T)|^2\,d\lambda
\ll_I \frac{U}{(\log U)^2}.
$$

将纵坐标按单位高度分组，设第 $j$ 组的质量 $B_j$ 为该组内各零点的 $\delta_\rho^2$ 之和。每组有 $O(\log U)$ 枚零点，Selberg 密度界经分层积分给出 $\sum_{\gamma\le U}\delta_\rho^4\ll U/(\log U)^3$，故 $\sum_j B_j^2\ll U/(\log U)^2$。对组内的相位小数部分和双曲余弦权作幂级数展开，得到一族以组号为整数频率的 Fourier 多项式，各项的系数至多为 $B_j$ 乘可求和的因子。Carleson–Hunt 最大不等式控制所有完整分组的部分和，含截断高度的最后一组由自身质量控制，纳入等于上端点的纵坐标。[Simonič，式 (1)、(3)](https://arxiv.org/pdf/1910.08274v2#page=1) · [Oberlin 等，定理 1.1](https://arxiv.org/pdf/0910.1555#page=2) · [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239462563)

因此，在 $I$ 中存在某个 $T\le U$ 使差项的模超过 $A>0$ 的频率集合，测度至多为 $O_I(U/(A^2(\log U)^2))$。对二进高度应用 Borel–Cantelli 引理，就有 $C_\lambda(T)=O_{\lambda,\varepsilon}(\sqrt T/(\log T)^{1/2-\varepsilon})$，其中 $\varepsilon>0$ 任取，结论对几乎处处的 $\lambda$ 沿所有实数高度成立。球壳的指定模态构成可数集，仍需逐频率的算术估计。

固定频率目标的相位边界可在同一合成谱上精确看见。取 $\gamma_k=2\pi k$、$m_k=\lfloor\log(2\pi k)\rfloor$、$\delta_k=2/\log(2\pi k)$，并在每个 $\gamma_k$ 放置 $m_k$ 重的镜像零点。令 $u=1/\log T$ 且 $T=2\pi N$，则 $\delta_k>u$ 对所有 $\gamma_k\le T$ 成立，从而

$$
D_\lambda(u,T)=\sum_{k=16}^{N}m_k e^{2\pi i\lambda k}.
$$

若 $\lambda\notin\mathbb Z$，几何部分和的模不超过 $2/|1-e^{2\pi i\lambda}|$。对单调的 $m_k$ 作 Abel 分部求和，得到 $D_\lambda(u,T)=O_\lambda(\log T)$。若 $\lambda\in\mathbb Z$，相位完全共振，并且

$$
D_\lambda(u,T)=\sum_{k=16}^{N}\lfloor\log(2\pi k)\rfloor
=\frac{T}{2\pi}\log T+O(T).
$$

这个模型每个单位高度仍只有 $O(\log T)$ 个零点。并且 $\mathbf 1_{\{\delta_k>v\}}\le e^{1/2}(2\pi k)^{-v/4}$，在 $0\le v\le1/2$ 内偏轴计数为 $O(T^{1-v/4}\log T)$，保留了本节使用的 Selberg 型密度阶数。由此可见，计数、镜像和密度输入同时允许非整数频率的对数级相位和与整数频率的 $T\log T$ 共振，不能单独推出指定频率的 $O_\lambda(T)$。实际 $\zeta$ 的 $\lambda=\log X$（$\Lambda(X)=0$）仍需额外的纵坐标算术相位信息。[相位边界的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239588238)

在固定频率上，平滑权重可以抵消锐阈值所保留的相位。写 $D_\lambda(u,T)=\sum_{0<\gamma\le T,\ \beta>1/2+u}e^{i\lambda\gamma}$。上述格点显示了共振如何产生。即使进一步要求 $W_\lambda(T)$ 和 $S_\lambda(T)$ 都以 $O_\lambda(1)$ 误差跟随同一个光滑端点首项，锐阈值仍可保留 $T\log T$ 量级的相位和。

对任意固定 $\lambda>0$，另构造一组镜像谱（手工推导，`ARGUED`）。在每个长 $2\pi/\lambda$ 的周期内，以等距网格上的四枚为一组，按黎曼—冯·曼戈尔特光滑主项分配总数。将相位落在 $(0,\pi/2]$ 的每个网格点的一对零点赋予偏移 $\pm b$，在其反相点放两对偏移 $\pm a$。选取 $a,b$ 使 $\cosh(\lambda b)-1=2(\cosh(\lambda a)-1)$，于是每个反相配置对 $C_\lambda$ 的贡献精确抵消。各周期只微调右端点的一枚临界线上零点，便可给无权和补足光滑首项的周期增量。计数的余项为 $O_\lambda(1)$，偏轴密度仍满足上述 Selberg 型界，且 $C_\lambda(T)=O_\lambda(1/\log T)$。

若 $t_+$ 是周期右端，取 $b=6/(5\log t_+)$，则在充分高的周期内 $a<0.9/\log t_+$。取 $u=1/\log T$ 时，所有完整周期的较大偏移均入选，较小偏移只可能从 $t_+<T^{0.9}$ 的周期入选。第一象限的网格相位和于是留下

$$
D_\lambda(1/\log T,T)=\frac{1+i}{16\pi^2}\,T\log T+O_\lambda(T).
$$

同时消去前三个奇次谐波的带权差项，仍可留下超过四分之一的锐阈值读数（有限合成谱，`CERT`）。取双钟差 $\lambda=\theta_{804}-\theta_{724}$，令 $P=2\pi/\lambda$。在右闭窗 $(P,2P]$ 内，只在高度 $2P$ 和 $3P/2$ 放置镜像对。每对的实部为 $1/2\pm\delta_j$，其中 $\cosh(\lambda\delta_j)=x_j=1+j/32768$，$1\le j\le9$。由 $\cos\theta_{804}>1/2$ 可知两角之间 $\sin\theta<7/8$，所以 $\lambda>(80/1734)(8/7)$。这个下界给出 $\cosh(\lambda/2)\ge 1+\lambda^2/8>x_9$，九个偏移均在 $(0,1/2)$ 内。

令 $n_j$ 为两高度在偏移 $\delta_j$ 处的镜像对数之差，高处计正，低处计负。两高度的总对数相等，两处在每个奇次谐波上的相位分别为 $+1$ 和 $-1$。《OMEGA 数学》§5.4 的切比雪夫递推给出 $\cosh(m\lambda\delta_j)=T_m(x_j)$，故窗内在 $\lambda,3\lambda,5\lambda$ 的带权差项抵消与总对数相等，合起来恰是次数 $0,1,3,5$ 的有符号矩都为零。[切比雪夫递推](https://github.com/the-omega-institute/trureturing-books/blob/c443a6569b412f043587ae69ac5ba629723496d4/books/omega-math/zh/ch05-rational-cayley-rotations.md#thm-ch05-chebyshev-heap-recurrence)

在非空窗内用严格阈值 $\delta>\delta_4$，将右侧零点的 $e^{i\lambda\gamma}$ 之和的绝对值除以镜像对总数，所得最大值为 $10741514625/37594727653$，严格介于 $0.2857186444$ 与 $0.2857186445$ 之间。令 $f_j=\mathbf{1}_{j>4}$。证书在 $1,x,x^3,x^5$ 的张成空间中给出一个多项式 $p$，使九点上的 $|f_j-p(x_j)|$ 均不超过该分数。零矩条件允许在分子 $\left|\sum_j n_j f_j\right|$ 内减去 $\sum_j n_j p(x_j)$，而对数之和至少为 $\sum_j|n_j|$，即得上界。取支撑在 $j=2,4,5,7,9$ 的整数配置，使各占用点的误差恰好取界且符号与 $n_j$ 相同，便达到上界。这个分数刻画固定九点网格和两高度上的有限模型。[整数配置、对偶系数与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7252159013)

### 整数网格上取到锐界所需的对数 {#sec-ou-3-2-integer-grid-gcd}

在同一个有限合成谱中，把网格写成 $x_j=1+j/t$，允许任意整数 $t\ge32768$。要求每个偏移只在一个高度使用，并在 $\lambda,3\lambda,5\lambda,7\lambda$ 四个奇次谐波处抵消带权差项。对严格切口 $j>4$ 和 $j>5$，取到绝对归一化读数最大值的有符号对数分别支撑在 $\{1,2,4,5,7,9\}$ 和 $\{1,3,5,6,8,9\}$ 上。高度整体互换给出相反的符号。对每个切口，把五行矩阵 $((t+j)^m)_{m,j}$ 的行按 $m=0,1,3,5,7$、列按支撑上的 $j$ 递增排列。逐列删去一列所得的六个子式各除以共同的整数系数因子 $20160$，记为 $p_{k,i}(t)$，其中 $k$ 是切口指标，$i$ 是删去的列。定义

$$
G_k(t)=\gcd_i p_{k,i}(t),\qquad
N_k(t)=\frac{\sum_i p_{k,i}(t)}{G_k(t)}.
$$

这里 $N_k(t)$ 是取到最大值的最少镜像对数。切比雪夫递推把等对数和四个抵消条件化成这五个矩条件。固定符号并归一化后，极点最多占六个节点。令 $s=1/(t+5)$，把矩阵的幂改写为 $(1+(j-5)s)^m$。各五阶子式含共同因子 $s^{10}$。约去后，各子式与各候选读数的分母都为正。将所列支撑的读数和其他支撑及符号的读数交叉相乘，可用常数项减去其余项绝对值之和的下界判定差为正，其中 $0<s\le1/32773$。最优权重因而沿交错余子式给出的唯一方向取值，除以 $G_k(t)$ 后即得到该方向上的本原整数对数。

在这个精确整数计算中（`CERT`），两种切口的 $G_k$ 有相同的最小周期

$$
L=64\cdot729\cdot25\cdot7\cdot11\cdot109=9789595200.
$$

$G_4(t)$ 恒含因子 $2^2\cdot3^2\cdot5$。表中每一行给出相应素数幂整除 $G_4(t)$ 的充要条件。除恒有的幂次和表中所列的幂次外，再无其他素数幂整除 $G_4(t)$。

| 因子 | $t$ 的余数条件 |
| --- | --- |
| $2^3$ | $0,1,2\pmod{4}$ |
| $2^4$ | $1,4,5,6\pmod{8}$ |
| $2^5$ | $1,5,9,12,13,14\pmod{16}$ |
| $2^6$ | $13\pmod{16}$ |
| $2^7$ | $29\pmod{32}$ |
| $2^8$ | $61\pmod{64}$ |
| $3^3$ | $0,2,8\pmod{9}$ |
| $3^4$ | $8,18,20\pmod{27}$ |
| $3^5$ | $72\pmod{81}$ |
| $3^6$ | $153\pmod{243}$ |
| $3^7$ | $153\pmod{729}$ |
| $5^2$ | $22\pmod{25}$ |
| $7$ | $6\pmod{7}$ |
| $11$ | $4\pmod{11}$ |
| $109$ | $5\pmod{109}$ |

对 $G_5(t)$，在同一张表中用 $-t-10$ 代入 $t$，并保留恒有的因子。这里的代入用于余数计算。两支撑经 $j\mapsto10-j$ 相互对应。代入后每列的底数变成 $-(t+10-j)$，五行幂次之和为 $16$，而反转五列相当于 $10$ 次交换，所以子式的符号不变。例如 $G_4(32768)=1080$，而 $G_5(32768)=10800$。

为核对表格，用有理多项式的扩展欧几里得算法再清分母，可将第一组 $p_{4,i}$ 作整数多项式线性组合得到 $2^{14}3^{12}5^2\cdot7\cdot11\cdot109$。最大公约数整除这个常数。对其中每个素数 $p$，从模 $1$ 的唯一类开始。若 $r$ 是模 $p^a$ 的共同根，则逐一代入 $r+d p^a$（$0\le d<p$），只保留能使六个取值都被 $p^{a+1}$ 整除的类。这一递推也检查与 $p$ 不互素的类。对每个素数，表中最高幂的条件恰在对应的周期因子下取一个剩余类。因此 $G_4$ 的任一周期必须是这六个模数的倍数，而全表以它们的乘积为周期。反射后的表也给出同一个最小周期。这里的周期对应本原约分的除数，最少对数的分子仍是随网格变化的子式和。

实际 $\zeta$ 的逐频率权重差可以直接研究其平滑体积分，而锐阈值界还需要控制相位与偏移大小的关联。下一节的碰撞估计则需要在随高度增长的频带内控制零点和。[反相构造、端点推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240037839)

## 3.3 周期相位亏损、兰道窗转移与高斯碰撞极限 $1/\sqrt{\pi}$ {#sec-ou-3-3}

现在把倒高度时间区、周期相位区与对数时间区三段无缝焊在一起！在 `trureturing@dev` 中，下面这条三位一体的冻结定理首先在倒对数时间段 $16\pi/T \le |t| \le b/\log T$ 用相反相位弧证明 $1/(4096\log T)$ 的一致亏损，再在接收一致兰道零点和包络的前提下把亏损推进至 $b/\log T \le |t| \le \log T$（常数跃升为 $1/(32\log T)$），最终锁定调和加权实际 $\zeta$ 零点谱的**高斯硬碰撞极限 $1/\sqrt{\pi}$**：

::: {.theorem #thm-ou-ch03-harmonic-collision-limit title="周期相位亏损、兰道对数窗转移与调和零点高斯碰撞极限" lean="D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHPeriodicPhaseCoverage.harmonic_periodic_phase_deficit D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHLandauWindowTransfer.harmonic_landau_window_deficit D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHLogarithmicCollisionLimit.harmonic_zeta_collision_limit"}
假设经典黎曼假设（`RiemannHypothesis`）成立，沿用 [@thm-ou-ch03-harmonic-pair-ratio] 中的 $a_\gamma, W(T), w_\gamma, P_2(T)$ 与 $Z_T(t)$。

1. **周期相反相位弧亏损界**（[`harmonic_periodic_phase_deficit`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHPeriodicPhaseCoverage.harmonic_periodic_phase_deficit)）：存在常数 $L > 1$ 与 $b > 0$，使对一切 $T \ge L$ 及 $\frac{16\pi}{T} \le |t| \le \frac{b}{\log T}$，皆有

   $$
   1 - |Z_T(t)| \;\ge\; \frac{1}{4096\,\log T}.
   $$

2. **一致兰道包络下的对数时间亏损转移**（[`harmonic_landau_window_deficit`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHLandauWindowTransfer.harmonic_landau_window_deficit)）：给定 $b > 0$ 与 $C > 0$，若对一切 $V > 1$ 与 $t \neq 0$ 成立一致兰道零点和包络

   $$
   \left|\sum_{0 < \gamma \le V} m_\gamma e^{i\gamma t}\right| \;\le\; C\left(V + e^{|t|/2}(1 + |t|)^2 + e^{|t|/2}(1 + \log V) + \frac{\log V}{|t|}\right),
   $$

   则存在常数 $L > 1$，使对一切 $T \ge L$ 及 $\frac{b}{\log T} \le |t| \le \log T$，皆有

   $$
   1 - |Z_T(t)| \;\ge\; \frac{1}{32\,\log T}.
   $$

3. **调和加权 $\zeta$ 零点的高斯硬碰撞极限**（[`harmonic_zeta_collision_limit`](lean:D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHLogarithmicCollisionLimit.harmonic_zeta_collision_limit)）：在存在 $C > 0$ 使上述一致兰道包络成立的前提下，设实数列 $T_n \to \infty$、$\eta_n$ 最终为正，记方差尺度 $s_n := \sqrt{n P_2(T_n)/2}$。若满足 $(\log T_n)^2 / n \to 0$、$\eta_n / s_n \to 0$ 且 $\eta_n \log T_n \to \infty$，则频率差绝对值不超过 $\eta_n$ 的有序占用向量对加权碰撞和 $E_n(\eta_n)$ 精确满足

   $$
   \frac{s_n\,E_n(\eta_n)}{\eta_n\,W(T_n)^{2n}} \;\longrightarrow\; \frac{1}{\sqrt{\pi}}.
   $$

:::

::: proof
在第一款中，置周期 $H := 2\pi/|t|$，则在区间 $[T/2, T]$ 内可排入至少 $T/(8H)$ 个完整周期；每个周期内以相位 $0$ 与 $\pi$ 为起点各取宽 $H/16$ 的半开区间，短窗零点计数下界赋予两族相反相位弧各自至少 $\log T / (4096\pi)$ 的调和质量。把总得分投影到自身单位方向，按其实部正负挑选相反符号那一族（投影至多 $1/2$），即得亏损至少 $1/(4096\log T)$。在第二款中，在 $b/\log T \le |t| \le \log T$ 上对 $V = T$ 与 $V = 3T/4$ 分别套用一致兰道包络，差和模长至多 $2C(7 + 1/b)T$，对充分大 $T$ 严格低于 $(3T/4, T]$ 内解析重数计数下界 $T\log T / (16\pi)$ 的一半；用三角不等式与 $a_\gamma \ge m_\gamma/(2T)$ 转移给 $Z_T(t)$ 即得 $1/(32\log T)$。在第三款中，[@thm-ou-ch03-harmonic-pair-ratio] 保证中心窗 $|t| \le 1/T_n$ 的移动费耶尔积分给出高斯主项 $1/(2\sqrt{\pi})$；倒高度、周期相位与兰道转移三段拼接覆盖整个 $1/T_n \le |t| \le \log T_n$，统一亏损 $c/\log T_n$ 使 $|Z_{T_n}(t)|^{2n} \le \exp(-2cn/\log T_n)$ 压垮多项式前因子；再由全线相对截尾界（依托 $\eta_n \log T_n \to \infty$）将极限传回全实轴，最后对 $\eta_n$ 的固定正倍数作割线夹逼即得硬碰撞极限 $1/\sqrt{\pi}$。完整证明由 Lean 内核检查。
:::

值得一提的是上下游之间的完整衔接（`ARGUED / EXT-LEAN`）：在 `trureturing@dev` 中，[@thm-ou-ch03-landau-vertical] 的左右竖边界结合上边对数平方界已经推出含端点的一致的兰道零点包络（`actual_cutoff_landau_envelope`），从而在 RH 下自动满足 [@thm-ou-ch03-harmonic-collision-limit] 第 2、3 款所需的兰道前提；而 Alpöge 的外部形式化证明（`EXT-LEAN`）又直接给出了 `RiemannHypothesis`。至此，从零点分布到全局调和碰撞极限的纯数论主干已完全打通。

## 3.4 有限候选零点窗：第 $11431$ 枚的中点隔离与第 $8236$ / $8359$ 枚的三窗筛选 {#sec-ou-3-4}

现在把视角从 $T \to \infty$ 的全局渐近切回十九点贝伦德球壳实际读取的**具体有限零点窗口**。全书后续卷目中反复出现两组最具代表性的零点地标——**第 $11431$ 枚周围的十九零点局部窗**，以及**第 $8236$ / $8359$ 枚首次通过三物理窗口的零点**。让我们用严格区间算术（`CERT`）看清它们为何脱颖而出，以及各自的准确边界。

### 3.4.1 第 $11431$ 枚零点在 $[10000, 12999]$ 中的中点隔离、费耶尔份额与有限观察半径

在全书第二卷的规范交汇与两步质量算子检验中，第 $11431$ 枚正零点是一处核心样本。把它放进左右各九枚的十九零点局部窗口 $\#11422$ 至 $\#11440$，立刻浮现出四组经 $160$ 位 Arb 球算术认证的精确数字（`CERT`，复算脚本 [`ch39-zero-midpoint-fejer.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-zero-midpoint-fejer.py)、[`ch39-midpoint-weight-bound.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-midpoint-weight-bound.py)、[`ch39-finite-fejer-observation.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-finite-fejer-observation.py) 与 [`ch39-harmonic-local-observation.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-harmonic-local-observation.py)）：

1. **三千枚中心里的唯一孤立中点（$35.60$ 倍锐度优势）**：对每个中心编号 $n$，定义九邻域中点偏差 $E_n := \min_{1 \le i, j \le 9} |\gamma_{n - i} + \gamma_{n + j} - 2\gamma_n|$。在 $n = 10000$ 至 $12999$ 的全部 $3000$ 个中心（合计比较 $243{,}000$ 个三元组）中，无论是否除以局部平均间距，**第 $11431$ 枚均唯一排第一**：其几乎精准落在第 $11427$ 与第 $11436$ 枚正中，最小偏差

   $$
   \Delta = |\gamma_{11427} + \gamma_{11436} - 2\gamma_{11431}| \in (1.6812114283,\; 1.6812114285)\times 10^{-6},
   $$

   次小偏差者第 $11628$ 枚的偏差竟是它的 **$35.60$ 倍**（严格落在 $(35.59, 35.60)$ 内）！但切忌把这一局部特征神话为全谱唯一：由于黎曼—冯·曼戈尔特计数公式给出 $\gamma_N / N \to 0$，逐项求和立证 $E_n \le \gamma_{n+1} - \gamma_{n-1}$ 的均值趋零，因此在更高处满足绝对偏差小于 $E_{11431}$ 的中心具有自然密度 $1$（`ARGUED`）。

   这一有限排名能承受多大的高度误差？取未经归一化的前两名偏差 $a=E_{11431}$、$b=E_{11628}$，允许每个输入高度独立移动至多 $r$。中点偏差里，中心高度计两次，左右邻点各计一次，故每个候选偏差至多改变 $4r$。取最小值也保留这个界。只要 $a+4r<b-4r$，第 $11431$ 枚便仍独占首位。

   首次可能并列的半径恰为 $r_*=(b-a)/8\approx 7.270309445\times10^{-6}$。在 $r=r_*$ 处，让第一组三个高度（编号 $11427,11431,11436$）依次移动 $(-r,+r,-r)$，第二组（$11625,11628,11630$）反向移动，其余高度固定。两组原始带符号偏差均为负，移动后的绝对值分别为 $a+4r$ 和 $b-4r$。区间复算给出，第一名中心的其余 $80$ 个候选原始偏差均大于 $b+10^{-3}$，所以直到并列时，确定其中点的仍是原来的两个邻点。整个输入窗的相邻高度差均超过 $0.074$，这组移动也保持了高度次序。[有限窗区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2616#issuecomment-7244274770)

   若把偏差除以局部平均间距 $(\gamma_{n+9}-\gamma_{n-9})/18$，窗口两端的高度误差也会影响读数。首次并列仍出现在同一对中心，半径为 $7.293113168\times10^{-6}$（近似值）。两窗互不相交，四个端点又都在相应中点三元组之外，因而可以同时缩短第一窗的跨度、拉长第二窗的跨度，并让两个原始偏差相向移动。[归一化排名的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/2621#issuecomment-7244313307)

2. **占据对角主导的四阶费耶尔矩（$94.62\%$）**：在十九零点窗上取等权 $1/19$ 与分辨率 $\eta = 0.01$，无序对自身配对的占据对角背景恒为 $B = (19 + 4\times 171)/19^4 = 703/130321$，而总四阶费耶尔矩落在 $(0.00570094240512, 0.00570094240513)$，其中整整 **$94.62\%$**（精确值 $94.6224672\%$）来自自身占据对角。
3. **孤立碰撞带内的最大额外配对占比（$23.657\%$ / $23.670\%$）**：窗口内第二小异对间距为 $\Delta_2 \in (0.0023277388, 0.0023277390)$。只要分辨率落在 $\Delta < \eta \le \Delta_2$，三角核中唯一新冒头的非对角信号就是 $\gamma_{11427} + \gamma_{11436} \approx 2\gamma_{11431}$！同时对十九枚零点的非负概率权重与允许分辨率做联合极大化时，额外配对在三角核下的最大份额为 **$23.657017\%$**（恰在 $\eta = \Delta_2$ 取得，此时第二对落在三角核零点；固定 $\eta$ 时锐上限为 $4q/(8 + 2\sqrt{6} + 4q)$，$q = 1 - \Delta/\eta$），在闭带指示核下的最大份额为 $4/(12 + 2\sqrt{6}) \approx \mathbf{23.670068\%}$。闭带取 $\Delta \le \eta < \Delta_2$，使第二组配对仍在带外。若十九枚零点一律等权，闭带份额为 $4/707 \approx 0.565771\%$。
4. **首次辨出额外碰撞的有限观察半径（$111521$ 与 $111532$）**。在 $[-T,T]$ 上，把四次相位读数 $\bigl|\sum_j p_j e^{it\gamma_j}\bigr|^4$ 对费耶尔核 $K_\eta(t)=(1-\cos(\eta t))/(\pi\eta t^2)$ 积分，记为 $I_\eta(T)$。因为被积函数非负，$I_\eta(T)$ 随 $T$ 单调不减。若它超过整线上的占据对角基线 $B$，整线积分也超过 $B$，必有额外碰撞。在 $\eta=1/1000$ 时，等权下 $B=703/19^4$，球算术给出的有符号余量为

   $$
   \begin{aligned}
   I_\eta(111520)-B &\in (-1.864,-1.863)\times10^{-11},\\
   I_\eta(111521)-B &\in (2.960,2.961)\times10^{-10}.
   \end{aligned}
   $$

   两次读数各有至多 $1.8\times10^{-11}$ 的绝对积分误差时，仍能判定 $111521$ 是首次过阈值的整数半径。复算时，展开四次方，把频差 $d$ 的余弦积分写成 $\bigl(F_T(d+\eta)+F_T(d-\eta)-2F_T(d)\bigr)/(\pi\eta)$，其中 $F_T(a)=a\operatorname{Si}(aT)-(1-\cos(aT))/T$，由对 $(1-\cos(at))/t^2$ 分部积分得到。

   记上述有限余弦积分为 $C_{\eta,T}(d)$。在 $T=111521$ 处，孤立中点配对的两个方向共贡献 $4C_{\eta,T}(\Delta)/19^4$。仅扣除这两项后，相对 $B$ 的余量落在 $(-3.05165,-3.05163)\times10^{-5}$，读数落回阈值之下。其余异占据配对的整线系数为零，但在这个有限半径处合计贡献约 $1.5192\times10^{-9}$，大于上面的正余量。

   把仅保留占据对角与孤立中点配对的积分记为 $J_\eta(T)$。在 $\eta=10^{-3}$ 时，它的首次严格过阈整数半径为 $111526$。将带宽增至 $10^{-3}+10^{-9}$ 的过程中，完整读数在 $T=111520$ 处恰有一次越过 $B$，临界带宽 $\eta_*$ 落在 $(0.0010000006020,0.0010000006021)$。在此区间内，完整读数的首次严格过阈整数半径在 $\eta\le\eta_*$ 时为 $111521$，在 $\eta>\eta_*$ 时降为 $111520$，而 $J_\eta$ 始终首次过阈于 $111526$。[增大带宽的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/1996#issuecomment-7239325689)

   从 $10^{-3}$ 减小带宽至 $0.000999990$ 时，$J_\eta(111526)$ 先降至 $B$，其临界带宽为 $\eta_J\in(0.000999994536,0.000999994537)$。完整读数 $I_\eta(111521)$ 随后在 $\eta_I\in(0.000999990430,0.000999990431)$ 降至 $B$。在这个区间内，$J_\eta$ 的首次严格过阈整数半径在 $\eta\le\eta_J$ 时升至 $111527$，$I_\eta$ 的则在 $\eta\le\eta_I$ 时升至 $111522$。两次切换之间（$\eta_I<\eta\le\eta_J$），两个首过半径相差六个单位。增减带宽的两个区间都处于整线孤立碰撞带内。球算术利用 $F_T'(a)=\operatorname{Si}(aT)$ 围住相邻整数半径读数的带宽导数，并核验临界带宽两端的余量符号。[减小带宽的区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/1996#issuecomment-7240859714)

   采用局部调和权，将 $\gamma_j/(1/4+\gamma_j^2)$ 在十九零点窗内归一化，并以相应的占据对角为阈值。在 $\eta=10^{-3}$ 时，完整读数与仅保留对角及中点配对的读数分别首次严格过阈于 $111532$ 和 $111535$。把带宽降至 $0.000999992750$ 的过程中，完整读数先切换，次序与等权情形相反。两处临界带宽分别为 $\eta_I^{\mathrm{harm}}\in(0.000999997267,0.000999997268)$ 与 $\eta_J^{\mathrm{harm}}\in(0.000999992819,0.000999992820)$。在 $\eta\le\eta_I^{\mathrm{harm}}$ 时，完整读数的首过半径升至 $111533$。在 $\eta\le\eta_J^{\mathrm{harm}}$ 时，中点读数的首过半径升至 $111536$。两次切换之间（$\eta_J^{\mathrm{harm}}<\eta\le\eta_I^{\mathrm{harm}}$），首过半径只差两个单位，整线孤立配对依旧相同。[局部调和权区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241230555)

   固定局部调和权，把共同阈值提高到 $B+\epsilon$，其中 $0\le\epsilon\le4\times10^{-10}$。在起始带宽 $0.001$，完整读数的首过半径从 $111532$ 升至 $111533$，再升至 $111534$，两处临界偏移量分别在 $(8.3834,8.3835)\times10^{-11}$ 和 $(2.2458,2.2459)\times10^{-10}$ 内。中点读数从 $111535$ 升至 $111536$，临界偏移量在 $(2.2057,2.2058)\times10^{-10}$ 内。各临界值都是原起始半径上的读数减去 $B$，等号处已取较大半径。把带宽降至 $0.000999988$ 时，两种读数对每个偏移量都在带宽区间内部切换。球算术表明，各起始半径上的读数随带宽严格增大，并且在下端点低于它适用的最低阈值。[端点余量的区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7248717635)

   记 $h=0.001$、$\ell=0.000999988$、$a=I_h(111532)-B$、$b=J_h(111535)-B$。当带宽从 $0.001$ 降至 $0.000999988$ 时，只有在 $a\le\epsilon<b$ 时中点读数先完成第一次切换，在其余偏移量上则是完整读数先切换。在中点读数先切换的范围内，同一带宽下，$I_\eta(111533)-J_\eta(111535)$ 在包含两处临界带宽的区间 $[0.000999995,0.001]$ 内始终大于 $3.57\times10^{-12}$。两个读数的带宽导数均小于 $0.031$，所以这两处临界带宽相差超过 $1.15\times10^{-10}$。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3190)

   在上述偏移范围内，第一次与第二次切换的次序可以不同。当 $a\le\epsilon<b$ 时，完整读数与中点读数的起始半径分别为 $111533$ 和 $111535$。把带宽从 $h$ 降到 $\ell$，中点读数先完成第一次切换。若 $\epsilon\ge d=J_\ell(111536)-B\approx1.273323064\times10^{-10}$，两个读数都会完成第二次切换，此时完整读数先切换，两处临界带宽相差超过 $2.48\times10^{-9}$。在 $\epsilon=d$ 处，中点读数恰在 $\ell$ 切换，因为等于阈值不算严格通过。若 $a\le\epsilon<d$，完整读数仍会完成第二次切换，而中点读数在 $\ell$ 处仍以 $111536$ 为首过半径。整线积分始终只保留同一非对角碰撞。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3216)

   同一区间 $a\le\epsilon<b$ 内，将带宽降至 $\ell$。若阈值低于 $I_\ell(111535)$，完整读数恰有两次切换，首过半径为 $111535$。阈值达到或超过 $I_\ell(111535)$ 则恰有三次切换，首过半径为 $111536$，相等时第三次切换恰在 $\ell$ 发生。半径 $111536$ 的读数随带宽严格递增，即使在 $\ell$ 处也比阈值区间的上端高出 $1.77569\times10^{-10}$ 以上。[首过半径区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3292#issuecomment-7250260870)

   保持十九零点的局部调和权，单独把共同阈值从 $B$ 降为 $B-\delta$，其中 $0\le\delta\le6\times10^{-11}$。在起始带宽 $0.001$ 下，只有当 $\delta$ 超过 $\delta_I=B-I_{0.001}(111531)\in(2.762,2.764)\times10^{-12}$ 时，完整读数的首过半径才从 $111532$ 降至 $111531$。同样，只有当 $\delta$ 超过 $\delta_J=B-J_{0.001}(111534)\in(5.481,5.483)\times10^{-11}$ 时，中点读数的首过半径才从 $111535$ 降至 $111534$。在两个边界上，较小半径处的读数恰等于阈值，因而首过半径仍取较大值。

   将带宽降至 $0.000999988$，在 $0\le\delta\le\delta_J$ 时完整读数先切换，在 $\delta_J<\delta\le6\times10^{-11}$ 时中点读数先切换。两种读数在各自的起始半径处均随带宽严格递增，并在区间内各一次达到阈值。比较同一带宽下的两个读数时，共同阈值抵消。只有中点读数的起始半径降至 $111534$ 后，它才在整个带宽区间内低于相应的完整读数，因此缩窄带宽时先达到阈值。整线积分在这一带宽区间内仍只有同一中点碰撞。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7248481700)

   回到未作偏移的占据对角阈值。接近纯调和权时，完整读数仍先切换。令 $\lambda$ 为等权与局部调和权线性混合中的调和比例，沿用对应的占据对角作严格阈值。在 $0.980\le\lambda\le1$ 内，中点读数在带宽 $0.001$ 下的首过半径恒为 $111535$。完整读数的首过半径在唯一的 $\lambda_h\in(0.9988720343046,0.9988720343048)$ 处从 $111531$ 升至 $111532$，因为此时 $I_{0.001}(111531)$ 恰好等于阈值。带宽由 $0.001$ 降至 $0.000999988$ 时，完整读数在跳变前、取等处和跳变后都先切换。在整个带宽区间，以各自的起点半径比较，中点读数在跳变前比完整读数高出 $2.21\times10^{-10}$ 以上，自取等起仍高出 $1.35\times10^{-10}$ 以上。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7247844368)

   回到纯局部调和权（$\lambda=1$），容许阈值在占据对角附近变化。记 $L_r=I_{0.000999988}(r)$、$H_r=I_{0.001}(r)$。对 $[H_{111530},L_{111540})$ 内的任意严格阈值，把带宽由 $0.001$ 降到 $0.000999988$ 时，完整读数的首过半径至多切换三次（区间算术证书）。半径 $r$ 恰在阈值落入 $[L_r,H_r)$ 时失去首过资格，因为读数随带宽严格递增，而等于阈值就已不再严格过阈。按两端读数的次序计算这些区间的重叠，恰有三次切换的阈值为 $[L_{r+2},H_r)$，其中 $r=111531,111532,111533,111534$。当阈值落在 $[H_{111537},L_{111538})$ 内时，首过半径始终是 $111538$。[区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3323)

   固定十九零点窗内归一化的局部调和权，以 $B+\epsilon$ 为共同阈值。令 $h=0.001$、$\ell=0.000999988$，取 $I_h(111530)-B\le\epsilon<I_\ell(111540)-B$。带宽由 $h$ 降到 $\ell$ 时，整线积分始终只含同一组额外配对，两个有限读数的首过半径却可以有不同的切换次数。区间算术给出相关整数半径上两个读数的带宽导数均为正。对读数 $X=I,J$，半径 $r$ 恰在 $X_\ell(r)-B\le\epsilon<X_h(r)-B$ 时退出首过判定。左端取等时恰在终点切换，右端取等时在起点已经不过阈。两种 Arb 展开均给出切换次数之差（完整减中点）的锐界 $-2$ 和 $2$。如取 $\epsilon=10^{-9}$，完整读数的首过半径始终为 $111538$，中点读数则从 $111538$ 两次切换至 $111540$。[区间证书、取等区间与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/3366#issuecomment-7251043392)

   让权重从等权向局部调和权 $q_j$ 线性变化，取 $p_j(\lambda)=(1-\lambda)/19+\lambda q_j$，并以相应的占据对角 $B(\lambda)$ 作阈值。从 $10^{-3}$ 向下调带宽时，切换次序首次反转于 $\lambda_*\in(0.0698340625,0.06983421875)$。在 $0\le\lambda<\lambda_*$ 时，中点读数 $J_\eta$ 先切换。到 $\lambda=\lambda_*$，它在起始带宽、半径 $111526$ 处等于阈值，首次严格过阈的起点半径因而升至 $111527$，完整读数 $I_\eta$ 转而先切换。[首次反转的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241398183)

   当 $J_\eta$ 的起点半径仍为 $111527$ 时，$I_\eta$ 的起点半径在 $\alpha\in(0.12207199,0.12207204)$ 处升至 $111522$，仍是 $I_\eta$ 先切换。到 $\beta\in(0.1341334765625,0.134133515625)$，$I_{10^{-3}}(111522)$ 降至 $B(\beta)$，起点半径升至 $111523$，由 $J_\eta$ 先切换的次序恢复。[完整读数跳变的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241612699)

   随后 $I_\eta$ 的起点半径保持在 $111523$。中点读数的起点半径升至 $111528$ 与 $111529$ 时，仍是 $J_\eta$ 先切换。到 $\lambda=\chi\in(0.4121722900,0.4121722925)$，$J_{10^{-3}}(111529)$ 降至 $B(\chi)$，起点半径升至 $111530$，于是 $I_\eta$ 先切换。这个次序保持到下一次完整读数的起点半径跳变。设 $\lambda_d\in(0.418858349609375,0.4188583740234375)$ 为 $I_{10^{-3}}(111523)=B(\lambda_d)$ 的边界，则从 $\lambda_d$ 起，$I_\eta$ 的起点半径升至 $111524$，$J_\eta$ 仍从 $111530$ 起步并恢复先切换，直至 $\lambda=0.420$。区间算术在整个比较范围内严格分开两处临界带宽，整线孤立配对始终相同。[中点读数跳变的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241765575) [完整读数升至 $111524$ 的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7241915865)

   通用相对截尾界分别给出 $11{,}330{,}943$（等权）与 $11{,}331{,}843$（局部调和权）的充分半径。

   对同一十九零点窗（`CERT`），取混合权重 $p_j(\lambda)=(1-\lambda)/19+\lambda q_j$，其中 $q_j$ 为在窗内归一化的局部调和权。在 $0.420\le\lambda\le0.526$ 内，完整读数 $I_\eta$ 在初始带宽 $\eta_0=10^{-3}$ 首次过阈的整数半径始终是 $111524$。在同一参数区间内，中点读数 $J_\eta$ 满足 $J_{\eta_0}(111530)=B(\lambda)$ 的唯一参数是 $\lambda_e\in(0.5257718489,0.5257718490)$，其中 $B(\lambda)$ 是混合权重的占据对角。首过半径要求读数严格大于 $B(\lambda)$，所以等号成立时，中点读数的首过半径已经升至 $111531$。在 $0.420\le\lambda<\lambda_e$ 内，中点读数从 $111530$ 起步，缩窄带宽时先切换。在 $\lambda_e\le\lambda\le0.526$ 内，中点读数从 $111531$ 起步，缩窄带宽时完整读数先切换。

   球算术在整个参数矩形 $0.420\le\lambda\le0.526$、$0.000999990\le\eta\le0.001$ 上给出

   $$
   \begin{aligned}
   I_\eta(111524)-J_\eta(111530) &> 2.26\times10^{-11},\\
   J_\eta(111531)-I_\eta(111524) &> 2.52\times10^{-10}.
   \end{aligned}
   $$

   在各自的初始半径上，两种读数都随带宽严格递增，并各在条带内一次达到阈值。左侧的中点读数降至阈值时，或右侧的完整读数降至阈值时，另一读数的过阈余量大于上面对应的差界。带宽导数小于 $0.031$，由中值定理，两处临界带宽在 $\lambda<\lambda_e$ 一侧相差大于 $7.2\times10^{-10}$，在 $\lambda\ge\lambda_e$ 一侧相差大于 $8.1\times10^{-9}$。整线孤立配对在整个条带内保持相同。 [次序反转的区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7242089738)

   沿用同一十九零点窗、混合权重与阈值 $B(\lambda)$，继续比较 $0.526\le\lambda\le0.980$（区间证书，`CERT`）。对每个 $\lambda$，两种读数的起始半径各自在 $\eta_0=0.001$ 处取首次严格超过 $B(\lambda)$ 的整数半径。固定这两个半径并缩窄带宽，先降至 $B(\lambda)$ 的读数先切换。表中前三行把带宽降至 $0.000999990$，其余各行降至 $0.000999988$，各行均包含两次切换。

   记 $\lambda_{I,T}$ 为该行满足 $I_{\eta_0}(T)=B(\lambda)$ 的唯一参数，$\lambda_{J,T}$ 同理。下标 $T$ 是跳变前的半径。每行箭头左侧适用于 $\lambda$ 严格小于该行阈值，右侧适用于 $\lambda$ 等于或大于阈值。等号成立时，旧半径已达不到严格过阈的要求。

   | 参数范围 | 跳变参数 | 起始半径 $(I,J)$ | 先切换 | 依据 |
   | :--- | :--- | :--- | :---: | :--- |
   | $[0.526,0.540]$ | $\lambda_{I,111524}\in(0.53540606039,0.53540606046)$ | $(111524,111531)\to(111525,111531)$ | $I\to I$ | [区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7242272636) |
   | $[0.540,0.566]$ | $\lambda_{I,111525}\in(0.55593372523,0.55593372536)$ | $(111525,111531)\to(111526,111531)$ | $I\to J$ | [区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7242667431) |
   | $[0.566,0.642]$ | $\lambda_{J,111531}\in(0.63911641335,0.63911641345)$ | $(111526,111531)\to(111526,111532)$ | $J\to I$ | [区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7242959720) |
   | $[0.642,0.670]$ | $\lambda_{I,111526}\in(0.66508179867,0.66508179874)$ | $(111526,111532)\to(111527,111532)$ | $I\to J$ | [区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7243098112) |
   | $[0.670,0.780]$ | $\lambda_{J,111532}\in(0.75220692664,0.75220692680)$ | $(111527,111532)\to(111527,111533)$ | $J\to I$ | [区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7243264090) |
   | $[0.780,0.825]$ | $\lambda_{I,111527}\in(0.80358518791,0.80358518798)$ | $(111527,111533)\to(111528,111533)$ | $I\to I$ | [区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7243430726) |
   | $[0.825,0.860]$ | $\lambda_{I,111528}\in(0.84153749826,0.84153749836)$ | $(111528,111533)\to(111529,111533)$ | $I\to J$ | [区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7243925260) |
   | $[0.860,0.86515]$ | $\lambda_{J,111533}\in(0.865044324317,0.865044324320)$ | $(111529,111533)\to(111529,111534)$ | $J\to I$ | [区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7244515556) |
   | $[0.86515,0.8655]$ | $\lambda_{I,111529}\in(0.865286675900,0.865286675901)$ | $(111529,111534)\to(111530,111534)$ | $I\to I$ | [区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7244856825) |
   | $[0.8655,0.925]$ | $\lambda_{I,111530}\in(0.9216034387834,0.9216034387836)$ | $(111530,111534)\to(111531,111534)$ | $I\to J$ | [区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7245365706) |
   | $[0.925,0.980]$ | $\lambda_{J,111534}\in(0.9776295354790,0.9776295354792)$ | $(111531,111534)\to(111531,111535)$ | $J\to I$ | [区间证书](https://github.com/the-omega-institute/trureturing-books/issues/2243#issuecomment-7246490340) |

   在各自起始半径上，$0.526\le\lambda<\lambda_{I,111524}$ 时，中点读数比完整读数高出至少 $2.52\times10^{-10}$。在 $\lambda_{I,111524}\le\lambda<\lambda_{I,111525}$ 时，这一差值至少为 $2.01\times10^{-10}$。在 $\lambda_{I,111525}\le\lambda\le0.566$ 时，完整读数比中点读数高出至少 $6.25\times10^{-11}$。在 $[0.780,0.825]$ 的跳变两侧，中点读数均比完整读数高出至少 $5.59\times10^{-11}$。在 $[0.925,0.980]$ 内，跳变前完整读数与中点读数之差大于 $5.09\times10^{-11}$，从跳变点起，中点读数与完整读数之差大于 $2.22\times10^{-10}$。这些差界在相应的整个带宽区间内成立，整线积分中始终只有同一组孤立中点碰撞。

   当 $\lambda_{I,111526}\le\lambda\le0.670$ 时，若带宽只降至 $0.000999990$，完整读数在起始半径 $111527$ 处始终严格高于 $B(\lambda)$。

::: {.example #ex-ou-ch03-fejer-11431 title="孤立碰撞带 23.670% 锐上限的三行初等推导"}
在 $\Delta < \eta \le \Delta_2$ 的孤立分辨率带内，记 $\#11427, \#11436, \#11431$ 三个零点的概率权重依次为 $x, y, z \ge 0$，令 $q := 1 - \Delta/\eta \in (0, 1]$。额外配对贡献恰为 $4q x y z^2$，而占据对角为 $D = \sum_i p_i^4 + 4\sum_{i < j} p_i^2 p_j^2$；其余十六个权重只能增大分母。对 $x, y > 0$ 设 $t := z^2 / (xy)$，由 $x^2 + y^2 \ge 2xy$ 立得

$$
D \;\ge\; x^4 + y^4 + z^4 + 4(x^2 y^2 + x^2 z^2 + y^2 z^2) \;\ge\; (xy)^2\bigl(6 + 8t + t^2\bigr).
$$

从而额外信号与对角之比受均值不等式 $t + 6/t \ge 2\sqrt{6}$ 精确封顶：

$$
\frac{4q x y z^2}{D} \;\le\; \frac{4q}{8 + t + 6/t} \;\le\; \frac{4q}{8 + 2\sqrt{6}} \quad \Longrightarrow \quad \frac{\text{额外贡献}}{\text{总四阶矩}} \;\le\; \frac{4q}{8 + 2\sqrt{6} + 4q}.
$$

等号恰在 $x = y \approx 0.280498$、$z = 6^{1/4}x \approx 0.439003$、其余十六项归零时取到。闭带指示核在 $\Delta \le \eta < \Delta_2$ 取 $q=1$。三角核下的最大份额在 $\eta=\Delta_2$ 取得，因为此时 $q$ 最大，而第二处间距恰落在核的零点上。若改用等权 $x=y=z=1/19$，闭带额外项为 $4/19^4$，占据对角为 $703/19^4$，所以额外项占总和的 $4/707$。
:::

第 11422–11440 枚零点的有限读数还可用来衡量阈值误差（区间证书，`CERT`）。沿用窗内归一化的局部调和权，将带宽从 $h=0.001$ 降至 $\ell=0.000999988$。记 $H_R(T)=R_h(T)-B$ 与 $L_R(T)=R_\ell(T)-B$，其中 $R=I$ 是完整读数，$R=J$ 是中点读数，$B$ 是占据对角。两种读数各自使用阈值 $B+\varepsilon_R$，并要求两种实际偏移 $\varepsilon_R$ 都落在 $[H_I(111530),L_I(111540))$ 内。半径 $T$ 在降带宽时退出严格过阈的条件是 $\varepsilon_R\in[L_R(T),H_R(T))$。这个区间包含在终点带宽处恰好等于阈值的情形，排除起始带宽处已等于阈值的情形。

在上述偏移范围内，完整读数切换零至三次，中点读数切换一次或两次。因此完整读数比中点读数多切换两次时，两者的次数只能是 $(3,1)$。少切换两次时只能是 $(0,2)$。若两种偏移各自可在同一个闭区间 $[c-r,c+r]$ 内独立变化，这个闭区间就必须落在两种次数都保持固定的某个共同区间 $[a,b)$ 内。取 $c$ 为区间中点可容许任意 $r<(b-a)/2$。右端点的次数会改变，因而闭区间的半径取不到上确界。

多切换两次时，最宽的共同区间是 $[H_J(111534),H_I(111531))$，半宽在 $[2.602645,2.602646]\times10^{-11}$ 内。少切换两次时，共同区间是 $[H_I(111537),L_I(111538))$，半宽在 $[1.377048,1.377049]\times10^{-11}$ 内。无论如何选择共同的标称偏移 $c$，两种偏移若各可能有 $5\times10^{-11}$ 的误差，就无法保证任一方向的两次切换差。[区间证书与复算](https://github.com/the-omega-institute/trureturing-books/issues/3408#issuecomment-7251555039)

### 3.4.2 第 $8236$ 枚与第 $8359$ 枚如何跨入三物理窗口筛选

把单窗统计升级为[第二卷](ch04-gauge-crossings-and-monotone-barriers.md)–[第四卷](ch10-regge-gravity-and-spin2.md)共同使用的**三物理窗口筛选**——同时要求（i）五种规范荷各留恰好三个轻模、（ii）两圈尖阈值强耦合落入 $0.117 < \alpha_s(M_Z) < 0.119$、（iii）四层一圈曲率比相对目标误差低于 $0.2\%$——逐枚编号穷举揭示出另一幕极具戏剧性的图景（`CERT / MODEL`，复算脚本 [`ch39-first-three-mode-observables.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-first-three-mode-observables.py) 与 [`ch39-neutral-site-variance-gap.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-neutral-site-variance-gap.py)）：

| 轻重谱分界方案 | 穷举范围 | 五荷各三轻模数 | 强耦合合格数 | 曲率合格数 | 首次三窗全通零点 | 首枚实测读数（$\alpha_s$ / 曲率比） |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| 常数分界 $9$ | $\#1\text{–}\#8192$ | $67$ | $22$ | $2$（$\#6514, \#8035$） | 无（$0$ 枚） | — |
| 常数分界 $9$ | $\#1\text{–}\#8359$ | $69$ | $23$ | $3$ | **$\#8359$**（$\gamma \approx 8462.07$） | $(0.1184112, 0.1184213)$ / $0.99935102$ |
| 站点方差最小割 $T = 9 + (1 - \delta)^2$ | $\#1\text{–}\#8359$ | — | — | — | **$\#8236$**（$\gamma \approx 8354.92$） | $(0.1183058, 0.1183120)$ / $1.00093826$ |

细节本身就是最好的教材：在常数分界 $9$ 下，前 $8192$ 枚零点中强耦合窗与曲率窗的交集完全为空，直到第 **$8359$** 枚才首次同时通过三项检验（但把先前校准的味张量移到第 $8359$ 枚时，留出检验读出的 $|V_{ub}| \approx 0.00287268$ 比参考值低 $23.026\%$）。一旦把人工常数 $9$ 换为全壳非平凡二分的最小跨界边权平方和——即内禀的**站点方差分界** $T = 9 + (1 - \delta)^2$——原本因荷六第三个按序排列的两步质量落在 $(9.2060725, 9.2060740)$（处于 $9$ 与 $T$ 之间，而其第三个单步本征值约为 $8.6634$）而被挡在门外的第 **$8236$** 枚立刻率先过关，与第 $8359$ 枚并列成为前 $8359$ 枚中的全部两枚三窗命中（类似地，更高处的第 $148341$ 枚也在分界 $9$ 时荷六仅留两模，而在站点方差分界下五荷各三模且通过全部三窗）。

### 3.4.3 二维瓦勒（Vaaler）定量偏差界、稀疏替换障碍与高段见证 $\#10^{12}+4576$ {#sec-ou-3-4-3}

为了把“有限无权傅里叶数据究竟能（以及不能）把全局平均推到个体物理窗口命中多远”定量刻画清楚，我们补齐四条锐紧的有限样本结论（追踪议题 `#2646`）：

1. **二维瓦勒偏差界与精确带宽门槛（`ARGUED`）**：对环面 $\mathbb{T}^2$ 上边长为 $\ell_1, \ell_2 \in (0, 1)$ 的开矩形 $W = I_1 \times I_2$，用带宽 $H \ge 1$（$r = 1/(H+1)$）的一维瓦勒上下包络做张量积，可对任意满足非零模式 $|k|_\infty \le H$ 上 $|\widehat{\nu}(k)| \le \epsilon_H$ 的经验测度 $\nu$ 给出双侧界

   $$
   c_- - A^- \epsilon_H \;\le\; \nu(W) \;\le\; c_+ + A^+ \epsilon_H,
   \qquad
   c_+ = \ell_1\ell_2 + r(\ell_1 + \ell_2) + r^2,
   \qquad
   c_- = \ell_1\ell_2 - r(\ell_1 + \ell_2) - 3r^2,
   $$

   其中 $A^\pm$ 具有显式有理 $L^1$ 系数界。反过来，使精确傅里叶模式消零（$\epsilon_H = 0$）迫使 $\nu(W) > 0$ 的最小带宽 $H_{\min}(I_1 \times I_2)$ 夹在 $L = \lfloor 1/\min(\ell_1, \ell_2)\rfloor$ 与首个使 $c_- > 0$ 的整数之间。在 $H=1$ 时，令 $A=\cos(\pi\ell_1)$、$B=\cos(\pi\ell_2)$、$r_A=(1+A)/(1-A)$、$r_B=(1+B)/(1-B)$、$R=r_A+r_B$。在八个模式均满足 $\epsilon_1=\delta$ 所给误差界的概率测度中，$\nu(W)$ 的锐下界为

   $$
   \frac{\max(0,1-R-(3+R)\delta)}4.
   $$

   在 $\delta=0$ 时，恰在 $1+A+B-3AB\ge0$ 才存在零命中测度。边长为 $2/3$ 的正方形在零误差时的最小命中质量为 $1/12$，误差增至 $\delta=1/11$ 时首次降为零。对匹配[第十三章](ch13-winding-ladder-and-joint-vacuum.md)两条密度上界 $\mathcal A=0.000229124$ 与 $0.00012050834$ 的等面积对照矩形 $(1/64,64\mathcal A)$，$H_{\min}$ 分别被夹在 $[68, 198]$ 与 $[129, 281]$。

   先将矩形移至原点，再对两个坐标独立反射取平均。记 $X=\cos(2\pi t_1)$、$Y=\cos(2\pi t_2)$，八个模式的约束化为对 $\mathbb E X$、$\mathbb E Y$、$\mathbb E(XY)$ 的约束。置 $x=(1+X)/2$、$y=(1+Y)/2$。双线性多项式 $xy-r_A(1-x)y-r_Bx(1-y)$ 不超过 $\mathbf 1_W$。在 $W$ 外的两个矩形中逐一核对顶点即可，在整个正方形上多项式不超过一。用 $X,Y$ 表示时常数项为 $(1-R)/4$。当 $R<1$ 时，其余三个系数均为正，总和为 $(3+R)/4$，积分即得下界。

   在余弦坐标的 $(-1,-1)$、$(A,1)$、$(1,B)$ 依次放质量 $1/(3+R)$、$(1+r_A)/(3+R)$、$(1+r_B)/(3+R)$。对反余弦角独立取正负号即得到环面测度。三处均在开矩形外，三个矩都等于 $-e$，其中 $e=(1-R)/(3+R)$。若 $e\ge0$ 且 $0\le\delta\le e$，在 $(1,1)$ 混入质量 $(e-\delta)/(1+e)$ 便取到下界。若 $\delta\ge e\ge0$，原零命中测度已取等。若 $e<0$，保留原测度的权重 $1/(1-3e)$，其余权重分给 $(-1,-1),(-1,1),(1,-1)$ 上的均匀测度，三个矩便同时归零。下界适用于任意样本量的经验测度。指定样本量时，精确取等还要求原子权重与样本量相容。

   对以原点为中心、边长为 $2/3$ 的开正方形，在零傅里叶误差时，允许重复的等权样本恰在样本量 $N$ 为十二的倍数时能取到质量 $1/12$。双线性下界取等，要求每个样本点都是余弦坐标 $(1,1),(-1,-1),(-1/2,1),(1,-1/2)$ 的环面原像之一。这四对余弦坐标只有六个不同的原像，因而两两不同的样本无法取到 $1/12$。十二点取等样本含一个原点、三个 $(1/2,1/2)$，以及四个非零坐标为 $\pm1/3$ 的轴上点各两份。

   更一般地，当 $4\le N\le11$ 时，允许重复的样本最少命中一次。若要求两两不同，$N\le10$ 的最小值仍为一，$N=11$ 的最小值为二。记 $G_{n,s}=\{(j/n,sj/n)\bmod 1:0\le j<n\}$。网格 $G_{4,2},G_{5,2},G_{6,2},G_{9,3}$ 各命中一次，八个模式和由几何级数消零。下表其余情形取每对余弦坐标的全部不同环面原像。$N=11$ 行列出的重复坐标计两次。各行三个余弦矩的和均为零。

   | $N$ | 余弦坐标对 |
   |---:|:---|
   | $7$ | $(1,1),(-1/2,1),(1,-3/4),(-1,-3/4)$ |
   | $8$ | $(1,1),(-1,-1),(-2/3,1),(1/3,-1/2)$ |
   | $10$ | $(1,1),(-1,-1),(1/2,-1/2),(-1/2,1/2)$ |
   | $11$ | $(1,1),(-1,-1),(-1,-1),(-1/2,3/4),(3/4,-1/2)$ |

   若十一点恰命中一次，记仅第一坐标、仅第二坐标、双坐标落在外部的点数分别为 $a,b,c$，故 $a+b+c=10$。三个多项式 $X+Y+2XY$、$X+2Y+2XY$、$2X+Y+2XY$ 的样本和均为零。逐一核查各区域顶点可知，它们在命中区域与三个外部区域上的上界依次为 $(4,-1/2,-1/2,0)$、$(5,1/2,-1,-1)$ 与 $(5,-1,1/2,-1)$。因此 $a+b\le8$、$a\ge4$、$b\ge4$。第一条比较取等，迫使计入 $c=2$ 的两点都是余弦坐标为 $(-1,-1)$ 的同一个环面点。$G_{6,2}$ 与 $G_{5,2}+(1/60,0)$ 的不交并给出十一个不同点和两次命中。

   十一点且只命中一次的样本还可完全分类。用圆周角坐标，令 $A=2\pi/3$，记 $\mathcal O(s)$ 为 $(A,s)$ 在旋转 $(x,y)\mapsto(-y,x)$ 下的四点轨道。除原点和两个 $(\pi,\pi)$ 外，样本由 $\mathcal O(m+d)$ 和 $\mathcal O(m-d)$ 组成，允许两个轨道重合。模去正方形的对称性，可唯一取 $0\le m\le\arccos(3/4)$ 和 $d=\arccos(3/(4\cos m))$。除上端点外，样本有十个不同位置。上端点两条轨道重合，有六个不同位置。

   第一个多项式的取等条件把其余八点压在四条边上。由 $\sum\sin x(\cos y+1/2)=0$，两条竖边上的 $\cos y+1/2$ 之和各为 $5/2$，故每边恰有两点且自由坐标的余弦和为 $3/2$。横边同理。轴向正弦与 $\sum\sin x\sin y=0$ 迫使右、左、上、下四边自由坐标的正弦和依次为 $r,-r,-r,r$。单位圆上两个点的非零和确定无序点对，故四边由两条四分之一转轨道生成。若右边自由角为 $m\pm d$，余弦和条件即 $2\cos m\cos d=3/2$。每条 $\mathcal O(s)$ 给每个轴向、对角傅里叶和分别贡献 $2\cos s-1$ 与 $-2\cos s$。加上三个固定点，八个和均为零。

   这个取等族有定量稳定性。仍要求十一点恰命中一次，令 $\delta$ 为八个归一傅里叶系数的最大模，$D$ 为样本到取等族的角坐标瓶颈距离，匹配保留重数。对充分小的 $\delta$，四边附近各有两点。记 $g$ 为同边自由角半间距的最大值，则 $D=O(\sqrt\delta/(g+\delta^{1/4}))$。全族的指数 $1/4$ 是锐的。轨道分离时可取指数 $1/2$，其常数随轨道间距缩小按间距的倒数增长。

   多项式亏损控制三个固定点的平方位移和八个边点的法向位移。投影到边上后，四组复数和相差 $O(\sqrt\delta)$。把其中一个投到线段 $3/2+i[-\sqrt7/2,\sqrt7/2]$ 后用余弦反解半间距，得到上述界。在轨道重合处，把相邻两边的半间距增加 $t$，再移动原点和一个角点以抵消一阶傅里叶误差，可得到误差 $\Theta(t^4)$。每个精确取等样本在四边的半间距相同，故 $D\ge t/2$。

2. **稀疏替换障碍（`ARGUED`）**：在任意有限加权系综中保持权重不变、仅替换总权重为 $\eta$ 的指标子集，对一切有界复检验 $|f| \le 1$——从而同时对一切带宽上的全部傅里叶模式——改变量不超过 $2\eta$（对 $0 \le f \le 1$ 不超过 $\eta$），对一切有界 $r$ 样本核（含费耶尔配对与四阶碰撞核）改变量不超过 $2[1 - (1 - \eta)^r]$。因此，只要 $H \ge H_{\min}$ 且 $\epsilon_H$ 足够小，全局无权傅里叶界即可认证指定几何窗口的聚合密度，但绝无法分辨总权 $\eta \ll 1$ 的稀疏单点替换。
3. **奥德利兹科（Odlyzko）傅里叶包络、二进外覆盖与高段三窗见证 $\#10^{12}+4576$（`CERT / MODEL`）**：在奥德利兹科前 $10{,}000$ 枚零点与 $10^{12}$ 之后的 $10{,}000$ 枚零点区块上，独立区间算术给出 $\epsilon_4 \in (0.0023347, 0.0023348)$、$\epsilon_8 \in (0.0498350, 0.0498352)$（低段）以及 $\epsilon_4 \in (0.0099501, 0.0099504)$、$\epsilon_8 \in (0.0148891, 0.0148895)$（高段）。将第十三章已发布的角孔径条件与一致区间惯性结合，给出面积为 $13{,}681/134{,}217{,}728 < 0.000101932$（常数分界 $9$，孔径 $0.215915$）与 $63{,}347/536{,}870{,}912 < 0.000117993$（站点方差最小割，孔径 $0.256255$）的二进外覆盖（注意二者面积仅排序两套外包络，大小差由较窄的常数分界孔径主导）。将该覆盖与高段区块求交，唯一锁出一枚**新的高段三窗见证**——奥德利兹科编号 **$\#10^{12}+4576$**（$\gamma \approx 267{,}653{,}396{,}823.5718604654$，已由哈代 $Z$ 函数在两处源端点独立验证变号）：

   | 具名零点 | 两圈 $\alpha_s(M_Z)$ 区间包络 | 四层曲率比区间包络 | 荷六第 3 按序两步质量 | 通过的手征分界 |
   | :--- | :---: | :---: | :---: | :---: |
   | $\#8236$ | $(0.11830598,\; 0.11831182)$ | $(1.00093822,\; 1.00093829)$ | $(9.2060725,\; 9.2060740)$ | 站点方差最小割 |
   | $\#8359$ | $(0.11841329,\; 0.11841914)$ | $(0.99935099,\; 0.99935105)$ | $\approx 7.41601$ | 双分界均通过 |
   | **$\#10^{12}+4576$** | **$(0.11844299,\; 0.11844885)$** | **$(1.00111736,\; 1.00111749)$** | **$\approx 7.40112$** | **双分界均通过** |

   此处布劳威尔不动点定理在给定模型处方下认证每个展示区间盒内至少存在一处两圈交汇。

::: {.figure src="ch03-zero-window-landscape"}
**第 $11431$ 枚零点的中点隔离与三条谐波相位亏额时间窗。** 左栏展示扫描区间 $10{,}000\text{–}12{,}999$（中心两侧各取 $9$ 枚邻零点）内的相对中点偏差：第 $\#11431$ 枚（琥珀色基准 $1\times$）比次优中心 $\#11628$ 小约 $35.60\times$，下方两条进度条对照等权 Fejér 对角占比（$\eta = 0.01$ 时 $94.62\%$，青色）与孤立碰撞带自由重配的额外配对上限（$23.66\%$，紫色）。右栏在对数 $|t|$ 轴上示意 [@thm-ou-ch03-harmonic-pair-ratio] 与 [@thm-ou-ch03-harmonic-collision-limit] 中经 Lean 冻结的三条谐波相位亏额时间窗：倒高度短窗 $1/T \le |t| \le 1/L$（青色）、周期窗 $16\pi/T \le |t| \le b/\log T$（紫色）以及附加朗道界的长窗 $b/\log T \le |t| \le \log T$（青色，三窗均以黎曼猜想为条件）。
:::

## 3.5 全局平均界与单零点选点之间的诚实缺口及卷一收束 {#sec-ou-3-5}

走完第一卷全部三章，我们必须以尼采式的清醒审视刚刚架起的整座桥梁——看看哪几跨已经由 Lean 内核与 Arb 区间焊死，又在哪一跨正悬着断口（`OPEN`）：

- **已经焊死的跨段**：（1）十九点贝伦德球壳的完整整数解剖、$22$ 个有理独立频率、射影三元流群与最小 $21$ 维有理格拉姆障碍；（2）四元数双时钟的非交换逆谱唯一性、三探针全局单射、密度 $1/(2\pi)$ 的零点标准模型哈尔积分与 $D = 0$ 威尔逊扩散检验；（3）在外部核验的 RH 基础上，由 Lean 4 内核锁死的费耶尔临界差额、调和配对矩比、倒高度与周期相位亏损、无条件兰道左右竖边积分界以及全局高斯硬碰撞极限 $1/\sqrt{\pi}$；（4）第 $11431$ 枚、第 $8236$ / $8359$ 枚与高段见证 $\#10^{12}+4576$ 的高精度区间复算，以及针对指定环面集合的瓦勒定量偏差界与[附录 C.3](appendix-c.md#sec-ou-appc-shrinking-windows)的收缩窗口渐近式。
- **尚未闭合的真实断口（`OPEN`）**：第一，尽管足够小的无权逐点傅里叶误差已能为指定几何窗口给出有限聚合密度界（§3.4.3），[@thm-ou-ch03-harmonic-pair-ratio]–[@thm-ou-ch03-harmonic-collision-limit] 控制的仍是截至 $T$ 的**全局调和加权谱平均量**，而总权为 $\eta$ 的稀疏替换对全部傅里叶模式的扰动不超过 $2\eta$；至今尚无比较定理能从全局相位和界中孤立出**单枚**具名真空零点或导出动力学谱权律。第二，第 $11431$ 枚的中点孤立性依赖于选定的搜索区间与邻域宽度，而第 $8236$ / $8359$ 枚与 $\#10^{12}+4576$ 仍依赖外部指定场表、质量标尺与轻重分界。究竟是哪一条物理作用量决定了零点谱权与选点律？

::: {.film src="zero-windows"}
**全局平均界已由 Lean 焊死，从平均走到单枚零点的选点仍是缺口（2 分 45 秒）。** 片头把 RH 与狄利克雷 GRH 标为紫色外部形式化事实（`EXT-LEAN`），不佩绿色徽章，其范围之外的全广义黎曼猜想等标为红色 `OPEN`。青色临界线 $\operatorname{Re} s = \frac{1}{2}$ 经 $(s-1)/s$ 卷成单位圆：琥珀色点留在圆上，品红色离线点（$\operatorname{Re} s = 0.85$）落入圆内，$|w|$ 读数为屏幕计算；绿色标签对应 [@thm-ou-ch03-fejer-gap] 的凯莱判据与费耶尔临界差额，下方的费耶尔核曲线 $|\sum_{j<6} e^{ij\theta}|^2 \ge 0$ 是屏幕计算的证明骨架示意。一串示意零点的调和加权相位箭头在 $t = 0$ 对齐成长度 $1$、随后散开；对数 $|t|$ 轴（位置示意）上的三段时间窗与配对矩比带着 [@thm-ou-ch03-harmonic-pair-ratio] 与 [@thm-ou-ch03-harmonic-collision-limit] 的绿色标签。兰道矩形的两条青色竖边对应无条件的 [@thm-ou-ch03-landau-vertical]，紫色虚线顶边表示由竖边与顶边合成包络只是论证；示意高斯曲线标出碰撞极限 $1/\sqrt{\pi} = 0.5641895835\ldots$。第 $11431$ 枚零点窗中的中点弧、$35.60\times$ 偏差条、$94.62\%$ 对角占比、$23.657017\%$ 额外配对上限与观察半径 $111521$ / $111532$ 均为球算术证书（青色 `NUM`），闭式 $4/(12+2\sqrt{6})$ 在屏幕上复算；第 $8359$ 与第 $8236$ 枚的三窗命中依赖紫色 `MODEL` 标出的选定输入；全局平均与单枚零点之间的红色断桥是开放问题。
:::

带着这份毫不含糊的算术装备与问题清单，第一卷就此收束。下一章起，我们正式步入[第二卷：第一问](ch04-gauge-crossings-and-monotone-barriers.md)，把这颗十九点磁球壳直接架到标准模型三支规范耦合的火线上，直面[第四章 磁球壳质量算子、三力交汇阈值与单调质量障碍](ch04-gauge-crossings-and-monotone-barriers.md)。
