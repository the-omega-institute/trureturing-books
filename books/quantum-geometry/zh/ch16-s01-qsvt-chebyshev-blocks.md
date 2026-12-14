# 16.1 QSVT：二维块与切比雪夫递推 {#sec-qsvt-chebyshev-blocks}

为什么当代量子算法可以把搜索、特征值过滤、哈密顿量模拟与矩阵求逆统统归结为“对矩阵的奇异值做多项式变换”（这一“大一统”说法是文献结果，见 J. M. Martyn, Z. M. Rossi, A. K. Tan, and I. L. Chuang, *Grand unification of quantum algorithms*, PRX Quantum **2**, 040203, 2021, [10.1103/PRXQuantum.2.040203](https://doi.org/10.1103/PRXQuantum.2.040203)；未在本书形式化）？因为在幺正算子的世界里，最自然的标量输入不是任意实数，而是落在 $[-1, 1]$ 区间内的投影余弦 $x = \cos\theta$；而当一个二维旋转块被反复迭代 $m$ 次时，角度从 $\theta$ 累加为 $m\theta$，投影余弦 $\cos(m\theta)$ 就自动生成了第 $m$ 阶**第一类切比雪夫多项式** $T_m(x) = \cos(m\arccos x)$！

从最底层的代数学来看，切比雪夫三项递推关系根本不需要三角函数或复分析，它直接源于任意交换环 $R$ 中满足乘积为 $1$（$ab = 1$）的两个元素 $a, b \in R$ 的幂和恒等式。源码模块 `D5/S1/Recurrence/NormOneTraceAddition.lean` 在零分析前提下证明了这一交换环迹递推定理。

::: {.theorem #thm-chebyshev-trace-recurrence title="交换环中单位乘积元素对的二阶幂和递推定理" lean="D5/S1/Recurrence/NormOneTraceAddition.trace_recurrence"}
设 $R$ 为任意交换环，$a, b \in R$ 满足 $a \cdot b = 1$，$m \in \mathbb{N}$ 为任意自然数。则 $a, b$ 的幂和满足二阶线性递推恒等式：

$$
a^{m + 2} + b^{m + 2} = (a + b)\bigl(a^{m + 1} + b^{m + 1}\bigr) - (a^m + b^m).
$$
:::

::: proof
在交换环 $R$ 中，按乘法分配律与交换律直接展开右端第一项：

$$
\begin{aligned}
(a + b)\bigl(a^{m + 1} + b^{m + 1}\bigr)
&= a^{m + 2} + a b^{m + 1} + b a^{m + 1} + b^{m + 2} \\
&= a^{m + 2} + b^{m + 2} + (a \cdot b)\bigl(a^m + b^m\bigr).
\end{aligned}
$$

将前提 $a \cdot b = 1$ 代入交叉项，得 $(a \cdot b)(a^m + b^m) = 1 \cdot (a^m + b^m) = a^m + b^m$。再减去右端第二项 $(a^m + b^m)$，交叉项精确抵消，立得 $a^{m + 2} + b^{m + 2}$。完整证明由 Lean 内核检查。
:::

让我们亲手架起从 [@thm-chebyshev-trace-recurrence] 的交换环标量递推通往二维量子信号处理块的几何桥梁（见图 16 面板 I）：

记 $t_m = a^m + b^m$（$ab = 1$），则初值为 $t_0 = a^0 + b^0 = 2$、$t_1 = a + b$，递推律为 $t_{m+2} = (a+b)t_{m+1} - t_m$。现在取交换环 $R = \mathbb{C}$，对任意信号参数 $x = \cos\theta \in [-1, 1]$，令 $a = e^{i\theta}$、$b = e^{-i\theta}$，则显然满足 $ab = e^{i\theta}e^{-i\theta} = 1$ 且 $a + b = 2\cos\theta = 2x$。此时 $t_m = e^{im\theta} + e^{-im\theta} = 2\cos(m\theta) = 2 T_m(x)$，两边同除以 $2$ 即得切比雪夫多项式递推：

$$
T_0(x) = 1, \qquad T_1(x) = x, \qquad T_{m+2}(x) = 2x\,T_{m+1}(x) - T_m(x).
$$

这里取 $\theta = \arccos x \in [0, \pi]$。在二维量子电路中，考察以 $x \in [-1, 1]$ 为左上角块编码的 $\mathrm{SU}(2)$ 信号旋转矩阵

$$
W(x) = \begin{pmatrix} x & i\sqrt{1 - x^2} \\ i\sqrt{1 - x^2} & x \end{pmatrix} = \begin{pmatrix} \cos\theta & i\sin\theta \\ i\sin\theta & \cos\theta \end{pmatrix} = \exp(i\theta \sigma_X) \in \mathrm{SU}(2).
$$

它的两个特征值恰为 $a = e^{i\theta}$ 与 $b = e^{-i\theta}$（满足 $\det W(x) = ab = 1$，$\Tr W(x) = a + b = 2x$），因此每将 $W(x)$ 迭代乘 $m$ 次，其左上角矩阵元便直接吐出 $T_m(x) = \cos(m\theta)$！

::: {.figure src="ch16-chebyshev-shadows"}
**转 $m$ 次，影子就是 $T_m(x)$。** 取 $x = \cos\theta = \frac{1}{2}$（$\theta = 60^\circ$）：四支箭头依次转过紫色的角 $\theta$，停在 $0^\circ$、$60^\circ$、$120^\circ$ 与琥珀色的 $180^\circ$；它们落在横轴上的青色影子依次是 $T_0 = 1$、$T_1 = \frac{1}{2}$、$T_2 = -\frac{1}{2}$、$T_3 = -1$，与 [@thm-chebyshev-trace-recurrence] 的递推逐项相符。两条紫色虚线把第 $0$ 支与第 $2$ 支箭头补成菱形，对角线是第 $1$ 支箭头的 $2\cos\theta = 2x$ 倍（这里正好落在它的尖端上），影子随之给出 $T_0 + T_2 = 2xT_1$，即 $1 - \frac{1}{2} = 2 \cdot \frac{1}{2} \cdot \frac{1}{2}$。
:::

**从投影读数恢复旋转。** 假设前几次幂的读数取不到，我们能读出 $W(x)$ 连续四次幂左上角的带符号实数。取 $k\ge1$，把第 $k-1$ 到第 $k+2$ 次幂的读数记为 $a,b,c,d$。递推给出 $a+c=2xb$ 和 $b+d=2xc$。

::: {.theorem #thm-chebyshev-three-reading-fibers title="三个读数的精确等值类" lean="D5/S3/Analytic/Chebyshev/ConsecutiveReadoutInversion.triple_collision_iff"}
对 $x,y\in[-1,1]$，前三项相同当且仅当 $x=y$，或 $k$ 为奇数、$y=-x$ 且 $T_k(x)=0$。
:::

::: {.proof #pf-chebyshev-three-reading-fibers}
前三次读数中，若 $b\ne0$，相除即可恢复 $x$。若 $b=0$，余弦加法公式给出 $c=-a$ 与 $c^2=1-x^2$。端点 $x=\pm1$ 满足 $|b|=1$，故这里 $c\ne0$。相同的三项只可能把 $x$ 与 $-x$ 混在一起。若 $k$ 为偶数，两个邻项都是奇多项式，非零读数能辨别符号。若 $k$ 为奇数，两个邻项都是偶多项式，$T_k$ 的每个零点与其反射点的三项相同。反射点恰在 $x\ne0$ 时与原来的点不同。$k=1$ 时，$T_1(x)=x$ 的唯一零点就是零。

完整证明由 Lean 内核检查。
:::

例如 $k=3$ 时，$x=\pm\sqrt3/2$ 的前三项同为 $(1/2,0,-1/2)$，第四项恰好相反。对于次数均至少为二的偶中心三项，已有的两两互素判据也给出嵌入性。[^chebyshev-recovery-embeddings]

::: {.theorem #thm-chebyshev-four-reading-inversion title="四个读数的锐界与反演" lean="D5/S3/Analytic/Chebyshev/ConsecutiveReadoutInversion.sharp_pivot_floor D5/S3/Analytic/Chebyshev/ConsecutiveReadoutInversion.reconstruct"}
设 $\alpha=\pi/(2k+1)$、$\delta=\sin(\alpha/2)$。对 $x\in[-1,1]$，有 $\max(|b|,|c|)\ge\delta$，且等号恰在 $x=\pm\cos\alpha$ 时成立。若 $|b|\ge|c|$，则 $x=(a+c)/(2b)$。若 $|c|>|b|$，则 $x=(b+d)/(2c)$。平方和 $b^2+c^2$ 为正。两种情形也都可用公式

$$
x=\frac{ab+2bc+cd}{2(b^2+c^2)}.
$$
:::

::: {.proof #pf-chebyshev-four-reading-inversion}
令 $\theta=\arccos x$。分别把 $k\theta$ 与 $(k+1)\theta$ 写成最近的半整数倍 $\pi$ 加上带符号余量 $u,v\in[-\pi/2,\pi/2]$，于是 $|b|=\sin|u|$、$|c|=\sin|v|$。消去 $\theta$ 得到 $(k+1)u-kv$ 是 $\pi/2$ 的非零奇数倍，其绝对值至多为 $(2k+1)\max(|u|,|v|)$，这就给出下界。等号要求两个余量的绝对值均为 $\alpha/2$ 且符号相反。两余量之差在模 $\pi$ 意义下等于 $\theta$ 或 $-\theta$，故 $\theta=\alpha$ 或 $\pi-\alpha$。在第一个角度，两项相位为 $\pi/2\mp\alpha/2$。反射保留两项读数的绝对值。

按定理中绝对值与等幅时的选择规则，用选中的中央读数相除，即得第一种反演。将两式分别乘以 $b$ 与 $c$ 再相加，得到第二种反演。由锐界可知平方和严格大于零。

完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-chebyshev-four-reading-stability title="四个读数的误差界" lean="D5/S3/Analytic/Chebyshev/ConsecutiveReadoutInversion.measured_pivot_stability D5/S3/Analytic/Chebyshev/ConsecutiveReadoutInversion.exact_pair_stability"}
设测量值与 $x\in[-1,1]$ 对应的四个精确读数逐项相差至多 $\varepsilon$。记 $P_x=\max(|b|,|c|)$、$P'=\max(|b'|,|c'|)$，则 $P'\ge P_x-\varepsilon$。当 $P'>0$ 时，若 $|b'|\ge|c'|$，用 $(a'+c')/(2b')$ 估计 $x$，否则用 $(b'+d')/(2c')$。估计值及其在 $[-1,1]$ 内的截断值误差均至多为 $(1+|x|)\varepsilon/P'$。若 $\varepsilon<P_x$，两项误差均至多为 $(1+|x|)\varepsilon/(P_x-\varepsilon)$。若 $\varepsilon<\delta$，则 $P'\ge\delta-\varepsilon$，且两项误差均至多为 $(1+|x|)\varepsilon/(\delta-\varepsilon)$。

若 $x,y\in[-1,1]$ 的两组精确读数逐项相差至多 $\varepsilon$，则

$$
|x-y|\le\min\left(\frac{(1+|y|)\varepsilon}{P_x},\frac{(1+|x|)\varepsilon}{P_y}\right),
\qquad |x-y|\le\frac{(1+\min(|x|,|y|))\varepsilon}{\delta}.
$$
:::

::: {.proof #pf-chebyshev-four-reading-stability}
有界测量误差下，选中央读数绝对值较大的一式。设测量值为 $a',b',c',d'$，每项误差至多为 $\varepsilon$。记 $P_x=\max(|b|,|c|)$、$P'=\max(|b'|,|c'|)$，则 $P'\ge P_x-\varepsilon$。若 $|b'|\ge|c'|$ 且 $P'>0$，取 $\widehat{x}=(a'+c')/(2b')$。减去精确递推后，通分得到分子 $(a'-a)+(c'-c)-2x(b'-b)$，分母为 $2b'$。另一支取 $(b'+d')/(2c')$，减去第二条递推。两支的分子都有两个系数为 $1$ 的误差项和一个系数绝对值为 $2|x|$ 的误差项。它们的绝对值和至多为 $2(1+|x|)\varepsilon$，除以 $2P'$ 就得到测量界。

若 $\varepsilon<P_x$，右边至多为 $(1+|x|)\varepsilon/(P_x-\varepsilon)$。当 $\varepsilon<\delta$ 时，中央读数的锐界给出上界 $(1+|x|)\varepsilon/(\delta-\varepsilon)$。把估计值截到 $[-1,1]$ 后，各上界依然成立，因为 $x\in[-1,1]$，截断只会减小到 $x$ 的距离。

若 $x$ 和 $y$ 的两组精确读数逐项相差至多 $\varepsilon$，分别记两组中央读数的最大绝对值为 $P_x$ 和 $P_y$。选 $x$ 那组绝对值较大的中央读数，用它的两倍作分母，减去 $y$ 的递推式，得到上界 $(1+|y|)\varepsilon/P_x$。交换两组，再取两条界中较小的一条。

完整证明由 Lean 内核检查。
:::

若 $\varepsilon<\delta$，结合上面的测量界和 $|x|\le1$，对所有 $x$ 都得到上界 $2\varepsilon/(\delta-\varepsilon)$。

[^chebyshev-recovery-embeddings]: Gene Freudenburg、Jenna Freudenburg，《Curves Defined by Chebyshev Polynomials》（2009），命题 4.1 及注 4.1，[arXiv:0902.3440](https://arxiv.org/abs/0902.3440)。Pierre-Vincent Koseleff、Daniel Pecker，《Harmonic Knots》，*Journal of Knot Theory and Its Ramifications* 25(13)（2016），1650074，§4.1，[DOI: 10.1142/S0218216516500747](https://doi.org/10.1142/S0218216516500747)，也用同一递推讨论偶中心曲线在平面投影中的双点。

**严格的理论边界**：必须明确指出，[@thm-chebyshev-trace-recurrence] 的前提仅涉及任意交换环 $R$ 中的标量对 $ab = 1$，完全不包含矩阵块编码、奇异值谱或相位角序列的假设；将标量递推接到二维旋转块 $W(x) \in \mathrm{SU}(2)$ 是上述显式手算桥接，而非由 [@thm-chebyshev-trace-recurrence] 直接证出完整的量子奇异值变换（QSVT）定理。尤其不能误以为仅凭该递推就能把“任意多项式”塞进量子电路（完整 QSVT 的多项式可实现性定理详见下文 [@rem-qsvt-walks-literature]）。

::: {.film src="chebyshev-blocks"}
**转动方块，读出角落（2 分 30 秒）。** 表盘的琥珀色指针转过紫色的角 $\theta$，落在地上的青色影子是 $x = \cos\theta = 0.6$；再转一次，影子变成 $\cos 2\theta = -0.28$（表盘是比方）。把这次转动写成二乘二方块 $W(0.6)$，每自乘一次，时针就再走一格 $\theta$，左上角的青色读数依次是 $T_0 = 1$、$T_1 = 0.6$、$T_2 = -0.28$、$T_3 = -0.936$、$T_4 = -0.8432$，账本里每一项都由 $1.2 \times$ 上一项减去更前一项得到。单位圆上的两个特征值 $a = e^{i\theta}$、$b = e^{-i\theta}$ 乘积为 $1$、和为青色的 $2x = 1.2$，幂和 $a^m + b^m = 2T_m$，递推来自 [@thm-chebyshev-trace-recurrence]，“除以 2”是手算一步。随后三块方块在 $x = 0.9, 0.6, 0.2$ 上同步转三格，读出 $T_3 = 0.216, -0.936, -0.568$，“每个奇异值一块”是 QSVT 的文献结果，本书未形式化；在转动之间插入紫色相位，次数、奇偶与归一合格的多项式对恰好由一个起始相位 $\phi_0$ 与一串恰好 $k$ 个相位拼出（[@thm-polynomial-phase-synthesis]），这只是存在性，不给求法，也不声称唯一或最短；相位全为零、$k = 3$ 时拼出 $(4x^3 - 3x, 4x^2 - 1)$。算法“大一统”是文献结果；片中数字都是屏幕上的计算。
:::

