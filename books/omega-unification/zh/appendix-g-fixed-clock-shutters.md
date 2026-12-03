# 固定快门的分离损失与对极热桥的观测

沿用[共轴的八分球面路径实验](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance)。直达路从 $e_1$ 到 $e_3$，折行路经 $e_2$。令 $\Delta(t)$ 为按相同行程比例注册的直达位置减去折行位置。前半段以 $u=\tan(\pi t/4)$ 参数化，得到 $\Delta(t)=(6u^2-2u^4,-4u+4u^3,2u+2u^3)/(1+u^2)^2$。后半段交换反射时刻的首末坐标。最坏共轴分离为 $\Gamma=\min_{\|n\|_2=1}\max_{t\in[0,1]}|n\cdot\Delta(t)|$，其值在 $[0.11858258,0.11858260]$。 [全程分离证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294574919)

**固定三个快门的分离损失。** 在共轴模型里，以 $\Gamma(S)$ 表示仅在预先固定的时刻集 $S$ 取读数时的最坏轴分离量。对称时刻 $\{t,1/2,1-t\}$ 中的最优分离量在 $[0.11367010,0.11367020]$。上界取立方体中外侧读数异号、中间读数为正的顶点，将它代入快门矩阵求逆。沿用半角参数 $u$，清分母并约去公共端点因子后，用 $\mathbb Q(\sqrt2)$ 上的 Bernstein 细分验证整个参数区间的多项式不等式。取 $u=169271987133/10^{12}$，逐类比较立方体顶点给出下界。

任意固定三个时刻都满足 $\Gamma(S)<0.118459$。在 $j/500$ 网格上将 $\Delta$ 的分量舍入到分母 $20000$，对全部 $20{,}833{,}250$ 个不同格点三元组做精确的整数顶点比较，得到舍入后各组的分离量至多为 $0.1137$。重复时刻及舍入后奇异的组合在舍入网格上分离为零。由 $\Delta$ 的 $3\pi/2$ Lipschitz 界和分量近似误差，吸附到网格并舍入使 $\Gamma(S)$ 变化至多 $3\pi/2000+\sqrt3(1/40000+10^{-16})$。最优固定三快门的锐误差半径因此也严格小于全程读数的锐半径。 [对称三快门与任意三快门的证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294911731)

**任意有限个固定快门都有严格损失。** 在全程最坏轴上，至多两个快门时刻达到 $\Gamma$。有限极体证书将所有全程最坏轴限制在由整体变号与反射联系的四个小盒内。在代表性盒中，两段各自的四次导数分子恰有一个零点，且中间折点的绝对读数较小。若有限时刻集包含达到 $\Gamma$ 的时刻，按读数符号给这些位置差行取正，使它们与轴 $n$ 的内积为 $\Gamma$。二维切平面中总有一个单位方向，与至多两条取正的行内积均非正。沿该方向稍微转动轴，这些读数严格下降，其余有限个读数由连续性保持低于 $\Gamma$。故任意有限 $S$ 都有 $\Gamma(S)<\Gamma$。给定快门数的全部时刻组构成紧集，最佳设计也有严格损失。 [有理证书与切平面证明](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295093901)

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

## 半周期曝光如何保留零点标记与相位的相关？ {#ou-half-aperture-signed-zero-tags}

半周期窗则能在有限高度上精确消去非零偶次谐波（`MODEL / ARGUED`，数值界 `CERT`）。在圆腰球面上取一次直角转弯的路线 $(3\pi/8,3\pi/8)$，以及两次同向直角转弯的路线 $(\pi/8,\pi/2,\pi/8)$，用保定向旋转使有序端点重合。取 $s=\sin(\pi/8)$，沿共同的较短测地线闭合后，相对于读出轴的有向球面超额分别为 $E_1=2\arctan((1-s)/(1+s))$、$E_2=2\arctan s$，均为正。在超静态模型中同步出发，以相同的恒定亚光速行进，转弯不驻留。两路的历时相同，沿途平行传输同一初始指针后，其子午线法向与正交补的平方份额也相同。令 $H=2^{64}$、$c=3H/2$，在 $(H,2H]$ 上按解析重数乘以 $2-4|\gamma-c|/H$ 抽取 $\zeta$ 的正零点纵坐标。引入的临界线定理给出相应的零点 $1/2+i\gamma$。$\gamma\le c$ 时标记 $B=-1$，其余标记 $B=1$。置 $\lambda=\log2+4\pi/H$、$v=\lambda\gamma-4\pi c/H-\arccos(1/3)$、$\alpha=12\Delta-1.305574$，其中 $\Delta=E_1-E_2$。[分倍频程的快门计算](appendix-a-window-cutoffs-and-path-memory.md#ou-app-height-dependent-fejer-shutters) · [腰部路线的平行传输](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [经典 RH 定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

令一次与两次转弯分别对应 $r=1,-1$。在统一标定的读出轴上，单位相位为 $e^{i(v+r\alpha)}U$，独立因子 $U$ 以 $19/20$ 的概率取 $1$，否则在圆上均匀抽取。高度网格间隔为 $\pi/\lambda$，独立均匀的网格原点使中点相位误差 $J$ 在 $[-\pi/2,\pi/2]$ 上均匀。标签编辑器读取 $B$ 与 $v+r\alpha+\delta_r+J+G$ 模 $2\pi$ 的值，其中 $G$ 是独立的中心高斯噪声，标准差 $\sigma\ge0.04$ 弧度，且 $|\delta_+-\delta_-|\le0.02$ 弧度。网格误差与高斯噪声只进入编辑器用来决定是否翻标的输入。标记加权的实部来自分析器实际读取的 $e^{i(v+r\alpha)}U$。两路共用任意可测的翻标概率规则，给定编辑器输入时翻标随机性独立于 $U$。每路翻标概率至多 $2\times10^{-6}$，随后反转相位的概率至多 $10^{-8}$，标量报告误差的绝对值至多 $5\times10^{-7}$。在每个标签内，编辑器输入密度偏离均匀密度的部分只用奇次谱矩。乘以余弦后，两路核差的非常数模只用偶次谱矩，常数模由一次谱矩控制。书面陆道界的常数 $400$ 给出前 $78$ 阶的矩界。对相隔两阶的 $40$ 个频率，Gram 矩阵只需这些界中的偶次项。由此算得，编辑后的标签与相位实部之积的总体均值，计入报告误差后，一次转弯比两次转弯至少高 $2.33\times10^{-10}$。实际抽样还需另计估计误差。[核差、截断界与有理数复算](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7377407282)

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

<a id="mirror-arc-six-segment-linear-frame-error"></a>

**在三拍辨路中，哪一步线性运算会怎样改变误差？** `MODEL / ARGUED` 设[未知轴实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-six-segment-uncalibrated-hopf-three-ticks)的三个报告为 $y_2,y_3,y_4$，三拍都读取公用标架中的完整向量，真路线在三拍上共用同一根未知单位轴，解码时给出边界类。对每条候选路线 $j$，沿其已知的旋转逆向输运并求平均，得到 $v_j=\sum_k R_{j,k}^{\mathsf T} y_k/3$。任意单位轴 $u$ 的均方残差等于 $\sum_k\|y_k\|^2/3+1-2u^{\mathsf T}v_j$，最小值为 $\sum_k\|y_k\|^2/3+1-2\|v_j\|$。若 $v_j\ne0$，最优轴为 $v_j/\|v_j\|$；为零时任意单位轴都最优。模较大的唯一候选即为最近预测解，两模相等时出现平局。统一的三拍均方根误差半径 $\varepsilon<1/\sqrt{27}$ 保证选中真路线，达到该半径时最近预测的中点可使两路并列。若无噪声，真实路线得到原轴，另一条的模至多为 $25/27$，因交叉矩阵的最大奇异值至多 $25/9$。

写 $y_k=R_{j,k}u+e_k$。在真实路线上，未归一的轴估计满足

$$
\|v_j-u\|=\left\|\tfrac13\sum_k R_{j,k}^{\mathsf T}e_k\right\|
\le \sqrt{\tfrac13\sum_k\|e_k\|^2}.
$$

三支误差若都是同一向量 $e$ 经各自旋转得到的 $R_{j,k}e$，即取等，故线性回推的该范数增益恰为一。正向的叠放映射 $u\mapsto(R_{j,k}u)_k$ 在对应的均方根度量下也是等距的。若另假定三支误差独立、中心化且协方差各为 $\sigma^2\mathbf1$，轴估计的协方差为 $\sigma^2\mathbf1/3$。这两条计算分别说明同向偏差和独立噪声怎样传播。若再把 $v_j$ 归一化为方向，原估计落在真轴周围半径 $\varepsilon<1$ 的球内，最大角偏差为 $\arcsin\varepsilon$，由从原点向该球所作的切线给出。实际测量是否满足独立噪声模型，须由制备与标定决定。

直接在实验室标架中求普通平均会怎样？对[六段见证对](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-six-segment-orthogonal-splice-equivalence)取同一根轴 $(7,2,-1)/\sqrt{54}$。以 $36\sqrt{54}$ 放大，中间三拍在一次正交路线上为 $(36,72,-252),(-180,-72,-180),(28,184,-188)$，两次正交路线上为 $(-36,-72,-252),(-108,216,-108),(28,40,-260)$。两者的和都是 $(-116,184,-620)$。普通平均把两段历史合在一起，候选各自的逆向输运平均则保留最近预测解码所用的两个分数。

<a id="mirror-arc-eight-pulse-coherent-landau-return"></a>

**所有路线具有相同钟长与输运时，路径和还能随观察而变吗？** `MODEL / ARGUED` 取[相同旋子 $H$ 的两个八段环](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-pulse-closed-orthogonal-word)。在每轮开始用平衡分束器制备两条路的等幅叠加，在 $B$ 路施加相位 $e^{i\theta}$，轮末用平衡合束器回收和端口。保留连续 $m$ 轮都从和端口出来的事件，各轮使用同一相位且没有额外的路线标记。归一的单轮成功振幅作用为 $H(1+e^{i\theta})/2$；多轮振幅是 $2^m$ 条路径的有限和，提取共同输运 $H^m$ 后，成功概率化为

$$
P_m(\theta)=\left|\frac{1+e^{i\theta}}2\right|^{2m}
=\cos^{2m}(\theta/2).
$$

若每轮另把路径写入互相正交且不读回的标记态，该轮不再有交叉项，连续成功概率为 $2^{-m}$。几何比较给出共同输运，以上两种概率各自还用到了具体的分束、相位与读出操作。

`MODEL / ARGUED` 令 $\theta=\gamma\log x$，在每轮使用同一个零点，$x>1$ 为固定有理数。记 $c_k=4^{-m}\binom{2m}{m-k}$。有限傅里叶展开给出 $P_m(\theta)=c_0+2\sum_{k=1}^m c_k\cos(k\theta)$，全部系数非负。由书中[冻结的经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)及固定底数兰道公式，

$$
-\lim_{Y\to\infty}\frac1Y\sum_{0<\gamma\le Y}\bigl(P_m(\gamma\log x)-c_0\bigr)
=\frac1\pi\sum_{k=1}^m c_k\,\frac{\Lambda(x^k)}{x^{k/2}}.
$$

正零点按重数计，扩展的 $\Lambda$ 在正整数素数幂以外取零。固定正整数 $m$ 时，此极限对有理 $x>1$ 非负，并恰在 $x$ 本身为整数素数幂时为正。按零点个数归一的平均成功率则趋于 $c_0$，因为零点个数与高度之比趋于无穷。这个相干路径和是上述有限装置的预测。[Gonek，固定底数兰道公式](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

`CERT / NUM` 取 $m=8$、表中最初十万个正纵坐标，每行半径 $3\cdot10^{-9}$，用末行纵坐标作分母。$128$ 位区间算术给出上述带负号的去基线高度读数，底数 $2$ 时在 $(0.04781291,0.04781294)$，底数 $4$ 时在 $(0.02824815,0.02824819)$。底数 $3/2$ 的有限读数在 $(0.00001928,0.00001931)$，底数 $6$ 的在 $(-0.00003639,-0.00003635)$。后两者的极限均为零，有限高度可以给出不同符号。[奥德里兹科零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

<a id="mirror-arc-eight-pulse-landau-register-bank"></a>

**端点旋子相同的多轮拼接，能用几个黎曼零点符号读出正交次数？** `MODEL / ARGUED` 对[两个八段闭路的素数寄存器](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-eight-pulse-positive-spin-divisor)固定 $m=63$ 轮，设一次正交的 $A$ 环走了 $a$ 次，两次正交的 $B$ 环走了 $63-a$ 次。各路线都以旋子 $H^{63}$ 返回同一起点。附加寄存器为 $N_a=2^a3^{63-a}$，累计正交次数为 $126-a$。有 $64$ 个可能的计数标签。这里的标签描述整段历史的计数，同一标签下仍有 $\binom{63}{a}$ 种排列。假定端口能比较真实寄存器与已知参考寄存器 $N_r$ 的对数相位，只向接收者交付六个二值符号。

采用书中[冻结的经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)。先从实际寄存器相位减去参考相位，再加上独立的 $\gamma\log5$，总相位为 $\gamma(\log N_a-\log N_r+\log5)$。令 $x_k=5(2/3)^k$，$k=a-r$，定义 $K_Y(k)=-Y^{-1}\sum_{0<\gamma\le Y}\cos(\gamma\log x_k)$，正零点按重数计。共轭配对取实部，RH 给出实部为半的因子，固定底数兰道公式遂给出

$$
\lim_{Y\to\infty}K_Y(k)=\frac{\log5}{2\pi\sqrt5}\,\mathbf1_{\{k=0\}}.
$$

事实上 $k\ne0$ 时，$x_k$ 在素数 $2,3$ 处的赋值符号相反，故它及其倒数均不是整数。若 $x_k<1$，可用余弦的偶性在底数 $1/x_k>1$ 处应用公式。$k=0$ 时惟一共振底数为 $5$。[Gonek，固定底数兰道公式](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

对位 $j=0,\ldots,5$，以 $s_j(r)=(-1)^{\lfloor r/2^j\rfloor}$ 给第 $r$ 个参考加权，读 $D_j(a)=\sum_{r=0}^{63}s_j(r)K_Y(a-r)$ 的符号。其极限为 $s_j(a)\log5/(2\pi\sqrt5)$，故六个符号恰给出 $a$ 的六位。任何保证区分这 $64$ 种计数且只交付二值读数的方案至少需六位。六位指交付的记录长度，运算还使用多个参考和零点。若只读共同边界旋子，则各排列及各计数仍共用一个值。

`CERT / NUM` 令 $Y$ 为奥德里兹科表中第十万个正纵坐标，各输入行用半径 $3\cdot10^{-9}$ 的区间，末行区间也用于分母。以 $128$ 位区间算术计算 $127$ 个差值 $k$ 的核，再合成 $64\times6$ 个报告。全部 $s_j(a)D_j(a)$ 均在 $(0.07125,0.15423)$ 内。因此每个合成报告的附加绝对误差小于 $0.07125$ 时，六个符号仍能无误读回表中这 $64$ 种计数。此数值使用指定零点表，端口的制备与噪声另由实验规定。[奥德里兹科零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

<a id="mirror-arc-six-segment-boundary-hint-colors"></a>

**观察者在选下一拍以前，知道几个关于边界的位就够？** `MODEL / ARGUED` 沿用[第 $2$ 拍之后选择第 $3$ 或 $4$ 拍](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-six-segment-adaptive-hopf-ticks)的实验。送给采集者的提示是边界类的确定函数，同一类的一次与两次正交路线必得相同提示；解码者稍后仍可取到完整边界。提示能帮助采集者避开该组候选共同的不利观察方向。固定最坏情形和每拍欧氏误差上界，三位已可达到事先知道完整边界类的抗噪水平。

`CERT / NUM` 将每一类记成两拍例外轴向量的有序对 $(v_i,w_i)$，各向量整体变号等价。$152$ 类中出现 $50$ 个不同的有序对；向量对相同的类可共用采样规则。写 $m(v,w)$ 为前段所得的最小最大弦距平方。如果要求弦距平方至少 $T$，则同一提示组里的每个类须有 $m(v_i,w_i)\ge T$，且任意两个类都须满足 $m(v_i,w_j),m(v_j,w_i)\ge T$。这一条件也是充分的，因为最坏首读方向可与两组各自的有限极小交换顺序。把违反跨类条件的点对连边，在每个类都满足 $m(v_i,w_i)\ge T$ 时，能用 $k$ 种提示达到 $T$ 当且仅当此图能用 $k$ 色着色。

按所有有理断点建图，对最饱和顶点逐一尝试剩余可用颜色，检查到完整着色或穷尽全部分支。用 $1,2,4,7,8$ 个提示符号得到的最大 $T$ 分别是 $2/981,\ 37858/3435777,\ 44/243,\ 178/657,\ 86/291$。最后一个也等于 $\min_i m(v_i,w_i)$，即完整边界在先时的上限。每拍闭误差半径须严格小于 $\sin(\tfrac12\arcsin(\sqrt{T}/2))$。对应零、一、二、三位的阈值约为 $0.01128881,0.02625162,0.10699499,0.13720487$。七个符号仍未达到最后一档，因此最少需要八个可区分的提示值。这里计算的是可预先提供的边界信息量；每个提示对类内的真实转数都取相同值。[有理数复算与着色程序](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7390754748)

<a id="mirror-arc-six-segment-hopf-gram-mixtures"></a>

**没有公共外部标架，若连纤维轴也随制备改变，哪些读数仍可辨路？** `MODEL / ARGUED` 沿用[六段路线与布洛赫观测](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-six-segment-uncalibrated-hopf-three-ticks)。一次制备内的纤维单位轴 $u$ 固定，不同制备可以有不同的轴。在每次制备内先取各时刻向量的成对点积，再对制备取平均。实验若能取得这类点积，整套坐标的整体旋转不影响它们。令 $U=\mathbb E[uu^{\mathsf T}]$，则 $U$ 半正定且迹为一；反过来每个这样的矩阵都可按其谱分解用单位轴的概率混合实现。时刻 $i,j$ 的报告为 $\operatorname{tr}(R_i^{\mathsf T}R_j U)$，其中 $R_i$ 是由该顶点给出的三维共轭旋转。比较两路线时，允许候选分别使用可能不同的 $U,V$。

`CERT / NUM` 五个时刻给十个不同的非对角点积。把两条路线的十个报告设为相等，再加 $\operatorname{tr}U=\operatorname{tr}V=1$，对两个对称矩阵的共十二个未知数作有理行消元。在第 $0,1,2,3,4$ 拍，全部 $152$ 个同边界候选对都只有一个形式解，而每对至少有一个矩阵不满足半正定。因而这些时刻能区分任意允许的轴混合。改取第 $0,2,3,4,6$ 拍，$148$ 对仍因半正定条件被排除，另外 $4$ 对却有两边均半正定的解。再检验这些解的二阶子式，四对都不能同时取秩一。所以这四个重合需要真正的轴混合，若每条候选跨越全部制备都用自己的同一条无向轴，则两个矩阵都须为秩一，四种重合均被排除。公开程序从双侧门重建路线，给每个重合证据代回原方程并核验两个矩阵的主子式。[可执行的有理碰撞证书](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7390381106)

再取连续的前六拍 $0,\ldots,5$。即使只保留对称与迹一，两个候选的十五维报告仿射空间也全部不相交。计算保守的噪声界时，可将第三个对角元用迹条件消去，以零自由坐标的报告差记为 $d$，以十个自由坐标对报告差的系数列组成 $L$。令 $w$ 为 $d$ 到 $L$ 列空间的正交残差，则仿射空间间距为 $\|w\|$。在全部候选对上用有理消元求 $\min\|w\|^2/(4\cdot15)$，其平方根位于 $(0.04135885,0.04135886)$。十五个归一化点积报告的闭均方根误差小于 $0.04135885$ 就足以辨开。这是放宽半正定约束所得的保证值。

<a id="mirror-arc-eight-pulse-landau-quadrature-sampler"></a>

**六个谱符号若只能用逐次二元点击来读，需要多少次制备？** `MODEL / ARGUED` 对[六十三轮的寄存器](#mirror-arc-eight-pulse-landau-register-bank)，记 $d=\log(2/3)$，$z_\gamma=e^{-i\gamma d}$。第 $j$ 位的全部参考相位可预先合成

$$
P_j(z)=\sum_{r=0}^{63}s_j(r)z^r=(1-z^{2^j})\prod_{\ell\ne j,\ 0\le\ell<6}(1+z^{2^\ell}).
$$

因子分解来自六位地址逐位求和。对同一计数 $a$ 的每次新制备，按 $|P_j(z_\gamma)|/S_j$ 的概率从给定表中抽一行，$S_j=\sum_\gamma|P_j(z_\gamma)|$，零权行跳过。假设理想的二元相位端口可给出 $X\in\{-1,1\}$，条件期望为 $-\cos(\gamma(\log5+ad)+\arg P_j(z_\gamma))$。未知的 $ad$ 由寄存器与 $N_0$ 的相对相位提供，抽样概率和参考角均可事前计算。于是 $\mathbb E X=Y D_j(a)/S_j$，可用样本和的符号读该位。

`CERT / NUM` 用同一份十万行零点表及各行 $3\cdot10^{-9}$ 的输入半径，以六因子的绝对正弦、余弦乘积计算 $|P_j|$。六个 $S_j/100000$ 都在 $(2.66,3.84)$ 内。对每个 $j$ 先取 $\mu_j$ 为 $64$ 种计数中 $s_j(a)YD_j(a)/S_j$ 的保守正下界。在每位的制备独立、路线计数固定且相位标定理想的条件下，使用 $n_j$ 次、将零和也计作失败，单个位的错误概率至多为 $\exp(-n_j\mu_j^2/2)$。按从低位到高位取 $n_j=31937,33096,29605,38940,42046,27270$，每项上界均小于 $1/600$；并集界给出六位同时读对的概率大于 $99\%$。合计 $202894$ 次是这个采样方案的充分制备数。参考相位计算、选频与同一路线的重复制备都是实现条件。

<a id="mirror-arc-six-segment-swap-pair-clock"></a>

**没有公共方位标尺，怎样实际读取[混合轴实验](#mirror-arc-six-segment-hopf-gram-mixtures)中的点积？** `MODEL / ARGUED` 假设源可以用同一个随机单位轴 $u$ 同时制备两个量子比特，给定 $u$ 时双体态为乘积态。两个副本沿同一条候选路线分别走到第 $i,j$ 拍，使其布洛赫向量成为 $a=R_i u$ 和 $b=R_j u$，然后一起送至交换测量。令 $F$ 为交换两比特的算子，$\rho_a=(I+a\cdot\sigma)/2$。恒等式 $\operatorname{tr}(F(\rho_a\otimes\rho_b))=\operatorname{tr}(\rho_a\rho_b)=(1+a\cdot b)/2$ 给出反对称结果的概率。对制备取平均后，

$$
p_{ij}=\Pr(F=-1)=\frac{1-G_{ij}}4,\qquad G_{ij}=\mathbb E[(R_i u)\cdot(R_j u)].
$$

交换算子与施于两副本的相同旋转对易，因此共用的未知实验方位不影响读数。使两个副本共用轴是此处的制备条件。若分别独立抽取均值为零的轴，双体平均态即为 $I/2\otimes I/2$，任意两拍均给 $p_{ij}=1/4$，一次和两次正交的路线都给同一计数律。[Ekert 等，交换测量与双态重叠](https://arxiv.org/abs/quant-ph/0203016)

`MODEL / ARGUED` 在连续六拍 $0,\ldots,5$ 取全部十五对时刻。对每对各做 $n$ 次独立的双副本实验，各次共用轴独立抽自同一路线的固定分布。以反对称相对频率 $\widehat p_{ij}$ 给出 $\widehat G_{ij}=1-4\widehat p_{ij}$。赫夫丁界与并集界给出

$$
\Pr\!\left(\max_{i<j}|\widehat G_{ij}-G_{ij}|\ge\varepsilon\right)\le30\exp(-n\varepsilon^2/8).
$$

取 $\varepsilon=0.0413$、$n=37552$，右侧小于 $0.01$。此精度小于前述六拍可保证辨路的均方根半径 $0.04135885$。已知边界类时，将报告配给均方根距离最近的候选模型，每条路线都有超过 $99\%$ 的成功保证。这个充分预算共用 $563280$ 次双副本实验，适用于理想门、共同潜在轴与所述抽样条件。

<a id="mirror-arc-eight-pulse-landau-detuned-quadrature"></a>

**素数参考若偏离目标底数一个倒高度，六位信号会移到哪一个相位？** `MODEL / ARGUED` 在[六位闭路计数端口](#mirror-arc-eight-pulse-landau-register-bank)中取 $x_k=5(2/3)^k$。设同一高度 $Y$ 对所有参考的对数频率统一多出 $c/Y$，其中 $c$ 固定。用正零点构造复核

$$
J_{Y,c}(k)=-\frac1Y\sum_{0<\gamma\le Y}
 e^{i\gamma(\log x_k+c/Y)}.
$$

余弦通道是其实部。要取得虚部，还须以正纵坐标为准，保留带符号的正弦读数，例如把读头相位旋转四分之一圈。直接将正、负纵坐标的复振幅等权相加，会消去这个正弦通道。

记 $L=\log5/(2\pi\sqrt5)$。由[经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)和固定底数的复数兰道公式，未失谐的负号累加量 $A_k(t)=-\sum_{0<\gamma\le t}e^{i\gamma\log x_k}$ 满足 $A_k(t)=L\mathbf1_{\{k=0\}}t+o(t)$。小于一的底数用倒数与复共轭处理。对 $\int_0^Y e^{ict/Y}\,dA_k(t)$ 分部求和并除以 $Y$，得到

$$
\lim_{Y\to\infty} J_{Y,c}(k)
=L\mathbf1_{\{k=0\}}\int_0^1e^{icu}\,du
=L\mathbf1_{\{k=0\}}\frac{e^{ic}-1}{ic},
$$

$c=0$ 时按连续性取值。于是 $c=\pi$ 时，实部主项消失，虚部仍有 $2L/\pi$。若 $c=2\pi$，两个通道的主项都消失。这里固定的是 $c$，仪器的对数偏移随所用零点高度改变。[Gonek，兰道公式](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

`CERT / NUM` 对表中前十万个正纵坐标取 $128$ 位区间算术，每行半径 $3\cdot10^{-9}$，用末行区间作 $Y$，在 $c=\pi$ 时重算 $127$ 个复核及其六位加权和。$384$ 个按应有位号定向的实部中有 $220$ 个为正、$164$ 个为负。改取虚部则 $384$ 个全部为正，并都落在 $(0.04509,0.11815)$ 中。因而在这一表高与标定下，四分之一圈相移足以恢复全部六位读数。[奥德里兹科零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

<a id="mirror-arc-six-segment-minimum-gram-ticks"></a>

**同一个观察者要预先选定哪些时刻，才能在所有同边界路线中辨路？** `CERT / NUM` 采用[混合轴格拉姆实验](#mirror-arc-six-segment-hopf-gram-mixtures)。观察者从第 $0,\ldots,6$ 拍中一次选定采样时刻，每次制备内测这些时刻的两两点积，再报告制备总体的精确均值。解码时知道边界类，两条候选路线各允许自己的迹一半正定轴矩阵。对全部 $152$ 个一次与两次正交的歧义类，通用方案最少需要五个时刻。

四个时刻的 $\binom{7}{4}=35$ 种选择各有一个反例。取两轴矩阵的独立坐标为 $(U_{11},U_{22},U_{33},U_{12},U_{13},U_{23})$ 及 $V$ 的同序坐标，记为 $x$。六个相等点积与两个迹条件经有理消元化为行独立系统 $Hx=b$。从有理向量 $z$ 得到候选

$$
x=z+H^{\mathsf T}(HH^{\mathsf T})^{-1}(b-Hz).
$$

令 $z$ 的两块均为 $I/3$，遍历路线对即可给 $31$ 种方案找到证据。其余四种只需再试三组轴方向对 $((-1,3,-2),(3,2,3))$、$((-2,-3,-2),(0,-1,2))$、$((1,1,1),(-1,-2,-2))$，每个方向 $v$ 对应 $vv^{\mathsf T}/(v^{\mathsf T}v)$。对每种方案的证据逐项代回原方程，并检查两个三阶矩阵各自的七个非空主子式均非负。更少时刻的预定读数都可由某个四拍读数删除分量得到，同一个反例随之保留。

五个时刻的 $21$ 种选择中，有 $13$ 种能区分全部歧义类，含最早的连续五拍。具体可用的序列为 $01234,01235,01246,01345,01346,02345,02356,02456,12345,12346,12356,13456,23456$，每位数字代表一拍。对这些方案，十个点积方程加两个迹条件对每个候选对均只给出一个有理解，且至少一侧有负主子式。其余八种各存在两边半正定的同报告证据。上述最小性针对事前统一选时且仅保留平均点积的观察者，若允许依边界类改变选时或保留逐次制备的数据，则观测任务随之改变。

<a id="mirror-arc-six-segment-hidden-axis-sharing"></a>

**源有时会丢掉两副本之间的共轴关系，能从读数中查出丢失了多少吗？** `MODEL / ARGUED` 限定于同时含一条一次正交路线与一条两次正交路线的 $152$ 个边界类。解码时给出所属类，恢复的路线是该类两条候选中的一条。在[双副本实验](#mirror-arc-six-segment-swap-pair-clock)中，设各时刻对共用同一个未知参数 $0\le\eta\le1$。以概率 $\eta$，两副本由共同轴制备，其二阶矩为 $U$；其余制备分别抽取均值为零且相互独立的轴。因此平均点积由 $W=\eta U$ 决定，且 $\operatorname{tr}W=\eta$。这里观测的是两体相关性。两个边际可以从始至终都为完全混合态。

`CERT / NUM` 七拍中任取六拍，记路线 $a$ 的十五个归一化非对角格拉姆读数为 $D_a w$，其中 $w$ 为 $W$ 的六个独立矩阵元。对每个取时方案与每对同边界候选 $(a,b)$，将 $[D_a,-D_b]$ 乘以 $1296$ 后作整数或有理行消元，$7\times152$ 个矩阵均有列秩十二。因而两条路线读数的线性空间只在原点相交。若 $\eta>0$，精确报告既能选定路线，也能从该路线唯一解出的 $W$ 的迹读回共轴率。$\eta=0$ 时，各路线给出同一个零报告。

对于上述已知类内的两条候选，若读前六拍，可量化信号变弱时的误差容限。对真路线先令 $\operatorname{tr}W=1$，放宽半正定；另一候选矩阵允许任意对称矩阵。用迹条件消去一个对角元后，十五维报告差写作 $d+Lx$，其中 $x$ 有十一个自由元。求 $d$ 到 $L$ 列空间的正交残差，将其长度除以 $2\sqrt{15}$。遍历 $304$ 个有序候选对，最小值在 $(0.02340571,0.02340572)$。另一候选的读数空间对缩放封闭，故真共轴率为 $\eta$ 时，闭均方根误差小于 $0.02340571\,\eta$ 足以用最近子空间辨路。即使解码时尚不知道 $\eta$，仍可使用同一个解码器；若要预先保证固定的绝对误差容限，就需要 $\eta$ 的正下界。
