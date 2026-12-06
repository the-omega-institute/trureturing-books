# H.3 四维真空小因果菱形的潮汐体积系数 {#sec-ou-apph-vacuum-causal-diamond}

在光滑四维真空时空中，固定中点观察者，并以两端点之间的完整测地固有时 $\tau$ 定义小因果菱形，体积相对平直值的四阶修正系数是什么？答案是中点 Weyl 张量电、磁两部分以正系数加权的平方和：

$$
\boxed{\displaystyle
\frac{V(\tau)}{\pi\tau^4/24}
=1+\tau^4\left(\frac{17}{10080}E_{ij}E_{ij}
                     +\frac{1}{3360}B_{ij}B_{ij}\right)+O(\tau^6).}
\tag{1}
$$

本节给出这一局部展开的完整书面论证（`ARGUED`）：先证明不变量分类的穷尽性，再用精确平面波和史瓦西几何确定两个系数，最后逐式比较 Wang（2019）arXiv v2 的式 (79)。
原文展开体积密度中的电项符号与最终磁系数中的二倍因子，分别解释两处数值差异。
本书作者 Auric 与 Lexa 在此承担完整推导的书面论证责任；
所用方法是光滑局部几何与实分析，不作形式化验证或新颖性声明。

先固定全部适用条件。
设 $(M,g)$ 是光滑、已赋时间定向的四维洛伦兹流形，号差为 $(-+++)$，且 $p$ 的一个邻域上有 $\operatorname{Ric}=0$。
固定未来指向的单位类时向量 $u\in T_pM$。
在 $p$ 的一个充分小、相对紧、因果凸且正规凸的邻域 $N$ 内工作，并选 $\tau_0>0$，使得 $0<\tau<\tau_0$ 时区间及其闭包均位于 $N$。
端点与体积定义为

$$
p_- =\exp_p(-\tau u/2),\qquad p_+=\exp_p(\tau u/2),\qquad
V(\tau)=\operatorname{Vol}_g\bigl(I^+(p_-)\cap I^-(p_+)\bigr).
\tag{2}
$$

因果凸性保证局部区间等于环境时空中计算的区间。连接两端点的测地线按单位速率参数化，长度为 $\tau$。这里把具有上述性质的邻域的存在明确列为局部因果假设；并不声称具有任意环境因果病态的点也满足它。

在 $p$ 处任取有向正交标架 $(e_0=u,e_1,e_2,e_3)$，规定 $\epsilon_{123}=1$，定义

$$
E_{ij}=C_{i0j0},\qquad B_{ij}=\tfrac12\epsilon_{jkl}C_{i0kl},\qquad
E^2=\sum_{i,j=1}^3 E_{ij}^2,\quad B^2=\sum_{i,j=1}^3 B_{ij}^2.
\tag{3}
$$

式 (1) 右侧所有张量都在 $p$ 处取值。余项常数可依赖固定的度规、邻域、点与向量；这是 $\tau\to0^+$ 时的泰勒渐近式，不是收敛无穷级数，也不是对所有度规一致的估计。特别地，

$$
L:=\lim_{\tau\to0^+}\tau^{-4}
\left[\frac{24V(\tau)}{\pi\tau^4}-1\right]
=\frac{17}{10080}E^2+\frac{1}{3360}B^2.
\tag{4}
$$

因此 $L\geq0$，且 $L=0$ 当且仅当 $C(p)=0$。邻域平直时，每个充分小的区间都有精确的平直体积。仅中点曲率为零时，只能得到 $V/V_0=1+O(\tau^6)$，不能断言邻域平直或余项的符号。

先对每个固定观察者取上述极限，再比较不同观察者，便得到
[H.4 的加权 Weyl 观察者谱](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-observer-spectrum)；
保留每个观察者的标签后，[H.5](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-profile-fibres)进一步确定整个系数函数的精确张量纤维。
本节的 $L$ 是式 (4) 的固定观察者极限；H.4 的 $L=\sum_i|\lambda_i|^2$ 则是谱不变量。
这种比较不要求、也不提供对无界推进一致的几何余项估计。

这一结果补全[第十五章潮汐体积检验](ch15-unified-verdict-and-open-roadmap.md)中原先有条件的一般局部系数。
输入已经包含光滑洛伦兹连续统和真空爱因斯坦方程（`MODEL`）；
结论不推导这些输入、引力耦合或第四问的第一性原理引力。
全书仍是 **4/4 模型见证、0/4 第一性原理推导**。
本节独立于 [H.1.1 的有限速率雷吉读数](appendix-h-regge-volume-readings.md)，也不以附录 G 的时钟、原生路径或 Hopf 读数为前提。

## H.3.1 曲率约定与完整点态代数 {#sec-ou-apph-diamond-curvature}

采用 $R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z$，分量规定为
$R_{abcd}=g(e_a,R(e_c,e_d)e_b)$。
在此约定下，Jacobi 方程为 $J''+R(J,\dot\gamma)\dot\gamma=0$，正规坐标度规的二次项为 $-R_{a\mu b\nu}x^\mu x^\nu/3$。
若把整体曲率约定反号，$E,B$ 同时反号，所有平方项系数均不变。
真空中 $R=C$。

曲率的代数对称性与 Ricci 张量为零，推出 $E,B$ 都是实对称无迹 $3\times3$ 矩阵。具体地，交换两对指标给出 $E_{ij}=E_{ji}$，而 $\sum_iE_{ii}=\operatorname{Ric}_{00}=0$。式 (3) 的逆关系为

$$
C_{i0kl}=\epsilon_{klj}B_{ij}.
\tag{5}
$$

事实上，$0=\operatorname{Ric}_{0k}=\sum_{i,j}\epsilon_{ikj}B_{ij}$。
这个收缩只含 $B$ 的反对称部分，而反对称矩阵到该三维向量的映射可逆，故 $B$ 对称。
令 $H_{ijk}=C_{0ijk}=-\epsilon_{jkl}B_{il}$，代数 Bianchi 恒等式写为 $H_{ijk}+H_{jki}+H_{kij}=0$。
与 $\epsilon_{ijk}$ 收缩即得 $-6\operatorname{tr}B=0$。

令 $D_{ijkl}=C_{ijkl}$。
空间迹方程是 $\sum_kD_{ikjk}=E_{ij}$。
三维代数曲率张量由此迹唯一决定：定义 $S_{mn}=\tfrac14\epsilon_{mij}\epsilon_{nkl}D_{ijkl}$，则 $D_{ijkl}=\epsilon_{ijm}\epsilon_{kln}S_{mn}$。
交换指标对说明 $S$ 对称，其迹收缩为 $\delta_{ij}\operatorname{tr}S-S_{ij}$。
因 $E$ 无迹，得到 $S=-E$。
于是

$$
D_{ijkl}=\delta_{ik}E_{jl}+\delta_{jl}E_{ik}
                 -\delta_{il}E_{jk}-\delta_{jk}E_{il},\qquad
H_{ijk}=-\epsilon_{jkl}B_{il}.
\tag{6}
$$

这些式子同时证明，全部曲率分量由 $E,B$ 唯一决定。对每对反对称指标中的两个 epsilon 张量作收缩，得到

$$
D^2=4E^2,\qquad H^2=2B^2,\qquad
C=0\ \Longleftrightarrow\ E=B=0.
\tag{7}
$$

$H$ 与本书 $B$ 约定之间的负号会影响有号磁张量，但不影响两者的范数。
Wang（2019，§II，式 (1)）使用 $E_{ij}=C_{0i0j}=C_{i0j0}$ 与 $H_{ijk}=C_{0ijk}$，故式 (7) 正是对其定义所需的范数换算。
反转空间定向会改变磁伪张量的符号；
体积和两个范数均与定向无关。

下文采用角平均 $\langle F\rangle=(4\pi)^{-1}\int_{S^2}F(n)\,d\Omega$。由旋转不变性再取迹，得到

$$
\langle n_i n_j\rangle=\delta_{ij}/3,\qquad
\langle n_i n_jn_kn_l\rangle
=\frac{\delta_{ij}\delta_{kl}+\delta_{ik}\delta_{jl}+\delta_{il}\delta_{jk}}{15}.
\tag{8}
$$

例如，第二式的共同系数可通过收缩两对指标并使用 $(n\cdot n)^2=1$ 确定。也可直接计算 $\langle n_3^4\rangle=\frac12\int_{-1}^1m^4dm=1/5$。由 $n\mapsto-n$，奇次单项式的平均为零。

## H.3.2 真实空边界体积对局部度规射流的光滑依赖 {#sec-ou-apph-diamond-domain}

写 $\ell=\tau/2$，取中点正规坐标，并用上述标架把 $T_pM$ 识别为 $\mathbb R^{1,3}$。以下用于控制坐标泰勒余项的范数都是辅助欧氏范数，因此估计也适用于类光方向。在包含 $y^0\in[-1,1]$、$|\mathbf y|\leq3$ 的固定紧坐标柱上定义

$$
G_\ell(y)=g_{ab}(\ell y)\,dy^a dy^b.
\tag{9}
$$

在 $y\mapsto\exp_p(\ell y)$ 下，物理度规的拉回是 $\ell^2G_\ell$。
其端点固定为 $\pm e_0$，体积是 $G_\ell$ 体积的 $\ell^4$ 倍。
对充分小的正、负 $\ell$，$G_\ell$ 光滑依赖 $\ell,y$，在每个固定有限阶可微范数中趋于 $\eta$，且坐标 $y^0$ 是时间函数，其梯度为类时向量。
$\ell<0$ 时，采用无序端点对之间的区间。

为作泰勒展开，须先说明积分域与可微性。若柱内的度规 $G$ 充分接近 $\eta$，则上方空锥可写为

$$
r=R_+(t,n)=(1-t)\rho_+(t,n),
\tag{10}
$$

下方空锥则为 $R_-(t,n)=(1+t)\rho_-(t,n)$，其中两个 $\rho$ 都接近 $1$，并光滑依赖度规参数及 $t,n$。这一陈述包括锥顶。

在上方锥顶核实这一点：置 $a=1-t$、$q=e_0$、$b=q+a(-e_0+\rho n)$。从 $q$ 到 $b$ 的测地线写为 $z(s)=q+aZ(s)$，$s\in[0,1]$，其中

$$
Z(0)=0,\quad Z(1)=-e_0+\rho n,\quad
Z''=-a\,\Gamma_G(q+aZ)(Z',Z').
\tag{11}
$$

写 $Z=s(-e_0+\rho n)+w$，$w(0)=w(1)=0$，再应用二阶导数的 Dirichlet Green 算子，即把式 (11) 化成固定小 $C^1$ 球中的压缩映射。
压缩界对 $a\in[0,2+\delta]$、$n\in S^2$ 及 $1$ 的固定邻域内的 $\rho$ 一致，因为 $\Gamma_G$ 及其一阶导数一致趋于零。
对任意有限组光滑度规参数求导，可直接微分此不动点方程；
$I-D_wT$ 的逆由一致收敛的 Neumann 级数给出。
这证明所用的光滑参数依赖性，也涵盖 $a=0$。

测地作用量除以 $a^2$ 为

$$
\Phi(G,a,\rho,n)=\int_0^1G_{q+aZ(s)}(Z'(s),Z'(s))\,ds.
\tag{12}
$$

它在 $a=0$ 仍光滑。
$G=\eta$ 时，它是 $-1+\rho^2$，在 $\rho=1$ 处对 $\rho$ 的导数为 $2$。
因此，在紧参数集上一致应用隐函数定理，便得到唯一光滑的空根 (10)。
下方锥顶完全同理。
作用量的符号和时间顺序选定每个锥的内部：负作用量表示唯一的连接测地线为类时。

反过来，每条类时曲线都位于这一侧，这可在正规凸邻域中直接证明。
取稍早于锥顶 $q$ 的类时过去点 $q_\varepsilon$，令 $S(q_\varepsilon,x)$ 为平方测地间隔（测地作用量），并在其未来类时测地锥内令 $d_\varepsilon(x)=\sqrt{-S(q_\varepsilon,x)}$。
作用量的一阶变分给出 $\nabla d_\varepsilon=-U_{\rm rad}$，其中 $U_{\rm rad}$ 是未来单位径向切向量。
（仿射参数区间为 $[0,1]$ 时，确有 $\nabla_xS=2\dot\gamma(1)$。）对未来因果向量 $v$，反向 Cauchy 不等式为
$-g(U_{\rm rad},v)\geq\sqrt{-g(v,v)}$；
在 $U_{\rm rad}$ 的静止标架中，这就是 $v^0\geq\sqrt{(v^0)^2-|\mathbf v|^2}$。
故沿任意从 $q$ 出发的未来类时曲线，$d_\varepsilon$ 的增长至少为曲线的固有长度。
它起始为正，不能经由距离为零的空边界离开该锥。
正规凸邻域中所有点对的作用量光滑，故也没有其他可供离开的内部边界。
在终点 $b$，其值至少是曲线的正固有长度。
令 $\varepsilon\to0$，即得 $S(q,b)<0$。
这证明径向负作用量区域恰为时序锥。
时间反演给出过去锥的结论，也排除了额外的时序分支；
正规凸性则排除共轭点与多条连接测地线。

这些坐标不会漏掉区间的远处部分。
缩小原正规邻域，使其正规时间坐标具有类时梯度。
在缩放柱上，因果速度 $|d\mathbf y/dt|$ 对小 $\ell$ 一致不超过例如 $3/2$。
连接两端点的曲线满足 $-1\leq t\leq1$；
即使从过去端点出发，首次穿过 $|\mathbf y|=3$ 也已需要全部可用时间，而取严格小于 $3/2$ 的速度界即可排除等号。
故它不能离开柱体。
因果凸性又排除了离开原邻域后返回的路径。
因此相关径向边界只有刚构造的两个根，度规接近性使它们保持在平直值附近。

方程 $R_+(t,n)=R_-(t,n)$ 在零附近有唯一光滑根 $t=T(n)$，因为平直度规处对 $t$ 的导数为 $-2$。在零的固定邻域外，符号已分离；在其内部，导数保持为负。因此交集没有遗漏的径向边界或拼接边缘。置 $D_G=\sqrt{-\det G}$，其精确体积为

$$
\mathcal F(G)=\int_{S^2}\left[
\int_{-1}^{T(n)}\!dt\int_0^{R_-(t,n)}\!r^2D_G(t,rn)\,dr
+\int_{T(n)}^1\!dt\int_0^{R_+(t,n)}\!r^2D_G(t,rn)\,dr\right]d\Omega.
\tag{13}
$$

这些边界的四体积为零，故本积分采用时序区间或闭区间没有区别。
把两个 $t$ 积分各自重参数化到 $[0,1]$，再置 $r=R_\pm z$、$z\in[0,1]$。
被积函数及其参数导数在固定紧集上光滑，所以此处所需的各阶导数均可移入积分，余项也一致有界。
特别地，$\mathcal F$ 对附近度规的任意光滑有限参数族光滑，并在充分高但有限的可微范数下局部 Lipschitz。
这就证明锥顶及拼接边缘处所需的体积正则性，而没有用角平均替代真实边缘。

接着确定究竟哪些射流能进入展开。沿 $\gamma(s)=\exp_p(sx)$，用平行移动把向量识别到 $T_pM$，并定义

$$
A_xv=R(v,x)x,\quad A_{1,x}v=(\nabla_xR)(v,x)x,\quad
A_{2,x}v=(\nabla_x\nabla_xR)(v,x)x.
$$

初值 $J(0)=0,J'(0)=v$ 的 Jacobi 场表示指数映射的微分：在平行标架下，$J_v(1)=d\exp_p|_x(v)$。在 $s=1$ 处，

$$
J_v(1)=\left(I-\frac{A_x}{6}-\frac{A_{1,x}}{12}
                  -\frac{A_{2,x}}{40}+\frac{A_x^2}{120}\right)v
                  +O(|x|^5)|v|.
\tag{14}
$$

事实上，在平行标架中，方程的系数为
$A_x+sA_{1,x}+s^2A_{2,x}/2+O(|x|^5)$。
在 $J''+AJ=0$ 中逐次比较 $s$ 的幂，得到 $-s^3A_x/6$、$-s^4A_{1,x}/12$、$-s^5A_{2,x}/40+s^5A_x^2/120$。
此常微分方程的积分形式一致控制被略去的项。
对式 (14) 取内积，得到

$$
g_x(v,w)=\eta(v,w)-\frac13\eta(v,A_xw)-\frac16\eta(v,A_{1,x}w)
-\frac1{20}\eta(v,A_{2,x}w)+\frac2{45}\eta(v,A_x^2w)
+O(|x|^5)|v||w|.
\tag{15}
$$

由曲率对称性，这些算子对 $\eta$ 自伴。这里也推导了正规坐标的四阶射流公式，而非假定某个来源中的展开。

因此

$$
G_\ell=\eta+\ell^2h_2+\ell^3h_3+\ell^4h_4+O(\ell^5),
\tag{16}
$$

其中 $h_2$ 对 $C(p)$ 线性，$h_3$ 对 $\nabla C(p)$ 线性，$h_4$ 是关于 $\nabla^2C(p)$ 的线性式与关于 $C(p)$ 的二次式之和。由于原度规光滑，余项估计也在式 (13) 所用缩放柱上的有限阶可微范数中成立。

对式 (13) 作泰勒展开，或沿式 (16) 的多项式度规族作有限变量泰勒展开，得到

$$
\begin{aligned}
\mathcal F(G_\ell)&=\mathcal F(\eta)+\ell^2F_2+\ell^3F_3+\ell^4F_4+O(\ell^5),\\
F_2&=D\mathcal F_\eta[h_2],\quad F_3=D\mathcal F_\eta[h_3],\\
F_4&=D\mathcal F_\eta[h_4]+\tfrac12D^2\mathcal F_\eta[h_2,h_2].
\end{aligned}
\tag{17}
$$

导数记号只是平直度规处的线性与双线性导数，其存在性已在上文证明。因此四阶项中没有来自更高阶度规射流、不光滑锥顶或被遗漏的移动边界的额外系数；所有积分域贡献已经包含在式 (13) 的微分中。

上述线性式和多项式具有通用性：每个中点标架中的泛函 (13) 相同，式 (14) 在每个时空中也是曲率射流的同一个多项式。
它们在固定 $e_0$ 的整个空间正交群下不变，包括反射。
另外，$G_{-\ell}(y)=G_\ell(-y)$；
换元 $y\mapsto-y$ 交换两端点并保持区间体积。
因此 $\mathcal F(G_\ell)$ 是 $\ell$ 的光滑偶函数，奇次泰勒系数消失，四阶项后的余项为 $O(\ell^6)$。
最后，从 $-1$ 到 $1$ 积分 $4\pi(1-|t|)^3/3$ 得 $\mathcal F(\eta)=2\pi/3$。
乘以 $\ell^4$，即得 $V_0=2\pi\ell^4/3=\pi\tau^4/24$。

## H.3.3 排除导数标量并证明两个平方范数的穷尽性 {#sec-ou-apph-diamond-invariants}

本节证明分类穷尽性，并不把通用 Weyl 平方形式当作前提。采用记号

$$
E_{ij;\alpha\beta}=(\nabla_\alpha\nabla_\beta C)_{i0j0},\qquad
B_{ij;\alpha\beta}=\tfrac12\epsilon_{jkl}(\nabla_\alpha\nabla_\beta C)_{i0kl},
\tag{18}
$$

分号表示先对 $C$ 作协变微分，再取标架分量，不是对观察者向量场求导。对每个固定的导数指标列表，这些张量的 $i,j$ 槽仍满足对称无迹代数；式 (5)–(6) 也适用于这些曲率槽。

只需初等的低秩不变张量。
三维中，正交不变的二阶张量必为 $\delta_{ij}$ 的倍数：对角反号消去非对角元，坐标轴置换使对角元相等。
旋转不变的三阶张量只能是 $\epsilon_{ijk}$ 的倍数。
验证方法是：绕各坐标轴的半周转动迫使三个指标各出现一次，再用交换两轴并反转第三轴的正旋转确定交替符号。
普通三阶张量在整个 $O(3)$ 下没有不变量。
最后，$O(3)$ 不变的四阶张量为
$a\delta_{ij}\delta_{kl}+b\delta_{ik}\delta_{jl}+c\delta_{il}\delta_{jk}$。
反射只允许 $iiii,iijj,ijij,ijji$ 这些指标模式；
轴置换分别识别它们的值。
再在 $i,j$ 平面作旋转，便得 $iiii$ 的值等于另外三种模式之和。
所列形式由此得到证明。

关于 $C$ 的线性标量中，电迹为零，磁项被反射排除。
关于 $\nabla C$ 的线性标量分解为 $E_{ij;0}, E_{ij;k},B_{ij;0},B_{ij;k}$。
第一项的迹为零，第二、第三项被空间反演排除。
最后一项唯一可能的收缩用 $\epsilon_{ijk}$，但因前两个指标对称也为零。
这证明式 (17) 中 $F_2=F_3=0$，并直接处理了较低阶项。

对 $\nabla^2C$ 的线性标量，把两个导数指标分为时间与空间指标。有两个时间导数的电项迹为零；恰含一个空间导数的电项在反演下为奇。含两个空间导数时，四阶不变张量表只留下已经为零的迹，以及

$$
S_1=\sum_{i,j}(\nabla_i\nabla_j C)_{0i0j},\qquad
S_2=\sum_{i,j}(\nabla_j\nabla_i C)_{0i0j}.
\tag{19}
$$

磁项是伪张量，含零个或两个空间导数指标时被反演排除。恰含一个空间导数时，唯一不变系数为 $\epsilon_{ijk}$，仍被对称曲率槽消去。这涵盖所有导数分量，包括混合导数的两种次序。

式 (19) 的两个标量按所写次序分别为零。在 Ricci 平直邻域中，收缩微分 Bianchi 恒等式给出
$\nabla^dC_{abcd}=0$；等价地，它是 Ricci 张量协变导数之差。指标对对称性也给出 $\nabla^bC_{abcd}=0$。对这些恒为零的张量微分，并利用度规协变常数，分别得到

$$
\nabla^b\nabla^d C_{abcd}=0,\qquad
\nabla^d\nabla^b C_{abcd}=0.
\tag{20}
$$

与 $u^au^c$ 收缩。把任一升起的导数指标收缩改为空间投影，不会改变结果：多出的项会把第二个 $u$ 放入同一反对称曲率指标对。故这些收缩恰是 $S_1,S_2$。这里没有交换导数。特别地，收缩后的交换子为零，是因为两个有序收缩分别为零；不存在因非法交换而丢失的曲率平方项。

由式 (17)，四阶系数是单个点态 Weyl 张量的齐次二次多项式。
由式 (5)–(6)，它也就是两个对称无迹矩阵 $E,B$ 的二次多项式。
空间反演下 $E$ 不变，$B$ 反号，所以 $E,B$ 混合项为零。
余下的每个二次多项式都是相应平方范数的倍数。
无需预设表示论即可验证：把该实对称矩阵正交对角化，不变二次多项式在其特征值上为对称二次多项式，故是 $\sum_i\lambda_i^2$ 与 $(\sum_i\lambda_i)^2$ 的线性组合。
其迹为零，只剩第一项。
每个矩阵均可正交对角化，所以结论在整个空间上成立。

至此，已证明存在通用实常数 $c_E,c_B$，没有残留的导数项或宇称项，使每个区间 (2) 满足

$$
\frac{V(\tau)}{V_0(\tau)}
=1+\tau^4(c_EE^2+c_BB^2)+O(\tau^6).
\tag{21}
$$

现在用精确几何确定常数。使这一步成立的是通用性及前述穷尽性分类，而不是例子的数量。

## H.3.4 精确轴向平面波与四阶系数 {#sec-ou-apph-diamond-plane-wave}

采用 Brinkmann 坐标 $(U,V,X,Y)$ 和度规

$$
g=-2\,dU\,dV+dX^2+dY^2+\kappa(X^2-Y^2)\,dU^2,\qquad \kappa>0,
\tag{22}
$$

其中 $\omega=\sqrt\kappa$，行列式为 $-1$。
非零 Christoffel 系数为 $\Gamma^X_{UU}=-\kappa X$、$\Gamma^Y_{UU}=\kappa Y$，以及 $\Gamma^V_{UX}=-\kappa X$、$\Gamma^V_{UY}=\kappa Y$ 和其对称项。
由此得到 $R_{UXUX}=-\kappa$、$R_{UYUY}=\kappa$，没有其他独立曲率分量。
故 $\operatorname{Ric}_{UU}=-\kappa+\kappa=0$，其他 Ricci 分量也为零，且 $C=R$。

轴线是单位速测地线 $U=V=\sigma/\sqrt2, X=Y=0$。平移后，过去端点为 $(0,0,0,0)$，未来端点为 $(L_{\mathrm w},L_{\mathrm w},0,0)$，其中

$$
L_{\mathrm w}=\tau/\sqrt2.
\tag{23}
$$

在中点取 $e_0=(\partial_U+\partial_V)/\sqrt2$、$e_3=(\partial_V-\partial_U)/\sqrt2$、$e_1=\partial_X,e_2=\partial_Y$。直接代入式 (3) 得

$$
E=\operatorname{diag}(-\kappa/2,\kappa/2,0),\qquad
B_{12}=B_{21}=-\kappa/2,
\quad B_{ij}=0\quad\text{（其余分量）},\qquad E^2=B^2=\kappa^2/2.
\tag{24}
$$

下面直接计算因果域，并保留积分权重。向量 $\partial_V$ 为未来空向量；对未来类时切向量，有 $g(\partial_V,\dot\gamma)=-\dot U<0$，故 $U$ 严格递增。用 $U$ 参数化，类时不等式为

$$
V'>\tfrac12\bigl(X'^2+Y'^2+\kappa(X^2-Y^2)\bigr).
\tag{25}
$$

长度 $s\in(0,L_{\mathrm w})$ 时，从 $0$ 到 $(X,Y)$ 的最小横向作用量为

$$
\tfrac12\left[\omega\coth(\omega s)X^2+\omega\cot(\omega s)Y^2\right].
\tag{26}
$$

极小路径为 $X(a)=X\sinh(\omega a)/\sinh(\omega s)$ 和 $Y(a)=Y\sin(\omega a)/\sin(\omega s)$。
Euler 方程是 $X''=\kappa X,Y''=-\kappa Y$；
分部积分把作用量化为端点值 $XX'+YY'$ 的一半。
$\omega s<\pi$ 时，二阶变分为正。
具体地，对零端点变分 $\eta$，有 $\int\eta'^2\geq(\pi/s)^2\int\eta^2$；
写 $\eta=\sin(\pi a/s)q$，分部积分，再从光滑函数作逼近延拓，即可证明此不等式。
因此非零变分满足 $\int(\eta'^2-\kappa\eta^2)>0$；
双曲方向的变分也为正。
这证明是极小值，而不仅是驻值。

设 $0<\omega L_{\mathrm w}<\pi$。积分式 (25)，并把 $V$ 的任意正盈余分配到极小路径的严格类时提升中，便证明式 (26) 给出精确的时序不等式。对余下的区间 $L_{\mathrm w}-s$ 同样应用它。在固定 $U=s$ 截面上，容许的 $V$ 宽度为

$$
\left(L_{\mathrm w}-\tfrac12\mathbf X^TK_s\mathbf X\right)_+,
\quad
K_s=\operatorname{diag}\left(
\frac{\omega\sinh(\omega L_{\mathrm w})}{\sinh(\omega s)\sinh(\omega(L_{\mathrm w}-s))},
\frac{\omega\sin(\omega L_{\mathrm w})}{\sin(\omega s)\sin(\omega(L_{\mathrm w}-s))}\right).
\tag{27}
$$

两个特征值均为正。换元 $\mathbf z=K_s^{1/2}\mathbf X$，在横向椭圆上积分此宽度，得 $\pi L_{\mathrm w}^2/\sqrt{\det K_s}$。时空密度为 $1$，所以这就是还须对 $s$ 积分的精确三维截面测度。

定义零附近的解析函数

$$
F(z)=\sqrt{\left(\frac{\sin z}{z}\right)\left(\frac{\sinh z}{z}\right)},\quad F(0)=1,
\qquad F(z)=1-z^4/180+O(z^8).
\tag{28}
$$

在 $[0,\omega L_{\mathrm w}]$ 上取正平方根。式 (27) 的加法公式给出精确截面测度

$$
\pi L_{\mathrm w}s(L_{\mathrm w}-s)\,\frac{F(\omega s)F(\omega(L_{\mathrm w}-s))}{F(\omega L_{\mathrm w})}.
\tag{29}
$$

置 $s=L_{\mathrm w}z$ 后，式 (28) 的泰勒余项对 $z\in[0,1]$ 一致，包括极限宽度为零的端点截面。因此

$$
\frac{F(\omega s)F(\omega(L_{\mathrm w}-s))}{F(\omega L_{\mathrm w})}
=1+\frac{\kappa^2}{180}\bigl[L_{\mathrm w}^4-s^4-(L_{\mathrm w}-s)^4\bigr]+O(\kappa^4L_{\mathrm w}^8).
\tag{30}
$$

平直截面权重为 $z(1-z)$，总积分为 $1/6$，且 $\int_0^1z^5(1-z)dz=1/42$。因此 $1-z^4-(1-z)^4$ 的加权平均为 $5/7$。积分式 (29) 得

$$
V_0=\pi L_{\mathrm w}^4/6=\pi\tau^4/24,\qquad
\frac{V}{V_0}=1+\frac{\kappa^2L_{\mathrm w}^4}{252}+O(\kappa^4L_{\mathrm w}^8)
=1+\frac{\tau^4E^2}{504}+O(\tau^8).
\tag{31}
$$

最后的余项对应固定 $\kappa$。
$\kappa=0$ 时精确平直。
由正弦与双曲正弦的泰勒级数，式 (26) 中 $\omega\coth(\omega s)$ 和 $\omega\cot(\omega s)$ 都趋于 $1/s$；
式 (28)–(29) 已采用归一化后的连续延拓。
负剖面只交换 $X,Y$，不产生不同归一化。
充分小的端点位于式 (2) 的邻域中，远在共轭值 $\omega L_{\mathrm w}=\pi$ 之前。
式 (26)–(29) 也与 Harte–Drivas（2012，式 (3.41)、(3.90)–(3.93)）的 Jacobi 与世界函数公式在常剖面下的特例一致；
此处的推导核实了所用的具体时序域与积分。

因式 (24) 中 $E^2=B^2\neq0$，式 (21) 与 (31) 推出

$$
c_E+c_B=1/504.
\tag{32}
$$

## H.3.5 转折点史瓦西区间的完整光学球计算 {#sec-ou-apph-diamond-schwarzschild}

取 $M>0$、$r>2M$，以及

$$
g=-f\,dt^2+f^{-1}dr^2+r^2d\Omega^2,
\qquad f(r)=1-2M/r.
\tag{33}
$$

正交余标架 $(\theta^0,\theta^1,\theta^2,\theta^3)$ 为 $\sqrt f\,dt,dr/\sqrt f,r\,d\theta,r\sin\theta\,d\phi$。独立 Riemann 分量为

$$
\begin{gathered}
R_{1010}=f''/2=-2M/r^3,\quad
R_{2020}=R_{3030}=f'/(2r)=M/r^3,\\
R_{1212}=R_{1313}=-f'/(2r)=-M/r^3,\quad
R_{2323}=(1-f)/r^2=2M/r^3,
\end{gathered}
\tag{34}
$$

混合电磁分量为零。
可作如下联络核对。
置 $\alpha=f'/(2\sqrt f)$、$\beta=\sqrt f/r$、$\chi=\cot\theta/r$。
余标架的外微分为 $d\theta^0=-\alpha\theta^0\wedge\theta^1$、$d\theta^2=\beta\theta^1\wedge\theta^2$、$d\theta^3=\beta\theta^1\wedge\theta^3+\chi\theta^2\wedge\theta^3$。
无挠联络满足 $\omega^0{}_1=\alpha\theta^0$、$\omega^1{}_0=\alpha\theta^0$、$\omega^2{}_1=\beta\theta^2$、$\omega^3{}_1=\beta\theta^3$、$\omega^3{}_2=\chi\theta^3$，空间配对由反对称性给出。
曲率二形式 $d\omega+\omega\wedge\omega$ 给出式 (34)；
特别地，$\sqrt f\,\partial_r\alpha+\alpha^2=f''/2$、$\sqrt f\,\partial_r\beta+\beta^2=f'/(2r)$。
令 $q=M/r^3$，对角 Ricci 收缩分别为 $-2q+q+q$、$2q-q-q$，以及两次 $-q-q+2q$，全部为零；
非对角收缩也为零。
故 $\operatorname{Ric}=0$、$C=R$。

选径向单位类时测地线，使 $r(0)=R>2M$、$r'(0)=0,t(0)=0$；测地线上的撇号表示对固有时 $\sigma$ 求导。置 $a=\tau/2$、$F=f(R)>0$。Killing 能量为 $e=\sqrt F$，归一化与径向测地线方程给出

$$
\frac{dt}{d\sigma}=\frac{\sqrt F}{f(r)},\qquad
\left(\frac{dr}{d\sigma}\right)^2=F-f(r),\qquad
\frac{d^2r}{d\sigma^2}=-M/r^2.
\tag{35}
$$

末式直接来自测地线方程，在转折点仍成立，没有除以 $r'$。唯一性使 $r$ 为偶函数、$t$ 为奇函数。因此 $\sigma=\pm a$ 两端点具有相同空间位置 $r_e=r(a)$，时间为 $\pm h$，其中 $h=t(a)$。对式 (35) 作泰勒微分，得到

$$
r(\sigma)=R+r_2\sigma^2+r_4\sigma^4+O(\sigma^6),\quad
r_2=-\frac{M}{2R^2},\quad r_4=-\frac{M^2}{12R^5}.
\tag{36}
$$

用完整固有时表示，恰为
$r_e=R-M\tau^2/(8R^2)-M^2\tau^4/(192R^5)+O(\tau^6)$。

光学度规及其体积权为

$$
\gamma=f^{-2}dr^2+f^{-1}r^2d\Omega^2,\qquad
g=f(-dt^2+\gamma),\qquad d\operatorname{Vol}_g=f^2dt\,d\operatorname{Vol}_\gamma.
\tag{37}
$$

曲线为类时，当且仅当其光学空间速度小于 $1$。在以共同端点位置 $z_e$ 为球心的充分小强凸光学球内，这给出

$$
I^+(-h,z_e)\cap I^-(h,z_e)
=\{(t,z):d_\gamma(z,z_e)<h-|t|\}.
\tag{38}
$$

必要性来自速度界的积分。充分性则沿极小光学测地线，以严格小于 $1$ 的常速，在可用时间内走完。局部因果凸性防止外部捷径。令
$W_{z_e}(s)=\int_{B_\gamma(z_e,s)}f^2d\operatorname{Vol}_\gamma$，Fubini 定理于是给出精确恒等式

$$
V=2\int_0^hW_{z_e}(s)\,ds.
\tag{39}
$$

式 (38) 的端点随 $a$ 按式 (36) 移动；若把其半径固定，计算结果就会改变。

现在推导式 (39) 中加权球的系数。置 $d\rho=dr/f$、$A(\rho)=r/\sqrt f$，则 $\gamma=d\rho^2+A(\rho)^2d\Omega^2$。令 $m\in[-1,1]$ 表示单位光学测地线的瞬时径向方向余弦，其初值参数化方向平均。沿这条测地线，

$$
\mathcal D=m f\partial_r+(1-m^2)b\partial_m,
\quad b=\frac{A'}A=\frac fr-\frac{f'}2=\frac{r-3M}{r^2}.
\tag{40}
$$

这里 $A'$ 是 $\rho$ 导数，而式 (40) 中 $f'$ 是径向导数。公式来自 $dr/ds=fm$、$dm/ds=(1-m^2)A'/A$，即翘曲积的径向测地线方程。

光学度规 $\gamma$ 的径向与切向截面曲率分别为

$$
K=-(f\partial_rb+b^2)=-\frac{M(2r-3M)}{r^4},\qquad
T=\frac f{r^2}-b^2=\frac{M(4r-9M)}{r^4}.
\tag{41}
$$

对翘曲余标架 $d\rho,A\,d\theta,A\sin\theta\,d\phi$ 微分即可得到它们，即 $-A''/A$ 与 $(1-A'^2)/A^2$。垂直于径向余弦为 $m$ 的单位方向的二维屏平面上，曲率自同态的特征值为 $K$ 与 $Km^2+T(1-m^2)$。因此定义

$$
P=K+Km^2+T(1-m^2),\qquad Q=K^2+[Km^2+T(1-m^2)]^2.
\tag{42}
$$

这里 $P=\operatorname{Ric}_\gamma(v,v)$，$Q$ 是屏曲率自同态平方的迹；这些迹不需要对特征向量求导。

在平行正交屏标架中，令 $J(s)$ 满足径向 Jacobi 方程，初值为 $J(0)=0,J'(0)=I$。与式 (14) 相同地展开并取行列式，得到

$$
\frac{\det J(s)}{s^2}
=1-\frac{P}{6}s^2-\frac{\mathcal DP}{12}s^3
+\left(-\frac{\mathcal D^2P}{40}-\frac Q{180}+\frac{P^2}{72}\right)s^4+O(s^5).
\tag{43}
$$

例如，系数 $-Q/180$ 来自线性四阶 Jacobi 项与二次行列式项的 $1/120-1/72$。这核实了容易与屏面积或时空体积系数混淆的那个系数。

令 $w=f^2$。将式 (43) 与沿测地线的 $w$ 相乘，使用其普通泰勒系数 $\mathcal D^kw/k!$，再作方向平均，得到

$$
\begin{aligned}
j_2&=\left\langle\tfrac12\mathcal D^2w-\tfrac16wP\right\rangle,\\
j_4&=\left\langle\tfrac1{24}\mathcal D^4w-\tfrac1{12}(\mathcal D^2w)P
-\tfrac1{12}(\mathcal Dw)(\mathcal DP)\right.\\
&\hspace{27mm}\left.{}+w\left(-\tfrac1{40}\mathcal D^2P-\tfrac1{180}Q+\tfrac1{72}P^2\right)\right\rangle.
\end{aligned}
\tag{44}
$$

这里只依赖 $m$ 的函数的平均为 $\frac12\int_{-1}^1dm$，所以 $\langle m^{2j}\rangle=1/(2j+1)$。这些是球心处的角平均，而非沿球边界的平均。

以下代数使式 (44) 的计算可在正文中复核。在一般球心半径 $r$ 处，置 $x=M/r$，保留 $f=1-2x$，右列提出共同因子 $M^2f^2/(450r^6)$：

| $j_4$ 中的项 | 角平均除以 $M^2f^2/(450r^6)$ |
| --- | --- |
| $\mathcal D^4w/24$ | $40(105x^2-74x+12)$ |
| $-(\mathcal D^2w)P/12$ | $-40(39x^2-34x+6)$ |
| $-(\mathcal Dw)(\mathcal DP)/12$ | $-480xf$ |
| $-w\mathcal D^2P/40$ | $108f^2$ |
| $-wQ/180$ | $-(117x^2-112x+28)$ |
| $wP^2/72$ | $5(21x^2-16x+4)$ |

每一项都由微分算子 (40)、式 (42) 中关于 $m^2$ 的两个多项式以及 $\langle1,m^2,m^4\rangle=(1,1/3,1/5)$ 得出。它们之和为 $20(201x^2-124x+17)$。同样代入式 (44) 首行，得到

$$
j_2(r)=\frac{5M^2f^2}{3r^4},\qquad
j_4(r)=\frac{2M^2f^2}{45r^6}(201x^2-124x+17).
\tag{45}
$$

更具体的中间核对为：式 (40)–(42) 给出 $\mathcal Dw=4Mmf^2/r^2$，以及

$$
P=\frac{2M}{r^3}\bigl(1-3x-3fm^2\bigr),\qquad
\mathcal D^2w=\frac{4Mf^2}{r^3}\bigl(1-3x+(-3+11x)m^2\bigr).
$$

因此 $\langle\mathcal D^2w/2\rangle=4M^2f^2/(3r^4)$、$-\langle wP/6\rangle=M^2f^2/(3r^4)$，直接证明式 (45) 的第一式。上述公式与表格都是代数恒等式，而非数值估计。

奇次径向泰勒系数积分为零，因为反转初始单位方向会使它们反号。紧球面上的光滑性一致控制后续项。先积分径向幂，再代入式 (39)，便得下式；其中各量均在 $r_e$ 处取值：

$$
\begin{aligned}
W(s)&=4\pi\left(\frac{w s^3}{3}+\frac{j_2s^5}{5}+\frac{j_4s^7}{7}+O(s^9)\right),\\
V&=\frac{2\pi}{3}w h^4+\frac{4\pi}{15}j_2h^6+\frac\pi7j_4h^8+O(h^{10}).
\end{aligned}
\tag{46}
$$

当 $r_e\to R>2M$ 时，余项界可一致选取。特别地，$1/3,1/5,1/7$ 以及之后的时间积分对于归一化都不可缺少。

还须把时间和移动球心都换成固定的完整固有时。定义

$$
v=f'(R)r_2=-\frac{M^2}{R^4},\qquad
z=f'(R)r_4+\tfrac12f''(R)r_2^2=-\frac{2M^3}{3R^7}.
\tag{47}
$$

于是式 (35)–(36) 给出

$$
f(r(\sigma))=F+v\sigma^2+z\sigma^4+O(\sigma^6),\quad
h=\frac a{\sqrt F}\left[1-\frac v{3F}a^2+
\frac15\left(\frac{v^2}{F^2}-\frac zF\right)a^4+O(a^6)\right].
\tag{48}
$$

因 $V_0=2\pi a^4/3$，代入式 (46) 得到相对二阶系数

$$
\frac{2v}{3F}+\frac{2j_2(R)}{5F^3}=0,
\tag{49}
$$

而关于 $a$ 的相对四阶系数为

$$
K_4=-\frac{v^2}{5F^2}+\frac{6z}{5F}
+\frac25\left(\frac{j_2'(R)r_2}{F^3}-\frac{2v j_2(R)}{F^4}\right)
+\frac{3j_4(R)}{14F^4}.
\tag{50}
$$

式 (50) 中 $j_2$ 上的导数是径向导数。该项落实了球心位移，不能删去。

为明确核对抵消，置 $x=M/R$、$F=1-2x$，把式 (50) 除以 $M^2/R^6$。三组贡献（前两项合为一组、括号一组、末项一组）分别为

$$
-\frac{x^2}{5F^2}-\frac{4x}{5F},\qquad
\frac{4x}{3F},\qquad
\frac{201x^2-124x+17}{105F^2}.
$$

它们之和以 $105F^2$ 为分母，分子为
$-21x^2+56xF+201x^2-124x+17=17F^2$。因此

$$
\frac V{V_0}=1+\frac{17M^2}{105R^6}a^4+O(a^6)
=1+\frac{17M^2}{1680R^6}\tau^4+O(\tau^6).
\tag{51}
$$

在中点转折处，$u=f(R)^{-1/2}\partial_t$。所以式 (34) 恰为所需的随动标架，且

$$
B^2=0,\qquad E^2=6M^2/R^6.
\tag{52}
$$

式 (21)、(51)、(52) 证明 $c_E=17/10080$。
$M=0$ 时，$j_2,j_4,v,z$ 全部为零，$h=a$，式 (39) 是精确的闵氏积分。
对固定的 $M>0,R>2M$，充分小的 $a$ 使测地线和光学球都避开视界与割迹。
这里不取视界极限或大时长极限。
Berthiere–Gibbons–Solodukhin（2015，§4、§5.1.3，特别是式 (5.14)–(5.15)）给出相关光学与径向测地线设置；
小球展开和四阶算术已在此推导，不是从其大菱形比较不等式中推出。

## H.3.6 一般展开的完成与零值情形 {#sec-ou-apph-diamond-remainder}

把已证明的 $c_E=17/10080$ 与式 (32) 合并，得到

$$
c_B=\frac1{504}-\frac{17}{10080}=\frac1{3360}.
\tag{53}
$$

代回穷尽的局部展开 (21)，便证明式 (1)–(4)。缩放体积的光滑偶性给出所述相对余项 $O(\tau^6)$，即绝对四体积中的 $O(\tau^{10})$。特别地，式 (4) 中余项除以 $\tau^4$ 后趋于零。

两个常数严格为正，两个范数都是实平方和。
所以 $L=0$ 推出 $E=B=0$，由式 (5)–(6) 等价于 $C(p)=0$；
逆向由式 (4) 立即得到。
若 $C(p)\neq0$，式 (1) 还给出所有充分小的正 $\tau$ 都满足 $V(\tau)>V_0(\tau)$，因为固定的正四阶系数支配其 $O(\tau^6)$ 余项。
若整个正规邻域中曲率为零，沿每条径向测地线的 Jacobi 方程给出 $J_v(s)=sv$，故正规坐标度规精确等于 $\eta$，式 (13) 为精确平直积分。
点态为零则较弱：剖面为 $U(X^2-Y^2)dU^2$ 的光滑真空波满足 $R_{UXUX}=-U,R_{UYUY}=U$，所以 Weyl 张量在 $U=0$ 处为零，而附近不为零。
与式 (22) 相同的横向取迹计算证明其 Ricci 张量为零。
这说明首项系数为零不能提升为局部平直。

## H.3.7 原文逐式比较与两处显示公式差异 {#sec-ou-apph-diamond-wang-comparison}

Wang（2019，v2，§III）的 ACD 定义把端点放在仿射参数 $-\ell,\ell$，中点切向量 $U$ 为单位向量。
在中点正规坐标中，端点为 $(\pm\ell,0,0,0)$，恰是式 (2) 的 $\ell=\tau/2$。
其 §VI 讨论时空 $d$ 体积，而非极大空间体积。
固定大小时，令其大小歧义项为零。
小正规邻域与 Ricci 平直假设均与上文匹配。

下面逐字转录其式 (79)，依据 arXiv v2 主论文 TeX，仅把排印字母 $l$ 改为 $\ell$：

$$
V^{(d)}=\frac{2\Omega_{d-2}\ell^d}{d(d-1)}
+\Omega_{d-2}\ell^{d+4}
\frac{(7d^3+58d^2+146d+108)E^2+6(d+2)(d+6)H^2-3(d+2)D^2/2}
{90(d-1)(d+1)(d+2)(d+3)(d+4)}+O(\ell^{d+5}).
\tag{54}
$$

此处引用的张量定义恰如式 (7) 之前所述。
只有确立这些定义与恒等式后，才代入 $d=4$、$\Omega_2=4\pi$、$\ell=\tau/2$、$H^2=2B^2$、$D^2=4E^2$。
范数替换前的分子为 $2068E^2+360H^2-9D^2$，分母为 $453600$，平直项为 $\Omega_2\ell^4/6$。
因此式 (54) 声称

$$
\left(\frac V{V_0}\right)_{(79)}
=1+\tau^4\left(\frac{127}{75600}E^2+\frac1{1680}B^2\right)+O(\tau^5).
\tag{55}
$$

其电系数比式 (1) 小 $1/151200$，磁系数是式 (1) 的两倍，二者之和比式 (32) 大 $11/37800$。
式 (22)–(31)，或单独的式 (33)–(52)，都是在匹配的 ACD 假设下对全称展开式 (54) 的反例。
对 $\kappa>0$，式 (55) 给出的系数是 $(127/75600+1/1680)E^2$，而式 (31) 给出 $E^2/504\neq(127/75600+1/1680)E^2$。
对 $M>0$，式 (55) 给出 $127E^2/75600$，而式 (51)–(52) 给出 $17E^2/10080$。
差异发生在真空的首个修正阶，不能吸收到所引余项、标架变化或半时长换算中。

无需解释任何被裁切的附录 C 公式，也能进一步核对原文代数。首先，精确四阶正规坐标体积密度已由式 (14) 推出。指数映射微分的行列式给出

$$
\sqrt{-g(x)}=1-\frac1{180}\operatorname{tr}(A_x^2)+O(|x|^5)
\quad\text{在真空邻域内}.
\tag{56}
$$

拉回度规为 $J(1)^T\eta J(1)$，且原点附近 $\det J(1)>0$，故密度就是 $\det J(1)$。
确实，$\operatorname{tr}A_x=\operatorname{Ric}(x,x)=0$，$A_{1,x},A_{2,x}$ 的对应迹也为零，剩余系数为 $1/120-1/72=-1/180$。
这与 Wang 未展开的式 (76) 一致。

展开该迹时的洛伦兹符号可明确核实。置 $x=te_0+rn$、$e=n^TEn$、$v=En$，以 $N$ 表示反对称矩阵 $Nz=n\times z$，并定义

$$
T=E+eI-nv^T-vn^T,\qquad K=NB-BN.
\tag{57}
$$

对 $S_{ab}=C_{a\mu b\nu}x^\mu x^\nu$，式 (5)–(6) 给出

$$
S_{00}=r^2e,\quad S_{0i}=-tr\,v_i-r^2(NBn)_i,\quad
(S_{ij})=t^2E+trK+r^2T.
\tag{58}
$$

式 (56) 中的迹为 $S_{ab}S^{ab}=S_{00}^2-2\sum_iS_{0i}^2+\sum_{ij}S_{ij}^2$。所以 $r^2t^2$ 混合阶上的电贡献为

$$
2E_{ab}D_{aibj}n_i n_j-2E_{ik}E_{kj}n_i n_j.
\tag{59}
$$

Wang 展开的式 (77) 则印为
$\bigl(2E^{lk}D_{likj}+4H^l{}_i{}^kH_{(l|j|k)}+2E_{ik}E^k{}_j\bigr)n^in^j r^2t^2$。
其中 $+2E_{ik}E^k{}_j$ 与式 (59) 符号相反。式 (59) 的负号来自每个 $S_{0i}$ 升起一个时间指标，不取决于 Weyl 符号约定。

为核对积分，式 (8)、(57)、(58) 给出

$$
\left\langle\operatorname{tr}(A_x^2)\right\rangle
=E^2t^4+H^2r^2t^2+\frac{3E^2-H^2}{5}r^4.
\tag{60}
$$

其背后的收缩为 $\langle|En|^2\rangle=E^2/3$、$\langle e^2\rangle=2E^2/15$，以及
$E:T=E^2-2|En|^2$、$T:T=E^2+e^2-2|En|^2$。
另有 $\langle|n\times Bn|^2\rangle=B^2/5$。
对角化 $B$，得 $\langle K:K\rangle=2B^2=H^2$，因为 $K_{ij}=N_{ij}(\beta_j-\beta_i)$、$\langle N_{ij}^2\rangle=1/3$，且 $\sum_{i<j}(\beta_i-\beta_j)^2=3B^2$。
所有关于 $n$ 的奇交叉项都消失。
这些恒等式说明电的 $r^2t^2$ 系数平均为零。
式 (77) 的印刷符号使它多出 $4E^2/3$。

密度贡献可在平直锥上积分，因为其首次偏离已是四阶；积分域变化再至少乘上 $\ell$ 的两次幂。在无量纲积分中令 $\ell=1$，所需三个矩为

$$
\int_0^1dt\int_0^{1-t}r^2t^4dr=\frac1{840},\quad
\int_0^1dt\int_0^{1-t}r^4t^2dr=\frac1{840},\quad
\int_0^1dt\int_0^{1-t}r^6dr=\frac1{56}.
\tag{61}
$$

例如，逐个积分径向幂，再作初等 beta 积分即可得到它们；第一项是 $\frac13\int_0^1t^4(1-t)^3dt=1/840$。两个锥合计使式 (60) 乘以 $-1/90$，得到每 $\Omega_2\ell^8$ 的密度系数

$$
-\frac1{7560}E^2+\frac1{37800}H^2.
\tag{62}
$$

式 (77) 的印刷符号则给出 $-17E^2/113400+H^2/37800$。每 $\Omega_2\ell^8$ 的绝对系数之差恰为 $-E^2/56700$，即完整 $\tau$ 下相对系数的 $-E^2/151200$。这解释了式 (55) 的全部电系数差异。

其次，可直接积分主论文式 (74)、(77)，核对最终磁系数的二倍因子，而不把任一式当作几何前提。
本段中的 $t=t_{\rm physical}/\ell$、$r_+=r_{+,\rm physical}/\ell$ 都是无量纲量。
四维下，原文所列缩放上半径为 $r_+=(1-t)(1+\ell^2a+\ell^4b)$，$t\in[0,1]$，其中

$$
a=E_{nn}/6,\qquad
b=E_{nn}^2/24-(E^2)_{nn}t/45
+(1-t)^2\bigl((E^2)_{nn}+H_i{}^m{}_jH_{lmk}n_in_jn_ln_k-E_{nn}^2\bigr)/90.
\tag{63}
$$

本段的范数为曲率范数；$(E^2)_{nn}=n^TE^2n$。反解式 (5) 直接得到

$$
\left\langle H_i{}^m{}_jH_{lmk}n_in_jn_ln_k\right\rangle
=\langle|n\times Bn|^2\rangle=B^2/5=H^2/10.
\tag{64}
$$

因此 $\langle a^2\rangle=E^2/270$，且

$$
\langle b\rangle=E^2/180-E^2t/135
+(1-t)^2(E^2/450+H^2/900).
$$

单位密度积分 $2\int r_+^3dt\,d\Omega/3$ 的四阶系数为

$$
2\int_0^1(1-t)^3\langle b+a^2\rangle dt
=\frac1{216}E^2+\frac1{2700}H^2
\tag{65}
$$

这里系数按每 $\Omega_2\ell^8$ 计。所用矩为 $\int(1-t)^3=1/4$、$\int t(1-t)^3=1/20$、$\int(1-t)^5=1/6$。因此，原文所列半径与印出的展开密度合在一起给出

$$
\left(\frac1{216}-\frac{17}{113400}\right)E^2
+\left(\frac1{2700}+\frac1{37800}\right)H^2
=\frac{127}{28350}E^2+\frac1{2520}H^2.
\tag{66}
$$

除以 $V_0$ 并换成 $\tau$，得到 $127E^2/75600+B^2/3360$，磁系数是原文式 (79) 的一半。按式 (62) 更正电符号后，式 (66) 变成

$$
\frac{17}{3780}E^2+\frac1{2520}H^2,
\tag{67}
$$

它恰好换算为式 (1)。这些是对无歧义主论文 TeX 所作的有限符号积分，把两处数值差异分别定位在显示的行列式展开，以及从显示的组成项到最终磁系数的转换。一般结论已经在 H.3.2–H.3.6 从精确区间建立，所以显示的原文组成项之间的这一致性，不被用作简写半径公式完整性的假设。

还须说明，这一原文核对中的拼接边缘不会产生遗漏的四阶修正。在正规坐标中，$\pm\ell e_0$ 与 $(t,rn)$ 之间的首阶作用量为

$$
-(t\mp\ell)^2+r^2-\ell^2r^2E_{nn}/3+O(\ell^5)
\tag{68}
$$

其中 $t,r=O(\ell)$。
推导曲率项时，沿直线段积分式 (15) 的二次度规项；
平直作用量的驻定性消去路径的一阶变分，曲率反对称性又消去其余两个坐标槽中每次出现的线段切向量，只留下端点向量 $\pm\ell e_0$，从而得到所列项。
因此两个锥具有相同的首个径向因子 $1+\ell^2E_{nn}/6$；
边缘时间在物理坐标中为 $O(\ell^4)$，缩放后为 $O(\ell^3)$。
把零处的分界移到真实边缘，改变两锥积分的量等于这段宽度与两个截面被积函数之差的乘积。
在该宽度内，后者在缩放坐标中为 $O(\ell^3)$，故缩放后的改变量为 $O(\ell^6)$，高于所需四阶。
独立地，式 (13) 已精确包含这一边缘。

## H.3.8 原始来源与书目 {#sec-ou-apph-diamond-sources}

以上推导只在标明的位置使用下列原始文献。Wang 的约定、ACD 定义和显示公式按 arXiv:1904.01034v2 核对：
§II 式 (1)、§III，以及 §VI 式 (73)–(79)。式 (54)、(59) 附近所引印刷项和式 (63) 依据该版本源档中的
`causaldiamondprd.tex`，不是从被裁切的显示公式补猜所得。

该 v2 源档还附有题为 *The geometry of small causal diamonds in vacuum* 的十九页文件
`causaldiamonds.pdf`。其附录 C 位于印刷页 17–19，式 C1–C11 有重叠或裁切；不能从这些版面恢复缺失项。
这里未核实该文件是否等同于最终出版社补充材料，也不以这一身份或缺失显示项作为正确性前提。
本节从精确区间独立完成所需计算，原文核对只使用可明确读取的主论文公式。

Harte–Drivas 的文献支持世界函数与常剖面平面波 Jacobi 公式：所用位置为印刷页 2、9、10、16，
特别是式 (3.41)、(3.90)–(3.93)。它不被引用为本节通用系数的证明。
Berthiere–Gibbons–Solodukhin 的所用位置为印刷页 14、15、22、23，§4 和 §5.1.3，
特别是式 (5.14)–(5.15)。其大菱形不等式不代替这里的小球、移动端点及固有时计算。

- **Wang（2019）**：Jinzhao Wang，*On the geometry of small causal diamonds*，arXiv 预印本，
  [arXiv:1904.01034v2](https://arxiv.org/abs/1904.01034v2)，2019 年 8 月 22 日。
  [固定 v2 源档](https://arxiv.org/src/1904.01034v2)，主论文文件与位置如上。
- **Harte–Drivas（2012）**：Abraham I. Harte 与 Theodore D. Drivas，
  *Caustics and wave propagation in curved spacetimes*，arXiv 预印本，
  [arXiv:1202.0540](https://arxiv.org/abs/1202.0540)，式 (3.41)、(3.90)–(3.93)。
- **Berthiere–Gibbons–Solodukhin（2015）**：Clément Berthiere、Gary W. Gibbons 与 Sergey N. Solodukhin，
  *Comparison theorems for causal diamonds*，arXiv 预印本，
  [arXiv:1507.03619](https://arxiv.org/abs/1507.03619)，§4、§5.1.3，式 (5.14)–(5.15)。
