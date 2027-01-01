# H.6 十六槽镜像壁上谱希格斯场的配对输运与连通响应 {#sec-ou-apph-h16-spectral-higgs}

把相邻两站的希格斯双重态都取成 $(0,1)^T$。把连接它们的弱块从 $I_2$ 换成 $-I_2$，两站的半径都不变。十六槽镜像壁的物质迹能分辨这两种背景吗？能。用一代有限谱三元组的实结构把希格斯算子写成局域配对顶点后，一对费米子经两次跃迁穿过同一条边。在 Gauss 投影前，普通静态迹的对数对两站振幅的混合响应随弱块翻号，条件是跃迁系数和至少一个汤川耦合非零，且逆温度为正而充分小。

记 $U_{xy}$ 从 $y$ 输运到 $x$，$W$ 取链的弱块，$\phi$ 为总四元数矩阵的第二列，$t$ 为实跃迁系数，$\beta$ 为逆温度。对相邻站，精确时间演化给出的四阶项为

$$
\begin{aligned}
&\frac{\beta^4t^2m_1}{12}
  \operatorname{Re}(\phi_x^\dagger W(U_{xy})\phi_y),\\
&m_j=|y_\nu|^{2j}+|y_e|^{2j}+3|y_u|^{2j}+3|y_d|^{2j}
\quad (j=1,2).
\end{aligned}
$$

把时间分成 $M$ 片，这一项乘以 $1+2/M^2$。下文的 [@thm-ou-apph-h16-spectral-higgs-response] 同时给出两种读法及其误差界。顶点强度和热演化是模型选择（`MODEL`），连通系数是该模型内的手工推导（`ARGUED`）。

[红外外源希格斯响应](appendix-h-h16-infrared-response.md) 保留此顶点与原十六次相互作用，在固定背景上取普通基态迹，推导完整二次核及受控体相极限。正的时间响应和空间首项响应与同一真空的负 Wilson 刚度并存。[不变配对磁响应](appendix-h-h16-invariant-magnetic-response.md) 则采用动力学链路、每个顶点的 Gauss 投影，以及固定电尺度下的独立磁耦合；其正混合磁化率属于另一响应模型。两项计算均不选择标量真空。

[《量子计算的几何直觉》AF-GUT 主联络第 1 至 3 款](https://github.com/the-omega-institute/trureturing-books/blob/ffd1ee84fbad5d3e9e02b664bfd1907ff58268e3/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#def-ch39-af-gut-master-connection) 对桁架、链、希格斯场与物质场作形式求和，相位为

$$
\Phi_{\mathrm{arc\text{-}gauge}}[U]
+\Phi_{\mathrm{Higgs\text{-}Zitter}}[U,\Phi_H,\psi]
+\frac{1}{8\pi}\sum_h N_h\delta_h .
$$

这里考察中间一项怎样把水平输运与竖直希格斯算子联系起来。开边上的 $U$ 与各站总四元数 $\Phi_H$ 都给定，$\psi$ 由原壁的正则反对易关系（CAR）实现。选用有限欧氏热演化并不假设它等于上述振荡和，也不假设存在 Wick 转动。

## H.6.1 从谱表示到十六个槽位 {#sec-ou-apph-h16-spectral-slots}

沿用 [H.4.1](appendix-h-h16-common-sources.md#sec-ou-apph-h16-gates) 的覆盖。令 $A_i\in SU(i)$，$|z|=1$，写

$$
\begin{aligned}
(A_3,A_2,z)&\longmapsto k=(V,W)=(z^{-2}A_3,z^3 A_2),\\
G_6&=S(U(3)\times U(2)).
\end{aligned}
$$

也用 $V,W$ 表示相应的定义空间。对 $k\in G_6$ 取 $z^6=\det W$，则 $z^2 V,z^{-3}W$ 的行列式都为一，故映射满射。令两块都为单位阵，所得核是 $(z^2 I_3,z^{-3}I_2,z)$，其中 $z^6=1$。

在 trureturing 的 `FiniteSpectralTripleSM`（下记 $F$）中，由 [`quatMatrix_specialUnitary`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.quatMatrix_specialUnitary) 可取单位四元数 $q$ 满足 $\mathrm{quatMatrix}(q)=A_2$。令

$$
\mathrm{cover}(z,q,\overline{A_3})
=(z^3,q,z^{-1}\overline{A_3}).
$$

我们选定约化特征标为一的子群。这里 $z^3\det(z^{-1}\overline{A_3})=1$，反过来 [`reduced_cover`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.reduced_cover) 给出每个满足此条件的酉元都来自单位圆参数、原四元数分量和一个特殊酉色矩阵。色矩阵取共轭仍遍历 $SU(3)$。[`unimodularity_witness`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.unimodularity_witness) 给出表示与提升的行列式同为一而约化特征标不为一的酉元，故单靠提升的行列式推不出这一选择。

由 [`cover_kernel_iff`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.cover_kernel_iff)，提升为恒等当且仅当 $z^6=1$、$A_2=z^3I_2$、$\overline{A_3}=z^4 I_3$。此时 $z^3=z^{-3}$，$z^{-4}=z^2$，正好得到上面的核。这里只用乘积覆盖在这些场上的有效像，圆周荷为 $6Y$，无需把任意丛扇区作全局等同。

按粒子右、粒子左、反粒子右、反粒子左排列，$F$ 的四个八维块分次为 $(+,-,-,+)$。实结构 $J_F$ 交换粒子和反粒子并共轭坐标。取负分次空间 $E_-=L_p\oplus\overline{R_p}$。由 [`lift_particle_phase`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.lift_particle_phase)，粒子块为

$$
\begin{aligned}
R_p(k)&=\operatorname{diag}(1,z^{-6})
 \oplus\big(\operatorname{diag}(z^4,z^{-2})\otimes A_3\big),\\
L_p(k)&=z^{-3}A_2\oplus z(A_2\otimes A_3).
\end{aligned}
$$

这里提升公式共轭了色输入，故代入 $\overline{A_3}$ 后得到 $A_3$。提升的两个因子由 $J_F$ 互换，又由 [`order_zero`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.order_zero)（对第二个代数元取伴随）可交换，故反粒子块是相应粒子块的共轭。

取色、弱坐标基 $e_i,f_a$，配上对偶基和递增外积基。令

$$
\begin{aligned}
R_{16}&=\wedge^2(V\oplus W)\oplus(V\oplus W)^*\oplus\mathbf1,\\
\epsilon&=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
\end{aligned}
$$

下表按输出顺序给出酉映射 $P:E_-\to R_{16}$。每行把标准正交基送到相应子空间的带符号标准正交基。

| 槽位 | 谱坐标的像 | $6Y$ |
| --- | --- | ---: |
| $Q$ | $f_a\otimes e_i\mapsto e_i\wedge f_a$ | $1$ |
| $u^c$ | 反上夸克的三个基向量依次到 $e_2\wedge e_3,e_3\wedge e_1,e_1\wedge e_2$ | $-4$ |
| $d^c$ | 反下夸克第 $i$ 个基向量到 $e_i^*$ | $2$ |
| $L_{\rm lep}$ | 左轻子列 $v$ 到对偶基下的 $\epsilon v$ | $-3$ |
| $e^c$ | 正电子基向量到 $f_1\wedge f_2$ | $6$ |
| $\nu^c$ | 反中微子基向量到 $1$ | $0$ |

色外积映射用协向量收缩 $SU(3)$ 不变的体积多向量，把 $\overline{A_3}$ 交织到 $\wedge^2 A_3$，特别是 $e_3\wedge e_1=-e_1\wedge e_3$。弱块由 $A_2^T\epsilon A_2=\epsilon$ 和酉性得 $\epsilon A_2=\overline{A_2}\epsilon$。其余各行直接重排因子、取对偶、取行列式或保持标量。乘上 $V,W$ 或其对偶的相位即得表中各荷，与 [`hypercharge_table`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.hypercharge_table) 中的超荷乘六一致。因此

$$
P\big(L_p(k)\oplus\overline{R_p(k)}\big)P^\dagger=R_{16}(k).
$$

## H.6.2 实结构与自旋单态 {#sec-ou-apph-h16-spectral-pair}

记总四元数 $h$ 的矩阵、第二列和模方为

$$
\begin{aligned}
H(h)&=\begin{pmatrix}\alpha&b_0\\-\bar b_0&\bar\alpha\end{pmatrix}
=(\epsilon\bar\phi,\phi),\\
\phi&=(b_0,\bar\alpha)^T,\qquad r=\|\phi\|^2=\mathrm{normSq}(h).
\end{aligned}
$$

于是 $h=1$ 对应 $\phi=(0,1)^T$。由 [`higgsDirac_fluctuation`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.higgsDirac_fluctuation)，在未涨落算子上加希格斯一形式及其实结构共轭时，一形式的参数是 $h-1$。给定任意复汤川参数 $y=(y_\nu,y_e,y_u,y_d)$ 与复马约拉纳参数 $\mu$，令

$$
X(\phi)=H(h)\operatorname{diag}(y_\nu,y_e)
\oplus\big(H(h)\operatorname{diag}(y_u,y_d)\otimes I_3\big).
$$

当 $\phi\mapsto W(k)\phi$ 时，由第一列的共轭和弱块交织式，$H$ 变为 $A_2 H\operatorname{diag}(z^{-3},z^3)$。代入粒子的左右两块，轻子两列的相位为 $z^{-3},z^{-3}z^6$，夸克两列为 $zz^{-4},zz^2$，色矩阵相消。因此

$$
X(W(k)\phi)=L_p(k)X(\phi)R_p(k)^\dagger .
$$

记 $d=\mathrm{higgsDirac}(y,\mu,h)$。线性算子 $d$ 的两分次间的块互为伴随，同分次压缩为零。关键是先用 $J_F$ 换分次。对 $E_-$ 中的 $(v,w)$，$J_F$ 给出反粒子左坐标 $\bar v$ 和粒子右坐标 $\bar w$。再施 $d$，得到 $X\bar w$ 与 $\overline{X^\dagger}\bar v+\bar\mu\Pi_\nu\bar w$，其中 $\Pi_\nu$ 投到右块的第一个坐标。故反线性算子 $dJ_F|_{E_-}$ 乘在共轭坐标上的矩阵为

$$
S(\phi,\mu)=
\begin{pmatrix}0&X(\phi)\\X(\phi)^T&\bar\mu\Pi_\nu\end{pmatrix}.
$$

这个矩阵对称。换基时输入先共轭，所以得到 $PSP^T$。与另一个二阶交错张量 $\epsilon_{\rm spin}=\epsilon$ 作张量积就得到反对称矩阵。它在自旋旋转下保持单态，因为对 $s\in SU(2)$ 有 $s\epsilon_{\rm spin}s^T=\epsilon_{\rm spin}$。在每站的十六槽、每槽两个自旋模上取

$$
\begin{aligned}
D(\phi,\mu)&=(PS(\phi,\mu)P^T)\otimes\epsilon_{\rm spin},\\
B_x^\dagger(D)&=\tfrac12\sum_{i,j=1}^{32}D_{ij}c_{xi}^\dagger c_{xj}^\dagger\\
&=\sum_{i<j}D_{ij}c_{xi}^\dagger c_{xj}^\dagger,\qquad
 B_x(D)=(B_x^\dagger(D))^\dagger .
\end{aligned}
$$

此处 $i,j$ 包括自旋，$c^\dagger$ 为产生算子。若只用 $i<j$ 标记不同内部槽，省略站标，则 $PSP^T$ 的相应元乘上 $c_{i0}^\dagger c_{j1}^\dagger-c_{i1}^\dagger c_{j0}^\dagger$。惰性槽对角元只给一次 $\bar\mu c_{\nu^c0}^\dagger c_{\nu^c1}^\dagger$。这里不除以 $\sqrt2$，取共同能量单位下的单位配对强度。

惰性槽不动，故 $S$ 按 $L_p\oplus\overline{R_p}$ 作合同变换。由 $P$ 的交织关系，令 $L=R_{16}\otimes I_2$，便有

$$
D(W(k)\phi,\mu)=L(k)D(\phi,\mu)L(k)^T .
$$

真空上由递增模对产生的态标准正交，故两粒子向量的内积为

$$
\langle D,E\rangle_2=\sum_{i<j}\bar D_{ij}E_{ij}
=\tfrac12\operatorname{tr}(D^\dagger E).
$$

$P$ 酉，自旋迹给出二，消去上式的二分之一。两个非对角块各贡献一次，马约拉纳元与两块都正交。第一弱列的内积为 $\overline{\phi^\dagger\psi}$，第二列的为 $\phi^\dagger\psi$，夸克项各重复三次。因此

$$
\begin{aligned}
\|D(\phi,\mu)\|_2^2&=2m_1r+|\mu|^2,\\
\operatorname{Re}\langle D(\phi,0),D(\psi,0)\rangle_2
 &=2\operatorname{Re}\operatorname{tr}\big(X(\phi)^\dagger X(\psi)\big)\\
 &=2m_1\operatorname{Re}(\phi^\dagger\psi).
\end{aligned}
$$

由 [`trace_dirac_sq`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.trace_dirac_sq)，$\operatorname{tr}d^2=4m_1r+2|\mu|^2$ 正好是配对范数平方的两倍。谱迹数两个分次，壁上只取十六个内部槽再配两个自旋。

## H.6.3 同一物质迹中的三个算子 {#sec-ou-apph-h16-spectral-trace}

取非空有限开长方盒 $\Lambda\subset\mathbb Z^3$，允许边长为一，记 $N=|\Lambda|$。按站点字典序、表中槽序、自旋 $0,1$ 排列。用 [H.4.8](appendix-h-h16-common-sources.md#sec-ou-apph-h16-car) 与 [H.5.1](appendix-h-h16-quadratic-factor.md#sec-ou-apph-h16-factor-test) 的全壁表示，产生为外乘，湮灭为其伴随。令

$$
\begin{aligned}
\mathcal F&=\wedge^\bullet\bigoplus_{x\in\Lambda}(R_{16}\otimes\mathbb C^2),\\
n&=32N,\qquad \tau=2^{-n}\operatorname{Tr}_{\mathcal F}.
\end{aligned}
$$

用完整模指标时 $\{c_i,c_j^\dagger\}=\delta_{ij}I$、$\{c_i,c_j\}=0$。沿用 [H.3.1](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal) 的十六次项。对长 $2p$ 的二进字，记 $|s|$ 为其中一的个数。取

$$
\begin{aligned}
T_p(s)&=\mathbf1_{|s|=p}K_p(-1)^l l!(p-l)!,\\
l&=\sum_{i=1}^p s_i,\qquad K_6=36,\quad K_2=1,\\
w(s)&=T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16}),\\
A_x&=\sum_{s\in\{0,1\}^{16}}w(s)
 \prod_{i=1}^{16}c_{xi,s_i}^\dagger .
\end{aligned}
$$

乘积按槽号递增。最近邻边集 $E$ 中每条边计一次，取 $y=x+\hat i$，反向链为原链的逆。给定 $g>0$、$t\in\mathbb R$ 与独立的逆温度 $\beta>0$，定义

$$
\begin{aligned}
D_x&=D(\phi_x,\mu),\\
V_x&=-g(A_x+A_x^\dagger)+B_x^\dagger(D_x)+B_x(D_x),\\
h_{xy}&=c_x^\dagger L(U_{xy})c_y+c_y^\dagger L(U_{xy})^\dagger c_x,\\
\mathcal H_m&=\sum_x V_x+t\sum_{xy\in E}h_{xy},\\
Z_\infty&=\tau(e^{-\beta\mathcal H_m}),\qquad F_\infty=\log Z_\infty .
\end{aligned}
$$

三个算子共用全部物理模。生成元为偶且厄米，普通静态迹严格为正。归一化只从对数减去常数 $n\log 2$。下标 $\infty$ 指这个有限盒内的精确时间演化。

**规范协变性。** 对各站 $k_x\in G_6$，令 $r(k)=\bigoplus_x L(k_x)$，$\Gamma$ 为各阶外幂的直和。按外乘定义，用 $\Gamma(r(k))$ 共轭产生算子即对其向量施 $r(k)$。在 $A_x$ 中，六个物种的重数为 $(6,3,3,2,1,1)$。同一物种的自旋指标置换不改变 $w(s)$，产生算子的交错性遂使规范指标给出各物种的行列式。十个二重外积本征值中每个定义本征值出现四次，五个对偶本征值给逆行列式，故总乘积为 $(\det(V\oplus W))^{4-1}=1$。跃迁项的链变为 $k_xU_{xy}k_y^{-1}$。配对矩阵的合同变换恰好给出产生项的共轭，取伴随即得湮灭项。因此同时把 $\phi_x$ 变为 $W(k_x)\phi_x$ 时，整个生成元协变。

**裸标量势。** 另可加入 $\sum_x p(\|\phi_x\|^2)I$。对实数 $a,b$，由 [`potential_eq_spectral_action`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.potential_eq_spectral_action) 有

$$
\begin{aligned}
p(r)&=a\operatorname{Re}\operatorname{tr}d^4-b\operatorname{Re}\operatorname{tr}d^2\\
&=4a m_2r^2-4(bm_1-2a|\mu|^2|y_\nu|^2)r\\
&\quad+2a|\mu|^4-2b|\mu|^2 .
\end{aligned}
$$

此处用 $F$ 的全谱迹，不再乘自旋因子。当 $a>0,m_2>0$ 时，[`higgs_minimum_iff`](lean:D5/S3/Quantum/Gauge/FiniteSpectralTripleSM.higgs_minimum_iff) 给出在 $r\ge0$ 上存在正的极小化模方当且仅当 $bm_1>2a|\mu|^2|y_\nu|^2$。等号和反向不等式下，二次项系数正、一次项系数非负，故唯一极小点为零。若 $m_2=0$，所有汤川参数都为零，势为常数。若 $m_2>0$，则 $m_1>0$，此时 $a<0$ 给出无下界的势，$a=0$ 时按 $b>0,=0,<0$ 依次为无下界、常数、仅在零取最小值。

这些极小值只涉及裸势。加入该项使对数减去 $\beta\sum_x p(\|\phi_x\|^2)$。对 $u>0$，[H.3.1](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal) 的磁能 $u^{-2}\sum_\square(5-\operatorname{Re}\operatorname{Tr}_{V\oplus W}U_\square)$ 在固定链下也是标量，其中每个开格基本方格的回路乘积计一次。逐站项和纯链项都不含两站振幅的混合贡献。这里没有选取场的积分测度。

## H.6.4 时间格和精确静态极限 {#sec-ou-apph-h16-spectral-gates}

取 $M\ge1$ 个循环时间片，$\delta=\beta/M$。第 $j$ 片的空间链、站场记作 $U_j,\phi_j$，前向时间输运按 $v_{j,x}\mapsto k_{j+1,x}v_{j,x}k_{j,x}^{-1}$ 变换。在 [H.4.1](appendix-h-h16-common-sources.md#sec-ou-apph-h16-gates) 的五片约定中，删去空间绕回边，$v_{j,x}=U_4(x,j)^{-1}$。

按轴和较小坐标的奇偶把空间边排成六组匹配，固定各组次序。对每条边 $e=xy$，单粒子矩阵 $q_e$ 在两端的对角块为零，上下非对角块依次为 $L(U_e),L(U_e)^\dagger$，在其余模上为零。各组内乘 $e^{-\delta t q_e/2}$，按最先作用的组在最右的约定记总积为 $B_j$。外积每个位置分别求导再相加给出生成元 $h_e$，故每个门的外幂直和为 $e^{-\delta t h_e/2}$。只有站点生成元作了扩充。令 $N_f$ 为总粒子数，$\sigma=0,1$ 分别表示普通闭合与插入宇称，取

$$
\begin{aligned}
C_{jx}&=e^{-\delta V_{jx}/2},\qquad
\mathcal D_j=\Gamma(B_j)\prod_x C_{jx},\\
\mathcal T_j&=\mathcal D_{j+1}^\dagger\Gamma(r(v_j))\mathcal D_j,\\
Z_{M,\sigma}&=2^{-n}\operatorname{Tr}\big[(-1)^{\sigma N_f}
 \mathcal T_{M-1}\cdots\mathcal T_0\big].
\end{aligned}
$$

不同站的偶门可交换。每步左乘出片的外幂作用、右乘入片作用的逆，首尾处宇称与外幂作用可交换，故循环迹不变。

在静态背景、$v=1,\sigma=0$ 下，写 $Z_M=Z_{M,0}$、$F_M=\log Z_M$。门可逆，故 $Z_M=\tau((\mathcal D^\dagger\mathcal D)^M)>0$。零源时可用迹的循环性把相邻站点半步并为 $e^{-\delta\sum_x V_x}$，与顺逆两序合成的 $\Gamma(B)^\dagger\Gamma(B)$ 交替，共 $M$ 次。

令 $T=\mathcal D^\dagger\mathcal D$，$Q=e^{-\delta\mathcal H_m}$。有限乘积展开给 $T=I-\delta\mathcal H_m+O(\delta^2)$。取各生成元范数按半步绝对权重之和 $C$，则两者范数均不超过 $e^{\delta C}$。由

$$
T^M-Q^M=\sum_{j=0}^{M-1}T^{M-1-j}(T-Q)Q^j
$$

得范数差至多 $M O(\delta^2)e^{\beta C}$。固定盒、背景与 $\beta$，此界趋零，故迹和正迹的对数分别趋于 $Z_\infty,F_\infty$，没有取空间极限。

## H.6.5 每次插入各有一个源 {#sec-ou-apph-h16-spectral-insertions}

在迹的任意两个因子间都可插入有序 CAR 字。精确演化也可分成时长非负、总和为 $\beta$ 的若干段，在段间插入。对指定的基本插入序列，每次出现 $O_i=c_j$ 或 $c_j^\dagger$ 都另取一个奇符号 $\xi_i$，按给定次序乘 $1+\xi_i O_i$。符号彼此反对易，也与奇算子反对易。选中 $l$ 项后把符号左移，得到 $(-1)^{l(l-1)/2}$ 乘相应有序字。产生源和湮灭源分别按各自算子的对偶变换，不把两组源等同为彼此的复共轭。

也可在每片的两个站点层都保留 [H.4.1](appendix-h-h16-common-sources.md#sec-ou-apph-h16-gates) 的相干态源。按递增子集取占据基，行列为独立奇变量，箭头记乘法次序。定义

$$
\begin{aligned}
K_T(b,z)&=\sum_{I,J}b_I^\uparrow T_{IJ}z_J^\downarrow,\\
\mathcal I_z f&=[z_1\bar z_1\cdots z_n\bar z_n]e^{-\bar z z}f .
\end{aligned}
$$

提取前把外部符号移到左边。逐次移走最内层匹配的偶对，由 $1+z_i\bar z_i$ 补缺对，未匹配变量不能补齐，故 $\mathcal I_z(z_I^\downarrow\bar z_J^\uparrow)=\delta_{IJ}$。这就把相邻两核合成为乘积的核。闭合 $K_T(\eta\bar z,z)$ 时把输入移过输出，得到 $\sum_I(-\eta)^{|I|}T_{II}$，所以取 $\eta=(-1)^{1+\sigma}$。外幂的子式展开给 $K_{T\Gamma(B)}(b,z)=K_T(b,Bz)$。插入有序字的核时，外乘或移除的符号为 $(-1)^d$，$d$ 是排在该模之前的已占模数，禁戒操作给零。

按先入后出给每片的站点层编号，合计 $2M$ 层，循环指标为 $h$，所在片为 $j(h)$。出层前取 $M_h=I$，到达 $j+1$ 的入层前取 $M_h=B_{j+1}^\dagger r(v_j)B_j$，在返回首片时再乘 $\eta$。偶门的两个子集大小同奇偶，故闭合符号可穿过该门。每层后保留 $n$ 对 $z_h,\bar z_h$，逐层按成对次序串成 $\theta$，每个坐标各配独立源 $s_i$。写

$$
\begin{aligned}
X_h&=M_h z_{h-1},\\
\rho(\theta)&=2^{-n}e^{-\sum_h\bar z_h z_h}
 \prod_{h,x}K_{C_{j(h)x}}\big(\bar z_{h,x},(X_h)_x\big),\\
Z(s)&=[\theta_1\cdots\theta_{4Mn}]\rho(\theta)e^{\sum_i s_i\theta_i}.
\end{aligned}
$$

不交站点的核均为偶，较早的输入块越过较晚的整个核而不变号，即得输入逆序。逐层合成给 $Z(0)=Z_{M,\sigma}$。在收缩前同样可在每个跃迁层、时间输运层后保留独立分解。展开最后的指数并把源移到左边，由 $\rho$ 为偶得

$$
[s_I^\uparrow]Z(s)=(-1)^{|I|(|I|-1)/2}
\operatorname{sgn}(I^c,I)[\theta_{I^c}^\uparrow]\rho .
$$

因此即使积分后常数项为零，全部系数仍可恢复。列按局域 $L$ 变换，行右乘其逆，源取逆变的对偶作用，成对提取时行列式相消。换到输入 $X_h$ 时，旧源耦合中的 $z_{h-1}$ 也须换为 $M_h^{-1}X_h$。偶长度块的循环置换符号为正，又因跃迁矩阵无迹、$\det L=1$ 且 $n$ 为偶，每个 $M_h$ 的行列式都是一。把闭合符号的位置移过一次分解时，该处的场和对偶源都乘 $\eta$。重复分解没有增加物理模。

## H.6.6 两站振幅的连通响应 {#sec-ou-apph-h16-spectral-response}

::: {.theorem #thm-ou-apph-h16-spectral-higgs-response title="十六槽壁上谱希格斯配对的连通响应" status="written-proof" proof="pf-ou-apph-h16-spectral-higgs-response" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.6.6, connected response of the spectral Higgs pair on the H16 wall" request="https://github.com/the-omega-institute/trureturing-requests/issues/2215"}
在 H.6.1 至 H.6.4 的一代有限盒模型中，固定任意静态空间链和站场，取恒等时间输运、普通闭合、零源以及 Gauss 投影前的全壁物质迹。对不同站点 $x,y$，将 $\phi_x,\phi_y$ 分别乘独立实振幅 $p_x,p_y$，保持 $\mu$ 和其余数据不变。令 $\mathcal R$ 取原点泰勒系数 $[p_xp_y]$，或取有限差分

$$
\mathcal R f=\tfrac14\sum_{s,w=\pm1}sw f(s,w).
$$

对 $M=1,2,\ldots,\infty$，约定 $1/\infty=0$，当 $\beta\to0$ 时，

$$
\begin{aligned}
\mathcal R F_M&=\beta^4 c_M+O(\beta^6),\\
c_M&=\frac{t^2m_1}{12}(1+2/M^2)
 \operatorname{Re}(\phi_x^\dagger W(U_{xy})\phi_y)
 \quad (x\sim y).
\end{aligned}
$$

无直接边时 $c_M=0$。在固定有限数据下，余项界对所有片数和空间链一致。
:::

::: {.proof #pf-ou-apph-h16-spectral-higgs-response}
**迹与对数。** 先对 $\beta$ 展开，再取响应。对每个模用粒子数相位共轭，迹不变，故非零迹的字在每个模上产生与湮灭次数平衡。开盒是二分图，单次跃迁翻转其中一个子格的占据宇称，站点单项式都保持该宇称，故跃迁数为偶。长度至多五时，即便四个配对项也抵消不了十六次产生或湮灭。跃迁保持总数，故 $A$ 与 $A^\dagger$ 次数相等，余下二次配对的产生与湮灭也等数。因此迹及其对数到五阶为止的奇数阶都为零。

没有跃迁时，按站点排序的外积中，较早站点引入的符号在每个偶站点项里出现偶数次。各站算子于是作用在分开的占据因子上，精确迹和切片迹都分解为各站归一迹之积。对数中零跃迁部分正是这个特化，混合响应为零。两种响应都要求每个标记站至少出现一个含场的狄拉克配对，所以二阶没有余地容纳跃迁。四阶含跃迁的贡献只能有两次跃迁和每站各一次标记配对。 这时振幅因子恰为 $p_xp_y$，泰勒取系数和四点差分都把它送到一。

写 $Z=1+\beta^2 z_2+\beta^4 z_4+O(\beta^6)$。对数的四阶扣除项 $-z_2^2/2$ 不贡献上述组合，因为 $z_2$ 中两跃迁项无场，单跃迁项为零，而两站各一次配对且没有跃迁时迹为零。因此接下来算出的就是连通系数。固定的 $g,\mu$ 仍在全迹与误差界中，但在这四个因子中都没有位置。

**一条边上的四个模。** 一端产生一对，另一端湮灭一对。局域数目平衡要求两次跃迁沿同一条直接边同向通过。在迹内用 $L(U_{xy})$ 把 $y$ 的基输运到 $x$ 的标架，键上的跃迁矩阵即化为单位阵。由合同变换，两端的狄拉克部分为

$$
D'=D(\phi_x,0),\qquad E'=D(W(U_{xy})\phi_y,0).
$$

逐模平衡迫使两端用同一对 $i<j$。把四个活跃模排到最前，其余模在 $\tau$ 下的迹因子为一。暂用 $a,b$ 和 $c,d$ 分别记 $x,y$ 的两个湮灭算子。提出 $D'_{ij}\overline{E'_{ij}}t^2$，余下的字母为

$$
X=a^\dagger b^\dagger,\qquad Y=dc,\qquad T=c^\dagger a+d^\dagger b .
$$

由 CAR，$T^2=2c^\dagger d^\dagger ba$。记 $n_f=f^\dagger f$，则 $XYT^2=2n_a n_b(1-n_c)(1-n_d)$，归一迹为 $2/16=1/8$。循环移位并用 $XY=YX$，得 $XT^2Y$ 的迹也为 $1/8$。

在 $XTYT$ 中两种跃迁必须各用一次。其中一项为

$$
a^\dagger b^\dagger c^\dagger a\, d c\,d^\dagger b
=-n_a n_b n_c(1-n_d).
$$

将因子按位置 $(1,4,2,8,3,6,5,7)$ 排列，只交换不同模，置换为奇。同步交换 $a,b$ 和 $c,d$ 得另一项，两个配对各变一次号，故 $\tau(XTYT)=-1/8$。精确指数展开中 $X,Y,T,T$ 的十二个字分成这三种次序各四个循环移位。指数的四阶符号为正，每个方向的权重为

$$
\frac{4}{4!}\left(\frac18+\frac18-\frac18\right)=\frac1{48}.
$$

反向交换两端，标量共轭。合并两向并对 $i<j$ 求和，四阶系数为 $t^2\operatorname{Re}\langle D',E'\rangle_2/24$。由 H.6.2 的实内积公式即得 $c_\infty$。

**有限片数。** 在重排后的静态迹里有 $M$ 个站点指数。选定边后，其余边的门只取常数项，故这条边的两半步在相邻站点层之间合成一个完整指数。选定方向后只需取其中的 $T$。令 $X,Y$ 所在层的有向间距为 $k=0,\ldots,M-1$，每个间距各有 $M$ 种选法。$k=0$ 时两站项可交换，两个次序抵消 $2!$ 分母，系数为一。

两段各有 $k$ 和 $M-k$ 个跃迁指数。展开同段相同的指数，两跃迁同段的权重为 $k^2/2$ 或 $(M-k)^2/2$，两段各一次的权重为 $k(M-k)$，后者乘上负迹。代入 $\delta^4=\beta^4/M^4$，每个方向得

$$
\begin{aligned}
&\frac{M}{8M^4}\sum_{k=0}^{M-1}
\left(\frac{k^2+(M-k)^2}{2}-k(M-k)\right)\\
&=\frac{1}{16M^3}\sum_{k=0}^{M-1}(M-2k)^2
=\frac{1+2/M^2}{48}.
\end{aligned}
$$

这里用 $\sum k=M(M-1)/2$ 和 $\sum k^2=M(M-1)(2M-1)/6$，平方和为 $M(M^2+2)/3$。合并两向即得 $c_M$。一片和 H.4.1 的五片相对精确演化的因子分别为 $3$ 和 $27/25$，极限与直接展开一致。

**解析余项。** 使用不含另加标量的物质迹。先在实参数下把伴随写成厄米门的逆序乘积，再把 $\beta,p_x,p_y$ 延拓到复数，正序与逆序用相同复参数。振幅乘在相应的整个厄米狄拉克配对项上，连湮灭部分也作复线性延拓。矩阵指数级数绝对收敛，故所得迹为整函数。

在 $|p_x|,|p_y|\le1$ 上取

$$
\begin{aligned}
C={}&32|t||E|+2gN\sum_s|w(s)|\\
&+2\sum_{v\in\Lambda}
 \left(|\mu|+\sum_{i<j}|D(\phi_v,0)_{ij}|\right).
\end{aligned}
$$

每个 CAR 单项式的范数至多为一。因链酉，$q_e$ 在端点上平方为一且无迹，本征值 $\pm1$ 各有 $32$ 个。占据本征模可得 $\|h_e\|=32$。计入各时间份额后，每个生成元的半步权重加总为一，故 $C$ 同时控制切片和精确演化的生成元范数加权和。逐项取绝对值并用 $|\tau(T)|\le\|T\|$ 得

$$
|Z_M-1|\le e^{|\beta|C}-1 .
$$

若 $C=0$，响应为零。否则令 $R=\log(3/2)/C$。在 $|\beta|\le R$ 上，$|Z_M-1|\le1/2$，故由对数级数，从零出发的对数分支满足 $|F_M|\le\log 2$。用两个振幅单位圆上的柯西系数公式，或用四个符号权重的绝对值和为一，得 $\mathcal R F_M$ 满足同一界。这也允许逐阶取响应。在 $\beta$ 圆周上再用柯西估计，第 $j$ 阶系数的模至多为 $(\log 2)R^{-j}$。从六阶起求几何级数即得

$$
\left|\mathcal R F_M-\beta^4 c_M\right|
\le(\log 2)\frac{(|\beta|/R)^6}{1-|\beta|/R},
\qquad |\beta| < R .
$$

界中没有片数和链矩阵，半径可随体积增大而缩小。
:::

## H.6.7 变号检验与物理输入 {#sec-ou-apph-h16-spectral-scope}

回到开头的例子。在任意一条边取 $\phi_x=\phi_y=(0,1)^T$，其余链固定，比较 $U_{xy}=I$ 与 $\operatorname{diag}(I_3,-I_2)$。二者都在 $G_6$ 中。当 $t\ne0$ 且至少一个汤川参数非零时，两系数分别为 $+K,-K$，其中

$$
K=\frac{t^2m_1}{12}(1+2/M^2)>0 .
$$

两响应之差的一半具有系数 $K$ 和同一余项界。若

$$
0<\beta\le R/2,\qquad 2(\log 2)\beta^2<K R^6 ,
$$

则余项至多为 $2(\log 2)\beta^6/R^6<K\beta^4$，两响应确实异号。若对数能写成纯链函数与纯希格斯函数之和，取混合响应后便与链无关，与此矛盾。若取负对数，响应反号，取热自由能则原响应乘 $-1/\beta$。

同时变换两端时，酉性使收缩不变。固定两模长时，实部介于 $\pm\|\phi_x\|\|\phi_y\|$ 之间。两场非零时，将 $\phi_x,W(U_{xy})\phi_y$ 分别归一化，展开差与和的模方即知，取上界当且仅当两单位向量相同，取下界当且仅当它们相反。实内积为零时四阶项消失，高阶未必由此决定。固定弱块只改变色块也不影响这一阶。

任一标记场为零或所有汤川参数为零时，至少一个振幅不再出现。$t=0$ 时各站分解。这几种情况下响应严格为零。单站盒无此边。$\beta=0$ 时普通静态归一迹为一，插入宇称则因非空盒的偶、奇态等数而迹为零，无法沿用该对数展开。一般时间输运即使普通闭合也不保证正迹，取汤川参数和 $\mu$ 全为零就包括 [@thm-ou-apph-h16-thermal] 的单站负迹例子。

十六次项以 $g>0$ 留在同一迹里。令 $g=0$，上述代数仍成立，所以首项不能用来辨认十六次相互作用。没有另拟合输运双线性项的系数，但若把狄拉克配对的能量换算改乘实数 $\lambda$，两个标记顶点各带一个因子，故 $c_M$ 乘 $\lambda^2$。单位配对强度、能量与时间换算、$\beta,t,g,y,\mu$、标量系数、规范耦合与背景仍是输入。 因此这个响应没有给出新的物理测量值。

[原生半步流的共用权](appendix-h-native-weight-canonicality.md#ou-native-weight-lift) 在给定带地址的半步流、零点各次出现上的严格正概率分布与有限正增益后确定平稳标记律。[原始钟的读出](appendix-h-native-raw-mean-and-gain.md#ou-raw-mean-reading) 区分联合观测时长和高度与只观测高度。[附录 H.7](appendix-h-native-gauge-higgs-preparation.md) 给出一种有限的站场与链联合制备，其物理选择及能量和时间标定仍待确定。本推导没有用三元或六十四门动力学、零点制备或黎曼猜想的形式化结论。

《量子计算的几何直觉》附录 E.6 至 E.7 的动力学选择 H6 与相互作用测度 H9 仍待解决。站点生成元已经改变，H.3 至 H.5 对其他生成元的谱隙、投影与因子分解结论不能移用。这里没有构造独立轻因子或传播的外尔谱，也没有得到无限体积、时空连续极限或引力结论。

[第十五章的四问](ch15-unified-verdict-and-open-roadmap.md) 仍为 `4/4` 模型内见证、`0/4` 第一性原理推导。共同配分函数须给出规范与重阈值匹配、绝对质量单位、希格斯质量及电弱层级。还须唯一选出三代手征费米子并给出严格局域、规范不变、无倍增的四维相互作用连续测度。在同一真空中，可迁移的味动力学须处理重模反馈、轻子与中微子混合及保护质子的紫外六维算符系数。四维洛伦兹连续极限须给出自旋二和牛顿归一化，并在控制电弱势与截止依赖的条件下非循环地推出小的正宇宙学常数。这里算出的是给定背景下的有限物质响应。
