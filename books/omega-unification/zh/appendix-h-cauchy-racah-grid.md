# 有限 Legendre 截断的 Racah 格点 {#sec-ou-cauchy-racah-grid}

[不等长 Cauchy 角块](appendix-h-cauchy-unequal-corner.md#sec-ou-cauchy-unequal-corner)与有限 Legendre 尾部描述截断的不同性质。这里考察有限 Legendre 尾部。设秩为 $k\ge1$，$X,Y$ 为缩放尾部坐标中到右端点的距离。取 $P_i(1)=1$，正算子的核为

$$
K_k(X,Y)=\sum_{i=0}^{k-1}\frac{2i+1}{k^2}\,
P_i(1-2X/k^2)P_i(1-2Y/k^2).
$$

这个核的权重在格点 $z_i=i(i+1)/k^2$ 上给出概率测度 $\nu_k=\sum_{i=0}^{k-1}w_i\delta_{z_i}$，其中 $w_i=(2i+1)/k^2$，$\delta_{z_i}$ 表示 $z_i$ 处的单位原子。有限因子的核在 Newton 基 $\prod_{j<r}(z-z_j)$ 中具有关于 $z$ 的多项式展开，因而其 Gram 行列式取决于关于 $\nu_k$ 的首一正交多项式。

## 带权正交性 {#sec-ou-cauchy-racah-orthogonality}

设 $N_{k,r}(z)=\prod_{j=0}^{r-1}(z-z_j)$，$D_{k,r}=\prod_{j=1}^r(1-j^2/k^2)$，在 $r=0$ 时两者均为一。对 $0\le n<k$ 定义

$$
R_n(z)=\sum_{r=0}^n(-1)^r\binom nr\binom{n+r}{r}
                  \frac{N_{k,r}(z)}{D_{k,r}} .
$$

在格点上，这就是 [Lean 定义的 Racah 值](lean:D5/S3/Quantum/Algebra/ZeitlinSixJ/Racah.racahPolynomial)，是三个自然数指标的有理函数。因为 $k^{2r}N_{k,r}(z_i)=\prod_{j=0}^{r-1}(i-j)(i+j+1)$，当 $i\ge r$ 时等于 $(i+r)!/(i-r)!$，当 $i<r$ 时为零。对 $r<k$，还成立 $1/(k^{2r}D_{k,r})=k(k-r-1)!/(k+r)!$。

当 $k\ge2$ 时，这族多项式是经典 Racah 多项式在参数 $(-k,k,0,0)$、格点规模 $N=k-1$ 与未缩放变量 $i(i+1)$ 下的特例。终止级数与经典离散范数也给出这一归一化。[DLMF Racah 多项式公式](https://dlmf.nist.gov/18.26.E3) · [DLMF 离散权重与范数公式 18.25.9–12](https://dlmf.nist.gov/18.25#iii)

::: {.theorem #thm-ou-cauchy-racah-grid-orthogonality lean="D5/S3/Quantum/Algebra/ZeitlinSixJ/GridNormalization.racah_grid_orthogonality" title="有限格点上的 Racah 正交性"}

对满足 $n,m<k$ 的自然数 $k,n,m$，有理格点值满足

$$
\sum_{i=0}^{k-1}(2i+1)R_n(z_i)R_m(z_i)
=\begin{cases}
  k^2/(2n+1),&n=m,\\
  0,&n\ne m.
\end{cases}
$$

:::

::: {.proof #pf-ou-cauchy-racah-grid-orthogonality}

记 $c_i=i(k^2-i^2)$，$f_i=R_n(z_i)$。[有限多项式递推](lean:D5/S3/Quantum/Algebra/ZeitlinSixJ/Expansion.racah_polynomial_recurrence) 表明，$c_{i+1}(f_i-f_{i+1})+c_i(f_i-f_{i-1})$ 等于 $2(2i+1)n(n+1)f_i$。由于 $c_0=c_k=0$，递推的两端无需格点外的取值。将 $n$ 次和 $m$ 次多项式的递推分别乘以另一个多项式在同一格点的值，相减后对 $i$ 求和。相邻边的差项抵消，边界项为零。若 $n\ne m$，因子 $n(n+1)-m(m+1)$ 非零，因此带权内积为零。

对角项可由一个矩阵交换关系求出。设 $M_{ni}=R_n(z_i)$，$W$ 为对角元 $2i+1$ 构成的对角矩阵。恒等式 $\binom nr\binom{n+r}{r}=k^{2r}N_{k,r}(z_n)/(r!)^2$ 表明 $M$ 对称，其第零行与第零列均为一。设 $H=MWM$，由上面的正交性可知 $H$ 为对角矩阵。矩阵 $W^{1/2}MW^{1/2}$ 的平方是 $WH$。矩阵与自身的平方交换，而前者的 $(0,n)$ 元非零，故比较交换关系的 $(0,n)$ 元得到 $(WH)_{nn}=(WH)_{00}$。后者等于 $\sum_{i<k}(2i+1)=k^2$，除以 $2n+1$ 即得对角项。Lean 证明用有理矩阵 $MW$ 得到同一交换关系。

完整证明由 Lean 内核检查。

:::

相对于概率测度 $\nu_k$，$R_n$ 的带权平方范数为 $1/(2n+1)$。当 $k=1$ 时，格点测度只有一个单位原子，且 $R_0=1$。由于 $N_{k,n}$ 为首一多项式，$R_n$ 的最高次项系数为 $(-1)^n\binom{2n}{n}/D_{k,n}$。相应首一格点多项式的平方范数为

$$
\frac{D_{k,n}^{\,2}}{(2n+1)\binom{2n}{n}^2}.
$$

对 $[0,1]$ 上的均匀概率测度，相应首一多项式的范数来自平移 Legendre 多项式 $P_n(1-2z)$，公式等同于将 $D_{k,n}$ 取为一。有限与连续两种首一多项式的平方范数之比为 $D_{k,n}^2$。这个比值给出后续比较两个窗算子所用的格点归一化。
