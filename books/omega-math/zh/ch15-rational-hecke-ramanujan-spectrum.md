# 第十五章 无复数赫克—拉马努金有理半正定判据与模方 5 谱隙 {#第十五章-无复数赫克拉马努金有理正定判据与模方-5-谱隙}

[第十四章](ch14-adelic-closure-and-hurwitz-primes.md)为模 $4$ 余 $1$ 的奇素数 $p$ 选出一组规范的、共轭配对的模方 $p$ 素旋子。在 $p=5$ 时，从 $S_5$ 的三对共轭旋子中各取一枚，所得三个有理旋转自由生成 $F_3$，另三枚给出各自的逆旋转。自由生成保证既约词永不碰撞。要衡量取平均之后三维球面上的函数混合有多快，还得考察球面赫克算子的谱。

把拉马努金界平方，便得到一条有理半正定判据。对实本征值，有限托普利茨判据又把它接到单位圆上。回到规范的 $S_5$，零公理定理给出 $\chi_1$ 的逐点本征值 $-2/5$ 和裕度 $496/25$、所有整数自旋的标量特征标递推，以及对称幂次数 $1$ 至 $4$ 的精确矩阵数据。本章把特征标递推接到谐波算子的迹上，再逐层核验六个整数自旋壳，最后转向有限双分图 $X^{5,13}$。

## 15.1 球面赫克算子与无复数有理拉马努金半正定判据

沿用[第十章](ch10-peter-weyl-rational-spin-shells.md)和[第十一章](ch11-pi-free-haar-integration.md)，在实单位三维球面 $S^3$ 上取归一化哈尔测度。有理系数多项式的限制构成各次谐波壳层 $\mathcal H_j(\mathbb Q)$ 的代数直和，其中次数为 $2j$。阶乘哈尔公式给出有理内积。$j=0$ 的壳层由常值函数组成。正次数壳层的函数均值为零，其实线性张成在 $L^2(S^3)$ 的零均值子空间中稠密。偶次数可沿 $q\sim -q$ 下降到射影空间。奇次数能区分两种提升，例如一次坐标 $w$。

::: {.definition #def-ch15-spherical-hecke-psd title="一般奇素数球面赫克算子与有理拉马努金半正定二次型"}
设 $p$ 为奇素数，从 $p+1$ 个赫维茨左单位相伴类中各取一枚模方 $p$ 的代表元，组成集合 $A$。对 $p\equiv1\pmod4$ 的规范构造，取 [@def-ch14-hurwitz-prime-spinors] 的 $A=S_p$。作用在**单位**三维球面上时，用单位四元数 $s_\pi=\pi/\sqrt p$ 定义和算子与平均算子：

$$
(\widehat T_p f)(q):=\sum_{\pi\in A}f(qs_\pi),\qquad T_p:=\frac{\widehat T_p}{p+1}.
$$

取总质量为 $1$ 的哈尔测度。在限制到球面上的非零阶有理调和多项式的有限和上，**有理拉马努金判据**要求对每个这样的 $f$ 均有 $Q_p(f)\ge0$，其中

$$
Q_p(f):=4p\,\langle f,f\rangle_{\mathrm{Haar}}-\langle\widehat T_p f,\widehat T_p f\rangle_{\mathrm{Haar}}.
$$

在次数 $d=2j$ 的齐次壳层上，未缩放的代换 $q\mapsto q\pi$ 保持系数有理。球面代换使这一和式乘上 $p^{-d/2}$，平方范数中只留下有理因子 $p^{-d}$。不同次数的壳层仍正交，因此对有限和也有 $Q_p(f)\in\mathbb Q$。
:::

右平移保持哈尔测度与各次调和壳层。代入常值 $1$ 得 $Q_p(1)=-(p-1)^2$，故须在零均值正交补上检验。判据等价于该补空间上的算子范数界 $\|\widehat T_p\|\le2\sqrt p$。有理调和多项式在每一次数上张成实调和空间，其有限和在实零均值 $L^2$ 空间中稠密。若 $A=\overline A$，则 $s_\pi^{-1}=s_{\overline\pi}$ 保证 $\widehat T_p$ 自伴，此时判据等价于每个非常值壳层上的本征值满足 $\widehat\lambda^2\le4p$。换成平均算子的本征值 $\lambda=\widehat\lambda/(p+1)$，一次平均后的能量比至多为 $4p/(p+1)^2$。在 $p=5$ 处即 $9\lambda^2\le5$，能量比至多为 $5/9$。偶次壳层下降到 $\mathrm{SO}(3)$。奇次壳层还要保留单位四元数提升的符号。

剥离常值之后，仍须证明不等式。取 $p=3$，令四枚代表元为 $\pi_{s,t}=(3,1,s,t)/2$，其中 $s,t\in\{1,-1\}$。各元模方皆为 $3$。对两个不同的符号组合，$\pi_{s',t'}\pi_{s,t}^{-1}$ 的实部在恰有一个符号不同时为 $5/6$，两个都不同时为 $2/3$。赫维茨单位的实部只能取 $\{0,\pm1/2,\pm1\}$，所以这四枚代表元分属四个不同的左相伴类。此集没有共轭配对。在零均值的一次谐波 $f(w,x,y,z)=w$ 上，四次归一化右平移之和是 $(6w-2x)/\sqrt3$。哈尔测度下各坐标平方的积分为 $1/4$，且 $\langle w,x\rangle_{\mathrm{Haar}}=0$，故

$$
Q_3(f)=12\cdot\frac14-\frac{6^2+2^2}{3\cdot4}=-\frac13.
$$

## 15.2 单位圆托普利茨半正定等价与临界谱的认识论边界 {#152-单位圆托普利茨正定等价与临界谱的认识论边界}

为什么一个形如 $4p - \widehat{\lambda}^2 \ge 0$ 的二次型半正定不等式，在现代数论中与“谱参数精确落于临界线／单位圆之上”息息相关？所钉 `trureturing` 冻结库中的**有限幂和托普利茨单位圆判据**以绝对精确的充要条件揭示了这层底层同构（这条声明建立在 Mathlib 上，冻结记录没有公理测量，以 `propext`、`Classical.choice` 和 `Quot.sound` 三条标准公理为许可上界）：

::: {.theorem #thm-ch15-toeplitz-circle title="有限幂和托普利茨矩阵半正定与单位圆定位等价定理" lean="D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one"}
设 $u : \operatorname{Fin} m \to \mathbb{C}$ 为一组有限个非零复数（对一切 $j$ 有 $u_j \neq 0$），且带重数地在单位圆反演 $z \mapsto (\bar{z})^{-1}$ 下闭合：存在置换 $\sigma \in S_m$ 使对一切 $j$ 满足 $u_{\sigma(j)} = (\overline{u_j})^{-1}$。对每个整数 $k \in \mathbb{Z}$ 定义幂和 $p_k := \sum_{j} u_j^k$，并记 $(N + 1) \times (N + 1)$ 托普利茨矩阵 $T_N(u) := [p_{a - b}]_{0 \le a, b \le N}$。则对任意满足 $N + 1 \ge |\{u_j : j \in \operatorname{Fin} m\}|$（即矩阵阶数不小于 $u$ 的互异取值个数）的自然数 $N$，以下两者等价：

$$
T_N(u) \succeq 0 \quad \Longleftrightarrow \quad \forall j \in \operatorname{Fin} m,\; |u_j| = 1.
$$

:::

::: {.proof}
充分性：若一切 $|u_j| = 1$，则各幂和 $p_k = \sum_j u_j^k$ 恰好是单位圆上有限狄拉克测度 $\mu = \sum_j \delta_{u_j^{-1}}$ 的圆周矩，由此直接诱导任意阶托普利茨矩阵的半正定性（冻结声明 [`powerSum_toeplitz_posSemidef_of_norm_eq_one`](lean:D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.powerSum_toeplitz_posSemidef_of_norm_eq_one)，由 `circle_moment_toeplitz_posSemidef` 推出）。必要性：利用对称置换 $\sigma$ 可将二次型写成 $x^* T_N(u) x = \sum_j \overline{P(\overline{u_j})}\,P(\overline{u_{\sigma(j)}})$，其中 $P$ 是以 $x$ 为系数的次数严格小于 $N + 1$ 的多项式。若反设存在某项 $|u_i| \neq 1$，则 $a := \overline{u_i}$ 与 $b := u_i^{-1} = \overline{u_{\sigma(i)}}$ 是互异复数。因为互异共轭节点集 $s = \{\overline{u_j}\}$ 的基数不超过 $N + 1$，拉格朗日插值构造出次数 $< N + 1$ 的多项式 $P$ 在 $a$ 处取 $1$、在 $b$ 处取 $-1$、在 $s$ 的其余节点全取 $0$；代入二次型后每一项实部非正且第 $i$ 项恰为 $-1$，于是 $\operatorname{Re}(x^* T_N(u) x) \le -1 < 0$，与半正定矛盾。完整证明由 Lean 内核检查。
:::

把 [@thm-ch15-toeplitz-circle] 直接特化到一颗赫克本征值 $\widehat{\lambda} \in \mathbb{R}$ 的局部佐武（Satake）二次因子上，有理半正定判据与单位圆定位的等价关系瞬间纤毫毕现（`手工推导`）：分解 $1 - \widehat{\lambda} X + p X^2 = (1 - \alpha X)(1 - \beta X)$，令归一化佐武参数 $u_1 := \alpha / \sqrt{p},\; u_2 := \beta / \sqrt{p}$。由于 $u_1 u_2 = 1$ 且 $u_1 + u_2 = \widehat{\lambda}/\sqrt{p} \in \mathbb{R}$，二元族 $(u_1, u_2)$ 天然在单位圆反演 $z \mapsto (\bar{z})^{-1}$ 下闭合（当 $|\widehat{\lambda}| \le 2\sqrt{p}$ 时 $u_j$ 各自落在单位圆上满足 $u_j = (\overline{u_j})^{-1}$；当 $|\widehat{\lambda}| > 2\sqrt{p}$ 时 $u_1, u_2 \in \mathbb{R}^\times$ 且由对换 $\sigma = (1\;2)$ 满足 $u_2 = u_1^{-1} = (\overline{u_1})^{-1}$）。计算其 $2 \times 2$ 幂和托普利茨矩阵（$N = 1$，$N + 1 = 2$）：

$$
p_0 = 2, \qquad p_1 = p_{-1} = u_1 + u_2 = \frac{\widehat{\lambda}}{\sqrt{p}}, \qquad
T_1(u) = \begin{pmatrix} 2 & \widehat{\lambda}/\sqrt{p} \\ \widehat{\lambda}/\sqrt{p} & 2 \end{pmatrix}.
$$

由主子式判据，$T_1(u) \succeq 0$ 当且仅当 $\det T_1(u) = 4 - \frac{\widehat{\lambda}^2}{p} = \frac{4p - \widehat{\lambda}^2}{p} \ge 0$，恰与有理不等式 **$4p - \widehat{\lambda}^2 \ge 0$** 丝毫不差等价！

::: {.remark #rem-ch15-rh-epistemology title="认识论边界：四元赫克—拉马努金界与经典黎曼猜想及高阶自守谱的严格区分"}
本书引用[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)定位经典 $\zeta$ 函数的非平凡零点，引用[狄利克雷零点定位定理](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)定位全体狄利克雷 $L$ 函数在开临界带内的零点。Levent Alpöge 的原始终端声明见[固定版本的 `Main.lean`](https://github.com/the-omega-institute/riemann-hypothesis/blob/b14f2bd19e5e12a4ba6b1d207e3c5fbb06e49ed6/src/Main.lean)，五条终端定理的标准公理闭包见[独立核验记录](https://math.mit.edu/~drew/grh/audit.log)。这些声明在仓库的经典分析层冻结。下文的有理赫克界在 `OmegaMath` 中另有证明。以下四类陈述各有自己的证据边界：

1. **内核冻结锚点**：经典层 [@thm-ch15-toeplitz-circle] 严格证明了有限反演闭合复族的托普利茨半正定性与单位圆定位等价（抽象判据桥，而非具体 $L$ 函数零点位置的证明）；使用 `OmegaInit` 与 `OmegaMath` 的严格端 D5 结果（`strict_omega.axioms: []`）中，[@thm-ch15-hecke-t5-chi1-eigenvalue] 与 [@thm-ch15-hecke-t5-ramanujan-margin] 对**一切**非零整四元数 $\mathbf{q} \in \mathbb{Z}^4 \setminus \{0\}$ 无公理锁死了模方 $5$ 自旋 $1$ 特征标本征值 $-\frac{2}{5}$ 与严格正定裕度 $\frac{496}{25} > 0$，而 [@thm-ch15-lps-hecke-trace-formula]、[@thm-ch15-lps-hecke-traces]、[@thm-ch15-lps-ramanujan-margins] 与 [@thm-ch15-lps-degree-four-eigenbasis] 进一步无公理锁死了各整数自旋的标量特征标递推及其前六项有理值、$d = 1, 2, 3, 4$（自旋 $j = \frac{1}{2}, 1, \frac{3}{2}, 2$）四层低自旋对称幂整数矩阵与正定裕度以及四次对称幂壳层的完整五条整数本征基。
2. **规范 LPS 构造的全谱界（文献结果，未在本书形式化）。** 对 $p\equiv1\pmod4$ 的规范集 $S_p$，Lubotzky、Phillips 与 Sarnak 证明了 $\mathrm{SO}(3)$ 的非常值谐波上的界 $|\widehat\lambda|\le2\sqrt p$（*Comm. Pure Appl. Math.* **40**, 401–420, 1987）。他们构造的有限凯莱图 $X^{p,q}$ 的非平凡邻接谱满足同一界，双分情形须去掉 $\pm(p+1)$（*Combinatorica* **8**, 261–277, 1988）。下文 $V_3,\dots,V_6$ 的逐壳计算与 $X^{5,13}$ 的有限移位核验使用精确算术。
3. **结构内化诠释（`MODEL`）**：将 $4p\,\langle f, f\rangle_{\mathrm{Haar}} - \langle \widehat{T}_p f, \widehat{T}_p f\rangle_{\mathrm{Haar}} \ge 0$（$f$ 取零均值调和多项式，配合 [@thm-ch15-toeplitz-circle] 的 $2 \times 2$ 佐武桥接）读作临界谱最优性在三维球面有理系数谐波上无复数、无对数的纯代数内化形态（只有偶次谐波才下降到第三章的射线空间 $\mathbb{T}_3(\mathbb{Q})\cong\mathbb{QP}^3$），属本书的统一框架建构，它**并不逻辑蕴含**经典黎曼 $\zeta(s)$ 或一般狄利克雷 $L$ 函数的零点定理。
4. **严格保持开放的前沿问题（`OPEN`）**：一般非全纯马斯（Maass）波形与高秩群 $\mathrm{GL}_n$（$n \ge 3$）自守表示的拉马努金—彼得松猜想、一般代数数域戴德金 $\zeta_K$ 函数的扩展黎曼猜想（ERH）、高阶自守 $L$ 函数的全广义黎曼猜想（Grand RH），以及在零公理 `OmegaMath` 内部不依赖经典实复分析而独立重构 $\zeta(s)$ 谱理论的纲领，在本书中全部严格标为 **`OPEN`**。

**同一半径，两种有限读数（手工代数推导）。** 姊妹卷的 [Nyman–Beurling 距离与 Li 曲率比较](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch34-s31-arc-calculus-riemann-and-hermite-biehler.md) 使用 Cayley 坐标 $z(s)=1-1/s$：若有右半带非平凡零点 $\rho$，则 $r=|z(\rho)|\in(0,1)$ 给出所有有限 Nyman 距离的统一下界 $d_N^2\ge r^2(1-r^2)>0$；同一假设又迫使某个有限阶的典范 Li 曲率托普利茨矩阵不半正定。前者检验逼近余项能否趋零，后者检验矩阵的符号。

取有理半径 $r=3/5$，则正多项式与反演闭合族 $(r,r^{-1})$ 的二阶矩阵可同时手算：

$$
\begin{aligned}
r^2(1-r^2)&=\frac{144}{625}>0,\\
T_1(r,r^{-1})&=\begin{pmatrix}2&34/15\\34/15&2\end{pmatrix},
\qquad \det T_1=-\frac{256}{225}<0.
\end{aligned}
$$

矩阵一侧正是 [@thm-ch15-toeplitz-circle] 在两个互异实节点上的特例；正数 $144/625$ 只是距离下界多项式的有理读数，不是某个实际 $d_N^2$。这一算例没有构造 $\zeta$ 零点，也没有把全体零点的无穷解析问题化成一个二阶矩阵。它说明有理算术可以保留桥梁的代数形状；从有限证书到全局解析对象的传递仍须单独证明。

:::

单位圆判据把注意力放在谱的位置；要比较真正不同的证明机制，还须问：哪个对象的哪一个估计，迫使谱落到那里？而位置确定以后，谱点的重数仍是另一份信息。

::: {.remark #rem-ch15-independent-rh-routes title="独立 RH 路线的证明义务与重数边界（源码比较、文献结果与手工推导）"}
**先区分证明的改写与机制的独立。** Alpöge 的 Stepanov 型路线以算术整性约束 theta-lift 的大小。[`lsernau/grh-lean` 的固定紧凑版导读](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/GUIDE.md)说明，约七万六千行的紧凑版沿用这一方法，不能计为第二条独立证明。其 [主干源码](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Main.lean)用 A「短形式」、B「足够多形式」产生 theta-lift 族的协体积上界，用 C「整形式必须长」给出下界；比较的是同一协体积。消去共同主项后得到 `star_inequality`，再经单侧素数误差界与 Landau 型不消失判据得到 `New.grh`。这是算术大小与整性的冲突，并未构造以 ζ 零点为谱的自伴算子。

以下各行比较独立证明仍须直接完成的数学义务；经典判据及其研究纲领不因与 RH 等价而自动成为另一份完成的证明。

| 路线 | 承担关键估计的对象 | 独立闭合所需的那一步 |
| --- | --- | --- |
| Stepanov／theta-lift | 自守形式、整格与 theta-lift 协体积 | A、B 的上界与 C 的下界给出素数误差的幂次节省；上述外部形式化已完成此链 |
| Masullo 的泛函分析／迹公式草稿 | 阿代尔函数空间、谱投影与全局及局部迹 | 核对全局到 $S$-局部的比较，以及窄谱带外被省略零点的贡献；固定版本仍有未证义务，详见下段 |
| Weil 正性 | 显式公式的测试函数二次型 | 从素数项、极点项与无穷位项直接证明整个测试类上的正性；仅把谱侧写成正平方和会预先使用零点定位 |
| Connes | 阿代尔类空间的迹与谱实现 | 完成所需的全局迹比较，核对正则化与测试函数域；局部迹公式不自动完成全局论证 |
| Nyman／Burnol | Mellin／Fourier 希尔伯特空间中的逼近距离与零点障碍 | 对实际算术函数直接给出趋零的逼近误差上界；有限格拉姆矩阵正定本身不控制这个极限 |
| de Branges／Hermite–Biehler | 整函数结构函数与再生核 | 为匹配 ζ 的具体结构函数直接建立所需核正性，并核对定义域；不能把 RH 等价的正性条件当作输入 |
| de Bruijn–Newman | 向后热方程族 $H_t$ 的实零点 | 独立证明 $H_0$ 全部零点为实数，即 $\Lambda\le0$；Rodgers–Tao 的 $\Lambda\ge0$ 控制另一方向 |

**Masullo 路线的具体接口。** Alessandro Maria Masullo，*The Music of the Primes*（[2026 年 11 月 20 日草稿](https://math216.wordpress.com/wp-content/uploads/2026/11/the-music-of-the-primes.pdf)），§12.3、§12.5 与第 13 章，尝试由泛函分析与迹公式走向一般数域的 Hecke GRH。这里的「theta」函数和 Alpöge 的 theta-lift 协体积估计不能仅凭名称等同。`mccorvie/riemann-masullo` 的 [固定版本状态说明](https://github.com/mccorvie/riemann-masullo/blob/ef8ada3cd3b5ce8002f5f2d8bcbc20cec85752d7/README.md#comparator)报告，终端定理仍依赖未证的 `traceFormula_exteriorZeros`；其 [§12.5 源码](https://github.com/mccorvie/riemann-masullo/blob/ef8ada3cd3b5ce8002f5f2d8bcbc20cec85752d7/RiemannMasullo/Ch12_TraceGeometric/Sec5.lean)明确保留了该缺口：对每个正带宽与合格测试函数，带外零点项之和须为零，带边界上的零点也计入带外。这一归属是对所链版本的源码与状态说明的引用，不是本书重放或对所有可能修补的否定。特别是，一个没有局部 `sorry` 的终端文件仍可能在依赖闭包中使用未证声明。

**其余路线的来源与身份。** Connes，*Trace formula in noncommutative geometry and the zeros of the Riemann zeta function*（1999，[arXiv:math/9811068v1](https://arxiv.org/abs/math/9811068v1)），把临界零点解释为吸收谱，可能的非临界零点解释为共振；这比「找到了一个谱」更精确。Burnol，*A lower bound in an approximation problem involving the zeros of the Riemann zeta function*（2002，[arXiv:math/0103058v2](https://arxiv.org/abs/math/0103058v2)）给出逼近障碍；Báez-Duarte，*A strengthening of the Nyman–Beurling criterion for the Riemann Hypothesis*（2003，[arXiv:math/0202141v2](https://arxiv.org/abs/math/0202141v2)，Theorem 1.1）给出自然数伸缩的闭包判据。这些是文献结果，不是这里新增的独立 RH 证明。de Branges 核、Weil 型零点二次型与热流的具体判据及来源见姊妹卷 [§31.3](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch34-s31-arc-calculus-riemann-and-hermite-biehler.md)；其中 Conrey–Li 对额外正性条件的分析提醒我们核对具体条件（[arXiv:math/9812166v1](https://arxiv.org/abs/math/9812166v1)），Rodgers–Tao 的下界见 *The de Bruijn–Newman constant is non-negative*（2020，§1，[10.1017/fmp.2020.6](https://doi.org/10.1017/fmp.2020.6)）。上述外部源码与文献均不由本注记获得本书的冻结验证徽章。

**GRH 之后前沿的证据台账。** 本章就零点定位引用的冻结 `LEAN ✓` 声明是 `D5/S3/Zeros/GRH.riemannHypothesis` 与 `D5/S3/Zeros/GRH.LFunction_eq_zero_re`（后者的命题名为 `DirichletLZerosOnLine`）；它们只认证已覆盖的 $\zeta$ 与狄利克雷族，并不认证表中的任何路线。上文的路线说明、有限迹恒等式、相位反例和热流比较，除非明确引用本地声明，均属于 `Literature` 或 `手工推导`。仍然 **`OPEN`** 的目标包括：非平凡 $\zeta$ 零点的单重性、关联函数与规范的 Hilbert–Pólya 算子；一般戴德金 ζ 函数的扩展 RH；一般 Hecke 与 Artin 因子的 GRH（包括读取阶数所需的全纯性）；以及相应的 $\mathrm{GL}_2$、高秩和 Grand RH 问题。与 RH 等价的判据或一个有限正定矩阵，若没有各自的全局解析与算术桥梁，不能改标为第二份证明或 GRH 之后的定理。

**位置与重数的分离可以手算。** 取单位圆上的同一个点两次，$u_1=u_2=u$，则对每个 $N\ge0$，

$$
\begin{aligned}
p_k&=2u^k,\\
T_N&=[2u^{a-b}]_{0\le a,b\le N}=2vv^*,\\
v&=(1,u,\ldots,u^N)^{\mathsf T}.
\end{aligned}
$$

所以 $x^*T_Nx=2|v^*x|^2\ge0$；[@thm-ch15-toeplitz-circle] 的定位判据完全允许重复节点。类似地，对实数 $\gamma$ 取自伴矩阵 $A=\gamma I_2$，在 $z\ne\gamma$ 时，

$$
\begin{aligned}
\det(zI_2-A)&=(z-\gamma)^2,\\
(zI_2-A)^{-1}&=\frac{I_2}{z-\gamma},\\
\operatorname{Tr}(zI_2-A)^{-1}&=\frac{2}{z-\gamma}.
\end{aligned}
$$

预解式只有一阶极点，而留数投影的秩为 $2$；其迹的留数也为 $2$。因此「预解式的极点是一阶」不能替代「特征值单重」。对正整数 $m$，局部解析分解 $f(s)=(s-\rho)^m g(s)$、$g(\rho)\ne0$ 给出 $f'/f=m/(s-\rho)+g'/g$，故 $(s-\rho)f'(s)/f(s)\to m$，这才是记录重数的标量读数。以上均为手工代数或局部解析推导，未在本注记形式化。

读数还须区分完整迹与向量谱测度。[附录的 resolvent 采集比较](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-resolvent-acquisition)手工证明：$s$ 个预定的互异上半平面复探针精确识别至多 $s$ 原子的实测度；完整 $M$ 次出现计数源则可用 $M-1$ 个复读数及精确质量行，直接以 Pick 满秩判断单重性。若每次出现权重为一，已知紧支撑且 $M\ge2$，[计数多项式重构](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-optimal-fixed-probes)只需 $\lceil M/2\rceil$ 个精心设计的固定探针；每个更小的预定组都存在单重／重根歧义。最优设计不保证每个同规模组都好，系数误差界也不自动证明带噪单重性。[固定高度的精度界](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-clustered-resolvent-precision)在同一条件 $M\ge2$ 下进一步给出匹配的最坏情形 $\Delta^M$ 阶：设计组有显式的间距充分界，而每个非空的固定有限上半平面探针组都存在达到该阶的真实单重／重根聚簇。另一个[近实轴标量证书](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-near-real-scalar-certificate)让高度随中心间距缩小：完整单位发生次数上界为 $M$ 时，用 $M$ 个虚部标量排除所有空窗，无需预先重构简单参考谱。常数峰高归一化误差容限须以合适中心、小位移采集及明确位置误差为代价，不是最优查询数结论。另一种[预定上峰网格](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-count-free-grid)无需源中心或计数输入，就能认证局部单重性：每个读数的上误差界均须低于 $8/5$。完整分离源在归一化误差小于 $19/80$ 时全部通过；在固定归一化误差 $1/10$ 下，宽度为 $W$ 的窗口内区分分离简单源与重根源的非自适应查询阶为 $\Theta(W/\Delta)$，允许任意正探针高度也不改变此阶。全部为手工证明；正性、单位出现及各自的几何与完整误差契约不可省略。向量谱权可能漏掉特征空间；实际 $\Xi$ 的完整计数、坐标、背景及尾项误差仍须独立取得，算术单重性仍未解决。

[自适应二分](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-adaptive-scalar-certificate)只细分尚未通过上峰检验的窗口，无需输入出现次数或真间距。对完整有限源，它恰在测试闭区间内单重时终止；这是半判定，失败或不终止不构成有限否定。另给设计间距以规定深度预算，并承诺源全局分离或窗内有重复时，才得到有限判别。对窗口内完整两次出现，$W>\Delta$ 时查询量为 $O(1+\log(W/\Delta))$；随 $W/\Delta$ 增长，其阶低于上述相同误差下的非自适应线性下界。[无限出现谱的推广](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-infinite-adaptive-certificate)以 $\sum_j(1+\lambda_j^2)^{-1}<\infty$ 恰好保证全部正高度读数有限，保留相同的局部单重性半判定。查询界改用加宽窗口的有限出现次数及完整外部系数 $C_R$；其尾项附加代价为 $O(W\sqrt{C_R})$，有匹配的本二分策略反例。可计算的有限深度还须有效尾界及局部分离或窗内重复的明确承诺；局部有限本身不够。全部补偿变换、终止及计费论证均为附录中的手工证明。[实际 ξ 采集构造](appendix-c-actual-xi-acquisition.md#sec-om-appc-actual-xi-acquisition)进一步以冻结 RH 定理及显式 θ 积分、商误差，给出数学上可计算的完整读数 $U_h(c)=h\operatorname{Re}(\xi'/\xi)(1/2+h+ic)$。每个有理探针都终止；闭窗口二分恰在该窗口单重时终止。这是尚未实现的半判定，没有实际零点运行、一致停止界或全局单重性证明。

[复轮廓证书](appendix-c-actual-xi-acquisition.md#sec-om-appc-contour-certificate)给出另一种无需 RH 的有限窗口机制：认证外矩形的总计重数零点数 $k$，再用 $k$ 个互不相交的单零点圆盘耗尽该计数，便能排除漏根。在 $\Xi$ 坐标取 $K=[A,B]+i[-1/2,1/2]$，即可保留闭高度带内的全部非平凡零点。若只要单重性，[值与导数的共同裕量](appendix-c-actual-xi-acquisition.md#sec-om-appc-joint-margin-certificate)以有限有理覆盖认证 $|f|+\lambda|f'|>0$，还可省去计数、隔离圆盘与边界非零要求。附录手工证明两种证书的完整性、误差与有效 θ 导数界，并保留归一化代价和二次碰撞精度障碍；两种搜索仍只是尚未实现的半判定。它们不证明临界线位置，也没有实际窗口验收或全高度单重性结论。

这也指出从谱路线走向单重性所需的新输入：先有**保留重数的**算术零点与谱的对应，再有排除多维特征空间的条件。例如有限维自伴算子若有循环向量 $b$，即 $b,Ab,A^2b,\ldots$ 张成全空间，则在任一特征空间 $E_\gamma$ 上，这些向量的投影都是 $\gamma^kP_\gamma b$，只能张成至多一维；于是 $\dim E_\gamma=1$。构造这样的算术对应与循环性仍须证明。这个有限维推导没有构造 ζ 的谱算子。

若还存在与算子可交换的非阿贝尔对称性，循环性检验就须区分全空间与表示重数空间。[附录 C §C.4](appendix-c.md#sec-om-appc-symmetry-multiplicity)证明两类精确种子数，并给出群轨道循环性相同、逐因子单重性却不同的显式 $S_3$ 算子。更强的有理半正定反例连完整特征多项式及全部普通迹都相同，标准重数块的单重性却不同；增加普通矩的阶数或精度无法恢复丢失的表示标签。字符分辨的扭曲迹可以恢复各重数块的矩，但等型投影迹必须先除以不可约表示维数。附录给出完整手工论证及二维块的判据。Artin 指数进一步解释，戴德金乘积与单个因子的目标重数为何不同。

子域还给出一类无需扭曲迹的标签探针：[子域阶数研究](appendix-c-artin-subfield-orders.md#sec-om-appc-artin-subfields)手工证明，同一 Galois 扩张的全部中间域局部阶数，恰好恢复复不可约特征的割圆 Galois 轨道上的阶数总和，循环子群的固定域已足够。这修复了 $S_3$ 的正则乘积歧义，但 $C_3$ 的两枚非平凡特征仍可混合。附录给出完整恢复、整数核、单重性分类及保持共轭与配对函数方程的多项式反例；后者不是实际 Artin 函数。有符号阶数恢复不自动给出因子全纯性，也未解决实际因子的单重性。

换用循环子群的**全部扭曲 Hecke 阶数**，标签便可逐个恢复。[同一附录的经典 Heilbronn 论证](appendix-c-artin-subfield-orders.md#sec-om-appc-heilbronn-cyclic)还以完整手工证明说明：戴德金总阶为零或一时，这些非负阶数排除所有隐藏 Artin 极点；单重零点只能来自一个一维因子。因此，最大阿贝尔中间域的 ζ 函数非零处，若出现新的戴德金零点，其阶数至少为二。附录的 $A_5$ 二阶芽模型只针对循环扭曲与各子群的平凡特征平均；非循环符号扭曲将它排除。[全部子群扭曲的精确正性锥](appendix-c-artin-subfield-orders.md#sec-om-appc-all-subgroup-a5)进一步把首次容许负系数的总阶提高到三，基域 ζ 函数非零时提高到四，并将全部整数解精确分类为十三个不可分解生成元的非负整数组合：五个实际不可约特征与八个有符号原子。附录给出任意系数大小的构造性手工分解、最小性及全部等号模型；它还证明，每个容许向量在全部真子群上已是实际特征，所以增加这些子群的高维不可约探针不会再缩小此观测界面。因此基域函数非零处，总阶至多三的实际 $A_5$ 戴德金零点若存在，只能来自一个三维因子的简单零点，却在正则乘积中计为三重。[固定阶数的精确分类](appendix-c-artin-subfield-orders.md#sec-om-appc-exact-a5-pole-depths)还保留全部整数空缺：基域函数非零、总阶恰为六时，七式再次强迫全部 Artin 因子全纯，但三维因子仍可能有二重零点。该局部结论保留上述 Artin/Hecke 解析输入，不需要 Hecke GRH。局部模型的锐性不提供实际 Artin 反例，也未解决一般全纯性、GRH 或单重性。

整数性又是独立的一层：[附录的整数重建](appendix-c-artin-subfield-orders.md#sec-om-appc-integral-hecke)手工证明，对 $A_5$，全部循环扭曲行生成指数恰为二的格，故非负整数读数仍容许一类半整数系数模型。改读五个指定的 Hecke 因子可得到整数逆；在逐因子累计其所在域相对次数的明确尺度下，最小次数和为 $29$。即使这样精确恢复了全部实际阶数，[三个局部除子比较](appendix-c-artin-subfield-orders.md#sec-om-appc-artin-divisor-sandwich)仍须另外证明，才能得到全部 Artin 因子全纯。五个 Hecke 输入各自全纯没有提供这些比较；附录的芽模型也没有构造实际算术极点。

标签也会改变碰撞分辨的精度阶。对于两个指定的自伴块，块内单重仍未排除两块拥有公共本征值；Newton 误差界与 Sylvester 行列式给出另一个保留全部非线性误差的分离证书。在附录的两枚二阶正定块中，最小块间间隙为 $2h$：各块前两阶迹的四个带标签读数具有线性于 $h$ 的充分精度和共同报告障碍，直和前四阶普通迹的四个读数则均为平方尺度。这一手工比较只针对给定碰撞族；实际算术应用仍缺保标签、保重数且误差独立受控的谱对应。

以下论证所需的 Hankel 分解已是冻结的代数恒等式，不要求节点互异，也不要求节点为实数。

::: {.lemma #lem-ch15-atomic-hankel-factorization title="有限原子 Hankel 分解" lean="D5/S3/Weil/Pick/FiniteAtomicHankelVandermonde.hankel_moment_matrix_factorization"}
设 $I$ 为有限指标集，对 $a\in I$ 给定 $w_a,z_a\in\mathbb C$，并设整数 $n\ge0$。定义 $\mu_k=\sum_{a\in I}w_a z_a^k$、矩阵 $H=(\mu_{i+j})_{0\le i,j<n}$ 和矩形 Vandermonde 矩阵 $W_{ia}=z_a^i$（$0\le i<n$、$a\in I$）。则

$$
H=W\operatorname{diag}(w_a)W^{\mathsf T}.
$$

这里是普通转置，不取共轭。
:::

::: {.proof}
矩阵乘积的 $(i,j)$ 项为 $\sum_{a\in I}w_a z_a^i z_a^j=\mu_{i+j}$。完整证明由 Lean 内核检查。
:::

该声明基于 Mathlib；冻结记录没有公理实测，因此三个标准公理仅是允许的上界。

**从迹重数到矩矩阵的严格正性（含冻结代数依据的手工推导）。** 设 $A$ 是 $d\times d$ 自伴矩阵，$d\ge1$；按重数列出实本征值 $\lambda_1,\ldots,\lambda_d$，其中互异值有 $r$ 个。令 $s_k=\operatorname{Tr}(A^k)$、$k\ge0$（故 $s_0=d$），并对 $n\ge1$ 定义 Hankel 矩阵 $H_n=(s_{j+k})_{0\le j,k<n}$。则

$$
\begin{aligned}
H_n&\succeq0,\qquad \operatorname{rank}H_n=\min(n,r),\\
\det H_d&=\prod_{1\le i<j\le d}(\lambda_j-\lambda_i)^2.
\end{aligned}
$$

证明可直接检验：合并相同本征值，记互异值为 $\gamma_\ell$、重数为 $m_\ell>0$，令 $W_{j\ell}=\gamma_\ell^j$。由谱定理将迹矩识别为原子矩，再由 [@lem-ch15-atomic-hankel-factorization] 得到 $H_n=W\operatorname{diag}(m_\ell)W^{\mathsf T}$。[`finite_atomic_hankel_posSemidef`](lean:D5/S3/Analytic/ReflectedSpectrum/FiniteSignedNormalAtomicLocalizingCone.finite_atomic_hankel_posSemidef) 的求值矩阵以节点为行，矩阵项为 $\gamma_\ell^j$，即 $W^{\mathsf T}$。其普通矩矩阵恰是 $H_n$：该声明证明任何有限实支撑族在权重非负时，任意深度的矩矩阵均半正定。当 $n\ge r$ 时，在 $\mathbb R$ 上，$r$ 个互异节点及非零权重 $m_\ell$ 满足 [`prony_hankel_rank`](lean:D5/S3/Analytic/GoldenTomography/FinitePronyHankelReconstruction.prony_hankel_rank) 的条件，故 $\operatorname{rank}H_n=r$。当 $n<r$ 时，秩的结论仍含手工步骤：取 $n$ 个互异节点及 $0,\ldots,n-1$ 次幂，得到可逆的 Vandermonde 子矩阵：在域上互异节点的 Vandermonde 行列式非零（[`vandermonde_det_ne_zero_of_injective`](lean:D5/S3/Analytic/GoldenTomography/FiniteVandermondeTomography.vandermonde_det_ne_zero_of_injective)），转置不改变行列式。对角权重为正，故加权 Gram 矩阵与 $W$ 同秩，在这个短窗口情形秩恰为 $n$。在 $n=d$ 时不合并节点，以 $V_{ji}=\lambda_i^j$ 写成 $H_d=VV^{\mathsf T}$；Vandermonde 行列式公式给出所示乘积，包括节点重复时的零值。谱定理的桥接、短窗口秩的结论与行列式乘积仍是手工推导，并非上述冻结声明的陈述。新增的两个声明基于 Mathlib，冻结记录均无公理实测，因此三个标准公理仅是允许的上界。因此 $H_d\succ0$ 当且仅当全部本征值单重，并且 $d-\operatorname{rank}H_d=\sum_{\ell=1}^r(m_\ell-1)$。例如 $A=\gamma I_2$ 给出 $H_2=2\bigl(\begin{smallmatrix}1&\gamma\\\gamma&\gamma^2\end{smallmatrix}\bigr)$、行列式为 $0$；换成 $\operatorname{diag}(\gamma-\varepsilon,\gamma+\varepsilon)$、$\varepsilon>0$，行列式恰为 $4\varepsilon^2$。

**到底需要几阶精确迹矩？** 直接组成 $H_d$ 要用到 $s_{2d-2}$；当已知维数 $d\ge3$ 时，可以缩短读数。对每个已知的 $d\ge1$，前 $d$ 个正阶精确迹矩 $s_1,\ldots,s_d$ 已决定特征多项式，因而决定谱是否单重。写 $P(X)=X^d+c_1X^{d-1}+\cdots+c_d$，牛顿恒等式

$$
s_k+c_1s_{k-1}+\cdots+c_{k-1}s_1+kc_k=0,
\qquad 1\le k\le d
$$

递归恢复各系数；$k=1$ 时中间的和为空。源码中的 [`power_sums_determine_split_characteristic_polynomial`](lean:D5/S0/Observation/NewtonPowerSumCharacteristicPolynomial.power_sums_determine_split_characteristic_polynomial) 已证明：特征零域上，两个各含 $d$ 项、按重数枚举的谱若前 $d$ 个正阶幂和相同，其首一分裂多项式便相同；同模块的 [`matrix_charpoly_eq_of_spectral_power_sums_eq`](lean:D5/S0/Observation/NewtonPowerSumCharacteristicPolynomial.matrix_charpoly_eq_of_spectral_power_sums_eq) 对特征多项式各按这样的谱分裂的两个 $d$ 阶矩阵，直接推出两个特征多项式相同。此处另由自伴谱定理把迹化为这些幂和，再手工用 $\gcd(P,P')=1$ 判定单重性；这两步不属于所引声明。两条所引声明都建立在 Mathlib 上，冻结记录没有公理测量，以三条标准公理为许可上界。

对每个 $d\ge2$，少一阶则不能对所有这样的矩阵统一判定，甚至把谱限制在 $[1,3]$ 也不行。最小算例是 $C=\operatorname{diag}(2+1/\sqrt2,2-1/\sqrt2)$ 与 $D=2I_2$：二者迹都为 $4$，但只有 $C$ 单重。一般情形令 $0\le j<d$，取

$$
\begin{aligned}
a_j&=\cos\frac{(2j+1)\pi}{2d},
&b_j&=\cos\frac{(2j+1)\pi}{d},\\
C&=\operatorname{diag}(2+a_j),
&D&=\operatorname{diag}(2+b_j).
\end{aligned}
$$

它们都是严格正定的实自伴矩阵。第一类切比雪夫多项式 $T_d(\cos\theta)=\cos(d\theta)$ 的首项系数是 $2^{d-1}$，给出

$$
\begin{aligned}
P_C(X)&=2^{1-d}T_d(X-2),\\
P_D(X)&=2^{1-d}\bigl(T_d(X-2)+1\bigr)
       =P_C(X)+2^{1-d}.
\end{aligned}
$$

这里须核对重数，不能只列根：$a_j$ 两两不同；$b_j$ 恰按 $j\leftrightarrow d-1-j$ 成对相同，奇数 $d$ 时另有单独的 $-1$。每个成对值位于 $(-1,1)$，且 $T_d'(\cos\theta)=d\sin(d\theta)/\sin\theta=0$，所以在 $T_d+1$ 中至少为二重根。成对根的二重性与奇数情形的单根已耗尽次数 $d$，故上述特征多项式及重数都精确成立。于是 $C$ 单重，$D$ 恰有 $\lceil d/2\rceil$ 个互异本征值。两个多项式只有常数项不同，牛顿递推便给出

$$
\begin{aligned}
\operatorname{Tr}(C^k)&=\operatorname{Tr}(D^k),
&&0\le k<d,\\
\operatorname{Tr}(D^d)-\operatorname{Tr}(C^d)&=-\frac{d}{2^{d-1}}.
\end{aligned}
$$

不仅前缀读数相同，用它能组成的**每个完整 Hankel 截面** $H_n$、$1\le n\le\lceil d/2\rceil$ 也都相同且严格正定：其最高幂为 $2n-2\le d-1$，上面的秩公式又给出两者的秩均为 $n$。所以这些截面的严格正性仍不能补回缺少的第 $d$ 阶迹矩。这是连续精确前缀对整个已知维数矩阵类的最坏情形界；并非每个较短前缀都有两种实现，也未涉及任意选阶、含噪读数或无穷谱。$d=1$ 时谱总是单重，不存在少一阶的反例。

**精确唯一性还需要怎样的测量精度？（手工推导）** 先取 $A_0=2I_2$、$A_t=\operatorname{diag}(2-\sqrt t,2+\sqrt t)$，其中 $0<t<1$。两者的第一迹都是 $4$，第二迹分别为 $8$ 与 $8+2t$；报告 $(4,8+t)$ 对二者的逐坐标误差都不超过 $t$。本征值间隙的平方为 $4t$，所以即使已知维数且读到足够多阶，精确唯一性也不自动提供统一的正误差容限。

这个障碍在每个固定维数 $d\ge2$ 都存在。给定 $0<L<U$，在 $(L,U)$ 内取 $a$ 及两两互异、均不等于 $a$ 的 $b_1,\ldots,b_{d-2}$；$d=2$ 时用空积。令

$$
\begin{aligned}
R(X)&=\prod_{i=1}^{d-2}(X-b_i),\qquad P(X)=(X-a)^2R(X),\\
\sigma&=\operatorname{sign}R(a)\in\{-1,1\},\qquad Q_t(X)=P(X)-\sigma t.
\end{aligned}
$$

选 $\eta>0$，使以 $a,b_i$ 为中心、半径为 $\eta$ 的闭区间两两不交且都在 $(L,U)$ 内；记它们的端点集为 $G$，并取 $\tau=\min_{x\in G}|P(x)|>0$。对 $0<t<\tau$，$Q_t$ 保留各端点处 $P$ 的符号。在 $a$ 的两侧端点，符号均为 $\sigma$，而 $Q_t(a)=-\sigma t$；在每个 $b_i$ 的两侧端点，符号相反。介值定理给出 $a$ 两侧各一个根及每个其余区间内一个根。这 $d$ 个互异实根耗尽次数，故全都单重。以它们为对角元构造正自伴矩阵 $A_t$，并令 $A_0=\operatorname{diag}(a,a,b_1,\ldots,b_{d-2})$。此处扰动的符号保证了实根的产生，不能任意反向。

记 $s_k(t)=\operatorname{Tr}(A_t^k)$。上面的 Newton 递推表明，仅把常数系数改变 $-\sigma t$ 就给出

$$
\begin{aligned}
s_k(t)&=s_k(0),\qquad 0\le k<d,\\
s_d(t)-s_d(0)&=d\sigma t,\qquad
\|(s_k(t)-s_k(0))_{k=1}^d\|_\infty=dt.
\end{aligned}
$$

因此半径为 $\varepsilon$ 的两组逐坐标误差盒相交，当且仅当 $\varepsilon\ge dt/2$：充分性由两个迹向量的中点给出，必要性由无穷范数的三角不等式给出。对任意 $\varepsilon>0$ 取 $0<t<\min(\tau,2\varepsilon/d)$，就得到同一已知维数、同一正有界区间内的一对单谱与重谱，具有共同的合格报告。

间隙尺度也可以定量保留。令 $m=\prod_i(|a-b_i|-\eta)>0$、$M=\prod_i(|a-b_i|+\eta)$，并记 $a$ 两侧根的间隙为 $g(t)$。在这些根处，$|X-a|^2|R(X)|=t$ 且 $m\le|R(X)|\le M$，故

$$
\begin{aligned}
2\sqrt{t/M}&\le g(t)\le2\sqrt{t/m},\\
\frac{dm}{4}g(t)^2&\le dt\le\frac{dM}{4}g(t)^2,\qquad
\lim_{t\downarrow0}\frac{dt}{g(t)^2}=\frac{d|R(a)|}{4}.
\end{aligned}
$$

极限来自两个根趋向 $a$ 以及 $R$ 的连续性：每一侧的距离除以 $\sqrt t$ 都趋于 $1/\sqrt{|R(a)|}$。该系数只对这条扰动族给出锐极限，不宣称是任意迹数据到重谱集合的最优距离。结论的量词是「每个正误差容限，都有一对无法区分的谱」；它不排除为某个已定且有分离裕量的单谱建立稳健证书，也不涉及 $d=1$、无限谱或实际 ζ 零点。这段精度推导没有使用 RH，也未由所引幂和声明获得 Lean 验证。

**带误差的数据何时足够？** 已知维数后，前 $d$ 个迹及其独立误差界可递推给出特征系数的完整非线性误差界。若报告多项式在 $d$ 个内部互不相交的区间两端异号，且端点值严格超过求值误差，就能认证全部根均为单实根，并给出区间之间的谱隙下界。[附录 C](appendix-c.md#sec-om-appc-sign-certificate)给出完整手工证明与有理算例；在上述孤立双根族中，充分误差半径与平方谱隙同阶。对于固定的精确报告，仅第 $d$ 个迹不确定时，严格阈值为 $dt$；共同中点报告的 $dt/2$ 阈值属于另一种量词。这些正向证书保留了前述无统一精度障碍，也不解决实际零点的单重性。

这把迹与正性路线接到同一个有限单重性检验，并明确它所需的数据，但没有解决算术对应：若要用于某个有限零点族，仍须给出保留重数的谱实现、完整维数及准确迹矩。任取有限正定 Gram 矩阵不提供这些输入。除单独标明的幂和声明外，上述矩阵推导均为手工证明，不赋予 ζ 零点单重性任何 Lean 验证身份。

与 Hermite–Biehler 路线的桥接也能精确到行列式。[附录 C §C.2](appendix-c.md#sec-om-appc-sign-certificate)证明：对次数已知的实根多项式，由 $p+i\varepsilon p'$ 构造的导数核，在完整维数的互异内部采样点上，其 Gram 行列式就是迹 Hankel 行列式乘以明确的采样 Vandermonde 因子。小于完整维数的严格正性不能统一排除重根；无限维中，$F(z)=\cos^2z$ 甚至让每个有限规模的内部 Gram 矩阵都严格正定，却保留双实零点。缺失的读数在边界：在 $F$ 的实零点，核对角线为 $\varepsilon F'^2$。附录给出完整手工证明，说明内部正性与边界非零导数是不同的条件。

同一附录把边界重数转为移位相位读数 $P_h(x)=-h\operatorname{Im}(F'/F)(x+ih)$：对明确的实零点乘积类，零点处读数随 $h\downarrow0$ 趋向其重数，故严格低于 $2$ 的完整区间上界排除重零点。双零点峰值、有限采样到全区间的锐放大因子及函数与导数的商误差界都有手工证明。但固定 $h$ 的全局上界还强迫零点计数至多线性，ζ 的计数增长将它排除，即使全部零点单重。有限区间自适应证书保留可能性；实际 $\Xi$ 的完整尾项、采样误差和正分母裕量仍须取得。使用已给出的实零点定位时，此比较不构成独立 RH 证明，也未证明实际单重性。

相位还有一个积分形式的核读数。对已知出现次数 $M$ 的有限目标，附录手工证明归一化平方相位积分恰为 Cauchy 格拉姆矩阵的 $\operatorname{Tr}(C^2)$；严格低于 $M+2$ 排除重复出现，并给出锐的逐对间距下界。完整函数在有限窗口上的上界加上显式泄漏项可认证这个阈值，保留全部非负外部贡献。真实重数计数、窗口缓冲及函数商的分母与误差裕量仍是必要输入；此桥梁没有取得实际 $\Xi$ 的单重性证书。

完整 Cauchy 矩阵还区分“行列式非零”与“可测的谱裕量”。[附录 C.2](appendix-c.md#sec-om-appc-sign-certificate)手工证明：固定高度下，含 $n$ 个互异出现的紧簇，行列式按 $\delta^{n(n-1)}$ 衰减，最小本征值却按 $\delta^{2(n-1)}$ 衰减；逆矩阵的对角公式恢复后者的精度尺度。匹配的歧义界只针对一般相关矩阵误差。若两候选都须由固定标签的真实源产生，完整校准相位数据到碰撞源的最大元素距离却恰为 $g/\sqrt{\alpha^2+g^2}$，其中 $g$ 是最小源间距、$\alpha>0$ 是固定高度参数；沿整簇这给出线性精度。平方模数据沿整簇是二次精度，保留一个固定外部锚点却可恢复线性尺度。未知独立特征相位又改变源类：整簇碰撞距离变为二次尺度，至少三个不同值的镜像定向却为三次尺度，根三角形积恰好保留平方模丢失的定向信息；外部锚点仍可恢复线性碰撞精度。附录给出完整手工证明、实现判据、真实源中点见证与后验非碰撞测试。树观测仍可混淆互异源与重复源；两个分离锚点的扇形平方模可恢复全部间距。[稀疏采集专题](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-sparse-cauchy)还能从更少复边恢复有向坐标，但实际单重源与重源的一对候选此时可有三次歧义；完整带噪证书在指定族上匹配该指数。复边计数不代表实标量采集总成本，全部分母误差裕量仍须显式保留。自适应高度可消除这一簇的条件数退化，所需读数的非循环实际采集、完整出现计数与全部误差控制仍须另外取得。
:::

逼近论还提供了另一种重数读数：把同一零点处的各阶导数约束共同保留下来，其代价可从 $m$ 升为 $m^2$。[附录 B 的子页“有理矩阵如何记录零点重数的平方”](appendix-b-hilbert-multiplicity.md#sec-om-appb-hilbert-multiplicity)从一个有理 Hilbert 矩阵完整推导这个因子，把格拉姆与目标相关误差转成有限尺度的距离下界，并由 Burnol 的酉表示推导保留整个半直线的射流格拉姆与目标相关预算。可逆三角换基将主项化为精确的振荡矩阵，同时把目标配对变为乘子与目标函数乘积的导数。显式 digamma 余项进一步确定高度至少为 $14$ 时首阶目标矩的符号，保留它可加强双射流见证的距离下界分子。对共轭双零点，截断核还给出显式高度常数，使完整距离下界仅凭高度与尺度即可求值；一个显式的充分对数截断尺度可保留该共轭对极限代价的至少一半。乘子导数、频率间距与实际消去关系，决定证书能否用于算术逼近；模型极限中的块正交本身不解决单重性。

这两种障碍也有一个不预设 RH 的共同账本。[姊妹卷的反射分解](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/appendix-m.md#rem-appm-burnol-li-multiplicity-penalty)对整个临界带内的互异非平凡零点、计入实际解析重数 $m_\rho$，手工推出收敛恒等式

$$
\begin{aligned}
\sum_\rho\frac{m_\rho^2}{|\rho|^2}-2\lambda_1
 &=\sum_\rho\frac{m_\rho(m_\rho-1)}{|\rho|^2}\\
 &\quad+\frac12\sum_\rho
 \frac{m_\rho(1-2\operatorname{Re}\rho)^2}{|\rho|^2|1-\rho|^2}.
\end{aligned}
$$

右侧第一项只测重数，第二项只测偏离临界线的程度，二者均非负。反射平均与无条件 Li 零点和给出该恒等式，完整推导及有限高度尾界留在附录；这项组合未另经 Lean 核验。单位窗口计数还给出不同的尾项预算：第二项在 $|\operatorname{Im}\rho|>H$ 上的尾为 $O(\log H/H^3)$，在 $H=256$ 时小于 $1/40000$；第一项的保守包络则为 $O(\log^2 H/H)$。这些手工尾界分别控制两种读数的截断精度，有限表不能据此排除所有更高零点的缺陷。定位消去第二项后，精确达到 Li 质量仍须排除第一项，故需要独立的单重性输入。

更定量地，对 $T>0$，若独立认证左侧总缺陷不超过 $\varepsilon<4/(T^2+1/4)$，则无需预设 RH 即可排除高度 $T$ 内的重零点：反射选取实部不超过 $1/2$ 的代表，共轭提供两枚不同零点的代价。离线四点轨道还给出定位阈值；固定偏移时它随高度按 $T^{-4}$ 衰减，单重性阈值则按 $T^{-2}$ 衰减。附录保留完整轨道、严格边界与证明；取得总缺陷上界仍是独立输入。

同一列全空间试探误差还把定位与单重性连成两道速率门槛（手工推论）。设整数 $N_j\ge2$ 趋于无穷，$v_j\in V_{N_j}$，$U_j\ge\|\chi-v_j\|_{L^2(0,\infty)}^2$。仅有 $\liminf_jU_j\log N_j<\infty$ 就已迫使 RH 定位：任何右半带零点都会给全部 $d_N^2$ 一个固定正下界，使该乘积趋于无穷；反射再排除左半带。达到更强的 $\liminf_jU_j\log N_j\le2\lambda_1$ 则进一步消去重数代价，迫使全部零点单重。[姊妹卷同一附录](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/appendix-m.md#rem-appm-burnol-li-multiplicity-penalty)给出完整的极限下确界论证；该论证独立于上述临界线定理，仍须构造保留整个半直线误差的试探上界。

单个向量所见的谱还可能遗漏整个本征空间。下面把玻色占据数与有限置换接起来，给出一个能逐项核对的例子；它为正性路线提供有限谱模型，同时显露把模型搬回算术时必须保留的信息。

**玻色占据与星形换位：真空看见什么？**
**手工推导，未在 Lean 中形式化。** 固定整数 $N\ge1$。把分拆 $\lambda$ 写为占据数 $(m_j)_{j\ge1}$，令 $|\lambda|=\sum_jjm_j\le N$。单项式 $p_\lambda=\prod_jp_j^{m_j}$ 两两正交，平方范数取为 $z_\lambda=\prod_jj^{m_j}m_j!$。以 $P_N$ 表示删除加权次数大于 $N$ 的单项式的正交投影，定义

$$
J_N=P_N\left(\sum_{j=1}^N\left(p_j+j\frac{\partial}{\partial p_j}\right)\right)P_N,
\qquad \Omega=p_\varnothing=1.
$$

这里 $p_j$ 表示乘法算子，和式的两项互为伴随。在正交归一占据基中，增加一个 $j$ 模粒子的系数是 $\sqrt{j(m_j+1)}$；重复占据的阶乘不能删去。例如 $N=2$ 时，

$$
\begin{aligned}
J_2 1&=p_1+p_2,&J_2p_1&=1+p_1^2,\\
J_2p_1^2&=2p_1,&J_2p_2&=2.
\end{aligned}
$$

**同一个算子如何成为换位之和。** 在群代数 $\mathbb C[S_{N+1}]$ 中令每个置换有范数 $1$，标出符号 $0$。固定 $0$ 的置换群通过共轭作用；记 $O_\lambda$ 为不含 $0$ 的循环长度组成 $\lambda$ 的轨道，含 $0$ 的循环长为 $N+1-|\lambda|$。其稳定子大小为 $z_\lambda$，故 $|O_\lambda|=N!/z_\lambda$，映射

$$
U(p_\lambda)=\frac{z_\lambda}{\sqrt{N!}}\sum_{\sigma\in O_\lambda}\sigma
$$

是到轨道不变子空间的等距同构。左乘星形换位和 $J=\sum_{i=1}^N(0\,i)$ 保持这个子空间。一个外部 $j$ 循环可用 $jm_j$ 种换位并入含 $0$ 的循环；从含 $0$ 的循环中切出一个 $j$ 循环，在每个 $1\le j\le N-|\lambda|$ 处恰有一种换位。目标与来源轨道大小之比把这两种计数分别变为 $j\,\partial/\partial p_j$ 与乘以 $p_j$，所以 $UJ_N=JU$。特别地，$U\Omega$ 是所有 $(N+1)$ 循环的归一化类和，不是单个置换。

**精确的真空谱分布。** 记 $\delta_a$ 为点 $a$ 处的单位质量。$J_N$ 在单位向量 $\Omega$ 处的谱测度恰为

$$
\mu_N=\sum_{k=1}^N\frac{k}{N(N+1)}(\delta_k+\delta_{-k}).
$$

证明使用两个经典表示论输入：Vershik 与 Okounkov，*A New Approach to the Representation Theory of the Symmetric Groups. II*（2005，[arXiv:math/0503040v3](https://arxiv.org/abs/math/0503040v3)），Theorem 5.8（第 22 页）的分支与内容公式，以及 Theorem 8.1（第 27 页）的长循环特征标公式。这些在此属于文献结果。有限群 Plancherel 公式给归一化长循环类向量在不可约表示 $\rho$ 中的总质量 $|\chi_\rho(c)|^2/(N+1)$：其 Fourier 矩阵为 $\sqrt{N!}\chi_\rho(c)I/\dim\rho$，代入权重 $\dim\rho/(N+1)!$ 即得。

长循环只在钩形 $(N+1-r,1^r)$、$0\le r\le N$ 上有非零特征标，值为 $(-1)^r$，故各钩形的总质量为 $1/(N+1)$。钩形维数为 $\binom Nr$；删除最后一格的内容为 $N-r$ 或 $-r$，相应维数为 $\binom{N-1}r$ 或 $\binom{N-1}{r-1}$。不存在的角给出零项。除以 $\binom Nr$ 后的比例分别为 $(N-r)/N$ 与 $r/N$；对钩形求和便得到上式。总质量为 $2\sum_{k=1}^Nk/[N(N+1)]=1$。在 $N=2$ 处，$\pm1$ 各有质量 $1/6$，$\pm2$ 各有质量 $1/3$，二阶矩为 $3=\|J_2\Omega\|^2$。

**真空看不见的方向。** 在 $N=3$ 处令 $q=3p_1-3p_2-p_1^3+p_3$。逐项代入同一个截断算子，得到

$$
\begin{aligned}
J_3q&=3(1+p_1^2+p_1p_2)-3(2+p_1p_2)-3p_1^2+3=0,\\
\|q\|^2&=9+18+6+3=36,\qquad \langle\Omega,q\rangle=0.
\end{aligned}
$$

因此 $0$ 确实是 $J_3$ 的本征值，却不在 $\mu_3$ 的支撑中。对所有 $k\ge1$，自伴性还给出 $\langle J_3^k\Omega,q\rangle=\langle\Omega,J_3^kq\rangle=0$，所以真空不是全空间的循环向量。

缩放 $J_N/N$ 后的真空测度则满足，对每个 $h\in C([-1,1])$，

$$
\frac1{N(N+1)}\sum_{k=1}^Nk\bigl(h(k/N)+h(-k/N)\bigr)
\longrightarrow\int_{-1}^1h(x)|x|\,dx.
$$

这只是普通 Riemann 和给出的概率测度弱收敛，不需 RH 或素数定理。将它识别为某个连续 Fock 算子的真空律，需要另外证明该算子的构造与矩极限；将其用于原生 Weil 素数算子，还须证明算术权重、所有素数幂及两臂共用一个真空的精确对应。这里没有证明这些步骤、算子范数收敛或零点单重性。它也不把 Alpöge 的 theta-lift 格体积机制与 Weil 正性机制认作同一个证明。

::: {.problem #prob-ch15-post-grh-simplicity title="临界线定位之后：非平凡零点是否全部单重？"}
对每个满足 $0<\operatorname{Re}\rho<1$ 与 $\zeta(\rho)=0$ 的 $\rho$，证明 $\zeta'(\rho)\ne0$，即 $m(\rho)=1$。经典 RH 与狄利克雷 GRH 确定零点位置，尚未解决这个问题；上面的正性与自伴性算例说明，单靠这两种抽象性质不能排除重数。
:::

跨越函数族的推广也须区分已覆盖的特例与一般前沿。对有限阿贝尔扩张 $K/\mathbb Q$，经典分解 $\zeta_K(s)=\prod_\chi L(s,\chi)$（$\chi$ 遍历 $\operatorname{Gal}(K/\mathbb Q)$ 的各特征所对应的本原狄利克雷特征）已把临界带零点定位归于狄利克雷 GRH（文献结果，见 L. C. Washington，*Introduction to Cyclotomic Fields*，第 2 版，第 4 章，1997，[10.1007/978-1-4612-1934-7](https://doi.org/10.1007/978-1-4612-1934-7)）；不能把这类戴德金函数重新列为未解。仍开放的是一般数域的戴德金 GRH、一般酉归一化 Hecke $L$ 函数的 GRH（包括虚二次域上不归于狄利克雷族的特征），以及一般 $\mathrm{GL}_2$ 自守 $L$ 函数的 GRH。高维 Artin $L$ 函数还须分别处理全纯性与零点定位。它们既未由上述狄利克雷终端声明覆盖，也不由本章有限 Hecke 壳层的拉马努金界推出。

::: {.remark #rem-ch15-post-grh-status-matrix title="GRH 之后的状态矩阵：已冻结、可归约与仍开放的事项"}
下表是证据地图，不是另一条 RH 定理。`LEAN ✓` 表示本书引用了带具体 GID 的冻结声明；`WRITTEN` 表示本书使用了文献中的归约，但没有新增冻结声明；`OPEN` 表示需要新的分析或谱学输入才能得到新定理。

| 函数族或问题 | 本书携带的证据 | 冻结狄利克雷层之后的状态 | 尚缺的义务 |
| --- | --- | --- | --- |
| $\zeta(s)$ 与狄利克雷 $L(s,\chi)$ | 本章与姊妹卷引用的冻结声明 `D5/S3/Zeros/GRH.riemannHypothesis` 与 `D5/S3/Zeros/GRH.LFunction_eq_zero_re` | 在所述经典与狄利克雷范围内 **LEAN ✓** | 这些范围内的零点定位已闭合；单重性仍是另一问题 |
| 有限阿贝尔扩张 $K/\mathbb Q$ | 上文引用的本原狄利克雷 $L$ 函数分解 | **WRITTEN** 归约；书中没有新增声明 | 下游若追踪重数，须保留各因子及其重数 |
| 一般数域的戴德金 $\zeta_K$ | 此处没有引用冻结声明 | **OPEN**（ERH） | 任意数域的零点定位定理 |
| 一般酉归一化 Hecke $L$ 函数 | 解析延拓与函数方程已经确立；冻结狄利克雷定理覆盖其中一个子族 | 一般 GRH 仍为 **OPEN** | 超出已覆盖子族的临界线定位 |
| 维数大于 $1$ 的 Artin $L$ 函数 | 有限 Hecke 壳层的拉马努金界不提供 Artin 的解析延拓 | **OPEN** | 分别处理所需的全纯性与零点定位 |
| 单重零点、零点对关联与 Hilbert–Pólya 算符 | 重数算例及上方的问题说明位置定位不足以控制重数 | **OPEN** | 重数控制、关联极限，或保持重数的自伴谱实现 |

这个顺序可以避免常见的类别混淆：冻结的狄利克雷 $L$ 函数定理可以被文献中的因子分解归约所使用，却不能无声地升级成所有戴德金、Hecke 或 Artin $L$ 函数的冻结定理。有限托普利茨判据 [@thm-ch15-toeplitz-circle] 及上文的 Hecke 特化提供类比与检验义务；全局零点定位定理仍是另一项输入。
:::

## 15.3 普适模方 5 本征值恒等式的完整初等代数证明

现在把抽象判据拉回最透明、最可触摸的纯整数算术现场。在三维旋转群的基础自旋 $j = 1$ 壳层 $V_1$（对应[第十章](ch10-peter-weyl-rational-spin-shells.md)的切比雪夫球面特征标）中，相对基准态 $\mathbf{o} = (1, 0, 0, 0)$ 的齐次射线保真度为

$$
\kappa(\mathbf{q}, \mathbf{o}) = \frac{w^2}{w^2 + x^2 + y^2 + z^2} = \frac{w^2}{\|\mathbf{q}\|^2},
$$

而基础自旋特征标 $\chi_1$ 直接由整系数多项式 $U_2(\sqrt{\kappa}) = 4\kappa - 1$ 给出：

$$
\chi_1(\mathbf{q}) := 4\kappa(\mathbf{q}, \mathbf{o}) - 1 = \frac{3w^2 - x^2 - y^2 - z^2}{w^2 + x^2 + y^2 + z^2}.
$$

令人惊叹的是，对**任意**非零整四元数 $\mathbf{q} = (w, x, y, z) \in \mathbb{Z}^4 \setminus \{0\}$（在 `OmegaMath` 中记为整四元组 `q : Quad4`，`q ≠ 0`），模方 $5$ 球面赫克算子 $\widehat{T}_5$ 作用在 $\chi_1$ 上根本不需要积分或矩阵对角化——四步纯多项式展开就在使用 `OmegaInit` 与 `OmegaMath` 的 D5 形式化（`strict_omega.axioms: []`）中以有号精确比值等价（`Omega.IntRatio.Equivalent`）锁死了普适本征值：

::: {.theorem #thm-ch15-hecke-t5-chi1-eigenvalue title="模方 5 球面赫克算子自旋 1 特征标普适本征值定理" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_chi1_eigenvalue"}
所引 D5 声明的严格端记录为 `strict_omega.axioms: []`。对任意非零整四元数 $\mathbf{q} : \mathrm{Quad4}$（$\mathbf{q} \neq 0$，即 $\mathbf{q} = (w, x, y, z) \in \mathbb{Z}^4 \setminus \{0\}$），模方 $5$ 球面赫克和算子作用 $\operatorname{heckeT5Chi1}(\mathbf{q}) = (\widehat{T}_5 \chi_1)(\mathbf{q}) = \sum_{r \in S_5}\chi_1(\mathbf{q}\cdot r)$ 与缩放特征标 $-\frac{2}{5}\operatorname{evalChi1}(\mathbf{q}) = -\frac{2}{5}\chi_1(\mathbf{q})$ 在有号精确比值等价 `Equivalent`（`Omega.IntRatio.Equivalent`）下普适成立：

$$
(\widehat{T}_5 \chi_1)(\mathbf{q}) \;\equiv\; -\frac{2}{5}\,\chi_1(\mathbf{q}).
$$

:::

::: {.proof}
分四步执行零公理整环展开。第一步，由哈密顿乘积 $(\mathbf{q}\cdot(a, b, c, d))_w = w a - x b - y c - z d$，让 $r$ 遍取 $S_5 = \{(1, \pm 2, 0, 0), (1, 0, \pm 2, 0), (1, 0, 0, \pm 2)\}$，六枚乘积的标量分量成三对共轭线性型：

$$
(\mathbf{q}\cdot\boldsymbol{\pi}_{5,\pm x})_w = w \mp 2x, \qquad
(\mathbf{q}\cdot\boldsymbol{\pi}_{5,\pm y})_w = w \mp 2y, \qquad
(\mathbf{q}\cdot\boldsymbol{\pi}_{5,\pm z})_w = w \mp 2z.
$$

第二步，将六个标量分量平方相加，交叉项 $\mp 4wx, \mp 4wy, \mp 4wz$ 逐对精确抵消：

$$
\begin{aligned}
\sum_{r \in S_5} (\mathbf{q}\cdot r)_w^2
&= (w - 2x)^2 + (w + 2x)^2 + (w - 2y)^2 + (w + 2y)^2 + (w - 2z)^2 + (w + 2z)^2 \\
&= (2w^2 + 8x^2) + (2w^2 + 8y^2) + (2w^2 + 8z^2) \\
&= 6w^2 + 8(x^2 + y^2 + z^2)
= 8\|\mathbf{q}\|^2 - 2w^2.
\end{aligned}
$$

第三步，因 $\mathbf{q} \neq 0$ 故 $\|\mathbf{q}\|^2 > 0$，且每枚 $r \in S_5$ 模方均为 $5$，由四元数模方乘性得 $\|\mathbf{q}\cdot r\|^2 = 5\|\mathbf{q}\|^2 > 0$。两边同除以 $5\|\mathbf{q}\|^2$，在 `Omega.IntRatio.Equivalent` 下给出普适保真度求和收缩律：

$$
\sum_{r \in S_5} \kappa(\mathbf{q}\cdot r, \mathbf{o})
\equiv \frac{8\|\mathbf{q}\|^2 - 2w^2}{5\|\mathbf{q}\|^2}
\equiv \frac{8}{5} - \frac{2}{5}\kappa(\mathbf{q}, \mathbf{o}).
$$

第四步，代入 $(\widehat{T}_5 \chi_1)(\mathbf{q}) = \sum_{r \in S_5}\bigl(4\kappa(\mathbf{q}\cdot r, \mathbf{o}) - 1\bigr)$ 即得

$$
(\widehat{T}_5 \chi_1)(\mathbf{q})
\equiv 4\left(\frac{8}{5} - \frac{2}{5}\kappa(\mathbf{q}, \mathbf{o})\right) - \frac{30}{5}
\equiv \frac{2}{5} - \frac{8}{5}\kappa(\mathbf{q}, \mathbf{o})
\equiv -\frac{2}{5}\bigl(4\kappa(\mathbf{q}, \mathbf{o}) - 1\bigr)
= -\frac{2}{5}\chi_1(\mathbf{q}).
$$

完整证明由 Lean 内核检查。
:::

由 [@thm-ch15-hecke-t5-chi1-eigenvalue] 锁定普适本征值 $\widehat{\lambda}_1 = -\frac{2}{5}$ 后，将之代入 $p = 5$ 处的无复数有理拉马努金二次型门槛 $4p - \widehat{\lambda}_1^2 = 20 - (-2/5)^2$，其精确正定裕度同样在使用 `OmegaInit` 与 `OmegaMath` 的 D5 声明中冻结（`strict_omega.axioms: []`）：

::: {.theorem #thm-ch15-hecke-t5-ramanujan-margin title="模方 5 自旋 1 壳层有理拉马努金正定裕度定理" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.heckeT5_ramanujan_margin"}
所引 D5 声明的严格端记录为 `strict_omega.axioms: []`。模方 $5$ 自旋 $1$ 壳层的无复数有理拉马努金裕度在 `Omega.IntRatio` 等价与严格序下同时满足

$$
20 - \left(-\frac{2}{5}\right)^2 \;\equiv\; \frac{496}{25}
\qquad \text{且} \qquad
0 < \frac{496}{25}.
$$

:::

::: {.proof}
在有号精确比值 `Omega.IntRatio` 中，直接由整数算术算出 $(-2/5)^2 \equiv 4/25$，进而 $20 - 4/25 = (20 \cdot 25 - 4)/25 = 496/25$，交叉相乘即证等价；又因分子 $496 > 0$、分母 $25 > 0$，由有号比值严格序定义立得 $0 < 496/25$。完整证明由 Lean 内核检查。
:::

换算为归一化算子 $T_5 = \frac{1}{6}\widehat{T}_5$，自旋 $1$ 壳层的归一化本征值为 $\lambda_1 = -\frac{1}{15}$，对应归一化裕度 $5 - 9\lambda_1^2 = 5 - \frac{1}{25} = \frac{124}{25} > 0$；甚至连 $V_1$ 上的 $3 \times 3$ 伴随矩阵求和 $\sum_{r \in S_5} R(r) = -\frac{2}{5} I_3$（由[第十四章](ch14-adelic-closure-and-hurwitz-primes.md) [@ex-ch14-mod5-rank1-free-group] 的三对矩阵对角和 $10 - 6 - 6 = -2$ 直接读出，`手工推导`）都与 [@thm-ch15-hecke-t5-chi1-eigenvalue] 丝丝入扣！

::: {.example #ex-ch15-pointwise-chi1-check title="逐点整数验算：在一般四元数 q = (3, 1, −2, 4) 上复核模方 5 特征标恒等式"}
任取不含对称性的非零整四元数 $\mathbf{q} = (3, 1, -2, 4) \in \mathbb{Z}^4$，逐项直观核验 [@thm-ch15-hecke-t5-chi1-eigenvalue]（`手工推导`）：

- 原态模方 $\|\mathbf{q}\|^2 = 3^2 + 1^2 + (-2)^2 + 4^2 = 30$，射线保真度 $\kappa(\mathbf{q}, \mathbf{o}) = \frac{9}{30} = \frac{3}{10}$，特征标 $\chi_1(\mathbf{q}) = 4\cdot\frac{3}{10} - 1 = \frac{1}{5}$。
- 六枚右乘标量分量分别为：$w - 2x = 1$、$w + 2x = 5$、$w - 2y = 7$、$w + 2y = -1$、$w - 2z = -5$、$w + 2z = 11$。
- 平方和：$1^2 + 5^2 + 7^2 + (-1)^2 + (-5)^2 + 11^2 = 1 + 25 + 49 + 1 + 25 + 121 = 222$，与公式 $8(30) - 2(9) = 240 - 18 = 222$ 完全吻合。
- 除以 $5\|\mathbf{q}\|^2 = 150$ 得 $\sum_{r\in S_5}\kappa(\mathbf{q}\cdot r, \mathbf{o}) = \frac{222}{150} = \frac{37}{25}$，进而

$$
(\widehat{T}_5\chi_1)(\mathbf{q}) = 4 \cdot \frac{37}{25} - 6 = \frac{148 - 150}{25} = -\frac{2}{25} = -\frac{2}{5} \cdot \frac{1}{5} = -\frac{2}{5}\chi_1(\mathbf{q}).
$$

:::

## 15.4 模方 5 球面谐波壳层迹表与双分拉马努金凯莱图 $X^{5,13}$

在整数自旋 $\ell$ 处，记 $V_\ell=\operatorname{Sym}^{2\ell}(\mathbb C^2)$ 为一份维数 $2\ell+1$ 的不可约表示。右平移在球面矩阵系数的一侧作用，因此这份表示的每个本征值在三维球面的整个 $2\ell$ 次谐波空间中重复 $2\ell+1$ 次。六枚归一化提升的标量坐标同为 $1/\sqrt5$（[@thm-ch14-lps-norm-five]）。标量偶次切比雪夫序列从 $E_0(\kappa)=1$、$E_1(\kappa)=4\kappa-1$ 开始，并满足 $E_{n+2}(\kappa)=(4\kappa-2)E_{n+1}(\kappa)-E_n(\kappa)$。在 $\kappa=1/5$ 处，以下冻结等式给出其整数分子递推。

::: {.theorem #thm-ch15-lps-hecke-trace-formula title="模方 5 标量特征标整数递推" lean="D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_trace_formula"}
这条 D5 声明的严格端记录为 `strict_omega.axioms: []`，官方端记录为 `axioms: ["propext"]`。记 $\mathrm{S5.averageCharacter}(n) := E_n(\tfrac{1}{5})$ 为偶次切比雪夫特征标在 $\kappa = \frac{1}{5}$ 处的 `FiniteRatio` 递推值，并记纯整数分子递推 $a_0 := 1$、$a_1 := -1$、$a_{n+2} := -6 a_{n+1} - 25 a_n$ 诱导的缩放比值代表元为 $\mathrm{S5.traceRepresentative}(n) := \mathrm{IntRatio.value}(a_n, 5^n)$。则对一切自然数 $n \in \mathbb{N}$，有号精确比值等价 `Omega.IntRatio.Equivalent` 普适成立：

$$
\bigl(\mathrm{S5.averageCharacter}(n)\bigr).\mathrm{toRatio}
\;\equiv\;
\mathrm{S5.traceRepresentative}(n) = \frac{a_n}{5^n}.
$$

:::

::: {.proof}
对自然数 $n$ 施行成对数学归纳，同时保持相邻两阶 $(n, n+1)$ 的等价归纳假设。初始两步 $n = 0$（$1 \equiv 1/5^0$）与 $n = 1$（$-1/5 \equiv -1/5^1$）均由定义直接闭合。归纳步中，利用递推系数 $4\cdot\frac{1}{5} - 2 \equiv -\frac{6}{5}$ 并将 $a_k / 5^k$ 分子分母同乘 $5^2 = 25$ 对齐至公分母 $5^{k+2}$，由 `Omega.IntRatio` 乘减同余即得 $(-\frac{6}{5})\frac{a_{k+1}}{5^{k+1}} - \frac{a_k}{5^k} \equiv \frac{-6 a_{k+1} - 25 a_k}{5^{k+2}} = \frac{a_{k+2}}{5^{k+2}}$。完整证明由 Lean 内核检查。
:::

将 [@thm-ch15-lps-hecke-trace-formula] 的无分母膨胀整数递推显式展开至前六个非平凡阶数 $n = 1, \dots, 6$，便得到下列六个标量递推值。

::: {.theorem #thm-ch15-lps-hecke-traces title="零公理模方 5 前六阶特征标递推值" lean="D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces"}
所引 D5 声明的严格端记录为 `strict_omega.axioms: []`。前六阶特征标迹代表元 $\mathrm{S5.traceRepresentative}(n)$ 在 `Omega.IntRatio` 下精确等于下列六枚有号分数（合取记为 `S5.traceTable`）：

$$
\begin{aligned}
\mathrm{S5.traceRepresentative}(1) &= -\frac{1}{5}, &
\mathrm{S5.traceRepresentative}(2) &= -\frac{19}{25}, &
\mathrm{S5.traceRepresentative}(3) &= \frac{139}{125}, \\
\mathrm{S5.traceRepresentative}(4) &= -\frac{359}{625}, &
\mathrm{S5.traceRepresentative}(5) &= -\frac{1321}{3125}, &
\mathrm{S5.traceRepresentative}(6) &= \frac{16901}{15625}.
\end{aligned}
$$

:::

::: {.proof}
按 $a_0 = 1$、$a_1 = -1$、$a_{n+2} = -6 a_{n+1} - 25 a_n$ 依次算出分子序列 $-1, -19, 139, -359, -1321, 16901$，并配以分母幂次 $5^1 = 5$ 至 $5^6 = 15625$，六条 `Omega.IntRatio` 等式逐条由定义归约直接闭合。完整证明由 Lean 内核检查。
:::

**从标量值到算子迹。** 冻结的递推和表格涉及精确比值。要把比值认作矩阵迹，取归一化生成元的二维定义表示的两个本征值 $\alpha,\beta$，有 $\alpha+\beta=2/\sqrt5$、$\alpha\beta=1$。它在 $\operatorname{Sym}^d(\mathbb C^2)$ 上的迹是 $\sum_{r=0}^d\alpha^{d-r}\beta^r=:h_d$。这串和从 $1,\alpha+\beta$ 起步，满足 $h_{d+2}=(\alpha+\beta)h_{d+1}-h_d$，因此 $h_d=U_d(1/\sqrt5)$。当 $d=2\ell$ 时，每枚生成元的迹都是 $E_\ell(1/5)$。由迹的线性性，$\operatorname{Tr}(T_5|_{V_\ell})=E_\ell(1/5)$，$\operatorname{Tr}(\widehat T_5|_{V_\ell})=6E_\ell(1/5)$。这一步表示论推导给出了所有整数自旋上的迹等式。

::: {.figure src="ch15-hecke-p5-gap"}
**模方 5 的特征标恒等式与六个壳层的谱半径。** 左图的六项和作用在 $\chi_1$ 上，本征值为 $-2/5$，裕度为 $496/25$。右图是六项平均在 $V_1,\dots,V_6$ 上的谱半径，均低于虚线 $\sqrt5/3$。图上的值来自齐次多项式模 $x^2+y^2+z^2$ 的作用矩阵所给出的有理夹界。
:::

由上面的迹推导和冻结的六个标量值可得两列迹。最后一列的谱界另由下文的矩阵验算给出。

| 自旋壳 $V_\ell$ | 维数 $2\ell + 1$ | 归一化迹 $\operatorname{Tr}(T_5|_{V_\ell}) = E_\ell(1/5)$ | 赫克和迹 $\operatorname{Tr}(\widehat{T}_5|_{V_\ell})$ | 谱结构与有理界 $9\lambda^2 < 5$ 核验 |
| :---: | :---: | :---: | :---: | :--- |
| $V_1$ | $3$ | $-\dfrac{1}{5}$ | $-\dfrac{6}{5}$ | 三重 $\lambda = -\frac{1}{15}$（$\widehat{\lambda} = -\frac{2}{5}$），$9\lambda^2 = \frac{1}{25} < 5$（见 [@thm-ch15-hecke-t5-chi1-eigenvalue]、[@thm-ch15-lps-ramanujan-margins]） |
| $V_2$ | $5$ | $-\dfrac{19}{25}$ | $-\dfrac{114}{25}$ | 三重 $\lambda = -\frac{37}{75}$（$\widehat{\lambda} = -\frac{74}{25}$）与二重 $\lambda = \frac{9}{25}$（$\widehat{\lambda} = \frac{54}{25}$），$9\lambda^2 \in \{\frac{1369}{625}, \frac{729}{625}\} < 5$（见 [@thm-ch15-lps-ramanujan-margins]、[@thm-ch15-lps-degree-four-eigenbasis]） |
| $V_3$ | $7$ | $\dfrac{139}{125}$ | $\dfrac{834}{125}$ | 递推 $-\frac{6}{5}(-\frac{19}{25}) - (-\frac{1}{5}) = \frac{139}{125}$；全部本征值严格满足 $9\lambda^2 < 5$ |
| $V_4$ | $9$ | $-\dfrac{359}{625}$ | $-\dfrac{2154}{625}$ | 递推 $-\frac{6}{5}(\frac{139}{125}) - (-\frac{19}{25}) = -\frac{359}{625}$；全部本征值严格满足 $9\lambda^2 < 5$ |
| $V_5$ | $11$ | $-\dfrac{1321}{3125}$ | $-\dfrac{7926}{3125}$ | 递推 $-\frac{6}{5}(-\frac{359}{625}) - \frac{139}{125} = -\frac{1321}{3125}$；全部本征值严格满足 $9\lambda^2 < 5$ |
| $V_6$ | $13$ | $\dfrac{16901}{15625}$ | $\dfrac{101406}{15625}$ | 递推 $-\frac{6}{5}(-\frac{1321}{3125}) - (-\frac{359}{625}) = \frac{16901}{15625}$；全部本征值严格满足 $9\lambda^2 < 5$ |

进一步地，不仅整数壳 $V_1, V_2$，连包含半整数自旋在内的全部前四层非平凡对称幂壳层 $\mathrm{Sym}^d(\mathbb{C}^2)$（次数 $d = 1, 2, 3, 4$，对应自旋 $j = \frac{d}{2} \in \{\frac{1}{2}, 1, \frac{3}{2}, 2\}$ 与维数 $d + 1 \in \{2, 3, 4, 5\}$）也都在零公理内核中被彻底算清。方法极为巧夺天工：暂不除以 $\sqrt{5}$，让每枚生成元 $g = (w, x, y, z) \in S_5$ 以高斯整矩阵 $M_g = \bigl(\begin{smallmatrix} w + ix & y + iz \\ -y + iz & w - ix \end{smallmatrix}\bigr)$（迹为 $2$、行列式为 $5$）作用在齐次单项式基 $u^{d-r} v^r$ 上；六枚生成元求和后全部虚部精确对消为纯整数矩阵，而归一化因子的平方 $(\sqrt{5})^{2d} = 5^d$ 恰好成为纯整数分母！

::: {.theorem #thm-ch15-lps-ramanujan-margins title="模方 5 低自旋对称幂整数矩阵与拉马努金正定裕度定理" lean="D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_ramanujan_margins"}
所引 D5 声明的严格端记录为 `strict_omega.axioms: []`。设 `shell : S5.Shell` 遍取前四层非平凡对称幂壳层 `degreeOne`、`degreeTwo`、`degreeThree`、`degreeFour`（次数 $d = 1, 2, 3, 4$，对应自旋 $j = \frac{1}{2}, 1, \frac{3}{2}, 2$），`branch : Bool` 标记谱分支（在 $d = 4$ 处区分正负两支）。则对每一组 `(shell, branch)`，以下两项同时成立。

**（一）整数矩阵精确匹配（`S5.MatrixMatches shell`）。** 在单项式基下，六枚未归一化高斯整矩阵 $M_g$（$g \in S_5$）诱导的对称幂之和的每个矩阵元都严格等于虚部为零的纯整数矩阵元 `S5.matrixEntry shell`，四层壳矩阵依次为 $6 I_2$（$d = 1$）、$-2 I_3$（$d = 2$）、$-18 I_4$（$d = 3$）以及四次壳 $5 \times 5$ 对称整矩阵

$$
M^{(4)} = \begin{pmatrix}
-10 & 0 & 0 & 0 & 64 \\
0 & -74 & 0 & 0 & 0 \\
0 & 0 & 54 & 0 & 0 \\
0 & 0 & 0 & -74 & 0 \\
64 & 0 & 0 & 0 & -10
\end{pmatrix}.
$$

**（二）严格有理拉马努金正定裕度。** 记缩放整本征值为 $\lambda_{\mathrm{sc}} \in \{6, -2, -18\}$（分别对应 $d = 1, 2, 3$），并在 $d = 4$ 上按 `branch = false` 取 $+54$、按 `branch = true` 取 $-74$，记 $\mathrm{S5.squaredEigenvalue}(\mathrm{shell}, \mathrm{branch}) := \lambda_{\mathrm{sc}}^2 / 5^d$（依次为 $\frac{36}{5}, \frac{4}{25}, \frac{324}{125}, \frac{2916}{625}, \frac{5476}{625}$），则在 `Omega.IntRatio` 严格序下恒满足

$$
0 \;<\; 20 - \mathrm{S5.squaredEigenvalue}(\mathrm{shell}, \mathrm{branch}).
$$

:::

::: {.proof}
第一项通过 `S5.matrices_match` 对四层壳的全部 $2^2 + 3^2 + 4^2 + 5^2 = 54$ 个高斯整矩阵元逐一分情形展开，由六枚生成元共轭配对后的精确整数算术归约闭合。第二项先经通分恒等式 `S5.margin_eq_difference` 将 $20 - \lambda_{\mathrm{sc}}^2 / 5^d$ 写成公分母分数 $(20 \cdot 5^d - \lambda_{\mathrm{sc}}^2) / 5^d$，五条分支依次算出精确正定裕度 $\frac{64}{5}$、$\frac{496}{25}$、$\frac{2176}{125}$、$\frac{9584}{625}$ 与 $\frac{7024}{625}$，再由分子分母皆为正整数在 `Omega.IntRatio.Lt` 下逐支证正。完整证明由 Lean 内核检查。
:::

观察 [@thm-ch15-lps-ramanujan-margins] 呈现的奇妙分界：前三层壳（$j = \frac{1}{2}, 1, \frac{3}{2}$）的六生成元和矩阵都是纯数量矩阵（$6 I_2, -2 I_3, -18 I_4$），每个向量天然都是本征向量；唯有到了四次对称幂壳层 $d = 4$（对应五维自旋 $j = 2$ 壳层 $V_2$，在八面体对称下裂为 $E \oplus T_2$，$5 = 2 + 3$），首尾单项式 $u^4$ 与 $v^4$ 通过非对角元 $64$ 发生耦合。为在零公理内核中无遗漏地锁死 $+54$（二重）与 $-74$（三重）确已穷尽全部五维方向，库中显式构造了全部五条整数本征线以及无须除以 $2$ 的双倍整数基变换：

::: {.theorem #thm-ch15-lps-degree-four-eigenbasis title="四次对称幂壳层五条整数本征线与双倍基变换定理" lean="D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_degree_four_eigenbasis"}
所引 D5 声明的严格端记录为 `strict_omega.axioms: []`。记 $M^{(4)}$ 在 $\mathbb{Z}^5$（类型 `S5.DegreeFourVector`）上的线性作用为 `S5.degreeFourAction`。则以下两条结论同时成立。

**（一）五条精确整数本征线。** 对五元归纳类型 `S5.DegreeFourLine` 的全部五个构造子，对应的五条整向量均为 $M^{(4)}$ 的精确本征向量——`outerSum` $= (1, 0, 0, 0, 1)$ 与 `middle` $= (0, 0, 1, 0, 0)$ 属于分支 `false`（缩放本征值 $+54$）；`outerDifference` $= (1, 0, 0, 0, -1)$、`firstInterior` $= (0, 1, 0, 0, 0)$ 与 `lastInterior` $= (0, 0, 0, 1, 0)$ 属于分支 `true`（缩放本征值 $-74$）：

$$
\mathrm{S5.degreeFourAction}(\mathrm{line}.\mathrm{vector})
= \mathrm{S5.scaledEigenvalue}(\mathrm{degreeFour}, \mathrm{line}.\mathrm{negativeBranch}) \cdot \mathrm{line}.\mathrm{vector}.
$$

**（二）双向双倍基变换闭环。** 定义两个整线性映射 $D(v) := (v_0 + v_4,\, 2v_1,\, 2v_2,\, 2v_3,\, v_0 - v_4)$（`S5.doubledEigenCoordinates`）与 $F(v) := (v_0 + v_4,\, v_1,\, v_2,\, v_3,\, v_0 - v_4)$（`S5.fromEigenCoordinates`），则对任意整数五元组 $v = (v_0, v_1, v_2, v_3, v_4) \in \mathbb{Z}^5$ 均有

$$
F\bigl(D(v)\bigr) = 2v
\qquad \text{且} \qquad
D\bigl(F(v)\bigr) = 2v.
$$

:::

::: {.proof}
第一项对 `S5.DegreeFourLine` 的五条整向量逐一代入 $M^{(4)}$ 运算：首尾对称和与差分别给出 $-10 + 64 = +54$ 与 $-10 - 64 = -74$，三条内部坐标轴直接读出对角元 $-74, +54, -74$，五条等式均由定义归约闭合。第二项中，中间三个分量在两种复合下都直接变为 $2v_1, 2v_2, 2v_3$，而第 $0$ 与第 $4$ 分量在整环多项式求值器下分别化为 $(v_0 + v_4) + (v_0 - v_4) = 2v_0$ 与 $(v_0 + v_4) - (v_0 - v_4) = 2v_4$，从而双向复合严格等于 $2v$。完整证明由 Lean 内核检查。
:::

每枚归一化提升在 $\operatorname{Sym}^d$ 上的作用等于 $M_g$ 所诱导矩阵的 $5^{-d/2}$ 倍，因此 [@thm-ch15-lps-ramanujan-margins] 中的 $\lambda_{\mathrm{sc}}^2/5^d$ 正是球面和算子在这四层壳上的平方本征值：前三层由数量矩阵直接读出，第四层由上面的五条本征线给出（`手工推导`）。在 $V_2$ 上，球面和算子的本征值是二重的 $54/25$ 与三重的 $-74/25$，相加得 $-114/25=6(-19/25)$，恰好复核了上面的迹。对 $V_3,\dots,V_6$，把六枚未缩放的矩阵在 $d=2\ell$ 次单项式基下展开并相加，得 $H_d$。对称幂内积在该基下为 $W_d=\operatorname{diag}_{r=0}^d(1/\binom dr)$，球面和算子为 $5^{-d/2}H_d$。对 $d=6,8,10,12$，有理矩阵 $20\cdot 5^d W_d-H_d^{\mathsf T}W_dH_d$ 的顺序主子式逐个严格为正（精确 `NUM` 核验）。由 Sylvester 判据得到这四壳的严格谱界。

::: {.example #ex-ch15-hecke-window-conjugates title="谱窗内外的代数整数共轭根"}
整数邻接矩阵的特征多项式是首一整系数多项式。若一个本征值落在以 $-2/5$ 为中心、半径为 $1/8$ 的闭谱窗内，其代数共轭根也须进入谱中，且重数相同。两个互为反射的三次因子
$x^3-x^2-2x+1$ 与 $x^3+x^2-2x-1$ 的六个根提供了一个可直接检验的例子。令 $y=x^2$，三个平方值 $y_i$ 是 $y^3-5y^2+6y-1$ 的根。三次式在 $(19/100,1/5)$、$(3/2,8/5)$ 和 $(16/5,33/10)$ 的各对端点异号。仅第一个区间落在平方谱窗 $[121/1600,441/1600]$ 内，另两个区间在谱窗之外且位于 $[0,20]$ 内。

取 $N=71644981210233326310635361499670402766$。在 $\pm6$ 各赋质量 $1/N$，在六个共轭根各赋质量 $8/N$。其余质量可以布置为有限对称测度，支撑在拉马努金谱带内，严格避开两个反射闭谱窗，且全测度的前 $106$ 阶矩与六正则树的根返回矩相同。若要求两个谱窗都为空，同一 $N$ 下的矩条件无解。

记 $t_j$ 为树根长度 $2j$ 的返回游走数。从总质量为 $N$ 的平方推前测度中减去指定原子，所得矩泛函为

$$
L(y^j)=Nt_j-2\cdot36^j-16\sum_{i=1}^3 y_i^j,\qquad 0\le j\le53.
$$

三次式的牛顿恒等式给出整数幂和。记 $a=121/1600$、$b=441/1600$、$g=(y-a)(y-b)$。让 $w$ 取 $y$、$20-y$ 和 $g$ 的八种无平方因子乘积，检查满足 $\deg(wy^{i+j})\le53$ 的最大方阵 $L(wy^{i+j})$。精确算术给出全部正的顺序主子式（NUM）。省去六个原子的修正项后，$(20-y)g$ 对应的行列式为负。

在 $[0,a]\cup[b,20]$ 上非负的多项式可分解为上述权重乘以平方之和，次数上界保持不变。因式分解时，谱窗内的奇重根两两配对，将每个线性因子写成 $y-a$ 与 $y-b$ 的凸组合。外侧线性因子由 $y$ 与 $20-y$ 的非负线性组合给出，偶重根与正二次因子给出平方和。所得严格正性将剩余矩向量置于矩曲线凸包的内部，因此可在两个允许区间的内部选取有限个节点，再取平方根并作反射。每个谱窗内的单个指定根恰占八个重数单位。剩余原子的代数整数性及整数重数仍需证明。围长至少为 $108$ 能否迫使窗内有九个邻接本征值，仍是开放问题。
:::

::: {.example #ex-ch15-hecke-window-one-sided title="单侧树矩证书与围长 167"}
在围长至少为 $167$ 的任意有限六正则图中，开区间 $I=(11/40,111/250)$ 及其反射 $-I$ 各含至少 $N/10^5$ 个邻接本征值，按重数计，$N$ 是顶点数。两区间都避开 [@ex-ch15-hecke-window-conjugates] 中的六个共轭根。所需的反射对称性来自第十四章的六正则树。

设 $L$ 是树根的矩泛函。树的奇阶返回数为零，偶阶矩为 $L(x^{2j})=t_j$，其中 $t_0=1$，且 $t_k=\sum_{j=1}^k(6\cdot5^{j-1}/j)\binom{2j-2}{j-1}t_{k-j}$。首返游走除去首末两步后，其径向高度给出半长度为 $j-1$ 的 Dyck 路径。首次向外有 $6$ 种选择，其余向外步各有 $5$ 种选择。

取 $w(x)=(40x-11)(250x-111)$。令 $p_0=1$、$p_1=x$、$p_2=x^2-6$，并对 $k\ge2$ 取 $p_{k+1}=xp_k-5p_{k-1}$。这些多项式作用于树根单位向量后得到各层球面的指示向量。矩阵 $G_{ij}=L(wp_i p_j)$ 的下标为 $0\le i,j\le82$。精确有理消元（NUM）给出前 $82$ 个主元为正，第 $83$ 个为负。令 $H$ 为首个 $82$ 阶主块，$h$ 为第 $83$ 列的前 $82$ 项，取 $c=(-H^{-1}h,1)$。于是 $s=\sum_i c_ip_i$ 给出次数为 $166$ 的 $F=ws^2$，其期望为 $-E=c^{\mathsf T}Gc<0$。

在 $I$ 上，配方给出 $-w\le2500(111/250-11/40)^2$。令 $u=x/(2\sqrt5)$，利用 $p_k(x)=5^{k/2}(U_k(u)-U_{k-2}(u)/5)$（$k\ge2$）及 $|U_j(u)|\le(1-u^2)^{-1/2}\le21/20$，得 $|p_k(x)|\le(63/50)5^{k/2}$，此界也涵盖 $k=0,1$。用 $\sqrt5<9/4$ 即得 $-F\le M$，其中

$$
B=\sum_i |c_i|5^{\lfloor i/2\rfloor}(9/4)^{i\bmod2},
\qquad M=2500(111/250-11/40)^2(63B/50)^2 .
$$

有理数比较给出 $E/M>1/10^5$。长度至多 $166$ 的闭游走经消去相邻的往返步后必为空，否则会出现长度至多 $166$ 的圈。因此每个顶点的谱测度在 $166$ 阶以内与树矩一致。$F$ 在 $I$ 外非负，故每个顶点在 $I$ 的谱质量至少为 $E/M$。对 $F(-x)$ 使用同一论证，奇阶树矩为零保证期望仍为 $-E$，并给出 $-I$ 内的质量下界。对所有顶点求和就得到本征值计数。半径 $83$ 内的不回退路径端点互异，因而 $N\ge1+6(5^{83}-1)/4$，每个区间的计数都超过 $10^{53}$。
:::

这六枚生成元还给出一个有限算例。把 $S_5$ 模 $13$ 约化，经射影矩阵作用得到 **$2184$ 顶双分凯莱图 $X^{5,13}$**。

::: {.example #ex-ch15-x513-certificate title="2184 顶双分拉马努金凯莱图 $X^{5,13}$：围长 8 与精确有理正定移位证书"}
在有限域 $\mathbb{F}_{13}$ 中，存在满足 $i^2 \equiv -1 \pmod{13}$ 的元素（如 $i \equiv 5 \pmod{13}$，因 $5^2 = 25 \equiv -1$），将每个四元数 $(a, b, c, d)$ 映为矩阵 $\bigl(\begin{smallmatrix} a + b i & c + d i \\ -c + d i & a - b i \end{smallmatrix}\bigr) \in \mathrm{PGL}_2(\mathbb{F}_{13})$，其行列式恰为模方 $a^2 + b^2 + c^2 + d^2 = 5$。检验勒让德符号：$\mathbb{F}_{13}^\times$ 的非零平方元为 $\{1, 3, 4, 9, 10, 12\}$，不含 $5$，故 $\bigl(\frac{5}{13}\bigr) = -1$。由此逐项锁定 $X^{5,13} = \operatorname{Cay}(\mathrm{PGL}_2(\mathbb{F}_{13}), S_5)$ 的三大精确指标（`手工推导` / `NUM`）。

**双分结构与顶点数。** 因为 $\det = 5$ 为模 $13$ 二次非剩余，每枚生成元都在指数为 $2$ 的子群 $\mathrm{PSL}_2(\mathbb{F}_{13})$ 与其非平方陪集之间严格互换，从而生成一座 **$6$-正则双分图**，总顶点数为

$$
|\mathrm{PGL}_2(\mathbb{F}_{13})| = 13(13^2 - 1) = 13 \times 168 = 2184.
$$

左右两部各有 $|\mathrm{PSL}_2(\mathbb{F}_{13})| = 1092$ 个顶点，邻接矩阵具双分块形式 $A = \bigl(\begin{smallmatrix} 0 & B \\ B^\top & 0 \end{smallmatrix}\bigr)$，其中 $B \in \{0, 1\}^{1092 \times 1092}$ 满足每行每列和恒为 $6$。

**精确围长为 $8$ 的初等整数证明。** 图中的 $2k$ 长简单闭圈对应 $S_5$ 中长度为 $2k$ 的非空既约词，其整四元乘积 $(w, 13 x', 13 y', 13 z')$ 须满足 $w$ 为奇数、$x', y', z'$ 均为偶数且不全为零，故 $w^2 + 676(u^2 + v^2 + t^2) = 5^{2k}$（其中 $u^2 + v^2 + t^2 \ge 1$，因 $4 \cdot 13^2 = 676$）：

- $k = 1, 2$：$5^2 = 25 < 676$ 且 $5^4 = 625 < 676$，绝无 $2$-圈或 $4$-圈；
- $k = 3$：$5^6 = 125^2 = 15625$，须令 $169 \mid (125 - w)(125 + w)$（$0 < w < 125$）。由于 $\gcd(125 - w, 125 + w) \mid 250$ 与 $13$ 互素，只能 $169 \mid 125 + w$，唯一解 $w = 169 - 125 = 44$ 为**偶数**，与 $w$ 必为奇数矛盾，故绝无 $6$-圈；
- $k = 4$：$5^8 = 625^2 = 390625$，取奇数 $w = 625 - 2 \cdot 169 = 287$，得 $625^2 - 287^2 = 338 \cdot 912 = 676 \cdot 456 = 676(16^2 + 14^2 + 2^2)$，给出显式 $8$-圈见证 $(287, 416, 364, 52)$（模方精确等于 $390625 = 5^8$ 且不被 $5$ 整除）。因此 $X^{5,13}$ 的围长**精确等于 $8$**。

**精确有理正定移位证书。** $A$ 的本征值为 $\pm\sigma_i$，其中 $\sigma_i^2$ 是 $C:=B^\top B$ 的本征值。常值向量 $\mathbf{1} \in \mathbb{Q}^{1092}$ 对应平凡本征值 $\sigma_0^2 = 6^2 = 36$，而拉马努金界要求一切非平凡本征值满足 $\sigma_i^2 \le 4p = 20$。构造对称有理移位矩阵

$$
M := 20 I_{1092} - B^\top B + \frac{17}{1092} J_{1092},
$$

其中 $J_{1092} = \mathbf{1}\mathbf{1}^\top$。在平凡方向 $\mathbf{1}$ 上，由于 $J_{1092}\mathbf{1} = 1092\,\mathbf{1}$，精确移位为

$$
M\mathbf{1} = \left(20 - 36 + \frac{17}{1092}\cdot 1092\right)\mathbf{1} = (20 - 36 + 17)\mathbf{1} = \mathbf{1};
$$

在全部正交非平凡子空间 $\mathbf{1}^\perp$ 上，$J_{1092} v = 0$，故对本征值为 $\sigma_i^2$ 的 $C$ 的本征向量 $v$，有 $M v = (20 - \sigma_i^2) v$。精确核验先从恒等元遍历凯莱图，恰好遍历全部 $2184$ 个顶点，故图连通，$C$ 的本征值 $36$ 为单根。求 $e_0,Ce_0,C^2e_0,\dots$ 的首个有理线性关系，得到在 $e_0$ 上消去 $C$ 的 $28$ 次首一多项式。$\mathrm{PSL}_2(\mathbb F_{13})$ 在非平方侧的左平移可交换于 $C$，并且在该侧传递，故多项式消去全矩阵。除去单因子 $t-36$ 后，斯图姆根计数给出 $[19,\infty)$ 上零个根。由此得到移位不等式

$$
M = 20 I_{1092} - B^\top B + \frac{17}{1092} J_{1092} \;\succeq\; I_{1092}
$$

$B$ 的 $1091$ 个非平凡平方奇异值均满足 $\sigma_i^2<19$，对应的邻接本征值绝对值小于 $\sqrt{19}<2\sqrt5$。
:::

::: {.example #ex-ch15-hecke-window-order-176 title="由树矩保证的谱窗内本征值"}
围长至少为 $178$ 的有限六正则双分图，在 $(11/40,111/250)$ 及其反射区间各有一个邻接本征值。这一存在性已包含在 [@ex-ch15-hecke-window-one-sided] 的围长 $167$ 计数里，下面给出双分情形在平方变量上的另一份证书。两区间均位于半径为 $1/8$ 的赫克谱窗内，并避开 [@ex-ch15-hecke-window-conjugates] 的六个共轭根。事实上，三次式 $q(y)=y^3-5y^2+6y-1$ 在 $(12321/62500,441/1600)$、$(1,2)$ 和 $(3,4)$ 的端点分别异号。这三个区间已包含 $q$ 的全部根。

记 $t_j$ 为六正则树根长度为 $2j$ 的返回游走数，令 $L(y^j)=t_j$。在平方变量 $y=x^2$ 上取权重 $w(y)=(1600y-121)(62500y-12321)$。矩阵 $[L(wy^{i+j})]_{0\le i,j\le43}$ 的前 $43$ 个顺序主子式为正，第 $44$ 个为负（精确整数计算，NUM）。这些符号可由首次返回分解复算，初值取 $t_0=1$，对 $k\ge1$ 依次计算

$$
t_k=\sum_{j=1}^k \frac{6\cdot 5^{j-1}}{j}\binom{2j-2}{j-1}t_{k-j}.
$$

首次返回游走的头尾各一步，中间是一条半长为 $j-1$ 的迪克路径。首个外向步有 $6$ 种选择，其余外向步各有 $5$ 种。对矩阵做无分数消元即可得到主子式符号。负的主子式给出次数为 $43$ 的实多项式 $s$，使 $L(ws^2)<0$。因此，次数为 $176$ 的 $w(x^2)s(x^2)^2$ 在树谱下积分为负，而在两个反射开区间之外处处非负。

图上长度至多为 $176$ 的闭游走逐对消去相邻的反向边后必为空，否则会含有更短或等长的圈。因此这些游走在树覆叠中仍为闭游走，归一化邻接迹与树矩在所需次数内一致。负的积分迫使谱在两开区间的并集内有质量，双分对称性再保证每个区间都有本征值。证书只用到这些矩与反射对称性。
:::

::: {.example #ex-ch15-hecke-window-moment-lifting title="六正则树的有限矩与赫克谱窗"}
第十四章的自由群有三个自由生成元。把它们和各自的逆元用作边标号，所得凯莱图是一棵六正则树。设 $t_j$ 是树根长度为 $2j$ 的返回游走数。围长至少为 $108$ 的六正则双分图，其归一化邻接谱矩与树矩在 $106$ 阶以内一致。考虑以球面壳层本征值 $-2/5$ 为中心、半径为 $1/8$ 的闭谱窗。即使给定这些矩、拉马努金谱带和在 $\pm6$ 各为 $1/N$ 的质量，窗内质量仍可以只有 $8/N$。

具体地，令 $N_0=71644981210233326310635361499670402764$。在 $N_0$ 以上的前 $6025$ 个偶数 $N$ 上，存在满足上述条件的有限对称有理谱测度。两个对称窗内的全部质量集中在 $\pm2/5$，各为 $8/N$。对这组固定窗内原子，最大的可行偶数是 $N_0+12050$。要求两窗均为空时，$N_0$ 上的矩可行，而 $N_0+2$ 起已不可行。

精确计算使用 $z=25x^2$。从总质量为 $N$ 的推前测度中扣除平凡原子和窗内原子后，剩余矩泛函满足

$$
L_N(z^j)=N25^jt_j-2\cdot900^j-16\cdot4^j,\qquad 0\le j\le53.
$$

令 $g=(64z-121)(64z-441)$。在 $N_0+2$ 和 $N_0+12050$ 上，由 $z$、$500-z$ 与 $g$ 的八种无平方因子乘积 $w$ 得到的矩阵 $L_N(wz^{i+j})$ 全部正定，矩阵取满足 $\deg(wz^{i+j})\le53$ 的最大方阵。这些形式涵盖补集 $[0,121/64]\cup[441/64,500]$ 上的非负多项式。将闭缺口内的奇重实根配对并提取平方因子可将这类多项式表示为加权平方和，次数无需增加。严格正性给出矩曲线凸包的内点，因而可取位于两区间内部的有理平方节点和有理权重。矩阵对 $N$ 仿射，故两端之间同样可行。在下一个偶数上，权重 $(500-z)g$ 对应矩阵的行列式为负，沿相应负方向的二次型在更大的 $N$ 上继续为负。

该算例采用矩测度模型。邻接谱还要求本征值为代数整数并具有整数重数。窗中心 $\pm2/5$ 是非整数有理数。单凭围长至少为 $108$ 的条件能否保证图的邻接谱在该窗内含有九个本征值，仍是开放问题。

当围长达到 $178$ 时，同一棵树的矩还能给出随顶点数增长的谱计数下界。设 $N$ 为有限六正则双分图的顶点数。在 $(11/40,111/250)$ 及其反射区间内，按重数计的邻接本征值各至少有 $29N/10^6$ 个。按 [@ex-ch15-hecke-window-conjugates] 的三次式，在 $(12321/62500,441/1600)$、$(1,2)$ 和 $(3,4)$ 的两端逐一验得异号。这三个区间容纳全部平方值，所以两个较窄的谱窗避开了那六个共轭根。

令 $a=121/1600$、$d=12321/62500$、$w(y)=(1600y-121)(62500y-12321)$，以及 $L(y^j)=t_j$。定义树的球层多项式 $p_0=1$、$p_1=x$、$p_2=x^2-6$，对 $k\ge2$ 令 $p_{k+1}=xp_k-5p_{k-1}$。对树的邻接算子 $A$，$p_k(A)\delta_o$ 是距根 $o$ 为 $k$ 的球层指示向量。令 $r_j(x^2)=p_{2j}(x)$，构成矩阵 $G_{ij}=L(wr_i r_j)$（$0\le i,j\le43$）。取 $c_{43}=1$ 并解 $(Gc)_i=0$（$i<43$），得到 $s=\sum_{j=0}^{43} c_jr_j$。令 $E=-L(ws^2)$、$B=\sum_{j=0}^{43}|c_j|5^j$。精确消元给出 $E/(2M)>29/10^6$（NUM），其中 $M=10^8(d-a)^2(3B)^2/4$。复算可从 $t_0=1$ 开始，用首次返回分解可得

$$
t_k=\sum_{j=1}^{k}\frac{6\cdot5^{j-1}}{j}\binom{2j-2}{j-1}t_{k-j}
$$

由此可逐项求得 $G$。二项式计数的是首次返回游走在去掉头尾各一步后的迪克路径。

函数 $F(x)=w(x^2)s(x^2)^2$ 在这两个开区间之外非负。在区间内，$-w(x^2)\le10^8(d-a)^2/4$，而 $|p_{2j}(x)|\le3\cdot5^j$。后一界来自递推式 $p_k(x)=5^{k/2}(U_k(t)-U_{k-2}(t)/5)$（$k\ge2$，$t=x/(2\sqrt5)$），以及第二类切比雪夫多项式满足 $|U_k(t)|\le2$ 当 $|t|\le1/2$，故 $-F\le M$。由于 $F$ 的次数为 $176$，围长保证 $F$ 在归一化邻接谱上的期望等于树上的 $-E$。两个谱窗的并集因此至少承载 $E/M$ 的质量，双分对称性使两窗平分这部分质量。半径 $88$ 的树球嵌入此图，给出 $N\ge 1+6(5^{88}-1)/4$。即使取这个顶点数下界，每个区间内的本征值数也超过 $10^{57}$。

:::

::: {.example #ex-ch15-hecke-window-order-204 title="越过指定谱点的 204 阶矩证书"}
仍取 [@ex-ch15-hecke-window-moment-lifting] 中半径为 $1/8$ 的两扇对称谱窗。令 $y=x^2$，$a=121/1600$，$b=441/1600$。三次多项式 $q(y)=y^3-5y^2+6y-1$ 在 $(a,b)$、$(1,2)$、$(3,4)$ 各有一根，代入端点即可核对变号。因此 $q(x^2)$ 的六个根中，每扇窗内恰有一个。现在允许这六点各自承载任意非负质量，考察窗内其余位置能否全部空出。

取 $w(y)=(1600y-121)(1600y-441)q(y)^2$，令 $L(y^j)=t_j$。计算 $H=(L(wy^{i+j}))_{0\le i,j\le47}$ 时，可用首次返回游走数

$$
f_j=6\cdot5^{j-1}\frac{1}{j}\binom{2j-2}{j-1},\qquad
t_0=1,\qquad t_k=\sum_{j=1}^{k} f_j t_{k-j}.
$$

无分数整数消元给出前 $47$ 个顺序主子式均为正，第 $48$ 个为负（精确计算）。由此存在次数为 $47$ 的有理多项式 $s$ 使 $L(ws^2)<0$。在该族内，次数更低的 $s$ 均不能给出负值。以 $x$ 为变量，$w(x^2)s(x^2)^2$ 的次数为 $204$。

在两扇开谱窗之外，该多项式处处非负，在六个指定根上为零。因此，凡与树矩匹配到 $204$ 阶的正谱测度，必在开窗内的某个其他点有正质量。特别地，围长至少为 $206$ 的六正则双分图在每扇开窗内都至少有一个异于指定根的邻接本征值。图的归一化谱迹满足所需矩等式，双分性把一个本征值反射到另一扇窗。证书对任意六点质量成立，且不需要拉马努金谱带假设。
:::

## 15.5 卷五收束与交互工作台检视

第五卷从有限算术走到 $S_5$ 所给出的六个有理旋转，即$F_3$ 的三个自由生成元及其逆元。这六枚旋子在球面上给出检验混合谱界的有理判据。冻结的标量与低阶矩阵等式、更高的有限壳层计算、有限图的移位证书，各自钉住同一图景中的一处精确读数。

::: {.example #ex-ch15-hecke-window-root-multiplicities title="固定顶点数参数下六个共轭根的重数范围"}
设 $t_j$ 为第十四章的 $6$-正则自由树上从根出发、走 $2j$ 步回到根的闭游走数。取 $N=71644981210233326310635361499670402766$，寻找直到 $106$ 阶都与树的根谱矩相同的有限对称概率测度。令 $\pm6$ 各带质量 $1/N$，多项式 $x^6-5x^4+6x^2-1$ 的六个根各带质量 $m/N$。其余原子都在 $[-2\sqrt5,2\sqrt5]$ 内，并避开闭区间 $[-21/40,-11/40]$ 及其镜像。三种不同的平方值分别落在 $(19/100,1/5)$、$(3/2,8/5)$、$(16/5,33/10)$ 内，可由三次式 $y^3-5y^2+6y-1$ 在端点的符号逐一核定。因此两个窗口各有一根，各带质量 $m/N$。

对整数 $m\ge0$，精确计算给出的可行范围是 $1\le m\le1728487795565110806223610167725825077$。在这个 $N$ 下，两个窗口都为空时已无法匹配这些矩，而每个共轭根各放一份质量 $1/N$ 就足以恢复可行性。

写 $y=x^2$，以 $y_i$ 表示三个不同的平方值。扣除指定原子后，以 $1/N$ 为质量单位的剩余矩为
$$
L_m(y^j)=Nt_j-2\cdot36^j-2m\sum_{i=1}^{3} y_i^j,\qquad 0\le j\le53.
$$
令 $a=121/1600$、$b=441/1600$、$g=(y-a)(y-b)$。对 $y$、$20-y$ 和 $g$ 的每个无平方因子乘积 $w$，检验矩阵 $L_m(wy^{i+j})$，截取到所用多项式的次数不超过 $53$。每个顺序主子式至多是 $m$ 的三次式，因为三个平方值各给出一项秩一修正。用四点插值定位端点，再直接核验相邻整数。两个可行端点的八个矩阵均正定。$m=0$ 时，权 $(20-y)g$ 的矩阵有负方向。上端之外的第一个整数处，权 $y$ 的矩阵有负方向。各矩阵随 $m$ 仿射变化，故正定性覆盖两个可行端点之间的整个区间，两端的负方向分别排除外侧整数。

次数不超过 $53$ 且在 $[0,a]\cup[b,20]$ 上非负的多项式可分解为由这八种权加权的平方和，且不提高次数。把闭间隙内的奇重根配对，将每个线性因子写成端点因子的凸组合。区间外的因子用 $y$ 与 $20-y$ 表示，偶重根并入平方。八个矩阵严格正定时，分离超平面判据将归一化剩余矩向量置于矩曲线凸包内部，因此可取有限个节点，避开两个窗口的端点和已指定的根。对每个平方节点取正负平方根即可恢复对称测度。剩余原子的代数整数性、整数重数以及图邻接矩阵实现仍有待验证。
:::

::: {.example #ex-ch15-hecke-window-unbounded-count title="允许重数增长时的有限树矩"}
把谱变量记为 $x$。一张围长至少为 $108$ 的连通六正则二分图，其归一化邻接矩与六正则自由树的根矩在 $106$ 阶以内相同。考察这些矩容许哪些有限对称概率测度。令 $I=[-21/40,-11/40]$，在 $\pm6$ 各放质量 $1/N$，在 $x^6-5x^4+6x^2-1$ 的六个根各放质量 $m/N$，其余原子位于拉马努金带内、两个闭窗 $I$ 与 $-I$ 之外。六根是代数整数。它们的平方是 $y^3-5y^2+6y-1$ 的三根，分别落在 $(19/100,1/5)$、$(3/2,8/5)$、$(16/5,33/10)$，故每个窗恰有一个指定根。

取 $N_*=71644981210233326310635361499670402766$。每个偶数 $N\ge N_*$ 都容许这样的有限测度，只须选取整数重数 $m=8+\lfloor(N-N_*)/100\rfloor$。每个窗的质量随 $N$ 增长趋于 $1/100$。

令 $y=x^2$，$t_j$ 为根处长度 $2j$ 的闭步数，$S_j$ 为三个平方值 $y_i$ 的 $j$ 次幂和，其中 $y_i$ 是上面三次多项式的根。扣除指定原子后，以 $1/N$ 为质量单位的矩是 $L_{N,m}(y^j)=Nt_j-2\cdot36^j-2mS_j$，其中 $0\le j\le53$。设 $a=121/1600$、$b=441/1600$、$g=(y-a)(y-b)$。取 $y$、$20-y$、$g$ 的八种无平方因子乘积 $w$，对满足 $2d+\deg w\le53$ 的最大 $d$ 检验矩阵 $[L_{N,m}(wy^{i+j})]_{0\le i,j\le d}$。在 $(N_*,8)$ 与 $(N_*+98,8)$，所有首要主子式均为正（精确算术，NUM）。每当 $N$ 加 $100$、$m$ 加 $1$，矩序列的增量为 $100t_j-2S_j$，用这个序列算出的八个矩阵同样正定。由仿射性，两个起点之间的矩阵都正定。每个偶数 $N\ge N_*$ 都可以从这个区间内的某个偶数用上述步长得到。

正定性给出有限测度的存在。将 $[0,a]\cup[b,20]$ 上非负的多项式因式分解，把闭缺口内的奇重根两两配对，可将每对因式的乘积写成端点因式平方与 $g$ 的非负组合。外侧实根的定向因式是 $y$ 和 $20-y$ 的非负组合。吸收平方及正的实二次因式后，得到由上述八种 $w$ 加权的平方和，次数保持在原次数以内。于是归一化后的剩余矩向量位于矩曲线凸包的内部。两段区间的内部各取稠密节点，去掉指定根的平方，仍能表示该内部向量。取节点平方根的两个符号即可恢复对称性。剩余原子的代数整性与整数重数，以及这些测度能否由图邻接谱实现，仍有待检验。
:::

::: {.example #ex-ch15-hecke-window-moment-108 title="六个指定谱点下的 108 阶树矩"}
取区间 $[-21/40,-11/40]$ 及其关于原点的反射。设 $N$ 为偶数，考虑有限对称概率测度，其矩在 $108$ 阶以内与六正则树邻接算子在根处的矩相同。测度在 $\pm6$ 各有质量 $1/N$，在 $x^6-5x^4+6x^2-1$ 的六个根上各有质量 $m/N$，其中 $m$ 为非负整数。其余原子位于 $[-2\sqrt5,2\sqrt5]$，避开两个闭窗口和六个指定根。每个窗口恰含一个指定根。对一切充分大的偶数 $N$，取 $m=\lfloor N/100\rfloor$ 即可在这个矩模型中实现上述条件。

令 $y=x^2$，$K=[0,a]\cup[b,20]$，其中 $a=121/1600$、$b=441/1600$，并令 $g(y)=(y-a)(y-b)$。记 $t_j$ 为树根处长度 $2j$ 的闭步行数，$S_j$ 为 $y^3-5y^2+6y-1$ 三个根的 $j$ 次幂和。三次多项式在 $(a,b)$、$(1,2)$ 和 $(3,4)$ 的端点间各变号一次，故恰有一个平方值落在缺口内。扣除指定原子后，剩余矩为 $t_j-2\cdot36^j/N-2(m/N)S_j$。它们趋于泛函 $L(y^j)=t_j-S_j/50$，其中 $0\le j\le54$。

对 $y$、$20-y$ 和 $g$ 的每个无平方因子乘积 $w$，取 $2d+\deg w\le54$ 所允许的最大整数 $d$。精确有理运算（NUM）给出八个矩阵 $[L(wy^{i+j})]_{0\le i,j\le d}$ 的顺序主子式全为正。可按首次返回根处递推计算 $t_j$，长度 $2k$ 的首次返回数为 $6\cdot5^{k-1}\binom{2k-2}{k-1}/k$。幂和从 $(S_0,S_1,S_2)=(3,5,13)$ 出发，满足 $S_{j+3}=5S_{j+2}-6S_{j+1}+S_j$。若取 $m=0$，则树矩对应的 $g$ 矩阵在前 $26$ 个正主元之后出现负主元。扣除 $\pm6$ 的贡献只会使这一负方向更负，因为 $g(36)>0$。

取 $m=\lfloor N/100\rfloor$ 时，严格正定性在充分大的 $N$ 下保持。$K$ 上非负且次数至多 $54$ 的非零多项式，可在同一次数上界内写成这八种权重乘平方的和。将闭缺口中的奇重数根配对，每对因子之积是 $g$ 与两个端点平方因子的非负组合。外侧线性因子由 $y$ 和 $20-y$ 非负组合给出，正的不可约二次因子是平方和，支撑内部的根具有偶重数。因此，归一化后的剩余矩严格位于 $K$ 上矩曲线的凸包内部，可以用两个分支内部有限多个节点表示，并避开三个指定的平方值。将每个节点的质量平分给其正负平方根，便得到所需测度。剩余谱点的代数整性、整数重数和图邻接实现仍有待确定。
:::

::: {.film src="the-norm-five-gap"}
**六枚模方为 5 的整四元数，一条平方后的有理不等式，一道用分数就能核验的谱隙（2 分 52 秒）。** 青色与品红的六枚旋子 $1\pm2i$、$1\pm2j$、$1\pm2k$ 围绕琥珀色的点 $q$，把拉马努金界平方成 $20-\widehat\lambda^2\ge0$。佐武参数对 $u_1,u_2$ 随 $\widehat\lambda$ 在单位圆上滑动，越过 $2\sqrt5$ 时离开圆周，$2\times2$ 托普利茨行列式 $(20-\widehat\lambda^2)/5$ 随之变号（手工推导）；绿色标签对应一般判据 [@thm-ch15-toeplitz-circle]。边界一幕分出已冻结结论、文献中的全谱界与本书的模型诠释（紫色），以及开放问题（红色），对应 [@rem-ch15-rh-epistemology]。在 $q=(2,1,3,-1)$ 处，六个标量部分 $0,4,-4,8,4,0$ 的平方和为 $112$，得 $\widehat T_5\chi_1(q)=-2/75=-\tfrac25\chi_1(q)$（屏幕计算），绿色标签指向 [@thm-ch15-hecke-t5-chi1-eigenvalue] 与 [@thm-ch15-hecke-t5-ramanujan-margin]。柱状图给出 $E_\ell(1/5)$ 的六个精确分数（[@thm-ch15-lps-hecke-trace-formula]、[@thm-ch15-lps-hecke-traces]），把它们认作壳层迹的一步标为论证；四次矩阵首尾两角的 $64$ 以琥珀色标出，五条本征线与裕度见 [@thm-ch15-lps-ramanujan-margins]、[@thm-ch15-lps-degree-four-eigenbasis]。最后一幕画出 $X^{5,13}$ 半径 $3$ 的树状邻域与一条琥珀色 $8$ 圈（屏幕计算），平方奇异值小于 $19$ 取自 [@ex-ch15-x513-certificate] 的精确证书。
:::

规范集 $S_5$ 的平均在 $\mathrm{SO}(3)$ 的零均值空间上满足上述拉马努金界（Lubotzky、Phillips 与 Sarnak 的文献结果）。有号 $S^3$ 前四次壳层的冻结矩阵给出了另一组有限信息。若观察者把这三个自由生成元及其逆元组成的有理右分式当作程序指令，会发生什么？[第十六章](ch16-omega-fractran-and-nonabelian-stack.md)由此把 Conway 的标量 FRACTRAN 推广到非阿贝尔旋量机 $\Omega\text{-FRACTRAN}$。 第六卷从这里开始。下方的交互实验把模方 $5$ 的赫克谱隙与旋子指令栈放在一起。

::: {.viz src="omega-math-workbench" preset="hecke-p5-and-omega-fractran" height="520"}
**模方 5 赫克谱隙与 $\Omega\text{-FRACTRAN}$ 旋子栈联动实验卡（`hecke-p5-and-omega-fractran`）。** 交互调节任意非零整四元数测试态 $\mathbf{q} = (w, x, y, z)$（默认 `(2, 1, 3, -1)`），观察六枚模方 $5$ 赫维茨素旋子 $S_5$ 跃迁与精确本征恒等 $(\widehat{T}_5 \chi_1)(\mathbf{q}) = -\frac{2}{5}\chi_1(\mathbf{q})$、拉马努金有理正定裕度 $4\cdot 5 - (-\frac{2}{5})^2 = \frac{496}{25} > 0$（以及 $\chi_2$ 在六跃迁和下分裂为多条比值而非单一标量本征函数的对照）；一键切换至 $\Omega\text{-FRACTRAN}$ 整除门模式，即可现场核对同模方非对易态 `XY` 放行与 `YX` 阻断，直接衔接第五卷与第六卷。
:::
