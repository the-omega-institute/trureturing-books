# E.8.1.20 实空间的最优 Jung 界与 Schatten 分离 {#sec-appe-lp-jung-schatten}

给定有限点云的直径，包住它的球需要多大？前一节用最远点处的符号来约束实 $\ell_1$ 空间中的包围半径。在光滑的坐标范数中，相应的导数平衡给出任意列表长度的最优三次界，以及四点与五点的最优四次界。把权重很小的点单独记账后，同一估计给出任意列表长度的四次常数，这一步是手工推导。到了矩阵空间，答案发生变化。四个复矩阵在指数四和六时所需的相对半径都可以严格更大。[实 $\ell_1$ 的 Jung 常数](appendix-e-s08-s01-s19-l1-jung-exact-and-cube-gap.md#sec-appe-l1-jung-exact-cube-gap)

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

**任意列表长度（`手工推导`）。** 上面的估计先用 $\lambda$ 不等式排除小于 $1/(8k)$ 的权重，这一步只对 $k=4,5$ 做了代入。下面的逐坐标不等式把这样的点单独记账，对每个 $k\ge2$ 直接得到 $M\ge2F/k$。这段推导未形式化，不计入 Lean 验证。

先去掉零权重。设 $I=\{i:\mu_i>0\}$，$k'=|I|$。$W$、$M$、$P$ 与立方平衡都只涉及 $I$ 中的点，这些点全部活跃，且 $P\ge1/k'$。以下设全部 $\mu_i>0$，并把 $k'$ 记作 $k$。$c_k=(k-1)/(2(k+6))$ 随 $k$ 递增，所以对 $I$ 得到的界 $F\le c_{k'}D$ 也给出原列表长度下的界。

沿用 $b_i=\mu_i^{1/3}$、$q=k^{-1/3}$ 与 $v_i=(b_ia_{it})^2$，取 $\tau=q/2$，把点分成 $H=\{i:b_i\ge\tau\}$ 与 $L=\{i:b_i<\tau\}$。在一个固定坐标上有

$$
\Bigl(\sum_i b_iv_i\Bigr)^2+8\tau^3\sum_{j\in L}\frac{v_j^2}{b_j}
\ge 8\tau\sum_{i\in H}(b_i-\tau)v_i^2 .
$$

为证明它，记 $T=\sum_{i\in H}(b_i-\tau)v_i$、$S_H=\sum_{i\in H}v_i$、$y=\sum_{j\in L}b_jv_j$、$z=\sum_{j\in L}v_j^2/b_j$ 与 $Y=\tau S_H+y$。于是 $\sum_ib_iv_i=T+Y$，且 $(T+Y)^2=4TY+(T-Y)^2$。若 $S_H=0$，右边为零。否则取 $H$ 中 $v_i$ 最大的一个点，记它的值为 $v_0$、系数为 $b_0$，并令 $x=S_H-v_0$ 与 $d=v_0-x$。$H$ 中其余的点满足 $v_i\le v_0$ 与 $v_i\le x$，故 $Y\ge\tau S_H\ge2\tau v_i$。对取到最大值的点有 $Y=2\tau v_0-(\tau d-y)$。因此

$$
4TY\ge 8\tau\sum_{i\in H}(b_i-\tau)v_i^2-4(b_0-\tau)v_0(\tau d-y).
$$

若 $\tau d\le y$，不等式已经成立。设 $\tau d>y$，此时 $0<d\le v_0$。若 $b_0\ge9\tau$，由 $T\ge(b_0-\tau)v_0$ 与 $Y<2\tau v_0$ 得 $(T-Y)^2\ge(b_0-3\tau)^2v_0^2\ge4\tau(b_0-\tau)v_0^2$，它不小于被减去的那一项。若 $b_0<9\tau$，立方平衡给出 $v_0^{3/2}\le x^{3/2}+\sum_{j\in L}v_j^{3/2}$。由 $x\le v_0$ 得 $x^{3/2}\le xv_0^{1/2}$，故 $dv_0^{1/2}\le v_0^{3/2}-x^{3/2}$。Cauchy–Schwarz 不等式给出 $\sum_{j\in L}v_j^{3/2}\le(yz)^{1/2}$，所以 $d^2v_0\le yz$。于是 $y>0$，并且

$$
8\tau^3z\ge\frac{8\tau^3d^2v_0}{y}\ge4(b_0-\tau)v_0(\tau d-y),
$$

后一步用到 $y(\tau d-y)\le\tau^2d^2/4$ 与 $b_0-\tau<8\tau$。

对坐标求和。由 $\sum_tv_{it}^2=b_i^4F$ 与 $8\tau^3=1/k$ 得

$$
M\ge F\Bigl[\sum_{i\in H}(4qb_i-2q^2)b_i^4-\frac1k\sum_{j\in L}\mu_j\Bigr].
$$

前面对每一项的估计给出 $(4qb_i-2q^2)b_i^4\ge4\mu_i/k-2/k^2$。记 $n=|L|$ 与 $s=\sum_{j\in L}\mu_j$，方括号不小于 $2/k+2n/k^2-5s/k$。$L$ 中每个权重都小于 $\tau^3=1/(8k)$，故 $5s/k\le5n/(8k^2)$，于是 $M\ge2F/k$。再由 $W=F+3M$ 与 $P\ge1/k$ 得 $(1+6/k)F\le(1-1/k)D/2$，即对每个 $k\ge2$ 有

$$
F\le\frac{k-1}{2(k+6)}D .
$$

有序对点云在 $p=4$ 时的点代价为 $2(k-1)$，点对代价为 $4(k+6)$，每个中心的最大点代价都不小于 $2(k-1)$。结合本节开头的逼近与条件期望论证，对每个 $k\ge2$ 有

$$
J_k(L_4)^4=\frac{k-1}{2(k+6)} .
$$

$k=2$ 时它是中点给出的 $1/16$，$k=4,5$ 时即冻结定理的 $3/20$ 与 $2/11$。

## E.8.1.20.3 由坐标极值的中点得到六次界

::: {.theorem #thm-appe-lp-jung-l6-four-upper title="实四点列表的六次上界" lean="D5/S3/Combinatorics/Graph/Chordal/Reconstruction/CubicAndQuarticSchattenExactSeparation.real_l6_four_point_upper"}
对任意整数 $d\ge0$，实 $\ell_6^d$ 中任意四点列表 $X$ 都有中心 $z\in\ell_6^d$，使所有 $i$ 满足 $\|X_i-z\|_6^6\le(3/64)\Delta_6(X)$。
:::

::: {.proof #pf-appe-lp-jung-l6-four-upper}
取 $z_t$ 为坐标 $t$ 上的最小值与最大值的中点。若 $X_{it}\ge z_t$，该坐标的残差至多为它到最小值的距离的一半。若 $X_{it}\le z_t$，则用最大值。在两种情形中，残差的六次幂至多为 $2^{-6}\sum_{j\ne i}|X_{it}-X_{jt}|^6$，因为所选距离要么为零，要么已计入和式。对坐标求和，得到至多为三个点对代价之和的 $2^{-6}$ 倍，每个点对代价均不超过 $\Delta_6(X)$。完整证明由 Lean 内核检查。
:::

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

::: {.problem #prob-appe-lp-jung-schatten title="精确 Schatten 半径与一般指数下的分离"}
冻结界及其在环境空间中的推论给出 $k\ge2$ 时 $J_k(L_3)^3=(k-1)/(2(k+2))$，以及 $J_4(L_4)^4=3/20$、$J_5(L_4)^4=2/11$ 和 $J_4(L_6)^6\le3/64$。E.8.1.20.2 末尾的手工推导给出 $k\ge2$ 时 $J_k(L_4)^4=(k-1)/(2(k+6))$。矩阵空间一侧有 $J_4(S_4)^4\ge9/56>85153/532832>3/20$ 与 $J_4(S_6)^6\ge27/416>3/64$。求 $J_4(S_4)$ 与 $J_4(S_6)$ 的精确值，并确定哪些指数 $p$ 满足 $J_4(S_p)>J_4(L_p)$。
:::
