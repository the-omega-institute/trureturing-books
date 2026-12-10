# 素数数据间距重建的精度 {#ou-zeta-prime-quantile-precision}

[间距律的直接重建](appendix-g-paired-reciprocity-spectral-bands.md#ou-zeta-joint-gap-prime-quantiles)使用非负核 $K_A(v)=3A\operatorname{sinc}^4(Av/4)/(8\pi)$，其中 $A=\log T/\eta$、$T^{-1/2}\le\eta\le1$。在经典 RH 下从平滑计数密度 $S_A(t)=\sum_\gamma K_A(t-\gamma)$ 得到格归一化的实际联合律 $\mu_T^*$。若随机重建窗口上的累计质量具有一致绝对精度 $\sigma$，则联合 $W_1$ 期望误差为 $O(\eta+\sigma)$。对于此核，数值素数权重的独立分量相对误差幅度至多为 $\varepsilon_p$ 时，累计读数的最坏灵敏度的精确阶为 $\varepsilon_p e^{A/2}/A^4$。这量化了重建所用线性算术读数的精度。

## 单调修正与分位数稳定性

令 $I=[U,V]$ 为直接定理中选取的重建窗口，$F(t)=\int_U^t S_A(v)\,dv$。设观测累计函数 $F_{\rm obs}$ 与 $F$ 一致相差至多 $\sigma$。在 $I$ 上置 $G_0(t)=\max(0,\sup_{U\le y\le t} F_{\rm obs}(y))$。该上确界可在包含两个端点的 $I$ 上稠密可数分数网格取值，由 $F$ 连续知误差界不变。假定在网格上的计算值对随机输入可测。对 $t<V$ 取其右连续版本 $G(t)$，并保留 $G(V)=G_0(V)$，由 $F$ 连续、非负且不减知 $|G(t)-F(t)|\le\sigma$。在 $U$ 前延拓为零，在 $V$ 后延拓为 $G(V)$。它是支撑在 $I$ 上的非负有限测度 $\nu_G$ 的累计函数。

记 $n$ 为 $I$ 内实际零点计数，$M=F(V)$、$M_G=G(V)$，$Q$ 为直接定理中的跨越质量。该处有 $n\asymp T\log T$、$\mathbb E Q\le C\eta$、$|M-n|\le Q$。将 $M_G$ 四舍五入至最近非负整数 $n_G$，采用固定平局约定。对 $\sigma\le1/4$，计数错误要求 $Q\ge1/4$，故概率为 $O(\eta)$。计数正确时 $M_G\ge n-1/2$、$M\ge n-3/4$。由于 $|M_G-M|\le\sigma$ 且 $0\le F(t)\le M$，归一化累计函数满足
$$
 \sup_{t\in I}\left|\frac{G(t)}{M_G}-\frac{F(t)}M\right|\le\frac{2\sigma}{M_G}.
$$
故一维 $W_1$ 的累计绝对差积分公式给出 $W_1(\nu_G/M_G,\nu/M)\le C\sigma/\log T$，其中 $\nu=S_A\mathbf1_I\,dt$。

当 $n_G\ge2$ 且 $M_G>0$ 时，通过中点分位数将 $\nu_G/M_G$ 投影为 $n_G$ 个等质量原子。计数正确时真实经验出现项律是分位数极小化的可行对象。截断比较对任意 $M>0$ 成立，因为 $\|\nu_0/n-\nu/M\|_{\rm TV}\le(\|\nu_0-\nu\|_{\rm TV}+|M-n|)/n\le2Q/n$。将 $W_1(\mu_0/n,\nu/M)\le C/A+CQ/\log T$ 与新估计结合，得到有序总缩放位移 $S=\sum_j|h_j-\widehat h_j|\le C(\log T/A+Q+\sigma)$。直接定理的加权联合间距比较给出误差 $CS+CT^{-1/2}$，其中质量亏损论证覆盖计数正确的备用输出事件，而计数错误事件上损失有界。故期望损失为 $O(\eta+\sigma)$。当 $\sigma>1/4$ 时可返回均匀尺度及间距一，其与单位均值目标的 $W_1$ 距离至多为二。

## 算术累计质量的灵敏度

在角频率 Fourier 约定下，令 $H_{U,t}(z)=\int_U^t (K_A(z-y)+K_A(z+y))/2\,dy$。记 $F_A(u)=\widehat K_A(u)$，由平移的变换规则得
$$
 \widehat H_{U,t}(u)=F_A(u)\frac{\sin(tu)-\sin(Uu)}u\quad (u\ne0).
$$
显式公式的算术贡献为 $-\pi^{-1}\sum_{2\le n\le e^A}\Lambda(n)n^{-1/2}\widehat H_{U,t}(\log n)$。核变换非负，支撑在 $[-A,A]$，且至多为一。它等于四个在 $[-A/4,A/4]$ 上独立均匀变量之和的密度除以零处取值。对 $A/2\le u\le A$，四个相对于上端点的亏量之和为 $A-u\le A/2$。其单纯形体积密度为 $8(A-u)^3/(3A^4)$，零处取值为 $4/(3A)$。因此
$$
 F_A(u)=2(1-u/A)^3\quad(A/2\le u\le A),\qquad 0\le F_A(u)\le C(1-u/A)^3\quad(0\le u\le A).
$$
第二个界在 $u\le A/2$ 时亦使用 $F_A\le1$。

设每个素数幂 Mangoldt 数值的误差幅度至多为 $\varepsilon_p\Lambda(n)$，非素数幂项保持零。每个累计区间质量的算术误差至多为 $(2\varepsilon_p/\pi)S(A)$，其中
$$
 S(A)=\sum_{2\le n\le e^A}\frac{\Lambda(n)F_A(\log n)}{\sqrt n\log n}.
$$
由 Chebyshev 界 $\sum_{n\le x}\Lambda(n)\le Cx$，在单位对数区间求和知 $\log n\le A/2$ 的部分为 $O(e^{A/4})$。对于高频部分使用非负整数 $r$ 的区间 $A-r-1\le\log n\le A-r$，并限制 $\log n>A/2$。各区间中 $\Lambda(n)n^{-1/2}$ 之和为 $O(e^{(A-r)/2})$。由三次幂边缘与 $1/\log n$ 知其它因子至多为 $C(r+1)^3/A^4$。求和收敛级数 $\sum_{r\ge0}(r+1)^3e^{-r/2}$，充分大的 $A$ 下得 $S(A)\le Ce^{A/2}/A^4$。

为得同阶下界，考虑 $A-2\le\log p\le A-1$ 的素数。由素数定理，充分大的 $A$ 下，此固定对数区间的对数权重总和至少为 $ce^A$。核因子至少为 $c/A^3$，其余权重因子至少为 $ce^{-A/2}/A$。故未计正弦差的正系数和至少为 $ce^{A/2}/A^4$。在不相交、长度与 $T$ 同阶的缩放高度区间内独立均匀选 $U,t$，使 $U<t$。对这些频率，当 $A,T\to\infty$ 时两相位均扫过许多周期。由完整周期计数，每个正弦大于 $1/2$ 或小于 $-1/2$ 的概率均有正下界。独立性给出正弦差绝对值的均值有正常数下界。因此存在某个这样的区间，计入正弦差后的绝对系数和至少为 $ce^{A/2}/A^4$。存在这些素数权重的合格带符号相对扰动，使其与正弦差对齐，达到至少 $c\varepsilon_p e^{A/2}/A^4$ 的绝对算术误差。即使要求同一素数的各幂共用扰动后的对数权重，此选择亦合格，因为当 $A>4$ 时所选素数满足 $p^2>e^A$。这证明累计线性读数的最坏精确阶。

若其它解析及计算项的一致绝对误差为 $\sigma_{\rm an}$，则总累计误差至多为 $\sigma_{\rm an}+C\varepsilon_p e^{A/2}/A^4$。故单调分位数估计给出鲁棒上界
$$
 \mathbb E W_1(\widehat\mu_T,\mu_T^*)\le C\left(\eta+\sigma_{\rm an}+\varepsilon_p\frac{e^{A/2}}{A^4}\right),\qquad A=\frac{\log T}{\eta}.
$$
尖锐下界针对所述截断及核的累计算术泛函。非线性重建估计为误差上界。
