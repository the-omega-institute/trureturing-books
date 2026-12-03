# 固定快门的分离损失

沿用[共轴的八分球面路径实验](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance)。直达路从 $e_1$ 到 $e_3$，折行路经 $e_2$。令 $\Delta(t)$ 为按相同行程比例注册的直达位置减去折行位置。前半段以 $u=\tan(\pi t/4)$ 参数化，得到 $\Delta(t)=(6u^2-2u^4,-4u+4u^3,2u+2u^3)/(1+u^2)^2$。后半段交换反射时刻的首末坐标。最坏共轴分离为 $\Gamma=\min_{\|n\|_2=1}\max_{t\in[0,1]}|n\cdot\Delta(t)|$，其值在 $[0.11858258,0.11858260]$。 [全程分离证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294574919)

**固定三个快门的分离损失。** 在共轴模型里，以 $\Gamma(S)$ 表示仅在预先固定的时刻集 $S$ 取读数时的最坏轴分离量。对称时刻 $\{t,1/2,1-t\}$ 中的最优分离量在 $[0.11367010,0.11367020]$。上界取立方体中外侧读数异号、中间读数为正的顶点，将它代入快门矩阵求逆。沿用半角参数 $u$，清分母并约去公共端点因子后，用 $\mathbb Q(\sqrt2)$ 上的 Bernstein 细分验证整个参数区间的多项式不等式。取 $u=169271987133/10^{12}$，逐类比较立方体顶点给出下界。

任意固定三个时刻都满足 $\Gamma(S)<0.118459$。在 $j/500$ 网格上将 $\Delta$ 的分量舍入到分母 $20000$，对全部 $20{,}833{,}250$ 个不同格点三元组做精确的整数顶点比较，得到舍入后各组的分离量至多为 $0.1137$。重复时刻及舍入后奇异的组合在舍入网格上分离为零。由 $\Delta$ 的 $3\pi/2$ Lipschitz 界和分量近似误差，吸附到网格并舍入使 $\Gamma(S)$ 变化至多 $3\pi/2000+\sqrt3(1/40000+10^{-16})$。最优固定三快门的锐误差半径因此也严格小于全程读数的锐半径。 [对称三快门与任意三快门的证书](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294911731)

**任意有限个固定快门都有严格损失。** 在全程最坏轴上，至多两个快门时刻达到 $\Gamma$。有限极体证书将所有全程最坏轴限制在由整体变号与反射联系的四个小盒内。在代表性盒中，两段各自的四次导数分子恰有一个零点，且中间折点的绝对读数较小。若有限时刻集包含达到 $\Gamma$ 的时刻，按读数符号给这些位置差行取正，使它们与轴 $n$ 的内积为 $\Gamma$。二维切平面中总有一个单位方向，与至多两条取正的行内积均非正。沿该方向稍微转动轴，这些读数严格下降，其余有限个读数由连续性保持低于 $\Gamma$。故任意有限 $S$ 都有 $\Gamma(S)<\Gamma$。给定快门数的全部时刻组构成紧集，最佳设计也有严格损失。 [有理证书与切平面证明](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7295093901)

## 对极热桥的观察窗与路径长度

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

## 原生门的时钟标定与角度读出

<a id="mirror-arc-optical-lapse-null-curvature-support"></a>

**在[保留全部正交光程的时空](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/zh/appendix-a-native-transverse-probe-resolution.md?plain=1#L868)中，再要求类光方向的里奇曲率非负，南北极静止钟的比值会有上界吗？** `MODEL` 写 $g=V^2\bar g,\ \bar g=-dt^2+c^2g_{\rm round}$，令 $f=1/V>0$ 光滑。对每个类光向量 $k$ 要求 $\operatorname{Ric}_g(k,k)\ge0$。在采用爱因斯坦方程且耦合常数为正的模型里，这正是有效应力张量的零能量条件；宇宙学常数项在类光向量上消失。[零方向的共形曲率公式](https://arxiv.org/abs/2106.09037)

`ARGUED` 写 $k=(c|u|,u)$，范数按单位圆球取。三维时空的共形里奇公式沿类光向量化为

$$
\begin{aligned}
\operatorname{Ric}_g(k,k)&=\operatorname{Ric}_{\bar g}(k,k)+f^{-1}\operatorname{Hess}_{\bar g} f(k,k)\\
&=|u|^2+f^{-1}\operatorname{Hess}_{S^2}f(u,u).
\end{aligned}
$$

时间因子平直，空间度规的常数倍保持球面的联络，故第二式用单位圆球的 Hessian。曲率条件于是等价于对称二次型 $\operatorname{Hess}_{S^2}f+f g_{\rm round}$ 处处半正定。还可给出直接几何读法。将 $f$ 一次齐次延拓为 $H(rn)=r f(n),\ H(0)=0$。欧氏 Hessian 的径向和混合项为零，横向项为上述二次型的 $1/r$ 倍，这可沿 $rn+su$（$u\perp n$）求二阶导数得到。故条件等价于 $H$ 凸。穿过原点的直线上，左、右斜率依次为 $-f(-n),f(n)$，正性保证次序。

任取 $-1<a<1$，取 $f(n)=1+a n_3$。因 $\operatorname{Hess}_{S^2}n_3=-n_3g_{\rm round}$，上述二次型恒等于单位球度规。对每个非零类光向量，里奇张量沿该向量的收缩严格为正。南极发射、北极接收的脉冲周期比为 $(1-a)/(1+a)$。给定任何 $r>0$，取 $a=(1-r)/(1+r)$ 就精确得到 $r$，同时所有归一化正交光程仍为 $c\pi/2$。几何上 $H(y)=|y|+a y_3$ 仅增加了线性项；横向 Hessian 保持相同，但静止钟能读出这项。此处指定的是能量不等式和时空度规，未指定物质场的动力学。

<a id="mirror-arc-prime-rotor-hidden-lapse-variance"></a>

**打开全部六枚素数旋子并随机选门，平均脉冲周期能发现[原生门漏掉的三次钟速](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/zh/appendix-g-native-population-clock-calibration.md?plain=1#L774)吗？** `MODEL` 起点为 $e_1$，逐拍从六个范数五旋子独立等概率选一枚，连续作左乘。记录 $m$ 拍后所指接收钟的周期比 $Y_m=1+\eta xyz$，其中 $(x,y,z)$ 为单位霍普夫方向。每次试验在同一固定深度独立制备一台静止接收钟，向它沿同一路线发送一对脉冲。收集许多次试验的周期比后，制备字可以丢弃。

`ARGUED` 每个深度都有 $\mathbb E Y_m=1$。固定 $e_1$ 而翻转一个横坐标的反射把六个轴向转动置换为同样的六个选择，因而读数扰动 $xyz$ 与 $-xyz$ 等概率。方差却已在第二拍变为 $4608\eta^2/390625$。两拍的 36 个有序字中，$xyz=0$ 有 20 个，$xyz=\pm576/3125,\ \pm432/3125$ 这四个取值各有 4 个。

事实上在任意深度有

$$
\operatorname{Var}(Y_m)=\eta^2\left(\frac1{105}-\frac1{55}\left(\frac{29}{125}\right)^m+\frac2{231}\left(-\frac{383}{625}\right)^m\right).
$$

记 $p=x^2y^2+y^2z^2+z^2x^2,\ q=x^2y^2z^2$，$T$ 对一步后的函数值取平均。例如绕第一轴保留 $x$，把 $(y,z)$ 变为 $((-3y\mp4z)/5,(\pm4y-3z)/5)$；其余四个由循环置换得到。用这六个公式展开，代入 $x^2+y^2+z^2=1$，得 $Tp=96/625+(29/125)p,\ Tq=(48/625)p-(383/625)q$。从轴端的 $p=q=0$ 出发，第一式给出 $\mathbb E p_m=(1-(29/125)^m)/5$，代入第二式即得上面的方差。故不保存门标号也可从第二矩检出钟差幅值；所有深度的这两种统计在 $\eta\mapsto-\eta$ 下相同。要辨别区域的快慢方向，保留一个已知且 $xyz\ne0$ 的接收点标号即可读出非零 $\eta$ 的符号。例如依次使用 $1+2k,1+2i$，已知 $xyz=576/3125$。

<a id="mirror-arc-octant-pulse-cycle-consistency"></a>

**沿一次正交传脉冲，与经第三轴作两次正交传递，哪种读数应当完全相等？** `MODEL` 在[静止钟的脉冲实验](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/zh/appendix-a-native-transverse-probe-resolution.md?plain=1#L868)里，六个轴端各放一只钟，沿十二条正交边分别共同比较两列等间隔脉冲。中继钟按它测得的当地接收周期再发射，转发延迟对每个脉冲相同。记 $R_{ij}>0$ 为从 $i$ 到 $j$ 的接收周期除以发射周期。计入十二个独立边读数，反向值取倒数。若六只钟在同一定常场中取速率 $V_i$，则 $R_{ij}=V_j/V_i$。因而 $R_{ik}R_{kj}=R_{ij}$ 是不用除以二的路径拼接律。直接测量实际过境用时则须按每段所花时间相加。

`ARGUED` 一个精确的一致性实验是在八个有向八分球边界上各乘一圈的三个读数。它们全为一的充要条件是有一组正数 $V_i$ 解释全部边。取 $y_{ij}=\log R_{ij}$，三角乘积一意味着三边和为零。面边界生成球面图中的圈，故可从固定参考轴端沿任意路将 $y$ 相加得 $u_i$，再取 $V_i=e^{u_i}$。六个 $V_i$ 可同时乘任意正常数；一棵生成树的五条边已能指定相对值。十二条边的圈空间有 $12-6+1=7$ 维，向外定向的八个三角和相加恒为零，任意七面检查给出全部独立条件。

有噪声时，令 $\delta$ 为把每条对数边改到某一组共同时钟差 $u_j-u_i$ 所需的最小最大改动。它恰为所有简单有向圈 $C$ 的 $|\sum_C y|/|C|$ 的最大值。把任一拟合沿圈相加即得下界。反过来，取该最大值为 $d$，对每条有向边赋成本 $y_{ij}+d$。所有圈的成本非负，故从参考点的最短路距离 $u_j$ 存在，并满足 $u_j-u_i\le y_{ij}+d$；反向边给出另一侧不等式。若八个三角的对数残差绝对值都至多 $\epsilon$，则 $\delta\le\epsilon$。直接折返的两边圈满足 $y_{ij}+y_{ji}=0$，其成本是 $2d\ge0$。三边圈只围一个三角，其余简单圈至少四边，球面较少的一侧至多有四面。该侧三角边界相加后，其总残差至多为圈长乘 $\epsilon$。这个常数可取到：沿赤道四条顺行边各报 $+\epsilon$，反向取负，其余边报零。每个面偏差的模都是 $\epsilon$，赤道一整圈的平均偏差也为 $\epsilon$。

<a id="mirror-arc-two-prime-gate-zero-spectrum-angular-width"></a>

**把观察轴轻轻转动，前一实验里的素数幂信号可以保留多宽？** `MODEL` 在[同一门制备与零点谱](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/zh/appendix-g-native-population-clock-calibration.md?plain=1#L845)中保留端点标号，置 $m=2$，取观察轴 $u(\xi)=(\cos\xi,\sin\xi,0)$。一台仪器只读 $n=(15,20,0)/25$，另一台只读 $n=e_1$。对每个位置令 $\lambda(\xi)=25\log2\,n\cdot u(\xi)$，读

$$
D_{n,T}(\xi)=T^{-1}\sum_{0<\gamma\le T}\cos(\gamma\lambda(\xi)).
$$

$\xi=0$ 时，两台分别对应素数幂 $q=2^{15},2^{25}$。两台使用同样的正纵坐标、重数与截止高度。

`ARGUED` 在各自标定角的一个固定邻域内，$x=e^{\lambda(\xi)}>1$ 的最近素数幂仍为同一个 $q$。将[附录 C.1 的有限窗公式](appendix-c.md)除以 $T\sqrt{x}$，用[冻结的临界线结论](lean:D5/S3/Zeros/GRH.riemannHypothesis)并取实部，得到一致估计

$$
D_{n,T}(\xi)=-\frac{\log2}{2\pi\sqrt x}\,
\operatorname{sinc}\bigl(T(\lambda(\xi)-\log q)\bigr)
+O_q\bigl(\log^2(2T)/T\bigr),\qquad \operatorname{sinc}(v)=\frac{\sin v}{v}.
$$

零处取连续值一。余项对这个邻域一致，因为 $x$ 留在大于一的固定紧区间。对固定失准角，只要 $\lambda(\xi)\ne\log q$，相应极限即为零。

偏轴位置有 $\lambda(\xi)=(15\cos\xi+20\sin\xi)\log2$。取 $\xi=a/T$，信号相对于标定角极限的比例趋于 $\operatorname{sinc}(20a\log2)$，首次正零点为 $a=\pi/(20\log2)$。轴端则有 $\lambda(\xi)=25\cos\xi\log2$。同样的 $1/T$ 偏转保留全部极限幅度；改取 $\xi=a/\sqrt T$ 才得到变化曲线 $\operatorname{sinc}(25a^2\log2/2)$，首次正零点为 $a=\sqrt{2\pi/(25\log2)}$。频率是同一观测轴上的投影，沿轴处的一阶变分恰为零，于是同一谱窗对应两种不同的角分辨率。

<a id="mirror-arc-prime-five-short-clock-arc"></a>

**若校准器只许反复使用同一个素数旋子及其逆，[按噪声选取的短弧](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/zh/appendix-a-native-transverse-probe-resolution.md?plain=1#L854)端点有多难制备？** `MODEL` 从[素旋子实验](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/zh/appendix-g-native-population-clock-calibration.md?plain=1#L959)取 §30.6 的 $1+2i$，在垂直于其轴的平面以共轭作用旋转。一步在该平面乘以 $\zeta=(1+2i)^2/5=(-3+4i)/5$。观察标架先将此平面对准待测大圆，再以连续整数步制备端点。计时器随后从起点沿到达这个端点的主值短弧行进。制备时依次走过的各段若也纳入读数，则是另一条路线。

`ARGUED` 写 $\zeta=e^{2\pi i\xi}$、$0<\xi<1/2$。因 $2\operatorname{Re}\zeta=-6/5$ 是非整数有理数，$\zeta$ 不可能是单位根。对 $\xi$ 的任一连分数渐近分数 $p/q$，设下一分母为 $q'$。给任意目标角，从 $q$ 个均匀格点 $j/q$ 取最近者，再选 $0\le m<q$ 使 $mp\equiv j\pmod q$。由 $|\xi-p/q|<1/(qq')$，这 $m$ 个素数门制备的角与目标的圆周距离小于 $2\pi(1/(2q)+1/q')$。例如[按噪声选出的角](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/zh/appendix-a-native-transverse-probe-resolution.md?plain=1#L854)为 $\alpha_*=2\sqrt{\epsilon/K}<\pi/2$ 时，取 $q>6\pi/\alpha_*$ 且 $q'>q$ 即可把实际短角置于 $(\alpha_*/2,3\alpha_*/2)$，从而钟差上界至多为最优界的 $5/4$ 倍。这个深度保证用的是实际的渐近分母。

一个有限窗口可以给出确切门数。设验收条件是短角 $\alpha$ 的半角正切属于 $[17/2000,23/2000]$。零步未达标；允许正逆两门时，首个达标的字长恰为 **454**。用下式仅作整数复查，三元组从 $(A,B,N)=(1,0,1)$ 出发，每步换成 $(-3A-4B,4A-3B,5N)$；第 $m$ 步有 $\zeta^m=(A+iB)/N$。令 $t_m=|B|/(N+A)$。遍历 $1\le m\le453$，下侧有两项，上侧有 451 项；下侧最大值与上侧最小值分别出现在 $m=332,105$，乘 $10^9$ 后向下取整为 $7033953,11687717$。第 454 项按同一标度得 $9306964$，落在窗口之内。反向门仅改变指数的符号，任何长度 $d$ 的字都化为 $|m|\le d$ 的一个幂，故这次首达也给出单轴双向门的最短字长。使用其他轴或另开素数门会改变可用字集。

<a id="mirror-arc-prime-orbit-origin-residue"></a>

**每个起点都能逼近同一个观测方向时，精确终点还能辨认原来的轴吗？** `MODEL` 在[按分母退层的旋子图](https://github.com/the-omega-institute/trureturing-books/blob/eb45240b36008bf2fd29384f465a567a20a1b4ae/books/omega-unification/zh/appendix-g-native-population-clock-calibration.md?plain=1#L819)中选一个带符号起点，例如 $+e_1$。这次读完整的有理空间坐标，制备途中只走六种范数五转动。若改变起点，重新记录该选择。

`ARGUED` 六种转动矩阵在 $\mathbb Z[1/5]$ 中都模四同余于恒等矩阵：$5\equiv-3\equiv1,\ 4\equiv0\pmod4$。每个可达点模四因此等于自己的带符号起点。反过来，对最小分母是五的幂的任一点退层至分母一；所得带符号轴由原始点的模四余类唯一指定。这给出六个互不重合的有理轨道。每个轨道在实球面都稠密。一步转角 $\theta$ 满足 $2\cos\theta=-6/5$，故 $e^{i\theta}$ 不是单位根；绕同一轴的整数次转动在整圈稠密。绕两个垂直轴的整圈转动通过欧拉角生成全部旋转。故任何有非空内部的球面观测窗都能收到六个起点的制备，读出精确分母与坐标则可恢复起点。

在有限门数下可以量出逼近的停顿。从 $+e_1$ 逼近正交极点 $e_2$，在最多 $d$ 步时将任一候选写为 $n=(A,B,C)/5^d$，则 $B\equiv0\bmod4$，且 $\|n-e_2\|^2=2(5^d-B)/5^d$。深度一有 $(-3,4,0)/5$，深度二有 $(-7,24,0)/25$，都达到第二坐标分子的上界 $B=5^d-1$。到深度三，若 $B=124$，就须 $A^2+C^2=125^2-124^2=249=3\cdot83$。平方和被三整除必须两数都被三整除，而九不整除 $249$。下一候选至多为 $120$，原先的二步点正好达到。尽管深度增加，最近弦距仍是 $\sqrt{2/25}$。深度四取 $(-15,624,32)/625$，因 $15^2+32^2=1249=625^2-624^2$ 且模四余类为 $(1,0,0)$，退层保证可从 $+e_1$ 到达。此时最近弦距降为 $\sqrt{2/625}$。稠密逼近与有限步骤的精度，因而在同一对正交极点上给出两种可逐次检验的读数。

<a id="mirror-arc-prime-gate-orthogonal-gap-density"></a>

**在任意门深，能否预先判定[正交极点的误差](#mirror-arc-prime-orbit-origin-residue)会不会达到最小的格距？** `ARGUED` 取 $N=5^d$，从 $+e_1$ 向 $e_2$ 作至多 $d$ 次范数五转动。最佳弦距平方等于 $2k/N$，其中 $k$ 是满足下列条件的最小正整数：

$$
k\le N,\qquad k\equiv1\pmod4,\qquad k(2N-k)\text{ 可写成两个整数的平方和}.
$$

事实上第二坐标的分子 $B=N-k$ 必须被四整除，剩余两个分子的平方和等于 $N^2-B^2$。反之，候选余数的乘积模八等于一，因为 $N$ 为奇数且 $4\mid B$。两个平方中必有一个来自奇数，另一个来自四的倍数。把奇数放在第一坐标并选成模四为一，所得三元组就有 $+e_1$ 的余类，可用退层法到达。$k=N$ 总可行，故无须检查 $k>N$。

尤其，能取理想值 $2/N$ 的充要条件是 $2\cdot5^d-1$ 中每个模四余三的素因子都以偶数指数出现。这里使用整数的两平方和判据。模四余三的素数若整除平方和必同时整除两数，反复约去即给出必要性；充分性来自高斯整数中模四余一的素数分裂与范数乘法。

只看素数三与七，就已经有自然密度恰为 $25/48$ 的深度被其中至少一个素数排除。对 $p=3,7$，数 $5$ 在模 $p$ 的乘法群中阶为 $p-1$，并且 $5^{p-1}$ 模 $p^2$ 分别为 $7,43$。逐次作 $p$ 次幂的二项展开使 $5$ 在模 $p^j$ 的阶为 $(p-1)p^{j-1}$。因而 $2\cdot5^d=1\bmod p^j$ 在每个这样的周期中恰有一个解。$p$ 的指数恰为 $j\ge1$ 的深度密度于是为 $p^{-j}$；对奇数 $j$ 求和得 $p/(p^2-1)$。截到 $j<J$ 时漏掉的深度总密度至多为 $1/((p-1)p^{J-1})$，所以此求和也给出了自然密度。模三的解为奇深度，模七的解为 $d=2\bmod6$，两类互不相交。相加得 $3/8+7/48=25/48$。其余模四余三的素数还可能另行阻止取等。
