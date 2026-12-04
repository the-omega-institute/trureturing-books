# 固定快门的分离损失与对极热桥的观测

沿用[共轴的八分球面路径实验](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance)。直达路从 $e_1$ 到 $e_3$，折行路经 $e_2$。令 $\Delta(t)$ 为按相同行程比例注册的直达位置减去折行位置。前半段以 $u=\tan(\pi t/4)$ 参数化，得到 $\Delta(t)=(6u^2-2u^4,-4u+4u^3,2u+2u^3)/(1+u^2)^2$。后半段交换反射时刻的首末坐标。最坏共轴分离为 $\Gamma=\min_{\|n\|_2=1}\max_{t\in[0,1]}|n\cdot\Delta(t)|$，其值在 $[0.11858258,0.11858260]$。 [全程分离证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294574919)

**固定三个快门的分离损失。** 在共轴模型里，以 $\Gamma(S)$ 表示仅在预先固定的时刻集 $S$ 取读数时的最坏轴分离量。对称时刻 $\{t,1/2,1-t\}$ 中的最优分离量在 $[0.11367010,0.11367020]$。上界取立方体中外侧读数异号、中间读数为正的顶点，将它代入快门矩阵求逆。沿用半角参数 $u$，清分母并约去公共端点因子后，用 $\mathbb Q(\sqrt2)$ 上的 Bernstein 细分验证整个参数区间的多项式不等式。取 $u=169271987133/10^{12}$，逐类比较立方体顶点给出下界。

任意固定三个时刻都满足 $\Gamma(S)<0.118459$。在 $j/500$ 网格上将 $\Delta$ 的分量舍入到分母 $20000$，对全部 $20{,}833{,}250$ 个不同格点三元组做精确的整数顶点比较，得到舍入后各组的分离量至多为 $0.1137$。重复时刻及舍入后奇异的组合在舍入网格上分离为零。由 $\Delta$ 的 $3\pi/2$ Lipschitz 界和分量近似误差，吸附到网格并舍入使 $\Gamma(S)$ 变化至多 $3\pi/2000+\sqrt3(1/40000+10^{-16})$。最优固定三快门的锐误差半径因此也严格小于全程读数的锐半径。 [对称三快门与任意三快门的证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294911731)

**任意有限个固定快门都有严格损失。** 在全程最坏轴上，至多两个快门时刻达到 $\Gamma$。有限极体证书将所有全程最坏轴限制在由整体变号与反射联系的四个小盒内。在代表性盒中，两段各自的四次导数分子恰有一个零点，且中间折点的绝对读数较小。若有限时刻集包含达到 $\Gamma$ 的时刻，按读数符号给这些位置差行取正，使它们与轴 $n$ 的内积为 $\Gamma$。二维切平面中总有一个单位方向，与至多两条取正的行内积均非正。沿该方向稍微转动轴，这些读数严格下降，其余有限个读数由连续性保持低于 $\Gamma$。故任意有限 $S$ 都有 $\Gamma(S)<\Gamma$。给定快门数的全部时刻组构成紧集，最佳设计也有严格损失。 [有理证书与切平面证明](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295093901)

## 共同续接后的三票读数 {#ou-three-signs-common-continuation}

**共同续接后的三票读数（`MODEL`）。** 在单位霍普夫球上，两路都从 $e_3$ 沿子午线走到 $(3/5,0,4/5)$，折路再沿纬线直角转向，走到 $(0,3/5,4/5)$。依次施加《量子几何》§38.18.3 的原生门 $30030,6$，合成作用为 $q\mapsto iq$。两终点的轴向坐标都变为 $-4/5$，在共同探测轴 $(e_1+e_2)/\sqrt2$ 上读得 $\pm 3/(5\sqrt2)$。若用 $\mathbb R e_1$ 作标定记忆窗，两路的平方投影份额依次为 $9/25$ 与 $0$。

先用两点分布模拟第一路的单票条件均值 $X$。它以 $81/100$ 和 $19/100$ 的概率取 $-1/8$ 和 $1/2$，第二路把均值反号。每组三票以概率 $\lambda$ 共用一次抽样，其余各自独立抽取。给定抽样值，各票独立。记 $\mu=\mathbb E X$，并记 $\nu=(1-\lambda)\mu^3+\lambda\mathbb E X^3$ 为第一路三票乘积的均值。第一路全正票与全负票的概率差为 $(3\mu+\nu)/4$，第二路将两项概率交换。

取 $\lambda=76801/90801$，两路各自的全正票、全负票概率均为 $87049/604160$。另一种报告只在分票时记多数票的符号，将两种全票都记为零。由零报告可等概率还原两种全票，由非零报告可等概率还原少数票的三个位置。这一还原规则对两路相同，故分票报告保留完整三票分布的总变差 $3/160$。

改用经典 RH 下的实际零点 $\rho=1/2+i\gamma$，在 $|\gamma|\le T$ 内按重数给两侧纵标赋归一化权重，权重正比于 $e^{-s^2\gamma^2/T}$。用同一相位参照，取 $X=\frac{3}{5\sqrt2}\sum_{j=1}^6 w_j\cos(j\gamma\log 2)$，其中 $w=(1200849,18670,-279858,129,79009,-18799)/1000003$。在 $\sqrt{\log 2}/4\le s\le\sqrt{\log 2}$ 内，随 $T$ 增大，高斯窗的素数幂项使 $\mu$ 为负且按 $1/\log T$ 趋零，$\mathbb E X^3$ 则趋于正的傅里叶常数项。按实际 $s$ 标定共用概率，仍可使 $3\mu+\nu=0$。这一概率一致渐近于 $\kappa/\log T$，其中 $\kappa\approx2812.619548$，此时分票报告仍可还原三票分布。[高斯显式公式](ch03-s04-s04-prime-frequency-clock-filters.md) · [热谱标定的推导与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298025312)

<a id="ou-shared-clock-six-records"></a>

**隐去共用钟后的六记录算例（`MODEL / ARGUED / CERT`）。** 由 [@thm-ou-ch03-imported-rh]，从零点指数中移去实部 $1/2$ 后得到相位 $e^{i\gamma t}$。取头两枚正纵坐标 $\alpha\in[14.134724,14.134726]$、$\beta\in[21.022039,21.022041]$（[纵坐标区间证书](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)），按 $\alpha,-\alpha,\beta,-\beta$ 编号 $0,1,2,3$。在[八分球面的两条路线](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes)上，从同一切向量 $e_2$ 开始，沿固定轴 $(e_1+e_2)/\sqrt2$ 读取终点切向量的投影符号 $\sigma$，直达为正，折行为负。取 $W$ 的四行为 $(2,1),(2,-1),(1,-2i),(1,2i)$，令 $P_+=WW^*/10$，令 $P_-$ 为其逐项共轭。每份记录独立掷一枚公平隐比特，在两个带标记槽中都制备 $P_\sigma/2$ 或都制备 $(I-P_\sigma)/2$，给定比特后两槽取张量积。同组共用原点 $|t|\le0.1$ 和任意尺度偏差 $h$，两槽的对数时间分别为 $t+h$ 和 $t+h/2$。每份记录只在两槽合计的 $\pm\beta$ 模态数相同的分块内保留相干性。汇总时隐去 $t,h$，允许两路分别拟合其联合分布。

在五份以内，可取一个有限尺度分布消去非零尺度频差，路线差异便只可能留在原点频率 $\pm2\alpha,\pm2\beta$ 上。在 $0$ 与 $\pm\pi/(\alpha+\beta)$ 上取三点原点分布，可同时消去这些频率。合用这两个分布，两路的完整汇总矩阵相同。到六份时，基词 `00|03|10|10|13|13` 与 `11|31|01|01|02|31` 间的矩阵元恰好抵消尺度偏差。其虚部可用固定二值测量读取，通过率为 $1/2+\sigma m\mathbb E\cos(2(2\alpha-\beta)t)$，其中 $m=6561/64000000000000$。两路分别拟合时，通过率仍分居 $1/2$ 两侧。就这项测量而言，概率报告的锐绝对误差半径为 $m\cos(2(2\alpha-\beta)/10)$，介于 $1.24060\times10^{-11}$ 与 $1.24063\times10^{-11}$。 [隐钟分布、矩阵元推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7314187214)

<a id="ou-two-detuned-registers"></a>

**失谐双寄存器的短时钟窗（`MODEL / ARGUED / CERT`）。** 在圆球上把切向量 $e_2$ 从 $e_1$ 平行输运到 $e_3$，直达和经 $e_2$ 折行分别得到 $e_2$ 和 $-e_1$。固定轴 $(e_1+e_2)/\sqrt2$ 把它们标记为 $\sigma=+1,-1$。以经典 RH 为输入，取前一算例的两枚正纵坐标和同一组区间界。两路均使用四模生成元 $H=\operatorname{diag}(\alpha,-\alpha,\beta+\varepsilon/2,-\beta+\varepsilon/2)$，其中实验室偏移取 $\varepsilon=1/100$。记录从到达后开始，预留的等待时间须容纳全部允许的平移。[@thm-ou-ch03-imported-rh] · [八分球面路线](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes)

令 $V$ 的四行为 $(2,1),(2,-1),(1,-2i),(1,2i)$，各除以 $\sqrt{10}$。约定正号制备的窗为投影 $P_+=VV^*$，负号用 $P_-=\overline{P_+}$。每条记录独立掷一次公平硬币，两寄存器共用结果，各自在所选窗或补窗内取归一化投影态。两寄存器在给定硬币和共同时钟平移 $S$ 后独立。补偿已知标称滞后后，演化时刻为 $\theta+S-\delta/2$ 与 $\theta+S+\delta/2$。$S$ 独立于路线和硬币，读数对 $S$ 取平均。

总生成元 $H\otimes I+I\otimes H$ 的矩阵元若跨频差 $\omega$，平均便乘以 $\mathbb E e^{i\omega S}$。本例有 $26$ 条需要消去的正频差，另留一条 $\varepsilon$ 拍频。逐条卷积等概率的 $\pm\pi/(2\omega)$ 平移，支撑半宽约为 $1.58122$。也可在 $27$ 对位于 $[-0.965,0.965]$ 的相反时刻分配正权，按实测频差解出零余弦矩，同时保留拍频倍率 $K=\mathbb E\cos(\varepsilon S)>0.999992$。反过来，这 $26$ 个余弦有一个在 $[-0.960,0.960]$ 上严格为正的线性组合，所以该区间内的概率律无法让它们同时取零均值。

记 $a_1,a_2$ 为两种相反次序的 $\alpha,-\alpha$ 模对，$b_1,b_2$ 为同次序的两种 $\beta$ 模对，后者用失谐前的标签。用固定二值效应 $(I+M)/2$ 读取两对相干项的虚部，其中 $M=i\sum_{j=1}^2(|a_j\rangle\langle b_j|-|b_j\rangle\langle a_j|)$。通过概率为

$$
\frac12+\frac{\sigma K}{25}\cos(\varepsilon\theta)\cos((\beta-\alpha)\delta).
$$

两路可各自拟合钟心与滞后误差，范围为 $|\varepsilon\theta|\le\pi/3$、$|\delta|\le1/40000$。在具备两寄存器的相干联合读取和已配准相位的条件下，两路的总体通过概率即使各有 $0.0199998397$ 的绝对误差，报告区间也仍分离。[矩条件、支撑下界与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7310164201)

<a id="ou-five-probe-clock-origin"></a>

**隐去时钟原点的五探针算例（`MODEL / ARGUED`）。** 取腰球面上同端点、等长、同速的一转与二转路线。取共同初始指针 $p_0=(3j+4e_3)/5$，其中 $j$ 是有理算例中的腰面单位切向，$e_3$ 是腰面在弧体内的平行单位法向。报告保留轴向与横向的平方份额 $16/25$、$9/25$。假设由有向横向指针标定谱偏移，报告中隐去指针本身。两路的偏移分别落在 $[0.00949,0.09059]$ 和 $[0.20929,0.29079]$。用前两对临界线零点，将纵坐标除以 $\gamma_1$，得到极点 $(-g,-1,1,g)$，其中 $g=\gamma_2/\gamma_1$。每一路的各极点权重固定、非负且总和为正，探针均避开极点。[腰球面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [纵坐标证书](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)

取共同模板 $t=(-0.95,-0.55,0,0.45,0.69)$。每一路可将五个设置一起平移一个未记录的量 $d$，满足 $|d|\le\varepsilon$。偏移为 $u$ 时，迹归一化前的元素为 $K_{ij}=\sum_r m_r/[(t_i+u+d-r)(t_j+u+d-r)]$。在 $\varepsilon=0.05935$ 时取两路偏移 $0.09059,0.20929$，原点平移分别取 $+0.05935,-0.05935$，共同权重取 $(1,2,3,4)$。两路的 $u+d$ 都是 $0.14994$，故全部 $25$ 项逐一相同。对这组固定模板，每一路的五个设置只作整体平移时，更小的半径排除精确重合，即使两路各自选权、报告仅保留行列同时置换下的矩阵等价类。[锐界证明与精确复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331481370)

## 热权下的三标签计数 {#ou-heat-weighted-three-label-counts}

**零点热权下的三标签计数（`MODEL / ARGUED`）。** 现在让仪器把每组符号压成一个计数标签。在单位霍普夫球上沿子午线从 $e_3$ 到 $(3/5,0,4/5)$，折行再直角转上纬线，到 $(0,3/5,4/5)$。在固定标架下，两端点在 $e_3$ 和 $n=(e_1+e_2)/\sqrt2$ 上的投影相同。对两路施加同一原生门序列 `(+++,+++)`、`(++-,---)`。它在读数 $qk\bar q$ 上的作用为 $\operatorname{diag}(1,-1,-1)$，故轴向读数同为 $-4/5$，直行与折行的 $n$ 向读数分别为 $a$ 和 $-a$，其中 $a=3/(5\sqrt2)$。

由 [@thm-ou-ch03-imported-rh] 写 $\rho=1/2+i\gamma$。在 $|\gamma|\le T$ 内以 $\exp(-s^2\gamma^2/T)$ 为权抽样，计入两侧及重数，取 $\sqrt{\log2}/4\le s\le\sqrt{\log2}$。每组抽取三个同边际的高度，允许任意耦合。给定高度后独立读三个符号，其均值为 $\pm aW(\gamma\log2)$，其中 $W(\theta)=\sum_{j=1}^6 w_j\cos(j\theta)$，$w=(1200849,18670,-279858,129,79009,-18799)/1000003$。每路可以分别拟合口径与耦合，并在各独立组中固定。两路共用编码器，正号数为 $0,1,3$ 时照实报告，为 $2$ 时用独立随机数以概率 $1/2+0.423881b/\log T$ 报 $3$，否则报 $1$，其中 $b=2a(\log2)\sum_{j=1}^6w_j2^{-j/2}$。这个偏置使每组最坏判错指数乘以 $(\log T)^2$ 后的下极限大于 $0.1809210$。 [判错指数推导与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301072086)

三阶混合矩的作用可在两点制备中手算。以概率 $(1-4\delta)/3$ 取增益 $1/2$，其余取 $-1/4$，故单个增益的均值为 $-\delta$。在 $\delta=0$ 的极限，设 $d$ 是三个两两乘积的期望的平均，$c$ 是三个增益乘积的期望。对任意耦合做坐标置换平均，两个矩都不变。再按取到 $1/2$ 的个数枚举，$(d,c)$ 的三个顶点为 $(-1/16,1/32)$、$(1/32,-5/128)$ 和 $(1/8,1/32)$。令 $c=0$，最大 $d$ 为 $1/12$，由增益 $1/2$ 的计数律 $(16,0,6,5)/27$ 达到。此时两路都给出原始正号数分布 $(5,11,11,5)/32$。计数为 $2$ 时以概率 $1/2+(45/52)\delta$ 报 $3$，得到锐利的渐近判错指数 $(12/13)\delta^2$。此处最难区分的一对极限报告的分数方差为 $39/32$，而公平编码下两路可共有的最大分数方差为 $321/256$。 [两点耦合与三标签上界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301072086)

## 非均匀照明下的最低增益快门 {#ou-weighted-critical-shutter}

快门匀速转动，入射光子的相位仍可有非均匀密度 $w(t)$，其中 $w\ge0$ 且在周长为 $1$ 的相位圆上积分为 $1$。由 [@thm-ou-circle-shutter-output-laws]，若读数遍历 $[0,1]$ 且最短弧距离下的 Lipschitz 增益为 $2$，快门必为 $g_a(t)=2d(t,a)$，零位 $a$ 可以调整。

`ARGUED` 当 $0<x<1$ 时，读数 $x$ 的两支原像为 $a\pm x/2$（模 $1$），每支的弧长元均为 $dx/2$。因此输出密度几乎处处为

$$
f_a(x)=\tfrac12\bigl[w(a+x/2)+w(a-x/2)\bigr].
$$

输出均匀当且仅当 $w(a+s)+w(a-s)=2$ 对几乎处处的 $s\in(0,1/2)$ 成立。关于零位 $a$ 的奇部在两支之间抵消。因此，对单个非零余弦谐波，可以把零位选到该谐波的一个零点，让输出恢复均匀。

取双谐波照明 $w(t)=1+\varepsilon(\cos(2\pi t)+\cos(4\pi t))$，其中 $0<|\varepsilon|\le1/2$，保证 $w\ge0$。折叠后，$\cos(\pi x)$ 与 $\cos(2\pi x)$ 的系数分别为 $\varepsilon\cos(2\pi a)$ 与 $\varepsilon\cos(4\pi a)$。两模态在读数区间上正交，平方范数均为 $1/2$。置 $u=\cos^2(2\pi a)$，由倍角公式得

$$
\int_0^1(f_a(x)-1)^2\,dx
=\frac{\varepsilon^2}{2}\bigl[u+(2u-1)^2\bigr]
=\varepsilon^2\bigl[2(u-3/8)^2+7/32\bigr].
$$

调零可遍历 $u\in[0,1]$，于是 $u=3/8$ 恰好取到最小平方 $L^2$ 误差 $7\varepsilon^2/32$。例如 $\varepsilon=1/4$ 时，最佳安装仍留下 $7/512$ 的平方误差。[折叠密度与调零计算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7387914655)

## 末段平面的匿名快门计数 {#ou-anonymous-plane-shutter-counts}

`MODEL` 在虚四元数单位球上，取 $n=(0,0,1)$、$u=(3/5,0,4/5)$、$v=(12/25,3/5,16/25)$。直达路 $D$ 从 $n$ 到 $v$，折行路 $H$ 经 $u$，且 $n\cdot v=(n\cdot u)(u\cdot v)=16/25$，所以两腿在 $u$ 正交。末段平面 $W$ 分别为 $\operatorname{span}(n,v)$ 与 $\operatorname{span}(u,v)$。仪器在两处有标签的方位 $n,u$ 读取该平面。各处实际单位方位 $q$ 离标称方位的弦距至多 $1/20$。两只测量快门的标称系数均为 $1+199\|P_{W^\perp}q\|^2$，两只参照快门均为 $17/2$。每只快门有独立可调的增益 $[1/2,2]$，同一方位的四只快门共用曝光 $E\in[16,64]$，曝光与行程用时分别控制。两路可分别拟合这些设定，每路每处的设定在重复试验中固定。

把曝光、增益和标称系数相乘，得到四个有效移量 $s_i$。每组只抽一次隐藏的 $X=\gamma^2$。沿用 [@thm-ou-ch03-imported-rh] 的临界线输入，两路共用同一谱律，按 $1/\gamma^2$ 归一化赋权并计入正纵标的解析重数。给定 $X$，四只快门独立以 $s_i/(X+s_i)$ 的概率报零。仪器只保留终点和两处各自的总体计数律。这项观测的误差来自安装方位、增益与曝光。[同端点路线的其他输运读数](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance)

`ARGUED` 对任何固定且两路共用的正 $X$ 概率律，匿名计数恰好确定移量的无序组。令 $P(z)=\prod_{i=1}^4(z+s_i)=\sum_{j=0}^4 a_jz^j$。将五个计数格倒序，可得到非零次数的条件概率 $p_j(X)=a_jX^j/P(X)$。以 $\log a_j$ 为变量，总体概率向量的雅可比矩阵是 $\mathbb E[\operatorname{diag}(p)-pp^{\mathsf T}]$。其二次型是条件方差的均值，对非常量方向严格为正，因为五格的条件概率始终为正。沿两组对数系数之间的线段积分，若总体概率相等，对数系数便只能差同一常数。首一条件 $a_4=1$ 固定这个常数，再由 $P$ 的根恢复移量及其重数。

两处标称方位在平面法线上的投影长度，对 $D$ 为 $(0,3/\sqrt{41})$，对 $H$ 为 $(3/5,0)$。漂移角的余弦下界为 $799/800$。原先在平面内时，朝法线偏转并取最大增益可取得测量系数的上界 $B=2(1+199\cdot1599/640000)$，这里的系数已经计入增益。对两个非零投影长度 $h$，向平面偏转并取最小增益可取得下界

$$
A(h)=\frac{1+199\bigl(799h-\sqrt{1599(1-h^2)}\bigr)^2/800^2}{2}.
$$

记 $A_n=A(3/5)$、$A_u=A(3/\sqrt{41})$，参照系数区间为 $[c,d]=[17/4,17]$。因为 $B<c<d<\min(A_n,A_u)$，在平面内的一路，最小移量来自测量快门，最大移量来自参照快门。偏离平面的一路恰好相反。若两组移量能够匹配，平面内一路的曝光除以另一路的曝光必须至少为 $\max(c/B,A(h)/d)$。这在 $n$ 为 $R_n=A_n/d$，在 $u$ 为 $R_u=c/B$。若每条路线内两处曝光的较大值除以较小值至多为 $K$，两处所需比值的乘积至多为 $K^2$，因此共同记录要求 $K\ge K_*=\sqrt{R_nR_u}$。

在 $K=K_*$ 的取等构造中，令 $f=16\sqrt{R_n/R_u}$，给 $D,H$ 分别配置曝光 $(16R_n,f)$ 和 $(16,R_uf)$。在 $n$，两路的测量与参照系数对分别取 $(B,d)$ 和 $(A_n,R_nB)$。在 $u$，则取 $(A_u,c)$ 和 $(B,A_u/R_u)$。各系数都用在两只同类快门上，曝光与参照系数均在允许范围内。相乘后，每处只是交换测量与参照移量，故逐个 $X$ 同律。`NUM` 有理区间给出 $1.6248188399<K_*<1.6248188400$。在 $K\le8/5$ 的全谱模型中，两处计数律的总变差距离较大者超过 $1/66785000000$。取 $t=197/200$。因 $(8/5)/K_*<t$，至少一处的曝光比至多为该处所需比值的 $t$ 倍。取这处失配的极端移量 $r$，一侧移量多项式有根 $-r$。另一侧有两项相对 $r$ 至少差四倍，其余两项至少差 $1/t$ 倍，方向一致。在 $-r$ 求值再除以在 $r$ 的值，所得绝对值至少为 $\delta=[3(1-t)/(5(1+t))]^2$。逐项比较系数，最大对数系数差至少为 $\delta/(1+\delta)>1/50000$。首一系数之差为零，故去掉常量分量后的差向量长度大于 $1/(50000\sqrt2)$。

首个谱原子满足 $199<X_1<200$。归一化常数 $C<37/1600$ 给出原子质量大于 $8/37$。在该原子上，测量快门两个结果的概率都大于 $1/57$，参照快门的都大于 $3/20$，故五格各自的概率都大于 $h_0=(3/(20\cdot57))^2$。沿对数系数线段，各格概率是归一化的几何插值，Hölder 不等式给出归一化分母至多为 $1$，因此这个下界沿线段成立。在常量向量的正交补上，协方差二次型于是至少为 $h_0\|v\|_2^2$。积分雅可比并用 $\operatorname{TV}\ge\|\Delta p\|_2/\sqrt2$，得到总体分离下界 $(8/37)h_0/100000=1/66785000000$。 [阈值取等、区间与总变差界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7305836015)

擦去方位标签会改变阈值。取两路两处的曝光都为 $32$，漂移为零，参照增益都为 $1$。令折行路的测量增益均为 $1$，直达路只在偏离平面的方位将测量增益改为 $(1+199\cdot9/25)/(1+199\cdot9/41)\in[1/2,2]$。两路的平面内计数律相等，偏离平面的两份计数律也逐个 $X$ 相等。于是即使 $K=1$，两份无序计数律也完全相同。

## 按素数相位擦除不利的交换读数 {#ou-prime-phase-signed-exchange-shutter}

`MODEL` 沿用八分球面的直达弧与两段直角折弧。在同一带符号零点纵标 $\gamma$ 上相干制备匹配的 theta 提升包，补偿两路的已知行时差，再用同一校准的交换测量。设在满足 Rallis 尖锐数据条件的等级窗口中，源空间有关于输入轴权重为 $\pm1$ 的 Petersson 幺正 $\mathrm{SU}(2)$ 作用，提升与目标上的幺正作用交织。把单射提升 $L$ 归一为等距映射 $L(L^*L)^{-1/2}$。以 $+,-$ 表示两个归一化的权向量，时滞 $t$ 的双包制备态为 $(\lvert +,-\rangle+e^{i\gamma t}\lvert -,+\rangle)/\sqrt2$。折弧的相对旋子为 $(1+i)/\sqrt2$，对两包分别施加它与它的逆，使交换的两分量获得相位 $i,-i$。在此控制及玻恩读出下，时滞 $t$ 的对称交换概率为 $(1+b\cos(\gamma t))/2$，直达取 $b=1$，折弧取 $b=-1$。[theta 提升及内积条件](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)

独立于路线和纵标，以概率 $1/2,1/4,1/4$ 选择名义时滞 $0,s,-s$，其中 $s=\log 2$。实际时滞为 $e,s+e+d_+,-s+e+d_-$，共同误差满足 $|e|\le\varepsilon$，两侧档各自的额外误差满足 $|d_\pm|\le\kappa$。这些误差可随纵标任意变化，两路共用同一组误差。在两个侧档翻转得分位，再合并保留的得分。接受概率 $\alpha(\gamma)$ 只依赖校准过的纵标。每次拒绝记作擦除，与得分 $0,1$ 一同计入总体概率。

`ARGUED` 令 $x=\varepsilon|\gamma|$、$\delta=\kappa/\varepsilon$，并把 $q=s\gamma$ 折入 $[-\pi,\pi]$。设 $M_a(v)=\cos((\operatorname{dist}(v,2\pi\mathbb Z)-a)_+)$，其中 $y_+=\max(y,0)$。这是相位 $v$ 在半径 $a$ 内能达到的最大余弦。最坏的得分一概率差（直达减折弧）为

$$
r_\delta(x,q)=\min_{|u|\le x}
\left\{\tfrac12\cos u-\tfrac14\bigl[M_{\delta x}(u+q)+M_{\delta x}(u-q)\bigr]\right\}.
$$

两路擦除概率相同，总变差便是合并后有符号差的绝对值。各纵标的最小值可以同时取得，零误差时有符号差非负，连续改变误差可达到中间值。故在抽样律 $\mu$ 下，最坏总变差为 $(\sum_\gamma\mu_\gamma\alpha(\gamma)r_\delta(x,q))_+$。最优快门接收 $r_\delta>0$ 的记录，零值处任取。对 $x\ge\pi/2$，取共同相移 $\pi/2$、两侧附加相移为零，即知 $r_\delta\le0$。在局部缩放平面上固定 $x=\pi/4$，令 $q=\sqrt\delta\,z$。当 $\delta\downarrow0$ 时，$r_\delta/\delta$ 趋于 $(\sqrt2/8)(z^2-\pi/2)$。所以充分小的 $\delta$ 下，$z=6/5$ 处应擦除，$z=3/2$ 处应接收。在局部缩放平面中，单一硬截止在相同 $x$ 处只给一种决定。在实际零点目录上，$q$ 由带符号纵标确定，且 $r_\delta$ 关于 $q$ 是偶函数，故允许任意依赖绝对高度的规则即可实现相位快门。

用经典 RH 将全谱写成 $1/2+i\gamma$。固定三角窗宽 $h=2^{-24}$，以解析重数 $m_\gamma$ 计两侧零点，令 $H_h(\gamma)=2(1-\cos(h\gamma))/(h\gamma^2)$、$Z=\sum_\gamma m_\gamma H_h(\gamma)$、$\mu_\gamma=m_\gamma H_h(\gamma)/Z$。取 $\ell=\log(1/\varepsilon)$，在 $\varepsilon\downarrow0$、$\ell\delta\to\lambda\in(0,\infty)$ 的联合极限下，相位快门比最佳纯高度硬截断多保留的最坏总变差为

$$
(C_*+o(1))\frac{\varepsilon\ell\delta^{3/2}}{hZ},\qquad
C_*=\frac{2}{3\pi^2}\int_0^{\pi/2}\frac{\sin x}{x}\sqrt{2x\tan x}\,dx.
$$

零点计数与一致陆道估计控制宽度为 $\sqrt\delta$ 的相位层。在 $0<x<\pi/2$ 的比较区域内，负差的深度为 $O(\delta)$，其局部极限除以 $\delta$ 为 $z^2\cos x/4-x\sin x/2$，在 $0<x<\pi/2$ 上对负部求和给出系数。最佳高度截止点可取在 $\pi/2$ 之下 $O(\delta)$ 以内，这一调整只挽回 $O(\varepsilon\ell\delta^2/(hZ))$。有理区间计算给出 $0.16640043<C_*<0.16642902$。总体概率增益以相干制备和共同校准为前提。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [尖截断的陆道和](appendix-c.md#尖截断的陆道和) · [最优规则、谱估计与积分界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7311310719)

## 共钟条件下的两次到达后功率读数 {#ou-common-clock-two-power-readings}

**MODEL / ARGUED / CERT。** 沿用直达与折行八分体路线。两路等角速且不在拐点停留，历时分别为 $T_0,2T_0$。到达后等待 $cT_0$ 时，第 $q$ 路的谱钟滞后为 $(q+c)v+b$，其中 $q=1,2$，$v\in[0.29585,0.29685]$，$|b|\le10^{-5}$。两种拟合共享同一组高度、同一窗制备与同一 $v,b$。沿用八枚正零点的包围区间及三窗的原始权重、硬下缘和逐窗遗漏预算，固定上缘斜坡半宽 $h=0.001$，各端点的最大位移取 $r=24.9773000641$。临界线结论给出纯相位，包围区间另给纵坐标数据。标定允许拟合高度取包围盒中的任意值。[三窗制备与八枚零点](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings) · [@thm-ou-ch03-imported-rh]

用归一化谱权 $p_j$ 写洁净功率 $F_q(c)=|\sum_j p_j e^{i\gamma_j((q+c)v+b)}|^2$。实际读数为 $B+G_q(1+e_{q,i})F_q(c_i)$。暗读数 $B$ 精确已知，两路可以各取一个正增益 $G_q$，每路的增益在各次曝光间固定。各路各次的相对误差可独立取 $|e_{q,i}|\le\varepsilon<1$。减去 $B$ 后取两道读数之比即消去增益。令 $R_i=F_1(c_i)/F_2(c_i)$、$k=(1+\varepsilon)/(1-\varepsilon)$。洁净功率均为正，共报恰要求 $G_2/G_1$ 可同时落在各个 $[R_i/k,kR_i]$ 中，也就是 $\max_i R_i/\min_i R_i\le k^2$。一次曝光总可用增益配平。

取 $c_1=2.478418$、$c_2=3.772386$。在 $\varepsilon=0.4189338$ 时，有理区间给出 $R_1>k$、$R_2<1/k$。三道窗联合透过一个完整前缀，至多再部分透过下一枚零点。双模情形由钟参数矩形的顶点控制。其余情形中，比较两路未归一化的功率时，带误差系数的功率差关于最后一枚的部分权重是凹二次式，故可由完整前缀的界控制。这两次曝光在相对误差至多 $41.89338\%$ 时保证分离。

检验任意有限曝光方案时，可固定一组双模标定。第一枚高度取包围区间下端，其余取各自上端。保留标称的第一窗及所有下缘。第二窗恰用尽遗漏预算，第三窗上缘取最低允许值。置 $v=0.29585$、$b=-10^{-5}$。前两枚的归一化权重为 $p_1,p_2$，设 $z=2p_1p_2$、$\phi=(\gamma_2-\gamma_1)v/2$。由双模余弦功率，两路功率和为分母的归一化差，其绝对值在所有 $c\ge0$ 上的最大值恰为

$$
\varepsilon_*=\frac{z\sin\phi}{\sqrt{(1-z)^2-z^2\cos^2\phi}}.
$$

这两次曝光的洁净功率在该标定下约为 $(0.90110951,0.36899916)$ 和 $(0.36901226,0.90107751)$。相位随延迟扫过整周期，两种符号的极值都能取到。在 $\varepsilon_*$ 处，各曝光的增益比区间均包含 $1$，任意有限个到达后读数便可共报。区间计算给出 $0.41893404<\varepsilon_*<0.41893405$。因而共钟标定下，即使再选更多曝光时刻，能保证分离的误差上限也只能略高于上述两次曝光的保证。[比值判据、区间界与双模标定](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7303462251)

## 右闭带与开带的相干端点读数 {#ou-coherent-landau-endpoint-multiplicity}

`MODEL` 沿用[登记高度箱](appendix-a-window-cutoffs-and-path-memory.md#ou-registered-height-four-shutters)的共端点直达、折线路线，分别独立标定为升权 $f_+(u)=2u$ 和降权 $f_-(u)=2(1-u)$。现在取 $H\ge2^{40}$ 的高度带，令 $u=(\gamma-H)/H$、$\ell=\log2$、$a_2=\ell/(2\pi\sqrt2)$。在载频 $\ell+t/H$（$|t|\le1$）下制备复场。$C=(H,2H]$ 为右闭带，$O=(H,2H)$ 为开带。两臂用同一零点目录、解析重数 $m_\gamma$ 和中心相位约定，在校准相对相位后以单位系数相减：

$$
A_{I,f}(t)=-\frac{1}{a_2H}\sum_{\gamma\in I}m_\gamma f(u)e^{i\ell\gamma+it(u-1/2)},
\qquad D=A_{C,f}(t)-A_{O,f}(t).
$$

`ARGUED` 共同载频使所有带内项抵消。令 $m$ 为 $2H$ 处的解析重数（无零点时为零），$\kappa=2/a_2$、$\phi=2H\ell$。升权场差精确等于 $-(\kappa m/H)e^{i(\phi+t/2)}$，降权场差为零。参考场 $P=A_{C,f_P}(t)$ 取三角权 $f_P(u)=2-4|u-1/2|$，两端皆为零。

四个相位的干涉功率为 $Y_k=g|P+i^kD|^2+b$（$k=0,1,2,3$），另读参考 $Y_P=g|P|^2+b$ 与暗场 $Y_\varnothing=b$。$g>0$、$b$ 在一组内固定，可随路线变化。四个交叉项给出 $gD\overline P$，参考减暗场给出 $g|P|^2$，所以

$$
 Z=-\frac{He^{-i\phi}}{\kappa}\,
 \frac{Y_0-Y_2+i(Y_3-Y_1)}{4(Y_P-Y_\varnothing)}
 =-\frac{He^{-i\phi}}{\kappa}\frac{D}{P}.
$$

公共场相位、增益和偏置均消去。理想报告在 $P\ne0$ 时完整保留 $D/P$，两路无误差报告等价恰在 $m=0$ 时成立。

把临界线定理 [@thm-ou-ch03-imported-rh] 代入带符号陆道和，取 $x=2e^{t/H}$、$L=\log(16H)$。对 $H\le V\le2H$，从 $-(2\pi/H\ell)\sum_{0<\gamma\le V}m_\gamma x^\rho$ 扣除共振主项 $H^{-1}\int_0^V e^{ity/H}\,dy$，余差不超过 $5000L^2/H$，这里使用系数 $216,180$ 的显式界。分部求和使参考窗的余差由总变差 $4$ 控制。于是 $|P-F(t)|\le\varepsilon=21000L^2/H<1/50000$，其中 $F(t)=\operatorname{sinc}^2(t/4)$、$\operatorname{sinc}(y)=\sin(y)/y$（零处取一）。在 $|t|\le1$ 时 $0.97<F(t)\le1$、$0.97<|P|<1.001$，且 $|F'|\le1/24$。单位高度计数给出 $m\le50L$。[尖截断公式](appendix-c.md#尖截断的陆道和) · [显式误差常数](appendix-c.md#带限夹逼和求和常数)

设六次功率的加性误差向量满足 $r=\|e\|_2/(\sqrt8\,g)\le1/(4H)$，以带误差功率所得报告记为 $\widehat Z$。把 $\arg\widehat Z$ 截到 $[-1/2,1/2]$ 后乘二得到 $\widehat t$（$\arg0=0$），再取 $\widehat m=F(\widehat t)|\widehat Z|$。升权的连续参考目标是 $Z_*=me^{it/2}/F(t)$，降权的目标是零。参考峰形误差使匹配载频的 $Z$ 离其目标不到 $0.032$。功率误差对复交叉项除以 $g$ 的扰动至多为 $r$，对分母除以 $g$ 的扰动至多为 $4r$。比值扰动因此不到 $0.012$，分母仍为正。若 $|\widehat Z-Z_*|\le\eta\le0.06$，则有原子时 $|\widehat t-t|\le2\arcsin(\eta/m)\le3\eta/m$，从而质量误差至多 $\eta(1+1/(8\cdot0.97))$。零目标时估计至多为 $\eta$。两臂匹配时误差不到 $0.06$，取最近整数便读出升权的 $m$ 或降权的零。

两臂可以各有 $|t_C|,|t_O|\le1$ 的失谐，参考跟随右闭臂。差场还包含 $\int_{t_O}^{t_C}A'_{O,f}(s)\,ds$。对导数权 $(u-1/2)f(u)$ 应用同一分部求和界，再扣除开带所略去的上端点，得 $|A'_{O,f}(s)-F_f'(s)|\le\varepsilon$，其中 $F_f(s)=\int_0^1 f(u)e^{is(u-1/2)}\,du$ 且 $|F_f'|\le1/4$。若 $|t_C-t_O|\le1/H$，包括该失配后的重数误差不到 $0.07$，仍可精确取整。共同频偏可达 $1/H$，两臂频差的此项保证对应 $1/H^2$。

若 $m=0$，取升权、$t_O=0$、$t_C=120/H$。在这段扫频中，由 $F_{f_+}'(0)=i/6$ 和导数余差可得 $\operatorname{Im}A'_{O,f_+}>4/25$。即使功率无误差，残留带内场也使 $|Z|>0.70$、估计重数大于 $0.68$，并被取整为非零。这个反例给出此解码器对两臂频差的限制。[一般重数的误差界与反例](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7308263520)

## 同端点等长腰面路线的径向快门 {#ou-waist-radial-shutters}

等长腰面路线可用径向快门比较。把每次曝光记成一位、擦去曝光间的配对、保留组内快门次序，或只读取两个端口，分别对应不同的仪器。[路线、读数与标定](appendix-a-waist-design-corrections.md#ou-waist-radial-shutters-derivation)

<a id="ou-waist-radial-bit-erasure"></a>[一个阈值位何时可以全为零？](appendix-a-waist-design-corrections.md#ou-waist-radial-bit-erasure-derivation) · <a id="ou-waist-radial-unpaired-five-shutters"></a>[五次曝光解除配对后还能辨别转弯数吗？](appendix-a-waist-design-corrections.md#ou-waist-radial-unpaired-five-shutters-derivation) · <a id="ou-untagged-ordinate-five-shutters"></a>[保留组内次序的五道快门](appendix-a-waist-design-corrections.md#ou-untagged-ordinate-five-shutters-derivation) · <a id="ou-waist-cauchy-two-ports"></a>[从曝光地址到最优双端口读数](appendix-a-waist-design-corrections.md#ou-waist-cauchy-two-ports-derivation)

## 排序平方分数与双钟过线位 {#ou-waist-and-clock-sorted-fejer}

`MODEL / ARGUED` 沿用[等长腰面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)，共用出发指针、恒速和终点标架。保留同一腰面法线份额 $16/25$，用带符号横向分量仿射标定一转、二转路线的延迟中心 $r,s$。取[首两枚正纵标](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) $\gamma_1,\gamma_2$，由 [@thm-ou-ch03-imported-rh] 得临界线相位。设 $p=2\pi/\gamma_1,\ k=\gamma_2/\gamma_1,\ \lambda=1+k,\ r=1/[k(k+2)],\ s=\lambda r$。在物理延迟 $pu$ 同时读 $S_f(u)=\cos^2(\pi fu)$，$f=1,k,\lambda$，第三相位为前两者之积。设 $F_1(x),F_2(x)$ 分别是 $u=r+hx,s+hx$ 时三个分数的升序排列，$h=10^{-4}$。

每次偏移 $X$ 在 $(-1,1)$ 有密度 $q=80/253$，两端点各有质量 $m=93/506$。两钟读 $X+W_1,X+W_2$，以概率 $\alpha$ 独立抽两个标准拉普拉斯噪声，否则共用一个抽样，选择与 $X$ 独立。保留两钟均达到 $1$ 的位 $B$ 与排序分数。给定 $X=x$，过线概率是 $w_\alpha(x)=(1-\alpha)e^{x-1}/2+\alpha e^{2(x-1)}/4$。各路线可按自己的偏移及位值随机报告，分数逐坐标闭误差半径为 $ht/2$。总体联合律同读等价于对每个位值配对同量试次，使 $\|F_1(x)-F_2(y)\|_\infty\le ht$，交叠误差盒中取中点即实现同读。

由 $ks=1-kr$、$\lambda s=1+r$，中心分数相同，两路中间分数分别为 $S_k(r+hx),S_k(r-hx)$。中间分数对偏移的下降斜率绝对值介于 $4.54h,4.56h$，第一频率分数的相应界为 $2.93h,2.95h$。当 $t<t_c=[S_k(r-h)-S_k(r+h)]/h$ 时，同号端点因中间分数、异号端点因最高分数均无法配对。取事件“过线位为一且报告到第二条路线至少一个端点分数的最大范数距离不超过 $ht/2$”。对任意容许的报告核，该事件包含第二路两个过线端点的全部质量，第一路两个端点均无法进入。因此其概率差至少是过线端点需求与全部过线内部容量之差

$$
\begin{aligned}
D(\alpha)&=(1-\alpha)D_0+\alpha D_1,\\
D_0&=m(1+e^{-2})/2-q(1-e^{-2})/2,\\
D_1&=m(1+e^{-4})/4-q(1-e^{-4})/8 .
\end{aligned}
$$

为构造同读，将两端点及各自宽 $\delta$ 的短区间分别和内部交换。负端使用 $[-1+\delta,0.58]$，正端使用 $[-0.58,1-\delta]$，各个位值分别按 $w_\alpha$ 或 $1-w_\alpha$ 加权。两端各自需求不超过各自容量、总需求不超过并集容量时，先用独占部分再用交叠部分即可配平。余下内部按同偏移配对。上述斜率界保证这些配对在 $t_c$ 以下有严格余量。即使总容量不足，只要两项单端容量不等式成立，仍可配平除总缺口以外的全部质量，得到最小总变差的上界。

`NUM` 在 $\alpha=0.8,t=9.096,\delta=1/4000$ 时，两种位值的三个容量不等式均成立，每对分数可报中点。在 $\alpha=0.805,t=9.0965$ 时，取 $\delta=1/20000$，过线端点各自有足够容量，合计的原子质量却比全部过线内部质量多约 $0.00011821$。因此任何容许报告律均分离。独立抽样的临界比例 $\alpha_*=-D_0/(D_1-D_0)\in(0.80207108,0.80207110)$。当 $\alpha\ge\alpha_*$，任意 $t<t_c$ 均分离，等号情形可把端点扩成足够短的尾段获得严格缺口。当 $\alpha<\alpha_*$，容量有严格余量，取足够小的正 $\delta$ 即在某个 $t<t_c$ 同读。在 $\alpha=0.805$，最小总体总变差的左极限为 $D(0.805)$。到 $t_c\approx9.0966181$，同偏移配对的最大坐标差为 $ht_c$，中点报告使距离归零。这一阈值属于指定的噪声混合、联合观察和闭误差模型。 [容量、斜率与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7339688330)

## 径向支撑缺口导致的读数误差 {#ou-noisy-radial-clock-gaps-calculation}

**`ARGUED`** 若参考原子附近存在缺口，还可给出**非零读数误差**的显式下界。设参考律 $\nu$ 与候选律 $\mu$ 均为 $[0,\infty)$ 上的概率测度，令钟亏量为 $D_\lambda(n)=\int_{[0,\infty)} n^2/(n^2+u^2)\,d\lambda(u)$。设 $\nu$ 在 $r>0$ 处有质量 $w>0$，且对某个 $\delta>0$，$\mu$ 在开区间 $(r-\delta,r+\delta)$ 内质量为零。取 $\epsilon=\min(1,\delta\sqrt w/2)$、$z_0=\epsilon+ir$，并令

$$
 B_N(z)=\prod_{n=1}^N\frac{z-n}{z+n},\qquad
 b_n=\frac{2(n!)^2(N-n)!}{(N+n)!},\qquad C_N=\sum_{n=1}^N\frac{2}{nb_n}.
$$

只要 $|B_N(z_0)|<w/16$，前 $N$ 个时刻的最大误差就满足

$$
 \max_{n\le N}|D_\mu(n)-D_\nu(n)|
 \ \ge\ \frac{w/16-|B_N(z_0)|}{\epsilon C_N(1+|B_N(z_0)|)} .
$$

在右半平面取 $F_\lambda(z)=\tfrac12\int((z-iu)^{-1}+(z+iu)^{-1})\,d\lambda(u)$。其实部为正，且 $nF_\lambda(n)=D_\lambda(n)$。在 $z_0$ 处，参考实部至少为 $w/(2\epsilon)$，候选实部至多为 $\epsilon/\delta^2$；两者都满足 $|\epsilon F_\lambda(z_0)|\le1$。令 $S_\lambda=(\epsilon F_\lambda-1)/(\epsilon F_\lambda+1)$，则 $g=(S_\nu-S_\mu)/2$ 的范数至多为一，且 $|g(z_0)|\ge w/16$。在整数处有 $|g(n)|\le\epsilon E/n$，其中 $E$ 为最大钟亏量误差。从 $B_N$ 略去第 $n$ 个因子得到 $B^{(n)}$。使用函数 $2n B^{(n)}(z)/((z+n)B^{(n)}(n))$ 插值 $g(n)$，由 $|B^{(n)}(n)|=b_n$，所需上确界范数至多为 $\epsilon E C_N$。插值余项在全部 $N$ 个整数处为零，反复应用 Schwarz 引理，得其在 $z_0$ 处的模至多为 $(1+\epsilon E C_N)|B_N(z_0)|$，即得该界。对每个固定的正 $\delta$，由于 $|B_N(z_0)|=O_{z_0}(N^{-2\epsilon})$，检验终将在有限步内达到条件。[带误差的有限时刻分离](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7307744274)

第十二章的单位尺度 $\xi$ 逆平方参考律在每个不同的正零点纵坐标 $\gamma$ 处取质量 $m_\gamma/(S_2\gamma^2)$，其中 $m_\gamma$ 为解析重数，$S_2=\sum_{\gamma>0}m_\gamma/\gamma^2$。经典 RH 的冻结定理给出临界线上的零点，正纵坐标证书给出 $\gamma>14$。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [第十二章参考律及归一化](ch12-shared-arithmetic-clock.md#sec-ou-ch12-hadamard-endpoint-and-haar-sharpening) · [正零点纵坐标证书](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)

**`CERT`** 对同一参考律，若 $[0,\infty)$ 上的候选概率律在某行所列开区间内质量为零，则该行指定时刻中至少有一个的钟亏量绝对误差严格超过所列数值。对尺度为 $A>0$ 的零点律，区间指缩放半径 $u=\gamma/A$。第十二章读数为 $1-D_\lambda(n)$，故绝对误差相同。

| 排除的开区间 | 整数时刻 | 误差严格超过 |
|---|---|---:|
| $(12,18)$ | $3,6,\ldots,45$ | $3.5\times10^{-8}$ |
| $(13,16)$ | $3,5,\ldots,31$ | $1.5\times10^{-10}$ |
| $(14,15)$ | $3,4,\ldots,19$ | $1.5\times10^{-16}$ |

正零点纵坐标证书给出前两个单零点的纵坐标范围 $\gamma_1\in[14.134724,14.134726]$、$\gamma_2\in[21.022039,21.022041]$，且按解析重数计 $N(23)=2$。因此 $14.13<\gamma_1<14.14$，下一个不同的纵坐标 $\gamma_2>21$。在第十二章的临界线约定下，$S_2=\xi''(1/2)/(2\xi(1/2))<0.024$（用 FLINT 以 $128$ 位精度求 $\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)$ 在 $s=1/2$ 处的二次 Taylor 展开），故首个权重 $w_1=1/(S_2\gamma_1^2)>1/5$。[正零点纵坐标证书](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery) · [双纵坐标窗的区间](appendix-a-window-cutoffs-and-path-memory.md#ou-app-li-two-axis-short-time)

将区间两端平方得 $a,b$，记该行的时刻集合为 $S$，取 $Q(x)=\prod_{n\in S}(x+n^2)$。在所列区间外的非负半径 $u$ 上，有理分离函数 $R(x)=(x-a)(b-x)/Q(x)$ 在 $x=u^2$ 处非正。其部分分式中 $n^2/(n^2+x)$ 的系数为 $c_n=(-n^2-a)(b+n^2)/(n^2\prod_{j\ne n}(j^2-n^2))$，此处 $j\in S$。取 $x_-=14.13^2$、$x_+=14.14^2$、$X=441$。在第一个原子处，$R\ge P=(x_--a)(b-x_+)/Q(x_+)$。在其他原子处有 $R\ge-T$，其中 $T=X^2/Q(X)$，因为 $\sum_{n\in S}X/(X+n^2)\ge2$ 使 $x^2/Q(x)$ 在 $X$ 以上递减。于是 $\mathbb E_\nu R(u^2)-\mathbb E_\mu R(u^2)\ge w_1P-(1-w_1)T>(P-4T)/5$，由部分分式展开，该期望差至多为 $E\sum_{n\in S}|c_n|$，其中 $E=\max_{n\in S}|D_\nu(n)-D_\mu(n)|$。用精确有理数代入可知 $(P-4T)/(5\sum|c_n|)$ 大于表中各行向下取整的界。在单位尺度下，略去首个正零点纵坐标便满足三个区间的缺口条件。[有理数证书](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7307744274)

同一逆平方参考律也能标定曝光量。在给定曝光区间和共同固定增益下，三个设置的总体均值确定曝光量。对腰面模型，若另有参考臂，则两条指令可给出区分路线的带符号对比。[三档曝光与双指令标定](appendix-a-waist-design-corrections.md#ou-inverse-square-exposure-calibration)

## 两档无序相位共用带噪参考时的辨路阈值。 {#ou-reused-noisy-reference-thresholds}

`MODEL` 取[实际弧体的直达与折行路线](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport)，在二维截面内输运同一个单位切向量，以直路的末端方向为投影轴。两路的平方投影为 $1$ 与 $\cos^2 J$。若该读数的绝对误差小于 $\sin^2 J/2$，以两值的中点作比较，分别编码为 $q=0^\circ$ 与 $180^\circ$。以下误差是编码之后的圆周角误差。

取两对临界线零点的正纵标 $g<h$，令 $L=2\pi/h$，把总质量 $k=(\sqrt3\tan32.5^\circ-1)/2$ 分给 $\pm g$，其余分给 $\pm h$，各对内平分。以概率 $1/3$ 保留抽到的 $\Gamma$ 为 $\Gamma'$，否则独立重抽。写 $X=\sin(L\Gamma/2)$、$Y=\sin(L\Gamma'/2)$，则高纵标的响应为零。允许与纵标对相关的 $|\beta_j|\le30^\circ$，载相为 $c_j=\arg\mathbb E[XYe^{i\beta_j}]$。以 $\mathbb E X^2$ 归一化后，$XY$ 的正质量及负质量的绝对值分别为 $(1+k)/3$、$k/3$。上下极值由 $\beta_j=\pm\operatorname{sgn}(XY)30^\circ$ 达到，故 $|c_j|\le32.5^\circ$，中间相位也可连续取到。[经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [载相的扇形界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320387184)

两档有标签，额外要求 $|c_1+c_2|\le15^\circ$。第 $j$ 档的原始标记为 $(q+c_j+u_j,q-c_j)$，滑移满足 $|u_j|\le60^\circ$、$|u_1-u_2|\le80^\circ$。理想参考 $\delta_j$ 满足 $|\delta_1|\le22.5^\circ$、$|\delta_2-\delta_1|\le15^\circ$。允许每个标记偏移至多 $a$，每条参考偏移至多 $7.5^\circ$。从带噪标记减去本档的带噪参考 $R_j$，报告每档的无序相位对及同两条参考的有向差 $R_2-R_1$，都按一周取模。

`ARGUED` 有向差相等迫使两档的跨路线参考偏移是同一个 $e$，两路分别拟合理想参考时，第一档参考之差至多 $2\cdot22.5^\circ$，两笔参考误差另给出至多 $2\cdot7.5^\circ$，故可取 $|e|\le60^\circ$ 的代表元。固定参考后，两路标记能同读，当且仅当每档可配对使所有圆周距离均至多 $2a$，等号由最短圆弧中点达到。记折路的载相与滑移为 $f_j,v_j$。去掉半转后，同序匹配的两个偏移是 $e-(c_j-f_j)$ 和 $e+(c_j-f_j)+u_j-v_j$，交叉匹配则是 $e+(c_j+f_j)+u_j$ 和 $e-(c_j+f_j)-v_j$。

以下比较用度数。记 $D_j=c_j-f_j$、$S_j=c_j+f_j$，两者的绝对值均至多 $65$。设四个偏移的普通绝对值都大于 $120$。每档两项的和为 $2e+u_j-v_j$，绝对值至多 $240$，故两项异号。同序档的 $|e-D_j|>120$ 要求 $|e|>55$，且 $D_j$ 与 $e$ 异号、$|D_j|>60$。交叉档若第一项为正，则 $S_j>60-e$ 且 $S_j>60+e$；若第一项为负，相同推导给出 $-S_j>60+|e|$。故交叉档要求 $|e|<5$，排除了混合配对。两档同序会给出同号的 $D_1,D_2$，与 $|D_1+D_2|\le30$ 矛盾。两档交叉时，$|S_1+S_2|\le30$ 迫使 $S_1,S_2$ 异号，四个绝对值之和至多 $2(|S_1|+|S_2|)+|u_1-u_2|+|v_1-v_2|\le420$，又与总和大于 $480$ 矛盾。故至少一个偏移的绝对值至多 $120$，恢复半转后，这对标记的圆周距离至少为 $60^\circ$。

分别拟合时，这个下界在两档都取载相零时达到。直路与折路的滑移分别恒为 $+60^\circ,-60^\circ$，理想参考恒为 $-22.5^\circ,+22.5^\circ$，再分别加参考误差 $-7.5^\circ,+7.5^\circ$。两档实际参考在直路均为 $-30^\circ$，在折路均为 $+30^\circ$。两路原始标记分别为 $(60^\circ,0^\circ)$ 与 $(120^\circ,180^\circ)$。直路两标记各加 $30^\circ$，折路各减 $30^\circ$，两档都报告 $\{60^\circ,120^\circ\}$，参考有向差为零。首次重合的逐标记误差是 $30^\circ$。

两路共用理想参考时，同档参考差只来自各自至多 $7.5^\circ$ 的偏移，故 $|e|\le15^\circ$。再共用载相、滑移，同序配对的偏移就是 $e$。若两档都交叉，置 $w_j=2c_j+u_j$，每档小的绝对值为 $\bigl||w_j|-|e|\bigr|$。两 $w_j$ 同号时 $\min|w_j|\le |w_1+w_2|/2\le(30+120)/2=75$；异号时 $\min|w_j|\le |w_1-w_2|/2\le(130+80)/2=105$。取较小的 $|w_j|$ 所在档，其中一个偏移至多 $\max(105,15)=105$，半转后的距离至少为 $75^\circ$。两路均取 $(c_1,c_2)=(32.5^\circ,-32.5^\circ)$、$(u_1,u_2)=(40^\circ,-40^\circ)$，两档理想参考及参考误差均为零，两个交叉配对的每对距离都是 $75^\circ$。取圆弧中点，共用标定首次在 $a=37.5^\circ$ 时同读。

若改在报告端各自加独立误差，给归一化标记半径 $a+7.5^\circ$、给有向差半径 $15^\circ$，则分别拟合的阈值成为 $27.5^\circ$。例如取直路与折路的载相分别为 $(-32.5^\circ,32.5^\circ)$ 和其负值，滑移为 $(-45^\circ,35^\circ)$ 和其负值，理想参考为 $(-22.5^\circ,-37.5^\circ)$ 和其负值。两档配对距离均为 $70^\circ$，有向差 $-15^\circ$ 与 $15^\circ$ 可独立调到零。若用原始参考误差实现同一个零差，顺序配对的两项距离为 $(85^\circ,55^\circ)$，交换配对的两项距离为 $(85^\circ,85^\circ)$。两种误差模型的差别来自参考在每档相位对和有向差中的重复使用。[两种误差模型的阈值推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320387184)

## 素数标签丢失后怎样辨认纵标的符号？ {#ou-prime-anonymous-ordinate-sign-calculation}

`MODEL` 在等时的一转与两转腰球路线上，两个指针各有一半的平方范数留在子午记忆中。读取归一化角向分量，将它们视为方位 $\alpha_1,\alpha_2$ 的两条平面直线。一次实验固定同一个带符号纵标 $\gamma$ 和未知的共同相位原点 $t$。对每个预定素数 $p$，在探针方位 $t+\gamma\log p+\theta_j$ 处测得三个无序平方重叠对 $\{A_j,B_j\}$，其中 $\theta_j=0,\pi/6,\pi/3$ 按固定手性标定。报告保留档位与组内配对，擦去所属素数。由经典 RH，所用归一化 Mellin 乘子为 $p^{4(\rho-1/2)}=p^{4i\gamma}$。这两条腰球路线的角向内积为 $47959/48841$，每份理想报告中至少有一档的两项重叠相差超过 $0.16$。[等时腰球输运](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [@thm-ou-ch03-imported-rh]

`ARGUED` 令 $\bar\alpha=(\alpha_1+\alpha_2)/2$、$q_j=e^{4i\theta_j}$。将两个倍角余弦相乘，得到 $P_j=(2A_j-1)(2B_j-1)=\cos^2(\alpha_1-\alpha_2)-1/2+\Re(z_pq_j)/2$，其中 $z_p=e^{4i(t-\bar\alpha)}p^{4i\gamma}$。三个 $q_j$ 为单位根，故 $z_p=(4/3)\sum_j P_j\overline{q_j}$。任取三份报告，写$\mathcal T(z_1,z_2,z_3)=\frac{((z_1+z_2+z_3)/3)^3}{z_1z_2z_3}$。

共同转动和置换保持 $\mathcal T$，纵标反号使其共轭。固定探针手性给出了这一符号比较的方向。对单位相位，第二个基本对称式等于相位乘积乘以相位和的共轭。若两个 $\mathcal T$ 相等，先以共同转动对齐两组三相位的和与积（和为零时用积之比的任一立方根），就对齐了以三相位为根的三次多项式。

`NUM` 用首两枚正纵标的区间及其负像作为四项目录，预定素数 $2,11,13,17,19$。第一枚正纵标在 $2,11,13$ 上给出 $\Im\mathcal T\approx-0.035068$。四个目录项各有十种三素数组合，跨目录共 $600$ 次比较，区间界给出每次 $\mathcal T$ 距离均大于 $0.006040$。[§C.8 首两枚正纵标的区间证书](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [三相位区间计算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7359186456)

`ARGUED` 设至多整份替换一份报告，其余原始重叠逐项误差至多 $e=47\times10^{-6}$。先把重叠截入 $[0,1]$，则 $P_j$ 误差至多 $4e$。三个实误差乘 $q_j$ 的向量和，在误差盒顶点取最大模 $8e$，故估计相位的弦误差至多 $32e/3$。用同一个相位原点，将每个候选拟合到至少四份报告上的不同素数。两个候选至少共用三份，理想相位在每份至多相差 $64e/3$。对单位相位，逐项替换三次幂和共轭乘积中的因子，得到 $\mathcal T$ 的变化至多为最大弦误差的六倍。于是两个拟合的 $\mathcal T$ 至多相差 $128e=0.006016$，四项目录中只有真项可行。

只有两份报告时，反号仍可同读。置 $w_p=e^{2i\gamma\log p}$、$w_q=e^{2i\gamma\log q}$，把共轭后的两相位共同乘以 $w_pw_q$ 就会交换两者。变更共同原点可实现这次转动，两份原始报告也随之互换。因此这个目录中恰需三份完整报告。若预知哪一份缺失，安排四份就够。若可能有一份任意替换，安排四份时可将两份共同报告与两种符号各自的一份额外报告拼在一起，两种符号便各能解释其中三份，所以恰需五份。[带素数标签的四素数读数](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-calibration-ou-right-spectral-orientations) · [反号同读构造](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7359186456)

## 双高度素数钟的曝光设计

带标签的四射线读数用来比较腰面路线的两根末端指针。固定组与旋转组的横向长度平方分别为 $u$ 与 $v$，两根指针的投影矩阵之差的 Frobenius 范数平方为 $2s^2$，其中 $s=6840/32761$。六只钟分别使用素数 $2,3,5,7,11,13$。 [射线几何与归一化增益](appendix-g-finite-clock-calibration.md#ou-two-height-prime-intensity)

<a id="ou-two-height-exposure-weights"></a>

**两高度的曝光不等时，哪只钟仍然领先？** `ARGUED` 沿用带标签的四射线阵列与同一安装下的比较。记前两个正零点纵标为 $\gamma_1,\gamma_2$，标准间距为 $D_0=\gamma_2-\gamma_1$。六只钟共用实际高度 $a,b$，记 $D=b-a$。给钟 $p$ 的两个高度分配权重 $w_p,1-w_p$，两组及组内曝光仍相等。第四谐波的两项相加给出

$$
|\nu_p|^2=1-4w_p(1-w_p)S_p(D),\qquad S_p(D)=\sin^2(2D\log p).
$$

统一平方增益 $(1-|\nu_p|)/8$ 随乘积 $4w_p(1-w_p)S_p(D)$ 严格递增。指定的两根指针在赤道设计下只多出固定组的常数项，因而两种比较给出同样的排名。各钟采用同一个 $0<w<1$ 时，给定间距上的排名完全保留。若 $w=0$ 或 $1$，每只钟都只见一个高度，时钟项同时归零。

`CERT` 若每只钟可独立取 $|w_p-1/2|\le\eta$，其中 $0\le\eta\le1/2$，则钟 $11$ 在权重区间端点最弱，竞争者在等曝光时最强。在 $D_0$ 处钟 $7$ 是最强的竞争者。因此 $11$ 对所有允许权重唯一领先的条件为 $(1-4\eta^2)S_{11}(D_0)>S_7(D_0)$，即 $\eta<r(D_0)$，其中

$$
r(D)=\tfrac12\sqrt{1-S_7(D)/S_{11}(D)},\qquad r(D_0)\approx0.045360708.
$$

在等号处取 $w_{11}=1/2+r(D_0)$、$w_7=1/2$，两钟恰好打平。更大的误差半径允许 $7$ 反超 $11$。若两个高度还可各偏离真值 $0.005$，则共同间距落在 $[D_0-0.01,D_0+0.01]$。在这个区间内，$11$ 保持等曝光首位，$7$ 仍是最强的竞争者，且 $S_7/S_{11}$ 严格递减。锐半径因此为 $r(D_0-0.01)\approx0.030763532$。取 $a=\gamma_1+0.005$、$b=\gamma_2-0.005$，再让 $11$ 取这一间距的端点权重、$7$ 保持等曝光，两钟恰好打平。这里限制的是曝光比例和高度的误差，射线标定中的加权欧氏半径则约束原始强度误差。[等曝光的间距证书](https://github.com/the-omega-institute/trureturing/issues/39171#issuecomment-7389119850) · [权重阈值与覆盖全区间的 32 个 Arb 区间](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7389433954) · [权重阈值区间代码的固定版本](https://github.com/the-omega-institute/trureturing-books/blob/8619709aecd330cef470e3327aaa768146062518/books/omega-unification/zh/appendix-g-fixed-clock-shutters.md#ou-two-height-exposure-weight-arb)

<a id="ou-two-height-exposure-weight-arb"></a>

**两个曝光权重半径的区间复算。** 以下用 python-flint 的 192 位 Arb 球区间计算前两个正纵标。32 个闭区间覆盖允许的高度差。在每个区间上比较六只钟的强度，并检查 $S_7/S_{11}$ 的导数分子为负。末两行分别给出实测高度差及允许的左端点处的半径。

```python
from flint import acb, arb, ctx

ctx.prec = 192
primes = (2, 3, 5, 7, 11, 13)
first, second = acb.zeta_zeros(1, 2)
gap = second.imag - first.imag
frequency = {p: 2 * arb(p).log() for p in primes}


def strength(p, d):
    return (frequency[p] * d).sin() ** 2


def slope(p, d):
    return frequency[p] * (2 * frequency[p] * d).sin()


def radius(d):
    return (1 - strength(7, d) / strength(11, d)).sqrt() / 2


for index in range(32):
    center = gap + arb(2 * index + 1 - 32) / 3200
    cell = center + arb(0, arb(1) / 3200)
    assert strength(11, cell) > strength(7, cell)
    assert all(strength(7, cell) > strength(p, cell)
               for p in primes if p not in (7, 11))
    numerator = slope(7, cell) * strength(11, cell) - strength(7, cell) * slope(11, cell)
    assert numerator < 0

for d in (gap, gap - arb(1) / 100):
    print(radius(d).str(27))
```

<a id="ou-two-height-exposure-allocation"></a>

**高度误差较大时，怎样在读数前分配曝光？** `MODEL / ARGUED` 现在 $|a-\gamma_1|,|b-\gamma_2|\le1/5$，六只钟仍共用这一对实际高度。读高度前选定配额 $\lambda_p\ge0$、$\sum_p\lambda_p=1$，每只钟内两高度等曝光。比较同一安装下的两根指定指针，保留素数、高度、组与射线标签，对强度差先平方再按曝光求和。各钟方位独立时，每只钟的最坏方位可同时实现。对各钟方位取最小后，归一化均方读数差为 $u^2s^2/4+v^2F$，其中

$$
F=\sum_p\lambda_p\frac{1-|\cos(2D\log p)|}{8},\qquad |D-D_0|\le 2/5.
$$

`CERT` 对每个素数，取最接近 $2D_0\log p/\pi$ 的整数 $k$，间距 $D=k\pi/(2\log p)$ 在允许区间内，且恰使该钟的时钟项为零。只用一只钟时，旋转组在这个间距上的贡献恰为零。若 $u>0$，固定组仍能分辨两根指针。先选连续配额再对间距取最小，最佳时钟项保证落在 $(0.03240013833,0.03240013834)$。按 $2,3,5,7,11,13$ 的顺序，配额 $(0,0.18934906477122,0.38615841660452,0.33785240277245,0,0.08664011585181)$ 给出下界。向外舍入的区间运算覆盖 66 个闭区间，必要时用固定余弦符号区间上的凸性取切线下界。上界来自两个允许间距上的加权平均，该平均逐钟都低于上端点，故任何配额的最坏值也低于上端点。[连续配额的区间证书](https://github.com/the-omega-institute/trureturing/issues/39171#issuecomment-7389463439)

`CERT` 若入选的钟各用一个等曝光块，六只钟给出 $63$ 个非空菜单。唯一最优菜单是 $\{3,5,7,13\}$，每钟分得四分之一，最坏时钟项落在 $(0.02874892758,0.02874892759)$。下界覆盖 37 个闭区间，其余 $62$ 个菜单各有一个允许的有理间距偏移，使其值低于 $0.025918$。每钟有两个高度、每高度两组各四条射线，四钟共需每条路线 $64$ 个带标签的标量强度读数。[等曝光块的区间证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7389677782)

`ARGUED` 若各钟共用一个未知方位，全部四次谐波一起转动。先将复相位加权相加，再对这个方位取最小，时钟项为 $(1-|M|)/8$，其中

$$
M=\sum_p\frac{\lambda_p}{2}\bigl(e^{4ia\log p}+e^{4ib\log p}\bigr).
$$

复相位可以相消，使 $|M|$ 小于各钟模长的加权和。素数之间的相对相位取决于两个绝对高度，因此此时要在整个高度误差方形上取最坏值。`CERT` 最佳连续配额的保证落在 $(0.12016313,0.12016315)$。同一素数顺序下，配额 $(0.24796724,0.35690844,0.09734771,0.20235850,0,0.09541811)$ 给出下界。证书用矩形区间包围该配额的 $|M|^2$，并在四个允许高度对上取五项加权投影，给出适用于所有配额的上界。高度误差对 $(1/5,1/5)$ 用了两个不同的单位投影方向。三个区间都量的是这两根指针的归一化时钟项。要得到完整的均方读数差，须将时钟项乘以 $v^2$、加上固定项 $u^2s^2/4$，再乘回 $2s^2$。[共用方位的矩形包围与投影证书](https://github.com/the-omega-institute/trureturing/issues/39171#issuecomment-7389590743)

## 擦除一个素数标签后的成对相位 {#ou-prime-erasure-paired-window-phases}

**MODEL / ARGUED / CERT。** 每份记录只抽一个高度，并对同一高度做正、负两次曝光。仍用八枚实际正零点，共用实际目录，抽取前等权。每窗的下、上端 $\ell,u$ 各在标称值 $14.134038,37.586865$ 的 $10^{-6}$ 内。令 $C(x)=\max(0,\min(1,x))$、$h=0.001$，透射率为 $C((\gamma-\ell+h)/(2h))C((u-\gamma+h)/(2h))$。窗设置在各制备内固定。一窗透射与三窗透射的逐点乘积各自归一化，得到高度律 $P,Q$。用随机快门实现乘积时，各窗在给定高度后独立。第 $2$ 至 $5$ 枚总通过，第 $7$、$8$ 枚总拒绝，第 $1$、$6$ 枚由斜坡赋权。[八枚零点的包围区间](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings) · [@thm-ou-ch03-imported-rh]

用等长、同端点的有理圆腰路线，取第二种单拐构型，从同一初始单位切向指针出发作 Levi–Civita 平行输运。登记单拐路线的终点指针为外部参考，取相对转角 $\delta$ 的定向使 $e^{i\delta}=(47959+9240i)/48841$。若两路在超静态乘积时空中以同一恒定亚光速行进且转弯处不停留，也具有相同坐标时和固有时。每臂在分析轴 $0,\pi/8$ 上各取互补平方投影之差的绝对值 $b_0,b_1$。平面单位指针角为 $\phi$ 时，$b_\alpha=|\cos(2\phi-2\alpha)|$，故 $(2b_0^2-1)+i(2b_1^2-1)=e^{4i\phi}$。取路线臂与参考臂的四倍相位之比，安装角随之消去。[有理圆腰路线的末端输运](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [互补投影恒等式](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)

已知 $\{2,5,13\}$ 中被擦去的标签，将余下的 $p<q$ 分给路线臂和参考臂。写 $c=25.8604515$、$A=\log(q/p)/8$、$B=\log(pq)/8$。在符号 $\sigma=\pm1$ 的曝光中，两臂的角增量分别为 $-\sigma(\lambda_\sigma+d_\sigma)(\gamma-c)\log p/32$ 和 $-\sigma(\lambda_\sigma-d_\sigma)(\gamma-c)\log q/32$，其中 $|\lambda_\sigma-1|\le k=0.0125$、$|d_\sigma|\le D$。相减并乘四得到相对相位增量 $\sigma(A\lambda_\sigma-Bd_\sigma)(\gamma-c)$，每次再容许至多 $\eta\in[0,0.01]$ 弧度的角误差。误差和增益可随制备、高度与曝光符号选择，也可在给定高度后随机化。报告保留同一高度的两个比值，擦去正负次序。

令 $L=(1-k)A-BD$、$U=(1+k)A+BD$，$m_i=|\gamma_i-c|$。在下述参数范围内，每对相位从本路线的零失谐相位向两边偏移，两个偏移的大小都可在 $[Lm_i-\eta,Um_i+\eta]$ 中独立选取。擦去 $2$ 时，若 $Um_3+\eta<Lm_4-\eta$，事件“两相位都落在本路线中心的 $Um_3+\eta$ 圆周半径内”恰好选中第 $3$ 枚，因而给出全变差下界 $Q_3-P_3$。第 $3$、$4$ 枚相位带的首次接触由等式 $Um_3+\eta=Lm_4-\eta$ 确定，即

$$
D_*=\frac{A((m_4-m_3)/(m_4+m_3)-k)-2\eta/(m_4+m_3)}{B}.
$$

当 $0.12\le D<D_*$ 时，对任意固定的窗设置，上述下界可达。记 $a=Q_3-P_3$，四个内点各缺质量 $a$，两窗缘的总盈余为 $4a$。每个窗缘保留本身在 $Q$ 中的质量，把盈余按 $1:2:1$ 分给第 $2,4,5$ 枚。每次配对可在相位带的交集中选同一个对称相位对。第 $4$ 枚把自身的 $a$ 转给第 $3$ 枚。低于接触点仅这笔转移必须给出不同报告，因此最小全变差恰为 $a\ge0.01629951$。接触时这笔转移也有共同报告，一窗和三窗在同一路线上首次可得到相同总体律。$\eta=0$ 时 $D_*$ 约为 $0.15419766$，$\eta=0.01$ 时约为 $0.14711808$。两项在整个高度包围盒内分别落在 $(0.15419755,0.15419777)$ 与 $(0.14711798,0.14711817)$ 内。擦去 $5$ 或 $13$ 时，第 $3$ 枚的相位带直至 $D=0.155$ 仍然孤立。

固定外参使两路线的相位中心相差 $4\delta\in(0.76,0.77)$ 弧度。到 $D=0.155$，第 $3$ 枚的两相位距本路中心都小于 $0.27$ 弧度。另一条路线要使两个反向偏移同时进入该邻域，至少一个偏移须绕过圆周，幅度大于 $2\pi-0.77-0.27$，超出所有允许偏移的上界 $3.6$。因而两路线的总体律仍然分离。这个判别依赖登记的外参。各自随路平移的参考会在相同钟设置下消去输运角差。[相位带接触、配平与有理区间](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7359692392)

## 同一零位的两次折叠曝光 {#ou-two-folded-exposures-independent-origin}

**模型与手工推导（`MODEL / ARGUED`）。** 直接读取短弧距离会消去两臂的共用零位。若每臂先读相对于零位的无向夹角，两次曝光能否分离两种制备就取决于零位怎样选取。[共用零位的短弧距离](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

由 [@thm-ou-ch03-imported-rh]，取前五个互异正纵标 $\gamma_j$，以 $14.134725142,21.022039639,25.010857580,30.424876126,32.935061588$ 为中心、半宽 $3\times10^{-9}$ 的包围区间为输入。令 $\theta_j=2\arctan(1/(2\gamma_j))$、$X_j=(1+4\gamma_j^2)^{-1}$。取 $v_1=0$，其余 $v_j=1/\prod_{2\le k\le5,\ k\ne j}(X_j-X_k)$，再令 $p_j,q_j=1/5\pm v_j/(24\sum_k|v_k|)$。插值使两种制备的 $X_j$ 矩至二阶一致，因而前两阶 Li 型均值 $2(1-\mathbb E\cos(n\theta))$ 一致。可将这两种制备分别赋给等长同端点的一转、两转腰球面路线。[正纵标的区间证书](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery) · [腰球面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

独立抽四个带公平符号的相位 $\pm\theta_j$，前两抽之差为 $a$，后两抽之差为 $b$。两臂均加上零位 $\phi$，第一曝光用 $F(t)=\arccos(\cos t)$ 折叠角度。第二曝光给两臂再加同一固定倾角后折叠。置 $\eta=0.001895$ 弧度、$r=4\eta$、$m=2\theta_1+\theta_2+\theta_3$、$J=3\theta_1+\theta_2$。在 $p,q$ 下的固定倾角分别为 $m,J-r$，均不写进报告。每个标量允许绝对值至多为 $\eta$ 的误差，可依赖抽样与零位。将每次曝光的含误差读数排序，保留两次曝光的先后。

一组洁净曝光的排序读数记为 $(u,v)$。由它可得到未标记的两数 $v-u$ 与 $\min(u+v,2\pi-u-v)$，它们正是间距 $\ell=|a-b|$ 和中心 $\phi+(a+b)/2$ 到 $\pi\mathbb Z$ 距离的两倍。要使两个洁净记录的误差盒相交，对应标量至多相差 $2\eta$。因此这两数在排序后总共至多变化 $r$。两种间距若相差超过 $r$，就只能同对方的倍中心距离交换。在两次曝光中作此交换，要求 $|\ell-(J-r)|+|k-m|\le r$，其中 $k$ 是 $q$ 侧间距。特别地，$\ell=J$ 能在误差盒恰接触时匹配 $k=m$。

两边都能看过抽样再选零位时，报告可同律。令 $A=(p_2-q_2)/250>0$、$H=2\theta_1+2\theta_2$、$K_j=3\theta_1+\theta_j$。从 $p$ 到 $q$，给 $J\to m$ 配质量 $A$，给 $H\to K_5\to K_4\to K_3\to m$ 的每个配对各配 $2A$。前三个相邻差小于 $r$，$K_3\to m$ 可用上述交换。剩余质量用间距差至多 $r$ 的分位数耦合。对每对记录，选使误差盒相交的零位，再取两个洁净读数的逐项中点，即得共同报告。

若只要求 $p$ 的零位独立于四次抽样，情况就变了。$p$ 在间距 $J$ 上比 $q$ 多出质量 $A$。区间检验表明 $J$ 只能与自身或不超过 $m$ 的间距匹配。作后一种匹配时，因臂中点 $(a+b)/2$ 等概率为 $\pm(\theta_1-\theta_2)/2$，零位须落在相应的两个窄带之一。两带在模 $\pi$ 意义下以 $-m/2\mp(\theta_1-\theta_2)/2$ 为中心，半宽均为 $r/2$。若带并集的零位概率为 $s$，最多有 $\beta s$ 的质量可如此转移，其中 $\beta=p_1^3p_2/4$。对最大间距 $4\theta_1$，臂中点为零，独立性给出同样的入带概率 $s$。区间界给出 $4\theta_1-J>2r$，且 $q$ 的倾角低于 $4\theta_1-r$，排除了与较小间距的匹配。在这些带内，$p$ 的两个中心跨过折点或与之相切，到折点的距离之和为 $m$。相同间距若能匹配，$q$ 的两项距离之和至多为 $m+r$，但其倾角 $J-r>m+r$，也排除了同间距匹配。该事件贡献的未配质量为 $p_1^4s/8$。

于是总体总变差至少为 $p_1^4s/8+\max(A-\beta s,0)\ge A p_1/(2p_2)$。**区间复算（`NUM`）。** 用纵标区间传播相位，可得 $A p_1/(2p_2)>6.975697\times10^{-6}$，并核对上述耦合的剩余累计质量。下界允许 $p$ 的零位为点质量，也允许 $q$ 侧按抽样选零位。它约束总体分布，独立零位下的锐值与有限样本的判别误差仍需另行确定。[误差盒、概率下界与区间复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7384366207)

## 高度无关的相角误差与共享窗缘 {#ou-shared-edge-paired-phase-laws}

**MODEL / ARGUED / CERT。** 沿用[单次抽高的配对相位实验](#ou-prime-erasure-paired-window-phases)的圆腰路线、窗设置范围，以及一窗和三窗的高度律 $P,Q$。每份记录仍在同一抽样高度读两次相对四倍相位。这里实验室将两次斜率标定为 $+s,-s$，其中 $s\in[0.045,0.055]$，并选 $|\mu-(\gamma_1+\gamma_6)/2|\le0.001$。共同居中后，洁净相角为 $d_j\pm s(\gamma-\mu)$，其中 $d_P=-d,d_Q=d$。固定单拐终点参考取 $d=2\delta$，各臂采用随路参考取 $d=0$。在所用误差范围内，两种记录的主值相角可共同提升到实数。每路可各选可交换的加性误差对 $(E_1,E_2)$，与抽到的高度独立且 $|E_i|\le\eta$。令 $X_j$ 是 $s(\gamma-\mu)$ 等概率变号后的变量，$\Delta=\operatorname{Var}(X_P)-\operatorname{Var}(X_Q)>0$，要求 $|\operatorname{Cov}(E_1,E_2)|\le\Delta/2$。

擦去次序后，中点 $S=d_j+(E_1+E_2)/2$ 与绝对半差 $W=|X_j+Z|$ 的联合律等价于原报告，其中 $Z=(E_1-E_2)/2$。给定 $S$ 时，$Z$ 的律因可交换性而对称，故这里可用独立的公平符号定义 $X_j$。误差盒等价于 $|S-d_j|+|Z|\le\eta$，协方差等于 $\operatorname{Var}(S)-\mathbb E Z^2$。

设 $R=(\gamma_6-\gamma_1)/2$，记净谱余弦变换为 $F_j(t)=\mathbb E\cos(tX_j/s)$。在 $t=n\pi/(2R)$ 的奇数模上，两窗缘的等权余弦和因 $\cos(Rt)=0$ 而消去，只剩受控的边权失衡项与四个共同内点的贡献。对任一中点事件 $H$，观测变换分解为 $F_j(t)\mathbb E_j[1_H\cos(tZ/s)]$。奇数模约束给定中点时的差分误差支撑，$F_P$ 的三个零点则通过 $F_Q$ 在这些点的非零性约束 $\mathbb E_Q Z^2$。合并误差盒与协方差界，同分布必有 $\eta>d+18.75s$。在 $\eta\le d+18.5s$ 时，固定参考与随路参考的总体全变差分别大于 $1.23\times10^{-7}$ 与 $4.53\times10^{-7}$。这里的全变差取事件概率差绝对值的上确界。

在有理标称算例中，用八个包围区间的中心作高度，取标称窗、$s=0.05$ 及 $\mu=(\gamma_1+\gamma_6)/2$。两端原始质量在一窗为 $0.8435$、三窗为 $0.8435^3$。在边缘余弦和消去的奇数模上，四内点的余弦和若为零，模号必为 $19\cdot137143$ 的倍数。由此可用周期性加强同分布时条件差分误差的支撑下界。构造同分布时，让每路独立地从对方的 $X$ 律取 $Z$，且共用与 $Z$ 和高度独立的中点律 $S=\pm\sqrt{(\operatorname{Var}(X_P)+\operatorname{Var}(X_Q))/2}$，两值等概率。两路绝对半差由同一个卷积取绝对值得到，协方差分别为 $\Delta/2,-\Delta/2$。该构造的误差上限为 $d+sR+\sqrt{(\operatorname{Var}(X_P)+\operatorname{Var}(X_Q))/2}$，约为 $d+0.952858$ 弧度。名义标定的同分布误差下确界在 $d+(0.9407,0.95286)$ 弧度内，精确值仍待确定。[奇数模约束、三零点证书与名义卷积](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7364403886)

**共同零点的作用（ARGUED）。** 一个合成反例取 $s=1,d=0$。令两种洁净半差分别为 $\{-1,1\}$ 上的等权律与两种 $\{-2,0,2\}$ 律的卷积。后两种律依次赋权 $(1/6,2/3,1/6)$ 与 $(1/12,5/6,1/12)$。共用独立的等权中点 $S=\pm1$，两路交换这两个三点律作为差分噪声，便得到完全相同的无序报告。洁净谱的边缘半径为 $3$，差分噪声半径仅为 $2$，两个误差协方差为 $\pm1/3$。因此从共享窗缘推出差分支撑下界还要用到共同零点的条件。[有理反例与傅里叶条件](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7364403886)

## 对极热桥的观察窗与路径长度

先固定一组快门比较弧对的端点，再让同一观察窗记录连接对极点的随机路径。后者的读数取决于沿途取样的时刻。

<a id="mirror-arc-antipodal-heat-bridge-observer-window"></a>

**从南极到北极按全路径积分，若在中途打开一道观察窗，有多少路径会经过？** `MODEL` 选取可严格归一化的欧氏时间模型。在单位圆球上令 $K_t$ 为 $\partial_t K=\Delta K$ 的热核，按球面面积积分为一，令扩散从极点 $p$ 出发，经过 $2t$ 到达 $-p$。记中途点为 $z$、到 $p$ 的角距为 $\theta$、方位为 $\phi$。这是一种布朗桥。对任一中点窗口 $E$，它的通过概率是

$$
\frac{\int_E K_t(p,z)K_t(z,-p)\,dS_z}{K_{2t}(p,-p)} .
$$

取 $E=S^2$ 时热半群的拼接律使读数恰为一。它指定了中点测度和两段的权，对每个正时间都成立。扩散时间在这个模型中是外部参数。[球面割迹附近的热核与布朗桥](https://arxiv.org/abs/math/0605700)

`ARGUED` 两个核都只依赖 $\theta$，所以 $\phi$ 对任意 $t>0$ 都均匀，且与 $\theta$ 独立。保留张角 $a$ 的方位窗会精确收到 $a/(2\pi)$。赤道本身面积为零，有限时间里精确落在两条正交半径对应的赤道中点的概率为零。随着 $t\downarrow0$，经向偏差 $(\theta-\pi/2)/\sqrt t$ 却依分布趋于标准正态。因而若同时要求 $|\theta-\pi/2|\le b\sqrt t$，所留概率趋于 $(a/2\pi)\operatorname{erf}(b/\sqrt2)$（$0\le a\le2\pi,\ b\ge0$）。

具体地，在赤道的固定小邻域，两段弧均远离各自的割点，单段核的主项是 $(4\pi t)^{-1}\exp(-r^2/(4t))\sqrt{r/\sin r}$，误差为一致的相对 $O(t)$。两段取 $r=\theta,\pi-\theta$，再乘面积元 $\sin\theta\,d\theta\,d\phi$。所得主要密度正比于

$$
\sqrt{\theta(\pi-\theta)}\,e^{-\pi^2/(8t)}
\exp\!\left(-\frac{(\theta-\pi/2)^2}{2t}\right)d\theta\,d\phi .
$$

邻域外的两段距离平方和严格大于 $\pi^2/2$，紧球面上的一致短时热核对数估计使这部分指数衰减更快。归一化得到上述正态极限。保留两核的 $(4\pi t)^{-2}$、方位积分 $2\pi$ 以及纬向高斯积分，换成总时间 $s=2t$，还可读出 $K_s(p,-p)\sim(\sqrt\pi/4)s^{-3/2}e^{-\pi^2/(4s)}$。等长的最短经线填满全部方位，有限时间的概率还涵盖偏离经线的路线。若要把这项概率换成实时间相干振幅，还须另给相位动力学与观测规则。

<a id="mirror-arc-heat-bridge-hopf-window-moments"></a>

**从一极走到对极，哪一部分旋子相位能穿过观察窗？** `MODEL` 在[球面热桥](#mirror-arc-antipodal-heat-bridge-observer-window)上放入 §38.18 的霍普夫几何。取单位旋子 $(z_1,z_2)\in S^3$，球面坐标取 $x+iy=2\bar z_1z_2,\ z=|z_1|^2-|z_2|^2$。北极起始旋子为 $(1,0)$，南极参考旋子为 $(0,1)$。按标准联络 $\operatorname{Im}(\bar z_1\,dz_1+\bar z_2\,dz_2)=0$ 水平提升整条路径，对扩散路径用 Stratonovich 微分。终端旋子写成 $(0,U)$，$|U|=1$。中点的极距与方位记为 $\theta,\phi$，正时间里中点恰落在极点的概率为零。[布朗运动的水平提升与霍普夫纤维化](https://arxiv.org/abs/1602.06470)

`ARGUED` 绕极轴旋转 $\alpha$ 在旋子上可取为 $(z_1,z_2)\mapsto(z_1,e^{i\alpha}z_2)$。它固定初值、保持联络和桥的分布，同时把 $(\phi,U)$ 送到 $(\phi+\alpha,e^{i\alpha}U)$。因此 $U$ 在单位圆上均匀。写 $D=Ue^{-i\phi}$，则 $(D,\theta)$ 在这族旋转下不变。对旋转角作均匀平均，$\phi$ 与 $(D,\theta)$ 独立。任取纬度窗 $B$、方位窗 $W$ 及整数 $m$，便得到精确的观测式

$$
\mathbb E[U^m\mathbf{1}_{\theta\in B}\mathbf{1}_{\phi\in W}]
=\mathbb E[D^m\mathbf{1}_{\theta\in B}]\,\frac{1}{2\pi}\int_W e^{imv}\,dv .
$$

全方位观测消去每个 $m\ne0$ 的平均值。接受概率为正时，改取关于零对称的半圆窗，条件一阶矩等于 $(2/\pi)\mathbb E[D\mid\theta\in B]$；对四分之一圈旋转不变的方位窗只保留 $4\mid m$ 的谐波。用光滑经线校准时，水平提升是 $(\cos(s/2),e^{i\phi}\sin(s/2))$，其中 $s$ 是距北极的弧长。同一条经线在赤道分为两段，读数仍为 $D=1$。随机桥的 $\mathbb E[D^m\mid\theta\in B]$ 还取决于两段路上的输运。这个模型给出可复算的几何相位窗因子，物理探测器若要读出它还需约定相位基准。

<a id="mirror-arc-heat-bridge-rational-window-numbers"></a>

**若观察窗可用有理坐标直接划定，有限扩散时间的读数离高斯近似多远？** `MODEL` 令[对极热桥](#mirror-arc-antipodal-heat-bridge-observer-window)的每段时间为 $t$，开窗条件为 $|p\cdot z|\le h$，保留全部方位。取 $t=1/k^2,\ h=1/k$。在坐标 $x=p\cdot z$ 上这是有理阈值；它对应的角半宽为 $\arcsin h$。

`ARGUED` 记 $F_t(x)=\sum_{\ell\ge0}(2\ell+1)e^{-t\ell(\ell+1)}P_\ell(x)$，$P_\ell$ 是勒让德多项式。由两核拼接和 $dS=d\phi\,dx$，窗口概率为

$$
\Pr_t(|p\cdot z|\le h)=\frac{\int_{-h}^{h}F_t(x)F_t(-x)\,dx}{2F_{2t}(-1)}.
$$

下面的四个读数各自舍入到最近的八位小数。

| $k$ | 2 | 4 | 8 | 12 |
| --- | ---: | ---: | ---: | ---: |
| 窗口概率 | 0.73238011 | 0.69413530 | 0.68549881 | 0.68393392 |

可在 400 位球运算中按勒让德三项递推构造有限多项式 $S_L$，在 $\pm h$ 对乘积原函数求差。四列截断次数依次取 $45,45,128,288$。因 $|P_\ell|\le1$，令 $r=(2L+5)e^{-2t(L+2)}/(2L+3)<1$，则尾界为 $R=(2L+3)e^{-t(L+1)(L+2)}/(1-r)$。设 $M$ 为前 $L+1$ 项正系数之和，分子误差至多为 $2hR(2M+R)$；分母在 $2t$ 用同法估计并乘二。

以 $b>0$ 固定，取 $h=b\sqrt t$，令 $\varphi$ 为标准正态密度。还可算出首个偏差：

$$
\Pr_t(|p\cdot z|\le b\sqrt t)
=\operatorname{erf}(b/\sqrt2)+2b\varphi(b)\left(\frac{b^2}{6}+\frac2{\pi^2}\right)t+O_b(t^2).
$$

事实上，归一化纬度 $s=(\theta-\pi/2)/\sqrt t$ 的密度含有因子 $\sqrt{\theta(\pi-\theta)}=(\pi/2)(1-2ts^2/\pi^2+O(t^2s^4))$。单段热核的下一项系数在赤道邻域光滑，两段系数之和关于赤道对称，其常数部分除以总质量时抵消，变化部分只从 $t^2s^2$ 起算。归一化后的一阶相对密度修正为 $2(1-s^2)t/\pi^2$；高斯尾和热核在赤道外的指数界允许逐项积分。带宽的端点另给出 $\arcsin(b\sqrt t)/\sqrt t=b+b^3t/6+O_b(t^2)$，两项合起来便得上式。

<a id="mirror-arc-heat-bridge-linear-sum-condition"></a>

**同一个[对极点热传播读数](#mirror-arc-antipodal-heat-bridge-observer-window)，换用不同的线性展开会放大多少计算误差？** `MODEL` 取总扩散时间 $s>0$。对一个绝对收敛且和非零的实级数 $\sum_j a_j$，假设每一项有独立可选、相对幅度至多 $\epsilon$ 的误差。最坏相对输出误差恰为 $\epsilon\sum_j|a_j|/|\sum_j a_j|$，选取误差使各项的加性改动同号即可取等。这刻画计算中逐项舍入或标定误差。物理制备若使各项误差相关，需要采用相应的误差模型。

`ARGUED` 球谐给出的反极点热核与它的泊松对偶展开为

$$
\begin{aligned}
K_s(p,-p)&=\frac1{4\pi}\sum_{\ell\ge0}(2\ell+1)(-1)^\ell e^{-s\ell(\ell+1)}\\
&=\frac{\sqrt\pi\,e^{s/4}}{4s^{3/2}}
  \sum_{j\ge0}(-1)^j(2j+1)e^{-(2j+1)^2\pi^2/(4s)} .
\end{aligned}
$$

第一式使用球谐重数 $2\ell+1$ 与对径奇偶性。为核对第二式，对半整格定义 $\Theta(t)=\sum_{n\in\mathbb Z}e^{-s(n+1/2)^2}e^{i(n+1/2)t}$。左边谱和等于 $-e^{s/4}\Theta'(\pi)/(4\pi)$。泊松求和给出 $\Theta(t)=\sqrt{\pi/s}\sum_{k\in\mathbb Z}(-1)^k e^{-(t-2\pi k)^2/(4s)}$。在 $\pi$ 求导，令 $k=-j$ 与 $k=1+j$ 配对，就得到第二行。两式在所有 $s>0$ 计算同一个数。

在第一式把各项取绝对值就得到同点热核 $K_s(p,p)\sim1/(4\pi s)$。因此短时逐项误差的放大倍数为

$$
\frac{K_s(p,p)}{K_s(p,-p)}\sim\frac{\sqrt s}{\pi^{3/2}}e^{\pi^2/(4s)} .
$$

在第二式去掉公共前因子后，第二项的模只占首项的 $3e^{-2\pi^2/s}$，后面从 $5e^{-6\pi^2/s}$ 开始。该展开的放大倍数因而为 $1+6e^{-2\pi^2/s}+O(e^{-4\pi^2/s})$，这里把公共因子视为准确。取 $s=1/5$，热核约为 $0.0000228450053$，第一种逐项读数的放大倍数约为 $18626$。传播时间、端点和核完全相同，误差的区别来自仪器独立扰动的是哪些项。

<a id="mirror-arc-heat-bridge-tilted-endpoint-window"></a>

**对极点附近，两条不同经线要到什么尺度才开始给出不同的路径权重？** `MODEL` 在[球面热桥实验](#mirror-arc-antipodal-heat-bridge-observer-window)中把起点固定在北极 $p$。终点从南极沿 $\phi=0$ 的经线向北偏移角度 $\delta=\kappa t$，$\kappa\ge0$ 固定，两段扩散时间仍各为 $t$。中点 $z$ 沿用以北极为参照的 $\theta,\phi$，此处实际改变了终点位置。保持两极不动、只转动方位刻度，会保持原有的均匀方位概率。

`ARGUED` 当 $t\downarrow0$ 时，中点变量 $s=(\theta-\pi/2)/\sqrt t$ 与 $\phi$ 联合趋于两个独立变量。$s$ 为标准正态，$\phi$ 在 $[0,2\pi)$ 上的密度为

$$
\frac{\exp(h\cos\phi)}{\int_0^{2\pi}\exp(h\cos v)\,dv},\qquad h=\pi\kappa/4.
$$

为推导此式，第二段角长 $r$ 满足 $\cos r=-\cos\theta\cos\delta+\sin\theta\sin\delta\cos\phi$。在赤道固定小邻域，$r=\pi-\theta-\delta\cos\phi+O(\delta^2)$，误差对 $\theta,\phi$ 一致。与对极实验相比，两段核乘积的指数多出 $(\pi-\theta)\delta\cos\phi/(2t)+O(\delta^2/t)$；面积和两段的局部体积因子之比趋于一。代入 $\theta=\pi/2+\sqrt t\,s$，在有界的 $s$ 上便得到 $h\cos\phi$。在整个赤道邻域内，指数变化一致有界，故原实验的高斯尾界仍可用于积分。邻域外的作用量间隙在小偏移下仍为正。归一化即得所称联合分布。

对等宽且很窄的正向与背向方位窗，先取此短时极限再将窗宽缩至零，则两窗口概率之比趋于 $e^{2h}$。例如取 $\delta=(2\log3/\pi)t$，比值为三，而纬向波动尺度仍是 $\sqrt t$。它给出两个可分开读的尺度：终点改动 $O(t)$ 已能显著改变方位权重，热桥中点离开赤道的典型角距是 $O(\sqrt t)$。

<a id="mirror-arc-heat-bridge-mesh-clock-and-length"></a>

**总时长相同，把每一段再从中间切开时，路径的长度会读成多少？** `MODEL` 在[两极间的热桥](#mirror-arc-antipodal-heat-bridge-observer-window)上固定总扩散时间 $T$，取 $N=2^k$ 个等时段，$\delta=T/N$。在相邻记录点间测三维弦长 $d_j=|X_{j\delta}-X_{(j-1)\delta}|$，记 $L_N=\sum_j d_j$ 和 $V_N=\sum_j d_j^2$。单位球上生成元取 $\Delta$。按热半群逐次拼接时，所有分割给出同一端点核。

`ARGUED` 这两个量沿二分细化几乎必然满足

$$
\frac{L_N}{\sqrt N}\longrightarrow\sqrt{\pi T},\qquad V_N\longrightarrow4T .
$$

先看不固定终点的球面扩散。由球面对称性，每步弦长的条件分布与步前位置无关，因而相同时间步的标量弦长独立同分布。令 $D$ 为一步弦长，$z=1-D^2/2$。一、二阶球谐热衰减给出 $\mathbb Ez=e^{-2\delta}$ 及 $\mathbb Ez^2=(1+2e^{-6\delta})/3$。于是 $\mathbb ED^2=4\delta+O(\delta^2)$、$\mathbb ED^4=O(\delta^2)$。小时间切平面高斯极限的两个坐标各有方差 $2$（位移除以 $\sqrt\delta$），故 $\mathbb ED/\sqrt\delta\to\sqrt\pi$，由二阶矩界可取均值。两个和按上式归一化后方差均为 $O_T(1/N)$；沿 $N=2^k$ 应用切比雪夫不等式和 Borel–Cantelli 即得极限。桥的前半段对从首极出发的扩散绝对连续，后半段反向时对从末极出发的扩散同样如此，将两段相加即可。[球面布朗运动的投影与扩散方程](https://arxiv.org/abs/1806.00266)

作为同一时长的校准，匀速经线有 $d_j=2\sin(\pi/(2N))$，给出 $L_N\to\pi,\ V_N\to0$。热桥的曲线长几乎必然无穷，平方位移和却有固定读数 $4T$。因此，在这个紧致模型上，“一次传播等于经中点积分后拼接两次传播”确有精确含义；比较几何长度或物理钟速需要另行指定测量量。

<a id="固定快门的分离损失"></a>

<a id="固定时刻的快门观测与扩散桥"></a>

固定观测时刻，依次比较穿过窗口的概率、沿途输运的相位和返回标架的定向。三种实验各自记录一个可读量。

## 中点与双窗口的通过概率

<a id="mirror-arc-heat-bridge-two-observer-cuts"></a>

**在同一路径上连续打开两道八分体方位窗，第二次切割仍像一次独立抽样吗？** `MODEL` 在[对极热桥](#mirror-arc-antipodal-heat-bridge-observer-window)中取起点为北极、终点为南极，令总扩散时间为 $T$，生成元为 $\Delta$，在预设时刻 $\lambda T,\mu T$ 取样，$0<\lambda<\mu<1$。以北极为原点，两次读数为 $(\theta_1,\phi_1),(\theta_2,\phi_2)$。取 $x=0$ 和 $y=0$ 两道经面，接受 $x,y$ 同为正的方位，容许 $z$ 任一符号。这样构成宽 $\pi/2$ 的共同窗。[§30.7 的三道切面](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md?plain=1#L39-L46)热半群给出中间两点的联合密度，正比于三段热核的乘积。整体绕极轴的转动使 $\phi_1$ 精确均匀，且与两极距及相对方位 $\Delta\phi=\arg e^{i(\phi_2-\phi_1)}$ 独立。

`ARGUED` 写 $a=\pi\lambda,\ b=\pi\mu$。当 $T\downarrow0$，两点集中到同一匀速极间经线，分别在极距 $a,b$ 附近。具体地，把 $\theta_1-a,\theta_2-b,\Delta\phi$ 均除以 $\sqrt T$，所得极限是中心高斯。前两个读数在 $u,v\in\{\lambda,\mu\}$ 的协方差为 $2(\min(u,v)-uv)$；第三个与前两个独立，方差为

$$
\frac{2}{\pi}\bigl(\cot a-\cot b\bigr).
$$

为核对常数，中段距离 $r$ 满足 $\cos r=\cos(\theta_2-\theta_1)-\sin\theta_1\sin\theta_2(1-\cos\Delta\phi)$。故 $r^2$ 中相对角的二阶系数为 $(b-a)\sin a\sin b/\sin(b-a)$。乘以中段指数系数 $1/[4T(\mu-\lambda)]$ 即得所列方差。极距偏差写成 $\sqrt T\,x,\sqrt T\,y$ 时，三段能量合计的二次项为 $[x^2/\lambda+(y-x)^2/(\mu-\lambda)+y^2/(1-\mu)]/4$，也给出上述协方差。三段短弧均避开割迹，热核前因子在管状邻域光滑；偏离极小经线族的闭集有正能隙，从而这些局部展开决定归一化后的极限。

例如取 $\lambda=1/3,\ \mu=2/3$，缩放后的相对方位 $\Delta\phi/\sqrt T$ 的极限方差为 $4/(\pi\sqrt3)$。两窗都接受同一四分之一方位时，两次都通过的概率趋于 $1/4$。若两次分别在独立制备的热桥上读取，则乘积概率对任意 $T>0$ 都是 $1/16$。这个实验读出的是两次切割之间保留的路径方位记忆。

## 固定时刻的霍普夫相位

<a id="mirror-arc-heat-bridge-hopf-equator-charge"></a>

**在赤道给定中点方位后，从一极到赤道、再从赤道到对极，随机输运保留多少旋子相位？** `MODEL` 沿用[南北极的霍普夫输运](#mirror-arc-heat-bridge-hopf-window-moments)。令 $F_m(t,\theta)$ 为给定中点时相对经线相位 $D$ 的 $m$ 阶矩，条件值取热核密度给出的连续版本，$0<\theta<\pi$。两段各用扩散时间 $t$，生成元为单位球上的 $\Delta$。北极经线截面的联络为 $A_N=\sin^2(\theta/2)\,d\phi$。将水平热算子限制到纤维频率 $m$，在从北极出发的轴对称核上得到径向算子

$$
L_m=\partial_\theta^2+\cot\theta\,\partial_\theta-\frac{m^2}{4}\tan^2(\theta/2).
$$

记 $k_m(t,r)$ 为这个算子从北极发出的面积热核，$k_0$ 为普通球面热核。在南极规中反向读出第二段，势相同，距离为 $\pi-\theta$。中点规变换的经线因子已由 $D=Ue^{-i\phi}$ 扣除。两段给定中点后独立，且径向核为实数，所以

$$
F_m(t,\theta)=
\frac{k_m(t,\theta) k_m(t,\pi-\theta)}{k_0(t,\theta)k_0(t,\pi-\theta)}.
$$

Feynman–Kac 公式把每段核比写成沿桥的正权平均，权等于杀灭势积分的负指数。$m\ne0$ 时每段在正时间都给出严格介于零与一的因子。

`ARGUED` 从一极到赤道的最短弧唯一。热核输运展开中，核比的一阶损失等于 $t$ 乘以沿匀速短弧的平均势。一般极距 $r<\pi$ 时，这个平均是 $\frac{m^2}{4}\int_0^1\tan^2(ur/2)\,du=\frac{m^2}{4}(2\tan(r/2)/r-1)$。取 $r=\pi/2$ 并拼接两段，得到固定 $m$ 下

$$
F_m(t,\pi/2)=1-\frac{m^2}{2}\left(\frac4\pi-1\right)t+O_m(t^2).
$$

可从磁单极球谐谱复算。令 $a=|m|$，从北极的第 $n$ 项为

$$
\frac{2n+a+1}{4\pi}e^{-t[n(n+a+1)+a/2]}\cos^a(r/2)P_n^{(0,a)}(\cos r),
$$

其中 $P_n^{(0,a)}(1)=1$。在 $t=1/16$，赤道一、二阶矩分别约为 $0.99091274546$、$0.96415585159$。对同一对极点、赤道中点和两段时长，用光滑匀速经线制备则 $D=1$，故两阶矩都等于一。在模型中，任一阶矩的系综平均都可以区分两种制备。若要用仪器作此区分，需要共同的相位参考和相敏探测方案；若还要将其解释为钟的读数，则要给出时钟动力学。[单极球谐的构造](https://www.sciencedirect.com/science/article/pii/0550321376901437)

<a id="mirror-arc-heat-bridge-hopf-random-variance"></a>

**已固定赤道中点，能给两段随机弧的相位指定一个固定的噪声方差吗？** `ARGUED` 对[赤道读数](#mirror-arc-heat-bridge-hopf-equator-charge)，从各自极点看两段桥，把第二段反向。记独立的极距路径为 $r_1(s),r_2(s)$，$0\le s\le t$。令

$$
Q=\frac14\sum_{j=1}^2\int_0^t\tan^2(r_j(s)/2)\,ds .
$$

每段从其自身极点到给定的赤道点，几乎必然避开其对极，因此连续路径上的 $Q$ 有限。径向 Feynman–Kac 公式给出所有整数阶的 $F_m=\mathbb E e^{-m^2Q}$。若 $Z$ 是与 $Q$ 独立的标准正态，则 $\exp(i\sqrt{2Q}\,Z)$ 与相对经线相位 $D$ 在圆上有相同的每个傅里叶系数，因此同分布。

正时间内，贴近匀速经线和在较大极距停留一段的两类连续路径都有正概率邻域。两类路径均可远离对极，并可选到 $Q$ 的取值区间不相交。于是 $e^{-Q}$ 有非零离散度。对其四次方用严格的 Jensen 不等式，得 $F_1^4<F_2<F_1$。例如 $t=1/16$ 时 $F_2-F_1^4\approx0.00001239539$。一个固定方差的卷绕高斯会给出 $F_2=F_1^4$，故可用两个谐波检出沿途的变化。

在 $t\downarrow0$ 时，每一段的端点避开割迹，按 $u=s/t$ 缩放的桥集中到唯一匀速短弧 $r_j(tu)=\pi u/2+o_{\mathbb P}(1)$，误差在 $[0,1]$ 上一致。故 $2Q/t$ 依概率趋于 $\int_0^1\tan^2(\pi u/4)\,du=4/\pi-1$。用上述同分布表达式，$D$ 的主幅角除以 $\sqrt{t}$ 依分布趋于方差 $4/\pi-1$ 的中心正态。这个缩放给出了同一端点、时长和观察切片下的输运相位精度。[割迹以外的条件扩散路径集中](https://arxiv.org/abs/1505.03464)

<a id="ou-four-shutters-fitted-clock"></a>

**时钟可拟合时的四快门读数（实际零点纵坐标，`MODEL / ARGUED`）。** 取从低到高的前十五个互异正纵坐标 $\gamma_j$。由经典 RH [@thm-ou-ch03-imported-rh]，对应零点为 $\rho_j=1/2+i\gamma_j$。假设这些纵坐标均落在以表列值为中心、半径为 $3\times10^{-9}$ 的区间内。在圆腰面上取腿长角为 $(\pi/8,\pi/2,\pi/8)$ 的两次直角转弯路线，两条外腿在中腿所在大圆的同侧。以恒速行进，每次快门用短径向弧闭合已走过的路径。哈密顿点击器取地址 $0$、安装 $1$。[腰面路线](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [哈密顿点击器](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-native-ordered-midpoint)

把全程用时归一到 $[0,1]$。记 $w_j=(\gamma_j^2+1/4)^{-1}$、$z_j=(\rho_j-1)/\rho_j$、$c=1/6$、$s_j=c(1-w_j/w_1)$。在第 $i=1,7,11,15$ 档，纵坐标 $j$ 对应的快门输入为 $c+1/2500+s_i-s_j$。每种制备在各档共用一个递增的 $C^3$ 时钟 $T$。它固定 $0,c,1$，且 $1/2\le T'\le3/2$、$|T''|,|T'''|\le1$。每对副本抽取同一个纵坐标，给定该纵坐标后独立点击。记录保留两个档位，即使两者相同，纵坐标和实际快门时刻不进入记录。

先取 $p_j=1/15$、$T(t)=t$。第 $2$ 至第 $6$ 个纵坐标都只能在后三档触发点击。在这五个点上令 $b_j=1/\prod_{\ell\ne j}(w_j-w_\ell)$，把 $p_j$ 改变 $10^{-30}b_j/\max_\ell|b_\ell|$，其中乘积与最大值都只取这五个点。其余权重固定。插值保证总权重和一至三阶矩不变，所以 $n=2,3,4$ 的核 $|\sum_{k=0}^{n-1}z_j^k|^2$ 的均值相同。$n=5$ 的核是 $w_j$ 的四次首一多项式，其均值增加 $10^{-30}/\max_\ell|b_\ell|$。

把这五个点的条件点击率表逐列乘以对应权重的平方根。两组权重的平方根向量等长。用同一个正交变换作用于加权后的各行和原平方根向量，使原向量变为新的平方根向量。行之间的内积给出成对成功率，各行与平方根向量的内积给出边缘点击率。再逐列除以新的权重平方根，得到所需的条件点击率。这五个点的十五个可点击输入时刻彼此相距大于 $3.8\times10^{-6}$，与其余可点击输入时刻的距离也大于这个数。在这些时刻附近，点击率随转弯后经过的时间严格增加。在半径为 $10^{-6}$ 的小区间内对时钟作 $C^3$ 扰动，就能在导数限值内实现这十五个条件点击率。因此，不同制备给出完全相同的四项边缘点击率和十组双比特记录分布。[推导、零点输入与独立复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353839027)

<a id="ou-two-veto-filter-settings"></a>

**两档保留否决滤波（模型算例，`MODEL / ARGUED / CERT`）。** 从单位球的北极 $e_3$ 出发，取共同终点 $v=(12/25,3/5,16/25)$。一路沿最短大圆弧直达。另一路先到 $(3/5,0,4/5)$，再沿 $e_2$ 方向转入等长的第二条大圆弧。两段弧在转角处正交。到达时仪器用终点处的单位切向 $T$ 定出记忆窗 $\operatorname{span}(v,T)$，并沿 $n=e_3$ 探测。其窗外份额 $\ell=1-(n\cdot v)^2-(n\cdot T)^2$ 在直达路线为 $0$，在两段路线为 $9/25$。

遍历互异正纵坐标，按概率 $\mu_j/(CX_j)$ 抽取 $X_j=\gamma_j^2$，其中 $\mu_j$ 为解析重数、$C=\sum_j\mu_j/X_j$。经典 RH [@thm-ou-ch03-imported-rh] 给出计算所用的临界线零点谱。假定首个正纵坐标对应单零点，且该纵坐标在 $14.134725142\pm3\times10^{-9}$ 内。令 $q_u(X)=X/(X+u)$，用窗外份额标定第一臂的平方带宽 $p=1+199\ell$。存活时第一臂以概率 $q_{gp}(X)$ 点击，增益 $g\in[1/2,2]$，首个高度的存活概率至少为 $1/2$。样本若被否决，记录器按同一次尝试的高度 $X$ 以概率 $q_u(X)$ 保留该否决。取两档 $u=k,rk$，其中 $9\le k\le d=908/25$、$1.98\le r\le2.02$。两路可分别拟合 $k,r$，但每一路切换档位时须保持其按高度给定的存活率与增益。

仪器只报告两档比例。每档以尝试总数为分母，记第一臂点击或否决获保留的比例为 $P_u$。组合分数 $(7P_k-3P_{rk})/4$ 保留第一臂的响应，将否决项的响应换成 $L_{k,r}=(7q_k-3q_{rk})/4$。逐点有 $q_d\le L_{k,r}\le q_2$。因此，两路分数最接近的极端都只让首个高度的一半样本存活，有效第一臂带宽分别取 $2$ 和 $d$。$L_{k,r}$ 随 $k$ 下降、随 $r$ 上升，直达路线的最小分数取在 $(k,r)=(d,1.98)$，两段路线的最大分数取在 $(9,2.02)$。

全谱区间计算给出直达路线的分数高于 $0.98518$，两段路线低于 $0.98077$。每档读数的绝对误差至多为 $0.00085$ 时，分数误差至多为 $0.002125$，用 $0.983$ 仍可判别。只读第一档时，两路可以拟合出相同的比例。[滤波推导与全谱区间复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298197036)

## 五次带安装标签的曝光区分门控时间反演 {#ou-waist-terminal-gate-time-reversal}

`MODEL / ARGUED` 两条等时路线到达后保持末端标架，旋子分别为 $q_1=(745+144i)/\sqrt{575761}$、$q_2=(756+65i)/\sqrt{575761}$。由首对共轭零点 $1/2\pm i\gamma_1$ 制备一轮共用的公平符号 $\sigma$，校准去除起始凯莱因子，在时刻 $x$ 右乘 $e^{i\sigma\gamma_1 x}$。这次抽样与门控制器独立。[有理末端旋子](appendix-g-waist-spin-calibration.md) · [经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [凯莱判据](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) · [首枚正纵标](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

在名义时刻零之前至少 $0.002$ 个时间单位，两条路线均已到达，保持末端标架，六态门控制器也已按均匀平稳律启动。门址符号为 $f=(1,1,1,-1,-1,-1)$。令 $P$ 为取均值的投影，$D$ 为逐项乘 $f$，另取 $b=(1,-1,0,1,-1,0)$、$c=(1,1,-2,1,1,-2)$。在正交基 $(1,f,b,c,Db,Dc)$ 上令 $Nf=b$、$Nc=f+Db$、$N(Db)=Dc$，其余基向量送到零。一转用生成元 $L=-2(I-P)+N/2$，两转用平稳反向生成元 $L^{\mathsf T}$。两者行和、列和均为零，最小非对角速率为 $1/24$。在滞后 $s$ 下，从符号 $a$ 到 $a'$ 的二时刻条件概率是 $(1+aa'e^{-2s})/2$。这张表随滞后按半群复合，同一符号下的不同隐状态却有不同的离址速率。

在均值为零的子空间上，$S_s=e^{sL}=e^{-2s}(I+sN/2+s^2N^2/8)$。用均匀内积把地址乘积矩写成在各段 $S_s$ 之间插入 $D$。三阶矩为零，四阶矩在间隙 $(s,t,r)$ 下为 $e^{-2(s+r)}+str\,e^{-2(s+t+r)}/8$。这些矩及一、二阶矩都在间隙反序下不变。五阶正向矩只剩 $N^2c$ 中沿 $Dc$ 的项，减去反向矩后得到

$$
\Delta_5(s,t,r,d)=e^{-2(s+t+r+d)}strd(t-r)/64.
$$

把 $q_1,q_2$ 的和归一化为 $m$，两路相对 $m$ 的旋子角为 $\pm\delta$，且 $\cos^2\delta=361/362$。以 $\ell=(1-i-j-k)/2$ 定义 $G(z)=\ell z\bar\ell$。正门址用 $G(z)$，负门址用 $G(z(-k))$。每次独立抽取并保留公平安装标签 $M$，$-1$ 对应 $G(m)$ 的射线，$+1$ 对应 $G(mk)$。给定隐状态路径、相位和安装，点击 $B$ 相互独立，平方内积 $u$ 的点击概率为 $H(u)=8(1-u)(1+4u)/15$。相对角为 $\theta$ 时，两个门址在两种安装上的响应是 $(H(\cos^2\theta),H(0))$ 及其交换。交换路线并反转 $\sigma$ 使相对角取反，故给定门址的标称读数核相同。对安装取平均又消去门址，因此擦去 $M$ 后，任意长度的标称点击律都相同。

带标签的记录则由所有子集的门址乘积矩决定，因此任意预先给定的标称排程至多四次时同分布。取 $T=\pi/\gamma_1$ 和时刻 $(0,2,7,8,10)T$。此时 $M(2B-1)$ 的条件均值为 $f[H(0)-H(361/362)]$。前四阶矩全相同，五拍的全乘积对比是 $[H(0)-H(361/362)]^5\Delta_5(2T,5T,T,2T)$，其中 $\Delta_5=(5/4)T^5 e^{-20T}$。带标签记录的总变差恰为该对比的一半。`NUM` 其值约为 $1.60148\times10^{-7}$。[门控矩与标称记录的计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7352488348)

`NUM` 两路各可有至多 $0.004$ 时间单位的固定相位钟原点误差、每拍至多 $0.002$ 时间单位的时间戳误差和 $0.002$ 弧度的相位脉冲误差。时间戳偏移实际查询控制器的时刻，也进入相位。原点和脉冲只进入相位。误差联合地独立于制备抽样。每个间隙至多变动 $0.004$，首末时间戳之差也至多变动 $0.004$。用这两个界分别包围正反向五阶矩，并取 $Y=M(2B-1)$、$Z=16/15-2B$。同一读头 $\prod Y-\tau\prod Z$（$\tau=5.7\times10^{-6}$）从两路五阶矩中减去同一个阈值，乘上各自的正相位增益。用 $H(0)-H(\cos^2\theta)>12/25$ 与读头绝对值上界 $1+\tau(16/15)^5$，区间计算给出两条扰动后记录律的总变差大于 $9.32\times10^{-8}$。[计时与脉冲误差的区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7352488348)

## 半周期曝光如何保留零点标记与相位的相关？ {#ou-half-aperture-signed-zero-tags}

半周期窗能在有限高度上精确消去非零偶次谐波（`MODEL / ARGUED`，数值界 `CERT`）。在圆腰球面上取一次直角转弯的路线 $(3\pi/8,3\pi/8)$，以及两次同向直角转弯的路线 $(\pi/8,\pi/2,\pi/8)$，用保定向旋转使有序端点重合。取 $s=\sin(\pi/8)$，沿共同的较短测地线闭合后，相对于读出轴的有向球面超额分别为 $E_1=2\arctan((1-s)/(1+s))$、$E_2=2\arctan s$，均为正。在超静态模型中同步出发，以相同的恒定亚光速行进，转弯不驻留。两路的历时相同，沿途平行传输同一初始指针后，其子午线法向与正交补的平方份额也相同。令 $H=2^{64}$、$c=3H/2$，在 $(H,2H]$ 上按解析重数乘以 $2-4|\gamma-c|/H$ 抽取 $\zeta$ 的正零点纵坐标。引入的临界线定理给出相应的零点 $1/2+i\gamma$。$\gamma\le c$ 时标记 $B=-1$，其余标记 $B=1$。置 $\lambda=\log2+4\pi/H$、$v=\lambda\gamma-4\pi c/H-\arccos(1/3)$、$\alpha=12\Delta-1.305574$，其中 $\Delta=E_1-E_2$。[分倍频程的快门计算](appendix-a-window-cutoffs-and-path-memory.md#ou-app-height-dependent-fejer-shutters) · [腰部路线的平行传输](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [经典 RH 定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

令一次与两次转弯分别对应 $r=1,-1$。在统一标定的读出轴上，单位相位为 $e^{i(v+r\alpha)}U$，独立因子 $U$ 以 $19/20$ 的概率取 $1$，否则在圆上均匀抽取。高度网格间隔为 $\pi/\lambda$，独立均匀的网格原点使中点相位误差 $J$ 在 $[-\pi/2,\pi/2]$ 上均匀。标签编辑器读取 $B$ 与 $v+r\alpha+\delta_r+J+G$ 模 $2\pi$ 的值，其中 $G$ 是独立的中心高斯噪声，标准差 $\sigma\ge0.04$ 弧度，且 $|\delta_+-\delta_-|\le0.02$ 弧度。网格误差与高斯噪声只进入编辑器用来决定是否翻标的输入。标记加权的实部来自分析器实际读取的 $e^{i(v+r\alpha)}U$。两路共用任意可测的翻标概率规则，给定编辑器输入时翻标随机性独立于 $U$。每路翻标概率至多 $2\times10^{-6}$，随后反转相位的概率至多 $10^{-8}$，标量报告误差的绝对值至多 $5\times10^{-7}$。在每个标签内，编辑器输入密度偏离均匀密度的部分只用奇次谱矩。乘以余弦后，两路核差的非常数模只用偶次谱矩，常数模由一次谱矩控制。书面陆道界的常数 $400$ 给出前 $78$ 阶的矩界。对相隔两阶的 $40$ 个频率，Gram 矩阵只需这些界中的偶次项。由此算得，编辑后的标签与相位实部之积的总体均值，计入报告误差后，一次转弯比两次转弯至少高 $2.33\times10^{-10}$。实际抽样还需另计估计误差。[核差、截断界与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7377407282)

<a id="ou-shared-detuning-box-tent-moments"></a>

**共用失谐下矩形窗与三角窗的奇次矩（`MODEL / ARGUED`，有理界 `CERT`）。** 沿用上面的等时路线及标架。用分析角 $0$ 与 $\pi/8$ 的带标签读数恢复端点的四倍相位，用两路输运的中点为参考。在相干端点相位比 $Q$ 的标定中，约定增益三，两路偏置等幅反向，幅值为 $0.652787$。取平方 $Q^2$ 与共同钟相位因子合成干净读数，故路线相位偏置的幅值为$\alpha=12(E_1-E_2)-1.305574$，有 $0.000473<\alpha<0.000474$。这次高度带仍为 $(H,2H]$，$H=2^{64}$，$c=3H/2$。以解析重数乘以矩形权 $w_B=1$ 或三角权 $w_T=2-4|\gamma-c|/H$ 抽取正零点。两路共用 $z=4\pi+\delta$，令 $x=2e^{z/H}$、$W=e^{i\gamma\log x-izc/H}$。两路干净的登记相位为 $Y_r=e^{ir\alpha}WU$，$r=1,-1$，其中 $U$ 独立于纵坐标，以 $A=19/20$ 的概率取 $1$，以 $1/20$ 的概率在单位圆上均匀分布。路线与窗形都共用这个完整噪声律。

每条记录另有一个独立公平的导频符号 $G$，两个导频起初均等于 $G$。在总体层面，容许每路各自选定恰占 $q=10^{-8}$ 的记录，将干净状态相同而导频符号相反的记录配对，交换一对中的第二个导频。登记相位 $V=Y_r\overline{A_1}A_0$ 在被选记录上由 $Y_r$ 变为 $-Y_r$，两个导频的各自边缘律保持不变。读数只保留复总体矩，隐去高度、导频、交换及均匀成分的标签。每一矩在每路有模长至多 $5\times10^{-8}$ 的加性报告误差。

令 $Z=\sum_{\gamma}m_\gamma w(\gamma)$、$M_j=\mathbb E[W^j]$。由 [@thm-ou-ch03-imported-rh] 及[带符号的陆道估计](appendix-c.md#尖截断的陆道和)，对 $j=1,2,3$，最近的素数幂为 $2^j$。对右闭的累积和余项 $R(t)$ 作分部求和，窗误差为 $w(2H)R(2H)-w(H)R(H)-\int_H^{2H}w'(t)R(t)\,dt$。矩形保留上沿、排除下沿，三角窗两沿权重为零。两种窗的高度积分均为 $H$，未筛选正零点的[显式计数界](https://doi.org/10.1016/j.jnt.2021.06.032) 给出 $6.76H-64<Z<6.89H+64$。陆道前缀除以 $\sqrt{x^j}$ 后的统一误差小于 $E=2.3\times10^{10}$，从而

$$
\left|M_j+\frac{H\log2}{2\pi x^{j/2}Z}P_w(jz)\right|
\le\frac{k_w E}{Z},
$$

其中 $k_B=2,\ k_T=4$，$P_B(t)=\operatorname{sinc}(t/2)$、$P_T(t)=\operatorname{sinc}^2(t/4)$，$\operatorname{sinc}(0)=1$。这两个峰形在 $4\pi$ 处分别有一阶与二阶零点。

干净的第 $j$ 矩为 $Ae^{ijr\alpha}M_j$。交换影响每个奇次矩至多 $2q$，偶次矩则保持不变。当 $1/5\le\delta\le3/10$，矩形的 $P_B(z)\ge\sin(1/10)/(z/2)$，故一阶矩的报告间距下界 $2A\sin\alpha\,|M_1|-4q-10^{-7}$ 大于 $1.49\times10^{-8}$。三角窗的 $P_T(jz)\le(\delta/z)^2$，使奇次矩更容易被配对交换抵消。

精确的同读需要用同一次选取同时校正两个矩。在均匀成分中，给定高度的 $Y_r$ 仍为均匀相位。令 $S=A\sum_{j=1,3}|\sin(j\alpha)M_j|$。相对于圆上的归一化 Haar 测度，以带总质量 $q$ 的选取子密度

$$
f_r(v)=q+2\Re\sum_{j=1,3}c_{r,j}\bar v^j,
\qquad c_{r,j}=\frac{irA\sin(j\alpha)M_j}{2}
$$

选取记录（条件概率为 $f_r(v)/(1-A)$，与导频符号无关）。若 $S\le q$ 且 $2q\le1-A$，则 $0\le q-S\le f_r\le q+S\le1-A$。Haar 正交性给被选子密度的第 $j$ 矩为 $c_{r,j}$，变号交换将总体矩改动 $-2c_{r,j}$。交换后的两个奇次矩恰为 $A\cos(j\alpha)M_j$，于是两路精确同读。在上述外侧失谐带，三角窗的 $S<7.47\times10^{-9}$。在靠近零点的 $0\le\delta\le1/125$ 内，两种窗都满足 $S<8.35\times10^{-9}$，也都可同读。

外侧带的三角窗仍有未加报告误差的二阶矩间距 $2A\sin(2\alpha)|M_2|$，大于 $3.38\times10^{-9}$ 且小于 $10^{-8}$。两个报告误差圆盘可以相交，故即使同时读取一、二、三阶矩仍可共报。这个结论涉及固定失谐的总体矩。样本估计还需误差保证，奇次矩同读本身也不决定完整相位分布。[矩形与三角窗的界及配对构造](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370742225)

### 四面体安装下的折叠相位点击 {#ou-tetrahedral-folded-phase-clicks}

**折叠相位算例（MODEL / ARGUED / CERT）。** 腰部的单次与两次直角接合路线端点相同，也有相同的长度和时钟曲线。在配准截面上，两路平行输运分别旋转 $-J$ 和 $0$。固定共同法向 $e_3$ 后，把 $(3e_1+4e_3)/5$ 输运至终点，两路沿 $e_3$ 和垂直于 $e_3$ 的平方分量均为 $(16/25,9/25)$。现在另加共用的标定旋转和复位，制备以下两个探测门。[等时腰部路线与截面输运](appendix-a-arc-body-transport.md#ou-body-equal-clock-rate-geodesics)

两门转角的余弦均为 $-7/8$。取三个坐标为正的单位向量 $a$，其坐标平方依次为 $1/3-1/1000,1/3,1/3+1/1000$。两门的轴 $b$ 依次为 $a$ 和 $(a_2,a_1,-a_3)$，分析轴固定为 $a$。每次独立均匀抽取十二个正四面体转动之一 $M$，只转动门轴，随后擦去安装标签。由 Rodrigues 公式，平方读数为 $Q=((15(a\cdot Mb)^2-7)/8)^2$。加上独立的中心高斯抖动 $tW$ 后，记录折叠相位 $Z=\arccos(\cos(\arccos(2Q-1)+tW))$。由经典 RH [@thm-ou-ch03-imported-rh] 取临界线上的前两个正纵标，设 $t=(39\gamma_2-58\gamma_1)/3$。每路的 $W$ 方差 $v$ 在重复期间固定，可分别取值，只要求 $e^{-198^2t^2v/2}\ge17/20$。[前两个正纵标的素数幂证书](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

仪器在相位报告不超过 $0.0016$ 弧度时记一次点击，每次报告的绝对误差可达 $0.00005$ 弧度。单次接合路线在恒等安装时的无噪相位为零，两次接合路线的三个最小无噪相位仍超过 $0.00473$ 弧度。在真实相位上用 $0.00155$ 和 $0.00165$ 两个阈值计数，这两个计数夹住仪器的点击次数。由此可用成功率 $0.0341$ 和 $0.0218$ 的二项尾界控制两种判错概率。在 $1000$ 次独立制备中，至少点击 $28$ 次便判为单次接合。将两次接合误判为单次的概率低于 $0.112$，反向误判低于 $0.13$。报告误差可以跨次相关。

令 $R_N$ 为两路及所有允许参数下的最大判错概率。每个样本量采用这两个成功率的二项似然比来设定点击次数门限，得到的 $\liminf_{N\to\infty}[-\log(R_N)/N]$ 大于 $0.000704$。若仪器只交出同批无报告误差的 $Z$ 在 $k=198,396$ 处的两个样本均值，读数为 $(1+\cos(kZ))/2$，则任何判法的 $\limsup_{N\to\infty}[-\log(R_N)/N]$ 小于 $0.000577$。取两路在谐波 $198$ 处的衰减为 $0.931$ 和 $0.901$，分别微调辅助分布的安装权重，使两个均值向量的期望重合。两路的辅助样本均值在此共同中心附近保有重叠概率，换回均匀安装的实际分布时，相对熵给出判错指数的上界。[判错指数的推导与数值核对](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331122819)

<a id="ou-folded-waist-phase-jitter"></a>

**一次无标签的折叠投影（`MODEL / ARGUED`，有理界 `CERT`）。** 若只留下两条正交线的较小平方投影，噪声直接作用在相位上，便应比较完整的概率律。取[有理等时腰面自旋](appendix-g-waist-spin-calibration.md#能否从一批随机输入读出同一个末端夹角)中的两条路线，由 $(180+19i)/181$ 的相对自旋选择切平面定向，使二转相对于一转的额外输运为 $J=2\arcsin(19/181)$。在静态乘积时空中以同一恒定亚光速行进，在接点处理想衔接。每圈预备沿二转路线去、一转路线回，净转角为 $J$。每次记录重置指针，设置两个等时预备槽，未用槽沿一转路线原路往返，净转角为零。

用 [@thm-ou-ch03-imported-rh]，按解析重数乘以 $K(v)=(1-|v|)_+$ 抽取正零点 $\gamma$，其中 $v=(\gamma-H)/L$、$H=2^{96}$、$L=2^{84}$。$v\le0$ 取 $n=0$ 圈，$v>0$ 取 $n=2$ 圈。两路共用固定探测器、失谐 $|u|\le2\pi$ 和相位原点，并按纵坐标设置输入相位。四倍角单位下到达相位为

$$
\Phi_\pm=\gamma\log2+uv+(4n-4)J\pm2J+\varepsilon.
$$

负号对应一转，正号对应二转。折叠角 $t=\arccos(\cos\Phi_\pm)\in[0,\pi]$ 给出较小平方投影 $Q=(1-\cos(t/2))/2$，二者一一对应。只报告 $Q$，隐去纵坐标、圈数、扰动与投影标签。精确控制时 $\varepsilon=0$，两路同读须有 $\Phi_-(\gamma)\equiv\pm\Phi_+(\gamma')\bmod 2\pi$。同号比较中，失谐斜率为零须 $\gamma=\gamma'$，差为 $-4J$，无法同读。异号比较中，斜率为零须 $\gamma+\gamma'=2H$，相位和为 $2H\log2$，或在中心两点都取零圈时为 $2H\log2-8J$。前一相位模 $2\pi$ 的余数在 $(1.0553,1.0554)$ 内，且 $1.0554<8J<2\pi$，两者都排除零斜率同读。有限高度带只有有限个零点，其他比较各自只有有限个失谐解。因此除有限个失谐值外，两路理想支撑互斥，总变差为一。

改为 $\varepsilon$ 是八个独立的均匀 $[-1/8,1/8]$ 偏移之和，两路同分布且与纵坐标独立。记 $W_0=\sum m_\gamma K(v)$、$C_m=\mathbb E[\exp(im(\gamma\log2+uv+(4n-4)J))]$。对 $1\le m\le74$，取 $x_m=2^m e^{mu/L}$，最近素数幂为 $2^m$。把[含端点的带符号陆道界](appendix-c.md#尖截断的陆道和)除以 $\sqrt{x_m}$，得单位相位前缀 $F_m(T)$ 的主项 $-\frac{\log2}{2\pi\sqrt{x_m}}\int_0^T e^{imut/L}\,dt$，误差至多 $E_m=10^6[\sqrt{x_m}\log^2(3x_m(H+L))+\log(2(H+L))/(\sqrt{x_m}\log x_m)]$。[显式零点计数](https://doi.org/10.1016/j.jnt.2021.06.032) 的误差在窗内小于 $18$，分部求和给 $W_0/L\ge\log((H-L)/(2\pi))/(2\pi)-36/L>10.25$。

记 $c_\pm=e^{\pm4imJ}$。在窗中心有跳变，故 $W_0 C_m e^{imuH/L}$ 等于

$$
\begin{aligned}
&(c_--c_+)F_m(H)\\
&-c_-\int_{-1}^{0}F_m(H+Lv)K'(v)\,dv\\
&-c_+\int_0^1 F_m(H+Lv)K'(v)\,dv .
\end{aligned}
$$

含端点的 $F_m(H)$ 把可能恰在中心的零点归入零圈支。两个外沿的权重均为零。代入连续主项后，归一化积分中的因子 $K(v)c(v)e^{imuv}$ 在 $v\mapsto-v$ 下变为共轭，其中左半窗用 $c_-$、右半窗用 $c_+$。带符号主项遂为实数，余项给 $|\Im C_m|\le4E_m/W_0$。

折叠读数在 $\Phi\mapsto-\Phi$ 下不变，故先将圆周分布对称化。抖动的傅里叶系数为 $j_m=\operatorname{sinc}^8(m/8)$，实系数差为 $-2\sin(2mJ)j_m\Im C_m$。令其为 $d_m$，则 $|d_m|\le8E_m|j_m|/W_0$（$m\le74$），其余 $|d_m|\le2|j_m|$。对称化密度平方可积，由 Parseval 与 Cauchy–Schwarz 不等式，折叠律的总变差平方至多 $\frac12\sum_{m\ge1}|d_m|^2$。取 $|j_m|\le\min(1,(8/m)^8)$，尾和 $\sum_{m>74}m^{-16}\le1/(15(74+1/2)^{15})$ 来自凸函数的中点积分界。置 $s_m=2\pi m/L$，用 $\sqrt{x_m}\le2^{\lceil m/2\rceil}/(1-s_m/2)$、$\log x_m\ge m\log2-s_m$、$\log(3x_m(H+L))\le(m+99)\log2+s_m$ 夹住 $E_m$，并用 $\log(2(H+L))<68$。前 $74$ 项与计数下界的有理复算给出整个固定失谐带内 $\operatorname{TV}<7\times10^{-8}$。两路先验各半且已知该固定失谐的概率律时，一次读数的最佳判别成功率低于 $0.500000035$。

一个有限圆周上的精确类比是模 $45$ 的九个等权相位 $0,5,\ldots,40$ 和它们统一平移 $2$ 后的相位，折叠到距圆周原点的距离后支撑互斥。两组各加独立的离散均匀偏移 $\{-2,-1,0,1,2\}$，折叠之前就都成为圆周上的均匀分布。实际零点窗的结论由上述陆道余项和相位抖动界给出。[折叠律推导与有理证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342876938)

### 三档共用偏移留下奇数点击差 {#ou-waist-shared-offset-odd-clicks}

`MODEL / ARGUED` 在有理等长腰面路线中，选较大的镜像夹角 $J$，其半角正弦为 $21/221$。每次把起点指针重置到同一方向。预备一圈沿二转路线去、逆一转路线回。在待测路线前走 $n=0,1,2$ 个预备圈，用输运相消的往返补足两圈的长度。假设接点理想衔接，在静态乘积时空中以同一恒定亚光速行进，两路的坐标时和固有时均相同。以未经预备的二转终点指针为探测线，选择切平面定向后，两路到达角分别为 $(n-1)J,nJ$。两条正交线的较小平方投影超过 $9J^2/16$ 时记一击。到达角误差至多 $J/8$ 且较小平方份额的加性误差至多 $J^2/16$ 时，三种圈数在一转、二转路线上的点击对仍依次是 $(1,0),(0,1),(1,1)$。轴上扰动的份额至多为 $J^2/64$，离轴角的绝对值在 $[7J/8,17J/8]\subset(0,\pi/4)$，给出了阈值两侧的余量。交换探测线保留这张点击表。固定记忆份额时，实 Gram 秩和原生旋子轨道仍可各自变化。[Gram 秩与旋子轨道的两个精确反例](appendix-g-waist-spin-calibration.md#ou-waist-real-gram-rotor-orbits) · [有理路线与两种镜像](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

每条记录含三次试验，共用一个输入相位 $\theta$ 和一个独立均匀偏移 $V\in\{0,2\pi/3,4\pi/3\}$。令 $t=\theta+V$。给定 $t$，独立抽取三个圈数。第一次给 $0,1,2$ 圈的概率为 $((1+\cos t)/2,(1-\cos t)/2,0)$，后两次各用 $((1-\sin t)/4,(1-\sin t)/4,(1+\sin t)/2)$。两路只在第一击的条件概率上相差 $\cos t$。平均后，$\cos t$ 和 $\cos t\sin t$ 消失，因此对每个 $\theta$，所有一位及两位边缘都相同。用 $z$ 标记点击数，由 $\cos t\sin^2t=(\cos t-\cos 3t)/4$ 得一转减二转的生成多项式

$$
-\frac{\cos(3\theta)}{64}(z-1)^3.
$$

奇数点击的概率差为 $-\cos(3\theta)/16$。完整的三位记录、点击总数与奇偶位给出同一个总变差，即这个概率差的绝对值。再对输入相位混合时，同样的系数结构仍成立。

以 $H=2^{96}$、$L=2^{84}$ 为窗中心和半宽，按解析重数乘以帐篷权 $(1-|\gamma-H|/L)_+$ 抽取实际正零点纵坐标，记总权为 $W$。两路及所有失谐 $u$ 用同一抽样律。仪器在预先标定的相位原点下接收 $\theta=[\gamma\log2+u(\gamma-H)/L]/3$，偏移 $V$ 独立于高度和失谐。由 [@thm-ou-ch03-imported-rh]，$x^\rho/\sqrt x=e^{i\gamma\log x}$。取 $x=2e^{u/L}$，用 C.1 的两个右闭累积和作带差，再对带的半宽从 $0$ 到 $L$ 取平均，得到帐篷和。最近的素数幂 $2$ 给出负的相位主项。帐篷的傅里叶变换贡献 $\operatorname{sinc}^2(u/2)$，其中 $\operatorname{sinc}v=\sin v/v$ 且 $\operatorname{sinc}0=1$。[带符号尖截断](appendix-c.md#尖截断的陆道和) · [显式零点计数](ch12-shared-arithmetic-clock.md#rem-ou-ch12-windowed-rate)

`NUM` 一转减二转的总体奇数点击概率差为

$$
\Delta(u)=\frac{\log 2}{32\pi\sqrt 2\,(W/L)}\operatorname{sinc}^2(u/2)+R(u),
\qquad |R(u)|<10^{-17}\quad (|u|\le 2\pi).
$$

余项计入两个截断端点以及用 $\sqrt{2}$ 代替 $\sqrt x$ 的误差。$|u|\le\pi$ 时有 $\Delta(u)>0.000191$，因而两路共用的任意失谐混合也保留此下界。若在加偏移前共用的记录相位还有至多 $\eta$ 的误差，且给定记录后误差与 $V$ 独立，一位和两位边缘仍相同，奇偶差最多改变 $3\eta/16$。这些是指定控制、抽样和探测条件下的总体概率。[三阶相位平均与有限高度界](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7339187206)

## 同一时偏边缘律可使单比特同读 {#ou-flat-top-bit-jitter}

`MODEL / ARGUED` 沿用[首折点的 $\log2,\log4$ 标定](#ou-untagged-ordinate-five-shutters)。两路有相同的归一化端点弦，沿起点径向的平方份额为 $(1-B)/2=877/3757$，正交补份额为 $2880/3757$。这次每条记录只报告第二圈是否触发。令 $t_i=\log2,\log4$ 分别为两路名义时滞，实际时滞为 $t=t_i+J$，其中 $|J|\le0.09$。

将 $[-0.11,0.11]$ 的指示函数与 $[-0.005,0.005]$ 上的均匀密度卷积四次，得窗 $g_f$。它在 $[-0.09,0.09]$ 上恒为一，在 $[-0.13,0.13]$ 外为零。记其角频傅里叶变换为 $H_f$，用 [C.8 的背景核](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel) 在实际时滞处算出背景 $B_f(t)$。由经典 RH [@thm-ou-ch03-imported-rh] 取临界线上的正负纵标，按重数计。截止于 $T=32768$，以 $|H_f(\gamma)|/Z_T$ 抽取每个出现项，其中 $Z_T=\sum_{|\gamma|\le T}|H_f(\gamma)|$。第二圈的条件触发概率为

$$
\frac12+\frac{B_f(t)-Z_T\operatorname{sgn}(H_f(\gamma))\cos(t\gamma)}{2(1+Z_T)}.
$$

若时偏在各路上独立于纵标，给定时偏后取期望即还原截断余弦和。扣除谱项后，两窗只分别读到素数幂 $2$ 与 $4$，全谱校正分值为 $\log2/\sqrt2$ 与 $\log2/2$，截断的绝对尾界各小于 $1.33\times10^{-7}$。于是两路总体触发概率之差大于 $0.1435/[2(1+Z_T)]$。

保持两路时偏边缘分布相同也可精确消去概率差。两路共用抽样，从 $J=-0.09$ 起，仅在抽到第一对共轭零点时以条件概率 $q$ 同步切换到 $+0.09$。记该对的抽样概率为 $p_1$，背景校正后的未归一化对比变为 $\Delta_-+q(p_1D-M)$，其中 $\Delta_-$ 是原对比，$D$ 是两路背景差的改变量，$M$ 是首对纵标造成的加权谱差改变量。有 $0.01620<D<0.01621$、$0.5618694<M<0.5618696$，所以唯一根 $q=\Delta_-/(M-p_1 D)$ 落在 $(0.2554,0.2631)$。改以概率 $qp_1$ 选择 $+0.09$ 并独立于纵标重抽，既保留时偏边缘律又恢复概率差。等同的是每路单独报告的伯努利律。若保留两个比特的配对、实际时偏或纵标，观测就包含更多信息。[显式公式、谱尾及精确同读构造](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331724895)

这里的份额用同一端点弦计算。若把观测换成算术旋子门的可达性，则固定记忆时，实 Gram 秩与旋子轨道给出不可比的两种等价关系。[同轨异秩与同秩异轨的有理反例](appendix-g-waist-spin-calibration.md#ou-waist-real-gram-rotor-orbits)

## 中点重定时怎样改变四项读数的分辨半径 {#ou-prime-window-midpoint-retiming}

`MODEL / ARGUED` 沿用[半周期曝光的两条配准路线](#ou-half-aperture-signed-zero-tags)及其钟时条件。读取已行前缀沿短测地线闭合后的输运角 $E$，取分值 $K=\sin^2 E$。将它解释为四倍互补投影份额之积时，须单独校准闭合旋量平面与探测平面的等距对应。终点分值为 $k_1=((1-w)/(1+w))^2$、$k_2=1-k_1$，其中 $w=(2-\sqrt2)/4$。

由经典 RH [@thm-ou-ch03-imported-rh] 取全体带符号纵标，按重数计。令 $a=9/200$、$b=1/1200$、$d=1/40$，$Q_b$ 为 $[-b,b]$ 上的均匀密度。以空间导数 $\partial$ 构造平顶窗及其传递值

$$
\begin{aligned}
F&=(1-4\partial^2)(1-2\partial/3)(1-2\partial/5)
        (\mathbf{1}_{[-a,a]}*Q_b^{*24}),\\
T_N(u,e)&=-\sum_\gamma\int_0^\infty
 [1-(1+e)e^{-2t}]F(t-\log N-u)\cos(\gamma t)\,dt .
\end{aligned}
$$

$F$ 在 $[-d,d]$ 恒为一，拉普拉斯矩在 $\pm1/2,-3/2,-5/2$ 消失。对 $N=4,8$ 和 $|u|\le d$，平移窗只遇到整数对数 $\log N$。显式公式的极点项消去，$e=0$ 时伽马背景也消去，留下 $(1-N^{-2})\log2/\sqrt N$。非零 $e$ 的剩余背景由 [C.8 的核](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel)展开成指数级数求得。

每路有独立零偏 $q_i$、增益 $g_i\in[1,2]$，三个有效窗各自取 $|u|\le d$，两路及各窗共用 $|e|\le1/20$。带标签的干净报告为 $(q_i,q_i+g_iT_8,q_i+g_iK_{i,M}T_4,q_i+g_i k_iT_8)$，依次是基准、参考、中点、终点。两路各用递增且固定端点的时钟重定时，中点最多移动总航时的 $\rho$，终点不动。每个实读数另容许绝对误差 $\eta$。固定其余参数，两个零偏的最优相对值将差向量居中。逐项取两报告的中点即可同报，所需半径恰为未平移差向量极差的四分之一。

在 $0\le\rho\le1/12$，记 $D(v)=4v^2/(1+v^2)^2$、$z=3\pi\rho/8$。一转路中点最大分值是 $x=D(\tan(3\pi/16)\tan z)$，同时可取零。二转路中点最小分值是 $y=D(\tan(\pi/16)\tan(\pi/8-z))$。最不利的共同系数为 $e=1/20$，记此时 $T_8,T_4$ 分别取遍 $[L,U]$、$[J,H]$。最优增益为 $1$ 与 $r=\max(U/L,(U-Hx)/(L-Jy))$，最小极差为 $k_1 L-U+r(L-k_2 U)$。省去中点时 $r=U/L$。因此中点增益恰在 $Hx\ge (U/L)Jy$ 时消失。共同系数误差上限为 $0$ 与 $1/20$ 时，首次失去增益的 $\rho$ 分别约为 $0.078127$ 与 $0.078085$。

固定 $e$ 时，可用该系数下的传递区间直接看出极差的最优值。令 $r=g_2/g_1$，把差值除以 $g_1$。终点差分别与基准差、参考差和中点差比较，给出三条直线下界。参考对应的下界 $k_1 L-U+r(L-k_2 U)$ 递增，另外两条 $k_1 L-rk_2 U$ 与 $k_1 L-Hx+r(Jy-k_2 U)$ 递减。取参考下界与后两条交点中较大的 $r$，再取两路的参考传递为 $U,L$、终点传递为 $L,U$，便达到下界。中点制约活跃时取 $x,y$ 使中点差等于参考差，否则可连续调节一转路的中点分值使中点差为零。比较同一幅值的 $+|e|$ 与 $-|e|$，再对非负系数分段求导，得到最不利的 $e=1/20$。

`NUM` 在 $\rho=1/16$、系数误差上限 $1/20$ 时，三项与四项报告的首次同读半径约为 $0.00654410$ 和 $0.00688752$。因此 $\eta=0.0066$ 时，三项可同报，四项可辨路。用本原特征 $\chi_{-3}$ 的全谱与[本原狄利克雷临界线定理](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re_of_isPrimitive)作同一试验，$\chi_{-3}(4)=1$、$\chi_{-3}(8)=-1$。将各读数反号使参考传递为正后，中点差已落在三项最优差值的范围内，四项半径约为 $0.00653830$，故同样的误差允许同报。[传递区间、最优增益与有理区间核算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353529905)

## 保留带符号快门读数的正求积 {#ou-weil-signed-shutter-quadrature}

`MODEL` 在超静态乘积时空中，沿用半径为 $(\sqrt2-1)/2$ 的圆形腰球上的等时一转与两转路线，腿角分别为 $(3\pi/8,3\pi/8)$ 与 $(\pi/8,\pi/2,\pi/8)$。选相反的有向面积分支，以同一恒定亚光速沿路输运初始线，端点按保定向旋转对齐。两条到达线在共同标架下相差 $\pi/2$。分析角 $0,\pi/8$ 的两次带标签平方份额读数恢复 $D(\phi)=e^{4i\phi}$，因为份额之差 $d_\alpha$ 满足 $2d_\alpha^2-1=\cos(4(\phi-\alpha))$。两路终端的 $D$ 相同。 [等时构造、终端同读与参考零点律](appendix-g-waist-spin-calibration.md#ou-waist-affine-preparation-moments)

由经典 RH，按不同的正纵标 $\gamma_i$ 递增编号，记解析重数为 $n_i$。令 $X(t)=t^2/(1251.085994+t^2)$、$x_i=X(\gamma_i)$、$H(t)=(1-X(t))^{19}$。参考律 $p_i$ 与 $n_iH(\gamma_i)$ 成正比。把短测地线闭合的路径前缀的输运相角记为 $\phi_r(x)$，其中 $x$ 是已过固有时的比例。先将各路的 $D(\phi_r(x))$ 除以同路在 $x_1$ 的参考值，再比较两路的相位，从而消去各路固定的安装原点。只在前半程打开快门。反射将相位差变号，故保留 $(0.30,0.33)$、$(0.48,0.52)$ 弧度及各自镜像，并按正负格作有符号计数。 [@thm-ou-ch03-imported-rh]

`NUM` 前半程的一转闭合前缀面积为零。令 $b_0=\pi/8$，两转前缀跨过第一折点后形成球面直角三角形，四倍相角的绝对值为 $8\arctan(\tan(b_0/2)\tan((6b_0x-b_0)/2))$。区间证书允许每路曝光时刻偏移总时长的 $0.001$，每项份额偏差 $0.0000185$，每次分析角间距偏差 $0.0001$ 弧度。给定下述目录条件，第一格只含节点 $3$，第二格只含节点 $4$，节点 $6$ 起在允许的时间偏差内也不会开窗。因此重配权重 $q_i$ 下，两种手性比较的总体读数为 $\pm(q_3,q_4)$，一转对照为 $(0,0)$。 [相位分格及仪器误差证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370532469)

`ARGUED / NUM` 取有限支撑的非负权 $q_i$，归一为 $\sum_i q_i=1$，并精确保留 $m_2=E_p[x^2]=E_q[x^2]$。设 $c(x)=(x^2-x_1^2)(x^2-x_2^2)$。约束 $E_q[c]\le\epsilon=10^{-6}$，即第四矩至多为 $(x_1^2+x_2^2)m_2-x_1^2x_2^2+\epsilon$，只容许在头两个节点的精确拟合之上增加 $\epsilon$。它约束的是求积矩，前述三种仪器误差约束的是分格。以所有非零实多项式 $P$（次数至多为二）的平方读数衡量求积误差。

$$
\tau(q)=\sup_{\substack{P\ne0\\\deg P\le2}}
\frac{|E_q[P^2]-E_p[P^2]|}{E_p[P^2]}.
$$

带权偶测试 $H(t)P(X(t))^2$ 在 $|\operatorname{Im}t|<\sqrt{1251.085994}$ 内全纯，并在较窄带内按 $O((1+|t|)^{-38})$ 衰减。显式公式的零点侧就是 $E_p[P^2]$ 乘以共同正归一化因子。目录条件是前 $94$ 个正零点均为单根、穷尽 $225$ 以下的正纵标，并与所列纵标相差至多 $3\times10^{-9}$。用配对 Li 和 $\sum_{\gamma>0}n_\gamma/(\gamma^2+1/4)<1/2$，可将未归一化的目录尾质量界为 $(225^2+1/4)H(225)/2$，并将尾界传递到矩阵各项。 [显式公式的归一化](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [零点目录](https://github.com/the-omega-institute/trureturing-books/blob/c833345e991ab2ab13cbfe6f862f9e5ae4b63960/books/omega-unification/films/two-quaternion-clocks/data/zeros.json) · [完整 Li 和](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_pairWeight_hasSum) · [Li 和上界](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.firstLiMass_lt_one) · [最优性证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370532469)

由于 $c$ 在前两点为零且 $c(x_4)>c(x_3)>0$，可见度 $V=q_3+q_4$ 的最大值为 $v_{\max}=\epsilon/c(x_3)\approx0.00025252$。要求 $V\ge v$，其中 $0\le v\le v_{\max}$。在前 $94$ 个节点的唯一最优规则取 $q_3=v$、$q_4=0$、$q_{94}=(\epsilon-vc(x_3))/c(x_{94})$，余下两权重由归一化及二阶矩确定。要求保留可见度上限的一半时，最小 $\tau$ 在 $(0.91993,0.91995)$ 内。放开高度限制，可令最远节点趋向 $x=1$，得到 $(0.91846,0.91848)$ 内的下确界。只在 $v=v_{\max}$ 时可用实际有限节点取得该下确界，此时只用前三点，两种范围的最小误差同在 $(0.98315,0.98316)$ 内。

最优性的证书比较 $p,q$ 在二次多项式空间上的平方读数矩阵。对候选规则，最小广义特征值 $\lambda$ 决定误差 $1-\lambda$，另一端特征值小于 $2-\lambda$。取最小特征向量对应的平方多项式 $P^2$，用 $L(x)=\alpha+\beta x^2+kc(x)$ 在 $x_1,x_2$ 及远节点 $u$ 插值，其中 $u=x_{94}$ 或 $1$。证书给出 $k>0$ 与剩余量 $R=L-P^2$ 在其余允许节点为正，并有 $R(x_4)>R(x_3)>0$。取期望后，超过要求的可见度每单位至少增加 $R(x_3)/E_p[P^2]$ 的误差下界，放进第二格的权重还须再付 $(R(x_4)-R(x_3))/E_p[P^2]$。这给出第二格为空的严格理由。 [广义特征值与插值证书](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370532469)

## 用八次相位读数估计载波虚部 {#ou-three-shift-carrier}

`MODEL / ARGUED` 取 $H=2^{207}$，将 $H<\gamma\le2H$ 的正零点按重数投到 $\phi=4\gamma\log2\bmod 2\pi$，每次出现赋权 $2\pi/H$，得到质量为 $C$ 的测度 $\mu$。经典 RH [@thm-ou-ch03-imported-rh] 给出 $x^\rho/\sqrt{x}=e^{ik\phi}$，其中 $x=2^{4k}$。用 C.1 的估计相减并归一化，矩 $S_k=\int e^{ik\phi}\,d\mu$ 满足 $|S_k+(\log2)4^{-k}|<2^{-120}$，$1\le k\le23$。

固定一扇非负、圆周均值为一、次数至多 $22$ 的未知快门 $s(\phi)=\sum_n c_ne^{in\phi}$。每次查询等权合并相移 $\theta/3+2\pi j/3$（$j=0,1,2$），记合并窗为 $g_\theta$。仪器只报 $Y(\theta)=P(\theta)+b+e(\theta)$，其中 $P(\theta)=\int g_\theta\,d\mu$，$b$ 是固定未知零偏，$|e(\theta)|\le\xi$。目标载波为 $Q=\int e^{i\phi}g_0(\phi)\,d\mu$。三等分相移只留下三的倍数次谐波，故 $P=C+2\Re\sum_{k=1}^7c_{3k}S_{3k}e^{ik\theta}$。

在 $\theta_j=(2j+1)\pi/8$（$0\le j<8$）处取权 $w_j=\cot(\theta_j/2)/8$。对八个 $e^{i\theta_j}$ 求幂平均得到 $\sum_jw_j=0$、$\sum_jw_je^{ik\theta_j}=i$（$1\le k\le7$）。以矩的几何主项代入 $P,Q$，虚部估计为 $(15/8)\sum_jw_jY(\theta_j)$。由 $|c_n|\le1$，矩余项贡献小于 $3.11\times10^{-35}$，读数误差另贡献至多 $3.465\xi$。无噪声时八点均值 $\overline Y=C+b$。再读 $\theta=0$，用 $-(\log2)/4+(17/8)(Y(0)-\overline Y)$ 估计实部，误差小于 $(179/4)2^{-120}+(17/4)\xi$。$\cos\theta+\cos(7\theta)$ 在这八个点上为零，在原点为二，说明这一组八点存在实部歧义。

即使自适应选择相位，七次确定性无噪声查询仍不足以将虚部误差控制在 $4\times10^{-35}$。沿常值报告 $C+1$ 记录查询点，取以这些单位复数为根的首一多项式。把虚部写成计数系数的实线性泛函并消去常数项，其缩放后的 Toeplitz 矩阵接近 $(i\operatorname{sgn}(j-i))_{0\le i,j\le7}$，实际矩阵的逆最大行和小于 $14$。因此可平移上述多项式的幂次并取适当的实部，构造在查询点消失、却使泛函改变的七次扰动。用 $|S_{3k}|>2^{-43}$ 将它转回快门系数，两种相反扰动仍给出非负、均值为一的窗。调整各自固定零偏后，二者报告完全相同，而虚部半差大于 $2^{-59}$。[八点公式、七次查询下界与复算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326062945)

例如取 $s(\phi)=1+\sin(3\phi)$，有 $|P(0)-C|<2^{-120}$，但 $-0.02031<\Im Q<-0.02030$ 且 $0.17447<|Q|<0.17448$。让两条到达事件和固有时相同的实际边界路线共用这一载波。共同端架中同一初始 $e_1$ 的末向量为 $R(-J)e_1$ 和 $e_1$，其中 $\sin J=1/10000$。沿与 $e_1$ 成 $\pi/4-J/2$ 的有向轴读取平方投影，另一通道读其补量。共同曝光 $E>0$ 和增益 $A\ne0$ 给出的尺度为 $E|A||Q|$。两路恰交换通道，逐通道的闭误差盒首次相交于半径 $E|A||Q|/20000$，共报值是两向量的逐项中点。去掉通道标签即精确同读。[等时标定与实际输运](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration)

## 擦去组内校准相位后的成对计数 {#ou-waist-erased-calibration-pair-counts}

`MODEL` 取[半周期曝光中的两条等长腰面路线](#ou-half-aperture-signed-zero-tags)，同向转弯，沿同一条短弧闭合。平行子午方向的初始分量为 $4/5$ 时，两路的子午平方份额均为 $16/25$。以两末端旋子相位的中点标定，记半球面超额之差为 $\delta=(E_1-E_2)/2>0$。各路允许固定旋子相位偏移至多 $r=0.001$ 弧度，故末端四倍相位 $\theta_\pm$ 落在 $[v,X]$ 与 $[-X,-v]$，其中 $v=2\delta-4r$、$X=2\delta+4r$。

每对从首两枚正纵标及其共轭的四个零点标签中等概率抽取一个，以单位凯莱因子乘旋子。写 $\phi_j=8\arctan(1/(2\gamma_j))$，该因子的四倍相位为 $\sigma\phi_j$，$\sigma=\pm1$。同一标签与同一个原生门址在对内的起、终点重放。各路可选自己的四张条件门址表，各表距 64 地址均匀律的总变差至多 $d=0.1$，四表平均恰为均匀律。此处的平方内积取施门后旋子的实部平方。[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [凯莱判据](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) · [首两枚正纵标](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

两路共用起点四倍相位 $\alpha$。每个端点独立抽公平位 $U,C$，加旋子相移 $U\pi/2+C\pi/4$，若平方内积为 $z$，以概率 $H(z)=8(1-z)(1+4z)/15$ 产生点击，再用 $C$ 翻转点击位。记翻转后的位为 $B_{\rm click}$，赋给它的符号为 $(-1)^{B_{\rm click}}$。每对另抽公平位 $W$，分别给起、终点加四倍相位 $W\pi/2$、$W(\pi/2+\varepsilon)$，各路的 $\varepsilon$ 固定且 $|\varepsilon|\le s$。每组等概率从 $\{0,\pi/3,2\pi/3\}$ 抽一个 $h$，加到该组每一对的两个端点的四倍相位上。给定 $h$ 后各对独立，给定完整制备后点击独立。终端另加四倍分析器相位 $\lambda\in\{0,\pi/4,\pi/2,3\pi/4\}$，只保留其设置及组内不一致的次数。

`ARGUED` 将地址按平方内积分成 $0,y^2,(x-y)^2/4,(x+y)^2/4,x^2$ 五类（平面旋子为 $x+iy$），数目依次为 $16,8,16,16,8$。局部随机移相与翻转使带符号点击均值在旋子相位 $a$ 处化为 $2f\cos(4a)$，五类的 $f$ 依次为 $0,4/15,-1/15,-1/15,4/15$。记 $A=\mathbb E f^2=1/50$、$B=\mathbb E[f^2e^{2i\sigma\phi_j}]$、$u=\varepsilon/2$。以一致为 $+1$、不一致为 $-1$，对 $W$ 取平均后，一对的条件均值为 $2\operatorname{Re}(e^{i\lambda}Z_h)$，其中

$$
\begin{aligned}
Z_h&=M_0+C_0e^{2ih},\\
M_0&=A e^{i(\theta+u)}\cos u,\\
C_0&=-i e^{2i\alpha+i(\theta+u)} B\sin u.
\end{aligned}
$$

组内各对可交换，因此不一致计数给出任意 $k$ 个不同对的符号乘积均值 $R_k(\lambda)$。四档设置上的离散傅里叶求和 $\tfrac14\sum_\lambda e^{-ik\lambda}R_k(\lambda)$ 在 $k=1,3$ 时分别读出 $M_0$、$M_0^3+C_0^3$。这是因为 $e^{2ih}$ 与 $e^{4ih}$ 平均为零，而 $e^{6ih}=1$。一对只读到 $M_0$，两对还读到 $|C_0|$，三对的整组律由 $(M_0,C_0^3)$ 决定，因为给 $C_0$ 乘三次单位根只会置换隐藏相位。

当 $s<2v$ 时，两路的 $M_0$ 虚部异号。到 $s=2v$，用均匀地址表，取 $\theta_\pm=\pm v$、$\varepsilon_\pm=\mp2v$。两路有相同的 $M_0$ 及相反的 $C_0$，故一对、两对都在此首次精确同报。`NUM` 此阈值约为 $0.209675$ 弧度。

三对的门槛取决于地址表能把 $B$ 偏转多少。设 $m=A(\cos 2\phi_1+\cos 2\phi_2)/2$、$S=(\sin 2\phi_1+\sin 2\phi_2)/2$。四表合并均匀把两个高度的实权偏差限成一正一负，逐表总变差把 $f^2$ 的均值变化限制在 $(16/225)d$ 内。由此 $|\arg B|\le\beta=\arctan((16/225)dS/m)$，而 $B=m+iy$ 的整段 $|y|\le(16/225)dS$ 可达。只需在 $f^2=0$ 和 $16/225$ 的地址类之间转移质量，在共轭标签反向转移。

在 $s<\pi$，若两路 $M_0$ 相同，正的 $\cos u$ 及相位界迫使 $u_+=-u_-\ne0$、$\theta_++u_+=\theta_-+u_-$。这时 $C_0^3$ 同报要求 $-B_+/B_-$ 是三次单位根，而 $2\beta<\pi/3$ 排除了这一点。到 $s=\pi$，两路可同时取 $\varepsilon=\pi$，使 $M_0=0$。此时 $2X+2\beta<2\pi/3$，唯一可能的相位匹配是两路的 $\theta+\arg B$ 相等。取 $\theta_\pm=\pm v$ 与 $B_\pm=m(1\mp i\tan v)$ 可达，所需表预算恰为 $d_*=m\tan(v)/((16/225)S)$。`NUM` 首两枚正纵标给出 $0.0578132<d_*<0.0578136$，因而在 $d=0.1$ 时三对的首次同报门槛为 $\pi$。若表预算低于 $d_*$，相位偏转不足，且 $\varepsilon$ 可按 $2\pi$ 取代表，因此三对在任意抖动预算下都无精确同报。

四倍相位抖动预算 $s$ 与读数误差是两项约束。在 $s=2v,d=0.1$，若对每路每个上报的 $R_k(\lambda)$ 给同一绝对误差半宽，则容许共同报告的最小半宽在 $(5\times10^{-9},1.28\times10^{-8})$ 内（`NUM`）。若逐对重抽 $h$，组内矩退化为一对均值的幂。若两路可各自拟合 $\alpha$，将一路的 $\alpha$ 平移 $\pi/2$ 就可在 $s=2v$ 消去上面的 $C_0$ 反号。这些界比较的是给定仪器下的总体计数律。[傅里叶提取、精确同报与区间计算](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7347100904)

## 周期克莱因条纹上的定向

<a id="mirror-arc-klein-spin-periodic-unfolding-control"></a>

**克莱因缝合与 $720^\circ$ 自旋复原，能否单独迫使平面展开失去平移周期？** `MODEL` 在整点方格上取 $a(x,y)=(x+1,y)$、$b(x,y)=(-x,y+1)$。沿 $a,b$ 识别得到紧致平坦克莱因瓶，因为 $bab^{-1}=a^{-1}$，且 $b^2$ 是竖直平移二。给第 $r$ 行的格子加两种独立标记。第一种是 [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) 的咽喉作用 $J^r(1,2,3,4)$，第二种是一个内部自旋参照 $i^r$，表示同轴半周旋转的连续提升。水平一步保持两种标签，跨行滑移使它们各前进一步。

`ARGUED` 两步后横向咽喉坐标换号，自旋标签也取得负号；四步后两种标签都复原。平面覆盖上带完整标签的图形仍有彼此独立的平移周期 $(1,0),(0,4)$。在每格内附上同一套局部八分球标记，并按各行的翻转传送，四行周期仍成立。这里的自旋是附在格子上的内部参照，其变换已明确指定。

[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) 的 Spectre 与 Chair44 因而给出了另一项可单独检验的要求：在各自的维数中，边界或接触规则究竟排除了哪些全局平移。上面的周期例子没有使用这两套拼片规则。它给出一张可以与非周期展开比较的对照图形，即使观察者已经保留了取向反转和自旋回程也可使用。

<a id="mirror-arc-klein-heat-loop-orientation-window"></a>

**预先固定返回时刻，观察者能否分辨闭路中的奇数次与偶数次滑移反转？** `MODEL` 取 §30.9 有镜像的周期条纹实验所用的平直商空间。设两条生成变换为 $g(x,y)=(x+L,-y)$ 与 $h(x,y)=(x,y+H)$，其中 $L,H>0$。它们满足 §30.8 的克莱因关系 $ghg^{-1}=h^{-1}$。在商面上让生成元为 $\Delta$ 的扩散从 $(0,y)$ 出发。预先给定 $t>0$，以时刻 $t$ 的终点为起点 $(0,y)$ 作条件，取热核确定的布朗桥，并沿桥平行输运一个有向正交标架。每条提升在平面上结束于 $(mL,(-1)^m y+nH)$，输运后的定向为 $(-1)^m$。这只使用平直条纹的匹配规则。[周期、接缝与旋子读数](#mirror-arc-klein-spin-periodic-unfolding-control)

`ARGUED` 记 $A_j=\sum_{m\equiv j\bmod 2}\exp[-(mL)^2/(4t)]$，$B(s)=\sum_{n\in\mathbb Z}\exp[-(nH-s)^2/(4t)]$。把平面高斯热核对所有像点求和，再除以全部闭路权，得到翻转概率

$$
P_y(t)=\frac{A_1 B(2y)}{A_0 B(0)+A_1 B(2y)} .
$$

在滑移轴上有 $P_0(t)>P_{H/4}(t)$，而且每个有限 $t>0$ 都严格。事实上 $B(s)$ 的第 $k$ 个傅里叶系数为 $\sqrt{4\pi t}\,e^{-4\pi^2tk^2/H^2}/H$，相减 $B(0)-B(H/2)$ 时所有奇数模式都正向相加。短时选取最近像点给出

$$
P_0(t)\sim 2 e^{-L^2/(4t)},\qquad
P_{H/4}(t)\sim 4e^{-(L^2+H^2/4)/(4t)} .
$$

用实验卡中的平移向量 $A,B$，正交的原始格基为 $(A-B,B)$，且 $g^2$ 平移 $A-B$。故 $L=|A-B|/2,\ H=|B|$。取砖边长为一，卡片的边界步向给出 $L^2=3/2,\ H^2=24+12\sqrt3$。在 $t=1/16$，轴上概率约为 $0.004933049$，离轴 $H/4$ 处约为 $3.520337\times10^{-22}$。[实验卡的格点及滑移检验](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/tests/spectre-chair44-taiji-klein-sandbox.test.mjs#L110-L128)

另取 $L=H=1$ 的方形度规作为对照，同一 $t$ 给出 $0.03533684$ 和 $0.02534883$。两次滑移在标架上恢复定向，在平面提升上却移动了 $2L$。由此同一闭路实验可分别核验起终点、全局时长、标架定向以及提升终点。对 Spectre 或 Chair44 的非周期展开，必须另给该展开的匹配空间和路径权，才有对应的概率。

<a id="mirror-arc-klein-orientation-two-clock-inverse"></a>

**只在预定时刻读返回标架的定向，两位观察者能反推出条纹的尺度和相对位置吗？** `MODEL` 在[平直克莱因条纹](#mirror-arc-klein-heat-loop-orientation-window)上，一位观察者在滑移轴 $y=0$，另一位位于未知的平行线上。两人以同一已校准的扩散时间 $t$ 读取各自闭桥的翻转概率。记胜算 $O_y=P_y/(1-P_y)$，并设 $d=\operatorname{dist}(2y,H\mathbb Z)$。最近滑移轴到第二位观察者的垂距是 $d/2$。

`ARGUED` 由闭路像点公式，$O_0=A_1/A_0$ 与竖直周期 $H$ 无关，而两位观察者的胜算比 $R(t)=O_y/O_0=B(2y)/B(0)$ 与水平滑移尺度 $L$ 无关。最近像点给出

$$
\lim_{t\downarrow0}-4t\log O_0(t)=L^2,\qquad
\lim_{t\downarrow0}-4t\log R(t)=d^2 .
$$

即便最近像点有两个，有限重数经 $t\log$ 缩放后也消失。当 $d>0$ 时，竖直热核的第一对非恒定傅里叶项又给出

$$
1-R(t)\sim 2\bigl(1-\cos(4\pi y/H)\bigr)e^{-4\pi^2t/H^2}\qquad(t\to\infty).
$$

故 $-\lim_{t\to\infty}t^{-1}\log(1-R(t))=4\pi^2/H^2$。两条定向概率曲线由此确定 $L,H$ 和到最近轴的距离。取反 $y\mapsto-y$ 或平移 $y\mapsto y+H/2$ 保持两条曲线相同，恰给定恢复坐标时留下的歧义。如果两人恰好都在轴上，则 $R\equiv1$，任意正的 $H$ 都给出相同记录。这里设定的扩散常数固定为一；空间尺度的恢复依赖这项标定。

## 热扩散路径上的双观测窗口

先在中间时刻条件化对跖点间的扩散桥，提起相位，再比较两个窗口。测得的重叠决定可以恢复哪些偏移量。

<a id="mirror-arc-heat-bridge-hopf-zero-four-azimuths"></a>

**把零点写入赤道中点的方位，四个相隔直角的观察方向还能留下哪一个素数信号？** `MODEL` 仍从北极走到南极，两段各用扩散时间 $t>0$。[赤道输运](#mirror-arc-heat-bridge-hopf-equator-charge)给出 $F_m=F_m(t,\pi/2)$。固定整数 $n\ge2$ 与谐波 $m\ge1$。对每个正零点纵坐标 $\gamma$，把中点方位制备为 $\phi_\gamma=\gamma\log n\bmod 2\pi$，用热核条件桥读取终端相位的实部 $\operatorname{Re}(U^m)$。与负纵坐标配对取平均给出同一实读数，每对按正纵坐标及其解析重数记一次。若同时使用 $j=0,1,2,3$ 四个正交方位 $\phi_\gamma+j\pi/2$ 做等权制备，则每一行的期望读数是

$$
\mathbf{1}_{4\mid m}\,F_m\cos(m\gamma\log n).
$$

这是四个单位根之和，单一方位只需把指示因子换成一。

`ARGUED` 取书中的[冻结经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，并在[附录 C.1 的固定频率显式公式](appendix-c.md)中置 $x=n^m$。把上述期望读数对 $0<\gamma\le T$ 求和再除以 $T$，所得四方位极限为

$$
-\mathbf{1}_{4\mid m}\, F_m\,\frac{\Lambda(n^m)}{2\pi n^{m/2}} .
$$

例如 $t=1/16,\ n=2$，单方位一阶极限约为 $-0.07729760$，四方位一阶读数逐行消失，四阶极限则约为 $-0.02383766$。后一项用 $\Lambda(16)=\log 2$。当 $n=6$，每个固定正阶的素幂系数都为零。在这个制备实验中，素幂由显式公式决定，桥的两段输运给出 $F_m$，取哪些方位则决定哪些谐波可以观测。

<a id="mirror-arc-prime-rotor-two-window-phase-inverse"></a>

**绕轴转动第二道窗，能从两次通过的概率恢复路径转过的角度吗？** `MODEL` 在[同一条路径的两次切割](#mirror-arc-heat-bridge-two-observer-cuts)中记相对方位为 $V$，第一次方位均匀且独立于 $V$。两窗宽度都取 $w\in(0,2\pi)$，第二道相对第一道转过 $\alpha$。记录共同通过率 $C_w(\alpha)$。令 $\widehat C_w(m)$ 为 $C_w$ 对 $e^{-im\alpha}d\alpha/(2\pi)$ 的积分。固定 $V$ 对共同方位积分，即得到两个区间示性函数的圆周自相关。再对 $V$ 平均，得

$$
\widehat C_w(0)=(w/2\pi)^2,\qquad
\widehat C_w(m)=\frac{|1-e^{imw}|^2}{4\pi^2m^2}\,\mathbb E[e^{-imV}]\quad(m\ne0).
$$

`ARGUED` 正交窗 $w=\pi/2$ 在 $4\nmid m$ 时有严格正的乘子，在非零的四倍频率处乘子为零，常数项的乘子为 $1/16$。两个概率律具有相同的扫描曲线，当且仅当两者之差的所有 $4\nmid m$ 傅里叶系数都为零。此差自动具有总质量零；由傅里叶唯一性，上述条件等价于该有符号测度在四分之一圈转动下不变。例如两种相对角密度 $(1\pm\cos 4v)/(2\pi)$ 给出完全相同的扫描曲线。现在取极轴 $+k$、赤道起始边界射线 $i$，用[范数五素旋子](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-prime-orbit-origin-residue) $q=1+2k$ 共轭得到 $qiq^{-1}=(-3i+4j)/5$。由这两条射线制备逆时针窗宽 $w\in(0,\pi)$，令 $u=e^{iw}=(-3+4i)/5=(1+2i)/(1-2i)$。若 $u$ 是单位根，则有理数 $u+\bar u=-6/5$ 为代数整数，与其非整性矛盾。因此每个非零频率的窗系数都严格为正。完整扫描可逐项恢复相对角概率分布的所有傅里叶系数，进而唯一确定该分布。对上例，两个分布在 $\alpha=0$ 的通过率之差为 $72/(625\pi^2)$，因为 $|1-u^4|^2=2304/625$。

这个恢复实验也能量化线性误差。写 $(1+2i)^m=A_m+iB_m$，$m\ge1$，则 $|1-u^m|^2=4B_m^2/5^m$，其中 $B_m$ 是非零整数。若第 $m$ 项的扫描傅里叶系数带有至多 $\varepsilon$ 的绝对误差，恢复的路径系数误差至多为 $\pi^2m^2 5^m\varepsilon$。该上界按频率给出；恢复全部频率的唯一性使用完整无误差扫描。

<a id="mirror-arc-prime-zero-scan-window-overlap"></a>

**用共轭零点设置第二道窗的转角，两次切割能读出哪一部分素数信号？** `MODEL` 对[两道方位窗的扫描](#mirror-arc-prime-rotor-two-window-phase-inverse)，保持路径制备不变，用每个正零点纵坐标 $\gamma$ 依次设置 $\alpha=\gamma\log n$，其中 $n\ge2$ 为整数。将正负角的共同通过率取平均，每对零点按解析重数记一次。令 $N(T)$ 计数 $0<\gamma\le T$，从截至 $T$ 的读数之和扣除 $N(T)(w/2\pi)^2$，再除以 $T$。

`ARGUED` 单次窗重叠是连续的分段线性函数，对相对方位 $V$ 的分布积分保持 Lipschitz 性。因此整个扫描满足 Ford–Zaharescu 推论 5 的绝对连续条件。相应零点由本书引用的[经典临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)定位在临界线上。取文中的角频率参数为 $\log n/(2\pi)$。当 $n=p^a$ 为素幂，归一化余量的极限为

$$
-\frac{\log p}{\pi}\sum_{m\ge1}\frac{|1-e^{imw}|^2}{4\pi^2m^2}
\,\operatorname{Re}\mathbb E[e^{-imV}]\,n^{-m/2}.
$$

当 $n$ 至少有两个不同素因子，极限为零。各项的素幂因子与[附录 C.1](appendix-c.md)的固定频率公式一致，整条扫描的极限由上述测试函数定理保证。[Ford–Zaharescu 原文，推论 5](https://ford126.web.illinois.edu/wwwpapers/fz.pdf)

光滑经线给出 $V=0$。以 $y=n^{-1/2}$ 和 $\operatorname{Li}_2(z)=\sum_{m\ge1}z^m/m^2$ 表示，素幂处的极限化为

$$
-\frac{\log p}{2\pi^3}\bigl(\operatorname{Li}_2(y)-\operatorname{Re}\operatorname{Li}_2(ye^{iw})\bigr).
$$

例如 $n=2$，正交窗 $w=\pi/2$ 给出约 $-0.01133137012$；范数五素旋子窗 $e^{iw}=(-3+4i)/5$ 给出约 $-0.01492726152$。若两次分别读取独立均匀的方位，每个共同通过率都等于基线比例，任意截止高度的余量都为零。实验中的零点给出扫描设置，是否在同一路径上读取则改变窗的响应。

<a id="mirror-arc-heat-bridge-two-quarter-windows-replay"></a>

**在有限时间内，一条路径同时通过两道四分之一方位窗的概率是多少？** `MODEL` 在[两次经面切割](#mirror-arc-heat-bridge-two-observer-cuts)中取总时长 $T$，采样时刻为 $T/3,2T/3$。这次将两次极距分别固定为 $\pi/3,2\pi/3$，条件概率取两点密度的连续版本。第一段与最后一段的热核因子在此条件下都是常数。若两方位相差 $v\in[-\pi,\pi]$，中段球心角余弦是 $x(v)=-1/4+(3/4)\cos v$。同一个宽为 $\pi/2$ 的窗在两次测量中都放行的总转角份额为 $w(v)=(\pi/2-|v|)_+/(2\pi)$。所求概率等于按权 $K_{T/3}(\arccos x(v))\,dv$ 归一化后对 $w$ 取平均。

`ARGUED` 计算时把 $4\pi K_{T/3}$ 展开成 $\sum_{\ell\ge0}(2\ell+1)e^{-(T/3)\ell(\ell+1)}P_\ell(x(v))$。截到 $L$，写为 $\sum_{m=-L}^L a_m e^{imv}$。实对称性给出 $a_{-m}=a_m$。用方位窗的傅里叶系数，得到联合通过率的截断值

$$
\frac1{16}+\frac1{a_0}\sum_{m=1}^L a_m\frac{1-\cos(m\pi/2)}{\pi^2m^2}.
$$

可把 $x$ 换成 $-1/4+3(z+z^{-1})/8$，用三项递推取出各 Laurent 系数。若正权系数从 $L+1$ 开始的总和为 $R$，由于 $|P_\ell(x)|\le1$，省略公共 $4\pi$ 因子后的分母误差至多为 $R$，分子误差至多为 $R/16$，后者用到 $w$ 的均值。用 500 位二进制球算术，在 $T=1/4,1/16,1/64$ 依次截到 $64,64,256$，得到 $0.19465021488928,\ 0.22267194040862,\ 0.23637696252301$（四舍五入）。

短时赤道两侧的相对方位除以 $\sqrt T$ 趋于方差 $v_*=4/(\pi\sqrt3)$ 的中心正态。固定这两条纬线后，上述一维热核指数在零附近有正二次项、在远处有正能隙，由高斯尾界也可取绝对一阶矩。窗边为直线斜坡，故联合通过率为 $1/4-\sqrt{2v_*/\pi}\,\sqrt{T}/(2\pi)+o(\sqrt T)$。有限时间的首项损失来自靠近窗边的路径。

<a id="mirror-arc-one-prime-two-origin-path-law"></a>

**若每次只用一个素数 $p$ 的各次幂，配对的零点还能看见路径转角的正负吗？** `MODEL` 沿用[零点驱动的双窗扫描](#mirror-arc-prime-zero-scan-window-overlap)。取有向窗宽 $w$ 满足 $e^{iw}=(-3+4i)/5$，令 $b_m=|1-e^{imw}|^2/(4\pi^2m^2)>0$ 及 $c_m=\mathbb E[e^{-imV}]$。预先将第二道窗转过 $\beta$，再在 $\beta\pm\gamma\log(p^a)$ 取配对读数。对固定 $a\ge1$ 求基线扣除后的高度极限，乘以 $-\pi/\log p$。由前述公式，在 $y_a=p^{-a/2}$ 得到的正是

$$
G_\beta(y_a)=\sum_{m\ge1} b_m\operatorname{Re}(e^{im\beta}c_m)y_a^m .
$$

`ARGUED` 对每个参考角，精确知道 $a=1,2,\ldots$ 的极限即确定此幂级数。它在单位圆盘内解析，且 $y_a\to0$。若前 $m-1$ 个实系数已知，从 $G_\beta(y_a)$ 中扣去对应多项式、除以 $y_a^m$ 再令 $a\to\infty$，即提取第 $m$ 个系数。选两个参考角 $0,w$。第一组给出 $\operatorname{Re}c_m$；第二组给出 $\cos(mw)\operatorname{Re}c_m-\sin(mw)\operatorname{Im}c_m$。因 $e^{iw}$ 不是单位根，对所有 $m\ge1$ 都有 $\sin(mw)\ne0$。这样恢复的所有圆周傅里叶系数唯一确定 $V$ 的概率律。

例如恒定转角 $V=\pi/2$ 与 $V=-\pi/2$ 在 $\beta=0$ 时的所有素幂余量相同。改用 $\beta=w$，两者的一次幂系数之差为 $2b_1\sin w=32/(25\pi^2)$。这里每个 $a$ 先固定并取高度极限，随后才由 $a\to\infty$ 提取系数。有限高度的数据要复原高阶系数，还要控制除以 $y_a^m$ 对其误差的放大。

<a id="mirror-arc-prime-aperture-connected-maximum"></a>

**在能放行相同方位份额的窗口中，哪一种最容易看出素幂信号？** `MODEL` 在[零点扫描](#mirror-arc-prime-zero-scan-window-overlap)的光滑经线制备中，让两道窗都使用方位集合 $E$，它是圆周上有限条圆弧之并。圆周测度 $\sigma$ 归一化为一，固定透过份额 $\sigma(E)=\eta\in(0,1)$。其重叠函数仍是 Lipschitz 的，故在 $n=p^a$ 处仍可使用整条扫描的高度极限。置 $y=n^{-1/2}$，记 $f=\mathbf{1}_E$。将该余量乘以 $-\pi/\log p$，得到

$$
S_y(E)=\sum_{m\ge1}|\widehat f(m)|^2y^m
=\tfrac12\left(\int_E\int_E P_y(\theta-\phi)\,d\sigma(\theta)d\sigma(\phi)-\eta^2\right),\qquad
P_y(v)=\frac{1-y^2}{1-2y\cos v+y^2}.
$$

第二个等号来自 $P_y$ 的傅里叶系数 $y^{|m|}$。因泊松核随圆周距离严格递减，圆周重排不等式给出 $S_y(E)\le S_y(I)$，其中 $I$ 是份额为 $\eta$ 的单一连续弧。单弧因此能达到最大的余量绝对值。[圆周卷积重排不等式](https://doi.org/10.1080/17476938908814351)

`ARGUED` 也能在保持份额时将余量任意压小。令 $E_q=\{\theta:q\theta\bmod 2\pi\in I\}$，这是等间隔的 $q$ 条短弧。它的非零频率都是 $q$ 的倍数，第 $qm$ 项等于原来第 $m$ 项，故 $S_y(E_q)=S_{y^q}(I)$。首项是 $y^q\sin^2(\pi\eta)/\pi^2$，其余为 $O_\eta(y^{2q})$。例如 $n=2,\eta=1/4$ 时，$q=1,4,64$ 的未缩放高度余量依次约为 $-0.01133137,\ -0.00316369,\ -2.60247\times10^{-12}$。每个有限 $q$ 的余量仍严格为负，且通光份额完全相同。改变方位窗的排布就能改变素幂读数的可见幅度。

## 原生二拍自旋反号的最小位数

<a id="mirror-arc-two-native-address-negative-lift-bit-cost"></a>

**两拍原生门在射影上闭合、在旋子上却差一个负号，第二个地址至少要改几爻？** `MODEL` 从 $q=1$ 出发，先作用 $(L,R)$，再作用 $(A,B)$，每个三爻旋子为 $(1+u)/2$，纯虚向量 $u$ 的三个坐标各为 $\pm1$。令 $x$ 为 $A$ 与 $L$ 相异的爻数，$y$ 为 $B$ 与 $R$ 相异的爻数。末态是 $AL(BR)^{-1}$。若要把门记录解释为连续自旋路径，对每个单位三爻指定从 $1$ 到该旋子的短大圆弧；一拍内沿左右两条弧同时作双侧作用，次拍从前一拍的末态出发。

`ARGUED` 两个三爻相差 $x$ 位，其积的实部为 $(1-(3-2x))/4=(x-1)/2$。若带符号末态为 $-1$，必须有 $AL=-BR$，故 $x+y=2$。若末态为 $+1$，则 $AL=BR$，故 $x=y$。只要求射影上返回时，这两类都算闭合。恰有两爻改变可以达到负号。例如按虚部的 $i,j,k$ 次序，依次取 $L=(---),R=(--+),A=(+--),B=(-++)$，直接相乘得 $AL=-BR$。

具体次数也能逐项检验。枚举四个三爻各自的八种符号，若 $AL$ 与 $BR$ 相反就按 $(x,y)$ 加一，得到 $(0,2),(1,1),(2,0)$ 的次数分别是 $24,96,24$。若二者相同，则 $(0,0),(1,1),(2,2),(3,3)$ 的次数依次为 $8,96,72,64$。因此在 $x=y=1$ 且已知射影闭合的等权子样本，两类符号恰好各一半。沿规定的连续提升，终止于 $-1$ 的字在 $SO(3)$ 上给出非平凡闭路；重放同一字还会将 $-1$ 送回 $+1$，因为双侧作用与整体变号可交换。这给[射影咽喉与自旋复原](#mirror-arc-klein-spin-periodic-unfolding-control)提供了可由六爻地址逐次核对的闭路实验。

## 前 128 个零点的快门容差阈值

<a id="mirror-arc-zero-index-at-shutter-threshold"></a>

**要保证在前 128 个零点上识别至少 100 次绕行，快门最多可以差多少？** `MODEL` 采用[双素数钟快照](appendix-g-finite-clock-calibration.md#mirror-arc-proper-time-prime-snapshot-probability)，时间以整个实验时长为单位，记 $b=5/9$，$u_{n,p}=\{\gamma_n\log p/(2\pi)\}$，$p=2,3$。两只快门逐次独立地容许误差 $e$，成功要求落在开区间内。第 $n$ 行最能容错的那只快门到最近边界的有符号距离为

$$
m_n(s)=\max_{p=2,3}\min\{u_{n,p}-s,\ s+b-u_{n,p}\}.
$$

记按从大到小排列后的第 $k$ 个值为 $m_{(k)}(s)$。要让每个起点都有至少 $k$ 行经受所有误差，恰需 $e<e_k$，其中 $e_k=\min_{0\le s\le1-b}m_{(k)}(s)$。严格不等式来自碰到窗口边界的快照可以错过绕行。

`CERT` 对前 128 个真实零点，临界的两行都出现在 $s=0$。保持 101 行的阈值是 $e_{101}=b-u_{108,2}$，约为总时长的 $2.313516\%$。保持 100 行的阈值为 $e_{100}=b-u_{25,3}$，约为 $2.732009\%$。达到后一个阈值时，第 25 个零点的素数三快门可以恰在绕行结束时触发，这一行的素数二快门已经在窗口之外。

`ARGUED` 各 $m_n$ 及其次序统计量都由直线 $u_i-s$、$s+b-u_j$ 分段构成，$i,j$ 遍历 256 个相位。最小值只须检查两个域端点及域内的 $s=(u_i+u_j-b)/2$。同斜率的线没有孤立交点。

`CERT` 用 128 位区间算术包围正零点，逐个认证 $h_i=\lfloor10^{10}u_i\rfloor$，以 $(h_i+1/2)/10^{10}$ 作相位中点。取一个计数单位 $1/(36\cdot10^{10})$，相位和候选起点的中点误差各至多 18 个单位，候选处的次序统计量误差至多 36 个单位，因为上述最小、最大和排序取值都对一致误差为 1-Lipschitz。保留离域不超过 18 单位的全部候选。在 $k=101,100$ 两种情况下，除固定起点零外的候选中点读数，都比零处的读数至少高 $37354544$ 个单位。在零处，两项中点读数依次是 $8328656522$ 与 $9835232690$ 个单位，和相邻名次的间距均大于 $32000000$ 个单位。直接比较两只钟到两侧边界的距离，即得到上面的零点编号与右边界公式。[零点区间函数](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)
