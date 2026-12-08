# 热流阈值与局部零点重数 {#sec-appm-heat-threshold-simplicity}

谱的位置与谱的重数是不同的读数。[§31.3 的热流](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#rem-ch34-heat-flow-strip)给出全局实零点阈值；本节说明为何阈值恰为零仍未判定端点零点的重数。以下均为**手工推导，未由 Lean 检查**：先看单零点的局部延拓，再构造一个端点零点全都单重的整函数热流，量化其逃逸尺度并分辨其中的算术输入，最后把紧集稳定性应用于实际的 $H_t$。这与[有限迹的单重性判据](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/appendix-c.md)中的信息边界相呼应：每个有限窗口上的控制不自动给出全局统一裕量。

## 局部单零点与紧集上的时间裕量

设 $F(t,z)$ 在 $\{0\}\times\mathbb C$ 的一个邻域上联合全纯，满足共轭对称性，初始整函数 $F(0,\cdot)$ 非恒零且所有零点均为实单零点。这里暂不要求热方程。在初始零点 $a$ 处，$F_z(0,a)\ne0$；解析隐函数定理给出唯一局部零点分支 $z(t)$。实时间下，共轭分支也是同一零点的延拓，唯一性使 $z(t)$ 为实数。因此一个单零点在充分小的正、负时间内都留在实轴。

这个结论在每个固定紧集上可以统一：对每个 $R>0$，存在 $\epsilon_R>0$，使实时间 $|t|<\epsilon_R$ 时 $|z|\le R$ 内的所有零点均为实数。证明如下。取 $R'>R$，使 $|z|=R'$ 上没有初始零点。在圆内有限多个初始零点周围取互不相交、关于共轭不变的小圆盘，圆盘闭包均在 $|z|<R'$ 内且各含一个初始零点。令 $K$ 为闭圆 $|z|\le R'$ 去掉这些小圆盘内部后的紧集，则

$$
\eta:=\min_{z\in K}|F(0,z)|>0.
$$

取 $t_0>0$ 足够小，使函数在有关紧集附近联合全纯，并令

$$
M:=\max\left\{1,\sup_{|t|\le t_0,\ z\in K}|F_t(t,z)|\right\}<\infty.
$$

沿实时间线段积分可知，当 $|t|<\min\{t_0,\eta/(2M)\}$ 时，$K$ 上 $|F(t,z)-F(0,z)|<\eta/2$。因此 $K$ 上没有零点；Rouché 定理保证每个小圆盘内恰有一个零点，按重数计。共轭对称性使这个唯一零点为实数。这覆盖了 $|z|\le R$ 内的所有零点；若初始圆内没有零点，只用 $K$ 上的非零性即可。

注意 $\eta$、$M$ 与 $\epsilon_R$ 可以随 $R$ 变化。有限个单实根的多项式另有固定次数这一条件，因而能把有限个根邻域合成全局的短时间裕量；整函数的无限零点集没有这个有限性保障。

## 端点全单重的偶整函数反模型

::: {.remark #rem-appm-simple-heat-endpoint title="零阈值与端点全单重可以共存（手工推导）"}
令

$$
\alpha=\frac1{\sqrt2},\qquad
F(t,z)=e^t\cos z+e^{t/2}\cos(\alpha z).
$$

这个联合整函数关于 $z$ 为偶函数、满足共轭对称性与 $F_t=-F_{zz}$。它是带热权重的正二原子频率测度的余弦变换。其所有零点均为实数的时间集合恰为 $[0,\infty)$，而 $F(0,\cdot)$ 的每个零点都是单零点。

**初始零点。** 因式分解

$$
F(0,z)=2\cos\frac{(1+\alpha)z}{2}\cos\frac{(1-\alpha)z}{2}
$$

给出两列单实零点。若它们相交，则存在整数 $k,l$ 满足 $z=\pi(k+l+1)$、$\alpha z=\pi(k-l)$。若 $k+l+1\ne0$，则 $\alpha$ 为有理数；否则 $z=0$，但 $F(0,0)=2$。两者均矛盾，所以这两列不相交。

**非负时间。** 除以 $e^t$，令 $c=e^{-t/2}\le1$。若 $x+iy$（$y\ne0$）是零点，实部与虚部方程分别给出余弦、正弦关系，平方相加得到

$$
1=\cos^2x\left(\frac{\cosh y}{c\cosh(\alpha y)}\right)^2
 +\sin^2x\left(\frac{\sinh y}{c\sinh(\alpha y)}\right)^2>1.
$$

因为 $0<\alpha<1$，两个平方比值都严格大于一。这排除了所有非实零点。若 $t>0$ 时实零点的导数也为零，两条方程将给出

$$
1=c^2\bigl(\cos^2(\alpha x)+\alpha^2\sin^2(\alpha x)\bigr)\le c^2<1,
$$

再次矛盾。因此非负时间的零点也全部单重。

**每个负时间。** 此时 $c=e^{-t/2}>1$。从 $(M_0,N_0)=(1,0)$ 出发，取整数递推

$$
M_{k+1}=3M_k+4N_k,\qquad N_{k+1}=2M_k+3N_k.
$$

递推保持 $M_k^2-2N_k^2=1$，且 $M_k$ 为奇数、$N_k\to\infty$。因此

$$
\delta_k:=M_k-\sqrt2N_k
 =\frac1{M_k+\sqrt2N_k}\longrightarrow0.
$$

令 $x_k=2\pi N_k$，则在复变量 $w$ 的每个紧集上一致收敛：

$$
\begin{aligned}
e^{-t}F(t,x_k+w)
 &=\cos w+c\cos(\pi M_k-\pi\delta_k+\alpha w)\\
 &\longrightarrow L_t(w):=\cos w-c\cos(\alpha w).
\end{aligned}
$$

函数 $q(y)=\cosh y/\cosh(\alpha y)$ 从 $q(0)=1$ 严格增至无穷，因为 $y>0$ 时其对数导数为 $\tanh y-\alpha\tanh(\alpha y)>0$。故恰有 $y_t>0$ 使 $q(y_t)=c$，且 $iy_t$ 是 $L_t$ 的单零点。取以它为中心、半径小于 $y_t/2$ 且只含此零点的小圆盘。Rouché 定理把该非实零点传递给所有充分大的平移 $F(t,x_k+\cdot)$。于是每个负时间都有任意远处的非实零点。

这个反模型同时具有热方程、偶对称、正频率测度与零阈值，却没有多重端点零点。它的二原子测度不是 $H_t$ 的光滑算术核，不能据此判定实际 ζ 零点的单重性。$\square$
:::

## 双频反模型中的锐逃逸尺度

上面的定性逃逸还可以量化。仍用同一个 $F$ 与 $\alpha$，令 $0<\tau\le1/100$、$h=\sqrt\tau$。以下为**手工推导，未由 Lean 检查**；常数取便于核对的值，锐性指指数。

::: {.remark #rem-appm-quantitative-heat-escape title="非实零点横向逃至 τ⁻¹ᐟ² 阶，纵向统一缩至 √τ 阶（手工推导）"}
$F(-\tau,\cdot)$ 的每个非实零点 $z=x+iy$ 都满足

$$
|x|>\frac1{2h},\qquad 0<|y|<3h.
$$

而且存在一个单零点 $z_+$ 满足

$$
|\operatorname{Re}z_+|<\frac{5000}{h},\qquad
h<\operatorname{Im}z_+<2h.
$$

因此第一个非实零点的水平位置

$$
R(\tau):=\min\{|\operatorname{Re}z|:F(-\tau,z)=0,\ z\notin\mathbb R\}
$$

存在，并有 $1/(2\sqrt\tau)<R(\tau)<5000/\sqrt\tau$。共轭与偶对称给出其余反射零点。
:::

**所有非实零点的下界。** 除以非零标量 $e^{-\tau}$，所需零点恰为

$$
f_\tau(z)=\cos z+c\cos(\alpha z),\qquad c=e^{\tau/2}>1
$$

的零点。令 $u=|y|>0$，并置

$$
A=\frac{\cosh u}{\cosh(\alpha u)},\qquad
B=\frac{\sinh u}{\sinh(\alpha u)}.
$$

实部、虚部方程分别是 $A\cos x=-c\cos(\alpha x)$、$B\sin x=-c\sin(\alpha x)$。因为 $A\ge1$，且 $\sinh v/v$ 递增使 $B\ge1/\alpha=\sqrt2$，平方相加给出

$$
\begin{aligned}
c^2&=A^2\cos^2x+B^2\sin^2x\ge1+\sin^2x,\\
c^{-2}&=\frac{\cos^2(\alpha x)}{A^2}
          +\frac{\sin^2(\alpha x)}{B^2}
       \le1-\tfrac12\sin^2(\alpha x).
\end{aligned}
$$

于是 $\sin^2x\le e^\tau-1\le2\tau$，且 $\sin^2(\alpha x)\le2(1-e^{-\tau})\le2\tau$。取最邻近的整数相位 $n,m$，使 $r_1=x-\pi n$、$r_2=\alpha x-\pi m$ 均在 $[-\pi/2,\pi/2]$。弦界 $|\sin r|\ge2|r|/\pi$ 给出

$$
|r_1|,|r_2|\le\frac{\pi\sqrt2}{2}h<3h<\frac\pi2.
$$

实部方程使两余弦异号，所以 $n,m$ 奇偶相反。特别地二者不全为零；$\sqrt2$ 的无理性使非零整数 $n^2-2m^2$ 满足

$$
1\le|n^2-2m^2|=2|\alpha n-m|\,|\alpha n+m|.
$$

相位误差给出 $|\alpha n-m|\le(1+\alpha)\sqrt2h/2<3h/2$。另一方面，由 $\pi>3$、$\alpha<3/4$，

$$
2|\alpha n+m|
 \le2(\alpha|n|+|m|)
 \le\frac{4\alpha|x|+6(1+\alpha)h}{\pi}
 <|x|+4h.
$$

若 $|x|\le1/(2h)$，上述整数的绝对值就小于

$$
\frac32h\left(\frac1{2h}+4h\right)
 =\frac34+6\tau\le\frac{81}{100}<1,
$$

矛盾。这是对每个非实零点的界。

**统一的纵向界。** $B/A=\tanh u/\tanh(\alpha u)>1$，故同一平方恒等式还给出 $c\ge A$。$A(u)$ 严格递增，且正项级数给出 $\cosh u-\cosh(\alpha u)\ge u^2/4$。由 $\cosh\alpha<2$，有 $A(1)>1+1/8$；但 $c\le1+\tau\le101/100$，所以 $u<1$。再用 $\cosh(\alpha u)<2$，得到 $A(u)>1+u^2/8$，从而 $u^2<8\tau<9\tau$。这里的 $e^\tau-1\le2\tau$、$e^{\tau/2}-1\le\tau$ 与 $\cosh1<2$ 均可直接由正项级数及几何级数上界得到。

**Pell 相位的有限选择。** 沿用前面的整数递推，令 $r=3+2\sqrt2$、$p=22/7>\pi$。归纳得到

$$
M_k+\sqrt2N_k=r^k,\qquad\delta_k=r^{-k}.
$$

取最小的 $k\ge1$ 使 $\delta_k\le h/(100p)$。因 $\delta_0=1>h/(100p)$，最小性保证

$$
\frac{h}{100pr}<\delta_k\le\frac{h}{100p},\qquad
x_k=2\pi N_k=\frac{\pi}{\sqrt2}(\delta_k^{-1}-\delta_k)
 <\frac{100\pi pr}{\sqrt2h}.
$$

$M_k$ 为奇数，且 $\alpha x_k=\pi(M_k-\delta_k)$，故平移有精确表达式

$$
f_\tau(x_k+w)=g(w):=\cos w-c\cos(\alpha w-\pi\delta_k).
$$

当 $\tau$ 是有理数时，可在 $\mathbb Q(\sqrt2)$ 中精确比较 $\delta_k^2\le\tau/(100p)^2$，无需超越数相等测试。递推步数及所选整数的位数在 $\tau\downarrow0$ 时均为 $O(\log(1/\tau))$。这只给出相位选择，并非已实现的超越零点求值器；一般实数 $\tau$ 在此仍是数学参数。

**矩形 Rouché 证书。** 取闭正方形 $Q$，中心为 $i\sqrt2h$，水平与竖直半宽均为 $h/3$。在边界上，

$$
\frac h3\le|w-i\sqrt2h|<\frac h2,\qquad
|w|<2h,\qquad |v|<2h,\quad v=\alpha w-\pi\delta_k.
$$

比较二次多项式

$$
P(w)=-\frac\tau2-\frac{w^2}4
 =-\frac14(w-i\sqrt2h)(w+i\sqrt2h).
$$

其正虚根在 $Q$ 内，负虚根在外；边界上 $|w+i\sqrt2h|>2h$，所以 $|P(w)|>\tau/6$。记 $E(u)=\cos u-1+u^2/2$。余弦级数的绝对值上界给出

$$
|E(u)|\le\frac{|u|^4\cosh|u|}{24}.
$$

由 $2h\le1/5$，两个余项的双曲余弦上界均小于二。直接展开得

$$
\begin{aligned}
g(w)-P(w)={}&-(c-1-\tau/2)+(c-1)\alpha^2w^2/2\\
 &-c\alpha\pi\delta_kw+c\pi^2\delta_k^2/2+E(w)-cE(v).
\end{aligned}
$$

利用 $c<2$、$c-1\le\tau$、$|\pi\delta_k|<h/100$，右端前四项的模分别不超过 $\tau^2/4$、$\tau^2$、$\tau/25$、$\tau/10000$，最后两个余项的模之和不超过 $4\tau^2$。第一项使用指数余项界 $\tau^2e^{\tau/2}/8\le\tau^2/4$。所以在整个边界上，

$$
|g-P|\le\frac{21}4\tau^2+\frac{401}{10000}\tau
 \le\frac{463}{5000}\tau<\frac\tau{10}<\frac\tau6<|P|.
$$

矩形 Rouché 定理使 $g$ 在 $Q$ 内恰有一个零点，按重数计；它因而单重。平移回来即有

$$
|\operatorname{Re}z_+-x_k|<h/3,\qquad
(\sqrt2-1/3)h<\operatorname{Im}z_+<(\sqrt2+1/3)h.
$$

后式蕴含 $h<\operatorname{Im}z_+<2h$。由 $\pi p<p^2<10$、$r<6$、$\sqrt2>7/5$，

$$
h|\operatorname{Re}z_+|
 <\frac{100\pi pr}{\sqrt2}+\frac\tau3
 <\frac{30000}7+\frac1{300}<5000.
$$

对固定的 $\tau$，纵向界把全部非实零点限制在 $|y|<3h$。又 $f_\tau(0)=1+c>0$，所以它在紧矩形内只有有限个零点。用刚构造的零点限定矩形的水平宽度，再在其中的非空有限非实零点集中取最小值，就得到所述 $R(\tau)$。

**有限高度裕量的意义。** 对每个 $R>0$，整个竖条 $|\operatorname{Re}z|\le R$ 内的零点在

$$
0\le\tau\le\min\left\{\frac1{100},\frac1{4R^2}\right\}
$$

时仍全为实数。反之，当 $R\ge50000$，时间 $\tau=(5000/R)^2\le1/100$ 已在该竖条内产生非实零点。因此这个模型的有限高度逆向稳定裕量恰为 $R^{-2}$ 阶。其来源是二次无理相位的整数下界与 Pell 逼近。改变频率比，可以直接检验这一算术输入为何不能由热方程、偶性或正频率测度替代。

## 哪种算术输入决定逃逸指数？ {#sec-appm-phase-return-escape}

把上一模型的频率比换成任意无理数 $\alpha\in[1/2,3/4]$，记 $\beta=1-\alpha^2$：

$$
F_\alpha(t,z)=e^t\cos z+e^{\alpha^2t}\cos(\alpha z).
$$

它仍联合整、关于 $z$ 为偶函数、保持共轭并满足 $\partial_tF_\alpha=-\partial_z^2F_\alpha$，频率测度仍只有两个正原子。以下继续是**手工推导，未由 Lean 检查**。关键读数是两个相位多快能接近奇偶性相反的整数：

$$
Q_\alpha(\varepsilon)=
\min\{q\in\mathbb Z_{\ge1}:\exists p\in\mathbb Z,\ q+p\text{ 为奇数},\
 |\alpha q-p|\le\varepsilon\},\qquad \varepsilon>0.
$$

**回返存在且必须远行。** 对任意小的 $\eta>0$，将有限多个 $\alpha$ 的整数倍的小数部分装入等长小区间，抽屉原理与必要时同时变号给出整数 $k\ne0,m$，使 $0<\delta=k\alpha-m<\eta$。取 $\eta<1/4$，令 $j$ 为离 $1/(2\delta)$ 最近的正整数；则 $|2j\delta-1|\le\delta$。于是 $q=2jk$ 为非零偶数，$p=2jm+1$ 为奇数，且 $|\alpha q-p|\le\delta$。若 $q<0$，同时改变 $q,p$ 的符号。让 $\eta<\varepsilon$ 即得所需正整数 $q$，良序性给出最小值。反之，任意有限个正整数 $q$ 到允许的整数 $p$ 的距离都有正的最小值，因为 $\alpha$ 无理。因此 $Q_\alpha(\varepsilon)\to\infty$ 当 $\varepsilon\downarrow0$。

非负时间的零点仍全为实单根：时间零沿用前述余弦乘积分解，无理性排除两组零点的交叠；时间 $t>0$ 沿用实虚部与导数的平方和矛盾，只需将 $c$ 改为 $e^{-\beta t}<1$。每个负时间也都有非实零点。固定 $t<0$，令 $c=e^{-\beta t}>1$，取误差趋零的回返 $(q_j,p_j)$，则在每个复 $w$ 紧集上一致有

$$
(-1)^{q_j}e^{-t}F_\alpha(t,\pi q_j+w)
 \longrightarrow L_t(w):=\cos w-c\cos(\alpha w).
$$

函数 $A(u)=\cosh u/\cosh(\alpha u)$ 在 $u>0$ 上从 $1$ 严格增至无穷，因其对数导数为 $\tanh u-\alpha\tanh(\alpha u)>0$。唯一满足 $A(y_t)=c$ 的 $y_t>0$ 给出 $L_t$ 的单零点 $iy_t$，其导数为

$$
L_t'(iy_t)=-i\cosh y_t\bigl(\tanh y_t-\alpha\tanh(\alpha y_t)\bigr)\ne0.
$$

在其周围取半径小于 $y_t/2$、不含其他零点的小圆盘，Rouché 定理把该非实零点转移到充分晚的每次平移。因此实零点时间集仍恰为 $[0,\infty)$，端点零点却全部单重。

**统一的相位夹逼。** 令 $0<\tau\le1/100$、$h=\sqrt\tau$，并定义

$$
R_\alpha(\tau)=\min\{|\operatorname{Re}z|:
 F_\alpha(-\tau,z)=0,\ \operatorname{Im}z\ne0\}.
$$

下面同时证明该最小值存在，以及

$$
\pi Q_\alpha(2h)-\pi h
 <R_\alpha(\tau)
 <\pi Q_\alpha(h/400)+h/3.
$$

每个非实零点还满足 $0<|\operatorname{Im}z|<3h$；右端有一个单零点见证，其虚部介于 $h$ 与 $2h$ 之间。这一区间内的竖直估计不依赖 $\alpha$ 的逼近性质。

先证必要条件。除以 $e^{-\tau}$，置 $f_\tau(z)=\cos z+c\cos(\alpha z)$、$c=e^{\beta\tau}$。在非实零点 $z=x+iy$ 处置 $u=|y|$，并沿用 $A=\cosh u/\cosh(\alpha u)$、$B=\sinh u/\sinh(\alpha u)$。有

$$
\begin{aligned}
A\cos x&=-c\cos(\alpha x),&
B\sin x&=-c\sin(\alpha x),\\
c^2&=A^2\cos^2x+B^2\sin^2x,&
c^{-2}&=\frac{\cos^2(\alpha x)}{A^2}+
 \frac{\sin^2(\alpha x)}{B^2}.
\end{aligned}
$$

由于 $A\ge1$、$B\ge1/\alpha$ 及 $7/16\le\beta\le3/4$，平方和给出

$$
\sin^2x\le\frac{\alpha^2(e^{2\beta\tau}-1)}{\beta}
 \le4\alpha^2\tau,\qquad
\sin^2(\alpha x)\le\frac{1-e^{-2\beta\tau}}{\beta}\le2\tau.
$$

这里用了 $e^v-1\le2v$（$0\le v\le1/50$）。取最近整数相位 $q,p$，使 $r_1=x-\pi q$、$r_2=\alpha x-\pi p$ 落在 $[-\pi/2,\pi/2]$。弦界给出

$$
|r_1|\le\pi\alpha h,\qquad |r_2|\le\pi h/\sqrt2,\qquad
|\alpha q-p|\le(\alpha^2+1/\sqrt2)h<2h.
$$

两相位误差均严格小于 $\pi/2$，实部方程使余弦异号，故 $q+p$ 为奇数。如果 $q=0$，则 $|p|<2h\le1/5$ 迫使 $p=0$，矛盾。同时变号不改变回返条件，因此 $|q|\ge Q_\alpha(2h)$，从而

$$
|x|\ge\pi|q|-|r_1|
 \ge\pi Q_\alpha(2h)-\pi\alpha h
 >\pi Q_\alpha(2h)-\pi h.
$$

又因 $B/A=\tanh u/\tanh(\alpha u)>1$，有 $c\ge A$。正项级数给出 $\cosh u-\cosh(\alpha u)\ge\beta u^2/2$。由 $\cosh\alpha<2$ 得 $A(1)>1+\beta/4$，但 $c\le1+2\beta\tau\le1+\beta/50$，故 $u<1$。此时 $\cosh(\alpha u)<2$，于是 $1+\beta u^2/4<A(u)\le c\le1+2\beta\tau$，得 $u^2<8\tau<9\tau$。

再证充分条件。取正整数 $q$ 与整数 $p$，使 $q+p$ 为奇数且 $|\alpha q-p|\le h/400$。令 $\delta=\pi(\alpha q-p)$，则 $|\delta|<h/100$，且

$$
(-1)^q f_\tau(\pi q+w)=g(w):=\cos w-c\cos(\alpha w+\delta).
$$

取中心 $i\sqrt2h$、水平和竖直半宽均为 $h/3$ 的正方形 $Q$。在边界上有 $|w-i\sqrt2h|\ge h/3$、$|w+i\sqrt2h|>2h$、$|w|<2h$，且 $v=\alpha w+\delta$ 满足 $|v|<2h$。比较多项式

$$
P(w)=-\beta\tau-\frac{\beta w^2}{2}
 =-\frac\beta2(w-i\sqrt2h)(w+i\sqrt2h)
$$

在 $Q$ 内恰有一个零点，且边界满足 $|P|>\beta\tau/3\ge7\tau/48$。置 $E(v)=\cos v-1+v^2/2$，余弦级数给出 $|E(v)|\le |v|^4\cosh|v|/24$。精确展开为

$$
\begin{aligned}
g-P={}&-(c-1-\beta\tau)+(c-1)\alpha^2w^2/2\\
 &+c\alpha\delta w+c\delta^2/2+E(w)-cE(v).
\end{aligned}
$$

用 $c<2$、$c-1\le2\beta\tau$ 及 $2h\le1/5$，前四项与余项之和分别由 $\tau^2$、$4\tau^2$、$\tau/25$、$\tau/10000$、$4\tau^2$ 控制。首项用指数余项界 $\beta^2\tau^2e^{\beta\tau}/2<\tau^2$；最后一组用 $\cosh(2h)<2$。因此在整个边界上，

$$
|g-P|\le9\tau^2+\frac{401}{10000}\tau
 \le\frac{1301}{10000}\tau<\frac7{48}\tau<|P|.
$$

Rouché 定理给出 $Q$ 内恰好一个按重数计的零点，故它单重。平移后得到 $|\operatorname{Re}z-\pi q|<h/3$ 与 $h<\operatorname{Im}z<2h$。取 $q=Q_\alpha(h/400)$ 即得所需上界。竖直界把所有非实零点限制在 $|\operatorname{Im}z|<3h$；再用此见证限制实部，只须在一个紧矩形内取最小值。由于 $f_\tau(0)=1+c>0$，整函数的零点孤立，矩形内只有有限个零点。这就证明最小值存在。回返的发散性同时给出 $R_\alpha(\tau)\to\infty$。

**两个奇偶逼近指数给出完整对数律。** 对整数对 $(p,q)$，令 $\mathcal P_{\mathrm{opp}}$ 表示 $q\ge1$ 且 $p+q$ 为奇数的类，$\mathcal P_{\mathrm{oo}}$ 表示 $p,q$ 都为奇数且 $q\ge1$ 的类。对 $c\in\{\mathrm{opp},\mathrm{oo}\}$ 定义扩展实数

$$
w_c(\alpha)=\sup\{v\ge0:\ \forall N\ge1\ \exists(p,q)\in\mathcal P_c,\
 q>N,\ 0<|\alpha q-p|<q^{-v}\}.
$$

这里不要求分数既约。两个指数均至少为一。相位夹逼恰好给出

$$
\begin{aligned}
\liminf_{\tau\downarrow0}\frac{\log R_\alpha(\tau)}{\log(1/\tau)}
 &=\frac1{2w_{\mathrm{opp}}(\alpha)},\\
\limsup_{\tau\downarrow0}\frac{\log R_\alpha(\tau)}{\log(1/\tau)}
 &=\frac{w_{\mathrm{oo}}(\alpha)}2.
\end{aligned}
$$

约定 $1/\infty=0$、$\infty/2=\infty$。下面给出这一模型结论的完整手工论证。

写 $\alpha=[0;a_1,a_2,\ldots]$，用 $(P_{-1},Q_{-1})=(1,0)$、$(P_0,Q_0)=(0,1)$ 和连分数递推定义收敛子，记 $e_n=|\alpha Q_n-P_n|$。递推与完整商 $A_{n+1}=[a_{n+1};a_{n+2},\ldots]>a_{n+1}$ 给出（$n\ge1$）

$$
\begin{aligned}
P_{n+1}&=a_{n+1}P_n+P_{n-1},\\
Q_{n+1}&=a_{n+1}Q_n+Q_{n-1},\\
P_nQ_{n-1}-P_{n-1}Q_n&=(-1)^{n-1},\\
\alpha&=\frac{P_nA_{n+1}+P_{n-1}}{Q_nA_{n+1}+Q_{n-1}},\\
e_n&=\frac1{Q_nA_{n+1}+Q_{n-1}}<\frac1{Q_{n+1}},\\
e_{n-1}&=A_{n+1}e_n,\qquad
 e_{n-1}Q_n+e_nQ_{n-1}=1.
\end{aligned}
$$

行列式恒等式由递推归纳，$\alpha$ 的表达式由连分数尾部代入，误差恒等式由两者相减得到；有符号误差交替。除最初 $Q_0=Q_1=1$ 外，分母严格增加并趋于无穷，因此 $e_n$ 严格下降至零。行列式模二非零，故相邻向量不可能都为奇／奇；若两者都为异奇偶，则它们的模二向量不同。于是有无穷多个异奇偶收敛子，给出 $w_{\mathrm{opp}}\ge1$。若奇／奇收敛子无穷多，同理有 $w_{\mathrm{oo}}\ge1$；否则，对充分大的 $n$，相邻收敛子之和 $(P,Q)=(P_n+P_{n+1},Q_n+Q_{n+1})$ 为奇／奇，且

$$
|\alpha Q-P|=|e_n-e_{n+1}|<\frac1{Q_{n+1}}<\frac2Q.
$$

对每个 $v<1$，最终 $2/Q<Q^{-v}$，也就得到 $w_{\mathrm{oo}}\ge1$；这并未声称这些和满足误差小于 $1/Q$。

先求快速回归的下极限。若 $w_{\mathrm{opp}}<\infty$，对任意 $v>w_{\mathrm{opp}}$，充分大分母的每个异奇偶对均有 $|\alpha q-p|\ge q^{-v}$。因 $Q_\alpha(\varepsilon)\to\infty$，其最小回归最终满足 $Q_\alpha(\varepsilon)^{-v}\le\varepsilon$，故对数比值下极限至少为 $1/v$。反向，对每个 $0<v<w_{\mathrm{opp}}$，有趋于无穷的异奇偶分母 $q_j$，使 $d_j=|\alpha q_j-p_j|<q_j^{-v}$。于是 $d_j\to0$、$Q_\alpha(d_j)\le q_j$，给出对数比值下极限至多为 $1/v$。利用逼近性质对 $v$ 的向下封闭性，再令 $v$ 趋于相应上确界，得到

$$
\liminf_{\varepsilon\downarrow0}
 \frac{\log Q_\alpha(\varepsilon)}{\log(1/\varepsilon)}
 =\frac1{w_{\mathrm{opp}}(\alpha)}.
$$

若 $w_{\mathrm{opp}}=\infty$，后半论证适用于任意有限 $v>0$，结合比值最终非负即得零。

延迟回归来自另一奇偶类。取任意奇数 $P,Q$，其中 $Q>0$，记 $d=|\alpha Q-P|>0$。对每个异奇偶回归 $(p,q)$，$Pq-pQ$ 是非零奇整数。若其误差至多 $1/(2Q)$，则

$$
1\le|Pq-pQ|\le qd+Q|\alpha q-p|\le qd+\frac12,
\qquad
Q_\alpha\!\left(\frac1{2Q}\right)\ge\frac1{2d}.
$$

对每个 $0<v<w_{\mathrm{oo}}$，取无界分母的奇／奇逼近 $d<Q^{-v}$，在 $\varepsilon=1/(2Q)$ 上得到对数比值下界 $(v\log Q-\log2)/(\log Q+\log2)$。故回归比值的上极限至少为 $w_{\mathrm{oo}}$，包括无穷情形。

还需控制每个充分小容限。设 $w_{\mathrm{oo}}<\infty$，取 $v>w_{\mathrm{oo}}\ge1$。充分大分母的每个奇／奇对均有误差至少 $Q^{-v}$。对小 $\varepsilon>0$，选首个满足 $e_n\le\varepsilon<e_{n-1}$ 的收敛子。恒等式给出 $Q_n<1/e_{n-1}<1/\varepsilon$。若 $(P_n,Q_n)$ 为异奇偶，它本身就是合格回归；若为奇／奇，则下一收敛子必为异奇偶，且 $e_{n+1}<e_n\le\varepsilon$。因此这两个情形分别给出

$$
\begin{aligned}
Q_\alpha(\varepsilon)&\le Q_n<\varepsilon^{-1}
 \le\varepsilon^{-v},\\
Q_\alpha(\varepsilon)&\le Q_{n+1}<e_n^{-1}
 \le Q_n^v<\varepsilon^{-v}.
\end{aligned}
$$

这覆盖全部充分小容限。令 $v\downarrow w_{\mathrm{oo}}$，回归比值上极限便恰为 $w_{\mathrm{oo}}$。把奇／奇收敛子误当作合格回归，会错误地抹去上述延迟。

最后，从相位夹逼与回归发散性，对充分小 $h$ 有

$$
\frac\pi2Q_\alpha(2h)<R_\alpha(h^2)
 <4Q_\alpha(h/400).
$$

把容限或函数值乘固定正常数，不改变相对于 $\log(1/h)$ 的上下极限：$\log(1/(ch))/\log(1/h)\to1$，而固定加法常数除以 $\log(1/h)$ 趋零。这同样适用于零下极限与无穷上极限。再用 $\log(1/h^2)=2\log(1/h)$，即得两条所述热逃逸公式。

普通无理性指数 $\mu(\alpha)$ 用 $|\alpha-p/q|<q^{-\mu}$ 定义，满足

$$
\mu(\alpha)=1+\max\{w_{\mathrm{opp}}(\alpha),w_{\mathrm{oo}}(\alpha)\}.
$$

事实上，两奇偶类中的约分只除去奇公因子，保留其类别并改善固定正指数的逼近界。反过来，普通逼近可先约分；趋零误差不可能只来自有限个有界分母的既约分数。每个既约对至少一项为奇数，故属于上述两类之一；对每个指数，无穷多个逼近中至少一类无穷多。再将误差乘以 $q$，便得到等式。特别地，$\mu=2$ 强制两个奇偶指数均为一，热逃逸的完整对数极限为 $1/2$；它并不提供处处成立的两个固定正比较常数。前面的 Pell 证明给出的是更强的统一常数界。

**两种逃逸指数能否独立指定？** 前面的公式把解析问题化成了两个奇偶类的逼近问题。下一构造说明两类之间没有隐藏的指数约束；后面的具体例子则保留比对数指数更强的一致常数与显式见证时间。

::: {.remark #rem-appm-attainable-escape-spectrum title="双频热模型的完整逃逸指数谱（手工推导）"}
记前述热逃逸比值的下极限与上极限为 $L(\alpha)$、$U(\alpha)$。则

$$
\{(L(\alpha),U(\alpha)):\alpha\in[1/2,3/4]\setminus\mathbb Q\}
 =[0,1/2]\times[1/2,\infty].
$$

第二个区间包含无穷。更强地，每个指定的指数对，都在 $(1/2,3/4)$ 的每个非空开子区间内由连续统多个频率实现。所有这些模型仍有全单重的端点谱与前述统一竖直界。本结论为**手工推导，未由 Lean 检查**，不对实际 $\xi$ 热核给出逃逸率。
:::

**只需控制收敛子。** 沿用 $P_n,Q_n,e_n,A_{n+1}$，令 $c(n)$ 记录收敛子的奇偶类；$Q_n>1$ 时令 $b_n=-\log e_n/\log Q_n$。对类 $c$，令 $B_c$ 为该类指标上 $b_n$ 的上极限；若该类只有有限个指标，约定 $B_c=1$。我们先证明

$$
w_c(\alpha)=\max\{1,B_c\},\qquad
\frac1{(a_{n+1}+2)Q_n}<e_n<\frac1{a_{n+1}Q_n}.
$$

误差界由 $a_{n+1}<A_{n+1}<a_{n+1}+1$ 与 $Q_{n-1}\le Q_n$ 得到。为排除未记录的特别好逼近，先证：$0<q<Q_{n+1}$ 时 $|\alpha q-p|\ge e_n$。相邻收敛向量是整数幺模基，故可写 $(p,q)=r(P_n,Q_n)+s(P_{n-1},Q_{n-1})$，其中 $r,s$ 为整数。若误差小于 $e_n$，交替误差给出 $|r-sA_{n+1}|<1$。$s=0$ 时 $q>0$ 迫使 $r\ge1$；$r=0$ 或两者异号也都不可能满足此式。两者同负与 $q>0$ 矛盾，所以 $r,s\ge1$。由整性及 $A_{n+1}>a_{n+1}$ 得 $r\ge sa_{n+1}$，因而 $q\ge sQ_{n+1}$，矛盾。

对充分大的 $q$，取 $Q_n\le q<Q_{n+1}$。若 $e=|\alpha q-p|<1/(2q)$，上面的下界给出

$$
|pQ_n-P_nq|\le Q_ne+qe_n\le(Q_n+q)e<1.
$$

整数行列式必为零，故 $(p,q)=d(P_n,Q_n)$，其中 $d\ge1$ 为整数。若原对属于任一允许的奇偶类，$d$ 必为奇数，且保留该类。对每个 $v>1$，满足 $e<q^{-v}$ 的充分大分母因此都来自同类收敛子，并且

$$
e_n<d^{-v-1}Q_n^{-v}\le Q_n^{-v}.
$$

若这些逼近的分母无界，其收敛子分母也必无界：否则只有有限个正误差 $e_n$，而 $de_n$ 不可能趋零。故 $v>\max\{1,B_c\}$ 时不可能有无界分母的此类逼近。反向，若该类指标无穷多，同类收敛子本身给出每个 $0\le v<B_c$ 的逼近；前面已证的 $w_c\ge1$ 处理端点及有限指标情形。这证明了所需等式，也覆盖无穷上极限。

**奇数尾部轮流访问三个状态。** 任取一个有限连分数前缀，使其末分母大于一。以后的部分商全部选为奇数。模二收敛向量为 $(0,1),(1,0),(1,1)$ 之一，相邻两者不同；奇数部分商使递推变成

$$
v_{n+1}=v_n+v_{n-1}\pmod2.
$$

任意相邻状态 $u,v$ 之后依次为 $u+v,u,v,u+v,\ldots$。因此尾部每三步恰有一个奇／奇指标、两个异奇偶指标；部分商的大小不改变这个次序。

独立指定 $W,V\in[1,\infty]$，目标分别为 $w_{\mathrm{opp}}=W$、$w_{\mathrm{oo}}=V$。在每个尾部指标 $n$，若该类目标有限，令 $T_n$ 等于此目标；若为无穷，令 $T_n=n+2$。令 $k_n$ 为不小于 $Q_n^{T_n-1}$ 的最小正奇整数，自由选取 $\eta_n\in\{0,1\}$，并置

$$
a_{n+1}=k_n+2\eta_n,\qquad
Q_n^{T_n-1}\le a_{n+1}<Q_n^{T_n-1}+4.
$$

这递归定义了一个无限简单连分数。相邻收敛子的严格交替夹逼区间长度为 $1/(Q_nQ_{n+1})\to0$，得到极限 $\alpha$，且 $0<|\alpha-P_n/Q_n|<1/(Q_nQ_{n+1})$。若极限为有理数 $A/B$，该非零距离至少为 $1/(BQ_n)$，与 $Q_{n+1}\to\infty$ 矛盾。因此极限是无理数。

对目标为有限 $S\ge1$ 的类，误差界直接给出

$$
S<b_n<S+\frac{\log(1+6/Q_n^{S-1})}{\log Q_n}
 \le S+\frac{\log7}{\log Q_n}.
$$

所以该类上 $b_n\to S$，包括 $S=1$；此时部分商仅为 $1$ 或 $3$。对目标无穷的类，同样得到 $b_n>n+2$。两个类各有无穷多个指标，于是收敛子公式证明 $w_{\mathrm{opp}}=W$、$w_{\mathrm{oo}}=V$，互不附加约束。

**局部实现与指数谱。** 若两个二进制选择序列第一次在某位不同，它们先前的分母和 $k_n$ 相同，下一部分商却相差二。无理数的无限简单连分数可由反复取整、取倒数唯一恢复，故不同序列给出不同频率。这就在每个固定前缀的柱集内给出连续统多个频率。为把柱集放在指定开区间 $I\subset(1/2,3/4)$ 内，取 $I$ 中一个无理数的充分长前缀。其柱集端点为

$$
\frac{P_n}{Q_n},\qquad
\frac{P_n+P_{n-1}}{Q_n+Q_{n-1}},\qquad
\text{直径}=\frac1{Q_n(Q_n+Q_{n-1})}\longrightarrow0.
$$

所选无理数在柱集内部，故最终整个闭柱集都在 $I$ 内；在此之后才开始奇数尾部构造即可。对有限有理目标 $S-1=r/s\ge0$，选择 $k_n$ 的比较可精确写为 $k_n^s\ge Q_n^r$。因而有理有限目标与无穷目标配合可计算的二进制序列，给出可计算频率；一般实目标只作存在性断言，不声称统一可计算性或有效复杂度。

最后取 $W=1/(2L)$（$L=0$ 时取无穷）、$V=2U$，代入前述解析逃逸公式，得到所述整个矩形；反向包含关系来自两个奇偶指数均至少为一。即使固定普通无理性指数 $\mu=1+M$，其完整可达谱仍由

$$
\max\left\{\frac1{2L},2U\right\}=M
$$

精确刻画，其中 $1/0=\infty$。有限 $M$ 时这是矩形的两条边；$M=\infty$ 时是 $L=0$ 或 $U=\infty$。普通指数仅保留两个独立奇偶机制的最大值。

**哪一种逃逸行为是典型的？** 每个指数对在每个开区间都出现连续统多次，并不说明它们在测度或范畴意义下同样常见。相反，这两种“典型”恰好选出矩形中相反的角。

::: {.remark #rem-appm-typical-escape-laws title="测度与范畴选出相反的逃逸律（手工推导）"}
令 $I=(1/2,3/4)$，保留上述 $L(\alpha),U(\alpha)$，并定义

$$
\begin{aligned}
A&=\{\alpha\in I\setminus\mathbb Q:(L(\alpha),U(\alpha))=(1/2,1/2)\},\\
G&=\{\alpha\in I\setminus\mathbb Q:(L(\alpha),U(\alpha))=(0,\infty)\}.
\end{aligned}
$$

下表的稠密性、范畴与测度均相对于 $I$；维数结论在每个非空开子区间内都成立。

| 频率集 | 勒贝格测度 | Baire 范畴 | Hausdorff 维数 |
| --- | --- | --- | --- |
| $A$ | 满测度 | 稠密而第一纲 | $1$ |
| $G$ | 零测度 | 稠密 $G_\delta$，余第一纲 | $0$ |

每个这样的子区间内，$G$ 仍有连续统多个点。固定 $\alpha\in A$ 时，$R_\alpha(\tau)=\tau^{-1/2+o(1)}$。固定 $\alpha\in G$ 时，逃逸仍趋无穷，但每个最终幂次下包络 $c\tau^{-a}$ 与最终幂次上包络 $C\tau^{-b}$ 都失败，其中 $a,b,c,C>0$。这是**手工推导，未经 Lean 检查**；典型性针对模型的频率参数，不针对时间或实际黎曼零点的分布。
:::

**同一个尾部覆盖控制测度与维数。** 对 $v\ge1$、$q\ge2$，记

$$
\begin{aligned}
B_q(v)&=I\cap\bigcup_{p=0}^{q}
 (p/q-q^{-v-1},p/q+q^{-v-1}),\\
E(v)&=\bigcap_{N\ge2}\bigcup_{q\ge N}B_q(v).
\end{aligned}
$$

若 $\alpha\in I$ 满足 $|\alpha q-p|<q^{-v}$，则 $p\in\{0,\ldots,q\}$：误差小于一，而 $q/2<\alpha q<3q/4$。所以任一奇偶类中的无界分母逼近都属于这个不限制奇偶、也不要求既约的覆盖。第 $q$ 层至多有 $q+1$ 个直径 $2q^{-v-1}$ 的区间。每个分母尾部均覆盖 $E(v)$，故 $v>1$ 时

$$
\operatorname{Leb}^*(E(v))
 \le4\sum_{q\ge N}q^{-v}
 \le\frac{4(N-1)^{1-v}}{v-1}\longrightarrow0.
$$

这里用递减幂函数的积分比较。更一般地，若 $s>0$ 且 $s(v+1)>2$，同一覆盖的最大直径至多为 $2N^{-v-1}\to0$，而直径的 $s$ 次幂之和满足

$$
2^{s+1}\sum_{q\ge N}q^{1-s(v+1)}
 \le\frac{2^{s+1}(N-1)^{2-s(v+1)}}{s(v+1)-2}
 \longrightarrow0.
$$

因而 $E(v)$ 的 $s$ 维 Hausdorff 测度为零，$\dim_H E(v)\le2/(v+1)$。这里仅用 Hausdorff 测度的直径覆盖定义，固定归一化不影响零集或维数。

从 $I$ 删去有理数和所有 $E(1+1/m)$（$m\ge1$），余集具有满测度。对其中每个 $\alpha$，任一 $w_c>1$ 都可取 $1+1/m<w_c$；逼近性质对指数向下封闭，会迫使 $\alpha\in E(1+1/m)$，矛盾。前面已证明两个奇偶指数均至少为一，故余集上两者都等于一，相位转移公式给出 $L=U=1/2$。反过来，这个指数对也迫使两者都为一。逼近条件是开区间的可数并、交，再与无理数集相交；用这些可数阈值测试指数，亦知 $A$ 可测。于是 $A$ 满测度，且在每个非空开子区间内稠密。有限上下极限相等意味着对每个 $\delta>0$，存在依赖于 $\alpha,\delta$ 的阈值，使

$$
\tau^{-1/2+\delta}<R_\alpha(\tau)<\tau^{-1/2-\delta}
$$

对所有充分小的 $\tau>0$ 成立。不声称阈值在频率上一致，也不声称指数恰为 $1/2$ 时存在固定比较常数。任一开子区间与 $A$ 的交集有正测度，因此维数为一：直径至多为 $\epsilon$ 的覆盖，其 $s$ 次幂总成本（$0<s<1$）至少为 $\epsilon^{s-1}$ 乘该正外测度，令 $\epsilon\downarrow0$，再用实直线的维数上界即可。

**两种奇偶条件必须分别证明稠密。** 对 $c\in\{\mathrm{opp},\mathrm{oo}\}$ 以及正整数 $k,N$，令

$$
O_c(k,N)=I\cap
 \bigcup_{\substack{(p,q)\in\mathcal P_c\\q>N,\ q\ge2}}
 (p/q-q^{-k-1},p/q+q^{-k-1}).
$$

这些集合相对开且稠密。给定 $I$ 内任一开区间及其中点 $x$，对异奇偶类取任意充分大的偶数 $q$，对奇奇类取任意充分大的奇数 $q$；两种情形都取最接近 $qx$ 的奇数 $p$。于是 $|p/q-x|\le1/q$，充分大的分母使中心 $p/q$ 落入所给区间，且中心属于上述正半径开区间。这不需要分数既约。

无理数集本身是逐一删去有理单点所得的稠密 $G_\delta$。Baire 定理遂说明

$$
G_0=(I\setminus\mathbb Q)\cap
 \bigcap_{\substack{c\in\{\mathrm{opp},\mathrm{oo}\}\\k,N\ge1}}O_c(k,N)
$$

是稠密 $G_\delta$ 且余第一纲。无理性保证误差严格为正；交集恰好表示每一奇偶类的每个正整数指数都容许无界分母逼近。因此 $G_0=\{w_{\mathrm{opp}}=w_{\mathrm{oo}}=\infty\}=G$，不是仅仅得到 $G$ 的某个余第一纲子集。$G$ 与满测度的 $A$ 不交，故为零测度；$A\subset I\setminus G$，故为第一纲。对每个整数 $k\ge1$ 都有 $G\subset E(k)$；给定 $s>0$，取 $s(k+1)>2$，上述尾部覆盖便给出 $\dim_H G=0$。

维数为零并不意味着可数。为明确局部基数，枚举定义 $G$ 的稠密开集为 $V_1,V_2,\ldots$，在指定开子区间内选一个非退化闭区间。每一步，在每个已有区间的内部与下一个 $V_n$ 的交集中，选两个不交的非退化闭子区间，使第 $n$ 层长度至多 $2^{-n}$。稠密与开放保证始终可选。每个无限二进制序列确定唯一嵌套极限点，属于全部 $V_n$；不同序列由不交兄弟区间分离。因此 $G$ 在该子区间内有连续统多个点。

同一覆盖还给出各个精确热指数层的上界。若 $w_c\ge M>1$，则对每个 $1<v<M$ 都有 $\alpha\in E(v)$；令 $v\uparrow M$ 得维数至多 $2/(M+1)$。两个奇偶类集合的并的维数至多为各自上界的最大值。因此，对可达的 $(\ell,u)$，令 $M=\max\{1/(2\ell),2u\}$，便有

$$
\dim_H\{\alpha\in I\setminus\mathbb Q:
 (L(\alpha),U(\alpha))=(\ell,u)\}
 \le\frac2{1+M}.
$$

约定 $\ell=0$ 或 $u=\infty$ 时右侧为零；$M=1$ 时直接用环境维数上界一。规则层达到维数一；对其余有限层，这里没有证明相应下界，不声称完整的维数谱。

最后，固定 $\alpha\in G$。下极限为零意味着对每个 $\delta>0$ 都有任意小的时间使 $R_\alpha(\tau)<\tau^{-\delta}$；上极限为无穷意味着对每个 $B>0$ 都有任意小的时间使 $R_\alpha(\tau)>\tau^{-B}$，两者不必是同一组时间。分别取 $\delta=a/2$、$B=b+1$，再令时间足够小，便分别违反任意指定的 $c\tau^{-a}$ 下包络与 $C\tau^{-b}$ 上包络。这与逃逸趋无穷及所有非实零点的竖直 $O(\sqrt\tau)$ 界相容。下面的具体频率则保留了这种典型性分类没有给出的显式见证时间与常数。

**一个固定的可计算反例。** 令

$$
\alpha_*=\frac12+\sum_{k=3}^\infty2^{-2k!},\qquad
q_n=2^{2n!},\qquad
\frac{p_n}{q_n}=\frac12+\sum_{k=3}^n2^{-2k!},\qquad
\tau_n=q_n^{-n}\quad(n\ge3).
$$

分子 $p_n$ 为奇数：最后一项贡献 $1$，之前各项的分子均为偶数；$q_n$ 为偶数。指数 $2k!$ 的相邻增量至少为二，故尾项的几何级数控制给出

$$
0<\alpha_*-\frac{p_n}{q_n}
 <2q_n^{-(n+1)},\qquad
0<\alpha_*q_n-p_n<2q_n^{-n}=2\tau_n.
$$

同一尾界给出有效的有理逼近算法，并使 $1/2<\alpha_*<1/2+2\cdot2^{-12}<3/4$。若 $\alpha_*=a/b$ 为有理数（$b>0$），其与 $p_n/q_n$ 的正差至少为 $1/(bq_n)$，上界却迫使 $q_n^n<2b$ 对所有 $n$ 成立，矛盾。因此 $\alpha_*$ 是一个固定的可计算无理数。

置 $h_n=\sqrt{\tau_n}=2^{-nn!}\le2^{-18}$，有 $800h_n<1$，从而 $|\alpha_*q_n-p_n|<2h_n^2<h_n/400$。上述见证在每个 $\tau_n$ 都适用。对每个固定的 $\varepsilon>0$，

$$
0\le R_{\alpha_*}(\tau_n)\tau_n^\varepsilon
 <\pi q_n^{1-n\varepsilon}
   +\frac13q_n^{-n(\varepsilon+1/2)}
 \longrightarrow0.
$$

例如，当 $n\varepsilon\ge2$ 时，首项至多为 $\pi/q_n$，两项都趋零。因此不存在 $c>0,\varepsilon>0$ 使 $R_{\alpha_*}(\tau)\ge c\tau^{-\varepsilon}$ 对所有充分小的 $\tau>0$ 成立。这只否定最终一致的幂次下界，不声称每个小时间都有同样的上界。该单一模型仍有 $R_{\alpha_*}(\tau)\to\infty$、统一竖直收缩以及全单重的端点谱。

**普通无理性指数还遗漏了什么？** 上述 $p_n$ 为奇数而 $q_n$ 为二的幂，故分数既约；误差界使 $\alpha_*$ 成为 Liouville 数，即对每个 $N>0$ 都有任意大分母的既约分数满足 $0<|\alpha_*-p/q|<q^{-N}$。其普通无理性指数为无穷大。下面构造另一个具有相同普通无理性指数的固定频率，热逃逸行为却相反。关键是极好逼近落在哪个奇偶类中。以下仍为**手工推导，未经 Lean 检查**。

::: {.remark #rem-appm-parity-liouville-escape title="同为 Liouville 频率，不同的热逃逸指数（手工推导）"}
存在可计算的 Liouville 数 $\alpha_\dagger\in(2/3,3/4)$，使对所有 $0<\tau\le1/100$，

$$
R_{\alpha_\dagger}(\tau)>\frac{\pi}{32\sqrt\tau},\qquad
\begin{aligned}
\liminf_{\tau\downarrow0}\frac{\log R_{\alpha_\dagger}(\tau)}{\log(1/\tau)}&=\frac12,\\
\limsup_{\tau\downarrow0}\frac{\log R_{\alpha_\dagger}(\tau)}{\log(1/\tau)}&=\infty.
\end{aligned}
$$

而上面的 $\alpha_*$ 满足同一对数比值的下极限为零。因此普通无理性指数不能决定热逃逸的下对数指数。这两个模型都具有全单重的端点谱与统一的竖直 $O(\sqrt\tau)$ 界。
:::

**显式连分数。** 令 $\alpha_\dagger=[0;a_1,a_2,\ldots]$，以如下递推同时定义系数与收敛分数：

$$
\begin{aligned}
&(p_{-1},q_{-1})=(1,0),\qquad(p_0,q_0)=(0,1),\qquad a_1=1,\quad a_2=2,\\
&a_n=\begin{cases}2,&n\ge3\text{ 为奇数},\\2q_{n-1}^{\,n-1},&n\ge4\text{ 为偶数},\end{cases}\\
&p_n=a_np_{n-1}+p_{n-2},\qquad q_n=a_nq_{n-1}+q_{n-2}\quad(n\ge1).
\end{aligned}
$$

定义 $a_n$ 时所需的 $q_{n-1}$ 已算出。前五个分数为 $0/1,1/1,2/3,5/7,3432/4805$。递推归纳给出

$$
p_nq_{n-1}-p_{n-1}q_n=(-1)^{n-1}.
$$

故每个分数既约，相邻分数的距离为 $1/(q_nq_{n+1})$。分母从 $n=1$ 起严格递增且趋于无穷；每个新分数严格落在前两个之间，偶下标分数递增、奇下标分数递减。嵌套区间长度趋零，其公共极限严格位于每对相邻分数之间，因为后续两侧的分数已严格进入该区间。因此

$$
0<\left|\alpha_\dagger-\frac{p_n}{q_n}\right|
 <\frac1{q_nq_{n+1}}\quad(n\ge1),\qquad
\frac23<\alpha_\dagger<\frac57<\frac34.
$$

若极限为 $A/B$，它与各收敛分数的非零距离至少为 $1/(Bq_n)$，与 $q_{n+1}>B$ 时的上界矛盾。因此极限无理。计算嵌套有理区间直到长度小于给定有理容差，便得到有效逼近算法；这里不声称可行的复杂度界。

从 $n=2$ 起所有 $a_n$ 均为偶数，故模二递推给出：偶下标的 $p_n$ 为偶数，奇下标的 $p_n$ 为奇数，而所有 $n\ge0$ 的 $q_n$ 都为奇数。对每个奇数 $n\ge3$，

$$
q_{n+1}>2q_n^{n+1},\qquad
0<\left|\alpha_\dagger-\frac{p_n}{q_n}\right|
 <\frac1{2q_n^{n+2}}.
$$

这证明 $\alpha_\dagger$ 为 Liouville 数，但这些极好逼近的分子、分母同为奇数。

**异奇偶类的统一下界。** 对任意整数 $p$ 与正整数 $q$，若 $p+q$ 为奇数，则

$$
|\alpha_\dagger q-p|>\frac1{12q}.
$$

为证此式，取唯一奇数 $n\ge1$ 使 $q_n\le2q<q_{n+2}$，置 $A=q_{n+1}$、$B=q_{n+2}=2A+q_n<3A$。对任一奇下标 $k$，整数 $p_kq-pq_k$ 为奇数，故其绝对值至少为一；不需要 $p/q$ 既约。三角不等式给出

$$
|\alpha_\dagger q-p|\ge\frac1{q_k}
 -q\left|\alpha_\dagger-\frac{p_k}{q_k}\right|.
$$

若 $q\le A/2$，取 $k=n$，右端严格大于 $1/q_n-q/(q_nA)\ge1/(2q_n)\ge1/(4q)$。若 $q>A/2$，取 $k=n+2$；由 $q<B/2$、$q_{n+3}>B$ 与 $B<3A<6q$，右端严格大于 $1/B-q/B^2>1/(2B)>1/(12q)$。两种情况覆盖全部分母。这不是对所有有理逼近的统一坏逼近界，因而与 Liouville 性不矛盾。

于是 $Q_{\alpha_\dagger}(2h)>1/(24h)$。相位夹逼给出

$$
R_{\alpha_\dagger}(\tau)>\frac\pi{24h}-\pi h
 >\frac\pi{32h},\qquad h^2=\tau\le\frac1{100}<\frac1{96}.
$$

**用通用律读出两个例子。** 统一异奇偶下界排除了所有大于一的异奇偶指数；结合通用下界，得 $w_{\mathrm{opp}}(\alpha_\dagger)=1$。奇数下标的误差界则给出 $w_{\mathrm{oo}}(\alpha_\dagger)=\infty$。两条通用公式立即给出所述下极限 $1/2$ 与上极限无穷大；后者还排除每个最终成立的幂次上界 $C\tau^{-M}$（$C,M>0$），因为这种界会迫使对数比值上极限至多为 $M$。前面对全部小时间成立的 $\pi/32$ 下界仍是另外保留的更强结论。对 $\alpha_*$，异奇偶截断的误差给出 $w_{\mathrm{opp}}(\alpha_*)=\infty$，因此下极限为零；这里未指定它的上极限。

还可保留明确的见证时间。对偶数 $n\ge4$ 令 $u_n=(400/q_n)^2$；有 $0<u_n<1/100$，异奇偶收敛子满足误差小于 $1/q_n=\sqrt{u_n}/400$，相位夹逼给出第一条界。对奇数 $n\ge3$ 令 $v_n=1/(64q_n^2)$。若异奇偶回归误差至多 $1/(4q_n)=2\sqrt{v_n}$，奇行列式给出 $1<1/4+q/q_{n+1}$，故 $Q_{\alpha_\dagger}(2\sqrt{v_n})>3q_{n+1}/4$。再用相位夹逼与 $q_{n+1}>2q_n^{n+1}$，得到

$$
\begin{aligned}
R_{\alpha_\dagger}(u_n)&<\frac{401\pi}{\sqrt{u_n}},\\
R_{\alpha_\dagger}(v_n)&>\frac{3\pi q_{n+1}}4-\frac\pi{8q_n}
 >\pi q_n^{n+1}.
\end{aligned}
$$

两个子列均趋零；因而对每个固定 $M>0$，沿奇数下标有 $R_{\alpha_\dagger}(v_n)v_n^M>\pi64^{-M}q_n^{n+1-2M}\to\infty$。这些明确时间与常数比单独的对数极限携带更多信息。

二次无理数模型的逃逸指数需要额外的算术输入；即使普通无理性指数相同，相位回归的奇偶限制仍会改变答案。下面转回实际 $H_t$：这里的两原子模型及其任何逃逸速率均未被证明适用于算术核。

## 实际 ζ 热流：什么必须逃出有界区域？

沿用 [@rem-ch34-heat-flow-strip] 的 $H_t$ 与核 $\Phi$。对 $u\ge0$，从 $n=1$ 项中提取指数因子后，其余求和由一个收敛的多项式权重级数控制，故存在 $C>0$ 使

$$
|\Phi(u)|\le C\exp(9u-\pi e^{4u}).
$$

在每个复 $(t,z)$ 紧集上，任意阶被积函数导数都由某个 $u$ 的多项式乘以 $\exp(Tu^2+(Z+9)u-\pi e^{4u})$ 控制，其中 $T,Z$ 为相应模长上界。该函数可积，故可逐次对积分求导，得到联合整性、共轭对称性与 $\partial_tH=-\partial_z^2H$。

由 $H_0(z)=\frac18\xi(\frac12+iz/2)$，非平凡零点 $\rho=\frac12+i\gamma$ 对应 $a=2\gamma$，且

$$
H_0'(a)=\frac{i}{16}\xi'(\rho).
$$

在临界带内，$\xi(s)=\frac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)$ 中乘在 ζ 上的因子全纯且非零，仿射换元的导数也非零，所以重数保持。冻结定理 [@conj-riemann-hypothesis] 给出实零点位置；$\xi'(\rho)\ne0$ 仍是额外的单重性问题。

把冻结的 RH 与 Rodgers–Tao 的文献结果（*Forum Math. Pi* **8**, e6, 2020，DOI [10.1017/fmp.2020.6](https://doi.org/10.1017/fmp.2020.6)，第 1 节）合用，得到 $\Lambda=0$。它与假定单重后得到的紧集结论分别是

$$
\begin{aligned}
\Lambda=0&\ \Longrightarrow
 \forall t<0\ \exists z\notin\mathbb R:\ H_t(z)=0,\\
\text{simplicity}&\ \Longrightarrow
 \forall R>0\ \exists\epsilon_R>0\ \forall t\in(-\epsilon_R,0):\\
&\hspace{22mm} H_t(z)=0,\ |z|\le R\ \Longrightarrow\ z\in\mathbb R.
\end{aligned}
$$

两者可以同时成立。具体而言，**若** $H_0$ 所有零点均单重，则对任意 $t_n<0$ 趋于零，以及在各时刻任取的非实零点 $z_n$，都有 $|z_n|\to\infty$。给定 $R$，最终 $|t_n|<\epsilon_R$，因而每个这样的 $z_n$ 都在半径 $R$ 的圆外。这没有给出逃逸速率，也没有给出与 $R$ 无关的正时间裕量。

反过来，若存在 $t_n\to0$ 及对应的非实零点，其中 $z_n$ 有有界子列，再取收敛子列 $z_n\to a$。连续性给出 $H_0(a)=0$，RH 使 $a$ 为实数。若此零点单重，局部唯一的实时间延拓将排除附近的非实零点，矛盾。因此这种有界聚集会检出一个多重初始零点；$\Lambda=0$ 本身并未提供这种聚集。实际 ζ 零点的单重性继续保持开放。
