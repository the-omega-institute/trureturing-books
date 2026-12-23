# 规范与希格斯场格盒中的正规高斯约束态、动能代价与持续标记检验 {#sec-ou-apph-native-gauss-finite-energy}

在 [H.3](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal) 的七条量子链路上加入六个希格斯取向坐标后，满足高斯定律的正规态能否精确再现 [H.7](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-box) 的任一种完整制备律？**在这个表示中，两种制备律都不能由正规态精确实现。但宽度充分小且为正时，有限动能的高斯约束纯态能精确再现两种制备的响应越阈频率。** 此时精确对齐的概率已经为零。把各点的标架选到使单位列向量相同，只剩有限多个轨道值。一个方格回路的行列式既能检出奇异性，又给出逼近这些轨道所需的反平方动能代价。对局部化概率密度作标架平均，再开平方，就得到物理向量。原生对齐量的四个取值之间有间隔，因而原来的物质响应检验在一定宽度内保持有效。

## 1. 主要结果 {#sec-ou-apph-native-gauss-result}

沿用原文[定理与假设](https://github.com/the-omega-institute/trureturing-books/blob/997c2d16de78ce538292a5e9da35dd9ac72a0ce8/books/omega-unification/zh/appendix-h-native-gauss-finite-energy.md#L5-L65)及[完整证明](https://github.com/the-omega-institute/trureturing-books/blob/997c2d16de78ce538292a5e9da35dd9ac72a0ce8/books/omega-unification/zh/appendix-h-native-gauss-finite-energy.md#L67-L565)的编号。[第 2 节](#ou-apph-native-gauss-realization)给出正规态判据，[第 3 节](#ou-apph-native-gauss-records)将它用于两种原生轨道律。[第 4 节](#ou-apph-native-gauss-localization)构造局部化的态，[第 5 节](#ou-apph-native-gauss-cost)给出动能下界。[第 6 节](#ou-apph-native-gauss-response)估计物质响应，[第 7 节](#ou-apph-native-gauss-width)说明为何只需有限动能就能保持越阈频率。

取开边界 $3\times2\times1$ 格盒，在指令时刻取样。记 $G=S(U(3)\times U(2))$，其两块为 $V,W$。构型 $a$ 含七条存储链路和六个单位列向量 $\xi_x\in\mathbb C^2$，其中 $\phi_x=\rho\xi_x$，$\rho>0$。设

$$
\mathcal C=G^7\times(S^3)^6,\qquad
\mathcal G=G^6,\qquad Y=\mathcal C/\mathcal G,\qquad \pi(a)=[a].
$$

取概率 Haar 测度与单位球面均匀概率测度的乘积 $m$。乘积度量在链路的斜厄米生成元上给出平方范数 $-2\operatorname{Tr}(A^2)$，在各点取单位圆球度量。轨道间最小距离记为 $d_Y$，$\bar m=\pi_*m$。对 $Y$ 上两个概率分布，$W_1$ 是所有耦合下 $d_Y$ 均值的下确界。第 2 节给出完整的 192 模墙费米空间、**包括边界在内的所有顶点**上的作用、不变投影 $P$ 以及链路和格点系数 $a_e,b_x$ 均为正的动能型 $\mathfrak k$。正规物理态是满足 $P\sigma P=\sigma$ 的正迹类算子 $\sigma$，其迹为一。记它在 $Y$ 上的构型律为 $\nu_\sigma$，动能期望为 $\mathcal E(\sigma)$。

用 $\nu_+,\nu_0$ 表示第 3 节中持续保留标记和按源点后验混合这两种制备的轨道律，两者都使用完整的平稳 22 指令记录。由经典 RH 的冻结定理，将非平凡 zeta 零点 $1/2+i\gamma_\ell$ 按正负号和解析重数逐次编号。取 $p_\ell>0$，$\sum p_\ell=1$，且 $z_\ell=\kappa|\gamma_\ell|$，$0<\kappa<\infty$。在从 $y=x_0$ 到 $x=x_1$ 的第一条树边上定义

$$
X=\operatorname{Re}(\xi_x^\dagger W(U_{xy})\xi_y),\qquad
A_i=\nu_i\{X=1\}\quad (i=+,0),\qquad \Delta=A_+-A_0.
$$

在第 6 节普通静态物质迹的对数 $F_M$ 中，只给这两个端点的列向量乘以实振幅 $p_x,p_y$。取原点处的 $\mathcal R=[p_xp_y]$ 或 $\mathcal R F=\tfrac14\sum_{s,v=\pm1}svF(s,v)$。切片数为 $M=1,2,\ldots,\infty$，精确演化时约定 $1/\infty=0$。取独立的逆温度 $\beta$、单位配对强度、$g>0$、实跃迁系数 $t$、复惰性中微子参数 $\mu_{\rm M}$ 和复 Yukawa 耦合。定义

$$
\begin{aligned}
m_1&=|y_\nu|^2+|y_e|^2+3|y_u|^2+3|y_d|^2,\\
K&=t^2m_1\rho^2/12,\qquad K_M=K(1+2/M^2),\\
B_{\mathcal R,M,\beta}&=\{\mathcal R F_M>(11/12)\beta^4 K_M\}.
\end{aligned}
$$

H.7.3 的标定用 $R=\log(3/2)/C_*$，其中生成元界见下文式 (14)。原来的严格条件为

$$
K>0,\qquad 0<\beta\le R/2,\qquad 24(\log 2)\beta^2< K R^6. \tag{1}
$$

::: {.theorem #thm-ou-apph-native-gauss-finite-energy title="原生制备律的正规高斯约束态实现、动能代价与越阈频率" status="written-proof" proof="pf-ou-apph-native-gauss-finite-energy" repository="https://github.com/the-omega-institute/trureturing-books" source="Native normal Gauss-state theorem, §1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2295"}
在上述运动学下有以下结论。

**1. 精确实现。** $Y$ 上的概率律 $\nu$ 能在所有有界规范不变 Borel 构型读数上由正规物理态精确实现，当且仅当 $\nu\ll\bar m$。若 $h=d\nu/d\bar m$，有限动能可实现性等价于 $\sqrt{h\circ\pi}$ 属于标量型域，其型值就是最小动能期望。两种原生律具有相同的有限轨道支集，且该集的 $\bar m$ 测度为零。即使只要求所有连续不变读数的期望一致，也没有这样的正规态。

**2. 逼近代价。** 对任一 $i$ 和每个 $\varepsilon>0$，令 $r=\min(\varepsilon,1)$。存在正规物理纯态 $\sigma_{i,r}$，使其构型律可与原记录耦合，轨道位移几乎处处**严格小于** $r$，动能至多为 $C_{\rm loc}/r^2$，常数见式 (10)。连续读数 $f$ 的期望误差至多为其连续模 $\omega_f(r)$。反过来，对任一目标律及任一正规态，记 $w=W_1(\nu_\sigma,\nu_i)$，$c=6/\sqrt{60}$，任选一个方格 $p$，则

$$
0<w\le 1/(4c)\quad\Longrightarrow\quad
\mathcal E(\sigma)\ge\frac{\sum_{e\in p} a_e}{1024\,w^2}. \tag{2}
$$

因此对每个 $r>0$，达到 $W_1\le r$ 精度的最低代价都能取到，且在 $r\downarrow0$ 时为 $r^{-2}$ 量级。弱收敛到原生律必使动能趋于无穷，与目标律的全变差距离始终为一。

**3. 精确越阈频率。** 有 $\Delta>0$。在 (1) 下，对两种探针及包括精确演化在内的全部切片数，以下蕴含式同时成立。

$$
\begin{gathered}
B_*=-\log(1/2+\log(3/2)),\qquad
\sqrt{5/2}\,r\le\frac1{12}-\frac{2B_*\beta^2}{K R^6}\\
\Longrightarrow\quad
\nu_{\sigma_{i,r}}(B_{\mathcal R,M,\beta})=\nu_i(B_{\mathcal R,M,\beta})=A_i .
\end{gathered} \tag{3}
$$

$\sqrt{5/2}\,r$ 的上界大于 $(1-B_*/\log 2)/12>0$。第 7 节给出更宽的角距离容许范围、等号边界和一般宽度及耦合下的误差界。对任何正宽度，精确事件 $X=1$ 的概率都为零。因此在固定标定下，有限且固定的动能预算足以再现整族越阈概率。

:::

::: {.proof #pf-ou-apph-native-gauss-finite-energy}
新增的取向坐标和动能约定属于 **MODEL** 假设。下文的推导属于书面证明（**ARGUED**）。H.3 给出链路表示，[H.7.3](appendix-h-native-gauge-higgs-preparation.md#thm-ou-apph-native-gauge-higgs-preparation) 给出两种记录及其严格差异，[H.6.6](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-response) 给出背景响应。这里把这些结果结合起来，确定物理态能够实现怎样的构型律。普通物质迹始终用于定义一个标量乘法观测量。

<a id="ou-apph-native-gauss-realization"></a>

**2. 物理密度算子能实现哪些概率律**

<a id="ou-apph-native-gauss-domains"></a>

**2.1. 表示与定义域**

每条边只存一次从 $y=x+\hat\jmath$ 到 $x$ 的输运 $U_{xy}$，反向用其逆。用 $D_5=V\oplus W$ 兼指自然表示空间。沿用 H.3.1 与 H.6.1–3 的约定，置

$$
\begin{aligned}
R_{16}&=\wedge^2 D_5\oplus D_5^*\oplus\mathbf1,\qquad L_{32}=R_{16}\otimes I_2,\\
\mathcal F&=\wedge^\bullet\!\left(\bigoplus_{x=1}^{6}\mathbb C^{32}\right),
\qquad \mathcal H=L^2(\mathcal C,m;\mathcal F).
\end{aligned}
$$

直和遍历六个格点，$\dim\mathcal F=2^{192}$，规范群在两个自旋指标上作用平凡。对 $k=(k_x)\in\mathcal G$，取

$$
(ka)_{xy}=k_x U_{xy} k_y^{-1},\qquad (ka)_x=W(k_x)\xi_x,\qquad
(\mathcal U_k f)(a)=\Gamma\left(\bigoplus_x L_{32}(k_x)\right)f(k^{-1}a).
$$

外幂提升 $\Gamma$ 包括零次外幂。这些等距变换保持 $m$。连续截面的一致连续性及其在 $L^2$ 中的稠密性给出强连续酉表示。以概率 Haar 测度 $dk$ 定义 $P=\int\mathcal U_k\,dk$。取逆不变性给出 $P^*=P$，平移不变性给出 $\mathcal U_hP=P$，而 $P$ 固定每个不变向量。因此 $P^2=P$，$P\mathcal H$ 就是完整的高斯约束空间。这里使用 Lüscher 等人第 4.2 节式 (4.7) 的投影原理，并加入上式的物质与列向量作用。固定全部链路的共同中心圆群通常会旋转列向量，因而不能把 H.5.3 只含链路坐标时的占据数论证直接施加在这些截面上。

按 H.3 的分块范数约定，链路 Casimir 算子 $C_{2,e}$ 是正交归一不变标架各方向导数的平方和取负。取 $z^6=\det W$ 即见从 $SU(3)\times SU(2)\times U(1)$ 出发的覆盖 $(A_3,A_2,z)\mapsto(z^{-2}A_3,z^3 A_2)$ 为满射。颜色和弱部分的最高权 $(p',s'),l$ 为非负整数，圆群荷 $q'$ 为整数，覆盖的核作用平凡等价于 $2(p'+2s')+3l+q'\equiv0\bmod 6$。H.3.1 给出

$$
c_\lambda=\frac{p'^2+p's'+s'^2+3p'+3s'}3+\frac{l(l+2)}4+\frac{q'^2}{60}.
$$

特别地，令 $Y_6=\operatorname{diag}(-2,-2,-2,3,3)$，则 $iY_6/\sqrt{60}$ 为单位生成元。映射 $\xi\mapsto(\epsilon_2\bar\xi,\xi)$ 把 $\mathbb C^2$ 中的单位球面与 $SU(2)$ 等同，其中 $\epsilon_2=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$。两列的微分等长，故弱群度量为圆球度量的四倍。由同一个 $SU(2)$ 公式可知，圆球上的**正**拉普拉斯算子 $-\Delta_x$ 的特征值为 $l_x(l_x+2)$。这里 Haar 概率测度就是归一化圆球体积。覆盖群和这些球面都是连通的。

固定有限的 $a_e,b_x>0$，例如取 H.3 的 $a_e=u^2/2$、$u>0$ 以及 $b_x=1$。定义

$$
\begin{aligned}
\mathsf T&=\sum_e a_e C_{2,e}+\sum_x b_x(-\Delta_x),\\
\mathfrak k(f)&=\int\left(\sum_e a_e|\nabla_e f|^2+\sum_x b_x|\nabla_x f|^2\right)dm .
\end{aligned} \tag{4}
$$

各因子上相对于概率 Haar 测度的 Peter–Weyl 基 $\sqrt{d_\lambda}\lambda_{ij}$（$d_\lambda=\dim\lambda$）与占据数基作张量积，得到完备特征基。令 $\Lambda=\sum_e a_ec_{\lambda_e}+\sum_x b_x l_x(l_x+2)$，非负自伴算子的定义域和闭型域分别要求系数模平方按 $1+\Lambda^2$ 和 $1+\Lambda$ 加权可和。截断说明有限展开分别构成核。对光滑截面分部积分即得 (4)，并且光滑微分表达式属于 $L^2$，其系数为原系数乘以 $\Lambda$，故光滑截面属于算子域。于是型域为一阶 Sobolev 范数下的完备化，记为 $H^1$，正系数只给出等价范数。标量型也如此。等距作用保持各因子的拉普拉斯算子及其谱子空间，因而保持两个域。物理空间上的域和核分别是原域和核在 $P$ 下的投影。H.3 量子化了链路与墙费米子。这里的六个球面坐标不增加径向变量，也不指定替代原模型的哈密顿量。

记乘积黎曼距离为 $d$，则 $d_Y([a],[b])=\min_k d(a,kb)$。由紧性可取到最小值，距离为零恰好表示同轨道，等距性给出三角不等式。从紧空间 $\mathcal C$ 出发的连续满射使 $Y$ 成为带商拓扑的紧度量空间。对有界 Borel 函数 $f$，轨道平均 $[a]\mapsto\int f(ka)\,dk$ 定义良好且为 Borel 函数。先对连续函数由连续性得到，再用有界单调类定理推广。因此不变 Borel 函数可以降到商空间。相应的乘法算子 $M_f$ 有界，与 $P$ 交换并作用在 $P\mathcal H$ 上。不变示性函数给出正交投影，该投影可能为零。对 $Y$ 上的概率律把这些轨道概率积分起来，就得到它唯一的不变提升。唯一性来自在任一不变提升下先对读数作群平均。这里既不要求自由作用，也无须在整个商空间上选代表元。

<a id="ou-apph-native-gauss-density"></a>

**2.2. 精确实现与有限动能实现**

在可分空间 $\mathcal H$ 上把正的单位迹迹类算子对角化为 $\sigma=\sum_j s_j|\psi_j\rangle\langle\psi_j|$，略去零特征值。这里 $\psi_j$ 正交归一，$s_j>0$ 且 $\sum_j s_j=1$。级数按迹范数收敛，尾项范数等于略去的质量。由紧自伴谱定理以及 Teschl 第 6.3 节推论 6.14 和引理 6.15–16 的迹理想性质与基展开公式，对有界 Borel 函数 $f$ 有

$$
\begin{aligned}
H_\sigma(a)&=\sum_j s_j\|\psi_j(a)\|_{\mathcal F}^2,\qquad
\operatorname{Tr}(\sigma M_f)=\int f H_\sigma\,dm,\qquad
\nu_\sigma=\pi_*(H_\sigma m),\\
\mathcal E(\sigma)&=\sup_{L>0}\operatorname{Tr}(\sigma\min(\mathsf T,L))
=\sum_j s_j\mathfrak k(\psi_j).
\end{aligned} \tag{5}
$$

由 Tonelli 定理，$H_\sigma$ 的积分为一且几乎处处有限，故有界读数绝对可积。先在动能基中、再对 $j$ 用单调收敛定理，得到第二行，约定型域外的代价为无穷。这里无须假定含无界算子的乘积属于迹类。对任意可数个单位向量态的凸组合，先用有界公式再取极限，同样得到 (5)。

对每个正特征值的特征向量有 $P\psi_j=\psi_j$，当且仅当 $P\sigma P=\sigma$。一个方向在特征向量方程上作用 $P$，反向则求和。仅有交换性还不够。例如，在一个格点放一个固定自旋的 $e^c$ 粒子所给出的常截面张成一条直线，按非平凡特征标 $\det W(k_x)$ 变换。它的秩一投影与群作用交换，压缩到高斯空间却为零。对物理态 $\sigma$，由纤维作用的酉性和变量代换可知 $H_\sigma m$ 不变，故为 $\nu_\sigma$ 的唯一不变提升。无论是否为物理态，总有 $\nu_\sigma\ll\bar m$。反之，若 $\nu=h\bar m$，取非负 Borel 版本，用单位外代数真空 $\Omega$ 构造截面 $\sqrt{h\circ\pi}\,\Omega$。这是实现所求概率律的不变单位向量。它的投影为正，迹为一，支撑在 $P\mathcal H$ 上。即使遇到特殊稳定子，真空也提供了固定向量。

若代价有限，置 $U=(\sqrt{s_j}\psi_j)_j$，其值在希尔伯特直和中。按加权约定，$H^1$ 范数平方为 $1+\mathcal E(\sigma)$。标量函数 $\|U\|$ 的型值至多为 $\mathcal E(\sigma)$。下面给出与 Hoffmann–Ostenhof 不等式同一思路的证明（Lewin、Lieb 与 Seiringer 的式 (4) 和定理 11 处理欧氏空间粒子密度）。先截去可和范数的尾部，再用型核，以有限光滑向量列在型范数下逼近 $U$。对这样的向量列 $V$，取 $(\|V\|^2+\eta^2)^{1/2}$，$\eta>0$。沿任一单位标架方向 $D$，其导数为 $\operatorname{Re}\langle V,DV\rangle/(\|V\|^2+\eta^2)^{1/2}$，绝对值至多为 $\|DV\|$。向量列收敛且 $\eta\downarrow0$ 时，正则化范数在 $L^2$ 中趋于 $\|U\|$。在 (4) 中先取有限谱和，再取上确界，即得下半连续性。对物理实现，不变提升的密度是 $h\circ\pi$，故几乎处处 $\|U\|=\sqrt{h\circ\pi}$。下界有限时由真空截面达到，定理第 1 项的判据得证。

更确切地，固定 $\eta$，取一个几乎处处收敛的向量列子列，利用归一化因子有界以及导数强收敛，导数公式在 $L^2$ 中传到 $U$。再由支配收敛令 $\eta\downarrow0$，在 $\|U\|$ 为正处得到以它为分母的公式，在其余处导数为零。由实内积的柯西不等式及各系数的正性，取等当且仅当在每个标架方向上，$DU$ 在 $U\ne0$ 处是 $U$ 的实数倍，且在 $\{U=0\}$ 上为零，均按几乎处处理解。由 (4) 的零特征空间，动能为零恰好表示态支撑在常截面上，对物理态即支撑在纤维中不变向量给出的常截面上。它们的概率律为 $\bar m$，而 $\bar m$ 确可零代价实现。

<a id="ou-apph-native-gauss-records"></a>

**3. 两种原生记录**

<a id="ou-apph-native-gauss-flow"></a>

**3.1. 地址、流与一次抽取的标记**

采用 Hamilton 四元数，$q\cdot r=\operatorname{Re}(q\bar r)$，在 $Q=S^3\cap\mathbb Q^4$ 中保留符号。把 $\mathcal B=\{\pm1\}^3$ 视为在 $i,j,k$ 基下的纯虚四元数。每个源点都有 64 个有序槽 $a'=(\alpha,b)\in\mathcal B^2$，即便后继相同也分别计数。H.7.1 的主平方根与半步为

$$
v_b=(3+b)/\sqrt{12},\quad v_b^2=(1+b)/2,\quad
M_{a'}q=v_\alpha q\bar v_b,\quad
s_{a'}(q)=q\cdot M_{a'}q=\frac{9+\alpha\cdot(qb\bar q)}{12}.
$$

事实上 $b^2=-3$，根是实部为正的单位四元数，两个分母之积为 12。逆地址为 $(-\alpha,-b)$。点积在 $-3$ 与 $3$ 之间，故逐步执行的严格条件 $0<s<1$ 恰好删去 $\alpha q=qb$ 的槽，每个 $b$ 至多删去一个 $\alpha$。$1/2$ 与 $2/3$ 都合法。合并后的步不再加条件。非法槽直接赋零质量，不求其权值。

设最小公分母为 $d$，用素数赋值定义 $n=\nu_3(d)$ 以及 $d_0=d/(2^{\nu_2(d)}3^n)$。在 Hurwitz 单位（八个带符号坐标单位和十六个各坐标为 $\pm1/2$ 的单位）的双侧作用下，可达的最小分母为 $h_q=d_0 3^n$。在合法槽上置

$$
\begin{aligned}
Z_0&=\sum_{q\in Q}h_q^{-6},\qquad \mu(q)=h_q^{-6}/Z_0,\qquad
c_q=\frac{d_0^{-6}}{(400/3)Z_0},\\
e(s)&=\max(0,-\nu_3(s)),\qquad
F(s)=
\begin{cases}
27^{-e(s)}&e(s)\ge1,\\
74/9&e(s)=0,\ s\ne1/2,\\
148/9&s=1/2 ,
\end{cases}\\
L(q,a')&=c_qF(s_{a'}(q)).
\end{aligned} \tag{6}
$$

本文附录 A 验证 (6) 用到的高度和计数。计分子向量并利用两个 24 阶群的共同符号核可知，高度 $h$ 上至多有 $288(2h+1)^4$ 个点，故 $0<Z_0<\infty$。合法槽上 $F$ 的和为 $(400/3)3^{-6n}$，行和因而为 $\mu(q)$。半步与逆半步的矩阵元均在 $\mathbb Z[1/6]$ 中，故边两端的 $d_0$ 相同。等距性使反向操作保持 $s$，于是逐槽保持 $L$。按合法重叠的实际取值 $s\in I$ 分组，得到可数集上的严格正概率律 $r_s=\sum_{q,a':s_{a'}(q)=s}L(q,a')$。

第 3 章第 3.1 节的经典 RH 定理 [@thm-ou-ch03-imported-rh] 在这里只用于把非平凡零点写成 $1/2+i\gamma_\ell$。由 Dirichlet 级数的实系数和解析延拓，共轭保持零点重数。在 $\operatorname{Re}s>0$ 且 $s\ne1$ 时，恒等式

$$
(1-2^{1-s})\zeta(s)=\sum_{j\ge1}\big((2j-1)^{-s}-(2j)^{-s}\big)
$$

可从 $\operatorname{Re}s>1$ 延拓而来，因为每对之差为 $\int_{2j-1}^{2j}s x^{-s-1}dx$，在紧子集上有可和上界。在 $1/2$ 处每项为正且 $1-\sqrt2\ne0$。另由 Brent、Platt 与 Trudgian 第 2 节式 (4)–(6)，正纵坐标按重数且端点取半权的计数为 $T(\log(T/(2\pi))-1)/(2\pi)+7/8+O(\log T)$。用 $T\pm1$ 处的计数夹住端点取全权的计数，由主项导数可知误差阶不变，见原书附录 C 式 (9)–(10)。因此出现项有可数无穷多个，纵坐标绝对值无界，每一项都有限且非零。无须假设零点单纯或纵坐标有任何有限矩。

用 $\ell\in\mathcal O$ 分别标记正负号及每个重数槽。取第 1 节的 $p,\kappa$，使用原书《原生半步流的唯一缩放与共同权重》中的共同缩放，

$$
\begin{aligned}
T_{s\ell}&=A_s B_\ell s^{z_\ell},\quad
\sum_\ell T_{s\ell}=r_s,\quad \sum_s T_{s\ell}=p_\ell,\qquad
w(s)=F(s)A_s/r_s,\\
D_z(q)&=\sum_{a'\ {\rm legal}}w(s_{a'}(q))s_{a'}(q)^z,\qquad
K_z(q,a')=w(s)s^z/D_z(q),\\
E(q,a',\ell)&=L(q,a')T_{s\ell}/r_s=c_q B_\ell w(s)s^{z_\ell},\\
\Pi(q,\ell)&=\sum_{a'} E(q,a',\ell)=c_q B_\ell D_{z_\ell}(q).
\end{aligned} \tag{7}
$$

合法项中 $s=s_{a'}(q)$。两个边际都是严格正概率，矩阵各项 $s^{z_\ell}$ 都有限且严格为正。本文附录 A 证明这里所需的精确缩放及穷尽极限。固定一个出现项使 $B_{\ell_0}=1$。只用到 $w$ 在 $I$ 上的正比例类，在 $I$ 外取一可作 Borel 延拓。每个有限 $z\ge0$ 的行分母都是有限正和。相同倾斜参数的出现项有共同的 $B_\ell/p_\ell=1/\sum_s A_s s^{z_\ell}$，故条件历史律相同，各自质量仍保留。

对出现项求和，$E$ 还原 $L$；按 $s$ 分组，用 Tonelli 定理得到各列质量 $p_\ell$。固定标记的反向操作保持 $E$，故源点和终点各自与标记的联合律都是 $\Pi$。持续制备先按 $p$ 抽取 $\ell$，再按 $\Pi(\cdot,\ell)/p_\ell$ 抽取 $q_0$，此后保留 $\ell$。诊断制备从 $\mu$ 出发，在**每一个源点**使用

$$
\pi_q(\ell)=\Pi(q,\ell)/\mu(q),\qquad
\bar K(q,a')=\sum_\ell\pi_q(\ell)K_{z_\ell}(q,a')=L(q,a')/\mu(q).
$$

事实上由 (7) 得 $E(q,a',\ell)=\Pi(q,\ell)K_{z_\ell}(q,a')$。诊断制备使用的正是原权重 $F$ 的零倾斜行。两种制备的带符号、分地址单步律相同。每步从无条件先验重抽标记通常会改变这个律。

<a id="ou-apph-native-gauss-fields"></a>

**3.2. 全部场来自同一段历史**

写 $a_j=(\alpha_j,b_j)$，$q_{j+1}=M_{a_j}q_j$。给每个逐步合法的记录 $d'$ 赋质量

$$
\begin{aligned}
m_+(d')&=\Pi(q_0,\ell)\prod_{j=0}^{21}K_{z_\ell}(q_j,a_j),\qquad d'=(\ell,q_0,a_0,\ldots,a_{21}),\\
m_0(d')&=\mu(q_0)\prod_{j=0}^{21}\bar K(q_j,a_j),\qquad d'=(q_0,a_0,\ldots,a_{21}).
\end{aligned} \tag{8}
$$

一般长度的柱集公式由行归一化在末端相容，由平稳性在首端相容。按可数坐标空间的延拓定理即得双边平稳律，也可从抽定的中间状态独立地运行正向行与反向行，持续制备的两侧共用所抽的标记。特别地，(8) 的和为一。对有限集 $D\subset Q$、$J\subset\mathcal O$，略去初态在 $D$ 外或标记在 $J$ 外的记录，所失质量至多为 $\mu(D^c)+p(J^c)$，诊断制备去掉第二项。若限制全部 23 个状态，由平稳性得上界 $23\mu(D^c)+p(J^c)$。这些都是针对**原概率律**的尾部估计。

定义

$$
H(a_0'+a_1'i+a_2'j+a_3'k)=
\begin{pmatrix}a_0'+ia_1'&a_2'+ia_3'\\-a_2'+ia_3'&a_0'-ia_1'\end{pmatrix},
\qquad \chi(q)=H(q)e_2 .
$$

基矩阵满足四元数关系，$H(\bar q)=H(q)^\dagger$，且 $\operatorname{Re}\chi(q)^\dagger\chi(r)=q\cdot r$。分别用 $l_{ji},r_{ji}$ 表示 $i\le k<j$ 上的 $v_{\alpha_k},v_{b_k}$ 的乘积，后发生的因子放在左侧。空段用单位元，逆向用逆元。依次代入得 $q_j=l_{ji}q_i\bar r_{ji}$。省略恒为零的末坐标，格点依次为

$$
(x_0,\ldots,x_5)=((0,0),(1,0),(2,0),(2,1),(1,1),(0,1)).
$$

取 $q(x_j)=q_{2j}$，$\xi_{x_j}=\chi(q_{2j})$，$\phi_{x_j}=\rho\xi_{x_j}$。每个带符号端点匹配的段沿行进方向给出输运 $(I_3,H(l_{ji}))$。按存储方向的需要取逆。H.7.2 规定的各段如下。

* 对 $x_j\to x_{j+1}$，在 $0\le j\le4$ 时用 $[2j,2j+2)$。
* 对 $x_5\to x_0$，若 $q_{16}=q_0$ 则用 $[10,16)$，否则反向使用 $[0,10)$。
* 对 $x_4\to x_1$，若 $q_{16}=q_8$ 且 $q_{22}=q_2$ **同时成立**则用 $[16,22)$，否则反向使用 $[2,8)$。

每个检验只决定自己那条边，不丢弃任何记录，两个结果可以相关。记所得构型为 $\Psi(d')$。对记录集 $D'$ 和 Borel 构型集 $B$，联合质量为 $\sum_{d'\in D'}m_i(d')\mathbf1_B(\Psi(d'))$。把 $\Psi$ 换为 $\pi\Psi$ 得记录与轨道的联合律，再取全部记录便得 $\nu_i$。可数性保证可测。所有重合项都要相加，包括取轨道后才出现的重合。标架变换按第 2 节作用于制备好的场，新标架无须有理。

<a id="ou-apph-native-gauss-orbits"></a>

**3.3. 有限多个轨道与精确实现的障碍**

取 $k_x=(I_3,H(\overline{q(x)}))$。所有单位列向量变为 $e_2$，从 $y$ 到 $x$ 的链路变为 $(I_3,H(r_{xy}))$，因为所选段满足 $\overline{q(x)}l_{xy}q(y)=r_{xy}$。这也说明第一条边上 $X=\operatorname{Re}r_{xy}$。每个右乘积都来自由 22 个右地址和两个检验结果决定的有限列表。因此至多出现 $4\cdot8^{22}$ 个不同轨道。每个带指定符号初态的合法词在两种律下都有正质量。故二者的轨道支集都是同一个有限集 $S$。即使标记和分母无界，这一约化仍然精确。

具体说，两个这样的代表元之间的弱标架变换必须为 $\operatorname{diag}(\zeta_x,1)$，$|\zeta_x|=1$。颜色链路为单位元，格盒连通，故颜色变换为共同的 $V$，从而处处 $\zeta_x=(\det V)^{-1}=\zeta$。每个 $\zeta$ 均能如此提升，所以两个列表等价当且仅当它们相差同一个 $\operatorname{diag}(\zeta,1)$ 的同时共轭。若所有弱矩阵都对角，则稳定子为上述共同的 $U(3)$；否则任一非零非对角元都强制 $\zeta=1$，稳定子为其 $SU(3)$ 子群。轨道权重无须除以稳定子的体积。

任选一个定向方格 $p$，置 $Z_p=\det W(U_p)$，后行的输运乘在左边。这个连续不变量在 $S$ 上恒为一。在 $m$ 下，给定其余链路时它服从单位圆上的 Haar 概率律。事实上由覆盖可知 $\det W:G\to U(1)$ 为满特征标，而一条方格边只出现一次，指数为 $1$ 或 $-1$。特别地，**每个**轨道的 $m$ 测度都是零。事件 $\{Z_p=1\}$ 给出零乘法算子，原生概率却为一。甚至连续非负函数 $1-\operatorname{Re}Z_p$ 在每个正规态下的积分都严格为正，原生均值却为零。这样就避开了在零测集上求 $L^\infty$ 等价类的值所带来的歧义。原生泛函定义在逐点读数上，不能降到该等价类上。

还有一个独立事实。在 $m$ 下给定其余坐标后，$X$ 是 $S^3$ 上均匀点的一个实分量。$|X|\le1$ 时等值集为二维球面或单点，范围外为空，都是零测集。特别地，每个正规态都给 $X=\pm1$ 零概率。由差与和的模平方公式，这两个等号分别对应输运后单位列向量相同和相反。以上证明了相对于两种原生律的奇异性，全变差距离（按事件取上确界）为一。场重合、倾斜参数相同或特殊先验都不构成例外。

<a id="ou-apph-native-gauss-localization"></a>

**4. 全构型空间中的归一化局部化**

仅为构造坐标，把 $\mathcal C$ 看成第 2 节的紧群 $G^7\times SU(2)^6$。其双不变乘积度量的维数为 $N_c=7(9+4-1)+6\cdot3=102$。在中心 $b\in\mathcal C$ 处取乘积李代数中的 $|v|<1$，写 $a=b\exp v$。每个链路生成元的算子范数至多为其长度除以 $\sqrt2$，每个圆球生成元的算子范数等于其长度。所以矩阵主对数能还原所有分量。路径 $b\exp(tv)$ 在 $0\le t\le1$ 上长为 $|v|$。

用左平移识别切空间时，$\exp$ 的微分是 $J_v=\int_0^1 e^{-t\,{\rm ad}v}dt$。这是对幂级数求导并汇集各位置插入的变分所得，等价于对 $e^{(1-t)v}(\delta v)e^{tv}$ 积分后左移回单位元。不变性使 $\operatorname{ad}v$ 斜自伴。把每个斜厄米块对角化可知，交换子的频率为特征角之差，由算子范数界其绝对值至多为 $2|v|$。限制到乘积李代数上仍有同一上界。频率 $\theta$ 处的奇异值为 $\sin(\theta/2)/(\theta/2)$，零频处取一。由正弦在 $[0,1]$ 上的凹性，这个值在 $[\sin 1,1]$ 内。因此得到坐标图及体积公式

$$
dm(b\exp v)=C_0\,|\det J_v|\,dv,\qquad
(\sin 1)^{N_c}\le|\det J_v|\le1. \tag{9}
$$

归一化体积即 Haar 概率测度，故 $C_0$ 是度量总体积的倒数。同一论证对介于 1 和 $\pi$ 之间的半径仍给出可逆微分和单射，所以坐标图可延伸到略大的球。$J_v$ 和其伴随都固定 $v$，故径向函数的梯度范数就是欧氏径向梯度范数。

对 $0<r\le1$ 取实函数 $u_{b,r}(b\exp v)=(1-|v|^2/r^2)_+^3$，图外取零，置 $g_{b,r}=u_{b,r}/\|u_{b,r}\|_{L^2(m)}$。边缘处一、二阶导数消失，故延拓为 $C^2$ 函数。它在中心附近为正，归一化前的范数平方至少为 $C_0(\sin 1)^{N_c}(3/4)^6\operatorname{vol}_{\rm Eucl}(B_{r/2})$。球内的梯度范数至多为 $6/r$，球外为零。例如在稍大的图内光滑化一元截断函数使其按 $C^1$ 收敛，即见这些函数属于型域。

为得到更紧的比值界，置 $s=N_c/2=51$、$z=|v|^2/r^2$，并以 $J(z)$ 表示 $|\det J_{r\sqrt z\,\omega}|$ 在单位方向 $\omega$ 上的球面平均。每个频率随 $\sqrt z$ 成比例变化，求导可知 $\sin x/x$ 在 $[0,1]$ 上递减，故 $J(z)$ 单调不增。在极坐标下，局部化函数的平方给出与 $z^{s-1}(1-z)^6J(z)\,dz$ 成比例的权重。球内梯度范数平方与函数平方之比为 $36z/(r^2(1-z)^2)$。加入 $J$ 只会减小或保持递增函数 $z/(1-z)^2$ 的均值。事实上，在未乘 $J$ 的归一化贝塔密度下，取两个独立样本，把两个函数的差相乘后取期望再除以二，就是非正的协方差。由于在一端点剩余的幂至少为四，各积分均收敛。不含 $J$ 时的均值为 $\mathrm B(s+1,5)/\mathrm B(s,7)=s(s+6)/30$，这里对正整数用分部积分得贝塔积分 $\mathrm B(a,b)=\int_0^1 z^{a-1}(1-z)^{b-1}dz=(a-1)!(b-1)!/(a+b-1)!$。因此置 $a_{\max}=\max(\{a_e\}\cup\{b_x\})$，得到

$$
\mathfrak k(g_{b,r})\le C_{\rm loc}/r^2,\qquad
C_{\rm loc}=\frac65\cdot51\cdot57\,a_{\max}. \tag{10}
$$

式 (10) 中的比较是严格的。球面分量非零的方向在相应 $SU(2)$ 因子上有非零交换子频率，因此在正测度的方向集上至少有一个奇异值严格递减。故 $J$ 严格递减，协方差为负。这个界只用到环境度量，无须轨道体积下界。局部化函数随每个规范等距变换一起输运。在链路上，左右平移使坐标 $v_e$ 经伴随作用旋转。在球面上，由无迹二阶矩阵指数公式，从列向量 $\xi$ 以初速 $v'$ 出发的指数曲线是 $\cos(t|v'|)\xi+\sin(t|v'|)v'/|v'|$，初速为零时取常值。弱酉矩阵把它变为由变换后的数据给出的同一公式。这些变换保持径向截断与归一化。

给定记录 $d'$，令 $b=\Psi(d')$，先按概率 Haar 测度选标架 $k$，再按相对于 $m$ 的密度 $g_{kb,r}^2$ 抽取 $a$。这就给出了经典联合耦合。设

$$
\begin{aligned}
H_{i,r}(a)&=\sum_{d'}m_i(d')\int_{\mathcal G}g_{k\Psi(d'),r}(a)^2\,dk,\\
\psi_{i,r}(a)&=\sqrt{H_{i,r}(a)}\,\Omega,\qquad
\sigma_{i,r}=|\psi_{i,r}\rangle\langle\psi_{i,r}|.
\end{aligned} \tag{11}
$$

平移后局部化函数的联合连续性保证所有被积函数可测。由协变性与 Haar 平移不变性，密度不变，由 Tonelli 定理其积分为一。改变参考标架不改变结果。因此 $\psi_{i,r}$ 是 $P\mathcal H$ 中的单位向量，所构造的态为正、迹为一且确实支撑在高斯空间。无须投影狄拉克点质量或对振幅的轨道积分作归一化。

固定 $r$ 后，由紧性和正的范数下界，局部化函数及其一阶导数对中心一致有界。可在概率积分下对 $H_{i,r}$ 求导。记记录与标架平均为 $\mathbb E$，归一化后的函数为 $g$，则对标架方向 $D$ 有

$$
|D\sqrt{H_{i,r}+\eta^2}|^2
=\frac{|\mathbb E(gDg)|^2}{\mathbb E g^2+\eta^2}
\le\mathbb E|Dg|^2 .
$$

按 (4) 的系数求和再积分，令 $\eta\downarrow0$ 并在 $L^2$ 中用第 2.2 节的下半连续性，便得到该态的动能界 (10)。对每条记录的条件密度单独开平方，也给出满足同一个界的物理纯态。这些态的凸组合是实现同一正则化构型律的另一种物理制备。由 (5)，其迹范数尾项恰等于所略质量，略去的动能至多等于该质量乘 $C_{\rm loc}/r^2$。对纯态构造，若略去质量 $\delta'$ 而不重新归一化，则密度的 $L^1$ 变化为 $\delta'$，平方根的 $L^2$ 变化至多为 $\sqrt{\delta'}$。这些估计使用 (8)，不需标记矩。记录作为经典标签留在耦合中，不增加量子寄存器。

位移 $d(a,kb)$ 几乎处处至多为 $|v|<r$。所以提升律弱收敛到不变提升，商空间上有 $W_1<r$，且误差至多为 $\omega_f(r)=\sup_{d_Y(y,y')\le r}|f(y)-f(y')|$。特别地，Lipschitz 读数的误差至多为其 Lipschitz 常数乘 $r$。记录与场的联合读数若有共同的连续模则同一界成立。若读数族一致有界且对每条记录在相应轨道处连续，也可由支配收敛得到极限。对非不变读数，这里不保证收敛到原来在指定标架中的代表元律。

进一步，设 $\delta_S$ 为 $S$ 中不同点的最小距离，单点集时约定为无穷。若 $2r\le\delta_S$，各开 $r$ 球两两不交，等号时仍然如此。每个球的质量恰为对应的原生点质量。因此取最近轨道可以在正宽度下还原整个离散律。此时两种正则化轨道律**彼此之间**的全变差距离也恰好等于原来两种律之间的距离。给定轨道后，二者使用相同的核，平均不会增大距离，最近轨道还原则给出反向不等式。每一种与自身奇异目标之间的距离仍为一。

<a id="ou-apph-native-gauss-cost"></a>

**5. 一个原生方格强制的动能代价**

在 $p$ 的每条边 $e$ 上令 $D_e$ 生成左乘 $\exp(itY_6/\sqrt{60})$。由于 $Z_p$ 中特征标或其逆只出现一次，对整数 $n\ge1$ 有 $D_e Z_p^n=\pm inc Z_p^n$，其中 $c=6/\sqrt{60}$。特征标在颜色和弱部分的两个特殊酉群因子上都为常数。因此其在乘积空间中的梯度范数由四条独立的边给出，为 $2c$。沿路径积分并对标架取最小值得 $|Z_p(y)-Z_p(y')|\le2c\,d_Y(y,y')$。对任一态记 $D_\sigma=\int|1-Z_p|\,d\nu_\sigma$。由第 3.3 节它为正，与任一原生律耦合可知它至多为 $2cw$。分解 $1-Z_p^n$ 得 $|\int Z_p^n\,d\nu_\sigma|\ge(1-nD_\sigma)_+$。

对光滑向量 $f$，以 $Z_p^n$ 作测试函数，关于 Haar 测度分部积分得到

$$
nc\left|\int Z_p^n\|f\|^2dm\right|
=\left|\int Z_p^n\,2\operatorname{Re}\langle f,D_e f\rangle dm\right|
\le2\|f\|_2\|D_e f\|_2 .
$$

由乘子的有界性、$H^1$ 逼近和柯西不等式，此式延伸到型域。动能有限时用 (5)，按 $s_j$ 求和，再用柯西不等式，得 $nc|\int Z_p^n d\nu_\sigma|\le2(\sum_j s_j\|D_e\psi_j\|_2^2)^{1/2}$。把平方后的界按四条边的动能系数相加得

$$
\mathcal E(\sigma)\ge
\frac{c^2 n^2}4\left(\sum_{e\in p}a_e\right)(1-nD_\sigma)_+^2 . \tag{12}
$$

动能无穷时不等式自动成立。误差估计达到一时，正部给出零。若 $0<D_\sigma\le1/2$，取 $n=\lfloor1/(2D_\sigma)\rfloor$。因 $x\ge1$ 时 $\lfloor x\rfloor\ge x/2$，故 $v=nD_\sigma\in[1/4,1/2]$。在这个区间上 $v(1-v)$ 递增，故至少为 $3/16$。代入 $c^2=3/5$，式 (12) 中乘在四条边的系数和前的因子满足

$$
\frac{c^2 n^2}{4}(1-nD_\sigma)^2
=\frac{c^2[v(1-v)]^2}{4D_\sigma^2}
\ge\frac{27}{5120D_\sigma^2}>\frac{1}{256D_\sigma^2}.
$$

当 $0<w\le1/(4c)$ 时，$D_\sigma\le2cw\le1/2$，故 $1/(256D_\sigma^2)\ge1/(1024c^2w^2)>1/(1024w^2)$。这就给出 (2)，包括其上端点。只要这一个连续观测量趋于原生值，动能就必然发散。特别地，任意弱逼近都有这个后果。结合 (10)，在正且有限的系数固定时，便得 $W_1$ 精度所需代价的相同上下界量级。

当 $nD_\sigma<1$ 时，(12) 的界为严格不等式。事实上，除非 $Z_p^n=\pm1$，否则 $\operatorname{Re}(1-Z_p^n)<|1-Z_p^n|$。由特征标分布的绝对连续性，例外事件为零测集。又有 $|1-Z_p^n|\le n|1-Z_p|$。故第 $n$ 阶矩的实部严格大于 $1-nD_\sigma$。这也证明了 (2) 中的不等式严格。当 $nD_\sigma\ge1$ 时，(12) 取等恰好表示动能为零，其刻画见第 2.2 节。

这里也可以直接证明弱收敛到任一有限目标蕴含 $W_1\to0$。以各目标点为中心取任意小的互不相交的球，球面上无目标质量。用连续函数从上下两侧截逼可知，各球的质量收敛，外部质量趋于零。对每个球，把球质量与目标点质量中较小者耦合到球心，再对趋于零的剩余质量作耦合，单位质量代价至多为直径。反过来，在距离 $\eta>0$ 处分开估计任一耦合，再取下确界，连续读数的误差至多为 $\omega_f(\eta)+2\|f\|_\infty W_1/\eta$。由第 3.3 节和 (5)，不可能逐集收敛到原生律，逼近序列也不可能按迹范数收敛到正规态。

最后对任意 $r>0$，在 $W_1\le r$ 的约束下极小化动能。由 (11) 存在有限代价的可行解。按第 2.2 节把极小化序列换成不变标量平方根乘 $\Omega$。每项范数为一，型值一致有界。由第 2.1 节的特征值公式及有限重数，任一给定能量截断以下都只有有限个基向量。截断 $L$ 以上的范数平方至多为共同型值上界除以 $L$。故在有限部分上对角抽取可得 $L^2$ 强收敛子列。极限仍是不变单位向量，代价下半连续。由柯西不等式，模平方按 $L^1$ 收敛，所以轨道律按全变差收敛。与目标律的耦合代价变化至多为直径乘该全变差距离。事实上，对任一耦合，用两个第一边际的共同部分相对于原第一边际的密度保留对应质量，若剩余质量为正，则将剩余边际归一化后独立耦合并乘回该质量。交换两个第一边际可得反向界。因此约束封闭，极小值可取到。由第 2.2 节，它为零当且仅当 $r\ge W_1(\bar m,\nu_i)$。在 $r=0$ 处没有正规的可行态。

<a id="ou-apph-native-gauss-response"></a>

**6. 哪个物质响应能区分两种记录**

<a id="ou-apph-native-gauss-contrast"></a>

**6.1. 两个目标概率**

在 $q_1=q$ 处给定 $\ell$，反向入射地址和出射地址是从同一行 $K_{z_\ell}(q,\cdot)$ 独立抽取的。事实上，二者取 $a',a''$ 并同时给定 $q,\ell$ 的联合质量为 $E(M_{a'}q,(a')^{-1},\ell)K_{z_\ell}(q,a'')=\Pi(q,\ell)K_{z_\ell}(q,a')K_{z_\ell}(q,a'')$。把 $E,\Pi,K$ 换成 $L,\mu,\bar K$ 就得到诊断制备的结论。定义 $f_z(q,b)=\sum_\alpha K_z(q,(\alpha,b))$ 和 $\bar f(q,b)=\sum_\ell\pi_q(\ell) f_{z_\ell}(q,b)$。每个分量都为正。给定状态时同时反转两个三元组保持重叠和合法性，故这两个概率向量关于 $b$ 为偶函数。令 $B=-b_0$、$B'=b_1$，由两步公式得

$$
X=\operatorname{Re}(v_{b_1}v_{b_0})=(9+B\cdot B')/12
=1-d_{\rm Ham}(B,B')/6 .
$$

这里 $d_{\rm Ham}$ 计不同坐标的个数。四个取值都出现。匹配无须状态返回，也无须附加左地址检验。把 $B'$ 取反保持条件律并使 $X$ 关于 $3/4$ 反射。因此两个均值都是 $3/4$，按从小到大 $1/2,2/3,5/6,1$ 排列的质量为 $(A_i,1/2-A_i,1/2-A_i,A_i)$，且

$$
\begin{aligned}
A_+&=\sum_q\mu(q)\sum_\ell\pi_q(\ell)\sum_b f_{z_\ell}(q,b)^2,\qquad
A_0=\sum_q\mu(q)\sum_b\bar f(q,b)^2,\\
\Delta&=\sum_q\mu(q)\sum_b\operatorname{Var}_{\pi_q} f_{z_\ell}(q,b).
\end{aligned} \tag{13}
$$

各概率和均由一控制，绝对收敛。这就是 H.7.3 的方差恒等式。$\Delta=0$ 当且仅当每个正质量行上的向量在后验支集内恒定。若支集内的倾斜参数无界，这又等价于所有 $b$ 的合法重叠直方图相同。事实上，设恒定分量为 $h_b>0$，$n_b(s)$ 是给定 $b$ 时重叠为 $s$ 的合法左三元组数，则 $\sum_s(n_b(s)-h_b\sum_{b'}n_{b'}(s))w(s)s^{z_\ell}=0$。在这一有限行中，除以最大底数的 $z_\ell$ 次幂，沿子列让参数趋于无穷。删去此项后重复，得每个底数处的比例关系。左侧取反把固定槽与 $1/2$ 槽一一配对。若有一处出现，则每个 $b$ 都各有一个这样的槽。故各总数同为七或同为八，$h_b=1/8$。反过来，直方图相同即得均匀分量，例如在 $q=1$ 处，$5/6,2/3,1/2$ 的计数分别为 $3,3,1$。

为证严格性，取 $q_*=(2+i+2j)/3$。写 $u=i+2j$，则 $g_b=9q_*b\bar q_*=-b+2(u\cdot b)u+4u\times b$。在 $+++,\ ++-,\ +-+,\ +--$ 处各向量为 $(13,7,-5),(-3,15,-3),(5,-7,-13),(-11,1,-11)$，相反三元组给出其负。因此 $s=(81+\alpha\cdot g_b)/108$ 总合法，总体最大值为 $106/108$，而 $++-$ 处的最大值只有 $102/108$。后一个分量在每个有限倾斜参数下都为正，但在共同权重 $w$ 下有固定有限常数乘 $(102/106)^z$ 的上界，故趋于零。任取出现项 $\ell$，可选一个有限的更高出现项 $v$ 使该分量小于原值的一半。写 $f_j=f_{z_j}(q_*,++-)$，由方差的独立副本公式保留两种顺序，得

$$
\Delta\ge\mu(q_*)\pi_{q_*}(\ell)\pi_{q_*}(v)(f_\ell-f_v)^2>0 .
$$

没有抽取无穷倾斜参数。四个质量差为 $(\Delta,-\Delta,-\Delta,\Delta)$。若只有一个有效倾斜参数 $z_0$（包括零增益），由唯一性得 $T_{s\ell}=r_sp_\ell$、$w\propto F(s)s^{-z_0}$，无标记历史律相同。支集受限时仍有方差判据，只有在无界条件成立时才能使用上述无界论证。把到后验均值的平方距离与到 $f_{z_{\ell_0}}$ 的平方距离比较，因两个概率向量的距离平方至多为二，得到 $\Delta\le2\sum_q\mu(q)(1-\pi_q(\ell_0))=2(1-p_{\ell_0})$。全支集先验可以任意接近点质量。固定先验时，附录 A 还给出 $\kappa\downarrow0$ 时 $\Delta\to0$。因此不存在一致正的超额下界。

<a id="ou-apph-native-gauss-multiplier"></a>

**6.2. 标量乘法观测量**

在固定构型上使用 H.6.1–4 的单代墙模型。先按字典序排格点，再按 $Q_{\rm quark},u^c,d^c,L_{\rm lep},e^c,\nu^c$ 排槽，维数为 $(6,3,3,2,1,1)$，荷为 $6Y=(1,-4,2,-3,6,0)$，最后排自旋 $0,1$。取颜色和弱基 $e_i,f_a$。从左粒子与共轭右粒子出发的带符号酉映射 $P_s$ 把夸克 $f_a\otimes e_i$ 送至 $e_i\wedge f_a$，把反上型夸克 $i$ 按循环次序送至 $e_j\wedge e_k$，把反下型夸克 $i$ 送至 $e_i^*$，把轻子 $v$ 送至弱对偶基中的 $\epsilon_2 v$，最后两槽送至 $f_1\wedge f_2,1$。在 $R_{16}$ 中使用有序外积基。置

$$
\begin{aligned}
H_\phi&=(\epsilon_2\bar\phi,\phi),\\
X_D(\phi)&=H_\phi\operatorname{diag}(y_\nu,y_e)
\oplus(H_\phi\operatorname{diag}(y_u,y_d)\otimes I_3),\\
D(\phi,\mu_{\rm M})&=\left[P_s
\begin{pmatrix}0&X_D(\phi)\\X_D(\phi)^T&\bar\mu_{\rm M}\Pi_\nu\end{pmatrix}
P_s^T\right]\otimes\epsilon_2 .
\end{aligned}
$$

$\Pi_\nu$ 选取第一个右坐标。对称矩阵与交替自旋张量的张量积给出斜对称矩阵。H.6.1–2 给出 $D(W(k)\phi,\mu_{\rm M})=L_{32}(k)D(\phi,\mu_{\rm M})L_{32}(k)^T$。事实上在覆盖群作用下 $H_\phi$ 变为 $A_2 H_\phi\operatorname{diag}(z^{-3},z^3)$，两个颜色作用抵消，带符号基借助颜色体积形式和 $\epsilon_2 A_2=\bar A_2\epsilon_2$ 交织相应表示。惰性槽不变。取 $\langle D,E\rangle_2=\operatorname{tr}(D^\dagger E)/2=\sum_{i<j}\bar D_{ij}E_{ij}$，自旋迹抵消二分之一，两个非对角块贡献相同，惰性项与它们正交。由此及实极化得

$$
\|D(\phi,\mu_{\rm M})\|_2^2=2m_1\|\phi\|^2+|\mu_{\rm M}|^2,\qquad
\operatorname{Re}\langle D(\phi,0),D(\psi,0)\rangle_2
=2m_1\operatorname{Re}(\phi^\dagger\psi).
$$

在 $\mathcal F$ 上令 $c^\dagger$ 为外乘产生算子，$c$ 为其伴随，完整指标下有 $\{c_i,c_j^\dagger\}=\delta_{ij}$、$\{c_i,c_j\}=0$。对长为 $2p$ 的二进制串 $s$，记 $|s|$ 为其中一的个数，$j$ 为前半段中一的个数。置

$$
\begin{aligned}
T_p(s)&=\mathbf1_{|s|=p}K_p^*(-1)^j j!(p-j)!,\quad K_6^*=36,\quad K_2^*=1,\\
w_{16}(s)&=T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16}),\\
A_x^{\rm wall}&=\sum_{s\in\{0,1\}^{16}}w_{16}(s)\prod_{i=1}^{16}c^\dagger_{xi,s_i},\\
B_x^\dagger&=\sum_{i<j}D(\phi_x,\mu_{\rm M})_{ij}c^\dagger_{xi}c^\dagger_{xj},
\qquad B_x=(B_x^\dagger)^\dagger,\\
V_x&=-g(A_x^{\rm wall}+(A_x^{\rm wall})^\dagger)+B_x^\dagger+B_x,\\
h_{xy}&=c_x^\dagger L_{32}(U_{xy})c_y+c_y^\dagger L_{32}(U_{xy})^\dagger c_x,\qquad
\mathcal H_m=\sum_x V_x+t\sum_e h_e .
\end{aligned}
$$

乘积按槽号递增，配对指标包括自旋。在两个标记点把 $\phi_x,\phi_y$ 换成 $p_x\phi_x,p_y\phi_y$，其中实振幅独立，$\mu_{\rm M}$ 和其余数据保持不变。这样探测的是原构型的函数，无须增加径向自由度。取 $\tau=2^{-192}\operatorname{Tr}_{\mathcal F}$，各切片背景相同，时间链路为单位元，普通循环闭合，源为零，无插入。令 $\delta=\beta/M$，取

$$
\mathcal D=\left(\prod_e^{\rm ordered}e^{-\delta t h_e/2}\right)\prod_x e^{-\delta V_x/2},
\qquad Z_M=\tau((\mathcal D^\dagger\mathcal D)^M),\qquad
Z_\infty=\tau(e^{-\beta\mathcal H_m}),\qquad F_M=\log Z_M .
$$

按坐标轴和较小端坐标的奇偶性分成六组匹配，次序任意固定，先作用的放在最右。空乘积为单位元。实参数下静态门可逆，两种迹均为正。外幂共轭给出每个门的协变性。对墙项，各物种内的自旋系数对称，故产生算子的交替性给出各物种行列式之积 $\det R_{16}=(\det D_5)^{4-1}=1$。配对矩阵的合同变换及端点输运分别处理另外两项。因此迹、对数和各响应均不变。取原点处 $\mathcal R=[p_xp_y]$ 或 $\mathcal R F=\tfrac14\sum_{u,v=\pm1}uv F(u,v)$。由有限矩阵解析性与实参数下的正性，所得函数在紧空间 $\mathcal C$ 上连续且实解析，故两种响应都是有界物理乘子。第一条边的反向存储不改变实收缩值。

<a id="ou-apph-native-gauss-remainder"></a>

**6.3. 适用于全部背景和切片数的同一界**

静态格盒为开边界二分图，两个标记点相邻，其余点的场保持不变。这些正是 H.6.6 连通响应定理的假设，正则化后取遍整个 $G$ 的链路也满足这些假设。本文附录 B 给出系数计算。零至五阶中除 $\beta^4 K_M X$ 外的响应全为零。对两种振幅操作，使用 H.7.3 的一致界

$$
\begin{aligned}
C_*={}&32\cdot7|t|+12g\sum_s|w_{16}(s)|\\
&+12\left(|\mu_{\rm M}|+\rho\sqrt{\binom{32}{2}\,2m_1}\right),\qquad
R=\log(3/2)/C_*\quad(C_*>0).
\end{aligned} \tag{14}
$$

每个 CAR 单项式的范数至多为一。在递增指标对上用柯西不等式及第 6.2 节的公式可控制 Dirac 系数和，惰性配对只出现一次。单粒子边矩阵在两端点空间上平方为单位阵且迹为零，故两个符号各有 32 个特征值。占满正模可知 $\|h_e\|=32$。把两个半层合起来或采用精确演化，每个生成元的总时间占比均为一。

先在实参数下把伴随写成逆序的厄米门乘积，再在两个次序中延拓同一组参数。振幅按复线性乘到相应的整个厄米 Dirac 配对项上，包括湮灭部分。所得迹关于 $\beta,p_x,p_y$ 是整函数。由多项式展开，在 $|p_x|,|p_y|\le1$ 上，$\beta$ 的 $j$ 次项系数范数至多为 $C_*^j/j!$。事实上 $\mathcal H_m$ 每一项都改变某个占据数，故迹的一次项消失。因此在 $|\beta|\le R$ 上可保持 $R$ 不变而改进圆盘估计，得到

$$
|Z_M-1|\le e^{|\beta|C_*}-1-|\beta|C_*
\le\tfrac12-\log(3/2),\qquad
|F_M|\le B_*<\log 2 .
$$

最后的不等式来自在原点取零的对数级数。对两个振幅在单位圆上用柯西积分，或用绝对值之和为一的四个权重，两种响应都继承此界。关于 $\beta$ 作柯西估计并从六次项起求几何级数，得

$$
\begin{aligned}
|\mathcal R F_M-\beta^4 K_M X|&\le B_*\frac{(|\beta|/R)^6}{1-|\beta|/R}
\qquad (|\beta|<R),\\
Y_{\mathcal R,M,\beta}&=\frac{\mathcal R F_M}{\beta^4 K_M},\\
|Y_{\mathcal R,M,\beta}-X|&\le e_\beta:=
\frac{B_*\beta^2}{K R^6(1-\beta/R)}
\le \frac{2B_*\beta^2}{K R^6}<\frac1{12}.
\end{aligned} \tag{15}
$$

最后两行使用 (1)。即使把 (1) 中最后一个严格不等号替换为等号，因 $B_*<\log 2$，上式直到严格小于 $1/12$ 仍成立。这个端点结论来自本文改进的估计。特别地，在 $X=1$ 时 $Y_{\mathcal R,M,\beta}>11/12$，在 $X\le5/6$ 时 $Y_{\mathcal R,M,\beta}<11/12$。这就在每条原始记录上对所有匹配次序和两种探针识别了原生事件。

<a id="ou-apph-native-gauss-width"></a>

**7. 正宽度与极限**

<a id="ou-apph-native-gauss-crossing"></a>

**7.1. 有限动能下的越阈概率**

置 $u=11/12$，$L_X=\sqrt{5/2}$，$\theta=\arccos X$。在把列向量视作实向量所得的单位球面上，$\theta$ 是 $\xi_x$ 与 $W(U_{xy})\xi_y$ 之间的圆球距离。沿路径的变化量由两端点的速度与链路速度的 $1/\sqrt2$ 倍之和的积分控制。事实上，弱块导数的算子范数至多为完整矩阵的 Hilbert–Schmidt 速度，且酉矩阵保长度。三角不等式与柯西不等式在乘积度量下给出 Lipschitz 常数 $L_X$，由不变性在 $d_Y$ 下也成立。$X=\cos\theta$ 也满足同一个界。在两个端点处都无须除以 $\sin\theta$。

用 (15) 的 $e_\beta$ 定义正数

$$
d_+=\frac{\arccos(u+e_\beta)}{L_X},\qquad
d_-=\frac{\arccos(5/6)-\arccos(u-e_\beta)}{L_X},\qquad
d_*=\min(d_+,d_-). \tag{16}
$$

对原生点 $y$ 与新点 $y'$ 的任一耦合，令 $D=d_Y(y,y')$。若 $X(y)=1$ 且 $D<d_+$，则 $X(y')>u+e_\beta$，必越阈。若 $X(y)\le5/6$ 且 $D<d_-$，则 $X(y')<u-e_\beta$，必不越阈。后一情形在 $D=d_-$ 时也不会越阈，因为检验使用严格大于。仅由界来看，$D=d_+$ 时可能恰好等于阈值，因而漏检。对于 (11)，几乎处处 $D<r$，所以**每个** $r\le d_*$ 都适用，含等号。因余弦是 1-Lipschitz 函数，两个角度差都至少为 $1/12-e_\beta$，即得 (3)。甚至可以在 (1) 及上述等号扩展的全范围统一取 $r=(1-B_*/\log 2)/(12 L_X)$。这里给出的是充分的几何容许范围，不主张最优。

任意宽度下，记给定探针、$M,\beta$ 时的新越阈概率为 $P_i'$。设 $l_i$ 为原生匹配却漏检的联合概率，$g_i$ 为原生不匹配却越阈的联合概率。则

$$
\begin{aligned}
P_i'-A_i&=g_i-l_i,\qquad
|P_i'-A_i|\le g_i+l_i\\
&\le\Pr_i(X(y)=1,D\ge d_+)+\Pr_i(X(y)<1,D\ge d_-)\\
&\le\Pr_i(D\ge d_*)\le \min(1,\mathbb E_i D/d_*),\\
|(P_+'-P_0')-\Delta|&\le \eta_++\eta_0,\qquad
\eta_i=\min(1,W_1(\nu_i',\nu_i)/d_*),
\end{aligned} \tag{17}
$$

其中 $\nu_i'$ 为新的轨道律，最后一行分别取下确界。当 $\eta_++\eta_0<\Delta$ 时超额为正。在这个充分误差预算中取等只能推出非负。各频率分别相等的精确条件为 $g_i=l_i$，严格正超额的精确条件为 $\Delta+g_+-l_+-g_0+l_0>0$，后一个表达式等于零恰为超额消失。故 (17) 允许误差抵消，并把这种抵消与逐记录一致区分开来。

对 (11)，第 4 节的径向变量即使在超过 $d_*$ 时也给出更有用的界。对 $d\ge0$ 置

$$
T_r(d)=\frac{\displaystyle\int_{\min(1,d^2/r^2)}^1 z^{50}(1-z)^6\,dz}
{\mathrm B(51,7)} .
$$

给定任一记录和标架，有 $D\le r\sqrt z$。在贝塔密度下，递增示性函数 $\mathbf1_{\{z\ge d^2/r^2\}}$ 与 $J(z)$ 的协方差非正，证明同第 4 节的独立副本计算。故条件概率 $\Pr(D\ge d)$ 至多为 $T_r(d)$，包括 $d=r$ 时取零。因此

$$
\begin{gathered}
A_i(1-T_r(d_+))\le P_i'\le A_i+(1-A_i)T_r(d_-),\\
P_+'-P_0'\ge\Delta-A_+T_r(d_+)-(1-A_0)T_r(d_-).
\end{gathered} \tag{18}
$$

若减去的两项之和小于 $\Delta$，就能确认超额为正。对这个特定构造，若 $\Delta>0$，即使两项之和等于 $\Delta$，也能确认超额为正。事实上这时至少有一个尾概率为正，其自变量严格介于零和 $r$ 之间。由 $J$ 严格递减且分界两侧均有正贝塔质量，此时协方差严格为负。两类原生事件的概率都为正。当 $r\le d_*$ 时两个尾概率都恰为零。

固定标定后，**任一**正规态恰好落在阈值上的概率都为零。事实上 $Y_{\mathcal R,M,\beta}-u$ 在连通构型流形上实解析，且由原生记录可知它取正负两种符号。非恒零解析函数不可能在一点处所有阶导数全为零，因为在局部坐标中，这类点的集合由幂级数知为开集，由连续性知为闭集。在每个零点选一个最低正阶的非零导数。去掉其中一次微分便得到在该点为零而梯度非零的导函数。由隐函数定理，这些低一阶导函数的正则零集局部为图像，由 Fubini 定理其体积为零。可数多个坐标图、导数及图像邻域即可覆盖全部零点。结合 (5) 即得所述结论。因此对 (11) 在任意 $r$ 下有逐记录一致的充要检验。对 $S$ 中每个轨道任选一个代表 $b$，开集 $b\exp\{|v|<r\}$ 必须避开阈值**严格错误**的一侧。若相交，交集中就有正体积、局部化密度为正的开集。规范协变性保证所有标架的条件概率相同，等阈集又是零测集。固定 $\beta$ 时，对每个探针与切片数用这个判据，由可数性便得到同时几乎处处一致的充要条件。

<a id="ou-apph-native-gauss-limits"></a>

**7.2. 哪些极限可以交换**

对第 6.3 节延拓后的复参数，单个切片与 $e^{-\delta\mathcal H_m}$ 的常数项和一次项相同。从二次项起估计两个尾和，范数误差至多为 $(|\delta| C_*)^2e^{|\delta|C_*}$。因子范数至多为 $e^{|\delta|C_*}$，故逐个替换 $M$ 次并取望远镜和，迹的差至多为 $(|\beta|C_*)^2 e^{|\beta|C_*}/M$。在共同圆盘 $|Z-1|\le1/2$ 内沿线段积分 $1/Z$，可知对数为 2-Lipschitz。作任一振幅操作，令 $D_*=2(RC_*)^2 e^{RC_*}$。响应差在 $\beta=0$ 处至少有四阶零点。除以 $\beta^4$ 后用最大模原理得

$$
\begin{aligned}
|\mathcal R F_M-\mathcal R F_\infty|
&\le\frac{D_*}{M}(|\beta|/R)^4,\\
|Y_{\mathcal R,M,\beta}-Y_{\mathcal R,\infty,\beta}|
&\le\frac{D_*}{M K R^4}+\frac{2(1+e_\beta)}{M^2}.
\end{aligned} \tag{19}
$$

第二个界在 (1) 下使用了 $K_M\ge K$ 和 $|1-K/K_M|\le2/M^2$。由 (15)，归一化响应可在 $\beta=0$ 处取 $X$ 作延拓，收敛对构型、探针和切片数一致。固定标定时，在容许 $\beta$ 区间的闭包上，这些归一化函数对构型等度连续。对每个有限切片数和精确演化用紧乘积上的联合连续性，再用 (19) 一致逼近尾部。因此包括 (11) 在内的弱逼近使期望在这一族上一致收敛。事实上，由 (19) 和 $\beta$ 区间的紧性，在上确界范数下只需有限多个逼近函数。对 (11) 也可以使用第 4 节的共同连续模。沿 $r\downarrow0,\ \beta\downarrow0$，归一化均值对每个 $M$ 都趋于 $3/4$，误差至多为 $L_Xr+e_\beta$。首项均值相等不能推出完整均值相等。

对固定正宽度的 (11)，由 (19)、等阈集的零测性和有界收敛，$M\to\infty$ 时越阈概率趋于精确演化的越阈概率。$\beta\downarrow0$ 时则对 $M$ 和探针一致趋于 $\nu_{\sigma_{i,r}}\{X>u\}$，因为判别差别只会发生在 $|X-u|\le e_\beta$ 内，且极限等值集为零测集。固定一个正规态也有相同结论。在 (11) 中宽度趋于任一正值时，由连续性和宽度远离零时局部化函数的一致界，密度在 $L^1$ 中收敛。当宽度趋于零时，由 (3) 的一致正余量，对 (1) 中任意容许的正逆温度和任意切片序列，越阈概率最终都**精确**等于 $A_i$。更一般地，弱逼近下由 (17) 得频率一致收敛。这些结论指从正 $\beta$ 取的极限。在 $\beta=0$ 处，未归一化的响应和阈值都为零，严格越阈事件为空。

在独立制备下，固定检验的示性变量是具有相应均值的独立 Bernoulli 变量。每条持续历史都从先验重新抽取一次标记，并在全部 22 条指令中保留。重复 $n$ 次的经验频率方差至多为 $1/(4n)$。在 $n=j^2$ 处用切比雪夫不等式，对每个正有理容差得到可和的误差概率，故沿平方数几乎必然收敛，再由其间至多 $2j+1$ 个有界增量得到全序列收敛。经验频率差趋于均值差，特别是在 (3) 下趋于 $\Delta$。固定 $\beta$ 时可以对可数多个检验的概率一事件取交。这里没有使用保留同一标记的一条轨迹的时间平均。若在原始流逝时间上取样，H.7.4 给当前记录加权 $-\log s_{a_0}(q_0)$ 再除以其共同均值，因存在高于 $1/2$ 的重叠，均值在 $(0,\log 2)$ 内。逐点的宽度论证在这种偏置下仍成立，但不能由指令时刻的方差符号推出偏置后差值的符号。

<a id="ou-apph-native-gauss-scope"></a>

**8. 边界与物理选择**

所求概率为 $\operatorname{Tr}(\sigma M_{\mathbf1_{B_{\mathcal R,M,\beta}}})$。检验中的标量在每个背景上由与 H.6 相同的普通物质迹分别算出。这与 H.3.1 的投影转移迹及 H.8.1 的 $\log\mathbb E Z_M$ 响应均不同。先平均对数或导数也不同于先作检验。实现密度所用的真空并不替换观测量中的完整物质迹。

若一个端点场为零或全部 Yukawa 耦合为零，至少一个振幅消失。若 $t=0$，各点偶项作用在分开的占据数因子上，两种迹均分解为乘积，对数相加。即使有惰性项，混合响应在这些情形下也恒为零。$K=0$ 时严格零阈值检验无命中。$\rho=0$ 时归一化物理对齐量无定义。即使删去列向量坐标，本格盒中的链路行列式仍阻碍正规态精确实现链路律。单点格盒没有可检验的边。若在非负耦合的扩展中 $C_*=0$，则所有生成元都为零，无须除以它求半径。$g=0$ 时若 $K>0$，四阶系数仍存在，故不能据此识别十六次相互作用。用实系数缩放 Dirac 配对，使四阶系数乘其平方，相应范数项乘其绝对值。实收缩为零、非相邻点及固定弱块只改变颜色这三种情形，四阶系数分别为零、为零及不变，不能据此推断所有阶。单点标量势之和或纯链路标量能在这个混合对数检验中消去。取负对数改变符号，取自由能使对数乘 $-1/\beta$。

费米奇偶闭合在零逆温度处因奇偶维数相等而使归一化迹为零。一般时间链路未必保持正性。本证明不涵盖这些约定、随时间变化的场、零切片或空间极限。超出充分余量后，恰好达到阈值的界不能保证严格越阈。频率精确相等并不保证统一的实验分辨率或物理耗时上界。未归一化的余量按 $\beta^4 K_M$ 缩放，群体超额可以趋于零。

运动学构造没有选定物理先验、增益、分块、空间邻接、嵌入、半径、动能系数或能量与时间换算。平稳性指指令律。由此推不出动力学平稳性、平衡态、共同作用量、物理真空或规范不变的测量仪器实现。结论限于这里的表示和观测量。[第 15 章](ch15-unified-verdict-and-open-roadmap.md#ou-ch15-native-gauss-finite-energy)仍为 **4/4 个 MODEL 见证，0/4 个第一性原理推导**。无事后拟合的共同作用量仍须确定规范与重阈值匹配、绝对尺度、希格斯质量和层级，选出恰好三代手征费米子并给出严格局域、规范不变的四维相互作用测度和无倍增子的连续极限。同一真空还须解释可迁移的味规律、重部门反馈、轻子与中微子混合及保护质子的紫外六维算子。洛伦兹极限须给出无质量自旋二、牛顿归一化及非循环推导的微小正宇宙学常数，并控制电弱势与截断依赖。

<a id="ou-apph-native-gauss-calibration"></a>

**附录 A. 高度、缩放与标定依赖性**

<a id="ou-apph-native-gauss-height"></a>

**A.1. 式 (6) 的槽计数**

这里给出原书附录 A “Recovering the height law at one prescribed tilt” 中的偶层计算。写 $q=P_0/d$，其中本原整数分子的模平方为 $N=d^2$。双侧 Hurwitz 矩阵及其逆的分母为二的幂，保持所有奇素数的分母指数。若 $d$ 偶，由本原性和平方数模四的余数可知四个坐标全奇，故 $d^2\equiv4\bmod 8$。取各坐标为正负一的四元数 $B$，使其模四同余于 $\bar P_0$。则 $BP_0\equiv0\bmod4$，左乘 $B/2$ 可去掉分母中唯一的因子二。高度公式得证。

置 $j=\nu_3(N)=2n$，$g_b=P_0 b\bar P_0$。则 $|g_b|^2=3N^2$，且 $s=(9N+\alpha\cdot g_b)/(12N)$。当 $j=0$ 时，$P_0$ 模三可逆。因此 $g_b$ 模三非零但模平方为零，故三个坐标模三均非零。恰有两个符号三元组 $\alpha$ 使点积被三整除。剔除固定槽前，$e=0$ 的有 $16$ 槽，$e=1$ 的有 $48$ 槽。把左三元组取反使固定槽与 $1/2$ 槽一一配对，故 (6) 中的双倍权重恰好补偿。

若 $j\ge2$，则 $P_0$ 恰有三个坐标模三非零。左乘坐标单位可把零移到标量位置，同时对 $g_b$ 作带符号的坐标旋转共轭并置换 $\alpha$。写 $P_0=\delta+3B$，其中 $\delta$ 为纯虚符号三元组。若 $b\ne\pm\delta$，则 $g_b\equiv2(\delta\cdot b)\delta\bmod3$ 非零。若 $b=\pm\delta$，由 $\delta^2=-3$ 及交叉项被九整除，得 $g_b\equiv\pm3\delta\bmod9$。写 $k=\mathbf1_{\{b=\pm\delta\}}$，$Y'=g_b/3^k=t'\delta+3X'$，$t'=\pm1$。因 $|Y'|^2$ 的赋值为 $1+2j-2k$，故 $9\mid |Y'|^2$。模九展开得 $\delta\cdot X'\equiv t'\bmod3$，故 $\delta\cdot Y'$ 的赋值为一。任意 $\alpha\ne\pm\delta$ 与 $Y'$ 的点积模三可逆。因此 $\nu_3(\alpha\cdot g_b)$ 等于与 $\pm\delta$ 对齐的侧数，低于 $j+2$。有零、一、两侧对齐的 $36,24,4$ 种选择分别给出 $e=j+1,j,j-1$，均为正。两种合法行和即 $48/27+16(74/9)=400/3$ 和 $(36/27+24+4\cdot27)27^{-j}=(400/3)3^{-6n}$。

<a id="ou-apph-native-gauss-scaling"></a>

**A.2. 式 (7) 的两个边际及可数极限**

下面给出原生共同权重定理中的有限矩形法和唯一性比较。取递增穷尽的非空有限集 $I_n,J_n$，两个边际分别除以自己的保留质量 $R_n,P_n$。在具有这些边际的紧集上极小化 $\sum X_{s\ell}\log(X_{s\ell}/J_{s\ell}^*)$，其中 $J_{s\ell}^*=s^{z_\ell}$，约定 $0\log0=0$。极小元存在且严格为正。事实上若有零格，沿着到严格正乘积律的线段移动比例 $t$，零格贡献变化为 $bt\log t+O(t)$，其中 $b>0$，其他格只变化 $O(t)$。这与极小性矛盾。现在对二乘二子矩形沿两个方向作保边际的交替变分，求导后取指数即得 $X/J^*$ 的所有二阶子式为零。这样一个正矩阵可按任何枢轴分解为 $U_{s\ell}=U_{sv}U_{u\ell}/U_{uv}$。单行或单列时直接约分也成立。

对两组正缩放置 $x_s=A'_s/A_s$，$y_\ell=B_\ell/B'_\ell$，$\Phi(t)=t/(1+t)$。则

$$
(T'_{s\ell}-T_{s\ell})(\Phi(x_s)-\Phi(y_\ell))
=\frac{T_{s\ell}(x_s-y_\ell)^2}{y_\ell(1+x_s)(1+y_\ell)}.
$$

由两边际相同，求和得零。因 $\Phi$ 有界且两个数组质量均为一，求和绝对收敛。故所有比值同为一个正常数，证明了除互逆缩放外的唯一性。

把有限数组在矩形外补零。任一子列均有逐格收敛的对角子列。在任意有限列集 $V$ 外，每行质量至多为 $p(V^c)/P_n$；在任意有限行集 $D$ 外，每列质量至多为 $r(D^c)/R_n$。先对有限部分取极限，再穷尽，即可保留两个边际。每个固定商矩阵子式所用底数均有限且为正，故子式关系传到极限。若某项为零，利用该行和该列中的正项组成子式就得到矛盾。枢轴公式给出完整正缩放，唯一性使每个子列极限相同。因此逐格收敛。有限矩形 $W$ 上的绝对误差和趋于零，外部误差和的上极限至多为 $2(1-T(W))$。故有 $\ell^1$ 收敛。除以固定正项 $J^*$ 并在枢轴公式中固定 $B_{\ell_0}=1$，得到因子及权重逐点收敛。实际制备不使用有限截断，也不假设收敛速率。

对全支集先验序列 $p^{(n)}\to p$（按 $\ell^1$ 收敛）以及增益 $\kappa_n\to\kappa\in[0,\infty)$，同一证明适用于完整数组。列尾质量受 $p(V^c)+\|p^{(n)}-p\|_1$ 控制，行尾质量受 $r(D^c)$ 控制。每个固定核项都趋于正值。若某些极限列质量为零，则这些列恒为零，利用子式证明正性的论证应用于其余非空支集。因此 $T^{(n)}\to T$ 按 $\ell^1$ 收敛。由 (7) 每个带标记边质量收敛，且由地址集有限，每个行和 $\Pi(q,\ell)$ 收敛。在极限质量为正的标记处相除得到条件行收敛，在极限质量为零的标记处整条记录的概率至多为 $p_\ell^{(n)}\to0$。于是 (8) 逐格趋于一个概率律，再由相同的有限集论证得 $\ell^1$ 收敛。其推前律按全变差收敛。特别地，固定全支集先验而增益趋于零时，无标记律趋于共同的诊断律，整个过程无须把无界矩与极限交换。这里没有使用无穷增益，也没有假定与增益无关的收敛速率。

<a id="ou-apph-native-gauss-coefficient"></a>

**附录 B. 式 (15) 使用的有序乘积系数**

这里把 H.6.6 的计算应用于第 3 节的格盒。占据数相位不变性要求迹非零的词在每个模上产生与湮灭平衡。每次跃迁反转一个子晶格上的占据数奇偶性，而各点项都保持它，故跃迁次数为偶数。在长度至多五的词中，多一个十六次产生或湮灭项，不可能由其余至多四个二次配对项抵消。因此十六次项平衡，其余配对项的数目也必须平衡。于是迹和对数直到五阶的奇次项全部为零。零跃迁部分因局域单项式都为偶而按格点分解，故其对数没有混合项。两种探针都要求每个标记点至少有一个 Dirac 配对项。二阶时没有余地再加入跃迁。四阶时只剩每点一个配对和两次跃迁，振幅因子恰为 $p_xp_y$。对数中的减项 $-([\beta^2]Z_M)^2/2$ 里，两次跃迁的因子没有振幅，一次跃迁的因子为零，分居两点的标记项若无跃迁在二阶无法平衡。故两次跃迁的系数原样进入对数。

一个点产生一对，另一个点湮灭一对。局部平衡强制两次跃迁沿直连边同向发生。用 $L_{32}(U_{xy})$ 输运 $y$ 点的模基，使跃迁矩阵变为单位阵。配对合同变换给出 $D'=D(\phi_x,0)$ 和 $E'=D(W(U_{xy})\phi_y,0)$。逐模平衡使两点选取相同的递增指标对。把四个活动模排在最前，记其湮灭算子为 $a,b,c,d$。旁观模的归一化迹为一。带标量 $t^2D'_{ij}\overline{E'_{ij}}$ 的方向用以下三个字母表示

$$
P'=a^\dagger b^\dagger,\qquad Q'=dc,\qquad T'=c^\dagger a+d^\dagger b .
$$

由 CAR 得 $(T')^2=2c^\dagger d^\dagger ba$ 及 $P'Q'(T')^2=2n_an_b(1-n_c)(1-n_d)$，其中 $n_a=a^\dagger a$，其余同理。归一化迹为 $2/16=1/8$，由迹的循环性及 $P',Q'$ 交换，$P'(T')^2Q'$ 也有相同的迹。对 $P'T'Q'T'$，把各位置按 $(1,4,2,8,3,6,5,7)$ 分组，这是不同模之间的奇置换，故 $a^\dagger b^\dagger c^\dagger a\,d c\,d^\dagger b$ 等于 $-n_an_bn_c(1-n_d)$。同时交换两对标号给出另一个同迹的非零项。因此第三个迹为 $-1/8$。精确指数中的十二个词分成三个各含四个循环移位的组，每个方向的权重为 $4(1/8+1/8-1/8)/4!=1/48$。

有 $M$ 个切片时，用循环性合并格点半层。在这个系数中其余边都贡献单位元，故所选跃迁门的两个半层在相邻格点层之间合并。两个标记格点层的有向间隔为 $k=0,\ldots,M-1$，每个间隔有 $M$ 种选择。$k=0$ 时两格点项交换，两种次序抵消 $2!$。在长度为 $k,M-k$ 的区间中，展开合并后的指数，两次跃迁同在一个区间的权重为 $k^2/2,(M-k)^2/2$。若分处两个区间，则由 $k(M-k)$ 乘负迹。计入 $(\delta/\beta)^4$ 后每个方向得到

$$
\frac{M}{8M^4}\sum_{k=0}^{M-1}
\left(\frac{k^2+(M-k)^2}{2}-k(M-k)\right)
=\frac{\sum_{k=0}^{M-1}(M-2k)^2}{16M^3}
=\frac{1+2/M^2}{48}.
$$

用整数及其平方的求和公式，最后的平方和为 $M(M^2+2)/3$。当 $M=1,5,\infty$ 时，相对因子为 $3,27/25,1$。加入共轭方向并对 $i<j$ 求和得 $t^2(1+2/M^2)\operatorname{Re}\langle D',E'\rangle_2/24$。第 6.2 节把它化为取正对数符号的 $K_M X$，对两种探针均成立。第 6.3 节所用系数得证。

:::

## 来源与比较 {#sec-ou-apph-native-gauss-sources}

原书各定位均指向[《OMEGA 统一》同一版英文原文](https://github.com/the-omega-institute/trureturing-books/tree/6107675f78d53f8a6be986bcf3ccf7eebb7c137e/books/omega-unification/en)。

* 第 3 章第 3.1 节冻结声明 **D5/S3/Zeros/GRH.riemannHypothesis** 只提供经典 RH 前提。原书附录 A 的 “Recovering the height law at one prescribed tilt” 和 “One zero for the entire path”，以及附录 C 的 “Exact Sampling and Costs of Zero Occurrences” 式 (9)–(10)，给出高度、符号和计数约定。这里没有新的内核验证。
* *Unique scaling and common weights for the native half-step flow* 从 “Which flow do we fix?” 到平稳提升部分，以及 H.7.1–3，给出 (6)–(8)、格盒映射和 (13)。H.7.4 和 H.7.6 规定时钟和物理边界。
* H.3.1 的 “Ordered matter, electric normalization and Gauss law” 与 H.5.3 的 “Gauge action and domain” 规定链路约定。H.6.1–4 与 H.6.6 连通响应定理给出墙模型与系数计算。H.6.7、H.8.1 及第 15 章第 15.1–2 节区分各种检验与物理问题。
* R. P. Brent、D. J. Platt 与 T. S. Trudgian 的 [*Accurate estimation of sums over zeros of the Riemann zeta-function*](https://arxiv.org/abs/2009.13791v1) 第 2 节式 (4)–(6) 及其后的 $O(\log T)$ 界给出第 3.1 节所需的计重数公式。
* G. Teschl 的 [*Mathematical Methods in Quantum Mechanics*](https://www.mat.univie.ac.at/~gerald/ftp/book-schroe/schroe.pdf) 第一版第 6.3 节推论 6.14 和引理 6.15–16 给出 (5) 中与有界算子的乘积性质及迹的求法。
* M. Lüscher、R. Narayanan、P. Weisz 与 U. Wolff 的 [*The Schrödinger functional*](https://arxiv.org/abs/hep-lat/9207009v1) 第 4.2 节式 (4.7) 给出纯规范投影的先例。M. Lewin、E. H. Lieb 与 R. Seiringer 的 [*Universal functionals in density functional theory*](https://arxiv.org/abs/1912.10424v4) 式 (4) 与第 4.2 节定理 11 式 (33) 说明欧氏空间的 Hoffmann–Ostenhof 界。本文第 2、4 节针对这里的群、型与纤维证明所需结论。
* R. G. Jha、J. I. Taher、B. N. Bakalov 与 A. F. Kemper 的 [*$3+1$D $SU(2)$ Yang–Mills lattice gauge theory with tree tensor networks*](https://arxiv.org/abs/2612.04479v1) 引言第 2–3 页及第 2 节式 (2.4) 附近讨论表示截断下单方格的集中和局域单态约束。式 (12) 针对未截断的 $G$ 表示，由原生行列式律估计动能期望。本文不使用截断估计。
