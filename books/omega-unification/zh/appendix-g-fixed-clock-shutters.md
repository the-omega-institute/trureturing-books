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

## 几何准备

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

<a id="mirror-arc-octant-attention-li-positive-readout"></a>

**两条正交路线在同一终点会合时，自指角加在哪一臂？** 令 $F$ 沿 $e_1\to e_2$ 输运初态，$D$ 沿 $e_1\to m\to e_2$ 输运同一初态。这里各边使用最短门，初态在 $e_1$ 的正本征射线上。沿地板去、沿绕行臂返回，有向三角形 $e_1,e_2,m$ 的立体角记为 $A\ge0$。在初态射线上 $D^\dagger F=e^{-iA/2}$，其共轭 $F^\dagger D=e^{+iA/2}$。地板重合、枢轴 $m=[1:1:1]$ 和极点 $m=e_3$ 分别给出 $A/2=0,\pi/12,\pi/4$。[§30.10 的旋子、局部预算与自指角](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s10-octant-berry-path-integral-and-attention-theta-gravity.md)

在书中采用的[冻结经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)下，非平凡零点的 $z_\rho=1-1/\rho=e^{i\varphi_\rho}$ 位于单位圆上。零点按解析重数计，取 $\lambda_j=\sum_\rho(1-\cos(j\varphi_\rho))$，$\lambda_{-j}=\lambda_j$。由零点计数 $\sum_\rho|\rho|^{-2}<\infty$，而 $2(1-\cos\varphi_\rho)=|\rho|^{-2}$ 且 $1-\cos(j\varphi)\le j^2(1-\cos\varphi)$。故 $\lambda_1>0$ 且各固定 $j$ 的和绝对收敛。用 $w_\rho=(1-\cos\varphi_\rho)/\lambda_1$ 归一化。共轭配对与余弦加法式给出 $K(k)=\sum w_\rho z_\rho^k=(\lambda_{k+1}-2\lambda_k+\lambda_{k-1})/(2\lambda_1)$。二臂二次型是模平方的正权平均，矩阵本征值为 $1\pm|K(k)|$。[Li 零点和](https://websites.umich.edu/lagarias/doc/bombieri.pdf)

两臂取同一零点。把相对偏置 $\delta$ 和 $k$ 个额外谱拍都施于地板臂，亮端口为 $P_F=\frac14\mathbb E\|D\psi+e^{i\delta}z_\rho^k F\psi\|^2=(1+K(k)\cos(\delta-A/2))/2$。施于绕行臂则读出 $P_D=(1+K(k)\cos(\delta+A/2))/2$。取 $\,\delta=\theta_*=\cos\theta_*$ 是仪器标定。由 $\lambda_1\simeq0.023095709,\lambda_2\simeq0.092345735$，有 $K(0)=1,\ K(1)\simeq0.999196807$。对上述三个枢轴，$k=0$ 时 $P_F$ 依次为 $0.869543,0.944123,0.999464$，$P_D$ 为 $0.869543,0.769779,0.523148$。$k=1$ 时相应为 $0.869246,0.943766,0.999063$ 和 $0.869246,0.769562,0.523130$。谱拍由仪器指定。改变 $k$ 的符号保持 $K(k)$。

按 §30.10 的注意力模型，平面内预算为 $1/5$，跨越深度 $3/5$ 的阱要求借额 $b>2/5$，准备选定枢轴还须支付其曲率税。$b=1/2$ 可付中心枢轴的 $1/3$，极点须付 $1$。根层外部可借预算为零，模型另给出自对偶预算 $\kappa^*=1/2$。将自指角接到探测器是可更改的实验选择。由这组静态读数推断引力或物理时间方向还需动力学和时钟观测。

<a id="mirror-arc-gate-round-address-Landau"></a>

**同样的 32 个门，每帧都能执行时，在父球面上占多大面积？** 取整数种子 $1$。沿用[逐位交织的门编码](#mirror-arc-interleaved-octant-gate-domain)，每帧外部指定一门，输出属于整数四元数就带入下一帧。经过 $r$ 帧共有 $32^r$ 条通过记录。固定记录的抽样后，在胞内部测量亮端口，取 $P(A)=(1+K\cos(\theta_*-A/2))/2$。$A$ 是根球面上的子胞立体角。正向最短边闭环臂带一额外零点谱拍和相对偏置 $\theta_*=\cos\theta_*$，另一臂作恒等输运。由[经过定向校准的二臂读数](#mirror-arc-octant-attention-li-positive-readout)，谱核 $0<K<1$ 来自登记的[经典黎曼猜想](lean:D5/S3/Zeros/GRH.riemannHypothesis)和 Li 权。$0<A\le\pi/2$ 且 $0<\theta_*<1$ 给出 $1/2\le P(A)\le1$。一次实验的不同地址留在不同记录中。

在相同的通过集合 $\mathcal H_r$ 上，令 $U_r=64^{-r}\sum_{h\in\mathcal H_r}P(A_h)$ 为等地址抽样的成功亮端概率，$V_r=\sum_{h\in\mathcal H_r}(2A_h/\pi)P(A_h)$ 为在原八分球均匀选一方向时的对应概率。曲边上的地址歧义只占零面积。第一种实验有 $2^{-r-1}\le U_r\le2^{-r}$。第二种实验中，连续 $r$ 次指定 $000$ 自身就贡献正质量。该门两侧旋子相同，对种子 $1$ 的每次作用都返回 $1$。置 $n=3r$，其原始顶点是 $e_1,ne_1+e_2,ne_1+e_3$，有向行列式为一。短弧三角的固角公式给出
$$
A_n=2\arctan\!\left((\sqrt{n^2+1}+n)^{-2}\right)\sim\frac{1}{2n^2}.
$$
因此 $1\ge V_r\ge A_{3r}/\pi$。三帧时门计数为 $32768$，数值遍历给出 $U_3\simeq0.1086558443,\ V_3\simeq0.1079523434$。在前三帧，两个数值接近。[§30.7 球面递推](https://github.com/the-omega-institute/trureturing-books/blob/c9fd5e6a07ebc8d7f5ef9225a88b63cbe83964f0/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md)

对两种仪器都以 $64^r$ 作狄利克雷尺度。夹在两个几何级数之间，$\sum_r U_r64^{-rs}$ 的实收敛横坐标恰为 $-1/6$。对 $\sum_r V_r64^{-rs}$，$V_r\le1$ 保证在 $\Re s>0$ 绝对收敛，单一角胞的多项式下界使每个实 $s<0$ 的通项不能趋零。故实横坐标恰为零。更具体地，在 $\sigma>0$ 逐项求导，负导数 $(\log64)\sum_r rV_r64^{-r\sigma}$ 在 $\sigma\downarrow0$ 时趋于正无穷，因为连续角胞已给出调和级数的下界。这一步没有用到 $\sum V_r$ 本身在边界的收敛性。两种取样法使用相同的整除门、同一初态和相同相位标定。可观测的差异来自地址所带的概率质量。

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
