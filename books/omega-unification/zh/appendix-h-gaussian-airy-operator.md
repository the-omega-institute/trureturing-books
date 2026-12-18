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

## 缩放时间的两个端点 {#sec-ou-gaussian-tail-airy-endpoints}

固定宽度取完高斯截尾极限后，令 $A\to\infty$。若概率窗算子取幂次 $\alpha_A>0$，则精确的缩放时间为 $t_A=\alpha_A/c_A$。当 $t_A\to t_*\in(0,\infty)$ 时，正时间紧区间上的一致收敛与 $\rho(t)$ 的迹范数连续性给出 $\rho_A(t_A)\to\rho(t_*)$（按迹范数）。当 $t_A\to\infty$ 时，第一激发态给出基态投影的首项修正。当 $t_A\to0$ 时，任意固定数目的模态所占的总权重都趋于零。

### 缩放时间趋于无穷

沿用共同空间 $\mathcal H$ 上的投影 $Q_{A,j}$ 和 $Q_j$。令 $\Delta_A=\nu_{A,2}$、$\Gamma_A=\nu_{A,3}-\nu_{A,2}$。固定谱序号的极限给出 $\Delta_A\to\nu_2>0$ 和 $\Gamma_A\to\nu_3-\nu_2>0$。对充分大的 $A$，基态和第一激发态均为单重。特征值按重数列出，并在各特征空间中选取标准正交基。对 $t\ge1$，记 $h_A=e^{-t\Delta_A}$，并将所有更高模态的权重除以 $h_A$，得到

$$
R_A=\sum_{j\ge3}e^{-t(\nu_{A,j}-\Delta_A)}Q_{A,j},
\qquad
r_A=\operatorname{Tr}R_A,
\qquad
Z_A(t)=1+h_A(1+r_A).
$$

对每个 $j\ge3$，都有 $\nu_{A,j}-\Delta_A\ge\Gamma_A$。从每项提出时间 $1$ 的因子，便可用同一个热迹控制整个余尾。

$$
r_A=e^{\Delta_A}\sum_{j\ge3}e^{-\nu_{A,j}}e^{-(t-1)(\nu_{A,j}-\Delta_A)}
\le e^{\Delta_A}e^{-(t-1)\Gamma_A}Z_A(1).
$$

由于 $Z_A(1)$ 有界，取 $t=t_A\to\infty$ 时有 $r_A\to0$，且 $Z_A(t_A)\to1$。归一化使基态权重减少，激发态权重增加。要把两部分的大小相加，需在谱基中计算差的迹范数。

::: {.theorem #thm-ou-gaussian-tail-airy-trace-norm title="迹范数的 Hilbert 基公式" lean="D5/S3/Quantum/Analysis/TraceClass/Basic.traceNorm_eq_of_hilbertBasis"}
设 $H$ 为完备复内积空间，$D:H\to H$ 为有界复线性算子，$h$ 为 `IsTraceClass D` 的证据。任取子集 $W\subseteq H$ 和以 $W$ 为指标集的 Hilbert 基 $(b_i)_{i\in W}$。记 $|D|=(D^*D)^{1/2}$ 为 $D$ 的算子绝对值，即正算子 `CFC.abs D`。以 $\|D\|_1$ 表示 `traceNorm D h`。则有实数等式

$$
\|D\|_1=\sum_{i\in W}\operatorname{Re}\langle b_i,|D|b_i\rangle_{\mathbb C}.
$$
:::

::: proof
取 $|D|$ 的正平方根 $S$，将每个对角项写成 $\|Sb_i\|^2$。在证据 $h$ 所给的基和任取的基中分别用 Parseval 恒等式展开。由 $S$ 自伴，两式都是同一个非负双重和。完整证明由 Lean 内核检查。
:::

取输运后的 $P_A$ 的特征基，可以用基向量本身组成指标子集。$R_A$ 为正且对角系数可求和，故由基公式有 $\|R_A\|_1=r_A$。迹类算子 $\rho_A(t)-Q_{A,1}$ 在基态上的对角系数为 $Z_A(t)^{-1}-1$。其余对角系数均为正，总和为 $1-Z_A(t)^{-1}$。正算子绝对值在这个基中对各系数取绝对值，因此

$$
\|\rho_A(t)-Q_{A,1}\|_1=2\bigl(1-Z_A(t)^{-1}\bigr).
$$

保留对角项的符号，可得修正的算子方向。

$$
e^{t\Delta_A}\bigl(\rho_A(t)-Q_{A,1}\bigr)
=\frac{Q_{A,2}-Q_{A,1}+R_A-r_AQ_{A,1}}{Z_A(t)}.
$$

余尾 $\|R_A-r_AQ_{A,1}\|_1$ 至多为 $2r_A$。前面已知 $Q_{A,1}$ 和 $Q_{A,2}$ 分别按迹范数收敛到 $Q_1$ 和 $Q_2$。于是对任意 $t_A\to\infty$，有下列极限，第一式按迹范数收敛。

$$
\begin{aligned}
e^{t_A\Delta_A}\bigl(\rho_A(t_A)-Q_{A,1}\bigr)
   &\longrightarrow Q_2-Q_1,\\
\|\rho_A(t_A)-Q_{A,1}\|_1
   &\sim 2e^{-t_A\Delta_A},\\
\frac{\log\|\rho_A(t_A)-Q_{A,1}\|_1}{t_A}
   &\longrightarrow -\nu_2 .
\end{aligned}
$$

迹配对估计还将第一式转化为观测读数的首项修正。对 $\|B\|_{\mathrm{op}}\le1$，$e^{t_A\Delta_A}\operatorname{Tr}\bigl(B(\rho_A(t_A)-Q_{A,1})\bigr)$ 一致趋于 $\operatorname{Tr}(B(Q_2-Q_1))$。 [@thm-ou-gaussian-tail-airy-trace-pairing]

von Neumann 熵使用同一组权重。记 $M_A(t)=\sum_j\nu_{A,j}e^{-t\nu_{A,j}}=-Z_A'(t)$，则前面的公式给出 $S(\rho_A(t))=\log Z_A(t)+t M_A(t)/Z_A(t)$。由 $xe^{-x}\le(2/e)e^{-x/2}$（$x\ge0$），有 $M_A(1)\le (2/e)Z_A(1/2)$，故这个带权和也一致有界。对带权的高模态余尾再次提出时间 $1$ 的因子，得到

$$
0\le h_A^{-1}M_A(t)-\Delta_A
\le e^{\Delta_A}e^{-(t-1)\Gamma_A}M_A(1).
$$

当 $t=t_A\to\infty$ 时，$\log Z_A(t_A)\sim e^{-t_A\Delta_A}$，且 $M_A(t_A)/Z_A(t_A)\sim\Delta_A e^{-t_A\Delta_A}$。两项均非负，从而

$$
S(\rho_A(t_A))\sim (1+t_A\Delta_A)e^{-t_A\Delta_A}.
$$

有限宽度的谱隙在指数中乘以 $t_A$，所以相对等价取决于比值

$$
\frac{e^{-t_A\Delta_A}}{e^{-t_A\nu_2}}=e^{-t_A(\Delta_A-\nu_2)}.
$$

这个比值趋于 $1$ 的充要条件是 $\Delta_A-\nu_2=o(1/t_A)$。在迹范数等价式中改用 Airy 谱隙，或用 $e^{t_A\nu_2}$ 缩放并保持同一非零算子极限 $Q_2-Q_1$，都恰好需要这一条件。熵的等价式亦然，因为 $(1+t_A\Delta_A)/(1+t_A\nu_2)\to1$。固定谱序号的收敛给出 $\Delta_A-\nu_2=o(1)$，足以得到上面的对数指数。

### 正的缩放时间趋于零

令 $t_A>0$ 且 $t_A\to0$。对每个固定的 $N$，前 $N$ 个未归一化权重之和 $\sum_{j=1}^N e^{-t_A\nu_{A,j}}$ 趋于 $N$，因为各 $\nu_{A,j}$ 都有有限极限。$N$ 可任意取大，故 $Z_A(t_A)\to\infty$。最大的归一化权重是基态权重，因而

$$
\|\rho_A(t_A)\|_{\mathrm{op}}=Z_A(t_A)^{-1}\longrightarrow0.
$$

对有限秩算子 $F$，其奇异值分解给出 $|\operatorname{Tr}(F\rho_A(t_A))|\le\|F\|_1\|\rho_A(t_A)\|_{\mathrm{op}}\to0$。对紧算子 $B$，取有限秩的 $F$ 在算子范数下逼近它。迹配对及 $\|\rho_A(t_A)\|_1=1$ 给出 $|\operatorname{Tr}((B-F)\rho_A(t_A))|\le\|B-F\|_{\mathrm{op}}$。因此对每个紧算子 $B$ 有

$$
\operatorname{Tr}(B\rho_A(t_A))\longrightarrow0,
\qquad
\operatorname{Tr}(I\rho_A(t_A))=1 .
$$

沿任意 $A_n\to\infty$，若有子列按迹范数收敛，其极限由算子范数收敛必为零。取恒等算子的迹配对又要求这个极限的迹为一。因此不存在迹范数收敛的子列。 [两个端点的书面证明](https://github.com/the-omega-institute/trureturing-books/issues/9555#issuecomment-7575203178)
