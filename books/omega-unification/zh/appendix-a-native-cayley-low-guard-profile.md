# Cayley 最低守卫支的精确曲线

`MODEL / ARGUED`。Cayley 最低守卫支在每个相对角度余量下都有精确的极限标量间距。这个值由一个参数给出，达到最小值的恰有 96 个正向标架。它们求解了带守卫比较中最低支的变分问题。 [带守卫的 Cayley 比较](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)

## 精确曲线与最小化标架 {#ou-native-cayley-low-guard-exact-profile}

设 $M\ge m$ 是 $B\in SO(3)$ 某行在前两列的两个绝对值。令 $\kappa=\sqrt{3/5}$，对 $0\le a\le\kappa$ 定义 $f(a)=\min_B\max_{\rm rows}(M-a\sqrt{1-m^2})_+$。对 $p\in[2/3,3/4]$ 置

$$
q=1-p,\qquad c=\sqrt{2pq},\qquad D=\sqrt{1-q^2},\qquad E=\sqrt{1-c^2}.
$$

方程 $p-aD=c-aE$ 有唯一的 $p$，其共同值为 $f(a)$。等价地，曲线的参数式为 $a=(p-c)/(D-E)$ 和 $f=(cD-pE)/(D-E)$。最小化标架前三行在前两列的绝对值对，按任意行序排列，是 $(p,q),(c,c),(q,p)$。$(c,c)$ 所在行的有符号乘积与另外两行的乘积反号。第一列各符号可自由选择，第三列由前两列的叉积给出。每个 $a$ 都恰有 96 个这样的标架，包括两个端点。

## 构造达到最小值的标架

记 $H=p-aD$ 和 $G=c-aE$。在参数区间内有 $D>E$，且

$$
H_p=1-aq/D>0,\qquad G_p=(1-2p)(1+ac/E)/c<0.
$$

在 $p=2/3$，有 $H-G=-a(D-E)\le0$。在 $p=3/4$，$p/D$ 与 $c/E$ 都等于 $\kappa$，故 $H-G=(\kappa-a)(D-E)\ge0$。根 $p(a)$ 唯一。由隐函数定理，它在两个端点都有解析延拓。其导数 $(D-E)/(H_p-G_p)$ 为正。共同值 $b=G$ 的导数为 $G_p p'(a)-E<0$，其值从 $2/3$ 降到零，故全区间上 $b\ge0$。正向标架

$$
B(p)=\begin{pmatrix}p&q&c\\-c&c&p-q\\-q&-p&c\end{pmatrix}
$$

的前两行标准正交，第三行为前两行的叉积。这由 $p+q=1$ 和 $c^2=2pq$ 得到。三行的得分都等于 $b$。

## 下界与取等情形

取目标值至多为 $b$ 的任意标架。一行的绝对值对 $(x,y)$ 满足 $x^2+y^2\le1$，且 $x-a\sqrt{1-y^2}$ 与 $y-a\sqrt{1-x^2}$ 都至多为 $b$。当 $x\ge y$ 时，第一项减去第二项等于 $(x-y)(1-a(x+y)/(\sqrt{1-y^2}+\sqrt{1-x^2}))$。分母至少为 $x+y$，故差非负。若 $y\ge x$，交换两坐标即可。

令 $P=p^2$、$Q=q^2$、$C=c^2$，于是 $P+Q+C=1$。在 $[0,1]$ 上定义 $F(r)=(b+a\sqrt{1-r})^2$。由 $ab\ge0$ 展开可知 $F$ 为凹函数，且有 $x^2\le F(y^2)$。$F$ 在 $Q,C$ 处的值分别为 $P,C$。该两点的切线斜率为 $-\tau,-\nu$，其中 $\tau=ap/D$、$\nu=ac/E$。因此每行的绝对值对按任一坐标顺序都满足

$$
x^2+\tau y^2\le P+\tau Q,\qquad x^2+\nu y^2\le(1+\nu)C.
$$

在两个端点，$F$ 为仿射函数，切线界仍成立。

有 $0\le\tau\le\nu<7/10$ 且 $\tau\le3/5$。具体地，$\tau\le\kappa\sqrt{p/(2-p)}\le3/5$，$\nu\le2\sqrt3/5<7/10$，而 $\nu-\tau=ab(1/E-1/D)\ge0$。配方得 $ab=a(c-aE)\le C/(4E)\le1/(3\sqrt5)$。再用 $E\ge\sqrt5/3$ 和 $D\le\sqrt{15}/4$，得到 $\nu-\tau\le1/5-4/(15\sqrt3)<1/20$。特别地，

$$
\beta=\frac{\nu-\tau}{1-\tau^2}<\frac1{12},
\qquad
0<\chi=\frac{1-\tau\nu}{1-\tau^2}\le1.
$$

前两列的三个有符号乘积之和为零，故有一行的绝对乘积等于另外两行的绝对乘积之和。个别乘积为零时也成立。必要时交换两列，把单列出来的一行写为 $(\sqrt X,\sqrt Y)$，其中 $X\ge Y$。其余两行写为 $(x,y),(z,w)$，排列使得 $xw\ge yz$。于是

$$
\sqrt{XY}=xy+zw,\qquad x^2+z^2=1-X,\qquad y^2+w^2=1-Y.
$$

对单列的一行应用 $\nu$ 界，得 $Y\le C$。置 $d_0=C-Y$ 和 $\ell=C+\nu d_0-X$。两者非负，且 $d_0\le C$。由算术平均值界得到

$$
\sqrt{XY}\le C-(1-\nu)d_0/2-\ell/2.
$$

对 $(x,y)$ 和 $(w,z)$ 使用 $\tau$ 界，并代入列范数，得到

$$
z^2-\tau y^2\ge(1-\tau)Q-\nu d_0+\ell,\qquad
y^2-\tau z^2\ge(1-\tau)Q+d_0.
$$

先将第一式加上第二式的 $\tau$ 倍，再将第二式加上第一式的 $\tau$ 倍，得到

$$
z^2\ge Q-\beta d_0+\frac{\ell}{1-\tau^2},\qquad
y^2\ge Q+\chi d_0+\frac{\tau\ell}{1-\tau^2}.
$$

定义正的比较坐标，令 $z_0^2=Q-\beta d_0$、$y_0^2=Q+\chi d_0$、$x_0^2=P-\tau\chi d_0$、$w_0^2=P+\tau\beta d_0$。这里 $C/Q=2p/q\le6$ 保证 $z_0^2\ge Q/2$，且 $P-\tau(Q+\chi d_0)\ge4/9-(3/5)(5/9)=1/9$。恒等式 $\beta+\tau\chi=\nu$ 和 $\chi+\tau\beta=1$ 给出

$$
x_0^2+z_0^2=1-X-\ell,\qquad y_0^2+w_0^2=1-Y.
$$

由 $z,y$ 的下界和列范数得到 $z\ge z_0$、$y\ge y_0$、$x^2\le x_0^2-\tau^2\ell/(1-\tau^2)$、$w^2\le w_0^2-\tau\ell/(1-\tau^2)$。由 $xw\ge yz>0$ 可知 $x,w>0$。令 $\theta=\arctan(z/x)$ 和 $\phi=\arctan(y/w)$，相应的比较角记为 $\theta_0,\phi_0$，则 $\theta\ge\theta_0$、$\phi\ge\phi_0$。不等式 $xw\ge yz$ 还给出 $\theta+\phi\le\pi/2$。量 $xy+zw$ 等于 $(x,z)$ 和 $(y,w)$ 的范数乘积乘以 $\sin(\theta+\phi)$，故由范数界和正弦的单调性可得 $xy+zw\ge x_0y_0+z_0w_0$。取等要求两个范数和两个角分别相等。

现在 $(x_0y_0)^2-PQ=\chi d_0[P-\tau(Q+\chi d_0)]\ge0$，故 $x_0y_0\ge pq$。由 $w_0\ge p$ 及 $z_0\ge q/\sqrt2\ge2q/3$ 得

$$
pq-z_0w_0\le p(q-z_0)=\frac{p\beta d_0}{q+z_0}\le\frac{3d_0}{20}.
$$

最后一步使用 $p/q\le3$ 和 $\beta<1/12$。合并各界得到

$$
C-3d_0/20\le xy+zw=\sqrt{XY}\le C-(1-\nu)d_0/2-\ell/2.
$$

因为 $(1-\nu)/2>3/20$，必有 $d_0=\ell=0$ 且 $X=Y=C$。平面比较取等又迫使 $(x,y,z,w)=(p,q,q,p)$。这证明了下界，并且在 $b=0$ 时也确定了绝对值对。三行乘积的绝对值为 $pq,C,pq$，其中 $C=2pq$，所以单列的一行必须与另外两行反号。反过来，这些符号条件与 $P+Q+C=1$ 保证前两列标准正交。行序有六种，单列行的乘积符号有两种，第一列符号有八种。第二列的符号和正向补全随之确定。在 $a=0$ 和 $a=\kappa$ 时，三种绝对值对仍各不相同。

## 相对余量与阈值

在同一相对余量 $0<u\le1$ 下取 $a=\kappa(1-u)$。已有的一致比较给出最低支的归一化极限间距 $2f(a)/(\kappa u)$，上面的参数式现在确定了这个值。在零角度误差 $u=1$ 时，它等于 $4/(3\kappa)$。当 $u$ 趋于零时，它趋于 $-2f'(\kappa)$。隐式微分给出 $-f'=(E H_p-D G_p)/(H_p-G_p)$。在 $a=\kappa$，有 $H_p=4/5$ 和 $G_p=-4/(5c)$，故极限值为 $2(D+cE)/(1+c)=3\sqrt{15}/(4+\sqrt6)$。这与带守卫比较中有限发射参数的精确阈值处所得斜率一致。 [相对余量比较和有限发射参数误差估计](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)
