# 用时长分割辨识有序钟率

在边缘钟率分布固定时改变两段时长之比，由所得读数区分联合制备的特征。

<a id="jump-clock-grid-split-reconstruction"></a>

**只改一次两段时长的比例，怎样逐一读出哪种钟率接在哪种钟率之后？** `MODEL` 规定两腿速率都属于同一个已标定的等距目录 $x_i=a+i(b-a)/(m-1)$，$0\le i<m$，其中 $m\ge2$，$0<a<b\le1$，$b/a<\log3/\log2$。有序配对 $(i,j)$ 的概率 $p_{ij}$ 未知。在两步共用一个与钟率独立的零点，在给定比例下扫描整个主钟延迟 $t$。第一步用 $t/(m+1)$，第二步用 $mt/(m+1)$。因此
$$
S_{ij}=\frac{x_i+mx_j}{m+1}=a+(i+mj)\Delta,\qquad \Delta=\frac{b-a}{m^2-1}.
$$
下标 $i+mj$ 给出 $0$ 至 $m^2-1$ 的每个整数恰好一次。

`ARGUED` 在 $t_{ij}=\log2/S_{ij}$，只有这一对速率触及首个素数，所有物理延迟都小于 $\log3$。故整个均值的斜率跃高为 $J S_{ij}p_{ij}$，其中 $J=(\log2)/\sqrt2$。除以已知因子即可恢复该格概率，包括零概率。无论选择什么时长比，$m^2$ 个有效速率都落在 $[a,b]$ 内，最小间距至多为 $\Delta$。上述比例恰好达到这个界。按主钟延迟看，最近一对在最快端，它们的间隔为 $(\log2)\Delta/[b(b-\Delta)]$。

`CERT` 取 $m=4,\ a=2/3,\ b=5/6$。按 $1:4$ 分时，十六个有效速率以 $1/90$ 为步长，最近的两个跃点相距超过 $0.0112$。用半宽 $0.003$ 的[三点窗](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-prime-parity)在每个设定测全谱均值。所有物理延迟落在 $[0.5,1]$，光滑曲率绝对值小于四。若每个均值误差至多为 $10^{-6}$，则每个 $p_{ij}$ 的绝对误差至多为 $(4\cdot0.003+4\cdot10^{-6}/0.003)/(aJ)<0.041$。一次设定时长比需要扫描十六个跃点。

<a id="jump-clock-exchangeable-split-alias"></a>

**两半的钟群可以交换顺序，整条等半程谱能否认出它们如何配对？** `MODEL` 两半走钟率取 $x_i=2/3+i/18$，$0\le i\le3$。一次制备抽取有序下标对 $(i,j)$。联合分布关于两腿对称，探测器仅通过同一零点在全程积累的相位读出有效速率，零点独立于这对下标。

`ARGUED` 展开多项式 $H(z,w)=(z-1)(w-1)(z-w)^2$，将 $z^i w^j$ 的系数记为 $h_{ij}$。分别用 $\max(h_{ij},0)/6$ 和 $\max(-h_{ij},0)/6$ 制备两群钟。两组系数各有总质量一且都对称。因 $H(z,1)=H(1,w)=0$，单腿边缘分布相同。因 $H(z,z)=0$，$i+j$ 的分布也相同。故等半程的有效速率有同一分布，即使测量所有延迟的精确全谱均值，也无法区分两群。四个速率是在一个等距目录内产生这种可交换歧义所需的最小数目。任意两组记录之差的生成多项式都须被 $z-1,w-1,z-w$ 整除。其对称性使除去一次 $z-w$ 后所得的商反对称，在对角线上再次为零。因此每个变量的次数至少为三才能有非零差。

`CERT` 把前后两段时长调为 $t/3,2t/3$，有效速率变为 $s_k=2/3+k/54$，其中 $k=i+2j$。$H(z,z^2)$ 的六次系数为 $-3$，两群在 $s_6=7/9$ 的概率相差 $-1/2$。于 $t_*=9\log2/7$ 读出斜率跃变，第一群减第二群为 $-7\log2/(18\sqrt2)$，因为只有 $s_6$ 正好触及首个素数。三点窗半宽取 $0.005$，最近的其他跃点距中心超过 $0.020$，各物理延迟都在 $[0.5,1]$。每个原始均值误差至多 $10^{-5}$ 时，单群的跃高误差至多 $0.028$，实测差的绝对值仍超过 $0.13$。[三点跃高的误差界](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-prime-parity)

<a id="jump-clock-splice-joint-law"></a>

**如果两腿钟率可以取连续值，要用多少种切分方式才能确定其联合分布？** `MODEL` 在 $[0,1]^2$ 上抽取有序钟率对 $(X_1,X_2)$，在两段上使用同一独立零点。将主钟时长分别取为 $wt,(1-w)t$，保持钟群的制备固定。精确的延迟曲线为 $\mathbb E Y(tS_w)$，其中 $S_w=wX_1+(1-w)X_2$。在 $0<t<\log2$ 内任取一个开区间，由[对数系数反演](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)可得 $S_w$ 的分布。这里每个切分方式需要一个区间的精确均值。

`ARGUED` 任意无限多个不同的切分比例已足够。对 $n\ge1$，
$$
\mathbb E S_w^n=\sum_{j=0}^n\binom nj w^j(1-w)^{n-j}\,\mathbb E[X_1^jX_2^{n-j}].
$$
右边是 $w$ 的至多 $n$ 次多项式，$n+1$ 个相异比例就能确定它。这些基函数线性独立，因为除去 $(1-w)^n$ 后成为变量 $w/(1-w)$ 的幂。逐阶得到所有混合矩，紧正方形上的多项式逼近便唯一确定联合分布。

反过来，对任何事先选定的有限组比例，即使另给两条腿的精确边缘分布，也有不同的联合分布在每个设定下给出相同的整条曲线。把 $0,1$ 加入所选比例。对每个比例 $w$ 取非零小向量 $v_w$ 垂直于 $(w,1-w)$，以 $(1/2,1/2)$ 为中心平移各有符号测度 $\delta_{v_w/2}-\delta_{-v_w/2}$ 的卷积。把向量选得足够短，所有支点便在正方形内部。在每个指定投影方向，至少有一个因子投影为零，故卷积也投影为零。卷积本身非零，可在傅里叶侧选一个不垂直于任何 $v_w$ 的足够小的频率，使所有正弦因子都非零。把卷积的正负部分分别归一化，即得所需的两个钟群。[有限等距目录的单比例读出](#jump-clock-grid-split-reconstruction)

<a id="jump-clock-split-selection-control"></a>

**调节两段的时长比时，怎能知道仪器仍在抽取原来的配对？** `MODEL` 在[多比例恢复联合分布](#jump-clock-splice-joint-law)的结论中，两腿的联合制备固定。可以构造随比例 $w$ 平滑改变的可交换钟群，使每个设定下的单腿边缘和有效速率 $S_w=wX_1+(1-w)X_2$ 都与两个独立均匀钟完全相同。

`ARGUED` 在开单位正方形内取非零、交换坐标对称的光滑紧支函数 $h$，记 $D_w=(1-w)\partial_x-w\partial_y$，置
$$
k_w=\partial_x\partial_y D_wD_{1-w}h,\qquad p_w(x,y)=1+\epsilon k_w(x,y).
$$
所有 $k_w$ 一致有界，取固定的充分小 $\epsilon>0$ 可使 $p_w$ 成为非负密度。$\partial_x\partial_y$ 保证两个边缘都不变，换序会同时反转两个方向导数的符号，故密度对称。对任意光滑函数 $g$，$D_wg(wx+(1-w)y)=0$。分部积分可得 $\int g(S_w)k_w=0$，所以单一设定的整条延迟谱始终与独立制备相符。另一方面，
$$
D_wD_{1-w}=-\partial_x\partial_y+w(1-w)(\partial_x+\partial_y)^2 .
$$
系数 $w(1-w)$ 变化的那一项确实不为零，因为任一非零方向导数在光滑紧支函数上都是单射：沿整个方向导数为零的函数在每条平行线上为常数，紧支迫使它处处为零。

一个可实施的对照需要在同一对可复用的钟上分别取得 $S_w,S_v$，并保证读数不会重抽或改变这对钟。在 $w\ne v$ 时，
$$
X_1=\frac{(1-v)S_w-(1-w)S_v}{w-v},\qquad
X_2=\frac{wS_v-vS_w}{w-v}.
$$
若两读数各有绝对误差至多 $\eta$，两项反演的绝对误差均不超过 $\eta\max(2-w-v,w+v)/|w-v|$。取 $w=1/3,v=2/3$，放大因子为三。这一对照使用同对钟的两条记录。

## 完整与截断的延时记录能确定什么 {#duration-delay-curves-and-uniqueness}

<a id="duration-observation-all-delay-clock-law"></a>

**若不事先列出可能的钟率，一条完整的延迟曲线能读出什么？** `MODEL` 每次制备独立抽取一个在 $[0,1]$ 上的钟率 $X$，在该次实验中保持恒定，并与抽取的零点独立。以[中心泊松谱](ch03-s04-s09-s01-prime-jump-calibration.md#jump-observer-clock-mixture)为标尺，记 $Y(t)=\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$，正纵标按重数计。冻结的临界线输入给出这项谱读数的零点解释。实验给出各个延迟的精确均值 $G(t)=\mathbb E Y(Xt)$。例如半数停钟、半数按 $1/4$ 走时，直接得到 $G(t)=[Y(0)+Y(t/4)]/2$。

`ARGUED` 对 $0<a<1$ 定义 $I_a(H)=\int_0^\infty [Y(0)-H(t)]t^{-1-a}\,dt$。核 $K_a=\int_0^\infty(1-\cos u)u^{-1-a}\,du$ 为正且有限，因分子在零点附近至多为 $u^2/2$，在远处至多为二。对每个非负被积项换元，再用 Tonelli 定理求和与取期望，可得
$$
I_a(Y)=K_a\sum_{\gamma>0}\frac{2\gamma^a}{1+\gamma^2},\qquad
\frac{I_a(G)}{I_a(Y)}=\mathbb E X^a .
$$
经典零点计数界 $N(T)=O(T\log T)$ 保证第一式收敛：在 $2^k\le\gamma<2^{k+1}$ 内，该和为 $O((1+k)2^{-k(1-a)})$。停钟样本对分子贡献为零。上例取 $a=1/2$ 时，积分比值为 $1/4$。[由特征函数求分数阶绝对矩](https://arxiv.org/abs/1809.07460)

令 $M(z)=\int_{(0,1]}x^z\,d\mu(x)$，其中 $\mu$ 是钟率的概率分布。它在 $\operatorname{Re}z>0$ 上全纯，因为每个闭的正实部下界 $b>0$ 上，$x^b|\log x|^k$ 对任意固定 $k$ 均有界。两个给出同一条完整延迟曲线的分布，其 $M$ 在 $0<a<1$ 上相等，故在整个半平面相等。特别地，所有正整数阶矩吻合，同为概率测度又给出相同零阶矩。以多项式一致逼近 $[0,1]$ 上的连续函数，即得两分布相同。停钟占比也可直接写为 $1-\lim_{a\downarrow0}M(a)$。这一唯一性结论采用全部延迟的精确均值。

<a id="duration-observation-finite-window-stopped-fraction"></a>

**只观察到主钟时刻 $T$，怎样估计真正停止的钟占多少？** `MODEL` 沿用[完整延迟曲线](#duration-observation-all-delay-clock-law)的独立抽样。以 $p_0=\Pr(X=0)$ 记停钟占比。将正谱权重 $2/(1+\gamma^2)$ 除以 $Y(0)$ 归一化，把 $\gamma$ 看成从该谱抽出的随机纵标，$F(t)=G(t)/Y(0)=\mathbb E\cos(\gamma Xt)$。用三角时间窗平均，并令 $\operatorname{sinc}(u)=\sin(u)/u$ 在零点取一。对余弦积分得到
$$
A_T=\frac2T\int_0^T(1-t/T)F(t)\,dt
=\mathbb E\operatorname{sinc}^2(\gamma XT/2).
$$
`ARGUED` 停钟的每条记录贡献一，运行钟的贡献非负且在 $T\to\infty$ 时趋于零。有界收敛给出 $A_T\ge p_0$ 及 $A_T\to p_0$。若每只运行钟的速率都有共同下界 $\eta>0$，记最小正纵标为 $\gamma_1$，则有可用的有限窗界
$$
0\le A_T-p_0\le(1-p_0)\min\left(1,\frac{4}{\gamma_1^2\eta^2T^2}\right).
$$
若全窗口的归一均值误差至多为 $\epsilon$，因三角权重非负且积分为一，所算 $A_T$ 的读出误差至多也是 $\epsilon$。

若允许任意缓慢的钟，同一有限窗口内会出现实质性的歧义。比较全部停钟与全部按小速率 $x>0$ 运行的两种制备，它们的停钟占比分别为一和零。对任意谱截止 $H>0$，两条归一均值曲线的最大距离满足
$$
\sup_{0\le t\le T}|1-\mathbb E\cos(\gamma xt)|
\le \tfrac12 (xTH)^2+2\Pr(\gamma>H).
$$
先取 $H$ 控制谱尾，再减小 $x$，便能使整个观测区间的差小于任何给定正误差。于是对固定 $T$ 和任意正误差容限，存在一条带误差的曲线与上述两类制备都相容，停钟占比的最坏绝对估计误差至少为 $1/2$。

<a id="duration-observation-clock-law-local-logarithm"></a>

**在第一个素数幂跳跃之前，精确的短延迟曲线已经包含多少钟率信息？** `MODEL` 仍取[独立抽取的钟率](#duration-observation-all-delay-clock-law) $X\in[0,1]$。在 $0<s<\log2$，[配对零点显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)给出
$$
Y''(s)-Y(s)=-2\cosh(s/2)+\frac{e^{-s/2}}{1-e^{-2s}}.
$$
右边在零点的奇项为 $1/(2s)$，减去它便在零点解析。对 $\sinh(s)\log s$ 作同样的二阶运算，得到 $2\cosh(s)/s-\sinh(s)/s^2=1/s+O(s)$，余项也解析。减去一半这个对数解后，所得线性常微分方程右端在零点解析，解是解析特解与齐次解的和。因此在零点右邻域
$$
Y(s)=H(s)+\tfrac12\sinh(s)\log s,\qquad H(0)=Y(0),
$$
其中 $H$ 在零点解析。

`ARGUED` 将 $s=Xt$ 代入再取期望，得到 $G(t)=A(t)+\tfrac12\log t\,\mathbb E\sinh(Xt)$。函数 $A$ 在零点解析，因为 $H(Xt)$ 的幂级数在小圆盘上一致收敛，$\sinh(Xt)\log X$ 的级数可由有界的 $X|\log X|$ 控制。对 $X=0$ 取连续极限。于是 $t^{2k+1}\log t$ 的系数恰为
$$
\frac{\mathbb E X^{2k+1}}{2(2k+1)!},\qquad k=0,1,2,\ldots .
$$
例如 $t\log t$ 的系数是平均钟率的一半。两个解析函数在零点的展开中，若一个非零解析系数函数从第 $n$ 阶开始，乘以 $\log t$ 后第 $n$ 阶导数无界。因此解析部分和对数部分的分解唯一。在整个 $0<t<\log2$ 内，$H(s)=Y(s)-\sinh(s)\log(s)/2$ 由同一常微分方程实解析延拓；在任意内部紧区间，$0\le X\le1$ 使均值也实解析。该区间内任一非空开子区间上的精确读数均确定零点邻域的对数系数。

这些奇数阶矩足以决定钟率分布。把测度 $x\,d\mu(x)$ 经 $x\mapsto x^2$ 推到 $[0,1]$，所得测度的第 $k$ 阶矩就是 $\mathbb E X^{2k+1}$。紧区间上的多项式逼近给出该测度的唯一性。由它可恢复任意远离零的区间上的 $\mu$，再由概率归一化确定零点的质量。这个推论使用一整个开区间上无限精度的均值。[有限窗与读数误差](#duration-observation-finite-window-stopped-fraction)

## 从有限延时读出钟率矩 {#duration-clock-rate-moments}

<a id="duration-observation-mean-clock-three-samples"></a>

**只用三个有误差的延迟读数，平均钟率可以测到多准？** `MODEL` 沿用[对数项给出平均钟率](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)的标尺，以未经归一化的 $G(0),G(t),G(2t)$ 为输入，取 $0<t\le1/4$。只需这三个延迟，便可以使用估计量
$$
D_t=\frac{G(2t)-2G(t)+G(0)}{t\log2}.
$$
`ARGUED` 在 $0<s\le1/2$，显式公式给出 $Y''(s)=1/(2s)+E(s)$，其中 $|E(s)|\le3$。具体地，$|Y(s)|<0.047$，$2\cosh(s/2)\le2\cosh(1/4)$。余下两项之差满足
$$
\left|\frac{e^{s/2}}{2\sinh s}-\frac1{2s}\right|
\le\frac{e^{1/4}}4+\frac{s\cosh(1/2)}{12},
$$
可由 $e^{s/2}-1\le se^{1/4}/2$ 和 $\sinh s-s\le s^3\cosh(1/2)/6$ 得到。对速率 $x>0$ 的曲线 $Y(xs)$，曲率的奇项是 $x/(2s)$，余项绝对值至多为 $3x^2$。函数 $(x/2)s\log s$ 连续延拓至零，其三点差恰为 $xt\log2$。减去此项后，余下函数的三点差是其曲率对底宽 $2t$、面积 $t^2$ 的三角权积分。速率为零时三点差为零。因此
$$
|D_t-\mathbb E X|\le \frac{3t\,\mathbb E X^2}{\log2}.
$$
若三个读数的绝对误差均至多为 $\epsilon$，总误差至多为 $(3t+4\epsilon/t)/\log2$。取 $\epsilon=10^{-6}$ 和 $t=2\sqrt{\epsilon/3}$，该界小于 $0.0100$。最慢的运行钟可以任意接近零。

<a id="duration-observation-clock-shared-orthogonal-signs"></a>

**观察者是在一条路径上重复读数，还是每次重新选择路径？** `MODEL` 在[平直时空折返协议](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget)中，固定实验室总时长 $T$ 和中途时刻 $T/2$。每次选定路径参数 $\nu$ 后，将该路径的中途位移大小设为 $d=\nu cT/(1+\nu^2)$，使每半程作匀速直线运动，以 $X=\tau/T=(1-\nu^2)/(1+\nu^2)$ 记该路线的固有时比例。再校准[两次理想投影测量](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-retained-clock-angle)的读出轴，使轴夹角的余弦满足 $n\cdot m=X$，保留两个符号的乘积 $U=st$。同一路径可以供多份独立制备的量子比特共用，测量之间取恒等演化。这一装置规定了钟与读出轴之间的关系。

`ARGUED` 每份制备上 $\mathbb E[U\mid X]=X$。同一条记录中若两份制备共享路径，并且在给定路径后独立，则 $\mathbb E[U_1U_2]=\mathbb E X^2$；若各自独立重抽路径，则该期望为 $(\mathbb EX)^2$。差值恰为路径钟率的方差。在等权选择 $\nu=1/2$ 与 $\nu=1/3$ 的例子中，两种钟率为 $3/5,4/5$。两种协议的单份乘积均值均为 $7/10$，双份乘积均值分别为 $1/2$ 和 $49/100$。只记录 $U_1,U_2$ 是否相等也可以检验，两种相等概率相差 $1/200$。

对 $k$ 份共享路径的条件独立制备，同理得到 $\mathbb E\prod_{i=1}^kU_i=\mathbb E X^k$。若另用同一钟率分布独立抽取零点，则奇数 $k$ 的结果可以与[素数跳跃前的对数项](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)交叉核对。上例的三份乘积均值为 $91/250$，故零点曲线中 $t^3\log t$ 的系数应为 $91/3000$。

<a id="duration-observation-six-delay-third-clock-moment"></a>

**只读六个延迟，能把钟率三阶矩与平均钟率分开吗？** `MODEL` 取 $t,2t,4t,8t,16t,32t$ 六个延迟，均在首个素数幂跳跃之前。定义倍增算子 $(Ef)(t)=f(2t)$，以 $P(E)=(E-1)(E-2)^2(E-4)(E-8)$ 对[短延迟曲线](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)作线性组合。因为 $E(t^k)=2^kt^k$，次数不超过三的多项式都被消去。对 $t\log t$，第一次施加 $E-2$ 留下 $2t\log2$，第二次又将其消去。

`ARGUED` 对 $t^3\log t$ 先施加 $E-8$，留下 $8t^3\log2$。其余因子在 $t^3$ 上再乘以 $(8-1)(8-2)^2(8-4)=1008$。原曲线这一项的系数为 $\mathbb E X^3/12$，故
$$
\frac{P(E)G(t)}{672(\log2)t^3}=\mathbb E X^3+O(t),\qquad t\downarrow0.
$$
解析部分从四阶起的余量是 $O(t^4)$，下一项对数余量为 $O(t^5(1+|\log t|))$。这些界可对所有 $[0,1]$ 上的钟率分布统一选取：在固定小圆盘内 $H(Xt)$ 的级数一致有界，$X^k|\log X|\le1/(ke)$ 对 $k\ge1$ 成立，这里的 $e$ 为自然对数的底。

将 $P$ 展开，其系数绝对值之和为 $(1+1)(1+2)^2(1+4)(1+8)=810$。若每个原始均值的误差至多为 $\epsilon$，三阶矩估计的额外误差至多为 $810\epsilon/[672(\log2)t^3]$。在足够小的误差下取 $t=\epsilon^{1/4}$，可得总误差 $O(\epsilon^{1/4})$。这个幂次是这项六点估计的保证。
