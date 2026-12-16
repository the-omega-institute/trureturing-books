# H.5 冻结链上的十六槽镜像壁能否分出独立二次因子？ {#sec-ou-apph-h16-quadratic-factor}

能否把[十六槽镜像壁](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability)的产生、湮灭算符任意重组，保持正则反对易关系（CAR），从中分出哪怕一个独立的自由费米模？**冻结规范链后，只要相互作用强度为正且跃迁足够小，任何酉变换都做不到。** 所有有限开盒共用一段这样的跃迁区间。

一个自由模若有能差 $\omega>0$，空、满两态的相位在时刻 $\pi/\omega$ 正好相反。独立性让其余每个能级都带上这样一对，整个演化算符的迹便为零。镜像壁上恰有大量占据态既不能再填也不能再抽，单点的迹始终离零很远。问题在于接通各点后，这个差别能否维持到所需的时刻。

## H.5.1 任意酉识别下的谱检验 {#sec-ou-apph-h16-factor-test}

以下为书面论证（ARGUED）。沿用 [H.3.1](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal) 的非空有限开边界长方盒 $\Lambda\subset\mathbb Z^3$。边长 $\ell_i\ge1$ 为整数，最近邻边集 $E$ 不绕回，每边只计一次。站点数、边数和最大度为

$$
\begin{aligned}
N&=\prod_i\ell_i,\qquad m=\sum_i(\ell_i-1)\prod_{j\ne i}\ell_j,\\
d&=\sum_i\min(2,\ell_i-1)\le6 .
\end{aligned}
$$

各坐标可同时取邻点最多的位置。取 $G_6=S(U(3)\times U(2))$，$D=\mathbb C^3\oplus\mathbb C^2$，$R_{16}=\wedge^2D\oplus D^*\oplus\mathbf1$，$L=R_{16}\otimes I_2$。沿用 [H.4.1](appendix-h-h16-common-sources.md#sec-ou-apph-h16-gates) 的物种、基和槽序，盒子大小任意。每点的十六个槽各保留自旋 $0,1$。产生字按槽递增，系数中 $|s|$ 数各括号所在的 $2p$ 位中的一。单点产生算符为

$$
\begin{aligned}
A&=\sum_{s\in\{0,1\}^{16}} T_6(s_1,\ldots,s_{12})\\
 &\quad{}\times T_2(s_{13},\ldots,s_{16})\prod_{i=1}^{16}c_{i,s_i}^\dagger,\\
T_p(s)&=\mathbf1_{|s|=p}K_p(-1)^r r!(p-r)!,\\
r&=\sum_{i=1}^p s_i,\qquad K_6=36,\quad K_2=1.
\end{aligned}
$$

在 Gauss 投影前的完整 $\mathcal F=\wedge^\bullet(\bigoplus_{x\in\Lambda}\mathbb C^{32})$ 上，固定任意 $U\in G_6^E$。从 $y=x+\hat i$ 到 $x$ 用 $U_{xy}$，反向用其逆。对实跃迁 $t$ 取

$$
\begin{aligned}
H&=H_0+t\sum_{e\in E}h_e,\qquad H_0=\sum_x H_{16,x},\\
H_{16}&=-g(A+A^\dagger),\\
h_e&=c_x^\dagger L(U_{xy})c_y+c_y^\dagger L(U_{xy})^\dagger c_x .
\end{aligned}
$$

所谓独立二次因子，是指对某个 $1\le k\le32N$，有复酉同构 $F:\mathcal F\to\mathcal F_k\otimes\mathcal K$，其中 $\mathcal F_k=\wedge^\bullet\mathbb C^k$，$\dim\mathcal K=2^{32N-k}$，使得加上实能移 $b$ 后有

$$
H+bI=T,\qquad T=F^\dagger(Q\otimes I+I\otimes M)F .
\tag{1}
$$

轻模只指拟分出的模，不设能量截止。$Q$ 是轻模 Majorana 算符的任意偶、自伴、至多二次多项式，容许配对和纯标量。余项 $M$ 是任意自伴矩阵。所有选择都可逐盒、逐耦合、逐场改变。令

$$
\begin{aligned}
B&=21\cdot51840^2,\qquad \Delta=g\sqrt B(\sqrt2-1),\\
\alpha&=1-2(2\cdot3^{16}-2^{16})/2^{32}.
\end{aligned}
$$

::: {.theorem #thm-ou-apph-h16-quadratic-factor title="冻结链上任意酉变换下的二次因子障碍" status="written-proof" proof="pf-ou-apph-h16-quadratic-factor" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.5, quadratic factor obstruction" request="https://github.com/the-omega-institute/trureturing-requests/issues/2209"}
取 $g>0$。对上述所有盒、链和实能移，零跃迁时 (1) 不成立。$m=0$ 时结论对所有实 $t$ 成立。$m>0$ 时充分范围为

$$
|t|\le\max\left\{\frac{\Delta}{64m},\frac{\Delta}{1024d}\right\}.
\tag{2}
$$

故 $|t|\le\Delta/6144$ 对所有盒同时成立。在这些范围内，$H$ 的基态简单，总谱隙至少为 $\Delta/2$，且对 (1) 中的每个候选 $T$，

$$
\|T-(H+bI)\|\ge
\Delta\min\left\{\frac14-\frac{\pi}{14},\frac{(\alpha/2)^N}{7}\right\}.
\tag{3}
$$

这里取算子范数，容许完整复 CAR 的一切 $*$-自同构，包括原生成元的非线性变换。若 $g=0$，则对任意实 $t$ 和每个上述 $k$ 均可分解。此时可取标量 $Q$ 当且仅当 $k$ 不超过单粒子跃迁矩阵（含 $t$）的零度。
:::

::: {.proof #pf-ou-apph-h16-quadratic-factor}
**从场的变换到矩阵因子。**

由 [H.4.8](appendix-h-h16-common-sources.md#sec-ou-apph-h16-car) 的矩阵单位论证，$n$ 模 CAR 经正规排序至多有 $4^n$ 个单项式，而在递增产生字和另一产生字的伴随之间插入真空投影 $\prod_i(1-c_i^\dagger c_i)$ 就得到任意 $|I\rangle\langle J|$。因此这个表示忠实，像为 $2^n$ 阶全矩阵代数。

同维上任何满足含幺 CAR 的整组新场都给出复线性 $*$-自同构。核若非零，用矩阵单位左右夹住一个非零元的非零条目便得到全部矩阵单位，这与保幺矛盾。单射再由维数给出满射。

更一般地，设 $E_{ij}$ 是含幺的 $k$ 模子代数的矩阵单位，取 $\mathcal K=\operatorname{ran}E_{11}$。由 $E_{1i}E_{j1}=\delta_{ij}E_{11}$ 和 $\sum_i E_{ii}=I$，映射 $|i\rangle\otimes v\mapsto E_{i1}v$ 将各份 $\mathcal K$ 等距送到两两正交且张满全空间的子空间。子代数成为第一因子。与对角单位交换迫使矩阵分块对角，与其余单位交换又迫使各块相同，所以与第一因子交换的矩阵全体恰为第二因子。

$k=n$ 时重数为一。对原矩阵单位的像作此构造便得酉实现。反之，选定参考占据基识别后，每个 $F$ 的共轭都给出自同构。矩阵单位的表达已容许新场为旧场的任意多项式，只须仍满足 CAR。

**分次的符号。** 将余空间识别为剩余模的 Fock 空间。将轻模排在楔积前端时，两组湮灭算符分别为 $a_j\otimes I$ 和 $J_L\otimes b_j$。$J_L=(-1)^{N_L}$ 来自越过已占轻模的符号。记镜像宇称为 $J_M$。偶项没有符号串。即使分次余项写成 $I\otimes M_{\rm ev}+J_L\otimes M_{\rm od}$，用

$$
\frac{I+J_L}{2}\otimes I+\frac{I-J_L}{2}\otimes J_M
$$

共轭也能消去串而保持 $Q$，因为在负宇称块上 $J_M$ 恰使奇项反号。若还交织宇称自同构，则 $F(-1)^{N_f}F^\dagger=\pm J_L\otimes J_M$，因为同一共轭的两个实现只差标量，且宇称平方为一。保持宇称算符本身取正号。再要求规范交织或局域性只会限制选择。

以下也把任意点集 $S$ 排到最前，按置换符号重排占据楔积。用 $S$ 中原场嵌入其局部矩阵，就得到该矩阵张量外部恒等。先排较大集合再排其中的 $S$ 结果相同，因为对每个生成元都如此。偶矩阵经宇称平均可写成偶字之和，所以不交点集上的偶矩阵交换，按组排列后各作用于自己的因子，对奇态也成立。

**每个正频率都迫使迹出现零点。** 写 $\tau(X)=\operatorname{Tr}(X)/\dim\mathcal H$，其中 $\mathcal H$ 是当前全空间。取 $\phi_X(s)=\tau(e^{-isX})$，$s$ 为实时间，不插入时间输运、宇称或投影。能移只添相位。

取 $\gamma_{2j-1}=a_j^\dagger+a_j$、$\gamma_{2j}=i(a_j-a_j^\dagger)$。它们厄米，反对易子为 $2\delta_{ab}I$，且 $i\gamma_{2j-1}\gamma_{2j}=1-2a_j^\dagger a_j$。按 Bravyi [1, §II, (1)–(5)] 的约定显式保留标量，有

$$
\begin{aligned}
Q&=qI+\frac i4\sum_{a,b=1}^{2k}K_{ab}\gamma_a\gamma_b,\\
&q\in\mathbb R,\qquad K=-K^t\in\mathbb R^{2k\times2k}.
\end{aligned}
$$

对角积是标量，异指标积反厄米且反对称，取厄米部分即得此式。与产生、湮灭算符的线性关系可逆，故包括配对项。

对 $-K^2=K^tK$ 的正本征值 $\omega^2$ 取实单位本征向量 $v$。正交对 $v,-Kv/\omega$ 给出块 $\left(\begin{smallmatrix}0&\omega\\-\omega&0\end{smallmatrix}\right)$。斜对称性保持其正交补，依次取块，余下偶维核任意配对。新正交坐标 $\eta$ 仍满足同一反对易关系，故

$$
Q=qI+\sum_j\frac{\omega_j}2 Z_j,\qquad
Z_j=i\eta_{2j-1}\eta_{2j},\quad\omega_j\ge0 .
$$

$Z_j$ 是两两交换的厄米对合。用 $\eta_{2j-1}$ 共轭只翻第 $j$ 个符号，故全部 $2^k$ 个联合符号空间等维，各为一维，无须指定定向或排除重频。于是

$$
\phi_Q(s)=e^{-isq}\prod_j\cos(s\omega_j/2).
\tag{4}
$$

参见 Klich [2, §§II–III, (6), (15)–(18), 注 1]。实斜对称系数 $sK/4$ 出现在去掉标量的实时间指数中，哈密顿量中须有 $i$。逐块取迹避开了行列式平方根的符号选择与 Pfaffian 比值的零分母。

(1) 要求谱按重数恰为轻模各符号组合的能量与 $M$ 的本征值的所有和。对无限制的酉识别，这也充分，只须匹配正交归一本征基。因此 $e^{-isb}\phi_H(s)=\phi_Q(s)\phi_M(s)$。有 $a$ 个零频时，基态重数是 $M$ 的基态重数的 $2^a$ 倍，纯标量时 $a=k$。

因此若总基态简单、隙为 $G>0$，每个频率都为正。在乘积基态上翻任一符号的代价 $\omega_j\ge G$。只要 $k\ge1$，(4) 就迫使

$$
\phi_H(\pi/\omega_j)=0,\qquad 0<\pi/\omega_j\le\pi/G .
\tag{5}
$$

有限余项的归一化迹有界，不能消掉这个零点。

**单点的隙和迹。** [H.4.3 的纯项计算](appendix-h-h16-common-sources.md#pf-ou-apph-h16-site-products)给出 $b_*=B$。两个括号相乘共有 $\binom{12}6\binom42=5544$ 个非零字，在 $Q_{\rm quark},L_{\rm lep}$ 自旋全为零、其余全为一时系数为 $+51840$。每个括号在前 $p$ 位有 $r$ 个一时的 $\binom{p}{r}^2$ 项贡献 $(K_p p!)^2$，其中 $p=6,2$，故对 $r=0,\ldots,p$ 求和再将两个模方相乘给出 $B$。

记 $v=A|0\rangle/\sqrt B$。因两括号的 $p$ 均为偶数，互补字的系数相同。只有互补字能填满，交错时交换 $120$ 次，槽内再交换八次，故符号为 $(-1)^{120+8}=1$，伴随的反序符号为 $(-1)^{120}=1$。于是从全单占空间出发，$A$ 和 $A^\dagger$ 分别为 $\sqrt B|32\rangle\langle v|$ 和 $\sqrt B|0\rangle\langle v|$。在 $|0\rangle,v,|32\rangle$ 上，$A+A^\dagger$ 是边权 $\sqrt B$ 的三点链，特征多项式为 $\lambda(\lambda^2-2B)$。

[H.4.6 证明末尾的占据分块](appendix-h-h16-common-sources.md#pf-ou-apph-h16-species-ward)不依赖磁场惯性读数。双占与空槽并存时两项均为零，全单占中垂直于 $v$ 的部分也为零。其余每对空间由非空真槽集 $S$ 指定。从 $S$ 单占、其余空，到 $S$ 双占、其余单占，输入定出 $S$ 上的互补自旋，输出定出余位。每个系数恰用一次。双向块平方给出两个 Gram 矩阵，故谱的模至多为展平矩阵的 Frobenius 范数 $\sqrt B$。

这个界确实达到。输入槽 $i\in S$ 越过 $16-i$ 个后续产生算符后，只须在本槽排序，故符号只看输入。取十二个夸克槽为 $S$，带符号的 $T_6$ 只看输入，$T_2$ 只看输出。矩阵秩一，唯一非零奇异值为 $\sqrt B$，双向块有正负两个符号。因此

$$
\begin{aligned}
E_*&=-g\sqrt{2B},\qquad
\Omega_x=(|0\rangle+\sqrt2\,v+|32\rangle)/2,\\
E_{\rm next}&=-g\sqrt B,\qquad E_{\rm next}-E_*=\Delta .
\end{aligned}
$$

基态唯一且为偶态。由 H.4.1 的物种行列式计算，物种内自旋系数对称使规范指标交替，$A$ 取得因子 $\det R_{16}=(\det D)^{4-1}=1$。每个定义本征值参与四对，另有对偶贡献。真空不变，满态也因 $\det L=1$ 不变，故基态是规范单态。

每槽有四态。无双占与无空槽两类各有 $3^{16}$ 种，交集有 $2^{16}$ 种。并集张成维数 $R_0=86\,027\,906$ 的空间，正交补上 $H_{16}=0$，由自伴性两者都约化它。令 $D_0=2^{32}$。补空间对迹贡献 $D_0-R_0$，其余至多抵消 $R_0$。所有实时间均有

$$
z(s)=\phi_{H_{16}}(s),\qquad
|z(s)|\ge1-2R_0/D_0=\alpha>7/8 ,
$$

因为 $R_0<D_0/16$。零跃迁时逐点偶算符作张量分解，激发能相加。故 $\Omega=\bigotimes_x\Omega_x$ 是唯一基态（差一个相位），隙为 $\Delta$，迹 $z(s)^N$ 不为零，已与 (5) 矛盾。$m=0$ 等价于 $N=1$，此时 $t$ 任意。

**按总边数控制谱隙。** 以下 $m>0$。由 H.3.1，单粒子键矩阵 $q_e$ 在两端的非对角块为 $L(U_{xy})$ 和其伴随，对角块为零。平方为一且无迹，故正负一各重 $32$，外部补零。代入正交归一本征基，$h_e=d\Gamma(q_e)$ 就是本征值乘占据数之和。填满一侧达到范数。归一化迹下每个占据字等权，各位独立且等概率取零或一。带符号和均值为零，方差为 $64/4$，故

$$
\|h_e\|=32,\qquad \tau(h_e^2)=16 .
\tag{6}
$$

置 $\delta=32m|t|$，则 $\|H-H_0\|\le\delta$。Rayleigh 商最多下降 $\delta$，由极小极大原理，按重数升序的第二能级至少为 $NE_*+\Delta-\delta$。试探态 $\Omega$ 在每点为偶，每键翻转两端宇称，故期望为零，基态能量至多 $NE_*$。当 $|t|\le\Delta/(64m)$ 即 $\delta\le\Delta/2$ 时基态简单，隙至少为 $\Delta/2$，包括等号。

**哪些跃迁能留在迹里？** 对 $Y\subseteq\Lambda$ 只取其站点及诱导边，得 $H_Y,H_{0,Y}$。固定 $0\le s\le7/\Delta$，令

$$
Z(Y)=\phi_{H_Y}(s)/z(s)^{|Y|},\qquad Z(\varnothing)=1 .
$$

在相互作用绘景中，由有限谱分解微分，再用乘积法则得

$$
\begin{aligned}
V_Y(v)&=e^{ivH_{0,Y}}e^{-ivH_Y},\qquad V_Y(0)=I,\\
V_Y'(v)&=-it\sum_{e\subset Y}h_e(v)V_Y(v),\\
h_e(v)&=e^{ivH_{0,Y}}h_e e^{-ivH_{0,Y}} .
\end{aligned}
$$

迭代积分方程。$Z$ 的零阶为一，$r$ 阶对有序边列 $(e_1,\ldots,e_r)$ 求和，每列给

$$
\frac{(-it)^r}{z(s)^{|Y|}}
\int_{s\ge v_1\ge\cdots\ge v_r\ge0}
\tau\left(e^{-isH_{0,Y}}\prod_{j=1}^r h_{e_j}(v_j)\right)d^r v .
\tag{7}
$$

乘积从左向右按 $j$ 递增。立方体按时间次序剖分，重合面为零测集，故单纯形体积为 $s^r/r!$。截到 $r$ 阶后余项末端还有酉矩阵 $V_Y(v_{r+1})$，由 (6)，取迹和除法之前范数至多为 $(s\delta)^{r+1}/(r+1)!$。由比值判别法，此界趋零，同样的界除以固定非零的站点乘积的模给出绝对收敛，故可重排。

外部单点演化与键交换，故每个 $h_e(v)$ 仍为两端上的偶矩阵。把所有端点的并集 $S$ 排在最前，即使原来各组交错，楔积符号也已计入。外部只给 $z(s)^{|Y|-|S|}$，恰与分母对应部分相消。

在迹内用一点的宇称共轭，恰好使与该点相接的每次跃迁反号。因此存活边列计入重边后每点度数都为偶。$r>0$ 时度数之和为 $2r$，故 $|S|\le r$。盒为二分图，单侧度数之和为 $r$，故 $r$ 也为偶。

**边数范围内的迹。** 取 $r\ge2$。在 $S$ 上用归一化 Hilbert–Schmidt 范数 $\|X\|_{2,\tau}^2=\tau(X^\dagger X)$。在这个范数下，自由酉演化乘第一键的范数为 $4$，余下乘积由 $\|XY\|_{2,\tau}\le\|X\|\|Y\|_{2,\tau}$ 和末键的 (6) 至多为 $32^{r-2}\cdot4$。Cauchy–Schwarz 给出迹界 $16\cdot32^{r-2}$。消去外部后，分母倒数的模至多为 $\alpha^{-|S|}\le\alpha^{-r}$。至多有 $m^r$ 列，故

$$
\begin{aligned}
|Z(\Lambda)-1|
&\le\frac1{64}\sum_{j\ge1}\frac{(s\delta/\alpha)^{2j}}{(2j)!}\\
&=\frac{\cosh(s\delta/\alpha)-1}{64}.
\end{aligned}
$$

$\delta\le\Delta/2$ 时 $s\delta/\alpha\le7/(2\alpha)<4$。由 $j!\ge2^{j-1}$（$j\ge3$ 时严格）得自然常数 $\mathrm e<3$，故 $\cosh4<(81+1)/2=41$，从而 $|Z(\Lambda)|>3/8$。

**按最大度控制迹。** 现在只假设 $|t|\le\Delta/(1024d)$。要摆脱总边数，先把不相连的部分分开。按各边重数 $n_e$ 合并 (7)，$r=\sum_e n_e>0$。有 $r!/\prod_e n_e!$ 种次序，只用算子范数就把每个存活多重集的总贡献的模控制在

$$
\frac{(32|t|s)^r}{|z(s)|^{|S|}\prod_e n_e!}
\le\frac{x^r}{\prod_e n_e!},\qquad x=\frac{32|t|s}{\alpha}.
$$

用 $w(S)$ 表示顶点集恰为 $S$ 的连通多重图的实际复贡献之和，$|S|<2$ 时取零。外部已消去，它与包含 $S$ 的 $Y$ 无关。

对不连通的多重集，按连通分支整组重排，偶跃迁各在本组，自由演化分解，故归一化迹相乘。固定各组内部次序后，各时间单纯形的直积除重合面外恰由所有交错次序剖分。每条边只属一组，含重边也恰把每个全局边列计一次。积分后便是各组贡献的乘积。

按指定点 $a\in Y$ 未出现或所在的分支分类，得到

$$
Z(Y)=Z(Y\setminus\{a\})+
\sum_{a\in S\subseteq Y}w(S)Z(Y\setminus S).
\tag{8}
$$

含 $a$ 的连通偶度多重图有从 $a$ 出发恰走完全部重边的闭路。沿未用边走到不能再走，因偶度必回到起点。若还有边，连通性保证能从已访点再取一圈接入，直至用尽。底图是简单图，最后一步回 $a$ 已定，前 $r-1$ 步各至多 $d$ 种选择。顶点序列确定多重集，故多重集数至多为 $d^{r-1}$。由 $|S|\le r$ 得

$$
\begin{aligned}
\sum_{S\ni a}|w(S)|2^{|S|-1}
&\le\sum_{r\ge2}d^{r-1}2^{r-1}x^r\\
&=\frac{2dx^2}{1-2dx}<\frac12 .
\end{aligned}
$$

即使时间与跃迁都在端点，仍有 $2dx\le7/(16\alpha)<1/2$，故几何级数之和至多为 $x<1/(4d)$。

从空集起按 $|Y|$ 归纳，对每个 $a\in Y$ 有

$$
\left|\frac{Z(Y)}{Z(Y\setminus\{a\})}-1\right|<\frac12 .
$$

分母由归纳非零。从 $Y\setminus\{a\}$ 逐点删去 $S\setminus\{a\}$，由小集合的结论，每删一点模至多增至两倍。故把 (8) 除以分母后恰可用上面的加权和，得到所求界，同时证明 $Z(Y)\ne0$。即使和为空也成立。将比值逐个相乘，得 $|Z(\Lambda)|\ge2^{-N}$。

**按最大度控制隙。** 还须排除大盒中基态简并或激发能过小。我们沿用[第七章 §7.3.4 第 2 项](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability)的 Kirkwood–Thomas 对易激发算符法，改在同一输入上把输出长度相加。下面独立推导常数。这里用来定位谱的相似变换不要求酉。

令 $H_{\rm f}=H_0-NE_*I$。对 $I\subseteq\Lambda$，$P_I$ 投影到恰在 $I$ 内各点属于 $\Omega_x^\perp$、其余点属于 $\mathbb C\Omega_x$ 的扇区。它们是单点偶投影的乘积，正交分解恒等，$P_\varnothing=|\Omega\rangle\langle\Omega|$。$H_{\rm f}$ 保持这些扇区，在其上的限制 $D_I\ge |I|\Delta$。

取偶向量 $w_I\in P_I\mathcal F$，把 $I$ 排在最前，去掉外部基态因子，用同一符号记局部向量。令 $\Omega_I=\bigotimes_{x\in I}\Omega_x$，按上面的嵌入取局部矩阵

$$
C_I(w_I)=|w_I\rangle\langle\Omega_I| .
$$

空集对应标量乘恒等。两向量皆偶，故矩阵为偶。越过偶基态无符号，$C_I(w_I)\Omega=w_I$。输入扇区 $J$ 若与 $I$ 相交便被消去，否则映到 $I\cup J$，范数至多乘 $\|w_I\|$。把 $I$ 排在最前即知对奇输入也如此。两组支撑不交时偶矩阵交换，相交时两个次序的乘积都为零，故这些创生子两两交换。

用扇区长度之和及其诱导算子范数

$$
\begin{aligned}
\|\psi\|_\Sigma&=\sum_J\|P_J\psi\|,\\
\|X\|_\Sigma&=\max_J\sup_{v\in P_J\mathcal F,\ \|v\|=1}
\sum_K\|P_K Xv\|.
\end{aligned}
$$

第二式由三角不等式和单扇区试探得到。作为诱导范数，它满足次乘性。由扇区作用和基态输入，$\|C_I(w_I)\|_\Sigma=\|w_I\|$。键与外部基态投影交换，只有两端可改变激发标记，故同一扇区内的同一个 $v$ 至多有四个输出分量。先对长度用 Cauchy–Schwarz，再取上确界，得

$$
\sum_K\|P_K h_e v\|\le2\|h_e v\|\le64\|v\|,
\qquad \|h_e\|_\Sigma\le64 .
\tag{9}
$$

**局部相似变换。** 令 $w$ 遍历上述非空集的偶向量族，置

$$
\begin{aligned}
\|w\|_*&=\max_a\sum_{I\ni a}|I|\|w_I\|,\\
C&=\sum_{I\ne\varnothing} C_I(w_I),\\
V(w)&=\sum_e t e^{-C}h_e e^C .
\end{aligned}
$$

超过 $N$ 个创生子的乘积必有支撑相交，故 $e^{\pm C}$ 是有限多项式，按二项式公式互逆。共轭 $h_e$ 时只须在 $C$ 中保留与 $e$ 相交的集合，其余项与它们及 $h_e$ 都交换。

局部基态能量已移到零，外部项交换，故 $[H_{\rm f},C_I(w_I)]=C_I(D_I w_I)$。右边仍与 $C$ 交换。微分 $e^{-vC}H_{\rm f}e^{vC}$ 再从零积到一，得

$$
e^{-C}(H-NE_*I)e^C
=H_{\rm f}+\sum_{I\ne\varnothing}C_I(D_I w_I)+V(w).
\tag{10}
$$

展开 $V(w)=\sum_\nu T_\nu$。每项选一条边 $e$ 和有序的 $r$ 个与边相交的集合 $I_j$，前 $p$ 个在键左，其余在右，包括 $r=0$。这是支撑在 $S_\nu=e\cup\bigcup_j I_j$ 内的偶项，边也表示两端点。由 (9) 得

$$
\|T_\nu\|_\Sigma\le
\frac{64|t|}{p!(r-p)!}\prod_j\|w_{I_j}\| .
$$

设 $\|w\|_*\le R$。对固定边，与它相交的集合权重 $\|w_I\|$ 之和至多为 $2R$。要使 $a\in S_\nu$，若边含 $a$，至多有 $d$ 种选法。否则标记一个含 $a$ 的位置，至多 $r$ 种标法。该处的 $I$ 允许至多 $d|I|$ 条相交边，连同权重求和至多为 $dR$，其余位置再按已定的边求和。

对 $p$ 求和给出 $2^r/r!$，所以

$$
\begin{aligned}
&\max_a\sum_{\nu:\,a\in S_\nu}\|T_\nu\|_\Sigma\\
&\le64d|t|\sum_{r\ge0}\frac{2^r}{r!}
\big((2R)^r+rR(2R)^{r-1}\big)\\
&=64d|t|(1+2R)e^{4R}=:\mathcal B(R).
\end{aligned}
\tag{11}
$$

第二项从 $r=1$ 开始。非负上界延伸到全部阶由指数级数绝对收敛保证。

**消去基态列中的激发。** 在非空扇区令

$$
\Phi_I(w)=-D_I^{-1}P_I V(w)\Omega .
$$

各项保持总宇称。$T_\nu\Omega$ 只在 $S_\nu$ 内有激发，且 $|I|\|D_I^{-1}\|\le1/\Delta$。于是

$$
\begin{aligned}
\|\Phi(w)\|_*&\le
\frac1\Delta\max_a\sum_{\nu:\,a\in S_\nu}
\sum_I\|P_I T_\nu\Omega\|\\
&\le\mathcal B(R)/\Delta .
\end{aligned}
$$

同一球内的 Lipschitz 常数至多为 $\mathcal B'(R)/\Delta$。把每项中两个乘积的差逐因子展开，每次在一个位置用差，其余位置各用某一族。式 (11) 容许各位置来自不同的族。两种计数中每个位置各贡献一个 $R$，普通位置带倍数二，标记位置用 $|I|$ 计边。即使差落在标记位置，也只须把对应的 $R$ 换成 $\|w-w'\|_*$。把 $r$ 种差的位置相加恰给逐项导数，阶乘分母保证所得上界收敛。

取 $R=1/6$。$\mathrm e^{2/3}$ 从二阶起首项为 $2/9$，后续项比至多为 $2/9$，故尾和至多为 $2/7$，全和小于二。当 $64d|t|\le\Delta/16$ 时，

$$
\begin{aligned}
\mathcal B(R)/\Delta&<\frac{(4/3)2}{16}=\frac16,\\
\mathcal B'(R)/\Delta&<\frac{(6+8R)2}{16}=\frac{11}{12}.
\end{aligned}
$$

从零迭代始终留在球内，相邻差按几何级数衰减。有限维完备性给出极限，由连续性得到不动点。

**余谱也在隙外。** 在不动点，(10) 把 $\Omega$ 映到 $E'\Omega$，其中 $E'=\langle\Omega,V(w)\Omega\rangle$ 为实数，因为 (10) 与厄米算符相似。逐项减去其在基态上的作用，标量也减去，

$$
B_\nu=T_\nu-\sum_{I\subseteq S_\nu}C_I(P_I T_\nu\Omega).
$$

在 $\Omega$ 上用诱导范数得 $\|B_\nu\|_\Sigma\le2\|T_\nu\|_\Sigma$。它为偶，支撑在 $S_\nu$ 内且消去 $\Omega$。将 $S_\nu$ 排在最前，局部矩阵消去本组基态，外部为恒等，故也消去与 $S_\nu$ 不交的每个扇区。

由不动点方程，减去的非空项合为 $\sum_{I\ne\varnothing}C_I(-D_I w_I)$，空项合为 $E'I$。所以 (10) 整体减去 $E'I$ 后恰为 $H_{\rm f}+\sum_\nu B_\nu$。按 $\mathbb C\Omega\oplus\Omega^\perp$ 分块，第一列为零。由块三角性，余下本征值连同重数就是压缩到 $\Omega^\perp$ 的谱。压缩未必厄米，但这些本征值全实。

取压缩的任一本征值 $\lambda$ 和非零本征向量 $\psi$，写 $\psi_J=P_J\psi$。若 $\lambda<\Delta$，对非空 $J$ 求和得

$$
\begin{aligned}
&\sum_J(|J|\Delta-\lambda)\|\psi_J\|\\
&\le\sum_J\|(D_J-\lambda)\psi_J\|\\
&\le\sum_J\|\psi_J\|\sum_{\nu:\, S_\nu\cap J\ne\varnothing}
\|B_\nu\|_\Sigma\\
&\le2\mathcal B(R)\sum_J|J|\|\psi_J\|.
\end{aligned}
$$

第一步用扇区谱界。第二步用压缩方程，按输入扇区求和，删去基态分量不增加长度。最后对 $a\in J$ 累加 (11)。因 $\sum_J |J|\|\psi_J\|\ge\sum_J\|\psi_J\|>0$，得 $\lambda\ge\Delta-2\mathcal B(R)\ge2\Delta/3$。$\lambda\ge\Delta$ 时自然成立。因此原 $H$ 的基态能量 $NE_*+E'$ 简单，隙至少为 $2\Delta/3$。余谱估计包括所有奇扇区。

**合并闭区间并估计距离。** 边数界 $|t|\le\Delta/(64m)$ 和度数界 $|t|\le\Delta/(1024d)$ 各自同时控制迹与隙，且区间都以零为中心，故取并集得到 (2)。在此范围内基态简单，$G\ge\Delta/2$。因 $d\le6$，共同充分半径可取 $\Delta/6144$，无须假定它最优。所有估计均与链的选择无关。两种证明还给出

$$
|\phi_H(s)|\ge(\alpha/2)^N,\qquad |s|\le7/\Delta .
\tag{12}
$$

在边数范围内用 $N\ge2$ 时 $3/8>2^{-N}$，在度数范围内用逐点删除的界。无边时直接用单点界，负时间取共轭。因 $\pi/G\le2\pi/\Delta<7/\Delta$，(12) 排除了 (5)。

令 $\epsilon=\|T-(H+bI)\|$。若 $\epsilon<\Delta(1/4-\pi/14)$，由极小极大原理，最低两级各至多移动 $\epsilon$。故 $T$ 的基态简单，隙至少为 $\Delta/2-2\epsilon>\pi\Delta/7$。按 (5) 的推理，$T$ 必有迹零点 $0<s\le7/\Delta$。将

$$
e^{-i(s-v)T}e^{-iv(H+bI)}
$$

对 $v$ 微分再从零积到 $s$，导数为两酉矩阵夹住 $i(T-H-bI)$，故归一化迹之差的模至多为 $s\epsilon$。在该零点用 (12)，得 $\epsilon\ge\Delta(\alpha/2)^N/7$。另一情形已有第一项下界，合得 (3)。这个正下界随体积变差，针对整个生成元，不排除低能近似。

**空因子和自由极限。** $k=0$ 时轻空间一维，总可取标量，把全部生成元放进余项。空盒没有非空因子的空间。$g=0$ 时，$k=32N$ 可直接取恒等识别、平凡余项及 $Q=t\sum_e h_e+bI$。原场、伴随及独立源均不动，宇称与规范作用也保持。若要求移能后的算符族规范协变，$b$ 须规范不变。逐场谱论证允许任意实 $b$。$t=0$ 或 $m=0$ 时自由生成元为标量。

对一般 $k$，取酉矩阵 $P$ 的列为 $t\sum_e q_e$ 的正交归一本征向量，本征值为 $\lambda_j$。先施行各阶外幂之和 $\Gamma(P^\dagger)$，再在第 $k$ 模之后分开有序楔积。外幂把按向量产生送到按其像产生，故

$$
\begin{aligned}
c_i&\longmapsto\sum_j P_{ij} f_j,\qquad
c_i^\dagger\longmapsto\sum_j\overline{P_{ij}}f_j^\dagger,\\
f_j&=\begin{cases}
a_j\otimes I & j\le k,\\
J_L\otimes b_{j-k} & j>k .
\end{cases}
\end{aligned}
$$

于是 $\sum_j\lambda_j f_j^\dagger f_j$ 在 $k$ 处分开，$bI$ 可归任一侧。对每个有序源耦合 $\sum_i(\bar\xi_i c_i+c_i^\dagger\xi_i)$ 作上述代入，等价于用 $\bar\xi P,P^\dagger\xi$ 并保留宇称串。所有有序乘积同样代入，不丢任何方向。

若有 $r$ 个单粒子零本征值，负能填满、正能全空，基态重数为 $2^r$。故标量因子必须满足 $k\le r$，反之把所需零模排在最前即得。选出真子空间未必能光滑、局域或规范等变地进行。这些自由分解没有指定手征扇区。
:::

## H.5.2 独立源与动力学规范场的边界 {#sec-ou-apph-h16-factor-scope}

若识别整个等时代数，就须把每个插入送到 $F c_i F^\dagger$、$F c_i^\dagger F^\dagger$ 及其有序乘积，保留独立的源系数。若同一识别还在时间零附近交织两边演化，而右边由 $Q,M$ 分别生成，在零点微分就得 (1)，容许统一平移能量原点。对 Heisenberg 演化，两生成元之差与所有矩阵交换，故只能是标量。甚至只要求在含幺轻模代数上交换子作用与 $Q$ 相同，两生成元之差也必与整个轻模代数交换，因而只作用于余空间。

[H.4.8](appendix-h-h16-common-sources.md#sec-ou-apph-h16-car) 对线性正则变换允许任意跃迁。十六次符号经一次收缩留下缺槽，按两个重量条件选定其余十五槽的自旋，就能区分缺槽的两种自旋。不同站点或产生、湮灭两类输出互不抵消。线性变换保留这个单射性，仅含镜像的符号却会被轻模方向收缩为零。非线性变换可破坏次数过滤，(2) 之外的一般酉情形仍未判定。

**辅助变量为何不同？** [H.4.4](appendix-h-h16-common-sources.md#sec-ou-apph-h16-auxiliary) 在各层反复分解同一组模。行列是独立 Grassmann 变量，按 $z_1,\bar z_1,\ldots,z_p,\bar z_p$ 取顶次，$e^{-\bar z z}=\prod_i(1+z_i\bar z_i)$ 给一。此处 $c$ 表示新的 Grassmann 列。若代入 $z=D_L c$，交替性让顶次系数乘 $\det D_L$，取系数规则须乘逆行列式，恰好相消。此换元要求方阵可逆，动能有核就失效。这样得到的辅助高斯乘积、源的边缘积分、另换投影作用或孤立一步的分解，都不必给出 (1)。

(12) 不约束 [H.3.1](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal) 带输运的热迹的符号。单点大批零能态高于负的基态能量，平移能量原点就会改变它们的读数，不能据此判断无质量。重叠动能的零模属于另一单粒子算符，定义该算符所用的 Wilson 核可逆又是另一条件。

**让链也参与运动。** 在 H.3.1 的 $L^2(G_6^E,dU;\mathcal F)$ 上取概率 Haar 测度，$u>0$。磁项 $u^{-2}\sum_p(5-\operatorname{Re}\operatorname{Tr}_D U_p)$ 对开盒单位方面求和，是标量乘法。电项在光滑截面上为

$$
K_{\rm el}=\frac{u^2}2\sum_e C_{2,e}=-\frac{u^2}2\sum_j X_j^2 .
$$

$X_j$ 是各链的双不变度量下沿 $iT_j$ 的不变微分，厄米基满足 $\operatorname{Tr}_D T_iT_j=\delta_{ij}/2$，包括 $\operatorname{diag}(-2,-2,-2,3,3)/\sqrt{60}$。顶点变换 $k$ 的作用为

$$
\begin{aligned}
(kU)_{xy}&=k_x U_{xy} k_y^{-1},\\
f(U)&\longmapsto S(k) f(k^{-1}U),\\
S(k)&=\Gamma\left(\bigoplus_x L(k_x)\right).
\end{aligned}
$$

键按两端共轭，单点项不变。由 Haar 平移与反演不变性，在包括边界的全部顶点平均这个酉作用就投影到不变子空间。

若 $F(U)$ 在局部坐标片上光滑，对支撑在片内的光滑截面，用乘积法则得

$$
\begin{aligned}
F X_j F^\dagger&=X_j+C_j,\qquad C_j=F(X_j F^\dagger),\\
(X_j+C_j)^2&=X_j^2+2C_j X_j+(X_j C_j)+C_j^2 .
\end{aligned}
$$

括号中的系数微分后作乘法。在线性情形，把全部 Majorana 算符写成列，$F\gamma^{\rm old} F^\dagger=O\gamma$，厄米性与 CAR 使 $O$ 实正交。微分并用 $(X_j F)F^\dagger=-C_j$，得

$$
[C_j,\gamma]=-O^t(X_j O)\gamma .
$$

系数斜对称。由 H.4.8 的二次交换子公式，二次项可实现同样的交换子，余下只差标量。因此电项至多添四次物质项，未投影的十六次障碍保留。

一般情形下，各联络系数须源于同一酉族，却可含高次物质矩阵。例如固定占据基后取 $F=e^{if(U)P_0}$，$f$ 为光滑实函数，$P_0$ 是全空态投影。则 $C_j=-i(X_j f)P_0$，而开头矩阵单位中的真空投影乘积有非零最高次。

任意逐场识别甚至未必保持光滑定义域。规范输运变为 $F(U)S(k)F(k^{-1}U)^\dagger$，限制到不变子空间也未必保留因子或谱重数。

因此，[第二问](ch07-chiral-three-generations.md#prob-ou-ch07-chiral-selection)中凡另行要求冻结物质生成元满足 (1) 的方案，都在上述范围内受阻，例如固定物质识别且保留相同的独立纯规范项。允许这些联络项的联合微分恒等式、混合链与物质的变换、仅在 Gauss 投影后成立的等式或另一种共同手征作用，仍须各自给出作用、边界条件、源与测度识别并控制物理激发。

上述论证没有取无穷体积或连续极限，未用黎曼猜想或其他算术、Omega 输入。带荷镜像退耦、相对论连续极限与洛伦兹对称、三代选择和物理截止仍未从第一性原理推出。全书仍为模型内 4/4（MODEL），第一性原理 0/4。

1. S. Bravyi, [Lagrangian representation for fermionic linear optics](https://arxiv.org/html/quant-ph/0404180v2), §II.
2. I. Klich, [A note on the Full Counting Statistics of paired fermions](https://arxiv.org/html/1403.7824v2), §§II–III.
