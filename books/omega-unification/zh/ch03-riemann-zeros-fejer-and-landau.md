# 第三章 黎曼零点谱底座：费耶尔碰撞、兰道围道与候选零点窗 {#sec-ou-ch03}

[第二章](ch02-quaternion-clocks-and-haar-zeros.md)用一个极其诱人的结果收尾：借助十九点贝伦德球壳的 $22$ 个有理独立频率，沿密度为 $1/(2\pi)$ 的正黎曼零点子序列做无权平均，即可复现整个标准模型规范群的哈尔积分。然而老练的解析数论学家和物理学家都会在同一秒提出尖锐质疑：**无穷远处的等分布极限是一回事，有限截断高度 $T$ 下的定量相位抵消、四阶碰撞矩与真实零点窗口的选点行为则是另一回事！**

## 3.1 RH 与狄利克雷 GRH：冻结证明、费耶尔—凯莱判据与 theta 提升 {#sec-ou-3-1}

::: {.theorem #thm-ou-ch03-imported-rh title="经典黎曼猜想与狄利克雷广义黎曼猜想" lean="D5/S3/Zeros/GRH.riemannHypothesis D5/S3/Zeros/GRH.LFunction_ne_zero_of_half_lt_re D5/S3/Zeros/GRH.LFunction_eq_zero_re"}
对于每个满足 $\zeta(s)=0$ 且 $s\notin\{1,-2,-4,\ldots\}$ 的复数 $s$，有 $\operatorname{Re}s=1/2$。对于每个正整数 $N$ 和模 $N$ 的狄利克雷特征 $\chi$，在 $\operatorname{Re}s>1/2$ 有 $L(s,\chi)\ne0$，主特征在 $s=1$ 的情形除外。开临界带 $0<\operatorname{Re}s<1$ 内的每个零点均满足 $\operatorname{Re}s=1/2$。
:::

::: proof
算术部分给出同一族 theta 提升的平方协体积上界，以及带格指数修正的对数下界。`Data.exists_family_covolumeSq_le` 由短形式和维数估计给出上界。`integral_forms_long` 由整性、格指数和高度乘积公式给出下界。比较两侧时共同的主高度消去，`star_inequality` 得到 $mR\le(\log b)^2\mathcal B$，其中 $m$ 是提升数，$R$ 含有两个尺度 $x$ 与 $x_1$ 的加权素数余项。

`IsPolar.exists_window_sub_mul_le` 选取对数 $\log x_1\in[t,t^2]$ 的第二尺度 $x_1$，控制第二尺度的余项组合。用 $m\asymp\sqrt{x}$ 和 $\log b=x^\varepsilon$ 比较剩余误差，`eventually_primeError_le_rpow` 得到充分大 $x$ 上的单侧界 $R_{N_0}(x)\le x^{8\varepsilon-1/2}$。`entireL_ne_zero_of_primeError_le` 选取在假定零点处不消失的二次扭曲，防止对数导数极点抵消，再用 Landau 引理排除该极点。

`New.grh` 将模 $q$ 的特征提升到模 $18480q$，使单侧判据适用于假定的右侧零点。在开临界带中，函数方程将左侧零点送到反特征的右侧。取模 $1$ 得到 $\zeta$，经典陈述显式排除平凡零点与 $s=1$。完整证明由 Lean 内核检查。
:::

[D5 主证明](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/D5/S3/Zeros/GRH/New/Main.lean) · [单侧判据](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/D5/S3/Zeros/GRH/New/Endgame/OneSidedCriterion.lean) · [社区版终局](https://github.com/leanprover-community/riemann-hypothesis/blob/ffc851e551c2f7463f01e5715d42fc179fef3274/src/New/Reduction/OneSidedBound.lean) · [紧凑版基线与开放前沿](appendix-i.md#sec-ou-appi-sota)

由 [@thm-ou-ch03-imported-rh]，非平凡零点的实部为 $1/2$。取 $F(x)=\xi(1/2+ix)$，其中 $\xi$ 是整的完成黎曼 $\zeta$ 函数，记 $L=F'/F$。为了比较零点间隙，将 $E=F+iF'$ 所定义的 de Branges 实边界核除以 $F(x)F(y)$ 和一个正的常数，得到 $K(x,y)=[L(x)-L(y)]/(y-x)$。探针避开零点，对角值取 $-L'(x)$。这里用到的临界线结论见 [@thm-ou-ch03-imported-rh]。在一个四根模型中，取 $F(z)=(z^2-1)(z^2-4)$，则 $K(x,y)=\sum_{r\in\{-2,-1,1,2\}}1/((x-r)(y-r))$。行探针 $(-5/6,-2/3,-1/2)$ 位于 $(-1,1)$，列探针 $(3/2,5/3,11/6)$ 位于 $(1,2)$。九个元素的最小值为 $16/35$，九个二阶子式的最小值为 $11727/30800$，三阶行列式却为 $-212232312/24631289375$。根 $1$ 对这块矩阵的贡献逐项为负，单独改变其权重只产生秩一改动。权重取 $1650/38041$ 时三阶行列式恰好为零。若行列用同一组探针，得到的 Gram 矩阵半正定，其主子式均非负。[精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262563115)

**相对增益可调时的六探针读数简并（`MODEL / CERT`）。** 在 $e_1$ 所在的子午线上取端点 $(1,0,\sqrt{399})/20$，绕轴转过 $90^\circ$ 后得到 $(0,1,\sqrt{399})/20$。两端点的轴向读数都是 $\sqrt{399}/20$，而第一横向坐标的平方依次为 $1/400$ 和 $0$。令 $x=(e_1\cdot v)^2$，对两个正半径 $r=20-\sqrt{x},20+\sqrt{x}$，分别在 $-r$ 与 $r$ 各放一个单位权重的谱原子。若 $x=0$，两个半径重合，两个符号处的重数均计为二。平方高度为 $T$ 的一对在核中的贡献是 $2(T+pq)/((T-p^2)(T-q^2))$。用探针 $(-1,0,1,2,3,4)$，将核在 $(0,0)$ 处归一化。允许两组制备有相同的非负背景总质量 $B$，至多五个位置的权重不同。在平方高度 $442,455,480,550,700,1000,2000,8000$ 及一个核贡献为零的无穷远减重位置上，解成比例的核方程，可在 $61.51641<B<61.51642$ 时使读数完全重合。把减重位置移到 $442000000$ 并调节相对增益，还可在 $61.4805<B<61.4807$ 时使全部归一化读数完全重合。因此，将减重位置移到有限高度有时能降低所需背景质量。这里的高度及制备权重均由模型指定。[精确复算与最小值达到分析](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7267018945)

**MODEL**　固定尺度，以 $Q(x,y)=K(x,y)^2/[K(x,x)K(y,y)]$ 为读数，比较两个共享背景谱的人工极点模型。给分裂模型的极点 $\pm19.95,\pm20.05$ 各赋权 $1$，给未分裂模型的 $\pm20$ 各赋权 $2$，并在两种模型中给 $\pm\sqrt{442}$ 各赋权 $443\times10780$。一对极点 $\pm\sqrt T$ 若各有权重 $w$，对 $K(x,y)$ 的贡献为 $2w(T+xy)/[(T-x^2)(T-y^2)]$。令探针对为 $m-d,m+d$，分裂与未分裂模型的 $d$ 分别取 $19.939$ 与 $19.941$。两对均取 $m=0$ 时，未分裂读数减分裂读数约为 $2.8233\times10^{-8}$。只把未分裂模型的中点移到 $0.0089$，差值变为约 $-1.2568\times10^{-8}$。将这个中点取为 $0.00745652$ 与 $0.00745654$，有理数精确代入（CERT）所得差值异号。探针始终留在同一无极点间隙内，故两值之间存在使读数相等的中点。 [有理算例与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268638744) 对实际零点谱，固定标签窗和近单位间距也会出现共报。两条八分球面路线可分别调节谱尾增益，使每对标签的读数覆盖一段共同区间。[两探针共报区间及其尾界](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-two-probe-tail-gain)

下列冻结定理将经典 RH 等价地改写为两道判据。一侧是积分曼戈尔特（Mangoldt）余项 $U(x)$ 相对第一李质量包络 $M\sqrt{x}$ 的**最终对数平方费耶尔差额**，另一侧要求**每个非平凡 $\zeta$ 零点的对数径向亏量都为零**。其几何依据是凯莱变换把临界线 $\operatorname{Re}s=1/2$ 映到去掉 $1$ 的单位圆。凯莱算子恒等式以完整零点数据及覆盖条件为输入。独立的希尔伯特—波利亚路线仍须从不预设零点位置的算术或几何构造出发，建立相应的谱识别与酉性。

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
第一款的正向推导利用临界线定理，对谱中各零点的余弦项赋非负权，取 $N \ge 2$ 个等距相位构成非负费耶尔核 $\sum_{j,k=0}^{N-1} \cos((j-k)\theta) = |\sum_{j=0}^{N-1} e^{ij\theta}|^2 \ge 0$。取步长 $b_{jk} y e^{-y/2}$（其中 $y = \log x$、$b_{jk} = |j-k|/(2N)$），将谱亏量的二阶差分与曼戈尔特斜坡的中点上界逐对比较并按 $y^2 e^{-y/2}$ 归一化，平均系数给出 $C_N = \frac{1 - N^{-2}}{48} \to \frac{1}{48}$；对任意给定 $c < 1/48$ 选定有限 $N$ 使 $c < C_N$ 即可得出最终尾部不等式。反向取 $c = 1/128$ 即可推出差额趋于正无穷并由临界包络判据回到 RH。第二款由凯莱莫比乌斯映射 $(s - 1)/s$ 把有限临界线 $\operatorname{Re} s = 1/2$ 逐点双射映到除去 $1$ 点的单位圆 $S^1 \setminus \{1\}$，再将对数径向亏量归零等价于 $|\mathrm{cayleyCoefficient}(\rho)| = 1$ 代入全部非平凡零点即得。

第三款先用 $\zeta$ 在 $0$ 附近的连续性与非零性给出全部 $|\rho_n|$ 的一致正下界，从而使凯莱系数有界；逐坐标取共轭得到伴随与缺陷公式。当全部 $|c_n|=1$ 时，共轭系数还给出双侧逆，因此这里的等距条件确实推出酉性。反向在每个零点的任一重数坐标上测试范数，并用额外的完整覆盖假设回到 RH 的全部量化域。完整证明由 Lean 内核检查。
:::

::: {.viz src="phase-readouts" preset="cayley-circle" height="500"}
让测试点 $s=\beta+i$ 穿过临界线。在 $\beta=1/2$ 处，像点 $(s-1)/s$ 恰好落在单位圆上。
:::

**手工推导（ARGUED）。** 由 [@thm-ou-ch03-imported-rh]，实际非平凡零点给出上述单位圆上的点。给定其实数高度 $\gamma$ 的成员与有理区间证书，可取有理中点 $\eta$，由既有 $\Phi$ 精确表示其凯莱代理，并计入代理误差。[有理载体与实完备化](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/ch03-canonical-ternion-manifold.md#sec-ch03-real-shadow-completion)及[原生层与实阴影](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/ch18-zero-axiom-kernel-and-shadow-bridge.md#sec-om-ch18-three-layer-architecture)说明了两类输入的对应；几何制备另用已指定的协议。

在精确值层面，存在从观测像恢复目标的函数，当且仅当目标在各观测等价类上恒定。[有限相位访问](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-rational-record-table)列明相位副本、共同参考与读数协议的条件。对完整 $U(X)$（$X>1$），[有限证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7427652838)须同时计入保留项近似误差与全部遗漏质量，并保持原 $\sqrt X$ 因子和固定修正项。遗漏质量按实际重数计入预算。实际零点包围、数值求值与质量界仍须各自提供证书。

**手工推导（ARGUED，标量求值）。** 遗漏质量预算用于谱截尾。若只求精确有理数 $X>1$ 处的完整标量，可从[既有有限斜坡和及完整显式公式](https://github.com/the-omega-institute/trureturing-books/blob/e8bbb39a018db53deaa86bc201b7f596a5fb232d/books/quantum-geometry/zh/ch31-s09-minimal-arc-body-and-riemann-equatorial-seesaw.md?plain=1#L334)出发，逐步计算包围 $U(X)$ 与 $[U(X)-\log(2\pi)+\operatorname{trivialT}(\log X)]/\sqrt X$ 的有理区间，保留全部平凡零点修正。对每个固定有理精度 $\varepsilon>0$，两区间的宽度趋零；[无资源上限的纸面算法](https://github.com/the-omega-institute/trureturing-experiments/blob/92408191087e56a96e064ccb6adb32eabec75a35/experiments/ch39-omega-research/replay/catalogue-free-scalar/README.md#rational-interval-termination)据此逐点有限停机，无需零点目录。带 `max_stage`、`max_floor` 上限的参考 API 可返回未收敛或拒绝输入，不保证对全域输入都返回达标区间。算术求值本身不用 RH；由本章 RH 定理 [@thm-ou-ch03-imported-rh]，才把后一标量解释为包含正负纵标、按解析重数计数的完整临界线迹，不再乘 $2$。标量值不供应逐条目的相位态；有理代理、参数化微环、共同参考和联合读出仍遵循[原有协议](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-coherent-source-boundary)。

以下两种实验均用经典 RH 定理 [@thm-ou-ch03-imported-rh] 把非平凡零点写在临界线上。三次离散定时读数可以渐近约束同一单位窗内失效时刻的间距。同样的三组权重也能压低连续扫钟的高频包络，并允许费耶尔读数与扫钟读数共用一份省略谱。[三点定时与三段扫钟的推导](ch03-s02-real-part-weights-and-phase-cancellation.md#sec-ou-timed-readings-and-triangular-sweep)

由凯莱判据 [@thm-ou-ch03-fejer-gap]，每个零点的凯莱相位都在单位圆上。**ARGUED**　单探针支持 $k$ 个相异相位时，前三个轨道态的 Gram 秩为 $\min\{k,3\}$。**MODEL**　在人工纵坐标 $\gamma=\pm1,\pm1/2$ 上取等权，前两次相位矩为 $(3/10,-16/25)$，Gram 行列式为 $369/1250$。相位 $-1$ 取权 $9/178$，实部为 $24/65$ 的两个共轭相位各取权 $169/356$，即可复现这两个矩。再取人工纵坐标 $(-1,-5/2,5/2,1)$，以其凯莱相位 $z$ 作另一个算例。记 $C$ 为 $(\Re z,\Im z)$ 在所取权重下的协方差，$D$ 为 $C$ 的两个特征值之差（大值减小值）。有符号探针比较使用得分 $S_b=\max(0,b\,\operatorname{tr}C-D)$，其中 $b$ 是标定参数。$b=1$ 时，等权制备与三点制备 $(27/208,0,1/2,77/208)$ 均达到最大得分 $441/8450$，而 $1,z,z^2,z^3$ 的 Gram 矩阵秩分别为 $4$ 和 $3$。令 $b=1-\epsilon$，当 $\epsilon>0$ 充分小时，两组最优权重分别趋向上述三点权重及其镜像。等权制备的得分缺口为 $(25/169)\epsilon+O(\epsilon^2)$，到最近最优权重的欧氏距离平方趋于 $3329/21632$。该缺口除以距离平方后为 $(3200/3329)\epsilon+o(\epsilon)$，给出这四点模型在整个权重单纯形上的锐渐近下界。 [有理算例与行列式复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7261950631) · [模型推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7270834010) 若另外精确测得加窗前的尾质量，便可收紧[至多两对共轭相位替代的费耶尔窗读数](ch03-s04-s11-composable-smoothing-windows.md#ou-fejer-two-pair-tail-mass)。

**由五次功率选择一次带符号读数（合成谱，`ARGUED / NUM`）。** 固定已校准的标签 $\gamma=\pm1,\pm2,\pm3$，在所有设置上复用同一概率制备 $p$，每个占用位置的权重至少为 $1/200$。令 $z_A(\gamma)=(i\gamma-A)/(i\gamma+A)$，$m_p(A)=\sum_\gamma p_\gamma z_A(\gamma)$。对任一 $A>0$，六个轨道态 $1,z_A,\ldots,z_A^5$ 在占用位置给出带权 Vandermonde 矩阵，故其 Gram 秩就是占用数。附录中的制备在 $A^2=1,\ldots,5$ 给出的五个精确功率 $|m_p(A)|^2$ 同时容许秩四与秩五，各有八种相容制备。用这五道读数筛出候选，再在 $1,\ldots,33$ 中选择使最小跨秩间隔最大的平方尺度。此例选得 $A^2=6$，带共同相位参考的有符号实部 $\operatorname{Re}m_p(A)$ 在两秩之间的最小间隔为 $2853/35000$。[相干功率反演与精确枚举](appendix-a.md#sec-ou-appa-cayley-power-rank)

换用两个带标签的正交归一探针，固定八个互异的人工谱节点 $x=\pm1,\pm2,\pm3,\pm4$。在同一校准的泡利坐标系中，谱原子写成 $G_x=(w_xI_2+p_x\cdot\sigma)/2$，满足 $w_x=|p_x|>0$ 与 $\sum_xG_x=I_2$。为确定共同基准，设 $D_x=1+x^2$、$P(X)=\prod_x(X-x)$、$k_x=D_x/P'(x)$，取 $a_x=(1,x,0)$、$b_x=(-x,1,1)$ 和 $h_x=x^4(x,-1,D_x)/(16D_x)$。三个向量两两正交。令 $s_x=\sqrt{|h_x|^2+2D_x+1}$、$\lambda=2/\sum_x|k_x|s_x$，对四组符号 $u,v=\pm1$ 分别取 $w_x=\lambda|k_x|s_x$、$p_x=\lambda k_x(h_x+ua_x+vb_x)$。代入后，四组秩一谱原子具有相同的压缩凯莱算子、前三个谱幂矩 $M_j=\sum_x x^jG_x$（$j=1,2,3$）与四阶谱幂矩的迹。若 $\sum_x x^jG_x/(1+x^2)$（$0\le j\le5$）的迹与各布洛赫坐标以及四阶矩 $M_4=\sum_x x^4G_x$ 的迹相对共同基准的误差均不超过 $10^{-11}$，每组满足上述正权、归一化和观测误差约束的秩一谱原子，只在四组指定的符号基准中有唯一一组与它相距小于 $0.42$。距离是在各节点将 $(w_x,p_x)$ 的最大绝对坐标差除以 $\lambda(1+x^2)/|P'(x)|$ 后取最大值。只需再读一次 $\operatorname{tr}[(\sigma_1+2\sigma_2)M_4]/\sqrt5$，即使这次读数的绝对误差达到 $3$，仍能辨别所属邻域。 [八点构造、误差界与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7267126516)

八点例的泡利读数辨认四个离散邻域。若给定七个谱点的正对角权，要求逐点秩一，并令原压缩的两项混合读数为零，相容补全可形成整条圆周。一次共相位参考的精确复凯莱读数在合适的极点可同时辨认圆周与其上的相位。有一组权重使任何单独的纯虚极点都合并其中两条读数圆周，一个横向移开的极点则可分开四条圆周（`ARGUED / NUM`）。[附录 H.2 的七点构造](appendix-a-transfer-spectrum.md#sec-ou-apph-seven-node-cayley-completions)

### 3.1.1 Theta 提升：从算术核到谱内积 {#sec-ou-3-1-1-rallis-bridge}

费耶尔与凯莱判据刻画零点应满足的条件；算术证明还需要把可构造的形式同可估计的范数连接起来。Theta 提升提供一种具体机制：用 Weil 表示的 theta 核对源空间上的自守形式积分，得到目标空间上的形式。Rallis 倍增公式把两个提升的内积还原为源群上的矩阵系数积分。这里的 Weil 表示与显式公式中的 Weil 二次型是不同对象，不能仅凭同名互换正性结论。

::: {.theorem #thm-ou-ch03-rallis-bridge title="Rallis 倍增内积公式" lean="D5/S3/Zeros/GRH/Lib/SiegelWeil/RallisInner/SharpData.inner_product_formula"}
设 $E$ 带有所引库的域、CM 型及 Weil 数据结构，$n,m$ 为有限指标类型，$S=\operatorname{Space}(E,n,s)$、$T=\operatorname{Space}(E,m,t)$ 为相应空间。取自守特征 $a,b$、Schwartz 数据 $f,f'$ 与源空间上的自守形式 $y,y'$。假设 $2|n|<|m|$，$f$ 满足库中洁净条件 `IsClean`，且 $y,y'$ 属于 `S.rapidFunctions`，即快速衰减自守形式。记 $R(g)$ 为右平移，$\omega_{1,b}$ 为相应 Weil 表示，$\langle\cdot,\cdot\rangle_S$、$\langle\cdot,\cdot\rangle_T$ 为库中的 Petersson 内积，则 $k(g)=\langle f',\omega_{1,b}(g,1)f\rangle\,\langle y',R(g)y\rangle_S$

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

**这提供哪一种范数控制？** 以下为手工推导（`ARGUED`）。$y$ 仍是上述 $J$ 不变源形式。若 $B_\rho=\sum_\eta|\operatorname{vacuumCoeff}(|m|,b,\operatorname{cosetRep}(\eta))|<\infty$，右平移的酉性与 Cauchy–Schwarz 不等式给出 $\|Ly\|_T^2\le |Ac|B_\rho\|y\|_S^2$。在固定的非零有限维 $J$ 不变窗口上，$G=L^*L>0$ 的最小与最大特征值给出范数平方比的下界和上界。随等级、秩或扭曲变化的逆范数仍需一致估计。凯莱时钟检验的是混合项。$c_j=(\rho_j-1)/\rho_j$ 有单位模，$G_{12}$ 乘以 $\overline{c_1}c_2$。紧群 $U(1)^2\rtimes S_2$ 的 Haar 投影给出模型 $L(y_1,y_2)=(y_1+y_2,y_1,y_2)/\sqrt2$，两列范数均为 $1$，内积为 $1/2$。在模型纵标 $\pm1/2$ 上，时钟 $\operatorname{diag}(-i,i)$ 将 $e_1+e_2$ 的提升范数平方从 $3$ 改为 $1$。实际辅助提升若在共同允许的分裂处有相异的 Hecke 系数，混合项为零。[紧 Schur 范数算例](appendix-b.md#ex-ou-appb-schur-norm-budget) · [紧群实现与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262337533) · [混合配对与相位增益](appendix-b-hecke-frontier.md#ou-aux-theta-mixed-gram) 实际黎曼零点的相位读数可用空窗扣去背景，再用一次已标定的混合分辨对角相位漏掉的记忆份额。 [空窗标定与混合算例](ch03-s04-s11-composable-smoothing-windows.md#ou-compact-lift-empty-window)

**计入擦除的带符号延迟。** `MODEL` 在上述严格范围内选洁净数据，将两支线性无关的提升按 Petersson 内积正交归一。另行假设能在经典 RH 的全部带符号零点纵标上按重数相干制备两份匹配包态，校准相位并测量指定的两行及一个擦除结果。取 $r=1/128$、$\tau=\log(17/16)$，允许 $\tau-r/2\le |d|\le\tau+r/2$。把指示窗 $[-3r/4,3r/4]$ 与十六份 $[-r/64,r/64]$ 上的均匀概率密度卷积，得窗形 $\beta$。在 $\log 4$ 处用单位面积窗作偶读数，在 $\log 4+\tau$ 处用乘上局部斜坡 $1+x/(2r)$ 的 $\beta(x)$ 作奇读数。只有奇窗的一次平移采到素数平方 $4$。将首条包线的标记份额固定为 $M=16/25$。在对数坐标 $s$ 中记两窗为 $g_0,g_1$，取 $V_0(\gamma)=\int g_0(s)\cos(\gamma s)\,ds$、$V_1(\gamma)=-i\int g_1(s)\sin(\gamma s)\,ds$。置 $W_\gamma=|V_0(\gamma)|+|V_1(\gamma)|$、$S_{\rm spec}=\sum_\gamma W_\gamma$，略去零权。设单位包态在正交归一的提升基下为 $\psi=ae_0+be_1$，制备态在 $\gamma$ 处的分量为 $\sqrt{W_\gamma/S_{\rm spec}}\,\psi\otimes(ae_0+be^{id\gamma}e_1)$。第 $j$ 行在此处的分量为 $\overline{V_j(\gamma)}(e_0\otimes e_1)/\sqrt{S_{\rm spec}W_\gamma}$，全行平方范数为 $A_j=S_{\rm spec}^{-1}\sum_\gamma |V_j(\gamma)|^2/W_\gamma$。两行振幅均含因子 $ab$，故交叉项含 $|ab|^2=M(1-M)=144/625$。奇偶性使两行正交。在归一化后的行坐标中依次取差读数 $(1,-1)/\sqrt2$ 与和读数 $(1,1)/\sqrt2$，正交补记作擦除。计入每次制备的擦除，所得总变差除以延迟差的最小值为 $(144/625)\kappa/(S_{\rm spec}^2\sqrt{A_0A_1})$，其中 $4.5327<\kappa<4.5331$，最难分辨的是 $\pm(\tau-r/2)$。归一化把直接用原两行干涉的增益乘以 $1/\sqrt{A_0A_1}$，该因子至少为 $2$，因为 $A_0+A_1\le1$。具体自守实现仍需构造。[显式公式的归一化](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [谱行定义、尖锐界与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286446513)

在正交的提升窗口中，还可计算实现凯莱时钟要用几个受控平移（手工推导，`ARGUED`）。设归一化的高斯 theta 包平面等距提升，局部作用与 Petersson 酉平移交织。假设保持标记的整平移在射影意义下由 $H=\operatorname{diag}(1,i)$ 和包交换 $D$ 生成，且每个正深度平移从参考包平面到三个正交标记平面之和的压缩秩至多为一。校准相对相位后，给 $I$ 和 $J=-iD$ 两个标签等幅制备。用 $(3,4)/5$、$(-4,3)/5$ 作正交归一测量基的两行，便以各 $1/2$ 的概率得到 $U=(3I+4J)/5$ 和 $JU$，第二种结果补做 $J^{-1}$。在[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出的直线上，取一对正纵坐标为 $\gamma\ge2$ 的实际共轭零点，按 [@thm-ou-ch03-fejer-gap] 计算凯莱系数 $c_\pm$，分别赋给两条包线。所得对角时钟 $C$ 也可用两个标签实现，取 $I$ 与 $I_0=\operatorname{diag}(i,-i)$，再用 $c_+$ 的实部与虚部组成同样的两行。要求对每条输入射线精确实现，只施加一次相干寄存器操作，按完备正交归一基测量旗标，每个结果只用一次整平移校正。假设三个互相正交的标记平面都是参考平面的平移像，整标架置换这三个平面。这样的整平移校正保持它们的直和，故校正前各分支已经落在该和内。反演旗标基变换可知，每个活动平移都把整个参考平面映入该和，其压缩秩为二。由秩假设排除一切正深度标签。一轮实现 $CU$ 时，$0<\arg c_+<\pi/4$，在任一使用的标记平面内，受控平移与补偿前的测量分支共有的 Choi 矩阵必有秩四。给 $e_j=I,I_0,J,I_0J$ 四个标签等幅制备，以 $e_jCU$ 在这组基下的实坐标作测量基第 $j$ 行，第 $j$ 种结果补做 $e_j^{-1}$，即达到四标签下界。[包模型假设、秩下界与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268495984)

同样的配对还可以约束提升窗口与其反酉像的重叠。考虑一个有限模型，用 $G^{-1/2}$ 归一化两支提升，并假设其轨道由 $\mathrm{SU}(2)\times\mathrm{SU}(2)$ 的两个定义表示与一个重数空间张成。选两个相异的正零点纵坐标 $a<b$，用 $-b,-a,a,b$ 的凯莱相位依次标记积基 $00,01,10,11$。相对扇区的相位互为倒数。令归一化两态为 $x=(3\lvert00\rangle\otimes m_0+4\lvert01\rangle\otimes m_1)/5$ 与 $y=(12\lvert11\rangle\otimes v+5\lvert10\rangle\otimes w)/13$，其中 $m_j$ 是正交归一的重数向量。取反酉 $C=(J_2\otimes J_2\otimes B)K$，其中 $K$ 是坐标复共轭，$J_2$ 把第一个基向量送到第二个，把第二个送到第一个的负向量，$B$ 为斜对称酉矩阵。于是 $C$ 与积作用对易且 $C^2=-I$。

重数为二时，取 $(v,w)=(m_1,m_0)$。此时 $B$ 必为 $J_2$ 的相位倍数，故交叉重叠 $|\langle x,Cy\rangle|$ 恒为 $56/65$。重数为四时，先取 $(v,w)=(m_2,m_3)$，固定实矩阵 $B$，取 $Bm_2=m_0$、$Bm_3=-m_1$，由 $B^2=-I$ 确定另外两列。把 $(v,w)$ 在 $m_2,m_3$ 平面内旋转 $\theta$，两项交叉配对都乘以 $\cos\theta$，故重叠为 $(56/65)|\cos\theta|$。旋转由只作用于重数空间的共同酉变换实现，故对于每个积旋转 $R(g)$，两态之间的全部四个普通配对读数都相同。若要对具体的尖锐 theta 提升使用此读数，仍须实现该积作用及反酉，并给出相容的 theta 核表达。 [有限维算例与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263693615)

从范数估计走到零点排除，还要保证目标零点不会被辅助扭曲抵消。[附录 B.2.3](appendix-b.md#sec-ou-appb-twist-noncancellation)给出素数余项的极点重数公式、无零扭曲的选择与单侧 Landau 引理，并解释为何经典 $\zeta$ 的余项模数取 $1$ 时，选择辅助素数仍可使用模 $8$ 的同余类。坏素数计数中的严格幂次节省保证合格辅助素数不会耗尽；选择先固定离临界线的距离与高度，未给出有效的最小辅助素数界。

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

因为模 $11$ 的非零平方为 $1,3,4,5,9$。这不是原定理的反例，而是删去因子 $11$ 后保留其结论的反例。紧凑版的 [`thetaProducts_normal_form`](lean:D5/S3/Zeros/GRH/New/Curve/ThetaProducts.thetaProducts_normal_form)、[`Data.exists_isFrobPacking`](lean:D5/S3/Zeros/GRH/New/Curve/DepthPairs.exists_isFrobPacking) 与 [`IsMarked.hasType_markOperator`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Columns/MarkedPrimeType.lean#L22) 实际调用了这条 $13$ 下界；前两条链接本库冻结声明，最后一条为外部源码依据（`EXT-LEAN`）。 在这一惯性情形，[附录 I.1 的局部系数界](appendix-b-inert-theta-coefficients.md#thm-ou-ch03-inert-theta-coefficients)在所列导数整性、稀疏性和缩放假设下涵盖 $p=11$ 的指数 $e=2$ 系数估计。对满足所列条件的 CM 数据，[同一附录的紧凑正规形](appendix-b-inert-theta-coefficients.md#thm-ou-appb-inert-normal-form)给出共同形式参数及首个保留系数的单位性。深度对和标记素数算子仍需各自的下界。

一种排除该反例的充分选择，是把几何模数与选择 $d$ 的模数分开：保留 $N_0=1680$，另要求 $d\equiv9239\pmod{18480}$。手工同余计算给出 $d\equiv839\pmod{1680}$ 与 $d\equiv-1\pmod{11}$，因此 $11$ 在 $K$ 中分裂。[附录 B.2.3](appendix-b.md#sec-ou-appb-twist-noncancellation)将无零扭曲选择定理用于这个单位类，并核对 $11$ 处的 Euler 因子：同一枚辅助素数兼顾分裂修补，以及指定半条带上全部模 $1680$ 特征的不抵消。这一手工组合仍需在新参数下保留或重证 [@thm-ou-appb-frobenius-depth] 的六份系数下界及其十二份射流消费者，以及所需余项模数上的单侧上界；仅由 $\varphi(18480)=3840$ 与 $\varphi(1680)=384$，推不出十倍代码缩减或已经验证的替代证明。

在紧凑证明的实际用法中，[`Data.auxLift_injective_and_hasSum_inner`](lean:D5/S3/Zeros/GRH/New/Exchange/CharacterLiftNorm.Data.auxLift_injective_and_hasSum_inner)把 Rallis 内积公式 [@thm-ou-ch03-rallis-sharp-control] 用于辅助伴随提升，保留无扭曲依赖的常数、显式等级因子与 Hecke 和。[`New/Main.lean` 的证明骨架](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Main.lean)说明，后续以提升链的体积、扭曲比值及高度的乘积公式建立“整形式必须长”的余体积下界，再与短且足够多的形式给出的上界比较，最后进入素数余项和 Dirichlet GRH 的解析归约。紧凑版源码记录了 Rallis 内积公式的这些下游用法（`EXT-LEAN`）。[附录 B 的三角链公式](appendix-b.md#sec-ou-appb-theta-chain-volume)给出首步 Gram 恒等式到整条链行列式的接口；将整体体积控制转为最弱方向的统一下界，还需算子范数与维数的定量控制。

上述体积下界的算术输入可由一条短链明确。[附录 B 的行列式高度界](appendix-b.md#thm-ou-appb-volume-height)把所有复共轭下的 Gram 界与各素数处的整性接成高度界，再与反向体积比的高度界相乘，对恒等族 $1$ 使用乘积公式，得到 Theorem C。其中 jet 的同一个归一化因子先于所有素数与局部嵌入选定，再经逆 Hecke 值比与比较形式进入高度界；它所承担的 $F(p)$、阶乘与分母代价，不随目标特征取平凡而消失。这也区分了两种简化任务：Brox（2026 年 11 月 26 日）的固定模数素数定理归约与 Rubinstein v1.5（11 月 27 日）的纲要为解析终局提供简化方向；上述约 $76\,000$ 行紧凑版的算术高度输入仍须逐项保留或另证可替代。

**为什么辅助扭曲必须经得住取幂？** 提升链逐次使用 $\vartheta^j$，所以还要防止局部特征在某一步变平凡、丢掉分歧处。先看两种保持同一模数的运算。

::: {.theorem #thm-ou-ch03-tame-support-stability title="固定模数下的驯特征运算" lean="D5/S3/Zeros/GRH/Lib/ClassField/HeckeCharacter/LevelModulus.IsTameFor.inv D5/S3/Zeros/GRH/Lib/ClassField/HeckeCharacter/LevelModulus.IsTameFor.mul"}
设 $E$ 为带库中 `CMType` 结构的域，$\mathfrak m$ 为其模数，$\nu,\mu$ 为 $U(1)$ 的自守特征，$e,d:\operatorname{InfinitePlace}(E)\to\mathbb Z$ 为权，$\chi$ 为剩余环上的乘法特征。假设 $\operatorname{IsTameFor}(\mathfrak m,\nu,e,\chi)$：$\mathfrak m$ 的处集非空，$\nu$ 的驯部分恰在这些处非平凡，且 $\chi$ 是相应的剩余特征之积。则

$$
\operatorname{IsTameFor}(\mathfrak m,\nu^{-1},-e,\chi^{-1}).
$$

若另有 $\mu.\operatorname{HasWeight}(d,1)$，即 $\mu$ 的驯部分处处平凡，则还有 $\operatorname{IsTameFor}(\mathfrak m,\nu\mu,e+d,\chi)$。
:::

::: proof
求逆保留每个局部特征的非平凡性；乘以驯部分为 $1$ 的特征保留原有驯部分。权与剩余特征按相应运算变化。完整证明由 Lean 内核检查。
:::

取幂则要检查局部阶。[紧凑版的 `MFoldTwist`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Exchange/LValueRatio.lean#L25)要求 $\psi_w^j\ne1$ 对每个 $w\in Q$ 与 $1\le j\le m$ 成立；`powTwist` 才能沿用同一个 $Q$。以下为手工推导（`ARGUED`）：若 $\psi_w$ 的有限阶为 $r_w$，这个条件恰为每个 $r_w>m$，因为 $\psi_w^j=1$ 当且仅当 $r_w\mid j$。例如 $3$ 生成 $\mathbb F_7^\times$，令 $\psi(3^a)=e^{2\pi ia/3}$，得到导子为 $7$ 的三阶狄利克雷特征。其三次幂为模 $7$ 的主特征，最小导子为 $1$；因此当 $m\ge3$ 时，它不能在原分歧处集上充当这样的多重扭曲。这是局部阶条件的算例，不是对完整 `Data` 的反例。平凡扭曲则取 $Q=\varnothing$，条件为空，始终允许。

保住分歧处仍须另付同余代价。[`IsFitFamily`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Selmer/FitTwists.lean#L250)还要求每个 $\iota$ 的等级范数与 $\ell$ 互素；对每个提升指标 $j$，存在素数预算 $\gamma_{j,\ell}$，对所有 $\iota$ 共用，并使 $\sum_{\ell\in T}\gamma_{j,\ell}\le B_0=\operatorname{budget}/(mk)$ 对每个有限素数集 $T$ 成立，并同时控制提升像与秩一特殊值线的 `DenominatorLe`。后者按受测整形式的投影配对行列式定义，上界为 $\exp(\dim Z\cdot\operatorname{rank}W\cdot\gamma_{j,\ell})$，并非一个不带维数因子的范数界。此外，每个分歧配对的逆特殊值比在两个符号 $s=\pm1$ 下都须有高度上界 $x^{999}$。[`exists_isFitFamily`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Selmer/FitTwistsExist.lean#L20)在完整数据下选择满足这些条件的族；这些分母、高度及存在性陈述在此均属外部源码证据（`EXT-LEAN`），不沿用上方定理的徽章。经典 $\zeta$ 特化与向更一般 Hecke 函数的推广，都须分别核对这些输入。

上述 `CharacterLiftNorm.lean` 中的 `LValueData.inner_trivialLift_self_eq_L` 在规定的特征与偶数目标秩下，把来自 $U(1)$ 的提升范数平方写为整数点 $k>1$ 处的 CM 域 Hecke $L$-值及显式因子；这类特殊值恒等式没有给出一般 Hecke $L$-函数的全部零点位置。因此，theta 提升的 Gram 正性与算术体积控制已有明确机制，但仍不构造以黎曼零点为谱的自伴算子，也不单独构成独立的人类可读 RH 证明。一般 Dedekind、Hecke、Artin GRH 与零点单重性仍各需新的论证。

**Hecke 特殊值与 Hecke GRH 的边界。** 提升范数公式使用权重为 $-(a_\tau+k)$、$a_\tau\ge0$、$k>1$ 的角色，不能直接换成无穷处平凡的有限阶角色。虚二次域上经范数拉回的角色可分解为两个本原 Dirichlet 因子，因此包括二次 $\zeta_K$ 在内的这些特例由 Dirichlet GRH 覆盖；非共轭不变角色则给出不可约的二面体型表示。[附录 I.2 的完整推导](appendix-b-hecke-frontier.md)保留范数公式的归一化、分歧 Euler 因子与下降条件，说明为何一般 Hecke/Dedekind/Artin GRH 和零点单重性仍需新的论证。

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
R_{d,M}(z)=\frac1A\sum_{n=1}^{A}\lambda_{d,M}(n)\left(\frac A n-\frac A z\right)_+-\frac{\log z}{\varphi(M)}-\kappa_{d,M},
$$

其中 $u_+=\max(u,0)$。此外，$\kappa_{d,1}=-1-\ell_d$。
:::

::: proof
第一条展开定义中的两个有限和；$n>z$ 时正部核为零，故可将求和上限延到 $A$。第二条利用模一特征的唯一性及库中主特征 $L$ 函数在 $1$ 处的正则化恒等式。完整证明由 Lean 内核检查。
:::

以下代入为手工推导（`ARGUED`）。取 $M=1$，对 $x>0$ 得

$$
R_{d,1}(x)=\sum_{1\le n\le x}\Lambda(n)(1-\chi_d(n))\left(\frac1n-\frac1x\right)-\log x+1+\ell_d.
$$

因此即使同余筛选消失，素数幂求和与二次权重仍在。对这里使用的奇素数 $d$，$\chi_d(n)=(n/d)$，且[展开常数的定义](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Lib/General/NumberTheory/QuadField.lean#L32)得到 $\ell_d=\gamma_{\mathrm{EM}}-\operatorname{Re}(L'(1,\chi_d)/L(1,\chi_d))$，其中 $\gamma_{\mathrm{EM}}$ 为 Euler 常数。对实际参数中的 $d\equiv7\pmod8$，在 $K=\mathbb Q(\sqrt{-d})$ 中分裂的素数 $p\ne d$ 权重为 $0$，惰性素数的权重为 $2\log p$；分歧素数 $p=d$ 的权重为 $\log d$。这并非普通的 Chebyshev 余项。

算术体积的上下界控制下式中的组合。采用 Brox 的固定模数素数定理终局时，对固定 $d,N_0$ 的误差控制须覆盖其中两个带扭曲的余项。记 $a=D.a$、$h=\#D.\mathrm{thick}$、$t=\#D.\mathrm{tops}$。对可容许数据，外部形式化源码（`EXT-LEAN`）给出下式。[`Data.remainder_eq`](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/ShortAndEnough.lean#L84) · [固定模数素数定理终局](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Reduction/OneSidedBound.lean#L91)

$$
\operatorname{rem}(D)=a\left[h\bigl(R_{d,N_0}(x)-R_{d,N_0}(x_1)\bigr)+tR_{d,1}(x_1)\right].
$$

用一个独立的模 $5$ 算例看素数幂怎样进入二次扭曲（`ARGUED`）。取 $X=100$，把偶次素数幂 $p^{2m}\le X$ 按模 $5$ 的余数 $a=1,4$ 分入加权和 $E_a(X)$，每项权重为 $(\log p)(1-p^{2m}/X)$。只计素数平方时，余数 $1$ 类为空。四次幂 $16,81$ 给余数 $1$ 类增加 $\tfrac{21}{25}\log 2+\tfrac{19}{100}\log 3$，六次幂 $64$ 给余数 $4$ 类增加 $\tfrac{9}{25}\log 2$。在差 $E_1-E_4$ 中，平方根 $n=p^m$ 的二次特征 $\chi_5(n)=(n/5)$ 决定符号。因此 $4,16,64$ 的贡献依次取负、正、负，合计 $-\tfrac{12}{25}\log 2$。任意与 $5$ 互素的四次幂都落在余数 $1$ 类，底素数的截断为 $p\le X^{1/4}$。[单侧判据的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262446582)

**用素数平方补充实部读数（`ARGUED`）。** 模 $103$ 的单位群由 $5$ 生成。令 $\eta(5)=e^{2\pi i/17}$，比较本原特征 $\chi=\eta^{11}$ 与 $\psi=\eta^7$。对素数 $p\ne103$，将 $p$ 以 $5$ 为底的离散对数约化为模 $17$ 的 $j$。在 $p^k$ 处，归一化实部差为 $D(kj)$，其中 $D(j)=|\cos(22\pi j/17)-\cos(14\pi j/17)|$。$D(j)$ 严格大于 $17/20$ 的余数恰为 $S=\{6,7,10,11\}$。若也接受 $D(2j)>17/20$，则增添四个余数。由固定模数的算术级数素数定理，合格底素数的相对密度从低于四分之一的 $4/17$ 升至 $8/17$。例如 $p=3$ 对应 $j=5$，在 $3$ 与 $9$ 处的归一化实部差约为 $0.840204$ 与 $1.721982$。换回显式公式的实部系数差时，第 $k$ 次幂的读数差还须乘以 $(\log p)p^{-k/2}$。[模 103 的有理区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7269792711)

## 3.2 调和权配对矩比、倒高度亏损与兰道围道竖边界 {#sec-ou-3-2}

把纵坐标差乘以 $\log T/(2\pi)$，就把平均零点间距渐近地归一为 $1$。由 [@thm-ou-ch03-imported-rh]，蒙哥马利加权配对统计的傅里叶分布极限在频带 $|h|<1$ 上由原点的狄拉克质量与密度 $|h|$ 组成。在强度为 $1$ 的平稳标量行列式点过程模型中，取长度为 $1$ 的完全占据动量集 $E$，令核为 $k(r)=\int_E e^{2\pi i p r}\,dp$。由二点行列式得到相应的结构因子 $S(h)=1-|E\cap(E+h)|$。比较 $[0,1]$ 与 $[0,7/8]\cup[1,9/8]$。当 $1/4\le |h|\le 7/8$ 时，双区间的段内重叠长 $7/8-|h|$，跨段重叠长 $1/8$，两种占据都给出 $S(h)=|h|$。当 $0<|h|<1/8$ 时，每段各失去 $|h|$ 的重叠，间隙隔开了两段，故单区间与双区间分别给出 $|h|$ 与 $2|h|$。用局部配对统计检验这两种模型时，靠近原点的斜率能分辨它们。[H. L. Montgomery，*The Pair Correlation of Zeros of the Zeta Function*（1973），主定理](https://doi.org/10.1090/pspum/024/9944) · [动量集的重叠计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262450733) 加读三点相关的合拢曲率，在有指数矩时可精确恢复谱至平移与反射。误差下仍可能失去相干相位。 [恢复公式与三带反例](appendix-a-prime-weights-at-critical-bandwidth.md#ou-determinantal-phase-recovery) 保留一个占据区间也可以让斜率失去分辨力（`MODEL / ARGUED`）。取强度为 $1$ 的平稳行列式模型，在 $[0,1]$ 上占据二维内部空间中的秩一投影 $P(p)=u(p)u(p)^{\mathsf T}$，其中 $u(p)=(\cos(\pi p/2),\sin(\pi p/2))^{\mathsf T}$，区间外的符号为零。略去内部标签后，二点行列式的傅里叶变换给出 $S(h)=1-\int\operatorname{tr}[P(p)P(p+h)]\,dp$。重叠区上的迹就是内积平方 $\cos^2(\pi h/2)$。因此 $S(h)=1-(1-|h|)\cos^2(\pi h/2)$（$|h|\le1$），原点右斜率仍是 $1$，但 $h=1/2$ 时旋转投影读出 $3/4$，固定投影读出 $1/2$。[旋量重叠推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290447539) 取平滑计数还可定量比较区间分割造成的方差差。[分带方差与动量区间](appendix-a-prime-weights-at-critical-bandwidth.md#ou-finite-band-variance-gap) 若进一步把两种占据制备成腰面路线的点击过程，时钟抖动可使二阶计数矩相等，短门内的多点击概率仍可区分它们。[双区间点击算例](appendix-a-prime-weights-at-critical-bandwidth.md#ou-detector-split-band-click-jitter)频率占据甚至可以在所有滞后上有相同自相关，仍可凭[短窗恰好四击的概率](appendix-d-agreement-counts-and-height-reuse.md#ou-homometric-four-click-window)区分两种模型。

若另行制备一组带概率权的零点纵坐标并把最低频率校准为零，可设想读取两次独立抽样所得的完整有向频差分布 $D$（包括同点抽样），其傅里叶变换是相位和的模方。先作一个手工算例（`ARGUED`），在人工频率 $0,1,3$ 上取权重 $4/8,3/8,1/8$。逐对相乘可得从 $-3$ 到 $3$ 的差分布权重依次为 $(4,3,12,26,12,3,4)/64$。设另一制备给出同一份 $D$，最低频率也为零且该点质量至少为一半。它与零形成的频差必出现在 $D$ 中，因此其支撑只能落在 $\{0,1,2,3\}$。差分布在奇偶相位的交错求和为零，即 $\widehat D(\pi)=0$，故候选制备的奇、偶频率质量各占一半。零频率已占至少一半，便锁定 $p_0=1/2,p_2=0$。再由 $D(\{3\})=p_0p_3=1/16$ 得 $p_3=1/8,p_1=3/8$，相应的阻尼读数 $\sum_j p_j 2^{-j}=45/64$ 也被唯一确定。把这一完整配对观测与蒙哥马利的统计相联系仍需另行建立取样及尺度转换。[有限自相关恒等式](lean:D5/S0/Asymptotics/Interference/FiniteAutocorrelation.finite_autocorrelation_normSq) · [半质量恢复、误差界与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7269079495) 保留复相位后，也可把同一自相关恒等式用于[等时路线的延迟相干读数](appendix-a-waist-design-corrections.md#ou-waist-delayed-coherent-ports)。 换用实际零点，均匀延迟与带端点原子的制备可给出完全相同的三个素数余量，而在时距 $2^{-40}$ 的独立频差余弦上分离。[素数窗与短时距算例](ch03-mixed-prime-power-windows.md#ou-prime-matched-short-lag)

**ARGUED**　当谱只支撑在三个已知高度时，相位和给出一个有限反演问题。取前三个正零点纵坐标 $\gamma_1,\gamma_2,\gamma_3$，记 $Z(t)=\sum_{j=1}^3p_j e^{it\gamma_j}$，其中 $p_j>0$ 且 $\sum_jp_j=1$。在三个选定时刻，功率 $|Z(t)|^2$ 足以还原权重。即使根据第一次读数确定性地选取第二个时刻，两次读数仍可能对应不同权重。 [三次反演与精度](appendix-a.md#sec-ou-appa-three-coherent-powers)

对按高度截断的全谱，接下来用全局权重考察相位抵消。若要量化零点相位和 $Z_T(t) = \sum_{0 < \gamma \le T} w_\gamma e^{i\gamma t}$ 在多大时间窗口内绝不会重新同步回峰（即 $1 - |Z_T(t)|$ 保持严格正下界），最自然的全局权选法是**临界线调和权**。对所有满足 $0 < \gamma \le T$ 的正零点纵坐标，按解析重数 $m_\gamma$ 赋权

$$
a_\gamma := \frac{m_\gamma \gamma}{\frac{1}{4} + \gamma^2}, \qquad W(T) := \sum_{0 < \gamma \le T} a_\gamma, \qquad w_\gamma := \frac{a_\gamma}{W(T)},
$$

并定义第 $k$ 阶频率差配对矩 $P_k(T) := \sum_{\gamma, \gamma'} w_\gamma w_{\gamma'} (\gamma - \gamma')^k$。在时刻 $0,1/T,2/T$ 读取同一组相位，可以用三个读数的 Gram 矩阵检验小扰动是否会使它奇异。 [附录 A 给出两个小特征值的复算](appendix-a-core-replay-certificates.md#sec-ou-appa-reciprocal-three-times)。 以下冻结定理用上述临界线定理先锁定四阶与二阶配对矩的比值上界，并立即推导出短非中心时间区间的定量相位亏损：

::: {.theorem #thm-ou-ch03-harmonic-pair-ratio title="调和加权零点配对矩比与倒高度时间相位亏损界" lean="D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHHarmonicPairMoment.harmonic_pair_ratio D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHHarmonicPairMoment.harmonic_reciprocal_time_deficit"}
用 [@thm-ou-ch03-imported-rh] 提供所需的临界线结论，沿用上述截至高度 $T$ 的归一化调和权重 $w_\gamma$、配对矩 $P_2(T), P_4(T)$ 与复相位得分 $Z_T(t) := \sum_{0 < \gamma \le T} w_\gamma e^{i\gamma t}$。则以下两条结论成立：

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

在有限模型里，正权平方读数还约束可用的求积节点。[附录 I.3 的 Weil 矩算例](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-weil-model-nodes)。 为了把相位亏损的控制一路推过中间时间 $b/\log T$ 直到对数时间 $\log T$，必须把兰道（Landau）有限矩形围道上的 $-\zeta'(s)/\zeta(s)$ 积分误差一项项钉牢。下面这条 Lean 4 冻结定理**完全不依赖 RH**，无条件给出有限兰道围道左、右两条竖边的显式范数上界：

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

记 $N(t)$ 为正零点纵坐标的计数，按解析重数计并纳入上端点。令 $L(t)=\frac{t}{2\pi}(\log\frac{t}{2\pi}-1)+\frac78$，$Q(t)=N(t)-L(t)$。黎曼–冯·曼戈尔特公式给出 $Q(t)=S(t+0)+O(1/t)$，其中 $S(t+0)$ 是计数公式中辐角项的右极限，且 $S(t+0)=O(\log t)$。Littlewood 的积分界给出 $\int_1^T Q(t)\,dt=O(\log T)$。在四次窗 $W(u)=30u^2(1-u)^2$ 下，按同编号实际与平滑高度之差作泰勒展开，取指数并就近取整，$T=32768$ 时一阶只恢复 $2\le m\le64$ 的 $63$ 个跳比 $J_m=\operatorname{lcm}(1,\ldots,m)/\operatorname{lcm}(1,\ldots,m-1)$ 中的 $6$ 个，八阶首次全对（两列高度各保留 $24$ 位二进制小数仍足够），而在留出的 $65\le m\le128$ 上，$T=32768$ 和 $56000$ 均是八阶首次全对、九阶又有误、十阶起始终全对。 `CERT` · [有限窗取整](https://github.com/the-omega-institute/trureturing-experiments/blob/63eb236741bb0fbce6dc736e86fb39928588eb46/experiments/ch39-omega-research/replay/ch39-tapered-residual-taylor-order.md) · [24 位精度](https://github.com/the-omega-institute/trureturing-experiments/blob/ac2dd734e6859087b4d44953693e1a3221219b27/experiments/ch39-omega-research/replay/ch39-rational-tapered-eighth-order.md) · [留出段](https://github.com/the-omega-institute/trureturing-experiments/blob/1a7b42e5da49862fa5d6571f7a17b1ccdbfce972/experiments/ch39-omega-research/replay/ch39-tapered-order-holdout-128.md) 同一零点计数也可用热权与等距能级作比较。由 [@thm-ou-ch03-imported-rh]，在逆截止 $\tau>0$ 处令 $Z(\tau)=\sum_{\gamma>0}m_\gamma e^{-\tau\gamma^2}$。归一化热权下，$\tau\gamma^2$ 的累积量 $k_j$ 由 $\log[Z((1-s)\tau)/Z(\tau)]$ 在 $s=0$ 的第 $j$ 阶导数给出。当 $k_3\ne0$ 时，取比值 $R=k_2k_4/k_3^2$。[Brent、Platt 与 Trudgian，*Accurate Estimation of Sums over Zeros of the Riemann Zeta-Function*（2021），§2，引理 2 与式 (12)](https://doi.org/10.1090/mcom/3652)

**MODEL**　对间距为 $\delta>0$、各层简并度相同的单一无限朗道能级阶梯，令 $q=e^{-\tau\delta}$。层号服从几何分布，由 $\log[(1-q)/(1-qe^s)]$ 求导得 $R=\frac32-\frac{(1-q)^2}{2(1+q)^2}$。例如 $q=1/2$ 时，层号的二至四阶累积量为 $2,6,26$，比值为 $13/9$。

等距有限谱也可检验热比例保留了哪些符号信息。取人工平方高度 $y_i=y_1+(i-1)\delta$（$\delta>0$），令 $x=e^{-\delta s}$，其中 $s\ge0$ 是相对同一基准截止的偏移。设基准处第 $i$ 对正负通道的总归一权为 $p_i>0$，两通道的权重差除以权重和为对比度 $a_i$。去掉最低层的公共热因子，热迹为 $P(x)=\sum_{i=1}^3p_i x^{i-1}$，带符号比例为 $R(x)=B(x)/P(x)$，其中 $B(x)=\sum_{i=1}^3p_i a_i x^{i-1}$。若仪器读出带符号比例并加读一次热迹，取 $(u,v)=(1,2)$ 或 $(2,1)$，令 $P=(1+x)(u+vx)/6$、$B=x(u+vx)/12$。两种制备在所有截止处的比例均为 $x/[2(1+x)]$，但 $P(1/2)$ 分别为 $1/2$ 和 $5/8$，对应的 $a_2$ 分别为 $1/6$ 和 $1/3$。固定 $x=1,4/5,1/2,1/5$ 的精确比例，插值 $B-R(1/5)P$ 得 $50P(4/5)=27+24P(1/2)$，故热迹读数 $P(1/2)$ 的误差以 $24/50$ 的倍数传入 $P(4/5)$。[推导与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7267757171)

**MODEL**　只观察比例绝对值时，测点的位置也可能遮蔽中间层对比度。令 $t=(1-x)/(1+x)$。即使每层权重都超过 $1/4$，对每个 $u\in[0,1/4]$ 都存在两种制备，使区间 $[u,u+1/16]$ 中任选五个测点，在每次绝对误差 $2^{-30}$ 下都可报告相同的读数。另一对制备在原点附近的五个指定测点上可同时拟合误差 $2^{-50}$ 的数据，但在 $t=1/4$ 即可用相同精度区分。[构造与分离界](appendix-f-finite-cap-heat-traces.md#sec-ou-appf-clustered-three-level-thermal-readings)

**ARGUED**　为与平方零点纵坐标的全谱热累积量比较，在 $(0,\infty)$ 上用有符号密度 $dL$ 代替计数测度 $dN$。令 $h=-\log(1-s)$，$A=\log(1/\tau)+\psi(1/2)-2\log(2\pi)$，其中 $\psi=\Gamma'/\Gamma$。换元 $y=\tau\gamma^2$ 后，光滑热迹为 $G(\tau)=A/(8\sqrt{\pi\tau})$。取 $A\ne0$，在实数 $s=0$ 的一个邻域内，比值 $G((1-s)\tau)/G(\tau)$ 为正，其对数为 $h/2+\log(1+h/A)$。只保留 $h/2$ 会得到 $R=3/2$。取 $A=10$，两项合起来给出二至四阶导数 $59/100,293/250,17507/5000$，比值为 $1032913/686792>3/2$。若这三个读数各自允许乘或除以 $1.0006$，最小比值仍超过 $3/2$。这个算例计算的是光滑计数项。判断实际全谱在有限逆截止处的比值还需控制计数余项。 [热累积量的推导与精确核对](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262213829)

[§2.3 的外尔平均](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3)用到固定非零弧度频率 $\lambda$ 的零点和。令 $S_\lambda(T)=\sum_{0<\gamma\le T}e^{i\lambda\gamma}$，按解析重数计并纳入上端点。对 $dN=dL+dQ$ 分部积分，将误差拆成端点读数与频率累积（手工推导，`ARGUED`）。

$$
\begin{aligned}
S_\lambda(T)-\frac{e^{i\lambda T}}{2\pi i\lambda}\log\frac{T}{2\pi}
  &=e^{i\lambda T}Q(T)-i\lambda\int_1^T e^{i\lambda t}Q(t)\,dt\\
  &\quad+O_\lambda(1).
\end{aligned}
$$

若左侧沿全部实数高度为 $o_\lambda(\log T)$，则在任意固定长度 $H$ 内，可以对相邻硬窗作差，再乘反相位分部求和，得到 $Q(T+u)=Q(T)+o_{\lambda,H}(\log T)$，对 $0\le u\le H$ 一致。用上面的积分界取 $[T,T+H]$ 的平均，再令 $H$ 趋于无穷，便有 $Q(T)=o(\log T)$。因此端点渐近式要求且只要求 $Q(T)$ 和 $\int_1^T e^{i\lambda t}Q(t)\,dt$ 都是 $o(\log T)$。

取 $\lambda=1$ 可看出为何普通积分界不够。在合成谱中，令 $t\ge32$ 时的计数为 $\lfloor L(t)+1/2+\cos(t)/(10t)\rfloor$。取整产生的零均值锯齿在相位 $1$ 和 $e^{it}$ 下积分都有界，因为其各非零谐波的相位导数单调且远离零。剩下的 $\cos(t)/(10t)$ 使普通积分有界，却在乘上 $e^{it}$ 后留下 $\frac1{20}\log T+O(1)$。这个例子刻画的是仅靠计数输入的边界。对实际 $\zeta$ 零点，仍需控制带相位的积分。

设冯·曼戈尔特函数满足 $\Lambda(e^{|\lambda|})=0$。由临界线定理，沿全部实数高度 $T\to\infty$ 有（手工推导，`ARGUED`）

$$
S_\lambda(T)=\frac{e^{i\lambda T}}{2\pi i\lambda}\log\frac{T}{2\pi}
  +O_\lambda\!\left(\frac{\log T}{\log\log T}\right).
$$

[§2.3](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3) 已由原弧的代数相位推出本书任一非零整数模态都满足 $\Lambda(e^{|\lambda|})=0$。

保留每枚零点的实部权重，取固定 $X=e^\lambda>1$ 且 $\Lambda(X)=0$。记 $A(T)=\sum_{0<\gamma\le T}X^{\rho-1/2}$、$D(T)=\log(T/(2\pi))/(2\pi)$，并将原相位旋回截止点，写成 $U(T)+iV(T)=e^{-i\lambda T}A(T)+iD(T)/\lambda$。以下手工推导（`ARGUED`）表明，沿全部实数高度，只读旋回后余项的虚部就足以检验原判据。

$$
\text{Lindelöf 猜想成立}\quad\Longleftrightarrow\quad U(T)+iV(T)=o_X(\log T)\quad\Longleftrightarrow\quad V(T)=o_X(\log T).
$$

截止扫过高度 $\gamma$ 时，旋回后的跳量是正实数 $\sum_{\rho:\operatorname{Im}\rho=\gamma}X^{\operatorname{Re}\rho-1/2}$。因此 $V$ 连续，且 $V'=-\lambda U+D'/\lambda$ 几乎处处成立。另一方面，$U$ 只有向上的跳跃，两次跳跃之间满足 $U'=\lambda V-D$。
令 $M=\sup_{[T-1,T+1]}|V|$、$K=\sup_{[T-1,T+1]}|D|+\lambda M$。若 $U(T)$ 为正，用其右侧长度 $h$ 的积分估计，若为负，则用左侧同样长度的积分。由于每单位高度最多下降 $K$，且该积分由两端的 $V$ 之差及 $D$ 的变化给出，便有 $|U(T)|\le 2M/(\lambda h)+Kh/2+O_\lambda(T^{-1})$，其中 $0<h\le1$。若 $V=o_X(\log T)$，先固定 $h$ 令 $T$ 增长，再令 $h$ 趋零，即得 $U=o_X(\log T)$。复余项与 Lindelöf 猜想的对应如下。

这里按解析重数计且纳入上端点。令 $\delta_\rho=\operatorname{Re}\rho-1/2$。Backlund 的局部零点计数判据等价于 $\sum_{|\gamma-T|\le1}\delta_\rho^2=o(\log T)$。临界线反射把两侧配对，且半径为 $1$ 的高度窗共有 $O(\log T)$ 枚零点，因此可以先固定距临界线的阈值，再让阈值趋零。Lindelöf 猜想还给出计数公式的辐角余项 $S(T)=o(\log T)$。[Titchmarsh，第二版，定理 13.5 与 13.6(A)](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf)

充分性沿用下文的平滑窗口，先固定带宽 $B$。无条件显式公式在 $\gamma-i\delta_\rho$ 处取样。把窗口值移回实轴时，同高反射消去关于 $\delta_\rho$ 的一次项，二次误差由距端点的衰减核加权。局部平方质量界使这项误差为 $o_{X,B}(\log T)$。实轴上恢复硬窗的代价为 $O_X(\log T/B)+o_{X,B}(\log T)$，其中第二项来自 $S$。先令 $T$ 趋于无穷，再令 $B$ 趋于无穷。[Carneiro 与 Milinovich，引理 4](https://arxiv.org/pdf/2403.17803v1#page=5)

必要性来自一个正差。设 $P_a(u)=a/(\pi(a^2+u^2))$，取 $a>1/2$ 且 $a^2-1/4\ge4/\lambda^2$。若硬窗渐近式成立，分部求和给出 $\sum_{\gamma>0}e^{\lambda\delta_\rho}P_a(\gamma-T)=\log(T/(2\pi))/(2\pi)+o_X(\log T)$。另一方面，$\xi$ 的哈达玛积在 $1/2+a+iT$ 处的对数导数给出 $\sum_\rho\operatorname{Re}P_a(\gamma-T-i\delta_\rho)=\log(T/(2\pi))/(2\pi)+O_a(1)$。负纵坐标的贡献是 $O_a(\log T/T)$。配对后，前一和的权重变为 $\cosh(\lambda\delta_\rho)$，并有

$$
\cosh(\lambda\delta)P_a(u)-\operatorname{Re}P_a(u-i\delta)
\ \ge\ \frac{\lambda^2}{4}\delta^2P_a(u)
\qquad (u\in\mathbb R,\ |\delta|\le1/2).
$$

事实上，$\operatorname{Re}P_a(u-i\delta)/P_a(u)\le 1+\delta^2/(a^2-1/4)$，而 $\cosh(\lambda\delta)\ge1+\lambda^2\delta^2/2$。两和之差为 $o_X(\log T)$ 就迫使半径为 $1$ 的窗内平方质量同样为 $o(\log T)$。[Titchmarsh，第二版，式 (2.12.5)](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf) · [NIST DLMF，式 5.11.2](https://dlmf.nist.gov/5.11.E2)

**ARGUED**　对有限零点窗，平方范数还能给出一个带误差的读数。取一组非平凡零点，赋予总和为一的正权 $w_\rho$，并使 $\rho$ 与 $1-\bar\rho$ 的总权相等。记 $d_\rho=\operatorname{Re}\rho-1/2$。在非零对数尺度 $u$ 上，归一化模态 $e^{(\rho-1/2)u}$ 的平均平方模为 $E(u)=\sum_\rho w_\rho\cosh(2u d_\rho)$，因为一对反射模态贡献互为倒数的平方模。经典 RH 给出 $E(u)=1$。反过来，若测得 $E(u)\le1+\eta$，则 $|d_\rho|\ge a>0$ 处的总权至多为 $\min\{1,\eta/(\cosh(2|u|a)-1)\}$，因为每单位这样的权至少贡献分母所示的能量增量。**MODEL**　以 $u=\log16$ 为例，在比较模型中把 $2/3$ 的权放在中线上，其余均分到偏移 $\pm1/4$，就得到 $E=11/8$，恰好达到总权 $1/3$ 的界。这一有限窗读数用于朗道能级模型时，还须把模型的平方振幅读数与这里的正权平均对应起来。[推导与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7261954724)

现在回到实际零点的固定频率和 $S_\lambda(T)$。为了估计其端点主项的余项，把窗口 $(0,T]$ 的指标函数同非负、积分为 $1$ 的核 $K_B(u)=\frac{3B}{8\pi}\bigl(\frac{\sin(Bu/4)}{Bu/4}\bigr)^4$ 卷积，再乘 $e^{i\lambda u}$。在核对应的角频带 $[-B,B]$ 内，Guinand–Weil 显式公式的素幂项采样的是离 $\lambda$ 至多 $B$ 的有符号对数频率 $\pm\log n$。每项包含 $\int_0^T e^{i(\lambda\mp\log n)v}\,dv$，因固定频率与所有素幂频率有正距离，该积分关于 $T$ 一致有界。因此素幂项合计为 $O_\lambda((1+B)e^{B/2})$。测试函数在 $\pm i/2$ 的极点项由核在这两条水平线上的衰减界为 $O_\lambda(e^{B/2})$。[Carneiro、Chandee 与 Milinovich，引理 5](https://arxiv.org/pdf/1309.1526#page=6)

窗口平移 $u$ 只影响两个端点各 $|u|$ 以内的零点。对 $|u|\le T/2$，临界线上的零点计数余项将这些零点的总数界为 $O(|u|\log T+\log T/\log\log T)$，并允许端点计入。对更大的 $|u|$，全局计数给出 $O(|u|\log(2+|u|))$。用 $K_B$ 平均，凭其 $O(1/B)$ 的一阶绝对矩及四次衰减，恢复硬截断的代价为 $O(\log T/B+\log T/\log\log T)$。伽马密度 $\bigl(\operatorname{Re}(\Gamma^\prime/\Gamma)(1/4+it/2)-\log\pi\bigr)/(2\pi)$ 的积分也可恢复为硬截断，误差为 $O(\log T/B)$。在 $t\ge 1$ 时该密度为 $\log(t/(2\pi))/(2\pi)+O(t^{-2})$。分部积分给出上式中的端点项，剩余的振荡积分 $\int_1^T e^{i\lambda t}\,dt/t$ 一致有界。取 $B=\log\log T$ 并合并误差，得到所示余项和极限 $|S_\lambda(T)|/\log T\to 1/(2\pi|\lambda|)$。[Carneiro、Chandee 与 Milinovich，第 1 节及定理 1](https://arxiv.org/pdf/1503.00955) · [NIST DLMF，式 5.11.2](https://dlmf.nist.gov/5.11.E2)

`ARGUED` 同一个核也能辨认局部高度窗内的重复纵坐标。由 [@thm-ou-ch03-imported-rh]，可沿实轴对正负两侧的零点纵坐标作平滑计数 $G_B(t)=\sum_\gamma m_\gamma K_B(\gamma-t)/K_B(0)$。取右闭窗 $J=(V,V+1024]$、$V>0$，并令 $B=\log32$。低于 $32$ 的素数幂有 $17$ 个，频带端点 $32$ 的系数为零。将窗的两端各外扩 $1/B$，素数多项式在扩展窗上的均方至多为其对角项贡献的 $1.11$ 倍。核在距峰值点不超过 $1/B$ 处仍超过半高，交叉项均非负，所以每个窗内纵坐标都向扩展窗上 $G_B^2$ 的积分至少贡献 $m_\gamma^2/(2B)$。重数为二时，这项下界是单零点的四倍。在按名次分块的时钟中，跨过分块边界的重复纵坐标可使相邻两块共用一个残差。[短窗推导、均方复算与共用残差的钟读数](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7373932458)

把频带移到 $\log4$ 附近，就可以读出单个素幂。由 [@thm-ou-ch03-imported-rh]，按重数给正负零点纵坐标赋予同一窗的非负谱权 $w(\gamma)$，保留 $|\gamma|\le8192$。令 $M_T=\sum_\gamma w(\gamma)$、$Y_T(c)=\sum_\gamma w(\gamma)\cos(c\gamma)$。在对数伸缩 $c$ 处，两个理想端口给出 $P_\pm=(M_T\pm Y_T(c))/2$。保持零点制备和伸缩不变，把参考相位增加 $\pi$，两端口的理想读数就会互换。若每次曝光有各自的共同倍率，而每个端口在两次曝光中保持固定效率，则两行曝光、两列端口的实测表 $Z$ 给出

$$
\widehat r=\frac{\sqrt{Z_{00}Z_{11}}-\sqrt{Z_{01}Z_{10}}}{\sqrt{Z_{00}Z_{11}}+\sqrt{Z_{01}Z_{10}}}.
$$

两项几何平均带有相同的倍率，所以在无加性误差时 $\widehat r=Y_T(c)/M_T$。例如总量为 $16/5$，两次曝光倍率为 $9/10,11/10$，两端口效率为 $11/10,9/10$。若按行读出的四格乘以 $625$ 为 $891,891,1331,891$，两项几何平均之比便是 $9/11$，故归一化带符号读数为 $-1/10$。在这个总量及该读数附近，若两个曝光倍率和两个端口效率都在 $[9/10,11/10]$ 内，各格加性误差至多为 $2\times10^{-8}$，则 $1/64800000$ 是这个读数的最坏误差半径。

取 $w(\gamma)=|\int b(u)e^{iu\gamma}\,du|^2/\int b(u)^2\,du$，其中 $b(u)=\cos^3(\pi u/B)$ 在 $|u|\le B/2$ 上定义，区间外取零，$B=1/64$。 为定位素幂峰，在 $c=\log4+\delta+(1+\sigma)s$ 的三处取数，$s=0,\pm h$，$h=2\log(361/360)$。若 $|\delta|\le1/8192$、$|\sigma|\le1/64$，且三处共十二格均满足上述增益和误差界，则令 $M$ 为零伸缩处由显式公式给出的无限高度总质量。在上述偏移、伸缩区间与系数区间 $[1/3,7/20]$ 组成的紧参数盒上联合拟合，使三个 $M\widehat r_s$ 的最大绝对残差最小。在每个试取的 $c=\log4+\delta+(1+\sigma)s$，预测值为 $A(c)-\lambda K(c-\log4)$，其中 $K(v)=\int b(u)b(u+v)\,du/\int b(u)^2\,du$，$A(c)$ 为显式公式的光滑背景，$\lambda$ 为待估的素幂幅度。所得的任一极小点都把 $\Lambda(4)/2$ 的误差压在 $10^{-6}$ 以内。两侧读数定位谱峰的偏移与伸缩，中心读数约束峰高。在零伸缩附近，仍取 $|\gamma|\le8192$ 的有限谱窗，采用已校准的 $157$ 次正弦奇掩模。分支位于 $\pm\pi/16384$ 附近时，即使时刻误差达 $10^{-5}$、每次报告误差达 $0.045$，两路读数离零仍超过 $0.000408$，可由符号分辨伸缩方向。 [条件、误差推导与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263302299) · [掩模、尾界与区间复算](appendix-a.md#sec-ou-appa-finite-sine-mask)

在同一正谱窗内，由 [@thm-ou-ch03-imported-rh]，让每批从归一化绝对纵坐标权重中只抽一次高度 $g$。记 $\gamma_1,\gamma_2$ 为前两个不同的正纵坐标，取 $T=8192$、$a=1/T$、$d=a/4$、$r=\gamma_2/\gamma_1$、$\ell=a(\gamma_2-\gamma_1)\sqrt{k/n}$。两种历史由外部校准分别指定 $c_1=d+\ell\lambda/\gamma_1$ 和 $c_2=rd+\ell(r+\lambda)/\gamma_1$。在 $c_i$ 主测 $n$ 次，在 $c_i+a$ 辅测 $k$ 次，负端口概率分别为 $\sin^2(c_i g/2)$ 和 $\sin^2((c_i+a)g/2)$，判别者得到两阶段计数在同时交换端口下的等价类，实际设置 $c_i$ 和该批的高度对判别者隐藏。随后参考测量取有标签的灵敏度 $v\in[0,1]$，成功率为 $\bigl[1+\sin(\ell[v\lambda+\xi+(1-2v)\zeta])\bigr]/2$。每批的未知参数固定在 $0\le\lambda\le1$、$|\xi|\le1/10$、$|\zeta|\le1/80$ 内，给定批参数、高度和各次所选设置，每次使用新随机量。取参考次数 $m=4n$，在 $k\to\infty$、$k/n\to0$ 时，按 $6:1$ 分配至 $v=1,0$，拟合后的主测与参考测量的相位分离平方和除以 $n\ell^2$ 后，系数为 $193/400$。最佳单一灵敏度给出 $961/2000$。计算每次辅测对应的首项误判指数时，还需计入辅测伯努利分布的切尔诺夫项。在首对名义主测相位重合的高度 $\gamma_2,\gamma_1$ 上，一对允许的校准给出端点参考相位差 $\pm7\ell/40$。在两种历史下取成功率分别为 $(1+\kappa)/2$ 和 $(1-\kappa)/2$ 的独立比特，偏差 $\kappa$ 由包含平均相位的两份条件伯努利分布确定。同一列这样的比特即可逐次模拟这对校准下任意灵敏度的参考结果，因此即使先看原始主辅测结果再选设置，反馈也无法提高这个最坏情形指数的首项（模型算例，手工推导）。[推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7271019685)

保持同一零点制备，固定但未知的相位原点也会影响强度读数。归一化梅林伸缩倍数 $4$ 与 $7/2$ 对应的对比度模长为 $|\sum w(\gamma)e^{ic\gamma}|/\sum w(\gamma)$，其中 $c=\log4,\log(7/2)$。显式公式分别将两者限制在 $(0.104024,0.104054)$ 与 $(0.005188,0.005197)$ 内。每个有标签的相位设置测量因子为 $(1\pm\cos(c\gamma+\phi))/2$ 的两个互补端口，再在精确反相位置重复测量。假定每个伸缩假设各有固定的未知相位原点，设置误差在两假设间共用且至多为 $60^\circ$，无加性误差，各单元的乘性增益与零点纵坐标无关且属于 $[0.81,1.21]$。五个等间隔设置的最小余弦投影极差为 $\cos60^\circ-\cos84^\circ\approx0.395472$。若每个假设内增益交叉乘积 $g_{00}g_{11}/(g_{01}g_{10})$ 的最大最小比至多为 $1.08$，两种伸缩的完整强度记录无法重合。同一相位误差限下，任意四设置方案在增益交叉乘积恒定时便可能产生重合记录（`ARGUED`，有理数界）。[推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264281869)

由 [@thm-ou-ch03-imported-rh]，取 $\operatorname{sinc}(x)=\sin(x)/x$ 且 $\operatorname{sinc}(0)=1$。取平滑核 $F(x)=\operatorname{sinc}^4(x/4)$，两个端点 $c=1,2$ 的读数共有的波动可由素幂频率算出（手工推导，`ARGUED`）。令 $q=\log2$、$B=(\log K)/20$、$U_k=2\pi(k+\alpha)/q$，其中 $\alpha=\pm1/3$，并在 $K\le k\le2K$ 上均匀取样，定义 $A_c(k)=\sum_{\gamma>0}m_\gamma\operatorname{sinc}^4(B(\gamma-cU_k)/4)$。若 $P$ 是四个独立 $[-1/4,1/4]$ 均匀变量之和的密度，则 $P(0)=4/3$ 且 $2\int_0^1xP(x)^2\,dx=103/630$。在未中心化的 $B A_c(k)$ 中，二进素幂贡献 $D_{c,B}=-2q\sum_{1\le \ell\le B/q}2^{-\ell/2}P(\ell q/B)\cos(2\pi c\ell\alpha)$。它在同一区块上与 $k$ 无关，趋于 $0.7148279744\ldots$，减去区块均值时恰好消去。下式协方差的第一项来自光滑密度中 $\tfrac43\log(k/K)$ 的方差，第二项来自奇素幂的频率重合 $m=n^2$。

$$
\begin{aligned}
\lim_K\mathbb E_K A_c&=80/3,\qquad \lim_K\operatorname{Var}_K(A_c)=103/630,\\
\lim_K B^2\operatorname{Cov}_K(A_1,A_2)&=\frac{16}{9}\bigl(1-2(\log2)^2\bigr)+\frac{32}{9}\sum_{p>2}\frac{(\log p)^2}{p^{3/2}-1}>3.851,
\end{aligned}
$$

并且 $\operatorname{Var}_K(A_2-A_1)\to103/315$。[推导与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7263074618) · [未中心化的二进素幂项](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264116977)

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

由第 3.1 节的临界线定理，实际 $\zeta$ 零点的偏轴二次矩恒为零。考虑独立于该定理的显式公式论证，令调制频率 $\nu=\lambda$。单位窗计数与核的端点衰减给出 $O(\log U)$ 的平滑二次矩与右闭窗之差。实轴无权平滑相位和扣除伽马密度积分后，等于右闭窗二次矩的 $-\lambda^2$ 倍加上 $O_{\lambda,B}(U/(\log U)^3+\log U)$ 的余差。余差已计入显式公式的两项极点贡献。要用这条等式得到 $O_\lambda(U/(\log U)^2)$ 的二次矩界，仍需控制扣除伽马积分后的无权相位和。[构造、端点估计与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240279673)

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

相邻的高度截面 $U/32\le B<U/16$ 内，负项的支撑始于 $B/U=1/(16X)$，因此所占区间比正项短。沿 $X$ 的渐近分母取 $U=Q^2$，保持原相位、同一频差带、$m,n\in I$ 与全部公因子，记这一截面两支在 $[U,vU]$ 的积分除以 $U$ 为 $H_Q(v)$。令 $I_{hk}=[1/32,1/16]\cap[k/64,k/32]\cap[h/(64X),h/(32X)]$。平方卷积系数 $B(h)$ 在 $h=1,2,3,4$ 的极限依次为 $c_h=1,-2,-2,1$，其中 $c_4$ 来自 $2\cdot2$。令 $F$ 为方差 $2$ 的中心高斯分布函数。一致于 $1\le v\le2$，有（手工推导，`ARGUED`）

$$
\frac{H_Q(v)}{L_U^2}\longrightarrow
4e^{-2}\sqrt X\sum_{\lvert I_{hk}\rvert>0}\frac{c_hc_k}{hk}
\int_{I_{hk}}\int_1^v F\!\left(\log\frac{t^2hk}{4\pi^2Xs^2}\right)\frac{\sin t}{t}\,dt\,ds .
$$

这里 $s=B/U$，$t$ 是除以 $U$ 的高度。用《OMEGA 数学》§13.3 的单位行列式换基后，小除数约束 $hd\mid A$、$ke\mid B$ 的子格指数是 $hkde$。按最短向量分行并平均计数误差，再把小除数与互补因子配对，可在 $(s,z)$ 坐标中得到完整除数权密度 $1/(hk)$（权重除以 $UL_U^2$），其中 $z=A-XB$。两支共用高斯核，而在 $|z|\le Xs$ 上积分原相位 $e^{-itz/(Xs)}$ 给出 $2Xs\sin(t)/t$。[《OMEGA 数学》§13.3](https://github.com/the-omega-institute/trureturing-books/blob/ec3a1ebc4dfbfbaa1a7710bdb7e8899e05a93403/books/omega-math/zh/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant) · [Hughes–Young，命题 2.1 与式 (40)–(41)](https://arxiv.org/pdf/0709.2345v2#page=6)

六个非空区块对应 $h\in\{2,3,4\}$、$k\in\{2,3\}$。两个负块都占 $[1/(16X),1/16]$，系数绝对值之和为 $5/12$。由 $1<X<18/17$ 得这段长小于 $1/288$，而系数为 $1$ 的 $(2,2)$ 块长大于 $8/288$。窗内 $1/2<F<1$ 且 $\sin(t)/t>0$，仅 $(2,2)$ 的贡献就超过两负块的绝对值之和。因此对每个 $1<v\le2$，相邻截面的首项严格为正。把 $(A,B)$ 同乘 $2$ 会把低截面的 $(h,1)$ 两块分别送到相邻截面的 $(2h,2)$，保持 $m,n$ 与频差。$Q=1013$ 时，相邻截面有 $1127$ 个不同总指标对，可作 $1569$ 个分解（`CERT`）。[推导与有理区间复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247587952)

回到低截面并要求互素后，也可用窗端点的变化检验相消。沿 $X$ 的渐近分数 $P/Q$ 取 $U=Q^2$，保留 $B<U/32$、$\gcd(A,B)=1$ 及同一 $1/U$ 频差带。此时只可能有 $k=1$、$h=1,2$。记 $S_Q(v)$ 为这一完整截面中两支保留原相位的贡献，窗为 $[U,vU]$，积分除以 $U$。对任意有内点的闭区间 $J\subset(1,2)$，有（手工推导，`ARGUED`）

$$
\liminf_{Q\to\infty}\sup_{v\in J}
\frac{|\operatorname{Re}S_Q(v)|}{L_U^2}>0.
$$

《OMEGA 数学》§13.3 的单位行列式把相邻渐近向量 $(P,Q),(P',Q')$ 变成整数基。频差带给出 $QA-PB=O(Q)$，故窄带在此基下落进边长 $O(Q)$ 的盒。两列乘积 $AB$ 在盒中成为判别式为 $1$ 的二元型。互素性给出 $d_2(m)d_2(n)\le d_2(AB)$。二元型除数和上界遂把每块的完整整数权控制在 $O(UL_U^2)$，故以 $d_2(m)d_2(n)/(\sqrt{AB}L_U^2)$ 为点质量时，两块的总质量均有界。单取负块的大除数尾项时，窗权归一后仍为 $O(L_U^2)$。[《OMEGA 数学》§13.3](https://github.com/the-omega-institute/trureturing-books/blob/9b4393911ffdf26d7dab20b553e83380323d70c6/books/omega-math/zh/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant) · [de la Bretèche–Browning，定理 1](https://doi.org/10.4064/aa125-3-6)

令 $r=mn/U^2$、$w=U(\lambda-\log(A/B))$。在归一时间 $t$ 下，两支的公共极限核含有 $F(\log(t^2/(4\pi^2r)))\cos(tw)$，其中 $F$ 为均值为零、方差为 $2$ 的高斯分布函数。按小除数分行计数，正块的每个弱极限在 $r\le 1/2500$ 都保有正质量，负块的支撑则在 $r\ge 1/2250$。若一整段端点上的窗读数在某子列趋于零，取两块测度的弱极限，再对端点求导，解析性会迫使极限读数在所有 $t>0$ 都为零。可是当 $t$ 趋近于零时，较小 $r$ 对应的高斯左尾衰减较慢，且 $\cos(tw)$ 一致趋于 $1$。正块因此必在这段解析延拓上占优。$Q=1013$ 时，正块仅取 $1/60\le B/U\le1/56$ 的 23 对，完整整数权为 1096，均满足 $2500mn<U^2$（`CERT`）。单一端点 $v=3/2$ 的相消，以及截面外的贡献，仍各有待估计。[推导与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247009707)

纳入全部公因子后，$B<U/32$ 截面的两块带符号和仍有正的首项（手工推导，`ARGUED`）。沿实际双钟差的渐近分母平方 $U=Q^2$，保留上述原磨光权、两支核、$m,n\in I$、$B<U/32$ 及 $|\lambda-\log(A/B)|\le1/U$ 的频差带。此时只有 $k=1$、$h=1$ 或 $2$。记 $T_Q(v)$ 为包含全部公因子的带相位积分 $U^{-1}\int_U^{vU}(\cdots)\,dt$。在 $s=B/U,\ z=A-XB$ 坐标中，单位行列式换基把原条带放进半径 $O(Q)$ 的整数圆。公因子 $g$ 保持不变，除以 $g$ 后的原始向量落进半径 $O(Q/g)$ 的圆。两列约分后互素，因此二元型除数和在 $g\le Q^{1/2}$ 时给出整数权 $O(UL_U^2d_2(g)^2/g^2)$。更大的 $g$ 可逐点估计。把各层窗权除以 $L_U^2$ 后，对 $g>G$ 的逐项绝对质量至多为 $O((1+\log(2G))^3/G+Q^{-3/8}/L_U^2)$，一致于 $G\ge1$ 和 $1\le v\le2$。[《OMEGA 数学》§13.3 的单位行列式](https://github.com/the-omega-institute/trureturing-books/blob/4bcaf61536bde359e352567e7f464ee4d108de8f/books/omega-math/zh/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant) · [de la Bretèche–Browning，定理 1](https://doi.org/10.4064/aa125-3-6)

直接计算全截面密度时，小除数条件 $hd\mid A,\ e\mid B$ 在整数基下给出指数 $hde$ 的子格。按最短向量分行并用同一二元型估计控制短向量的频数，给出累计计数误差 $O(UL_U)$。将小除数与其互补因子配对后，两块的完整除数密度分别为 $1$ 和 $1/2$，其中密度以 $UL_U^2\,ds\,dz$ 归一化。原相位在 $|z|\le Xs$ 上积分给出 $2Xs\sin t/t$，此处 $t$ 是除以 $U$ 后的时间。乘上原磨光权的极限系数 $1$ 与 $-2$，得到

$$
\frac{T_Q(v)}{L_U^2}\longrightarrow 4e^{-2}\sqrt X\,(J_1(v)-J_2(v)),\qquad
J_h(v)=\int_{I_h}\int_1^v
F\!\left(\log\frac{t^2h}{4\pi^2Xs^2}\right)\frac{\sin t}{t}\,dt\,ds ,
$$

其中 $I_1=[1/64,1/(32X)]$、$I_2=[1/(32X),1/32]$。由 $1<X<18/17$、$1/2<F<1$ 和窗内 $\sin t/t>0$ 得 $J_2(v)<J_1(v)/4$（$v>1$）。因此即使加入所有公共倍数，该截面在每个固定窗端点 $1<v\le2$ 仍有正的 $(\log U)^2$ 主项。对 $Q=1013$，两块的完整整数权为 $86864$ 与 $7956$（`CERT`）。完整条带的相消目标还涉及 $B\ge U/32$ 的带符号贡献。[密度、原权和整数复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247451150)

在互素截面上，可以直接比较这两种符号的完整权（手工推导，`ARGUED`）。沿 $X=e^\lambda$ 的渐近分母 $Q$ 取 $U=Q^2$、$L_U=\log U$，保留 $B<U/32$ 和 $\gcd(A,B)=1$，并用 Hughes–Young 的四个相同移位 $1/L_U$ 与 $G(z)=e^{z^2}$。该截面只有 $k=1,h=1,2$。《OMEGA 数学》§13.3 的欧拉–沃利斯行列式将 $(A,B)$ 写成相邻渐近向量的整数线性组合。系数平面中的窄带落在半径 $O(Q)$ 的圆内。对每对小除数 $d\mid m,e\mid n$，整除条件给出一个秩二子格。格点数与面积主项的误差为 $O(Q/\ell)$，其中 $\ell$ 是该格的最短非零向量长度。长于外接圆半径的最短向量对应空格点集，面积主项本身已有这个界。 [《OMEGA 数学》§13.3](https://github.com/the-omega-institute/trureturing-books/blob/f37bda103b6df440e9c136fb976279818059f076/books/omega-math/zh/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant)

每条短向量的两列值限制了它所能见证的除数对。两列值的乘积是判别式为 $1$ 的二元型。先把向量除以其公因子，再用二元型除数和上界计短向量，就能对 $Q/\ell$ 求平均。加入互素容斥后，计数总误差仍为 $o(UL_U^2)$。于是可保留两列的完整除数权。在 $(s,z)=(B/U,A-XB)$ 平面上，以 $UL_U^2$ 归一的极限密度在正块为 $\mathfrak S$，在负块为 $2\mathfrak S/7$，其中 $\mathfrak S=\prod_p(1-1/p)^2(1+2/p-1/p^2)$。把每列的小除数与互补因子配对后，$de\le\lfloor QL_U/(\log L_U)^2\rfloor$ 及其补集各占对应密度的一半。$Q=1013$ 时，负块有 $23$ 对，完整整数权为 $1244$，其中补集给出 $44$（`CERT`）。 [de la Bretèche–Browning，定理 1](https://doi.org/10.4064/aa125-3-6) · [误差求和与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247150829)

令 $s_0=1/(32X)$、$I_1=[1/64,s_0]$、$I_2=[s_0,1/32]$，并记 $F$ 为均值为零、方差为 $2$ 的高斯分布函数。两支在尺度 $t\in[1,v]$ 上共用极限核 $F(\log(t^2h/(4\pi^2 Xs^2)))$。原相位在 $|z|\le Xs$ 上的积分为 $2Xs\sin(t)/t$。写 $J_h(v)$ 为该高斯核乘 $\sin(t)/t$ 后在 $s\in I_h$、$t\in[1,v]$ 上的积分，则完整截面两支之和在窗 $[U,vU]$ 积分并除以 $U$ 后具有主项

$$
4e^{-2}\sqrt X\,\mathfrak S\bigl(J_1(v)-4J_2(v)/7\bigr)L_U^2 .
$$

余项在 $1\le v\le2$ 上一致为 $o(L_U^2)$。因为 $1/2<F<1$、$\sin(t)/t>0$，且负块的 $s$ 区间长度小于正块的八分之一，括号内对每个固定 $1<v\le2$ 严格为正，包含 $v=3/2$。要把这个量级传到固定半径的读数，还须估计截面外的四次矩与更高次项。 [Hughes–Young，命题 2.1 与式 (40)–(41)](https://arxiv.org/pdf/0709.2345v2#page=6) · [主项与固定窗的推导](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247150829)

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

在大分母余带中，先看 $B<U/32$ 的互素点，即 $\gcd(A,B)=1$。记 $X=e^\lambda$，这里 $1.057<X<1.058$，故充分大 $U$ 时只有 $k=1$、$h=1$ 或 $2$。对两列各保留小除数权 $\tau_D(n)=\sum_{d\mid n,\ d\le D}1$。取 $D=\lfloor R^{1/32}\rfloor$，其中 $R$ 为 $X$ 的最后一个不超过 $\sqrt U$ 的渐近分母与 $|p/q-X|\le16/U$ 中最小既约分母的较小值。条带为空时只取前者。Waldschmidt 的对数线性型估计给出 $\log D\gg_\lambda L_U/\log L_U$。由《OMEGA 数学》§13.3 的欧拉—沃利斯行列式，渐近分子、分母互素，所以有理斜率在每个周期内将余数排成均匀网格。将该网格用于 $s=B/U$、$z=A-XB$ 的矩形，再以 Möbius 容斥取互素点，得到小除数加权密度（手工推导，`ARGUED`）。[《OMEGA 数学》§13.3](https://github.com/the-omega-institute/trureturing-books/blob/b80edf515419f45a57e0d93656267a5fd2f15545/books/omega-math/zh/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant)

模数 $hd,e$ 互素时，条件 $hd\mid A$、$e\mid B$ 的密度为 $(hde\,\zeta(2))^{-1}\prod_{p\mid hde}p/(p+1)$。两模数有公因子时密度为零。对 $d,e\le D$ 求和后，$h=2$ 的密度首项带有 $1/h$，还因素数 $2$ 已固定在分子一列而多乘 $4/7$。记 $c_h$ 为 Baluyot 原磨光器 $M^2$ 的系数，则 $c_1=1$、$c_2\to-2$。把频差带换为 $|z|\le Xs$ 并对 $z$ 积分，原相位变为 $2Xs\sin t/t$，其中 $t$ 为除以 $U$ 的高度。Hughes–Young 两支在这一极限共享 $F(x)=\tfrac12\operatorname{erfc}(-x/2)$。因此，以 $U^{-1}$ 归一后，除数截断和除以 $(\log D)^2$ 的极限是一个正常数乘 $J_1-(4/7)J_2$，其中

$$
J_h=\int_{I_h}\int_1^{V/U}
F\!\left(\log\frac{t^2 h}{4\pi^2 Xs^2}\right)\frac{\sin t}{t}\,dt\,ds,\qquad
I_1=[1/64,1/(32X)],\quad I_2=[1/(32X),1/32].
$$

固定 $1<V/U\le2$ 时，$\sin t/t>0$ 且 $1/2<F<1$，故 $J_2/J_1\le4(X-1)/(2-X)<1/4$。原磨光系数的首次变号仍留下正的小除数主项。若同一互素条带的完整除数权要达到 $O(1/L_U)$，至少一列含大于 $D$ 的除数所产生的带符号和，必须抵消这个 $(\log D)^2$ 量级的项。这个相关和仍待估计。[两支主核与误差，Hughes–Young，命题 2.1 和式 (40)–(41)](https://arxiv.org/pdf/0709.2345v2#page=6) · [带相位密度推导与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246538413)

Waldschmidt 的对数线性型下界迫使入带分母满足 $\log q\gg_\lambda L_U/\log L_U$。据此把块权按二进尺度加到 $U/L_U^{174+3J}$ 即得所述节省。例如 $U=2^{20}$ 时，$1071/1013$ 在 $I\times I$ 内有 14 个公共倍数，两列总指标均超过 $1024$。同一尺度下，$U=2^{20}$、$2^{14}\le q<2^{15}$ 的条带含 492 枚既约比值，分子与分母均各有 492 个不同整数（`CERT`）。对 $J=1$，该高度块的带符号四次矩估计余下 $q>U/L_U^{177}$ 的相关和，仍需控制其中原磨光器系数的相消。[Waldschmidt，定理 1.1](https://doi.org/10.1017/S1446788700021443) · [整数复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246075767)

在同一原弧频率的四次矩中，约分比值的重复出现还可以整体控制（手工推导，`ARGUED`）。取 $a=1/\log U$、$\sigma=1/2+a$、$y=U^{1/4}$，按 Baluyot 原权写 $M(s)=\sum_j b_j j^{-s}$，并固定其截断指数余量。限制 Hughes–Young 两支中 $m,n\in I=[U/64,U/32)$，总指标为 $(A,B)=(hm,kn)$，其中 $h,k$ 来自 $M^2$。在 $|\lambda-\log(A/B)|\le1/U$ 的条带内，按《OMEGA 数学》§13.3 的既约分母公式写 $(A,B)=(gp,gq)$，其中 $g=\gcd(A,B)$。同一 $p/q$ 的所有倍数共用频差。对每个固定 $0<\delta<1$ 与 $J>0$，两支中 $q\le U^{1-\delta}$ 的逐项绝对窗质量在除以 $U$ 后均为 $O_{\lambda,\delta,J}((\log U)^{-J})$，对 $U\le V\le2U$ 一致。 [Baluyot，(1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [Hughes–Young，命题 2.1 与 (38)–(41)](https://arxiv.org/pdf/0709.2345#page=6) · [《OMEGA 数学》§13.3](https://github.com/the-omega-institute/trureturing-books/blob/23030afea595ec400b01411b89dea01d23639d21/books/omega-math/zh/ch13-computable-arithmetic-horizon.md#thm-ch13-reduced-den)

原权满足 $|b_j|\le1$。记 $d_k(N)$ 为有序 $k$ 因子分解数，利用两支核在 $I\times I$ 上的一致界，逐列卷积所得归一绝对权至多为 $C d_4(A)d_4(B)/\sqrt{AB}$。再对公共倍数 $g$ 求和，用 $d_4(pg)\le d_4(p)d_4(g)$、$d_4(g)^2\le d_{16}(g)$ 及 $g$ 的多项式上限，得到每个既约比值的绝对权为 $O_\eta((\log U)^{16}q^{-1+\eta})$。不同既约分数的非零交叉行列式给出间距下界，分母在 $[Q,2Q)$ 中的入带比值至多有 $O_\lambda(1+Q^2/U)$ 个。Waldschmidt 的下界又迫使 $\log q\gg_\lambda\log U/\log\log U$。取 $\eta=\delta/2$，按二进区间求和即得到任意对数节省。例如 $U=2^{20}$ 时，在 $q\le1024$ 的条带内唯一既约比值为 $1071/1013$，其在 $I\times I$ 内有 $14$ 个倍数，二列除数权总和为 $5768$（有理区间复算，`CERT`）。这 $14$ 对的总指标均超过 $1024$。四次矩的带符号条带估计于是可集中于 $q>U^{1-\delta}$，其移位除数相关仍待控制。 [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7245950527)

即使把乘积比值限制为既约分数，在实际磨光器的四次矩展开中仍有需要相消的异号贡献（手工推导，`ARGUED`）。令 $L=\log U$、$a=1/L$、$X=e^\lambda$，取 Hughes–Young 近似泛函方程的四个相等移位 $a$ 与 $G(z)=e^{z^2}$，沿用上述 Baluyot 原权。限制两支的 $m,n\in I=[U/64,U/32)$，把磨光器平方的指标记作 $h,k$，总指标为 $A=hm,B=kn$。在 $|\lambda-\log(A/B)|\le1/U$、$\gcd(A,B)=1$ 的条带内，两支各自仍有实部异号的两个区块。归一窗取 $U^{-1}\int_U^{3U/2}$。正块取 $B\in[U/64,U/48]$、$|A-XB|\le1/128$，此时只有 $(h,k)=(1,1)$。负块取 $B\in[U/33,2U/65]$、$|A-XB|\le1/128$ 且 $2\mid A$，此时只有 $(h,k)=(2,1)$。前者的磨光系数为 $1$，后者为 $2b_2<0$ 且 $|b_2|\gg1$。原 Mellin 核在这两个区块一致为正，$\cos((\lambda-\log(A/B))t)\ge\cos(3/2)>0$，故每格点的归一实部绝对值至少为常数乘 $d_2(A/h)d_2(B)/U$，其中 $d_2$ 是除数函数。[Baluyot，式 (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [Hughes–Young，命题 2.1 与式 (40)–(41)](https://arxiv.org/pdf/0709.2345#page=6)

$\gcd(A,B)=1$ 并不会压低这两个区块的除数总权。《OMEGA 数学》§13.3 的既约分母公式给出 $q=B/\gcd(A,B)$，单位行列式提供连分数网格的互素周期。对 $d\mid B,he\mid A$ 的格点，令 $J_U$ 为对应的 $B$ 区间。先用渐近分数网格计数，再用 Möbius 反演去掉公共因子。设 $\kappa=1/128$，小除数 $d,e\le K$ 的互素格点数有主项

$$
2\kappa |J_U|\sum_{g\ge1}
\frac{\mu(g)}{\operatorname{lcm}(d,g)\operatorname{lcm}(he,g)}.
$$

若 $\gcd(d,he)=1$，主项中的级数等于 $(dhe)^{-1}\prod_{p\mid dhe}(1-1/p)\prod_{p\nmid dhe}(1-1/p^2)$，否则为零。用实际 $X$ 的对数线性型下界，既约分母在条带内至少为 $\exp(c_\lambda L/\log L)$。结合不同既约分数的整数交叉积间距，可选 $K$ 使 $\log K\gg L/\log L$，且全部小除数计数的误差和为 $o(U)$。对主项求和给出两个区块各自的除数权下界 $\gg U(L/\log L)^2$。因此，即使在互素层（$q=B\ge U/64$，充分大时超出任何固定 $U/L^C$ 截断，$C>0$）中，两支的两个异号区块的归一实部绝对值各为 $\gg_\lambda(L/\log L)^2$。在 $U=2^{20}$ 的上述窄条带，两块互素格点分别为 $54,2$ 对，整数除数权为 $3364,36$（有理区间复算）。整个互素条带的带符号和仍需跨总指标的相消估计。[《OMEGA 数学》§13.3](https://github.com/the-omega-institute/trureturing-books/blob/802355fa8a55c45c768fb095fc7f9962a6c15603/books/omega-math/zh/ch13-computable-arithmetic-horizon.md#thm-ch13-reduced-den) · [Waldschmidt，定理 1.1](https://doi.org/10.1017/S1446788700021443) · [互素计数、解析权下界与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246224084)

在余带的互素层中，可以先把直接支和对偶支化成同一个核（手工推导，`ARGUED`）。固定实际双钟差 $\lambda$，设 $L=\log U$、$a=1/L$，沿用 Baluyot 原权，取 Hughes–Young 的四个相等移位 $a$ 和 $G(z)=e^{z^2}$。限制 $m,n\in[U/64,U/32)$。记 $A=hm,B=kn$，其中 $h,k$ 是磨光器平方的指标，只取 $\gcd(A,B)=1$ 且 $|\lambda-\log(A/B)|\le1/U$ 的项。令 $x=\log((t/2\pi)^2/(mn))$，在 $U\le t\le2U$ 上有 $3<x<7$。将两支的共同因子 $(t/2\pi)^{-2a}$ 抽出后，Stirling 近似使两支共享 Gaussian 累积分布核 $F(x)=\pi^{-1/2}\int_{-x/2}^\infty e^{-v^2}\,dv$。余下的两个指数因子是 $e^{ax}$ 和 $e^{-ax}$，所以相加得到 $2F(x)\cosh(ax)$，核误差为 $O(U^{-1})$。《OMEGA 数学》§8.1 的形式指数射流给出对应的偶阶系数，实数求值及余项在这里另作估计。[《OMEGA 数学》§8.1](https://github.com/the-omega-institute/trureturing-books/blob/4fa3aac7335d639b9cfe49982154925f972ca26b/books/omega-math/zh/ch08-dfinite-jets-and-cayley-unification.md#thm-ch08-dfinite-calculus-laws) · [Hughes–Young，命题 2.1 与式 (40)–(41)](https://arxiv.org/pdf/0709.2345#page=6)

在固定总指标尺度 $B\le CU$（$C\ge1/48$ 固定），把 $\cosh(ax)$ 截为 $1+(ax)^2/2$，可将误差控制到 $O_{\lambda,C}(1/L)$。这里先按 $U^{-1}\int_U^V$ 积分，合并给出同一 $(A,B)$ 的分解，再对每对总指标取绝对值求和，上界对 $U\le V\le2U$ 一致。此尺度下 $h,k$ 有界。固定 $h,k$ 后，每行、每列只有有界个近共振点。Cauchy–Schwarz 与除数平方和给出 $O_{\lambda,C}(L^3)$ 的归一绝对权，乘以余项 $O(L^{-4})$ 即得上界。若只取常数项 $1$，在 $V=3U/2$ 时绝对误差至少为常数乘 $(\log L)^{-2}$。取 $U/64\le B\le U/48$、$|A-e^\lambda B|\le1/128$，此处唯一分解是 $h=k=1$，实部相位为正。互素点的归一除数权至少为常数乘 $(L/\log L)^2$，而 $\cosh(ax)-1$ 一致至少为常数乘 $L^{-2}$。[互素区块计数](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246224084)

固定高度截面还可以直接检验全部分解相加后的符号。沿实际双钟差 $X=e^\lambda$ 的渐近分母取 $U=Q^2$，保留原相位、全部公因子、上述两支、$m,n\in I$ 和 $1/U$ 频差带，取 $U/16\le B<U/8$。令 $H_Q(v)$ 为此截面在 $[U,vU]$ 的窗和除以 $U$。置 $s=B/U$、$z=A-XB$，并令 $I_{hk}=[1/16,1/8]\cap[k/64,k/32]\cap[h/(64X),h/(32X)]$。在《OMEGA 数学》§13.3 的单位行列式整数基中，$hd\mid A$ 和 $ke\mid B$ 定义指数为 $hkde$ 的子格。按最短向量分行，用二元型除数和平均计数误差，再把小除数与互补因子配对，得到以 $UL_U^2$ 归一的完整除数权密度 $ds\,dz/(hk)$。对两支共用的高斯核，在 $|z|\le Xs$ 内积分相位，得到 $2Xs\sin(t)/t$。于是对 $1\le v\le2$ 一致有（手工推导，`ARGUED`）

$$
\frac{H_Q(v)}{L_U^2}\longrightarrow
4e^{-2}\sqrt X\sum_{h=3}^{8}\sum_{k=3}^{7}\frac{c_hc_k}{hk}
\int_{I_{hk}}\int_1^v F\!\left(\log\frac{t^2hk}{4\pi^2Xs^2}\right)\frac{\sin t}{t}\,dt\,ds .
$$

这里 $t$ 为高度除以 $U$，$c_h=(\mu*\mu)(h)$ 来自原磨光器的固定指标极限。$c_3,\ldots,c_8$ 依次为 $-2,1,-2,4,-2,0$。用 $1057/1000<X<529/500$ 夹住各区间端点，正系数乘区间长之和大于 $3/50$，负系数绝对值乘区间长之和小于 $49/1000$。由于 $mn/U^2\le1/1024$，窗内 $F>19/20$。因此极限至少为 $(4e^{-2}\sqrt X/125)\int_1^v\sin(t)/t\,dt$，每个 $v>1$ 都严格为正。$Q=1013$ 时，有理枚举给出 $3509$ 个不同总指标对和 $6087$ 个几何允许的分解（`CERT`，含系数为零的分解）。评价全四次矩仍需控制更高截面、其余 $m,n$ 尺度及频差带外的贡献。[推导与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247723451)

去掉 $B\le CU$ 后，Baluyot 原权的指数衰减将全条带的归一绝对权控制在 $O_\lambda(U^{1/2}L^4)$。因此保留到 $2\lceil L/\log L\rceil$ 阶，核替换误差为 $O_\lambda(U^{-1/2}L^4)$。这一步把双支核的估计化成有限个取偶次幂的带符号算术和。整个互素条带的带符号近共振仍待估计。[Baluyot，式 (1.2.6)–(1.2.7)](https://hdl.handle.net/1802/32855) · [截断误差推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246377558)

把余带限制到 $B<U/32$ 的互素点，便可把相消问题定位到除数乘积的尺度。记 $X=e^\lambda$，这里 $1.057<X<1.058$，所以充分大的 $U$ 只允许 $k=1$ 和 $h=1,2$。将 $m$ 的除数 $d$ 与 $m/d$ 配对，$n$ 的除数也同样处理。每对 $d\mid m,\ e\mid n$、$d\le\sqrt m,\ e\le\sqrt n$ 因而记四次，另扣除平方指标的重复计数。在条带内固定任一列时，另一列只有有界个选择，所以平方指标的归一修正为 $O_\epsilon(U^{-1/2+\epsilon})$。

取 $U=Q^2$，其中 $Q$ 沿 $X$ 的渐近分母增长。对固定 $0<\kappa<1/2$，记 $S_{\le}$ 为 $de\le U^\kappa$ 的双支带相位贡献，保留上述四倍计数，取固定 $1<v=V/U\le2$。欧拉–沃利斯单位行列式让固定模数下的有理轨道成为等距网格。末尾的不足一周期只需数条带内的网格命中数，故每对模数的计数误差一致为 $O(\sqrt U)$。在这个高度子序列上，这个误差允许对 $de\le U^\kappa$ 的全部模数对求和，再用 Möbius 容斥取互素层。调和和 $\sum_{de\le U^\kappa}1/(de)$ 的首项为 $\kappa^2 L_U^2/2$。取 $s=B/U$，两支共同的 Mellin 主核为 $F(x)=\tfrac12\operatorname{erfc}(-x/2)$，条带相位积分给出 $\sin t/t$。于是 $S_{\le}/L_U^2$ 趋于 $2\kappa^2\mathcal C(v)>0$（手工推导，`ARGUED`），其中

$$
\begin{aligned}
\mathcal C(v)&=4e^{-2}\sqrt X
  \prod_p\frac{(p-1)^2(p^2+2p-1)}{p^4}
  \left(J_1(v)-\frac47J_2(v)\right),\\
J_h(v)&=\int_{\mathcal I_h}\int_1^v
 F\!\left(\log\frac{t^2h}{4\pi^2 Xs^2}\right)\frac{\sin t}{t}\,dt\,ds,\\
\mathcal I_1&=[1/64,1/(32X)],\qquad \mathcal I_2=[1/(32X),1/32].
\end{aligned}
$$

第二块的变号来自 $M^2$ 的系数 $B(2)\to-2$，而 $4/7$ 来自素数 $2$ 已固定在分子一列的密度修正。由 $1/2<F<1$ 及 $\sin t/t>0$ 得 $J_2/J_1\le4(X-1)/(2-X)<1/4$。因此若同一互素截面的完整归一和达到 $O(1/L_U)$，余下 $de>U^\kappa$ 的带符号贡献就必须在 $L_U^2$ 尺度上抵消这个严格正的主项。对 $Q=1013$、截断取 $\lfloor U^{1/4}\rfloor=31$，不含四倍系数的两块整数权分别为 $2539$ 和 $141$（`CERT`）。这把需要估计的除数相关推到了乘积接近平方根尺度的区域。全条带的相消与固定半径读数仍需进一步控制。[《OMEGA 数学》§13.3 的欧拉–沃利斯行列式](https://github.com/the-omega-institute/trureturing-books/blob/da6d71273c76ad16969810f4dc907a4c55af2105/books/omega-math/zh/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant) · [格点密度、双支核与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246712078)

在 $B<U/32$ 的互素截面，除数对的乘积给出了进一步划分带符号和的尺度。此处只可能有 $k=1$、$h=1,2$。取 $U=Q^2$，其中 $P/Q$ 是 $X=e^\lambda$ 的渐近分数。将 $m$ 和 $n$ 的除数分别与互补因子配对，于是 $d\le\sqrt m$、$e\le\sqrt n$ 的每一对计四次，另扣除平方指标的重复计数。按《OMEGA 数学》§13.3 的单位行列式，把格点排在整数差 $QA-PB$ 的各行。若两列的整除模数均含公因子 $g$，行数与每行等差数列的误差给出统一的 $O(1+Q/g)$ 盒计数余项。这个 $1/g$ 使互素容斥的累计误差只多出一个调和和。[《OMEGA 数学》§13.3 的欧拉–沃利斯行列式](https://github.com/the-omega-institute/trureturing-books/blob/a73eeb26b3a3725c796f85251f91682e829951f1/books/omega-math/zh/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant)

取 $T=\lfloor QL_U/(\log L_U)^2\rfloor$，保留 $de\le T$、原磨光器系数及两支的原相位。记 $S_{\le T}$ 为这部分在固定窗 $[U,vU]$ 上除以 $U$ 后的贡献，其中 $1<v\le2$。由行计数、除数矩控制的容斥尾及调和主项 $\tfrac12(\log T)^2$，得到（手工推导，`ARGUED`）

$$
\frac{S_{\le T}}{L_U^2}\longrightarrow
2e^{-2}\sqrt X\,\mathfrak S\bigl(J_1(v)-\tfrac47 J_2(v)\bigr)>0,\qquad
\mathfrak S=\prod_p\frac{(p-1)^2(p^2+2p-1)}{p^4}.
$$

这里令 $s=B/U$，$J_h$ 是双支的 Gaussian Mellin 主核 $\tfrac12\operatorname{erfc}(-\tfrac12\log(t^2h/(4\pi^2 Xs^2)))$ 乘条带相位因子 $\sin t/t$ 的积分。变量 $t$ 从 $1$ 到 $v$，$s$ 在两块中分别取 $[1/64,1/(32X)]$ 与 $[1/(32X),1/32]$。第二块的负号来自 $B(2)\to-2$，$4/7$ 来自分子列模 $2$ 的互素密度修正。两块长度及核的上下界给出 $J_2/J_1<1/4$。因此若完整互素截面的归一和为 $o(L_U^2)$，则 $de>T$ 的余项必须在 $L_U^2$ 尺度上抵消这个正主项。对 $Q=1013$，仅取 $Q<de\le2Q$ 时两块的单位除数对数为 $267$、$13$（`CERT`）。这个截面以外的四次矩和固定半径读数还需要各自的估计。[行计数、原权与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7246855322)

在 $a=1/L_U$，令 $M$ 为长度参数 $U^{1/4}$ 的 Baluyot 磨光器，$Z(t)=\zeta(1/2+a+it)M(1/2+a+it)$。用 $Z$ 估计一次偏移矩时，需要从同频均方过渡到同频对数模。即使振幅始终远离零，取对数也可产生新的同频项（手工推导，`ARGUED`）。取 $\lambda=\theta_{804}-\theta_{724}$，令周期模型的模平方为 $H_K(t)=1-g(\lambda t)$，其中 $g(\phi)=(\cos 2\phi+\cos((2K+1)\phi))/8$，$K\ge1$ 为固定整数。两条谐波是《OMEGA 数学》§5.4 的切比雪夫读数 $T_j(\cos\phi)$。模平方在 $[3/4,5/4]$ 内，周期平均为 $1$。从频率 $2$ 和 $2K+1$ 合成基频至少要 $K+1$ 个因子，所以 $H_K^j$ 在前 $K$ 个正整数幂上都没有同频项。对数级数则从 $g^{K+1}$ 起产生同频项。各阶对应的傅里叶系数同号，所以 $\tfrac12(\log H_K-H_K+1)$ 的硬窗积分乘上 $e^{i\lambda t}$ 后，在 $[U,2U]$ 上有非零的 $U$ 阶主项。[《OMEGA 数学》§5.4 的切比雪夫闭式](https://github.com/the-omega-institute/trureturing-books/blob/bf8b92778338ee67bd16929fecca9a70090cd4c9/books/omega-math/zh/ch05-rational-cayley-rotations.md#thm-ch05-chebyshev-heap-recurrence) · [周期构造与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244028521)

对实际 $Z$，孤立零点的对数奇性可积。把 $\log|Z|$ 的下限抬到 $\log(1/2)$，原积分减去截平后的积分恰为

$$
-\int_0^\infty\left(\int_U^V e^{i\lambda t}\mathbf1_{\{|Z(t)|<e^{-s}/2\}}\,dt\right)ds .
$$

内层是小值集合的相位读数。若它对 $U\le V\le2U$ 一致满足 $O((U/L_U)(1+s)^{-1-\eta})$，其中 $\eta>0$ 固定，则这一项为 $O(U/L_U)$。周期模型表明小值项即使为零，截平后的对数线性化余差也需要独立估计。要读回上式的一次偏移矩，还要控制磨光器自身的同频对数模。[下尾公式与截平项的充分条件](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7244028521)

小既约分母的截除仍会保留公因子很小的倍数。固定公因子恰为 $2$，保留 $B<U/32$，沿 $X=e^\lambda$ 的渐近分母 $Q$ 取 $U=Q^2$。在前述 $m,n\in[U/64,U/32)$ 的频差条带中，只有 $k=1$、$h=1,2$。令 $(A,B)=2(A_0,B_0)$。频差沿用既约比值，而归一化面积缩小为四分之一。用《OMEGA 数学》§13.3 的欧拉–沃利斯行列式把 $(A_0,B_0)$ 写入相邻渐近向量的整数基，可同时保留互素条件与整除同余。两块的小除数格分别对应 $(m,n)=(2A_0,2B_0)$ 和 $(A_0,2B_0)$。按格的最短向量平均计数误差后，可以保留完整除数权（手工推导，`ARGUED`）。 [《OMEGA 数学》§13.3](https://github.com/the-omega-institute/trureturing-books/blob/cc7adb06b/books/omega-math/zh/ch13-computable-arithmetic-horizon.md#thm-ch13-cf-convergent-determinant) · [格计数与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247319635)

以 $\mathfrak S=\prod_p(1-1/p)^2(1+2/p-1/p^2)$ 记互素除数密度。在既约坐标中，奇素数的因子相同，素数 $2$ 只允许两列估值的最小值为零。将相应除数权按这两列估值求和，正、负两块的 $2$ 进因子分别是互素基准的 $20/7$ 与 $12/7$ 倍。乘面积因子后，原坐标 $(s,z)=(B/U,A-XB)$ 中以 $U L_U^2$ 归一的密度分别为 $5\mathfrak S/7$ 与 $3\mathfrak S/7$。例如 $Q=1013$ 时两块分别有 $105$、$17$ 对，整数除数权和分别为 $15592$、$1504$（有理区间复算，`CERT`）。 [局部密度与整数复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247319635)

令 $I_1=[1/64,1/(32X)]$、$I_2=[1/(32X),1/32]$，记 $J_h$ 为共同核 $F(\log(t^2 h/(4\pi^2Xs^2)))$ 乘 $\sin(t)/t$ 后在 $s\in I_h$、无量纲时间 $1\le t\le3/2$ 上的积分。这里 $\sin(t)/t$ 来自对称带 $|z|\le Xs$ 上的原相位积分。用 $B(1)=1$ 和 $B(2)\to-2$ 加权，双支窗和除以 $U$ 后的主项为

$$
4e^{-2}\sqrt X\,\mathfrak S\left(\frac57 J_1-\frac67 J_2\right)L_U^2,
$$

余项为 $o(L_U^2)$。实际双钟差给出 $|I_2|/|I_1|<1/8$，而 $1/2<F<1$，所以 $J_2/J_1<1/4$，主项严格为正。完整条带仍涉及其余公因子及 $B\ge U/32$ 的带符号贡献。 [固定窗推导](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7247319635)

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

对于实际零点，实部权重可给出高度平均的端点公式。逐频率的误差和锐阈值模型的推导见[零点实部权重与频率相位抵消](ch03-s02-real-part-weights-and-phase-cancellation.md)。

## 3.3 周期相位亏损、兰道窗转移与高斯碰撞极限 $1/\sqrt{\pi}$ {#sec-ou-3-3}

现在把倒高度时间区、周期相位区与对数时间区三段无缝焊在一起！在 `trureturing@dev` 中，下面这条三位一体的冻结定理首先在倒对数时间段 $16\pi/T \le |t| \le b/\log T$ 用相反相位弧证明 $1/(4096\log T)$ 的一致亏损，再在接收一致兰道零点和包络的前提下把亏损推进至 $b/\log T \le |t| \le \log T$（常数跃升为 $1/(32\log T)$），最终锁定调和加权实际 $\zeta$ 零点谱的**高斯硬碰撞极限 $1/\sqrt{\pi}$**：

::: {.theorem #thm-ou-ch03-harmonic-collision-limit title="周期相位亏损、兰道对数窗转移与调和零点高斯碰撞极限" lean="D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHPeriodicPhaseCoverage.harmonic_periodic_phase_deficit D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHLandauWindowTransfer.harmonic_landau_window_deficit D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHLogarithmicCollisionLimit.harmonic_zeta_collision_limit"}
用 [@thm-ou-ch03-imported-rh] 提供所需的临界线结论，沿用 [@thm-ou-ch03-harmonic-pair-ratio] 中的 $a_\gamma, W(T), w_\gamma, P_2(T)$ 与 $Z_T(t)$。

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

值得一提的是上下游之间的完整衔接（`ARGUED`）：在 `trureturing@dev` 中，[@thm-ou-ch03-landau-vertical] 的左右竖边界结合上边对数平方界已经推出含端点的一致的兰道零点包络（`actual_cutoff_landau_envelope`），从而满足 [@thm-ou-ch03-harmonic-collision-limit] 第 2、3 款所需的兰道前提；其中 [@thm-ou-ch03-imported-rh] 直接给出 `RiemannHypothesis`。至此，从零点分布到全局调和碰撞极限的纯数论主干已完全打通。

## 3.4 有限候选零点窗：第 $11431$ 枚的中点隔离与第 $8236$ / $8359$ 枚的三窗筛选 {#sec-ou-3-4}

现在把视角从 $T \to \infty$ 的全局渐近切回十九点贝伦德球壳实际读取的**具体有限零点窗口**。以从 $2$ 到 $23$ 的九个素数构造有限狄利克雷和，用显式余项认证 Hardy 函数 $Z$ 在临界线上的 $36$ 个互不相交的变号区间，再与全临界带的总重数 $N(116)=36$ 核对，便能定位前 $36$ 枚正零点，并确定它们都是单零点。将第 $35$ 和第 $36$ 枚的高度区间分别作为参考与目标，固定十三塔模型在每个反馈强度 $t\in[0,1]$ 下都有三支规范耦合的共同交点，而磁端另取绕数 $h=75$ 时，目标相位的一至四倍角对应的完整 Wilson 核均可逆，重叠指数依次为 $(3,3,0,1)$。 [零点区间与模型读数的区间证书（`CERT`）](https://github.com/the-omega-institute/trureturing-experiments/blob/f7d01c2b03a298d9daf33bd9b6ab6600b0e01149/experiments/ch39-omega-research/replay/ch39-first36-nine-primes-to-wilson.md) 全书后续卷目中反复出现两组最具代表性的零点地标——**第 $11431$ 枚周围的十九零点局部窗**，以及**第 $8236$ / $8359$ 枚首次通过三物理窗口的零点**。让我们用严格区间算术（`CERT`）看清它们为何脱颖而出，以及各自的准确边界。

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

   **把局部排名变成全谱选点（`ARGUED / CERT`）。** 取经典 RH（[@thm-ou-ch03-imported-rh]）为输入，每个 $\rho_n=1/2+i\gamma_n$ 按重数排列，在实时间 $u$ 上给出单位相位 $e^{u(\rho_n-1/2)}$。左右两相位的乘积除以中心相位的平方，频差正是 $\gamma_{n-i}+\gamma_{n+j}-2\gamma_n$。对每个 $n\ge10$，把取最小值的邻点限制在 $1\le i,j\le K$，用 $B_n$ 表示这个最小偏差或它除以十九窗的平均间距（跨度为零时约定归一偏差为零）。令 $A_n=B_n+\lambda\log(n/10)$。对 $K=5,6,7,8$，每个 $\lambda\in[3\times10^{-6},2\times10^{-5}]$ 都使第 $11431$ 枚成为 $A_n$ 的全谱唯一极小点，两种偏差均成立。有限比较到 $n=25000$，其余编号由 $A_n-A_{11431}\ge\lambda\log(n/11431)-B_{11431}$ 控制。开放第九邻点后，第 $5041$ 枚的两种偏差都更小，编号也更小，因而对任意正 $\lambda$ 都胜过第 $11431$ 枚。[九种半径的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4067#issuecomment-7263959986)

   也可保留全部九邻域配对，改为在每对的绝对频差（或归一频差）上加 $\lambda\log(n/10)+\eta(i+j)$。在 $\lambda\in[9,11]\times10^{-6}$、$\eta\in[1.3,1.5]\times10^{-6}$ 的整个矩形里，第 $11431$ 枚和邻点对 $(4,5)$ 共同成为唯一极小态。第 $5041$ 枚的竞争配对要用第八和第九邻点，多付了八份邻距代价。[有限邻距代价的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4077#issuecomment-7264155714)

   若按 $p_n\propto e^{-\beta A_n}$ 对每个中心编号取一次计数，$\beta$ 以 $A_n$ 的倒数单位计，$\lambda\in[8\times10^{-6},1.2\times10^{-5}]$ 且 $\beta\ge4\times10^6$ 时，$K=5,6,7,8$ 的第 $11431$ 枚中心概率均超过 $0.9999737$，$K=9$ 时则小于 $1.725\times10^{-13}$。概率界把有限竞争权和以 $n^{-\beta\lambda}$ 控制的无穷尾相加。这里的概率针对中心，窗内各零点的权另给。相互作用半径、正代价和逆温度仍需由物理作用确定。[有温选点的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/4067#issuecomment-7264029567)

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

   费耶尔窗比较四阶总读数与阈值。若单独读取这组配对的相位差，由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，归一化零点指数 $e^{t(\rho-1/2)}$ 化为单位相位 $e^{it\gamma}$。比较两侧相位的乘积与中心相位的平方。真中点的相位差恒为零，近中点的相位差则以频差 $\Delta$ 转动（取两个共轭方向之一）。用总和为一的非负权重平均，真中点的响应恒为一。在 $t=\pm\pi/(2\Delta)$ 各取一半权重，两相位恰好相反，近中点响应为零。对整数 $m\ge1$，若要求响应及其前 $m-1$ 阶频差导数同时为零，最小实数采样半径为 $m\pi/(2\Delta)$。该界约束这个频差的滤波响应，物理应用另需给出实现这些时刻与权重的测量模型。[附录 A.12 的书面推导与区间复算](appendix-a.md#sec-ou-appa-midpoint-cancellation)

   把仅保留占据对角与孤立中点配对的积分记为 $J_\eta(T)$。在 $\eta=10^{-3}$ 时，它的首次严格过阈整数半径为 $111526$。将带宽增至 $10^{-3}+10^{-9}$ 的过程中，完整读数在 $T=111520$ 处恰有一次越过 $B$，临界带宽 $\eta_*$ 落在 $(0.0010000006020,0.0010000006021)$。在此区间内，完整读数的首次严格过阈整数半径在 $\eta\le\eta_*$ 时为 $111521$，在 $\eta>\eta_*$ 时降为 $111520$，而 $J_\eta$ 始终首次过阈于 $111526$。[增大带宽的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/1996#issuecomment-7239325689)

   从 $10^{-3}$ 减小带宽至 $0.000999990$ 时，$J_\eta(111526)$ 先降至 $B$，其临界带宽为 $\eta_J\in(0.000999994536,0.000999994537)$。完整读数 $I_\eta(111521)$ 随后在 $\eta_I\in(0.000999990430,0.000999990431)$ 降至 $B$。在这个区间内，$J_\eta$ 的首次严格过阈整数半径在 $\eta\le\eta_J$ 时升至 $111527$，$I_\eta$ 的则在 $\eta\le\eta_I$ 时升至 $111522$。两次切换之间（$\eta_I<\eta\le\eta_J$），两个首过半径相差六个单位。增减带宽的两个区间都处于整线孤立碰撞带内。球算术利用 $F_T'(a)=\operatorname{Si}(aT)$ 围住相邻整数半径读数的带宽导数，并核验临界带宽两端的余量符号。[减小带宽的区间证书与复算脚本](https://github.com/the-omega-institute/trureturing-books/issues/1996#issuecomment-7240859714) 局部调和权与提高阈值的复算见[附录 C.5](appendix-c.md#sec-ou-appc-harmonic-switches)。

   阈值偏移与带宽切换的区间证书见[附录 A.12](appendix-a.md#sec-ou-appa-phase-window-thresholds)。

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

全谱泊松核把中心与宽度变成抽取零点的概率。[附录 C.7 泊松制备与时钟读数](ch03-s04-poisson-preparations-and-clock-readouts.md)给出其归一化，并比较单中心与多中心的夸克味和时钟检验。

<a id="sec-ou-3-4-next-window"></a>

### 3.4.2 第 $8236$ 枚与第 $8359$ 枚如何跨入三物理窗口筛选

把单窗统计升级为[第二卷](ch04-gauge-crossings-and-monotone-barriers.md)–[第四卷](ch10-regge-gravity-and-spin2.md)共同使用的**三物理窗口筛选**——同时要求（i）五种规范荷各留恰好三个轻模、（ii）两圈尖阈值强耦合落入 $0.117 < \alpha_s(M_Z) < 0.119$、（iii）四层一圈曲率比相对目标误差低于 $0.2\%$——逐枚编号穷举揭示出另一幕极具戏剧性的图景（`CERT / MODEL`，复算脚本 [`ch39-first-three-mode-observables.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-first-three-mode-observables.py) 与 [`ch39-neutral-site-variance-gap.py`](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-neutral-site-variance-gap.py)）：

| 轻重谱分界方案 | 穷举范围 | 五荷各三轻模数 | 强耦合合格数 | 曲率合格数 | 首次三窗全通零点 | 首枚实测读数（$\alpha_s$ / 曲率比） |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| 常数分界 $9$ | $\#1\text{–}\#8192$ | $67$ | $22$ | $2$（$\#6514, \#8035$） | 无（$0$ 枚） | — |
| 常数分界 $9$ | $\#1\text{–}\#8359$ | $69$ | $23$ | $3$ | **$\#8359$**（$\gamma \approx 8462.07$） | $(0.1184112, 0.1184213)$ / $0.99935102$ |
| 站点方差最小割 $T = 9 + (1 - \delta)^2$ | $\#1\text{–}\#8359$ | — | — | — | **$\#8236$**（$\gamma \approx 8354.92$） | $(0.1183058, 0.1183120)$ / $1.00093826$ |

在常数分界 $9$ 下，前 $8192$ 枚零点中强耦合窗与曲率窗的交集完全为空，第 **$8359$** 枚才首次同时通过三项检验。把先前校准的味张量移到这一枚，留出检验读出的 $|V_{ub}| \approx 0.00287268$，比参考值低 $23.026\%$。**站点方差最小割分界** $T = 9 + (1-\delta)^2$ 取全壳非平凡二分的最小跨界边权平方和。第 **$8236$** 枚的荷六第三个按序排列的两步质量落在 $(9.2060725,9.2060740)$，介于 $9$ 与 $T$ 之间，第三个单步本征值约为 $8.6634$，因而在 $T$ 下率先过关。两种分界合计在前 $8359$ 枚中只得到这两枚三窗命中。更高处的第 $148341$ 枚在分界 $9$ 时荷六仅留两模，在 $T$ 下则通过全部三窗。

只读一个谱窗比特，能把第 $8236$ 枚辨认到什么程度？记五种规范荷中第三小两步质量的最大值为 $a$，第四小两步质量的最小值为 $b$。质量严格小于实际分界 $x$ 才算轻模，因此比特恰在 $a<x\le b$ 时为 $1$。取标称双钟相位，在每枚零点的所有查询中固定三根辐条的共同软化量 $\delta\in[0,10^{-8}]$。第 $8236$ 枚和十个边长为 $0.00076$ 弧度的互不相交的相位方格均满足区间界 $8.94<a<9.206079$、$10.46<b<10.72$。每次分界误差的绝对值至多为 $0.13441$ 时，依次输入 $8.60$ 和 $9.34049$ 总是得到 $(0,1)$。将[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)用于下引的朗道界，按高度截断并计入重数，落在这些方格内的正零点占比趋于 $10(0.00038)^2/\pi^2>1.46\times10^{-7}$。[相位和的朗道界](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope)

即使根据前几次的比特来选下一次输入，同一误差规则也能使这些零点给出完全相同的读数。输入分界 $C$ 时，记 $L=C-0.13441$、$U=C+0.13441$。若 $U\le9.206079$，实际取 $L$；若 $L>10.46$，实际取 $U$。两种情形下各枚零点都返回 $0$。其余情形取 $\min(U,10.46)$，则都返回 $1$。例如输入 $10.59441$ 时，实际取 $10.46$，第 $8236$ 枚和方格内的零点就全都通过。只靠这一比特反复查询，无法保证辨出第 $8236$ 枚。若要比较完整的三窗筛选，还须在实际分界下核对强耦合与曲率窗的读数。[相位方格、区间复算与密度论证](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7267306575) 若已给定三窗名录，另读荷一谱的均值、中心均方根及单位辐条参考均值，可在共用仿射标定下筛出第 $8236$ 枚。 [高度上界与首次同报告的误差](ch13-winding-ladder-and-joint-vacuum.md#ou-charge-one-affine-shell-reference)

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

   在 $\delta=0$ 时，恰在 $1+A+B-3AB\ge0$ 才存在零命中测度。边长为 $2/3$ 的正方形在零误差时的最小命中质量为 $1/12$，误差增至 $\delta=1/11$ 时首次降为零。对匹配[第十三章](ch13-winding-ladder-and-joint-vacuum.md)两条密度上界 $\mathcal A=0.000229124$ 与 $0.00012050834$ 的等面积对照矩形 $(1/64,64\mathcal A)$，$H_{\min}$ 分别被夹在 $[68, 198]$ 与 $[129, 281]$。 锐性的推导见[附录 C.4](appendix-c.md#sec-ou-appc-first-band-rectangle)。 [等权样本的精确界](appendix-c.md#sec-ou-appc-first-band-samples)。

2. **稀疏替换障碍（`ARGUED`）**：在任意有限加权系综中保持权重不变、仅替换总权重为 $\eta$ 的指标子集，对一切有界复检验 $|f| \le 1$——从而同时对一切带宽上的全部傅里叶模式——改变量不超过 $2\eta$（对 $0 \le f \le 1$ 不超过 $\eta$），对一切有界 $r$ 样本核（含费耶尔配对与四阶碰撞核）改变量不超过 $2[1 - (1 - \eta)^r]$。因此，只要 $H \ge H_{\min}$ 且 $\epsilon_H$ 足够小，全局无权傅里叶界即可认证指定几何窗口的聚合密度，但绝无法分辨总权 $\eta \ll 1$ 的稀疏单点替换。
3. **奥德利兹科（Odlyzko）傅里叶包络、二进外覆盖与高段三窗见证 $\#10^{12}+4576$（`CERT / MODEL`）**：在奥德利兹科前 $10{,}000$ 枚零点与 $10^{12}$ 之后的 $10{,}000$ 枚零点区块上，独立区间算术给出 $\epsilon_4 \in (0.0023347, 0.0023348)$、$\epsilon_8 \in (0.0498350, 0.0498352)$（低段）以及 $\epsilon_4 \in (0.0099501, 0.0099504)$、$\epsilon_8 \in (0.0148891, 0.0148895)$（高段）。将第十三章已发布的角孔径条件与一致区间惯性结合，给出面积为 $13{,}681/134{,}217{,}728 < 0.000101932$（常数分界 $9$，孔径 $0.215915$）与 $63{,}347/536{,}870{,}912 < 0.000117993$（站点方差最小割，孔径 $0.256255$）的二进外覆盖（注意二者面积仅排序两套外包络，大小差由较窄的常数分界孔径主导）。将该覆盖与高段区块求交，唯一锁出一枚**新的高段三窗见证**——奥德利兹科编号 **$\#10^{12}+4576$**（$\gamma \approx 267{,}653{,}396{,}823.5718604654$，已由哈代 $Z$ 函数在两处源端点独立验证变号）：

   | 具名零点 | 两圈 $\alpha_s(M_Z)$ 区间包络 | 四层曲率比区间包络 | 荷六第 3 按序两步质量 | 通过的手征分界 |
   | :--- | :---: | :---: | :---: | :---: |
   | $\#8236$ | $(0.11830598,\; 0.11831182)$ | $(1.00093822,\; 1.00093829)$ | $(9.2060725,\; 9.2060740)$ | 站点方差最小割 |
   | $\#8359$ | $(0.11841329,\; 0.11841914)$ | $(0.99935099,\; 0.99935105)$ | $\approx 7.41601$ | 双分界均通过 |
   | **$\#10^{12}+4576$** | **$(0.11844299,\; 0.11844885)$** | **$(1.00111736,\; 1.00111749)$** | **$\approx 7.40112$** | **双分界均通过** |

   此处布劳威尔不动点定理在给定模型处方下认证每个展示区间盒内至少存在一处两圈交汇。

::: {.figure src="ch03-zero-window-landscape"}
**第 $11431$ 枚零点的中点隔离与三条谐波相位亏额时间窗。** 左栏展示扫描区间 $10{,}000\text{–}12{,}999$（中心两侧各取 $9$ 枚邻零点）内的相对中点偏差：第 $\#11431$ 枚（琥珀色基准 $1\times$）比次优中心 $\#11628$ 小约 $35.60\times$，下方两条进度条对照等权 Fejér 对角占比（$\eta = 0.01$ 时 $94.62\%$，青色）与孤立碰撞带自由重配的额外配对上限（$23.66\%$，紫色）。右栏在对数 $|t|$ 轴上示意 [@thm-ou-ch03-harmonic-pair-ratio] 与 [@thm-ou-ch03-harmonic-collision-limit] 中经 Lean 冻结的三条谐波相位亏额时间窗：倒高度短窗 $1/T \le |t| \le 1/L$（青色）、周期窗 $16\pi/T \le |t| \le b/\log T$（紫色）以及附加朗道界的长窗 $b/\log T \le |t| \le \log T$（青色，三个窗口均使用已证的临界线定理）。
:::

## 3.5 全局平均界与单零点选点之间的诚实缺口及卷一收束 {#sec-ou-3-5}

只看两只钟的平均读数，能认出是哪几枚黎曼零点吗？以第 $11431$ 枚零点的高度 $g_*=\gamma_{11431}$ 为起点，把高度 $g$ 写成两根指针的相位 $z=e^{i\tau_1(g-g_*)}$ 和 $w=e^{i\tau_2(g-g_*)}$。两钟取球壳的原生差频 $\tau_1=\theta_{724}-\theta_{244}$ 与 $\tau_2=\theta_{804}-\theta_{244}$，其中 $\cos\theta_j=1-j/1734$，$\theta_j\in(0,\pi)$。给编号 $11422$ 至 $11440$ 的十九枚实际零点任意严格为正、总和为一的谱权。混合矩 $m_{ab}$ 是 $z^aw^b$ 的加权平均。方形 $K$ 阶读数取所有满足 $|a|,|b|\le K$ 的整数对，保留每个矩的实部和虚部。[§1.2 的时钟差频](ch01-behrend-shell-and-frequencies.md#sec-ou-1-2)

- **精确读数。**（`ARGUED / CERT`）三阶时，可把全部质量移到任意给定高度以上的至多 $49$ 枚实际零点，重配正权，精确复现全部矩。取 [@thm-ou-ch03-imported-rh] 中的经典 RH 作为输入，得到 $e^{u(\rho-1/2)}=e^{iug}$。据此把兰道公式用于每个固定非零实频率（负频取共轭），相位和为 $O(T)$，而零点计数按 $T\log T$ 的量级增长。各非零频率的平均趋于零，于是由 Weyl 判据得到相位对等分布。若目标在三阶矩向量凸集的边界上，某个非零的非负三角多项式及其两个一阶偏导就要在十九个相位对上同时为零。区间证书排除了这种可能。目标在凸集内部，因而可用稠密的高零点相位对作凸组合来精确配平。四阶时，在所有非负概率测度中，读数唯一确定这十九个相位对及其质量。正 Gram 二次型给出多项式的平方范数。若平方范数为零，多项式就必须在正测度的支撑上消失。利用插值可使这些检验的共同零点恰为十九个相位对，并读出各点的质量。两钟频率比为无理数，这些相位对各自只对应一个高度。窗内及相邻编号的高度经区间验证严格递增，由此识别具名零点。[附录 C.1 的兰道公式](appendix-c.md#尖截断的陆道和) · [双钟论证与区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7262294809)
- 若仪器以绝对高度 $g=0$ 为唯一相位原点，只读 $\cos((a\tau_1+b\tau_2)g)$ 的谱平均，辨识门槛为六阶（`ARGUED / CERT`）。在这个原点下，共轭把高度 $g$ 送到 $-g$。五阶的 $60$ 个非常数实读数仍可由任意高处至多 $61$ 枚实际正零点精确复现。五阶候选支撑多项式在十九个相位对处的取值和一阶偏导均为零，留下四维系数空间。五个二阶读数在此空间上满足一条严格正系数的线性关系。由于多项式在每点取非负最小值，各二阶读数都非负，故全部为零，四个独立读数已足以迫使多项式恒为零。到了六阶，把相位测度与它的共轭像取平均，所得复矩恰为原来的余弦读数。格拉姆平方范数据此锁定 $38$ 个相位点，对应十九个正高度及其相反数。只考虑正高度时，每对仅余原来的正高度，原质量等于对称化后该点质量的两倍。[五阶的二阶导数证书](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7262453984) · [六阶的插值证书](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7262379487)

  若同一谱可在两个已知相位原点读数，设一个正频模态的复矩为 $X+iY$。原点平移 $t$ 后的实读数为 $X\cos(\lambda t)+Y\sin(\lambda t)$，其中 $\lambda$ 为该模态频率。只要正弦非零，就能用两次读数解出 $Y$。例如，对四阶的所有模态用同一个位移 $t=3\pi/(5\tau_1)$，若两次实读数逐项误差均至多 $\eta$，重建后的每个复矩误差模至多为 $16.818\eta$。[双原点读数与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7262420979)

- **有限精度。** 对任意有限阶数和正误差容限，都可在任意给定高度以上选十九枚互异的实际零点作替换，保留各自对应的原权重，使所有相位对读数同时落入容限。作为对照，单用 $\log 2$ 时钟，前十八个精确复矩也容许将质量全部移到任意高处。读到第十九个矩可固定各相位及其总权，而相差整数个周期 $2\pi/\log 2$ 的高度给出同一相位。[单钟论证与区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3981#issuecomment-7262214746) 若同时在同一制备上读取一道固定窗心的平滑高度均值，四阶双钟可对支撑在十九点窗的参考谱给出线性误差界。 [固定窗的稳定界](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings) 即使读数精确，有限组李系数在逐坐标取极限时仍可能[丢失第一矩](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-li-five-readings-first-moment)。

  **同一目录内的有限精度歧义（合成谱，`ARGUED / NUM`）。** 两种制备都只能在 $18,20,22,24,26,28,30$ 这七个已知高度赋权。令 $z_\gamma=(\rho_\gamma-1)/\rho_\gamma$，其中 $\rho_\gamma=1/2+i\gamma$。参考读数为 $m_j=\sum_\gamma p_\gamma z_\gamma^j$，$p_\gamma$ 取归一化调和权 $\propto\gamma/(\gamma^2+1/4)$。前三个精确复矩连同 $m_0=1$ 与 $m_{-j}=\overline{m_j}$ 给出从 $-3$ 到 $3$ 的七道方程。平移幂次得到可逆的 Vandermonde 系统，故目录内所有权重都固定，高度 $24$ 的参考权重约为 $0.139$。

  在子集 $S=\{18,20,22,26,30\}$ 上解 $\sum_{\gamma\in S}v_\gamma(1,z_\gamma,z_\gamma^2)=(1,m_1,m_2)$ 的五个实方程。有理数消元得到五个正权。高度 $24$ 的权重变为零，前两矩精确保留。前六个复矩的最大绝对差约为 $2.9281372839\times10^{-11}$，严格小于 $3\times10^{-11}$。两谱的等权混合给出同一个中点报告。若每道读数按复数模计的误差至多为 $1.5\times10^{-11}$，两谱均与之相容。各自真值构成的 Gram 矩阵 $(m_{b-a})_{0\le a,b\le6}$ 具有秩 $7$ 和 $5$，因为带权 Vandermonde 矩阵逐个计入正权相位。这里的秩是制备占用数，容限属于原始复矩。[有理消元与误差复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262679833)

  加入随高度变化的读数后，可以分别问窗口内共有多少质量、其中一枚零点至少占多少。若制备允许重新分配全谱正权，完整的固定带宽扫描加上任意预定的有限组复矩也可精确同读，而十九点窗的总质量不同。有限支撑参考则可由精确全扫描辨识。在允许高斯因子的配对整函数类中，另可移动零点并保持两处振幅和导数及核矩阵不变。[附录 H.2 的零点质量与核读数](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

- **固定层位的方位辨识。**（`ARGUED`）取三个临界线上的合成高度 $g=(1/2,1,3/2)$，每层重数为一。按 [@thm-ou-ch03-fejer-gap] 的凯莱映射，令 $x_j=(1+4g_j^2)^{-1}$，则轴向坐标为 $1-2x_j$，横向半径为 $4g_jx_j$。第二次转动可在各层独立改变单位相位 $u_j$，轴向坐标和由它们计算的配对 Li 型和均保持原值。在同一校准坐标系中对两条横轴分别施加增益 $x_j^k/(4g_j)$，再逐层求和，得到复读数 $M_k=\sum_j x_j^{k+1}u_j$。只读精确的 $M_0$ 时，后两层总权为 $3/10$，第一层权为 $1/2$，故 $|u_1-v_1|\le6/5$。后两层的相位弦都取长度 $2$，反向抵消第一层的相位弦，即达此界。

  加读 $M_1$ 后，组合 $10M_1-2M_0=\frac32u_1-\frac1{10}u_3$ 消去中间一层。若两组相位都与同一组报告相容，每道读数的误差模至多为 $\varepsilon$，则组合的真值之差至多为 $24\varepsilon$，故 $|u_1-v_1|\le 2/15+16\varepsilon$。对 $0\le\varepsilon\le1/75$，取 $s=(1/15+8\varepsilon,-2/3-25\varepsilon,1)$，两组相位分别取 $\sqrt{1-s_j^2}+is_j$ 与 $\sqrt{1-s_j^2}-is_j$。两道真值之差为 $-2i\varepsilon$ 和 $2i\varepsilon$，各取中点作为报告即可达到上界。最大弦距在精确读数下为 $2/15$，在 $\varepsilon=1/1000$ 时为 $56/375$。[推导与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7264336927)

- **物理选点（`OPEN`）。** 足够小的无权逐点傅里叶误差能约束指定窗口内的总密度（§3.4.3），总权为 $\eta$ 的稀疏替换对每个傅里叶模式的扰动不超过 $2\eta$。[@thm-ou-ch03-harmonic-pair-ratio]–[@thm-ou-ch03-harmonic-collision-limit] 控制的是截至 $T$ 的全局调和加权谱平均量。双钟的辨识从给定窗口的混合矩出发，方位算例从固定层位和已知横向增益出发。第 $11431$ 枚零点的中点孤立性仍依赖搜索区间与邻域宽度，第 $8236$、$8359$ 枚与 $\#10^{12}+4576$ 的模型命中仍依赖外部指定的场表、质量标尺与轻重分界。哪一种物理作用量能给出可观测的矩和动力学谱权，并选中单枚真空零点？

::: {.film src="zero-windows"}
**全局平均界已由 Lean 焊死，从平均走到单枚零点的选点仍是缺口（2 分 45 秒）。** 青色临界线 $\operatorname{Re} s = \frac{1}{2}$ 经 $(s-1)/s$ 卷成单位圆：琥珀色点留在圆上，品红色离线点（$\operatorname{Re} s = 0.85$）落入圆内，$|w|$ 读数为屏幕计算；绿色标签对应 [@thm-ou-ch03-fejer-gap] 的凯莱判据与费耶尔临界差额，下方的费耶尔核曲线 $|\sum_{j<6} e^{ij\theta}|^2 \ge 0$ 是屏幕计算的证明骨架示意。一串示意零点的调和加权相位箭头在 $t = 0$ 对齐成长度 $1$、随后散开；对数 $|t|$ 轴（位置示意）上的三段时间窗与配对矩比带着 [@thm-ou-ch03-harmonic-pair-ratio] 与 [@thm-ou-ch03-harmonic-collision-limit] 的绿色标签。兰道矩形的两条青色竖边对应无条件的 [@thm-ou-ch03-landau-vertical]，紫色虚线顶边表示由竖边与顶边合成包络只是论证；示意高斯曲线标出碰撞极限 $1/\sqrt{\pi} = 0.5641895835\ldots$。第 $11431$ 枚零点窗中的中点弧、$35.60\times$ 偏差条、$94.62\%$ 对角占比、$23.657017\%$ 额外配对上限与观察半径 $111521$ / $111532$ 均为球算术证书（青色 `NUM`），闭式 $4/(12+2\sqrt{6})$ 在屏幕上复算；第 $8359$ 与第 $8236$ 枚的三窗命中依赖紫色 `MODEL` 标出的选定输入；全局平均与单枚零点之间的红色断桥是开放问题。
:::

第一卷从十九点贝伦德球壳的整数结构、$22$ 个有理独立频率、射影三元流群和最小 $21$ 维有理 Gram 表示，走到四元数双钟的非交换逆谱唯一性、三探针全局单射、最优密度 $1/(2\pi)$ 的零点驱动标准模型哈尔积分和 $D=0$ 的有限威尔逊扩散检验。本章利用冻结定理 [@thm-ou-ch03-imported-rh]，汇集了 Lean 冻结的费耶尔临界差额、调和配对矩比、倒高度与周期相位亏损和全局高斯硬碰撞极限 $1/\sqrt{\pi}$，以及无条件的兰道竖边积分界。上述中点和模型命中有高精度区间复算，指定环面窗口则有瓦勒定量偏差界及收缩窗口渐近式。第二卷用十九点磁球壳检验标准模型的三支规范耦合能否交汇。一个尖阈值算例（`ARGUED / MODEL`）说明这项检验为何会用到三场质量的联合分布。取三个带标签、仅有超荷 $Y=1$ 的 Dirac 单态，记 $t=\log(\mu/M_Z)/(2\pi)$、$A_i=\alpha_i^{-1}$，采用 $SU(5)$ 超荷归一化、纯规范跑动和连续阈值匹配。符号 $s_i=+1$ 使该场在 $\tau$ 开启，$s_i=-1$ 则在 $\tau+h$ 开启，其中 $0<\tau<\tau+h<L$。取共同边界 $A_i(L)=U$，并要求一圈逆耦合沿途为正。在 $S^3$ 的归一化 Haar 测度上令 $f_i=2q_0q_i$、$F=f_1f_2f_3$，分别以 $1\pm F$ 加权，再给定 $q$ 独立抽取均值为 $f_i$ 的符号。坐标反号和阶乘矩 $\int F^2\,dH=64H(3,1,1,1)=1/336$ 给出配置权重 $(1\pm s_1s_2s_3/336)/8$，两组的单场及成对质量分布相同。记 $n$ 为早开启数、$N_n(t)$ 为已开启数，则一圈超荷逆耦合 $A_n$ 满足 $A_n(L)=U$ 和 $-A_n'=41/10+(4/5)N_n$。$A_n$ 对 $n$ 仿射，两组的 $n$ 均值同为 $3/2$，故平均一圈流相同。作一次两圈插入时，重解 $U,L$ 以固定两项平均低能电弱输入，得到投影 $w=(23,-81,58)/58$，它与边界和能标的变化方向 $(1,1,1)$、$(13/2,-19/6,-7)$ 正交。只有超荷列依赖 $n$，将该列 $(199/50+(36/25)N_n,9/10,11/10)$ 与 $w$ 点乘，再除以 $A_n$ 积分，利用一圈斜率得 $R_n=(207/290)\log(A_n(0)/U)-(873/580)\int_0^L dt/A_n(t)$。两项对 $n$ 的三阶导数均非负，且因 $A_n(0)=A_0(0)+(4/5)nh$，对数项严格为正。将三阶导数在三个单位步长上积分，得到 $K=(R_3-3R_2+3R_1-R_0)/8>0$，固定 $U,L,\tau$ 时其量级为 $h^3$。因此正号制备的逆强耦合插入系数比负号制备大 $K/168$。要用这一读数选取实际零点，还须从球壳作用量推出活跃阈值的联合权重与绝对质量尺度。[Omega Math §11.2](https://github.com/the-omega-institute/trureturing-books/blob/ec5f685f69629a304ed9d53a95816fe56cfade7c/books/omega-math/zh/ch11-pi-free-haar-integration.md#L71)[附录 C.3](appendix-c.md#sec-ou-appc-shrinking-windows) · [第四章 磁球壳质量算子、三力交汇阈值与单调质量障碍](ch04-gauge-crossings-and-monotone-barriers.md)
