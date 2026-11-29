# 附录 M 算术窗口、Möbius 截断与零点谱扰动技术证明 {#sec-appendix-m}

在[第三十一章 31.1 节](ch34-s28-riemann-path-integral-and-prime-arcs.md)中，我们沿着“不可约素数圆弧路径积分（[§31.1.1](ch34-s28-s01-euler-paths.md)）$\to$ 临界线半密度平方律（[§31.1.2](ch34-s28-s02-half-density.md)）$\to$ 算术 `1—3—3—1` 概念塔与韦伊显式对偶（[§31.1.3](ch34-s28-s03-explicit-duality.md)）”展开了黎曼 $\zeta$ 函数的几何解剖，随即交棒[§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md)的算术枢轴重整与[§31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md)的埃尔米特—比勒径向单调锁。围绕韦伊显式对偶展开的深层解析数论微调——涵盖幂次采样与辅助素数窗口、Möbius 截断及其 Fourier 恢复、加权近碰撞方差界与各类频谱扰动分析、Mangoldt 临界差额与特征窗口，以及晚期窗口簇值与谱误差——体量庞大且高度专门化，故整块归入本附录以便主线阅读一气呵成。

有限逼近误差还给出另一种窗口：它限制假想零点可以出现的矩形区域。[§31.3 的环带证书](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#rem-ch34-nyman-beurling-remainder)在 Cayley 圆盘中最直观。这里先把一个试探函数的积分变成有限有理证书，再将误差门槛换回零点的实部与高度，分清矩形内的端点与开边界上的极限。

::: {.remark #rem-appm-nyman-zero-tail-rate title="零尾部配平与首个 Li 速率的保留（手工推导）"}
上尾部可以精确消去，但须分别核对趋零与尖锐速率。沿用 [@prop-ch34-nyman-beurling-frozen-facts] 的记号，对 $N\ge1$ 与实系数 $c=(c_1,\ldots,c_N)$，令

$$
\begin{aligned}
v_c&=\sum_{k=1}^Nc_k\rho_k,& R(c)&=\|\chi-v_c\|_{L^2(0,\infty)}^2,\\
S(c)&=\sum_{k=1}^N\frac{c_k}{k},&
b_1&=c_1-S(c),\qquad b_k=c_k\quad(2\le k\le N).
\end{aligned}
$$

于是 $\sum_kb_k/k=0$，且 $v_b=v_c-S(c)\rho_1$ 仍在同一个 $V_N$ 中。记 $r_1=\rho_1|_{(0,1)}$、$a=\|r_1\|_2\le1$ 及 $u=(\chi-v_c)|_{(0,1)}$。由于 $x>1$ 上 $v_c(x)=S(c)/x$，有精确分解与配平估计

$$
\begin{aligned}
R(c)&=\|u\|_2^2+|S(c)|^2,\\
R(b)&=\|u+S(c)r_1\|_2^2
\le(1+a^2)R(c)\le2R(c),\\
\left|\sqrt{R(b)}-\sqrt{R(c)}\right|
&\le\sqrt{1+a^2}\,|S(c)|\le\sqrt2\,|S(c)|.
\end{aligned}
$$

第一式来自 $\int_1^\infty x^{-2}dx=1$；第二式先用三角不等式，再对 $(\|u\|_2,|S(c)|)$ 与 $(1,a)$ 用柯西不等式；第三式在全半轴上用反三角不等式与 $\|\rho_1\|_2^2=1+a^2$。这些是**手工推导，未另经 Lean 核验**。同一配平机制在上游 [NymanTailCentering](https://github.com/the-omega-institute/trureturing/blob/01dfcc3a5664a780272215e8d52097c685ecbb0b/D5/S3/Observer/Hilbert/NymanTailCentering.lean) 的 `finite_error_split` 与 `centered_approximation` 中已有实现；这里不以该源码链接代替本书冻结声明。若 $N=0$，两向量均取空和，$S=0$、$R=1$，上述估计仍成立。

因此任意趋零的全空间试探误差都可配平后仍趋零。要保留首个 Li 常数，还可要求同一实系数试探序列满足

$$
N_j\ge2,\qquad N_j\longrightarrow\infty,\qquad
\sqrt{\log N_j}\,|S(c^{(j)})|\longrightarrow0.
$$

乘以上式中的 $\sqrt{\log N_j}$，两个非负缩放误差平方根之差趋零，故其平方的极限下确界也相同（包括 $+\infty$）：

$$
\liminf_j R(b^{(j)})\log N_j
=\liminf_j R(c^{(j)})\log N_j.
$$

这里只要求尾矩条件，不要求整列缩放误差有界。分解本身仅给出 $|S(c)|^2\le R(c)$；即使缩放误差有界，也只能据此得到 $|S(c)|\sqrt{\log N}=O(1)$，不能从这个估计读出所需的趋零。

**精确配平的有理舍入。** 配平后仍可用有理系数逼近，并保持尾矩严格为零。给定任意平衡实向量 $b$ 与正有理精度 $\eta$，取有理数 $B\ge\max\{1,\sqrt{R(b)}\}$，令 $\tau=\min\{1,\eta/[2(2B+1)]\}$。当 $N\ge2$ 时，只舍入自由坐标 $k\ge2$，然后定义

$$
\sum_{k=2}^N|q_k-b_k|\le\frac\tau2,\qquad
q_1=-\sum_{k=2}^N\frac{q_k}{k}.
$$

有理数稠密性保证这样的 $q$ 存在。差向量合成为 $\sum_{k=2}^N(q_k-b_k)(\rho_k-\rho_1/k)$，其上尾部为零；在 $(0,1)$ 上，每个基函数的范数至多 $1$，所以

$$
\|v_q-v_b\|_2\le\frac32\sum_{k=2}^N|q_k-b_k|\le\tau,
\qquad |R(q)-R(b)|\le2B\tau+\tau^2\le\frac\eta2.
$$

当 $N=1$ 时，平衡强制 $b_1=0$，直接取 $q_1=0$；$N=0$ 时取空向量。再按 [@rem-appm-nyman-breakpoint-certificate] 的定义计算这个 $q$ 的 $C,A_j$，选整数 $M\ge\max\{1,2C^2/\eta\}$。因为 $S(q)=0$，该断点证书恰化为

$$
\begin{aligned}
U_M^{\mathrm{bal}}(q)&=\frac{C^2}{M}
 +\sum_{j=1}^{M-1}\frac{A_j^2}{j(j+1)},\\
d_N^2&\le R(q)\le U_M^{\mathrm{bal}}(q),\\
0&\le U_M^{\mathrm{bal}}(q)-R(q)\le\frac{C^2}{M},\qquad
|U_M^{\mathrm{bal}}(q)-R(b)|\le\eta.
\end{aligned}
$$

有限证书只含有理数，不再需要任何对数区间。对满足上述尾矩条件的序列，取 $\eta_j=1/N_j$，便得到同维数的平衡有理证书 $U_j=U_{M_j}^{\mathrm{bal}}(q^{(j)})$，其 $\liminf_jU_j\log N_j$ 等于原试探序列的缩放误差极限下确界。上述额外尾矩条件针对沿 $\rho_1$ 的配平；[@rem-appm-nyman-balanced-rank-one] 将用投影尾方向消除此条件。[@prob-appm-nyman-first-li-subsequence-rate] 所需的原始尖锐试探序列仍未构造，单零点问题仍开放。
:::

::: {.remark #rem-appm-nyman-breakpoint-certificate title="倒数断点上的 Nyman 试探误差证书（手工推导）"}
沿用 [@prop-ch34-nyman-beurling-frozen-facts] 的 $\chi,\rho_k,V_N,d_N$。固定整数 $N\ge0$、有理系数 $q_1,\dots,q_N$ 与截断整数 $M\ge1$，记

$$
\begin{aligned}
f_q(x)&=\chi(x)-\sum_{k=1}^Nq_k\rho_k(x),\qquad R(q)=\|f_q\|_{L^2(0,\infty)}^2,\\
S&=\sum_{k=1}^N\frac{q_k}{k},\qquad C=1+\sum_{k=1}^N|q_k|,\\
A_j&=1+\sum_{k=1}^Nq_k\left\lfloor\frac jk\right\rfloor\qquad(1\le j<M).
\end{aligned}
$$

空和取零。若有理数 $L_j,H_j$ 满足

$$
L_j\le\log\frac{j+1}{j}\le H_j,
\qquad
\ell_j=\begin{cases}L_j,&A_jS\ge0,\\H_j,&A_jS<0,\end{cases}
$$

则下面的有理数给出真实试探误差的上界：

$$
\begin{aligned}
U_M(q)&=\frac{C^2}{M}+S^2+
\sum_{j=1}^{M-1}\left(\frac{A_j^2}{j(j+1)}+S^2-2A_jS\ell_j\right),\\
d_N^2&\le R(q)\le U_M(q).
\end{aligned}
$$

这是**手工推导，未另经 Lean 核验**；$q$ 可以先由近似计算选出，再固定为有理数接受检验。

**证明。** 当 $1/(j+1)<x<1/j$ 时，$j<1/x<j+1$，而这两个相邻整数之间没有 $k$ 的整数倍，故 $\lfloor1/(kx)\rfloor=\lfloor j/k\rfloor$。于是 $f_q(x)=A_j-S/x$，逐段积分得到

$$
\int_{1/(j+1)}^{1/j}|f_q(x)|^2\,dx
=\frac{A_j^2}{j(j+1)}-2A_jS\log\frac{j+1}{j}+S^2.
$$

断点本身是零测集。低端 $0<x<1/M$ 上，由 $0\le\rho_k(x)<1$ 得 $|f_q(x)|\le C$；高端 $x>1$ 上，$f_q(x)=-S/x$。所以

$$
0\le\int_0^{1/M}|f_q(x)|^2\,dx\le\frac{C^2}{M},
\qquad \int_1^\infty|f_q(x)|^2\,dx=S^2.
$$

按 $A_jS$ 的符号选择 $\ell_j$，就使每个对数项取上界。将这些区间相加，再用 $\sum_kq_k\rho_k\in V_N$，即得结论。并且同一计算给出

$$
0\le U_M(q)-R(q)\le\frac{C^2}{M}
+2\sum_{j=1}^{M-1}|A_jS|(H_j-L_j).
$$

因此，对固定的有理向量 $q$，先增大 $M$、再收紧有限个对数区间，就能将证书上界逼近真实试探误差到任意指定的正精度。$\square$

对数区间本身也可用有限有理运算生成。令 $r_j=1/(2j+1)$，对任意整数 $p\ge0$ 取

$$
\begin{aligned}
L_{j,p}&=2\sum_{n=0}^{p-1}\frac{r_j^{2n+1}}{2n+1},\\
H_{j,p}&=L_{j,p}+\frac{2r_j^{2p+1}}{(2p+1)(1-r_j^2)}.
\end{aligned}
$$

积分几何级数得 $\log\frac{j+1}{j}=2\sum_{n\ge0}r_j^{2n+1}/(2n+1)$；尾项全为正，将分母换成 $2p+1$ 并求几何和，即得上述上下界。这里 $0<r_j\le1/3$，区间宽度随 $p\to\infty$ 趋零。作为边界核对，$q=0$ 时 $S=0$、$C=A_j=1$，裂项和给出 $U_M=1/M+\sum_{j<M}1/(j(j+1))=1=R(0)$，包括 $N=0$ 或 $M=1$ 的情形。

**有理证书保留解析试探速率（手工推导）。** 固定有理向量后的精度还不足以处理随 $N$ 改变的试探函数；系数舍入也须纳入同一个平方误差预算。将 $R(c)$ 按上式定义到实系数 $c\in\mathbb R^N$。对任意 $N\ge1$、这样的 $c$ 与有理精度 $\eta>0$，存在有理向量 $q$ 及有限整数 $M,p$，使采用上述 $L_{j,p},H_{j,p}$ 的证书满足

$$
d_N^2\le R(q)\le U_M(q),\qquad
|U_M(q)-R(c)|\le\eta.
$$

先控制全半轴上的舍入误差。换元 $u=kx$，再分别用 $(0,1)$ 上的 $\rho_1<1$ 与 $(1,\infty)$ 上的 $\rho_1=1/x$，得到

$$
\|\rho_k\|_2^2=\frac{\|\rho_1\|_2^2}{k}\le\frac2k,
\qquad
\left\|\sum_{k=1}^N(q_k-c_k)\rho_k\right\|_2
\le\sum_{k=1}^N|q_k-c_k|\sqrt{\frac2k}
\le2\sum_{k=1}^N|q_k-c_k|.
$$

选有理数 $B\ge\max\{1,\sqrt{R(c)}\}$，令

$$
\tau=\min\left\{1,\frac{\eta}{2(2B+1)}\right\},
\qquad |q_k-c_k|\le\frac{\tau}{2N}.
$$

有理数稠密性保证这样的 $q$ 存在。两个残差的差范数至多 $\tau$，展开平方范数即得

$$
|R(q)-R(c)|\le2B\tau+\tau^2
\le(2B+1)\tau\le\frac\eta2.
$$

再用这个 $q$ 计算 $C,S,A_j$，选整数 $M\ge\max\{1,4C^2/\eta\}$。记 $T_M=\sum_{j=1}^{M-1}|A_jS|$，选整数 $p\ge0$ 满足 $9^p\ge6(1+T_M)/\eta$。因为 $r_j\le1/3$，每个对数区间宽度满足

$$
H_{j,p}-L_{j,p}
\le\frac{3}{4(2p+1)9^p}\le\frac{3}{4\cdot9^p}.
$$

因而先前的积分余项估计给出

$$
0\le U_M(q)-R(q)
\le\frac{C^2}{M}+\frac{3T_M}{2\cdot9^p}
\le\frac\eta2.
$$

合并两项便有 $-\eta/2\le U_M(q)-R(c)\le\eta$，证明所述逼近；高端尾项 $S^2$ 始终保留。若原试探系数为复数，取实部只会减小误差：由于目标与基函数均为实值，$R(c)=R(\operatorname{Re}c)+\|\sum_k\operatorname{Im}(c_k)\rho_k\|_2^2$。故研究上界时，限制为实系数不损失任何可达速率。

特别地，对 $N_j\to\infty$、$N_j\ge2$ 的任意实系数试探序列，选择正有理数 $\eta_j$ 使 $\eta_j\log N_j\to0$（例如 $\eta_j=1/N_j$），上述构造给出同维数的有限有理证书 $U_j$，且

$$
\liminf_{j\to\infty}U_j\log N_j
=\liminf_{j\to\infty}R(c^{(j)})\log N_j.
$$

固定 $N$ 时，对全部有理 $q$ 和有限 $M,p$ 取下确界同样得到 $\inf U_M(q)=d_N^2$：一侧来自证书上界，另一侧先取逼近距离的实系数试探，再令 $\eta\downarrow0$。这说明有理认证不会损失所假定的尖锐速率；[@prob-appm-nyman-first-li-subsequence-rate] 所需的首个 Li 质量试探序列仍未构造，其计算复杂度也未得到控制。
:::

尾矩 $S=0$ 时，这个积分证书中的高端尾项与全部对数项同时消失。要判断这一约束是否损失首个 Li 质量所要求的尖锐速率，需要计算最优逼近的真实代价。

::: {.remark #rem-appm-nyman-balanced-rank-one title="零尾矩 Nyman 距离的精确秩一修正（手工推导）"}
沿用 [@prop-ch34-nyman-beurling-frozen-facts] 的函数与距离，全段不以 RH 或单重性为前提。下面在实空间 $H=L^2((0,\infty),\mathbb R)$ 中计算；实值目标与基函数保证复系数的虚部只增加平方误差，故实线性张成空间与原复空间的距离相同。定义单位尾向量

$$
t(x)=\begin{cases}0,&0<x<1,\\x^{-1},&x>1.\end{cases}
\qquad \|t\|_2^2=1,\qquad \langle\chi,t\rangle=0.
$$

端点取值不影响 $L^2$ 类。记 $P_N$ 为到实 Nyman 空间的正交投影，并令

$$
\begin{aligned}
p_N&=P_N\chi,&u_N&=P_Nt,\\
\alpha_N&=\|u_N\|_2^2,&\mu_N&=\langle p_N,t\rangle,\\
W_N&=\{v\in V_N:\langle v,t\rangle=0\},&
\widetilde d_N&=\operatorname{dist}(\chi,W_N).
\end{aligned}
$$

这里 $V_N$ 表示对应的实张成空间。因为 $x>1$ 上 $\rho_k(x)=1/(kx)$，任意 $v=\sum_{k\le N}c_k\rho_k$ 满足 $\langle v,t\rangle=\sum_{k\le N}c_k/k$；所以 $W_N$ 恰由尾部恒为零的试探函数组成。对每个 $N\ge1$，有精确公式

$$
\begin{aligned}
P_{W_N}\chi&=p_N-\frac{\mu_N}{\alpha_N}u_N,\\
\widetilde d_N^2&=d_N^2+\frac{|\mu_N|^2}{\alpha_N},
\qquad \frac12\le\alpha_N\le1.
\end{aligned}
$$

这些是**手工推导，未另经 Lean 核验**；现有冻结投影公式并不为这条约束修正自动赋予 Lean 证据。

**证明。** 对 $v\in V_N$，投影性质给出 $\langle v,t\rangle=\langle v,u_N\rangle$。因此 $W_N$ 是 $V_N$ 内垂直于 $u_N$ 的超平面，而 $\langle p_N,u_N\rangle=\mu_N$。为排除零分母，使用 $\rho_1\in V_N$、$\langle\rho_1,t\rangle=1$，以及

$$
1=|\langle\rho_1,u_N\rangle|^2
\le\|\rho_1\|_2^2\alpha_N\le2\alpha_N.
$$

最后一步分别用 $(0,1)$ 上 $0\le\rho_1<1$ 与 $(1,\infty)$ 上 $\rho_1=1/x$ 积分；投影为压缩映射又给出 $\alpha_N\le1$。所以 $p_N-(\mu_N/\alpha_N)u_N\in W_N$，且它与 $p_N$ 的差垂直于 $W_N$；$\chi-p_N$ 则垂直于整个 $V_N$。两次正交分解给出所述投影与平方距离。$\square$

这条修正作用于实际函数空间，不依赖某组系数是否唯一。它也可直接用已出现的 Gram 矩阵计算。令 $a_N=(1,1/2,\ldots,1/N)^{\top}$，$c_N=(\langle\rho_k,\chi\rangle)_{k\le N}$，$G_N^+$ 为实际实 Gram 矩阵的 Moore–Penrose 逆。由 [@prop-ch34-nyman-beurling-frozen-facts] 第 3 款中的投影公式，有限合成算子 $T_Nz=\sum_kz_k\rho_k$ 满足 $P_N=T_NG_N^+T_N^*$。于是

$$
\begin{aligned}
\alpha_N&=a_N^{\top}G_N^+a_N,&
\mu_N&=a_N^{\top}G_N^+c_N,\\
\widetilde d_N^2
 &=1-c_N^{\top}G_N^+c_N
   +\frac{|a_N^{\top}G_N^+c_N|^2}{a_N^{\top}G_N^+a_N},\\
z_N^{\mathrm{bal}}
 &=G_N^+c_N-\frac{a_N^{\top}G_N^+c_N}{a_N^{\top}G_N^+a_N}G_N^+a_N,\\
a_N^{\top}z_N^{\mathrm{bal}}&=0,&
T_Nz_N^{\mathrm{bal}}&=P_{W_N}\chi.
\end{aligned}
$$

这里 $T_N^*t=a_N$、$T_N^*\chi=c_N$；用 $\alpha_N=\langle t,P_Nt\rangle$ 与 $\mu_N=\langle t,P_N\chi\rangle$ 即得前两式。公式不要求 Gram 可逆；若可逆，可将 $G_N^+$ 换成 $G_N^{-1}$。这是冻结无约束投影公式的手工后续推导。

**最优配平为何保留尖锐速率。** 正交分解先给出

$$
\begin{aligned}
\langle\chi-p_N,t-u_N\rangle&=-\mu_N,&
\|t-u_N\|_2^2&=1-\alpha_N,\\
|\mu_N|^2&\le d_N^2(1-\alpha_N),&
d_N^2\le\widetilde d_N^2&\le\frac{d_N^2}{\alpha_N}\le2d_N^2.
\end{aligned}
$$

前一内积等式由 $\chi\perp t$ 及两个投影恒等式展开，随后用 Cauchy–Schwarz。因而配平保留距离趋零。对 $N_j\ge2$、$N_j\to\infty$，精确增量与分母界进一步给出

$$
\begin{aligned}
(\widetilde d_{N_j}^2-d_{N_j}^2)\log N_j\longrightarrow0
\quad\Longleftrightarrow\quad
\sqrt{\log N_j}\,|a_{N_j}^{\top}G_{N_j}^+c_{N_j}|\longrightarrow0.
\end{aligned}
$$

这个条件充分保证两种缩放平方距离具有同一 $\liminf$，包括无穷情形；所述等价针对沿同一序列的差趋零，而非声称下极限相等就必须满足该条件。关键是：保留有限的尖锐下极限时，对最优投影无须将这个矩估计另列为解析假设。

具体地，令 $\mathcal V=\overline{\bigcup_NV_N}$。嵌套性给出 $\alpha_N\uparrow\alpha_\infty\in[1/2,1]$，且当 $m\ge n$ 时 $\|u_m-u_n\|_2^2=\alpha_m-\alpha_n$。所以 $u_N$ 在 $H$ 中收敛到某个 $u_\infty\in\mathcal V$；$t-u_\infty$ 垂直于每个 $V_N$，故 $u_\infty=P_{\mathcal V}t$，并有 $\|u_\infty-u_N\|_2^2=\alpha_\infty-\alpha_N$。

若 $d_N\to0$，则 $p_N\to\chi$，从而 $\chi\in\mathcal V$、$\langle\chi,u_\infty\rangle=\langle\chi,t\rangle=0$。又因 $u_\infty-u_N\perp V_N$，

$$
\begin{aligned}
\mu_N&=-\langle\chi-p_N,u_\infty-u_N\rangle,\\
|\mu_N|^2&\le d_N^2(\alpha_\infty-\alpha_N),\\
d_N^2\le\widetilde d_N^2
 &\le\frac{\alpha_\infty}{\alpha_N}d_N^2,
\qquad \frac{\alpha_\infty}{\alpha_N}\longrightarrow1.
\end{aligned}
$$

这里不需要 $\alpha_\infty=1$。因而最优距离趋零时，零尾矩约束保留其渐近首项。对任意 $N_j\ge2$、$N_j\to\infty$，实际上无条件有扩展实数恒等式

$$
\liminf_j\widetilde d_{N_j}^2\log N_j
=\liminf_jd_{N_j}^2\log N_j.
$$

若右侧无穷，由 $\widetilde d_N\ge d_N$ 即得；若右侧有限，先取实现有限下极限的子序列，则 $d_{N_j}\to0$，而 $d_N$ 的单调性使全序列 $d_N\to0$。再用上面的渐近因子夹逼，即得两侧下极限相等。这不以外部 RH 为前提。

**用较小空间配平给定试探（手工推导）。** 修正不必计算 $p_N=P_N\chi$，也不必使用全部 $N$ 个方向。取 $1\le K\le N$ 与 $v=\sum_{k\le N}c_k\rho_k\in V_N$，定义

$$
\begin{aligned}
S(v)&=\langle v,t\rangle=\sum_{k\le N}\frac{c_k}{k},&
B_{N,K}v&=v-\frac{S(v)}{\alpha_K}u_K,\\
R(v)&=\|\chi-v\|_2^2.
\end{aligned}
$$

由 $\langle u_K,t\rangle=\alpha_K\ge1/2$，$B_{N,K}v\in W_N$。当 $K=N$ 时，记 $B_N=B_{N,N}$；它是 $V_N$ 到 $W_N$ 的正交投影，且仍有精确恒等式

$$
R(B_Nv)=R(v)
 -\frac{|\mu_N-S(v)|^2}{\alpha_N}
 +\frac{|\mu_N|^2}{\alpha_N}.
$$

一般 $K$ 对应斜投影。令 $e=\chi-v$、$z=e-\langle e,u_K\rangle u_K/\alpha_K$，先取 $w_K=t-u_K$。因为 $z,w_K\perp u_K$、$\langle e,t\rangle=-S(v)$，有

$$
\begin{aligned}
\chi-B_{N,K}v&=z-\frac{\langle z,w_K\rangle}{\alpha_K}u_K,\\
R(B_{N,K}v)&=\|z\|_2^2+\frac{|\langle z,w_K\rangle|^2}{\alpha_K}
 \le\left(1+\frac{\|w_K\|_2^2}{\alpha_K}\right)R(v).
\end{aligned}
$$

由 $\|w_K\|_2^2=1-\alpha_K$，恒有 $R(B_{N,K}v)\le R(v)/\alpha_K\le2R(v)$。若 $\chi\in\mathcal V$，则 $e\in\mathcal V$，在配对中可将 $t$ 换成 $u_\infty=P_{\mathcal V}t$。此时取 $w_K=u_\infty-u_K$，同一证明给出更强的界

$$
R(B_{N,K}v)\le\frac{\alpha_\infty}{\alpha_K}R(v),
\qquad \frac{\alpha_\infty}{\alpha_K}\longrightarrow1\quad(K\to\infty).
$$

设 $N_j\ge2$、$v_j\in V_{N_j}$、$1\le K_j\le N_j$ 且 $K_j\to\infty$。若 $L=\liminf_jR(v_j)\log N_j<\infty$，沿实现下极限的子序列有 $v_j\to\chi$，故 $\chi\in\mathcal V$，无须外部 RH。于是 $\liminf_jR(B_{N_j,K_j}v_j)\log N_j\le L$。不要求 $K_j$ 单调，也不要求 $\log K_j$ 与 $\log N_j$ 可比；例如 $K_j=\max\{1,\lfloor\log\log N_j\rfloor\}$ 即可。该比较保留可达上界，而非任意试探下极限的恒等式：$B_{N,K}(v+a u_K)=B_{N,K}v$。若原上界达到 $C_{\mathrm{Li}}$，下文的 Burnol 下界才另行将平衡序列的缩放误差下极限夹定在该常数；原始尖锐上界仍是条件。

**近似方向与精确有理配平。** 较小空间中的 $u_K=P_Kt$ 也可用 $\widehat u_K\in V_K$ 逼近。设 $0\le\varepsilon_K<\sqrt{\alpha_K}$ 且 $\|\widehat u_K-u_K\|_2\le\varepsilon_K$，定义

$$
\begin{aligned}
\gamma_K&=\langle\widehat u_K,t\rangle,&
D_K&=\alpha_K-\sqrt{\alpha_K}\varepsilon_K>0,\\
\widehat B_{N,K}v&=v-\frac{S(v)}{\gamma_K}\widehat u_K.
\end{aligned}
$$

在 $V_K$ 内与 $t$ 配对等于与 $u_K$ 配对，故 $|\gamma_K-\alpha_K|\le\sqrt{\alpha_K}\varepsilon_K$、$\gamma_K\ge D_K$，且 $S(\widehat B_{N,K}v)=0$。令 $Q_K$ 为到 $u_K^\perp$ 的正交投影，则

$$
\begin{aligned}
\frac{\widehat u_K}{\gamma_K}-\frac{u_K}{\alpha_K}
 &=\frac{Q_K(\widehat u_K-u_K)}{\gamma_K},\\
\|\widehat B_{N,K}v-B_{N,K}v\|_2
 &\le |S(v)|\frac{\varepsilon_K}{\gamma_K}
 \le\sqrt{R(v)}\frac{\varepsilon_K}{\gamma_K},\\
\sqrt{R(\widehat B_{N,K}v)}
 &\le\left(\sqrt{\frac{\alpha_\infty}{\alpha_K}}
        +\frac{\varepsilon_K}{\gamma_K}\right)\sqrt{R(v)}
 \qquad(\chi\in\mathcal V).
\end{aligned}
$$

第二行使用完整上尾误差 $|S(v)|^2\le R(v)$。因 $\alpha_K\ge1/2$，只需 $K_j\to\infty$、$\varepsilon_{K_j}\to0$，就仍有 $\liminf_jR(\widehat B_{N_j,K_j}v_j)\log N_j\le L$；不需要 $\sqrt{\log N_j}\varepsilon_{K_j}\to0$。实际遗漏能量 $\|u_N-u_K\|_2^2=\alpha_N-\alpha_K\le\alpha_\infty-\alpha_K\to0$，但此定性收敛不给出有效的 $K$ 选择或有限误差证书。下述证书取 $K=N$（记 $\widehat B_N=\widehat B_{N,N}$）；较小空间的近似方向可在维数 $K$ 内认证，并用实际 $\gamma_K$ 精确归一化。所有这些比较均为手工推导，未另经 Lean 检查。

**有理 Gram 残差的有限认证。** 上述全空间范数假设可以用有限数据检验，无须计算目标矩 $c_N=T_N^*\chi$。固定 $N\ge1$，简写 $G=G_N$、$a=a_N$。先由倒数断点构造对称有理中点矩阵 $\widehat G$ 及逐项半宽 $E_{kl}=E_{lk}\ge0$。取整数 $M\ge1$ 和已认证的有理对数区间 $L_j,H_j$，令 $p_{jk}=\lfloor j/k\rfloor$，则

$$
\begin{aligned}
J_{kl}(X)&=a_ka_l+\sum_{j=1}^{M-1}
 \left[a_ka_l+\frac{p_{jk}p_{jl}}{j(j+1)}
 -(a_kp_{jl}+a_lp_{jk})X_j\right],\\
J_{kl}(H)&\le G_{kl}\le J_{kl}(L)+\frac1M,
\qquad \delta_G=\max_k\sum_lE_{kl}.
\end{aligned}
$$

在各断点区间乘开 $\rho_k\rho_l$ 并积分即得求和项；$x>1$ 的积分为 $a_ka_l$，$0<x<1/M$ 的积分在 $[0,1/M]$ 内，对数系数非正。取区间中点与半宽即有 $|G-\widehat G|\le E$；本段矩阵绝对值及不等式按逐项解释。对称性给出 $\|G-\widehat G\|_{\mathrm{op}}\le\delta_G$。固定 $N$ 时，增大 $M$、细化有限个对数区间可任意缩小半宽。

若有理数 $g>0$ 满足 $\widehat G-(g+\delta_G)I\succeq0$，就有 $G\succeq gI$。该条件可用精确有理 $LDL^{\top}$ 分解认证，严格正的对角枢轴是充分检查。对有理候选 $r$，令 $e=Gr-a$，则

$$
\begin{aligned}
\|T_Nr-u_N\|_2^2&=e^{\top}G^{-1}e\le\mathcal E_N,\\
\mathcal E_N&:=\frac2g\left(
 \|\widehat G r-a\|_{\ell^2}^2+\delta_G^2\|r\|_{\ell^2}^2\right).
\end{aligned}
$$

确实，$u_N=T_NG^{-1}a$；展开合成差后，用 $G^{-1}\preceq g^{-1}I$、$e=(\widehat G r-a)+(G-\widehat G)r$ 及 $(x+y)^2\le2x^2+2y^2$ 即得。有理方程 $\widehat G r=a$ 的精确解可消去近似方程残差，但不能消去包络误差。

**有理预条件的双边能量证书。** 取任意有理 $N\times N$ 矩阵 $C$，先不假设可逆。定义

$$
\begin{aligned}
K&=C^{\top}GC,&\widehat K&=C^{\top}\widehat G C,&F&=|C|^{\top}E|C|,\\
\kappa&=\max_i\sum_j|(\widehat K-I)_{ij}|+\max_i\sum_jF_{ij}<1,\\
\widehat s&=C^{\top}(\widehat G r-a),&d&=|C|^{\top}E|r|,\\
L_C&=\sum_i\max\{|\widehat s_i|-d_i,0\}^2,&U_C&=\sum_i(|\widehat s_i|+d_i)^2,\\
\frac{L_C}{1+\kappa}&\le\|T_Nr-u_N\|_2^2\le\frac{U_C}{1-\kappa}.
\end{aligned}
$$

**证明。** 由 $|K-\widehat K|\le F$ 及对称矩阵的最大绝对行和界，$(1-\kappa)I\preceq K\preceq(1+\kappa)I$。所以 $K$ 正定，$Cz=0$ 必迫使 $z=0$，方阵 $C$ 及 $G$ 因而可逆。令 $s=C^{\top}e$，则 $e^{\top}G^{-1}e=s^{\top}K^{-1}s$；逆序界与 $|s_i-\widehat s_i|\le d_i$ 给出双边结论，全部端点均为有理数。$\square$

即使 $\widehat G r=a$，仍须保留 $U_C=\sum_i d_i^2$。若 $E=0$，则 $L_C=U_C$，只余 $1\pm\kappa$ 的能量因子。大的 $C$ 同时放大 $F$ 与 $d$；$\kappa\ge1$ 时本检验不给出逆或误差上界。

**部分基中的遗漏投影能量。** 全部方向近似正交并非必要。仍取上述有理方阵 $C$，将列分成两个非空块 $I,J$；记 $T_I=T_NC_I$，$u_I$ 为 $t$ 到 $\operatorname{ran}T_I$ 的正交投影。将 $K,\widehat K,F$ 按同样方式分块，并进行下列有理检查，其中 $d_0>0$：

$$
\begin{aligned}
K&=\begin{pmatrix}A&B\\B^{\top}&D\end{pmatrix},\\
\widehat K&=\begin{pmatrix}\widehat A&\widehat B\\\widehat B^{\top}&\widehat D\end{pmatrix},\\
\ell&=1-\max_i\sum_{j\in I}(|(\widehat A-I)_{ij}|+F_{ij})>0,&
\delta_J&=\max_{i\in J}\sum_{j\in J}F_{ij},\\
\widehat D-(d_0+\delta_J)I&\succeq0,&
\beta^2&=\sum_{i\in I,j\in J}(|\widehat B_{ij}|+F_{ij})^2,\\
\sigma&=d_0-\beta^2/\ell>0.
\end{aligned}
$$

这里 $\ell$ 的最大值遍历 $i\in I$，$\beta^2$ 是平方范数的有理上界。于是 $A\succeq\ell I$、$D\succeq d_0I$、$\|B\|_{\mathrm{op}}^2\le\beta^2$，舒尔补 $S=D-B^{\top}A^{-1}B\succeq\sigma I$。配方法推出 $K$ 正定，故又认证了 $C,G$ 可逆，而不要求全矩阵的 $\kappa<1$。令 $h=C^{\top}a=(h_I,h_J)$。对任意有理 $y$，取 $r=C(y,0)$，并令

$$
\begin{aligned}
f&=Ay-h_I,&q&=h_J-B^{\top}A^{-1}h_I,\\
\|T_Nr-u_N\|_2^2
 &=f^{\top}A^{-1}f+q^{\top}S^{-1}q,\\
\|u_N-u_I\|_2^2&=q^{\top}S^{-1}q.
\end{aligned}
$$

**证明。** $u_I=T_IA^{-1}h_I$；$T_Nr-u_I\in\operatorname{ran}T_I$ 与 $u_N-u_I$ 正交，故两项平方误差相加。消去保留块后，$T_NC_J-T_IA^{-1}B$ 的 Gram 阵为 $S$，与 $t$ 的配对向量为 $q$，并与保留块一起张成 $V_N$，所以第二项正是遗漏方向上的投影能量。$\square$

这一分解还给出无需求实际 $A^{-1}$ 的有理上界。定义

$$
\begin{aligned}
\mathcal E_I&=\frac1\ell\sum_{i\in I}
 (|(\widehat A y-h_I)_i|+(F_{II}|y|)_i)^2,\\
\widehat q&=h_J-\widehat B^{\top}y,&d_J&=F_{IJ}^{\top}|y|,\\
\mathcal E_{\mathrm{blk}}&=\mathcal E_I+
 \frac3\sigma\left(\|\widehat q\|_{\ell^2}^2+\|d_J\|_{\ell^2}^2
             +\frac{\beta^2\mathcal E_I}{\ell}\right),\\
\|T_Nr-u_N\|_2^2&\le\mathcal E_{\mathrm{blk}}.
\end{aligned}
$$

确实，$f^{\top}A^{-1}f\le\mathcal E_I$，且 $q=\widehat q+(\widehat B-B)^{\top}y+B^{\top}A^{-1}f$。后三项的平方范数至多 $3(\|\widehat q\|^2+\|d_J\|^2+\beta^2\mathcal E_I/\ell)$，因为 $\|A^{-1}f\|^2\le\mathcal E_I/\ell$；再用 $S^{-1}\preceq\sigma^{-1}I$ 即得。条目误差同时进入 $\ell,\delta_J,\beta^2,\mathcal E_I,d_J$，不能只在保留块计算残差。

在抽象 Gram 算例 $A=D=1$、$B=0$、$h_I=h_J=y=1/2$ 中，保留块残差为零，遗漏能量仍为 $1/4$；它仅说明投影机制，不声称这些数据来自实际 Nyman 基。上述分块条件是充分条件，失败不意味着实际 Gram 奇异。三种认证均为**手工推导，未另经 Lean 核验**；没有给出随维数一致的稳定性、复杂度或原始尖锐试探序列。

若上述任一种有理检查给出 $\mathcal E_N\le\eta_N^2$（全预条件情形取 $\mathcal E_N=U_C/(1-\kappa)$，分块情形取 $\mathcal E_N=\mathcal E_{\mathrm{blk}}$），其中 $0<\eta_N<1/2$ 为有理数，则令 $\widehat u_N=T_Nr$、$\varepsilon_N=\eta_N$ 就满足前述逼近条件，且实际尾矩仍可精确计算：

$$
\gamma_N=a^{\top}r\ge\alpha_N-\eta_N
 \ge\frac12-\eta_N>0.
$$

这里用了 $|\gamma_N-\alpha_N|\le\sqrt{\alpha_N}\eta_N\le\eta_N$。沿用前面的归一化恒等式，可以直接以实际 $\gamma_N$ 替代保守分母 $D_N$；当 $\chi\in\mathcal V$ 时，

$$
\sqrt{R(\widehat B_Nv)}
 \le\left(\sqrt{\frac{\alpha_\infty}{\alpha_N}}
          +\frac{\eta_N}{\gamma_N}\right)\sqrt{R(v)}.
$$

因此，对前述缩放误差下极限有限的试探，沿维数趋于无穷的序列认证 $\mathcal E_{N_j}\to0$ 就足够保留尖锐可达上界，不需要计算 $P_N\chi$。这里没有给出与维数无关的谱隙：$g,\ell,\sigma$ 可能缩小，Gram 包络误差还会被候选系数与换基放大，这些因素均须保留在精度预算中。Gram 认证阶段使用有理对数包络；配平后的试探误差证书才没有对数项。这些残差与包络公式仍是手工推导，未另经 Lean 核验。

对每个正精度 $\varepsilon_N$，这种近似在有理系数内存在：若 $u_N=\sum_{k\le N}z_k\rho_k$，取有理 $r_k$ 并用前面的合成范数界，使 $\sum_k|r_k-z_k|\sqrt{2/k}\le\varepsilon_N$，即可令 $\widehat u_N=\sum_kr_k\rho_k$。原试探系数 $c_k$ 也为有理数时，$\gamma_N=\sum_kr_k/k$ 为严格正的有理数，故 $b_k=c_k-S(v)r_k/\gamma_N$ 全为有理数且 $\sum_kb_k/k=0$。记 $C_b=1+\sum_k|b_k|$、$A_j(b)=1+\sum_kb_k\lfloor j/k\rfloor$，原积分证书化为

$$
\begin{aligned}
U_M^{\mathrm{bal}}(b)&=\frac{C_b^2}{M}
       +\sum_{j=1}^{M-1}\frac{A_j(b)^2}{j(j+1)},\\
d_N^2&\le R(\widehat B_Nv)\le U_M^{\mathrm{bal}}(b),\\
0&\le U_M^{\mathrm{bal}}(b)-R(\widehat B_Nv)\le\frac{C_b^2}{M}.
\end{aligned}
$$

因此，先将任意实系数原试探按前面的预算有理化，使平方误差开销为 $o(1/\log N_j)$，再取 $\varepsilon_{N_j}\to0$ 并精确归一化配平，最后选 $C_{b^{(j)}}^2/M_j=o(1/\log N_j)$，就得到仅含有理运算的零尾证书 $U_j$，满足 $\liminf_jU_j\log N_j\le L$。最终证书不再需要对数区间，也没有额外的原试探尾矩假设；这里给出有限认证及近似存在性，尚无随维数变化的投影计算复杂度界，也未给出达到 $C_{\mathrm{Li}}$ 的原始试探构造。以上同样是**手工推导，未另经 Lean 核验**。

边界上，$N=0$ 时两个空间均为 $\{0\}$，所以 $d_0=\widetilde d_0=1$，不使用分母公式。$N=1$ 时尾矩条件迫使唯一系数为零，故 $W_1=\{0\}$、$\widetilde d_1^2=1$；这与修正式完全一致。
:::

无论是否施加零尾矩约束，积分证书都可提供下面矩形判据所需的 $U$：一旦有限有理计算得到的 $U_M(q)$ 达到对应门槛，就可排除该区域。它本身不保证某个给定的 $q,M$ 达到门槛。

::: {.remark #rem-appm-nyman-rectangle-infimum title="任意正下限高度的 Nyman 矩形门槛（手工推导）"}
记 $b=\tfrac12+\delta$，其中 $0<\delta<\tfrac12$，并设 $0<h\le T$。在几何区域

$$
\mathcal R_{\delta,h,T}=\{\beta+i\gamma:b\le\beta<1,\ h\le|\gamma|\le T\}
$$

上定义

$$
\begin{aligned}
F(\beta,\gamma)&=\frac{(2\beta-1)((1-\beta)^2+\gamma^2)}{(\beta^2+\gamma^2)^2},\\
K(\delta,T)&=\frac{2\delta((\tfrac12-\delta)^2+T^2)}{((\tfrac12+\delta)^2+T^2)^2},
\qquad B(h)=\frac{h^2}{(1+h^2)^2}.
\end{aligned}
$$

[@prop-ch34-nyman-beurling-frozen-facts] 第 4 款保证：若 $\rho=\beta+i\gamma$ 是此区域内的非平凡零点，则每个 $N\ge0$ 都有 $d_N^2\ge F(\beta,\gamma)$。下面对这个几何下界的优化是**手工推导，未另经 Lean 核验**：

$$
\inf_{\mathcal R_{\delta,h,T}}F=\min\{K(\delta,T),B(h)\}>0.
$$

当 $K(\delta,T)\le B(h)$ 时，最小值恰在 $\beta=b$、$|\gamma|=T$ 取到；当 $B(h)<K(\delta,T)$ 时，下确界不取到，可由固定 $|\gamma|=h$、令 $\beta\uparrow1$ 逼近。因此，对某个有限 $N$，认证 $d_N^2\le U$ 后，下列任一条件都排除此矩形中的非平凡零点：

$$
\begin{cases}
U<K(\delta,T),&K(\delta,T)\le B(h),\\
U\le B(h),&B(h)<K(\delta,T).
\end{cases}
$$

**证明。** 令 $y=(2\beta-1)/(\beta^2+\gamma^2)$，则 $F=y(1-y)$。写 $y_-=2\delta/(b^2+T^2)$ 与 $y_+=1/(1+h^2)$。直接交叉相乘给出

$$
\begin{aligned}
y-y_-&=\frac{(\beta-b)(\beta+b-2\beta b+2T^2)+(2b-1)(T^2-\gamma^2)}{(\beta^2+\gamma^2)(b^2+T^2)}\ge0,\\
y_+-y&=\frac{(1-\beta)^2+2h^2(1-\beta)+(\gamma^2-h^2)}{(1+h^2)(\beta^2+\gamma^2)}>0.
\end{aligned}
$$

第一式中 $\beta+b-2\beta b=\beta(1-b)+b(1-\beta)>0$，故等号恰在 $\beta=b$、$|\gamma|=T$ 成立。于是 $0<y_-\le y<y_+<1$，且 $K=y_-(1-y_-)$、$B=y_+(1-y_+)$。由

$$
K-B=(y_--y_+)(1-y_--y_+)
$$

可知 $K\le B$ 等价于 $y_-+y_+\le1$。此时

$$
F-K=(y-y_-)(1-y-y_-)\ge0,
$$

第二因子严格为正，等号恰在上述矩形端点成立。若 $B<K$，则 $y_-+y_+>1$，从而

$$
F-B=(y_+-y)(y+y_+-1)>0.
$$

固定 $|\gamma|=h$ 并令 $\beta\uparrow1$，有 $y\to y_+$、$F\to B$，这证明了下确界及其取到情况；结合 $F\le d_N^2\le U$ 即得排零条件。$\square$

开边界使第二种情形允许 $U=B(h)$；第一种情形（包括 $K=B$）仍须严格不等号，因为几何下界在矩形内确实取等。这里的最优性只针对 $F$，不声称真实距离或零点会取到这些几何值。任意有限试探系数的误差平方上界仍可充当 $U$，无需求出最优投影。

例如 $\delta=h=\tfrac14$、$T=2$ 时，$B=\tfrac{16}{289}<K=\tfrac{520}{5329}$，所以 $U\le\tfrac{16}{289}$ 已足以排除此矩形；这只是门槛算例，并未计算出达到门槛的试探误差。取 $h=1$ 时有 $y_+=\tfrac12$，因而总是 $K<B$，恢复上高度端点给出的门槛。反之，$h\downarrow0$ 时 $B(h)\to0$，不能删去正下限高度后仍沿用一个统一正门槛。
:::

下面给出一组实际达到排零门槛的有理试探系数，让误差证书与零点几何之间的连接可以逐项手算。

::: {.example #ex-appm-nyman-rational-trial title="三项有理试探的排零证书（手工推导）"}
沿用 [@prop-ch34-nyman-beurling-frozen-facts] 的 $\chi,\rho_k,d_N$，取

$$
\begin{aligned}
q&=(-1,1,\tfrac32),& v&=-\rho_1+\rho_2+\tfrac32\rho_3,\\
S&=\sum_{k=1}^3\frac{q_k}{k}=-1+\tfrac12+\tfrac12=0,&
R&=\int_0^\infty|\chi(x)-v(x)|^2\,dx.
\end{aligned}
$$

以下积分、有限和与排零组合均为**手工推导，未另经 Lean 核验**。$x>1$ 时 $v(x)=S/x=0$，所以该端尾部恰为零。在 $1/(j+1)<x<1/j$（$j\ge1$）上，$\lfloor1/(kx)\rfloor=\lfloor j/k\rfloor$，故

$$
\begin{aligned}
\chi(x)-v(x)&=1-S/x+\sum_{k=1}^3q_k\lfloor j/k\rfloor=A_j,\\
A_j&=1-j+\lfloor j/2\rfloor+\tfrac32\lfloor j/3\rfloor,\\
A_{j+6}&=A_j,\qquad (A_0,A_1,A_2,A_3,A_4,A_5)=(1,0,0,\tfrac12,\tfrac12,-\tfrac12).
\end{aligned}
$$

断点是零测集。取 $M=256$，用 $|\chi-v|\le1+\sum_k|q_k|=\tfrac92$ 控制 $0<x<1/M$，得到只含有理数的证书

$$
\begin{aligned}
I_{256}&=\sum_{j=1}^{255}\frac{A_j^2}{j(j+1)},\\
d_3^2&\le R\le U_{256}:=I_{256}+\frac{81}{1024}.
\end{aligned}
$$

无需列出这个有限和的大分母，也能严格比较门槛。令 $w_j=1/(j(j+1))$。首六项之和为 $11/168$；以 $j=6m+1$ 开始的每个完整六项块，其平方序列为递增的 $(0,0,\tfrac14,\tfrac14,\tfrac14,1)$，均值为 $7/24$，而 $w_j$ 递减。对块内的 $a_i=A_{6m+i}^2$ 与 $w_{6m+i}$，有

$$
\sum_{i=1}^6a_iw_{6m+i}-\frac7{24}\sum_{i=1}^6w_{6m+i}
=\frac16\sum_{1\le i<k\le6}(a_i-a_k)(w_{6m+i}-w_{6m+k})\le0.
$$

从 $j=7$ 到 $252$ 全是完整块；末三项 $j=253,254,255$ 的平方为 $0,0,\tfrac14$，各自也不超过 $7/24$。利用 $w_j=1/j-1/(j+1)$，得到

$$
\begin{aligned}
I_{256}&\le\frac{11}{168}+\frac7{24}\left(\frac17-\frac1{256}\right)<\frac3{28},\\
U_{256}&<\frac3{28}+\frac{81}{1024}=\frac{1335}{7168}<\frac3{16}.
\end{aligned}
$$

因此 [@prop-ch34-nyman-beurling-frozen-facts] 第 4 款排除了 $\tfrac12<\operatorname{Re}\rho<1$ 且 $\tfrac14\le|1-1/\rho|^2\le\tfrac34$ 的零点：该环带会迫使 $d_3^2\ge\tfrac3{16}$。矩形读法则取 $\delta=\tfrac14$、$h=\tfrac34$、$T=1$；此时 $K=\tfrac{136}{625}<B=\tfrac{144}{625}$ 且 $U_{256}<\tfrac3{16}<K$，故 [@rem-appm-nyman-rectangle-infimum] 排除 $\tfrac34\le\operatorname{Re}\rho<1$、$\tfrac34\le|\operatorname{Im}\rho|\le1$ 的非平凡零点，包含所列闭边界。这是低高度的教学算例，展示有限有理残差怎样调用零点下界；证据范围限于上述区域，单个有限证书只提供局部排零。
:::

有限误差证书限制零点的位置；当尺寸趋于无穷时，误差下降的首项还会限制同一位置能容纳的重数。这把 Nyman 逼近与 Li 质量接到了 RH 之后仍开放的单零点问题上。

要将有限零点族与总质量比较，先给出一个不依赖 RH、且保留解析重数的计数界。

::: {.proposition #prop-appm-explicit-unit-zero-count title="单位虚部窗口的显式零点计数" lean="D5/S3/Weil/ZeroData/ExplicitLargeHeightZeroCount.zetaZeroConfig_large_count_explicit"}
记 $N_\zeta(a,b)$ 为所有满足 $a<\operatorname{Im}\rho\le b$ 的非平凡 $\zeta$ 零点的解析重数之和。对每个实数 $t$，若 $4\le|t|$，则

$$
N_\zeta(t,t+1)\le128\log(|t|+3).
$$
:::

::: proof
Jensen 圆盘估计先将同一窗口中 $\operatorname{Re}\rho\ge1/2$ 的重数之和界为 $64\log(|t|+3)$，再用保持虚部与重数的反射 $\rho\mapsto1-\bar\rho$ 覆盖整个临界带。窗口左开右闭，系数 $128$ 不要求单重性。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-appm-burnol-li-multiplicity-penalty title="Burnol–Li 重零点惩罚与子序列速率（文献结果与手工推导）"}
沿用 [@prop-ch34-nyman-beurling-frozen-facts] 的全空间距离 $d_N$。先用外部已核验的 RH（[@conj-riemann-hypothesis]）；记 $\mathcal Z$ 为互异非平凡零点的集合，包含正、负两种虚部，$m_\rho\ge1$ 为解析重数。由 [@prop-ch34-li-sagitta-frozen] 第 2、3 款的冻结质量恒等式，再用 $\rho(1-\rho)=|\rho|^2$，手工得到

$$
C_{\mathrm{Li}}:=2\lambda_1
=2+\gamma_{\mathrm{EM}}-\log(4\pi)
=\sum_{\rho\in\mathcal Z}\frac{m_\rho}{|\rho|^2}.
$$

**从单位窗口得到数值 Li 尾界（手工推导）。** 对任意实数 $H\ge4$，定义

$$
\mathcal R(H):=\sum_{|\operatorname{Im}\rho|>H}\frac{m_\rho}{|\rho|^2}.
$$

正虚部窗口 $(H+j,H+j+1]$（$j=0,1,\ldots$）无遗漏、无重叠地覆盖 $(H,\infty)$。由 [@prop-appm-explicit-unit-zero-count]，每个窗口中的重数之和至多为 $128\log(H+j+3)$。窗口中 $|\rho|^2\ge(\operatorname{Im}\rho)^2>(H+j)^2$，共轭配对再给出因子 $2$，故

$$
\mathcal R(H)\le256\sum_{j=0}^\infty
 \frac{\log(H+j+3)}{(H+j)^2}.
$$

令 $f(x)=\log(x+3)/x^2$。对 $x\ge4$，有 $f(x)>0$ 且 $f'(x)=[x/(x+3)-2\log(x+3)]/x^3<0$。因而该级数不超过 $f(H)+\int_H^\infty f(x)\,dx$；分部积分给出

$$
\begin{aligned}
\int_H^\infty f(x)\,dx
 &=\frac{\log(H+3)}H+\frac13\log\left(1+\frac3H\right),\\
\mathcal R(H)\le V_H
 &:=256\left[\frac{(H+1)\log(H+3)}{H^2}
       +\frac13\log\left(1+\frac3H\right)\right]\\
 &\le\frac{256}H\left[\left(1+\frac1H\right)\log(H+3)+1\right].
\end{aligned}
$$

最后一步使用 $\log(1+u)\le u$。这里保留了 $j=0$ 的完整窗口；恰好位于 $H$ 的零点属于有限部分，位于 $H+j+1$ 的零点只在该窗口中计入一次。$V_H$ 只需 $H$，不需未知的低高度计数常数。尾界本身也不需 RH；RH 用于上面将总质量识别为 $C_{\mathrm{Li}}$ 的等式。

还可完全避开小数对数计算。若 $H=2^k$、整数 $k\ge2$，则 $H+3<2^{k+1}$、$\log2<1$，从而

$$
\mathcal R(2^k)<256\left(\frac{k+2}{2^k}
                              +\frac{k+1}{2^{2k}}\right).
$$

例如，$H=2^{27}=134217728$ 时，右侧是 $7424/H+7168/H^2<7425/H<1/10001$；最后一个严格比较等价于整数不等式 $7425\cdot10001=74257425<134217728$。这是一项保守的数值尾证书。在前述临界线定位下，任意高度 $0<\tau\le100$、重数至少为 $2$ 的共轭零点对在下文的 $E$ 中贡献至少 $4/(1/4+\tau^2)>4/10001$，所以该高零点尾小于这一额外代价的四分之一。若 $F_H$ 为所有满足 $|\operatorname{Im}\rho|\le H$ 的互异非平凡零点，且含有这样的一对，则

$$
\begin{aligned}
\sum_{\rho\in F_H}\frac{m_\rho^2}{|\rho|^2}
 &=C_{\mathrm{Li}}-\mathcal R(H)
 +\sum_{\rho\in F_H}\frac{m_\rho(m_\rho-1)}{|\rho|^2}\\
 &>C_{\mathrm{Li}}+\frac3{10001}.
\end{aligned}
$$

这里的完整有限集不等于已经认证完整的零点表；实际证书遗漏的低零点或被截断的解析重数仍须另计。所列尾界只估计线性重数质量；平方重数尾在下文另行控制，匹配的算术逼近上界仍未给出。上述积分与数值比较均为手工推导，未另经 Lean 核验。

**所用文献下界。** J.-F. Burnol，*A lower bound in an approximation problem involving the zeros of the Riemann zeta function*，*Adv. Math.* **170**(1), 56–70, 2002，定理 1.3（[固定工作稿 math/0103058v2](https://arxiv.org/abs/math/0103058v2)，DOI [10.1006/aima.2001.2066](https://doi.org/10.1006/aima.2001.2066)）处理的是连续伸缩空间 $\mathcal B_a=\operatorname{span}_{\mathbb C}\{x\mapsto\{\theta/x\}:a\le\theta\le1\}$ 与距离 $D(a)=\operatorname{dist}(\chi,\mathcal B_a)$。因 $V_N\subseteq\mathcal B_{1/N}$，有 $d_N\ge D(1/N)$；将其非负下界平方并沿 $a=1/N$ 取极限下确界，得到

$$
L:=\liminf_{N\to\infty}d_N^2\log N
\ \ge\ \sum_{\rho\in\mathcal Z}\frac{m_\rho^2}{|\rho|^2}.
$$

这是**文献结果的手工移用，未另经 Lean 核验**。距离始终在 $L^2(0,\infty)$ 中；对实系数试探向量，必须保留 $x>1$ 上的误差 $|\sum_{k\le N}q_k/k|^2$，如 [@rem-appm-nyman-breakpoint-certificate]，不能以仅在 $(0,1)$ 上积分的较小误差替代它。

**重数的精确额外代价（手工推导）。** 定义非负扩展实数

$$
E:=\sum_{\rho\in\mathcal Z}\frac{m_\rho(m_\rho-1)}{|\rho|^2}.
$$

于是 $L\ge C_{\mathrm{Li}}+E$，且 $E=0$ 当且仅当每个零点都单重。这里不需要先假设平方重数和收敛：固定有限集 $F\subset\mathcal Z$，对任意包含 $F$ 的有限集 $G$，有

$$
L\ge\sum_{\rho\in G}\frac{m_\rho^2}{|\rho|^2}
\ge\sum_{\rho\in G}\frac{m_\rho}{|\rho|^2}
+\sum_{\rho\in F}\frac{m_\rho(m_\rho-1)}{|\rho|^2}.
$$

先令 $G$ 穷尽零点，第一项趋于有限数 $C_{\mathrm{Li}}$；再对 $F$ 取上确界，即得结论。各项非负且分母严格为正，所以 $E=0$ 恰好迫使所有 $m_\rho=1$。

**平方重数尾与总缺陷的有限截断（手工推导）。** 同一重数约定还给出可计算的收敛速度。由 [@prop-appm-explicit-unit-zero-count]，对 $x\ge4$，窗口 $(x,x+1]$ 内的解析重数之和至多为 $128\log(x+3)$，无需 RH 或单重性。对任意实数 $H\ge4$，记

$$
\begin{aligned}
\mathcal E(H)&:=\sum_{|\operatorname{Im}\rho|>H}
 \frac{m_\rho(m_\rho-1)}{|\rho|^2},\\
\mathcal S_2(H)&:=\sum_{|\operatorname{Im}\rho|>H}
 \frac{m_\rho^2}{|\rho|^2},\qquad \ell_H:=\log(H+3).
\end{aligned}
$$

在每个正虚部窗口 $(H+j,H+j+1]$ 内，令 $M_j$ 为重数之和。因重数非负，$\sum m_\rho^2\le M_j^2\le128^2\log^2(H+j+3)$；又有 $|\rho|^2>(H+j)^2$，共轭配对因而给出

$$
0\le\mathcal E(H)\le\mathcal S_2(H)
\le32768\sum_{j=0}^\infty
 \frac{\log^2(H+j+3)}{(H+j)^2}.
$$

函数 $f_2(x)=\log^2(x+3)/x^2$ 在 $x\ge4$ 时为正且递减，因为
$f_2'(x)=2\log(x+3)[x/(x+3)-\log(x+3)]/x^3<0$。对 $x\ge H$，还有 $\log(x+3)\le\ell_H+\log(x/H)$。用 $x=Hu$ 及 $\int_1^\infty u^{-2}(\log u)^r\,du=r!$（$r=0,1,2$；逐次分部积分），得到

$$
\begin{aligned}
\int_H^\infty f_2(x)\,dx
 &\le\frac{\ell_H^2+2\ell_H+2}{H},\\
\mathcal S_2(H)\le W_H
 &:=32768\left[\frac{\ell_H^2}{H^2}
       +\frac{\ell_H^2+2\ell_H+2}{H}\right].
\end{aligned}
$$

这里级数比较保留了 $f_2(H)$，所以首个完整窗口仍计入；恰好位于 $H$ 的零点只属于有限部分。$W_H=O(\log^2 H/H)\to0$，且这一尾界不依赖临界线定位。有限高度内只有有限多个互异零点，故总平方重数和与 $E$ 都是有限实数。在前述 RH 定位下，可据此将 Burnol–Li 分解写成收敛级数的等式 $\sum_{\rho\in\mathcal Z}m_\rho^2/|\rho|^2=C_{\mathrm{Li}}+E$。

若 $E_H:=\sum_{|\operatorname{Im}\rho|\le H}m_\rho(m_\rho-1)/|\rho|^2$，则 $E_H\le E\le E_H+W_H$。例如，对整数 $k\ge2$，由 $\ell_{2^k}<k+1$ 得

$$
W_{2^k}<32768\left[
 \frac{(k+1)^2}{2^{2k}}+\frac{(k+2)^2+1}{2^k}\right].
$$

取 $H=2^{40}$，右侧为 $1765/2^{25}+1681/2^{65}<1766/2^{25}<1/10001$；最后一步是整数比较 $1766\cdot10001=17661766<33554432$。这给出总缺陷的显式截断误差，但计算 $E_H$ 仍须认证有限高度内零点表的完整性与实际解析重数；遗漏低零点或少计重数的损失不能归入 $W_H$。即使该有限表全为单重，也只推出 $E\le W_H$，不排除更高处的重零点。上述尾界及收敛论证均为手工推导，未另经 Lean 核验；达到 $C_{\mathrm{Li}}$ 的距离上界仍是下面的开放条件。

**不预设 RH 的定位—重数分解（手工推导）。** 现在暂不使用临界线定位，仍令 $\mathcal Z$ 包含整个临界带的互异非平凡零点及其实际解析重数。记两个收敛的正质量为

$$
S_1:=\sum_{\rho\in\mathcal Z}\frac{m_\rho}{|\rho|^2},
\qquad
S_2:=\sum_{\rho\in\mathcal Z}\frac{m_\rho^2}{|\rho|^2}.
$$

它们的收敛性由上面的无条件尾界保证，且 $E=S_2-S_1$。首个 Li 质量的无条件公式则是 [@prop-ch34-li-sagitta-frozen] 第 2、3 款给出的
$C_{\mathrm{Li}}=\sum_\rho m_\rho/[\rho(1-\rho)]$；不能在未定位前逐项把 $\rho(1-\rho)$ 换成 $|\rho|^2$。反射后，两种线性质量的差恰好为非负的定位缺陷：

$$
\begin{aligned}
D_{\mathrm{off}}
 &:=\frac12\sum_{\rho\in\mathcal Z}
 \frac{m_\rho(1-2\operatorname{Re}\rho)^2}
 {|\rho|^2|1-\rho|^2},\\
S_1-C_{\mathrm{Li}}&=D_{\mathrm{off}},\qquad
S_2-C_{\mathrm{Li}}=E+D_{\mathrm{off}}\ge0.
\end{aligned}
$$

**证明。** 写 $\rho=\beta+i\gamma$、$A=|\rho|^2$ 与 $B=|1-\rho|^2$。直接通分得到

$$
\begin{aligned}
\operatorname{Re}\frac1{\rho(1-\rho)}
 &=\frac{\beta(1-\beta)+\gamma^2}{AB}>0,\\
\frac12\left(\frac1A+\frac1B\right)
 -\operatorname{Re}\frac1{\rho(1-\rho)}
 &=\frac{(1-2\beta)^2}{2AB}.
\end{aligned}
$$

保持重数的反射 $\rho\mapsto1-\bar\rho$ 交换 $A,B$，因此 $\sum_\rho m_\rho/B=S_1$。Li 公式中的复级数由其冻结的 `HasSum` 绝对收敛；右侧非负级数又被 $\frac12\sum_\rho m_\rho(A^{-1}+B^{-1})=S_1$ 控制。故可求和取实部，得到 $S_1-C_{\mathrm{Li}}=D_{\mathrm{off}}$；再加上 $S_2-S_1=E$ 即得第二式。$\square$

因此 $D_{\mathrm{off}}=0$ 当且仅当所有非平凡零点均在临界线上，而 $E=0$ 当且仅当它们均单重。精确取等 $S_2=C_{\mathrm{Li}}$ 当且仅当这两个条件同时成立；在正文已知的 RH 下，剩余差恰为 $E$。这分清了独立定位机制与定位之后的单重性问题，没有证明取等。

该分解也保留有限证书。对任意 $H\ge4$，取包含全部 $|\operatorname{Im}\rho|\le H$ 零点、使用实际重数的完整有限集 $F_H$，令 $E_H,D_{\mathrm{off},H}$ 为相应截断。它及其补集均在反射下闭合，且上述 Li 实部核为正，故

$$
\begin{aligned}
0&\le (S_2-C_{\mathrm{Li}})-(E_H+D_{\mathrm{off},H})\\
 &=\sum_{\rho\notin F_H}\frac{m_\rho^2}{|\rho|^2}
 -\sum_{\rho\notin F_H}m_\rho\operatorname{Re}\frac1{\rho(1-\rho)}
 \le W_H.
\end{aligned}
$$

所以同一 $W_H$ 无条件控制总缺陷，而不能只用有限表内没有重根或离线点就断言总缺陷为零。这里的代数、反射求和与截断比较均为手工推导，未另经 Lean 核验；也没有给出匹配的距离上界。

**定位缺陷的更快尾界（手工推导）。** 总缺陷的两个分量不必使用同一截断精度。仍不预设 RH 或单重性，令

$$
\mathcal D_{\mathrm{off}}(H):=D_{\mathrm{off}}-D_{\mathrm{off},H}
=\frac12\sum_{|\operatorname{Im}\rho|>H}
 \frac{m_\rho(1-2\operatorname{Re}\rho)^2}
 {|\rho|^2|1-\rho|^2}.
$$

对 $\rho=\beta+i\gamma$，临界带条件 $0<\beta<1$ 给出 $(1-2\beta)^2\le1$ 及 $|\rho|^2|1-\rho|^2\ge\gamma^4$。共轭配对的因子 $2$ 抵消定义中的 $1/2$，故由 [@prop-appm-explicit-unit-zero-count]，

$$
0\le\mathcal D_{\mathrm{off}}(H)
\le128\sum_{j=0}^\infty
 \frac{\log(H+j+3)}{(H+j)^4}\qquad(H\ge4).
$$

这里仍按解析重数线性求和，无须将每个窗口的总重数平方。函数 $f_4(x)=\log(x+3)/x^4$ 在 $x\ge4$ 为正且递减，因为 $f_4'(x)=[x/(x+3)-4\log(x+3)]/x^5<0$。沿用 $\ell_H=\log(H+3)$ 及 $\log(x+3)\le\ell_H+\log(x/H)$（$x\ge H$），保留首个窗口并积分得

$$
\begin{aligned}
\int_H^\infty f_4(x)\,dx
 &\le\frac1{H^3}\int_1^\infty
       \frac{\ell_H+\log u}{u^4}\,du
 =\frac{\ell_H/3+1/9}{H^3},\\
\mathcal D_{\mathrm{off}}(H)\le Z_H
 &:=128\left[\frac{\ell_H}{H^4}
              +\frac{\ell_H/3+1/9}{H^3}\right]
 =O\!\left(\frac{\log H}{H^3}\right).
\end{aligned}
$$

所用积分 $\int_1^\infty u^{-4}\,du=1/3$ 与 $\int_1^\infty u^{-4}\log u\,du=1/9$ 分别由直接积分和一次分部积分得到。窗口仍为左开右闭的 $(H+j,H+j+1]$；高度恰为 $H$ 的零点只计入有限部分。取 $H=256=2^8$，由 $\ell_{256}<9$ 得到完全有理的证书

$$
\mathcal D_{\mathrm{off}}(256)\le Z_{256}
<128\left[\frac9{2^{32}}+\frac{28}{9\cdot2^{24}}\right]
=\frac{7249}{301989888}<\frac1{40000}.
$$

最后一步等价于整数比较 $7249\cdot40000=289960000<301989888$。因此 $D_{\mathrm{off},H}\le D_{\mathrm{off}}\le D_{\mathrm{off},H}+Z_H$，而重数分量仍由 $E_H\le E\le E_H+W_H$ 控制；后者的保守包络只按 $O(\log^2 H/H)$ 衰减。定位尾界较快，是因为缺陷核有两个平方模分母，并不说明单重性也得到同样的误差率。计算有限部分仍须认证零点表完整且重数准确；即使表内定位缺陷为零，也只能据此把总定位缺陷界为 $Z_H$。这项不预设 RH 的尾估计及有理比较均为手工推导，未另经 Lean 核验，不构成独立定位证明。

**从总缺陷预算到有限高度约束（手工推导）。** 精确取等之外，一个小的正缺陷也有几何意义。仍不预设 RH，假设已独立认证全体零点的上界

$$
0\le\Delta:=S_2-C_{\mathrm{Li}}=E+D_{\mathrm{off}}
\le\varepsilon,\qquad \varepsilon\ge0.
$$

固定 $T>0$。非平凡 ζ 零点不为实数：对 $0<s<1$，交错级数 $\eta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}>0$（将相邻奇偶项配对），而 $\eta(s)=(1-2^{1-s})\zeta(s)$。对任意 $|\operatorname{Im}\rho|\le T$ 的零点，可在它与保持高度、重数的反射 $1-\bar\rho$ 之间选取实部不超过 $1/2$ 的一个，再保留它的不同共轭点。这两项的平方模均至多为 $T^2+1/4$，故其重数 $m$ 满足

$$
\begin{aligned}
\Delta&\ge E\ge\frac{2m(m-1)}{T^2+1/4},\\
m&\le\frac{1+\sqrt{1+2\varepsilon(T^2+1/4)}}2.
\end{aligned}
$$

因此 $\varepsilon<4/(T^2+1/4)$ 排除该高度内的所有重零点。这个阈值无需先把零点放上临界线；反射用来选择较小的分母，共轭用来保证两枚不同零点，不能把二者的作用混为一谈。

定位预算则要保留完整四点轨道。设 $\rho=\beta+i\gamma$ 离开临界线，重数为 $m$，并写 $x=\beta-1/2$、$u=\gamma^2>0$、$A=|\rho|^2$、$B=|1-\rho|^2$。四个不同零点 $\rho,\bar\rho,1-\rho,1-\bar\rho$ 的总贡献给出

$$
\begin{aligned}
\Delta&\ge2m(m-1)\left(\frac1A+\frac1B\right)
       +\frac{8mx^2}{AB},\\
AB&=P(u,x^2),\\
P(u,y)&:=(u+1/4+y)^2-y>0
 \quad(0\le y<1/4).
\end{aligned}
$$

这里 $D_{\mathrm{off}}$ 定义中的 $1/2$ 已经计入；丢掉非负的重数项仍保留定位代价。分母为正也可直接由 $P(u,y)=(u+1/4-y)^2+4uy>0$ 看出。对 $0\le z\le y<1/4$ 与 $0<u\le v$，通分所需的两个恒等式是

$$
\begin{aligned}
yP(u,z)-zP(u,y)
 &=(y-z)\bigl[(u+1/4)^2-yz\bigr]\ge0,\\
P(v,z)-P(u,z)&=(v-u)(v+u+1/2+2z)\ge0.
\end{aligned}
$$

因而 $y/P(u,y)$ 随 $y$ 递增、随 $u$ 递减。给定 $0<\delta<1/2$，一枚满足 $|x|\ge\delta$、$|\gamma|\le T$ 的零点必有

$$
\begin{aligned}
\Delta&\ge m Q(\delta,T)\ge Q(\delta,T),\\
Q(\delta,T)&:=\frac{8\delta^2}
 {(T^2+1/4+\delta^2)^2-\delta^2}.
\end{aligned}
$$

故 $\varepsilon<Q(\delta,T)$ 保证该高度内所有零点均满足 $|\operatorname{Re}\rho-1/2|<\delta$。上述严格阈值保留了边界：在抽象的带重数对称点组中，高度 $T$ 处的一对临界线二重点达到单重性阈值，高度 $T$、偏移 $\delta$ 的一个单重四点轨道达到定位阈值；这不是关于 ζ 实际存在这些零点的断言。因此仅凭这个预算不能允许预算在阈值处取等。固定 $\delta$ 时，两个阈值分别渐近于 $4/T^2$ 与 $8\delta^2/T^4$。同一总缺陷精度能检测重数，却可能还不足以给出所需的定位精度。

这些均是上述分解的手工推论，未另经 Lean 核验。它们没有提供 $\Delta\le\varepsilon$；计算有限部分时仍须使用完整零点表、实际解析重数和覆盖余下零点的尾界。任意截取而不在反射与共轭下闭合的点组，不能冒充这里的完整轨道。

**试探序列先定位，再限制重数（手工推论）。** 本段不以外部 RH 为前提。设整数 $N_j\ge2$ 趋于无穷，$v_j\in V_{N_j}$，且 $U_j\ge\|\chi-v_j\|_{L^2(0,\infty)}^2$。若某个实数 $\varepsilon\ge0$ 满足

$$
A:=\liminf_{j\to\infty}U_j\log N_j\le C_{\mathrm{Li}}+\varepsilon<\infty,
$$

则所有非平凡零点均在临界线上，且 $E\le\varepsilon$。两步使用同一试探序列，但读取的信息不同。

先只用 $A<\infty$。若有右半带零点 $\rho$，[@prop-ch34-nyman-beurling-frozen-facts] 第 4 款给出与 $N$ 无关的正数 $\kappa_\rho=r_\rho^2(1-r_\rho^2)>0$，其中 $r_\rho=|1-1/\rho|$，使

$$
U_j\log N_j\ge d_{N_j}^2\log N_j
\ge\kappa_\rho\log N_j\longrightarrow+\infty.
$$

这与有限的极限下确界矛盾；左半带零点又会经 $\rho\mapsto1-\bar\rho$ 产生右半带零点，故得到 RH 定位。这里没有把有限 $\liminf$ 换成整列有界，也不要求所有 $U_j$ 都趋零。随后才用 Burnol 文献下界：定位使其临界线零点和包含全体零点，因此

$$
C_{\mathrm{Li}}+E\le L
\le\liminf_{j\to\infty}d_{N_j}^2\log N_j
\le A\le C_{\mathrm{Li}}+\varepsilon.
$$

$L$ 不超过所选尺寸上的极限下确界，因为 $N_j\to\infty$；不要求这些整数严格递增。定位后 $\Delta=E\le\varepsilon$，所以上面的重数预算适用。

因此，对 $T>0$，若 $\varepsilon<4/(1/4+T^2)$，则 $|\operatorname{Im}\rho|\le T$ 内每个非平凡零点都单重；若 $\varepsilon=0$，则同时得到 RH 与全局单重性。常数 $4$ 包含一对共轭二重零点的两份贡献。若 $v_j=\sum_{k\le N_j}a_{j,k}\rho_k$，则 $x>1$ 上的误差 $|\sum_{k\le N_j}a_{j,k}/k|^2$ 必须计入 $U_j$，复系数也一样。此处需要尺寸趋于无穷时的渐近控制，单个有限 $U_j$ 或任何有限张证书都不提供上述前提。反过来，RH 与单重性只使 $S_2=C_{\mathrm{Li}}$，Burnol 下界本身不提供达到该值的试探上界。上述组合仍是手工推论，未另经 Lean 核验；[@prob-appm-nyman-first-li-subsequence-rate] 中的构造仍未给出。
:::

::: {.remark #rem-appm-li-tail-surplus title="遗漏 Li 尾项与有限尺度射流盈余（手工推导）"}
有限零点族的射流下界只包含部分 Li 质量。要把它与全体零点的基线 $C_{\mathrm{Li}}$ 比较，先量化未选入的质量。沿用 [@rem-appm-burnol-li-multiplicity-penalty] 的临界线定位与重数约定，令 $\mathcal N(t)=\sum_{0<\operatorname{Im}\rho\le t}m_\rho$，包含上端点。假设已提供明确的 $H_0\ge14$ 与 $A,B,C\ge0$，满足

$$
\mathcal N(t)\le At\log t+Bt+C\qquad(t\ge H_0).
$$

这是所有 $t\ge H_0$ 上的计数输入；有限零点表或没有明确常数与起始高度的渐近记号不能代替它。对任意 $H\ge H_0$，共轭配对给出遗漏质量及其上界

$$
\begin{aligned}
\mathcal R(H)&:=\sum_{|\operatorname{Im}\rho|>H}\frac{m_\rho}{|\rho|^2}
 =4\int_H^\infty\frac{t(\mathcal N(t)-\mathcal N(H))}{(t^2+1/4)^2}\,dt,\\
0\le\mathcal R(H)&\le U_H:=
 \frac{4[A(\log H+1)+B]}H+\frac{2(C-\mathcal N(H))}{H^2}\\
&\le\overline U_H:=\frac{4[A(\log H+1)+B]}H+\frac{2C}{H^2}.
\end{aligned}
$$

证明直接来自 $2/(\gamma^2+1/4)=\int_\gamma^\infty4t/(t^2+1/4)^2\,dt$：对 $\gamma>H$ 按重数求和，交换非负积分，便得到等式。因 $\mathcal N(t)-\mathcal N(H)\ge0$，可将核上界换成 $4/t^3$，再用计数包络。积分 $\int_H^\infty(\log t)/t^2\,dt=(\log H+1)/H$、$\int_H^\infty t^{-2}dt=1/H$ 与 $\int_H^\infty t^{-3}dt=1/(2H^2)$ 给出 $U_H$。减项 $\mathcal N(H)$ 保留了实际有限计数；高度恰为 $H$ 的零点已计入有限部分，不在尾项中。在有效包络下 $U_H\ge0$，即使 $C-\mathcal N(H)<0$。

这个尾项可以压到任意给定的 $\eta>0$ 以下。一个保守的明确条件是

$$
H\ge\max\left\{H_0,\left(\frac{24A}{\eta}\right)^2,
 \frac{12B}{\eta},\sqrt{\frac{6C}{\eta}}\right\}
\quad\Longrightarrow\quad \overline U_H\le\eta.
$$

这里用到 $\log H+1\le2\sqrt H$（$H\ge1$），将 $\overline U_H$ 的三项分别上界为 $8A/\sqrt H$、$4B/H$、$2C/H^2$，每项至多 $\eta/3$。此条件只控制线性重数尾项，不控制平方重数尾项。

**与有限尺度证书比较。** 使用[配套卷的混合深度 Burnol 证书](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/appendix-b.md#rem-om-appb-hilbert-multiplicity)，保留同一全空间中的实际湮灭关系。取共轭封闭的有限非空零点族 $F\subseteq\{\rho:14\le|\operatorname{Im}\rho|\le H\}$，选择 $n_\rho\in\{1,2\}$ 且 $n_\rho\le m_\rho$、$n_{\bar\rho}=n_\rho$；令

$$
\begin{aligned}
\mathcal B_F&=\sum_{\rho\in F}\frac{n_\rho}{|\rho|^2},\qquad
\mathcal P_F=\sum_{\rho\in F}\frac{n_\rho(n_\rho-1)}{|\rho|^2},\quad K=\mathcal B_F+\mathcal P_F,\\
\delta_H&=\sum_{|\operatorname{Im}\rho|\le H}\frac{m_\rho}{|\rho|^2}-\mathcal B_F\ge0,\qquad
J=\frac{\chi\pi K}{\Delta}+\mathcal E.
\end{aligned}
$$

$\Delta>0$ 是所选有符号高度的最小间距，$\mathcal E,\mathcal T\ge0$ 沿用该证书的完整 Gram 与截断预算。一般取 $\chi=11$；深度全为 $1$ 或全为 $2$ 时可分别降为 $2$ 或 $10$。$\delta_H$ 包含遗漏的低零点及实际重数超出所选深度的亏额；仅在全部低零点均已选入且 $n_\rho=m_\rho\in\{1,2\}$ 时为零。恒等式 $C_{\mathrm{Li}}=\mathcal B_F+\delta_H+\mathcal R(H)$ 与配套证书给出

$$
Q_L:=L\operatorname{dist}(g,V_L)^2
\ge C_{\mathrm{Li}}+\mathcal P_F-\delta_H-U_H
 -\frac JL-2\mathcal T e^{-5L/2}\qquad(L\ge1).
$$

若 $\sigma:=\mathcal P_F-\delta_H-U_H>0$，则

$$
L\ge\max\left\{1,\frac{4J}{\sigma},
 \frac25\log\max\left\{1,\frac{8\mathcal T}{\sigma}\right\}\right\}
\quad\Longrightarrow\quad Q_L\ge C_{\mathrm{Li}}+\frac\sigma2.
$$

两项有限尺度损失各至多 $\sigma/4$，该写法也涵盖 $\mathcal T=0$。因此，只有对**同一距离**给出严格低于 $C_{\mathrm{Li}}+\sigma/2$ 的上界，才能排除这一重数配置；这里尚未提供该算术上界。低零点或重数亏额也不能藏入高零点尾项。这些都是手工推导，未另经 Lean 核验，单零点问题仍开放。
:::

::: {.problem #prob-appm-nyman-first-li-subsequence-rate title="达到第一 Li 质量的试探子序列"}
在不调用外部 RH、也不预设 $\zeta'(\rho)\ne0$ 或以此为前提的负导数矩估计的条件下，构造 $N_j\to\infty$、$v_j\in V_{N_j}$ 及全空间误差上界 $U_j$，使 $\liminf_jU_j\log N_j\le C_{\mathrm{Li}}$。这已足以由 [@rem-appm-burnol-li-multiplicity-penalty] 同时推出 RH 定位与单零点猜想，却弱于证明全部尺寸上的精确渐近律 $d_N^2\sim C_{\mathrm{Li}}/\log N$；本书没有给出这一构造。
:::

其余窗口与谱扰动的技术证明按所处理的算术对象组织：

- [M.1 幂次采样、窗口质量与辅助素数](ch34-s28-s03-s01-sampling-windows.md)
- [M.2 Möbius 截断与零点谱恢复](ch34-s28-s03-s02-mobius-and-spectra.md)
- [M.3 Mangoldt 临界差额与特征窗口](ch34-s28-s03-s03-mangoldt-and-characters.md)
- [M.4 晚期窗口质量、簇值与谱误差](ch34-s28-s03-s04-late-window-clusters.md)
