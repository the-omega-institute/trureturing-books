# C.7 泊松制备与时钟读数

记 $\gamma_n$ 为按重数排列的第 $n$ 个正零点的纵坐标。从[第 3.4 节](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-4)围绕 $\gamma_{11431}$ 的有限窗口出发，这里的取样范围扩展到完整的带符号零点谱。选定中心后，按下文归一化的泊松权重抽样。若开放多个中心，先抽中心，再按给定中心的分布抽取正负纵坐标。味概率与时钟强度都对这一次抽样取平均。

圆弧路径的几何检验包括[恒速计时与平行输运](#ou-isotropic-speed-transport)，以及[各向同性弧对的终点与霍普夫观测](ch03-s04-s01-isotropic-arc-pair-observations.md)。从输运差到素数读数的推导见[零点谱读数与素数平滑](ch03-s04-s09-zero-readouts-and-prime-smoothing.md)。有序输运与端点辨识见[旋子时钟与原生门读数](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md)。独立细分下的素数读数见[可拼接的平滑窗口](ch03-s04-s11-composable-smoothing-windows.md)。

**在完整零点谱上，正核能给选定壳层多大的权重？** 由经典黎曼猜想的定理 [@thm-ou-ch03-imported-rh]（[冻结的 Lean 声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)），每个非平凡零点都在临界线上，写成 $1/2+i\gamma$，求和时均按重数计。取 $a>0$ 和实中心 $u$，将完备函数 $\xi$ 在高度 $\gamma$ 与 $-\gamma$ 处的零点配对。对配对后的阿达马乘积取对数导数，得到精确归一化
$$
 Z_a(u)=\sum_\gamma \frac{a}{a^2+(u-\gamma)^2}
       =\operatorname{Re}\frac{\xi'}{\xi}(1/2+a+iu).
$$
<a id="ou-center-zero-effective-source"></a>

**中心零的完整原律怎样精确抽样？** `ARGUED / MODEL` 取 $u=0$、宽度 $b>0$，保留条目 $(\sigma,k)$ 的两符号和每个解析重数，原概率为 $p_{(\sigma,k)}=A_b/(b^2+\gamma_k^2)$、$A_b=b/Z_b(0)$。[零点条目的精确抽样与成本](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-main)从实际 $\xi$ 函数构造指定精度的秩区间与精确公平位抽样：相对于任意 $b$ 的柯西名一致有效，可计算 $b$ 时为自主算法，期望位数在 $H(p)$ 与 $H(p)+7$ 之间。原律的平均秩、绝对高度均无穷；[实际费用](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-cost-integral)须另证可积。此结论针对中心零；下文其他中心、几何耦合及实际随机源仍使用各自合同。

取 $u=\gamma_{11431}$，中心零点的权重份额为 $1/[aZ_a(u)]$。其倒数等于一加上其余零点的 $a^2/[a^2+(u-\gamma)^2]$ 之和，因而随 $a$ 严格增加。按编号与中心相邻的两个零点都与它分离。用泽塔函数和伽马函数计算对数导数，再夹住中心权重恰为一半的宽度，得到该处 $0.486195579875<a<0.486195579878$。

在宽度 $0.1$、$0.5$ 和 $1$ 下，中心份额依次约为 $0.94825$、$0.48888$、$0.26080$。从 $11422$ 到 $11440$ 的十九个正高度合计占 $0.99716$、$0.96348$、$0.92237$。分母计入所有零点的正负高度，包含有限窗口之外的全部高度。由此可见，泊松加权可以使算术壳层的中心标号获得较大权重，所需分辨宽度可定量计算。中心的位置以及从标号到物理可观测量的映射仍是模型输入。

[夸克混合与原生钟的泊松制备](appendix-a-native-ckm-clock-harmonics.md#ou-ckm-four-center-poisson-clocks)。

[针对指定素数频率的时钟筛选](ch03-s04-s04-prime-frequency-clock-filters.md)把四中心制备、接受记录和标架输运读数联系起来。

<a id="ou-fifth-clock-zero-preparations"></a>

**前四个钟读数相同，第五个钟设在哪里最容易区分两种制备？** 从 $a=1/2$、$u=0$、留数因子 $c=1/4$ 的带符号零点泊松制备出发。接收 $|\gamma|<46$ 的八对共轭零点，每次拒收都按零读数计入均值。改变前六对的权重，可以保持各权重为正、接收概率相同，在 $1,1.001,1.002,1.003$ 处的均值也相同。构造出的两个源分布相距约 $0.01622$（总变差距离）。在外部钟位 $|x|\ge1$ 上，两者的均值差绝对值在 $x\approx1.000101830038$ 处最大，约为 $2.11710\times10^{-6}$，是设在 $1.004$ 处的约 621 倍。有理钟位 $1.0001$ 已保留最大差值的 $99.98\%$ 以上。若只记录精确均值，未读回的实际钟位可以在 $1.0001$ 附近浮动，误差半径达到约 $4.334\times10^{-9}$ 时，两种制备的可读均值区间首次相交。实际仪器需另行标定。**MODEL / ARGUED** [六对权重的构造、全部外部极值与钟位误差](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7422429961)

<a id="ou-fifth-clock-gate-heights"></a>

《量子几何》§38.18 的 64 个双侧旋子门能否设定这个第五钟位？取标定 $x=1/\kappa(a,b)$，以施门前本原整射影态的最大坐标绝对值度量制备高度。固定坐标轴作参照，要保留最优均值差的 $99.99\%$，不施门时最小高度为 $99$，每步原始输出须整除时为 $50$，允许半整输出时为 $43$。同一个门将 $(50,50,49,49)$ 送到 $(99,1,0,0)$，将 $(43,43,43,42)$ 送到 $(171,1,1,1)/2$。若两条射线均可独立制备，最小高度降为 $8$，一对见证是 $(7,6,6,0)$ 和 $(8,7,7,0)$。高度衡量制备成本。在名义钟位 $x=1.0001$，若制备后还有连续对准误差，只报告精确均值时，相对夹角的不确定半径达到约 $2.167\times10^{-7}$ 弧度，两种制备的可读均值区间就会首次相交。**MODEL / ARGUED** [门作用、制备高度下界与角分辨率](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7422430764)

<a id="ou-octant-orthogonal-routes"></a>[八分球面路径与标架钟读数](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-octant-frame-routes)。

<a id="ou-rational-quarter-turn-parity"></a>[有理四分之一转与钟时比较](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-rational-quarter-turn-parity)。

<a id="ou-isotropic-speed-transport"></a>[各向同性速度、球面输运与正交可加钟时](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport)。

<a id="ou-octant-projective-phase-slopes"></a>

**三条相位与两端斜率（`MODEL / ARGUED / CERT`）。** 在八分球面上，将两路的末端切向 $e_2,-e_1$ 投向同一个固定探头 $-(e_1+e_2)$，得到直达、折行的探测中心 $c=-1,+1$。仪器按带标签的偏移 $j$ 读取 $f_\lambda(c+j)$ 的射影相位，舍去行程用时。由经典 RH [@thm-ou-ch03-imported-rh]，所有非平凡零点都有实纵坐标。取首对单零点 $\pm g$ 的留数各为一，其余带符号纵坐标的留数为其解析重数乘以 $\lambda\in[0,1]$。记 $w_\gamma$ 为正纵坐标 $\gamma$ 处的总留数。配对和由零点计数保证收敛。它的分差给出 [§3.1 的实边界核](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1)在这组权重下的形式。

$$
f_\lambda(t)=\sum_{\gamma>0}\frac{2w_\gamma t}{\gamma^2-t^2},\qquad
K(u,v)=\frac{f_\lambda(v)-f_\lambda(u)}{v-u},\qquad K(u,u)=f'_\lambda(u).
$$

允许两路各拟合一个保定向的实射影标架。在偏移 $0,1,2,3$ 处，两路分别读 $(-1,0,1,2)$ 与 $(1,2,3,4)$ 上的相位。记 $a,b,c_3,d_4$ 为 $f_\lambda$ 在 $1,2,3,4$ 的值。由奇性和首对零点之间的严格单调性，这两组有序相位可对齐，恰当且仅当交比相等，即 $(c_3-a)(d_4-b)-2b(d_4-c_3)=0$。左边在共同增益 $\lambda$ 中至多二次，在 $0,1$ 两端异号，故在 $[0,1]$ 恰有一根。证书给出 $\lambda_*\in(0.0757787530,0.0757787533)$。在共同标架下，严格递增的 $f_{\lambda_*}$ 已能辨路。[首枚纵坐标的隔离](ch03-s04-s01-finite-signed-hopf-grid.md#ou-hopf-first-ordinate-certificate) · [交比异号与区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299672081)

将偏移改为 $1,2,3$，在外侧两点同时保留斜率。每路在测斜率时固定自己的标架，并可为两条斜率拟合一个共同的未知正倍率。若 $x<y<z$ 对应相位 $a_0<a_1<a_2$，射影变换

$$
M(s)=\frac{(a_2-a_1)(s-a_0)}{(a_1-a_0)(a_2-s)}
$$

把三相位定为 $0,1,\infty$。在 $0$ 与 $\infty$ 分别用 $s$ 和 $-1/s$ 读导数。首端斜率除以末端斜率，消去共同倍率，得到

$$
J=\frac{f'_\lambda(x)}{f'_\lambda(z)}
\left(\frac{a_2-a_1}{a_1-a_0}\right)^2
=\frac{G(y,z)}{G(x,y)},\qquad
G(u,v)=\frac{K(u,v)^2}{K(u,u)K(v,v)}.
$$

最后一个等式用到等距。三相位定住标架后，两对正斜率可配平的充要条件就是 $J$ 相同。删去任一斜率，只需调共同倍率。删去中间相位，固定两端的变换 $s\mapsto k s$（$k>0$）还可将两端斜率分别乘以 $k,k^{-1}$，这两个自由参数能配平任意一对正斜率。

直达与折行的三元组分别为 $(0,1,2)$ 与 $(2,3,4)$。在交比碰撞区间内，直达的 $J$ 减折行的 $J$ 介于 $1.64\times10^{-6}$ 与 $1.68\times10^{-6}$ 之间。即使两路的谱尾增益各自在 $[0.07577875,0.07577876]$ 内选取，差仍大于 $1.19\times10^{-6}$。固定探头并对完整输运标架施加地址 $30030$ 的对角门，中心变成 $(0,1)$，在碰撞区间内差仍为正。再施加地址 $462$ 的对角门，中心成为 $(1,1)$，共同增益下的各项读数完全相同。[斜率比与续接证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299672081)

谱尾增益改变谱权，斜率倍率改变读数单位。若另有测量误差，标称标架的角坐标为 $\theta_i=2\arctan f_\lambda(t_i)$，变换标架后在实际读数坐标中比较角度与角速率。两相邻半弦长都至少为 $s_0$ 时，逐相位角误差至多 $\varepsilon<s_0$、逐斜率相对误差至多 $\eta<1$，每组 $\log J$ 的误差至多 $4\varepsilon/(s_0-\varepsilon)+2\eta/(1-\eta)$。此界来自两条对数半弦和两个对数速率的差。标称标架可取 $s_0=0.012$，在上述较宽增益带内，若 $\varepsilon=10^{-9}$ 弧度、$\eta=10^{-7}$，$\log J=-5\times10^{-7}$ 可作判别阈值。任意射影标架可以压短半弦，故实际标架的半弦界是有噪声判别的额外标定。[角坐标误差界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299672081)

<a id="ou-octant-two-probe-tail-gain"></a>

**实零点谱上的两探针共报（`MODEL / ARGUED / CERT`）。** 沿用 $c=-1,+1$、首对单位留数与谱尾增益 $\lambda\in[0,1]$。每路可选自己的 $\lambda$，但同路两枚探针共用它。标签 $s,t$ 给出位置 $x=c+ds$、$y=c+dt$。取归一化实柯西向量 $u_\lambda(x)=\Phi_\lambda(x)/\|\Phi_\lambda(x)\|$，其中 $(\Phi_\lambda(x))_a=\sqrt{w_a}/(a-x)$，$a$ 遍历带符号纵坐标。第一枚探针张成记忆直线，第二枚的平方投影读数为 $Q=G(x,y)$。对每对不同标签 $s,t\in[-5,5]$，即使两路各指定一个间距 $d\in[499/500,501/500]$，两路也各自可以达到区间中的每个值

$$
\left[1-\frac{71}{20000}(t-s)^2,\;1-\frac{169}{50000}(t-s)^2\right].
$$

所有探针都在 $|x|\le 601/100<g$ 的同一无极点间隙。每项 $(a-x)^{-1}(a-y)^{-1}$ 为正，在同一实特征标架中有符号的归一化相关为 $\sqrt Q$。区间内每个精确共报值也给出相同的两向量 Gram 矩阵，连同余量 $1-Q$ 一起共报。相等的 Gram 矩阵给出两组带标签特征向量间的正交等距对应。

零增益时，可将首对模型直接写成二维单位向量，得到

$$
1-Q_0=\frac{g^2(y-x)^2}{(g^2+x^2)(g^2+y^2)}
>\frac{179}{50000}d^2(t-s)^2.
$$

全增益时，令 $M_j(x)=\sum_a m_a/(a-x)^j$，其中 $m_a$ 是重数。单位向量的平方速度为 $\|u'_1\|^2=(M_4-M_3^2/M_2)/M_2$。计算使用[前八枚正零点的隔离与 $N(46)=8$](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-octant-frame-routes)。由配对乘积，
$\sum_{a>0}m_a/(a^2+1/4)=(2+\gamma_{\mathrm{EM}}-\log(4\pi))/2$，其中 $\gamma_{\mathrm{EM}}$ 为欧拉常数。减去已隔离的八项，再在 $a\ge46$ 处比较分母，给出尾质量 $10397/10^6<\sum_{a\ge46}m_a/a^2<10401/10^6$。以此联合包围尾部的 $M_4-2\beta M_3$，并用 $(M_4-2\beta M_3+\beta^2M_2)/M_2$ 上界平方速度，证书给出 $\sup_{|x|\le601/100}\|u'_1(x)\|^2<21/6250$。

由 $1-Q_1\le\|u_1(y)-u_1(x)\|^2$ 和弧长界，得 $1-Q_1<(21/6250)d^2(t-s)^2$。代入间距上下界，所列区间严格夹在每路的 $Q_0$ 与 $Q_1$ 之间。归一化分母由首对留数保正，$Q_\lambda$ 连续，故每路都能达到整个区间。取 $d=1$、标签 $0,5$，两路的位置为 $(-1,4)$ 和 $(1,6)$。零增益的两份余量分别为 $25g^2/[(g^2+1)(g^2+16)]$ 与 $25g^2/[(g^2+1)(g^2+36)]$，确实可辨。分别拟合谱尾增益时，两路都能报 $731/800$ 与余量 $69/800$。这种共报在精确测量时已经发生，源于两路可各自改变谱尾的相对权重。[有理数界与全谱尾估计](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7302158993)

**Gram 读数与素数旋子轨道（`ARGUED`）。** 上述正交对应作用在谱特征空间。若换成单位指针的算术轨道，记忆份额与实 Gram 秩给出的等价关系和轨道等价互不可比。固定记忆轴 $i$，比较指针 $v$ 的份额 $(v_i^2,1-v_i^2)$ 与 $(i,j,v)$ 的实 Gram 秩。只准用六个范数五字母 $1\pm2i,1\pm2j,1\pm2k$ 共轭。字母 $1+2i$ 将 $j$ 送到 $u=(0,-3,4)/5$，份额同为 $(0,1)$，秩却由二变三。取 $w=(0,32039,-6840)/181^2$，则 $w$ 与 $u$ 的份额及秩相同，两个 Gram 行列式依次为 $46785600/1073283121$ 与 $16/25$（分别是第三坐标的平方）。从 $j$ 出发，每步至多给分母再乘一个 $5$，而 $w$ 的既约分母为 $181^2$，故 $u,w$ 分居不同轨道。[素数旋子与腰面指针](appendix-g-waist-spin-calibration.md#ou-waist-unoriented-winding) · [两个精确反例](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7391634320)

<a id="ou-poisson-delay-cusp"></a>

微小的计时误差如何进入算术钟？对上文的完整带符号泊松混合，记 $F(t)=\mathbb E e^{it\gamma}$、$D(t)=1-\Re F(t)$。以 $p_j$ 表示各中心概率，$u_j$ 表示中心高度，$a$ 表示共用宽度，$Z_j$ 表示 各中心的全谱归一化因子。置 $A=\sum_j p_j a/Z_j$、$B=1-\gamma_{\rm E}-\log(2\pi)$，则短时展开为

$$
D(t)=\frac A2|t|[\log(1/|t|)+B]+O\!\left(t^2\log^2(1/|t|)\right).
$$

按重数配对正负纵坐标。对于正纵坐标 $\gamma$，有理核配对后的首项为 $2/\gamma^2$，余项为 $O(\gamma^{-4})$。由 $1-\cos x\le x^2/2$，余项对总和的贡献为 $O(t^2)$。在剩余和式中，用光滑密度 $\log(x/(2\pi))/(2\pi)$ 代替正零点计数。计数余项在大 $x$ 处为 $O(\log x)$。将它乘以 $(1-\cos(tx))/x^2$ 的导数，在 $1/|t|$ 处分段积分，即得所列误差阶。核 $(1-\cos y)/y^2$ 分别乘 $1$ 和 $\log y$ 后的积分为 $\pi/2$ 和 $\pi(1-\gamma_{\rm E})/2$。[带显式余项的零点计数](https://arxiv.org/abs/2107.06506)

配对核的奇部为 $O(\gamma^{-3})$，故 $|\Im F(t)|=O(|t|)$。损失 $1-|F(t)|^2$ 的主项是上述表达式的两倍，误差同阶。因此在零点附近，算术损失与计时误差之比可任意大，对泊松宽度为 $10^{-5}$ 的原始四中心制备，条件 `CERT` 区间表明，系数 $A$ 与 $10^{-10}$ 相差不到 $0.000001\times10^{-10}$。两条等长正交边的标量用时精确相加。分别在单边及合成用时读取实部亏损 $D(t)$ 与 $D(2t)$，便可通过 $[2D(t)-D(2t)]/(|t|\log2)\to A$ 提取系数。这项预言采用了指定的算术读出与零点纵坐标分布。

**自然的太极切面能产生所需的零点制备吗？** `MODEL / ARGUED` 取单位圆三维球面 $q=(q_1,q_2)\in\mathbb C^2$，在两个 Clifford 实心环面上分别给探针幅度 $+1,-1$。让它随标量波算子 $c\sqrt{-\Delta}$ 振动，$c>0$ 给定频率单位。对归一化体积，$z=|q_1|^2-|q_2|^2$ 在 $[-1,1]$ 上均匀，探针为 $\operatorname{sgn}z$。只依赖 $z$ 的模态是 Legendre 多项式 $P_l(z)$，频率为 $2c\sqrt{l(l+1)}$。前三个有质量的模态在 $l=1,3,5$，谱权分别是 $3/4,7/64,11/256$。这些数来自将探针投影到归一化的奇次多项式上。用原生双侧旋子转动切面时，等距变换与波算子对易，所以各条谱线的概率保持。

作为算术对照，把正零点纵标 $\gamma$ 当作频率，按重数计，以 $(a^2+\gamma^2)^{-1}$ 为权归一化，取 $a=15/2$。即使先调节波速到 $c=\gamma_1/(2\sqrt2)$，使两台装置的最低频率对齐，算术制备在这条线上的概率也只有 $0.1826992263\ldots$。再用连续可调的滤波读数 $L(T)=\mathbb E[\omega^2/(T^2+\omega^2)]$ 检验高频。对任一固定的有限边界面积二值门，去掉均值并归一后，其读数为 $O(T^{-1})$：沿同一方向平移切面，能换侧的体积受移动距离乘边界面积约束。算术制备由完成函数的对数导数给出 $TL(T)\sim\log T/(4R)$，其中 $R=\sum_{\gamma>0}(a^2+\gamma^2)^{-1}$。在上述频率标定下取 $T=32$，Clifford 半体积门的上界为 $0.308505$，用 198 个素数幂及尾界得到的算术均值约 $0.613690$。因此在这个波动模型中，从几何导出全谱制备还需要其他动力学数据。[切面谱权、球面核与素数幂区间](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7369691921)

[三次曝光与有限谱窗实验](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md)分别检验探测器截断和多次观测共享同一纵标对结果的影响。

[正交门与端点实验](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md)比较一步和两步路径的曲率、整数可执行性与输运标架。

<a id="ou-full-cayley-hopf-preparation"></a>[由霍普夫坐标恢复凯莱制备](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-signed-hopf-cayley-preparation)。

四次有符号整圆测量足以恢复平移图表的圆心和半径。 [用有符号通量标定平移图表](appendix-a-two-shape-tangent-clocks.md#ou-chart-flux-translations)

对同一 S 弧取等分和不等分可约束半圆时钟以及钟速率的空间梯度。 [从 S 弧的分割标定钟速率](appendix-a-two-shape-tangent-clocks.md#ou-s-arc-clock-calibration)

`MODEL` 把每对 S 弧的计时差 $\Delta_R$ 输入同一个带符号零点钟，实部和虚部能读出梯度的不同信息。取本节宽度 $a=10^{-5}$ 的原始四中心泊松制备，沿两路保留同一纵坐标 $\gamma$。记混合概率为 $p_j$，中心为 $u_j$，令 $L_j=(\xi'/\xi)(1/2+a+i u_j)$。由正负零点配对可得

$$
\lim_{t\to0}\frac{\Im F(t)}{t}
=\mu=\sum_j p_j\left(u_j+a\frac{\Im L_j}{\Re L_j}\right).
$$

<a id="ou-paired-ordinate-sine-derivative"></a>

确实，正纵坐标 $\gamma$ 的正负权重差为 $O(\gamma^{-3})$，乘以 $\gamma$ 后可求和。导数级数中每项的绝对值不超过 $\gamma$ 乘以相应权重差的绝对值，故导数级数一致收敛，逐项求导所得的 $I'$ 连续。配对对数导数给出右式。`CERT` 区间计算给出 $11139.0108374204<\mu<11139.0108374205$。设弧长时间已用所选相位单位标定，并记 $b=4(1-p)\partial_n w(z)$。[S 弧的梯度展开](appendix-a-two-shape-tangent-clocks.md#ou-s-arc-clock-calibration)给出 $\Delta_R=bR^2+O(R^3)$。因此 $\Im F(\Delta_R)/R^2\to\mu b$，保留导数方向；实部亏损满足 $D(\Delta_R)/(R^2\log(1/R))\to A|b|$，其中 $A$ 为前述尖点系数所用的参数。这样，算术制备给出了两种同源的梯度读数，物理单位则由钟与路径的耦合指定。

`CERT` 这个有符号时钟在零延迟附近还有可反演的区间。对原生四中心、宽度 $a=10^{-5}$ 的制备，令 $I(t)=\Im F(t)$。在 $|t|\le10^{-4}$ 上有 $I'(t)>4912$，所以此区间内两个延迟之差的绝对值至多为对应读数差的绝对值除以 $4912$。首个正的驻点，即 $I'(t)=0$ 的最小正解，落在 $(0.00014099855220,\ 0.00014099855231)$。

核验利用了正中心处的符号不对称性。每个正零点高度 $\gamma$ 的正负权差乘上 $\gamma$，都给导数的余弦展开贡献正系数。这些系数之和为 $\mu$。只从每个混合分量取其自身中心的正负零点对，余下所有系数的总和小于 $0.000006112$。四项余弦和在上述驻点窗口前后均严格递减，加减这笔余量即可包住完整导数并定位首次过零。若仪器把总正交读数标定为此区间中的延迟，测得的 $I$ 可给出总读数，再结合闭路输运角便可恢复两段的无序分配。

可将同一算术钟用于[总长相等的两条半圆路线](appendix-a-two-shape-tangent-clocks.md#ou-s-arc-clock-calibration)和[一步或两步卦门连接的球面路线](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-rational-quarter-turn-parity)。设 $F(t)=\mathbb E e^{it\gamma}$ 仍使用本节的完整带符号四中心泊松制备，并在两条路径上保留同一个纵坐标 $\gamma$。额外约定钟相位与行进弧长成正比，单位速率、单位半径时以弧长本身计时。组成太极 S 弧的两个半圆合起来与外半圆同长，故每条记录的相对相位都为 $1$，任意谱平均都保留全部可见度。大壮门的三个状态沿最短圆弧连接时，双门相对于单门多走 $\pi/2$，相干平均变成 $F(\pi/2)$。对同一制备，套用[单位角速度的 `CERT` 区间](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-rational-quarter-turn-parity)，损失 $1-|F(\pi/2)|^2$ 位于 $0.23902646$ 与 $0.23902648$ 之间。

`MODEL` 在无量纲 Hopf 坐标 $z=x+iy$ 中，令 $w=(1+|z|^2)^{-1/2}$，固定旋转联络 $\omega=-\Im(\bar z\,dz)/(1+|z|^2)$，比较三个余标架 $\sigma_b=w e^{i(x+bx^2)}dz$，其中 $b=-1,0,1$。若按 $|\sigma_b(\dot z)|$ 积分计时，取半径 $R=1/32$、左段占直径比例 $p=1/4$ 的太极 S 弧，沿外上半圆反向闭合，再从圆心沿半径接入并原路返回，得到闭路 $L$。令 $L^*$ 为它经 $z\mapsto-\bar z$ 得到的镜像。每对路径共用同一个零点纵坐标。另设仪器在共同的出发标架中记录有号位移 $D_b(P)=\int_P e^{i\int_{P\text{ 起点}}^{z}\omega}\sigma_b$，并取镜像读数 $C_b=-\Re[D_b(L)+D_b(L^*)]/[2\pi R^3p(1-p)]$。

`ARGUED` 反射保持 $w|dz|$，故两条闭路等时，每条记录的相对钟相位为 $1$。记 $E=e^{i\int\omega}$，积分从出发点累积。反射使 $\omega$ 变号、$dz$ 变为 $-d\bar z$，故镜像位移和的一半与 $\oint_L Ew\,i e^{ix}\sin(bx^2)\,dz$ 有相同实部，特别地 $C_0=0$。将 $i e^{ix}\sin(bx^2)$ 展开至三次项得到 $ibx^2-bx^3$。$\oint_L x^3 dx=0$，而格林公式与三个半圆的面积一阶矩给出 $\oint_L x^2 dz=i\pi R^3p(1-p)$。归一化后的主项因而为 $b$。将 $d+i\omega$ 作用于 $\sigma_b$，得到挠率 $-(1+2bx)w e^{i(x+bx^2)}dx\wedge dy$。三种余标架在中心的挠率同为 $-dx\wedge dy$，其实部系数沿 $x$ 的导数分别为 $-2b$。

`CERT` 弧段总长 $2\pi R$，径向段上 $\omega=0$，故 $|Ew-1|\le(2\pi+1/2)R^2$。乘上 $|\sin(bx^2)|\le R^2$，加上上述展开的余项 $R^4/2+R^6/6$，再乘闭路全长 $(2\pi+2)R$ 并归一化，得到 $|C_b-b|\le(2\pi+2)(2\pi+1+R^2/6)R^2/[\pi p(1-p)]$。代入 $R=1/32$、$p=1/4$，展开后用 $3<\pi<4$，右端小于 $[16+6+2/3+(8/3)/(6\cdot32^2)]/[(3/16)32^2]=52225/442368<1/8$。若归一化测量误差至多为 $1/20$，$b=0$ 的读数落在两个阈值 $\pm1/2$ 之间，$b=\pm1$ 的读数则各自越过对应阈值，余量大于 $1-1/8-1/20-1/2=13/40$。

大壮两门和对应单门在每个旋子上的复合作用仍然相同。相位差来自沿途累积的弧长。若每条指令固定走一拍，两种执行相差一拍；若两条路径各自独立重抽零点纵坐标，则交叉项的平均还会改变。由此可在同一对算子和端点上分别检验计时单位与共用制备的物理假设。

每步均匀抽取一卦，可进一步检验线性误差如何传播。左右三爻独立抽取，步与步之间也独立重抽。两个旋子接受同一条双侧指令时，它们之差的欧氏长度逐步保持。每侧三爻的均值是实四元数 $1/2$，故经过 $n$ 步，旋子差的均值变为初始值的 $4^{-n}$ 倍。另一个读数在一步后就失去初始方向。任给单位输入，其输出的二阶矩矩阵为 $I_4/4$，因为八个左旋子的二阶矩就是此矩阵，而右乘固定单位四元数是正交变换。因此在这种制备下，单条记录的误差可以保持，若取平均读数则可以衰减。

若读出整个累积卦门，在 $288$ 个旋转上采用归一化计数测度。转移算子的特征值为 $1,-1/2,1/4,-1/8,1/16,0$，重数分别为 $1,4,20,64,64,135$。计算时先把函数提升到赫维茨单位的有序对上。两侧同时换号给出同一作用，故保留左右同为偶函数或同为奇函数的扇区。在每侧的两个符号扇区各写出 $12$ 维平均矩阵，再将两侧的特征值相乘。卦门分布在求逆下不变，故在均匀 $L^2$ 范数下，作用于零均值函数的 $n$ 步精确算子范数为 $2^{-n}$。独立均匀选门是这里的制备条件。

还可以在同一实验中让卦门作用、到达事件与固有时三者都相等。沿用[八分球面路线的静态乘积时空](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)，取空间为半径 $R$ 的旋子球面，令 $L=\pi R/2$、$b=L/c$。大壮双门沿 $1\to k\to-j$ 以 $3c/5$ 匀速行走。单门在 $1$ 等待 $9b/4$，随后沿 $1\to-j$ 以 $12c/13$ 行走。双门的坐标用时是 $10b/3$；单门移动用时是 $13b/12$，加上等待也为 $10b/3$。两钟的固有时分别为 $(10b/3)(4/5)$ 和 $9b/4+(13b/12)(5/13)$，均为 $8b/3$。相同终点与到达事件对时空坐标变换保持，同一共动钟的固有时是标量。

折行路线执行两次卦门 $210$，直达路线执行一次卦门 $143$。两路在每个输入旋子上给出相同的最终作用。球面路径、速度表和卦门读出在这里由实验规则共同指定。在共用纵坐标 $\gamma$ 的算术投影中，任何仅依赖固有时的相位 $e^{i\gamma\tau}$ 也逐条相等。记录是否经过 $k$ 的探针仍可区分两条世界线。这个例子具体说明了可以同时等价的一组时空与旋子读数，以及能分辨路径历史的一项额外观测。

<a id="ou-native-right-turn-proper-time-witness"></a>

**把一条世界线切成两段，和换成另一条经过直角的世界线，相遇时会读到什么？** 同一只钟在同一条世界线上前进，在中途记一次时，两个分段的固有时之和精确等于整段固有时。量子传播也有切分规则。在完整的中间切面上，对所有中间态的两段传播振幅乘积求和或积分，就能恢复原传播振幅。各条候选历史可因作用量不同而具有不同的相位。[费曼的路径振幅与拼接](https://doi.org/10.1103/RevModPhys.20.367)

`MODEL` 在平直时空中取 $\epsilon>0$，两只理想钟从同一事件出发。第一只钟先沿 $x$ 轴走 $3c\epsilon/4$，再沿 $y$ 轴走同样距离，每段均以 $3c/5$ 的恒定速率行进，坐标用时均为 $5\epsilon/4$。第二只钟沿直线匀速到达相同的重逢事件。用 $d\tau^2=dt^2-(dx^2+dy^2)/c^2$ 计算，折行钟读到 $2\epsilon$，直行钟读到 $\sqrt{82}\,\epsilon/4$。无论把 $\epsilon$ 缩到多小，直行读数比折行多出的比例始终是 $(\sqrt{82}-8)/8$。这个实验指定了钟和行进速度。在书中指定的球面直角与对数弧钟下，直达和折行另有精确的等时关系。

`ARGUED` 若要求任意类时路线的固有时都只取决于端点，并可写为可微时标 $H(B)-H(A)$，则对每个未来类时切向量 $v$ 都须有 $c^2[dH(v)]^2=-g(v,v)$。两个二次型在一个开锥内相等，就在整个切空间相等。但 $dH\otimes dH$ 的秩至多为一，非退化时空度量的秩等于时空维数。在维数至少为二时，这个要求无解。因而要把一次与两次正交用作统一关系，需要明确它约束的路线族，以及在两条路上作比较的读数。

<a id="ou-native-differential-dwell"></a>

**两条路线重逢时对准了钟，沿途两地的钟就一定走得一样快吗？** `MODEL` 仍比较一次门 $143$ 和两次门 $210$。两路在同一事件出发，同时到达 $-j$。这次允许球面上各处的静止钟相对于同一参考钟有不同的速率。取静态度量 $ds^2=-c^2N(q)^2dt^2+h_q(dq,dq)$，其中 $N(q)>0$，并用 $1$ 处的静止钟标定 $N(1)=1$。选取类时的行进速度。在原速度表上给两路各加一段同样长的坐标等待 $D\ge0$，直达路线停在 $1$，折行路线停在 $k$。允许停车再出发，移动各段保持原定速度表。等待期间不执行卦门。每次重逢时都直接比较两只随行钟，记折行减直达的固有时差为 $d(D)$。

`ARGUED` 静止钟在地点 $q$ 多走 $N(q)D$。由于度量与 $t$ 无关，后续行程整体推迟 $D$ 保留了各段原有的固有时。于是

$$
d(D)-d(0)=[N(k)-N(1)]D .
$$

一次对钟得到 $d(0)=0$，还容许两处静止钟的速率不同。若 $D_1\ne D_2$ 且两次重逢均有 $d(D_1)=d(D_2)=0$，就得到 $N(k)=N(1)$ 和 $d(0)=0$。此时每个等待量都给出相等的重逢读数。若不先选 $N(1)=1$，将上式除以起点静止钟实际增加的 $N(1)D$，读出的是 $N(k)/N(1)-1$。原来的常速率乘积度量给出零斜率。把同样的比较移到相距 $a$ 的两个静止点 $p,q(a)$，其中 $q(a)$ 沿单位方向 $u$ 从 $p$ 出发。对光滑的 $N$，所测斜率为 $a\,\partial_u\log N(p)+O(a^2)$。极小弧上的钟差可以趋零，而除以间距后仍可测出钟速梯度。决定整个函数 $N(q)$ 还需要其他位置的测量或动力学方程。

`MODEL` 若将两条路线作为可相干重合的等权振幅，并让探针对固有时的作用量为 $-mc^2\tau$，质量项给出的相对相位就是 $-mc^2d(D)/\hbar$。假设其余相位差受控且与 $D$ 无关，记为 $\phi$，则一个输出端的概率为 $(1+\cos[\phi-mc^2d(D)/\hbar])/2$。这里对两条备选路线相加的是振幅。改变等待量可以让同一卦门端点产生移动的干涉条纹。扫描参考相位可把相对相位测到模 $2\pi$。直接比较固有时可以消除这项整周歧义。[费曼的路径振幅与作用量](https://doi.org/10.1103/RevModPhys.20.367)

<a id="ou-native-four-fringe-dwell-clock"></a>

**同一切口的干涉条纹怎样检验路径所用的时间？** `MODEL` 取[驻留试验](#ou-native-differential-dwell)的同一对原生路线，直达臂用门 $143$，折线臂依次用 $210,210$。在不同试次中，将探针分别制备在已标定的内部能级 $E_0,E_1$。两种制备使用相同的受控轨迹、共同终点和合束器。对每个能级，另选两种额外坐标驻留时长 $D_0,D_1$。记折线臂相对直达臂的固有时差为 $d_h=d(0)+[N(k)-N(1)]D_h$，$h=0,1$。每次归一化两路总强度，再扫描分析器相位 $\phi$，以 $P_+(\phi)=[1+\Re(e^{i\phi}F_{jh})]/2$ 定义复条纹 $F_{jh}$。取 $\phi=0,-\pi/2$，对应的 $2P_+-1$ 分别给出其实部和虚部。

若两路归一化权重为 $p_h,1-p_h$，路径标记态为 $a_h,b_h$，则条纹含因子 $2\sqrt{p_h(1-p_h)}\langle a_h|b_h\rangle$。设这个因子及与驻留有关的仪器相位合为 $C_h$，相同驻留设置下对两个能级通用。再容许每个能级有一个与驻留无关的相位 $L_j$。在这项可独立标定的条件下，固有时作用给出 $F_{jh}=C_hL_j e^{-iE_jd_h/\hbar}$。当四份条纹均非零，交叉相除就能消去两个驻留设置各自的可见度、环境相位和能级偏置，所得为
$$
Q=\frac{F_{11}F_{00}}{F_{01}F_{10}}
=\exp\!\left[-i\,\frac{E_1-E_0}{\hbar}\,\bigl(N(k)-N(1)\bigr)\,(D_1-D_0)\right].
$$
这是在同一对卦门路径上进行的双差相位读数。量子钟干涉中已有用两个内部能级和两个钟初始化时刻比较引力红移的方案。[量子钟干涉的双差测量](https://doi.org/10.1103/PhysRevX.10.021014)

`ARGUED` 例如令 $N(1)=1,\ N(k)=3/2$、$(E_1-E_0)/\hbar=2\,\mathrm{s}^{-1}$、$D_1-D_0=(\pi/2)\,\mathrm{s}$。固有时模型给 $Q=-i$，只数卦门且驻留不加拍的标签钟给 $Q=1$。二者的相位相距 $\pi/2$。若四份条纹各自的相位误差至多为 $e$ 弧度，$Q$ 的相位误差至多为 $4e$，故 $e<\pi/16$ 足以区分这两项预测。这里测到的是相位模 $2\pi$，绝对固有时仍可用两臂携带的钟另行比较。

若允许标记与能级和驻留设置联动，存在一个联合态都相同的反例。将 $d_h$ 改成任意标签差 $d'_h$，同时在折线臂的标记上实际施加相位 $e^{-iE_j(d_h-d'_h)/\hbar}$。乘上该臂的 $e^{-iE_jd'_h/\hbar}$ 后，联合路径与标记态相同，因而所有归一化端口和标记符合计数也相同。此操作需要依赖路径的物理相位控制。若标记态正交而实验忽略标签，总条纹为零，这时 $Q$ 无定义。按标记的叠加基分组能出现条件条纹。上述联合态相等的两个模型也给出相同的分组条纹。[量子擦除的条件计数](https://doi.org/10.1103/PhysRevA.25.2208)

<a id="ou-native-stationary-light-reciprocity"></a>

[两地停着的钟等速，沿同一条闭路相向发出的两束光会同时回来吗？](ch03-s04-radar-clock-inversion.md#ou-c7-stationary-light-reciprocity)

<a id="ou-native-spherical-optical-clock-budget"></a>

[把上述光路放回旋子球面，按哪只钟固定预算会改变极小弧极限吗？](ch03-s04-optical-hopf-fiber-return.md#ou-c7-spherical-optical-clock-budget)

<a id="ou-native-hopf-optical-fiber-return"></a>

[沿霍普夫底球面绕一圈回到起点后，旋子也回到了初态吗？](ch03-s04-optical-hopf-fiber-return.md#ou-c7-hopf-optical-fiber-return)

<a id="ou-native-hopf-optimal-return-cut"></a>

[每一圈都让旋子归位，和只在最后一圈归位，会得到同一个时差吗？](ch03-s04-optical-hopf-fiber-return.md#ou-c7-hopf-optimal-return-cut)

<a id="ou-native-conformal-clock-degeneracy"></a>

**即使在出发地量遍所有光路的返回时间，能从中算出沿途各地的静止钟速吗？** `MODEL` 取一只位于 $p$ 的静止钟，给定导路的几何轨迹，以同一只钟发光和接收。沿路使用理想反射镜或导路接缝，忽略装置的驻留时延。对任意光滑正函数 $\Omega(q)$，要求 $\Omega(p)=1$，将定常时空的度量 $g$ 改为 $g'=\Omega^2 g$。采用[定常光路度规的记号](ch03-s04-radar-clock-inversion.md#ou-c7-stationary-light-reciprocity)，$N'=\Omega N$，$h'=\Omega^2h$，$\beta'=\beta$。每个未来指向的光段满足

$$
dt=\beta+\frac{ds_{h'}}{cN'}=\beta+\frac{ds_h}{cN}.
$$

起点静止钟在两个度量中每单位 $dt$ 都走 $N(p)$。因此原路、绕路、重复绕行及其任意拼接，从 $p$ 测得的每个返回时刻都相同。用相同增益和零点高度把这些时刻变成谱相位，也会逐次得到相同读数。

`ARGUED` 在[带符号旋子的全局光路](#ou-native-hopf-optical-fiber-return)上取 $N=1$ 和光滑的 $\beta=2\xi R^2\eta$，仍取 $L>2c|\xi|R^2$。每次在完整旋子空间中从同一标记点出发并返回。令 $p$ 投到北极，取 $\Omega=\exp(\lambda X)$，其中 $X$ 为单位底球的第一个坐标，$\lambda\in\mathbb R$。位于 $A$ 上方的静止钟 $q$，相对于起点钟的速率在度量 $g$ 中为 $1$，在 $g'$ 中为 $\exp(\lambda\sin a)$。令两地各停相同的坐标时长 $D$，新增固有时的差为 $D[\exp(\lambda\sin a)-1]$。把它除以 $aD$，在极小弧极限便读出 $\lambda$。也可让 $q$ 处的一只独立标定的钟每隔一个固有周期发出一束光。定常传播使相邻光束的坐标传播时长相同，故 $p$ 接收频率与 $q$ 发射频率之比为 $N'(q)/N'(p)$。这两项测量都引入了沿途的钟。单站往返光时只依赖上述光学组合沿闭合导路的积分；要把路径等价提升为区域钟速的预测，须另行给定可测的钟律或确定 $\Omega$ 的动力学。

<a id="ou-native-optical-einstein-clock"></a>

**真空场方程允许哪些静止钟速？** `MODEL` 将[源点回光实验](#ou-native-conformal-clock-degeneracy)限制在连通坐标域内，取 $x^0=ct$、$\eta=\operatorname{diag}(-1,1,1,1)$ 和 $g'=\Omega(\mathbf x)^2\eta$。正的 $C^2$ 因子在源点满足 $\Omega(0)=1$。记 $F=1/\Omega$。按[三钟实验的曲率约定](#ou-static-three-clock-curvature)，共形度量的 Ricci 张量为
$$
\operatorname{Ric}'_{\mu\nu}=\frac{2\partial_\mu\partial_\nu F}{F}
+\eta_{\mu\nu}\left(\frac{\Delta F}{F}-\frac{3|\nabla F|^2}{F^2}\right),
$$
其中 $\Delta$ 和 $\nabla$ 都是欧氏空间坐标上的算子。$\operatorname{Ric}'=\Lambda g'$ 的时间分量给出括号内的量等于 $\Lambda/F^2$，再代入空间分量便得 $\partial_i\partial_jF=0$。因此全域上 $F=1+\mathbf b\cdot\mathbf x$。代回即得 $\Lambda=-3|\mathbf b|^2$，也验证每个这样的 $F$ 在其正值域内都给出解。在这个定常类中，$\Lambda=0$ 将各处相对于源点的静止钟速都定为一。[Kühnel 与 Rademacher，*Conformally Einstein product spaces*](https://arxiv.org/abs/1607.03332)

`ARGUED` 取 $k>0$，固定 $\Lambda=-3k^2$。在 $|kx|<1$ 内，$\Omega_\pm=(1\pm kx)^{-1}$ 都满足同一场方程。在有标记的 $x=1/(2k)$ 处，两解相对于源点的静止钟速分别为 $2/3$ 和 $2$。从源点直达标记再折返，两解给出的源钟用时都是 $1/(kc)$。沿任何指定的零驻留理想光路都有 $dt=|d\mathbf x|/c$，故源点记下的全部回光用时相同。反射 $x\mapsto-x$ 把两个度量互换，并将正侧标记送到负侧。用钟速区分两解需要保留标记。

单独要求标量曲率 $R'=4\Lambda$ 会容许更多钟速分布。这里 $R'=-6\Omega^{-3}\Delta\Omega$。取 $\Omega''=2k^2\Omega^3$ 满足 $\Omega(0)=1$、$\Omega'(0)=0$ 的局部正解，整个区间上都有 $R'=-12k^2$。源点的 $\operatorname{Ric}'_{00}=2k^2$，而张量方程要求 $\Lambda g'_{00}=3k^2$。

<a id="ou-static-clock-shell-slicings"></a>

**钟走慢一半，同一薄球壳的空间体积就加倍吗？** `MODEL` 在质量 $M>0$ 的施瓦西真空外部取 $G=c=1$。把钟固定在面积半径 $r>2M$、角位置不变处。以无穷远静止钟归一化时间速率。记 $f=1-2M/r$，$v=\sqrt{2M/r}$，$d\Omega^2$ 为单位球面度量。施瓦西时刻 $t_S$ 与向内自由落体的雨坐标时刻 $T$ 满足 $dT=dt_S+(v/f)\,dr$。同一时空度量可写为

$$
\begin{aligned}
ds^2&=-f\,dt_S^2+f^{-1}dr^2+r^2d\Omega^2\\
&=-dT^2+(dr+v\,dT)^2+r^2d\Omega^2 .
\end{aligned}
$$

在这只钟上，$dr=d\theta=d\phi=0$，故 $dT=dt_S$，两种描述都给出 $d\tau/dT=d\tau/dt_S=\sqrt f$。雨坐标的切片法向钟每单位 $T$ 积累一单位固有时。固定半径的钟则受径向位移项 $v$ 影响，其速率为 $\sqrt{1-v^2}$。[《量子计算的几何直觉》§38.15.2](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s15-static-canvas-and-legless-sphere-observer.md#sec-ch38-15-2)

`ARGUED` 比较面积半径相差 $dr$ 的两个邻近球面。在 $t_S$ 同时面上，它们的径向距离是 $dr/\sqrt f$，在 $T$ 同时面上是 $dr$。各乘球面积 $4\pi r^2$ 即得薄壳的固有三维体积元。在 $r=8M/3$ 处，静止钟的速率是 $1/2$，而体积密度 $dV/(4\pi r^2dr)$ 在两种同时面上分别为 $2$ 和 $1$。即便一次正交与两次正交已经按同一钟时预算标定，要从这个读数推出空间体积，仍须说明两个球面上的哪些事件算作同时。[Martel 与 Poisson，式 (1.1)、(2.4)、(2.7)](https://arxiv.org/pdf/gr-qc/0001069#page=2)

<a id="ou-native-hopf-winding-heat-sum"></a>

[同一切口允许多条返回路线时，相加后还看得见每条路的时差吗？](ch03-s04-optical-hopf-fiber-return.md#ou-c7-hopf-winding-heat-sum)

<a id="ou-native-compact-rational-path-integral"></a>

[等预算的圆弧何时给出一个路径积分？](ch03-s04-optical-hopf-fiber-return.md#ou-c7-compact-rational-path-integral)

<a id="ou-native-radar-moving-clock-inverse"></a>

[在光路上添一只可带回来的钟，能恢复沿途的钟速吗？](ch03-s04-radar-clock-inversion.md#ou-c7-radar-moving-clock-inverse)

<a id="ou-native-radar-optimal-clock-error"></a>

[在更多距离处折返，能进一步缩小某一点的钟速误差吗？](ch03-s04-radar-clock-inversion.md#ou-c7-radar-optimal-clock-error)

<a id="ou-native-einstein-directional-radar"></a>

[已知真空场方程后，要沿几个方向折返才能恢复钟速？](ch03-s04-radar-clock-inversion.md#ou-c7-einstein-directional-radar)

<a id="ou-native-einstein-right-turn-clock-slice"></a>

**一次直行与两段正交折行的读数相等，能识别钟速场的哪个方向？** 在[定常真空钟速族](#ou-native-optical-einstein-clock)中，$F(\mathbf x)=1+\mathbf b\cdot\mathbf x$、$\Omega=1/F$。从原点到达 $R(e_1+e_2)$，其中 $e_1,e_2$ 为标记的正交单位向量。从同一事件同时发出两只钟，经过相同的坐标时长 $T$ 重逢。直行钟以 $\sqrt2 R/T$ 匀速前进。折行钟先沿 $e_1$ 再沿 $e_2$ 各走 $R$，每段速率都是 $2R/T<c$。令 $\rho=\sqrt2 R|\mathbf b|<1$。为比较两路所经过的钟速场，各自把固有时除以已标定的运动因子和时长，记 $M=\tau/(T\sqrt{1-v^2/c^2})$。

`ARGUED` 写 $u=t/T$、$b_j=\mathbf b\cdot e_j$，以 $D,B$ 分别代表直达和折行。由于 $M=\int_0^1du/F(\mathbf x(u))$，而两路同一时刻的 $F$ 之差为 $F_B-F_D=R(b_1-b_2)\min(u,1-u)$，得到

$$
M_D-M_B=R(b_1-b_2)\int_0^1\frac{\min(u,1-u)}{F_D F_B}\,du .
$$

积分严格为正，故两路的校正读数相等恰在 $b_1=b_2$ 时成立。交换两根轴的折行次序会反转差值的符号。沿路各有 $1-\rho\le F\le1+\rho$，且 $\int_0^1\min(u,1-u)du=1/4$。这给出下、上界 $R|b_1-b_2|/[4(1+\rho)^2]$ 和 $R|b_1-b_2|/[4(1-\rho)^2]$。固定 $\mathbf b$ 并缩小导路时，$(M_D-M_B)/R$ 趋于 $(b_1-b_2)/4$。

若在三根正交坐标轴上逐对检验，三组等式只要求 $b_1=b_2=b_3$。例如取 $\mathbf b=k(1,1,1)/\sqrt3$，所有这些直角检验都精确等价，钟速仍沿体对角线变化。这里相等的是校正读数。原始固有时还包含两只钟各自的运动因子，读出哪一种量可以在同一重逢事件核对。

<a id="ou-native-einstein-three-right-turn-axes"></a>

**哪三组有标记的直角转弯能探测钟速场的每个方向？** `MODEL` 在相同的 $R,T$ 下用三组标架重复[直达与折线路径的钟速比较](#ou-native-einstein-right-turn-clock-slice)。以有向轴对 $(i,j)$ 为起点。§38.18 地址 $30030$ 与 $910$ 的共轭旋子分别为 $(1+i+j+k)/2$、$(1+i-j+k)/2$，将 $(i,j)$ 分别送到 $(j,k)$、$(k,-i)$。这两个门给出导轨的取向，实验还需另行指定导轨所走的时空路径和随行的钟。[原生门的轴向循环](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-gradient)

`ARGUED` 将每组有序轴对的 $e-f$ 排成矩阵 $H$ 的一行。这里三行依次为 $(1,-1,0),(0,1,-1),(1,0,1)$。取 $s=(1,-1,1)^{\mathsf T}$，Gram 矩阵 $HH^{\mathsf T}=I+ss^{\mathsf T}$ 的特征值为 $1,1,4$。在所有等权的三组有向坐标轴直角实验中，最小奇异值 $1$ 已达最优。每行恰有两项非零，绝对值均为一。两行非零位置不同便恰好共用一个坐标，内积为 $\pm1$。三行若占用同样两个坐标，就全在一个平面内。因此总有两行内积 $d$ 满足 $|d|\ge1$。这两行的二阶 Gram 矩阵有较小特征值 $2-|d|$，它给出整个 Gram 矩阵最小特征值的上界。

记各组校正后的钟差为 $\delta_\ell=M_D-M_B$，并取 $\rho=\sqrt2 R|\mathbf b|<1$。由各组的正积分因子，$|\delta_\ell|\ge R|(H\mathbf b)_\ell|/(4(1+\rho)^2)$。于是
$$
\|\delta\|_2\ge\frac{R|\mathbf b|}{4(1+\rho)^2},\qquad
\max_\ell|\delta_\ell|\ge\frac{R|\mathbf b|}{2\sqrt{11}(1+\rho)^2}.
$$
第二个界用到 $(HH^{\mathsf T})^{-1}=I-ss^{\mathsf T}/4$。凸函数 $\|H^{-1}y\|_2^2$ 在单位立方体的某个顶点取到最大值。顶点上的值为 $3-(s^{\mathsf T}y)^2/4$，最大值为 $11/4$。对这组三轴，固定 $\mathbf b$ 并令 $R\to0$，最大单项钟差下界的首项系数可达。方向 $(3,1,-1)/\sqrt{11}$ 在三行上的投影都等于 $2/\sqrt{11}$，而各积分因子都趋于 $1/4$。若每项校正钟差的绝对误差至多为 $\epsilon$，最大单项的下界超过 $2\epsilon$ 就足以把这个场的全部可能记录与恒钟速场的全部可能记录区分开。

<a id="ou-native-mirror-clock-einstein-hessian"></a>

[把两段正交弧的顺序对换，两份读数的和还能测出什么？](ch03-s04-mirror-clock-resolution.md#ou-c7-mirror-clock-einstein-hessian)

<a id="ou-native-mirror-clock-resolution"></a>

[有读数噪声时，怎样选极小弧，才能测到钟速的二阶变化？](ch03-s04-mirror-clock-resolution.md#ou-c7-mirror-clock-resolution)

<a id="ou-native-signed-zero-mirror-clock"></a>

[如果钟只保存黎曼零点相位，还能检验倒钟速的二阶变化吗？](ch03-s04-mirror-clock-resolution.md#ou-c7-signed-zero-mirror-clock)

<a id="ou-native-timelike-double-scale"></a>

**把同一次转弯的两段固有时加倍，直达钟的读数也会加倍吗？** `MODEL` 取 $c=1$，在截面曲率为常数 $\kappa$ 的洛伦兹时空选择事件 $B$ 和两个指向未来的单位类时切向 $U,V$。由 $g(U,V)=-\cosh\eta$ 定义转向快度，记 $k=\cosh(\eta/2)$。从 $A_h=\exp_B(-hU)$ 走到 $B$，再到 $C_h=\exp_B(hV)$，折线路线上的理想钟走过 $2h$。另在同一对事件间沿直达的类时测地线读出 $d(h)$。用同一对切向把每一段改成 $2h$ 再做一次。所有点和连接线均取在凸正规邻域内，正曲率的符号取德西特约定；$U,V$ 是时空四速度，空间装置的直角另需标定。

令 $R=1/\sqrt{|\kappa|}$，正曲率取 $S=\sinh$、$C=\cosh$，负曲率取 $S=\sin$、$C=\cos$。在标准二次曲面模型上计算两端的环境内积，得 $C(d(h)/R)=C(h/R)^2+\operatorname{sgn}(\kappa)\cosh\eta\,S(h/R)^2$。倍角公式随即给出
$$
S\!\left(\frac{d(h)}{2R}\right)=k S(h/R),\qquad d(h)=2kh\quad(\kappa=0).
$$

`ARGUED` 若 $\eta>0$，则 $k>1$。对 $x=h/R>0$，$\operatorname{arsinh}(k\sinh x)$ 的二阶导数为 $k(1-k^2)\sinh x/(1+k^2\sinh^2x)^{3/2}<0$。$\arcsin(k\sin x)$ 的二阶导数为 $k(k^2-1)\sin x/(1-k^2\sin^2x)^{3/2}>0$；取 $2x<\pi/2$ 且 $k\sin(2x)<1$ 的近端主支。两函数在零点均为零，故
$$
d(2h)-2d(h)
\begin{cases}<0,&\kappa>0,\\=0,&\kappa=0,\\>0,&\kappa<0.\end{cases}
$$

小尺度时此差为 $-2\kappa(k^3-k)h^3+O(h^5)$。平直时已有 $d(h)-2h=2(k-1)h$ 的钟差，加倍差消去这一转向贡献。若 $\eta=0$，两条路线重合，三个曲率符号的加倍差都为零。这个实验比较的是随行钟。比较固定在不同位置的钟速还须指定那两只钟的世界线和信号交换方式。

<a id="ou-native-right-turn-observer"></a>

**同一个转弯，哪些观察者会看到直角？** 在[双尺度钟实验](#ou-native-timelike-double-scale)的转折事件，把入射和出射的未来单位四速度写作 $U=(k,s,\mathbf0)$、$V=(k,-s,\mathbf0)$，其中 $k=\cosh(\eta/2)$、$s=\sinh(\eta/2)>0$，空间维数至少为二。二者共同确定 $\Gamma=-g(U,V)=2k^2-1$。选择观察者的未来单位四速度 $W=(w_0,w_1,\mathbf w_\perp)$。记 $\gamma_U=-g(U,W)$、$\gamma_V=-g(V,W)$。观察者所见的两个空间方向分别沿 $U-\gamma_U W$ 与 $V-\gamma_V W$。

`ARGUED` 两方向的内积是 $\gamma_U\gamma_V-\Gamma$。用 $w_0^2=1+w_1^2+|\mathbf w_\perp|^2$ 展开，观察者看到直角的条件为
$$
w_1^2+k^2|\mathbf w_\perp|^2=s^2 .
$$
排除 $W=U,V$ 两个顶点，其中一段相对于观察者静止，没有方向角。椭球内的观察者看到钝角，外部观察者看到锐角。若还要求两段相对速度等大，则 $\gamma_U=\gamma_V$，故 $w_1=0$、$|\mathbf w_\perp|=s/k$，每段的速率平方为 $1-1/\Gamma$。在只有一维空间时，方程只剩那两个顶点。

例如 $k=5/4$，等速观察者看到速率 $3/\sqrt{17}$ 的两段在转折处成直角。在平直时空中，折线钟走过 $2h$，直达钟走过 $5h/2$。换一位观察者能改变这个空间角，两只钟重逢时各自经过的固有时则是同一对世界线上的不变量。

<a id="ou-native-timelike-sectional-clock"></a>

**若曲率随位置变化，缩小一对重逢实验能读到什么？** 保持[两段钟的转折事件和两条单位切向](#ou-native-timelike-double-scale)固定，取平滑洛伦兹度量，令 $d(h)$ 为从 $\exp_B(-hU)$ 到 $\exp_B(hV)$ 的局部直达固有时。写 $k=\cosh(\eta/2)>1$，记 $K$ 为 $B$ 处 $U,V$ 所张类时平面的截面曲率。取约定 $\mathcal R(U,V,V,U)=K[g(U,U)g(V,V)-g(U,V)^2]=-K\sinh^2\eta$。在 $B$ 的正规坐标中，两端的有符号测地间隔平方为
$$
-d(h)^2=-4k^2h^2-\tfrac13 h^4\mathcal R(U,V,V,U)+O(h^5).
$$

四阶项来自沿连接正规坐标端点的直弦积分度量的二阶曲率项。真实连接测地线相对该弦偏离 $O(h^3)$，其一阶平直能量变分在固定端点处为零，故不改变四阶系数。[正规坐标中的测地间隔展开](https://arxiv.org/abs/0903.2087)

`ARGUED` 取正平方根，并用 $\sinh^2\eta=4k^2(k^2-1)$，得 $d(h)=2kh-K(k^3-k)h^3/3+O(h^4)$。不必另读转向快度，令
$$
\widehat k=\frac{8d(h)-d(2h)}{12h},\qquad
\widehat K=-\frac{d(2h)-2d(h)}{2h^3(\widehat k^3-\widehat k)}.
$$

固定非零转向时 $\widehat k=k+O(h^3)$、$\widehat K=K+O(h)$。两次固有时各有绝对误差至多 $\epsilon$ 时，$\widehat k$ 的噪声至多 $3\epsilon/(4h)$，而除以弯折因子前，曲率分子 $[d(2h)-2d(h)]/(2h^3)$ 的噪声至多 $3\epsilon/(2h^3)$。转向趋近零还会使 $\widehat k^3-\widehat k$ 趋近零。极小弧的极限选出这个切平面的局部曲率，但固定的钟读数误差限制了实际能缩小的尺度。

<a id="ou-native-coherent-two-route-clock"></a>

**观察到干涉端口的相位不随频率发生一阶变化，能断定两条路都没有耗时吗？** `MODEL` 使两条给定路线相干重合，以角频率 $\omega$ 给两臂的固有时 $\tau_1,\tau_2$ 打上相位标签。令复振幅 $a,b$ 在扫描频率时固定，且 $a+b\ne0$。相对于已知相位参考，测量复振幅的两个正交分量，并用零频读数归一化，得到
$$
A(\omega)=\frac{a e^{i\omega\tau_1}+b e^{i\omega\tau_2}}{a+b}.
$$
这是一种只选两条导路的振幅相加实验。对更广的历史族使用费曼路径积分，还须指定作用量与求和的制备。[费曼的路径振幅](https://doi.org/10.1103/RevModPhys.20.367)

`ARGUED` 零频相位斜率为 $\Re[-iA'(0)]=\Re[(a\tau_1+b\tau_2)/(a+b)]$，干涉使它可以落在两只钟读数的区间外。例取 $\tau_1=1,\tau_2=2$ 个时间单位、$a=2/3,b=-1/3$。归一化的 $A=2e^{i\omega}-e^{2i\omega}$ 满足 $A'(0)=0$，然而每条路线均有正固有时。实际端口强度为 $|a+b|^2|A|^2$。

两项非零贡献能否区分，可由频率曲线检验。令 $C=A A''-(A')^2$。直接展开给出
$$
C=-\frac{ab}{(a+b)^2}(\tau_1-\tau_2)^2 e^{i\omega(\tau_1+\tau_2)}.
$$
在理想连续扫描下，若 $ab\ne0$，$C=0$ 等价于两钟等时。若 $C\ne0$，在零频取 $S=-iC'/C$ 与 $P=(A''-iS A')/A$，得到两固有时之和与积。无序读数是 $z^2-Sz+P=0$ 的两个根。例中的 $C(0)=2,S=3,P=2$。若只测强度，两钟同时平移 $\delta$ 会把振幅乘以 $e^{i\omega\delta}$，整条强度曲线保持相同。有一臂的振幅为零时，其固有时也不能由该端口读出。

强度扫描仍能给出钟差的绝对值。令 $I=|A|^2$、$q=a\bar b/|a+b|^2$，振荡部分为 $2\Re(q e^{i\omega(\tau_1-\tau_2)})$。在 $I'\ne0$ 处，钟差的平方等于 $-I'''/I'$，在 $I''\ne0$ 的极值点则等于 $-I''''/I''$。若只在 $\Delta$ 的整数倍采样，相差 $2\pi/\Delta$ 的钟差可能给出相同记录。要从复振幅读回绝对时间，还须标定参考臂随频率累积的延迟，仪器相位因子 $e^{i\omega\delta}$ 会把两个推断值同时增加 $\delta$。

<a id="ou-native-two-route-four-frequencies"></a>

**四次频率设置能否代替相位曲线的连续扫描？** 在[相干双路钟](#ou-native-coherent-two-route-clock)的共同参考下取等距角频率 $j\Delta$，记 $A_j=\alpha z_1^j+\beta z_2^j$，其中 $\alpha+\beta=1$、$\alpha\beta\ne0$、$z_\ell=e^{i\Delta\tau_\ell}$。假定两只钟的时间在已知半开区间 $[0,2\pi/\Delta)$ 内。这样求得一个相位根就对应一个时间。

`ARGUED` 令 $H=A_0A_2-A_1^2=\alpha\beta(z_1-z_2)^2$。若 $H\ne0$，由 $A_{j+2}=S A_{j+1}-P A_j$ 在 $j=0,1$ 的两式解得
$$
S=\frac{A_0A_3-A_1A_2}{H},\qquad P=\frac{A_1A_3-A_2^2}{H}.
$$
$z^2-Sz+P$ 的根恢复两钟的无序时间，另由 $A_0,A_1$ 解得每个根的振幅。两相位接近、或任一臂变暗时，分母的模 $4|\alpha\beta|\sin^2[\Delta(\tau_1-\tau_2)/2]$ 变小。若只知 $A_0,A_1,A_2$，即使精确也可能留下连续多解。取 $z_1=e^{i\theta}$、$z_2=-e^{-i\theta}$，$\cos\theta\ne0$，选 $\alpha=-z_2/(z_1-z_2)$、$\beta=z_1/(z_1-z_2)$。前三项恒为 $(1,0,1)$，第四项为 $2i\sin\theta$。例如 $\theta=\pi/6$ 与 $\pi/3$ 对应两组正时间，前三个复读数完全一致。这里允许未知复振幅，且每次探测测得相对于同一标定参考的两个正交分量。

许多三读数实验其实已能区分两臂。设 $m=A_1,n=A_2$ 且 $H\ne0$，给定候选单位根 $z$ 后，配对根必须为 $w=(n-mz)/(m-z)$。记 $c=m-\bar m n$，将 $|w|=1$ 展开即为 $2\Re(\bar c z)=1-|n|^2$。若 $c\ne0$，这条直线与单位圆至多有两个交点，每一组可实现的不同根都须占据两点，故无序对唯一。若 $c=0$，相容数据必有 $|n|=1$，圆上的条件留下连续多解，正如前例。恢复未归一化的振幅还需保留原来的归一化读数。

<a id="ou-native-redshift-relay-sphere"></a>

**可否让直达与直角中继严格等效，同时让各地的钟以不同速率运行？** `MODEL` 取 $c=1$，在一块单位球面上设度量 $g=L(x)^2[-dt^2+R^2 h_{\rm round}]$，其中 $R>0$，$L(x)>0$ 平滑且与 $t$ 无关。静止在 $x$ 处的钟于坐标时段 $dt$ 内积累 $L(x)\,dt$。布置三个静止台站 $A,B,C$，使短大圆弧 $AB,BC$ 在 $B$ 正交，长度非零且均小于四分之一圆周。让一束光从 $A$ 直达 $C$，另一束在 $B$ 由理想中继即时转向。中继保持自己测得的载频。由于零曲线在共形重标度下不变并且光学度量是圆球，直达与折线的坐标传播时间分别为相应球面弧长之和乘以 $R$（弧长以单位球半径计）。

`ARGUED` 任意仿射参数的光线切向 $k$ 满足，若 $\xi=L u$ 是沿观察者四速度 $u$ 的共形基林场，即 $\nabla_{(a}\xi_{b)}=\psi g_{ab}$，则 $g(\xi,k)$ 沿零测地线守恒。观察载频与 $\nu=-g(u,k)$ 成正比，故每段的 $L\nu$ 守恒。静态球面实验中 $\xi=\partial_t$ 是基林场。直达和折线的**频率传递比**分别为
$$
\frac{\nu_C}{\nu_A}=\frac{L(A)}{L(C)},\qquad
\frac{L(A)}{L(B)}\frac{L(B)}{L(C)}=\frac{L(A)}{L(C)} .
$$

取 $L(A)=1,L(B)=2,L(C)=3/2$。两种走法的接收频率都为发射频率的 $2/3$，而在同一坐标时段，$B$ 钟积累的固有时是 $A$ 钟的两倍。两束同时发出时，直达光先到。静止条件使不同接收时刻的频率比也能直接对比。这个例子同时指定了哪种读数随路线拼接、哪两只钟实测不同，以及实验所需的度量和中继规则。[相对论红移势与钟的比对](https://doi.org/10.1103/PhysRevD.95.104037)

<a id="ou-native-nine-null-redshift-probes"></a>

**一个事件上，检验频率传递的端点律需要几个光线方向？** 对[中继红移实验](#ou-native-redshift-relay-sphere)，给定光滑候选场 $\xi=L u$。在一个正交标架中把仿射光线切向归一化为 $k=(1,\mathbf n)$，$|\mathbf n|=1$。局部测量量 $F(\mathbf n)=-d(L\nu)/d\lambda=H(k,k)$，其中 $H_{ab}=\nabla_{(a}\xi_{b)}$，频率单位取 $\nu=-g(u,k)$。对所有方向检验零值，相当于检验该事件上的共形基林方程 $H=\psi g$。

`ARGUED` 在三维空间中，先沿六个坐标轴方向读数。$T_i=[F(e_i)+F(-e_i)]/2=H_{00}+H_{ii}$，$D_i=[F(e_i)-F(-e_i)]/4=H_{0i}$。再取三条体对角方向 $\mathbf n=\mathbf s/\sqrt3$，依次用符号向量 $(+,+,+),(+,-,-),(-,+,-)$。对每个符号向量，令
$$
y(\mathbf s)=\tfrac32\left[F(\mathbf s/\sqrt3)-\tfrac13\sum_iT_i-\tfrac2{\sqrt3}\sum_i s_iD_i\right].
$$
余下三个未知数 $H_{12},H_{13},H_{23}$ 在这三式中的系数行分别是 $(1,1,1),(-1,-1,1),(-1,1,-1)$，行列式非零。九项全为零就迫使 $H_{0i}=H_{ij}=0$（非对角元）、$H_{ii}=-H_{00}$。只读六根轴会漏掉例如 $H_{12}$。四维时空的对称二阶型有十个分量，任意 $\psi g$ 对全部光线的贡献均为零，故要在任意局部初始数据中判定该条件，至少需要九个独立标量读数。在一点任给对称导数，同时保持 $\xi$ 在其邻域类时都是可行的。

每项 $F$ 的绝对读数若至多为 $\epsilon$，则 $|T_i|\le\epsilon$、$|D_i|\le\epsilon/2$、$|y|\le\tfrac32(2+\sqrt3)\epsilon$。由三式相加减，每个空间非对角元的模至多为同一界。这里需要的是在选定事件和频率标定下的沿光线导数。跨区域的端点律还要求在沿途各事件满足相应条件。

<a id="ou-native-delayed-redshift-relay"></a>

**如果中继先用自己的钟等待一段时间，还能读出同一个频率比吗？** 在[光学中继实验](#ou-native-redshift-relay-sphere)中，允许共形因子 $L(t,x)$ 随时间变化。$\partial_t$ 仍为共形基林场，故光传播途中 $L\nu$ 守恒。$B$ 在坐标时刻 $s$ 收到信号，用本地固有时等待 $D$，再以接收时记下的本地频率重发。发射时刻 $f(D)$ 满足 $\int_s^{f(D)}L(t,B)\,dt=D$。发射站 $A$ 和接收站 $C$ 的独立频率标定取在各自实际的事件。将两段的传递比相乘得到
$$
M(D)=\frac{\nu_C(D)}{\nu_A}\frac{L(t_C(D),C)}{L(t_A,A)}
=\frac{L(f(D),B)}{L(s,B)}.
$$

`ARGUED` 若中继改为保持坐标频率 $L\nu$，则 $M(D)=1$。保持记忆中的本地频率时，由 $f'(D)=1/L(f(D),B)$ 可重建用接收时钟速归一化的坐标间隔，
$$
L(s,B)[f(D)-s]=\int_0^D \frac{dy}{M(y)} .
$$
例如取空间均匀的 $L(t)=L_0 e^{H(t-s)}$。此时 $M(D)=1+HD/L_0$，适用于 $1+HD/L_0>0$。从中继到接收站的坐标传播时长 $\ell$ 固定，于是 $L(t_C(D),C)=e^{H\ell}L(f(D),B)$。未校准的 $\nu_C(D)/\nu_A$ 与等待时长无关，即使 $M(D)$ 有明显斜率。要检出这组随时间变化的钟速，接收端的参考应能分别记录在不同接收事件的标定值。

<a id="ou-native-redshift-return-periods"></a>

**直达与正交折线的回波频率相同，能否断定发射站的钟速恒定？** `MODEL` 在[球面光中继](#ou-native-redshift-relay-sphere)中令共形因子随时间变化，各中继仍即时保持本地频率。只在同一台站 $A$ 发射并接收。一次往返的坐标光程为 $D$，发射坐标时刻为 $t$，完整的频率比记录为 $F_D(t)=L(t,A)/L(t+D,A)$。假定实验独立标记 $t$ 并在所有实数时刻给出频率比。只用这些无量纲记录反演连续正钟速 $L(t,A)$。

`ARGUED` 两个候选钟速给出的全部数据相同，恰好要求其对数之差 $w$ 满足 $w(t+D)=w(t)$，对每个所测光程都成立。若这些光程都是 $D_0$ 的整数倍且倍数互素，则整数线性组合表明全部歧义恰是 $D_0$ 周期函数。若其中两个光程的比为无理数，其整数线性组合在实线上稠密，连续性迫使 $w$ 为常数。此时频率比能确定发射站钟速的整个时间变化，仍留一个整体倍数。

令两条正交腿的球面角长均为 $\pi/4$，端点间的直达角长由 $\cos c=1/2$ 得 $c=\pi/3$。从 $A$ 直达到对端再原路返回，或往返均走直角中继，坐标光程分别为 $2\pi R/3,\pi R$。故 $D_0=\pi R/3$，钟速 $1$ 和 $\exp[\epsilon\sin(6t/R)]$ 给出完全相同的两路回波频率。另设一个角距 $\pi/(3\sqrt2)$ 的反射站，往返光程为 $\sqrt2D_0$，精确数据可消除该周期歧义。

若仪器有固定的对数频率误差，则仍有任意接近的记录。取 $w_n(t)=\sin(2\pi n t/D_0)$。前两路完全看不见它，第三路的对数频率变化量至多为 $2\pi\|n\sqrt2\|_{\mathbb Z}$，其中 $\|x\|_{\mathbb Z}$ 为到最近整数的距离。无理数的有理逼近使该界沿某子列趋于零，而 $w_n$ 的振幅始终为一。若要在噪声下恢复钟速，还须限制允许的时间变化尺度。

<a id="ou-native-rh-echo-conditioning"></a>

**用书中已核验的零点纵坐标给钟做频率标定，增加一条光路能改善多少？** `MODEL` 取[三个回波光程](#ou-native-redshift-return-periods)的时间单位使 $D_0=1$。用书中[经典 RH 的输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)标记有限个互不相同的正纵坐标 $\gamma_j$，制备 $\log L(t)=b_0+\Re\sum_j c_j e^{i\gamma_jt}$。这是可调的钟速模型，$c_j$ 由制备决定。令 $z_D=\log F_D$，记 $y_{jD}$ 为 $2z_D(t)e^{-i\gamma_jt}$ 的无限时长平均。不同频率的正交性给出 $y_{jD}=h_{jD}c_j$，其中 $h_{jD}=1-e^{i\gamma_jD}$。常数 $b_0$ 在全部读数中消去。

`ARGUED` 对 $\mathcal D=\{2,3,\sqrt2\}$ 定义 $d_j^2=\sum_{D\in\mathcal D}|h_{jD}|^2$，则
$$
c_j=\frac{\sum_D\overline{h_{jD}}\,y_{jD}}{d_j^2},\qquad
|\delta c_j|\le\frac{\|\delta y_j\|_2}{d_j}.
$$
因 $2$ 与 $\sqrt2$ 的比为无理数，任一正频率都有 $d_j>0$。这里的误差是提取出的复系数误差。有限窗口会混入其他频率，单个频差 $\delta\ne0$ 在长度 $T$ 矩形窗的平均因子绝对值至多 $\min(1,2/(T|\delta|))$。

对所有 $0<\gamma_j<10000$ 的 10142 个表列值，把每个纵坐标扩为半径 $3\cdot10^{-9}$ 的区间，对每项 $4\sin^2(\gamma_jD/2)$ 做区间求和。只用光程 $2,3$ 时，最小 $d_j^2$ 位于第 9808 个纵坐标，介于 $0.0000043029$ 与 $0.0000043031$。加入 $\sqrt2$ 后，最小值转到第 5128 个纵坐标，介于 $0.00211017$ 与 $0.00211018$。故在相同的复系数误差范数下，这个有限目录中最坏的误差放大因子由约 $482$ 降至 $22$ 以下。此界随所选目录而变化。[零点数据及精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="ou-native-echo-proper-label"></a>

**只拿发射站自身的钟给连续回波打时间戳，能恢复什么？** 在[直达与中继回波实验](#ou-native-redshift-return-periods)中，设 $L(t)>0$ 连续，$T(t)=\int_0^t L(r)\,dr$ 为站钟积累的固有时。假定钟在两个方向都可以无限延续，$T$ 把实线映满实线。已知一条光路的坐标往返时长 $D$。每次同时记录本站发射与接收的固有时，得到映射
$$
E_D(s)=T(T^{-1}(s)+D),\qquad E_D'(s)=\frac{L(t+D)}{L(t)},\quad t=T^{-1}(s).
$$
取相位连续且净转发频率比为一的即时中继，接收与发射频率之比是回波映射导数的倒数。固定发射坐标标签测频和用本站固有时登记两次事件，提供的标定不同。

`ARGUED` 若两个候选钟 $T,\widetilde T$ 在同一固有时单位下给出相同的完整回波映射，令 $h=\widetilde T^{-1}\circ T$，则 $h(t+D)=h(t)+D$。两个已知光程之比无理时，$h(t)-t$ 有稠密的周期群，故为常数。再给一个零点 $T(0)=\widetilde T(0)=0$ 即得两钟相等。若所有光程都为 $D_0$ 的整数倍，则 $T(t)=t$ 与 $\widetilde T(t)=t+\epsilon D_0\sin(2\pi t/D_0)/(2\pi)$（$0<|\epsilon|<1$）给出同一组 $E_D(s)=s+D$。即便每次都保留两个完整时间戳，也能漏掉非恒定的局部钟速。

两条光程若尚未标定，可以先从到达先后估计其比值。在同一个源钟标签 $s$ 比较迭代回波，取使 $E_{D_1}^{\,n}(s)\le E_{D_2}^{\,m}(s)<E_{D_1}^{\,n+1}(s)$ 的整数 $n$。严格单调性给出 $n=\lfloor mD_2/D_1\rfloor$。因此 $n/m$ 以小于 $1/m$ 的误差从下方估计该比值。这里假定每次返回后即时重新发射，并能在相同制备下比较这些到达事件。

<a id="ou-native-finite-rh-echo-frame"></a>

**只测有限时长，能否从回波记录稳定恢复零点钟的振荡部分？** 将[三光路钟](#ou-native-rh-echo-conditioning)限于前 100 个正纵坐标，取包含其相反数的 200 个频率 $\omega_i$。写 $f(t)=\log L(t)=b_0+\sum_i x_i e^{i\omega_i t}$，实钟满足 $x_{-\gamma}=\overline{x_\gamma}$。每条记录是 $z_D(t)=f(t)-f(t+D)$。在长度为 $T$ 的时间窗上，三条连续记录的联合误差范数取 $\big(\sum_D T^{-1}\int|\delta z_D(t)|^2dt\big)^{1/2}$。

`ARGUED` 对中心时间窗，指数基的格拉姆矩阵对角元为一，非对角元为 $\sin[(\omega_i-\omega_j)T/2]/[(\omega_i-\omega_j)T/2]$。设 $B=\max_i\sum_{j\ne i}1/|\omega_i-\omega_j|$，则每行非对角绝对值之和至多 $2B/T$。盖尔施戈林界先给单条记录的最小特征值下界，再对三路求和，得到
$$
\sum_D\frac1T\int |z_D(t)|^2dt
\ \ge\ (1-2B/T)\sum_i d_i^2|x_i|^2,\qquad
d_i^2=\sum_{D\in\{2,3,\sqrt2\}}|1-e^{i\omega_iD}|^2 .
$$

由每个表值半径 $3\cdot10^{-9}$ 的区间，把每对中心频差减去 $6\cdot10^{-9}$ 再取倒数，逐行求和得 $B<5.907$。对同一组频率逐项计算正弦平方给出 $\min_i d_i^2>0.00514075$。因此取 $T=80$，联合算子的最小奇异值大于 $0.0661$。最小二乘恢复时，带正负号的系数向量的欧氏误差至多是上述记录误差的 $15.2$ 倍。原先实部记法中的正频振幅为 $c_j=2x_{\gamma_j}$。这里假设三路均在规定的同一时间窗内连续记录，且实际激励限于这些校准频率。[零点数据与精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="ou-native-clock-lipschitz-small-divisors"></a>

**只限制钟速变化的快慢，第三条回波光路的误差会放大多少？** 设[直达与正交中继](#ou-native-redshift-return-periods)的两条可公度光程 $2D_0,3D_0$ 都精确测量。两种相容钟速的对数差 $w$ 因而具有周期 $D_0$。假设 $w$ 的 Lipschitz 常数至多为 $M$，并且第三条光程的对数频率记录彼此相差至多 $\delta$，即 $|w(t+\sqrt2D_0)-w(t)|\le\delta$ 对一切 $t$ 成立。这里 $\delta$ 表示两个候选记录之差。

`ARGUED` 取 $\sqrt2$ 的连分数渐近分数 $p/q$，下一项分母为 $Q$。对 $0\le j<q$，分数 $jp/q$ 模一遍历等距网格，且 $|j\sqrt2-jp/q|<1/Q$。因此每个目标位移都能在周期圆上以误差 $D_0(1/(2q)+1/Q)$ 逼近为 $j\sqrt2D_0$。每走一次第三条光程至多累积 $\delta$ 的读数差，余下距离用 $M$ 控制，得
$$
\sup w-\inf w\ \le\ (q-1)\delta+MD_0\left(\frac1{2q}+\frac1Q\right).
$$
若 $0<\delta<MD_0$，选首次满足 $q\ge\sqrt{MD_0/\delta}$ 的分母。连续分母满足 $q<Q<3q$，上式给出 $(9/2)\sqrt{MD_0\delta}$ 的上界。整体常数仍由独立钟标定决定。

平方根的阶数可以达到。沿这些渐近分母取 $w_q(t)=MD_0\sin(2\pi qt/D_0)/(2\pi q)$，所有这些函数都满足同一快慢限制。第三条光路的记录差至多为 $MD_0/(qQ)\le\delta_q=MD_0/q^2$，前两路的记录精确相同，而 $\sup w_q-\inf w_q=\sqrt{MD_0\delta_q}/\pi$。即便使用无理光程，测量误差、钟速的变化尺度与可辨识幅度仍须一起指定。

<a id="ou-native-finite-echo-blind-window"></a>

**三条光路都连续测量，但发射和接收必须落在同一个时间窗内，还能识别钟速吗？** 令 $D_0=1$，沿用[光程 $2,3,P=\sqrt2$](#ou-native-redshift-return-periods)，在 $I=[0,W]$ 上比较两个候选的对数钟速之差 $w$。完全相同的频率比只要求 $w(t+D)=w(t)$ 在 $t,t+D\in I$ 时成立。窗口边缘会删去一部分拼接比较。

`ARGUED` 若 $W\ge 2+P$，则 $w$ 在 $I$ 上恒定。由光程 $2$ 的比较，$w$ 是其在 $[0,2]$ 上取值的连续二周期延拓在 $I$ 上的限制。对每个 $0\le t\le2$，$t+P$ 也落在窗口内，因此这个延拓同时有周期 $P$。两个周期之比无理，结论随连续性而得。

在较短的窗口 $W=3.02$ 内，可以构造三路回波均完全相同的两个不同光滑钟。令 $r=2-P$，在周长 $P$ 的圆上取 $t_j=28/25+jr\bmod P$，$0\le j\le5$。在 $t_1,\ldots,t_5$ 周围放置五个相同的连续光滑脉冲，支撑半径小于 $0.004$，再以周期 $P$ 延拓其和为 $w$。按顺序，六个中心约为 $1.120,0.292,0.877,0.049,0.635,1.221$。光程 $2$ 的比较只从区间 $[0,1.02]$ 出发。平移 $2$ 在圆上把第 $j$ 个中心送至第 $j+1$ 个，可能破坏脉冲配对的两个出发中心 $t_0,t_5$ 及其支撑邻域都在这个区间外。光程 $3$ 只比较 $[0,0.02]$ 与其平移；后者模 $P$ 落入 $[3-2P,3-2P+0.02]$，前后两个区间都避开所有脉冲。因此 $L=1$ 与 $L=e^w$ 在窗内每一次可做的回波实验中都给出频率比一。在这个窗口内，三种时长都至少有一次允许的比较。决定这个例子的还有哪些比较能在观察窗内连续拼接。

<a id="ou-native-finite-echo-sharp-window"></a>

**把连续钟速确定到一个常数因子，最短需要多长的时间窗？** `ARGUED` 对[三条回波](#ou-native-finite-echo-blind-window)的时长 $P=\sqrt2,2,3$，精确门槛为 $W_*=3\sqrt2-1\approx3.24264$，等号处已经足够。这里读取每个允许发射时刻的精确频率比。再标定一个时刻的绝对钟速，便可确定余下的常数因子。

若对 $0\le t\le L-p$ 都有 $w(t+p)=w(t)$，就称 $p$ 为 $w$ 在 $[0,L]$ 上的局部周期。取列表中最短的周期 $p$，当 $L>2p$ 时把函数限制到 $[0,L-p]$。新列表保留 $p$，将所有较大的 $q$ 换为 $q-p$，因为 $t\le L-q$ 时 $w(t)=w(t+q)=w(t+q-p)$。反过来，较短区间包含完整的 $p$ 周期，用它作周期延拓，同一等式便还原了每项 $q$ 比较。两段之间有正长度的重叠，光滑函数的各阶导数在拼接处也相合。记 $a=5P-7$、$b=3-2P$，逐次缩窗并删去重复周期得到
$$
\begin{array}{c|l}
\text{累计缩短长度}&\text{余下周期}\\
0&P,\ 2,\ 3\\
P&2-P,\ P,\ 3-P\\
2&2-P,\ 2P-2,\ 1\\
4-P&3P-4,\ P-1,\ 2-P\\
2P&3-2P,\ 3P-4,\ 6-4P\\
3&a,\ b
\end{array}
$$
$W>6-2P$ 时五步均有足够的重叠。在 $W=W_*$ 处，最终窗长恰为 $a+b$。以 $a$ 为周期延拓后，$b$ 比较遍及模 $a$ 的每个位置，包括端点。因 $b/a=1+\sqrt2$ 为无理数，迭代该平移所得的点稠密，连续性迫使函数为常数。逐步延拓回原区间仍是常数。对更长的记录，用彼此重叠的 $W_*$ 长度窗口即可覆盖。

当 $6-2P<W<W_*$ 时，末窗长度 $\ell=W-3$ 满足 $b<\ell<a+b$。在周长为 $a$ 的圆上，$b$ 比较只检验位于 $[0,\ell-b]$ 的起点，余下的是开弧 $G$。令 $R$ 为平移 $b$ 的圆旋转，取 $t_0\in G$，记 $R^m t_0$ 为其首次正向返回 $G$ 的位置。无理旋转的稠密性保证它会返回。取一个支撑在 $t_0$ 附近的窄光滑隆起，使原支撑与前 $m$ 个平移支撑两两不交，并使原支撑与最后一个平移支撑都在 $G$ 内。将编号 $1,\ldots,m$ 的平移隆起相加。此和在 $R$ 下只可能于原支撑及最后一个支撑内的起点发生变化，两者都在观测弧外。于是得到一个满足末窗两个周期的非常数光滑对数钟速。逆行五步即可延拓回三条原始回波。对任意更短的正窗长，平移并限制一个这样的例子，使窗口内部含有导数非零的点。取正钟速 $1$ 和 $e^w$，所有可观测的回波读数都相同。[Fine 与 Wilf 关于周期函数唯一性的原论文](https://doi.org/10.1090/S0002-9939-1965-0174934-9)

<a id="ou-native-critical-echo-noise"></a>

**在恰好足以识别钟速的窗口内，噪声能掩盖多大的变化？** `MODEL` 取时间单位 $D_0=1$，在[临界窗](#ou-native-finite-echo-sharp-window) $I=[0,3\sqrt2-1]$ 上，记两个候选的对数钟速之差为 $w$，并设 $\operatorname{Lip}(w)\le M$、$M>0$。对每种时长 $D=2,3,\sqrt2$，只要 $t,t+D\in I$，两候选预测的对数频率比相差都至多为 $\delta$。若两个候选与每项实测值的误差均至多为 $\epsilon$，可取 $\delta=2\epsilon$。记 $\operatorname{osc}_I w=\max_I w-\min_I w$。

`ARGUED` 当 $\delta/M\to0$ 时，符合记录的最大振幅具有 $\sqrt{M\delta}$ 的量级。记 $a=5\sqrt2-7$、$b=3-2\sqrt2$。任取由 $p+q\sqrt2=(1+\sqrt2)^k$、$k\ge1$ 给出的正 Pell 分母 $q$，有显式上界
$$
\operatorname{osc}_I w\le154\delta+59(q-1)\delta+\frac{Ma}{q}.
$$
上文五步缩窗中，派生步长 $h-s$ 的误差至多为 $h$ 与 $s$ 两项误差之和。以 $\delta$ 为单位，各步最短周期的代价依次为 $1,2,2,5,11$，最后 $a,b$ 两项的代价分别为 $16,11$。每次缩窗，落在较短区间以外的点只须后退一次最短步就能进入，五步总代价至多为 $21\delta$。最后的窗长为 $a+b<4a$，再后退至多三次 $a$ 即可进入 $[0,a)$，累计代价至多为 $69\delta$。从该区间出发，按模 $a$ 平移 $b$ 一次，可以先前进 $b$，再后退至多三次 $a$，故代价至多为 $59\delta$。所有比较的两端始终在观测窗内。

因 $b/a=1+\sqrt2$，从圆上任一点出发，前 $q$ 个迭代点总能以至多 $a/q$ 的圆周距离接近任意目标。事实上 $p,q$ 互素，且 $|\sqrt2-p/q|<1/(2q^2)$，故与等距有理网格相比，迭代点偏移至多 $a/(2q)$，最近的网格点与目标已经相距至多 $a/(2q)$。最后用斜率比较，含可能从 $a$ 跨到 $0$ 的接缝误差，所需代价至多为 $Ma/q+16\delta$。计入两端的折回代价即得上界。相邻 Pell 分母之比小于三，因此小噪声时可取与 $\sqrt{Ma/\delta}$ 同阶的 $q$。

反过来，对 $0<\delta\le M$ 取首个满足 $q\ge\sqrt{M/\delta}$ 的 Pell 分母，此时 $q\le3\sqrt{M/\delta}$。光滑对数钟差 $w(t)=M\sin(2\pi qt)/(2\pi q)$ 的斜率绝对值至多为 $M$，对时长 $2,3$ 有精确周期，而时长 $\sqrt2$ 的误差至多为 $(M/q)|q\sqrt2-p|\le\delta$。它在 $I$ 上的振幅为 $M/(\pi q)\ge\sqrt{M\delta}/(3\pi)$。若容许斜率无统一上界，取同一列分母的 $\sin(2\pi qt)$，振幅恒为二而各回波差异趋于零。对应的正钟速为 $1$ 与 $e^w$。

<a id="ou-native-all-noisy-echo-metric"></a>

**三条光路都有误差时，一个给定时间间隔内最多能隐藏多大的钟速变化？** 在[回波频率实验](#ou-native-redshift-return-periods)中，设 $w(t)$ 是两个候选钟速的对数之差，Lipschitz 常数至多为 $M$。三条往返光路的时长为 $D=(2,3,\sqrt2)D_0$，$D_0>0$。假定每个发射时刻都有观测，两种模型在第 $j$ 条光路预测的对数频率比相差至多 $\delta_j>0$。所求的是 $|w(t+x)-w(t)|$，整体钟速标定不影响它。

`ARGUED` 对任意间隔 $x$，精确上确界为
$$
d(x)=\inf_{k\in\mathbb Z^3}
 \bigg(M|x-k\cdot D|+\sum_{j=1}^3 |k_j|\delta_j\bigg).
$$
每沿一条已测光路向前或向后作一次比较，至多增加该路的误差限。以 Lipschitz 界补足剩余间隔就得到上界。反过来，$d$ 是偶函数、次可加函数且满足 $d(0)=0$、$d(x)\le M|x|$、$d(D_j)\le\delta_j$，故 $w(t)=d(t)$ 本身就满足全部比较，并在 $t=0$ 取到界。若要求钟速光滑，将 $d$ 与紧支光滑概率密度卷积，再减去其零点值。三项误差界和斜率界均保留，可任意逼近该差值。若每个实测值的误差为 $\epsilon_j$，比较两个相容候选时可用 $\delta_j=2\epsilon_j$。

令 $a=\min(M,\min_j\delta_j/D_j)$。函数 $w(t)=at$ 说明 $d(x)\ge a|x|$。若某条光路以 $\delta_m/D_m=a$ 达到此值，重复使用这条光路至距离 $|x|$ 的整数步，再用斜率界补余，得 $d(x)\le a|x|+(M-a)D_m$。若 $a=M$，则 $d(x)=M|x|$。例如取 $D_0=M=1$、各路 $\delta_j=0.01$。在 $x=1$ 时，组合 $3-2$ 的误差为 $0.02$，比它更低的代价只能至多用一次光路，而任何单路或零次都达不到，故 $d(1)=0.02$。在 $x=3n$、$n$ 为非负整数时，精确值为 $0.01n$。不同观察时长因而具有不同的最坏可辨识幅度。

<a id="ou-native-echo-landau-prime-clock"></a>

**改变钟的标度，素数幂能否在三路回波中留下可计算的读数？** 在[三路谱钟](#ou-native-rh-echo-conditioning)中固定一个标度 $u=D_0>0$，取 $D\in\{2u,3u,\sqrt2 u\}$。给频率 $\gamma$ 一个单位复振幅，三路响应的能量和为 $H(\gamma)=\sum_D|1-e^{i\gamma D}|^2$。按重数对 $0<\gamma\le T$ 的正纵坐标取平均，记为 $\overline H(T)$。

`ARGUED` 由本书引用的[冻结的经典 RH 定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)，$X^\rho=\sqrt X e^{i\gamma\log X}$。对每个固定 $X=e^D>1$ 应用朗道公式，主项为 $-T\Lambda(X)/(2\pi)$。其中 $X=p^a$、$p$ 为素数、$a$ 为正整数时 $\Lambda(X)=\log p$，其余取零。将 $|1-e^{i\gamma D}|^2=2-2\cos(\gamma D)$ 代入读数即得
$$
\overline H(T)=6+\frac{T}{\pi N(T)}\sum_D e^{-D/2}\Lambda(e^D)
 +O_u\!\left(\frac{\log T}{N(T)}\right).
$$
每个固定标度的极限平均值都是六。首项修正取决于光程的指数是否击中素数幂。[朗道公式及零点的固定频率和](https://arxiv.org/abs/math/0405459)

取 $u=\log 2$ 时，前两路分别击中 $4,8$，第三路的 $2^{\sqrt2}$ 为超越数。因 $N(T)\sim T\log T/(2\pi)$，此时 $\log T\,(\overline H(T)-6)\to(1+1/\sqrt2)\log2$。改取 $u=(\log4)/\sqrt2$，则只有第三路击中 $4$，同一极限为 $\log2$。若 $u=1$，三路的时长均为非零代数数，其指数均为超越数，极限为零。

`CERT` 用高度 $10000$ 以下的 10142 个表列纵坐标，以 $3\cdot10^{-9}$ 为各值的误差半径，逐项区间求和，以上三个标度的计算平均值分别在 $(6.1847188,6.1847189)$、$(6.1040177,6.1040178)$、$(5.9998690,5.9998692)$。这里测量的是平均响应能量；单个频率的恢复精度还取决于该频率自己的 $H(\gamma)$。[零点表与精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="ou-native-echo-prime-detuning"></a>

**钟的标度偏离素数幂共振时，读数如何从峰值变到谷值？** 在[三路素数幂读数](#ou-native-echo-landau-prime-clock)中固定中心标度 $u_*>0$。零点只取至高度 $T$，令实际标度为 $u_T=u_*+v/T>0$。各路倍数为 $c=2,3,\sqrt2$。对每路固定 $X_c=e^{cu_*}$，以 $S_c(t)$ 表示该路在中心标度的复相位之和。朗道公式给出 $S_c(t)=a_ct+O_{u_*}(\log(2+t))$，其中 $a_c=-\Lambda(X_c)/(2\pi\sqrt{X_c})$。

`ARGUED` 偏离中心时，在 $\int_0^T dS_c(t)$ 中插入 $e^{icvt/T}$。常密度主项的实部为 $a_c T\operatorname{sinc}(cv)$，其中 $\operatorname{sinc}(z)=\sin(z)/z$、$\operatorname{sinc}(0)=1$。对余项分部积分，端点和积分的总误差为 $O_{u_*}((1+|v|)\log T)$。因此固定 $v$ 时，
$$
\lim_{T\to\infty}\log T\,\big(\overline H(T;u_T)-6\big)
=2\sum_{c\in\{2,3,\sqrt2\}}\frac{\Lambda(X_c)}{\sqrt{X_c}}\operatorname{sinc}(cv).
$$
取 $u_*=\log2$。在 $v=0$ 的中心，这个系数为 $(1+1/\sqrt2)\log2$。移动 $v=\pi/2$，$4$ 的贡献恰为零，$8$ 的贡献使系数变为 $-2\log2/(3\pi\sqrt2)$。取 $v=\pi$ 则两项都消失。这个零值指首项修正。

`CERT` 用 $T=10000$ 下的 10142 个表列高度及半径 $3\cdot10^{-9}$ 的区间计算，这三个位置的平均能量依次为 $6.184719$、$5.983019$、$5.999444$（四舍五入到六位小数）。同一批零点可以分辨宽度为 $1/T$ 量级的失谐及其响应符号。

<a id="ou-native-echo-haar-tail"></a>

**把零点钟的频率目录不断扩大，第三条光路还能给出统一的恢复精度吗？** 沿用[回波谱钟](#ou-native-rh-echo-conditioning)，以 $D_0=1$ 为单位。对每个正纵坐标 $\gamma$，记 $\theta=\gamma\bmod 2\pi$、$\phi=\sqrt2\gamma\bmod2\pi$。两路和三路测定该频率振幅的误差放大倍数分别为 $A_2=H_2^{-1/2}$、$A_3=H_3^{-1/2}$，其中
$$
H_2=4\sin^2\theta+4\sin^2(3\theta/2),\qquad H_3=H_2+4\sin^2(\phi/2).
$$

`ARGUED` 按重数等权计数 $0<\gamma\le T$ 的零点。对每个非零整数对 $(m,n)$，$\lambda=m+n\sqrt2\ne0$。由本书引用的[冻结的经典 RH 定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)，再对固定的 $X=e^{|\lambda|}$ 应用朗道公式，得到 $\sum_{0<\gamma\le T}e^{i\lambda\gamma}=O_\lambda(T)$，除以 $N(T)\sim T\log T/(2\pi)$ 后趋于零。由魏尔判据，$(\theta,\phi)$ 在二维环面上对归一化面积等分布。因此固定阈值的极限比例可用环面面积计算。[零点纵坐标的同步分布](https://arxiv.org/abs/1511.06814)

$H_2$ 只在 $\theta=0$ 消失，其局部展开为 $13\theta^2+O(\theta^4)$。$H_3$ 只在 $(0,0)$ 消失，局部主项为 $13\theta^2+\phi^2$。阈值 $A_j>K$ 在圆上截出小区间，在环面上截出近似椭圆，边界面积为零。先让 $T$ 趋于无穷，再令 $K$ 增大，得到
$$
\Pr(A_2>K)\sim\frac1{\pi\sqrt{13}\,K},\qquad
\Pr(A_3>K)\sim\frac1{4\pi\sqrt{13}\,K^2}.
$$
每个固定的大阈值都仍有正比例的零点越过。加上第三路会把高放大的尾部从反比降到平方反比。对极限均匀分布积分，$A_2$ 的一阶矩发散，$A_3$ 的一阶矩有限、二阶矩发散。将此积分与高度截断的**无界**经验矩交换次序，还须另行控制零点落在原点极近处的贡献。

<a id="ou-native-echo-triangular-prime-smoothing"></a>

**把高度截断平滑后，素数幂回波的谷值还在吗？** 保持[失谐实验](#ou-native-echo-prime-detuning)的三条光路、零点及标度 $u_T=u_*+v/T$。给 $0<\gamma\le T$ 的每个零点加上三角权重 $1-\gamma/T$，按权重和 $W_T$ 归一化，将所得平均能量记为 $\overline H_{\triangle}$。由 $W_T=T^{-1}\int_0^T N(t)\,dt$ 可得 $W_T\sim T\log T/(4\pi)$。

`ARGUED` 对中心频率和用分部积分，这次插入的权函数是 $(1-t/T)e^{icvt/T}$。朗道主项的实部用到
$$
\int_0^T(1-t/T)\cos(cvt/T)\,dt
=\frac{T}{2}\operatorname{sinc}^2(cv/2).
$$
固定 $v$ 时，对数余项的积分仍为 $O_{u_*,v}(\log T)$。归一化后，
$$
\lim_{T\to\infty}\log T\,(\overline H_{\triangle}-6)
=2\sum_{c\in\{2,3,\sqrt2\}}\frac{\Lambda(e^{cu_*})}{e^{cu_*/2}}\operatorname{sinc}^2(cv/2).
$$
取 $u_*=\log2$、$v=\pi/2$，右端为 $(4+8/(9\sqrt2))\log2/\pi^2>0$，而等权读数在同一位置的首项修正为负。三角权下，对 $4,8$ 的贡献在 $|v|=2\pi$ 首次同时消失。

`NUM` 在 $T=10000$ 的同一批 10142 个表列纵坐标上，$v=0,\pi/2,2\pi$ 时加权能量分别为 $6.200107,6.053992,5.998648$（六位小数）。最后一个数也说明，非负的渐近主项不能逐点约束有限高度的能量。平滑在此是对已记录零点重设权重，三条光路与端点始终相同。

<a id="ou-native-right-bend-redshift-potential"></a>

**一条直达弧与两条正交弧的读数恰好相乘，能由此推出各地的钟速吗？** 在单位球面的小凸区域，把短弧的因子记为 $C(A,B)=\cos d(A,B)>0$。在 $B$ 转直角的球面三角形给出 $C(A,C)=C(A,B)C(B,C)$。然而 $C(A,B)C(B,A)=\cos^2d(A,B)<1$ 对不同端点成立。若因子可写成区域钟速之比 $L(A)/L(B)$，任何去回路径的乘积必为一。这个相同的正交读数可以作为 $-K\log C$ 的加性钟时，不能单凭它确定[区域间的频率比](#ou-native-redshift-relay-sphere)。

`MODEL` 改为标定一个可逆的**有向**读数。设空间区域上有一阶连续微分形式 $\alpha$，规定沿路径 $c$ 的传递因子为 $\exp(\int_c\alpha)$。反向自动取倒数，每个三角形只需测一个绕向。在平面上，$\alpha=kx\,dy$ 精确满足这项反向关系，而一个两条直角边长均为 $h$ 的正向坐标直角三角形给出闭路因子 $e^{kh^2/2}$。取顶点 $B$ 的一对正交单位切向 $e,f$，沿各自的短测地线走 $h$ 至 $A,C$，用另一条短测地线连接外端点。给闭合边界取与 $(e,f)$ 一致的朝向。斯托克斯公式给出
$$
\log R_{\partial\triangle}=\oint_{\partial\triangle}\alpha
=\tfrac12h^2(d\alpha)_B(e,f)+o(h^2).
$$
`ARGUED` 若每处每个正交方向上的折线与直达的对数传递差均为 $o(h^2)$，则二形式 $d\alpha$ 的所有分量为零。在单连通区域内 $\alpha=df$，取 $L=e^{-f}$，每条路线都给出 $L(A)/L(C)$，并可用一处标定确定整体倍数。对只有局部比较的圆柱空间，令角坐标为 $\theta\bmod2\pi$、$\alpha=k\,d\theta$（$k\ne0$）。所有小直角三角形都给一，但绕柱一圈的因子为 $e^{2\pi k}$。因此把局部等价推广到整个空间，还需测量绕非收缩环路的传递。此推论以有向积分的校准规则为前提；具体物理钟的固有时仍由它的世界线给出。

<a id="ou-native-right-bend-rate-stability"></a>

**极小直角只能近似闭合时，区域钟速势还有多大的解释力？** 沿用[有向传递的一形式](#ou-native-right-bend-redshift-potential)，取半径 $r$、中心为原点的欧氏切空间球。假设每点每对正交单位方向的极小直角拼接，都满足 $|\lim_{h\to0}2h^{-2}\log R_{\partial\triangle}|\le B$。这表示二形式 $d\alpha$ 在每个有向单位面积元上的绝对值至多为 $B$。以从球心 $0$ 出发的径向读数定义 $F(x)=\int_0^1\alpha_{tx}(x)\,dt$。取 $L=e^{-F}$，从 $A$ 到 $C$ 的端点模型预测频率比为 $L(A)/L(C)=e^{F(C)-F(A)}$。

`ARGUED` 对方向 $v$ 微分 $F$，并对 $t\,\alpha_{tx}(v)$ 做分部积分，得
$$
(\alpha-dF)_x(v)=\int_0^1 t\,(d\alpha)_{tx}(x,v)\,dt .
$$
因此对球内每条分段光滑路径 $c$，其对数传递与端点势差之间的误差至多为 $\tfrac12 B\int |c\wedge dc|$，径向路径的误差恰为零。单位切向上的最大误差至多 $Br/2$。二维圆盘上的 $\alpha=B(x\,dy-y\,dx)/2$ 表明即使另选势函数，统一界也不能改小。沿半径 $\rho<r$ 的圆积分，任意梯度积分均为零，而 $\oint\alpha=B\pi\rho^2$。除以周长再让 $\rho\uparrow r$，给出同一最坏下界 $Br/2$。这里控制的是既定模型下无穷小比较的面积归一化误差；有限仪器读数要推断这个界，还须给出尺度误差的控制。

<a id="ou-native-right-bend-finite-resolution"></a>

**测量一条有限直角闭路，怎样估计顶点处的传递误差？** 在[径向势的误差估计](#ou-native-right-bend-rate-stability)的欧氏坐标平面中，以原点为直角顶点，做两直角边均长 $h$ 的三角形。记 $K(x)=(d\alpha)_x(e_1,e_2)$。设 $K$ 的 Lipschitz 常数至多为 $H$，实测对数环路因子为 $z=\int_{\triangle}K\,dA+\eta$，$|\eta|\le\epsilon$。于是 $2z/h^2$ 估计 $K(0)$。

`ARGUED` 单条闭路读数的最坏绝对误差恰有上确界
$$
\frac{2\epsilon}{h^2}+C Hh,\qquad
C=\frac{1+\log(1+\sqrt2)/\sqrt2}{3}.
$$
第一项来自面积归一化。第二项是 $H$ 乘以三角形上到顶点的平均距离。用极坐标积分得该距离为 $(2h/3)\int_0^{\pi/2}(\cos\theta+\sin\theta)^{-3}d\theta=Ch$。给定同一数据 $z$，令 $K_\pm(x)=2z/h^2\pm[2\epsilon/h^2+H(Ch-|x|)]$，分别选噪声 $\mp\epsilon$。二者都给出指定的 $z$，顶点值关于估计量对称且达到界。若要求 $K$ 光滑，用光滑近似替换 $|x|$ 并减去其面积平均，即可使顶点值任意逼近两端。这也证明任意只用这一标量读数的估计方法都不能改善统一误差界。

若 $H,\epsilon>0$ 且容许相应尺度，误差最小时的边长为 $h_*=[4\epsilon/(CH)]^{1/3}$。进一步缩小直角会增大噪声项。在一个顶点上测得的这个分量，只有在别的位置和正交平面也独立得到约束后，方可用于整个区域的钟速势误差估计。

<a id="ou-native-regional-congruence-clock"></a>

**选定一群携钟观察者后，怎样判断光频传递能否只由端点钟速决定？** `MODEL` 在四维洛伦兹时空取 $c=1$，度量符号为 $(-,+,+,+)$。设 $u$ 是观察者的光滑未来单位四速度场。记 $u^\flat=g(u,\cdot)$，$h=g+u^\flat\otimes u^\flat$ 是空间投影度量。令 $a_b=u^c\nabla_c u_b$ 为加速度，$\Theta=\nabla_c u^c$ 为膨胀率，$\sigma$ 为速度梯度在观察者空间投影后的对称无迹部分（剪切）。考虑[光频守恒实验](#ou-native-redshift-relay-sphere)所需的正钟速场 $L$，即沿每条仿射零测地线保持 $L\nu$ 恒定。

`ARGUED` 若 $\xi=L u$，该守恒律对每条局部光线成立，等价于 $\nabla_{(a}\xi_{b)}=\psi g_{ab}$。因为一个对称型若在所有零方向上为零，便是度量的倍数。对方程作空间投影，其无迹部分给出 $\sigma=0$，取迹得 $\psi=L\Theta/3$。沿 $u,u$ 收缩得到 $u(L)=\psi$，沿 $u$ 和空间向量收缩得到 $\nabla_{\perp}\log L=a$。合起来，在单连通区域上存在这样的 $L$ 恰好要求
$$
\sigma=0,\qquad db=0,\qquad b=a-\frac{\Theta}{3}u^\flat .
$$
条件满足时取 $d\log L=b$，由一处钟速标定固定常数。反向将这两项代回共形基林方程的三个投影即得守恒律。[红移势与观察者场](https://doi.org/10.1103/PhysRevD.95.104037)

在平直时空中，选匀角速率 $\Omega$ 刚性转动的观察者，范围取 $|\Omega|r<1$。这组观察者有旋转，剪切和膨胀均为零，而 $a=d\log\sqrt{1-\Omega^2r^2}$，故可取 $L(r)=\sqrt{1-\Omega^2r^2}$。换作度量 $-dt^2+e^{2Ht}dx^2+e^{-2Ht}dy^2+dz^2$ 中的共动观察者，$H\ne0$，其加速度和膨胀都是零，但沿两轴的剪切相反。沿 $x,y$ 轴传播的光从 $t_e$ 到 $t_r$ 分别给出频率比 $e^{-H(t_r-t_e)}$ 与 $e^{H(t_r-t_e)}$。仅看体积膨胀会漏掉这项方向差异。两个例子使用各自指定的度量和观察者。

<a id="ou-native-two-axial-echo-shear"></a>

**能用一只源钟检验不同空间方向的伸缩吗？** `MODEL` 取共动观测者的固有时 $t$，度量为 $-dt^2+\sum_i a_i(t)^2(dx^i)^2$，$a_i>0$ 光滑。为每根坐标轴定义光学时间 $T_i(t)=\int_0^t ds/a_i(s)$，并假定 $T_i$ 将实线映满实线。沿第 $i$ 根轴发送光脉冲，在已知共动坐标距离 $r$ 处即时反射。零曲线满足 $|dx^i|=dt/a_i(t)$，故源钟的重逢时刻及相位保持的回波频率比为
$$
E_{i,r}(t)=T_i^{-1}(T_i(t)+2r),\qquad
\frac{\nu_{\rm ret}}{\nu_{\rm emit}}=\frac1{E_{i,r}'(t)}
=\frac{a_i(t)}{a_i(E_{i,r}(t))}.
$$

`ARGUED` 在某根轴上设置两个共动反射距离 $r_1,r_2$，比值无理，并在选定的源钟单位下精确测得所有出发时刻的两个完整回波映射。若另一个尺度函数给出相同映射，则 $h=\widetilde T_i\circ T_i^{-1}$ 满足 $h(s+2r_j)=h(s)+2r_j$。由[回波平移的稠密性论证](#ou-native-echo-proper-label)，$h(s)-s$ 为常数，取共同零点即得 $T_i=\widetilde T_i$。于是每根轴分别恢复 $a_i=1/T_i'$；三轴齐测后可比较 $a_i'/a_i$，其相对平均值的偏差就是[共动钟群的剪切](#ou-native-regional-congruence-clock)。零剪切允许三轴尺度因子之比为正常数。绝对值的恢复使用了各轴镜面坐标的标定。

只有可公度的反射距离时会漏掉非零剪切。例如设各轴的 $2r_j$ 均为 $P>0$ 的整数倍，令 $T_x(t)=t+\epsilon\sin(2\pi t/P)$、$0<|\epsilon|<P/(2\pi)$，并取 $a_x=1/T_x'$、$a_y=a_z=1$。三根轴上的所有实测回波映射均为 $t\mapsto t+2r_j$，频率比都为一。然而 $a_x'/a_x$ 在一般时刻非零，与其余两轴不同。这个反例固定了镜面的共动坐标标定和源钟单位。

<a id="ou-native-prime-clock-scan-inverse"></a>

**只看总能量，怎样知道素数幂修正来自哪条光路？** 在[失谐读数](#ou-native-echo-prime-detuning)中，固定中心标度 $u$ 并用等权高度截断。令 $P(v)$ 为取高度极限后的首项系数，写 $b_c=2\Lambda(e^{cu})e^{-cu/2}$。于是 $P(v)=\sum_{c\in\{2,3,\sqrt2\}} b_c\operatorname{sinc}(cv)$。

`ARGUED` 只需三个标定设置即可逐项恢复系数。在 $v=\pi$ 处，前两路的核同时为零；在 $v=\pi/2$ 处，两条整数倍光路中仅 $c=3$ 的核非零。扣除无理倍光路后，计算
$$
b_{\sqrt2}=\frac{P(\pi)}{\operatorname{sinc}(\sqrt2\pi)},\qquad
b_3=-\frac{3\pi}{2}\left[P(\pi/2)-b_{\sqrt2}\operatorname{sinc}(\pi/\sqrt2)\right],
\qquad b_2=P(0)-b_3-b_{\sqrt2}.
$$
分母非零，因为 $\sqrt2$ 是无理数。每个 $P$ 的绝对误差若至多为 $\epsilon$，记 $e=\epsilon/|\operatorname{sinc}(\sqrt2\pi)|$，则 $b_{\sqrt2}$ 的误差至多为 $e$，$b_3$ 的误差至多为 $f=(3\pi/2)(\epsilon+|\operatorname{sinc}(\pi/\sqrt2)|e)$，$b_2$ 的误差至多为 $\epsilon+e+f$。应用于有限高度读数时，高度截断产生的系统误差也计入 $\epsilon$。

非零系数的组合也有限制。若 $X^2=p^a$，则 $X^3=p^{3a/2}$ 是素数幂当且仅当 $a$ 为偶数；若 $X^3=p^a$，类似地要求 $3\mid a$ 才能使 $X^2$ 为素数幂，其中 $X=e^u>1$。只要这两路中有一路共振，$X$ 为代数数，格尔丰德–施奈德定理使 $X^{\sqrt2}$ 为超越数。因此光路的共振集合恰有五种可能。取 $u=1,(\log2)/2,(\log2)/3,\log2,(\log2)/\sqrt2$，依次得到空集、仅 $2$、仅 $3$、$2$ 与 $3$、仅 $\sqrt2$。

<a id="ou-native-prime-clock-label"></a>

**一条回波的系数能辨认哪一个素数幂？** `ARGUED` 在[三处失谐读数](#ou-native-prime-clock-scan-inverse)中选定一条时长为 $c$ 的光路。高度极限给出的正系数为 $B(n)=2\log p/\sqrt n$，其中 $n=p^a=e^{cu}$，$a$ 为正整数。即使中心尺度 $u$ 未知，这个数也唯一确定 $n$。若 $B(p^a)=B(q^d)$，则 $\log p/\log q=\sqrt{p^a/q^d}$ 是代数数。若该比值为无理数，由格尔丰德–施奈德定理，$q^{\log p/\log q}$ 应为超越数，可它等于 $p$。故比值为有理数，整数唯一分解给出 $p=q$，原式再给出 $a=d$。从而 $u=(\log n)/c$。

带误差的读数可以返回候选集合。若已知系数区间下端 $\ell>0$，只须枚举到某个 $N>e^2$，使 $2\log N/\sqrt N<\ell$，因为这个上界此后递减。只剩一个候选时就辨出了素数幂。所有标签共用的正误差容限不存在，因为 $B(2^a)\to0$。

`CERT` 只看一条光路的系数，$n=8$ 最近的竞争者是素数 $719$。两系数相距约 $0.00049659700189046$。对任意方向的绝对误差，判别 $8$ 与所有其他标签的尖锐半径是间距的一半，约 $0.00024829850094523$。小于该值时最近系数判别能保证正确，恰等于该值时两者的中点可由任一标签产生。在 $1024$ 以上，上界已小于 $0.434$，而 $B(8)>0.490$。在 $2$ 至 $1024$ 枚举 $198$ 个素数幂并另查零系数，除 $8,719$ 外的系数都与 $B(8)$ 相距超过 $0.0013895$。可用有理区间复算：写 $p=2^k x$，$1\le x<2$，令 $z=(x-1)/(x+1)$。取 $\log x=2\sum_{j\ge0}z^{2j+1}/(2j+1)$ 的前 $18$ 项，余项至多 $2z^{37}/(37(1-z^2))$，$\log2$ 同法计算。将 $10^{20}\sqrt n$ 夹在相邻整数之间即可得到上述间距。实际在有限高度读数时，总误差还须计入截断偏差；同时利用其他光路的系数会改变候选集合。

<a id="ou-native-joint-prime-clock"></a>

**在同一次观测中加入第二条光路，能容许多大的系数误差？** `ARGUED` 在[单路辨认](#ou-native-prime-clock-label)的例子中取 $X=e^u=2$，按 $2,3,\sqrt2$ 排列的理想系数为 $V(2)=(\log2,\log2/\sqrt2,0)$。设每个系数的绝对误差至多 $\eta$，允许在各自区间独立取值。若两条整数光路都显出正系数，则 $X^2$ 与 $X^3$ 是素数幂。由 $(X^2)^3=(X^3)^2$ 与唯一分解知 $X=m=p^k$ 为整数素数幂，此时
$$
b_2=\frac{2\log p}{m},\qquad b_3=\frac{2\log p}{m^{3/2}},\qquad u=2\log(b_2/b_3).
$$
由格尔丰德–施奈德定理，$m^{\sqrt2}$ 为超越数，第三个系数为零。上述比值直接消去了 $\log p$。

所有其他中心尺度中，在最大坐标差下最接近 $V(2)$ 的是 $X=3$。缺少任一整数光路的正系数，至少损失 $\log2/\sqrt2$。两路均有信号且 $m\ge4$ 时，$b_3\le 2\log m/m^{3/2}\le\log4/4$，因为上界在此区间递减。只剩 $m=3$，两坐标差的绝对值约为 $0.0392610$ 与 $0.0672730$。因此识别 $X=2$ 的尖锐误差半径是
$$
\eta_*=\frac12\left(\frac{\log2}{\sqrt2}-\frac{2\log3}{3\sqrt3}\right)\simeq0.0336365 .
$$
$\eta<\eta_*$ 时两组相容区间互不相交；等号时 $V(2)$ 与 $V(3)$ 的中点就是同一份相容记录。这是本例仅用 $b_3$ 时容限的约 $135.47$ 倍。对于实际的三处失谐读数，应先把原始测量及有限高度误差传播到系数上；这里的尖锐性针对传播后允许独立变化的系数区间。

<a id="ou-native-finite-height-prime-alias"></a>

**有限高度的零点表能把中心尺度恰为 $\log2$ 与极近的尺度区分开吗？** `ARGUED` 只读[失谐扫描](#ou-native-echo-prime-detuning)中的两个设定 $v=0,\pi/2$。用 $X=e^u$ 标记中心，记 $P_X$ 为高度极限的两个读数所成的向量，$s=2/(3\pi)$。尺度 $X=2$ 的读数为 $(A+B,-sB)$，其中 $A=\log2,\ B=\log2/\sqrt2$。在这些**极限**向量中，最接近 $P_2$ 的其他向量是 $P_3$。若只有时长倍数 $2$ 或 $\sqrt2$ 的光路有信号，或全无信号，则第二读数非负。若只有倍数 $3$ 的光路有信号，两读数为 $(t,-st)$。要将第一坐标差压到 $0.03$ 以内，必须 $t>1.15$，第二坐标差便超过 $0.13$。若[两条整数光路都有信号](#ou-native-joint-prime-clock)，$X=m$ 为整数素数幂。对 $m\ge4$，第一读数至多为 $2(\log m)(1+m^{-1/2})/m\le3\log4/4$。余下的 $m=3$ 与目标在两坐标上分别相距约 $0.0280120,0.0142758$。故在这两个原始读数各自可有同样大小绝对误差的模型中，精确的判别半径为第一坐标差的一半，约 $0.0140060$。在半径处两向量的中点可由任一方给出。

`CERT` 有限表格使用 $R_T(X,v)=(2\pi N(T)/T)(\overline H(T;\log X+v/T)-6)$。取 $T=10000$，按[零点表的精度](#ou-native-echo-landau-prime-clock)对 $10142$ 个正纵坐标求区间和。在 $v=0,\pi/2$，$X=2$ 给出 $1.17710,-0.10821$，$X=2+10^{-8}$ 给出 $1.17710,-0.10823$（各取五位小数）。两组读数与 $P_2$ 的最大坐标差都小于 $0.00618$。

第二个尺度为何也会落入判别半径？对每个整数 $T\ge2$，有理非整数 $X_T=2+T^{-2}$ 的平方与立方均为非整数，$X_T^{\sqrt2}$ 为超越数。因此将这个中心固定后再取高度极限，其两个读数都为零。但在高度恰为 $T$ 时，由 $|\cos x-\cos y|\le|x-y|$ 及 $\gamma\le T$，
$$
|R_T(X_T,v)-R_T(2,v)|
\le 4\pi N(T)(5+\sqrt2)\log(X_T/2)
\le 2\pi(5+\sqrt2)N(T)/T^2 \longrightarrow 0 .
$$
估计对同一失谐设定 $v$ 一致成立。随着表格增高，始终可以另选一个没有素数幂共振的中心，给出与共振中心越来越近的有限读数。要把极限向量间的判别半径用于有限高度，须有覆盖候选中心的误差界。

<a id="ou-native-two-flank-clock"></a>

**零点表已经把中心定位在一个共振峰附近，怎样辨认偏向哪一侧？** `MODEL` 以[有限高度的双点读数](#ou-native-finite-height-prime-alias)为实验，假定中心的对数尺度位于 $\log2+w/T$，$|w|\le\pi/12$，并且峰的振幅已知。令 $A=\log2,\ B=\log2/\sqrt2$。固定中心 $\log2$ 的显式公式给出局部极限响应 $F(x)=A\operatorname{sinc}(2x)+B\operatorname{sinc}(3x)$。按 $2\pi N(T)/T$ 归一化后，在任一固定有界失谐区间上，读数与 $F$ 的差为 $O(\log T/T)$。这个估计来自对固定中心的零点和作分部求和。

`ARGUED` 峰顶读数 $F(w)$ 关于偏移量是偶函数。取 $K=(4A+9B)/3$、$\kappa=2\sqrt2/(3\pi)$。在 $0\le x\le\pi/4$ 上，
$$
\kappa K x\le -F'(x)\le Kx .
$$
事实上，$\operatorname{sinc}(cx)=\int_0^1\cos(cxt)\,dt$，对 $0\le cxt\le3\pi/4$ 有 $\kappa\le\operatorname{sinc}(cxt)\le1$。微分并积分 $t^2$ 即得两端。因此从峰顶向左右移动 $|w|$ 造成的读数下降在 $\kappa K w^2/2$ 与 $K w^2/2$ 之间。

再在峰两侧各读一次，设 $h=\pi/6$。保留有符号差 $D(w)=F(h+w)-F(h-w)$，则 $D(0)=0$，且 $2\kappa Kh\le-D'(w)\le2Kh$。这里 $h\pm w$ 始终在 $[\pi/12,\pi/4]$，两个斜率同号。若每个读数总误差至多 $\epsilon$，将实测差截入 $D$ 的值域再求逆，得到 $|\widehat w-w|\le\epsilon/(\kappa Kh)$。换算到对数尺度，误差再除以 $T$。实验从单点的二次响应变为可辨方向的一阶响应。使用有限零点表时，误差预算须包含该峰的有限高度偏差。

<a id="ou-native-certified-finite-flanks"></a>

**实际有限零点表的双侧读数能否直接反推偏移量？** `ARGUED` 对[共振峰两侧](#ou-native-two-flank-clock)的实验，固定 $T=10000$，使用 $0<\gamma\le T$ 的 $10142$ 个纵坐标。仍取 $h=\pi/6$，并假定 $|w|\le W=\pi/12$。设 $F_T(x)$ 为对数尺度 $\log2+x/T$ 的平均能量减六后乘 $2\pi N(T)/T$。其两侧差满足
$$
D_T(w)=F_T(w+h)-F_T(w-h)=\frac{8\pi}{T}\sum_{\gamma,c}\sin(A+bw)\sin(bh),
\qquad A=c\gamma\log2,\quad b=c\gamma/T,
$$
其中 $c=2,3,\sqrt2$。

`CERT` 按每个纵坐标 $3\cdot10^{-9}$ 的[表列精度](#ou-native-echo-landau-prime-clock)作区间计算，得到 $0.0003282<D_T(0)<0.0003285$，且整个窗口上有 $-2.334<D_T'(w)<-1.758$。因此在这个有限高度，要判断偏移方向，应把实测差与标定的 $D_T(0)$ 比较。

计算可以从导数的八次泰勒多项式复现。令 $C=8\pi/T$，其第 $j$ 项系数为
$$
k_j=\frac C{j!}\sum_{\gamma,c} b^{j+1}\sin(bh)\cos(A+j\pi/2).
$$
在 $|w|\le W$，余项至多 $C\sum_{\gamma,c}b|\sin(bh)|(bW)^9/9!<0.000002486$。将 $k_0$ 上下各扩展 $\sum_{j=1}^8|k_j|W^j$ 和这个余项，即得到上述整窗导数界。于是有限表格给出严格单调的标定曲线。对每个侧读数给定总误差 $\epsilon$（包括采用表中代表值产生的数值误差），将观测差截入标定曲线值域并求逆，偏移误差至多 $2\epsilon/1.758$，对数尺度误差再除以 $10000$。这次反演只使用给定窗口与表格，对认定某个中心是精确素数幂仍有[有限高度的邻近尺度限制](#ou-native-finite-height-prime-alias)。

<a id="ou-unlabeled-flank-retiming"></a>

**擦去侧窗标签，全程读数还能确定进度吗？** `MODEL` 改用双帐篷卷积 $k=g_\eta*(g_\beta/\beta)$，其中 $g_a(x)=(1-|x|/a)_+$、$\eta=1/10$、$\beta=1/40$。其傅里叶变换为 $H(y)=\eta\operatorname{sinc}^2(\eta y/2)\operatorname{sinc}^2(\beta y/2)$。由经典 RH [@thm-ou-ch03-imported-rh]，对实际带符号的零点按重数求有限和 $S_T(t)=\sum_{|\gamma|\le T}H(\gamma)\cos(t\gamma)$，取 $T=1800$。抽样权重以 $Z_T=S_T(0)$ 归一化。每拍先平均地址，假定三个设置共享固定地址偏置的均值、同一正增益和同一时偏 $|v|\le V=1/80$。用 $\log6+v$ 的对照窗减去两侧窗，消去偏置。两项对比同乘正比例因子，除掉它以后是

$$
\begin{aligned}
 A(v)&=S_T(\log6+v)-S_T(\log2-1/20+v),\\
 B(v)&=S_T(\log6+v)-S_T(\log2+1/20+v).
\end{aligned}
$$

保留时刻及对照窗身份，擦去两侧窗身份，只报告 $F(v)=|R(v)|$，其中 $R=(A-B)/(A+B)$。

`NUM` 在[正频率背景公式](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel)中把单帐篷换为 $k$。两侧窗各只含素数 $2$，且都读在宽帐篷的线性段，对照窗无素数幂。以卷积的精确分格质量乘背景核的单调端点界，并以 $H(y)\le16/(\eta\beta^2 y^4)$ 控制截断尾项。对余弦和及其一阶导数，分别用 $32M_2(T)/(\eta\beta^2 T^2)$ 与其 $T$ 倍作误差界，其中 $M_2(T)$ 是正纵坐标的平方倒数尾和上界。所得 $A,B>3/10$、$9/2<A',-B'<53/10$、$73/100<A+B<76/100$，故 $11<R'<15$。$A-B$ 在 $-1/600$ 为负，在 $-1/700$ 为正，唯一零位 $v_*$ 夹在这两点之间。 [零点尾界](https://doi.org/10.1090/mcom/3652) · [区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353159272)

`ARGUED` 有标签时，有符号的 $R$ 可求逆。擦去标签后，令 $v_\pm(x)=R^{-1}(\pm x)$，两支恰好同读。以归一化时刻 $u\in[0,1]$ 标定 $v=(\chi(u)-u)/40$，要求拟合进度 $\chi$ 保端点、单调且为 $2$-Lipschitz。这等价于 $v$ 两端为零且速度不超过 $1/40$。两条拟合先一起走到 $v_*$，再沿两支分开，半程时折返。记 $s(x)=v_+(x)-v_-(x)$，从根出发的路程 $L(x)$ 按两支速度的较大值积分。一次往返可行的精确预算为 $|v_*|+L(x)\le V$，因为每次分岔和会合都在根上。以该路程参数按最大允许速度行进可达到预算。两支速度的大小都在 $1/15$ 与 $1/11$ 之间，故 $s(x)/2\le L(x)\le15s(x)/26$。取 $s(x)=3/160$ 时，$L(x)\le(15/26)(3/160)<V-|v_*|$，在达到这段间距前两支均未越界。于是全程无误差记录处处相同，半程进度却相差 $3/4$。最大同读进度差为 $40s(x_c)$，其中 $L(x_c)=V-|v_*|$，所以它至多为 $80(V-|v_*|)<31/35$。

若另外考虑原始均值的误差，同一拍复用的对照误差会同时进入两项对比。先把每次扫描的 $(A(v),B(v))$ 乘回该次的有效增益 $G/Z_T$，使两项对比与原始均值误差同量纲。把所得两组理想正对比分别排序为 $(a,b)$ 与 $(c,e)$，使 $a\ge b$、$c\ge e$、$a/b\le c/e$。若各原始读数的独立闭误差半径为 $r$，各对比另有独立闭误差半径 $d$，且 $2r+d<\min(a,b,c,e)$，则两组可共报恰当 $bc-ae\le2r(a+c)+d(a+b+c+e)$。对候选报告 $x$，对照误差在残差 $(a-b)-x(a+b)$ 中的系数为 $-2x$，残差的总误差半径为 $2((1+x)r+d)$。记 $S=a+b+c+e$。在 $x_0=(a+c-b-e)/S$ 处，两组残差分别为 $-2(bc-ae)/S$ 与 $2(bc-ae)/S$。误差半径内的每个值均可由闭误差区间取到，因此上述不等式成立时两组都能报出 $x_0$。不等式失效时，第一组的最大残差在 $x_0$ 处仍为负，第二组的最小残差仍为正。各次允许误差下的残差都随 $x$ 严格下降，因为实际两项对比之和为正。因此第一组只能报得更小，第二组只能报得更大。折叠取绝对值也不改变判据，因为对已排序的非负理想对比，目标 $-x$ 的理想残差绝对值至少与 $x$ 的一样大，二者误差半径相同。 [共享对照的误差推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353159272)

在圆腰面可取一转两腿 $(3\pi/8,3\pi/8)$ 与同向两转三腿 $(\pi/8,\pi/2,\pi/8)$，端点余弦均为 $\sin^2(\pi/8)$，同一亚光速匀速下坐标时和固有时分别相等。把同读的分岔缩短，进度差可取 $1/3$，所以这一时钟无法排除下面所引哈密顿迹模型在地址漂移充足时所需的位移。端点另用同一初始指针和闭合测地线标定。把终点旋子写为 $(1+t_j i)/\sqrt{1+t_j^2}$，其中 $t_1=(1-s)/(1+s)$、$t_2=s$、$s=\sin(\pi/8)$。令输入 $q=(1+i+j+k)/2$。左乘后的状态为 $(q+t_j iq)/\sqrt{1+t_j^2}$，其中 $iq=(-1+i-j+k)/2$。分析线 $(1-i-j+k)/2$ 同时垂直于 $q$ 与 $iq$，故在两路上都读到零。若将 $iq$ 所张的线及其正交补标定为记忆投影，则由 $q\perp iq$ 得到线上份额 $t_j^2/(1+t_j^2)$。代入两角，份额差约为 $0.0384608080$，大于 $3/80$。 [圆腰面的输运](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [有地址漂移的哈密顿迹](appendix-a-waist-equal-time-designs.md#ou-waist-mounting-time-tolerance)

<a id="ou-native-jitter-prime-clock"></a>

**用同一批零点扫描素数幂附近的共振峰，尺度抖动会抹去多少峰高？** `MODEL` 对[高度归一化的双侧读数](#ou-native-certified-finite-flanks)，设名义中心为 $\log2+w/T$。每次实验将共同的对数尺度额外移动 $J/T$，$J$ 为与纵坐标无关的零均值高斯变量，标准差 $s$。在所有实数尺度上使用同一个余弦相位函数，使高斯平均有明确定义。对时长倍数 $c$ 和纵坐标 $\gamma$，取期望使余弦项乘以 $\exp[-(cs\gamma/T)^2/2]$。这里的高度归一化是将平均能量减六后乘 $2\pi N(T)/T$。

`ARGUED` 采用书中[经典 RH 与朗道零点和](#ou-native-echo-landau-prime-clock)，在固定中心 $u=\log2$ 分部求和。零点和的线性主项只出现在选中 $4,8$ 的两条光路，系数为 $b_2=\log2,\ b_3=\log2/\sqrt2$。取高度极限后，高斯平均的读数为
$$
F_s(w)=\sum_{c=2,3} b_c\int_0^1 e^{-(cs t)^2/2}\cos(cwt)\,dt .
$$
在峰心 $w=0$，权函数在 $[0,1]$ 上的总变差至多为 $1$，对任意 $s\ge0$ 均成立。因此定中心零点和的余项给出对 $s$ 一致的 $O(\log T/T)$ 误差。峰高随 $s$ 严格递减，并且
$$
\lim_{s\to\infty}sF_s(0)=\sqrt{\pi/2}\left(\frac{b_2}{2}+\frac{b_3}{3}\right).
$$
若物理输入以对数尺度的标准差 $\sigma_T$ 表示，则 $s=T\sigma_T$。即使 $\sigma_T\to0$，只要 $T\sigma_T\to\infty$，归一化峰高仍趋零。固定 $s$ 时则保留上式中的正峰高。

`CERT` 在同一张 $T=10000$ 的表上，使用 $10142$ 个正纵坐标、每项 $3\cdot10^{-9}$ 的半宽，分别对 $s=0,1,3,10$ 求区间和。四个归一化中心读数依次为 $1.17710,0.61482,0.20907,0.05994$（各取五位小数）。变化来自对同一组余弦分量施加不同程度的衰减。

<a id="ou-native-jitter-spectrum-aperture"></a>

**把整个共振峰从左扫到右，能够恢复未知抖动的分布吗？** `MODEL` 在[共同时钟抖动](#ou-native-jitter-prime-clock)的设置下，允许 $J$ 服从任一满足 $\mathbb E|J|<\infty$ 的分布，记 $\phi(\omega)=\mathbb E e^{i\omega J}$。取同一已知中心 $\log2$ 与相同的计数归一化，假定能获得每个实数失谐 $w$ 的精确高度极限 $P(w)$。

`ARGUED` 在名义偏移 $w+J$ 的定中心分部求和中，余项为 $O((1+|w+J|)\log T/T)$，可在取期望后令高度趋于无穷。将每个 $\operatorname{sinc}$ 写为均匀区间的傅里叶积分并换元，得到
$$
P(w)=\int_{\mathbb R} e^{i\omega w} h(\omega)\phi(\omega)\,d\omega,\qquad
h(\omega)=\frac{b_2}{4}\mathbf1_{|\omega|<2}+\frac{b_3}{6}\mathbf1_{|\omega|<3}.
$$
$L^1$ 傅里叶变换的唯一性给出 $h\phi$ 的几乎处处值，特征函数连续，所以恰能直接恢复 $\phi$ 在 $[-3,3]$ 上的值。确有不同抖动律产生同一整峰。选非零实偶光滑频谱，紧支撑于 $3<|\omega|<4$。其逆变换 $q$ 实且快速衰减，并有 $\int q=0$。将正概率密度 $p_0(x)=2/[\pi(1+x^2)^2]$ 改为 $p_0\pm\varepsilon q$。充分小的 $\varepsilon>0$ 保持两者非负且一阶绝对矩有限，这两种分布的读数完全相同。若另知抖动律有紧支撑，其特征函数为整函数，此时精确的区间值可以通过解析延拓唯一确定全分布。

路径拼接提供另一种扩大观测范围的方法。令倍数 $2$ 的光路串行通过 $n$ 次，每次试验沿全程保持同一个 $J$。对这一条拼接光路，将平均能量减二后乘 $2\pi N(T)/T$。相位累积的素数幂为 $2^{2n}$，系数 $b_{2n}=2\log2/2^n$。频带权在 $|\omega|<2n$ 内为 $b_{2n}/(4n)$。取遍正整数 $n$ 可以恢复整条特征函数。代价也可计算：频带内已重建傅里叶密度的误差，在除以权得到 $\phi$ 时会被放大 $4n/b_{2n}$ 倍。该放大率使用频域误差，实验对失谐曲线的测量误差须另行传播。

<a id="ou-native-route-correlation-prime-clock"></a>

**两条光路各自给出的峰高相同，能判断它们的时钟抖动是否来自同一源吗？** `MODEL` 在[尺度抖动实验](#ou-native-jitter-prime-clock)中取中心 $u=\log2$。倍数 $2,3$ 两路分别受对数尺度偏移 $J_2/T,J_3/T$，设二者联合高斯、均值为零，已知相同标准差 $s>0$（指 $J_i$）且独立于纵坐标。记相关系数为 $\rho$。每路自己的平均能量只涉及自己的边缘分布。令两路取同一次试验、同一个正纵坐标的相位。正纵坐标按解析重数计数，对相位差的余弦平均值乘以 $-4\pi N(T)/T$，得到
$$
K_T=-\frac{4\pi}{T}\sum_{0<\gamma\le T}\mathbb E\cos\!\left(\gamma\left[u+(3J_3-2J_2)/T\right]\right).
$$

`ARGUED` 中心相位选中素数 $2$，随机部分的方差为 $(13-12\rho)s^2$。对[中心零点和](#ou-native-echo-landau-prime-clock)沿高度作分部求和，并记 $b=2\log2/\sqrt2$，得到
$$
K(\rho)=\lim_{T\to\infty}K_T=b\int_0^1 e^{-(13-12\rho)s^2t^2/2}\,dt .
$$
在 $\rho\in[-1,1]$ 上，$K'(\rho)\ge 6 b s^2\int_0^1 t^2e^{-25s^2t^2/2}\,dt=m_s>0$。因此在这个联合高斯模型中，一条交叉读数就能恢复相关系数。总误差至多 $\epsilon$ 时，截入值域再求逆，所得相关系数的误差至多 $\epsilon/m_s$。例如 $s=1$ 时，完全反相关、独立和完全同向的极限读数分别为 $0.245714,0.340638,0.838733$。在这三组制备中，每条光路单独看到的抖动分布都相同。采用极限曲线标定时，把试验平均误差、零点表误差和有限高度偏差都计入 $\epsilon$。若 $s$ 未知，交叉项只给出 $(13-12\rho)s^2$，可用已知共振中心的单路峰高校准 $s$ 并传播其误差。对一般联合分布，该交叉项取决于 $3J_3-2J_2$ 的特征函数。

<a id="ou-native-omega-phase-correlation"></a>

**只知道两路各自的平均旋子相位时，AXIOM-Ω 比较读数允许多大的路径相关性？** `MODEL` 取同一有向四元数圆中的两个随机单位相位 $Z_2,Z_3$。冻结四元数模型的实比较核为 $\kappa(P,Q)=(1+\operatorname{Re}(\bar P Q))/2$。由 $2\mathbb E\kappa-1$ 还原实内积，用已标定的 $1,i$ 两个参考分别读出 $\alpha=\mathbb E Z_2$、$\beta=\mathbb E Z_3$ 的实部与虚部。对同一试验中的两路，分别以 $Z_2$ 和已校准的 $iZ_2$ 与 $Z_3$ 比较，就读出 $C=\mathbb E(\overline Z_2 Z_3)$ 的实部与虚部。[冻结四元数比较声明](https://github.com/the-omega-institute/trureturing/blob/1f9725d5811fe79f4a73cd7cc4c1cd0059c93895/D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.lean)

`ARGUED` 只固定两个一阶矩、允许联合相位分布变化时，$C$ 的精确可达集为闭圆盘
$$
|C-\bar\alpha\beta|\le\sqrt{(1-|\alpha|^2)(1-|\beta|^2)} .
$$
必要性来自对中心化相位使用柯西–施瓦茨不等式。反过来，上式保证 $1,Z_2,Z_3$ 的候选厄米格拉姆矩阵半正定，其对角元均为一。为说明它确实有单位相位实现，考虑所有这种三阶矩阵构成的紧凸集。将其中秩为 $r\ge2$ 的矩阵写成 $V^*V$，三列 $v_j$ 张成 $\mathbb C^r$。厄米矩阵空间的实维数为 $r^2>3$，故有非零厄米 $H$ 满足三条 $v_j^*Hv_j=0$。用 $V^*(I\pm tH)V$ 作小扰动，得到不同的两个可行矩阵，故原矩阵不是极点。所有极点均为秩一的相位矩阵，取凸组合并把每个第一相位归一为一，便得到所需联合分布。

例如 $\alpha=\beta=0$ 时，均匀采样 $Z_2$ 并置 $Z_3=e^{i\theta}Z_2$，可取遍边界。独立相位取圆心。若两路必须来自[同一零点纵坐标与指定抖动律](#ou-native-route-correlation-prime-clock)，这些制备条件还会缩小可达集。圆盘的充分性使用了三阶复矩阵极点的书面论证。

<a id="ou-native-four-path-psd-obstruction"></a>

**把三条参考相位扩大到四条，正性还能保证同一相位圆上的路径实现吗？** `ARGUED` 对[三阶比较圆盘](#ou-native-omega-phase-correlation)，复格拉姆正性已经充分。取四个单位向量 $v_1=e_1,\ v_2=e_2,\ v_3=(e_1+e_2)/\sqrt2,\ v_4=(e_1+i e_2)/\sqrt2$，令 $C_{ij}=v_i^*v_j$。这个矩阵对角元为一、半正定，且有两条精确的列关系。对每次试验各取四个标量单位相位 $z_j$ 时，考察
$$
X=|\sqrt2 z_3-z_1-z_2|^2+|\sqrt2 z_4-z_1-i z_2|^2.
$$
将平方展开并取期望，只涉及 $\mathbb E(\bar z_i z_j)$ 的实部和虚部，可由带符号的成对比较得到。在上述向量格拉姆矩阵上，同一个线性读数因两条列关系而为零。

对任意四个标量相位则有 $X\ge6-4\sqrt2$。令 $a=z_2/z_1$，$r_3=|1+a|,\ r_4=|1+ia|$。由反三角不等式，$X\ge(\sqrt2-r_3)^2+(\sqrt2-r_4)^2$。两项分别将分子有理化成 $4(\operatorname{Re}a)^2$、$4(\operatorname{Im}a)^2$，分母均至多为 $(2+\sqrt2)^2$。因 $|a|=1$，合计至少为 $4/(2+\sqrt2)^2=6-4\sqrt2$。取 $(z_1,z_2,z_3,z_4)=(1,1,1,(1+i)/\sqrt2)$ 即达下界。概率混合也保留这条正间隔。若此见证量的实测值低于 $6-4\sqrt2$，即可排除四条路线共享同一个标量相位圆的模型。超过这一阈值时，能否作此表示仍须另行检验。

<a id="ou-native-affine-timestamp-transfer"></a>

**各地钟速和钟面零点都不同时，一次对钟与两次对钟能否始终一致？** `MODEL` 在十二条射线的每条边上，用保向仿射函数 $f_{pq}(t)=a_{pq}t+b_{pq}$ 换算两个静止钟的时间戳，$a_{pq}>0$，逆向用逆函数。假定读数指向同一个授时事件，或信号传播延迟已经校正。在[十二射线图的每个真正三角面](#ou-native-face-phase-torsion)上，用两个相异的起点时间戳检验直达换算 $f_{pr}$ 和经 $q$ 的换算 $f_{qr}\circ f_{pq}$。两者都是仿射函数，两个样本相等就处处相等。若只在起点的零时刻测试，即使每条边都有错误的倍率，所有零截距换算仍可通过。

`ARGUED` 通过 $48$ 个真面的上述比较，就存在一组点时标 $N_p>0$ 和零点 $u_p$，使
$$
f_{pq}(t)=\frac{N_q}{N_p}(t-u_p)+u_q .
$$
沿生成闭路的换算在基本群中平方为恒等。对保向实仿射函数，平方恒等给出 $a^2=1$ 和 $(1+a)b=0$，故 $a=1,b=0$。所有闭路换算因而为恒等。从同一参考钟沿任何路径到各点读取 $t_p=N_p t_{\rm ref}+u_p$，便得到上式。例如三只钟读作 $t_{\rm ref},2t_{\rm ref}+1,3t_{\rm ref}-2$。从第一只直接换算到第三只为 $3t-2$；先取 $2t+1$，再乘 $3/2$ 减 $7/2$，得到完全相同的时间戳。[两地额外驻留与局部钟速](#ou-native-differential-dwell)

现在另用一种钟盘标定，各点只记录周期 $L_p>0$ 内的位置，每个真正三角面的两路换算只要求模目标周期相等。若起点一周对应终点一周，边换算的实值提升满足 $f_{pq}(t+L_p)=f_{pq}(t)+L_q$，故仿射斜率为 $L_q/L_p$。读数除以各自周期后，每条边都在单位圆周上加一个相位偏移。生成闭路的阶为二，一次绕行的偏移可以是零周或半周。恒等表与重叠符号表分别实现这两种情形。将每个真面上精确一致的实时间戳标定对各自周期取模，沿该闭路的偏移总是零。若只用钟盘标定，沿生成闭路追加一次读数就能区分这两种情形。[真正三角面与两种偏移表](#ou-native-face-phase-torsion)

<a id="ou-native-monotone-clock-tests"></a>

**钟速随读数变化时，局部的两段换算还能给出全局实时间吗？** `MODEL` 允许每个 $f_{pq}$ 为实时间轴上的严格递增同胚，逆向使用逆函数。若在 $48$ 个真面上，一次换算和两次换算作为**整个时间轴上的函数**都相等，仍有点时标 $g_p$ 使 $f_{pq}=g_q\circ g_p^{-1}$。理由是任何递增的实线同胚 $F$ 若在某一点满足 $F(t)>t$，就有 $F(F(t))>F(t)>t$；若 $F(t)<t$，两次不等号同样保持方向。因此满足 $F^2=\mathrm{id}$ 的生成闭路换算处处为恒等。从参考点沿路换算得到各 $g_p$，同一点经所有路线所得的函数都一样。

有限采样能验证的范围随之改变。先在全恒等的边表上做任意有限组时间戳比较，在所有受测时刻之外选一个小开区间。只把一条边的换算改成 $t\mapsto t+\lambda\psi(t)$，其中 $\psi$ 是支撑在该区间内的非零光滑函数，$|\lambda|\sup|\psi'|<1$，反向改用逆函数。每个既有样本仍返回原值，但包含该边的一个真面在区间内已有换算差。即使测试依赖先前读数选择下一时刻，在恒等表上得到的有限记录也有同样的反例。

`ARGUED` 若有导数标定，可给出相邻样本之间的精度。在一个源时钟区间 $[u,v]$ 内，令 $D(t)=f_{qr}(f_{pq}(t))-f_{pr}(t)$，已知 $|D''|\le B$ 且两端的 $|D|$ 都不超过 $\epsilon$。将 $D$ 减去它的线性插值，用二阶导数界夹在两条抛物线之间，得到
$$
|D(t)|\le\epsilon+\tfrac B2(t-u)(v-t)\le\epsilon+B(v-u)^2/8 .
$$
在这个区间上令直达换算为正斜率 $m$ 的直线，折行换算比它多出 $\epsilon+B(t-u)(v-t)/2$，取 $m>B(v-u)/2$ 可使两者都递增，并在中点达到误差界。若三条边各自有 $|f'|\le M, |f''|\le K$，且界覆盖复合所用的像区间，链式法则给出可用的 $B=K(M^2+M+1)$。这里的误差对应一个指定面的时间戳换算。

<a id="ou-native-iterated-real-clock-error"></a>

**两遍换算回到原时间戳附近，一遍能偏离多远？** `MODEL` 固定一条闭路的实时间戳换算 $F$，要求它严格递增，每遍使用同一标定。以同一出发钟的单位记 $d_n(t)=F^n(t)-t$。这是把同一事件的读数沿闭路换算 $n$ 遍所得的差。若 $F(t)>t$，后续每一遍都向同一方向移动，$F(t)<t$ 时也一样。因此 $|d_1(t)|\le |d_2(t)|$，双遍读数给出单遍误差上界。

`ARGUED` 若在 $t$ 与 $F(t)$ 之间已标定 $0<m\le F'\le M$，中值定理把第二遍新增的偏移量夹在第一遍的 $m$ 倍与 $M$ 倍之间。于是
$$
\frac{|d_2(t)|}{1+M}\le |d_1(t)|\le\frac{|d_2(t)|}{1+m}.
$$
若导数界覆盖直到第 $n$ 遍的相应区间，则 $|d_n(t)|/|d_1(t)|$ 在 $\sum_{j=0}^{n-1}m^j$ 和 $\sum_{j=0}^{n-1}M^j$ 之间（$d_1(t)\ne0$）。取斜率为 $m$ 或 $M$ 的仿射换算可达两端。

没有斜率标定时，即使在所有时间戳上测量，单遍界中的常数 $1$ 也无法统一缩小。取光滑非负函数 $\phi$，积分为 $1$ 且支撑在长度小于 $1$ 的区间中。选 $\delta>0$，由 $g'=\delta+\phi$ 定义递增实线时标，并令 $F(g(x))=g(x+1)$。一遍、两遍的最大偏移分别是单位区间和长度二的区间上 $g'$ 的最大积分，即 $1+\delta$ 与 $1+2\delta$。两者之比可任意接近一。若钟面只报周内相位，半周换算在两遍后精确回原位，单遍仍相距半周；上述误差比较要求展开的实时间戳。

<a id="ou-native-rate-triangle-composition"></a>

**局部钟速可以不同，一次比较与两次比较还能处处等价吗？** `MODEL` 在[固定重叠游走的十二条射线](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#ou-native-sampled-lift-kernel)上，假设同一射线的两个提升给出相同的静止钟读数。对每对相邻射线 $p,q$ 分别制备两次实验，在两臂各加同一段坐标等待 $D>0$，使移动各段保持原有的累计时间，并在每次重逢的共同事件直接对钟。设静止参考钟与探针钟分别增加 $\Delta_p,\Delta_q>0$。实测的钟差变化为 $d(D)-d(0)=\Delta_q-\Delta_p$，故 $R_{pq}=1+[d(D)-d(0)]/\Delta_p$。每对实验只需共同的等待标准。每条边用同一次标定，并取 $R_{qp}=1/R_{pq}$。全图共 $48$ 条无向边。如果局部速率来自同一组正数 $N(p)$，则 $R_{pq}=N(q)/N(p)$。经 $q$ 把钟速从 $p$ 换算到 $r$，就是把两个比值相乘。

`ARGUED` 只须在射线图的 $37$ 个三边闭路上，比较一次换算与两次换算的结果。每条边的读数来自单独的对钟实验。这些闭路可包含几何共线的射线，有符号旋子的两条路径也可能具有相反的提升。把射线分为 $A,B,C$ 三部，每部四点，异部之间全相邻。各选一点 $a,b,c$。任选 $N(a)=1$，用 $a$ 通往 $B,C$ 的八条边，再用 $b$ 通往 $A$ 中另外三点的边，确定所有点的速率。余边分三次核对。用 $(a,B_i,C_j)$ 的 $16$ 个三角形检查全部 $B$ 到 $C$ 的边。用 $(A_i,b,C_j)$ 且 $A_i\ne a$ 的 $12$ 个检查其余 $A$ 到 $C$ 的边。最后用 $(A_i,B_j,c)$ 且 $A_i\ne a,B_j\ne b$ 的 $9$ 个检查其余 $A$ 到 $B$ 的边。每次验证 $R_{pq}R_{qr}=R_{pr}$。全数通过，当且仅当所有边都由所重建的 $N$ 给出。任意闭路上的比值乘积随之为 $1$。

对数边读数有 $48$ 个独立坐标，十二个点的对数速率扣掉公共常数有 $11$ 个自由度，因此线性闭路检验至少需要 $37$ 个独立约束。取三部的速率依次为 $1,2,3$，直接比较从 $A$ 到 $C$ 读得 $3$，经 $B$ 比较得到 $2\cdot(3/2)=3$。场随位置变化，一段与两段的钟速换算仍完全一致。从这里求沿运动世界线的固有时，还需给出移动速度与度量。

<a id="ou-static-three-clock-curvature"></a>

**三个静止钟能区分加速系的钟速梯度和曲率吗？** `MODEL` 取一条静态的 $1+1$ 维时空带，空间坐标 $s$ 是实测固有弧长，线元为 $-c^2N(s)^2dt^2+ds^2$，其中 $N>0$。将三个钟安放于 $-h,0,h$，在相同坐标时长内用中央钟归一，读得 $r_\pm=N(\pm h)/N(0)$。取 $[\nabla_\mu,\nabla_\nu]V^\alpha=R^\alpha{}_{\beta\mu\nu}V^\beta$，$R_{\beta\nu}=R^\alpha{}_{\beta\alpha\nu}$。由 $\Gamma^t{}_{ts}=N'/N$ 与 $\Gamma^s{}_{tt}=c^2NN'$，得到本二维度量的标量曲率 $R=-2N''/N$。静止观察者沿 $s$ 的固有加速度为 $c^2N'/N$，正仿射函数 $N$ 因而可在平坦时空给出钟速梯度。[驻留钟速比](#ou-native-differential-dwell) · [Rindler 加速系的钟，附录 A](https://doi.org/10.1103/PhysRevX.10.021014)

`ARGUED` 三钟在有限间距给出下式。将 $N''$ 对三角形权函数积分两次分部，即得积分恒等式。
$$
R_h=-\frac{2}{h^2}(r_++r_--2)
=\int_{-h}^h\frac{h-|s|}{h^2}\,\frac{N(s)}{N(0)}R(s)\,ds .
$$
精确的 $R_h\ne0$ 说明弧内某处曲率与它同号。若 $N$ 四次连续可微，记 $B_4=\sup_{[-h,h]}|N^{(4)}|/N(0)$。在原点进行四阶余项的泰勒展开，奇次项抵消，得 $|R_h-R(0)|\le B_4h^2/6$。若两个已归一钟速比各有至多 $\eta$ 的绝对误差，在弧长间距 $h$ 精确时，中心曲率的总误差界为 $B_4h^2/6+4\eta/h^2$。实测值的绝对值若超过这个界，就能判定中心曲率的符号。

令 $z=s/h$，取 $N_0=1+z/4$，另取 $N_\pm=1+z/4\pm z^2(1-z^2)/8$。这三个正函数都给出三钟读数 $(3/4,1,5/4)$，两端钟速比同为 $5/3$。平坦模型 $N_0$ 与另外两种模型都给 $R_h=0$，但后两种的中心曲率分别为 $\mp1/(2h^2)$。它们恰好达到上述截断误差界。若另外已知区间上 $R$ 恒定，则一次测量即可精确反演。令 $u=(r_++r_-)/2$，由 $N''+(R/2)N=0$ 得 $R=2(\arccos u)^2/h^2$（$u<1$）、$R=0$（$u=1$）或 $R=-2(\operatorname{arcosh}u)^2/h^2$（$u>1$）。正曲率时，整个区间上 $N>0$ 保证 $h\sqrt{R/2}<\pi/2$，从而固定了反余弦的分支。

<a id="ou-native-minimax-clock-cycle"></a>

**钟速比有误差时，怎样判断十二只钟能否解释全部读数？** `MODEL` 对每条边取对数 $x_{pq}=\log R_{pq}=-x_{qp}$。给每个顶点指定一个对数钟速 $u(p)$，每条边便有预测值 $u(q)-u(p)$。记使所有边同时吻合所需的最小对数容差为 $E=\min_u\max_{pq}|x_{pq}-u(q)+u(p)|$。

`ARGUED` 沿闭路 $C$ 把各边的定向读数相加，预测值会相消。实际读数给出精确答案
$$
E=\max_C\frac{\left|\sum_{pq\in C}x_{pq}\right|}{|C|},
$$
其中只需取顶点互异的简单闭路，$|C|$ 为边数。任意逐边容差都至少是右式。反过来，给两种定向的每条边赋长 $x_{pq}+E_0$，其中 $E_0$ 是右式。所有有向闭路长度非负。添一个以零长度边通往各顶点的源点，取最短路长作 $u$，便有 $u(q)-u(p)\le x_{pq}+E_0$，反向边又给出下界。钟的绝对速率仍可乘上同一个常数。若实验保证每条实测比值与真值至多相差因子 $e^\eta$，这些读数与某组点钟速相容的充要条件就是 $E\le\eta$。

只看三边闭路也能给出尖锐界。记 $\delta$ 为三个部各取一点所成 $64$ 个三角形中，定向对数和的最大绝对值。则 $\delta/3\le E\le\delta$。只经过两部的 $m$ 边闭路可以连接到第三部任一点，由 $m$ 个三角形拼成。经过三部的闭路可用 $m-2$ 个三角形拼成。若某种颜色只出现一次，从该顶点向其余边作扇形剖分。若三种颜色各至少出现两次，必有一个顶点的两个邻点颜色不同，否则全圈按两色交替。删去这个顶点，留下三种颜色，归纳即可。拼接时内部边相消。只有一条无向边的对数非零时取到下界。选两部中的一个四边形，沿圈各边给 $+1$，反向给 $-1$，其余给零，则其闭路平均为 $1$，每个三角形的和至多为 $1$，达到上界。

<a id="ou-native-noisy-anchor-triangles"></a>

**少做三角形对钟实验，会放大多少误差？** `ARGUED` 在完全三部射线图中，前面选的 $37$ 个三角形恰好都经过至少一个选定顶点 $a,b,c$。用 $D$ 表示这些三角形的最大绝对对数闭路和，$E$ 仍为全图拟合一组点钟速所需的最小逐边容差。无噪声时这组比较足以重建点钟速。对任意带噪读数有尖锐界
$$
D/3\le E\le 7D/3 .
$$

先从 $a$ 标定 $B,C$ 两部，再从 $b$ 标定 $A$ 的其余顶点，使十一条树边的误差归零。对 $B$ 到 $C$ 的任一边，其误差就是通过 $a$ 的三角形闭路和，绝对值至多为 $D$。对 $A$ 到 $C$ 的边，通过 $b$ 的三角形还含一条已经估过的边，上界为 $2D$。对 $A$ 到 $B$ 的边，通过 $c$ 的三角形上界为 $D+2D+D=4D$。轮换三部的次序，用同样的三个选定顶点做六次标定，将六组点对数速率在共同起点归零后取平均。每条边在三个位置上各出现两次，故平均预测在每条边上至多偏离 $(D+2D+4D)/3$。

要看为什么上界可达到，取三个均未选中的顶点 $i,j,k$，记 $H_{ijk}=x_{ij}+x_{jk}-x_{ik}$。每项只含一条边，逐项相消给出
$$
H_{ijk}=H_{ajk}+H_{ibk}+H_{ijc}-H_{abk}-H_{ajc}-H_{ibc}+H_{abc}.
$$
让右边七个实测和依照各自的正负号取值 $\pm1$，其余实测和为零。用前面的树边依次指定余边，每组三十七个这样的实数都能实现。这个未直接检查的三角形于是给出 $H_{ijk}=7$，任何点钟速预测至少在一条边上偏离 $7/3$。仅一条边对数非零则取到下界。若全部 $64$ 个三角形都在同一阈值内，逐边容差的最坏上界可从阈值的 $7/3$ 倍降到阈值本身。

<a id="ou-native-face-phase-torsion"></a>[如果每个原生三角面都通过相位检验，绕一圈还可能积累半周吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-face-phase-torsion)

<a id="ou-native-dual-gain-real-face-delay"></a>[两种谱增益能把三角面上的整周延迟排除到什么精度？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-dual-gain-real-face-delay)

<a id="ou-native-face-phase-precision"></a>[每个三角面允许多大误差，仍能辨认闭路上的半周？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-face-phase-precision)

<a id="ou-native-face-phase-correction"></a>[十六个额外闭路能否读出同一个提升符号？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-face-phase-correction)

<a id="ou-native-minimal-phase-sector-switch"></a>[连续调节探针，从零相位类切换到半周相位类，至少要在哪几个面上看到完整绕转？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-minimal-phase-sector-switch)

<a id="ou-native-sixteen-switch-monitors"></a>[要判定一次连续调节有没有切换全局符号，需预先选定多少个面持续读相位？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-sixteen-switch-monitors)

<a id="ou-native-paired-winding-noise-radius"></a>[把正负零点的权重略微调开，能容许多大的测量误差？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-paired-winding-noise-radius)

<a id="ou-native-held-ordinate-winding"></a>[如果零点正负号在整次记录中保持不变，有限次平均还会抹去绕数吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-held-ordinate-winding)

<a id="ou-native-sampled-ellipse-winding"></a>[隔一段时间才采一次相位，怎样保证没漏掉绕转？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-sampled-ellipse-winding)

<a id="ou-native-flat-frame-spin-defects"></a>[三角面上的空间标架全部闭合时，能给每条边选一个旋子，使它也在每个面闭合吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-flat-frame-spin-defects)

<a id="ou-native-defect-gate-word-cost"></a>[实际卦址怎样在三张面上读出负旋子？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-defect-gate-word-cost)

<a id="ou-native-central-lift-twist"></a>[同一张空间边表和三个负面还容许哪些提升？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-central-lift-twist)

<a id="ou-native-signed-loop-coherent-port"></a>[有符号参考轴只标定在一个角帽内，一次干涉能读出哪个提升？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-signed-loop-coherent-port)

<a id="ou-native-spin-defect-zero-spectrum"></a>[随机选择边上的旋子正负号，只数整个图上有多少面读出负号，能辨认标架所属的类吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-spin-defect-zero-spectrum)

<a id="ou-native-noisy-spin-face-readouts"></a>[有一个面的符号读错时，仍能恢复全局标架类吗？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-noisy-spin-face-readouts)

<a id="ou-native-spin-count-optimal-gain"></a>[只测负面的总数时，把零点钟的增益调到哪里最能分辨两类？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-spin-count-optimal-gain)

<a id="ou-native-spin-face-erasure-budget"></a>[读出前就要选好探测面，要多少个面才容许漏报？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-spin-face-erasure-budget)

<a id="ou-native-spin-face-tag-redraw"></a>[在每个负面上重新抽一个零点符号，会怎样改变同一台计数钟的读数？](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-spin-face-tag-redraw)

有没有仅凭卦门的复合作用就能累加的钟？把所有 $288$ 种双侧赫维茨旋转作为状态，并要求钟读数服从 $T(AB)=T(A)+T(B)$。由于群有限，取实数值时处处只有零。允许周期相位后情形发生变化。单侧赫维茨群的换位子群是八元四元数群 $Q_8$，商群为 $C_3$。双侧群由两份赫维茨群的直积按同时取负识别。被识别的中心元位于 $Q_8\times Q_8$ 中，所以双侧换位子群有 $32$ 元，最大的交换商为 $C_3\times C_3$。因此恰有 $9$ 个取值于单位圆的乘法特征，其中一个为平凡特征。任何这种钟都只能看到三次单位根。

大壮门在该商群中的像具有阶 $3$，相应单门的像是其平方。因此有周期钟可以区分只走一次大壮门和走两次大壮门，也都将对应单门与两次大壮门读为相等。若要为每次执行赋予正的、无界累积的时间，就必须保留路径历史或引入外部参数。仅在给定非零谱纵坐标 $\gamma$ 后，物理相位 $e^{i\gamma t}$ 能作为有限群上的特征还要求它对每个门的取值服从群关系；例如阶三门须满足 $e^{3i\gamma t}=1$。

[由相位采样恢复门作用](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-hopf-phase-sample-identification)。

[按零点纵标抽样原生门词](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-poisson-ordinate-gate-sampling)。

采用《量子几何》§39.1 中 AXIOM-Ω 的单位四元数模型。载体为 $S^3\subset\mathbb R^4$，三元比较为 $[x,y,z]=xy^{-1}z$，读数为 $\kappa(x,y)=(1+\langle x,y\rangle)/2$，其中内积取自环境欧氏空间。从 $x$ 到 $y$ 的端点传送作用在任意状态 $w$ 上，写作 $T_{xy}(w)=[y,x,w]$。定律 I 给出

$$
T_{xy}(x)=y,\qquad
T_{yz}(T_{xy}(w))=[z,y,[y,x,w]]=[[z,y,y],x,w]=T_{xz}(w).
$$

因此直达与经任意中间点折行给出同一个端点传送映射。定律 II 保证端点读数随两侧堆传送保持，§39.1 以定律 III 的最小性条款选出特征秩五，再结合读数完备、链连通、触零条件确定这个模型。

累计参考读数的差值随探针位置而变。顶点探针的首项与单段弧长成正比，对跖探针的首项则与弧长的三次方成正比。 [沿球面直角折线积分固定参考读数](appendix-a-two-shape-tangent-clocks.md#ou-spherical-reference-arc-integral)

这个弧积分是从模型读数构造的一项选定观测量。把它当作探测器读数需要指定累积规则，把圆弧解释为物理轨迹还需指定时空度规、允许的运动和时钟耦合。上面的差值以单位球面弧长计。若半径为 $R$ 并沿物理弧长积分，则差值乘以 $R$。[静态乘积时空中等到达时刻、等固有时的八分球例](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)仍保留上述差值，因为等待的空间弧长为零。对较小三角形，选用本节的参数 $T(a)=-\log\cos a$，则 $T(d)=2T(\epsilon)$。在零点投影中，两路若共用同一次抽取的纵坐标，累计谱相位相等。几何差值的推导独立于零点谱，适用范围是所选读数及此处的直角弧对。

[随机卦门后的四阶霍普夫读数](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-random-gate-quartic-detector)。

带标签卦门可以从克利福德环面的记忆份额读取旋子的旋转矩阵。固定及自适应读数的数目与误差界见[带标签卦门的旋子读出](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-labeled-gate-spinor-readout).

各向同性制备能使一次正交步进与两步转弯具有相同的终点分布。完整旋子和固定轴投影各能辨认哪些转角，见[各向同性弧对的终点与霍普夫观测](ch03-s04-s01-isotropic-arc-pair-observations.md)。

[正交弧的观察者与标架输运](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-observer-frame-transport)。

即使每个固定纵坐标上的轨迹都收敛，圆弧的一阶近似仍可能在全谱上失效。在原始四中心正负谱泊松分布上，考虑将单位向量旋转未经折返的角度 $\phi=\omega\gamma$。显式欧拉法取 $N$ 个等步长，相当于乘以 $(1+i\phi/N)^N$。对每个有限正整数 $N$，所得长度的平方均值均为无穷大。长度平方至少为 $\phi^2/N$。对所有充分大的正纵坐标，仅编号 $11431$ 的中心分量就给每个零点至少 $33a/(78Z\gamma^2)$ 的概率，其中 $Z$ 归一化核 $a/[(\gamma-u)^2+a^2]$。因此每个这样的零点对平方均值都有同一个正下界。精确旋转在每个纵坐标上的长度平方均为一。

凯莱步进 $(1+ih/2)/(1-ih/2)$ 对任意实数 $h$ 都保持长度。取 $h=\phi/N$，则对每个纵坐标，$N$ 步所得终点收敛到精确旋转的终点。两终点的距离平方至多为 $4$，因而在同一概率分布下其均值也趋于零。若观测量只读终点，可先取主值代表元 $|\phi|\le\pi$ 再步进，角误差便至多为 $\pi^3/(12N^2)$，在 $N=64$ 时低于 $0.000631$ 弧度。取主值会舍去绕行圈数。这一 `CERT` 计算给出了未经折返的一阶步进失效与精确正交输运保持稳定的各自条件。 [完整谱下的有理步进误差](appendix-a-window-cutoffs-and-path-memory.md#ou-app-pade-arc-error)

[回到第 3.4.2 节，考察零点 8236 与 8359 的三窗筛选。](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-4-next-window)

强度先限制可见的母体，再用四设置与两设置反演比较可辨识的权重。 [三态母体的重逢读数](ch03-three-state-population-reunion.md)
