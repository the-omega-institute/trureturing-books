# 第十五章 无复数赫克—拉马努金有理正定判据与模方 5 谱隙

[第十四章](ch14-adelic-closure-and-hurwitz-primes.md)为模 $4$ 余 $1$ 的奇素数 $p$ 选出一组规范的、共轭配对的模方 $p$ 素旋子。在 $p=5$ 时，从 $S_5$ 的三对共轭旋子中各取一枚，所得三个有理旋转自由生成 $F_3$，另三枚给出各自的逆旋转。自由生成保证既约词永不碰撞。要衡量取平均之后三维球面上的函数混合有多快，还得考察球面赫克算子的谱。

把拉马努金界平方，便得到一条有理半正定判据。对实本征值，有限托普利茨判据又把它接到单位圆上。回到规范的 $S_5$，零公理定理给出 $\chi_1$ 的逐点本征值 $-2/5$ 和裕度 $496/25$、所有整数自旋的标量特征标递推，以及对称幂次数 $1$ 至 $4$ 的精确矩阵数据。本章把特征标递推接到谐波算子的迹上，再逐层核验六个整数自旋壳，最后转向有限双分图 $X^{5,13}$。

## 15.1 球面赫克算子与无复数有理拉马努金半正定判据

沿用[第十章](ch10-peter-weyl-rational-spin-shells.md)和[第十一章](ch11-pi-free-haar-integration.md)，在实单位三维球面 $S^3$ 上取归一化哈尔测度。有理系数多项式的限制构成各次谐波壳层 $\mathcal H_j(\mathbb Q)$ 的代数直和，其中次数为 $d=2j$，$d\in\mathbb N$，包括奇数次数。阶乘哈尔公式给出有理内积。$j=0$ 的壳层由常值函数组成。正次数壳层的函数均值为零，其实线性张成在 $L^2(S^3)$ 的零均值子空间中稠密。偶次数可沿 $q\sim -q$ 下降到射影空间。奇次数能区分两种提升，例如一次坐标 $w$。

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

右平移保持哈尔测度与各次调和壳层。代入常值 $1$ 得 $Q_p(1)=-(p-1)^2$，故须在零均值正交补上检验。判据等价于该补空间上的算子范数界 $\|\widehat T_p\|\le2\sqrt p$。有理调和多项式在每一次数上张成实调和空间，其有限和在实零均值 $L^2$ 空间中稠密。若 $A=\overline A$，则 $s_\pi^{-1}=s_{\overline\pi}$ 保证 $\widehat T_p$ 自伴，此时判据等价于每个非常值壳层上的本征值满足 $\widehat\lambda^2\le4p$。当范数界在某个不变的零均值子空间上成立时，该子空间上的平均本征值 $\lambda=\widehat\lambda/(p+1)$ 满足 $\lambda^2\le4p/(p+1)^2$。而且对该子空间的每个非零函数 $f$，都有 $\lVert T_p f\rVert_{L^2}^2/\lVert f\rVert_{L^2}^2\le4p/(p+1)^2$，在 $p=5$ 时即 $5/9$。偶次壳层下降到 $\mathrm{SO}(3)$。奇次壳层还要保留单位四元数提升的符号。

共轭闭合只保证自伴性，非零次数上的范数界仍需另证。取 $p=5$，选 $A=\{2\pm\mathbf i,2\pm\mathbf j,2\pm\mathbf k\}$（手工推导）。六元共轭闭合，模方均为 $5$。对不同代表元 $\pi,\pi'$，$\pi'\pi^{-1}$ 的实部在虚轴相同或不同时分别为 $3/5$ 或 $4/5$。赫维茨单位的实部只能取 $\{0,\pm1/2,\pm1\}$，所以这六元恰好各代表一个左相伴类。归一化后，六个单位四元数之和为 $12/\sqrt5$。因此零均值的一次谐波 $f(w,x,y,z)=w$ 满足 $\widehat T_5f=(12/\sqrt5) f$。归一化哈尔测度下 $\lVert f\rVert^2=1/4$，于是

$$
Q_5(f)=\left(20-\frac{144}{5}\right)\frac14=-\frac{11}{5}.
$$

这个算例发生在有号球面 $S^3$ 的奇次壳层。下面引用的规范 LPS 全谱界适用于 $\mathrm{SO}(3)$ 上的非常值谐波，即偶次壳层。

## 15.2 单位圆托普利茨正定等价与临界谱的认识论边界

为什么一个形如 $4p - \widehat{\lambda}^2 \ge 0$ 的二次型半正定不等式，在现代数论中与“谱参数精确落于临界线／单位圆之上”息息相关？所钉 `trureturing` 冻结库中的**有限幂和托普利茨单位圆判据**以绝对精确的充要条件揭示了这层底层同构：

::: {.theorem #thm-ch15-toeplitz-circle title="有限幂和托普利茨矩阵半正定与单位圆定位等价定理" lean="D5/S3/Weil/TestFunctions/FinitePowerSumToeplitzCircleCriterion.toeplitz_posSemidef_iff_norm_eq_one"}
设 $u : \operatorname{Fin} m \to \mathbb{C}$ 为一组有限个非零复数（对一切 $j$ 有 $u_j \neq 0$），且带重数地在单位圆反演 $z \mapsto (\bar{z})^{-1}$ 下闭合：存在置换 $\sigma \in S_m$ 使对一切 $j$ 满足 $u_{\sigma(j)} = (\overline{u_j})^{-1}$。对每个整数 $k \in \mathbb{Z}$ 定义幂和 $p_k := \sum_{j} u_j^k$，并记 $(N + 1) \times (N + 1)$ 托普利茨矩阵 $T_N(u) := [p_{a - b}]_{0 \le a, b \le N}$。则对任意满足 $N + 1 \ge |\{u_j : j \in \operatorname{Fin} m\}|$（即矩阵阶数不小于 $u$ 的互异取值个数）的自然数 $N$，以下两者等价：

$$
T_N(u) \succeq 0 \quad \Longleftrightarrow \quad \forall j \in \operatorname{Fin} m,\; |u_j| = 1.
$$

:::

::: {.proof}
充分性：若一切 $|u_j| = 1$，则各幂和 $p_k = \sum_j u_j^k$ 恰好是单位圆上有限狄拉克测度 $\mu = \sum_j \delta_{u_j^{-1}}$ 的圆周矩，由此直接诱导任意阶托普利茨矩阵的半正定性（由 `circle_moment_toeplitz_posSemidef` 给出）。必要性：利用对称置换 $\sigma$ 可将二次型写成 $x^* T_N(u) x = \sum_j \overline{P(\overline{u_j})}\,P(\overline{u_{\sigma(j)}})$，其中 $P$ 是以 $x$ 为系数的次数严格小于 $N + 1$ 的多项式。若反设存在某项 $|u_i| \neq 1$，则 $a := \overline{u_i}$ 与 $b := u_i^{-1} = \overline{u_{\sigma(i)}}$ 是互异复数。因为互异共轭节点集 $s = \{\overline{u_j}\}$ 的基数不超过 $N + 1$，拉格朗日插值构造出次数 $< N + 1$ 的多项式 $P$ 在 $a$ 处取 $1$、在 $b$ 处取 $-1$、在 $s$ 的其余节点全取 $0$；代入二次型后每一项实部非正且第 $i$ 项恰为 $-1$，于是 $\operatorname{Re}(x^* T_N(u) x) \le -1 < 0$，与半正定矛盾。完整证明由 Lean 内核检查。
:::

把 [@thm-ch15-toeplitz-circle] 直接特化到一颗赫克本征值 $\widehat{\lambda} \in \mathbb{R}$ 的局部佐武（Satake）二次因子上，有理正定判据与单位圆定位的等价关系瞬间纤毫毕现（`手工推导`）：分解 $1 - \widehat{\lambda} X + p X^2 = (1 - \alpha X)(1 - \beta X)$，令归一化佐武参数 $u_1 := \alpha / \sqrt{p},\; u_2 := \beta / \sqrt{p}$。由于 $u_1 u_2 = 1$ 且 $u_1 + u_2 = \widehat{\lambda}/\sqrt{p} \in \mathbb{R}$，二元族 $(u_1, u_2)$ 天然在单位圆反演 $z \mapsto (\bar{z})^{-1}$ 下闭合（当 $|\widehat{\lambda}| \le 2\sqrt{p}$ 时 $u_j$ 各自落在单位圆上满足 $u_j = (\overline{u_j})^{-1}$；当 $|\widehat{\lambda}| > 2\sqrt{p}$ 时 $u_1, u_2 \in \mathbb{R}^\times$ 且由对换 $\sigma = (1\;2)$ 满足 $u_2 = u_1^{-1} = (\overline{u_1})^{-1}$）。计算其 $2 \times 2$ 幂和托普利茨矩阵（$N = 1$，$N + 1 = 2$）：

$$
p_0 = 2, \qquad p_1 = p_{-1} = u_1 + u_2 = \frac{\widehat{\lambda}}{\sqrt{p}}, \qquad
T_1(u) = \begin{pmatrix} 2 & \widehat{\lambda}/\sqrt{p} \\ \widehat{\lambda}/\sqrt{p} & 2 \end{pmatrix}.
$$

由主子式判据，$T_1(u) \succeq 0$ 当且仅当 $\det T_1(u) = 4 - \frac{\widehat{\lambda}^2}{p} = \frac{4p - \widehat{\lambda}^2}{p} \ge 0$，恰与有理不等式 **$4p - \widehat{\lambda}^2 \ge 0$** 丝毫不差等价！

::: {.remark #rem-ch15-rh-epistemology title="认识论边界：四元赫克—拉马努金界与经典黎曼猜想及高阶自守谱的严格区分"}
经典 RH 与全体狄利克雷 $L$ 函数的 GRH 在本书中作为**外部已核验形式化事实**使用：Levent Alpöge 的终端声明见[固定版本的 `Main.lean`](https://github.com/the-omega-institute/riemann-hypothesis/blob/b14f2bd19e5e12a4ba6b1d207e3c5fbb06e49ed6/src/Main.lean)，五条终端定理的标准公理闭包见[独立核验记录](https://math.mit.edu/~drew/grh/audit.log)。这项外部成果与本卷的有理赫克判据须分别归属；它不等于在零公理 `OmegaMath` 内部重构了解析谱理论。以下四类陈述各有自己的证据边界：

1. **内核冻结锚点**：经典层 [@thm-ch15-toeplitz-circle] 严格证明了有限反演闭合复族的托普利茨半正定性与单位圆定位等价（抽象判据桥，而非具体 $L$ 函数零点位置的证明）；使用 `OmegaInit` 与 `OmegaMath` 的严格端 D5 结果（`strict_omega.axioms: []`）中，[@thm-ch15-hecke-t5-chi1-eigenvalue] 与 [@thm-ch15-hecke-t5-ramanujan-margin] 对**一切**非零整四元数 $\mathbf{q} \in \mathbb{Z}^4 \setminus \{0\}$ 无公理锁死了模方 $5$ 自旋 $1$ 特征标本征值 $-\frac{2}{5}$ 与严格正定裕度 $\frac{496}{25} > 0$，而 [@thm-ch15-lps-hecke-trace-formula]、[@thm-ch15-lps-hecke-traces]、[@thm-ch15-lps-ramanujan-margins] 与 [@thm-ch15-lps-degree-four-eigenbasis] 进一步无公理锁死了各整数自旋的标量特征标递推及其前六项有理值、$d = 1, 2, 3, 4$（自旋 $j = \frac{1}{2}, 1, \frac{3}{2}, 2$）四层低自旋对称幂整数矩阵与正定裕度以及四次对称幂壳层的完整五条整数本征基。
2. **规范 LPS 构造的全谱界（文献结果，未在本书形式化）。** 对 $p\equiv1\pmod4$ 的规范集 $S_p$，Lubotzky、Phillips 与 Sarnak 证明了 $\mathrm{SO}(3)$ 的非常值谐波上的界 $|\widehat\lambda|\le2\sqrt p$（*Comm. Pure Appl. Math.* **40**, 401–420, 1987）。他们构造的有限凯莱图 $X^{p,q}$ 的非平凡邻接谱满足同一界，双分情形须去掉 $\pm(p+1)$（*Combinatorica* **8**, 261–277, 1988）。下文 $V_3,\dots,V_6$ 的逐壳计算与 $X^{5,13}$ 的有限移位核验使用精确算术。
3. **结构内化诠释（`MODEL`）**：将 $4p\,\langle f, f\rangle_{\mathrm{Haar}} - \langle \widehat{T}_p f, \widehat{T}_p f\rangle_{\mathrm{Haar}} \ge 0$（配合 [@thm-ch15-toeplitz-circle] 的 $2 \times 2$ 佐武桥接）读作临界谱最优性在无复数、无对数有理球面 $\mathbb{T}_3(\mathbb{Q})$ 上的纯代数内化形态，属本书的统一框架建构，它**并不逻辑蕴含**经典黎曼 $\zeta(s)$ 或一般狄利克雷 $L$ 函数的零点定理。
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

**（二）严格有理拉马努金正定裕度。** 记缩放整本征值为 $\lambda_{\mathrm{sc}} \in \{6, -2, -18\}$（分别对应 $d = 1, 2, 3$），并在 $d = 4$ 上按 `branch = false` 取 $+54$、按 `branch = true` 取 $-74$，则球面和算子的平方本征值 $\mathrm{S5.squaredEigenvalue}(\mathrm{shell}, \mathrm{branch}) = \lambda_{\mathrm{sc}}^2 / 5^d$（依次为 $\frac{36}{5}, \frac{4}{25}, \frac{324}{125}, \frac{2916}{625}, \frac{5476}{625}$）在 `Omega.IntRatio` 严格序下恒满足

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

在 $V_2$ 上，球面和算子的本征值是二重的 $54/25$ 与三重的 $-74/25$，相加得 $-114/25=6(-19/25)$，恰好复核了上面的迹。对 $V_3,\dots,V_6$，把六枚未缩放的矩阵在 $d=2\ell$ 次单项式基下展开并相加，得 $H_d$。对称幂内积在该基下为 $W_d=\operatorname{diag}_{r=0}^d(1/\binom dr)$，球面和算子为 $5^{-d/2}H_d$。对 $d=6,8,10,12$，有理矩阵 $20\cdot 5^d W_d-H_d^{\mathsf T}W_dH_d$ 的顺序主子式逐个严格为正（精确 `NUM` 核验）。由 Sylvester 判据得到这四壳的严格谱界。

::: {.example #ex-ch15-hecke-window-conjugates title="谱窗内外的代数整数共轭根"}
整数邻接矩阵的特征多项式是首一整系数多项式。若一个本征值落在以 $-2/5$ 为中心、半径为 $1/8$ 的闭谱窗内，其代数共轭根也须进入谱中，且重数相同。两个互为反射的三次因子
$x^3-x^2-2x+1$ 与 $x^3+x^2-2x-1$ 的六个根提供了一个可直接检验的例子。令 $y=x^2$，三个平方值 $y_i$ 是 $y^3-5y^2+6y-1$ 的根。三次式在 $(19/100,1/5)$、$(3/2,8/5)$ 和 $(16/5,33/10)$ 的各对端点异号。仅第一个区间落在平方谱窗 $[121/1600,441/1600]$ 内，另两个区间在谱窗之外且位于 $[0,20]$ 内。

取 $N=71644981210233326310635361499670402766$。在 $\pm6$ 各赋质量 $1/N$，在六个共轭根各赋质量 $8/N$。其余质量可以布置为有限对称测度，支撑在拉马努金谱带内，严格避开两个反射闭谱窗，且全测度的前 $106$ 阶矩与六正则树的根返回矩相同。若要求两个谱窗都为空，同一 $N$ 下的矩条件无解。

记 $t_j$ 为树根长度 $2j$ 的返回游走数。从总质量为 $N$ 的平方推前测度中减去指定原子，所得矩泛函为

$$
L(y^j)=Nt_j-2\cdot36^j-16\sum_{i=1}^3 y_i^j,\qquad 0\le j\le53.
$$

三次式的牛顿恒等式给出整数幂和。记 $a=121/1600$、$b=441/1600$、$g=(y-a)(y-b)$。让 $w$ 取 $y$、$20-y$ 和 $g$ 的八种无平方因子乘积，检查满足 $\deg(wy^{i+j})\le53$ 的最大方阵 $L(wy^{i+j})$。精确算术给出全部正的顺序主子式（NUM）。省去六个原子的修正项后，$(20-y)g$ 对应的行列式为负。

在 $[0,a]\cup[b,20]$ 上非负的多项式可分解为上述权重乘以平方之和，次数上界保持不变。因式分解时，谱窗内的奇重根两两配对，将每个线性因子写成 $y-a$ 与 $y-b$ 的凸组合。外侧线性因子由 $y$ 与 $20-y$ 的非负线性组合给出，偶重根与正二次因子给出平方和。所得严格正性将剩余矩向量置于矩曲线凸包的内部，因此可在两个允许区间的内部选取有限个节点，再取平方根并作反射。每个谱窗内的单个指定根恰占八个重数单位。剩余原子的代数整数性及整数重数仍需证明，围长能否迫使窗内有九个邻接本征值仍是开放问题。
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
围长至少为 $178$ 的有限六正则双分图，在 $(11/40,111/250)$ 及其反射区间各有一个邻接本征值。两区间均位于半径为 $1/8$ 的赫克谱窗内，并避开 [@ex-ch15-hecke-window-conjugates] 的六个共轭根。事实上，三次式 $q(y)=y^3-5y^2+6y-1$ 在 $(12321/62500,441/1600)$、$(1,2)$ 和 $(3,4)$ 的端点分别异号。这三个区间已包含 $q$ 的全部根。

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

该算例采用矩测度模型。邻接谱还要求本征值为代数整数并具有整数重数。窗中心 $\pm2/5$ 是非整数有理数。单凭围长条件能否保证图的邻接谱在该窗内含有九个本征值，仍是开放问题。
:::

::: {.example #ex-ch15-hecke-window-order-204 title="越过指定谱点的 204 阶矩证书"}
仍取 [@ex-ch15-hecke-window-moment-lifting] 中半径为 $1/8$ 的两扇对称谱窗。令 $y=x^2$，$a=121/1600$，$b=441/1600$。三次多项式 $q(y)=y^3-5y^2+6y-1$ 在 $(a,b)$、$(1,2)$、$(3,4)$ 各有一根，代入端点即可核对变号。因此 $q(x^2)$ 的六个根中，每扇窗内恰有一个。现在允许这六点各自承载任意非负质量，考察窗内其余位置能否全部空出。

取 $w(y)=(1600y-121)(1600y-441)q(y)^2$，令 $L(y^j)=t_j$。计算 $H=(L(wy^{i+j}))_{0\le i,j\le47}$ 时，可用首次返回游走数

$$
f_j=6\cdot5^{j-1}\frac{1}{j}\binom{2j-2}{j-1},\qquad
t_0=1,\qquad t_k=\sum_{j=1}^{k} f_j t_{k-j}.
$$

无分数整数消元给出前 $47$ 个顺序主子式均为正，第 $48$ 个为负（精确计算）。由此存在次数为 $47$ 的有理多项式 $s$ 使 $L(ws^2)<0$。在该族内，次数更低的 $s$ 均不能给出负值。以 $x$ 为变量，$w(x^2)s(x^2)^2$ 的次数为 $204$。

在两扇开谱窗之外，该多项式处处非负，在六个指定根上为零。因此，凡与树矩匹配到 $204$ 阶的正谱测度，都对两扇开谱窗的并集去掉六个指定根后的集合赋予正质量。特别地，围长至少为 $206$ 的六正则双分图在每扇开窗内都至少有一个异于指定根的邻接本征值。图的归一化谱迹满足所需矩等式，双分性把一个本征值反射到另一扇窗。证书对任意六点质量成立，且不需要拉马努金谱带假设。
:::

::: {.example #ex-ch15-hecke-endpoint-atom-count title="最紧剩余谱界与端点原子"}
把正半轴的禁窗改为两段开区间 $(a,c)\cup(d,b)$，其中 $a=11/40$、$c=89/200$、$d=223/500$、$b=21/40$，负半轴取其镜像。固定 $N=8286670265890452908611798172618692794178993072583150688$，在 $\pm6$ 各放质量 $1/N$，并要求对称概率测度匹配六正则树截至 $157$ 阶的根邻接矩，且剩余支撑避开这些禁窗。令 $u_*$ 为剩余谱点平方的最小可行上界。达到 $u_*$ 的测度唯一，共有 $83$ 个原子，其中包括 $\pm a$ 与 $\pm c$。这四个有理端点均非整数，因此整数邻接矩阵无法达到该最优值。

令 $y=x^2$，剩余矩为 $M(y^j)=Nt_j-2\cdot36^j$，其中 $0\le j\le78$，$t_j$ 为长度 $2j$ 的根回返步数。平方后的允许集合为 $K_u=[0,a^2]\cup[c^2,d^2]\cup[b^2,u]$。取 $g_1=(y-a^2)(y-c^2)$、$g_2=(y-d^2)(y-b^2)$，对 $y,u-y,g_1,g_2$ 的每个无重复因子积 $w$，取允许范围内最大的矩阵 $[M(wy^{i+j})]$，使 $\deg w+i+j\le78$。在有理点

$$
u_0=19.968389469283300227271891739014+
\frac{4110432084767087018779725472}{10^{58}}
$$

处，整数消元给出 $15$ 个正定矩阵。余下的 $38$ 阶矩阵对应 $w=(u-y)yg_1$，前 $37$ 个顺序主子式为正，最后一个为负（精确算术，NUM）。八个含 $u-y$ 的矩阵随 $u$ 严格递增，因为其斜率矩阵是正定矩阵的主块。它们在 $u=10469187/524288$ 都正定。因而在 $u_0$ 与该上界之间，只有 $w=(u-y)yg_1$ 首次变为半正定时的矩阵会奇异，其核由一个 $37$ 次多项式 $p$ 张成。将每段闭缺口内的奇重根两两配对，再处理外侧根与平方因子，可把 $K_u$ 上的非负多项式写成以上述积为权重的平方和，次数不增加。半正定性使矩泛函在这些多项式上非负，因此由分离定理，归一化矩向量属于 $K_u$ 上矩曲线的凸包。故该点有相应测度，其值就是 $u_*$。

因 $M((u_*-y)yg_1p^2)=0$，平方后的支撑包含在 $p$ 的零点与 $\{0,a^2,c^2,u_*\}$ 的并集中。在权重 $(u_*-y)g_1$ 下，只有 $0$ 与 $p$ 的零点可贡献秩。其矩阵秩为 $38$，故 $0$ 与 $37$ 个相异零点都出现。在权重 $(u_*-y)y$ 下，秩 $39$ 又迫使 $a^2$ 与 $c^2$ 都出现。在权重 $yg_1$ 下，秩 $38$ 迫使 $u_*$ 出现。前 $41$ 个矩通过范德蒙德矩阵唯一确定这些点的质量。恢复符号得到一个零点和 $40$ 对非零原子，再加上固定的两个平凡原子。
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
**六枚模方为 5 的整四元数，一条平方后的有理不等式，一道用分数就能核验的谱隙。** 青色与品红的六枚旋子 $1\pm2i$、$1\pm2j$、$1\pm2k$ 围绕琥珀色的点 $q$，把拉马努金界平方成 $20-\widehat\lambda^2\ge0$。佐武参数对 $u_1,u_2$ 随 $\widehat\lambda$ 在单位圆上滑动，越过 $2\sqrt5$ 时离开圆周，$2\times2$ 托普利茨行列式 $(20-\widehat\lambda^2)/5$ 随之变号（手工推导）；绿色标签对应一般判据 [@thm-ch15-toeplitz-circle]。边界一幕分出已冻结结论、规范集在 $\mathrm{SO}(3)$ 非常值壳层上的文献界与本书的模型诠释（紫色），以及开放问题（红色），对应 [@rem-ch15-rh-epistemology]。在 $q=(2,1,3,-1)$ 处，六个标量部分 $0,4,-4,8,4,0$ 的平方和为 $112$，得 $\widehat T_5\chi_1(q)=-2/75=-\tfrac25\chi_1(q)$（屏幕计算），绿色标签指向 [@thm-ch15-hecke-t5-chi1-eigenvalue] 与 [@thm-ch15-hecke-t5-ramanujan-margin]。柱状图给出 $E_\ell(1/5)$ 的六个精确分数（[@thm-ch15-lps-hecke-trace-formula]、[@thm-ch15-lps-hecke-traces]），把它们认作壳层迹的一步标为论证；四次矩阵首尾两角的 $64$ 以琥珀色标出，五条本征线与裕度见 [@thm-ch15-lps-ramanujan-margins]、[@thm-ch15-lps-degree-four-eigenbasis]。最后一幕画出 $X^{5,13}$ 半径 $3$ 的树状邻域与一条琥珀色 $8$ 圈（屏幕计算），平方奇异值小于 $19$ 取自 [@ex-ch15-x513-certificate] 的精确证书。

**影片勘误。** 开场的拉马努金界适用于规范六枚生成元在 $\mathrm{SO}(3)$ 上的零均值函数，也就是 $S^3$ 上的零均值偶函数。片中的有号 $S^3$ 矩阵只核对次数 $1$ 至 $4$。
:::

规范集 $S_5$ 的平均在 $\mathrm{SO}(3)$ 的零均值空间上满足上述拉马努金界（Lubotzky、Phillips 与 Sarnak 的文献结果）。有号 $S^3$ 前四次壳层的冻结矩阵给出了另一组有限信息。若观察者把这三个自由生成元及其逆元组成的有理右分式当作程序指令，会发生什么？[第十六章](ch16-omega-fractran-and-nonabelian-stack.md)由此把 Conway 的标量 FRACTRAN 推广到非阿贝尔旋量机 $\Omega\text{-FRACTRAN}$。

::: {.viz src="omega-math-workbench" preset="hecke-p5-and-omega-fractran" height="520"}
**模方 5 赫克谱隙与 $\Omega\text{-FRACTRAN}$ 旋子栈联动实验卡（`hecke-p5-and-omega-fractran`）。** 交互调节任意非零整四元数测试态 $\mathbf{q} = (w, x, y, z)$（默认 `(2, 1, 3, -1)`），观察六枚模方 $5$ 赫维茨素旋子 $S_5$ 跃迁与精确本征恒等 $(\widehat{T}_5 \chi_1)(\mathbf{q}) = -\frac{2}{5}\chi_1(\mathbf{q})$、拉马努金有理正定裕度 $4\cdot 5 - (-\frac{2}{5})^2 = \frac{496}{25} > 0$（以及 $\chi_2$ 在六跃迁和下分裂为多条比值而非单一标量本征函数的对照）；一键切换至 $\Omega\text{-FRACTRAN}$ 整除门模式，即可现场核对同模方非对易态 `XY` 放行与 `YX` 阻断，直接衔接第五卷与第六卷。
:::
