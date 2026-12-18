# H.7 从持续零点标记到规范链路与希格斯场的联合制备 {#sec-ou-apph-native-gauge-higgs-preparation}

若两种制备在每条有地址的半步边上给出完全相同的概率，十六槽镜像壁还能分辨它们吗？**能。** 把两个原生半步合成一条空间键。保留同一个零点标记和逐步使用单边条件律，所得归一化输运对齐度的均值都是 $3/4$。但在指令时刻，前者使完全对齐的概率严格增大。增量是中间态上若干后验方差的加权和。在有跃迁、有非零汤川耦合且半径为正时，充分小的正逆温度下，[H.6 的物质响应](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-response)能在每个背景上读出这个事件。

从中间态往两边看，完全对齐只要求两个右地址相同。若给定标记时某个右地址的概率为 $f$，保留标记给这次相遇的贡献是 $\mathbb E(f^2)$，逐步混合给出的则是 $(\mathbb Ef)^2$。下面先给出产生这些概率和全部场的同一条历史，再证明有一行的差严格为正。空间关联、分块、弱群嵌入与半径是 $\mathrm{MODEL}$ 选择。依此得到的概率结论和响应判据是书面推导（$\mathrm{ARGUED}$）。

## H.7.1 相同的单边律 {#sec-ou-apph-native-epochs}

在哈密顿四元数中取 $q\cdot r=\operatorname{Re}(q\bar r)$。保留 $Q=S^3\cap\mathbb Q^4$ 上的符号，$q$ 与 $-q$ 是两个状态。用 $i,j,k$ 基把 $\mathcal B=\{\pm1\}^3$ 看作八个纯虚四元数。每个有序地址 $a=(\alpha,b)\in\mathcal B^2$ 采用[逐因子主平方根](appendix-a-native-factor-halving.md#ou-factor-half-operators)

$$
\begin{aligned}
v_b&=(3+b)/\sqrt{12},\qquad v_b^2=u_b=(1+b)/2,\\
M_aq&=v_\alpha q\bar v_b=(3+\alpha)q(3-b)/12,\\
s_a(q)&=q\cdot M_aq=(9+\alpha\cdot(qb\bar q))/12 .
\end{aligned}
$$

因 $b^2=-3$，两侧因子都是单位四元数，双侧作用保持 $Q$，逆地址为 $a^{-1}=(-\alpha,-b)$。内积公式由乘积取实部得到，故 $1/2\le s_a(q)\le1$。守卫 $0 < s_a(q) < 1$ 恰好剔除固定槽 $\alpha q=qb$，每个 $b$ 至多剔除一个 $\alpha$。$1/2$ 和 $2/3$ 都合法。计数始终分开全部 $64$ 个地址，即使后继重合也如此。[两平面分解](appendix-a-native-factor-halving.md#ou-factor-half-midpoints)区分逐因子对半与状态球面中点。原门 $M_a^2$ 的相融度是 $3s_a-2$，其守卫不同。分块时逐步检查，两个地址可以不同，块上不再加原门守卫。

**固定有地址的边流。** 沿用[共用权的输入](appendix-h-native-weight-canonicality.md#ou-native-weight-data)。令 $H_0$ 为八个带符号坐标单位与十六个各坐标为 $\pm1/2$ 的赫尔维茨单位组成的群，$G=(H_0\times H_0)/\{\pm(1,1)\}$ 双侧作用。设 $d$ 为 $q$ 的最小正公分母，$\nu_p$ 为素数赋值，$m=\nu_3(d)$，$d_0=d/(2^{\nu_2(d)}3^m)$。由[轨道高度与相融度计数](appendix-a-native-factor-halving.md#ou-factor-half-height)，$Gq$ 上最小分母为 $h(Gq)=d_0 3^m$。取

$$
\begin{aligned}
Z_0&=\sum_{q\in Q}h(Gq)^{-6},\qquad \mu(q)=h(Gq)^{-6}/Z_0,\\
c(q)&=d_0^{-6}/((400/3)Z_0).
\end{aligned}
$$

每个高度为 $h$ 的轨道可选一个坐标绝对值不超过 $h$ 的分子向量，且至多含 $288$ 点。因此该高度至多有 $288(2h+1)^4$ 点，$0 < Z_0 < \infty$。合法槽上写 $e(s)=\max(0,-\nu_3(s))$，令

$$
F(s)=
\begin{cases}
27^{-e(s)} & e(s)\ge1,\\
74/9 & e(s)=0,\ s\ne1/2,\\
148/9 & s=1/2 .
\end{cases}
$$

本原分子范数平方为 $d^2$，故上述计数只用偶层 $j=2m$。零层以 $1/2$ 的双倍权补回固定槽，正偶层在 $e=j+1,j,j-1$ 分别有 $36,24,4$ 槽。于是

$$
\begin{aligned}
D_F(q)&=\sum_{a\ \mathrm{legal}}F(s_a(q))\\
&=\begin{cases}
48/27+16(74/9)&j=0,\\
(36/27+24+4\cdot27)27^{-j}&j\ge2
\end{cases}\\
&=(400/3)3^{-6m}.
\end{aligned}
$$

合法地址上的 $L(q,a)=c(q)F(s_a(q))$ 行和即 $\mu(q)$。下文禁用槽的质量与概率直接置零，不在那里计算权。正逆矩阵的元素都在 $\mathbb Z[1/6]$ 中，故 $d_0$ 双向不增，从而不变。反向配对保持相融度和逐地址的 $L$。令 $I$ 为实际达到的合法相融度集，$r_s=\sum_{q,a:\,s_a(q)=s}L(q,a)$。这是可数集 $I$ 上处处正的概率律。

**只抽一次标记。** 经典黎曼猜想的定理 [@thm-ou-ch03-imported-rh] 给出非平凡零点的写法 $1/2+i\gamma_\ell$。令 $\ell\in\mathcal O$ 遍历[全部零点出现项](appendix-a-native-factor-halving.md#ou-factor-half-product)，正负分别列出，按解析重数逐槽编号。共轭保持消失阶。配对的交错级数在 $1/2$ 处为正，因子 $1-\sqrt2$ 非零，故该处无零点。[计重数的零点计数](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-premises)另给出可数无穷多个出现项及无界的绝对高度，$0 < |\gamma_\ell| < \infty$。临界线定位本身不提供这一计数。

任取 $\sum_\ell p_\ell=1$ 且每个 $p_\ell>0$ 的先验，固定 $0 < \kappa < \infty$，令 $z_\ell=\kappa|\gamma_\ell|$。两个指标集可数，两个概率边际处处正，矩阵 $s^{z_\ell}$ 的每项有限且正。[双边际存在性](appendix-a-native-factor-halving.md#ou-factor-half-margins)、[唯一性](appendix-h-native-weight-canonicality.md#ou-native-weight-unique)和[有限矩形穷竭](appendix-h-native-weight-canonicality.md#ou-native-weight-limit)遂给出唯一的缩放表

$$
T_{s\ell}=A_s B_\ell s^{z_\ell},\qquad
\sum_\ell T_{s\ell}=r_s,\quad\sum_s T_{s\ell}=p_\ell .
$$

有限正因子只差互逆的常数倍。任择 $\ell_0$，[归一化](appendix-h-native-weight-canonicality.md#ou-native-weight-ray)为 $B_{\ell_0}=1$，在 $I$ 上取 $w(s)=F(s)A_s/r_s$，在 $(0,1)$ 其余点取一。因 $I$ 可数，这是博雷尔函数。只用它在 $I$ 上的正比例类。对 $0\le z < \infty$，令

$$
\begin{aligned}
D_z(q)&=\sum_{a\ \mathrm{legal}} w(s_a(q))s_a(q)^z,\\
K_z(q,a)&=w(s_a(q))s_a(q)^z/D_z(q)\quad(a\ \mathrm{legal}).
\end{aligned}
$$

每行分母有限且正。[平稳提升](appendix-h-native-weight-canonicality.md#ou-native-weight-lift)把同一条边的质量按标记分配。写 $s=s_a(q)$，则

$$
\begin{aligned}
E(q,a,\ell)&=L(q,a)T_{s\ell}/r_s=c(q)B_\ell w(s)s^{z_\ell},\\
\Pi(q,\ell)&=\sum_a E(q,a,\ell)=c(q)B_\ell D_{z_\ell}(q)>0 .
\end{aligned}
$$

按行和对标记求和得 $L$。固定标记，先按 $s$ 汇总边再用列和得 $p_\ell$。非负性允许换序。反向保持 $E$，故终点与标记也服从 $\Pi$，且 $E/\Pi=K_{z_\ell}$。同一倾斜参数下，$B_\ell/p_\ell=1/\sum_s A_s s^{z_\ell}$ 相同，转移核也相同，因而整条路径的条件律相同。各标签与各自质量依然保留。

指令时刻的平稳律记为 $\mathbb P$。先按 $p$ 抽一次 $\ell$，再按 $\Pi(\cdot,\ell)/p_\ell$ 抽初态，全程保留 $\ell$。沿 $q_{i+1}=M_{a_i}q_i$，从给定 $q_0$ 起的合法字与初态、标记的联合质量为

$$
\Pi(q_0,\ell)\prod_{i=0}^{n-1}K_{z_\ell}(q_i,a_i).
$$

末端求和用行归一，首端求和用平稳性，故柱集相容，在可数坐标空间上确定双向平稳律。这里使用全律，无高度矩条件或有限截断。无记忆对照律 $\mathbb P_0$ 从 $\mu$ 出发，逐步使用

$$
\begin{aligned}
\pi_q(\ell)&=\Pi(q,\ell)/\mu(q),\\
\bar K(q,a)&=L(q,a)/\mu(q)
=\sum_\ell\pi_q(\ell)K_{z_\ell}(q,a).
\end{aligned}
$$

这就是以 $F$ 为权的零倾斜行。反向配对保证平稳。两律忘掉标记后，整个 $(q_i,a_i,q_{i+1})$ 同分布，包括由它决定的半步因子和时长。混合用的是**起点后验** $\pi_q$，每步重抽无条件先验通常会改变它。

**若让零点按出现次数等权，能选定整条历史吗？** 在 $0<|\gamma_\ell|\le T$ 内保留两种符号，按解析重数逐项等分。每次截断都固定 $L$ 及其重叠边缘 $r$，用当次先验和有限正增益 $\kappa_T$ 重新标定共用权。[零点计数极限定理](appendix-h-native-zero-counting-limit.md#thm-ou-apph-native-zero-counting-limit)说明，隐去一次抽取的标记后，平稳历史律弱收敛当且仅当 $T\kappa_T$ 在 $[0,\infty]$ 中收敛。零极限给出这里的诊断律。有限正极限保留每个合法地址，无穷极限下整条路径只用一个重叠值，因而会出现[带符号回返的六环分量](appendix-h-native-zero-counting-limit.md#ou-native-zero-cycle)。三种情形的单边律相同，下面的 $22$ 步制备却能用[第一条键完全对齐的概率](appendix-h-native-zero-counting-limit.md#ou-native-zero-preparation)把它们区分开。

## H.7.2 一条历史给出六个格点和七条链路 {#sec-ou-apph-native-box}

对实坐标取

$$
\begin{aligned}
H(a+bi+cj+dk)&=\begin{pmatrix}a+bi&c+di\\-c+di&a-bi\end{pmatrix},\\
\chi(q)&=H(q)e_2 .
\end{aligned}
$$

$i,j$ 的像平方都是 $-I_2$，顺序相乘得 $k$ 的像，逆序则变号。因此 $H$ 保乘法，$H(\bar q)=H(q)^\dagger$，$\det H(q)=|q|^2$。由第二列得 $\operatorname{Re}(\chi(q)^\dagger\chi(r))=q\cdot r$ 及 $\chi(lq)=H(l)\chi(q)$。

时序段 $[i,j)$ 的最后一个因子放在最左边。逐步代入，右侧取共轭后也给出同样次序，

$$
\begin{aligned}
l_{ji}&=v_{\alpha_{j-1}}\cdots v_{\alpha_i},\\
r_{ji}&=v_{b_{j-1}}\cdots v_{b_i},\qquad
q_j=l_{ji}q_i\bar r_{ji}.
\end{aligned}
$$

空段取单位元，反向取逆。在开边界 $3\times2\times1$ 盒中省略恒为零的末坐标，依次取

$$
(x_0,x_1,x_2,x_3,x_4,x_5)=
((0,0),(1,0),(2,0),(2,1),(1,1),(0,1)).
$$

给每个格点一次性赋予带符号单位标签 $q_{\rm site}$。以固定半径 $\rho>0$（单位选择为一）给出[H.6.2](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-pair)的总四元数 $h(x)$ 及双重态 $\phi_x$，

$$
\begin{aligned}
q_{\rm site}(x_j)&=q_{2j},\qquad h(x)=\rho q_{\rm site}(x),\\
\phi_x&=\chi(h(x))=\rho\chi(q_{\rm site}(x)).
\end{aligned}
$$

若段 $[i,j)$ 从格点 $y$ 的标签 $q_i$ 通到 $x$ 的标签 $q_j$，取

$$
U_{xy}=(I_3,H(l_{ji}))\in G_6=S(U(3)\times U(2)).
$$

左因子给弱输运，色与圆群代表元取单位，右因子仍在格点关系里。半径没有另行抽样。用一条含 $22$ 条指令的历史制备全部最近邻键。

- 五条树边 $x_j\to x_{j+1}$ 用 $[2j,2j+2)$，$0\le j\le4$。
- $x_5\to x_0$ 在 $q_{16}=q_0$ 时用 $[10,16)$，否则反走树段 $[0,10)$。
- $x_4\to x_1$ 在 $q_{16}=q_8$ 且 $q_{22}=q_2$ 时用 $[16,22)$，否则反走树段 $[2,8)$。

两项检验都比较带符号的端点，各自决定是否回退。反向链路取逆，每条无向键按 H.6 的约定存一次。重复使用一段会引入依赖，但即使三条键相交，公共格点仍只有一个场值。不丢弃任何历史，第一条键始终用 $[0,2)$。

记此映射为 $\Psi$。博雷尔场事件 $B$ 的概率是

$$
\sum_{\ell,q_0}\ \sum_{a_0,\ldots,a_{21}\ \mathrm{legal}}
\Pi(q_0,\ell)
\left(\prod_{i=0}^{21}K_{z_\ell}(q_i,a_i)\right)
\mathbf1_{\{\Psi\in B\}} .
$$

内和逐步检查合法性。把记录坐标纳入指示函数即可保留完整的有限带标记记录。对照律改用 $\mu,\bar K$ 并去掉标记。记录集可数，映射可测，柱集公式保证归一，多条字落到同一场时质量相加。

**换标架。** 上述代表元在参考标架中定义。局部换标架 $k_x=(V_x,W_x)\in G_6$ 后用 $W_x\phi_x$ 和 $k_xU_{xy}k_y^{-1}$。群乘法保证变换相容，公共格点的取值一致。由此得到协变制备，也可把概率推到规范轨道上。参考标架中的有理字母表无须在任意连续变换下封闭，这个构造也不主张代表元测度本身规范不变。

沿定向路径 $P:y\to x$ 把后经过的链路左乘，内部标架抵消。即使接缝用的是同一带符号标签的不同出现位置，逐段代入仍给出

$$
\begin{aligned}
q_{\rm site}(x)&=l_P q_{\rm site}(y)\bar r_P,\\
X_P&=\rho^{-2}\operatorname{Re}(\phi_x^\dagger W(U_P)\phi_y)
=\operatorname{Re}r_P .
\end{aligned}
$$

这里 $W$ 取弱块。第一式在参考标架中成立，与 $l_P q_{\rm site}(y)$ 作实内积，利用单位共轭保持实部，即得第二式。故 $X_P$ 规范不变，反走也不变。它在 $[-1,1]$ 内，取 $1$ 或 $-1$ 当且仅当 $r_P$ 相应为 $1$ 或 $-1$，即两单位列经输运后相同或相反。单条指令总给出 $\sqrt3/2$。

## H.7.3 完全对齐的概率与物质响应 {#sec-ou-apph-native-separation}

取 $X=X_{x_0\to x_1}$，$\mathcal A=\{X=1\}$。在中间态 $q$ 只读右地址，得到向量

$$
\begin{aligned}
f_z(q,b)&=\sum_\alpha K_z(q,(\alpha,b)),\\
\bar f(q,b)&=\sum_\ell\pi_q(\ell)f_{z_\ell}(q,b).
\end{aligned}
$$

两者都是八项全正的概率向量。同一状态上把左右符号同时反转，守卫与相融度都不变，所以 $f_z(q,b)=f_z(q,-b)$，$\bar f$ 也有此对称性。

要在物质迹上检验 $\mathcal A$，取 [H.6.6](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-response) 的单代静态模型。用单位配对强度、$g>0$、实跃迁系数 $t$、复汤川参数 $y_\nu,y_e,y_u,y_d$ 和复惰性马约拉纳参数 $\mu_{\rm M}$。时间链路为恒等，普通循环闭合，源为零，取Gauss 投影前完整镜像壁的归一化迹。其对数记为 $F_M$，$M$ 是正整数切片数或精确演化的 $\infty$，约定 $1/\infty=0$。对已经制备好的背景，只用独立实振幅 $p_x,p_y$ 乘两个端点的场列，其余数据包括 $\mu_{\rm M}$ 和全部链路保持不动。取 $\mathcal R=[p_xp_y]$ 提取原点泰勒系数，或取 $\mathcal R F=\tfrac14\sum_{a,b=\pm1}ab F(a,b)$。写

$$
\begin{aligned}
m_1&=|y_\nu|^2+|y_e|^2+3|y_u|^2+3|y_d|^2,\\
K&=t^2m_1\rho^2/12,\qquad K_M=K(1+2/M^2).
\end{aligned}
$$

这里 $K_M$ 是响应系数，和带状态、地址自变量的核分开使用。下文证明中给出统一的解析半径 $R$。

::: {.theorem #thm-ou-apph-native-gauge-higgs-preparation title="持续零点标记与谱希格斯响应" status="written-proof" proof="pf-ou-apph-native-gauge-higgs-preparation" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.7.3, persistent zero marks and the spectral Higgs response" request="https://github.com/the-omega-institute/trureturing-requests/issues/2218"}
在 H.7.1 与 H.7.2 的两种制备下，对全部出现项上处处正的任意先验、任意有限正增益和任意固定 $\rho>0$，两律在指令时刻有相同的带符号逐地址单边律，且 $\mathbb E X=\mathbb E_0 X=3/4$。但

$$
\begin{aligned}
\Delta&=\mathbb P(\mathcal A)-\mathbb P_0(\mathcal A)\\
&=\sum_{q\in Q}\mu(q)\sum_{b\in\mathcal B}
\operatorname{Var}_{\pi_q}\big(f_{z_\ell}(q,b)\big)>0 .
\end{aligned}
$$

按 $X=1/2,2/3,5/6,1$ 的次序，两律的质量差为 $(\Delta,-\Delta,-\Delta,\Delta)$。若 $K>0$，且独立的逆温度满足

$$
0 < \beta\le R/2,\qquad 24(\log 2)\beta^2 < K R^6,
$$

则第一条键上，对每条历史、上述两种探针及所有 $M$ 同时有

$$
\mathbf1_{\{\mathcal R F_M>(11/12)\beta^4 K_M\}}
=\mathbf1_{\mathcal A}.
$$

因此物质响应越过该阈值的概率增量恰为 $\Delta$。
:::

::: {.proof #pf-ou-apph-native-gauge-higgs-preparation}
**在中间态反走一步。** 给定 $(q_1,\ell)=(q,\ell)$，反向入地址 $a_0^{-1}$ 与出地址 $a_1$ 是从 $K_{z_\ell}(q,\cdot)$ 独立抽的两次。事实上，连同中间态和标记，取值 $a,a'$ 的联合质量为

$$
\begin{aligned}
&E(M_aq,a^{-1},\ell)K_{z_\ell}(q,a')\\
&=\Pi(q,\ell)K_{z_\ell}(q,a)K_{z_\ell}(q,a').
\end{aligned}
$$

对照律在 $q$ 处用 $\mu,\bar K$ 同样分解。把这两个右地址记为 $B=-b_0$ 和 $B'=b_1$。若 $d_{\rm Ham}$ 数出不同的坐标，则

$$
\begin{aligned}
X&=\operatorname{Re}(v_{b_1}v_{b_0})
=(9+B\cdot B')/12\\
&=1-d_{\rm Ham}(B,B')/6 .
\end{aligned}
$$

四个值都能出现。完全对齐只要求 $B=B'$，左地址除合法外没有附加条件，状态也无须返回。给定 $q,\ell$，该事件概率为 $C_q(z_\ell)=\sum_b f_{z_\ell}(q,b)^2$。对照律给定 $q$ 则给出 $\sum_b\bar f(q,b)^2$。前者按 $\pi_q$ 混合再相减，最后按 $\mu$ 求和，即得方差恒等式。有界概率与非负求和保证各步成立。

单独把 $B'$ 换成 $-B'$ 保持条件律，将 $X$ 送到 $3/2-X$。故两个外侧值各占相同质量，两个内侧值平分余量，混合前均值已是 $3/4$。这给出所列质量差及标量分布间的全变差距离 $2\Delta$。

**何时相等。** 一行的贡献为零，当且仅当 $f_{z_\ell}(q,\cdot)$ 在该行后验支撑上为常向量。总差为零当且仅当每个正质量中间态都满足这一条件。本构造中每行后验都覆盖全部出现项。支撑上的倾斜参数无界时，行条件等价于所有右地址的合法相融度直方图相同。

为证这一点，令 $n_b(s)$ 数出右地址为 $b$、相融度为 $s$ 的合法 $\alpha$，$n(s)=\sum_b n_b(s)$。若分量恒为 $h_b$，则

$$
\sum_s (n_b(s)-h_b n(s))w(s)s^{z_\ell}=0 .
$$

固定行只有有限个底数。除以最大底数的 $z_\ell$ 次幂，沿支撑令 $z_\ell\to\infty$，较小项全消失。依次剥去最大项，由权为正得 $n_b(s)=h_b n(s)$。对每个 $b$，把 $\alpha$ 取负恰好配对固定槽和 $1/2$ 槽。若有一个固定槽，因每个 $h_b>0$，所有 $b$ 都有 $1/2$ 槽，从而各有一个固定槽。因此各直方图总数同为七或同为八，$h_b=1/8$。反过来，直方图相同使任意倾斜下右地址都均匀。在 $q=1$，每个 $b$ 对应的 $5/6,2/3,1/2$ 槽数确为 $3,3,1$。

**严格性。** 取[全局时钟比较](appendix-a-native-factor-halving.md#ou-factor-half-global-clock)中的 $q_*=(2+i+2j)/3=M_{(+++,--+)}1$。写 $u=i+2j$，用纯虚四元数乘法得 $g_b=9q_* b\bar q_*=-b+2(u\cdot b)u+4u\times b$，故 $s=(81+\alpha\cdot g_b)/108$。逐项代入有

$$
\begin{array}{c|r|c}
 b & g_b & \|g_b\|_1\\ \hline
 +++ &(13,7,-5)&25\\
 ++- &(-3,15,-3)&21\\
 +-+ &(5,-7,-13)&25\\
 +-- &(-11,1,-11)&23
\end{array}
$$

其余四项取反。全部 $64$ 槽合法，每个 $b$ 有唯一最大化地址 $\alpha=\operatorname{sgn}(g_b)$。只有范数和为 $25$ 的四个 $b$ 达到 $53/54$。取 $b=++-$，$f_z(q_*,b)$ 在有限 $z$ 下为正，但分子至多是固定常数乘 $(102/108)^z$，分母至少是 $w(53/54)(106/108)^z$，故此分量趋于零。任取出现项 $\ell$，可选足够高的出现项 $v$ 使 $f_{z_v}(q_*,b) < f_{z_\ell}(q_*,b)/2$。方差等于独立抽两次后差的平方均值的一半，保留两种次序便有

$$
\begin{aligned}
\Delta &\ge \mu(q_*)\pi_{q_*}(\ell)\pi_{q_*}(v)\\
&\quad{}\times(f_{z_\ell}(q_*,b)-f_{z_v}(q_*,b))^2>0 .
\end{aligned}
$$

这里只用有限和的极限选出两个有限倾斜值，没有无穷倾斜的转移。

若把缩放延至只有一个有效倾斜值 $z_0$ 的情形（包括零增益），直接分解并用唯一性得 $T_{s\ell}=r_sp_\ell$，$w(s)$ 正比于 $F(s)s^{-z_0}$，各条件行都是 $\bar K$。此时忘掉标记后两律在每个字上相同。单靠正负号或重数标签不能改变倾斜值。限制支撑时后验方差判据仍精确，但直方图论证要用无界性。

严格增量对全支撑先验没有统一正下界。固定 $\ell_0$，到后验均值的均方距离不超过到 $f_{z_{\ell_0}}$ 的均方距离，而两概率向量的平方距离至多为二。因此一行的方差和至多为 $2(1-\pi_q(\ell_0))$。按 $\mu$ 积分得 $\Delta\le 2(1-p_{\ell_0})$。把任一全支撑律以任意小的正权重混入 $\ell_0$ 的点质量，即可使此上界趋零。

**把场代入一代物质迹。** 取 [H.6.1](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-slots) 的两块定义空间 $V,W$，$R_{16}=\wedge^2(V\oplus W)\oplus(V\oplus W)^*\oplus\mathbf1$，计入自旋后 $L_{32}=R_{16}\otimes I_2$。令 $\epsilon=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$。用该节的酉映射 $P$，将负分级的左粒子与共轭右粒子送到有序槽 $(Q_{\rm quark},u^c,d^c,L_{\rm lep},e^c,\nu^c)$，圆群荷以 $6Y$ 计为 $(1,-4,2,-3,6,0)$。在色基 $e_i$ 和弱基 $f_a$ 下，$f_a\otimes e_i$ 送到 $e_i\wedge f_a$，反上夸克 $i$ 送到循环次序的 $e_j\wedge e_k$，反下夸克 $i$ 送到 $e_i^*$，轻子列 $v$ 送到弱对偶空间的 $\epsilon v$，末两槽分别取 $f_1\wedge f_2$ 和 $1$。这是约化特征为一的覆盖。

按 [H.6.2 的实结构与自旋单态](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-pair)，令

$$
\begin{aligned}
H_\phi&=(\epsilon\bar\phi,\phi)=H(h),\\
X_D&=H_\phi\operatorname{diag}(y_\nu,y_e)\\
&\quad{}\oplus(H_\phi\operatorname{diag}(y_u,y_d)\otimes I_3),\\
S&=\begin{pmatrix}0&X_D\\X_D^T&\bar\mu_{\rm M}\Pi_\nu\end{pmatrix},\\
D(\phi,\mu_{\rm M})&=(P S P^T)\otimes\epsilon .
\end{aligned}
$$

$\Pi_\nu$ 选出第一个右坐标。狄拉克算子与实结构复合后得到的对称矩阵与自旋反对称矩阵作张量积，给出斜对称的 $D$。场变为 $W(k)\phi$ 时，$D$ 变为 $L_{32}(k)D L_{32}(k)^T$。配对范数为 $\|D\|_2^2=\sum_{i < j}|D_{ij}|^2=\operatorname{tr}(D^\dagger D)/2$。酉性消去 $P$，自旋迹抵消二分之一，两个非对角块贡献相同。再作实极化即得

$$
\begin{aligned}
\|D(\phi,0)\|_2^2&=2m_1\|\phi\|^2,\\
\operatorname{Re}\langle D(\phi,0),D(\psi,0)\rangle_2
&=2m_1\operatorname{Re}(\phi^\dagger\psi).
\end{aligned}
$$

惰性项与非对角块正交，给范数平方另加 $|\mu_{\rm M}|^2$。

**静态迹。** 盒中 $N=6$，$E_{\rm box}$ 为七条无向边。按[H.6.3](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-trace)的站点字典序、槽序、自旋 $0,1$ 排列 $32N$ 个模式。在其外代数上用外乘产生算子 $c^\dagger$ 和伴随 $c$，$\{c_i,c_j^\dagger\}=\delta_{ij}I$，$\{c_i,c_j\}=0$，$\tau_F=2^{-32N}\operatorname{Tr}$。二进制字 $s$ 长 $2p$，全字与前半的 $1$ 的个数分别为 $|s|,l$。取

$$
\begin{aligned}
T_p(s)&=\mathbf1_{|s|=p}K_p^*(-1)^l l!(p-l)!,\\
K_6^*&=36,\qquad K_2^*=1,\\
w_{16}(s)&=T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16}).
\end{aligned}
$$

最后一式用长十六的字。每条边取 $y=x+\hat i$，故第一键若按此储存，链路就是原路径方向的逆。定义

$$
\begin{aligned}
A_x&=\sum_s w_{16}(s)\prod_{i=1}^{16}c^\dagger_{xi,s_i},\\
B_x^\dagger&=\sum_{i < j}D(\phi_x,\mu_{\rm M})_{ij}c^\dagger_{xi}c^\dagger_{xj},\\
V_x&=-g(A_x+A_x^\dagger)+B_x^\dagger+B_x,\\
h_{xy}&=c_x^\dagger L_{32}(U_{xy})c_y+\mathrm{h.c.},\\
\mathcal H&=\sum_x V_x+t\sum_{xy\in E_{\rm box}}h_{xy},\\
Z_\infty&=\tau_F(e^{-\beta\mathcal H}).
\end{aligned}
$$

首行按槽递增相乘，第二行指标含自旋，$B_x$ 为伴随，配对项不除以单态归一因子。$\mathrm{h.c.}$ 表示加上伴随。

依[H.6.4 的切片次序](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-gates)，有限 $M$ 时取 $\delta=\beta/M$，

$$
\begin{aligned}
\mathcal D&=\left(\prod_e^{\rm ordered}e^{-\delta t h_e/2}\right)
\prod_x e^{-\delta V_x/2},\\
Z_M&=\tau_F((\mathcal D^\dagger\mathcal D)^M),\qquad F_M=\log Z_M .
\end{aligned}
$$

按轴和较小坐标的奇偶分成六个匹配，固定顺序，先作用的放右边。跃迁门是单体门的外幂提升。每片场相同，时间输运恒等，普通迹闭合，[插入源与相干源](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-insertions)均为零。实振幅下门可逆，切片与精确迹都正。按 H.6.3，换标架由各站 $L_{32}$ 直和的外幂提升作酉共轭，故两种迹和响应均不变。

**从系数到统一误差。** 盒有限、开边界、二分，空间链在 $G_6$ 中，背景静态。于是 [@thm-ou-apph-h16-spectral-higgs-response] 给出相邻两站的展开

$$
\mathcal R F_M=\beta^4 K_M X_{y\to x}+\mathcal E_M .
$$

反向有同一实缩并，非邻站四阶系数为零。在 H.6.6 的四模式计算中，三种循环次序的归一化迹为 $1/8,1/8,-1/8$，按时间层求和后每个方向的权为 $(1+2/M^2)/48$。加上共轭方向得到除以 $24$ 的实配对内积，两个非对角块使分母化为 $12$。取 $\log Z_M$ 时符号为正。相对精确演化的因子在一片、五片、精确极限分别是 $3,27/25,1$。两个原生半步制备的是**一条相邻键**。

固定盒与物质参数，取

$$
\begin{aligned}
C_*={}&32|t||E_{\rm box}|+2gN\sum_s|w_{16}(s)|\\
&+2N\left(|\mu_{\rm M}|+\sqrt{\binom{32}{2}\,2m_1}\,\rho\right),\\
R={}&\log(3/2)/C_*\qquad(C_*>0).
\end{aligned}
$$

在 $D(\phi,0)$ 的严格上三角元上用柯西–施瓦茨不等式和配对范数，即得与单位标签无关的根式。惰性配对只出现一次。每个单项式范数至多为一。键的单体跃迁矩阵在两端点上平方为恒等、迹为零，故 $\pm1$ 各有 $32$ 个，按占据数求和得 $\|h_e\|=32$。两个半层的时间权重合为一，所以 $C_*$ 控制任意切片数及精确演化按时间份额绝对值加权的生成元范数和。

先在实参数下把伴随写成厄米门的反序乘积，再让正反序使用同一复参数。每个振幅复线性乘整个厄米狄拉克配对项，湮灭部分也乘同一个振幅。由矩阵指数级数绝对收敛，迹关于 $\beta,p_x,p_y$ 整解析，以上界在 $|p_x|,|p_y|\le1$ 仍成立。若 $C_*=0$，所有生成元都为零。否则由归一化迹的范数界，$|\beta|\le R$ 上有

$$
|Z_M-1|\le e^{|\beta| C_*}-1\le1/2 .
$$

在 $\beta=0$ 取零的对数分支由级数得 $|F_M|\le\log 2$。两振幅单位圆上的柯西积分以及绝对权重和为一的符号和都保留此界。H.6.6 已证六阶以下除四阶外的响应项全消失，故在 $\beta$ 圆上用柯西估计并求几何级数得

$$
|\mathcal E_M|\le(\log 2)\frac{(|\beta|/R)^6}{1-|\beta|/R},
\qquad |\beta| < R .
$$

在固定有限数据下，此界对历史、标架、先验、增益和切片数一致。

**两种极限。** 在同一复延拓中，一片乘积与 $e^{-\delta\mathcal H}$ 的常数项及一次项相同。两边从二次起的尾和给出差的范数上界 $(|\delta|C_*)^2e^{|\delta|C_*}$。每个因子范数至多为 $e^{|\delta|C_*}$，逐个替换 $M$ 个因子，乘积之差至多为 $(|\beta|C_*)^2 e^{|\beta|C_*}/M$。在上述迹圆盘上沿线段积分，对数的利普希茨常数至多为二，故再作同一振幅提取也收敛到精确响应。只要 $|\beta|\le R$，有界性便允许在两种时钟及各条件概率律下取期望。另将余项界除以 $\beta^4$，当 $\beta\to0$ 时它一致趋零。这里不取体积极限。

**读回事件。** $K>0$ 恰要求 $t\ne0$、$\rho>0$ 且至少一个汤川耦合非零。定理的逆温度条件给出

$$
|\mathcal E_M|\le 2(\log 2)\beta^6/R^6
 < \beta^4 K/12\le\beta^4 K_M/12 .
$$

完全对齐时归一化响应严格大于 $11/12$。否则 $X\le5/6$，加上误差仍严格小于 $11/12$。故无等号歧义，逐背景的指示函数恒等，取概率即得结论。
:::

先在每个背景上取响应，再检验或平均。这里没有对背景平均后的迹取对数再求导。两种响应均值有相同的首项，不能据此断言完整均值相等。

**施加高斯约束后，越阈频率还能保留吗？** 把 H.7.2 的六个固定半径取向与七条链路一同量子化，[正规高斯约束态定理](appendix-h-native-gauss-finite-energy.md#thm-ou-apph-native-gauss-finite-energy)表明，两种制备的完整轨道律都集中在同一个零测的有限集上。对每条记录先将局部化密度按标架平均，再按原记录律混合、开平方，就得到有限动能的物理纯态。此时完全对齐的概率为零，但原生的 $1$ 与次大值 $5/6$ 之间有间隔。只要正宽度满足该定理的式 (3)，两种探针在任意正整数切片数和精确演化下，对每条记录都几乎必然保留原来的越阈判决，因而持续标记的严格超额也保留下来。

## H.7.4 在原始时钟上读同一事件 {#sec-ou-apph-native-clock}

把当前指令记为第零条，连同下一条组成第一块。令 $\tau_i=-\log s_{a_i}(q_i)$，在年龄 $0\le v < \tau_0$ 内保持当前起点，右端切换。平稳性、逐逆地址平衡及[合法字双向不爆炸](appendix-a-native-factor-halving.md#ou-factor-half-words)使两律都适用[平稳悬挂](appendix-a-native-factor-halving.md#ou-factor-half-suspension)。它们有相同的全局平均时长

$$
\bar\tau=\sum_s r_s(-\log s)\in(0,\log 2).
$$

这是因为 $0 < \tau_i\le\log 2$，而大于 $1/2$ 的相融度有正质量。年龄区间上取 $\mathbb P(d\omega)\,dv/\bar\tau$，对照律同理。积分消去年龄，对任意不显含年龄的有界历史读数 $Y$ 有

$$
\begin{aligned}
\mathbb E_{\rm raw}Y&=\mathbb E(\tau_0Y)/\bar\tau,\\
\mathbb E_{\rm raw}Y-\mathbb EY
&=\operatorname{Cov}(\tau_0,Y)/\bar\tau,\\
\mathbb EY&=\frac{\mathbb E_{\rm raw}(Y/\tau_0)}
{\mathbb E_{\rm raw}(1/\tau_0)} .
\end{aligned}
$$

即使时长可趋零，末式分母仍为 $1/\bar\tau$，分子绝对可积。标记质量变为 $p_\ell\mathbb E(\tau_0\mid\ell)/\bar\tau$。若先逐标记归一再混合，则会按构造保留 $p$。这里用**当前整条指令的时长**，不用剩余时间、两条的总时长或弧上插值。

**固定中间态与标记。** 给定 $q_1=q,\ell$，简写 $f_b=f_z(q,b)$。令

$$
\begin{aligned}
d_b(z)&=\sum_{\alpha:\,(\alpha,b)\ \mathrm{legal}}
 K_z(q,(\alpha,b))(-\log s_{(\alpha,b)}(q)),\\
d(z)&=\sum_b d_b(z)>0 .
\end{aligned}
$$

反向保持相融度，故 $\tau_0$ 正是反向入槽在 $q$ 的时长。按时长加权只改变独立两次中的入槽，其右地址律变成 $d_b/d$，出槽仍为 $f_b$。**固定同一个 $w$** 对有限行求导，分子导数除以分母为 $-d_b$，分母对数导数为 $-d$，故 $f_b'=d f_b-d_b$。在 $z=z_\ell$，

$$
\begin{aligned}
&\mathbb P_{\rm raw}(\mathcal A\mid q_1=q,\ell)
 -\mathbb P(\mathcal A\mid q_1=q,\ell)\\
&=\frac{\sum_b d_b f_b}{d}-C_q(z)
=-\frac{C_q'(z)}{2d(z)} .
\end{aligned}
$$

这里没有对随 $\kappa$ 变化的缩放表求导。两钟的条件概率相等当且仅当 $C_q'(z)=0$，在 $q=1$ 对任意 $z$ 成立。时长加权保留正负对称，条件对齐均值仍为 $3/4$。

在 $q_*$，对所有足够大的支撑倾斜值，**上述条件差严格为负**，起始阈值可依赖 $w$。由 H.7.3 的表，对达到最大底数的四个右地址 $b$，向量 $g_b$ 各坐标的绝对值按某种次序排列为 $(13,7,5)$。任意两个这样的向量都可由带符号的坐标置换相互变换。把同一置换作用于 $\alpha$，便在八个左地址组成的集合上得到一个双射，且内积 $\alpha\cdot g_b$ 不变。全部 $64$ 槽都合法，故这四个右地址对应的相融度多重集相同。各槽按同一规则 $w(s)s^z$ 加权，分母同为 $D_z(q_*)$，所以四个右地址等概率。记组外右地址的总概率为 $h(z)$，则组内每个 $f_b=(1-h(z))/4$，从而

$$
C_{q_*}(z)=(1-h(z))^2/4+\sum_{b\ \mathrm{outside}}f_b^2 .
$$

组外最大底数 $104/108$ 出现两次，全行最大底数 $106/108$ 出现四次。上下两个有限和各除以自身最大底数的 $z$ 次幂，得

$$
\begin{aligned}
h(z)&\sim\frac{2w(104/108)}{4w(106/108)}(104/106)^z,\\
h'(z)/h(z)&\longrightarrow\log(104/106) < 0 .
\end{aligned}
$$

第二个极限要单独计算。每个和的对数导数是各底数对数的加权平均，权集中到最大项，两者相减即得。又因 $d,d_b/f_b$ 均在 $[0,\log 2]$ 中，$|f_b'|\le(\log 2)f_b$，故组外平方和导数绝对值至多为 $2(\log 2)h^2$。于是 $C_{q_*}'(z)/h(z)\to-\tfrac12\log(104/106)>0$。任意高的出现项在两钟后验下都有正的逐项质量。

**混合后的两种比较。** 恢复行指标 $d_q$，原始时钟的中间质量为 $\Pi(q,\ell)d_q(z_\ell)/\bar\tau$。故

$$
\begin{aligned}
&\mathbb P_{\rm raw}(\mathcal A)-\mathbb P(\mathcal A)\\
&=\bar\tau^{-1}\sum_{q,\ell}\Pi(q,\ell)
\left[(d_q(z_\ell)-\bar\tau)C_q(z_\ell)
-\tfrac12 C_q'(z_\ell)\right].
\end{aligned}
$$

时长和导数界保证绝对可和。由单边律相同，对照律在 $q$ 处的原始入地址概率正比于 $\bar d_b(q)=\sum_\ell\pi_q(\ell)d_b(z_\ell)$。把 $\sum_b d_b f_b$ 的后验均值减去 $\sum_b\bar d_b(q)\bar f(q,b)$，再按全局平均时长归一，得

$$
\begin{aligned}
&\mathbb P_{\rm raw}(\mathcal A)-\mathbb P_{0,{\rm raw}}(\mathcal A)\\
&=\bar\tau^{-1}\sum_q\mu(q)\sum_b
\operatorname{Cov}_{\pi_q}(d_b(z_\ell), f_{z_\ell}(q,b)).
\end{aligned}
$$

指令时刻的严格增量与大倾斜下的条件负号都不能给这两个整体差定号。在 H.7.3 的严格界内，同一指示函数恒等式把本节全部时钟结论传给物质响应事件。

## H.7.5 同一盒中的回路与中心符号 {#sec-ou-apph-native-loops}

闭路 $P$ 在 $y$ 带符号返回，故

$$
l_P=q_{\rm site}(y)r_P\overline{q_{\rm site}(y)}
=\rho^{-2}h(y)r_P\overline{h(y)} .
$$

这里用总四元数及其共轭时必须除以 $\rho^2$。弱块的半迹在换标架下不变，参考标架下为 $\operatorname{Re}l_P=X_P$，而 $l_P$ 未必是单位元。

**同时实现两个不交换的回路。** 从 $1$ 出发，每个树块取合法地址 $(+++,---)$ 及其逆。树上所有标签为 $1$，链路为恒等。任取 $\alpha$，选 $\delta\ne\pm\alpha$，依次走

$$
(\alpha,\delta),\quad(\alpha,-\delta),\quad
(\delta,\alpha),\quad(-\delta,\alpha).
$$

前两步合为 $(u_\alpha,1)$，后两步合为 $(1,u_\alpha)$，总提升是 $(u_\alpha,u_\alpha)$，回到 $1$。第一步移动 $1$。若第二步固定，其逆必固定两步终点 $u_\alpha$，由 $u_\alpha$ 与 $\alpha$ 交换便有 $\delta=-\alpha$。第三步固定 $u_\alpha$ 要求 $\delta=\alpha$，第四步的逆固定 $1$ 要求 $-\delta=\alpha$。故四步全合法。在 $1$ 再补一对合法互逆步即得六步。这里直接实现了[合法字的提升](appendix-a-native-factor-halving.md#ou-factor-half-words)。

两条额外段依次取 $\alpha=+++$ 与 $\alpha'=+-+$ 的六步字，两个端点检验都通过。把弱矩阵认作单位四元数，记 $C=u_\alpha$，$D=u_{\alpha'}$。以 $x_1$ 为基点，用下标表示站点，右方格 $1,2,3,4,1$ 的积是 $D$，左方格 $1,4,5,0,1$ 的积是 $CD^{-1}$。两积交换当且仅当 $C,D$ 交换，然而 $CD-DC=(\alpha\times\alpha')/2\ne0$。两回路的群交换子只受共同基点处的共轭作用，其弱块实半迹严格小于一，因为实部为一的单位四元数只能是单位元。交换行走次序会改变矩阵，尽管迹的循环性使两个次序的迹相同。

**另换一条中心链路。** 在同一规则下保留树字，第二条额外段走三对互逆步。第一条额外段比较三对互逆步与六次重复 $(+++,---)$。等距性使每步相融度保持 $1/2$。因每个 $v_b$ 的角为 $\pi/6$，$v_b^6=-1$。两种提升分别为 $(1,1)$ 与 $(-1,-1)$，双侧算子相同，都带符号返回。所有站点列同为 $\rho e_2$，只有第一条额外链路从 $(I_3,I_2)$ 变成 $(I_3,-I_2)$。它的对齐度和左方格的弱半迹都从 $1$ 变为 $-1$。H.7.3 的展开在这条键上给出首项 $\pm\beta^4 K_M$，在该节严格界内两响应异号。每条展示的完整字在任一标记下都有正概率，全局原始时钟下亦然。两个回路始终取自同一条历史。

**局部和全盒能恢复哪些符号。** 若双侧作用恒等，在 $1$ 处即得 $l=r$，再由 $l$ 与所有四元数交换得核 $\{(1,1),(-1,-1)\}$。只反转一侧因子则反转带符号终点。主半步字确定了算子会遗忘的提升。H.6.1 的覆盖

$$
(A_3,A_2,z)\longmapsto(z^{-2}A_3,z^3 A_2)
$$

以两块均为恒等为条件，核为 $(z^2 I_3,z^{-3} I_2,z)$，$z^6=1$。上例的两个弱中心值在 $G_6$ 中不同。局部弱中心换标架会同时改变本站列和所有关联链，保持 $X_P$。把全部状态同时取负保持高度、相融度、守卫、带符号更新与两项端点检验，故保持概率律。它使所有列取负、链路不变，正是全局弱中心变换。

在**固定一条链路**时，若独立地只保留两个端点的实符号类 $\{q,-q\}$，翻转一端就使实配对变号，非零时无法据这两个类确定配对。对本制备支撑上的**整个盒**，若保留全部链路和各站的实符号类，则任选树根的符号后，每条树边都有 $X\ge1/2>0$。两个子端代表元给出相反的配对，恰好一个为正。沿树递推便恢复全部相对符号，只余共同翻转。上一个中心比较改变了一条链路，双侧算子或伴随表示的弱回路都看不出该变化。

**霍普夫读数和切向输运。** 固定轴的霍普夫读数 $q i\bar q$ 在双侧字后成为 $l q(\bar r i r)\bar q\bar l$。它对一切初始右相位 $q\mapsto q e^{it}$ 不变，当且仅当 $\bar r i r=\pm i$，因为与 $i$ 交换的纯虚单位只能沿该轴。即使满足下降条件，霍普夫读数也分不开上面的两个中心提升。若只按端点比 $q_{\rm site}(x)\overline{q_{\rm site}(y)}$ 输运，则沿任何闭路逐项相消为恒等。[《量子计算的几何直觉》附录 E.6](https://github.com/the-omega-institute/trureturing-books/blob/13d502ecd799698cb051e864f6b054642b21760d/books/quantum-geometry/zh/appendix-e-s06-spacetime-gauge-and-thermodynamics.md#L9-L27) 区分状态空间的运动学和乐与时空格点输运。这里的空间关联是对状态轨道另加的选择。

对原算子 $A=M_a^2$，有理半脉冲 $(2I+2A-A^2)/3$ 正好是 $M_a$。它在固定平面上为恒等，在转动平面上由 $A^2+A+I=0$ 化为 $I+A$，即[转过 $\pi/3$](appendix-a-native-factor-halving.md#ou-factor-half-midpoints)。六次重复的双侧作用在所有向量上恒等，弱提升却为 $-I_2$。所得多边形沿短边的切向和乐还用到另一种联络。

**八分体检验。** 把六次重复的地址改为 $(---,-++)$。记这一步为 $M$，$p=1$，$h=Mp$。此时 $s=p\cdot h=2/3$，$p\cdot M^2p=0$，六步都合法，弱积仍为 $-I_2$，$M^6=I$。仅为比较，在实坐标中从 $p$ 到 $h$ 的短边切向平移是下式在切空间上的限制，

$$
T=I+J+J^2/(1+s),\qquad J=hp^T-ph^T .
$$

它在边平面内把 $p$ 转到 $h$，逐点固定正交补。沿短大圆弧，单位切向量的导数沿法向，正交补内的常向量也平行，故确为平行移动。各步为 $M^j T M^{-j}$，相消后总积为 $(M^{-1}T)^6$。$M^{-1}T$ 固定 $p$。固定与转动两平面给 $\operatorname{tr}M^{-1}=3$，两个秩一项给 $\operatorname{tr}(M^{-1}J)=1-p\cdot M^2p=1$。由

$$
J^2=s(hp^T+ph^T)-hh^T-pp^T
$$

得 $\operatorname{tr}(M^{-1}J^2)=-s$，故 $\operatorname{tr}(M^{-1}T)=3+1/(1+s)=18/5$。去掉固定法向及三维切向旋转的固定轴，余下 $2\cos\theta=8/5$。若阶有限，此有理数作为单位根与其逆之和必为代数整数，从而是整数，矛盾。故其六次幂即切向返回也有无穷阶，且

$$
\cos(6\theta)=2(4(4/5)^3-3(4/5))^2-1=-11753/15625 .
$$

H.7.2 的空间链路不使用这项切向输运。

**回到同一个旋子时，弱输运还剩多少自由度？** 让 H.7.1 的历史继续运行，每次精确回到初始有理旋子 $q$ 时读出累积左因子。条件 $l=q r\bar q$ 仍允许[首次回返输运](appendix-h-native-return-haar.md#thm-ou-apph-native-return-haar)在 $\mathrm{SU}(2)$ 中稠密。依赖于 $q$ 的同余条件使两条不同轴上的旋转幂满足共轭约束，逐步选取合法地址又能避开提前回返。固定零点标记后，各回返段独立同分布，其输运每次从左边乘入。对所有满支撑出现项先验和有限正增益，累积输运随回返次数增加弱收敛到 Haar 概率。按起点后验 $\Pi(q,\ell)/\mu(q)$ 混合各固定标记的结果，以及直接使用诊断链，都得到同一极限。

**在哪一步能读出标记的持续性？** 从 $q$ 沿任一合法地址 $a$ 到 $x$，随即沿逆地址返回。两种制备走第一步的概率相同。设 $f_\ell=K_{z_\ell}(x,a^{-1})$，则由逐标记的逆行对称性，持续律走完这两步的概率比诊断律高出 $\mu(x)\operatorname{Var}_{\pi_x}(f_\ell)/\mu(q)$，且差值严格为正。两步都走完时，累积左因子却恰为单位元。[带符号回返的观测定理](appendix-h-native-return-observer.md#thm-ou-apph-native-return-observer)证明这一差值，并说明如何从同一条历史各段的首地址几乎必然识别所保留的有效倾斜参数。

**哪种制备给下一步留下更多不确定性？** 单看当前旋子，两律对下一地址作出相同预测。若保留标记，过去的地址会更新对标记的后验，因而能改善预测。[路径熵率定理](appendix-h-native-path-entropy-selection.md#thm-ou-apph-native-path-entropy-selection)在指令时刻固定整个带地址边流 $L$。在所有相容的平稳历史律中，只有诊断律达到最大条件路径熵率。持续律的熵率差恰为 $I(\kappa|\gamma_\ell|;a_0\mid q_0)$，严格大于零。故按此准则选择的律在 H.7.3 中完全对齐的概率较低。

## H.7.6 判据的边界与物理输入 {#sec-ou-apph-native-scope}

[H.6.7 的边界](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-scope)在这里仍适用。

- 任一被测列为零（包括延至 $\rho=0$）或汤川耦合全零时，至少一个振幅消失。若 $t=0$，各站偶算子在分立占据因子上作用，迹相乘，对数相加。以上情况即使保留惰性项，混合响应也恒为零。零半径时归一化对齐度无定义。单站盒没有不同端点的键。
- 实缩并为零或两站不相邻使四阶项消失，不能推出各阶全消失。固定弱块仅改色块也不改变这一阶。另加单站标量势或纯链标量能量，迹对数减去相应能量乘 $\beta$，混合响应不变。负对数使符号反转，热自由能将对数响应乘 $-1/\beta$。$g=0$ 时首项仍成立，故不能用它诊断十六次相互作用。狄拉克配对强度若改乘实数 $\lambda$，系数乘 $\lambda^2$，范数界中相应配对项按 $|\lambda|$ 缩放。
- 在 $\beta=0$，普通归一化迹为一，响应为零。若插入宇称，偶奇维数相等使该处迹为零，对数展开失效。一般时间输运无正性保证。此处没有延至时变制备、Gauss 投影或零切片。误差容限取等或超出充分范围时，严格判据不作判断。

给定原生边流、先验、增益与制备映射，H.7.2 的联合律就确定了固定背景物质读数的分布。区别两律的是无界的支撑绝对高度与正的共用权所产生的后验波动。无标记场不能据此辨认逐个重数槽或正负号，也不能据此把黎曼零点谱与所有其他标记模型区分开。缩放、连通响应和这里的推论属于模型内的书面论证。H.6 引用的谱恒等式与[《量子计算的几何直觉》附录 E.7](https://github.com/the-omega-institute/trureturing-books/blob/13d502ecd799698cb051e864f6b054642b21760d/books/quantum-geometry/zh/appendix-e-s07-intermediate-hypotheses-audit.md#L5-L18) 中的条件性运动学结果各有自己的验证范围。

以上阈值逐个背景应用。若先把普通物质迹按指令时刻的制备律平均，再取对数，纯链能量也可能改变各背景的相对权重。[附录 H.8](appendix-h-native-annealed-response.md) 沿用不另加标量能量的原迹，考察两种读法在第一条树边上何时才能分辨这两律。

本制备给出受限像中的静态弱链与指定半径的场列。空间格点律、分块、嵌入、半径、物理先验与增益、能量和时间换算、共同真空及独立的四维规范动力学均待物理选择。[主联络与刚度公设](https://github.com/the-omega-institute/trureturing-books/blob/13d502ecd799698cb051e864f6b054642b21760d/books/quantum-geometry/zh/ch39-s11-af-gut-arc-field-grand-unification.md#L9-L51)仍是模型输入。此处没有把热迹等同于振荡配分和。

[第 15 章的四问](ch15-unified-verdict-and-open-roadmap.md)仍为 $4/4$ 模型见证、$0/4$ 第一性推导。一个无事后拟合的共同作用量须确定规范耦合与重阈值匹配、绝对尺度、希格斯质量和电弱层级。它须恰好选出三代手征费米子，并给出严格局域、规范不变、无倍增子的四维相互作用测度。同一真空的可迁移味动力学须涵盖重部门反馈、轻子和中微子混合，以及保护质子的紫外六维算符系数。洛伦兹极限须给出无质量自旋二、牛顿归一化，并在控制电弱势和截断依赖下非循环地导出微小正宇宙学常数。
