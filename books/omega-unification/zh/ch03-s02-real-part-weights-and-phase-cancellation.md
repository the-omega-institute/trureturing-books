# C.6 零点实部权重与频率相位抵消

固定 $X=e^\lambda>1$，要求冯·曼戈尔特函数满足 $\Lambda(X)=0$，即 $X$ 不是素数幂。记 $\rho=\beta+i\gamma$、$\delta_\rho=\beta-1/2$，零点按重数计。带权和 $W_\lambda$、无权和 $S_\lambda$ 及其差 $C_\lambda=W_\lambda-S_\lambda$ 沿用[第 3.2 节](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)的定义。

对实际 $\zeta$ 零点，保留实部权重时，无须用 RH 作为解析输入也可在高度平均下读出端点项。令 $S(t)$ 为黎曼–冯·曼戈尔特公式中的辐角项，即离开零点高度时 $N(t)=1+\vartheta(t)/\pi+S(t)$，其中 $\vartheta$ 是黎曼–西格尔 $\vartheta$ 函数。从带权和中扣除光滑端点项

$$
R_X(t)=\sum_{0<\gamma\le t} X^{\rho-1/2}
       -\frac{e^{it\lambda}}{2\pi i\lambda}\log\frac{t}{2\pi}.
$$

手工推导（`ARGUED`）给出

$$
\frac1U\int_U^{2U}\bigl|e^{-it\lambda}R_X(t)-S(t)\bigr|^2\,dt=O_X(1),
\qquad
\frac1U\int_U^{2U}|R_X(t)|^2\,dt\sim\frac{\log\log U}{2\pi^2}.
$$

这次固定带宽 $B=1$。无条件的 Guinand–Weil 公式在复纵坐标 $\gamma-i(\beta-1/2)$ 处取样。恢复尖锐窗口时，同高的镜像零点 $\beta+i\gamma$ 与 $1-\beta+i\gamma$ 使复移位误差的一阶项抵消，只留下按 $(\beta-1/2)^2$ 加权的端点误差。Selberg 零点密度界给出 $\sum_{0<\gamma\le U}(\beta-1/2)^2=O(U/\log U)$。将这些权重按距窗口上端点的距离作立方衰减加权，所得误差的高度平均为 $O(1/\log U)$，逐点上界为 $O(\log U)$。二者相乘给出均方上界，下端点的误差则一致有界。[Carneiro 与 Milinovich，*On Littlewood's Estimate for the Modulus of the Zeta Function on the Critical Line*（2024），引理 4](https://arxiv.org/pdf/2403.17803v1#page=5) · [Simonič，*Explicit Zero Density Estimate for the Riemann Zeta-Function Near the Critical Line*（2019），式 (3)](https://arxiv.org/pdf/1910.08274v2)

实轴上的截断修正可用零点计数公式分部积分。上端点留下 $e^{it\lambda}S(t)$，其余为有界项和 $S_1(t)=\int_0^t S(u)\,du$ 与一个有限测度的卷积。该测度在原点有一个原子，其余部分的密度呈立方衰减。Selberg 对 $S_1$ 的均方界控制后一项，对 $S$ 的二阶矩给出上式的渐近常数。因此，对任意固定 $\varepsilon>0$，误差超过 $\varepsilon\log t$ 的高度在 $[U,2U]$ 中所占比例至多为 $O_X(\varepsilon^{-2}\log\log U/(\log U)^2)$。逐高度界仍需控制这些例外处的误差。[Selberg（1946），定理 6、7，见 Chirre 与 Quesada-Herrera 的 *The Second Moment of $S_n(t)$ on the Riemann Hypothesis*（2021），式 (1.4)–(1.5)](https://arxiv.org/pdf/2006.08503v2#page=2)

保留复读数的虚分量，还可以进一步分离高阶端点涨落（手工推导，`ARGUED`）。由临界线定理 [@thm-ou-ch03-imported-rh]，每个非平凡零点的实部权重均为一。固定 $h=\log 6$，令 $U_j(T)=e^{-ijhT}R_{6^j}(T)$（$j=1,2$），两道使用同一右闭截止 $T$。记 $S_n$ 为 $S$ 的标准第 $n$ 次原函数，积分常数采用 Carneiro 与 Chirre 的式 (1.1)。第三原函数也可由横向积分读出，即 $S_3(t)=-\frac{1}{2\pi}\int_{1/2}^\infty(\sigma-1/2)^2\log|\zeta(\sigma+it)|\,d\sigma$。对所有充分大的实高度 $T$，

$$
\operatorname{Im}\bigl(U_2(T)-2U_1(T)\bigr)
=6h^3S_3(T)+O_h\!\left(\frac{\log T}{(\log\log T)^6}\right).
$$

先将零点高度窗与带宽为一的实偶快速衰减核 $K$ 卷积，$\int K=1$。记 $q(u)=\mathbf1_{u>0}-\int_{-\infty}^uK(v)\,dv$，其跳跃为一。带内素数幂的振荡积分一致有界，因为 $6$ 和 $36$ 均含两个不同素因子。恢复硬窗后，共同的实端点项 $S(T+)$ 在虚分量中消失，余下的合成卷积核为 $(qF)'$，其中 $F(u)=\sin(2hu)-2\sin(hu)$。$F$ 的零至二阶导数与四阶导数在零处均为零，三阶导数为 $-6h^3$。三次分部积分给出 $6h^3S_3(T)$，密度部分可再分部积分两次，由 $S_5$ 的点态界和核尾控制。这一推导也处理上端点恰落在零点高度的情形。

若两道复读数的误差模均不超过 $\varepsilon$，除以 $6h^3$ 后的读数误差至多为 $\varepsilon/(2h^3)$，此外还有公式中的解析余项。两道虚误差反向时达到该测量误差界。[Carneiro 与 Chirre，*Bounding $S_n(t)$ on the Riemann Hypothesis*，定理 1 和引理 2](https://arxiv.org/pdf/1702.04099#page=2)

以 [@thm-ou-ch03-imported-rh] 的经典 RH 为输入，可在同一右闭截止处同时消去前两层端点涨落（手工推导，`ARGUED`）。令 $h=\log 6$，$U_j(T)=e^{-ijhT}R_{6^j}(T)$，其中 $j=1,2,3$。记 $S_2$ 为辐角项的标准第二原函数，即 $S_2'=S_1^{\mathrm{std}}$，$S_2(0)=1/8$，且 $S_1^{\mathrm{std}}(t)=\pi^{-1}\int_{1/2}^\infty\log|\zeta(\sigma+it)|\,d\sigma$。对所有充分大的实高度 $T$，

$$
U_1(T)-2U_2(T)+U_3(T)
=-2h^2S_2(T)+O_h\!\left(\frac{\log T}{(\log\log T)^4}\right).
$$

三道读数的上端项都为 $S(T+)$，因而相消。把移动窗的阶跃减去其平滑值，记所得尾差为 $q(u)$，其原点跳跃为一。旋回后的卷积核叠加为 $(qF)'$，其中 $F(u)=e^{ihu}(1-e^{ihu})^2$。$F(0)=F'(0)=0$ 使两次分部积分只留下 $F''(0)S_2(T)=-2h^2S_2(T)$ 这一原子项。密度部分再分部积分一次，由 $S_3$ 的点态界和核的立方衰减给出余项。带宽仍为一，素数侧只有 $|\log n-jh|<1$ 的有限个素数幂。$6^j$ 含两个不同素因子，各项的振荡积分一致有界。若每道读数的复误差模至多为 $\varepsilon$，二阶差分的误差模至多为 $4\varepsilon$，两外道同向、中道反向时取等。[Carneiro 与 Chirre，*Bounding $S_n(t)$ on the Riemann Hypothesis*，式 (1.1)、定理 1 和引理 2](https://arxiv.org/pdf/1702.04099#page=2)

经典临界线定理 [@thm-ou-ch03-imported-rh] 给出每个非平凡零点的实部为 $1/2$，故实部权重恒为一。此时可在每个充分大的实数高度分离同一个辐角项（手工推导，`ARGUED`）。记 $S(T+)$ 为右极限，使它与右闭窗口采用相同的计重方式。对于固定的非共振频率 $\lambda=\log X$，有

$$
e^{-i\lambda T}R_X(T)=S(T+)+O_X\left(\frac{\log T}{(\log\log T)^2}\right).
$$

沿用带宽为一、积分为一的偶核 $K(u)=\frac{3}{8\pi}(\sin(u/4)/(u/4))^4$。设 $q(u)=\mathbf1_{u>0}-\int_{-\infty}^uK(v)\,dv$。高度窗与其平滑版之差为 $q(x)-q(x-T)$。Guinand–Weil 公式的素幂侧只保留 $|\pm\log n-\lambda|\le1$ 的项，各项的时间积分至多为 $2/|\lambda\mp\log n|$。因 $\Lambda(X)=0$，素幂侧与极点项合计为 $O_X(1)$。恢复硬窗时，对计数公式分部积分，移动端点贡献 $S(T+)$，其余移动项是辐角奇延拓与 $L(u)=e^{i\lambda u}(i\lambda q(u)-K(u))$ 的积分。再分部积分，便由 $S_1(T+u)$ 在正轴上的值及其偶延拓对有限测度 $-dL(u)$ 积分。该测度在原点有原子 $-i\lambda\delta_0$，连续部分按 $(1+|u|)^{-3}$ 衰减。对 $|u|\le T/2$ 应用由经典临界线定理导出的 $S_1$ 点态界，外侧积分只贡献 $O_X(T^{-2}\log T)$。在每个零点高度，旋回后的硬和与 $S(T+)$ 同时跳过该高度的全部重数。[第 3.1 节的 RH 输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Carneiro、Chandee 与 Milinovich，定理 1](https://arxiv.org/pdf/1309.1526#page=2)

将两条固定非共振频率在同一截止高度的读数分别旋回再相减，可消去共同的辐角项。两路须采用相同的重数记账。若各有绝对误差至多 $\eta$，差值的额外误差至多为 $2\eta$。

**相邻秩窗的比较（手工推导，`ARGUED / CERT`）。** 取按解析重数排序的正零点纵坐标 $\gamma_r$。给起点 $a$ 的三个秩差为 $2$ 的间距 $\gamma_{a+j+2}-\gamma_{a+j}$（$j=1,2,3$）分别加权 $1/4,1/2,1/4$，再将起点移至 $a+1$。取 $a=1$，前窗减后窗得 $[2(\gamma_4+\gamma_5)-\gamma_2-\gamma_3-\gamma_6-\gamma_7]/4$。差值落在 $[0.54551825,0.54552225]$ 内。每个秩位复用同一份高度误差时，差值的最大误差为逐秩误差上界的两倍。[正零点区间](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

取两个带标签相位 $e^{4i\gamma_r\log 17}$ 与 $e^{4i\gamma_r\log 2}$ 的比可消去每次曝光的共同相位。所得相位的高度周期为 $P=2\pi/(4\log(17/2))$。用区间中心预测各间距的相位差。取零线性漂移，若相位比的逐秩误差至多 $1/5$ 圈，预测误差 $2\cdot10^{-6}/P$ 圈与两端合计至多 $2/5$ 圈的误差相加仍小于半圈，可取最近预测值的相位分支。此时窗间高度差的误差至多 $2P/5<0.32$，读数顺序仍可辨认。[秩块推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367869653)

在腰面模型中，实验装置可给两条同长路线分别分配这两扇窗。若终点指针互为关于记忆轴的镜像且共用一扇窗，则两项平方投影与谱读数都相同。[同长腰面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

<a id="ou-landau-three-imaginary-endpoint"></a>

**一个载频，三个截止（手工推导，`ARGUED`）。** 要读出截止高度 $T$ 的重数，可以固定非共振频率 $\lambda=\log X>0$，把左右两次快门置于 $a<T<b$，并取三道旋回虚部并扣除已知光滑背景 $v(t)=\operatorname{Im}\sum_{0<\gamma\le t} e^{-i\lambda(t-\gamma)}$。由临界线定理，每枚实际零点的实部权重为一。在中心恰好入窗的原子以实数进入，故 $v(T)$ 本身看不到它。设 $\alpha=\lambda(T-a)$、$\beta=\lambda(b-T)$，两角均在 $(0,\pi/2]$，且 $a>0$。除中心外，$(a,b]$ 内至多有已知整数 $M\ge0$ 份重数，每份离中心至少 $d>0$。记 $\delta=\lambda d$，$k(\theta)=\sin(\max(\theta-\delta,0))/\sin\theta$，$B=M\max(k(\alpha),k(\beta))$。若给出的是非整数计数上限，先向下取整。

将 $Z(t)=\sum_{0<\gamma\le t}e^{-i\lambda(t-\gamma)}$ 从 $T$ 向左旋回、向右推进，再分别取虚部。两式中的 $\operatorname{Re}Z(T)$ 相消，得到

$$
D(v)=\frac{-v(a)+v(T)\cos\alpha}{\sin\alpha}
+\frac{-v(b)+v(T)\cos\beta}{\sin\beta}=m+r,\qquad 0\le r\le B.
$$

这里 $m$ 是 $T$ 处的重数。$r$ 将 $(a,T)$ 内的重数乘以 $\sin(\lambda(\gamma-a))/\sin\alpha$，将 $(T,b]$ 内的重数乘以 $\sin(\lambda(b-\gamma))/\sin\beta$，再相加。$a$ 处的原子归入旧态，$b$ 处的原子贡献为零。每路误差至多 $\eta$ 时，$D$ 的误差至多 $G\eta$，其中 $G=\cot(\alpha/2)+\cot(\beta/2)$。只需在闭区间 $[D(\widetilde v)-G\eta-B,D(\widetilde v)+G\eta]$ 中找非负整数。$B+2G\eta<1$ 时至多一个整数，实际零点的应用需要独立核定 $M,d$。

`MODEL` 在合成整数谱中，允许任意复旧态 $Z(a)$，并可独立移动局部原子。

`ARGUED` 在此制备下，该区间给出全部可行重数。若要求由正高度上的整数历史制备任意旧态，$a\ge2\pi/\lambda$ 即为充分条件。选 $k$ 较大的一侧，将 $M$ 份放在同一可移动的高度，正弦权连续覆盖直到最大值，零污染由空尾实现。旧态的两个实坐标可配平前两路，因为 $\sin\alpha>0$，第三路随 $D$ 确定。因而端点相差一份的报告带在 $B<1$ 时相距 $(1-B)/G$，沿 $(-1,1,-1)$ 取等。两份真报告的中点在误差半径 $(1-B)/(2G)$ 时同时相容。$B\ge1$ 时精确读数也可简并。

固定总跨度 $\alpha+\beta$、隔离距离和计数上限，若对称快门可用且有正的噪声阈值，则左右均分唯一使阈值最大。$k(\theta)$ 不减，故均分使 $B$ 最小。$\cot(\theta/2)$ 严格凸，故均分也使 $G$ 严格最小。比如左右角的余弦、正弦分别为 $(3/5,4/5)$ 与 $(4/5,3/5)$，取 $M=1$、$\sin\delta=7/25$、$\delta<\pi/2$，则 $B=3/4$，$G=5$，阈值为 $1/40$。均分相同的总跨度后，阈值为 $2(\sqrt2-1)/25$。

**整数端点读数的最优窗长（手工推导，`ARGUED`）。** 也可保留单路在截止处的跳量。由 [@thm-ou-ch03-imported-rh]，零点的实部权重为一。把右闭硬和在 $T$ 处的跳量乘以 $e^{-i\lambda T}$，得到该高度的解析重数 $J$。考虑以 $T$ 为共同相位原点的局部读头，已校准并扣去 $T$ 左侧的响应。写 $x=\gamma-T$，取因果差核 $k(s)=e^{-as}-e^{-bs}$（$s\ge0$，$s<0$ 时取零），其中 $0<a<b$。在延迟 $u$ 的实读数为 $Jk(u)+\int k(u-x)\cos(\lambda x)\,\mathrm d\mu_+(x)$，$\mu_+$ 是 $x>0$ 上按整数计重的模型谱。两个指数权的比较与[第五章的正热迹](ch05-kinetic-trace-and-uv-ceilings.md#def-ou-ch05-kinetic-trace)同样需要固定谱权。此处指数的自变量是相对高度产生的延迟，第五章的指数权使用平方质量。

设 $\mu_+((0,s])\le Ms^\alpha$，其中 $M,\alpha>0$，令 $d=M^{-1/\alpha}$。首枚与第二枚右原子分别最早在 $d$ 与 $2^{1/\alpha}d$ 到达。设 $d<\log(b/a)/(b-a)$，记 $A=e^{-ad}$、$B=e^{-bd}$、$c=|\cos(\lambda d)|$。若 $0<c<(bB-aA)/(b-a)$，令

$$
t_p=d+\frac{1}{b-a}\log\frac{b(B-c)}{a(A-c)} .
$$

要求 $t_p\le2^{1/\alpha}d$，且 $\cos(\lambda x)$ 在 $[d,t_p]$ 内具有固定弱符号，绝对值至多为 $c$。对任意窗长 $H\ge d$，取 $h=\min(H,t_p)$，不同端点重数的记录在一致范数下的最小距离为

$$
D_H=k(h)-c\,k(h-d).
$$

逐点绝对误差严格小于 $D_H/2$ 才能保证恢复整数重数。读窗从 $d$ 延长时，距离先递增，到 $t_p$ 后恒定。

在 $h$ 处，最多一枚右原子有非零贡献。因为 $t_p\le\log(b/a)/(b-a)$，核在所需延迟内递增。该尾部读数的固定符号与核的递增性把它限在长度 $c\,k(h-d)$ 的单边区间，故一次读数已给出上述分离下界。减去尾部区间的中点，再除以 $k(h)$ 并舍入，即可在锐阈值内恢复整数。取两份重数差一的谱，把一个 $d$ 处的原子放到使差值缩小的一份。差值在 $u\le d$ 时等于 $k(u)$，其后等于 $(A-c)e^{-a(u-d)}-(B-c)e^{-b(u-d)}$。由 $0<c<(bB-aA)/(b-a)<B<A$，后一函数保持正值。求导得它在 $t_p$ 达到唯一峰值，此后下降。两份记录的中点在误差等于 $D_H/2$ 时同时兼容两份谱。

例如取 $b=2a$、$\lambda=\log(3/2)$、$\lambda d=\pi/3$、$e^{-ad}=41/50$ 与 $\alpha=1$。这时 $t_p<3d/2$，相位和计数条件都成立。令 $z=e^{-a(u-d)}$，峰值由二次式 $(8/25)z-(431/2500)z^2$ 在 $z=400/431$ 处给出。从 $H=d$ 到 $H=t_p$，最小距离由 $369/2500$ 增至 $64/431$。该锐值针对给定包络的模型谱。应用到实际零点时，需要独立核对局部计数与相位窗口。 [端点研究](https://github.com/the-omega-institute/trureturing-books/issues/1927)

**延长读窗何时有助于恢复整数重数（`MODEL / ARGUED`）。** 在截止高度 $T$ 处，临界线定理使 $R_X$ 的跳量乘以 $e^{-i\lambda T}$ 后恰为解析重数 $J$。设截点前的响应已校准并扣除，比较所有满足 $\mu_+((0,s])\le Ms^\alpha$ 的右侧正整数原子谱。这里 $M,\alpha>0$，右侧延迟为 $x=\gamma-T>0$，且包络覆盖整个观察窗。用共同相位测量
$$
F(u)=Jk(u)+\int_{(0,u]}k(u-x)\cos(\lambda x)\,d\mu_+(x),
\qquad
k(s)=
\begin{cases}
e^{-as}-e^{-bs},&s\ge 0,\\
0,&s<0,
\end{cases}
\quad 0<a<b .
$$

记 $d=M^{-1/\alpha}<\log(b/a)/(b-a)$。整数包络排除了 $(0,d)$ 内的原子，而 $k(0)=0$，所以 $F(d)=Jk(d)$。在 $[0,d]$ 上，两份端点重数不同的谱的最小一致距离为 $k(d)$，相邻重数的无尾谱恰好取到。单点反演的误差放大为 $1/k(d)$，舍入在误差严格小于 $k(d)/2$ 时保证正确。

把窗口延至任意 $H>d$ 后，这个最小距离仍等于 $k(d)$，当且仅当 $|\cos(\lambda d)|\ge k'(d)/(b-a)$。为得到取等谱，让两份谱的端点重数相差一，按余弦符号在适当一份的延迟 $d$ 处添一个原子。记 $A=e^{-ad}$、$B=e^{-bd}$、$c=|\cos(\lambda d)|$。延迟 $d+w$ 处的差为 $(A-c)e^{-aw}+(c-B)e^{-bw}$。当 $c\le A$ 且满足上式阈值时，该差非负且随 $w$ 递减。当 $c>A$ 时，正向由 $c=A$ 的差控制。负向由 $c=1$ 的差控制，其绝对极小值幅度至多 $(1-a/b)(1-A)(a/b)^{a/(b-a)}\le A-B$，最后一步由 $A\ge (a/b)^{a/(b-a)}$ 及 $z^{b/a}$ 的凸性给出。于是两条记录的距离恰为 $k(d)$，闭误差盒在半径 $k(d)/2$ 时已经相交。

若 $c<k'(d)/(b-a)$，取充分小的 $v>0$，使 $r=d+v\le H$ 且 $Mr^\alpha<2$。每份谱在 $r$ 处至多有一个右原子贡献。余弦在 $[d,r]$ 同号，这些贡献落在一个长度为 $\ell(r)=\max_{d\le x\le r}|\cos(\lambda x)|k(r-x)$ 的区间。相邻端点重数在 $r$ 的读数至少相隔
$$
k(r)-\ell(r)=k(d)+[k'(d)-(b-a)c]v+O(v^2)>k(d).
$$
在短窗 $[0,r]$ 内，此距离可由相邻重数和一个取到 $\ell(r)$ 的右原子达到。两记录相减后在原子入窗前递增，入窗后导数一致趋于正数 $k'(d)-(b-a)c$，故最大差在 $r$ 达到。比如取 $ad=\log(4/3)$、$b=2a$、$\alpha=1$，短窗噪声半径为 $3/32$。当 $\lambda d=2\pi/3$ 时，延至任何 $H>d$ 仍是 $3/32$。当 $\lambda d=\pi/2$ 且 $e^{-a(r-d)}=99/100$ 时，$k(r)=30591/160000$，右侧贡献区间长小于 $11/17500$，所以 $[0,r]$ 的锐噪声半径大于 $213433/2240000$。这项保证依赖共同相位、旧侧标定和独立给定的右谱包络。

当每枚零点只保留纵坐标时，实部权重的差可以用同一个 $S_1$ 的横向积分表示。令 $J(t)=\int_{1/2}^{\infty}\log|\zeta(\sigma+it)|\,d\sigma$。在此固定的非共振频率下，对右闭截断有以下手工推导（`ARGUED`）。

$$
\sum_{0<\gamma\le T}\bigl(e^{\lambda\delta_\rho}-1\bigr)e^{i\lambda\gamma}
=\frac{\lambda^2}{\pi}\int_3^T e^{i\lambda t}J(t)\,dt+O_\lambda(\log T).
$$

同高反射把左侧化为临界线右边的两倍加权计数，单点权重为 $g(x)=\cosh(\lambda x)-1$，其中 $x=\beta-1/2>0$。把 $g$ 在 $x\le0$ 延拓为零，由 $g(0)=g'(0)=0$ 可知临界线上没有分布边界项。对 $\log|\zeta|$ 的分布拉普拉斯用 $e^{i\lambda t}g(x)$ 检验，体积分的系数由 $g''-\lambda^2g=\lambda^2$ 给出。取右边界 $\sigma=2$，其边界项与 $J$ 在 $\sigma\ge2$ 的尾部均可用绝对收敛的欧拉级数积分，非共振使相位积分一致有界。两条水平边界由局部对数导数估计控制在 $O_\lambda(\log T)$，上边界取右极限，纳入该高度的全部重数。[Titchmarsh，《黎曼 ζ 函数理论》第二版，§9.6(A)](https://sites.math.rutgers.edu/~zeilberg/EM18/TitchmarshZeta.pdf) · [边界项推导](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239241148)

由柯西–黎曼方程，$J(t)/\pi$ 与 $S_1(t)$ 相差常数。把实部权重的差压到 $O_\lambda(\log T)$，等价于在同一频率下把 $\int_3^T e^{i\lambda t}S_1(t)\,dt$ 控制到这一阶。这一步需要在高度区间内累积相位抵消。

若在一个固定紧频带 $I\subset\mathbb R$ 内平均，可用密度界定量控制这种抵消。对 $U\ge3$，由手工推导（`ARGUED`）得到

$$
\int_I\max_{0\le T\le U}|C_\lambda(T)|^2\,d\lambda
\ll_I \frac{U}{(\log U)^2}.
$$

将纵坐标按单位高度分组，设第 $j$ 组的质量 $B_j$ 为该组内各零点的 $\delta_\rho^2$ 之和。每组有 $O(\log U)$ 枚零点，Selberg 密度界经分层积分给出 $\sum_{\gamma\le U}\delta_\rho^4\ll U/(\log U)^3$，故 $\sum_j B_j^2\ll U/(\log U)^2$。对组内的相位小数部分和双曲余弦权作幂级数展开，得到一族以组号为整数频率的 Fourier 多项式，各项的系数至多为 $B_j$ 乘可求和的因子。Carleson–Hunt 最大不等式控制所有完整分组的部分和，含截断高度的最后一组由自身质量控制，纳入等于上端点的纵坐标。[Simonič，式 (1)、(3)](https://arxiv.org/pdf/1910.08274v2#page=1) · [Oberlin 等，定理 1.1](https://arxiv.org/pdf/0910.1555#page=2) · [推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239462563)

因此，在 $I$ 中存在某个 $T\le U$ 使差项的模超过 $A>0$ 的频率集合，测度至多为 $O_I(U/(A^2(\log U)^2))$。对二进高度应用 Borel–Cantelli 引理，就有 $C_\lambda(T)=O_{\lambda,\varepsilon}(\sqrt T/(\log T)^{1/2-\varepsilon})$，其中 $\varepsilon>0$ 任取，结论对几乎处处的 $\lambda$ 沿所有实数高度成立。球壳的指定模态构成可数集，仍需逐频率的算术估计。

固定频率目标的相位边界可在同一合成谱上精确看见。取 $\gamma_k=2\pi k$、$m_k=\lfloor\log(2\pi k)\rfloor$、$\delta_k=2/\log(2\pi k)$，并在每个 $\gamma_k$ 放置 $m_k$ 重的镜像零点。令 $u=1/\log T$ 且 $T=2\pi N$，则 $\delta_k>u$ 对所有 $\gamma_k\le T$ 成立，从而

$$
D_\lambda(u,T)=\sum_{k=16}^{N}m_k e^{2\pi i\lambda k}.
$$

若 $\lambda\notin\mathbb Z$，几何部分和的模不超过 $2/|1-e^{2\pi i\lambda}|$。对单调的 $m_k$ 作 Abel 分部求和，得到 $D_\lambda(u,T)=O_\lambda(\log T)$。若 $\lambda\in\mathbb Z$，相位完全共振，并且

$$
D_\lambda(u,T)=\sum_{k=16}^{N}\lfloor\log(2\pi k)\rfloor
=\frac{T}{2\pi}\log T+O(T).
$$

这个模型每个单位高度仍只有 $O(\log T)$ 个零点。并且 $\mathbf 1_{\{\delta_k>v\}}\le e^{1/2}(2\pi k)^{-v/4}$，在 $0\le v\le1/2$ 内偏轴计数为 $O(T^{1-v/4}\log T)$，保留了本节使用的 Selberg 型密度阶数。由此可见，计数、镜像和密度输入同时允许非整数频率的对数级相位和与整数频率的 $T\log T$ 共振，不能单独推出指定频率的 $O_\lambda(T)$。实际 $\zeta$ 的 $\lambda=\log X$（$\Lambda(X)=0$）仍需额外的纵坐标算术相位信息。[相位边界的推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7239588238)

在固定频率上，平滑权重可以抵消锐阈值所保留的相位。写 $D_\lambda(u,T)=\sum_{0<\gamma\le T,\ \beta>1/2+u}e^{i\lambda\gamma}$。上述格点显示了共振如何产生。即使进一步要求 $W_\lambda(T)$ 和 $S_\lambda(T)$ 都以 $O_\lambda(1)$ 误差跟随同一个光滑端点首项，锐阈值仍可保留 $T\log T$ 量级的相位和。

对任意固定 $\lambda>0$，另构造一组镜像谱（手工推导，`ARGUED`）。在每个长 $2\pi/\lambda$ 的周期内，以等距网格上的四枚为一组，按黎曼—冯·曼戈尔特光滑主项分配总数。将相位落在 $(0,\pi/2]$ 的每个网格点的一对零点赋予偏移 $\pm b$，在其反相点放两对偏移 $\pm a$。选取 $a,b$ 使 $\cosh(\lambda b)-1=2(\cosh(\lambda a)-1)$，于是每个反相配置对 $C_\lambda$ 的贡献精确抵消。各周期只微调右端点的一枚临界线上零点，便可给无权和补足光滑首项的周期增量。计数的余项为 $O_\lambda(1)$，偏轴密度仍满足上述 Selberg 型界，且 $C_\lambda(T)=O_\lambda(1/\log T)$。

若 $t_+$ 是周期右端，取 $b=6/(5\log t_+)$，则在充分高的周期内 $a<0.9/\log t_+$。取 $u=1/\log T$ 时，所有完整周期的较大偏移均入选，较小偏移只可能从 $t_+<T^{0.9}$ 的周期入选。第一象限的网格相位和于是留下

$$
D_\lambda(1/\log T,T)=\frac{1+i}{16\pi^2}\,T\log T+O_\lambda(T).
$$

再看两处高度、九个偏移的有限合成谱（`CERT`）。即使 $\lambda,3\lambda,5\lambda,7\lambda$ 的带权差项同时为零，在临界线右侧按严格阈值 $\delta>\delta_4$ 选点，相位和的模除以镜像对总数后仍可超过 $1/4$。但两处在 $2\lambda$ 的相位同为 $+1$，修正相加。在四项奇次修正均为零时，若第二谐波的修正按窗内总点数归一化后至多为 $1/2048$，这个模型的读数绝对值就达不到 $1/4$。三奇次、四奇次的锐最大值与第二谐波的锐下界见[附录 C.2](appendix-c.md#带限夹逼和求和常数)。

实际 $\zeta$ 的逐频率权重差可以直接研究其平滑体积分，而锐阈值界还需要控制相位与偏移大小的关联。[第 3.3 节](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-3)的碰撞估计则需要在随高度增长的频带内控制零点和。[反相构造、端点推导与复算](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7240037839)

## 三点定时读数与三段连续扫钟 {#sec-ou-timed-readings-and-triangular-sweep}

以下两项推导均用经典 RH 定理 [@thm-ou-ch03-imported-rh]，将每个非平凡零点写成 $1/2+i\gamma$，其中 $\gamma$ 为实数。沿用第 3.1 节费耶尔判据的完整算术余项 $U$ 和第一李质量 $M$。[费耶尔判据与记号](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap)

**用三次读数限制失效时刻的直径（手工推导，`ARGUED`）。** 仍用上面的完整余项 $U$ 与第一李质量 $M$。令 $d(y)=ye^{-y/2}$、$A(y)=yd(y)$，取共同漂移 $q(y)=A(y)/(65536M)$。三个标称偏移为 $s_j=-1/4,0,1/4$，相应权重为 $p_j=1/4,1/2,1/4$。在 $t_j(y)=y+q(y)+d(y)(s_j+e_j(y))$ 读数，允许各 $e_j(y)\to0$，增益仍取 $e^{-s_jd(y)/2}$。

合成读数为 $V(y)=E(y)+\sum_j p_j e^{-s_jd(y)/2}U(e^{t_j(y)})$，其中向上误差 $E(y)\le y^2/192$。令 $S_Y$ 为单位窗 $[Y,Y+1]$ 内满足 $M e^{y/2}-V(y)<y^2/32$ 的失效时刻集合。

在谱亏量的尺度 $A(y)$ 上，门槛、向上误差和共同漂移合计给出预算 $L=1/32+1/192+1/131072$。取同窗内两个失效时刻 $u\le v$，沿 $Y\to\infty$，以 $r$ 记 $(v-u)/d(u)$ 的一个极限值。在缩放频率 $\xi$ 上，三点权重给出 $P(\xi)=(1+\cos(\xi/4))/2$，两时刻的相位平均再给出 $|\cos(r\xi/2)|$。素幂斜坡在起点有向上的导数跳跃。对 $G(t)=e^{-t/2}U(e^t)$，这给出分布不等式 $G''\ge G/4-e^{t/2}$。将两次失效处的六个亏量 $M-G$ 同向平移 $bd(u)$，按原权重平均后除以 $A(u)$，记为 $F(b)$。失效给出 $F(0)\le L+o(1)$。因 $d(u)^2e^{u/2}=A(u)$，在有界区间上有分布意义下的 $F^{\prime\prime}(b)\le1+o(1)$。减去 $(1+o(1))b^2/2$ 后用凹性，得 $F(0)\ge[F(-h)+2F(0)+F(h)]/4-h^2/4-o(1)$。三次平移贡献乘子 $(1+\cos(h\xi))/2$。按 $\xi=\gamma d(u)$ 缩放，权为 $2m_\gamma/[(1/4+\gamma^2)A(u)]$ 的零点计数测度局部趋于 $d\xi/(2\pi\xi^2)$。相位亏量为 $O(\min(\xi^2,1))$，分部求和控制两端尾项。这就给出必要条件 $B_h(r)\le L$，其中

$$
B_h(r)=\frac{1}{2\pi}\int_0^\infty
\frac{1-P(\xi)\frac{1+\cos(h\xi)}2|\cos(r\xi/2)|}{\xi^2}\,d\xi-\frac{h^2}{4}.
$$

失败时刻的归一化间距有界，故可沿子列取到其上极限。仅用相位时取 $h=0$。全域递增的 $B_0$ 先排除其与 $L$ 的交点以外的比值，余下区间再用中点估计的分段线性式。$B_0$ 与 $L$ 相交的线性段为 $B_0(r)=(23/240+3r/20)/\pi$。取 $h=1/16$ 时，相交段变为 $B_{1/16}(r)=(11/105+39r/280)/\pi-1/1024$。解这两个方程，所得 $\limsup_{Y\to\infty}\operatorname{diam}(S_Y)/d(Y)$ 的上界系数从约 $0.124852448524$ 降到约 $0.092380309724$，缩小超过 $26\%$。两侧平移只用于推导，观测仍用原来的三次读数。 [推导、适用条件与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262824801)

同样的三组权重也可用于连续扫钟（手工推导，`ARGUED`）。令 $z\in[-1,1]$ 使倒数时钟与 $1+ez$ 成正比，其中 $0<e<1$。把权重 $1/4,1/2,1/4$ 分给中心为 $-2/3,0,2/3$、半宽均为 $1/3$ 的三段三角形密度。若把同一对称延迟在外两段加长、在中段等量缩短，两种设置各占一半权重，且各自的倒数时钟均值相同。

在标称延迟处，固定每个频率在扫钟中的相位。把等增益读数先在每个设置内成对平均，再按密度对整个扫钟取平均。记 $X$ 为 $z=0$ 处的半延迟相位，置 $s=eX$。三角形密度是两个半宽 $1/6$ 的均匀密度的卷积，所以对共同相位取包络后，振幅为 $|\cos X|\cos^2(s/3)\operatorname{sinc}^2(s/6)$，其中 $\operatorname{sinc}u=\sin(u)/u$，在零处取连续值 $1$。同区间内均匀取倒数时钟，振幅为 $|\cos X\operatorname{sinc}s|$。取 $X=720\pi$、$e=5/288$，三段加权与均匀取样的振幅之比为 $27(2-\sqrt3)/(50\pi)$，约为 $4.606\%$。平方因子把高频包络压到 $O(s^{-2})$。用第一李权重计各正零点的质量。令整数 $N$ 趋于无穷，取 $e=(\log N)/N$、$1\le L_N=o(\log N)$、$t=1/(NL_N)$，若纵坐标的重数为 $m_\gamma$，记 $p_\gamma=2m_\gamma/[M(\gamma^2+1/4)]$，其中 $M=2+\gamma_{\rm E}-\log(4\pi)$。取 $s_N=(\log N)/(\pi MN)$，在重标度测度 $\nu_N\{\gamma\}=p_\gamma/s_N$ 下给定省略预算 $b=t^{3/2}$。按 §3.2 的零点计数，高频带 $N/b\le\gamma\le2N/b$ 的重标度质量为 $(5/4+o(1))b$。实际半延迟为 $(1+d\eta(z))(1+ez)/[2N(1-e^2)]$，其中 $\eta$ 在外带为 $+1$、在中带为 $-1$，故 $X=\gamma/[2N(1-e^2)]$。令 $C_d$ 为该半延迟乘 $\gamma$ 后的余弦在扫钟分布下的均值，$c_\gamma=(\rho-1)/\rho$，$\rho=1/2+i\gamma$。两路增益分别为 $f_N=|N^{-1}\sum_{j=0}^{N-1}c_\gamma^{2j}|^2$ 和 $1-|C_d|$。取固定 $\lambda,\mu>0$，组合增益为 $\lambda f_N+\mu(2\log N/y_N)(1-|C_d|)$，其中 $y_N>2$ 满足 $y_Ne^{-y_N/2}=2/N$。写 $x=\gamma/N$。由费耶尔双和与 $1-\cos v\le v^2/2$ 得 $1-f_N\le1/(3x^2)$。在 $1/b\le x\le2/b$ 上，平方 sinc 因子给扫钟模长以 $O((b/e)^2)$ 的界，对允许的延迟扰动一致。频带质量超过 $b$，而单位高度计数把每个完整纵标的质量限制在 $O(b^2/N)$。逐个取完整纵标，到下一项将超过预算时停止。此选法与延迟无关，省略质量 $m$ 满足 $b-m=O(b^2/N)$。扣除基准后，分子为该集合上的损失之和加上 $b-m$ 的一个有界倍数，剩余归一化因子 $1-s_Nm$ 趋于一。 固定 $\kappa$，对任一相对延迟扰动 $|d|\le\kappa b$，每个纵坐标在整次扫钟中共用一个相位，并在实际设置处给定与省略集合无关的算术余项。以全额预算均按最大组合权重扣除为基准，共同省略后重新归一化的读数超额一致为 $O(b(b/e)^2)=o(bt)$。 [振幅复算与省略误差推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266643445)
