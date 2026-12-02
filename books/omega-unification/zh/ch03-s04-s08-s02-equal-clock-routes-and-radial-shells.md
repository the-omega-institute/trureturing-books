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

**三座球壳站的静止钟与往返光时都吻合，壳内的空间体积也相同吗？** `MODEL` 在 $1\le r\le3$ 上取静态度规 $N(r)^2dt^2-A(r)^2dr^2-r^2d\Omega^2$，令 $c=N(1)=1$。球面积 $4\pi r^2$ 标定站的位置。固定与静止观察者正交的切片，其壳层体积是 $V=4\pi\int_1^3 A r^2\,dr$。源站 $r=1$ 的钟测得径向反射的往返时间 $T(r)=2\int_1^r A/N\,dr$。这是纯运动学比较；未指定应力能量或引力场方程。

`ARGUED` 写 $p=(r-1)(r-2)(r-3)$，$P=p^2$，$W=1+P'/8$。令 $u=r-2$，则 $p=u^3-u$，故此壳层上 $|p|\le1$、$|p'|\le2$、$W\ge1/2$。比较 $(N,A)=(1,1)$ 与 $(1,W)$。所有静止钟的速率均为一。两种往返时间相差 $P(r)/4$，故三座站 $r=1,2,3$ 的光时数据也吻合。但在 $r=3/2$，往返时间分别为 $1$ 与 $265/256$。由分部积分，第二种模型相对于第一种的体积差是
$$
\tfrac{\pi}{2}\int_1^3 r^2P'(r)\,dr=-\pi\int_1^3 rP(r)\,dr=-32\pi/105 .
$$
再取 $(N,A)=(1+P,1+P)$，则每个半径的往返时间都恢复为 $2(r-1)$，而 $r=3/2$ 的静止钟速率为 $73/64$。因此要把圆弧体的单位预算解释为区域钟速与空间体积之间的物理定律，还需给出决定 $N,A$ 的条件。

<a id="route-shell-arc-shell-volume-from-grazing-returns"></a>

**观测站都设在最外球面时，能否测出两座壳层的体积差？** `MODEL` 取超静态模型 $dt^2-A(r)^2dr^2-r^2d\Omega^2$，$A>0$ 连续，$a\le r\le B$，$a>0$。外球面的时钟同步，按发射光线相对于径向的夹角 $\alpha$ 标记角动量参数 $b=B\sin\alpha$。记录光线向内发射后首次返回整个外球面的时刻，可以由另一座站接收。选取 $a\le b<B$，在转向处 $r=b$。由角动量守恒和零线元，两程总用时为
$$
T(b)=2\int_b^B\frac{A(r)r}{\sqrt{r^2-b^2}}\,dr .
$$
令 $x=b^2$、$y=r^2$，此式就是阿贝尔变换。再作一次同核积分得
$$
Q(x)=\int_x^{B^2}\frac{T(\sqrt z)}{\sqrt{z-x}}\,dz
=\pi\int_x^{B^2} A(\sqrt y)\,dy ,
$$
因为在 $x<z<y$ 上两个平方根核的乘积积分为 $\pi$。

`ARGUED` 直接要壳体积时可以保留积分形式。将 $V=2\pi\int_{a^2}^{B^2}\sqrt{x}\,A(\sqrt x)\,dx$ 分部积分，再交换积分次序，得到
$$
V=\int_a^B 4b\left[\frac{a}{\sqrt{b^2-a^2}}+\arccos(a/b)\right]T(b)\,db .
$$
权重为正，在内端虽发散却可积。若整个扫描的计时误差至多 $\epsilon$，体积误差至多 $[2B^2\arccos(a/B)+2a\sqrt{B^2-a^2}]\,\epsilon$，括号内就是权重的总积分。这一实验指定了超静态度规和光线的发射角；只读有限个站点的径向光时所获得的数据较少。[球对称几何中的阿贝尔变换](https://arxiv.org/abs/1702.07625)

<a id="route-shell-arc-shell-volume-and-local-noise"></a>

**同一束光线的计时误差，对体积和局部径向标尺有相同的影响吗？** `MODEL` 在[掠射回程实验](#route-shell-arc-shell-volume-from-grazing-returns)中取 $1\le r\le3$，令 $x=b^2$、$f(x)=A(\sqrt x)$，把回程曲线记为 $Y(x)=T(\sqrt x)$。设所有 $x\in[1,9]$ 的绝对计时误差至多 $\epsilon$。壳体积由可积的正权重直接作用于 $Y$，故其误差随 $\epsilon$ 线性变化。局部标尺则来自 $Q(x)=\int_x^9 Y(z)/\sqrt{z-x}\,dz$ 的导数 $f=-Q'/\pi$。

`ARGUED` 若有 $|f(x)-f(y)|\le M|x-y|^\alpha$，$0<\alpha\le1$，在 $[x,x+h]$ 上以 $[Q(x)-Q(x+h)]/(\pi h)$ 估计 $f(x)$。靠近右端改用后向区间。对 $0<h\le4$，总误差至多
$$
\frac{M h^\alpha}{\alpha+1}+\frac{4\epsilon}{\pi\sqrt h}.
$$
首项由区间平均得到。噪声项的有符号核在左端长 $h$ 的区间上为正，其积分为 $2\sqrt h$；在余段上为负，绝对积分至多 $2\sqrt h$，最后再除以 $\pi h$。选 $h=(\epsilon/M)^{1/(\alpha+1/2)}\le4$，得到局部读数的一致误差阶 $M^{1/(2\alpha+1)}\epsilon^{2\alpha/(2\alpha+1)}$。

小噪声下，此阶不能对所有容许标尺同时改进。在常数标尺 $f=1$ 上叠加内部扰动 $Mh^\alpha(1-|x-x_0|/h)_+^\alpha$。它保留正性和规定的 Hölder 常数。其光时改变量至多 $2\sqrt{2h}\,Mh^\alpha$，由在长度 $2h$ 的区间上积分平方根核即得。选择 $h$ 使此值等于 $2\epsilon$，两条回程曲线的中点读数同时容许两种标尺，而两标尺在 $x_0$ 处相差 $Mh^\alpha$。因此，即使两个读出都使用线性运算，误差放大率也由所求的观测量决定。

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
