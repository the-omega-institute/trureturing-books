# 十六槽壁的不变配对磁响应 {#sec-ou-apph-h16-invariant-magnetic-response}

固定的不变配对探针，怎样改变《OMEGA 统一》第七章 §7.3.4 与附录 H.3.1 中具有独立磁耦合的动力学壁的磁化率？混合响应在**跳跃二阶为正且非零**。三维体相中，未经颜色归一化的夸克系数大于轻子系数，而夸克系数除以三后小于轻子系数。下文完整书面证明包含电通量中间态、每个顶点的 Gauss 投影、连通能量扣除及一致解析余项。这是给定模型内的条件结果（`MODEL / ARGUED`），没有 Lean 验证。

机制是磁方格一条边上的一次跳跃及其逆跳跃。磁插入暂时将跳跃表示与规范群的定义表示融合；融合通道的 Casimir 差在连通扣除后仍保留。不变探针降低相关奇物质激发的代价，从而增大磁化率。该效应既不来自冻结链路方格系数，也不来自外源希格斯响应。

## 1. 模型、物理空间与结果

下列书籍引用 [1]–[3] 均使用不可变版本 `9cb78a256660f0bd80f0ea5c714223d8ff272743`。令 $\Lambda$ 为 $\mathbb Z^3$ 的非空有限开矩形子集，$n=|\Lambda|$，最近邻边集为 $E$，基本方格集为 $\mathcal P$，每条边及每个方格各计一次。允许边长为一。边 $xy$ 取向为 $y=x+\hat\imath$，$U_{xy}$ 从 $y$ 输运到 $x$，反向使用其逆。

令

$$
G_6=S(U(3)\times U(2)),\quad D=V\oplus W=\mathbb C^3\oplus\mathbb C^2,
\quad R_{16}=\Lambda^2D\oplus D^*\oplus\mathbf1,
\quad L=R_{16}\otimes I_2.
\tag{1}
$$

格点 Fock 空间有 32 个模式。格点按字典序排列，再依次排列槽 $(Q,u^c,d^c,L_{\rm lep},e^c,\nu^c)$，维数为 $(6,3,3,2,1,1)$，最后排列自旋 0,1。槽内采用原递增坐标外积基或对偶基。产生为外乘，湮灭为其伴随。写成

$$
\begin{split}
A&=\sum_{s\in\{0,1\}^{16}}T_6(s_1,\ldots,s_{12})T_2(s_{13},\ldots,s_{16})
           \prod_{i=1}^{16}c_{i,s_i}^\dagger,\\
T_m(s)&=\mathbf1_{|s|=m}K_m(-1)^r r!(m-r)!,\qquad
r=\sum_{i=1}^{m}s_i,\quad K_6=36,\quad K_2=1.
\end{split}
\tag{2}
$$

乘积按递增次序排列。定义 $H_{16}=-g(A+A^\dagger)$ 及

$$
\begin{split}
H_a(\lambda,b,t)&=\frac{u^2}{2}\sum_{e\in E}C_{2,e}
  +\sum_x H_{16,x}+t\sum_{e\in E}h_e-b\sum_{p\in\mathcal P}W_p
  +\lambda\sum_x Q_{a,x},\\
h_{xy}&=c_x^\dagger L(U_{xy})c_y+c_y^\dagger L(U_{xy})^\dagger c_x,
\qquad W_p=\operatorname{ReTr}_D U_p.
\end{split}
\tag{3}
$$

这里 $b$ 与 $u$ 独立，尤其求导并非沿 $b=u^{-2}$ 进行。绑定约定中的加法常数 $5/u^2$ 不在本模型内。计算响应前固定

$$
B=56435097600,\quad e_0=\sqrt{B/2},\quad g=1/e_0,\quad
\epsilon=1,\quad u^2=10/3,\quad
\Delta=\Delta_0=\frac{1}{1+1/\sqrt2},\quad \rho=2^{-18}\Delta.
\tag{4}
$$

这些是无量纲 MODEL 能量单位。GUT 归一化的最小非零 Casimir 为 $3/5$，因此单链路电谱隙为一，未对物理观测作拟合。

限制前的 Hilbert 空间为

$$
\mathcal H_\Lambda=L^2(G_6^E,dU;\mathcal F_\Lambda),\qquad
\mathcal F_\Lambda=\Lambda^\bullet\!\bigoplus_x\mathbb C^{32},
\tag{5}
$$

每条链路使用概率 Haar 测度。对顶点变换 $k$，采用作用
$\mathcal R(k)f(U)=\Gamma(\bigoplus_xL(k_x))f(k^{-1}U)$。
正交投影

$$
P_G=\int_{G_6^\Lambda}\mathcal R(k)\,dk
\tag{6}
$$

包含每个边界顶点。(3) 的物理定义域为
$P_G\operatorname{Dom}K$，其中 $K=(u^2/2)\sum C_{2,e}$。在 Peter–Weyl 本征基中，$\operatorname{Dom}K$ 由权重 $1+K^2$ 下平方可和的系数序列组成，有限本征向量和构成核。实参数下，(3) 的其他项均为有界 Hermitian 乘法算子，故 (3) 在该域上自伴，且有紧预解算子。下文定义的探针也保持物理空间。

令 $E_a^\Lambda(\lambda,b,t)$ 为最低物理能量，并固定每格胞约定

$$
e_a^\Lambda=E_a^\Lambda/n,\qquad
\chi_{B,a}^\Lambda=-\partial_b^2 e_a^\Lambda,\qquad
\Gamma_a^\Lambda(t)=-\partial_\lambda\partial_b^2e_a^\Lambda(0,0,t).
\tag{7}
$$

下标 $a$ 区分微分探针；置 $\lambda=0$ 后，两个通道的 Hamilton 算子及真空相同。固定盒上，先取 $\beta\to\infty$，由**普通物理迹** $\operatorname{Tr}_{P_G\mathcal H}e^{-\beta H_a}$ 得到 (7)，不插入宇称。

::: {.theorem #thm-ou-apph-h16-invariant-magnetic-response title="不变配对磁化率" status="written-proof" proof="pf-ou-apph-h16-invariant-magnetic-response" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Invariant-pair magnetic response on the sixteen-slot wall, sections 1-7, equations (1)-(45)" request="https://github.com/the-omega-institute/trureturing-requests/issues/4753"}
对固定输入 (4) 下的模型 (1)–(6)，使用下文定义的探针 (12)。在每个上述有限盒上，实参数 $|t|,|b|,|\lambda|\le\rho$ 对应简单且有隙的物理基态；其能量 $E_a^\Lambda$、秩一 Riesz 投影及真空分量为一的本征向量，在复多圆盘的某邻域内全纯延拓。归一化向量在实参数上为实解析。在三个边长均趋于无穷的矩形穷竭中，能量密度 $e_a^\Lambda=E_a^\Lambda/n$ 及 (7) 中的有限次标量导数具有有限体相极限，在多圆盘内部局部一致收敛，极限全纯。对实参数，每个固定有界局部可观测量的基态期望也收敛；这给出局部可观测量代数的范数闭包上的态，收敛拓扑是逐个可观测量的点态（弱-*）收敛。这里全纯体相能量指密度及其标量导数，不指总能量或无限体积向量的范数全纯极限。对实数 $|t|\le2^{-20}\Delta$，令 $v=|t|/\rho$，则

$$
\begin{split}
\Gamma_\nu(t)&=\gamma_\nu t^2+R_\nu(t),\\
\Gamma_u(t)&=\gamma_u t^2+R_u(t),\\
|R_a(t)|&\le \frac{2\Delta}{\rho^3}\frac{v^4}{1-v^2},\\
\gamma_\nu&=\frac{272183505745904}{3814312270348125},\\
\gamma_u&=\frac{150878930780556089629950743}{2034953625773747644209090000}.
\end{split}
\tag{8}
$$

(8) 的夸克探针包含全部三色，包括 $Q_u$ 中的颜色交叉项。每色读数按定义为 $\Gamma_u/3$，系数为 $\gamma_u/3$；并非删除交叉项后重新计算。精确有理比较给出

$$
\gamma_\nu>2^{-10},\quad \gamma_u/3>2^{-10},\quad
\gamma_u-\gamma_\nu>2^{-10},\quad
\gamma_\nu-\gamma_u/3>2^{-10}.
\tag{9}
$$

特别地，在整个非空双侧去心区间

$$
0<|t|\le2^{-96}\Delta,
\tag{10}
$$

内有

$$
\Gamma_u(t)>\Gamma_\nu(t)>\Gamma_u(t)/3>0,
\qquad |R_a(t)|<2^{-60}t^2.
\tag{11}
$$

(11) 中各单通道相对误差小于 $2^{-50}$，差值误差小于 $2^{-59}t^2$。此小区间是证明的充分区域，不是选出的跳跃尺度。预先声明的较宽跳跃与磁参数区域仍位于解析域内；(8) 控制其误差，但 (11) 不断言整个较宽区域均有这些符号。

有限盒上，(8) 的首项系数乘以 $|\mathcal P|/(3n)$，绝对余项界不变。无方格的盒满足 $\Gamma_a^\Lambda\equiv0$。第 6 节对所有含方格的盒给出与体积无关的正符号区间。

:::

::: {.proof #pf-ou-apph-h16-invariant-magnetic-response}

## 2. 固定的不变探针 {#sec-ou-h16-magnetic-probe}

令 $\varepsilon=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$。分别取单位输入 $y_\nu=1$ 或 $y_u=1$，其余 Yukawa 耦合及 Majorana 项为零，定义

$$
\begin{split}
X(\phi)&=(\varepsilon\bar\phi,\phi)\operatorname{diag}(y_\nu,y_e)
 \ \oplus\ ((\varepsilon\bar\phi,\phi)\operatorname{diag}(y_u,y_d)\otimes I_3),\\
S(\phi)&=\begin{pmatrix}0&X(\phi)\\X(\phi)^T&0\end{pmatrix},\qquad
D(\phi)=(PS(\phi)P^T)\otimes\varepsilon_{\rm spin},\\
F^\dagger(\phi)&=\tfrac12\sum_{ij}D_{ij}(\phi)c_i^\dagger c_j^\dagger,
\qquad O(\phi)=F^\dagger(\phi)+F(\phi),\\
Q_a&=\sum_{\phi\in\{(1,0),(i,0),(0,1),(0,i)\}}O_a(\phi)^2.
\end{split}
\tag{12}
$$

带符号酉映射 $P$ 正是 [3，H.6.1] 的原映射：

| 谱坐标 | 壁槽中的像 |
|---|---|
| $Q$ 中的 $f_a\otimes e_i$ | $e_i\wedge f_a$ |
| 反上夸克颜色 1,2,3 | $e_2\wedge e_3,e_3\wedge e_1,e_1\wedge e_2$ |
| 反下夸克颜色 $i$ | $e_i^*$ |
| 轻子列 $z$ | 弱对偶基中的 $\varepsilon z$ |
| 正电子 | $f_1\wedge f_2$ |
| 反中微子 | $1$ |

特别地，$e_3\wedge e_1=-e_1\wedge e_3$。(12) 使用转置而非伴随。一个跨槽项产生
$B_{ab}^\dagger=c_{a0}^\dagger c_{b1}^\dagger-c_{a1}^\dagger c_{b0}^\dagger$，且 $\|B_{ab}^\dagger|0\rangle\|^2=2$。保留两种自旋，不除以配对、颜色或槽数。

定义表示块、对偶及两个交替体积张量给出合同恒等式 $D(W(k)\phi)=L(k)D(\phi)L(k)^T$。$W(k)$ 在 $\mathbb C^2$ 的底层实 Euclid 空间上保持范数。因此，共轭以实正交矩阵旋转 (12) 的四个算子。即使这些算子彼此不对易，平方求和仍恰给出 $\Gamma(L(k))Q_a\Gamma(L(k))^\dagger=Q_a$。故 $Q_a$ 是有界、正、规范不变的偶算子。

除上述带符号坐标变换外，对 $a=\nu$，令 $B_j^\dagger$ 为连接弱坐标 $j$ 与右中微子槽的配对。对 $a=u$，令其为连接该弱坐标与相应反上夸克颜色的三个颜色配对之和。实、虚极化给出精确恒等式

$$
Q_a=2\sum_{j=1}^{2}\{B_j^\dagger,B_j\}.
\tag{13}
$$

(13) 中所有改变配对数的项抵消。特别地，$[Q_a,N]=0$。单色时 $\|O(\phi_A)\|\le2$；三色时，对三个不交的偶配对项应用三角不等式，至多为六。因此

$$
\|Q_\nu\|\le16,\qquad \|Q_u\|\le144.
\tag{14}
$$

只加入微分标记 $\lambda\sum Q_a$，并在物理读数 (7) 中将其置零。

## 3. 标记怎样改变相互作用物质相关

[1，§7.3.4；2，占据块] 给出的精确格点真空及单元素激发陈述为

$$
v=A|0\rangle/\sqrt B,\qquad
\omega=(|0\rangle+\sqrt2v+|32\rangle)/2,\qquad
H_{16}\omega=-2\omega,
\tag{15}
$$

每个 $c_i\omega,c_i^\dagger\omega$ 均为 $H_{16}+2$ 的本征向量，能量为一、范数平方为 $1/2$。例如，单元素展平的约化密度本征值为 $1/2$，且
$c_i^\dagger\omega=(w_i+Aw_i/\sqrt{B/2})/2$，其中 $w_i=c_i^\dagger|0\rangle$。分子中的两个向量由 $A+A^\dagger$ 以系数 $\sqrt{B/2}$ 交换，遂证该陈述。粒子–空穴共轭给出湮灭版本。同一原占据块谱给出 (4) 的格点谱隙 $\Delta$；这是格点 Hamilton 算子谱隙，不是 Wilson 谱隙。

记 $q_a=\langle\omega,Q_a\omega\rangle$。对表示 $r$ 中的一个模式，定义归一化奇通道斜率

$$
k_{ar}=2\langle\omega,c_iQ_a c_i^\dagger\omega\rangle-q_a.
\tag{16}
$$

规范与自旋不变性使其在每个不可约物种内与具体模式无关。其值为

| 探针 | $q_a$ | $k_{aQ}$ | $k_{au^c}$ | $k_{ad^c}$ | $k_{aL}$ | $k_{ae^c}$ | $k_{a\nu^c}$ |
|---|---:|---:|---:|---:|---:|---:|---:|
| $\nu$ | 10 | 0 | 0 | 0 | $-3$ | 0 | $-6$ |
| $u$，全部三色 | 26 | $-7/3$ | $-14/3$ | 0 | 0 | 0 | 0 |

直接推导如下，并保留可能的颜色交叉项。在含 $2m$ 个槽的括号中，(2) 是两个对称自旋 $j=m/2$ 的自旋单态。共有 $\binom mr^2$ 个字串，振幅正比于 $(-1)^rr!(m-r)!$，故 $m+1$ 个配对的对称自旋权态具有相同范数。单态恒等式给出 $\langle J_1\cdot J_2\rangle=-j(j+1)$。每个半区内的置换对称性遂使跨半区槽对满足 $\langle s_a\cdot s_b\rangle=-j(j+1)/m^2=-(m+2)/(4m)$。因此它在 $v$ 中的自旋单态概率为

$$
\lambda_m=\frac14-\langle s_a\cdot s_b\rangle
 =\frac{m+1}{2m},\qquad \lambda_2=3/4,\quad\lambda_6=7/12.
\tag{17}
$$

对其中一对，令 $Q_{ab}=2\{B_{ab}^\dagger,B_{ab}\}$。CAR 给出

$$
Q_{ab}=4B_{ab}^\dagger B_{ab}+4-2N_a-2N_b.
\tag{18}
$$

其在空态或全满态上的期望为四，在 $v$ 上为 $8\lambda_m$。若 $f_i=c_i+c_i^\dagger$ 翻转任一槽中的一个模式，则每个翻转后的空／满分量的期望为二。在四维单占据自旋子空间上，$f_iQ_{ab}f_i$ 的压缩恰为 $2I$：翻转的槽为空或双占据，对角配对占据分别为零或一，自旋交换项在这些占据扇区间没有矩阵元。结合 (15) 的权重 $1/4,1/2,1/4$ 得

$$
\langle f_iQ_{ab}f_i\rangle-\langle Q_{ab}\rangle=-4\lambda_m.
\tag{19}
$$

粒子–空穴反酉将每个实极化 $O$ 变为 $-O$，固定 $Q_a$，并固定简单基态线。$c_iQ_ac_i$ 与 $c_i^\dagger Q_ac_i^\dagger$ 改变粒子数二，在扇区相差十六的 (15) 中期望为零。因此 (16) 等于 $\langle f_iQ_af_i\rangle-q_a$。每个左槽属于 (13) 中一对，每个活跃右槽属于两对。配对之外的模式与偶算子 $Q_{ab}$ 对易，贡献为零。

不同颜色的交叉项在 (13) 中移动四个不同槽的占据。单模式翻转后，待求矩阵元的两侧至少仍有三个槽占据不同。因此，在 (15) 的空、全满及每槽一粒子分量中，以及单次翻转之后，它们的期望均为零。这里保留交叉项算子，只证明其对 (16) 的贡献为零。$\nu$ 有两个对角配对，$u$ 有六个，故 $q_\nu=2(2+4\lambda_2)=10$、$q_u=6(2+4\lambda_6)=26$。(17)–(19) 给出包含全部自旋的表格。

为后文所用，令 $\omega_\lambda$、$E_s(\lambda)$ 分别为带标记的单格点基态向量及能量，$D_\lambda=H_{16}+\lambda Q_a-E_s(\lambda)$。正常相关在每个不可约物种上为标量：

$$
G_{ar}(\tau,\lambda)=
\langle\omega_\lambda,c_i e^{-\tau D_\lambda}c_i^\dagger\omega_\lambda\rangle,
\qquad \tau\ge0.
\tag{20}
$$

格点粒子–空穴反酉可取为 $\Theta c_i\Theta^{-1}=c_i^\dagger$。反转十六个产生算子的符号是 $(-1)^{120}=1$，故 (2) 变为 $A^\dagger$；反转两个产生算子则给出上文 $O$ 的负号。因此实 $\lambda$ 下 $H_{16}+\lambda Q_a$ 不变。其简单基态线固定，产生与湮灭相关相等，特别是占据仍为二分之一。规范与自旋不变性还使不等价物种间所有非对角二点函数为零。全局对称 $e^{2\pi iN_{\rm total}/16}$ 与带标记格点及所有跳跃对易，迫使改变粒子数二的所有二点反常期望消失。因此，即使在带标记理论中，同方向的两跳也不能产生额外反常通道。

零标记时，(20) 中指数两侧的向量都在能量一的本征空间。两个端点向量的导数合起来给出
$e^{-\tau}\partial_\lambda\langle c_ic_i^\dagger\rangle=0$。
中间 Duhamel 插入为
$-\tau e^{-\tau}\langle c_i(Q_a-q_a)c_i^\dagger\rangle$。因此

$$
G_{ar}(\tau,0)=\tfrac12e^{-\tau},\qquad
\partial_\lambda G_{ar}(\tau,0)=-\tfrac{k_{ar}}2\tau e^{-\tau}.
\tag{21}
$$

这包含相互作用基态向量的微扰；换成空 Fock 真空就不能得到 (21)。任意恰含两个跳跃插入的图，其物质因子是跳跃间隔上两个此类正常相关的乘积。其标记导数，恰等于将奇端点总能量 $2$ 替换为 $2+2k_{ar}\lambda$ 后取一阶导数，并未作对所有 $\lambda$ 成立的单极点近似。

## 4. 电表示融合与连通方格计算

在覆盖群 $SU(3)\times SU(2)\times U(1)$ 上，以颜色最高权 $(p,r)$、弱最高权 $\ell$ 及荷 $q=6Y$ 标记不可约表示。商群条件为
$2(p+2r)+3\ell+q\equiv0\pmod6$。[1,2] 的 Casimir 为

$$
C_2=\frac{p^2+pr+r^2+3p+3r}{3}
       +\frac{\ell(\ell+2)}4+\frac{q^2}{60},
\qquad \delta_r=\tfrac53 C_2(r).
\tag{22}
$$

六个物质物种的 $(d_r,q_r,\delta_r)$ 依次为

$$
(6,1,7/2),\ (3,-4,8/3),\ (3,2,7/3),\
(2,-3,3/2),\ (1,6,1),\ (1,0,0).
\tag{23}
$$

磁定义表示的两个直和分量是 $s=V$ 与 $s=W$，其中
$\delta_V=7/3$、$\delta_W=3/2$。令

$$
A_r=2+\delta_r,\qquad L_s=4\delta_s,
\qquad d_{r,s,R}=\delta_R-\delta_r-\delta_s,
\qquad w_{r,s,R}=\frac{d_R}{d_rd_s}.
\tag{24}
$$

有向 $s$ 环的能量为 $L_s$、范数为一，在 $W_p$ 中的振幅为 $1/2$。表示 $r$ 的有向跳跃范数平方为 $d_r/2$，已含两个自旋副本及两个半占据。因此，指定跳跃与环的同时插入具有范数平方 $d_r/8$。

若跳跃边属于该方格，其余三边保持环表示，共享边则分解为 $r\otimes s$ 或 $r\otimes\bar s$。其余三条链路上的 Peter–Weyl 正交性，使共享边的两个表示指标保留最大混合密度。因此直和分量 $R$ 中的范数平方为其维数除以 $d_rd_s$，即 $w_{r,s,R}$。等价地，用正交归一 Clebsch–Gordan 等距映射展开矩阵系数乘积，再对两个指标的范数求和；投影到 $R$ 的迹为 $d_R$。中间能量为

$$
Z_{r,s,R}=2+3\delta_s+\delta_R=A_r+L_s+d_{r,s,R}>0.
\tag{25}
$$

所用张量积均无重数。相关有限数据如下，每项为 $(w,d)$。正负列指 $s$ 或 $\bar s$，不表示改变耦合。

| $r$ | $s$ | $r\otimes s$ | $r\otimes\bar s$ |
|---|---|---|---|
| $L$ | $V$ | $(1,1/3)$ | $(1,-1/3)$ |
| $L$ | $W$ | $(1/4,-3),(3/4,1/3)$ | $(1/4,-2),(3/4,4/3)$ |
| $Q$ | $V$ | $(2/3,1),(1/3,-7/3)$ | $(1/9,-13/3),(8/9,2/3)$ |
| $Q$ | $W$ | $(1/4,-7/3),(3/4,1)$ | $(1/4,-8/3),(3/4,2/3)$ |
| $u^c$ | $V$ | $(1/9,-4),(8/9,1)$ | $(2/3,2/3),(1/3,-8/3)$ |
| $u^c$ | $W$ | $(1,-2/3)$ | $(1,2/3)$ |

例如 $\bar3\otimes3=1\oplus8$、$3\otimes3=6\oplus\bar3$、$2\otimes2=1\oplus3$，Casimir 分别为 $0,3$、$10/3,4/3$ 及 $0,2$。加入 (22) 的交叉荷项 $q_rq_s/30$ 即得此表。每列权重和为一；两列的一阶 $d$ 矩之和为零，因为非阿贝尔生成元迹为零，共轭磁荷则反转阿贝尔交叉项。惰性表示的每个 $d$ 都为零，故此阶连通磁效应恰为零。

计算基态能量中 $t^2b^2$ 的系数。令 $\Omega$ 为格点真空与链路常函数的乘积，$R=(H_0-E_0)^{-1}(1-|\Omega\rangle\langle\Omega|)$。对真空期望为零的非对角微扰 $V_0$，四阶系数为

$$
-\langle V_0RV_0RV_0RV_0\rangle
  +\langle V_0R^2V_0\rangle\langle V_0RV_0\rangle.
\tag{26}
$$

将真空分量归一为一的本征向量展开即可得到：二阶能量为 $-\langle V_0RV_0\rangle$，非真空部分的三阶修正同时包含三次 $-RV_0$ 作用，以及能量修正乘 $-R^2V_0$。因此 (26) 含有符号准确的连通归一化项。取 $V_0=t\sum h_e-b\sum W_p$。

两条不同跳跃边至少留一个奇物质宇称端点，故无贡献。两个不同方格会在某条未被其他插入饱和的边上留下链路表示，Haar 正交性使该项为零。若重复跳跃边位于重复方格之外，则该跳跃的物质–链路子系统与四个磁链路因子不交，能量相加，混合连通系数为零。这是限制前乘积 Hilbert 空间中的陈述；第 5 节证明其基态分支恰为物理分支。它没有将 Gauss 投影迹拆成彼此无关的带荷迹。

剩下只需固定一组相接的边与方格，并指定跳跃方向及磁表示取向。(26) 第一项中的次序 $TTWW$、$WWTT$ 为零：在电真空处，外侧 $TRT$ 对的物质真空压缩是其链路的常函数，因为对两个收缩表示指标求和得到 $\operatorname{Tr}r(U)^\dagger r(U)=d_r$；中央约化预解算子湮灭此真空。其余四种次序的外分母为
$A_r^{-2},L_s^{-2},(A_rL_s)^{-1},(A_rL_s)^{-1}$，中间分母为 $Z_{r,s,R}^{-1}$。$T$ 与 $W$ 对易，故四个中间向量均为 $TW\Omega$，没有额外相对 CAR 符号。其和加上 (26) 的第二项得到

$$
\frac{d_r}{8}\frac{A_r+L_s}{A_r^2L_s^2}
 \left[1-(A_r+L_s)\sum_R\frac{w_{r,s,R}}{Z_{r,s,R}}\right].
\tag{27}
$$

两个跳跃方向及两个环取向合起来，使 $r\otimes s$ 与 $r\otimes\bar s$ 两列各出现两次。使用

$$
S\left(1-S\sum_R\frac{w_R}{S+\eta_R}\right)
 =\sum_Rw_R\eta_R-\sum_R\frac{w_R\eta_R^2}{S+\eta_R},
\qquad S=A_r+L_s.
\tag{28}
$$

这里 $\eta_R=d_{r,s^\sigma,R}$ 是 Casimir 差，而非表示维数。一阶矩在两列之间抵消。因此，每组相接边与方格、每个物质表示及磁直和分量的完整系数为

$$
c_{rs}(A_r)=-\frac{d_r}{4L_s^2 A_r^2}
  \sum_{\sigma=\pm}\sum_{R\subset r\otimes s^\sigma}
       \frac{w_{r,s^\sigma,R}\,d_{r,s^\sigma,R}^{\,2}}{A_r+L_s+d_{r,s^\sigma,R}}.
\tag{29}
$$

只要所列某个 Casimir 差非零，此系数就严格为负。特别地，以冻结分母替换电中间能量会破坏此计算。

恰有两跳时，唯一物质相关是各端点上两跳之间的 (20)。(21) 表明其标记导数为 $2k_{ar}\partial_{A_r}$。积分 (26) 的时间有序形式也给出同一结果：标记乘上奇态传播总时间，对应每个奇态分母的导数。因此它微分 (29) 中 $A_r$ 的**所有**出现位置，包括扣除项，而非选定的单个预解算子。定义正数

$$
\mathcal T_{rs}=\frac1{L_s^2}
 \sum_{\sigma,R}w_{r,s^\sigma,R}d_{r,s^\sigma,R}^{\,2}
 \left[\frac{2}{A_r^3 Z_{r,s^\sigma,R}}
       +\frac{1}{A_r^2 Z_{r,s^\sigma,R}^2}\right].
\tag{30}
$$

由于 $-\partial_b^2$ 提供因子 $-2$，每组关联的 $\lambda$ 微分磁化率系数为

$$
-d_r k_{ar}\mathcal T_{rs}.
\tag{31}
$$

有限盒共有 $4|\mathcal P|$ 组边–方格关联，体相每格胞十二组。结合 (16)、(23)、(31) 得

$$
\gamma_\nu=72(\mathcal T_{LV}+\mathcal T_{LW}),\qquad
\gamma_u=168(\mathcal T_{QV}+\mathcal T_{QW}+\mathcal T_{u^cV}+\mathcal T_{u^cW}).
\tag{32}
$$

第一个表达式中只有 Casimir 差为零的 $\nu^c$ 消失。有限和为

| $r$ | $\mathcal T_{rV}$ | $\mathcal T_{rW}$ |
|---|---:|---:|
| $L$ | $98766/9365400625$ | $30820072/31431602475$ |
| $Q$ | $3929177163962/56126226083956875$ | $232062066568/1232794609880625$ |
| $u^c$ | $34194007/268673820800$ | $9959/178428600$ |

代入即证明 (8)–(9) 的系数与比较。这是在相互作用模型中完全饱和的物理能量计算。固定完整表示 $r$ 的有向跳跃算子对内部指标求和后，本身规范不变，因为两个物质端点随链路一起变换。磁环也不变；自由预解算子及电表示投影与所有顶点变换对易。因此其乘积及从 $\Omega$ 出发的中间向量始终位于 Gauss 不变空间。孤立开链路矩阵元只在保留两个物质端点及两个磁插入的偶跳跃收缩内部使用。

## 5. 带标记动力学模型的一致解析域

一致控制必须包含链路 Hilbert 空间及新增标记。下面显式给出。支撑块对易产生算子方法及计数来自 [2，“激发支撑”“接触格点的项的计数”及“冻结链路与强电场的总谱隙”]。这里重述所需论证，并代入改变后的微扰，不把有限维量子比特稳定性定理类推到转子。

每个格点及每条链路各取一个因子。自由能量平移 $2n$ 后为
$D_f=\sum_x(H_{16,x}+2)+K$。各因子都有简单真空及至少为 $\Delta$ 的谱隙。因子数至多为 $n_f=n+|E|\le4n$。令 $P_S$ 投影到恰在因子集 $S$ 上激发的态，则
$D_f|_S\ge |S|\Delta$。链路因子不分级；格点宇称为通常 CAR 宇称。对偶向量 $v_S\in P_S\mathcal H$，令 $L_S(v_S)=|v_S\rangle\langle\Omega_S|$，依分级张量约定在旁观因子上延拓为恒等。支撑重叠的产生算子乘积为零；不交的偶产生算子对易。令

$$
C=\sum_{S\ne\varnothing}L_S(v_S),\qquad
\|v\|_* =\max_i\sum_{S\ni i}|S|\|v_S\|.
\tag{33}
$$

对至多作用于 $m$ 个因子的相互作用，使用局部列范数
$b_X\ge\max_I\sum_T\|P_TV_XP_I\|$，并令
$J=\max_i\sum_{X\ni i}b_X$。不交旁观因子上的块投影为偶；将 $X$ 的因子移到前方是酉分级置换。因此下列界不沿字典序路径添加额外字串：

| 项 | 接触因子数 | 列界 |
|---|---:|---:|
| $t h_e$ | 两个格点及一条链路 | $8\cdot32|t|=256|t|$ |
| $-bW_p$ | 四条链路 | $16\cdot5|b|=80|b|$ |
| $\lambda Q_{a,x}$ | 一个格点 | $2\cdot144|\lambda|=288|\lambda|$ |

第一行中，单粒子键矩阵的本征值 $\pm1$ 各有 32 重，故逐点 $\|h_e\|=32$，积分不会增大乘法算子范数。其三个因子至多有八种真空／激发输出块选择，各块由完整范数控制。另两行同理由十六或两种输出选择、$|W_p|\le5$ 及 (14) 得到。每边至多属于四个方格。因此在整个半径 $\rho$ 的闭多圆盘上，

$$
J\le\max\{1536|t|+288|\lambda|,\ 256|t|+320|b|\}
 \le1824\rho<\Delta/128.
\tag{34}
$$

这些估计允许每项各自具有任意复系数，只需满足相同模界。取 $m=4$、$R_*=1/32$。一个相互作用与产生算子的迭代对易子至多含 $2m$ 个产生算子：相互作用每一侧的支撑须不交，且各自须接触原相互作用支撑。若某个不接触，对易性可将其移到最内侧，使该对易子为零。对接触固定因子的项求和，控制函数为

$$
F_m(r)=\sum_{j=0}^{2m}(1+j/m)\frac{(2mr)^j}{j!}.
\tag{35}
$$

具体地，位于相互作用内的锚点，在乘对易子因子 $2^j/j!$ 前耗费 $J(mr)^j$。位于 $j$ 个产生算子之一的锚点耗费 $Jjr(mr)^{j-1}$，因为对接触该产生算子的相互作用求和，耗费已计入 (33) 的支撑大小。这是 (35) 的两项。对一个产生算子因子作望远镜差分，得到 Lipschitz 控制函数 $JF_m'(r)$。

求解激发方程

$$
v_S=-(D_f|_S)^{-1}P_Se^{-C}V_{\rm pert}e^C\Omega.
\tag{36}
$$

自由逆的代价为 $1/(|S|\Delta)$。在 $R_*$ 处，
$F_4(R_*)=11444385/8388608<3/2$，且 $F_4'(R_*)<14$。由于关联真空列的非真空部分界至多为 $J$，球内与压缩映射判据由下式成立：

$$
\frac{JF_4(R_*)}{\Delta}<\frac{3}{256}<\frac1{32},\qquad
q_*:=\frac{JF_4'(R_*)}{\Delta}<\frac{14}{128}<1.
\tag{37}
$$

一致迭代给出唯一不动点，且对所有有界微扰系数全纯依赖。有限盒上，即使链路空间无限维，支撑块数仍有限。(36) 右侧在每个自由块的图范数中收敛，因为经 $D_f$ 作用后是有界且收敛的非线性真空列。因此每个产生算子插入的向量均在自由定义域内。它与 $D_f$ 的对易子是插入 $D_fv_S$ 的有界有限秩局部映射；从乘积本征向量核取闭包即证保持定义域。由支撑重叠规则，两个指数均为有限多项式。

逐项减去每个变换后局部真空列的标量及产生算子延拓。剩余 $W_C$ 湮灭在该项完整支撑上为空的块。同样计数，并为扣除至多保留因子二，得

$$
e^{-C}(D_f+V_{\rm pert})e^C=\alpha_\Lambda I+D_f+W_C,
\qquad \sum_T\|P_TW_CP_S\|\le2JF_4(R_*)|S|.
\tag{38}
$$

在模去真空线的商空间上，若 $\operatorname{Re}z<\Delta-2JF_4(R_*)$，则

$$
\|W_C(D_f-z)^{-1}\|_{1\to1}
 \le\max_{1\le l\le n_f}\frac{2JF_4(R_*)l}{l\Delta-\operatorname{Re}z}<1.
\tag{39}
$$

此范数是有限多个支撑块 Hilbert 范数之和，在固定盒上等价于原 Hilbert 范数。Neumann 逆与三角真空块说明 $\alpha_\Lambda$ 简单且孤立，其余谱位于右侧，分离至少为

$$
\Delta-2JF_4(R_*)\ge\Delta-3J>125\Delta/128>61\Delta/64.
\tag{40}
$$

实参数下，原算子自伴，故这就是实际基态谱隙。基态向量 $e^C\Omega$ 的真空分量为一。规范变换及宇称与 Hamilton 算子对易并固定 $\Omega$；唯一性与此分量迫使该向量为 Gauss 不变偶态。因此其能量**恰为**物理能量，边界也施加规范作用时仍然如此。比较中没有在微扰计算前投影链路–物质因子。固定盒上，(36) 的图范数收敛及有限多项式 $e^C$ 给出此本征向量的全纯延拓；对简单本征值周围的小围道积分预解算子，给出全纯秩一 Riesz 投影。实参数上除以向量范数，得到实解析的归一化基态。

由关联计数，(38) 的标量真空值满足

$$
|\alpha_\Lambda|\le n_f JF_4(R_*)\le6nJ< n\Delta.
\tag{41}
$$

这里 $E_a^\Lambda=-2n+\alpha_\Lambda$，故在复多圆盘上一致有 $|e_a^\Lambda+2|<\Delta$。特别地，原点的总能量为 $-2n$；体相极限所用的有界量是每格胞能量，而非总本征值。(34)、(37)、(40) 的严格余量允许一个与盒无关、半径略大于 $\rho$ 的辅助多圆盘，(41) 在其中仍成立。这既允许在 Cauchy 界中使用 $\rho$，也涵盖原闭多圆盘上的极限，不改变所声明的物理参数域。

## 6. 基态迹、体相极限与误差界

固定盒上，$\beta>0$ 时 $e^{-\beta K}$ 为迹类：紧群表示维数按多项式增长，而 Casimir 本征值按二次增长。有界微扰保持此性质。简单物理基态与 (40) 给出固定盒普通迹极限

$$
-\lim_{\beta\to\infty}\frac1{\beta n}\log\operatorname{Tr}_{P_G\mathcal H}e^{-\beta H_a}
 =e_a^\Lambda.
\tag{42}
$$

为证明包括参数导数的 (42)，必须先提出基态指数。以下全部迹均在固定的物理空间上取。记 $z=(\lambda,b,t)$，$E(z)=E_a^\Lambda(z)$，$P(z)$ 为上述秩一 Riesz 投影，并令 $D(z)=H_a(z)-E(z)$。定义相对于基态的补项

$$
\begin{split}
Z_\beta(z)&=\operatorname{Tr}_{\rm phys}e^{-\beta H_a(z)},\\
r_\beta(z)&=e^{\beta E(z)}Z_\beta(z)-1
 =\operatorname{Tr}_{\rm phys}[(1-P(z))e^{-\beta D(z)}],\\
-\frac{\log Z_\beta(z)}{\beta n}
 &=\frac{E(z)}n-\frac{\log(1+r_\beta(z))}{\beta n}.
\end{split}
\tag{42a}
$$

最后一个对数在 $r_\beta=0$ 附近取解析分支；对实参数，$\log Z_\beta=-\beta E+\log(1+r_\beta)$ 是普通正迹的实对数。固定任意允许的实点 $z_0$，取 $G=61\Delta/64$。由 (40)，$D(z_0)$ 在 $1-P(z_0)$ 上至少为 $G$。使用保持同一定义域的辅助算子

$$
\mathcal A(z)=D(z)+GP(z),\qquad
\mathcal A_0=\mathcal A(z_0)\ge G I,\qquad
\mathcal B(z)=\mathcal A(z)-\mathcal A_0.
$$

$H_a(z)-H_a(z_0)$ 有界，$E,P$ 全纯，故可在 $z_0$ 周围选一个闭复多圆盘 $U$，使 $\|\mathcal B(z)\|\le G/2$。即使 $z_0$ 位于原参数域边界，前述严格余量也允许此局部选择。这只是固定盒上的辅助邻域。$\mathcal A_0$ 是自伴正算子，且每个正时间的热算子均为迹类：$D(z_0)$ 已有此性质，$GP(z_0)$ 只改变一个本征值。对任意固定 $s>0$，使用有界微扰 $\mathcal B$ 的 Duhamel 有序热算子展开。在 $m$ 阶项中，各热区间 $s_j\ge0$ 的和为 $s$。对第 $j$ 个热因子取 Schatten 指数 $p_j=s/s_j$（$s_j=0$ 时取无穷），各 $1/p_j$ 之和为一，且其范数为 $(\operatorname{Tr}e^{-s\mathcal A_0})^{s_j/s}$。因此 Schatten Hölder 不等式将整个乘积的迹范数控制为 $\|\mathcal B\|^m\operatorname{Tr}e^{-s\mathcal A_0}$，积分单纯形体积为 $s^m/m!$。该级数遂在迹范数中局部一致收敛，并给出

$$
\|e^{-s\mathcal A(z)}\|_1
 \le e^{s\|\mathcal B(z)\|}\operatorname{Tr}e^{-s\mathcal A_0},
\qquad
\|e^{-s\mathcal A(z)}\|\le e^{-sG/2}.
$$

第二个界也由同一展开及 $\|e^{-s\mathcal A_0}\|\le e^{-sG}$ 得出。$P$ 与 $D$ 对易，且 $DP=0$，所以在 $1-P$ 上 $\mathcal A=D$，(42a) 的补迹也等于 $\operatorname{Tr}[(1-P)e^{-\beta\mathcal A}]$。固定 $\beta_0>0$，将半群拆为时间 $\beta_0$ 与 $\beta-\beta_0$ 两段；前段取迹范数，后段取算子范数。若 $U'\Subset U$ 到各坐标边界的距离至少为 $d>0$，则对任意固定多重指标 $\mu\in\mathbb N^3$，Cauchy 界给出

$$
\begin{split}
M_{\Lambda,U,\beta_0}
 &=\sup_{z\in U}\|1-P(z)\|\,
 e^{\beta_0G/2}\operatorname{Tr}e^{-\beta_0\mathcal A_0}<\infty,\\
\sup_{z\in U}|r_\beta(z)|
 &\le M_{\Lambda,U,\beta_0}e^{-(\beta-\beta_0)G/2},\\
\sup_{z\in U'}|\partial_z^\mu r_\beta(z)|
 &\le \mu!d^{-|\mu|}M_{\Lambda,U,\beta_0}
 e^{-(\beta-\beta_0)G/2},\qquad \beta\ge\beta_0.
\end{split}
\tag{42b}
$$

此界微分的是整个归一化补项，因而同时包含 $e^{\beta E(z)}$ 及 $P(z)$ 的导数；并非只对未平移热算子作 Duhamel 微分。由 (42b)，$r_\beta\to0$ 在 $U$ 上一致成立；当其模小于 $1/2$ 时，解析对数满足 $|\log(1+r_\beta)|\le2|r_\beta|$。再用 Cauchy 界，$\log(1+r_\beta)$ 的每个固定阶导数也指数趋零。因此 (42a) 证明 (42) 可作任意固定有限次参数微分，特别包括 $\partial_b^2$、$\partial_\lambda\partial_b^2$ 及其所需的有限次 $t$ 导数。所有常数允许依赖盒及微分邻域：先于固定盒取 $\beta\to\infty$，之后才取下述盒极限。未归一化的补空间热迹本身不必衰减。

体相极限中，先给每条跳跃边、磁方格及格点标记各自的变量。若相互作用支撑在格点–链路因子图中分成不交分量，未限制 Hamilton 算子为张量和，简单基态能量可加。第 5 节证明该能量就是物理基态能量。因此，插入涉及多个不连通分量的混合 Taylor 系数均为零。固定总 Taylor 次数时，只有有限多个直径有界的连通形状，与盒无关。其内部平移后的系数相等；未用因子只增加零平移能量。只有该固定厚度的边界层可能改变系数。在三方向矩形穷竭中，边界层大小除以 $n$ 趋零，故 $e_a^\Lambda+2$ 的每个固定系数收敛。

(41) 一致地以 $\Delta\rho^{-(i+j+k)}$ 控制 $\lambda^ib^jt^k$ 的系数。在任意严格较小的多圆盘上，三个几何级数的乘积可求和。系数收敛及此控制函数证明能量密度局部一致收敛；Cauchy 微分证明 (7) 中全部有限次导数局部一致收敛，且标量极限全纯。使用第 5 节末略大的辅助半径重复同一论证，也得到原闭多圆盘上的收敛。这给出第 1 节所述的体相／微分次序，不对广延能量 $E_a^\Lambda$ 取有限极限。

这些极限也来自局部可观测量上的同一相互作用真空。给固定因子集上的有界偶局部算子 $A_Y$ 加一个标记系数，其列界至多为 $b_Y=2^{|Y|}\|A_Y\|$。单个变换后的标记项至多含 $2|Y|$ 个产生算子，具有只依赖 $Y,R_*$ 的有限控制函数。微分 (36)，并使用总标记范数
$\sum_S|S|\|\dot v_S\|$。证明 (35) 的两种关联计数给出

$$
\sum_S|S|\|\dot v_S\|
 \le\frac{b_YF_{|Y|}(R_*)}{\Delta}
        +q_*\sum_S|S|\|\dot v_S\|.
\tag{43}
$$

由于 $q_*<1$，最右侧的和对盒一致有限。第一项的自由逆消去标记输出支撑大小；第二项的支撑大小支付接触求导产生算子的相互作用求和，正如第 5 节第二种锚点计数。于是标量真空值的导数具有只依赖 $Y$ 而不依赖盒的有限界。该辅助标记在 Gauss 限制前加入；只在标记为零处读取原物理基态的期望，不要求带标记算子仍规范不变。对自伴 $A_Y$ 和实参数，微分归一化本征方程并与基态取内积，$\partial E=\langle A_Y\rangle$，因为含向量导数的两项由自伴本征方程抵消。一般偶算子分成自伴实部与虚部后由线性性处理。因此标量能量的标记导数确实给出所需期望。

边界足够远时，含 $Y$ 的固定阶连通系数稳定。同一 Cauchy 与可求和论证给出这些标记导数的局部一致全纯极限；其在实参数上的值就是 $\langle A_Y\rangle$ 的极限。奇期望由宇称为零。令局部代数由有限多个格点的 CAR 算子及有限多条链路的有界算子生成，使用原分级张量嵌入，并记其范数闭包为 $\mathfrak A$。有限盒归一化物理基态在局部算子上定义态 $\varpi_z^\Lambda$。实参数下，对每个固定局部 $A$，上述极限定义 $\varpi_z(A)$；正性、归一性及对嵌套支撑的相容性逐项传到极限，且 $|\varpi_z(A)|\le\|A\|$。故它唯一连续延拓为 $\mathfrak A$ 上的态。也可将有限盒态延拓到 $\mathfrak A$，例如在盒外张量乘以参考偶乘积真空。对任意 $A\in\mathfrak A$ 及局部范数逼近 $A_0$，

$$
|\varpi_z^\Lambda(A)-\varpi_z(A)|
\le 2\|A-A_0\|+|\varpi_z^\Lambda(A_0)-\varpi_z(A_0)|.
$$

先取盒极限，再令 $\|A-A_0\|\to0$，遂得 $\varpi_z^\Lambda(A)\to\varpi_z(A)$。这就是弱-* 收敛；未断言态的范数收敛，也未选择公共 Hilbert 空间中的无限体积向量。规范协变性与物理不变性由每个固定局部变换传到这些极限。(7) 不使用无限张量积迹或无限形式 Hamilton 算子。

子格符号翻转 $c_x\mapsto(-1)^{x_1+x_2+x_3}c_x$ 保持十六次项、探针、电项及磁项，并反转 $t$。故每个 $\Gamma_a$ 都是 $t$ 的偶函数。$t=0$ 时格点与规范 Hamilton 算子在未限制空间上解耦，具有唯一物理乘积基态，故
$e_a(\lambda,b,0)=e_s(\lambda)+e_G(b)$，且 $\Gamma_a(0)=0$ 恰成立。首个可能非零的项是二阶，第 4 节已将其算出。

对 (41) 应用 Cauchy 界，得每个系数 $[\lambda b^2t^k]e_a$ 至多为 $\Delta\rho^{-(k+3)}$。由于 $\partial_b^2$ 贡献因子二，对偶数阶 $k\ge4$ 求和恰得 (8)。此论证适用于有限盒，也适用于微分体相极限之后。在 (10) 中，$v\le2^{-78}$，且 $\Delta>1/2$。特别地，

$$
\frac{|R_a(t)|}{t^2}
\le\frac{2\Delta t^2}{\rho^7(1-v^2)}
\le\frac{2^{-65}\Delta^{-4}}{1-2^{-156}}<2^{-60}.
\tag{44}
$$

结合 (9)，这证明 (11) 及所述相对误差与差值误差。

同一符号区间适用于**所有含方格的有限矩形盒**。每个这样的盒至少有两个边长不小于二，故 $|\mathcal P|/n\ge1/4$。其首项系数因而至少为 $\gamma_a/12$，两个首项通道差至少为 $2^{-10}/12$。(44) 的误差及其和远小于这些数。因此，对每个有方格的盒，使用其有限盒首项系数后，(11) 的排序与正性均在同一区间 (10) 成立。单点盒、链及其他无方格盒没有磁算子，响应为零。薄层有自己的面积密度体相系数，并非三维系数。

另一归一化核对是：$t=0$ 时，每个 $V,W$ 磁环贡献范数平方 $1/2$，能量分别为 $L_V=28/3$、$L_W=6$。因此无标记磁化率为

$$
\chi_B^\Lambda(0)=\frac{|\mathcal P|}{n}
 \left(\frac1{L_V}+\frac1{L_W}\right),\qquad
\chi_B(0)=\frac{23}{28},\qquad \Gamma_a(0)=0.
\tag{45}
$$

此核对中的环态已是 Gauss 不变态，(45) 不替代混合效应。

## 7. 证据、边界与物理含义 {#sec-ou-h16-magnetic-boundaries}

已接受的有限代数证据是书面证明的辅助证据。其范围是 (2) 的 5,544 个整数占据字、实际带符号配对算子，以及 (13)、(16) 中每个槽和两种自旋。恒等式包括 $B$、空态／每槽一粒子态／相互作用真空的探针期望，以及第 3 节完整斜率表。有理融合表由 (22) 及展示的基本张量积推出；第 4 节显式给出其权重、一阶矩、和式及正虚能量。四种预解算子次序加连通扣除与 (29) 相符，其精确一阶有理导数与 (30) 相符。(8) 的系数、(9) 的四个严格比较及第 5 节的多项式与压缩映射不等式，都是精确整数或有理陈述。有限证据提供代数核对；定义域、连通约化及全体积误差与极限论证则由第 3–6 节的书面证明承担。

(4) 的全部数值、磁表示、两个独立探针及其极化、Majorana 项缺席，均为固定输入，未重新调参。负跳跃具有相同响应。零跳跃响应为零，两个去心首项系数则严格为正。轻子奇通道中的惰性部分具有恰为零的 Casimir 混合贡献，但未从探针或相互作用物质真空中删除。固定输入下，(25)、(29)、(30) 的每个分母严格为正。简并激发表示子空间使用正交投影处理，故结果不依赖简并处的本征基选择。本页不取 $g\downarrow0$、$u\downarrow0$、空间连续或 Lorentz 极限。

两个物理用途共享同一个零标记、Gauss 不变相互作用真空。Q1 可读取确定的配对诱导磁化率变化，Q2 可读取相互作用镜像壁规范真空中这一饱和反馈。它不同于对外源希格斯响应作规范平均。本结果不将 $Q_a$ 或其标记识别为观测希格斯，不把外部 Wilson 刚度系数转移到此动力学响应，不选择弱耦合相，也不构造轻手征测度。恰好三代相互作用手征粒子、电弱与规范匹配、可迁移味动力学与质子保护、共同 Lorentz 引力真空仍是开放问题。共同模型的第一性原理推导完成数仍为 0/4。这个有限动力学推论不需要任何关于 RH 的算术断言。

:::

## 参考文献

1. 《OMEGA 统一》第七章 [§7.3.4，“镜像壁格点谱、总谱隙、奇阈值与 15-Weyl 反例”](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/ch07-chiral-three-generations.md#sec-ou-ch07-smg-fock-gap-and-wall-stability)。提供精确格点谱、单元素能量、GUT Casimir 及磁参数独立的强电场族；未以其冻结方格系数或条壳系数替代此处混合响应。
2. 《OMEGA 统一》附录 A，[“占据块”“激发支撑”“接触格点的项的计数”及“冻结链路与强电场的总谱隙”](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-a-h16-odd-threshold.md)。乘积真空支撑方法的来源；此处加入有界探针及显式链路因子后重述并核实。
3. 《OMEGA 统一》[附录 H.3.1](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-thermal) 与[附录 H.6.1–H.6.3](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-h-h16-spectral-higgs.md)。提供物理 Hilbert 空间、边界 Gauss 作用、普通迹、带符号 $P$、转置、自旋约定及配对归一化。正如 (3) 所要求，正则化中的绑定系数只替换为文献 1 已单独定义的独立磁系数。

