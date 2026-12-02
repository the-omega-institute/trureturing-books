# 两段门路径上的共用与切换

<a id="jump-clock-switch-two-legs"></a>

保留同一谱探针，改变两段钟率的选取规则。首个素数处的响应于是也可能取决于两段钟率的耦合方式。

<a id="clock-first-prime-spliced-tail"></a>

**把一拍分成两半，中途重新抽取路径，会怎样改变素数谱？** `MODEL` 两半的主钟时长各为 $t/2$。在整条路径上保持同一个零点频率 $\Gamma$，独立于钟率。若两半共用速率 $X$，总相位为 $\Gamma tX$。若在中途独立重抽，两半的速率为同分布的 $X_1,X_2$，总相位为 $\Gamma tS$，其中 $S=(X_1+X_2)/2$。例如可把两段设为从同一接点出发再返回的恒速闭路，当 $X_i>0$ 时，类时闭路的速度大小取 $c\sqrt{1-X_i^2}$，每段的长度随抽得的速率调节。$X_i=0$ 表示速度趋于 $c$ 时零钟率的理想极限。相同的主钟时长和重逢事件允许这两种协议，二者的平均走钟时间相同。以下 $Y$ 采用宽度一、未归一化的配对零点全谱单位。令 $F(y)=\Pr(1-X\le y)\sim C y^\alpha$，其中 $C>0,\alpha>0$。

`ARGUED` 全程平均速率距一小于等于 $y$，要求两个钟率的亏损之和至多为 $2y$。记 $D=1-X$，对 $s>0$ 和 $0\le v\le1$，在 $D\le s$ 条件下，$D/s$ 的分布函数 $F(sv)/F(s)$ 趋于 $v^\alpha$。由于分布函数单调且极限连续，这一收敛在单位区间上一致。对第一半的亏损积分第二半通过阈值的概率，再取 $s=2y$，得
$$
\Pr(1-S\le y)\sim C^2(2y)^{2\alpha}\int_0^1(1-v)^\alpha\,d(v^\alpha).
$$
积分为 $\Gamma(\alpha+1)^2/\Gamma(2\alpha+1)$，此处 $\Gamma(\cdot)$ 表示伽马函数。由[最快钟占比与首个素数项的关系](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-first-prime-tail)，两种制备的素数项起始幂分别为 $\alpha+1$ 和 $2\alpha+1$。若 $0<\alpha<1$，两项都可在光滑余项 $O(u^3)$ 之前，用四个主钟延迟的实测均值读出。

取[圆弧参数均匀的制备](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-arc-mixture-moments)，$F(y)=\sqrt{y/(2-y)}$。独立重抽后有 $\Pr(1-S\le y)\sim\pi y/4$。在 $L=\log2$ 之后令 $u=t-L\downarrow0$，以 $J=L/\sqrt2$ 为单位，四点差 $K(u)/J$ 的首项在共用路径时为 $2u^{3/2}/(3\sqrt{2L})$，在中途重抽时为 $\pi u^2/(8L)$。这个比较把路径拼接所用的抽样规则落实为可测的幂次。

<a id="jump-native-two-gate-clock-coupling"></a>

**大壮门走两步与其等价门走一步，可以测出中途是否换了钟吗？** `MODEL` 在 §38.18 中，取 $G=H_{+++,+--}$（编码 $210$）和 $D=H_{---,-++}$（编码 $143$）。由 $u_\alpha^2=-u_{-\alpha}$，左右两个负号抵消，所以 $G^2=D$ 对每个输入旋子成立。把主钟时长 $t$ 分给单门，双门各用 $t/2$，另设只累积相位的被动钟，并在两步共用一个独立抽取的零点频率。单门速率为 $X$，双门为 $X_1,X_2$，三者边缘分布相同。令 $S=(X_1+X_2)/2$，$L=\log2$，$J=L/\sqrt2$。[原生门的路径比较](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-native-gates)

`ARGUED` 对 $L<t<\log3$，从均值中扣除光滑背景后，素数 $2$ 的贡献为 $J\mathbb E f(X)$ 或 $J\mathbb E f(S)$，其中 $f(x)=\sinh((tx-L)_+)$。凸性给出 $\mathbb E f(S)\le\mathbb E f(X)$。对固定 $t$，等号当且仅当几乎每次都满足 $X_1=X_2$ 或 $\max(X_1,X_2)\le L/t$。只要一个速率越过阈值且两者不同，两点间就含一段严格凸区间。这给出了钟的相关性在这个延迟上可见的条件。

`CERT` 让两个边缘都以相等概率取 $3/5,4/5$，记错配率为 $r=\Pr(X_1\ne X_2)$。在 $t_*=5L/4$，单门均值的斜率向上跳 $2J/5$。只有两半都取 $4/5$ 才能在同一处触及素数，其概率为 $(1-r)/2$。因此两步均值的跃高是 $2J(1-r)/5$。共用一个钟、独立重抽、每次交换快慢钟分别给出 $2J/5,J/5,0$。在 $t_*-\delta,t_*,t_*+\delta$ 测三个全谱均值，取 $\delta=0.005$。最近的其他跃点距中心超过 $0.12$，代入全谱函数 $Y$ 的所有累计延迟落在 $[0.5,1]$。用[三点窗的光滑曲率界](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-prime-parity)，若每个均值的绝对误差至多 $10^{-5}$，跃高估计的误差至多 $4\delta+4\cdot10^{-5}/\delta=0.028$，三种制备的误差区间互不相交。

<a id="jump-native-clock-jitter-flat-window"></a>

**主钟的延迟零位有偏差时，还能分辨两腿怎样换钟吗？** `MODEL` 在[大壮双门的三种钟率配对](#jump-native-two-gate-clock-coupling)中，斜率跃点应在 $t_*=5\log2/4$，以 $A$ 记跃高。实际中心为 $t_c=t_*+\eta$，同一组内四个设定共用未知偏差 $|\eta|\le\delta$。令 $G$ 为未归一化全谱均值，形成
$$
B=\frac{G(t_c+2\delta)+G(t_c-2\delta)-G(t_c+\delta)-G(t_c-\delta)}{\delta}.
$$

`ARGUED` 对曲率中距离中心为 $v$ 的贡献，该组合的权为 $[(2\delta-|v|)_+-(\delta-|v|)_+]/\delta$。在 $|v|\le\delta$ 上权重恒为一，随后线性下降至零，整窗面积为 $3\delta$。所以孤立跃点在整个允许偏差范围内都贡献恰好 $A$。若各设定用同一偏差分布抽样，偏差与钟群独立且支在该区间，每个偏差下的估计仍可按该分布取平均。对无约束的四个独立设定误差，应重新计算误差界。

取 $\delta=0.003$，允许的偏差与半宽一样大。这个扩大了的窗口只包含原跃点，代入 $Y$ 的累计延迟都在 $[0.5,1]$，光滑曲率绝对值至多四。四个原始均值各有误差至多 $\epsilon=10^{-6}$ 时，$|B-A|\le12\delta+4\epsilon/\delta<0.038$。共用、独立重抽、必定换钟的相邻跃高差为 $(\log2)/(5\sqrt2)>0.098$，故即使零位偏差未知，三个误差区间仍互不相交。

<a id="jump-clock-two-leg-quantile-band"></a>

**只知道两腿各自的钟率分布，素数 $2$ 的响应能在多大范围内变化？** `MODEL` 沿用[单门与两步门的钟率实验](#jump-native-two-gate-clock-coupling)，两腿等时，共用一个独立零点。记共同边缘分布的分位数为 $q(v)$，$0<v<1$。取 $L=\log2<t<\log3$，令 $f(x)=\sinh((tx-L)_+)$。扣除光滑背景后，双门素数项除以 $J=L/\sqrt2$ 为 $\mathbb E f((X_1+X_2)/2)$。其锐下界与锐上界分别为
$$
\int_0^1 f\!\left(\frac{q(v)+q(1-v)}2\right)dv,\qquad
\int_0^1 f(q(v))\,dv .
$$

`ARGUED` 对 $a\le b,\ c\le d$，凸函数的增量随起点单调，故 $f((a+c)/2)+f((b+d)/2)\ge f((a+d)/2)+f((b+c)/2)$。在等权的有限分位数格上，同行列边缘的配对矩阵是置换配对的凸组合。逐次交换，同序配对给出最大值，反序配对给出最小值。用阶梯函数逼近分位数并取极限；$f$ 在此区间上为利普希茨函数，故结论也包括有原子的边缘分布。两端各由一个固定配对方式在所有延迟同时达到。固定延迟时，按概率混合这两种配对便给出中间的所有数值。

按单位半球面积选路且采用饱和的三事件钟率时，$X$ 在 $[0,1]$ 均匀。反序配对使有效速率恒为 $1/2$，在整个首个素数窗口内响应为零。同序配对的响应为 $[\cosh(t-L)-1]/t$。若两腿独立，有效速率在 $s\ge1/2$ 处的密度为 $4(1-s)$。从 $s=L/t$ 积至一，响应为 $4[\sinh(t-L)-(t-L)]/t^2$。此处三个数都采用同一素数项单位 $J$。[三种圆弧制备](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-arc-mixture-moments)

<a id="jump-clock-three-leg-prime-incompatible"></a>

**三段钟率边缘相同，两个延迟还能共用同一个最优配对吗？** `MODEL` 取三段时长之比为 $2:3:4$，全程沿用同一个与钟率独立的零点纵标。每段的归一化钟率为 $X_i=3/4+x_i/1024$，其中各 $x_i$ 在 $-6,-1,1,6$ 上等概率，允许任意联合分布。记 $W=2x_1+3x_2+4x_3$，有效速率为 $S=3/4+W/9216$。由[冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，非平凡零点写成 $1/2+i\gamma$，所以中心化的谱相位沿各段累积为 $\gamma t S$。令 $L=\log 2$、$J=L/\sqrt2$。对 $h=-8,2$，取 $q_h=3/4+h/9216$、$t_h=L/q_h$、$\lambda_h=t_h/9216$。两阈值均在 $(2/3,1)$ 内，故 $L<t_h<\log 3$，其中 $(3/2)\log 2<\log 3$ 来自 $8<9$。扣除已校准的背景后，将素数 $2$ 的响应除以 $J\lambda_h$，读数为 $R_h=\mathbb E[\sinh(\lambda_h(W-h)_+)/\lambda_h]$。[首素数项的显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-first-prime-tail)

`ARGUED` 先取折线读数 $C_h=\mathbb E(W-h)_+$。每种配对均有 $\mathbb EW=0$，故
$$
C_{-8}+C_2=8+\mathbb E\!\left[(-8-W)_++(W-2)_+\right].
$$
括号内是 $W$ 到区间 $[-8,2]$ 的距离。按 $-6,-1,1,6$ 的次序定义三张一元表 $a_1=(7,5,4,0)$、$a_2=(9,4,3,0)$、$a_3=(12,9,7,0)$。对每个 $(x_1,x_2,x_3)$，该距离至少为 $16-a_1(x_1)-a_2(x_2)-a_3(x_3)$。逐项复算可固定前两个坐标，把距离加上三项表值再减去 $16$，在四个 $x_3$ 上取最小值。依次得到四行 $(0,2,1,0)$、$(0,0,1,1)$、$(3,0,0,0)$、$(0,0,0,0)$。三个边缘分别平均后，距离至少为 $16-(16+16+28)/4=1$，从而 $C_{-8}+C_2\ge9$。

在配对 $P$ 中，等概率取 $(-6,-6,6),(-1,1,1),(1,6,-6),(6,-1,-1)$，给出 $W=-6,5,-4,5$，因而 $C_{-8}(P)=8$。在配对 $Q$ 中，等概率取 $(-6,6,-1),(-1,-6,6),(1,-1,1),(6,1,-6)$，给出 $W=2,4,3,-9$，因而 $C_2(Q)=3/4$。两组配对的每一列都恰好包含四个状态。由于 $0\le (W-h)_+\le62$ 与 $0<\lambda_h<2/9216$，双曲正弦的自变量小于一。在 $0\le u\le1$ 时由 Taylor 余项及 $\cosh(1)<2$ 得 $0\le\sinh u-u\le u^3/3$。于是对每种配对都有
$$
0\le R_h-C_h\le\frac{4\cdot62^3}{3\cdot9216^2}<\frac1{100}.
$$
任一联合制备的两项读数之和至少为 $9$，而 $R_{-8}(P)+R_2(Q)<8+3/4+2/100<9$。因此任何联合制备在至少一个延迟上可被另一配对严格降低。这个障碍依赖于相同的三个钟率边缘、固定的非等时权重及已经扣除背景的两个读数。一般边缘约束下没有凸序最小耦合的先例使用了三种不同分布。[Bernard、Jiang 与 Wang，例 3.1](https://www.math.uwaterloo.ca/~wang/papers/2014Bernard-Jiang-Wang-IME.pdf)

<a id="jump-native-clock-crossing-bound"></a>

**单门和两步门的素数贡献几乎相等时，有多少路径还能在中途把快钟换成慢钟？** `MODEL` 沿用[大壮门的被动计时](#jump-native-two-gate-clock-coupling)，两腿的钟率均在 $[0,1]$，未知联合分布可任意。与整对钟率独立的零点在两腿共用，全谱宽度为一且未经归一化。两条边缘须等于单门钟群的分布。在 $L<t<\log3$ 读素数 $2$ 的校准贡献，$L=\log2$。令 $d$ 为单门减双门的素数项除以 $J=L/\sqrt2$，$q=L/t$。对每个钟率对 $(x,y)$，相应的差为
$$
\frac{f(x)+f(y)}2-f\big((x+y)/2\big),\qquad f(x)=\sinh((tx-L)_+).
$$

`ARGUED` 给定余量 $g>0$。若较慢钟至多为 $q-g$、较快钟至少为 $q+g$，则该对的差至少为 $tg/2$。把 $f$ 写为 $t(x-q)_+$ 与凸余项之和可见这一点。对于 $x\le q\le y$，折线项在中点的凸性差恰为 $t\min(q-x,y-q)/2$。所以隔着这个余量跨阈的概率至多为 $2d/(tg)$。已经都在快区的钟也有限制：当 $\min(x,y)\ge q+g$ 时，整个区间上的 $f''$ 至少为 $t^2\sinh(tg)$。从 $f$ 中减去二次函数 $t^2\sinh(tg)x^2/2$ 再用中点凸性，得
$$
\mathbb E\!\left[(X_1-X_2)^2\mathbf1_{\{\min(X_1,X_2)\ge q+g\}}\right]\le
\frac{8d}{t^2\sinh(tg)} .
$$
例如取 $t=4L/3$ 和 $g=1/20$。若已将 $d$ 的上界测为 $0.001$，则一腿至多 $0.70$、另一腿至少 $0.80$ 的概率小于 $0.044$。若在同一个误差保证下两个校准素数项的绝对误差均至多为 $\epsilon$，可用读得的归一化差加 $2\epsilon/J$ 作为 $d$ 的上界。

<a id="jump-native-clock-cubic-equality"></a>

**能否在第一个素数跃点以前检验每一拍的两腿是否同速？** `MODEL` 在[单门与双门的计时实验](#jump-native-two-gate-clock-coupling)中，两腿速率 $X_1,X_2\in[0,1]$ 均与单门速率 $X$ 同分布，允许任意配对。令 $S=(X_1+X_2)/2$。采用未归一化宽度一全谱 $Y$，两腿共用同一独立零点，比较单门减双门的曲线 $\mathbb E[Y(tX)-Y(tS)]$。由[素数前的对数展开](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)，$t\log t$ 项系数为零，因为 $\mathbb EX=\mathbb ES$。记 $t^3\log t$ 的系数为 $C$，则
$$
32C=\mathbb E\big[(X_1+X_2)(X_1-X_2)^2\big].
$$
这是因为 $12C=\mathbb EX^3-\mathbb ES^3$，而两数立方的均值减去均值的立方恰为 $3(x+y)(x-y)^2/8$。

`ARGUED` 因此 $C\ge0$，且 $C=0$ 当且仅当两腿几乎处处同速。$X_1+X_2\ge|X_1-X_2|$ 还给出 $\mathbb E|X_1-X_2|\le(32C)^{1/3}$。等概率取 $(d,0)$ 或 $(0,d)$ 即取等，任意 $0<d\le1$ 均可。若两腿速率都至少为 $\eta>0$，则均方根钟率差至多为 $\sqrt{16C/\eta}$。例如用 $3/5,4/5$ 的等权边缘，错配率为 $r$ 时 $C=7r/4000$。这些界使用已取得的对数系数；由有限延迟数据提取它还需[六点差分的读数误差界](ch03-s04-s09-s01-prime-jump-calibration.md#jump-six-delay-third-clock-moment)。

<a id="jump-native-single-delay-clock-sharing"></a>

**在同一延迟各读一次总体均值，怎样检验两段是否共用钟率？** `MODEL` 大壮门 $G$ 的两次作用与单门 $D$ 在每个旋子上有同一端点。给单门总时长 $t$，给两段各 $t/2$。在一次记录中沿途使用同一个与钟率独立的带符号零点纵标，钟只积累标量相位。设直接路径的钟率 $X$ 与两段的钟率 $X_1,X_2\in[0,1]$ 各自同分布，允许两段任意相关。记 $S=(X_1+X_2)/2$，比较两个总体的未归一化均值 $\Delta(t)=\mathbb E Y(tX)-\mathbb E Y(tS)$，其中 $Y(s)=2\sum_{\gamma>0}\cos(\gamma s)/(1+\gamma^2)$，纵标计重。[大壮门的端点及钟的接续方式](#jump-native-two-gate-clock-coupling)

`ARGUED` 取 $0<t\le 1/10$。在 $0<s\le t$ 上，首个素数信号之前的显式公式与 $|Y(s)|<0.047$ 给出
$$
Y''(s)\ge m(t)=\frac{1}{2\sinh t}-2\cosh(t/2)-0.047>0 .
$$
从 $Y(s)$ 减去 $m(t)s^2/2$ 所得函数在 $(0,t]$ 上凸，依连续性也在 $[0,t]$ 上凸。因此，把两端 $tX_1,tX_2$ 与其中点比较，再取期望，得到
$$
\Delta(t)\ge \frac{m(t)t^2}{8}\,\mathbb E (X_1-X_2)^2 .
$$
固定这一延迟，两个精确均值相等当且仅当两段钟率几乎处处相同。在 $t=1/10$，平方差前的系数大于 $0.0036777$。若两组均值的测量各有至多 $10^{-6}$ 的绝对误差且读到同一值，两段钟率差的均方根小于 $0.02332$。这是对校准过的两个总体均值的误差要求。把标量相位解释为实验室的固有时，还需给定仪器与世界线的对应关系。[素数前的显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

<a id="jump-clock-local-entropy-of-legs"></a>

**两段钟率相差多少，会在接近零延迟的读数中留下什么？** `MODEL` 使用等时两段的被动钟，单门钟率 $X$ 与两段钟率 $X_1,X_2\in[0,1]$ 各自同分布，按宽度一的中心谱权重抽取与整对钟率独立的带符号纵标，一次记录沿用该纵标。令 $S=(X_1+X_2)/2$，以未归一化全谱读数比较 $\Delta(t)=\mathbb E[Y(tX)-Y(tS)]$。记 $h(x)=x\log x$，补定义 $h(0)=0$。因为 $\mathbb E X=\mathbb E S$，两边相同的 $t\log t$ 项及解析部分的一次项消去。剩余右斜率为
$$
\Gamma=\lim_{t\downarrow0}\frac{\Delta(t)}t
=\frac12\mathbb E\!\left[\frac{h(X_1)+h(X_2)}2-h(S)\right].
$$
在 $0<t\le1/2$，$Y(s)-h(s)/2$ 的二阶导数绝对值至多为 $3$。两端与中点之差的二阶余项估计给出 $|\Delta(t)/t-\Gamma|\le 3t\,\mathbb E(X_1-X_2)^2/8$，允许任一段钟停走。[短延迟对数展开](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) · [二阶导数界](ch03-s04-s09-s01-prime-jump-calibration.md#jump-mean-clock-three-samples)

`ARGUED` 令 $\mu=\mathbb E S>0$，$d=\mathbb E|X_1-X_2|$，$f(u)=[(1+u)\log(1+u)+(1-u)\log(1-u)]/2$，端点取连续值。对 $S>0$ 记 $u=|X_1-X_2|/(2S)$，其余处取 $u=0$。逐对代入得到 $2\Gamma=\mathbb E[Sf(u)]$。以 $S/\mu$ 给每对钟率加权后，$u$ 的均值为 $d/(2\mu)$。由凸性及 $f''(u)=1/(1-u^2)\ge1$ 得
$$
\Gamma\ge\frac{\mu}{2}f\!\left(\frac d{2\mu}\right)\ge\frac{d^2}{16\mu}.
$$
所有可行的 $d$ 都满足 $d\le2\min(\mu,1-\mu)$。以相同概率交换两定值 $\mu\pm d/2$，即在只给定 $\mu,d$ 的整个可行范围取到第一道下界。若 $\mu=0$，两钟率均为零。

这个斜率还有一种可以直接从有序钟率对抽样的解释。使用上述加权分布，再以概率 $X_1/(2S)$ 标记第一段，否则标记第二段。两标签的边际概率都为 $1/2$。给定有序对时，标签分布相对均匀分布的相对熵为 $f(u)$。因此有序对与标签间的互信息（自然对数）为 $2\Gamma/\mu$。这里的标签由另一道随机抽样生成。实验上读到这一互信息，需要实际执行该抽样并记录标签。

<a id="jump-clock-finite-catalogue-curvature"></a>

**有限零点目录会把同一次钟率比较的符号读反吗？** `MODEL` 在等时两段实验中，$X_1,X_2\in[0,1]$ 各与直接路径钟率 $X$ 同分布，$S=(X_1+X_2)/2$。同一独立零点纵标贯穿一次记录。设非空目录列全 $0<\gamma\le H$ 的纵标并计重，直接截断全谱和，记 $Y_H(s)=\sum_{0<\gamma\le H}2\cos(\gamma s)/(1+\gamma^2)$。比较 $\Delta_H(t)=\mathbb E[Y_H(tX)-Y_H(tS)]$。在 $0<t<\pi/(2H)$，和中每个余弦在 $[0,t]$ 上严格凹。只要两段钟率有正概率不同，就有 $\Delta_H(t)<0$。[两段钟率的接续实验](#jump-native-two-gate-clock-coupling)

`ARGUED` 取两钟率 $(0,1)$ 与 $(1,0)$ 各半，故 $S=1/2$。固定 $H$，逐项展开得到 $\Delta_H(t)=-M_{2,H}t^2/8+O_H(t^4)$，其中 $M_{2,H}=\sum_{0<\gamma\le H}2\gamma^2/(1+\gamma^2)>0$。对全谱应用 $Y(s)=A(s)+\tfrac12\sinh(s)\log s$ 的局部展开，取 $[Y(0)+Y(t)]/2-Y(t/2)$，得到 $\lim_{t\downarrow0}\Delta(t)/t=(\log2)/4$。因此，对 $\Delta_H(t)/t$ 先缩短延迟再增大目录，极限为零；交换顺序，极限为 $(\log2)/4$。[全谱在零延迟附近的展开](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

还有一个可核算的有限设置。令 $s_H=H+1/2$，$U(H)=1/s_H+1/(s_H-1)+\tfrac12\log(s_H/(2\pi))$。每条未归一化均值的尾误差至多 $2U(H)/H$，故差值的尾误差至多 $4U(H)/H$。取 $H=10^4$、$t=1/10$，得到尾误差小于 $0.001475$。对上述交替钟，显式公式给 $Y''>2.942$ 于 $(0,1/10]$，故 $\Delta(t)>2.942t^2/8>0.003677$，此时有限目录已保证 $\Delta_H(t)>0.00220$。若仪器只在所保留的纵标中采样，需先把条件余弦均值乘回所保留的总权重。[纵标尾界](ch03-s04-s09-s01-prime-jump-calibration.md#jump-observer-clock-spectral-sampling)

<a id="jump-clock-integrated-memory-partitions"></a>

**即使每次到达都准时，有限记忆窗会漏掉多大的途中钟差？** `MODEL` 令 $v(u)\in[0,1]$ 为一条随机路径上的钟率，$u\in[0,1]$ 为归一化主时，假定钟率关于路径与时刻联合可测。记 $Q(a)=\int_0^a v(u)\,du$、$S=Q(1)$。设参考实验从同批路径抽取一条，再在独立均匀时刻 $U$ 读取所在记忆窗的平均钟率，并按此常数运行全程。从整个区间起，每级都等分上级的每个窗。在第 $n$ 级网格中，记这一窗平均值为 $V_n$，瞬时读数为 $V=v(U)$。在途实验则以实际的积分钟率 $S$ 驱动全程相位。两种实验都按宽度一的中心谱律抽取与路径独立的纵标，并在一条记录中沿用它。[等时两段的钟读数](#jump-native-two-gate-clock-coupling)

`ARGUED` 固定 $t=1/10$，令 $D_n=\mathbb E[Y(tV_n)-Y(tS)]$，$D_\infty=\mathbb E[Y(tV)-Y(tS)]$。由显式公式，未归一化读数在 $(0,t]$ 满足 $Y''\ge m=2.942$。每个父窗的平均钟率是两个子窗均值的中点，故 $0=D_0\le D_1\le\cdots$。对几乎每条路径，二分平均几乎处处收敛到瞬时值。因为 $Y$ 有界连续，$D_n\uparrow D_\infty$。在每个窗内对凸函数 $Y(s)-ms^2/2$ 应用詹森不等式，可得
$$
D_\infty-D_n\ge\frac{mt^2}{2}\,\mathbb E(V-V_n)^2.
$$
于是 $D_\infty=0$ 当且仅当几乎每条路径上的钟率在几乎所有时刻都为该路径自己的常数。在任一固定网格上，每窗前半段用钟率 $0$、后半段用 $1$，便有 $D_n=0$，细分一级却能读出不同。

途中累计钟还满足
$$
|Q(a)-aS|^2\le a(1-a)\int_0^1(v(u)-S)^2\,du,\qquad
\mathbb E\sup_{0\le a\le1}|Q(a)-aS|^2\le\frac{D_\infty}{2mt^2}.
$$
第一式对函数 $\mathbf1_{[0,a]}-a$ 和 $v-S$ 用柯西不等式即得；两段各半、钟率依次为 $0,1$ 时在 $a=1/2$ 取等。第二式用 $a(1-a)\le1/4$ 和 $n=0$ 的窗内方差界。设窗宽 $b=2^{-n}$，$Q_n$ 为窗端点间的线性插值。在窗内相对位置 $z$ 处，$Q-Q_n$ 等于 $bz(1-z)$ 乘以两侧的平均钟率之差，故 $|Q-Q_n|\le b/4$。将上式应用于窗平均钟率后，用三角不等式得到 $(\mathbb E\sup_a|Q(a)-aS|^2)^{1/2}\le\sqrt{D_n/(2mt^2)}+b/4$。上述每窗钟率从零切到一的例子在 $D_n=0$ 时恰达到这项 $b/4$。[素数前显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

<a id="jump-clock-two-rate-single-zero-switch"></a>

**只允许两种钟率时，能从一次相干探测中读出中途有没有换钟吗？** `MODEL` 在等时两段的被动钟实验中，钟率取已知两值 $x<y$，令 $d=y-x$，$S=(X_1+X_2)/2$。选一对已标定的零点纵标 $\pm g$，一次记录由同一纵标驱动两段和速率为 $x$ 的参考臂。平衡合束器读相对相位，对其中一端口有 $p=(1-\cos[gt(S-x)])/2$。这一步要求两臂相干、干涉可见度为一且端口零相位已经校准。两种纵标符号给相同的概率。[两段钟与零点制备](#jump-native-two-gate-clock-coupling)

`ARGUED` 令 $gt=2\pi/d$。两段相同时，$S=x$ 或 $y$，该端口必定无计数。两段不同时，$S=(x+y)/2$，该端口必定有计数。因此这个二值结果逐次记录是否换钟，适用于任意两钟率的联合分布。单门即使每次重新选择 $x$ 或 $y$，在该端口也始终无计数。对于 $\nu=1/3,1/2$ 的有理弧钟率 $4/5,3/5$，所需 $gt=10\pi$。

设实际增益和延迟的乘积误差为 $|\delta|\le\eta$，参考臂跟随实际乘积运行。相位误差至多 $d\eta$。若 $d\eta\le\pi$，每条记录误判的概率至多 $\sin^2(d\eta/2)$。在上述有理例中取 $\eta=0.1$，误判概率小于 $10^{-4}$。作 $300$ 次独立同制备试验，若该端口一次也未计数，则由零计数概率 $(1-p)^{300}$ 得到换钟比例的单侧 $95\%$ 置信上限 $1-0.05^{1/300}+10^{-4}<0.01004$。此处实验主动选取同一零点对，因而每条记录都使用上述增益。

<a id="jump-clock-parity-without-reference"></a>

**纵标符号没有记录，参考臂也不能跟随它时，哪些双钟率仍可逐次判别换层？** `MODEL` 两段各用一半主时，钟率只能取已知的 $0\le x<y\le1$。一次记录保持同一个纵标，正负两个符号等概率。置 $d=y-x$、$\theta=gt>0$，$g$ 为已选纵标的绝对值。在无标记的平衡合束器上，钟率 $z$ 的余弦读数为 $\cos(\theta z)$。额外施加共同的仪器相位 $\beta$ 并对纵标符号求均值，只会把读数乘以 $\cos\beta$。要求两种同层记录（$z=x,y$）必到同一端口，跨层记录（$z=(x+y)/2$）必到另一端口。[等时两段实验](#jump-native-two-gate-clock-coupling)

`ARGUED` 取仪器相位为零。条件要求 $\theta x=\pi a,\ \theta y=\pi b$，其中 $a,b$ 是同奇偶的整数。中点的端口相反当且仅当 $b-a=2k$ 且 $k$ 为正奇数。因此可行设置恰为
$$
\theta=\frac{2\pi k}{d},\qquad k\ {\rm odd},\qquad 2k\,\frac{x}{d}\in\mathbb Z .
$$
若 $x/d=p/q$ 为最简分数，就需 $q\mid 2k$。存在奇数解当且仅当 $4\nmid q$，此时最小的 $k$ 为 $q/\gcd(q,2)$。无理比值不能在有限设置上达到这种确定性读出。对于 $x=3/5,y=4/5$，$x/d=3$，取 $\theta=10\pi$ 就足够。对 $x=1/10,y=1/2$，$x/d=1/4$。任何奇数 $k$ 的候选设置都使三个余弦均为零，两个端口各占一半。若让参考臂实际积累同一带符号纵标驱动的相位 $\pm\theta x$，则读到 $\cos[\theta(z-x)]$，所有两速组都能在 $k=1$ 判别。这一可行性条件取决于观察者保留和补偿了哪一个相位参考。

<a id="jump-clock-reference-marginal-error"></a>

**参考钟的制备稍有偏差，会影响“两段同速”的判断多少？** `MODEL` 两段各占一半主时，钟率在 $[0,1]$ 内。令 $R$ 等概率取两段之一的钟率，$S=(X_1+X_2)/2$。直接路径另按分布 $P$ 抽取 $X$，实测其与 $R$ 的分布 $Q$ 之间的一阶 Wasserstein 距离至多为 $\epsilon\le1$。即能把两个分布配对，使平均绝对钟率差至多为 $\epsilon$。沿途保留同一独立的带符号纵标。取 $t=1/10$，实际比较 $D=\mathbb E[Y(tX)-Y(tS)]$，理想的随机段参考给 $J=\mathbb E[Y(tR)-Y(tS)]$。[短延迟零点谱的曲率及单调性](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)

`ARGUED` 记 $\omega_t(u)=Y(0)-Y(tu)$。在 $[0,t]$ 上 $Y$ 递减且凸。长度为 $tu$ 的降幅以从零开始时最大，故 $|Y(tx)-Y(ty)|\le\omega_t(|x-y|)$。$\omega_t$ 递增且凹，取上述配对再用詹森不等式即得 $|D-J|\le\omega_t(\epsilon)$。取 $P=\delta_0,\ Q=\delta_\epsilon$ 可达此误差。如果还测得两路均值 $\widehat D$ 的差值误差至多为 $e$，曲率界 $Y''\ge m=2.942$ 给出
$$
\mathbb E (X_1-X_2)^2\le\frac8{mt^2}\,[\widehat D+e+\omega_t(\epsilon)] .
$$

短延迟展开给 $\omega_t(\epsilon)=(t\epsilon/2)\log(1/\epsilon)+O_t(\epsilon)$。即使参考与随机段的均值相同，也可有这一误差量级。取 $P=(\delta_0+\delta_1)/2$，$Q=(\delta_\epsilon+\delta_{1-\epsilon})/2$，其中 $0<\epsilon<1/2$。有序配对给 $W_1=\epsilon$，两者均值均为 $1/2$。零附近那半份读数贡献 $(t\epsilon/4)\log(1/\epsilon)+O_t(\epsilon)$，靠近单位速率的另一半贡献 $O_t(\epsilon)$。若两种制备的钟率都有共同正下界 $a$，则 $Y'$ 在 $[ta,t]$ 有界，读数偏差至多为 $t\sup_{[ta,t]}|Y'|\,\epsilon$。[零延迟附近的对数项](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

<a id="jump-clock-switch-absolute-calibration"></a>

**把弧参数固定在 $1/3$ 和 $1/2$ 时，零点谱的一次短延迟比较能估计几成路径换了层吗？** `MODEL` 这两层的钟率分别为 $4/5,3/5$。沿用同一独立纵标各走 $t/2$，记 $r=\Pr(X_1\ne X_2)$。两段钟率各自与单门钟率同分布，所以两种换层方向各占 $r/2$。在总延迟 $t=1/10$，单门减两段的未归一化全谱读数恰为 $rK$，其中
$$
K=\tfrac12[Y(0.06)+Y(0.08)]-Y(0.07).
$$
同层记录的贡献逐项消去。两种换层记录都以有效钟率 $7/10$ 运行。[大壮门的被动钟实验](#jump-native-two-gate-clock-coupling)

`ARGUED` 令 $a=0.06,b=0.08$，$w(s)=\min(s-a,b-s)/2$。两次积分得 $K=\int_a^b w(s)Y''(s)\,ds$，其中 $\int_a^b w=1/20000$。显式公式给 $Y''=Y+A$，其中 $|Y|<0.047$，$A(s)=e^{s/2}/(2\sinh s)-2\cosh(s/2)$。第一项的对数导数为 $1/2-\coth s<0$，故 $A$ 递减。[首个素数信号之前的显式公式](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

`CERT` 将 $[a,b]$ 等分成 $1000$ 格。在每格 $[l,h]$ 取权重 $(h-l)(w(l)+w(h))/2$，分别乘以 $A(h)$ 和 $A(l)$ 再求和。这两项给 $\int wA$ 的下界和上界，分别向外舍入为 $0.0002706740$ 和 $0.0002707772$。可用 $e^z$ 的十二次泰勒多项式复算，并以 $z^{13}/[13!(1-z/14)]$ 限制正参数余项，用倒数求负指数。计入 $Y$ 的积分误差 $0.047/20000$ 后，
$$
0.00026832<K<0.00027313.
$$
例如两条路线各自的均值误差不超过 $10^{-6}$，观测差为 $0.000135$，则 $0.486<r<0.511$。这一换层比例区间同时计入两路读数误差和无穷谱标定误差。
