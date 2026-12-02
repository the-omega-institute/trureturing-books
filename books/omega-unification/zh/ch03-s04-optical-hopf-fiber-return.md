# 霍普夫纤维的光学回返

<a id="ou-c7-spherical-optical-clock-budget"></a>

**把上述光路放回旋子球面，按哪只钟固定预算会改变极小弧极限吗？** `MODEL` 在半径 $R$ 的旋子三球面上取一个大二球面，用单位球坐标 $(X,Y,Z)$ 标记位置。顶点 $B$ 在北极，端点为 $A=(\sin a,0,\cos a)$ 和 $C=(0,\sin a,\cos a)$，$0<a<\pi/2$。两条角长 $a$ 的边在 $B$ 垂直，直达边角长 $d=\arccos(\cos^2 a)$。原生钟取 $T(s)=-K\log\cos s$，故 $T(d)=2T(a)$：直达与两段折行精确等时，完整三角圈的原生钟时为 $4T(a)$。

给光探针选用[定常光路度量](ch03-s04-radar-clock-inversion.md#ou-c7-stationary-light-reciprocity)，取 $N=1$ 及 $\beta=\xi R^2(X\,dY-Y\,dX)/(1+Z)$，$\xi$ 为每单位面积的时间。用余纬 $\theta$ 和经度 $\varphi$ 可写为 $\xi R^2(1-\cos\theta)d\varphi$。令 $c|\xi|R\tan(a/2)<1$，则整个三角形内都满足光探针的时间坐标条件。定向三角圈 $B,A,C,B$ 的单位球面积即球面角超
$$
E(a)=2\arctan\bigl(\tan^2(a/2)\bigr).
$$
在球面平行输运空间切向量，其转角的大小为 $E(a)$。而 $d\beta$ 等于面积形式乘 $\xi$，故同一导路两束反向光的返回时差为 $\Delta\tau=2\xi R^2 E(a)$，平均时长为 $T_{\rm opt}=R(2a+d)/c$。

`ARGUED` 若固定原生钟预算 $C_0>0$，可以完成 $n=\lfloor C_0/[4T(a)]\rfloor$ 周。由 $E(a)\sim a^2/2$、$4T(a)\sim2Ka^2$ 和 $d\sim\sqrt2 a$，
$$
n\Delta\tau\longrightarrow\frac{C_0\xi R^2}{2K},\qquad
nT_{\rm opt}\sim\frac{C_0 R(2+\sqrt2)}{2Kc\,a}.
$$
固定平均光行时预算则只容许 $O(1/a)$ 周，累计时差随 $a$ 趋零。这两种极限来自相同的旋子三角形。前者以对数弧钟支付每圈，后者以出发地的静止钟计量光脉冲实际返回所需的时间。

<a id="ou-c7-hopf-optical-fiber-return"></a>

**沿霍普夫底球面绕一圈回到起点后，旋子也回到了初态吗？** §38.18 把旋子投到球面方向。这次把上例的三角形画在霍普夫底球面。写 $z=(z_1,z_2)\in S^3\subset\mathbb C^2$，取投影 $\pi(z)=(2\Re(\bar z_1z_2),2\Im(\bar z_1z_2),|z_1|^2-|z_2|^2)$，纤维作用为 $z\mapsto e^{i\chi}z$。定义一形式 $\eta=\Im(\bar z_1dz_1+\bar z_2dz_2)$。在北极邻域写 $z=e^{i\chi}(\cos(\theta/2),e^{i\varphi}\sin(\theta/2))$，便有

$$
\eta=d\chi+\tfrac12(1-\cos\theta)d\varphi,\qquad
d\eta=\tfrac12\pi^*\omega ,
$$

其中 $\omega$ 是单位球面上向外定向的面积形式。球面总面积为 $4\pi$。若 $\xi\ne0$，全局光滑的一形式 $\beta$ 无法在整个底球面满足 $d\beta=\xi R^2\omega$，因为闭曲面上恰当二形式的积分为零。旋子三球面上则有全局光滑的 $2\xi R^2\eta$。

`MODEL` 在旋子空间为导引光另选空间度量 $h=R^2\pi^*g_{S^2}+L^2\eta^2$ 和偏移形式 $\beta=2\xi R^2\eta$，其中 $g_{S^2}$ 为单位底球度量，$L>2c|\xi|R^2$。探针的时空度量为 $-c^2(dt-\beta)^2+h$。沿正向三角圈 $B,A,C,B$ 作水平提升，即要求 $\eta=0$。由上式积分及斯托克斯公式，终态比初态多一个相位 $-E/2$（模 $2\pi$），其中 $E$ 为上例的球面角超。补一段沿纤维单调走过 $\Phi_m=E/2+2\pi m$ 的路线，就回到同一个带符号旋子，$m\in\mathbb Z$。在同一起点同时发出两束光，沿这条完整导路相向传播。出发钟只登记两束光分别完成指定路线后的到达时刻，包括预定的全部纤维圈数。即使光束提前经过接收器，也让它继续走完。所测正向减反向的时差及两者平均时长为

$$
\Delta\tau_m=4\xi R^2\Phi_m,\qquad
\bar T_m=\frac{R(2a+d)+L|\Phi_m|}{c}.
$$

纤维绕数 $m$ 每增加一，投影导路相同，正向减反向的完成时差变化量为 $8\pi\xi R^2$。平均时长公式采用了指定的水平段和纤维段。

`ARGUED` 由[冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，$\zeta$ 的每个非平凡零点的实部都是 $1/2$。用其中一对零点的纵坐标 $\pm\gamma$（$\gamma>0$）标记同一时差。设增益 $g$ 把时差换算为谱变量。正高度的复相位 $e^{ig\gamma\Delta\tau_m}$ 对所有绕数相同，当且仅当 $4g\gamma\xi R^2\in\mathbb Z$。例如 $\xi\ne0$ 时取 $g=(4\gamma|\xi|R^2)^{-1}$，相位为 $e^{i\,\operatorname{sgn}(\xi)E/2}$。对正、负纵坐标对应的复相位取等权平均，得到 $\cos(E/2)$。取 $\tan(a/2)=1/2$，同一仪表对每个 $m$ 都读到 $4/\sqrt{17}$，而出发钟仍能分辨绕数。这个数值依赖探针的耦合和增益标定。

<a id="ou-c7-hopf-optimal-return-cut"></a>

**每一圈都让旋子归位，和只在最后一圈归位，会得到同一个时差吗？** 保留上例的三角形和光探针，允许导路沿底边前进时同时沿纤维运动。记一圈在底球面的实际长度为 $\ell=R(2a+d)$，绕 $n\ge1$ 圈后才要求回到初态。在可延拓到整个三角盘的北极截面中，任一闭合提升都有 $\oint\eta=\Phi_{n,m}=nE/2+2\pi m$。这个整数记录相对于截面的纤维绕数，全程的投影路线已经固定。

`ARGUED` 记 $v$ 为沿给定底路线前进的速率（按半径 $R$ 计长），$w=\eta(\dot z)$。旋子导路的长度等于 $\int\sqrt{v^2+L^2w^2}\,du$。对平面向量 $(v,Lw)$ 的积分用三角不等式，得到固定 $m$ 时两束反向光的最短平均返回时间以及相应的返回时差
$$
\bar T^{\min}_{n,m}=\frac{\sqrt{(n\ell)^2+L^2\Phi_{n,m}^2}}{c},\qquad
\Delta\tau_{n,m}=4\xi R^2\Phi_{n,m}.
$$
取 $w=\Phi_{n,m}v/(n\ell)$ 即取到等号。具体做法是先作水平提升，再按累计底弧长成比例地补偿纤维相位，终点恰好闭合。

若绕数也可选，最早平均返回的导路取 $|\Phi_{n,m}|=\operatorname{dist}(nE/2,2\pi\mathbb Z)\le\pi$。落在两个绕数的正中间时，两者平均返回时间相同，时差符号相反。逐圈要求归位则每一圈最快的提升都取 $m=0$。取 $\tan(a/2)=1/2$，每圈的 $\alpha=E/2=\arctan(1/4)$。在第十三圈，$13\alpha$ 已超过 $\pi$。逐圈归位积得 $4\xi R^2(13\alpha)$，只在最后归位并选最快导路则读到 $4\xi R^2(13\alpha-2\pi)$。两份实验记录的是同样十三圈底路线和相同的最终旋子，闭合要求改变了导路及返回时差。

对同一角度，严格水平行走任意有限正圈都不能恰好归位。若 $\alpha/\pi$ 为有理数，$e^{2i\alpha}=(15+8i)/17$ 将为单位根，故其与共轭的和 $30/17$ 应是有理代数整数，从而应为整数，矛盾。由无理旋转的稠密性，水平方向的纤维相位仍可任意接近起始值。最后回到上例的极小弧族。固定原生预算 $C_0$ 并取 $n=\lfloor C_0/[4T(a)]\rfloor$ 时，$nE/2\to C_0/(8K)$。若极限不在 $(2\mathbb Z+1)\pi$，只在末端归位所得的最短导路，将此极限按 $2\pi$ 取到 $(-\pi,\pi)$ 后再乘 $4\xi R^2$，即给出返回时差的极限。 恰在正的边界预算时也能确定符号。令 $t=\tan^2(a/2)$，则 $T(a)=2K\operatorname{artanh}t$，$E/2=\arctan t$。由 $0<\arctan t<\operatorname{artanh}t$ 可知 $nE/2<C_0/(8K)$。从下方趋近奇数倍 $\pi$ 时，最快导路的剩余相位趋于 $+\pi$。

<a id="ou-c7-hopf-winding-heat-sum"></a>

**同一切口允许多条返回路线时，相加后还看得见每条路的时差吗？** 在上述霍普夫底圈上记 $\delta=nE/2$。闭合提升的纤维积分取值 $\phi_m=\delta+2\pi m$。沿用[旋子光探针](#ou-c7-hopf-optical-fiber-return)的 $\beta=2\xi R^2\eta$、$L>2c|\xi|R^2$，出发钟读到的时差为 $4\xi R^2\phi_m$。每次先抽一个绕数，再沿该类的最短平均时长导路发光。`MODEL` 取 $u>0$，按 $\exp(-\phi_m^2/(4u))$ 归一化抽样。这是用方差 $2u$ 的实高斯变量按模 $2\pi$ 值 $\delta$ 作条件化所得的权重，也可由圆周热核取得。路径的选择规则在这里是可调的实验制备。

用单个正零点高度 $\gamma$ 和增益 $g$ 读时差，令 $b=4g\gamma\xi R^2$。从两个相差四分之一周期的参考相位读出实、虚部，平均复相位为
$$
F(b)=\frac{\sum_m e^{-\phi_m^2/(4u)} e^{ib\phi_m}}{\sum_m e^{-\phi_m^2/(4u)}}
=\frac{\sum_{k\in\mathbb Z}e^{-u(k-b)^2}e^{ik\delta}}
        {\sum_{k\in\mathbb Z}e^{-uk^2}e^{ik\delta}} .
$$
`ARGUED` 第二式来自移位高斯的泊松求和。逐个绕数的权重严格为正，故 $|F(b)|=1$ 恰在 $b\in\mathbb Z$ 时成立，此时 $F(b)=e^{ib\delta}$。当 $\delta=\pi$、$b=1/2$ 时，每条导路的相位都是 $+i$ 或 $-i$。取负号把所有 $\phi_m$ 两两配对，伙伴权重相等，故任意 $u>0$ 都给 $F=0$。单测等权正负零点的余弦时，单条导路也已读零；保留有符号高度的正弦读数才能区分这两种实验。

这个切口角可以精确制备。取任何整数 $n\ge5$ 并令 $a=2\arctan\sqrt{\tan(\pi/n)}$。于是 $nE/2=\pi$，随着 $n$ 增大，$a\sim2\sqrt{\pi/n}$。因 $0<E/2<\pi/4$，五圈是达到这项切口角的最少圈数。按每圈指定的三个底弧段计时，$4nT(a)\to8\pi K$，这是底圈的原生预算。每一类实际导路的光学平均时长为 $\sqrt{(n\ell)^2+L^2\phi_m^2}/c$。固定 $u$ 时 $\mathbb E\phi_m^2$ 有限且不随 $n$ 变，由 $\sqrt{x^2+y^2}\le x+y^2/(2x)$，制备的平均时长渐近于 $n\ell/c\sim2R(2+\sqrt2)\sqrt{\pi n}/c$。这里按正权重抽取导路、再平均相位。费曼实时路径积分给各条历史赋予含作用量的振幅；要把这项制备变成量子传播实验，还须指定这些振幅及其相干合束方式。[费曼的路径振幅](https://doi.org/10.1103/RevModPhys.20.367)

<a id="ou-c7-compact-rational-path-integral"></a>

**等预算的圆弧何时给出一个路径积分？** `MODEL` 在[有理钟预算实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget)中，先选两条允许路径，取 $\nu=0,1/2$，以同一主节拍抵达终点，并采用有理钟读数 $q_0=1,\ q_1=3/5$。令它们等振幅入射，给第 $j$ 条路径的作用相位规定为 $\theta q_j$，最后相干合束。亮端口概率为
$$
P_+(\theta)=\tfrac12[1+\cos(2\theta/5)].
$$
在 $\theta=0$ 时亮端口必响，在 $\theta=5\pi/2$ 时它完全变暗。这两次实验使用相同路径、节拍和有理分配。选定的作用相位和合束读出决定了可测差异。连续路径模型还须给出采用何种路径权重或极限构造。[费曼的路径振幅](https://doi.org/10.1103/RevModPhys.20.367)

`ARGUED` 可以在周长 $2\pi$ 的紧致圆上直接看到短时问题。取生成元为 $\partial_x^2$ 的热方程，其热核满足
$$
K_t(0,0)=\frac1{2\pi}\sum_{n\in\mathbb Z}e^{-tn^2}
=\frac1{\sqrt{4\pi t}}\sum_{k\in\mathbb Z}e^{-\pi^2 k^2/t}
\sim (4\pi t)^{-1/2}\quad(t\downarrow0).
$$
第一式按圆周傅里叶模态展开，第二式为泊松求和。每个 $t>0$ 上都可在中途插入积分 $\int K_t(x,z)K_t(z,y)\,dz=K_{2t}(x,y)$，遍历整圈的中点。只记录某一个中点对应另一项实验。紧致性限制位置范围，整数频率 $n$ 仍可任意大。在这个自由模型中，实时间 $s$ 的核可由 $K_{\varepsilon+is}$ 在 $\varepsilon\downarrow0$ 时按分布取极限。例如在 $s=2\pi$，所有傅里叶乘子均为一，得到圆上的周期狄拉克核。[圆周绕数与热核准备](#ou-c7-hopf-winding-heat-sum)
