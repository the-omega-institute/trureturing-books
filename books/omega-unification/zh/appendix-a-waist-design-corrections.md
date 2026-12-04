# G.12.4 腰部设计界与输运修正

有限尺度界及纬度依赖接续上一章的等时设计。[内在测地线上的相等行进时间](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)

## 等时路线的边界与修正

[腰部等时设计](appendix-a-waist-equal-time-designs.md)

### 擦去一组素数通道时，哪两种高度可以共报？ {#ou-waist-prime-erasure-height-windows}

`MODEL / ARGUED` 沿用反射所得的两条等时路线，用带标签的端口读出正交终线的倍角相位。把六个素数 $2,3,5,7,11,13$ 的全部无平方因子积作为地址，含 $1$，仅在 $2,5,6,11,14,15$ 读运输线。已知素数 $p$ 的通道失效时，它的全部 32 个倍数地址同时擦去。保留地址的误差各自以倍角最短圈距计。两路各拟合一个高度和一个安装，各自在保留的端口间共用。低窗为 $[14,15]$，高窗为 $[21,22]$，高减低的间距 $\Delta$ 遍历 $[6,8]$。[等时路线的端口模型](appendix-a-waist-equal-time-designs.md#ou-waist-route-clock-port-roles)

扣除安装差后，地址 $n$ 的相对相位是 $\Delta\log n/\pi+b_n/2\bmod1$，其中 $b_n$ 是运输位置的指示值。若最大相邻空隙为 $G$，其补弧就是最短覆盖弧。调节安装差使弧以零为中心，再在各端口取两种预测的短弧中点，共报所需的最小逐笔误差半宽恰为 $(1-G)/4$ 圈。只在两相位相遇处切分 $[6,8]$，每段内圆周次序固定，各空隙仿射，因而可以用端点比较找最大空隙，并求出首次穿越给定阈值的位置。

`NUM` 半宽取 $1/5$ 圈时，首次达到 $G=1/5$ 的间距是 $\Delta=21\pi/(5\log(39/5))$，只在擦去 $11$ 时达到。此时由 $35$ 指向 $273$ 的空隙是 $\Delta\log(39/5)/\pi-4$，可取高度对 $(15,15+\Delta)$ 构造共报。若改为在整个连续窗内最小化半宽，擦去 $5$ 才最有利。在 $\Delta=7\pi/\log21$ 时地址 $22,462$ 的相位相遇，最大空隙为 $7\log(91/22)/\log21-3$，此时半宽约为 $0.183885193$ 圈。

`NUM` 若两路只能选实际正零点，经典黎曼猜想给出 $\rho=1/2+i\gamma$。$\eta$ 函数在实部 $[1/4,3/4]$、虚部 $[0,22]$ 的矩形内按重数计得两枚零点，因子 $1-2^{1-s}$ 在该矩形内无零点。临界线上实值 $\xi$ 在区间 $[14.134725139,14.134725145]$ 和 $[21.022039636,21.022039642]$ 的两端均异号。两窗因而各只有一枚，恰是首两枚正纵标。这对高度在擦去 $13$ 时最接近共报，半宽仍在 $(0.2157441,0.2157443)$ 圈内。因此允许 $1/5$ 圈误差时，连续窗已有共报见证，而实际零点对任擦一组素数通道仍可辨路。这里的界针对带标签的倍角相位，若再将相位平方，正交路线的符号便会消失。[经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [空隙扫描、围道计数与符号夹逼](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7363519176)

### 缺一个地址时的高窗相容率 {#ou-waist-high-window-one-address}

`MODEL / ARGUED` 单个地址缺测时，只需从闭弧判别中删去一个点。取同样的 64 个地址，但把地址写成两个三位字 $h=(l,r)$，按 $b(h)=l\cdot r\bmod2$ 分配角色，$b=1$ 读运输，$b=0$ 读参考。每路从 $T<\gamma\le2T$ 的正零点独立按重数均匀取一个高度，各自拟合一项共同安装。若两终线的倍角方向相差 $d$ 圈，逐笔半宽取 $d/4+\eta$，记 $a=4\eta$。在地址 $n(h)$，两路高度 $\gamma,\gamma^{\prime}$ 给出相对相位 $(\gamma^{\prime}-\gamma)\log n(h)/\pi+d\,b(h)\bmod1$。两路共报等价于保留的相对相位能放进一条长 $d+a$ 的闭弧。[四端口闭弧与高窗极限](appendix-g-waist-spin-calibration.md#ou-waist-calibrated-unordered-products)

经典黎曼猜想将非平凡零点置于临界线。对六个相对素数钟，非零整数频率对应 $x=\prod_i p_i^{2k_i}\ne1$。固定频率的 Landau 公式给出归一化单高度频率均值趋零，$x<1$ 时取共轭。独立抽样使相对相位的频率均值为单高度均值的模平方，故相对钟相趋于六维 Haar 均匀律。下列相容域由有限片线性不等式给出，边界零体积，故固定 $a,d$ 升高零点窗即可用体积求极限。[经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)

`NUM` 下表给出相容比例极限中 $a^6$ 的系数。同号栏取外腿为 $\pi/8$ 的小角算例，$d=0.03464398951\ldots$、$0<a<d/6$。反射直角栏取 $d=1/2$、$0<a<1/24$。

| 可用读数 | 同号小角 | 反射直角 |
| --- | ---: | ---: |
| 完整 64 址 | $463/3150$ | $6592/525$ |
| 抽高度前已缺一址，均匀平均缺口位置 | $7215979/48384000$ | $106218733/8316000$ |
| 得知相对钟相后择一址擦去 | $18433894709/72648576000$ | $12869936309/567567000$ |

`ARGUED` 在同号临界相位附近，把偏移除以 $a$，得到由 $v\cdot(y-x)\le1$（$b(x)=0$、$b(y)=1$）定义的六维多面体 $P$。每一位的角色增量 $0,+1,-1$ 都有互不共端点的平行边作见证，去掉单个地址后仍可将相位提升到同一个局部坐标域。缺口预定为 $h$ 时，删去涉及 $h$ 的约束得 $P_h$。中间一行在同号栏对十类缺口的体积按重数平均。例如单独删掉全零地址得到 $1237/8400$，删掉全一地址则得到 $179/1200$。直角栏对每个固定缺口都相同，因为 64 个半圈中心按重数遍历各类地址。事后选缺口的可行域为 $U=\bigcup_h P_h$。在 $P$ 外，若两个缺口都可行，唯一被违反的地址对必以这两个缺口为端点。扣除这部分重叠便得到同号栏的择址体积。直角时每个中心容许两种相反定向。两种有理三角剖分均将 $U\cap(-U)$ 的体积归结为 459 项计算，给出 $193/1260$，故择址系数为 $64[2\operatorname{vol}(U)-193/1260]$。[单址擦除的精确体积](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360523842)

`ARGUED / NUM` 完整地址的近直角情形取 $d=1/2-\lambda a$，其中 $0<a<1/24$、$\lambda\ge0$、$(6+\lambda)a<1/4$。固定这些参数升高零点窗，相容率趋于 $a^6D(\lambda)$。在 $\lambda=0$ 时 64 个中心均有贡献，$D(0)=6592/525$。有理截面给出 $D(1/4)=1140366836701/1341204480000$。在半圈中心 $z/2$ 附近写相对钟相为 $z/2+av$，令 $b^{\prime}(h)=b(h)+z\cdot h\bmod2$。第一种闭弧方向要求每对 $b^{\prime}(x)=0$、$b^{\prime}(y)=1$ 的地址满足 $v\cdot(y-x)\le1-\lambda[1-b(y)+b(x)]$，第二种方向交换两类。每个非零中心按 $z\cdot h$ 的奇偶把地址分成两半，在这 126 个半部中，每个都能从两种角色各取一对地址，使两对的逐坐标和相同。相应两条不等式相加给出 $0\le2(1-2\lambda)$。小于 $1/2$ 时局部不等式在中心严格成立，留下正体积邻域。等于 $1/2$ 时等和见证迫使约束取等，只留下零体积截面。此后也只有原点贡献正体积，故 $\lambda\ge1/2$ 时 $D(\lambda)=463/3150$。[近直角的有理见证](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7359386214) · [过渡截面的计算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360523842)

### 时空 Ricci 曲率区分等时路线的首腿 {#ou-waist-spacetime-ricci-first-legs}

下面在[腰部等时设计的同一组路线](appendix-a-waist-equal-time-designs.md#ou-waist-developed-triple-handedness)上比较一次和两次接合。

**把时钟方向也换掉，两条首腿能重合吗？** 在上述路线所在的腰部之外再取一份相同的腰部，以两者的乘积作为爱因斯坦方程的初始空间。初始外曲率为零，两个规范场取各自标架联络的纯磁曲率，动能系数为正。再允许一个空间初值为常数、动能非负的中性标量。沿初始片的未来单位法向 $n$ 发出自由落体钟。总动量密度为零，因而 $n$ 是时空 Ricci 算子的本征方向。对每个单位空间方向 $v$，至少一个磁场与它的内缩非零，故 $\operatorname{Ric}(n,n)+\operatorname{Ric}(v,v)>0$。法向本征值严格低于全部空间本征值。完整时空曲率由此标出 $n$；即使观察坐标允许洛伦兹推动，局部等距也须保持这条类时线。[满足约束的初值与自由落体加速度](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356337949)

借助这个法向，把四阶曲率张量投到 $n^\perp$。由于初始外曲率为零，高斯方程给出的正是空间内禀曲率。双腰点上写 $q=4+2\sqrt2$，空间 Ricci 在两个经向上取 $2q$，在四个球面方向上取 $q+q^2/2$。令 $P_m$ 投到经向本征平面。两次接合的首腿沿腰球，单位切向满足 $|P_m v_2|=0$。一次接合的首腿 $AK$ 长为 $\ell$，终点离腰面的子午距离为 $d$。短测地线留在腰面一侧，该距离沿程是凹函数，故 $|P_m v_1|\ge d/\ell$。在本族中 $d/\ell$ 趋于 $1/(6+\sqrt{15})$。所以两首腿在同一张曲率确定的空间切片上的 Ricci 读数极限相差 $0.1691218\ldots$。若首腿按非零速率提升成类时路线，把四速度投到上述空间并归一化，即可测同一读数。这项区分在初始自由落体短尺加速度已调成各向同性时依然存在。[时空法向、有限弧长下界与推动容差](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7356292406)

### 首拐角之间的快门与调制开关 {#ou-waist-shutter-modulation-switch}

`MODEL / ARGUED` 沿用对称同侧腰球路线，取 $0<\epsilon\le\pi/8$、$\beta=\arctan((1+\sqrt2)\tan\epsilon)$。一转、两转的角长分别为 $(\epsilon+\beta,\epsilon+\beta)$ 和 $(\epsilon,2\beta,\epsilon)$，总角长都是 $L=2(\epsilon+\beta)$。按共同恒速行进，转弯处无停留。把总用时归一为一，名义快门放在两路首拐角时刻 $\epsilon/L$、$1/2$ 的正中点，到两角的距离都是 $\delta_*=\beta/(2L)$。每份副本允许用任意固定端点的严格递增时标移动快门，最大位移为 $\delta$。[同一路线的全程调时界](appendix-a-waist-equal-time-designs.md#ou-waist-mounting-time-tolerance)

以短测地线闭合快门前的路径，共用旋子标架取参考 $1$。当 $\delta<\delta_*$，一转的前缀都在首腿，旋子仍为单位元。两转的前缀已进入中腿，旋子为 $(1+ti)/\sqrt{1+t^2}$。若已走过中腿角长 $v$，由两腿的旋子乘积取径向与实部分量之比，得到 $t=\tan(\epsilon/2)\tan(v/2)$。因此每份两转副本都有

$$
t\ge t_*=\tan(\epsilon/2)\tan\bigl(L(\delta_*-\delta)/2\bigr)>0.
$$

时标达到 $\delta_*$ 时，两转快门可落在首角，一转快门仍可留在首腿，两路都能读到单位前缀旋子。

每条记录制备同一路线的两份副本。它们共用按解析重数 $m_\gamma$ 加权的正纵标 $\gamma$，质量为 $m_\gamma/[\lambda_1(\gamma^2+1/4)]$，其中 $\lambda_1$ 为第一 Li 系数。临界线上的共轭两侧质量相等，故冻结恒等式给出的全质量 $2\lambda_1$ 在正侧恰取一半。写 $Z=200/(\gamma^2+1/4)$、$X=Z-\mathbb E Z$、$V=\operatorname{Var}Z>0$。从上式制备中独立抽公平开关 $B\in\{0,1\}$ 和公平符号 $S\in\{-1,1\}$，二者也相互独立。第 $\ell$ 份副本选地址 $2$ 的概率为 $p_\ell+BSA X$，否则选 $0$，其中 $A>0$ 是共用增益。两个符号下概率都须合法。先抽取包含高度、两份基准与两份调时的完整向量。这些量可在两份之间相关。给定整个向量后，$(B,S)$ 在四个设置上仍均匀。给定上述控制量后，各副本的门址和点击各自抽取，两份的抽样相互独立。只保留 $B$ 与点击总数 $K$。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [第一 Li 质量的冻结求和恒等式](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_complex_pairWeight_hasSum)

在斜率 $t$ 处，地址 $0,2$ 的平方内积依次为 $1/(1+t^2)$、$(1-t)^2/[4(1+t^2)]$。用点击函数 $H(u)=8(1-u)(1+4u)/15$，记两地址响应依次为 $a(t)$、$a(t)+s(t)$。允许的斜率小于 $1/2$，在此范围 $s(t)>0$ 且从 $s(0)=4/5$ 严格递减。每份的点击均值为 $a(t_\ell)+s(t_\ell)(p_\ell+BSA X)$。取两均值的乘积，对 $S$ 平均，再用开关相减，基准双击率与一次项都消去：

$$
C=\Pr(K=2\mid B=1)-\Pr(K=2\mid B=0)
=A^2\mathbb E[s(t_1)s(t_2)X^2].
$$

两组的平均计数相等，三格概率差因而是 $(C,-2C,C)$。取值域长为一的读头 $(2B-1)(1/2-\mathbf 1_{\{K=1\}})$ 的期望正是 $C$。所以对两路各自可选的调时和基准，$(B,K)$ 的总变差至少为 $A^2V[s(0)^2-s(t_*)^2]$。取 $A=1/40$，这项双击对比的系数就是 $1/1600$。到 $\delta_*$ 可共用单位前缀和同一基准，整张联合律精确重合，故快门位移阈值是锐的。

`NUM` 取 $\tan\epsilon=1/3$、$\delta=4/25$、$A=1/40$，快门区间的斜率端点约为 $0.00154266,0.05545826$。用前八枚正纵标的区间对全谱方差作下界，得到保留 $B$ 的总变差大于 $1.68\times10^{-8}$。 [正纵标区间](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)若上报的两张联合律还分别有总变差误差 $\eta_1,\eta_2$，可从保证间隔中扣除 $\eta_1+\eta_2$。这个读数误差预算独立于前面的快门位移预算。

`ARGUED / NUM` 擦去 $B$ 即可精确同报。一转取基准 $1/2$。两转让两份共用斜率 $l=1/500$ 或 $h=1/20$，取后者的概率为 $w$，混合独立于纵标。以 $\bar a=(1-w)a(l)+wa(h)$、$\bar s=(1-w)s(l)+ws(h)$ 记混合响应的基准与增量。选固定基准 $p(w)=(2/5-\bar a)/\bar s\in(0.50,0.51)$，使每次点击均值保持 $2/5$。擦去开关后，两转减一转的双击率差为

$$
\begin{aligned}
D(w)={}&w(1-w)\bigl[a(h)-a(l)+(s(h)-s(l))p(w)\bigr]^2\\
&-\tfrac12 A^2 V\bigl[s(0)^2-(1-w)s(l)^2-ws(h)^2\bigr].
\end{aligned}
$$

方差下界给 $D(0)<0$，由 $0<Z<1$ 得到的 $V\le1/4$ 给 $D(1/2)>0$。连续性遂给出对完整 Li 律适用的精确碰撞，同均值、同双击率固定了全部三格概率。若另将末端旋子投影到一转旋子直线上，两路份额仍相差大于 $0.00163386$。[快门几何、开关对比与精确同报计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346185181)

### 腰部最优设计的区间界 {#ou-body-intrinsic-waist-global-enclosure}

`ARGUED` 对曲率校准分析器，满足全程乘积、在腰部附近等时的设计，其 Cayley 首项系数上确界位于 $(0.02032502,0.02032510)$。严格可行的下界使用中央纬向腿。把较短的外侧法向腿长归一为一，令较长者为 $c\ge1$，中央腿长为 $b>0$。置 $x=\cos\theta$、$s=\sin\theta$ 且 $x,s\ge0$，并写 $h=1/\sqrt2$、$R=h-1/2$、$e=R/h$。按反射与交换外腿，两种经向符号选择有同一三腿总长
$$
T=h\sqrt{x^2+e^2s^2}+Rb+ch\sqrt{s^2+e^2x^2},
$$
位移幅度分别为
$$
(M,U)=
\begin{cases}
\bigl(h(x+cs),R\sqrt{b^2+(cx-s)^2}\bigr),\quad &\text{aligned},\\
\bigl(h|x-cs|,R\sqrt{b^2+(cx+s)^2}\bigr),\quad &\text{opposite}.
\end{cases}
$$
第一行为经向同号，第二行为经向反号。切平面极限中，一次接合长度的最大值在 $M\ge U$ 时为 $M+U$，在 $M\le U$ 时为 $\sqrt{2(M^2+U^2)}$。长度区间下端为 $\sqrt{M^2+U^2}$。这些长度条件来自前述共角计算，严格跨越可提起为实际内在测地构造。

待估计的系数是 $bc/[8(1+b^2+c^2)^{3/2}]$。在 $1\le c\le2$、$1/2\le b\le2$ 外，对另一腿长求解析最大值得上界 $(2/5)/(12\sqrt3)$。在盒内，经向同号时有 $M>U$，因为 $x+cs\ge1$ 且 $U\le\sqrt8R<h$。写 $D=\sqrt{x^2+e^2s^2}+c\sqrt{s^2+e^2x^2}-x-cs$。可行不等式等价于如下上限
$$
b\le\frac{e(cx-s)^2}{2D}-\frac{D}{2e}.
$$
由于 $D>0$，把 $D+eb\le e\sqrt{b^2+(cx-s)^2}$ 平方即得此界。把 $D$ 的两个差作有理化，可见 $D\ge e^2/2$。固定 $c$ 时，系数在 $b$ 到达 $\sqrt{(1+c^2)/2}$ 前严格增加，所以取此值、上述上限和盒上边的最小值，即可界定这一情形。

经向同号时对 $c,s$ 盒最长边二分，反号时对 $c,s,b$ 盒最长边二分。排除超过长度上界或低于目标系数的区间。算术采用精确二进有理区间和外向平方根。若同号上限活跃，就沿 $c,s$ 的一阶偏导使用中心估计。重放以 8,637 个同号区间和 5,131 个反号区间核验上界。中央腿为经向时已有更小的上界。

下界见证取 $c=8063/5000$、$b=98583/100000$、$\tan(\theta/2)=201/1000$，并取经向同号。外向区间重放核验 $M>U$ 和 $\sqrt{M^2+U^2}<T<M+U$，系数大于 $0.02032502$。在仓库根目录运行 `python3 books/omega-unification/replay/intrinsic-waist-design.py` 可复算这些界。

### 唯一的最优腰部形状 {#ou-body-intrinsic-waist-maximizing-shape}

`ARGUED` 约去前述反射、交换和尺度后，极限问题有唯一的最优形状。其经向分量同号，且达到边界 $T=M+U$。归一化参数满足
$$
\begin{aligned}
1.612565231464&<c_*<1.612565231467,\\
0.386359355248&<s_*<0.386359355251,\\
0.98579857042&<b_*<0.98579857045 .
\end{aligned}
$$
最优系数落在 $(0.02032509493820270,0.02032509493820285)$。

用严格可行下界 $0.02032502$ 重新执行上界搜索。经向同号分支保留 $(c,s)$ 中的矩形 $[1.605,1.620]\times[0.380,0.394]$。重放排除矩形外的同号区域和全部反号区域。矩形内部，长度上限 $b_{\max}(c,s)$ 严格介于 $1/2$ 与 $\min(2,\sqrt{(1+c^2)/2})$ 之间。因此系数沿 $b$ 严格增大直至该上限。记取上限时的系数为 $F(c,s)$。

在 $24\times24$ 个格元上做外向区间微分，得到 $F$ 的负 Hessian 矩阵下界 $0.0056 I$。重放取有理圆心 $q=(1.612565231465483,0.386359355249521)$ 和半径 $r=2\times10^{-12}$。圆盘在矩形内部，且 $2\|\nabla F(q)\|<0.0056r$。强凹性给出 $\|v\|=r$ 时 $F(q+v)<F(q)$，故圆盘内部存在驻点。严格凹性使它成为整个矩形的唯一最大点。同一个曲率界将驻点到 $q$ 的距离限制在 $\|\nabla F(q)\|/0.0056$ 内，并把系数增量限制在 $\|\nabla F(q)\|^2/(2\cdot0.0056)$ 内。

达到长度上限时，$M,U>0$ 且 $\sqrt{M^2+U^2}<M+U$。固定其他参数，略微减小 $b_*$，便有 $\sqrt{M^2+U^2}<T<M+U$。所得严格可行设计可提升为内在测地线上的等时比较，其系数逼近边界值。故驻点既给出内在构造族的上确界，也给出闭极限问题的唯一最优形状。

### 最优倾角的有限尺度长度上限 {#ou-body-intrinsic-waist-finite-cap}

`ARGUED` 固定归一化倾角 $c_*,s_*$，沿前述倾斜构造取法向腿角 $\epsilon,b\epsilon,c_*\epsilon$ 的精确三段顶点。对充分小的正 $\epsilon$，局部等长阈值为
$$
b_\epsilon=b_*-\nu\epsilon^2+O(\epsilon^4),\qquad
0.65338161<\nu<0.65338162 .
$$
其中 $b_*$ 是唯一最优形状的切空间长度上限。$b=b_\epsilon$ 时有一次接合路线与三段路线等长。邻近的较小取值给出严格夹逼，邻近的较大取值没有等长的内在一次接合路线。

记 $c=c_*$、$s=s_*$、$x=\sqrt{1-s^2}$、$a=x$、$d=cs$、$A=s$、$D=cx$，以及 $k=\sqrt{b^2+(D-A)^2}$。两端纬度为 $a\epsilon+O(\epsilon^3)$ 与 $-d\epsilon+O(\epsilon^3)$。两端虚部单位方向夹角为 $k\epsilon+\ell_3\epsilon^3+O(\epsilon^5)$，其中
$$
\ell_3=\frac{(D-A)(c^3xs^2-sx^2)/3-b^2(A^2+AD+D^2)/6}{k}.
$$
两条外腿在其角向截面内的方位角为 $\arctan(s\tan\epsilon)$ 和 $\arctan(x\tan(c\epsilon))$。总角位移的余弦等于这两个方位角之差的余弦，加上两方位余弦的乘积乘以 $\cos(b\epsilon)-1$。展开端点纬度 $\arcsin(x\sin\epsilon)$ 和 $-\arcsin(s\sin(c\epsilon))$，得到经向长度的三次系数 $m_3=-h(xs^2+s x^2c^3)/6$。

因为 $M>U$，切空间的两个最大点都由一个完整角向腿和一个经向腿组成，次序相反。任意长度可比的候选折点按尺度归一化后有界。趋近切空间最大值的任何折点序列只能趋近这两个最大点之一。在每个最大点附近，对两条正交方程应用隐函数定理，得到归一化折点的一条光滑曲线。自由坐标是垂直于端点角向大圆的分量。因为 $k>0$，角向方程对截面内角坐标的导数非零。由于两度量的经角向比例不同且 $a+d>0$，经向方程独立。关于截面的反射使长度对自由坐标为偶函数。在零尺度，长度随角向腿增至 $U$ 而增大，且角向腿在 $U$ 处有严格的二次极大，故长度二阶导数严格为负。于是充分小的正尺度下两个局部最大点都留在截面内。

考虑切空间中角向腿置后的分支，取左端经度为零。至三次阶，折点纬度比右端纬度多 $v\epsilon^3$，经度为 $w\epsilon^3$。实际度量与法向度量在角向的纬度 Christoffel 符号分别为 $R\lambda/h+O(\lambda^3)$ 和 $\lambda+O(\lambda^3)$。折点的三次修正满足
$$
h^2(a+d)\left(-v-\frac{R}{h}\frac{dk^2}{2}\right)-R^2kw=0,
\qquad
(a+d)\left(-v-\frac{dk^2}{2}\right)-kw=0 .
$$
这是将折点两组测地对数的内积展开至 $\epsilon^4$ 所得。因此 $v=-Rdk^2/[2(h+R)]$ 与 $w=-h(a+d)dk/[2(h+R)]$。前腿长度的三次项为 $m_3-hv$。用角向半径 $h\cos\lambda-1/2$ 的展开，后腿的三次项为 $R(\ell_3-w)-hd^2k/2$。倒转路线会交换端点幅度 $a$ 与 $d$。故分支 $t\in\{a,d\}$ 的三次系数为
$$
J_3(t)=m_3+R\ell_3-\frac{ht^2k}{2}
       +\frac{hRt k(k+a+d)}{2(h+R)}.
$$

三段路线的中腿是腰部测地线，三次项为零。以 $z$ 为一条外腿的法向角参数，其纬度和方位角为 $\arcsin(p\sin z)$ 与 $\arctan(q\tan z)$，其中 $p^2+q^2=1$。展开实际度量下的速率，得到长度的三次系数 $p^2q^2(2R^2-Rh-h^2)/(6\sqrt{h^2p^2+R^2q^2})$。这也是内在距离的三次系数。在局部经纬坐标中，度量在腰部无线性项，两条路径的一阶轨迹相同，固定两端的三次路径变化与恒定一阶速度的交叉项积分为零。外腿两项相加得
$$
T_3=\frac{x^2s^2(2R^2-Rh-h^2)}6
\left(\frac1{\sqrt{h^2x^2+R^2s^2}}+
\frac{c^3}{\sqrt{h^2s^2+R^2x^2}}\right).
$$

取 $b=b_*$，重放将 $J_3(a)-T_3$ 界定在 $(-0.179629,-0.179627)$，将 $J_3(d)-T_3$ 界定在 $(-0.045054,-0.045053)$。两分支均短于三段路线，且 $d$ 分支较长。$\epsilon\mapsto-\epsilon$ 下的纬度和有符号经度反射使除以尺度后的长度成为偶解析函数。长度差除以 $\epsilon$ 后，对 $b$ 的首阶导数为 $R(b_*/k-1)<0$。隐函数定理给出所述阈值，其中 $\nu=(T_3-J_3(d))/[R(1-b_*/k)]$。切空间长度较短的内部角向构型仍短于三段路线。结合光滑的局部最大值，即得严格夹逼和阈值处的精确等长。用高 RH 零点做 Cayley 标定后结论依旧成立，因为正尺度仍满足 $\epsilon^2\sim1/[4(1+b_*^2+c_*^2)\gamma^2]$。

### 法向输运读数的下一阶 Cayley 项 {#ou-body-intrinsic-waist-cayley-correction}

`ARGUED` 对前述角向中腿等时构造，取大的 RH 正零点纵坐标作 Cayley 标定，最大的法向球面横向读数满足
$$
\chi_{\max}(\gamma)=C_*\gamma^{-2}-B_*\gamma^{-4}+O(\gamma^{-6}),
\qquad
0.00291316702<B_*<0.00291316703 .
$$
首阶系数 $C_*$ 与曲率标定下的首阶系数一致。这里读的是顶点法向的精确球面输运，顶点和行程时长仍由弧体内在测地线给出。[球面横向分析器](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)

置 $S=1+b_*^2+c_*^2$ 与 $P=1+b_*^4+c_*^4$。在 $c_*,s_*$ 处，有限尺度长度上限给出 $b=b_*-\nu\epsilon^2+O(\epsilon^4)$，而时钟为
$$
-\log(\cos\epsilon\cos(b\epsilon)\cos(c_*\epsilon))
=\tfrac12 S\epsilon^2+(P/12-b_*\nu)\epsilon^4+O(\epsilon^6).
$$
Cayley 重叠给出时钟 $\gamma^{-2}/8-\gamma^{-4}/64+O(\gamma^{-6})$。四法向行列式的绝对值为 $\sin\epsilon\sin(b\epsilon)\sin(c_*\epsilon)$，端点夹角的正弦为 $1/\sqrt{4\gamma^2+1}$。以行列式除以该正弦的两倍，再代入时钟得到
$$
C_*=\frac{b_*c_*}{8S^{3/2}},\qquad
B_*=C_*\left(\frac5{48}+\frac{P}{16S^2}
          +\frac{\nu(S-3b_*^2)}{4b_*S^2}\right).
$$
末项来自内在等时约束。同一区间重放验证，它对 $B_*$ 的贡献落在 $(0.00026691279,0.00026691281)$。

用三条法向腿角的欧氏范数归一化，所得比值与角向方位属于紧集，边界允许零腿长比。精确乘积时钟使该范数一致趋零，归一化读数一致趋向首阶系数。任何首阶系数极限非零的内在等长序列，都可取子列得到切空间等长。因为按尺度归一化的折点有界，精确正交与等长方程在极限中归结为切空间方程。因此唯一的极限最优形状迫使所有最大化序列趋近 $(c_*,s_*,b_*)$。在这个邻域，同一组隐函数在固定 $\gamma^{-2}$ 时给出光滑的有限长度上限，仍由较长的分支实现。由严格为正的首阶导数及连续性，精确读数沿 $b$ 增大至上限。取上限后，除去尺度的读数是 $F(c,s)$ 以 $\gamma^{-2}$ 为参数的光滑扰动。$F$ 的 Hessian 可逆，驻点位移为 $O(\gamma^{-2})$，局部严格凹性仍成立。因为 $F$ 在 $(c_*,s_*)$ 处的一阶导数为零，此位移对除去尺度后的读数仅有 $O(\gamma^{-4})$ 的影响。

一次接合的法向输运读数精确为零。若两次读数各有界为 $\eta$ 的加性误差，最大分离的一对路线能够确定区分，当且仅当 $\eta<\chi_{\max}(\gamma)/2$。等号处两次读数可以在中点重合。

### 实际与法向输运在下一阶分开 {#ou-body-intrinsic-waist-actual-quartic}

`ARGUED` 在固定倾角 $c_*,s_*$ 采用前述精确有限尺度等时路线，并用大的 RH 正零点纵坐标作 Cayley 标定。在腰部顶点 $B$，以极限端点位移的逆曲率方向配准单位分析轴。在经向及两个角向坐标中，它是
$$
u=\frac{(-x-c_*s_*,\ b_*,\ c_*x-s_*)}{\sqrt{1+b_*^2+c_*^2}},\qquad x=\sqrt{1-s_*^2}.
$$
沿内在边将该轴及有向横向标架从 $B$ 输运到 $A$。两条路线均沿同一条从 $D$ 到 $A$ 的直接测地线返回，再比较输运后的标架。反对称读数之差的绝对值满足
$$
\Delta_{\mathrm{body}}(\gamma)=C_*\gamma^{-2}-B_{\mathrm{body}}\gamma^{-4}+O(\gamma^{-6}),
\qquad 0.0013631012<B_{\mathrm{body}}<0.0013631017 .
$$
在这种配准下，一次接合闭路自身有非零四次读数，带符号系数落在 $(0.0026087133,0.0026087136)$。对应的法向闭路横向读数为零。两个仪器的首阶分离相同。在 $\gamma^{-4}$ 阶，法向仪器的损失较大，系数差落在 $(0.0015500653,0.0015500660)$。

将实际切向量写为经向坐标 $m$ 与配准角向方向 $n$ 处单位球切面的角向向量 $v$。两个分量都用物理正交归一长度。对于角向端点为 $n_0,n_1$ 的边，两点的角向大圆给出全测地经向截面。垂直于截面的角向方向沿该截面平行。截面内两个标架向量的联络转角为 $\phi=\int\sin\lambda\,dr$，其中 $r$ 是单位大圆上的有符号弧长。以 $p_0,p_1$ 表示与 $r$ 定向一致的起止角向方向，以 $H$ 表示普通的球面短弧输运。实际边给出
$$
(m,v)\longmapsto
\bigl(m\cos\phi-(v\cdot p_0)\sin\phi,\
      Hv+p_1[m\sin\phi+(v\cdot p_0)(\cos\phi-1)]\bigr).
$$
例如令 $\xi=n_0\times n_1$，球面输运为 $Hv=v+\xi\times v+\xi\times(\xi\times v)/(1+n_0\cdot n_1)$。这些式子在同一个环境角向空间中表示所有输运。

将端点纬度写为 $\lambda_i=\epsilon l_i+\epsilon^3 j_i+O(\epsilon^5)$，有符号角位移写为 $k\epsilon+k_3\epsilon^3+O(\epsilon^5)$。置 $\bar l=(l_0+l_1)/2$ 与 $\bar j=(j_0+j_1)/2$。$\phi$ 的 $\epsilon^2$ 系数为 $k\bar l$，其 $\epsilon^4$ 系数为
$$
k\bar j+k_3\bar l+\frac{R}{12h}k^3\bar l
  +\frac{h}{6R}k(l_1-l_0)^2\bar l
  -\frac{k}{24}(l_0^3+l_0^2l_1+l_0l_1^2+l_1^3).
$$
在 $[0,1]$ 上仿射参数化短测地线，首阶纬度为 $l(t)=l_0+(l_1-l_0)t$，角速度为 $k$。由测地线方程可得，两端为零的三次修正在纬度方向的二阶导数为 $-Rk^2l(t)/h$，在角向弧长方向为 $2hk(l_1-l_0)l(t)/R$。积分 $\sin\lambda\,dr$ 得到上式。它也适用于从 $A$ 到一次接合折点的边，该边的角位移从三次阶开始。

重放将端点与折点的三次展开代入，包括 $b=b_*-\nu\epsilon^2+O(\epsilon^4)$，并把各边输运复合至四次。在腰部配准标架中取反对称部分，再代入 Cayley 时钟展开。同时反转纬度和两个角坐标固定腰部顶点，并在该点作用为负恒等。它将 $\epsilon$ 异号时的闭路互相共轭，故配准后的矩阵是 $\epsilon$ 的偶函数。代入时钟即得所述余项。在仓库根目录运行 `python3 books/omega-unification/replay/intrinsic-waist-holonomy.py` 可复算区间界。

### 共同标架如何读出双零分支的相对输运？ {#ou-waist-double-null-fixed-frame-expansion}

[等半径、等轴量的腰面路线](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative)给出以下小参数展开。这里 $g=\gamma^{-2}$、$h=1/\sqrt2$、$R=h-1/2$、$q=(R/h)^2$，而 $C_*=(1+h/R)/24$。

`ARGUED` 在半径和轴量同时同报的分支，$x/g\to(\sqrt2-1)/24$，$z/g^2\to(2\sqrt2-1)/576$。两虚半径各为 $(\sqrt2/384)g^2+O(g^3)$，方向趋正交。在已登记的共同标架中，两 lift 的夹角为
$$
\delta=\arccos\langle q_1,q_3\rangle
=\frac{\sqrt2 h}{16R}\frac{C_*q}{1-q}g^2+O(g^3)
=\frac{g^2}{192}+O(g^3).
$$
相对闭环 $q_3\bar q_1$ 的标量部是 $\cos\delta$，在两条路线共享的任意标架下保持。它记录两输运之间的关系，而两个单闭环的共轭类在这里相同。

共同标架已登记时，按该分支的角增量作 $e_m\times$ 旋转，得到 $v_1/|v_1|\to-e_z$、$v_3/|v_3|\to e_a$。在 $e_a,e_z$ 坐标同取正号的 Hurwitz 半单位上，翻位前概率差为 $\sin\delta$ 阶。公共翻位率已校准且与 $1/2$ 分离，并取 $0<\rho\le1/4$，最优固定样本阶为 $\Theta(\gamma^8\log(1/\rho))$，下界涵盖任意自适应单位探针。端点轴平面的所有参照在此分支都严格同报。

### 共同分析轴偏角下的锐损失 {#ou-body-intrinsic-waist-analyzer-cone}

`ARGUED` 在同一对内在等时构造中，记 $V(\gamma)$ 为腰部标架下一次接合闭路与两次接合闭路之差的反对称旋转向量。对充分大的 $\gamma$，配准后的带符号间隔为 $u\cdot V(\gamma)>0$。若两次读数用同一个单位轴，其与 $u$ 的夹角至多为 $\alpha\in[0,\pi/2]$，最小的绝对间隔恰为
$$
\max\bigl(0,(u\cdot V)\cos\alpha-\|V-(u\cdot V)u\|\sin\alpha\bigr).
$$
最不利的轴横向分量指向 $V$ 的横向部分的反方向。偏角从零变化到 $\alpha$ 时，带符号间隔连续地从 $u\cdot V$ 降到上式截断前的数值。两次读数各有至多 $\eta$ 的加性误差时，确定区分的充要条件是两倍 $\eta$ 小于此间隔。

记 $a=x$、$d=c_*s_*$、$A=s_*$、$D=c_*x$ 和 $S=1+b_*^2+c_*^2$。在腰部经向与两个角向上，旋转向量的首项为
$$
V(\gamma)=\gamma^{-2}W+O(\gamma^{-4}),\qquad
W=-\frac{(b_*(D+A),\ aA+2dA-dD,\ 2b_*d)}{8S}.
$$
以 $B$ 为原点，两次接合闭路的首阶有向面积由相邻顶点位置 $C,D$ 和 $D,A$ 的叉积之和除以二给出。一次接合闭路的切空间折点为 $(-hd,0,RA)$，三角形面积是折点与端点相对 $A$ 的两个位移叉积的一半。将腰部曲率算子和尺度 $\epsilon^2\sim\gamma^{-2}/(4S)$ 作用于两者之差即得 $W$。它在 $u$ 上的投影为 $C_*$，区间重放给出
$$
0.05718985109<P_\perp<0.05718985112,\qquad
P_\perp=\|W-C_*u\| .
$$

在关键标定尺度 $\alpha=\kappa\gamma^{-2}$ 下，固定 $\kappa\ge0$，可保证的间隔为
$$
C_*\gamma^{-2}-(B_{\mathrm{body}}+\kappa P_\perp)\gamma^{-4}+O(\gamma^{-6}).
$$
相对于理想法向读数，在四阶保有实际读数优势的充要条件为 $\kappa<(B_*-B_{\mathrm{body}})/P_\perp$。临界值落在 $(0.02710385,0.02710387)$。这给出了共同线性读数轴偏移时损失的分辨率。

[腰部以外的倾斜接合障碍](appendix-a-tip-joint-clock-and-transport.md#ou-body-intrinsic-nonwaist-obstruction)也适用于趋近尖点的路线族。

### 随机安装轴何时保留前两阶矩？ {#ou-waist-three-mount-moments}

`MODEL / ARGUED` 对会合时子午份额为 $p$ 的指针，将子午分量取为 $\sqrt p$，把单位角向分量登记在方位 $\phi$。两路共用同一子午线、标架和续程律。以共轭对称的律抽取实际带符号纵坐标 $\gamma$，在 RH 的临界线上写 $z_\gamma=(\rho-1)/\rho=c_\gamma+i s_\gamma$。假设 $\mathbb E s_\gamma^2>0$。独立抽取无向安装轴 $\alpha\bmod\pi$，在它与子午方向张成的平面内施加凯莱转角。合并安装和纵坐标之后，只记录子午份额 $Y=(\sqrt p\,c_\gamma+\sqrt{1-p}\,s_\gamma\cos(\phi-\alpha))^2$。 [经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [固定轴共用续程](appendix-a-actual-normal-frame-dynamics.md#thm-ou-equal-share-continuation)

前两阶矩对所有入射指针都只依赖 $p$，当且仅当 $\mathbb E e^{2i\alpha}=\mathbb E e^{4i\alpha}=0$。共轭平均消去角向余弦的奇次幂，留下二次和四次谐波。取 $p=0$，两个非零系数分别正比于 $\mathbb E s_\gamma^2$ 和 $\mathbb E s_\gamma^4$，便得到必要性。置 $z=e^{2i\alpha}$，上述条件使 $1,z,z^2$ 在安装律下正交归一，故至少需要三个轴。恰有三轴时，加权取值矩阵的行也正交归一，行范数给出 $1/3$ 的权，行内积给出相邻轴的间隔 $\pi/3$。

取一个轴为方位零。三轴与两共轭符号合并后，六个等距方向上的 $\cos^2,\cos^4,\cos^6$ 均值为 $1/2,3/8,(10+\cos(6\phi))/32$。因此在前三阶矩中，两方位只在第三阶留下差值 $(1-p)^3\mathbb E s_\gamma^6[\cos(6\phi)-\cos(6\psi)]/32$。在固定 $p<1$ 下，三阶矩相同恰当 $\psi\equiv\pm\phi\bmod\pi/3$，这两种变换在每个绝对高度都只重排六个方向，故一个三阶矩即确定合并后的完整读数律。$p=1$ 时无角向依赖。

实际续程从会合点沿子午线到 $r_*=-\arcsin(3/5)/\sqrt2$，在该纬面沿所选大圆方向走带符号角距 $\arg z_\gamma/f'(r_*)$，再沿子午线回腰面，在腰面折返同一角弧。该处 $f'(r_*)=3/5$，纬面一腿在随动标架中给出所需转角，腰面折返只撤去角位移。每次抽取后两路共走这一闭程。 [随动标架的联络](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)

取 $A=(1,0,0)$、$B=(60,11,0)/61$、$C=(180,33,244)/305$、$D=(2281,-264,2928)/3721$。三条劣大圆弧 $A\to B\to C\to D$ 有两次同向直角转弯，总角长 $L=2\arccos(60/61)+\arccos(3/5)$。取单转路线的两腿角长为 $(L\pm h)/2$，其中 $\cos h=17653/18605$。两腿余弦之积为 $A\cdot D$，在同一转向侧取直角折点即可。两路等长，同速时等时。双转的逐腿累计法向钟比单转高 $\log(2281/2160)$。用同一根初始份额为 $1/2$ 的指针，把单转抵达方位定为零，双转方位差记为 $\vartheta$。闭合回路的球面输运给出 $|\tan(\vartheta/2)|=(q_1-q_2)/(1+q_1q_2)$，其中 $q_1=(\sqrt{18129}-109)/(\sqrt{18129}+109)$，$q_2=11/122$。

`NUM` 对首对共轭零点等权取样，单转减双转的三阶矩差为 $s_{\gamma_1}^6[1-\cos(6\vartheta)]/256$。用首个正纵坐标区间计算，差值落在 $(7.7,7.9)\times10^{-12}$。若每路的实际安装与带符号高度的联合律偏离指定律的总变差至多 $\eta$，且每个份额的加性误差至多 $e$ 后截到 $[0,1]$，则 $2\eta+6e$ 小于此真实差值时，三阶矩的次序仍保持。 [首个正纵坐标区间](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery) · [安装条件、路线与区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326260433)

### 两次凯莱续程需要哪一种符号公平？ {#ou-waist-two-cayley-continuations}

`MODEL / ARGUED` 取 $c_0=\cos(\pi/8),s_0=\sin(\pi/8)$，会合路线的端点为 $A=c_0 i+s_0k$、$D=c_0 j+s_0k$。单转路线 $A\to k\to D$ 与双转路线 $A\to i\to j\to D$ 的总角长均为 $3\pi/4$，各折点均为直角。在腰面输运共同的初始角向指针 $j$，得到正交的 $s_0j-c_0k$ 与 $-i$。两单位指针的和与差分别归一化为共用轴 $a,b$。改用共同初始指针 $(m+j)/\sqrt2$，其中 $m$ 为子午单位方向，两路到达时仍各有 $1/2$ 的子午份额。

在同一个正高度 $h$ 做两次上述闭程，平面依次为 $(m,a)$ 和 $(m,b)$，凯莱相位分别为 $c_h+i\sigma s_h$ 与 $c_h+i\tau s_h$。两路共用同一制备。高度取首两个正纵坐标 $h_i$，各有正权 $p_i$。在每个高度，两符号的边缘各自公平，相关记为 $\kappa_i=\mathbb E(\sigma\tau\mid h_i)$。如需让行程时间也不透露高度，可在共同恒速下补上沿原路折返的无净输运段。只报告末次子午份额，中间份额若要另读，需使用独立副本或无扰读出。 [经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [两正纵坐标区间](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)

令 $U=c_h^2,V=c_hs_h/\sqrt2,W=s_h/\sqrt2$。串接后，单转与双转的末份额分别为 $(U+\sigma V\pm\tau W)^2/2$。反射 $b$ 分量交换两根抵达指针，保持第一旋转，并在第二旋转中反转 $\tau$。两段各自单独作用于原指针时，读数律都相同。串接后，每个高度给出四个按递增排列的原子 $y_{--},y_{+-},y_{-+},y_{++}$，其中 $y_{ab}=(U+aV+bW)^2/2$，两路理想概率之差依次为 $(p_i\kappa_i/2)(1,-1,-1,1)$。两高度的八个原子互异，故理想总变差是 $\sum_i p_i|\kappa_i|$。两路同律恰当每个高度的 $\kappa_i$ 均为零，也就是给定高度和首符号时第二符号公平。

给末份额加独立均匀误差 $[-e,e]$，取 $e=1/10$，报告不截断。令 $g_i$ 为 $[y_{--},y_{+-})$ 的指示函数减去 $[y_{-+},y_{++})$ 的指示函数，使用各高度自己的四个端点。两路理想累积分布之差为 $\sum_i p_i\kappa_i g_i/2$。盒噪声的密度差由这个函数的两次平移之差除以 $2e$ 得到。理想支撑的全跨度小于 $2e$，两份平移的内部不相交，于是加噪总变差为 $\|\sum_i p_i\kappa_i g_i\|_1/(4e)$。

`NUM` 用纵坐标区间比较两高度的区间重叠，得到加噪总变差至少为 $G\sum_i p_i|\kappa_i|$，且 $0.08745442<G<0.08745463$。具体地，记 $L_i=\|g_i\|_1$，$O$ 为两个 $g_i$ 取同一非零符号的总重叠长度。区间比较表明 $O$ 大于异号区间的重叠长度，且 $0<(L_1+L_2)/2-O<\min(L_1,L_2)$。反号相关产生较大的抵消，归一化后的 $L^1$ 范数在 $p_1|\kappa_1|=p_2|\kappa_2|$ 的两侧分段仿射，最小值给出 $G=[(L_1+L_2)/2-O]/(4e)$。对等权高度，低处取 $\tau=\sigma$，高处取 $\tau=-\sigma$，恰达此界，末读数总变差约为 $0.08745$，而合并高度后的符号对均匀且独立。若每个理想份额先受至多 $\delta$ 的标定偏移，再叠加同一独立盒噪声，则下界至多下降 $10\delta$。这是盒形密度平移的总变差界，两路各贡献至多 $5\delta$。 [原子次序、区间重叠与锐界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344189924)

### 角度搬运何时使两档热读数重合？ {#ou-waist-heat-jitter-transport}

`MODEL` [实际边界的两条直角折行](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration)沿用原定速度和等待，共享出发事件、抵达事件和固有时。两档带标签的 $\gamma^2$ 热分布在两路相同。把共同终点标架中的横向分量 $-1/10000$ 与 $0$ 分别标定为 $\sigma=+1$ 与 $-1$。在这个合成算例中，参考档与混合档恰好读取两个复均值

$$
\begin{aligned}
X_{\mathrm{ref}}&=\sigma\,\mathbb E_\nu e^{-6i\delta},\\
Y_{\mathrm{mix}}&=\frac{\sigma}{32}\,\mathbb E_\mu[e^{-6i\delta}-10^{-4}e^{2i\delta}].
\end{aligned}
$$

每条路线可以独立拟合两档角抖动律 $\nu,\mu$，都支撑在 $[-\pi/6,\pi/6]$。预算约束同一路线两档输入之间的 $W_1(\nu,\mu)$，搬运代价是弧度角差的绝对值。这里读的是精确均值。若约束的是[输出报告律](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)的移动，须另按报告空间的代价求界。

`ARGUED` 因可容许的律对集合是凸的，且路线只改变报告的正负，两路一旦共报，就可把两组拟合平均成零报告。可以再对称化抖动律，保留零均值并使 $W_1$ 不增。令 $F(\theta)=\cos(6\theta)$、$C(\theta)=\cos(2\theta)$、$k=10^{-4}$。在孔径内 $C\ge(3+F)/4$，由 $\cos(6\theta)=4C^3-3C$ 和 $1/2\le C\le1$ 得到。于是 $\mathbb E_\nu F=0$、$\mathbb E_\mu(F-kC)=0$ 蕴含 $(1-k/4)\mathbb E_\mu F\ge3k/4$。用 $F$ 的 $6$-Lipschitz 界，必有 $6(1-k/4)W_1\ge3k/4$。

`ARGUED / NUM` 给上界只须搬运一个内点的质量。令 $u=\arctan(2726/10000)$、$v=\arctan(2633/10000)$、$G=F-kC$。参考档的绝对角在 $0,\pi/6,u$ 上分别取质量 $m,1-e-m,e$，混合档把 $u$ 处质量移到 $v$。取 $m=[1-e(1+F(u))]/2$，再由 $mG(0)+(1-e-m)G(\pi/6)+eG(v)=0$ 解出 $e$。三个质量均为正，各非零绝对角等分给正负两个符号，两复均值便同时为零。同符号耦合的成本 $e(u-v)$ 恰等于平均绝对角之差，因而就是 $W_1$。其值约为 $0.0000125045$ 弧度，故首次共报预算在 $0.00001250$ 与 $0.00001254$ 弧度之间。若只许绝对角取 $0,\pi/6$，两个零均值条件分别固定两档质量，预算须为 $(\pi/6)(3k/4)/(2-k/2)\approx0.0000196354$ 弧度。[角度搬运的推导和三点计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7325732077)

### 隐藏高度时最少需要几组成对点击？ {#ou-waist-indivisible-height-pairs}

`MODEL` 每对曝光共用一个未报告的高度，给定高度和两次门地址后，两次点击独立。各方向的边际概率固定，因此双点击概率差等于协方差之差。把协方差除以平台路必保留时的对应协方差，移动路的目标为 $\rho T_{ij}$，平台路可用的是 $\mathbb E(a_i b_j)$。每个高度只容许一套取值于 $[0,1]$ 的因子。记 $u=t^2/(1+t^2)$、$\mu=\mathbb E u$、$\nu=\mathbb E u^2$。[隐藏高度与成对协方差](appendix-a-waist-equal-time-designs.md#ou-waist-mounting-time-tolerance)

`ARGUED / NUM` 在 $500<\gamma\le1000$ 的 380 个等权高度上取 $\rho=1-500^{-3}$。严格同钟时，或在每个高度都取四分之一全程时标预算内的最早半程读数时，预选的方向对最少都要四组。任取至多三条不同的边，起点和半程方向组成的简单二分图都是森林。每棵树以一为根因子，沿边用 $T_{ij}$ 除以父因子求子因子。由 $1-13\mu\le T_{ij}\le1$ 和树深至多三，将全部因子乘以 $\sqrt\rho$ 后仍在 $[0,1]$ 内，因为两种时标下均有 $\rho\le(1-13\mu)^6$。这同一组因子在每个高度实现三个目标，故三格可以完全同报。

在两端都选 $1,i$ 就闭合一个四格环。两项对角目标为 $A=\rho(1-48\mu/7+136\nu/21)$，两项非对角为 $B=\rho(1-8\nu/3)$。若要求两个非对角均值都至少为 $1-D$，且 $0\le D\le p_1$，其中 $p_1\le p_2$ 是最小的两个高度质量，则两个对角均值的平均值至少为

$$
L(D)=1-\frac{D}{1+\sqrt{1-D/p_1}}-\frac{D}{1+\sqrt{1-D/p_2}}.
$$

`ARGUED` 若某高度的非对角积为 $s_h,t_h$，该点两个对角积的平均值至少为 $\sqrt{s_ht_h}$，因为两对角积之积等于 $s_ht_h$。根式对两项缺损各自为凹函数，故可让每份总缺损 $D$ 都集中在一个高度。若两个缺损落在同一高度，对角均值至少为 $1-D$。若分开，在质量 $p$ 的高度造成的降幅 $D/(1+\sqrt{1-D/p})$ 随 $p$ 减小而增大。把两份缺损分别放到最小的两个质量上，再用平方根分配两侧因子，两个对角就同时达到 $L(D)$。等权时在这两个高度分别把一项起点因子及对侧半程因子降至 $1-z$，其余全取一，其中 $z=8-\sqrt{64-380[7(1-A)+(1-B)]}$。所得对角为 $A'=1-2z/380$，非对角为 $B'=1-(2z-z^2)/380$。平台基准协方差分别是 $7/300$ 与 $-1/300$，故两类原始双点击误差相等，都是 $d=7(A'-A)/300=(B-B')/300$。若误差更小，两个非对角须超过 $B'$，两个对角都须小于 $A'$，这与非对角均值升高时对角下界也升高相抵触。`NUM` 严格同钟及四分之一预算下的锐误差分别约为 $7.60377827\times10^{-15}$ 和 $6.36086378\times10^{-16}$，均严格为正。按 $1+\tfrac12\cos(\gamma\log 2)$ 加权时，仍由最小两项质量给出四格下界。加权锐误差与继续放宽时标后的共报边界见所引计算。[等权四格的锐界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347204901) · [加权四格](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347427900) · [时标临界值](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347609383)

`ARGUED` 若改问全部 144 格何时能精确匹配，起作用的是第十一个最小质量。固定 $N\ge12$ 个不可细分高度的正质量表 $p_1\le\cdots\le p_N$，设前十一项之和 $P_0\le1/2$。当小弧收缩且 $\nu/\mu\le1/10$ 时，最小重抽率 $1-\rho$ 与 $\sqrt{\mu p_{11}}$ 同阶。令 $P$ 投影到全一向量的正交补。在此十一维空间上，未乘保留率的门系数矩阵满足 $\sigma_{\min}(PTP)>\mu$。在基 $e_i-e_{12}$ 中，对称矩阵 $PTP/\mu$ 在谱水平 $\pm1$ 处的两个移位行列式在 $0\le\nu/\mu\le1/10$ 上的 Bernstein 系数都严格为负，两端水平在参数零点的负惯性指数均为三。当保留率 $0<\rho\le1$ 时，移动路的压缩矩阵 $\rho PTP$ 的最小奇异值为 $\rho\,\sigma_{\min}(PTP)>\rho\mu$。若 $\rho=0$，压缩矩阵为零，最小奇异值也为零。令 $\epsilon=1-\rho$、$\delta=\epsilon+8\nu/3$。每个方向有一个控制格，令保留缺损 $x_i=1-a_i$、$y_j=1-b_j$ 的均值均至多为 $\delta$。十个最小质量高度的贡献合计秩至多十。余下高度各有至少 $p_{11}$ 的质量，故 $\sum_{h>10}p_h x_i(h)y_j(h)\le\delta^2/p_{11}$。剩余矩阵的算子范数至多为 $12\delta^2/p_{11}$，必须覆盖第十一个奇异方向，于是 $\delta\ge\sqrt{\rho\mu p_{11}/12}$。上界用十一个小质量高度分别调整十一个起点方向，再用余下质量补足半程均值。当 $\mu$ 充分小时，这一构造的重抽率至多为 $4\sqrt{39P_0\mu}$。[不等质量的秩界与构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346761944)

`ARGUED` 把等权零点窗改为 $H<\gamma\le2H$，在严格同钟下取重抽率 $H^{-3}$，每个零点序号可独立校准，每次重置并保留完整的两位点击记录。此时 $N\asymp H\log H$、$\mu\asymp H^{-4}$。取从零编号的四个方向 $S=\{4,7,9,10\}$。比较 $S\times S$ 的十六格及 $(i,5),(5,i)$（$i\in S$）的八个控制格。若 $d$ 为这些格的最大原始概率差，控制格把相关平均缺损限制在 $H^{-3}+400d$ 以内。对四方向特征向量取二次型得到 $4\rho s\le (288673920/115843)d+8N(H^{-3}+400d)^2$，其中 $s\asymp\mu$ 为该向量对应的门系数特征值。因此至少一格有 $\Omega(H^{-4})$ 的原始概率差，逐格估计即可把两类错误都压到 $\alpha$ 以下。另一方面，取一对方向无关保留率的合法制备，其四个可能结果的概率差绝对值都至多为 $(7/300)\,13\mu$，且平台路每格概率大于 $1/12$。相对熵由 $\chi^2$ 散度控制，每对记录至多贡献 $48(91\mu/300)^2$，即使根据已见记录选择下一组方向，也需 $\Omega(H^8\log(1/\alpha))$ 个成对样本。合并两界，样本数为 $\Theta(H^8\log(1/\alpha))$，$0<\alpha\le1/4$。这里 $H$ 是抽样零点窗的下端。G.6 的同幂次估计用的是整数初态高度、固定频带与点击计数。[隐藏零点的样本界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346946748) · [G.6 的固定频带实验](appendix-a-rational-orthogonal-gates.md#sec-ou-rational-orthogonal-gates)

### 擦去两次曝光的次序后，三角形端口还能读出什么？ {#ou-waist-unordered-triangle-ports}

`MODEL` 沿用正交终线的有向倍角读数。由经典 RH，零点相位取在单位圆上。每套拟合从首两枚正纵标中选一个 $\gamma_j$，两次曝光共用这个高度、同一安装及同一路线词 $w\in\{0,1\}^3$。运输端口 $6,10,15$ 各自选择一位。先在共同有向标架内读相位，再除以精确且带标签的参考 $A_4$，消去安装。由于 $6\cdot10=4\cdot15$，两次预测以圈为单位写成

$$
P_j(w,s)=(\alpha_j,\beta_j,\alpha_j+\beta_j+s)+w/2\pmod 1,
\qquad
\alpha_j=\gamma_j\log(3/2)/\pi,\quad \beta_j=\gamma_j\log(5/2)/\pi,
$$

其中 $s=0,\delta$，即第二次只有端口 $15$ 加上已知偏移 $\delta$。报告保留两组三元多重集，擦去端口标签和曝光次序。三条边连接 $2,3,5$。切换一个顶点就翻转两条邻边，这些切换生成全部偶数翻转，故路线词的奇偶性恰好区分两个切换类。G.12.1 的四端口对照保留外侧端口的分组，并给定两个控制位的异或。[@thm-ou-ch03-imported-rh] · [首两枚正纵标的标定](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [保留分组的四端口读数](appendix-g-waist-spin-calibration.md#ou-waist-calibrated-unordered-products)

`ARGUED` 两套预测先配对曝光，再在每对曝光内配对三个相位。对每种配对取最大最短圈距，再在配对中取最小值。将这一距离对 64 对奇偶相反的高度与词组合取最小，记为 $D(\delta)$。若每个相位容许至多 $\varepsilon$ 圈误差，共报的两套预测相距至多 $2\varepsilon$。反过来，逐项取最短弧的中点即可在 $\varepsilon=D(\delta)/2$ 同报。因此低于这个半宽能确定奇偶，等号处已经可能混淆。

`NUM` 令 $C=5/2+\alpha_1-\beta_1$。在固定的 $\delta$ 下，只将圈距小于 $C$ 的两相位连边。两个曝光配对中，只要有一种使两个三元图都满足 Hall 完全匹配条件，该候选对的距离就小于 $C$，反之亦然。把未加偏移的相位差 $x$ 约化为两份 $[0,1)$ 读数之差。边状态只会在 $x+m\delta=k\pm C$ 变化，其中 $m\in\{-1,0,1\}$ 且 $-2\le k\le2$。对随 $\delta$ 变化的边，用有理区间将 46 个分界点排序，计入 0 和 1。对 64 对奇偶相反的候选，逐一检查每个分界点和 45 个相邻开区间的中点，得到 $D(\delta)<C$ 恰发生在闭最优区间 $[C+1/2,\beta_2-2\alpha_1-3/2]$ 之外。区间内，首个纵标上的 $110$ 与 $001$ 可交叉配对两次曝光。将 $110$ 的端口依次按 $6,10,15$ 读取，第一次与 $001$ 第二次曝光的 $15,6,10$ 配对，第二次与其第一次曝光的 $10,15,6$ 配对。两组最大圈距均为 $C$，相应中点给出锐界处的共报。偏移 $5/6$ 圈落在此区间，达到最优半宽 $C/2\approx0.100840866$ 圈。偏移 $1/3$ 圈时半宽为 $(\beta_2-6)/2\approx0.065690274$ 圈，低于只读一次的 $(\beta_2-\alpha_1-\beta_1)/2\approx0.092253301$ 圈。偏移半圈时，$000$ 与 $001$ 的两次曝光恰好互换，因而在零误差下共报。[两层配对、有理区间与共报构造](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7374654310)

### 逆平方高度律下的曝光标定 {#ou-inverse-square-exposure-calibration}

第十二章的单位尺度 $\xi$ 逆平方参考律在每个不同的正零点纵坐标 $\gamma$ 处取质量 $m_\gamma/(S_2\gamma^2)$，其中 $m_\gamma$ 为解析重数，$S_2=\sum_{\gamma>0}m_\gamma/\gamma^2$。经典 RH 的冻结定理给出临界线上的零点，正纵坐标证书给出 $\gamma>14$。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [第十二章参考律及归一化](ch12-shared-arithmetic-clock.md#sec-ou-ch12-hadamard-endpoint-and-haar-sharpening) · [正零点纵坐标证书](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)

**三档曝光标定（模型算例）。** 令 $x=\gamma^2$，从这套完整参考律抽样。设曝光量 $E\in[1,6]$，在三档 $z=a,b,c$（依次为 $25/4,49/4,81/4$）分别测量点击均值 $p_z$。给定 $x$ 时，点击概率为 $q(x)+\eta Ez/(x+Ez)\in[0,1]$。偏移 $q(x)$ 可随 $x$ 变动，但三档共用同一函数和抽样律。增益 $\eta>0$ 在所有高度和档位上固定。每档只保留点击总数和试验总数。

相邻两档相减时，平均偏移消失。令 $\Delta_{uv}=(p_v-p_u)/(v-u)$，$A_J(E)=\sum_\gamma m_\gamma/\prod_{z\in J}(\gamma^2+Ez)$，则 $\Delta_{ab}=\eta E A_{\{a,b\}}/S_2$，$\Delta_{bc}=\eta E A_{\{b,c\}}/S_2$。两条斜率的比值再消去增益，得到

$$
D(E)=1-\frac{\Delta_{bc}}{\Delta_{ab}}
     =(c-a)E\frac{A_{\{a,b,c\}}(E)}{A_{\{a,b\}}(E)}.
$$

由于 $\gamma^2\ge196$，三因子和的对数导数 $d\log A_{\{a,b,c\}}/d\log E$ 至少为 $-\sum_{z\in\{a,b,c\}}zE/(196+zE)$，分母的对数导数非正。于是 $d\log D/d\log E\ge600194/3261995$，三档总体均值在这段区间内唯一确定 $E$。在 $E=1$，配对 $\xi$ 乘积给出的预解式在参数 $25/4,49/4,81/4$ 的值对应实轴上的 $\xi'/\xi$ 在 $3,4,5$ 的值。用级数余项界核得 $0.04906233<D(1)<0.04906235$。作为两档比较，取合成平方高度 $196,289,400$，重数为 $1,2,1$，仍按质量与 $m/x$ 成正比的概率律抽样。曝光量 $2$ 和 $4$ 可通过分别拟合增益和常数偏移使前两档均值完全相同。以曝光量 $2$ 下的增益和偏移均为 $1/4$ 作基准，第三档均值相差 $0.0009$ 至 $0.001$。[三档标定推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320808786)

**球腰上的双指令标定（模型算例）。** 取经典 RH 为输入 [@thm-ou-ch03-imported-rh]，沿用上面的全谱逆平方律。给定平方高度 $x=\gamma^2$，曝光量为 $H$ 的路线在指令 $z$ 下以概率 $q_H(x)+g_H(x)z\lambda H/(x+z\lambda H)$ 点击。独立参考臂的曝光量 $P$ 已标定。每次制备中，两臂共用同一谱律和未知尺度 $\lambda\in[1/2,2]$。每臂 $i$ 的剖面在各指令间固定，并且逐点满足 $1/4\le g_i\le3/4$、$0\le q_i\le1-g_i$ 及 $|g_H/g_P-1|\le\eta$。观察者保留两臂各两道带标签均值、带符号端点与用时记录。

在诱导体度规的圆球腰上取 $\beta=\arctan(1/10)$、$\chi=2\arctan((1+\sqrt2)/10)$、$\alpha=\beta+\chi/2$。沿大圆分别走 $(\alpha,\alpha)$ 和 $(\beta,\chi,\beta)$，各直角转向取同一手性。两路等长，固定起点的旋转可对齐终点。在超静态度规下同时出发，并以同一恒定亚光速行进，两路的坐标时间与固有时间分别相同。将终点向量投影到起点切平面并归一化，所得单位向量就是直达短弧在起点的切向量。以它为共同指针，沿两条路线分别平行输运。在终点的角向切平面内，取输运后的指针垂直于直达短弧的分量，记其平方为 $h$。按给定标定 $H=16(1+64h)$，一次、两次转向的曝光量分别为 $E\approx19.40611147$、$G\approx18.36096121$。[诱导体度规](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)

取 $\eta=(E-G)/(E+G)-10^{-4}$，选指令 $0,0.0096$，参考曝光量取 $P=2EG/(E+G)\approx18.86907481$。先在每臂内对均值作差，再用路线臂的增量减去参考臂的增量。与指令无关的偏置随之消去。各谱原子的贡献同号，仅首个原子给出的绝对值就超过 $8\times10^{-10}$。一次转向的对比量为正，两次转向的为负。故四道原始均值各有至多 $2\times10^{-10}$ 的误差时，符号仍保持。

在这一漂移额度下，$[0,1]$ 内任意双指令设计都有一对可行报告，其逐坐标中点到两份报告的最大范数距离均小于 $3.1\times10^{-8}$。若两道指令都在 $[1/2,1]$，漂移额度取 $2.62\%$，对任何已标定的 $P>0$ 都存在完全相同的报告。在尺度 $\lambda=2$ 下，取常数路线增益使两条路线的增量相等，再取常数偏置使两条路线各自的一对均值以 $1/4$ 为中心。配上相同的参考均值即得到同一记录，而两路的角向溢出读数仍有差别。[双指令误差界与可复算推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7324898444)

### 四次点击合计与标定阈值 {#ou-four-click-population-and-calibration}

**只保留四次点击的总数（`MODEL / ARGUED`）。** [等长有理腰路](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)在静态乘积时空中以同一恒速同步行进，以二转路注册终点标架。取一转路的相对转角 $J$ 使指针弦距平方为 $1764/48841$，故 $h=\sin^2(J/2)=441/48841$。由 [@thm-ou-ch03-imported-rh]，取 $0<\gamma\le32\log2$ 的正纵坐标，按重数和 $e^{-\gamma^2/32}$ 归一化。窗内恰有两个单零点，概率记为 $p,q$。[首两枚纵标](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [高度 $23$ 内的计数](appendix-a-window-cutoffs-and-path-memory.md#ou-app-li-two-axis-short-time)

共用制备令 $G_1=G_2$，重抽制备独立抽取 $G_1,G_2$。整组四份探针共用纵标对。在两种安装中相对转动的轴坐标为 $(0,1,\pm1)/\sqrt2$，各用分析相移 $\alpha=0,\pi/2$。每份独立均匀抽取 $\theta\in\{0,2\pi/3,4\pi/3\}$，再以 $\cos(G_1\log4+\theta)$ 与 $\cos(G_2\log4+\theta+\alpha)$ 为均值独立抽取符号 $S,T$。令 $u=(1,S,T)/\sqrt3$，将 $Pu$ 投影到记忆线 $\operatorname{span}(u)$ 的正交补，点击概率为 $1-(u\cdot Pu)^2$。理想点击在给定纵标对后独立，只保留总数 $K$。

设 $X=(G_2-G_1)\log4$、$U=\cos4X$、$b=8h/3-20h^2/9$、$a=(2h/3)(1-4h/3)$、$A=a^4$。四档率为 $b\pm a\cos X,b\pm a\sin X$。以 $t=z-1$ 写计数生成函数

$$
\mathbb E(z^K\mid G_1,G_2)
=(1+bt)^4-a^2(1+bt)^2t^2+\frac{A}{8}(1-U)t^4.
$$

相位项在计数律中为 $A(1-U)W$，其中 $W_k=(-1)^k\binom4k/8$ 的总变差范数（绝对值和的一半）为一，偶数概率正好增加 $A(1-U)$。

要求给定纵标对时每组三次点击的带标签边缘律精确不变。若四位字 $x$ 的概率改变量为 $f(x)$，则翻转任一位必使 $f$ 换号，故 $f(x)=d(G_1,G_2)(-1)^{\sum x_i}/8$。条件总变差为 $|d(G_1,G_2)|$，计数律改变量为 $d(G_1,G_2)W$。共同标定另要求系数只依赖相位 $U$，即 $d(G_1,G_2)=d(U)$，并满足给定的 Lipschitz 界。预算 $|d|\le\epsilon\le A$ 可实现，因为 $0<h\le3/8$ 时每个理想四位字的概率至少为 $a^4$。

令 $D=1-\cos(4(\gamma_2-\gamma_1)\log4)$。重抽时非零位差 $D$ 的概率为 $2pq$，理想总体计数距离为 $G=2pqAD$。若两制备共用同一函数 $d$，且其 Lipschitz 常数至多 $A$，最小总体距离为 $[G-2pq\min(2\epsilon,AD)]_+$。函数 $d(u)=\epsilon-\min(2\epsilon,A(1-u))$ 取到最大抵消量，必要时缩放即可精确配平。各自拟合时用反向常量偏移，锐距离为 $[G-2\epsilon]_+$。因此首次同读的两个条件预算分别为 $AD/2$ 与 $2pqAD/2$。

`NUM` 两界分别位于 $(7.42621,7.42622)\times10^{-11}$ 与 $(7.67634,7.67635)\times10^{-14}$。预算 $10^{-12}$ 允许各自拟合后完全同读，共用校准仍保留理想距离的至少 $98.653\%$。二转路的相对输运为恒等，三次边缘校准迫使 $K=0$，一转路的均值仍为 $4b$，故和二转路的总变差至少为 $b$。保持低阶校准并不意味着保留完整的四次总体计数信息。参见[有序点击的滞后读数](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md)及[计数推导与区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7329379458)。

### 一次最优的符号位，重复读出时还够用吗？ {#ou-waist-six-click-repeated-test}

`MODEL` 仍用弦距平方为 $1764/48841$ 的等长腰面路线，将单转与双转的抵达指针登记在同一有向平面的 $\pm J/2$。由经典 RH [@thm-ou-ch03-imported-rh]，在 $(H,2H]$ 内按解析重数均匀抽取正纵坐标 $\gamma$。每臂取 $4(\log 2)\gamma\bmod 2\pi$，再加与本臂零点独立的偏移，偏移密度相对于圆周均匀测度正比于 $\lvert\sum_{\ell=0}^{M-1}e^{i\ell\eta}\rvert^4$，其中 $M=1+\lfloor\log H/(16\log 2)\rfloor$。所得相位 $(\Phi,\Psi)$ 可交换，短弧差 $d$ 至多为 $1/6$ 周，每个独立组同步的概率为 $\Pr(d=0)=1/3$。同步条件下的相位律距共同边缘律的总变差至多为 $\delta$。两路可分别选取满足这些限制的制备。

每组取均匀相位原点 $A$，另以概率 $(3/8,5/16,5/16)$ 在 $(0,u,-u)$ 中取抖动 $U$，其中 $\cos u=-3/5$。以指针在方位 $(\Phi-A-U)/2$ 的直线上的平方投影为点击概率。给定设置独立点击六次，保留总数 $C$ 和有向标签 $W=2(\Psi-A)+E_1+E_2\bmod 2\pi$。每个 $E_i$ 相对于均匀测度的密度为 $1+\cos e$。$A,U,E_1,E_2$ 相互独立，也独立于相位对。每条路线在各独立组内重复同一制备律。

`ARGUED` 令 $m=\mathbb E\cos(4\pi d)$、$x=\cos(2J)$、$y=\sin(2J)>0$，记 $m_0$ 为允许制备的 $m$ 的下确界。将点击率 $(1+\cos z)/2$ 对应的六次二项式计数概率展开，记其常数和二阶复傅里叶系数为 $b_C,c_C$，并置 $k_C=c_C/(10b_C)$。对均匀原点、抖动和两次标签偏移取平均后，路线 $\sigma=\pm1$ 的联合密度为 $b_C[1+m k_C(x\cos w+\sigma y\sin w)]$，标签以均匀测度计。可交换性使保留下来的相位矩为实数。共同 $m>0$ 时，差密度的符号就是 $\operatorname{sgn}(k_C\sin w)$，所以这一个比特保留单组的全部总变差。若两路共用制备，折叠成 $(C,\cos W)$ 会消去路线差。

当 $m_0>0$ 时，最坏判错率由 $m=m_0$ 的似然比给出。这里 $\max_C|k_C|=3/40$，且 $(3/40)|x|\le y$。在此角度条件下，单组似然分数的各上水平集在单转路线下的概率随 $m$ 非减，双转路线由反射得到反向次序。对独立组求和保留此序，因此两路线各自的 $m$ 增大时，按 $m_0$ 标定的检验的误判率都不会增加。在 $m_0$ 处两路互为反射，似然比检验取公平平局规则，给出相等的两路误判率。这个端点的等先验最优风险也给出最坏误判率的下界。若下确界只能逼近，用有限组联合律关于 $m$ 的连续性取极限。

例如 $C=0$ 时 $k_0=3/56$，单组对数似然比为

$$
L_0(w)=2\operatorname{artanh}\!\left(\frac{(3m_0/56)y\sin w}{1+(3m_0/56)x\cos w}\right).
$$

取两组计数都为零。用 $(\cos W,\sin W)$ 记标签，记录 $((0,1),(3/5,-4/5))$ 与 $((3/5,4/5),(0,-1))$ 都给出 $(+,-)$ 两个位，但两项对数似然比之和分别为正和负，在这些读数的邻域内仍有严格反号。小正对比 $m_0\downarrow0$ 时，记 $I=y^2\sum_C b_Ck_C^2/2$、$D=(2y/\pi)\sum_C b_C|k_C|$。当组数 $n$ 满足 $nm_0^2\to\lambda\in(0,\infty)$，全读数与符号位的最坏判错率分别趋于 $\Phi_{\rm N}(-\sqrt{\lambda I})$ 与 $\Phi_{\rm N}(-D\sqrt\lambda)$，其中 $\Phi_{\rm N}$ 为标准正态分布函数。由有限傅里叶系数求得，在相同的非平凡极限误判率下，符号位所需组数是全读数的 $I/D^2=16384\pi^2/114345$ 倍，完整报告约节省 $29\%$ 的组数。 [等长腰面路线与弦距](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [联合律、判错率及系数计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7332838604)

### 三次跨端口功率能否恢复八点制备？ {#ou-coherent-eight-ordinate-inversion}

`MODEL / ARGUED` 用 [@thm-ou-ch03-imported-rh] 给出临界线位置，沿用 [H.2 的八站纵坐标](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)，在较紧的公开包围内标定 $x_j=\gamma_j/44$。置 $y_j=x_j-\sum_k x_k/8$。减去均值只给演化乘共同相位。两个端口带标签且正交归一，每个频率只有一个谱方向。第 $j$ 点的端口谱原子 $G_j$ 半正定、秩至多一，满足 $\sum_j G_j=I_2$。各点的两个对角元已知，混合元 $g_j=(G_j)_{12}$ 的零至四阶矩为零。重复相干制备，在已知有符号时刻 $s$ 读功率 $I(s)=|\sum_j g_j e^{isy_j}|^2$。

令 $P(Y)=\prod_j(Y-y_j)$、$b_j=1/P'(y_j)$。由重心插值，$\sum_j b_jy_j^m=0$ 对 $m<7$ 成立。五条矩约束独立，故混合元的全部解恰为 $g_j=b_jp(y_j)$，其中 $p$ 是系数向量为 $a$ 的复二次多项式。秩与已知对角元又固定每个 $|g_j|^2$。若另一相容向量为 $a'$，则 Hermitian 差矩阵 $D=aa^*-a'a'^*$ 的二次型在实向量 $(1,Y,Y^2)$ 上恒为零，因为四次式在八点都为零。用从零开始的下标，剩余条目为 $D_{01}=iu$、$D_{02}=r+iv$、$D_{12}=iw$、$D_{11}=-2r$，且 $D_{00}=D_{22}=0$。由秩至多二，$\det D=2r(r^2+v^2-uw)=0$。

把功率展开并合并 $(j,k)$ 与 $(k,j)$，记 $\Delta=y_k-y_j$。时刻 $s$ 的功率差是如下行与 $(w,r,u,v)$ 的乘积。

$$
\sum_{j<k}2b_jb_k\Delta\bigl(y_jy_k\sin(s\Delta),\ \Delta\cos(s\Delta),\ \sin(s\Delta),\ (y_j+y_k)\sin(s\Delta)\bigr).
$$

在 $s=1,2,3$ 把四列依次记为 $W,R,U,Z$。区间复算给出 $[W,U,Z]$ 与 $[W,R,U]$ 可逆，且 $\|[W,R,U]^{-1}Z\|_\infty<1/500$。若 $r=0$，直接反演前三道对 $(w,u,v)$ 的作用。若 $r\ne0$，行列式条件给 $|v|\le\max(|u|,|w|)$，于是可把 $Z$ 项吸收到反演误差界的左侧。两种情况下，从最大逐道功率差到 $\max(|w|,|r|,|u|,|v|)$ 的增益均小于 $9.42\times10^8$。精确读数因而确定 $aa^*$，只余混合元的共同相位。若两份制备均与同一报告逐道相差至多 $\epsilon$，应用的是 $2\epsilon$ 的功率差界。

若同一组预设时刻要适用于所有相容的对角权重表，任意两次都可能同读。在 $r=0$ 的三维实参数空间，两个功率约束留下非零核方向。相应的纯虚 Hermitian 矩阵具有一正一负两个互为相反数的非零特征值，其特征向量可取为共轭对。把它们用作两个多项式的系数，得到相同的逐点模长。共同归一化使 $\sum_j|g_j|=1$，再把 $|g_j|$ 填入两个对角元，两套秩至多一的原子都满足条件。

固定 $s=1,2$ 时可显式取 $q(Y)=1-\alpha Y^2-i(Y+\beta Y^2)$ 及其共轭，其中 $(\alpha,1,\beta)$ 与两行在 $(w,u,v)$ 三列上的叉积平行。依上述方法归一化，八点全部活跃，两道功率精确相同。第三道 $s=3$ 的差约为 $3.05\times10^{-15}$。另一对制备用 $p_\pm(Y)=Y-y_1\pm i(y_8-y_1)$ 及同样的归一化。第八点相对第一点的相位在两份制备间相差 $\pi/2$。用 $1,2,3$ 三道时，最大逐道功率差的一半是这对制备的锐共报误差半径，约为 $2.59852\times10^{-12}$，逐道中点同时达界。[纵坐标包围、反演界与两对制备的区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7272532605)

### 有采集延迟的双端口相干读数 {#ou-waist-delayed-coherent-ports}

`MODEL / ARGUED` 在腰球面上，把角长为 $(3\pi/8,3\pi/8)$ 的一次转弯路线与角长为 $(\pi/8,\pi/2,\pi/8)$ 的同侧两次转弯路线对齐有序端点。两路总角长都是 $3\pi/4$。在超静态乘积时空中以相同恒定亚光速同时出发，坐标时长和固有时长各自相等。沿共用短测地线闭合，在共同有向自旋平面中取正向半转角 $\alpha_1,\alpha_2$。置 $c=\sin(\pi/8)$。由两条路线的旋子分量相除，$\tan\alpha_1=(1-c)/(1+c)$、$\tan\alpha_2=c$，两角均在第一象限。记 $\delta=\alpha_1-\alpha_2>0$。[腰面自旋比较](appendix-a-actual-normal-frame-dynamics.md#thm-ou-waist-spin-angle-order)

两个带标签端口在相同频率原点共用载波 $Z(t)=\frac18\sum_{0<\gamma\le46}e^{it\gamma/46}$，按重数等权。临界线定理 [@thm-ou-ch03-imported-rh] 给出零点实部，八枚纵标另由包围区间和计数确定。令 $A(t)=|Z(t)|$。归一化纵标 $\gamma/46$ 的完整有序差值律（包括同点抽样）经余弦变换给出 $A(t)^2$。[有限自相关恒等式](lean:D5/S0/Asymptotics/Interference/FiniteAutocorrelation.finite_autocorrelation_normSq) · [八个纵标的包围区间](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings) · [高度 46 内的计数](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-octant-frame-routes)

对滞后 $t\in[-1,1]$，端口 $j$ 在时刻 $t+j-1$ 采集，两个端口的采集延迟已知且为一个时间单位。置 $\sigma_1=1,\sigma_2=-1$，其理想读数为

$$
Z(t)\exp\bigl(i[2\alpha_j t+\chi(t+j-1)+\phi_j+\sigma_j v(t)/2]\bigr).
$$

比较两种路线分配，第二种交换 $\alpha_1,\alpha_2$。每种分配可各自拟合常相位偏置 $\phi_j$、两端口共用的实相位 $\chi$ 和差动实相位 $v$。两条实相位的 Lipschitz 上界分别为 $M=0.044$ 和 $L=0.02$。报告 $X_j(t)$ 可在以其理想值为圆心、半径为 $r$ 的闭复圆盘内逐项独立取值。

令 $\kappa=\delta-L/2$。在端口一取滞后 $1,-s$，在端口二取 $s,-1$，其中 $0\le s\le1$。检验 $X_1(1)\overline{X_2(s)}\,\overline{X_1(-s)}X_2(-1)$ 的主辐角符号。载波贡献正因子 $A(1)^2A(s)^2$，两端口的常偏置各自消去。理想自旋项为 $\pm2\delta(1+s)$。差动漂移的幅度至多 $L(1+s)$，参考相位的两次相减各跨 $s$ 个时间单位，合计幅度至多 $2Ms$。半角裕量因此是 $\Theta(s)=\kappa(1+s)-Ms$。

从原点向误差圆盘作切线，单项相位误差至多 $e_r(t)=\arcsin(r/A(t))$。四项合计至多 $2[e_r(1)+e_r(s)]$，在下列阈值内总辐角也落在 $(-\pi,\pi)$。当 $e_r(1)+e_r(s)<\Theta(s)$ 时，两种分配保证给出相反符号。等式解得该设置的阈值

$$
r_s=\frac{ab\sin\Theta(s)}{\sqrt{a^2+b^2+2ab\cos\Theta(s)}},
\qquad a=A(1),\quad b=A(s).
$$

全时迹的锐半径为 $R=\max_{0\le s\le1}r_s$。下界来自上述四项。为控制整个时迹，记归一化频差为 $D$，则 $|D|\le1$、$\mathbb E D^2\le1/2$。由 $A^2=\mathbb E\cos(tD)$ 得 $A^2\ge3/4$、$|A'/A|\le1/3$。在 $[0,1]$ 上，$A(t)\sin(\kappa t)$ 递增，因而 $r=A(1)\sin\kappa$ 已使每个 $e_r(1)+e_r(s)\ge\kappa(1+s)\ge\Theta(s)$。所以 $e_R(1)\le\kappa$，而 $A$ 随 $|t|$ 递减还给出 $|e_R'|\le\tan(\kappa)/3<\kappa$。

要在 $R$ 处构造共报，令 $q=e_R(1)$、$w=q-\kappa/2$，以 $u=t+j-1-1/2$ 为居中的采集时刻。两种分配取符号相反的参考相位 $\pm[w+M\max(0,|u|-1/2)]$、差动相位 $\mp Lt$ 及常偏置 $\mp\kappa/2$。这样两相位之差的一半为 $\sigma_j\kappa u+w+M\max(0,|u|-1/2)$。在两端口的采集重叠区间 $|u|\le1/2$，绝对半角差减去 $e_R(t)$ 的最大值在端点处取到，因为 $|e_R'|<\kappa$。端点由 $e_R(1)=q$ 和 $e_R(1)+e_R(0)\ge\kappa$ 控制。重叠区间之外，由 $R\ge r_s$ 得到 $\Theta(s)-q\le e_R(s)$，覆盖右侧端口的滞后 $s\in[0,1]$，左侧由反射得到。于是每一时刻的洁净复值相距至多 $2R$，它们逐点的算术中点就是全时迹的共同报告。

`NUM` 用八枚实际纵标的区间，对连续变量 $s$ 上的凹函数 $\Theta(s)-e_r(1)-e_r(s)$ 夹住其极大点，得到 $s_*\in(0.445,0.447)$、$R\in(0.02201786,0.02201788)$。固定 $s=0.446$ 即可在 $r=0.02201786$ 保证区分。$s=0$ 给出同刻配对的阈值约 $0.02197152$，$s=1$ 给出端点配对的阈值约 $0.02194539$。若两端口可各自平移载波频率原点，给交换后的两载波分别乘 $e^{2i\delta t}$ 与 $e^{-2i\delta t}$，便能抵消交换造成的斜率变化。各端口自身的差值律照旧，精确复读数也可共报。[锐界构造与有理区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346490048)

### 双延迟混合的共报阈值 {#ou-waist-blended-delay-contact}

`MODEL` 在[圆腰球面](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)取 $\varepsilon=\arctan(1/4)$、$b=2\arctan((1+\sqrt2)/4)$、$P=\varepsilon+b/2$。一转路线的两腿为 $(P,P)$，同向两转路线的三腿为 $(\varepsilon,b,\varepsilon)$。由 $\cos^2P=\cos^2\varepsilon\cos b+\sin^2\varepsilon$，两路可对齐有序端点并用同一短测地线闭合。在超静态时空中以同一恒定亚光速走完两条等长路线，坐标时和固有时分别相等。共同有向装架中，两路的出发旋子都是 $1$。闭合输运给出抵达旋子 $(1+t_i i)/\sqrt{1+t_i^2}$，其中半角正切依次为 $t_1=\tan^2(P/2)$、$t_2=\sin\varepsilon\tan(b/2)$。转角次序见 [@thm-ou-waist-spin-angle-order]。

在地址 $n=0,6,2$，以 $u_\ell q\bar u_r$ 变换旋子 $q$，其中 $n=8\ell+r$，$u_j$ 的标量部为 $1/2$、三个虚部分量为 $\pm1/2$，按三个符号的字典序、正号在前、从零编号。若 $z$ 为变换后标量部的平方，取[原生地址的哈密顿响应](appendix-g-waist-spin-calibration.md) $8(1-z)(1+4z)/15$。记出发三元组为 $f^0=(0,8/15,4/5)$，两路的抵达三元组为 $f_1,f_2$。

由经典 RH [@thm-ou-ch03-imported-rh]，沿用[三角窗](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window)的带重零点权重 $H(\gamma)/Z$。探测器把各地址的哈密顿响应乘 $\cos(t\gamma)$ 后取总体均值。负档延迟 $t_-=\log4-0.02+v+e_-$ 取权 $w=0.503925$，正档延迟 $t_+=\log4+0.02+v+e_+$ 取权 $1-w$。每个端点的三个地址共用 $|v|\le0.02$ 与各自受限的 $|e_\pm|\le s$，两端和两路可独立拟合。每路增益 $\lambda\ge\lambda_0>0$ 共用于全部档位、地址和端点。出发均值减抵达均值，消去固定的档位与地址偏置，再将只差共同常数的两个三元组视为同一报告。

`ARGUED` 写 $S(t)=\sum_\gamma H(\gamma)\cos(t\gamma)$，令 $m_-,m_+$ 为混合响应 $W=wS(t_-)+(1-w)S(t_+)$ 在首次共报附近的最小、最大幅值。这里 $W<0$，连续的偏移盒让其幅值取遍 $[m_-,m_+]$。令 $K=m_+/m_-$。在商空间中，第 $i$ 路的报告为 $a_i(f_i-z_i f^0)$，$a_i=\lambda_i m_{\rm arr}/Z$，$z_i=m_{\rm dep}/m_{\rm arr}\in[1/K,K]$。取坐标 $A(x)=15(x_6-x_0)/8$、$J(x)=(-x_0+3x_6-2x_2)/4$，则 $(A,J)(f^0)=(1,0)$。置 $\alpha_i=A(f_i)$、$\beta_i=J(f_i)$、$R=\beta_1/\beta_2$、$C=\alpha_1-R\alpha_2$。代入两抵达旋子给出 $\beta_2>0$、$R>1$、$\alpha_2<1$、$0<C+R<1$。同报要求 $a_2=Ra_1$ 且 $z_1-Rz_2=C$。后式左侧的最小值 $1/K-RK$ 初次降至 $C$ 时，两路共报。此时一转路线在出发端取 $m_-$、抵达端取 $m_+$，两转路线交换二者，再选足够大的增益使 $a_2=Ra_1$。

`NUM` 由[三角窗的背景公式](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel)，在 $4$ 附近的全谱读数由严格凸的平滑背景与绝对值尖点组成。混合最大值在控制盒顶点取得，最小值由两档分别向尖点靠拢后的一维凸极小给出。区间复算得到临界比值约 $1.002293165622869$，全谱的首次共报在 $0.0000178579<s<0.0000178580$。两端的极小点都在内部，共同偏移约为 $0.000439663$。分别取这个极小值及八个顶点中的最大值，所得 $K$ 依次约为 $1.00229316145$ 和 $1.00229317418$，分处临界比值两侧。截在 $|\gamma|\le10^9$ 并重新归一化，余弦和的统一尾界 $6\times10^{-7}$ 夹住有限谱的极值，首次共报在 $0.00001776<s<0.00001796$。

`ARGUED` 若 $K$ 小于临界比值，记 $\Delta=1/K-RK-C>0$、$p=(K-\alpha_2)/\beta_2$。线性泛函 $A+pJ$ 的系数符号为 $(-,+,-)$，对商空间的半极差范数，其对偶范数为 $15/4+3p/2$。它在两转路线上的值非负，在一转路线不大于 $-\lambda_0m_+\Delta/Z$。两路的最小商空间距离因而至少为 $D=\lambda_0m_+\Delta/[Z(15/4+3p/2)]$。一转路线取增益下界及上述两端极值，两转路线取 $z_2=K$ 并调幅使两路差的坐标 $J$ 为 $-3D/2$，即得到差类 $D(1,-1,1)$，达到该距离。

`NUM` 若原始均值各有半径 $r$ 的独立闭误差区间，混合后每端仍可偏移 $r$，作差后每路可偏移 $2r$。无地址偏置漂移时，两路可共报恰当 $4r\ge D$，等号由达到距离的两份理想报告取中点实现。全谱在 $s=0.000010$ 时，临界 $r$ 严格介于 $0.0000110647\,\lambda_0/Z$ 与 $0.0000110648\,\lambda_0/Z$ 之间。 [共报判据、达到构造与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7348916745)

### 高度截断后的双时刻记忆 {#ou-normal-clock-bandwidth-and-memory-rank}

`MODEL / ARGUED` 先看[法线路径 Gram](appendix-a-actual-normal-frame-dynamics.md#ou-normal-path-rh-gram)的标量钟因子。沿用[第 12.1 节的相干逆平方制备](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)，以经典 RH 给出的实纵坐标为谱。先截去 $|\gamma|>T$ 的模，再归一。每个符号模的权重为 $m_\gamma/(2Z_T\gamma^2)$，其中 $\gamma>0$、$Z_T=\sum_{0<\gamma\le T}m_\gamma/\gamma^2$，$Z=\lim Z_T$。记 $H$ 为带符号高度的对角算子，$x_s=e^{iqsH}x_0$，$q>0$ 是总谱时间。比较一个共用秩 $r$ 正交投影 $P$ 的未归一化复 Gram 读数 $\langle Px_s,Px_t\rangle$ 与截断源的完整读数。误差 $E(P)$ 是两独立均匀标签 $s,t\in[0,1]$ 上的残余均方根，读数包含对角线。投影可随 $q,T$ 标定，对每个标签保持相同。

取 $B(q)=q\log(1/q)/(2Z)$。当 $q\to0^+$ 且 $R=qT$ 固定时，按重数计数并分部求和。记 $D_R(d)=(2/\pi)\int_0^R(1-\cos(ud))u^{-2}du$，则完整读数为 $G(s,t)=1-B(q)D_R(|s-t|)/2+O(q)$。减去 $G(s,0)G(0,t)$ 后，残余 Gram 的首项为 $B(q)C_R$，其中

$$
C_R(s,t)=\frac{1}{\pi}\int_0^R\operatorname{Re}\!\left[F_u(s)\overline{F_u(t)}\right]du,
\qquad F_u(s)=\int_0^s e^{iuv}\,dv .
$$

若首个记忆方向也可自由选择，去掉首个奇异方向后，首项改为 $QC_RQ$，其中 $Q$ 从时间函数中减去均值。全核的首个方向趋于常数，转动到该方向对其正交补的影响为 $O(B(q)^2)$。两种情形都用余下 $r-1$ 个方向保留对应核的最大特征值。若以 $\mu_j$ 表示所用核的降序特征值，则最小误差为 $B(q)(\sum_{j\ge r}\mu_j^2)^{1/2}+O(q)$。在有限高度恰好保存全窗，要求记忆包含全部已占据的带符号模，因为不同频率的指数在标签区间内线性独立。`NUM` 在 $R=1$，有理矩阵惯性与泰勒余项给出以下 $\pi E_{\min}/B(q)$ 极限包围。

| 记忆秩 | 包含初态 | 自由选取 |
| --- | --- | --- |
| 1 | $(0.326840,0.326843)$ | $(0.081963,0.081966)$ |
| 2 | $(0.001014,0.001017)$ | $(0.000452,0.000455)$ |

在[有理等腿直角接头](appendix-a-actual-normal-frame-dynamics.md#ou-normal-mark-persistence)，相邻法线内积为 $a,a$，直达内积为 $a^2$，$a=4745/4777$。取匀速法线角和共同的正比例谱时标，把已走各腿的负对数法线重叠相加，并计入当前腿的部分重叠。两路在起点与抵达时的标量钟读数分别相同。各走过一半行程时，折路到达接头，直路与初始法线的重叠为 $\sqrt{(1+a^2)/2}$。两路累计钟差占共同终点钟时的比例为

$$
d=\frac12-\frac{\log((1+a^2)/2)}{4\log a}\in(0.250839,0.250841).
$$

投影前的中点平方弦长首项为 $B(q)D_R(d)$。全谱的首项为 $B(q)d$。当 $R=1$，截断源保留首项平方弦长的 $7.96\%$ 至 $7.99\%$（`NUM`）。含初态与中点态差向量的平面完整保留截断后可用的弦长。这一平面针对指定向量选取，前述特征值尾则衡量整窗最优误差。当 $q\to0$，完整恢复全谱平方弦长的首项当且仅当 $qT\to\infty$。[推导与区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318646798)

### 二维记忆何时保留两条腰面路线的指针差？ {#ou-waist-two-arm-memory-switch}

`MODEL / ARGUED` 在[同端点、等长的腰球面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)上从同一指针出发，以共同定向的抵达标架读取两路转角 $\phi_i$。恢复全谱制备，以 $Z$ 作归一。在共同读出短窗里，假设两路共用时间零点和相位基准，角度相干写入两符号模的因子 $e^{\pm i(\phi_i+q\gamma t)}$。以一个可随窗和路线对标定的秩二正交投影 $P$ 读取两臂未归一化的 Gram。保留臂的配对和两个有序标签，对等权臂与独立均匀的 $s,t\in[0,1]$ 计算 RMS 缺差。若另读补通道，要求能识别 $I-P$ 的报告。

令 $\Delta=\phi_2-\phi_1$，$\lambda(q)=\sin^2(\Delta/2)/B(q)$。当 $q\to0^+$ 且 $\lambda(q)$ 有界，最大奇异方向保留两臂共有的常量。去掉它后，Gram 的首项由两块组成。一块是共同臂上时间去均值的 $\min(s,t)$ 核，其特征函数 $\sqrt2\cos(n\pi t)$ 的特征值为 $1/(n\pi)^2$，$n\ge1$。另一块是臂间差在时间常量方向上的特征值 $\lambda(q)$。两块均乘以 $B(q)$。第二个记忆方向保留两者中的最大特征值，故最小全窗缺差为

$$
E_2=B(q)\sqrt{1/90+\lambda(q)^2-\max\{\lambda(q),1/\pi^2\}^2}+O(q).
$$

这里全谱余弦核为 $1-B(q)|s-t|/2+O(q)$。按重数计数并在 $1/q$ 处分开求和，带符号的正弦项在乘上 $\sin\Delta=O(\sqrt{B(q)})$ 后是 $o(q)$。在臂的对称与反对称组合中，余弦两块的因子分别为 $1-B(q)\lambda(q)$、$B(q)\lambda(q)$。去掉首个特征方向，对其余块只引入 $O(B(q)^2)$ 的变化。对共同臂双重去均值，将 $-|s-t|/2$ 化为同样去均值的 $\min(s,t)$。它是零均值空间上带 Neumann 边界的负二阶导数的逆，故特征值的平方和为 $1/90$。

写 $m_i=\int_0^1 x_i(t)\,dt$，$R_Q=\|Q(m_1-m_2)/2\|^2$（$Q=P$ 或 $I-P$）。若 $\lambda(q)\to\lambda_0<1/\pi^2$，第二个方向保留首个时间谐波，$(R_P,R_{I-P})/B(q)\to(0,\lambda_0)$。高于阈值时保留路线差，极限为 $(\lambda_0,0)$。等于阈值时首项并列，有限短窗的选向还取决于高阶项。重复同一路线时两通道的路线差读数都精确为零。$R_Q$ 是臂差常量的单位二次型，因此通道 Gram 的额外 RMS 报告误差至多以同样的幅度传入 $R_Q$。

取腿角 $(b,5b,b)$、$\sigma=+1$ 与较小夹角的一转镜像。指针差 $\Delta$ 的绝对值为 $b^2+O(b^4)$。取 $b^4=B(q)/4$ 得 $\lambda_0=1/16$，路线差首项落在正交补，RMS 首项系数在 $(0.06893,0.06894)$ 内（`NUM`）。改取 $b^4=B(q)/2$ 得 $\lambda_0=1/8$，路线差首项留在记忆内，RMS 首项系数为 $1/\sqrt{90}$。[球面转角比较](appendix-a-actual-normal-frame-dynamics.md#thm-ou-waist-spin-angle-order) · [短窗推导与区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338546297)

精确并列可以在合成双时标算例中看到（`ARGUED / NUM`）。在高度 $\pm1,\pm4$ 两对上分别平分总权重 $1/5,4/5$，等权读取 $-\pi/2,\pi/2$，取 $\cos\Delta=3/5$。按臂与时间的偶奇组合，归一化 Gram 算子的特征值依次为 $16/25,4/25,4/25,1/25$（共同常量、臂差常量、共同时间差、臂差时间差）。两个最优平面有同样的平方 RMS 缺差 $17/625$，却可分别保留 $4/25$ 或零的路线差。这里的秩是钟态投影的维数。固定实记忆线后，同一离散旋子轨道上的指针可以有不同实 Gram 秩，实 Gram 秩相同的指针也可以分属不同轨道。[实 Gram 秩与旋子轨道](appendix-g-waist-spin-calibration.md#ou-waist-real-gram-rotor-orbits) · [合成 Gram 计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338546297)

### 中腿精确落在腰部 {#ou-body-intrinsic-waist-middle-rigid}

`ARGUED` 对满足前述两组正交接合的收缩倾斜构造，充分小尺度下，角向中腿的两个顶点纬度都精确为零。这里两条首阶外腿的经向分量非零，且中腿有非零的首阶角向长度。全程法向正交也使两条外腿各有非零的首阶角向分量。

记中腿两端纬度为 $\lambda_B,\lambda_C$，纬度差为 $\Delta=\lambda_C-\lambda_B$，角向间隔为 $\beta$。前述障碍得到 $\lambda_B,\lambda_C\to0$。中腿首阶为角向，故 $\Delta=o(\beta)$。两种度量的短测地线都因反射对称和角动量守恒而投影到同一个角向大圆。用参数 $t$ 沿此圆以恒定角坐标速度从零到一。测地线纬度图满足
$$
\lambda_{tt}=\beta^2\frac{r_i r_i'}{a_i^2}
               +2\frac{r_i'}{r_i}\lambda_t^2.
$$
置 $L=|\lambda_B|+|\lambda_C|$，以及 $d_1=R/h$ 与 $d_2=1$，即 $r_i r_i'/a_i^2$ 在零点导数的负值。纬度图两端的导数满足
$$
\begin{aligned}
P_i^B&=\Delta+\beta^2d_i(\lambda_B/2+\Delta/6)+o(\beta^2L),\\
P_i^C&=\Delta-\beta^2d_i(\lambda_B/2+\Delta/3)+o(\beta^2L).
\end{aligned}
$$
为控制余项，注意纬度图的边值问题在零点附近解析依赖 $\beta^2,\lambda_B,\lambda_C$。射击法给出该结论，因为在零点终端纬度对初始斜率的导数为一。它在同时反转两端纬度下为奇函数。$\beta=0$ 时积分得到 $\lambda_t$ 正比于 $r_i(\lambda)^2$，且沿解有 $r_i'/r_i=O(L)$，故两端导数均为 $\Delta+O(L\Delta^2)$。对两端纬度线性化，得到 $\lambda_{tt}+\beta^2d_i\lambda=0$。这条线性方程的两端导数给出所示系数，余量为 $O(\beta^4L)$。同时在 $\beta=0$ 消失的非线性项由奇性与解析性界为 $O(\beta^2 L^3)$。即使两端纬度远小于角向尺度，这些界仍给出所示余项。

在每个接合处，用角向速度乘积与各自角向半径的平方约化实际和法向测地内积，公共的角向余弦于是抵消。余下两个方程为 $K_B P_1^B=P_2^B$ 与 $K_C P_1^C=P_2^C$。每个 $K_j$ 是经向与角向度量因子平方的比值，乘以该接合实际和法向外腿单位角位移纬度斜率的比值。两种外腿斜率在经纬坐标中有相同的非零首阶比率，因此两个 $K_j$ 都趋于 $h^2/R^2$。在 $C$ 将中腿倒向产生的符号在两种度量中相同。

若某个收缩序列有 $L>0$，第一个等式与 $K_B-1>0$ 给出 $\Delta=O(\beta^2L)$。分别以 $K_B-1$ 和 $K_C-1$ 除两个等式，再相减消去 $\Delta$。两个系数 $(K_jd_1-1)/(K_j-1)$ 均趋于 $(h/R+1)^{-1}>0$。所得关系迫使 $\lambda_B=o(L)$，进而 $\lambda_C=o(L)$，矛盾。这证明中腿精确配准到腰部。此时中腿平面的正交补里，两条法向外腿的余向量恢复前述倾斜构造。

### 各正则纬度的锐首项值 {#ou-body-intrinsic-regular-latitude-optimum}

`ARGUED` 在任一固定非零正则纬度 $\lambda_0$，上述纯腿上界为锐界。取经向中腿和正的横向角腿长度 $X,Y$。在实际正规坐标中，基点处的 Gauss 微分平方对角为 $(h^{-2},R_{\mathrm{eff}}^{-2},R_{\mathrm{eff}}^{-2})$。这两个尺度在正则带内始终不同。因此两次实际和两次法向正交接合的五约束构造具有与腰部相同的可逆 Jacobian 分块，把角向尺度换成此处的局部值即可。它给出首阶为指定纯腿、法向重叠完整相乘的精确三腿路线。一次接合的折点构造也只用这两个不同尺度和非零的首阶经向位移。因而 $M<(\sqrt X-\sqrt Y)^2$ 的每个严格切空间夹逼都可在该纬度提升。

置 $e=R_{\mathrm{eff}}/h$，记 $s_e$ 为下式在 $(0,1)$ 内的唯一根
$$
1-2s+(s-2)s^4+e^2(1+s)(1-s)^4=0.
$$
对极限长度上限上的纯腿系数微分，导数符号由该多项式给出。如腰部经向中腿情形，其导数严格为负，在零和一两端的函数值异号。锐首项值是在 $s=s_e$ 和 $m=(1-s_e)^2$ 处的系数，可由严格设计逼近。系数沿 $e$ 严格增大，而 $R_{\mathrm{eff}}=h-1/(2\cos\lambda_0)$ 随 $|\lambda_0|$ 增大而减小，故锐值随绝对纬度严格降低。非零纬度趋近零时，极限为腰部经向中腿值 $(0.00209484,0.00209486)$ 内的数。零纬度使倾斜支可行，较大值落在 $(0.02032509493820270,0.02032509493820285)$。这些都是趋于正则点的路线族极限。

## 用五次完整绕行测量腰部的两个截面曲率 {#ou-body-holonomy-scaled-probe-details}

`MODEL / ARGUED` 取腰点的纯纬向截面和一个经向截面，各做一个等臂直角测地三角形，用相同的实际边长 $\eta$。让同一指针沿边通过同一材料，每次绕行可选择相对增益 $g$。保度量联络是 $\nabla_XY+g\tau X\times Y$，其中标量 $\tau$ 沿边可积，在两截面的整个缩尺三角形族上有同一个绝对上界，每次通过同一点都复现。记正绕一圈的返回旋转为 $H_g$。先以单位增益正绕两圈，再以四倍增益正绕一圈，最后以三倍增益反绕两圈。同一安装下，五圈的乘积为 $W=H_3^{-2}H_4H_1^2$。整台仪器的方位可以未知。

为何选这三个强度？在沿腰点径线平行搬运的标架内，材料角生成元的积分范数为 $O(\eta)$，度量角生成元的是 $O(\eta^2)$。将有序输运的对数展开至二阶，得到 $\log H_g=C+gB+g^2D+O(\eta^3)$。这里 $C=\log H_0$，一重材料积分 $B$ 和二重交换积分 $D$ 在每次绕行中相同。五圈的一阶材料项互为标量倍数，彼此交换。增益的带符号和 $1+1+4-3-3=0$，平方和 $1+1+16-9-9=0$，而度量项留下完整一圈。在这两个全测地截面上，绕法线半转使材料生成元反号，度量生成元沿法线保持不动。剩余三阶项位于面内，法向误差为 $O(\eta^4)$。度量的主转角首项为正，所以面内三阶扰动只会在四阶改变角的大小。

对每只三角形，用两根已配准、方向不共线的初始单位指针分别完成这五次绕行，在同一标架读取两个末方向。两个像连同叉积确定旋转 $W$ 在一组基上的作用，主转角为 $\arccos((\operatorname{tr}W-1)/2)$，与整体标架无关。若唯一的指针恰在转轴上，它会保持原位。两只三角形的面积都是 $A=\eta^2/2+O(\eta^4)$。五圈主转角分别为 $K_aA+O(\eta^4)$ 和 $K_mA+O(\eta^4)$，其中 $K_a=12+8\sqrt2$，$K_m=4+2\sqrt2$。由[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，正纵坐标 $\gamma$ 对应的实际零点位于临界线上。将共同实际边长设为 $\eta=r_0\arctan(1/(2\gamma))$，其中腰部半径 $r_0=(\sqrt2-1)/2$。两主角之差乘 $\gamma^2$ 后趋于 $(K_a-K_m)r_0^2/8=\sqrt2/16$。若只能用固定的正增益、同路正反绕行并读取一个完整乘积，五圈是保证消去未知材料且保留非零度量绕数的最少次数。少于五圈时，要使增益和为零且净绕数非零，须以一个正数抵消另外至少两个正数的和；其平方大于那些正数的平方和。[五圈推导、增益范围与实际截面数值复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342924997)

**同一个旋量联络能否给出两位观察者的局部输运？** 设同一源邻域的两个黎曼下沉把一条源路线投成[两条已标记的等时腰部路线](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-reflected-lapse)，两侧从同一腰点出发。要求两侧对每条可缩源回路都能读出 Levi-Civita 平行移动。腰点的曲率算子有三个正本征值 $K_m,K_m,K_a$，故每一侧的无穷小回路转动张成 $\mathfrak{so}(3)$。两侧转动或者能独立取遍两个因子，或者由一个李代数同构锁定。这是因为与左侧零元配对的右侧转动构成单李代数 $\mathfrak{so}(3)$ 的理想。

若两侧锁定，则第一下沉看不见的每个源方向在第二侧与任意方向的曲率配对都为零。腰点附近曲率算子可逆，所以第二下沉也看不见这个方向。两个映射有同一组垂直空间，在共同的水平补上诱导局部等距。这样的等距必须保持已标记首腿的方向 Ricci 曲率，而充分小尺度上的两条首腿读数相异。因此联合限制完整群是 $SO(3)\times SO(3)$。若经固定群同态读出两路输运，源联络的结构群至少有六个李群维度。乘积联络达到六维，局部可提升到 $\operatorname{Spin}(4)$ 的两个旋量因子。64 条原生双侧指令任意成字只给出 144 种成对标架旋转。若探测器输出距离最近的原生旋转，小于 $\pi/3$ 的连续曲率转角一律读作恒等。[局部输运、联合完整群与双侧门的精确枚举](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353867429)

在一台两侧标架都已登记的旋转仪中，可以直接检验两路输运是否保持同一个非零配对。规定第一路绕固定轴转 $2\theta$，第二路绕两个正交轴各转 $\theta$，全程同速且两路等长。取正纵标 $\gamma$ 处的临界零点 $\rho=1/2+i\gamma$，以相位 $(\rho-1)/\rho=e^{i\theta}$ 登记这次观察。记 $t=1/(2\gamma)$。将右边的两轴取为第一、第二坐标轴，其合成旋转的轴沿 $(1,1,t)$。在一次采样中，两边转角不同，两个旋转只有本征值一重合。保持全部配对的非零矩阵恰为秩一，它把合成轴映到第一路的固定轴，因而可逆换标架已被排除。两个不同纵标给出两条不同的合成轴。它们的旋转没有共同不变的直线或平面，且彼此不对易，而第一路的两次旋转同轴。因此，能在这两次采样同时保持全部方向配对的恒定交叉矩阵只有零。

哪两个实际零点能把这种差别量得最清楚？把两个零点上配对矩阵的 Frobenius 变化按平方和开方，再除以初始配对矩阵的 Frobenius 范数。对每一对零点，先求所有非零配对的最小比值，再比较各对。唯一使这一比值最大的，是第一与第四个正零点，最小比值约为 $0.00056417$。第一与第二给出约 $0.00045702$。若所有采样零点沿用同一门序和同一个两轴时长比例，则在所有比例和正零点对中，两轴等分、取第一与第四零点是唯一最优选择。这里采用的两段旋转是指定的输运律，真实零点提供同一套弧长标尺。[两零点的轴向判据、最优采样与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7361404270) · [连续时长分配的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7361593493)

若保持零点固定，改在第二次运行交换两道门的顺序，也能检验同一个非零配对。设两轴的转角为 $2u,2v$，其中 $u+v=\theta$ 且两腿时长均为正。正反门序的合成旋量有相同的平面分量，沿两轴叉积的分量则分别为 $\pm\sin u\sin v$。从两次运行所得的最小相对残差恰为 $2\sqrt2\sin u\sin v$。两轴等分时长、选取第一正零点时最易分辨，锐值约 $0.00353482$。小弧等分时，这个量为 $\sqrt2(1-\cos\theta)$，从二阶才开始出现。若每次都重选两侧的配对，两次单轴配对各自仍能保持。[同一零点换序的锐界与矩阵复算](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7361976592)

若仪器的材料强度固定，仍能用两个原生对角指令改变每条边的有效增益。取 $a=(1+i+j+k)/2$、$b=(1+i-j+k)/2$，先施 $(b,b)$ 再施 $(a,a)$，因 $ab=i$ 得绕轴半转。将这根轴安装在实际截面法线上。若 $P$ 是一边的度量输运，$R$ 是绕平行腿切向的材料转动，通常通过的输运为 $U=PR$。两端按平行法线安装半转 $S_b=PS_aP^{-1}$，则 $F=S_bUS_a^{-1}=PR^{-1}$，而折返 $UF^{-1}U=PR^3$。带符号自旋读出在源端须用逆提升。取六圈正绕单位增益、三圈正绕负单位增益、一圈反绕三倍增益。三个带符号矩为 $(8,0,0)$，主角除以 $8A$ 即趋于同一截面曲率。每圈三边共用同一有符号奇增益时，此法以十圈、每边十二次通过同时达到两项下界。奇数平方模八为一，消去平方矩便使非零净绕数至少为八，两种绕向又都须出现。若各增益的绝对值都为一，平方矩就等于净绕数，故至少有一圈每边要多通过两次。端点半转的时间另计。[固定材料的推导与有理四元数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344452130)

`MODEL / ARGUED` **在同一腰点交换两条回路。** 先看实际边界上有一次和两次直角转折的开放折线。共同的端点标架给出 $P_2=I$，而 $P_1$ 有且只有一条固定轴 $k$。所以 $P_1C=CP_2$ 恰在 $C=kv^{\mathsf T}$ 时成立，向量 $v$ 可任取。要检验同一非零配对能否同时适应另一根转轴，可以让指针回到腰点再转入第二个子午截面。取球面上过基点、切向互相垂直的两个大圆。球面等距把它们互换，每个大圆所在的子午截面都全测地。两根定向单位法向沿各自的截面平行，在共同基点正交。[开放折线的共同端点标定](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration)

`MODEL / ARGUED` 写 $f(u)=(\sqrt2\cos(\sqrt2u)-1)/2$，$r=f(0)$。在每个截面沿坐标矩形 $0\le u\le rx$、$0\le\varphi\le x$ 的四边走一圈。正纬线一边也沿曲线作平行移动。曲率 $-f''/f$ 与面积元 $f\,du\,d\varphi$ 的乘积给出正向转角 $H(x)=x[f'(0)-f'(rx)]=x\sin(\sqrt2rx)$。第一路重复一个回路两次，第二路将两个回路各走一次，分两次运行交换次序。两个回路全等，两路同速时便严格等时。由[经典 RH 的临界线结论](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)，真实正零点 $\rho=1/2+i\gamma$ 的凯莱相位 $(\rho-1)/\rho$ 给出 $\theta=2\arctan(1/(2\gamma))$。因为 $H$ 在 $[0,1/2]$ 严格递增且 $H(1/2)>1/14>\theta$，每个零点都能唯一标定出 $H(x)=\theta$ 的宽度。

`ARGUED / CERT` 用同一初始配对比较两次运行，将两次配对变化的 Frobenius 范数平方相加、开方，再除以初始配对的范数。对所有非零严格收缩配对，所得比值的最小值是 $2\sqrt2/(4\gamma^2+1)$。第一正零点的最小比值约 $0.00353482$，宽度约 $0.49222524$。若直接取 $x=\theta/2$ 作几何宽度，则转角为 $H(x)$，最小比值变为 $\sqrt2(1-\cos H(x))$。这时它乘以 $\gamma^4$ 趋于 $(3\sqrt2-4)/64$。同一组算术标记由此给出两种可校准的实验，一种指定转角，另一种指定边长。[腰部曲率积分、配对极值与真实零点计算](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7362219790)

`MODEL / ARGUED / CERT` **用素数钟设定两次换序的配对实验。** 沿既定曲线改变速度，平行移动的终值保持相同。若让平滑素数幂钟的读数 $R$ 设置两圈总时长 $T_*R$，并按恒速 $v$ 调节坐标矩形的宽度，实际两圈长度给出 $vT_*R=2x(3r+f(rx))$。取以 $5$ 和 $4$ 的自然对数为中心、半宽均为 $\log(5/4)/2$ 的窗口。在同一个正的中心权重下，以 $e^{-S/2}\Lambda(n)/\sqrt n$ 对中心 $S$ 的窗口加权，两个窗口各含一个整数，故 $R_4/R_5=5\log2/(4\log5)$。用第一正零点为窗口 $5$ 标定设备，再换到窗口 $4$，同一组参数给出 $x\approx0.26330888$，按前段的 Frobenius 范数得到最小相对配对残差约 $0.00029100$。在 $0<x\le1/2$ 内，残差对钟读数的相对微小误差增益从小弧极限 $4$ 严格增至约 $4.05863$，对行程长度的绝对误差增益却在小弧处趋于零。[素数权重、控制律与全域误差复算](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7362576113)

`MODEL / ARGUED / CERT` 若每一腿都须沿测地线，可从腰点沿与子午线成 $45^\circ$ 的方向出发，在高度 $h$ 截止。记方位角为 $d$，依次利用 $\varphi=d$ 与 $u=0$ 的反射补成四条全等的边。令 $p=r/\sqrt2$。沿第一边积分联络角得 $\arcsin(p/f(h))-\pi/4$，其余三边贡献相同。所以选择满足 $f(h)=p/\sin(\pi/4+\theta/4)$ 的高度，就能沿四段测地线获得同一标定角。这个高度在 $0<h<1/10$ 内唯一，第一正零点给出 $h\approx0.07104962$。[四段测地线的推导和联络积分](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7362426695)

`ARGUED / CERT` **换成非线性读头，还能保留什么？** 记同一对回路按正反次序所得的旋转为 $P,Q$。装一根单位指针，允许读数连续依赖它的方向。比较三次等长运行 $PP,PQ,QP$，每次走四圈，右边的旋转先作用。若对每个初态三次终值的读数都相同，则这个读数必须是常数。理由是两个相对旋转 $D=PQ^{-1}$ 与 $PDP^{-1}$ 都保持读数。它们的转角很小、转轴不同，逐次取交换子得到趋向单位元的非平凡转动，生成的群在 $SO(3)$ 中稠密。任何两种设置只给出一个相对旋转，读出指针沿其转轴的分量就能通过该检验。若同一标架上装两根指针，夹角完整刻画其共同旋转轨道。三根指针张成空间时，还须记录它们的手性。对单指针读头 $F_w(x)=w\cdot x$，以球面均匀分布的均方根度量读数，将 $PP$ 与另外两种设置的差按平方和开方，再除以输入读数的均方根。两回路都以 $H(x)=\theta$ 标定转角时，对所有非零方向 $w$ 取最小所得的比值为 $16\gamma/(1+4\gamma^2)^2$，在第一正零点约为 $0.00035323$。[连续读数与有向构型](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7362990930) · [三种等长设置与线性读头的锐界](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7363056576)

## 两套腰部标架的规范场方程

**两套腰部标架能否满足同一条规范场方程？** 在两份实际腰部的黎曼乘积上取各自的 Levi-Civita 联络。以 $s$ 表示子午弧长，两侧的横向球半径都是 $f(s)=\cos(\sqrt2 s)/\sqrt2-1/2$。令 $q=2+1/f$。两类截面曲率为 $q$ 和 $q^2/2$，故标量曲率为 $S=4q+q^2$。它的子午导数给出曲率散度的一项 $S'/4$，在腰点为零，在任意近处都有非零值。让同一个正系数 $w$ 乘两套规范动能，消去该散度就要求每侧都有 $\partial_s\log w=-S'/(4q)$。曲率算子可逆也确定了角向导数。因此全部静态系数只有 $w=C\exp[-(q_1+q_2)/2]/(q_1q_2)$，其中 $C$ 是正的常数。它在给定度量上同时满足两套加权 Yang–Mills 方程。把第二位观察者固定在腰点，第一位沿子午线移动零点标尺给出的 $s=f(0)\arctan(1/(2\gamma))$，则 $\gamma^2[1-w(s,0)/w(0,0)]\to(2\sqrt2-1)/16$。

测出这个系数后，能否把它本身作为一个动力学标量？取 $P=\log w$ 为局部坐标，允许任意正的动能项 $k(P)|\nabla P|^2/2$ 和只依赖 $P$ 的势。在固定 $P$ 的曲面上，两侧子午曲率还可沿同一约束关系变化。标量方程要求一组曲率项的线性组合沿这个曲面恒定，而所得恒等式的两个独立系数迫使 $k(P)=0$。一种可实现的取法是每侧各用一个标量，分别给本侧规范场加权。这时同一个势函数可以给出两套标量方程。两项计算都预设了源度量。[规范场平衡、单标量障碍及双场构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7354693245)

`ARGUED` 同一磁场能否通过爱因斯坦方程支持这个腰部度量？在两份腰部的乘积上加入超静态时间，允许静态、最小耦合的标量依赖两条子午坐标。在任一侧取角向单位切向 $e$ 和类光向量 $k=\partial_t+e$。宇宙学常数、标量势及所有径向标量梯度在该类光收缩中均无贡献。令 $q=2+1/f$，经过 $e$ 的两个正交特征截面曲率分别为 $q$ 和 $q^2/2$。二者之和给出方向 Ricci 曲率，二者的平方相加给出磁应力。爱因斯坦方程的这个类光收缩遂要求 $q+q^2/2=\kappa w_i(q^2+q^4/4)$，其中 $\kappa$ 含该规范因子的常数归一化。

`ARGUED / CERT` 固定另一侧的点，无流规范方程已将 $w_i$ 定为 $e^{-q/2}/q$ 的常数倍。因此供给的类光应力与所需类光应力之比正比于 $R(q)=e^{-q/2}(1+q^2/4)/(1+q/2)$。它在 $q\ge4+2\sqrt2$ 时严格递减。即便分别给两侧设定规范系数，使角向爱因斯坦方程在腰点恰好匹配，沿子午线移开任意充分小的非零距离仍会产生应力短缺。用零点标尺 $s=f(0)\arctan(1/(2\gamma))$ 选取位置，相对短缺乘以 $\gamma^2$ 后趋于 $0.060726\ldots$。这个约束同时涉及所选的超静态度量和物质场。

`ARGUED / CERT` 若各处的钟可以按不同速率行进，能否补上欠缺的曲率？将乘积的静态时间分量取成 $-N(x,y)^2dt^2$，其中 $x,y$ 是两条子午坐标。两套动能使用同一个系数 $w$ 时，磁规范方程约束的是 $Nw$。在双腰点，两个角向类光方向对 $N$ 的泰勒系数给出线性条件。由于方程在子午反射和两因子交换下均保持，把候选解按这些对称取平均，中心的正钟速仍被保留。至六阶的平均钟速系数与共同归一化常数满足七个条件，其行列式为 $50\bmod 97$。这些条件迫使 $N(0,0)=0$。故在这些假设下，即使采用依赖两条子午坐标的光滑钟速，也无法补上欠缺的角向曲率。若两个动能系数可独立选取，规范通量各多留一个未知横向函数。十阶展开给出的十八阶方阵在模 $97$ 下的行列式为 $83$，同样迫使中心钟速消失。 [两条角向方程与行列式复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7355619074)

`MODEL / ARGUED` 静态方程的障碍仍容许时变初值。取宇宙学常数 $\Lambda=0$，以上述乘积为空间度量，令外曲率和两侧的初始电场为零，磁势仍取各侧的标架联络。空间标量曲率为 $S_h=\sum_{i=1}^2(4q_i+q_i^2)$。取足够小的正常数规范系数，使 $S_h/\kappa_{\mathrm E}-2\rho_{\mathrm{YM}}>0$，其中 $\kappa_{\mathrm E}$ 是爱因斯坦方程的引力耦合，$\rho_{\mathrm{YM}}$ 是初始磁能密度。令一个中性无质量标量的空间初值为常数，法向动量为 $\pi=(S_h/\kappa_{\mathrm E}-2\rho_{\mathrm{YM}})^{1/2}$。哈密顿约束此时是 $S_h=2\kappa_{\mathrm E}(\rho_{\mathrm{YM}}+\pi^2/2)$。常数标量的空间梯度与零电场使总动量密度为零，零电场也满足规范高斯约束。初值在双腰邻域成立。[静态障碍与初始约束](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7355619074)

`MODEL` 在这个 $1+6$ 维爱因斯坦–杨–米尔斯–标量模型中，先取两套规范场的共同常数 $\kappa_{\mathrm E}w=1/256$。取上述初值的同一个光滑局部演化，用 $\tau$ 表示从初始片出发的法向测地线固有时。在初始子午位置 $(s,0)$，把两侧各自的单位角向量随这族测地线拖曳。$L_i$ 是第 $i$ 侧拖曳向量的当前长度除以其初始长度，可由邻近测地线的角向分离读出。若用这些测地线扫出无穷窄的类时条带，$L_i$ 也是单位初始宽度、单位固有时的固有面积。

`ARGUED` 记 $D=L_2-L_1$。等耦合下的两因子交换使 $D(\tau,0)=0$，第一侧的子午反射使 $D$ 对 $s$ 为偶。两侧的标架联络随这些空间等距自然变换。时间反演与标量绕初值反射的组合保持所选的正法向动量，使长度对 $\tau$ 为偶。初始长度归一化与零外曲率给出 $D(0,s)=\partial_\tau D(0,s)=0$。于是 $D(\tau,s)=\tau^2s^2H(\tau,s)$，其中 $H$ 光滑。取 $\gamma$ 为实际正零点的纵标。冻结的经典 RH 给出临界线上的 Cayley 标尺，这里用它制备 $s_\gamma=r_0\arctan(1/(2\gamma))$，其中 $r_0=f(0)$。[初始角向加速度差](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7366025853)

`ARGUED / CERT` 取 $q_0=4+2\sqrt2$ 及 $B_0=1+q_0-(2q_0/256)(1+q_0^2/2)$。初始爱因斯坦方程给出 $H(0,0)=B_0/(2\sqrt2\,r_0^2)>0$。因此存在同一个短区间 $0<\tau<\tau_*$，使所有充分高的零点处的 $D(\tau,s_\gamma)$ 都夹在 $\tau^2/\gamma^2$ 的两个正常数倍之间。条带单位初始宽度的累计固有面积差须沿固有时积分该读数。两重极限及固定时刻的首项分别为

$$
\begin{gathered}
\lim_{\substack{\tau\to0^+\\\gamma\to\infty}}
\frac{\gamma^2 D(\tau,s_\gamma)}{\tau^2}
=\frac{B_0}{8\sqrt2}=0.57729626009738\ldots,\\
D(\tau,s_\gamma)=\frac{C_\tau}{\gamma^2}+O_\tau(\gamma^{-4}),
\qquad C_\tau=\frac{r_0^2}{8}\partial_s^2D(\tau,0)=\frac{\tau^2r_0^2}{4}H(\tau,0).
\end{gathered}
$$

`MODEL / ARGUED` 保持空间度量、初始磁联络和零点制备不变，允许同一个正常数耦合 $c=\kappa_{\mathrm E}w$ 随初值的选择而变。取正交标架的曲率生成元为单位，磁能密度按 $w\sum_{i<j}|F_{ij}|^2/2$ 归一。记 $x=2+1/f(s_\gamma)$、$A(y)=4y+y^2$、$P(y)=2y^2+y^4/4$、$M(x)=(x+q_0)(1+(x^2+q_0^2)/4)$。中心哈密顿约束给出 $\kappa_{\mathrm E}\pi_0^2=2[A(q_0)-cP(q_0)]$，所以 $0<c<c_{\max}=A(q_0)/P(q_0)$ 时，在中心邻域可取光滑的正法向动量。初始角向加速度差为 $\partial_\tau^2D(0,s_\gamma)=(x-q_0)[1+(x+q_0)/2-cM(x)]$。高零点的 $\gamma^{-2}$ 首项系数在 $c_*=(1+q_0)/M(q_0)$ 处从正变负。`CERT` $c_*\approx0.02357614$、$c_{\max}\approx0.11611652$。准许的 $c=1/256$ 与 $c=1/32$ 在第一及第 6709 个正零点分别给出正、负初始差。对每个非临界耦合，光滑性把高零点的符号延续到该耦合对应的充分短正固有时。[临界耦合、初值约束与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7367373662)

`ARGUED / CERT` 在 $c=c_*$ 时，令 $d=x-q_0$、$b_*=1/2-c_*(1+3q_0^2/2)$，则初始差恰为 $d^2(b_*-c_*q_0d-c_*d^2/4)$。由于 $\gamma^2d\to\sqrt2/8$，得到 $\gamma^4\partial_\tau^2D(0,s_\gamma)\to b_*/32\approx-0.03664118$。

`MODEL / CERT` 在上述双腰初值的光滑局部爱因斯坦–杨–米尔斯–标量演化中，取 $c=c_*$。规范场随场方程演化，须计入磁场及其度量收缩的变化，也须计入初始曲率的协变散度激发的电场。ADM 演化与独立的坐标展开在 $\mathbb Q(\sqrt2)$ 上给出相同系数，另一个 Arb 区间计算复核了它们。 [场方程推导、精确证书与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7367674938)

$$
\begin{aligned}
J&=[\tau^4s^2]D=-\frac{1385246}{8405}-\frac{5884243}{50430}\sqrt2<0,\\
B&=[\tau^2s^4]D=-\frac{3269}{41}-\frac{4615}{82}\sqrt2<0.
\end{aligned}
$$

`ARGUED` 由上述反射与交换对称性以及 Taylor 公式，得 $D(\tau,s)=\tau^2s^2[J\tau^2+Bs^2+O((\tau^2+s^2)^2)]$。两个系数都为负，因此在同一个充分短的正固有时区间内，对所有充分小的非零 $s$ 都有 $D<0$。代入 RH 给出的 Cayley 标记 $s_\gamma$，每个固定且充分短的正固有时都有

$$
\begin{aligned}
D(\tau,s_\gamma)&=\frac{C_\tau}{\gamma^2}+O_\tau(\gamma^{-4}),\\
C_\tau&=\frac{r_0^2J}{4}\tau^4+O(\tau^6)<0.
\end{aligned}
$$

因此高零点处，初始加速度差按 $\gamma^{-4}$ 衰减，固定正固有时的长度差按 $\gamma^{-2}$ 衰减。

`ARGUED` 给定引力耦合与上述归一，独立测得中心标量法向动量 $\pi_0$，即可用 $c=[A(q_0)-\kappa_{\mathrm E}\pi_0^2/2]/P(q_0)$ 预测响应，无须先量待预测的角向差。同一几何与 RH 标尺容许上述两种反号响应。`OPEN` 从同一作用量决定耦合或物质初值，仍是统一问题的一步。

`OPEN` 要为这些短时区间给出以秒计的时长，或检验指定正固有时与零点纵标处的符号，仍需对局部演化的高阶导数给出定量界，以控制 Taylor 余项。在实际演化中，两条标记路线能否保持等用时，以及等用时的路线在共用标架中的相对完整变换，仍待确定。从单一主联络决定耦合、标量初值和零点制备也仍开放。[光滑演化的论证、系数复算与实际零点抽样](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7367244300)

**在同一事件对钟，还能从哪里读出一次与两次正交的差别？** `MODEL / ARGUED` 在两个腰球的中心截面上各选一条大圆，用初始弧长标记两条轴。两侧反射固定这两条大圆的乘积，交换两侧保持初值，故在该全测地子时空上有共同尺度 $A(\tau)$，度量为 $-d\tau^2+A(\tau)^2(dx^2+dy^2)$，且 $A(0)=1$。从同一角点出发，第一路沿第一轴走 $\ell$ 再沿第二轴走 $\ell$。第二路将第一轴的一段拆成 $\alpha\ell$ 和 $(1-\alpha)\ell$，把第二轴的全段夹在中间，取 $0<\alpha<1$。若两路相对高斯观察者始终保持同一局部速率 $0<v<1$，总坐标弧长同为 $2\ell=v\int_0^{\tau_f}dt/A(t)$。两路到达同一事件，随行钟都走过 $\sqrt{1-v^2}\,\tau_f$。这里的转折按瞬时直角处理。

两路都以起点高斯切片的未来单位法向 $N_0=\partial_\tau|_0$ 为初值，按时空 Levi-Civita 联络沿各条折线平移，在转折处连续衔接。终站以到达事件处的高斯单位法向 $N_f=\partial_\tau|_f$ 读出 $E=-g(N_f,P N_0)$，其中 $P$ 是沿相应路线的平移。两次运行可以各自转动空间仪器，读数仍然可比。令 $\sigma$ 表示累计坐标弧长，每条直段的洛伦兹快度是 $-v\log A(\tau(\sigma))$ 在两端之差。将两路逐段的变换按顺序相乘，就能预言两次时间分量之差。这项实验需要实现联络平移或从测得的联络重建它。单独读取随行钟只能给出前一段的共同读数。

`ARGUED / CERT` 弧缩短时，差异有多快消失？设中心尺度在初始时刻第一个非零的正阶导数为 $A^{(m)}(0)$，写 $w=(1+\alpha)^m-\alpha^m$ 和 $h=A^{(m)}(0)\ell^m/(m!\,v^{m-1})$。一次转折的读数减去两次转折的读数，其首项是 $(w-1)(2^m-1-w)h^2$，两因子都为正。对每个固定的容许常耦合 $c=\kappa_{\mathrm E}w_{\mathrm{YM}}$，通常 $m=2$。唯一使中心初始角向加速度为零的耦合是 $c_0=(500-335\sqrt2)/292$。此时把两侧磁应力的迹都计入场方程，得到 $A^{(4)}(0)=(28208+33684\sqrt2)/5329>0$，因而 $m=4$。按正零点高度 $\gamma$ 取 $\ell=(1/\sqrt2-1/2)\arctan(1/(2\gamma))$，一般耦合的读数差按 $\gamma^{-4}$ 衰减，特殊耦合按 $\gamma^{-8}$ 衰减。对每一固定耦合，充分高的零点均给出正差。这里由零点标定弧长；选取耦合和初值仍需额外的动力学输入。[终站时间读数、场方程与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7367922140)

`ARGUED / CERT` 在上述两端高斯法向的制备下，记终站读数差为 $\Delta_\alpha$。固定一个充分小的正边长 $\ell$，取半分 $\alpha=1/2$，有两个不同的常耦合能使两路精确同读。边长缩短时，这两个耦合都趋向 $c_0$。若把耦合固定下来，再把边长缩短到足够小，读数差便为正。写 $A''(0)=S(c-c_0)$，令 $J=A^{(4)}(0;c_0)/(24v^3)$ 和 $x=S(c-c_0)/(2vJ\ell^2)$。在有界 $x$ 上，半分和四分的归一化差 $\Delta_\alpha/(J^2\ell^8)$ 分别以 $(x+4)(x+10)$ 和 $\frac{3}{4}(x+\frac{23}{8})(x+\frac{67}{8})$ 为首项。半分多项式在两个根处都变号，短边上的真实读数差也就在两根附近各穿过零。两个多项式没有共同零点。若半分和四分共用一次制备，并让耦合在这个光滑局部族中一个以 $c_0$ 为内点的固定紧区间内取值，则最小的较大绝对差为 $\inf_c\max(|\Delta_{1/2}|,|\Delta_{1/4}|)=J^2\ell^8(C+o(1))$，其中 $C=-\frac{2295}{3136}+\frac{99\sqrt{690}}{784}>0$。因此至少一次分割会读出差异。在上述零点标尺下，最坏情形的信号锐阶为 $\gamma^{-8}$。[精确同读与两种分割的误差界](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7368091923)

**整条钟曲线能否认出同一条路线？** 在这些初值的任一充分光滑局部发展中，取正 lapse、零 shift 的同一同步切片，并以腰点的初始 lapse 归一坐标时。两条受控的类时路线可以在每个切片积累完全相同的固有时，同时在共同终点给出不同的磁规范输运。取光速为一，令 $t=Ts$、$a=v=1/4$。在第一因子取局部角向弧长坐标 $(y,z)$，使初始腰点处 $h_{yy}=h_{zz}=1$、$h_{yz}=0$。在这组坐标上走 $X_+=T(vs,ab(s))$ 与 $X_-=T(Y(s),-Ab(s))$。弯折 $b(s)=w^3(1-w)^3/2$，其中 $w=2s-1/2$，在 $s\in[1/4,3/4]$ 外取零。

`MODEL / ARGUED` 先令两路的平方钟速 $N^2-h(\dot X,\dot X)$ 逐时相等，在 $Y'=v$ 附近解出正向速度，再用幅度 $A$ 令 $Y(1)=v$，初值为 $Y(0)=0$。以正路减负路写平方钟速差，速度方程的主元在 $T=0$ 为 $2v$。此时 $Y'=\sqrt{v^2+(a^2-A^2)b'^2}$，闭合条件对 $A$ 的导数在 $A=a$ 为 $-a\int_0^1 b'^2\,ds/v=-1/1540$。两次隐函数消元由此给出所有充分小的正 $T$ 下的局部解，正钟速由极限下界 $3831/4096$ 保证。弯折之外两路重合。

共用起终架，令 $P_+,P_-$ 是同一规范联络在两路上的前向输运。初始电场为零，正路出发、负路返回在 $(z,y)$ 截面的有向面积为 $T^2/4480+O(T^3)$。采用向量表示和 $\nabla=d+\mathcal A$ 的约定，小回路的首项是
$$
P_-^{-1}P_+=I-\frac{T^2}{4480}F_{zy}(0,p)+O(T^3),
\qquad
\lim_{T\downarrow 0}\frac{\|P_-^{-1}P_+-I\|_{\mathrm{op}}}{T^2}
=\frac{12+8\sqrt{2}}{4480}.
$$
交换路线得到逆输运，共同换标只共轭这个相对元。因而同一同步切片上的逐时钟读数仍会合并某些可由有向输运区分的路线。若以实际正零点设定时长 $T=T_*\,2\arctan(1/(2\gamma))$，由经典 RH 的临界线结论 [@thm-ou-ch03-imported-rh]，相应 Cayley 相位具有单位模，$T_*>0$ 则是独立的时间标定。可用的有限时窗、原生门的可达性与四维下沉仍开放。[闭合与曲率系数的推导](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7369357047)

## 两位观察者的自由落体读数

同一副原生标架还能检验两位观察者怎样看自由落体。给七维母空间到四维时空的一台半黎曼下沉 $\pi$ 安装两种表头。左半元的三个符号 $s$ 在水平时空里选择四速度 $X_s=\Gamma(e_0+\beta s/\sqrt3)$，其中 $0<\beta<1$、$\Gamma=(1-\beta^2)^{-1/2}$。右半元的三个符号 $t$ 指定三维竖直空间的单位方向 $n_t=t/\sqrt3$。沿 $X_s+n_t$ 发出零测地线，测量其投影在起始事件垂直于 $d\pi X_s$ 的加速度。这种方向制备与加速度测量是额外的仪器条件。若 $B=\nabla d\pi$，每次测量给出 $B(X_s+n_t,X_s+n_t)$ 的横向分量。

全部 64 次都读零时，比较右符号相反的两次发射，消去所有水平与竖直的混合项。纯竖直二次项的非对角分量和三个对角量的和也都为零。仪器仍容许三个目标四向量 $D_1,D_2,D_3$ 分别作为竖直对角量，满足 $D_1+D_2+D_3=0$。在三条竖直坐标轴上各补一次发射，给它们配三支线性独立的水平四速度。若三次仍都读零，每个 $D_i$ 都平行于各自的四速度，和为零便迫使三者全消失。这时已在该事件测得 $B=0$。剩余未知量有八个实分量，每次横向测量至多给三项约束，故三发最少。三条补测轴可用上面的二字半转及其循环置换指定。[曲面度量见证、秩复算与最少发射次数](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7357774313)

三支补测的水平四速度应怎样选择？把仍待恢复的对角量写成 $D_i=(t_i,z_i)$，其时间与空间分量分别和为零。用静止标架报告横向加速度 $y_i=z_i-v_it_i$，其中 $v_i=\beta s_i/\sqrt3$ 是第 $i$ 次准备的水平速度。相加便消去三个未知空间量。令 $V$ 的列为三支 $v_i$，在零和三元组平面上记其最小奇异值为 $\sigma$。若三次报告的联合欧氏误差至多为 $\epsilon$，恢复时间三元组的最坏欧氏误差为 $\sqrt3\epsilon/\sigma$。沿最弱奇异方向取互为相反数的两套真值，可以让三份带误差报告完全相同。

在八个符号方向中，两两恰好差两个符号的三顶点构成正三角形，使 $\sigma=2\beta/\sqrt3$ 最大。取 $\beta=3/5$，此时联合坐标误差的锐增益为 $5/2$。若每个误差向量按各仪器四速度正交补上的固有范数计量，三次仍用平方和合成，则锐增益为 $\sqrt{21}/2$。这两个数对应同一标定速度和三组发射，所用的加速度误差单位各有明确的操作定义。[三类符号三角形、不可区分数据与两种误差单位](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7357844947)

若能在第一发前设计整套实验，要测出 $B$ 最少需要几发？对每支竖直轴，混合项在水平时空上给出一个二形式，三支轴共有 $18$ 个系数。纯竖直部分在六对对称输入上各给一个目标四向量，另有 $24$ 个系数。改变局部纤维度量的一阶导数和水平分布的竖直括号，可以在同一度量中独立实现全部 $42$ 个系数。每发只报告横向的三个数，故至少需要 $14$ 发。即使逐次根据旧报告选择设置，沿全报零的分支仍有这一下界。

给符号三元组按字典序编号，$(-1,-1,-1)$ 编为零。在 $64$ 个原生左右符号对中取 $(4,2),(4,0),(3,1),(6,7),(1,3),(4,3),(4,6),(3,5),(1,0),(4,1),(7,5)$ 这十一组，再沿三条正坐标轴各发一次，配水平索引 $5,4,0$。置 $q=\beta^2/3$，按发射速度提取非零行列因子后，测量矩阵的行列式是 $(1-q)(1-2q)(1-3q)$ 的一个非零常数倍。故同一菜单在每个 $0<\beta<1$ 都能完整恢复该事件的联络读数。三次轴向发射也达到消除原生设置八维盲空间的最少次数。若每发从头设置双侧因子，三个补测设置各需两个原生字母，整套共需 $17$ 次指令。[十一对原生方向、度量构造及行列式复算](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7358264314)

`MODEL / ARGUED` 两台仪器可以共用一条探测线。设它们从七维源读取相同的时间 $t$，各自的空间坐标为 $x,y$。目标都是固定的超静态腰部时空，两支坐标投影在邻域内都是半黎曼下沉，两个三维空间在发射点正交。这时源的逆度量只有两个空间之间的交叉块可以变化。这个块在发射点为零，九个系数却各有七个可独立指定的一阶导数。以正交标架发射速度 $(\sqrt2,u,v)$，其中 $|u|=|v|=1$。这条探测线是源零测地线，两台仪器都看到速率 $c/\sqrt2$，每台给出三个横向加速度分量。

全部 $64$ 对原生方向对十二个参数没有响应。每一侧的空间导数都容许三个迹为零的对角二次型，在体对角方向上取值为零。在两个空间同时沿第一轴发一次，再同时沿第二轴发一次，就能补出两侧的六个对角型。从头设计时，九对原生符号配上这两次双轴发射，已经能辨认全部 $63$ 个参数。十发至多给出六十个数，故十一发最少。若事先知道交叉块的一阶时间导数为零，就只需恢复 $54$ 个空间导数。在原生旋子的四条体对角线和三条坐标轴中选方向，最少十发，七对原生符号配三次双轴发射即可。九发时，同一直线上的两次读数相减，每个差对尚未辨认的转动系数至多给两个约束。这个损失使九发即使报告五十四个数也不足以恢复五十四个系数。若两侧都能连续调节方向，九对有理单位向量已经达到满秩。[共同度量构造、两套最少发射菜单与秩的复算](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7358840182)

## 两个参考臂如何分别标定尺度与效率？ {#ou-reference-click-scale-efficiency}

**效率未知时的参考点击（手工推导，ARGUED）。** 采用临界线定理 [@thm-ou-ch03-imported-rh]。固定截至 $T$ 的已知正零点高度目录，至少含两个不同高度，按解析重数计入，并以 $C_T=\sum_{0<\gamma\le T}\gamma^{-2}$ 归一化逆平方权重。设 $A>0$ 为待标定的共同尺度。已登记的倍率为 $\sqrt{18}$，相应的未知有效尺度为 $u=\sqrt{18}A$，令 $r_u(\gamma)=\gamma^2/(\gamma^2+u^2)$、$m_j=\mathbb E[r_u^j]$。第一矩即参考预解式 $C_T^{-1}\sum_{0<\gamma\le T}(\gamma^2+u^2)^{-1}$。对于全谱，由配对对数导数得到 $m_1=\xi'(1/2+u)/(2u\xi(1/2+u)C_\infty)$，其中 $C_\infty=\xi''(1/2)/(2\xi(1/2))$。第二矩为 $m_1+(u/2)m_1'(u)$。[共享算术钟](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock)

每对实验臂共抽取一次高度。给定高度，两次理想点击独立发生，概率均为 $r_u(\gamma)$。每次点击以未知共同效率 $0<\eta\le1$ 保留，两个保留事件彼此独立，并且独立于高度与两次理想点击。记录保留的点击数 $K$，包括零次点击。于是 $a=\mathbb E[K]/2=\eta m_1$、$b=\Pr(K=2)=\eta^2m_2$。比值 $R=b/a^2$ 消去效率。对核函数求导得到

$$
\frac{d\log R}{d\log u}=4\left(\frac{m_3}{m_2}-\frac{m_2}{m_1}\right)>0.
$$

由柯西–施瓦茨不等式，不同的正高度给出严格不等式 $m_2^2<m_1m_3$。故精确总体读数先确定 $u$，再以 $\eta=a/m_1$ 确定效率。高度接近时，反演可能对误差敏感。

取合成高度 $1,2$，对应逆平方权重 $4/5,1/5$。取 $u^2=1$、$\eta=1/2$，完整点击计数分布为 $(261/500,99/250,41/500)$，且 $R=205/196$。取 $u^2=2$ 时，独立保留模型在任一正效率下均有 $R=10/9$。现允许保留事件相关，记共同边缘保留概率为 $\eta$、联合保留概率为 $\kappa$。在 $u^2=2$ 时取 $\eta=7/10$、$\kappa=369/800$，完整的三格计数分布又为 $(261/500,99/250,41/500)$。这种尺度歧义也适用于实际正零点权重：从 $\eta=1/2$ 的独立保留出发，将 $u^2$ 提高 $25\%$，适当选取相关损失即可使三格计数概率全部保持原值。绝对尺度标定还需要已知增益，因为若将核函数中的 $\gamma^2$ 换为带未知 $g>0$ 的 $g\gamma^2$，则只能确定 $A/\sqrt g$。[推导、素数幂平滑与精确计数复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295938557)

## 均值重合时还能辨路吗？ {#ou-waist-cubic-slip-reading-details}

`MODEL` 取附录 A 的两条球腰路线，用静态乘积时空中的时钟、瞬时折转和较短路线上的等待，使两路的端点、到达事件和总固有时相同。沿两路平行输运同一初始指针 $e_1$。以末端指针的角平分线为第一轴安装公共定向标架，两指针方向为 $-J/2$ 和 $J/2$，两项带标号的平方投影逐项相同。[球腰路线与时钟标定](appendix-a-arc-body-transport.md#ou-waist-one-two-right-joins)

在经典 RH [@thm-ou-ch03-imported-rh] 的临界线上，取前两个不同的正零点纵标 $\gamma_a<\gamma_b$ 及其反号。两对总质量为 $1/4$ 和 $3/4$，各对在正负号间平分。以概率 $1/3$ 令 $\Gamma'=\Gamma$，否则独立重抽。令 $W(t)=\sin(\pi t/\gamma_b)$、$S=W(\Gamma)W(\Gamma')/(4\mathbb E[W(\Gamma)^2])$。第二对恰在正弦节点上，故 $S$ 在 $-1,0,1$ 上的概率为 $1/48,7/8,5/48$。每次试验以概率 $7/8$ 独立抽三槽，以概率 $1/8$ 复制第一槽到第二槽、另抽第三槽。[前两个正零点的标定](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

在槽 $j$ 制备 $H_{n,j}=S_j e^{in(\psi+\sigma\ell S_j+\delta_j)}$，其中 $\ell=8\arctan(1/64)$，一次转弯取 $\sigma=-1$，两次转弯取 $\sigma=1$。两阶谐波 $n=1,2$ 共用相位零点 $\psi$ 和该槽滑移 $\delta_j$。取 $Y_j=\operatorname{Im}(H_{1,i}H_{1,k}\overline{H_{2,j}})$，其中 $i,k$ 是其余两槽。读出 $Z=P(Y+e)$，$P$ 减去三槽的平均值。两路共用一个与三槽制备独立的误差律，该律在 $(\delta,e)\mapsto(-\delta,-e)$ 下不变，且 $|\delta_j|\le\eta$、$|e_j|\le\epsilon$。相位滑移与电子误差可以相关。

`ARGUED` 三个谐波的阶数满足 $1+1-2=0$，所以 $\psi$ 消去。两路的带符号平均读数能重合的最小滑移半宽 $\eta_*$ 落在 $(0.4727348667,0.4727348668)$ 弧度。此时若均值重合，滑移只能取 $\pm(\eta_*,\eta_*,-\eta_*)$，各占一半。

取 $x=(Z_1+Z_2)/2-Z_3$、$y=(Z_1-Z_2)/2$。用两次转弯的数据作标定，取正滑移下无电子误差的 $(x,y)$ 律，减去负滑移下无电子误差的 $(x,y)$ 律的中心反射，再除以 $185/147456$，得到有符号测度 $\kappa$。令 $u=\int x^2\,d\kappa$、$v=\int y^2\,d\kappa$。平移坐标时，三次式 $vx^3-3uxy^2$ 的增量对 $\kappa$ 的积分为零。两路的三次式总体均值因此仍有固定的非零差，与每种滑移下的电子误差律无关。在此滑移半宽下，若 $\epsilon=0.30$ 且两路均值重合，带符号报告的总变差距离严格大于 $1.459\times10^{-6}$。若改记 $\{Z,-Z\}$，任意允许的误差预算下两路的分布相同。[临界滑移与三次读数的推导和复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7328232600)

## 三条素数通道能否认出相反的标签循环？ {#ou-three-prime-cycle-calibration}

`MODEL` 在腰面算例中取前三个正零点纵坐标 $\gamma_i$。由临界线结论 [@thm-ou-ch03-imported-rh]，素数 $p$、增益 $g$ 对应的单位钟相位为 $e^{\mathrm{i}g\gamma_i\log p}$。两段都以单转为参照，仅在素数 $2$ 遇到 $\gamma_2$ 时走双转路线。该路线在有向角平面内给指针角加上 $(47959+9240\mathrm{i})/48841$ 的辐角。[等长腰面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [纵坐标区间](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-finite-mark-couplings)

在每个素数通道上，对两条正交角向直线作两组喉道读数。每组保留设置标签，组内两数无序。在两倍角 $2\phi$ 中，两组分析轴的相对偏移固定为 $\beta$，其中 $e^{\mathrm{i}\beta}=(-7-24\mathrm{i})/25$，故 $\sin(2\beta)=336/625$。由两组的和恢复指针角 $\phi$ 的 $e^{4\mathrm{i}\phi}$。拼接时配准标架并传递完整指针。每段取两个素数相位的比值，消去该段共用的装架方位，再将同次试验的两段比值相乘。令 $(1,2),(2,3),(3,1)$ 等概率出现，与反向循环比较。两种制备的各段边际均匀，等增益时的拼接相位分布也相同。`CERT` 两段增益取 $1,5/4$ 后，从 $\{2,3,7\}$ 任取一对，九个有序状态间的弦距均大于 $0.15$。在 $2,3$ 上，若全部改走单转，最小弦距约降至 $0.000350225$。两段共同缺失一个已知通道时，其余两个仍可用。每项原始读数的绝对误差及第二段增益漂移均至多为 $10^{-4}$ 时，仍可用固定标称表按最近相位解码。[喉道反演与分辨证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7363871630)

## 失去读数原点的四通道算例 {#ou-waist-four-origin-free-chords}

`MODEL / ARGUED` 取同端点、等长且以相同恒速行进的一转与两转腰面路径。沿两根终点输运指针的内角平分线选取记忆窗口，两路所得投影份额相同。四个通道同时读取，每个通道可各自从经典黎曼 $\zeta$ 的前两个正零点纵标中选取 $H_j$，再取 $u_j=\lambda_jH_j$，其中 $1/24\leq\lambda_j\leq1/22$。令 $S=(S_1,\ldots,S_4)\in\{-1,1\}^4$，各符号向量的概率为 $(1+\eta\prod_j S_j)/16$，其中 $0\leq\eta\leq1$。两转路径用 $T=S$，一转路径只翻转第一个符号来得到 $T$。仪器读出 $Y_j=\beta+e^{i\psi}q(u_j)e^{iT_j u_j}+e_j$，其中 $\beta$ 是共用复偏移，$\psi$ 是共用相位，$|e_j|\leq\epsilon$，而 $q(u)=M(1/2+iu)/M(1/2)$，$M$ 由 Mellin 重构给出。若纵标、增益、偏移、相位和误差的联合律在两路相同且独立于 $S$，则任意真子集上的符号服从同一均匀律，相应的读数也同分布。[腰面路径](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [前两个纵标的证书](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [Mellin 重构](lean:D5/S3/Analytic/CompletedZetaMellinReconstruction.completed_zeta_mellin_reconstruction)

只保留四点间的六条弦长，共用偏移和相位便消去。取 $\epsilon=0.18$，同号弦长小于 $0.73$，异号弦长大于 $0.73$。若有 $k$ 个负号，超过阈值的弦恰有 $k(4-k)$ 条。这个数为奇数当且仅当符号乘积为负，因此两转与一转路径报告奇数的概率分别是 $(1-\eta)/2$ 与 $(1+\eta)/2$。

取 $a=\gamma_1/24$、$b=\gamma_2/22$，其中 $\gamma_1<\gamma_2$ 为首两枚正纵标，并记 $v(u)=q(u)e^{iu}$。全取正号、令四个 $u_j$ 为 $(a,b,b,b)$，可达到最长理想同号弦 $D=|v(b)-v(a)|$。取符号 $(-,+,+,+)$ 且四个 $u_j$ 均为 $a$，可达到最短理想异号弦 $d=2q(a)\sin a$。每条弦长最多变化 $2\epsilon$，故在 $\epsilon<(d-D)/4$ 时，同号弦与异号弦仍可用一个阈值分开。若两次测量可分别标定，令第一组的单点与重合三点沿弦分开，第二组沿弦靠拢。每点移动 $(d-D)/4\approx0.186174$ 时，三条非零弦在两组中都长 $(d+D)/2$，两种相反符号奇偶性的配置首次给出同一份弦长报告。[弦长界、临界构造与区间核算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331348465)

## 参考点漂移下的折叠时钟 {#ou-folded-clock-drifting-references}

`MODEL / ARGUED / CERT` 对[腰球面上的等长路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)，假设理想测地接合、静态乘积度量、相同的恒定亚光速及共同初始指针的平行输运。以两条不同终端指针的角平分线注册切平面，两路指针的平方分量相同。另设带符号探测器，将相反的横向分量标定为制备 $Re^{\pm ia}$。由引入的临界线定理 [@thm-ou-ch03-imported-rh]，非平凡零点为 $1/2+i\gamma$。取 [@ex-ou-first-two-ordinates-prime-certificate] 中的首两枚正纵标，设 $a=\gamma_1/24$、$b=\gamma_2/22$。用对称 theta 尾部积分 $M(z)=\int_1^\infty\sum_{n\ge1}e^{-\pi n^2t}(t^{z/2}+t^{(1-z)/2})\,dt/t$，记 $Q(t)=M(1/2+it)/M(1/2)$、$R=Q(a)$、$u=R\cos(2a)$、$v=R\sin(2a)$、$k=Q(b)\sin b$。$M$ 的反射对称性由 [Mellin 重构](lean:D5/S3/Analytic/CompletedZetaMellinReconstruction.completed_zeta_mellin_reconstruction) 给出。

先固定参考点，再等概率抽取两路共用的振子相位 $\pm a$，将两种制备乘以同一个单位复相位因子。第一种制备位于 $(R,0)$ 或 $(u,v)$，第二种位于 $(R,0)$ 或 $(u,-v)$，两路在相反的时钟符号处达到实轴点。三个同时读取的参考通道为 $A=(r,s)$、$B=(j,k+h)$、$C=(l,-k+w)$，每个漂移坐标的绝对值至多为 $\eta=1/20$。每份报告将四点的全部六条平方弦长排序。两路各自的精确报告律相同，当且仅当 $s=0$、$h+w=0$ 且 $j=l$。共同的参考点间弦长在排序表的 $\ell^1$ 距离中相消。

保留共用时钟符号，求两种相位下表距的平均值，并允许每份报告独立地在非负排序表内移动，$\ell^1$ 误差半径为 $\epsilon$。此标定下最坏情形的平均距离为 $2(E-\epsilon)_+$。保持镜像的漂移给出 $E=2v(k-\eta)-(R-u)\eta$，任意共同漂移给出 $E=2v(k-\eta)-(3R-u)\eta$。由纵标区间和 $1-4t^2/121\le Q(t)\le1$，分别得 $1.32<E<1.40$ 和 $1.22<E<1.302$。达到锐阈值时两种相位下的配对报告均可取中点重合。非镜像漂移可能使单个相位更早失去分辨力。

有理算例取 $(R,u,v,k)=(1,5/13,12/13,4/5)$，$A=0$、$B=(1/20,k)$、$C=(-1/20,-k)$。参考点的质心为零，三张表的弦长平方和均为 $407/50$，但以排序表的 $\ell^1$ 距离为代价，两路各自的精确报告律之间的 Wasserstein-1 距离为 $1/13$。估计报告律需要独立试验。探测器、振子和 Mellin 传递均为该几何实验的额外仪器假设。[推导与有理数精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7336413437)

## 无序四倍角的十八次镜像判别 {#ou-waist-unordered-weil-mirror}

`MODEL` 取半径 $(\sqrt2-1)/2$ 的全测地圆腰球。两条路线有共同起终点，一转路的两段圆心角都是 $3b$，两转路依次走 $b,4b,b$，其中 $b=\pi/8$。在超静态直积度规中，两路等长、以同一恒定亚光速行进，接头瞬时转直角。每次在共同固有时比例 $x$ 处沿最短大圆弧闭回起点，在同一有向初始标架内作比较。取一转路与两转路闭路的有向面积同号的分支。若单位球面上的两面积为 $E_1(x),E_2(x)$，相对四倍角为 $a(x)=4(E_2(x)-E_1(x))$，镜像使其反号。[路线与逐时闭合](appendix-a-waist-equal-time-designs.md#ou-waist-mounting-time-tolerance)

`ARGUED / CERT` 沿用 [@thm-ou-ch03-imported-rh] 和[加权谱制备](appendix-g-waist-spin-calibration.md#ou-waist-affine-preparation-moments)。在全部正纵标 $\gamma$ 上，以解析重数乘 $(1-x)^{19}$ 作归一权重，$x=\gamma^2/(1251.085994+\gamma^2)$。五个节点取前四个正纵标及任一个不低于第 $128$ 个的正纵标。以各 Lagrange 基多项式的谱平均为权重 $w_j$，便匹配零至四阶矩。假定目录所列前 $94$ 个正纵标都是单零点并穷尽 $225$ 以下的正纵标，这 $94$ 项和第 $128$ 项各自的目录误差至多为 $3\times10^{-9}$。用[完整一阶 Li 和](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_pairWeight_hasSum)及其[上界](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.firstLiMass_lt_one)包住遗漏质量，利用权重关于第五节点单调，在第 $128$ 节点与极限 $x=1$ 处夹住全部可选第五节点的权重。区间计算给出 $w_j>0$、$w_2>w_5$ 及 $17q<1<18(q-w_5)<18q<2$，其中 $q=1-w_1\approx0.05784$。[I.3 的 Weil 正求积](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-weil-model-nodes)

每路每次用两档标定喉口读取输运线及其正交伴线。保留手性、路线与设置标签，每档内允许伴线互换。若输运方位为 $\theta$，首档的两个超额读数为 $15|\sin(2\theta)|/(34\pm16\cos(2\theta))$。第二档把 $2\theta$ 加上 $\beta$，其中 $(\cos\beta,\sin\beta)=(-7/25,-24/25)$。分别取两档的较小值，就得到折叠角 $u=4\theta$ 与 $u+2\beta$ 的读数。因 $\sin(2\beta)=336/625$，两折叠余弦共同确定 $u\bmod 2\pi$。两路相减得到相对相位，整批只保留相对相位的多重集，允许一个共同原点。[四项原始喉口读数](https://github.com/the-omega-institute/trureturing-books/blob/0a7e290f8e62443086eb84f811fb271e95591612/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#ex-ch30-four-labelled-throat-readings)

`ARGUED` 两个相位 $a,b$ 的反射可由交换两角再共转实现。若各槽边际为 $w_j$，$n$ 槽中非首节点数的期望为 $nq$。所以 $n\le17$ 时，全取首节点的事件在两镜像中都以正概率发生，且容许误差下可以共报。十八槽时，设 $m=18w_5$，以概率 $m$ 放一对节点 $2,5$。另以总概率 $2-18q$ 放一个非首节点，以总概率 $18q-1-m$ 放两个相同的非首节点。这两类都按 $18w_2-m,18w_3,18w_4$ 的比例选节点 $2,3,4$。填入首节点补足十八槽，再均匀打乱。每个节点的期望计数为 $18w_j$，故各槽仍有同一边际，而且每批至少出现一个非首节点。

`CERT` 单项喉口误差至多 $0.001$，批内相对安装的四倍角偏移两两相差至多 $0.01$ 弧度。两档折叠反演给出的相对相位差误差上界为 $653/7500$ 弧度，容许误差可依赖整批。若两个镜像能共报，必有一种配对使两批原相位对应项的和的极差不超过 $2(653/7500)<0.17414$ 弧度。将升序相位与降序相位配对能使此极差最小。在上述十八槽支撑上，用球面三角面积及第五节点所在末腿的单调性作区间比较，该最小极差大于 $0.17760$ 弧度。于是两镜像的容许报告支撑分离，在给定单槽边缘律下，十八是可以选取相关制备、对每一种允许误差都保证总体总变差为 $1$ 的最小批量。仪器须提供这种相关性。G.8.1 的[带高度标签的十八次反演](appendix-g-s-arc-common-native-readout.md#mirror-arc-octant-eighteen-zero-inversion)在每个带标签的高度记录一个实数迹，再由十八个迹反演四个弦读数。[五点权重、两档标定与分离证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7365138277)

## 等时路线的带噪读数 {#ou-route-noise-readouts}

两路同时抵达后，还可以读取输运指针的投影或沿途积累的路长。以下仪器分别限制加性噪声律的差异、量化路长、给排序分数配一只辅助钟，以及让两个点击共用随机阈值。对概率律 $P,Q$，总变差距离取 $\operatorname{TV}(P,Q)=\sup_E|P(E)-Q(E)|$。

### 闭噪声区间何时允许报告同律？ {#ou-route-closed-noise-overlap}

`MODEL / ARGUED` 沿用实际边界的两条校时路线 $\Gamma_1,\Gamma_2$ 和各端登记的 $e_1$。在 $f(u_0)/f(0)=181/199$ 的截面，输运转角满足 $\sin J=6840/32761$、$\cos J=32039/32761$。在正则带 $f>f(0)/\sqrt2$、方位跨度小于 $\pi$ 时，联络和两钟标定仍适用。先做两次往返，每次逆行 $\Gamma_2$ 返回。前 $j$ 次去程沿 $\Gamma_1$，其余沿 $\Gamma_2$，其中 $j=0,1,2$。最后沿 $\Gamma_2$ 抵达。每一支都保留相同的端点和两钟读数 $(5T,5\tau)$。抹去圈数后，读取指针在参考线正交补上的平方投影，三档依次为 $0,a,b$，其中 $a=\sin^2J$、$b=\sin^2(2J)$，且 $3a<b<4a$。对照固定取 $j=0$。这里的角度来自实际联络。同一组有理旋转坐标也出现在固定记忆下实 Gram 秩与算术旋子轨道不可比的两个反例中。[实际边界与校时](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration) · [两个精确反例](appendix-g-waist-spin-calibration.md#ou-waist-real-gram-rotor-orbits)

设非零读数的总概率为 $p>0$，给定非零时短步 $a$ 的概率为 $r\in(0,1)$。实验与对照各自加入独立于圈数和选圈所用纵标的噪声，直接报告实数和。两份噪声律都支撑在 $[-\epsilon,\epsilon]$，彼此的总变差预算为 $\kappa$。把噪声轴平移到 $[0,D]$，其中 $D=2\epsilon$。写 $K=r\delta_a+(1-r)\delta_b$，实验读数律为 $[(1-p)\delta_0+pK]*\nu$，对照直接报告其噪声律。$D<b$ 时，实验的长步质量 $p(1-r)$ 已落在对照支撑之外。$D\ge b$ 时，共报迫使 $\nu$ 支撑在 $[0,W]$，其中 $W=D-b$。最小共报预算为

$$
\frac{p}{V(W)},\qquad
V(W)=\sum_{\substack{i,j\ge0\\ia+jb\le W}}
\binom{i+j}{i}r^i(1-r)^j.
$$

$V(W)$ 是从零出发、步长律为 $K$ 的随机游走首次越过 $W$ 之前的期望访问次数，包含起点和恰好落在 $W$ 的访问。令 $V_W(x)$ 为从 $x$ 出发的相同期望，并在上界以外置零。在 $[0,W]$ 上，$V_W$ 减去其一步后的期望恒为 $1$。用 $V_W/V(W)\in[0,1]$ 检验噪声律与报告律，便得预算下界 $p/V(W)$。将从零出发的占据测度归一化作为 $\nu$，并把卷积报告直接作为对照噪声，即可取等。

即使预算不足以共报，最小报告距离也能在有限支撑 $\{ia+jb\le D:i,j\ge0\}$ 上取得，其中 $i,j$ 为整数。对固定 $\nu$，记 $d$ 为 $\nu$ 相对入流 $(\nu*K)|_{[0,D]}$ 的正部质量，$e$ 为 $\nu*K$ 的区间外质量。最优对照给出距离 $\max(pe,pd-\kappa)$，由区间外质量和三角不等式下界，并用至多 $\kappa$ 的质量搬移取等。把 $\nu$ 分解为从正部出发、按共同质量接受一步入流的有限占据测度。将每条路径平移到从零开始，会把正部集中在零而保留其质量 $d$，越界质量只能减少。于是两份噪声均可在上述有限集上选取，无需假定 $b/a$ 有理。[有限支撑归约与闭端点推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330851420)

三档等概率时，$p=2/3$、$r=1/2$。在 $b+3a\le D<2b$，随机游走从零只能访问 $0,a,2a,3a$，总访问权为 $15/8$，预算为 $16/45$。在 $D=2b$ 时，闭区间恰好允许第二次长步的报告落在 $2b$。此时占据权在 $0,a,2a,3a,b$ 上归一化为 $(8,4,2,1,4)/19$，预算降为 $16/57$，共同报告恰有 $4/57$ 的质量落在 $2b$。

`NUM` 可用实际正零点制备三档。取 $H=2^{64}$、$L=2^{42}$，在 $(H,H+15L/8]$ 按重数用权 $1-|\gamma-H-L|/L$。令 $\theta=\gamma(\log 2+z/L)+\phi$，三档的目标权重为 $|1+e^{i(\theta-2\pi j/3)}+e^{2i(\theta-2\pi j/3)}|^2/9$。按纵标递增累计目标权，每次将整枚纵标的含重数权重拨给累计缺额最大的档，并列取最小 $j$。冻结的经典 RH 给出临界线，C.1 的带符号尖截断估计控制两个谐波，显式零点计数控制归一化和分档误差。当 $D=2b$、$\kappa=0.282$ 时，$|z-2\pi|\le3/2$ 内任意共同初相 $\phi$ 均可共报。在 $z=\phi=0$ 时报告距离大于 $0.00081$，而 $D<2b$ 时两种设置的距离均大于 $0.034$。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [带符号的陆道和](appendix-c.md#尖截断的陆道和) · [误差界与有理复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7330851420)

### 保留完整路长还是只保留中点位？ {#ou-waist-noisy-length-midpoint}

`MODEL / ARGUED` 另取腰球面上双钟一致的有理路线，使用较大的镜像夹角 $J=2\arctan(21/220)$，将一转、两转路线记为第一、第二路。每次出发前先绕一圈或两圈，每圈由第二路接第一路的反向组成。登记检测直线，使第一路绕两圈后抵达的指针落在直线上。读取直线及其正交补上较小的平方投影是否超过 $1/64$。若一圈制备的填充段引入转角 $\eta$，两档的终端偏角分别为 $(-J+\eta,\eta)$ 和 $(0,J)$。在 $|\eta|\le1/64$ 时，较低份额至多为 $(1/64)^2$，较高份额大于 $(3/16-1/64)^2$。加入绝对值至多 $1/80$ 的份额误差后，两档仍分别报 $(1,0)$ 和 $(0,1)$。用往返弧填充路长，给定圈数时两路的实际总长相同，两档相差 $g>0$。在静态乘积时空中，可调速率与停留时间，使两档也共用坐标时间与固有时间。[有理路线与共用续程](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [制备与阈值界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333717828)

两路共用同一圈数律。设两圈概率为 $p_2$，则第二路减第一路的报一概率为 $\Delta=2p_2-1$。若两档的条件长度律为 $K_1,K_2$，则两路的总长度边际同为 $(1-p_2)K_1+p_2K_2$。保留投影位后，报一与报零两项的有符号测度差分别为 $M=p_2K_2-(1-p_2)K_1$ 和 $-M$。令 $\nu=(K_1+K_2)/2$、$s=d(K_2-K_1)/d(K_2+K_1)$，联合距离等于 $|M|(\mathbb R)=\int|\Delta+s|\,d\nu$。

现在固定两档真实长度为 $\ell_1,\ell_2=\ell_1+g$，各自叠加独立均匀误差 $[-\sigma,\sigma]$，$\sigma>0$，记 $\kappa=\min(1,g/(2\sigma))$。两段噪声区间独有部分的总 $\nu$ 质量为 $\kappa$，那里 $|s|=1$，重叠区内 $s=0$。所以同时保留完整路长与投影位的总变差为 $\kappa+(1-\kappa)|\Delta|$。若把路长压成是否超过两种真长度中点的位，绕中点反射会交换两段等宽噪声区间，故短、长两档的报一概率分别为 $(1-\kappa)/2,(1+\kappa)/2$。此时$s$ 以相等的 $\nu$ 质量取 $\pm\kappa$，距离为 $\max(\kappa,|\Delta|)$。例如 $\kappa=1/4096$、$|\Delta|=1/8192$ 时，两项距离分别为 $12287/33554432$ 和 $1/4096$。反射对称有实质作用。若在两点上取 $K_1=(16/25,9/25)$、$K_2=(24/25,1/25)$，联合距离在 $\Delta=0$ 时为 $8/25$，在 $\Delta=-1/5$ 时降到 $1/5$。[联合律推导与精确算例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333717828)

`NUM` 一个严格穿过平衡的例子来自窗口 $(H,H+L]$，$H=2^{96}$、$L=2^{84}$。将实际正纵标按重数等权抽取，给定 $\gamma$ 时以 $1/2+\sin(\gamma\log 2+z(\gamma-H)/L)/8$ 的概率绕两圈。经典 RH、带符号的陆道估计与显式零点计数给出 $\Delta(z_*)=0$、$|z_*|<3.5\times10^{-14}$，且 $|z|\le1$ 时 $0.00054<-\Delta'(z)<0.00103$。证明先对有限正弦和求导，再用分部求和估计带权和。故在 $|z|\le1$ 且 $0<\kappa<1$ 时，完整读数在 $z_*$ 有唯一极小值，中点位在 $|\Delta|\le\kappa$ 时恒取最小值。取 $\kappa=1/4096$，这一校准带内平台的两个端点到 $z_*$ 的距离均在 $(0.237,0.453)$ 内。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [带符号的陆道和](appendix-c.md#尖截断的陆道和) · [斜率与平台的区间界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333717828)

### 辅助钟为何使最小总变差在共报处跃变？ {#ou-waist-auxiliary-clock-tv-jump}

`MODEL / ARGUED` 取同端点的短腰面路线，保留理想折角，在静态乘积时空中以同一恒定亚光速行进。沿两路平行输运同一单位指针，子午分量取 $4/5$，腰面切向分量长 $3/5$，两路在会合点的平方份额同为 $(16/25,9/25)$。沿一转路末端的角向分量定第一轴，在腰面切平面的第二轴上读有向坐标。相对输运角非零且短于 $\pi$，因此两个读数不同。用同一个仿射标定将它们映为 $r=1/[k(k+2)]$ 和 $s=(1+k)r$，其中 $k=\gamma_2/\gamma_1$，$\gamma_1,\gamma_2$ 是首两枚正零点的纵标。[腰面输运及逐腿钟](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [两枚纵标的素数幂证书](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

每次抽取 $X$，以 $160/253$ 的概率取 $[-1,1]$ 上的均匀值，并在两端各放质量 $m=93/506$。令 $h=10^{-4}$，把 $hX$ 加到路线中心得到 $u$。在延迟 $2\pi u/\gamma_1$ 处，两枚零点给出频率 $1,k$ 的单位相位，其乘积给出频率 $1+k$。将三个分数 $(1+\cos(2\pi f u))/2$ 按升序排列为 $T(u)$。辅助钟同时报告 $C=X+W$，两路的 $W$ 均独立于 $X$，且均匀分布在 $[-3/8,3/8]$ 上。保留三元组与钟值的联合总体律。钟值没有额外误差，两路可各自根据 $(X,C)$ 对三个分数施加随机误差，每项至多 $\varepsilon$。

由 $ks=1-kr$、$(1+k)s=1+r$ 及余弦的对称性，$T(r)=T(s)$。两窗口按分数从低到高的频率顺序分别为 $(1+k,k,1)$ 和 $(1,k,1+k)$，中间分数满足 $T_2(s+hx)=T_2(r-hx)$。令 $t=2\varepsilon/h$、$t_0=[T_2(r-h)-T_2(r+h)]/h$。两个潜在偏移能共报，当且仅当钟值相同且干净三元组的逐项差不超过 $2\varepsilon$，此时可报告两组分数的中点。对任意两份报告取共同质量，并按报告对潜在偏移条件化，就得到满足该条件的匹配。反过来，每个匹配都能产生相同质量的共报。因此最小总变差等于一减去最多可匹配的质量。在等偏移配对中，归一化最大差为 $t_0$，在端点的中间分数上取到。故 $t\ge t_0$ 时距离为零。

当 $t<t_0$ 时，同钟值下的两个 $X=1$ 原子无法互配。在上端钟带 $5/8\le C\le11/8$ 中，潜在偏移的联合测度为端点质量 $m$ 与 $[C-3/8,1]$ 上密度 $q=80/253$ 的连续部分，二者均乘 $4/3$ 再按钟值积分。设区间长度为 $\ell$，未匹配的原子至少有 $(m-q\ell)_+$。下端钟带给出对称的缺口。两个缺口合计为

$$
\frac83\int_0^{3/4}(m-q\ell)_+\,d\ell=\frac{2883}{20240}.
$$

这个下界也是临界左极限。`NUM` 中间分数在第一窗口严格递减且凸。在 $t$ 从下方趋近 $t_0$ 时，取 $\delta>0$ 使 $[T_2(r-h)-T_2(r+h(1-\delta))]/h=t$。正端目标原子只能配给 $X\le1-\delta$ 的偏移。若在两路都裁去 $|X|>1-\delta$ 的连续部分，端点原子可与剩余同号偏移在同一钟值下双向交换。凸性和其余两项的区间界保证交换符合误差预算。其余连续质量按等偏移匹配。将缺口积分中的 $\ell$ 换成 $(\ell-\delta)_+$ 得到下界，构造至多比它多损失 $2q\delta$。令 $\delta\downarrow0$ 即得左极限。证书将 $t_0$ 围在 $(9.0966,9.0967)$ 内。当 $\varepsilon=0.00045$ 时，即 $t=9$，$\delta\in(0.02124,0.02126)$，可达距离的下确界在 $(0.1528,0.1664)$ 内。[匹配推导与区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7336019865)

### 擦去门名后，共用阈值还能读出什么？ {#ou-waist-shared-threshold-catalogue}

`MODEL / ARGUED` 沿用素数 $p\ge5$ 标定的等时路线及末指针 $u,v$，令 $e=|\sin E_p|$。每对试验共用一个从 64 个原生双侧门中等权抽到的门，以及一个独立均匀阈值 $U\in[0,1]$。擦去门名，保留两个点击位。每端在 $U\le F_r$ 时点击，其中 $F_r(u)=(r\cdot u)^2$，八个等频行 $r$ 为零向量、三条坐标轴和 $(1,\pm1,\pm1)/2$。单路点击率都为 $1/4$。在每行，阈值落在两读数之间才有分歧，故分歧率 $D=\sum_r\ell_r/8$，其中 $\ell_r=|F_r(u)-F_r(v)|$。[素数路线与八行峰值界](appendix-a-actual-normal-frame-dynamics.md#thm-ou-eight-waist-readout-peak)

在所有共同安装上，$D$ 的最小、最大值分别是 $\sqrt2e/8$ 和 $3e/8$。令 $M=(uu^{\mathsf T}-vv^{\mathsf T})/e$，其特征值为 $1,0,-1$。八行绝对值之和除以 $e$，等于 $M$ 的对角元绝对值之和加上 $\max(2\|b\|_\infty,\|b\|_1)$，其中 $b$ 列出三个独立非对角元。结合 $\|M\|_F^2=2$ 得到下界，由 $M_{12}=M_{13}=1/\sqrt2$、其余独立元为零的矩阵达到。上界由七个非零行的 $128$ 种符号组合给出。每个带符号行投影之和的谱宽至多为 $3$，有限有理证书仅需检查 $14$ 种中心化特征多项式。取 $M=hh^{\mathsf T}-e_3e_3^{\mathsf T}$、$h=(1,1,0)/\sqrt2$ 即达上界。相同末指针永远不会分歧，且它与不同末指针的单对四格表的总变差恰为 $D$。独立重复 $n$ 对后距离至多为 $nD$，而等待首次分歧的漏检率为 $(1-D)^n$。由于 $e\sim4/p^2$，对任一固定的小于 $1/2$ 的正错误概率，所需独立试验对数为 $\Theta(p^2)$。[共阈值锐界与有理证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7321128389)

固定零相位，再将第二个阈值改为 $(U\pm\gamma_j\log 2/(2\pi))\bmod 1$。从前 $N$ 个实际正 $\zeta$ 零点纵标中按重数等权取 $j$，独立取公平符号，二者均独立于门及 $U$。令 $d_j$ 为 $\gamma_j\log 2/(2\pi)$ 到最近整数的距离。在交叉设置 $(u,v)$ 的分歧率中减去两种同路设置 $(u,u),(v,v)$ 分歧率的平均。当 $e<1/2$ 时，校准差是

$$
C_N=\frac1{8N}\sum_{r,j}(\ell_r-d_j)_+.
$$

平均正负平移后，校准差在每行就是两个点击区间的指标函数之差与其平移的内积。两点击区间起点相同，指标差的支撑是一段长度 $\ell_r$ 的区间，故此内积就是该区间与其平移的重叠。由 $\ell_r\le e<1/2$、$d_j\le1/2$，重叠长为 $(\ell_r-d_j)_+$。八行峰值界和其中的二阶块给出共同安装下 $\max_r\ell_r$ 的最小值 $e/\sqrt5$。最大值 $e$ 由对角矩阵 $M=\operatorname{diag}(1,-1,0)$ 达到。于是所有安装的 $C_N$ 都为正当且仅当 $\min_j d_j<e/\sqrt5$，至少一种安装为正当且仅当 $\min_j d_j<e$。严格不等号来自重叠长度在接触处为零。[校准推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7321348743)

`NUM` 对前 $256$ 个纵标，112 位 Arb 区间计算将最小距离围在 $0.003882146685294\pm4.64\times10^{-16}$ 内，取到处是第 $172$ 个。$e_p$ 随 $p$ 严格递减。从 $5$ 到 $19$ 的素数在每种安装下都有正校准差，$23,29,31$ 依赖安装，自 $37$ 起所有安装的校准差为零。这里的可见性判据针对校准后的分歧率。[有限目录的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7321348743)

## 用定向极投影区分八条同钟路线 {#ou-waist-signed-latitude-readout}

`MODEL / ARGUED` 固定有序端点 $A,E$（$-1<A\cdot E<1$）、总角长 $L$ 和从 $E$ 沿劣大圆弧回到 $A$ 的闭路输运角 $\phi\in(-\pi,\pi)$，以绕 $A$ 的右手方向为正。考虑三条开路腿 $(a,b,c)\in(0,\pi/2)^3$ 及两个带符号直角 $\epsilon,\eta\in\{-1,1\}$。这是[腰面四支反演](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)的有向读数。令 $B=b/2$、$U=(L-b)/2$、$d=-\epsilon\eta$、$D=(a+dc)/2$、$J=(a-dc)/2$。在起点径向为 $i$、首腿切向为 $j$ 的标架中，记 $Z(x)=\cos(x/2)+k\sin(x/2)$。开路输运的正标量提升是 $Z(a)(\cos B-\epsilon j\sin B)Z(dc)$。去掉直接劣弧的旋转，可从端点和闭路角读出其标量分量 $w$ 和径向分量 $s$：

$$
\begin{aligned}
w&=\cos B\cos D=\sqrt{(1+A\cdot E)/2}\,\cos(\phi/2),\\
s&=\epsilon\sin B\sin J=\sqrt{(1+A\cdot E)/2}\,\sin(\phi/2).
\end{aligned}
$$

设 $\kappa=\cos(L/2)$。异向转弯时 $D=U$，故 $\cos(b-L/2)=2w-\kappa$，外腿是 $U\pm J$，其中 $\sin J=s/(\epsilon\sin B)$。同向转弯时 $J=U$，故 $\cos(b-L/2)=\kappa+2|s|$，两转均取 $\operatorname{sgn}s$，外腿是 $U\pm D$，其中 $\cos D=w/\cos B$。只保留正锐角解并按有序路线计数。给定一个合格解，绕 $A$ 的旋转把原始终点唯一配准到 $E$。

在同一个正则纬面 $u$ 重走角向顶点。采用度量 $du^2+f(u)^2g_{S^2}$，其中 $f(u)=(\sqrt2\cos(\sqrt2u)-1)/2$、$|u|<\pi/(4\sqrt2)$。令 $\lambda=-f'(u)$，从有向单位子午向量出发，把该方向在每点与角向径矢作等距识别。沿一段角长 $\ell$ 的大圆方向，单位子午向量 $m$、角向切向 $T$ 满足 $\nabla m=f'T$、$\nabla T=-f'm$（按角弧长求导），大圆极平行。平行向量在移动标架中转过 $\lambda\ell$，标架转过 $\ell$，故识别后的开路输运 $P_\lambda$ 逐腿绕其大圆极转过 $(1+\lambda)\ell$。在拐点连续携带向量。令 $K=(A\times E)/\lVert A\times E\rVert$，读末端的子午投影 $R=E\cdot P_\lambda A$，另沿腰面开路输运后的定向极读取 $S=(P_0K)\cdot P_\lambda A$。同一组有向闭路数据给出同一根探测轴 $P_0K$。

把每腿的额外旋转拉回起点，可将 $P_0^{-1}P_\lambda$ 提升为 $Z(dc\lambda)[\cos(\lambda B)-\epsilon j\sin(\lambda B)]Z(a\lambda)$。若标量与径向分量为 $v_0,v_i$，则 $R=2(v_0^2+v_i^2)-1$，其中 $v_0=\cos(\lambda B)\cos(\lambda D)$、$v_i=-\epsilon\sin(\lambda B)\sin(\lambda J)$。因此固定中腿时，同向分支的外腿交换和异向分支的首转改号均不改变 $R$。

`NUM` 取 $L=120^\circ$、$A\cdot E=73/625$、$\phi=2\arctan(5/18)$，即 $(w,s)=(18/25,1/5)$。两种转法的中腿余弦方程右端分别为 $47/50,9/10$。四根约为 $34.158067^\circ,40.051556^\circ,79.948444^\circ,85.841933^\circ$，每根有两条合格的有序路线。取 $\lambda=1/2$，区间计算给出四种中腿的子午投影最小间隔大于 $0.000114$，八条路线的定向投影最小间隔大于 $0.001166$。在目录、纬面与探测轴都精确时，确定性标量误差严格小于相应最小间隔的一半即可唯一识别。达到一半时，最近两项可以报告同一个中点。

`ARGUED / NUM` 取相同 $L$ 而令 $A\cdot E=23/625$、$\phi=0$。正腿只允许异向转弯且 $a=c=U$，两根 $b,L-b$ 交换 $B,U$。此时 $R=2\cos^2(\lambda B)\cos^2(\lambda U)-1$，故四路在每个正则纬面的子午投影都相同。在 $\lambda=1/2$，四路定向投影分别落在下列四个区间中，每组对应一条路线。

$$
(-4073814,-4073813),\quad (-2752307,-2752306),\quad
(2752306,2752307),\quad (4073813,4073814)
$$

区间端点以 $10^{-8}$ 为单位。这四路的腰面闭路输运均为零，带符号的纬面投影仍逐路有别。[有向反演、输运乘积与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7324894376)

在超静态模型 $-dt^2+g_B$ 中取光速为一，理想转弯瞬时完成且无停留。每个纬面内各路等长，按共同恒定亚光速 $0<v<1$ 行进，固有时均为 $f(u)L\sqrt{1-v^2}/v$，其中 $L$ 用弧度。用同一批由 [@thm-ou-ch03-imported-rh] 给出的临界线纵标编码这只钟时，$e^{i\gamma\tau}$ 在各路逐零点相等。

## 腰球面连续两次直角所需的最小素数幂分母 {#ou-prime-power-waist-turns}

`ARGUED` 固定奇素数 $p$ 和实际腰球面的登记直角坐标系。腰球面的诱导度量是半径 $(\sqrt2-1)/2$ 的圆球度量，反射保证它是体内的全测地子流形。各段取夹角严格在零与 $\pi/2$ 间的短弧。在坐标分母整除 $p^k$ 的方向壳中，能容纳连续两次直角转弯的最小 $k$ 恰为二。 [腰球面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

为证下界，令 $N=p^2$。将相邻三个方向写成 $A/p,B/p,C/p$，其中整数向量满足 $|A|^2=|B|^2=|C|^2=N$。置 $U=A\cdot B$、$V=B\cdot C$。在接点的两个切投影与 $A-UB/N$、$C-VB/N$ 成比例。直角条件为 $N(A\cdot C)=UV$。非零锐角段给出 $0<U,V<N$，于是 $U=pu$、$V=pv$，其中 $1\le u,v<p$。将两侧向量投影到 $B$ 的正交补后计算体积平方，得到
$$
\det[A,B,C]^2=p^2(p^2-u^2)(p^2-v^2).
$$
行列式的 $p$ 进赋值恰为一。若 $B$ 模 $p$ 非零，它在 $\mathbb F_p$ 上为各向同性，$A,C$ 的模 $p$ 残类也各向同性并且垂直 $B$。$B^\perp$ 中的各向同性向量只能是 $B$ 的倍数，否则会有二维全各向同性空间包含在自己的一维正交补中。从 $A,C$ 两列减去适当的 $B$ 倍数就会使两列都被 $p$ 整除，与行列式赋值矛盾。所以 $B$ 必为有符号的坐标轴乘 $p$。反之，在坐标轴接点，直角条件就是删除轴坐标后的两个整数坐标对垂直。同一壳若有连续两次直角，便有相邻的有符号坐标轴方向，其点积只能为 $-1,0,1$。非零锐角段排除这三种情形。分母整除 $p$ 的较小分母也已涵盖。

为在下一壳构造路线，按四平方定理写 $p=a^2+b^2+d^2+e^2$，安排 $(a,b)$ 与 $(d,e)$ 各有非零项。用 $(a+bi+dj+ek)/\sqrt p$ 共轭 $i$ 得到有理方向 $C$，第一坐标为 $(2(a^2+b^2)-p)/p$。选定整体符号，使 $c=C\cdot B\in(0,1)$，其中 $B=(1,0,0)$，且 $c$ 的分子模 $p$ 非零。取 $A$ 的第一坐标为 $c$，另两个坐标由 $C$ 的横向坐标转四分之一周得到。设
$$
D=cC+B\times C .
$$
$D$ 是单位方向，且 $B\cdot A=B\cdot C=C\cdot D=c$。横向四分之一转保证 $B$ 处是直角。在 $C$ 处两个切投影与 $B-cC$、$B\times C$ 成比例，也互相垂直。所以 $A\to B\to C\to D$ 有两个直角，三段夹角都是 $\arccos c$，同一恒速下三段物理时长相同。$D$ 的第一坐标为 $c^2$，约分后分母恰为 $p^2$。四个顶点统一清分母到 $p^2$ 后属于同一个算术壳。

例如 $p=5$ 时可取 $A=(3,-4,0)/5$、$B=(1,0,0)$、$C=(3,0,4)/5$、$D=(9,-20,12)/25$。清分母后各点积和直角条件都是精确整数等式。

### 与一次直角路线等长所受的分母限制 {#ou-prime-power-waist-clock-obstruction}

等角两次直角路线仅有一种相对转向可与实的一次直角路线等长且同端点。若一次直角路线也用有理顶点，共用的相邻余弦 $c$ 的约分分母必须有至少两个不同的奇素因子，且各自模 $8$ 同余于 $1$ 或 $3$。特别地，上述等角最小壳构造无法配对全有理的一次直角路线，一次直角接点可用任意分母。

写 $A=cB\pm(B\times C)$、$D=cC\pm(B\times C)$。端点余弦为 $H=c^3\pm(1-c^2)$。一次直角路线的两个锐角 $P,Q$ 必须满足 $P+Q=3\arccos c$ 和 $\cos P\cos Q=H$，故 $c>1/2$，且写 $K=4c^3-3c$ 时有 $H\le(1+K)/2$。正号情形被 $(1+K)/2-H=(c-1)(2c^2+4c+1)/2<0$ 排除。在负号情形，$H>0$ 推出 $c>3/4$。反之，$H=c^3+c^2-1>0$ 时可作实路线。由 $(1+K)/2-H=(1-c)(3-2c^2)/2>0$ 得严格上界。总角度至多 $\pi/2$ 时，固定总角的锐角腿余弦积下确界为 $K$，且 $H-K=(1-c)(3c-1)(c+1)>0$。总角度大于 $\pi/2$ 时，下确界为零。所得腿角的球面直角三角形可以放置到相同的两个端点。

若两个腿余弦都是有理数，它们的和与差给出两个有理平方：
$$
\begin{aligned}
(\cos P+\cos Q)^2&=[(1+c)(2c-1)]^2[1-2(1-c)^2],\\
(\cos P-\cos Q)^2&=[(1-c)(2c+1)]^2[3-2c^2].
\end{aligned}
$$
这里使用 $\cos(P-Q)=2H-K$。将 $c=u/D$ 约至最简，则 $m^2=D^2-2(D-u)^2$、$n^2=3D^2-2u^2$ 必须是整数平方。若 $D$ 为偶数，则 $m^2\equiv2\pmod 4$，不可能。若 $D$ 为奇数，$m,n$ 为正奇数。令 $r=(n+m)/2$、$s=(n-m)/2$，有 $rs=D(D-u)$。记 $x=1-c\in(0,1/4)$。因 $m/D=\sqrt{1-2x^2}\ge1-2x^2$、$n/D=\sqrt{1+4x-2x^2}>1+x$，可得 $D<r<2D$ 和 $0<s<D$。对 $D$ 的奇素因子 $p$，同余 $m^2\equiv-2u^2\pmod p$ 给出所述剩余类限制。$p$ 也不能同时整除 $r,s$，否则会整除 $m$。若 $D=p^k$，全部 $k$ 个因子 $p$ 必须落在 $r,s$ 中的一个，这与严格取值范围矛盾。

同样两个平方方程也限制合数分母。置 $h=D-u$，则 $r,s$ 互素。若有共同奇素因子，它会同时整除 $m,n$，从而整除 $Dh$。但由 $\gcd(D,h)=1$，$m^2=D^2-2h^2$ 模该素数非零。又因 $r+s=n$ 为奇数，两者不可能都为偶数。由 $m<D$、$n<D+2h$ 得 $0<r-D<h$，从 $rs=Dh$ 得 $0<s<h$。所以 $D$ 是 $\gcd(D,r)\gcd(D,s)$ 的互素乘积，两因子分别整除 $r-D$ 与 $s$，并且都严格介于一与 $h$ 之间。特别地 $h^2>D$，$D$ 的每个完整素数幂因子都小于 $h<D/4$。这也排除了 $p\ne3$ 时的 $D=3p^k$。

对实可行区间内的有理 $c$，全有理配对的充要条件为 $1-c^2$ 是两个有理平方之和，且上述两个平方因子都是有理平方。载体条件的必要性来自把有理中间顶点移到 $e_1$ 的有理正交反射。反之，从载体条件取 $C=(c,y,z)$，按负号构造三段路线。另两个平方给出有理锐角腿余弦 $a=\cos P$ 与 $b=\cos Q$。一次直角路线可取有理接点
$$
X=\frac{(a-Hb)A+(b-Ha)D+(H-K)(A\times D)}{1-H^2}.
$$
前两项给出预定端点点积。Gram 行列式为 $(1-a^2)(1-b^2)=(H-K)^2$，所以垂直项使 $X$ 为单位方向。令 $1-c=2t/(1+2t^2)$，两个平方条件化为 $y^2=4t^4+16t^3-4t^2+8t+1$。剩下的载体条件是 $t(2t^2-t+1)$ 可写成两个有理平方之和。对最简分数 $t=A'/B'>0$，三个因子 $A'$、$B'$、$2A'^2-A'B'+B'^2$ 之间没有共同奇素因子，故三者都必须是两个整数平方之和。特别地 $A'\not\equiv2B'\pmod7$，否则恒等式 $4(2A'^2-A'B'+B'^2)=(2B'-A')^2+7A'^2$ 会迫使素数七的赋值为奇数。

整数复算核验了七个素数的两次转弯构造和单素数壳分类。

~~~sh
python3 books/omega-unification/replay/prime-power-waist-turns.py
~~~

## 两条等时路线能否平移同一根时轴？ {#ou-observer-axis-double-waist-split}

参照[短弧两路与观察者的共同标架](appendix-a-induced-geodesic-orthogonal-clocks.md#ou-induced-geodesic-short-leg-clock)，依次比较分段比例与四阶误差。

**换一位观察者，能让两路平移同一根时轴吗？** `MODEL / ARGUED` 在时变双腰的两个中心大圆上，取初始总长 $L$、局部常速 $v$ 的两条导轨。一路先横向、后纵向各走 $L/2$。另一路将横向段按 $\alpha:1-\alpha$ 分到纵向段前后。两路等长，在同一终端事件读得相同固有时。设 $P,Q$ 为起始切平面到终端切平面的时空平移。观察者选定一支未来单位时间向量 $V$，要它沿两路得到同一向量，条件是 $Q^{-1}PV=V$。在时间与两角向方向张成的平面，用行列式为一的正定对称二阶矩阵表示时轴。相对平移的旋量矩阵 $G$ 对它的作用是 $V\mapsto GVG^{\mathsf T}$。半迹 $H=\operatorname{tr}(G)/2$ 因而给出检验：$|H|<1$ 时有唯一的平面内未来单位时轴可用，$|H|>1$ 时每一支类时输入都能读出两路差异。边界上的恒等变换固定全部时轴，非恒等抛物变换只固定类光方向。

在指定的双腰场中令 $z=L/v$，中心空间尺度 $A$ 的初始二阶时间导数 $u=A''(0)$ 随物质耦合线性变化。唯一使其为零的耦合为 $\lambda_0$，此时 $W_0=A^{(4)}(0)>0$。固定任一允许耦合及 $\alpha=1/2$，对充分短的导轨都有 $H>1$。若每次改变尺寸都能重调耦合，就会出现宽度与 $z^6$ 成正比的开区间，区间内恰有一支平面内时轴能同读，其余空间方向仍能检测到转动。这个区间的中心与 $\lambda_0$ 相距二次阶。用正零点纵标 $\gamma$ 安排 $L=2r\arctan(1/(2\gamma))$，固定腰半径 $r$ 时，所需的耦合分辨率按 $\gamma^{-6}$ 收紧。

再试 $\alpha=1/4$。两个实验可各选自己的观察者，物质耦合仍取同一个值。令 $\ell_\alpha$ 为所有未来单位输入上两支输出间的相对快度下确界。它在椭圆或抛物情形为零，在双曲情形为 $2\operatorname{arcosh}|H|$。两个分割的同读区间中心已在二次阶错开。在含特殊耦合为内点、共享光滑局部发展的允许紧区间内，最优下界为 $\inf_\lambda\max(\ell_{1/2},\ell_{1/4})=13\sqrt2\,v W_0 z^4/5120+o(z^4)$。因此，即使两次分别改变观测速度，也至少有一组能分辨一次与两次正交转弯。[两路洛伦兹矩阵、类时固定轴和两种分割的锐界](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7368884908)

还有一种只需一套折线的实验。每次保持横、纵段各占一半，两次直角的路把横向段平分到开头与末尾。抽取尺寸 $X$，将整幅图按 $z=hX$ 缩放，其中 $h$ 为公用时标。耦合在同一批内固定，每个尺寸仍允许选择最有利的类时时轴。令 $s$ 为最大尺寸，$m_j=\mathbb E X^j$。在本书的计重正零点制备中，$X=a^2/(a^2+\gamma^2)$，取 $a=15/2$ 并以尺寸本身为权归一化。把各尺寸的最小相对快度取平均，再调节整批耦合，其最小值为

$$
\frac{5\sqrt2}{192}vW_0(s^2m_2-m_4)h^4+O(h^6).
$$

`ARGUED` 令 $u=-5W_0h^2 k/24$ 后，四阶平均项化为 $\mathbb E[X^2|X^2-k|]$，余项对 $0\le X\le s$ 一致。以 $X^2$ 再加权时，平方尺寸的中位数使该项最小。若最大尺寸占再加权质量的一半以上，则唯一中位数为 $s^2$，且每个较小的正尺寸仍有贡献。 `CERT` 在全谱与匹配其前五次矩的正定三模制备中，最大尺寸的再加权质量分别约为 $0.810309$、$0.831793$，均严格超过一半。三模制备的最大尺寸较小，分别优化后两种制备的平均快度之差为 $(C+O(h^2))vW_0h^4$，其中 $C=(5\sqrt2/192)m_2(s_{\mathrm{full}}^2-s_{\mathrm{three}}^2)\approx2.02949\times10^{-7}$。两路保持等钟，同时留下一个可用来检验谱制备的方向读数。[一致余项、加权多数与系数复算](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7369447395)
