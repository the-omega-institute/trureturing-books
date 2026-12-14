# Cayley 最低守卫支的精确曲线

`MODEL / ARGUED`。Cayley 最低守卫支在每个相对角度余量下都有精确的极限标量间距。这个值由一个参数给出，恰有 96 个正向标架达到最小值。在有限启动下，近最优标架对仍靠近这一族标架，极限归一化间距对有限归一化间距的一致逼近适用于任意小的正余量。 [带守卫的 Cayley 比较](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)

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

在同一相对余量 $u=(\rho-\eta)/\rho\in(0,1]$ 下取 $a=\kappa(1-u)$。已有的一致比较给出最低支的归一化极限间距 $2f(a)/(\kappa u)$，上面的参数式现在确定了这个值。在零角度误差 $u=1$ 时，它等于 $4/(3\kappa)$。当 $u$ 趋于零时，它趋于 $-2f'(\kappa)$。隐式微分给出 $-f'=(E H_p-D G_p)/(H_p-G_p)$。在 $a=\kappa$，有 $H_p=4/5$ 和 $G_p=-4/(5c)$，故极限值为 $2(D+cE)/(1+c)=3\sqrt{15}/(4+\sqrt6)$。这与带守卫比较中有限启动下精确阈值附近的间距估计的首项系数一致。 [相对余量比较和有限启动误差估计](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)

## 相对余量下的最优界 {#ou-native-cayley-low-guard-sharp-bounds}

归一化极限间距随相对余量 $u$ 的增加严格递减。最小值 $4/(3\kappa)$ 在 $u=1$ 取到，$0<u\le1$ 上的上确界为 $u\downarrow0$ 时的极限 $3\sqrt{15}/(4+\sqrt6)$。在精确阈值处，间距与余量都为零。

沿根 $a(p)$ 求导，本段的撇号表示对 $p$ 求导。$D$ 与 $E$ 都递增。由 $q/D<3/8$、$a<4/5$、$-G_p\ge1/2$，以及 $D<31/32$ 和 $E>23/32$ 给出的 $D-E<1/4$，可知 $H_p>7/10$ 且 $a'=(H_p-G_p)/(D-E)>24/5$。置 $r=aq/D$。由于 $a/(qD^2)<18/5$，有 $r'=a'q/D-a/D^3>0$。同样，$c>3/5$、$E^2\ge5/9$ 与 $|c'|<1$ 给出 $a|c'|/(cE^2)<12/5$，从而 $\nu'=a'c/E+ac'/E^3>0$。

因此 $H_p=1-r$ 递减，$-G_p=(2p-1)(1+\nu)/c$ 递增。在 $-f'(a)$ 中，$D$ 的权重 $(-G_p)/(H_p-G_p)$ 递增。由于 $D>E$ 且两者均递增，$-f'(a)$ 随 $a$ 严格递增，故 $f$ 严格凹。由 $f(\kappa)=0$，比值 $f(a)/(\kappa-a)$ 是 $-f'$ 在 $[a,\kappa]$ 上的平均值，随 $a$ 严格递增。代入 $a=\kappa(1-u)$ 即得结论。

## 最小化标架的稳定性 {#ou-native-cayley-low-guard-frame-stability}

记 $\mathcal M_a\subset SO(3)$ 为 96 个最小化标架组成的集合，$\mathcal F_a(B)$ 为定义 $f(a)$ 的行目标。存在绝对常数 $C_1,C_2>0$，使得对每个 $0\le a\le\kappa$ 和 $B\in SO(3)$，
$$
 C_1\,\operatorname{dist}(B,\mathcal M_a)
 \le \mathcal F_a(B)-f(a)
 \le C_2\,\operatorname{dist}(B,\mathcal M_a).
$$
距离采用弗罗贝尼乌斯范数。稳定性一直到阈值都为线性，此时目标最小值为零，仍取有符号得分的正部。

行目标是零与六个有符号得分 $|B_{r,3-j}|-a\sqrt{1-B_{rj}^2}$ 的最大值，其中 $j=1,2$。正弦项等于 $\|e_r\times B e_j\|$，其中 $e_r,e_j$ 是相应的坐标向量。由三角不等式得到上界。

借助带符号的行列排列，只需在前两列分别为 $(c,p,q)^{\mathsf T}$ 和 $(c,-q,-p)^{\mathsf T}$ 的正向标架上计算。其第三列为 $(-s,c,-c)^{\mathsf T}$，其中 $s=p-q$。在右乘指数坐标 $(x,y,z)$ 下采用切矩阵
$$
 \begin{pmatrix}
 0&-z&y\\ z&0&-x\\ -y&x&0
 \end{pmatrix}.
$$
四个得分等于 $f(a)$。它们分别是第一行的两个得分、第二行以第二列为输入的得分、第三行以第一列为输入的得分。各自的微分为
$$
\begin{aligned}
 &(1-\nu)c z+s(y-\nu x),\\
 &-(1-\nu)c z+s(\nu y-x),\\
 &(-q+rp)z-c(y+rx),\\
 &(q-rp)z+c(x+ry),
\end{aligned}
\qquad r=aq/D,\quad \nu=ac/E.
$$
前两列的变化分别为 $z B e_2-y B e_3$ 和 $-z B e_1+x B e_3$。对互补列上的绝对值与正弦项求导，得到所列的四个线性形式。

前两个形式的平均值与后两个形式的平均值分别是 $y-x$ 的正倍数与负倍数。因此四个形式存在系数均为正的凸组合等于零。在 $x=y$ 时，第一和第三个形式关于 $(z,x)$ 的行列式为 $-(1-\nu)(q+rp)\ne0$，这里用到 $c^2=2pq$ 与 $s=p-q$。所以这四个形式的公共核为零。由参数区间和单位切球面的紧性，它们的最大值有 $\|(x,y,z)\|$ 的正倍数作为下界，且常数关于 $a$ 一致。

在上述标架的固定邻域内，四个得分都光滑，二阶导数有界。泰勒公式给出 $\mathcal M_a$ 附近的下界。上述论证也适用于 $a=\kappa$，因为取正部不会减小任何一个有符号得分。有限个取等标架随 $a$ 连续变化。在与 $\mathcal M_a$ 的距离至少为某个固定正值的紧集上，目标超额有正的最小值，由此将下界延伸到所有 $B$。

## 有限发射下的近似最优标架 {#ou-native-cayley-finite-frame-stability}

在有限 Cayley 比较中取 $0<\tau\le\tau_*$ 和 $0\le\eta\le\rho$。标架对 $A,B$ 沿用带守卫比较中的定义，$d=\sin(\Phi/2)$，$a=\kappa\eta/\rho$。设该标架对的最大区间间距为 $\mathcal D_\eta(A,B)$，其最小值为 $g_\eta$。如果 $\mathcal D_\eta(A,B)\le g_\eta+\varepsilon$ 且 $\varepsilon/d$ 至多为充分小的固定常数，则在整个最低守卫支上一致有
$$
 \operatorname{dist}(B,\mathcal M_a)=O(t+\varepsilon/d),
 \qquad \|A-B\|=O(d^2+\varepsilon).
$$
这些估计包括阈值 $\eta=\rho$。 [带守卫比较的标架与区间定义](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)

阈值展开给出 $2\eta/d=a+O(t)$。由首项曲线估计和 $f$ 对参数的利普希茨界，得 $g_\eta=df(a)+O(dt)$。当 $2\eta/d$ 比 $\kappa$ 大 $O(t)$ 时，仍可对所有实参数使用同一个行变分公式，每行斜率绝对值至多为一。每一对标量中心相差 $O(d)$，因为两个区间的间距为 $O(d)$，每次报告相对于中心的偏移至多为 $\eta$。输入和分析器分别采用趋近三个坐标轴的实际设置，其两组基的逆有界。结合 $U_s-I=O(d)$，得到 $A-B=O(d)$。

对每行选择与 $m$ 对应的坐标轴输入及该行的坐标轴分析器，用实际可用且趋近这些轴的设置，允许翻转方向。跨两个标签的最大绝对中心差为
$$
 |N^{\mathsf T}(A-B)V|+d\,|N^{\mathsf T}BKV|+O(d^2).
$$
由于 $A-B=O(d)$，中心的绝对值为 $m+O(t)$。其极角正弦为 $\sqrt{1-m^2}+O(t)$，其中 $m\le1/\sqrt2$。每个中心到其区间端点的移动至多为 $\eta\sqrt{1-m^2}+O(dt)$。又有 $|N^{\mathsf T}BKV|=M+O(t)$，故略去第一项、对行取最大值并取正部，即得 $d\mathcal F_a(B)\le\mathcal D_\eta(A,B)+O(dt)$。首项稳定性界于是给出所需距离内的标架 $B_0\in\mathcal M_a$。

为收紧 $A-B$ 的界，保留实际设置。用稳定性证明中的正向代表 $B^\circ$ 及带符号排列 $P,Q$ 写出 $B_0=P B^\circ Q$。在小角度坐标邻域内令 $B(X)=P B^\circ\exp H(X)Q$，并用 $B^\circ$ 的坐标标记各位置。由于 $Q$ 保持前两个坐标轴构成的集合，它将 $K$ 共轭为 $K$ 或 $-K$。每对设置均可使用两个路线标签。以 $i$ 标记四个活跃位置，以 $L_i$ 表示上述在这些坐标中的四个线性形式。定义
$$
 H_i(X)=\max_{(N,V)\text{ in cell }i}
 \left[
 |N^{\mathsf T}B(X)KV|\cos\eta
 -\frac{2\sin\eta}{d}\sqrt{1-(N^{\mathsf T}B(X)V)^2}
 \right].
$$
每个最大值取遍极限坐标轴与该位置相同的实际设置，允许翻转方向。因此每个位置均有代表，计算中的符号选择不改变绝对得分。对这些设置，斜项的绝对值和极角正弦都一致远离零。对半径为 $R$ 的坐标邻域，最大值中的每个光滑项都有导数 $L_i+O(t+R)$，这里用到 $2\eta/d=a+O(t)$。先估计每一项的增量，再取最大值，得到
$$
 H_i(0)=f(a)+O(t),\qquad
 H_i(X)-H_i(Y)=L_i(X-Y)+O\bigl((t+R)\|X-Y\|\bigr).
$$

存在 $X^\#=O(t)$，使该邻域内的四个值相等，记共同值为 $\gamma$。事实上，映射 $T=(L_i-L_4)_{i=1}^3$ 一致可逆。四个线性值相等时，由其正系数线性关系可知它们都为零，而其公共核为零。差值映射 $(H_i-H_4)_{i=1}^3=TX+E(X)$ 满足 $E(0)=O(t)$，且 $E$ 的利普希茨常数至多为 $C(t+R)$。固定充分小的 $R$，再取充分小的 $t$，映射 $-T^{-1}E$ 将闭球压缩到自身，故存在所需的点。由增量界和 $\max_i L_i$ 的一致下界，得 $\max_i H_i(X)\ge\gamma+c_0\|X-X^\#\|$，其中 $c_0>0$ 为绝对常数。前两列的另外两个位置的首项得分比 $f(a)$ 至少低 $(p-q)(1-\kappa)$。第三列输入的首项得分为 $-a$ 乘以极角正弦，由紧性也比 $f(a)$ 一致严格小。对充分小的 $R,t$，这些差距在邻域内保持为正。

标架 $B_0$ 的各元素绝对值均不超过 $3/4$。由于 $B(X)-B_0=O(R)$、设置误差为 $O(t)$，而 $A-B$ 与 $U_\pm-I$ 都是 $O(d)$，两对标架的实际中心绝对值都至多为 $3/4+O(R+t)$。对充分小的 $R$ 和 $t$，这个上界一致小于一。又因 $\eta=O(d)$，相向区间端点不会被截到两极。中心 $x,y$ 所对应的端点间带符号距离为 $|x-y|\cos\eta-(\sqrt{1-x^2}+\sqrt{1-y^2})\sin\eta$。由于 $\eta\le\rho$ 时至少有一个查询的角度差不小于 $2\rho$，该距离对查询取最大值即为区间目标。

试取 $A=B=B(X^\#)$ 时，$U_\pm=I\pm dK+O(d^2)$，极角正弦变化为 $O(d)$。结合非活跃位置在首项得分上的严格差距，最大带符号距离除以 $d$ 至多为 $\gamma+O(d)$，从而给出 $g_\eta/d$ 的上界。对给定标架对，在每个活跃位置取达到 $H_i(X)$ 的实际设置 $(N_i,V_i)$。跨两个标签的绝对标量中心差的最大值为 $d|N_i^{\mathsf T}BKV_i|+|N_i^{\mathsf T}(A-B)V_i|+O(d^2)$。由于 $A-B=O(d)$，极角正弦与 $B$ 的中心所对应的正弦相差 $O(d)$。代入带符号距离得
$$
 H_i(X)+\frac{|N_i^{\mathsf T}(A-B)V_i|}{d}-O(d)
 \le \frac{\mathcal D_\eta(A,B)}{d}
 \le \gamma+O(d)+\frac{\varepsilon}{d}.
$$
于是 $\|X-X^\#\|=O(d+\varepsilon/d)$，从而四个 $H_i(X)$ 与 $\gamma$ 的差都为 $O(d+\varepsilon/d)$。四个实测偏移均为 $O(d^2+\varepsilon)$。将这些设置换成极限坐标轴的代价为 $O(t\|A-B\|)$。前两列各有一个未测试位置，其在 $B_0$ 上的绝对值为 $p$。由恒等式 $(A_j+B_j)\cdot(A_j-B_j)=0$，该位置的差可由其余两个位置控制，因为相应系数一致远离零。第三列由前两列的叉积之差得到。故 $\|A-B\|\le C(d^2+\varepsilon)+Ct\|A-B\|$，吸收右边的最后一项即得所列界。两个标架到 $B(X^\#)$ 的距离均为 $O(d+\varepsilon/d)$。

## 逐对查询与极小极大查询 {#ou-native-cayley-query-reduction}

对充分小的正既约有理发射参数 $t$，最低守卫支的三类菜单分别有 $128,242,288$ 种带标签查询，按两个中心的共同正负号识别。固定误差 $0\le\eta<\pi/2$，若要复现每对标架的最大区间间距，则每种查询都必须保留。若只读出极小极大间距 $g_\eta$ 和阈值 $\rho$，可以把趋于 $k$ 轴的两条直线同时从输入中移除，保留全部分析器和两个标签。三类分别剩 $96,198,240$ 种查询，在整个 $0\le\eta\le\rho$ 上给出完全相同的 $g_\eta$ 和 $\rho$。

### 直线与标签的计数

沿用[有限发射的准入表](appendix-a-native-cayley-threshold-correction.md#ou-native-cayley-low-guard-threshold-correction)。设 $q=(1,t,t,t^2)/(1+t^2)$、$Q=\operatorname{Ad}_q$，并设
$$
 C=\frac{1-t^2}{1+t^2},\qquad T=\frac{2t}{1+t^2}.
$$
对左右符号三元组 $(x,y,z),(u,v,w)$，令 $L=(1+xi+yj+zk)/2$、$R=(1+ui+vj+wk)/2$。原生直线由 $r i\bar r$ 张成，其中 $r=\bar q Lq\bar R$，故在 $Q$ 坐标中可用 $\operatorname{Ad}_L Q\operatorname{Ad}_{\bar R}i$ 计算。若 $uvw=+1$，$\operatorname{Ad}_{\bar R}i=vk$，若 $uvw=-1$，则为 $-wj$。这里 $Qj=(0,C,T)$、$Qk=(T,-TC,C^2)$。当 $xyz=+1$ 时，$\operatorname{Ad}_L$ 在 $(i,j,k)$ 上的像为 $(zj,xk,yi)$，当 $xyz=-1$ 时则为 $(-yk,-zi,-xj)$。将主坐标取正，得到
$$
\begin{array}{c|cc}
 &uvw=+1&uvw=-1\\ \hline
 xyz=+1&(C^2,xT,-zTC)&(zT,0,C)\\
 xyz=-1&(yTC,C^2,-zT)&(C,-yT,0).
\end{array}
$$
主坐标区分三个趋近轴。同一公式中各自由符号取值不同即给出不同直线。趋于 $i$ 轴的两种公式也由第三坐标区分。各趋近轴内，这些公式在 $t=0$ 的导数已经区分所有直线。换回原坐标时，同轴的导数只加上 $Q^{-1}$ 在该轴上的同一导数，故可直接从准入表的不同导数计数。距离一的字始终给出四条趋于 $j$ 的直线和两条趋于 $k$ 的直线。距离零和二的准入字在三类菜单中依次给出 $2,5,6$ 条趋于 $i$ 的直线。没有输入直线等于 $k$，因为唯一可能的 $Q$ 坐标形式 $(zT,0,C)$ 的第二坐标为零，而 $Qk$ 的第二坐标为 $-TC$。

设原菜单有 $m$ 条直线。每个查询按有序分析器和输入直线 $([N],[V])$ 及标签 $\sigma\in\{-1,1\}$ 指定。将 $N$ 或 $V$ 反号使两个中心同时反号，余弦区间相应反射而间距相同。下面的取等构造区分这 $2m^2$ 种查询。

### 逐对最大值的唯一取等

任取一种查询，选定 $A_0V=N$ 和 $BU_\sigma V=-N$。让 $A=H A_0$，其中 $H$ 绕 $N$ 旋转。对任何 $[V']\ne[V]$，$H A_0V'$ 的轨迹为非退化圆，与每个 $\{N',-N'\}$ 至多交于有限个旋转角。一次避开所有这些角即可。对于同一输入直线，只有分析器直线 $[N]$ 的平直中心能达到极值 $\pm1$。在这对直线上，反标签也无法令两中心处在相反的极点，因为
$$
 (U_\sigma-U_{-\sigma})V=2\sigma d\,k\times V\ne0.
$$
所以只有所选查询的极角差为 $\pi$。为任意两中心的极角记 $\alpha,\beta$，其区间间距为
$$
 2\sin\frac{\alpha+\beta}{2}\,
 \sin\left(\left(\frac{|\alpha-\beta|}{2}-\eta\right)_+\right).
$$
这是[相对区间端点的距离公式](appendix-a-native-cayley-threshold-correction.md)。当 $\eta<\pi/2$，它至多为 $2\cos\eta$，且取等恰要求 $|\alpha-\beta|=\pi$。因此同一组标架对所有这些 $\eta$ 同时证明删去所选查询会改变逐对最大值。$\eta=\pi/2$ 时所有区间相交，间距恒为零。

### 保持极小极大间距的缩减

删去两个趋于 $k$ 的输入。记保留查询的逐对最大间距为 $\mathcal D_\eta^{\mathrm{red}}$，最小值为 $g_\eta^{\mathrm{red}}$。由紧性取一对达到此最小值的标架 $A,B$。有 $\mathcal D_\eta^{\mathrm{red}}\le g_\eta=O(d)$，且 $\eta=O(d)$，故每个保留查询的两个中心相差 $O(d)$。再由 $U_\sigma-I=O(d)$，得到 $N^{\mathsf T}(A-B)V=O(d)$。保留的分析器趋于一组基，故取趋于 $i,j$ 的两个输入 $v_i,v_j$，有 $(A-B)v_i,(A-B)v_j=O(d)$。正向旋转保持叉积。记 $E=A-B$，则
$$
 E(v_i\times v_j)=(Ev_i)\times(Av_j)+(Bv_i)\times(Ev_j).
$$
三条向量 $v_i,v_j,v_i\times v_j$ 组成条件数一致有界的基，因此 $E=O(d)$。

[有限发射的标架估计](#ou-native-cayley-finite-frame-stability)的逐行下界只用前两列。每一行取较小绝对值 $m$ 对应的输入轴及该行的分析器轴，再取两标签中的较大中心差，其中斜项给出较大绝对值 $M$。所以原逐行证明给出
$$
 d\,\mathcal F_a(B)\le \mathcal D_\eta^{\mathrm{red}}+O(dt),
 \qquad a=\kappa\eta/\rho.
$$
由 $g_\eta/d=f(a)+O(t)$ 和标架的线性稳定性，$B$ 距最近的首项取等标架为 $O(t)$。

该估计的四个活跃行列位置也全在前两列，各自的设置和两个标签均完整保留。沿用其中的局部坐标 $X$、活跃得分 $H_i$ 和等化值 $\gamma$。用完整菜单上的 $A=B=B(X^\#)$ 作试验，仍有 $g_\eta/d\le\gamma+O(d)$。保留菜单中取每个 $H_i$ 的最大化设置，再在它的两个标签中取较大中心差，得到
$$
 H_i(X)+\frac{|N_i^{\mathsf T}EV_i|}{d}-O(d)
 \le \frac{\mathcal D_\eta^{\mathrm{red}}}{d}
 \le\gamma+O(d).
$$
第一条不等式也在 $\eta=\rho$ 有效，因为每个带符号端点差都不大于相应的区间间距。四个得分的线性增长使 $X-X^\#=O(d)$，故四个实测偏移为 $O(d^2)$。换到极限坐标轴后，误差再加 $O(t\|E\|)$。前两列各自未测的位置由 $(A_j+B_j)\cdot(A_j-B_j)=0$ 控制，其系数在首项标架处绝对值为 $2p\ge4/3$，附近仍一致远离零。第三列由叉积之差控制。吸收 $O(t\|E\|)$ 得 $A-B=O(d^2)$。

恢复任一个删去的输入 $V$ 时，$k\times V=O(t)$，绕 $k$ 的精确旋转给出 $U_\sigma V-V=O(dt)$。因此两个中心相差 $O(d^2+dt)=O(dt)$。首项标架的所有坐标绝对值至多 $3/4$，所以两中心绝对值至多 $3/4+O(t)$。反余弦在这一区间上有有界导数，极角差也是 $O(dt)$。当 $\rho/2\le\eta\le\rho$，由 $\rho/d\to\kappa/2>0$ 可知被恢复的区间必相交。当 $0\le\eta<\rho/2$，由 $a<\kappa/2$、$f$ 单调递减和一致估计可知 $g_\eta/d\ge f(\kappa/2)/2>0$。恢复的每个间距都为 $O(dt)$，严格小于 $g_\eta$。

只要 $\eta<\rho$，在这对缩减最小化标架上恢复所有查询后，完整最大值至少为 $g_\eta>0$，且其最大项只能来自保留查询。因此 $g_\eta^{\mathrm{red}}=g_\eta$。在 $\eta=\rho$ 时两者均为零。由于紧的标架域上最小值可达，角阈值正是最小间距的第一个零点，故缩减后的阈值仍为 $\rho$。保留 $m$ 条分析器直线、$m-2$ 条输入直线和两个标签，给出 $2m(m-2)$ 种查询。

### 首项曲线需要的十二种查询 {#ou-native-cayley-leading-query-minimum}

取完整菜单的任一非空子集 $\mathcal R$，将其最小间距和角阈值记为 $g_{\mathcal R}$ 和 $\rho_{\mathcal R}$。按分析器的极限轴 $h\in\{1,2,3\}$、水平输入的极限轴 $\ell\in\{1,2\}$ 及标签 $\sigma=\pm1$，共有十二种组合。若每种组合至少保留一个查询，则对 $0\le b\le\kappa$ 一致有
$$
 \frac{g_{\mathcal R}(bd/2)}{d}=f(b)+O(t),\qquad
 \frac{2\rho_{\mathcal R}}d=\kappa+O(t).
$$
用共同角误差 $bd/2$ 比较各子集，并记 $S(u)=\sqrt{1-u^2}$。若缺少任何一种组合，则阈值的首项严格下降，且当 $t$ 充分小时，对每个 $0\le\eta<\rho$ 都有 $g_{\mathcal R}(\eta)<g_\eta$。因此恰需十二个查询来恢复首项曲线与阈值。能够在有限发射下精确复现整条曲线的最小查询数仍待确定。

**充分性。** 各方向取朝向极限轴的代表，故 $N=e_h+O(t)$、$V=e_\ell+O(t)$。在角度或区间间距的最小化标架对处，被测中心差均为 $O(d)$。对角度问题由角差界得出，对区间间距问题由两中心各移动至多 $\eta$ 得出。此处完整菜单的上界已给两个目标 $O(d)$ 的界。令 $F=A-B$，用每个水平位置的一个保留查询得
$$
 |F_{h\ell}|\le O(d)+O(t\|F\|).
$$
正向标架的第三列由前两列叉积恢复，故吸收 $O(t\|F\|)$ 后有 $F=O(d)$。同一位置的两个标签可以采用不同的实际方向，因为各中心差均为
$$
 x_\sigma-y_\sigma=F_{h\ell}-\sigma d(BK)_{h\ell}+O(dt).
$$
由 $\max(|u-v|,|u+v|)=|u|+|v|$，在每行选较小绝对值 $m$ 对应的水平输入，得到至少为 $dM-O(dt)$ 的绝对中心差，其中 $M$ 是该行较大的水平绝对值。两个极角正弦均为 $S(m)+O(t)$，且 $m\le1/\sqrt2$。因此该行的区间间距下界除以 $d$ 为 $(M-bS(m))_+-O(t)$，角阈值下界乘以 $2/d$ 为 $M/S(m)-O(t)$。最大化各行后，[精确曲线](#ou-native-cayley-low-guard-exact-profile)给出区间下界。对角阈值，令 $b$ 从下方趋于 $\kappa$，由 $f(b)>0$ 得每个标架至少有一行使 $M-\kappa S(m)\ge0$。完整菜单给出两项对应上界。

**必要性。** 只需在删去一种组合的最大子集上给出试验标架。对任意正向带符号行置换 $P$，以及任意水平面带符号置换 $T$，记 $\chi=\det T$、$Q_0=\operatorname{diag}(T,\chi)$。因 $Q_0KQ_0^{\mathsf T}=\chi K$，标架变换为 $PAQ_0,PBQ_0$ 时，极限行列按置换改变，标签乘以 $\chi$。因此可将任意删去的组合移到下文指定的位置。实际有限方向与其极限轴相差 $O(t)$。对固定试验 $A=B\exp(dH)$，中心差除以 $d$ 为 $(B(H-\sigma K))_{h\ell}+O(t)$。两中心均为 $B_{h\ell}+O(t)$。在远离两极的试验标架上，带符号区间间距除以 $d$ 因而为 $|(B(H-\sigma K))_{h\ell}|-bS(B_{h\ell})+O(t)$，而角差除以 $d$ 为 $|(B(H-\sigma K))_{h\ell}|/S(B_{h\ell})+O(t)$。这两个估计对有限方向集中的代表一致。

取 $0<b\le\kappa$，沿用[取等标架及其微分](#ou-native-cayley-low-guard-frame-stability)，将其中的曲线参数取为 $b$。设
$$
 B_0=\begin{pmatrix}c&c&-s\\ p&-q&c\\ q&-p&-c\end{pmatrix},
 \qquad q=1-p,\quad s=p-q,\quad c^2=2pq .
$$
按 $(1,1),(1,2),(2,2),(3,1)$ 排列四个活跃位置，删去第三个位置的一个标签，记保留标签为 $\sigma_0$。记 $H_vu=v\times u$，试取 $B=B_0\exp(\epsilon H_X)$、$A=B\exp(d\epsilon H_Y)$，其中 $\epsilon>0$ 与 $t$ 无关。将 $B_0H_Y$ 的活跃分量乘以对应 $B_0K$ 分量的符号。若 $Y=(x,y,z)$，所得四项为
$$
 (cz+sy,\ cz+sx,\ pz-cx,\ pz-cy).
$$
取 $Y=\sigma_0(-c/p,s/c,s/p)$，利用 $ps+c^2=p$，这四项成为 $\sigma_0(s/c,0,1,0)$。故在各位置最大化保留标签后，相对标架偏移对带符号间距首项的 $\epsilon$ 导数为 $\mathbf v=(s/c,0,-1,0)$。

记 $L$ 为四项首项得分 $|(BK)_{h\ell}|-bS(B_{h\ell})$ 对 $X$ 的微分，采用上述位置顺序，即将所引微分表的前两项互换。设 $r=bq/S(q)$、$\nu=bc/S(c)$。该表的前后二项之和分别为 $s(1+\nu)(y-x)$ 和 $c(1-r)(x-y)$。因此 $L$ 的像为与 $\omega=(w,w,1,1)$ 正交的超平面，其中 $w=c(1-r)/(s(1+\nu))$，秩为三。由于
$$
 \omega\cdot\mathbf v=\frac{1-r}{1+\nu}-1<0,
$$
可取 $X$ 使 $L(X)+\mathbf v$ 的四项都等于其负的加权平均值。四个活跃得分因而严格小于 $f(b)$。其余位置保留固定的首项差额，包括因相对偏移而改变 $O(\epsilon)$ 的第三列。先固定充分小的 $\epsilon$，再取充分小的 $t$，此差额与四项下降均能吸收 $O(t)$ 的方向误差。当 $0<b<\kappa$，取正部后仍给出相对 $f(b)>0$ 的严格下降。当 $b=\kappa$，所有保留位置的带符号得分均低于同一个负常数。除以相应的极角正弦可知所有保留角差除以 $d$ 都至多为 $\kappa-\delta$，其中 $\delta>0$ 可取为与 $t$ 无关的常数。

在 $b=0$ 时采用另一个显式试验。将删去的组合置于 $(h,\ell,\sigma)=(1,1,-1)$，以四元数 $7+2i-2j+3k$ 的共轭为 $B$，取 $A=B\exp(dH_v)$，其中 $v=(0,-2,1)/12$。其旋转矩阵及水平位置的带符号中心差首项如下，每个格内按 $+1,-1$ 排序，第二个矩阵的公分母为 $792$。
$$
 B=\frac1{66}\begin{pmatrix}40&-50&-16\\34&40&-40\\40&16&50\end{pmatrix},
 \qquad
 792\big((BH_v-BK)_{h\ell},(BH_v+BK)_{h\ell}\big)
 =\begin{pmatrix}
 (518,-682)&(440,-520)\\
 (-520,440)&(374,-442)\\
 (-76,308)&(440,-520)
 \end{pmatrix}_{h\ell}.
$$
删去分子 $-682$ 后，水平位置的绝对分子至多为 $520$，第三列至多为 $80$。因此 $g_{\mathcal R}(0)/d\le65/99+O(t)<2/3=f(0)$。

最后，所有子集的 $b\mapsto g_{\mathcal R}(bd/2)/d$ 均为 $1$-利普希茨函数，因为两个区间随角误差各移动至多同一个增量。角阈值的固定下降将还需比较的 $b$ 限于一个紧区间 $[0,\kappa-\delta']$，其中 $0<\delta'<\delta$。逐点的严格下降、利普希茨界和有限覆盖给出该紧区间上的同时严格不等式。其上方缩减间距已经为零，而完整间距在 $\eta<\rho$ 时仍为正。

## 归一化间距的一致逼近 {#ou-native-cayley-low-guard-uniform-gap}

置 $\lambda(r)=\rho r/\kappa$ 和 $J(r)=g_{\lambda(r)}/d-f(r)$。最低支的余项满足下列一致差值界

$$
 |J(b)-J(a)|\le Ct\,|b-a|
 \quad(0\le a,b\le\kappa),
 \qquad J(\kappa)=0.
$$

因此，对 $e=\rho-\eta>0$ 和 $u=e/\rho$，有限最低支间距满足
$$
 g_\eta=df\bigl(\kappa(1-u)\bigr)+O(te),
 \qquad
 \frac{g_\eta}{e}=\frac{2 f\bigl(\kappa(1-u)\bigr)}{\kappa u}+O(t).
$$
常数对 $0<u\le1$ 和 $0<\tau\le\tau_*$ 一致。因此上述最优极限界给出有限归一化间距的下界 $4/(3\kappa)-O(t)$ 和上界 $3\sqrt{15}/(4+\sqrt6)+O(t)$。在 $e=0$ 时，区间间距为零。

取 $r_0\in[0,\kappa]$，从在 $\lambda(r_0)$ 处最小化区间间距的标架对出发。在 $r_0=\kappa$ 时，角度最小化标架对也使区间间距最小，该间距为零。由标架估计，$B-B_0(r_0)=O(t)$，$A-B=O(d^2)$。其中 $B_0(r)$ 是取等标架的解析路径，通过固定所选 $B_0(r_0)$ 的行序和符号并改变 $p(r)$ 得到。用下式同时输运两个标架
$$
 R(r)=B_0(r_0)^{\mathsf T}B_0(r),\qquad \lambda(r)=\rho r/\kappa.
$$
路径及其一阶导数在 $[0,\kappa]$ 上均有界。

对固定查询，令 $X(r)=N^{\mathsf T}AR(r)V$、$Y(r)=N^{\mathsf T}BR(r)U_\sigma V$，标签为 $\sigma=\pm1$，其中 $U_\sigma=U^{\sigma/2}$。以 $\bar N,\bar V$ 表示 $N,V$ 所趋近的带符号坐标轴。差 $X-Y$ 为
$$
 -\sigma d\,\bar N^{\mathsf T}B_0(r)K\bar V+O_{C^1}(dt).
$$
这里 $O_{C^1}$ 同时控制量本身及其对 $r$ 的一阶导数。这由 $BR-B_0(r)=(B-B_0(r_0))R$、$(A-B)R=O_{C^1}(d^2)$、设置误差 $O(t)$ 与 $U_\sigma-I=\sigma dK+O(d^2)$ 得出。两个中心都等于 $\bar N^{\mathsf T}B_0(r)\bar V+O_{C^1}(t)$，故一致远离两极。又有 $\lambda(r)=dr/2+O_{C^1}(dt)$。相对的区间端点之间的带符号距离为
$$
 F(r)=|X(r)-Y(r)|\cos\lambda(r)
       -\bigl(\sqrt{1-X(r)^2}+\sqrt{1-Y(r)^2}\bigr)\sin\lambda(r).
$$
它的正部就是区间间距。

对于 $B_0(r)$ 的活跃行列位置所对应的任一查询，若输入在两个绝对值相等的行上，斜项首项的绝对值至少为 $c\ge\sqrt6/4$，其余活跃查询的这一绝对值至少为 $2/3$。故取绝对值保留 $C^1$ 界，且 $F(r)=df(r)+O_{C^1}(dt)$。沿整个路径，活跃位置的首项得分均为 $f(r)$。前两列两个非活跃位置的首项得分比 $f(r)$ 至少低 $(p-q)(1-\kappa)$。对于趋于第三轴的输入，首项得分为 $-r$ 乘以其极角正弦，由紧性可知它与 $f(r)$ 之间有一致的正间距。对这些非活跃查询，只需 $X-Y$ 的 $C^0$ 界。当 $t$ 充分小时，其带符号距离比 $df(r)$ 至少低 $d$ 的某个固定正倍数。

对每个输运得到的标架对，在任意 $r$ 处，最大的带符号距离均为非负。由 $\rho$ 的定义，至少一个查询的角度差不小于 $2\rho\ge2\lambda(r)$。因此最大的带符号距离等于最大区间间距。除以 $d$ 再减去 $f(r)$ 后，它等于同一有限组活跃查询余项的最大值，其中每项的导数绝对值至多为 $Ct$。即使最大值对应的查询或标签改变，该最大值仍具有同样的利普希茨常数。从 $a$ 处的最小化标架对输运到 $b$，得 $J(b)-J(a)\le Ct|b-a|$。交换 $a,b$ 即得反向界。取 $b=\kappa$，由 $d(\kappa-a)=O(e)$、$\rho=\kappa d/2+O(dt)$ 和 $f(\kappa(1-u))/u$ 在零附近有界，得到两条归一化间距估计。
