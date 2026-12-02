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
