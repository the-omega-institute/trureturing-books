# H.8 原生背景平均后的十六槽物质混合响应 {#sec-ou-apph-native-annealed-response}

在每个背景上读一次物质响应，可以发现持续零点标记。若把所有背景的物质迹先平均，取对数后只读一次，还能发现它吗？在第一条树边上，两种读法都能在一般的先验和物质参数下分辨两律。直接穿过这条边的配对给出相同的四阶均值。到六阶，一个粒子可以直走，另一个绕过左方格的其余三边。若只用一片且先施竖直匹配，这条路的净系数恰为零。此时八阶中两个返回检验的相关性给出一般情形下的区分。

[H.7.3](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-separation) 比较逐背景响应越过阈值的概率。知道这个概率不能确定 $\mathbb E Z_M$ 对振幅的依赖。即使改求淬火平均 $\mathbb E\log Z_M$，也不能直接换成这里的退火读数 $\log\mathbb E Z_M$。后者对迹较大的背景给以较大的相对权重。

## H.8.1 两种读法与比较定理 {#sec-ou-apph-annealed-theorem}

沿用 [H.7.1 的指令时刻平稳律](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-epochs)。在按解析重数分列、正负分开的全部零点出现项上，取任意处处正的概率先验及 $0 < \kappa < \infty$。$\mathbb P$ 保留同一标记，$\mathbb P_0$ 每步按起点后验混合。两律都用 [H.7.2](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-box) 的同一条 $22$ 步制备规则。按树序用 $0,1,2,3,4,5$ 简记六站，$50,41$ 是另两条键。对路径 $P:j\to i$，最后经过的弱输运放在最左。用未施探针的列定义

$$
\begin{aligned}
X_P&=\rho^{-2}\operatorname{Re}(\phi_i^\dagger W(U_P)\phi_j),\\
X&=X_{01},\qquad Y=X_{0\to5\to4\to1},\\
\delta E&=E_{\mathbb P}-E_{\mathbb P_0},\qquad D_*=\delta E Y .
\end{aligned}
$$

$X_{ij}$ 指直接键，反向不改变实部。取 $\rho>0$，用 [H.6.1 至 H.6.4](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-slots) 的单代、单位配对强度、普通静态物质迹 $Z_M$。取恒等时间链，零插入、零源，保留 Gauss 投影前全部 $192$ 个模，不另加标量能量。固定与历史无关的 $g>0$、$t\in\mathbb R\setminus\{0\}$、任意复惰性马约拉纳参数 $\mu_{\rm M}$ 与复汤川参数，满足

$$
m_1=|y_\nu|^2+|y_e|^2+3|y_u|^2+3|y_d|^2>0 .
$$

只将 $x=x_1,y=x_0$ 两站的列分别乘以独立实振幅 $p_x,p_y$。令 $\mathcal R$ 取原点的 $[p_xp_y]$，或取 $f\mapsto\tfrac14\sum_{a,b=\pm1}ab f(a,b)$。对任一律 $P$ 记

$$
\begin{aligned}
\mathfrak Z_{P,M}&=E_P Z_M,\qquad \mathfrak F_{P,M}=\log\mathfrak Z_{P,M},\\
G_M^{\mathcal R}&=\mathcal R\mathfrak F_{\mathbb P,M}
                 -\mathcal R\mathfrak F_{\mathbb P_0,M},\\
v&=M^{-2},\qquad K_M=t^2m_1\rho^2(1+2v)/12 .
\end{aligned}
$$

$M$ 遍历正整数及精确演化 $\infty$，后者取 $v=0$。固定 [H.6.4](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-gates) 的任意匹配次序。在正向跃迁半步中，最右因子最先作用。下表的横组含 $01,45$，竖组含 $05,14,23$。另一横组可插在中间。按轴再按奇偶递增时取第一行。

| 作用次序 | $d_M$ | $d_1$ |
| --- | --- | --- |
| 横组先于竖组 | $(2+5v+8v^2)/240$ | $1/16$ |
| 竖组先于横组 | $(1-v^2)/120$ | $0$ |

::: {.theorem #thm-ou-apph-native-annealed-response title="原生平均物质迹的混合响应" status="written-proof" proof="pf-ou-apph-native-annealed-response" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.8.1, native averaged matter response" request="https://github.com/the-omega-institute/trureturing-requests/issues/2226"}
对上述全部输入、片数和次序，两律各自的两种响应在四阶以下及五、七阶的系数为零，四阶系数均为 $3K_M/4$。两种差都满足

$$
G_M^{\mathcal R}=-\beta^6 t^4 m_1\rho^2 d_M D_*
               +\beta^8 H_M^{\mathcal R}+O(\beta^9).
$$

$d_\infty=1/120$。八阶系数由下文证明第 5 步的完整公式给出，含固定背景项与首次出现的背景协方差。固定盒和物质数据时，余项界对律、先验、增益、次序与片数一致。实逆温度紧区间上两响应随片数趋于精确值，但跨先验没有一致的正区分下界。

对每个固定增益，在全支撑先验的相对 $\ell^1$ 拓扑下成立以下结论。

- $D_*\ne0$ 的先验构成开稠密集。对每个这样的先验和任意容许物质数据，凡 $d_M\ne0$，两差的首项都是六阶。在该固定输入下，这些片数与次序共用一个严格区分的小正 $\beta$ 区间。
- 令 $\Xi$ 为两律下 $X_{05}$ 与 $X_{12}+X_{14}$ 的协方差之差，仍取持续律减对照律。$D_*\Xi\ne0$ 的先验也构成开稠密集。在此集上，对每个固定的 $\rho,g,t,\mu_{\rm M}$，除去汤川参数实坐标空间中的一个真代数子集，一片且竖组先行时两差都从八阶开始。此时两探针、所有次序和全部片数（含精确演化）都有共同的严格区分区间。
- 也可先固定物质数据。对每个固定的 $\rho,g,t,\mu_{\rm M}$，汤川参数的例外集可取为与增益无关的真代数子集。在其外，对每个增益，都有开稠密的全支撑先验集使上述六阶与例外八阶结论及共同区间同时成立。
- 对任意输入，证明第 8 步的有限多项式条件用精确原生质量及物质数据判定每种差的首个非零阶或恒等为零，也涵盖全部片数。第 9 步给出首阶变化时共同严格区间的充要条件。这里没有假定能对任意无穷先验算法求值。
:::

## H.8.2 从有序跃迁到全部片数的证明 {#sec-ou-apph-annealed-proof}

::: {.proof #pf-ou-apph-native-annealed-response}
本证明沿用《OMEGA 统一》附录 H.8 原稿中的[定理陈述](https://github.com/the-omega-institute/trureturing-books/blob/b734808ef333f1da94f48e24f78694eef483b94a/books/omega-unification/zh/appendix-h-native-annealed-response.md#L43)与[完整论证](https://github.com/the-omega-institute/trureturing-books/blob/b734808ef333f1da94f48e24f78694eef483b94a/books/omega-unification/zh/appendix-h-native-annealed-response.md#L63)。

**1. 保留完整质量，把读数化为有限个背景。** 在 $Q=S^3\cap\mathbb Q^4$ 上保留符号。把 $\{\pm1\}^3$ 视为纯虚四元数。全部 $64$ 个有序地址 $a=(\alpha,b)$ 分别计数，令

$$
\begin{aligned}
v_b&=(3+b)/\sqrt{12},\qquad u_b=v_b^2=(1+b)/2,\\
q'&=M_aq=v_\alpha q\bar v_b,\\
s&=q\cdot q'=(9+\alpha\cdot(qb\bar q))/12 .
\end{aligned}
$$

每个主半步都要求 $0 < s < 1$。由于 $s\ge1/2$，只禁固定槽，不加平方步守卫。以下用 [H.7.1](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-epochs) 中的三项输入。

- 最小公分母写作 $2^j3^m d_0$，$(d_0,6)=1$。取 $h=3^m d_0$，$Z_0=\sum_Q h^{-6}$，$\mu(q)=h^{-6}/Z_0$，$c(q)=d_0^{-6}/((400/3)Z_0)$。令 $e=\max(0,-\nu_3(s))$。若 $e\ge1$，取 $F(s)=27^{-e}$，否则取 $74/9$，在 $s=1/2$ 加倍。[高度和相融度计数](appendix-a-native-factor-halving.md#ou-factor-half-height)给 $0 < Z_0 < \infty$ 与合法行和 $\sum_a F(s_a(q))=(400/3)3^{-6m}$。本原分子范数平方是分母平方，故用偶层 $2m$。
- 经典黎曼猜想 [@thm-ou-ch03-imported-rh] 给出零点 $1/2+i\gamma_\ell$ 的定位。[出现项](appendix-a-native-factor-halving.md#ou-factor-half-product)与[计重数的零点计数](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-premises)另保证可数无穷、$0 < |\gamma_\ell| < \infty$ 且绝对高度无界。
- 合法边流 $L(q,a)=c(q)F(s)$ 的行和为 $\mu(q)$。逆地址 $(-\alpha,-b)$ 保持 $s$，正逆变换都在 $\mathbb Z[1/6]$ 上，故保持 $d_0$，逐地址可逆。取达到的每个 $s$ 上的总质量 $r_s$，先验 $p_\ell$，$z_\ell=\kappa|\gamma_\ell|$。两个可数概率边际处处正，$s^{z_\ell}$ 正且有限，故[双边际存在性](appendix-a-native-factor-halving.md#ou-factor-half-margins)与[唯一性](appendix-h-native-weight-canonicality.md#ou-native-weight-unique)给出下表，有限正因子只差互逆缩放。

$$
\begin{aligned}
T_{s\ell}&=A_s B_\ell s^{z_\ell},\qquad w(s)=F(s)A_s/r_s,\\
\sum_\ell T_{s\ell}&=r_s,\qquad \sum_s T_{s\ell}=p_\ell .
\end{aligned}
$$

合法槽上取 $E_\ell(q,a)=L(q,a)T_{s\ell}/r_s$，禁槽置零。各流可逆，总质量分别为 $p_\ell$，相加得 $L$。令 $\Pi(q,\ell)=\sum_a E_\ell(q,a)$，则

$$
\begin{aligned}
K_\ell(q,a)&=E_\ell(q,a)/\Pi(q,\ell)
=\frac{w(s)s^{z_\ell}}{\sum_{a'\ \mathrm{legal}} w(s_{a'}(q))s_{a'}(q)^{z_\ell}},\\
\bar K(q,a)&=L(q,a)/\mu(q)
=\sum_\ell\frac{\Pi(q,\ell)}{\mu(q)}K_\ell(q,a).
\end{aligned}
$$

于是初态及沿 $q_{i+1}=M_{a_i}q_i$ 的合法指令字在两律下的质量分别为

$$
\sum_\ell\Pi(q_0,\ell)\prod_{i=0}^{21}K_\ell(q_i,a_i),
\qquad
\mu(q_0)\prod_{i=0}^{21}\bar K(q_i,a_i).
$$

可逆性和行归一保证平稳与归一。两律的逐地址单边质量相同。这里没有逐步重抽无条件先验，也没有用时长加权。

按 [H.7.2](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-box) 在开盒 $3\times2\times1$ 内依次取 $(0,0),(1,0),(2,0),(2,1),(1,1),(0,1)$，末坐标均为零。第 $j$ 站用 $q_{2j}$ 和 $\phi_j=\rho H(q_{2j})e_2$，$H$ 是该节保乘法与伴随的四元数矩阵。时段 $[i,j)$ 上左、右字 $l_{ji},r_{ji}$ 分别把 $v_\alpha,v_b$ 按末步在左连乘，反走取逆。于是 $q_j=l_{ji}q_i\bar r_{ji}$，链取 $(I_3,H(l_{ji}))$。树上每键走连续两步。写

$$
I=\mathbf1_{\{q_{16}=q_0\}},\qquad
J=\mathbf1_{\{q_{16}=q_8,\ q_{22}=q_2\}} .
$$

$5\to0$ 在 $I=1$ 时用 $[10,16)$，否则反走 $[0,10)$。$4\to1$ 在 $J=1$ 时用 $[16,22)$，否则反走 $[2,8)$。两项都按带符号端点判断。

第 $j$ 站作弱变换 $H(q_{2j})^\dagger$，列在探测前都变成 $\rho e_2$。由端点式，连同两处接缝，$\bar q_{\rm end}l q_{\rm start}=r$。若用半径为 $\rho$ 的场代入两端，须再乘 $\rho^{-2}$。链的弱块遂为 $H(r)$，沿路径相乘取第二对角元的实部即 $X_P=\operatorname{Re}r_P$。树边对齐度至少为 $1/2$，故固定链与各站实符号类后可从根沿树选正对齐的代表，恢复相对符号，只余共同翻转。

由 [H.6.3 的协变性](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-trace)，此变换以外幂直和同时共轭每个门，振幅为零也成立。故只需七个右输运组成的元组 $\xi\in\mathcal D$。由右字母和两个比特，$b_*=|\mathcal D|\le4\cdot8^{22}$。每个合法柱集在两律下都有正质量，故支撑相同。$\omega_P(\xi)$ 把该纤维的全部初态、左右地址、符号和重数槽按上式求和，未截断原生律。

**2. 直接键与绕路。** 在同一起点同时取负两个三元组，守卫和权不变。给定过去和固定标记，下一步 $v_b$ 的均值为 $\sqrt3/2$，对照行也相同。从末步迭代，给定起点，普通 $n$ 步右字的四元数均值为 $(\sqrt3/2)^n$。特别地 $E_P r_{20}=3/4$。由 [@thm-ou-apph-native-gauge-higgs-preparation]，$X$ 在 $1,5/6,2/3,1/2$ 上的质量差为 $(\Delta,-\Delta,-\Delta,\Delta)$。其中 $\Delta>0$ 来自中间态右地址概率的后验方差。故 $\delta E X^2=\Delta/9$，尽管 $\delta E X=0$。

用 $A,B,C,D,E$ 依次记分点 $0,2,8,10,16,22$ 划出的五段右积，与带下标的缩放因子分开。按行走次序，

$$
\begin{aligned}
X&=\operatorname{Re}A,\\
Y&=\operatorname{Re}\big[(\bar B+J(E-\bar B))\bar C\\
 &\hspace{5em}{}\cdot(CBA+I(\bar D-CBA))\big],\\
X_{05}&=\operatorname{Re}[CBA+I(D-CBA)],\\
X_{14}&=\operatorname{Re}[B+J(E-B)] .
\end{aligned}
$$

后两行在实部内可取逆。两次回退时 $Y=X$，于是 $D_*=\delta E[(Y-X)\mathbf1_{\{I+J>0\}}]$，交集上两项替换要同时做。另有 $E_P X_{14}=(\sqrt3/2)^6$。事实上在 $J=1$ 时，反走 $[2,8)$ 和正走 $[16,22)$ 的带符号两端相同。固定标记、这两端与中间段，首尾无约束部分由平稳及归一消去。两段独立取相同的条件路径律，因为按可逆性反走一段仅引入固定的端点质量比，归一时消去。故 $J$ 修正均值为零，对照律同理。

**3. 原迹、解析控制与平均次序。** 记 [H.6.2](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-pair) 的配对矩阵为 $D(\phi,\mu_{\rm M})$，与上段的右积 $D$ 按自变量区分。该节用负分次空间到十六槽的酉映射，把狄拉克块及其转置、惰性元 $\bar\mu_{\rm M}$ 组成的对称矩阵按合同换基，再张量自旋交错矩阵。按上三角模对计一次，内积为矩阵迹内积的一半，自旋重数抵消这一半。故

$$
\begin{aligned}
\|D(\phi,\mu_{\rm M})\|_2^2&=2m_1\|\phi\|^2+|\mu_{\rm M}|^2,\\
\operatorname{Re}\langle D(\phi,0),D(\psi,0)\rangle_2
 &=2m_1\operatorname{Re}(\phi^\dagger\psi).
\end{aligned}
$$

具体沿用 [H.6.3](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-trace) 的 $A_i,w,V_i,h_e,\mathcal H_m$。按站点字典序、槽序、自旋序取外代数，$\tau=2^{-192}\operatorname{Tr}$。$V_i$ 保留 $-g(A_i+A_i^\dagger)$ 与配对产生、湮灭两项。下记该节的十六槽自旋权为 $w_{16}$，其两段常数仍为 $36,1$。每条无向边按较小坐标存一次，$U_{ij}$ 从 $j$ 到 $i$。用该节的 $32$ 维链表示与 [H.6.4 的门](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-gates)，取

$$
\begin{aligned}
\delta&=\beta/M,\qquad
\mathcal D_g=\left(\prod_e^{\rm ordered}e^{-\delta t h_e/2}\right)
             \prod_i e^{-\delta V_i/2},\\
T(\delta)&=\mathcal D_g^\dagger\mathcal D_g,\qquad
Z_M=\tau(T(\delta)^M),\\
\mathcal H_m&=\sum_i V_i+t\sum_e h_e,\qquad
Z_\infty=\tau(e^{-\beta\mathcal H_m}).
\end{aligned}
$$

实参下由厄米性及可逆性得正迹。按书写乘序列出指数中 $\beta$ 的乘子 $G_j$，每半步为 $-t h_e/(2M)$ 或 $-V_i/(2M)$，包括逆序半步和全部重复，精确演化仅取 $-\mathcal H_m$。在单个元组上令 $z_n=[\beta^n]Z_M$，$f_n=[\beta^n]\log Z_M$。乘开指数并对 $Z_M=\exp(\log Z_M)$ 求导得 $z_0=1,f_0=0$，对 $n\ge1$ 有

$$
\begin{aligned}
z_n&=\sum_{a_j\ge0,\ \sum a_j=n}
 \frac{\tau(G_1^{a_1}\cdots G_s^{a_s})}{\prod_j a_j!},\\
f_n&=z_n-\sum_{j=1}^{n-1}(j/n)f_j z_{n-j}.
\end{aligned}
$$

递推中始终用 $E_P z_j$ 替代 $z_j$ 即得 $\mathfrak F_{P,M}$ 的系数。先在实参下把伴随写成厄米门的逆序积，再以同样的 $\beta,p_x,p_y$ 复延拓两半，振幅线性乘整个狄拉克项，包括湮灭。取 $N=6$，$|E_{\rm box}|=7$，在振幅单位双圆盘上令

$$
\begin{aligned}
C_*={}&32|t||E_{\rm box}|+2gN\sum_s|w_{16}(s)|\\
 &+2N\left(|\mu_{\rm M}|+\sqrt{\binom{32}{2}2m_1}\,\rho\right),\\
R={}&\log(3/2)/C_* .
\end{aligned}
$$

每个 CAR 单项式范数至多为一。惰性元只计一次，狄拉克上三角元绝对值和由配对范数和柯西不等式控制。边的单粒子矩阵在两端平方为一、迹为零，本征值 $\pm1$ 各有 $32$ 个，占据本征模得 $\|h_e\|=32$。各生成元的时间份额相加为一，故 $\sum_j\|G_j\|\le C_*$。绝对展开得 $|Z_M-1|\le e^{|\beta|C_*}-1$，平均也满足。放大振幅域只须在界中相应放大半径因子。迹和平均均为整函数，柱集求和绝对且局部一致收敛。

在 $|\beta|\le R$，两个迹（单个及平均）距一至多 $1/2$，故从零出发的对数分支模至多 $\log 2$。在振幅单位圆上取柯西系数，或用四个符号权的绝对值和为一，界仍成立。对 $\beta$ 再用柯西估计求和，响应差从 $n$ 阶起的尾项模至多

$$
2\log 2\,\frac{(|\beta|/R)^n}{1-|\beta|/R},
\qquad |\beta| < R .
$$

回文积给 $T(-\delta)=T(\delta)^{-1}$，一次项为 $-\delta\mathcal H_m$，相乘即知二次项是 $\delta^2\mathcal H_m^2/2$。与 $e^{-\delta\mathcal H_m}$ 比较，两个三阶起的尾项各至多 $(|\delta|C_*)^3 e^{|\delta|C_*}/6$。对 $M$ 个因子逐一替换，其余因子合计范数界为 $e^{(M-1)|\delta|C_*}$，故总误差至多

$$
\frac{(|\beta|C_*)^3 e^{|\beta|C_*}}{3M^2}.
$$

迹及平均继承此界，在迹圆盘上沿线段积分给对数的利普希茨常数二。故两响应在上述闭圆盘上一致收敛，各固定阶系数也由柯西公式收敛。实 $\beta$ 的紧区间上，实振幅域内逆演化的范数至多 $e^{|\beta|C_*}$，正归一迹及平均至少为 $e^{-|\beta|C_*}$。振幅柯西公式给出原点迹导数的收敛。对 $A=\mathfrak Z$ 用 $A_{xy}/A-A_x A_y/A^2$（下标为振幅导数）和四个实对数即得两响应在实紧区间上一致收敛。

对每一模作粒子数相位共轭，非零迹要求该模产生与湮灭平衡。二分图一侧的占据宇称使跃迁数为偶。到八阶为止，未抵消的十六次顶点至少需八个配对来抵消，总长度至少九。故十六次顶点先平衡，配对再平衡。迹、平均和两种对数到七阶的奇次项均为零。写未标记站 $p_i=1$，由回文展开二阶为 $\tau(\mathcal H_m^2)/2$，即

$$
\begin{aligned}
f_2=z_2={}&Ng^2 2^{-16}\sum_s|w_{16}(s)|^2+N|\mu_{\rm M}|^2/4\\
 &+(m_1\rho^2/2)\sum_i p_i^2+8t^2|E_{\rm box}|.
\end{aligned}
$$

每个产生单项式只能配自己的伴随，两个次序抵消二分之一，要求相应模全空或全满，各自的概率为 $2^{-16}$ 或 $2^{-2}$。每边须往返，贡献为矩阵元模方和 $32$ 的四分之一乘 $t^2$。故 $f_2$ 与历史无关。先从平均提出 $e^{\beta^2 f_2}$，再展开余下指数和对数，得

$$
\begin{aligned}
\mathfrak F_{P,M}={}&\beta^2 f_2+\beta^4 E_P f_4+\beta^6 E_P f_6\\
 &+\beta^8\big(E_P f_8+\tfrac12\operatorname{Var}_P f_4\big)
 +O(\beta^9).
\end{aligned}
$$

方差在取响应前用代数平方计算。直至六阶都可逐项沿用固定背景对数的平均，原因正是二阶确定。

**4. 哪条路在六阶留下差？** 两种读法都要求两个振幅各为奇次。零跃迁时，各站偶算子作用在分开的占据因子上，标架中各站迹确定，故对数相加，混合项为零。两次跃迁按站点占据宇称只能用同一边两次。再数每站弱双重态模的宇称。狄拉克对改变它，惰性对和十六次顶点保持它（后者有八个双重态槽）。跃迁中只有弱双重态跃迁在两端改变它。因此必须在 $01$ 上有一次弱双重态和一次弱单态跃迁。弱单态输运为恒等，整个项对 $r_{20}$ 实线性，故两律均值相同。对数扣除项中各迹字的宇称可相加，结论仍成立，亦覆盖四点差分读出的高奇次。

四阶只须算两标记狄拉克顶点加两次跃迁。六阶的四次跃迁也只余这两个顶点，六次跃迁则无探针。用纯跃迁迹归一化两插入迹，即给出这一部分的固定背景对数，因为单插入按粒子数平衡为零。这是在原迹中选项，其余部分仍用第 3 步的递推。

令 $Q_e$ 为 $h_e$ 的单粒子矩阵，$B_h$ 按正向半步连乘 $e^{-\delta tQ_e/2}$，$S=B_h^\dagger B_h$。外积逐位置求导相加给 $h_e$，故跃迁演化是相应外幂直和。循环迹中相邻站点半步合为整层。按循环作用次序，从产生到湮灭隔 $k=0,\ldots,M-1$ 个跃迁周期。每个 $k$ 有 $M$ 个产生层选择，每项权 $\delta^2$，合计为 $\beta^2$ 乘 $k$ 的均匀平均。$k=0$ 时异站算子可交换，两个次序抵消阶乘。

两粒子输运是下式的二重外幂，

$$
\begin{aligned}
F_k&=S^k(I+S^M)^{-1}=\frac{\exp(uD_h)}{2\cosh(D_h/2)},\\
D_h&=M\log S,\qquad u=k/M-1/2 .
\end{aligned}
$$

事实上，实 $\beta$ 下对角化正定 $S$。被产生的两模 $i,j$ 必须恰为随后湮灭的两模，初始为空，贡献 $\lambda_i^k\lambda_j^k$。湮灭按伴随逆序，符号为正。其余模贡献 $\prod_{l\ne i,j}(1+\lambda_l^M)$。除以完整跃迁迹，归一因子抵消，只余两个 $F_k$ 本征值的积。换回原基即为二阶子式。

$S$ 保持双重态和单态分解。两端都排双重态在先，子式成为两条传播线系数的乘积。谱坐标中双重态路径 $P$ 带 $H(r_P)$，单态带恒等，自旋、色均不动。设两条路径的标量系数为 $a,b$。$F_k$ 厄米，回文积使反向路径系数相等且为实数。由第 3 步的实内积式，输运双重态列并合并互为共轭的两向后，$\beta^2$ 平均内得到

$$
4m_1\rho^2\,a b\,X_P .
$$

单态线没有额外归一因子。

由逆序性 $\log S$ 在零附近为奇函数。保留次序，设指定三跳字在 $S$ 中除去 $(-\delta t)^3$ 后的权为 $w_3$。因 $S$ 与一次生成元的指数到二阶一致，从三阶扣去该指数给出的 $1/6$，故在 $D_h$ 中该字系数为 $(-\beta t)^3 v(w_3-1/6)$。展开得

$$
\begin{aligned}
F_k={}&\tfrac12\big[1+uD_h+(u^2/2-1/8)D_h^2\\
 &\quad{}+(u^3/6-u/8)D_h^3\big]+O(\beta^4).
\end{aligned}
$$

相邻站间只出现奇数步。分别除去 $-\beta t$ 与 $(-\beta t)^3$，一步及指定三步的系数是

$$
a_1=u/2,\qquad a_3=u^3/12-u/16+(u/2)v(w_3-1/6).
$$

记均匀平均为 $\langle\cdot\rangle$。从 $0$ 至 $M-1$ 逐次对幂作差，$k,k^2,k^3,k^4$ 的和依次为 $M(M-1)/2$、$M(M-1)(2M-1)/6$、$M^2(M-1)^2/4$、$(M-1)M(2M-1)(3M^2-3M-1)/30$。代入得

$$
\langle u^2\rangle=(1+2v)/12,\qquad
\langle u^4\rangle=1/80+v/12-v^2/30.
$$

故四阶是 $4\langle a_1^2\rangle m_1\rho^2 t^2 X=K_M X$，均值为 $3K_M/4$。六阶若单态走三步，弱线仍给 $X$。弱线若折返也约成直接键。从 $0$ 出发不折返，先到 $1$ 就无法再走两步回 $1$，先到 $5$ 则只能走 $5,4,1$ 才能到达。此时单态直走。

只保留横组和竖组。横组先行时，两横半步包住竖组，无法依次走竖、横、竖，$w_3=0$。竖组先行时，两竖半步各出一步，中间横组出完整一步，$w_3=1/4$。其他组只取恒等。差的六阶系数遂为 $4\langle a_1a_3\rangle t^4m_1\rho^2 D_*$，且

$$
\begin{aligned}
-4\langle a_1a_3\rangle
 &=\big(1/8+(1/6-w_3)v\big)\langle u^2\rangle
   -\langle u^4\rangle/6\\
 &=1/120+(1/48-w_3/12)v+(1/30-w_3/6)v^2 .
\end{aligned}
$$

代入即得表中 $d_M$，第 3 步的收敛给出精确值。两插入只带 $p_xp_y$，两读法均取一。两跳中的其他振幅幂只须在两律间相消，同一律下两种六阶读数无须相等。

**5. 八阶反馈。** 用第 3 步的递推只留跃迁，所得 $f_4$ 记为 $L_M$，对 $t$ 四次齐次。除去确定的多项式，原 $f_4$ 为

$$
\begin{aligned}
&L_M+K_M(p_xp_y X+p_y U+p_x V+W_0),\\
&U=X_{05},\qquad V=X_{12}+X_{14},\\
&W_0=X_{23}+X_{34}+X_{45}.
\end{aligned}
$$

两跳必用同一边。站点字母若只涉及一个端点，可在另一端换标架消去链，边外站点须自行平衡。若各端点各有一个字母，两跳只能传递一对粒子，十六次项无从平衡。两惰性对只用单态，惰性对与狄拉克对混合违反弱宇称。余下两狄拉克对由第 4 步逐边计算。零跳和 $z_2^2$ 都确定。

记 $\delta\operatorname{Cov}$ 为持续律协方差减对照律协方差。第 3 步给出完整系数

$$
\begin{aligned}
H_M^{\mathcal R}={}&\mathcal R\,\delta E f_8
 +K_M\delta\operatorname{Cov}(X,L_M)+K_M^2\,\Xi,\\
\Xi={}&\delta\operatorname{Cov}(U,V),\\
f_8={}&z_8-z_2z_6-z_4^2/2+z_2^2z_4-z_2^4/4 .
\end{aligned}
$$

末行来自对数展开。每条后续树边给定早先字的均值均为 $3/4$，故 $\operatorname{Cov}(X,W_0)=0$。$(p_xp_y X)^2$ 为偶次，两探针都消去它，所以 $\Delta/9$ 本身不提供所求项。半方差中只有列出的两组交叉项留下。

把每个汤川参数和其共轭视作变量，这是从实、虚部出发的可逆复线性代换。固定 $g,t,\rho,\mu_{\rm M}$，有

$$
[y_e\bar y_e y_d\bar y_d]\,H_M^{\mathcal R}
=6\left(\frac{t^2\rho^2(1+2v)}{12}\right)^2\Xi .
$$

在 $\mathcal R\,\delta E f_8$ 中，零跳确定，两跳仍由第 4 步相消。四个汤川因子和至少四跳已用尽八个位置，容不下十六次顶点或惰性插入。只含跃迁和狄拉克项的子级数分解成轻子与夸克两迹之积。因为跃迁保持两族，先排轻子模后，每个偶夸克项中的前序宇称符号抵消，每个指数按两个可交换部分分解，归一迹在两个占据因子上相乘，精确演化也一样。固定背景取对数成为和，没有该交叉系数。这里仅在抽系数时使用分解。含 $L_M$ 的协方差项对汤川参数只有二次，而 $K_M^2$ 中 $m_1^2$ 给出因子六。

**6. 在原生先验中构造同时非零点。** 必须让 $D_*$ 与 $\Xi$ 来自同一套共用权。固定增益，令 $s_0=1/2$，固定一个出现项 $l$，另取一列出现项 $h$ 使 $z_h\to\infty$。给定 $0 < \lambda < 1$，选列因子

$$
\begin{aligned}
B_h&=1,\qquad B_l=\frac{\lambda}{1-\lambda}s_0^{z_h-z_l},\\
B_i&>0\quad(i\ne h,l),\qquad
\sum_{i\ne h,l} B_i\le s_0^{2z_h}.
\end{aligned}
$$

余项按几何级数分配。令 $A_s=r_s/\sum_i B_i s^{z_i}$，以所得列和为先验。由唯一性，这给出全支撑先验的实际缩放，每个出现项保有自己的质量。对每个达到的 $s$，$l,h$ 两项之比为 $\lambda(s_0/s)^{z_h-z_l}/(1-\lambda)$，其余合计与 $h$ 之比至多 $s_0^{z_h}$。所以 $T_{sl}/r_s$ 趋于 $\lambda\mathbf1_{\{s=s_0\}}$，$h$ 的份额趋于其补。极限持续律由两个可逆次概率流相加得到，

$$
\lambda L\mathbf1_{\{s=s_0\}},\qquad
L f_\lambda,\qquad f_\lambda=1-\lambda\mathbf1_{\{s=s_0\}} .
$$

各用行质量为初始质量，在正行上归一得核。各份额由一控制，对 $L$ 用支配收敛，余项总质量趋零。前两流每个固定柱集按行归一收敛，若经过极限零质量状态，柱集质量由平稳性受该状态质量控制而趋零。每个起点字数有限，对起点求和有 $\mu$ 控制，故一切有界字函数的期望都收敛。

第一流的贡献随 $\lambda$ 线性变化。第二流在长 $n$ 的普通连续段上，初始行因子消去，所得质量是对照柱集质量乘以

$$
\frac{\prod_{i=0}^{n-1} f_\lambda(q_i,a_i)}
     {\prod_{i=1}^{n-1}(1-\lambda a(q_i))},
\qquad
a(q)=\sum_{a:\,s=s_0}\bar K(q,a).
$$

若有最小相融度槽，必有 $m=0$，因为 $(400/3)3^{-6} < 148/9$。对每个 $b$ 至多有一个这样的 $\alpha=-qb\bar q$。故 $a(q)$ 是 $(148/9)/(400/3)$ 的零至八倍，最大值 $a_*=74/75$ 在 $q=1$ 取到。固定长度时上式只有有限种有理函数，分组后系数绝对可和。于是任一有界段函数的极限期望是 $\lambda$ 的有理函数，在 $\lambda_*=1/a_*$ 的极点阶数至多 $n-1$。只用概率区间外这个点检验非恒等性。

**最高阶极点取出哪些字？** 令 $\mathcal G=\{q:a(q)=a_*\}$。这恰好要求共轭作用置换三元组立方体，保持最短边差向量，因而是坐标轴的带符号置换。从中走最小步有 $q'=q\bar u_b$，仍在其中，因为 $u_b$ 绕体对角线转 $2\pi/3$。其余合法步的 $s$ 是 $2/3,5/6$。若两端都在 $\mathcal G$，则 $q'\bar q$ 的共轭旋转有整数迹，而实部为 $s$ 的单位四元数给出迹 $1+2\cos(2\arccos s)=4s^2-1$，两个值均非整数。

将极限 $D_*,\Xi$ 分别乘 $(1-\lambda a_*)^{21}$ 后在 $\lambda_*$ 求值。对照律固定。只有 $Y$ 和 $X_{05}X_{14}$ 的期望分别可能贡献，因为第 2 步给出 $E_P V$ 恒定，$U$ 及 $UX_{12}$ 至多用前 $16$ 步。上式要求 $q_1,\ldots,q_{21}$ 全在 $\mathcal G$，所以第 $1$ 至 $20$ 号步都取最小值。对两个外步，在 $q_1$ 处按对照律的可逆性反看入步，在 $q_{21}$ 处正看出步。两行乘 $f_{\lambda_*}$ 后行和都为零。由同时反号对称，入步的 $v_{b_0}$ 加权和也为零，因为反向只把三元组取负，实部恒定。

按 $I,J$ 展开。无 $J$ 的项对末步求和消失。只带 $J$ 的项对 $v_{b_0}$ 实线性，$J$ 本身不涉及 $q_0$，反看首步求和也消失。若 $IJ=1$，则 $q_0,q_{22}$ 也在 $\mathcal G$，两个外步也须最小。两个求值因而等于同一个正因子 $\mu(\mathcal G)[a_*(1-\lambda_*)]^{22}$ 分别乘以下两行的平均，

$$
\begin{aligned}
&IJ\,\operatorname{Re}[(E-\bar B)\bar C(\bar D-CBA)],\\
&IJ\,(\operatorname{Re}D-\operatorname{Re}(CBA))
      (\operatorname{Re}E-\operatorname{Re}B).
\end{aligned}
$$

在 $\mathcal G$ 内，每个右三元组恰配一个等权的最小地址。因此每步提出 $a_*(1-\lambda_*)$ 后，这里的 $22$ 个右三元组独立均匀，反看入步也保持均匀。此均匀律只用来算极点系数。

对五段加帽表示将 $v_b$ 换成 $u_b$ 后的积。最小步使段初态右乘帽积的逆。于是 $IJ=1$ 等价于 $q_8=q_0$、$q_{16}=q_8$、$q_{22}=q_2$，即 $\widehat B\widehat A=\widehat D\widehat C=1$ 且 $\widehat E=\widehat A$。给定任一可能的列表

$$
\widehat A=a,\quad \widehat B=\bar a,\quad
\widehat C=c,\quad \widehat D=\bar c,\quad \widehat E=a,
$$

五段各自受限，仍相互独立。记该条件下的均值为 $\mathbb E_{a,c}$。字逆序并逐个取负，两个积同时取逆，概率不变。于是 $\bar B,E$ 同分布，记共同均值为 $m$。第一行含 $\bar C\bar D$ 的项均值为零，其余用 $\bar C C=\bar B B=1$ 得

$$
\mathbb E_{a,c}\operatorname{Re}[(1-EB)A]
=(1-|m|^2)\mathbb E_{a,c}\operatorname{Re}A\ge0 .
$$

$a=c=1$ 有正质量。帽积为一的六步段，三对逆步给右积一，六次重复给右积负一，因为 $v_b$ 的角为 $\pi/6$。故此时 $|m| < 1$，而 $\operatorname{Re}A\ge1/2$，第一行平均严格正。

**第二行的正性。** 含 $D$ 的项由 $E,B$ 实部均值相等而消失，余下是 $\operatorname{Re}(CBA)$ 与 $\operatorname{Re}B$ 的条件协方差。对 $c$ 平均时要求 $C,D$ 返回，这两段独立于另三段，$C$ 的四元数均值是实数 $h\ge1/2$。因为同时用 $i$ 或 $j$ 共轭所有三元组保持分布与返回，逐坐标取均值时虚部全消失。

两步段满足

$$
\begin{aligned}
x_a&=\operatorname{Re}A=(2+\operatorname{Re}a)/3,\\
\mathbb E[A\mid\widehat A=a]&=\frac{x_a}{1+\operatorname{Re}a}(1+a).
\end{aligned}
$$

确实，两步三元组为 $b,b'$ 时，实部分别为 $(9-b'\cdot b)/12$ 与 $(1-b'\cdot b)/4$。用 $u_b=v_b^2$ 和实部的循环不变性有 $\operatorname{Re}(A\bar a)=\operatorname{Re}A$。又

$$
a=(1-b'\cdot b+b'+b+b'\times b)/4 .
$$

相反或相同给 $1$ 或 $u_b^2$。一处不同，叉积在两处相同坐标上取 $\pm2$，由正交性与和向量一处同号、一处反号。两处不同，叉积在这两处取 $\pm2$，另一处为零。故 $a$ 只能为一、带符号的虚坐标单位或各坐标为 $\pm1/2$ 的单位，绝无负一。若 $a\ne1$，绕其虚轴的非平凡立方体旋转保持条件律，均值在 $1,a$ 的实张成空间中。两个实投影同为 $x_a$，解得上式。$a=1$ 时两步相消。

给定 $\widehat B=\bar a$，令 $s=\operatorname{Re}B$，$r=\operatorname{Re}(Ba)$，二者同分布。为证此点，取一般帽积 $U_0$、右积 $R_0$ 的最小步字，从一出发。右序列唯一决定左序列，终点为 $\bar U_0$，左积为 $\bar U_0R_0$。把各状态共轭会交换左右三元组，双射到帽积为 $\bar U_0$ 的最小步字。再反走并取逆地址，帽积恢复 $U_0$，右积成为 $\bar R_0 U_0$。此双射保持右序列的均匀质量，故 $\operatorname{Re}R_0$ 与 $\operatorname{Re}(\bar U_0R_0)$ 同分布。取 $U_0=\bar a$ 即可。

固定 $a,B$ 并要求 $C,D$ 返回，将 $\operatorname{Re}(CBA)$ 对 $C,A$ 平均，得到 $h x_a(s+r)/(1+\operatorname{Re}a)$。$s$ 的条件律不依赖 $c$，故对 $c$ 平均后的协方差为

$$
\frac{h x_a}{1+\operatorname{Re}a}\operatorname{Cov}(s+r,s)
=\frac{h x_a}{2(1+\operatorname{Re}a)}\operatorname{Var}(s+r)\ge0 .
$$

$a=1$ 时 $s=r$，前述两种六步积使方差严格正。因此两个极点系数都严格正。两有理函数在 $(0,1)$ 内各至多有有限个零点。取共同非零点，由收敛知在当前增益下已有实际的全支撑先验使两量同时非零。这里未规定它们在概率区间内的符号。

**7. 开稠密性和先固定物质的情形。** 若全支撑先验在 $\ell^1$ 中趋于全支撑先验，则相应缩放表一致紧，因为有限矩形外质量受两个边际尾和控制，收敛序列的有限多个首项可另扩大矩形覆盖。任意子列经对角抽取有逐格收敛的子列，由紧性得 $\ell^1$ 收敛，极限有指定边际。各格除以 $s^{z_\ell}$ 后，所有二阶子式为零的关系传到极限。任选正主元，用经过它的子式即可把商表分解为行列因子，正边际迫使因子全正。唯一性确定极限，故整列收敛。每个固定状态和标记的边质量、行和与转移行遂收敛。带标记柱集质量逐项收敛，可数极限概率有质量任意接近一的有限子集，故全变差收敛。两矩均连续。

从任意给定先验到第 6 步的见证，在列因子间插值

$$
B_i(\theta)=(1-\theta)B_i^{(0)}+\theta B_i^{(1)},\qquad 0\le\theta\le1 .
$$

逐行归一到 $r_s$，取列和得全支撑先验。各格连续且总质量为一，同样给出直至两端的 $\ell^1$ 连续性。内点 $\theta_0$ 附近允许复 $\theta$，记 $\eta=|\theta-\theta_0|/\min(\theta_0,1-\theta_0)$。每个因子和每个和 $\sum_i B_i(\theta)s^{z_i}$ 都是有限值仿射函数，由两端正性知相对变化至多 $\eta$。故 $\eta < 1$ 时，缩放格、$E_i$ 及其行和的相对变化至多 $2\eta/(1-\eta)$，行和用中心处正性。取 $\eta\le1/10$，分母不为零，转移核与中心值之比的模至多二。每个带标记柱集的全纯延拓受中心质量的 $2^{23}$ 倍控制，故对有界字函数求和局部一致收敛。于是 $D_*\Xi$ 在内部实解析，在见证端附近由连续性非零。零点不能在内部聚集，所以任意接近给定先验都有同时非零点。这证明同时非零集开稠密，$D_*$ 单独非零集也开稠密。

对这样的同时非零先验，第 5 步的交叉系数使每种例外次序、每种探针的 $H_1^{\mathcal R}$ 都是汤川实、虚部的非零实多项式。有限乘积非零，逐变量用一元多项式唯一性，零集无内点。

若先固定物质参数，对各例外次序和探针，先在第 5 步逐个汤川系数取第 6 步极限，所得多项式的系数为 $\lambda$ 的有理函数。两个极限流均与 $\kappa$ 无关。乘 $(1-\lambda a_*)^{21}$ 后可在 $\lambda_*$ 求值，因为单个期望极点至多 $21$ 阶，各期望乘积有一个因子恒定（$E_P X$ 或 $E_P V$）。每次求值得到的多项式都由交叉系数及 $\Xi$ 的严格正极点系数保证非零。排除这些多项式乘积的零集。对其余汤川数据，所有例外八阶系数的极限都是非零有理函数。在 $(0,1)$ 中同时避开它们和两矩的零点。每个增益下再用极限取得实际见证，对两矩和这些八阶系数的乘积作上述插值，便得所需开稠密集。例外代数集可以与增益无关，先验集则可随增益变。

**无一致正下界。** 固定一个出现项 $l$，用从 $\mu$ 出发、全程使用 $K_l$ 的路径作比较。持续律共用初态，在后验抽到 $l$ 时共用整条路径，全变差代价至多 $1-p_l$。把对照律从末步往前逐步换成 $K_l$，每次未换的前缀平稳，行距离的 $\mu$ 均值至多 $\sum_q\mu(q)(1-\Pi(q,l)/\mu(q))=1-p_l$。故两无标记律相距至多 $23(1-p_l)$。全支撑先验仍可使 $p_l\to1$，从而元组质量之差趋零。由第 3 步的统一界和实迹下界，各固定阶系数之差以及实紧区间上的响应之差也趋零。

**8. 有限抵消判据。** 本步改用 $A=\sum_\xi\omega_{\mathbb P}(\xi)Z_M(\xi)$、$B=\sum_\xi\omega_{\mathbb P_0}(\xi)Z_M(\xi)$。首行在零振幅取值与求导，次行在四组符号处取值。定义

$$
\begin{aligned}
N_T={}&(A A_{xy}-A_x A_y)B^2\\
 &-(B B_{xy}-B_x B_y)A^2,\\
N_S={}&A_{++}A_{--}B_{+-}B_{-+}\\
 &-B_{++}B_{--}A_{+-}A_{-+}.
\end{aligned}
$$

每个实 $\beta$ 下，响应差与相应分子同号，包括等号。第一种差为 $N_T/(A^2B^2)$，第二种为次行两正乘积之比的对数乘 $1/4$。在 $\beta=0$ 迹为一，故分子的首个非零系数分别乘一或 $1/4$ 就是差的首系数。这里相乘的是标量平均。也可直接求导看出反馈。归一权 $\omega_P Z_M/\mathfrak Z_{P,M}$ 的导数是该权乘上 $\log Z_M$ 导数减其加权均值，故零振幅混合导数等于固定对数混合导数的加权均值加两个一阶导数的加权协方差。

**固定片数或精确演化。** 令 $d=2^{192}$，有限时 $s_M=26M$，$s_\infty=1$。对每个分子，恒等为零当且仅当下列各阶系数全零，

$$
0,\ldots,3J_M-1,\qquad J_M=(5 b_* d^{s_M})^4 .
$$

由第 3 步和分子公式，这些是关于两组精确质量及实物质坐标的多项式条件，链常数固定。

事实上，在零振幅或四组符号处，厄米门生成元的指数矩阵元是至多 $d$ 个实本征值为频率的指数和。总阶 $j\le2$ 的振幅导数允许各项再乘关于 $\beta$ 的多项式，次数至多为 $j$。对 $U'=GU$、$U(0)=I$ 求振幅导数，$G$ 对振幅仿射，正阶导数初值为零，驱动项是常矩阵乘低阶导数。在本征基中从零到 $\beta$ 积分，核为 $e^{\lambda(\beta-s)}$。作用到 $s^k e^{\eta s}$，若 $\lambda=\eta$ 则次数升一，否则分部积分给次数至多 $k$，频率只用 $\lambda,\eta$。这也处理重根。

每片有 $2(7+6)$ 个门。相乘取迹后，合并全部元组和五组振幅，单迹至多用 $5b_*d^{s_M}$ 个和频率。每个乘积含四个标量因子，合计至多两次求导。故分子至多有 $J_M$ 个频率，次数至多二，被各不同频率的 $(\partial_\beta-\lambda)^3$ 之积消去。此首一常系数方程反复求导即由初值决定全部高阶导数，整性给出判据。

**所有片数。** 固定一个次序及一个分子 $N$。它对全部片数恒为零，当且仅当上述检验对以下片数都通过，

$$
1\le M\le L,\qquad L=3(5b_*d)^4 .
$$

固定实步长 $\delta$，考察序列 $N(M\delta,M)$。实探针下 $T(\delta)$ 正定，幂的矩阵元由正本征值的 $\lambda^M$ 张成。总阶 $j\le2$ 的振幅导数还可引入关于 $M$ 的多项式因子，次数至多为 $j$。对 $U_{M+1}=T U_M$、$U_0=I$ 求导，本征基中的驱动只含低阶导数，故是 $M^k\eta^M$ 的组合，$k\le j-1$。对齐次乘子 $\lambda$ 取特解 $\eta^M p(M)$。若 $\eta\ne\lambda$，算子 $\eta p(M+1)-\lambda p(M)$ 在次数至多 $k$ 的空间上为对角非零的三角阵。若二者相等，$\lambda>0$，前向差分按首项把次数至多 $k+1$ 的空间满射到次数至多 $k$ 的空间。补齐次解满足初值即可。

四因子乘积的底数至多 $(5b_*d)^4$ 个，分别是四个本征值之积，次数至多二。每个底数对应的前移算子因子 $(\mathrm{shift}-\lambda)^3$ 相乘即消去序列。首 $L$ 项全零便推出后项全零。对每个实 $\delta$ 都成立，而固定 $M$ 时 $\beta=M\delta$ 跑遍实轴。精确演化由第 3 步取极限，必要性显然。

若有检验未通过，以 $r$ 表示前 $L$ 个片数中找到的最小非零阶。在零附近取步长 $\delta$，对汇总的 $5b_*d$ 个本征值保留重数，取全部有序四元组，允许重复，得到阶数 $L$ 的首一递推。其系数即便在本征值交叉处也关于 $\delta$ 解析。因为这些系数是所汇总本征值的对称多项式，故是各特征多项式乘积的系数的多项式，后者由解析矩阵元给出。这里可逐齐次部分消去字典序最大单项式。对其递减指数列 $a_i$，选第 $i$ 个初等对称多项式的幂 $a_i-a_{i+1}$，末尾补零，所得乘积具有相同首项。固定次数下反复相减即终止。于是首 $L$ 项在 $\delta$ 的 $r$ 阶以下全零的性质传给全部 $M$，对 $\beta$ 等价。

每个固定阶的分子系数都是 $v$ 的多项式，常数项为精确系数。由回文逆序性，零附近的 $\log T(\delta)$ 只有奇次。写其系数为 $C_{2j+1}$，则

$$
\begin{aligned}
T(\beta/M)^M
 &=\exp\left(\sum_{j\ge0} C_{2j+1}\beta^{2j+1}v^j\right),\\
C_1&=-\mathcal H_m .
\end{aligned}
$$

振幅有界时 $T-I$ 在小步长下一致小，矩阵对数级数收敛。上式也由绝对收敛定义 $(\beta,v)=(0,0)$ 附近的解析延拓。每阶只有有限项，乘积与取探针保持这些性质。$r$ 阶多项式非零，故只在有限个根上例外。其余片数的首阶即 $r$，根所对应的片数（可能包括 $v=0$）分别用固定片数检验即可。

**9. 共同的严格区间。** 若首项为 $c\beta^j$，只须使第 3 步从下一可能阶起的尾界严格小于 $|c|\beta^j$。除一片竖组先行外，表中 $d_M\ge1/128$，因为 $(1-2^{-4})/120=1/128$。故 $D_*\ne0$ 时在这些次序和片数上，以下条件保证符号为 $-\operatorname{sgn}D_*$，

$$
0 < \beta\le R/2,\qquad
4\log(2)\,\beta^2 < R^8 |t|^4 m_1\rho^2 |D_*|/128 .
$$

若例外处 $H_1^{\mathcal R}\ne0$，再要求 $4\log(2)\,\beta < R^9|H_1^{\mathcal R}|$。对有限多个例外次序与读法取共同范围。尾界取等不能裁决。一般地，若 $r$ 阶多项式在 $v=0$ 非零，收敛及余下片数的有限性使它在非例外片数上模有正下界。由分子与差的首系数关系，同一尾界给出共同区间，再单查有限个例外即可。

**若精确演化的首阶升高，怎样排除趋向零的正根？** 先对要求的所有次序、读法与片数（含精确演化）排除恒零分子，任有一个恒零便无共同严格区间。对每个首阶升高的次序和读法，用第 8 步延拓令 $g(\beta,v)=N(\beta,v)/\beta^r$。低于 $r$ 阶的系数多项式有无穷多个零点，故恒零，商解析。设 $g(\beta,0)$ 在零点的消失阶为 $k>0$。取小圆只包住这个零点，边界无零。紧性保证 $v$ 近零时边界仍无零。令

$$
s_j(v)=\frac{1}{2\pi i}\oint\beta^j
       \frac{\partial_\beta g(\beta,v)}{g(\beta,v)}\,d\beta,
\qquad j\ge0 .
$$

积分沿正向，所得函数解析。对数导数在每个根的留数为其重数，故得到圆内根按重数计的幂和，$s_0$ 连续且为整数，仍等于 $k$。任意缩小圆再用同一论证，知所有根趋零。充分小的正 $v$ 下没有零根，因为 $g(0,v)$ 是非零多项式。对 $a=0,1$ 取 $k$ 阶矩阵 $H_a=(s_{i+j+a})_{0\le i,j<k}$，根的共轭对称性使其为实对称矩阵。以正惯性数减负惯性数为符号差，共同严格区间的充要条件是在每个这样的情形下，对充分小的正 $v$ 均有

$$
\operatorname{signature}H_0+\operatorname{signature}H_1=0 .
$$

事实上，对实多项式 $p$，若次数小于 $k$，两二次型分别为 $\sum_z m_z z^a p(z)^2$，按不同根 $z$ 求和，$m_z$ 为重数。给不同根指定满足共轭关系的值，可用次数低于不同根数的多项式插值。共轭系数后仍满足这些取值，由唯一性知系数为实。非实共轭对给出 $2m_z\operatorname{Re}(z^a w^2)$，其中 $w$ 是复坐标，旋转坐标即得一正一负。实根给一个与权同号的方向，求值映射的核给零。故两个符号差之和是不同正根数的两倍。

当 $v\downarrow0$，每个矩阵取不恒零解析子式的最大阶。由首个非零项，这个子式在充分小的正 $v$ 上不为零，更大子式恒零，若全零则秩为零。因此秩恒定，本征值连续给出惯性恒定。若和为正，沿 $v=M^{-2}$ 有正根趋零，无法共用区间。若和为零，充分大的片数在该小圆内无正根。剩下有限个片数及精确演化各有自己的严格区间，取交即可。这是解析函数判据，逐个片数可区分本身不足以完成这一步。
:::

## H.8.3 等号与共同作用量 {#sec-ou-apph-annealed-scope}

$\beta=0$ 时两响应均为零。任一标记列缺失、$\rho=0$ 或 $m_1=0$ 时，至少一个振幅不再出现，零半径处归一化对齐度无定义。$t=0$ 时换标架后站点迹确定，平均后对数仍按站相加。若 $C_*=0$，所有生成元均为零。若只剩一个有效倾斜值 $z$（包括零增益延拓），由分解和唯一性得 $T_{s\ell}=r_s p_\ell$，$w(s)$ 正比于 $F(s)s^{-z}$，转移行都等于对照行，各阶相同。以上退化都没有给出严格参数域内的恒等例。插入宇称会因偶奇维数相等而在 $\beta=0$ 得零迹，不能沿用对数论证。给定背景上的纯链标量能量虽无混合导数，放入平均却可能改变背景权。

在本节的全支撑先验中，严格域内的 $D_*$ 能否为零，能否取两种符号，仍待判定。若 $D_*=0$，或一片竖组先行，即使后者有 $D_*\ne0$，下一个条件也要用完整八阶式。容许质量与物质数据能否使任一读法在指定片数或所有片数满足恒等条件，仍是开放问题。开稠密性没有赋予先验或耦合常数任何概率分布。

[按零点等权计数](appendix-h-native-zero-counting-limit.md#thm-ou-apph-native-zero-counting-limit)时，每次截断都要重新标定。每个固定有限标签集的质量趋于零，故第 7 步的开稠密性无法判定这族律的符号。令 $\lambda=\lim T\kappa_T$，以 $D(\lambda)$ 表示相应的 $\delta E Y$，$\mathcal H$ 表示 $24$ 个 Hurwitz 单位。[两次带符号回返的联合计算](appendix-h-native-counting-annealed-law.md#thm-ou-apph-native-counting-annealed-law)给出 $D(\infty)<-\mu(\mathcal H)/25000$，且在 $10^9\le\lambda<\infty$ 时有 $D(\lambda)<-\mu(\mathcal H)/50000$。对满足[第 6 节计数误差界](appendix-h-native-counting-annealed-law.md#ou-counting-annealed-sign)且 $T\kappa_T\ge10^9$ 的非空截断，后一界也成立。因此凡 $d_M\ne0$，两种差的六阶系数都严格为正。正的有限乘积中，$D$ 至多有有限多个零点，它们是否存在仍待判定。竖组在先的单片仍须检验[完整八阶项](appendix-h-native-counting-annealed-law.md#ou-counting-annealed-trace)。这里没有得到这族律的 $\Xi$ 非零结论。

[第 15 章](ch15-unified-verdict-and-open-roadmap.md)要求共同作用量确定联合计重。这里的书面推导限于指令时刻、第一条树边和有限盒的正热迹。格点关联、分块、弱群嵌入、半径、出现项先验、增益、能量与时间标定、真空和独立的四维动力学仍是模型输入。[主联络与刚度公设](https://github.com/the-omega-institute/trureturing-books/blob/13d502ecd799698cb051e864f6b054642b21760d/books/quantum-geometry/zh/ch39-s11-af-gut-arc-field-grand-unification.md#L9-L51)下几何与场的振荡和能否与此热泛函等同仍未解决。

四问仍为 $4/4$ 模型见证、$0/4$ 第一性原理推导。无事后拟合的共同作用量须确定规范与重阈值匹配、绝对尺度、希格斯质量和电弱层级。它须恰好选出三代手征费米子，给出严格局域、规范不变、无倍增子的四维相互作用测度。同一真空下的可迁移味动力学须确定重部门反馈、轻子与中微子混合及保护质子的紫外六维算符系数。洛伦兹极限须给出无质量自旋二和牛顿归一化，并在控制电弱势与截断依赖下非循环地推出微小正宇宙学常数。
