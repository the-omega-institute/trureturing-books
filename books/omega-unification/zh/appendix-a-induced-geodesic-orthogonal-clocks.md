# 实际测地线的直角接合与等钟

在正则极小圆弧体上，两条短路径可以同端点、同诱导长度，且各腿法线重合度的乘积相同。一条路径折一次直角，另一条折两次，这里的各腿是实际诱导度量下的局部最短测地线。[匹配的逆高斯圆弧](appendix-a-arc-body-transport.md#ou-short-orthogonal-signed-spin-clock)

## 匹配实际直角和经过时间 {#ou-induced-geodesic-matched-orthogonal-clocks}

`ARGUED` 正则体的单位法线写成 $(\sin\lambda,\cos\lambda\,\omega)$，其中 $\omega\in S^2$。记 $\ell=1/\sqrt 2$、$R(\lambda)=\ell\cos\lambda-1/2$。法线球的圆度量是 $d\lambda^2+\cos^2\lambda\,g_{S^2}$，由逆高斯图拉回的实际度量是 $\ell^2d\lambda^2+R(\lambda)^2g_{S^2}$。沿用上述等重合度构造中的锐角 $tA,tB,tC$ 及 $a_t,b_t$，其中 $A,B,C>0$、$C$ 最大，且 $(A+B+C)^2\le 2(A^2+B^2+C^2)$。两腿夹角尺度极限为 $a=\lim a_t/t$、$b=\lim b_t/t$。仍取该构造的端点法线，并依照原来的角度 $\vartheta$ 放置纬度轴。

保留三腿路径的全部顶点。其腰部中腿本身是实际测地线。对两条外腿，关于两端角向投影所在大圆的反射固定唯一的短实际测地线。它在腰部接点的角向切线因而与逆高斯法线腿的角向切线相同。两处角向切线均垂直于中腿切线，子午方向也垂直于角向平面。因此三腿路径保留两个精确直角。

对两腿路径，令 $P=\cos(tA)\cos(tB)\cos(tC)$、$D=(N_3-PN_0)/\sqrt{1-P^2}$。令中间法线 $N'=\cos a_t N_0+\sin a_t W$ 中的 $W$ 沿圆 $|W|=1$、$W\perp N_0$、$W\cdot D=\cos b_t\sin a_t/\sqrt{1-P^2}$ 变化。沿圆改变 $W$ 严格保留两个端点重合度。写 $F=A\cos\vartheta+C\sin\vartheta$、$L^2=a^2+b^2$，并记纬度轴为 $K$。当 $t$ 趋于零，两条法线单位速度的子午分量分别趋向 $k_1=W\cdot K$ 和 $k_2=(F-a k_1)/b$。两条极限方向在法线度量下单位且正交，其实际内积为 $(\ell^2-R(0)^2)k_1 k_2$。原构造取 $k_1=0$ 和 $k_2=F/b>0$。在原来等长根的邻域，方程 $W\cdot D=a/L$、$W\cdot K=0$ 的最小解平方范数为 $a^2/(L^2-F^2)<1$，故 $k_1=0$ 与该圆横截。

将实际接合速度各除以 $t$ 后，所得内积在 $t=0$ 解析。各端点之差都是 $t$ 乘以首项非零的解析向量，且短程指数映射及其局部逆均解析。接合处的横截导数使隐函数定理给出两腿路径的精确实际直角。两腿法线端点角之和及重合度乘积仍与三腿匹配。实际长度除以 $t$ 亦解析，其在 $t=0$ 的三腿减两腿差是上述构造的加权弦长差 $H(\vartheta)$。该函数的单根给出第二次隐函数求解，对每个充分小的 $t>0$ 得到完全相等的实际总长。在超静态度量中，以同一小于光速的恒速行进就有相等的经过时间和固有时。

在共同的腰部坐标中，两种 Christoffel 符号都在基点消失，在短腿上为 $O(t)$。固定端点的法线和实际测地线在单位参数区间内速度为 $O(t)$。积分 $O(t^3)$ 的二阶导数，得两曲线的坐标和一阶导数差为 $O(t^3)$。把速度按 $1/t$ 缩放，原两腿构造偏离实际正交的内积为 $O(t^2)$，横截性使求得的新接合法线仅移动 $O(t^3)$。由于除以 $t$ 的长度差改变同阶，摆放角改变 $O(t^2)$。各对路径用本对的共同端点弦闭合，比较同伦的扫掠面积为 $O(t^4)$。沿基点轨迹用平行输运识别标架后，由曲率的变分公式可知两种有符号提升之差为 $O(t^4)$。相对有符号提升与中心符号的距离仍为 $t^2$ 阶。每个闭路的 $q=1+O(t^2)$ 具有归一化旋转迹 $1-(4/3)|\Im q|^2$，故迹差仍以 $(ABC(A+B+C)/6)t^4$ 为首项，误差为 $O(t^6)$。

### 一次逆门与两次正门的首次抵达 {#ou-native-inverse-two-step-arrival}

`MODEL` 取《量子计算的几何直觉》§38.18 的原生双侧门 $G(q)=u_aq\bar u_b$，让每条边沿单位四元数球的短圆弧行进。静态乘积钟取光速一。两个因子的实部均为 $1/2$，故 $u_a^3=u_b^3=-1$ 且 $G^3=I$。一次逆门与两次正门到达同一个带符号端点。分别共轭两因子到 $e^{i\pi/3}$ 后，门固定实空间的 $1,i$ 平面，在 $j,k$ 平面转过 $2\pi/3$。

`ARGUED` 若输入在固定平面的平方质量为 $z$，则 $(q,Gq,G^2q)$ 的三个两两重叠均为 $c=(3z-1)/2$。对非固定输入，两路的正弧长分别为 $\ell$、$2\ell$，其中 $\ell=\arccos c$。在 $z=1/3$ 时，三个状态两两正交。若用同一个恒定行进速率，长路的坐标经过时间和固有时都加倍。重叠满足 $0<c<1$ 时，端点对数钟一致，逐边对数钟之和加倍。

允许分别调速，速率属于 $[0,V]$，其中 $0<V<1$，并允许出发前等待。固定共同的首次抵达时刻 $T$。长度 $L$ 的路线在 $T\ge L/V$ 时可完成，终点固有时恰取遍区间
$$
\left[T-d_V L,\sqrt{T^2-L^2}\right],\qquad
d_V=\frac{1-\sqrt{1-V^2}}{V}.
$$
对 $\sqrt{1-v^2}$ 用 Jensen 不等式，上端在恒速时取得。其在 $[0,V]$ 上的弦给出下端，由出发前等待再以 $V$ 行进达到。两种速率函数的连续插值保持行程长度与速率上限，且在末段保持正速，因而可实现整个固有时区间并始终在 $T$ 首次抵达。

两区间重叠当且仅当 $T-d_V\ell\le\sqrt{T^2-4\ell^2}$。因此共同坐标时与固有时的锐抵达门槛为
$$
T\ge\frac{4+d_V^2}{2d_V}\ell .
$$
右端大于 $2\ell/V$，且 $V$ 趋于一时趋于 $5\ell/2$。具体可让长路以 $2\ell/T$ 恒速前进。短路取 $b=(T-\sqrt{T^2-4\ell^2})/\ell$ 与 $v=2b/(1+b^2)$，在起点等待 $T-\ell/v$ 后以 $v$ 行进。门槛保证 $0<b\le d_V$、$v\le V$。由 $b\ge2\ell/T$、$v\ge b$ 可知等待时间非负。两路都在 $T$ 首次抵达，固有时均为 $\sqrt{T^2-4\ell^2}$。在诱导弧体实验中，同一时间计算应使用该空间度量下的两路长度。

`CERT` 取 $q=1$ 时重叠等于 $1-h/2$，$h$ 是两地址中相异符号的个数。复算检查全体原生门、几种有理制备和代数门槛。

~~~sh
python3 books/omega-unification/replay/native-inverse-two-step-clock-certificate.py
~~~

### 用定常哈密顿量计量原生正交三态的耗时 {#ou-native-autonomous-orthogonal-clock}

`MODEL` 在复化的四元数态空间上选定经标定的定常厄米哈密顿量，以 $W>0$ 为其最大与最小能量之差的上限。$U(t)=e^{-itH/\hbar}$ 中的 $t$ 是实验室时间。对上文的三阶原生门，选择使 $q,Gq,G^2q$ 两两正交的输入。下文各最短时间均在同一谱宽上限下优化。每个任务分别选择定常生成元。允许切换时，每一段都可以单独选择。若给定生成元以 $q$ 为本征态，演化会保持它的射线。原生正交三态的一个例子取 $q=1$、$u_a=(1+i+j+k)/2$、$u_b=(1-i-j+k)/2$，连续作用所得的带号状态是 $1,j,-i,1$。只指定端点转移时，要求为 $q\mapsto G^2q$。指定逆门还约束它对其他输入的作用。

`ARGUED` 一次正交转移需要 $t\ge\pi\hbar/W$。以所占能级区间的中点为能量零点。若 $Wt/\hbar<\pi$，各谱相位的实部均为正，其加权和无法为零。在 $q,G^2q$ 张成的平面内取哈密顿量 $i(W/2)(|G^2q\rangle\langle q|-|q\rangle\langle G^2q|)$ 即可达界，并得到指定符号的终态。若同一哈密顿量在 $0,t,2t$ 产生两两正交的三态，则有更强的精确下界 $t\ge4\pi\hbar/(3W)$。按输入态的谱权重抽取平移后的能量，再乘以 $t/\hbar$ 得 $x$。正交性给出 $\mathbb E e^{-ix}=\mathbb E e^{-2ix}=0$，从而 $\mathbb E\cos x=0$ 且 $\mathbb E\cos^2x=1/2$。若 $Wt/\hbar\le4\pi/3$，记 $a=\cos(Wt/(2\hbar))$。由 $a\le\cos x\le1$ 得
$$
0\le\mathbb E[(\cos x-a)(1-\cos x)]=-1/2-a .
$$
故 $a\le-1/2$。等号迫使平移后所占相位取 $0,\pm2\pi/3$，第一复矩又迫使三者的总权重各为 $1/3$。反过来，这三个权重使两个复矩同时消失。取等条件也适用于有简并的能量本征空间。两次相邻正交检验测到的是同一个第一复矩。检验起点与终点的内积，才能同时检查第二复矩。

在此输入的三维循环子空间上实现整个逆门至少需 $4\pi\hbar/(3W)$，因为将同一演化再运行一次，就会逆序走过这个正交三态。循环移位及其逆的特征值均为 $1,e^{2\pi i/3},e^{-2\pi i/3}$。对相位 $1$、$e^{2\pi i/3}$、$e^{-2\pi i/3}$ 依次赋予能量 $0,-W/2,W/2$，剩余的固定方向也取零能量。所得哈密顿量的指数恰在下界时刻实现整个门。重复同一正门两步到达共同终点的最短总时间为 $8\pi\hbar/(3W)$。因此，以 $\pi\hbar/W$ 作单位，只转移指定端点、实现整个逆门、重复两次正门的最短时间依次为 $1,4/3,8/3$。若允许在中间态切换控制，两段正交转移都可分别达到单段下界，总耗时为 $2\pi\hbar/W$。这些最短时间约束门的作用与采样时刻的状态。对受导物体，还须指定采样之间的空间轨迹，并将驱动与该路线的坐标时同步。随行钟沿所得世界线累积固有时。[测地线时钟与速度安排](#ou-native-inverse-two-step-arrival) · [N. Margolus 与 L. B. Levitin，*The maximum speed of dynamical evolution*（1998），§2.2 式（13），固定平均能量下的正交循环](https://arxiv.org/abs/quant-ph/9710043) · [推导与定标来源](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7355749443)

### 限制速率变化时的共同首次抵达 {#ou-native-inverse-two-step-speed-change}

`ARGUED / CERT` 保留圆短弧的长度 $\ell,2\ell$ 和平直静态乘积模型的固有时速率 $\sqrt{1-v^2}$，其中 $\ell>0$。对两路要求 $0\le v\le V$ 且 $0<V<1$，并设 $|v(t)-v(t')|\le A|t-t'|$，其中 $A>0$。此界约束标量坐标速率。写 $d(v)=1-\sqrt{1-v^2}$、$I(s)=\int_0^s d(v)\,dv$ 和 $s=\min(V,\sqrt{2A\ell})$。若端点速率可自由取值，共同首次抵达且累计固有时相等的锐时间门槛为

$$
k=\left(\ell-\frac{s^2}{2A}\right)\frac{d(s)}s+\frac{I(s)}A,\qquad
T_A=\frac{4\ell^2+k^2}{2k}.
$$

短路可用先等待、以斜率 $A$ 升速到 $s$、若仍有剩余路程则匀速至抵达的方式，使累计固有时亏损最大。递增重排保持累计亏损、路长及速率变化界。穿过两个实际取得的速率至少用去其差除以 $A$ 的时间，故递增分位函数仍为 $A$-Lipschitz。任一递增速度与所给时刻表之差至多由正变负一次。等待段所给速率为零，升速段斜率为 $A$，若有末段平台则其速率为上限 $V$。用交点速率处凸函数 $d$ 的导数作界，两侧的亏损差均至多为该导数乘速率差。积分后速率差因等路长而抵消，得到最优性。升速与平台合计时间为 $\ell/s+s/(2A)$。

长路匀速时亏损最小，为 $T-\sqrt{T^2-4\ell^2}$。短路匀速亏损更小。将短路匀速和最大亏损时刻表作凸组合，即在长路亏损至多 $k$ 时精确匹配。解此不等式得到 $T\ge T_A$。因 $k\le\ell s$，门槛满足 $T_A\ge2\ell/s$，升速段来得及完成。若时间短于所需升速和平台之和，要么长路超出速率上限，要么 $s<V$ 且 $T<\sqrt{2\ell/A}$。后一情况下从峰值积分 Lipschitz 下界，得任何短路的峰值至多 $\ell/T+AT/2<2\ell/T$。因 $d(v)/v$ 严格递增，其亏损小于长路最小亏损的一半。所构造的时刻表均在末时刻首次抵达共同端点。

若两端均静止，令 $K$ 为短路的最大亏损，由上式将 $A$ 换成 $A/2$ 得到。每段取得的速率区间现在必须经过两遍，故递增重排的斜率上限为 $A/2$。等待、升速、必要时的匀速平台以及末时刻恰好减至静止的时刻表达到该界。长度为 $L$ 的两端静止路线在给定时长下的最小亏损速度为 $\min(C,At,A(T-t))$。平台速度满足 $T=L/C+C/A$ 与 $C\le\min(V,\sqrt{AL})$。用 $d$ 在 $C$ 处的切线比较各时刻。端点升降速段的包络从上方界住竞争速度，两者都至多为 $C$。平台段直接由凸性得到同一不等式。积分得锐最小亏损

$$
D_L(C)=L d(C)/C-[Cd(C)-2I(C)]/A.
$$

两端静止的锐时长为 $2\ell/C_*+C_*/A$，其中 $D_{2\ell}(C_*)=K$。在最大可行平台速度以下，$D_L$ 的导数为正的 $(Cd'(C)-d(C))(L/C^2-1/A)$，且速度趋零时亏损趋零。在长路的最短可行时间，亏损等于长度 $2\ell$ 可达的最大值，大于 $K$。若长路还要求在接合处停止，两条腿各长 $\ell$。最小亏损对时长严格凸，其导数 $d(C)-Cd'(C)$ 随时间递增，故两腿的最优时间分配相等。此时锐门槛为 $2(\ell/C_*+C_*/A)$，其中 $D_\ell(C_*)=K/2$。

### 由首达双钟反演弧长与变速率 {#ou-native-slew-two-clock-inverse}

`ARGUED` 在上节自由端速比较中，记录最早的共同等时首达时刻 $T$，以及在整个运行区间上固有时之差的绝对最大值 $G$。速率上限 $V$ 固定时，两读数确定弧长 $\ell$ 和标量变速率上限 $A$。记 $x=A\ell$、$s=\min(V,\sqrt{2x})$、$u=2\ell/T$ 与 $J(u)=ud(u)-I(u)$。在门槛处，严格 Jensen 不等式确定长路速率恒定。短路的一次交叉比较若取等，则速率分布必须由起始等待、跨越 $[0,s]$ 的完整斜坡和可能的限速平台组成。一次完整跨越已用尽斜坡所需的占据时间，并达到 Lipschitz 上限。反向斜坡会留下末段等待，故首达条件选定上升方向。

固有时之差从零增至短路速率达到 $u$ 的时刻，随后降回零。其最大值恰为 $G=d(u)(T-\ell/s-s/(2A))+J(u)/A$。读数比 $R=G/T$ 仅依赖 $x$。在 $s=\sqrt{2x}$ 时，令 $m=I(s)/s^2$，则 $u=2m/(1+m^2)$，$R=d(u)(1-u/s)+uJ(u)/s^2$。由 $d(v)/v^2$ 的正项幂级数，$I(s)/s^3\le I(1)=1-\pi/4<1/4$，故 $u<s/2$。又因 $sd(s)>2I(s)$，$m$ 严格增加。$R$ 对 $s$ 的偏导为 $u[d(u)-2J(u)/s]/s^2>0$。设 $r=u/s$，由 $d(u)\le ud'(u)$，$R$ 对 $u$ 的偏导至少为 $d'(u)(1-r)^2+J(u)/s^2>0$。故未触及速率上限时 $R$ 严格增加。

在 $s=V$ 时，令 $e=d(V)/V$、$E=(V/2)d(V)-I(V)$。门槛满足 $2d(u)/u=e-E/x$，且

$$
 R=d(u)(1-u/(2V))+\frac{uF(u)}{2x},\qquad F(u)=J(u)-(V/2)d(u).
$$

由 $u\le4e/(4+e^2)$ 与 $V=2e/(1+e^2)$ 得 $u/V<4/5$。利用 $d(u)\le ud'(u)/2$ 及 $2x\ge V^2$ 可得 $R_u\ge(2/5)d'(u)$。令 $r=u/V$，系数下界为 $1-3r/4+u(u-3V/4)/(2x)$。当 $r\le3/4$ 时它至少为 $1-3r/2+r^2$，当 $r\ge3/4$ 时至少为 $1-3r/4$。在 $v\le u$ 上，对数斜率 $v d'(v)/d(v)$ 至多为 $8/3$，故 $I(u)\ge3u d(u)/11$，从而 $F(u)\le(9/110)Vd(u)$。结合 $d(u)/d(V)\le(u/V)^2$ 与 $E\ge Vd(V)/6$，得 $F(u)<2E/5$。对门槛等式求导即有

$$
 \frac{dR}{dx}=\frac{u}{2x^2}\left[\frac{EuR_u}{ud'(u)-d(u)}-F(u)\right]>0.
$$

两式在 $x=V^2/2$ 一致。故整个可达读数范围内均可由 $R$ 反求 $x$。由门槛公式确定 $\kappa=k/\ell$，再得 $\ell=2\kappa T/(4+\kappa^2)$、$A=x/\ell$。

当 $x\downarrow0$ 时，代入 $I(s)\sim s^3/6$ 与 $u\sim s/3$ 得 $T\sim3\sqrt{2\ell/A}$ 和 $G\sim(20\sqrt2/81)\sqrt A\,\ell^{3/2}$。乘积 $TG\sim(40/27)\ell^2$ 在首项消去未知变速率。由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，每个正高度的非平凡泽塔零点都可写为 $\rho=1/2+i\gamma$。若将路线标定为 $\ell=\arctan(1/(2\gamma))$，则沿 $\gamma\to\infty$ 有 $TG\sim(10/27)\gamma^{-2}$。沿固定正 $A$ 的高纵坐标族，联合反演对时间差分误差和整段钟差误差的放大分别为 $\gamma^{3/2}$ 与 $\gamma^{5/2}$ 阶。按首项幂次分解后对解析展开求导，可得 $d\log\ell=(d\log T+d\log G)/2+O(x)(|d\log T|+|d\log G|)$，且 $d\log\gamma/d\log\ell\to-1$。

### 固定到达时刻的调速上限 {#ou-induced-geodesic-symmetric-speed-band}

§H.2.3 的[两条有理逼近路径](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-rational-swapped-closure)可在共同坐标时间 $T$ 内通过调速取得相同固有时。`ARGUED` 在同一超静态模型中，记长路恒速为 $v_l$，短路均速为 $v_s$，且 $0<v_s\le v_l<c$。短路速率保持在 $[v_s-a,v_s+a]\subset(0,c)$，其中 $a>0$。若端点速率自由且短路速率对坐标时间的 Lipschitz 常数至多为 $A>0$，令 $b=\min(a,AT/2)$ 及 $f(v)=\sqrt{1-v^2/c^2}$。短路的平均固有时率最小值为

$$
m_A=\frac1{AT}\int_{v_s-b}^{v_s+b} f(v)\,dv+
\left(\frac12-\frac b{AT}\right)\bigl(f(v_s-b)+f(v_s+b)\bigr).
$$

取等剖面以斜率 $A$ 从 $v_s-b$ 升到 $v_s+b$，把剩余时间平分给两端的恒速段。为证明最优性，先把任意剖面按取值递增重排。它穿过任意两个已取得的速率至少需要两者速差除以 $A$ 的时间，所以递增分位函数仍是 $A$-Lipschitz。取等剖面减去此分位函数的差在下平台非正，在上平台非负，且在升速段单调不减。两者若不同，只需在交点比较 $f$ 的导数。交点前两个速率均在交点速率以下，交点后均在其以上。由凹性，两段中的 $f$ 值之差都至多等于交点导数乘速率差。积分后均速相同，右端为零。

恒速 $v_s$ 由 Jensen 不等式取得最大平均率。它与取等剖面的凸组合保留调速上限与均速，因而可以精确等钟当且仅当 $f(v_l)\ge m_A$。固定正幅值 $a$，令 $\Delta=v_l-v_s$ 从正侧趋零，最小所需加速度 $A_{\min}$ 满足

$$
A_{\min}T=\sqrt{24v_s(1-v_s^2/c^2)\Delta}+O(\Delta^{3/2}).
$$

在这个极限，升速段占满时窗。对均匀速率区间积分给出 $m_A=f(v_s)+f''(v_s)(AT)^2/24+O((AT)^4)$，与 $f(v_l)$ 配平即得上式。这里的上限只约束沿路径改变速率的快慢。经过曲线或直角接合时，向量加速度还取决于路径怎样改变方向。

### 固有加速度上限下的转向时间 {#ou-induced-geodesic-vector-acceleration}

`ARGUED` 在光速取一的超静态模型中，记单位切向为 $E$、测地曲率为 $\kappa$、速率对坐标时间的导数为 $\dot v$。四速度为 $\Gamma(\partial_t+vE)$，沿固有时对它求协变导数，得到固有加速度的平方
$$
a_{\rm prop}^2=\Gamma^6\dot v^2+\Gamma^4v^4\kappa^2.
$$
时间分量与空间切向分量合成第一项，空间法向分量的模为 $\Gamma^2v^2\kappa$。若要求 $a_{\rm prop}\le a_*$、$a_*>0$，且全段速率至少为 $v_->0$，令 $\Gamma_-=(1-v_-^2)^{-1/2}$。把沿程切向平行移回起点，它在单位切向球上的速率为 $v\kappa$，因此起末切向的夹角 $\theta$ 和坐标用时 $\Delta t$ 满足
$$
\Delta t\ \ge\ \frac{\theta\Gamma_-^2v_-}{a_*}.
$$
平面上以恒速 $v_-$ 走半径 $\Gamma_-^2v_-^2/a_*$ 的圆弧，在转角至多 $\pi$ 时取等。对[球面圆角](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-rounded-gyroscope-words)，令 $b=a_*R\sin\delta$。同时满足加速度上限和最低速率的恒速必须满足 $v_-^2\le v^2\le b/(1+b)$，存在这样的速率当且仅当 $b\ge\Gamma_-^2v_-^2$。仅由加速度给出的速率上限在截角 $\delta$ 趋零时以 $\sqrt{a_*R\delta}$ 为首项。固定正的最低速率时，充分小的截角使圆角无法通过。

## 两个有向 Hopf 轴与固有时 {#ou-two-axis-proper-time}

`ARGUED` 两个已校准的非平行有向体轴 $m,n$ 的霍普夫向量确定旋子的空间旋转。令 $c=m\cdot n$，取正交标架 $m,(n-cm)/\sqrt{1-c^2},(m\times n)/\sqrt{1-c^2}$，对两读数使用相同公式即得旋转后的标架。给定连续记录和已知带符号起点，提升这条旋转轨迹可恢复带符号旋子。

对体速度 $\xi=\bar q\dot q$，两个读数导数合并后的范数平方为 $4\xi^{\mathsf T}(2I-mm^{\mathsf T}-nn^{\mathsf T})\xi$。最小奇异值是 $2\sqrt{\mu}$，其中 $\mu=1-|c|$，两轴正交时此值最大。固定已校准姿态后，导数反演的锐增益为 $1/(2\sqrt\mu)$。对两旋子 $p,q$，记 $d=\min(|p-q|,|p+q|)$，合并弦差 $E$ 的锐下界为 $2\sqrt\mu\,d\sqrt{1-d^2/4}$。有共同带符号起点且统一读数差 $\epsilon<2\sqrt\mu$ 时，带符号轨迹保持在近支，且 $\|p-q\|_\infty\le\rho=\sqrt{2-2\sqrt{1-\epsilon^2/(4\mu)}}$。[双轴推导与独立复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302297755)

### 有限读数与带符号提升 {#ou-two-axis-sampled-proper-time}

`ARGUED` 设静态乘积时空中，在时刻 $T_j$ 精确读出旋转 $R_j$，速率上限 $0<v<1$。已知带符号起点和另行指定的带符号终点须投影到相应采样。令 $\Delta_j=T_j-T_{j-1}$。对给定带符号采样提升，若相邻球面距离为 $d_j$，可行条件恰为每段 $d_j\le v\Delta_j$。其固有时的完整区间为

$$
\left[\sqrt{1-v^2}\sum_j\Delta_j,\ \sum_j\sqrt{\Delta_j^2-d_j^2}\right].
$$

恒速最短弧取得上端。每段追加有限往返并作恒速重参数化，即可实现其余各值。末端符号未指定时，逐段选择距离为 $a_j=\theta_j/2$ 的较近提升，$\theta_j$ 为主相对旋转角。若近提升已违反任一段的速率上限，整组采样不可行。近提升可行时，若要求相反末端符号，须在奇数条边上选距离 $b_j=\pi-a_j$ 的另一提升。若没有满足 $b_j\le v\Delta_j$ 的边，相反末端符号不可行。否则最大固有时是近提升序列的上端减去这些边中的最小罚值 $\sqrt{\Delta_j^2-a_j^2}-\sqrt{\Delta_j^2-b_j^2}$。所有采样同为一个带符号旋子时，总时固定时，静止与按速率上限往返之间的区间在任意有限采样数下都保持同样宽度。[精确采样区间与复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302432737)

### 有速度变差预算的采样 {#ou-two-axis-finite-stability}

`ARGUED` 设两迹带符号起终点相同、速率至多为 $v$，且环境空间的速度变差之和至多为 $B_q$。采样时合并读数差至多为 $\epsilon<2\sqrt\mu$，最大采样间隔为 $\Delta$。当 $2v\Delta<\pi-4\arcsin(\rho/2)$ 时，各采样处符号一致，因为跨到异号支需要更大的相对行程。比较较近的采样点，得到统一带符号弦差至多为 $\rho+v\Delta$。在速度球内 $\sqrt{1-|u|^2}$ 的 Hessian 范数至多为 $(1-v^2)^{-3/2}$。对两速度插值并利用同端点分部积分，得到

$$
|\tau(p)-\tau(q)|\le\frac{(\rho+v\Delta)B_q}{2(1-v^2)^{3/2}}.
$$

若两个轨迹都与同一组误差至多为 $\eta$ 的读数相容，则用 $\epsilon=2\eta$。即使精确采样，在一个间隔以固定速率 $w\in(0,v]$ 往返一次，比全程静止少 $\Delta(1-\sqrt{1-w^2})$ 的固有时，速度变差至多为 $4w+w^2\Delta$。给定任何正变差预算，取足够小的固定 $w$，即可达到采样间隔的一次阶。[有限取样稳定界与独立复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302568438)

实验总时足够长时，符号窗在固定误差容限下可取锐。设 $\alpha=2\arcsin(\rho/2)$，取 $e$ 为两轴读数的最弱体轴。反向大圆 $e^{ex}$ 和 $e^{-ex}$ 的读数差是 $2\sqrt\mu|\sin 2x|$。在一个间隔内以速率 $v$ 从 $x=\alpha/2$ 走至 $x=(\pi-\alpha)/2$，用时 $(\pi-2\alpha)/(2v)$，两个采样端点的光学差均为 $\epsilon$，带符号支在这段内改变。反向走回并在两端接到 $x=0$，即可匹配带符号起终点。出现此类异号采样的最短实验室总时为 $(\pi-\alpha)/v$，因为相对球面距离须至少增至 $\pi-\alpha$ 再返回，相对速率至多为 $2v$。[符号窗与总时锐界](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7302691210)

## 用实际测地线腿测量角向环流 {#ou-induced-geodesic-angular-circulation}

`MODEL / ARGUED` 在正则边界上用度量 $f(u(x))^2(dx^2+g_{S^2})$，其中 $dx=du/f(u)$。取标量时钟增量 $dF+\beta$，$\beta$ 为与 $x$ 无关的角向一形式，拐点没有额外读数。每条腿是诱导度量下的测地线，$x$ 递增且角速度满足 $|dn/dx|\le M$。对任意 $M>1$，一次与两次正交的路线能测出任意小角向三角形上的 $d\beta$ 积分，与恒角速度比较使用的是同一个环流量。[经向截面的角向时钟](appendix-a-meridian-clock-tomography.md#ou-forward-clock-hemisphere-kernel)

若腿的角向投影沿大圆，其 Clairaut 常数大小记为 $p$，角速度为 $m_p(x)=p/\sqrt{f(u(x))^2-p^2}$。在 $x_i$ 以速率 $s_i$ 出发时，取 $p=f(u(x_i))s_i/\sqrt{1+s_i^2}$。对 $x$ 积分 $m_p$，便能由给定的充分小正角弧长确定该腿终点。取一族逐渐缩小的等腰球面三角形，底角 $\theta$ 趋于 $\theta_0$，使 $1<(\cos\theta_0)^{-1/2}<M$。第一腿以 $(\cos\theta_0)^{-1/2}$ 出发。在每个底角，若入腿速率为 $m_{\rm in}$，出腿初速取 $1/(m_{\rm in}\cos\theta)$，使两条实际切向正交。缩小三角形时，三腿的速率一致趋于 $(\cos\theta_0)^{-1/2}$，因而满足上限并留在正则坐标带内。三角投影在正跨度 $D$ 的末端回到同一角点。

一次正交的对照路线在相同跨度 $[x_0,x_0+D]$ 内沿一条大圆往返。在候选折返点 $y$，两腿都取 Clairaut 常数的大小 $p_y=f(u(y))/\sqrt2$。两条腿在 $y$ 的角向速度为反向单位向量，因此实际相交为直角。两段无向角弧长分别是 $\int_{x_0}^y m_{p_y}(x)\,dx$ 与 $\int_y^{x_0+D}m_{p_y}(x)\,dx$。当 $D$ 充分小时，两积分随 $y$ 连续，其差在跨度两端异号，所以有一个内点使两段角弧长相等。在 $D$ 趋于零时，往返的速率一致趋于一。往返的角向积分相消，两条路线的读数差为 $\int_{\triangle}d\beta$。除以有向面积并缩小三角形，就得到曲率密度。

在 $M=1$ 时，实际直角迫使折返点两侧的角速度大小都为一，故两腿的 Clairaut 常数大小均为 $f(u(y))/\sqrt2$。角速度上限要求 $y$ 两侧都有 $f(u(x))\ge f(u(y))$。正则弧体取 $f(u)=(\sqrt2\cos(\sqrt2u)-1)/2$，只有一个严格极大值且无局部极小值。因此在这个上限下，两条具有正宽度的前向测地线腿无法正交相接。[测地线构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7349248557)

### 接近单位角速时，实际测地线的可用跨度 {#ou-induced-geodesic-angular-cap-scale}

`ARGUED` 记 $F(x)=f(u(x))$，并取 $1<M\le2$。对前述等腰角向三角形，令两腰角长为 $r$、顶角为 $\pi-2\alpha$，其中 $\alpha=\tfrac14\arccos(M^{-2})$。小半径时，底角 $\theta<2\alpha$，所以目标角速 $s=(\cos\theta)^{-1/2}\le M^{1/4}$。这一不等式来自 $\cos(2\alpha)=\sqrt{(1+M^{-2})/2}\ge M^{-1/2}$。在实际测地线腿上，

$$
(\log m_p)'=-(1+m_p^2)(\log F)'.
$$

以 $s$ 出发，在正交连接时按 $m_+=1/(m_-\cos\theta)$ 选出腿速率，相对于 $s$ 的对数偏差在该点反号。跨过三条腿时，偏差至多累积为常数倍 $\int|(\log F)'|\,dx$。具体地，先在 $1/2\le m_p\le3$ 内估计，角向周长至多 $4r$，对应横宽至多 $8r$。若这段邻域内的总对数半径变化至多为足够小常数倍 $\log M$，漂移估计就将全部角速限制在 $[1/2,M]$ 的内部，故可实现三条指定的角弧长。折返对照在正交点有单位角速，适用同一漂移界。离腰起点可取 $r$ 为充分小常数倍 $M-1$。腰部的 $(\log F)'$ 为零，漂移为 $O(r^2)$，可取 $r$ 为充分小常数倍 $\sqrt{M-1}$。

这两个尺度在该三角形族内也是必要的。正交条件与角速上限迫使接点处两条腿的角速都至少为 $1/M$。同一腿的 $p/F=m/\sqrt{1+m^2}$ 守恒关系给出半径比限制。若 $F$ 单调递增，从入腿起点到接点的半径比至多为 $M$。若 $F$ 单调递减，从接点到出腿终点的半径比至多为 $M$。在离腰的固定单调邻域内，$|(\log F)'|$ 有正下界，受约束腿的横宽因而为 $O(\log M)$。递增时可用首腿，递减时可用末腿，两者的角长均为 $r$，横宽至少 $r/M$。在腰部出发时，$-(\log F)'(x)\asymp x$，首个连接点到出发点至少有 $r/M$ 的横距，接着底边腿的横宽也与 $r$ 同阶。该腿上的对数下降至少为常数倍 $r^2$，所以 $r^2=O(\log M)$。

测量的仍是面积与 $r^2\sqrt{M-1}$ 同阶的角向三角形。若曲率密度的 Lipschitz 常数为 $L$，读数差的误差至多为 $\delta$，在离腰的 $\delta\lesssim L(M-1)^{7/2}$ 和腰部的 $\delta\lesssim L(M-1)^2$ 范围内，可选用平衡半径并保持一次读数误差为 $O(L^{2/3}(\delta/\sqrt{M-1})^{1/3})$。[充分跨度与漂移](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351037063) · [跨度必要性](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351119775)

### 跨度受限时，一次环流读数的精度如何变化？ {#ou-induced-geodesic-angular-noise-regimes}

`ARGUED` 令 $\epsilon=M-1$。在上述实际测地线等腰三角形族内，可用半径尺度 $R$ 在离腰起点为 $\epsilon$，从腰部出发为 $\sqrt\epsilon$。固定半径 $r$ 时，角向投影与恒角速度构造相同，因此两种不可辨识曲率给出的下界仍分别为 $Lr$ 和 $\min(L,\delta/[r^2\sqrt\epsilon])$ 的常数倍。这里 $L$ 是球面曲率密度的 Lipschitz 上限，$\delta$ 是一次读数差的误差上限。[固定角向三角形的两个误差下界](appendix-a-meridian-clock-tomography.md#ou-forward-clock-angular-join-noise-lower)

在该族内预先选定一个半径并读数一次，最坏点值误差的量级为

$$
\min\!\left\{L,\max\!\left[
L^{2/3}\left(\frac{\delta}{\sqrt\epsilon}\right)^{1/3},
\frac{\delta}{R^2\sqrt\epsilon}
\right]\right\}.
$$

若平衡半径 $(\delta/[L\sqrt\epsilon])^{1/3}$ 处于可用尺度，取它并按面积归一。若它超过可用尺度，可取半径同阶于 $R$，此时噪声项主导，尺度以内任何更小的半径都受同一噪声下界限制。达到饱和区时，球面零平均和 Lipschitz 上限给出 $|k(P)|\le\pi L$，零估计即可达到该量级。离腰的两个噪声分界为 $L\epsilon^{7/2}$ 和 $L\epsilon^{5/2}$。腰部的分界为 $L\epsilon^2$ 和 $L\epsilon^{3/2}$。[可用跨度与单次读数精度](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351354220)

### 同一到达读数下的沿途时钟速率 {#ou-induced-geodesic-endpoint-rate}

`MODEL / ARGUED` 在上一节的实际测地线构造中，记三角路线与对照路线的角速大小为 $m_\triangle(x)$、$m_{\rm ref}(x)$。缩小三角形时，两者分别一致趋于 $s_0>1$ 和 $1$，所以足够短的构造在同一 $x$ 上有 $m_\triangle>m_{\rm ref}$。两路的因果坐标 $U=(1+\sqrt2\sin(\sqrt2u))/2$ 有同一端点增量 $\int dU=U(u(x_0+D))-U(u(x_0))$，但每单位实际弧长的速率为

$$
\frac{dU}{ds}=\frac{\cos(\sqrt2u)}{\sqrt{1+m^2}}.
$$

在同一 $x$ 上，对照路线的每单位弧长读数较高。两条路线也可在给定静态度量中让携带钟在会合时读数相等。先用 $g=-c^2dt^2+g_B$，让两路共享足够慢的前向时程 $x(t)$，共同出发并同时到达。运动时的空间速率为 $\dot x f(u)\sqrt{1+m^2}$。三角路线的速率较高，因而在整个行程中积累的固有时较少。

在三角路线某条腿内部取一个对照路线未经过的点。三角形的边分属不同大圆，而对照路线只用一个大圆，因此能选出这样一点。取光滑非负函数 $\chi$，让其支撑位于该点附近，与整条对照路线分离，并在三角路线的一段开子弧上为正。使用静态度量 $g_\lambda=-c^2(1+\lambda\chi)^2dt^2+g_B$，其中 $\lambda\ge0$。对照钟读数不变，三角钟的读数随 $\lambda$ 连续严格增加且无界，因为它经过 $\chi>0$ 的一段。恰有一个正的 $\lambda$ 使两钟到达读数相同。经过这一局部区域之前，两路的固有时速率仍不同。此处两钟沿指定路线和时程受到外导。[端点积分与静态时钟构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7350196988)

### 到达固有时相等需要多大的静态校准？ {#ou-induced-geodesic-lapse-calibration}

`ARGUED` 固定两条路线、共同坐标时程 $0\le t\le T$ 和局部凸起 $\chi$。记三角路线与对照路线的空间速率除以 $c$ 为 $\nu_\triangle(t)$ 和 $\nu_{\rm ref}(t)$。设 $q=\sup_t\nu_\triangle(t)<1$，并令 $J=\int_0^T \chi(\Gamma_\triangle(t))\,dt>0$。单位 lapse 下，对照钟的领先量为

$$
\Delta_0=\int_0^T
\frac{\nu_\triangle^2-\nu_{\rm ref}^2}
{\sqrt{1-\nu_{\rm ref}^2}+\sqrt{1-\nu_\triangle^2}}\,dt.
$$

设 $\chi_\triangle=\chi\circ\Gamma_\triangle$。对三角钟固有时求导得到
$$
\tau_\triangle'(\lambda)=\int_0^T
\frac{\chi_\triangle(1+\lambda\chi_\triangle)}
{\sqrt{(1+\lambda\chi_\triangle)^2-\nu_\triangle^2}}\,dt .
$$

当 $\lambda\ge0$ 时，被积函数中的倍率介于 $1$ 和 $1/\sqrt{1-q^2}$。从零积分到两钟恰好对齐的参数 $\lambda_*$，得到
$$
\frac{\sqrt{1-q^2}\,\Delta_0}{J}
\le \lambda_*\le \frac{\Delta_0}{J}.
$$

取共同线性时程 $\dot x=D/T$，固定 $x_0,T,c$，令三角路线缩小。两路角速度分别一致趋于 $s_0>1$ 和 $1$，故 $q\to0$ 且 $\Delta_0/D^2\to f(u(x_0))^2(s_0^2-1)/(2c^2T)$。若选取随路线缩放的凸起，使 $J/T\to\bar\chi>0$，那么
$$
\frac{\lambda_*}{D^2}\longrightarrow
\frac{f(u(x_0))^2(s_0^2-1)}{2c^2T^2\bar\chi}.
$$

对齐所需的局部 lapse 振幅因此随共同横跨度的平方缩小，系数由两条路线的速度差和凸起的沿程暴露量决定。[有限跨度界与缩放推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7350431817)

## 三段两处直角的端点余量与计时范围 {#ou-two-local-right-turn-clock}

`ARGUED` 设三段短弧的角长均满足 $0<a_j<\pi/2$，并且两处相邻转角均为直角。记 $s_j=\cos a_j$，并令 $u=q_0-s_1q_1$、$w=q_3-s_3q_2$。两处直角分别给出 $q_0\cdot q_2=s_1s_2$ 与 $q_1\cdot q_3=s_2s_3$。因此 $u,w$ 都在 $\operatorname{span}(q_1,q_2)^\perp$ 中，且整条路径的端点余量为

$$
q_0\cdot q_3-s_1s_2s_3=u\cdot w.
$$

在 $q_2$ 处，把前两段换成直接弧后，指向 $q_0$ 和 $q_3$ 的两条未归一化切向量的内积也等于 $u\cdot w$。所以替换后的单转角仍为直角，恰当且仅当 $u\perp w$。当 $q_0\cdot q_3>0$，以 $T(x)=-K\log\cos x$、$K>0$ 计时，三段时之和减直接弧时为

$$
K\log(1+\eta\cos\theta),\qquad
\eta=\frac{\tan a_1\tan a_3}{\cos a_2},
$$

其中 $\theta$ 是 $u,w$ 的夹角，弧时相等对应 $\cos\theta=0$。固定三段角长后，中间两点的正交补为二维，故可任取 $\theta$ 并实现相应读数。若 $\eta<1$，时差的精确范围是 $[K\log(1-\eta),K\log(1+\eta)]$。若 $\eta\ge1$，端点内积仍为正时，时差的精确范围是 $(-\infty,K\log(1+\eta)]$。[原生旋子相位见证](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7300944226)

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

### 从连续的霍普夫读数识别直角接缝 {#ou-continuous-hopf-jump-derivative-test}

若把运动限定在恒速大圆短弧上，拐角会在基球的二阶读数里显现（`MODEL / ARGUED`）。取半径 $R$ 的圆三球，用同一坐标钟以物理速率 $0<v<c_0$ 行走，角速度为 $\omega=v/R$。路长 $L$、总用时 $T=L/v$ 与超静态度规下的固有时 $\tau=T\sqrt{1-v^2/c_0^2}$ 可以相同。允许两段或三段大圆短弧，每段圆心角在 $(0,\pi/2)$ 内，每个接缝处运动切向成直角。固定有向轴 $i$，在共同标架中记录带时标的 $B(t)=qi\bar q$。每一腿写成 $q(t)=q_*e^{\omega(t-t_*)w}$，单位虚轴 $w=ai+h$，其中 $h\perp i$。直接微分得 $B'=2\omega q(h\times i)\bar q$ 和 $B''=4\omega^2q(ah-|h|^2i)\bar q$。

在接缝处记入射和出射的轴向分量为 $a_-,a_+$，以 $\Delta$ 记右侧读数减左侧读数。由 $w_-\cdot w_+=0$，有 $|\Delta B'|^2/(4\omega^2)=2-(a_+-a_-)^2$ 和 $|\Delta B''|^2/(16\omega^4)=a_-^2+a_+^2$。因此

$$
\frac{|\Delta B'|^2}{4\omega^2}
+\frac{|\Delta B''|^2}{8\omega^4}
=2+(a_-+a_+)^2.
$$

腿内两个跳量均为零，逐一数出跳点便能区分一次与两次正交。若在 $q=1$ 处取 $w_\pm=(j\pm i)/\sqrt2$，两个一阶读数完全相同，二阶跳量的模为 $4\omega^2$。在这种局部跳变检验中，二阶是必要的。

全程投影还保留了多少纤维运动？在 $B'\ne0$ 的腿上，$B''\cdot(B\times B')/(2\omega|B'|^2)$ 给出带符号的 $a$。指定带符号起点后，这些腿的提升由该速度决定。投影恒定的腿沿纤维转过 $\pm\ell$，其中 $\ell$ 是该腿的圆心角。两个相邻纤维切向不可能垂直，因而三腿以内至多有两段纤维腿。给定另一带符号端点，已知的非纤维贡献扣除后，余下的相位是纤维腿的带符号角长之和，模 $2\pi$。每腿角小于 $\pi/2$，所以只有在两段纤维腿等长时，$(+,-)$ 与 $(-,+)$ 才能给出同一报告。具体地，从 $1$ 沿纤维到 $e^{\pm i\ell}$，沿水平腿到 $e^{jb}e^{\pm i\ell}$，最后沿纤维到 $e^{jb}$。两路的端点、两钟和全程霍普夫记录都相同。在首接缝沿 $i$ 读一次带符号的旋子坐标，间距为 $2\sin\ell$，等于两旋子的弦距。每路报告的绝对误差严格小于 $\sin\ell$ 时足以区分，等号处同报为零。这里所用的速率、度规及带符号纤维参照都属于制备条件。

## 两种测地线的公共曲线与短首腿读数 {#ou-induced-geodesic-short-leg-clock}

非恒定锐角法线弧及其逆高斯像只有在腰部弧或纯子午线时，才同时是两种度量的测地线。对斜法线弧以法线单位速度参数化，角动量 $c=\cos^2\lambda\,\varphi'$ 恒定。令 $u=\cos\lambda$，实际 Clairaut 常数的平方应为

$$
\frac{c^2(\ell u-1/2)^4}{\ell^2u^4+(-\ell u+1/4)c^2}.
$$

若 $u$ 变化且 $c\ne0$，常数条件给出多项式恒等式，但只有一侧有非零三次项。法线大圆满足 $(\sin\lambda)''=-\sin\lambda$，恒纬度的情形是腰部。零角动量的情形是纯子午线。这两类曲线也满足实际测地线方程。

固定腰部起点。对邻近端点，记 $z=\lambda^2$、$w=\varphi^2$，其中 $\varphi$ 为角向距离。由两种度量反射，实际测地线长度平方对 $\lambda,\varphi$ 分别是偶解析的，故写成解析函数 $f(z,w)$，线性部分为 $\ell^2z+R(0)^2w$。端点法线重合度为 $g(z)g(w)$，其中 $g(s)=\cos\sqrt{s}$。保持重合度时，$w$ 由隐函数确定，并在腰部原点有 $\partial_z w=-1$。因此在固定重合度下，实际长度平方对 $z$ 的导数从正数 $\ell^2-R(0)^2$ 起始，并在局部保持为正。短腿的实际长度和重合度共同确定端点的绝对纬度。若匹配一条水平腿的两项读数，局部测地线唯一性及腰部反射也使另一条腿留在腰部。诱导测地线因此适用水平接缝检验，斜向有理出口还依赖接缝处实际子午斜率。[短法线弧词的精确有理时钟](appendix-a-rational-arc-clock-classification.md#ou-rational-ordered-clock-classification)

给定斜向出口钟，两项短腿读数确定绝对纬度 $\lambda>0$ 与角向距离 $\varphi>0$。记 $C=\cos\lambda\cos\varphi$、$\rho=\cos\lambda\sin\varphi$。把腰部水平面识别为有理正交坐标平面。令 $v_j$ 是第 $j$ 条来向的前向水平切线上的有理向量，$\sigma_j$ 是实际度量下有符号子午速度除以水平速度。出口钟通过唯一短测地线的旋转与腰部反射确定斜率绝对值 $\tau>0$。记 $V_j=|v_j|^2$、$d_j=-\tau\sigma_j\sqrt{V_j}\rho$、$D_j=V_j\rho^2-d_j^2$。纬度符号为 $\epsilon_j$ 的出口需要一个水平端点投影 $w_j$，满足 $|w_j|=\rho$、$v_j\cdot w_j=\epsilon_j d_j$。以 $v_j,Jv_j$ 为有理正交基，其中 $J$ 为四分之一转，另一内积的平方须等于 $D_j$。故双有理载体中的出口存在，当且仅当 $C,\sin\lambda,\cos\lambda,d_j$ 均有理且 $D_j$ 为有理平方，允许为零。此时 $(\epsilon_j d_j v_j\pm\sqrt{D_j}\,Jv_j)/V_j$ 给出可能的水平投影。可在这些端点候选上检验守卫同余。实数范围内的直角条件归结为 $|\sigma_j|\tau\le1$。

例如取两条来自双有理法线的短腰部来向，正纬度和角向距离均为 $2\arctan q$，取两个正交方位以及小的正数 $q\in G\mathbb Z_{(G)}$。二者长度及端点重合度相同。从腰部向同样纬度和角向距离出发时，初始导数 $d\lambda/d\varphi>1$。因为正纬度上的角向测地线方程给出 $\lambda''=RR'/\ell^2+2(R'/R)(\lambda')^2<0$。实际斜率还须乘上 $\ell/R(0)$。若把这个斜向钟用于直角出口，就得到 $|\sigma_j|\tau>1$。采用另一个水平钟时，两条来向的出口允许集合也有区别。沿第二方位的水平腿仅与第一来向成直角。

**两条等时路线能由局部等距互换吗？** 在 $X=1,M=Y=1/10$ 的[反射对称腰部等时路线](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)上，令 $v_2$ 为两次接合路线从共同出发点沿 $AB$ 的单位切向，$v_1$ 为一次接合路线沿 $AK$ 的单位切向。腰部的经向单位向量为 $z$，经向与纯角向截面曲率分别是 $K_m=4+2\sqrt2$ 和 $K_a=12+8\sqrt2$。在单位方向 $v$ 上，$\operatorname{Ric}(v,v)=K_m+K_a-(K_a-K_m)\langle v,z\rangle^2$。经向线是曲率给出的单重本征方向，每个固定出发点的局部等距都保持它。$AB$ 是腰部大圆的一段，$AK$ 的经向分量绝对值则趋于 $M/a$，其中 $a=(6+\sqrt{15})/10$。因此两首腿的 Ricci 读数之差趋于 $(K_a-K_m)(M/a)^2\simeq0.169122$。在足够小的尺度，保持实际度量的观察者变换连两条标记的首腿都无法互换，虽然两路的端点与总钟时相同。

只测一个包含经向的截面，两条首腿都能给出 $K_m$。以每条首腿为轴向两个互相正交的横向方向发出邻近的测地线，便可去掉这一截面选择。初始截面张角取单位，在离起点弧长 $t$ 处，测地束面积除以 $t^2$ 等于 $1-\operatorname{Ric}(v,v)t^2/6+O(t^3)$。于是局部等距障碍可以用首腿内部的量测检验。在高零点匹配的弧体尺度上在两条首腿内都取弧体缩尺的同一固定小比例，两路的归一化面积差按高度的逆平方衰减。[腰部各向同性群、横向探针容差与 Jacobi 面积计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353047496)

**能否把两条首腿看成同一个速度的两个正交投影？** 令 $J_s,J_d$ 把腰点的三维切空间等距嵌入一个共同的欧氏空间。要求 $J_s^*J_d$ 同时保持由 Ricci 曲率确定的经向线和角向平面。若共同速度为 $w$，两路的单位速度读数就是 $v_s=J_s^*w$ 与 $v_d=J_d^*w$。双接合的 $v_d$ 纯角向，单接合的 $v_s$ 却有大小为 $h$ 的经向分量。将 $w$ 写成 $J_dv_d+x$，余量 $x$ 垂直于整个双接合切片。这个余量必须提供单接合切片的经向分量，所以 $\|w\|^2\ge1+h^2$。取两个经向轴正交，再把 $J_dv_d$ 投到单接合切片的角平面上，恰好对准 $v_s$ 的角向分量，便能使不等式取等。两条三维切片共用一条角向直线，五个环境维度就够。

在上述腰部族的缩尺极限，$h=M/a$。两投影都以单位速率前进，单支镜像所需的最小源速率约为 $1.005116$。若同一套切片须分别处理两个镜像，允许两种设置分别制备源速度，则这个数增至 $1.026934$。若在超静态环境中还让源与两个观察者共用坐标时，提升的额外速度会降低源的固有时率。因而这个高维装置可以重现出发切向，保留相同的固有时还需另外的时钟条件。[共同投影的构造、最小速度与维数](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353280658)

## 五、六条正交短弧的切向极小极大问题 {#ou-geodesic-short-chain-minimax-proof}

`MODEL` 在单位球面 $S^3$ 上取 $m=5$ 或 $6$ 条角长同为 $\alpha$ 的选定圆弧，要求每个局部转角为直角，依次取急角提升 $q_0,\ldots,q_m$。对每个连续子路，用直接端点绝对重叠与相邻重叠的乘积之差量钟。令 $\delta_m(\alpha)$ 为所有路径中最小的最大绝对差，记 $h=2\sin(\alpha/2)$。`ARGUED` 切向归约给出下列短角律，五腿常数由解析构造和下界确定。`CERT` 六腿锐值的确定还用到根夹定、全域盒覆盖与导数符号包围。
$$
\delta_m(\alpha)=C_m h^2+O(h^4),\qquad
C_5=\sqrt[3]3-1,\qquad 0.536994844<C_6<0.536994845.
$$
$C_6$ 是下列多项式在所示区间的唯一根。
$$
p(e)=e^6+6e^5-e^4-22e^3-11e^2+10e+1.
$$
采用 $\kappa>0$ 的标量钟 $-\kappa\log$ 时，主阶系数都乘 $\kappa$。经典 RH 定理给出零点的临界线位置。若以同一个正零点纵标 $\gamma$ 给每腿赋 Cayley 角 $\alpha=2\arctan(1/(2\gamma))$，则 $h^2=4/(4\gamma^2+1)$。沿这些短角，最优重叠差为 $C_m/\gamma^2+O(\gamma^{-4})$。极小化的路径是选定的球面圆弧。 [四腿正交 Gram 方程](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)

### 约到单位切向增量 {#ou-short-chord-tangent-reduction}

`ARGUED` 令 $u_i=(q_i-q_{i-1})/h$ 为单位弦。局部真直角给出 $u_i\cdot u_{i+1}=-h^2/4$。径向分量 $u_i\cdot q_0$ 都是 $O(h)$，因为 $u_i\cdot q_{i-1}=-h/2$ 且 $\|q_{i-1}-q_0\|\le(i-1)h$。向 $q_0^\perp$ 投影后，平方长度为 $1+O(h^2)$，相邻内积为 $O(h^2)$。先归一第一个投影，随后逐个减去在前一个单位向量上的分量再归一，得到相邻正交的单位切向链 $v_i$。它与投影之差在所有路径上一致为 $O(h^2)$。比较弦和与切向和的平方长度时，径向和只贡献自身的平方。

反过来给定 $q_0^\perp$ 中任一相邻正交单位链 $v_i$。每条弧的方向取各自指定向量沿此前弧段的平行移动。前条弧抵达时的方向正是前一个指定向量经同样移动的结果，故各连接是直角。从 $q$ 到 $q'$ 的平行移动使切向量 $v$ 改变 $-(v\cdot q')(q+q')/(1+q\cdot q')$。这里 $v\cdot q'=O(h)$，且 $q+q'$ 向 $q_0^\perp$ 的投影是 $O(h)$，故每次移动的初始切平面投影改变 $O(h^2)$。利用 $u_i=-\sin(\alpha/2)q_{i-1}+\cos(\alpha/2)v$，单位弦的投影与已移动方向也只差 $O(h^2)$。

若 $m\alpha<\pi/2$，所有端点重叠为正。端点恒等式 $q_i\cdot q_j=1-\tfrac12h^2\|\sum_{k=i+1}^j u_k\|^2$ 与乘积 $(\cos\alpha)^{j-i}=1-(j-i)h^2/2+O(h^4)$ 给出
$$
C_m=\min_{\substack{v_i\in S^2\\ v_i\cdot v_{i+1}=0}}\qquad
\max_{1\le i\le j\le m}
\left|\sum_{i\le r<s\le j}v_r\cdot v_s\right|.
$$
腿数固定，两向估计都是一致的。应用 $-\kappa\log$ 时，重叠差一致乘上 $\kappa(1+O(h^2))$。

### 五步极小值 {#ou-short-chord-five-minimum}

`ARGUED` 先取正交单位向量 $v_1,v_2$。用 $v_{i+2}=a_i v_i+b_i(v_i\times v_{i+1})$、$a_i^2+b_i^2=1$ 参数化切向链。间隔二、三、四的内积依次是
$$
a_i,\qquad b_i b_{i+1},\qquad a_i a_{i+2}-b_i a_{i+1}b_{i+2}.
$$
六步时，间隔五的内积为 $a_4 b_1b_2+b_4(a_3a_2 b_1+b_3a_1)$。这些式子由相邻向量的叉积递推得到。

若目标值至多 $e\le1/\sqrt5$，各 $|a_i|\le e$。设相邻两个间隔三的内积翻号，必要时反向，先取正内积再取负内积。记相应的三个 $a_i$ 为 $x,y,z$，$s=\sqrt{1-e^2}$。两个四步和要求
$$
x+y+\sqrt{(1-x^2)(1-y^2)}\le e,\qquad
y+z-\sqrt{(1-y^2)(1-z^2)}\ge-e.
$$
在 $[-e,e]$ 上，第一式左边随 $x$ 增加，第二式左边随 $z$ 增加。用 $x=-e,z=e$ 得 $s\sqrt{1-y^2}+|y|\le2e$。左边在该区间随 $|y|$ 增加，故翻号需要 $e\ge1/\sqrt5$。

若两个间隔三的内积同号，五步和为
$$
x+y+z\ \pm\ s_y(s_x+s_z)+xz-y s_xs_z,\qquad s_x=\sqrt{1-x^2}
$$
其中 $s_y,s_z$ 类推。正号时，把 $x,z$ 换成非正值只会降低和，因为与它们符号相关的线性项是 $x(1+z)$ 和 $z(1+x)$。在非正象限，$s_y-y s_z>0$ 与 $s_y-y s_x>0$ 使两偏导都为正，故取 $x=z=-e$。剩下关于 $y$ 的凹函数在端点 $-e$ 最小。最小值 $2-2e-e^2-e^3$ 在所述区间大于 $e$。负号时，求最大值可将 $x,z$ 换成非负值。此时 $s_y+y s_z>0$ 与 $s_y+y s_x>0$ 使两偏导为正，故取 $x=z=e$。剩下凸函数在端点 $y=e$ 最大，给出 $2e+3e^2+e^3-2$。若它达到 $-e$，必有 $(1+e)^3\ge3$。

取 $e=\sqrt[3]3-1<1/\sqrt5$，三个 $a_i$ 都等于 $e$，三个 $b_i$ 的符号交替。三步和是 $e$，四步和是 $2e+e^2-1\in[-e,e]$，五步和是 $-e$。这正好达到 $C_5$ 的下界。

### 六步极小值 {#ou-short-chord-six-minimum}

`ARGUED` 令 $(a_i)=(e,e,x,-e)$，$(b_i)$ 的符号为 $(+,-,+,+)$，记 $B=\sqrt{1-e^2}$、$X=\sqrt{1-x^2}$。第一个五步和 $F$ 是 $2e-B^2+(1+e)(x-BX)$，六步和 $G$ 是 $2e-1-e^3+(1+e)(2-e^2)x$。令 $F=-e$、$G=e$，得到
$$
x=\frac{1-e+e^3}{(1+e)(2-e^2)},\qquad
BX=x+g,\qquad g=\frac{e^2+3e-1}{1+e}.
$$
最后一个条件平方并清去正分母，得到 $p(e)=0$。`CERT` $p$ 在所给夹定区间严格下降，两端异号。区间上 $x$ 与 $x+g$ 均正，故根满足未平方的等式。余下非平凡和是三个四步值 $e^2+2e-1,e-g,2x-e+g$ 与另一个五步值 $x(2-e^2)-e^2$。用有理区间代入，四者都严格在 $(-e,e)$ 中，且 $0<x<e$。因此根 $e_*$ 可达。

`CERT` 全局认证采用以 $10^{12}$ 缩放的闭整数区间端点。若目标值 $e\le0.536994845$，四个 $a_i$ 都在 $[-0.536994845,0.536994845]$。所有 $b_i$ 同时反号保持各步和，所以首个 $b_i$ 可取正。对八个符号例分别二分最宽坐标，只有某个完整步和区间与 $[-0.536994845,0.536994845]$ 不交时才排除该盒。乘积和开方取外包络。共检查 26,294 个盒，把所有候选经必要反向限定到 $(+,-,+,+)$ 和下列区间。
$$
a_1,a_2\in[0.536,0.538],\qquad a_3\in[0.234,0.236],\qquad a_4\in[-0.538,-0.536].
$$
`CERT` 同一复算用 99,856 个盒排除 $e\le0.536994844$。在保留的区间上，以 $d b_i/d a_i=-a_i/b_i$ 对步和求区间导数，得
$$
F_{a_1},F_{a_2},F_{a_3},G_{a_3},G_{a_4}>0,\qquad
G_{a_i}F_{a_3}-G_{a_3}F_{a_i}<0\quad(i=1,2).
$$
整数区间计算和导数包络可用 Python 3 运行源文件 books/omega-unification/replay/short-orthogonal-clock-minimax.py 复算。

`ARGUED` 任一目标值至多 $e_*$ 的竞争点都落在上述区间。把 $a_4$ 降到 $-e_*$ 会降低 $G$ 且保持 $F$。给定首两个坐标时，$F$ 在 $a_3=x_*$ 的值至多为 $-e_*$，其中 $x_*$ 是上面构造的根坐标。初始 $F$ 至少为 $-e_*$，故在区间内降低 $a_3$ 至 $F=-e_*$，使 $G$ 下降。再沿此水平集将 $a_1,a_2$ 提到 $e_*$。每次提高时，$F$ 在当前 $a_3$ 的值至少为 $-e_*$，在 $x_*$ 的值至多为 $-e_*$。$F$ 对 $a_3$ 严格递增，把下一个坐标限定在 $x_*$ 与当前值之间。约束导数让两次提高都降低 $G$。在终点 $(e_*,e_*,x_*,-e_*)$ 有 $G=e_*$，故原竞争点有 $G\ge e_*$。导数的不等号为严格不等号，同时把极小系数确定到反向与 $b_i$ 的同时反号。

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

### 用黎曼零点尺度判别等时路线的读数 {#ou-waist-analytic-zero-sampling}

`MODEL / ARGUED` 两条实际路线等时，若逐个零点调节尺度，两路的指定读数始终相同，能据此推断附近每个尺度都相同吗？取[腰部一次和两次正交路线](appendix-a-actual-normal-frame-dynamics.md#ou-body-intrinsic-equal-time)的一个固定镜像。由[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，非平凡零点位于临界线上。对正纵坐标 $\gamma$，以端点法向重合度 $w(\eta)=\gamma/\sqrt{\gamma^2+1/4}$ 调节腰部尺度 $\eta$。腰部展开给 $1-w(\eta)=c\eta^2+O(\eta^3)$，其中 $c>0$。因此正的匹配尺度随纵坐标趋于无穷而趋于零。

固定解析的输运律、制备和标量读出。腰部度量解析，短测地线对数在共同凸邻域内解析。两次接合的五个约束各除以尺度平方后均解析，腰点的雅可比可逆。一次接合约束在两个镜像分别横截，剩下的等长方程在所选根 $x=(6-\sqrt{15})/10$ 处导数非零。因此固定镜像的顶点及各腿输运可解析延拓至尺度零。若两个这样的读数在无穷多个不同零点尺度精确吻合，取差后由一维解析恒等定理，它们在腰点附近全都吻合。只要读数差的首项为 $a_m\eta^m$ 且 $a_m\ne0$，充分小尺度上的绝对差就至少是 $|a_m|\eta^m/2$；实验分辨还要让这个差超过两次读数的误差之和。

若制备允许任意光滑的辅助联络，在所选路线族共同凸邻域的充分小尺度内，可以使所有匹配的充分高零点读数精确吻合，并在该范围内相邻的不同零点之间处处可分。有限个较低的纵坐标能否实现相应的腰部路线，需要另行核对几何存在性。把重合度反解为 $t=w/(2\sqrt{1-w^2})$，取实的黎曼完成函数 $f=\Xi(t)=\xi(1/2+it)$。在短路线两条腿的分离角窗内，分别安装相位 $(+f,-f)$ 或 $(+f,+f)$，长路与共同返回保持单位输运。角窗用沿腿积分为一的光滑函数制备，随尺度给出的积分来自同一件固定装置。完成函数及其各阶导数在实轴无穷远指数衰减，而 $t$ 在腰点只有一阶极点，因此两件装置都可在腰点光滑延零。沿初始方向 $i$ 两路仍给同一个 Hopf 方向。以长路作有符号旋量参考，两件装置测得的保真度差额为 $\sin^2 f$。在充分小尺度，它恰好在所取零点处为零，一个 $m$ 重零点给出 $2m$ 重的差额零点。这种判别依赖所选的观测量和输运正则性。[解析分支、光滑联络及临界线区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7345337308)

取样能否决定读数，还可以用导数增长速度定出边界。设 $L(n)=\log(e+n)$，读数差 $R$ 在包含腰点的同一邻域内满足 $|R^{(n)}|\le C A^n n!L(n)^{\alpha n}$。若 $0\le\alpha\le1$，则无穷多个不同零点尺度上的精确同读足以确定腰点附近的全部读数差。根依次聚到腰点，反复应用 Rolle 定理使所有阶导数在那里为零。等价导数权 $W_n=\prod_{k=1}^{n} k L(k)^\alpha$ 的相邻阶比给出发散级数 $\sum 1/(n L(n)^\alpha)$。Denjoy–Carleman 的准解析性判据因此让腰点的全部导数唯一确定 $R$。这一结论在 $0<\alpha\le1$ 时也适用于该类中的非解析读数。

对于每个 $\alpha>1$，上述双角窗装置可在同一导数预算内让各个零点尺度仍同读。令 $f(\eta)=\lambda\exp[-\exp(\eta^{-b})]\,\Xi(t(\eta))$，其中 $\lambda\ne0$。取角窗截断的导数权指数 $1<\beta<\alpha$，再令 $\beta+1/b\le\alpha$。完成函数的整函数增长界和半径正比于 $\eta^{1+b}$ 的复盘给角律的导数权指数 $1+1/b$。将角窗安在实际腿上还要计及角向坐标在腰点缩尺时的导数，得到空间一形式系数的权指数至多 $\beta+1/b$。每个正尺度上的包络严格为正，所以相干读数在零点间仍可分辨。缩小 $|\lambda|$ 就会把全段保真度差压入任意指定的正误差带。精确取样的唯一性与仪器需要的绝对精度由此有了各自的检验。[导数估计、固定角窗及读出精度](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351165483)

**在每个零点尺度测一次，能否看见微弱的挠率？** 在上述反射对称的两次接合分支上，用前两支切向定向标定坐标 $i,j$，令 $k=i\times j$。取保持同一测地线的度量联络 $\widetilde\nabla_XY=\nabla_XY+\tau X\times Y$。第三支切向沿已走过的路搬回第一接点后，由共同注册的实旋量表示为 $w=i\sin A+k\cos A$，其中 $A=\int_{BC}\tau\,ds$。Levi–Civita 输运将这支切向送回 $k$，材料使它绕第二腿旋转。对固定的连续材料，记腰点系数为 $\tau_0$，把实际腿长在零点尺度上的系数记为 $c=\lim_{\gamma\to\infty}\gamma|BC|>0$。于是 $\gamma A\to c\tau_0$。以单位种子经地址 $10$ 制备法向参考 $k$，归一化平方重叠测量的漏检概率为 $\sin^2 A$。

若 $\tau_0\ne0$，每个计重正零点独立做一次测量，整个充分高的尾部可能一次也不漏检，因为 $\sum_\gamma\gamma^{-2}<\infty$。以下两条充要判据都假定材料固定且 $\tau_0\ne0$，并在每个零点独立做 $m_\gamma$ 次试验。理想法向探测器几乎必然出现无穷多次漏检的条件恰为 $\sum_\gamma m_\gamma/\gamma^2=\infty$。若探测器另有已知的介于零与一之间的暗计数背景和已知非零增益，为使这件材料与零材料的无限观测律相互奇异，条件变为 $\sum_\gamma m_\gamma/\gamma^4=\infty$。换用地址 $42$ 制备 $h=(1+i+j+k)/2$，同一种平方重叠变为 $(1+\sin(2A))/4$。它对小转角的响应为一阶，在已校准的非退化背景上，第一种重复数条件就足以恢复 $\tau_0$ 的大小和符号。实验中每次计数都需要一份新制备的目标。重数决定谱和的权重，同一条记录的复制不能增加信息。[实际腰部标尺、重复数锐界与两种原生门的复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7352380991)

**如果暗计数随批次漂移。** 用同批的两份相同切向分别读地址 $42$ 和 $3$。两参考在零转角的平方重叠均为 $1/4$。若探测器对两次读数使用同一个未知加性背景和已知非零增益 $\kappa$，点击差的期望为 $\kappa\sin(2A)/2$，背景恰好消去。把各独立读数对的点击差按 $1/\gamma$ 加权，再除以 $\kappa\sum_\gamma m_\gamma/\gamma^2$，当 $m_\gamma$ 计读数对且该谱和发散时，结果几乎必然趋于 $c\tau_0$。单位种子产生的原生参考 $q$ 在零转角的斜率 $2q_iq_k$ 只取 $\{0,\pm1/2\}$ 中的值，所以两参考的斜率差绝对值至多为 $1$，这对地址取得上界。若允许未知背景在一个开区间内变化，每批只用一个参考时，背景可以吸收足够高的零点尺度上由材料造成的概率变化。[两地址对照与重复试验的强律](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7352380991)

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

## 单轴登记与固有时采样

### 正则圆弧体上的单轴霍普夫退化 {#ou-actual-body-one-axis-meridian}

`ARGUED` 三维圆弧体的登记单位旋子取正标量代表 $q=a+bi+cj$。只读霍普夫方向 $H_i(q)=qi\bar q$ 时，其 $i,j,k$ 坐标为 $(1-2c^2,2bc,-2ac)$。在 $c\ne0$ 处，第一坐标给出 $|c|$，末坐标给出其符号，两项横向坐标恢复 $a,b$。整条正则子午线 $c=0$ 的报告都是 $i$。

写 $(a,b)=\sqrt{1-c^2}(\cos\phi,\sin\phi)$。旋子载体的圆度量线元为 $dc^2/(1-c^2)+(1-c^2)d\phi^2$，方向报告的线元为 $4dc^2/(1-c^2)+4c^2(1-c^2)d\phi^2$。所以相对于旋子圆度量的奇异值为 $2$ 和 $2|c|$。在紧的正则登记片上，弧体度量与载体度量一致有界地等价，故靠近子午线时，逆映射的条件数按 $1/|c|$ 增长。

同号点之间的有限弦界具有同样的锐增益。若 $|c|,|c'|\ge c_*>0$，令 $\lambda=\arcsin|c|$、$r=\cos\lambda$、$u=(\cos\phi,\sin\phi)$，另一旋子对应带撇符号。旋子弦长的平方为
$$
4\sin^2((\lambda-\lambda')/2)+rr'|u-u'|^2,
$$
而 $cc'>0$ 时报告弦长的平方为
$$
4\sin^2(\lambda-\lambda')+4|cc'|rr'|u-u'|^2.
$$
径向弦比为 $2\cos((\lambda-\lambda')/2)\ge2c_*$，角向弦比为 $2\sqrt{|cc'|}\ge2c_*$。在固定 $|c|=c_*$ 上改变 $\phi$ 即取等。在 $a\ge a_*>0$ 的登记片上，两异号点若均满足此下界，其报告末坐标至少相差 $4a_*c_*$。

用登记弧体度量构造静态乘积时钟。两条路径 $q(t)=e^{i\phi_0}$ 和 $q(t)=e^{i(\phi_0+\eta\sin^2(\pi t/L))}$ 有共同的有符号端点和全部计时 $H_i$ 报告。在 $0<\phi<\pi/2$ 的紧正则子午线段上，弧体速度为 $|\dot\phi|/\sqrt2$。静止路径的固有时为 $L$，运动路径的固有时严格较小，取小 $\eta>0$ 可保持固定的亚光速余量。固定非零 $c$ 后将每个旋子改成 $\sqrt{1-c^2}q+cj$，报告弦长是旋子弦长的 $2|c|$ 倍，弧体固有时差在 $c\to0$ 时收敛到同一正值。因此允许横向距离任意小的正则片上，单轴恢复没有统一的稳定性。[证明与独立复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304482613)

单轴报告的退化集合取决于所选读轴。对单位虚轴 $n$，记 $Jq=qn$，$e=-Jn_0$，其中 $n_0=k$ 为选定载体的法向，再记 $c_n(q)=\langle q,e\rangle$。当 $c_n\ne0$ 时，右相位圆 $q\cos t+Jq\sin t$ 只在一对反极点上与载体相交。否则整圆位于载体内。较小奇异值为 $2|c_n|$，即纤维切向的法向分量大小的两倍。沿 $e$ 与其垂直平面分解载体，由 $|H_n(q)-H_n(q')|^2=4(1-\langle q,q'\rangle^2-\langle Jq,q'\rangle^2)$ 同样得到有限割线界。取 $n=k$ 时 $e=1$ 且 $c_k=a>0$，此时单个垂直读轴可恢复选定三维弧体的登记点。在 $a\ge a_*>0$ 的登记片上，其逆增益至多为 $1/(2a_*)$。具有非零平面内分量的读轴，其 $c_n$ 有正则零点并存在退化纤维。[任意读轴的增益](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304578529)

### 实际弧体度量下的四阶固有时采样 {#ou-actual-body-intrinsic-proper-time}

`ARGUED` 在紧的正则区域上，用实际弧体度量 $g$ 构造静态乘积 $dt^2-g$，并固定速度帽 $v<1$。每个计时采样点的两条有向且不平行的霍普夫读数恢复旋子射线，正则登记将射线转成弧体位置。对选定的三维弧体，校准的垂直读轴也可提供这些位置。设路径的局部坐标 $C^{3,1}$ 范数有界，采样间隔短到各组点位于共同的强凸正规坐标内。对时长 $\ell$、端点距离 $d$ 的单段，记 $\tau_{\mathrm{geo}}=(\ell^2-d^2)^{1/2}$，中点速度为 $V$，协变加速度为 $A$。则测地线估计的首项误差为
$$
\tau_{\mathrm{geo}}-\tau_{\mathrm{gap}}
=\frac{\ell^3}{24}\left(
\frac{\|A\|_g^2}{\sqrt{1-\|V\|_g^2}}+
\frac{\langle V,A\rangle_g^2}{(1-\|V\|_g^2)^{3/2}}
\right)+O(\ell^5).
$$

在路径中点取正规坐标 $y$。度量长度平方与欧氏长度平方之差由 $C|y\wedge z|^2$ 控制，其中 $z$ 为待测坐标向量。高斯引理使径向分量的贡献为零，度量在坐标原点与欧氏度量相差二阶。实际路径满足 $y(t)=tV+O(\ell^2)$ 和 $y'(t)=V+O(\ell)$，所以这项度量修正对固有时积分的贡献仅为 $O(\ell^5)$。坐标直弦和匀速最短测地线也满足同样的位置和速度界。用直弦的欧氏能量最小性比较两条曲线的能量，得到 $d^2/\ell^2-|\overline{y'}|^2=O(\ell^4)$。再对 $\sqrt{1-|y'|^2}$ 在平均速度处展开。中心协方差给出 $\ell^3 A\otimes A/12$，中点坐标下相应的奇次首项积分为零。

只用采样点就能计算修正。设各段间隔都介于共同尺度 $H$ 的两个固定正倍数之间。每段在首点的正规坐标里用弦速度代替 $V$，用端点及其左右邻点的三次插值多项式在段中点的二阶导数代替 $A$。全网格首末两段用最近三点作二次插值。该坐标中的中点度量相对欧氏度量的误差为 $O(H^2)$。实际中点与半弦点相差 $O(H^2)$，而联络作用在弦上的径向速度对上为零。因此内段的系数误差为 $O(H^2)$，首末两段的系数误差为 $O(H)$。按 $\ell^3/24$ 的权重从各段测地线估计扣除这些系数并求和，绝对误差为 $O(H^4)$。

实际反射是弧体度量的等距变换。把整个采样路径反射后，各个正规坐标差分由其基点的同一等距微分变换，测地线估计与采样校正都精确保持。[证明与独立复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7304391236)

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

## 子午线三元比较下的反射等价类 {#ou-actual-body-meridian-heap-classes}

`ARGUED` 固定正则子午线 $q(\theta)=e^{i\theta}$，用 Omega 三元比较 $[x,y,z]=xy^{-1}z$。以腰部为角度原点，记三个输入为 $u,v,w$，并令 $|u|+|v|+|w|<\pi/4$，使各个输出都在正则子午线上。输出坐标为 $u-v+w$，同时反射三项输入使输出取反。三个各自的反射类恰在 $u,v,w$ 至多有一项非零时确定唯一输出类。若 $(s_1u-s_2v+s_3w)^2$ 对八种符号恒定，则三个不同的乘积符号的系数 $-2uv,2uw,-2vw$ 必须全为零。

同时反射下不变的平方与两两乘积给出输出
$$
(u-v+w)^2=u^2+v^2+w^2-2uv+2uw-2vw.
$$
固定的有限频率高度空间可由圆盘观测恢复奇霍普夫高度的两两乘积。因高度 $Z$ 与角度满足 $u=-\arcsin Z/2$，只须将恢复的 $Z_iZ_j/4$ 乘上 $\arcsin(Z_i)/Z_i$ 和 $\arcsin(Z_j)/Z_j$ 两个偶因子，并取其零点处的极限值。在紧正则带上，这两个因子关于对应高度平方是 Lipschitz 的。因此相关核的线性误差给出三元输出平方的线性误差，而腰部的角度绝对值恢复为平方根阶。[子午线反射与相关量](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306998908)

对正输入幅值 $a,b,c$，四个候选输出幅值为 $a+b+c$、$|a+b-c|$、$|a-b+c|$ 和 $|-a+b+c|$。后三项的平方两两相差 $4a(b-c)$、$4b(a-c)$ 和 $4c(a-b)$。三幅值互异时有四个类，恰两项相等时有三个，全相等时有两个。最小平方间隔还要与到最大项的三个差 $4a(b+c)$、$4b(a+c)$、$4c(a+b)$ 比较。误差小于最小间隔的一半即可按最近候选定类。[类别计数与间隔](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7307074622)

共同反射公式用到了同一子午线。对整个虚部空间上的弧体推广，普通射线 $2+i$、$1+i$、$1+j$ 的三元输出为 $3-i+3j-k$，其反射正比于 $11-3i+9j-3k$。若先反射三个输入，则输出为 $3+i+3j+k$。两种输出的有向虚方向不同，因此即使在反射商中仍然不同。[有理数重放](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7306998908)

## 腰球面在锐几何容差处的精确有理修正 {#ou-rational-waist-sharp-equalization}

`ARGUED` 在实际圆腰球面上取两个有理顶点路径，端点相同且总角长同为 $S<\pi$。各腿为锐角，内接点均为直角。用同一条有理短闭合弧登记有符号基点回返。设带正实部的相对旋量为 $W=\cos\theta+u\sin\theta$，其中 $0\le\theta<\pi/2$。要用两条有理修正回路使有符号输出相等，两条修正的最大主旋角所能达到的最小值恰为 $\theta$。两条修正可有完全相同的物理长度及相邻重叠钟。 [实际腰球面与直角转弯](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

在有理接点 $B$，前后腿的切投影为 $A-(A\cdot B)B$ 与 $C-(C\cdot B)B$。第二个向量与 $B$ 叉乘第一个向量得到的有理向量同线，故两者相差非零有理比例。取长度可知相邻两腿的正弦比为有理数。逐段推得同一路径所有正弦之比有理。各半角正切都是同一 $r$ 的有理倍数，其中 $r^2\in\mathbb Q$。相乘 $1+i\tan(\theta_j/2)$，实部只含 $r$ 的偶次幂，故为有理数。该实部乘 $\prod_j\cos(\theta_j/2)$ 即为 $\cos(S/2)$。

每段未归一化旋量 $1+\overline{N_{j+1}}N_j$ 的范数平方为 $(2\cos(\theta_j/2))^2$。所以一路的范数积乘一个非零有理平方等于 $\cos^2(S/2)$。两路的范数积属于同一有理平方类，追加共同闭合因子后仍同类。若有理闭路分子为 $A_0,B_0$，则 $W=\bar A_0 B_0/\sqrt{N(A_0)N(B_0)}$ 的分母为有理数。子午单位向量沿全测地腰球面平行，在登记切向坐标中是有理向量。两个回返都固定它，可用带符号的同一有理子午轴作 $u$。因此 $\tan(\theta/2)=\sin\theta/(1+\cos\theta)$ 为有理数。

$\theta>0$ 时取正有理数 $a,b<1$ 使 $ab=\tan(\theta/2)$。在装配的单位法线坐标 $1,j,k$ 中取 $U=c_a+s_a j$ 与 $V=c_b+s_b k$，其中 $c_a=(1-a^2)/(1+a^2)$、$s_a=2a/(1+a^2)$，$b$ 同理。选定定向使 $jk=u$。这些都是有理腰球面顶点，三段重叠都为正。三角 $1\to U\to V\to1$ 的未归一化旋量是 $2[(1+c_a)(1+c_b)+s_a s_b u]$。因轴向与实部之比为 $ab$，其有符号单位旋量是 $h=\exp(u\theta/2)$。反走三角给出 $h^{-1}$，且长度与相邻钟完全相同。分别前置两条修正后，相对旋量为 $h^{-1}Wh^{-1}=1$。同一恒速下，两条修正后的路线仍有相同坐标时和固有时。$\theta=0$ 时用空修正即可。

原来的相对切向旋转主角为 $2\theta$。由 $\mathrm{SO}(3)$ 不变距离的三角不等式，两条旋角至多为 $r$ 的修正至多消除 $2r$。因此上面的有理构造达到了下界。已给出的等长腰球面例子使用半角正切 $(1/18,1/21,11/24)$ 与 $(1/3,3/14)$，一种装配下给出 $W=(220+21u)/221$。复算核验等角长，并用 $a=1/4$、$b=4/21$ 核验有符号输出精确相等。

总角长 $S=\pi$ 时，即使有共同的有理端点，余弦条件的失效也会产生真实障碍。在有理单位顶点 $A$ 取平方范数为 $d$ 的有理垂直向量 $V$。半角正切为 $a\sqrt d$ 的下一顶点为 $B=cA+kV$，其中 $c=(1-da^2)/(1+da^2)$、$k=2a/(1+da^2)$。在 $B$ 处平方范数为 $d$ 的前向切向为 $cV-dkA$。与 $B$ 作叉乘并选符号即可直角转弯。从 $(1,0,0)$ 出发，分别取 $(d,V,a_1,a_2,a_3)=(2,(0,1,1),1/4,1/2,1/2)$ 与 $(5,(0,1,2),1/5,2/5,1/5)$，依次取负、正叉乘。各腿均为锐角。因 $d(a_1a_2+a_1a_3+a_2a_3)=1$ 且半角因子乘积为正纯虚，两者总角长均为 $\pi$。终点法线分别为 $(-41,64,28)/81$ 与 $(-41,68,16)/81$。绕起始轴以余弦 $60/61$、正弦 $11/61$ 作有理旋转即可重合。其共同返回短弧可细分为有理正重叠腿。两条前向路线的范数积分别为 $2(32/9)^2$ 与 $5(20/9)^2$，共同返回使两者乘同一因子。若有理修正的范数平方类相同，则无法使有符号输出或切向输出相等。此边界例的两条路线均有两次直角。

~~~sh
python3 books/omega-unification/replay/rational-waist-sharp-equalization.py
~~~

### 有限素数筛保留任意小的等角候选 {#ou-waist-finite-norm-tests}

`ARGUED` 在等角腰圆问题中，任取有限的 $3\bmod4$ 素数集 $\mathcal S$。存在任意小的正有理参数 $t=A'/B'$，满足两项有理平方条件和实锐角条件，而且 $A',B'$ 与 $2A'^2-A'B'+B'^2$ 在 $\mathcal S$ 的每个素数处都有偶赋值。这里 $c=1-2t/(1+2t^2)$。此结论适用于有理载体判据中任意指定的有限组范数检验。[素数幂排除及有理载体判据](#ou-prime-power-waist-turns)

四次曲线 $y^2=4t^4+16t^3-4t^2+8t+1$ 可由椭圆曲线参数化
$$
 E:\quad W^2=U^3-4U^2+12U,\qquad
 t=\frac{W+2U}{U(U-2)},\qquad
 y=(2U-2)t^2-1-4t ,
$$
定义域取所示分母非零处。代入后二式，并用 $W^2$ 的三次方程即可核验四次恒等式。点 $P=(6,12)$ 有无限阶。由于 $2P=(1,3)$、$4P=(121/36,-1243/216)$，在 $X=9U-12,\ Y=27W$ 的整数短模型 $Y^2=X^3+540X+8208$ 中，$4P$ 的 $X$ 坐标为 $73/4$。Nagell–Lutz 整性条件排除这个点为挠点。在 $P_0=-P=(6,-12)$，有理函数 $t$ 有单零点。该处曲线导数 $dW/dU=-3$，对 $t$ 求导得 $dt/dU=-1/24$。

对每个 $p\in\mathcal S$，取 $E(\mathbb Q_p)$ 中足够小的开子群，使椭圆对数 $\log_p$ 是解析的加法坐标。包括坏约化素数，在单位元附近也存在这类邻域。用不变微分 $dU/(2W)$ 归一化对数。在 $P_0$ 有 $dU/d\log_p=2W=-24$，因而平移后的单零点满足
$$
 t(P_0+Z)=\log_p Z+O((\log_p Z)^2).
$$
缩小子群后，每个非零 $Z$ 的赋值由首项决定。各开子群在相应紧群 $E(\mathbb Q_p)$ 中指数有限，所以可取 $P$ 的一个共同非零倍点 $Q_0$，落在所选的全部子群内。把 $Q_0$ 换为正整数倍 $MQ_0$，会在每个 $p\in\mathcal S$ 处给 $t(P_0+Q_0)$ 的赋值加上 $v_p(M)$。取这些素数的适当幂之积，得到倍点 $Q$，使所有赋值都为正偶数。事实上，这些有限素数处任意充分大的赋值可以独立指定。

取 $K=\prod_{p\in\mathcal S}p$。在序列 $P_0+(1+jK)Q$ 中，对数在每个指定素数处只乘上单位，故保留其赋值。实椭圆群是圆群，因为实数上 $U^2-4U+12>0$，三次多项式只有一个实根。非挠点在圆群中生成稠密子群，因此该等差倍点序列访问 $P_0$ 附近 $t$ 任意小且为正的实弧。该实弧上的分母有定义，小参数满足 $c^3+c^2>1$。若 $v_p(t)$ 为正偶数，既约分母 $B'$ 为单位，且 $2A'^2-A'B'+B'^2\equiv B'^2\bmod p$。所以三个范数因子同时通过所有指定的局部检验。完整有理载体要求在每个 $3\bmod4$ 素数处都满足偶赋值。

#### 椭圆候选构成一条显式倍点序列 {#ou-waist-elliptic-generator}

$E(\mathbb Q)$ 由 $P=(6,12)$ 与二阶挠点 $T_2=(0,0)$ 生成。求秩时，对伴随曲线 $E':W^2=U(U^2+8U-32)$ 使用标准二同源下降。$E$ 上除 $T_2$ 外的有限点有 $U>0$，且 $U$ 的无平方因子类整除 $12$，所以候选为 $1,2,3,6$。挠点给出类 $3$，$P$ 给出类 $6$，生成全部四类。$E'$ 的候选是 $1,-1,2,-2$，其中挠点给出 $-2$。若类 $2$ 成立，则 $N^2=2M^4+8M^2e^2-16e^4$ 有本原解。若 $M,e$ 恰有一个可被三整除，模三即矛盾。若二者都是单位，$M^2/e^2$ 模九只可能为 $1,4,7$，右端除以 $e^4$ 后在三种情形下均为 $3\bmod9$，也不可能是平方。由子群性质可排除类 $-1$。下降秩公式 $2^{\operatorname{rank} E}=|\alpha(E)||\alpha(E')|/4$ 给出秩一。

用高度界排除指数更大的有理生成元。对既约 $U=a/b$ 取 $H=\max(a,b)$，无穷远处用射影坐标 $[1:0]$。倍点齐次坐标为
$$
 F=(a^2-12b^2)^2,\qquad G=4ab(a^2-4ab+12b^2).
$$
若三以外的奇素数同时整除两式，就会迫使 $a/b\equiv6$ 且 $a^2/b^2\equiv12$，从而整除 $24$。在三处的公因子赋值至多为二。在二处，分开奇数 $a$ 与 $a=2k$，奇数 $k$ 时有 $k^2-3b^2\equiv6\bmod8$，所以公因子赋值至多为六。因此 $\gcd(F,G)\le576$。实曲线有 $a,b\ge0$，且
$$
 H^4/4\le\max(F,G)\le169H^4 .
$$
若 $b\ge a$，由 $F$ 得下界。若 $a\ge b$，令 $r=b/a$。在 $r<1/5$ 使用 $(1-12r^2)^2\ge1/4$，在 $r\ge1/5$ 使用 $G$ 中的 $1-4r+12r^2\ge2/3$。因此记 $h=\log H$，以 $h_\infty$ 表示通常典范高度的两倍，则
$$
 h-\frac{\log2304}{3}\le h_\infty\le h+\frac{\log169}{3}.
$$
对 $4^{-n}h(2^nQ)$ 应用倍点界并求几何级数即得此式。

$4P$ 的 $U$ 坐标高度为 $121$。若 $P$ 模挠点在某个生成元中的指数至少为二，该生成元的 $h_\infty$ 至多为 $(\log121+\log169/3)/64$，故其朴素高度小于 $\log15$。挠点也满足后一界。枚举 $H\le14$ 只得到 $U=0,1,2,6,12$，对应 $|W|=0,3,4,12,36$。这些点是 $T_2$、$2P,P+T_2,P,2P+T_2$ 的正负点，另有单位元。因此挠点阶数和 $P$ 的本原性都得到确定。

复算随后遍历 $|n|\le240$ 的 $nP$ 与 $nP+T_2$，并利用保持 $c$ 的对称 $t\mapsto1/(2t)$。有理坐标映射的例外点只对应极点、$t=0$ 或 $t=1/2$，均不在实可行区间。较小分支共有 $42$ 个不同的实可行参数。每个参数至少有一个整数范数因子在某个 $p\equiv3\bmod4,\ p<20000$ 处具有奇赋值。$|n|>240$ 的完整判定仍待解决。

~~~sh
python3 books/omega-unification/replay/waist-finite-norm-tests.py
~~~

还可在不形成巨大有理坐标的情况下，把检索延长到 $|n|=5000$。平移二阶挠点 $T_2$ 给出 $U'=12/U,\ W'=-12W/U^2$。代入 $t$ 的公式即得 $t(Z+T_2)=1/(2t(Z))$，因此保持余弦及有理载体判据。对 $W(nP)$ 检查正、负两种符号。

对良好奇素数，在模 $p^2$ 或 $p^3$ 下计算 $P$ 处的椭圆除法多项式。若所得倍点射影坐标为 $X,Y,Z$，其中 $U=X/Z^2,\ W=Y/Z^3$，则 $t$ 的分子分母代表元为 $(Y+2XZ)Z$ 与 $X(X-2Z^2)$。从已判定的有限赋值，可排除 $t$ 具有奇赋值，或除去共同 $p$ 幂后 $2A'^2-A'B'+B'^2$ 具有奇赋值。模数精度不足的情形保留。用小于 $5000$ 的 $3\bmod4$ 素数并用 Arb 核验实锐角条件，新范围内留下 $21$ 个指数与符号对。再将模 $p^3$ 的检验扩到 $p<200000$，只余 $(1186,+),(1187,-),(3098,+),(3099,-)$。

对这四项，带精度地在 $2$-进数中计算 $P$ 的倍点群律。每项的 $t$ 去掉二的幂后，奇单位均为 $3\bmod4$。非零的两有理平方之和的奇单位为 $1\bmod4$。将两平方同比缩放为 $2$-进整数且至少一个为单位，再模四或模八即可验证。两个此类范数的比仍为范数。因此最后四项的 $A'$、$B'$ 无法同时满足载体条件，完成 $|n|\le5000$ 的排除。

~~~sh
python3 books/omega-unification/replay/waist-modular-generator-sieve.py
~~~

预先指定的有限检验也可加入 $t$ 和 $2t^2-t+1$ 的 $2$-进范数条件。选择 $Q_0$ 时再加入足够深的 $2$-进对数子群，使 $t(P_0+Z)/\log_2 Z\equiv1\bmod4$ 且 $v_2(t)>2$。调整各奇素数处的赋值奇偶后，再乘一个与 $\mathcal S$ 互素的奇整数，使 $\log_2 Q$ 的奇单位为 $1\bmod4$。中国剩余定理允许选择这个模四剩余类。在实等差轨道中取 $K=4\prod_{p\in\mathcal S}p$。这样 $t$ 的奇单位保持 $1\bmod4$，且 $2t^2-t+1\equiv1\bmod4$，两者均是 $\mathbb Q_2(i)$ 的范数。此前的单位计算给出 $2$-进范数判据的必要性。每个 $1\bmod4$ 的单位也能写成两个 $2$-进平方之和。对于 $1\bmod8$ 的单位可直接开平方，对于 $5\bmod8$ 的单位先减去 $4$ 再开平方。

## 同一实际边界上的一次与两次正交接合 {#ou-body-two-right-joins}

`ARGUED` 对沿途四个单位法向 $N_A,N_B,N_C,N_D$，令 $a,b,c$ 为三个相邻锐角重叠。若两个局部法向接合都正交，则 $N_A\cdot N_C=ab$、$N_B\cdot N_D=bc$。写 $N_A=aN_B+\sqrt{1-a^2}P$ 和 $N_D=cN_C+\sqrt{1-c^2}Q$。局部等式使单位向量 $P,Q$ 都垂直于中间平面 $\operatorname{span}\{N_B,N_C\}$。因此
$$
N_A\cdot N_D=abc+\sqrt{(1-a^2)(1-c^2)}\,P\cdot Q.
$$
三腿全程的法向对数钟可加当且仅当 $P\perp Q$。三维边界的法向球中，中间平面的正交补为二维。在二维经纬截面中，正交补只有一维，因此腿角非零时两个局部接合无法满足全程等式。

每组满足完整乘法律的 $0<a,b,c<1$ 都可在实际正则弧体上实现。令 $\beta=\arccos b$，取中间经向法向弧从纬度 $-\beta/2$ 到 $\beta/2$，虚部方向固定为 $i$。取 $P=j$、$Q=k$。另两腿在 $B,C$ 处是纬向的，由 Gauss 尺度可知实际接合也都正交。它们的第一坐标绝对值至多为 $\sin(\beta/2)<1/\sqrt2$。三条腿和锐角捷径都留在正则带内。跨越腰部的捷径两端第一坐标反号，每条锐角弧的两个正弦插值系数都在 $[0,1]$ 中。[正则法向带与实际直角接合判据](appendix-a-arc-body-transport.md#ou-body-normal-right-join)

以 $A$ 到 $C$ 的逆 Gauss 捷径替代前两腿。末腿切向为纬向，两个法向切向又垂直，因此实际度量下 $C$ 处仍为直角。两条路线有同一对实际端点，分别有一次与两次正交接合，共同端点钟为 $\tau=-\log(abc)$。相对切向保真度损失为
$$
\delta_1=\frac{(1-a)(1-b)}{2(1+ab)}.
$$
两条路线共用 $C$ 到 $D$ 的末段输运，故相对比较归结为第一个直角三角形。[圆旋子路线的余弦乘积与有序标架](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)

再把两次折线路线与 $A$ 到 $D$ 的直达弧比较。在 $C$ 点的同一切标架中，闭环等于两个三角环 $C\to A\to B\to C$ 与 $C\to D\to A\to C$ 的乘积。它们的轴是环境四空间中对应两个三角形平面的单位法向。第一轴为 $\pm Q$。第二轴垂直于 $Q$，因为其平面由 $N_D=cN_C+\sqrt{1-c^2}Q$ 含有 $Q$。因此两个单位旋子乘积的实部等于各自实部的乘积。Gram 公式给出保真度
$$
1-\delta_3=\frac{(1+a)(1+b)(1+c)}{4(1+abc)}.
$$

固定钟读数后，$x\mapsto\log(1+e^{-x})$ 的严格凸性保证分子在 $a=b=c=e^{-\tau/3}$ 时最小。因此锐损失为 $1-\cosh^3(\tau/6)/\cosh(\tau/2)=\tau^2/12+O(\tau^4)$。对乘积为 $w=abc$ 的一次接合，两个重叠之和取最小时的锐损失为 $(1-\sqrt w)^2/[2(1+w)]=\tau^2/16+O(\tau^4)$。采用 Cayley 标定 $w_\gamma=\gamma/\sqrt{\gamma^2+1/4}$，二者的首项分别为 $1/(768\gamma^4)$ 与 $1/(1024\gamma^4)$。在三腿平衡分段处直接比较匹配的一次与两次接合路线，所得损失为 $\delta_1=1/(2304\gamma^4)+O(\gamma^{-6})$。

### 以同一恒定速率匹配实际弧长 {#ou-body-equal-speed-one-two-joins}

`ARGUED` 一次和两次正交接合也能有相同的实际弧长。令腰宽为 $r_0=(\sqrt2-1)/2$。在上述三腿构造中取法向腿角 $\epsilon/r_0,\sqrt2\epsilon/10,\epsilon/(10r_0)$。实际各腿长除以 $\epsilon$ 后分别趋向 $1,1/10,1/10$。腰部附近的逆 Gauss 度量为 $d\lambda^2/2+r(\lambda)^2d\omega^2$，其中 $r(\lambda)=(\sqrt2\cos\lambda-1)/2$，$d\omega^2$ 为角向单位球面的度量。在经向和纬向法向切向上计算其微分，即得三条极限。

固定端点 $N_A,N_D$，构造在中间法向 $N_K$ 处末腿为纬向的一次接合路线。令 $w=N_A\cdot N_D$，以 $M_D$ 表示 $N_D$ 处法向球上朝纬度增加方向的单位经向，再令 $f=\sqrt{1-N_{D,0}^2}$、$\ell=N_{D,0}/f$。对 $N_D$ 处的单位纬向切向 $E$，记 $p=N_A\cdot E$、$C_*=w-\ell N_A\cdot M_D$。小角区域内有 $C_*>0$。当 $p>0$ 时取
$$
z=\frac{p}{\sqrt{C_*^2+\ell^2p^2}},\qquad
\theta=\arctan z,\qquad
V=\ell zM_D+\sqrt{1-\ell^2z^2}\,E,\qquad
N_K=\cos\theta\,N_D+\sin\theta\,V.
$$
于是 $N_{K,0}\cos\theta=N_{D,0}$，且 $N_A\cdot V=w\tan\theta$。第一式使 $K$ 处朝 $D$ 的切向为纬向。第二式给出 $(N_A\cdot N_K)(N_K\cdot N_D)=w$。故法向接合和实际接合都为直角，且端点钟与三腿路线相同。

令 $M=1/10$ 为实际经向位移除以 $\epsilon$ 的首阶值，$U=\sqrt{101}/10$ 为其纬向对应值。在 $N_D$ 处纬向平面连续选择方向 $E$，使其在 $N_A$ 的纬向部分上的投影为最大投影的 $x/U$ 倍，其中 $1/10\le x\le1/2$。则直角路线两腿的实际长度除以 $\epsilon$ 后趋向 $x$ 和 $\sqrt{M^2+U^2-x^2}$。这是因为 $\theta=p+O(\epsilon^2)$，腰部逆 Gauss 微分把该纬向位移换算为实际长度 $x\epsilon+O(\epsilon^2)$。另一腿包含剩余的正交纬向分量及经向分量。展开在此 $x$ 闭区间上一致。$x=1/10$ 时极限总长为 $(1+\sqrt{101})/10<6/5$，而 $x=1/2$ 时为 $(5+\sqrt{77})/10>6/5$。当 $\epsilon>0$ 足够小时，精确长度保留这些严格不等式。由 $x$ 的连续性，存在一条单接合路线的实际长度恰等于三腿总长。

在光速归一为一的静态乘积时空中，以相同恒定实际弧长速率 $0<v_0<1$ 遍历两条路线。由于弧长相等，两条路线的坐标时长和固有时长都相同，法向端点钟也相同。圆法向球的反对称横向分析器可用于两条路线共用的环境切标架。它在一次接合路线上为零，在三腿路线上的幅度为 $|\det(N_A,N_B,N_C,N_D)|/(2\sin d)>0$，其中 $d=\arccos w$。三个剩余法向方向使其行列式非零。钟及遍历时间等价仍留下可测的实际输运差。[三角与三腿路线的横向分析器](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram)

若经典 RH 正零点的虚部为 $\gamma$，则当 $\gamma$ 足够大时可精确指定 Cayley 重叠 $w_\gamma$。三条腿的余弦乘积在小正区间从一连续严格递减。令 $w=w_\gamma$ 所得唯一 $\epsilon$ 为 $\gamma^{-1}$ 阶，横向分析器为 $\gamma^{-2}$ 阶。零点虚部在这里作为指定标定的输入。[冻结的经典 RH 陈述](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

### 腰部附近的等时阈值 {#ou-body-equal-speed-threshold}

`ARGUED` 在三腿构造中取法向腿角 $X\epsilon/r_0,\sqrt2M\epsilon,Y\epsilon/r_0$，其中 $M,X,Y>0$。三条实际腿长除以 $\epsilon$ 后趋向 $X,M,Y$。比较路线若由两条最短法向弧组成，并在实际与法向度量下均正交，则接合至少有一条纬向切向。若其实际长度相同，中间点及两段都留在离腰部 $O(\epsilon)$ 距离内。在切平面极限中，令 $U=\sqrt{X^2+Y^2}$ 为实际长度单位的总纬向位移。纬向腿长为 $x\in[0,U]$，正交条件把另一腿长定为 $\sqrt{M^2+U^2-x^2}$。这来自纬向位移的两个正交分量。

一次接合路线的极限最大长度在 $M\le U$ 时为 $\sqrt{2(M^2+U^2)}$，在 $M>U$ 时为 $M+U$。第一种情形，最大值的平方减去 $(M+X+Y)^2$，得到 $(M-X-Y)^2-4XY$。因此 $M<(\sqrt X-\sqrt Y)^2$ 时，理想的一次接合长度区间跨过三腿长度。由上面的显式纬向族与连续性，每个足够小的 $\epsilon>0$ 都有实际等长解。当 $M>(\sqrt X-\sqrt Y)^2$ 时，切平面最大值严格小于三腿长度。逆 Gauss 弧长的首阶展开对距离腰部 $O(\epsilon)$ 的中间点一致，故 $\epsilon>0$ 足够小时无实际等长解。这也包含 $M>U$，因为 $M+U<M+X+Y$。

对临界三元组 $X=4,Y=M=1$，切平面最大值和三腿总长都等于 $6$。下一阶使该边界仍有等长解。在腰部法向 $i$ 附近取局部法向坐标 $(u,y)=(N_0,(N_2,N_3))$。逆 Gauss 度量作用于速度 $(\dot u,\dot y)$ 的二次部分为
$$
g_2=\tfrac12u^2\dot u^2-\tfrac{r_0}{2}u^2|\dot y|^2
    +2r_0^2u(y\cdot\dot y)\dot u+r_0^2(y\cdot\dot y)^2 .
$$
这里 $\lambda=\arcsin u$，角向单位方向在 $j,k$ 平面上的分量为 $y/\sqrt{1-u^2}$，腰半径为 $(\sqrt{2(1-u^2)}-1)/2$。记度量常数部分为 $g_0$。若两个端点坐标为 $\epsilon z_i+\epsilon^3 z_{i,3}+O(\epsilon^5)$，写 $d=z_2-z_1$、$d_3=z_{2,3}-z_{1,3}$。实际弧长中 $\epsilon^3$ 的系数为
$$
\frac{g_0(d,d_3)+\tfrac12\int_0^1g_2(z_1+td;d,d)\,dt}{\sqrt{g_0(d,d)}}.
$$
正弦插值的局部法向坐标与线性插值相差一个三次修正。首阶速度恒定，所以修正速度只贡献所列端点项。

对一次接合路线沿用前述精确接合点公式，取 $E=((12+2\sqrt2)/17)j+((-3+8\sqrt2)/17)E_k$，其中 $E_k=(0,-N_{D,3}/f,0,N_{D,1}/f)$。它在 $N_D$ 处为纬向，切平面极限给出 $x=3$。在长度公式中把四个端点和此接合点展开到三阶，三腿总长的三次系数为 $-5(1+\sqrt2)/4$，一次接合的总长三次系数为 $1037/36+223\sqrt2/12$。后者高出 $541/18+119\sqrt2/6$。取低于切平面最大值的纬向设置，则在 $\epsilon$ 小时给出较短的实际长度。由连续性，该临界三元组也有精确等长解。

### 匹配弧长时的有理法向配准 {#ou-body-rational-corner-registration}

`ARGUED` 接合点族有有理射影公式。取端点法向的有理提升 $A=(a_0,a)$、$D=(d_0,d)$，其中 $a,d$ 为虚部向量。选非零有理纬向向量 $e$ 使 $d\cdot e=0$。令 $B=a\cdot d$、$P=a\cdot e$、$T=e\cdot e$、$U_d=d\cdot d$、$H=B^2T+P^2U_d$。在小角等长区域取 $B,P>0$。末腿为纬向的接合点可取提升
$$
K=(d_0H,\ B^2T d+B P U_d e).
$$
事实上 $A\cdot K=H(A\cdot D)$，且 $K\cdot K=H(K\cdot D)$。因此 $(A\cdot K)(K\cdot D)=(A\cdot D)(K\cdot K)$，以及 $d_0(K\cdot K)=K_0(K\cdot D)$。归一化后，第一式给出精确法向直角与共钟等式。第二式使接合点处的末段为纬向，故逆 Gauss 后的实际接合仍正交。

同一公式也适用于实纬向向量，并与此前小角范围内的正向接合点相符。严格长度区间在扰动下继续成立，因此可先为两条外侧角和半个中央角选择有理正余弦对，使三腿构造的法向为有理单位向量。实际长度匹配随后给出 $P$ 为正的某个实纬向方向。在 $d^\perp$ 的有理基中，用分母为 $q$ 的有理分数逼近该方向的斜率。当斜率无理时，连分数子列给出 $O(q^{-2})$ 的斜率误差。$K$ 的公式关于 $e$ 为二次齐次。清除固定的端点分母即可在该子列上得到高度为 $O(q^2)$ 的整数提升。短实际弧长的光滑性给出 $O(q^{-2})$ 的长度差，而每个有理法向接合点都精确保留两种直角条件和共同法向钟。
