# E.8.1.20 实空间的最优 Jung 界与 Schatten 分离 {#sec-appe-lp-jung-schatten}

给定有限点云的直径，包住它的球需要多大？前一节用最远点处的符号来约束实 $\ell_1$ 空间中的包围半径。在光滑的坐标范数中，相应的导数平衡给出任意列表长度的最优三次界，以及四点与五点的最优四次界。一段手工推导把精确常数推广到一切不小于二的实指数与任意列表长度。到了矩阵空间，答案发生变化。四个复矩阵在指数四和六时所需的相对半径都可以严格更大。按手工推导，对二到三之间的每个指数与任意列表长度，矩阵空间的值都与实空间相同；列表长度至少为四时，它在每个大于三的指数下都严格更大，所以这时两者相等当且仅当指数不超过三；三点时，它在每个大于四的指数下都严格更大；在三到四之间的指数下，借助一条文献结果，它与实空间的值相同，所以三点时两者相等当且仅当指数不超过四。对每个不小于二的指数，矩阵空间的值有一个上界，它随列表变长趋于实空间的值的极限，所以列表长度不加限制时两个空间的常数相同。指数四时，它对任意列表长度有一个显式上界，三点时与实空间的值相同，四点时四次幂恰为 $9/56$。[实 $\ell_1$ 的 Jung 常数](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-exact-cube-gap)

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

**矩阵一侧四次常数的上界（`手工推导`）。** 对每个 $k\ge2$ 有 $J_k(S_4)^4\le\frac{k(k-1)}{2(k+2)^2}$。$k=2$ 时这就是精确值 $1/16$。后面两段推导给出 $k=3$ 与 $k=4$ 时的精确值，它们都小于这个上界。这段推导未形式化，不计入 Lean 验证。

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

**指数三到四之间的三点情形（`手工推导`，矩阵一侧另用一条文献结果）。** 设实数 $p$ 满足 $3\le p\le4$，$x_1,x_2,x_3$ 是正测度 $m$ 上实空间 $L_p(m)$ 中的三个函数，$\Delta_p=\max_{i,j}\|x_i-x_j\|_p^p$。则以 $x_1,x_2,x_3$ 为顶点的三角形内有一点 $z$，使

$$
\max_i\|x_i-z\|_p^p\le\frac{\Delta_p}{1+2^{p-1}} .
$$

结合本段末尾引用的嵌入定理，$3<p<4$ 时 $J_3(S_p)=J_3(L_p)$。于是三点时，两个常数在 $2\le p\le4$ 时相等，在 $p>4$ 时矩阵常数严格更大。这段推导未形式化，不计入 Lean 验证。

本段的记号只在本段使用。记 $q=p-1\in[2,3]$ 与 $h=2^q-2$，于是 $2^q=h+2$、$1+2^{p-1}=h+3$；再记 $D=\Delta_p^{1/p}$ 与 $\rho=(h+3)^{-1/p}$。要证的是三角形内有 $z$ 使 $\max_i\|x_i-z\|_p\le\rho D$。先注意 $\rho\ge3^{-1/2}$：它等价于 $3^{-q}+2(2/3)^q+(4/3)^q\le3$，左边是 $q$ 的凸函数，在 $q=2$ 处为 $25/9$，在 $q=3$ 处为 $3$。

第一步化为加权和。记三角形为 $\mathcal T$。只需证明：对任意满足 $\mu_i\ge0$、$\sum_i\mu_i=1$ 的权重，存在 $z\in\mathcal T$ 使 $\sum_i\mu_i\|x_i-z\|_p\le\rho D$。事实上，令 $\mathcal C$ 为这样的三元组 $(v_1,v_2,v_3)$ 的集合：存在 $z\in\mathcal T$，使 $\|x_i-z\|_p\le v_i$ 对每个 $i$ 成立。范数是凸函数，$\mathcal T$ 是紧集，所以 $\mathcal C$ 是闭凸集，并且把其中一点的任一坐标增大后仍在 $\mathcal C$ 内。设 $R_*$ 为 $\max_i\|x_i-z\|_p$ 在 $\mathcal T$ 上的最小值。若 $R_*>\rho D$，取 $R'$ 满足 $\rho D<R'<R_*$，则 $\mathcal C$ 与凸集 $\{v:v_i\le R'\text{ 对每个 }i\}$ 不相交。分离这两个凸集的线性泛函可写成 $\sum_i\mu_iv_i$，其中 $\mu_i\ge0$（因为 $\mathcal C$ 中的坐标可以任意增大），并可规范为 $\sum_i\mu_i=1$。它在第二个凸集上的上确界是 $R'$，所以对每个 $z\in\mathcal T$ 有 $\sum_i\mu_i\|x_i-z\|_p\ge R'>\rho D$，与所设矛盾。

第二步是一个逐点不等式。记 $\theta=q-1\in[1,2]$。对 $x>0$ 记 $\varphi(x)=(1+x)^q+(1-x)^q-2$（$x\le1$ 时）与 $\varphi(x)=(1+x)^q-(x-1)^q-2$（$x\ge1$ 时）。由 $t\mapsto t^q$ 的严格凸性，$\varphi$ 在 $(0,1]$ 上为正；它的导数是 $q\lambda$，其中 $\lambda(x)=(1+x)^\theta-|1-x|^\theta>0$，所以 $\varphi$ 递增。我们证明 $x\varphi'(x)/\varphi(x)$ 关于 $x$ 不增。对 $j\ge1$，二项式系数 $\binom{\theta}{2j+1}$ 的分子 $\theta(\theta-1)(\theta-2)\cdots(\theta-2j)$ 中，前两个因子非负，其余 $2j-1$ 个因子非正，所以 $\gamma_j=-\binom{\theta}{2j+1}\ge0$。于是 $0<x<1$ 时 $\lambda(x)=2x\bigl[\theta-\sum_j\gamma_jx^{2j}\bigr]$，$x>1$ 时 $\lambda(x)=2x^{\theta-1}\bigl[\theta-\sum_j\gamma_jx^{-2j}\bigr]$，两个方括号都为正。记 $\upsilon(x)=x\lambda'(x)/\lambda(x)$，则

$$
\upsilon(x)=1-\frac{2\sum_jj\,\gamma_jx^{2j}}{\theta-\sum_j\gamma_jx^{2j}}\quad(0<x<1),\qquad
\upsilon(x)=\theta-1+\frac{2\sum_jj\,\gamma_jx^{-2j}}{\theta-\sum_j\gamma_jx^{-2j}}\quad(x>1).
$$

两段各自不增。$\theta>1$ 时 $\lambda$ 连续可微，$\theta=1$ 时 $\upsilon$ 在 $x=1$ 处从 $1$ 降到 $0$，所以 $\upsilon$ 在 $(0,\infty)$ 上不增。因为 $x\to0$ 时 $\varphi(x)\to0$，有 $x\lambda(x)=\int_0^x(1+\upsilon(w))\lambda(w)\,dw\ge(1+\upsilon(x))\varphi(x)/q$，即 $x\varphi'/\varphi\ge1+\upsilon$；而 $x\varphi'/\varphi$ 的导数等于 $(q\lambda/\varphi)\bigl[1+\upsilon-x\varphi'/\varphi\bigr]\le0$。

固定 $0<\beta<1$，令 $Y=\varphi(1)/\varphi(1/\beta)$，于是 $0<Y<1$。对实数 $t$ 记

$$
G(t)=Y\bigl(|1+t|^p+|1-t|^p\bigr)+2(1-Y)|t|^p-|\beta+t|^p-|\beta-t|^p .
$$

则 $G(t)\ge G(\beta)$ 对每个实数 $t$ 成立。$G$ 是偶函数。记 $f(x)=x|x|^{q-1}$，则对 $t>0$ 与 $\sigma>0$ 有 $f(t+\sigma)+f(t-\sigma)-2f(t)=t^q\varphi(\sigma/t)$，所以 $t>0$ 时

$$
G'(t)=p\,t^q\,\varphi(1/t)\Bigl[Y-\frac{\varphi(\beta/t)}{\varphi(1/t)}\Bigr].
$$

刚才证明的单调性说明 $\log\varphi(e^y)$ 是 $y$ 的凹函数，所以比值 $\varphi(\beta/t)/\varphi(1/t)$ 关于 $t$ 不增，而它在 $t=\beta$ 处等于 $Y$。因此 $G$ 在 $(0,\beta]$ 上不增，在 $[\beta,\infty)$ 上不减。

现在设 $i,j,k$ 是三个指标，对实数 $x_1,x_2,x_3$ 取 $z=\frac{1-\beta}2(x_i+x_j)+\beta x_k$，并记 $b=G(\beta)/(1-\beta)^p$。令 $\sigma=\frac12(x_i+x_j)-x_k$ 与 $t'=\frac12(x_i-x_j)$，则 $x_i-x_k=\sigma+t'$、$x_j-x_k=\sigma-t'$、$x_i-x_j=2t'$、$x_i-z=\beta\sigma+t'$、$x_j-z=\beta\sigma-t'$、$x_k-z=-(1-\beta)\sigma$。$\sigma\ne0$ 时对 $t=t'/\sigma$ 用 $G(t)\ge G(\beta)$ 并乘以 $|\sigma|^p$；$\sigma=0$ 时下式两边都等于 $2|t'|^p$。于是

$$
Y\bigl(|x_i-x_k|^p+|x_j-x_k|^p\bigr)+(1-Y)\,2^{1-p}|x_i-x_j|^p\ge|x_i-z|^p+|x_j-z|^p+b\,|x_k-z|^p .
$$

对函数逐点使用并积分，得 $\|x_i-z\|_p^p+\|x_j-z\|_p^p+b\,\|x_k-z\|_p^p\le\bigl[2Y+(1-Y)2^{1-p}\bigr]D^p$。

第三步写出闭式。取 $\beta=r/(2+r)$，$r>0$，并记 $\psi(u)=(1+u)^q-u^q$ 与

$$
E(r)=(h+2)\,\psi(1/r)-2,\qquad B(r)=(h-r)(1+r)^q+r^{q+1}+(h+1)r+h .
$$

则 $\varphi(1)=h$，$\varphi(1/\beta)=\varphi(1+2/r)=E(r)$，所以 $Y=h/E$。再把它代入 $(2+r)^pG(\beta)=Y\bigl[2^p(1+r)^p+2^p-2r^p\bigr]-(2^p-2)r^p$ 并整理，得 $b=B/E$。记 $a=(2h+3)/(h+2)$ 与

$$
M=2+\frac BE,\qquad U=3+a\Bigl(\frac{h(h+3)}E-1\Bigr),
$$

则 $(h+3)\bigl[2Y+(1-Y)2^{1-p}\bigr]=U$，第二步的结论成为 $\|x_i-z\|_p^p+\|x_j-z\|_p^p+b\,\|x_k-z\|_p^p\le U D^p/(h+3)$。

第四步用 Hölder 不等式。设权重为 $\mu_k=b/M$、$\mu_i=(1+d)/M$、$\mu_j=(1-d)/M$，其中 $0\le d<1$。记 $p'=1+1/q$ 与 $\varkappa(d)=\frac12\bigl[(1+d)^{p'}+(1-d)^{p'}\bigr]$。把 $\mu_l\|x_l-z\|_p$ 写成 $\mu_lc_l^{-1/p}\cdot c_l^{1/p}\|x_l-z\|_p$，其中 $c_i=c_j=1$、$c_k=b$（第六步开头证明 $B>0$ 与 $E>0$，所以 $b=B/E>0$），由 Hölder 不等式，

$$
\Bigl(\sum_l\mu_l\|x_l-z\|_p\Bigr)^p\le\Bigl(\mu_i^{p'}+\mu_j^{p'}+\mu_k^{p'}b^{-1/q}\Bigr)^q\,\frac{U D^p}{h+3}=\Bigl[1+\frac2M\bigl(\varkappa(d)-1\bigr)\Bigr]^q\,\frac UM\cdot\frac{D^p}{h+3}.
$$

所以只要方括号的 $q$ 次幂不超过 $M/U$，就有 $\sum_l\mu_l\|x_l-z\|_p\le\rho D$。

第五步选取中心。给定权重 $\mu$。若某个 $\mu_k\ge1-\rho$，取 $z=x_k$，则 $\sum_l\mu_l\|x_l-x_k\|_p\le(1-\mu_k)D\le\rho D$。否则每个 $\mu_l$ 都在 $(2\rho-1,1-\rho)$ 内。取 $k$ 使 $|\mu_k-\frac13|$ 最大，并记 $d=|\mu_i-\mu_j|/(\mu_i+\mu_j)$。另外两个偏差 $\mu_i-\frac13$ 与 $\mu_j-\frac13$ 之和为 $-(\mu_k-\frac13)$，绝对值都不超过 $|\mu_k-\frac13|$，所以两者不异号，差的绝对值不超过 $|\mu_k-\frac13|$。第六步开头会看到 $M(r)$ 关于 $r$ 连续递增，$r\to0$ 时趋于 $2$，且 $M(1)=3$、$M(4/3)\ge\frac72$。由 $\rho\ge3^{-1/2}$，数 $2/(1-\mu_k)$ 落在 $\bigl(\frac1{1-\rho},\frac2\rho\bigr)\subset\bigl[\frac{3+\sqrt3}2,2\sqrt3\bigr]$ 内，所以有 $r\in(0,\frac43)$ 使 $M(r)=2/(1-\mu_k)$。这时 $\mu_k=b/M$、$\mu_i+\mu_j=2/M$，权重正是第四步的形式，并且 $d\le\frac M2\cdot\frac{2|M-3|}{3M}=|M-3|/3$。因为 $\varkappa$ 在 $[0,1)$ 上递增，全部归结为：对 $q\in[2,3]$ 与满足 $\frac{3+\sqrt3}2\le M(r)\le2\sqrt3$ 的 $r>0$，

$$
\Bigl[1+\frac2M\Bigl(\varkappa\bigl(\tfrac{|M-3|}3\bigr)-1\Bigr)\Bigr]^q\le\frac MU .
$$

第六步证明这个不等式。记 $g=qh/2$、$\alpha=(h+1)/(h+2)=1-2^{-q}\in[\frac34,\frac78]$（于是 $a=1+\alpha$）、$\epsilon=q-2\in[0,1]$、$\tau=1.05\,(q+1)/(9q)\le0.175$，以及 $S=B-h(h+3)$、$V=h(h+3)-E$。那么

$$
M-3=\frac{S+V}E,\qquad M-U=\frac{S-\alpha V}E .
$$

先列出所需的事实。其一，$h\ge q$：$2^q-2-q$ 在 $q=2$ 处为零且导数为正。其二，直接计算得 $B(1)=E(1)=h(h+3)$、$B'(1)=g(h+1)$、$B'(0)=(q+1)h$，以及 $B''(r)=q(1+r)^{q-2}\bigl[h(q-1)-2-(q+1)r\bigr]+q(q+1)r^{q-1}$。由中值定理 $(1+r)^\epsilon-r^\epsilon\le\epsilon r^{\epsilon-1}$，所以 $r^{q-1}\ge(r-\epsilon)(1+r)^\epsilon$，从而 $B''(r)\ge q(q-1)(h-q)(1+r)^{q-2}\ge0$。又 $B(0)=2h>0$，因此 $B$ 是凸的、递增的正函数。其三，$\psi'>0$、$\psi''=q(q-1)\bigl[(1+u)^{q-2}-u^{q-2}\bigr]\ge0$、$\psi'''=q(q-1)(q-2)\bigl[(1+u)^{q-3}-u^{q-3}\bigr]\le0$，且 $\psi(0)=1$、$\psi(1)=h+1$、$\psi'(1)=g$、$\psi''(1)=q(q-1)(h-2)/4$。因此 $E$ 关于 $r$ 递减且 $E>h$，$M$ 关于 $r$ 连续递增，$r\to0$ 时 $B\to2h$、$E\to\infty$、$M\to2$，而 $M(1)=3$。其四，$M(4/3)\ge\frac72$：由切线，$B(4/3)\ge h(h+3)+g(h+1)/3\ge h(4h+10)/3$；由 $\psi$ 的凸性，$\psi(3/4)\le\frac14\psi(0)+\frac34\psi(1)=(3h+4)/4$，所以 $E(4/3)\le h(3h+10)/4$；于是 $B/E\ge\frac43(4h+10)/(3h+10)$，右边关于 $h$ 递增，在 $h=2$ 处等于 $\frac32$。特别地，$M(r)\le2\sqrt3$ 时 $r<\frac43$。其五，$\psi''(1)/(2\psi'(1))=(q-1)(h-2)/(4h)\ge\epsilon/3$：交叉相乘后它是 $2^q(5-q)\ge4(q+1)$；函数 $q\ln2+\ln(5-q)-\ln(q+1)-\ln4$ 在 $q=2$ 与 $q=3$ 处为零，二阶导数 $(q+1)^{-2}-(5-q)^{-2}\le0$，所以它在 $[2,3]$ 上非负。

记 $t=r-1$ 与 $\delta=t/r=1-1/r$；$r\le1$ 时令 $K=0$，$r\ge1$ 时令 $K=\epsilon/3$。由 $B$ 的凸性，$S\ge S_0=g(h+1)\,t$。又 $V=(h+2)\bigl[\psi(1)-\psi(1/r)\bigr]$：$r\le1$ 时由 $\psi$ 的凸性，$r\ge1$ 时由 $\psi'''\le0$（在 $[1/r,1]$ 上 $\psi''\ge\psi''(1)$）与事实五，都有 $V\le V_0=g(h+2)(\delta-K\delta^2)$。由 $\alpha(h+2)=h+1$ 与 $t-\delta=t^2/r$，

$$
\begin{aligned}
S_0-\alpha V_0&=g(h+1)\frac{t^2}r\Bigl(1+\frac Kr\Bigr)\ge0,\\
S_0+V_0&=g\,t\Bigl[(h+1)+\frac{h+2}r(1-K\delta)\Bigr],\\
h(h+3)-V_0&=g\Bigl[\frac{2(h+3)}q-(h+2)(\delta-K\delta^2)\Bigr].
\end{aligned}
$$

令 $\Gamma(\varsigma,v)=\bigl(h(h+3)-v\bigr)(\varsigma-\alpha v)-\tau(\varsigma+v)^2$，则 $\Gamma(S,V)=E^2\bigl[(M-U)-\tau(M-3)^2\bigr]$。我们证明：在 $M(r)\le2\sqrt3$ 的条件下 $\Gamma(S,V)\ge\Gamma(S_0,V)\ge\Gamma(S_0,V_0)\ge0$。对 $\varsigma\in[S_0,S]$，$\partial\Gamma/\partial\varsigma$ 在 $(\varsigma,V)$ 处等于 $E-2\tau(\varsigma+V)\ge E\bigl(1-2\tau\max(M-3,0)\bigr)>0$，因为 $2\tau(M-3)\le0.35\cdot0.47$。这给出第一个不等号。对 $v\in[V,V_0]$，$-\partial\Gamma/\partial v$ 在 $(S_0,v)$ 处等于 $(S_0-\alpha v)+\alpha\bigl(h(h+3)-v\bigr)+2\tau(S_0+v)$，其中第一项不小于 $S_0-\alpha V_0\ge0$。$r\ge1$ 时 $S_0\ge0$、$v\ge V\ge0$，并且 $v\le V_0<g(h+2)/4<h(h+3)$（因为 $\delta<\frac14$ 而 $h(h+3)=2g(h+3)/q\ge\frac23g(h+3)$），三项都非负。$r\le1$ 时 $v\le V_0\le0$ 且 $|S_0|=\alpha r|V_0|\le\alpha|v|$，所以后两项之和不小于 $\alpha h(h+3)+|v|\bigl[\alpha-2\tau(1+\alpha)\bigr]\ge0$，因为 $\alpha(1-2\tau)\ge0.75\cdot0.65>0.35\ge2\tau$。这给出第二个不等号。

剩下证明 $\Gamma(S_0,V_0)\ge0$。$t=0$ 时它为零；$t\ne0$ 时除以 $g^2t^2$。先看 $r\le1$，这时 $K=0$。乘以 $r^2$ 后，要证的是 $(h+1)\bigl[\frac{2(h+3)}q\,r+(h+2)(1-r)\bigr]-\tau\bigl[(h+1)r+(h+2)\bigr]^2\ge0$。左边是 $r$ 的凹函数，所以只需看 $r=0$ 与 $r=1$。在 $r=0$ 处它等于 $(h+2)^2(\alpha-\tau)>0$。在 $r=1$ 处，除以 $(h+2)^2$ 并乘以 $9q$ 后它是 $18\alpha(2-\alpha)-1.05\,(q+1)(1+\alpha)^2$；这里 $\alpha(2-\alpha)=1-4^{-q}\ge\frac{15}{16}$，所以它不小于 $16.875-1.05\cdot4\cdot(15/8)^2>2$。

再看 $1\le r<\frac43$。记 $u=1/r\in(\frac34,1]$，于是 $\delta=1-u$、$K=\epsilon/3\le\frac13$。除以 $(h+2)^2$ 后，要证的是 $\mathcal N(u)\ge\tau\,\mathcal D(u)^2$，其中

$$
\mathcal N(u)=\alpha\,u(1+Ku)\Bigl[\frac{2(2-\alpha)}q-\delta+K\delta^2\Bigr],\qquad
\mathcal D(u)=\alpha+u(1-K\delta).
$$

在 $[\frac34,1]$ 上 $\mathcal N/\mathcal D^2$ 关于 $u$ 递增。方括号不超过 $2(2-\alpha)/q\le\frac54$，不小于 $\frac23-\frac14$，对 $u$ 的导数是 $1-2K\delta\ge1-K/2$，所以 $\mathcal N'/\mathcal N\ge1+\frac K{1+K}+\frac45\bigl(1-\frac K2\bigr)\ge\frac95+\frac7{20}K$。另一方面 $0<\mathcal D'=1-K+2Ku\le1+K$，且 $\mathcal D\ge\mathcal D(\frac34)\ge\frac34+\frac34\cdot\frac{11}{12}=\frac{23}{16}$，所以 $2\mathcal D'/\mathcal D\le\frac{32}{23}(1+K)$。两者之差不小于 $\frac{47}{115}-\frac{479}{460}K$，在 $K\le\frac13$ 时为正。因此只需看 $u=\frac34$，这时

$$
\frac{\mathcal N}{\mathcal D^2}=\frac{\alpha}{\bigl(\alpha+\frac34(1-\frac\epsilon{12})\bigr)^2}\cdot\frac34\Bigl(1+\frac\epsilon4\Bigr)\Bigl[\frac{2(2-\alpha)}q-\frac14+\frac\epsilon{48}\Bigr].
$$

由 $2^q$ 的凸性，$2^q\le4(1+\epsilon)$，即 $\alpha\le\alpha_1=(3+4\epsilon)/(4(1+\epsilon))$。第一个因子在 $\alpha\ge\frac34(1-\frac\epsilon{12})$ 时关于 $\alpha$ 递减，方括号也关于 $\alpha$ 递减，所以把 $\alpha$ 换成 $\alpha_1$ 只会使右边变小。代入 $\alpha_1$ 与 $q=2+\epsilon$，有 $\mathcal D=(24+27\epsilon-\epsilon^2)/(16(1+\epsilon))$，方括号为 $(96+62\epsilon-9\epsilon^2+\epsilon^3)/(48(1+\epsilon)(2+\epsilon))$，$\tau=1.05\,(3+\epsilon)/(9(2+\epsilon))$。乘以 $9216(1+\epsilon)^2(2+\epsilon)$ 后，$\mathcal N\ge\tau\mathcal D^2$ 成为

$$
9(3+4\epsilon)(4+\epsilon)(96+62\epsilon-9\epsilon^2+\epsilon^3)\ge4.2\,(3+\epsilon)(24+27\epsilon-\epsilon^2)^2 ,
$$

左边减右边等于 $3110.4+4363.2\,\epsilon-937.8\,\epsilon^2-1378.8\,\epsilon^3+61.2\,\epsilon^4+31.8\,\epsilon^5$，在 $0\le\epsilon\le1$ 时不小于 $3110.4+(4363.2-2316.6)\epsilon>0$。

这样，在 $\frac{3+\sqrt3}2\le M\le2\sqrt3$ 时有 $M-U\ge\tau(M-3)^2$，特别地 $U\le M$。最后由它推出第五步的不等式。记 $d_*=|M-3|/3\le0.2114$，第五步已把问题化到 $d=d_*$ 的情形。二项式级数给出 $\varkappa(d_*)-1=\sum_{j\ge1}\binom{p'}{2j}d_*^{2j}$，其中 $\binom{p'}2=(q+1)/(2q^2)$，相邻系数之比 $(2j-p')(2j+1-p')/((2j+1)(2j+2))$ 在 $0$ 与 $1$ 之间，$j=1$ 时不超过 $\frac5{54}$（因为 $p'\ge\frac43$）。所以 $\varkappa(d_*)-1\le\frac{q+1}{2q^2}d_*^2\bigl[1+\frac5{54}\frac{d_*^2}{1-d_*^2}\bigr]\le1.005\,\frac{q+1}{2q^2}d_*^2$。令 $\xi=\frac2M(\varkappa(d_*)-1)$，则 $\xi\le1.005\,\frac{q+1}{9q^2}\cdot\frac{(M-3)^2}M$。这里 $(q+1)/q^2\le\frac34$，而 $(M-3)^2/M$ 在 $M\le3$ 时递减、$M\ge3$ 时递增，在区间两端分别小于 $0.17$ 与 $0.07$，所以 $\xi\le0.0143$。由中值定理，$(1+\xi)^q-1\le q\xi(1+\xi)^{q-1}\le1.0143^2\,q\xi$。于是

$$
U\bigl[(1+\xi)^q-1\bigr]\le M\cdot1.0143^2\,q\xi\le1.005\cdot1.0143^2\cdot\frac{q+1}{9q}(M-3)^2\le\tau(M-3)^2\le M-U ,
$$

即 $(1+\xi)^q\le M/U$（注意 $U>3-a>1$）。实空间一侧证毕。同前面一样由 Helly 定理可知，$3\le p\le4$ 时，落在 $L_p(m)$ 的同一个二维实仿射子空间内的有限多个点，在这个平面内有中心满足同一个界，无论点数多少。

条件 $p\le4$ 不能去掉。取三个支集互不相交、范数为一的函数 $x_1,x_2,x_3$，则 $\Delta_p=2$。对它们的仿射平面内任一点 $z=\sum_i\nu_ix_i$（$\sum_i\nu_i=1$）有 $\|x_i-z\|_p^p=|1-\nu_i|^p+\sum_{j\ne i}|\nu_j|^p$，三者的平均是 $\frac13\sum_i\bigl(|1-\nu_i|^p+2|\nu_i|^p\bigr)$。函数 $\nu\mapsto|1-\nu|^p+2|\nu|^p$ 是凸的，所以这个平均不小于它在 $\nu=\frac13$ 处的值 $(2^p+2)/3^p$。因此 $\max_i\|x_i-z\|_p^p\ge\frac{1+2^{p-1}}{3^p}\Delta_p$。$p>4$ 时 $3^{p/2}<1+2^{p-1}$，所以右边严格大于 $\Delta_p/(1+2^{p-1})$，而环境空间中仍有中心满足后一个界。于是对 $p\ge3$，任意三点都有三角形内的中心满足界 $\Delta_p/(1+2^{p-1})$，当且仅当 $p\le4$。$2<p<3$ 时三角形内的中心是否满足这个界，这里没有讨论；那里的矩阵结论用的是环境空间中的极小中心。

最后是矩阵一侧。这里用到一条文献结果，未在本书形式化：对同阶 Hermitian 矩阵 $H_1,H_2$，平面 $\mathbb R^2$ 上有一个正测度 $\mu_{H_1,H_2}$，使得对每个 $p>0$ 与一切实数 $y_1,y_2$ 有

$$
\operatorname{Tr}|y_1H_1+y_2H_2|^p=p(p+1)\int_{\mathbb R^2}|y_1u_1+y_2u_2|^p\,d\mu_{H_1,H_2}(u_1,u_2);
$$

由此，$S_p$ 中任意两个元素的张成等距于某个 $L_p(\mu)$ 的子空间（O. Heinävaara, *Tracial joint spectral measures*, [arXiv:2310.03227v1, Theorem 1.4 与 Corollary 1.5](https://arxiv.org/abs/2310.03227v1)）。设 $X_1,X_2,X_3$ 是同阶 Hermitian 矩阵，取 $H_1=X_1-X_3$、$H_2=X_2-X_3$。在实空间 $L_p(\mu_{H_1,H_2})$ 中取函数 $x_1=(p(p+1))^{1/p}u_1$、$x_2=(p(p+1))^{1/p}u_2$ 与 $x_3=0$。上式说明，各差 $x_i-x_j$ 的每个实线性组合的范数，都等于各差 $X_i-X_j$ 的同一组合的 Schatten 范数。对这三个函数用上面的结论，得到 $z=\sum_i\nu_ix_i$（$\nu_i\ge0$，$\sum_i\nu_i=1$）；再令 $Z=\sum_i\nu_iX_i$，则 $X_i-Z=\sum_j\nu_j(X_i-X_j)$ 的范数等于 $\|x_i-z\|_p$，所以 $\max_i\|X_i-Z\|_p^p\le\Delta_p(X)/(1+2^{p-1})$。一般的复矩阵换成 Hermitian 矩阵 $\begin{pmatrix}0&X\\X^*&0\end{pmatrix}$，这时 $Z$ 仍是同一形状，它的右上块是原列表的中心；过渡到 $S_p$ 的论证同前。所以 $3\le p\le4$ 时 $J_3(S_p)^p\le1/(1+2^{p-1})$，而下界 $J_3(S_p)\ge J_3(L_p)$ 已在指数二到三的推导末尾对每个 $p>1$ 得到。$p=3$ 与 $p=4$ 时这个等式前面已不依赖文献证出；$3<p<4$ 时的等式依赖上述文献结果。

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

::: {.problem #prob-appe-lp-jung-schatten title="精确 Schatten 半径与一般指数下的分离"}
冻结界及其在环境空间中的推论给出 $k\ge2$ 时 $J_k(L_3)^3=(k-1)/(2(k+2))$，以及 $J_4(L_4)^4=3/20$、$J_5(L_4)^4=2/11$ 和 $J_4(L_6)^6\le3/64$。E.8.1.20.3 末尾的手工推导对每个实数 $p\ge2$ 与每个 $k\ge2$ 给出 $J_k(L_p)^p=(k-1)/(2(k-2+2^{p-1}))$。矩阵空间一侧，冻结界给出 $J_4(S_4)^4\ge9/56>85153/532832>3/20$ 与 $J_4(S_6)^6\ge27/416>3/64$。E.8.1.20.5 末尾的手工推导给出八条结论，其中最后一条另用一条未在本书形式化的文献结果。对每个 $k\ge2$ 与每个满足 $2\le p\le3$ 的实数 $p$，$J_k(S_p)=J_k(L_p)$。对每个实数 $p\ge2$ 与每个 $k\ge2$，$J_k(S_p)^p\le(k-1)/(2(k+p-2))$，所以 $\sup_kJ_k(S_p)=\sup_kJ_k(L_p)=2^{-1/p}$。对每个 $k\ge4$，$J_k(S_p)>J_k(L_p)$ 在每个实数 $p>3$ 处成立，所以 $k\ge4$ 时两个常数相等当且仅当 $p\le3$。三点时 $J_3(S_p)\ge3^{-1/2}>J_3(L_p)$ 在每个实数 $p>4$ 处成立。$k\ge2$ 时 $J_k(S_4)^4\le k(k-1)/(2(k+2)^2)$。三点时 $J_3(S_4)=J_3(L_4)$。四点时 $J_4(S_4)^4=9/56$。因此在指数四下，矩阵常数大于实空间常数当且仅当 $k\ge4$。三点时 $J_3(S_p)=J_3(L_p)$ 对 $3<p<4$ 也成立，所以三点时两个常数相等当且仅当 $p\le4$。求 $J_4(S_6)$ 的精确值、$J_k(S_4)$ 在 $k\ge5$ 时的精确值，以及 $J_3(S_p)$ 在 $p>4$ 时的精确值。
:::
