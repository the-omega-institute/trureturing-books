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
\mathbb E[U^m{\bf1}_{\theta\in B}{\bf1}_{\phi\in W}]
=\mathbb E[D^m{\bf1}_{\theta\in B}]\,\frac{1}{2\pi}\int_W e^{imv}\,dv .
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

`ARGUED` 正交窗 $w=\pi/2$ 在 $4\nmid m$ 时有严格正的乘子，在非零的四倍频率处乘子为零，常数项的乘子为 $1/16$。两个概率律具有相同的扫描曲线，当且仅当两者之差的所有 $4\nmid m$ 傅里叶系数都为零。此差自动具有总质量零；由傅里叶唯一性，上述条件等价于该有符号测度在四分之一圈转动下不变。例如两种相对角密度 $(1\pm\cos 4v)/(2\pi)$ 给出完全相同的扫描曲线。现在取极轴 $+k$、赤道起始边界射线 $i$，用[范数五素旋子](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-prime-orbit-origin-residue) $q=1+2k$ 共轭得到 $qiq^{-1}=(-3i+4j)/5$。由这两条射线制备逆时针窗宽 $w\in(0,\pi)$，令 $u=e^{iw}=(-3+4i)/5=(1+2i)/(1-2i)$。若 $u$ 是单位根，则有理数 $u+\bar u=-6/5$ 为代数整数，与其非整性矛盾。因此每个非零频率的窗系数都严格为正。完整扫描可逐项恢复相对角概率分布的所有傅里叶系数，进而唯一确定该分布。对上例，两个分布在 $\alpha=0$ 的通过率之差为 $72/(625\pi^2)$，因为 $|1-u^4|^2=2304/625$。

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

<a id="mirror-arc-octant-address-entropy-orders"></a>

**用一条方向编码地址与用多条方向寻找同胞，对观察者提出相同的记忆需求吗？** `MODEL / ARGUED` 从原八分球均匀抽取一个方向，沿[同一棵细分树](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-collision-moment-berry-regularity)读入 $n$ 个四进制位。对地址面积份额 $m_w$，用自然对数定义 $H_1(n)=\sum_w m_w\log(1/m_w)$ 及 $H_s(n)=\log(\sum_w m_w^s)/(1-s)$（$s>0,\ s\ne1$）。对每个固定 $s>1$，面积矩给出
$$
H_s(n)=\frac{2s}{s-1}\log(n+1)+O_s(1).
$$
而对每个 $0<s\le1$，$H_s(n)=\Theta(n)$。第一式中的常数允许依赖 $s$。

为证明香农熵的线性下界，保留同角重复段的分法，对一条真实方向按球面面积进入每个子胞。每个平衡段首的每一角至少占父球面面积 $1/(48\sqrt3)$，故下一个地址位的条件熵至少为 $h=-\log(1-1/(48\sqrt3))>0$。从这样的起点，段长至少为 $t\ge2$ 时前 $t-1$ 步保留同一角。球面和平面密度之比有常数界，前文的同角面积估计给出 $\Pr(L\ge t\mid\text{段首历史})\le C/(1+t)^2$，故所有段首的条件平均长度均至多为某个有限的 $M$。

记 $J_n$ 为已读位数严格小于 $n$ 时遇到的段首数目，根算一个。由这些段首开始的完整段覆盖前 $n$ 位，且是否计入某个段首由当时的历史决定。逐段条件化得到 $n\le M\,\mathbb E J_n$。由熵的链式法则，每个这样的段首贡献至少 $h$ 的条件熵，得到 $H_1(n)\ge hn/M$。所有地址共有 $4^n$ 个，故 $H_s(n)\le n\log4$。对 $0<s<1$，在抽到的地址上将 Jensen 不等式用于 $\exp((1-s)\log(1/m_w))$，得到 $H_s(n)\ge H_1(n)$，完成剩余范围的估计。

平均无损编码长度由 $H_1$ 控制，例如二进制前缀编码可达到小于 $H_1/\log2+1$ 比特的平均长度，其下界为 $H_1/\log2$。若观察者只问两条独立方向是否落入同一个地址，负对数碰撞概率为 $H_2(n)=4\log(n+1)+O(1)$。两次观察的统计问题不同，即使两者使用完全相同的地址树和根球面面积。

<a id="mirror-arc-octant-collision-leading-berry-constant"></a>

**哪些角点决定面积碰撞及贝里边界导数的首项系数？** `MODEL / ARGUED` 沿用[分段的面积取样](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-arc-octant-collision-moment-berry-regularity)，这次每步直接使用原球面的条件面积份额 $f_j$，以 $f_j^s$ 进入子胞。固定实数 $s>1$。记 $\mathcal E$ 为按该规则开始一段时的所有有限前缀，含空前缀。对 $p\in\mathcal E$，令 $B_p$ 为实际整数列矩阵，$a_{pj}$ 为其第 $j$ 列。则
$$
n^{2s}\sum_{|w|=n}m_w^s\longrightarrow C_s
=\sum_{p\in\mathcal E}\sum_{j=1}^3
 \left(\frac{|\det B_p|}{\pi\lVert a_{pj}\rVert^3}\right)^s .
$$
这些项按入口前缀与角编号相加，同一几何顶点的不同取样历史各有自己的权重。

在平衡入口，每个角至少占父三角形平面面积的 $1/16$。球面与平面面积密度最大最小比至多 $3\sqrt3$，故最大球面子胞份额至多为 $1-1/(48\sqrt3)$。以其 $s-1$ 次方作 $q<1$，就得到前文相同形式的入段概率和段长上界。给定入口 $p$，在第 $j$ 角连续 $t$ 步后的列可依次写成 $a,b+ta,c+ta$。代入球面三角形的半立体角正切公式，分子为 $|\det B_p|$，分母渐近于 $4t^2\lVert a\rVert^3$。因根立体角为 $\pi/2$，该子胞的根面积份额乘以 $t^2$ 后趋于 $b_{pj}=|\det B_p|/(\pi\lVert a\rVert^3)$。

到达特定前缀 $p$ 并连续 $t$ 步保留某角的概率等于相应根面积份额的 $s$ 次幂。本段长至少为 $t$ 的事件介于连续保留某角 $t$ 步和 $t-1$ 步的两个事件之间（$t\ge2$）。因已有统一的条件尾界，先在固定段号内对入口求和，再对段号求和，均可用控制收敛。第 $i$ 段的归一化尾系数被常数乘 $q^{i-1}$ 控制，因此上式所列正级数收敛。

为从单段过渡至总长，先保留前 $M$ 段，未到达的段长取零。任意两段同时超过 $\eta n$ 的概率是 $O_{\eta,s}(n^{-4s})$，只需在较晚段的入口按此前历史条件化，应用统一尾界两次。至少一段达到 $n$ 给出各单段系数之和的下界。反向，若前 $M$ 段合长达到 $(1-\epsilon)n$，而没有一段达到 $(1-2\epsilon)n$，则至少两段达到 $\epsilon n/M$，其中 $0<\epsilon<1/3$。剩余段总长超过 $\epsilon n$ 的概率乘 $n^{2s}$ 后至多为 $C_s'\epsilon^{-2s}\sum_{i>M}q^{i-1}i^{4s}$。先令 $n$、再令 $M$ 趋于无穷，最后令 $\epsilon$ 趋于零，即得总长的首项。只加入口深度至八的正项，$s=2,3$ 的部分和约为 $0.62972992$ 与 $0.14397582$。

设根立体角为 $A_0=\pi/2$，$K$ 为前文谱钟的对比度，$\theta_*$ 为校准偏置。用最大子胞面积趋零及正弦、余弦的一致展开，便有 $r^4(F_r-P_\infty)\to K\sin\theta_*\, A_0 C_2/(4\cdot3^4)$，以及 $r^6d_r\to K\cos\theta_*\,A_0^2 C_3/(16\cdot3^6)$。后一个常数再乘 $-(\log64)^5$，就是五阶导数在正实轴上除以 $\log(1/\sigma)$ 的极限。

<a id="mirror-arc-octant-collision-coefficient-index-one"></a>

**面积矩指数从上方趋近一时，角点首项系数怎样增长？** `MODEL / ARGUED` 对[入口级数给出的 $C_s$](#mirror-arc-octant-collision-leading-berry-constant)，当 $s\downarrow1$ 时有 $C_s\asymp1/(s-1)$。这里先对每个固定的 $s>1$ 取深度极限，再考察该极限的系数。

记入口前缀 $p$ 的根球面份额为 $m_p$。在平衡入口，三列高度互相至多相差三倍，三列的欧氏范数也在固定倍数以内。立体角公式的分母位于三个范数之积与其四倍之间，半立体角的正切在 $[0,1]$ 中，反正切与其自变量在该区间可用正的常数倍互相界定。因此每个角的系数 $b_{pj}=|\det B_p|/(\pi\|a_{pj}\|^3)$ 都与 $m_p$ 同阶，比较常数与入口无关。在 $1<s\le2$ 上，$C_s$ 因而与 $\sum_{p\in\mathcal E}m_p^s$ 同阶，常数同样可统一选取。

给定一个入口，记 $\pi_v$ 为按真实球面面积走到下一入口时恰好读出完整段字 $v$ 的条件概率。段几乎必然结束，且 $\max_v\pi_v\le p_*=1-1/(48\sqrt3)$。段字构成四进制前缀码，段长的条件均值由同角重复的平方反比尾界统一控制在 $M$ 以内。由前缀码熵界，$H(\pi)\le M\log4$。写 $\eta=s-1$，对 $\exp(-\eta\log(1/\pi_v))$ 取 $\pi_v$ 加权平均，Jensen 不等式与最大概率界给出
$$
e^{-\eta M\log4}\le\sum_v\pi_v^{1+\eta}\le p_*^\eta.
$$
下一入口的根面积为 $m_p\pi_v$。从根开始逐个段号使用这两条统一界，再将所有段号相加，得到
$$
\frac1{1-e^{-\eta M\log4}}\le\sum_{p\in\mathcal E}m_p^{1+\eta}
\le\frac1{1-p_*^\eta}.
$$
两端在 $\eta\downarrow0$ 时都按 $1/\eta$ 增长。这说明把固定指数的深度渐近用于接近一的指数时，必须保留系数对指数的依赖。

<a id="mirror-arc-octant-collision-posterior-directions"></a>

**只知道多条方向在每一层都占同一子胞，能在原球面上把它们定位到哪里？** `MODEL / ARGUED` 从根独立均匀抽取整数 $s\ge2$ 条方向，条件是它们的前 $n$ 个地址位都相同。记[面积矩首项](#mirror-arc-octant-collision-leading-berry-constant)的角点权重为 $b_{pj}=|\det B_p|/(\pi\|a_{pj}\|^3)$，令 $v_{pj}=a_{pj}/\|a_{pj}\|$。这些方向的条件联合分布弱收敛到
$$
\frac1{C_s}\sum_{p\in\mathcal E,\ j=1,2,3} b_{pj}^s\,
\delta_{(v_{pj},\ldots,v_{pj})}.
$$
同一方向由多个入口给出时，应把它们的质量相加。

固定一个入口 $p$ 和角 $j$，取深度 $n$ 的字为 $p$ 后连续保留该角直至第 $n$ 位。原始碰撞概率就是该子胞根面积份额的 $s$ 次幂。按 $n^{2s}$ 放大，其极限为 $b_{pj}^s$。该胞另两条边的列为 $b+t a_{pj},c+t a_{pj}$，其中 $t=n-|p|$，故整个球面子胞收缩到 $v_{pj}$。任取有限组不同的入口与角，当 $n$ 足够大时，所列地址互不相同，因为连续保留一个角的途中没有新的段首。对有界连续读数在这些胞内取条件平均，再扩大有限组。面积矩的总极限 $C_s=\sum b_{pj}^s$ 保证其余条件质量可以任意小。这证明上式，也说明固定深度的连续取样如何产生由角点组成的条件极限。

比较根角 $e_1$ 与根边中点 $m=(1,1,0)/\sqrt2$。根角只有从空字保留角 $0$ 的一条历史。中点属于第一级子胞 $0,1,3$。前两个子胞继续保留该点时分别以 $01,10$ 开启下一段，行列式均为一。中心子胞 $3$ 自己开启下一段，行列式为二。这三条路径此后各只有一个仍含该顶点的子胞。因此 $m$ 与 $e_1$ 的极限质量比为 $(2+2^s)/2^{3s/2}$。用以这两点为中心、互不相交、峰值均为一的连续角窗，先取深度极限，再缩窗。对于两条方向，中点与根角的相对读数为 $3:4$，在仅由这两个窗产生的点击中，中点占 $3/7$。三条方向时该质量比为 $5/(8\sqrt2)$。

<a id="mirror-arc-octant-rim-zeta-collision"></a>

**只统计八分球三条外边上的同胞角点，能否直接读出经典黎曼零点？** `MODEL / ARGUED` 在[同胞方向的条件极限](#mirror-arc-octant-collision-posterior-directions)中，记实数 $s>1$ 时外边角点对面积矩首项 $C_s$ 的未归一贡献为 $B(s)$。整数 $s\ge2$ 时极限分布在外边上的质量为 $B(s)/C_s$。令 $u=3s/2$、$\beta(u)=L(u,\chi_{-4})$。则
$$
B(s)=\frac{3}{\pi^s}\left[1+(2+2^s)\left(\frac{\zeta(u)\beta(u)}{\zeta(2u)}-1\right)\right].
$$

在一条根边上取两条相邻的原始整数射线。含有整段根边子区间的父胞都是角步的后代，故行列式为一。一层细分在边上插入两端原始向量之和。由根边基向量出发，所得边内顶点恰为所有 $p,q\ge1$、$\gcd(p,q)=1$ 的射线 $(p,q,0)$。具体地，在一对相邻的幺模端点基中，目标射线的两个正整数系数决定应进入哪个半区间。减去较小系数会缩小系数和，直到两者都为一才生成目标中点。新顶点诞生于唯一的边区间，所在的三个子胞行列式为 $1,1,2$。以后每个子胞都只有一个角子胞继续含该点。沿每条这样的无限角历史，段首要么已在诞生子胞，要么出现在首次继续保留该点之时，后一次角步保持行列式。于是边内顶点的系数为 $(2+2^s)\pi^{-s}(p^2+q^2)^{-u}$。三个根角各贡献 $\pi^{-s}$。

对整个平方格求 $\sum'(p^2+q^2)^{-u}$。高斯整数的唯一分解给出 $4\zeta(u)\beta(u)$，因子四来自单位；素数 $2$ 分歧，模四余一的素数分裂，余三的素数惰性。把每个非零向量除以坐标最大公因数，得到原始格点和还须除以 $\zeta(2u)$。四条坐标半轴只留下四个单位点，其余格点按四个象限均分，故正整数对的原始和为 $\zeta(u)\beta(u)/\zeta(2u)-1$。加总三条边得所列公式。数值上 $B(2)\approx0.5681798624$、$B(3)\approx0.1409877896$。

右端给出这一未归一边界系数的亚纯延拓。$s=2/3$ 的实单极点留数为 $3(2+2^{2/3})/\pi^{5/3}$，使用 $\beta(1)=\pi/4$、$\zeta(2)=\pi^2/6$。若 $\rho$ 为 $\zeta$ 的非平凡零点，书中冻结的经典 RH 给出 $\operatorname{Re}\rho=1/2$。在 $s=\rho/3$，分母为零；分子两个因子的自变量实部为 $1/4$，由经典 RH 及书中模四特征的零点结论均非零。$2+2^s$ 的零点实部为一。故每个 $\rho/3$ 都是极点，重数恰为 $\rho$ 的重数。在这里去掉格点公因数的步骤产生了分母 $\zeta(3s)$，提供了从路径地址到零点的明确算术联系。 [本书核验的经典 RH 与 Dirichlet GRH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

<a id="mirror-arc-octant-rim-divisibility-correlation"></a>

**同一个八分球边界地址的两个互素整除门，其通过率能直接相乘吗？** `MODEL / ARGUED` 沿用[外边角点权重](#mirror-arc-octant-rim-zeta-collision)，用三条边和三个根角的总权重归一。边内地址读 $N=p^2+q^2$，根角读 $N=1$。取面积矩指数 $s>1$、$u=3s/2$，并记 $F=\zeta(u)\beta(u)/\zeta(2u)$。先考虑按高斯单位取商的原始格点，以 $N^{-u}$ 加权，包含质量一的单位类。其总量为 $F$。在这个算术分布下，不同素数的赋值由欧拉乘积独立取样。记整除门 $d\mid N$ 的通过率为 $P_0(d)$。

具体地，若 $x=\ell^{-u}$，分裂素数 $\ell\equiv1\bmod4$ 的局部因子为 $(1+x)/(1-x)$，故 $P_0(\ell^k)=2x^k/(1+x)$ 对 $k\ge1$ 成立。素数二的因子为 $1+x$，故 $P_0(2)=x/(1+x)$、$P_0(4)=0$。模四余三的素数整除概率为零，因为原始高斯整数不能同时让两坐标被该素数整除。

在实际的整座外边目录中，每个边内顶点相对于根角多出因子 $2+2^s$。将总权重除以三条边和该共同因子后，正象限内的权重仍为 $N^{-u}$，而 $N=1$ 的权重变为 $1/(2+2^s)$。因此对所有 $d>1$，真实边界通过率是 $P(d)=A P_0(d)$，其中
$$
A=\frac{F}{F-1+1/(2+2^s)}>1.
$$
若 $d,e>1$ 互素，则 $P(de)=P(d)P(e)/A$。两门各有正通过率时，这给出严格的乘积整除不等式 $P(de)<P(d)P(e)$。其差为 $A(A-1)P_0(d)P_0(e)$，完全来自根角和边内顶点所含扇区数不同。对于 $s=2$，$P_0(2)=1/9,\ P_0(5)=1/63$，实际的 $P(2),P(5),P(10)$ 分别约为 $0.40832094,0.05833156,0.00648128$。这些概率均以外边的极限权重为分母。

<a id="mirror-arc-octant-rim-heat-landau-signs"></a>

**用正的高斯窗扫描原始边界地址，线性主项的余差能长久保持同号吗？** `MODEL / ARGUED` 在[一条根边的原始射线目录](#mirror-arc-octant-rim-zeta-collision)中，对每个 $p,q\ge1$、$\gcd(p,q)=1$ 的地址赋予权重 $\exp(-(p^2+q^2)/X)$，权重只取决于原始整数代表。记总和为 $H(X)$，令 $E(X)=H(X)-3X/(2\pi)$。在本书采用的经典 RH 和模四 Dirichlet GRH 下，每个 $\epsilon>0$ 均有 $E(X)=O_\epsilon(X^{1/4+\epsilon})$。然而，$E(X)/X^{1/4}$ 的上极限严格为正，下极限严格为负。观测量是在根边上逐个计数的热加权地址数。

令 $D(z)=\zeta(z)\beta(z)/\zeta(2z)-1$。对 $c>1$ 作 Mellin 反演可得 $H(X)=(2\pi i)^{-1}\int_{(c)}\Gamma(z)D(z)X^z\,dz$。移到 $\operatorname{Re}z=1/4+\epsilon$（先取 $0<\epsilon<1/4$），只越过 $z=1$ 的极点，其留数给出 $3X/(2\pi)$。移线时的增长控制如下。远离实轴，在 $\operatorname{Re}w\ge1/2+2\epsilon$ 的固定竖带内，$1/\zeta(w)$ 至多多项式增长。在 $2+it$ 周围取左端仍在 $\operatorname{Re}w>1/2$ 的圆盘，选取 $\log\zeta$ 的解析支。中心值有界，实部上界为 $O_\epsilon(\log(2+|t|))$，因为 $\zeta$ 在这条竖带有多项式增长。Borel–Carathéodory 不等式在稍小的同心圆盘控制整个对数，给出所需倒数估计。分子两因子也只有多项式增长，$\Gamma$ 的指数衰减使新竖线绝对可积。

写 $\alpha=1/4$。对 $X\ge1$ 的余差作变换 $F(z)=\int_1^\infty E(X)X^{-z-1}\,dX$。在 $\operatorname{Re}z>\alpha$ 收敛，延拓等于 $\Gamma(z)D(z)-[3/(2\pi)]/(z-1)$ 再减去 $\int_0^1H(X)X^{-z-1}\,dX$ 这一整函数。$F$ 在实点 $\alpha$ 正则，因为交错级数给出 $\zeta(1/2)\ne0$。对任一非平凡零点 $\rho$，$F$ 在 $z_0=\rho/2$ 有与零点同阶的极点。此处没有抵消的理由已由原始格点公式核验。

若 $E(X)\ge-cX^\alpha$ 最终成立，取该不等式成立后的正尾，对其 Mellin 积分使用三角不等式。对 $t\downarrow0$，实点 $\alpha+t$ 的变换为 $c/t+O(1)$，在 $z_0+t$ 的绝对值至多为该数。截去有限起始区间只改动整函数。在非实点，额外的 $cX^\alpha$ 项贡献有界。若 $z_0$ 为单极点，这迫使 $c\ge|\operatorname{Res}_{z_0}F|>0$。若其阶大于一，则任何有限 $c$ 都不够。将同一论证用于 $-E$ 给出另一侧结论。这样，无需假定全部零点为单零点，正权的平滑地址数也会在无界尺度上越过直线主项的两侧。 [原始格点计数的背景](https://arxiv.org/abs/math/0307279)

<a id="mirror-arc-octant-native-hurwitz-bright-floor"></a>

**§38.18 的 64 个原生双侧旋子能把边地址的多少强度送进标量端口？** `MODEL / ARGUED` 对[原始边地址](#mirror-arc-octant-rim-zeta-collision) $(p,q)$ 置 $g=x+y\mathbf i=(p+iq)/(p-iq)$。固定标量端口，量为 $\operatorname{Re}(h)^2$，互补三维端口的量为 $1-\operatorname{Re}(h)^2$。注意力可为每个地址从 §38.18 选任意 $H_{\alpha,\beta}(g)=u_\alpha g\bar u_\beta$，其中 $u_\sigma=(1+\sigma_1\mathbf i+\sigma_2\mathbf j+\sigma_3\mathbf k)/2$。该仪器对固定地址的最优亮度恰为 $\max(x^2,y^2)$，最小剩余量为 $\min(x^2,y^2)$。

标量输出的平方是 $\langle g,\bar u_\alpha u_\beta\rangle^2$，因为逆正交映射把标量单位拉回到 $\bar u_\alpha u_\beta$。这些方向属于 24 个 Hurwitz 单位，按正负识别得到四条坐标轴与八条半整数方向。逐对相乘，四条轴各出现八次，八条半整数直线各出现四次，合计 64。对于 $g=(x,y,0,0)$，半整数方向上的绝对投影至多 $(|x|+|y|)/2\le\max(|x|,|y|)$，而前两条坐标轴给出等号。在任意多帧中串联这些双侧门，标量拉回仍为 Hurwitz 单位，故在固定全局坐标和同一终端仪器下，上界继续成立。单个门已能达到它。此处允许任意门选择，实际整除前提会限制可选的字。

取 $(p,q)=(12,5)$，则 $g=(119+120\mathbf i)/169$；原生门可达到的最小剩余量为 $14161/28561$。边中项射线稠密，故所有地址上这一最小剩余量的上确界为 $1/2$。这里固定的是 §38.18 的具体旋子及其标量端口。若允许标尺随帧任意旋转，须把新增的旋转计入可用操作。
