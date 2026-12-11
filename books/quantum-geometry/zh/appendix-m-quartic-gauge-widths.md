# 四次源的规范宽度与位置歧义

[典范乘积的热读出与规范校准](appendix-m-canonical-heat-calibration.md#sec-appm-two-spatial-position-obstruction)先给出了精确零规范的五次源构造。这里整体展开相邻的四次源比较：两个完整读数的歧义如何随小规范的半宽变化，精确共享规范能否消除歧义？增加一个固定中点探针则给出尖锐的次数边界：三个对称空间读数把所有四次碰撞限制在显式有限半径内，并在原始短时间窗内排除每个中心的碰撞；五次实根源却在每个充分大的共同中心恢复精确歧义，同时保留每项原始预算。以下均为完整手工推导，无新增 Lean 验证；真实 $\Xi$ 的单重性仍开放。

固定互异实数 $x_1,x_2$ 与正 $y,t,C_0$ 后再选源。沿用有限高斯热算子 $T_t$，并记

$$
\begin{aligned}
\mu&=(x_1+x_2)/2,&d&=|x_2-x_1|/2>0,\\
h&=2(y^2-d^2),&k&=(d^2+y^2)^2,\\
S&=\sqrt{h^2+12k},&\sigma&=(S-h)/6,&\rho&=(S+h)/2.
\end{aligned}
$$

因 $S>|h|$，$\rho,\sigma>0$，且 $\rho-3\sigma=h$、$\rho\sigma=k$。局部探针多项式为 $B_*(u)=u^4+hu^2+k=[(u-d)^2+y^2][(u+d)^2+y^2]$。取 $P(u)=u^3+Bu+C$、$Q(u)=u^2+Du+E$，在基点 $(B,C,D,E)=(-\rho-6t,0,0,-\sigma-2t)$，热像为 $u^3-\rho u$、$u^2-\sigma$，其 Wronskian 恰为 $B_*$。两者在 $\pm d+iy$ 均非零，因为 $u\ne0$ 且 $\operatorname{Im}(u^2-\rho)=\operatorname{Im}(u^2-\sigma)=\pm2dy\ne0$。下述余式映射均取热 Wronskian 模 $B_*$ 的升幂四个系数。正宽度与 $\beta>2$ 的构造容许任意固定正 $t$；端点分类另保留原始短时窗。

## 实根源的精确构造 {#sec-appm-quartic-gauge-constructions}

**任何正宽度规范区间都容许四次歧义。** 固定互异 $x_1,x_2$ 与正 $y,t,C_0,\alpha$，令 $\varepsilon=1/R$、$V=1+\varepsilon u$，去掉平衡根后改取

$$
\begin{aligned}
F_s(z)&=zP(z-R),&F_m(z)&=z^2Q(z-R),\\
G_s(u)&=VP(u)=\varepsilon F_s(R+u),&G_m(u)&=V^2Q(u)=\varepsilon^2F_m(R+u).
\end{aligned}
$$

在 $\varepsilon=0$，这些因子对每个邻近系数组仍等于 $P,Q$，故其余式映射恰有[校准页局部构造](appendix-m-canonical-heat-calibration.md#sec-appm-two-spatial-position-obstruction)中已算出的 $W_0,J$。隐函数定理求解这张新的四次映射，不沿用五次分支的正参数系数。同一严格符号区间与次数计数在固定 $[-A,A]$ 内给出三根、两根局部单实根；$R>2A$ 时物理非零根全正且大于 $R/2$。下方共同预算与热传递证明便给出相反原点标签、同属 $(-\alpha,\alpha)$ 的两个规范，以及每个充分大中心的完整读数相等。这种所有非零根为正的比较仍与下一分支不同。

**倒数中心常数二及其几何端点（完整手工推导）。** 允许一个负根即可把共同规范半宽收紧：先固定任意互异 $x_1,x_2$、正 $y,t,C_0$ 及任意 $\beta>2$，则每个充分大的中心 $R$ 都有同为四次的单重／二重原点源，满足 $|a_s|,|a_m|<\beta/R$，并保留全部原始物理预算。在 $\beta=2$，当且仅当 $d^2\le y^2+2t$ 时每个充分大中心也有严格界碰撞；若 $d^2>y^2+2t$，连闭界 $|a_i|\le2/R$ 都排除充分大中心的碰撞。下面的精确分支与共同消元式将证明这一分类，包括临界等号。

令 $\varepsilon=1/R$，取四个实变量 $(b,a_{\rm loc},D,E)$，其中 $a_{\rm loc}$ 不是典范规范，定义

$$
\begin{aligned}
Q(u)&=u^2+Du+E,&H(u)&=bu+a_{\rm loc},&P(u)&=Q(u)+\varepsilon H(u),\\
G_s(u)&=(1+\varepsilon u)(1+\varepsilon u/2)P(u),&
G_m(u)&=(1+\varepsilon u)^2Q(u),\\
F_s(z)&=z(z+R)P(z-R),&F_m(z)&=z^2Q(z-R),\\
G_s(u)&=(\varepsilon^2/2)F_s(R+u),&G_m(u)&=\varepsilon^2F_m(R+u).
\end{aligned}
$$

末行是精确常数归一化与共同平移，不改变热时间。令 $W=\operatorname{Wr}(T_tG_s,T_tG_m)$。在 $\varepsilon=0$，任意系数元组均有 $G_s=G_m=Q$，所以 $W$ 的每个系数作为多项式都含因子 $\varepsilon$。商 $\widetilde W=W/\varepsilon$ 因而有多项式延拓。令新映射 $\Phi$ 为 $\widetilde W$ 模 $B_*$ 的四个升幂余式系数；必须先除去 $\varepsilon$，否则零参数处的系数导数全为零。

写 $v=E+2t$、$q=T_tQ=u^2+Du+v$、$\kappa=-1/2$。有限热公式给出 $T_t(uQ)=uq+2tq'$，而 $G_s-G_m$ 的一阶项为 $H+\kappa uQ$，故 $\widetilde W(0)=\kappa q^2+2\kappa t\operatorname{Wr}(q',q)+\operatorname{Wr}(H,q)$。

在基点 $(b,a_{\rm loc},D,E)=((\rho-\sigma+4t)/2,0,0,-\sigma-2t)$，有 $q=u^2-\sigma$、$\widetilde W(0)=\kappa B_*$、$\Phi=0$；按此变量次序对已列出的 $\widetilde W(0)$ 多项式表达式求导，完整余式导数满足 $\det J=-(\rho+3\sigma)\ne0$。实解析隐函数定理给出趋向基点的精确解析系数，令 $\Phi$ 恒为零；故每个充分小的 $\varepsilon>0$ 均有 $B_*\mid W$。这里使用真实解析分支，不把有限 Taylor 截断当作碰撞。

两个初始局部二次式均趋于 $u^2-(\sigma+2t)$，其两根互异且为实数。复用严格异号区间与次数计数，在固定 $[-A,A]$ 内得到两两不同的单实根。对 $R>2A$，$F_s$ 的根为 $0,-R,R+p_1,R+p_2$，$F_m$ 的根为二重原点及 $R+q_1,R+q_2$；局部平移根全为正，重数上限恰为二。两种分支可用同一预算核验。

**共同的因子、预算与热传递。** 平移后的局部根超过 $R/2$，新分支另有根 $-R$。分别用 $(D_s,L_s)=(12,6)$ 与 $(9,5)$ 表示正根分支和含负根分支，则

$$
\begin{aligned}
\sum_{F_s,\ r\ne0}r^{-2}&<D_s/R^2,&\sum_{F_m,\ r\ne0}r^{-2}&<8/R^2,\\
\sum_{F_s,\ r\ne0}|1/r|&<L_s/R,&\sum_{F_m,\ r\ne0}|1/r|&<4/R,\\
F_i(z)&=C_i z^{m_i}e^{a_i z}\prod_{r\ne0}(1-z/r)e^{z/r},&a_i&=-\sum_{r\ne0}1/r,\quad b_i=0.
\end{aligned}
$$

末行是同一多项式的有限因子分解，没有在加热前引入额外指数。取 $D_s/R^2\le\min(C_0,1/(4y^2))$，两源的逆平方预算和单重类的归一化尾界均成立。实际初始对数导数 $F_i'/F_i=m_i/z+\sum1/(z-r)$ 及 $|iy-r|\ge|r|$ 给出原始读出界 $1+L_sy/R$、$2+4y/R$；再取 $R\ge L_s/(C_0y)$，二者均小于 $K=2+C_0y^2$。剥去规范后的 $f_i=e^{-a_i z}F_i$ 另由 $1/(iy-r)+1/r=iy/[r(iy-r)]$ 满足 $|-yf_i'(iy)/f_i(iy)|\le m_i+C_0y^2\le K$。因此任意原始短时窗中的正 $t$ 都可在选源前固定。

正根分支有 $-\alpha<a_i<0$，只需再取 $R\ge6/\alpha$；校准页中精确的 $S_P,S_Q$ 逆根和公式给出 $(Ra_s,Ra_m)\to(-3,-2)$。新分支每个有界局部根 $r$ 满足 $R/(R+r)\to1$，负根 $-R$ 贡献 $-1$，故 $(Ra_s,Ra_m)\to(-1,-2)$。这证明对每个预定 $\beta>2$，所有充分大 $R$ 均满足两个严格界 $|a_i|<\beta/R$；这些规范一般不同，均非精确零规范。

两种分支在零参数处的局部热分母都已证非零；新分支为 $u^2-\sigma$，在 $\pm d+iy$ 的虚部为 $\pm2dy\ne0$。连续性保留全部分母。各自的精确整除关系及常数归一化，由已证热平移律给出共同 $X=R-\mu>0$ 下两个实际完整读数分别相等，原始仿射距离与弦距均为零。解析分支、实根区间、预算及分母只要求有限个充分大 $R$ 条件，可以在固定的采样组、高度、时间和预算下同时满足，且每个更大中心都成立；不声称一般数据的显式认证起点。

## 三个对称探针排除远端碰撞 {#sec-appm-quartic-three-spatial-probes}

前述两个端点容许任意远处的碰撞。现在把同高的中点加入采样组：先固定实数 $\mu$ 及正 $d,y,t$，三个偏移为 $\mu-d,\mu,\mu+d$，共同位置误差仍为 $X$，实际中心为 $R=X+\mu$。对于任意不成比例、次数至多四且均在原点为零的非零实多项式 $F_1,F_2$，若三个实际热分母各自非零，并且

$$
\frac{(T_tF_1)'(R+jd+iy)}{T_tF_1(R+jd+iy)}
=\frac{(T_tF_2)'(R+jd+iy)}{T_tF_2(R+jd+iy)},\qquad j=-1,0,1.
$$

则必有严格界 $|R|<\sqrt{d^2+y^2+6t}$。若另有 $0<t\le y^2/24$，则任何实中心都不存在这种碰撞；在每个固定实际中心，三个有效读数唯一确定源，至多相差非零常数倍。全正时间的半径结论与短时间的全中心结论均适用于单重／二重原点源。下面给出完整手工证明；不要求实根性、尾界或规范界。

**六个零点确定候选多项式平面。** 在局部坐标 $u=z-R$，令 $P(u)=(T_tF_1)(R+u)$、$Q(u)=(T_tF_2)(R+u)$。本节记

$$
\begin{aligned}
D&=d^2,&Y&=y^2,&L&=D+Y,\\
A&=3Y-2D,&B&=D^2+3Y^2,&C&=Y(D+Y)^2,\\
H(u)&=(u^2+Y)[(u-d)^2+Y][(u+d)^2+Y]\\
&=u^6+Au^4+Bu^2+C.
\end{aligned}
$$

非零分母使 $W=P'Q-PQ'$ 在三个上半平面探针处为零，实系数又给出三个共轭零点。因 $d,y>0$，六点互异，故 $H\mid W$。次数至多四的两式满足 $\deg W\le6$：若均为四次，七次项相消。另有 $W\ne0$，因为若约去 $P,Q$ 的最大公因子，互素的余式 $p,q$ 满足 $p'q-pq'=0$，于是 $p\mid p'$、$q\mid q'$，特征零下两者只能为常数。有限热可逆，这将使 $F_1,F_2$ 成比例。因此 $W$ 恰为 $H$ 的非零常数倍。

平面 $\operatorname{span}(P,Q)$ 中至少有一个四次式。消去另一独立式的四次项，所得式必须为三次，否则其与四次式的 Wronskian 次数至多五。把这个唯一的三次方向首一化，再从首一四次式中减去其三次系数倍的三次式，便得到唯一基

$$
U=u^3+au^2+bu+c,\qquad V=u^4+eu^2+fu+g,\qquad
\operatorname{Wr}(U,V)=-H.
$$

新 Wronskian 的首项系数为 $-1$，五次系数为 $-2a$，故 $a=0$。直接展开余下系数得

$$
\begin{aligned}
\operatorname{Wr}(U,V)&=-u^6+(e-3b)u^4+(2f-4c)u^3\\
&\quad +(3g-be)u^2-2ce\,u+bg-cf,\\
e&=3b-A,&f&=2c,&g&=(be-B)/3,\\
ce&=0,&bg-2c^2&=-C.
\end{aligned}
$$

按 $c=0$ 或 $c\ne0$ 分支，不除以可能为零的参数，穷尽两个实族：

$$
\begin{aligned}
\mathrm{I}:\quad &c=0,\quad e=3b-A,\quad f=0,\quad g=(be-B)/3,\\
&\Phi(b):=3b^3-Ab^2-Bb+3C=0;\\
\mathrm{II}:\quad &e=0,\quad b=A/3,\quad f=2c,\quad g=-B/3,\\
&c^2=(9C-AB)/18=D(D^2+3DY+12Y^2)/9>0.
\end{aligned}
$$

第一族至多三个实 $b$，第二族恰有两个实 $c$，故候选平面至多五个。代回系数式也验证每个实参数解确有 Wronskian $-H$；这只验证平面，不保证它满足共同初始零点或有效分母。

**共同初始零点给出十三次必要条件。** 对次数至多四的多项式，有限热为 $T_tF=F+tF''+t^2F^{(4)}/2$，逐项相乘可得 $T_{-t}T_t=1$，且它与平移交换。因此 $T_{-t}U,T_{-t}V$ 是初始源平面的基，均在 $u=-R$ 为零。精确公式为

$$
\begin{aligned}
U_0(u)&=u^3+(b-6t)u+c,\\
V_0(u)&=u^4+(e-12t)u^2+2cu+g-2te+12t^2,\\
U_0(-R)=0&\quad\Longrightarrow\quad R(R^2+b-6t)=c.
\end{aligned}
$$

第一族必有 $R=0$ 或 $b=6t-R^2$；第二族把末式平方即可。每个实际碰撞中心因而满足同一个与源、规范无关的必要条件

$$
\begin{aligned}
\Psi(R)&=R^2(3R^2+A-18t)^2-D(D^2+3DY+12Y^2),\\
\mathcal E(R)&=R\,\Phi(6t-R^2)\Psi(R)=0.
\end{aligned}
$$

$\mathcal E$ 是首项系数 $-27$ 的十三次奇多项式，故至多有十三个互异实根，其中至多六个为正。这里给出的是必要集合的上界：平方、未用的 $V_0(-R)=0$、原点重数及分母条件都可能引入伪候选，不把这些根声称为碰撞。

**显式半径包含所有必要中心。** 第一族的每个实根满足 $b>-L$，因为对任意 $v\ge0$，

$$
\Phi(-L-v)=-4DYL-(4D^2+20DY+12Y^2)v-(7D+12Y)v^2-3v^3<0.
$$

于是 $R=0$ 自然在半径内；$R\ne0$ 时，$R^2=6t-b<L+6t$。对第二族，令 $r_0=\sqrt{L+6t}>0$、$p=A/3-6t$。利用其精确 $c^2$ 值，得

$$
\begin{aligned}
r_0^2+p&=D/3+2Y>0,\\
[r_0(r_0^2+p)]^2-c^2
&=\{10D^2Y+36DY^2+36Y^3+6t(D+6Y)^2\}/9>0.
\end{aligned}
$$

若 $|R|\ge r_0$，则 $R^2+p\ge r_0^2+p>0$，从而 $|R(R^2+p)|\ge r_0(r_0^2+p)>|c|$，与共同零点方程矛盾。同样的比较排除 $\Psi$ 在半径外的每个实根。两族合起来证明严格半径界，包含等号处的排除，未用任何渐近近似。

**短时间内，每个中心都被排除。** 若另有 $0<t\le Y/24$，则上述不成比例源在任何实中心都不可能碰撞。关键是同时使用两个逆热后的共同零点方程。把 $c=R(R^2+b-6t)$ 及 $e=3b-A$、$g=(be-B)/3$ 代入第二式，得到

$$
\begin{aligned}
0=V_0(-R)&=-x^2+(b-A)x+\{b(3b-A)-B\}/3\\
&\quad-2t(3b-A)+12t^2,\qquad x=R^2.
\end{aligned}
$$

先处理 $R=0$。第二族由第一共同零点方程给出 $c=0$，与 $c^2>0$ 矛盾。第一族要求 $g=2te-12t^2$、$bg=-C<0$。若 $b<0$，则 $g>0$，从而 $e>6t>0$；但 $g=(be-B)/3<0$，矛盾。$b=0$ 也不可能。因此 $b>0$、$g<0$、$e<6t$。令 $Z=A+6t\le3Y+6t$，则

$$
\begin{aligned}
0<b<Z/3,\quad Z>0,\quad C&=2tb(Z-3b),\\
b(Z-3b)&=Z^2/12-3(b-Z/6)^2\le Z^2/12,\\
Y^3\le C\le tZ^2/6&\le t(3Y+6t)^2/6\le(169/2304)Y^3<Y^3.
\end{aligned}
$$

故 $R=0$ 不可能。现在令 $R\ne0$，即 $x=R^2>0$。第一族给出 $b=6t-x$，第二族给出 $b=A/3$；任一代入第二共同零点方程都要求

$$
q(x)=3x^2+2Ax+B-36t^2=0.
$$

若 $0<D\le Y$，则 $2A=6Y-4D\ge2Y>0$，而 $B-36t^2\ge D^2+(47/16)Y^2>0$，故 $q(x)>0$，矛盾。只剩 $D\ge Y$。第一族还要求 $\Phi(b)=0$，第二族还要求第一共同零点方程的平方；分别记为

$$
\begin{aligned}
p_1(x)&=\Phi(6t-x)=0,\\
p_2(x)&=9x(x+A/3-6t)^2-D(D^2+3DY+12Y^2)=0.
\end{aligned}
$$

以下消元不除以可能为零的系数。直接多项式展开给出

$$
\begin{aligned}
L_1&=D^2-12DY-72Dt+108Yt+540t^2,\\
M_1&=D^3+3D^2Y-36D^2t+12DY^2+72Dt^2\\
&\quad-108Y^2t-108Yt^2+1944t^3,\\
L_2&=D^2-12DY-72Dt+108Yt+432t^2,\\
M_2&=D^3+3D^2Y-36D^2t+12DY^2-108Y^2t+1296t^3,\\
p_1&=-[x+(2D-3Y-54t)/3]q+(2/3)(M_1-L_1x),\\
p_2&=3(x-12t)q+(L_2x-M_2).
\end{aligned}
$$

因此相应族必有 $L_ix=M_i$。对任意 $L,M,x$，有恒等式

$$
\begin{aligned}
N(L,M)&:=3M^2+2AML+(B-36t^2)L^2\\
&=L^2q(x)+(M-Lx)\{3(M+Lx)+2AL\}.
\end{aligned}
$$

碰撞于是要求 $N(L_i,M_i)=0$，即使 $L_i=0$ 也成立。直接展开又给出 $N(L_1,M_1)=36P_1$、$N(L_2,M_2)=36P_2$，其中

$$
\begin{aligned}
P_1={}&D^5(Y+2t)+D^4(8Y^2-18Yt-63t^2)\\
&+D^2Y^2\{(16Y-48t)D-288Yt-828t^2\}\\
&+D^3(144Yt^2+396t^3)+1836D^2t^4\\
&+1296Dt^2(Y^3-5Yt^2-12t^3)\\
&+5184DY^2t^3+3888Y^2t^4+23328Yt^5+23328t^6;\\
P_2={}&D^5(Y+2t)+D^4(8Y^2-18Yt-61t^2)\\
&+D^2Y^2\{(16Y-48t)D-288Yt-540t^2\}\\
&+D^3(96Yt^2+216t^3)+648D^2Yt^3+1728D^2t^4\\
&+1296DYt^2(Y^2-4t^2)+2592DY^2t^3\\
&+3888t^4(Y^2-12t^2).
\end{aligned}
$$

在 $D\ge Y>0$、$0<t\le Y/24$ 下，逐项可得

$$
\begin{aligned}
8Y^2-18Yt-63t^2&\ge(457/64)Y^2,\\
(16Y-48t)D-288Yt-828t^2&\ge(9/16)Y^2,\\
Y^3-5Yt^2-12t^3&\ge(1141/1152)Y^3;\\
8Y^2-18Yt-61t^2&\ge(4115/576)Y^2,\\
(16Y-48t)D-288Yt-540t^2&\ge(17/16)Y^2,\\
Y^2-4t^2&\ge(143/144)Y^2,\\
Y^2-12t^2&\ge(47/48)Y^2.
\end{aligned}
$$

含 $D$ 的两个括号先用 $16Y-48t\ge14Y>0$ 及 $D\ge Y$，再用 $t\le Y/24$。其余各界直接代入时间上界。每个其余项均非负，且首项 $D^5(Y+2t)>0$，故 $P_1,P_2>0$，均与必要消元式矛盾。这穷尽全部实中心、两个平面族及奇异系数情形；时间与几何的等号端点也已包含。十三次必要多项式仍有 $R=0$ 等实根，但在此时间窗内没有一个实现碰撞，不是声称其无实根。

**为何保留时间限制？** 全正时间的全中心排除为假。取 $D=100$、$Y=1$、$R=c=0$。下列三次式在 $b=3,4$ 的值分别为 $2448,-6065$，故可选实根 $3<b<4$，并定义

$$
\begin{aligned}
\Phi(b)&=3b^3+197b^2-10003b+30603=0,\qquad 3<b<4,\\
e&=3b+197>206,\quad g=-10201/b<0,\\
t&=(e+\sqrt{e^2-12g})/12>e/6>34,\\
F_1(z)&=z^3+(b-6t)z,\qquad F_2(z)=z^4+(e-12t)z^2.
\end{aligned}
$$

两源实根、非零根单重，原点分别单重与二重。由 $12t^2-2et+g=0$，热像恰为 $U=z^3+bz$、$V=z^4+ez^2+g$，且 $\operatorname{Wr}(U,V)=-H$。在 $i$ 处，分母分别为 $i(b-1)\ne0$、$1-e+g<0$；在 $z=\pm10+i$ 处，$z\ne0$、$\operatorname{Im}(z^2+b)=\pm20\ne0$，且 $\operatorname{Im}V(z)=\pm20[198+e]\ne0$。三个完整读数因而逐对精确相等。这只是长时间边界例，不满足原始短时间预算；也不声称常数 $24$ 尖锐。

**原始预算与读出边界。** 原始多项式的规范仍恰为有限分解中的 $a_i=-\sum_{r\ne0}1/r$、$b_i=0$，不是加热前另乘自由指数。上述半径排除容许任意两边规范，包括共享、指定、精确零以及依赖 $R$ 的规范，也容许任意正物理时间。因此限制到原始 $0<t\le y^2/(8192K^2)$、$K=2+C_0y^2$、单重／二重原点、重数上限二、非零单实根、两边逆平方尾界 $C_0$、归一化单重尾界 $1/4$ 及原始／剥离读出界 $K$，只会缩小候选类。因 $K\ge2$，原始时间界满足 $t\le y^2/32768<y^2/24$，故无需放宽其中任何预算，便在每个实中心 $X+\mu$ 排除三个完整复读数全相等；三个位置在选源之前已固定。两个端点仍可在同一中心碰撞，加入其固定中点便在原始条件下排除所有此类精确碰撞。

在每个固定的实际中心，短时间窗内的三个有效读数唯一确定已知原点为零的四次以下多项式，至多相差非零常数倍；任意正时间时则保留半径外的结论。这比较的是同一个 $R$，不恢复未知的 $X$，也不比较各自使用不同位置误差的源。共同乘以 $-y$ 不改变结论；这不是 Pick 对角测试，也不保证取得非零分母。下面给出五次源的精确反向比较。

**五次源恢复三个读数的精确歧义（完整手工推导）。** 固定实数 $\mu$ 及正 $d,y,t,C_0$，再选源。存在 $R_0$，使每个实数 $R>R_0$ 都有首一五次实根多项式 $F_s,F_m$，原点分别单重与二重，其余根均正且单重，并在三个 $R+jd+iy$、$j=-1,0,1$ 处有非零实际热分母及相同的完整复对数导数。两边逆平方尾和不超过 $C_0$，单重源归一化尾和不超过 $1/4$，原始与剥离初始读数满足同一个 $K=2+C_0y^2$ 界。实际典范规范满足 $b_i=0$、$(Ra_s,Ra_m)\to(-4,-3)$，故还可满足任意预先固定的正绝对规范界。共同位置误差仍为 $X=R-\mu>0$；不调整三个探针。构造对每个固定正 $t$ 成立，特别可原样保留上述原始短时间窗。

沿用本节的 $D,Y,A,B,C,H$。设

$$
\begin{aligned}
\phi(s)&=3s^3+As^2-Bs-3C,\\
\phi(D)&=-3Y^2(3D+Y)<0,&\phi(D+Y)&=4DY(D+Y)>0.
\end{aligned}
$$

介值定理给出 $D<s<D+Y$ 且 $\phi(s)=0$。令 $r=3s+A>D+3Y>0$、$g=C/s>0$，则 $sr-3g=B$。取局部热像

$$
\begin{aligned}
P(u)&=u^4-ru^2+g,&Q(u)&=u^3-su,\\
\operatorname{Wr}(P,Q)&=u^6+(r-3s)u^4+(sr-3g)u^2+sg=H(u).
\end{aligned}
$$

记 $L(v)=v^2-rv+g$。由 $g=(sr-B)/3$ 得

$$
L(s)=-\{(s-D)(3s-D)+6Ys+3Y^2\}/3<0.
$$

因 $L(0)=g>0$ 且 $L(v)\to+\infty$，其两个根正且互异，分别位于 $(0,s)$ 与 $(s,\infty)$。因此 $P$ 的四个单实根与 $Q$ 的三个单实根严格交错，且两个热像在所有非实探针处均非零。逆热给出局部初始源

$$
\begin{aligned}
p_0&=T_{-t}P=u^4-(r+12t)u^2+g+2tr+12t^2,\\
q_0&=T_{-t}Q=u^3-(s+6t)u.
\end{aligned}
$$

$p_0$ 的平方变量二次式常数项为正，在 $v=s+6t$ 的值恰为 $L(s)-4rt-24t^2<0$，故也有分居 $s+6t$ 两侧的两个正单根。因此 $p_0,q_0$ 分别有四个、三个单实根，对任意正 $t$ 都成立。

**六个余式方程给出精确分支。** 取实参数 $\boldsymbol\theta=(a,b,c,e,f,g)$，定义

$$
\begin{aligned}
P_{\boldsymbol\theta}&=u^4+eu^2+fu+g,&Q_{\boldsymbol\theta}&=u^3+au^2+bu+c,\\
p_{\boldsymbol\theta}&=T_{-t}P_{\boldsymbol\theta},&q_{\boldsymbol\theta}&=T_{-t}Q_{\boldsymbol\theta},\\
\boldsymbol\theta_0&=(0,-s,0,-r,0,g),&\varepsilon&=1/R,\\
F_s(z)&=z p_{\boldsymbol\theta}(z-R),&F_m(z)&=z^2q_{\boldsymbol\theta}(z-R),\\
G_s(u)&=(1+\varepsilon u)p_{\boldsymbol\theta}(u)=\varepsilon F_s(R+u),\\
G_m(u)&=(1+\varepsilon u)^2q_{\boldsymbol\theta}(u)=\varepsilon^2F_m(R+u).
\end{aligned}
$$

四次式的三次系数固定为零只是存在性构造，不声称穷尽五次源。令 $\mathcal R(\varepsilon,\boldsymbol\theta)$ 为 $\operatorname{Wr}(T_tG_s,T_tG_m)$ 除以固定首一 $H$ 的余式的六个升幂系数。这是实多项式映射，且 $\mathcal R(0,\boldsymbol\theta_0)=0$。在 $\varepsilon=0$，未取余式的式子为

$$
u^6+2au^5+(3b-e)u^4+(4c-2f)u^3+(be-af-3g)u^2+(2ce-2ag)u+cf-bg.
$$

其首项系数恒为一，故对参数求导时，取余式只减去固定 $H$。在 $a=c=f=0$，对上述参数次序的雅可比及基点行列式为

$$
\begin{aligned}
J&=\begin{pmatrix}
0&-g&0&0&0&-b\\
-2g&0&2e&0&0&0\\
0&e&0&b&0&-3\\
0&0&4&0&-2&0\\
0&3&0&-1&0&0\\
2&0&0&0&0&0
\end{pmatrix},\\
\det J&=8e(3b^2+be+3g)=-8r(3s^2+sr+3g)<0.
\end{aligned}
$$

解析隐函数定理因而给出趋于 $\boldsymbol\theta_0$ 的实解析 $\boldsymbol\theta(\varepsilon)$，使每个充分小的 $|\varepsilon|$ 都严格满足 $\mathcal R=0$。因此 $H$ 整除实际热 Wronskian；不是把有限 Taylor 近似当作精确解。

**实根与实际分母分别保持。** 在 $p_0,q_0$ 的每个单实根两边选取互不相交且端点异号的小区间。系数连续性保持异号，介值定理与次数计数使邻近的 $p_{\boldsymbol\theta},q_{\boldsymbol\theta}$ 分别恰有四个、三个单实根，并全部位于某个固定 $[-M,M]$。对 $R>2M$，平移后所有非零物理根均正且超过 $R/2$，避开原点。因此两源恰为五次，原点恰有指定单重／二重，重数上限二；它们不成比例。

在 $\varepsilon=0$，$P,Q$ 在六个 $jd\pm iy$ 处均非零。系数连续性使归一化热像 $T_tG_s,T_tG_m$ 在这有限点组上的值仍全非零。热算子与平移及非零常数倍交换，故上式把分母非零与 $H$ 的整除关系一同转移到原始 $T_tF_s,T_tF_m$，物理时间仍为原来的 $t$。现在可以相除，三个完整复读数逐对精确相同。再要求 $R>\mu$，便有同一个 $X>0$。所有条件都是有限多个“$R$ 充分大”，交集遂覆盖每个更大实中心，而非仅一个序列。

**全部预算与规范同时成立。** 单重源有四个非零根，二重源有三个，且均超过 $R/2$。因此

$$
\begin{aligned}
\sum_s r_j^{-2}&<16/R^2,&\sum_m r_j^{-2}&<12/R^2,\\
\sum_s|r_j^{-1}|&<8/R,&\sum_m|r_j^{-1}|&<6/R,\\
\left|-y\frac{F_s'(iy)}{F_s(iy)}\right|&<1+8y/R,&
\left|-y\frac{F_m'(iy)}{F_m(iy)}\right|&<2+6y/R.
\end{aligned}
$$

最后两界用 $|iy-r_j|\ge r_j$。增大 $R$ 使两边平方和不超过 $C_0$、$16Y/R^2\le1/4$，即保留归一化单重尾界。再取 $R>8/(C_0y)$，两个原始读数便均严格小于 $K$。这不提供总体阈值 $R_0$ 的显式认证数值。

对每个原始多项式，取其实际 $a_i=-\sum_j1/r_j$、$b_i=0$，有限分解精确给出

$$
F_i(z)=C_i z^{m_i}e^{a_i z}\prod_j(1-z/r_j)e^{z/r_j},\qquad
\frac1{iy-r_j}+\frac1{r_j}=\frac{iy}{r_j(iy-r_j)}.
$$

指数项精确抵消，没有改变加热输入。剥离源 $f_i=e^{-a_i z}F_i$ 因而满足 $|-yf_i'(iy)/f_i(iy)|\le m_i+Y\sum_jr_j^{-2}\le K$。局部根一致有界又给出每个 $R/(R+v_j)\to1$，故 $(Ra_s,Ra_m)\to(-4,-3)$。任意固定正绝对规范界都可再靠增大 $R$ 满足；未指定精确零、精确共享或任意预设规范，也未分类随 $R$ 缩小的规范窗。

把 $t$ 从一开始取在原始 $0<t\le y^2/(8192K^2)$ 内，以上每一步与每项预算仍同时成立，原始仿射及弦距均精确为零。因此在这一共同短时间窗内，三个固定对称读数的次数四排除边界是尖锐的：四次以下在每个共同中心都排除碰撞，五次却在每个充分大共同中心发生碰撞。五次构造本身对所有正时间成立；不据此去掉四次排除的时间限制。

这没有给出未知位置恢复、一致含噪分离、半径尖锐性或长时间残余中心的充分分类。任意非对称点组、多重时间、$C_0=0$、无限典范乘积、额外指数及非零高斯系数仍在结论之外；真实 $\Xi$ 单重性与一般 Hecke／Dedekind／Artin GRH 仍开放，不是新的算术 RH 证明。下节回到两个端点，分析固定二重源仍容许的完整规范纤维。

## 指定单重源规范与共享规范 {#sec-appm-quartic-shared-gauges}

**同一双重源可配哪些单重源规范？** 固定上述带负根的精确解析分支，记 $S_0=F_s$、$Q_R=F_m$。对每个充分大 $R$，每个实数 $G$ 都恰有一个相差非零常数倍的单重原点源，次数至多四，满足 $a_s=G/R$，并与这个固定 $Q_R$ 有相同的两个完整热读数。除唯一异常值 $G_{\rm exc}(R)$ 给出三次源外，源均为四次；所有非零根均为单实根，实际热分母均非零，且

$$
G_{\rm exc}(R)=-2-2\sigma/R^2+O(R^{-3}).
$$

物理预算的量词须另写清：对每个有限 $M\ge0$，存在仅依赖固定输入与 $M$ 的起点 $R_0(M)$，使每个 $R\ge R_0(M)$、每个 $|G|\le M$ 都保留全部原始预算，包括异常三次源。不要求 $G(R)$ 连续，也不要求它远离 $-3$ 或异常值。因此每个固定实 $G$，包括 $0,-2,-3$，最终均由四次源实现；此时起点可依赖 $G$。不声称固定中心的无界规范集合仍满足尾预算：四次源必有 $|G|/R=|a_s|\le\sqrt{3C_0}$。更重要的是，可精确要求 $a_s=a_m=f_+(R)$，其中 $f_+(R)$ 就是这个未改变的二重源规范。下文全部宽度分类及等号端点仍成立于这一共享规范子类；这不表示可以任意指定共同规范。

**热读数不变的多项式铅笔。** 写出相同物理坐标下的首一系数

$$
\begin{aligned}
S_0&=z^4+Az^3+B_2z^2+Cz,&Q_R&=z^4+q_3z^3+D_0z^2,&CD_0&\ne0,\\
S_\lambda&=S_0+\lambda Q_R,&
\operatorname{Wr}(T_tS_\lambda,T_tQ_R)&=\operatorname{Wr}(T_tS_0,T_tQ_R).
\end{aligned}
$$

末式由有限热的线性及同一多项式与自身的 Wronskian 为零得到，对每个实 $\lambda$ 精确成立。$S_\lambda$ 的一次系数仍为 $C\ne0$，故原点单重；有限乘积分解给出实际规范为二次／一次系数之比。因此令

$$
\begin{aligned}
g&=G/R,&a_s(\lambda)&=(B_2+\lambda D_0)/C,\\
\lambda&=(gC-B_2)/D_0,&G_{\rm exc}&=R(B_2-D_0)/C.
\end{aligned}
$$

这就精确指定了规范。四次首项 $L=1+\lambda$ 恰在 $G=G_{\rm exc}$ 消失；没有给物理源乘上新的指数函数。

为证明这是固定 $Q_R$ 的全部纤维，而不只是一个构造，取 $v=z/R$、$\varepsilon=1/R$、$\tau=t/R^2$、$w=v-1$ 及 $\mathcal B_\varepsilon(w)=w^4+h\varepsilon^2w^2+k\varepsilon^4$。在四维空间 $\operatorname{span}(v,v^2,v^3,v^4)$ 上，令线性映射取 $\operatorname{Wr}(T_\tau H,T_\tau[Q_R(Rv)/R^4])$ 模 $\mathcal B_\varepsilon$ 的四个余式系数。$\varepsilon=0$ 时热为恒等，二重源极限为 $v^2(v-1)^2$；列 $H=v,v^2$ 的 $w,w^2$ 系数组成

$$
\begin{pmatrix}-2&-2\\-7&-8\end{pmatrix},\qquad\det=2.
$$

连续性使小参数时秩至少为二。精确源 $S_0(Rv)/R^4$、$Q_R(Rv)/R^4$ 都在核中，前者一次系数非零而后者为零，故线性无关。秩因而恰为二，核就是二者张成的空间。任意另一个次数至多四、原点单重、热分母非零且读数相同的实源，由共轭得到四个互异探针处的 Wronskian 零点，余式为零；它必为某个 $S_\lambda$ 的非零常数倍。指定规范便强制上式唯一的 $\lambda$。在异常值，$S_\lambda=S_0-Q_R$ 且 $(A-q_3)/R\to1$，故恰为三次；对这个固定二重源确实不存在四次解，不依赖实根或尾界。此处不排除改用另一双重源。

**共享规范不会使次数下降。** 沿用精确局部系数 $b,a_{\rm loc},D,E$，定义

$$
\begin{aligned}
\delta&=1-\varepsilon D+\varepsilon^2E,&
\gamma&=\delta-\varepsilon^2b+\varepsilon^3a_{\rm loc},&
\beta_0&=-1+\varepsilon^2E+\varepsilon^3a_{\rm loc},\\
D_0&=R^2\delta,&C&=R^3\gamma,&B_2&=R^2\beta_0,\\
q_3&=R(\varepsilon D-2),&F_R:=Ra_m&=-(2-\varepsilon D)/\delta,\\
\lambda&=(G\gamma-\beta_0)/\delta,&
G_{\rm exc}&=-(2-\varepsilon D-\varepsilon^3a_{\rm loc})/\gamma,&
L&=\gamma(G-G_{\rm exc})/\delta.
\end{aligned}
$$

这里 $\delta,\gamma\to1$。把前述四个余式方程展开至一阶，其泰勒系数（非导数）为

$$
\begin{aligned}
b_1&=0,&E_1&=0,&D_1&=\sigma-\rho-8t,\\
(a_{\rm loc})_1&=-(3\sigma+10t)(\rho-\sigma+4t)/4.
\end{aligned}
$$

代入上一组精确系数便得所述 $G_{\rm exc}$ 展开。共享规范取 $G=F_R$；直接消去 $\lambda$ 给出更强的精确首项公式

$$
\begin{aligned}
L&=\frac{\varepsilon^2\{(2-\varepsilon D)b-\varepsilon a_{\rm loc}[(2-\varepsilon D)+\delta]\}}{\delta^2},\\
L/\varepsilon^2&\longrightarrow B_{\rm sh}:=\rho-\sigma+4t>0,\\
F_R-G_{\rm exc}&=B_{\rm sh}\varepsilon^2+O(\varepsilon^3).
\end{aligned}
$$

正性来自 $(\rho-\sigma)(9\sigma-\rho)=16d^2y^2>0$ 与 $\rho,\sigma>0$，从而 $1<\rho/\sigma<9$。因此共享缩放规范最终有界且不等于异常值，源仍为四次。仅看极限 $F_R,G_{\rm exc}\to-2$ 会遗漏此源。免去分母的精确表示为

$$
S_{\rm shared}=D_0^2S_0+(q_3C-B_2D_0)Q_R.
$$

它的规范恰为 $q_3/D_0=a_m$，首项为 $D_0^2L>0$；除以非零常数可首一化，同一热 Wronskian 零点保留。

**严格交错控制每个实参数。** 记 $B_{\rm sh}=\rho-\sigma+4t>0$、$\ell_0=\sqrt{\sigma+2t}$。局部二次式 $P,Q$ 的单实根 $p_\pm(\varepsilon),q_\pm(\varepsilon)$ 均趋于 $\pm\ell_0$，并由单根隐函数定理解析变化。对两个根方程在零参数求导并相减，$Q$ 系数的共同导数抵消，而 $a_{\rm loc}(0)=0$、$b(0)=B_{\rm sh}/2$ 给出

$$
p'_\pm(0)-q'_\pm(0)=-b(0)/2=-B_{\rm sh}/4<0.
$$

因此充分大 $R$ 时，首一三次式 $p(z)=S_0(z)/z=(z+R)P(z-R)$、$q(z)=Q_R(z)/z=zQ(z-R)$ 的根严格交错：

$$
-R<0<R+p_-<R+q_-<R+p_+<R+q_+.
$$

令 $\beta_1=0$、$\beta_2=R+q_-$、$\beta_3=R+q_+$。在每个极点，交错顺序使 $p(\beta_j)$ 与 $q'(\beta_j)$ 同号，故精确部分分式为

$$
\frac{p(z)}{q(z)}=1+\sum_{j=1}^3\frac{c_j}{z-\beta_j},\qquad
c_j=\frac{p(\beta_j)}{q'(\beta_j)}>0.
$$

比值在每个无极点实区间严格递减，在两个内部区间均从正无穷降到负无穷；左右外部区间的值域分别为 $(-\infty,1)$、$(1,\infty)$。所以任意实 $\lambda$ 下，$p+\lambda q$ 在每个内部区间恰有一个单根；$\lambda>-1$ 时另有一个负单根，$\lambda<-1$ 时另有一个大于 $\beta_3$ 的正单根。它在极点不为零，且 $p(0)\ne0$。当 $\lambda=-1$，$p-q$ 的二次首项为 $\sum c_j>0$，故恰为二次，只有两个内部正单根。次数计数排除其他根。由 $\delta,\gamma>0$ 及 $L=\gamma(G-G_{\rm exc})/\delta$，四次源的三个非零根在 $G<G_{\rm exc}$ 时全正，在 $G>G_{\rm exc}$ 时恰有一负两正；异常三次源有两个正非零根。这同时证明全实规范范围的实根性、单重性与次数分类。

**实际热分母没有实参数例外。** 初始交错不代替热像的论证。令 $\mathsf s(u)=S_0(R+u)/R^2=2G_s(u)$、$\mathsf q(u)=Q_R(R+u)/R^2=G_m(u)$。对任意系数组，$\mathsf s-2\mathsf q$ 都被 $\varepsilon$ 整除，且商在解析基点趋于 $-u^3+(\rho+6t)u$；零阶恒等为零，使分支导数抵消。有限热逐项给出

$$
\begin{aligned}
T_t\mathsf q&\longrightarrow u^2-\sigma,\\
(T_t\mathsf s-2T_t\mathsf q)/\varepsilon&\longrightarrow u(\rho-u^2),\\
A_R(u):=\frac{T_t\mathsf s}{T_t\mathsf q}
 &=2+\varepsilon f(u)+O(\varepsilon^2),\\
f(u)&=-u+\frac{(\rho-\sigma)u}{u^2-\sigma}.
\end{aligned}
$$

在固定 $u=x+iy$、$y>0$，$u^2-\sigma\ne0$，直接取虚部得到

$$
\operatorname{Im}f(x+iy)
=-y\left[1+\frac{(\rho-\sigma)(x^2+y^2+\sigma)}
{(x^2-y^2-\sigma)^2+4x^2y^2}\right]<-y.
$$

在两个固定探针 $u=\pm d+iy$，连续性先给出 $T_t\mathsf q\ne0$，再得充分大 $R$ 时 $\operatorname{Im}A_R<-\varepsilon y/2$。因此对每个实 $\lambda$，即使它任意依赖 $R$，实际简单源分母

$$
(T_tS_\lambda)(R+u)=R^2(T_t\mathsf q)(u)[A_R(u)+\lambda]
$$

也不为零：加上实数不改变虚部。结合铅笔的精确 Wronskian 恒等式，两个完整复读数精确相等，原始仿射、弦距离皆为零，仍用同一物理时间和 $X=R-\mu>0$。此分母起点与 $\lambda$ 无关，不需要任何热后实根性假设。

**每个有界规范集合一致保留全部预算。** 写 $\alpha_0=A/R=-1+\varepsilon D+\varepsilon^2b$、$\kappa_0=q_3/R=-2+\varepsilon D$。对任一非零物理根 $r$，令 $w=R/r$；将 $z=R/w$ 代入 $S_\lambda(z)/z$，乘以 $w^3/R^3$ 再除以 $\gamma$，得到首一倒数根方程

$$
\begin{aligned}
w^3+Gw^2+J_R(G)w+L/\gamma&=0,&
J_R(G)&=(\alpha_0+\lambda\kappa_0)/\gamma,\\
J_R(G)&\longrightarrow-2G-3,&L/\gamma&\longrightarrow G+2,\\
w^3+Gw^2+(-2G-3)w+G+2&=(w-1)^2(w+G+2).
\end{aligned}
$$

系数在每个 $|G|\le M$ 一致收敛；在异常值，方程额外的零根代表无穷远，实际非零根仍给出它的非零根。充分大 $R$ 时统一有 $|J_R|\le2M+4$、$|L/\gamma|\le M+3$。首一多项式的初等 Cauchy 根界给出 $|R/r|\le H_M:=2M+5$：若后三系数绝对值均不超过 $A_0$ 且 $|w|>1+A_0$，则首项绝对值严格大于 $A_0(|w|^2+|w|+1)$，不可能为零。因此

$$
\sum_{S_\lambda,\ r\ne0}r^{-2}\le3H_M^2/R^2,\qquad
\sum_{S_\lambda,\ r\ne0}|1/r|\le3H_M/R.
$$

未改变的二重源仍有 $8/R^2$、$4/R$ 界。再取 $3H_M^2/R^2\le\min(C_0,1/(4y^2))$、$R\ge3H_M/(C_0y)$、$R>\mu$；因 $H_M\ge5$，两源逆平方尾与归一化单重尾均成立。原始初始读出分别不超过 $1+3H_My/R$、小于 $2+4y/R$，均严格小于 $K$。有限典范分解仍是同一物理多项式，给出 $a_i=-\sum1/r$、零高斯系数；剥去规范后仍由 $1/(iy-r)+1/r=iy/[r(iy-r)]$ 得 $|-yf_i'(iy)/f_i(iy)|\le m_i+y^2\sum r^{-2}\le K$。严格交错已保证原点重数一／二及其余根单重；上一段保证实际热分母和精确读数。有限个起点条件与紧集内的 $G$ 无关，故全部原始预算在每个更大中心同时成立，不要求远离异常值或 $-3$。构造容许每个固定正 $t$；下文端点排除仍只在其原有短时窗内使用。

**$G=-3$ 的零阶退化不造成例外。** 系数公式与 $a_{\rm loc}(0)=D(0)=0$ 给出 $\lambda=-2+O(\varepsilon^2)$，所以必须保留下一阶归一化：

$$
\begin{aligned}
S_\lambda(R+u)/R&\longrightarrow-u^3+(\rho+6t)u,\\
(T_tS_\lambda)(R+u)/R&\longrightarrow u(\rho-u^2).
\end{aligned}
$$

第一个极限有三个互异单实根 $-\sqrt{\rho+6t},0,\sqrt{\rho+6t}$。在三根周围固定互不相交的严格异号区间，连续性与次数计数给出实际三个非零根为 $R+u_j+o(1)$，其中 $u_j$ 取这三个极限根，最终全正。第二个极限在 $\pm d+iy$ 非零，与前面的全参数分母证明一致。因此 $G=-3$ 是普通四次情形，不能从零阶局部极限消失推断次数下降。

对于其他固定 $G\ne-3$，精确局部表示另给出

$$
\begin{aligned}
S_\lambda(R+u)/R^2
&=(1+\varepsilon u)(2+\varepsilon u)P(u)
  +\lambda(1+\varepsilon u)^2Q(u)\\
&=(G+3)(u^2-\sigma-2t)+o(1).
\end{aligned}
$$

两个单根的异号区间给出 $r_1,r_2=R+O(1)$。$G\ne-2,-3$ 时，精确规范和式给出 $r_3/R\to-1/(G+2)$；在 $G=-2$，$L/\varepsilon^2\to2\sigma>0$，由 $r_1r_2r_3=-C/L$ 得 $r_3/R^3\to-1/(2\sigma)$，仍为四次。共享规范有 $G=F_R\to-2$，同一局部表示给出两个局部根，而 $L/\varepsilon^2\to B_{\rm sh}$ 给出额外负根 $r_3/R^3\to-1/B_{\rm sh}$。这些细化与全实参数的符号及一致预算分类相容。

最后，共享构造保留同一个二重源及其下文选出的较大消元根 $f_+(R)$。任意半宽 $W(R)$ 对两个规范的严格（或闭）界，现在恰为 $|f_+(R)|<W(R)$（或 $\le$）。下文原有双重规范排除律继续适用于此子类，而每一正余量由上面的精确共享源实现。因此 $\beta/R$、临界二阶与三阶宽度的全部分类，包括各个等号端点，均在附加 $a_s=a_m$ 后保持不变。共享值最终负且非零，并不改变精确零规范的最小五次结论。

## 与单重源规范无关的必要律 {#sec-appm-quartic-gauge-eliminant}

**四次碰撞要求多大的规范？** 固定上述两个位置与 $y,t>0$，中心为 $\ell=X+\mu$。对每个有限 $B_0\ge0$，四次实多项式的单重／二重原点源若在两个探针具有非零热分母与相等完整读数，且其真实典范规范 $g=a_s,f=a_m$ 满足 $|\ell f|\le B_0$，而 $g$ 不受限，则统一有 $\ell f=-2+2(y^2-d^2+2t)/\ell^2+O(\ell^{-4})$。余项常数与起点仅依赖 $d,y,t,B_0$，不依赖源。以下完整手工证明也给出[校准页](appendix-m-canonical-heat-calibration.md#sec-appm-two-spatial-position-obstruction)中精确零规范的至多 $22$ 个中心结论所需的必要律，无新增 Lean 验证；排除无需实根、重数上限或尾预算，故保留所有原始承诺。

非零常数不影响热对数导数，可将源首一化。单重源 $z(z^3+Az^2+B_2z+C)$、二重源 $z^2(z^2+E_3z+D)$ 满足 $CD\ne0$，非零逆根和分别为 $-B_2/C,-E_3/D$。修正因子的指数为 $\exp(z\sum1/r)$，故同一多项式的真实规范恰为 $g=B_2/C,f=E_3/D$，高斯系数为零。因此所有候选均为

$$
F_s=z^4+Az^3+gCz^2+Cz,\qquad F_m=z^4+fDz^3+Dz^2,\qquad CD\ne0.
$$

对 $\ell>0$，令 $e=\ell^{-2}$、$G=\ell g$、$F=\ell f$、$\alpha=A/\ell$、$\gamma=C/\ell^3$、$\delta=D/\ell^2$、$\vartheta=te$。定义缩放源 $P(v)=F_s(\ell v)/\ell^4$、$Q(v)=F_m(\ell v)/\ell^4$。有限高斯矩公式对 $i=s,m$ 给出同一真实热恒等式

$$
(T_tF_i)(\ell v)/\ell^4=T_\vartheta\big(F_i(\ell\,\cdot)/\ell^4\big)(v).
$$

这只改变证明坐标，物理时间与高度未变；对数导数同乘 $\ell$，分母非零性也保留。令 $w=v-1$、$h=2(y^2-d^2)$、$k=(d^2+y^2)^2$。两上半平面读数相等及实系数共轭性使缩放 Wronskian 在四个互异点 $w=(\pm d\pm iy)/\ell$ 消失，故被 $B_e(w)=w^4+hew^2+ke^2$ 整除。记 $r_e(H)$ 为 $H(1+w)$ 模此首一多项式的升幂四维余式列，局部定义

$$
\begin{aligned}
U&=-v^6-6\vartheta v^4-36\vartheta^2v^2+72\vartheta^3,&V&=2v^5+8\vartheta v^3+24\vartheta^2v,\\
W&=-3v^4-12\vartheta v^2+12\vartheta^2,&J&=v^4+12\vartheta^2,\\
K&=-v^2+2\vartheta,&N&=-2v^3.
\end{aligned}
$$

$$
\begin{aligned}
\frac{\operatorname{Wr}(T_\vartheta P,T_\vartheta Q)}\delta
&=(\alpha/\delta-F)U+(\gamma/\delta)(W-GV)+\alpha J+\gamma(K+FN-GFJ)+V,\\
M&=[r_e(U),r_e(W-GV),r_e(J),r_e(K+FN-GFJ)],&\Delta&=\det M,\\
n_j&=\det(M\text{ with column }j\text{ replaced by }-r_e(V)),&
x&=(\alpha/\delta-F,\gamma/\delta,\alpha,\gamma)^T.
\end{aligned}
$$

首一除法使 $M,n_j,\Delta$ 都是 $e,F,G$ 的多项式，与源系数 $\alpha,\gamma,\delta$ 无关。整除关系给出 $Mx=-r_e(V)$；伴随矩阵恒等式即使在 $\Delta=0$ 时也给出 $n=\Delta x$。由 $x_3x_2-x_4x_1-Fx_4=0$，每个实际碰撞必须满足 $\overline{\mathcal E}:=n_3n_2-n_4n_1-Fn_4\Delta=0$。从未除以 $\Delta$，也未约束随中心变化的源系数。

**单重源规范在每一阶都精确消去。** 令 $b=-r_e(V)$；把 $G=0$ 时的矩阵列记为 $[u_0,w_0,j_0,l_0]$，对应行列式与替换行列式加上上标零。实际矩阵为 $[u_0,w_0+Gb,j_0,l_0-GFj_0]$。按列多线性，

$$
\begin{aligned}
\Delta(G)&=\Delta^0+Gn_2^0,&n_1(G)&=n_1^0,&n_2(G)&=n_2^0,\\
n_4(G)&=n_4^0,&n_3(G)&=n_3^0+GFn_4^0,\\
\overline{\mathcal E}(e,F,G)&=\overline{\mathcal E}(e,F,0).
\end{aligned}
$$

其中 $n_3$ 的混合项有两个 $b$ 列而为零，且 $\det[u_0,w_0,b,j_0]=-\det[u_0,w_0,j_0,b]$。代入消元式，两个 $GFn_4^0n_2^0$ 项恰好抵消。全为多项式恒等式，包含奇异矩阵；任何大小或随中心变化的单重源规范都不能逃避同一必要律。它不声称每个消元根或预定规范均可实现。

**两次统一消去确定端点。** 记 $H_0=h+4t=2(y^2-d^2+2t)$。对上述明确给定的有限行列式作多项式展开，精确系数为

$$
\begin{aligned}
[e^0]\overline{\mathcal E}&=48(F+2)^2,\\
[e^1]\overline{\mathcal E}&=-96(F+2)(-3Fh+12Ft-5h+28t).
\end{aligned}
$$

令 $x=F+2$，则 $\overline{\mathcal E}/48=x^2+exA(F)+e^2R(e,F,G)$，其中 $A,R$ 都是多项式。固定 $B_0$ 后，它们在 $0\le e\le1$、$|F|\le B_0$（已可令 $G=0$）上有共同界 $C\ge0$。碰撞给出 $|x|^2\le Ce|x|+Ce^2$；对 $q=|x|/e$ 解 $q^2\le Cq+C$，得到 $q\le(C+\sqrt{C^2+4C})/2$。因此 $Z=(F+2)/e$ 统一有界；不能只用常数项而丢掉一次项的因子 $F+2$。

将 $F=-2+eZ$ 代入同一精确多项式，零、一次项恒为零，随后两项为

$$
\begin{aligned}
[e^2]\overline{\mathcal E}(e,-2+eZ,G)&=48(Z-H_0)^2,\\
[e^3]\overline{\mathcal E}(e,-2+eZ,G)&=96(Z-H_0)C_1(Z),\\
C_1(Z)&=3Zh-12Zt-2h^2+12ht-2k+24t^2.
\end{aligned}
$$

除以 $48e^2$ 后，其形式恰为 $(Z-H_0)^2+e(Z-H_0)A_2(Z)+e^2R_2(e,Z,G)$。在刚得到的有界 $Z$ 范围，两个多项式仍统一有界；再次应用同一二次不等式，得到 $Z-H_0=O(e)$。故所有二重源缩放规范有界的碰撞统一满足 $F=-2+H_0e+O(e^2)$，即所述共振。当 $H_0<0$，充分小正 $e$ 必有 $F<-2$，与闭端点界 $|F|\le2$ 矛盾，排除了全部宽采样组候选。

## 逐阶收紧规范半宽的几何分类 {#sec-appm-quartic-gauge-classification}

**同一个多项式判定全部临界宽度。** 刚证的两次界使 $V=(F+2-H_0e)/e^2$ 统一有界。展开同一组行列式得到

$$
\begin{aligned}
\overline{\mathcal E}(e,-2+H_0e+Ve^2,G)/48
 &=e^4\{p(V)+e q(V)+e^2r(V)+e^3R_3(e,V)\},\\
p(V)&=(V-V_+)(V-V_-),\\
V_\pm&=2k-h^2-12ht+24t^2\pm4tS,\qquad S=\sqrt{h^2+12k}.
\end{aligned}
$$

其中 $q,r$ 分别定义为同一精确复合多项式的 $e^5,e^6$ 系数除以 $48$；它们与 $G$ 无关，$R_3$ 仍是多项式，在已得紧范围统一有界。两根互异：$V_+-V_-=8tS>0$。当 $H_0=0$，它特化为 $p(V)=V^2-(4k+112t^2)V+4k^2+32kt^2+2880t^4$，故 $V\le0$ 时 $p(V)\ge p(0)>0$，充分小 $e$ 排除这些候选。将其用于真实负根分支，其缩放规范趋于 $(-1,-2)$、可取 $B_0=4$，便得 $H_0=0$ 时 $-2<Ra_m<0$；$H_0>0$ 时共振给出同一不等式，另由 $Ra_s\to-1$ 得单重源的严格界。结合 $H_0<0$ 的排除，完整的 $2/R$ 分类成立，且保留上面核验的每项预算。

更细宽度还须选出 $p$ 的可实现根。在同一精确隐函数分支中，逐次匹配四个余式方程的系数，得到 Taylor 系数（不是导数）

$$
\begin{aligned}
D_1&=\sigma-\rho-8t,&E_1&=D_2=0,\\
E_2&=-\sigma^2+\rho\sigma+4\sigma t+4\rho t+24t^2,\\
D_3&=\sigma^2-\rho\sigma-14\sigma t+6\rho t,\\
F&=-\frac{2-\varepsilon D}{1-\varepsilon D+\varepsilon^2E}
 =-2+H_0\varepsilon^2+V_+\varepsilon^4+O(\varepsilon^5).
\end{aligned}
$$

末式是真实二重原点多项式自身的典范规范，说明真实分支的 $V\to V_+$；单凭必要消元式无法选根。有限个系数只用于辨认根，精确碰撞仍由完整隐函数解给出。

因 $p'(V_+)=8tS>0$，解析隐函数定理在 $V_+$ 附近给出唯一精确根

$$
\begin{aligned}
V_*(e)&=V_++U_+e+N_+e^2+O(e^3),\\
U_+&=-q(V_+)/(8tS),\\
N_+&=-\{U_+^2+q'(V_+)U_++r(V_+)\}/(8tS).
\end{aligned}
$$

对任何要求 $V\ge V_+$ 的候选，$p(V)\ge8tS(V-V_+)\ge0$，有界余项先迫使 $V-V_+=O(e)$，故它们最终全部进入该唯一根的邻域，必须等于 $V_*(e)$；较小根已被排除。前述精确构造因 $V\to V_+$ 也在此根上。此论证同时给出对所有候选的统一排除与真实分支的高阶系数，无需猜测源 Taylor 级数的奇偶性或约束 $G$。

**临界二阶宽度的两个几何端点不同。** 保留原始 $0<t\le y^2/(8192K^2)$、$K=2+C_0y^2$，记

$$
\begin{aligned}
W_R&=2/R-H_0/R^3,&\chi&=\rho/\sigma,&\theta&=t/\sigma,\\
\chi_\pm&=4-4\theta\pm\sqrt{7+16\theta+40\theta^2},\\
V_+/\sigma^2&=-\chi^2+(8-8\theta)\chi-9+48\theta+24\theta^2.
\end{aligned}
$$

当且仅当 $V_+>0$，或 $V_+=0$ 且 $d>y$，每个充分大 $R$ 均有满足两个严格界 $|a_s|,|a_m|<W_R$ 的碰撞。等价范围为 $\chi_-\le\chi<\chi_+$；范围之外连闭界 $|a_s|,|a_m|\le W_R$ 都排除充分大中心的碰撞。采样组、高度、物理时间、$C_0$、重数上限二、两源逆平方尾、单重类归一化尾、原始与剥去规范后的 $K$ 界、非零热分母及共同 $X=R-\mu>0$ 全按上文保留。特别地，下几何端点容许严格碰撞，上端点排除闭界。

为覆盖所有候选，闭 $W_R$ 界最终给出 $|F|\le3$、$V\ge0$。若 $V_+<0$，$p$ 的两根均负，该范围上 $p(V)\ge p(0)>0$，有界余项不能抵消它。若 $V_+=0$，则 $V_-=-8tS$、$p(V)=V(V+8tS)\ge8tSV$，同一方程先给出 $V=O(e)$。记 $U_+=-q(V_+)/(8tS)$；在单根 $V_+$ 附近，$|p(V)|$ 控制 $|V-V_+|$ 的一个正常数倍，先得 $V-V_+=O(e)$，再代回得 $V=V_++eU_++O(e^2)$。这些界对所有二重源缩放规范有界的候选统一成立，包含矩阵奇异的候选；既适用于已选出的精确分支，也适用于 $V_+=0$ 时每个闭界候选。

在等号处，有限行列式展开并模 $V_+=0$ 化简给出

$$
\left.\frac{U_+}{\sigma^3}\right|_{V_+=0}
 =9-5\chi-12\theta-32\chi\theta
   +492\theta^2-236\chi\theta^2-48\theta^3.
$$

事实上，$\rho-3\sigma=h$、$\rho\sigma=k$ 和 $(\rho-\sigma)(9\sigma-\rho)=4k-h^2=16d^2y^2>0$ 推出 $1<\chi<9$。又 $\sigma=(d^2-y^2+2\sqrt{d^4+d^2y^2+y^4})/3>y^2/3$，故原始时间窗与 $K>2$ 给出 $0<\theta<3/32768<1/10000$。$V_+$ 的二次式恰在 $\chi_-,\chi_+$ 之间严格为正，且 $\chi_-<3/2$、$\chi_+>6$。在下端点，末式大于 $3/2-60/10000-354/10^8-48/10^{12}>0$；在上端点，它小于 $-21+492/10^8<0$。因 $h=\sigma(\chi-3)$，两端点分别有 $d>y$、$d<y$。没有遗漏 $V_+=0,d=y$：此时 $V_+=8y^4+24t^2+16\sqrt3\,ty^2>0$。

真实分支满足 $F\to-2$、$Ra_s\to-1$，而 $RW_R\to2$。当 $V_+>0$，二重源的规范余量为 $V_+/R^5+O(R^{-7})>0$；在被包含的等号处为 $U_+/R^7+O(R^{-9})>0$。单重源规范最终也严格在界内。在被排除的等号处，每个闭界候选反有 $V/e=U_++O(e)<0$，与 $V\ge0$ 矛盾。有限个大中心条件与前述精确分支及预算核验可合并为同一起点，保证每个更大中心均成立，没有以近似碰撞、新指数源或时钟、位移变化替代。

**三阶宽度有三个完全判定的端点。** 在同一原始短时窗与几何参数下再取

$$
\begin{aligned}
W_{3,R}&=2/R-H_0/R^3-V_+/R^5,\\
U_+&=\sigma^3u(\chi,\theta),\\
u(x,z)&=x^3+(24z-12)x^2+(-132z^2-240z+36)x\\
&\quad-432z^3-180z^2+324z-27.
\end{aligned}
$$

宽度在充分大 $R$ 为正。对每个 $0<\theta<1/10000$，三次式 $u(x,\theta)$ 恰有三个单实根 $\kappa_1<\kappa_2<\kappa_3$，且

$$
1<\kappa_1<7/6,\qquad29/10<\kappa_2<31/10,\qquad7<\kappa_3<9.
$$

**精确可行范围为 $[\kappa_1,\kappa_2)\cup[\kappa_3,9)$。** 在此范围，每个充分大 $R$ 均有两个严格界 $|a_s|,|a_m|<W_{3,R}$ 下的精确四次碰撞；原始采样组、高度、时间、$C_0$、重数上限二、两逆平方尾、归一化单重尾、原始／剥去规范的 $K$ 界、非零实际热分母及同一 $X=R-\mu>0$ 全部保留。范围外，连二重源闭界 $|a_m|\le W_{3,R}$ 都排除充分远的碰撞，无需单重源规范、实根或尾界假设。

为证明根的分布，令 $\eta=1/10000$、$0\le z\le\eta$。在 $x=1,7/6,29/10,31/10,7,9$，$u(x,0)$ 依次为 $-2,55/216,869/1000,-929/1000,-20,54$；扰动满足 $|u(x,z)-u(x,0)|\le|24x^2-240x+324|\eta+(132x+180)\eta^2+432\eta^3$。在六点此有理界各小于相应常数的绝对值，故全窗符号为 $-,+,+,-,-,+$。介值定理给出三个指定区间中的根；三次次数上界说明恰为三根且均单重，因而 $u>0$ 恰在第一、第二根之间及第三根之后。

还须判定等号，不能只看极限。由同一显式行列式的 $e^6$ 系数，并把分子模首一式 $u(\chi,\theta)=0$ 约化，得到

$$
\begin{aligned}
\left.N_+/\sigma^4\right|_{U_+=0}&=R(\chi,\theta)/(\chi+3),\\
R(x,z)&=x^2(33+180z+5152z^2-20880z^3)\\
&\quad+x(-198+276z-33804z^2+173232z^3+92496z^4)\\
&\quad+189-1512z+35172z^2-256752z^3+119376z^4+330048z^5.
\end{aligned}
$$

此等式仅在 $U_+=0$ 使用；一般 $N_+$ 仍由上面的系数公式定义。在整个 $1\le x\le9$、$0\le z\le\eta$ 矩形逐项取绝对值，

$$
\begin{aligned}
|R(x,z)-R(x,0)|
&\le18576\eta+756720\eta^2+3507120\eta^3+951840\eta^4+330048\eta^5<2,\\
R(x,0)&=33(x-3)^2-108.
\end{aligned}
$$

第一、二、三根区间中，$R(x,0)$ 分别大于 $35/12>2$、小于 $-10767/100<-2$、大于 $420>2$。因 $\chi+3>0$，三端点的 $N_+$ 符号依次为 $+,-,+$；故第一、三端点严格包含，第二端点连闭界也排除。

最后，闭界强制 $F\ge-2+H_0e+V_+e^2$，即 $V\ge V_+$，所以所有候选必须在已证唯一根上。若 $U_+<0$，或 $U_+=0,N_+<0$，便与该不等式矛盾；反之，真实精确分支满足 $W_{3,R}-|a_m|=U_+/R^7+N_+/R^9+O(R^{-11})>0$。其单重源有 $Ra_s\to-1$ 而 $RW_{3,R}\to2$，也严格在界内。把这些条件与上文有限个实根、尾界、初始读数和热分母条件取共同起点，保证每个更大中心均成立，没有用有限阶展开替代精确碰撞。

共振还排除 $|\ell a_m|\le\beta<2$，无需 $a_s$ 的界，包括两个绝对规范均为 $o(1/\ell)$。围绕非零或变化的名义规范的不确定度是另一回事。任意预先指定的共同名义规范、$C_0=0$、异次源、额外指数乘子、任意非对称空间采样组、自适应探针和多时刻仍不在这个两探针分类内。上文三个固定对称探针的排除另有次数及同中心前提；正确定位的移动探针证书继续成立，真实 $\Xi$ 单重性仍开放。
