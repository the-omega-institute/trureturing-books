# 按零点计数后，先平均物质迹还能看出单次标记吗？ {#sec-ou-apph-native-counting-annealed-law}

能。保持同一条原生边流，把一次抽到的零点标记用于整条历史，或每步用源点后验重新混合，两者在第一条键上的平均对齐度都是 $3/4$。但沿左方格另三条边绕行时，截断高度与增益的乘积趋于无穷会使前者的平均对齐度**严格更小**。因此，在先平均再取对数的原物质迹中，除竖直匹配在先的单片外，两种混合探针都能在六阶读出差异。证明要把两次带符号的回返检验放在一起算，还要控制所有分母和重叠值的总贡献。

## 1. 问题与定理 {#sec-ou-apph-counting-annealed-theorem}

下文沿用[原文的问题与定理](https://github.com/the-omega-institute/trureturing-books/blob/9c96d603246682f3a0492ff3e78660c885d1456b/books/omega-unification/zh/appendix-h-native-counting-annealed-law.md#L5-L57)和[完整证明](https://github.com/the-omega-institute/trureturing-books/blob/9c96d603246682f3a0492ff3e78660c885d1456b/books/omega-unification/zh/appendix-h-native-counting-annealed-law.md#L59-L655)的节号与式号。

前置结果见 [Books 的这一版](https://github.com/the-omega-institute/trureturing-books/tree/13ff624588c011397bd9cda531ff7b1769835210/books/omega-unification)。用[零点计数定理 §§1–4](appendix-h-native-zero-counting-limit.md#sec-ou-apph-native-zero-experiment)的重标定律 $P^\lambda$，$\lambda=\lim T\kappa_T$，以及源点后验诊断律 $P_\star$。在指令时刻用 [H.7.2](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-box) 的 $22$ 步制备和 [H.8.1](appendix-h-native-annealed-response.md#sec-ou-apph-annealed-theorem) 的原读数。记

$$
\begin{aligned}
X&=X_{01},\qquad Y=X_{0\to5\to4\to1},\\
U&=X_{05},\qquad V=X_{12}+X_{14},\\
D(\lambda)&=\delta E Y,\qquad \Xi(\lambda)=\delta\operatorname{Cov}(U,V),\\
G_M^{\mathcal R}(\lambda)&=\mathcal R\log E_{P^\lambda}Z_M-
                              \mathcal R\log E_{P_\star}Z_M .
\end{aligned}
\tag{1}
$$

$X_P$ 是探测前沿路径 $P$ 输运的双重态内积实部除以 $\rho^2$，$\delta$ 取持续律减诊断律。只在 $x_1,x_0$ 把场柱分别乘以实幅度 $p_x,p_y$。$\mathcal R$ 取原点的 $[p_xp_y]$，或取 $\frac14\sum_{a,b=\pm1}ab\,f(a,b)$。$Z_M$ 是一代、配对强度为一、保留相互作用的 $192$ 模归一化普通迹。时间链为恒等，无插入、无源、不加标量能，在 Gauss 投影前取迹。要求两律共用与历史无关的

$$
\rho,g>0,\quad t\in\mathbb R\setminus\{0\},\quad \mu_{\rm M}\in\mathbb C,\quad
m_1=|y_\nu|^2+|y_e|^2+3|y_u|^2+3|y_d|^2>0
$$

及同一组复 Yukawa 参数。要检验的断言是

> 对每个实际的正极限乘积（含无穷）、每组允许的固定物质数据、每个允许的匹配次序以及每个正整数切片数或精确演化，两种探针在 $\beta=0$ 附近都满足 $\mathcal R\log E_{P^\lambda}Z_M=\mathcal R\log E_{P_\star}Z_M$。

::: {.theorem #thm-ou-apph-native-counting-annealed-law title="零点计数律在平均物质迹中的分离" status="written-proof" proof="pf-ou-apph-native-counting-annealed-law" repository="https://github.com/the-omega-institute/trureturing-books" source="§1, Question and theorem, lines 5–57" request="https://github.com/the-omega-institute/trureturing-requests/issues/2350"}
此断言为假。令 $\mathcal H$ 为 $24$ 个 Hurwitz 单位，$\mu$ 为原生源点边缘，则

$$
D(\infty)<-\mu(\mathcal H)/25000 .
\tag{2}
$$

$D,\Xi$ 在 $[0,\infty]$ 连续，在有限处实解析，在乘积零处均消失且可作偶解析延拓。$D$ 在 $(0,\infty)$ 至多有有限多个零点。对 $\lambda\ge10^9$ 有 $D(\lambda)<-\mu(\mathcal H)/50000$。这是充分界，未断言为最优阈值。

令 $v=M^{-2}$，精确演化取 $v=0$。在正向跃迁半步中，按实际作用顺序比较含 $01,45$ 的水平匹配和含 $05,14,23$ 的竖直匹配，另一水平匹配可穿插。对所有上述数据，

$$
\begin{aligned}
d_M&=\begin{cases}
(2+5v+8v^2)/240 &\text{水平在先},\\
(1-v^2)/120 &\text{竖直在先},
\end{cases}\\
G_M^{\mathcal R}(\lambda)
 &=-\beta^6 t^4 m_1\rho^2 d_M D(\lambda)
   +\beta^8 H_M^{\mathcal R}(\lambda)+O(\beta^9).
\end{aligned}
\tag{3}
$$

只要 $D(\lambda)\ne0$，除竖直在先的单片外，两种探针、全部次序及片数（含精确演化）都从六阶分开，且在同一个充分小的正 $\beta$ 区间内符号为 $-\operatorname{sgn}D(\lambda)$。固定物质数据后，$10^9\le\lambda\le\infty$ 可共用该区间。竖直在先的单片六阶项恒为零，须看 §7 的完整八阶项及必要时的更高阶。这里不预设 $\Xi$ 在正乘积上非零。

例如，取非空的右闭等计数截断，$\kappa_T=1$，$\rho=g=t=1$，$\mu_{\rm M}=0$，$y_e=1$，其余 Yukawa 参数为零。取水平在先的一片，$m_1=1$，$d_1=1/16$。两种原读数之差在极限的六阶系数都严格大于 $\mu(\mathcal H)/400000$。下文也证明有限截断向这个结论的传递。即使只问有限正乘积，取 $\kappa_T=10^9/T$ 也给出两种六阶系数都严格大于 $\mu(\mathcal H)/800000$ 的反例。

在非空的实际截断上，以 $P_T$ 替代 (1) 中的 $P^\lambda$。若 $T\kappa_T\ge10^9$ 且 $\eta=\sup_{0\le x\le1}|N(Tx)/N(T)-x|\le10^{-9}$，则同样有 $\delta E Y<-\mu(\mathcal H)/50000$。对本例的物质数据，在这些截断上及 $10^9\le\lambda\le\infty$ 的极限律下，只要 $0<\beta\le10^{-39}$，除竖直在先的单片外，所有次序和片数（含精确演化）的两种读数之差都严格大于 $\beta^6\mu(\mathcal H)/(128\cdot100000)$。
:::

::: {.proof #pf-ou-apph-native-counting-annealed-law}
证明先把绕行损失拆为一项回返差与一项非负的桥方差。对无穷乘积，最小重叠在单位群上的贡献与诊断读数很接近。严格余量来自同时算入经过分母三再回到单位的两类路径，并对其余部分作双侧控制。最后再把这个符号送入原迹。

<a id="ou-counting-annealed-law"></a>

**2. 两个边缘、一个标记与两次接合**

在带符号的 $Q=S^3\cap\mathbb Q^4$ 上用 Hamilton 四元数。$\alpha,b$ 各取八个虚符号三元组 $\pm i\pm j\pm k$，$64$ 个有序地址 $a=(\alpha,b)$ 分别计数，后继重合也保留。逐步取

$$
v_b=(3+b)/\sqrt{12},\quad u_b=v_b^2=(1+b)/2,\quad
q'=M_aq=v_\alpha q\bar v_b,\quad s=q\cdot q'=(9+\alpha\cdot(qb\bar q))/12 .
$$

每步用主半步及严格守卫 $0<s<1$。这只删去固定槽，保留 $1/2$，平方后不另设守卫。把最小分母写为 $2^j3^m d_0$，$(d_0,6)=1$。记 $h=3^m d_0$，$Z_0=\sum_Q h^{-6}$，$\mu(q)=h^{-6}/Z_0$，$e=\max(0,-\nu_3(s))$。在合法地址上使用

$$
\begin{aligned}
F(s)&=\begin{cases}
27^{-e}&e\ge1,\\
148/9&s=1/2,\\
74/9&\text{其余},
\end{cases}\\
D_F(q)&=(400/3)3^{-6m},\qquad
L(q,a)=\frac{d_0^{-6} F(s)}{(400/3)Z_0},\qquad
r_s=\sum_{q,a:\,s_a(q)=s} L(q,a).
\end{aligned}
\tag{4}
$$

非法槽质量为零。[分母与重叠计数](appendix-a-native-factor-halving.md#ou-factor-half-height)在此用偶层 $2m$，因为本原分子的范数为分母平方。它给出 $\sum_a F=D_F$（只和合法槽），$0<Z_0<\infty$。逆地址 $(-\alpha,-b)$ 保持 $s,d_0$，故 $L$ 可逆，源点边缘为 $\mu$。

经典 RH [@thm-ou-ch03-imported-rh]（Levent Alpöge 的证明出处见[序言第 0.2 节](README.md#sec-ou-0-2)）只提供 $1/2+i\gamma_\ell$ 的位置。[零点计数定理 §2](appendix-h-native-zero-counting-limit.md#ou-native-zero-rank)另用共轭重数相同、无零纵坐标，以及按解析重数的正纵坐标右闭计数

$$
N(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right)+\frac78+O(\log T).
$$

该处已处理端点重数和并列秩。空截断没有概率律。$0<|\gamma_\ell|\le T$ 的每个带符号出现项各取 $p_\ell=1/(2N(T))$。每次以有限正 $\kappa_T$ 重新求 $T_{s\ell}=A_s B_\ell s^{\kappa_T|\gamma_\ell|}$，边缘为 $r_s,p_\ell$。所有出现的行列边缘严格为正，核在 $[2^{-T\kappa_T},1]$，故该处引用的两边缘存在性和[唯一性](appendix-h-native-weight-canonicality.md#ou-native-weight-unique)适用。共同权重为 $F(s)A_s/r_s$，不能固定旧因子。

取一次均匀秩 $u\in(0,1)$ 和独立公平符号。截断时令 $p(s\mid u)=T_{s\ell}/p_\ell$，其中该符号内的秩为 $\lceil N(T)u\rceil$。由[计数定理 §§3–4，式 (3)–(9)](appendix-h-native-zero-counting-limit.md#ou-native-zero-columns)，在极限取

$$
p(s\mid u)=
\begin{cases}
A_s^\lambda s^{\lambda u}/\sum_t A_t^\lambda t^{\lambda u}
       &\lambda<\infty,\\
\mathbf1_{J_s}(u)&\lambda=\infty,
\end{cases}
\quad
J_s=\left(\sum_{t<s}r_t,\sum_{t\le s}r_t\right).
\tag{5}
$$

有限时 $\sum_s A_s^\lambda=1$ 且 $\int p(s\mid u)\,du=r_s$。无穷时这些区间的并有全测度。两端及其余零测集上的选择不影响混合。对每一列用

$$
L_u(q,a)=L(q,a)p(s\mid u)/r_s,\quad
\pi_u(q)=\sum_a L_u(q,a),\quad K_u(q,a)=L_u(q,a)/\pi_u(q)
\tag{6}
$$

的正行，零行不贡献。每列的流可逆，总质量为 $\sum_s p(s\mid u)=1$，所以 $\pi_u$ 平稳。按列积分得 $\int L_u\,du=L$ 与 $\int\pi_u\,du=\mu$。给定源点的秩后验为 $\pi_u(q)\,du/\mu(q)$，用它混合各行得到 $K_\star=L/\mu=F/D_F$。在无穷列内只在指定重叠的所有可用槽上均匀转移。把秩积分还原为按 $s$ 分层时，该层的**未归一化**边流恰为 $L\mathbf1_{\{s_a=s\}}$。

六个点在开盒 $3\times2\times1$ 上依次为 $(0,0),(1,0),(2,0),(2,1),(1,1),(0,1)$，略去末坐标。第 $j$ 点取 $\rho H(q_{2j})e_2$，$H$ 为 H.7.2 的四元数矩阵。在 $[i,j)$ 上让 $l_{ji},r_{ji}$ 分别为 $v_\alpha,v_b$ 的后步在左乘积，反向取逆。链为 $(I_3,H(l_{ji}))$，$q_j=l_{ji}q_i\bar r_{ji}$。树边依次取两步。把 $0,2,8,10,16,22$ 分出的右乘积记为 $A,B,C,D,E$，无自变量的 $D$ 表示段乘积。令

$$
I=\mathbf1_{\{q_{16}=q_0\}},\qquad
J=\mathbf1_{\{q_{16}=q_8,\ q_{22}=q_2\}} .
$$

$5\to0$ 在 $I=1$ 时用 $[10,16)$，否则反走 $[0,10)$。$4\to1$ 在 $J=1$ 时用 $[16,22)$，否则反走 $[2,8)$。两次都比较带符号端点。按 [H.8.2 第 1–2 步](appendix-h-native-annealed-response.md#sec-ou-apph-annealed-proof) 在各点换架 $H(q_{2j})^\dagger$，两种接合均满足端点方程。弱链化为 $H(r)$，场柱化为 $\rho e_2$。故

$$
\begin{aligned}
X&=\operatorname{Re}A,\\
Y&=\operatorname{Re}[(\bar B+J(E-\bar B))\bar C(CBA+I(\bar D-CBA))],\\
U&=\operatorname{Re}[CBA+I(D-CBA)],\\
V&=X_{12}+\operatorname{Re}[B+J(E-B)] .
\end{aligned}
\tag{7}
$$

七个右输运组成元组 $\xi$，取共同的有限指标集，大小 $b_*\le4\cdot8^{22}$。对每个元组取

$$
\omega(\xi)=\int_0^1\sum_{q_0,a_0,\ldots,a_{21}}
\mathbf1_{\{\text{元组}=\xi\}}\pi_u(q_0)
\prod_{i=0}^{21}K_u(q_i,a_i)\,du ,
\tag{8}
$$

诊断律改用 $\mu,K_\star$。求和保留全部合法记录。有限时每条合法记录有正质量，无穷时恰有恒重叠的合法记录有正质量。一个元组只要有一条正质量原像就有正质量，其余保留零权。计数定理的有限窗口全变差收敛直接给出 (8) 的收敛。

<a id="ou-counting-annealed-bridges"></a>

**3. 两座桥与六步旋转**

固定一列或用诊断律。把源点质量记为 $\pi$，行记为 $K$，可以在闭合部分上用未归一化质量。令 $r=\sqrt3/2$。同时反转两个三元组的符号保持行权，故给定过去，下一步左右因子的均值均为 $r$。依次从最后一步取期望，普通 $n$ 步右乘积的条件均值为 $r^n$，特别是 $E X=r^2$。逐词则有 $\operatorname{Re}(v_{b'}v_b)=(9-b'\cdot b)/12\in[1/2,1]$。

先把 (7) 中的 $J$ 置零。绕行相对直接键的损失为 $I(X-\operatorname{Re}(DCB))$。在 $J=1$ 上，固定 $q_2=y,q_8=q_{16}=x,q_{22}=y$、前两步和 $[8,16)$。由 Markov 分解及可逆性，反向的 $[2,8)$ 和正向的 $[16,22)$ 为独立同分布的 $x\to y$ 六步桥。反向时质量比只依赖端点，归一化后消去。设 $\bar B,E$ 的共同条件均值为 $m_{xy}$。若 $I=1$，$J$ 对 $Y$ 的修正中含 $(E-\bar B)\bar C\bar D$，条件均值为零。若 $I=0$，则含 $(EB-1)A$，条件均值为 $(|m_{xy}|^2-1)A$。所以总损失为

$$
r^2-EY=E[I(X-\operatorname{Re}(DCB))]
       +E[J(1-I)X(1-|m_{xy}|^2)] .
\tag{9}
$$

这里期望按概率写，乘上总质量即得未归一化版本。特别是第二项非负。相同的桥交换给出 $EV=r^2+r^6$。

为精确估计 (9)，在正质量状态上引入实矩阵 $P$ 和四元数矩阵 $Q_b$，后者下标表示整条右因子序列的单步权，不固定某个三元组。写

$$
\begin{aligned}
P_{xy}&=\sqrt{\pi_x/\pi_y}\sum_{a:x\to y}K(x,a),\\
(Q_b)_{xy}&=\sqrt{\pi_x/\pi_y}\sum_{a:x\to y}K(x,a)\bar v_b,\\
R_n&=\operatorname{Re}(Q_b^n),\quad p_n(x)=(P^n)_{xx},\quad
c_n(x)=(Q_b^n)_{xx}.
\end{aligned}
\tag{10}
$$

矩阵在列上左乘。两者均自伴，$c_n$ 为实数，$|(Q_b^n)_{xy}|\le(P^n)_{xy}$。乘积中的共轭把次序还原为后步在左的乘积再取逆。可把四元数左乘看成四维实算子，以下四元数迹取对角实部之和，等于实算子迹的四分之一。正半定矩阵取逐项实部仍在实向量上正半定。

把 (9) 两项分别写成 $\sum_x\pi_x A_x,\sum_y\pi_y B_y$，第一项按 $q_0=x$，第二项按 $q_2=y$ 分组。令 $p_j^*=\sup_x p_j(x)$，在当前闭合部分取上确界。拼接路径得到

$$
\begin{aligned}
A_x&=(R_2 P^{14}-P^2 R_{14})_{xx},\\
B_y&=\sum_x p_8(x)\left((P^6)_{xy}^2-|(Q_b^6)_{xy}|^2\right)\\
   &\qquad\cdot\left(r^2-\sqrt{\pi_x/\pi_y}\,(R_2)_{yx}\right),\\
0&\le B_y\le r^2p_8^*(p_{12}(y)-c_{12}(y)).
\end{aligned}
\tag{11}
$$

确实，从 $q_2=y$ 开始，$y\to x\to x\to y$ 三段的联合质量为 $\pi_y(P^6)_{yx}p_8(x)(P^6)_{xy}$，两桥的平方根因子抵消。条件均值的模为 $|(Q_b^6)_{xy}|/(P^6)_{xy}$，不可达对直接取零贡献。最后的括号从 $y$ 逆读前两步，减去落到 $x$ 的部分，因 $X\ge1/2$ 而介于零和 $r^2$ 之间。用 $p_8^*$ 控制回返因子后，前一括号按 $x$ 求和给出两个十二步对角元之差。

**一致范数界。** 有 $\|P\|\le1,\ \|Q_b\|\le r$。前者由平稳性与 Jensen 不等式得出。对后者，固定一个地址及其逆。$M_a^6=1$，因为 $v_\alpha^6=v_b^6=-1$。它在固定平面的正交补上转过 $\pi/3$（见[半步的两个平面](appendix-a-native-factor-halving.md#ou-factor-half-midpoints)），故移动点给出六循环。沿循环 $s,d_0$ 不变，(6) 或诊断律的边质量在两个方向都相同。去掉 (10) 的平方根即在 $\ell^2(\pi)$ 上工作。在每个循环的等权内积中，乘 $\bar v_b$ 的移位 $S$ 为酉且 $S^6=-1$。所以 $(S+S^*)/2$ 的谱在 $[-r,r]$。若每条有向边质量为 $w$，这个循环对二次型贡献的算子就是 $w(S+S^*)$。按逆地址对及循环各计一次，各点的局部平方范数权重 $2w$ 之和正好是 $\pi_x$。先对有限支撑向量计算再延拓，即得范数界。这个论证保留地址重数。

以下小数均为精确有理界。省略对角元的 $x$，有

$$
-0.07p_2\le A_x\le(1+r^{12})p_2,\qquad
0\le B_x\le r^2 p_2^*p_2,\qquad p_2\le1/2 .
\tag{12}
$$

每对逆地址等权且去向不同，故任一后继概率至多 $1/2$，从而两步回返也至多 $1/2$。偶次对角元 $p_{2k}$ 递减。$P^2/2\le R_2\le P^2$ 逐项成立。以 $\mathbf e_x$ 表示单位基向量，由自伴性有

$$
\begin{aligned}
|(P^2R_{14})_{xx}|
&\le r^{12}\|Q_bP^2\mathbf e_x\|\|Q_b\mathbf e_x\|
\le r^{12}\sqrt{p_6 p_2},\\
|(P^2R_{14})_{xx}|&\le\sqrt{p_4c_{28}}
\le r^6\sqrt{p_4p_{16}}.
\end{aligned}
$$

末步用 $Q_b^{28}\preceq r^{12} Q_b^{16}$。对 $P^2$ 在 $\mathbf e_x$ 的谱测度用 Hölder 得 $p_4\le p_2^{6/7}p_{16}^{1/7}$。令 $w=p_{16}/p_2$，则 $A_x/p_2\ge w/2-r^6 w^{4/7}\ge-(3/8)(27/56)^{7/3}>-0.07$，其中极小值由求导得到。可逆正行保证 $p_2>0$。这证明了 (12)。

<a id="ou-counting-annealed-levels"></a>

**4. 分母分层与重合的后继**

以下至 §6 把质量都除以 $\mu(\mathcal H)$，即令 $d_0=1,m=0$ 的总质量为一。每个 $d_0$ 独立封闭。在诊断律中，$m$ 的转移为

| 起点 | 降一层 | 同层 | 升一层 |
| --- | --- | --- | --- |
| $0$ | $0$ | $a_0=74/75$ | $\ell=1/75$ |
| $m\ge1$ | $0.81$ | $0.18$ | $0.01$ |

证明这个表，还须把重叠计数对应到目的层。在 $m=0$，$e=0$ 的逆槽也只能在零层。模三时 $q$ 可逆，$e=1$ 意味着 $\alpha$ 与 $qb\bar q$ 不平行，故 $\alpha q b$ 非零（看叉积）。分母增一层。在 $m>0$，按[正层的对齐计数](appendix-a-native-factor-halving.md#ou-factor-half-height)左乘轴单位并重标左三元组后，本原分子为 $P_0=\eta+3Z$，$\eta$ 为虚符号三元组。两边各以 $\pm\eta$ 为对齐。都不对齐时 $\alpha\eta b$ 模三非零，故升一层。确实，$\alpha\eta$ 的标量部非零，若 $\alpha\eta b=0$，由 $\alpha\eta\eta=0$ 得 $b$ 与 $\eta$ 成比例。这里对非零四元数 $z$，被 $z$ 左乘消去的虚向量构成全迷向子空间，因非零范数者可逆，三维非退化型的这种子空间至多一维。

恰一边对齐时 $e=2m$，按逆槽计数只能同层。两边对齐时，$9\mid |P_0|^2$ 给出 $\eta\cdot\operatorname{Im}Z\equiv1\pmod3$，故 $\eta Z\eta\equiv\eta\pmod3$。从而 $\eta P_0\eta\equiv0\pmod9$，$(3+\alpha)P_0(3-b)$ 也被九整除。每步和逆步至多增一层，故此时恰降一层。将 $36,24,4$ 个槽分别乘以 $e=2m+1,2m,2m-1$ 对应的 (4) 行权即得表中正层。零层用 $48$ 个 $e=1$ 槽和补偿后的 $16$ 个 $e=0$ 权重。

因此由可逆性，第一层与零层的质量比为 $4/243$，往后公比 $1/81$，所有正层合计为零层的 $1/60$。任一正层诊断点都有

$$
p_2\le0.81\ell+0.18^2+0.01\cdot0.81<0.052 .
\tag{13}
$$

**其余分母的总质量。** 设 $n=d_0>1$，$m=0$。这种点至多有 $24 n^2\prod_{p\mid n}(1+1/p)$ 个。给出计数证明，以免给尾部另加算术假设。$X_0=nq$ 是 Hurwitz 整数（四坐标全为整数或全为半奇整数），范数 $n^2$，在每个 $p\mid n$ 处本原。这由最小分母的二因子至多一个且偶分母时分子全奇得到。Hurwitz 整数对乘法与共轭封闭，可用基 $1,i,j,(1+i+j+k)/2$ 直接相乘验证。

对 $p^k\Vert n^2$，模 $p^k$ 用矩阵

$$
i\longmapsto\begin{pmatrix}0&1\\-1&0\end{pmatrix},\qquad
j\longmapsto\begin{pmatrix}a&b\\b&-a\end{pmatrix},
\qquad a^2+b^2=-1 .
$$

模 $p$ 的平方集与负一减平方集各有 $(p+1)/2$ 个元素，故有解。每次调整一个非零坐标的下一位即可提升。两个矩阵反交换，平方为负一，连同恒等和乘积给出基（在对称无迹部分用 $a^2+b^2$ 为单位）。故共轭为伴随矩阵，范数为行列式。$X_0$ 有单位元作元素且行列式为零，消元得到秩一的直和因子作为核。这样的直线有 $p^k+p^{k-1}$ 条，把本原向量的个数除以单位数即可。若 $X_0,Y_0$ 各处的核相同，则 $X_0\bar Y_0\equiv0\pmod{n^2}$，因为伴随矩阵的像在核内。因此 $X_0\bar Y_0/n^2$ 为 Hurwitz 单位，每组核至多给出 $24$ 个点。这就证明了计数界。

零层在所有 $d_0>1$ 上的质量因而小于 $0.00256$。具体地，令 $S_k=\sum_{(n,6)=1}n^{-k}$，展开素因子乘积并放宽到所有因子得上界 $S_4 S_5-1$。取 $n=1,5,7,11,13,17,19$，剩余两列分别以

$$
b^{-k}+\frac{b^{1-k}}{6(k-1)}\qquad(b=23,25)
$$

为上界，得到 $S_4<1.002155,\ S_5<1.000391$。

**零层的两步回返。** 当 $d_0>1$ 时，诊断律满足

$$
p_2\le a_0^2\,20/256+\ell\cdot0.81<0.087 .
\tag{14}
$$

模三的单位范数向量恰有 $24$ 个（一个或四个非零坐标），正好由 $\mathcal H$ 一一代表。左乘适当单位并相应旋转左地址后可令 $q=c+z\equiv1\pmod3$，$z$ 为虚部。$c,z$ 都非零，否则与同余或 $d_0>1$ 矛盾。零层内的槽此时为 $\alpha=\pm b$。按两种符号把后继写成

$$
A_b=v_bq\bar v_b,\qquad
B_b=\bar v_bq\bar v_b=\frac{c+z\cdot b}{2}
      +z-\left(\frac c2+\frac{z\cdot b}{6}\right)b .
$$

实部模三不同，故两类不重合。$A_b=A_{b'}$ 对不同三元组要求 $z$ 平行于 $3(b-b')-b'\times b$。每一无向轴只来自一对。确实，差一个符号时，把该位放在首位，写成 $(1,Y,Z),(-1,Y,Z)$，方向为 $(3,-Z,Y)$。差两位时写成 $(X,1,Z),(X,-1,-Z)$，方向为 $(0,3+XZ,3Z-X)$，末两坐标之比分别取 $\pm2,\pm1/2$。这里用循环置换移动指定坐标。差三位时得到体对角线。这三类互斥。最后一类恰为两个固定槽，删去它们并把相应两个 $B_b$ 的权重加倍。

不同的 $B_b$ 重合只可能在 $z\cdot b=-3c$ 上。相反的 $b$ 不会重合，其余情形由虚部中两条独立方向的系数都为零得到。这个平面至多含两个顶点。若有三个，含相邻点时平面沿一条边的方向，投影到其余两坐标后经过正方形两个角，因不过原点只能为面。若无相邻点也无对顶点，三条距离对应的符号差均为两位，法向为体对角线。前者给出 $10c^2=1$，后者给出 $28c^2=1$，均无有理解。当 $z$ 本身沿体对角线时，平面碰到顶点还可能有 $z$ 的各坐标为 $\pm c$，但与同余矛盾。因此有加倍时没有额外重合。

给定同层移动，权重以 $1/16$ 为单位。无删槽时后继重数的平方和至多 $16+2+2$，有删槽时为 $12+2\cdot4$。同层每点质量相等，故回返概率用平方和。加上经上一层的界即得 (14)。

<a id="ou-counting-annealed-units"></a>

**5. 单位群部分与诊断律**

以下先限 $d_0=1$。零层正是 $\mathcal H$。在单位 $x$ 上，$s=1/2$ 的八个槽各有 $\alpha=-xb\bar x$，后继为 $x\bar u_b$。其余合法槽为 $2/3,5/6$ 各 $24$ 个，均升一层。无穷乘积下最小重叠的单位部分质量为 $a_0$。用 $W$ 表示在单位上均匀右乘八个 $\bar u_b$ 的转移，$\mathcal U f(x)=xf(x)$。此部分的 (10) 为

$$
P=W,\qquad Q_b=Q_0=(W+\mathcal U^* W\mathcal U)/\sqrt3 ,
\tag{15}
$$

因 $\bar v_b=(1+\bar u_b)/\sqrt3$。

**单位群上的谱。** 按中心符号分偶奇函数。偶空间中，八元数群 $\{\pm1,\pm i,\pm j,\pm k\}$ 的三个陪集各自常值的子空间给出 $1,-1/2,-1/2$，其余九维给出零。确实，八个乘子平分到另两个陪集，各取四对对顶点中每对的一个。奇函数在每个陪集都是四个坐标的线性组合，因为四对点代表正交基。往另一个指定陪集的四个乘子的平均为 $1/2$（虚部四个符号向量之和为零）。故对每个坐标，三个系数之间的矩阵对角为零，非对角为 $1/4$。奇谱为 $1/2$ 四次，$-1/4$ 八次。陪集描述可由 $(1+i+j+k)/2$ 的共轭循环置换坐标、三次方为 $-1$ 直接得到。

$Q_0$ 在常数与 $\bar x$ 两条四元数直线上均有特征值 $r$。两线正交。其正交补上 $\|Q_0\|\le r/2$。事实上 $\mathcal U$ 交换奇偶，偶部去掉常数后 $W$ 的范围界为 $[-1/2,0]$，另一项为 $[-1/4,1/2]$。奇部去掉 $\bar x$ 后这两个界交换。相加再除以 $\sqrt3$ 即得所需界。

记 $C_0=(r^2-5r^{14}/4)/24$。用横线表示在单位上的等权平均，下标 $0$ 暂指 (15)。有

$$
\overline A_0\ge C_0-(r/2)^{14}/8>C_0-0.000002 .
\tag{16}
$$

因为 $R_2$ 正半定，且常值方向的特征值为 $r^2$，故 $\operatorname{tr}(R_2W^{14})\ge r^2$。在 $Q_0^{14}$ 的两条主线上，$W^2$ 的迹为 $1+1/4$，余项用 $\operatorname{tr}(W^2)/24=1/8$ 控制。这里及下文各迹按 (10) 后的约定。

由平移对称，$p_n$ 等于 $W^n$ 的平均迹。$W^6$ 正半定，其元至多为 $p_6=(1+6/64+8/4096)/24<0.046$。由 (11) 扣除 $R_2$ 一项时用这个最大值的平方乘以行和 $r^2$。再用 $p_8\ge(1+6/256)/24$、$p_{12}\ge1/24$ 和 $c_{12}\le2r^{12}/24+(r/2)^{12}$ 得

$$
a_0\overline B_0\ge
a_0 r^2\frac{1+6/256}{24}
\left(\frac{1-2r^{12}}{24}-(r/2)^{12}-0.046^2\right)>0.00077 .
\tag{17}
$$

**诊断律允许离开单位群。** 暂把 $d_0=1$ 内的 $\pi$ 归一化为概率。每个单位质量为 $p=(60/61)/24$，其他每点至多为 $p/729$。$P$ 的主向量为 $\sqrt\pi$，$Q_b$ 的两个主向量为 $\sqrt\pi,\sqrt\pi\,\bar x$，相应特征值为 $1$ 和 $r,r$。正交性来自带符号的对称质量。第二个四元数特征方程用 $\bar v_b\bar q'=\bar q\bar v_\alpha$ 及左右同时变号。记相应正交投影为 $\Pi,\Gamma$。有

$$
\|P-\Pi\|\le b_P=0.555,\qquad
\|Q_b-r\Gamma\|\le b_Q=0.51 .
\tag{18}
$$

将单位与正层分块。两个算子的单位块为 $a_0W,a_0Q_0$。相邻层的块范数至多为往返层概率乘积的平方根。事实上用原加权内积，对出边和用 Cauchy 不等式，再按逆边求和即可，四元数乘子不增模。因此两块间的范数至多 $\sqrt{0.81\ell}$，正层内部至多 $0.18+2\sqrt{0.01\cdot0.81}=0.36$，后者将上移、同层、下移三项分开。对正交于相应全局主空间的向量，记单位部分、正层部分范数为 $u,w$。前者投影到单位主空间的范数至多为 $w/\sqrt{60}$，因为两块上的主向量各自正交，限制后的平方范数比为 $60:1$。所以二次型的绝对值至多为

$$
a_0 k u^2+2\sqrt{0.81\ell}\,uw+(0.36+a_0 k/60)w^2,\qquad
k=1/2\ \text{或}\ r/2 .
$$

这里两种主特征值均为相应 $2k$。分别用 $b_P,b_Q$ 减两个对角系数，差均为正且两差乘积大于 $0.81\ell$，得 (18)。

在单位 $x$ 有 $p_2\le a_0^2/8+0.81\ell<0.133$。故

$$
p_{2j}\le p+b_P^{2j-2}(0.133-p)\quad(j\ge1),\qquad
\sqrt{p_4}<0.264,\quad\sqrt{p_4-p}<0.169 .
$$

正层则有 $p_8\le p/729+b_P^8<p$，故整个 $d_0=1$ 部分的 $p_8^*\le p+b_P^6(0.133-p)<0.044$。在 (11) 中即使 $x,y$ 不同层也用这个上界。

在 $A_x$ 中分别用 $\Pi,r^{14}\Gamma$ 代替 $P^{14},Q_b^{14}$，两个误差至多为

$$
0.264\, b_P^{12}\,0.169<0.000039,\qquad
0.264^2 b_Q^{12}<0.000022 .
$$

确实 $\|R_2\mathbf e_x\|,\|Q_b^2\mathbf e_x\|\le\sqrt{p_4}$，且 $\|(P^2-\Pi)\mathbf e_x\|=\sqrt{p_4-p}$。第一主项为 $r^2p$，第二主项为

$$
r^{14}p\left(1+E_x(q_2\cdot x)\right)\ge (5/4)r^{14}p .
$$

单位行的下一状态均值为 $(a_0/2+3\ell/4)x$，由立方体旋转对称和平均重叠得到。正层行的均值为 $3q/4$，因为分别反转任一三元组仍保持权重，所有槽都合法。故两步投影为 $a_0(a_0/2+3\ell/4)/2+\ell(3/4)^2\ge1/4$。由 $c_{12}\ge2pr^{12}$ 及 (11)，诊断律在单位上的平均满足

$$
\begin{aligned}
\overline A_\star&\le (60/61)C_0+0.000061,\\
\overline B_\star&\le r^2(p+b_P^6(0.133-p))
          (p(1-2r^{12})+b_P^{10}(0.133-p))<0.00088 .
\end{aligned}
\tag{19}
$$

在正层，(18) 给出 $p_j\le p/729+b_P^j$（正偶数 $j$）。$P^2R_{14}$ 的主项绝对值至多 $2r^{14}p/729$，余项至多 $b_Q^{14}$。由 (11)，这里诊断律对损失的总贡献在 §4 的质量单位下至多为

$$
\frac1{60}\left(\frac{p}{729}+b_P^{16}+
 2r^{14}\frac{p}{729}+b_Q^{14}
 +0.044 r^2(p/729+b_P^{12})\right)<0.000005 .
\tag{20}
$$

<a id="ou-counting-annealed-sign"></a>

**6. 经过分母三的两类桥与全混合的符号**

固定 $s=2/3$ 或 $5/6$，仍取 $d_0=1$。因 $e=1$，按 §4 的表及其证明，这一层边流只在单位与 $m=1$ 之间往返。每个单位有 $24$ 个这样的槽。另一侧的每点有四个回到单位的槽，按 $\alpha\mapsto-\alpha$ 配对后每种重叠两个，因为单位侧只有这两种升层重叠。故该侧点数为单位数的 $12$ 倍。每侧的源点质量均为 $1/150$，各侧内等权。这两个侧面都要算入。

给定从单位 $x$ 出发的第一步，第二步有两个等可能选择，逆行或重复原地址。两者都合法且保持重叠，恰用完两槽。重复给出

$$
q_2=xh,\qquad h=u_{\bar x\alpha x}\bar u_b,\qquad
c=\operatorname{Re}h=3s-2,\qquad A=u_b .
$$

故 $c=0$ 或 $1/2$。三元组对 $(\bar x\alpha x,b)$ 在规定内积下均匀，立方体旋转使 $h$ 在六个带符号虚轴单位或八个实部为 $1/2$ 的单位上均匀。稳定 $h$ 的旋转迫使 $E(\bar u_b\mid h)$ 在 $1,h$ 张成的实平面内。它与 $1,h$ 的内积都为 $1/2$，后者用 $h u_b=u_{\bar x\alpha x}$。因此这个均值为 $(1+h)/(2(1+c))$。

以 $W_c$ 表示均匀右乘上述 $h$ 的转移。单位侧的两步块为

$$
P^2:\ T_c=(1+W_c)/2,\qquad
Q_b^2:\ S_c=\frac12+\frac{W_c+\mathcal U^*W_c\mathcal U}{4(1+c)},
\qquad R_2:\ L_c=\frac12+\frac14 W_c .
\tag{21}
$$

标量表示恒等算子的相应倍数。$c=0$ 时在每个八元数陪集上算，$c=1/2$ 时在整个单位群上算，维数 $n$ 分别为 $8,24$。两种情况下 $S_c$ 在常数、$\bar x$ 上均为 $3/4$，在其余空间上介于零与 $b_c$ 之间，其中 $b_0=1/2,\ b_{1/2}=7/12$。正性因它是平方的压缩。第一种 $W_c$ 在常数、其余偶函数、奇函数上分别为 $1,-1/3,0$，因每点均匀走到除自身及对顶点外的六点。在补空间上用奇偶交换即得上界。第二种用 §5 得到的两项和的上界 $1/2$ 即得。

记两侧各自的 $A_x$ 平均为 $A_c^-,A_c^+$，单位侧在前。令 $t_c=1+(1+c)/2$ 为 $T_c$ 在两条主线上的迹，$z=3/4$。则

$$
\begin{aligned}
A_c^-&\ge\frac{\operatorname{tr}(L_cT_c^7)-t_c z^7-(n/2-t_c)b_c^7}{n},\\
A_c^+&\ge\frac{\tfrac12\operatorname{tr}(T_c^8)-2z^7-(n-2)b_c^7}{12n}.
\end{aligned}
\tag{22}
$$

第一式用 $\operatorname{tr}T_c=n/2$ 和 $S_c$ 的界。第二式在另一侧用 $R_2\ge P^2/2$ 的逐项界，以及 $0\preceq P^2\preceq1$ 和 $R_{14}\succeq0$。两侧 $P^2$ 的正次幂迹相同，$Q_b^2$ 也一样，因为矩形块及其伴随在两侧交换次序。若用陪集分解，每个中间点的两个邻点在同一陪集，或等价地将所有陪集的迹一起求和再除以总点数。

为明示余量，列出代入 (22) 的下界。省去的特征值项均非负。

| $c$ | $\operatorname{tr}(L_cT_c^7)$ 至少 | $\operatorname{tr}(T_c^8)$ 至少 | $A_c^-+A_c^+$ 严格大于 |
| --- | --- | --- | --- |
| $0$ | $z+2(1/2)^7$ | $1$ | $0.070$ |
| $1/2$ | $z+4(5/8)z^7+9(1/2)^8$ | $1+4z^8$ | $0.026$ |

所以两种重叠共贡献严格大于 $0.096/150=0.00064$，此处已可舍去其非负 $B_x$。

**合并所有质量。** 在 $d_0=1$ 内，无穷乘积尚未计入的正层质量为 $1/60-1/75=1/300$，损失由 (12) 从下界为 $-0.035/300>-0.000117$。对 $d_0>1$，(12) 对持续律给出同一逐点下界 $-0.035$，(13)–(14) 对诊断律给出上界。故这些部分合起来，对持续损失减诊断损失的不利贡献的绝对上界为

$$
0.00256\left[
0.035\frac{61}{60}+f(0.087)+\frac{f(0.052)}{60}\right]<0.000373,\qquad
f(u)=(1+r^{12}+0.087r^2)u .
$$

这里 (13)–(14) 在每个 $d_0>1$ 的所有层上给出 $p_2^*<0.087$，回到正层的项也用这个上界。

由 (16)、(19)，$a_0\overline A_0-\overline A_\star\ge(a_0-60/61)C_0-0.000063>0.000010$。再用 (17)、(19)、(20) 及 (22)，得到

$$
\frac{-D(\infty)}{\mu(\mathcal H)}
>0.000010+0.00077-0.00088-0.000005
 +0.00064-0.000117-0.000373
>1/25000 .
\tag{23}
$$

负号来自 (9) 计算的是损失。这证明了 (2)，没有给任何选定分量另行分配先验。

**一个明确的有限乘积。** 本段用 $\Lambda>0$ 表示乘积，$\theta$ 表示相对高度。对有限极限乘积，$\Lambda=\lambda$，$\theta$ 均匀，置 $\eta=0$。对实际非空截断，$\Lambda=T\kappa_T$，$\theta$ 具有分布函数 $C_T(x)=N(Tx)/N(T)$，置 $\eta=\sup_{[0,1]}|C_T(x)-x|$。同高各列相同，且两种情形的列概率都可在整个区间上写为

$$
p_s(\theta)=\frac{A_s s^{\Lambda \theta}}{\sum_t A_t t^{\Lambda \theta}} .
$$

只为比较，在 $d_0=1$ 内把槽分成四类，三个单独的重叠 $1/2,2/3,5/6$ 和其余槽。在每列上按类限制可逆流，以各类的源点质量起步并归一化正行，按原质量相加。$d_0>1$ 不分。每类保留整条六循环，故 (12) 仍适用。单独三类在类内的行与无穷乘积相同，积分后的边质量也完全相同。其余类只用到 (12)、积分后的源点质量及诊断界，故 (23) 的下界对此比较律仍成立。

给定列，先从实际律抽一条边，与比较律共用。此后实际律只要未换类就沿用其抽样，换类时比较律改从原类条件行抽样。这样在首次分开前，比较律的每一步都具有所需条件行。由平稳性，$22$ 步分开的概率至多为相邻步换类概率的 $21$ 倍，$Y$ 的均值误差至多再乘二。

在相邻步的中点给定状态与列，反读前一步和正读后一步独立同律。设要比较单值 $s$ 和位于同一侧、满足 $|\log t-\log s|\ge g_0>0$ 的集合 $E$。记列内两边缘为 $p_s,p_E$，中点条件行内相应概率为 $a,b$。一个指定方向的交叉概率不超过

$$
E_{\pi_\theta}(ab)\le E_{\pi_\theta}\frac{ab}{a+b}
\le \frac{p_s p_E}{p_s+p_E}\le w(1-w),\qquad
w=\frac{p_E}{p_s+p_E}.
$$

零分母取零，空集可略。中间一步将分式写成 $a-a^2/(a+b)$ 再用 Cauchy 不等式。边缘用平稳可逆流求和，即使只关心部分状态也可在此放宽到全体。$p_E/p_s$ 是正指数项之和，各对数斜率同号且模至少为 $\Lambda g_0$。因此 $w$ 单调且 $|w'|\ge\Lambda g_0 w(1-w)$，均匀积分至多 $1/(\Lambda g_0)$。$w(1-w)$ 的全变差至多 $1/2$，分部积分表明实际列平均至多再加 $\eta/2$。

换类只需在 $d_0=1$ 内考虑。把入边反向后，两条边的重叠都可在中点 $q$ 计算。由 §§4–5，重叠 $1/2$ 对应 $e=0$，在这部分只出现在单位上。那里另两值 $2/3,5/6$ 与它的对数距离至少为 $\log(4/3)=\int_1^{4/3}dx/x>1/4$。其余换类必涉及 $2/3$ 或 $5/6$，两者均有 $e=1$，故由 §4 的计数，中点的层数满足 $m\in\{0,1\}$。

由 §4 的分母奇偶性，$P_q=3^m q$ 是 Hurwitz 整数。于是 $z_b=P_q b\overline{P_q}$ 也是 Hurwitz 整数，且 $\overline{z_b}=-z_b$。实部为零排除了半奇整数坐标，故 $z_b$ 的三个虚坐标都是整数。用四元数范数 $N_{\mathbb H}(x)=x\bar x$ 的乘法性得

$$
\begin{aligned}
N_{\mathbb H}(P_q)&=N_{\mathbb H}(\overline{P_q})=3^{2m},\\
N_{\mathbb H}(z_b)&=N_{\mathbb H}(P_q)N_{\mathbb H}(b)N_{\mathbb H}(\overline{P_q})\\
&=3^{2m}\cdot3\cdot3^{2m}=3^{4m+1}.
\end{aligned}
$$

模二时，$\alpha$ 的各坐标都等于一，整数与其平方同余，故 $\alpha\cdot z_b\equiv N_{\mathbb H}(z_b)\equiv1\pmod2$。于是 $s=(9\cdot3^{2m}+\alpha\cdot z_b)/(12\cdot3^{2m})$ 的分子为偶数，约分后分母整除 $6\cdot3^{2m}$，在这两层都整除 $54$。因而同一中点的不同重叠满足 $|\log t-\log s|\ge|t-s|\ge1/54$，第一个不等式用到 $1/x\ge1$ 在 $(0,1]$ 上成立。

先取 $s=1/2$、$E=\{2/3,5/6\}$、$g_0=1/4$。再对每个 $s\in\{2/3,5/6\}$ 取 $g_0=1/54$，在合法重叠中分别取 $E=\{t\mid\log t-\log s\ge g_0\}$ 和 $E=\{t\mid\log s-\log t\ge g_0\}$。这五组比较覆盖所有换类。计入两个方向，实际与比较律的 $Y$ 均值差的模至多为

$$
42\cdot2\left(\frac{4+4\cdot54}{\Lambda}+\frac52\eta\right).
$$

由 §4，$\mu(\mathcal H)\ge60/(61\cdot1.00256)>0.97$。当 $\Lambda\ge10^9,\ \eta\le10^{-9}$ 时上式小于 $\mu(\mathcal H)/50000$。结合 (23) 得定理的有限界，也得到同样条件下实际截断的界。计数定理式 (2) 给出 $\eta\to0$，这里没有指定达到该误差的有效截断高度。

<a id="ou-counting-annealed-trace"></a>

**7. 把符号送入先平均再取对数的迹**

**原迹和界。** 严格沿用 [H.6.1–4](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-slots) 的十六槽、两个自旋、配对矩阵、链表示和门。在六点的外代数上写 $\tau=2^{-192}\operatorname{Tr}$。$V_i$ 保留 $-g(A_i+A_i^\dagger)$、配对产生及湮灭和复惰性 Majorana 数据。七条边各存一次，用该处的 $h_e$。恒等时间链下

$$
\begin{aligned}
\epsilon&=\beta/M,\qquad
B_g=\left(\prod_e^{\rm ordered}e^{-\epsilon t h_e/2}\right)
                \prod_i e^{-\epsilon V_i/2},\\
Z_M&=\tau((B_g^\dagger B_g)^M),\qquad
Z_\infty=\tau\!\left(\exp[-\beta(\sum_i V_i+t\sum_e h_e)]\right).
\end{aligned}
\tag{24}
$$

[H.6.3](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-trace) 的协变性用外幂直和同时共轭所有门，零幅度也成立，故 (8) 给出 $\mathfrak Z=\sum_\xi\omega(\xi) Z_M(\xi)$ 的全部数据。先在实参数下把伴随写为逆序的 Hermitian 门，再把两半以同一复参数延拓，产生与湮灭的 Dirac 项同乘相应幅度。

由 [H.8.2 第 3 步](appendix-h-native-annealed-response.md#sec-ou-apph-annealed-proof)，在单位幅度双圆盘上取

$$
\begin{aligned}
C_*&=32\cdot7|t|+12g\sum_\sigma|w_{16}(\sigma)|
 +12\left(|\mu_{\rm M}|+\sqrt{\binom{32}{2}2m_1}\,\rho\right),\\
R&=\log(3/2)/C_* .
\end{aligned}
\tag{25}
$$

$w_{16}$ 是 H.6.3 中保留常数 $36,1$ 的顶点权重。这里边算子范数为 $32$，上三角配对范数平方为 $2m_1\|\phi\|^2+|\mu_{\rm M}|^2$，每个生成元的时间分数之和为一。因此 (24) 全部指数中 $\beta$ 的乘子范数之和不超过 $C_*$，与片数、次序、元组无关。$|Z_M-1|\le e^{|\beta|C_*}-1$ 对平均也成立。$|\beta|\le R$ 时距一至多 $1/2$，过零的对数分支模至多 $\log2$，对数在该迹圆盘上有 Lipschitz 常数二。幅度 Cauchy 公式与四点操作的绝对权重和一给出相同的界。对差值从 $n$ 次起的尾部再用 Cauchy 公式得到

$$
2\log 2\,\frac{(|\beta|/R)^n}{1-|\beta|/R},\qquad |\beta|<R .
\tag{26}
$$

同一证明中回文乘积到二次与精确单步一致，逐因子替换给出

$$
|Z_M-Z_\infty|\le (|\beta|C_*)^3 e^{|\beta|C_*}/(3M^2).
$$

故 (8) 收敛时，平均迹在任意紧 $\beta$ 集上一致收敛，界与片数及次序无关。可在 $|\beta|\le R$ 取对数和两个探针，再在原点逐阶取系数。实 $\beta$ 上正定可逆演化的逆范数至多 $e^{|\beta|C_*}$，故在实单位幅度方块上平均迹至少为 $e^{-|\beta|C_*}$。于是紧实区间上四个实对数一致收敛。对另一探针，先对迹用幅度 Cauchy 公式，再在原点代入 $\mathfrak Z_{xy}/\mathfrak Z-\mathfrak Z_x\mathfrak Z_y/\mathfrak Z^2$，同样一致。下标为幅度导数。因而这些收敛允许 $M\to\infty$ 与截断同时或交换取极限。切片次序即使变化，趋于精确演化的界也不变。

**六阶与完整八阶。** 对每个元组以写下的乘法次序列出所有指数的 $\beta$ 乘子 $G_j$，精确演化只有一个。定义

$$
\begin{aligned}
z_n&=\sum_{\sum a_j=n,\ a_j\ge0}
\frac{\tau(G_1^{a_1}\cdots G_s^{a_s})}{\prod a_j!},\\
f_0&=0,\qquad f_n=z_n-\sum_{j=1}^{n-1}(j/n)f_j z_{n-j}\quad(n\ge1).
\end{aligned}
$$

这是原迹和固定背景对数的系数。全程改用 $E z_n$ 才给出平均迹的对数系数。[H.8.2 第 3–5 步](appendix-h-native-annealed-response.md#sec-ou-apph-annealed-proof) 中的逐元组计算在这里有相同的盒、链方向、半步次序、十六顶点和配对归一化。到七阶的奇次因子晶格跃迁奇偶及产生湮灭平衡而消失，二阶与背景无关且无混合项。提出其指数后，八阶系数为 $E f_8+\tfrac12\operatorname{Var}f_4$，平方按幅度多项式的代数平方取。

两次跃迁的混合项在原点系数及四点操作下都对第一键右乘积实线性，其均值相同。四阶读数均为 $3K_M/4$，其中 $K_M=t^2 m_1\rho^2(1+2v)/12$。六阶四跃迁部分中，只有一条弱双重态线绕行、单态线直达的项能给差。H.8.2 第 4 步的有序三跳权重在水平在先时为零，在竖直在先时为 $1/4$。两次插入给 $p_xp_y$，故同得 (3)。这里用到的概率事实仅为 (7)、$E A=r^2$ 及共同元组求和，无须每个元组都有正质量。

令 $L_M$ 为递推中仅留跃迁得到的 $f_4$。由 H.8.2 第 5 步，除确定项外

$$
f_4=L_M+K_M(p_xp_yX+p_y U+p_x V+X_{23}+X_{34}+X_{45}).
$$

后面三条树边给定早先历史仍有均值 $r^2$，与 $X$ 的协方差均为零。两探针都消去 $(p_xp_yX)^2$。因此完整答案在八阶为

$$
\begin{aligned}
H_M^{\mathcal R}(\lambda)&=\mathcal R\,\delta E f_8+
 K_M\delta\operatorname{Cov}(X,L_M)+K_M^2\Xi(\lambda),\\
f_8&=z_8-z_2z_6-z_4^2/2+z_2^2z_4-z_2^4/4,\\
\Xi(\lambda)&=\delta E[U(V-r^2-r^6)],\\
[y_e\bar y_e y_d\bar y_d]H_M^{\mathcal R}
 &=6\left(t^2\rho^2(1+2v)/12\right)^2\Xi(\lambda).
\end{aligned}
\tag{27}
$$

最后一式在复化的实坐标中提取。四个 Yukawa 因子与至少四跳已占满八位，没有十六顶点和惰性插入的位置。此部分固定背景对数按轻子和夸克相加，因为两组偶算子作用在各自的占据因子上。零跳确定，两跳仍抵消，$L_M$ 反馈仅二次，故交叉项只取自 $m_1^2$。这项提取不删改 (24)。特别是[计数定理 §7](appendix-h-native-zero-counting-limit.md#ou-native-zero-preparation)的 $\delta E X^2=\Delta_\lambda/9>0$（$\lambda>0$）本身不提供 (27) 的符号。

**第一键的二阶矩怎样进入协方差？** 这里 $\Delta_\lambda=P^\lambda(X=1)-P_\star(X=1)$。记 $u_0=\operatorname{Re}(CBA)$，$b_6,d_6,e_6$ 为 $B,D,E$ 的实部。对实际极限族有

$$
\begin{aligned}
\Xi(\lambda)={}&r^8\Delta_\lambda/9+r^4\delta E b_6^2\\
 &+\delta E[I(d_6-u_0)(X_{12}+b_6-r^2-r^6)]\\
 &+\delta E[J(1-I)u_0(e_6-b_6)] .
\end{aligned}
$$

确实，固定标记并给定 $B$ 段记录，从两端向外读，$A,C$ 条件独立，均值同为 $r^2$，故 $E[u_0 b_6]=r^4 E b_6^2$。只给定 $[2,4)$，其余两侧长度为二和六，故 $E[u_0 X_{12}]=r^8 E X^2$，这里用了平稳性。诊断律同样成立。代入 (7)，用 $Eu_0=r^{10}$ 消去共同常数，$IJd_6(e_6-b_6)$ 的均值由 §3 的两桥交换消去，即得上式。这样第一项在正乘积处严格为正，但六步二阶矩与两次接合的余项还可能抵消它。

当 $D\ne0$ 时，非例外次序及片数有 $d_M\ge1/128$。由 (26) 从八阶起估计，在

$$
0<\beta\le R/2,\qquad 4\log(2)\,\beta^2<
 R^8 |t|^4 m_1\rho^2 |D|/128
\tag{28}
$$

上同时得到 (3) 的首项符号。若某例外情形的 $H_1^{\mathcal R}\ne0$，再取 $4\log(2)\,\beta<R^9 |H_1^{\mathcal R}|$ 即可纳入该情形，符号取其八阶符号。$D=0$ 时同样可逐项用 (27) 与九阶起的界判断。固定 $\lambda$ 若 $\Xi\ne0$，由 (27) 对固定的其余数据，除一个真代数集外的 Yukawa 参数可让有限个例外八阶项同时非零。这里每个多项式有已知非零单项式，故乘积非零。

对 §1 的具体例子（$\rho=g=t=y_e=1$，$\mu_{\rm M}=y_\nu=y_u=y_d=0$），可明确取 $0<\beta\le10^{-39}$。由 H.6.3，对每个 $2p$ 位因子，前半有 $l$ 个一的非零词有 $\binom{p}{l}^2$ 个，故去掉常数后的绝对权重和为 $\sum_l\binom{p}{l}^2 l!(p-l)!=2^p p!$。因此 $\sum_\sigma |w_{16}(\sigma)|=36\cdot2^6\cdot6!\cdot2^2\cdot2!$，$C_*<2\cdot10^8$，$R>2\cdot10^{-9}$。因

$$
4\log(2)\,10^{-78}<
\frac{(2\cdot10^{-9})^8\cdot0.97}{2\cdot128\cdot50000},
$$

从八阶起的尾部小于六阶项的一半。所以 $10^9\le\lambda\le\infty$ 时，除竖直在先的单片外，两种原差均大于 $\beta^6\mu(\mathcal H)/(128\cdot100000)$。§6 中满足乘积与计数误差界的实际截断也有同一结论。这只是保证分离的数学区间。

<a id="ou-counting-annealed-limits"></a>

**8. 有限乘积的解析性、零点与极限**

**直接反演边缘方程。** 对有限实中心 $\lambda_0\ge0$，记 $p_s(u)$ 为 (5) 的中心列。由核在 $[2^{-\lambda_0},1]$ 和行边缘可知 $p_s(u)/r_s$ 一致有正下界和有限上界。让 $\zeta$ 为复增量，对有界复序列 $w$ 令

$$
P_s(w,\zeta,u)=
\frac{p_s(u)\exp(w_s+\zeta u\log s)}
     {\sum_t p_t(u)\exp(w_t+\zeta u\log t)},\qquad
F_s(w,\zeta)=\int_0^1 P_s(w,\zeta,u)\,du/r_s-1 .
$$

在 $\sum_s r_s w_s=0$ 的闭子空间取上确界范数。$F$ 落在同一空间。因 $|\log s|\le\log2$，在小球上分母一致接近一，指数与倒数的幂级数在此范数下绝对一致收敛（除以 $r_s$ 时用上述比值界）。在原点对 $w$ 的导数为 $1-B$，其中

$$
B_{st}=\int_0^1p_s(u)p_t(u)\,du/r_s .
$$

$B$ 是保持 $r$ 的概率矩阵且 $B_{st}\ge\epsilon r_t$，其中 $0<\epsilon<1$ 可取两比值下界的乘积再缩小。减掉常行 $\epsilon r$，可知在零均值空间上 $\|B\|\le1-\epsilon$，故 $C=(1-B)^{-1}=\sum_{j\ge0}B^j$ 有界。取小闭球再缩小 $|\zeta|$，则 $w\mapsto w-CF(w,\zeta)$ 在球上导数范数至多 $1/2$，且零点的像范数至多球半径的一半。由零开始迭代一致收敛到唯一不动点。各分量对 $\zeta$ 全纯，一致收敛及 Cauchy 公式也给出范数收敛的局部幂级数。

实参数下所得列为正，有两条正确边缘，故在非负乘积处按 (5) 唯一性就是原列。以 $u\mapsto1-u$ 反射并把多出的行因子吸收入缩放，可把正乘积变为负乘积且保持隐去秩的律。具体地，$\lambda$ 的反射列用行因子 $A_s^\lambda s^\lambda$ 配 $s^{-\lambda u}$，在零点附近由上述局部唯一性与连续性即为该延拓。故隐去秩的期望在零附近为偶函数。

缩小复圆盘后，列相对中心的比值一致距一小于 $1/4$，(6) 的源点质量亦然，行概率比值模小于二。每个被积柱集质量由中心的 $2^{23}$ 倍控制，故可对所有起点、词及秩作全纯求和与积分。这就证明 (8) 和任一有界记录期望、(1) 的两个矩及 (27) 等系数在有限处实解析。这里直接使用计数族的边缘方程，未作先验插值。

**零附近的二次项。** 仍以 $\Lambda$ 表示有限乘积，以 $\theta$ 表示相对高度，均值为 $\bar \theta$，方差为 $\sigma_\theta^2$。在诊断记录上令

$$
\begin{aligned}
s_i&=s_{a_i}(q_i),\qquad
l_i=\log s_i-\sum_s r_s\log s,\qquad
\widehat l_i=E_\star[l_i\mid q_i],\\
J_2&=\left(\sum_{i=0}^{21}l_i-\sum_{i=1}^{21}\widehat l_i\right)^2
       -\sum_{i=0}^{21}l_i^2+\sum_{i=1}^{21}\widehat l_i^2 .
\end{aligned}
$$

任意有界记录函数 $\mathcal O$ 满足

$$
\delta E\mathcal O=\tfrac12\Lambda^2\sigma_\theta^2 E_\star[\mathcal O J_2]+O(\Lambda^3\|\mathcal O\|_\infty).
\tag{29}
$$

有限极限律中 $\sigma_\theta^2=1/12$，余项因偶性改为四次。代入 $Y$ 和 $U(V-r^2-r^6)$ 分别得到两个矩的二次项，未断言系数非零。

事实上，列与行质量相对诊断值的比为 $g_s=p_s(\theta)/r_s$ 与 $h_i=\sum_a K_\star(q_i,a)g_{s_a(q_i)}$。两者的列平均严格为一。归一化 $\sum_s A_s=1$ 后由行边缘，$A_s/r_s=1+O(\Lambda)$ 一致成立。展开分母得 $g_s=(A_s/r_s)[1+\Lambda \theta(\log s-\sum_t r_t\log t)+O(\Lambda^2)]$。减列平均即得 $g_{s_i}-1=\Lambda(\theta-\bar \theta)l_i+O(\Lambda^2)$，$h_i-1$ 同理用 $\widehat l_i$。初始源点因子消去，记录的条件质量比为 $\prod_{i=0}^{21}g_{s_i}/\prod_{i=1}^{21}h_i$。按这批比值减一展开，所有一次项的列平均精确为零。二次项为总带符号和的平方减分子的平方和加分母的平方和，再除以二。$0\le \theta\le1$ 及有界的 $\log s$ 使余项对所有截断一致，这就证明了 (29)。

**无穷端与子列。** 对任意有限正乘积序列 $\lambda_j\to\infty$，可为每个 $j$ 选严格递增的 $T_j$，使按 $\kappa_T=\lambda_j/T$ 取到的 (8) 与 $P^{\lambda_j}$ 的元组律全变差距离小于 $1/j$，因为固定乘积时计数定理已给出收敛。沿这些截断，乘积趋于无穷，故同一定理给出到 $P^\infty$ 元组律的收敛。三角不等式证明所需连续性。对任意增益序列，把 $[0,\infty]$ 用 $\lambda/(1+\lambda)$ 紧化，每条子列都可再取乘积收敛子列。于是 (8)、两个矩和固定数据下的系数与读数的聚点正是乘积聚点的像，片数固定或趋于精确演化时用 §7 的相应读数。若片数及次序都变化，则取三者共同聚点，给正整数片数加上无穷这个极限点。不同聚点的像可以重合。

在零乘积，$p(s\mid u)=r_s$，两律全同。结合 (2) 与连续性，充分大的乘积（含无穷）有 $-D>\mu(\mathcal H)/50000$，故 (28) 可统一取区间。沿 $T\kappa_T\to\infty$ 的实际截断最终也有此界。收敛到其他 $D\ne0$ 的乘积时可用极限模的一半。零附近由偶解析性可知 $D$ 从某一有限正偶次开始，$\Xi=O(\lambda^2)$。因 $D$ 非恒零，孤立零点性及无穷端的严格符号给出正零点的有限性。相同的解析性给出 $\Xi$ 以及固定数据下各八阶系数的二择一结论，或在有限处恒零，或在每个有界闭区间内只有有限个零点。若无穷端非零，则全域也只有有限个零点。这里没有判定 $D$ 是否有正零点、零附近的首项符号或次数，也未判定 $\Xi$ 的全族消去、端点 $\infty$ 的值或符号。连续性还表明当乘积趋零时没有覆盖正乘积全域的正分离余量。

**全阶判据及边界。** 对 (8) 的两个平均迹 $A,B$，分别在幅度原点及四个符号点组成

$$
\begin{aligned}
N_T&=(A A_{xy}-A_x A_y)B^2-(B B_{xy}-B_x B_y)A^2,\\
N_S&=A_{++}A_{--}B_{+-}B_{-+}-B_{++}B_{--}A_{+-}A_{-+}.
\end{aligned}
$$

此处 $T$ 表示 Taylor 操作。正实迹使两分子的符号分别给出两差的符号。首个非零系数分别乘以一和 $1/4$ 即得相应差的首项。[H.8.2 第 8–9 步](appendix-h-native-annealed-response.md#sec-ou-apph-annealed-proof)的证明只用有限元组、实探测设置下正定的步算子、回文性、生成元对幅度仿射及与 $\beta,M$ 无关的质量。这里这些条件由 (8)、(24) 满足，包括有零权的情形。具体地，令 $d=2^{192}$，$s_M=26M$ 或 $s_\infty=1$。每个分子在固定次序、片数下恒零当且仅当从零至 $3(5b_*d^{s_M})^4-1$ 次的系数全零。检验所有片数的恒等性，只需对 $1\le M\le3(5b_*d)^4$ 作这些检验。这里没有假定无限求和可有效判零。

若要求所有片数共用严格区间，任一所需分子恒零都不行。排除这种情形后，对各次序和探针用 H.8.2 第 9 步。分子的首个非零系数多项式在 $v=0$ 不为零时，只须另查有限多个例外片数。若精确演化的阶上升，除去共同最低次 $\beta^j$ 后，在 $(\beta,v)=(0,0)$ 附近的解析函数记为 $g_0$。以 $k$ 为 $g_0(\beta,0)$ 的零点阶数，$s_i$ 为小圆内 $k$ 个根按重数的 $i$ 次幂和。对每种上升情形，充分小的正 $v$ 上须且只须两矩阵 $(s_{i+j+a})_{0\le i,j<k}$，$a=0,1$，的符号差（正惯性指数减负惯性指数）之和为零。这正是该步排除正根趋零的判据。本文未给出其余情形的全阶分类，尤其没有由六阶抵消推出单片恒等。

两差在 $\beta=0$ 都为零。若删去任一被探测场柱、$\rho=0$ 或 $m_1=0$，至少一个幅度消失，零半径时归一化对齐度无定义。$t=0$ 时换架后各点确定且对数可加。若 $C_*=0$ 则所有生成元为零。只有一个有效倾斜时（包括零增益延拓或只有一个绝对高度的截断），缩放表为 $r_s p_\ell$，两律一致。带奇偶插入的迹在原点为零，不能用这里的对数。另加纯链标量能可能改变平均中的相对权重。

本定理在指令时刻采样。按[计数定理 §9](appendix-h-native-zero-counting-limit.md#ou-native-zero-clock) 的全局原始钟采样，积分消去年龄后，两律都要在 (8) 中按元组汇总之前将每条记录的权重乘以 $\tau_0/\bar\tau$。这里 $\tau_0=-\log(q_0\cdot q_1)$ 是当前指令的完整时长，共同边流给出 $\bar\tau=E\tau_0=\sum_s r_s(-\log s)>0$。在 $q_0=1$ 处，重叠 $1/2,2/3$ 均有正质量且时长不同，故记录的采样测度确有变化。

用 $E$ 表示任一律在指令时刻的期望，原始钟下的平均迹即为 $E(\tau_0 Z_M)/\bar\tau$。给定第一步及所保留的秩（若有），由 §3，第二个右因子的条件均值为 $r$，第一个的实部也为 $r$。故 $E(\tau_0 X)/\bar\tau=r^2=3/4$。由 §7，$f_2$ 与背景无关，故上述平均迹的对数在四阶的系数为 $E(\tau_0 f_4)/\bar\tau$。逐元组用 $\mathcal R f_4=K_M X$，两种探针的四阶系数仍为 $3K_M/4$。单凭采样测度的变化，不能断定任一探针在两种时钟下的读数有别。

:::

## 9. 物理问题的边界 {#sec-ou-apph-counting-annealed-scope}

先平均的原读数保留了实际联合律的一部分差别。它没有给[第 15 章问题一](ch15-unified-verdict-and-open-roadmap.md#ou-ch15-native-zero-counting-limit)选出物理先验、增益、作用量、分块、空间关联、弱嵌入、半径、能量尺度、时钟或真空。这里是书面推导，没有新的内核验证。[主联络](https://github.com/the-omega-institute/trureturing-books/blob/13ff624588c011397bd9cda531ff7b1769835210/books/quantum-geometry/zh/ch39-s11-af-gut-arc-field-grand-unification.md#L26-L51)把极小弧胞、水平规范链、竖直 Higgs 与手征物质桥以及 Regge 铰亏角放在同一个振荡泛函中，

$$
\begin{aligned}
\mathcal Z_{\rm AF\text{-}GUT}
 &=\sum_{\{\Delta\mathcal T_\epsilon,U_\ell,\Phi_H,\psi\}}
       \exp(i\Phi_{\rm tot}),\\
\Phi_{\rm tot}
 &=\Phi_{\rm arc\text{-}gauge}[U_\ell]
   +\Phi_{\rm Higgs\text{-}Zitter}[U_\ell,\Phi_H,\psi]\\
 &\quad+\frac1{8\pi}\sum_h N_h\delta_h(\Delta\mathcal T_\epsilon).
\end{aligned}
$$

$N_h$ 为负载，$\delta_h$ 为亏角。弧尺度的共同刚度 $g_A^{-2}(\mu_{\rm arc})=\kappa_{\rm arc}\operatorname{Tr}_{\rm Weyl}(X_A^2)$ 仍是公设，$\kappa_{\rm arc}$ 与计数增益分属两个定义。有限盒的正热迹并未被识别为这一泛函。

[四个原问题](https://github.com/the-omega-institute/trureturing-books/blob/13ff624588c011397bd9cda531ff7b1769835210/books/quantum-geometry/zh/ch39-s11-af-gut-arc-field-grand-unification.md#L351-L359)与[序章](README.md#sec-ou-0-1)的状态仍为 **4/4 MODEL，0/4 第一性原理**。同一个作用量还须在无事后拟合条件下完成以下任务。

1. 决定绝对尺度、格点到连续及重粒子阈值、高圈规范项和 Planck 胞引力算子。在 $10^{13}$ 至 $10^{17}\,\mathrm{GeV}$ 闭合逆耦合差约 $3.664$，解释弱混合角的正弦平方从无阈值的 $0.2076$ 到 $\sin^2\widehat{\theta}_W(M_Z)=0.23129$ 的匹配，导出 Higgs 四次耦合约 $0.129$、质量约 $125.2\,\mathrm{GeV}/c^2$ 和 $v_{\rm EW}/M_P\sim10^{-17}$。
2. 在离散极小弧复形上给出应对 Nielsen–Ninomiya 倍增障碍的手征 $\mathrm{SU}(2)_L\times\mathrm U(1)_Y$ 算子，以指标或接受窗上同调等数学机制唯一选出三代，并给出严格局域、规范不变、有相互作用的四维测度和无倍增的连续极限。
3. 在同一真空中由 $D_{\rm int}(\Phi_H)$ 导出跨五个数量级的三代 Yukawa 谱、重扇区反馈、CKM 与 PMNS 混合、CP 破坏及中微子质量算子。判定 Planck 压低的六维 $c_6 qqq\ell/M_P^2$ 是否全阶禁止，或能否给出约 $10^{45}$ 年寿命量级的极稀有质子衰变。
4. 由 Regge 亏角与 $\nu_0$ 时钟负载导出 Lorentz 连续极限中微分同胚协变、螺旋度 $\pm2$ 的无质量自旋二传播和 $G_N$ 归一化。控制电弱势、真空能与截断依赖，在不预设宇宙视界半径的情况下非循环地导出正号和 $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$。
