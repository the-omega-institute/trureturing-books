# H.6 无源 Weyl 候选场的光滑相对相位 {#sec-ou-apph-weyl-relative-phases}

两个光滑实 Weyl 候选场若在每一点、每个相同观察者处都有相同的加权读数，
并且都满足同一个无源自对偶方程，它们之间还剩多少自由？
在非零集合的每个连通分支上，答案是唯一的光滑圆值相位。
它同时满足一个二次不变量的实标量条件，以及相位对数导数的实湮灭条件。
非 N 型处的实湮灭子为零；N 型处则恰为主零协向量直线。
因此相位能否变化，由 N 型区域的可积性、全局周期和边界匹配共同决定。

机制是先使用 [H.5 的逐点提取与唯一性](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-extraction-duality)，
再对额外假定的场方程使用乘积法则。
下面给出完整书面论证（`ARGUED`），包括所有非零 Petrov 类型、零边界与实际光滑场例。
这里的洛伦兹背景和无源方程都是额外假设；候选张量不必是背景度规的曲率。

## H.6.1 背景、读数与精确比较 {#sec-ou-apph-weyl-smooth-comparison}

设 $(M,g)$ 为光滑、有定向且有时间定向的四维洛伦兹流形，号差为 $(-+++)$，
$\nabla$ 是其 Levi-Civita 联络。以下场均光滑。
实 Weyl 候选场满足

$$
\begin{aligned}
 C_{abcd}&=-C_{bacd}=-C_{abdc}=C_{cdab},\\
 C_{abcd}+C_{acdb}+C_{adbc}&=0,\qquad g^{ac}C_{abcd}=0.
\end{aligned}
$$

Hodge 算子作用于第一个反对称指标对；Weyl 对称性使左右对偶相等。
沿用 [H.4.1](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-conventions)：
正定向正交四标架的首向量未来指向，$\varepsilon_{0123}=-1$，
$(*A)_{ab}=\varepsilon_{abcd}A^{cd}/2$，$*^2=-1$，
$\epsilon_{ijk}=\varepsilon_{ijk0}$，故 $\epsilon_{123}=1$。
反转定向会共轭自对偶量并一致地反转相位参数。
置

$$
\begin{aligned}
 W&=C-i*C, & E_{ab}(u)&=C_{acbd}u^cu^d,\\
 B_{ab}(u)&=(*C)_{acbd}u^cu^d, & Q(u)&=E(u)-iB(u),\\
 I=I_C&=\operatorname{tr}Q^2, & J=J_C&=\operatorname{tr}Q^3.
\end{aligned}
$$

$I,J$ 是 H.4 的 $I_{\rm tr},J_{\rm tr}$，不是另一套二元四次式归一化。
采用同一四分之一 Bel–Robinson 张量与带标签读数

$$
\begin{aligned}
 T_{C,abcd}&=\tfrac14\left(C_a{}^e{}_c{}^fC_{bedf}
                  +(*C)_a{}^e{}_c{}^f(*C)_{bedf}\right),\\
 \kappa_{C,p}(u)&=\frac{T_{C,p}(u,u,u,u)}{252}
                    +\frac{\operatorname{Re}I_C(p)}{1440},\\
 \kappa_{C,p}(u)&=\frac{17\|E\|^2+3\|B\|^2}{10080}.
\end{aligned}
$$

$u$ 遍历 $T_pM$ 的未来单位类时向量。
剖面相等始终指同一 $p$、同一 $u$，各切空间、度规与定向已识别，不重标观察者。
本节的额外场方程精确为

$$
 \nabla^aW_{abcd}=0.
 \tag{R1}
$$

设 $C$ 满足式 (R1)，$D$ 是同一背景上的任意光滑实 Weyl 候选场。
记 $Z=\{C=0\}$、$\Omega=M\setminus Z$、$U(1)=\{z\in\mathbb C:|z|=1\}$。
精确比较是下列两项等价：

1. $D$ 也满足式 (R1)，且所有点、所有相同观察者标签的剖面均相等。
2. $D=0$ 于 $Z$；在 $\Omega$ 的每个连通开分支 $U$ 上存在光滑 $z:U\to U(1)$，使

$$
\begin{aligned}
 W_D=D-i*D&=zW,\\
 \operatorname{Re}((z^2-1)I_C)&=0,\\
 \alpha^aW_{abcd}&=0,\qquad \alpha=-iz^{-1}dz.
\end{aligned}
 \tag{R2}
$$

这个 $z$ 唯一，是 $U$ 上全局定义的光滑圆值函数；不要求全局实角。
$\alpha$ 是实闭一形式。反之，任一满足式 (R2) 两个约束的光滑圆值 $z$ 都使
$D=\operatorname{Re}(zW)$ 成为 $U$ 上处处非零的实 Weyl 候选场，满足式 (R1) 并保留整个剖面。
每个 $p\in\Omega$ 的实湮灭子精确为

$$
 \mathcal K_p=\{\beta\in T_p^*M:\beta^aW_{abcd}=0\}
 =\begin{cases}
 \{0\},&\mathrm{I,II,D,III},\\
 \mathbb R\ell^\flat,&\mathrm{N},
 \end{cases}
 \tag{R3}
$$

$\ell$ 张成 N 型的实主零方向。
式 (R3) 包括 $I=0,J\ne0$ 和 $J=0,I\ne0$ 两个例外 I 型类，不除以任何不变量。

全流形上的等价陈述已经假定 $D$ 光滑。
若只在 $\Omega$ 上用 $\operatorname{Re}(zW)$ 构造它，跨 $Z$ 的光滑延拓须另验；
即使两个场都光滑，相对相位也未必能连续延拓到 $Z$。
若 $\Omega$ 为空，结论就是 $D=0$，零场上没有唯一相位。

## H.6.2 逐点依赖与自对偶基 {#sec-ou-apph-weyl-phase-algebra}

先明确比较所用的公开逐点论证。
[H.4.7 的式 (40)](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-real-reconstruction)
从任意实对称无迹对 $E,B$ 唯一构造实代数 Weyl 张量，并逐项验证 Bianchi 与 Ricci 条件；
特别地 $E=B=0$ 当且仅当 $C=0$。
[H.5.2 的式 (36)](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-extraction-duality)
通过类时开锥上的四次多项式、极化及 $g^{ab}g_{(ab}g_{cd)}=2g_{cd}$ 的迹，证明
完整带标签剖面相等恰等价于 $T_D=T_C$ 与 $\operatorname{Re}I_D=\operatorname{Re}I_C$。

对非零张量，[H.5.3 的式 (F2)–(F4) 及五行情形表](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-reconstruction-input)
给出 Ferrando–Sáez（FR）的全部类型唯一性、完整约定换算和适用域：
FR 的自对偶张量为 $W/2$、算子为下面的 $-\mathscr W$，
$a_{\rm FR}=I$、$b_{\rm FR}=-J$，且其 BR 张量正是这里的 $T_C$。
BR 算子迹为 $\operatorname{Tr}\mathscr T^2=|I|^2$、$\operatorname{Tr}\mathscr T^3=|J|^2$，
包括 Jordan 块；N、III 由算子幂零条件区分，不能仅凭迹消失判断。
该表明确覆盖 $IJ\ne0$、N、III 及两个例外 I 型类。
[H.5.4 的完整 U1/U2 论证](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-uniform-uniqueness)
另以 $T_C(k,k,k,k)=|p_Q(z)|^2$、四次多项式的五个可逆系数及系数外积，
在相同符号和常数下无分母地核实同一唯一性。
因此这里使用的是已有实 Weyl 张量的 BR 原像唯一性，不是对任意四阶张量重做一般重建。

[H.5.2 的式 (37)–(38)](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-extraction-duality)
与 [H.5.5](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-phase)
还完整证明 $*C$ 的实代数可容许性、$C,*C$ 的实线性无关性、全部相位重合及逆向充分性。
其在这里的具体形式是

$$
\begin{aligned}
 D=aC+b*C&\ \Longrightarrow
 W_D=(a+ib)W,\quad Q_D=(a+ib)Q;\\
 a^2+b^2=1&\ \Longrightarrow
 T_D=T_C,\quad I_D=(a+ib)^2I_C.
\end{aligned}
 \tag{R4}
$$

下述实湮灭子证明还需要显式自对偶基。
在适配观察者的四标架与对偶余标架 $\theta^\mu$ 中，先以原始矩阵
$H_{ij}=\epsilon_{jkl}C_{i0kl}/2$ 固定磁部分符号。
反解为 $C_{i0kl}=\epsilon_{klm}H_{im}$，混合 Ricci 方程
$\sum_{k,m}\epsilon_{kjm}H_{km}=0$ 恰消去反对称部分；
互异空间指标的 Bianchi 恒等式给出 $\operatorname{tr}H=0$。
左对偶与指标对交换给 $B_{ij}=H_{ji}=H_{ij}$，故这与 H.4.7 的重建一致。
把 Hodge 算子施于该重建，得到

$$
\begin{aligned}
 (*C)_{i0j0}&=B_{ij},\\
 (*C)_{i0kl}&=-\epsilon_{klm}E_{im},\\
 (*C)_{ijkl}&=-\epsilon_{ijm}\epsilon_{kln}B_{mn}.
\end{aligned}
$$

末式由 $B$ 无迹等于重建中的四个 delta 项；因此对偶正对应 $(E,B)\mapsto(B,-E)$。
它有指标对交换对称性，右对偶是左对偶的指标对转置，二者确实相同。
令

$$
 F_i=\theta^0\wedge\theta^i-i*(\theta^0\wedge\theta^i).
$$

对循环排列 $(i,j,k)$，直接有

$$
\begin{aligned}
 *(\theta^0\wedge\theta^i)&=\theta^j\wedge\theta^k,&
 *(\theta^j\wedge\theta^k)&=-\theta^0\wedge\theta^i,\\
 *F_i&=iF_i,&F_i^{ab}F_{j,ab}&=-4\delta_{ij}.
\end{aligned}
$$

自对偶二形式满足 $F_{jk}=-i\epsilon_{jki}F_{0i}$，故三个 $F_{0i}$ 唯一决定它；
$F_i$ 构成三维复自对偶空间的基，双线性度规 $G(F,H)=-F^{ab}H_{ab}/4$ 非退化。
实重建因而给出

$$
\begin{aligned}
 W_{abcd}&=\sum_{i,j}Q_{ij}F_{i,ab}F_{j,cd},\\
 \mathscr W(F)_{ab}&=-\tfrac14W_{ab}{}^{cd}F_{cd}.
\end{aligned}
 \tag{R5}
$$

两侧的 $i0j0$ 分量都是 $Q_{ij}$，$i0kl$ 分量是 $i\epsilon_{klm}Q_{im}$，
纯空间分量是 $-\epsilon_{ijm}\epsilon_{kln}Q_{mn}$，所以等式覆盖整个双二形式。
基配对说明 $\mathscr W$ 的矩阵正是 $Q$；更换四标架只是同一内在算子的换基。
故 $I,J$ 内在且光滑，特征多项式为

$$
 \det(x\operatorname{Id}-Q)=x^3-\tfrac12Ix-\tfrac13J.
$$

因为特征值和为零，两两乘积和为 $-I/2$，三者乘积为 $J/3$；重根也成立。
Petrov 约定如 H.4.4 与 FR §2.1：I 型三根互异；II、D 型根为 $(-2\lambda,\lambda,\lambda)$，
$\lambda\ne0$，最小多项式依次为 $(x+2\lambda)(x-\lambda)^2$、$(x+2\lambda)(x-\lambda)$；
N、III、O 型依次为 $x^2,x^3,x$。

## H.6.3 全部类型的实湮灭子 {#sec-ou-apph-weyl-real-annihilator}

本节在一个洛伦兹点上计算。令 $v=\beta^\sharp$ 为实向量。
固定第二指标对后，$W$ 的第一指标对是自对偶二形式。
若非零 $v$ 类时，可用四标架把它化为 $e_0$ 的非零倍数，此时

$$
 (\iota_{e_0}F_1,\iota_{e_0}F_2,\iota_{e_0}F_3)
 =(\theta^1,\theta^2,\theta^3).
$$

若 $v$ 类空，可化为 $e_3$ 的非零倍数，此时

$$
 (\iota_{e_3}F_1,\iota_{e_3}F_2,\iota_{e_3}F_3)
 =(i\theta^2,-i\theta^1,-\theta^0).
$$

两种情形的三个像均复线性无关，符号和非零尺度不影响核。
所以实向量满足 $g(v,v)\ne0$ 时，其收缩在自对偶空间上单射；
若它湮灭 $W$，则所有第一对二形式都为零，$W=0$。

若 $v$ 为非零零向量，其直线可化为 $e_0+e_3$，逐项收缩得

$$
\begin{aligned}
 \iota_vF_1&=\theta^1+i\theta^2,\\
 \iota_vF_2&=\theta^2-i\theta^1=-i(\theta^1+i\theta^2),\\
 \iota_vF_3&=\theta^3-\theta^0.
\end{aligned}
$$

因此 $\iota_v\sum c_jF_j=0$ 恰要求 $c_1-ic_2=0,c_3=0$；核是由下式张成的复直线：

$$
 L=F_1-iF_2=(\theta^0-\theta^3)\wedge(\theta^1-i\theta^2)=l\wedge m.
 \tag{R6}
$$

这里 $l$ 实、$m$ 复，$l^2=m^2=l\cdot m=l\cdot\bar m=0$，$m\cdot\bar m=2$。
故 $L\ne0$、$*L=iL$、$L^{ab}L_{ab}=0$、$\iota_vL=0$。

若一个非零实向量湮灭非零 $W$，它必为零性向量，即 $g(v,v)=0$。
对每个固定第二指标对应用刚求出的核，得到 $W_{abcd}=L_{ab}S_{cd}$。
指标对交换给 $L_{ab}S_{cd}=L_{cd}S_{ab}$；选 $L_{ab}\ne0$ 的一对指标，便迫使

$$
 W=\lambda L\otimes L,\qquad \lambda\in\mathbb C\setminus\{0\}.
 \tag{R7}
$$

其自对偶算子秩为一，因 $L^{ab}L_{ab}=0$ 而平方为零，最小多项式恰为 $x^2$，故为 N 型。

反向须覆盖每个 N 型，而非只检验式 (R6) 这个例子。
非零自伴算子 $A=\mathscr W$ 若最小多项式为 $x^2$，则 $\operatorname{im}A\subset\ker A$，
三维中 $2\operatorname{rank}A\le3$，故秩恰为一。
写 $A(F)=\eta(F)L$。非退化双线性度规下的自伴性给
$\eta(F)G(L,H)=\eta(H)G(F,L)$；选 $G(L,H)\ne0$ 的 $H$，
得 $\eta$ 是 $G(L,\cdot)$ 的非零标量倍数，因此张量为式 (R7)。
平方为零再迫使 $G(L,L)=0$。

对任一这样的非零零自对偶双矢量，写 $L=\sum c_jF_j$、$c=a+ib$，$a,b\in\mathbb R^3$。
$\sum c_j^2=0$ 等价于

$$
 |a|=|b|>0,\qquad a\cdot b=0.
$$

若实部或虚部为零，欧氏平方为零会迫使两者都零，故严格正号成立。
以 $a/|a|,b/|a|$ 和二者叉积为正定向空间基，就有

$$
 L=|a|(F_1+iF_2),\qquad
 F_1+iF_2=(\theta^0+\theta^3)\wedge(\theta^1+i\theta^2).
$$

此形式的实收缩核是 $\mathbb R(e_0-e_3)$，所以每个 N 型确有实零湮灭方向。
也没有其他实方向：在式 (R6) 中，
$\iota_wL=l(w)m-m(w)l$；$l,m$ 复线性无关，故为零恰在 $l(w)=m(w)=0$。
对实 $w$，这就是 $w^0-w^3=w^1=w^2=0$，核为 $\mathbb R(e_0+e_3)$；
加号形式只反转 $w^3$ 的符号。
式 (R7) 中 $\lambda L\ne0$，所以湮灭 $W$ 恰等价于湮灭 $L$。
该直线正是 [FR §3.5，`w-can-N`](https://arxiv.org/abs/1010.1123v1) 的典范零双矢量平方所给主零直线。
这证明式 (R3) 的两向与唯一性；所有不是式 (R7) 的非零类型都没有实湮灭方向，
包括两个例外 I 型类及 III 型，无须按迹值猜测。

## H.6.4 从逐点相位到光滑场 {#sec-ou-apph-weyl-smooth-phase-proof}

设两个剖面相等。$C=0$ 处由正权读数与 H.4.7 的重建有 $D=0$。
$C\ne0$ 处，H.5.2 的提取给 $T_D=T_C\ne0$；
H.5.3–H.5.5 的全类型唯一性与式 (R4) 给唯一单位复数 $z$，满足 $W_D=zW$。
唯一性来自 $C,*C$ 实线性无关。

这个逐点相位自动光滑，甚至可跨非零 Petrov 类型变化。
在局部实标架中选一个非零复分量 $W_A$，缩小邻域使它始终非零，则

$$
 z=\frac{(W_D)_A}{W_A}.
$$

分子分母均光滑；逐点唯一性使局部比值不依赖所选分量或标架，并在交叠处一致。
所以它们粘合成整个 $\Omega$ 上的光滑圆值函数，特别是在每个 $U$ 上全局定义。
这里没有用不变量分母、全局标架或自旋结构。
$I_D=z^2I_C$ 使剩余剖面条件恰为式 (R2) 的实标量条件。

圆值函数局部落在开圆弧上，故局部有光滑实角 $z=e^{i\theta}$。
于是 $\alpha=-iz^{-1}dz=d\theta$ 局部成立，证明它是全局实闭一形式，且 $dz=iz\alpha$。
直接在张量方程中使用乘积法则，得到

$$
 \nabla^a(W_D)_{abcd}
 =z\nabla^aW_{abcd}+iz\alpha^aW_{abcd}
 =iz\alpha^aW_{abcd}.
 \tag{R8}
$$

两场都无源即给实湮灭条件，必要性得证。
反之写 $z=a+ib$，$a,b$ 实光滑且 $a^2+b^2=1$。
$D=\operatorname{Re}(zW)=aC+b*C$，由 H.4.7 与 H.5.5 的代数可容许性仍是实 Weyl 候选场。
式 (R4)、(R8) 给它的自对偶方程；线性无关性使它处处非零。
$T_D=T_C$、$I_D=z^2I_C$ 与实标量约束，再经 H.5.2 给整个剖面相等。
这证明 $U$ 上的充分性。

回到全局等价时，$D$ 已假定在 $M$ 光滑。
在 $\operatorname{int}Z$ 它恒零，在 $\Omega$ 上其方程由式 (R8) 成立。
$\Omega\cup\operatorname{int}Z$ 稠密，因为 $Z\setminus\operatorname{int}Z$ 的每一点都是 $\Omega$ 的极限点。
光滑的 $W_D$ 散度连续，故方程也在边界成立；零集上两剖面均为零。
所以需要的是场的光滑延拓，而非 $z$ 的延拓。
两场零集相同；非零处 $Q_D=zQ_C$ 保持特征值重数与 Jordan 块大小，故 Petrov 类型逐点相同，
不必把典范标架光滑地选过类型变化。

## H.6.5 相位在哪里变化，常相位有哪些 {#sec-ou-apph-weyl-phase-rigidity}

固定 $U\subset\Omega$ 的一个连通分支，置
$N=\{p\in U:C(p)\text{ 为 N 型}\}$、$V=\operatorname{int}_U N$。
在非零域上，N 型恰由 $\mathscr W^2=0$ 刻画，故 $N$ 相对闭，补集开。
式 (R3) 首先给非 N 型处 $\alpha=0$，实际上

$$
 \alpha=0\quad\text{于 }U\setminus V.
 \tag{R9}
$$

若 $\alpha(p)\ne0$，它的某个非零分量在整个小邻域仍非零；
式 (R3) 迫使该邻域全是 N 型，故 $p\in V$。这同时给出类型边界的光滑匹配条件。
若非 N 型点稠密，特别是处处非 N 型，连续性使 $\alpha$ 处处零，继而 $dz=0$。
连通流形道路连通，沿每条分段光滑路径求导便知 $z$ 为常数。
一般地，$z$ 在任何 $\alpha=0$ 的连通开区域上为常数，包括非 N 型集合的每个连通分支。
一个非 N 型点只给局部常性，不给整个 $U$ 的常性；H.6.8 将在连通域上展示这种区别。

N 型开区域上的主协向量直线光滑：把 $\beta\mapsto\beta^aW_{abcd}$ 的实、虚部视为实光滑丛映射，
核维数恒为一。一个非零矩阵子式允许把其余分量光滑地解为一个自由分量的函数，
给出局部光滑生成元，核的唯一性识别交叠。
若需全局生成元，可选光滑未来类时场 $H$，取未来主零向量并以 $-g(\ell,H)=1$ 归一化；
局部选择因归一化而一致。这样的 $H$ 可由单位分解构造，因为未来类时锥凸。
直线条件本身不需要这些选择，也不要求生成元跨 Petrov 类型变化延拓。
在 $V$ 的局部非零实生成元 $l$ 下，允许的对数导数恰为

$$
 \alpha=f l,\qquad f\text{ 实光滑},\qquad d(f l)=0.
 \tag{R10}
$$

把 $l$ 乘非零实函数、把 $f$ 除以同一函数，不改变此条件。
N 型算子平方为零，所以 $I=0$，标量条件自动成立；混合类型域上仍须在每点检查它。

在相位为常数的任意连通非零开区域 $R$ 上，定义实际实线性张成空间

$$
 S_R=\operatorname{span}_{\mathbb R}\{I_C(p):p\in R\}\subset\mathbb C.
$$

不要求 $R$ 类型固定。保留整个剖面的常相位精确为

$$
 \mathcal A_R=\{z\in U(1):\operatorname{Re}((z^2-1)w)=0\ \text{对每个 }w\in S_R\}.
 \tag{R11}
$$

常相位也保留场方程，因为导数为零。全部情形如下：

| $\dim_{\mathbb R}S_R$ | 允许的全部常相位 |
| --- | --- |
| $0$ | $U(1)$ |
| $1$，生成元 $A=a+ib=|A|e^{i\phi}\ne0$ | $\{\pm1,\ \pm e^{-i\phi}\}=\{\pm1,\ \pm\bar A/|A|\}$ |
| $2$ | $\{1,-1\}$ |

证明中先用条件对 $w$ 的实线性，把 $I_C(R)$ 换成其张成空间。
一维时置 $z=e^{i\theta}$，条件等价于

$$
 \cos(2\theta+\phi)=\cos\phi
 \quad\Longleftrightarrow\quad \sin\theta\sin(\theta+\phi)=0.
$$

故 $\theta\in\pi\mathbb Z\cup(-\phi+\pi\mathbb Z)$。
两族恰在 $b=0$ 时重合而只剩两个元素；$a=0,b\ne0$ 时为 $\{\pm1,\pm i\}$；
$ab\ne0$ 时第二对既非 $\pm1$ 也非 $\pm i$。
$A$ 换成非零实倍数只使 $\phi$ 模 $\pi$ 改变，不改集合。
二维时置 $c=z^2-1$；配对 $\operatorname{Re}(cw)$ 非退化，
因为在 $w=1,i$ 上为零就使 $c$ 的实虚部均零。因此 $z^2=1$。
零维无约束；这些是必要充分分类，也覆盖 $I_C$ 在部分点为零的情形。

非零张量族 $C_\theta$ 的精确周期仍是 $2\pi$，由 H.5.5 的线性无关性得到。
保留 $R$ 上全部 $p,u$ 的剖面族若 $S_R=0$ 则为常数；否则其周期恰为 $\pi\mathbb Z$。
任取一个非零值 $A=|A|e^{i\phi}$，周期 $\delta$ 须使
$\cos(2\theta+2\delta+\phi)=\cos(2\theta+\phi)$ 对所有 $\theta$ 成立，
所以 $e^{2i\delta}=1$；这些平移反过来都保留剖面。
式 (R11) 的反射相位对只是与 $\theta=0$ 剖面重合，不是整族的新周期。

## H.6.6 零直线的局部可积性与全局周期 {#sec-ou-apph-weyl-phase-integrability}

展开式 (R10) 为 $df\wedge l+f\,dl=0$，再与 $l$ 外乘，得

$$
 f\,l\wedge dl=0.
$$

$l\wedge dl\ne0$ 是扭转障碍，其消失与否不随 $l$ 的非零实重标改变。
扭转非零点有 $f=0$；若这类点稠密，则该 N 型区域上 $\alpha=0$。
相位在一点有非零导数，需要一整个邻域上 $l\wedge dl=0$；单点扭转为零不够。

在 $l\ne0$ 且 $l\wedge dl=0$ 恒成立的充分小邻域，存在坐标使 $l=h\,ds$，$h\ne0,ds\ne0$。
为完整说明这一局部可积性，选 $dt$ 系数非零的坐标，写
$l=a(dt-\sum_{i=1}^3b_i dx^i)$，$a\ne0$。
$X_i=\partial_{x^i}+b_i\partial_t$ 张成 $\ker l$。
在 $(\partial_t,X_i,X_j)$ 上计算 $l\wedge dl=0$，得 $dl(X_i,X_j)=0$，故 $l([X_i,X_j])=0$。
但

$$
 [X_i,X_j]=(\partial_i b_j-\partial_j b_i
          +b_i\partial_t b_j-b_j\partial_t b_i)\partial_t.
$$

由 $l(\partial_t)\ne0$，括号均为零。
局部流两两交换：沿 $X_i$ 的流微分拉回的 $X_j$，导数是 $[X_i,X_j]$ 的拉回，故为零；
流的唯一性给交换性。
把三个流以参数 $x^1,x^2,x^3$ 作用于横截曲线 $(0,0,0,s)$。
基点微分的四列为 $X_1,X_2,X_3,\partial_t$，线性无关，逆函数定理给局部坐标。
前三个坐标切向量在 $\ker l$，所以 $l=h\,ds$；$l$ 非零使 $h\ne0$。

在这类小乘积坐标盒中，闭性恰为

$$
\begin{aligned}
 d(fh)\wedge ds=0&\quad\Longleftrightarrow\quad fh=F(s),\\
 z&=z_0e^{iH(s)},\qquad H'(s)=F(s).
\end{aligned}
$$

因为另外三个方向的偏导数为零且每片坐标叶连通，$fh$ 恰只依赖 $s$。
每个这样的相位在 N 型盒内都允许。
反之若允许的 $\alpha$ 在小邻域处处非零，局部实角给 $d\theta=f l$、$f\ne0$，
直接取 $s=\theta$ 也得到此形式。
所以 $d(fl)=0$ 是精确局部条件，扭转给障碍，坐标形式给其邻域消失时的全部局部自由。
这描述一个已给无源场的相位，不保证任意度规上存在任意 N 型场。

全局上，在连通 $U$ 中，实光滑一形式 $\alpha$ 可写为 $-iz^{-1}dz$ 当且仅当

$$
 d\alpha=0,\qquad \int_\gamma\alpha\in2\pi\mathbb Z
 \quad\text{对每条闭合分段光滑回路 }\gamma.
 \tag{R12}
$$

必要性来自沿回路有限段选择局部实角：相邻实角相差 $2\pi$ 整数倍，
总增量也如此；局部恰当性给闭性。
充分性则固定 $p_0,z_0$，定义

$$
 z(p)=z_0\exp\left(i\int_{p_0}^p\alpha\right).
 \tag{R13}
$$

两条路径之差是闭回路，式 (R12) 使指数与路径无关。
闭性还给光滑局部势：在以 $q$ 为中心的星形坐标域中，
$H(x)=\int_0^1\alpha_{q+t(x-q)}(x-q)\,dt$ 满足 $dH=\alpha$。
逐项微分并用 $\partial_i\alpha_j=\partial_j\alpha_i$，被积式变成
$\frac{d}{dt}[t\alpha_i(q+t(x-q))]$，积分即得所称导数。
所以式 (R13) 光滑且对数导数为 $\alpha$；两个解之比导数为零，故只差一个常单位因子。

混合类型域上的完整全局做法是：选光滑实 $\alpha$，逐点属于 $\mathcal K_p$ 并满足式 (R12)，
由式 (R13) 形成 $z$，只保留使 $\operatorname{Re}((z(p)^2-1)I_C(p))=0$ 处处成立的基因子 $z_0$。
式 (R2) 证明这些条件必要且充分，且包含式 (R9) 的光滑边界匹配。
全 N 型域上标量条件自动成立，局部式 (R10) 与全局式 (R12) 就是全部约束。

给定 $z$ 有全局实提升 $z=e^{i\theta}$，当且仅当 $\alpha$ 的所有回路周期为零，
而不只是 $2\pi$ 的整数倍。必要性是 $\alpha=d\theta$；
充分性是式 (R13) 的路径积分此时本身为路径无关的实函数，再加 $z_0$ 的一个实辐角。
单连通域上有此提升：用局部势细分回路的收缩圆盘，闭形式沿可缩回路积分为零。
下面的平坦商空间将实现非零整数周期。

## H.6.7 平坦 N 型场、绕数与零边界 {#sec-ou-apph-weyl-null-field-examples}

在 $\mathbb R^4$ 取坐标 $(t,x,y,r)$，规定

$$
 g=-dt^2+dx^2+dy^2+dr^2,\qquad u=t-r,\quad v=t+r.
$$

这里 $u,v$ 是零坐标，观察者另记为 $q$。
时间定向为 $\partial_t$，体积形式为 $-dt\wedge dx\wedge dy\wedge dr$，联络系数为零。
令 $l=du,m=dx-i\,dy,L=l\wedge m,W_0=L\otimes L$。
逐项有

$$
\begin{aligned}
 F_1&=dt\wedge dx-i\,dy\wedge dr,\\
 F_2&=dt\wedge dy-i\,dr\wedge dx,\\
 L&=F_1-iF_2=(dt-dr)\wedge(dx-i\,dy),\qquad *L=iL.
\end{aligned}
$$

它们满足 $l^2=m^2=l\cdot m=l\cdot\bar m=0,m\cdot\bar m=2$。
对任意实变量 $u$ 的光滑复函数 $F$，置

$$
 W_F=F(u)W_0,\qquad C_F=\operatorname{Re}W_F.
 \tag{R14}
$$

这确是 Weyl 候选场：两对反对称与指标对交换直接成立；
$L$ 简单使 $L_{a[b}L_{cd]}=0$，也可展开
$(l_am_b-m_al_b)(l_cm_d-m_cl_d)$ 后将循环项逐对抵消。
Ricci 收缩为

$$
 g^{ac}L_{ab}L_{cd}
 =l^2m_bm_d-(l\cdot m)(m_bl_d+l_bm_d)+m^2l_bl_d=0.
$$

由 $*\bar W_F=-i\bar W_F$，实部取回恰有 $C_F-i*C_F=W_F$。
无源方程对每个 $F$ 成立，因为

$$
\begin{aligned}
 \partial^a(W_F)_{abcd}&=F'(u)(du)^aL_{ab}L_{cd}=0,\\
 (du)^aL_{ab}&=l^2m_b-(l\cdot m)l_b=0.
\end{aligned}
 \tag{R15}
$$

在 $F\ne0$ 处，式 (R5) 的矩阵为 $Q_F=Faa^{\mathsf T}$，
$a=(1,-i,0)^{\mathsf T}$、$a\cdot a=0$。
它非零且平方为零，故为 N 型，$I=J=0$，实湮灭子为 $\mathbb R\,du$，
主未来零向量为 $\partial_t+\partial_r$。
直接收缩 $L$ 也要求 $w^t-w^r=w^x=w^y=0$，再验同一直线。

此族的精确归一化为

$$
\begin{aligned}
 T_{C_F}&=|F(u)|^2(du)^{\otimes4},\\
 \kappa_{C_F}(q)&=\frac{|F(u)|^2(du(q))^4}{252}.
\end{aligned}
 \tag{R16}
$$

核对常数：$L_a{}^e\bar L_{be}=2l_al_b$，
而 [FR 式 (2)](https://arxiv.org/abs/1010.1123v1) 在 $\widehat{\mathcal W}=W/2$ 下为
$T_{abcd}=W_a{}^e{}_c{}^f\bar W_{bedf}/4$。
代入即为 $4|F|^2l_al_bl_cl_d/4$。
在 $q=\partial_t$，$\|E\|^2=\|B\|^2=2|F|^2$，也独立核对了四分之一常数。
类时向量不可能与非零零协向量正交，故 $F\ne0$ 时读数严格正。
这个族中全部剖面相等恰为每点 $|F|=|G|$：充分性见式 (R16)，必要性取 $q=\partial_t$。

先取 $F=1,G=e^{ih(u)}$，其中 $h$ 为任意光滑实函数，例如 $h(u)=u$。
两场处处非零、都无源、剖面相同，唯一相位为 $z=e^{ih(u)}$，$\alpha=h'(u)du$。
当 $e^{ih}$ 非常数时，相位确实变化。这些非零候选张量并非平坦度规本身的曲率。

**圆值相位未必有实提升。** 固定 $L_*>0$，按平移

$$
 (t,x,y,r)\longmapsto(t+L_*/2,x,y,r-L_*/2)
$$

生成的无限循环群取商；在零坐标中它是 $u\mapsto u+L_*$，$v,x,y$ 不变。
作用自由且正常不连续：紧集的 $u$ 有界，只能与有限个平移相交。
商是光滑流形 $(\mathbb R/L_*\mathbb Z)\times\mathbb R^3$。
平移微分为恒等，所以度规、定向、$\partial_t$ 及平行张量 $du,dv,dx,dy,L,W_0$ 全部下降。
商度规为 $-(du\otimes dv+dv\otimes du)/2+dx^2+dy^2$，平坦且洛伦兹，
$\partial_t$ 仍是全局未来单位类时场。
商含闭零曲线；本节只要求定向与时间定向，没有额外因果条件。

覆盖空间上的 $W_C=W_0,W_D=e^{2\pi iu/L_*}W_0$ 对平移不变，
故下降为商上的光滑处处非零无源场。式 (R16) 给相同剖面，不变量均为零。
$z=e^{2\pi iu/L_*}$ 是全局圆值映射，虽然 $u$ 只是圆坐标；
$\alpha=(2\pi/L_*)du$ 是全局一形式。
沿 $u\in[0,L_*]$、其余坐标固定的闭回路，其积分为 $2\pi$。
若有全局 $z=e^{i\theta}$，则 $\alpha=d\theta$ 的积分应为零，矛盾。

**场可光滑过零，相位不能。** 回到 $\mathbb R^4$，取

$$
 F(u)=\begin{cases}e^{-1/u^2},&u>0,\\0,&u\le0,\end{cases}
 \qquad
 G(u)=\begin{cases}e^{-1/u^2+i/u},&u>0,\\0,&u\le0.\end{cases}
$$

两函数在零点光滑且平坦，所需估计如下。
在 $0<u\le1$，它们的 $n$ 阶导数是各自指数乘 $u^{-1}$ 的次数至多 $3n$ 的多项式。
归纳时，多项式求导最多加一次；指数求导分别乘 $2u^{-3}$ 或 $2u^{-3}-iu^{-2}$。
因此对每个非负整数 $k$，

$$
 |F^{(n)}(u)|+|G^{(n)}(u)|\le A_nu^{-3n}e^{-1/u^2}=o(u^k).
$$

最后一步令 $y=1/u$，选 $2N>3n+k$，用指数级数界
$e^{y^2}\ge y^{2N}/N!$，得 $y^{3n+k}e^{-y^2}\le N!y^{3n+k-2N}\to0$。
每阶导数由零连续延拓；再取 $k=1$ 使零点差商为零，归纳证明分段函数每阶光滑。
故式 (R14) 的两场在全空间光滑、由式 (R15) 无源，并在 $u\le0$ 恒零。
$|F|=|G|$ 给处处相同剖面，而连通非零域 $u>0$ 的唯一相位为 $e^{i/u}$。
沿 $u_n=(2\pi n)^{-1}$ 它为 $1$，沿 $\tilde u_n=(2\pi n+\pi)^{-1}$ 它为 $-1$；
固定其余零坐标与横向坐标，便知在每个 $u=0$ 边界点均无极限。

不同非零分支间的常数也不必相同。
取 $F(u)=e^{-1/u^2}$ 于 $u\ne0$、$F(0)=0$，
$G=c_+F$ 于 $u>0$、$G=c_-F$ 于 $u<0$、$G(0)=0$，其中 $c_\pm\in U(1)$ 任意。
同一估计在两侧证明光滑平坦性，式 (R15)–(R16) 验证方程和剖面；
两个相对常数可不同。这些零边界行为保留了非零处的唯一性，也不改变 BL 的重建假设。

## H.6.8 连通类型变化与例外类控制 {#sec-ou-apph-weyl-mixed-field-examples}

为检验一个非 N 型点为何不足以给全局常性，再取相反零方向

$$
 K=F_1+iF_2=dv\wedge(dx+i\,dy),\qquad W_1=K\otimes K.
$$

前节的分量计算改用 $v,K$，同样给代数 Weyl 对称性、自对偶性、实主线 $\mathbb R\,dv$，
以及任意依赖 $v$ 的光滑振幅的无源性。
令 $g(v)=0$ 于 $v\le0$、$g(v)=e^{-1/v^2}$ 于 $v>0$；$h(u)$ 取同样的实平坦函数。
在开域

$$
 U=\{u<0\}\cup\{v<0\},\qquad
 W_C=W_0+g(v)W_1,\quad z=e^{ih(u)},\quad W_D=zW_C
 \tag{R17}
$$

工作。两个半空间的交集非空且连通，故 $U$ 连通。
$W_0,W_1$ 线性无关，首项振幅为 $1$，故 $C$ 处处非零；两项分别无源。
$D$ 的额外散度项是

$$
 izh'(u)(du)^a\bigl((W_0)_{abcd}+g(v)(W_1)_{abcd}\bigr)=0.
$$

首项收缩为零；另一项系数 $h'(u)g(v)=0$，因为 $u\le0$ 时 $h'=0$，
而 $U$ 内 $u>0$ 迫使 $v<0$。因此直接验证了 $D$ 的同一方程。
置 $a=(1,-i,0)^{\mathsf T},b=(1,i,0)^{\mathsf T}$，则

$$
\begin{aligned}
 Q_C&=aa^{\mathsf T}+g(v)bb^{\mathsf T},\\
 a^2=b^2&=0,\quad a\cdot b=2,\\
 I_C&=8g(v),\qquad J_C=0.
\end{aligned}
 \tag{R18}
$$

因为 $Q_Ca=2gb,Q_Cb=2a,Q_Ce_3=0$，特征多项式为 $x(x^2-4g)$。
$v>0$ 时三根互异，是 I 型；$v\le0$ 时为 N 型。
$g\ne0$ 的 $U$ 内必有 $u<0$，故 $z=1$；$g=0$ 处 $I_C=0$。
所以标量约束处处成立，BR 的对偶不变性给完整剖面相等。
相位在 $\{u>0,v<0\}$ 变化，却在 I 型部分恒定，明确排除单点推出全局刚性的说法。

同一计算还实现无类型变化的二维不变量张成空间。
在整个平坦空间取 $W_C=W_0+e^{iv}W_1$。
两项都无源，场处处非零且为 I 型；式 (R18) 给 $I_C=8e^{iv},J_C=0$。
$v=0,\pi/2$ 的值实线性张成 $\mathbb C$，故所有同剖面无源比较恰有两个常相位 $z=\pm1$。

最后给出全部常相位分类的实际控制。
在平坦四标架中，每个常复对称无迹矩阵 $Q$ 都令
$E=\operatorname{Re}Q,B=-\operatorname{Im}Q$ 为常实对称无迹矩阵。
H.4.7 构造常实 Weyl 候选场，式 (R5) 的自对偶分量恒定，故散度为零。
取 $\omega=-1/2+i\sqrt3/2$，则

$$
 Q_Z=\operatorname{diag}(1,\omega,\omega^2),\qquad I=0,\quad J=3.
$$

三个特征值互异，所以是非幂零 I 型。
$1+\omega+\omega^2=0,\omega^3=1$ 验证所写迹值。
在 $\partial_t$，$\|E\|^2=\|B\|^2=3/2$，故 $\rho=3/4,\kappa=1/336$。
整个常单位圆都保留方程与剖面，但式 (R3) 使连通非零域上不可能有非常相位。
另一例外 I 型矩阵 $Q=\operatorname{diag}(1,-1,0)$ 有三个不同特征值、$I=2,J=0$，
允许常相位恰为 $\pm1$。

非实一维张成情形也由常无源场实现：取
$Q_\gamma=e^{i\gamma}\operatorname{diag}(1,-1,0)$，
则 $I=2e^{2i\gamma},J=0$，精确允许相位为 $\{\pm1,\pm e^{-2i\gamma}\}$。
$\gamma=\pi/4$ 时为 $\{\pm1,\pm i\}$；$\gamma=\pi/8$ 时为
$\{\pm1,\pm e^{-i\pi/4}\}$，对应四个互异实张量；$\gamma=0$ 时两对重合。
所以零维、实直线、非实直线、二维张成空间都有实际光滑无源代表。

III 型控制取 $c=(1,i,0)^{\mathsf T},d=(0,0,1)^{\mathsf T}$，

$$
 Q_{III}=cd^{\mathsf T}+dc^{\mathsf T}
 =\begin{pmatrix}0&0&1\\0&0&i\\1&i&0\end{pmatrix}.
$$

由 $c^2=c\cdot d=0,d^2=1$，有 $Q_{III}^2=cc^{\mathsf T}\ne0,Q_{III}^3=0$。
最小多项式为 $x^3$，故为 III 型，$I=J=0$。
在 $\partial_t$，$\|E\|^2=\|B\|^2=2$，故 $\rho=1,\kappa=1/252$。
它允许整个常相位圆，但连通非零域上每个光滑无源同剖面相位仍须恒定。
这些控制区分了二次迹为零与实湮灭子非零；统一依据是 H.6.3，而非有限算例。

## H.6.9 微分重建的适用域与来源 {#sec-ou-apph-weyl-relative-phase-sources}

Bergqvist–Lankinen（BL）研究的是从张量重建满足场方程的候选。
[其 §3 的 `th:evenindexRainich`](https://arxiv.org/abs/gr-qc/0405004v2)
要求偶数秩的对称旋量分解 $T=\Phi\bar\Phi$、$\nabla\cdot T=0$，并明确要求 $T\cdot T\ne0$。
秩四的 §4 `cor:d4` 保留该分解、散度与非零收缩假设；
`cor:Rai4`、`cor:Rai4s` 结合 `th:RaiBR` 的代数 Rainich 恒等式。
其微分一形式含分母 $T\cdot T$，局部闭性在相应小邻域给相位势。
H.6.6 说明局部可积性与全局实提升之间还隔着周期条件。

BL 的 `th:RaiBR` 与 `cor:Rai4` 所写 $CC+*C*C$ 是这里的 $4T_C$。
这个常倍数不改散度为零、收缩非零或微分一形式的商。
由全对称性及 H.5.3 的式 (F4)，

$$
 T_C\cdot T_C=\operatorname{Tr}\mathscr T_C^2=|I_C|^2,\qquad
 (4T_C)\cdot(4T_C)=16|I_C|^2.
$$

所以非零分母精确要求二次迹非零，不能仅排除幂零 Petrov 类。
例如 H.6.8 的常 I 型 $Q_Z$ 有 $T\cdot T=0,J=3\ne0$，FR §5.5 明确覆盖这一类。
BL 的节标题提及 I、II、D，以及随后把零收缩对应于 III 或 N 的文字，
都不能替代其显示公式中的非零分母假设。
本节比较从已经给定的两个无源候选出发，以式 (R8) 和统一实湮灭子处理这些情形，
没有把 BL 的重建结果延伸到其分母为零处。

整个证明直接使用张量方程 (R1)，不需要自旋场方程的微分等价或全局自旋结构。
BL 引述的 Bell–Szekeres 实际曲率识别结果也未被用于这里的结论。
平坦背景上的非零例子明确说明候选与度规曲率的区别。
由 RH 或原生正交结构导出背景或式 (R1)、普遍耦合及实际度规重建，均不由这个比较得到。
[H.5.7](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-conditional-volume)
的体积解释仍须在独立几何假设下，先固定观察者取小尺度极限，再比较观察者；
本节没有新增体积结论。全书仍为 **4/4 模型见证、0/4 第一性原理推导**。

- **FR**：Joan Josep Ferrando、Juan Antonio Sáez，*Obtaining the Weyl tensor from the Bel–Robinson tensor*，
  General Relativity and Gravitation **42**（2010），1469–1490，
  [10.1007/s10714-009-0921-8](https://doi.org/10.1007/s10714-009-0921-8)，
  [arXiv:1010.1123v1](https://arxiv.org/abs/1010.1123v1)。
  式 (1)–(2)、§2.2 支持四分之一归一化、全对称无迹与特征值关系；
  §2.1 给算子分类，§3.5 的 `w-can-N` 给 N 型平方，§5.1–§5.5 给全部非零类的既有唯一性，
  附录 A.2 给算子作用。完整约定与类别匹配、直接 U1/U2 证明分别见 H.5.3、H.5.4。
- **BL**：G. Bergqvist、P. Lankinen，*Algebraic and differential Rainich conditions for symmetric trace-free tensors of higher rank*，
  [arXiv:gr-qc/0405004v2](https://arxiv.org/abs/gr-qc/0405004v2)。
  所比较的是 §3 `th:evenindexRainich` 与 §4 `th:RaiBR`、`cor:d4`、`cor:Rai4`、`cor:Rai4s`，
  严格保留其分解、散度、代数与非零收缩假设；不采用随后引述的实际曲率识别结论。
