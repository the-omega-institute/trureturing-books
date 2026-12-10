# 概率窗的 Airy 算子极限 {#sec-ou-gaussian-tail-airy-operator}

从高斯零点尾的 [增长阶 Rényi 熵与 Airy 热迹](appendix-h-gaussian-clock-readout.md#sec-ou-gaussian-tail-renyi-airy-heat) 出发，将算子输运到同一希尔伯特空间，以比较完整的谱分解和相应的 Gibbs 态。

热迹把各模态的权重相加。要比较整个算子及其观测读数，还须把不同宽度的模态放到同一坐标中。沿用上一节在固定 $A$ 的高斯截尾极限中得到的全权重的复概率窗算子 $P_A$。令 $\mathcal H_A=L^2([-A,A],dx/(2A);\mathbb C)$、$\mathcal H=L^2(\mathbb R,d\rho;\mathbb C)$。使用前面的 $L,k,w$，定义从 $\mathcal H_A$ 到 $\mathcal H$ 的传输

$$
q(u)=2^{-1/2}f(Au),\qquad
g(t)=\operatorname{sech}(t)q(\tanh t),\qquad
d=\widehat g,\qquad
(V_A f)(\rho)=\sqrt w\,d(k+w\rho).
$$

第一步将概率测度变为 $[-1,1]$ 上的 Lebesgue 测度，第二步用 $u=\tanh t$ 及 $du=\operatorname{sech}^2(t)\,dt$ 将区间展开为全轴。第三步采用酉角频率 Fourier 变换 $\widehat g(\xi)=(2\pi)^{-1/2}\int_{\mathbb R}e^{-i\xi t}g(t)\,dt$ 的 $L^2$ 延拓，最后一步平移并缩放频率。各步均为满射等距映射，故 $V_A$ 为酉算子。这里用的是变换后频率 $d$，即[高阶读出模态](#sec-ou-gaussian-tail-airy-modes)中收敛到半轴 Airy 模态的坐标。物理频率由 $q$ 的零延拓作 Fourier 变换得到。

令 $H_D=-d^2/d\rho^2+\rho$ 为 $L^2((0,\infty),d\rho;\mathbb C)$ 上的 Dirichlet Airy 算子，$J$ 为从该空间到 $\mathcal H$ 的零延拓。沿用 $\lambda_j=-a_j$，记 $c_A=A/L^{1/3}$。对 $\operatorname{Re}z>0$，定义

$$
T_A(z)=V_A\bigl(P_A/\mu_1(A)\bigr)^{zc_A}V_A^*,
\qquad
T(z)=J\exp\bigl[-2\pi^{-1/3}z(H_D-\lambda_1 I)\bigr]J^*.
$$

复幂在正特征值上使用实对数，在谱点零处取零。极限算子在正半轴上有 Airy 热权重，在负半轴的整个子空间上作用为零。书面推导给出两族算子在 $\operatorname{Re}z>0$ 上关于迹范数 $\|\cdot\|_1$ 的全纯性，并且对其中任意非空紧集 $K$ 和每个固定整数 $m\ge0$，

$$
\lim_{A\to\infty}\sup_{z\in K}
\bigl\|T_A^{(m)}(z)-T^{(m)}(z)\bigr\|_1=0 .
$$

记 $\nu_{A,j}=-c_A\log(\mu_j(A)/\mu_1(A))$、$\nu_j=2\pi^{-1/3}(\lambda_j-\lambda_1)$，两者非负，且对固定 $j$ 有 $\nu_{A,j}\to\nu_j$。对任意固定的前 $N$ 个谱序号，相邻谱隙保证充分大的 $A$ 下这些特征值均为单重，对应的输运后秩一投影 $Q_{A,j}$ 按算子范数收敛于 Airy 零延拓模态的投影 $Q_j$。投影之差至多为秩二，因此 $\|Q_{A,j}-Q_j\|_1\le2\|Q_{A,j}-Q_j\|_{\mathrm{op}}$。各项的系数 $(-\nu_{A,j})^m e^{-z\nu_{A,j}}$ 在 $K$ 上一致收敛于相应的极限系数，因此有限谱段也按迹范数一致收敛。

写 $Z_A(t)=\sum_j e^{-t\nu_{A,j}}$，沿用上一节的 $Z(t)=\sum_j e^{-t\nu_j}$。令 $\sigma=\min_{z\in K}\operatorname{Re}z>0$。对 $x\ge0$ 有 $|(-x)^m e^{-zx}|\le C_{m,\sigma}e^{-\sigma x/2}$，其中 $C_{m,\sigma}=\sup_{x\ge0}x^m e^{-\sigma x/2}<\infty$（$x^0=1$）。各固定宽度及极限的热迹在每个正时刻均有限，故谱级数与各阶导数级数在紧集上按迹范数绝对一致收敛，给出两族算子的全纯性及其逐项求导。半时刻 $\sigma/2$ 的完整热迹收敛，减去已收敛的前 $N$ 项，给出

$$
\lim_{A\to\infty}\sum_{j>N}e^{-(\sigma/2)\nu_{A,j}}
=\sum_{j>N}e^{-(\sigma/2)\nu_j}.
$$

在各自的 Hilbert 基中，对角算子的迹范数为对角系数的绝对值之和。两族算子的导数余尾由半时刻的热迹余尾乘以 $C_{m,\sigma}$ 控制，先令 $A\to\infty$ 再令 $N\to\infty$，即可把有限谱段的收敛推广到整个算子。极限在 $t\downarrow0$ 时强收敛到 $JJ^*$，而各固定 $A$ 的 $T_A(t)$ 强收敛到 $I$，因此上述一致收敛的时间范围在正实部内。

对实时间 $t>0$，将两族算子除以各自的迹，得到输运后的 Gibbs 态 $\rho_A(t)=T_A(t)/Z_A(t)=V_A P_A^{tc_A}V_A^*/\operatorname{Tr}(P_A^{tc_A})$ 和 $\rho(t)=T(t)/Z(t)$。有界观测算子与迹类算子的配对控制这些态的读数。

::: {.theorem #thm-ou-gaussian-tail-airy-trace-pairing title="有界算子与迹类算子的迹配对" lean="D5/S3/Quantum/Analysis/TraceClass/Pairing.norm_tracePairingLinearMap_apply_le"}
设 $H$ 为完备复内积空间，$B:H\to H$ 为有界复线性算子，$X\in\mathfrak S_1(H)$ 为迹类算子（具有迹类证据的 $\mathrm{TraceClass}\,H$ 元素，范数为迹范数）。记迹配对线性泛函 $\Phi_B(X)=\operatorname{Tr}(BX)$，即 `TraceClass.tracePairingLinearMap` 在 $B$ 处的泛函。则

$$
|\Phi_B(X)|\le\|B\|_{\mathrm{op}}\|X\|_1.
$$
:::

::: proof
迹类理想性质保证 $BX$ 为迹类。先用迹的绝对值不超过迹范数，再用 $\|BX\|_1\le\|B\|_{\mathrm{op}}\|X\|_1$ 即得。完整证明由 Lean 内核检查。
:::

取 $B=I$，可用算子之差的迹范数控制两迹之差。由于 $Z_A(t),Z(t)\ge1$ 且 $\|T(t)\|_1=Z(t)$，有 $\|\rho_A(t)-\rho(t)\|_1\le2\|T_A(t)-T(t)\|_1\to0$。取 $X=\rho_A(t)-\rho(t)$，迹配对给出

$$
|\operatorname{Tr}(B\rho_A(t))-\operatorname{Tr}(B\rho(t))|
\le\|B\|_{\mathrm{op}}\|\rho_A(t)-\rho(t)\|_1.
$$

所以在正实时间的任一紧区间上，收敛对 $\|B\|_{\mathrm{op}}\le1$ 的观测一致成立。特别地，取 $B_-$ 为乘以 $\mathbf 1_{\{\rho<0\}}$ 的投影，极限态的负半轴质量为零，且 $0\le\operatorname{Tr}(B_-\rho_A(t))\le\|\rho_A(t)-\rho(t)\|_1$，故原输运态在负半轴的质量一致趋零。Gibbs 权重为 $e^{-t\nu_j}/Z(t)$，极限态的 von Neumann 熵为 $\log Z(t)-tZ'(t)/Z(t)$，零权重项按 $0\log0=0$ 处理。有限 $A$ 时有同一公式（用 $Z_A$ 代替 $Z$），由热迹及其一阶导数的收敛，熵也在正实时间紧区间上一致收敛。 [完整书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9542#issuecomment-7574320488) · [迹配对的 Lean 源码](https://github.com/the-omega-institute/trureturing/blob/cd20aca3becc9bd56f58abec4b03865ce8a77f2f/D5/S3/Quantum/Analysis/TraceClass/Pairing.lean#L109-L110) · [冻结声明](https://github.com/the-omega-institute/trureturing/blob/cd20aca3becc9bd56f58abec4b03865ce8a77f2f/Golden/Frozen/state/D5/S3/Quantum/Analysis/TraceClass/Pairing.lean.json)

