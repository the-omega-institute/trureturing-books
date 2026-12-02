# 用重逢读数测量局部钟场

## 六次重逢读数的有限钟速分辨率 {#clock-field-six-reunion-readings}

<a id="六次重逢读数的有限钟速分辨率"></a>

<a id="ou-c7-mirror-clock-einstein-hessian"></a>

**把两段正交弧的顺序对换，两份读数的和还能测出什么？** `MODEL` 考虑更广的定常时空 $g=\Omega(\mathbf x)^2\eta$，其中 $\eta$ 为闵可夫斯基度量，$\Omega>0$ 有三阶连续导数。保持同一套标记的光学直角坐标，在出发点 $p$ 用该点静止钟标定，令 $f(\mathbf x)=\Omega(\mathbf x)/\Omega(p)$。沿用[直角钟实验](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-einstein-right-turn-clock-slice)的时间表，$R$ 在固定光学坐标中计量。将各路固有时除以 $\Omega(p)T\sqrt{1-v^2/c^2}$，读数为沿路平均 $M=\int_0^1 f(\mathbf x(u))du$。这里 $u=t/T$。取正交单位向量 $e,j$，直达路为 $\mathbf x_D=p+Ru(e+j)$。两条折行路分别先走 $e$、先走 $j$。置 $w=e-j$ 和 $m(u)=\min(u,1-u)$，两路坐标便是 $\mathbf x_\pm=\mathbf x_D\pm R m(u)w$。

`ARGUED` 用三只相遇的钟构成半差 $O=(M_+-M_-)/2$ 和平均折行相对直行的差 $E=(M_++M_-)/2-M_D$。沿 $w$ 在直达路两侧作泰勒展开，$\int_0^1m\,du=1/4$，$\int_0^1m^2\,du=1/12$，故

$$
O=\tfrac R4\,df_p(w)+O(R^2),\qquad E=\tfrac{R^2}{24}\,\nabla^2 f_p(w,w)+O(R^3).
$$

在固定标架下 $\nabla^2$ 表示普通空间二阶导数。由于 $f(p)=1$，测量组合

$$
Q(w)=\lim_{R\to0}\frac{24}{R^2}\left(E-\tfrac43 O^2\right)
=-\nabla^2(1/f)_p(w,w)
$$

直接检验倒钟速的二阶变化。取 $w=e_i+e_j$ 与 $e_i-e_j$（$i<j$），正号通过反转第二条轴实现。六个 $Q$ 确定整个对称矩阵。两符号读数之差给出四倍的相应非对角元，半和给出两个对角元之和，三对这样的和确定三个对角元。

单点通过全部六项检验只确定该点的二阶导数。例如在原点附近取 $\Omega=1+\lambda x_1^3>0$，$\lambda\ne0$，六项在原点都为零。在连通开区域内逐点测量，因 $1/f=\Omega(p)/\Omega$，所有读数为零恰当且仅当 $1/\Omega$ 在固定坐标中为仿射函数。这就恢复了[定常共形真空族](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-optical-einstein-clock)的形式。若宇宙常数已预先指定，还须用一阶钟速读数核对仿射斜率的模。实际有限弧段只给出上述极限的近似。

<a id="ou-c7-mirror-clock-resolution"></a>

**有读数噪声时，怎样选极小弧，才能测到钟速的二阶变化？** 对[三路重逢实验](#ou-c7-mirror-clock-einstein-hessian)，再把两根导路的方向同时反转，得到同一起点两侧的六份归一化钟读数。沿原方向测得的半差、平均折行减直行之差记为 $O_R,E_R$，反转后记为 $O_{-R},E_{-R}$。取 $v=(O_R-O_{-R})/2$、$u=(E_R+E_{-R})/2$。在包含六条路线的球内，设 $|\nabla f|\le G$，三阶、四阶导数的算子范数分别至多为 $D_3,D_4$。

`ARGUED` 将 $f(p+\mathbf x)$ 与 $f(p-\mathbf x)$ 取半差和半和。半差的一阶泰勒余项至多为 $D_3|\mathbf x|^3/6$，半和的二阶泰勒余项至多为 $D_4|\mathbf x|^4/24$。用 $|\mathbf x|\le\sqrt2 R$ 和 $w=e-j$ 得

$$
\left|v-\tfrac R4 df_p(w)\right|\le \tfrac{\sqrt2}{3}D_3R^3,\qquad
\left|u-\tfrac{R^2}{24}\nabla^2 f_p(w,w)\right|\le \tfrac13 D_4 R^4 .
$$

同时 $|v|$ 和 $|Rdf_p(w)/4|$ 都至多为 $\sqrt2 GR/4$。若每份归一化读数的绝对误差至多为 $\sigma$，则 $u,v$ 的误差至多分别为 $2\sigma,\sigma$。用实测值形成 $\widehat Q=24(u_{\rm obs}-4v_{\rm obs}^2/3)/R^2$。由平方差公式，对上文的 $Q(w)$ 有

$$
|\widehat Q-Q(w)|\le BR^2+\frac{48\sigma+32\sigma^2}{R^2}+
\frac{16\sqrt2 G\sigma}{R},\qquad B=8D_4+\tfrac{32}{3}G D_3 .
$$

若 $B>0$，可选 $R=((48\sigma+32\sigma^2)/B)^{1/4}$，前提是导路空间允许。在导数界固定时，所得误差为 $O(\sqrt\sigma)$。这里的 $\sigma$ 是每份时长经运动因子与时长标尺归一化后的误差。

这个误差阶有对应的不可分辨实验。取 $a=w/\sqrt2$，$D_4>0$、$0<\sigma<1$、$\ell=(\sigma/(2D_4))^{1/4}$，并令

$$
f_\pm(p+\mathbf x)=1\pm\tfrac{\sigma}{2}
\bigl(1-\cos(\mathbf x\cdot a/\ell)\bigr).
$$

两钟速为正，在 $p$ 处均等于一，一阶导数都为零。四阶导数范数至多为 $D_4$，对任意给定正界 $G,D_3$，只要 $\sigma$ 充分小也满足这两项界。任意导路上的归一化平均与一相差至多 $\sigma$，故整份常数观测记录与两模型都相容。它们的 $Q(w)$ 却分别为 $\pm\sqrt{2D_4\sigma}$。容许读数误差相关时，再增加同类路线也无法改善最坏误差的阶。

<a id="ou-c7-signed-zero-mirror-clock"></a>

**如果钟只保存黎曼零点相位，还能检验倒钟速的二阶变化吗？** 对[镜像直角的三份校正读数](#ou-c7-mirror-clock-einstein-hessian) $M_+,M_-,M_D$，由[冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，$\zeta$ 的每个非平凡零点的实部都是 $1/2$。从零点谱取一对纵坐标 $\pm\gamma$，$\gamma>0$。先保留正高度的标记，设标定增益给出非零的 $\kappa=g\gamma$。三路保存 $U_j=\exp(i\phi+i\kappa M_j)$，同一趟实验的参考相位 $\phi$ 可以未知。取两个相位乘积的虚部

$$
o=\frac{\Im(U_+\bar U_-)}{2\kappa},\qquad
e=\frac{\Im(U_+U_-\bar U_D^{\,2})}{2\kappa}.
$$

`ARGUED` 共同参考相位逐项消去。令 $O=(M_+-M_-)/2$、$E=(M_++M_-)/2-M_D$。两份读数恰为 $\sin(2\kappa O)/(2\kappa)$ 和 $\sin(2\kappa E)/(2\kappa)$。在固定增益下 $O=O(R)$、$E=O(R^2)$，故由 $|\sin x-x|\le |x|^3/6$ 得 $o-O=O(R^3)$、$e-E=O(R^6)$。用 $24(e-4o^2/3)/R^2$ 取极限，即可恢复上文的 $Q(w)$，整个过程直接使用相位乘积。

若两种高度等权且其符号不保存在记录中，情况取决于仪器还保存什么。取 $f_1=(1+\mathbf b\cdot\mathbf x)^{-1}$、$f_2=2-f_1$，在使两者为正的小球内实验，以原点标定。每条校正路线都有 $M_j^{(2)}=2-M_j^{(1)}$。若每次共同抽取一个等权符号 $S=\pm1$，只读各路之间的相位 $e^{iS\kappa(M_j-M_l)}$，两模型给出完全相同的联合分布；对换 $S$ 就逐条配对这一趟的记录。重复实验时，若整组符号的分布在同时取反下保持不变，这个配对也适用于全套记录。例如每趟独立等概率抽取符号即满足条件。第一模型在原点有 $Q_1(w)=0$，第二个却给 $Q_2(w)=-4[df_1(w)]^2$。在 $\mathbf b\cdot w\ne0$ 的方向，这些观测无法辨别两种二阶钟律。

相位参考提供一个可实施的额外读数。对要比较的相位差 $\kappa d$，在正负高度配对之前加入同样随 $S$ 变号的已知偏置 $\pi/2$，配对读数为 $\cos(\kappa d+\pi/2)=-\sin(\kappa d)$。在上述反射例中，取 $d=M_+-M_-$，只要 $\mathbf b\cdot w\ne0$ 且 $R$ 充分小，这份正弦读数就非零，能分辨两模型。若只对已配对的读数乘以 $i$，所得是 $i\cos(\kappa d)$。这里用到了零点的有符号纵坐标、共同抽样规则和参考相位的施加位置。

## 三事件钟界与制备测度 {#clock-field-three-event-preparations}

<a id="clock-field-rational-equatorial-budget"></a>

**极小圆弧体的有理时间—空间分配，何时能由随行钟实际读出？** `MODEL` 取 $\nu\in\mathbb Q\cap[0,1]$，定义 $q=(1-\nu^2)/(1+\nu^2)$、$r=2\nu/(1+\nu^2)$。有理恒等式 $q^2+r^2=1$ 给出单位圆第一象限的一种参数化。若 $r$ 是以最大半径为单位的圆盘半径，$r^2$ 就是截面积的比例。赋予这两个数时钟意义，需要一个运动协议。取平直时空的惯性实验室，两次同地事件之间的实验室时间为 $T$。要求运动钟在 $T/2$ 时到达横向距离 $d=rcT/2$，在 $T$ 时返回起点。这里把中途位移与参考光程之比规定为 $r$。

`ARGUED` 任一满足条件的因果轨迹，其固有时都满足
$$
\frac{\tau}{T}=\frac1T\int_0^T\sqrt{1-|\boldsymbol v(t)|^2/c^2}\,dt
\ \le\ \sqrt{1-r^2}=q.
$$
每半段的平均速度矢量由两端位移固定，大小均为 $rc$。在每半段分别对凹函数 $\sqrt{1-|\boldsymbol v|^2/c^2}$ 用詹森不等式，即得上界。对 $r<1$，两段各以恒定速度矢量直行才能取等，允许在中途理想折返。在 $r=1$ 的边界，两半段都必须沿光线行进，固有时为零。转动出程的方位能改变路径而保持等号及同一个全局节拍。

以 $\nu=1/3$ 为例，$r=3/5,\ q=4/5$。改沿直径为 $d$ 的圆以恒速走完一周，在相同三个时刻经过起点、对径点、起点，实际速率变为 $\pi r c/2$。该路线有 $\tau/T=\sqrt{1-9\pi^2/100}\simeq0.33427$。取 $\nu=1/2$ 时，有理上界为 $3/5$，但相同时间内走完该圆已要求速率 $2\pi c/5>c$。所以把等式读成每条路径自己的钟速，需要进一步指定路线及其速度；仅给定赤道截面和抵达时刻，能推出的是这个尖锐上界。[等长太极回路的重逢时钟](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-reunion-gyroscope)

<a id="clock-field-equator-acceleration-limited-clock"></a>

**一只真实的钟在赤道刹停再往回走，给定推力能走出多远，又最多能积累多少固有时？** `MODEL` 取[极小圆弧体的有理赤道预算](#clock-field-rational-equatorial-budget)。在平直惯性实验室中，钟在 $0,T/2,T$ 三个时刻静止，位置依次为 $0,d,0$。只允许沿同一直线运动，固有加速度的大小几乎处处至多为 $a>0$，相对论动量随实验室时间绝对连续，允许瞬时切换加速度。取 $T>0$，记 $H=T/2$、$r=d/(cH)$ 和 $A=aT/(4c)$。无推力约束时，中点瞬时掉头的最大固有时比为 $q=\sqrt{1-r^2}$。

`ARGUED` 每半程重新从 $t=0$ 起算，以指向该程目的地为正方向，写 $u=\gamma v/c$，则 $v/c=u/\sqrt{1+u^2}$ 且 $|\dot u|\le a/c$。因两端静止，$|u(t)|\le b(t)=(a/c)\min(t,H-t)$。给定 $0\le h\le A$，令 $u_h(t)=\min(h,b(t))$。将前后两段加减速和中间匀速段积分，得到每半程的归一化位移与固有时比

$$
r(h)=\frac{h}{\sqrt{1+h^2}}+\frac{1/\sqrt{1+h^2}-1}{A},
\qquad Q(h)=\frac{\operatorname{arsinh}h}{A}+\frac{1-h/A}{\sqrt{1+h^2}}.
$$

峰值 $h$ 对应速率 $ch/\sqrt{1+h^2}$。由 $r'(h)=(1-h/A)/(1+h^2)^{3/2}$，函数 $r(h)$ 从零严格增加到 $r(A)=(\sqrt{1+A^2}-1)/A$。这也是可达最远赤道位置，因为 $u_A=b$ 在每一时刻都给出最大的前向速度。这与[静止到静止的最早到达时间](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)给出相同的可达范围 $0\le r\le r(A)<1$。对可达的 $r$，用 $r(h)=r$ 选定唯一的 $h$。在每个时刻，函数 $(1+hu)/\sqrt{1+u^2}$ 对 $u\le b(t)$ 恰在 $u_h(t)$ 最大。其积分是固有时加上 $h$ 倍的位移除以 $c$；后项在指定端点间固定。因此在回程反向重放这段运动，便取到全程固有时比的上界 $Q_a(r)=Q(h)$，对应的最大固有时为 $TQ_a(r)$。

取 $\nu=1/3$，有 $r=3/5$。刚够到达这个赤道位置的推力满足 $aT/c=8r/(1-r^2)=15/2$，此时 $h=A=15/8$。钟可积累的最大固有时比为 $8\log(4)/15\simeq0.73936$。理想瞬时折返对应的有理数是 $4/5$。两个数的差可以在保持实验室总预算和中点不变时，由同一协议下的随行钟检验。

<a id="clock-field-equator-bounded-clock-range"></a>

**在同样的加速度与赤道预算内，旅钟能读出哪些固有时？** `MODEL` 沿用[三个静止事件](#clock-field-equator-acceleration-limited-clock)，要求每个半程沿直线朝其目的地单调运动，容许驻留。记 $H=T/2$、$A=aH/(2c)>0$、$r=d/(cH)$、$B(s)=s/\sqrt{1+s^2}$。以极限固有加速度从静止升到动量参数 $s$ 再减回零，两段占半程时间的比例为 $s/A$，产生归一化位移 $D(s)=(\sqrt{1+s^2}-1)/A$，使固有时相对于实验室时间损失比例 $F(s)=(s-\operatorname{arsinh}s)/A$。

`ARGUED` 对 $0<r\le D(A)$ 令 $h=\sqrt{(1+Ar)^2-1}$，令 $p$ 为上一段达到最大固有时时的巡航参数，即 $D(p)+(1-p/A)B(p)=r$。整个往返的固有时比恰能取到闭区间
$$
1-F(h)\ \le\ \frac{\tau}{T}\ \le\ Q(p)
=\frac{\operatorname{arsinh}p}{A}+\frac{1-p/A}{\sqrt{1+p^2}} .
$$
为证下界，考察一个半程，其峰值动量记为 $k$。对 $[0,k]$ 上任意连续非负函数 $f$，把积分在首次到达峰值时分开，两段均有 $\int f(u)|\dot u|\,dt\ge\int_0^k f(s)\,ds$。由 $|\dot u|\le 2A/H$，半程的时间平均满足 $\langle f(u)\rangle\ge A^{-1}\int_0^k f(s)\,ds$。取 $f=B$ 得 $D(k)\le r$，故 $k\le h$。令 $g(s)=s/(\sqrt{1+s^2}+1)$，则 $gB=1-1/\sqrt{1+s^2}$ 是瞬时钟损失。再取 $f(s)=[g(k)-g(s)]B(s)$，可得钟损失均值至多为 $F(k)+(r-D(k))g(k)$。此上界对 $k$ 的导数为 $(r-D(k))g'(k)\ge0$，因而损失最多为 $F(h)$。

取任意 $p\le k\le h$，按极限加速度升降到峰值 $k$，并以该峰值巡航半程时间的 $C=(r-D(k))/B(k)$，将剩余时间用于驻留。因为 $D(k)\le r$ 且 $D(k)+(1-k/A)B(k)$ 随 $k$ 增加，故 $0\le C\le1-k/A$。所得钟读数连续地从 $Q(p)$ 变到 $1-F(h)$，在返程重复即可取遍整个区间。$r=0$ 时全程静止。$r=D(A)$ 时上下界重合，必以饱和加速、减速走完每个半程。

`CERT` 取 $A=13/9,\ r=6/13$。最大、最小固有时两种半程的峰值速率分别为 $3c/5$ 和 $4c/5$，对应 $p=3/4,\ h=4/3$。两种钟比依次为 $(5+9\log2)/13$ 与 $(1+9\log3)/13$。两只旅钟一次同行，一只去程取最大、返程取最小，另一只交换顺序。把最小方案的驻留放在半程出发前；两钟均在规定时刻抵达赤道并静止。回到原点时两只钟同读 $T(6+9\log6)/26$，在赤道会合时却相差 $T[4-9\log(3/2)]/26\simeq0.013493T$。

<a id="clock-field-unmatched-clock-laws"></a>

**丢掉逐条配对后，圆弧展度与走钟率还能检验同一组路线吗？** `MODEL` 沿用[三个指定事件的固有时上界](#clock-field-rational-equatorial-budget)。每次取一个有理参数 $\nu$，中点相对位移为 $r=2\nu/(1+\nu^2)$，几何上限为 $Q=\sqrt{1-r^2}$。实验分别保留同一总体的几何上限和固有时比 $B=\tau/T$，丢掉配对编号。横展若用圆盘面积比表示，则 $r^2=1-Q^2$。若 $B$ 来自频谱探测器，须使其每次使用的恒定速率等于该次独立标定的 $\tau/T$。以下把两份分布作为输入。允许两段在平直时空内作分段因果运动、理想瞬时转向，仅规定三个事件。[从全延迟零点读数恢复钟率分布](ch03-s04-s09-s01-prime-jump-calibration.md#jump-all-delay-clock-law)

`ARGUED` 写 $F_X(x)=\Pr(X\le x)$。在符合两个边缘分布的所有配对中，违反 $B\le Q$ 的最小比例为
$$
p_*=\sup_x [F_Q(x)-F_B(x)]_+.
$$
任一阈值下，$\Pr(Q\le x<B)$ 至少为 $F_Q(x)-F_B(x)$。反过来取均匀变量 $U\in(0,1)$，令 $B=F_B^{-1}(U)$、$Q=F_Q^{-1}((U+p_*)\bmod 1)$，采用左分位数并略去零测端点。当 $0<U<1-p_*$ 时，由 $F_B\ge F_Q-p_*$ 可得 $B\le Q$。因此 $p_*=0$ 恰好给出全体可配对的条件。它也充分保证几何可实现。对每对 $0\le B\le Q$ 取 $a=\sqrt{1-B^2}\ge r$。去程在位移轴上以 $+ac,-ac$ 行进，两段各占该半程的 $(1+r/a)/2,(1-r/a)/2$，回程反向重放。如此达到指定中点与终点，且速率大小恒定。$a=0$ 时可原地静止。$B=0$ 用分段光线实现，钟时读数按零固有时理解。若再指定圆弧导轨或给出加速度上限，可行集会缩小。[随机序的最小违例概率，del Barrio 等](https://arxiv.org/abs/1804.02905)

`ARGUED` 在每条可行路线内，记 $w=\boldsymbol v/c$、$f=\sqrt{1-|w|^2}$，$\mu$ 在两个半程分别取该半程内 $w$ 的均值，$\langle\cdot\rangle_t$ 表示整段实验室时间平均。因为两半程均有 $|\mu|=r$，且 $\langle f\rangle_t=B$，展开平方即得
$$
\left\langle|w-\mu|^2\right\rangle_t+\operatorname{Var}_t(f)=Q^2-B^2.
$$
于是两份未配对的二阶矩之差 $\mathbb E Q^2-\mathbb E B^2$ 给出总体的两项偏离之和。它在可行总体中为零，当且仅当几乎每条路线的各半程以恒定速度向量行进。上面的定速构造让第一项单独达到整个差值。方位角仍可自由转动。[固定路长下的标量速率方差](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-proper-speed-budget)

`CERT` 取 $\nu=1/2,1/3$ 各半，故 $Q=3/5,4/5$ 各半。若 $B=1/2,17/20$ 各半，平均值通过检验，$\mathbb EB=27/40<7/10=\mathbb EQ$。二阶矩也通过，$\mathbb EB^2=389/800<1/2=\mathbb EQ^2$。然而在 $x=4/5$ 有 $p_*=1/2$，至少一半记录违反三事件几何。若把 $17/20$ 改为 $3/4$，则 $p_*=0$，总体两项偏离之和恰为 $1/2-13/32=3/32$。

<a id="clock-field-sharp-velocity-dispersion"></a>

**一条已配对的钟记录至少需要多少速度变化？** `MODEL / ARGUED` 在[三个事件的逐程方差恒等式](#clock-field-unmatched-clock-laws)中，固定中点相对位移 $r$ 和实测固有时比 $B$，其中 $r^2+B^2\le1$。令 $V=\langle|w-\mu|^2\rangle_t$ 测量每半程速度向量相对其均值的偏离。对 $B>0$ 写 $k=\min\{1,(1-r)/B\}$、$g(y)=2y/(1+y^2)$。允许分段光线和理想转向时，全部可能值恰为
$$
1-r^2-Bg(k)\le V\le1-r^2-B^2.
$$
当 $B=0$ 时 $V=1-r^2$。为证下界，以 $f/B$ 对实验室时间重新加权，其中 $f=\sqrt{1-|w|^2}$。取 $y=f/(1+|w|)\in[0,1]$，则 $g(y)=f$ 且 $fy=1-|w|$。加权后的 $y$ 均值为 $(1-\langle|w|\rangle_t)/B\le k$，因为两半程的平均速度大小均为 $r$。$g$ 在 $[0,1]$ 上单调且凹，故 $\langle f^2\rangle_t/B\le g(k)$。代入 $V=1-r^2-\langle f^2\rangle_t$ 得所求下界，上界则用 $\langle f^2\rangle_t\ge B^2$。

上界由恒定速率大小、适时反向实现。为达下界，在 $k<1$ 时令每半程的 $B/g(k)$ 比例以相对速度 $(1-k^2)/(1+k^2)$ 前进，其余时间沿同一方向走光线，归程反向。由 $B^2\le1-r^2$ 得 $B/g(k)\le1$。当 $k=1$ 时，半程内静止的比例取 $B$，正、反向光线的比例分别为 $(1-B+r)/2,(1-B-r)/2$，均非负。两种方案均实现规定的半程位移和总钟时。在各半程内按同一比例压缩、串接上下端点的速度安排，可得到区间内每一个值。光线段按零固有时计，实际钟的最大速度若低于光速，所给下界仍有效，取等则须重新检验。

`CERT` 对有理参数 $\nu=1/3$，中点相对位移是 $r=3/5$。若钟读出 $B=2/3$，则 $k=3/5$、$g(k)=15/17$，从而 $22/425\le V\le44/225$。下界路径在每半程的 $34/45$ 时间以 $8c/17$ 前进，其余 $11/45$ 沿同向光线前进。它与恒速上界路径在相同三个事件上的钟读数一致，速度向量离散度不同。

<a id="clock-field-unpaired-clock-confidence"></a>

**计时有误差、两批样本数不等时，能以多大置信度检出不相容？** `MODEL` 记位移给出的上限为 $Q$，固有时比为 $B$，以 $p_*=\sup_x[F_Q(x)-F_B(x)]_+$ 表示任何配对都无法消除的超界比例。预先固定样本数 $m,n$，几何组的 $m$ 个真实值各自独立同分布，走钟组的 $n$ 个真实值亦同。两组之间可以相关。每条记录给出确定包含真值的区间 $[Q^-,Q^+]$ 或 $[B^-,B^+]$。若归一化位移在 $[r^-,r^+]\subset[0,1]$，则取 $Q^-=\sqrt{1-(r^+)^2}$、$Q^+=\sqrt{1-(r^-)^2}$。若钟时和实验室时间分别落在非负区间 $[\tau^-,\tau^+]$、$[T^-,T^+]$，且 $T^->0$，则把 $[\tau^-/T^+,\tau^+/T^-]$ 与 $[0,1]$ 相交即可得到钟率区间。[无配对时的几何可行条件](#clock-field-unmatched-clock-laws)

`ARGUED` 用 $\widehat F$ 表示对应端点的经验分布函数，两组分别以 $1/m,1/n$ 为每条记录的权重。取 $0<\alpha<1$，计算
$$
D_-=\sup_x[\widehat F_{Q^+}(x)-\widehat F_{B^-}(x)]_+,\qquad
D_+=\sup_x[\widehat F_{Q^-}(x)-\widehat F_{B^+}(x)]_+,\qquad
E=\sqrt{\frac{\log(4/\alpha)}{2m}}+\sqrt{\frac{\log(4/\alpha)}{2n}}.
$$
遍历区间端点的不同取值即可计算两个上确界。在至少 $1-\alpha$ 的概率下，
$$
\max(0,D_--E)\le p_*\le\min(1,D_++E).
$$
这是因为端点的经验分布从两侧夹住真实样本的经验分布。对两批真实样本各用双侧 Dvoretzky–Kiefer–Wolfowitz 不等式，单批失败概率至多 $\alpha/2$，再取并集界即可。即使阈值是看完数据才选择，$D_->E$ 也能以至多 $\alpha$ 的误报率排除 $p_*=0$。若几何与钟率区间的宽度分别有预定上界 $u_Q,u_B$，则 $\sup_x[F_Q(x-u_Q)-F_B(x+u_B)]>2E$ 足以让该检验以至少 $1-\alpha$ 的概率检出。理由是 $Q^+\le Q+u_Q$、$B^-\ge B-u_B$，故 $D_-$ 至多比这一分布差的上确界低 $E$。[Massart 的双侧经验分布界](https://doi.org/10.1214/aop/1176990746)

`CERT` 取 $Q=3/5,4/5$ 各半、$B=1/2,17/20$ 各半，仪器误差至多 $0.01$，以读数为中心报半宽 $0.01$ 的区间。两侧区间宽度至多为 $0.02$。在 $x=0.825$，$F_Q(0.805)-F_B(0.845)=1/2$。取 $m=800,n=200,\alpha=0.05$，得 $E<0.157$，达到上述检出条件。若两批实际采样中各自恰有一半落在两个水平上，则不论有界误差的方向，$D_-=1/2$，此次的 $95\%$ 置信下界大于 $0.343$。反过来，固定 $Q=0.80$ 时，真实钟率恒为 $0.79$ 或恒为 $0.81$ 的两种总体均可永远报 $0.80$。二者的 $p_*$ 分别为零与一，重复同一精度的测量无法分辨。

<a id="clock-field-three-preparation-measures"></a>

**相同到达时刻能否确定观察者读到的钟率分布？** `MODEL` 在三个指定事件的实验中取每半程匀速直行的路线。所有路线在实验室时间 $T$ 重逢，沿途钟率为 $X=\tau/T=(1-\nu^2)/(1+\nu^2)$，中点相对位移为 $r=2\nu/(1+\nu^2)$。其他路线的 $X$ 给出固有时比的上限。在有理参数 $\nu$ 的连续完备化 $[0,1]$ 上，以 $(r\cos\phi,r\sin\phi,X)$ 为单位上半球坐标。每次从指定制备抽一条路线，方位角 $\phi$ 独立且均匀。关于“均匀”的三种实验约定分别是在参数区间按长度抽样、在赤道投影圆盘按面积抽样、在半球表面按面积抽样。[三事件固有时上界](#clock-field-rational-equatorial-budget)

`ARGUED` 记 $F(x)=\Pr(X\le x)$。由 $\nu=\sqrt{(1-X)/(1+X)}$ 得到第一行。圆盘的半径分布满足 $\Pr(r\le a)=a^2$，而半球的面积元是 $|dX|\,d\phi$，分别给出后两行。钟率均值可由 $\int_0^1[1-F(x)]\,dx$ 求得。

| 制备的参考测度 | $F(x)$，$0\le x\le1$ | $\Pr(X\le3/5)$ | $\Pr(X\le4/5)$ | $\mathbb E X$ |
|---|---:|---:|---:|---:|
| 参数区间长度 | $1-\sqrt{(1-x)/(1+x)}$ | $1/2$ | $2/3$ | $\pi/2-1$ |
| 投影圆盘面积 | $x^2$ | $9/25$ | $16/25$ | $2/3$ |
| 半球表面积 | $x$ | $3/5$ | $4/5$ | $1/2$ |

若三种制备按经典概率 $u,d,1-u-d$ 混合，在两个阈值处测得的占比分别记为 $P_1,P_2$。则
$$
\binom{P_1-3/5}{P_2-4/5}
=\begin{pmatrix}-1/10&-6/25\\-2/15&-4/25\end{pmatrix}\binom{u}{d}.
$$
行列式为 $-2/125$，故这两个占比唯一恢复此三类模型的混合比例。所得比例非负且和为一，等价于观测点落在表中三个概率对构成的闭三角形内。这些比例描述逐次选择的路线。计算相干合束的输出还须指定各路线的复振幅、传播相位及合束器。

`CERT` 有限个有理钟率即可精确复现两个阈值占比。将 $[0,1]$ 等分为 $m$ 格，其中 $6\mid m$，以各格左端点为有理制备参数。给每格的概率取为函数 $v$、$r(v)^2$ 或 $1-X(v)$ 在两端的增量，分别对应表中三行。这些有理权重均非负，且总和为一。两道阈值对应 $\nu=1/2,1/3$，恰好都是格点。因此它们两侧的质量完整保留。由于 $|X'(\nu)|=4\nu/(1+\nu^2)^2\le2$，每条记录产生的钟率变化至多 $2/m$，有限制备的平均钟率也在该误差内趋于表中的均值。钟率读数与方位角无关，选有限个等权方位即可复现相同的阈值统计。

<a id="clock-field-preparation-threshold-spacing"></a>

**两道不同的钟率阈值是否总能区分三种制备，间距又影响哪种误差？** `MODEL / ARGUED` 在[三种连续制备](#clock-field-three-preparation-measures)的经典混合中，按参数长度、圆盘面积、半球面积抽样的权重分别为 $u,d,1-u-d$。对内部阈值 $x$ 记 $P(x)=\Pr(X\le x)$、$v=\sqrt{(1-x)/(1+x)}$、$b(x)=x(1-x)$。按三种分布函数展开并消去半球项，得
$$
y(x)=\frac{x-P(x)}{b(x)}=uR(x)+d,\qquad R(x)=\frac{(1-v)(1+v^2)}{2v(1+v)}.
$$
作为 $v$ 的函数，$R$ 的对数导数为 $-1/(1-v)+2v/(1+v^2)-1/v-1/(1+v)<0$，因 $0<v<1$ 时 $2v/(1+v^2)<1/v$。故 $R$ 随 $x$ 严格增加。任意 $0<x_1<x_2<1$ 唯一确定 $u=(y_2-y_1)/(R_2-R_1)$ 和 $d=y_1-uR_1$。下标表示在相应阈值的取值。对原始概率读数，行列式为 $b_1b_2(R_1-R_2)$。固定 $x_1=x$、令 $x_2=x+h$，其值为 $-b(x)^2R'(x)h+O(h^2)$。在端点 $0,1$ 三种连续分布各自给出相同的读数。

若每个概率读数各有绝对误差至多 $e$，线性反演所得 $u$ 的误差至多 $e(1/b_1+1/b_2)/(R_2-R_1)$。两读数的误差取相反符号即达到此界。在 $3/5,4/5$ 处它等于 $25e$。固定 $x=3/5$ 时 $bR'=29/96$，故相邻阈值的放大因子渐近为 $192/(29h)$。只要 $h$ 很小，即使两条观测方程线性独立，求解时也会将读数误差除以一个很小的差值。

`ARGUED` 只考虑独立试次的抽样误差，假定阈值比较准确。以各阈值的样本比例代入上式，估计量记为 $\widehat u$，保留原始反演值。固定内部 $x$ 和混合总体，写 $P=P(x)$、$f=P'(x)>0$、$b=b(x)$。对同一组 $n$ 个钟值各作两次阈值比较，或为每个阈值各独立抽取 $n$ 个钟值，分别有
$$
\lim_{h\downarrow0}nh\,\operatorname{Var}(\widehat u_{\rm shared})
=\frac{f}{b^2R'(x)^2},\qquad
\lim_{h\downarrow0}nh^2\,\operatorname{Var}(\widehat u_{\rm independent})
=\frac{2P(1-P)}{b^2R'(x)^2}.
$$
共用记录时，两次点击之差正是落在 $(x,x+h]$ 内的指示量，其方差为 $fh+O(h^2)$。其余由 $1/b_1-1/b_2=O(h)$ 乘以第一道阈值的指示量产生的方差和协方差修正均为 $O(h^2)$。独立抽样时，两项方差相加。两种协议各比较阈值 $2n$ 次，分别需要 $n$ 和 $2n$ 个独立钟值。共用读数降低了这项抽样代价，单独的阈值标定偏差仍服从上面的确定性误差界。

## 钟场、平移导轨与重逢协议 {#clock-field-guides-and-reunions}

<a id="clock-field-rational-clock-split"></a>

**同一圆弧展度、端点与实验室总时能给出哪些随行钟读数？** `MODEL` 取 §38.18.2 的直径截面。外半圆半径为 $R$，内侧 S 线由两个半径为 $R/2$ 的半圆相切而成。两条导轨各长 $L=\pi R$，到直径轴的最大距离分别为 $R$ 和 $R/2$。实验室的时空度量取 $ds^2=-c^2dt^2+dx^2+dy^2$，导轨弧长按 $d\ell^2=dx^2+dy^2$ 计算。每条导轨从同一起点到同一终点正向走完一次，实验室总时固定为 $T$。记 $\lambda=L/(cT)<1$，用 $zT$ 到达半弧长标记。S 线的标记是两半圆的相切点。[太极 S 弧的几何与公共弧长速率](#clock-field-fixed-clock-field)

`ARGUED` 在 $\lambda/2\le z\le1-\lambda/2$ 时，按半段分别对 $\sqrt{1-v^2/c^2}$ 用 Jensen 不等式，可得规定标记时刻下的最大固有时比
$$
\frac{\tau_{\max}(z)}{T}
=\sqrt{z^2-(\lambda/2)^2}+\sqrt{(1-z)^2-(\lambda/2)^2}.
$$
两半段分别取恒定的弧长速率即可取等。右边关于 $z$ 对称且严格凹，故总预算给定时唯一最优分配为 $z=1/2$，其上界 $\sqrt{1-\lambda^2}$ 由全程匀速达到。因果边界上的光速段按零固有时计。半径只在给定导轨后通过所走弧长进入这个实验，钟还须记录历时或标定速率。

`CERT` 取 $\lambda=15/17$。在任一导轨上匀速 $15c/17$ 行进，钟读出 $8T/17$。保持同一导轨，把两半弧长的实验室时长改为 $61T/136,75T/136$，则速率依次为 $60c/61,4c/5$。对应的固有时为 $11T/136,45T/136$，合计 $7T/17$。这些钟比全部有理，实际半圆半径仍为 $R=15cT/(17\pi)$。

另取同一平直度量，以 $c=1$ 为单位，比较从 $(0,0)$ 到 $(3,4)$ 的直达线段与经 $(3,0)$ 转直角的两条线段。固定 $T=661/60$，各段取恒速。第一种折路分时为 $(15/4,109/15)$，各段固有时为 $(9/4,91/15)$，合计 $499/60$。第二种分时为 $(87/20,20/3)$，各段固有时为 $(63/20,16/3)$，合计 $509/60$。直达钟按全程匀速读出 $589/60$。每项均可由 $\tau_j^2=(\Delta t_j)^2-\ell_j^2$ 核验。在相同出发、到达事件之间，只改变通过同一空间直角的时刻，就能让折路钟在终点相差 $1/6$。此例的直角在实验室欧氏平面内，S 导轨本身的连接处具有公共切线。

<a id="clock-field-fixed-clock-field"></a>

**同一对端点的全部 S 弧能测出空间钟速吗？** `MODEL` 取圆盘直径 $[-R,R]$ 为 $x$ 轴，以规定的平面速度 $v$ 沿 §38.18 的弧行进。被动时钟积累 $T=v^{-1}\int L(x,y)\,d\ell$，其中 $L>0$ 为静态场。固定圆心与半径，左、右内弧半径为 $pR,(1-p)R$。记 $\sigma=+1$ 表示左臂与外弧均向上弯，右臂向下，$\sigma=-1$ 为其镜像。可在别处移动圆心并缩小半径的实验还提供空间导数。[移动中心时的钟场判据](appendix-a-two-shape-tangent-clocks.md#ou-s-arc-clock-calibration)

`ARGUED` 设 $L=a+bx+cy+dx^2+exy+fy^2$，测得 $D_\sigma(p)=v(T_{\mathrm{outer},\sigma}-T_{\mathrm{S},\sigma})$。则
$$
D_\sigma(p)=\frac{\pi R^3}{2}p(1-p)(d+3f)+\sigma\big[4R^2(1-p)c+2R^3p(1-p)e\big].
$$
代入半圆参数 $x=x_0+r\cos\theta,\ y=\sigma r\sin\theta,\ d\ell=r\,d\theta$ 即可逐项核算。上下镜像的平均给出 $d+3f$，半差除以 $1-p$ 给出关于 $p$ 的仿射函数，从两个不同分点可分别读出 $c,e$。故每一换向位置均等时的充要条件是 $c=e=d+3f=0$。即使保留每条整路的绝对时长，仍恰有两个线性独立的不可见方向 $x$ 与 $3x^2-y^2-R^2$。这是因为外弧两侧时间的均值乘以 $v/(\pi R)$ 等于 $a+R^2(d+f)/2$。再以同圆的垂直直径做同样实验，可读出 $b,f+3d$，从而确定全部六个系数。

一般光滑场的不可见扰动构成无限维空间，即使另读出每段内弧的绝对时长。为构造这样的场，在开上半圆盘置 $u=x+R,\ t=R-x$，以下两数分别为过该点的左、右端点半圆的半径，
$$
r=\frac{u^2+y^2}{2u},\qquad s=\frac{t^2+y^2}{2t}.
$$
它们将上半盘映到 $0<r,s<R,\ r+s>R$，逆式为 $u=2R(R-s)/(2R-r-s),\ y=\sqrt{2ru-u^2}$。记 $J=|\partial(r,s)/\partial(x,y)|$。固定 $r$ 的弧长元为 $|\nabla r|\,ds/J$，固定 $s$ 时交换两字母。由于 $|\nabla r|=r/u,\ |\nabla s|=s/t$ 且 $u(R-r)=t(R-s)$，两族弧长元分别为 $r(R-r)w\,ds$ 和 $s(R-s)w\,dr$，其中 $w=1/[Ju(R-r)]>0$。任取紧支撑于该三角形内部的光滑函数 $\psi$，令 $h=(\partial_r\partial_s\psi)/w$，并在上半盘以外延为零。沿任一族弧对 $h$ 积分都是紧支撑导数的积分，故为零。用不相交的小矩形作支撑可产生任意多个独立扰动。只要 $|\epsilon|$ 足够小，正钟场 $1+\epsilon h$ 与恒定场 $1$ 在每条外弧和每条内臂上给出完全相同的时长。

<a id="clock-field-translated-clock-field"></a>

**分点、半径和朝向都固定，只平移圆弧体，能辨认空间钟速吗？** `MODEL` 取[固定端点的钟场实验](#clock-field-fixed-clock-field)，设半径 $R>0$，分点 $p=1/2$，外半圆向上，S 弧左臂向上、右臂向下。将整个装置平移到平面上各个中心 $a$，保持参考弧速 $v$。设钟速为常数背景 $L_0$ 加局部扰动 $q\in L^2(\mathbb R^2)$。记 $\mu$ 为外弧的弧长测度减去 S 弧的弧长测度，$M q(a)$ 为两路钟差乘以 $v$。于是
$$
M q(a)=\int q(a+x)\,d\mu(x).
$$
常数背景因两路等长而抵消。对平方可积扰动，上式对几乎处处的中心有定义。

`ARGUED` 知道所有中心的精确钟差，就唯一确定 $q$（按几乎处处相等计）。紧支撑使 $\widehat\mu$ 为实解析的复值函数。外半圆的高度一阶矩 $\int y\,d\ell=2R^2$，S 弧两段的高度矩正好抵消。因此 $\partial_{\xi_y}\widehat\mu(0)=-2iR^2$，这里傅里叶核取 $e^{-i\xi\cdot x}$。非零实解析函数的零集为零测集。由 $\widehat{Mq}(\xi)=\widehat\mu(-\xi)\widehat q(\xi)$，相同钟差意味着两个扰动的傅里叶变换几乎处处相同。

即使能扫描整个平面，仍没有对全部扰动统一有效的 $L^2$ 逆误差界。取非零实光滑紧支撑函数 $\chi$ 和 $q_k(x)=\chi(x)\cos(kx_1)$。有 $\|q_k\|_2\to\|\chi\|_2/\sqrt2$，同时 $\|Mq_k\|_2\to0$。对固定 $\xi$，每段半圆上加权测度 $e^{-i\xi\cdot x}d\ell$ 在横轴的投影有可积密度，端点的平方根奇异性可积。黎曼–勒贝格引理给出 $\widehat\mu(\xi\pm k e_1)\to0$。将此式用于调制后的 $\widehat\chi$，由有界收敛估计与普朗歇雷尔等式即得钟差的极限。取 $L_0>\|\chi\|_\infty$ 可使所有示例都为正钟速场。这个结论针对按规定速度沿弧移动的钟和可平移的平面模型。

<a id="clock-field-translated-orthogonal-response"></a>

**平移同一圆弧体时，再把装置转一个直角能改善哪些钟场读数？** `ARGUED` 对[平移实验](#clock-field-translated-clock-field)的均分截面，记水平朝向的钟差测度为 $\mu$。考察空间波数 $(k,0)$，则
$$
\widehat\mu(k,0)=\pi R[J_0(Rk)-\cos(Rk/2)J_0(Rk/2)]
=-\pi R^3 k^2/16+O(R^5 k^4).
$$
这里 $J_0(s)=\pi^{-1}\int_0^\pi\cos(s\cos t)\,dt$。外弧给出第一项，两内臂的中心位移 $\pm R/2$ 合成余弦因子。沿直径变化的长波钟速只有二阶响应。一旦将装置转过 $\pi/2$，同一波向的读数便有一阶项，因为原装置的高度一阶矩为 $2R^2$。

设 $\mu_\perp$ 为转过直角后的钟差测度。任意波矢 $\xi$ 上，将两个复乘子的一阶项合并，所得向量的范数为 $2R^2|\xi|$。每个分量余项的绝对值至多 $\pi R^3|\xi|^2$，因为 $|e^{-it}-1+it|\le t^2/2$，测度的总变差至多 $2\pi R$ 且支撑在半径 $R$ 内。若钟速扰动的频谱位于 $k_{\min}\le|\xi|\le1/(\sqrt2\pi R)$，其中 $k_{\min}>0$，则普朗歇雷尔等式给出
$$
R^2 k_{\min}\|q\|_2\le \left(\|M q\|_2^2+\|M_\perp q\|_2^2\right)^{1/2}.
$$
在这个已知频带上，两次平面扫描给出了全方向均适用的误差控制。对未标定的常数背景，两种朝向的差分读数仍为零。

<a id="clock-field-reunion-gyroscope"></a>

**两只钟走不同的太极弧，能否以相同速度重逢、读数相同，而携带的陀螺相差一个直角？** `MODEL` 在平直闵可夫斯基时空的同一惯性实验室里，以恒定速率 $0<v<c$ 走[外半圆与内侧 S 弧](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-octant-clock-grid)。从左向右外弧向上，内弧先向上、再向下。外弧随后沿下半圆从右回到左。S 弧的返程走去程关于竖直中线的镜像，从右向左。两条回路均长 $2\pi R$，出发和重逢时两只钟的速度都竖直向上，故在同一事件有同一瞬时静止系，可以直接比较两支初始对齐的无力矩陀螺。取 $\gamma=(1-v^2/c^2)^{-1/2}$，两只钟积累的固有时相同，均为 $2\pi R/(\gamma v)$。

`ARGUED` 用实验室坐标轴经无转动洛伦兹推动所确定的瞬时静止标架，描述费米–沃克输运的陀螺。在匀速平面运动中，若速度方向转过有符号角 $d\theta$，陀螺在该标架中转过 $-(\gamma-1)d\theta$。外圆的速度方向共转 $-2\pi$，四段内弧则依次转 $-\pi,+\pi,+\pi,-\pi$。因此在共同的最终静止系中，外路陀螺相对内路转过 $2\pi(\gamma-1)$，向量方向按 $2\pi$ 取模。取 $v=3c/5$，则 $\gamma=5/4$，两路输运的相对转动是绕平面法线转过 $\pi/2$。若两支陀螺的自旋轴起初在平面内且对齐，重逢时两轴恰相差 $\pi/2$。若初始自旋轴均沿法线，重逢时仍然对齐。此处采用平面物理陀螺的输运律。[托马斯转动与静止标架](https://www.nature.com/articles/s41598-022-20942-w)

实验缩小时还要计入推动钟的代价。在半径为 $r$ 的各段，固有加速度为 $\gamma^2v^2/r$。若大小至多为 $a_{\max}>0$，分点比例为 $p$，则 $(\gamma^2-1)c^2\le a_{\max}R\min(p,1-p)$。因此优化所有分点之后，未按 $2\pi$ 折回的相对转角至多为
$$
2\pi\left(\sqrt{1+\frac{a_{\max}R}{2c^2}}-1\right).
$$
在等分截面上取达到加速度上界的速率即可取等。这里允许拼接处加速度改变方向或大小，速度连续，两个钟在重逢时继续运动。要得到上述直角至少需 $R=9c^2/(8a_{\max})$，在固定加速度预算下缩小至零时可达转角也趋零。

<a id="clock-field-proper-speed-budget"></a>

**速度方差能将太极回路的固有时亏量夹得多紧？** 在[等速重逢实验](#clock-field-reunion-gyroscope)中固定实验室总时长 $T$、路程 $\ell=2\pi R$、平均速率 $m=\ell/T$ 与速率上限 $m<V<c$。对 $0\le v(t)\le V$ 的可测调度，[限速时钟区间](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)已经给出两个端点。记 $f(w)=\sqrt{1-w^2/c^2}$，$\tau=\int_0^T f(v(t))\,dt$。若时间平均的速率方差为正，固定平均速率的最优界为
$$
Q_m(0)\le\frac{f(m)-\tau/T}{\operatorname{Var}(v)}\le Q_m(V),\qquad
Q_m(x)=\int_0^1(1-s)\frac{ds}{c^2 f(m+s(x-m))^3}.
$$

`ARGUED` 泰勒公式给出 $f(m)+f'(m)(x-m)-f(x)=(x-m)^2 Q_m(x)$。对时间取平均，一阶项消失，所求比值就是按 $(v-m)^2$ 加权的 $Q_m(v)$ 平均值。定义 $Q_m$ 的被积函数随 $x$ 增大，故两端给出最小值与最大值。要逼近任一端，用时间占比 $p$ 取速率 $x=0$ 或 $x=V$，其余时间取 $(m-px)/(1-p)$。当 $p$ 足够小时两种调度都可行，平均速率均为 $m$，后一段对速率方差的贡献仅为 $O(p^2)$。令 $p\downarrow0$，两个极限比分别达到界中的常数。两钟走相同路程且在同一事件抵达时，各自调度的速率方差因而约束了相对于匀速读数的亏量。这里的调度只受速率上限约束。

<a id="clock-field-reunion-clock-field"></a>

**只读重逢时的钟，沿途的哪一项区域差异会消失？** `MODEL` 按[等速重逢](#clock-field-reunion-gyroscope)的两条平面回路，改读[被动钟场](#clock-field-fixed-clock-field)的累积量 $T=v^{-1}\int L\,d\ell$。固定端点与半径 $R$，沿横轴向右为 $x$ 正向，竖直向上为 $y$ 正向。设
$L=a+bx+cy+dx^2+exy+fy^2$ 在整个圆盘上为正。内侧去程的左上臂半径为 $pR$，右下臂半径为 $(1-p)R$，返程取竖直中线的镜像。外侧去程取上半圆，回程取下半圆。

`ARGUED` 对所有 $0<p<1$，整圈钟差为
$$
v(T_{\rm out}-T_{\rm in})=\pi R^3 p(1-p)(d+3f)+4R^2(1-2p)c.
$$
两条内路彼此为 $x\mapsto-x$ 的镜像，故所有关于 $x$ 为奇的项都相消。外圆的一阶高度矩为零。内路在半径 $pR$ 的上弧上走两次，在半径 $(1-p)R$ 的下弧上也走两次，故总高度矩为 $4R^2(2p-1)$。二次偶项在上下镜像时不变，其差是单程的两倍。取 $p=1/2$ 可读出 $d+3f$，再取任一非等分分点即可读出 $c$。全部分点都等时，当且仅当 $c=0$ 且 $d+3f=0$。

例如取 $L=1+\epsilon xy/R^2$，$0<|\epsilon|<2$。所有分点的整圈读数都与均匀钟场相同。若在中途两路第一次相遇时也保存读数，去程的外路减内路为 $2\epsilon R p(1-p)/v$，返程则为其相反数。这个同一钟场给出了可测的中途差异，以及重逢计时对这项差异的精确抵消。

<a id="clock-field-rindler-reunion"></a>

**加速实验室中的两只钟何时给出不同的读数？** `MODEL` 在平直时空的林德勒坐标中取度规 $ds^2=-c^2(1+ay/c^2)^2dt^2+dx^2+dy^2$，其中 $a$ 为 $y=0$ 处实验室沿 $y$ 轴的有符号固有加速度，$t$ 是该处静止钟的时间。沿既定导轨保持坐标速率 $d\ell/dt=v$。位于 $y$ 的静止观察者只需把当地速率调为 $v/(1+ay/c^2)$。设 $\epsilon=aR/c^2,\ \beta=v/c,\ \gamma=(1-\beta^2)^{-1/2}$，取 $0<\beta<1$ 且 $|\epsilon|<1-\beta$，整条导轨都满足类时条件。内路取等分 S 弧，向上弯的左臂和向下弯的右臂各有半径 $R/2$，回程沿其关于竖直中线的镜像。外路沿半径 $R$ 的上半圆去、下半圆回。两只钟分别在 $t=\pi R/v$ 的远端和 $t=2\pi R/v$ 的起点相遇。[闭路几何与速度](#clock-field-reunion-gyroscope) · [林德勒坐标与静止观察者](https://pup-assets.imgix.net/onix/images/9780691207391/9780691207391.pdf#page=42)

`ARGUED` 令 $F(z)=\sqrt{(1+z)^2-\beta^2}$，$G(z)=[F(z)+F(-z)]/2$。运动钟沿导轨积累的固有时间为 $d\tau=F(ay/c^2)d\ell/v$。远端相遇时，外路钟减内路钟的读数为 $(R/v)\int_0^\pi[F(\epsilon\sin\theta)-G(\epsilon\sin\theta/2)]\,d\theta$，在固定 $\beta$ 下等于 $(R/v)[2\gamma\epsilon+O(\epsilon^2)]$。回到起点时两钟的差为
$$
\Delta\tau=\frac{2R}{v}\int_0^\pi[G(\epsilon\sin\theta)-G(\epsilon\sin\theta/2)]\,d\theta
=-\frac{R}{v}\left[\frac{3\pi}{8}\beta^2\gamma^3\epsilon^2+O(\epsilon^4)\right].
$$
因此回程消除了加速度的一阶项。对于任一允许的非零 $\epsilon$，外路钟在最后相遇时积累的固有时间严格较少。事实上 $F''(z)=-\beta^2/F(z)^3$，所以 $G'(0)=0$ 且 $G$ 在正半轴的允许区间严格递减。令 $u=|\epsilon|$，在 $[-u,u]$ 上以端值界住 $-F''$，积分两次再用 $\int_0^\pi\sin^2\theta\,d\theta=\pi/2$，可得有限场强下的读数范围
$$
\frac{3\pi R\beta^2 u^2}{8vF(u)^3}\ \le\ -\Delta\tau\ \le\ \frac{3\pi R\beta^2 u^2}{8vF(-u)^3}.
$$
导轨施力并控制速率，沿途的运动钟直接记录上述时差。这里的曲率恒为零，整个效应可在加速实验室内产生。

<a id="clock-field-local-speed-reunion"></a>

**沿途只维持当地静止观察者测得的恒速，怎样在同一事件对钟？** `MODEL / ARGUED` 沿用等分太极 S 弧与外圆的回程导轨。令 $n(y)=1+ay/c^2$，$0<\eta=|a|R/c^2<1$，两条闭路各长 $\ell=2\pi R$。若当地静止钟与量尺测得的速率固定为 $w=\beta c$，则 $dt=d\ell/(wn)$，而运动钟在该段积累 $d\tau=\sqrt{1-\beta^2}\,d\ell/w$。因此同速预跑时，两只运动钟各自过线时的累积读数相等，而起点 $y=0$ 的同一只站钟将两次过线记在不同时刻 $\ell A/w,\ell B/w$。这里外、内路对 $1/n$ 的弧长均值分别为
$$
A=(1-\eta^2)^{-1/2},\qquad B=(1-\eta^2/4)^{-1/2}.
$$
两式来自整圈平均 $(2\pi)^{-1}\int_0^{2\pi}(1+z\sin\theta)^{-1}\,d\theta=1/\sqrt{1-z^2}$。内路的上下半圆合起来给出竖直振幅 $R/2$。记 $k=A/B>1$，同一站钟的两次出发至过线时长之比即可标定 $k$。[林德勒度规与导轨](#clock-field-rindler-reunion)

保持外路当地速率为 $w$。可让内钟也按 $w$ 行进，先回到起点后停在站钟旁，等到外钟回返。采用理想瞬时停靠，等候段的固有时等于站钟经过的时间。也可令内路全程以当地恒速 $w/k$ 行进，恰好在外钟过线时到达。两方案最终重逢于同一事件 $t=\ell A/w$，内钟比外钟多走的固有时依次为
$$
\Delta\tau_{\rm wait}=\frac{\ell}{w}(A-B),\qquad
\Delta\tau_{\rm slow}=\frac{\ell}{w}\left[\sqrt{k^2-\beta^2}-\sqrt{1-\beta^2}\right].
$$
两式均严格为正。第二式中括号内的差随 $\beta$ 从 $0$ 到 $1$ 严格递增，其两端极限分别为 $k-1,\sqrt{k^2-1}$。第一式括号为 $B(k-1)>k-1$，故仅当 $B^2(k-1)<k+1$ 时，两方案的时差排序才会随速度反转。`CERT` 取 $\eta=1/2$，此时 $k=\sqrt5/2,\ B=4/\sqrt{15}$，交叉速度满足
$$
\beta_*^2=1-\frac14\left[(k+1)/B-B(k-1)\right]^2,\qquad \beta_*\simeq0.26431536.
$$
低于此速时，等候的内钟记录较多，高于此速时，匀速慢行的内钟记录较多。比较只需在最终重逢时读取随行钟。

## 改变弧形导轨的半径、方位与速度 {#clock-field-arc-guide-readings}

<a id="clock-field-two-speed-curvature"></a>

**同一套圆弧导轨用两个速率各走一遍，怎样区分实验室加速度与潮汐曲率？** `MODEL` 将[加速实验室中的等分太极回路](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rindler-reunion)置于静态度量 $ds^2=-c^2N(y)^2dt^2+dx^2+dy^2$ 中，设正函数 $N$ 四次连续可微，中心处 $N(0)=1$。写 $g=N'(0),\ k=N''(0)$。每次实验取固定坐标弧速 $v$，静止观察者测得的局部速率为 $v/N(y)$。令 $\beta=v/c,\ \gamma=(1-\beta^2)^{-1/2}$，选取 $N>\beta$ 的圆盘。两路在同一事件重逢，外路固有时减内路固有时记作 $\Delta\tau_v$。

`ARGUED` 令 $F_v(y)=\sqrt{N(y)^2-\beta^2}$，$G_v(y)=(F_v(y)+F_v(-y))/2$。上下半圆的精确钟差为 $(2R/v)\int_0^\pi [G_v(R\sin\theta)-G_v(R\sin\theta/2)]\,d\theta$。取归一化读数 $D_v(R)=8v\Delta\tau_v/(3\pi\gamma R^3)$，则
$$
\left|D_v(R)-\big[k-(\gamma^2-1)g^2\big]\right|
\le \frac{5R^2}{64\gamma}\max_{|y|\le R}|F_v^{(4)}(y)|.
$$
二阶系数来自 $F_v''(0)=\gamma k-\beta^2\gamma^3 g^2$。对偶函数 $G_v$ 取三阶泰勒展开。对 $u\ge0$，积分余项在 $u$ 和 $u/2$ 的核之差非负，因而余项之差至多为 $\max|F_v^{(4)}|(u^4-(u/2)^4)/24$（按绝对值）。代入 $u=R\sin\theta$ 并用 $\int_0^\pi\sin^4\theta\,d\theta=3\pi/8$ 即得上界。

令两次实验的 $\lambda_i=\gamma_i^2-1$ 满足 $\lambda_2>\lambda_1$，对应的小半径极限为 $d_i$。两次读数给出
$$
g^2=\frac{d_1-d_2}{\lambda_2-\lambda_1},\qquad
k=\frac{\lambda_2 d_1-\lambda_1 d_2}{\lambda_2-\lambda_1}.
$$
实验室中心的固有加速度大小为 $c^2|g|$。取 $R^\rho{}_{\sigma\mu\nu}$ 的导数项为 $\partial_\mu\Gamma^\rho_{\nu\sigma}-\partial_\nu\Gamma^\rho_{\mu\sigma}$，直接计算中心处的正交标架分量 $R_{\hat0\hat y\hat0\hat y}=N''(0)/N(0)=k$。例如线性 $N$ 可以给出非零钟差而 $k=0$。在有限半径，将测量误差和上式的四阶余项一并带入两条线性公式。这一判据依赖指定的静态度量与速率协议。

<a id="clock-field-planar-tidal-clock"></a>

**只有一个速率时，旋转导轨和保留中途读数能否辨认潮汐曲率？** `MODEL` 在[双速实验](#clock-field-two-speed-curvature)中允许光滑静态钟速 $N(x,y)$ 依赖两个平面坐标，空间度量仍为欧氏度量。固定坐标速率 $0<v<c$，于中心归一化 $N(0)=1$。记 $\boldsymbol g=\nabla N(0),\ H=\nabla^2N(0)$，以及 $K=H-(\gamma^2-1)\boldsymbol g\boldsymbol g^\mathsf T$。设等分太极弧的直径方向为单位向量 $t$，逆时针转过直角为 $n$，外弧去程朝 $n$ 弯。对于不同半径的实验，各自在对端首次相遇和最后重逢时记录外钟读数减内钟读数。定义相应极限
$$
B_t=\lim_{R\downarrow0}\frac{v\Delta\tau_{\rm far}}{2\gamma R^2},\qquad
D_t=\lim_{R\downarrow0}\frac{8v\Delta\tau_{\rm loop}}{\pi\gamma R^3}.
$$

`ARGUED` 去程弧长测度之差的一阶矩为 $2R^2 n$。整圈则是外圆减去两个半径 $R/2$、圆心为 $\pm Rt/2$ 的圆，其奇数阶矩全部为零。在 $(t,n)$ 基底，二阶矩矩阵是 $\pi R^3\operatorname{diag}(1,3)/4$。对沿途积累率 $\sqrt{N^2-\beta^2}$ 展开，其中心梯度为 $\gamma\boldsymbol g$，黑塞矩阵为 $\gamma K$。于是
$$
B_t=\boldsymbol g\cdot n,\qquad D_t=3\operatorname{tr}K-2t^\mathsf T Kt.
$$
取 $t=e_1,e_2,(e_1+e_2)/\sqrt2$，依次将整圈读数记为 $D_1,D_2,D_{45}$。令 $S=(D_1+D_2)/4$，则
$$
\boldsymbol g=(-B_{e_2},B_{e_1}),\qquad
K_{11}=(3S-D_1)/2,\quad K_{22}=(3S-D_2)/2,\quad K_{12}=S-D_{45}/2 .
$$
加回 $(\gamma^2-1)\boldsymbol g\boldsymbol g^\mathsf T$ 就得到平面内全部三个潮汐分量 $R_{\hat0 i\hat0 j}=H_{ij}$，曲率符号约定同双速实验。若只测两个坐标轴方向，纯混合曲率 $H_{12}$ 可以改变而不影响这两个整圈极限。固定速率时，四次连续可微的 $N$ 使已归一化的中途和整圈读数分别有 $O(R)$ 和 $O(R^2)$ 的截断误差。[用钟测量引力场的更一般方案](https://doi.org/10.1103/PhysRevD.98.024032)

<a id="clock-field-two-speed-all-radii"></a>

**如果一缩再缩，每次两路都等时，何时能断定整个截面的钟速相同？** `MODEL` 沿用[两种坐标弧速的实验](#clock-field-two-speed-curvature)。现在只须 $N(y)$ 连续、$N(0)=1$，并在 $[-R,R]$ 上满足 $N>\beta_2>\beta_1>0$。对每个 $r=R,R/2,R/4,\ldots$，分别以 $v_i=c\beta_i$ 走完外圆和等分的内侧太极回路。

`ARGUED` 若每个半径在两个速率下的重逢钟差均为零，则整个 $[-R,R]$ 上都有 $N(y)=1$。取 $\Theta$ 在 $[0,2\pi]$ 均匀，令 $A_i(r)=\mathbb E\sqrt{N(r\sin\Theta)^2-\beta_i^2}$。因内圈的高度分布与半径 $r/2$ 的圆相同，钟差恰为 $(2\pi r/v_i)[A_i(r)-A_i(r/2)]$。逐次减半并用连续性得 $A_i(R)=A_i(0)=\sqrt{1-\beta_i^2}$。

在外圆上记 $Y=\sqrt{N(R\sin\Theta)^2-\beta_1^2}$ 和 $f(z)=\sqrt{z^2-(\beta_2^2-\beta_1^2)}$。两个已知平均值满足 $\mathbb E f(Y)=f(\mathbb E Y)$。函数 $f$ 在所用区间严格凹，等号要求 $Y$ 几乎处处为常数。$R\sin\Theta$ 的支撑为整个高度区间，连续性遂把 $N=1$ 推广到其每一点。

单一速率在全部半径上都等时，仍容许真正的潮汐曲率。固定 $\beta_1$，取非零且充分小的 $h$，令 $a=\sqrt{1-\beta_1^2}$ 以及 $N(y)=\sqrt{\beta_1^2+(a+hy)^2}$，在整个截面保持 $a+hy>0$。积累率便是 $a+hy$，对每一圆周的平均都为 $a$；然而 $N''(0)=\beta_1^2h^2>0$。第二种速率检验的正是第一种速率的这些相同读数所未决定的空间变化。

<a id="clock-field-finite-radii-rms"></a>

**只做有限次缩弧，而且每次读钟都有误差，还能约束空间钟速吗？** `MODEL` 在[双速逐级缩弧](#clock-field-two-speed-all-radii)的截面上，另知 $L\le N\le U$，其中 $L>\beta_2>\beta_1$，并有 $|F_i''|\le H_i$，$F_i(y)=\sqrt{N(y)^2-\beta_i^2}$。对 $r_j=R/2^j$，只测 $j=0,\ldots,m-1$。设各次真实钟差的绝对值至多为 $\eta_i$ 秒；可将仪器误差加到所观测的绝对钟差上取得这个上界。

`ARGUED` 令 $\Theta$ 为均匀角，$A_i(r)=\mathbb E F_i(r\sin\Theta)$。把每次两钟的钟差换算为 $A_i(r_j)-A_i(r_{j+1})$ 后相加，尾端的线性项由对称性抵消，得到
$$
|A_i(R)-F_i(0)|\le e_i,\qquad
e_i=\frac{v_i\eta_i}{2\pi R}(2^m-1)+\frac{H_i(R/2^m)^2}{4}.
$$
第一项说明钟面分辨率固定时，缩得更小的每一步都会放大归一化误差。第二项则随末端半径缩小而下降。

写 $\delta=\beta_2^2-\beta_1^2$，$M=\sqrt{(L^2-\beta_1^2)/(L^2-\beta_2^2)}$，$\kappa=\delta/(U^2-\beta_2^2)^{3/2}$。以 $Y=F_1(R\sin\Theta)$ 和 $f(z)=\sqrt{z^2-\delta}$ 表示两个速率的联系，$f'\le M$ 且 $-f''\ge\kappa$。于是
$$
\mathbb E\!\left[(N(R\sin\Theta)-1)^2\right]
\le \operatorname{Var}(Y)+e_1^2
\le \frac{2(Me_1+e_2)}{\kappa}+e_1^2 .
$$
第一步用到从 $Y$ 回到 $N=\sqrt{Y^2+\beta_1^2}$ 的导数至多为一。第二步由强凹性得到 $\kappa\operatorname{Var}(Y)/2\le f(\mathbb E Y)-\mathbb E f(Y)$，再以两个平均值的误差估计右端。该式约束的是沿外圆均匀取角时的均方钟速差。如果 $\eta_i=O(\eta)$，其余尺度及正的导数上界固定，平衡两项使末端半径取到与 $\eta^{1/3}$ 同阶的二分尺度，可给出 $O(\eta^{1/3})$ 的均方根误差上界。

<a id="clock-field-finite-radii-hidden-lapse"></a>

**在任意有限组半径上，两种速率都精确等时，能否排除光滑的非恒定钟场？** `ARGUED` 只记录[两路重逢钟差](#clock-field-two-speed-all-radii)时，可以构造一个光滑非恒定的 $N$ 通过所有这些测试。令 $M_s d=\mathbb E d(s\sin\Theta)$，其中 $\Theta$ 为均匀角。把每个测试半径 $r$ 和 $r/2$ 合并去重，按 $s_1>\cdots>s_m>0$ 排列，另设 $s_{m+1}=0$。

先造光滑非负偶函数 $d$，在中心附近为零，同时让所有 $M_{s_i}d=1$。取偶函数 $\chi$，在中心的一个小邻域内为零、稍远处为一，$0\le\chi\le1$。在每层 $s_{j+1}<|y|<s_j$ 内各放一个非零的非负光滑偶凸起 $u_j$，其支撑紧含于该层。矩阵 $M_{s_i}u_j$ 为上三角且对角元为正。缩小 $\chi$ 的过渡邻域时，所有 $M_{s_i}\chi^2\to1$，故用这个矩阵求得的校正系数 $\alpha_j\to0$。取 $d=\chi^2+\sum_j\alpha_j u_j$。校正只发生在 $\chi=1$ 的区域，系数足够小时 $d$ 在校正处仍为正，且 $\sqrt d$ 光滑。

令 $a=\sqrt{1-\beta_1^2}$，$f(z)=\sqrt{z^2-(\beta_2^2-\beta_1^2)}$，并定义 $q(t)=f(a)-[f(a+t)+f(a-t)]/2$。严格凹性与解析性使 $q(t)=t^2 h(t^2)$，其中 $h(0)>0$ 且 $h$ 在零附近解析。因此 $q$ 在非负小区间有逆，$q^{-1}(z)$ 在该处是 $\sqrt z$ 乘以一个光滑函数。对足够小的 $\lambda>0$ 取
$$
H(y)=\operatorname{sgn}(y)q^{-1}(\lambda d(y)),\qquad
N(y)=\sqrt{\beta_1^2+(a+H(y))^2}.
$$
$H$ 在中心邻域为零，是光滑奇函数，$N(0)=1$，且可使 $N>\beta_2$。第一种速率下，所有给定圆的平均积累率都是 $a$。第二种速率的偶部为 $f(a)-\lambda d(y)$，故这些圆的平均值都为 $f(a)-\lambda$。每一个测试只读取两个平均值之差，所以两种速率的全部钟差都为零。第二种速率的绝对平均值却比中心标定值少 $\lambda$，这指出了本例中会显露空间变化的另一项读数。

<a id="clock-field-absolute-ring-lapse"></a>

**如果保留两个绝对钟面读数，是否还需要一系列半径？** `MODEL` 在[两种坐标弧速的截面](#clock-field-two-speed-curvature)上，用半径 $R$ 的同一个外圆，分别以 $0<\beta_1<\beta_2$ 对应的速率 $v_i=c\beta_i$ 走一圈，保存各自的固有时 $\tau_i$。假设静态钟速 $N(y)$ 连续，并在截面上满足 $\beta_2<L\le N\le U$，其中 $L<U$。置 $A_i=v_i\tau_i/(2\pi R)$，这是 $F_i(y)=\sqrt{N(y)^2-\beta_i^2}$ 沿圆周的平均值。

`ARGUED` 令 $\delta=\beta_2^2-\beta_1^2$、$f(z)=\sqrt{z^2-\delta}$ 和 $Y=F_1(R\sin\Theta)$，其中 $\Theta$ 为均匀角。由严格凹性，
$$
G=f(A_1)-A_2\ge0,\qquad
\frac{2G}{M}\le\operatorname{Var}(Y)\le\frac{2G}{\kappa},\qquad
M=\frac{\delta}{(L^2-\beta_2^2)^{3/2}},\quad
\kappa=\frac{\delta}{(U^2-\beta_2^2)^{3/2}} .
$$
这是因为 $A_1=\mathbb E Y$、$A_2=\mathbb E f(Y)$，且 $\kappa\le-f''\le M$；在平均值处用泰勒公式并取期望即得。一个半径上 $G=0$ 就能断定整个高度区间的 $N$ 恒定，因为圆周所扫过的高度以整个区间为支撑。若 $G>0$，两次绝对计时给出的数值还界定了一种速率下沿圆周所见的钟速方差。

对有误差的读数，将 $A_i$ 的各自区间 $[a_i,b_i]$ 先与该速率的物理范围相交。若相交后均非空，则真实的 $G$ 在 $[f(a_1)-b_2,f(b_1)-a_2]$ 与 $[0,\infty)$ 的交集中。下端点为正时，即使考虑读数误差也能排除均匀钟场。[有限组相对钟差的反例](#clock-field-finite-radii-hidden-lapse)

<a id="clock-field-null-speed"></a>

**能否在一个固定半径上找出让两路恰好等时的速度？** `MODEL` 采用[对单一速率隐藏曲率的截面](#clock-field-two-speed-all-radii)，$N(y)^2=\beta_*^2+(a+hy)^2$，其中 $0<\beta_*<1$，$a=\sqrt{1-\beta_*^2}$，$h\ne0$。选定满足 $a+hy>0$ 的导轨半径 $R$，并让实验速率 $\beta c$ 保持类时。

`ARGUED` 积累率和二阶导数为
$$
F_\beta(y)=\sqrt{(a+hy)^2+\beta_*^2-\beta^2},\qquad
F_\beta''(y)=\frac{h^2(\beta_*^2-\beta^2)}{F_\beta(y)^3}.
$$
因此，$\beta<\beta_*$ 时 $F_\beta$ 严格凸，其偶部在正半轴严格递增；$\beta>\beta_*$ 时结论反向。整圈读数只比较偶部在 $R\sin\theta$ 和 $R\sin\theta/2$ 的值，故对每一个 允许的半径，外钟减内钟的符号都是 $\operatorname{sgn}(\beta_*^2-\beta^2)$。在 $\beta=\beta_*$ 时，$F_\beta(y)=a+hy$，两条完整路线等时，而首次相遇时外钟领先的有符号量满足 $v_*\Delta\tau_{\rm far}=2hR^2$。在该参数族内，连续调速找到零钟差便给出 $\beta_*$，中途读数给出带符号的 $h$，从而测出中心潮汐分量 $N''(0)=\beta_*^2 h^2$。

有限速度扫描的灵敏度也可给出界。在截面上记 $F_{\min},F_{\max}$ 为当前速率对应的最小、最大积累率。对二阶导数界积分两次并沿圆周平均，得到
$$
\frac{3\pi R^3 h^2|\beta_*^2-\beta^2|}{8vF_{\max}^3}
\le|\Delta\tau_v|\le
\frac{3\pi R^3 h^2|\beta_*^2-\beta^2|}{8vF_{\min}^3}.
$$
在两个实测速率处钟差可靠地异号，就把 $\beta_*$ 夹在两者之间。
