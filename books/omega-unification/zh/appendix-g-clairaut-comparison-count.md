# 同一 Clairaut 时钟下比较次数的同阶上下界

在同一 Clairaut 时钟下，用多少次精确反射比较才能逼近指定输运？固定充分小的正精度后，要逼近任意 $\operatorname{Spin}(m+1)$ 元素，包括每个特殊正交目标的两个提升，最坏情况下所需的带符号字母数为

$$
                         \boxed{\quad \Theta_m\bigl((\theta\rho)^{-1}\bigr)\quad}
\tag{1}
$$

这里 $m\ge2$，$\theta>0$ 是共同的**正交平面旋转角**，$\rho$ 是精确比较对数中单位方向的带符号凸包相对于原点的欧氏内半径，见 (7)。在 $G=\operatorname{Spin}(m+1)$ 上采用由 $\|Z\|^2=-\tfrac12\operatorname{tr}((d\pi Z)^2)$ 诱导的双不变黎曼距离 $d_G$。对于每个 $0<\epsilon\le1/2$，(11) 的上下界在与方向菜单无关的区间 $0<\theta\le\theta_*(m+1,\epsilon)$ 内具有仅依赖维数的常数，且 $\theta_*\ge c_m\epsilon^2$。它们适用于每个仿射张成的有限菜单，无须在 $\theta$ 与其正内半径之间另加条件。字母就是已配准的物理回返映射及其逆。冻结的经典 RH、Landau 与零点计数输入用于相位质量的应用：给定质量容差 $\tau>0$，可预先选定一个正几何尺度，在严格紧带上保留大于 $F_K-\tau$ 的重数加权极限质量，其中 $F_K=2\arccos(2^{-K/2})/\pi$。(31) 的精确同步属于每个相位实验内部；不同动量的时钟可以不同。

下界来自一个被每个字母移动得很少的向量。上界先在完整 Spin 群上作有限频率平滑，将单步差异转为导数界，再将该界用于距离与词长的下确界，从原离散字母表中提取一个词。这适用于任意实比较数据，包括单个字母为有限阶的尺度，无须代数性、无理角或谱隙假设。下面将这一结果登记为书面证明。

## 精确反射几何与星形对数 {#ou-clairaut-count-geometry}

记 $n=m+1$，令 $\pi:\operatorname{Spin}(n)\to\operatorname{SO}(n)$ 为标准覆盖。[C] 的 (G1)–(G11)、(A3)–(A12) 建立了这一精确反射族。本节给出所需几何与代数，使比较次数的论证可从本页直接读起。其轮廓为

$$
\begin{aligned}
u_0&=\frac{\pi}{4\sqrt2},& r&=\frac{\sqrt2-1}{2},\\
f(u)&=\frac{\sqrt2\cos(\sqrt2u)-1}{2},&
U(u)&=\frac{1+\sqrt2\sin(\sqrt2u)}2,\\
\mathcal X(u,q)&=(U(u),f(u)q),&
g&=du^2+f(u)^2g_{S^m},\\
N(u,q)&=(\sin(\sqrt2u),\cos(\sqrt2u)q).
\end{aligned}
\tag{2}
$$

固定 $0<p<r$、满足 $p<f_1:=f(u_1)<\sqrt2p$ 的分岔层 $0<u_1<u_0$、$q$ 处的球面单位切向量 $X$，并置 $E=X^\perp\cap T_qS^m$。于是 $\dim E=m-1$。令

$$
\beta=\arccos(1-f_1^2/p^2)\in(\pi/2,\pi),\qquad
X_Y=\cos\beta X+\sin\beta Y\quad (Y\in S(E)).
$$

单位速率前行测地线的角弧长 $w_{\rm ang}$ 满足

$$
\dot u=\sqrt{1-p^2/f(u)^2},\qquad
\frac{dw_{\rm ang}}{du}=H_p(u)=\frac{p}{f(u)\sqrt{f(u)^2-p^2}}.
\tag{3}
$$

点表示对体弧长求导。取角长度为 $L>0$ 的共同前缀、中段角长度 $D>0$，以及反射末段的相遇小分支。具体地，令 $C=\cos(\beta/2)$、$S_0=\sin(\beta/2)$，以 $\int_{u_1}^{u_2}H_p=D$ 定义 $u_2$，并令 $\beta_2=\arccos(1-f(u_2)^2/p^2)$。相遇方程为

$$
S_0\sin D\cos t+
(S_0\cos\beta_2\cos D-C\sin\beta_2)\sin t=0.
\tag{4}
$$

在 $(t,D)=(0,0)$ 处，其导数为 $F_t=-S_0\ne0$、$F_D=S_0$，故唯一的小分支满足 $t(D)=D+O(D^2)>0$。方程背后的精确球面路径如下。置

$$
\begin{gathered}
a_Y=CX+S_0Y,\quad b_Y=S_0X-CY,\quad
t_+=Ca_Y+S_0b_Y=X,\quad t_-=Ca_Y-S_0b_Y=X_Y,\\
q_\pm=\cos D\,q+\sin D\,t_\pm,\qquad
v_\pm=-\sin D\,q+\cos D\,t_\pm,\\
m_+=-S_0a_Y+Cb_Y,\quad m_-=J_Ym_+,\qquad
z_\pm=\cos\beta_2\,v_\pm-\sin\beta_2\,m_\pm,
\end{gathered}
$$

其中 $J_Y$ 固定 $q,a_Y$ 并反转 $b_Y$。前缀从球面点 $\cos L\,q-\sin L\,X$ 到达 $q$；出发层由 $\int_{u_-}^{u_1}H_p=L$ 确定。中段从 $q$ 沿 $t_\pm$ 到达 $q_\pm$，末段为 $\cos t\,q_\pm+\sin t\,z_\pm$。将每段与 (3) 复合，就得到体测地线。两条末段的 $b_Y$ 坐标恰在 (4) 同时消失，给出共同抵达点，其层位 $u_+$ 满足 $\int_{u_2}^{u_+}H_p=t(D)$。反射 $J_Y$ 交换分岔后的两路并固定抵达点。在分岔层只有负号路线转向；在 $u_2$ 两路均转向。层位 $u_i$ 处转向的切向内积为 $1-p^2/f(u_i)^2+(p^2/f(u_i)^2)\cos\beta_i$，按所选 $\beta_i$ 恰为零。前缀、中段、末段长度均为正，因而两路分别恰有一个和两个内部直角接头。这些就是 [C] 在严格小区间内的精确路线。

令 $e=\partial_u$ 为分岔处的子午单位向量，在共同定向标架中记 $G_Y=T_{2Y}^{-1}T_{1Y}$，即沿单接头路线出去、沿双接头路线返回的比较。前缀输运 $F_A$ 通过 $G_{A,Y}=F_A^{-1}G_YF_A$ 将所有比较配准到同一出发点。原文在一个充分小的正区间上证明了以下精确主对数恒等式：

$$
\begin{split}
L_Y:=\log G_Y
 &=c\,e\wedge X+(ae+b_1X)\wedge Y
   =w\wedge h_Y,\\
d&=|ae+b_1X|>0,\qquad w=(ae+b_1X)/d,\\
h_Y&=cv+dY,\qquad w\wedge v=e\wedge X,
\qquad |v|=1,\quad v\perp w.
\end{split}
\tag{5}
$$

这里 $(x\wedge y)z=\langle x,z\rangle y-\langle y,z\rangle x$，且 $v\in\operatorname{span}(e,X)$。系数依赖 $D,p,u_1$，与 $Y$ 无关。恒等式的精确性来自：垂直于 $X,Y$ 的每个常角向量沿两路均为切向且平行。作用因此局限于 $\operatorname{span}(e,X,Y)$，而 $E$ 中的正交等变性恰好留下 (5) 的三个系数。

系数非零及旋转角为正来自 [C] 的几何计算 (A4)–(A6)。令 $\alpha=H_p(u_1)^{-1}$、$K_m=-f''(u_1)/f_1>0$、$K_t=(1-f'(u_1)^2)/f_1^2>0$，则

$$
\begin{gathered}
c=D^2c_0+O(D^3),\quad a=D^2a_0+O(D^3),\quad b_1=D^2b_0+O(D^3),\\
c_0=K_m\alpha f_1(\cos\beta-1)\ne0,\\
a_0=K_m\alpha f_1\sin\beta>0,\qquad
b_0=K_tf_1^2\sin\beta>0,\\
\theta=|h_Y|=\sqrt{c^2+d^2}
       =\kappa D^2+O(D^3),\qquad
\kappa=\sqrt{c_0^2+a_0^2+b_0^2}>0.
\end{gathered}
\tag{6}
$$

事实上，四条腿缩放后趋向以 $\alpha e+f_1X$ 和 $\alpha e+f_1X_Y$ 为边的平行四边形；积分联络得到 $L_Y=-D^2R(\alpha e+f_1X,\alpha e+f_1X_Y)+O(D^3)$。Gauss 曲率恒等式 $R(e,X)=-K_me\wedge X$、$R(X,Y)=-K_tX\wedge Y$ 给出所列系数。对带符号的 $D$ 作光滑延拓，还得到可微展开 $\theta'(D)=2\kappa D+O(D^2)>0$。这些几何事实及后文所用的严格紧带上一致余项，均由固定来源证明。

置 $H_0=w^\perp=\mathbb Rv\oplus E$，其维数为 $m$。对有限菜单 $\mathcal Y=\{Y_1,\ldots,Y_k\}$ 定义

$$
\begin{gathered}
v_j=\frac{cv+dY_j}{\theta}\in S(H_0),\qquad
\mathcal K=\operatorname{conv}\{\pm v_1,\ldots,\pm v_k\},\\
\rho=\sup\{s\ge0:sB_{H_0}\subset\mathcal K\}
     =\min_{|z|=1,\ z\in H_0}\max_j|\langle z,v_j\rangle|.
\end{gathered}
\tag{7}
$$

支撑函数的最小值公式，是闭凸体包含关系的支撑半空间刻画。这里必须使用**带符号**凸包，因为字母允许取逆。即使菜单仿射张成，$Y_j$ 的普通凸包也未必包含原点；它相对于原点的半径并非 (7) 的量。空菜单约定 $\rho=0$。非空时 $0\le\rho\le1$，且 $\rho>0$ 当且仅当 $v_j$ 张成 $H_0$。由于 $(t,Z)\mapsto ct\,v+dZ$ 是同构，这又等价于增广向量 $(1,Y_j)$ 张成 $\mathbb R\oplus E$，即 $\operatorname{aff}(\mathcal Y)=E$。这是 [C] 已建立的仿射张成判据。

对 $z\in H_0$，置

$$
A(z)=(d\pi)^{-1}(w\wedge z),\qquad
s_j=\exp_{\operatorname{Spin}}(\theta A(v_j)).
\tag{8}
$$

所取范数满足 $\|A(z)\|=|z|$。特别地，当 $z$ 为单位向量时，$\exp(tA(z))$ 投影为角度 $t$ 的平面旋转，其 Spin 周期为 $4\pi$，并在 $t=2\pi$ 时等于 $-1$。实际比较提升恰为 $s_j$，其符号由收缩环路连续确定：在环境坐标中，Levi–Civita 输运方程为 $Q'=(N'N^{\mathsf T}-N(N')^{\mathsf T})Q$。对切向量给出 $Z'=-N\langle N',Z\rangle$，切向协变导数为零。这就是诱导度规的联络；接头处向量连续匹配，无额外转向旋转。环路提升与 $\exp((d\pi)^{-1}L_Y)$ 在 $D\downarrow0$ 时均趋向 $1$，并投影到同一端点族，故由路径提升唯一性相等，见 [C] 的 (A10)。出发配准是以同一个前缀提升作共轭，其符号在共轭中消去，所取范数与距离也在共轭下不变。因此，分岔标架中的计数原样适用于已配准的出发标架，常数和两层提升均不改变。

若将共同角归一化为 $\eta=\theta/(2\pi)$，则 (1) 等价于 $\Theta((\eta\rho)^{-1})$，常数相应改变。Clifford 或四元数表达式中提升的三角半角为 $\theta/2$；本页的 $\theta$ 始终指正交旋转角，与 [C] 的 (A12) 一致。

## 比较次数 {#ou-clairaut-count-theorem}

核心词是带符号字母表 $\{s_1^{\pm1},\ldots,s_k^{\pm1}\}$ 上的有限串，每个字母计一次。物理时序还可使用中性往返 $1$，每个这样的时隙也计一次。删去中性时隙保持端点且不增加长度。先对核心词求最小值，再填充物理时序。代数乘积将时间上最后施行的字母放在左侧。定义

$$
\begin{aligned}
N_\epsilon(\theta,\mathcal Y)=\min\{N\in\mathbb Z_{\ge0}:\quad
&\forall g\in\operatorname{Spin}(n),\ \exists W,\\
&|W|\le N,\ d_G(W,g)\le\epsilon\},
\end{aligned}
\tag{9}
$$

其中 $W$ 遍历核心词。即每个 $g$ 均有长度不超过 $N$、距离不超过 $\epsilon$ 的词；若集合为空则置为 $+\infty$。允许空词。对 $n\ge3$ 记

$$
J_n=\frac{n(n-1)}2,\qquad B_n=2\pi(J_n+1).
\tag{10}
$$

::: {.theorem #thm-ou-clairaut-comparison-count title="同一 Clairaut 时钟下比较次数的同阶上下界" status="written-proof" proof="pf-ou-clairaut-comparison-count" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4731"}
设 $m\ge2$、$n=m+1$，精确比较提升由 (8) 给出，有限方向菜单仿射张成，且 (7) 的带符号内半径 $\rho>0$。存在 (18) 定义的普适有限常数 $K_0$，使每个 $0<\epsilon\le1/2$ 及几何区间内每个 $0<\theta\le\theta_*(n,\epsilon)$ 均满足

$$
\frac{2-\epsilon}{2\sin(\theta/2)\rho}
\ \le\ N_\epsilon(\theta,\mathcal Y)
\ \le\ \left\lceil\frac{2B_nK_0}{\theta\rho}\right\rceil.
\tag{11}
$$

特别地，下界至少为 $(2-\epsilon)/(\theta\rho)$。(17) 的角截止仅依赖 $n,\epsilon$，并满足 $\theta_*(n,\epsilon)\ge c_n\epsilon^2$，其中 $c_n>0$ 仅依赖维数。因此，上下界同阶，其常数仅依赖维数，与菜单、菜单大小及其正内半径无关。距离和目标均属于完整实 Spin 群，包括两层提升。只要端点具有 (8) 的形式、$0<\theta\le1$ 且 $\rho>0$，下界便成立，无须该截止或定性稠密性。
:::

::: {.proof #pf-ou-clairaut-comparison-count}
### 仿射归一化

为与只依赖菜单的归一化比较，定义

$$
\rho_{\rm aff}(\mathcal Y)
=\min_{t^2+|Z|^2=1}\max_j
\left|\frac{t+\langle Z,Y_j\rangle}{\sqrt2}\right|.
\tag{12}
$$

它是 $(1,Y_j)/\sqrt2$ 的带符号凸包的内半径。从这些向量到 $v_j$ 的对角映射具有奇异值 $\sqrt2|c|/\theta$ 和 $\sqrt2d/\theta$，故

$$
\sqrt2\frac{\min(|c|,d)}{\theta}\rho_{\rm aff}
\le\rho\le
\sqrt2\frac{\max(|c|,d)}{\theta}\rho_{\rm aff}.
\tag{13}
$$

将线性映射及其逆作用于内接球即可得此估计；上界也可由原凸包的最小支撑方向，经逆转置映射后归一化得到。因此，在固定严格物理参数下，(11) 对充分小的 $D$ 一致为 $\Theta((\theta\rho_{\rm aff})^{-1})$。在严格紧物理带上，比较常数一致。对于这一仅依赖菜单的归一化，参数趋近退化边界时并无参数无关常数的结论。采用 (7) 的精确 $\rho$ 时，代数定理 (11) 的常数完全不依赖物理参数。

### 由一个近乎不动的向量得到下界

取达到 (7) 最小值的单位向量 $z\in H_0$。每个带符号平面旋转满足精确恒等式

$$
|\pi(s_j^{\pm1})z-z|
=2\sin(\theta/2)|\langle v_j,z\rangle|
\le2\sin(\theta/2)\rho.
\tag{14}
$$

对词 $W=s_{i_N}^{\sigma_N}\cdots s_{i_1}^{\sigma_1}$，从右往左逐次将剩余因子替换为恒等，展开其正交乘积减恒等。每个求和项均为 $(\pi(s_{i_j}^{\sigma_j})-I)z$ 的一个正交左乘，因而

$$
|\pi(W)z-z|\le2N\sin(\theta/2)\rho.
$$

求值映射 $g\mapsto\pi(g)z$ 从 $d_G$ 到欧氏弦距离是 1-Lipschitz：沿曲线的速率不超过反对称生成元的范数，因为 $\|B\|_{\rm op}\le(-\operatorname{tr}(B^2)/2)^{1/2}$。取 $g_z=\exp(\pi A(z))$，则 $\pi(g_z)z=-z$。若 $d_G(W,g_z)\le\epsilon$，三角不等式给出 $|\pi(W)z-z|\ge2-\epsilon$。另一个提升 $-g_z$ 也相同。这证明 (11) 的第一个不等式。这些目标给出最坏情形下界，并非每个目标都需要同样多的字母。

### 完整 Spin 群上的有界辅助路径

为控制导数，暂允许每个连续旋转 $\exp(tA(z))$，其中 $z\in S(H_0)$，并赋予代价 $|t|$。每个 $g\in\operatorname{Spin}(n)$ 都可写成这类因子的乘积，总代价不超过 $B_n$。

取正交基 $w,e_1,\ldots,e_m$。逐列消去对角线以下的元素并使主元为正，可将任意 $\operatorname{SO}(n)$ 矩阵分解为至多 $J_n$ 个角在 $[-\pi,\pi]$ 内的坐标平面旋转；剩余正交三角矩阵为恒等，最后一个对角符号由行列式为一确定。$\operatorname{span}(w,e_i)$ 内的旋转本身就是星形旋转。对 $i,j>0$，用 $\exp((\pi/2)A(e_i))$ 共轭 $w,e_j$ 平面旋转；它将 $w$ 送至 $e_i$ 并固定 $e_j$，所用星形因子的连续提升总代价至多 $\pi+|t|\le2\pi$。选定提升的乘积等于正交目标的两个提升之一。若落在另一层，再接 $\exp(2\pi A(e_1))=-1$，代价 $2\pi$。这便证明 (10) 是包括中心层在内的连续代价上界。该路径只用于导数估计。

因此，对 Spin 上每个光滑实函数 $F$，

$$
\operatorname{osc}F
\le B_n\sup_{g,\ |z|=1}|X_zF(g)|,
\qquad
X_zF(g)=\left.\frac{d}{dt}F(\exp(tA(z))g)\right|_{t=0}.
\tag{15}
$$

将上述路径用于 $yx^{-1}$，再让它左作用于 $x$，即可比较任意 $x,y$。此处无须带有条件性相关小余项的交换子估计。

### 区分 Spin 两层的有限频率平滑

现在构造平滑并反演有限步长，同时保留实际离散比较。

令 $\mathrm{Cl}_n$ 为实欧氏 Clifford 代数，单位向量的平方为 $-1$，单项式基正交归一。左乘给出 Spin 在 $Q=2^n$ 维实空间上的忠实正交表示 $R$。单位向量的左乘正交，而将左乘作用于 $1$ 即可看出忠实性。在此约定中 $A(z)=wz/2$：其交换子将 $w$ 送到 $z$，将单位 $z$ 送到 $-w$，并在共同正交补上为零，恰为 $w\wedge z$。单位 $z$ 满足 $(wz)^2=-1$，也验证了 (8) 后的半角及周期。置

$$
\begin{gathered}
\chi(g)=Q^{-1}\operatorname{tr}R(g),\qquad
b(g)=\frac{1+\chi(g)}2,\qquad
k_M(g)=\frac{b(g)^M}{Z_M},\\
Z_M=\int_G b(h)^M\,dh,
\qquad e_M=\int_G d_G(1,h)k_M(h)\,dh.
\end{gathered}
\tag{16}
$$

Haar 测度归一化为一。这些核非负、光滑且为中心函数。正交性给出 $-1\le\chi\le1$；$\chi(g)=1$ 强制 $R(g)=I$，因而 $g=1$。所以 $b$ 唯一的最大值一位于恒等元。又因 $R(-1)=-I$，有 $b(-1)=0$，故该构造能区分两个提升，且不下降为 $\operatorname{SO}(n)$ 上的核。

对 $M\ge1$ 有仅依赖维数的界 $e_M\le C_nM^{-1/2}$。在李代数零点附近，反对称性给出
$\chi(\exp Z)=1-\|dR(Z)\|_{\rm HS}^2/(2Q)+O(\|Z\|^3)$。
因 $dR$ 单射，二次型正定。因此恒等元附近的 $1-b(g)$ 被 $d_G(1,g)^2$ 的正倍数从上下夹住。在任何恒等邻域之外，它的正最小值使下比较延伸到整个紧群。利用 $b^M\le\exp(-a_nM d_G(1,g)^2)$、维数 $q_n=n(n-1)/2$ 下的局部体积比较，以及半径为 $c_nM^{-1/2}$、其上 $b^M$ 有正下界的球，分别得到

$$
\int_Gd_G(1,g)b(g)^M\,dg\le C'_nM^{-(q_n+1)/2},
\qquad Z_M\ge c'_nM^{-q_n/2}.
$$

固定小球之外为指数衰减，增大常数后仍满足同样估计。取比值即得所需界，也直接证明 (16) 为近似恒等核，无须引用额外收敛率。

具体可取 $C_n=\max\{1,\sup_{M\ge1}\sqrt M\,e_M\}$；由上述估计它有限。定义

$$
M=M_n(\epsilon)=\left\lceil(8C_n/\epsilon)^2\right\rceil,
\qquad
\theta_*(n,\epsilon)=\min\{1,2/M_n(\epsilon)\}.
\tag{17}
$$

则 $e_M\le\epsilon/8$，并对 $0<\epsilon\le1/2$ 有 $\theta_*\ge c_n\epsilon^2$。等价地，可采用任意使 (16) 显式积分不超过 $\epsilon/8$ 的整数 $M$，截止取 $\min\{1,2/M\}$。(11) 无须这些维数常数的数值。这里明确给出了精度的作用，且没有菜单参数。

对 1-Lipschitz 实函数 $f$，令 $F(g)=\int_G k_M(h)f(gh)\,dh$。则 $F$ 光滑、1-Lipschitz，且 $\|F-f\|_\infty\le e_M$。若 $\|f(s_j\,\cdot)-f\|_\infty\le a$，在 $gh$ 处积分同一不等式便知 $F$ 也满足该界。作变量替换 $x=gh$ 后对光滑核求导，即得光滑性。

对每个单位 $z\in H_0$，轨道函数 $t\mapsto F(\exp(tA(z))g)$ 是频率 $\nu\in\tfrac12\mathbb Z$、$|\nu|\le M/2$ 的三角多项式。为直接验证这一点，将积分变量替换，核变为 $k_M(g^{-1}\exp(-tA(z))x)$。Clifford 表示中，简单单位平面生成元满足 $R(\exp(tA(z)))=I\cos(t/2)+2dR(A(z))\sin(t/2)$。所以 $b(g^{-1}\exp(-tA(z))x)$ 是 $1,\cos(t/2),\sin(t/2)$ 的线性组合，其 $M$ 次幂具有所述频率界。对 $f(x)$ 积分保持该界。全程允许半整数频率。

取实光滑偶截止函数 $\psi$，在 $[-1,1]$ 上等于一，支撑在 $(-\pi,\pi)$ 内。函数

$$
\begin{gathered}
\Phi(\xi)=\psi(\xi)\frac{i\xi}{e^{i\xi}-1},
\qquad \Phi(0)=1,\\
\int_{\mathbb R}k(t)e^{i\xi t}\,dt=\Phi(\xi),
\qquad K_0=\int_{\mathbb R}|k(t)|\,dt<\infty
\end{gathered}
\tag{18}
$$

光滑且紧支撑，其逆 Fourier 变换 $k$ 快速衰减。固定这一个选择。若 $\theta M/2\le1$，将 (18) 用于每个轨道频率，得到精确恒等式

$$
X_{v_j}F(g)=\frac1\theta\int_{\mathbb R}k(t)
\left[F(\exp(\theta(t+1)A(v_j))g)
      -F(\exp(\theta tA(v_j))g)\right]dt.
\tag{19}
$$

在频率 $\nu$ 上，右侧乘子为 $\theta^{-1}(e^{i\nu\theta}-1)\Phi(\nu\theta)=i\nu$；常频率两侧均为零。半整数频率也适用。由于 $|\nu\theta|\le1$，没有小除数问题。(19) 的方括号是在点 $\exp(\theta tA(v_j))g$ 处对原单步差异求值。因此

$$
\|X_{v_j}F\|_\infty\le K_0a/\theta.
\tag{20}
$$

积分中的实时间与连续旋转用于光滑辅助函数的求值，并非要加入物理比较字母表的操作。

### 提取离散词

若 $\rho>0$，包含关系 $\rho B_{H_0}\subset\mathcal K$ 表明每个单位 $z\in H_0$ 均有表示

$$
z=\sum_j a_jv_j,\qquad\sum_j|a_j|\le1/\rho.
$$

这就是带符号凸包的凸组合定义，其中允许系数为零。方向导数对李代数生成元线性，故 (20) 与 (15) 给出

$$
\sup_{g,|z|=1}|X_zF(g)|\le\frac{K_0a}{\theta\rho},
\qquad
\operatorname{osc}F\le\frac{B_nK_0a}{\theta\rho}
\tag{21}
$$

这里没有项数因子，也没有依赖条件性的加性误差。

固定惩罚 $a>0$，取实际离散词的距离与词长下确界

$$
f_a(g)=\inf_W\{a|W|+d_G(W,g)\},
\tag{22}
$$

其中 $W$ 遍历原带符号字母表中的词，包括空词。该函数非负、1-Lipschitz，满足 $f_a(1)=0$ 及 $f_a\le\operatorname{diam}G$。每个 $g$ 处的下确界均取到：长度超过 $\operatorname{diam}G/a$ 的词无法优于空词的值，而其余词只有有限多个。在左侧添加或删除一个带符号生成元，再用双不变性，得到对所有群点成立的

$$
|f_a(s_jg)-f_a(g)|\le a
\tag{23}
$$

例如，$s_jW$ 的长度至多为 $|W|+1$，且 $d_G(s_jW,s_jg)=d_G(W,g)$；取逆生成元给出另一方向的不等式。这些事实无须稠密性。

用 (16) 平滑 $f_a$。由 (17)、(21) 及 $f_a(1)=0$，对所有 $g$ 有

$$
f_a(g)\le2e_M+\frac{B_nK_0a}{\theta\rho}.
\tag{24}
$$

取

$$
a=\frac{\epsilon\theta\rho}{4B_nK_0}.
$$

则 $f_a(g)\le\epsilon/2$。因此 (22) 中一个达到最小值的**离散**词同时满足

$$
d_G(W,g)\le\epsilon/2,
\qquad |W|\le\frac{\epsilon}{2a}
                =\frac{2B_nK_0}{\theta\rho}.
\tag{25}
$$

这以富余精度证明 (11) 的上界。它为每个群目标给出允许的有限词及比较次数界；有限性也允许穷举搜索，但并未给出高效经典搜索算法。整个推导中没有向词内插入实时间辅助旋转。特别是，无须分别舍入 $O(1/\rho)$ 个连续因子，因而避免了那种做法会累积的 $\theta/\rho$ 阶误差。

定量证明至此完成。$\rho$ 只在两处使用：下界中的精确近不动向量，以及 (21) 的精确线性凸包含。平滑误差在选菜单前就取为绝对量 $\epsilon/8$，因此任意小的 $\rho$ 均不要求更小的角截止。论证也适用于不局限于 (5) 纬度形式的张成星形菜单；物理应用恰好采用该形式。
:::

## 秩损失、收缩尺度与边界情形 {#ou-clairaut-count-boundaries}

若非空菜单满足 $\rho=0$，令 $H=\operatorname{span}\{v_j\}\subsetneq H_0$，取单位 $z\in H_0\cap H^\perp$。所有投影字母都精确固定 $z$。其提升属于由相应单参数旋转生成的嵌入子群 $\operatorname{Spin}(\mathbb Rw\oplus H)$，因而无法在距离小于二的范围内逼近将 $z$ 送到 $-z$ 的目标。所以对 (11) 的精度有 $N_\epsilon=+\infty$。空菜单的唯一词端点为恒等元，结论相同。在原变量中，维数为 $a<m-1$ 的真仿射张成留下维数 $m-a-1$ 的固定子空间，见 [C]。取逆、重复及中性往返均不改变它。

当 $D=0$ 时，所有实际提升均为 $1$。此时 $\theta=0$，故 (7) 没有定义，不能除以 $\theta$，也不能从极限方向推断覆盖性。收缩后的字母表在小精度下仍有 $N_\epsilon=+\infty$。另一方面，若容差至少为群直径，空词已经足够；因此正的普适下界并非针对任意大的容差。定理固定 $0<\epsilon\le1/2$。

物理端点的排除条件与 [C] 相同：正前缀 $L$ 保证第一个直角接头在内部；$p=0$、$p\ge r$、$f_1=p$ 及 $f_1=\sqrt2p$ 均不满足严格构造及其非退化证明。最后一个端点的首阶横向系数消失。本页不提供趋近这些边界时一致的物理 $D$ 截止，也不处理其他端点构造。$m=1$ 时不存在所需的横向单位球面，该圆周情形不在陈述范围内。

对满仿射秩，[C] 利用精确李代数生成和 Breuillard–Gelander 局部定理，在整个几何区间上证明与菜单条件性无关的稠密性。本页上界是在 (17) 所给较小区间内的独立固定精度定量结论，下界则独立于这两个稠密性论证。确实存在任意小的有限阶尺度：由 (6)，每个充分大的整数 $q$ 都有唯一的小 $D_q$ 使 $\theta(D_q)=2\pi/q$，此时每个从恒等元连续提升的比较都具有阶 $2q$。(19)–(25) 在这些尺度上同样适用。两个证明都不依赖单个生成元的幂稠密。固定非零角后，原文由稠密性和紧性得到每个正容差下的有限覆盖次数；(11) 则在固定容差、角趋小时给出精确的一致阶。

## 紧相位带、比较代价与物理历史 {#ou-clairaut-count-compact-bands}

紧带结论将比较次数与算术相位质量结合起来。下面明确既有算术输入及一致物理常数，从而使同一个尺度适用于全部保留带。

固定 $K\ge1$，置 $b=\log\sqrt2$，采用原文的二进目录 $a_j=2^{-j/2}$，其中 $f(u_j)=ra_j$、$1\le j\le K$。另行指定的选择器为

$$
z_\gamma=|\cos(\gamma\log2/2)|,\qquad
p_\gamma=rz_\gamma/\sqrt2,\qquad y_\gamma=-\log z_\gamma.
\tag{26}
$$

若 $z_\gamma=0$ 则取 $y_\gamma=+\infty$，不属于任何保留带。选择器是指定数据，并非 RH 的推论。采用的恰为 [C] 所解释的经典 RH、Landau 和零点计数输入，均在 [A] 的同一版本。声明 `riemannHypothesis` 在那里由 `New.zeta_zeros_on_line New.grh` 得到。零点载体为开临界带；`zeroMult` 是 `riemannZeta` 的自然数解析阶，`zerosIn A B` 使用 $A<\Im\rho\le B$。规范配置采用相同载体及权重，`zetaZeroConfig_N` 将其计数与 `Ncount` 等同。无参数的 `zetaZeroData` 穷尽且无重复。其 `multiplicity_spec` 通过局部分解为 $(z-\rho)^m$ 乘以解析非零单位来确定储存权重，解析阶的唯一性给出 `zeroMult`。枚举不再增加第二个重数因子；`classicalZeta` 在定义上就是 `riemannZeta`。

因此求和遍历互异正零点，按其解析重数 $m_\gamma$ 加权，$N(T)=\sum_{0<\gamma\le T}m_\gamma$。`PositiveZetaZero` 的 `ordinate j = j.val.im`；包含端点的截止桥使属于 `positiveCutoff rh T` 恰好等价于 $\Im(j)\le T$。约定 `phase v t = exp(v * I * t)` 确定下式的符号，`realMangoldt` 在整数素数幂 $p^k$ 处为 $\log p$，其他位置为零。既有输入对每个固定 $x>1$ 给出

$$
\frac1T\sum_{0<\gamma\le T}m_\gamma e^{i\gamma\log x}
\longrightarrow-\frac{\operatorname{realMangoldt}(x)}{2\pi\sqrt x},
\qquad \frac{T}{N(T)}\longrightarrow0.
\tag{27}
$$

Riemann–von Mangoldt 输入计数区间为 $(T,2T]$；代入 $T/2$ 得到 $N(T)-N(T/2)=\frac{T}{4\pi}(\log\frac{T}{4\pi}+2\log2-1)+O(\log T)$。因此最终 $N(T)\ge cT\log T$，证明第二个极限。经典 RH 输入将 $x^\rho$ 化为 $\sqrt x$ 乘以 (27) 的相位；求和使用解析重数、正侧包含端点的截止，不带调和权重。取 $x=2^\ell$，其中正整数 $\ell$ 固定，第一式分子除以 $T$ 后有有限极限。再乘 $T/N(T)$，便知重数加权经验相位 $\gamma\log2$ 的每个非常数 Fourier 系数均趋零。负频率由共轭处理。一致三角逼近给出 Haar 等分布，无须关于频率的一致输入。对 Haar 相位 $\phi$，半相位 $\phi/2$ 在 $[0,\pi)$ 上均匀分布。在此半相位变量中，满足 $|\cos(\phi/2)|\ge t$ 的两个区间总长为 $2\arccos t$，故 $0\le t\le1$ 时概率为 $2\arccos t/\pi$。因此 $y$ 的推前测度 $\mu$ 具有密度及分布函数

$$
g(y)=\frac{2}{\pi\sqrt{e^{2y}-1}}\quad(y>0),\qquad
M(s)=\int_0^s g(y)\,dy=\frac2\pi\arccos(e^{-s}),
\qquad F_K=M(Kb).
\tag{28}
$$

密度在零点有可积奇性，且在任何有限点都没有原子。这些是固定算术输入的推论，不是关于零点或物理机制的新假设。

给定质量容差 $\tau>0$，再选 $0<h<b/2$ 使

$$
\begin{gathered}
R_h=\bigcup_{j=1}^K[(j-1)b+h,jb-h],\\
P_{j,h}=[ra_je^h/\sqrt2,ra_je^{-h}],\\
\mu(R_h)=\sum_{j=1}^K
\bigl(M(jb-h)-M((j-1)b+h)\bigr)>F_K-\tau.
\end{gathered}
\tag{29}
$$

由可积性及 $h\downarrow0$ 时 $\mu(R_h)\to M(Kb)$，这样的 $h$ 存在，且在 $T,D$ 或菜单之前选定。将第 $j$ 个带配给分岔层 $u_j$，则 $p_\gamma\in P_{j,h}$，并有 $e^{2h}\le f(u_j)^2/p_\gamma^2\le2e^{-2h}$。因此这有限多个紧参数区间与全部严格边界之间均有正余量。

[C] 的紧参数构造 (C18)–(C21) 提供了一致几何区间：(3) 的光滑流、(4) 中 $|F_t|$ 的一致正下界以及含参数隐函数共同给出一个正前缀尺度 $L$，使该区间对上述所有 $(j,p)$ 和所有方向均有效。区间内，全部前行腿保持在 $f>p$，相遇根为正，直角接头确在内部，所需法线重叠为正；输运展开具有一致 $O(D^3)$ 余项。特别地，存在正常数 $k_h,K_h,a_h,A_h$ 及共同的 $D_h>0$，使每个这样的参数与每个 $0<D<D_h$ 都满足

$$
\begin{gathered}
k_hD^2\le\theta(D;p,j)\le K_hD^2,\\
a_h\rho_{\rm aff}(\mathcal Y)
\le\rho(D;p,j;\mathcal Y)
\le A_h\rho_{\rm aff}(\mathcal Y).
\end{gathered}
\tag{30}
$$

常数依赖固定轮廓、$K,h,m$ 及这些物理区间，与菜单方向个数及条件性无关。直接验证第二个断言：在紧集上 (6) 一致成立，$\kappa$ 有正上下界，而 $|c_0|,\sqrt{a_0^2+b_0^2}$ 有正下界。因此 $|c|/\theta$ 与 $d/\theta$ 有正下界，(13) 可一致应用。这样便明确了条件性依赖，而无须对逐点阈值取未经解释的下确界。

再固定逼近精度 $0<\epsilon\le1/2$，必要时将共同几何截止缩小到 $D_{h,\epsilon}\le\min\{D_h,\sqrt{\theta_*(m+1,\epsilon)/K_h}\}$。预先选定**任意一个** $0<D<D_{h,\epsilon}$。对任意仿射张成的有限菜单，(11) 在 $R_h$ 的每个相位均成立；由 (30) 得到一致正常数 $c_h,C_h$，使

$$
\frac{c_h}{D^2\rho_{\rm aff}(\mathcal Y)}
\le N_\epsilon(D;p_\gamma,j,\mathcal Y)
\le\left\lceil\frac{C_h}{D^2\rho_{\rm aff}(\mathcal Y)}\right\rceil.
$$

截止与 $\rho_{\rm aff}$ 无关，即使张成菜单的条件性任意差也适用。特别地，可将 $E$ 的一个正交基所给既有最小菜单 $\{Y_1,-Y_1,Y_2,\ldots,Y_{m-1}\}$ 一次固定。其正 $\rho_{\rm aff}$ 是仅依赖维数的常数，故每个保留相位上的计数为 $\Theta_{m,K,h}(D^{-2})$。当 $m=2$ 时，菜单恰为已知的方向对 $\{Y_1,-Y_1\}$。

在一个给定保留相位上，令 $S=S(D,L;p_\gamma,j)$ 为共同前行体长度，$u_-$ 为出发层，$u(s)$ 为 $s(u)=\int_{u_-}^u(1-p_\gamma^2/f(v)^2)^{-1/2}dv$ 的逆函数。**每个**带符号比较、逆比较或中性往返的精确历史为

$$
\begin{split}
U_*(s)&=U(u(s)),\quad 0\le s\le S,\\
\mathcal U(\lambda)&=
\begin{cases}U_*(\lambda),&0\le\lambda\le S,\\
U_*(2S-\lambda),&S\le\lambda\le2S,
\end{cases}\\
\mathcal U_N(2\ell S+\lambda)&=\mathcal U(\lambda),
\qquad 0\le\ell<N,\quad0\le\lambda\le2S.
\end{split}
\tag{31}
$$

所有词均在同一出发点和标架配准。其中点法线观测是共同抵达轮廓及其逆序。每个字母采用该对路线的抵达法线 $N(B_Y)$ 为参照，并逐字母重新选择参照。不同方向之间无须共用锚点；同一方向重复出现时可以共用同一锚点。这是逐字母的参照选择，并不要求相邻锚点互异。[C] 的 (G10) 表明出发锚点观测并不相等，因而属于不同的观测。

具体地，前行半程的 $Q_*(s)=N(B_Y)\cdot N(\gamma_{iY}(s))$ 与 $i,Y$ 无关：反射给出对 $i$ 的无关性，固定 $q,X$ 的等距变换给出对 $Y$ 的无关性。它在所选区间为正，故其负对数及逆序返回历史也相同。反向遍历比较环路交换组成路线，得到精确的逆 Spin 输运。中性路径及其原路返回在提升输运方程中相消，得到恒等元 $1$，而非 $-1$。这些事实从物理提升层面支持带符号字母表及中性填充。

将 (25) 的任意词用中性字母填充到共同整数次数，例如上面显示的一致上界。端点及 Spin 符号均保持不变，每个部分历史也精确为 (31)。因此，有限目标网，或所有有界词长端点组成的有限集合，都可在该相位实验的这一历史上与中性设置比较。使用的是完整实际比较环路。动量、所配分岔层、$\beta,u_-,u_2,u_+$、相遇根、抵达点、体长度及 $U_*$ 均可随相位变化。即使填充后字母数相同，定理也不要求不同 $p_\gamma$ 之间的历史相等。

$R_h$ 中的每个零点出现因而都具有定量 Spin 比较界。有限多个带端点的极限权重为零，所以其经验重数比例收敛到 $\mu(R_h)>F_K-\tau$。对含有 $K$ 个分岔层的目录 $\mathcal A$，令 $C_T(\mathcal A,D)$ 表示按 $m_\gamma/N(T)$ 加权的覆盖比例：在 $0<\gamma\le T$ 中，至少有一个分岔层允许尺度 $D$ 下的这些严格反射路线。被多个分岔层覆盖的出现只按其重数计一次。对二进目录 $\mathcal A^*=\{u_1,\ldots,u_K\}$，

$$
\liminf_{T\to\infty}C_T(\mathcal A^*,D)
\ge\mu(R_h)>F_K-\tau.
\tag{32}
$$

这是对一个预选 $D$ 同时给出的质量与代价结论。[C] 的独立上界 (C3)–(C5) 保留了每个固定正尺度下的严格损失。具体地，置 $a_*=e^{-b/2}$，以 $f(u_*)=ra_*$ 定义 $u_*$，令 $\sigma=\sin(\sqrt2u_*)>0$，并定义 $\ell_D=b+\log\cos(\min\{\sigma D,\pi/6\})$。则 $b/2<\ell_D<b$，且 $\limsup_{T\to\infty}\sup_{\mathcal A}C_T(\mathcal A,D)\le M(K\ell_D)<F_K$，即使上确界内的目录随 $T$ 变化也成立。因此 (32) 保留了固定尺度损失，也不声称完整固定尺度可行集有极限。既有的 $D\downarrow0$ 极限恢复与此相容；这里没有交换 $D,T$ 两个极限。

## 既有观测论证与连续因子计数 {#ou-clairaut-count-antecedents}

距离与词长观测量 (22) 延续了 [O] 中[“观察的精确等价与近似等价”](appendix-a-common-clock-two-axis-observation.md#观察的精确等价与近似等价)的对偶观测量：在切向球面上，加权词长与距离的下确界恰好给出符合生成元差异界的最大 Lipschitz 振荡。本页将同一下确界用于群本身，把振荡界转回有限离散覆盖界。改在群上工作，使完整 Spin 端点及其两层得以区分。

该章的[“小步长下的平均幂次观察最优界”](appendix-a-common-clock-two-axis-observation.md#小步长下的平均幂次观察最优界)也已经在 $\operatorname{SO}(3)$ 上使用有限频率平滑，将双轴连续导数估计转为有限步估计：构造中心核，并在首个混叠频率以下反演乘子 $(e^{i\xi}-1)/(i\xi)$。(16)–(20) 采用同一机制。本页的正有限频率核作用于**忠实 Spin**，允许半整数轨道频率并区分两层；导数估计对**每个张成的有限星形菜单**具有精确的 $1/\rho$ 因子；离散词代价推导中的平滑与角截止均不依赖 $\rho$。近不动向量论证给出同阶下界。既有双正交轴的舍入 Euler 网及细误差改进保持其原适用范围。

Hamada [H] 最小化的是每个因子可绕两轴之一取**任意**角时的因子数。其定理 3.1 将最坏目标公式归于 Lowenthal：若无向轴的锐夹角为 $\delta\in(0,\pi/2]$，则在 $\operatorname{SO}(3)$ 或 $\operatorname{SU}(2)$ 上，最大连续因子数均为 $\lceil\pi/\delta\rceil+1$。这与固定角字母数是不同的计数。二维 $H_0$ 中两个单位星形方向的带符号凸包内半径为 $\sin(\delta/2)$，其小夹角尺度因而与连续 $1/\delta$ 障碍一致。将 $O(1/\delta)$ 个任意角因子逐一舍入为固定 $\theta$ 步的幂，虽使用 $O(1/(\theta\delta))$ 个字母，直接误差界却为 $O(\theta/\delta)$。仅凭这一计算需要相对截止，无法证明 (11)。本页连续路径用于 (15) 的导数界，离散转换 (22)–(25) 避开了这种误差累积。实际 $m=2$ 反射菜单的两个方向为 $(cv\pm dY)/\theta$，满足 $\rho=\min(|c|,d)/\theta=\sin(\delta/2)$。在固定严格紧物理带上它有正下界；任意菜单条件性退化首先可在更高横向维数中出现。物理比值引起的条件性损失仍由精确定义 (7) 纳入定理。

## 来源与依赖范围 {#ou-clairaut-count-sources}

- **[C]** 《共同 Clairaut 钟下的方向秩与尺度覆盖》，[不可变中文版源文](https://github.com/the-omega-institute/trureturing-books/blob/8551f06178aa0f04ae4f678a4b92499603acbf76/books/omega-unification/zh/appendix-g-clairaut-affine-coverage.md)。(G1)–(G11) 给出精确体路线、配准与历史；(A3)–(A12) 给出精确星形对数、从恒等元连续确定的提升、仿射秩及有限阶尺度；(C8)–(C10) 给出加权相位等分布；(C18)–(C21) 给出严格紧带及一致几何展开。上文采用这些几何结果。(C5) 是独立的固定正尺度覆盖上界。
- **[O]** 《等时切向返回的观察不变量》，[书内章节](appendix-a-common-clock-two-axis-observation.md)、[不可变英文版源文](https://github.com/the-omega-institute/trureturing-books/blob/9cb78a256660f0bd80f0ea5c714223d8ff272743/books/omega-unification/en/appendix-a-common-clock-two-axis-observation.md)。先行方法为距离与词长的对偶公式、双轴词覆盖，以及“小步长下的平均幂次观察最优界”中的有限频率平滑与离散乘子论证。其球面观测和算术读数结果并非 (11) 的前提。
- **[H]** Mitsuru Hamada, *The minimum number of rotations about two axes for constructing an arbitrarily fixed rotation*, Royal Society Open Science **1**, 140145 (2014)，[DOI 10.1098/rsos.140145](https://doi.org/10.1098/rsos.140145)。§3.1 定义任意角因子；定理 3.1 陈述两个群上的 Lowenthal 最坏目标计数。这里用它解释计数差别，(11) 的证明不依赖它。
- **[A]** 算术输入恰为 [C] 所标明并解释的冻结声明，全部链接固定在同一不可变版本：[GRH.lean，`riemannHypothesis`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18)；[LandauFixed/Cutoff.lean，`actual_fixed_phase_tendsto`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86)；[LandauUniformCutoff.lean，包含截止端点的桥接](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.lean#L59)；以及 [UnconditionalCanonicalZeroData.lean，规范数据与 Riemann–von Mangoldt 输入](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L41)。重数、载体和相位约定按 [C] 的解释：[ZetaCore/Statement.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Statement.lean#L47)、[StatementSeamClosed.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaSeam/StatementSeamClosed.lean#L35)、[ZeroSum.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroSum.lean#L32)、[Convention.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Convention.lean#L36)、[ZetaOrdinatePhaseStiffness.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/ZetaOrdinatePhaseStiffness.lean#L21)、[RHRootWeightedSine.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHRootWeightedSine.lean#L163)、[DirichletPolynomialMeanSquare.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Analytic/Asymptotics/DirichletPolynomialMeanSquare.lean#L22)、[LandauFixed/Vertical.lean](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Vertical.lean#L94)、[ZetaCore/Hypotheses.lean，`RiemannVonMangoldt.main`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Hypotheses.lean#L75)，及 [ZetaCore/Defs.lean，`l`、`ell1`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Defs.lean#L290)。它们用于相位质量结论 (26)–(32)。

群的定量证明 (14)–(25) 已在本页完整给出。物理与算术输入保持上述固定来源的范围；相位选择器是另行指定的数据。比较次数的书面证明及其紧带推论，与所引冻结算术声明是不同层面的结果。
