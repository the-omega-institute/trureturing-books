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

## 观察轴与有理角向求积

观察轴确定节点上的坐标读数。在有理角向求积中，这个读数进入一个多项式系数。

<a id="mirror-arc-dyadic-central-observer-node-readout"></a>

**中央基本对称和使用观察者读出的哪个量？** `MODEL` 给定 $2d$ 个输入，遍历恰有 $d$ 个指标的子集，将各子集内报告值的乘积相加。有理标架求积检验取 $z_j=1+4u_j$；多项式 $\prod_{j=1}^{2d}(z-z_j)$ 的 $z^d$ 系数是这个和的 $(-1)^d$ 倍。取 $d=1$，输入 $0$ 与 $1$ 得系数 $-(1+5)=-6$。

观察者在每个被选指标 $j$ 上读取 $u_j$，给乘积送入 $1+4u_j$。在整数环上，输入 $0$ 和 $1$ 分别给出 $1$ 和 $5$。若改为对所有输入都输出零，取 $d=1$，两个单元素子集的读数之和便是 $0+0=0$。这给出了中央系数依赖节点读数的一个可复核例子。[观察者读数的 Lean 注册](https://github.com/the-omega-institute/trureturing/blob/917fa259c49d03d3c82b927c3ed7bbc72702e290/Reg/D5/S3/Analytic/Interpolation/DyadicCentralElementary.lean)

## 热扩散路径上的双观测窗口

先在中间时刻条件化对跖点间的扩散桥，提起相位，再比较两个窗口。测得的重叠决定可以恢复哪些偏移量。

<a id="mirror-arc-heat-bridge-two-observer-cuts"></a>

**在同一路径上连续打开两道八分体方位窗，第二次切割仍像一次独立抽样吗？** `MODEL` 在[对极热桥](#mirror-arc-antipodal-heat-bridge-observer-window)中取起点为北极、终点为南极，令总扩散时间为 $T$，生成元为 $\Delta$，在预设时刻 $\lambda T,\mu T$ 取样，$0<\lambda<\mu<1$。以北极为原点，两次读数为 $(\theta_1,\phi_1),(\theta_2,\phi_2)$。取 $x=0$ 和 $y=0$ 两道经面，接受 $x,y$ 同为正的方位，容许 $z$ 任一符号。这样构成宽 $\pi/2$ 的共同窗。[§30.7 的三道切面](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md?plain=1#L39-L46)热半群给出中间两点的联合密度，正比于三段热核的乘积。整体绕极轴的转动使 $\phi_1$ 精确均匀，且与两极距及相对方位 $\Delta\phi=\arg e^{i(\phi_2-\phi_1)}$ 独立。

`ARGUED` 写 $a=\pi\lambda,\ b=\pi\mu$。当 $T\downarrow0$，两点集中到同一匀速极间经线，分别在极距 $a,b$ 附近。具体地，把 $\theta_1-a,\theta_2-b,\Delta\phi$ 均除以 $\sqrt T$，所得极限是中心高斯。前两个读数在 $u,v\in\{\lambda,\mu\}$ 的协方差为 $2(\min(u,v)-uv)$；第三个与前两个独立，方差为

$$
\frac{2}{\pi}\bigl(\cot a-\cot b\bigr).
$$

为核对常数，中段距离 $r$ 满足 $\cos r=\cos(\theta_2-\theta_1)-\sin\theta_1\sin\theta_2(1-\cos\Delta\phi)$。故 $r^2$ 中相对角的二阶系数为 $(b-a)\sin a\sin b/\sin(b-a)$。乘以中段指数系数 $1/[4T(\mu-\lambda)]$ 即得所列方差。极距偏差写成 $\sqrt T\,x,\sqrt T\,y$ 时，三段能量合计的二次项为 $[x^2/\lambda+(y-x)^2/(\mu-\lambda)+y^2/(1-\mu)]/4$，也给出上述协方差。三段短弧均避开割迹，热核前因子在管状邻域光滑；偏离极小经线族的闭集有正能隙，从而这些局部展开决定归一化后的极限。

例如取 $\lambda=1/3,\ \mu=2/3$，缩放后的相对方位 $\Delta\phi/\sqrt T$ 的极限方差为 $4/(\pi\sqrt3)$。两窗都接受同一四分之一方位时，两次都通过的概率趋于 $1/4$。若两次分别在独立制备的热桥上读取，则乘积概率对任意 $T>0$ 都是 $1/16$。这个实验读出的是两次切割之间保留的路径方位记忆。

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

## 克莱因输运与八分球双通道读出

在周期克莱因条纹上，接缝决定定向变化。八分球比较还记录提起后标架的返回。

<a id="mirror-arc-klein-spin-periodic-unfolding-control"></a>

**克莱因缝合与 $720^\circ$ 自旋复原，能否单独迫使平面展开失去平移周期？** `MODEL` 在整点方格上取 $a(x,y)=(x+1,y)$、$b(x,y)=(-x,y+1)$。沿 $a,b$ 识别得到紧致平坦克莱因瓶，因为 $bab^{-1}=a^{-1}$，且 $b^2$ 是竖直平移二。给第 $r$ 行的格子加两种独立标记。第一种是 [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) 的咽喉作用 $J^r(1,2,3,4)$，第二种是一个内部自旋参照 $i^r$，表示同轴半周旋转的连续提升。水平一步保持两种标签，跨行滑移使它们各前进一步。

`ARGUED` 两步后横向咽喉坐标换号，自旋标签也取得负号；四步后两种标签都复原。平面覆盖上带完整标签的图形仍有彼此独立的平移周期 $(1,0),(0,4)$。在每格内附上同一套局部八分球标记，并按各行的翻转传送，四行周期仍成立。这里的自旋是附在格子上的内部参照，其变换已明确指定。

[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) 的 Spectre 与 Chair44 因而给出了另一项可单独检验的要求：在各自的维数中，边界或接触规则究竟排除了哪些全局平移。上面的周期例子没有使用这两套拼片规则。它给出一张可以与非周期展开比较的对照图形，即使观察者已经保留了取向反转和自旋回程也可使用。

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

## 门序、面积与兰道边界

从带符号的地址及其整数门字出发，比较逆序或重复标架时的次序、球面面积与相应的级数。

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
