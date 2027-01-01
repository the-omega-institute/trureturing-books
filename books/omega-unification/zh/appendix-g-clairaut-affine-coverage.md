# 共同 Clairaut 钟下的方向秩与尺度覆盖

同一条 Clairaut 钟可以容纳多少独立的输运方向？预先固定一个正角尺度后，又有多少相位仍容许这些路线？本页证明两个相接的结果：在每个充分小的正尺度，有限方向菜单稠密生成 $\mathrm{Spin}(m+1)$ 当且仅当它仿射张成横向空间，最少恰需 $m$ 个比较类型；对 $K$ 个预选分裂层，每个固定正尺度都有一致的覆盖损失，而一个预先选定的充分小尺度能在严格紧带上恢复任意接近逐相位最优的覆盖率。两者使用下面同一套实际测地线几何。

## 精确反射路线与共同配准 {#ou-clairaut-shared-geometry}

取 $m\geq2$，并定义

$$
\begin{aligned}
u_0&=\frac{\pi}{4\sqrt2},& r&=\frac{\sqrt2-1}{2},\\
f(u)&=\frac{\sqrt2\cos(\sqrt2u)-1}{2},&
U(u)&=\frac{1+\sqrt2\sin(\sqrt2u)}2.
\end{aligned}
\tag{G1}
$$

正则超曲面 $M_m=\{\mathcal X(u,n)=(U(u),f(u)n):|u|<u_0,\ n\in S^m\}\subset\mathbb R^{m+2}$ 的诱导度量与单位法向为

$$
g=du^2+f(u)^2g_{S^m},\qquad
N(u,n)=(\sin(\sqrt2u),\cos(\sqrt2u)n).
\tag{G2}
$$

记 $e=\partial_u$。球面的单位切向量 $Z$ 对应体上的单位角向量 $(0,Z)$；$\mathcal X$ 对球面方向 $Z$ 的微分是 $f(u)(0,Z)$。固定动量 $0<p<r$、正分裂层 $u_1\in(0,u_0)$，满足 $p<f_1:=f(u_1)<\sqrt2p$。固定 $q\in S^m$ 及单位 $X\in T_qS^m$，并令

$$
\begin{aligned}
E&=X^\perp\cap T_qS^m,\\
\beta&=\arccos(1-f_1^2/p^2)\in(\pi/2,\pi),\\
X_Y&=\cos\beta\,X+\sin\beta\,Y\quad(Y\in S(E)).
\end{aligned}
\tag{G3}
$$

这里的前向路线按体弧长取单位速度，每条测地线腿及其端点、接合处的单侧切向均满足 $\dot u>0$。接合处连续匹配被输运的向量。角方程 $\nabla^S_s\dot n=-2(f'/f)\dot u\dot n$ 守恒 $p=f^2|\dot n|$；单位速度方程给出

$$
\dot u=\sqrt{1-p^2/f(u)^2},\qquad
\frac{dw}{du}=H_p(u):=\frac{p}{f(u)\sqrt{f(u)^2-p^2}}.
\tag{G4}
$$

$w$ 是球面弧长，角路径是以 $w$ 为单位速度的大圆。反过来，大圆复合 (G4) 满足角方程，且 $\ddot u=p^2f'/f^3=ff'|\dot n|^2$，所以确实是体测地线。同一 $p$ 的接合切向内积为 $1-p^2/f^2+(p^2/f^2)\cos\beta_i$，故直角恰等价于 $\cos\beta_i=1-f(u_i)^2/p^2$。

选正球面前缀长度 $L$，由 $\int_{u_-}^{u_1}H_p\,du=L$ 定义 $u_-<u_1$。前缀从 $A=\mathcal X(u_-,\cos L\,q-\sin L\,X)$ 沿大圆到达 $P=\mathcal X(u_1,q)$，到达角切向为 $X$。所有区间都选在 $f>p$ 内。给定小正尺度 $D$，由 $\int_{u_1}^{u_2}H_p\,du=D$ 定义 $u_2>u_1$，并令 $\beta_2=\arccos(1-f(u_2)^2/p^2)$。写

$$
\begin{aligned}
C&=\cos(\beta/2),& S_0&=\sin(\beta/2),\\
a_Y&=CX+S_0Y,& b_Y&=S_0X-CY,\\
t_+&=Ca_Y+S_0b_Y=X,& t_-&=Ca_Y-S_0b_Y=X_Y.
\end{aligned}
\tag{G5}
$$

在 $\operatorname{span}(q,a_Y,b_Y)$ 内，令 $J_Y$ 固定 $q,a_Y$ 并反转 $b_Y$。两条中腿到达 $u_2$ 时的球面点、切向及最后出射切向为

$$
\begin{aligned}
q_\pm&=\cos D\,q+\sin D\,t_\pm,&
v_\pm&=-\sin D\,q+\cos D\,t_\pm,\\
m_+&=-S_0a_Y+Cb_Y,&m_-&=J_Ym_+,\\
z_\pm&=\cos\beta_2\,v_\pm-\sin\beta_2\,m_\pm.
\end{aligned}
\tag{G6}
$$

$m_\pm$ 是与 $q_\pm,v_\pm$ 正交的单位向量，所以这两次接合都是体上的直角。最后的大圆腿 $\cos t\,q_\pm+\sin t\,z_\pm$ 在 $b_Y$ 坐标同时为零时相遇，即

$$
F(t,D)=S_0\sin D\cos t+
(S_0\cos\beta_2\cos D-C\sin\beta_2)\sin t=0.
\tag{G7}
$$

在 $(t,D)=(0,0)$，$F=0$、$F_D=S_0$，且 $F_t=S_0\cos\beta-C\sin\beta=-S_0\ne0$。隐函数定理给出唯一的小根支 $t(D)=D+O(D^2)>0$。由 $\int_{u_2}^{u_+}H_p\,du=t(D)$ 定义 $u_+>u_2$，两条末腿到达同一点 $B_Y$。路线 $\gamma_{1Y}$ 在 $P$ 平滑继续、在 $u_2$ 转弯；$\gamma_{2Y}$ 在两个层都转弯。正前缀、中腿和末腿保证它们分别恰有一个、两个真正的内部直角。

所有公式都在角三平面 $\operatorname{span}(q,X,Y)$ 内。固定该平面的角反射是体等距映射，其不动子流形由测地线唯一性全测地。因此这些嵌入路线在每个 $M_m$ 上都成立。固定 $q,X$ 的等距映射可将任意 $Y$ 送到另一方向，保留整个前缀，并将所有路线送到对应路线；$u_-,u_1,u_2,u_+,t(D)$ 及体长度 $S=S(D,L)$ 因而与 $Y$ 无关。共同前向钟恰为

$$
\begin{aligned}
s(u)&=\int_{u_-}^{u}\frac{dv}{\sqrt{1-p^2/f(v)^2}},\\
U_*(s)&=U(u(s)),\quad 0\leq s\leq S.
\end{aligned}
\tag{G8}
$$

钟在空间接合处仍光滑。共同到达只在每一比较对内成立；$B_Y$ 可以随 $Y$ 变化。

在 $P$ 使用一个有向正交标架。设 $T_{iY}:T_PM_m\to T_{B_Y}M_m$ 是分裂后的平行输运，$F_A:T_AM_m\to T_PM_m$ 是共同前缀输运。本页固定比较方向为一接合路线前行、二接合路线反行，故

$$
G_Y(D)=T_{2Y}^{-1}T_{1Y},\qquad
G_{A,Y}(D)=F_A^{-1}G_Y(D)F_A.
\tag{G9}
$$

对标准双覆盖 $\pi:\mathrm{Spin}(m+1)\to\mathrm{SO}(m+1)$，选随 $D\downarrow0$ 趋于 $1$ 的连续提升 $\widetilde G_Y(D)$。出发点提升也由同一前缀共轭给出。

### 到达锚点、观测与词历史 {#ou-clairaut-anchor-history}

对锚点 $B$ 定义 $Q_B(\gamma(s))=N(B)\cdot N(\gamma(s))$，并在正值域定义 $-\log Q_B$。反射 $J_Y$ 交换分裂后的路线并固定它们的到达方向；法向的等变性使两条路线的到达锚点观测逐时相等，前缀上则因路线重合而相等。固定 $q,X$ 的等距映射也固定 $A$ 和前缀，故所有 $Y$ 有一个相同的标量到达轮廓 $Q_*(s)$，其中每个方向使用自己的 $B_Y$。

取以 $N(P)$ 为中心、半径小于 $\pi/4$ 的法向球冠。先取 $0<L<L_0(p,u_1)$ 使前缀留在球冠，再一致缩小 $D$ 使所有余腿也留在其中。球冠内任意两法向的内积为正；后一个尺度限制与 $L,Y$ 及菜单无关。相反，出发锚点在中腿 $0<w<D$ 上严格区分路线：

$$
Q_A(\gamma_{1Y})-Q_A(\gamma_{2Y})
=-2\cos(\sqrt2u_-)\cos(\sqrt2u(w))S_0^2\sin L\sin w<0.
\tag{G10}
$$

这是因为两角方向之差是 $2S_0\sin w\,b_Y$，而出发方向的 $b_Y$ 分量是 $-S_0\sin L$。相等观测的锚点选择因而不可换成出发点。

一个字母沿 $\gamma_{1Y}$ 出发、沿 $\gamma_{2Y}$ 返回，逆字母交换两路，中性字母沿任一路出发再原路返回。它们都回到 $A$，长度为 $2S$，完整钟均为

$$
\mathcal U(\tau)=
\begin{cases}
U_*(\tau),&0\leq\tau\leq S,\\
U_*(2S-\tau),&S\leq\tau\leq2S.
\end{cases}
\tag{G11}
$$

中点法向观测也都是 $Q_*$ 接其反向，但每个字母使用自己的到达法向，下一字母重置参照；整个词没有一个共同固定到达锚点。$N$ 个字母在 $\ell=2jS+\tau$、$0\leq j<N$ 上重复 (G11)，在每段部分历史上都相等。闭路的出半程前向、返半程后向，直角数说的是原来的前向组成路线。时间顺序的输运积把最后字母放在左边。$k$ 种比较在固定字数 $N$ 下至多给出 $(2k+1)^N$ 个词；稠密性涉及所有字数的并。对有限多个目标和正容差，各取一个逼近词，再用中性字母补齐到最大字数，就得到同样的完整历史与重置中点观测。所有作用都由 (G9) 配准在一个出发标架。

在 $m=2$ 的原比较中，[G10, §4.2, (34)–(37)] 还保留了精确的顺序读数区别：两种顺序的连续 Spin 提升有完全相同的半迹，而配准子午探针的 Hopf 像在 $D^4$ 阶分离。实际出发探针是 $e_A=F_A^{-1}e$，不能换成在 $A$ 另选的子午向量。这一已有方向读数与下述联合生成判据分别回答不同的问题。

## 方向的仿射秩与最少比较数 {#ou-clairaut-affine-rank}

::: {.theorem #thm-ou-clairaut-affine-spin title="共同 Clairaut 钟下的仿射张成判据" status="written-proof" proof="pf-ou-clairaut-affine-spin" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4702"}
对 (G1)–(G9) 的固定 $m\geq2,p,u_1$，存在 $D_0=D_0(m,p,u_1)>0$，使每个 $0<D<D_0$ 和每个有限菜单 $\mathcal Y=\{Y_1,\ldots,Y_k\}\subset S(E)$ 都满足

$$
\overline{\langle\widetilde G_{Y_1}(D),\ldots,
\widetilde G_{Y_k}(D)\rangle}=\mathrm{Spin}(m+1)
\quad\Longleftrightarrow\quad \operatorname{aff}(\mathcal Y)=E.
\tag{A1}
$$

等价地，增广向量 $(1,Y_j)$ 张成 $\mathbb R\oplus E$；约定 $\operatorname{aff}(\varnothing)=\varnothing$，空菜单生成恒等子群。同一等价式在共同前缀共轭后的 $A$ 处成立。$D_0$ 与菜单大小、方向间隔、仿射条件数、$q,X$、任何容许的共同前缀以及后续词的目标和容差无关。对短正前缀还可同时保证 (G10)–(G11) 的正观测域。

最少恰需 $m$ 个比较类型。若 $Y_1,\ldots,Y_{m-1}$ 是 $E$ 的正交基，则

$$
\mathcal Y_* =\{Y_1,-Y_1,Y_2,\ldots,Y_{m-1}\}
\tag{A2}
$$

达到最少数；$m=2$ 时恰为两个相反方向。重复、逆向和中性回溯不能降低最少数。非空菜单若仿射维数为 $a<m-1$，其所有投影作用共同固定一个 $m-a-1$ 维子空间。判据在整个小尺度区间成立，同时存在 $D_n\downarrow0$，使所有方向的单个提升在 $D_n$ 处都有精确有限阶 $2n$。
:::

::: {.proof #pf-ou-clairaut-affine-spin}
先求精确对数，再应用局部生成定理。几何输入是本页[精确反射路线](#ou-clairaut-shared-geometry)；早先三维构造的来源见 [G10, §§1–2, 4]。

沿角三平面中的闭路，任意环境常角向量 $Z\in E\cap Y^\perp$ 都与 (G2) 的法向正交，是切向场，且环境导数为零，故平行。因此 $G_Y$ 逐点固定该空间。小 $D$ 时其主对数只作用于 $\operatorname{span}(e,X,Y)$。$E$ 上全正交群的等变性给出精确形式

$$
\begin{aligned}
L_Y(D):=\log G_Y(D)
&=c(D)e\wedge X+(a(D)e+b_1(D)X)\wedge Y,\\
(v\wedge w)z&=\langle v,z\rangle w-\langle w,z\rangle v.
\end{aligned}
\tag{A3}
$$

三维块上的斜映射恰有这三个系数；固定 $e,X$ 并将 $Y$ 送到另一方向的等距映射保留对应基中的系数，所以它们对所有 $Y$ 相同。

取曲率约定 $R(V,W)=[\nabla_V,\nabla_W]-\nabla_{[V,W]}$，令 $\alpha=H_p(u_1)^{-1}>0$、$V=\alpha e+f_1X$、$V_Y=\alpha e+f_1X_Y$。在 $D=0$，两末腿方向分别是 $t_-,t_+$，且 $t(D)/D\to1$。去掉前缀后的四腿在 $P$ 的正规坐标中除以 $D$，逐腿以 $C^1$ 收敛到 $0,V,V+V_Y,V_Y,0$，误差为 $O(D)$。

选在 $P$ 处联络形式为零的正交标架。形式的线性项沿闭路积分为 $D^2R(V,V_Y)$；$O(|x|^2)$ 余项在位置和总变差均为 $O(D)$ 的闭路上积分为 $O(D^3)$。逐腿重标度误差贡献 $O(D^3)$，输运迭代项为 $O(D^4)$。输运方程的联络项带负号，因而

$$
G_Y(D)=I-D^2R(V,V_Y)+O(D^3),\qquad
L_Y(D)=-D^2R(V,V_Y)+O(D^3).
\tag{A4}
$$

测地线方程与 (G7) 在零附近延拓到带符号的 $D$，所以这些是带 $D^2$ 因子的光滑展开，可作后文所需的微分。等距等变性使余项对 $Y$ 一致。

由 (G2) 微分得到主曲率：子午方向为 $\sqrt2$，每个角方向为 $\cos(\sqrt2u)/f(u)$，允许形算子的共同符号选择。Gauss 方程给出子午—角与角—角曲率因子

$$
\begin{aligned}
K_m&=-f''(u_1)/f_1>0,& K_t&=(1-f'(u_1)^2)/f_1^2>0,\\
R(e,X)&=-K_me\wedge X,& R(X,Y)&=-K_tX\wedge Y.
\end{aligned}
\tag{A5}
$$

展开 (A4) 得到

$$
\begin{aligned}
D^{-2}c(D)&\longrightarrow c_0=K_m\alpha f_1(\cos\beta-1)\ne0,\\
D^{-2}a(D)&\longrightarrow a_0=K_m\alpha f_1\sin\beta>0,\\
D^{-2}b_1(D)&\longrightarrow b_0=K_tf_1^2\sin\beta>0.
\end{aligned}
\tag{A6}
$$

额外维度仍都是相同主曲率的角方向，所以计算对所有 $m$ 成立。缩小一个只依赖 $p,u_1$ 的区间，可使 $c\ne0$ 且 $W=ae+b_1X\ne0$。

固定该区间中的尺度，令 $d=|W|>0$、$w=W/d$，并在 $\operatorname{span}(e,X)$ 内选单位 $v$ 使 $(w,v)$ 与 $(e,X)$ 同向。则

$$
w\wedge v=e\wedge X,\qquad
L_Y=w\wedge h_Y,\qquad h_Y=cv+dY\in w^\perp.
\tag{A7}
$$

非空菜单令 $H=\operatorname{span}\{h_{Y_j}\}$。映射 $(t,Z)\mapsto ct\,v+dZ$ 是 $\mathbb R\oplus E\to w^\perp$ 的同构；从各 $(1,Y_j)$ 减去 $(1,Y_1)$，得到

$$
\dim H=1+\dim\operatorname{span}\{Y_j-Y_1:j\geq2\}
=1+\dim\operatorname{aff}(\mathcal Y).
\tag{A8}
$$

每个 $\exp L_{Y_j}$ 逐点固定 $(\mathbb Rw\oplus H)^\perp$。若仿射张成不满，这个空间维数为 $m-a-1>0$，投影到 $\mathrm{SO}(m+1)$ 已不稠密，Spin 中也不稠密。例如，若 $Z\ne0$ 且 $\langle Z,Y_j\rangle=b_*$ 对所有 $j$ 成立，则固定向量是 $Z-(db_*/c)v$。这也说明线性张成 $E$ 本身不够。

若仿射张成为 $E$，则 $H=w^\perp$，对数的线性组合给出所有 $w\wedge x$，并且

$$
[w\wedge x,w\wedge y]=x\wedge y\qquad(x,y\perp w).
\tag{A9}
$$

这些映射张成 $\mathfrak{so}(m+1)$。一般菜单生成的李代数恰为 $\mathfrak{so}(\mathbb Rw\oplus H)$，在正交补上为零。这个精确计算不需要方向条件数的估计。

接着核对实际路线提升。局部有向正交标架中的 Levi–Civita 联络是光滑的 $\mathfrak{so}(m+1)$ 形式，经 $d\pi$ 提升即给出从 $1$ 开始的 Spin 输运方程。等价的环境方程为 $Q'=(N'N^T-N(N')^T)Q$；在切向量上它成为 $Z'=-N(N'\cdot Z)$，切向协变导数为零。这是诱导度量的实际联络，在接合处连续匹配向量，不额外施加切向转角。缩小闭路时其提升趋于 $1$，所以

$$
\widetilde G_Y(D)=\exp_{\mathrm{Spin}}((d\pi)^{-1}L_Y(D)).
\tag{A10}
$$

两边是同一连续端点族的提升，并在 $D=0$ 相同，覆盖空间的路径提升唯一性固定了片层。恢复前缀用一个共同 Spin 输运共轭，前缀提升的符号不影响共轭。

Breuillard–Gelander [BG, §2, Theorem 2.1] 断言：连通、拓扑完美的实李群有一个指数与对数互逆的单位邻域 $\Omega$；其中任何有限列，若对数生成全李代数，则生成稠密子群。拓扑完美指交换子群稠密。对 $n=m+1\geq3$，$\mathrm{Spin}(n)$ 连通，且每个坐标双向量都可借第三指标写成两个坐标双向量的括号，故其李代数完美。设 $K$ 为群交换子群的闭包。小交换子展开 $\exp(tA)\exp(tB)\exp(-tA)\exp(-tB)=1+t^2[A,B]+O(t^3)$，令 $t=\sqrt{|s|}$ 并在 $s<0$ 取逆，给出 $K$ 内在单位处切向为 $[A,B]$ 的可微曲线。因此 $K$ 的李代数为全空间，$K$ 含单位邻域、为开子群，由连通性等于整个群。这包括 $n=4$，无需单性。

取不变范数 $\|Z\|^2=-\tfrac12\operatorname{tr}((d\pi Z)^2)$，选半径 $\varepsilon_m>0$，使指数球包含在 $\Omega$ 及对数图内。这个球在共同前缀共轭下不变。由 (A3)–(A6) 及等变性，在一个几何区间上有

$$
\sup_{Y\in S(E)}\|(d\pi)^{-1}L_Y(D)\|
\leq C(p,u_1)D^2\qquad(0<D<D_{\rm geom}(p,u_1)).
\tag{A11}
$$

选 $D_0<D_{\rm geom}$ 且 $C(p,u_1)D_0^2<\varepsilon_m$，便把整个方向族一次放进局部定理邻域。邻域与生成元个数、独立性余量无关；结合 (A9) 得 (A1) 的充分方向，固定向量已给出必要方向。观测域的缩小可并入 $D_0$，而任意容许前缀的输运结论仍由共轭成立。

$m-1$ 维仿射空间至少需 $m$ 个点才能张成。(A2) 的前两个增广向量分离常数坐标和 $Y_1$，其余向量减掉常数部分后给出各 $Y_j$，故达到下界。

最后，(A7) 是简单平面旋转对数，其共同主角满足

$$
\theta(D)=\sqrt{c(D)^2+a(D)^2+b_1(D)^2}
=\kappa D^2+O(D^3),\qquad
\kappa=\sqrt{c_0^2+a_0^2+b_0^2}>0.
\tag{A12}
$$

除以 $D^2$ 后的因子光滑且非零，故 $\theta'(D)=2\kappa D+O(D^2)>0$。每个充分大整数 $n$ 都对应唯一 $D_n\in(0,D_0)$，使 $\theta(D_n)=2\pi/n$，且 $D_n\sim\sqrt{2\pi/(\kappa n)}$。单位片层上的 Spin 提升半角为 $\pi/n$，精确阶为 $2n$；所有 $Y$ 的角相同。因此这些是真正的有限阶尺度，而仿射张成菜单在这些尺度仍稠密。若 $\theta(D)/(2\pi)$ 无理，单个生成元的幂在其圆中稠密；只靠该论证会排除的可数尺度不必从联合生成判据中排除。
:::

严格边界限定了结论：$D=0$ 时闭路塌缩且提升全为 $1$；$L=0$ 时二接合路线的首次转角移到出发点，不再是内部接合。$p=0$ 的前向子午线不能直角接合；$p\geq r$ 不容严格前向；$f_1=p$ 使子午速度为零。$f_1=\sqrt2p$ 时 $X_Y=-X$ 与 $Y$ 无关，(A6) 中 $a_0,b_0$ 消失，当前非退化证明不适用，也不据此断言其他端点构造不可能。$m=1$ 没有横向单位方向，其 Spin 群是圆，不在完美群论证内。本定理没有给出数值 $D_0$ 或趋近这些边界时的一致阈值。

## 固定正尺度的损失与紧带恢复 {#ou-clairaut-scale-coverage}

预选 $K\geq1$ 个正分裂层 $\mathcal A=(u_1,\ldots,u_K)\in(0,u_0)^K$，允许重复，记 $a_j=f(u_j)/r\in(0,1)$。作为额外数据，明确选择

$$
z_\gamma=|\cos(\gamma\log2/2)|,\qquad
p_\gamma=rz_\gamma/\sqrt2.
\tag{C1}
$$

这个选择器不由 RH 或几何推出。若某个层以 $p=p_\gamma$、严格条件 $p<f(u_j)<\sqrt2p$ 及中腿球面长度 $D>0$ 支持 (G3)–(G8) 的精确反射路线，则该零点出现被覆盖。这里固定 (G7) 中 $t(0)=0,t'(0)=1$ 的短支，要求所有区间在 $f>p$，前缀、末腿均为正；不加入绕行腿，也不更换路线族。短支未定义或严格条件失败时，该层不贡献覆盖。设

$$
\begin{aligned}
N(T)&=\sum_{0<\gamma\leq T}m_\gamma,\\
C_T(\mathcal A,D)&=\frac1{N(T)}\sum_{0<\gamma\leq T}m_\gamma
\mathbf1\{\gamma\text{ covered at }(\mathcal A,D)\}.
\end{aligned}
\tag{C2}
$$

求和遍历不同的正零点，$m_\gamma$ 是解析阶。多层覆盖同一零点仍只计一次、权重为 $m_\gamma$；分母对充分大 $T$ 为正。令

$$
\begin{aligned}
b&=\log\sqrt2,& M(s)&=\frac2\pi\arccos(e^{-s}),\\
a_*&=e^{-b/2},& f(u_*)&=ra_*,\\
\sigma&=\sin(\sqrt2u_*)=\sqrt{1-\frac{(1+2ra_*)^2}{2}}>0.
\end{aligned}
\tag{C3}
$$

其中 $s\geq0$，$u_*\in(0,u_0)$ 唯一。对每个 $D>0$，再定义

$$
\theta_D=\min\{\sigma D,\pi/6\},\qquad
\ell_D=b+\log\cos\theta_D,\qquad b/2<\ell_D<b.
\tag{C4}
$$

最后的不等式来自 $\cos(\pi/6)>2^{-1/4}=e^{-b/2}$。

::: {.theorem #thm-ou-clairaut-fixed-scale-coverage title="固定正 Clairaut 尺度的覆盖损失与恢复" status="written-proof" proof="pf-ou-clairaut-fixed-scale-coverage" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 2" request="https://github.com/the-omega-institute/trureturing-requests/issues/4703"}
在证明所列同一固定版本的 RH、Landau 与零点计数输入下，使用 (C1) 的选择器和上述严格反射路线，有以下结论。

1. 尺度容许按每个合法相位分别选择时，$K$ 个固定正分裂层的最大极限可用比例恰为 $F_K=M(Kb)=2\arccos(2^{-K/2})/\pi$。它由 $a_j=2^{-j/2}$、$j=1,\ldots,K$ 达到，且最优宽度除排列外唯一。若分裂层也可随每个 $z>0$ 分别选择，则极限比例为一。
2. 每个固定 $D>0$ 都有对所有菜单一致的严格损失：

$$
\limsup_{T\to\infty}\ \sup_{\mathcal A\in(0,u_0)^K}
C_T(\mathcal A,D)\leq M(K\ell_D)<F_K.
\tag{C5}
$$

   上确界内的分裂层菜单可随 $T$ 移动。这是上界，不是固定 $D$ 的精确最优值或完整可容许集的极限分布律。
3. 固定 $m\geq2$ 与 $\varepsilon>0$。对二进宽度菜单 $\mathcal A^*$，存在 (C18) 的显式严格紧相位带 $R_h$、一个前缀尺度 $L>0$ 和 $D_\varepsilon>0$，均与 $T$ 无关，使每个 $0<D<D_\varepsilon$ 上所有保留相位均支持精确比较，且

$$
\liminf_{T\to\infty}C_T(\mathcal A^*,D)
\geq\mu(R_h)>F_K-\varepsilon.
\tag{C6}
$$

   一个固定的 (A2) 菜单在每个保留动量、每个这样的 $D$ 上稠密生成 $\mathrm{Spin}(m+1)$。更一般地，每个有限方向菜单都服从 (A1)，使用同一 $D_\varepsilon$，与菜单大小、仿射条件数无关。因此

$$
\lim_{D\downarrow0}\liminf_{T\to\infty}C_T(\mathcal A^*,D)
=\lim_{D\downarrow0}\limsup_{T\to\infty}C_T(\mathcal A^*,D)=F_K.
\tag{C7}
$$

   保留带本身有实际极限出现比例；(C7) 是上下密度的小尺度恢复，不预设完整固定 $D$ 可容许集的边界零测度。
:::

::: {.proof #pf-ou-clairaut-fixed-scale-coverage}
### 零点归一化与逐相位最优

先列出算术连接的精确输入，均在[文献与固定源码](#ou-clairaut-sources)所给同一版本。[RH] 的 `riemannHypothesis` 来自 `New.zeta_zeros_on_line New.grh`。[ZD] 的 `IsNontrivialZero` 是开临界带内的零点，`zeroMult` 是 `analyticOrderAt riemannZeta` 的自然数阶，`zerosIn A B` 使用 $A<\Im\rho\leq B$，`Ncount` 对该集合加总此阶。典范配置沿用同一载体和权重，`zetaZeroConfig_N` 将计数识别为 `Ncount`。[ZC] 的无参数 `zetaZeroData` 穷尽且不重复；[ZE] 的 `multiplicity_spec` 以 $(z-\rho)^m$ 乘解析非消失单位给出正精确阶，而 `classicalZeta` 定义上就是 `riemannZeta`。解析阶唯一性使存储权重等于 `zeroMult`，枚举不再额外乘一次重数。

[PZ] 的 `PositiveZetaZero` 是不同的正虚部带内零点，`ordinate j = j.val.im`。[PC] 的 `positiveCutoff rh T` 经 [L] 所用的包含端点桥接，成员恰为 $\Im(j)\leq T$。[PH] 的 `phase v t = exp(v * I * t)` 因而使 [L] 的字面结论成为

$$
\frac1T\sum_{0<\gamma\leq T}m_\gamma e^{i\gamma\log x}
\longrightarrow-\frac{\operatorname{realMangoldt}(x)}{2\pi\sqrt x}
\qquad(x>1\text{ fixed}).
\tag{C8}
$$

[LM] 在整数 $x$ 上定义 `realMangoldt x` 为 $\Lambda(\lfloor x\rfloor)$，非整数上为零；固定 $x=2^n$、$n\geq1$ 时为 $\log2$。RH 输入用于将 $x^\rho$ 转为 $\sqrt x$ 乘此相位；这里没有调和权重或对称 $|\gamma|$ 截止。

[W] 的 Riemann–von Mangoldt `main` 字段由 [ZC] 的 `zetaRiemannVonMangoldt` 提供，计数区间为 $(T,2T]$，且 $\ell_1(T)=\log(T/(2\pi))+2\log2-1$。代入 $T/2$ 得

$$
N(T)-N(T/2)=\frac{T}{4\pi}
\left(\log\frac{T}{4\pi}+2\log2-1\right)+O(\log T).
\tag{C9}
$$

故最终 $N(T)\geq cT\log T$，$T/N(T)\to0$。对每个固定 $n\geq1$，在 (C8) 取 $x=2^n$ 再乘 $T/N(T)$，得到 $\gamma\log2$ 模 $2\pi$ 的归一化 Fourier 系数趋零。负频率取共轭，常数系数为一；以三角多项式一致逼近连续圆函数，得到带这些精确重数权重的 Haar 等分布。这正是 [G10, §8] 的归一化。

Haar 相位 $\phi$ 下，$z=|\cos(\phi/2)|$ 满足

$$
\begin{aligned}
\Pr(z\geq t)&=\frac2\pi\arccos t\quad(0\leq t\leq1),\\
g(y)&=\frac2{\pi\sqrt{e^{2y}-1}},\quad y=-\log z>0,\\
\int_0^s g(y)\,dy&=M(s).
\end{aligned}
\tag{C10}
$$

因为 $\phi/2$ 在 $[0,\pi)$ 上均匀，两个端点保留区间各长 $\arccos t$。$z$ 的分布连续；$y$ 的推前测度记为 $\mu$，其密度 $g$ 严格递减，在零处虽奇异却可积。$z=0$ 从不被覆盖，对应 $y=+\infty$，极限权重为零。

逐相位分裂条件恰为

$$
a<z<\sqrt2a,\qquad
I(a)=(-\log a-b,-\log a)\cap[0,\infty).
\tag{C11}
$$

每层的对数长度至多 $b$。若可测 $E_0\subset[0,\infty)$ 的长度至多 $s>0$，则 $E_0\setminus[0,s]$ 的长度至多 $[0,s]\setminus E_0$ 的长度；前者的 $g\leq g(s)$，后者的 $g\geq g(s)$，积分得到 $\int_{E_0}g\leq M(s)$。严格递减使等号当且仅当 $|E_0|=s$ 且 $E_0=[0,s]$ 相差零测集。可积性保证此论证容许 $g(0)=+\infty$。

对 $K$ 个 (C11) 区间的并应用重排，即得上界 $M(Kb)$。$a_j=e^{-jb}$ 将 $(0,Kb)$ 除端点外恰好铺满，达到上界。反过来，等号要求总长度 $Kb$、无正长度重叠或裁剪，且并集几乎处处为 $(0,Kb)$。按位置排列这 $K$ 个长 $b$ 区间，端点被迫为 $0,b,\ldots,Kb$，所以最优宽度除排列外唯一。有限多个端点由 (C10) 为零极限权重，故这里确有逐相位极限比例。这保留了先前有限 $K$ 的计算。任意 $0<z\leq1$ 都可严格选 $a\in(z/\sqrt2,\min\{z,1\})$，再由 (G7) 选局部尺度；这给出 [G10, §8] 的逐相位选层比例一，特别 $F_1=1/2$。

### 转向距离与移动菜单的一致上界

正半部有 $f'=-\sin(\sqrt2u)<0$。合法宽度 $ra$ 的层 $u_j$ 之后，存在唯一转向层 $u_t>u_j$ 满足 $f(u_t)=p$。剩余球面距离是有限反常积分

$$
A(p,u_j)=\int_{u_j}^{u_t}\frac{p\,du}{f(u)\sqrt{f(u)^2-p^2}}.
\tag{C12}
$$

严格前向的中腿在 $u_2$ 仍须 $f(u_2)>p$，所以必要条件是 $D<A(p,u_j)$；等号会把接合放到 $\dot u=0$，违反约定。它先于相遇根和末腿的条件。

若 $a\leq a_*$，则 $u_j\geq u_*$，整个 $[u_j,u_t]$ 上 $|f'|\geq\sigma$。换元 $v=f(u)$ 得显式上界

$$
A(p,u_j)\leq\frac1\sigma\int_p^{ra}
\frac{p\,dv}{v\sqrt{v^2-p^2}}
=\frac1\sigma\arccos\frac{p}{ra}.
\tag{C13}
$$

$p>0$ 且 $|f'(u_t)|\geq\sigma$，故平方根端点可积。由 $D<A$、(C1) 及 $[0,\pi]$ 上余弦递减，得到必要条件

$$
a<z<\sqrt2a\cos\theta_D.
\tag{C14}
$$

确实 $\arccos(z/(\sqrt2a))>\sigma D\geq\theta_D$；若这个不等式不可能成立，就没有可容许中腿。对应 $y$ 区间裁剪后长度至多 $\ell_D$。若 $a>a_*$，仅 (C11) 已给出 $0\leq y<-\log a<b/2<\ell_D$。两种情形覆盖全部层位置，包括趋近腰部、不能单靠 $|f'|$ 的正下界处理的层。因此任意 $K$ 层的包络并集长度至多 $K\ell_D$，其参考测度至多 $M(K\ell_D)$。

为将此结论一致用于随 $T$ 移动的菜单，不能只用逐个固定区间的等分布。令 $\nu_T$ 在各 $z_\gamma$ 上赋权 $m_\gamma/N(T)$，$\nu$ 为 (C10) 的极限概率测度。则 $\nu_T\Rightarrow\nu$，且极限 CDF $F(t)=1-2\arccos(t)/\pi$ 在 $[0,1]$ 两端也连续。将 CDF 延拓至全实轴，令

$$
F_T(t)=\nu_T((-\infty,t]),\qquad
\Delta_T=\sup_t|F_T(t)-F(t)|\longrightarrow0.
\tag{C15}
$$

直接证明如下：由 $F$ 一致连续，取有限网格使相邻 $F$ 增量至多 $\delta$。弱收敛给出所有网格点的收敛，单调性使中间各点误差至多为最大网格误差加 $\delta$。在 $t<0$ 或 $t\geq1$ 两 CDF 分别恰为零或一；在 $t=0$ 的收敛来自极限无原子。最后令 $\delta\downarrow0$。连续性也给出 $|F_T(t-)-F(t)|\leq\Delta_T$。所以任意端点开闭的区间 $J$，包括单点、含 $0$ 或 $1$ 的区间及空区间，均满足

$$
|\nu_T(J)-\nu(J)|\leq2\Delta_T.
\tag{C16}
$$

将质量写为两个左或右 CDF 值之差即可；单点跳跃也至多 $2\Delta_T$。

在固定坐标对应 $z=e^{-y}$ 下，$a>a_*$ 使用闭包络 $[a,1]$，$a\leq a_*$ 使用 $[a,\min\{1,\sqrt2a\cos\theta_D\}]$；上端小于下端时取空集。它们包含每个被覆盖相位，$y$ 像的长度满足上述上界，端点开闭不改变长度或 $\nu$ 质量。合并为至多 $K$ 个不交区间，再用 (C16)，对每个菜单和充分大 $T$ 得

$$
C_T(\mathcal A,D)\leq M(K\ell_D)+2K\Delta_T.
\tag{C17}
$$

误差与菜单无关，上确界后取 limsup 即为 (C5)。这里仅需正且归一化的经验权重、连续极限 CDF 和固定有限 $K$，无需 $\Delta_T$ 的速率或频率一致的 Landau 定理。

### 严格紧带上的共同几何与 Spin 阈值

二进宽度 $a_j=e^{-jb}$ 下，选 $0<h<b/2$，保留显式相位带及其动量区间

$$
\begin{aligned}
R_h&=\bigcup_{j=1}^K[(j-1)b+h,jb-h],\\
Z_{j,h}&=[a_je^h,\sqrt2a_je^{-h}],\\
P_{j,h}&=[ra_je^h/\sqrt2,ra_je^{-h}].
\end{aligned}
\tag{C18}
$$

对每个 $p\in P_{j,h}$，

$$
\begin{gathered}
e^h\leq\frac{ra_j}{p}\leq\sqrt2e^{-h},\\
1<e^{2h}\leq\frac{(ra_j)^2}{p^2}\leq2e^{-2h}<2.
\end{gathered}
\tag{C19}
$$

故 $p>0$、$f_j-p>0$、$2p^2-f_j^2>0$ 在有限个参数区间上都有一致正余量。且

$$
\mu(R_h)=\sum_{j=1}^K
\bigl(M(jb-h)-M((j-1)b+h)\bigr)\longrightarrow F_K
\qquad(h\downarrow0).
\tag{C20}
$$

这也涵盖 $y=0$ 的可积端点。先选 $h$ 使质量大于 $F_K-\varepsilon$，不依赖零点截止。

现在直接将本页[共同几何](#ou-clairaut-shared-geometry)的 (G3)–(G8) 用于 $u_1=u_j$、$p\in P_{j,h}$，不另定义路线。参数集 $\{(j,p):1\leq j\leq K,p\in P_{j,h}\}$ 紧。由 (C19)，向量场 $du/dw=f\sqrt{f^2-p^2}/p$ 在其邻域光滑；紧性给出一个共同带符号角时间区间，流始终在 $u>0,f>p$ 的正则图内，并保持严格直角范围。(G7) 中 $|F_t(0,0;p,j)|=S_0$ 有一致正下界，参数隐函数定理给出共同区间上的唯一小根 $t(D;p,j)=D+O(D^2)$。有限局部参数图中的根由唯一性在重叠处相合。缩小区间可使 $D/2<t<2D$，再流过 $t$ 就得到 $u_+>u_2$，全程仍为 $f>p$。

再选一个共同小 $L>0$，使所有参数的反向角流 $L$ 都留在同一严格正则区。此时 (G5)–(G7) 给出的正前缀、正中腿、正末腿恰构成一与二内部直角路线；(G6) 中非零 $\sin\beta_2$ 分量改变大圆平面，保留的是全体上的路线，不是 [S] 的固定有向截面路线。(G8) 给出每一 $(j,p,D,L)$ 实验的精确共同钟；(G10) 给出出发观测的严格分离。所有法向在 $L,D\to0$ 时对紧参数及方向一致趋近分裂法向，故先统一选小 $L$，再缩小共同 $D$ 阈值，就保证所有端点内积为正。到达观测及其对数逐时相同，参照始终是每对自己的到达法向。

紧参数上的 Spin 结论也须一致证明，不能取一组未解释的逐点阈值的下确界。应用 (A3)–(A6)，将 $u_1,f_1$ 换为 $u_j,f_j$。重标度四腿逐腿以 $C^1$ 收敛到相应平行四边形；光滑流、相遇根、输运方程都在所选邻域延拓到带符号 $D$，所以 (A4) 的 $O(D^3)$ 余项在紧参数上一致。等变性再使其对整个方向球面一致。(A6) 的三个首项连续，且其绝对值在 (C18)–(C19) 上均有正下界；$\alpha$、曲率因子及严格角余量同样有正下界。因此有共同区间满足

$$
\begin{gathered}
c(D;p,j)\ne0,\qquad W(D;p,j)\ne0,\\
\sup_{j,p,Y}\|(d\pi)^{-1}L_Y(D;p,j)\|\leq C_hD^2.
\end{gathered}
\tag{C21}
$$

(A7)–(A9) 是逐参数的精确代数：非满仿射菜单固定正维补空间，满仿射菜单生成全李代数。实际路线提升仍由 (A10) 及 (G9) 的共同前缀共轭给出。第一证明已核对 Spin 的连通性、拓扑完美性及 [BG] 的全部假设；同一不变指数球结合 (C21)，把所有参数和所有方向同时放进其局部生成邻域。这给出一个共同小尺度区间上的 (A1)，与菜单大小及条件数无关。一次固定 (A2) 即以最少 $m$ 个比较在每个保留相位上生成全 Spin；$m=2$ 时仍恰为 $\{Y_1,-Y_1\}$。

选 $D_\varepsilon$ 小于上述几何、正观测域、对数图和局部生成阈值，再任取一个 $0<D<D_\varepsilon$。固定数据是轮廓、$K,m$、分裂菜单、$h,q,X$、方向菜单、前缀角尺度 $L$ 和角尺度 $D$，均不随 $T$ 或后续词目标、容差改变。动量由相位规定；所选层索引、$\beta,u_-,u_2,u_+,t$、体腿长、到达点和钟可以随 $(j,p)$ 改变。同一实验内各字母的钟才共同，不要求跨动量的体长度相同或跨方向的到达点相同。闭字母与中性补齐的历史由 (G11) 给出，稠密性仍允许无界字数。

每个 $y_\gamma\in R_h$ 的出现由所属层覆盖，并有上述全 Spin 菜单。带的有限端点由 (C10) 为零极限权重，经验重数比例因而收敛到 $\mu(R_h)$，证明 (C6)。另一方面，逐相位合法性总蕴含 (C11)，所以固定二进菜单的 limsup 至多 $F_K$。对每个 $\varepsilon$，下界对所有 $0<D<D_\varepsilon$ 成立，夹逼便给出 (C7) 的两个外层极限。这里没有交换 $T,D$ 的极限，也未证明每个固定 $D$ 的完整覆盖率有极限或有精确最优菜单。
:::

## 已有有理逆 Gauss 构造的贡献 {#ou-clairaut-rational-credit}

连续测地线比较之外，[G10, §§5–6] 和 [R] 已给出独立的有理法向弧例子。其既有有限输入是 $D=0.08$ 的两个闭有理法向采样环，基点为 $N_*=(7,24,0,0)/25$，角标架为 $q=(1,0,0)$、$X=(0,3/5,4/5)$、$Y_1=(0,-4/5,3/5)$，共同切子午向量为 $(24,-7,0,0)/25$。第二环是第一环在固定 $q,X$、反转 $Y_1$ 下的反射。在一个共同有理正交切标架中，既有精确整数断言给出 Spin 整数分子 $a,b$ 满足

$$
\begin{gathered}
a_0,b_0>0,\qquad a_0^2|b|^2=b_0^2|a|^2,\\
3|a|^2<4a_0^2<4|a|^2,\qquad
3|b|^2<4b_0^2<4|b|^2,\qquad
a_{\rm vec}\times b_{\rm vec}\ne0.
\end{gathered}
\tag{R1}
$$

相应切旋转迹 $4a_0^2/|a|^2-1$ 及 $4b_0^2/|b|^2-1$ 都在 $(2,3)$，主角相等而轴不平行。源码记录每环 52 条边，另有一次 208 转移的带标签交换子 Ω-FRACTRAN 执行；这不是每个词的重放，也不是高维编译器。本页引用这些已记录断言及成功重放，不作新重放。

连续有理单位法向 $N,P$ 若 $c_N=N\cdot P>-1$，则最小法向旋转为

$$
B=PN^T-NP^T,\qquad C(P,N)=I+B+\frac{B^2}{1+c_N}.
\tag{R2}
$$

它在 $\operatorname{span}(N,P)$ 内沿小角将 $N$ 送至 $P$，在正交补上恒等，故是有理特殊正交矩阵、正交等变，且逆为 $C(N,P)$。沿法向短大圆，它解第一证明中的环境联络方程。腰带 $|N_0|<1/\sqrt2$ 上的逆 Gauss 映射为

$$
\begin{aligned}
u&=\frac{\arcsin N_0}{\sqrt2},\\
n&=\frac{N_{\rm vec}}{\sqrt{1-N_0^2}},\qquad
\mathcal X=\mathcal X(u,n).
\end{aligned}
\tag{R3}
$$

既有重放检验 $|N_0|,|P_0|<1/2$ 和 $N\cdot P\geq1/2$。对 $z_t=(1-t)N+tP$，$|z_t|^2\geq(1+N\cdot P)/2\geq3/4$，且 $|(z_t)_0|<1/2$，故整条归一化弦的小圆弧第一坐标绝对值小于 $1/\sqrt3<1/\sqrt2$。每条边因而确有体上逆 Gauss 路线，(R2) 是其精确 Levi–Civita 输运。反转顶点给出精确逆输运，共用基点给出共同切配准。

将有理角标架扩充为 $Y_1,\ldots,Y_{m-1}$，用固定 $q,X$ 且交换 $Y_1,Y_j$ 的有理等距映射复制第一环，再取 $-Y_1$ 反射，得到 (A2) 的 $m$ 个有理环。它们固定额外正交方向，非平凡三维块有相同角与迹；精确对数仍为 (A3)。原 $\pm Y_1$ 的不平行轴迫使 $c\ne0,W\ne0$，否则两对数同轴，故 (A7)–(A9) 仍适用。

这些有理块都是无限阶：若有限阶，特征值为单位根，迹是有理代数整数，必为整数，与 $2<\operatorname{tr}<3$ 矛盾。因此角除以 $2\pi$ 无理，各连续边提升的幂在相应 Spin 圆上稠密；另一片层亦如此。生成群闭包含这些圆及其李代数，由 (A8)–(A9) 对 (A2) 得全李代数，故为连通 Spin 群的开子群，等于整个群。同一模板少于 $m$ 个成员留下非零固定补空间，所以最少数仍恰为 $m$。

这保留了先前 $m=2$ 的等角、不同轴、单个无限阶、有理精确输运及带守卫重放贡献。选样的球面射击是数值步骤，(R1) 及后续有理恒等式针对选出的有限样本。其逆 Gauss 路线通常没有体测地线腿或精确直角；(G8)、(G11) 的逐时钟与到达轮廓相等属于原精确比较族，不能由采样逼近移到这些路径上。

## 文献与固定源码 {#ou-clairaut-sources}

[G10] 给出三维反射几何、共同基点与词钟，并在 §4.1 以单个圆的无理转角证明可数例外集之外的双控制稠密性。本页定理 1 以精确仿射秩和 [BG] 去掉该尺度排除，并扩充到 $S^m$；定理 2 保留逐相位有限菜单最优值，证明固定尺度损失和紧参数恢复。[S] 的固定有向截面分类是另一个受限族。下列早期书稿均按不可变源码归属引用，本页两证明的几何已在本页完整给出。

- **[BG]** E. Breuillard and T. Gelander, *On dense free subgroups of Lie groups*, Journal of Algebra **261**(2), 448–467 (2003), [DOI 10.1016/S0021-8693(02)00675-0](https://doi.org/10.1016/S0021-8693(02)00675-0)，[固定原始版本 §2, Theorem 2.1](https://arxiv.org/abs/math/0206236v2)。该 DOI 支持所引用的局部李群定理。
- **[G10]** *Common clocks and different transports on the minimal arc body*，[固定源码](https://github.com/the-omega-institute/trureturing-books/blob/92fc6fd6f60fe378d649d93131f57875fdb77243/books/omega-unification/en/appendix-g-clairaut-full-body.md)，§§1–2 为路线、§4 为词历史、§§5–6 为有理样本与重放、§8 为选择器和零点归一化。
- **[R]** *clairaut-holonomy-replay.py*，[固定实验源码](https://github.com/the-omega-institute/trureturing-experiments/blob/63e3e0abb709cd5dda309883d0b75eabc1890379/experiments/omega-unification/written-proof-certificates/clairaut-holonomy-replay.py)，有限整数断言与数值射击的分工见 [G10, §6]。
- **[S]** *One and Two Right Turns under a Common Clairaut Clock*，[固定有向截面分类源码](https://github.com/the-omega-institute/trureturing-books/blob/366ef2de69e2d9defa639ab25f42b8bfb73edb38/books/omega-unification/en/appendix-g-clairaut-clock-right-turns.md)。
- **[RH]** [GRH.lean, `riemannHypothesis`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Zeros/GRH.lean#L18)。
- **[L]** [LandauFixed/Cutoff.lean, `actual_fixed_phase_tendsto`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Cutoff.lean#L86)，以及 [LandauUniformCutoff.lean, 包含端点桥接](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.lean#L59)。
- **[ZD]** [ZetaCore/Statement.lean, 零点与重数定义](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Statement.lean#L47)，以及 [StatementSeamClosed.lean, `zetaZeroConfig_N`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaSeam/StatementSeamClosed.lean#L35)。
- **[ZC]** [UnconditionalCanonicalZeroData.lean, `zetaRiemannVonMangoldt`, `zetaZeroData`, `zetaZeroData_exhaustiveUnique`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L41)。
- **[ZE]** [ZeroSum.lean, `HasZetaZeroMultiplicity`, `ZeroData.multiplicity_spec`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroSum.lean#L32)，以及 [Convention.lean, `classicalZeta`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Convention.lean#L36)。
- **[PZ]** [ZetaOrdinatePhaseStiffness.lean, 正零点与 `ordinate`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZeroData/ZetaOrdinatePhaseStiffness.lean#L21)。
- **[PC]** [RHRootWeightedSine.lean, `positiveCutoff`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/Mertens/IntegratedExplicit/PrimePower/SublinearOrder/RHRootWeightedSine.lean#L163)。
- **[PH]** [DirichletPolynomialMeanSquare.lean, `phase`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Analytic/Asymptotics/DirichletPolynomialMeanSquare.lean#L22)。
- **[LM]** [LandauFixed/Vertical.lean, `realMangoldt`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaExplicit/LandauFixed/Vertical.lean#L94)。
- **[W]** [ZetaCore/Hypotheses.lean, `RiemannVonMangoldt.main`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Hypotheses.lean#L75)，以及 [ZetaCore/Defs.lean, `l`, `ell1`](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Weil/ZetaCore/Defs.lean#L290)。
