# D.5.18 等钟路线与球壳测量

## D.5.18.1 随行钟、首次到达与路线记忆 {#route-shell-equal-clock-reunions}

<a id="route-shell-quarter-equal-clock-onboard-turn"></a>

**一次正交与两次正交可以同地、同时、等钟重逢。再给双方同一条行进指令，会走到哪里？** `MODEL` 取静态乘积时空 $dt^2-R^2ds^2_{S^3}$，$c=1$、$R=2/\pi$，所以每条大圆的四分之一弧长为一。沿用[两条路线的等钟标定](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)，从 $1$ 前往 $i$。直接路线先静止 $9/4$，再以速率 $12/13$ 走一段。折线经 $j$，以速率 $3/5$ 走两段，允许在转角瞬时换向。双方都在实验室时刻 $10/3$ 抵达。直接钟记录 $9/4+(13/12)(5/13)=8/3$，折线钟记录 $(10/3)(4/5)=8/3$。这些等式规定了速率与等待时间。

`ARGUED` 先用随空间 Levi-Civita 连接平行输运的有向指针。沿一段正交弧 $x\to y$，初始切向 $y$ 变为 $-x$，与 $x,y$ 都垂直的方向保持固定。若初始指针是 $j$，直接路线把它送为 $j$；折线第一段把它送为 $-1$，第二段仍为 $-1$。令双方从重逢点 $i$ 出发，沿各自指针走相同圆心角 $\theta$。两个末端是

$$
x_{\rm direct}=i\cos\theta+j\sin\theta,\qquad
x_{\rm via}=i\cos\theta-1\sin\theta .
$$

再走一个象限，双方分别到 $j$ 和 $-1$，其方向点的内积为零。若由外部标架直接指向同一目标 $j$，两者都到 $j$。指令所用的参照系是这里可检验的差别。

任意单位初始指针 $a i+b j+d k$ 在两条路线后分别为 $-a+bj+dk$ 和 $-b-aj+dk$，二者内积恰为 $d^2$。同样续行后，两末端内积为 $\cos^2\theta+d^2\sin^2\theta$。当 $\sin\theta=0$ 时，一切指针都给出相同位置。其余角度恰有 $+k,-k$ 两个有向指针给出相同位置。沿 $j$ 的指针给出上面的直角结果。这里计算的是圆球的平行输运。两路的几何末端不同时，要复现两个末端，确定性控制器就必须能区分在 $i$ 的两个状态，例如读取随身指针或一位路线记录。固定的原生门字以 $i$ 为输入时，只给出一个带符号的输出。初始指针为 $j$ 且续行一个象限时，直达分支选用原生地址 $65$，折行分支选用地址 $10$，即可分别复现带符号的末端 $j$ 与 $-1$。从 $i$ 出发，原生门字的末端限于 24 个带符号的 Hurwitz 单位。连续圆弧及其计时由几何模型给出。

<a id="route-shell-quarter-rest-to-rest-gyro"></a>

**允许每次转弯前停稳，两只等时重逢的真实陀螺还会指向不同方向吗？** `MODEL` 沿用[一段与两段的比较](#route-shell-quarter-equal-clock-onboard-turn)，让质点沿无挠矩导轨作纵向加速，弧间换向时速度为零。在静态时空中，$e_0$ 为静止观察者的单位时间向量，$e$ 为按空间弧长归一的大圆切向。以快度 $\eta$ 表示四速度，则
$$
U=\cosh\eta\,e_0+\sinh\eta\,e,\qquad
E=\sinh\eta\,e_0+\cosh\eta\,e.
$$
由于 $e$ 沿大圆平行，$\nabla_U U=\dot\eta E$、$\nabla_U E=\dot\eta U$，导数取固有时。垂直于该弧的空间平行轴沿途也为 Fermi–Walker 输运轴。每段起讫均静止时，纵轴 $E$ 在两端都回到相应的空间切向。因此一段的自由陀螺在起讫静止标架之间实现空间平行输运。在静止点换轨且不给陀螺施加冲量矩，可以逐段拼接这个结论。

`ARGUED` 有一个有限推力的等钟时程。对每条单位弧，先以恒定固有加速度 $a$ 加速至快度 $\eta>0$，再以相同大小减速至静止。取 $a=2(\cosh\eta-1)$ 便使路程为一。实验室用时为 $\coth(\eta/2)$，固有时为 $2\eta/a$，两者之差为
$$
d(\eta)=\frac{\sinh\eta-\eta}{\cosh\eta-1}.
$$
此函数严格递增，因为其导数的符号与 $\eta-2\tanh(\eta/2)>0$ 相同。折线的两段均取 $\eta=\log2$，每段用三个实验室时间单位，$a=1/2$。直接路线选唯一满足 $d(\eta_*)=2d(\log2)$ 的快度。它在 $\log4$ 与 $\log5$ 之间，运动时间小于 $5/3$，其余时间静止等待。两钟在 $T=6$ 时均读出 $8\log2$，沿途固有加速度大小均小于 $16/5$，速度连续。加速度允许分段跳变。初始轴 $j$ 到达 $i$ 时仍分别为 $j$ 与 $-1$，两者可在共同静止标架内直接比较。

<a id="route-shell-quarter-equal-clock-thrust-threshold"></a>

**若两条路线遵守同一推力上限，等固有时重逢最早能发生在什么时候？** `MODEL` 在[逐段静止进出的大圆实验](#route-shell-quarter-rest-to-rest-gyro)中，限制固有加速度大小至多 $A>0$，每段向前走一单位长度，允许静止等待。令 $b=1+4/A,\ w_A=1/\sqrt b$。以 $0<w\le w_A$ 表示巡航快度的半角双曲正切。先以 $A$ 加速、再巡航、最后以 $A$ 减速的单段时长及钟损失分别为
$$
t(w)=\tfrac12(w^{-1}+bw),\qquad L(w)=bw-(b-1)\operatorname{atanh}w.
$$
写 $D=L(w_A)$，定义 $w_*$ 为 $(0,w_A)$ 中满足 $L(w_*)=D/2$ 的唯一解。最早的等钟重逢时刻为 $T_*=w_*^{-1}+bw_*$。例如 $A=1/2$ 时，两段都以最快方式走完需时 $6$；要与单段路线上的钟读数一致，至少需时约 $9.52780$。

`ARGUED` 在长一的弧上用弧长 $x$ 参数化。快度 $\eta$ 满足 $|d\cosh\eta/dx|\le A$，两端静止给出 $\cosh\eta(x)\le1+A\min(x,1-x)$。沿此包络行驶使运动时间最短、钟损失最大，所得分别为 $\sqrt b$ 和 $D$。为求给定时长下的最小损失，置 $g=1/v$。运动时长为 $\int g\,dx$，钟损失为 $\int h(g)\,dx$，其中 $h(g)=g-\sqrt{g^2-1}$ 严格凸且递减。给定正乘子 $\lambda$，逐点最小化 $h(g)+\lambda g$，解为包络所需的 $1/v$ 与常值 $1/v_{\rm cruise}$ 两者之大。各段取同一乘子，使全部运动时间用尽，即得全局最小损失。对巡航快度 $\eta$，两加速段总长度为 $2(\cosh\eta-1)/A$，实验室时间为 $2\sinh\eta/A$，固有时为 $2\eta/A$；加上余下的巡航距离得到上式。

给定总时长 $T\ge n\sqrt b$，$n$ 段的最小损失是 $nL(w)$，其中 $t(w)=T/n$。最大值为 $nD$。连续调高 $w$ 至 $w_A$，把节省的时间用于静止，即达到中间所有损失。两段路线的最小损失从 $2D$ 严格降至零，首次与单段损失区间相交时恰为 $D$。在阈值处，单段采用最大损失并等待，两段采用相同的最小损失巡航。此后给两条路线增加相同的等待即可。

<a id="route-shell-quarter-signed-midpoint-and-two-probes"></a>

**若中途经过的点未知，能从两条等钟路线的续行位置把它找回来吗？** `MODEL` 在[等钟标定](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)中，以 $m=bj+ck$ 代替中途点 $j$，其中 $b^2+c^2=1$。初始指针取 $+i$，双方从 $i$ 沿随身指针续行一个象限。直接路线到 $-1$，折线到 $-m$。因为 $i$ 在第一段 $1\to m$ 恒定，在第二段 $m\to i$ 从初始切向 $i$ 转为 $-m$，读取折线的有向末端就恢复了 $b,c$ 的符号。

`ARGUED` 若装置只读两末端的内积，令 $n=i\times m=bk-cj$，取初始单位指针 $a$。相对输运绕 $n$ 旋转一个直角，因此续行角 $\theta$ 给出
$$
D_a=\cos^2\theta+\sin^2\theta\,(a\cdot n)^2 .
$$
任意次数的这种读数对 $m,-m$ 都相同。已知 $j,k$ 平面的标架时，只需两支平面内的探针即可恢复无向直线。写 $n=j\cos\phi+k\sin\phi$，取 $\sin\theta\ne0$，令 $u_a=2(D_a-\cos^2\theta)/\sin^2\theta-1$。对 $a=j$ 与 $q=(3j+4k)/5$ 有
$$
\cos(2\phi)=u_j,\qquad \sin(2\phi)=(25u_q+7u_j)/24 .
$$
单支探针有镜面对称歧义；再加一支与它垂直的探针仍只得到同一倍角余弦的相反数。上述有理探针测到了第二个独立分量。

- <a id="mirror-reunion-study-station-spectrum"></a> [三站钟率的标定与谱漂移](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-three-station-rate-inversion)
- <a id="mirror-reunion-study-tidal-shear"></a> [沿途静止钟率与潮汐剪切](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-clock-rate-and-curvature)
- <a id="mirror-reunion-study-orthogonal-readouts"></a> [正交孔径、回返与输运方向](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-field-accelerometers-and-aperture)
- <a id="mirror-reunion-study-coherent-winding"></a> [中点相干振幅与绕数](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-direction-and-winding)
- <a id="mirror-reunion-study-parity-loss"></a> [谱奇偶、模式漏失与有限次观测](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-zero-clock-spectrum)
- <a id="mirror-reunion-study-prime-responses"></a> [圆周和四个方向上的素数幂信号](ch03-s04-s08-s01-reunions-and-path-dependent-readings.md#reunion-midpoint-window-and-sampling)

<a id="route-shell-quarter-midpoint-three-first-arrivals"></a>

**观察者只接收闪光，能读出折线经过了赤道的哪一侧吗？** `MODEL` 在静态圆球乘积时空中，半径为 $R$，取 $c=1$。折线的中点为 $m=bj+ck$。携初始指针 $+i$，在重逢点 $i$ 沿随身方向续行已知角 $0<\theta\le\pi/2$，在 $x=i\cos\theta-m\sin\theta$ 发出一次闪光。接收站位于 $j,-j,k$，共享时钟零点，发射时刻未知。最早光信号走最短大圆弧。令 $s=\sin\theta$，$t_0$ 为发射时刻加 $R\pi/2$，则三个首达时刻分别为

$$
t_j=t_0+R\arcsin(bs),\quad t_{-j}=t_0-R\arcsin(bs),\quad t_k=t_0+R\arcsin(cs).
$$

从前两站的平均值读出 $t_0$。于是 $b=\sin((t_j-t_0)/R)/s$，$c=\sin((t_k-t_0)/R)/s$。同一次闪光就确定有向中点。

`ARGUED` 对整个实赤道圆，未知公共时移使两座固定接收站只留下一个连续的到时差 $D(m)$。函数 $D(m)-D(-m)$ 在半圈后变号，故至少一对对径点无法区分。上述三站达到了最少站数。若每个时间戳的绝对误差至多 $\eta$，两个扣除基准后的时间误差 $u,v$ 满足 $|u|\le\eta,\ |u|+|v|\le2\eta$，因为前两站的半差绝对值与半和绝对值之和至多 $\eta$。正弦函数为 $1$-Lipschitz，故原始重建在 $(b,c)$ 平面的欧氏误差至多 $2\eta/(R\sin\theta)$。续行角趋于零时，同一时间分辨率对应更大的方向误差。

<a id="route-shell-quarter-receiver-first-prime"></a>

**两只钟同读之后，怎样把一个可测的路线差接到素数谱上？** `MODEL` 仍取 $R=2/\pi$。从 $i$ 沿两条路线带来的 $j,-1$ 指针各走同一角 $\theta\in[0,\pi/2]$，两端在同一实验室时刻发光。静止于 $j$ 的接收站与两个光源的圆心角分别为 $\pi/2-\theta$ 和 $\pi/2$，测得首达时差 $\delta=R\theta$。保存两个时间戳，再用共用相位参考制备两个等幅、同时到达合束器的相干通道。把两时间戳之差按单位增益转成相位差 $\Gamma\delta$。这是由读出装置施加的耦合。

`ARGUED` 用书中[经典临界线声明](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)给出的有符号零点纵坐标 $\gamma$。每次独立抽取一个 $\Gamma$，两通道共用此次抽样。按重数给每个条目概率 $1/[Z(1+\gamma^2)]$，$Z=\sum_\gamma(1+\gamma^2)^{-1}$。写 $F(u)=\mathbb E\cos(\Gamma u)$，则平衡合束器的暗端概率为 $P(\theta)=(1-F(R\theta))/2$。[显式公式的斜率跳跃](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)给出 $F'(\log m+)-F'(\log m-)=\Lambda(m)/(Z\sqrt m)$。扫描覆盖 $0\le R\theta\le1$，而 $\log2<1<\log3$，故内部只有一处素数幂折点：

$$
\theta_0=\tfrac{\pi}{2}\log2,\qquad P'(\theta_0+)-P'(\theta_0-)=-\frac{R\log 2}{2Z\sqrt2}.
$$

任意有限零点表产生光滑的余弦和。观测到有限差分时，要判定折点还需给出尾项与测量误差界。

<a id="route-shell-arc-same-path-memory-different-clocks"></a>

**同一赤道展度、同一记忆标记、同一条纹，是否固定了运动钟走过的时间？** `MODEL` 在平直实验室中，从同一事件同时发出两只钟，让它们沿互为镜像的路线运动，在实验室时间 $T/2$ 到达坐标 $\pm d$，其中 $d=(3/5)cT/2$，再于 $T$ 返回原点。考虑两种速度安排。第一种在前半程以 $3c/5$ 匀速向外，后半程原路返回。第二种在前半程用 $7/8$ 的时间以 $4c/5$ 向外，再用 $1/8$ 的时间以相同速率向内，后半程按相反顺序折返。两者都满足中点条件，因为 $(7/8-1/8)(4/5)=3/5$。允许理想瞬时换向。每种安排内两只钟读数相等。用始终留在实验室的钟作参考，第一种的固有时为 $4T/5$，第二种为 $3T/5$。

`ARGUED` 单独用两路相干制备读取记忆。在两种速度安排中都指定等幅和纯标记 $d_0=(1,0)$、$d_1=(3/5,4/5)$，匹配其他自由度并扫描已标定的相对相位 $\phi$。平衡合束的亮端概率都是 $(1+(3/5)\cos\phi)/2$。若对每一轮的两路取相同先验，只读标记，最佳识路成功率为 $(1+\sqrt{1-|\langle d_0,d_1\rangle|^2})/2=9/10$。每种安排内与固有时成比例的共同相位在两路相减时消失。实验室比钟能读出两种安排相差的 $T/5$；条纹与这对标记给出同样的统计。这里的钟、路线标记和末端合束是三个独立指定的观测步骤。

## D.5.18.2 雷达回波、球壳体积与转动 {#route-shell-radial-echoes}

<a id="route-shell-arc-regional-clocks-radar-and-volume"></a>

[三座球壳站的钟、雷达回波与体积](ch03-s04-radar-clock-inversion.md#mirror-arc-regional-clocks-radar-and-volume)

<a id="route-shell-arc-shell-volume-from-grazing-returns"></a>

[由掠射回波直接测量整个壳层的体积](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-from-grazing-returns)

<a id="route-shell-arc-shell-volume-and-local-noise"></a>

[计时误差对体积和局部尺规的影响](ch03-s04-radar-clock-inversion.md#mirror-arc-shell-volume-and-local-noise)

<a id="route-shell-arc-shell-finite-ray-volume"></a>

**把任意有限条掠射光线加到三座径向站，能精确确定壳体积吗？** `MODEL` 仍取超静态球壳 $1\le r\le3$。测量有限个 $1\le b\le3$ 的发射参数对应的回程时间，并允许任意有限组径向反射面；每个面都以面积半径标定。所有静止钟的速率已知为一。目标是对全部光滑正标尺 $A(r)$ 判定体积。

`ARGUED` 在 $1$ 与所有严格大于 $1$ 的给定发射参数、反射半径之间，选一个内部开区间 $I$，其闭包也位于这个空隙内。只在 $I$ 扰动 $A$。若没有这样的给定半径，以 $3$ 为上界。$b>1$ 的给定掠射光线都在到达 $I$ 前转向；径向往返仅感受扰动的积分。即使给定 $b=1$，其权重也只有 $w(r)=r/\sqrt{r^2-1}$，差一个已知常数因子。令 $\chi$ 为在 $I$ 内有紧支撑、在某个开子区间为正的光滑非负函数。在权重 $\chi\,dr$ 下，把 $r^2$ 正交投影到 $\mathrm{span}(1,w)$，记残差为 $g$。函数 $1,w,r^2$ 在任何这类开区间上线性无关：若有恒等式，它会解析延拓到 $r>1$，先令 $r\downarrow1$ 排除 $w$ 项，即得矛盾。因此
$$
\int \chi g\,dr=\int w\chi g\,dr=0,\qquad
\int r^2\chi g\,dr=\int \chi g^2\,dr>0 .
$$
将 $A=1$ 改为 $1+\lambda\chi g$，取充分小的 $\lambda>0$ 保持正性。上述每条已测光线的用时都严格相同，而体积增加 $4\pi\lambda\int\chi g^2\,dr$。这里的有限测量只读取按发射角标记的回程时间；连续发射角扫描能得到[体积的积分公式](#route-shell-arc-shell-volume-from-grazing-returns)。

<a id="route-shell-arc-shell-positive-energy"></a>

**对[同钟球壳](#route-shell-arc-regional-clocks-radar-and-volume)加入引力场方程，哪些边界数据足以确定内部？** `MODEL` 取光滑静态球对称度规，$G=c=1$，宇宙常数为零。$\rho$ 与 $p_r$ 是静止正交标架中的能量密度和径向压强。令 $m(r)=r(1-A^{-2})/2$，爱因斯坦方程给出
$$
m'=4\pi r^2\rho,\qquad (\log(NA))'=4\pi r A^2(\rho+p_r).
$$
第二式由质量方程与 $N'/N=A^2(m/r^2+4\pi r p_r)$ 相加得到。[静态球对称场方程](https://arxiv.org/abs/0905.3546)

`ARGUED` 设两个边界的面积半径为 $a,B$。若边界局部标定得 $A(a)=A(B)=1$，且整个壳层上 $\rho\ge0$，则 $m$ 单调不减、两端均为零，故 $m=0$ 且 $A=1$。若又量得 $N(a)=N(B)$，并且径向零能量条件 $\rho+p_r\ge0$ 成立，第二式使 $\log(NA)$ 单调不减，两端相等，只能处处恒定。以源站钟定单位即得 $N=1$。这些条件使该静态区域平直。

$A$ 的边界标定在实验中有独立含义。令源钟处 $N(a)=1$，由相邻反射面的面积半径与往返光时斜率可得 $T'(r)=2A(r)/N(r)$，再由静止钟频比给出 $N(r)$。几个相隔站点的往返时刻仅给出 $A/N$ 的区间积分。前面的多项式例子在两端确有 $A=1$，内部却有 $A\ne1$；若把它代入上述场方程，$m'$ 必在某处为负，一切测量站的数据吻合也无法替代这一能量条件。

<a id="route-shell-arc-shell-return-order-125"></a>

**三座站的静止钟和径向光时都吻合时，绕壳内赤道一圈能区分两种几何吗？** `MODEL` 取[三座球壳站](#route-shell-arc-regional-clocks-radar-and-volume)中 $N=1$ 的两种度规，在面积半径 $r=3/2$ 的赤道上沿 $\phi$ 增大方向平行输运空间指针。在随圆周转动的单位标架 $(e_r,e_\phi)$ 中，
$$
\nabla_{\partial_\phi} e_r=A^{-1}e_\phi,\qquad
\nabla_{\partial_\phi} e_\phi=-A^{-1}e_r .
$$
故指针相对该标架的角度每走一圈改变 $-2\pi/A$。起点标架随路径闭合。在平直模型中指针回到原向。另一模型在这里有 $p=3/8,\ p'=-1/4$，从而 $A=1+pp'/4=125/128$。相对于平直模型，指针的有向主转角是 $-6\pi/125$。

`ARGUED` 若以输运整个切向标架作为读数，绕 $k$ 圈与绕 $\ell$ 圈等价恰在 $125\mid(k-\ell)$，因为 $3$ 与 $125$ 互素。只读旋转轴本身，绕多少圈都读到同一方向。若比较自旋提升，可沿 $A$ 从 $1$ 到 $125/128$ 的连续变形，以平直模型的恒等输运固定符号。这一提升的半角为 $-3\pi/125$，在 $125$ 圈时是 $-1$，在 $250$ 圈时回到 $+1$。比较这个中心符号须保留相干参考。在带符号的原生端点 $q=1$，第 38.18 节的 64 门所生成的门字在切空间上作用为四面体旋转群，群元素的阶为 $1,2,3$。因此任何非恒等的上述整圈输运都超出该固定点门字的精确切向作用。这个阶数检验针对标架；仅要求一次门字复现某个位置给出另一种实验。

<a id="route-shell-arc-shell-positive-density-equal-echoes"></a>

**若只给三个站点的钟与往返光时，同时要求正能量密度，还能有不同的壳内体积吗？** `MODEL` 取上一项[静态球对称爱因斯坦方程](#route-shell-arc-shell-positive-energy)，保留 $\rho>0$ 及径向零能量条件。给 $r=1,2,3$ 的径向标尺 $A$ 依次指定 $17/16,5/4,2$。在每个单位区间上，令 $a,b$ 为相邻的这两个标尺值。定义两个从 $a$ 光滑单调升到 $b$ 的函数。$A$ 在最后 $\delta=1/16$ 段上升，$H$ 在最先的 $\delta$ 段上升，其他地方取对应常数。上升段与常数段在端点的各阶导数都相接。于是 $H\ge A>1$。

`ARGUED` 取 $K_\lambda=(1-\lambda)A+\lambda H$，设 $N=K_\lambda/A$。由于 $NA=K_\lambda$ 单调不减，场方程给出 $\rho+p_r\ge0$。而 $2m'=1-A^{-2}+2rA'/A^3>0$，故 $\rho>0$。每一段的径向单程用时由 $\int A^2/K_\lambda\,dr$ 给出。在 $\lambda=0$ 时它大于一。在 $\lambda=1$ 时，将区间分为最先的上升段、中段与最后的上升段，积分至多为
$$
\delta(a+b)+(1-2\delta)a^2/b .
$$
两个单位区间的上界分别为 $2393/2560$、$227/256$，均小于一。由连续性，可在每个区间分别选一个 $0<\lambda<1$ 使单程时间恰为一。拼接的 $N,A$ 光滑。三座站都测得 $N=1$，源站到 $r=2,3$ 的往返时间仍为 $2,4$。但区间内某处有 $N>1$，体积也因 $A>1$ 大于平直壳层。这里的边界径向标尺与平直值不同。这个构造只对密度与径向压强给出了能量不等式。

<a id="route-shell-arc-shell-rh-rotation-period"></a>

**用零点钟读出赤道输运时，会不会把某个非零转角误认成精确复原？** `MODEL` 对[壳内赤道指针](#route-shell-arc-shell-return-order-125)，令 $m_k$ 为 $3k$ 模 $125$ 的最小非负余数。整圈数为 $k$ 时，测得的无符号主转角为 $\theta_k=(2\pi/125)\min(m_k,125-m_k)$。按书中的[经典临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)读取有符号零点纵坐标。同一次制备的两臂使用同一抽样值 $\Gamma$。按重数，以 $(1+\gamma^2)^{-1}/Z$ 为每个条目的概率，$Z=\sum_\gamma(1+\gamma^2)^{-1}$。装置把已测转角乘以增益 $g$ 来编码相对相位，暗端概率是 $D_k(g)=[1-F(g\theta_k)]/2$，其中 $F(x)=\mathbb E\cos(\Gamma x)$。

`ARGUED` 若 $F(u)=1$，因每一项的权重严格为正，所有 $\gamma u$ 都必须是 $2\pi$ 的整数倍，故 $F(x+u)=F(x)$。然而原点处有 $1-F(x)\sim |x|\log(1/|x|)/(2Z)$。对每个正的 $x$，[显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)在其邻域只给出光滑背景和有限个素数幂导数跳跃，故 $F$ 在该邻域为 Lipschitz 函数。偶性给出负半轴上的同一性质。非零周期会把原点的无界差商移到这样的点，产生矛盾。因此，只要 $g\ne0$，精确暗端概率为零当且仅当 $125\mid k$。这一推导使用完整零点谱及显式公式。

若 $\theta_k>0$ 且扫描 $g>0$，第一个素数幂折点出现在 $g=\log 2/\theta_k$，其斜率右极限减左极限为 $-\theta_k\log 2/(2Z\sqrt2)$。这个位置可还原无符号主转角；$k$ 与 $-k$ 有相同读数。有限次未见暗端事件仍允许正的小概率，有限零点表的余弦和也没有这个导数跳跃。

<a id="route-shell-arc-shell-native-best-turn"></a>

**允许读出圈数并重选门字，能把[125 阶回转](#route-shell-arc-shell-return-order-125)逼近多少？** `MODEL` 固定带符号的原生端点 $q=1$，采用第 38.18 节的原生双侧门字 $q\mapsto aqb^{-1}$。闭合要求 $a=b$，在切向坐标上的作用为 $y\mapsto byb^{-1}$。所得旋转组成四面体群。以相对旋转的主角作误差，外部实验室可一次性标定壳层轴相对于四面体的方向。对每一圈数 $k$，几何目标是已知轴上的回转，有向角遍历 $2\pi m/125$。

`ARGUED` 若每次可按 $k$ 选择门字，最小的最坏误差为 $124\pi/375$。将目标轴对准一根三重轴，舍入到 $0,\pm2\pi/3$ 中最近的角。因 $3m$ 模 $125$ 遍历所有余数，最大舍入距离就是 $(2\pi/3)(62/125)$。反过来，取目标主角 $42\pi/125$。四面体每个元素距恒等的主角都在 $\{0,2\pi/3,\pi\}$ 中。由反三角不等式，目标距其中任一元素至少 $2\pi/3-42\pi/125=124\pi/375$，适用于每种轴标定。

若每圈必须重复同一个固定门字，最小的最坏误差升至 $124\pi/125$。该字的切向阶 $d$ 为 $1,2,3$ 之一。在 $d$ 的倍数圈，门作用已回到恒等，而目标仍遍历全部 $125$ 个转角，因为 $\gcd(d,125)=1$。恒等字就在所有圈数上达到此界。两种数值的差来自控制器能否保留圈数并据此选择指令。

## D.5.18.3 赤道回路的自旋输运 {#route-shell-spin-gyroscopes}

<a id="route-shell-arc-free-gyro-two-equatorial-laps"></a>

**赤道上走一圈与两圈时，一个无力矩陀螺给出什么回转？** `MODEL` 取静止钟同速的球壳度规 $dt^2-A(r)^2dr^2-r^2d\Omega^2$。固定一条周长 $L=2\pi r$ 的赤道，以下 $A$ 表示该处的径向系数。以无力矩导轨提供向心力，出发、重逢均静止。允许固定位置的理想纵向速度脉冲，脉冲中没有额外的轴向旋转。以 $\phi$ 表示沿行进方向增大的方位角。

`ARGUED` 静止基底为 $e_0,e_r,e_\phi$，令 $v$ 为实验室速率，$\gamma=(1-v^2)^{-1/2}$。四速度和共动纵轴分别为 $U=\gamma(e_0+v e_\phi)$ 与 $E=\gamma(ve_0+e_\phi)$。沿路线有 $\nabla_U e_r=(\gamma v/rA)e_\phi$，且 $e_\phi=\gamma(E-vU)$。于是 $e_r$ 的空间转动率是 $\gamma^2v/(rA)$，而 $d\phi/d\tau=\gamma v/r$。按 Fermi–Walker 方程，无力矩指针在 $(e_r,E)$ 中的角 $\alpha$ 满足 $d\alpha/d\phi=-\gamma/A$。随半径线绕一整圈，比对起终标架时要计入标架自身的一周；固定平直慢速极限为恒等的自旋提升，每圈对应有向半角 $\pi(1-\overline{\gamma}/A)$，其中横线是沿方位角的平均。[圆轨道的时钟与 Fermi–Walker 输运](https://arxiv.org/abs/gr-qc/0202085)

令单圈臂先等 $9L/4$ 再以 $12/13$ 行进，双圈臂以 $3/5$ 行进。两臂的实验室用时均为 $10L/3$，固有时均为 $8L/3$。它们的 $\gamma$ 分别为 $13/5$ 和 $5/4$，故双圈臂相对于单圈臂的矢量转角为 $\pi/(5A)$ 模 $2\pi$。平直壳上已有 $\pi/5$ 的运动学转动。在 $A=125/128$ 的壳上，主转角为 $128\pi/625$，整个矢量标架在 $625$ 次后首次复原。这个比较使用陀螺自身的运动方程；匀速沿圆行进也有向心加速度。

<a id="route-shell-arc-free-spin-flat-calibration"></a>

**一圈与两圈的自由陀螺在平直参考上也有运动学转动。怎样把它校到零？** `MODEL` 沿用[赤道上的无力矩输运](#route-shell-arc-free-gyro-two-equatorial-laps)。以 $w=\tanh(\eta/2)$ 表示双圈臂的半快速度参数。每单位路程的时钟损失为 $w$，故要在共同实验室时长下配平两臂固有时，只须令单圈臂的参数为 $2w$，并在较早到达的臂上补足静止等待。要求 $0<w<1/2$。

`ARGUED` 记 $\gamma(w)=(1+w^2)/(1-w^2)$，$\Delta=2\gamma(w)-\gamma(2w)$。设 $A$ 为赤道的径向系数，则两臂自旋提升的相对半角为 $\pi(1-\Delta/A)$。若要求 $\Delta=-1$，平直参考 $A=1$ 给出自旋恒等，曲壳上保留刚好相反定向的空间回转。取 $z=w^2$，有
$$
\Delta+1=\frac{2(1-7z)}{(1-z)(1-4z)} .
$$
因此唯一合格的速度配对为 $w=1/\sqrt7$，双圈速率 $v_B=\sqrt7/4$、单圈速率 $v_A=4\sqrt7/11$，对应 $\gamma_B=4/3,\ \gamma_A=11/3$。单圈臂等待 $21L/(4\sqrt7)$，两臂的实验室时间和固有时分别为 $8L/\sqrt7$ 与 $6L/\sqrt7$。

在 $A=125/128$ 的壳上，相对半角模 $2\pi$ 为 $3\pi/125$。矢量标架经过 $125$ 次协议回到同一取向，此时自旋的相对作用为 $-I$。若用自旋无关的参考相位校准路径并相干合束，这一符号使初始亮端口转暗。无力矩输运、理想切向速度脉冲和相干合束分别是本实验的模型条件。

<a id="route-shell-arc-free-spin-rational-two-speeds"></a>

**沿赤道走一圈和两圈，能用全有理的速度与路程份额，同时规定钟差和自旋读数吗？** `MODEL` 在静止钟同速、赤道周长为 $L$ 的球壳上，用 $w\in(0,1)$ 表示半快速度的双曲正切。取 $c=1$，则 $v=2w/(1+w^2)$、$\gamma=(1+w^2)/(1-w^2)$。每单位路程消耗的实验室时间与固有时之差是 $(1-1/\gamma)/v=w$。无力矩陀螺的旋转则由 $\gamma$ 的沿路平均决定。两臂在同一静止标架中起停，各速度切换均采用切向理想脉冲。

双圈臂始终取 $w_B=3/11$，对应 $v_B=33/65,\ \gamma_B=65/56$。单圈臂前 $4/5$ 圈取 $w_1=5/11$，末 $1/5$ 圈取 $w_2=10/11$，对应速率 $55/73,\ 220/221$，洛伦兹因子 $73/48,\ 221/21$。按路程加权得到
$$
\overline w_A=6/11=2w_B,\qquad
\overline\gamma_A=93/28=2\gamma_B+1 .
$$
单圈臂在出发处等待 $803L/300$。两臂均在实验室时刻 $130L/33$ 重逢，固有时同为 $112L/33$。

`ARGUED` 设赤道的径向系数为 $A$。每圈无力矩自旋提升的有向半角为 $\pi(1-\overline\gamma/A)$，以平直壳慢速极限的恒等输运定号。上式给出双圈与单圈之差 $\pi[1-(2\gamma_B-\overline\gamma_A)/A]=\pi(1+1/A)$。这在平直壳上是 $2\pi$，在 $A=125/128$ 时则为 $2\pi+3\pi/125$。实验室的路程标记和两只钟都可以用精确分数标定；重复 $125$ 次后，自旋提升相差中心符号 $-1$。此符号可在匹配路径模式和导轨相位的相干合束器中读出。

<a id="route-shell-arc-free-gyro-bounded-refocus"></a>

**去掉瞬时速度脉冲，能让等钟两臂的矢量完全重合、自旋相差一个负号吗？** `MODEL` 在[无力矩赤道输运](#route-shell-arc-free-gyro-two-equatorial-laps)中，以 $x\in[0,1]$ 表示一圈的路程份额。取 $h(x)=[4x(1-x)]^{2/3}$。双圈臂每圈取半快速度参数 $w_B=s h(x)$，单圈臂取 $w_A=2s h(x)$，其中 $0<s<1/2$。两条路线的总时钟损失都是 $2Ls\int_0^1 h(x)\,dx$。因 $\int_0^1 h^{-1}\,dx$ 有限，走完一圈的实验室时间有限；让单圈臂静止等待以便同时重逢，两只固有时钟就严格相等。

`ARGUED` 写 $\gamma(w)=(1+w^2)/(1-w^2)$，令
$$
D(s)=\int_0^1[2\gamma(sh)-\gamma(2sh)]\,dx .
$$
它从 $D(0)=1$ 连续严格递减，因为 $\gamma'$ 在正轴上严格递增。$h$ 在中点有二阶极大。令 $s\uparrow1/2$，$\gamma(2sh)$ 趋向的函数在中点有不可积的二阶极点，而 $\gamma(sh)$ 一致有界。因此 $D(s)$ 趋于负无穷。$D=0,-1$ 各有唯一解，分别约为 $0.383749,\ 0.432756$。在径向标尺 $A>0$ 的壳上，双圈与单圈的相对自旋半角为 $\pi(1-D/A)$。当 $D=0$ 时，它对所有这样的 $A$ 都等于 $\pi$；相对矢量输运为恒等，相对自旋作用为 $-I$。$D=-1$ 则恢复对 $A$ 敏感的标定。

两臂在每圈的首尾都静止。沿单位路程 $\ell=Lx$，相切固有加速度为 $d\gamma/d\ell$，法向分量大小为 $(\gamma^2-1)/(rA)$。$h h'$ 在端点趋于零，且各处速度严格小于光速，所以两个分量都有限，端点均趋于零。这一构造使等待与运动可以在零加速度下接合。读取负号时，另须相干参考及路径相位标定。

## D.5.18.4 固定弧上的钟读数与干涉 {#route-shell-attainable-readings}

<a id="route-shell-arc-rational-travelling-clock-range"></a>

**在[同一条空间圆弧的两钟实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-minimal-arc-time-profile)里，还能读出哪些钟时？** `MODEL` 保持弧长 $L=1$、坐标时长 $T=5/3$ 和首次通过中点的时刻 $5/6$，行走无折返，速率上限为 $4/5$。取 $c=1$。令 $\nu=v/(1+\sqrt{1-v^2})$，于是 $v=2\nu/(1+\nu^2)$ 且 $\dot\tau=(1-\nu^2)/(1+\nu^2)$。把 $1-\dot\tau=\nu v$ 对坐标时间积分，便得到
$$
T-\tau=\int_{\rm arc}\nu\,d\ell .
$$
这里的 $\nu$ 由局部行走速率计算，停留时不增加弧长。一次钟差测量给出沿弧长积分的速率信息。

`ARGUED` 可达固有时的全体恰为 $[7/6,4/3]$。速限给出 $\nu\le1/2$，故钟差不超过 $1/2$。另一端由匀速时固有时最大给出。为取得区间内的指定值 $\tau_*$，令移动段参数恒为 $q=T-\tau_*\in[1/3,1/2]$，以 $v_q=2q/(1+q^2)$ 行走。把余下的时间 $T-1/v_q$ 均分，在弧长的四分之一、四分之三处停留。前后半程均耗时 $T/2$，输运的空间轨迹相同，钟差精确为 $q$。每个有理目标读数都能以有理速度和有理等待时间实现。若要从极小圆弧体的赤道宽度预言其中哪一个读数，还需给出宽度如何决定逐点速率的规则。

<a id="route-shell-arc-clock-delay-and-memory-fringes"></a>

**在[两只钟沿同一圆弧行走](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-minimal-arc-time-profile)的例子中，如何用干涉读出钟差？** `MODEL` 设两条行程可以相干制备，权重相等，给定受控相位 $\theta$，钟相位与固有时的耦合为 $\omega\tau$。两路在装置中留下归一化记忆态 $m_A,m_B$。记 $q=\langle m_A|m_B\rangle$，前例给出 $\delta=\tau_B-\tau_A=-1/6$。以等幅加法合束，则正输出口的概率为
$$
p_+(\theta,\omega)=\tfrac12[1+\mathrm{Re}(q e^{i(\theta+\omega\delta)})].
$$
若两份记忆正交，只看合束端口时两边各占一半。若在 $(m_A\pm m_B)/\sqrt2$ 基底上读取记忆，按两个结果分组的正端口概率分别为 $(1\pm\cos(\theta-\omega/6))/2$。两个子样本的条纹错开半个周期，合在一起正好抵消。

`ARGUED` 每个频率各测两种受控相位，组合
$$
z(\omega)=2p_+(0,\omega)-1+i[1-2p_+(\pi/2,\omega)]=q e^{i\omega\delta}.
$$
若记忆重叠在两次制备间恒定且非零，则 $z(\omega_2)/z(\omega_1)=e^{i(\omega_2-\omega_1)\delta}$。由此能把未知钟差定位到模 $2\pi/|\omega_2-\omega_1|$ 的同余类；事先知道的钟差区间宽度小于该周期时可唯一恢复。若记忆相位随频率漂移，漂移量会进入同一个比值。这个两路模型为“观察者切割”指定了可记录的量、记忆读出的基底和能复算的概率。

<a id="route-shell-clock-stations-invisible-speed-orders"></a>

**若观察者在同一条弧上多次切割，同时记录每次到站的坐标时刻与固有时，能够恢复行走次序吗？** `MODEL` 沿用[按弧长积分的钟差](#route-shell-arc-rational-travelling-clock-range)，把定向弧任分为 $N$ 段。每段各自选一个顺序，前后两半分别走 $3/5$ 和 $4/5$，或把二者倒过来。各站读取首次到站时的钟，空间输运沿固定的定向弧进行。

`ARGUED` 每个长为 $L$ 的区间，无论次序怎样，坐标时长都是 $(5/3+5/4)L/2=35L/24$，固有时都是 $(4/3+3/4)L/2=25L/24$。因此全部 $2^N$ 种次序在原有各站给出相同读数。在这些站把同一个零点纵坐标 $\gamma$ 耦合为相位 $\gamma\tau$，每个频率的读数也相同。若在本区间离入口弧长 $x$ 处加一站，两种次序首次到达它的坐标时差与固有时差分别为
$$
\frac5{12}\min(x,L-x),\qquad \frac7{12}\min(x,L-x).
$$
两种差都在区间中点达到最大，每段各加一个内部站即可恢复全部次序。对于这族独立二选一的行程，任何未增站区间的次序仍可单独翻转而保持全部其他读数。即使后续站位依先前精确读数选择，最坏情况下也需要逐段观测。

## D.5.18.5 测站分辨率与速度次序记录 {#route-shell-resolving-order}

<a id="route-shell-arc-clock-reconstruct-speed-resolution"></a>

**从[有限站点的读数](#route-shell-clock-stations-invisible-speed-orders)逼近逐点速率，误差来自哪里？** `MODEL` 令 $x$ 为无折返圆弧的弧长，$D(x)=t(x)-\tau(x)$ 表示首次到站时的钟差，允许有限次停留。沿移动段取 $\nu(x)=v/(1+\sqrt{1-v^2})$。任意两站都有 $D(b)-D(a)=\int_a^b\nu(x)\,dx$。停留时两钟积累相等，因而改变停留安排仍可给出同一条 $D$ 曲线。稠密的精确钟差通过连续性确定 $D$，微分便给出几乎处处的移动参数 $\nu$，进而得到 $v=2\nu/(1+\nu^2)$。

`ARGUED` 若先验上 $|\nu(x)-\nu(y)|\le K|x-y|$，用距离为 $h$ 的两站估计中点的 $\nu$。对区间内点到中点的距离作平均得 $h/4$，所以用两站之间的平均参数代替中点值，偏差至多 $Kh/4$。只看此区间的平均值 $m$ 时，取 $\nu(x)=m\pm K(|x-h/2|-h/4)$，其中 $0\le x\le h$ 且选取 $m,h$ 使两个剖面都在容许速率范围内。两者同均值，中点分居 $m\mp Kh/4$，说明该界可以达到。

若两站的钟差读数各有至多 $\epsilon$ 的绝对误差，差分估计的中点误差至多 $Kh/4+2\epsilon/h$。当 $K,\epsilon>0$ 且观测范围允许时，取 $h=\sqrt{8\epsilon/K}$ 使这个上界降至 $\sqrt{2K\epsilon}$。正向求平均会把逐点输入的最大误差控制在原界内。反求速率时，两站读数的误差相减再除以 $h$，间距越小，这一项越大。

<a id="route-shell-arc-clock-schedule-hexagram-parity"></a>

**各站的两只钟都给出[相同读数](#route-shell-clock-stations-invisible-speed-orders)时，如何记录速率的先后？** `MODEL` 给每个慢半段、快半段各配一枚在该半段执行一次的双侧门。取卦旋子 $a=(1+i+j+k)/2$ 与 $b=(1+i+j-k)/2$，把慢段、快段分别耦合到 $p\mapsto apa^{-1}$ 和 $p\mapsto bpb^{-1}$。它们都使用同一旋子作左、右卦标号。速率触发门是对实验装置的额外规定。[《量子几何》§38.18 的六十四卦门](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` 乘法给出 $ab=j$ 与 $ba=i$。先慢后快的指针变换是 $i$ 的共轭作用，先快后慢则是 $j$ 的共轭作用。出发前把有向指针置于 $i$，前者使它仍朝 $i$，后者使它转向 $-i$；只记录无向轴时读数相同。连续 $N\ge1$ 段中，设后种次序出现了 $r$ 次，最终指针为 $(-1)^r i$。绕 $i,j$ 的半圈共轭作用可交换且各自平方为恒等，所以给定 $N$，整项终端变换也只依赖 $r$ 的奇偶。末端两种读数各对应 $2^{N-1}$ 条行程。在每一段末记录有向指针，再与上一段末的符号相较，就能读出该段的快慢次序。

<a id="route-shell-arc-clock-schedule-spin-lift"></a>

**[双侧门指针](#route-shell-arc-clock-schedule-hexagram-parity)记录快慢次序的奇偶时，还能推测自旋提升的正负吗？** `MODEL` 各段独立等概率选取先慢后快或先快后慢。为每枚门标定带符号的自旋提升，并提供相干参考以定义提升符号。每段的提升乘数是 $i$ 或 $j$，积为 $Q_N$。末端仅披露其射影类 $\{Q_N,-Q_N\}$ 时，问能以多大概率猜中具体的 $Q_N$。

`ARGUED` 两个可能的射影类各占一半。独立取样给出 $\mathbb E Q_N=((i+j)/2)^N$，因为按次序展开这个幂恰好列出全部 $2^N$ 个词。若 $N=2m\ge2$，两类为 $\{\pm1\},\{\pm k\}$；若 $N=2m+1$，则为 $\{\pm i\},\{\pm j\}$。由 $(i+j)^2=-2$，在偶数段时 $+1$ 与 $-1$ 的概率差为 $(-1)^m2^{-m}$，而两种 $k$ 符号等概率。在奇数段时，两类各自的正负概率差均为 $(-1)^m2^{-m-1}$。每类取较常见的符号，最佳平均正确率为
$$
\frac12+2^{-\lfloor N/2\rfloor-1},\qquad N\ge1 .
$$
一段时为 $1$，两段和三段时均为 $3/4$。普通双侧共轭使 $q$ 与 $-q$ 给出相同的指针变换，只有另行标定的提升及其参考才定义这里要推测的正负。

## D.5.18.6 静止钟与径向雷达标定 {#route-shell-static-calibration}

<a id="route-shell-arc-shell-static-clocks-radar"></a>

**若把极小圆弧体的有理钟速律直接规定为引力红移，如何检验它对应哪种空间几何？** `MODEL` 取 $c=1$ 与单位尺度，在 $0\le r<1$ 上用面积 $4\pi r^2$ 标定各同心壳的半径。设静态球对称线元为 $ds^2=-N(r)^2dt^2+A(r)dr^2+r^2d\Omega^2$，中心钟以 $t$ 计时。规定 $N(r)=\sqrt{1-r^2}$。若 $r=2\nu/(1+\nu^2)$，则壳上相对于中心静止的钟恰有 $\dot\tau=N=(1-\nu^2)/(1+\nu^2)$，取 $0\le\nu<1$。

`ARGUED` 取 $A_0(r)=1$ 或 $A_1(r)=1/(1-r^2)$。两者在每个已标定半径给出同一静止钟速与相同的壳面积，但由中心到壳的径向固有距离分别是 $r$ 与 $\arcsin r$。后一种取 $r=\sin\chi$，空间线元为 $d\chi^2+\sin^2\chi\,d\Omega^2$，前一种的空间切片平坦。令壳即时反射径向光脉冲，在中心用同一只钟测往返时长 $E(r)$。由径向零线元，
$$
E(r)=2\int_0^r\frac{\sqrt{A(u)}}{N(u)}\,du .
$$
在 $\nu=1/2$、即 $r=4/5$ 处，两壳钟速都是 $3/5$，两种回波时长分别为 $2\arcsin(4/5)$ 和 $\log9$。若测得整个回波函数并已知静止钟速律，则 $A(r)=[N(r)E'(r)/2]^2$。壳上钟速给出度规的时间分量，径向光回波另行测出其径向空间分量。本实验指定运动学度规，物质源与引力场方程属于额外的物理问题。

## D.5.18.7 径向与角向数据中的球壳体积和输运 {#route-shell-echo-volume-transport}

<a id="route-shell-shell-finite-echo-volume-blindness"></a>

**若在有限多个已知半径测量[壳上钟速与径向光回波](#route-shell-arc-shell-static-clocks-radar)，两个观测站之间的空间还能怎样变化？** `MODEL` 保持面积半径 $r$ 和静止钟速 $N(r)=\sqrt{1-r^2}$。令 $q(r)=\sqrt{A(r)}/N(r)>0$，中心的往返回波时长为 $E(r)=2\int_0^r q(u)\,du$。在 $0<r<\sqrt{2/3}$ 内取一个没有观测站的开区间 $I$，在其中放入非负、非零且支撑紧含于 $I$ 的光滑函数 $b$。

`ARGUED` 取充分小的 $\eta>0$，把 $q$ 换为 $q_\eta=q+\eta b'$，并令 $A_\eta=(Nq_\eta)^2$。新密度仍为正。回波时间的改动恰为 $2\eta b(r)$，所以所有原有站点的回波均相同，每个半径的静止钟速也相同。若零点相位钟只按这些站点的回波时长取相位，则全谱上逐个零点的相位也一致。可是区间 $I$ 的径向固有厚度和空间体积发生了方向相反的变化：
$$
\Delta\ell=-\eta\int_I N'b\,dr>0,\qquad
\Delta V=-4\pi\eta\int_I (r^2N)'b\,dr<0 .
$$
第一式用到 $N'=-r/N$，第二式用到 $(r^2N)'=r(2-3r^2)/N$。两个式子都来自一次分部积分，边界项为零。相同壳面积、钟速和有限次回波，允许中间的壳层变厚而总体积减少。

<a id="route-shell-shell-radial-angular-sector-holonomy"></a>

**取相同的两个端点，先沿半径再走圆弧，与先走圆弧再沿半径，能否得到同一指针方向？** `MODEL` 在球对称静态空间切片的赤道面取 $0<a<b$。以面积半径 $r$ 和方位角 $\phi$ 为坐标，线元为 $A(r)dr^2+r^2d\phi^2$。从 $(a,0)$ 到 $(b,\theta)$ 的两条路线各转一次直角。观察者在两端都用有向正交标架 $e_r=A^{-1/2}\partial_r,\ e_\phi=r^{-1}\partial_\phi$ 读指针，沿途使用空间 Levi-Civita 平行输运。

`ARGUED` 写 $C(r)=1/\sqrt{A(r)}$。沿径向标架平行，沿圆弧有 $\nabla_{\partial_\phi} e_r=C(r)e_\phi$。因此平行指针相对于该标架的角度沿圆弧改变 $-C(r)\,d\phi$。先走半径的读数减去先走圆弧的读数，所得有向角模 $2\pi$ 为
$$
\sigma(\theta)=\theta [C(a)-C(b)] \pmod {2\pi}.
$$
取 $a=3/5,\ b=4/5,\ \theta=\pi/2$。[相同静止钟速的两种度规](#route-shell-arc-shell-static-clocks-radar)中，平坦空间切片给出零，$A=(1-r^2)^{-1}$ 给出 $\pi/10$。

若[度规扰动](#route-shell-shell-finite-echo-volume-blindness)完全支撑在原有观测站之间，则各站上的 $C$ 相同。在这两种度规下，用径向腿和沿观测壳的圆弧拼成任何有限路线，其总指针转角都相同。因为每一段圆弧只读出所在壳的 $C$，径向腿在这个标架中不累积转角。壳间仍可有不同的径向厚度和体积。

<a id="route-shell-shell-echo-distance-volume-region"></a>

**固定[回波时长](#route-shell-shell-finite-echo-volume-blindness)，再测得壳层的径向厚度，能给体积多紧的界？** `MODEL` 在 $0\le a<b<1$ 的两球壳间，记回波时长差的一半为 $M=\int_a^b q(r)\,dr$。定义无量纲读数 $u=\ell/M$、$w=V/(4\pi M)$。在概率测度 $q(r)\,dr/M$ 下，由 $\sqrt A=Nq$ 与 $r^2=1-N^2$ 得
$$
u=\mathbb E N,\qquad w=\mathbb E f(N),\qquad f(z)=z-z^3 .
$$

`ARGUED` 设 $\alpha=N(b)$，$\beta=N(a)$，用 $H$ 表示连接 $(\alpha,f(\alpha))$ 与 $(\beta,f(\beta))$ 的直线。可达读数的闭包精确为 $\alpha\le u\le\beta$、$H(u)\le w\le f(u)$。上界来自 $f$ 的严格凹性，下界来自其图像高于端点弦。集中于 $N=u$ 的点质量取到上边界，只在两端分配且有相同均值的质量取到下边界。两种测度的凸组合填满其间的竖线段。这些理想测度都能用总质量固定的光滑正密度逼近，实际处处正的密度满足严格不等式。

例如 $a=0,\ b=4/5$ 时，若 $u=4/5$，则 $24/125\le w\le36/125$ 给出极限范围。为在逼近边界时精确保留这个内点均值，可在均值两侧各取相邻的光滑近似，再以正系数调节到指定均值。即使已取得径向厚度，体积还有一段可以量化的余量。

<a id="route-shell-shell-quarter-and-rational-oblique-sector"></a>

**把[正交扇区](#route-shell-shell-radial-angular-sector-holonomy)从四分之一圈加到两次四分之一圈，能读出全部输运系数吗？** `MODEL` 两壳之间有未知实数 $D=C(a)-C(b)$。把孔径角为 $\theta$ 的有向指针差读成单位复数 $z_\theta=\exp(i\theta D)$。四分之一圈与半圈给出的两个端口读数在 $D\mapsto D+4k$ 下同时保持不变，$k\in\mathbb Z$。

`ARGUED` 再选有理单位方向 $(\cos\theta,\sin\theta)=(3/5,4/5)$。若 $\theta/\pi$ 有理，则 $e^{i\theta}$ 是单位根，而 $2\cos\theta=e^{i\theta}+e^{-i\theta}$ 应是有理代数整数，即整数，与 $6/5$ 矛盾。若两组参数给出相同的四分之一圈读数，差必为 $4k$；偏角读数也相同则 $4k\theta\in2\pi\mathbb Z$，故 $k=0$。两种精确孔径读数合起来就能唯一确定实数 $D$。

若四分之一圈读数精确，先验又限定任意两个候选相差 $4k$ 且 $|k|\le K$，$K\ge1$，偏角复读数的候选间距至少为 $2\min_{1\le k\le K}|\sin(2k\theta)|>0$。绝对误差严格小于该下界的一半即可判别。随候选范围无界扩大，整数倍 $2k\theta/\pi$ 可任意接近整数，故没有统一的正间距。选择观测方向能解除精确值的模糊；实际分辨能力还取决于仪器误差与参数范围。

## D.5.18.8 一段与两段象限路线的带符号端点 {#route-shell-signed-quadrants}

<a id="route-shell-orthogonal-signed-endpoint-law"></a>

**从同一点出发，走一个象限和连续走两个象限，能给出完全相同的有向端点分布吗？** `MODEL` 在单位四元数球面从 $1$ 出发，取六个方向 $D=\{\pm i,\pm j,\pm k\}$。单步均匀抽取 $u\in D$，沿最短大圆弧到 $u$。双步先均匀抽 $m\in D$，再从与 $m$ 不同轴的四个方向中均匀抽 $h$，沿 $1\to m\to mh$ 行进。这里的乘法次序是右乘。两段都是象限，在接点 $m$ 的入切向为 $-1$，出切向为 $mh$，二者正交。

`ARGUED` $24$ 个有序选择中，每个有向端点恰有四种来源。事实上，固定 $u$ 后，$m$ 可取与 $u$ 垂直的四个有向坐标轴，而 $h=-mu$ 随之唯一确定。因此两条协议把概率 $1/6$ 赋给完全相同的六个带符号端点。若采用等钟实验的速度与静止等待，两条协议还可共享抵达事件的时刻和随行钟读数。几何路程分别仍是一个与两个象限。若第二步放开转角限制，独立均匀地从全部 $D$ 抽取，则 $+1,-1$ 各得 $1/6$，六个方向各得 $1/9$。与单步分布的总变差变为 $1/3$。

轴的均匀性还有一个必要条件。对始终转直角的双步，若规定第一步、第二步、末端三者的无向轴都有同一边缘分布 $p$，每次行进的三个轴必是 $i,j,k$ 的一个排列。按轴计数再取期望，便有 $3p_i=3p_j=3p_k=1$。这一结论只涉及轴；符号的联合抽取仍由所选协议规定。

<a id="route-shell-native-signed-subdivision-recurrence"></a>

**每次细分后空间标架都均匀，末端的中心符号又会怎样变化？** `MODEL` 每步独立均匀抽取[十二个正代表](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-subdivide-one-law)。商群上的标架从第一步起始终均匀。令 $B_n$ 是 $12^n$ 个有序字中落在正代表与负代表的计数之差。正代表的概率为 $1/2+B_n/(2\cdot12^n)$，其中空字的 $B_0=1$。

`ARGUED` 递推可用整数复核。按 $1,i,j,k$，随后按后三坐标符号的字典序，从 $(-,-,-)$ 到 $(+,+,+)$，列出八个实部为正的半整单位。对这十二项中的 $h$，令 $d_n(h)$ 为末端 $h$ 和 $-h$ 的计数之差。初值 $d_0$ 只在 $1$ 处为一。每遇右乘 $s$ 后 $hs=\varepsilon t$，就在 $d_{n+1}(t)$ 累加 $\varepsilon d_n(h)$。四步直接相乘给出
$$
\begin{aligned}
d_1&=(1,1,1,1,1,1,1,1,1,1,1,1),\\
d_2&=(6,2,2,2,-2,2,2,6,2,6,6,10),\\
d_3&=(32,24,24,24,-24,0,0,24,0,24,24,48),\\
d_4&=8d_3-12d_2-16d_1-112d_0 .
\end{aligned}
$$
同一个线性更新作用于最后一式，可将这个递推推到所有后续步数。分量求和即得 $B_n$，前四值为 $1,12,44,200$。第六步 $B_6=-3776$，正代表概率第一次低于一半。特征多项式为 $(x^2-10x+28)(x^2+2x+4)$。初值不满足第二个二阶因子单独给出的递推，故模长 $\sqrt{28}$ 的共轭根确有贡献。于是 $|B_n/(2\cdot12^n)|^{1/n}$ 的上极限是 $\sqrt7/6$。这是此符号读数在连续独立细分下的精确渐近衰减率。

<a id="route-shell-orthogonal-spin-unknown-endpoint"></a>

**若[单象限与双象限](#route-shell-orthogonal-signed-endpoint-law)给出相同的有向端点，还能用一个自旋辨认本次走了哪条路线吗？** `MODEL` 令两种路线先验各半。自旋在出发前制备，末端 $u$ 在抵达后公布，中途点隐藏。对每个已知 $u$，用直达路线的逆输运校准末端标架。取空间平行输运的自旋提升。在 $u=i$ 的试次中，折线的四种中途点等概率，其相对回转绕 $\pm j,\pm k$ 轴各转直角。对四种旋子作用取平均，所得通道为
$$
\mathcal E_i(\rho)=\tfrac12\rho+\tfrac14\sigma_j\rho\sigma_j+\tfrac14\sigma_k\rho\sigma_k .
$$
直达路线给出恒等通道。其余端点由坐标置换得到对应通道。

`ARGUED` 若只能制备一份单自旋，取其单位 Bloch 向量 $r$。对 $u=i$，折线将它送至 $(0,r_j/2,r_k/2)$，最优二元测量的成功率为 $1/2+\sqrt{1+3r_i^2}/8$。对三个端点轴取平均。由平方根的凹性和 $r_i^2+r_j^2+r_k^2=1$，最优平均成功率为 $1/2+\sqrt2/8$，可由体对角线方向的自旋达到。混合初态不能提高此上界。

若另外保存一个不随路线行进的参考比特，可在出发处制备最大纠缠对。直达后两比特仍在原 Bell 态；折线中恒等分量占 $1/2$，两种非恒等 Pauli 分量把状态送至与原态正交的 Bell 态。因此投影到原 Bell 态及其正交补，等先验下成功率为 $3/4$。任何制备都受折线中那一半恒等分量所限，故此值最优。两种成功率的差来自一个可保留的量子参考，及端点只能在制备后获知这一条件。

<a id="route-shell-orthogonal-literal-one-fixed-pointer"></a>

**出发前固定一根空间指针，能在所有终点辨认[单象限和双象限](#route-shell-orthogonal-signed-endpoint-law)吗？** `MODEL` 令指针初向为单位向量 $a=(a_i,a_j,a_k)$，沿路线作圆球 Levi-Civita 平行输运。抵达后公布有向端点 $u$，以直达路线在该处的指针为参照。若实际经过隐藏中点 $m$，两路线的相对输运是绕 $n=u\times m$ 的四分之一转。指针与参照的内积为 $(a\cdot n)^2$；直达时该内积恒为一。

`ARGUED` 在所有可能的 $u,m$ 上，转轴 $n$ 遍历三个无向坐标轴。故折线与直达的最小指针夹角是 $\arccos(\max_\ell a_\ell^2)$。三个分量的平方和为一，其最大值至少为 $1/3$。体对角线使最小可见夹角达到 $\arccos(1/3)$。如果每次内积读数的绝对误差至多 $\eta$，对体对角线，直达与折线的读数区间对所有终点都分离，恰当 $\eta<1/3$；取等时两区间共享中点 $2/3$。若指针沿某个坐标轴，随机折线有 $1/3$ 的概率绕这根轴转动，此时读数和直达完全相同。

当仪器要求单位向量的三个坐标皆为有理数时，可取 $(1,2,2)/3$，保证折线内积至多 $4/9$。实单位球上的最优值要使三个坐标的绝对值均为 $1/\sqrt3$，有理单位指针可以逼近这一取向。若装置只须登记一条直线，整数坐标 $[1:1:1]$ 已精确给出最优方向。

## D.5.18.9 分段后的指针读数与零点钟 {#route-shell-pointer-and-zero-contrast}

<a id="route-shell-arc-native-best-sign-section"></a>

**能否重新约定每个四面体空间旋转的正负代表，使一次与两次抽取在带符号端点上也等价？** `MODEL` 对群 $G=2T$ 到 $A_4$ 的二重覆盖，给十二个空间旋转各选一个带符号提升，要求恒等旋转的代表是 $+1$。每步从选出的十二个代表中独立均匀抽取。两步的空间端点始终均匀。令 $D$ 为 $144$ 个有序乘积中落在所选代表集合之外的个数。一份代表最多得到十二个有序乘积，因此单步与双步带符号端点分布的总变差恰为 $D/144$。

`ARGUED` 用 $1,i,j,k$ 加八个实部为正的半整单位作为初始代表 $q_0,\dots,q_{11}$，后三坐标按符号的字典序排列。先由四元数乘法记下 $q_iq_j=(-1)^{c_{ij}}q_{t_{ij}}$。任意规范化选择可写成 $(-1)^{e_i}q_i$，其中 $e_0=0$。因此
$$
D(e)=\sum_{i,j}\big[(e_i+e_j+e_{t_{ij}}+c_{ij})\bmod 2\big].
$$
对整数 $0$ 到 $2047$，依次以它的十一位二进制数字取 $e_1,\ldots,e_{11}$，所得完整计数为
$$
\begin{array}{c|rrrrrrr}
D&50&54&58&62&66&70&74\\\hline
\text{选择数}&40&168&312&848&600&72&8
\end{array}
$$
故最小总变差是 $25/72$，最大是 $37/72$。全部 $e_i=0$ 达到最小值。相应地，即使观察者能为每个空间方向自由选定提升，这个规范化的逐步独立抽取实验仍留下正的带符号差异。

<a id="route-shell-arc-literal-pointer-prime-gains"></a>

**能否把[单、双象限实验](#route-shell-orthogonal-signed-endpoint-law)的指针读数接入零点钟，并从中重建初始方向？** `MODEL` 初始单位指针为 $r$，末端同已知直达参照比较。对折线路线，随机相对转轴在三个无向坐标轴中均匀选取。以 $d_a=1-r_a^2$ 表示绕轴 $a$ 时指针内积相对一的损失。给读出装置输入该损失。以书中[经典临界线声明](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)的带符号零点纵坐标为 $\Gamma$，按重数取概率 $(1+\gamma^2)^{-1}/Z$。设 $F(t)=\mathbb E\cos(\Gamma t)$，两条相干通道共用同一次抽样。折线在增益 $g$ 上的理想暗端概率为
$$
P(g)=\tfrac16\sum_{a=i,j,k}[1-F(gd_a)] .
$$
直接路线有 $d=0$，故暗端概率恒为零。相位耦合由装置施加。

`ARGUED` 若 $d_{\max}$ 是最大非零损失，恰出现 $s$ 次，则第一个正增益折点在 $g_*=\log2/d_{\max}$。因为每一非零通道的[第一个素数幂折点](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)均来自素数二，且各通道斜率跳跃同号，在这里有
$$
P'(g_*+)-P'(g_*-)
=-\frac{s\,d_{\max}\log2}{6Z\sqrt2}.
$$
位置给出 $d_{\max}$，幅度给出重数 $s$。从全曲线扣除这些通道的已知贡献，包含其所有后续素数幂折点，再对余项重复。用已知的通道总数三补齐零损失，即恢复三个 $r_a^2$ 的无标号集合。

若保留末端轴标签，则给定 $u=i$ 的折线只会绕另外两根轴相对转动，各占一半；同理可测其余两种条件曲线。三条带标签的曲线成对相加并减去第三条，即可分离各轴通道。这一操作保留了轴的名字。分量的符号仍在平方时消失。有限零点表会把上述折点平滑化，实际反演还需要谱尾与斜率误差的控制。

<a id="route-shell-orthogonal-spin-repeated-clocks"></a>

**用 $k$ 次独立的行程，可以把[单次自旋读数](#route-shell-orthogonal-spin-unknown-endpoint)改善到什么程度？** `MODEL` 整个实验固定使用直达方案或折行方案，两种方案先验各半。每次重新等概率抽取有向终点，折行时再重抽中点。探针先制备，到达后才按公开的终点校准直达输运的逆变换。

`ARGUED` 每次发送一对贝尔态粒子中的一颗，另一颗留作参考。折行通道以 $1/2$ 的权重保留原贝尔态，另外两个泡利分量都把它送到正交态。若任一次出现正交结果就判折行，全程未出现就判直达。正确率为 $1-2^{-(k+1)}$。任意多次自适应量子策略都受同一个上界约束，因为折行通道在每次都有权重 $1/2$ 的完整直达分量，含公开终点；连续 $k$ 次抽中这个分量会复制直达方案的全部读数。

若每次只能重新制备一颗自旋，跨次仅保留经典记录，并要求直达时绝不误报，那么折行时触发报告的最大概率为 $1-(2/3)^k$。给定当前纯态及其布洛赫向量 $r$，终点轴为 $a$ 时，投影到直达态的正交态会以 $(1+r_a^2)/4$ 的概率辨认折行。对独立新抽的终点平均得 $1/3$。任意在直达态上概率为零的测量效应都受该正交投影控制。在直达仍可能的每段历史上重用这一界，便得到至少 $(2/3)^k$ 的漏检率；每次实际做该投影就取到等号。

<a id="route-shell-arc-native-unread-two-step-signs"></a>

**若观察者只漏掉一些中途读数，带符号的末端还能恢复多少？** `MODEL` 每步在[十二个正代表](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-subdivide-one-law)中独立均匀抽取，按行进顺序右乘，起点为 $1$。观测仪只读空间标架，即将 $g,-g$ 视为同一点。若每个中间标架都保存，相邻读数 $a,b$ 给出商群增量 $a^{-1}b$，按既定规则选取其唯一正代表，逐步相乘即可恢复完整符号。

`ARGUED` 现只删去两步之间的一个标架，仍保留该段首尾。给定该段的商群乘积 $h$，有 $12$ 对等概率的增量可选。记 $c_h$ 为其中乘积等于 $h$ 的正代表的对数。四元数乘法给出下表，其列按 $c_h$ 分组：
$$
\begin{array}{c|rrrr}c_h&5&7&9&11\\\hline
\#\{h\}&1&6&4&1
\end{array}
$$
每个 $h$ 等概率，故最佳猜符号的成功率是 $\sum_h\max(c_h,12-c_h)/144=2/3$。即使只漏掉一次中途读数，端点标架也不能逐次确定符号。

若有 $k$ 对互不重叠的双步段各漏去中点，其余边界都读出，则给定边界增量 $h_j$ 后，各段符号条件独立。相对于各正代表乘积的参考符号，末端的条件符号均值为 $\prod_{j=1}^{k}\frac{2c_{h_j}-12}{12}$。由表可知单段条件均值的绝对值平均为 $1/3$，而互不相交的商群增量独立。于是最佳末端符号猜测率精确为 $(1+3^{-k})/2$。这一数值使用已知的逐步取样规则，描述的是删除中途记录给观察者造成的信息损失。

## D.5.18.10 钟时分布与素数幂切口 {#route-shell-clock-profiles-and-prime-cuts}

<a id="route-shell-minimal-arc-time-profile"></a>

**固定一条空间圆弧，同时出发、同时经过弧长中点、同时到达，两只随行钟能差多少？** `MODEL` 在静态直积时空中取 $c=1$，令紧致圆球面上的一段定向圆弧长为 $1$。两只钟共用外部时长 $T=5/3$。钟甲全程以速率 $3/5$ 行走。钟乙在行走时使用速率 $4/5$，在弧长的四分之一和四分之三处各停 $5/24$。两钟都在 $t=5/6$ 经过弧长中点，并在 $t=5/3$ 首次抵达终点，当场对表。

`ARGUED` 按 $d\tau=dt\sqrt{1-v^2}$，甲的读数为 $(5/3)(4/5)=4/3$，乙的读数为 $5/12+(5/4)(3/5)=7/6$。两钟相差 $1/6$。圆弧的像、最大横向半径与三个共同事件都已固定。一般地，固定时长 $T$ 与无折返弧长 $L<T$，由 $v\mapsto\sqrt{1-v^2}$ 的严格凹性，
$$
\int_0^T\sqrt{1-v(t)^2}\,dt\ \le\ \sqrt{T^2-L^2}.
$$
等号要求速率几乎处处恒定。把横向半径 $R(\nu)$ 与钟速放入同一单位圆恒等式之前，需要给出把半径换算成相对于指定观察者的速率的物理定律。若再令相位与固有时成正比，比例常数和干涉读出同样属于仪器模型。

<a id="route-shell-arc-omitted-midpoints-prime-corner"></a>

**能否用首个素数折点测出遗漏中途观测后的符号偏差？** `MODEL` 在[缺失中点的旋子实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-native-unread-two-step-signs)中，给定 $k\ge1$ 段边界增量。以已知正代表的有序乘积为参考，记真实符号相对于参考的均值为 $B$。负号概率是 $(1-B)/2$。在每次制备中，用保留的带符号寄存器给正、负两种结果分别施加零延迟与已标定的延迟 $d>0$。用独立抽取、两臂共用的零点纵坐标来读此延迟。按书中[经典临界线声明](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)，给每个带符号纵坐标 $\gamma$ 按重数赋权 $1/[Z(1+\gamma^2)]$，写 $F(u)=\mathbb E\cos(\Gamma u)$。平衡合束器在增益 $t$ 的暗端概率是
$$
D(t)=\tfrac14(1-B)[1-F(dt)] .
$$

`ARGUED` 由[素数幂处的导数跳跃](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)，首个正折点在 $t=\log2/d$。令 $\beta=d\log2/(2Z\sqrt2)$，则斜率的右极限减左极限为 $J=-\beta(1-B)/2$。折点位置标定延迟，折点幅度给出 $B=1+2J/\beta$。该偏差相对于指定的有向参考；实际带符号寄存器承担了选择延迟的作用。

给定一段边界时，其符号均值可取 $-1/6,1/6,3/6,5/6$。$k$ 段的 $B$ 是这些数的乘积。任意两个不同的 $B$ 都是不同的奇整数除以 $6^k$，因而相距至少 $2/6^k$；取相反符号的 $1/6^k$ 可达到此界。若要仅从一次带误差的折点幅度估计统一辨认所有这些条件均值，绝对误差界须严格小于 $\beta/(2\cdot6^k)$。达到此界时，两种相邻幅度的误差区间已包含同一中点。

## D.5.18.11 圆三球上的等钟极点路线与旋子输运 {#route-shell-antipodal-clock-and-spin}

<a id="route-shell-round-shell-one-two-orthogonal-same-clocks"></a>

**能否在同一个紧致三维球面上实际画出一次与两次正交转弯，使两路同长、同钟，末端的普通指针也重合？** `MODEL` 在单位 $S^3$ 内取全测地的单位 $S^2$，用余纬 $\chi$ 与经度 $\phi$ 表示。允许走经线和纬线圆弧，接点处连续进行空间平行输运。取
$$
c=\arcsin(3/5),\qquad b=\pi-\arcsin(4/5),\qquad a=c+\pi/7,\qquad \theta=10\pi/7 .
$$
有 $0<c<a<b<\pi$。两路从 $(a,0)$ 出发，以 $(b,\theta)$ 为终点。甲沿经线走到 $b$，再沿纬线扫过 $\theta$，只转一个直角。乙先反向沿经线走到 $c$，再沿纬线扫过 $\theta$，最后沿经线走到 $b$，共转两个直角。两路的初始速度方向可以区分它们。

`ARGUED` 甲的长度是 $b-a+(4/5)\theta$，乙的长度是 $a-c+(3/5)\theta+b-c$，两式都等于 $L=b-c+\pi$。在时间与圆球空间的超静态直积模型内，两路均以 $3/5$ 的速率行进，光速取一，则两只钟同时在 $T=5L/3$ 抵达，固有时同为 $4L/3$。每个只耦合这项固有时的相同零点相位读数也相等。

平行指针沿经线相对极坐标正交标架的转角为零，沿一条纬线则为 $-\cos\chi\,d\phi$。甲减乙的累计转角为 $\theta(\cos c-\cos b)=2\pi$，故有向量标架的整个末端输运相同。此 $S^2$ 在 $S^3$ 内的单位法向沿两路也平行。在覆盖这两路的同一极坐标片上连续提升到自旋标架，一圈的差给出相对符号 $-1$。相干支路参考可测这个符号。这里规定了圆弧、共同速率、接点不额外旋转指针和自旋读出；所得等价精确到指定的观测量。

<a id="route-shell-round-shell-equal-route-aperture-cut"></a>

**[一次和两次直角转弯的等时算例](#route-shell-round-shell-one-two-orthogonal-same-clocks)可以把纬线圆弧扫过的角度缩到半圈以内吗？** `MODEL` 沿用同一走法，让两纬线的余纬 $c,b$ 满足 $0<c<b<\pi$、$c+b<\pi$，所以 $\sin b>\sin c$。两路从余纬 $a\in(c,b)$ 出发，纬线正向扫角为 $\theta$。`ARGUED` 等长与末端有向量输运相等分别要求
$$
2(a-c)=\theta(\sin b-\sin c),\qquad
\theta(\cos c-\cos b)=2\pi k .
$$
因为 $\theta>0$ 且 $\cos c>\cos b$，$k$ 必为正整数。两个等式确定 $\theta_k=2\pi k/(\cos c-\cos b)$ 与 $a_k=c+\pi k\cot((b+c)/2)$。因此恰好在 $k<(b-c)\tan((b+c)/2)/\pi$ 时存在这种非退化路线，选用同一速率即同钟。连续自旋提升的相对符号为 $(-1)^k$。

若纬线扫角小于一整圈，另须 $k<\cos c-\cos b<2$，所以只能取 $k=1$，且两纬线须跨越赤道。若把扫角再限为 $\theta\le\pi$，任何容许的余纬都满足 $\theta(\cos c-\cos b)<2\pi$，于是这族路线无法同时满足等长与末端输运相同。允许任意多圈时，可保持 $b-c$ 固定而使 $b+c$ 从下方趋近 $\pi$，这时可实现的整数 $k$ 数目无界。

<a id="route-shell-antipodes-great-arc-right-join-classification"></a>

**若把过去极点和未来极点指定为 $S^3$ 上的对径点，圆弧的选取怎样改变[一次与两次转弯的比较](#route-shell-round-shell-one-two-orthogonal-same-clocks)？** `MODEL` 令两极为 $p,-p$，规定每一段都走长度严格介于 $0$ 与 $\pi$ 的短大圆弧。“正交”指接点处的两条切线正交，另允许用一个平滑的大圆半圈作基准路线。

`ARGUED` 一次直角转弯的路线 $p\to u\to-p$ 不存在。两段同在由 $p,u$ 张成的二维平面与球面的交圆上，到达和离开 $u$ 的切线重合。对于两次直角转弯，写成 $p\to u\to v\to-p$，并令 $x=p\cdot u,\ y=u\cdot v,\ z=p\cdot v$。在 $u$ 处把 $p,v$ 投到球面切空间，两投影正交给出 $z=xy$。同理，在 $v$ 处得到 $x=yz$。中段非退化意味着 $|y|<1$，从而 $x=z=0$。反过来，任选赤道 $p^\perp\cap S^3$ 上两点 $u,v$，只要它们既不重合也不对径，就能给出两个直角。两外段的长度都为 $\pi/2$，全长为 $\pi+\arccos(u\cdot v)$。因此从极点到极点的提问既要指定能走哪些弧，也要区分“走过一个象限”和“在接点转一个直角”。

<a id="route-shell-antipodes-right-joins-bisector-spin"></a>

**[赤道上的两个正交接点](#route-shell-antipodes-great-arc-right-join-classification)能让末端指针看起来恰好走过了哪一条直达半圈？** `MODEL` 沿用 $p\to u\to v\to-p$，令 $w=(u+v)/\|u+v\|$。在环境四维空间中，两极的切空间都是 $p^\perp$。经赤道点 $w$ 直达的半圈把 $w$ 送到 $-w$，固定与它垂直的切向量，故它的输运写成 $H_w x=x-2(w\cdot x)w$。

`ARGUED` 在折行路线上，初始切向量 $u$ 先变为 $-p$，在中间赤道大圆弧上保持 $-p$，最后变为 $-v$。另取 $y=u\cdot v$，切向量 $(v-yu)/\sqrt{1-y^2}$ 在中段沿切线输运至 $(yv-u)/\sqrt{1-y^2}$，在首尾两段均不变。垂直于 $\operatorname{span}(p,u,v)$ 的向量也全程平行不变。将两极的切空间用同一个环境坐标表示，沿每条路线的输运行列式都是 $-1$，因为两个端点的外法向相反，而内禀输运保持定向。折行路线在 $\operatorname{span}(u,v)$ 上因而是一个把 $u$ 送到 $-v$ 的反射，正是 $H_w$。末端普通标架只把直达半圈限定到 $w,-w$ 两种选择。

若实验有带符号的相干自旋参考，把中段连续缩短到 $v=u$，折行路线与经 $w=u$ 的直达路线重合。沿此连续变形，两种普通标架的输运一直相同，故相对自旋提升恒为 $+1$。换作经 $-w$ 的直达参考，相对符号是 $-1$：在单位四元数对应的左平移标架中，取 $p=1$，沿 $\exp(tw)$ 的切向量输运相对标架绕 $w$ 旋转 $-t$，半圈的自旋因子为 $\exp(-\pi w/2)$；换成 $-w$ 得其负值。例取 $u=i,\ v=(7i+24j)/25$，正向平分点 $w=(4i+3j)/5$ 也有有理坐标。各类指针能读出的区别由此可以逐项计算，折行全长仍比直达半圈多一个赤道弧长。

<a id="route-shell-pole-clock-spin-circle-of-routes"></a>

**知道[极点间的末端输运](#route-shell-antipodes-right-joins-bisector-spin)，再加入零点钟，能恢复两个赤道接点吗？** `MODEL` 末端普通标架先确定平分轴 $\{\pm w\}$，任选一端 $w_0$ 作直达半圈的参考。记 $\sigma=+1$ 表示真实的有向平分点是 $w_0$，另一端对应 $\sigma=-1$。在超静态直积模型中，两路同速 $3/5$，折行比直达多走中段大圆弧 $\beta\in(0,\pi)$，所以两路首次抵达的固有时差为 $D=4\beta/3$。相干存储两次读数，补偿抵达时差，再使带符号的自旋与相位支路合束。每次两路共用一个零点纵坐标 $\gamma$，在带重数的正负零点上按 $1/[Z(1+\gamma^2)]$ 抽取，令 $F(t)=\mathbb E\cos(\gamma t)$。[上游冻结的经典 RH 声明](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` 暗端口曲线为 $P(g)=[1-\sigma F(gD)]/2$。零增益的读数确定 $\sigma$，从而选定 $w$。由[显式公式的首个素数折点](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)，全谱曲线的第一个正增益折点在 $g_*=3\log2/(4\beta)$，导数跃量为 $-\sigma\,2\beta\log2/(3Z\sqrt2)$。折点位置确定 $\beta$。由此，给出全部末端读数的有序接点对恰为
$$
u=\cos(\beta/2)w+\sin(\beta/2)h,\qquad
v=\cos(\beta/2)w-\sin(\beta/2)h,\qquad h\in p^\perp\cap w^\perp,\quad \|h\|=1 .
$$
这个平面里的单位圆就是保留下来的自由度。测量 $u$ 在平面内两个已标定正交方向上的分量，就能恢复 $h$。只测一个分量时，一般还剩一对镜像路线。有限零点表会把上面用于反演的尖点平滑掉。

<a id="route-shell-pole-circle-four-coherent-memory-copies"></a>

**在[极点间尚未确定的方向圆](#route-shell-pole-clock-spin-circle-of-routes)上，观察者需要保留几份方向记忆？** `MODEL` 取 $p=1,\ w=i$，令 $u=(4i+3h)/5,\ v=(4i-3h)/5$，其中 $h=(\cos\phi)j+(\sin\phi)k$。第一种制备等概率选择 $\phi=0,\pi/2,\pi,3\pi/2$，第二种把四个方向都转过 $\theta$，其中 $(\cos\theta,\sin\theta)=(3/5,4/5)$。八个方向互异且坐标有理。两种制备的末端输运、固有时和只耦合固有时的零点钟相同。给已选定的同一经典方向制备 $n$ 份记忆，各为 $|\phi\rangle=(|0\rangle+e^{i\phi}|1\rangle)/\sqrt2$。两种制备先验各半。

`ARGUED` 在计算基底中，$n$ 份记忆的密度矩阵元包含 $e^{i(k-\ell)\phi}$，其中 $k,\ell$ 是两基向量的激发数。四向平均只留下 $4\mid k-\ell$ 的项。$n\le3$ 时便只余 $k=\ell$，两种制备的密度矩阵相同。$n=4$ 时，二者之差只含 $|0000\rangle\langle1111|$ 及其共轭项，单个系数的模为 $|1-e^{4i\theta}|/16$。这个二阶厄米块的本征值正负对称，以最优二元测量读取四份记忆，正确率为
$$
\frac12+\frac{|1-e^{4i\theta}|}{32}=\frac{14}{25}.
$$
若每制备一份记忆前都独立重抽方向，则两种模型都给出 $(I/2)^{\otimes n}$，任意份数的最佳正确率均为 $1/2$。四份读数的差别来自它们共享同一次路径选择。

<a id="route-shell-pole-circle-memory-error-exponent"></a>

**把[同一个中点方向的四份记忆](#route-shell-pole-circle-four-coherent-memory-copies)推广到任意 $n$ 份，误判概率会怎样变化？** `MODEL` 仍比较原来的四个等概率方向与整体转过 $\theta$ 的四个方向，共享一次方向抽取并允许对全部记忆作联合测量。依激发数 $k$ 模四分块，记
$$
p_r=2^{-n}\sum_{k\equiv r(4)}\binom nk,\qquad
b_r=2^{-n}\sum_{k\equiv r(4)}\binom nk e^{ik\theta},\qquad 0\le r<4,
$$
其中各和取 $0\le k\le n$。`ARGUED` 每块内两种制备各为一个秩至多一的正算子，向量范数平方均为 $p_r$，向量内积为 $b_r$（至多相差复共轭）。它们的差的迹范数为 $2\sqrt{p_r^2-|b_r|^2}$，所以等先验最优正确率为 $P_n=1/2+(1/2)\sum_r\sqrt{p_r^2-|b_r|^2}$。

四次单位根滤波给 $b_r=(1/4)\sum_{\ell=0}^3 i^{-r\ell}[(1+i^\ell e^{i\theta})/2]^n$。四个括号的模平方依次为 $4/5,1/10,1/5,9/10$。唯一最大项给出 $|b_r|\sim(1/4)(9/10)^{n/2}$，且 $p_r\to1/4$。将 $p_r-\sqrt{p_r^2-|b_r|^2}$ 写成 $|b_r|^2/(p_r+\sqrt{p_r^2-|b_r|^2})$ 再求和，便得
$$
1-P_n\sim \tfrac14(9/10)^n .
$$
这里增长的是对同一条已选行程制备的记忆数。路线的终点和两种钟的读数在两套方向制备下仍然相同。

<a id="route-shell-round-one-two-join-detuning-first-prime"></a>

**[一次与两次正交转弯恰好等钟](#route-shell-round-shell-one-two-orthogonal-same-clocks)时，零点相位钟能测出多小的偏离？** `MODEL` 固定两条纬线 $c=\arcsin(3/5)$、$b=\pi-\arcsin(4/5)$ 与扫角 $10\pi/7$。因两反正弦互余，有 $b-c=\pi/2$。当出发余纬为 $a_0=c+\pi/7$，两路长度均为 $3\pi/2$；以 $3/5$ 同速行走，共同的抵达时刻为 $5\pi/2$，固有时为 $2\pi$。现把两路的共同起点改到 $a=a_0+\xi$，保留 $c<a<b$。在每次实验内，两路仍共用起终点。

`ARGUED` 甲减乙的弧长变化为 $-2\xi$，因此固有时差为 $-8\xi/3$。纬线及扫角保持原值，所以普通标架输运仍相同，相对自旋符号恒为 $-1$。用相干参考存储首次抵达的读数、补偿抵达时差，在两路共享一个带权正负零点抽样且其余相位已校准的模型中，令 $F(t)=\mathbb E\cos(\gamma t)$、$D=8|\xi|/3$。相对于正号参考的暗端口现在给出 $P(g)=[1+F(gD)]/2$。恰好等钟时它在所有增益上都全亮；当 $\xi\ne0$，由[显式公式的素数二折点](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)得到
$$
g_*=\frac{3\log2}{8|\xi|},\qquad P'(g_*+)-P'(g_*-)=\frac{4|\xi|\log2}{3Z\sqrt2}.
$$
故只在开区间 $0<g<G$ 找折点时，$|\xi|\le3\log2/(8G)$ 内的偏离均不出现首个素数跳变。这个界针对全谱模型的折点观测。在有限精度实验中，还要计算截断误差与增益分辨率。

## D.5.18.12 极点间等钟路线的中点记录 {#route-shell-midpoint-transport-and-memory}

<a id="route-shell-poles-equal-clock-midpoint-transport"></a>

**两路若从同一极点出发，在赤道相遇后又在对极相遇，两次相遇时所有固有时相位都相同，中途还能测出什么？** `MODEL` 在单位 $S^3$ 与时间的超静态直积内，令 $p=1,\ u=i,\ v=j,\ w=(i+j)/\sqrt2$。折行路 $p\to u\to v\to-p$ 以 $3/5$ 的恒速走三段四分之一大圆弧，中间有两个直角接点。直达路走经 $w$ 的平滑大圆半圈，以 $4/5$ 的速率移动，并在距起点弧长 $\pi/4$ 和 $3\pi/4$ 处各停留 $5\pi/8$。光速取一，指针在移动时作空间平行输运，停留和转角都不另加旋转。

`ARGUED` 折行路的赤道中段以 $w$ 为中点。两钟都在 $t=5\pi/4$ 首次到达 $w$，其固有时都是 $\pi$：折行钟按 $4/5$ 的钟速积累，直达钟的前半程累计 $3\pi/8+5\pi/8$。随后两钟在 $t=5\pi/2$ 首次到达 $-p$，固有时同为 $2\pi$。每个只与固有时耦合的零点钟，因而在这两次共同事件上逐频相等。末端任意有向指针与带相干参考的自旋也相同，因为 $w$ 是[正向平分点](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-antipodes-right-joins-bisector-spin)。

但在共同赤道事件 $w$，直达前半程的参考与折行前半程围成球面三角形 $p,u,w$。它的三个内角为 $\pi/4,\pi/2,\pi/2$，所以单位球上的平行输运转角相差 $\pi/4$。在该三角形的切平面内放一根指针，就能在两钟完全一致的时刻分出走法。后半程的反向转角使这项差异在终点抵消。

<a id="route-shell-pole-midpoint-clock-speed-threshold"></a>

**在[赤道与对极都对表](#route-shell-poles-equal-clock-midpoint-transport)的实验中，加上速限后还能容许多大的赤道绕行？** `MODEL` 令折行路长 $L=\pi+\beta$，$0<\beta<\pi$，折行速率恒为 $3/5$。直达半圈长 $\pi$，允许向前行进并停留，最高速率为 $V<1$。对折行钟，坐标时长与固有时之差为 $L/3$。设 $q(v)=v/(1+\sqrt{1-v^2})$，则直达路上相应的钟差为 $\int q(v)\,d\ell$，至多 $\pi q(V)$。

`ARGUED` 必要条件 $q(V)\ge L/(3\pi)$ 也足够让两钟在中点 $w$ 和终点都同时首次到达，并在两处各有相等的固有时。取 $x=L/\pi,\ q=x/3$，令直达钟移动时速率恒为 $v_q=2q/(1+q^2)$。折行路的总坐标时长为 $5L/3$，让直达钟在四分之一及四分之三弧长处均分以下等待时间：
$$
W=\frac{5L}{3}-\frac{\pi}{v_q}=\frac{3\pi}{2}(x-x^{-1}) .
$$
每半程的抵达时刻由对称性相等，钟差都是 $L/6$，故两处的固有时也对齐。最小速限恰为 $v_q$。若取 $V=4/5$，容许的绕行条件正是 $\beta\le\pi/2$，等号由上述安排达到。若要覆盖全部 $0<\beta<\pi$，则须 $V\ge12/13$。这些界来自折行钟的指定速率和允许等待的直达钟。

<a id="route-shell-pole-midpoint-pointer-reconstructs-waypoints"></a>

**在[赤道相遇后又在终点同钟的实验](#route-shell-poles-equal-clock-midpoint-transport)里，一个中途读数能恢复多少路线？** `MODEL` 在单位三维球面上令 $\alpha=\beta/2\in(0,\pi/2)$，取相互正交的单位向量 $w,h\in p^\perp$。两个赤道接点为 $u=\cos\alpha\,w+\sin\alpha\,h$ 与 $v=\cos\alpha\,w-\sin\alpha\,h$。折行路线从 $p$ 经 $u$ 到中段的中点 $w$，然后再经 $v$ 到 $-p$。把沿 $p\to u\to w$ 的空间平行输运记作 $B$，沿直达大圆弧 $p\to w$ 的输运记作 $D$。用已知直达参考将中途读数还原到出发标架，即测 $R=D^{-1}B$。

`ARGUED` 指向 $u$ 的初始向量沿第一象限变到 $-p$，再沿赤道保持 $-p$，故 $Bu=-p=Dw$。$R$ 固定垂直于 $w,h$ 的那条法线并保持定向，所以在有序平面 $(w,h)$ 中恰好旋转 $-\alpha$。若出发时只布置一根朝 $w$ 的有向指针，则它的校准读数正好是第二个接点：
$$
y=Rw=\cos\alpha\,w-\sin\alpha\,h=v,\qquad
u=2(w\cdot y)w-y,\qquad \beta=2\arccos(w\cdot y).
$$
读者可以把 $\beta$ 当作未知量。这个完整三分量的中途读数确定整对有序接点；在对极才对两套标架作同样的比较，则会失去中间赤道方向。这项推导采用可读取方向的普通指针和已标定的有向平分点 $w$。

<a id="route-shell-pole-midpoint-pointer-angular-resolution"></a>

**给[中途指针](#route-shell-pole-midpoint-pointer-reconstructs-waypoints)一个有限精度，两个路点会被放大多少误差？** `MODEL` 标定 $w$，先固定 $\alpha=\beta/2\in(0,\pi/2)$。准备指向 $w$ 的单位向量，容许校准读数 $y$ 有至多 $\epsilon$ 的环境欧氏误差，仪器的三分量报告值可偏离单位球。第二接点直接估计为报告值，第一接点估计为 $2(w\cdot y)w-y$。后者是正交线性变换，所以两路点的误差都至多为 $\epsilon$。

`ARGUED` 若要求恢复的是单位横向方向 $h$，方位夹角 $\delta\in[0,\pi]$ 的两条路线在指针上的弦距为 $2\sin\alpha\sin(\delta/2)$。两个半径 $\epsilon$ 的闭误差球相交当且仅当此弦距至多为 $2\epsilon$。因此可能给出同一报告的最大方位差为 $2\arcsin(\min\{1,\epsilon/\sin\alpha\})$。当绕行角趋向零时，接点自身仍能按原精度估计，横向单位方向却会逐渐难以辨认。

还可在出发前比较不同的指针制备。对于同一未预告方向的两种相反顺序 $h,-h$，任意单位初态 $r$ 的中途读数相距 $2\sin\alpha\sqrt{(r\cdot w)^2+(r\cdot h)^2}$。在 $w^\perp$ 的横向平面里可选 $h$ 垂直于 $r$ 的横向投影，故最小间距为 $2\sin\alpha|r\cdot w|$。仅 $r=\pm w$ 使这一保证达到 $2\sin\alpha$。

<a id="route-shell-pole-midpoint-spin-two-passes"></a>

**把[有向中途指针](#route-shell-pole-midpoint-pointer-reconstructs-waypoints)换成一颗自旋，单次测量辨认相反接点顺序的概率有多大？** `MODEL` 两种等先验制备分别选 $h$ 和 $-h$，以标号 $h$ 定义两种答案。测量时可用这一标号，出发时只须知道 $w$。两种相对于直达参考校准后的中途输运互逆，在平面 $(w,h)$ 中各转 $\mp\alpha$，$\alpha=\beta/2$。

`ARGUED` 制备布洛赫向量为 $w$ 的纯自旋。到达后的两个纯态的布洛赫夹角为 $2\alpha$，故态内积的模为 $\cos\alpha$，最优等先验判别率为 $(1+\sin\alpha)/2$。相对幺正的两个本征值为 $e^{\pm i\alpha}$。对任意输入及保留的辅助量子系统，纯化后两输出态的内积是这两个本征值的凸组合，其模至少为 $\cos\alpha$。因此辅助系统不能提高这里的单次上界。

以 $\beta=\pi/2$ 为例，$\alpha=\pi/4$，单次最优正确率为 $(2+\sqrt2)/4$。若同一条行程的有向选择在两次调用间保持固定，把校准后的自旋相干送回原输入标架，再施加第二次相同的中途输运，即在 $(w,h)$ 中连续转过 $\mp2\alpha$。此时两个输出布洛赫向量是相反的 $h$ 和 $-h$，可由一次末端测量完全辨认。两次调用共用路径标号和可复用的标架校准。

<a id="route-shell-pole-tilted-spin-four-way-record"></a>

**若把[四方向的相位记忆](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-pole-circle-four-coherent-memory-copies)直接交给空间输运制备，四份读数的正确率会变多少？** `MODEL` 取 $w=i$ 和 $h=(\cos\phi)j+(\sin\phi)k$。仍比较四个等概率的方位角与整体转过 $\theta$ 的四个方位角，其中 $(\cos\theta,\sin\theta)=(3/5,4/5)$。每次路径制备只抽取一次 $\phi$。每颗自旋都从布洛赫向量 $w$ 出发，经同一中途输运并以直达标架校准。若 $\alpha=\beta/2$，则各自的输出布洛赫向量为 $\cos\alpha\,w-\sin\alpha\,h$。在 $w$ 本征基底中可写纯态 $\cos(\alpha/2)|0\rangle-e^{i\phi}\sin(\alpha/2)|1\rangle$。

`ARGUED` 四向平均仍只留下激发数之差为四的倍数的矩阵元。三颗及以下自旋给出相同的平均态。四颗时，只有 $|0000\rangle\langle1111|$ 及其共轭项发生变化，每个差系数的模为 $(\sin\alpha)^4|1-e^{4i\theta}|/16$。允许联合读取这四颗自旋，等先验最优正确率为
$$
P_4=\tfrac12+\frac{(\sin\alpha)^4|1-e^{4i\theta}|}{32}
=\tfrac12+\tfrac3{50}\sin^4\alpha .
$$
例如 $\beta=\pi/2$ 时得到 $103/200$。固定不同的行程绕角会改变自旋布洛赫圆的横向半径，从而改变这项四阶观测的对比度。这个正确率针对规定的 $w$ 向输入与共享方向抽样。

<a id="route-shell-pole-midpoint-whichway-visibility"></a>

**如果观察者在[两钟相遇的赤道事件](#route-shell-poles-equal-clock-midpoint-transport)给自旋留下一份记忆，再让两路相干抵达对极，终点会看到什么？** `MODEL` 以直达路线校准中点标架，直达和折行的中途自旋输运分别为 $I,R$，在布洛赫平面 $(w,h)$ 中相对旋转 $-\alpha$。两路的完整带符号输运原本相同。准备 $w$ 向纯自旋，在中点给两路施加同一个标记作用 $M|\pm w\rangle=|\pm w\rangle|m_\pm\rangle$。两份归一化记忆的内积标定为实数 $\kappa\in[0,1]$。两路径等幅，补偿其他相位并使末端模式重合。

`ARGUED` 扣除共同的完整输运后，两臂的联合态由 $M$ 和 $(R^\dagger\otimes I)MR$ 分别作用于 $|+w\rangle$ 得到。令 $p=(1-\cos\alpha)/2$。直达路只留下 $m_+$；在折行路上单独读取记忆，得到权重 $1-p,p$ 的 $m_+,m_-$ 混合。两份记忆态的迹距离为 $D_{\rm mem}=p\sqrt{1-\kappa^2}$。两臂纯联合态的内积则为 $V=1-p(1-\kappa)$：投到初始自旋与 $m_+$ 的联合方向上，折行的两个投影贡献 $1-p$ 和 $p\kappa$。校准暗端口的概率为 $P_{\rm dark}=(1-V)/2$，所以
$$
\left(1-\frac{2P_{\rm dark}}{p}\right)^2+\left(\frac{D_{\rm mem}}{p}\right)^2=1 .
$$
在 $\alpha=\pi/4$ 且两份记忆正交时，$P_{\rm dark}=(1-1/\sqrt2)/4$。这项终点变化来自中途记录，两臂的钟时和无标记时的末端输运已分别对齐。

<a id="route-shell-pole-midpoint-detector-axis-knowledge"></a>

**保持[终点干涉](#route-shell-pole-midpoint-whichway-visibility)相同，观察者能否通过改变记忆窗方向，读到更多的路径信息？** `MODEL` 仍以 $w$ 向纯自旋出发。直达与折行在中点给出的布洛赫向量为 $w$ 与 $v=\cos\alpha\,w-\sin\alpha\,h$。让两份记忆记录自旋沿单位方向 $n$ 的正负本征态，记录内积为固定的 $\kappa\in[0,1)$。两路的记忆混合只有权重不同，因此迹距离为
$$
D_n=\tfrac12 |n\cdot(w-v)|\sqrt{1-\kappa^2}.
$$

`ARGUED` 若已标定 $h$，取 $n$ 平行于 $w-v$，便达到最大值 $\sin(\alpha/2)\sqrt{1-\kappa^2}$。若须在 $h$ 未告知时选定单一固定轴，记 $n_\parallel=n\cdot w$、$n_\perp=n-n_\parallel w$。让 $h$ 遍历横向平面，$|n\cdot(w-v)|$ 的最小值为 $\max\{0,(1-\cos\alpha)|n_\parallel|-\sin\alpha\|n_\perp\|\}$。故只有 $n=\pm w$ 把最坏情形的迹距离提高到 $\sin^2(\alpha/2)\sqrt{1-\kappa^2}$。

在给定 $h$ 的同一实验内，上述两种轴都位于 $(w,h)$ 平面。把标记写成记忆和态乘 $I$ 加记忆差态乘泡利矩阵 $\sigma_n$，两个记忆分量因 $\kappa$ 实而正交。两臂的联合态重叠为 $\big[(1+\kappa)+(1-\kappa)\cos\alpha\big]/2$，因为 $n$ 与逆旋转后的轴相差 $\alpha$，两轴的叉积垂直于初始布洛赫向量 $w$。因此这两种轴给出相同的终点条纹，同时能在记忆中留下不同数量的可辨路径信息。例如 $\cos\alpha=3/5,\ \sin\alpha=4/5,\ \kappa=3/5$ 时，事先知道方位与预先固定纵轴的迹距离分别为 $4/(5\sqrt5)$ 与 $4/25$，两者的可见度同为 $23/25$。

<a id="route-shell-pole-marked-clock-two-calibrations"></a>

**若[中途的记忆标记](#route-shell-pole-midpoint-whichway-visibility)与钟差同时影响亮度，怎样分开测量？** `MODEL` 固定已知绕角 $\alpha$，让记忆只标记 $w$ 向自旋。令 $p=(1-\cos\alpha)/2$，则两臂的标记重叠给出可见度 $V=1-p(1-\kappa)>0$。再引入与自旋及记忆独立的标量相位延迟 $d$，在同一事件合束，匹配存储状态并校准其余相位。例如在赤道绕角为 $\pi/2$ 的等钟方案中，保持前半程与标记不变。直达钟后半程以 $v$ 走 $\pi/2$，另停留 $5\pi/4-\pi/(2v)$。首次到达仍对齐，直达减折行的固有时差为 $d=\pi/4-(\pi/2)q(v)$，其中 $q(v)=v/(1+\sqrt{1-v^2})$。速率 $3/5,4/5,12/13$ 分别给出 $+\pi/12,0,-\pi/12$。两路共享一次临界线零点抽样，用完整的正负零点谱、重数和 $1/[Z(1+\gamma^2)]$ 权重，记 $F(t)=\mathbb E\cos(\gamma t)$。可控增益 $g$ 下，暗端口读数为 $P(g)=[1-VF(gd)]/2$。[上游冻结的经典 RH 声明](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` 先测零增益，就有 $V=1-2P(0)$、$\kappa=1-2P(0)/p$。当 $d\ne0$ 时，[显式公式的第一个素数折点](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)给出 $g_*=\log2/|d|$ 与导数跃量 $J=-V|d|\log2/(2Z\sqrt2)$。两次测量合在一起满足
$$
\frac{g_*J}{1-2P(0)}=-\frac{(\log2)^2}{2Z\sqrt2}.
$$
这分别读出了标记重叠与延迟大小。对称的零点谱使 $d$ 与 $-d$ 等读。若只在 $0<g<G$ 找尖点，首跳须满足 $|d|>\log2/G$；$d=0$ 时曲线为常量。零增益亮度上的绝对误差 $\epsilon$ 给 $\kappa$ 带来至多 $2\epsilon/p$ 的绝对误差，故短小绕角会降低标记重叠的反演精度。若能在零增益附近精确读取连续曲线，还可用短延迟式 $ZF(t)=Z+(|t|/2)\log|t|+O(|t|)$，直接得到 $\lim_{g\downarrow0}[P(g)-P(0)]/[g\log(1/g)]=V|d|/(4Z)$。这解释了只找素数尖点与测量整个曲线拥有不同的分辨能力。有限零点表的平滑响应还需单独校准。[短延迟推导](https://github.com/the-omega-institute/trureturing-books/blob/eb0754d540818334186b8b7bf522c16d4735b32f/books/omega-unification/zh/ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-law-local-logarithm)

<a id="route-shell-pole-marker-random-axis-disclosure"></a>

**[中点自旋的测量轴](#route-shell-pole-midpoint-detector-axis-knowledge)能随机选择并记入日志时，何时应把测量方向放在横向平面？** `MODEL` 未知行程方向 $h$ 先固定，测量者随后独立抽取轴 $n$ 并保留轴标号。制备记忆后，解码者获知 $h$，再判别等先验的直达与折行。令 $A=1-\cos\alpha,\ B=\sin\alpha$。给定 $h$，带轴标号的记忆态迹距离是 $\sqrt{1-\kappa^2}\,\mathbb E_n|n\cdot(Aw+Bh)|/2$。

`ARGUED` 将轴的选择绕 $w$ 随机旋转可使各 $h$ 的性能一致，达到原策略对所有方位的平均值。只需在固定极角 $\delta\in[0,\pi/2]$ 上取均匀方位，再选最佳极角。写 $a=A\cos\delta,\ b=B\sin\delta$，待最大化的是 $|a+b\cos\phi|$ 对均匀 $\phi$ 的均值。$a\ge b$ 时该均值为 $a$。$0\le t=a/b\le1$ 时，积分为
$$
\frac{2AB}{\pi}\frac{\sqrt{1-t^2}+t\arcsin t}{\sqrt{A^2+B^2t^2}} .
$$
导数的符号由 $A^2\arcsin t-B^2t\sqrt{1-t^2}$ 给出。令 $x=\arcsin t$，则 $t\sqrt{1-t^2}/\arcsin t=\sin(2x)/(2x)$ 严格递减，内部临界点只可能为极小值。比较纵轴与横向平面两个端点，最优的最坏情形迹距离是 $\sqrt{1-\kappa^2}\max\{A/2,B/\pi\}$。分界为 $\tan(\alpha/2)=2/\pi$，小绕角时选横向随机轴。

若解码者始终收不到 $h$，以均匀方位作先验便给最坏情形判别率一个上界。此时横向分量平均为零，任意已记入日志的轴分布都有迹距离至多 $\sqrt{1-\kappa^2}\,A/2$；选 $n=w$ 对每个 $h$ 都能取到。路径标签何时进入记忆，决定了随机选轴能否带来增益。

<a id="route-shell-pole-complex-marker-phase-disk"></a>

**若两种中点记忆只相差一个相位，单看记忆辨不出路径，终点条纹还会变化吗？** `MODEL` 沿用[等钟路线的中点自旋标记](#route-shell-pole-midpoint-whichway-visibility)，现在允许等距标记作用中的 $\kappa=\langle m_+|m_-\rangle$ 为复数，$|\kappa|\le1$。相对的受控相位属于装置的标定。只给出两条记忆射线还不足以固定这个相位。令 $p=(1-\cos\alpha)/2$，其中 $0<\alpha<\pi/2$。

`ARGUED` 两臂联合态重叠为 $\zeta=1-p+p\kappa$，记忆单独可见的迹距离为 $D_{\rm mem}=p\sqrt{1-|\kappa|^2}$。两者满足
$$
D_{\rm mem}^2+|\zeta-(1-p)|^2=p^2 .
$$
在二维记忆中任意容许的 $\kappa$ 都可实现，故 $\zeta$ 填满以 $1-p$ 为圆心、$p$ 为半径的圆盘，且 $|\zeta|\ge\cos\alpha>0$。例如 $\kappa=-1$ 时两份记忆为同一射线，$D_{\rm mem}=0$，而 $\zeta=\cos\alpha$，零参考相位下的暗端口概率为 $p$。标记作用在两个自旋分量间留下的相位可以在终点测得。

若同时有[独立的零点相位延迟](#route-shell-pole-marked-clock-two-calibrations)，调节参考相位 $\vartheta$ 可测 $P_\vartheta(g)=[1-\mathrm{Re}(e^{i\vartheta}\zeta)F(gd)]/2$。于是 $(1-2P_0(g))+i(2P_{\pi/2}(g)-1)=\zeta F(gd)$。取零增益即可读出 $\zeta$ 的两个分量；再将各增益的复读数除以零增益读数，就得到与标记相位无关的 $F(gd)$。

<a id="route-shell-pole-marker-optimal-finite-axis-catalogue"></a>

**[随机横向轴](#route-shell-pole-marker-random-axis-disclosure)若只能从 $K$ 种仪器设置中挑选，最坏情形会损失多少分辨率？** `MODEL` 仍在标记后公开 $h$。用概率 $p_j$ 抽取横向平面中无向单位轴 $n_j$，并把轴标号写入日志。允许自行选择方向和概率，设置数至多 $K\ge2$。带日志的最坏情形迹距离是 $\sin\alpha\sqrt{1-\kappa^2}/2$ 乘以 $\min_{\|h\|=1}\sum_j p_j|n_j\cdot h|$，其中 $h$ 在横向平面中。

`ARGUED` 后一个因子是平面线段和 $Z=\sum_j p_j[-n_j,n_j]$ 以原点为心的内切圆半径。轴共线时它为零。其余情形 $Z$ 的周长为 $4\sum_jp_j=4$，边数 $m\le2K$，因为每条生成线段沿边界各正反走一遍。若它包含半径 $r$ 的圆，将各边的支撑线平移到与圆相切，所得多边形包含在原图形内。相邻外法线的夹角 $\delta_j$ 之和为 $2\pi$，新周长为 $2r\sum_j\tan(\delta_j/2)\ge2mr\tan(\pi/m)$。$m\tan(\pi/m)$ 随 $m\ge3$ 递减，故
$$
r\le \frac1K\cot\!\left(\frac{\pi}{2K}\right).
$$
等角间隔的 $K$ 条无向轴配等概率，给出正 $2K$ 边形并取等号。两条正交轴时，最坏迹距离是 $\sin\alpha\sqrt{1-\kappa^2}/4$；设置数趋于无穷时，它趋于 $\sin\alpha\sqrt{1-\kappa^2}/\pi$。

<a id="route-shell-pole-marking-hexagram-hours"></a>

**若用六十四卦门为中点自旋选择观测轴，一拍与两拍会给出相同的路径信息吗？** `MODEL` 取 $w=i,\ q_0=1$。每拍独立均匀选取左右卦旋子 $l,r\in\{(1\pm i\pm j\pm k)/2\}$，更新 $q\mapsto l q r^{-1}$，以 $n=q i q^{-1}$ 为有向标记轴。解码者保留轴标号，并在标记后获知 $h=h_jj+h_kk$。[《量子几何》§38.18 的双侧门](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` 首拍的六十四种组合在 $+i,-i$ 各有 16 种，在 $+j,-j,+k,-k$ 各有 8 种。忽略正负后，每枚卦旋子把三条坐标轴线循环移一位，正向和反向各有四枚。左右指数之差在三元循环群的非平凡特征标上均值为 $1/4$。因此独立更新 $m$ 拍后的轴线概率为 $P_i=(1+2\cdot4^{-m})/3$、$P_j=P_k=(1-4^{-m})/3$。对 $m\ge1$，每条线上正负等概率：每类四枚旋转的坐标符号模式遍历保持定向的四种对角符号变换，与独立旋转相乘仍在相应类内均匀。

令 $A=1-\cos\alpha,\ B=\sin\alpha$。由[带轴标号的记忆读数](#route-shell-pole-marker-random-axis-disclosure)，固定 $h$ 的迹距离为 $\sqrt{1-\kappa^2}[A P_i+B P_j(|h_j|+|h_k|)]/2$。最坏方位使括号中的绝对值之和为一。增加拍数会在 $B>2A$ 时提高最坏迹距离，在 $B<2A$ 时降低它。恰好 $\tan(\alpha/2)=1/2$ 时，$(\cos\alpha,\sin\alpha)=(3/5,4/5)$，每一拍数的最坏迹距离都等于 $\sqrt{1-\kappa^2}/5$。若有向轴标号全部丢弃且仪器保持原来的正负记忆标号，任意 $m\ge1$ 时，正负对称使两路径给出相同的记忆混合。

<a id="route-shell-pole-hexagram-minimum-axis-labels"></a>

**[六十四卦产生的观测轴](#route-shell-pole-marking-hexagram-hours)有六个带符号的结果，能否把日志压缩成更少的标号？** `MODEL` 取至少一拍，每个 $n\in\{\pm i,\pm j,\pm k\}$ 的概率 $\mu_n$ 均为正。限定为经典日志的确定性压缩，只改变轴标号，不改变已制备的记忆。设 $0\le\kappa<1$，$0<\alpha<\pi/2$，$A=1-\cos\alpha,\ B=\sin\alpha$。若把若干轴归进同一个日志类 $b$，则给定 $h$ 时，可取得的记忆迹距离是
$$
\frac{\sqrt{1-\kappa^2}}2\sum_b\left|\sum_{n\in b}\mu_n\,n\cdot(Ai+Bh)\right|.
$$

`ARGUED` 要在事先未知的每个 $h$ 上保留六种标号的全部分辨力，须在每个类中都使绝对值的三角不等式取等。六个带符号项分别正比于 $\pm A,\ \pm B h_j,\ \pm B h_k$。任取其中两种不同标号，总能找到某个单位方位 $h$ 使它们严格异号。因此只要合并任意两种标号，某个方位的分辨力便会损失。全方位保真所需的最少日志类数是六。

若在压缩前已获知本次 $h$，只需保存一位：按 $n\cdot(Ai+Bh)$ 的正负归类，零项任意分配，即可在这个 $h$ 上取等。若一个轴标号也不保留，两种记忆混合由正负对称完全一致。六个标号与一位日志对应两种不同的披露时序。

## D.5.18.13 六十四门上一拍与两拍的相干程序 {#route-shell-hexagram-coherent-programs}

<a id="route-shell-hexagram-coherent-path-sum"></a>

**若把[六十四卦门的标号](#route-shell-pole-marking-hexagram-hours)保持相干，到末端再擦除，一拍和两拍会给出怎样的端点？** `MODEL` 用十二个赫维茨旋子射影类作正交程序基底，组成四面体群 $A_4$。从单位类出发。每一拍令新控制寄存器在左、右卦的六十四个标号上等幅叠加，受控施行 $q\mapsto lqr^{-1}$，随后将该寄存器投影回初始等幅态。只在每次投影都成功的子样本上读取程序。单拍未归一化算子为 $K=(1/64)\sum_{l,r}U_{l,r}$。

`ARGUED` 设 $H$ 为 $A_4$ 的四元克莱因子群。八枚卦旋子的射影类均匀填充 $A_4/H$ 的两个非单位陪集。对 $m\ge1$，设 $t=4^{-m}$。三陪集的振幅之和分别为 $\pi_0=(1+2t)/3$、$\pi_1=\pi_2=(1-t)/3$。这是因为振幅按有序门词直接求和，每拍的商群增量在两个非平凡特征标上的均值都是 $1/4$，且每个陪集内四个程序标签等权。每个实际标签的振幅是 $\pi_j/4$。故全部控制擦除成功的概率为
$$
S_m=\frac14\sum_j\pi_j^2=\frac{1+2\cdot16^{-m}}{12}.
$$
在成功的子样本上，三条霍普夫坐标轴线的概率是 $\pi_j^2/\sum_k\pi_k^2$。一拍时 $S_1=3/32$，三线概率为 $(2/3,1/6,1/6)$；两拍时 $S_2=43/512$，三线概率为 $(18/43,25/86,25/86)$。若直接舍去门标号而不作相干投影，则各拍的标号组合按概率混合，线概率为 $\pi_j$。此处的有限路径和由明确的门权和控制读出定义。

<a id="route-shell-hexagram-one-two-same-program-ray"></a>

**在[六十四门的有限路径和](#route-shell-hexagram-coherent-path-sum)中，能否让一次更新与两次更新给出完全相同的程序射线？** `MODEL` 在受控门标号上施加一个已标定相位。若左、右卦在 $A_4/H$ 中相同，施加负号；若不同，施加正号。每次仍从均匀标号制备并投影回该态。从单位程序出发，一拍的三陪集带符号振幅之和为 $(-1/2,1/4,1/4)$。

`ARGUED` 这一卷积核的常量本征值是零，两个非平凡特征标上的本征值都是 $-3/4$。所以 $m\ge1$ 时，三陪集的振幅之和构成向量
$$
\frac{(-3/4)^m}{3}(2,-1,-1).
$$
每个陪集内的四个程序标签再均分该振幅。每一拍都选中均匀控制读出的概率为 $S_m=(9/16)^m/6$。在这组成功记录中，整个归一化程序仅随拍数改变一个总符号，三条线的概率恒为 $(2/3,1/6,1/6)$。于是只读成功子样本中的程序时，一拍与两拍完全等价；登记全部试次的成功旗标时，则能读到 $S_2/S_1=9/16$。若再相干比较两种拍数，并对齐各自的参考支路、计时和其他相位，还能测出额外一拍引入的相对负号。

<a id="route-shell-hexagram-signed-lift-parity"></a>

**若把旋子 $q$ 与 $-q$ 存入两个可相干比较的标签，[一拍与两拍的重合](#route-shell-hexagram-one-two-same-program-ray)还留下什么？** `MODEL` 取二十四个赫维茨单位旋子为正交程序基底，从 $|+1\rangle$ 出发。每拍仍用六十四个双侧门，商群增量零给负号，其余给正号，各控制投影回均匀态。可读出中心翻转 $J|q\rangle=|-q\rangle$ 的奇偶性。

`ARGUED` 读者可直接用四元数乘法复算。记八枚卦为 $T$，门号的符号为 $\epsilon_{lr}$。一拍对任意振幅表的作用是 $(Kf)(q)=\sum_{l,r\in T}\epsilon_{lr} f(l^{-1}qr)/64$。令 $f=K|+1\rangle$，将它分成 $e=(f+Jf)/2$ 与 $o=(f-Jf)/2$。依 $\operatorname{Re}q=-1,-1/2,0,1/2,1$ 的顺序，每个标签的 $64e$ 读作 $(-4,2,-4,2,-4)$，$64o$ 读作 $(4,-1,0,1,-4)$。再对这两行代入同一求和式，得 $Ke=-3e/4$、$Ko=-3o/16$。故第 $m\ge1$ 拍的成功率与成功后测到奇分量的概率分别为
$$
S_m=\frac{(9/16)^m}{12}(1+4\,16^{-m}),\qquad
P_m(J=-1\mid\text{成功})=\frac{4\,16^{-m}}{1+4\,16^{-m}}.
$$
奇分量读数从一拍的 $1/5$ 降到两拍的 $1/65$。初态若改为 $(|+1\rangle+|-1\rangle)/\sqrt2$，程序全程在偶子空间，复现原有十二标签程序。一开始保留哪种符号信息，因而足以改变可观测的拍数差异。

<a id="route-shell-hexagram-one-two-rh-swap-prime"></a>

**在[一拍与两拍程序射线重合](#route-shell-hexagram-one-two-same-program-ray)的设置上，若零点钟给负号引入相位差，怎样读出偏离？** `MODEL` 两个各自从单位标签出发的程序，一边走一拍，另一边走两拍。每拍对商群增量零施加 $-e^{i\delta}$，另两个增量取正号。两边的控制寄存器独立制备，整对试次共享同一个 $\delta$。所有控制擦除都成功后，测两程序的交换算子。记 $Q$ 为每对尝试中同时擦除成功并读到反对称结果的概率。

`ARGUED` 三个傅里叶系数依次为 $x=(1-e^{i\delta})/2$ 和重复两次的 $y=-(1+2e^{i\delta})/4$。令 $a=|x|^2=\sin^2(\delta/2)$、$b=|y|^2=(9-8a)/16$。每个陪集的四个标签等振幅，将逆傅里叶变换及这四个标签的归一化计入后，一拍和两拍的成功率为 $(a+2b)/12$ 与 $(a^2+2b^2)/12$。两路未归一化态的格拉姆行列式等于 $2ab|x-y|^2/12^2$。反对称投影取其一半；由 $x-y=3/4$ 得
$$
Q(\delta)=\frac{ab}{256}=\frac{3-\cos\delta-2\cos(2\delta)}{8192}.
$$
精确负号对应 $\delta=0$，此时成功程序给出零反对称事件。按书中[经典 RH 零点钟与显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)的归一泊松权抽取一个带符号纵坐标 $\gamma$，令 $\delta=g\gamma$。全部试次的平均读数为 $[3-F_\eta(g)-2F_\eta(2g)]/8192$。首个正素数折点在 $g=(\log2)/2$，只有倍频项在此遇到素数二；读数右导数减左导数为 $-\eta\log2/(2048Z\sqrt2)$。这一折点属于全谱曲线；有限张零点表给出光滑的余弦和。

<a id="route-shell-hexagram-all-equal-one-two-phase-masks"></a>

**给[六十四门的均匀控制](#route-shell-hexagram-one-two-same-program-ray)加相位，哪些设置能让走一拍和两拍的程序态相同？** `MODEL` 从单位标签出发，仍只读所有控制擦除都成功的程序。相位只依赖门在三元循环商群中产生的增量 $r=0,1,2$，每一拍使用同一设置。令 $a_r$ 为三个增量的复振幅，其模按顺序为 $1/2,1/4,1/4$。这里比较十二个射影程序标签上的整条射线。

`ARGUED` 令 $\omega=e^{2\pi i/3}$，定义 $\lambda_k=\sum_{r=0}^2 a_r\omega^{-kr}$。各陪集内部均匀，因此一拍和两拍的射线相同，当且仅当有同一个非零 $c$ 使每个 $\lambda_k^2=c\lambda_k$。每个非零频率系数于是都等于 $c$。若只有一个系数非零，傅里叶反演给出三个等模振幅；若三个都非零，反演给出 $a_1=a_2=0$。两种情形都与门权矛盾。故恰有一个系数消失。记其下标为 $j$，反演即得
$$
a_0=2c/3,\qquad a_r=-c\omega^{jr}/3\quad(r=1,2),\qquad |c|=3/4.
$$
反过来，每个 $j=0,1,2$ 都给出所需的射线。除去共同相位，恰有这三种设置。在每种设置下，追加一拍都把成功分支的振幅乘以 $c$，所以两拍与一拍的成功概率之比都是 $9/16$。若逐次保留成败记录，便能分辨拍数。

<a id="route-shell-hexagram-signed-phase-fidelity-bound"></a>

**在[二十四标签程序](#route-shell-hexagram-signed-lift-parity)里，能否重新调整三类门相位，把一拍与两拍的差异消掉？** `MODEL` 初态取 $|+1\rangle$，门相位可以任取，但只依赖三元商群增量，且各拍使用相同设置。令 $F_{\rm s},F_{\rm p}$ 分别是双方都成功时，带符号程序与十二标签射影程序各自的一拍、两拍纯态保真度，取归一化内积的模平方。

`ARGUED` 八枚卦分属两个四元素共轭类。其类平均在商群特征标 $\chi_j$ 上分别为 $\omega^{\pm j}$，在自然二维旋子表示及其扭曲 $\rho\otimes\chi_j$ 上分别为 $\omega^{\pm j}/2$。因每枚卦的实部为 $1/2$，二维迹为一；在三维旋转表示中的迹为零。这三个一维、三个二维、一个三维表示给出二元四面体群的全部不可约表示，其维数平方和为二十四。每步含左类平均与右逆类平均各一个，因此若一维步长系数为 $\lambda_j$，对应的二维系数恰为 $\lambda_j/4$，三维系数为零。

从单位标签出发，每个表示对范数的权重为维数平方除以群阶。故相对于射影程序，第 $m$ 拍未归一化的范数平方多出因子 $(1+4/16^m)/2$；一拍与两拍的未归一化内积多出因子 $(1+4/64)/2$。两态归一化后，
$$
F_{\rm s}=\frac{289}{325}\,F_{\rm p}\ \le\ \frac{289}{325}.
$$
[三种射影相位设置](#route-shell-hexagram-all-equal-one-two-phase-masks)各自达到上界。即便采用最优设置，保留旋子符号的两个纯态之间仍有 $6/\sqrt{325}$ 的迹距离。这是在规定的门权、初态和成功读出下，对所有三类相位的锐界。

<a id="route-shell-hexagram-discrete-haar-endpoint-test"></a>

**重复[六十四门的路径求和](#route-shell-hexagram-coherent-path-sum)，怎样检验端点能否替代连续旋子平均？** `MODEL` 从 $+1$ 出发，写单位四元数 $q=(q_0,q_1,q_2,q_3)$。指定连续对照为圆球 $S^3$ 上归一化的 Haar 测度。每次先读程序端点的标签，再计算同一个函数
$$
A(q)=q_2^2(q_0^2-q_1^2)^2.
$$
双侧门对赫维茨单位群封闭。它的二十四个点是八个带符号的坐标轴端点和十六个各坐标为 $\pm1/2$ 的点。前一类要么 $q_2=0$，要么 $q_0=q_1=0$；后一类有 $q_0^2=q_1^2$。所以每个端点的读数都是零，无论走几拍、怎样加权或如何在门标号上后选择。读数在 $q\mapsto-q$ 下不变，射影标签也能完成这个实验。

`ARGUED` 对圆球均匀测度，不同坐标的矩满足 $\mathbb E(q_0^4q_2^2)=3/192$ 与 $\mathbb E(q_0^2q_1^2q_2^2)=1/192$，展开得 $\mathbb E A=1/48$。六次是一个端点多项式能在全体门端点上消失、而连续平均非零的最低次数。事实上，离散均匀分布在变号下对称，任一含奇数次坐标的单项式平均都为零；二次与四次只须核对 $\mathbb E q_i^2=1/4$、$\mathbb E q_i^4=1/8$、$\mathbb E q_i^2q_j^2=1/24$（$i\ne j$），都与圆球相同。这项比较给出了所指定连续端点测度的可检验差别。整条路径的积分还需指定路径权重与读出。

<a id="route-shell-hexagram-input-odd-weight-optimum"></a>

**怎样制备起点的两个符号，使[一拍与两拍](#route-shell-hexagram-signed-lift-parity)最容易分辨？** `MODEL` 用商群零增量给负号的设置。将起点的两个标签制备成偶态 $(|+1\rangle+|-1\rangle)/\sqrt2$ 与奇态 $(|+1\rangle-|-1\rangle)/\sqrt2$ 的相干叠加，偶态概率为 $E$。两种拍数共用制备相位，仅在各自成功的程序上比较读数。

`ARGUED` 一拍滤波在偶、奇两部分保留的非零本征值分别是 $-3/4,-3/16$。由[两行有理振幅](#route-shell-hexagram-signed-lift-parity)，两种纯宇称输入投到各自非零本征空间的概率为 $1/6,2/3$。置 $\rho=4(1-E)/E$。走 $m$ 拍成功后，奇态与偶态的概率比为 $\rho/16^m$。两部分内的射线固定，故一拍与两拍的纯态迹距离为
$$
D=\frac{12\sqrt{\rho}}{\sqrt{(\rho+16)(\rho+256)}}.
$$
对 $D^2$ 求导可得最大值在 $\rho=64$，即 $E=1/17$。这时两种拍数成功后的奇态概率分别为 $4/5$ 与 $1/5$。只测宇称便达到最大的区分度 $D=3/5$。若只制备一个宇称，两种拍数各自成功后的射线重合。比较的是成功样本中的分辨能力，所需试次数仍随擦除成功率改变。

## D.5.18.14 端点矩、热演化与零点钟读数 {#route-shell-endpoint-heat-and-zero-cuts}

<a id="route-shell-hexagram-two-rotor-cuts-seventh-moments"></a>

**把同一组端点从两个方位读取，能把[连续平均的六次偏差](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-discrete-haar-endpoint-test)消掉吗？** `MODEL` 在二十四个赫维茨端点 $G$ 上均匀制备 $q$。增加一个已标定的参考旋转 $h=(1+i)/\sqrt2$。以各半概率读取 $q$ 或 $hq$，并在同一坐标系中求平均。这里的等权制备和额外参考旋转均为实验设置。左乘 $h$ 将 $G$ 变为二十四个恰有两个非零坐标、且各为 $\pm1/\sqrt2$ 的点。

`ARGUED` 两组分别对坐标置换与变号对称，且二、四次矩都与圆球相同。对不同下标 $i,j,k$，六次矩可逐点求和：

| 端点读数 | $G$ | $hG$ | 各半平均 | 圆球 Haar 平均 |
| --- | ---: | ---: | ---: | ---: |
| $q_i^6$ | $3/32$ | $1/16$ | $5/64$ | $5/64$ |
| $q_i^4q_j^2$ | $1/96$ | $1/48$ | $1/64$ | $1/64$ |
| $q_i^2q_j^2q_k^2$ | $1/96$ | $0$ | $1/192$ | $1/192$ |

故到七次为止，每个多项式端点平均都精确复现；第一行还说明，要得到圆球的六次矩，两种设置的权重必须各半。八次读数 $q_i^8$ 在合并样本中为 $15/256$，圆球则给出 $7/128$，仍相差 $1/256$。两个全等集合的观测方位足以消去一个确定阶数的偏差，下一阶可以用同一坐标直接检出。

<a id="route-shell-hexagram-uniform-two-step-source"></a>

**[比较两个方位的端点平均](#route-shell-hexagram-two-rotor-cuts-seventh-moments)需要均匀制备旋子，实际要走几次六十四门？** `MODEL` 从 $+1$ 出发，每一拍独立、等概率抽取一对左右卦，按 $q\mapsto lqr^{-1}$ 更新，并记录有序门地址。允许按整段地址记录接受或舍弃一次尝试。目标是让接受样本均匀覆盖所有二十四个带符号的端点。

`ARGUED` 令 $N_0(+1)=1$，其余为零，逐拍计数 $N_{m+1}(q)=\sum_{l,r} N_m(l^{-1}qr)$。同一行各数都是**每个端点**的门词数。

| $\operatorname{Re}q$ | $-1$ | $-1/2$ | $0$ | $1/2$ | $1$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| 端点个数 | 1 | 8 | 6 | 8 | 1 |
| 一拍 $N_1(q)$ | 0 | 1 | 4 | 3 | 8 |
| 两拍 $N_2(q)$ | 144 | 140 | 192 | 180 | 240 |

一拍不能达到 $-1$。两拍共有 $4096$ 个等概率门词，各端点至少有 $140$ 个。按事先约定的地址顺序为每个端点保留最先的 $140$ 个门词，接受率为 $24\cdot140/4096=105/128$；独立重试即可得到均匀样本。任一只筛选门词、保持输出端点的两拍方案，要使各端点的接受质量相同，每个端点至多接受 $140$ 个等权门词的质量，故该接受率最优。若观测只记射影标签，一拍已足够：把 $q,-q$ 的计数相加，每个标签至少有四个地址，保留各四个，接受率为 $3/4$。

<a id="route-shell-hexagram-rational-cut-signed-error"></a>

**若只能用有理单位旋子逼近[第二个观测方位](#route-shell-hexagram-two-rotor-cuts-seventh-moments)，同一偏角在测量中有多大？** `MODEL` 两个设置仍各占一半，但第二个左旋子换成 $h=(c,s,0,0)$，其中 $c=\cos\theta,\ s=\sin\theta$。记读出的前两个坐标为 $x,y$。以圆球平均为参考，测轴向偏差 $B=\mathbb E x^6-5/64$ 和有方向的混合矩 $M=\mathbb E(x^5y)$。两个读数在旋子总变号时都不变。

`ARGUED` 在转过的那一半，前两坐标变为 $cx-sy,sx+cy$。用原端点的矩 $\mathbb E x^6=3/32$、$\mathbb E(x^4y^2)=1/96$ 展开，得 $B=(c^2-s^2)^2/64$。对 $\theta$ 求导，因第一组的混合矩为零，有 $B'=-6M$，所以
$$
M=\frac{cs(c^2-s^2)}{48},\qquad 144M^2=B(1-64B).
$$
设实际方位为 $\theta=\pi/4+\epsilon$。轴向偏差从 $\epsilon^2/16$ 起步，混合矩却从 $-\epsilon/48$ 起步，微小偏转的方向可以直接由后者读出。取有理 $r\in[0,1]$，以 $c=(1-r^2)/(1+r^2)$、$s=2r/(1+r^2)$ 代入，两项均能精确用分数核算。令 $r$ 逼近 $\sqrt2-1$ 可使偏差任意小。指数二与指数一来自同一批端点的不同读法；几何校准的有理射影方向 $[1:1:0:0]$ 则本来就能精确写下。

<a id="route-shell-hexagram-rotor-readout-paired-zero-corners"></a>

**若切面的微小转动来自零点钟，怎样从[轴向偏差与混合矩](#route-shell-hexagram-rational-cut-signed-error)读出参考方位？** `MODEL` 依[显式公式中的泊松权](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)抽取同一带符号零点纵坐标 $\gamma$。将第二个读出方位设为 $\theta=\pi/4+e+g\gamma$，其中 $e$ 为固定偏角，$g$ 为增益。对给定 $\gamma$，仍按各半概率读取均匀端点或其左转像。以 $\overline B,\overline M$ 表示连同零点一起平均的两项读数。

`ARGUED` 由 $B=\cos^2(2\theta)/64$、$M=\sin(4\theta)/192$ 以及正负零点配对，有
$$
1-128\overline B-i\,192\overline M=e^{4ie}F_\eta(4g).
$$
在 $g=0$，两个实读数合起来能把固定偏角定到模 $\pi/2$。取已对准的 $e=0$，平均混合矩在所有增益上都为零。要读它的波动，可在同一个 $\gamma$ 下独立制备两个端点、各自独立选择读取方位，将两次实测的 $x^5y$ 相乘。条件独立使平均乘积等于 $\mathbb E_\gamma[M(\gamma)^2]$，于是
$$
\overline B=\frac{1-F_\eta(4g)}{128},\qquad
\mathbb E_\gamma[M(\gamma)^2]=\frac{1-F_\eta(8g)}{73728}.
$$
全谱显式公式把两项读数的首个正素数折点分别放在 $(\log2)/4$ 与 $(\log2)/8$。如果让两次制备各抽独立的零点，乘积的期望只有 $\overline M^2=0$。能否读到第二个折点，因而取决于两次观测是否共享同一只钟。

<a id="route-shell-hexagram-heat-endpoint-positive-time"></a>

**从相同的单位旋子出发，要等多久才能分辨[有限门路径和](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-discrete-haar-endpoint-test)与连续扩散？** `MODEL` 连续实验取单位 $S^3$ 上从 $q=(1,0,0,0)$ 出发的布朗路径，生成元为 $\Delta_{S^3}/2$，在给定热时间 $t$ 读取自由终点。这给出了一个有明确定义的欧氏时间路径测度。离散实验也在终点读取 $A(q)=q_2^2(q_0^2-q_1^2)^2$，每条容许门路径都给出零。

`ARGUED` 记 $L$ 为四维环境空间的欧氏拉普拉斯算子。对 $d$ 次齐次多项式 $P$，在单位球面上有 $\Delta_{S^3}P=LP-d(d+2)P$。直接微分得到 $LA=2(q_0^2-q_1^2)^2+8q_2^2(q_0^2+q_1^2)$、$L^2A=32(q_0^2+q_1^2+q_2^2)$、$L^3A=192$。写 $b_j(t)=\mathbb E[(L^j A)(q_t)]$。初值为 $(0,2,32,192)$。按次数从零升到六解热方程，得到 $b_1=1+\tfrac12e^{-4t}+\tfrac12e^{-12t}$，以及
$$
b_0(t)=\frac1{48}+\frac{e^{-4t}}{80}+\frac{e^{-12t}}{48}-\frac{13e^{-24t}}{240}.
$$
因 $b_0'+24b_0=b_1/2>0$ 且 $b_0(0)=0$，积分因子给出每个 $t>0$ 都有 $b_0(t)>0$。它从斜率一开始上升，长期趋于均匀端点的 $1/48$。因此在同一组端点坐标下，任意加长门词、改变门概率或按门史筛选，所得分布都不能弱收敛到任一固定正时间的上述热核分布：有界连续读数 $A$ 已经将两者分开。

## D.5.18.15 对径桥的赤道交点与指针读数 {#route-shell-antipodal-bridge-readings}

<a id="route-shell-hexagram-first-equator-26"></a>

**把两端都固定为同一对极点，能在第一次穿过赤道时识别[六十四门的路径](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-hexagram-coherent-path-sum)吗？** `MODEL` 在单位 $S^3$ 上从 $+1$ 走到 $-1$。门路径的每一步以端点间的短大圆弧连接，原地更新就停留。连续对照取一族连接相同极点的连续路径，其概率律在固定两极的所有空间旋转下不变。两边都记录第一次命中 $q_0=0$ 时的单位方向 $n=(n_1,n_2,n_3)$。

`ARGUED` 一步门从任一赫维茨点 $q$ 可达除 $-q$ 外的所有赫维茨点。事实上卦集合在 $q$ 的共轭下不变，而[从单位点的一拍计数](#route-shell-hexagram-uniform-two-step-source)只在 $-1$ 处为零。故非平凡步的短弧唯一。若首次命中落在门端点，它是六个有向坐标轴之一。若一步从半坐标点直接跨到另一半球的半坐标点，两个首坐标互为相反数，赤道交点的方向由两个空间符号三元组相加并归一化得到。与极点相接的跨越给出体对角线。因此全部首次命中方向是六个轴向、十二个面对角方向和八个体对角方向。反过来，给定任一这样的方向，可取两个空间符号三元组，让它们在目标的非零坐标上同号、其余坐标上异号。依次经过相应的北半点与南半点再到南极，就实现了该方向的首次命中。

连续路径必经赤道。首次命中在旋转下随路径一起转动，所以连续对照的方向在 $S^2$ 上均匀分布。读取
$$
C(n)=n_1^2n_2^2(n_1^2-n_2^2)^2.
$$
在上述二十六个方向上，它逐点为零。在均匀赤道上，两项六二次混合矩各为 $15/945$，四四次混合矩为 $9/945$，所以 $\mathbb E C=4/315$。这个差别发生在同一起终点之间的首次穿越事件上；结论用到了门步的短弧插值和连续对照的旋转不变性。

<a id="route-shell-hexagram-first-equator-least-degree"></a>

**[第一次穿过赤道](#route-shell-hexagram-first-equator-26)时，八次读数一定要这么高吗？** `MODEL` 想找一个在全部二十六个可能方向上都消失、而在均匀赤道上平均非零的多项式。为检验能否降低次数，暂时容许给不同方向指定任意概率。

`ARGUED` 分别给每个轴向、每个面对角和每个体对角 $1/21,4/105,9/280$ 的概率。这三组各有六、十二和八个方向，总权重为一。它们在坐标变号和置换下对称。直接求和，对不同坐标 $x,y,z$ 得
$$
\mathbb E x^2=\tfrac13,\quad \mathbb E x^4=\tfrac15,\quad
\mathbb E x^2 y^2=\tfrac1{15},\quad
\mathbb E x^6=\tfrac17,\quad \mathbb E x^4 y^2=\tfrac1{35},\quad
\mathbb E x^2 y^2 z^2=\tfrac1{105}.
$$
它们逐项等于均匀赤道的矩；任一含奇数次坐标的单项式则两边都给零。因此一个次数不超过七、在全体门方向上为零的多项式，其均匀赤道平均也只能为零。前面的 $C$ 以八次取得 $4/315$，达到了最低次数。这里选择的方向权重用于证明下界。要预测均匀抽取门地址的真实读数，还应按实际到达每个方向的路径概率求和。

<a id="route-shell-hexagram-antipodal-bridge-first-hit-counts"></a>

**[七次矩匹配的权重](#route-shell-hexagram-first-equator-least-degree)与等概率抽取门地址得到的首次命中分布差多少？** `MODEL` 从 $+1$ 出发，每拍独立均匀抽取门地址，只接受指定拍数后到达 $-1$ 的桥。沿短大圆弧读取首次赤道命中的方向。

`ARGUED` 设 $N_1$ 为[一拍地址计数](#route-shell-hexagram-uniform-two-step-source)。从当前 $q$ 转到 $b$ 的地址数为 $N_1(bq^{-1})$。计数时同时登记当前点及首次命中的方向类。尚未穿越而下一点首次落在南半球时，将 $q_0 b_{\rm sp}-b_0 q_{\rm sp}$ 的非零坐标数登记为一、二或三，对应轴向、面对角或体对角；首次落在赤道端点则登记轴向。已经登记的类别继续沿用。每项乘以转移地址数并求和，在南极得到下表。

| 桥的拍数 | 轴向门词 | 面对角门词 | 体对角门词 |
| --- | ---: | ---: | ---: |
| 两拍 | 96 | 0 | 48 |
| 三拍 | 6744 | 864 | 2952 |

两拍桥的轴向与体对角概率为 $2/3,1/3$。因此 $\mathbb E n_1^4=7/27$，均匀赤道为 $1/5$；前三次矩由变号与置换对称性全部相符。此处四次已能区分实际分布。三拍桥则每个具体轴向、面对角、体对角各有 $1124,72,369$ 个等权门词。若筛选后要实现七次精度，每个方向取用的门词数可按 $40:32:27$ 配置，分别对应三组规定权重。对这个指定目标，只依赖门词的确定性筛选最多可取两个整倍数，故在 $10560$ 条三拍桥中接受 $1680$ 条，比例 $7/44$。允许独立随机接受时，可用尽每个面对角的 $72$ 条配额，使每个轴向、面对角、体对角的接受质量相当于 $90,72,243/4$ 条门词，条件接受率提高到 $63/352$。

<a id="route-shell-hexagram-antipodal-two-right-count"></a>

**在[三拍对极桥](#route-shell-hexagram-antipodal-bridge-first-hit-counts)中，有多少条路线在两个接点都真的转过直角？** `MODEL` 从 $p=1$ 走到 $-p$，每拍独立均匀抽取六十四个门地址之一，端点间走短大圆弧。一个直角要求到达和离开的单位切向量存在且正交。令两个中间点依次为 $u,v$。

`ARGUED` 由[两极间的切线条件](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-antipodes-great-arc-right-join-classification)，两个接点必须都在赤道。门可达到的赤道点只有 $\{\pm i,\pm j,\pm k\}$。选定 $u$ 后，$v$ 可选另两条坐标轴上的四个点，故共 $24$ 对有序接点。三段都是四分之一大圆弧，每段的四种门地址给出 $4^3=64$ 条门词。在全部 $10560$ 条三拍对极门词里，恰有 $1536$ 条满足两个直角，条件概率为 $8/55$。

这组路线首次在 $u$ 命中赤道，沿赤道走 $\pi/2$ 后从 $v$ 离开。中段弧长过半处 $w=(u+v)/\sqrt2$ 均匀落在十二个有向面对角方向，每个方向对应两种接点次序。若只读取末端普通指针，其[输运](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-antipodes-right-joins-bisector-spin)为 $H_w=I-2ww^\mathsf T$，只留下六条无向平分轴。

<a id="route-shell-hexagram-native-semicircle-pointer-gap"></a>

**[两个直角的门路径](#route-shell-hexagram-antipodal-two-right-count)有平滑半圈给出相同的末端指针，这条半圈本身能否由原有门走出？** `MODEL` 取 $u=i,v=j$，故 $w=(i+j)/\sqrt2$。比较路线须由门的短大圆弧组成，并沿同一平滑大圆半圈首次到达南极。两极切空间沿用同一组环境坐标。

`ARGUED` 一步门不能从北极直达南极，因此半圈内部至少有一个赫维茨端点。如果它在赤道，它是有向坐标轴；若其四个坐标均为 $\pm1/2$，它确定的赤道方向是单位体对角线。每个这样的方向都能借相应中间点用两步实现。面对角 $w$ 所在的直达半圈内部没有这样的门端点。记合法平滑半圈的方向为 $n$，其末端输运为 $H_n=I-2nn^\mathsf T$。面对角 $w$ 与各 $n$ 的最大绝对内积为 $\sqrt{2/3}$，在 $n_\pm=(i+j\pm k)/\sqrt3$ 处达到。因此
$$
\min_n\|H_n-H_w\|_{\rm op}
=\min_n 2\sqrt{1-(w\cdot n)^2}=\frac{2}{\sqrt3}.
$$
把初始指针对准 $w$，两种输运所得向量之间的距离就等于式中的算子范数。让两条路线在终点对准时钟也保留这个差别。这个正下界来自门可提供的中间点。

<a id="route-shell-hexagram-native-semicircle-mixture-gap"></a>

**如果每次从[可走的平滑半圈](#route-shell-hexagram-native-semicircle-pointer-gap)里随机挑一条，只看平均指针，能否复现两个直角？** `MODEL` 折行目标的平分方向固定为 $w=(i+j)/\sqrt2$。将方向为 $n$ 的平滑半圈以概率 $p_n$ 混合，在相同端点参考系中读取三分量指针的均值。平均输运为 $\overline H=\sum_n p_n H_n$。

`ARGUED` 把初始指针和读出轴都设为 $w$，所得偏差满足
$$
w^\mathsf T(\overline H-H_w)w=2\bigl(1-\mathbb E(n\cdot w)^2\bigr)\ \ge\ 2/3.
$$
在 $n_\pm=(i+j\pm k)/\sqrt3$ 两条线上等概率取样，二阶矩为 $(2/3)ww^\mathsf T+(1/3)kk^\mathsf T$。故 $\overline H-H_w=(2/3)(ww^\mathsf T-kk^\mathsf T)$，算子范数恰为 $2/3$。若想达到这一界，所有概率须放在这两条线上；两线权重不等会留下横向分量，此时沿 $w$ 的输入已给出更大的向量偏差。最优等权混合因而由读数确定到每条线的总概率。
