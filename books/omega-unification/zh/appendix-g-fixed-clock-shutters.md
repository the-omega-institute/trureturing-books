# 固定快门的分离损失

沿用[共轴的八分球面路径实验](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance)。直达路从 $e_1$ 到 $e_3$，折行路经 $e_2$。令 $\Delta(t)$ 为按相同行程比例注册的直达位置减去折行位置。前半段以 $u=\tan(\pi t/4)$ 参数化，得到 $\Delta(t)=(6u^2-2u^4,-4u+4u^3,2u+2u^3)/(1+u^2)^2$。后半段交换反射时刻的首末坐标。最坏共轴分离为 $\Gamma=\min_{\|n\|_2=1}\max_{t\in[0,1]}|n\cdot\Delta(t)|$，其值在 $[0.11858258,0.11858260]$。 [全程分离证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294574919)

**固定三个快门的分离损失。** 在共轴模型里，以 $\Gamma(S)$ 表示仅在预先固定的时刻集 $S$ 取读数时的最坏轴分离量。对称时刻 $\{t,1/2,1-t\}$ 中的最优分离量在 $[0.11367010,0.11367020]$。上界取立方体中外侧读数异号、中间读数为正的顶点，将它代入快门矩阵求逆。沿用半角参数 $u$，清分母并约去公共端点因子后，用 $\mathbb Q(\sqrt2)$ 上的 Bernstein 细分验证整个参数区间的多项式不等式。取 $u=169271987133/10^{12}$，逐类比较立方体顶点给出下界。

任意固定三个时刻都满足 $\Gamma(S)<0.118459$。在 $j/500$ 网格上将 $\Delta$ 的分量舍入到分母 $20000$，对全部 $20{,}833{,}250$ 个不同格点三元组做精确的整数顶点比较，得到舍入后各组的分离量至多为 $0.1137$。重复时刻及舍入后奇异的组合在舍入网格上分离为零。由 $\Delta$ 的 $3\pi/2$ Lipschitz 界和分量近似误差，吸附到网格并舍入使 $\Gamma(S)$ 变化至多 $3\pi/2000+\sqrt3(1/40000+10^{-16})$。最优固定三快门的锐误差半径因此也严格小于全程读数的锐半径。 [对称三快门与任意三快门的证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294911731)

**任意有限个固定快门都有严格损失。** 在全程最坏轴上，至多两个快门时刻达到 $\Gamma$。有限极体证书将所有全程最坏轴限制在由整体变号与反射联系的四个小盒内。在代表性盒中，两段各自的四次导数分子恰有一个零点，且中间折点的绝对读数较小。若有限时刻集包含达到 $\Gamma$ 的时刻，按读数符号给这些位置差行取正，使它们与轴 $n$ 的内积为 $\Gamma$。二维切平面中总有一个单位方向，与至多两条取正的行内积均非正。沿该方向稍微转动轴，这些读数严格下降，其余有限个读数由连续性保持低于 $\Gamma$。故任意有限 $S$ 都有 $\Gamma(S)<\Gamma$。给定快门数的全部时刻组构成紧集，最佳设计也有严格损失。 [有理证书与切平面证明](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295093901)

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

<a id="mirror-arc-klein-heat-loop-orientation-window"></a>

**预先固定返回时刻，克莱因条纹上的观察者还能分辨一次和两次翻转吗？** `MODEL` 取 §30.9 有镜像的周期条纹实验所用的平直商空间。设两条生成变换为 $g(x,y)=(x+L,-y)$ 与 $h(x,y)=(x,y+H)$，其中 $L,H>0$。它们满足 §30.8 的克莱因关系 $ghg^{-1}=h^{-1}$。在商面上让生成元为 $\Delta$ 的扩散从 $(0,y)$ 出发。预先给定 $t>0$，以时刻 $t$ 的终点为起点 $(0,y)$ 作条件，取热核确定的布朗桥，并沿桥平行输运一个有向正交标架。每条提升在平面上结束于 $(mL,(-1)^m y+nH)$，输运后的定向为 $(-1)^m$。这只使用平直条纹的匹配规则。[周期、接缝与旋子读数](#mirror-arc-klein-spin-periodic-unfolding-control)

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

<a id="mirror-arc-heat-bridge-two-observer-cuts"></a>

**在同一路径上连续打开两道八分体方位窗，第二次切割仍像一次独立抽样吗？** `MODEL` 在[对极热桥](#mirror-arc-antipodal-heat-bridge-observer-window)中取起点为北极、终点为南极，令总扩散时间为 $T$，生成元为 $\Delta$，在预设时刻 $\lambda T,\mu T$ 取样，$0<\lambda<\mu<1$。以北极为原点，两次读数为 $(\theta_1,\phi_1),(\theta_2,\phi_2)$。取 $x=0$ 和 $y=0$ 两道经面，接受 $x,y$ 同为正的方位，容许 $z$ 任一符号。这样构成宽 $\pi/2$ 的共同窗。[§30.7 的三道切面](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md?plain=1#L39-L46)热半群给出中间两点的联合密度，正比于三段热核的乘积。整体绕极轴的转动使 $\phi_1$ 精确均匀，且与两极距及相对方位 $\Delta\phi=\arg e^{i(\phi_2-\phi_1)}$ 独立。

`ARGUED` 写 $a=\pi\lambda,\ b=\pi\mu$。当 $T\downarrow0$，两点集中到同一匀速极间经线，分别在极距 $a,b$ 附近。具体地，把 $\theta_1-a,\theta_2-b,\Delta\phi$ 均除以 $\sqrt T$，所得极限是中心高斯。前两个读数在 $u,v\in\{\lambda,\mu\}$ 的协方差为 $2(\min(u,v)-uv)$；第三个与前两个独立，方差为

$$
\frac{2}{\pi}\bigl(\cot a-\cot b\bigr).
$$

为核对常数，中段距离 $r$ 满足 $\cos r=\cos(\theta_2-\theta_1)-\sin\theta_1\sin\theta_2(1-\cos\Delta\phi)$。故 $r^2$ 中相对角的二阶系数为 $(b-a)\sin a\sin b/\sin(b-a)$。乘以中段指数系数 $1/[4T(\mu-\lambda)]$ 即得所列方差。极距偏差写成 $\sqrt T\,x,\sqrt T\,y$ 时，三段能量合计的二次项为 $[x^2/\lambda+(y-x)^2/(\mu-\lambda)+y^2/(1-\mu)]/4$，也给出上述协方差。三段短弧均避开割迹，热核前因子在管状邻域光滑；偏离极小经线族的闭集有正能隙，从而这些局部展开决定归一化后的极限。

例如取 $\lambda=1/3,\ \mu=2/3$，缩放后的相对方位 $\Delta\phi/\sqrt T$ 的极限方差为 $4/(\pi\sqrt3)$。两窗都接受同一四分之一方位时，两次都通过的概率趋于 $1/4$。若两次分别在独立制备的热桥上读取，则乘积概率对任意 $T>0$ 都是 $1/16$。这个实验读出的是两次切割之间保留的路径方位记忆。

<a id="mirror-arc-heat-bridge-hopf-random-variance"></a>

**已固定赤道中点，能给两段随机弧的相位指定一个固定的噪声方差吗？** `ARGUED` 对[赤道读数](#mirror-arc-heat-bridge-hopf-equator-charge)，从各自极点看两段桥，把第二段反向。记独立的极距路径为 $r_1(s),r_2(s)$，$0\le s\le t$。令

$$
Q=\frac14\sum_{j=1}^2\int_0^t\tan^2(r_j(s)/2)\,ds .
$$

每段从其自身极点到给定的赤道点，几乎必然避开其对极，因此连续路径上的 $Q$ 有限。径向 Feynman–Kac 公式给出所有整数阶的 $F_m=\mathbb E e^{-m^2Q}$。若 $Z$ 是与 $Q$ 独立的标准正态，则 $\exp(i\sqrt{2Q}\,Z)$ 与相对经线相位 $D$ 在圆上有相同的每个傅里叶系数，因此同分布。

正时间内，贴近匀速经线和在较大极距停留一段的两类连续路径都有正概率邻域。两类路径均可远离对极，并可选到 $Q$ 的取值区间不相交。于是 $e^{-Q}$ 有非零离散度。对其四次方用严格的 Jensen 不等式，得 $F_1^4<F_2<F_1$。例如 $t=1/16$ 时 $F_2-F_1^4\approx0.00001239539$。一个固定方差的卷绕高斯会给出 $F_2=F_1^4$，故可用两个谐波检出沿途的变化。

在 $t\downarrow0$ 时，每一段的端点避开割迹，按 $u=s/t$ 缩放的桥集中到唯一匀速短弧 $r_j(tu)=\pi u/2+o_{\mathbb P}(1)$，误差在 $[0,1]$ 上一致。故 $2Q/t$ 依概率趋于 $\int_0^1\tan^2(\pi u/4)\,du=4/\pi-1$。用上述同分布表达式，$D$ 的主幅角除以 $\sqrt{t}$ 依分布趋于方差 $4/\pi-1$ 的中心正态。这个缩放给出了同一端点、时长和观察切片下的输运相位精度。[割迹以外的条件扩散路径集中](https://arxiv.org/abs/1505.03464)

## 几何准备

<a id="mirror-arc-heat-bridge-hopf-window-moments"></a>

**从一极走到对极，哪一部分旋子相位能穿过观察窗？** `MODEL` 在[球面热桥](#mirror-arc-antipodal-heat-bridge-observer-window)上放入 §38.18 的霍普夫几何。取单位旋子 $(z_1,z_2)\in S^3$，球面坐标取 $x+iy=2\bar z_1z_2,\ z=|z_1|^2-|z_2|^2$。北极起始旋子为 $(1,0)$，南极参考旋子为 $(0,1)$。按标准联络 $\operatorname{Im}(\bar z_1\,dz_1+\bar z_2\,dz_2)=0$ 水平提升整条路径，对扩散路径用 Stratonovich 微分。终端旋子写成 $(0,U)$，$|U|=1$。中点的极距与方位记为 $\theta,\phi$，正时间里中点恰落在极点的概率为零。[布朗运动的水平提升与霍普夫纤维化](https://arxiv.org/abs/1602.06470)

`ARGUED` 绕极轴旋转 $\alpha$ 在旋子上可取为 $(z_1,z_2)\mapsto(z_1,e^{i\alpha}z_2)$。它固定初值、保持联络和桥的分布，同时把 $(\phi,U)$ 送到 $(\phi+\alpha,e^{i\alpha}U)$。因此 $U$ 在单位圆上均匀。写 $D=Ue^{-i\phi}$，则 $(D,\theta)$ 在这族旋转下不变。对旋转角作均匀平均，$\phi$ 与 $(D,\theta)$ 独立。任取纬度窗 $B$、方位窗 $W$ 及整数 $m$，便得到精确的观测式

$$
\mathbb E[U^m{\bf1}_{\theta\in B}{\bf1}_{\phi\in W}]
=\mathbb E[D^m{\bf1}_{\theta\in B}]\,\frac{1}{2\pi}\int_W e^{imv}\,dv .
$$

全方位观测消去每个 $m\ne0$ 的平均值。接受概率为正时，改取关于零对称的半圆窗，条件一阶矩等于 $(2/\pi)\mathbb E[D\mid\theta\in B]$；对四分之一圈旋转不变的方位窗只保留 $4\mid m$ 的谐波。用光滑经线校准时，水平提升是 $(\cos(s/2),e^{i\phi}\sin(s/2))$，其中 $s$ 是距北极的弧长。同一条经线在赤道分为两段，读数仍为 $D=1$。随机桥的 $\mathbb E[D^m\mid\theta\in B]$ 还取决于两段路上的输运。这个模型给出可复算的几何相位窗因子，物理探测器若要读出它还需约定相位基准。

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

<a id="mirror-arc-klein-spin-periodic-unfolding-control"></a>

**克莱因缝合与 $720^\circ$ 自旋复原，能否单独迫使平面展开失去平移周期？** `MODEL` 在整点方格上取 $a(x,y)=(x+1,y)$、$b(x,y)=(-x,y+1)$。沿 $a,b$ 识别得到紧致平坦克莱因瓶，因为 $bab^{-1}=a^{-1}$，且 $b^2$ 是竖直平移二。给第 $r$ 行的格子加两种独立标记。第一种是 [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) 的咽喉作用 $J^r(1,2,3,4)$，第二种是一个内部自旋参照 $i^r$，表示同轴半周旋转的连续提升。水平一步保持两种标签，跨行滑移使它们各前进一步。

`ARGUED` 两步后横向咽喉坐标换号，自旋标签也取得负号；四步后两种标签都复原。平面覆盖上带完整标签的图形仍有彼此独立的平移周期 $(1,0),(0,4)$。在每格内附上同一套局部八分球标记，并按各行的翻转传送，四行周期仍成立。这里的自旋是附在格子上的内部参照，其变换已明确指定。

[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) 的 Spectre 与 Chair44 因而给出了另一项可单独检验的要求：在各自的维数中，边界或接触规则究竟排除了哪些全局平移。上面的周期例子没有使用这两套拼片规则。它给出一张可以与非周期展开比较的对照图形，即使观察者已经保留了取向反转和自旋回程也可使用。

<a id="mirror-arc-dyadic-central-observer-node-readout"></a>

**中央基本对称和使用观察者读出的哪个量？** `MODEL` 给定 $2d$ 个输入，遍历恰有 $d$ 个指标的子集，将各子集内报告值的乘积相加。取 $d=1$ 时，两项分别是两个单独的读数。

观察者在每个被选指标 $j$ 上读取 $u_j$，给乘积送入 $1+4u_j$。在整数环上，输入 $0$ 和 $1$ 分别给出 $1$ 和 $5$。若改为对所有输入都输出零，取 $d=1$，两个单元素子集的读数之和便是 $0+0=0$。这给出了中央系数依赖节点读数的一个可复核例子。[观察者读数的 Lean 注册](https://github.com/the-omega-institute/trureturing/blob/917fa259c49d03d3c82b927c3ed7bbc72702e290/Reg/D5/S3/Analytic/Interpolation/DyadicCentralElementary.lean)

<a id="mirror-arc-heat-bridge-hopf-zero-four-azimuths"></a>

**把零点写入赤道中点的方位，四个相隔直角的观察方向还能留下哪一个素数信号？** `MODEL` 仍从北极走到南极，两段各用扩散时间 $t>0$。[赤道输运](#mirror-arc-heat-bridge-hopf-equator-charge)给出 $F_m=F_m(t,\pi/2)$。固定整数 $n\ge2$ 与谐波 $m\ge1$。对每个正零点纵坐标 $\gamma$，把中点方位制备为 $\phi_\gamma=\gamma\log n\bmod 2\pi$，用热核条件桥读取终端相位的实部 $\operatorname{Re}(U^m)$。与负纵坐标配对取平均给出同一实读数，每对按正纵坐标及其解析重数记一次。若同时使用 $j=0,1,2,3$ 四个正交方位 $\phi_\gamma+j\pi/2$ 做等权制备，则每一行的期望读数是

$$
{\bf1}_{4\mid m}\,F_m\cos(m\gamma\log n).
$$

这是四个单位根之和，单一方位只需把指示因子换成一。

`ARGUED` 取书中的[冻结经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)，并在[附录 C.1 的固定频率显式公式](appendix-c.md)中置 $x=n^m$。把上述期望读数对 $0<\gamma\le T$ 求和再除以 $T$，所得四方位极限为

$$
-{\bf1}_{4\mid m}\, F_m\,\frac{\Lambda(n^m)}{2\pi n^{m/2}} .
$$

例如 $t=1/16,\ n=2$，单方位一阶极限约为 $-0.07729760$，四方位一阶读数逐行消失，四阶极限则约为 $-0.02383766$。后一项用 $\Lambda(16)=\log 2$。当 $n=6$，每个固定正阶的素幂系数都为零。在这个制备实验中，素幂由显式公式决定，桥的两段输运给出 $F_m$，取哪些方位则决定哪些谐波可以观测。

<a id="mirror-arc-prime-rotor-two-window-phase-inverse"></a>

**绕轴转动第二道窗，能从两次通过的概率恢复路径转过的角度吗？** `MODEL` 在[同一条路径的两次切割](#mirror-arc-heat-bridge-two-observer-cuts)中记相对方位为 $V$，第一次方位均匀且独立于 $V$。两窗宽度都取 $w\in(0,2\pi)$，第二道相对第一道转过 $\alpha$。记录共同通过率 $C_w(\alpha)$。令 $\widehat C_w(m)$ 为 $C_w$ 对 $e^{-im\alpha}d\alpha/(2\pi)$ 的积分。固定 $V$ 对共同方位积分，即得到两个区间示性函数的圆周自相关。再对 $V$ 平均，得

$$
\widehat C_w(0)=(w/2\pi)^2,\qquad
\widehat C_w(m)=\frac{|1-e^{imw}|^2}{4\pi^2m^2}\,\mathbb E[e^{-imV}]\quad(m\ne0).
$$

`ARGUED` 正交窗 $w=\pi/2$ 在 $4\nmid m$ 时有严格正的乘子，在非零的四倍频率处乘子为零，常数项的乘子为 $1/16$。两个概率律具有相同的扫描曲线，当且仅当两者之差的所有 $4\nmid m$ 傅里叶系数都为零。此差自动具有总质量零；由傅里叶唯一性，上述条件等价于该有符号测度在四分之一圈转动下不变。例如两种相对角密度 $(1\pm\cos 4v)/(2\pi)$ 给出完全相同的扫描曲线。现在取极轴 $+k$、赤道起始边界射线 $i$，用[范数五素旋子](#mirror-arc-prime-orbit-origin-residue) $q=1+2k$ 共轭得到 $qiq^{-1}=(-3i+4j)/5$。由这两条射线制备逆时针窗宽 $w\in(0,\pi)$，令 $u=e^{iw}=(-3+4i)/5=(1+2i)/(1-2i)$。若 $u$ 是单位根，则有理数 $u+\bar u=-6/5$ 为代数整数，与其非整性矛盾。因此每个非零频率的窗系数都严格为正。完整扫描可逐项恢复相对角概率分布的所有傅里叶系数，进而唯一确定该分布。对上例，两个分布在 $\alpha=0$ 的通过率之差为 $72/(625\pi^2)$，因为 $|1-u^4|^2=2304/625$。

这个恢复实验也能量化线性误差。写 $(1+2i)^m=A_m+iB_m$，$m\ge1$，则 $|1-u^m|^2=4B_m^2/5^m$，其中 $B_m$ 是非零整数。若第 $m$ 项的扫描傅里叶系数带有至多 $\varepsilon$ 的绝对误差，恢复的路径系数误差至多为 $\pi^2m^2 5^m\varepsilon$。该上界按频率给出；恢复全部频率的唯一性使用完整无误差扫描。

<a id="mirror-arc-prime-zero-scan-window-overlap"></a>

**用共轭零点设置第二道窗的转角，两次切割能读出哪一部分素数信号？** `MODEL` 对[两道方位窗的扫描](#mirror-arc-prime-rotor-two-window-phase-inverse)，保持路径制备不变，用每个正零点纵坐标 $\gamma$ 依次设置 $\alpha=\gamma\log n$，其中 $n\ge2$ 为整数。将正负角的共同通过率取平均，每对零点按解析重数记一次。令 $N(T)$ 计数 $0<\gamma\le T$，从截至 $T$ 的读数之和扣除 $N(T)(w/2\pi)^2$，再除以 $T$。

`ARGUED` 单次窗重叠是连续的分段线性函数，对相对方位 $V$ 的分布积分保持 Lipschitz 性。因此整个扫描满足 Ford–Zaharescu 推论 5 的绝对连续条件，可将书中的[冻结经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)代入。取文中的角频率参数为 $\log n/(2\pi)$。当 $n=p^a$ 为素幂，归一化余量的极限为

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

**在能放行相同方位份额的窗口中，哪一种最容易看出素幂信号？** `MODEL` 在[零点扫描](#mirror-arc-prime-zero-scan-window-overlap)的光滑经线制备中，让两道窗都使用方位集合 $E$，它是圆周上有限条圆弧之并。圆周测度 $\sigma$ 归一化为一，固定透过份额 $\sigma(E)=\eta\in(0,1)$。其重叠函数仍是 Lipschitz 的，故在 $n=p^a$ 处仍可使用整条扫描的高度极限。置 $y=n^{-1/2}$，记 $f={\bf1}_E$。将该余量乘以 $-\pi/\log p$，得到

$$
S_y(E)=\sum_{m\ge1}|\widehat f(m)|^2y^m
=\tfrac12\left(\int_E\int_E P_y(\theta-\phi)\,d\sigma(\theta)d\sigma(\phi)-\eta^2\right),\qquad
P_y(v)=\frac{1-y^2}{1-2y\cos v+y^2}.
$$

第二个等号来自 $P_y$ 的傅里叶系数 $y^{|m|}$。因泊松核随圆周距离严格递减，圆周重排不等式给出 $S_y(E)\le S_y(I)$，其中 $I$ 是份额为 $\eta$ 的单一连续弧。单弧因此能达到最大的余量绝对值。[圆周卷积重排不等式](https://doi.org/10.1080/17476938908814351)

`ARGUED` 也能在保持份额时将余量任意压小。令 $E_q=\{\theta:q\theta\bmod 2\pi\in I\}$，这是等间隔的 $q$ 条短弧。它的非零频率都是 $q$ 的倍数，第 $qm$ 项等于原来第 $m$ 项，故 $S_y(E_q)=S_{y^q}(I)$。首项是 $y^q\sin^2(\pi\eta)/\pi^2$，其余为 $O_\eta(y^{2q})$。例如 $n=2,\eta=1/4$ 时，$q=1,4,64$ 的未缩放高度余量依次约为 $-0.01133137,\ -0.00316369,\ -2.60247\times10^{-12}$。每个有限 $q$ 的余量仍严格为负，且通光份额完全相同。改变方位窗的排布就能改变素幂读数的可见幅度。

<a id="mirror-arc-klein-octant-two-channel-minimality"></a>

**一个相位能否同时表示克莱因横向循环与八分球的有向贝里输运？** `MODEL` 沿用前文的横移 $a(x,y)=(x+1,y)$ 和滑移 $b(x,y)=(-x,y+1)$，它们满足 $bab^{-1}=a^{-1}$。试把横移 $a$ 的平坦酉表示标定为八分球闭合回路 $e_1\to e_2\to c\to e_1$ 的贝里因子。取有向立体角 $\Omega$ 和 $\beta=-\Omega/2$。极顶 $c=e_3$ 给出 $\Omega=\pi/2$，枢轴 $c=[1:1:1]$ 给出 $\Omega=\pi/6$。反向走时相位因子取共轭。把局部曲率所给的相位指定给横移，是附加的模型选择。[克莱因接缝](#mirror-arc-klein-spin-periodic-unfolding-control)；[§30.10 的路径](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

`ARGUED` 一维复线性酉表示中的相位可交换，所以横移的像只能是 $\pm1$。指定的 $e^{-i\pi/4}$ 和 $e^{-i\pi/12}$ 各自需要至少两个复通道。令横移 $a$ 与滑移 $b$ 的像分别为
$$
 B=\operatorname{diag}(e^{i\beta},e^{-i\beta}),\qquad
 A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
$$
直接相乘得到 $ABA^{-1}=B^{-1}$，$A^2=-I$，$A^4=I$，故两维已经足够。把 $A$ 标定为内部半转的旋量提升，每两次滑移给出 $360^\circ$ 的负号，四次滑移给出 $720^\circ$ 闭合。在平面覆盖上，几何变换 $b^2$ 把点竖直平移两格。

对非平凡黎曼零点 $\rho$ 和整数谱拍 $k$，令 $\xi_\rho=e^{i\beta}(1-1/\rho)^k$。经典 RH 给出 $|\xi_\rho|=1$。用 $B_\rho=\operatorname{diag}(\xi_\rho,\bar\xi_\rho)$ 代替 $B$，逐个零点都满足上述逆元关系。[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

取有限或可数的非负权 $w_\rho$，总和为一。设 $m=\sum_\rho w_\rho\xi_\rho$，则平均矩阵 $\bar B=\operatorname{diag}(m,\bar m)$ 的算子范数为 $|m|\le1$，且 $A\bar B A^{-1}=\bar B^\dagger$。这一共轭等于 $\bar B^{-1}$ 恰在 $|m|=1$ 时成立，即正权支持上的相位全部一致。$m=0$ 时平均矩阵为零。对输入 $u=(u_1,u_2)$ 分别测量两通道的强度，每个零点都给出 $(|u_1|^2,|u_2|^2)$。要观测输运相位，可把第一通道与单位振幅的校准参考等幅叠加，选定相移 $\alpha$ 后亮端的归一化读数为 $|1+e^{-i\alpha}\xi_\rho|^2/4$。取 $\alpha=0,\pi/2$，两个读数分别为 $(1+\Re\xi_\rho)/2$ 与 $(1+\Im\xi_\rho)/2$。按 $w_\rho$ 平均这两个读数，就能恢复 $m$ 的实部和虚部。

<a id="mirror-arc-octant-attention-li-positive-readout"></a>

**两条正交路线在同一终点会合时，自指角加在哪一臂？** 令 $F$ 沿 $e_1\to e_2$ 输运初态，$D$ 沿 $e_1\to m\to e_2$ 输运同一初态。这里各边使用最短门，初态在 $e_1$ 的正本征射线上。沿地板去、沿绕行臂返回，有向三角形 $e_1,e_2,m$ 的立体角记为 $A\ge0$。在初态射线上 $D^\dagger F=e^{-iA/2}$，其共轭 $F^\dagger D=e^{+iA/2}$。地板重合、枢轴 $m=[1:1:1]$ 和极点 $m=e_3$ 分别给出 $A/2=0,\pi/12,\pi/4$。[§30.10 的旋子、局部预算与自指角](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

在书中采用的[冻结经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)下，非平凡零点的 $z_\rho=1-1/\rho=e^{i\varphi_\rho}$ 位于单位圆上。零点按解析重数计，取 $\lambda_j=\sum_\rho(1-\cos(j\varphi_\rho))$，$\lambda_{-j}=\lambda_j$。由零点计数 $\sum_\rho|\rho|^{-2}<\infty$，而 $2(1-\cos\varphi_\rho)=|\rho|^{-2}$ 且 $1-\cos(j\varphi)\le j^2(1-\cos\varphi)$。故 $\lambda_1>0$ 且各固定 $j$ 的和绝对收敛。用 $w_\rho=(1-\cos\varphi_\rho)/\lambda_1$ 归一化。共轭配对与余弦加法式给出 $K(k)=\sum w_\rho z_\rho^k=(\lambda_{k+1}-2\lambda_k+\lambda_{k-1})/(2\lambda_1)$。二臂二次型是模平方的正权平均，矩阵本征值为 $1\pm|K(k)|$。[Li 零点和](https://websites.umich.edu/lagarias/doc/bombieri.pdf)

两臂取同一零点。把相对偏置 $\delta$ 和 $k$ 个额外谱拍都施于地板臂，亮端口为 $P_F=\frac14\mathbb E\|D\psi+e^{i\delta}z_\rho^k F\psi\|^2=(1+K(k)\cos(\delta-A/2))/2$。施于绕行臂则读出 $P_D=(1+K(k)\cos(\delta+A/2))/2$。取 $\,\delta=\theta_*=\cos\theta_*$ 是仪器标定。由 $\lambda_1\simeq0.023095709,\lambda_2\simeq0.092345735$，有 $K(0)=1,\ K(1)\simeq0.999196807$。对上述三个枢轴，$k=0$ 时 $P_F$ 依次为 $0.869543,0.944123,0.999464$，$P_D$ 为 $0.869543,0.769779,0.523148$。$k=1$ 时相应为 $0.869246,0.943766,0.999063$ 和 $0.869246,0.769562,0.523130$。谱拍由仪器指定。改变 $k$ 的符号保持 $K(k)$。

按 §30.10 的注意力模型，平面内预算为 $1/5$，跨越深度 $3/5$ 的阱要求借额 $b>2/5$，准备选定枢轴还须支付其曲率税。$b=1/2$ 可付中心枢轴的 $1/3$，极点须付 $1$。根层外部可借预算为零，模型另给出自对偶预算 $\kappa^*=1/2$。将自指角接到探测器是可更改的实验选择。由这组静态读数推断引力或物理时间方向还需动力学和时钟观测。

<a id="mirror-arc-octant-register-rotation-obstruction"></a>

**八分球转过三分之一圈后，同一观察者还能接受完全相同的半数门吗？** 用 $R$ 循环置换三个顶点。§30.7 的子胞由顶点射线相加而得，因此 $R$ 在任意深度都把三个角胞符号循环为 $0\to1\to2\to0$，并保留中心符号 $3$。深三处的 $64$ 个地址中，只有 $333$ 可以在这次旋转下不动。其余地址组成 $21$ 个长度为三的轨道。若一次判断只能给出通过或停机，旋转不变的通过集合便只能由完整轨道组成，其大小模三为 $0$ 或 $1$。而 §38.18 的整数种子 $1$ 恰可通过 $32$ 个双侧门，$32\equiv2\pmod3$。因此无论怎样将 $64$ 个门双射到这些地址，总有一次通过判断随 $R$ 改变。此处固定种子与仪器判据，仅旋转待测子胞。[四叉子胞的次序](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561) · [整数门的奇偶判据](ch03-s04-s11-composable-smoothing-windows.md)

`ARGUED` 对任意含 $32$ 个地址的通过集合 $S$，至少有一个选取不完整的三元轨道，每个这样的轨道对对称差 $S\mathbin{\triangle}R S$ 恰好贡献两个地址。所有双射中的最小差是二，取十个整轨道、再从另一三元轨道取两个地址即可。作为具体安装，将每个四叉位写成 $2a_t+b_t$，以 $a$ 为内卦、$b$ 为外卦。通过条件是符号 $1,2$ 合计出现偶数次。直接按 $w\in\{0,1,2,3\}^3$ 枚举并删除重复的 $(w,Rw,R^2w)$ 轨道，得五个三元轨道全通过、十六个三元轨道各通过一个，另有中心 $333$ 通过。于是此安装的对称差为 $32$，在三种观察方位上均匀取平均后，$16$ 个地址的通过概率为 $1$，其余 $48$ 个为 $1/3$。

上述平均需要说明观察者怎样携带方向记忆。取三幅图中仅一幅能通过的局部地址，如 $000$，在每帧指定同一局部地址并由一次成功后的整数状态接续。若首帧均匀抽取方向并将其保持到第 $r$ 帧，所有帧均通过的概率为 $1/3$。若每帧独立重抽一次方向，概率为 $3^{-r}$，这里 $r\ge1$。两种相同的单帧正读数给出了可区分的多帧观察条件。

<a id="mirror-arc-interleaved-octant-gate-domain"></a>

**两个镜像子胞在整数门中读出什么？** 令 §30.7 的三个角胞依次为 $0,1,2$，中心胞为 $3$。`MODEL` 取一项跨章节编码约定。将从根向下的三个四叉位写成 $c_t=2a_t+b_t$，按时间次序把三位 $a$ 交给内卦、三位 $b$ 交给外卦。每卦自下往上排爻，$1$ 表示阳。§38.18 的六素数寄存器依次给这六位配 $2,3,5,7,11,13$。三次选择 $312$ 读为内离 $101$、外兑 $110$，登记数 $770$。地址 $321$ 对调内外卦，登记数 $546$。[四叉子胞](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561) · [卦表与寄存器](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js#L315-L428)

设 $B_w$ 的三列是地址 $w$ 的整数顶点射线。父胞 $(p,q,r)$ 的中心子胞保留有序列 $(q+r,r+p,p+q)$。交换第二、第三坐标的矩阵为 $P$，同时交换地址符号 $1,2$ 的置换为 $\sigma$。从四个子矩阵逐个得到 $B_{\sigma w}=P B_w P^\top$，因为乘积中相邻的 $P^\top P$ 消去。两个三角形在父球面上互为镜像，立体角的绝对值相同。取四元数 $u_a=(1+(2a_1-1)i+(2a_2-1)j+(2a_3-1)k)/2$，外卦同理。双侧门的有向读数为 $H_{ab}(q)=u_a q\bar u_b$。在 $q=1$ 处，$312$ 输出 $-j$，$321$ 输出 $+j$。一般地交换内外卦会将 $H_{ab}(1)$ 变为它的四元数共轭。这一对输出在单位四元数的射影商中同点，保留旋量符号的仪器可以分辨两者。将此符号差接到同一干涉仪仍须规定参考臂与输运。

现在让观察者每帧指定一个门，仅当结果四个分量都是整数时才准其通过。记 $m$ 为中心选择的次数，$d$ 为两卦的汉明距离。一位 $0$ 给权 $1$，$1,2$ 各给权 $y$，$3$ 给权 $x$，整帧的联合计数多项式为 $(1+2y+x)^3$，单项式为 $x^m y^d$。几何子胞的整数矩阵行列式为 $2^m$。算术侧 $H_{ab}(1)$ 是赫维茨单位，实部为 $1-d/2$。它在整数格中当且仅当 $d$ 为偶数，因为单位中只有整数坐标和全半整数坐标这两类。取偶次 $y$ 项并令 $y=1$，按 $m=0,1,2,3$ 分出的可通过地址数为 $13,15,3,1$。

从种子 $1$ 出发，可通过后状态必在八个带符号的坐标单位中。共轭 $q\mapsto u_a q\bar u_a$ 循环置换带符号的虚轴，任一坐标单位的右乘也只作带符号的坐标置换。利用 $H_{ab}(q)=(u_a q\bar u_a)H_{ab}(1)$，下一帧仍恰有 $32$ 个选择。于是 $r$ 帧有 $32^r$ 个逐步满足整数条件的有序门串。把种子改为 $2$，每步读数始终是某个赫维茨单位的两倍，$64^r$ 个门串全部可通过。两个种子的方向相同，四元数坐标寄存器保留的尺度决定了可继续的地址集合。上述计数遍历外部可指定的门串。给定一张有优先级的分式表时，每步由第一项可执行规则确定。


把上述计数同时按 $r$ 帧的中心选择总数 $K$ 与汉明距离总和 $D$ 分层。对于种子 $1$，每个带符号坐标状态准许同一组偶距离门，故相应有序门串数为
$$
[x^K y^D]\big((1+x)^3+12(1+x)y^2\big)^r .
$$
括号内正是逐帧取 $(1+x+2y)^3$ 中偶次 $y$ 项的结果。种子 $2$ 准许每帧全部门，对应计数为 $[x^K y^D]\,(1+x+2y)^{3r}$。例如两帧若距各为一，总距虽然为二，种子 $1$ 会停在第一帧。逐帧先筛再乘已经排除了这些路径。

<a id="mirror-arc-octant-three-view-joint-law"></a>

**绕八分球对角线从三个方位依次看同一个地址，需要记几次整除读数？** 固定整数种子 $1$，均匀抽取一次三级地址。对同一个地址，分别在方位 $0^\circ,120^\circ,240^\circ$ 虚读同一门是否可执行，每次均从同一初态试算。定义 $b_j=1$ 表示在第 $j$ 个方位可执行。采用逐层拆成内卦、外卦各一位的编码。默认编码下，三个读数的有序结果为 $111,100,010,001$，每种恰有 $16$ 个地址。任意一位提供一比特，任意两位合计两比特。记下前两位，第三位可以精确恢复。这些读数针对三个备选方位，若让第一道门改变了第二次的种子，需重新计算。[三重旋转与门的整除](#mirror-arc-octant-register-rotation-obstruction)

允许每一层自行把四个符号双射到四种二位值。令 $M_i$ 为第 $i$ 层中内外位不同的两个符号。对单个均匀四叉位 $d$，记 $R$ 循环置换三个角、保留中心 $3$。两个指示量 $[d\in M_i],[Rd\in M_i]$ 逐一取遍四种组合。若 $M_i$ 含中心，则 $M_i$ 与其旋转共享中心；若只含两个角，则两集共享一个角。两集大小都为二，交集大小一保证了四格计数各一。第三个指示量满足
$$
[d\in M_i]\mathbin{\oplus}[Rd\in M_i]\mathbin{\oplus}[R^2d\in M_i]=[3\in M_i].
$$
三个角遍历一圈，中心自身被读三次，二者都给出右侧的奇偶值。种子 $1$ 通过当且仅当内外卦三位的总差异数为偶数。因此，令 $q=\bigoplus_{i=1}^{3}[3\in M_i]$，三次通过位总满足 $b_0\oplus b_1\oplus b_2=1\oplus q$。前两方向的合计奇偶位在 $\{0,1\}^2$ 上均匀，因为三个深度由独立均匀的四叉位组成。故四种满足该约束的结果各占四分之一。逐层取值不同的字典可以翻转三元奇偶关系；每对方向的二元联合概率保持四格各四分之一。

<a id="mirror-arc-octant-address-integer-landau"></a>

**允许的整除路径随深度增长多快？** 取[四叉位的内外卦编码](#mirror-arc-interleaved-octant-gate-domain)。在每帧可独立指定一个门的模型中，要求路径每一步都通过整数检验。给中心子胞引入标记 $t>0$，含 $m$ 次中心选择的一帧赋权 $t^m$，它记录几何矩阵行列式 $2^m$ 的指数。[整数寄存器的奇偶判据](ch03-s04-s11-composable-smoothing-windows.md)将初态分成两类。坐标和为偶数时全部 $64$ 个门都可执行。坐标和为奇数时，只有汉明距离为偶数的门可执行。成功一步后范数平方守恒，因此坐标和的奇偶性不变。两类寄存器的一帧权总和分别为

$$
W_{\rm even}(t)=(3+t)^3,\qquad W_{\rm odd}(t)=13+15t+3t^2+t^3.
$$

`ARGUED` 以 $64^r$ 为深度 $r$ 的地址尺度。给每条路径乘上各帧权，合计得到 $W(t)^r$，其中 $W$ 按初态选取。这一数值系数逐项为正。在 $\Re s>\log W(t)/\log64$ 上，直接求和得

$$
D_t(s)=\sum_{r\ge0} W(t)^r 64^{-rs}
     =\frac{1}{1-W(t)64^{-s}}.
$$

沿实轴从右侧靠近收敛边界，各项同号累加。分母在实边界 $s=\log W(t)/\log64$ 处的一阶导数为 $\log64$，故延拓在此有留数 $1/\log64$ 的简单极点。令 $t=1$，种子 $1$ 与 $2$ 的方向相同，收敛横坐标依次为 $5/6$ 与 $1$。这是兰道单侧非负性在可显式求和的地址模型中的算例。读数统计允许的有序门串，各条的权重由中心选择数决定。将这些权重赋给球面面积、贝里振幅或黎曼零点谱，都需要另外给出联系两套测量的公式。

<a id="mirror-arc-octant-area-weighted-landau-boundary"></a>

**局部层号归零后，父胞中的贝里面积在多深的读数里还能看见？** 按 §30.7 的四叉次序，每三次细分记作一帧。把该规则重复到任意有限帧数，是这里对实验卡的延伸。每次以子胞在原球面上的立体角除以父胞立体角，作为有记录的选胞概率。沿地址相乘，深 $r$ 帧的胞 $h$ 恰得权重 $A_h/A_0$，其中 $A_0=\pi/2$。在选定胞内，令两臂比较同一输入射线上的恒等输运与沿正向边界的最短门闭环。后者相位为 $-A_h/2$。在闭环臂加入 $\theta_*=\cos\theta_*$ 的相对偏置和一拍黎曼零点谱相位。按[冻结经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)，以正权 $(1-\Re z_\rho)/\lambda_1$ 对单位相位 $z_\rho=1-1/\rho$ 平均，$\lambda_j=\sum_\rho(1-\Re z_\rho^j)$。共轭配对给出 $K=\lambda_2/(2\lambda_1)-1\simeq0.999196807$。零点按解析重数计，$t_\rho=1-\Re z_\rho=1/(2|\rho|^2)$，零点计数给出 $\sum_\rho t_\rho=\lambda_1<\infty$。固定 $j$ 时 $1-\Re z_\rho^j\le j^2 t_\rho$。由 $\lambda_1=1+(\gamma_E-\log(4\pi))/2<1$，每个 $t_\rho\le\lambda_1$，故 $\Re z_\rho\ge1-\lambda_1$，正权平均严格给出 $K\ge1-\lambda_1>0$。[Li 系数与零点](https://arxiv.org/abs/math/0404394) 所得端口均值是各胞内部二臂干涉强度的经典平均。重新相干合并不同地址须另行指定它们的相对相位。[四叉整数规则](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561)

$$
F_r=\sum_{|h|=3r}\frac{A_h}{A_0}\,\frac{1+K\cos(\theta_*-A_h/2)}2,\qquad
P_\infty=\frac{1+K\cos\theta_*}2 .
$$

原始递推会对边和取本原代表。三列在模二下始终非零且两两不同，故每条边和有奇坐标。边和的公因子又整除该步的整数行列式，其绝对值为二的幂。两者合起来说明本步无需除去任何因子，下一步的高度确实由原来的高度相加得到。[§30.7 的归纳计算](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#L330-L338)

把每条整数顶点射线归一到平面 $x+y+z=1$。设三个原始列的坐标和为 $a,b,c>0$。平面三角形相对根胞的面积为 $|\det B|/(abc)$。保留第一列的角胞占父胞 $bc/((a+b)(a+c))$，另两个角胞轮换指标。中心胞面积比为 $2abc/((a+b)(b+c)(c+a))\le1/4$。深 $n$ 时三个高度的最大最小比至多 $n+1$。初始比为一，保留高度 $a$ 时新高度是 $a,a+b,a+c$，比值至多比原来大一。中心子胞取三个两两和，最大最小比至多为原比。因此下一层每个角胞的面积比至多 $((n+1)/(n+2))^2$，中心胞亦满足此界。连乘给出任意深 $n$ 胞的平面面积至多为根面积的 $(n+1)^{-2}$。始终保留同一原始角的地址恰取等号。

从平面径向投到单位球面，面积雅可比是 $1/(\sqrt3\|x\|^3)$，介于 $1/\sqrt3$ 与 $3$ 之间。平面根面积为 $\sqrt3/2$。于是各胞均有 $A_h\le3\sqrt3/(2(n+1)^2)$，反复保留一角的胞又有 $A_h\ge1/(2(n+1)^2)$。单胞端口相对 $P_\infty$ 的增量为 $K\sin(\theta_*-A_h/4)\sin(A_h/4)>0$。用 $\sin(A_h/4)\ge A_h/(2\pi)$ 保留一个角胞得下界，用 $\sin(A_h/4)\le A_h/4$ 和全体权重之和为一得上界。写 $e_r=F_r-P_\infty$、$n=3r$，则

$$
\frac{K\sin(\theta_*-\pi/8)}{4\pi^2(n+1)^4}\le e_r\le
\frac{3\sqrt3K}{8(n+1)^2}.
$$

选取地址数尺度 $64^r$，置 $H(s)=\sum_{r\ge0}F_r64^{-rs}$。在 $\Re s>0$ 减去 $P_\infty/(1-64^{-s})$ 后，余项 $E(s)=\sum e_r64^{-rs}$ 连续延至虚轴，因为级数在闭右半平面绝对且一致收敛，所定义的函数连续。沿实轴 $\sigma\downarrow0$，$\sigma H(\sigma)\to P_\infty/\log64$。单侧下界又给出 $-E'''(\sigma)=(\log64)^3\sum r^3e_r64^{-r\sigma}\to+\infty$。若 $E$ 在零点附近有亚纯延拓，沿正实轴有界会使奇点可去，与三阶导数发散矛盾。因此这个模型的正端口既有显式的径向首项，去掉该项后仍有实边界奇性。这是带面积权的探测器的书面推导。以浮点数遍历 $1,64,4096,262144$ 个胞，分别得到 $F_0=0.999063,\ F_1=0.874207,\ F_2=0.869490,\ F_3=0.869281$，而 $P_\infty\simeq0.869246$。

<a id="mirror-arc-parent-berry-swapped-central-corner-blocks"></a>

**交换角胞和中心胞，哪些观察还能读出先后？** `MODEL` 每帧用三次四分，每个四叉位以高、低两位分别送入内、外卦。取角胞帧 $000$ 与中心帧 $333$。它们的双侧门分别为 $\bar u q u$ 与 $u q\bar u$，其中 $u=(1+i+j+k)/2$。这两个共轭均循环置换三个虚坐标轴，方向互逆，因而对每个整数四元数都可执行。比较先取 $r$ 帧角胞再取 $r$ 帧中心胞与相反的次序。二者对任意输入的终算子都是恒等。种子 $1$ 的每一帧读数也都是 $1$。[三个角胞与中心胞的射线递推](https://github.com/the-omega-institute/trureturing-books/blob/75dadc00d8419d744a9886fa3eb49778157bf5f2/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L549-L565) · [卦表与双侧门](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/taiji-clifford-hopf-hexagram-fractran-sandbox/main.js#L315-L396)

在父球面上用短大圆弧沿末端子胞的三个顶点绕行一次，量自旋二分之一贝里相位的绝对值 $\phi$，即三角形的半立体角。令 $n=3r$，$J$ 为三阶全一矩阵。两块射线变换分别为
$$
A_n=I+n e_1(e_2+e_3)^\top,\qquad C_n=(2^n/3)J+(-1)^n(I-J/3).
$$
按上述两种先后，每个累计矩阵分别是 $A_nC_n$ 与 $C_nA_n$，行列式都是 $2^n$。对其有序列 $v_i$ 置 $N_i=\|v_i\|$。半立体角公式为 $\tan\phi=2^n/(N_1N_2N_3+\sum_{\rm cyc}(v_i\cdot v_j)N_k)$。$r=1$ 时角胞在前的三列为 $(20,3,3),(18,2,3),(18,3,2)$，给出 $\phi=0.00029061649\ldots$ 弧度。中心胞在前的三列为 $(2,3,3),(9,11,12),(9,12,11)$，给出 $0.00123501242\ldots$ 弧度。在各次归零时携带有序矩阵或其格拉姆矩阵，可在同一父球面度量中重建这项相位。

`ARGUED` 角胞在前时，$A_n C_n$ 每列都是 $(2^n/3)(1+2n,1,1)^\top+O(n)$。中心胞在前时，$C_n A_n$ 第一列为 $(2^n/3)(1,1,1)^\top+O(1)$，其余两列为 $(n+1)(2^n/3)(1,1,1)^\top+O(n)$。各组三列的两两单位内积都趋于一，故半立体角公式的分母渐近 $4N_1N_2N_3$。利用 $\arctan x\sim x$，两种次序依次给出
$$
\phi_{AC,r}\sim\frac{2^{-6r}}{32r^3},\qquad
\phi_{CA,r}\sim\frac{\sqrt3\,2^{-6r}}{12r^2}.
$$

选择深度尺度 $2^r$，对每种次序令 $F(s)=\sum_{r\ge1}\phi_r2^{-rs}$。两者的正系数级数有同一收敛横坐标 $-6$，在实边界本身都收敛。每求一次导数，系数乘 $-r\log2$。角胞在前时 $F'$ 在边界有有限的右极限，$F''$ 从右趋于正无穷。中心胞在前时 $F'$ 已从右趋于负无穷。首次发散都是对数级，因为对应的加权项在边界渐近常数乘 $1/r$，且对 $\epsilon>0$ 有 $\sum_{r\ge1}2^{-r\epsilon}/r=-\log(1-2^{-\epsilon})$。在这个单侧正性算例里，首次发散的导数阶数记录了次序。相位取自末端子胞的边界输运，计算其导数的尺度取自成对的帧数。

<a id="mirror-arc-pell-landau-octant-spin-root"></a>

**回流后回到原来尺度，计数器还能记录什么？** `MODEL` 取 §30.9 的 Spectre 计数 $(S_0,M_0)=(1,0)$，每代更新为 $(7S+6M,S+M)$。Chair44 的八个子地址给第 $j$ 代配置比较尺度 $8^j$。固定 $j$，把正子午线上的尺度射线、数域的两个实嵌入和返回寄存器配在一起。令 $u=4+\sqrt{15}$，从 $(R_j,u^j)$ 出发，其中 $R_j=[1:8^j:0:0]$。沿喉道交换前两个齐次坐标，同时对嵌入值施加数域共轭。中点为 $([8^j:1:0:0],u^{-j})$。此处将回程权 $E_j=u^{-j}$ 复制到寄存器，再重复交换与共轭。射线、嵌入值都恢复为 $(R_j,u^j)$，代的标号 $j$ 固定。我们的计数器在返回时将寄存器中的权乘以干涉亮端的读数。克莱因瓶的滑移使横向循环反向，§30.8 的实喉道算子在这条子午线上两次交换即闭合。[克莱因接缝](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#L136-L142) · [子午线回流](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#L323-L337) · [§30.9 的替代规则](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md)

`ARGUED` 令 $X_j=S_j-3M_j$，$u=4+\sqrt{15}$。递推给出 $X_j+\sqrt{15}M_j=u^j$，而共轭余量 $E_j=X_j-\sqrt{15}M_j=u^{-j}>0$。两者的乘积恒为一。对一般非零的 $\delta=X-\sqrt{15}M$，其中 $X,M\in\mathbb Z$，若正整数 $d$ 在此数域的整数环内整除 $\delta$，则

$$
d^2\mid N(\delta),\qquad d^2\le |X-\sqrt{15}M|\,|X+\sqrt{15}M|.
$$

理由是商的范数为非零整数。于是给定共轭上界时，足够强的整除可迫使误差恰为零；本例 $N(E_j)=1$，故 $d=1$。这复现了将有限处整除下界与阿基米德处大小上界相比的证明方法。[上游关于整除与共轭上界的声明](https://github.com/the-omega-institute/trureturing/blob/6563940e9adc0991feeeb939d0c30be88ad67ca5/D5/S3/Zeros/GRH/New/Columns/LocalStatement.lean)

在每次返回的实验中固定中央枢轴 $m=[1:1:1]$ 和单位输入旋量 $\psi$（位于 $e_1$ 的正本征射线上）。取底弧输运 $F:e_1\to e_2$ 和固定相干参考臂 $D:e_1\to m\to e_2$。按 $e_1\to e_2\to m\to e_1$ 定向，$\langle D\psi,F\psi\rangle=e^{i\beta}$，$\beta=-\pi/12$。§30.10 的注意力规则取借款 $b=1/2$，满足 $1/5+b>3/5$ 且可付中央枢轴的代价 $1/3$。对所有代，固定检测器偏置 $\delta=\theta_*=\cos\theta_*$，固定额外谱拍 $k=1$；两者均加在底弧一路。每一新增的代在底弧另主动施加一次 $360^\circ$ 旋量转动 $-I$，故第 $j$ 代制备 $(-I)^j$，两次转动闭合为 $+I$。参考臂始终用相同制备，其余相对相位经标定。这个可控的单臂操作独立于尺度交换。[八分球的双臂读数](#mirror-arc-octant-attention-li-positive-readout)

由本书引用的经典 RH，非平凡零点的 $z_\rho=1-1/\rho$ 均有单位模。每次试验两臂采用同一零点，按重数对共轭配对取归一非负权 $w_\rho=(1-\Re z_\rho)/\sum_\sigma(1-\Re z_\sigma)$，故 $K(k)=\sum w_\rho z_\rho^k$ 为实数且 $|K(k)|\le1$。令 $C=K(k)\cos(\delta+\beta)$。返回时的亮端概率及带权读数为
$$
P_j=\tfrac14\sum_\rho w_\rho\|D\psi+(-1)^j e^{i\delta}z_\rho^k F\psi\|^2
=\tfrac12(1+(-1)^jC),\qquad E_jP_j.
$$
例如偶数代 $P_j\simeq0.943766$，奇数代 $P_j\simeq0.056234$。取 $v=u^{-1}8^{-s}$。当 $|v|<1$ 时，以下两项分别将常数部分与交错部分求和。[经典 RH 的冻结声明](lean:D5/S3/Zeros/GRH.riemannHypothesis)

$$
\sum_{j\ge0}E_jP_j\,8^{-js}
=\frac{1}{2(1-v)}+\frac{C}{2(1+v)}.
$$

在此加权模型中，实收敛边界 $s_0=-\log u/\log 8$ 为简单极点，留数为 $1/(2\log 8)$。若改读有符号的双端差 $2P_j-1$，其加权级数为 $C/(1+v)$，在 $s_0$ 正则。由显式求和可见，单侧非负的读数如何保住实边界奇点。注意力预算是 §30.10 指定可走路线的模型规则。将这台干涉计数器解释为时间引力或反重力的测量，是另一个实验假设，需要独立的动力学模型和时钟观测。[上游兰道单侧引理](https://github.com/the-omega-institute/trureturing/blob/6563940e9adc0991feeeb939d0c30be88ad67ca5/D5/S3/Zeros/GRH/Lib/Analytic/Landau/PolarLandau.lean)

<a id="mirror-arc-gate-round-address-Landau"></a>

**同样的 32 个门，每帧都能执行时，在父球面上占多大面积？** 取整数种子 $1$。沿用[逐位交织的门编码](#mirror-arc-interleaved-octant-gate-domain)，每帧外部指定一门，输出属于整数四元数就带入下一帧。经过 $r$ 帧共有 $32^r$ 条通过记录。固定记录的抽样后，在胞内部测量亮端口，取 $P(A)=(1+K\cos(\theta_*-A/2))/2$。$A$ 是根球面上的子胞立体角。正向最短边闭环臂带一额外零点谱拍和相对偏置 $\theta_*=\cos\theta_*$，另一臂作恒等输运。由[经过定向校准的二臂读数](#mirror-arc-octant-attention-li-positive-readout)，谱核 $0<K<1$ 来自登记的[经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)和 Li 权。$0<A\le\pi/2$ 且 $0<\theta_*<1$ 给出 $1/2\le P(A)\le1$。一次实验的不同地址留在不同记录中。

在相同的通过集合 $\mathcal H_r$ 上，令 $U_r=64^{-r}\sum_{h\in\mathcal H_r}P(A_h)$ 为等地址抽样的成功亮端概率，$V_r=\sum_{h\in\mathcal H_r}(2A_h/\pi)P(A_h)$ 为在原八分球均匀选一方向时的对应概率。曲边上的地址歧义只占零面积。第一种实验有 $2^{-r-1}\le U_r\le2^{-r}$。第二种实验中，连续 $r$ 次指定 $000$ 自身就贡献正质量。该门两侧旋子相同，对种子 $1$ 的每次作用都返回 $1$。置 $n=3r$，其原始顶点是 $e_1,ne_1+e_2,ne_1+e_3$，有向行列式为一。短弧三角的固角公式给出
$$
A_n=2\arctan\!\left((\sqrt{n^2+1}+n)^{-2}\right)\sim\frac{1}{2n^2}.
$$
因此 $1\ge V_r\ge A_{3r}/\pi$。三帧时门计数为 $32768$，数值遍历给出 $U_3\simeq0.1086558443,\ V_3\simeq0.1079523434$。在前三帧，两个数值接近。[§30.7 球面递推](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

对两种仪器都以 $64^r$ 作狄利克雷尺度。夹在两个几何级数之间，$\sum_r U_r64^{-rs}$ 的实收敛横坐标恰为 $-1/6$。对 $\sum_r V_r64^{-rs}$，$V_r\le1$ 保证在 $\Re s>0$ 绝对收敛，单一角胞的多项式下界使每个实 $s<0$ 的通项不能趋零。故实横坐标恰为零。更具体地，在 $\sigma>0$ 逐项求导，负导数 $(\log64)\sum_r rV_r64^{-r\sigma}$ 在 $\sigma\downarrow0$ 时趋于正无穷，因为连续角胞已给出调和级数的下界。这一步没有用到 $\sum V_r$ 本身在边界的收敛性。两种取样法使用相同的整除门、同一初态和相同相位标定。可观测的差异来自地址所带的概率质量。

<a id="mirror-arc-octant-reversed-loop-average"></a>

**同一条胞边界来回各绕一次，怎样从仪器上分出方向和面积？** 在[按父球面面积抽样的实验](#mirror-arc-octant-area-weighted-landau-boundary)中固定零点谱拍 $k=1$ 及相对偏置 $\theta_*$，两次独立测量只翻转闭环方向。记正向和反向的亮端口为 $P_-$ 和 $P_+$，贝里相位分别为 $-A/2$ 和 $+A/2$。两次端口的均值与差分别给出
$$
(P_-+P_+)/2=(1+K\cos\theta_*\cos(A/2))/2,\qquad
P_- -P_+=K\sin\theta_*\,\sin(A/2).
$$
根八分胞的面积 $A=\pi/2$，此时两次读数约为 $0.999063$ 与 $0.523130$。翻转方向并各读一次，会保留第二个公式的符号信息。若仪器只留两次强度的均值，单胞相对零面积极限 $P_\infty$ 的亏额为 $K\cos\theta_*\sin^2(A/4)$。它从面积的二次项起步。

令 $d_r$ 为上述亏额按父球面面积加权的平均，$n=3r$。重用全体 $A\le3\sqrt3/(2(n+1)^2)$ 及同一个反复保留的角胞 $A\ge1/(2(n+1)^2)$。在下界保留这一胞的权重 $2A/\pi$，并取 $A/(2\pi)\le\sin(A/4)\le A/4$，得到
$$
\frac{K\cos\theta_*}{16\pi^3(n+1)^6}\le d_r\le\frac{27K\cos\theta_*}{64(n+1)^4}.
$$
在本探测器标定下 $K\cos\theta_*>0$。因此 $\sum d_r64^{-rs}$ 及前两阶导数都在闭右半平面连续。沿正实轴趋零时五阶导数趋于负无穷，因为 $\sum r^5d_r$ 发散。三、四阶的边界正则性仍可进一步检验。三帧遍历 $262144$ 个胞时，保留方向的正向读数超过 $P_\infty$ 约 $3.56\times10^{-5}$，均分两种方向后读数低于它约 $3.56\times10^{-8}$。两组使用相同的路径和抽样概率，操作上仅改变了方向读数的保存方式。

## 几何准备

<a id="mirror-arc-prime-orbit-origin-residue"></a>

**每个起点都能逼近同一个观测方向时，精确终点还能辨认原来的轴吗？** `MODEL` 在[按分母退层的旋子图](#mirror-arc-prime-gate-exact-denominator-depth)中选一个带符号起点，例如 $+e_1$。这次读完整的有理空间坐标，制备途中只走六种范数五转动。若改变起点，重新记录该选择。

`ARGUED` 六种转动矩阵在 $\mathbb Z[1/5]$ 中都模四同余于恒等矩阵：$5\equiv-3\equiv1,\ 4\equiv0\pmod4$。每个可达点模四因此等于自己的带符号起点。反过来，对最小分母是五的幂的任一点退层至分母一；所得带符号轴由原始点的模四余类唯一指定。这给出六个互不重合的有理轨道。每个轨道在实球面都稠密。一步转角 $\theta$ 满足 $2\cos\theta=-6/5$，故 $e^{i\theta}$ 不是单位根；绕同一轴的整数次转动在整圈稠密。绕两个垂直轴的整圈转动通过欧拉角生成全部旋转。故任何有非空内部的球面观测窗都能收到六个起点的制备，读出精确分母与坐标则可恢复起点。

在有限门数下可以量出逼近的停顿。从 $+e_1$ 逼近正交极点 $e_2$，在最多 $d$ 步时将任一候选写为 $n=(A,B,C)/5^d$，则 $B\equiv0\bmod4$，且 $\|n-e_2\|^2=2(5^d-B)/5^d$。深度一有 $(-3,4,0)/5$，深度二有 $(-7,24,0)/25$，都达到第二坐标分子的上界 $B=5^d-1$。到深度三，若 $B=124$，就须 $A^2+C^2=125^2-124^2=249=3\cdot83$。平方和被三整除必须两数都被三整除，而九不整除 $249$。下一候选至多为 $120$，原先的二步点正好达到。尽管深度增加，最近弦距仍是 $\sqrt{2/25}$。深度四取 $(-15,624,32)/625$，因 $15^2+32^2=1249=625^2-624^2$ 且模四余类为 $(1,0,0)$，退层保证可从 $+e_1$ 到达。此时最近弦距降为 $\sqrt{2/625}$。稠密逼近与有限步骤的精度，因而在同一对正交极点上给出两种可逐次检验的读数。

<a id="mirror-arc-prime-gate-exact-denominator-depth"></a>

**若接收钟的位置已经给出，有办法读出它到六个原生轴端的最短素旋子路线吗？** `MODEL` 沿用[两门取样](#mirror-arc-two-prime-gate-lapse-tomography)的六个范数五转动，原生门可免费把起点选在任一有向轴端。所有原生标架变换均可移到素数门字的两端，并相应置换轴向门。先固定外部标架，把路线记录为对空间方向逐次施行的轴向转动。

`ARGUED` 能恰好到达的有理单位方向，恰为最小公分母是五的幂的那些方向。若最小分母为 $5^d$，最短素数门数就是 $d$。每一步的转动矩阵分母为五，给出门数下界。为构造最短路线，写 $n=(A,B,C)/5^d$，其中 $d>0$ 且三个分子不都被五整除。因三平方和为 $5^{2d}$，平方模五只能取 $0,1,4$，必有恰一个坐标被五整除；循环置换坐标，设它为 $A$。于是 $B,C$ 都是模 $25$ 的单位，且 $B^2+C^2=0\bmod25$。故 $C/B$ 只能为 $7$ 或 $-7\bmod25$：$(v-7)(v+7)$ 被 $25$ 整除，两个因子不可能同时被五整除。

选绕第一轴的门，将分子写在分母 $5^{d+1}$ 上，三元组为 $(5A,-3B\mp4C,\pm4B-3C)$。若 $C/B=7\bmod25$，选 $(-3B+4C,-4B-3C)$，其两项均被 $25$ 整除；另一根选相反的门。所得三坐标一同约去 $25$，分母至多为 $5^{d-1}$，逆向做一步的分母下界又保证恰为 $5^{d-1}$。绕此轴的另一门会在横向留下模五非零的项；绕其他轴的四门把一个五的倍数与一个单位混合，也留下模五非零的项。因此后五者全把分母提升到 $5^{d+1}$，退层门唯一。重复退层直至分母一，倒序取逆门即得路线。

每个轴端的六门中有两门固定该点、四门生成不同的一层点。每个更深的点有一条退层边、五条升层边；两个升层结果若相同，唯一退层门也必须相同。故最小深度恰为 $d\ge1$ 的点数是 $24\cdot5^{d-1}$，至多 $d$ 步的点数是 $6\cdot5^d$。该唯一性描述固定标架下的素数转动路径。插入免费的卦门或选用不同地址来实现同一转动，仍可有多套控制记录。

<a id="mirror-arc-two-prime-gate-lapse-tomography"></a>

**把[两素数门的钟差检验](#mirror-arc-hexagram-prime-lapse-calibration)用于任意球面多项式钟场，可完整恢复到几次？** `MODEL` 固定发射钟 $e_1$，以 $V(e_1)$ 为单位，逐点记录正的周期比 $V(x)/V(e_1)$。原生卦门免费，额外允许至多两枚范数五旋子。每一类原生共轭都把六枚素旋子置换为同一集合；把其间的原生因子移到字的两端，只须从六个有向轴逐次作轴向旋转。由此可达点数在零、一步、两步时分别为 $6,30,150$。两步清单可由下列五种坐标取全部排列和符号形成：

$$
(25,0,0),\ (15,20,0),\ (7,24,0),\ (12,15,16),\ (9,12,20)
$$

每个三元组都除以 $25$。例如把第一轴转动 $(y,z)\mapsto((-3y\mp4z)/5,(\pm4y-3z)/5)$ 及其坐标循环依次施于六个起点，便可逐项核实。两步清单包括少走的路线。

`ARGUED` 零、一步、两步可唯一确定的最高球面总次数分别为 **一、二、八**。零步由各轴正负差恢复线性项，$xy$ 在轴上消失。一步再以同一坐标平面内的两种符号分离混合二次项，轴端已确定纯平方与常数在球面上的组合。三次的 $xyz$ 仍在一步清单处处为零。

两步时按三个坐标的符号奇偶分解。含 $k$ 个奇坐标的分量是这些坐标的乘积，再乘 $X=x^2,Y=y^2$ 的多项式，总次数至多 $\lfloor(d-k)/2\rfloor$，因为 $z^2=1-X-Y$。全部符号均有读数，故各分量可分别求出。给出一个整数秩证书：取上述五种整数三元组的非负排列去重，按字典序排列，保留前 $k$ 个坐标都非零的行。取列 $X^iY^{s-i}$，依次增加 $s$，同一 $s$ 内递增 $i$；在整数坐标的平方处求值只按列改变尺度。模素数 $65537$ 自上而下保留使秩增加的行。$d=8$ 时结果如下；坐标置换覆盖同一 $k$ 的所有奇偶类。

| $k$ | 列数 | 所选方阵的行列式模 $65537$ |
| ---: | ---: | ---: |
| 0 | 15 | 28400 |
| 1 | 10 | 40747 |
| 2 | 10 | 51354 |
| 3 | 6 | 57365 |

$d=9$ 时 $k=0,2$ 沿用表中结果，$k=1$ 有 15 列，行列式为 $7240$。$k=3$ 的 10 列中，依次扫描所有行保留增秩行，再删去编号 8 的列（从 0 编号），九阶子式为 $14782$。恰有一个球面零方向。写 $p=x^2y^2+y^2z^2+z^2x^2,\ q=x^2y^2z^2$，它由下式张成：

$$
xyz\,(9974016-56250000p+244140625q).
$$

在含零坐标的三类上前因子消失；余下两类代入括号都为零。该球面函数在一般位置非零，故配合子式也给出九次情形的精确核维数。将它乘以足够小的非零系数加入常数正钟，所有 150 个周期比仍等于一。

<a id="mirror-arc-hexagram-prime-lapse-calibration"></a>

**若 §38.18 的六十四卦门能到达的每只静止钟都同速，还能漏掉哪一片空间？** `MODEL` 在[正交光程无法测出共形钟速的模型](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-orthogonal-light-conformal-clock-rates)中，取

$$
V(n)=1+\eta n_1n_2n_3,\qquad |\eta|\le1 .
$$

由 $|n_1n_2n_3|\le1/(3\sqrt3)$，这是正钟速。由带符号旋子 $q=1$ 开始，卦门作 $q\mapsto lq\bar r$，把 $H(q)=qi\bar q/\|q\|^2$ 选为接收钟的位置。读同一路线上的两个相继脉冲，按两地静止钟的接收周期与发射周期之比记录 $V(H(q))/V(e_1)$。[原生卦门的六个有向轴](#mirror-pole-marking-hexagram-hours)

`ARGUED` 任意多次卦门只产生赫维茨单位，它们的共轭作用由坐标循环置换与偶数次变号生成。因而从单位初值选出的接收钟只能在六个坐标轴端，全部给出周期比一。上述 $V$ 在整个四面体旋转群下也不变。对这种对称性的球面多项式，没有次数一或二的非恒定例子：偶数次变号消去一次项和全部混合二次项，循环置换给三个平方项相同系数，而球面上平方和为一。因此三次是可以隐藏此种对称钟差的最低次数。

再允许[§30.6 的范数五素旋子](#mirror-arc-prime-throat-signed-octant-word)左乘，其六个轴向选项为 $1\pm2i,1\pm2j,1\pm2k$。即使前后免费插入任意卦门，单枚素旋子 $p$ 只能使末态成为 $h_1 p h_2$，其中 $h_1,h_2$ 是赫维茨单位。$h_2$ 先把被共轭的 $i$ 送到某个带符号坐标轴；$p$ 绕一个坐标轴旋转，所得向量至少有一个零坐标，$h_1$ 仍保留这项性质。这些钟依旧读一。

两枚素旋子就足够。依次左乘 $1+2k$ 与 $1+2i$，得 $q=1+2i-4j+2k$，霍普夫位置为 $(-15,-12,16)/25$。那里相对于 $e_1$ 的脉冲周期比为 $1+(2880/15625)\eta$。只要 $\eta\ne0$，两步就使隐藏钟差显现，一步的下界说明它已最短。这里的门数计算的是把接收器指向指定位置的代价，脉冲时间在制备完成后测量。

<a id="mirror-pole-marking-hexagram-hours"></a>

**若用六十四卦门为中点自旋选择观测轴，一拍与两拍会给出相同的路径信息吗？** `MODEL` 取 $w=i,\ q_0=1$。每拍独立均匀选取左右卦旋子 $l,r\in\{(1\pm i\pm j\pm k)/2\}$，更新 $q\mapsto l q r^{-1}$，以 $n=q i q^{-1}$ 为有向标记轴。解码者保留轴标号，并在标记后获知 $h=h_jj+h_kk$。[《量子几何》§38.18 的双侧门](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` 首拍的六十四种组合在 $+i,-i$ 各有 16 种，在 $+j,-j,+k,-k$ 各有 8 种。忽略正负后，每枚卦旋子把三条坐标轴线循环移一位，正向和反向各有四枚。左右指数之差在三元循环群的非平凡特征标上均值为 $1/4$。因此独立更新 $m$ 拍后的轴线概率为 $P_i=(1+2\cdot4^{-m})/3$、$P_j=P_k=(1-4^{-m})/3$。对 $m\ge1$，每条线上正负等概率：每类四枚旋转的坐标符号模式遍历保持定向的四种对角符号变换，与独立旋转相乘仍在相应类内均匀。

令 $A=1-\cos\alpha,\ B=\sin\alpha$。由[带轴标号的记忆读数](#mirror-pole-marker-random-axis-disclosure)，固定 $h$ 的迹距离为 $\sqrt{1-\kappa^2}[A P_i+B P_j(|h_j|+|h_k|)]/2$。最坏方位使括号中的绝对值之和为一。增加拍数会在 $B>2A$ 时提高最坏迹距离，在 $B<2A$ 时降低它。恰好 $\tan(\alpha/2)=1/2$ 时，$(\cos\alpha,\sin\alpha)=(3/5,4/5)$，每一拍数的最坏迹距离都等于 $\sqrt{1-\kappa^2}/5$。若有向轴标号全部丢弃且仪器保持原来的正负记忆标号，任意 $m\ge1$ 时，正负对称使两路径给出相同的记忆混合。

<a id="mirror-pole-marker-random-axis-disclosure"></a>

**[中点自旋的测量轴](#mirror-pole-midpoint-detector-axis-knowledge)能随机选择并记入日志时，何时应把测量方向放在横向平面？** `MODEL` 未知行程方向 $h$ 先固定，测量者随后独立抽取轴 $n$ 并保留轴标号。制备记忆后，解码者获知 $h$，再判别等先验的直达与折行。令 $A=1-\cos\alpha,\ B=\sin\alpha$。给定 $h$，带轴标号的记忆态迹距离是 $\sqrt{1-\kappa^2}\,\mathbb E_n|n\cdot(Aw+Bh)|/2$。

`ARGUED` 将轴的选择绕 $w$ 随机旋转可使各 $h$ 的性能一致，达到原策略对所有方位的平均值。只需在固定极角 $\delta\in[0,\pi/2]$ 上取均匀方位，再选最佳极角。写 $a=A\cos\delta,\ b=B\sin\delta$，待最大化的是 $|a+b\cos\phi|$ 对均匀 $\phi$ 的均值。$a\ge b$ 时该均值为 $a$。$0\le t=a/b\le1$ 时，积分为
$$
\frac{2AB}{\pi}\frac{\sqrt{1-t^2}+t\arcsin t}{\sqrt{A^2+B^2t^2}} .
$$
导数的符号由 $A^2\arcsin t-B^2t\sqrt{1-t^2}$ 给出。令 $x=\arcsin t$，则 $t\sqrt{1-t^2}/\arcsin t=\sin(2x)/(2x)$ 严格递减，内部临界点只可能为极小值。比较纵轴与横向平面两个端点，最优的最坏情形迹距离是 $\sqrt{1-\kappa^2}\max\{A/2,B/\pi\}$。分界为 $\tan(\alpha/2)=2/\pi$，小绕角时选横向随机轴。

若解码者始终收不到 $h$，以均匀方位作先验便给最坏情形判别率一个上界。此时横向分量平均为零，任意已记入日志的轴分布都有迹距离至多 $\sqrt{1-\kappa^2}\,A/2$；选 $n=w$ 对每个 $h$ 都能取到。路径标签何时进入记忆，决定了随机选轴能否带来增益。

<a id="mirror-pole-midpoint-detector-axis-knowledge"></a>

**保持[终点干涉](#mirror-pole-midpoint-whichway-visibility)相同，观察者能否通过改变记忆窗方向，读到更多的路径信息？** `MODEL` 仍以 $w$ 向纯自旋出发。直达与折行在中点给出的布洛赫向量为 $w$ 与 $v=\cos\alpha\,w-\sin\alpha\,h$。让两份记忆记录自旋沿单位方向 $n$ 的正负本征态，记录内积为固定的 $\kappa\in[0,1)$。两路的记忆混合只有权重不同，因此迹距离为
$$
D_n=\tfrac12 |n\cdot(w-v)|\sqrt{1-\kappa^2}.
$$

`ARGUED` 若已标定 $h$，取 $n$ 平行于 $w-v$，便达到最大值 $\sin(\alpha/2)\sqrt{1-\kappa^2}$。若须在 $h$ 未告知时选定单一固定轴，记 $n_\parallel=n\cdot w$、$n_\perp=n-n_\parallel w$。让 $h$ 遍历横向平面，$|n\cdot(w-v)|$ 的最小值为 $\max\{0,(1-\cos\alpha)|n_\parallel|-\sin\alpha\|n_\perp\|\}$。故只有 $n=\pm w$ 把最坏情形的迹距离提高到 $\sin^2(\alpha/2)\sqrt{1-\kappa^2}$。

在给定 $h$ 的同一实验内，上述两种轴都位于 $(w,h)$ 平面。把标记写成记忆和态乘 $I$ 加记忆差态乘泡利矩阵 $\sigma_n$，两个记忆分量因 $\kappa$ 实而正交。两臂的联合态重叠为 $\big[(1+\kappa)+(1-\kappa)\cos\alpha\big]/2$，因为 $n$ 与逆旋转后的轴相差 $\alpha$，两轴的叉积垂直于初始布洛赫向量 $w$。因此这两种轴给出相同的终点条纹，同时能在记忆中留下不同数量的可辨路径信息。例如 $\cos\alpha=3/5,\ \sin\alpha=4/5,\ \kappa=3/5$ 时，事先知道方位与预先固定纵轴的迹距离分别为 $4/(5\sqrt5)$ 与 $4/25$，两者的可见度同为 $23/25$。

<a id="mirror-pole-midpoint-whichway-visibility"></a>

**如果观察者在[两钟相遇的赤道事件](#mirror-poles-equal-clock-midpoint-transport)给自旋留下一份记忆，再让两路相干抵达对极，终点会看到什么？** `MODEL` 以直达路线校准中点标架，直达和折行的中途自旋输运分别为 $I,R$，在布洛赫平面 $(w,h)$ 中相对旋转 $-\alpha$。两路的完整带符号输运原本相同。准备 $w$ 向纯自旋，在中点给两路施加同一个标记作用 $M|\pm w\rangle=|\pm w\rangle|m_\pm\rangle$。两份归一化记忆的内积标定为实数 $\kappa\in[0,1]$。两路径等幅，补偿其他相位并使末端模式重合。

`ARGUED` 扣除共同的完整输运后，两臂的联合态由 $M$ 和 $(R^\dagger\otimes I)MR$ 分别作用于 $|+w\rangle$ 得到。令 $p=(1-\cos\alpha)/2$。直达路只留下 $m_+$；在折行路上单独读取记忆，得到权重 $1-p,p$ 的 $m_+,m_-$ 混合。两份记忆态的迹距离为 $D_{\rm mem}=p\sqrt{1-\kappa^2}$。两臂纯联合态的内积则为 $V=1-p(1-\kappa)$：投到初始自旋与 $m_+$ 的联合方向上，折行的两个投影贡献 $1-p$ 和 $p\kappa$。校准暗端口的概率为 $P_{\rm dark}=(1-V)/2$，所以
$$
\left(1-\frac{2P_{\rm dark}}{p}\right)^2+\left(\frac{D_{\rm mem}}{p}\right)^2=1 .
$$
在 $\alpha=\pi/4$ 且两份记忆正交时，$P_{\rm dark}=(1-1/\sqrt2)/4$。这项终点变化来自中途记录，两臂的钟时和无标记时的末端输运已分别对齐。

<a id="mirror-poles-equal-clock-midpoint-transport"></a>

**两路若从同一极点出发，在赤道相遇后又在对极相遇，两次相遇时所有固有时相位都相同，中途还能测出什么？** `MODEL` 在单位 $S^3$ 与时间的超静态直积内，令 $p=1,\ u=i,\ v=j,\ w=(i+j)/\sqrt2$。折行路 $p\to u\to v\to-p$ 以 $3/5$ 的恒速走三段四分之一大圆弧，中间有两个直角接点。直达路走经 $w$ 的平滑大圆半圈，以 $4/5$ 的速率移动，并在距起点弧长 $\pi/4$ 和 $3\pi/4$ 处各停留 $5\pi/8$。光速取一，指针在移动时作空间平行输运，停留和转角都不另加旋转。

`ARGUED` 折行路的赤道中段以 $w$ 为中点。两钟都在 $t=5\pi/4$ 首次到达 $w$，其固有时都是 $\pi$：折行钟按 $4/5$ 的钟速积累，直达钟的前半程累计 $3\pi/8+5\pi/8$。随后两钟在 $t=5\pi/2$ 首次到达 $-p$，固有时同为 $2\pi$。每个只与固有时耦合的零点钟，因而在这两次共同事件上逐频相等。末端任意有向指针与带相干参考的自旋也相同，因为 $w$ 是[正向平分点](#mirror-antipodes-right-joins-bisector-spin)。

但在共同赤道事件 $w$，直达前半程的参考与折行前半程围成球面三角形 $p,u,w$。它的三个内角为 $\pi/4,\pi/2,\pi/2$，所以单位球上的平行输运转角相差 $\pi/4$。在该三角形的切平面内放一根指针，就能在两钟完全一致的时刻分出走法。后半程的反向转角使这项差异在终点抵消。

<a id="mirror-antipodes-right-joins-bisector-spin"></a>

**[赤道上的两个正交接点](#mirror-antipodes-great-arc-right-join-classification)能让末端指针看起来恰好走过了哪一条直达半圈？** `MODEL` 沿用 $p\to u\to v\to-p$，令 $w=(u+v)/\|u+v\|$。在环境四维空间中，两极的切空间都是 $p^\perp$。经赤道点 $w$ 直达的半圈把 $w$ 送到 $-w$，固定与它垂直的切向量，故它的输运写成 $H_w x=x-2(w\cdot x)w$。

`ARGUED` 在折行路线上，初始切向量 $u$ 先变为 $-p$，在中间赤道大圆弧上保持 $-p$，最后变为 $-v$。另取 $y=u\cdot v$，切向量 $(v-yu)/\sqrt{1-y^2}$ 在中段沿切线输运至 $(yv-u)/\sqrt{1-y^2}$，在首尾两段均不变。垂直于 $\operatorname{span}(p,u,v)$ 的向量也全程平行不变。将两极的切空间用同一个环境坐标表示，沿每条路线的输运行列式都是 $-1$，因为两个端点的外法向相反，而内禀输运保持定向。折行路线在 $\operatorname{span}(u,v)$ 上因而是一个把 $u$ 送到 $-v$ 的反射，正是 $H_w$。末端普通标架只把直达半圈限定到 $w,-w$ 两种选择。

若实验有带符号的相干自旋参考，把中段连续缩短到 $v=u$，折行路线与经 $w=u$ 的直达路线重合。沿此连续变形，两种普通标架的输运一直相同，故相对自旋提升恒为 $+1$。换作经 $-w$ 的直达参考，相对符号是 $-1$：在单位四元数对应的左平移标架中，取 $p=1$，沿 $\exp(tw)$ 的切向量输运相对标架绕 $w$ 旋转 $-t$，半圈的自旋因子为 $\exp(-\pi w/2)$；换成 $-w$ 得其负值。例取 $u=i,\ v=(7i+24j)/25$，正向平分点 $w=(4i+3j)/5$ 也有有理坐标。各类指针能读出的区别由此可以逐项计算，折行全长仍比直达半圈多一个赤道弧长。

<a id="mirror-antipodes-great-arc-right-join-classification"></a>

**若把过去极点和未来极点指定为 $S^3$ 上的对径点，圆弧的选取怎样改变[一次与两次转弯的比较](#mirror-round-shell-one-two-orthogonal-same-clocks)？** `MODEL` 令两极为 $p,-p$，规定每一段都走长度严格介于 $0$ 与 $\pi$ 的短大圆弧。“正交”指接点处的两条切线正交，另允许用一个平滑的大圆半圈作基准路线。

`ARGUED` 一次直角转弯的路线 $p\to u\to-p$ 不存在。两段同在由 $p,u$ 张成的二维平面与球面的交圆上，到达和离开 $u$ 的切线重合。对于两次直角转弯，写成 $p\to u\to v\to-p$，并令 $x=p\cdot u,\ y=u\cdot v,\ z=p\cdot v$。在 $u$ 处把 $p,v$ 投到球面切空间，两投影正交给出 $z=xy$。同理，在 $v$ 处得到 $x=yz$。中段非退化意味着 $|y|<1$，从而 $x=z=0$。反过来，任选赤道 $p^\perp\cap S^3$ 上两点 $u,v$，只要它们既不重合也不对径，就能给出两个直角。两外段的长度都为 $\pi/2$，全长为 $\pi+\arccos(u\cdot v)$。因此从极点到极点的提问既要指定能走哪些弧，也要区分“走过一个象限”和“在接点转一个直角”。

<a id="mirror-round-shell-one-two-orthogonal-same-clocks"></a>

**能否在同一个紧致三维球面上实际画出一次与两次正交转弯，使两路同长、同钟，末端的普通指针也重合？** `MODEL` 在单位 $S^3$ 内取全测地的单位 $S^2$，用余纬 $\chi$ 与经度 $\phi$ 表示。允许走经线和纬线圆弧，接点处连续进行空间平行输运。取
$$
c=\arcsin(3/5),\qquad b=\pi-\arcsin(4/5),\qquad a=c+\pi/7,\qquad \theta=10\pi/7 .
$$
有 $0<c<a<b<\pi$。两路从 $(a,0)$ 出发，以 $(b,\theta)$ 为终点。甲沿经线走到 $b$，再沿纬线扫过 $\theta$，只转一个直角。乙先反向沿经线走到 $c$，再沿纬线扫过 $\theta$，最后沿经线走到 $b$，共转两个直角。两路的初始速度方向可以区分它们。

`ARGUED` 甲的长度是 $b-a+(4/5)\theta$，乙的长度是 $a-c+(3/5)\theta+b-c$，两式都等于 $L=b-c+\pi$。在时间与圆球空间的超静态直积模型内，两路均以 $3/5$ 的速率行进，光速取一，则两只钟同时在 $T=5L/3$ 抵达，固有时同为 $4L/3$。每个只耦合这项固有时的相同零点相位读数也相等。

平行指针沿经线相对极坐标正交标架的转角为零，沿一条纬线则为 $-\cos\chi\,d\phi$。甲减乙的累计转角为 $\theta(\cos c-\cos b)=2\pi$，故有向量标架的整个末端输运相同。此 $S^2$ 在 $S^3$ 内的单位法向沿两路也平行。在覆盖这两路的同一极坐标片上连续提升到自旋标架，一圈的差给出相对符号 $-1$。相干支路参考可测这个符号。这里规定了圆弧、共同速率、接点不额外旋转指针和自旋读出；所得等价精确到指定的观测量。

<a id="mirror-arc-prime-throat-signed-octant-word"></a>

**同样的生成元各用一次，观察者凭什么读出弧段的拼接顺序？** `MODEL` 从信息可生成性沙盘取范数五素数旋子 $1+2i$。此处让它在四元数寄存器上左乘为 $A(q)=(1+2i)q$；原沙盘在空间方向上用旋子共轭。用三次正交切割所得的八分球符号标记空间分量，另保留四个归一化坐标平方。取 $w>0$ 的输出代表元以固定整体符号。[§30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s06-information-generability-and-missing-arc-gaps.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js)

把咽喉门取为 $J(q)=\bar q i$，即 $J(w,x,y,z)=(x,w,-z,y)$。从 $q=(0,1,1,1)$ 出发，直接用整数计算得到
$$
A(Jq)=(1,2,-3,-1),\qquad J(Aq)=(1,-2,-3,-1).
$$
`ARGUED` 两个输出的模方都为 $15$，全部四个坐标平方份额都为 $(1,4,9,1)/15$。两者却分别落在空间八分球 $(+,-,-)$ 和 $(-,-,-)$。相对共同腰部射线 $(1,1,0,0)$ 的平方投影 $(w+x)^2/(2\|q\|^2)$ 给出 $3/10$ 和 $1/30$。仅多保留这个有理读数，便能看到次序差 $4/15$。[§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

再在两条指令末尾各接六个相同的 $A$，所得都是七次 $A$ 加一次 $J$。用已知的共同旋转作逆标定，仍给出同一读数差。这个安排借用 Spectre／Mystic 计数矩阵第一列的七与一作为受控字数。Chair44 的七外围加一中心是空间装配规则；判断拼法是否合法及是否非周期，还需分别使用相应拼片的匹配条件。这里检验的是从计数能恢复多少顺序信息。[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [沙盘源码](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)

<a id="mirror-arc-parent-berry-alternating-block-poles"></a>

**只改变换门的频率，正系数级数的边界能移动多远？** 取[角胞与中心胞两块](#mirror-arc-parent-berry-swapped-central-corner-blocks)。每轮先用 $m$ 个角帧 $000$，再用 $m$ 个中心帧 $333$，连续做 $j$ 轮。两个双侧共轭互逆，故在全部整数四元数上每轮都是恒等算子。在种子 $1$ 上连中间状态也都相同。令 $n=3m,\ L=2^n,\ e=(-1)^n$。一轮的父空间矩阵 $B=A_n C_n$ 各项为正，行列式为 $L$。交换第二、三坐标的反对称方向 $(0,1,-1)$ 是本征值 $e$ 的特征向量。其余二维对称子空间的迹与行列式分别为
$$
T=(1+2m)L+(1-2m)e,\qquad eL.
$$
这是将 $C_n=eI+(L-e)J/3$ 乘以角胞剪切 $A_n$ 后，从总迹减去 $e$、将总行列式除以 $e$ 得到的。较大特征值 $\lambda=(T+\sqrt{T^2-4eL})/2$ 满足 $\lambda>L$，因为特征多项式在 $L$ 的值为 $-2mL(L-e)<0$。另一根为 $eL/\lambda$，其绝对值小于一。

`ARGUED` 设 $P$ 为正矩阵 $B$ 的佩龙谱投影。三个特征值互异，故 $B^j=\lambda^j P+O(1)$。$P$ 的列均为同向正向量，记其长度为 $p_1,p_2,p_3$。用末端三角形的短边界测量自旋二分之一贝里相位的绝对值 $\phi_{m,j}$，半立体角公式给出
$$
q_m=L/\lambda^3,\qquad
\phi_{m,j}=\frac{q_m^j}{4p_1p_2p_3}\big(1+O(\lambda^{-j})\big).
$$
这里 $m$ 固定。分母来自三列长度的乘积与趋于四的角因子，分子来自 $\det B^j=L^j$。弧正切的相对误差为 $O(q_m^{2j})$，由 $\lambda>L$ 可以并入余项。

为使不同分组使用同一深度单位，每个角帧配一个中心帧，读 $2^{mj}$。正级数 $\sum_{j\ge1}\phi_{m,j}2^{-mjs}$ 的收敛横坐标是
$$
\sigma_m=\frac{1}{m}\log_2 q_m .
$$
减去系数为 $q_m^j/(4p_1p_2p_3)$ 的几何级数后，余项在 $\Re s>\sigma_m-\log_2(\lambda)/m$ 解析。实边界有简单极点，留数为 $1/(4p_1p_2p_3m\log2)$。逐对交替时 $m=1$，$\lambda=(25+3\sqrt{73})/2$，$\sigma_1=-10.98593366\ldots$。随着分组长度增加，$\lambda/((1+2m)8^m)\to1$，故 $\sigma_m\to-6$，且每个有限 $m$ 都因 $\lambda>8^m$ 而满足 $\sigma_m<-6$。门的用量与种子记录可以完全一致，分组频率仍然决定这个父球面测量的实极点。

<a id="mirror-arc-prime-corner-berry-two-shifts"></a>

**对同一个角胞调转闭环，素数幂取样会读到怎样的误差？** 选择整数种子 $1$ 并连续指定门 $000$。同一三位卦在左右两侧共轭，种子始终为 $1$。在父球面读第 $r\ge1$ 帧。其三列为 $e_1,3re_1+e_2,3re_1+e_3$。置 $n=3r$，球面三角的固角为 $A=2\arctan((\sqrt{1+n^2}+n)^{-2})$。这个记录在根八分球上的面积权为 $w=2A/\pi$。用恒等臂作参考，将自指偏置 $\theta_*=\cos\theta_*$ 和一个零点谱拍都加在边界闭环臂上，按两个方向各测一次强度。记 $K=K(1)>0$、$P_\infty=(1+K\cos\theta_*)/2$，两次亮端口为 $P_\mp=(1+K\cos(\theta_*\mp A/2))/2$。[§30.7 的本原顶点](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [定向探测器](#mirror-arc-octant-attention-li-positive-readout)

第一个仪器记 $g_2(r)=wP_-$，第二个仪器记 $g_4(r)=w(P_- -P_+)=wK\sin\theta_*\sin(A/2)$。所选的正向定序保证两个系数都严格为正。用 $A=1/(2n^2)+O(n^{-4})$ 展开。单一端口保留零面积背景，方向差的背景相消，故

$$
g_m(r)=c_m r^{-m}+O(r^{-m-2}),\qquad
c_2=\frac{P_\infty}{9\pi},\qquad c_4=\frac{K\sin\theta_*}{324\pi}.
$$

现在独立指定按帧号的素数幂加权，$\Lambda(p^a)=\log p$（$a\ge1$），其余整数的权为零。一条相同轨道给出两个狄利克雷读数。对 $m=2,4$，在 $\Re s>1-m$ 有

$$
\sum_{r\ge1}\Lambda(r)g_m(r)r^{-s}
=-c_m\frac{\zeta'(s+m)}{\zeta(s+m)}+R_m(s).
$$

余项在 $\Re s>-m-1$ 全纯，因为 $\Lambda(r)\le\log r$ 且系数误差为 $O(r^{-m-2})$。由欧拉乘积的对数导数得到上式在该大半平面的亚纯延拓。实收敛边界 $1-m$ 有留数 $c_m$ 的简单极点。每个非平凡零点 $\rho$ 给出极点 $\rho-m$，留数恰为 $-c_m\,\operatorname{ord}_\rho\zeta$。书中[冻结的经典 RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)给出相应的两条实部线 $-3/2,-7/2$。权重 $\Lambda(r)$ 和时间单位如何对应是实验的额外选取。

可以直接在有限素幂窗中复算。由 $\psi(x)=x+O(\sqrt{x}\log^2 x)$ 及分部求和，对 $x\to\infty$ 得

$$
x^{m-1}\sum_{x<r\le2x}\Lambda(r)g_m(r)
=\frac{c_m(1-2^{1-m})}{m-1}+O(x^{-1/2}\log^2 x).
$$

右侧常数分别约为 $0.01537164$、$0.000192865$。取 $x=10000$，实际素幂和给出 $0.01530901$、$0.000191863$。这两个窗读数的变化由定向选读和面积权确定。物理时钟上的时间差仍需另行测量。[Schoenfeld 的切比雪夫函数估计](https://doi.org/10.1090/S0025-5718-1976-0457374-X)

<a id="mirror-arc-octant-four-label-opposite-berry-loops"></a>

**同一个角胞沿边界正转和反转，哪一组标签能读出方向？** 固定恒等参考臂，将一次闭环的相对旋量相位编码为单位圆上的点。本实验把相位送入一个已有标定的经典读出函数。测第 $r$ 帧反复保留的第一角胞，置 $n=3r$。三条整数顶点射线为 $e_1,ne_1+e_2,ne_1+e_3$。由最短边三角形的固角公式，正反边界的半固角绝对值为 $b=\arctan((\sqrt{n^2+1}+n)^{-2})$。在零相位参考下，两个待区分的输入是 $p_\pm=(c,\pm v)$，其中 $c=\cos b,\ v=\sin b$。按有序顶点 $e_1\to ne_1+e_2\to ne_1+e_3\to e_1$ 取正向（每点先单位化）。三个原始列的行列式为 $+1$，最短门积对沿初始正特征射线的作用为 $e^{-ib}$，故正向对应 $p_-=(c,-v)$，反向对应 $p_+=(c,+v)$。在第二标架的 $h=-1$ 标签中，带符号差 $f_{-1}(Rp_+)-f_{-1}(Rp_-)$ 为正，其分子为正的 $30v(5950+10000c)$，所以高读数对应反向。这里 $0<b\le\pi/4$，两点弦长为 $2v$。一次实验若只给出末端射线，读出这种相对相位还需要参考臂。

[四标签圆弧反演的冻结下界](lean:D5/S3/Observer/Conditioning/FourLabelledThroatInverse.sharp_four_output_floor)适用于每一条正长短圆弧。两个固定标架各测 $f_h(x,y)=15|y|/(34+16h x)$，标签 $h=\pm1$；第二标架取 $(({-7x+24y})/25,({-24x-7y})/25)$。最大同标签读数差至少为弦长的 $70/\sqrt{4581161}$。该常数在全部弦中最优。将这里的 $p_\pm$ 送入此仪器，第一标架的两组同标签差都恰为零。第二标架的两个比值可以直接相减算出，因为 $24c>7v$ 使两个分子的绝对值同号：

$$
\frac{|\Delta f_h|}{2v}
 =\frac{15|5950-10000h c|}{(850-112h c)^2-(384v)^2}.
$$

对 $h=-1$，用 $c\ge\sqrt{2}/2>7/10$ 及分母不超过 $962^2$ 得到该比值至少 $15(5950+7000)/962^2>1/5$。这是上述固定相位标架和这族角胞的书面估计。[上游四读数的定义与最优常数](https://github.com/the-omega-institute/trureturing/blob/69ccb32369dc/Blueprint/D5/S3/Observer/Conditioning/FourLabelledThroatInverse.md)

在一帧 $000$ 上，$2v\simeq0.05264983$，第二标架的负标签给出差 $0.01361092$。随着 $r$ 增大，该标签的差与弦长之比趋于 $15\cdot15950/962^2\simeq0.25852456$。若每次该标签读数的绝对误差至多 $\epsilon$，两个真值的误差区间在 $2\epsilon<|\Delta f_{-1}|$ 时不相交；只用上面的统一界，取 $\epsilon<v/5$ 已足够。该条件针对仪器输出的绝对精度。把模型中的读出函数接到物理相位参考需要一个实现和噪声标定。

<a id="mirror-arc-octant-throat-address-reset"></a>

**一帧的第三级能否成为下一帧的第零级？** `MODEL` 采用 §30.7 球面四叉树的原始整数射线递推。按源代码数组顺序将前三个角胞和最后的中心胞（内部角标为 −1）本地标为 $0,1,2,3$。按本实验约定每次由更高一级观察者提供新的有限准备预算，并保留父帧。书中给定阈值负责单帧的停止。每帧有四个可见层号 $0,1,2,3$，其中三次分支给出 $4^3=64$ 个地址。把地址以约定的六位码接到 §38.18 的左右两个三位门输入，是一次编码选择。是否实际执行该门仍由程序优先级和整除条件决定。下探时追加该帧地址，并将局部层号重置为零。[§30.7 的整数递推](https://github.com/the-omega-institute/trureturing-books/blob/cd059a16cf576bd205c9a848e7ba6281abb4e9e9/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L548-L561)

**换基后的球面度量。** 取根球的正交笛卡尔坐标为唯一欧氏参照。令 $A$ 把当前父胞的齐次坐标送到根坐标，令 $B$ 为所选子胞在当前父胞中的相对列矩阵。累积矩阵为 $T=AB$，根球上的方向为 $Tx/\|Tx\|$。继续选局部子胞 $D$ 时更新为 $TD$，其根射线与直接作 $(AB)D=A(BD)$ 相同。父胞的未归一化格拉姆矩阵是 $G_{\rm parent}=A^\top A$；子胞的格拉姆矩阵为 $G=T^\top T=B^\top G_{\rm parent}B$。在和一截面中置 $q=x^\top Gx$，切向量 $v,w$ 各自的分量之和为零。微分归一化映射 $Tx/\|Tx\|$ 得到 $g_x(v,w)=v^\top Gw/q-(v^\top Gx)(w^\top Gx)/q^2$。根帧 $A=I$ 且连续三次选择第一角时，$B$ 的列为 $e_1,3e_1+e_2,3e_1+e_3$。前两列的归一化内积是 $3/\sqrt{10}$。若此后再把该角胞当作局部根，下一帧读角必须使用这个角胞传下的 $G_{\rm parent}$。

三次选中心胞尤其容易检验。令 $J$ 为三阶全一矩阵。中心子胞的矩阵为 $D=J-I$，一帧后 $D^3=3J-I$。它将 $(1,1,1)$ 变成其八倍，因此中心射线是一个精确的射影不动点。在 $\sum_i x_i=1$ 的截面上，写 $x=(1,1,1)/3+h$，其中 $\sum_i h_i=0$。将局部坐标送回父空间并按坐标和归一，得到 $x\mapsto(1,1,1)/3-h/8$。于是深探一轮的逆坐标变换将该截面上的偏差放大八倍并反向。这个中心不动点给出了与 §30.10 的自指角作比较的几何对象；要把迭代次数读成物理钟时还需另定动力学。 这里前向坐标始终取当前父胞自己的和一截面，逆映射仅定义在被选中的中央子三角形上。有非中央前缀时，换回根坐标还需复合该前缀的射影映射。

三个角胞矩阵的行列式都是一，中心胞的行列式为二。在 §30.7 的原始边和递推中边和已是本原向量。于是含 $k$ 次中心选择的单帧有 $\det B=2^k$。若 $x$ 为本原整数向量、正整数 $d$ 整除 $Bx$ 的每个分量，则伴随矩阵恒等式给出 $d\mid\det B$。中心帧与 $x=(1,1,1)$ 恰好达到 $d=8$。这给出每次重整可消去多少公因子的精确有限处检验。单帧只读六位；可逆编址到第 $r$ 帧要区分 $64^r$ 个地址，最坏情形需要 $6r$ 位历史，或可重建同一历史的外部记录。
 上式取 $B$ 为本次三步的相对矩阵，$0\le k\le3$。多帧累积矩阵 $T$ 满足 $|\det T|=2^{\sum k_j}$，同样的伴随矩阵论证给出 $\gcd(Tx)\mid|\det T|$。具体输入应直接计算 $\gcd(Tx)$，例如中央帧在 $x=e_1$ 时只读到一。 [四叉本原性](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [局部注意力与根角](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md) · [双侧旋子门](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

<a id="mirror-arc-octant-sphere-gate-lifetime"></a>

**均匀选取根八分球上的一个方向，沿其唯一地址逐帧执行门，平均要等多少帧才第一次拒绝？** 固定[上一实验](#mirror-arc-gate-round-address-Landau)的种子 $1$ 和每帧六比特码，边界上的方向可任意择边。沿同一个方向读取全部帧，每次成功后将整数四元数带入下一帧。令 $T$ 是第一次拒绝的帧号（从一计数），$S_r=\Pr(T>r)$。对于这一个取样约定，$\mathbb E T<\infty$，而 $\mathbb E T^2=\infty$。这两个结论只涉及帧数。

先在 $x+y+z=1$ 平面上均匀取点，记相应尾概率为 $S_r^{\rm pl}$。设某父胞的三列整数高度为 $h=(a,b,c)$，即每列的坐标和。孩子按照 $0,1,2,3$ 将高度变为 $(a,a+b,a+c),(a+b,b,b+c),(a+c,b+c,c),(b+c,c+a,a+b)$。写 $hD_w$ 为按三位词 $w$ 更新的高度行。孩子的平面面积除以父胞面积，等于 $2^{k}abc/\prod_i(hD_w)_i$，其中 $k$ 为词中中心位 $3$ 的数目。三个高度满足三角不等式，从根胞开始用四式归纳即可。在深 $n$，最大高度与最小高度之比至多 $n+1$，因为角步使该比值最多增加一，中心步的两两和比值至多是原比值。整数递推中的边和始终本原。[原书 §30.7 的归纳](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md#L330-L338)

对任何已通过的父胞，下一帧的拒绝词集合 $\mathcal F$ 由数字 $1,2$ 的合计次数为奇数的 32 个词组成。当最小列位于 $0$，以最小高度归一，并可交换角 $1,2$，写高度为 $(1,t,t+\delta)$，其中 $t\ge1,\ 0\le\delta\le1$。对每个 $w\in\mathcal F$ 置 $\ell=(0,1,1)D_w$。把上面的四个显式更新式作三次，得到所有拒绝词的 $\ell_i\ge1$。按 $k=0,1,2$ 分组，对应的 $\sum_{w\in\mathcal F,\ \#3=k}2^k/\prod_i\ell_i$ 分别为 $793/450,10/9,62/225$，和为 $L=1417/450$。这三个有理数可用同一条递推复算：从行 $(0,1,1)$ 出发遍历四个孩子三次，保留奇数差位的叶节点，反转各叶的高度乘积后乘上 $2^k$ 并求和。

每个 $(1,0,\delta)D_w$ 的分量至多 $8$，因为一次更新最多将当前最大值倍增。故 $(hD_w)_i\le(t+8)\ell_i$，而 $abc\ge t^2$。平面上下一帧的拒绝概率至少 $Lt^2/(t+8)^3\ge L/(t+728)$，最后用到 $t\ge1$。若最小列位于 $i=1$ 或 $2$，词 $iii$ 本身即拒绝。保留最小高度 $a$ 三步，另两高度 $b,c$ 变为 $b+3a,c+3a$，故单词拒绝率至少 $bc/((b+3a)(c+3a))\ge1/16$。在第 $r$ 帧已通过时深度为 $3r$，两种情形都给出拒绝概率下界 $L/(3r+729)$。于是

$$
S_r^{\rm pl}\le\prod_{j=0}^{r-1}\left(1-\frac L{3j+729}\right)
=O\!\left((r+1)^{-1417/1350}\right).
$$

上界来自 $\log(1-u)\le-u$ 和调和和估计。径向投影的面积雅可比 $1/(\sqrt3\|x\|^3)$ 在整个根单纯形上有正的上下界，故同一尾部的球面概率 $S_r$ 也满足这个上界。始终选择 $000$ 的子胞每步都通过，其平面相对面积为 $(3r+1)^{-2}$，所以上述雅可比下界又给出 $S_r\ge c(3r+1)^{-2}$，其中 $c>0$。由尾和公式，所有 $0<q<1417/1350$ 的 $\mathbb E T^q$ 有限。$\mathbb E T^2=\sum_{r\ge0}(2r+1)S_r$ 被一条发散的调和和从下控制。前文的亮端通过概率满足 $S_r/2\le V_r\le S_r$，由此 $\sum_r V_r64^{-rs}$ 在 $s=0$ 处收敛，而沿实轴趋近零时导数趋于负无穷。

<a id="mirror-arc-admissible-octant-area-stopping-moments"></a>

**按父球面面积抽一条路径，第一次整除失败要等多少帧？** `MODEL` 在单位球面第一八分区均匀抽取一个方向，沿包含它的子胞逐帧深入。每帧取三个四叉位。把各位的高、低二进制位分别交给内、外卦，从整数四元数种子 $1$ 出发。每次执行成功后的状态仍是带符号坐标单位。可通过的 $32$ 个地址都满足符号 $1,2$ 的总出现数为偶数。子胞共边的零面积集合可任选归属。记 $T$ 为首次失败的帧号，从一开始计数，$S_r=\Pr(T>r)$。[有序四叉递推](https://github.com/the-omega-institute/trureturing-books/blob/75dadc00d8419d744a9886fa3eb49778157bf5f2/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js#L549-L565) · [整数寄存器的奇偶判据](ch03-s04-s11-composable-smoothing-windows.md)

先在平面单纯形 $\sum x_i=1,\ x_i\ge0$ 按面积均匀取点。将母胞的三条整数射线排成矩阵，取每一列的坐标和，得到高度向量 $h=(h_0,h_1,h_2)$。子矩阵 $D$ 的三列记为 $v_i$。将各顶点按列高归一，子、母平面三角形面积之比就是
$$
\frac{\det D\,h_0h_1h_2}{(h\cdot v_0)(h\cdot v_1)(h\cdot v_2)}.
$$
根的三列高相等。每次角选择将其排列成 $(a,a+b,a+c)$ 或对应的置换，中心选择给出三组两两之和，故列高始终满足三角不等式。若最大列高为 $M$，第二大列高至少是 $M/2$。

一个通过且地址不同于 $000$ 的帧将最大、最小列高之比压到 $16$ 以内。其余 $31$ 个可通过地址中，每个子矩阵的每一列至少有两个正分量。原始坐标轴射线要一直保留下来，每次都须选择其唯一所在的角胞，三个四叉位只有 $000,111,222$ 三种可能，其中 $111,222$ 均失败。单位根的列和初值为一，每次射线相加至多翻倍，故一帧的每列坐标和至多为八。于是子列高落在 $[M/2,8M]$ 内。根与每个这样的成功帧都给出一个列高比至多 $16$ 的起点。

`ARGUED` 从每个起点数连续的 $000$ 帧，并把其后的第一个其他帧也算入这一段。若这个其他帧失败便停机，成功便产生下一段起点。在任一起点，第一帧选 $111$ 的条件平面面积为 $h_0h_2/((h_0+3h_1)(h_2+3h_1))\ge\delta=49^{-2}$，因此到达第 $i$ 段的概率至多为 $(1-\delta)^{i-1}$。本段前 $k$ 帧全是 $000$ 的条件概率为
$$
\frac{h_1h_2}{(h_1+3kh_0)(h_2+3kh_0)}\le\frac{16^2}{9k^2},\quad k\ge1 .
$$
这来自角胞的三次剪切逐帧相加。无限重复的条件概率为零。对含末帧的段长 $L_i$，上式给出 $\Pr(L_i>x\mid\text{起点及此前记录})\le 114/x^2$。当 $x\ge2$ 时取 $k=\lfloor x\rfloor\ge x/2$，$0<x<2$ 时直接用概率至多为一。

取权 $a_i=1/(i(i+1))$，其和为一。若 $T>r$，至少一个实际到达的段满足 $L_i>ra_i$。于是对 $r\ge1$，平面面积下有
$$
(1+3r)^{-2}\le\Pr(T>r)\le
\frac{114}{r^2}\sum_{i\ge1}(1-\delta)^{i-1}i^2(i+1)^2 .
$$
下界来自根后连续 $r$ 个 $000$。径向投到球面的面积密度正比于 $\|x\|^{-3}$，而 $1/\sqrt3\le\|x\|\le1$。两种面积只相差有界正因子，因此球面上的 $S_r$ 也有上下界同阶 $r^{-2}$。用 $\mathbb E[T^q]=\sum_{r\ge0}((r+1)^q-r^q)S_r$，得到正阶矩恰在 $0<q<2$ 时有限。一次取样始终沿同一个父方向下探，故论证在换帧时保留了先前地址施加的条件。

<a id="mirror-arc-spherical-gate-tail-coefficient"></a>

**哪些球面顶点贡献了长时间通过的首项？** 延续[首次拒绝帧数的实验](#mirror-arc-admissible-octant-area-stopping-moments)。只在根八分球上均匀抽取一次方向。记录 $T$ 为首次拒绝的帧号，$S_r=\Pr(T>r)$。把连续 $000$ 及终止这段游程的下一帧合为一段。入口前缀 $p$ 为根的空词，或任意末帧成功且异于 $000$、沿途均成功的帧串。以 $B_p$ 为其根坐标整数列矩阵，$a_p$ 为其第一列。则尾部有如下首项：

$$
\lim_{r\to\infty} r^2 S_r
=C_\Omega=\sum_{p}\frac{|\det B_p|}{9\pi\|a_p\|^3}.
$$

**一个固定入口。** 将每列按坐标和归一到根平面 $x+y+z=1$。若三列高度为 $\alpha,\beta,\gamma$，从入口 $p$ 接续 $k$ 次 $000$，后两高度分别增加 $3k\alpha$。这个胞占根平面单纯形的份额为 $|\det B_p|/(\alpha(\beta+3k\alpha)(\gamma+3k\alpha))$。当 $k\to\infty$ 时胞收缩到 $x=a_p/\alpha$。均匀球面测度相对已归一平面测度的密度为 $1/(\pi\|x\|^3)$，在整个根平面单纯形上连续且有正的上下界。对联合事件“先到达入口 $p$，此后至少连续出现 $k$ 个 $000$”的无条件概率乘 $k^2$ 再取极限，得到上式的对应项。第 $k+1$ 帧仍可为 $000$。闭合游程的那一帧只使长度增加一。

**为何不同入口的首项可以相加？** 按出现次序记各段长为 $Z_i$，未到达的段长记为零，则 $T=\sum_i Z_i$ 几乎处处成立。前文的 31 个通过且异于 $000$ 的帧，每个末列至少含两个正坐标，使得每一游程入口的最高与最低列比统一有界。上述条件面积公式和两种测度的密度比由此给出绝对常数 $M$，在任何入口及既有地址历史下，$\Pr(Z_i>x\mid\text{该入口})\le M/(1+x)^2$。每个入口的下一帧立即拒绝的概率有统一正下界，故到达第 $i$ 段的概率至多 $q^{i-1}$，某个 $q<1$。固定 $i$ 的入口互斥，条件尾界允许在它们之和内取极限。第 $i$ 段的尾系数至多 $M q^{i-1}$。

先截取前 $N$ 段。在第 $j$ 段入口，较早的 $Z_i$ 已确定，故 $i<j$ 时两段都长于 $x$ 的概率为 $O((1+x)^{-4})$。固定 $0<\eta<1$。若前 $N$ 段之和超过 $r$，则有一段超过 $(1-\eta)r$，或至少两段超过 $\eta r/N$。单段超过 $r$ 又已足够。用二段的上界、再令 $\eta\downarrow0$，得前 $N$ 段的尾系数恰为它们各自的系数之和。截断后若余段之和超过 $\eta r$，则至少一个 $Z_{N+j}>\eta r/[j(j+1)]$。并集界给出该事件概率乘 $r^2$ 至多 $M\eta^{-2}q^N\sum_{j\ge1}q^{j-1}j^2(j+1)^2$。先令 $N\to\infty$ 消去余段，再令 $\eta\downarrow0$，得到所述公式。

只取终点深度不超过三帧的入口，各层贡献约 $0.035368,0.077469,0.037167,0.016589$，其和约 $0.166592$ 是完整常数的部分和。若沿用面积加权的亮端 $V_r$，深度 $3r$ 的最大固角趋于零，故 $r^2V_r\to P_\infty C_\Omega$。记 $H(s)=\sum V_r64^{-rs}$，则 $H(0)-H(\sigma)\sim P_\infty C_\Omega(\log64)\sigma\log(1/\sigma)$（$\sigma\downarrow0$）。用 $t=\sigma\log64$，在 $r\le1/t$ 写 $1-e^{-tr}=tr+O((tr)^2)$，余尾 $r>1/t$ 在 $r^{-2}$ 权下为 $O(t)$，得到此首项。正性和极限比较允许用 $V_r$ 代替常数乘 $r^{-2}$。

<a id="mirror-arc-conditioned-direction-atoms"></a>

**只给仍在运行的方向拍照，随着帧数增加，照片上会出现什么？** 在根八分球中均匀选取方向 $U$ 一次，种子取 $1$，按同一地址连续下探。条件是前 $r$ 帧的整数门均可执行，写作 $T>r$。若观察者用连续响应函数 $f$ 测量方向，则

$$
\lim_{r\to\infty}\mathbb E[f(U)\mid T>r]
=\frac{1}{C_\Omega}\sum_p
\frac{|\det B_p|}{9\pi\|a_p\|^3}\,
f\!\left(\frac{a_p}{\|a_p\|}\right).
$$

这里 $p$ 取空前缀或末帧成功且异于 $000$ 的所有成功前缀，$a_p=B_pe_1$。同向射线的各项相加。将前文[停机尾常数的推导](#mirror-arc-spherical-gate-tail-coefficient)用于非负测度 $f(U)d\Pr$ 即得此式。具体地，先取 $f\ge0$。一个固定入口后还有至少 $k$ 个连续 $000$ 的胞收缩到 $a_p/\|a_p\|$，故该入口的极限系数乘上该点的 $f$ 值。两段同时很长和其余游程的误差界均至多放大 $\|f\|_\infty$ 倍。对一般连续 $f$ 分别使用其正负部，再除以 $r^2\Pr(T>r)\to C_\Omega$ 即可。

每个有限 $r$ 的条件方向仍有关于球面的面积密度。极限分布集中在可数个整数射线上，这是按连续探测器读数定义的弱收敛。空前缀在 $e_1$ 贡献质量 $1/(9\pi C_\Omega)$。每个非空入口的最后一帧含至少两个不同的父列参与其第一列的正组合，这两列非负且线性无关，故结果不可能位于任何根坐标轴上。因而 $e_1$ 的质量全部来自空前缀，$e_2,e_3$ 的单点质量为零。尽管如此，任意有限帧精确取到 $U=e_1$ 的概率仍为零。这给出区分精确点检验与有限分辨率观察的直接实验。

可以把探测器孔径随帧数一起缩小。令 $y,z$ 是根球坐标 $u_2/u_1,u_3/u_1$，在 $u_1=0$ 时令 $y+z=+\infty$。测量 $y+z\le\lambda/r$，其中 $\lambda\ge0$ 固定。连续 $r$ 帧 $000$ 的整个胞在此平面恰为 $y+z\le1/(3r)$、$y,z\ge0$。原球面在这个坐标中的面积密度是 $(1+y^2+z^2)^{-3/2}$，以根立体角 $\pi/2$ 归一。当 $0\le\lambda\le1/3$，孔径中的每个方向都通过；缩放面积给出无条件质量 $\sim\lambda^2/(\pi r^2)$（$\lambda=0$ 时恒为零）。更大孔径包含整个连续角胞，并最终落在 $e_1$ 的任意固定闭邻域内。用弱收敛的闭集上界并令邻域缩到一点，得到

$$
\lim_{r\to\infty}\Pr\!\left(y+z\le\lambda/r\mid T>r\right)
=\frac{\min(\lambda,1/3)^2}{\pi C_\Omega}.
$$

例如将分辨阈值 $\lambda$ 从 $1/6$ 调至 $1/3$，极限计数率恰增为四倍。再放宽到 $1/2$ 时，在这一缩放下已达到 $e_1$ 的全部极限质量。这是整数门筛选和角分辨率共同产生的方向统计。

<a id="mirror-arc-gate-tail-prime-power-window-error"></a>

**只在素幂深度读一次停机尾，几何误差能否小于素数计数的误差界？** 仍按[同一父球面方向的停机协议](#mirror-arc-spherical-gate-tail-coefficient)取 $S_n=\Pr(T>n)$，令 $C_\Omega=\lim n^2 S_n$。对正整数深度 $n$，冯·曼戈尔特权 $\Lambda(n)$ 在素数幂 $p^k$ 处为 $\log p$，其他位置为零。要在 $X<n\le 2X$ 的总读数中使用 $C_\Omega/n^2$，先要估计这个替换的误差。

在每一段连续角帧 $000$ 的起点，三根列高 $h_0,h_1,h_2$ 的比值不超过 $16$。令 $x_i$ 为三个顶点在平面单纯形上的归一化坐标。沿 $k$ 个角帧后，第二、三顶点变为 $(3kh_0 x_0+h_jx_j)/(3kh_0+h_j)$，$j=1,2$。两者到 $x_0$ 的距离一致为 $O(1/k)$。球面归一面积密度 $J(x)=1/(\pi\|x\|^3)$ 在整个单纯形上正、有界且利普希茨连续。故在此角柱内用 $J(x_0)$ 取代密度，相对误差为 $O(1/k)$。平面精确条件面积 $h_1h_2/((h_1+3kh_0)(h_2+3kh_0))$ 同样等于 $h_1h_2/(9h_0^2k^2)$ 乘 $1+O(1/k)$。两个估计在所有起点上一致。

设 $L_i$ 为第 $i$ 段的长度，含终结它的最后一帧，未到达的段取零。令 $c_i$ 为第 $i$ 段所有起点对 $C_\Omega$ 的贡献之和。对实数 $x\ge2$ 取 $k=\lfloor x\rfloor$，上式给出 $\Pr(L_i>x)=c_i x^{-2}(1+O(1/x))$，且 $\sum_i c_i=C_\Omega$。到达概率与 $c_i$ 都按 $i$ 几何衰减，这来自平面面积下每个起点的失败率下界及球面密度的有界性。在完整前缀给定时，球面条件尾概率也一致为 $O(x^{-2})$。因此对两个不同的段，同时超过阈值 $a,b\ge2$ 的概率为 $O(a^{-2}b^{-2})$。只须在较晚一段的起点条件化，此时较早一段的长度已知。

`ARGUED` 取 $N=\lceil A\log n\rceil$，其中常数 $A$ 大到使到达第 $N+1$ 段的概率与 $\sum_{i>N}c_i$ 均为 $O(n^{-4})$。设 $h=n^{1/3}$。若至多 $N$ 段的总长超过 $n$，最大段长却小于等于 $n-Nh$，则最大段长至少 $n/N$，并且另有一段超过 $h$。遍历至多 $N^2$ 个有序段对，此事概率为 $O(N^4 n^{-2}h^{-2})$。另一方面，对前 $N$ 段中有一个超过 $n$ 的事件作下界，扣除成对重叠只需 $O(N^2n^{-4})$。用单段尾分别在 $n$ 与 $n-Nh$ 求和夹住总尾，两点的主项之差为 $O(Nh/n^3)$。于是
$$
S_n=\frac{C_\Omega}{n^2}+O\!\left(n^{-8/3}\log^4 n\right).
$$

在本书采用的[经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)谱输入下，冯·科赫估计给出 $\psi(x)=\sum_{n\le x}\Lambda(n)=x+O(\sqrt x\log^2 x)$。对 $n^{-2}$ 作部分求和，主积分 $\int_X^{2X}t^{-2}\,dt=1/(2X)$，端点误差与积分误差均为 $O(X^{-3/2}\log^2 X)$。几何替换另贡献 $O(X^{-5/3}\log^4 X)$，因为这个区间的总素幂权是 $O(X)$。合起来，
$$
\sum_{X<n\le2X}\Lambda(n)S_n=\frac{C_\Omega}{2X}+O\!\left(X^{-3/2}\log^2 X\right).
$$
深度使用普通整数，权重作用于整段存活的球面概率。这一误差比较只涉及所选窗口和观测协议。


定量余项还让这个实际存活序列保留了可定位的算术极点。令 $G(s)=\sum_{n\ge1}\Lambda(n)S_n n^{-s}$。在 $\Re s>-1$ 用欧拉乘积的对数导数，得
$$
G(s)=-C_\Omega\frac{\zeta'(s+2)}{\zeta(s+2)}+E(s).
$$
由于 $\Lambda(n)\le\log n$，上面的几何误差使 $E$ 在 $\Re s>-5/3$ 绝对且局部一致收敛。于是 $G$ 在这个半平面亚纯延拓，$s=-1$ 的留数为 $C_\Omega$，每个非平凡零点 $\rho$ 在 $s=\rho-2$ 给出留数 $-C_\Omega\operatorname{ord}_\rho\zeta$。经典 RH 将这些移位零点全部置于 $\Re s=-3/2$，在余项解析的区域内部。
