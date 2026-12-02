# 实际测地线的直角接合与等钟

在正则极小圆弧体上，两条短路径可以同端点、同诱导长度，且各腿法线重合度的乘积相同。一条路径折一次直角，另一条折两次，这里的各腿是实际诱导度量下的局部最短测地线。[匹配的逆高斯圆弧](appendix-a-arc-body-transport.md#ou-short-orthogonal-signed-spin-clock)

## 匹配实际直角和经过时间 {#ou-induced-geodesic-matched-orthogonal-clocks}

`ARGUED` 正则体的单位法线写成 $(\sin\lambda,\cos\lambda\,\omega)$，其中 $\omega\in S^2$。记 $\ell=1/\sqrt 2$、$R(\lambda)=\ell\cos\lambda-1/2$。法线球的圆度量是 $d\lambda^2+\cos^2\lambda\,g_{S^2}$，由逆高斯图拉回的实际度量是 $\ell^2d\lambda^2+R(\lambda)^2g_{S^2}$。沿用上述等重合度构造中的锐角 $tA,tB,tC$ 及 $a_t,b_t$，其中 $A,B,C>0$、$C$ 最大，且 $(A+B+C)^2\le 2(A^2+B^2+C^2)$。两腿夹角尺度极限为 $a=\lim a_t/t$、$b=\lim b_t/t$。仍取该构造的端点法线，并依照原来的角度 $\vartheta$ 放置纬度轴。

保留三腿路径的全部顶点。其腰部中腿本身是实际测地线。对两条外腿，关于两端角向投影所在大圆的反射固定唯一的短实际测地线。它在腰部接点的角向切线因而与逆高斯法线腿的角向切线相同。两处角向切线均垂直于中腿切线，子午方向也垂直于角向平面。因此三腿路径保留两个精确直角。

对两腿路径，令 $P=\cos(tA)\cos(tB)\cos(tC)$、$D=(N_3-PN_0)/\sqrt{1-P^2}$。令中间法线 $N'=\cos a_t N_0+\sin a_t W$ 中的 $W$ 沿圆 $|W|=1$、$W\perp N_0$、$W\cdot D=\cos b_t\sin a_t/\sqrt{1-P^2}$ 变化。沿圆改变 $W$ 严格保留两个端点重合度。写 $F=A\cos\vartheta+C\sin\vartheta$、$L^2=a^2+b^2$，并记纬度轴为 $K$。当 $t$ 趋于零，两条法线单位速度的子午分量分别趋向 $k_1=W\cdot K$ 和 $k_2=(F-a k_1)/b$。两条极限方向在法线度量下单位且正交，其实际内积为 $(\ell^2-R(0)^2)k_1 k_2$。原构造取 $k_1=0$ 和 $k_2=F/b>0$。在原来等长根的邻域，方程 $W\cdot D=a/L$、$W\cdot K=0$ 的最小解平方范数为 $a^2/(L^2-F^2)<1$，故 $k_1=0$ 与该圆横截。

将实际接合速度各除以 $t$ 后，所得内积在 $t=0$ 解析。各端点之差都是 $t$ 乘以首项非零的解析向量，且短程指数映射及其局部逆均解析。接合处的横截导数使隐函数定理给出两腿路径的精确实际直角。两腿法线端点角之和及重合度乘积仍与三腿匹配。实际长度除以 $t$ 亦解析，其在 $t=0$ 的三腿减两腿差是上述构造的加权弦长差 $H(\vartheta)$。该函数的单根给出第二次隐函数求解，对每个充分小的 $t>0$ 得到完全相等的实际总长。在超静态度量中，以同一小于光速的恒速行进就有相等的经过时间和固有时。

在共同的腰部坐标中，两种 Christoffel 符号都在基点消失，在短腿上为 $O(t)$。固定端点的法线和实际测地线在单位参数区间内速度为 $O(t)$。积分 $O(t^3)$ 的二阶导数，得两曲线的坐标和一阶导数差为 $O(t^3)$。把速度按 $1/t$ 缩放，原两腿构造偏离实际正交的内积为 $O(t^2)$，横截性使求得的新接合法线仅移动 $O(t^3)$。由于除以 $t$ 的长度差改变同阶，摆放角改变 $O(t^2)$。各对路径用本对的共同端点弦闭合，比较同伦的扫掠面积为 $O(t^4)$。沿基点轨迹用平行输运识别标架后，由曲率的变分公式可知两种有符号提升之差为 $O(t^4)$。相对有符号提升与中心符号的距离仍为 $t^2$ 阶。每个闭路的 $q=1+O(t^2)$ 具有归一化旋转迹 $1-(4/3)|\Im q|^2$，故迹差仍以 $(ABC(A+B+C)/6)t^4$ 为首项，误差为 $O(t^6)$。

## 弧长反射下相等的终点固有时 {#ou-induced-geodesic-reflected-lapse}

`ARGUED` 在腰部正规坐标构造中取 $X=1$、$M=Y=1/10$。记一次直角接合的路线为 $\Gamma_1=A\to K\to D$，两次直角接合的路线为 $\Gamma_2=A\to B\to C\to D$。在每个充分小的尺度上，两路端点相同，诱导总长同为 $L$，各腿正重合度的乘积都等于 $N_A\cdot N_D$，其中 $N$ 是 Gauss 法线。每一腿都是强凸邻域内空间度量 $g_B$ 的最短测地段。[内在测地线上的等时路线](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)

将腰部坐标按尺度放大，依次取子午轴、角向 $X$ 轴和角向 $Y$ 轴。$\Gamma_2$ 的三个前向腿向量在极限中为 $(0,-1,0)$、$(M,0,0)$、$(0,0,Y)$，相加得端点弦 $d=(M,-1,Y)$。$\Gamma_1$ 的两个腿向量为 $d-(0,q)$ 和 $(0,q)$，其中 $q=(q_X,q_Y)$ 为角向向量，记 $x=|q|$。首腿的子午分量为 $M$，故两路的出发切线不共线。由正交性得 $|q|^2=(-1,Y)\cdot q$。选择在 $x=Y$ 时经过 $q=(0,Y)$ 的分支。在 $0<x<|(-1,Y)|$ 内，直线 $(-1,Y)\cdot q=x^2$ 与圆 $|q|=x$ 横截，故该分支贯穿下述区间。极限等长条件为
$$
x+\sqrt{1.02-x^2}=6/5,\qquad x=|q|\in[1/10,1/2].
$$
移项平方得 $(x-3/5)^2=15/100$，在此区间内唯一的根为 $x=(6-\sqrt{15})/10$。若非零的 $q$ 平行于 $Y$ 轴，正交条件就给出 $q_Y=Y=1/10$，但 $x>1/10$。此分支上精确等长解的长度参数趋于该根，因为其每个聚点都满足同一方程。因此在极限中，两路的抵达切线也不共线。

在每条极限折线上，各前向腿向量两两正交，故每个腿向量 $b$ 都满足 $d\cdot b=|b|^2>0$。把每条短测地段按恒速参数化在 $[0,1]$ 上。由于测地段光滑依赖于两端点，放大后的坐标速度一致趋于 $b$。在充分小的尺度上，两路在起点和终点各自保有不同的切线，沿每一腿在 $d$ 上的投影都严格增加。因此每条路线都只经过 $A$、$D$ 各一次。

固定这样一对路线，均以从 $A$ 起算的弧长 $s$ 参数化。在 $A$ 的正规坐标中，两条出发测地段沿不同射线前进。在 $D$ 的正规坐标中，逆向追溯两条抵达测地段也得到不同射线。对每个端点，其余各腿都是避开该点的紧集。因此对充分小的 $s_0\in(0,L/2)$，$P=\Gamma_1(s_0)$ 位于首腿 $AK$ 内部，$Q=\Gamma_2(L-s_0)$ 位于末腿 $CD$ 内部。每个球心都避开另一整条路线及本路线的其余各腿。以 $P,Q$ 为心取等半径正规闭球。取 $r<L/2-s_0$，并令 $r$ 小于各球心到上述紧集的距离、该处的单射半径、两球心距离的一半，以及球心沿所选腿到该腿两端的弧长。两球于是互不相交，各球仅与所选腿的内部相交。

`MODEL` 给定静态度规 $g=-c^2n^2dt^2+g_B$，让两只钟沿这些空间测地段行进，在接头处瞬时转向。对 $0\le u<1$ 取 $\beta(u)=\exp[-u/(1-u)]$，对 $u\ge1$ 取 $\beta(u)=0$。此函数满足 $\beta(0)=1$，且在 $1$ 处各阶导数均为零。以 $d_B$ 表示诱导距离，取
$$
b_P(z)=\beta\!\left(d_B(z,P)^2/r^2\right),\qquad
b_Q(z)=\beta\!\left(d_B(z,Q)^2/r^2\right),\qquad
n=1+\varepsilon(b_P+b_Q),\quad \varepsilon>0.
$$
到球心的距离平方在各自的正规球内光滑，截断函数在边界处平坦，故两个隆起都可在球外光滑延拓为零。[静态度规中的随行钟](appendix-a-arc-body-transport.md#ou-clairaut-static-lapse-proper-time)

`ARGUED` 最短测地段的每段子弧都实现其两端的距离，故沿所选腿到球心的距离恰等于弧长参数之差的绝对值。记 $n_i=n\circ\Gamma_i$。由于两球避开了其余各腿，在整个弧长区间上有
$$
n_1(s)=1+\varepsilon\beta\!\left((s-s_0)^2/r^2\right),\qquad n_2(s)=n_1(L-s).
$$
在 $(0,A)$ 将两只钟同时调零。取共同的可积慢度 $p=dt/ds>0$，使两路均满足 $n_i p>1/c$。共同的抵达事件与各自的随行钟读数为
$$
(T,D),\qquad T=\int_0^L p(s)\,ds,\qquad
\tau_i(s)=\int_0^s\sqrt{n_i(u)^2p(u)^2-c^{-2}}\,du.
$$
若 $p(s)=p(L-s)$，代换 $u\mapsto L-u$ 即得 $\tau_1(L)=\tau_2(L)$。这包括每个共同的恒定坐标速率 $v=ds/dt\in(0,c)$，此时 $p=1/v$、$T=L/v$。在 $s_0$ 附近，两路的行进速率相同，第一只钟走得更快，因为 $d\tau_i/dt=\sqrt{n_i^2-(1/(cp))^2}$ 随 $n_i$ 严格增加。到 $L/2$ 为止，仅第一只钟经过了隆起，故在共同的坐标时刻 $T/2$ 有 $\tau_1(L/2)>\tau_2(L/2)$。

固定起点的法线钟另有端点恒等式。由 Gauss 法线在腰部基点附近的连续性，在这两条短路线上始终有 $N_A\cdot N(z)>0$。令 $\Phi_A(z)=-\log(N_A\cdot N(z))$。无论如何安排行程，两路的有符号积分 $\int_{\Gamma_i}d\Phi_A$ 都等于 $-\log(N_A\cdot N_D)$。因果坐标同样给出有符号增量 $\int_{\Gamma_i}dU=U(D)-U(A)$。[因果坐标](appendix-a-arc-body-transport.md#ou-arc-body-path-integral-clock) · [正重合度区域内的固定起点法线钟](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)

`MODEL / ARGUED` 若行程允许停留及瞬时变速，让两只钟各在弧长 $s_0$ 处静止等待同一段坐标时间 $w>0$，再按原来的对称慢度走完余程。运动部分积累的固有时仍然相等。等待期间 $d\tau_i=n_i(s_0)\,dt$，两处分别有 $n_1(s_0)=1+\varepsilon$ 和 $n_2(s_0)=1$。两钟在 $(T+w,D)$ 同时抵达时，第一只钟恰好多走了 $\varepsilon w$。

### 加速度上界下的光滑行程 {#ou-induced-geodesic-smooth-traversal}

`ARGUED` 为使两只钟在每个直角接点处都能光滑地减速至零，取 $0,L,s_0,L-s_0$ 及两路所有直角接点的弧长，对每个已列的 $s$ 再取其反射值 $L-s$。去重后按弧长排列为 $0=a_0<\cdots<a_m=L$。记 $h_j=a_{j+1}-a_j$、$t_j=Ta_j/L$。固定一个关于中点对称的光滑隆起函数 $\rho$，其支集为 $[0,1]$，在 $(0,1)$ 上为正，积分为一。其积分 $\sigma(u)=\int_0^u\rho(v)\,dv$ 从零严格递增到一，在两端的一阶及以上导数均为零，且 $\sigma(1-u)=1-\sigma(u)$。在 $[t_j,t_{j+1}]$ 上，两路共用同一弧长函数
$$
s(t)=a_j+h_j\,\sigma\!\left(\frac{t-t_j}{Th_j/L}\right),\qquad x_i(t)=\Gamma_i(s(t)).
$$
互为反射的区间用时相等，故 $s(T-t)=L-s(t)$ 且 $\dot s(T-t)=\dot s(t)$。每条测地段直到端点都光滑。由链式法则，沿任一侧趋近分点时刻时，$x_i$ 在局部坐标中的各阶时间导数都趋于零。因此两条空间轨迹经过每个直角接点时都是 $C^\infty$ 的。

在每个开区间上，$\Gamma_i$ 都是 $g_B$ 的单位速测地线，故 $x_i$ 以坐标时间计的空间协变加速度为 $\nabla^{g_B}_t\dot x_i=\ddot s\,\Gamma_i'(s)$。在各分点时刻，加速度为零。整个行程满足
$$
\|\dot s\|_\infty\le\frac{L\|\sigma'\|_\infty}{T},\qquad
\|\nabla^{g_B}_t\dot x_i\|_{g_B}=|\ddot s|\le\frac{L^2\|\sigma''\|_\infty}{T^2\min_j h_j}.
$$
分划有限，故 $\min_j h_j>0$。给定任意上界 $a_{\max}>0$，取足够大的 $T$，即可使速率上界小于 $c$，加速度上界不超过 $a_{\max}$。因 $n_i\ge1$，两条世界线都是类时的。

按坐标时间积分，随行钟读数为 $\tau_i(t)=\int_0^t\sqrt{n_i(s(v))^2-\dot s(v)^2/c^2}\,dv$，静止时此式也成立。由 $n_2(s(t))=n_1(s(T-t))$ 和速率的对称性，得 $\dot\tau_2(t)=\dot\tau_1(T-t)$，故 $\tau_1(T)=\tau_2(T)$。在 $s=s_0$ 处，两钟都静止，走时率分别为 $1+\varepsilon$ 和 $1$。在 $T/2$ 时，两钟均到达 $s=L/2$。因 $s_0+r<L/2$，只有第一只钟经过了隆起，故 $\tau_1(T/2)>\tau_2(T/2)$。

若要共同等待，就在 $s=s_0$ 处停留 $w>0$，将余下行程推迟 $w$。两条轨迹在该处的各阶时间导数均已为零，故插入等待后轨迹仍光滑，加速度仍满足上界。时间平移保留运动部分的积分。等待使两钟的读数分别增加 $(1+\varepsilon)w$ 和 $w$，故在 $(T+w,D)$ 抵达时，第一只钟恰好多走了 $\varepsilon w$。

### 预设停点所需的最短行进时间 {#ou-induced-geodesic-stop-budget}

`ARGUED` 将所有采样点、参考点及它们关于 $L/2$ 的反射点加入上述停点分划。两路共用同一弧长函数 $s(t)$，依次前行，在各停点的速率为零。设速率上界为 $0<V<c$，以坐标时间计的空间协变加速度上界为 $A=a_{\max}>0$。一段行程长 $h=h_j$、用时 $d$，从该段起点计时。在单位速测地腿上，$v=\dot s$ 满足 $|\dot v|=\|\nabla^{g_B}_t\dot x_i\|_{g_B}\le A$。从两端的零速率分别积分，得 $v(t)\le e_d(t)=\min\{V,At,A(d-t)\}$。若在中点之前达到 $V$，速率包络便有一段平顶。其面积给出

$$
h\le \int_0^d e_d(t)\,dt=
\begin{cases}
Ad^2/4, & d\le 2V/A,\\
Vd-V^2/A, & d>2V/A.
\end{cases}
$$

面积随 $d$ 严格增加，在 $d=2V/A$ 时为 $V^2/A$。反解得 $d\ge D(h)$，其中

$$
D(h)=
\begin{cases}
2\sqrt{h/A}, & h\le V^2/A,\\
h/V+V/A, & h>V^2/A.
\end{cases}
$$

取 $d=D(h)$ 时，包络速度恰好走完 $h$。逐段求和得总行进时间 $T_m\ge\sum_j D(h_j)$。为用停点处平坦的光滑行程逼近此下界，将 $e_d$ 在区间外延拓为零。因两端值为零，延拓后的 Lipschitz 常数仍为 $A$。取 $\lambda>1$，令 $q(t)=e_d(t/\lambda)/\lambda$。其积分仍为 $h$，速率上界和 Lipschitz 常数分别降至 $V/\lambda$ 和 $A/\lambda^2$。取 $\eta>0$，将 $q$ 与支集为 $[-\eta,\eta]$、积分为一的非负偶光滑隆起函数卷积，再向右平移 $\eta$。卷积是对平移后的 $q$ 取加权平均，故保留非负性、积分及这两个上界。所得速度光滑，支集在 $[0,\lambda d+2\eta]$ 内，在两端连同各阶导数均为零。

逐段积分并拼接，两条空间轨迹便在每个停点光滑接合。对反射分段使用相同的 $\lambda,\eta$ 和卷积核。互为反射的段长相同，所得速度曲线相同且关于各段时间中点对称，故 $s(T_m-t)=L-s(t)$。对上文互为反射的 $n_i$，两钟因此在运动中积累相等的固有时。分段有限，令 $\lambda\downarrow1$、$\eta\downarrow0$ 可知该下界即为下确界。若在正长度的一段恰好取到等号，连续速率必须处处等于包络，而包络在中点或平顶两端有折角。故光滑行程用时严格大于 $\sum_j D(h_j)$。任取较大的用时，都可先作更短的光滑行程，再将整段按时间等比伸长以恰好达到所给用时。

若最大停点间距 $\ell=\max_j h_j\le V^2/A$，则由 $\sqrt{h_j}\ge h_j/\sqrt{\ell}$ 及 $\sum_j h_j=L$ 得

$$
T_m\ge \frac{2L}{\sqrt{A\ell}}.
$$

对间距 $\Delta=L/N\le V^2/A$ 的均匀采样分划，下确界恰为 $2L/\sqrt{A\Delta}$。若还需加入固定数目的预设停点（包括接点及其反射点），在距段首 $u$ 处切分长 $h$ 的一段，时间下确界的增量为 $D(u)+D(h-u)-D(h)\le D(u)\le D(\Delta)$。光滑行程因而可达到相同的渐近量级。此间距估计以两路共用的行程预先在全部采样点停车为条件。

### 移动同一段等待测量局部钟速差 {#ou-induced-geodesic-dwell-contrast}

`ARGUED` 固定上述一条用时 $T_m$ 的光滑弧长行程。从预设停点中任选采样点 $s_j$，并取参考停点 $s_{\mathrm{ref}}$，其处 $n_i$ 的值已知或在两路上相同。作两次行程，各有同一段坐标时长 $w>0$ 的等待，第一次放在 $s_{\mathrm{ref}}$，第二次移至 $s_j$。两次都从 $(0,A)$ 出发，在 $(T_m+w,D)$ 结束。轨迹在停点处的一阶及以上时间导数均为零，故插入静止段后轨迹仍光滑，速率与加速度仍满足上界。

因 $n_i\ge1$ 且 $v\le V<c$，随行钟的走时率 $\sqrt{n_i(s(t))^2-v(t)^2/c^2}$ 为正。它只依赖于位置和速率，故运动段虽在坐标时间上平移，对同一路线的两次读数贡献相同。静止时钟速恰为当地的 $n_i$，所以路线 $i$ 的两次终点读数之差为

$$
\tau_i^{(j)}-\tau_i^{(\mathrm{ref})}
=w\bigl(n_i(s_j)-n_i(s_{\mathrm{ref}})\bigr).
$$

若每次终点读数的绝对误差至多为 $\epsilon$，两次读数相减再除以 $w$，所得局部钟速差的误差至多为 $2\epsilon/w$。加上已知的参考值即可估计采样点的 $n_i(s_j)$。若两路共用一个未知参考值，则两路的局部钟速差相减时该参考值抵消，得到 $n_1(s_j)-n_2(s_j)$。四次原始读数各有绝对误差至多 $\epsilon$ 时，此两路钟速差的误差至多为 $4\epsilon/w$。若坐标到达时刻预定为 $T_*$，在此停点分划中可以安排长度 $w$ 的等待，当且仅当 $T_*-w>\sum_j D(h_j)$。

### 随行钟的固有加速度 {#ou-induced-geodesic-proper-acceleration}

`ARGUED` 上述加速度上界约束的是以坐标时间计的空间协变加速度。随钟加速度计读出固有加速度的大小 $|A_4|_g=\sqrt{g(A_4,A_4)}$，这里 $g=-c^2n^2dt^2+g_B$ 是给定的静态时空度规。在任一路线上，用 $X:[0,1]\to B$ 表示上述在各停点处平坦的光滑行程，延长用时后得到 $x(t)=X(t/T)$。记 $v=dx/dt$、$\lambda=d\tau/dt=\sqrt{n^2-|v|_B^2/c^2}$，则四速度为 $u=(\partial_t+v)/\lambda$，四加速度为 $A_4=\nabla^g_u u$。由 $\Gamma^i_{tt}=c^2n\,\partial^i n$ 和 $\Gamma^i_{tj}=0$，其空间分量为

$$
a_{B4}=\lambda^{-2}\bigl(\nabla^B_t v+c^2n\,\operatorname{grad}_B n\bigr)
-\dot\lambda\,\lambda^{-3}v.
$$

时间伸缩给出 $v=O(T^{-1})$ 和 $\nabla^B_t v=O(T^{-2})$，在光滑接点处也成立。于是 $\lambda=n+O(T^{-2})$。对 $\lambda^2$ 求导得 $\lambda\dot\lambda=n\,dn(v)-\langle v,\nabla^B_t v\rangle_B/c^2$，故 $\dot\lambda=O(T^{-1})$。代回上式，在两条紧致轨迹上一致有 $a_{B4}=c^2\operatorname{grad}_B\log n+O(T^{-2})$。

由 $g(u,A_4)=0$ 得 $c^2n^2 A_4^t=\langle v,a_{B4}\rangle_B$，故

$$
|A_4|_g^2=|a_{B4}|_B^2-\frac{\langle v,a_{B4}\rangle_B^2}{c^2n^2}.
$$

Cauchy–Schwarz 不等式给出 $(\lambda/n)|a_{B4}|_B\le |A_4|_g\le |a_{B4}|_B$。因 $\lambda/n=1+O(T^{-2})$，由反三角不等式得 $|A_4|_g=c^2|\operatorname{grad}_B\log n|_B+O(T^{-2})$，误差在梯度为零处也一致成立。

固定这对反射隆起而仅延长行程时，两路固有加速度的最大值趋于 $c^2\sup_{\Gamma_1\cup\Gamma_2}|\operatorname{grad}_B\log n|_B$。沿第一条路线，$n$ 从 $1+\varepsilon$ 降至 $1$，故该极限为正。因 $n=1+\varepsilon(b_P+b_Q)\ge1$，有 $|\operatorname{grad}_B\log n|_B\le\varepsilon|\operatorname{grad}_B(b_P+b_Q)|_B$。给定 $a_*>0$，先取充分小的 $\varepsilon>0$ 使上述极限至多为 $a_*/2$，再取充分大的 $T$，即可使两条世界线均为类时且全程满足 $|A_4|_g\le a_*$。

由反射对称性，$\lambda_2(t)=\lambda_1(T-t)$，故 $\tau_1(T)=\tau_2(T)$。若把坐标时长为 $w>0$ 的等待放在 $s_0$ 处，第一只钟静止在径向隆起的中心 $P$，第二只钟静止在两个支集之外。两处均有 $\operatorname{grad}_B n=0$，故静止期间 $A_4=0$。行程在停点处平坦，故插入等待后仍光滑，余下各腿的加速度也因时间平移而保持原值。两处钟速分别为 $1+\varepsilon$ 和 $1$，故抵达时第一只钟仍恰好领先 $\varepsilon w$。

### 峰值固有加速度的一阶最优系数 {#ou-induced-geodesic-sharp-acceleration}

`ARGUED` 固定上述等长路线 $\Gamma_1,\Gamma_2$ 及关于中点对称的停点分划。两钟都须在 $0,L$、两个球心对应的弧长 $s_0,L-s_0$、两路的每个接点及其反射点静止。取充分小的 $r$，使每个隆起的弧长区间与其余停点均有正距离。对任一球心弧长 $s_c$，记 $u=(s-s_c)/r$。将原来的径向隆起 $b_P,b_Q$ 限制到各自的测地腿上，得到钟速因子 $N=1+\varepsilon b(u)$，其中 $\varepsilon>0$ 且

$$
b(u)=
\begin{cases}
\exp[-u^2/(1-u^2)], & |u|<1,\\
0, & |u|\ge1.
\end{cases}
$$

在整个区间内，另一路的钟速因子恒为 $1$。令 $g_*=\inf_{T,s} g_{\mathrm{peak}}$，其中 $g_{\mathrm{peak}}$ 为两钟在全程中固有加速度大小的最大值。下确界取遍满足预设停点条件的共同光滑前向类时行程，要求 $s(0)=0$、$s(T)=L$ 及 $s(T-t)=L-s(t)$，总用时 $T$ 可自由选取。对这一隆起及停点分划，当 $\varepsilon\downarrow0$ 时，对所有充分小的 $r$ 一致地有

$$
\frac{r g_*}{c^2}=\frac{K}{2}\,\varepsilon+O(\varepsilon^2),
\qquad K=\max_u|b'(u)|=|b'(3^{-1/4})|.
$$

以弧长 $s$ 增大的方向为各腿正向。由径向性，钟速因子的空间梯度与所选最短测地腿相切，故有符号纵向固有加速度 $\alpha_N$ 的绝对值即为四维加速度的模。令 $v=\dot s\ge0$、$q=(v/c)^2$、$\tanh\eta=v/(cN)$。取静态正交标架中的单位向量 $e_0=(cN)^{-1}\partial_t$、$e_s=\Gamma_i'(s)$，四速度为 $c(\cosh\eta\,e_0+\sinh\eta\,e_s)$。这两个向量沿 $e_s$ 平行，且 $\nabla_{e_0}e_0=(\log N)'e_s$、$\nabla_{e_0}e_s=(\log N)'e_0$，其中 $N,q$ 上的撇号表示对 $s$ 求导。因此

$$
\alpha_N=c\,\frac{d\eta}{d\tau}+c^2\cosh\eta\,(\log N)',
\qquad \frac{ds}{d\tau}=c\sinh\eta.
$$

在 $v>0$ 处，对 $E_N=N\cosh\eta=N(1-q/N^2)^{-1/2}$ 关于 $s$ 求导，得到

$$
\frac{\alpha_N}{c^2}=\frac{E_N'}{N}
=\left(1-\frac{q}{N^2}\right)^{-3/2}
\left[\frac{q'}{2N^2}+\left(1-\frac{2q}{N^2}\right)(\log N)'\right].
$$

在 $0<u<1$ 上，$(\log|b'|)'=(1-3u^4)/(u(1-u^2)^2)$。由导数的符号变化及 $|b'|$ 的偶性，最大值在 $|u|=3^{-1/4}$ 处取得。

为证下界，记 $a=r g_{\mathrm{peak}}/c^2$。若 $a>K\varepsilon$，下界已成立。否则，在钟速因子恒为一的路线上，$\gamma=E_1=(1-q)^{-1/2}$ 满足 $\dot\gamma=v\alpha_1/c^2$，静止时亦然。两钟在球心弧长处都须静止，从此处向任一侧积分，得 $0\le\gamma-1\le a|u|$。故在整个区间上 $q=O(\varepsilon)$，且在 $v>0$ 处由该钟的加速度公式得 $|rq'|\le 2a$。在 $|b'|$ 的最大值点，若 $v>0$，将两路的精确加速度相减。两式中 $rq'$ 的系数相差 $O(\varepsilon)$，而 $r(\log N)'=\varepsilon b'(u)/(1+\varepsilon b(u))$，故一致地有

$$
\frac{r}{c^2}(\alpha_N-\alpha_1)=\varepsilon b'(u)+O(\varepsilon^2).
$$

若该处 $v=0$，则光滑非负函数 $v$ 在此满足 $\dot v=0$，直接得到 $\alpha_1=0$、$\alpha_N=c^2(\log N)'$。两者的绝对值至少有一个达到差值绝对值的一半，故 $a\ge K\varepsilon/2-O(\varepsilon^2)$。

为证上界，在每个隆起区间内取 $q=\varepsilon F(u)$。固定小量 $\delta>0$，在 $|u|\ge\delta$ 时取 $F=1-b$。对于 $0<x=|u|<\delta$，取光滑截断函数 $0\le\chi\le1$，在 $[0,1/2]$ 上为零，在 $[1,\infty)$ 上为一。令 $F(0)=0$，并取

$$
F(u)=\chi(x/\delta)(1-b(x))
       +(1-\chi(x/\delta))x^2\log^4(e\delta/x).
$$

此处 $1-b(x)=O(x^2)$ 且 $b'(x)=O(x)$。令 $y=x/\delta$，则对数项为 $\delta^2 H(y)$，其中 $H(y)=y^2\log^4(e/y)$ 在 $(0,1]$ 上的导数有界。计入截断函数的导数，内区间仍有 $|F'(u)|=O(\delta)$。在球心附近，对 $dt=ds/(c\sqrt q)$ 积分，在停车时刻 $t_0$ 两侧得到

$$
x=e\delta\exp\!\left(-\frac{r}{c\sqrt{\varepsilon}\,|t-t_0|}\right).
$$

钟在有限时间内到达球心，且 $s(t)-s_c$ 在此处各阶导数均为零。由 $F,b$ 及其一阶导数有界，精确公式在整个隆起区间上一致地给出

$$
\frac{r\alpha_1}{c^2}=\frac{\varepsilon}{2}F'(u)+O(\varepsilon^2),
\qquad
\frac{r\alpha_N}{c^2}=\varepsilon\left(\frac{F'(u)}{2}+b'(u)\right)+O(\varepsilon^2).
$$

在 $|u|\ge\delta$ 处，两个一次项分别为 $-\varepsilon b'/2$ 和 $+\varepsilon b'/2$。在 $|u|<\delta$ 处两者均为 $O(\varepsilon\delta)$，故可将 $\delta$ 固定得充分小，使两个一次项的绝对值均不超过 $K\varepsilon/2$。由连续性，这些估计在停点仍成立。

在隆起区间外取 $q=\varepsilon$。在其余各停点 $s_j$ 处取固定半径 $h$ 的邻域，使其互不相交且避开隆起区间，在端点只取单侧。对 $0<x=|s-s_j|/h<1$，将 $q/\varepsilon$ 改为 $(1-\chi(x))x^2\log^4(e/x)+\chi(x)$，在停点取零。相同的时间积分表明 $s(t)-s_j$ 在每个停点平坦，故 $\Gamma_i(s(t))$ 的各腿光滑接合。这里两路的钟速因子均为 $1$，由轮廓函数的导数有界，两钟均满足 $|\alpha_1|=O(c^2\varepsilon/h)$。固定 $h$ 后，对所有充分小的 $r$，此上界低于 $c^2K\varepsilon/(2r)$。各轮廓函数有界，故 $\varepsilon$ 充分小时两条世界线均为类时。由此得到相应的上界，$r g_*/c^2$ 中的 $O(\varepsilon^2)$ 误差对 $r$ 一致。

反射对称性给出 $q(s)=q(L-s)$，故对 $dt=ds/(c\sqrt q)$ 积分即得 $s(T-t)=L-s(t)$。在起点和终点等待相同时间即可实现任意更长的行程用时。由 $n_2(s)=n_1(L-s)$，两钟的固有时率 $\sqrt{n_i(s(t))^2-q(s(t))}$ 互为时间反射，终点读数相等。若再在 $s_0$ 处插入一次坐标时长为 $w$ 的共同等待，第一只钟在终点便恰好多走 $\varepsilon w$。等待时两钟的走时率分别为 $1+\varepsilon$ 和 $1$，两处钟速因子的空间梯度均为零，故两钟的固有加速度均为零。

## 两种测地线的公共曲线与短首腿读数 {#ou-induced-geodesic-short-leg-clock}

非恒定锐角法线弧及其逆高斯像只有在腰部弧或纯子午线时，才同时是两种度量的测地线。对斜法线弧以法线单位速度参数化，角动量 $c=\cos^2\lambda\,\varphi'$ 恒定。令 $u=\cos\lambda$，实际 Clairaut 常数的平方应为

$$
\frac{c^2(\ell u-1/2)^4}{\ell^2u^4+(-\ell u+1/4)c^2}.
$$

若 $u$ 变化且 $c\ne0$，常数条件给出多项式恒等式，但只有一侧有非零三次项。法线大圆满足 $(\sin\lambda)''=-\sin\lambda$，恒纬度的情形是腰部。零角动量的情形是纯子午线。这两类曲线也满足实际测地线方程。

固定腰部起点。对邻近端点，记 $z=\lambda^2$、$w=\varphi^2$，其中 $\varphi$ 为角向距离。由两种度量反射，实际测地线长度平方对 $\lambda,\varphi$ 分别是偶解析的，故写成解析函数 $f(z,w)$，线性部分为 $\ell^2z+R(0)^2w$。端点法线重合度为 $g(z)g(w)$，其中 $g(s)=\cos\sqrt{s}$。保持重合度时，$w$ 由隐函数确定，并在腰部原点有 $\partial_z w=-1$。因此在固定重合度下，实际长度平方对 $z$ 的导数从正数 $\ell^2-R(0)^2$ 起始，并在局部保持为正。短腿的实际长度和重合度共同确定端点的绝对纬度。若匹配一条水平腿的两项读数，局部测地线唯一性及腰部反射也使另一条腿留在腰部。诱导测地线因此适用水平接缝检验，斜向有理出口还依赖接缝处实际子午斜率。[短法线弧词的精确有理时钟](appendix-a-rational-arc-clock-classification.md#ou-rational-ordered-clock-classification)

给定斜向出口钟，两项短腿读数确定绝对纬度 $\lambda>0$ 与角向距离 $\varphi>0$。记 $C=\cos\lambda\cos\varphi$、$\rho=\cos\lambda\sin\varphi$。把腰部水平面识别为有理正交坐标平面。令 $v_j$ 是第 $j$ 条来向的前向水平切线上的有理向量，$\sigma_j$ 是实际度量下有符号子午速度除以水平速度。出口钟通过唯一短测地线的旋转与腰部反射确定斜率绝对值 $\tau>0$。记 $V_j=|v_j|^2$、$d_j=-\tau\sigma_j\sqrt{V_j}\rho$、$D_j=V_j\rho^2-d_j^2$。纬度符号为 $\epsilon_j$ 的出口需要一个水平端点投影 $w_j$，满足 $|w_j|=\rho$、$v_j\cdot w_j=\epsilon_j d_j$。以 $v_j,Jv_j$ 为有理正交基，其中 $J$ 为四分之一转，另一内积的平方须等于 $D_j$。故双有理载体中的出口存在，当且仅当 $C,\sin\lambda,\cos\lambda,d_j$ 均有理且 $D_j$ 为有理平方，允许为零。此时 $(\epsilon_j d_j v_j\pm\sqrt{D_j}\,Jv_j)/V_j$ 给出可能的水平投影。可在这些端点候选上检验守卫同余。实数范围内的直角条件归结为 $|\sigma_j|\tau\le1$。

例如取两条来自双有理法线的短腰部来向，正纬度和角向距离均为 $2\arctan q$，取两个正交方位以及小的正数 $q\in G\mathbb Z_{(G)}$。二者长度及端点重合度相同。从腰部向同样纬度和角向距离出发时，初始导数 $d\lambda/d\varphi>1$。因为正纬度上的角向测地线方程给出 $\lambda''=RR'/\ell^2+2(R'/R)(\lambda')^2<0$。实际斜率还须乘上 $\ell/R(0)$。若把这个斜向钟用于直角出口，就得到 $|\sigma_j|\tau>1$。采用另一个水平钟时，两条来向的出口允许集合也有区别。沿第二方位的水平腿仅与第一来向成直角。

## 腿内重合钟与有符号输运修正 {#ou-physical-leg-interior-clock}

`ARGUED` 在腰部短角向截面中取坐标 $(\lambda,\varphi)$ 及上述两种度量。固定 $U,V>0$，比较从 $(0,0)$ 到 $(tU,tV)$ 的实际最短腿 $P$ 与逆高斯法线短腿 $Q$。两路按相同实际弧长比例 $u$ 对齐。它们的端点重合度相同，腿内钟采用相对起点的 $\tau(\lambda,\varphi)=-\log(\cos\lambda\cos\varphi)$。

对度量 $d^2 d\lambda^2+f(\lambda)^2 d\varphi^2$，记 $a=-f(0)f''(0)/d^2$、$b_1=-f''(0)/f(0)$。用该度量的恒速参数，短测地线为

$$
tu(U,V)+t^3(u-u^3)(aUV^2/6,-b_1U^2V/3)+O(t^5).
$$

测地线方程的两个二阶导数截至三次分别为 $-a t^3 UV^2 u$ 与 $2b_1t^3U^2V u$。结合两端点积分便得上述系数。由端点到短测地线的映射解析，两坐标同时反号的等距使展开对 $t$ 为奇函数。取 $r=R(0)$、$\eta=r/\ell$，$Q$ 的系数对 $(a,b_1)$ 为 $(1,1)$，$P$ 的为 $(\eta,\eta^{-1})$。

按相同实际弧长比例比较时，将三次差投影到腰部实际度量 $\operatorname{diag}(\ell^2,r^2)$ 下 $(U,V)$ 的正交补。重参数化只改变沿首阶弦方向的三次分量。由于最短测地线的能量驻值，而且两路的位置和速度相差 $O(t^3)$，两条恒定实际速度的平方相差 $O(t^6)$。其速度方程令三次速度差的实际纵向投影为零。记 $D=\ell^2U^2+r^2V^2$、$\Delta=(1-\eta)UV(V^2/6-U^2/(3\eta))$，投影后的三次系数为 $(\Delta/D)(-r^2V,\ell^2U)$。因此

$$
\tau_P(u)-\tau_Q(u)= t^4(u^2-u^4)(\ell^2-r^2)UV\,\Delta/D+O(t^6).
$$

首项来自标量钟的二次部分 $(\lambda^2+\varphi^2)/2$。若按相同实际弧长数值对齐，首项仍相同，因为 $|L_P-L_Q|=O(t^5)$ 而标量钟对 $u$ 的导数为 $O(t^2)$。在避开端点的内部区间，对实际弧长求导得到速率差首项 $t^3(2u-4u^3)(\ell^2-r^2)UV\Delta/D^{3/2}$。这些是沿腿的端点法线重合钟，零–π S 弧切半角的二次时钟使用自身的布朗弧长制备。

两条法线像都在固定角向三维截面的圆 $S^2$ 内。环境空间垂直于截面的方向保持平行，活动切平面按圆球联络输运，因为实际体与法线的切超平面一致。沿 $P$ 后逆向走 $Q$ 的有向面积为 $\mathcal A=\int_P\sin\lambda\,d\varphi-\int_Q\sin\lambda\,d\varphi$。连续有符号提升的相对角在正曲率取向下为 $\mathcal A/2$。在固定角向比例 $u$ 下，三次纬度差为 $-t^3(u-u^3)\Delta/V$。故 $\mathcal A=-t^4\Delta/4+O(t^6)$。腿内重合钟差的首项为 $-4(u^2-u^4)(\ell^2-r^2)UV\mathcal A/D$。端点尺度与登记的角向平面给出校准。

也可以计算精确角度。设终点为 $(\Lambda,\Phi)$，实际角动量为 $p$。由 $\Phi=\ell\int_0^\Lambda p/[R(x)\sqrt{R(x)^2-p^2}]\,dx$ 求唯一的正短程值。代换 $dR=-\ell\sin\lambda\,d\lambda$，第一项面积积分为 $\arccos(p/r)-\arccos(p/R(\Lambda))$。对 $Q$，法线平面方程是 $\tan\lambda=k\sin\varphi$，其中 $k=\tan\Lambda/\sin\Phi$。用 $\cos\varphi$ 代换，得到面积积分 $\arcsin(k/\sqrt{1+k^2})-\arcsin(k\cos\Phi/\sqrt{1+k^2})$。登记纬度符号与角向截面的取向后，上述式子给出有符号修正。

`MODEL / ARGUED` 将腿内重合钟用作保留临界线纵标的已校准右相位。固定一个几何系数非零的内部比例，相位延迟满足 $\delta\asymp t^4$。对完整中心泊松纵标律记 $\Pr(|\Gamma|>T)\sim K\log(T)/T$。有符号相位比较在曝露失配时带有实乘子 $\mathbb E\cos(\delta\Gamma)$。其缺损渐近为 $(\pi K/2)\delta\log(1/\delta)$。截断到 $|\Gamma|\le T$ 且 $T\to\infty$ 时，若 $\delta T\to0$，缺损渐近为 $(K/2)\delta^2T\log T$。若 $\delta T\to c>0$，则渐近为

$$
K\delta\log(1/\delta)\int_0^c\frac{1-\cos y}{y^2}\,dy.
$$

取 $c=\infty$ 得到完整系数。尾部计数在离零点有正距离处给出缩放测度 $K y^{-2}\,dy$。近零处用 $1-\cos y\le y^2/2$ 和截断二阶矩 $\mathbb E[\Gamma^2;|\Gamma|\le T]\sim K T\log T$，后二者由尾积分和端点扣除得到。大 $y$ 部分由缩放尾质量控制。固定截断下该延迟给出 $t^8$ 阶缺损。这些读数需要有符号标记相位与登记曝露保持一致。[临界线输入](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

## 短实际测地腿的精确代数输运 {#ou-oblique-geodesic-transcendence}

`ARGUED` 在正则腰部的充分短凸坐标域内，取一条实际最短测地线，端点法线与有向标架为代数坐标。设其角向投影非恒定。离开腰部的情况下，它的守恒角动量 $p$ 为超越数。完整有符号输运具有代数系数，当且仅当端点纬度满足 $\lambda_1=-\lambda_0$。代数端点的腰部弧与纯子午线有代数输运。从腰部出发的上述斜腿在腰部的实际切线也非代数。

记 $b=1/\sqrt2$、$A=b-1/2$、$B=b+1/2$。沿实际腿选择递增方位角，令总变化为 $\Phi>0$。反射与唯一性固定了角向截面。若 $p$ 为代数数，令 $x=\tan(\lambda/2)$，则方位角为椭圆曲线上的积分：

$$
E:\quad y^2=(A-Bx^2)^2-p^2(1+x^2)^2,\qquad
\omega=i\,d\varphi=\frac{2ibp(1+x^2)\,dx}{(A-Bx^2)y}.
$$

以实际弧长 $s$ 参数化，实际曲线采用 $y=(1+x^2)R(\lambda)b\,d\lambda/ds$ 的曲面片。由于 $dx/y$ 在分支点正则，该公式可通过纬度转折点。曲线离开腰部，故 $0<p<A$。四次多项式有四个不同根，根的平方是 $(A-p)/(B+p)$ 及 $(A+p)/(B-p)$。微分在无穷远点正则。其四个单极点是 $x=\pm\sqrt{A/B}$ 的两片，此处 $y=\pm ip(1+x^2)$。代入留数公式得留数 $\pm b/\sqrt{AB}=\pm\sqrt2$。代数端点法线给出 $E$ 上两个代数端点，也给出代数数 $e^{i\Phi}$。

令 $D$ 为这四个极点的约化模，取 $E$ 关于该模的广义 Jacobian $J_D$。它是普通椭圆 Jacobian 由三维环面的扩张。代数的带基点 Abel 映射把 $J_D$ 上的代数不变微分 $\alpha$ 拉回为 $\omega$。在用微分对偶空间模掉积分周期的解析表示中，环面周期由绕各穿孔的小圈生成，只有一个总和关系。每个周期等于 $2\pi i$ 乘一个环面余特征，$\alpha$ 在该周期的值等于 $2\pi i$ 乘相应留数。因此 $\alpha$ 在整数环面余特征上的取值属于 $\sqrt2\mathbb Z$。Abel 路径对数 $u$ 的指数为代数点，且 $\alpha(u)=i\Phi$。[广义 Jacobian 与周期](https://arxiv.org/pdf/1805.10104#page=53)

将 Wüstholz 解析子群定理的对数形式用于 $J_D\times\mathbb G_m$ 李代数中的 $(u,i\Phi)$。它的指数为代数点，并位于代数超平面 $\alpha(v)-w=0$。定理给出连通代数子群 $H$，其复化李代数包含此向量并位于该超平面。因 $i\Phi\ne0$，$H$ 到末端乘法群的投影非平凡。$H$ 模去其环面是阿贝尔簇，到 $\mathbb G_m$ 的映射必为常数。因此该投影在 $H$ 的环面上非平凡。这个环面的某个整数余特征具有非零整数末坐标，而超平面条件使该整数属于 $\sqrt2\mathbb Z$，矛盾。由此 $p$ 为超越数。腰部端点的实际子午对水平斜率绝对值为 $\sqrt{R(0)^2-p^2}/p$。若斜率代数，则 $p^2$ 代数。[解析子群定理](https://arxiv.org/pdf/1805.10104#page=59) · [原始定理](https://doi.org/10.2307/1971515)

特别地，两条代数端点的混合腿若实际长度与正端点法线重合度相同，就不能在腰部形成实际直角。这两项读数在短图中确定绝对纬度与角向距离，故两条实际切线斜率有相同绝对值 $\sigma$。两条单位水平角向的内积代数，直角却要求其等于超越数 $\pm\sigma^2$。取小的正有理数 $q$，令绝对纬度为 $2\arctan(q/10)$、角向距离为 $2\arctan q$，则 $\sigma$ 趋于 $b/[10R(0)]<1$。这个出口钟在实方位中允许直角，代数方位却排除直角。

法线短弧的有符号输运由两个端点法线之间的代数最小旋转给出，其角向截面有代数垂轴。记 $A_P=\int_P\sin\lambda\,d\varphi$、$R_j=R(\lambda_j)$。实际输运相对法线短弧的有符号半角，由两条腿的面积积分差的一半给出。$A_P$ 的两个端点项 $\arccos(p/R_j)$ 依纬度转折取同号或反号。在转折处 $p=R(\lambda)$，反余弦项为零。任一端点转折会与 $p$ 的超越性矛盾。令 $c=\cos A_P$，在余弦公式中平方消去两个平方根的乘积，得

$$
p^2=\frac{(R_0R_1)^2(1-c^2)}{R_0^2+R_1^2-2R_0R_1c}.
$$

若 $R_0\ne R_1$，正分母意味着输运修正不能为代数。端点纬度相等且非零时有一次转折，$|A_P|=2\arccos(p/R_0)>0$，同一反解仍适用。后一情形中，充分短的腿保持在同一侧。单位速度方程为 $\lambda''=-a(s)\lambda$，局部有 $0\le a\le K$。若有两个零点，在短于 $\pi/\sqrt K$ 的区间内会与 Dirichlet Poincaré 不等式矛盾。指向腰部的严格加速度给出唯一转折。端点纬度相反时，等距 $(\lambda,\varphi)\mapsto(-\lambda,\Phi-\varphi)$ 交换两端。唯一性使实际腿和法线短弧的纬度对方位角反对称，因此两面积积分均为零，有符号输运严格相同。

有限个代数双侧四元数门的乘积在代数标架中仍有代数全标架系数。旋覆盖的代数纤维有限，有符号提升也为代数。因此上述从腰部出发的斜腿即使端点双有理，也不能由这种门词精确回放。斜腿抵达腰部后，可按连续垂直角方向接一条或两条代数腰部测地线，使路线具有一次或两次实际直角。全程只有一个非代数因子时，额外的代数因子不能移除全程输运的障碍。多条斜腿修正相乘时还可有其他抵消条件。

抵消情形还给出一个精确有理的有符号族。在相反纬度 $-\lambda,+\lambda$、角向距离 $\Phi$ 的端点间，法线短弧的有符号分母平方为 $2+2\langle N_0,N_1\rangle=4\cos^2\lambda\cos^2(\Phi/2)$。取 $\lambda=2\arctan a$、$\Phi=4\arctan q$，其中 $a,q$ 为小的正有理数。两端法线和登记体射线均有理，正分母和有符号一步也有理。实际斜腿虽有超越角动量，仍给出这同一个精确有符号步。前述 Clairaut 障碍区分两条几何轨迹。
