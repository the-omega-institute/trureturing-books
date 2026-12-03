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

<a id="mirror-arc-klein-spin-periodic-unfolding-control"></a>

**克莱因缝合与 $720^\circ$ 自旋复原，能否单独迫使平面展开失去平移周期？** `MODEL` 在整点方格上取 $a(x,y)=(x+1,y)$、$b(x,y)=(-x,y+1)$。沿 $a,b$ 识别得到紧致平坦克莱因瓶，因为 $bab^{-1}=a^{-1}$，且 $b^2$ 是竖直平移二。给第 $r$ 行的格子加两种独立标记。第一种是 [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) 的咽喉作用 $J^r(1,2,3,4)$，第二种是一个内部自旋参照 $i^r$，表示同轴半周旋转的连续提升。水平一步保持两种标签，跨行滑移使它们各前进一步。

`ARGUED` 两步后横向咽喉坐标换号，自旋标签也取得负号；四步后两种标签都复原。平面覆盖上带完整标签的图形仍有彼此独立的平移周期 $(1,0),(0,4)$。在每格内附上同一套局部八分球标记，并按各行的翻转传送，四行周期仍成立。这里的自旋是附在格子上的内部参照，其变换已明确指定。

[§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/zh/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) 的 Spectre 与 Chair44 因而给出了另一项可单独检验的要求：在各自的维数中，边界或接触规则究竟排除了哪些全局平移。上面的周期例子没有使用这两套拼片规则。它给出一张可以与非周期展开比较的对照图形，即使观察者已经保留了取向反转和自旋回程也可使用。
