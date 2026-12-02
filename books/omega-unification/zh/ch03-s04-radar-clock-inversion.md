# 从雷达时间与往返固有时恢复静止钟速

<a id="ou-c7-stationary-light-reciprocity"></a>

**两地停着的钟等速，沿同一条闭路相向发出的两束光会同时回来吗？** `MODEL` 用一只静止钟同时发光，在固定导路中分别沿折路和直达路组成的三角圈正、反向各走一周。取定常度量
$$
ds^2=-c^2N(q)^2\bigl(dt-\beta_q(dq)\bigr)^2+h_q(dq,dq)
$$
其中 $N>0$，$h$ 是空间度量，$\beta$ 是沿路积分给时间的一形式，并在实验区要求 $cN\|\beta\|_h<1$。静止钟满足 $d\tau=N\,dt$。未来向光线沿固定导路满足 $dt=\beta_q(dq)+ds_h/(cN)$。设出发点为 $p$，反转同一回路使 $\beta$ 的积分变号，保持空间长度项，故出发钟测得的返回时差为 $2N(p)\oint\beta$，两次返回时长的平均为 $N(p)\oint ds_h/(cN)$。在时间坐标 $t'=t+f(q)$ 中，$\beta$ 变为 $\beta+df$，两个闭路读数都保持原值。[定常时空中的萨尼亚克效应](https://arxiv.org/abs/1808.07914)

`ARGUED` 在局部平面取 $N=1$，$h$ 为欧氏度量，$\beta=\kappa(x\,dy-y\,dx)/2$。三点依次是 $(0,0),(a,0),(a,a)$，闭合边为直达路的逆向。各地的驻留钟等速，而正向减反向的返回时差恰为 $\kappa a^2$。平均光行时为 $(2+\sqrt2)a/c$。若同样绕行 $n$ 次，两项都乘以 $n$。把总平均光行时限制为 $T$，则总时差至多为 $|\kappa|caT/(2+\sqrt2)$，随弧缩小而趋零。若要在此模型中维持固定的非零时差，所需总平均光行时至少按 $1/a$ 增长。

<a id="ou-c7-regional-clock-experiments"></a>

`ARGUED` 读数都集中在两端时，空间分辨率取决于实验怎样采样路径。在一段静止导轨上，[匀速穿越](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-static-lapse-radar-through-clocks)只测出钟速的空间平均，[逐格改变规定的速度](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-static-lapse-clock-cell-reconstruction)可以测出每格的平均钟速。让钟自由运动，[高能穿越](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-free-through-clock-lapse-histogram)测出各钟速占据的雷达长度。若钟速曲线只有一座峰且两坡严格单调，[两端发射的折返回波](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-return-clock-abel-location)还能定位每个钟速所在的位置。[第二道势垒](ch03-s04-s08-s04-clock-schedules-and-path-records.md#schedule-two-barrier-free-clock-blind-region)可能遮住中间一段。

<a id="ou-c7-radar-moving-clock-inverse"></a>

**在光路上添一只可带回来的钟，能恢复沿途的钟速吗？** `MODEL` 从 $p$ 沿一条固定的无自交导路布置一族可即时反光的终点。每次比较同一条路线从 $p$ 到 $q$ 的一段。一次反光事件的去程发射和回程接收都由起点钟记时，读数为 $\tau_e,\tau_r$。定义雷达距离 $r=c(\tau_r-\tau_e)/2$ 和雷达时间 $s=(\tau_r+\tau_e)/2$。沿路积分未来光段公式，并统一起点钟的零时刻，得到
$$
r=N(p)\int_p^q\frac{ds_h}{N},\qquad
s=N(p)\left(t-\int_p^q\beta\right).
$$
反向时 $\beta$ 变号，因此在这条导路张成的二维时空上，度量化为 $f(r)^2(-c^2ds^2+dr^2)$，其中 $f(r)=N(q)/N(p)$。

`ARGUED` 把一只理想随行钟以固定雷达速度 $|dr/ds|=v$ 送到距离 $r$ 后原路送回，$0<v<c$。假定转向所用的时间可忽略。设它从出发到返回的读数增量为 $C(r)$。由固有时沿世界线积分，
$$
C(r)=A\int_0^r f(x)\,dx,\qquad A=\frac{2}{v}\sqrt{1-v^2/c^2},\qquad f(r)=C'(r)/A .
$$
例如 $v=3c/5$ 且 $f(r)=1+kr>0$ 时，$C(r)=8(r+kr^2/2)/(3c)$。各趟雷达回波都给出相同的往返光时 $2r/c$，随行钟读数中的二次项则测出 $k$。

当每趟 $C$ 的绝对读数误差至多为 $\epsilon$，且 $f$ 对雷达距离的利普希茨常数至多为 $H$，在能取到 $r\pm h$ 的内点，用两趟读数作差可得
$$
\left|\frac{C_{\rm obs}(r+h)-C_{\rm obs}(r-h)}{2hA}-f(r)\right|
\le \frac{\epsilon}{Ah}+\frac{Hh}{2}.
$$
后一项是区间内 $H|x-r|$ 的平均值。若 $H,\epsilon>0$ 且可达到所需间距，取 $h=\sqrt{2\epsilon/(AH)}$ 给出误差上界 $\sqrt{2\epsilon H/A}$。恢复的是这条导路上相对于起点钟的静止钟速。所需额外观测为随行钟在不同折返点的实际累计读数。

<a id="ou-c7-radar-optimal-clock-error"></a>

**在更多距离处折返，能进一步缩小某一点的钟速误差吗？** 沿用[往返随行钟](#ou-c7-radar-moving-clock-inverse)的读数 $C(r)=A\int_0^r f(x)\,dx$。在这条导路上 $f(0)=1$、$f>0$，钟速比 $f$ 的利普希茨常数至多为 $H>0$。允许每次读数有绝对值至多为 $\epsilon>0$ 的未知误差，误差之间可以相关。设 $\delta=\epsilon/A$、$h=\sqrt{2\delta/H}$、$b=Hh<1$。考虑内点 $r_0$，其左侧有长于 $(1+\sqrt2)h$ 的可测导路，右侧有长于 $h$ 的可测导路。上例在 $r_0-h$ 和 $r_0+h$ 折返两次，已经能把 $f(r_0)$ 的误差限制在 $b$ 以内。

`ARGUED` 即使每个折返点都测一次，这个最坏误差仍能达到。在 $r_0$ 放一个高 $b$、两边斜率绝对值为 $H$ 的三角形脉冲。在它左边紧邻放一个朝下的三角形脉冲，高度绝对值为 $b/\sqrt2$，斜率绝对值相同。在其余位置取零，所得函数记为 $w$。从左往右，两块有向面积分别是 $-\delta$ 和 $2\delta$，故 $\left|\int_0^r w(x)\,dx\right|\le\delta$ 对每个 $r$ 成立。两个候选钟速 $f_\pm=1\pm w$ 均为正，满足起点标定及同一斜率界。整份观测记录 $Y(r)=Ar$ 与两个候选都相容，但它们在 $r_0$ 的值相差 $2b$。任何估计至少对其中一个产生 $b$ 的误差。于是两趟读数的最坏误差 $\sqrt{2\epsilon H/A}$ 已经最小。若要求光滑钟速，用支撑足够小的非负光滑核平滑 $w$，原函数的绝对值界与斜率界仍成立，可使两值的差任意接近 $2b$。

若 $\epsilon=0$，所有半径的精确累计读数由求导给出 $f$。但有限次精确读数仍可遗漏指定点的钟速。在 $r_0$ 附近取光滑函数 $B(x)=(x-r_0)\psi(x)$，其中 $\psi$ 在 $r_0$ 附近等于一，支撑避开起点和其余已测半径。即使测过 $r_0$，各个已测点的 $B$ 也全为零。把常数钟速改为 $1+\lambda B'$，只要非零的 $|\lambda|$ 充分小，各项标定仍成立，所有已测累计读数相同，$r_0$ 的钟速却改变了 $\lambda$。

<a id="ou-c7-einstein-directional-radar"></a>

**已知真空场方程后，要沿几个方向折返才能恢复钟速？** 在[定常共形爱因斯坦模型](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-optical-einstein-clock)中，取 $F(\mathbf x)=1+\mathbf b\cdot\mathbf x$、$\Omega=1/F$，源点为 $\mathbf0$。给定 $\Lambda=-3k^2<0$，故 $|\mathbf b|=k$。在半径 $R$ 满足 $kR<1$ 的标记光学球内，沿单位方向 $e$ 把[随行钟](#ou-c7-radar-moving-clock-inverse)送到 $R$ 再原路折返，雷达速率固定为 $v$。每趟只读取终点返回的累计固有时。用共轭旋子 $u=(1+i+j+k)/2$ 标记正交轴时，§38.18 的双侧门 $q\mapsto u q\bar u$ 将 $i,j,k$ 循环置换。把这三轴与实验室三根导路对准是制备的一部分。

`ARGUED` 雷达距离就是这套坐标中的欧氏径向距离。置 $A=2\sqrt{1-v^2/c^2}/v$、$z=R\,\mathbf b\cdot e$。随行钟读数为

$$
C_e=AR\,G(z),\qquad G(z)=\int_0^1\frac{du}{1+uz}
=\frac{\log(1+z)}{z},\qquad G(0)=1 .
$$

在 $z>-1$ 上，$G'(z)=-\int_0^1 u(1+uz)^{-2}du<0$，故一次精确折返即可唯一恢复 $\mathbf b$ 在该方向的分量。沿三根线性无关的轴测量即可确定 $\mathbf b$。即使第二个方向可由第一次的结果选定，两个方向也无法对所有 $\mathbf b$ 保证识别。设第一次读到 $AR$，照此选第二个方向，取同时垂直于两个方向的单位向量 $n$。两个允许的场 $\mathbf b=\pm k n$ 在两趟都给出 $AR$，在标记点 $Rn$ 的钟速却不同。这里计数的每次实验只允许一个指定方向、一个折返点和一个累计读数。

若导路正交且每趟绝对误差至多为 $\epsilon$，先把归一化读数截到 $G([-kR,kR])$ 中再反演。因 $-G'(z)\ge1/[2(1+kR)^2]$，三分量的合成欧氏误差至多为 $2\sqrt3(1+kR)^2\epsilon/(AR^2)$。这个界随距离缩小而增大，决定它的是随行钟的计时精度和三条导路的长度。

## 从三座钟站到掠射回波的壳层反演 {#radar-shell-grazing-inversion}

先比较三站的有限观测，再让外球面接收覆盖连续冲量参数的回波。这个扫描能给出体积与局部尺规，计时误差对两种重建的影响不同。

<a id="mirror-arc-regional-clocks-radar-and-volume"></a>

**三座球壳站的静止钟与往返光时都吻合，壳内的空间体积也相同吗？** `MODEL` 在 $1\le r\le3$ 上取静态度规 $N(r)^2dt^2-A(r)^2dr^2-r^2d\Omega^2$，令 $c=N(1)=1$。球面积 $4\pi r^2$ 标定站的位置。固定与静止观察者正交的切片，其壳层体积是 $V=4\pi\int_1^3 A r^2\,dr$。源站 $r=1$ 的钟测得径向反射的往返时间 $T(r)=2\int_1^r A/N\,dr$。这是纯运动学比较；未指定应力能量或引力场方程。

`ARGUED` 写 $p=(r-1)(r-2)(r-3)$，$P=p^2$，$W=1+P'/8$。令 $u=r-2$，则 $p=u^3-u$，故此壳层上 $|p|\le1$、$|p'|\le2$、$W\ge1/2$。比较 $(N,A)=(1,1)$ 与 $(1,W)$。所有静止钟的速率均为一。两种往返时间相差 $P(r)/4$，故三座站 $r=1,2,3$ 的光时数据也吻合。但在 $r=3/2$，往返时间分别为 $1$ 与 $265/256$。由分部积分，第二种模型相对于第一种的体积差是

$$
\tfrac{\pi}{2}\int_1^3 r^2P'(r)\,dr=-\pi\int_1^3 rP(r)\,dr=-32\pi/105 .
$$

再取 $(N,A)=(1+P,1+P)$，则每个半径的往返时间都恢复为 $2(r-1)$，而 $r=3/2$ 的静止钟速率为 $73/64$。因此要把圆弧体的单位预算解释为区域钟速与空间体积之间的物理定律，还需给出决定 $N,A$ 的条件。

<a id="mirror-arc-shell-volume-from-grazing-returns"></a>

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

<a id="mirror-arc-shell-volume-and-local-noise"></a>

**同一束光线的计时误差，对体积和局部径向标尺有相同的影响吗？** `MODEL` 在[掠射回程实验](#mirror-arc-shell-volume-from-grazing-returns)中取 $1\le r\le3$，令 $x=b^2$、$f(x)=A(\sqrt x)$，把回程曲线记为 $Y(x)=T(\sqrt x)$。设所有 $x\in[1,9]$ 的绝对计时误差至多 $\epsilon$。壳体积由可积的正权重直接作用于 $Y$，故其误差随 $\epsilon$ 线性变化。局部标尺则来自 $Q(x)=\int_x^9 Y(z)/\sqrt{z-x}\,dz$ 的导数 $f=-Q'/\pi$。

`ARGUED` 若有 $|f(x)-f(y)|\le M|x-y|^\alpha$，$M>0$ 且 $0<\alpha\le1$，在 $[x,x+h]$ 上以 $[Q(x)-Q(x+h)]/(\pi h)$ 估计 $f(x)$。靠近右端改用后向区间。对 $0<h\le4$，总误差至多

$$
\frac{M h^\alpha}{\alpha+1}+\frac{4\epsilon}{\pi\sqrt h}.
$$

首项由区间平均得到。噪声项的有符号核在左端长 $h$ 的区间上为正，其积分为 $2\sqrt h$；在余段上为负，绝对积分至多 $2\sqrt h$，最后再除以 $\pi h$。选 $h=(\epsilon/M)^{1/(\alpha+1/2)}\le4$，得到局部读数的一致误差阶 $M^{1/(2\alpha+1)}\epsilon^{2\alpha/(2\alpha+1)}$。

小噪声下，此阶不能对所有容许标尺同时改进。在常数标尺 $f=1$ 上叠加内部扰动 $Mh^\alpha(1-|x-x_0|/h)_+^\alpha$。它保留正性和规定的 Hölder 常数。其光时改变量至多 $2\sqrt{2h}\,Mh^\alpha$，由在长度 $2h$ 的区间上积分平方根核即得。选择 $h$ 使此值等于 $2\epsilon$，两条回程曲线的中点读数同时容许两种标尺，而两标尺在 $x_0$ 处相差 $Mh^\alpha$。因此，即使两个读出都使用线性运算，误差放大率也由所求的观测量决定。若 $M=0$，尺规为常数 $f=C$，有 $Y(x)=2C\sqrt{9-x}$。估计量 $\widetilde Y(1)/(4\sqrt2)$ 的最坏误差为 $\epsilon/(4\sqrt2)$。取相差 $\epsilon/(2\sqrt2)$ 的两个正常数，两条回波曲线的一致距离为 $2\epsilon$。两条曲线的逐点中值对二者都是可能的读数，故任何估计量的最坏误差都至少为上述数值。
