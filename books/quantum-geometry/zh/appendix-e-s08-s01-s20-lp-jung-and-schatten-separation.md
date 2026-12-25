# E.8.1.20 实空间的最优 Jung 界与 Schatten 分离 {#sec-appe-lp-jung-schatten}

给定有限点云的直径，包住它的球需要多大？前一节用最远点处的符号来约束实 $\ell_1$ 空间中的包围半径。在光滑的坐标范数中，相应的导数平衡给出任意列表长度的最优三次界，以及四点与五点的最优四次界。一段手工推导把精确常数推广到一切不小于二的实指数与任意列表长度。到了矩阵空间，答案发生变化。四个复矩阵在指数四和六时所需的相对半径都可以严格更大。按手工推导，对二到三之间的每个指数与任意列表长度，矩阵空间的值都与实空间相同；列表长度至少为四时，它在每个大于三的指数下都严格更大，所以这时两者相等当且仅当指数不超过三；三点时，它在每个大于四的指数下都严格更大；在三到四之间的指数下，借助一条文献结果，它与实空间的值相同，所以三点时两者相等当且仅当指数不超过四。若要求中心落在三点的三角形内，对每个不小于二的指数都求出最优常数，它也给出指数大于四时三点矩阵常数的一个上界。对每个不小于二的指数，矩阵空间的值有一个上界，它随列表变长趋于实空间的值的极限，所以列表长度不加限制时两个空间的常数相同。指数四时，它对任意列表长度有一个显式上界，三点时与实空间的值相同，四点时四次幂恰为 $9/56$。[实 $\ell_1$ 的 Jung 常数](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-exact-cube-gap)

对赋范空间 $E$ 中的非空列表 $X=(X_1,\ldots,X_k)$，记 $\Delta_p(X)=\max_{i,j}\|X_i-X_j\|^p$，以及 $R_p(X;z)=\max_i\|X_i-z\|^p$。如果每个这类列表都有环境空间中的中心 $z\in E$ 满足 $R_p(X;z)\le c\Delta_p(X)$，就称系数 $c$ 可用。记 $J_k(E)$ 为所有正直径列表的最小半径与直径之比的上确界。较短的非空列表可通过重复点补齐，直径为零时取公共点为中心。在有限维空间中，最大点距离的幂连续，并随中心的范数趋于无穷而趋于无穷，因此最小值总能达到。只要存在正直径列表，$J_k(E)^p$ 就是最小的可用系数。

以下用 $L_p$ 表示赋予 Lebesgue 测度的实空间 $L_p([0,1])$，用 $S_p$ 表示可分无穷维 Hilbert 空间上的复 Schatten 类。下列冻结陈述使用有限维空间。实空间上界也适用于 $L_p$，只需对各点取同一分割上的简单函数近似。若各分块的测度为 $m_t>0$，把简单函数的各块取值乘以 $m_t^{1/p}$，就得到与 $\ell_p^d$ 的等距对应。若近似误差在范数下至多为 $\varepsilon$，则近似点云的中心到原点云每一点的距离至多为 $J(\delta+2\varepsilon)+\varepsilon$，其中 $\delta$ 是原直径，$J$ 是以通常范数表示的有限坐标上界。令 $\varepsilon\downarrow0$ 即可控制半径的下确界。由于 $1<p<\infty$ 时空间自反，有界的极小化序列有弱收敛子列，再由弱下半连续性得到极小中心。对分割取条件期望因 Jensen 不等式而压缩距离，所以有限坐标见证在 $L_p$ 中保持半径。类似地，Schatten 理想不等式保证正交压缩的收缩性，因此补零也保持矩阵见证在 $S_p$ 中的半径。

## E.8.1.20.1 三次平衡与有序对点云

对 $p=3$ 或 $4$ 的实坐标代价，取一个极小中心 $z$，记 $a_{it}=X_{it}-z_t$ 和 $F=R_p(X;z)$。活跃点的代价梯度的凸包含有零。否则严格分离给出同时减小所有活跃代价的方向，而有限个非活跃代价均有正的裕量。于是有权重 $\mu_i\ge0$，满足 $\sum_i\mu_i=1$，且只有代价等于 $F$ 的点可有正权重，每个坐标上都有 $\sum_i\mu_i a_{it}|a_{it}|^{p-2}=0$。记 $P=\sum_i\mu_i^2$ 和 $W=\sum_{i<j}\mu_i\mu_j\|X_i-X_j\|^p$。对角代价为零，故 $W\le (1-P)\Delta_p(X)/2$，而 Cauchy–Schwarz 不等式给出 $P\ge1/k$。

::: {.theorem #thm-appe-lp-jung-l3-upper title="任意列表长度的最优三次上界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.real_l3_upper"}
设 $k\ge2$ 和 $d\ge0$ 为整数。实 $\ell_3^d$ 中任意 $k$ 点列表 $X$ 都有中心 $z\in\ell_3^d$，使每个 $i$ 满足 $\|X_i-z\|_3^3\le (k-1)\Delta_3(X)/(2(k+2))$。
:::

::: {.proof #pf-appe-lp-jung-l3-upper}
对实数 $a,b$，按符号展开得到

$$
|a-b|^3\ge |a|^3+|b|^3-3(a|a|b+b|b|a).
$$

两数异号时等号成立。若 $0\le a\le b$，左边减去右边为 $2a^2(3b-a)$，两数同时变号即得到非正情形。在每个坐标上按 $\mu_i\mu_j$ 对有序点对加权求和。三次平衡使混合项抵消。右边的对角项原为 $-4\mu_i^2|a_{it}|^3$，改为零后对坐标求和，增加 $4PF$。将总和除以二得到 $W\ge (1+2P)F$。合并 $W$ 的两侧估计，再用 $P\ge1/k$ 即得结论。完整证明由 Lean 内核检查。
:::

为达到该界，用不同点标签的有序对 $(a,b)$ 标记坐标，令 $X_i(a,b)=\mathbf{1}_{i=a}-\mathbf{1}_{i=b}$。每一行有 $2(k-1)$ 个绝对值为一的坐标。任意两行在两个坐标上的差的绝对值为二，在另 $4(k-2)$ 个坐标上为一。因此原点处的点代价为 $2(k-1)$，不同点之间的距离幂为 $2^{p+1}+4(k-2)$。每个坐标恰有一个正一、一个负一，其余为零。在该坐标上，各点代价之和是中心坐标的偶凸函数，故在零处取最小值。对坐标求和并除以 $k$，可知任意中心的最大点代价至少为原点处的公共代价。

::: {.theorem #thm-appe-lp-jung-l3-attainment title="有序对坐标中的三次等号见证" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.real_l3_attainment"}
对任意整数 $k\ge2$，实 $\ell_3^{k(k-1)}$ 中存在 $k$ 点列表，满足对所有 $i$ 有 $\|X_i\|_3^3=2(k-1)$，对 $i\ne j$ 有 $\|X_i-X_j\|_3^3=4(k+2)$，且每个坐标上 $\sum_i X_{it}|X_{it}|=0$。每个环境空间中的中心都满足 $R_3(X;z)\ge (k-1)\Delta_3(X)/(2(k+2))$。
:::

::: {.proof #pf-appe-lp-jung-l3-attainment}
取 $p=3$，有序对点云给出所述的点代价与点对代价。符号相反的坐标值在平衡式中抵消，而平均代价论证给出任意中心处的下界 $2(k-1)$。除以 $4(k+2)$ 就得到 [@thm-appe-lp-jung-l3-upper] 中的系数。完整证明由 Lean 内核检查。
:::

## E.8.1.20.2 四点与五点的四次矩估计

对 $p=4$，记 $D=\Delta_4(X)$ 和 $M=\sum_t(\sum_i\mu_i a_{it}^2)^2$。展开 $(a_{it}-a_{jt})^4$ 并消去含三次项的混合项，得到 $W=F+3M$。对 $\lambda\ge0$，将 $a_{it}a_{jt}+(\lambda/2)(a_{it}^2+a_{jt}^2)$ 的平方按权重对所有有序点对求和，再对坐标求和，其中对角项贡献 $(1+\lambda)^2PF$。展开这个和式，再用立方平衡，得到 $(\lambda^2/2)F+(1+\lambda^2/2)M$。消去 $M$ 得

$$
[2-2\lambda^2+6(1+\lambda)^2P]F\le (2+\lambda^2)W.
$$

对 $k=4,5$，设 $c_k=(k-1)/(2(k+6))$ 和 $P_k=1/k+\frac{k}{k-1}\left(\frac{7}{8k}\right)^2$。

若 $D=0$，取公共点为中心即可得到零半径。否则假设 $F>c_kD$。当 $k=4$ 时取 $\lambda=3/5$，当 $k=5$ 时取 $\lambda=107/200$。直接代入得到

$$
(2+\lambda^2)(1-P_k)/2
<
[2-2\lambda^2+6(1+\lambda)^2P_k]c_k.
$$

若以更大的 $P$ 代替 $P_k$，左边减小，右边方括号内的系数增大。结合 $W\le(1-P)D/2$，可知 $P<P_k$。对其余 $k-1$ 个权重相对于 $1/k$ 的偏差使用 Cauchy–Schwarz 不等式，得 $(\mu_i-1/k)^2\le(1-1/k)(P-1/k)$，故 $\mu_i>1/(8k)$，所有点均活跃。

令 $b_i=\mu_i^{1/3}$ 和 $q=k^{-1/3}$。在一个固定坐标上，记 $v_i=(b_i a_{it})^2$、$S=\sum_i v_i$ 和 $T=\sum_i(b_i-q/2)v_i$。立方平衡给出 $v_i^{3/2}\le\sum_{j\ne i}v_j^{3/2}\le(\sum_{j\ne i}v_j)^{3/2}$，故 $2v_i\le S$。由 $b_i>q/2$ 可得

$$
\sum_i (4qb_i-2q^2)v_i^2\le 2qST\le(T+qS/2)^2.
$$

最后的平方等于 $(\sum_i\mu_i a_{it}^2)^2$。对坐标求和得到 $M\ge F\sum_i(4qb_i-2q^2)b_i^4$。和式中的每项为 $2\mu_i^2-2b_i^4(b_i-q)^2$。分解立方差可知 $b_i^4(b_i-q)^2\le(\mu_i-1/k)^2$，故 $M\ge2F/k$。再由 $W=F+3M$ 和 $P\ge1/k$ 得 $(1+6/k)F\le(1-1/k)D/2$，与 $F>c_kD$ 矛盾。

::: {.theorem #thm-appe-lp-jung-l4-four-upper title="实四点列表的四次上界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/J4L4ExactAndQuantumSeparation.real_l4_four_point_upper"}
对任意整数 $d\ge0$，实 $\ell_4^d$ 中任意四点列表 $X$ 都有中心 $z\in\ell_4^d$，使每个 $i$ 同时满足

$$
\|X_i-z\|_4^4\le \frac{3}{20}\Delta_4(X),\qquad
\|X_i-z\|_4\le (3/20)^{1/4}\Delta_1(X)
$$

其中 $\Delta_1$ 是同一 $\ell_4^d$ 范数下的通常直径。
:::

::: {.proof #pf-appe-lp-jung-l4-four-upper}
取 $k=4$，四次矩估计给出 $F\le3D/20$。两边开四次方保持不等式，得到同一中心处的通常范数界。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-lp-jung-l4-four-exact title="十二个实坐标中的精确四次阈值" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/J4L4ExactAndQuantumSeparation.real_l4_twelve_four_point_exact"}
实数系数 $c$ 在 $\ell_4^{12}$ 的四点列表上对指数四可用，当且仅当 $c\ge3/20$。
:::

::: {.proof #pf-appe-lp-jung-l4-four-exact}
四点的有序对点云有十二个坐标，原点处的半径四次幂为 $6$，直径四次幂为 $40$。平均代价论证表明每个中心的代价都至少为 $6$，故可用系数至少为 $6/40$。反过来，[@thm-appe-lp-jung-l4-four-upper] 给出系数 $3/20$ 的中心，而直径的四次幂非负。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-lp-jung-l4-five-upper title="实五点列表的四次上界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.real_l4_five_point_upper"}
对任意整数 $d\ge0$，实 $\ell_4^d$ 中任意五点列表 $X$ 都有中心 $z\in\ell_4^d$，使所有 $i$ 满足 $\|X_i-z\|_4^4\le(2/11)\Delta_4(X)$。
:::

::: {.proof #pf-appe-lp-jung-l4-five-upper}
取 $k=5$，四次矩估计在极小中心处给出 $F\le2D/11$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-lp-jung-l4-five-attainment title="二十个实坐标中的四次等号见证" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.real_l4_five_point_attainment"}
实 $\ell_4^{20}$ 中存在五点列表 $X$，满足对所有 $i$ 有 $\|X_i\|_4^4=8$，对 $i\ne j$ 有 $\|X_i-X_j\|_4^4=44$，且每个坐标上 $\sum_i X_{it}^3=0$。每个环境空间中的中心都满足 $R_4(X;z)\ge(2/11)\Delta_4(X)$。
:::

::: {.proof #pf-appe-lp-jung-l4-five-attainment}
五点的有序对点云给出点代价 $8$ 与点对代价 $44$。符号相反的坐标值在立方和中抵消，而平均代价论证使每个中心的半径四次幂至少为 $8$。故 $8/44$ 达到 [@thm-appe-lp-jung-l4-five-upper] 的上界。完整证明由 Lean 内核检查。
:::

**任意列表长度（`手工推导`）。** 上面的估计先用 $\lambda$ 不等式排除小于 $1/(8k)$ 的权重，这一步只对 $k=4,5$ 做了代入。E.8.1.20.3 末尾的手工推导不需要这一步。它对每个 $k\ge2$ 直接给出 $M\ge2F/k$，从而 $J_k(L_4)^4=(k-1)/(2(k+6))$；$k=2$ 时这是中点给出的 $1/16$。

## E.8.1.20.3 由坐标极值的中点得到六次界

::: {.theorem #thm-appe-lp-jung-l6-four-upper title="实四点列表的六次上界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.real_l6_four_point_upper"}
对任意整数 $d\ge0$，实 $\ell_6^d$ 中任意四点列表 $X$ 都有中心 $z\in\ell_6^d$，使所有 $i$ 满足 $\|X_i-z\|_6^6\le(3/64)\Delta_6(X)$。
:::

::: {.proof #pf-appe-lp-jung-l6-four-upper}
取 $z_t$ 为坐标 $t$ 上的最小值与最大值的中点。若 $X_{it}\ge z_t$，该坐标的残差至多为它到最小值的距离的一半。若 $X_{it}\le z_t$，则用最大值。在两种情形中，残差的六次幂至多为 $2^{-6}\sum_{j\ne i}|X_{it}-X_{jt}|^6$，因为所选距离要么为零，要么已计入和式。对坐标求和，得到至多为三个点对代价之和的 $2^{-6}$ 倍，每个点对代价均不超过 $\Delta_6(X)$。完整证明由 Lean 内核检查。
:::

**任意列表长度与一切不小于二的实指数（`手工推导`）。** [@thm-appe-lp-jung-l6-four-upper] 的系数 $3/64$ 不是最优的。设 $p\ge2$ 为实数。下面的估计对每个 $k\ge2$ 给出 $F\le\frac{k-1}{2(k-2+2^{p-1})}\Delta_p(X)$，有序对点云达到这个界。这段推导未形式化，不计入 Lean 验证。

E.8.1.20.1 的极小中心与权重对每个 $p>1$ 都存在：坐标代价 $|a|^p$ 连续可微，导数为 $p\,a|a|^{p-2}$，论证不变。于是每个坐标上都有 $\sum_i\mu_ia_{it}|a_{it}|^{p-2}=0$，且 $W\le(1-P)\Delta_p(X)/2\le(1-1/k)\Delta_p(X)/2$。

对实数 $a,b$，令

$$
\kappa(a,b)=|a-b|^p-|a|^p-|b|^p+p\bigl(a|a|^{p-2}b+b|b|^{p-2}a\bigr).
$$

固定一个坐标并略去下标 $t$。记 $m=\sum_i\mu_i|a_i|^p$ 与 $K=\sum_{i,j}\mu_i\mu_j\kappa(a_i,a_j)$，这里对所有有序点对求和，包括 $i=j$。按权重 $\mu_i\mu_j$ 对 $|a_i-a_j|^p$ 求和时，平衡条件消去混合项，所以这个坐标对 $2W$ 的贡献是 $2m+K$。由 $\sum_tm_t=F$，对坐标求和得到 $2W=2F+\sum_tK_t$。

记 $S=\sum_i|a_i|^p$，对全部 $k$ 个点不加权求和。下面证明

$$
K\cdot S\ge(2^p-4)\,m^2 .
$$

$p=2$ 时有 $\kappa(a,b)=2ab$ 与 $K=2(\sum_i\mu_ia_i)^2\ge0$，这就是所要的结论。下设 $p>2$。这时 $\kappa(a,0)=0$、$\kappa(-a,-b)=\kappa(a,b)$，且 $\kappa(a,a)=(2p-2)|a|^p$。因此 $a_i=0$ 的点不进入任何一项，下面的和式只对 $a_i\ne0$ 的点求和。对 $a,b>0$，令 $\omega(a,b)=\kappa(a,-b)=(a+b)^p-a^p-b^p-p(a^{p-1}b+ab^{p-1})$。推导末尾将证明

$$
\omega(a,b)=p(p-1)(p-2)(p-3)\int_0^a\!\!\int_0^b(a-\sigma)(b-\tau)(\sigma+\tau)^{p-4}\,d\tau\,d\sigma .
$$

对每个 $p$，Cauchy–Schwarz 不等式都给出 $m^2\le S\sum_i\mu_i^2|a_i|^p$。

先设 $2<p\le3$。对 $a,b>0$，令 $\theta(a,b)=(a+b)^p+|a-b|^p-2a^p-2b^p$，于是 $\kappa(a,b)=\theta(a,b)-\omega(a,b)$，且 $\theta(a,a)=(2^p-4)a^p$。这里 $\theta\ge0$：幂平均不等式给出 $\frac12\bigl[(a+b)^p+|a-b|^p\bigr]\ge(a^2+b^2)^{p/2}$，而 $(a^2+b^2)^{p/2}\ge a^p+b^p$。记 $a_i$ 的符号为 $\varepsilon_i=\pm1$。于是

$$
K=\sum_{\varepsilon_i=\varepsilon_j}\mu_i\mu_j\,\theta(|a_i|,|a_j|)-\sum_{i,j}\varepsilon_i\varepsilon_j\mu_i\mu_j\,\omega(|a_i|,|a_j|),
$$

其中第一个和式对同号的有序点对求和，第二个对所有有序点对求和。$p=3$ 时 $\omega$ 为零。$2<p<3$ 时，把 $(\sigma+\tau)^{p-4}=\Gamma(4-p)^{-1}\int_0^\infty x^{3-p}e^{-x(\sigma+\tau)}\,dx$ 代入 $\omega$ 的积分表示。所有被积函数都为正，故可以交换积分次序。记 $\Phi_a(x)=\int_0^a(a-\sigma)e^{-x\sigma}\,d\sigma$ 与 $c_p=p(p-1)(p-2)(3-p)/\Gamma(4-p)>0$。由 $0\le\Phi_a(x)\le\min(a^2/2,\,a/x)$，下面的积分有限，且

$$
-\sum_{i,j}\varepsilon_i\varepsilon_j\mu_i\mu_j\,\omega(|a_i|,|a_j|)=c_p\int_0^\infty x^{3-p}\Bigl(\sum_i\varepsilon_i\mu_i\Phi_{|a_i|}(x)\Bigr)^2dx\ge0 .
$$

第一个和式的各项都非负。只保留 $i=j$ 的项，得到 $K\ge(2^p-4)\sum_i\mu_i^2|a_i|^p$，所要的结论随之成立。这一步没有用到平衡条件。

再设 $p>3$。由 $\omega$ 的积分表示可知 $\omega\ge0$，特别地 $c=\omega(1,1)=2^p-2-2p\ge0$。推导末尾还将证明，对 $a,b>0$ 有

$$
2(a^p+b^p)\,\omega(a,b)\ge c\,(ab)^{p-1}(a+b)^2 .
$$

此外，$a$ 与 $b$ 同号时 $\kappa(a,b)\ge0$：对 $0<b\le a$ 与 $x=b/a$，Bernoulli 不等式 $(1-x)^p\ge1-px$ 给出 $\kappa(a,b)\ge a^px^{p-1}(p-x)\ge0$。按 $a_i$ 的符号把点分为正侧与负侧，正侧的值记作 $\alpha_i>0$，负侧的绝对值记作 $\beta_j>0$。于是 $K\ge(2p-2)\sum_i\mu_i^2|a_i|^p+2\Omega$，其中 $\Omega=\sum\mu_i\mu_j\,\omega(\alpha_i,\beta_j)$ 对正侧的 $i$ 与负侧的 $j$ 求和。平衡条件说明两侧的 $\sum\mu|a|^{p-1}$ 相等，记公共值为 $s$。若 $s=0$，正权重的点都有 $a_i=0$，故 $m=0$。否则把 $m$ 在正侧的部分乘以负侧的和 $s$，把负侧的部分乘以正侧的和 $s$：

$$
ms=\sum\mu_i\mu_j(\alpha_i\beta_j)^{p-1}(\alpha_i+\beta_j),
$$

求和范围与 $\Omega$ 相同。以 $\mu_i\mu_j(\alpha_i\beta_j)^{p-1}$ 为权重使用 Cauchy–Schwarz 不等式，这些权重之和为 $s^2$，得到 $m^2\le\sum\mu_i\mu_j(\alpha_i\beta_j)^{p-1}(\alpha_i+\beta_j)^2$。由于 $c\ge0$ 且 $\omega\ge0$，上面关于 $\omega$ 的不等式与 $\alpha_i^p+\beta_j^p\le S$ 给出

$$
c\,m^2\le\sum\mu_i\mu_j\cdot2(\alpha_i^p+\beta_j^p)\,\omega(\alpha_i,\beta_j)\le2S\,\Omega .
$$

把它与 $(2p-2)m^2\le(2p-2)S\sum_i\mu_i^2|a_i|^p$ 相加，得到系数 $(2p-2)+c=2^p-4$。

现在对坐标求和。$S_t=0$ 的坐标有 $m_t=0$。在其余坐标上 $K_t\ge(2^p-4)m_t^2/S_t$，再用一次 Cauchy–Schwarz 不等式得 $\sum_tK_t\ge(2^p-4)(\sum_tm_t)^2/\sum_tS_t$。分母为 $\sum_i\|X_i-z\|_p^p\le kF$，故 $\sum_tK_t\ge(2^p-4)F/k$。因此

$$
\Bigl(1+\frac{2^{p-1}-2}{k}\Bigr)F\le W\le\Bigl(1-\frac1k\Bigr)\frac{\Delta_p(X)}{2},
$$

即 $F\le\frac{k-1}{2(k-2+2^{p-1})}\Delta_p(X)$。

有序对点云的点代价为 $2(k-1)$，点对代价为 $2^{p+1}+4(k-2)$，而 E.8.1.20.1 的平均代价论证对每个 $p\ge1$ 成立。结合本节开头的逼近与条件期望论证，对每个实数 $p\ge2$ 与每个 $k\ge2$，

$$
J_k(L_p)^p=\frac{k-1}{2(k-2+2^{p-1})} .
$$

$p=2$ 时它是 $(k-1)/(2k)$。$p=4$ 时它是 $(k-1)/(2(k+6))$，$k=4,5$ 时给出冻结定理的 $3/20$ 与 $2/11$。用 E.8.1.20.2 的记号，有 $\kappa(a,b)=6a^2b^2$ 与 $\sum_tK_t=6M$，所以这个估计就是 $M\ge2F/k$。$p=6$ 时它是 $(k-1)/(2(k+30))$，$k=4$ 时等于 $3/68<3/64$。

最后还需证明 $p>2$ 时 $\omega$ 的积分表示，以及 $p>3$ 时上面关于 $\omega$ 的不等式。令 $r=p-2$。对 $s\ge0$ 与 $t>0$ 有 $\partial_t\bigl[(s+t)^r-s^r-t^r\bigr]=r\bigl[(s+t)^{r-1}-t^{r-1}\bigr]=r(r-1)\int_0^s(\sigma+t)^{r-2}\,d\sigma$。函数 $(\sigma+\tau)^{r-2}$ 为正，又因为 $r>0$，它在矩形 $[0,s]\times[0,t]$ 上可积。差 $(s+t)^r-s^r-t^r$ 关于 $t\ge0$ 连续，在 $t=0$ 处为零，且 $t^{r-1}$ 在 $0$ 附近可积。于是对 $t$ 积分得到 $(s+t)^r-s^r-t^r=r(r-1)\int_0^s\!\int_0^t(\sigma+\tau)^{r-2}\,d\tau\,d\sigma$。同样，$\omega(s,t)$ 在 $s=0$ 或 $t=0$ 时为零，其混合偏导数为 $p(p-1)\bigl[(s+t)^r-s^r-t^r\bigr]$。再积分一次并交换积分次序，即得 $\omega$ 的积分表示。

设 $p>3$。记 $g=(ab)^{1/2}$，令 $a=ge^{u}$ 与 $b=ge^{-u}$，并把 $\sigma$ 换成 $a\sigma$、$\tau$ 换成 $b\tau$：

$$
\omega(a,b)=p(p-1)(p-2)(p-3)\,g^p\int_0^1\!\!\int_0^1(1-\sigma)(1-\tau)\,(e^{u}\sigma+e^{-u}\tau)^{p-4}\,d\tau\,d\sigma .
$$

权重 $(1-\sigma)(1-\tau)$ 关于 $\sigma$ 与 $\tau$ 对称，所以最后一个因子可以换成 $E_u(\sigma,\tau)$，即它与 $(e^{-u}\sigma+e^{u}\tau)^{p-4}$ 的平均。$u=0$ 时它是 $E_0=(\sigma+\tau)^{p-4}$，用 $E_0$ 计算积分得到 $\omega(g,g)=c\,g^p$。

若 $p\ge4$，记 $e^{u}\sigma+e^{-u}\tau=2(\sigma\tau)^{1/2}\cosh(u+\delta)$，其中 $\delta=\frac12\ln(\sigma/\tau)$；交换 $\sigma$ 与 $\tau$ 会把 $\delta$ 换成 $-\delta$。函数 $\psi(v)=(\cosh v)^{p-4}$ 是偶函数且凸，因为 $\psi''(v)=(p-4)(\cosh v)^{p-6}\bigl(1+(p-4)\sinh^2v\bigr)\ge0$。所以 $u\mapsto\frac12[\psi(u+\delta)+\psi(u-\delta)]$ 也是偶函数且凸，从而在 $u=0$ 处取最小值。于是 $E_u\ge E_0$，且 $\omega(a,b)\ge c\,(ab)^{p/2}$。由 $(ab)^{p/2-1}(a+b)^2\le4\bigl(\frac{a+b}{2}\bigr)^p\le2(a^p+b^p)$ 即得上面关于 $\omega$ 的不等式。

若 $3<p<4$，函数 $z\mapsto z^{p-4}$ 在正半轴上是凸的，而 $e^{u}\sigma+e^{-u}\tau$ 与 $e^{-u}\sigma+e^{u}\tau$ 的平均为 $(\sigma+\tau)\cosh u$。所以 $E_u\ge(\cosh u)^{p-4}E_0$，再代入 $\cosh u=(a+b)/(2g)$，得到 $\omega(a,b)\ge c\,(ab)^2\bigl(\frac{a+b}{2}\bigr)^{p-4}$。于是上面关于 $\omega$ 的不等式化为 $(ab)^{p-3}\bigl(\frac{a+b}{2}\bigr)^{6-p}\le\frac{a^p+b^p}{2}$，它由 $(ab)^{1/2}\le\frac{a+b}{2}$ 与 $\bigl(\frac{a+b}{2}\bigr)^p\le\frac{a^p+b^p}{2}$ 得出。

## E.8.1.20.4 四个 Hermitian 点与复矩阵中心

记 $S_p^m$ 为复 $m\times m$ 矩阵空间，在 $p=4,6$ 时采用 Schatten 范数 $\|A\|_p^p=\operatorname{Tr}((A^*A)^{p/2})$，其中迹未经归一化。若 $A$ 为 Hermitian 矩阵，此式化为 $\operatorname{Tr}(A^p)$。若各点均为 Hermitian 矩阵，把任意复中心 $Z$ 换成其 Hermitian 部分 $H=(Z+Z^*)/2$，由范数的三角不等式及伴随不变性可知各点代价只会减小或保持不变。对 Hermitian 点 $X_i$，函数 $s\mapsto\operatorname{Tr}((X_i-sH)^p)$ 是仿射直线上范数的 $p$ 次幂，故为凸函数。由迹的循环性，它在零处的导数为 $-p\operatorname{Tr}(X_i^{p-1}H)$。若 $\sum_iX_i^{p-1}=0$，对各点的切线不等式取平均，得到 $H$ 处的平均代价至少为原点处的平均代价。若原点处各点代价相等，公共值就是所有复中心上的最大点代价的最小值。

使用四组符号 $(+,+,+)$、$(+,-,-)$、$(-,+,-)$ 和 $(-,-,+)$。在六阶点云中，每组符号给出一个由三个二阶块组成的块对角矩阵。第 $j$ 块取为 $cI+sB+tC$，其中 $c$ 为第 $j$ 个符号乘以 $9/8$，$s,t$ 是按下标递增排列的其余两个符号。这里 $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，$C=\operatorname{diag}(1,-1)$。这两个矩阵满足 $B^2=C^2=I$ 与 $BC=-CB$。

::: {.theorem #thm-appe-lp-jung-s4-six-lower title="六阶矩阵中的四点四次见证" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/J4L4ExactAndQuantumSeparation.schatten4_six_four_point_lower"}
$S_4^6$ 中存在四点列表 $X$，满足 $\Delta_4(X)=49953/64$ 和 $R_4(X;0)=255459/2048$，且任意复矩阵中心 $Z$ 都满足 $R_4(X;Z)\ge(85153/532832)\Delta_4(X)$。
:::

::: {.proof #pf-appe-lp-jung-s4-six-lower}
记 $Y=sB+tC$，则每个块都有 $Y^2=2I$ 和 $\operatorname{Tr}(Y)=0$，其四次幂的迹为 $2(c^4+12c^2+4)$。两个不同符号组恰在两个位置异号，因此一个块的四次距离代价为 $128$，另两个块的代价各为 $32(1+6(9/8)^2+(9/8)^4)$。对迹求和给出所述的点代价与直径四次幂。每个块的立方为 $(c^3+6c)I+(3c^2+2)Y$，对四组符号求和为零。两种幂值之比为 $85153/532832$，故切线论证给出所述下界。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-lp-jung-s4-six-separation title="与实四次通用界的严格分离" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/J4L4ExactAndQuantumSeparation.schatten4_six_strict_real_l4_separation"}
对所有有限维实 $\ell_4^d$ 中的四点列表都可用的最小四次系数为 $3/20$。数 $85153/532832$ 严格大于 $3/20$，且至多为 $S_4^6$ 中四点列表的可用四次系数的下确界。
:::

::: {.proof #pf-appe-lp-jung-s4-six-separation}
[@thm-appe-lp-jung-l4-four-upper] 的上界对每个有限维数成立，而 [@thm-appe-lp-jung-l4-four-exact] 在十二维给出必要性。取列表中任一点为中心，可知复矩阵空间的可用系数集合含有 $1$。由 [@thm-appe-lp-jung-s4-six-lower] 及其见证的正直径，每个复矩阵空间的可用系数都至少为 $85153/532832$。比较有理数即得严格间隙。完整证明由 Lean 内核检查。
:::

## E.8.1.20.5 同一矩阵点云给出两种指数的分离

对四阶点云，沿用上述四组符号。记第 $i$ 组为 $\sigma_i$，令 $Y_i=\sum_{j=1}^3\sigma_{ij}G_j$，其中三个对称整数生成元为

$$
G_1=\begin{pmatrix}-1&0&0&-1\\0&-1&1&0\\0&1&1&0\\-1&0&0&1\end{pmatrix},
\qquad
G_2=\begin{pmatrix}-1&-1&0&0\\-1&1&0&0\\0&0&-1&1\\0&0&1&1\end{pmatrix},
$$

$$
G_3=\begin{pmatrix}-1&0&-1&0\\0&1&0&1\\-1&0&1&0\\0&1&0&-1\end{pmatrix}.
$$

按矩阵乘法得到下表。例如计算点对的迹时，若两个符号在下标 $a,b$ 处翻转，差矩阵就形如 $2(\pm G_a\pm G_b)$。幂的对角线之和给出相应的迹，最后一列则对奇次幂逐项进行矩阵求和。

| $p$ | $\operatorname{Tr}(Y_i^p)$ | $i\ne j$ 时的 $\operatorname{Tr}((Y_i-Y_j)^p)$ | $\sum_iY_i^{p-1}$ |
| --- | ---: | ---: | ---: |
| $4$ | $288$ | $1792$ | $0$ |
| $6$ | $3456$ | $53248$ | $0$ |

::: {.theorem #thm-appe-lp-jung-s4-four-lower title="四阶点云给出的更强四次界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.schatten4_four_by_four_lower"}
对 $S_4^4$ 中上述列表 $Y$，任意复矩阵中心 $Z$ 均满足 $R_4(Y;Z)\ge(9/56)\Delta_4(Y)$。各系数满足 $3/20<85153/532832<9/56$。
:::

::: {.proof #pf-appe-lp-jung-s4-four-lower}
立方和为零，原点处的公共代价为 $288$，故切线论证给出 $R_4(Y;Z)\ge288$。除以 $1792$ 得到 $9/56$。交叉相乘即可验证各严格不等式。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-appe-lp-jung-s6-four-lower title="同一四阶点云给出的六次分离" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.schatten6_four_by_four_lower"}
对 $S_6^4$ 中同一列表 $Y$，任意复矩阵中心 $Z$ 均满足 $R_6(Y;Z)\ge(27/416)\Delta_6(Y)$，且 $27/416>3/64$。
:::

::: {.proof #pf-appe-lp-jung-s6-four-lower}
这次五次幂之和为零。切线论证给出 $R_6(Y;Z)\ge3456$，除以 $53248$ 即得 $27/416$。它严格大于 $3/64$，故得到与 [@thm-appe-lp-jung-l6-four-upper] 的分离。完整证明由 Lean 内核检查。
:::

**指数二到三之间矩阵空间不产生分离（`手工推导`）。** 对每个 $k\ge2$ 与每个满足 $2\le p\le3$ 的实数 $p$，

$$
J_k(S_p)^p=J_k(L_p)^p=\frac{k-1}{2(k-2+2^{p-1})} .
$$

$p=3$ 时它是 $(k-1)/(2(k+2))$。这段推导未形式化，不计入 Lean 验证。

关键是 E.8.1.20.3 中数值估计的矩阵形式。对同阶 Hermitian 矩阵 $A,B$，取谱分解 $A=\sum_ka_k\Pi_k$ 与 $B=\sum_lb_l\Pi'_l$，其中各 $a_k$ 互不相同，各 $b_l$ 互不相同，零特征值的投影也计入，所以两组投影的和都是单位矩阵。对二元实函数 $g$，记

$$
\langle g\rangle_{A,B}=\sum_{k,l}\operatorname{Tr}(\Pi_k\Pi'_l)\,g(a_k,b_l).
$$

各权重 $\operatorname{Tr}(\Pi_k\Pi'_l)$ 非负，并且 $\langle u(a)v(b)\rangle_{A,B}=\operatorname{Tr}(u(A)v(B))$，$\langle u(a)\rangle_{A,B}=\operatorname{Tr}u(A)$。令 $\gamma(a,b)=|a-b|^p$（$ab\le0$ 时）与 $\gamma(a,b)=2|a|^p+2|b|^p-(|a|+|b|)^p$（$ab>0$ 时）。下面证明，$2\le p\le3$ 时

$$
\operatorname{Tr}|A-B|^p\ge\langle\gamma\rangle_{A,B}.
$$

记 $\varepsilon_a$ 为实数 $a$ 的符号，$a=0$ 时取零。用 E.8.1.20.3 的 $\omega$ 直接展开，得 $\gamma(a,b)=|a|^p+|b|^p-p\bigl(a|a|^{p-2}b+b|b|^{p-2}a\bigr)-\varepsilon_a\varepsilon_b\,\omega(|a|,|b|)$。$p=3$ 时 $\omega=0$，上面的不等式成为 $\operatorname{Tr}|A-B|^3\ge\operatorname{Tr}|A|^3+\operatorname{Tr}|B|^3-3\operatorname{Tr}(A|A|B)-3\operatorname{Tr}(B|B|A)$，这是 [@thm-appe-lp-jung-l3-upper] 的证明中那条数值不等式的矩阵形式。$p=2$ 时 $\gamma(a,b)=(a-b)^2$，两边相等。证明分四步。

第一步处理半正定矩阵。设 $T_1,T_2$ 为同阶半正定矩阵，$p\ge2$ 为实数，则

$$
\operatorname{Tr}|T_1-T_2|^p+\bigl\langle(x+y)^p\bigr\rangle_{T_1,T_2}\ge2\operatorname{Tr}T_1^p+2\operatorname{Tr}T_2^p .
$$

$p=2$ 时两边相等。设 $p>2$，记 $(u)_+=\max(u,0)$。对实数 $t$ 有 $|t|^p=\frac12p(p-1)(p-2)\int_0^\infty(|t|-s)_+^2\,s^{p-3}\,ds$。所以只需对每个 $s\ge0$ 证明

$$
\operatorname{Tr}(|T_1-T_2|-s)_+^2+\bigl\langle(x+y-s)_+^2\bigr\rangle_{T_1,T_2}\ge2\operatorname{Tr}(T_1-s)_+^2+2\operatorname{Tr}(T_2-s)_+^2 ,
$$

再乘以 $\frac12p(p-1)(p-2)s^{p-3}$ 对 $s$ 积分。各项在 $s$ 超过两个矩阵的范数之和后为零，而 $s^{p-3}$ 在零附近可积。

对 Hermitian 矩阵 $X,Z$ 与 $s\ge0$ 有 $\operatorname{Tr}(|X|-s)_+^2\ge2\operatorname{Tr}(XZ)-\operatorname{Tr}Z^2-2s\|Z\|_1$。事实上，把 $X$ 的特征值截断到区间 $[-s,s]$ 得到矩阵 $Y$，并令 $D=X-Y$。则 $\operatorname{Tr}D^2=\operatorname{Tr}(|X|-s)_+^2$，由 $\operatorname{Tr}(D-Z)^2\ge0$ 得 $\operatorname{Tr}D^2\ge2\operatorname{Tr}(DZ)-\operatorname{Tr}Z^2$，而 $Y$ 的特征值的绝对值不超过 $s$，故 $\operatorname{Tr}(YZ)\le s\|Z\|_1$。取 $X=T_1-T_2$ 与 $Z=G_1-G_2$，其中 $G_i=(T_i-s)_+$。这时 $\|Z\|_1\le\operatorname{Tr}G_1+\operatorname{Tr}G_2$，且 $T_iG_i=G_i^2+sG_i$，代入并整理得

$$
\operatorname{Tr}(|T_1-T_2|-s)_+^2\ge\operatorname{Tr}G_1^2+\operatorname{Tr}G_2^2-2\operatorname{Tr}(T_1G_2)-2\operatorname{Tr}(T_2G_1)+2\operatorname{Tr}(G_1G_2).
$$

右边的后三项等于 $-\bigl\langle2x(y-s)_++2y(x-s)_+-2(x-s)_+(y-s)_+\bigr\rangle_{T_1,T_2}$，而 $\operatorname{Tr}G_1^2+\operatorname{Tr}G_2^2=\bigl\langle(x-s)_+^2+(y-s)_+^2\bigr\rangle_{T_1,T_2}$。于是所要的不等式归结为：对 $x,y\ge0$，

$$
(x+y-s)_+^2\ge(x-s)_+^2+(y-s)_+^2+2x(y-s)_++2y(x-s)_+-2(x-s)_+(y-s)_+ .
$$

若 $x,y\ge s$，左边减右边等于 $s^2$。若 $x\ge s>y$，它等于 $y^2$，$y\ge s>x$ 时等于 $x^2$。若 $x,y<s$，右边为零。

第二步是一条超可加性。在同阶复矩阵构成的空间上取内积 $(Y,Y')=\operatorname{Tr}(Y^*Y')$。对半正定矩阵 $C$，记 $\mathcal L_C$ 为左乘 $Y\mapsto CY$，$\mathcal R_C$ 为右乘 $Y\mapsto YC$。它们都是这个内积空间上的半正定算子，左乘与右乘可交换。若 $C=\sum_kc_k\Pi_k$ 与 $D=\sum_ld_l\Pi'_l$ 是谱分解，则 $\mathcal L_C$ 与 $\mathcal R_D$ 的联合谱投影是 $Y\mapsto\Pi_kY\Pi'_l$，所以对二元函数 $g$ 有 $\bigl(I,g(\mathcal L_C,\mathcal R_D)I\bigr)=\langle g\rangle_{C,D}$，其中 $I$ 是单位矩阵。

设 $\lambda>0$，$\mathcal L$ 与 $\mathcal R$ 是有限维内积空间上可交换的半正定算子。对每个向量 $v$，

$$
\bigl(v,\mathcal L\mathcal R(\lambda+\mathcal L+\mathcal R)^{-1}v\bigr)=\inf_{v_1+v_2+v_3=v}\Bigl[(v_1,\mathcal Lv_1)+(v_2,\mathcal Rv_2)+\lambda^{-1}(v_3,\mathcal L\mathcal Rv_3)\Bigr].
$$

在公共特征基下三个二次型都是对角的，问题按坐标分离。对联合特征值 $(x,y)$ 与复数 $c$，要求 $x|c_1|^2+y|c_2|^2+\lambda^{-1}xy|c_3|^2$ 在 $c_1+c_2+c_3=c$ 下的下确界。$x,y>0$ 时，Cauchy–Schwarz 不等式给出 $|c|^2\bigl(\frac1x+\frac1y+\frac{\lambda}{xy}\bigr)^{-1}=|c|^2\frac{xy}{\lambda+x+y}$。$x=0$ 或 $y=0$ 时下确界为零。

现设 $C_1,D_1,C_2,D_2$ 为同阶半正定矩阵，$T_1=C_1+D_1$，$T_2=C_2+D_2$，并记 $\rho_\lambda(x,y)=xy/(\lambda+x+y)$。则

$$
\langle\rho_\lambda\rangle_{T_1,T_2}\ge\langle\rho_\lambda\rangle_{C_1,D_2}+\langle\rho_\lambda\rangle_{D_1,C_2}.
$$

事实上 $\mathcal L_{T_1}=\mathcal L_{C_1}+\mathcal L_{D_1}$，$\mathcal R_{T_2}=\mathcal R_{D_2}+\mathcal R_{C_2}$，且

$$
\mathcal L_{T_1}\mathcal R_{T_2}-\mathcal L_{C_1}\mathcal R_{D_2}-\mathcal L_{D_1}\mathcal R_{C_2}=\mathcal L_{C_1}\mathcal R_{C_2}+\mathcal L_{D_1}\mathcal R_{D_2}
$$

是半正定算子，因为对半正定矩阵 $C,C'$ 有 $(Y,CYC')=\|C^{1/2}YC'^{1/2}\|_2^2\ge0$。所以对 $I$ 的任一分解 $I=v_1+v_2+v_3$，算子对 $(\mathcal L_{T_1},\mathcal R_{T_2})$ 的三项之和不小于 $(\mathcal L_{C_1},\mathcal R_{D_2})$ 的三项之和加上 $(\mathcal L_{D_1},\mathcal R_{C_2})$ 的三项之和，后两者又分别不小于各自的下确界。对左边取下确界即得。把 $C_1,D_1$ 乘以 $\sigma>0$、把 $C_2,D_2$ 乘以 $\tau>0$，同一不等式对函数 $xy/(\lambda+\sigma x+\tau y)$ 成立。这一步不需要任何正交条件。

第三步是重组不等式。对 $x,y\ge0$ 记 $\Upsilon(x,y)=(x+y)^p-x^p-y^p$。设上面的四个矩阵还满足 $C_1C_2=0$ 与 $D_1D_2=0$，且 $2\le p\le3$，则

$$
\langle\Upsilon\rangle_{T_1,T_2}\le\langle\Upsilon\rangle_{C_1,D_2}+\langle\Upsilon\rangle_{D_1,C_2}.
$$

$p=2$ 时 $\Upsilon=2xy$，而 $\operatorname{Tr}(T_1T_2)=\operatorname{Tr}(C_1D_2)+\operatorname{Tr}(D_1C_2)$，因为 $\operatorname{Tr}(C_1C_2)=\operatorname{Tr}(D_1D_2)=0$。$p=3$ 时 $\Upsilon=3x^2y+3xy^2$。展开 $\operatorname{Tr}(T_1^2T_2)$，除 $\operatorname{Tr}(C_1^2D_2)$ 与 $\operatorname{Tr}(D_1^2C_2)$ 外，每一项在迹的循环意义下都含相邻的 $C_1,C_2$ 或相邻的 $D_1,D_2$，故为零，$\operatorname{Tr}(T_1T_2^2)$ 同理。这两种情形都取等号。

设 $2<p<3$ 并令 $r=p-2$。$\Upsilon$ 在两条坐标轴上为零，混合偏导数为 $p(p-1)(x+y)^r$，所以

$$
\Upsilon(x,y)=p(p-1)\,xy\int_0^1\!\!\int_0^1(\sigma x+\tau y)^r\,d\tau\,d\sigma ,
$$

而对 $u\ge0$ 有 $u^r=\frac{\sin\pi r}{\pi}\int_0^\infty\lambda^{r-1}\frac{u}{\lambda+u}\,d\lambda$。固定 $\sigma,\tau\in(0,1]$ 与 $\lambda>0$，令 $u=\sigma x+\tau y$，则 $xy\,\frac{u}{\lambda+u}=xy-\lambda\,\frac{xy}{\lambda+\sigma x+\tau y}$。第一项 $xy$ 在不等式两边的值相等，这就是 $p=2$ 的情形，正交条件只用在这里。由第二步，第二项在左边的值不大于它在右边的值。所以重组不等式对每个函数 $xy\,u/(\lambda+u)$ 成立。这些函数非负，且不超过 $xy\min(1,u/\lambda)$，故可以乘以 $\lambda^{r-1}$ 对 $\lambda$ 积分，再对 $\sigma$ 与 $\tau$ 积分。

第四步。设 $C,D$ 为同阶半正定矩阵，$2\le p\le3$，则

$$
\operatorname{Tr}(C+D)^p\ge\bigl\langle(x+y)^p\bigr\rangle_{C,D}.
$$

$p=2$ 与 $p=3$ 时展开即知两边相等。设 $2<p<3$，$r=p-2$。对 $t\ge0$ 有 $t^p=\frac{\sin\pi r}{\pi}\int_0^\infty\lambda^{r-1}\frac{t^3}{\lambda+t}\,d\lambda$，把它用于 $C+D$ 的每个特征值与每个 $x+y$，两边都写成 $\lambda$ 的积分。又 $\frac{t^3}{\lambda+t}=t^2-\lambda t+\lambda^2-\frac{\lambda^3}{\lambda+t}$，而 $\operatorname{Tr}(C+D)^j=\langle(x+y)^j\rangle_{C,D}$ 对 $j=0,1,2$ 成立。所以只需对每个 $\lambda>0$ 证明

$$
\Bigl\langle\frac1{\lambda+x+y}\Bigr\rangle_{C,D}\ge\operatorname{Tr}(\lambda+C+D)^{-1}.
$$

记 $\mathcal M=\lambda+\mathcal L_C+\mathcal R_D$，它是正定算子，由第二步的谱公式，左边等于 $(I,\mathcal M^{-1}I)$。对正定算子 $\mathcal M$ 与任意向量 $v,w$，展开 $\bigl(w-\mathcal M^{-1}v,\mathcal M(w-\mathcal M^{-1}v)\bigr)\ge0$ 得 $(v,\mathcal M^{-1}v)\ge2\operatorname{Re}(v,w)-(w,\mathcal Mw)$。取 $v=I$ 与 $w=Q$，其中 $Q=(\lambda+C+D)^{-1}$。则 $(I,Q)=\operatorname{Tr}Q$，且 $(Q,\mathcal MQ)=\operatorname{Tr}\bigl(Q(\lambda Q+CQ+QD)\bigr)=\operatorname{Tr}\bigl(Q^2(\lambda+C+D)\bigr)=\operatorname{Tr}Q$。所以左边不小于 $\operatorname{Tr}Q$。

现在合并四步。给定 Hermitian 矩阵 $A,B$，记 $A_+,A_-$ 为 $A$ 的正部与负部，于是 $A=A_+-A_-$ 且 $A_+A_-=0$，对 $B$ 同理。取 $C_1=A_+$、$C_2=A_-$、$D_1=B_-$ 与 $D_2=B_+$。则 $A-B=T_1-T_2$，$C_1C_2=0$，$D_1D_2=0$。第一步的不等式可写成 $\operatorname{Tr}|T_1-T_2|^p\ge\operatorname{Tr}T_1^p+\operatorname{Tr}T_2^p-\langle\Upsilon\rangle_{T_1,T_2}$。依次使用第一、第三与第四步，并注意 $\Upsilon$ 对称：

$$
\begin{aligned}
\operatorname{Tr}|A-B|^p&\ge\operatorname{Tr}T_1^p+\operatorname{Tr}T_2^p-\langle\Upsilon\rangle_{T_1,T_2}\\
&\ge\operatorname{Tr}T_1^p+\operatorname{Tr}T_2^p-\langle\Upsilon\rangle_{A_+,B_+}-\langle\Upsilon\rangle_{A_-,B_-}\\
&\ge\bigl\langle(x+y)^p\bigr\rangle_{A_+,B_-}+\bigl\langle(x+y)^p\bigr\rangle_{A_-,B_+}-\langle\Upsilon\rangle_{A_+,B_+}-\langle\Upsilon\rangle_{A_-,B_-}.
\end{aligned}
$$

$A_\pm$ 与 $B_\pm$ 分别是 $A$ 与 $B$ 的函数，所以最后一行可以用 $A$ 与 $B$ 的谱投影写成 $\langle g\rangle_{A,B}$。记 $a^+=\max(a,0)$ 与 $a^-=\max(-a,0)$，则 $g(a,b)=(a^++b^-)^p+(a^-+b^+)^p-\Upsilon(a^+,b^+)-\Upsilon(a^-,b^-)$。$a\ge0\ge b$ 时 $g=(a+|b|)^p$，$a,b\ge0$ 时 $g=a^p+b^p-\Upsilon(a,b)$，另外两种情形对称。故 $g=\gamma$，两矩阵不等式得证。

设各点 $X_i$ 为 Hermitian 矩阵。取使 $\max_i\operatorname{Tr}|X_i-Z|^p$ 最小的 Hermitian 中心 $Z$，记 $A_i=X_i-Z$，最小值为 $F$。$F=0$ 时无需证明。函数 $Z\mapsto\operatorname{Tr}|X_i-Z|^p$ 为凸且连续可微，梯度为 $-p\,A_i|A_i|^{p-2}$。与 E.8.1.20.1 相同，有权重 $\mu_i\ge0$，$\sum_i\mu_i=1$，只在代价为 $F$ 的点上为正，满足 $\sum_i\mu_iA_i|A_i|^{p-2}=0$。由 $\gamma$ 的展开式，两矩阵不等式给出

$$
\operatorname{Tr}|A_i-A_j|^p\ge\operatorname{Tr}|A_i|^p+\operatorname{Tr}|A_j|^p-p\operatorname{Tr}\bigl(A_i|A_i|^{p-2}A_j\bigr)-p\operatorname{Tr}\bigl(A_j|A_j|^{p-2}A_i\bigr)+N_{ij},
$$

其中 $N_{ij}=-\bigl\langle\varepsilon_a\varepsilon_b\,\omega(|a|,|b|)\bigr\rangle_{A_i,A_j}$。按权重 $\mu_i\mu_j$ 对有序点对 $i\ne j$ 求和。左边的总和为 $2W$，其中 $W=\sum_{i<j}\mu_i\mu_j\|X_i-X_j\|_p^p\le(1-P)\Delta_p(X)/2$。右边前两项的总和为 $2(1-P)F$。若把 $i=j$ 的项一并计入，两类混合项的总和因平衡条件为零，而 $i=j$ 的混合项合计为 $-2p\mu_i^2F$，所以 $i\ne j$ 的混合项总和为 $2pPF$。

再看 $N_{ij}$。$2<p<3$ 时，E.8.1.20.3 的积分表示给出 $-\omega(a,b)=c_p\int_0^\infty x^{3-p}\Phi_a(x)\Phi_b(x)\,dx$（$a,b>0$）。对实数 $t$ 令 $f_x(t)=\varepsilon_t\Phi_{|t|}(x)$，则 $N_{ij}=c_p\int_0^\infty x^{3-p}\operatorname{Tr}\bigl(f_x(A_i)f_x(A_j)\bigr)\,dx$，积分的收敛由 $0\le\Phi_a(x)\le\min(a^2/2,\,a/x)$ 保证。于是

$$
\sum_{i\ne j}\mu_i\mu_jN_{ij}=c_p\int_0^\infty x^{3-p}\Bigl[\operatorname{Tr}\Bigl(\sum_i\mu_if_x(A_i)\Bigr)^2-\sum_i\mu_i^2\operatorname{Tr}f_x(A_i)^2\Bigr]dx\ge-\sum_i\mu_i^2N_{ii}.
$$

由 $\omega(a,a)=(2^p-2-2p)a^p$ 得 $N_{ii}=(2p+2-2^p)\operatorname{Tr}|A_i|^p$。$p=3$ 时 $N_{ij}=0$。$p=2$ 时 $\omega(a,b)=-2ab$，$N_{ij}=2\operatorname{Tr}(A_iA_j)$，同样有 $\sum_{i\ne j}\mu_i\mu_jN_{ij}\ge-\sum_i\mu_i^2N_{ii}$。所以这一项的总和不小于 $-(2p+2-2^p)PF$，合起来得

$$
2W\ge\bigl[2(1-P)+2pP-(2p+2-2^p)P\bigr]F=\bigl(2+(2^p-4)P\bigr)F .
$$

权重为正的点至多 $k$ 个，故 $P\ge1/k$，而 $(1-P)/(2+(2^p-4)P)$ 关于 $P$ 递减。因此

$$
F\le\frac{1-P}{2+(2^p-4)P}\,\Delta_p(X)\le\frac{k-1}{2(k-2+2^{p-1})}\,\Delta_p(X).
$$

对一般的复矩阵列表，把每个 $X$ 换成 Hermitian 矩阵 $\begin{pmatrix}0&X\\X^*&0\end{pmatrix}$，所有距离的 $p$ 次幂都乘以二。取这组 Hermitian 点的中心 $\tilde Z$。用 $U=\operatorname{diag}(I,-I)$ 共轭把每个点变为其相反数，所以 $-U\tilde ZU$ 处的各点代价与 $\tilde Z$ 处相同，两者的平均只含非对角块，各点代价不增大，它的右上块就是原列表的中心。用有限秩压缩逼近各点，本节开头对 $L_p$ 的论证同样把这个上界带到 $S_p$。反过来，对角矩阵把 $\ell_p^d$ 等距嵌入 $S_p^d$，取矩阵的对角部分不增大 Schatten 范数并保持对角矩阵不动，再把对角元换成实部也不增大它到各实对角点的距离，所以有序对点云在矩阵空间中的最小半径不变。结合 E.8.1.20.3 的实空间公式即得等式，$p=3$ 时实空间一侧就是 [@thm-appe-lp-jung-l3-upper] 与 [@thm-appe-lp-jung-l3-attainment]。本段的约化、过渡与下界对每个实数 $p>1$ 成立，下文沿用。

第三、第四步与核 $-\omega$ 的积分表示都用到 $p\le3$。下文的见证表明，$k\ge4$ 且 $p>3$ 时结论本身不再成立。

上面的论证在中心限制于各点的实仿射包时仍然成立，仍设 $2\le p\le3$。设 $V$ 为 Hermitian 点 $X_1,\ldots,X_k$ 的实仿射包，$V_0$ 为各差 $X_i-X_j$ 张成的实线性空间。在 $V$ 上取极小中心 $Z$，平衡条件成为：对每个 $H\in V_0$ 有 $\sum_i\mu_i\operatorname{Tr}\bigl(A_i|A_i|^{p-2}H\bigr)=0$。每个 $A_j=X_j-Z$ 都属于 $V_0$，而上面的求和只在 $H=A_j$ 处用到平衡条件，所以同一上界成立，并且 $Z\in V$。把矩阵换成正测度 $m$ 上实空间 $L_p(m)$ 中的函数、把迹换成积分，并逐点使用 E.8.1.20.3 的界 $K\ge(2^p-4)\sum_i\mu_i^2|a_i|^p$，结论相同：那里的推导没有用到平衡条件，而对 $v\in V_0$，代价 $s\mapsto\int|a_i-sv|^p\,dm$ 在 $s=0$ 处可微，因为 $|s|\le1$ 时差商被可积函数 $p(|a_i|+|v|)^{p-1}|v|$ 控制。

由此，常数只取决于仿射包的维数。设 $d\ge1$，有限多个 Hermitian 点落在同一个 $d$ 维实仿射子空间 $V$ 内，则存在 $Z\in V$，使

$$
\max_i\|X_i-Z\|_p^p\le\frac{d}{2(d-1+2^{p-1})}\,\Delta_p(X),
$$

无论点数多少。点数不超过 $d+1$ 时这由上界直接得出，因为 $(k-1)/(2(k-2+2^{p-1}))$ 关于 $k$ 递增。点数更多时，各集合 $\{Z\in V:\|X_i-Z\|_p^p\le\frac{d}{2(d-1+2^{p-1})}\Delta_p(X)\}$ 都是凸集。其中任意 $d+1$ 个都有公共点：把刚才的结论用于相应的 $d+1$ 个点，所得中心属于它们的仿射包，从而属于 $V$，而这些点的直径不超过整个列表的直径。由 $V$ 上的 Helly 定理，它们全体有公共点。$d=2$ 时右边的系数是 $1/(1+2^{p-1})$，即三点的常数。

**一切指数下的上界与列表长度不加限制时的常数（`手工推导`）。** 对每个实数 $p\ge2$ 与每个 $k\ge2$，

$$
J_k(S_p)^p\le\frac{k-1}{2(k+p-2)}<\frac12,\qquad\text{从而}\qquad\sup_kJ_k(S_p)=\sup_kJ_k(L_p)=2^{-1/p}.
$$

这段推导未形式化，不计入 Lean 验证。

$p=2$ 时上界是 $(k-1)/(2k)$，已含在上面的等式中。设 $p>2$。对实数 $t$ 与 $s\ge0$ 令 $h_s(t)=\varepsilon_t(|t|-s)_+$。设 $A,B$ 为同阶 Hermitian 矩阵。在上面第一步的不等式 $\operatorname{Tr}(|X|-s)_+^2\ge2\operatorname{Tr}(XZ)-\operatorname{Tr}Z^2-2s\|Z\|_1$ 中取 $X=A-B$ 与 $Z=h_s(A)-h_s(B)$。这时 $\|Z\|_1\le\operatorname{Tr}|h_s(A)|+\operatorname{Tr}|h_s(B)|$，而对实数 $a$ 有 $2a\,h_s(a)-h_s(a)^2-2s|h_s(a)|=(|a|-s)_+^2$，所以

$$
\operatorname{Tr}(|A-B|-s)_+^2\ge\operatorname{Tr}(|A|-s)_+^2+\operatorname{Tr}(|B|-s)_+^2-2\operatorname{Tr}\bigl(A\,h_s(B)\bigr)-2\operatorname{Tr}\bigl(B\,h_s(A)\bigr)+2\operatorname{Tr}\bigl(h_s(A)h_s(B)\bigr).
$$

乘以 $\frac12p(p-1)(p-2)s^{p-3}$ 对 $s$ 积分。由 $p(p-1)(p-2)\int_0^\infty h_s(t)\,s^{p-3}\,ds=p\,t|t|^{p-2}$ 得

$$
\operatorname{Tr}|A-B|^p\ge\operatorname{Tr}|A|^p+\operatorname{Tr}|B|^p-p\operatorname{Tr}\bigl(A|A|^{p-2}B\bigr)-p\operatorname{Tr}\bigl(B|B|^{p-2}A\bigr)+\mathcal I(A,B),
$$

其中 $\mathcal I(A,B)=p(p-1)(p-2)\int_0^\infty s^{p-3}\operatorname{Tr}\bigl(h_s(A)h_s(B)\bigr)\,ds$，并且 $\mathcal I(A,A)=2\operatorname{Tr}|A|^p$。

各点、极小中心、权重与平衡条件照上面的设定，它们对每个实数 $p>1$ 都可用。把这条不等式用于 $A_i,A_j$，按权重 $\mu_i\mu_j$ 对有序点对 $i\ne j$ 求和。与上面一样，前两项的总和为 $2(1-P)F$，混合项的总和为 $2pPF$，而

$$
\sum_{i\ne j}\mu_i\mu_j\,\mathcal I(A_i,A_j)=p(p-1)(p-2)\int_0^\infty s^{p-3}\Bigl[\operatorname{Tr}\Bigl(\sum_i\mu_ih_s(A_i)\Bigr)^2-\sum_i\mu_i^2\operatorname{Tr}h_s(A_i)^2\Bigr]ds\ge-2PF .
$$

所以 $2W\ge\bigl(2+(2p-4)P\bigr)F$。再由 $W\le(1-P)\Delta_p(X)/2$ 与 $P\ge1/k$ 得

$$
F\le\frac{1-P}{2+(2p-4)P}\,\Delta_p(X)\le\frac{k-1}{2(k+p-2)}\,\Delta_p(X).
$$

复矩阵与 $S_p$ 的情形照上面的约化处理。

右边对每个 $k$ 都小于 $\frac12$。另一方面 $J_k(S_p)\ge J_k(L_p)$，而 E.8.1.20.3 的公式 $J_k(L_p)^p=(k-1)/(2(k-2+2^{p-1}))$ 随 $k$ 增大趋于 $\frac12$。所以两个上确界都等于 $2^{-1/p}$，并且都不在有限的 $k$ 处取到：下文在 $p>3$ 时得到的分离只出现在有限的列表长度上，列表变长时两个常数趋于同一个极限。$2<p\le3$ 时这个上界弱于上面的精确值，$p=4$ 时弱于下文的 $k(k-1)/(2(k+2)^2)$。

**同一见证在一般指数下的取值（`手工推导`）。** 对一般的 $p\ge1$ 仍取 $\|A\|_p^p=\operatorname{Tr}((A^*A)^{p/2})$。上表的幂和确定了两类矩阵的谱。直接计算给出 $\operatorname{Tr}Y_i=0$ 与 $\operatorname{Tr}Y_i^2=24$，再由表中的 $288$ 与 $3456$ 得 $\sum_\lambda\lambda^2(\lambda^2-12)^2=0$，其中 $\lambda$ 取遍 $Y_i$ 的特征值。故 $Y_i$ 的特征值为 $\pm2\sqrt3$ 与二重的零。对 $i\ne j$，$Y_i-Y_j$ 的一次与三次幂的迹为零，$\operatorname{Tr}(Y_i-Y_j)^2=64$，再由表中的 $1792$ 得特征多项式 $x^4-32x^2+64$，特征值为 $\pm(2\sqrt3+2)$ 与 $\pm(2\sqrt3-2)$。于是对每个 $p\ge1$，

$$
\|Y_i\|_p^p=2\cdot12^{p/2},\qquad
\|Y_i-Y_j\|_p^p=2\bigl[(2\sqrt3+2)^p+(2\sqrt3-2)^p\bigr].
$$

对任意复矩阵中心 $Z$，取 $V_i=Y_i/(2\sqrt3)$。它的特征值为 $\pm1$ 与二重的零，且 $\sum_iV_i=0$。Schatten 范数的 Hölder 不等式给出 $2^{1-1/p}\|Y_i-Z\|_p\ge\operatorname{Re}\operatorname{Tr}((Y_i-Z)V_i)=4\sqrt3-\operatorname{Re}\operatorname{Tr}(ZV_i)$。对 $i$ 取平均，含 $Z$ 的项消失，故 $\max_i\|Y_i-Z\|_p\ge2^{1/p}\cdot2\sqrt3$，即 $\max_i\|Y_i-Z\|_p^p\ge2\cdot12^{p/2}$。因此对每个 $p\ge1$，

$$
J_4(S_p)^p\ge\frac{1}{(1+x)^p+(1-x)^p},\qquad x=3^{-1/2},
$$

$p=4,6$ 时右边即 $9/56$ 与 $27/416$。

设 $k\ge4$，并设存在对角元全为零、非对角元的模全为 $(k-1)^{-1/2}$ 的 $k$ 阶酉矩阵 $U$。这时同一下界对 $x=(k-1)^{-1/2}$ 成立。取 $\mathbb C^k$ 的标准基 $e_1,\ldots,e_k$，令 $f_i=Ue_i$ 与 $u_i=e_ie_i^*-f_if_i^*$。由 $\langle e_i,f_i\rangle=U_{ii}=0$，$u_i$ 的特征值为 $\pm1$ 与零，且 $\sum_iu_i=I-UU^*=0$。对 $i\ne j$，把 $u_i-u_j$ 写成 $(e_ie_i^*+f_jf_j^*)-(e_je_j^*+f_if_i^*)$。$e_i,f_j$ 都与 $e_j,f_i$ 正交，所以两个括号作用在互相正交的两个平面上。两个单位向量的内积的模为 $x$ 时，到这两个向量的投影之和在它们张成的平面上有特征值 $1\pm x$。于是 $u_i-u_j$ 的特征值为 $\pm(1+x)$、$\pm(1-x)$ 与零，$\|u_i\|_p^p=2$，$\|u_i-u_j\|_p^p=2[(1+x)^p+(1-x)^p]$。把上面 Hölder 论证中的 $Y_i$ 与 $V_i$ 都换成 $u_i$，对每个中心 $Z$ 得到 $\max_i\|u_i-Z\|_p^p\ge2$。$k=6$ 时可取 $U=C/\sqrt5$，其中 $C$ 是对角元为零的对称矩阵，第一行为 $(0,1,1,1,1,1)$，其余的 $5\times5$ 块是首行为 $(0,1,-1,-1,1)$ 的循环矩阵。$k=5$ 时可取 $U=C'/2$，其中 $C'$ 是首行为 $(0,1,\rho,\rho,1)$ 的循环矩阵，$\rho=e^{2\pi i/3}$：两个不同行的内积有三个非零项，按某种次序为 $1$、$\rho$ 与 $\rho^2$。$k=3$ 时没有这样的矩阵：两行的内积只有一个非零项。

由 E.8.1.20.3 末尾的推导，对每个实数 $p\ge2$ 有 $J_k(L_p)^p=(k-1)/(2(k-2+2^{p-1}))=1/(2+(2^p-2)x^2)$，其中 $x$ 同上。固定 $0<x<1$，两个值的大小由

$$
h(p)=2+(2^p-2)x^2-(1+x)^p-(1-x)^p
$$

的符号决定。$h$ 是四项指数和。由 Rolle 定理归纳，$n$ 项指数和按重数计至多有 $n-1$ 个实零点。而 $h(1)=h(2)=h(3)=0$，且 $p\to\infty$ 时 $h(p)\to+\infty$。因此 $p>3$ 时 $h>0$，$2<p<3$ 时 $h<0$。于是对 $k=4$、$k=5$、$k=6$ 以及其余存在这种矩阵 $U$ 的 $k$，每个实指数 $p>3$ 都有 $J_k(S_p)>J_k(L_p)$，$p=3$ 时两者相等。$2<p<3$ 时矩阵见证严格低于实空间的值。

**从四点起的每个列表长度（`手工推导`）。** 对每个 $k\ge4$ 与每个实数 $p>3$ 有 $J_k(S_p)>J_k(L_p)$。这段推导未形式化，不计入 Lean 验证。

直和把 $m$ 个点上的见证带到每个更长的列表。设 $4\le m\le k$，假设存在上述类型的 $m\times m$ 矩阵 $U$，并记 $x=(m-1)^{-1/2}$。对每个 $m$ 元子集 $\mathcal S$（均取自 $\{1,\ldots,k\}$），取一份 $\mathbb C^m$ 与上面列表 $u_1,\ldots,u_m$ 的一份副本，其成员用 $\mathcal S$ 的元素编号；记它们为 $u^{\mathcal S}_i$（$i\in\mathcal S$），并令 $u^{\mathcal S}_i=0$（$i\notin\mathcal S$）。令 $X_i=\bigoplus_{\mathcal S}u^{\mathcal S}_i$ 为以这些块为对角块的分块对角矩阵。每个点属于其中 $n_1=\binom{k-1}{m-1}$ 个子集，两个不同的点同时属于其中 $n_2=\binom{k-2}{m-2}$ 个，另有 $n_3=\binom{k-2}{m-1}$ 个子集含两个不同点中的前一个而不含后一个。Schatten 范数的 $p$ 次幂对各对角块可加。因此 $\|X_i\|_p^p=2n_1$，且对 $i\ne j$ 有

$$
\|X_i-X_j\|_p^p=2n_2\bigl[(1+x)^p+(1-x)^p\bigr]+4n_3 .
$$

$X_i$ 的特征值为 $\pm1$ 与零，且 $\sum_iX_i=0$，因为每个块中的和都为零。对任意复矩阵中心 $Z$，Hölder 不等式给出 $(2n_1)^{1-1/p}\|X_i-Z\|_p\ge\operatorname{Re}\operatorname{Tr}((X_i-Z)X_i)=2n_1-\operatorname{Re}\operatorname{Tr}(ZX_i)$。对 $i$ 取平均，含 $Z$ 的项消失，故 $\max_i\|X_i-Z\|_p^p\ge2n_1$。由于 $n_1=\frac{k-1}{m-1}n_2$ 且 $n_3=\frac{k-m}{m-1}n_2$，对每个 $p\ge1$，

$$
J_k(S_p)^p\ge\frac{k-1}{(m-1)\bigl[(1+x)^p+(1-x)^p\bigr]+2(k-m)},\qquad x=(m-1)^{-1/2}.
$$

$p>3$ 时，$h(p)>0$ 在这个 $x$ 处写作 $(m-1)\bigl[(1+x)^p+(1-x)^p\bigr]<2(m-1)+2^p-2$。于是分母小于 $2(k-2+2^{p-1})$，这个下界超过 $J_k(L_p)^p$。取 $m=4$ 对每个 $k\ge4$ 都可行，这就证明了结论。$p=4$ 时下界为 $(k-1)/(2k+10+2/(m-1))$，实空间的值则为 $(k-1)/(2k+12)$。它等于 $3(k-1)/(2(3k+16))$（$m=4$）与 $8/41$（$m=k=5$）。

**指数大于四时的三点情形（`手工推导`）。** 对每个实数 $p>4$ 有 $J_3(S_p)\ge3^{-1/2}>J_3(L_p)$。这段推导未形式化，不计入 Lean 验证。

取实对称矩阵

$$
\Sigma_1=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad
\Sigma_2=\frac12\begin{pmatrix}-1&\sqrt3\\\sqrt3&1\end{pmatrix},\qquad
\Sigma_3=\frac12\begin{pmatrix}-1&-\sqrt3\\-\sqrt3&1\end{pmatrix}.
$$

每个矩阵的迹为零、行列式为 $-1$，所以特征值为 $\pm1$，且 $\Sigma_1+\Sigma_2+\Sigma_3=0$。每个差 $\Sigma_i-\Sigma_j$（$i\ne j$）的迹为零、行列式为 $-3$，所以特征值为 $\pm\sqrt3$。因此 $\|\Sigma_i\|_p^p=2$ 且 $\|\Sigma_i-\Sigma_j\|_p^p=2\cdot3^{p/2}$，对每个 $p\ge1$ 都成立。以 $\Sigma_i$ 代替 $X_i$、以 $2$ 代替 $2n_1$，上面的 Hölder 论证给出 $\max_i\|\Sigma_i-Z\|_p^p\ge2$，对每个复矩阵中心 $Z$ 都成立。所以 $J_3(S_p)\ge3^{-1/2}$ 对每个 $p\ge1$ 成立。这正是等边三角形的欧氏比值：在三个矩阵张成的平面上，每个 Schatten 范数都是欧氏范数的常数倍。

实空间一侧有 $J_3(L_p)^p=1/(1+2^{p-1})$（$p\ge2$）。指数和 $1+2^{p-1}-3^{p/2}$ 只有三项，所以至多有两个实零点。它在 $p=2$ 与 $p=4$ 处为零，且其值趋于 $+\infty$（$p\to\infty$）。所以 $3^{p/2}<1+2^{p-1}$（$p>4$），这正是所断言的严格不等式；而 $3^{p/2}>1+2^{p-1}$（$2<p<4$）。$p=4$ 时见证给出 $1/9$，由下文三点情形的推导，这正是精确的公共值。$2<p<4$ 时它保持在实空间的值以下。

**矩阵一侧四次常数的上界（`手工推导`）。** 对每个 $k\ge2$ 有 $J_k(S_4)^4\le\frac{k(k-1)}{2(k+2)^2}$。$k=2$ 时这就是精确值 $1/16$。下一段给出 $k\ge5$ 时更小的上界，再后面的两段推导给出 $k=3$ 与 $k=4$ 时的精确值，它们都小于这个上界。这段推导未形式化，不计入 Lean 验证。

从复矩阵化为 Hermitian 矩阵以及过渡到 $S_4$ 的论证都与上面指数二到三的情形相同，只需把 $p$ 次幂换成四次幂。因此设各点 $X_i$ 为 Hermitian 矩阵，取使 $\max_i\operatorname{Tr}(X_i-Z)^4$ 最小的 Hermitian 中心 $Z$，记 $A_i=X_i-Z$，最小值为 $F$。代价 $Z\mapsto\operatorname{Tr}(X_i-Z)^4$ 为凸且连续可微，梯度为 $-4A_i^3$，所以有支撑在活跃点上的权重 $\mu_i\ge0$，$\sum_i\mu_i=1$，满足 $\sum_i\mu_iA_i^3=0$。零权重的点在下面不起作用。以下所有和式只对 $\mu_i>0$ 的点求和，这样的点至多 $k$ 个，每个都有 $\operatorname{Tr}A_i^4=F$。令

$$
Q=\sum_i\mu_iA_i^2,\qquad T=\operatorname{Tr}Q^2,\qquad E=\sum_{i,j}\mu_i\mu_j\operatorname{Tr}(A_iA_jA_iA_j).
$$

对 Hermitian 矩阵 $A,B$，由迹的循环性有 $\operatorname{Tr}(A-B)^4=\operatorname{Tr}A^4+\operatorname{Tr}B^4-4\operatorname{Tr}(A^3B)-4\operatorname{Tr}(AB^3)+4\operatorname{Tr}(A^2B^2)+2\operatorname{Tr}(ABAB)$。以权重 $\mu_i\mu_j$ 对所有有序点对求和。平衡条件消去含立方的项，例如 $\sum_{i,j}\mu_i\mu_j\operatorname{Tr}(A_i^3A_j)=\operatorname{Tr}\bigl((\sum_i\mu_iA_i^3)(\sum_j\mu_jA_j)\bigr)=0$。于是 $2W=2F+4T+2E$，即 $W=F+2T+E$，其中 $W=\sum_{i<j}\mu_i\mu_j\|X_i-X_j\|_4^4\le\bigl(1-\sum_i\mu_i^2\bigr)\Delta_4(X)/2$，且 $\sum_i\mu_i^2\ge1/k$。

第一个估计使用点对。对实数 $\lambda$，矩阵 $K_{ij}=\frac12(A_iA_j+A_jA_i)+\frac\lambda2(A_i^2+A_j^2)$ 是 Hermitian 矩阵，故 $\operatorname{Tr}K_{ij}^2\ge0$。展开后以权重 $\mu_i\mu_j$ 对所有有序点对求和，平衡条件再次消去含立方的项，和式等于 $\frac12(E+T)+\frac{\lambda^2}{2}(F+T)$。$i=j$ 的项贡献 $(1+\lambda)^2F\sum_i\mu_i^2$，其余各项非负。因此

$$
E+(1+\lambda^2)T\ge\Bigl[2(1+\lambda)^2\sum_i\mu_i^2-\lambda^2\Bigr]F .
$$

第二个估计是 $T\ge2F/k$。记 $A_i=P_i-N_i$，其中 $P_i,N_i$ 半正定，且 $P_iN_i=0$。于是 $A_i^2=P_i^2+N_i^2$，$A_i^3=P_i^3-N_i^3$，$A_i^4=P_i^4+N_i^4$。平衡条件说明 $\sum_i\mu_iP_i^3$ 与 $\sum_i\mu_iN_i^3$ 是同一个矩阵，记作 $B$。令 $Q_+=\sum_i\mu_iP_i^2$ 与 $Q_-=\sum_i\mu_iN_i^2$，则 $Q=Q_++Q_-$。另外，对各点不加权求和，令

$$
\mathcal P=\Bigl(\sum_iP_i^4\Bigr)^{1/2},\qquad \mathcal N=\Bigl(\sum_iN_i^4\Bigr)^{1/2},\qquad R_+=\operatorname{Tr}\mathcal P^2,\qquad R_-=\operatorname{Tr}\mathcal N^2 .
$$

于是 $R_++R_-=\sum_i\operatorname{Tr}A_i^4\le kF$。平方根保持半正定矩阵的序：若 $0\le X\le Y$，且 $v$ 是 $D=Y^{1/2}-X^{1/2}$ 的单位特征向量，特征值为 $\delta$，则由 $Y-X=Y^{1/2}D+DX^{1/2}$ 得 $0\le\langle v,(Y-X)v\rangle=\delta\langle v,(Y^{1/2}+X^{1/2})v\rangle$。若最后一个因子为零，则 $Y^{1/2}v=X^{1/2}v=0$，且 $\delta=0$；否则 $\delta\ge0$。对 $P_i^4\le\mathcal P^2$ 使用两次，得 $P_i\le\mathcal P^{1/2}$，同理 $N_i\le\mathcal N^{1/2}$。

令 $F_+=\sum_i\mu_i\operatorname{Tr}P_i^4$ 与 $F_-=\sum_i\mu_i\operatorname{Tr}N_i^4$，则 $F=F_++F_-$。由 $P_i\le\mathcal P^{1/2}$ 得 $\operatorname{Tr}P_i^4=\operatorname{Tr}(P_i^{3/2}P_iP_i^{3/2})\le\operatorname{Tr}(\mathcal P^{1/2}P_i^3)$，所以

$$
F_+\le\operatorname{Tr}(\mathcal P^{1/2}B)=\sum_j\mu_j\operatorname{Tr}(\mathcal P^{1/2}N_j^3)\le\sum_j\mu_j\operatorname{Tr}(N_j\mathcal P^{1/2}N_j\mathcal N^{1/2}),
$$

最后一步用到 $\operatorname{Tr}(\mathcal P^{1/2}N_j^3)=\operatorname{Tr}(C_jN_j)$，其中 $C_j=N_j\mathcal P^{1/2}N_j\ge0$，以及由 $N_j\le\mathcal N^{1/2}$ 得到的 $\operatorname{Tr}(C_jN_j)=\operatorname{Tr}(C_j^{1/2}N_jC_j^{1/2})\le\operatorname{Tr}(C_j^{1/2}\mathcal N^{1/2}C_j^{1/2})$。迹内积的 Cauchy–Schwarz 不等式给出 $\operatorname{Tr}(N_j\mathcal P^{1/2}N_j\mathcal N^{1/2})=\operatorname{Tr}((\mathcal P^{1/2}N_j)^*(N_j\mathcal N^{1/2}))\le[\operatorname{Tr}(N_j^2\mathcal P)\operatorname{Tr}(N_j^2\mathcal N)]^{1/2}$，再以权重 $\mu_j$ 对 $j$ 使用 Cauchy–Schwarz 不等式，得到 $F_+\le[\operatorname{Tr}(Q_-\mathcal P)\operatorname{Tr}(Q_-\mathcal N)]^{1/2}$。同理 $F_-\le[\operatorname{Tr}(Q_+\mathcal P)\operatorname{Tr}(Q_+\mathcal N)]^{1/2}$。因此对每个 $t>0$，算术—几何平均不等式给出

$$
F\le\tfrac12\operatorname{Tr}\bigl(Q\,(t\mathcal P+\mathcal N/t)\bigr)\le\tfrac12\,T^{1/2}\,\bigl[t^2R_++R_-/t^2+2\operatorname{Tr}(\mathcal P\mathcal N)\bigr]^{1/2},
$$

且 $\operatorname{Tr}(\mathcal P\mathcal N)\le(R_+R_-)^{1/2}$。若 $R_+=0$ 或 $R_-=0$，则所有 $P_i$ 或所有 $N_i$ 为零，故 $B=0$，所有 $A_i$ 为零，$F=0$。否则取 $t^2=(R_-/R_+)^{1/2}$，此时方括号至多为 $4(R_+R_-)^{1/2}\le2(R_++R_-)$。因此 $F^2\le\frac12T(R_++R_-)\le\frac12kTF$，即 $T\ge2F/k$。不假设各迹相等时，同样的论证给出 $\operatorname{Tr}(Q^2)\sum_i\operatorname{Tr}A_i^4\ge2\bigl(\sum_i\mu_i\operatorname{Tr}A_i^4\bigr)^2$，$A_2=-A_1$ 且 $\mu_1=\mu_2=\frac12$ 时取等号。

现在取 $\lambda=2/k$。由 $k\ge2$ 有 $1-\lambda^2\ge0$，所以估计 $T\ge2F/k$ 可以乘以 $1-\lambda^2$。由两个估计与 $\sum_i\mu_i^2\ge1/k$，

$$
2T+E=(1-\lambda^2)T+\bigl[E+(1+\lambda^2)T\bigr]\ge\Bigl[\frac{2(1-\lambda^2)}{k}+\frac{2(1+\lambda)^2}{k}-\lambda^2\Bigr]F=\Bigl(\frac4k+\frac4{k^2}\Bigr)F .
$$

于是 $\frac{(k+2)^2}{k^2}F\le W\le\bigl(1-\frac1k\bigr)\frac{\Delta_4(X)}{2}$，即

$$
F\le\frac{k(k-1)}{2(k+2)^2}\,\Delta_4(X).
$$

**五点起的更小上界（`手工推导`）。** 对每个 $k\ge2$ 有 $J_k(S_4)^4\le\frac{7(k-1)^2}{2(7k^2+26k-28)}$，它小于上面的 $\frac{k(k-1)}{2(k+2)^2}$ 当且仅当 $k\ge5$；另有 $J_k(S_4)^4\le\frac{12(k-1)^2}{24k^2+88k-89}$（$k=5,6$ 时三者中最小）与 $J_k(S_4)^4\le\frac{k-1}{2(k+4\sqrt6-5)}$（$k\ge10$ 起最小）。$5\le k\le12$ 时另有比这三条都小的上界：$J_5(S_4)^4\le\frac{17025}{85153}<\frac15$，$J_6(S_4)^4\le\frac{466875}{2042152}<\frac{500}{2187}$，且 $7\le k\le12$ 时 $J_k(S_4)^4\le\frac{k-1}{2(k+x_k)}$，其中 $x_k=\frac{4794}{1025}+\frac{20164}{123(109k-9)}$。$5\le k\le20$ 时，计算机辅助的证明（论证见下文）给出还要小的上界：$J_5(S_4)^4\le\frac{10}{51}$，$J_6(S_4)^4\le\frac{50}{223}$，$J_7(S_4)^4\le\frac{25}{101}$，$J_8(S_4)^4\le\frac{35}{131}$，并且 $5\le k\le20$ 时 $J_k(S_4)^4<\frac{k-1}{2(k+5)}$。前面的下界公式 $\frac{k-1}{2k+10+2/(m-1)}$ 取 $m=k$ 给出 $J_5(S_4)^4\ge\frac8{41}$ 与 $J_6(S_4)^4\ge\frac{25}{112}$，所以 $k\ge5$ 时的精确值仍未确定。这段推导未形式化，不计入 Lean 验证。

沿用上面的记号，并记 $\eta=\sum_i\mu_i^2$、$A_i=P_i-N_i$、$Q_\pm$ 如上、$V=2\operatorname{Tr}(Q_+Q_-)$。先看两个点 $A=P-N$ 与 $B=P'-N'$。令 $u=\|PP'\|_2^2+\|NN'\|_2^2$、$v=\|PN'\|_2^2+\|NP'\|_2^2$、$s=\operatorname{Tr}(PBPB)+\operatorname{Tr}(NBNB)+\operatorname{Tr}(P'AP'A)+\operatorname{Tr}(N'AN'A)$，并对实数 $x,y$ 令 $L(x,y)=\operatorname{Tr}(P(xP'-yN')P(xP'-yN'))+\operatorname{Tr}(N(xN'-yP')N(xN'-yP'))+\operatorname{Tr}(P'(xP-yN)P'(xP-yN))+\operatorname{Tr}(N'(xN-yP)N'(xN-yP))$；每一项形如 $\operatorname{Tr}(PHPH)=\|P^{1/2}HP^{1/2}\|_2^2\ge0$，故 $L\ge0$，且 $L(1,1)=s$。四个乘积 $w_1,\ldots,w_4=PP',PN',NP',NN'$ 在迹内积下两两正交（例如 $\operatorname{Tr}((PP')^*PN')=\operatorname{Tr}(P^2N'P')=0$），所以 $\operatorname{Tr}(ABAB)$、$s$、$L(x,y)$ 以及 $\|x\{P,P'\}+x\{N,N'\}-y\{P,N'\}-y\{N,P'\}\|_2^2$、$\|[P+N,P'+N']\|_2^2$、$\|[P,P']-[N,N']\|_2^2$、$\|[P,N']-[N,P']\|_2^2$ 都是 $u$、$v$ 与实数 $\operatorname{Re}\operatorname{Tr}(w_iw_j)$（$i\le j$）的线性组合。比较系数即得三条恒等式：$\operatorname{Tr}(ABAB)+2u+\frac27v-\frac5{14}s$ 等于 $\frac17L(2,1)$ 加上后四个平方范数的一个非负组合；$\operatorname{Tr}(ABAB)+2u+\frac13v-\frac{23}{48}s$ 等于后四个平方范数的一个非负组合；$\operatorname{Tr}(ABAB)+2u+\varepsilon v$（$\varepsilon=10-4\sqrt6$）等于 $\frac12L(2b,1)$ 加上这样的组合，$b=(4-\varepsilon)/(4(1+\varepsilon))$。于是这三个量都非负，且第三条中的 $\varepsilon$ 不能再小：二阶秩一投影 $P+N=P'+N'=I$、$\operatorname{Tr}(PP')=1-\sqrt6/4$ 时取等。其次，$\mu_iP_i^2\le Q_+$ 与平方根的算子单调性给出 $Q_+^{1/2}\ge\mu_i^{1/2}P_i$，同理 $Q_-^{1/2}\ge\mu_i^{1/2}N_i$；由平衡条件 $\sum_i\mu_iP_i^3=\sum_i\mu_iN_i^3$，量 $G=\sum_i\mu_i[\operatorname{Tr}(P_i^3Q_-^{1/2})+\operatorname{Tr}(N_i^3Q_+^{1/2})]$ 也等于 $\sum_i\mu_i[\operatorname{Tr}(N_i^3Q_-^{1/2})+\operatorname{Tr}(P_i^3Q_+^{1/2})]\ge F\sum_i\mu_i^{3/2}$，而 Cauchy–Schwarz 不等式给出 $G\le(FV)^{1/2}$，故 $V\ge F(\sum_i\mu_i^{3/2})^2\ge F/k$。再次，对实数 $c$，把 $\operatorname{Tr}(P_i(A_j+cP_i)P_i(A_j+cP_i))\ge0$ 与 $\operatorname{Tr}(N_i(A_j-cN_i)N_i(A_j-cN_i))\ge0$ 相加，得 $\operatorname{Tr}(P_iA_jP_iA_j)+\operatorname{Tr}(N_iA_jN_iA_j)\ge-2c\operatorname{Tr}(A_i^3A_j)-c^2F$；由平衡条件 $\sum_{i\ne j}\mu_i\mu_j\operatorname{Tr}(A_i^3A_j)=-\eta F$，取 $c=\eta/(1-\eta)$ 得 $\sum_{i\ne j}\mu_i\mu_j[\operatorname{Tr}(P_iA_jP_iA_j)+\operatorname{Tr}(N_iA_jN_iA_j)]\ge\eta^2F/(1-\eta)$。最后，$T=\operatorname{Tr}Q_+^2+\operatorname{Tr}Q_-^2+V$ 与 $\operatorname{Tr}Q_+^2+\operatorname{Tr}Q_-^2=\eta F+\sum_{i\ne j}\mu_i\mu_ju_{ij}$ 给出精确分解 $2T+E=3\eta F+2V+\sum_{i\ne j}\mu_i\mu_j[\operatorname{Tr}(A_iA_jA_iA_j)+2u_{ij}]$，其中 $u_{ij},v_{ij},s_{ij}$ 是点对 $(A_i,A_j)$ 的上述量，$\sum_{i\ne j}\mu_i\mu_jv_{ij}=V$，$\sum_{i\ne j}\mu_i\mu_js_{ij}$ 是上一句和式的两倍。把三条点对恒等式依次代入，得 $2T+E\ge F[3\eta+\frac{12}{7k}+\frac57\frac{\eta^2}{1-\eta}]\ge F[\frac4k+\frac57\frac{\eta}{1-\eta}]$、$2T+E\ge F[3\eta+\frac5{3k}+\frac{23}{24}\frac{\eta^2}{1-\eta}]$ 与 $2T+E\ge F[3\eta+\frac{4\sqrt6-8}{k}]$。三个下界都是 $\eta$ 的递增函数，所以由 $W=F+2T+E\le(1-\eta)\Delta_4(X)/2$ 得到的 $F/\Delta_4(X)$ 上界在 $\eta=1/k$ 处最大，代入即得三条上界。若第一条里的 $\frac57$ 能换成 $1$，$k=5,6$ 时上下界就会重合；在 $k=5,6$、阶数三到六的平衡列表上的数值搜索未找到反例（`NUM`），这不构成证明。

$5\le k\le12$ 时的界来自一个含立方项的点对恒等式。沿用上一段的 $A,B,u,v$（下面的 $x,y$ 不再指 $L(x,y)$ 的变量），设实数 $x,y,p,q,\delta,z$ 满足 $x^2+2p^2=3y^2+2q^2$、$xy+2pq+2y^2+2q^2=2$ 与 $z(x-y)=2\delta(q-p)$，令 $\kappa=y^2+q^2-\frac12$、$\lambda=x^2+p^2-y^2-q^2$、$\sigma=2-2(p^2+\delta^2+\kappa+\lambda)$、$\theta=2(q^2+\delta^2+\kappa)$、$\tau=2xz+4p\delta$、$\ell=2(z^2+\delta^2)$。把两边写成 $u$、$v$、各 $\operatorname{Re}\operatorname{Tr}(w_iw_j)$、$\operatorname{Tr}(A^4+B^4)$ 以及 $\operatorname{Tr}(P^3P'+N^3N'+PP'^3+NN'^3)$、$\operatorname{Tr}(P^3N'+N^3P'+PN'^3+NP'^3)$ 的线性组合并比较系数，得 $\operatorname{Tr}(ABAB)+2u+\theta v+\tau\operatorname{Tr}(A^3B+AB^3)+\frac\ell2\operatorname{Tr}(A^4+B^4)$ 等于下列各项之和：四项 $\operatorname{Tr}(PHPH)$（第一项中 $H=xP'-yN'+zP$，其余三项由同时交换 $P$ 与 $N$、$P'$ 与 $N'$，以及交换 $A$ 与 $B$ 得到），$\|p(\{P,P'\}+\{N,N'\})-q(\{P,N'\}+\{N,P'\})+\delta(A^2+B^2)\|_2^2$，$\kappa\|[P+N,P'+N']\|_2^2$，$\lambda\|[P,P']-[N,N']\|_2^2$ 与 $\sigma u$。所以 $\kappa,\lambda,\sigma\ge0$ 时它非负。再设 $\theta\le2$ 且 $\tau\ge0$。在精确分解中把 $2V$ 写成 $(2-\theta)V+\theta V$，对第一部分用 $V\ge F/k$，对第二部分用 $\sum_{i\ne j}\mu_i\mu_jv_{ij}=V$；平衡条件给出 $\sum_{i\ne j}\mu_i\mu_j\operatorname{Tr}(A_i^3A_j+A_iA_j^3)=-2\eta F$，于是 $2T+E\ge F[3\eta+\frac{2-\theta}k+2\tau\eta-\ell(1-\eta)]$。右边随 $\eta$ 递增，在 $\eta=1/k$ 处得 $J_k(S_4)^4\le\frac{k-1}{2(k+x_k)}$，$x_k=5-\theta+2\tau-(k-1)\ell$。$k=5$ 时取 $(x,y,p,q,\delta,z)=\sqrt{2/681}\,(21,11,5,8,\frac72,\frac{21}{10})$，$k=6$ 时取 $\sqrt{1/1494}\,(44,24,11,15,\frac{29}5,\frac{58}{25})$，$7\le k\le12$ 时取 $\sqrt{2/3075}\,(45,25,11,14,d,\frac{3d}{10})$，$d=\frac{3550}{109k-9}$；各条件都成立，代入即得所述上界。

$5\le k\le20$ 时更小的上界用到含所有点的平方和（计算机辅助的证明）。记 $w_i=(k\mu_i)^{1/2}$，$r_\pm=(kQ_\pm)^{1/2}$，则 $\sum_iw_i^2=k$，并且由平方根的算子单调性，$r_+-w_iP_i\ge0$，$r_--w_iN_i\ge0$。平衡条件给出 $\sum_i\mu_i\operatorname{Tr}(A_i^3(r_+-r_-))=0$ 与 $\sum_{i,j}\mu_i\mu_j\operatorname{Tr}(A_i^3A_j)=0$。对每个 $k$，一份证书把 $2T+E$ 写成下列各项之和：以 $\mu_i\mu_j$（$i\ne j$）加权的 $\|Z\|_2^2$，其中 $Z$ 是 $P_i,N_i,P_j,N_j,r_\pm$ 中两个字母的乘积的实线性组合；以 $\mu_i$ 加权的 $\|Z\|_2^2$，其中 $Z$ 是 $P_i,N_i,r_\pm$ 中两个字母的乘积（可再乘 $w_i$）的实线性组合；以 $\mu_i\mu_j$ 加权的 $\operatorname{Tr}(HP_iHP_i)$，其中 $H$ 是 $P_i,P_j,N_j$ 的实线性组合；以 $\mu_i$ 加权的 $\operatorname{Tr}(HP_iHP_i)$ 与 $\operatorname{Tr}(HP_iH(r_+-w_iP_i))$，其中 $H$ 是 $P_i,r_+,r_-$ 的实线性组合；后三种迹在同时交换 $P$ 与 $N$、$r_+$ 与 $r_-$ 后的项；上面两个平衡式的倍数；以及 $F\sum_i\mu_i(g_0+g_1w_i+g_2w_i^2)$。$H$ 是 Hermitian 矩阵，而 $X,Y\ge0$ 时 $\operatorname{Tr}(HXHY)=\|X^{1/2}HY^{1/2}\|_2^2\ge0$，所以前面各项非负，平衡式的倍数为零。记 $\kappa=\frac{k+x_k'}{k(k-1)}$。由 $\sum_i\mu_iw_i\ge1$ 与 $\sum_i\mu_iw_i^2=k\eta\ge\sum_i\mu_iw_i$，最后一项不小于 $F[\frac{x_k'}k-\kappa(k\eta-1)]=F[\kappa k(1-\eta)-1]$。于是 $\kappa k(1-\eta)F\le W\le(1-\eta)\Delta_4(X)/2$，即 $J_k(S_4)^4\le\frac1{2\kappa k}=\frac{k-1}{2(k+x_k')}$。组合的系数由有理的正定矩阵给出，恒等式与正定性由两个分别编写的程序用整数精确算术核对，不是形式验证；所得的 $x_k'$ 在 $k=5,\ldots,12$ 时依次为 $\frac{26}5,\frac{103}{20},\frac{128}{25},\frac{51}{10},\frac{127}{25},\frac{507}{100},\frac{253}{50},\frac{101}{20}$，在 $13\le k\le20$ 时为 $\frac{251}{50}$。


**三点的四次情形（`手工推导`）。** $J_3(S_4)^4=J_3(L_4)^4=1/9$，所以在这个指数下三个点不能把矩阵空间与实空间分开。这段推导未形式化，不计入 Lean 验证。

值 $J_3(L_4)^4=1/9$ 是 E.8.1.20.3 末尾推导中 $p=4$、$k=3$ 的情形。同一个值也是矩阵一侧的下界。取对角矩阵 $X_1=\operatorname{diag}(1,0,-1)$、$X_2=\operatorname{diag}(-1,1,0)$ 与 $X_3=\operatorname{diag}(0,-1,1)$。每个差的对角元按某种次序为 $2,-1,-1$，所以 $\Delta_4(X)=18$。平均代价 $\frac13\sum_i\operatorname{Tr}(X_i-Z')^4$ 是 Hermitian 矩阵 $Z'$ 的凸函数，它在 $Z'=0$ 处的梯度为 $-\frac43\sum_iX_i^3=-\frac43\sum_iX_i=0$。因此对每个 Hermitian 矩阵 $Z'$，三个代价中的最大者至少是零处的平均代价，即 $2=\Delta_4(X)/9$。从复中心化为 Hermitian 中心以及过渡到 $S_4$ 的论证，在这里和下文都与指数二到三的情形相同。由此得 $J_3(S_4)^4\ge1/9$。

对上界，沿用前一段推导在 $k=3$ 时的设定：Hermitian 点 $X_i$、取到最小值的 Hermitian 中心 $Z$、$A_i=X_i-Z$、最小值 $F$，以及活跃点上满足 $\sum_i\mu_iA_i^3=0$ 的权重 $\mu_i$。加权代价 $\Psi(Z')=\sum_i\mu_i\operatorname{Tr}(X_i-Z')^4$ 是 Hermitian 矩阵 $Z'$ 的凸函数，梯度为 $-4\sum_i\mu_i(X_i-Z')^3$，且该梯度在 $Z'=Z$ 处为零。所以 $Z$ 使 $\Psi$ 取最小值，且

$$
F=\Psi(Z)\le\Psi(Z')\qquad\text{对每个 Hermitian 矩阵 }Z' .
$$

因此只需找到一个满足 $\Psi(Z')\le\Delta_4(X)/9$ 的矩阵 $Z'$；它不必是取到最小值的中心。若只有一个点的权重为正，则 $F\le\Psi(X_i)=0$。若恰有两个点的权重为正，取它们的中点得 $F\le\|X_i-X_j\|_4^4/16\le\Delta_4(X)/16$。下面设 $\mu_1,\mu_2,\mu_3>0$。

第一个要素是六个四次幂之间的一个线性关系。设 $l_1,\ldots,l_6$ 是两个变量 $a,b$ 的实线性型，其中任意两个都不成比例；对 $l=pa+qb$ 与 $l'=p'a+q'b$ 记 $[l,l']=pq'-p'q$。则

$$
\sum_{m=1}^{6}\frac{l_m^4}{\prod_{n\ne m}[l_m,l_n]}=0 .
$$

对变量作线性变换会使每个括号乘以同一个行列式，所以可设没有一个 $l_m$ 是 $b$ 的倍数。于是 $l_m=\gamma_m(a-\zeta_mb)$，其中 $\gamma_m\ne0$，各 $\zeta_m$ 互不相同，且 $[l_m,l_n]=\gamma_m\gamma_n(\zeta_m-\zeta_n)$，所以第 $m$ 项等于 $(a-\zeta_mb)^4/\prod_{n\ne m}(\zeta_m-\zeta_n)$ 除以 $\prod_n\gamma_n$。固定 $a,b$，函数 $\phi(\zeta)=(a-\zeta b)^4$ 是次数至多为四的多项式。它在六个节点 $\zeta_m$ 上的 Lagrange 插值多项式就是 $\phi$ 本身，而该多项式中 $\zeta^5$ 的系数为 $\sum_m\phi(\zeta_m)/\prod_{n\ne m}(\zeta_m-\zeta_n)$。所以这个和为零。

现设 $\nu_1,\nu_2,\nu_3>0$ 且 $\nu_1+\nu_2+\nu_3=1$。对实数 $x_1,x_2,x_3$ 令 $w_i=x_i-\sum_j\nu_jx_j$，并使用变量 $a=x_1-x_3$ 与 $b=x_2-x_3$。于是 $w_1=(1-\nu_1)a-\nu_2b$、$w_2=-\nu_1a+(1-\nu_2)b$、$w_3=-\nu_1a-\nu_2b$，而三个差 $x_1-x_3$、$x_2-x_3$、$x_1-x_2$ 分别是 $a$、$b$、$a-b$。这六个线性型的括号为

$$
\begin{aligned}
&[w_1,w_2]=\nu_3,\quad [w_1,w_3]=-\nu_2,\quad [w_2,w_3]=\nu_1,\quad [a,b]=1,\quad [a,a-b]=-1,\quad [b,a-b]=-1,\\
&[w_1,a]=\nu_2,\quad [w_1,b]=1-\nu_1,\quad [w_1,a-b]=-\nu_3,\\
&[w_2,a]=-(1-\nu_2),\quad [w_2,b]=-\nu_1,\quad [w_2,a-b]=-\nu_3,\\
&[w_3,a]=\nu_2,\quad [w_3,b]=-\nu_1,\quad [w_3,a-b]=1-\nu_3 .
\end{aligned}
$$

它们都不为零，所以这些线性型两两不成比例。六个乘积 $\prod_{n\ne m}[l_m,l_n]$ 对 $w_1,w_2,w_3$ 分别为 $\nu_2^2\nu_3^2(1-\nu_1)$、$\nu_1^2\nu_3^2(1-\nu_2)$、$\nu_1^2\nu_2^2(1-\nu_3)$，对 $a$、$b$、$a-b$ 分别为 $-\nu_2^2(1-\nu_2)$、$-\nu_1^2(1-\nu_1)$、$-\nu_3^2(1-\nu_3)$。因此上面的关系成为

$$
\sum_{i<j}\pi_{ij}(x_i-x_j)^4=\sum_im_iw_i^4,\qquad
\pi_{ij}=\frac{1}{\nu_k^2(1-\nu_k)},\qquad
m_i=\frac{1}{\nu_j^2\nu_k^2(1-\nu_i)},
$$

其中每个公式里的 $i,j,k$ 就是这三个下标。所有系数都为正。

第二个要素把这类关系搬到矩阵上。对 Hermitian 矩阵 $H_1,H_2$ 与实数 $\alpha,\beta$，由迹的循环性得

$$
\operatorname{Tr}(\alpha H_1+\beta H_2)^4=\alpha^4\operatorname{Tr}H_1^4+4\alpha^3\beta\operatorname{Tr}(H_1^3H_2)+\alpha^2\beta^2\bigl[4\operatorname{Tr}(H_1^2H_2^2)+2\operatorname{Tr}(H_1H_2H_1H_2)\bigr]+4\alpha\beta^3\operatorname{Tr}(H_1H_2^3)+\beta^4\operatorname{Tr}H_2^4 .
$$

关系 $\sum_mc_m(p_ma+q_mb)^4=0$ 对所有实数 $a,b$ 成立，意味着对 $r=0,\ldots,4$ 有 $\sum_mc_mp_m^{4-r}q_m^r=0$。上面的展开式是同样五个单项式 $\alpha^{4-r}\beta^r$ 的组合，其系数是与 $\alpha,\beta$ 无关的迹。所以这样的关系蕴含 $\sum_mc_m\operatorname{Tr}(p_mH_1+q_mH_2)^4=0$。取 $H_1=X_1-X_3$、$H_2=X_2-X_3$ 与 $Z_\nu=\sum_i\nu_iX_i$，得到

$$
\sum_{i<j}\pi_{ij}\|X_i-X_j\|_4^4=\sum_im_i\|X_i-Z_\nu\|_4^4 .
$$

其次，对每个这样的 $\nu$ 有 $\sum_{i<j}\pi_{ij}\le\frac19\sum_im_i$。把两个和都乘以 $\nu_1^2\nu_2^2\nu_3^2\prod_n(1-\nu_n)$，并利用 $(1-\nu_i)(1-\nu_j)=\nu_k+\nu_i\nu_j$。记 $q_2=\nu_1\nu_2+\nu_2\nu_3+\nu_3\nu_1$ 与 $q_3=\nu_1\nu_2\nu_3$，第一个和成为 $\sum_k\nu_i^2\nu_j^2(\nu_k+\nu_i\nu_j)=q_2q_3+(q_2^3-3q_2q_3+3q_3^2)=q_2^3-2q_2q_3+3q_3^2$，第二个和成为 $\sum_i\nu_i^2(\nu_i+\nu_j\nu_k)=(1-3q_2+3q_3)+q_3=1-3q_2+4q_3$。所以要证的是

$$
\Xi(q_2,q_3)=1-3q_2+4q_3-9\bigl(q_2^3-2q_2q_3+3q_3^2\bigr)\ge0 .
$$

这里 $0<q_2\le\frac13$，因为 $1=(\nu_1+\nu_2+\nu_3)^2\ge3q_2$；且 $q_3\le q_2^2/3$，因为 $q_2^2-3q_3=\frac12\sum_{i<j}\nu_k^2(\nu_i-\nu_j)^2$。固定 $q_2$，多项式 $\Xi$ 在整条半直线 $q_3\le q_2^2/3$ 上关于第二个变量递增，因为在那里 $\partial\Xi/\partial q_3=4+18q_2-54q_3\ge4+18q_2-18q_2^2>0$。对和为一的三个非负数，Schur 不等式 $\sum_i\nu_i(\nu_i-\nu_j)(\nu_i-\nu_k)\ge0$ 写成 $1-4q_2+9q_3\ge0$。所以 $q_3\ge(4q_2-1)/9$，代入这个下限值得

$$
\Xi(q_2,q_3)\ge\Xi\bigl(q_2,\tfrac{4q_2-1}{9}\bigr)=\tfrac19(1-3q_2)(2+q_2+27q_2^2)\ge0 .
$$

最后选取 $\nu$，使各 $m_i$ 与各 $\mu_i$ 成比例。经过上面的乘法，$m_i$ 与 $\nu_i^2/(1-\nu_i)$ 成比例。函数 $x\mapsto x^2/(1-x)$ 在 $[0,1)$ 上从 $0$ 连续递增到 $\infty$。对 $\varsigma>0$，令 $\nu_i(\varsigma)\in(0,1)$ 为 $\nu_i^2/(1-\nu_i)=\varsigma\mu_i$ 的解。和 $\nu_1(\varsigma)+\nu_2(\varsigma)+\nu_3(\varsigma)$ 关于 $\varsigma$ 连续递增，$\varsigma\to0$ 时趋于 $0$，$\varsigma\to\infty$ 时趋于 $3$，所以对某个 $\varsigma$ 等于 $1$。对这个 $\nu$ 有 $m_i=\mu_i\sum_nm_n$，因此

$$
F\le\Psi(Z_\nu)=\frac{\sum_{i<j}\pi_{ij}\|X_i-X_j\|_4^4}{\sum_im_i}\le\frac{\sum_{i<j}\pi_{ij}}{\sum_im_i}\,\Delta_4(X)\le\frac19\,\Delta_4(X).
$$

三点在指数三到四之间的常数、三角形内的中心与 $p \ge 4$ 的双侧界见子页[E.8.1.20.6](appendix-e-s08-s01-s20-s01-three-sites-and-in-triangle-centres.md)。

**四点的四次情形：精确值（`手工推导`）。** $J_4(S_4)^4=9/56$。下界是 [@thm-appe-lp-jung-s4-four-lower]；上界是对每个四点列表都有 $F\le\frac9{56}\Delta_4(X)$。这段推导未形式化，不计入 Lean 验证。

沿用一般 $k$ 的上界推导的设定与记号，取 $k=4$，并记 $\eta=\sum_i\mu_i^2$。若 $F=0$ 则无需证明，故设 $F>0$。那里有 $W=F+2T+E\le(1-\eta)\Delta_4(X)/2$，所以只需证明

$$
W\ge\tfrac{28}{9}(1-\eta)F .
$$

第一步仍是对点对的估计，这次要减去一个矩阵。令 $\bar A=\sum_i\mu_iA_i$ 与 $\Theta=\sum_i\mu_i(1-2\mu_i)A_i^2$。对每个 Hermitian 矩阵 $\Lambda$ 与所有 $i\ne j$ 有 $\operatorname{Tr}\bigl[\frac12(A_i+A_j)^2-\Lambda\bigr]^2\ge0$。以权重 $\mu_i\mu_j$ 对有序点对 $i\ne j$ 求和。对全部有序点对，平衡条件给出 $\sum_{i,j}\mu_i\mu_j\operatorname{Tr}(A_i+A_j)^4=2F+4T+2E=2W$，且 $\sum_{i,j}\mu_i\mu_j(A_i+A_j)^2=2Q+2\bar A^2$。$i=j$ 的项对第一个和贡献 $16\eta F$，对第二个和贡献 $4\sum_i\mu_i^2A_i^2$，且 $\sum_{i\ne j}\mu_i\mu_j=1-\eta$。由于 $2Q+2\bar A^2-4\sum_i\mu_i^2A_i^2=2(\bar A^2+\Theta)$，得到

$$
0\le\tfrac14\bigl(2W-16\eta F\bigr)-2\operatorname{Tr}\bigl(\Lambda(\bar A^2+\Theta)\bigr)+(1-\eta)\operatorname{Tr}\Lambda^2 ,
$$

取 $\Lambda=(\bar A^2+\Theta)/(1-\eta)$ 得

$$
W\ge8\eta F+\frac{2}{1-\eta}\operatorname{Tr}\bigl(\bar A^2+\Theta\bigr)^2 .
$$

特别地 $W\ge8\eta F$。若 $\eta\ge\frac7{25}$，则 $8\eta\ge\frac{28}{9}(1-\eta)$，结论成立。所以设 $\eta<\frac7{25}$。若权重为正的点不超过三个，则 $\eta\ge\frac13$，所以四个权重都为正。记 $\mu_i=(1-\xi_i)/4$，则 $\sum_i\xi_i=0$；再记 $\chi=\sum_i\xi_i^2$，有 $\eta=\frac14+\frac{\chi}{16}$，所以 $\chi<\frac{12}{25}$，且对每个 $i$ 有 $|\xi_i|<0.7$。特别地 $0<\mu_i<\frac12$，矩阵 $\Theta$ 半正定，$\operatorname{Tr}(\bar A^2\Theta)\ge0$，且 $\operatorname{Tr}(\bar A^2+\Theta)^2\ge\operatorname{Tr}\Theta^2$。

第二步给出混合矩的下界。记 $g_{ij}=\operatorname{Tr}(A_i^2A_j^2)$，于是 $g_{ii}=F$。与前面一样记 $A_i=P_i-N_i$ 与 $B=\sum_i\mu_iP_i^3=\sum_i\mu_iN_i^3$，并对每个点取一对正数 $a_j,b_j$。则

$$
\sum_{i,j}a_ib_j\,g_{ij}\ge F\sum_j\Bigl[a_jb_j+2\mu_ja_j^{1/2}-\frac{\mu_j^2}{b_j}\Bigr].
$$

令 $\Pi_+=\sum_ia_iP_i^2$ 与 $\Pi_-=\sum_ia_iN_i^2$。由于 $a_iP_i^2\le\Pi_+$，且平方根保持半正定矩阵的序，有 $P_i\le a_i^{-1/2}\Pi_+^{1/2}$，所以 $\operatorname{Tr}P_i^4=\operatorname{Tr}(P_i^{3/2}P_iP_i^{3/2})\le a_i^{-1/2}\operatorname{Tr}(\Pi_+^{1/2}P_i^3)$。乘以 $\mu_ia_i^{1/2}$ 并对 $i$ 求和，右边成为 $\operatorname{Tr}(\Pi_+^{1/2}B)=\sum_j\mu_j\operatorname{Tr}(\Pi_+^{1/2}N_j^3)$。由迹内积的 Cauchy–Schwarz 不等式以及算术—几何平均不等式，

$$
\operatorname{Tr}(\Pi_+^{1/2}N_j^3)=\operatorname{Tr}\bigl((\Pi_+^{1/2}N_j)\,N_j^2\bigr)\le\bigl[\operatorname{Tr}(\Pi_+N_j^2)\operatorname{Tr}N_j^4\bigr]^{1/2}\le\frac{b_j}{2\mu_j}\operatorname{Tr}(\Pi_+N_j^2)+\frac{\mu_j}{2b_j}\operatorname{Tr}N_j^4 .
$$

把正部与负部的角色互换，取同样的 $b_j$，同样成立。把两条不等式链相加，并利用 $\operatorname{Tr}P_j^4+\operatorname{Tr}N_j^4=F$，得到

$$
F\sum_i\mu_ia_i^{1/2}\le\frac12\sum_jb_j\bigl[\operatorname{Tr}(\Pi_+N_j^2)+\operatorname{Tr}(\Pi_-P_j^2)\bigr]+\frac F2\sum_j\frac{\mu_j^2}{b_j}.
$$

由于 $\Pi_++\Pi_-=\sum_ia_iA_i^2$ 且 $P_j^2+N_j^2=A_j^2$，方括号等于 $\sum_ia_ig_{ij}-\operatorname{Tr}(\Pi_+P_j^2)-\operatorname{Tr}(\Pi_-N_j^2)$，而 $\operatorname{Tr}(\Pi_+P_j^2)\ge a_j\operatorname{Tr}P_j^4$、$\operatorname{Tr}(\Pi_-N_j^2)\ge a_j\operatorname{Tr}N_j^4$。所以方括号至多为 $\sum_ia_ig_{ij}-a_jF$，移项即得该不等式。现设 $d_j>0$ 与 $\varrho>0$，把它用于 $a_j=d_j/\varrho^2$ 与 $b_j=d_j$。乘以 $\varrho^2$ 后，

$$
\operatorname{Tr}\Bigl(\sum_jd_jA_j^2\Bigr)^2=\sum_{i,j}d_id_j\,g_{ij}\ge F\Bigl[\sum_jd_j^2+2\varrho\sum_j\mu_jd_j^{1/2}-\varrho^2\sum_j\frac{\mu_j^2}{d_j}\Bigr].
$$

第三步把两者结合起来。矩阵 $\Theta$ 的系数为 $d_j=\mu_j(1-2\mu_j)=(1-\xi_j^2)/8$。取 $\varrho=1/(4\sqrt2)$。则 $d_j^2=(1-\xi_j^2)^2/64$、$2\varrho\mu_jd_j^{1/2}=\frac1{32}(1-\xi_j)(1-\xi_j^2)^{1/2}$、$\varrho^2\mu_j^2/d_j=\frac1{64}(1-\xi_j)/(1+\xi_j)$，所以 $\operatorname{Tr}\Theta^2\ge\frac F{64}\sum_j\vartheta(\xi_j)$，其中

$$
\vartheta(\xi)=(1-\xi^2)^2+2(1-\xi)(1-\xi^2)^{1/2}-\frac{1-\xi}{1+\xi}.
$$

对 $0\le y\le1$ 有 $(1-y)^{1/2}\ge1-\frac y2-\frac{y^2}2$：记 $v=(1-y)^{1/2}$，两边之差为 $\frac12v(v+2)(1-v)^2$。代入 $y=\xi^2$，并利用 $\frac{1-\xi}{1+\xi}=1-2\xi+2\xi^2-2\xi^3+\frac{2\xi^4}{1+\xi}$。由于 $1-\xi>0$，得到

$$
\vartheta(\xi)\ge2-5\xi^2+3\xi^3+\xi^5-\frac{2\xi^4}{1+\xi},
\qquad\text{所以}\qquad
\operatorname{Tr}\Theta^2\ge\frac F{64}\Bigl[8-5\chi+\sum_j\Bigl(3\xi_j^3+\xi_j^5-\frac{2\xi_j^4}{1+\xi_j}\Bigr)\Bigr].
$$

由第一步，结论可由 $2\operatorname{Tr}\Theta^2\ge(1-\eta)\bigl[\frac{28}{9}(1-\eta)-8\eta\bigr]F$ 推出。这里 $1-\eta=(12-\chi)/16$ 且 $\frac{28}{9}(1-\eta)-8\eta=(12-25\chi)/36$，所以右边为 $(12-\chi)(12-25\chi)F/576$。乘以 $576/F$ 后，只需 $144-90\chi+18\sum_j\bigl(3\xi_j^3+\xi_j^5-2\xi_j^4/(1+\xi_j)\bigr)\ge144-312\chi+25\chi^2$，即

$$
\sum_j\Bigl[222\,\xi_j^2+54\,\xi_j^3+18\,\xi_j^5-\frac{36\,\xi_j^4}{1+\xi_j}\Bigr]\ge25\chi^2 .
$$

对 $|\xi|<0.7$ 有 $54\xi^3\ge-37.8\,\xi^2$、$18\xi^5\ge-6.2\,\xi^2$ 与 $36\xi^4/(1+\xi)\le58.8\,\xi^2$。所以左边至少为 $(222-37.8-6.2-58.8)\chi=119.2\,\chi$，而 $25\chi^2\le12\chi$。这就证明了结论，并由此得到

$$
F\le\frac{1-\eta}{2\cdot\frac{28}{9}(1-\eta)}\,\Delta_4(X)=\frac{9}{56}\,\Delta_4(X).
$$

对上面 $k=4$ 时见证中的四个矩阵 $u_i$，每一步都取等号：此时 $\mu_i=\frac14$、$F=2$、对 $i\ne j$ 有 $(u_i+u_j)^2=\frac23I$、$\bar A=0$、$\Theta=\frac14I$ 且 $W=\frac73F$。

**算子范数下的 $k$ 点常数（`手工推导`）。** 以 $J_k(S_\infty)$ 记任意阶复矩阵在算子范数下的 $k$ 点常数。对每个 $k\ge2$ 有 $J_k(S_\infty)\le\frac18\bigl(\sqrt{k^2+12k-12}-k+2\bigr)$，对每个偶数 $k\ge2$ 有 $J_k(S_\infty)\ge1-1/\sqrt{2k}$，两者在 $k=2$ 时都等于精确值 $\frac12$。四点与六点时下界就是精确值：$J_4(S_\infty)=1-\frac{\sqrt2}4$，$J_6(S_\infty)=1-\frac1{\sqrt{12}}$（上界是下文的计算机辅助的证明）；每个偶数 $k\ge14$ 时，下文的另一组见证给出 $J_k(S_\infty)>1-1/\sqrt{2k}$，这个下界不是精确值；并且 $\sup_kJ_k(S_\infty)=1$。从 $k=4$ 起，$J_k(S_\infty)$ 严格大于 Hilbert 空间的值 $\sqrt{(k-1)/(2k)}$。这段推导未形式化，不计入 Lean 验证。

先证下界。设 $k=2m$，取 $\mathbb C^m$ 的标准基与离散 Fourier 基，两组中各取一个向量，内积的模总是 $m^{-1/2}$。记 $P_i,Q_j$（$1\le i,j\le m$）为到两组基向量的投影，令 $c=1/(2\sqrt m-1)\le1$，取 $k$ 个点 $A_i=P_i-c(I-P_i)$ 与 $B_j=-Q_j+c(I-Q_j)$。每个点的算子范数为 $1$。由 $\sum_iP_i=\sum_jQ_j=I$，对每个复矩阵中心 $Z$ 有 $2m=\operatorname{Re}\bigl[\sum_i\operatorname{Tr}P_i(A_i-Z)-\sum_j\operatorname{Tr}Q_j(B_j-Z)\bigr]$，右边不超过 $2m$ 乘以各点到 $Z$ 的最大距离，所以最小半径为 $1$，在 $Z=0$ 处取到。$m\ge2$ 时同组两点之差的范数为 $1+c$。异组之差 $A_i-B_j=(1+c)(P_i+Q_j)-2cI$ 的最大特征值为 $(1+c)(1+m^{-1/2})-2c=1+c$，最小特征值不小于 $-2c\ge-(1+c)$。故直径为 $1+c$，半径与直径之比为 $1/(1+c)=1-1/(2\sqrt m)=1-1/\sqrt{2k}$。$m=1$ 时两个点为 $1$ 与 $-1$，比值为 $\frac12$。$m=2$ 时，这组点在酉等价下就是 $tI\pm v\sigma_x$ 与 $-tI\pm v\sigma_y$，其中 $v=2/(4-\sqrt2)$，$t=1-v$，$\sigma_x,\sigma_y$ 为 Pauli 矩阵。上面的四点见证 $u_i$ 在算子范数下只给出较小的比值 $1/(1+3^{-1/2})$。奇数 $k\ge5$ 时重复一个点，得 $J_k(S_\infty)\ge J_{k-1}(S_\infty)\ge1-1/\sqrt{2(k-1)}$，它同样大于 $\sqrt{(k-1)/(2k)}$。取 $Z=X_1$ 可见 $J_k(S_\infty)\le1$，所以上确界为 $1$。

再证上界。照上文换成分块 Hermitian 矩阵，设各点 $X_i$ 为 Hermitian 矩阵。取最优的 Hermitian 中心 $Z$，令 $A_i=X_i-Z$，缩放使最小半径为 $1$，记直径为 $d$，则 $d\ge1$。$d\ge2$ 时比值不超过 $\frac12$，结论成立，以下设 $d<2$。各代价 $\|X_i-Z\|_\infty$ 是 $\pm A_i$ 的最大特征值中的较大者，最优性给出 $a_i,b_i\ge0$，满足 $A_ia_i=a_i$、$A_ib_i=-b_i$ 与 $\sum_ia_i=\sum_ib_i$，把后一个公共矩阵记作 $M$，并取归一化 $\operatorname{Tr}M=1$。记 $f_{ij}=a_i^{1/2}b_j^{1/2}$ 与 $\Phi=\sum_{i,j}\|f_{ij}\|_1$；由 $a_ib_i=0$ 得 $f_{ii}=0$。对 $i\ne j$ 取部分等距 $K$ 使 $\operatorname{Tr}a_i^{1/2}Kb_j^{1/2}=\|f_{ij}\|_1$，令 $W_{ij}=a_i+b_j+a_i^{1/2}Kb_j^{1/2}+b_j^{1/2}K^*a_i^{1/2}$，它半正定。由 $A_i-A_j\le dI$ 得 $\operatorname{Tr}W_{ij}(A_i-A_j)\le d\operatorname{Tr}W_{ij}$，左边等于 $\operatorname{Tr}a_i+\operatorname{Tr}b_j+4\|f_{ij}\|_1+\operatorname{Tr}b_jA_i-\operatorname{Tr}a_iA_j$。对有序对 $i\ne j$ 求和，最后两项的和为 $\sum_i\operatorname{Tr}(M-b_i)A_i-\sum_j\operatorname{Tr}(M-a_j)A_j=2$，所以 $2k+4\Phi\le d\bigl(2(k-1)+2\Phi\bigr)$，即 $(2-d)\Phi\le(k-1)d-k$。

还要证 $\Phi\ge2/d$。记 $c=d/2$，则 $\frac12\le c<1$。设 $p_i,q_j$ 为到 $a_i,b_j$ 值域的投影。$i\ne j$ 时，对两个值域中的单位向量 $x,y$ 有 $2\langle x,y\rangle=\langle x,(A_i-A_j)y\rangle$，所以 $\|p_iq_j\|_\infty\le c$；$i=j$ 时 $p_iq_i=0$。因为 $f_{ij}=a_i^{1/2}p_iq_jb_j^{1/2}$，对一切 $i,j$，以 $ca_i,f_{ij}$ 为第一行、$f_{ij}^*,cb_j$ 为第二行的分块矩阵半正定。在 $M$ 的值域上令 $m_{ij}=b_j^{1/2}M^{-1}a_i^{1/2}$。由 $a_i,b_j\le M$，它的范数不超过 $1$，并且 $\sum_{i,j}\operatorname{Tr}m_{ij}f_{ij}=\operatorname{Tr}M=1$，$\sum_{i,j}\operatorname{Tr}m_{ij}^*m_{ij}a_i=\sum_i\operatorname{Tr}a_i^2M^{-1}\le\sum_i\operatorname{Tr}a_i=1$，同样 $\sum_{i,j}\operatorname{Tr}m_{ij}m_{ij}^*b_j\le1$。下面省去下标，取极分解 $m=w|m|$。对 $0\le\mu\le1$ 有 $|2\mu/c-\mu^2/c^2|=|1-(1-\mu/c)^2|\le1$，所以 $w(2c^{-1}|m|-c^{-2}|m|^2)$ 的范数不超过 $1$，由此 $\|f\|_1\ge2c^{-1}\operatorname{Re}\operatorname{Tr}mf-c^{-2}\operatorname{Re}\operatorname{Tr}w|m|^2f$。因为 $w|m|^2=|m^*|w|m|$，最后一个迹的实部不超过 $\bigl\||m|f|m^*|\bigr\|_1$。用 $|m|$ 与 $|m^*|$ 对分块矩阵作合同变换，再用半正定分块矩阵的非对角块的迹范数不超过总迹的一半，得 $\bigl\||m|f|m^*|\bigr\|_1\le\frac c2(\operatorname{Tr}m^*ma+\operatorname{Tr}mm^*b)$。对 $i,j$ 求和得 $\Phi\ge2c^{-1}-c^{-1}=2/d$。代入前一段的不等式得 $(k-1)d^2-(k-2)d-4\ge0$，解出 $1/d$ 即得所述的上界。

**四点的精确值（计算机辅助的证明：手工归约，加上由两个不共用代码的程序以精确算术核对的有限证书）。** $J_4(S_\infty)=1-\frac{\sqrt2}4$，所以 $p\to\infty$ 时 $J_4(S_p)\to1-\frac{\sqrt2}4$。下界是上文的见证。上界分两步。第一步是手工推导：设 $\tau>0$，并设对任意阶的 $E_1,\ldots,E_k\ge0$、$\sum_iE_i=I$，都有 $P_{ij}\ge0$（$i<j$）满足 $\sum_{i<j}P_{ij}\le\tau I$，且对任意向量 $h_1,\ldots,h_k$ 有 $\sum_i\langle h_i,E_ih_i\rangle-\|\sum_iE_ih_i\|^2\le\sum_{i<j}\langle h_i-h_j,P_{ij}(h_i-h_j)\rangle$，则 $J_k(S_\infty)^2\le\tau$。事实上，$\max_i\|X_i-Z\|_\infty^2$ 是 $\sum_i\operatorname{Tr}s_i|X_i-Z|^2$ 在 $s_i\ge0$、$\sum_i\operatorname{Tr}s_i=1$ 上的最大值，由 Sion 定理只需对每个固定的 $s$ 找一个中心。令 $R=\sum_is_i$，在 $R$ 的值域上取 $E_i=R^{-1/2}s_iR^{-1/2}$ 与 $Z=(\sum_iX_is_i)R^{-1}$，在其正交补上取 $Z=0$，把向量不等式用于 $X_iR^{1/2}$ 的各行的伴随并对行求和，得 $\sum_i\operatorname{Tr}s_i|X_i-Z|^2\le\sum_{i<j}\operatorname{Tr}(R^{1/2}P_{ij}R^{1/2})|X_i-X_j|^2\le\tau\max_{i,j}\|X_i-X_j\|_\infty^2$。第二步是一份有限的证书：$k=4$ 时 $P_{ij}$ 取为 $E_1,\ldots,E_4$ 的次数不超过五的非交换多项式，它们是形如 $q^*E_lq$ 的项的非负组合，$\sum_{i<j}P_{ij}=\frac{9-4\sqrt2}8I=\bigl(1-\frac{\sqrt2}4\bigr)^2I$，并且向量不等式的右边减左边是形如 $\langle q,E_lq\rangle$ 的项的非负组合，这里 $q$ 是 $h_i$ 的线性组合，系数是 $E_i$ 的次数不超过二的多项式。组合的系数由 $\mathbb Q(\sqrt2)$ 上的半正定矩阵给出（两个 $13\times13$ 与一个 $39\times39$，秩分别为 $11$、$11$、$33$，其核恰由见证处的取值张成，证书按 $4$ 个点的对称群对称化）；恒等式与半正定性由两个互不共用代码的程序用精确算术核对，不是形式验证。五点的上界与六点的精确值由下面另外的归约给出。五点时另有下界 $J_5(S_\infty)>0.6750236$，大于重复一个点所得的 $1-\frac{\sqrt2}4$。见证是五个五阶实对称矩阵，按 $\mathbb R^5$ 的一组标准正交基 $x_1,x_2,g_+,g_-,h$ 写出。令 $T=\operatorname{diag}(-1,1,1,1,-1)$，$W$ 为把 $x_1,x_2,g_+,g_-,h$ 依次送到 $x_2,-x_1,g_+,-g_-,h$ 的正交矩阵。$X_1$ 是 $(x_1,g_+,g_-)$ 上的矩阵 $A$ 与 $(x_2,h)$ 上的矩阵 $B$ 的直和，$X_2=TX_1T$，$X_3=-WX_1W^*$，$X_4=-WX_2W^*$，$X_5$ 把 $x_1,x_2,h$ 分别乘以 $\mu,-\mu,0$ 并交换 $g_+$ 与 $g_-$，其中

$$
\begin{aligned}
10^7A&=\begin{pmatrix}1889042&6586850&-3388099\\6586850&2297275&-2864845\\-3388099&-2864845&-4817250\end{pmatrix},\\
10^7B&=\begin{pmatrix}4434507&7407146\\7407146&141788\end{pmatrix},\qquad10^7\mu=6640422.
\end{aligned}
$$

两两之差的范数都小于 $1.4814295$。对任意满足 $\sum_ic_i=0$ 的矩阵 $c_i$，由迹对偶，任何中心的最大距离都不小于 $\operatorname{Re}\sum_i\operatorname{Tr}(c_iX_i)\big/\sum_i\|c_i\|_1$。取 $c_1$ 为 $(x_1,g_+,g_-)$ 上的 $uu^*$ 与 $(x_2,h)$ 上的 $vv^*$ 的直和，$u=(10000,10130,-4245)$ 与 $v=(10000,7514)$ 看作列向量，$c_2=Tc_1T$，$c_3=-Wc_1W^*$，$c_4=-Wc_2W^*$，$c_5=-(c_1+c_2+c_3+c_4)$。这里 $c_1,c_2\ge0$，$c_3,c_4\le0$，而 $c_5$ 只有 $g_+$ 与 $g_-$ 之间的两个非零元，都等于 $-4u_2u_3$，所以它的两个非零特征值一正一负，$\|c_5\|_1=8|u_2u_3|$。由此半径大于 $0.9999999$，比值大于 $0.6750236$。半径的下界与直径的上界由两个不共用代码的程序用精确整数运算核对（计算机辅助的证明）。$k=5$ 与 $k\ge7$ 时的精确值仍未确定。这段推导未形式化，不计入 Lean 验证。

**五点与六点的更小上界（计算机辅助的证明：手工归约，加上由两个不共用代码的程序以精确算术核对的有限证书）。** $J_5(S_\infty)<0.679$，$J_6(S_\infty)<0.71185$。归约与上段不同。先把列表化为 Hermitian 矩阵，取一个最优的 Hermitian 中心，记 $A_i$ 为各点减去中心，把半径归一为 $1$，直径记为 $d$。中心的最优性给出 $a_i,b_i\ge0$，使 $A_ia_i=a_i$、$A_ib_i=-b_i$、$\sum_ia_i=\sum_ib_i=M$、$\operatorname{Tr}M=1$；称 $(a_i,b_i)$ 为该中心处的对偶证书。若 $W_{ij}\ge0$（$i\ne j$）满足 $\sum_j(W_{ij}-W_{ji})=a_i-b_i$ 与 $\sum_{i\ne j}W_{ij}=tM$，则 $2=\sum_i\operatorname{Tr}(a_i-b_i)A_i=\sum_{i\ne j}\operatorname{Tr}W_{ij}(A_i-A_j)\le d\sum_{i\ne j}\operatorname{Tr}W_{ij}=dt$，比值不超过 $t/2$。在 $M$ 的值域上先后对 $M^{-1/2}b_iM^{-1/2}$ 与 $M^{-1/2}a_iM^{-1/2}$ 作 Naimark 扩张，得到两组投影 $f_i$ 与 $e_i$，同组两两正交、每组之和为 $I$，以及 $\Psi$，使 $a_i=\Psi e_i\Psi^*$、$b_i=\Psi f_i\Psi^*$、$\Psi\Psi^*=M$。所以只需找到这两组投影的多项式 $w_{ij}$，每个都是平方和 $\sum q^*q$，满足 $\sum_j(w_{ij}-w_{ji})=e_i-f_i$ 与 $\sum_{i\ne j}w_{ij}=t$，再取 $W_{ij}=\Psi w_{ij}\Psi^*$。证书中的系数是有理数，每个 $q$ 是长度不超过四的字的线性组合，五点时 $t=\frac{34}{25}$，六点时 $t=\frac{57}{40}$，由此得 $\frac{17}{25}$ 与 $\frac{57}{80}$。更小的界还用到 $A_i$ 在 $a_i$、$b_i$ 值域上的取值。对两组投影的多项式 $x$ 令 $L(x)=\operatorname{Tr}\Psi x\Psi^*$、$w_i(x)=\operatorname{Tr}A_i\Psi x\Psi^*$，则 $w_i(e_ix)=L(e_ix)$，$w_i(f_ix)=-L(f_ix)$，$L(e_ixf_i)=0$，并且对 $\delta\ge d$ 与 $i\ne j$ 有 $\delta L(x^*x)-w_i(x^*x)+w_j(x^*x)\ge0$。证书给出有理系数的正定矩阵，使这类不等式的一个非负组合在上述关系与 $\sum_ie_i=\sum_if_i=1$ 下化为一个负常数加上若干 $L$、$w_i$ 在字上的值，这些值的绝对值不超过 $1$，系数绝对值之和小于该常数的绝对值；所以 $d>\delta$。五点时 $\delta=1/0.679$，六点时 $\delta=1/0.71185$，字长都不超过四。五点的这个上界在下文改进为 $0.6771$。六点的这个上界比下界 $1-\frac1{\sqrt{12}}$ 大出不到 $0.00053$，下一段把它改进为精确值。同一方法对两侧非零点数受限的列表给出更小的界：五个 Hermitian 矩阵若在某个最优 Hermitian 中心处有一份对偶证书至多一个点两侧同时非零，则比值小于 $0.67503$，而上文的五点见证属于这一类。这段推导未形式化，不计入 Lean 验证。

**六点的精确值（计算机辅助的证明：手工归约，加上由两个不共用代码的程序以精确算术核对的有限证书）。** $J_6(S_\infty)=1-\frac1{\sqrt{12}}$。下界是上文 $m=3$ 时的见证。上界沿用上一段的 $A_i$、$a_i$、$b_i$、$e_i$、$f_i$、$\Psi$ 与 $d$，但在 $\Psi$ 的左边也允许出现 $A_i$ 的字。对 $A_i$ 的字 $\alpha$ 与两组投影的字 $x$ 令 $v(\alpha;x)=\operatorname{Tr}\alpha\Psi x\Psi^*$，则 $A_i\Psi e_i=\Psi e_i$、$A_i\Psi f_i=-\Psi f_i$、$(\Psi f_i)^*\Psi e_i=0$、$\sum_ie_i=\sum_if_i=1$ 与迹的循环性给出这些数之间的线性关系。对矩阵 $\beta\Psi x$（$\beta$ 是 $A_i$ 的字）的每个实线性组合 $q$、每个实数 $\delta$ 与 $i\ne j$，有 $\operatorname{Tr}q^*(\delta-A_i+A_j)q\ge(\delta-d)\operatorname{Tr}q^*q$。取 $\delta=\frac{12+2\sqrt3}{11}$，即 $1-\frac1{\sqrt{12}}$ 的倒数。证书由 $\mathbb Q(\sqrt3)$ 上的十个半正定矩阵给出，$\beta$ 的长度为 $0,1,2$ 时 $x$ 的长度分别不超过 $3,2,1$。它给出不等式左边这类数的一个非负组合；取实部，并对标号的全部置换与变换 $A_i\mapsto-A_i$、$e_i\leftrightarrow f_i$ 取平均后，这个组合由上述关系恒等于零，并且每个 $q=\Psi e_if_je_l$（$i\ne l$，$j$ 任意）都以正系数出现。假设 $d<\delta$。这时组合中的每一项都非负，因而都为零，所以这些 $\Psi e_if_je_l$ 全为零，于是 $\Psi e_if_j=\Psi e_if_je_i=\Psi f_je_i$。这个矩阵左乘 $A_i$ 不变，左乘 $A_j$ 变号，所以它非零时 $i\ne j$ 且 $d\ge2$，与 $d<\delta<2$ 矛盾；而它们对 $i,j$ 的和是 $\Psi\ne0$，不能全为零。因此 $d\ge\delta$。于是 $k=2,4,6$ 时，下界 $1-1/\sqrt{2k}$ 都是精确值；从 $k=14$ 起的每个偶数 $k$，它都不是精确值，见下文。这段推导未形式化，不计入 Lean 验证。

**八点的更小上界（计算机辅助的证明：手工归约，加上由两个不共用代码的程序以精确算术核对的有限证书）。** $\frac34\le J_8(S_\infty)<0.7507$。下界是上文 $m=4$ 时的见证；上文对一切 $k$ 成立的上界在 $k=8$ 时约为 $0.7707$。上界沿用上一段的记号与不等式，只把标号换成八个，并取 $\delta=\frac{10000}{7507}$，即 $0.7507$ 的倒数。证书由二十个半正定矩阵给出，每个都写成 $LL^T$，$L$ 的各元是分母为 $2$ 的幂的有理数；$\beta$ 的长度为 $0,1,2,3$ 时 $x$ 的长度分别不超过 $4,3,1,0$，其中长度为四的 $x$ 只取至多含两个不同标号的字。它给出 $\operatorname{Tr}q^*(\delta-A_i+A_j)q$ 这类数的一个非负组合；取实部，并对标号的全部置换与变换 $A_i\mapsto-A_i$、$e_i\leftrightarrow f_i$ 取平均后，这个组合化为一个小于 $-2.3\times10^{-6}$ 的常数，加上若干 $v(\alpha;x)$ 的平均值，后者的系数绝对值之和小于 $1.8\times10^{-8}$。由 $\|A_i\|_\infty\le1$ 与 $\operatorname{Tr}\Psi\Psi^*=1$，每个 $v(\alpha;x)$ 的绝对值不超过 $1$，所以这个组合为负；而 $d\le\delta$ 时它的每一项都非负，矛盾。各系数对 $\delta$ 是一次的，所以把 $\delta$ 换成稍大的数，组合仍为负；这说明各列表的 $d$ 有一个大于 $\frac{10000}{7507}$ 的公共下界，于是上确界也严格小于 $0.7507$。这段推导未形式化，不计入 Lean 验证。

**八点见证在两侧分离时最优（计算机辅助的证明：手工归约，加上由两个不共用代码的程序以精确算术核对的有限证书）。** 对任意有限阶、任意长度的 Hermitian 列表，若在某个最优 Hermitian 中心处有一份对偶证书至多四个 $a_i$ 非零、至多四个 $b_j$ 非零，则半径与直径之比不超过 $\frac34$，上文 $m=4$ 时的见证取到等号。归约如下。必要时重复列出某些点，使非零的 $a_i$ 只出现在标号 $1,2,3,4$，非零的 $b_j$ 只出现在标号 $5,6,7,8$；重复不改变中心、半径与直径。Naimark 扩张可以只用这些标号，于是 $\sum_{i\le4}e_i=\sum_{j\ge5}f_j=1$，其余的 $e_i$ 与 $f_j$ 为零。沿用上文的 $A_i$、$\Psi$、$v(\alpha;x)$ 与不等式，取 $\delta=\frac43$。证书由十三个有理元的正定矩阵与另加的一个平方项给出，矩阵的阶为 $3,3,4,1,1,29,66,18,20,18,45,8,9$；$\beta$ 的长度为 $0,1$ 时 $x$ 的长度分别不超过 $2,3$。它给出 $\operatorname{Tr}q^*(\delta-A_i+A_j)q$ 这类数的一个非负组合；取实部，并对两侧各自的标号置换以及变换 $A_i\mapsto-A_i$（同时交换两侧）取平均后，这个组合由 $A_i\Psi e_i=\Psi e_i$、$A_j\Psi f_j=-\Psi f_j$、上面的求和关系与迹的循环性恒等于零，并且由那个平方项，每个 $q=(3A_i+1)\Psi e_l$（$i,l\le4$，$i\ne l$）都以正系数出现。假设 $d<\delta$。这时组合中的每一项都非负，因而都为零，所以 $A_i\Psi e_l=-\frac13\Psi e_l$。又 $A_l\Psi e_l=\Psi e_l$，所以 $(A_l-A_i)\Psi e_l=\frac43\Psi e_l$。这些 $\Psi e_l$ 的和是 $\Psi\ne0$，不能全为零，于是 $d\ge\frac43$，矛盾。八个 Hermitian 矩阵的对偶证书若没有哪个点的 $a_i$ 与 $b_i$ 同时非零，其余的情形给出更小的界：一侧至多五个点、另一侧至多三个点时比值小于 $0.7384$，一侧至多六个点、另一侧至多两个点时比值小于 $0.6735$，两者各有一份有理证书，论证与上一段相同，只是平均只对两侧各自的标号置换取；一侧只有一个点时 $d=2$。所以八个 Hermitian 矩阵的比值若大于 $\frac34$，则它在每个最优 Hermitian 中心处的每份对偶证书都有某个点的 $a_i$ 与 $b_i$ 同时非零。这样的列表是否存在仍未确定。这段推导未形式化，不计入 Lean 验证。

**五点上界的改进（计算机辅助的证明：手工归约，加上由两个不共用代码的程序以精确算术核对的有限证书）。** $J_5(S_\infty)<0.6771$。沿用六点一段的记号与不等式，把标号换成五个，取 $\delta=\frac{10000}{6771}$，即 $0.6771$ 的倒数，并允许 $\beta$ 的长度为 $0,1,2,3$ 时 $x$ 的长度分别不超过 $4,2,1,0$。证书由六个有理元的正定矩阵给出，阶为 $121$、$123$、$174$、$179$、$62$、$64$。它给出 $\operatorname{Tr}q^*(\delta-A_i+A_j)q$ 这类数的一个非负组合；取实部，并对标号的全部置换与变换 $A_i\mapsto-A_i$、$e_i\leftrightarrow f_i$ 取平均后，在六点一段的线性关系下，这个组合化为一个小于 $-1.7\times10^{-6}$ 的常数，加上若干 $v(\alpha;x)$ 的平均值，后者的系数绝对值之和小于 $2.5\times10^{-8}$。其余与八点相同：每个 $v(\alpha;x)$ 的绝对值不超过 $1$，所以这个组合为负，而 $d\le\delta$ 时它的每一项都非负，矛盾；各系数对 $\delta$ 是一次的，所以把 $\delta$ 换成稍大的数，组合仍为负，于是上确界也严格小于 $0.6771$。$J_5(S_\infty)$ 的精确值仍未确定。这段推导未形式化，不计入 Lean 验证。

**从十四点起两组基的下界不是精确值（`手工推导`）。** 对每个偶数 $k\ge14$ 有 $J_k(S_\infty)>1-1/\sqrt{2k}$。具体地，设 $k=2n$，$s=1/\sqrt{n-1}$，$\mu$ 为方程 $\mu^2-(1-s)\mu-s(1-s^2)=0$ 的正根，则 $n\ge7$ 时 $J_{2n}(S_\infty)\ge\frac12+\frac{1-s}{2\mu}>1-\frac1{2\sqrt n}$。$k=14$ 时这个下界约为 $0.81148$，而 $1-1/\sqrt{28}$ 约为 $0.81102$。先对每个 $n\ge5$ 造一个 $n\times n$ 的分块矩阵 $W$：对角块为零，其余各块 $W_{ij}$ 都是 $r$ 阶酉矩阵，且 $WW^*=(n-1)I$。取 $h$ 个两两反交换的 Hermitian 酉矩阵 $\Gamma_1,\ldots,\Gamma_h$，Pauli 矩阵的张量积给出阶为 $r=2^{\lfloor h/2\rfloor}$ 的一组。对实单位向量 $v$ 记 $\Gamma(v)=\sum_av_a\Gamma_a$，它是 Hermitian 酉矩阵，且 $\Gamma(v)\Gamma(w)+\Gamma(w)\Gamma(v)=2\langle v,w\rangle I$。$n$ 为奇数时，令 $h=\frac{n-1}2$，在 $\mathbb R^h$ 中取单位向量 $v_1,\ldots,v_h$，两两内积为 $-\frac1{n-3}$；它们存在，因为这个 Gram 矩阵的特征值为 $1+\frac1{n-3}$ 与 $\frac12$。对 $1\le j\le h$ 令 $U_j=U_{-j}=\Gamma(v_j)$，下标取模 $n$，再令 $W_{ii}=0$，$i\ne j$ 时 $W_{ij}=U_{i-j}$。$t\ne0$ 时，$WW^*$ 的第 $(i,i-t)$ 块为 $\sum_{j\ne0,-t}U_{j+t}U_j$。代换 $j\mapsto-j-t$ 交换每项的两个因子，所以这个和等于 $n-2$ 个内积之和乘以 $I$：$j=-t/2$ 的一项为 $1$，其余 $n-3$ 项各为 $-\frac1{n-3}$，总和为零。$n$ 为偶数时，令 $h=\frac{n-2}2$，在模 $n-1$ 的下标上对 $1\le j\le h$ 令 $U_j=\Gamma_j$、$U_{-j}=-\Gamma_j$，对角块仍取零。同一代换使 $j\ne-t/2$ 的各项两两相消，$j=-t/2$ 的一项为 $-I$，所以 $n-1$ 阶分块矩阵 $(U_{i-j})$ 的第 $i$ 行与另一行的共轭转置之积为 $-I$；又 $\sum_jU_j=0$，再添上一行一列单位块，并令新的对角块为零，就得到 $W$。

记 $E_i$ 为到第 $i$ 个分块坐标的投影，$F_j$ 为到 $W$ 第 $j$ 个分块列的值域的投影，秩都是 $r$。则 $\sum_iE_i=\sum_jF_j=I$，$E_iF_i=0$，$i\ne j$ 时 $E_iF_jE_i=s^2E_i$、$F_jE_iF_j=s^2F_j$。令 $b=\frac2{1-s+\mu}$，$a=b-1$，$g=bs$，取 $2n$ 个点 $A_i=bE_i+gF_i-aI$ 与 $B_j=-(bF_j+gE_j-aI)$。因为 $E_iA_i=E_i$，$F_jB_j=-F_j$，对任意中心 $Z$ 有 $2nr=\operatorname{Re}\bigl[\sum_i\operatorname{Tr}E_i(A_i-Z)-\sum_j\operatorname{Tr}F_j(B_j-Z)\bigr]$，右边不超过 $2nr$ 乘以各点到 $Z$ 的最大距离，所以最小半径不小于 $1$。再算直径，设 $i\ne j$。$A_i-A_j=(bE_i-gF_j)-(bE_j-gF_i)$，两个括号的值域互相正交；$bE_i-gF_j$ 在 $E_i$ 与 $F_j$ 的值域之和上分解为迹 $b-g>0$、行列式 $-bg(1-s^2)$ 的二阶块，由 $\mu$ 的方程，其绝对值最大的特征值是 $b\mu$；另一个括号同理。所以 $\|A_i-A_j\|_\infty=b\mu$，$B_i-B_j$ 同理。又 $A_i-B_i=(b+g)(E_i+F_i)-2aI$，$A_i-B_j=b(E_i+F_j)+g(F_i+E_j)-2aI$，后一式中两个括号的值域互相正交，且 $g<b$，所以两者的最大特征值都是 $b+g-2a=2-b(1-s)=b\mu$，最小特征值都不小于 $-2a$。不等式 $2a\le b\mu$ 等价于 $1+s\le2\mu$，它成立，因为 $x^2-(1-s)x-s(1-s^2)$ 在 $x=\frac{1+s}2$ 处等于 $\frac{(1+s)(4s^2-s-1)}4<0$。所以直径为 $b\mu$，半径与直径之比不小于 $\frac1{b\mu}=\frac12+\frac{1-s}{2\mu}$。最后，记 $R=\sqrt{1+s^2}$，则 $\frac1{\sqrt n}=\frac sR$，这个比值大于 $1-\frac1{2\sqrt n}$ 等价于 $\mu<(1-s)\big/\bigl(1-\frac sR\bigr)$，代入方程后等价于 $R(1+s+2s^2)>(1+s)(1+2s^2)$。两边平方之差为 $s^2\bigl((1-s)^2-4s^3\bigr)$，它在 $n\ge7$（即 $s\le1/\sqrt6$）时为正，在 $n=5,6$ 时为负，所以 $k=10,12$ 时这组见证不如两组基。$k=8,10,12$ 时 $1-1/\sqrt{2k}$ 是否为精确值仍未确定。这段推导未形式化，不计入 Lean 验证。

有限射影平面给出更大的比值。设 $q\ge3$ 为素数幂，$m=q^2+q+1$，$u=\frac1q$，$\nu$ 为 $\nu^2-(1-u)\nu-u(1-u)=0$ 的正根，则 $J_{2m}(S_\infty)\ge\frac12+\frac{1-u}{2\nu}>1-\frac1{2\sqrt m}$；$q=3$ 时 $\nu=\frac{1+\sqrt3}3$，所以 $J_{26}(S_\infty)\ge\frac{\sqrt3}2$，而 $1-1/\sqrt{52}$ 约为 $0.86132$。为 $q$ 元域 $\mathbb F_q$ 上射影平面的 $m$ 个点各取一个代表向量，取 $\mathbb F_q^*$ 的一个非平凡特征 $\chi$，令 $\chi(0)=0$，$V_{xy}=\frac1q\chi(\langle x,y\rangle)$。$V$ 是酉矩阵：每行恰有 $q^2$ 个非零元；$x\ne x'$ 时，$\langle x,y\rangle$ 与 $\langle x',y\rangle$ 在 $y$ 取遍 $\mathbb F_q^3$ 时取遍 $\mathbb F_q^2$，每对值取 $q$ 次，而 $\sum_c\chi(c)=0$。以 $E_x$、$F_y$ 记到坐标向量与 $V$ 的列的秩一投影，$X_x$ 为 $V_{xy}=0$ 的各 $F_y$ 之和，$Y_y$ 为 $V_{xy}=0$ 的各 $E_x$ 之和，则 $E_xX_x=0$，$F_yY_y=0$。令 $b=\frac2{1-u+\nu}$，$a=b-1$，$g=bu$，取 $2m$ 个点 $A_x=bE_x+gX_x-aI$ 与 $B_y=-(bF_y+gY_y-aI)$，同上得半径不小于 $1$。不同的两点 $x,x'$ 恰有一条公共直线，所以 $A_x-A_{x'}$ 中恰有一个 $F_y$ 相消，记 $\tilde X_x$、$\tilde X_{x'}$ 为余下的秩 $q$ 投影，则 $A_x-A_{x'}=(bE_x-g\tilde X_{x'})-(bE_{x'}-g\tilde X_x)$，两个括号的值域互相正交，且 $E_x\tilde X_{x'}E_x=uE_x$。每个括号除特征值 $-g$ 与 $0$ 外只有一个迹 $b-g$、行列式 $-bg(1-u)$ 的二阶块，所以差的范数为 $b\nu$（$\nu\ge1-u\ge u$，故 $g\le b\nu$）；$B_y-B_{y'}$ 同理。$V_{xy}\ne0$ 时 $A_x-B_y=b(E_x+F_y)+g(X_x+Y_y)-2aI$，两个括号的值域互相正交，最大特征值为 $\max\bigl(b(1+u),\|g(X_x+Y_y)\|_\infty\bigr)-2a$；因为 $2g\le b(1+u)$，它等于 $2-b(1-u)=b\nu$。$V_{xy}=0$ 时 $F_y\le X_x$，$E_x\le Y_y$，$A_x-B_y=(b+g)(E_x+F_y)+g\bigl((X_x-F_y)+(Y_y-E_x)\bigr)-2aI$，因为 $2g\le b+g$，最大特征值同样是 $b+g-2a=b\nu$。两种情形的最小特征值都不小于 $-2a$，而 $2a\le b\nu$ 等价于 $1+u\le2\nu$，由 $\frac{7u^2-2u-1}4<0$ 得到。所以直径为 $b\nu$。与 $1-\frac1{2\sqrt m}$ 比较时，同样的化简得到条件 $(1+u)\sqrt{1+u+u^2}>1+u+2u^2$，两边平方之差为 $u(1-u-u^2-3u^3)$，在 $u\le\frac13$ 时为正。这段推导未形式化，不计入 Lean 验证。

**六点见证在两侧分离时最优（计算机辅助的证明：上文用 $W_{ij}$ 的归约，加上由两个不共用代码的程序以精确算术核对的有限证书）。** 下面的情形包含在六点的精确值中，这里的证书不用 $A_i$ 的字。对任意有限阶、任意长度的 Hermitian 列表，若在某个最优 Hermitian 中心处有一份对偶证书至多三个 $a_i$ 非零、至多三个 $b_j$ 非零，则半径与直径之比不超过 $1-\frac1{\sqrt{12}}$，六点见证取到等号；这里的证书在 $\mathbb Q(\sqrt3)$ 上，$t=2-\frac1{\sqrt3}$。六个 Hermitian 矩阵的对偶证书若没有点两侧同时非零，其余的情形给出更小的界：一侧至多四个点、另一侧至多两个点时，一份有理系数的证书（$t=\frac{141}{100}$）给出比值不超过 $\frac{141}{200}$；一侧只有一个点 $j$ 时，取 $W_{ij}=a_i$（$i\ne j$）得 $t=1$，$d=2$。这段推导未形式化，不计入 Lean 验证。

**四点算子范数常数的两条结构结论（`手工推导`）。** 记 $d^\ast=4/(4-\sqrt2)$，则 $1/d^\ast=1-\frac{\sqrt2}4$。第一条：四个 $2\times2$ Hermitian 矩阵的半径与直径之比不超过 $1-\frac{\sqrt2}4$，上文的见证取到等号。第二条：任意阶的列表，若在某个最优中心处有一份证书至多两个 $a_i$ 非零、至多两个 $b_j$ 非零，则比值也不超过 $1-\frac{\sqrt2}4$。这两条是上述四点上界的特例，这里的证明不用计算机。

先证第一条。沿用上一段的记号：中心为 $0$，半径为 $1$，直径为 $d$，证书为 $a_i,b_i$；设 $d\le d^\ast$，要证 $d\ge d^\ast$。证书中 $a_i$ 或 $b_i$ 非零的点称为活动点。只保留活动点时半径仍为 $1$，所以至多三个活动点时由 $J_3(S_\infty)=3^{-1/2}$ 得 $d\ge\sqrt3>d^\ast$；以下设四点都活动。若某个 $A_i=\pm I$（特别地，若某个 $a_i$ 或 $b_i$ 的秩为 $2$），取另一侧任一非零的 $b_j$ 或 $a_j$ 值域中的单位向量 $x$，得 $|\langle x,(A_i-A_j)x\rangle|=2$，$d=2$；以下设各 $A_i\ne\pm I$，于是各 $a_i,b_i$ 的秩至多为 $1$。写 $A_i=t_i+v_i\,m_i\cdot\sigma$，$m_i$ 为单位向量，$v_i>0$，则 $\|A_i\|=|t_i|+v_i=1$；只有 $a_i\ne0$ 的点有 $t_i\ge0$，只有 $b_i\ne0$ 的点有 $t_i\le0$，两者都非零的点有 $t_i=0$。$a_i$ 的值域是 Bloch 向量 $m_i$ 的方向，$b_i$ 的值域是 $-m_i$ 的方向，所以 $\sum_ia_i=\sum_ib_i$ 的无迹部分给出 $\sum_iW_im_i=0$，其中 $W_i=\operatorname{Tr}a_i+\operatorname{Tr}b_i>0$，$\sum_iW_i=2$。若 $i,j$ 不同为只有 $a$ 的点，也不同为只有 $b$ 的点，则 $t_it_j\le0$，由 $\|A_i-A_j\|=|t_i-t_j|+|v_im_i-v_jm_j|$ 与 $(v_im_i-v_jm_j)\cdot(m_i-m_j)=\frac12(v_i+v_j)|m_i-m_j|^2$ 得 $d\ge|t_i|+|t_j|+\frac12(v_i+v_j)|m_i-m_j|\ge|m_i-m_j|$，于是 $m_i\cdot m_j\ge1-\frac12d^2\ge-\delta$，$\delta=\frac12d^{\ast2}-1<\frac15$。

若没有两者都非零的点：$\sum_ib_i$ 只有一项时它等于 $M$ 且秩为 $1$，每个 $a_i\le M$ 的值域都落在它的值域里，$d=2$；所以恰有两个点只有 $a$（记为 $1,2$）、两个点只有 $b$（记为 $3,4$）。记 $n_1,n_2$ 为 $a_1,a_2$ 值域的 Bloch 向量，$n_3,n_4$ 为 $b_3,b_4$ 值域的 Bloch 向量。$\sum_ia_i=\sum_ib_i$ 说明弦 $n_1n_2$ 与弦 $n_3n_4$ 在内部相交；若四点中有两点重合则两侧值域重合，$d=2$，否则四点共圆且这两条弦是对角线。记 $|n_1-n_2|=2s$、$|n_3-n_4|=2u$、$h=su\le1$、$K=d^\ast/2$。取 $a_2$ 值域中的单位向量 $x$，$\langle x,(A_2-A_1)x\rangle=2v_1s^2\le d\le d^\ast$ 给出 $v_1\le K/s^2$，于是 $t_1,t_2\ge T(s)=\max(0,1-K/s^2)$，同理 $|t_3|,|t_4|\ge T(u)$。由 Ptolemy 定理，两组对边长度之积的和为 $4h$，所以某条边 $n_in_j$（$i\in\{1,2\}$，$j\in\{3,4\}$）满足 $|n_i-n_j|^2\le2h$，两侧值域的重叠 $c=\sqrt{(1+n_i\cdot n_j)/2}\ge\sqrt{1-h/2}$。对这一对向 $n_i+n_j$ 投影，得 $d\ge t_i+|t_j|+(v_i+v_j)c=2c+(t_i+|t_j|)(1-c)\ge2c+(1-c)B(h)$，其中 $B(h)$ 是 $su=h$ 时 $T(s)+T(u)$ 的下确界：固定 $su$ 时 $s^2+u^2$ 在区间端点最大，所以 $h^2\ge K$ 时 $B=2-K-K/h^2$，$K\le h\le\sqrt K$ 时 $B=1-K^2/h^2$，$h\le K$ 时 $B=0$。记 $c(h)=\sqrt{1-h/2}$ 与 $L(h)=2c+(1-c)B(h)$。直接计算得 $L(1)=d^\ast$，而 $L$ 在 $[K,1]$ 上递减：$h\ge\sqrt K$ 时 $L'<0$ 等价于 $4c/(1+c)<1+h^2$（左边不超过 $1.72$，右边不小于 $1.77$），$K\le h\le\sqrt K$ 时等价于 $4cK^2/(1+c)<h^2+K^2$（左边小于 $2K^2$，右边不小于 $2K^2$）；$h\le K$ 时 $L\ge2\sqrt{1-K/2}>1.56>d^\ast$。所以 $d\ge d^\ast$。

若有两者都非零的点：设只有 $a$ 的点有 $g$ 个，只有 $b$ 的点有 $g'$ 个。$g,g'\le1$ 时上面的内积界对每一对成立，记 $Q=\sum_iW_i^2\ge1$，得 $0=|\sum_iW_im_i|^2\ge Q-\delta(4-Q)\ge1-3\delta>0$，矛盾。$g=2$ 时（$g'=2$ 对称），记 $A=W_1+W_2\le1$、$B=W_3+W_4\ge1$，除 $(1,2)$ 外每一对都满足内积界，得 $0=|\sum_iW_im_i|^2\ge|W_3m_3+W_4m_4|^2-2\delta AB\ge\frac12B^2(1-\delta)-2\delta AB\ge\frac12B(1-5\delta)>0$，矛盾。$g=3$ 或 $g'=3$ 时 $\sum_ib_i$ 或 $\sum_ia_i$ 只有一项，$d=2$。第一条证毕。

再证第二条。若 $\sum_jb_j$ 只有一项 $b_j=M$，则非零的 $a_i$ 满足 $a_i\le M$，其值域落在 $b_j$ 的值域里，而 $a_j$ 与 $b_j$ 的值域正交，故 $i\ne j$ 且 $d=2$。设 $a_1+a_2=b_3+b_4=M$（两侧下标可以重合）。在 $M$ 的值域上令 $E=M^{-1/2}a_1M^{-1/2}$、$F=M^{-1/2}b_3M^{-1/2}$，则 $0\le E,F\le I$。先后对 $F$ 与 $E$ 作 Naimark 扩张，得到一个等距 $V$ 与有限维空间上的两个投影 $E',F'$，使 $E=V^*E'V$、$F=V^*F'V$。令 $\Psi=M^{1/2}V^*$，则 $a_1=\Psi E'\Psi^*$、$a_2=\Psi(I-E')\Psi^*$、$b_3=\Psi F'\Psi^*$、$b_4=\Psi(I-F')\Psi^*$。两个投影把空间分解为维数至多为 $2$ 的公共不变块；取块投影 $z$ 使 $\Psi z\ne0$，令 $a_1^z=\Psi E'z\Psi^*$，其余三个同样定义，则 $0\le a_i^z\le a_i$，$0\le b_j^z\le b_j$，$A_ia_i^z=a_i^z$，$A_jb_j^z=-b_j^z$，且 $a_1^z+a_2^z=b_3^z+b_4^z=\Psi z\Psi^*$，秩至多为 $2$。把各 $A_i$ 压缩到 $\Psi z\Psi^*$ 的值域：范数不超过 $1$，两两之差的范数不超过 $d$，而 $(a^z,b^z)$ 仍是证书，迫使压缩后列表的半径为 $1$。这是至多四个阶至多为 $2$ 的 Hermitian 矩阵，由第一条得 $d\ge d^\ast$。这段推导未形式化，不计入 Lean 验证。

**有限指数的两条上界与指数趋于无穷时的极限（`手工推导`）。** 对每个实数 $p\ge2$ 与每个 $k\ge2$ 有 $J_k(S_p)^2\le(k-1)/(k+1)$，又有 $J_k(S_p)\le\bigl(\frac{k(k-1)}2\bigr)^{1/p}J_k(S_\infty)$。因此对每个 $k$，$p\to\infty$ 时 $J_k(S_p)\to J_k(S_\infty)$。这段推导未形式化，不计入 Lean 验证。

第一条由展开平方得到。设各点为有限阶复矩阵，$Z$ 为最优中心，$A_i=X_i-Z$，最小半径为 $\rho>0$，直径为 $d$。平衡条件给出支撑在活跃点上的权重 $m_i\ge0$，$\sum_im_i=1$，$\sum_im_iA_i|A_i|^{p-2}=0$（$p=2$ 时约定 $|A_i|^0=I$）。令 $s_i=\rho^{2-p}m_i|A_i|^{p-2}$，并令 $r'$ 为 $p/2$ 的共轭指数，则 $\|s_i\|_{r'}=m_i$，$\operatorname{Tr}s_i|A_i|^2=m_i\rho^2$，$\sum_iA_is_i=0$。Hölder 不等式给出 $\sum_{i\ne j}\operatorname{Tr}s_i|A_i-A_j|^2\le(k-1)d^2$，左边等于 $(k-1)\rho^2+2\rho^2+\sum_j\operatorname{Tr}\bigl(\sum_is_i-s_j\bigr)|A_j|^2$，最后一项非负，所以 $(k+1)\rho^2\le(k-1)d^2$。固定 $k$ 时，前面的上界 $\bigl(\frac{k-1}{2(k+p-2)}\bigr)^{1/p}$ 在 $p\to\infty$ 时趋于 $1$，所以 $p$ 充分大时这里的界更小；$k=4$ 时从 $p=7.5$ 起就更小。

第二条先把算子范数的常数写成一个对偶问题。记 $J=J_k(S_\infty)$，设 $E_1,\ldots,E_k\ge0$ 且 $\sum_iE_i=I$。则存在 $P_{ij}\ge0$（$i<j$），使 $\sum_{i<j}P_{ij}\le J^2I$，并且对任意向量 $h_1,\ldots,h_k$ 与 $u=\sum_iE_ih_i$ 有 $\sum_i\langle h_i-u,E_i(h_i-u)\rangle\le\sum_{i<j}\langle h_i-h_j,P_{ij}(h_i-h_j)\rangle$。为证明这一点，取正定的 $R$，$\operatorname{Tr}R=1$，令 $s_i=R^{1/2}E_iR^{1/2}$。各点两两距离不超过 $1$ 时，由 $J$ 的定义有 $\inf_Z\sum_i\operatorname{Tr}s_i|X_i-Z|^2\le J^2$。左边在 $Z=(\sum_iX_is_i)R^{-1}$ 处取到，它是分块 Gram 矩阵 $G=(X_i^*X_j)$ 的线性函数；$G$ 可以是任意半正定分块矩阵，约束为 $G_{ii}+G_{jj}-G_{ij}-G_{ji}\le I$，且 $G=\frac14I$ 严格满足约束。半定规划的强对偶给出 $S_{ij}\ge0$，$\sum_{i<j}\operatorname{Tr}S_{ij}\le J^2$，而 $P_{ij}=R^{-1/2}S_{ij}R^{-1/2}$ 满足所要的向量不等式，且 $\operatorname{Tr}\bigl(R\sum_{i<j}P_{ij}\bigr)\le J^2$。满足向量不等式的全体 $(P_{ij})$ 是与 $R$ 无关的闭凸集，$\operatorname{Tr}\bigl(R\sum_{i<j}P_{ij}\bigr)$ 在其上的下确界关于 $R$ 是凹函数，所以这个界对奇异的 $R$ 也成立；Sion 极小极大定理给出一组对所有 $R$ 同时适用的 $P_{ij}$，即 $\sum_{i<j}P_{ij}\le J^2I$。

现在设 $p\ge2$ 有限，各点两两的 $S_p$ 距离不超过 $d$，$r'$ 同上。对偶公式把 $\max_i\|X_i-Z\|_p^2$ 写成 $\sum_i\operatorname{Tr}s_i|X_i-Z|^2$ 在 $s_i\ge0$、$\sum_i\|s_i\|_{r'}\le1$ 上的最大值；由 Sion 定理，只需对每个固定的 $s$ 找一个中心。令 $R=\sum_is_i$，在 $R$ 的值域上取 $E_i=R^{-1/2}s_iR^{-1/2}$ 与 $Z=(\sum_iX_is_i)R^{-1}$，在其正交补上取 $Z=0$。把向量不等式用于 $X_iR^{1/2}$ 的各行，得 $\sum_i\operatorname{Tr}s_i|X_i-Z|^2\le d^2\sum_{i<j}\|T_{ij}\|_{r'}$，其中 $T_{ij}=R^{1/2}P_{ij}R^{1/2}$，$\sum_{i<j}T_{ij}\le J^2R$，$\|R\|_{r'}\le1$。$p>2$ 时 $\sum_{i<j}\operatorname{Tr}T_{ij}^{r'}\le\operatorname{Tr}\bigl(\sum_{i<j}T_{ij}\bigr)^{r'}\le J^{2r'}$，对 $\frac{k(k-1)}2$ 项用 Hölder 不等式得 $\sum_{i<j}\|T_{ij}\|_{r'}\le\bigl(\frac{k(k-1)}2\bigr)^{2/p}J^2$；$p=2$ 时由 $\|T_{ij}\|_\infty\le J^2$ 直接得到。有限秩逼近把两条界带到 $S_p$。反过来，对固定的一组 $n$ 阶矩阵有 $\|Y\|_\infty\le\|Y\|_p\le n^{1/p}\|Y\|_\infty$，所以 $\liminf_{p\to\infty}J_k(S_p)$ 不小于它在算子范数下的半径与直径之比，从而不小于 $J_k(S_\infty)$。这就得到极限。

::: {.problem #prob-appe-lp-jung-schatten title="精确 Schatten 半径与一般指数下的分离"}
冻结界及其在环境空间中的推论给出 $k\ge2$ 时 $J_k(L_3)^3=(k-1)/(2(k+2))$，以及 $J_4(L_4)^4=3/20$、$J_5(L_4)^4=2/11$ 和 $J_4(L_6)^6\le3/64$。E.8.1.20.3 末尾的手工推导对每个实数 $p\ge2$ 与每个 $k\ge2$ 给出 $J_k(L_p)^p=(k-1)/(2(k-2+2^{p-1}))$。矩阵空间一侧，冻结界给出 $J_4(S_4)^4\ge9/56>85153/532832>3/20$ 与 $J_4(S_6)^6\ge27/416>3/64$。E.8.1.20.5 末尾与子页 [E.8.1.20.6](appendix-e-s08-s01-s20-s01-three-sites-and-in-triangle-centres.md) 的手工推导共给出十四条结论，其中最后四条在子页上，其中两条另用一条未在本书形式化的文献结果。对每个 $k\ge2$ 与每个满足 $2\le p\le3$ 的实数 $p$，$J_k(S_p)=J_k(L_p)$。对每个实数 $p\ge2$ 与每个 $k\ge2$，$J_k(S_p)^p\le(k-1)/(2(k+p-2))$，所以 $\sup_kJ_k(S_p)=\sup_kJ_k(L_p)=2^{-1/p}$。对每个 $k\ge4$，$J_k(S_p)>J_k(L_p)$ 在每个实数 $p>3$ 处成立，所以 $k\ge4$ 时两个常数相等当且仅当 $p\le3$。三点时 $J_3(S_p)\ge3^{-1/2}>J_3(L_p)$ 在每个实数 $p>4$ 处成立。$k\ge2$ 时 $J_k(S_4)^4\le k(k-1)/(2(k+2)^2)$ 与 $J_k(S_4)^4\le7(k-1)^2/(2(7k^2+26k-28))$，后者在 $k\ge5$ 时更小；又 $J_5(S_4)^4\ge8/41$，$J_6(S_4)^4\ge25/112$；计算机辅助的证明给出 $J_5(S_4)^4\le10/51$，$J_6(S_4)^4\le50/223$，以及 $5\le k\le20$ 时 $J_k(S_4)^4<(k-1)/(2(k+5))$。三点时 $J_3(S_4)=J_3(L_4)$。四点时 $J_4(S_4)^4=9/56$。因此在指数四下，矩阵常数大于实空间常数当且仅当 $k\ge4$。算子范数下，对每个 $k\ge2$ 有 $J_k(S_\infty)\le\frac18\bigl(\sqrt{k^2+12k-12}-k+2\bigr)$，$k$ 为偶数时 $J_k(S_\infty)\ge1-1/\sqrt{2k}$，并且每个偶数 $k\ge14$ 时不等式严格成立，所以 $\sup_kJ_k(S_\infty)=1$；计算机辅助的证明给出 $J_4(S_\infty)=1-\frac{\sqrt2}4$、$J_6(S_\infty)=1-\frac1{\sqrt{12}}$、$0.6750236<J_5(S_\infty)<0.6771$ 与 $\frac34\le J_8(S_\infty)<0.7507$，并且八个 Hermitian 矩阵的比值若大于 $\frac34$，则它在每个最优 Hermitian 中心处的每份对偶证书都有某个点的 $a_i$ 与 $b_i$ 同时非零。对每个实数 $p\ge2$ 与每个 $k\ge2$，$J_k(S_p)^2\le(k-1)/(k+1)$，$J_k(S_p)\le(k(k-1)/2)^{1/p}J_k(S_\infty)$，所以 $p\to\infty$ 时 $J_k(S_p)\to J_k(S_\infty)$。三点时 $J_3(S_p)=J_3(L_p)$ 对 $3<p<4$ 也成立，所以三点时两个常数相等当且仅当 $p\le4$。对每个实数 $p\ge4$，$3^{-p/2}\le J_3(S_p)^p\le(1+2^{p-1})/3^p$，其中只有上界用到文献结果，两端只在 $p=4$ 时相等。不用文献结果另有 $J_3(S_p)^p\le\frac73\,3^{-p/2}$（$p\ge4$，$p\ge11$ 起更小），且 $J_3(S_\infty)=3^{-1/2}$，所以 $p\to\infty$ 时 $J_3(S_p)\to3^{-1/2}$；而 $p=6,8,\dots,16$ 与 $p=18,20,24,32,40,64$ 时 $J_3(S_p)>3^{-1/2}$（精确整数证书，`NUM`）；$p=6$ 时 $0.577376\le J_3(S_6)\le0.577888$（`手工推导`，证书核验为 `NUM`）。求 $J_4(S_6)$ 的精确值、$J_k(S_4)$ 在 $k\ge5$ 时的精确值、$J_k(S_\infty)$ 在 $k=5$ 与 $k\ge7$ 时的精确值（包括 $k=8,10,12$ 时它是否等于 $1-1/\sqrt{2k}$），以及 $J_3(S_p)$ 在有限 $p>4$ 时的精确值（它在 $p=6$ 处不是 $3^{-1/2}$）。
:::
