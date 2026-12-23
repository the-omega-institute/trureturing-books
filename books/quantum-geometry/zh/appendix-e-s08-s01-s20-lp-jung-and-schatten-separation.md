# E.8.1.20 实空间的最优 Jung 界与 Schatten 分离 {#sec-appe-lp-jung-schatten}

给定有限点云的直径，包住它的球需要多大？前一节用最远点处的符号来约束实 $\ell_1$ 空间中的包围半径。在光滑的坐标范数中，相应的导数平衡给出任意列表长度的最优三次界，以及四点与五点的最优四次界。一段手工推导把精确常数推广到一切不小于二的实指数与任意列表长度。到了矩阵空间，答案发生变化。四个复矩阵在指数四和六时所需的相对半径都可以严格更大。按手工推导，指数三时矩阵空间的值与实空间相同，列表长度为四或六时它在每个大于三的指数下都严格更大，指数四时它有一个显式上界。[实 $\ell_1$ 的 Jung 常数](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-exact-cube-gap)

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

**三次时矩阵空间不产生分离（`手工推导`）。** 对每个 $k\ge2$ 有 $J_k(S_3)^3=J_k(L_3)^3=(k-1)/(2(k+2))$。这段推导未形式化，不计入 Lean 验证。

关键是 [@thm-appe-lp-jung-l3-upper] 的证明中那条数值不等式的矩阵形式。对同阶 Hermitian 矩阵 $A,B$，记 $|A|=(A^2)^{1/2}$，则

$$
\operatorname{Tr}|A-B|^3\ge\operatorname{Tr}|A|^3+\operatorname{Tr}|B|^3-3\operatorname{Tr}(A|A|B)-3\operatorname{Tr}(B|B|A).
$$

令 $S=|A|+|B|$ 与 $X=A-B$。$A$ 与 $|A|$ 可交换，再由迹的循环性得 $\operatorname{Tr}(|A|X^2)=\operatorname{Tr}|A|^3-2\operatorname{Tr}(A|A|B)+\operatorname{Tr}(|A|B^2)$，对 $|B|$ 同理。另一方面 $\operatorname{Tr}S^3=\operatorname{Tr}|A|^3+\operatorname{Tr}|B|^3+3\operatorname{Tr}(A^2|B|)+3\operatorname{Tr}(|A|B^2)$。因此不等式的右边等于 $\frac32\operatorname{Tr}(SX^2)-\frac12\operatorname{Tr}S^3$。记 $T=|X|$，则 $T^2=X^2$，所要的不等式成为

$$
\operatorname{Tr}S^3-3\operatorname{Tr}(ST^2)+2\operatorname{Tr}T^3\ge0 .
$$

这是半正定矩阵 $S,T$ 与凸函数 $t\mapsto t^3$ 的 Klein 不等式。取 $T$ 的单位特征向量 $\varphi$，特征值为 $t\ge0$。把 $\varphi$ 按 $S$ 的特征向量展开，对 $S$ 的每个特征值 $s\ge0$ 使用 $s^3-t^3-3t^2(s-t)=(s-t)^2(s+2t)\ge0$，得到 $\langle\varphi,S^3\varphi\rangle\ge t^3+3t^2(\langle\varphi,S\varphi\rangle-t)$。对 $T$ 的一组特征基求和即得。

设各点 $X_i$ 为 Hermitian 矩阵。取使 $\max_i\operatorname{Tr}|X_i-Z|^3$ 最小的 Hermitian 中心 $Z$，记 $A_i=X_i-Z$，最小值为 $F$。函数 $Z\mapsto\operatorname{Tr}|X_i-Z|^3$ 为凸且连续可微，梯度为 $-3A_i|A_i|$。与 E.8.1.20.1 相同，有支撑在活跃点上的权重 $\mu_i$，满足 $\sum_i\mu_iA_i|A_i|=0$。把上面的不等式按 $\mu_i\mu_j$ 对有序点对 $i\ne j$ 求和。若把 $i=j$ 的项一并计入，右边的总和为 $2F$，因为平衡条件使混合项为零。$i=j$ 的项各为 $-4\mu_i^2F$。因此 $2W\ge(2+4P)F$，其中 $W=\sum_{i<j}\mu_i\mu_j\|X_i-X_j\|_3^3\le(1-P)\Delta_3(X)/2$。于是

$$
F\le\frac{1-P}{2(1+2P)}\Delta_3(X)\le\frac{k-1}{2(k+2)}\Delta_3(X).
$$

对一般的复矩阵列表，把每个 $X$ 换成 Hermitian 矩阵 $\begin{pmatrix}0&X\\X^*&0\end{pmatrix}$，所有距离的三次幂都乘以二。取这组 Hermitian 点的中心 $\tilde Z$。用 $U=\operatorname{diag}(I,-I)$ 共轭把每个点变为其相反数，所以 $-U\tilde ZU$ 处的各点代价与 $\tilde Z$ 处相同，两者的平均只含非对角块，各点代价不增大，它的右上块就是原列表的中心。用有限秩压缩逼近各点，本节开头对 $L_p$ 的论证同样把这个上界带到 $S_3$。反过来，对角矩阵把 $\ell_3^d$ 等距嵌入 $S_3^d$，取矩阵的对角部分不增大 Schatten 范数并保持对角矩阵不动，再把对角元换成实部也不增大它到各实对角点的距离，所以有序对点云在矩阵空间中的最小半径不变。结合 [@thm-appe-lp-jung-l3-attainment] 即得等式。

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

设 $k\ge4$，并设存在对角元全为零、非对角元的模全为 $(k-1)^{-1/2}$ 的 $k$ 阶酉矩阵 $U$。这时同一下界对 $x=(k-1)^{-1/2}$ 成立。取 $\mathbb C^k$ 的标准基 $e_1,\ldots,e_k$，令 $f_i=Ue_i$ 与 $u_i=e_ie_i^*-f_if_i^*$。由 $\langle e_i,f_i\rangle=U_{ii}=0$，$u_i$ 的特征值为 $\pm1$ 与零，且 $\sum_iu_i=I-UU^*=0$。对 $i\ne j$，把 $u_i-u_j$ 写成 $(e_ie_i^*+f_jf_j^*)-(e_je_j^*+f_if_i^*)$。$e_i,f_j$ 都与 $e_j,f_i$ 正交，所以两个括号作用在互相正交的两个平面上。两个单位向量的内积的模为 $x$ 时，到这两个向量的投影之和在它们张成的平面上有特征值 $1\pm x$。于是 $u_i-u_j$ 的特征值为 $\pm(1+x)$、$\pm(1-x)$ 与零，$\|u_i\|_p^p=2$，$\|u_i-u_j\|_p^p=2[(1+x)^p+(1-x)^p]$。把上面 Hölder 论证中的 $Y_i$ 与 $V_i$ 都换成 $u_i$，对每个中心 $Z$ 得到 $\max_i\|u_i-Z\|_p^p\ge2$。$k=6$ 时可取 $U=C/\sqrt5$，其中 $C$ 是对角元为零的对称矩阵，第一行为 $(0,1,1,1,1,1)$，其余的 $5\times5$ 块是首行为 $(0,1,-1,-1,1)$ 的循环矩阵。$k=3$ 时没有这样的矩阵：两行的内积只有一个非零项。

由 E.8.1.20.3 末尾的推导，对每个实数 $p\ge2$ 有 $J_k(L_p)^p=(k-1)/(2(k-2+2^{p-1}))=1/(2+(2^p-2)x^2)$，其中 $x$ 同上。固定 $0<x<1$，两个值的大小由

$$
h(p)=2+(2^p-2)x^2-(1+x)^p-(1-x)^p
$$

的符号决定。$h$ 是四项指数和。由 Rolle 定理归纳，$n$ 项指数和按重数计至多有 $n-1$ 个实零点。而 $h(1)=h(2)=h(3)=0$，且 $p\to\infty$ 时 $h(p)\to+\infty$。因此 $p>3$ 时 $h>0$，$2<p<3$ 时 $h<0$。于是对 $k=4$、$k=6$ 以及其余存在这种矩阵 $U$ 的 $k$，每个实指数 $p>3$ 都有 $J_k(S_p)>J_k(L_p)$，$p=3$ 时两者相等。$2<p<3$ 时矩阵见证严格低于实空间的值。

**矩阵一侧四次常数的上界（`手工推导`）。** 对每个 $k\ge2$ 有 $J_k(S_4)^4\le\frac{k(k-1)}{2(k+2)^2}$。取 $k=4$，结合 [@thm-appe-lp-jung-s4-four-lower]，得到 $9/56\le J_4(S_4)^4\le1/6$。这段推导未形式化，不计入 Lean 验证。

从复矩阵化为 Hermitian 矩阵以及过渡到 $S_4$ 的论证都与三次情形相同，只需把三次幂换成四次幂。因此设各点 $X_i$ 为 Hermitian 矩阵，取使 $\max_i\operatorname{Tr}(X_i-Z)^4$ 最小的 Hermitian 中心 $Z$，记 $A_i=X_i-Z$，最小值为 $F$。代价 $Z\mapsto\operatorname{Tr}(X_i-Z)^4$ 为凸且连续可微，梯度为 $-4A_i^3$，所以有支撑在活跃点上的权重 $\mu_i\ge0$，$\sum_i\mu_i=1$，满足 $\sum_i\mu_iA_i^3=0$。零权重的点在下面不起作用。以下所有和式只对 $\mu_i>0$ 的点求和，这样的点至多 $k$ 个，每个都有 $\operatorname{Tr}A_i^4=F$。令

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

::: {.problem #prob-appe-lp-jung-schatten title="精确 Schatten 半径与一般指数下的分离"}
冻结界及其在环境空间中的推论给出 $k\ge2$ 时 $J_k(L_3)^3=(k-1)/(2(k+2))$，以及 $J_4(L_4)^4=3/20$、$J_5(L_4)^4=2/11$ 和 $J_4(L_6)^6\le3/64$。E.8.1.20.3 末尾的手工推导对每个实数 $p\ge2$ 与每个 $k\ge2$ 给出 $J_k(L_p)^p=(k-1)/(2(k-2+2^{p-1}))$。矩阵空间一侧，冻结界给出 $J_4(S_4)^4\ge9/56>85153/532832>3/20$ 与 $J_4(S_6)^6\ge27/416>3/64$。E.8.1.20.5 末尾的手工推导给出三条结论。$k\ge2$ 时 $J_k(S_3)=J_k(L_3)$。$k=4$、$k=6$ 或 $k$ 存在那里所述的酉矩阵时，每个实数 $p>3$ 都有 $J_k(S_p)>J_k(L_p)$。$k\ge2$ 时 $J_k(S_4)^4\le k(k-1)/(2(k+2)^2)$，于是 $9/56\le J_4(S_4)^4\le1/6$。求 $J_4(S_4)$ 与 $J_4(S_6)$ 的精确值；$J_4(S_4)^4$ 是否等于 $9/56$？对 $2<p<3$ 与 $k\ge3$，$J_k(S_p)$ 能否超过 $J_k(L_p)$？上面的矩阵见证在这个范围内不给出分离。$p>3$ 时是否有 $J_3(S_p)=J_3(L_p)$？
:::
