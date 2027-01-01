# H.3 十六槽镜像壁的欧氏正则化与外尔行列式线障碍 {#sec-ou-apph-h16}

[第七章 §7.3.4](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability) 的动力学镜像壁能否放在局域的欧氏时间格上，保持反射正性？若能，积掉费米子是否就得到 [§7.3.1](ch07-chiral-three-generations.md#sec-ch07-rough-measure) 所需的粗糙背景外尔测度？

在每个有限开盒上，把紧群热核夹在互为伴随的两列精确局域门之间，普通热迹就给出反射平方范数，且正时间有迹范数极限。但固定规范链后，费米子迹只是标量。在同一组坐标链上，即使把五步重叠核限制到壁的规范群，外尔行列式线仍可带非零连续中心荷。这个障碍也出现在反周期时间。

第一个问题只取时间连续极限。第二个问题比较同一背景上空间边界作用不同的两种构造。以下给出书面推导（ARGUED），有限惯性表沿用文末列出的已发表输入。

## H.3.1 时间格与热迹 {#sec-ou-apph-h16-thermal}

取 $\mathbb Z^3$ 内任一非空有限开边界长方盒 $\Lambda$，允许边长为一。最近邻边集 $E$ 和单位方面集 $\mathcal P$ 均各计一次。记

$$
\begin{aligned}
G&=G_6=S(U(3)\times U(2)),\\
D&=V\oplus W=\mathbb C^3\oplus\mathbb C^2,\\
R_{16}&=\wedge^2 D\oplus D^*\oplus\mathbf1,\\
L&=R_{16}\otimes I_2 .
\end{aligned}
$$

每个槽保留两个自旋。用概率 Haar 测度，令 $\mathcal F=\wedge^\bullet(\bigoplus_{x\in\Lambda}\mathbb C^{32})$，宇称 $J=(-1)^{N_f}$，$X=G^E$，$\mathcal H=L^2(X,dU;\mathcal F)$。物理空间由所有顶点变换的不变向量组成。取下文约定的哈密顿量

$$
\begin{aligned}
H&=K+B,\quad K=\frac{u^2}{2}\sum_e C_{2,e},\\
B&=M+\sum_x H_{16,x}+t\sum_e h_e ,
\end{aligned}
$$

其中 $u=g_{\rm YM}>0$，$g=g_{\rm SMG}>0$，$t\in\mathbb R$，$H_{16,x}=-g(\mathcal O_{16,x}+\mathcal O_{16,x}^\dagger)$。$M$ 是磁能，$h_e$ 是保持自旋的协变跃迁。其余约定以及局域因子、插入次序和单点路径在证明中给出。

下文磁能采用绑定系数 $u^{-2}$。[不变配对磁响应](appendix-h-h16-invariant-magnetic-response.md#sec-ou-h16-magnetic-probe) 保留同一 Hilbert 空间及全部边界顶点的 Gauss 作用，但把磁项替换为 $-b\sum_p\operatorname{ReTr}_D U_p$，其中 $b$ 独立、$u$ 固定，并省略绑定的加法常数。其磁导数并非沿 $b=u^{-2}$ 求导。[外源希格斯响应](appendix-h-h16-infrared-response.md#sec-ou-h16-ir-law) 则固定链路，采用 Gauss 投影前的普通物质迹。

::: {.theorem #thm-ou-apph-h16-thermal title="镜像壁的局域时间格与热迹" status="written-proof" proof="pf-ou-apph-h16-thermal" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.3.1, thermal wall" request="https://github.com/the-omega-institute/trureturing-requests/issues/2154"}

对每个 $a>0$ 和整数 $N\ge1$，下述局域因子给出规范协变的时间格。转移算子 $T_a$ 在 $\mathcal H$ 上正且单射，物理空间约化它。反周期（$\sigma=0$）与周期（$\sigma=1$）闭合的配分积分分别为

$$
Z_\sigma=\operatorname{Tr}_{\rm phys}(J^\sigma T_a^N).
$$

对下文定义的有序半圆历史，包括反射面上的全部有界物理偶算符，普通反射粘合给出 Hilbert–Schmidt 范数平方。周期粘合给出两个平方之差，仅用该偶代数就能取到两种符号。

固定盒与耦合，$a\downarrow0$、$na\to s\ge0$ 时 $T_a^n$ 强收敛到 $e^{-sH}$，$s>0$ 时按迹范数收敛。与同格点时间的 $e^{-naH}$ 相比，迹范数误差在正时间局部一致为 $O(a)$。固定逆温度 $\beta>0$ 时，有限多个有序有界物理插入下两种迹均收敛。

固定链的费米子迹为实数。普通迹在单点就能严格为负，沿下述单点路径的归一化极限为 $-5/63$。另一方面，$t=0$ 时只要 $\beta=Na$ 充分大，两种迹就对所有场严格为正。

:::

::: {.proof #pf-ou-apph-h16-thermal}

构造采用规范投影 [1]、紧群热密度 [2] 与相干态分解 [3]，按热关联函数的伴随次序 [4] 检验反射。关键是保留完整相互作用和两种闭合，逐场检验符号，再比较规范变换律。证明不依赖冻结链稳定性、强电场估计或奇宇称阈值。

**物质次序、电能归一化与高斯律。**

站点按字典序排列，再按 $Q,u^c,d^c,L_{\rm lep},e^c,\nu^c$ 排列各物种，维数依次为 $6,3,3,2,1,1$，表示依次为 $V\otimes W,\wedge^2V,V^*,W^*,\wedge^2 W,\mathbf1$。物种内用有序坐标楔基，最后排自旋 $0,1$。全分次 Fock 空间上的正则反对易关系（CAR）为 $\{c_i,c_j^\dagger\}=\delta_{ij}$、$\{c_i,c_j\}=0$。略去站点标记，[§7.3.4](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability) 的有序张量为

$$
\begin{aligned}
A&=\mathcal O_{16}^\dagger=\sum_{s\in\{0,1\}^{16}} T_6(s_1,\ldots,s_{12})\\
 &\quad{}\times T_2(s_{13},\ldots,s_{16})\prod_{i=1}^{16}c_{i,s_i}^\dagger ,\\
T_m(s)&=\mathbf1_{|s|=m}K_m(-1)^r r!(m-r)! ,
\end{aligned}
$$

这里 $r$ 数前 $m$ 槽中的一，$K_6=36$，$K_2=1$。乘积按槽递增。反转十六个不同生成元的符号为 $(-1)^{120}=1$。在 $Q,L_{\rm lep}$ 取自旋零、其余取一的系数是 $+51840$，共 $\binom{12}{6}\binom42=5544$ 个非零词。

$U_{xy}$ 从 $y=x+\hat i$ 输运到 $x$，$U_{yx}=U_{xy}^{-1}$，每个方面任选一个定向作有序回路积 $U_p$。置

$$
\begin{aligned}
M&=\frac1{u^2}\sum_{p\in\mathcal P}(5-\operatorname{Re}\operatorname{Tr}_D U_p), \\
h_{xy}&=c_x^\dagger L(U_{xy})c_y+c_y^\dagger L(U_{xy})^\dagger c_x .
\end{aligned}
$$

单粒子键矩阵 $q_e$ 对角块为零，非对角块为 $L(U_{xy}),L(U_{xy})^\dagger$，平方为一且迹为零。填满任一符号的 32 维子空间即达 Fock 生成元 $h_e=d\Gamma(q_e)$ 的范数 $32$。每个 CAR 单项式的范数至多为一，故 $B$ 中局域项的范数和至多为

$$
b=10|\mathcal P|/u^2+2g\cdot5544\cdot51840|\Lambda|+32|t||E|.
$$

从 $SU(3)\times SU(2)\times U(1)$ 出发的覆盖 $(A_3,A_2,z)\mapsto\operatorname{diag}(z^{-2}A_3,z^3 A_2)$ 满射，只需令 $z^6$ 等于弱块行列式。核为 $z^6=1$ 时的 $(z^2 I_3,z^{-3}I_2,z)$。故色最高权 $(p,r)$、弱最高权 $\ell$ 和整数荷 $q=6Y$ 的求和范围为 $p,r,\ell\ge0$、$q\in\mathbb Z$ 并满足

$$
2(p+2r)+3\ell+q\equiv0\pmod6.
$$

这是因为色中心与弱中心的幂分别为 $p+2r$ 和 $\ell$。取基本 Casimir 为 $4/3,3/4$，$\operatorname{Tr}_D Y_6^2=30$，其中 $Y_6=\operatorname{diag}(-2,-2,-2,3,3)$。维数与本征值为

$$
\begin{aligned}
d_\rho&=\tfrac12(p+1)(r+1)(p+r+2)(\ell+1),\\
c_\rho&=\frac{p^2+pr+r^2+3p+3r}{3}+\frac{\ell(\ell+2)}4+\frac{q^2}{60}.
\end{aligned}
$$

非阿贝尔部分用了 Dynkin 标号的外尔维数与二次 Casimir 公式。圆群生成元 $Y_6/\sqrt{60}$ 的平方迹为 $1/2$。

由 Peter–Weyl 定理，归一化矩阵元 $\sqrt{d_\rho}\rho_{ij}$ 的乘积配上占据向量构成标准正交本征基。Friedrichs 实现 $K$ 的本征值为 $\lambda=(u^2/2)\sum_e c_{\rho_e}$。算符域与型域分别要求系数按权 $1+\lambda^2$ 与 $1+\lambda$ 平方可和。截断表明有限和在两域中均为核芯。

$B$ 是紧空间 $X$ 上光滑有界的厄米矩阵乘子。故 $H$ 在 $\operatorname{Dom}K$ 自伴（$|\operatorname{Im}z|>b$ 时预解式的 Neumann 级数收敛），其闭型在 $\operatorname{Dom}K^{1/2}$ 上对每个 $f$ 与 $K$ 的型相差至多 $b\|f\|^2$，从而 $H\ge-b$。同一预解式分解与各能量以下的有限重数保证预解式紧。

对 $k\in G^\Lambda$ 置

$$
\begin{aligned}
(kU)_{xy}&=k_x U_{xy} k_y^{-1},\\
r(k)&=\bigoplus_x L(k_x),\\
S(k)&=\Gamma(r(k)),\\
(\mathcal R(k)f)(U)&=S(k)f(k^{-1}U),
\end{aligned}
$$

其中 $\Gamma$ 是所有外幂的直和。自旋系数在每一物种内对称，产生算符反对易，故各物种张量在规范指标上交替。乘积获得的因子为 $k_x$ 上的 $\det R_{16}=(\det D)^4(\det D)^{-1}=1$，所以 $A_x$ 不变。键矩阵按两端矩阵共轭，回路迹不变，$K$ 与每条链两端的平移对易且定义域不变。各局域项均与 $\mathcal R(k)$ 及 $J$ 对易。由群作用的酉性以及 Haar 测度的反演、平移不变性，

$$
\begin{aligned}
P&=\int_{G^\Lambda}\mathcal R(k)\,dk=P^*=P^2,\\
\mathcal H_{\rm phys}&=P\mathcal H
\end{aligned}
$$

平均包括所有边界顶点，$H$ 在物理空间上的定义域为 $P\operatorname{Dom}K$。

**单步转移与链积分。**

对 $s>0$ 定义

$$
\begin{aligned}
p_s(w)&=\sum_{\rho\in\widehat G}d_\rho e^{-su^2c_\rho/2}\chi_\rho(w),\\
E_s&=e^{-sK}.
\end{aligned}
$$

维数仅按多项式增长，指数有二次衰减，故级数绝对一致收敛。由 Casimir 平方和，固定阶不变微分至多引入 $1+c_\rho$ 的某次幂，微分后仍然如此。正交性给出总质量一、$p_s*p_v=p_{s+v}$ 和 $E_s$ 的核 $\prod_e p_s(U'_e U_e^{-1})$ 乘 Fock 恒等矩阵。对偶配对给出实值性和反演对称性。

这是连通紧群上的椭圆热核 [2, (6.1)]。对非负光滑初值应用热方程最小值原理，以局部鼓包函数检验，得连续核非负。在正时间带上，强最小值原理和总质量一排除零点。特别地，

$$
\operatorname{Tr} E_s=2^{32|\Lambda|}p_s(1)^{|E|}<\infty .
$$

空链乘积为一。

按轴向及该轴较小坐标的奇偶性把边分为六个匹配 $E_j$。令 $B_0=M$，$B_1=\sum_x H_{16,x}$，按固定次序取 $B_{j+1}=t\sum_{e\in E_j}h_e$。定义

$$
\begin{aligned}
D_a&=e^{-aB_7/2}\cdots e^{-aB_0/2},\\
T_a&=D_a^\dagger E_a D_a,\quad Q_a=E_{a/2}D_a .
\end{aligned}
$$

最右因子先作用。标量层按方面分解为 $\exp[-a(5-\operatorname{Re}\operatorname{Tr}_D U_p)/(2u^2)]$。站点层与匹配层各自分解成支撑不交、彼此对易的偶门。空类给恒等。$D_a$ 可逆且 $\|D_a\|\le e^{ab/2}$。所以 $\|T_a\|\le e^{ab}$，且 $f\ne0$ 时 $\langle f,T_af\rangle=\|Q_af\|^2>0$，因为热算子没有零本征值。投影转移 $PT_a=(PQ_a)^\dagger(PQ_a)$ 的核恰为 $\ker P$。这里的正性不给出一致的正谱下界。

对 $j=0,\ldots,N-1$ 取独立概率 Haar 变量 $U_j\in X$、$v_j\in G^\Lambda$，令 $U_N=U_0$。时间链 $v_{j,x}$ 从 $j$ 输运到 $j+1$。对 $v$ 积分前的核为

$$
\begin{aligned}
\mathcal K_a(U',v,U)&=D_a(U')^\dagger S(v)D_a(U)\\
&\quad{}\times\prod_{e=xy} p_a(U'_e v_y U_e^{-1} v_x^{-1}).
\end{aligned}
$$

事实上，在 $E_a\mathcal R(v)$ 中把输入变量从 $vU$ 换成 $U$，再夹入两层乘子即得此核。对 $v$ 积分得到 $PT_a$。各片独立取时间周期的 $k_j$，作变换 $U_j\mapsto k_j U_j$、$v_j\mapsto k_{j+1}v_j k_j^{-1}$ 时，热核自变量在 $(j+1,x)$ 处共轭，矩阵核左乘 $S(k_{j+1})$、右乘 $S(k_j)^\dagger$。记 $\mathcal K_j=\mathcal K_a(U_{j+1},v_j,U_j)$，则

$$
\begin{aligned}
&\int\prod_j dU_j\,dv_j\ \operatorname{tr}_{\mathcal F}  (J^\sigma\mathcal K_{N-1}\cdots\mathcal K_0)\\
&=\operatorname{Tr}_{\mathcal H}(J^\sigma(PT_a)^N)=Z_\sigma .
\end{aligned}
$$

把热传播分成两个正时间半步，合成 Hilbert–Schmidt 核（在正交基上展开并用 Cauchy–Schwarz 不等式）就得迹公式，包括 $N=1$。取时间规范 $k_0=1$，在前 $N-1$ 步递推 $k_{j+1}=k_j v_j^{-1}$，使这些输运化为恒等。由 Haar 不变性，每个顶点还对有序积 $v_{N-1}\cdots v_0$ 积分一次。去掉它就丢掉了投影。这是 [1, (4.7)] 的投影机制在此物质作用与热端点下的形式。

步间插入按算符合成，晚者在左。有界协变乘子作用于所在时间片。一般物理算符作用于 $P\mathcal H$，可在正交补上补零。下文给出其核解释。

**局域 Berezin 多项式。**

每个费米层交界面为每个模式引入独立 Grassmann 对 $\psi_i,\bar\psi_i$。所有生成元反对易。对递增指标集 $I$，$b_I(\bar\eta)$ 按递增序乘带横线的变量，$p_I(\psi)$ 按递减序乘不带横线的变量。对 $d$ 模式占据基上的矩阵 $C$ 定义

$$
\begin{aligned}
F_C(\bar\eta,\psi)&=\sum_{I,J'} b_I(\bar\eta) C_{I J'}p_{J'}(\psi),\\
\mathcal I_\psi f&=[\psi_1\bar\psi_1\cdots\psi_d\bar\psi_d]\, e^{-\sum_i\bar\psi_i\psi_i} f .
\end{aligned}
$$

方括号提取所示系数，外部变量留在外面。这是用矩阵单位写出的相干态分解 [3, (20)–(22)]。指标不匹配时积分为零。匹配的从内向外配对，符号为正，缺的对由 $1+\psi_i\bar\psi_i$ 提供。因此 $\mathcal I_\psi 1=1$、$\mathcal I_\psi(p_I b_{J'})=\delta_{I J'}$，且

$$
\mathcal I_\xi F_C(\bar\eta,\xi)F_D(\bar\xi,\psi)=F_{CD}(\bar\eta,\psi).
$$

积分总作用于整个所示乘积。闭合规则为

$$
\begin{aligned}
\mathcal I_\psi F_C((-1)^{1+\sigma}\bar\psi,\psi) &=\sum_I (-1)^{\sigma|I|}C_{II}\\
&=\operatorname{tr}(J^\sigma C).
\end{aligned}
$$

对角项中带横线的块越过输入产生 $(-1)^{|I|}$。边界符号只加在最后输出一次，等价于在展开的圆上对共轭场也作相同的周期或反周期延拓。开振幅保留两端自由。

站点矩阵恰为 $\exp[ag(A+A^\dagger)/2]$。为给出有限系数公式，令 $C_0=A+A^\dagger$，对其不同本征值 $\lambda$ 求和，求和项为

$$
e^{ag\lambda/2}\prod_{\mu\ne\lambda} \frac{C_0-\mu I}{\lambda-\mu}
$$

乘积遍历其余不同本征值。谱定理已计入所有重数。由外幂子式，恒等、输运、键矩阵的符号均为 $F_{\Gamma(U)}=\exp(\bar\eta U\psi)$，其中 $U$ 依次为 $I,L(v_x)$ 和 $U=\cosh(at/2)I_{64}-\sinh(at/2)q_e$。逐个外幂微分得到生成元 $d\Gamma(q_e)$，再用 $q_e^2=I$ 即得末式。Grassmann 指数均有限终止。

相乘不相交的偶门多项式与旁观模式的恒等因子。先按块排序，把第一输入块移过第二门的两部分以反转输入次序，符号为 $(-1)^{|J_1|(|I_2|+|J_2|)}=1$。回到原模式次序恰给两组指标的楔置换。因此站点不连续也保持局域性。变换 $\psi\mapsto r(k)\psi$、$\bar\psi\mapsto\bar\psi r(k)^\dagger$ 保持配对权重，行列式相消保持最高次系数。外幂矩阵给出上述端点变换律。

每步有两层站点门、十二层匹配门、一层时间输运，另有两层标量磁因子和时间方面的热因子。每个费米门每侧至多 64 个模式，每个规范因子至多用一个基本面或一条链。固定深度与格点度数限制每个胞元关联的因子数。保留中间分解便有独立于体积与 $N$ 的严格局域性。这些变量分解同一批模式，无须断言 $\log T_a$ 或全部积掉后的有效作用具有有限程。

**热圆上的反射。**

在 $0$ 与 $Na/2$ 处切开圆。$N=2m$ 时正向半圆走 $m$ 步。$N=2m+1$ 时在 $m$ 步后再接 $P Q_a$，反向半圆从其伴随开始。跨面一步由此插入一个空间片和两个各有独立 Haar 输运的半时热核。热卷积与 $P^2=P$ 精确还原原步。$N=1$ 也适用，且可在新平面插入算符。

约定如下有序定义域。半圆历史是有限线性组合，每项在各时间面（含端点）插入有界物理算符，面间作指定演化。同刻乘积保持书写次序。还可在一段不中断的传播内部界面插入有限 Grassmann 多项式，系数为该段链的有界可测函数，保留热传播。初始 $\psi$ 与终端 $\bar\psi$ 留作开核两端。在这种段的两端都作物理投影，必要时显式平均，故插入本身两端带荷也定义了投影后的观测量。

普通规范不变的面上乘积已作用在物理空间。CAR 插入可在恒等连接处把恒等矩阵的 $F_I$ 换成 $F_C$，等价于乘 $F_C\exp(-\bar\eta\psi)$。相继插入间要加分解，直接相乘同刻符号会漏掉 CAR 收缩。

记正向收缩为 $X_F$。偶数步的物理面算符词为 $A_m T_a A_{m-1}\cdots T_a A_0$，每面一项。奇数步再在左边作用 $Q_a$，最后的插入在其后。$m=0$ 时 $Q_a$ 之前只有 $A_0$。

每半圆含正热时间，故这些映射均为 Hilbert–Schmidt 类。含热传播的段经有限多项式收缩后在紧链空间上有有界矩阵核，纯乘子段与面算符则有界。一般有界面算符无需逐点核。两侧用 $P\mathbf1_{[0,L]}(K)$ 压缩后令 $L\to\infty$。所得光滑有限秩核连同伴随在物理空间强收敛且一致有界。用有限秩逼近 Hilbert–Schmidt 因子可知左右相乘均按 Hilbert–Schmidt 范数收敛。这就包括整个偶代数$\mathcal B(\mathcal H_{\mathrm{phys},+})\oplus\mathcal B(\mathcal H_{\mathrm{phys},-})$，它保持两个宇称子空间，也容纳电场观测量。

作反射 $j\mapsto-j$，保持空间定向，令 $v_j$ 对应 $v_{-j-1}^{-1}$，半链也相应交换。在反射后的自变量上共轭系数，交换 $\psi_i$ 与 $\bar\psi_i$，面算符取伴随，反线性地颠倒所有乘积。此反对合 $\Theta$ 将 $b_I p_{J'}$ 送到两端交换的 $b_{J'}p_I$，保持 $\psi_i\bar\psi_i$、加权收缩与 Haar 积分。反向热核自变量共轭于原逆元，且 $S(v)^\dagger=S(v^{-1})$。故反射开词收缩为 $X_F^\dagger$。把反转的 $r$ 个奇生成元排回原序付出 $(-1)^{r(r-1)/2}$，交换两个奇块付出负号，次数为 $d$ 的齐次算符越过 $J^\sigma$ 付出 $(-1)^{\sigma d}$。

固定 $\Theta F$ 在 $G'$ 左边，闭合符号放在零时刻、两个半圆收缩之外。Berezin 与 Haar 粘合在物理空间给出

$$
\begin{aligned}
\mathcal L_\sigma((\Theta F)G')&= \operatorname{Tr}_{\rm phys}(J^\sigma X_F^\dagger X_{G'}),\\
\mathcal L_\sigma((\Theta F)F)&= \|X_F P_+\|_2^2+(-1)^\sigma\|X_F P_-\|_2^2 , \\
P_\pm&=(1\pm J)/2
\end{aligned}
$$

下标表示 Schatten 范数。这就把伴随逆序的热反射不等式（内部时刻参见 [4, (3.3)–(3.4)]）扩至上述边界插入。在同一约定下也包括有序奇词。其他奇反演、自由共享边界生成元或跨两个半圆的观测量不在此列。普通闭合取等当且仅当 $X_F=0$。由单射性以及常值规范波函数乘物质真空给出的物理向量，$Z_0>0$。

周期闭合取等当且仅当两个平方相等。把**初态**限制在偶宇称扇区，即只保留 $X_F P_+$，则非负。若仅要求**观测量**为偶，迹仍遍历两个初态扇区。在零时刻插入偶算符 $P_-$，其余全取恒等，得到 $-\operatorname{Tr}_{\rm phys}(P_- T_a^N)<0$，因为在常值真空上产生一个惰性粒子就给出奇物理向量。换成 $P_+$ 则严格为正。任何非零标量归一化都不能在该代数上恢复正性。

**时间细化与热插入。**

记 $S_s=e^{-sH}$，用下标区别于规范矩阵 $S(k)$。固定盒和耦合。下文直接估计八个乘子层。先估算符误差再提升到理想范数的思路参见 [5, Proposition 4.1 and Lemma 4.3]，该处两生成元非负自伴，和在交域自伴，函数属于指定 Kato 类，提升时使用正时间的理想范数界。

对 $0<a\le1$，展开有界因子得算符范数下 $D_a=I-aB/2+O(a^2)$，故

$$
T_a=E_a-\tfrac a2(BE_a+E_aB)+O(a^2).
$$

在 $\operatorname{Dom}K$ 上零点强导数为 $-H$。在此公共域微分 $E_{a-v}S_v$ 再由有界性延拓，得到

$$
\begin{aligned}
S_a&=E_a-\int_0^a E_{a-v} B S_v\,dv\\
&=E_a-\int_0^a E_{a-v} B E_v\,dv+O(a^2),
\end{aligned}
$$

积分先按强意义取，一次代入的代价至多 $a^2 b^2 e^{ab}/2$。

在各链因子上取正交归一的不变导数 $X_i$，使 $K=-(u^2/2)\sum_i X_i^2$。在光滑向量上，

$$
\begin{aligned}
[K,B]f&=-\frac{u^2}2\sum_i \big((X_i^2 B)f+2(X_i B)X_i f\big),\\
\|[K,B]f\|&\le C(\|K^{1/2}f\|+\|f\|).
\end{aligned}
$$

因为系数有界且 $(u^2/2)\sum_i\|X_i f\|^2=\|K^{1/2}f\|^2$。由稠密性，此界延至型域。乘积法则和闭性配合图范数逼近也给出 $B\operatorname{Dom}K\subset\operatorname{Dom}K$。对 $0<r\le T$，由型不等式 $K\le H+b$ 及 $\sqrt{\lambda+b}\,e^{-r\lambda}$ 在 $\lambda\ge-b$ 上的上确界，得 $\|K^{1/2}S_r\|\le C_T r^{-1/2}$。先在核芯微分 $E_{s-v}B E_v$，再用 $E_v$ 在型范数下的压缩性，得

$$
\begin{aligned}
[B,E_s]&=\int_0^s E_{s-v}[K,B] E_v\,dv,\\
\|[B,E_s] S_r\|&\le C_T s(1+r^{-1/2}).
\end{aligned}
$$

积分恒等式由型范数连续性延至型域。

两展开都减去 $E_a-aE_a B$。余下的一阶项分别为 $-a[B,E_a]/2$ 和 $-\int_0^a E_{a-v}[B,E_v]\,dv$。故 $0<r\le T$ 时 $\|(T_a-S_a)S_r\|\le C_T a^2(1+r^{-1/2})$，$r=0$ 时由有界性得 $C_T a$。用左幂 $T_a^{n-1-j}$ 与右因子 $S_{ja}$ 作望远镜求和，$0<na\le T$ 时有

$$
\begin{aligned}
\|T_a^n-S_{na}\|&\le C_T\left(a+a^2\sum_{j=1}^{n-1}(1+(ja)^{-1/2})\right)\\
&\le C'_T a
\end{aligned}
$$

这里用了 $\sum_{j=1}^{n-1} j^{-1/2}\le2\sqrt n$。$na\to0$ 时用强连续性，包括 $n=0$。

将 $K$ 的本征值 $\lambda_j$ 按重数递增排列。把 $T_a$ 的二次型限制在 $D_a$ 像垂直于 $K$ 的前 $j-1$ 个本征向量的子空间。其余维为 $j-1$，故 $T_a$ 第 $j$ 大本征值至多 $e^{ab-a\lambda_j}$。极小极大原理也给出 $\lambda_j(H)\ge\lambda_j-b$。因此 $n\ge1$ 时 $\|T_a^n\|_1$ 与 $\|S_{na}\|_1$ 均至多 $e^{nab}\operatorname{Tr}E_{na}$。

尽量均分 $n=k+l$。若 $0<s_0\le na\le T$，则 $a$ 充分小时两段均至少有 $s_0/3$ 时间。在分解

$$
T_a^n-S_{na}=(T_a^k-S_{ka})T_a^l+S_{ka}(T_a^l-S_{la})
$$

中，每个差的算符范数为 $O(a)$，另一因子的迹范数一致有界。这就得到所述迹范数速率。正时间紧区间上的谱控制又给出 $S_s$ 的迹范数连续性。所有估计都可限制到约化的物理空间。

固定 $\beta>0$，取 $a=\beta/N$，令 $N\to\infty$。把 $N$ 步分到有限个循环区间，使长度趋于指定时长，同刻插入保序。一段极限时长为正，给出迹范数收敛。其余因子连同伴随强收敛且范数一致有界。先将迹类因子换成极限，再以有限秩逼近该极限，就得有序乘积的迹范数收敛，故 $J^\sigma$ 留在指定位置时两种迹都收敛。普通极限迹严格为正，归一化期望随之收敛。扭转比值要求极限分母非零。这里没有在无限维链空间取零时间迹估计，也没有交换体积、零温或耦合极限。

**积分前的固定链权重。**

去掉正的热因子和磁因子，记余下物质乘积的迹为 $w_\sigma$。端点相消保证规范不变。为证实值性，取二分符号 $\epsilon_x$ 使每条边上 $\epsilon_x\epsilon_y=-1$。把空态送到满态，把占据基按 $\epsilon_x$ 的符号送到相应有序空穴基，反线性延拓。由 CAR，此反酉变换实现 $c_{xi}\mapsto\epsilon_x c_{xi}^\dagger$。键上重排的负号与子格负号相消，矩阵元共轭使两项跃迁互换。实十六次张量变到其伴随。总模式数为偶，故 $J$ 不变。变换也与 $S(v)$ 对易，因为共轭后的作用在产生算符上相同，且满态的行列式为一。于是整个矩阵积不变，迹为实数。

**单点特征标。**

单点无边，站点门均与输运对易。取时间回路的和乐（holonomy） $h=v_{N-1}\cdots v_0$，置

$$
\begin{aligned}
B_*&=\|A|0\rangle\|^2=21\cdot51840^2,\\
\Psi&=A|0\rangle/\sqrt{B_*},\\
x&=\beta g\sqrt{B_*},\\
w(h,x)&=\operatorname{tr}\big[\Gamma(L(h))e^{x(A+A^\dagger)/\sqrt{B_*}}\big].
\end{aligned}
$$

对每个 $N$ 及 $a=\beta/N$，这就是 $w_0$。为核对归一化，把单占据槽视为自旋因子。对 $m=6,2$，令 $D_r^{(m)}$ 为 $m$ 槽中有 $r$ 个一的词的等幅单位叠加。把词系数乘 $\binom mr$，得 $T_m$ 在 $D_r^{(m)}\otimes D_{m-r}^{(m)}$ 上的系数 $K_m(-1)^r m!$。故 $\Psi=\Psi_6\otimes\Psi_2$，其中

$$
\Psi_m=(m+1)^{-1/2}\sum_{r=0}^m(-1)^r D_r^{(m)}\otimes D_{m-r}^{(m)} .
$$

互补自旋词系数相同，交织成满态时符号为 $(-1)^{120+8}=1$。故 $A^2|0\rangle=B_*|32\rangle$。归一化算符 $(A+A^\dagger)/\sqrt{B_*}$ 在真空、$\Psi$、满态上形成单位键三点链。事实上，同一互补计算给出在所有槽均单占据的子空间上 $A$ 恰为 $\sqrt{B_*}|32\rangle\langle\Psi|$。

对角 $h$ 下，按槽次序记 $R_{16}(h)$ 的十六个本征值为 $z_i$，$z_S=\prod_{i\in S}z_i$，$d=\prod_i(1+z_i)$。因 $\prod_i z_i=1$，$d$ 为实数。令 $\rho_S$ 为 $\Psi$ 在 $S$ 上的约化自旋密度，$p_S=\operatorname{tr}\rho_S^2$，$P(z)=\sum_S p_S z_S$（此处 $P(z)$ 为多项式），包括 $p_\varnothing=p_{\rm all}=1$。用 [§7.3.4](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability) 的占据分块展开到四阶，

$$
w(h,x)=d^2+x^2 d+\frac{x^4}{12}\big(P(z)+2\big)+O(x^6).
$$

同时含双占据与空槽的构型被两算符湮灭。每个非空真子集 $S$ 给出一对空间，输入在 $S$ 单占据、其余为空，输出在 $S$ 双占据、其余单占据。两侧的权均为 $z_S$，因输出只多一个 $\prod_i z_i$。其间 $A/\sqrt{B_*}$ 的矩阵是 $\Psi$ 按 $S,S^c$ 展开的系数矩阵，至多差输入基的带符号置换。的确，$S$ 上新生自旋必须与输入互补，排序符号只依赖输入占据的槽与自旋。

因此奇异值平方 $\lambda_j$ 给出 $\rho_S$ 的非零本征值，允许补零，总和为一，平方和为 $p_S$。每对奇异向量给自由特征标 $d^2$ 增加 $2z_S(\cosh(x\sqrt{\lambda_j})-1)$。真空链增加 $2(\cosh(\sqrt2 x)-1)$，全单占据空间中垂直于 $\Psi$ 的其余向量均被湮灭。这就给出上式，有限维保证余项一致。

同时得到站点范数 $g\sqrt{2B_*}$、唯一的偶单态基态能量 $E_0=-g\sqrt{2B_*}$ 及隙 $\Delta=g(\sqrt2-1)\sqrt{B_*}$。因为 $\lambda_j\le1$，分开夸克与轻子因子时取到一，且真空链上的规范作用平凡。

$t=0$ 时各因子为偶，故 $w_\sigma$ 按站点分解。任一闭合下，激发子空间上的酉性保证每个站点迹除以 $e^{-\beta E_0}$ 后与一的距离至多 $(2^{32}-1)e^{-\beta\Delta}$。由实值性，$\beta>\log(2^{32}-1)/\Delta$ 时每个场上均严格为正。

**普通迹的负值。**

在 $h_0=\operatorname{diag}(I_3,-I_2)$ 处恰好 $Q,L_{\rm lep}$ 的 $z_i=-1$。纯度按两个张量因子相乘。对单个 $\Psi_m$，记前后两组为 $A',B'$。在两份拷贝上令 $S_i$ 交换第 $i$ 槽，$Q_i=(1-S_i)/2$ 投到基本单态 $\omega=(|01\rangle-|10\rangle)/\sqrt2$。按 $S$ 与补集的基展开两份拷贝，得 $\langle\prod_{i\in S}S_i\rangle=\sum_{a,b}(\rho_S)_{ab}(\rho_S)_{ba}=p_S$。所以 $P$ 的相应因子为

$$
\left\langle\prod_{i\in A'}(1-S_i)\prod_{i\in B'}(1+S_i)\right\rangle .
$$

将 $\omega^{\otimes m}$ 投到两个对称自旋空间，得 $\alpha_m\Psi_m$，其中 $\alpha_m=\sqrt{(m+1)/2^m}$。这是把每个重量的 $\binom mr$ 个词对两个归一化对称向量求和的结果。在两份 $\Psi_m$ 上用此对偶向量收缩两个 $A'$ 组，两个 $B'$ 组间留下 $\Psi_m$，相差符号和因子 $\alpha_m/(m+1)$。这是因为 $\Psi_m$ 的系数矩阵是带符号反序矩阵 $U_{rs}=(-1)^r\delta_{s,m-r}$ 除以 $\sqrt{m+1}$，且 $U^t U U=U$。相应概率为 $1/(2^m(m+1))$。

在留下的 $\Psi_m$ 中将任意指定的 $k$ 对投到 $\omega$，其余部分正比于 $\Psi_{m-k}$。分组对称性仍在，初态是基本单态的对称投影，故同时旋转自旋保持初态与收缩。两个 $l$ 次对称幂的张量积中不变空间为一维。对角旋转要求重量互补，升算符把 $D_r^{(l)}$ 以系数 $\sqrt{r(l-r+1)}$ 送向 $D_{r-1}^{(l)}$，迫使相邻互补系数互为相反数。$l=0$ 也成立。再收缩其余各对，得比例系数的模 $\alpha_m/\alpha_{m-k}$。故 $B'$ 上没有反对称对的概率为

$$
\begin{aligned}
&\sum_{k=0}^m(-1)^k\binom mk\frac{m+1}{2^k(m-k+1)}\\
&=(m+1)\int_0^1(s-1/2)^m\,ds=2^{-m}
\end{aligned}
$$

末等号用到 $m$ 为偶数。补回交换乘积的 $2^{2m}$ 得 $1/(m+1)$，从而 $P(h_0)=1/21$，这里用场代指其权。

取 $h(r)=\operatorname{diag}(e^{ir},e^{ir},e^{-2ir},-e^{ir/2},-e^{-ir/2})\in G$。$d$ 中八个趋零因子形如 $1-e^{ibr}$，其中 $b=1\pm1/2$ 各两次，$-2\pm1/2$ 和 $\pm1/2$ 各一次。其余八个趋于二。因此

$$
d=2^8(3/4)^2(15/4)(-1/4)r^8+o(r^8)=-135r^8+o(r^8).
$$

对充分小的正 $r$ 取 $x=\sqrt{-2d}$、$\beta=x/(g\sqrt{B_*})$。于是

$$
\lim_{r\downarrow0}\frac{w(h(r),x)}{x^4} =-\frac14+\frac{2+1/21}{12}=-\frac5{63}.
$$

对每个这样的充分小的 $r$，由连续性，在该温度存在普通迹严格为负的和乐开邻域，对所有 $N$ 有效。这排除了精确站点门普通费米权重逐场非负的说法。Haar 投影后的迹正性与周期反射检验分别涉及不同的运算。

:::

## H.3.2 壁群上的外尔线 {#sec-ou-apph-h16-weyl}

::: {.theorem #thm-ou-apph-h16-weyl title="限制到壁群的外尔线障碍" status="written-proof" proof="pf-ou-apph-h16-weyl" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.3.2, restricted Weyl line" request="https://github.com/the-omega-institute/trureturing-requests/issues/2155"}

在周期 $5^4$ 坐标图上取 $G$ 链，用下述闭合第五步、两个带荷表示共同的 Wilson 质量 $139/40$ 和下述相对体积线定向。删去空间绕回边并匹配时间边界符号，拉回链积分前的壁权重。在两个 Wilson 核都可逆的域上，壁标量的规范特征标平凡。使用 [§7.3.1](ch07-chiral-three-generations.md#sec-ch07-rough-measure) 和[附录 A.9](appendix-a.md#sec-ou-appa-period-five-cartan-readings) 的磁场指数输入，周期自旋下 $\bar{\mathbf5}\oplus\mathbf{10}$ 外尔线在下述两个显式场上对常值圆群的荷分别为 $75$ 与 $300$。生成元为

$$
Y_6=\operatorname{diag}(-2,-2,-2,3,3).
$$

每个荷在相应的连通有隙分支上保持不变。四个方向的自旋符号任意指定，都存在乘积 $G$-Haar 测度为正的开集，其上中心荷非零。非平凡自旋符号的结论来自下文的有限平均，无须把周期指数赋给扭转核。该处标量线与这条外尔线或其对偶之间均无等变同构，即使壁标量处处为正也是如此。

:::

::: {.proof #pf-ou-apph-h16-weyl}

**共同坐标链与相对体积线。**

在周期环面 $(\mathbb Z/5)^4$ 上，坐标链 $U_\mu(n)$ 从 $n+\hat\mu$ 输运到 $n$。先取 $SU(5)$，再限制到分块子群 $G$。自旋符号 $\eta_\mu=\pm1$ 进入坐标平移 $T_\mu$ 的方式是把 $(T_\mu f)(n)=R(U_\mu(n)) f(n+\hat\mu)$ 的右端仅在绕回边上乘 $\eta_\mu$。第五步 $T_5=(T_1T_2T_3T_4)^\dagger$ 包含由此诱导的符号。对 $R=D^*,\wedge^2 D$ 采用[粗糙场计算](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-rough-overlap-index.py)的差分格式。按通常 $x,y,z$ 次序记 Pauli 矩阵为 $X_1,X_2,X_3$，置

$$
\begin{aligned}
\gamma_1&=X_1\otimes I,\quad \gamma_2=X_2\otimes I,\\
\gamma_3&=X_3\otimes X_1,\quad \gamma_4=X_3\otimes X_2,\\
\chi&=\gamma_1\gamma_2\gamma_3\gamma_4,
\end{aligned}
$$

$$
\begin{aligned}
v_\mu&=\gamma_\mu-\frac{1-1/\sqrt5}{4}\sum_{\nu=1}^4\gamma_\nu,\quad v_5=-\sum_{\mu=1}^4 v_\mu,\\
H_R^W&=(5-m_R)\chi\otimes I\\
&\quad{}+\sum_{\mu=1}^5\left(\frac{\chi(v_\mu-I)}2\otimes T_\mu+\mathrm{h.c.}\right).
\end{aligned}
$$

其中 $v_5$ 之前的 $v_\mu$ 公式用于 $\mu\le4$。$m_R=139/40$ 时对角系数为 $61/40$。限于两个厄米核均可逆的域。连续端点矩阵相消，第五条路径也如此，故规范变换通过四分量自旋场的站点表示 $\rho_R(k)$ 交织这些核。

取 $\varepsilon_R=\operatorname{sign} H_R^W$，以格距为单位写 $D_{\rm ov}=1+\chi\varepsilon_R$。则 $\widehat\chi=\chi(1-D_{\rm ov})=-\varepsilon_R$，且

$$
\begin{aligned}
P_R&=(1+\varepsilon_R)/2,\quad Q_R=(1+\chi)/2,\\
D_{\rm ov}P_R&=Q_R D_{\rm ov}.
\end{aligned}
$$

恒等式来自 $\varepsilon_R^2=\chi^2=1$。取相对体积线

$$
\begin{aligned}
\mathscr L&=\bigotimes_R \left[\det\operatorname{im}Q_R\otimes(\det\operatorname{im}P_R)^*\right] , \\
I_R&=\operatorname{rank}Q_R-\operatorname{rank}P_R=-\tfrac12\operatorname{Tr}\varepsilon_R .
\end{aligned}
$$

每种表示 $R$ 贡献一个所示的比。定向与计算中维数之半减正惯性数相同。取对偶使每个荷反号，中性单态的规范特征标平凡。即使秩不相等、零模要求插入源，线也存在。Wilson 隙定义了投影，本身并不保证无质量外尔映射可逆。

对分块链取 $\Lambda=\{0,\ldots,4\}^3$、$N=5$。删去三族空间绕回边，保留其余空间链，对壁取 $v_{j,x}=U_4(x,j)^{-1}$。在不限制隙的分块坐标场上，此满射对全部共同顶点群等变。限制到有隙域，以 $\eta_4=(-1)^{1+\sigma}$ 拉回 $w_\sigma$。删除后空间扭转消失，壁少了绕回方面与跃迁，也没有第五步。内部表示与 $\mathbf{10}\oplus\bar{\mathbf5}\oplus\mathbf1$ 的限制相同，但两个完整自旋模式与成对 Berezin 分解没有选取四分量空间的 $\operatorname{im}P_R$。这个映射既未等同两种作用，也未等同场的分布律。

相互作用本身也区分分块。互换第 $3,4$ 轴，用一个对角符号修正行列式。前述极端自旋词被送到 $Q$ 中有三个一（两个色对与一个弱对进入 $Q$）、$L_{\rm lep}$ 中有一个一的词。夸克与轻子部分的一的总数仍为六和二。系数模缩为 $(3!3!/6!)(1!1!/2!)=1/40$。带符号置换只对词作双射并乘相位，且固定真空。故 $H_{16}|0\rangle$ 已排除自然 $SU(5)$ 延拓下的不变性。

略去 $R$，在图册第 $i$ 个坐标域取 $Q_R,P_R$ 像的标准正交标架 $q_i,p_i$。将最高外积之比按物种张量相乘得 $e_i$。于是 $e_j=e_i\tau_{ij}$，$k e_i(U)=e_j(kU)\alpha_{ji}(k,U)$，其中

$$
\begin{aligned}
\tau_{ij}&=\prod_R\frac{\det(q_i^\dagger q_j)}{\det(p_i^\dagger p_j)},\\
\alpha_{ji}(k,U)&=\prod_R \frac{\det(q_j(kU)^\dagger\rho_R(k)q_i(U))} {\det(p_j(kU)^\dagger\rho_R(k)p_i(U))}.
\end{aligned}
$$

$kU$ 表示时空规范作用。标架变换的合成给出这两条余循环律。等变截面的坐标满足 $s_j=\tau_{ij}^{-1}s_i$、$s_j(kU)=\alpha_{ji}(k,U)s_i(U)$。稳定子上非平凡的特征标迫使截面为零。特别地，不变块上标量权 $e^{i\theta w}$ 按秩差贡献 $e^{i\theta w I_{\rm block}}$。

**为何原中心反例不能直接限制。**

周期[粗糙场计算](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-rough-overlap-index.py)给出的指数 $(2,7)$ 使五次单位根中心指数为 $-2+14\equiv2\bmod5$。虽有 $\zeta^5=1$ 时 $\zeta I_5\in G$，该常值场即使用逐点标架也不能约化到 $G$。否则就有秩三正交投影与所有基点和乐对易。反过来，这样的投影可无关路径地输运，且各点能选行列式为一的适配标架。

为验证失败，从零给轴编号，取原场前三个单项矩阵 $U_i$。第 $j$ 行唯一非零元为第 $\pi(j)$ 列的 $i_{\mathbb C}^{b_j}$，其中 $i_{\mathbb C}^2=-1$。用数字串写出 $(\pi,b)$，

$$
(02143,13202),\quad(34210,11022),\quad(43120,00011)
$$

绕行给出 $U_i^5$。第一绕行的平方 $U_1^{10}$ 的对角为 $(-1,i_{\mathbb C},i_{\mathbb C},-1,-1)$，因为两个对换的相位积为 $i_{\mathbb C}^5$ 与 $i_{\mathbb C}^2$，固定轴贡献 $i_{\mathbb C}^{10}$。这就分开了 $\{1,2\}$ 与其补集。对易投影必与该对的坐标投影及其全部共轭对易。

第二绕行循环置换 $\{0,1,3,4\}$ 并固定 $2$，共轭得到所有 $j\ne2$ 的对 $\{j,2\}$。取交可分出轴 $2$，相减可分出其余各轴，故投影为对角。与第二绕行对易使 $0,1,3,4$ 的对角元相等。因五与三互素，第三绕行仍循环置换 $1,3,2$，又迫使 $2$ 的元素等于 $1,3$ 的元素。标量投影不可能秩为三。

**壁群内的磁场。**

令 $\zeta=e^{2\pi i/5}$，整数向量 $d=(d_1,\ldots,d_5)$ 各项和为零。对角坐标链第 $i$ 轴在四个方向的元素依次为 $1,\zeta^{d_i n_1},1,\zeta^{d_i n_3}$，均给出 $G$ 链。周期自旋下磁荷 $k$ 的标量权在第一平面看到平移

$$
\begin{aligned}
f(n_1,n_2)&\mapsto f(n_1+1,n_2),\\
f(n_1,n_2)&\mapsto \zeta^{kn_1}f(n_1,n_2+1)
\end{aligned}
$$

在 $(n_3,n_4)$ 上同样。$k\ne0\bmod5$ 时，沿方向 2 和 4 作 Fourier 变换得 25 个块。因 $k$ 模五可逆，平移 $n_1,n_3$ 可吸收两个 Fourier 相位。每块在 $\mathbb C^5\otimes\mathbb C^5$ 的每个因子上有移位矩阵与时钟矩阵，第五步为有序积的逆。这恰是[磁场计算](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-magnetic-weyl-index.py)的矩阵，循环移位阶为五，无自旋扭转。

在 $139/40$ 处，带荷的 100 维自旋块对 $k=1,2,3,4$ 的已发表惯性输入依次为 $50-n_+=2,1,1,2$（切点 $\pm1/100$ 的计数相同）。中性块是[附录 A.9](appendix-a.md#sec-ou-appa-period-five-cartan-readings) 的有隙自由周期核。每个自由动量矩阵是 $\chi$ 与 $i\chi\gamma_\mu$ 的实线性组合，这些矩阵都是两两反对易的无迹对合，故符号配对。整盒指数表为（自变量模五）

$$
I(0)=0,\qquad I(\pm1)=50,\qquad I(\pm2)=25.
$$

无迹整数对角生成元 $h$ 的常值变换固定该场。行列式荷为 $\sum_i h_i C_i$，其中

$$
C_i=-I(-d_i)+\sum_{j\ne i} I(d_i+d_j).
$$

这是将对偶权 $-h_i$ 与外平方权 $h_i+h_j$ 分别乘相应指数。对 $d=(1,1,1,-2,-1)$ 记 $x=50,y=25$，前三项各为 $-x+2y+x+0=2y$，第四项 $-y+3x+y=3x$，第五项 $-x+y$。所以

$$
\begin{aligned}
C&=(50,50,50,150,-25),\\
Y_6\cdot C&=-300+450-75=75 .
\end{aligned}
$$

点积用对角元。两次相对读数为 $75,175$，同样给出 $-6(75)+3(175)=75$。总指数为 $(225,250)$，$-225+2(250)=275$ 被五整除。

对电磁方向 $d=(1,1,1,-3,0)$，色项为 $-x+2y+y+x=3y$，第四项 $-y+3y+y=3y$，第五项 $3x+y$。故 $C=(75,75,75,75,175)$，弱差为 $-100$，中心荷为 $300$。指数 $(175,325)$ 再次给出平凡的五次单位根特征标。这是同一磁表的两种嵌入。

**改变自旋结构。**

不必假定周期与扭转指数相同。任取自旋符号 $\eta$ 与上述任一嵌入。对以下 16 种选择，

$$
s_i=\pm1,\qquad \prod_{i=1}^5 s_i=1
$$

在每个负自旋方向的绕回基本链上乘同一个 $\operatorname{diag}(s_i)$，得场 $U_s$。链仍在分块群内。每次改变后都重新构造第五步。

这里所需的核都可逆。取 $\mathbb Q(i,\zeta,\sqrt5)$ 的代数整数环，逆化 $5$，再模去 $2$ 上方的一个素理想（$2$ 非单位且与 $5$ 互素，故存在）。所有平移和伴随的矩阵元均在环内，包括自旋符号、共轭与成对表示，Pauli 矩阵也如此。对 $\mu\le4$，$20(v_\mu-I)$ 的元素被 $2$ 整除，因为 $(1+\sqrt5)/2$ 是代数整数，故 $5(1-1/\sqrt5)=5-\sqrt5$ 属于该环的两倍。求和并计入整数恒等项即得 $v_5$ 的同样结论。伴随系数也有相同整除性。因此 $40H_R^W$ 约化为 $61\chi\otimes I$，由 $\chi^2=I$ 可逆。约化前行列式非零。这只证明有限矩阵有隙，未估计隙的大小或清点符号。

记 $C_\eta(s)$ 为自旋 $\eta$ 在 $U_s$ 上的**中心荷**。$D^*$ 与 $\wedge^2D$ 的权分别看到附加符号 $\xi(s)=s_i$ 与 $s_i s_j$。它们均为 16 元群的非平凡特征标（翻转一个选中和一个未选中的符号），故各有八次取正、八次取负。$\xi=+1$ 时该权看到原自旋 $\eta$ 的平移。$\xi=-1$ 时每个负自旋绕回边上的两个负号相消，平移恰为周期平移。第五条路径也成立。由分块荷的可加性，

$$
\frac1{16}\sum_s C_\eta(s)= \frac12\big(C_\eta(\mathbf1)+C_{\rm per}(\mathbf1)\big).
$$

若 $C_\eta(\mathbf1)\ne0$，恒等符号场本身已是所求见证。若 $C_\eta(\mathbf1)=0$，平均值为 $C_{\rm per}(\mathbf1)/2$，而周期荷为 $75$ 或 $300$，故至少一个 $C_\eta(s)$ 非零。这没有指定原场的扭转指数。

常值圆群 $\exp(i\theta Y_6)$ 的周期为 $2\pi$，固定**每个**分块场。有限有隙投影由预解式积分知光滑，且与该圆群对易。它们在每个固定圆群权空间的秩是连续整数，在连通有隙分支上恒定。隙条件在流形中是开条件，故分支也是开集。带荷例子由此给出包含非对角扰动、乘积 $G$-Haar 测度为正的开集。乘严格正的连续密度后仍成立。这里没有对带符号泛函或另一种 $SU(5)$ 场律赋予概率。取一个特征标非平凡的固定常值旋转，就能排除该分支上处处非零体积元在上述测度下几乎处处等变。任意正整数份相同拷贝只把非零连续荷乘以份数。

由标架方程，平凡标量线到外尔线的等变同构等价于处处非零的等变截面，正向取 $1$ 的像，反向乘该截面即可。用 $w_\sigma$ 乘截面不改变任何一条余循环。取 $t=0$、$N=5$、$a=\beta/5$，让 $\beta$ 超过前述严格阈值。恰在上述带荷背景上，匹配时间符号后连同规范因子的固定链标量严格为正，截面方程却迫使截面为零。用体积元计算的积分值与体积元本身由此分开。

:::

**再固定一个弱二重态会怎样？**

中心固定所有链，却把非零弱向量乘以 $t^3$。故在链与希格斯场组成的场对上，只有 $t^3=1$ 的中心元仍固定一切。沿用上面的周期数值输入，取第二个弱基向量 $e_2$，两个场对的稳定子均为 $(A,\operatorname{diag}((\det A)^{-1},1))$，其中 $A\in U(3)$。色指数减去第四轴指数，依次得到 $50-150=-100$ 和 $75-75=0$。第二个场的链变量中心荷虽为 $300$，平行的二重态却能以公共相位的百次幂补足它。

在第一个场中交换第三、四轴的磁荷，周期中心荷变为 $-425$，模三非零。[场对上的证明](appendix-h-native-higgs-weyl-line.md#pf-ou-apph-native-higgs-weyl-line)用十六个符号场把这个检验推广到每种自旋结构，得到正 Haar 与球面乘积测度的带障碍开集。

另一方面，以 $\delta$ 记四个坐标方向上单位希格斯列的最大输运误差，$\Delta>0$ 记两核的最小绝对谱隙。若 $\delta<1$ 且 $b(\delta)=4\delta(1+\sqrt{1-\delta^2/4})<\Delta$，则 [@thm-ou-apph-native-higgs-weyl-line] 给出光滑等变单位体积元，路径谱隙至少为 $\Delta-b(\delta)$。这包含 $8\delta\le\Delta$ 的等号情形，构造无需数值惯性表。

**手征测度还需要什么？**

建立联合理论需给出共同作用与背景映射，指定边界条件、第五条路径、质量与源场，并用实际轻模投影、零模插入及 Jacobian 作因子分解。补偿线在变换标架后应具有互逆的 $\tau,\alpha$。此时求值配对平凡化张量积，即使两个因子在带荷分支上各自都没有等变单位截面。单凭配对振幅非零，尚不能在退耦后留下独立的光滑局域外尔测度。

[H.4.5](appendix-h-h16-common-sources.md#sec-ou-apph-h16-volumes) 将在同一个 Dirac 场上算出实际的体积元和互逆输运。要把这些变量认作壁上的变量，还得逐项比较插入。[H.4.3](appendix-h-h16-common-sources.md#sec-ou-apph-h16-site-products) 和 [H.4.4](appendix-h-h16-common-sources.md#sec-ou-apph-h16-auxiliary) 分别检验只在单点门后留源和在全部十五层后留源的情形。

具体地，在连通有隙域取分段光滑投影路径 $P_s$，解 $\dot Q=[\dot P_s,P_s]Q$、$Q(0)=I$，此处 $Q$ 表示输运。生成元斜自伴。微分 $P_s^2=P_s$ 得 $P_s\dot P_sP_s=0$ 与 $[[\dot P_s,P_s],P_s]=\dot P_s$，故 $Q(s)^\dagger P_s Q(s)=P_0$。沿回路，最高外积返回的因子为

$$
\det(1-P_0+P_0Q(1)).
$$

按相对线的定向计入参照因子与倒数并相乘。拟用来除去此输运的光滑乘性路径相位必须在**每条**回路上与返回因子相同。反过来，满足此条件时，将一条路径与另一条的逆向拼接，便知输运初始单位再除以相位与路径无关。若相位来自光滑一形式，局部选光滑路径即得光滑单位截面。规范相关端点还须满足规范余循环，包括无穷小规范变分。也须在所提域上证明流与投影的时空局域性。单个有限矩阵的隙不给出与体积无关的局域估计。

这是 Lüscher [6, §§5–6] 在线层次的可积性检验。规范流方程 (5.10) 与回路恒等式 (6.6) 是分开的要求，容许界 (2.1) 涉及 Dirac 算子的一致控制。Yuan [7, §2.1 and Theorem A] 处理的是质量与 Wilson 参数均为一、方面足够小的超立方 Wilson 算子。两组假设都没有在此粗糙五步域上给出测度。仅消掉稳定子荷既未验证全局输运，也未验证局域性。

对上述希格斯场对，[@thm-ou-apph-native-higgs-current-locality] 在 $\delta<2$ 且整条对齐路径有隙时完成这两项检验。按 $\nabla\sigma=i j\sigma$ 取相位 $\exp(-i\int j)$，正谱行列式在分母，规范相关的端点用逆规范变换识别。逐点 Ward 恒等式同时计入边和希格斯方向的变化。若固定 $\delta\le d_*<2$ 与路径谱隙下界 $g>0$，则投影核随两点距离指数衰减，流系数的一阶响应随两支集间距指数衰减，两种界都与体积无关，见[证明第 4、5 节](appendix-h-native-higgs-current-locality.md#pf-ou-apph-native-higgs-current-locality)。

这就回答了[第二问](ch07-chiral-three-generations.md#prob-ou-ch07-chiral-selection)中有限动力学壁的时间正则化问题。障碍针对指定域上的指定重叠线。改变域、边界 Wilson 问题或引入随规范变换的互补扇区，都需重新比较并由动力学证明哪些模仍轻。带荷镜像退耦、相对论性连续极限与洛伦兹对称性、三代的唯一选择及物理截止仍待解决。上述有限论证未用黎曼猜想。全书仍为模型内 4/4（MODEL），第一性原理 0/4。

## H.3.3 来源与适用范围 {#sec-ou-apph-h16-sources}

[H.7 的正规态问题](appendix-h-native-gauss-finite-energy.md#sec-ou-apph-native-gauss-result)沿用 H.3.1 在所有顶点的高斯投影原理。在六点格盒中，除七条量子链路与完整的 192 模壁外，另把六个固定半径的希格斯取向量子化。各点的圆球拉普拉斯算子与链路 Casimir 共同度量制备的动能代价。这项运动学假设不改变本节的哈密顿量 $H$ 或投影热迹。

模型与有限数据见[第七章](ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability)和[附录 A.9](appendix-a.md#sec-ou-appa-period-five-cartan-readings)。其中[粗糙重叠指数](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-rough-overlap-index.py)给出场、差分格式和纤维惯性，[磁场外尔指数](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-magnetic-weyl-index.py)给出磁块、惯性和稳定子权。

1. M. Lüscher, R. Narayanan, P. Weisz and U. Wolff, [The Schrödinger functional — a renormalizable probe for non-abelian gauge theories](https://arxiv.org/abs/hep-lat/9207009), §4.2，纯规范转移与投影。
2. B. K. Driver and B. C. Hall, [Yang–Mills theory and the Segal–Bargmann transform](https://arxiv.org/abs/hep-th/9808193), §6，紧群热分布。
3. F. Palumbo, [The transfer matrix with Kogut–Susskind fermions](https://arxiv.org/abs/hep-lat/0208005), (20)–(22)，相干态分解与重叠。这里只用恒等式，与味基作用无关。
4. L. Birke and J. Fröhlich, [KMS, etc.](https://arxiv.org/abs/math-ph/0204023), §3.1，热格林函数反射。
5. V. A. Zagrebnov, [Trotter–Kato product formulae in Dixmier ideal](https://arxiv.org/abs/1812.11411), §4，乘积估计的提升。
6. M. Lüscher, [Weyl fermions on the lattice and the non-abelian gauge anomaly](https://arxiv.org/abs/hep-lat/9904009), §§2, 5–6, 8。
7. X.-B. Yuan, [Anomaly cancellation and the existence of gauge-invariant Weyl measures on the lattice](https://arxiv.org/abs/2612.01398v1), §2 与定理 A。
