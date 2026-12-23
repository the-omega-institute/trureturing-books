# E.8.1.18.2 正七边形八页书在临界点达到固定边半径 {#sec-appe-round-k4-planar-heptagon}

**手工推导与整数区间证书。** E.8.1.18 从小角度试探导出超三次衰减所需的平面条件。七张临界页的轴正张成一平面时，两条法向射线仍可同时改善这七张页，若第八张为轴向页，它的轴必须沿法向布置。该条件没有判定实际的私有点能否在某个有限转角同时改善八张页。下面的正七边形构造在 $e=e_b$ 达到固定边半径 $r=r(e_b)$，且在固定顶点 $0$ 后，$W=1$ 是唯一使全书高度达到 $u=u_b$ 的公共端点。 [八页书图的极限必要条件](appendix-e-s08-s01-s17-critical-exponent.md#sec-appe-round-k4-critical-exponent)

**页的布置。** 在右手标架中取 $n=e_z$，令 $a_i$ 为水平面内方位角 $2\pi i/7$ 的单位向量，其中 $0\le i<7$。令 $C=72/97$、$\sigma=65/97$，并置 $b_i=\sigma(n\times a_i)+Cn$。取 $I_i=-a_i,\ I'_i=b_i$，令 $U_i=hI_i+jI'_i,\ V_i=-hI_i+jI'_i$。第八张页取 $U=V=n$。这里沿用 $K,H,j,h$ 在 $e_b$ 处的值，此时 $Hj=K$。

每页取 $P,Q=K\pm HU$、$S,T=-K\pm HV$，给辐条赋单位增益，三条周边依次赋增益 $QP^{-1},PS^{-1},ST^{-1}$，使所有页共享同一条单位增益边。两组页内中心对的面余弦均为 $k_b$，其余两个面余弦为 $-K^2+H^2 U\cdot V$。七张临界页有 $U\cdot V=-u$，所以四个面余弦都是 $k_b$。轴向页有 $U\cdot V=1$，故八张页的缺陷都恰为 $e_b$。在 $v=0$，取 $y=j+hJ,\ z=-j+hJ$，其中 $J$ 是垂直于 $U,V$ 的单位虚四元数，五项私有余弦均为 $u$。两对的均值 $\pm K$ 迫使任何达到高度 $u$ 的私有点满足 $\operatorname{Re}y\ge j$、$\operatorname{Re}z\le-j$。于是 $|y-z|\ge2j$，故 $y\cdot z\le u$，得到 $B(1)=u$。

**外环。** 写 $W=\exp(vt)$，其中 $t$ 是单位虚四元数，$0<v\le\pi$。若 $v>r$，公共边余弦 $\cos v<u$。令 $v_0=2\arcsin(1/3)$。在 $v_0\le v\le r$，两对中心的较小均值范数的平方为 $(1+k_b\cos v-\sin e_b\sin v\,g)/2$，其中 $g=\max(-t\cdot U,t\cdot V)$。以下不等式一旦成立，该页至少一项中心余弦低于 $u$。

$$
g> f(v)=\frac{1-2u^2+k_b\cos v}{\sin e_b\sin v}.
$$

在 $v=r$ 取临界页的 $t=-I$。将中心共同左乘 $W^{-1/2}=h-jt$ 后，两对均值为 $Kh-Hj\,tU$ 与 $-Kh-Hj\,tV$。由 $tU=h-jN$、$tV=-h-jN$、$Hj=K$，两者都化为 $KjN$，故 $f(r)=h$。代入 $k_b=-(1+u)/(3-u)$ 和 $0.300896<u<0.300897$ 得 $f(v_0)<0.8064<h$，重放程序核对该有理不等式。$f'$ 的符号由递增函数 $-k_b-(1-2u^2)\cos v$ 决定，故整个闭外环上 $f(v)\le h$。 [两对均值判据](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

令 $\zeta=t\cdot n,\ z_n=|\zeta|,\ R=\sqrt{1-z_n^2}$。若 $z_n>h$，轴向页有 $g=z_n$。若 $z_n\le h$，在每个临界页的两向量 $ha_i\pm jb_i$ 中，取竖直分量与 $\zeta$ 同号者，在赤道上可任选同一个符号。所得七个向量的方位角等距，水平长度均为 $\sqrt{1-j^2C^2}$。取方位角最接近 $t$ 的一个，便有

$$
\max_i g_i\ge L\sqrt{1-z_n^2}+jCz_n,\qquad
L=\cos(\pi/7)\sqrt{1-j^2C^2}.
$$

右侧在 $[0,h]$ 上凹，其两端分别比 $h$ 至少大 $307076664118$ 和 $2607426181692$ 个 $10^{-14}$ 单位。因此即使 $v=r$ 公共边恰好达到 $u$，仍有一页在私有点上严格低于 $u$。

**内区的两列估计。** 在 $0<v\le v_0$，令 $w=\tan(v/2)\le1/\sqrt8$、$\gamma=\cos(v/2)$，把私有点和四个移动后的中心共同左乘 $W^{-1/2}$。中心再除以 $K\gamma$。记两对的均值为 $A+B,A-B$，半差为 $D_1,D_2$。对中心给正权重并令总权重为 $2$，得到两组加权中心 $M,M'$。若四项中心余弦均至少为 $u$，加权值 $(y\cdot M+z\cdot M')/2$ 至少为 $j/\gamma$，这里 $y,z$ 指共同旋转后的单位私有点。记 $A'=(M+M')/2,\ B'=(M-M')/2$。若还有 $y\cdot z\ge u$，则 $\eta=|y-z|/2\le j$。半和与半差正交，长度分别为 $\sqrt{1-\eta^2},\eta$。相应两列矩阵的奇异值之和给出加权值的上界，其平方为

$$
(1-\eta^2)|A'|^2+\eta^2|B'|^2+
2\eta\sqrt{1-\eta^2}|A'\wedge B'|.
$$

当 $|B'|>|A'|$ 时，上式在 $[0,j]$ 递增，因为 $j^2<1/2$。在 $\eta=j$ 处除以 $j^2$，需要严格小于 $1/\gamma^2=1+w^2$ 才能排除高度 $u$。 [两列估计的推导](appendix-e-s08-s01-s15-round-k4-fit.md#sec-appe-round-k4-edge-books)

**两极附近。** 若 $R\le w$，轴向页的两对均值为 $A\pm1$，其中 $A=(w/j)(\zeta-t\times n)$。取 $M=(1+\mu)(A+1),\ M'=(1-\mu)(A-1)$，其中 $\mu=-w\zeta/j$。由 $j>59/100$ 可知权重为正。$A'$ 纯虚且长 $wR/j$，$B'$ 的实部为 $b=1-w^2\zeta^2/j^2$，虚部为 $\mu A'$。于是 $|B'|\ge b\ge1-1/(8j^2)>1/(8j)\ge|A'|$。两列上界的平方除以 $j^2$ 后为

$$
(b+\beta wR/j)^2+\frac{w^4\zeta^2R^2}{j^4},\qquad \beta=h/j .
$$

第一项的底数为正且至多为 $1$，因为 $h<81/100<7/8\le\zeta^2$ 且 $R\le w$。第二项至多为 $w^6/j^4<w^2$，因为 $w^2\le1/8<j^2$。这也覆盖 $R=0$ 的两条法向射线。

**其余内区。** 当 $R\ge w>0$，在所选临界页中写 $N=II'$、$t=-cI+pI'+qN$。用标架 $(1,I,I',N)$ 展开四元数乘法，得

$$
\begin{aligned}
 A&=w(p,q,0,c), & B&=(1-\beta wc,0,-\beta wq,\beta wp),\\
 D_1&=(0,\beta+wc,1-wp,-wq), & D_2&=(0,-\beta-wc,1+wp,wq).
\end{aligned}
$$

取 $c\ge0$，令 $m=-p/(1-\beta wc)$、$a=-q/(\beta+wc)$ 和 $d_0=m\beta q+ap$。给两对加权如下。

$$
\begin{aligned}
 M&=(1+wm)(A+B)+(wa+w^2d_0)D_1,\\
 M'&=(1-wm)(A-B)+(-wa+w^2d_0)D_2 .
\end{aligned}
$$

只要 $1-w(|m|+|a|)-w^2|d_0|>0$，四个权重都为正且总和为 $2$。代入可消去 $A'$ 的前三个坐标，得到 $A'=wn_0N$、$B'=(1+wX,wY,wT,wV)$，其中

$$
\begin{aligned}
 \ell_0&=m\beta p-aq,\quad n_0=c+w\ell_0,\quad X=-\beta c+wmp,\\
 Y&=w\big(mq+d_0(\beta+wc)\big),\quad
 T=-\beta q+a-w^2d_0p,\quad V=\beta p+wmc-w^2d_0q .
\end{aligned}
$$

令 $D_\perp=\sqrt{(1+wX)^2+w^2(Y^2+T^2)}$，则 $D_\perp=1+wE_0$，其中 $E_0=(2X+w(X^2+Y^2+T^2))/(1+D_\perp)$。两列上界的平方除以 $j^2$ 后化为 $(D_\perp+\beta w|n_0|)^2+w^2V^2$。用 $+\beta wn_0$ 与 $-\beta wn_0$ 分别替代绝对值项，从 $1+w^2$ 减去各式，所得两个差为

$$
\begin{aligned}
 w^2(Q_0-P_0),\qquad & w^2(Q_0+P_0)+4\beta wc,\\
 Q_0&=1-2mp-X^2-Y^2-T^2-V^2-\beta^2n_0^2,\\
 P_0&=2\beta(\ell_0+n_0E_0).
\end{aligned}
$$

取 $s=w/R$、$x=c/R$，第二个差除以 $wR>0$ 得 $s(Q_0+P_0)+4\beta x$。证书逐盒找出一张页，使权重下界、$|B'|^2-|A'|^2$、$Q_0-P_0$ 及这最后一个表达式均为正。

**闭域与重放。** 由 $N_i=C(n\times a_i)-\sigma n$ 可直接从方位角求得 $c,p,q$。用 $t=(R\cos\phi,R\sin\phi,\cos\theta)$ 表示方向，令 $R=\sin\theta$。七重旋转把 $\phi$ 化入 $[-\pi/7,\pi/7]$。将 $(\phi,\zeta,i)$ 换为 $(-\phi,-\zeta,-i)$ 保持 $c$，并同时反转 $p,q$，四项判据均不变，故可取 $0\le\theta\le\pi/2$。证书用有理单位圆坐标，在 $\tan(\phi/2)\in[-1/4,1/4]$、$\tan(\theta/2)\in[0,1]$、$s\in[0,1]$ 上覆盖，令 $w=Rs$。进一步用 $x=\cos(\phi-2\pi i/7)$，所以盒面的 $R=0$ 或 $w=0$ 无需除以这些量。这些盒面参与区间计算，实际的 $v=0$ 由固定端点的构造处理。半角坐标的分母至少为 $1$，$1+D_\perp\ge1$。另外 $c\in[0,1]$ 时 $\beta+wc>0$、$1-\beta wc>0$，最后一式由 $h<81/100$、$j>59/100$ 与 $w\le1/\sqrt8$ 得到，程序在盒上也核对其严格正性。

七个方位的余弦和正弦由代数根生成。七次单位根之和给出 $8x^3+4x^2-4x-1=0$，其中 $\cos(2\pi/7)$ 是 $x>1/2$ 的唯一根。用 $[0.62348980,0.62348981]$ 夹住它，并由此核对 $\tan(\pi/14)<1/4$。整数区间以 $10^{-14}$ 为单位向外取整。每次二分保留两个闭半盒，只有当 $w$ 的下界超过 $1/\sqrt8$ 的上界时才舍去整盒，其余叶盒都找到了一张 $x>0$ 且满足全部判据的页。共访问 $6711$ 盒，$3111$ 个叶盒通过，$245$ 个叶盒在内区之外。四项判据的最小下界依次为 $35575546576461,\ 13286210667212,\ 26266806114,\ 8806268783$ 个取整单位。从实验仓库根目录运行重放。 [整数区间证书](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/quantum-geometry/replay/two-page-quaternion-check.py)

    python3 experiments/quantum-geometry/replay/two-page-quaternion-check.py --heptagon

**临界极值与亚临界指数。** 因此这本书的自由半径为 $r(e_b)$，达到普适的固定边上界，给出 $M_8(e_b)=r(e_b)$。如果某个亚临界序列在此构造收敛，且差额为 $o(\delta^3)$，E.8.1.18 的曲线选取与余量阶论证在 $(1,p)$ 内给出两个分离的单位区间组，另有一个末组。三个互不重叠的组各需至少两张临界页。七张临界页迫使至少一组恰有两张，其极限有向轴必须反向。正七边形的七根轴没有反向对，故该构造不能是这类序列的聚点。即使平面构造含有反向对，只要极限恰有七张临界页，也不能成为超三次序列的聚点。[排除七张临界极限页](appendix-e-s08-s01-s18-s01-four-terminal.md#sec-appe-round-k4-seven-critical-exclusion)
