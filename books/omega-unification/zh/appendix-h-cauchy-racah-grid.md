# 有限 Legendre 截断的 Racah 格点 {#sec-ou-cauchy-racah-grid}

[不等长 Cauchy 角块](appendix-h-cauchy-unequal-corner.md#sec-ou-cauchy-unequal-corner)与有限 Legendre 尾部描述截断的不同性质。这里考察有限 Legendre 尾部。设秩为 $k\ge1$，$X,Y$ 为缩放尾部坐标中到右端点的距离。取 $P_i(1)=1$，正算子的核为

$$
K_k(X,Y)=\sum_{i=0}^{k-1}\frac{2i+1}{k^2}\,
P_i(1-2X/k^2)P_i(1-2Y/k^2).
$$

这个模态和式还有一个[精确积分配对](#sec-ou-cauchy-finite-legendre-pairing)的表示。同一个次数分界也决定了[端点与倾斜响应](#sec-ou-cauchy-interior-endpoint-tilt)中的模态次序。

## 从尾部 Gram 矩阵到空间压缩 {#sec-ou-cauchy-scaled-compression}

令 $u_j(r)=\sqrt{2j+1}\,P_j(1-2r)$、$c_{k,j}(X)=u_j(X/k^2)/k$，其中 $0\le j<k$。于是 $K_k(X,Y)=\sum_{j<k}c_{k,j}(X)c_{k,j}(Y)$。原坐标的尾部 Gram 矩阵和缩放窗口中的 Gram 矩阵分别为

$$
T_{ij}(a)=\int_a^1 u_i(r)u_j(r)\,dr,\qquad
G_{ij}(h)=\int_0^h c_{k,i}(X)c_{k,j}(X)\,dX.
$$

积分带方向，因而这两个矩阵可以对任意实数端点定义。

::: {.theorem #thm-ou-cauchy-scaled-tail-gram lean="D5/S3/Analytic/Fourier/CauchyCompound/ScaledLegendre.tail_gram_readout" title="有限 Legendre 尾部的精确 Gram 矩阵"}

设 $k\ge1$，$a\in\mathbb R$，且 $h=k^2(1-a)$。对所有 $0\le i,j<k$，有 $T_{ij}(a)=(-1)^{i+j}G_{ij}(h)$。当 $a=1$ 时，$G(h)=0$。当 $a<1$ 时，$G(h)$ 正定。若另外有 $0<a$，则每个非零 $v\in\mathbb R^k$ 满足 $v^{\mathsf T}G(h)v<\sum_{j<k}v_j^2$。

:::

::: {.proof #pf-ou-cauchy-scaled-tail-gram}

对 $T(a)$ 作代换 $X=k^2(1-r)$。Legendre 多项式的奇偶性给出 $u_j(1-r)=(-1)^ju_j(r)$，而 $k^{-2}$ 的积分缩放因子分到两个列函数中。$a=1$ 时积分区间退化。若 $a<1$，非零线性组合 $\sum_{j<k}v_jc_{k,j}$ 是非零多项式，因为这些列的次数各不相同。它的平方在 $(0,h)$ 上的积分严格为正。若 $0<a<1$，对原坐标内带符号的系数 $((-1)^jv_j)_j$ 应用同一论证，得到被删去的区间 $(0,a)$ 上的平方积分严格为正。完整单位区间上的平方积分由归一化正交性给出，等于 $\sum_{j<k}v_j^2$。

完整证明由 Lean 内核检查。

:::

令 $\mathcal H_h=L^2(\mathbb R,\mathbf 1_{(0,h)}\,dX;\mathbb C)$，并以 $c_j$ 表示 $c_{k,j}$ 在该空间中的等价类。令 $A_{k,h}$ 为核 $K_k$ 在该空间上定义的积分算子。$k=0$ 时将核定义为空和。

::: {.theorem #thm-ou-cauchy-spatial-compression-factorization lean="D5/S3/Analytic/Fourier/CauchyCompound/ScaledLegendre.spatial_compression_factorization" title="缩放窗口的空间压缩分解"}

对每个自然数 $k$ 和实数 $h$，有

$$
A_{k,h}f=\sum_{j<k}c_j\langle c_j,f\rangle_{\mathcal H_h}.
$$

这里内积对第二个变量线性。若 $h\ge0$，则 $\langle c_i,c_j\rangle_{\mathcal H_h}=G_{ij}(h)$，右侧视为复数。若 $h=0$，则 $A_{k,0}=0$。

:::

::: {.proof #pf-ou-cauchy-spatial-compression-factorization}

将核的有限列乘积之和代入积分算子，再将有限求和移出积分。列函数取实值，所以对几乎处处的 $X$，第 $j$ 项等于 $c_j(X)\langle c_j,f\rangle_{\mathcal H_h}$。若 $h\ge0$，改变窗口的端点是否包含在内不会影响 Lebesgue 积分，列内积即为 Gram 矩阵的对应条目。$h=0$ 时限制测度为零，算子因而为零。

完整证明由 Lean 内核检查。

:::

## 开圆盘的条纹模型 {#sec-ou-cauchy-disk-stripe-fibers}

上节的空间压缩使用有限个 Legendre 模态。条纹压缩的频率模型也有有限的索引集，由开圆盘截取横向格点得到。取 $b>0$，频带为 $B_b=\{(\xi_1,v)\in\mathbb R^2:\xi_1^2+v^2<b^2\}$。在 Fourier 相位 $e^{-iy\cdot\xi}$ 的约定下，周期 $T=\pi/2$ 对应的角频率间距为 $2\pi/T=4$。第 $j$ 个谐波 $e^{4ijy_1}$ 将频率沿水平方向平移 $4j$。若 $4|j|\ge 2b$，平移的两端无法同时落在开圆盘内，因此只有 $4|j|<2b$ 的谐波能在盘内连接两点。

将横坐标唯一写成 $u+4j$，其中 $0\le u<4$、$j\in\mathbb Z$。对任意实数 $u,v$，令 $r(v)=\sqrt{\max\{0,b^2-v^2\}}$。落在盘内的指标构成有限纤维

$$
\begin{aligned}
J_b(u,v)
  &= \{j\in\mathbb Z:(u+4j)^2+v^2<b^2\}\\
  &= \mathbb Z\cap
     \left[\left\lfloor\frac{-r(v)-u}{4}\right\rfloor+1,\,
           \left\lceil\frac{r(v)-u}{4}\right\rceil\right).
\end{aligned}
$$

当 $|v|<b$ 时，条件是 $-r(v)<u+4j<r(v)$，所以左端取严格大于下界的第一个整数，右端的向上取整值不纳入。非空纤维由连续整数组成。当 $|v|\ge b$ 时纤维为空。

::: {.corollary #thm-ou-cauchy-disk-stripe-fiber-cap lean="D5/S3/Fourier/DiskStripeFiber.card_fiber_le" title="圆盘纤维的大小上界"}

设 $b>0$。对任意 $u,v\in\mathbb R$，有 $|J_b(u,v)|\le \lceil b/2\rceil$。

:::

::: {.proof #pf-ou-cauchy-disk-stripe-fiber-cap}

若纤维有 $n\ge1$ 个指标，首末频率相距 $4(n-1)$，严格小于切片长度 $2r(v)\le 2b$。于是 $n-1<b/2$，等价于 $n\le\lceil b/2\rceil$。特别地，当 $b=2m$ 且 $m$ 为正整数时，大小 $m+1$ 需要跨度恰为直径 $2b$，开边界排除了这种情形。

完整证明由 Lean 内核检查。

:::

每个容许的正整数大小都可在一片参数区域上由同一个指标块实现。

::: {.corollary #thm-ou-cauchy-disk-stripe-fiber-rectangle lean="D5/S3/Fourier/DiskStripeFiber.exists_rectangle_fiber_eq" title="开矩形上的固定指标块"}

设 $b>0$，$m$ 为自然数且 $1\le m\le\lceil b/2\rceil$。存在整数 $a$ 及实数 $u_-,u_+,v_-,v_+$，满足 $0<u_-<u_+<4$ 与 $-b<v_-<v_+<b$，使得在开矩形 $(u_-,u_+)\times(v_-,v_+)$ 的每一点都有

$$
J_b(u,v)=\mathbb Z\cap[a,a+m).
$$

:::

::: {.proof #pf-ou-cauchy-disk-stripe-fiber-rectangle}

令 $L=2(m-1)$，在 $L$ 与 $\min\{b,L+2\}$ 之间取中点 $r_0$。取 $v_0=\sqrt{b^2-r_0^2}$、$a=-\lfloor m/2\rfloor$、$s=(m-1)\bmod 2$。设 $\theta=(r_0-L)/2$，取 $u_0=2s+\theta$。此时 $0<\theta<1$，指标块的首末频率为 $-L+\theta$ 和 $L+\theta$，均严格落在 $(-r_0,r_0)$ 内。左右紧邻的外侧频率各再移四个单位，严格落在切片之外。连续性使这些严格不等式在 $(u_0,v_0)$ 周围的一个开矩形上同时成立。

完整证明由 Lean 内核检查。

:::

由各指标的开不等式可知，固定大小的参数集可测。上述矩形的 Lebesgue 面积为 $(u_+-u_-)(v_+-v_-)>0$，因此正纤维大小恰为 $1,\ldots,\lceil b/2\rceil$，每个大小都在正测度的参数集上出现。这也包括 $b=2m$ 时的最大大小 $m$。

条纹压缩的可测酉分解、纤维重编号后的 Toeplitz 矩阵、条纹算子的谱与本质谱，以及 Bessel 环域压缩的谱结论，仍待形式化。[形式化请求 #2119](https://github.com/the-omega-institute/trureturing-requests/issues/2119)

## 有限 Legendre 核的精确配对 {#sec-ou-cauchy-finite-legendre-pairing}

当 $k\ge1$ 时，定义截断多项式

$$
\phi_k(s)=\sum_{m=0}^{k-1}\frac{(-1)^m s^m}{(m!)^2}
  \prod_{j=1}^{m}\left(1-\frac{j^2}{k^2}\right),
$$

其中空积为一。

::: {.theorem #thm-ou-cauchy-finite-legendre-pairing lean="D5/S3/Analytic/Fourier/CauchyCompound/FiniteLegendrePairing.scaledKernel_eq_integral" title="有限 Legendre 核的精确积分配对"}

对每个整数 $k\ge1$ 和任意 $X,Y\in\mathbb R$，有

$$
K_k(X,Y)=\int_0^1\phi_k(tX)\phi_k(tY)\,dt.
$$

公式包括对角线和任一变量为零的情形，此时 $\phi_k(0)=1$。秩一时 $\phi_1=1$，因而 $K_1(X,Y)=1$。

:::

::: {.proof #pf-ou-cauchy-finite-legendre-pairing}

令 $L_j(s)=P_j(1-2s/k^2)$。将归一化模态的相邻递推写回 $L_j$，得到 $(2j+1)(1-2s/k^2)L_j(s)=(j+1)L_{j+1}(s)+jL_{j-1}(s)$，其中 $j=0$ 时省去后一项。在 $X,Y$ 处分别应用递推，乘以另一变量处的 $L_j$ 后相减，再对 $0\le j<k$ 求和。相邻项逐项抵消，给出 Christoffel–Darboux 恒等式

$$
2(Y-X)K_k(X,Y)=k\bigl(L_k(X)L_{k-1}(Y)-L_{k-1}(X)L_k(Y)\bigr).
$$

记 $D=s\,d/ds$，并令 $S(s)=(1-s/k^2)\phi_k(s)$。逐项比较系数，得到 $L_k=S+DS/k$、$L_{k-1}=S-DS/k$ 以及 $D^2S(s)=-s\phi_k(s)$。将前两个恒等式代入边界项，可得 $(X-Y)K_k(X,Y)=W(1)$，其中 $W$ 是朗斯基式

$$
W(t)=S(tX)(DS)(tY)-(DS)(tX)S(tY).
$$

对 $W$ 求导时，$tW'(t)$ 中两个 $DS$ 的乘积项抵消。代入 $D^2S(s)=-s\phi_k(s)$ 和 $S$ 的定义后，约去公因子 $t$，得到多项式恒等式 $W'(t)=(X-Y)\phi_k(tX)\phi_k(tY)$。又因 $W(0)=0$，积分后可在 $X\ne Y$ 时约去 $X-Y$。固定 $X$，等式两边均关于 $Y$ 连续，故等式延伸至 $Y=X$。

完整证明由 Lean 内核检查。

:::

首个迹类修正、最优迹范数估计及精确惯性的后续形式化进展见[请求 #2093](https://github.com/the-omega-institute/trureturing-requests/issues/2093)。

## 带权正交性 {#sec-ou-cauchy-racah-orthogonality}

$K_k$ 的模态和式中的权重在格点 $z_i=i(i+1)/k^2$ 上给出概率测度 $\nu_k=\sum_{i=0}^{k-1}w_i\delta_{z_i}$，其中 $w_i=(2i+1)/k^2$，$\delta_{z_i}$ 表示 $z_i$ 处的单位原子。有限因子的核在 Newton 基 $\prod_{j<r}(z-z_j)$ 中具有关于 $z$ 的多项式展开，因而其 Gram 行列式取决于关于 $\nu_k$ 的首一正交多项式。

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

## 有限 Legendre 模态的端点与倾斜 {#sec-ou-cauchy-interior-endpoint-tilt}

Racah 格点用到次数低于 $k$ 的模态。跨过这道次数分界的有限响应把这些模态与次数至少为 $k$ 的模态配对。在实区间的首一 Legendre 坐标中，两个端点各贡献一个外积，倾斜项只出现在首行首列的交点。

设 $L<U$ 为实数。对每个自然数 $s$，用上端点值 $E_s$ 和平方范数 $N_s$ 记首一模态 $p_s$ 的归一化。这里 $P_s$ 是满足 $P_s(1)=1$ 的 Legendre 多项式。

$$
\begin{aligned}
E_s &= \frac{(U-L)^s}{\binom{2s}{s}},\\
N_s &= \frac{(U-L)^{2s+1}}{(2s+1)\binom{2s}{s}^2},\\
p_s(y) &= (-1)^s E_s P_s\!\left(1-2\frac{y-L}{U-L}\right).
\end{aligned}
$$

给定自然数 $k,m,n$，实响应矩阵 $A\in\mathbb R^{m\times n}$ 的行按次数 $k+i$ 排列，$0\le i<m$，列按次数 $d_j=k-1-j$ 降序排列，$0\le j<n$。次数中的减法为自然数减法。记 $\langle f,g\rangle_{L,U}=\int_L^U f(y)g(y)\,dy$，$yp$ 表示函数 $y\mapsto yp(y)$，$\delta_{ab}$ 为 Kronecker 符号。

称 $A$ 满足正规方程，若下列 Gram、倾斜和响应三式对相应的指标均成立。前两式给出积分矩，第三式给出响应矩阵满足的线性方程。

$$
\begin{aligned}
\langle p_{d_\ell},p_{d_j}\rangle_{L,U}
  &= \delta_{\ell j}N_{d_j} &&(0\le \ell,j<n),\\
\langle p_{k+i},yp_{d_j}\rangle_{L,U}
  &= \delta_{i0}\delta_{j0}N_k &&(0\le i<m,\ 0\le j<n),\\
\sum_{\ell=0}^{n-1} A_{i\ell}\langle p_{d_\ell},p_{d_j}\rangle_{L,U}
  &= 2U^2 p_{k+i}(U)p_{d_j}(U)\\
  &\quad -2L^2 p_{k+i}(L)p_{d_j}(L)\\
  &\quad -\frac{k}{2}\langle p_{k+i},yp_{d_j}\rangle_{L,U}
     &&(0\le i<m,\ 0\le j<n).
\end{aligned}
$$

定义 $\mathcal O_m\in\mathbb R^{m\times3}$ 的第 $i$ 行和 $\mathcal I_n\in\mathbb R^{3\times n}$ 的第 $j$ 列为

$$
\begin{aligned}
(\mathcal O_m)_{i,:}
  &= \begin{pmatrix} E_{k+i} & (-1)^iE_{k+i} & \delta_{i0} \end{pmatrix},\\
(\mathcal I_n)_{:,j}
  &= \begin{pmatrix}
        2U^2 E_{d_j}/N_{d_j}\\
        2L^2(-1)^j E_{d_j}/N_{d_j}\\
        -\delta_{j0}\dfrac{k}{2}\dfrac{N_k}{N_{k-1}}
     \end{pmatrix}.
\end{aligned}
$$

::: {.theorem #thm-ou-cauchy-endpoint-tilt-factorization lean="D5/S3/Analytic/Fourier/CauchyCompound/InteriorEndpointTilt.endpoint_tilt_factorization" title="端点与倾斜的正规方程分解"}

设 $L,U\in\mathbb R$ 且 $L<U$，$k,m,n$ 为自然数，$n\le k$，且 $A\in\mathbb R^{m\times n}$ 满足上述正规方程。则 $A=\mathcal O_m\mathcal I_n$。

:::

::: {.proof #pf-ou-cauchy-endpoint-tilt-factorization}

Gram 方程把响应式左侧化为 $A_{ij}N_{d_j}$，其中 $N_{d_j}>0$。端点值为 $p_s(U)=E_s$ 与 $p_s(L)=(-1)^sE_s$。因为 $j<k$，有 $k+i+d_j=2k-1+i-j$，所以左端点的符号乘积为 $-(-1)^i(-1)^j$。它与响应式中左端点前的负号相消。倾斜项仅在 $(0,0)$ 处出现，此时 $d_0=k-1$。逐列除以 $N_{d_j}$ 就得到所给乘积。

完整证明由 Lean 内核检查。

:::

带符号的钩形系数还要作两次基变换，并按行列分别乘以符号和尺度因子。记 $\kappa_s=\sqrt{2s+1}\binom{2s}{s}$，即区间 $(1,2)$ 上最高次项系数为正的正交归一 Legendre 多项式的最高次项系数。给定实方阵 $R\in\mathbb R^{m\times m}$ 与 $C\in\mathbb R^{n\times n}$，定义

$$
\begin{aligned}
D_{\mathrm{out}} &= \operatorname{diag}_{0\le i<m}\!\left(\frac{(-1)^i}{\kappa_{k+i}}\right),\\
D_{\mathrm{in}} &= \operatorname{diag}_{0\le j<n}\!\left((-1)^j\kappa_{d_j}\right),\\
G_k(R,A,C) &= D_{\mathrm{out}}(RAC)D_{\mathrm{in}}.
\end{aligned}
$$

::: {.theorem #thm-ou-cauchy-signed-third-minor lean="D5/S3/Analytic/Fourier/CauchyCompound/InteriorEndpointTilt.signed_third_minor" title="首个三阶子式的值与符号"}

设 $0<L<U$，自然数 $k\ge3$，且 $A\in\mathbb R^{3\times3}$ 是满足上述正规方程的首角块，行列指标均为 $0,1,2$。对任意 $a,b,c,d,e,f\in\mathbb R$，分别取单位下三角的残差变换和单位上三角的系数变换

$$
R=\begin{pmatrix}1&0&0\\a&1&0\\b&c&1\end{pmatrix},
\qquad
C=\begin{pmatrix}1&d&e\\0&1&f\\0&0&1\end{pmatrix}.
$$

令 $G=G_k(R,A,C)$，则

$$
\det G
=-\frac{8kU^2L^2N_k\, E_{k+1}E_{k+2}E_{k-2}E_{k-3}}
        {N_{k-1}N_{k-2}N_{k-3}}\,
  \prod_{i=0}^2\frac{\kappa_{k-1-i}}{\kappa_{k+i}}
<0.
$$

:::

::: {.proof #pf-ou-cauchy-signed-third-minor}

沿 $\mathcal O_3$ 的末列和 $\mathcal I_3$ 的末行展开。各自唯一的非零元都在指标 $0$ 处，余子式的符号均为正。两个行列式为

$$
\begin{aligned}
\det\mathcal O_3 &= 2E_{k+1}E_{k+2},\\
\det\mathcal I_3 &=
 -\frac{4kU^2L^2N_k\,E_{k-2}E_{k-3}}
        {N_{k-1}N_{k-2}N_{k-3}}.
\end{aligned}
$$

两次三角变换的行列式均为一。行符号与列符号的总乘积为一，只剩最高次项系数之比。将这些因子与 $\det\mathcal O_3\det\mathcal I_3$ 相乘即得公式。由 $0<L<U$ 和 $k\ge3$，负号后的因子全为正。

完整证明由 Lean 内核检查。

:::

同一对矩因子也控制较大矩形块的秩。

::: {.theorem #thm-ou-cauchy-signed-hooks-rank lean="D5/S3/Analytic/Fourier/CauchyCompound/InteriorEndpointTilt.signed_hooks_rank" title="有限带符号钩形块的秩"}

设 $0<L<U$，$k,m,n$ 为自然数，$3\le m$，$3\le n\le k$，且 $A\in\mathbb R^{m\times n}$ 满足上述正规方程。若 $R\in\mathbb R^{m\times m}$ 与 $C\in\mathbb R^{n\times n}$ 满足 $\det R\ne0$、$\det C\ne0$，则 $\operatorname{rank}G_k(R,A,C)=3$。

:::

::: {.proof #pf-ou-cauchy-signed-hooks-rank}

分解经过三维空间，所以 $\operatorname{rank}A\le3$。把 $A$ 限制到起始的三行三列，所得子矩阵为 $\mathcal O_3\mathcal I_3$。上面算出的两个因子行列式均非零，故 $\operatorname{rank}A\ge3$。两个带符号的对角矩阵以及完整的 $R,C$ 都可逆，因此秩保持为三。

完整证明由 Lean 内核检查。

:::

这三个结果适用于有限 Legendre 读出。物理移动窗口的恒等式、联合渐近谱及其余条目仍待形式化。[形式化请求 #2078](https://github.com/the-omega-institute/trureturing-requests/issues/2078)

## 耦合秩一算子束的严格谱比较 {#sec-ou-cauchy-coupled-rank-one-comparison}

若移动截断的有限 Gram 族可化为固定秩一项与带实参数的半正定项之和，就可以逐个比较同一排序位置的特征值。严格性取决于半正定项是否作用在生成秩一项的向量上。例如在 $\mathbb C^2$ 中，取 $a=(1,0)$ 和 $B=\operatorname{diag}(0,1)$，则 $Ba=0$，且 $aa^*+uB$ 的最大特征值在 $0\le u<1$ 时恒为 $1$。

::: {.theorem #thm-ou-cauchy-coupled-rank-one-comparison lean="D5/S3/SpectralTopology/HermitianRankOneStrictMonotonicity.eigenvalue_lt_of_pos" title="耦合秩一算子束的严格特征值比较"}

设 $E$ 是 $n$ 维复内积空间，$a\in E$，$B$ 是 $E$ 上的半正定复线性算子，且 $Ba\ne0$。对 $u\in\mathbb R$，设 $H(u)=aa^*+uB$，其中 $a^*$ 是映射 $z\mapsto za$ 的伴随。将自伴算子 $H(u)$ 的特征值按降序排列，按重数计，从 $0$ 开始编号，记为 $\lambda_k(u)$。固定 $0\le k<n$。若 $s,t\in\mathbb R$ 满足 $s<t$ 且 $\lambda_k(t)>0$，则 $\lambda_k(s)<\lambda_k(t)$。

:::

::: {.proof #pf-ou-cauchy-coupled-rank-one-comparison}

取 $H(s)$ 的前 $k+1$ 个正交归一特征向量张成的子空间，以及 $H(t)$ 的后 $n-k$ 个正交归一特征向量张成的子空间。两者维数之和为 $n+1$，故交中有单位向量 $x$。记 $q_u(x)=\langle x,H(u)x\rangle$。谱展开给出极小极大比较

$$
\lambda_k(s)\le q_s(x)\le q_t(x)\le\lambda_k(t).
$$

若两端相等，则 $(t-s)\langle x,Bx\rangle=0$。由于 $t-s>0$ 且 $B$ 半正定，按 $B$ 的特征向量展开即得 $Bx=0$。在第一个子空间中，每个特征值都至少为 $\lambda_k(s)$，而 $q_s(x)=\lambda_k(s)$，故 $x$ 属于 $H(s)$ 的 $\lambda_k(s)$ 特征空间。因此 $aa^*x=H(s)x=\lambda_k(s)x$。共同特征值为正，故 $x$ 是 $a$ 的非零倍数，这与 $Bx=0$ 及 $Ba\ne0$ 矛盾。

完整证明由 Lean 内核检查。

:::

应用于移动截断时，需先在同一内积空间中将所比较的高次子空间 Gram 算子识别为该算子束，其中 $a$ 与 $B$ 固定，并验证 $B$ 半正定及 $Ba\ne0$。届时，只要较大参数处对应排序位置的特征值为正，就得到该位置的严格比较。移动高次子空间的 Gram 识别、特征值的单重性、三次尺度渐近及两模态插入仍是开放步骤。[形式化请求 #2082](https://github.com/the-omega-institute/trureturing-requests/issues/2082)
