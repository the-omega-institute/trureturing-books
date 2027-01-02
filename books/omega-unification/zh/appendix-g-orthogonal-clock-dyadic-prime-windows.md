# 正交时钟临界尺度上以二的幂为中心的素数窗口 {#sec-ou-orthogonal-clock-dyadic-prime-windows}

以冻结的经典黎曼猜想为前提，实际素数 $2$ 相位重放所用的 Fejér 零点对平均判据，等价于以 $2^j$ 为中心的带符号素数窗口均方估计。傅里叶系数公式精确扣除了连续密度和位于窗口中心的共振素数幂。由 Brun–Titchmarsh 不等式，所有满足 $2^j\le T^2(\log T)/(\log\log T)^3$ 的中心对归一化均方的总贡献趋于零。重放迁移还可用绝对一阶矩判据，已知总贡献趋零的范围随之扩大。取 $K=(\log T)^2$ 时，窗口的相对宽度为 $O((\log T)^2/T)$。

## 陈述

采用[冻结的经典黎曼猜想](https://github.com/the-omega-institute/trureturing-books/blob/4ca5b428f3fe9ca72341491f45c74fd49ba4cc6e/books/omega-unification/zh/ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)作为前提。记 $\mathcal L=\log T$，令 $N(T)$ 按解析重数计数正纵坐标 $0<\gamma\le T$。设 $x_\gamma=\{\gamma\log 2/(2\pi)\}$，以 $\mu_T$ 表示这些相位的经验律，并令 $a_T=T/(2\pi N(T))$。[联合重放的傅里叶分辨率定理](https://github.com/the-omega-institute/trureturing-books/blob/6e563c4913d1515d304e1470320823c9598f2044/books/omega-unification/zh/appendix-g-orthogonal-clock-fourier-resolution.md#sec-ou-orthogonal-clock-fourier-resolution) 使用的参考密度 $w_T$ 具有傅里叶系数 $\widehat w_T(0)=1$，且对 $j\ne0$ 有 $\widehat w_T(j)=-a_T(\log 2)2^{-|j|/2}$。相位律采用 $e^{-2\pi i j x}$ 的傅里叶约定。

固定一个偶的非负 Schwartz 函数 $\phi$，其积分为一，傅里叶变换光滑且支撑于 $[-1,1]$。例如，将一个支撑于 $[-1/2,1/2]$ 的非零实偶光滑凸起函数作逆傅里叶变换，平方后归一化。实线上的傅里叶约定为 $\widehat f(v)=\int f(y)e^{-2\pi i v y}\,dy$。令 $K=K_T$ 满足 $K/\mathcal L\to\infty$ 和 $K/T\to0$。定义 $\phi_K(y)=K\phi(Ky)$、$F_K=\mathbf 1_{[0,1]}*\phi_K$ 和 $\Phi_K=\widehat F_K$，则 $\Phi_K(0)=1$，且 $\Phi_K$ 支撑于 $[-K,K]$。

对 $j\ge1$，令 $X=2^j$，并定义中心化的素数幂和

$$
P_T(j)=\int_{[1,\infty)} \frac{1}{\sqrt u}\,
\Phi_K\!\left(\frac{T}{2\pi}\log\frac{u}{X}\right)
\bigl(d\psi(u)-du\bigr)-\frac{\log 2}{\sqrt X},
\qquad
\psi(u)=\sum_{n\le u}\Lambda(n).
$$

只有 $Xe^{-2\pi K/T}\le u\le Xe^{2\pi K/T}$ 内的部分有贡献。最后一项扣除中心原子 $n=X$。

**定理。** 当 $T$ 充分大时，对所有整数 $j\ge1$ 一致成立

$$
\widehat\mu_T(j)-\widehat w_T(j)
   =-a_T\,\overline{P_T(j)}+O_\phi(K^{-1}+T^{-1}).
$$

特别地，以下两个条件等价。

1. 对任意固定的 $A\ge1$，令 $B=\lfloor A\mathcal L\rfloor$。次数为 $2B$ 的 Fejér 核在有序零点对上的平均满足
   $N(T)^{-2}\sum_{0<\gamma,\gamma'\le T} K_{2B}(x_\gamma-x_{\gamma'})=1+o(\mathcal L^{-1})$，其中 $K_b(u)=(b+1)^{-1}|\sum_{\ell=0}^b e^{2\pi i\ell u}|^2$。
2. 对任意固定的 $A\ge1$，

   $$
   \frac1{\mathcal L}\sum_{1\le j\le A\mathcal L}|P_T(j)|^2\longrightarrow0 .
   $$

任意满足上述假设的 $\phi,K$ 都给出相同的归零判据。对平均条件足以在指定的中点模型中，将均匀相位下的重放结论转到临界尺度 $n^{p-1}\asymp\mathcal L$ 的实际相位律。

**已经控制的频带。** 取 $K=\mathcal L^2$。对任意满足 $2^{M_T}=o(T^2\mathcal L/(\log\mathcal L)^2)$ 的整数截断 $M_T\ge0$，归一化和 $\mathcal L^{-1}\sum_{1\le j\le M_T}|P_T(j)|^2$ 趋于零。因此，上述第二个条件可从 $j>M_T$ 开始求和。例如，可取

$$
M_T=\left\lfloor
\frac{2\mathcal L+\log\mathcal L-3\log\log\mathcal L}{\log 2}
\right\rfloor .
$$

**重放的一阶矩判据。** 在同一临界尺度上取 $K=\mathcal L^2$，以下条件已足够。

$$
\frac1{\mathcal L}\sum_{J_T<j\le A\mathcal L}|P_T(j)|\longrightarrow0
\qquad\text{对每个固定的 } A\ge1,
\qquad
J_T=\left\lfloor
\frac{2\mathcal L+2\log\mathcal L-3\log\log\mathcal L}{\log 2}
\right\rfloor .
$$

直到 $J_T$ 的各频率对归一化一阶矩的总贡献趋于零。在两种判据的剩余频带内，加权离散和均可只取素数，并保留 $P_T(j)$ 定义中的同一连续项扣除。这里沿用 [Ford、Soundararajan 和 Zaharescu 第 2 节](https://arxiv.org/html/0805.2745v3#S2.p5) 的平滑窗口方法。等价判据使用离散中心 $2^j$ 上的平方和，已控制的频带则利用了这些中心的等比间距。

## 从零点的精确截断到局部素数和

记 $\xi=\log X$，置 $H(t)=F_K(t/T)e^{i\xi t}$。由 Riemann–von Mangoldt 公式及共轭对称性，从 $t$ 起长度为 $v\ge1$ 的区间内，有符号零点纵坐标的计数为 $O((v+1)\log(2+|t|+v))$。对任意固定的 $N$，$F_K(t/T)$ 和 $\mathbf 1_{(0,T]}(t)$ 的差至多为

$$
C_{\phi,N}\left[(1+K|t|/T)^{-N}
               +(1+K|t-T|/T)^{-N}\right]
$$

因为卷积误差可由 $\phi$ 越过指示区间最近端点的尾积分控制。围绕每个端点，对有符号零点按倍增距离分组，最内层半径为 $T/K\ge1$，所得总误差为 $O_\phi(T\mathcal L/K)$。例如，距离与 $2^dT/K$ 同阶的一层至多贡献常数倍的 $2^{-Nd}(2^dT/K+1)(\mathcal L+d+1)$，这些界可求和。指定半开区间内的端点重数也包含在同一估计中。因此

$$
\sum_{0<\gamma\le T}e^{i\xi\gamma}
 =\sum_\gamma H(\gamma)+O_\phi(T\mathcal L/K).
$$

显式公式采用角频率变换 $\mathscr H(v)=\int H(t)e^{-ivt}\,dt$。于是 $\mathscr H(v)=T\Phi_K(T(v-\xi)/(2\pi))$。当 $2\pi K/T<\log2$ 时，对所有 $j\ge1$，其支撑均在正半轴。光滑紧支撑使 $H$ 延拓为整函数，且在每个固定的水平带内快速衰减。将冻结的黎曼猜想用于 [Carneiro 和 Milinovich 的引理 4](https://arxiv.org/pdf/2403.17803v1#page=5)，并将其傅里叶变换换算为角频率约定，得到

$$
\sum_\gamma H(\gamma)
=H(-i/2)+H(i/2)
 +\frac1{2\pi}\int_{\mathbb R} H(t)G_\Gamma(t)\,dt
 -\frac1{2\pi}\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\mathscr H(\log n),
$$

其中 $G_\Gamma(t)=\Re(\Gamma'/\Gamma)(1/4+it/2)-\log\pi$。因支撑为正，负频率的素数项为零。[复 Hopf 读数的素数幂求值](https://github.com/the-omega-institute/trureturing-books/blob/4ca5b428f3fe9ca72341491f45c74fd49ba4cc6e/books/omega-unification/zh/appendix-g-native-path-mixture-recovery.md) 使用同一个角频率公式。

在 $-i/2$ 处作傅里叶反演，得到 $H(-i/2)=(2\pi)^{-1}\int_0^\infty e^{v/2}\mathscr H(v)\,dv$。换元 $u=e^v$ 后，这恰好等于 $(2\pi)^{-1}\int_1^\infty u^{-1/2}\mathscr H(\log u)\,du$。所以该极点项给出素数和的连续背景，归一化因子也完全一致。由傅里叶反演及 $\int |\Phi_K|\ll\log(2K)$，另一极点项满足 $|H(i/2)|\ll_\phi X^{-1/2}\log(2K)$。该积分界来自 $|\widehat{\mathbf 1}_{[0,1]}(v)|\le\min(1,1/(\pi |v|))$ 和 $|\widehat\phi|\le1$。

对伽马项，由 Stirling 估计及 $\Re z=1/4$ 上的光滑性，有 $|G_\Gamma(t)|\ll\log(2+|t|)$ 且 $|G_\Gamma'(t)|\ll(1+|t|)^{-1}$。窗口 $F_K(t/T)$ 的导数为 $(K/T)[\phi(Kt/T)-\phi(K(t-T)/T)]$，其绝对值对权重 $\log(2+|t|)$ 的积分为 $O_\phi(\mathcal L)$。窗函数与 $G_\Gamma'$ 的乘积也有绝对积分界 $O_\phi(\mathcal L)$，因为在 $|t|\le2T$ 时有 $0\le F_K\le1$，外侧则快速衰减。对振荡因子 $e^{i\xi t}$ 分部积分，伽马项积分为 $O_\phi(\mathcal L/\xi)$，该界在 $\xi\ge\log2$ 上一致。

得到的素数项为 $-T/(2\pi)$ 乘以 $P_T(j)+(\log2)/\sqrt X$。将精确截断的零点和除以 $N(T)$ 并取共轭，得到 $\widehat\mu_T(j)$。中心项 $X$ 在这一归一化下给出 $\widehat w_T(j)$。精确截断的误差变为 $O_\phi(K^{-1})$。由于 $N(T)\asymp T\mathcal L$、$\xi\ge\log2$ 且最终 $K<T$，另外两项合为 $O_\phi(T^{-1})$。这给出所述系数公式、符号和误差界。

## 从傅里叶系数到对平均

记 $e_T(j)=\widehat\mu_T(j)-\widehat w_T(j)$。对每个固定的 $A$，系数公式推出

$$
\left|\left(\mathcal L\sum_{1\le j\le A\mathcal L}|e_T(j)|^2\right)^{1/2}
 -(\mathcal L a_T)\left(
       \frac1{\mathcal L}\sum_{1\le j\le A\mathcal L}|P_T(j)|^2
       \right)^{1/2}\right|
 \ll_{\phi,A} \frac{\mathcal L}{K}+\frac{\mathcal L}{T}.
$$

这一步应用欧几里得范数的反三角不等式。因 $\mathcal L a_T\to1$，两种平方和归零条件等价。比较两种可用平滑的系数公式，在同一归一化素数和范数下，它们的差也有界于 $O_{\phi_1,\phi_2,A}(\mathcal L/K_1+\mathcal L/K_2+\mathcal L/T)$。

对给定的 $B$，Fejér 对平均减一，等于非零频率上 $|\widehat\mu_T(j)|^2$ 以 $(1-|j|/(2B+1))_+$ 加权之和。参考密度满足 $\sum_{j\ne0}|\widehat w_T(j)|^2=O(\mathcal L^{-2})$。由加权欧几里得范数的三角不等式，用 $e_T(j)$ 替代经验系数，不改变“加权平方和乘以 $\mathcal L$ 后趋零”的判定。权重在 $|j|\le B$ 时至少为 $1/2$，在 $2B$ 之后为零。对 $\mathcal L$ 的每个固定倍数分别使用此界，再用共轭对称性，即得其与上述不加权条件的等价性。

## 均方趋零的频带

记 $h_T=\lfloor2(\mathcal L-3\log\mathcal L)/\log2\rfloor$。[已有的 Landau 估计](https://github.com/the-omega-institute/trureturing-books/blob/6e563c4913d1515d304e1470320823c9598f2044/books/omega-unification/zh/appendix-g-orthogonal-clock-fourier-resolution.md#sec-ou-orthogonal-clock-fourier-resolution) 给出 $\sum_{1\le j\le h_T}|e_T(j)|=O(\mathcal L^{-2})$。这一界的平方控制平方和，因此 $\mathcal L\sum_{1\le j\le h_T}|e_T(j)|^2\to0$。由同一欧几里得范数比较，$\mathcal L^{-1}\sum_{1\le j\le h_T}|P_T(j)|^2$ 也趋于零。这同时处理了 $M_T\le h_T$ 的情况。

对其余部分固定 $A\ge1$，取 $h_T<j\le A\mathcal L$，故 $X>T^2/\mathcal L^6$ 且 $\log X\le A\mathcal L\log2$。写 $v(u)=(T/(2\pi))\log(u/X)$。在 $\Phi_K$ 的支撑内分出 $|v|\le1$ 及各层 $V/2<|v|\le V$，其中 $V=2,4,\ldots$，至 $V\ge K$ 为止。由 $|\Phi_K(v)|\le\min(1,1/(\pi|v|))$，各块的核绝对值为 $O(X^{-1/2}/V)$，首块以 $V=1$ 计。相应的外包区间 $[Xe^{-2\pi V/T},Xe^{2\pi V/T}]$ 长度为 $Y\asymp XV/T$，且在 $T$ 充分大时落在 $[X/2,2X]$ 内。

对每个指数 $m\ge2$，将中值定理用于 $u^{1/m}$，可知外包区间内整 $m$ 次幂的数目至多为 $1+O(VX^{1/m}/T)$。共有 $O_A(\mathcal L)$ 个可能的指数，每个 von Mangoldt 权重至多 $O_A(\mathcal L)$。对各块求和，指数至少为二的素数幂贡献（扣除前含共振原子）为

$$
O_A\!\left(\mathcal L^2\left(\frac{\log(2K)}{T}+\frac1{\sqrt X}\right)\right).
$$

这一估计控制各块绝对值之和，故也适用于移除原子后的贡献。该界在 $h_T<j\le A\mathcal L$ 上一致趋于零。因此，以仅对素数求和并扣除连续积分的版本代替 $P_T(j)$，使高频段的归一化欧几里得范数改变 $o(1)$。

对素数项，应用短区间的 [Brun–Titchmarsh 不等式](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/#bti)，即 $\pi(x+y)-\pi(x)\ll y/\log y$。这里 $Y\gg T/\mathcal L^6$ 且 $\log Y\gg\mathcal L$，所以外包区间内的 $\log p$ 之和为 $O_A(Y)$，因为每一项 $\log p=O_A(\mathcal L)$。端点若恰为素数，另计的贡献至多 $O_A(\mathcal L)$，仍被此界吸收。连续测度的质量为 $Y$。故每块中素数与连续测度的绝对贡献之和为 $O_A(\sqrt X/T)$。一共 $O(\log(2K))$ 块。取 $K=\mathcal L^2$，在该频带上一致得到 $|P_T(j)|\ll_A \sqrt X\log\mathcal L/T+o(1)$。对平方求和得到

$$
\frac1{\mathcal L}\sum_{h_T<j\le M_T}|P_T(j)|^2
\ll_A \frac{2^{M_T}(\log\mathcal L)^2}{T^2\mathcal L}+o(1).
$$

由 $M_T$ 的增长假设，对某个固定的 $A$ 有 $M_T\le A\mathcal L$，而 $2^j$ 求和至 $M_T$ 至多为 $2^{M_T+1}$。这就证明了所述的频带结论。固定 $A>2/\log2$ 时，仍有一个长度随 $T$ 增长的待估计频带。

## 重放的绝对一阶矩条件

在 $1\le j\le h_T$，由 Cauchy–Schwarz 不等式和该频带的均方界，归一化一阶矩趋于零。在 $h_T<j\le J_T$，用同一逐中心估计并计入高次素数幂界，得到

$$
\frac1{\mathcal L}\sum_{h_T<j\le J_T}|P_T(j)|
\ll \frac{2^{J_T/2}\log\mathcal L}{T\mathcal L}+o(1)
=o(1).
$$

这里等比和的公比为 $\sqrt2$，且 $2^{J_T}\le T^2\mathcal L^2/(\log\mathcal L)^3$。因此，从 $j>J_T$ 开始的一阶矩判据与从 $j>h_T$ 开始的版本等价。

对于 $n^{p-1}\asymp\mathcal L$ 和任意固定的 $A\ge1$，考虑正整数 $j$ 上的实测矩表达式 $n^{p-1}\sum_{j\le A\mathcal L}|e_T(j)|/j$。由 Landau 界，直到 $h_T$ 的各项总贡献为 $O(\mathcal L^{-1})$。其余各项的 $n^{p-1}/j$ 有正的上下界，常数由尺度界和 $A$ 决定。系数公式表明，这部分与 $a_T n^{p-1}\sum_{h_T<j\le A\mathcal L}|P_T(j)|/j$ 的差的绝对值至多为 $O_{\phi,A}(\mathcal L/K+\mathcal L/T)$。由于 $a_T\asymp\mathcal L^{-1}$，这就给出它与每个固定倍数内的归一化一阶矩趋零的等价关系。对正整数 $A$ 选取严格递增且趋于无穷的高度阈值，使上述实测矩表达式在第 $A$ 个阈值后的所有高度上至多为 $1/A$。在相继阈值之间使用相应的次数 $\lfloor A\mathcal L\rfloor$。该次数与 $n^{p-1}$ 的比趋于无穷。反过来，如果某个满足这一比值条件的频带上实测矩表达式趋零，由非负性可知在每个固定倍数的频带内也趋零。由傅里叶分辨率定理中的实测矩蕴含关系，在指定的中点预算下，均匀相位的最优重放概率就迁移到实际相位律。由 Cauchy–Schwarz 不等式，均方判据蕴含这一阶矩判据。

## 普通素数短区间的一个充分估计

令 $G(u)=\psi(u)-u$。作变量替换 $v=(T/(2\pi))\log(u/X)$ 并用 Stieltjes 分部积分，可将素数积分写成

$$
-X^{-1/2}\int_{-K}^K
 e^{-\pi v/T}\left(\Phi'_K(v)-\frac{\pi}{T}\Phi_K(v)\right)
       \bigl(G(Xe^{2\pi v/T})-G(X)\bigr)\,dv.
$$

分部积分将右连续的 $G$ 在中心跳跃两侧作为同一个 Stieltjes 测度处理。减去常量 $G(X)$ 不改变这一测度。支撑的两个端点上 $\Phi_K$ 为零，故没有端点项。在支撑上有导数界 $O_\phi((1+|v|)^{-1})$。为此对定义 $\Phi_K$ 的乘积求导，并在 $|v|\ge1$ 时对 $\int_0^1(-2\pi i y)e^{-2\pi i v y}\,dy$ 按 $y$ 分部积分一次。由 Cauchy–Schwarz 不等式，当 $K=\mathcal L^2$、$M_T$ 取前述显式值时，对每个固定 $A\ge1$，以下条件足以处理剩余频带。

$$
\frac{\log(2K)}{\mathcal L}\!
\sum_{M_T<j\le A\mathcal L}2^{-j}
 \int_{-K}^{K}
 \frac{|G(2^j e^{2\pi v/T})-G(2^j)|^2}{1+|v|}\,dv
 \longrightarrow 0 .
$$

因 $\sum_{j>M_T}2^{-j}\to0$，扣除的中心原子具有趋零的归一化平方和。[Ford、Soundararajan 和 Zaharescu 的猜想 4](https://arxiv.org/html/0805.2745v3#Thmconjecture4) 所要求的一致短区间估计可推出这个充分条件。当 $j\le A\mathcal L$ 时，取 $0<\varepsilon<1/(A\log2)$，则一致有 $\mathcal L^2/T=o(X^{-\varepsilon})$。较小端点与 $X$ 同阶，且在 $v<0$ 时用它作基点。本频带内 $\log\log X=\log\mathcal L+O_A(1)$，故该猜想一致给出中心化增量除以 $2^{j/2}$ 为 $o(1/\log\mathcal L)$。带权积分与因子 $\log(2K)$ 共损失 $O((\log\mathcal L)^2)$，中心个数为 $O_A(\mathcal L)$。

Ford、Soundararajan 和 Zaharescu 的[猜想 3](https://arxiv.org/html/0805.2745v3#Thmconjecture3)也直接蕴含均方判据。对每个固定的 $A'>1$，该猜想在 $T^2/\mathcal L^5\le X\le T^{A'}$ 上一致将精确截断的指数和控制为 $o(T)$。取 $A'>\max(1,A\log2)$ 即覆盖整个剩余频带。除以 $N(T)$ 并扣除参考系数后，一致得到 $o(\mathcal L^{-1})$。把它的平方在 $O_A(\mathcal L)$ 个中心上相加即得结论。这些离散中心所需的估计仍是开放问题。[Goldston–Montgomery 对相关框架](https://doi.org/10.1007/978-1-4612-4816-3_10) 中的连续中心积分见 [Chan 第 1 节](https://arxiv.org/pdf/math/0206292#page=1)。将这类估计用于离散中心 $2^j$ 还需要一个采样估计。

## 同一高度下的对相关判据

对实数 $X>0$，置 $S_T(X)=\sum_{0<\gamma\le T}X^{i\gamma}$。对 $\beta\ge1$，使用 [Ford、Soundararajan 和 Zaharescu 第 2 节引理 1](https://arxiv.org/html/0805.2745v3#Thmlemma1) 中的形状因子

$$
G_\beta(X,T)=
\sum_{0<\gamma,\gamma'\le T}
\frac{4\beta^2 X^{i(\gamma-\gamma')}}{4\beta^2+(\gamma-\gamma')^2}.
$$

文献中的 (2.5) 对 $1\le\beta\le T$ 在不同高度上取最大值。以下估计只使用高度 $T$ 的原始样本。当 $\beta=o(T/\mathcal L)$ 时，其误差项为 $o(T)$。

$$
|S_T(X)|\le
\left(\frac{3T}{2\pi\beta}G_\beta(X,T)\right)^{1/2}
+\frac{2N(T)\beta}{\pi T}.
$$

具体地，置 $q_\beta(y)=\beta/(\pi(\beta^2+y^2))$ 以及 $f(y)=\sum_{0<\gamma\le T}X^{i\gamma}q_\beta(y-\gamma)$。由 Poisson 核的傅里叶变换，$q_\beta*q_\beta=q_{2\beta}$。展开范数平方便得 $\|f\|_2^2=G_\beta(X,T)/(2\pi\beta)$，所以形状因子非负。将 $f$ 在 $[-T,2T]$ 上积分。对每个纵坐标，平移后的核在区间之外的两侧尾部距该坐标均至少为 $T$。对 $\beta/(\pi y^2)$ 积分，知每侧质量至多 $\beta/(\pi T)$。因此该积分与 $S_T(X)$ 相差至多 $2N(T)\beta/(\pi T)$。在长度为 $3T$ 的区间上应用 Cauchy–Schwarz 不等式即得所述界。推导允许重数，也包含上端点。

因此，对每个固定的 $A\ge1$，若存在 $\beta=\beta(T,A)\ge1$ 且 $\beta\mathcal L/T\to0$，使以下条件成立，则均方判据成立。

$$
\frac{1}{\mathcal L}\sum_{M_T<j\le A\mathcal L}
\frac{G_\beta(2^j,T)}{\beta T}\longrightarrow0 .
$$

$S_T$ 的界给出 $\mathcal L^{-1}\sum_{M_T<j\le A\mathcal L}|S_T(2^j)/T|^2=o(1)$。由于 $T/N(T)\asymp\mathcal L^{-1}$，扣除参考系数并加回低频带，即得均方判据。对于重放的一阶矩判据，只需在求和中用 $G_\beta(2^j,T)/(\beta T)$ 的平方根，并从 $J_T$ 以上开始。同一不等式给出所需的 $|S_T(2^j)|/T$ 平均界。系数公式将它转到 $|P_T(j)|$，因为 $(\log2)2^{-j/2}$ 的贡献趋于零，而每个误差项除以 $a_T$ 后为 $O_\phi(\mathcal L/K+\mathcal L/T)$。

这两个条件均可用通常的形状因子 $\mathscr D(X,T)=G_1(X,T)/N(T)$ 表述，只在同一高度改变中心。对 $e^{iu(\gamma-\gamma')}$ 作指数权积分得到

$$
\begin{aligned}
\frac{G_\beta(X,T)}{N(T)}
&=\mathscr D(X,T)+(1-\beta^2)\beta\int_0^\infty
   e^{-2\beta u}\,\Delta_u\mathscr D(X,T)\,du,\\
\Delta_u\mathscr D(X,T)&=\mathscr D(Xe^u,T)+\mathscr D(Xe^{-u},T)-2\mathscr D(X,T).
\end{aligned}
$$

核对因子 $1-\beta^2$ 时，令 $d=\gamma-\gamma'$，在全实线上以 $\beta e^{-2\beta|u|}$ 为权积分 $e^{iud}$，结果为 $4\beta^2/(4\beta^2+d^2)$。再乘 $4/(4+d^2)$ 并与中心项合并，得到式中同一 $\beta$ 权重。令 $\langle\cdot\rangle_A$ 表示在 $M_T<j\le A\mathcal L$ 上代入 $X=2^j$ 后求和，再除以 $\mathcal L$。若 $\beta/\mathcal L\to\infty$、$\beta\mathcal L/T\to0$，并有

$$
\big\langle\mathscr D(X,T)\big\rangle_A=O_A(1),
\qquad
\left\langle\beta\int_0^\infty e^{-2\beta u}
         (-\Delta_u\mathscr D(X,T))_+\,du\right\rangle_A
         =o\big((\beta\mathcal L)^{-1}\big),
$$

则将恒等式乘以 $N(T)/(\beta T)\asymp\mathcal L/\beta$，即得到 $G_\beta$ 的所需上界。因为 $1-\beta^2\le0$，只需控制对称差的负部。积分只需估到 $r=\log(\beta\mathcal L)/\beta$。在 $r$ 之外，由 $\mathscr D$ 的非负性，$(-\Delta_u\mathscr D(X,T))_+\le2\mathscr D(X,T)$，故省略部分至多为 $(\beta\mathcal L)^{-2}\langle\mathscr D(X,T)\rangle_A$。

例如，在 $0\le u\le3\log\mathcal L/\mathcal L$ 上先对负部取最大值，再对中心平均。若其量级为 $o(\mathcal L^{-2})$，且 $\mathscr D(X,T)$ 满足上面所述的平均界，就已足够。令 $\beta/\mathcal L$ 足够缓慢地趋于无穷，使 $\beta\mathcal L$ 乘该平均最大值后仍趋于零，并要求 $\beta\le\mathcal L^2$。这时 $r\le3\log\mathcal L/\mathcal L$。主阶渐近式 $\mathscr D\sim1$ 本身没有给出所需速率。

## 在每个二幂中心附近取平均

取 $K=\mathcal L^2$。对 $|v|\le1$，将变换自变量中的中心 $X=2^j$ 换为 $Xe^{v/T}$。扣除原子 $X$ 时使用平移后的核值，定义

$$
P_T(j;v)=
\int_{[1,\infty)}u^{-1/2}\Phi_K\!\left(\frac{T}{2\pi}\log\frac{u}{X}-\frac{v}{2\pi}\right)(d\psi(u)-du)
-\frac{\log2}{\sqrt X}\Phi_K\!\left(-\frac{v}{2\pi}\right).
$$

特别地，$P_T(j;0)=P_T(j)$。当 $q=1$ 或 $q=2$ 时，下面三个条件互相等价，且各条件均要求对每个固定的 $A\ge1$ 成立。

$$
\begin{aligned}
&\frac1{\mathcal L}\sum_{1\le j\le A\mathcal L}|P_T(j;0)|^q\longrightarrow0,\\
&\frac1{\mathcal L}\sum_{1\le j\le A\mathcal L}\frac12\int_{-1}^{1}|P_T(j;v)|^q\,dv\longrightarrow0,\\
&\frac1{\mathcal L}\sum_{1\le j\le A\mathcal L}
   \left|\frac12\int_{-1}^{1}P_T(j;v)\,dv\right|^q\longrightarrow0.
\end{aligned}
$$

中心取值范围的相对宽度为 $O(1/T)$。最后一个条件先取复平均，再取绝对值，可用单个傅里叶核求值。$\Phi_K(w-v/(2\pi))$ 在 $-1\le v\le1$ 上的平均，是 $F_K(y)k(y)$ 在 $w$ 处的傅里叶变换，其中 $k(y)=\sin y/y$、$k(0)=1$。这是因为在上述实线傅里叶约定下，$e^{ivy}$ 对 $dv/2$ 积分得到 $k(y)$。扣除的中心原子也用同一个平均核在 $w=0$ 处求值。

为证明这些结论，记 $c_j=(\log2)/(2\pi\sqrt{2^j})$，定义右连续的累积和 $Z_j(t)=S_t(2^j)+c_j t$，其中 $S_t(X)=\sum_{0<\gamma\le t}X^{i\gamma}$。其调制和为

$$
U_t(j,v)=\int_{(0,t]}e^{ivs/t}\,dZ_j(s).
$$

在系数公式的证明中将频率改为 $\log X+v/T$，得到 $U_T(j,v)/T=-P_T(j;v)/(2\pi)+O_\phi(\mathcal L/K+\mathcal L/T)$，在 $|v|\le1$ 和 $j\ge1$ 上一致成立。频率支撑仍完全为正，截断误差与伽马项估计仍适用。平滑和中的原子项使用 $\Phi_K(-v/(2\pi))=(\int_0^1 e^{ivs}\,ds)\widehat\phi(-v/(2\pi K))$。由于 $\widehat\phi(0)=1$ 且 $\widehat\phi$ 光滑，除以 $T$ 后将最后的因子换成一，仅产生 $O_\phi(K^{-1})$ 的误差。上述误差趋零，使三种归一化范数各改变 $o(1)$。

证明点值条件蕴含绝对值平均时，固定 $A$，记 $\|a\|_{q,T}=(\mathcal L^{-1}\sum_{1\le j\le A\mathcal L}|a_j|^q)^{1/q}$。置 $t_0=T/\mathcal L$。点值条件给出在 $t_0\le t\le T$ 上一致成立的 $\|Z(t)\|_{q,T}=o(t)$。这是因为 $A\log T\le2A\log t$，可在高度 $t$ 上使用倍数 $2A$ 的条件。较小的 $t$ 由零点计数给出 $\|Z(t)\|_{q,T}\ll_A t\log(2+t)$。当 $0<t<1$ 时仅有线性项，也满足此界。Stieltjes 分部积分给出

$$
U_T(j,v)=e^{iv}Z_j(T)-\frac{iv}{T}\int_0^T e^{ivs/T}Z_j(s)\,ds.
$$

在 $t_0$ 处分段，积分的范数至多为 $O_A(t_0^2\log(2+t_0))+o(T^2)=o(T^2)$。故积分项对 $\|U_T(\cdot,v)\|_{q,T}$ 的贡献在 $|v|\le1$ 上一致为 $o(T)$。再用 Jensen 不等式即得绝对值平均蕴含复平均。

反向证明时，置 $k(s)=\frac12\int_{-1}^{1}e^{ivs}\,dv$，并记 $\bar U_t(j)=\frac12\int_{-1}^{1}U_t(j,v)\,dv$。于是

$$
\bar U_t(j)=k(1)Z_j(t)-\frac1t\int_0^t k'(s/t)Z_j(s)\,ds .
$$

这里 $k(1)=\sin1>1/2$，且 $\sup_{0\le s\le1}|k'(s)|\le\frac12\int_{-1}^1|v|\,dv=1/2$。令 $b=(2\sin1)^{-1}<1$，并令 $F(t)=\int_0^t\|Z(s)\|_{q,T}\,ds$。根据前面的频带比较，复平均条件在 $t_0\le t\le T$ 上一致给出 $\|\bar U_t\|_{q,T}=o(t)$。三角不等式因此给出 $\|Z(t)\|_{q,T}\le\epsilon_T t+bF(t)/t$，其中 $\epsilon_T=k(1)^{-1}\sup_{t_0\le t\le T}\|\bar U_t\|_{q,T}/t\to0$。特别地，

$$
F'(t)\le\epsilon_T t+\frac{bF(t)}t.
$$

关于 $F'$ 的不等式几乎处处成立。积分 $(t^{-b}F(t))'\le\epsilon_Tt^{1-b}$，得

$$
\frac{F(T)}{T^2}\le
\frac{F(t_0)}{T^2}\left(\frac{T}{t_0}\right)^b+\frac{\epsilon_T}{2-b}
\ll_A\mathcal L^{b-1}+\epsilon_T.
$$

最后一条界用到 $F(t_0)=O_A(t_0^2\log(2+t_0))$。从 $\bar U_T$ 的公式应用逐点范数界，得到 $\|Z(T)\|_{q,T}/T\ll_A\mathcal L^{b-1}+\epsilon_T=o(1)$。即使 $T$ 恰为零点纵坐标，这一步仍成立。因此逆推只使用从 $T/\log T$ 到 $T$ 的高度截断。

在这些等价条件中，$q=1$ 时可省去 $j\le J_T$，$q=2$ 时可省去 $j\le M_T$，其中截点取前文的显式值。反向证明只在高度 $T$ 保留的频带上取范数。两个截点最终都单调不减，故在任意 $t_0\le t\le T$ 上，每个保留的 $j$ 仍处于对应的尾部。同一证明就能恢复这些尾部的点值条件，再加回已控制的点值项，即得完整条件。指数至少为二的素数幂贡献的估计也对 $|v|\le1$ 一致成立，因为支撑在原变换变量中至多向外扩展 $1/(2\pi)$，核在该支撑内仍一致受常数倍的 $(1+|w|)^{-1}$ 控制。因此剩余窗口及其平均均可只对素数求和，并扣除相同的连续项。

## 同一中心上的加法素数窗口

记平均核为 $\Theta_K=\widehat{F_K k}$，令 $X=2^j$。复平均判据可改用普通加法区间。具体地，对固定 $A$，以下公式在 $1\le j\le A\mathcal L$ 上一致成立。

::: {.theorem #thm-ou-dyadic-additive-prime-windows title="二幂中心的加法素数窗口" status="written-proof" proof="pf-ou-dyadic-additive-prime-windows" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4853"}

采用上文的冻结经典黎曼猜想前提、$K=\mathcal L^2$、窗口定义及傅里叶约定。对每个固定的 $A\ge1$，以下估计在 $1\le j\le A\mathcal L$ 上一致成立。

$$
\begin{aligned}
\frac12\int_{-1}^1 P_T(j;v)\,dv
&=C_T(j)+O_{A,\phi}(\mathcal L^2 K^2/T),\\
C_T(j)
&=\frac1{\sqrt X}\sum_{m\ge2}\Lambda(m)
    \Theta_K\!\left(\frac{T(m-X)}{2\pi X}\right)
-\frac{2\pi\sqrt X}{T}F_K(0)
-\frac{\log2}{\sqrt X}\Theta_K(0).
\end{aligned}
$$

此外，对 $q=1$ 或 $q=2$，$P_T(j;0)$ 的归一化 $q$ 次幂和趋零，当且仅当 $C_T(j)$ 的归一化 $q$ 次幂和趋零，两者均要求对每个固定的 $A\ge1$ 成立。

:::

::: {.proof #pf-ou-dyadic-additive-prime-windows}

取 $K=\mathcal L^2$ 时误差为 $o(1)$。在所需的尾部频带上，指数至少为二的素数幂仍可用前面的界控制，因此可以只对素数求和，同时省去末项。支撑区间的长度为 $O(XK/T)$。连续项保留精确值 $F_K(0)=\int_0^K\phi(y)\,dy$。

为证明一致估计，以 $\alpha=2\pi/T$ 引入加法变量 $z=(u-X)/(\alpha X)$，并置

$$
g(z)=\alpha^{-1}\log(1+\alpha z),\qquad
a(z)=(1+\alpha z)^{-1/2},\qquad
D(z)=a(z)\Theta_K(g(z))-\Theta_K(z).
$$

当 $T$ 充分大时，两项的支撑都在 $|z|\le2K$ 内，且由 $X\ge2$，该范围对应 $u>1$。对 $0\le m\le2$，函数 $y^mF_K(y)k(y)$ 及其一阶导数的 $L^1$ 范数一致有界。估计导数时，使用 $F_K'(y)=\phi_K(y)-\phi_K(y-1)$、$k,k'$ 有界以及这两个平移核的矩有界。对傅里叶积分作分部积分，得到 $|\Theta_K^{(m)}(z)|\ll_\phi(1+|z|)^{-1}$。在 $|z|\le2K$ 上，$|g(z)-z|\ll z^2/T$、$|a(z)g'(z)-1|\ll |z|/T$、$|a'(z)|\ll1/T$。从 $z$ 到 $g(z)$ 的线段上，$1+|z|$ 至多改变一个绝对常数倍。对差值求导，再对 $\Theta_K'$ 用中值估计，得到 $|D'(z)|\ll_\phi(1+|z|)/T$，进而 $\int|D'(z)|\,dz\ll_\phi K^2/T$。

两个中心化积分之差为 $X^{-1/2}\int D(z)\,dG(X(1+\alpha z))$，其中 $G(u)=\psi(u)-u$。结合 RH 下的界 $|G(u)|\ll\sqrt u\log^2(2u)$ 及支撑上 $u$ 与 $X$ 同阶，Stieltjes 分部积分给出 $O_A(\mathcal L^2\int|D'(z)|\,dz)$。紧支撑保证端点项为零。最后，由傅里叶反演，加法核的连续积分等于 $2\pi\sqrt X/T$ 乘以 $\int\Theta_K(z)\,dz=F_K(0)k(0)=F_K(0)$。两种变量下被扣除的原子，都在 $z=0$ 处取同一个核值。

由前面的局部平均等价性，以及一致误差在归一化范数中趋于零，得到所述等价结论。

:::

## 连续中心上的区间方差会漏掉什么

这个例子可以保留实际素数的支撑。置 $X_j=2^j$ 和 $D_j=\sqrt{X_j}(\log X_j)^3$。令 $W_j$ 为区间 $(X_j,X_j+D_j]$ 内素数的 $\log p$ 之和。在 RH 下，$W_j=D_j+O(\sqrt{X_j}(\log X_j)^2)>0$ 对充分大的 $j$ 成立。由[经典 von Koch 界](https://arxiv.org/html/0805.2745v3#Thmconjecture4)，有 $\psi(u)=u+O(\sqrt u\log^2 u)$。对 $O(\log u)$ 个可能的指数 $m\ge2$，每个至多有 $\sqrt u$ 个底数，每项权重至多 $\log u$，所以 $\psi(u)-\sum_{p\le u}\log p=O(\sqrt u\log^2 u)$。在区间两个端点使用所得的素数估计。取充分大的 $j_0$，置

$$
\eta=\sum_{j\ge j_0}\frac{\sqrt{X_j}}{W_j}
\sum_{X_j<p\le X_j+D_j}(\log p)\,\delta_p .
$$

将 $\eta$ 加到 $d\psi$ 上，使这些素数的权重乘以 $1+O((\log p)^{-3})$，指数至少为二的素数幂权重保持原值。该扰动满足

$$
\eta([1,Y])=O(\sqrt Y),\qquad
\int_1^Y\eta((x,(1+\delta)x])^2\,dx\ll\delta Y^2
\quad(0<\delta\le1/2).
$$

第一条由各块质量 $\sqrt{X_j}$ 的等比求和得出。记 $f_j(x)$ 为第 $j$ 块对区间 $(x,(1+\delta)x]$ 的贡献。它在 $x$ 上的支撑落在 $[X_j/(1+\delta),X_j+D_j]$ 中。$j_0$ 充分大时 $D_j\le X_j/4$，故对 $0<\delta\le1/2$，这些范围两两不相交。计入每个原子 $p$ 的 $x$ 的集合长度为 $p\delta/(1+\delta)\ll\delta X_j$，且该块的总质量为 $\sqrt{X_j}$。因此 $\int f_j(x)\,dx\ll\delta X_j\sqrt{X_j}$。由 $0\le f_j(x)\le\sqrt{X_j}$，知 $\int f_j(x)^2\,dx\ll\delta X_j^2$。在 $[1,Y]$ 上只有 $X_j\le(1+\delta)Y$ 的块有贡献，其中心平方之和为 $O(Y^2)$。

因此，若一个正测度的连续中心增量方差在某个 $\delta\to0$ 的范围内满足渐近式 $\tfrac12\delta Y^2\log(1/\delta)$，加上 $\eta$ 后仍有该渐近式。这是因为 $L^2(dx)$ 的反三角不等式将新旧方差平方根之差控制在 $O(\sqrt\delta\,Y)$。

离散窗口能读到这项扰动。取 $K=\mathcal L^2$，对任意固定 $\varepsilon>0$，有

$$
\int u^{-1/2}\Phi_K\!\left(\frac{T}{2\pi}\log\frac{u}{X_j}\right)d\eta(u)
=1+o(1)
\qquad(X_j\ge T^{2+\varepsilon}),
$$

在所述 $j$ 范围内一致成立。窗口相对宽度趋于零，故其余块都在窗口外。第 $j$ 块原子的变换自变量为 $O(T(\log X_j)^3/\sqrt{X_j})$。函数 $(\log X)^3/\sqrt X$ 在 $\log X>6$ 时递减，故整个范围上的界为 $O_\varepsilon(\mathcal L^3 T^{-\varepsilon/2})=o(1)$。$\Phi_K$ 的乘积公式给出 $\Phi_K(v)=1+O_\phi(|v|)$，当 $K\ge1$ 时在零附近一致。各个 $u^{-1/2}$ 因子都是 $X_j^{-1/2}(1+O(D_j/X_j))$，该块的质量为 $\sqrt{X_j}$。固定 $A>(2+\varepsilon)/\log2$。在 $T^{2+\varepsilon}\le X_j\le2^{A\mathcal L}$ 上，窗口读数之差的绝对值之和与模平方之和，分别除以 $\mathcal L$，两者都趋于 $A-(2+\varepsilon)/\log2$。因此，在同一素数支撑上作相对幅度可任意小的重加权，可以保留连续中心方差的主项，同时改变离散读数，差异达到两种判据的尺度。原始 von Mangoldt 权重的估计还需要该方差渐近式之外的信息。
