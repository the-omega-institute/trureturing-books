# C.9.7 素数幂跳跃的时钟标定

下文的局部差分沿用[平滑素数余项的界](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-rh-prime-smoothing-window)中的背景项。频谱扫描沿用[成对零点的制备与参照路径](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)。

## C.9.7.1 从局部二阶差分恢复素数幂 {#jump-local-prime-power-recovery}

[从积分读数局部恢复素数幂跳跃](ch03-s04-s09-prime-power-local-recovery.md)。

### 交换两个原生直角回路的顺序，会在哪里读到素数幂？ {#ou-native-order-prime-scan}

沿用[两个直角回路的谱增益模型](appendix-a-cayley-label-information.md#ou-native-spectral-order-deficit)，固定几何构造。仪器可独立于用时改变公共增益 $g\ge0$，令两个单回路的有符号转角均为 $h\Gamma$，其中 $h=g\alpha$，$\alpha>0$ 固定。记 $u=1-a^4>0$。对以零为中心、宽度为 $\eta$ 的泊松配备，设 $D(h)=1-F_\eta(h)$。读取相对旋转的单位四元数标量部 $W$，归一化平均亏损为
$$
M(h)=4\mathbb E(1-W)/u=4D(h)-D(2h).
$$
若仪器逐条测量三维旋转的迹，可选择满足 $u<1/2$ 的几何构造。此时所有记录都有 $W\ge1-2u>0$，故可逐条取 $W=\sqrt{(1+\operatorname{tr}R)/4}$ 再平均。

`ARGUED` 从这个扫描可以用两种方式读出素数信息。第一种是逐次加倍时延，恢复有界函数 $D$，
$$
D(h)=\sum_{j=0}^{N-1}4^{-(j+1)}M(2^j h)+4^{-N}D(2^N h).
$$
余项介于 $0$ 与 $2\,4^{-N}$ 之间。若每个归一化读数的绝对误差至多为 $\varepsilon$，略去余项后总绝对误差至多为 $2\,4^{-N}+\varepsilon(1-4^{-N})/3$。这 $N$ 次测量用到的最大时延是 $2^{N-1}h$。

第二种是直接读斜率。[配对零点的显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)给出 $F_\eta$ 在正时延处的导数跳跃。对素数 $p$ 和整数 $m\ge1$，在 $\log(p^m)$ 的跳跃高度为 $J(p^m)=(\eta/Z)(\log p)p^{-m/2}$。对 $h$ 求导，记 $M'$ 的右极限减去左极限为跳跃高度。在 $h=(k+1/2)\log p$ 处，$k$ 为非负整数，仅加倍的时延落在素数幂的对数上，斜率上跳 $2J(p^{2k+1})$。在 $h=k\log p$ 处，$k$ 为正整数，原时延和加倍时延都落在素数幂的对数上，跳跃高度合为 $-J(p^k)(4-2p^{-k/2})$。素因数分解的唯一性排除了不同素数给出同一位置的情形，这两类穷尽了正时延处的斜率跳跃。第一处在 $h=(\log 2)/2$，方向向上。整个增益扫描中，两种回路顺序的几何用时逐段相同。

## C.9.7.2 素数幂跳跃钟 {#jump-prime-power-clock}

同样的正交拼接允许另一种误差行为。取几何钟 $t=-\log\cos a$ 和 $\beta>1$。对每个素数 $p$ 和整数 $k\ge1$，以速率 $p^{-k\beta}/k$ 独立发生泊松跳跃，各次以相同概率取位移 $+k\log p$ 或 $-k\log p$。所有速率之和是 $\log\zeta(\beta)<\infty$，故有限时间中的总跳数几乎必然有限。记时间 $t$ 的总位移分布为 $K_t$。该钟给出

$$
\widehat K_t(\xi)=\left(\frac{|\zeta(\beta+i\xi)|}{\zeta(\beta)}\right)^t,\qquad
\big\|(K_t*)^{-1}\big\|_{L^2\to L^2}
=\left(\frac{\zeta(\beta)^2}{\zeta(2\beta)}\right)^t.
$$

`ARGUED` 取特征函数的对数，单个跳跃种类的贡献是 $t p^{-k\beta}(\cos(k\xi\log p)-1)/k$。求和并展开欧拉积得到第一式。由独立增量，$K_s*K_t=K_{s+t}$，故直达与正交折路对同一素数读数给出相同的输出分布。该钟的方差为 $t(\log\zeta)''(\beta)$，可以与[可拼接平滑窗口中的高斯钟](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows)的方差在所有时间逐一配平。

对每个素数因子取 $|1-p^{-\beta-i\xi}|\le 1+p^{-\beta}$，得到 $|\zeta(\beta+i\xi)|\ge\zeta(2\beta)/\zeta(\beta)$。这个下确界可逼近。任意有限组素数的对数在有理数上独立，连续 Kronecker 逼近允许同时把相位 $\xi\log p$ 模 $2\pi$ 任意逼近 $\pi$。欧拉积的绝对一致收敛使截断误差对 $\xi$ 一致。于是倒数乘子的上确界给出第二式，连续性保证它也是本质上确界。这个独立增量观测模型在全频带具有有限逆误差常数。仅凭直折等价和方差配平，无法确定反演的稳定性。

随素数权的指数逼近 $1$，上述模型给出第三种可直接计算的分辨率。令 $\beta=1+\varepsilon$ 且 $\varepsilon\downarrow0$，把总位移缩放为原来的 $\varepsilon$ 倍，保持几何时间 $t>0$ 固定。对任意固定频率 $\xi$，有

$$
\left(\frac{|\zeta(1+\varepsilon+i\varepsilon\xi)|}{\zeta(1+\varepsilon)}\right)^t
\longrightarrow (1+\xi^2)^{-t/2}.
$$

`ARGUED` 由极点展开 $\zeta(1+z)=1/z+O(1)$，上述收敛在每个有界频带上一致。极限确实是概率律的特征函数。取形状为 $t/2$、速率为 $1$ 的伽马变量 $G$，给定 $G$ 后取方差为 $2G$ 的中心高斯位移，则 $\mathbb E e^{-G\xi^2}=(1+\xi^2)^{-t/2}$。特征函数连续性定理给出分布收敛。直达和正交折路仍服从同一拼接律，因为时间可加。

在 $|\xi|\le B$ 上，极限观测的逆范数恰为 $(1+B^2)^{t/2}$；在全频带上无界。对每个固定 $\varepsilon>0$，位移缩放保持全频乘子值域，上一式的全频逆范数随 $\varepsilon\downarrow0$ 渐近于 $\zeta(2)^{-t}\varepsilon^{-2t}$。这样，同一套素数幂观测从固定权重下的全频可逆过渡到极限中的多项式误差放大；这一步只用欧拉积和极点的留数。

在固定的 $\beta>1$ 和 $t>0$ 下，只测一个频率也能区分上述两种配平方差的钟。令 $q_{p,k}=p^{-k\beta}/k$，$b_{p,k}=k\log p$，并记 $M_j=\sum_{p,k}q_{p,k} b_{p,k}^j$。这些矩均有限。用 $J_t$、$G_t$ 分别表示对称跳跃钟和方差 $tM_2$ 的高斯钟的傅里叶乘子。对每个 $\xi\ne0$ 都有 $J_t(\xi)>G_t(\xi)$，偏差方向固定。更精确地，

$$
0\le \frac{tM_4\xi^4}{24}-\log\frac{J_t(\xi)}{G_t(\xi)}
\le \frac{tM_6|\xi|^6}{720}.
$$

`ARGUED` 对数比是 $t\sum_{p,k}q_{p,k}[\cos(b_{p,k}\xi)-1+(b_{p,k}\xi)^2/2]$。由 $1-\cos u<u^2/2$ 对 $u\ne0$ 成立，各项均严格为正。余弦的四次泰勒多项式在全实轴上界住余弦，误差至多为 $|u|^6/720$；前者由二阶导数不等式再积分两次得到，后者用带余项的泰勒公式。逐项求和即得所示界。

取 $0<\xi^2\le15M_4/M_6$，由 $e^u-1\ge u$ 得到正向读数差 $J_t(\xi)-G_t(\xi)\ge G_t(\xi)tM_4\xi^4/48$。用同一已知素数幂测度 $\mu_\beta$ 作为输入时，输出傅里叶读数差的绝对值还要乘以 $|\widehat\mu_\beta(\xi)|$，该因子在零点附近为正。若单次复读数的误差半径小于所得差值的一半，两种模型的误差圆盘便彼此分离。这个检验可以直接施于观测值。

## C.9.7.3 三个无标号的素数幂跳跃能否给标架转角定标？ {#jump-three-label-calibration}

[三个无标号的素数幂跳跃能否给标架转角定标？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-three-label-calibration)

<a id="jump-observer-clock-mixture"></a>

[四个素数幂能否检验一组未标记的观察者钟率？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-observer-clock-mixture)

<a id="jump-clock-prime-divisor-inverse"></a>

[若候选钟率全为整数的倒数，一列素数幂跳高能稳定恢复哪些占比？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-prime-divisor-inverse)

<a id="jump-observer-clock-spectral-sampling"></a>

[同一观察者重复读数能否降低四跳检验的采样预算？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-observer-clock-spectral-sampling)

## C.9.7.4 非线性时钟的曲率能否由两个素数幂读出？ {#jump-nonlinear-clock-curvature}

[由两个已标记的跳跃测量钟的曲率](ch03-s04-s09-prime-power-local-recovery.md#prime-local-two-label-clock-curvature)。

## C.9.7.5 三个有误差的函数值怎样恢复一个跳跃高度？ {#jump-noisy-function-values}

`ARGUED` 上述标定使用导数的跳跃高度。若仪器实际报告函数值，可在单个已知中心附近给出最坏情形误差。把中心移至 $0$，选取两侧均无其他跳跃的区间 $[-w,w]$。设真实曲线 $f$ 连续，每侧的导数有共同的 Lipschitz 上界 $L>0$，每个函数值的误差绝对值至多 $\delta>0$。要估计 $H=f'(0+)-f'(0-)$，取
$$
h=\min(w,2\sqrt{\delta/L}),\qquad
\widehat H=\frac{Y(h)-2Y(0)+Y(-h)}h .
$$
两侧割线与单侧导数各相差至多 $Lh/2$，三次读数的误差贡献至多 $4\delta/h$，得到 $|\widehat H-H|\le Lh+4\delta/h$。这也是在上述局部函数类上，即使读取全区间也能保证的最小最坏情形误差。特别地，窗宽足够时为 $4\sqrt{L\delta}$。

为见锐性，在 $0\le x\le h$ 令 $f_*(\pm x)=-\delta+(2\delta/h+Lh/2)x-Lx^2/2$。由于 $h\le2\sqrt{\delta/L}$，曲线从 $-\delta$ 单调升至 $\delta$。若 $h<w$，到达 $h$ 时斜率恰为零，可将其延拓为常数 $\delta$。整个区间内 $|f_*|\le\delta$，而中心的导数跳跃恰为 $Lh+4\delta/h$。两条曲线 $\pm f_*$ 都允许每点读数为零，迫使任何估计器至少承担这个误差。给两条曲线同时加上同一斜率足够大的 $c|x|$，也可使两个待估高度都为正。这一锐界使用可独立变化的局部背景。若已知完整素数谱或显式公式中的背景，还可使用那些额外约束。

### 四次整圈采样能定位两个格点之间的素数幂吗？ {#jump-native-lap-grid}

`MODEL` 固定原生直角回路的两腿半角参数为 $t=1/2$。正走、反走一整圈都增加钟时 $\tau=4K\log(5/3)$。设仪器以已标定的增益 $g>0$ 将**累计钟时**换算为延迟，原点已知，每次试验从零中心泊松制备中取一个带符号纵坐标 $\Gamma$，走完 $k$ 圈一直保留它。$g\Gamma k\tau$ 的余弦均值为 $F_\eta(kd)$，其中 $d=g\tau$。这个接法使遍历方向和末端标架都不影响采样时刻。取四个连续格点 $s_{j-1},s_j,s_{j+1},s_{j+2}$，$s_k=kd$，$s_{j-1}>0$。设宽度 $\eta>0$、光滑强迫项均已标定，两项局部齐次解的系数未知。在两个窗口的并集 $(s_{j-1},s_{j+2})$ 内，扣除已知邻近跳跃后只余一枚，高度 $J>0$、位置 $s_j+x$，$0\le x\le d$。[原生回路钟时](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget) · [冻结临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [配对零点的素数幂显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` 记 $D=\eta d$。分别以 $s_j,s_{j+1}$ 为中心对三点施加系数 $(1,-2\cosh D,1)$，减去已标定强迫项的响应。以 $F_\eta$ 为单位，在中心 $s_k$ 须加上 $(\eta/Z)\int_{-d}^d W_d(u)B(s_k+u)\,du$，其中光滑强迫项 $B$ 和窗函数 $W_d$ 取自上引显式公式。双曲正弦帽核给出两个差值 $U=J\sinh(D-\eta x)/\eta$、$V=J\sinh(\eta x)/\eta$。于是
$$
 P=U+e^D V,\qquad M=U+e^{-D}V,\qquad
 x=\frac{\log(P/M)}{2\eta},\qquad J=\frac{\eta\sqrt{PM}}{\sinh D}.
$$
事实上 $P,M=(J\sinh D/\eta)e^{\pm\eta x}$，在闭格两端也均为正。每三个连续原始值只给一个消去齐次项的差值。对一个内点，改变位置再调整高度可以保持这个差值，两个自由的齐次系数可补齐三点原始读数。若格距或绝对原点未知，圈数本身不足以给跳跃赋予绝对对数坐标。

若每个原始读数的绝对误差至多为 $\delta$，令
$$
 r=\frac{2\eta\cosh D\,(1+e^D)\delta}{J\sinh D}.
$$
当 $r<1$ 时，代入有误差的四个值，得到 $|\widehat x-x|\le\operatorname{artanh}(r)/\eta$、$|\widehat J/J-1|\le r$。确实，$P$ 的原始误差系数为 $(1,-e^{-D},-e^{2D},e^D)$，$M$ 的系数将 $D$ 换成 $-D$。结合 $0\le x\le d$，二者的相对误差均至多为 $r$。若事前只知跳高下界，可在这个充分界中用它代替 $J$。

`CERT` 取 $gK=1/16$、$\eta=4$，则 $4d=\log(5/3)$。由于 $(5/3)^5<2^4<(5/3)^6$ 且 $(5/3)^7<3^4$，第四至第七圈之间只含 $\log2$。正整数圈没有一次恰好落在正整数的对数上，否则 $(5/3)^k$ 会是整数的四次幂。代入 $e^{4x}=2^4(3/5)^5=3888/3125$，得到 $P/J=2592/15625$、$M/J=625/5832$。四个样本恢复第五、第六圈之间的 $\log2$ 以及其跳高，在显式公式中该高度为 $\eta\log2/(Z\sqrt2)$。

`ARGUED` 单个跳跃需要独立的隔离依据。若一格内有若干正跳跃 $(x_a,J_a)$，对这一格两侧全部格点，其贡献只通过 $\sum_a J_a e^{\pm\eta x_a}$ 进入。逐项取因果解即可看出这点：在跳跃之前取零，之后取 $J_a\sinh(\eta(s-s_j-x_a))/\eta$。例如 $d/4,3d/4$ 处各一个高度 $J_0$ 的跳跃，与 $d/2$ 处一个高度 $2J_0\cosh(D/4)$ 的跳跃，在所有整数圈读数上完全相同。连续延迟扫描可分开这三个位置。这个反例属于允许任意局部跳跃的模型，素数幂目录可独立检验给定格窗内有几枚跳跃。

<a id="jump-native-lap-two-widths"></a>

在同一个整圈格上改变制备，能否检验格内是否有两个不同的跳跃位置？取两个泊松半宽 $0<\eta_1<\eta_2$，保持同一格、正质量及耗时增益。格内偏移 $x_a$ 处的素数幂 $m_a$ 具有显式公式跳高 $J_a(\eta)=\eta b_a/Z_\eta$，其中 $b_a=\Lambda(m_a)/\sqrt{m_a}$ 在两次制备中相同。在每个半宽下分别扣除邻格跳跃与光滑背景。记四个采样点给出的两个残差为 $U_\eta,V_\eta$，构造
$$
S_\pm(\eta)=\frac{Z_\eta}{\sinh(\eta d)}(U_\eta+e^{\pm\eta d}V_\eta)
=\sum_a b_a e^{\pm\eta x_a},\qquad P(\eta)=S_+(\eta)S_-(\eta).
$$
偏移的共同原点在乘积中抵消。对非空格，$P(\eta_2)=P(\eta_1)$ 当且仅当全部质量集中在一个位置。事实上 $P(\eta)=\sum_a b_a^2+2\sum_{a<b}b_ab_b\cosh(\eta(x_a-x_b))$，每对异位点都给乘积差带来严格正贡献。由双曲余弦的幂级数有
$$
P(\eta_2)-P(\eta_1)\ge
(\eta_2^2-\eta_1^2)\sum_{a<b} b_ab_b(x_a-x_b)^2 .
$$
若两份固定正质量逐渐靠拢，左右两边之比趋于一。若较大半宽的乘积经误差核定后，其区间下端仍高于较小半宽的区间上端，就能确认格内有不同位置。要使差值有统一的正下界，还需质量和位置间距的信息。

`CERT` 标定 $g=1/(21\tau)$，取 $d=1/21$、$j=72$。四个采样点 $71/21,\ldots,74/21$ 之间只有 $\log31$ 与 $\log32$ 两个素数幂位置，且两者都在中央一格。前后相邻的素数幂为 $29$ 和 $37$。取半宽 $1,2$，令 $t=32/31$，用 $\cosh(\log t)=(t+t^{-1})/2$ 得乘积差恰为 $(2977/984064)b_{31}b_{32}$，约为 $0.0002286250$。这里 $b_{31}=\log31/\sqrt{31}$，$b_{32}=\log2/\sqrt{32}$。

### 两种泊松半宽能定位两个未知跳跃吗？ {#jump-native-four-moment-inverse}

`MODEL` 在[两种半宽的整圈实验](#jump-native-lap-two-widths)中取半宽 $\eta,2\eta$，各自保留两个差值。设已标定的格内有一个或两个不同的位置 $s_i$，对应正权 $b_i$。显式公式中 $b_i=\Lambda(e^{s_i})e^{-s_i/2}$。恢复已知的格点原点并去掉各半宽的归一化因子后，若两种制备在同一位置保留相同的算术权重，四个观测量为 $A=M_{-2},B=M_{-1},C=M_1,D=M_2$，其中 $M_k=\sum_i b_i z_i^k$、$z_i=e^{\eta s_i}$。上一节的判据只保留乘积 $AD,BC$，这里用到四个矩各自的值。

`ARGUED` 缺失的总权重 $T=M_0$ 是下列三次式在 $[0,\sqrt{BC}]$ 内唯一的根，
$$
 f(T)=T^3-(AD+2BC)T+AC^2+B^2D=0.
$$
以 $(A,B,T),(B,T,C),(T,C,D)$ 为三行的对称矩阵，是至多两个秩一矩阵 $b_i(z_i^{-1},1,z_i)^{\mathsf T}(z_i^{-1},1,z_i)$ 之和，其行列式为 $-f(T)$。柯西–施瓦茨不等式给出 $T^2\le BC$。两半宽的乘积不等式给出 $AD\ge BC$，位置不同时为严格不等式。因此在所给区间 $f'(u)\le BC-AD$，在内部严格递减。

记 $H=AT-B^2$。若只有一个位置，则 $H=0$、$z=C/T$，权重为 $T$。若有两个位置，则 $H=b_1b_2(z_1^{-1}-z_2^{-1})^2>0$。节点为下列二次式的两根 $z_1<z_2$，
$$
 z^2-\frac{AC-BT}{H}\,z+\frac{BC-T^2}{H}=0 .
$$
这是因为矩对 $k=-2,-1$ 均满足 $M_{k+2}=(z_1+z_2)M_{k+1}-z_1z_2M_k$。位置为 $s_i=\log z_i/\eta$，权重为 $b_1=(z_2T-C)/(z_2-z_1)$、$b_2=T-b_1$。当两节点靠拢，两处除法的分母都趋于零。

`CERT` 取 $\eta=1$、格距 $d=10/77$、中心格点编号 $j=16$。两窗并集为 $(150/77,180/77)$，中央一格 $(160/77,170/77)$ 内有 $\log8,\log9$，两侧格没有其他素数幂。四个格点取指数后分别落在 $(7.014,7.016),(7.987,7.989),(9.095,9.097),(10.356,10.358)$。用指数的 $24$ 次展开和正余项上界 $(x^{25}/25!)/(1-x/26)$ 即可逐端核对。取 $b_8=\log2/\sqrt8$、$b_9=\log3/3$，三次式给出 $T=b_8+b_9$，节点二次式恰为 $z^2-17z+72$。

对任意正跳跃，这四个通道不能独立证明格内至多有两枚。例如，在节点 $70,140,210,280,350$ 放置带符号权 $(71,-944,2646,-2624,875)$，分别乘 $z^k$ 再求和，在 $k=-2,-1,1,2$ 时都等于零。正负两组分别给出三枚和两枚正跳跃，四个观测量完全一致。取 $\eta=1,d=\log8,j=2$，这五个节点全部落在 $z$ 坐标的同一格 $(64,512)$ 内。两组总权重之差为 $24$。事实上，对任意有三个或更多不同位置的相容正测度，三个向量分量 $z^{-1},1,z$ 在其支撑上独立，所以它的矩阵行列式为正，其总权重 $T_{\rm true}$ 满足 $f(T_{\rm true})<0$。由上述单调性，它严格超过两节点重建的总权重。上述算术例子的素数幂目录另行提供了格内支撑点的信息。

### 有限零点目录能排除 31、32 所在格内只有一处跳跃吗？ {#jump-native-lap-finite-zero-certificate}

`MODEL` 取整圈给出的四个延迟 $s_k=k/21$，$k=71,\ldots,74$，泊松半宽分别标定为 $w=1,2$。一次试验从头至尾保留同一带符号零点。完整制备的余弦均值为 $F_w(s)$，归一化常数 $Z_w$ 已知。换到算术单位 $Y_w=Z_w F_w/w$ 后，有限目录的贡献为
$$
 Y_{w,T}(s)=2\sum_{0<\gamma\le T}\frac{\cos(s\gamma)}{w^2+\gamma^2}.
$$
纵坐标按重数计，正负成对相加。若读取的是以保留事件为条件的余弦均值，必须乘 $Z_{w,T}/w$，其中 $Z_{w,T}=2w\sum_{0<\gamma\le T}(w^2+\gamma^2)^{-1}$。冻结定理给出实部，纵坐标区间取自目录。[冻结临界线定理](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [两半宽检验与格点标定](#jump-native-lap-two-widths)

`ARGUED` 从中央一格的中点计算偏移。令 $A_w,B_w$ 分别为以该点为原点的双曲余弦和双曲正弦的算术加权和，则 $P(w)=A_w^2-B_w^2$。作用在四个原始读数上的系数行为 $r_w^A=(v_++v_-)/2$、$r_w^B=(v_+-v_-)/2$。记 $d=1/21$、$E=e^{wd}$，取
$$
 v_+=\frac{w E^{-1/2}}{\sinh(wd)}(1,-E^{-1},-E^2,E),\qquad
 v_-=\frac{w E^{1/2}}{\sinh(wd)}(1,-E,-E^{-2},E^{-1}).
$$
将这些行作用于四个 $Y_{w,T}$，并加入标定的光滑强迫项。在中心 $k=72,73$，以 $Y$ 为单位的三点差各加上 $I_k=\int_{-d}^{d}W_d(u)B(s_k+u)\,du$。因此两条指数行还分别要加上 $w E^{\mp1/2}(I_{72}+E^{\pm1}I_{73})/\sinh(wd)$，再取半和与半差。[显式公式的窗函数与强迫项](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

先给 $A_2-A_1,A_2+A_1,B_2-B_1,B_2+B_1$ 各求区间，再做乘法。$r_w$ 取所求 $A$ 或 $B$ 对应的行，$\epsilon=\pm1$。当 $T\ge2\pi e$ 时，对有限和的区间两端各扩张下列半径，
$$
 2L_T\left(\|r_2+\epsilon r_1\|_1+\frac{3\|r_2\|_1}{T^2}\right),\qquad
 L_T=\frac{\log(T/(2\pi))+1}{2\pi T}
       +0.28\,\frac{2\log T+1/2}{T^2}.
$$
正纵坐标满足 $\sum_{\gamma>T}\gamma^{-2}\le L_T$。对每个未保留的纵坐标，两种半宽使用同样的四个余弦。把两行共同放在分母 $1+\gamma^2$ 上，余项来自 $(4+\gamma^2)^{-1}-(1+\gamma^2)^{-1}$，其绝对值至多 $3/\gamma^4$。指数行内部也已合并两次用到的中间两个原始设置。若从条件制备的有限样本估计均值，在四个设置同时具有绝对误差界 $\varepsilon_w$ 时，还须给相应半径加上 $\sum_{w=1,2}\|r_w\|_1 Z_{w,T}\varepsilon_w/w$。[正纵坐标尾界，引理 1 与例 1](https://doi.org/10.1090/mcom/3652)

`CERT` 取高度 $T=10{,}000$ 内的 $10{,}142$ 个正纵坐标，得到
$$
 0.00003120 < (A_2-A_1)(A_2+A_1)-(B_2-B_1)(B_2+B_1) < 0.00042602 .
$$
下界排除了跳跃集中在单一位置。复算时，将每个表列纵坐标包在半径 $3\cdot10^{-9}$ 的区间内，用 $112$ 位球运算累加四个余弦，并在窗的每一半上用带误差界的求积法计算已知强迫项。计入尾界后，上述四个区间依次落在 $(0.00026954,0.00042208)$、$(1.43425,1.52408)$、$(-0.010781,-0.008643)$、$(-0.032331,-0.025926)$ 内。显示的乘积界使用舍入前的区间。此次求和只用光滑强迫项和零点目录。从素数幂独立算出的乘积差约为 $0.0002286250$。在 $T=5000$ 时同一包围法所得区间仍含零。[Odlyzko 前十万个零点及纵坐标精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

### 在谱测量前平均转角读数，会改变所需的零点高度吗？ {#jump-native-shutter-prime-bandwidth}

[在谱测量前平均转角读数，会改变所需的零点高度吗？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-shutter-prime-bandwidth)

<a id="jump-native-shutter-critical-retention"></a>

[要保留给定比例的信号，需要多高的零点？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-shutter-critical-retention)

<a id="jump-native-shutter-shared-prime-records"></a>

[素数 2、3 两个通道能否识别所抽的是不是同一零点？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-shutter-shared-prime-records)

<a id="jump-native-fresnel-prime-tag"></a>

[素数幂相位能检验中间切口是否沿用同一零点吗？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-prime-tag)

<a id="jump-native-fresnel-finite-mark-couplings"></a>

[若两个时钟的读数始终与独立抽样的预测相符，能据此确定两路抽到的高度独立吗？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-finite-mark-couplings)

<a id="jump-native-fresnel-nine-readout-errors"></a>

[九项强度比各有绝对误差时，单格联合概率还能读准多少？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-nine-readout-errors)

<a id="jump-native-fresnel-gain-budget"></a>

[缩弧时，调孔宽或提高相位增益能恢复多少分辨率？](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-gain-budget)

### 一个额外宽度能否认证候选跳跃已列全？ {#jump-native-positive-support-certificate}

`MODEL` 固定整圈延迟格的同一格、时钟增益和原点。对每个准备宽度 $h$ 分别扣除平滑项和格外贡献，用该宽度自己的 $h/Z_h$ 换算跳跃质量。这样两侧的残差给出同一份正质量在 $e^{\pm h x}$ 下的矩，其中 $x$ 用同一个原点计量。取基本宽度 $\eta>0$，记 $z=e^{\eta x}\in[A,B]$，$0<A<B$，令 $\mu$ 为该坐标下的有限正测度。宽度 $k\eta$ 提供 $M_{\pm k}=\int z^{\pm k}\,d\mu$。算术实验中的共同质量为 $b_m=\Lambda(m)/\sqrt m$。[整圈格上的宽度归一化与两点反演](#jump-native-four-moment-inverse)

`ARGUED` 一份候选在 $r\ge1$ 个互异正节点 $u_1,\ldots,u_r$ 上给出正权重，其矩记为 $M_k^*$。设它已匹配 $M_{\pm1},\ldots,M_{\pm r}$。只需再取宽度 $(r+1)\eta$ 的正向矩。令 $Q(z)=\prod_{i=1}^r(z-u_i)^2$，用 $[z^j]$ 表示取系数，定义
$$
c=-\frac{[z^{r-1}]Q}{[z^r]Q},\qquad p(z)=z^{-r}(z+c)Q(z).
$$
$Q$ 的各次系数严格交替变号，故 $c>0$。$p$ 在本格非负，只在候选节点为零。其常数项消失，最高项为 $z^{r+1}$，所以
$$
D=\int p\,d\mu=M_{r+1}-M_{r+1}^*\ge0 .
$$
$D>0$ 检出候选外的正质量。$D=0$ 时全部质量都在候选节点上，$M_1,\ldots,M_r$ 确定各权重，因为相应的矩阵 $(u_i^k)_{1\le k,i\le r}$ 是范德蒙德矩阵乘可逆对角矩阵。由此连同权重一并认证了候选。

有测量误差时，固定待检节点，写 $p(z)=\sum_k p_kz^k$，并给每个归一化矩一个误差界 $|\widehat M_k-M_k|\le e_k$。使用全部已读项可得 $D\le D_+=\sum_k p_k\widehat M_k+\sum_k |p_k|e_k$。距每个候选节点至少 $\delta>0$ 的质量不超过 $B^rD_+/((A+c)\delta^{2r})$，因为在这一区域 $p(z)\ge(A+c)\delta^{2r}/B^r$。这个距离用 $z$ 坐标计量。

单用原来的 $2r$ 个矩，对每个 $r$ 都有正质量反例。任取格内 $2r+1$ 个递增正节点 $z_0,\ldots,z_{2r}$，令 $L_i$ 为相应的拉格朗日插值基多项式。取 $v_i=z_i^r[z^r]L_i(z)$。对 $k=-r,\ldots,r$，插值 $z^{r+k}$ 并取 $z^r$ 的系数，得 $\sum_i v_i z_i^k=\mathbf1_{\{k=0\}}$。$L_i$ 分子在 $z^r$ 处的系数符号为 $(-1)^r$，分母符号为 $(-1)^i$，故权重非零且交替变号。把正负两组各取绝对值得到两份正测度，一份有 $r$ 点，另一份有 $r+1$ 点。它们的全部基准读数相同，总质量相差一。这个不可辨例属于格内权重可任意取正值的模型。固定素数幂目录及其算术权重提供了额外信息。

### 在最后一个可达素数附近，三点读数能容忍多大的钟差？ {#jump-native-clock-offset-three-readings}

`MODEL` 固定 $N$，用[$N$ 个三角回路的主转角扫描显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)。记每个设置可达的最大延迟为 $S=g\min\{\pi,N\arctan(\sinh(T/(4KN)))\}$。要检验 $s_0=\log m$ 处的孤立斜率跳跃 $J=\eta\Lambda(m)/(Z\sqrt m)$，依次设定三个延迟 $s_0-d,s_0,s_0+d$。三个延迟共用未记录的钟差 $u\in[-\tau,\tau]$。设 $0\le\tau<d$、$0<s_0-d-\tau$、$s_0+d+\tau\le S$，且扩大后的区间以对数为坐标时仅含待测素数幂。要在两侧取点，尤其必须有 $2\tau<S-s_0$。

比较局部空窗与含指定原子的窗口。两种模型均按实际延迟使用已知的阿基米德强迫项 $B(s)=2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})$，两个齐次解 $e^{\pm\eta s}$ 的系数可以自由取值。对三个读数使用系数为 $Q=(1,-2\cosh(\eta d),1)$ 的线性泛函。空窗在钟差 $u$ 下给出
$$
 H(u)=-\frac{\eta}{Z}\int_{-d}^{d}W_d(x)B(s_0+u+x)\,dx,\qquad
 W_d(x)=\frac{\sinh(\eta(d-|x|))}{\eta}.
$$
含单个原子的窗口给出 $H(u)+JW_d(u)$。因此若只在名义中心计算背景，实际读数还会留下依赖钟差的残量。

`ARGUED` 记 $C=H(-\tau)-H(\tau)$。三个函数值各自的绝对误差独立有界时，临界误差半径为
$$
 \delta_* =\frac{[JW_d(\tau)-C]_+}{4(1+\cosh(\eta d))},\qquad [v]_+=\max(v,0).
$$
若临界半径为正，逐点误差严格小于它时可以保证辨识，达到临界值时则有读数同时符合两种模型。若半径为零，则精确读数也可混淆。事实上 $B$ 在正延迟上递增，故 $H$ 递减。空窗泛函的最大值为 $H(-\tau)$，含原子窗口的最小值在 $u=\tau$ 处达到，此时背景与跳跃贡献都取最小值。两种泛函的取值集合都是区间，原子窗口的最大值大于空窗的最小值。同一组三个样本共用一个钟差，两个候选解释各自可选择与读数相容的钟差。对每个 $u$，两个齐次系数在三点读数上张成 $\ker Q$，故每种模型都占满其标量区间对应的平面。两个集合在最大范数下的距离等于区间间隙除以 $\|Q\|_1=2+2\cosh(\eta d)$。在该距离的一半处，取一对最近候选的中点即可得到模糊读数。

`CERT` 取 $g=K=1$、$N=3$、$T=16$、$m=23$、$\eta=1/2$、$d=0.004$、$\tau=0.001$。此时扫描可达 $S=\pi$，$\pi-\log23$ 介于 $0.00609843$ 与 $0.00609845$ 之间。背景差 $C$ 在 $1.66188\times10^{-6}$ 与 $1.66190\times10^{-6}$ 之间。临界误差半径在 $0.00530755$ 与 $0.00530757$ 之间，钟差为零时则在 $0.00707702$ 与 $0.00707703$ 之间。计算时，在两个极端中心分别对[已归一化的半宽背景](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-spectral-clock-corners)取 $Q$ 差分。此前的原子在该区间的贡献均为齐次解。

若每个采样时刻能独自发生未记录的钟差，则即使函数值完全精确，也可能出现三点都相同的读数。对原子模型，取三点均在设定时刻采样。对空窗模型，只让中点发生足够小的非零允许偏移。第一种模型的齐次读数空间为 $\ker Q$。在第二种模型中，连 $e^{\eta s}$ 的三个值都不属于该平面，因为只有中间值发生了变化。两个仿射平面的方向空间不同，故它们在 $\mathbb R^3$ 中相交。此反例使用了自由的局部齐次系数，并允许两种候选模型分别采用各自与读数相容的采样时刻。

<a id="jump-native-finite-clock-near-equality"></a>[接近上界的净转角能把每圈钟时和两腿之差约束到什么范围？](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-finite-clock-near-equality)。

## C.9.7.6 离散的素数幂跳跃在什么尺度显出平滑密度？ {#readout-ou-local-prime-jump-density}

`ARGUED` 取非负偶函数 $g\in C_c^2(\mathbb R)$，支集在 $[-1,1]$ 内，积分为一。对中心对数延迟 $S\ge2$ 和半宽 $0<w\le1$，用素数幂处的真实跳跃定义归一化读数
$$
R(S,w)=\frac{e^{-S/2}}{w}\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\,
 g\!\left(\frac{\log n-S}{w}\right).
$$
窗口内仍逐个计入素数及其幂。令 $\widehat g(t)=\int g(u)e^{itu}\,du$。将前述正延迟显式公式作用在平移和缩放后的 $g$ 上，冻结的临界线结论使每个零点项成为一个实频率相位，得到
$$
R(S,w)=M(w)-e^{-S/2}\sum_\gamma e^{i\gamma S}\widehat g(w\gamma)-E(S,w),
\quad M(w)=\int g(u)\cosh(wu/2)\,du .
$$
这里 $\gamma$ 计入重数和两个符号，$E(S,w)\ge0$ 是平滑背景中 $e^{-5s/2}/(1-e^{-2s})$ 一项的归一化平均，至多为 $e^{-3S+5w/2}/(1-e^{-2(S-w)})$。这来自恒等式 $2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})=e^{s/2}-e^{-5s/2}/(1-e^{-2s})$。两次分部积分给出 $|\widehat g(t)|\le\min(1,\lVert g''\rVert_1/t^2)$。把零点按 $|\gamma|\le1/w$ 和其外的二倍高度区间求和，利用含重数的零点计数 $N(T)=O(T\log(2+T))$，得
$$
|R(S,w)-M(w)|=O_g\!\left(e^{-S/2}\frac{\log(2/w)}{w}+e^{-3S}\right).
$$
因此，只要 $w\to0$ 且 $e^{S/2}w/\log(2/w)\to\infty$，这个局部跳跃平均就趋于一。换到整数尺度，窗口的半宽约为 $e^S w$；这里的平滑结论明确规定了观测宽度。[冻结的临界线声明](https://github.com/the-omega-institute/trureturing/blob/51b3225a38a341ff6436cd5f8851868f0d52d311/D5/S3/Zeros/GRH.lean#L18) · [Guinand–Weil 显式公式，引理 2.2](https://www.math.bas.bg/mathmod/Proceedings_CTF/CTF-2023/files_CTF-2023/05-Carneiro-Milinovich.pdf)

令 $\mu_j=\int u^jg(u)\,du$。对称窗给出 $M(w)=1+\mu_2 w^2/8+\mu_4w^4/384+O_g(w^6)$。例如 $w=S^{1/3}e^{-S/6}$ 给出 $R(S,w)=1+O_g(S^{2/3}e^{-S/3})$。若 $0<w\le1/2$，在同一中心各读一次半宽 $w$ 和 $2w$，则 $(4R(S,w)-R(S,2w))/3$ 的平滑项为 $1-\mu_4w^4/96+O_g(w^6)$。取 $w=S^{1/5}e^{-S/10}$，这个有符号组合与一之差为 $O_g(S^{4/5}e^{-2S/5})$。线性组合在此消去了已知的二次偏差。若两个实测读数可各有绝对误差 $\epsilon$，组合的额外误差可达 $5\epsilon/3$。

若希望给有限窗口的误差写出可计算的常数，可直接使用泊松质量。令 $D=\lVert g''\rVert_1$，$Z_\eta=\sum_\gamma\eta/(\eta^2+\gamma^2)$。因为 $(\eta^2+\gamma^2)|\widehat g(w\gamma)|\le\eta^2+D/w^2$，对任意 $\eta>0$ 有
$$
|R(S,w)-M(w)+E(S,w)|\le e^{-S/2}\left(\eta+\frac{D}{\eta w^2}\right) Z_\eta .
$$
Hadamard 乘积给出 $Z_\eta=(\xi'/\xi)(1/2+\eta)$。若取 $\eta=\sqrt D/w$，写 $t=1/2+\eta>1$，则对 $\xi(t)$ 的实对数导数使用 $\zeta'(t)/\zeta(t)\le0$ 及 $\psi(t/2)\le\log(t/2)$，可将 $Z_\eta$ 上界为 $1/t+1/(t-1)+\tfrac12\log(t/(2\pi))$。因此同一个可计算界也给出前述小窗的 $\log(1/w)/w$ 量级。这里 $\psi$ 为 digamma 函数。

`CERT` 令 $g(u)=35(1-u^2)^3/32$（$|u|\le1$，以外为零），则 $D=84/(5\sqrt5)$，由 $g'$ 在 $\pm1/\sqrt5$ 的极值和总变差可得。取 $S=\log65536,\ w=1/8$。在素数侧用筛法生成截至 $\lceil65536e^{1/8}\rceil$ 的素数，逐一乘方，保留 $|\log(n/65536)|<1/8$ 的项，共 $1476$ 项。用 $180$ 位区间运算得到 $0.98809086<R<0.98809088$。独立计算平滑项得 $1.00021703<M<1.00021704$。例如令 $\mu_0=1,\ \mu_{2j}=(2j-1)\mu_{2j-2}/(2j+7)$，对 $\cosh$ 作偶次展开，截断后的尾项受指数级数控制。取 $\eta=1/2$，由 $2Z_{1/2}=2+\gamma_{\rm E}-\log(4\pi)$，得零点项绝对值小于 $0.08681$，平滑背景余项小于 $4.9\times10^{-15}$。素数侧的有限读数落在这个利用全体零点得到的误差区间内。

`ARGUED` 同一批数据分别交给两个窗口时，可直接计算线性处理把哪种误差放大了多少。沿用这个例子的 $g$，先给归一化的对数密度叠加同一个有界背景 $b$，$\|b\|_\infty\le\epsilon$。单个窗口引入的误差是 $\int g(u)b(S+wu)\,du$。因为 $g\ge0$ 且积分为一，其绝对值至多是 $\epsilon$，常数背景能取到等号。消去二阶偏差的两窗口组合 $(4R(S,w)-R(S,2w))/3$ 对同一背景的响应核为
$$
K(x)=\frac{4g(x)-g(x/2)/2}{3}.
$$
它的积分为一，在 $|x|<a=2/\sqrt7$ 时为正，在 $a<|x|<2$ 时为负。临界点由 $2(1-a^2)=1-a^2/4$ 得出。令 $G(t)=\int_0^t g(u)\,du$，积分正负两部分得到
$$
\|K\|_1=\frac43\bigl(4G(a)-G(a/2)\bigr)-1=\frac{839}{147\sqrt7}-1=1.15722580\ldots .
$$
故同一背景造成的最大绝对误差是 $1.15722580\ldots\,\epsilon$。取 $b(S+wx)=\epsilon\,\operatorname{sign}K(x)$ 即可达到，若要求背景连续也能任意逼近。若分别在两次读数完成后施加绝对值至多为 $\epsilon$ 的误差，最坏情形则是两次误差异号，系数为 $5/3$。

同一组素数幂的权重若各自有至多 $\epsilon$ 的相对误差，两窗口会共享同一个被扰动的权重。写 $x_n=(\log n-S)/w$ 和 $c_n=e^{-S/2}\Lambda(n)/(w\sqrt n)$，组合读数为 $\sum_n c_n K(x_n)$。把每项相对误差的符号取成 $K(x_n)$ 的符号，便得到绝对误差的精确最大值 $\epsilon\sum_n c_n|K(x_n)|$。

`CERT` 在上述 $S=\log65536,\ w=1/8$ 下，把筛法扩展到两倍窗宽，得到 $2998$ 个素数幂。用同样的区间运算，组合读数在 $(0.98538396,0.98538398)$，绝对误差系数在 $(1.14495424,1.14495427)$。两者相除，得到这一组素数幂在此操作下的最坏相对误差系数 $1.16193716\ldots$。

<a id="jump-native-prime-common-offset"></a>

**素数幂的平滑读数能区分公共钟差和两条路线的相对延迟吗？** `MODEL` 取本节显式公式的素数侧，先还原 $Y(S)=e^{S/2}R(S,w)$，再沿对数坐标平移整条曲线。取 $g(u)=35(1-u^2)_+^3/32$、$w=1/128$、$h=1/64$，在 $I=[\log8-1/16,\log9+1/16]$ 内把扫描曲线按其总质量归一化。对任意幅度不超过 $2h$ 的平移，只有 $8=2^3$ 与 $9=3^2$ 两个素数幂贡献，二者的整个平滑核都在窗内。最近的外侧素数幂为 $7,11$，分别满足 $\log7+2h+w<\inf I$ 与 $\log11-2h-w>\sup I$。[平滑素数侧与零点侧的显式公式](#readout-ou-local-prime-jump-density)

归一后的未移动曲线是 $X=\log n+wU$ 的密度，其中 $U$ 有密度 $g$，独立的 $n=8,9$ 分别按 $\log2/\sqrt8,\log3/3$ 配权。写 $p=\Pr(n=8)$，则 $\operatorname{Var}X=w^2/9+p(1-p)\log^2(9/8)$，数值在 $(0.00333878,0.00333879)$。设参考通道记录 $X+J$ 的分布，其中 $|J|\le h$ 是与 $X$ 独立的公共钟差，可为常数或随机量。若路线标签已保留，一个固定的额外延迟可由两条路线的均值之差读出。下面让两路线等概率进入同一通道，并以二者延迟的中点为零。仅有公共钟差时该通道也记录 $X+J$，有相对延迟 $2h$ 时记录 $X+J+hE$，其中 $E=\pm1$ 等概率且独立于 $X,J$。

`ARGUED` 路线通道的方差减去参考通道的方差，分别精确为 $0$ 与 $h^2=1/4096$。公共偏移的整个分布可以未知。仅用路线通道时存在逐点相同的反例。一个模型无相对延迟而公共钟差等概率取 $\pm h$，另一个模型公共钟差为零而两条路线取 $\pm h$，它们的平滑曲线完全相同。相对延迟是受测的钟时量。以 $t=1/2$ 的原生直角为例，若探针钟时正比于球面弧长，可把每弧度的增益标为 $2h/[2\arccos(3/5)-\arccos(9/25)]$，这就给出上述直达与折线路线的延迟差。用该构造的对数钟时则两条路线恰好等时。[原生角点的两种钟律](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

`CERT` 将 $I$ 等分为 $N=1024$ 个格，以中点为读数位置。容许每条归一化直方图相对准确格概率的总变差距离至多 $\epsilon=1/2048$。写 $L=|I|=\log(9/8)+1/8$。将每点移至格中点最多移动 $L/(2N)$，标准差是随机变量到常数的 $L^2$ 距离，故其改变量至多 $L/(2N)$。两个标准差均不大于 $L/2$，于是每条曲线的方差离散化误差至多 $L^2/(2N)$。再由 $\operatorname{Var}Z=\min_{a\in I}\mathbb E(Z-a)^2$，概率总变差至多 $\epsilon$ 贡献的额外误差至多为 $L^2\epsilon$。因此两曲线方差差的总误差不超过 $L^2(1/N+2\epsilon)=L^2/512<0.00011513<1/8192$。以 $1/8192$ 为阈值，即可在上述两种标定之间作出判别。

<a id="jump-native-prime-plateau-phase-lift"></a>

**原始素数计数能给随行钟的零点相位补回整周吗？** `MODEL` 在一个钟速恒为 $\nu$ 的区域停留已知坐标时长 $T>0$，设无量纲延迟为 $s=s_0+gT\nu$，原点 $s_0$ 与增益 $g>0$ 已标定。精读通道记录某个有标号的正纵坐标 $\gamma$ 的两个相位分量 $e^{i\gamma s}$。另设一个与该钟同步、可独立读出的计数器，每越过 $s=\log(p^k)$ 就加 $\log p$。其读数是右连续的切比雪夫函数
$$
 A(s)=\psi(e^s)=\sum_{p^k\le e^s}\log p
      =\log\operatorname{lcm}(1,\ldots,\lfloor e^s\rfloor).
$$
这是素数侧全部累积跳跃的读数。冻结的经典 RH 固定零点实部，精读通道另需实际纵坐标和相位原点。[冻结的经典 RH 声明](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)

`ARGUED` 若 $q<q'$ 为相邻素数幂，则 $A$ 唯一确定半开平台 $[\log q,\log q')$。每次跃升至少为 $\log2$，若计数器在同一实际延迟 $s$ 上的误差（包括跳点）小于 $(\log2)/2$，即可按最近平台值判定。在此平台内，复相位唯一确定 $s$ 当且仅当平台长度 $\ell=\log(q'/q)\le2\pi/\gamma$。等号处右端点已由下一平台接管。若保留多个相位，则混叠的精确条件为存在 $0<d<\ell$ 使每个 $\gamma_j d$ 都是 $2\pi$ 的整数倍。也可用任一通道列出平台内有限个整周候选，再逐个代入其余相位。

`CERT` 在 $s\ge\log2$ 上最长的平台为 $2\to3$，长度 $\log(3/2)$。在 $s\ge\log7$ 上最长的为 $13\to16$，长度 $\log(16/13)$。复算时列出从 $2$ 到 $27$ 的素数幂，比较左端点至多为 $25$ 的各对相邻数之比。对更大的左端点 $q$，名仓定理在 $q$ 与 $6q/5$ 之间给出一个素数。用表列四个正纵坐标 $14.134725142,21.022039639,25.010857580,30.424876126$ 各加减 $3\cdot10^{-9}$，在第一段全域上仅第一个纵坐标能单独无歧义地读出 $s$。第二个纵坐标在 $s=\log2+0.01$ 与 $s+2\pi/\gamma_2$ 给出完全相同的两通道读数。在第二段全域上前三个纵坐标各自足够，第四个在 $\log13$ 与 $\log13+2\pi/\gamma_4<\log16$ 混叠。[名仓的素数间隔界](https://doi.org/10.3792/pja/1195570997) · [Odlyzko 零点表与精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

若准确频率下的相位读数有圆周角误差 $\epsilon$，条件 $\gamma\ell+2\epsilon\le2\pi$ 确保相容延迟位于同一段整周分支内，区间直径至多 $2\epsilon/\gamma$。相邻整周候选区间相距 $(2\pi-2\epsilon)/\gamma$，同一半开平台内任意两点的距离严格小于 $\ell$，所以等号也成立。对首个零点，$\epsilon\le0.2760$ 弧度已经覆盖 $s\ge\log2$ 的全部平台。若只有中心频率 $\widehat\gamma$ 及误差半径 $\eta$，可在已解出的平台左端点按同一增益与相位基准，用同一物理零点另测参考相位，再取两相位之商。此时待估的是 $u=s-\log q\in[0,\ell)$，频率误差带来的角偏差至多 $\eta\ell$。设两次测相的角误差上界之和为 $\epsilon_0$，取 $E=\epsilon_0+\eta\ell$。只要 $\widehat\gamma\ell+2E<2\pi$，相容区域钟速的直径至多为 $2E/(\widehat\gamma gT)$。

## C.9.7.7 一次完整的素数读数何时能标定整只钟？ {#jump-clock-law-identification}

`MODEL` 令 $K_t$ 是实线上只依赖几何钟时 $t=-\log\cos a$ 的中心化有限方差位移分布，独立各段以卷积拼接。对任意 $s,t>0$，单位球上取 $P=(1,0,0)$、$A=(\cos a,\sin a,0)$、$B=(\cos b,0,\sin b)$，其中 $\cos a=e^{-s}$、$\cos b=e^{-t}$。在 $P$ 处两腿正交，端点点积为 $e^{-(s+t)}$，所以直达短弧 $AB$ 的钟时是 $s+t$。这使任意一对正时长都能由一个实际三角形检验。

`ARGUED` 令 $\mu_\beta=\sum_{n\ge2}\Lambda(n)n^{-\beta}\delta_{\log n}$，其中 $\beta>1$。采用 $e^{i\xi x}$ 的傅里叶约定，其变换在 $|\Im\xi|<\beta-1$ 内全纯，因为 $\Lambda(n)\le\log n$ 给出紧集上的绝对一致收敛。变换在零频率严格为正，故实轴零点孤立。若两个卷积后的完整测度相同，可在稠密的非零频率集上消去该变换，再用特征函数的连续性补全所有频率。于是所有直、折路线读数相同当且仅当 $K_{s+t}=K_s*K_t$。置 $K_0=\delta_0$。方差 $v(t)$ 非负且可加，故单调并满足 $v(t)=Dt$，其中 $D\ge0$。切比雪夫不等式给出 $K_h\Rightarrow\delta_0$（$h\downarrow0$）。在较短时长的变量上加一个独立的长度 $h$ 的增量，就可把相邻时刻耦合到均方差 $Dh$。具有这些平稳独立增量的时钟因此随机连续。

`ARGUED` 在一个正时长 $T$ 准确测得完整输出 $\mu_\beta*K_T$，即可由上述消去法唯一辨识其位移律。记其特征函数为 $\phi$。若可延拓为上述时钟，$\phi$ 处处非零，否则 $\phi=\widehat K_{T/n}^{\,n}$ 会迫使每个短增量在同一频率为零，与 $K_{T/n}\Rightarrow\delta_0$ 矛盾。在实轴上取唯一满足 $L(0)=0$ 的连续对数 $L=\log\phi$。对给定的中心化有限方差标定律，延拓存在当且仅当 $\phi$ 处处非零且每个正整数 $n$ 的 $e^{L/n}$ 都是特征函数。必需性来自归一连续卷积根的唯一性。反之，用整数卷积幂得到有理数 $t/T$ 的特征函数 $e^{tL/T}$；由有理数逼近和特征函数连续性定理，公式对每个实数 $t\ge0$ 都给出概率律。原点附近 $L(\xi)=-v(T)\xi^2/2+o(\xi^2)$，所以新律中心化，方差为 $tv(T)/T$。这既给出延拓，也由随机连续性给出唯一性。

即使 $\phi$ 在实轴处处非零，卷积根条件仍有内容。例如 $X=J-p$，其中 $J$ 以概率 $p$ 取一、以概率 $1-p$ 取零，$0<p<1/2$。它满足 $|\phi(\xi)|\ge1-2p>0$。若 $X$ 是两个独立同分布增量之和，增量支撑中的任意两点 $x<y$ 都会让和的支撑包含 $2x,x+y,2y$，与 $X$ 的两点支撑矛盾；单点增量也只给单点和。这只钟的单时长读数可以准确辨认，但无法延拓为任意时长的独立增量钟。

### 整条延迟曲线、短区间与有限采样 {#jump-what-delay-data-identify}

<a id="jump-all-delay-clock-law"></a>

**若不事先列出可能的钟率，一条完整的延迟曲线能读出什么？** `MODEL` 每次制备独立抽取一个在 $[0,1]$ 上的钟率 $X$，在该次实验中保持恒定，并与抽取的零点独立。以[中心泊松谱](#jump-observer-clock-mixture)为标尺，记 $Y(t)=\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$，正纵标按重数计。冻结的临界线输入给出这项谱读数的零点解释。实验给出各个延迟的精确均值 $G(t)=\mathbb E Y(Xt)$。例如半数停钟、半数按 $1/4$ 走时，直接得到 $G(t)=[Y(0)+Y(t/4)]/2$。

`ARGUED` 对 $0<a<1$ 定义 $I_a(H)=\int_0^\infty [Y(0)-H(t)]t^{-1-a}\,dt$。核 $K_a=\int_0^\infty(1-\cos u)u^{-1-a}\,du$ 为正且有限，因分子在零点附近至多为 $u^2/2$，在远处至多为二。对每个非负被积项换元，再用 Tonelli 定理求和与取期望，可得
$$
I_a(Y)=K_a\sum_{\gamma>0}\frac{2\gamma^a}{1+\gamma^2},\qquad
\frac{I_a(G)}{I_a(Y)}=\mathbb E X^a .
$$
经典零点计数界 $N(T)=O(T\log T)$ 保证第一式收敛：在 $2^k\le\gamma<2^{k+1}$ 内，该和为 $O((1+k)2^{-k(1-a)})$。停钟样本对分子贡献为零。上例取 $a=1/2$ 时，积分比值为 $1/4$。[由特征函数求分数阶绝对矩](https://arxiv.org/abs/1809.07460)

令 $M(z)=\int_{(0,1]}x^z\,d\mu(x)$，其中 $\mu$ 是钟率的概率分布。它在 $\operatorname{Re}z>0$ 上全纯，因为每个闭的正实部下界 $b>0$ 上，$x^b|\log x|^k$ 对任意固定 $k$ 均有界。两个给出同一条完整延迟曲线的分布，其 $M$ 在 $0<a<1$ 上相等，故在整个半平面相等。特别地，所有正整数阶矩吻合，同为概率测度又给出相同零阶矩。以多项式一致逼近 $[0,1]$ 上的连续函数，即得两分布相同。停钟占比也可直接写为 $1-\lim_{a\downarrow0}M(a)$。这一唯一性结论采用全部延迟的精确均值。

<a id="jump-finite-window-stopped-fraction"></a>

**只观察到主钟时刻 $T$，怎样估计真正停止的钟占多少？** `MODEL` 沿用[完整延迟曲线](#jump-all-delay-clock-law)的独立抽样。以 $p_0=\Pr(X=0)$ 记停钟占比。将正谱权重 $2/(1+\gamma^2)$ 除以 $Y(0)$ 归一化，把 $\gamma$ 看成从该谱抽出的随机纵标，$F(t)=G(t)/Y(0)=\mathbb E\cos(\gamma Xt)$。用三角时间窗平均，并令 $\operatorname{sinc}(u)=\sin(u)/u$ 在零点取一。对余弦积分得到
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

<a id="jump-clock-law-local-logarithm"></a>

**在第一个素数幂跳跃之前，精确的短延迟曲线已经包含多少钟率信息？** `MODEL` 仍取[独立抽取的钟率](#jump-all-delay-clock-law) $X\in[0,1]$。在 $0<s<\log2$，[配对零点显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)给出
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

这些奇数阶矩足以决定钟率分布。把测度 $x\,d\mu(x)$ 经 $x\mapsto x^2$ 推到 $[0,1]$，所得测度的第 $k$ 阶矩就是 $\mathbb E X^{2k+1}$。紧区间上的多项式逼近给出该测度的唯一性。由它可恢复任意远离零的区间上的 $\mu$，再由概率归一化确定零点的质量。这个推论使用一整个开区间上无限精度的均值。[有限窗与读数误差](#jump-finite-window-stopped-fraction)

<a id="jump-clock-finite-exact-alias"></a>

**在任意有限个预先选定的延迟上，把精度提高到精确均值，能确定停钟占比吗？** `MODEL` 钟率 $x$ 可取 $[0,1]$ 中的任意有理数，且与所抽零点独立。给定延迟 $t_1,\ldots,t_m$，记 $\phi(t)=Y(t)/Y(0)$，定义单个钟率的读数向量 $v(x)=(1,\phi(t_1x),\ldots,\phi(t_mx))$。谱权重之和有限，故 $v$ 在零点连续。第一坐标用于保留总概率。

`ARGUED` 选取有限个正有理钟率 $x_1,\ldots,x_d$，使其读数向量构成所有正有理钟率读数所张成空间的一组基。这个有限维空间闭合，故也含 $v(0)$。取正有理数 $u<\min_j x_j$，写
$$
v(0)-v(u)=\sum_j a_j(u)v(x_j).
$$
在固定基下左边趋于零，所有 $a_j(u)$ 随 $u\downarrow0$ 趋于零，由第一坐标可知它们的和为零。带符号测度 $\delta_0-\delta_u-\sum_j a_j(u)\delta_{x_j}$ 在每项给定读数上的积分为零。由于支撑点各异，它的正部和负部各有质量 $W=1+\tfrac12\sum_j|a_j(u)|$。分别除以 $W$，得到在所有指定延迟上**精确同读**的两组钟率分布。它们的停钟占比分别为 $1/W$ 和零，可任意接近相差一。

任一只使用这组精确均值的估计量，在两种制备下都收到同一输入，其最坏绝对误差至少是两种占比差的一半。令 $u\downarrow0$ 得下界 $1/2$，恒报 $1/2$ 达到该界。这是对所有允许的分布取最坏情况。与[连续短延迟曲线](#jump-clock-law-local-logarithm)相比，关键的实验差别是可取得的延迟集合。

### 带零点标签的钟率读数 {#jump-clock-rate-spectral-tags}

<a id="jump-correlated-clock-spectral-label"></a>

**若观察者的钟率随所抽零点改变，所有延迟的读数还能唯一确定钟率吗？** `MODEL` 沿用[归一化正谱](#jump-all-delay-clock-law)，但允许同一记录的钟率 $X$ 与纵标 $\gamma$ 相关。取两个不同的正纵标 $g<h$，令 $r=g/h$。从这两处的谱概率中各取一份相同的质量 $\lambda>0$，剩余概率质量全部配上停钟 $X=0$。

| 被选择的纵标 | 第一种制备的钟率 | 第二种制备的钟率 |
|---|---:|---:|
| $g$ | $1$ | $r$ |
| $h$ | $r^2$ | $r$ |

`ARGUED` 第一种制备的两项频率 $\gamma X$ 依次为 $g,gr$，第二种依次为 $gr,g$。由此两条完整的 $\mathbb E\cos(\gamma Xt)$ 曲线逐点相等，两次使用的零点频率分布也相同。它们都有停钟占比 $1-2\lambda$，而第一种的平均钟率高出 $\lambda(1-r)^2>0$。若在抽取时保留纵标标签，改读 $\mathbb E[\mathbf1_{\{\gamma=g\}}\cos(\gamma Xt)]$，两种制备相差 $\lambda[\cos(gt)-\cos(grt)]$。取 $t=\pi/g$，因 $0<r<1$，差值严格为负。一次设定的带标签均值已能在这两个模型之间作出区分。该构造保持每处的谱概率，并改变钟率与纵标在同一记录中的配对。

<a id="jump-two-ordinate-clock-values"></a>

**前两个正零点给出的带标签差值有多大？** `CERT` 取[两种相关制备](#jump-correlated-clock-spectral-label)中的 $g=14.134725142$、$h=21.022039639$，各表值按 $3\cdot10^{-9}$ 的半宽包围。由 $Y(0)<0.047$，两处的单个正纵标概率均至少为 $2/[(1+h^2)\,0.047]>0.05$，因此可从每处选择全体记录的 $5\%$，其余 $90\%$ 全用停钟。将两个纵标区间代入公式，得到
$$
0.00536685<0.05(1-g/h)^2<0.00536687,\qquad
0.02422732<0.05[1+\cos(\pi g/h)]<0.02422734.
$$
第一项是两组的平均钟率差。第二项是在校准延迟 $t=\pi/g\simeq0.22226061$ 时，读数 $\mathbf1_{\{\gamma=g\}}\cos(\gamma Xt)$ 的全体平均值之差的绝对值。若只对标签为 $g$ 的记录作条件平均，需要再除以该标签的总概率。[Odlyzko 正零点表](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

### 钟率矩的测量与暗端口检出 {#jump-clock-moments-and-detection}

<a id="jump-mean-clock-three-samples"></a>

**只用三个有误差的延迟读数，平均钟率可以测到多准？** `MODEL` 沿用[对数项给出平均钟率](#jump-clock-law-local-logarithm)的标尺，以未经归一化的 $G(0),G(t),G(2t)$ 为输入，取 $0<t\le1/4$。只需这三个延迟，便可以使用估计量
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

<a id="jump-clock-shared-orthogonal-signs"></a>

**观察者是在一条路径上重复读数，还是每次重新选择路径？** `MODEL` 在[平直时空折返协议](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget)中，固定实验室总时长 $T$ 和中途时刻 $T/2$。每次选定路径参数 $\nu$ 后，将该路径的中途位移大小设为 $d=\nu cT/(1+\nu^2)$，使每半程作匀速直线运动，以 $X=\tau/T=(1-\nu^2)/(1+\nu^2)$ 记该路线的固有时比例。再把[两次理想正交读出](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-retained-clock-angle)的轴夹角标定为 $n\cdot m=X$，保留两个符号的乘积 $U=st$。同一路径可以供多份独立制备的量子比特共用，测量之间取恒等演化。这一装置规定了钟与读出轴之间的关系。

`ARGUED` 每份制备上 $\mathbb E[U\mid X]=X$。同一条记录中若两份制备共享路径，并且在给定路径后独立，则 $\mathbb E[U_1U_2]=\mathbb E X^2$；若各自独立重抽路径，则该期望为 $(\mathbb EX)^2$。差值恰为路径钟率的方差。在等权选择 $\nu=1/2$ 与 $\nu=1/3$ 的例子中，两种钟率为 $3/5,4/5$。两种协议的单份乘积均值均为 $7/10$，双份乘积均值分别为 $1/2$ 和 $49/100$。只记录 $U_1,U_2$ 是否相等也可以检验，两种相等概率相差 $1/200$。

对 $k$ 份共享路径的条件独立制备，同理得到 $\mathbb E\prod_{i=1}^kU_i=\mathbb E X^k$。若另用同一钟率分布独立抽取零点，则奇数 $k$ 的结果可以与[素数跳跃前的对数项](#jump-clock-law-local-logarithm)交叉核对。上例的三份乘积均值为 $91/250$，故零点曲线中 $t^3\log t$ 的系数应为 $91/3000$。

<a id="jump-six-delay-third-clock-moment"></a>

**只读六个延迟，能把钟率三阶矩与平均钟率分开吗？** `MODEL` 取 $t,2t,4t,8t,16t,32t$ 六个延迟，均在首个素数幂跳跃之前。定义倍增算子 $(Ef)(t)=f(2t)$，以 $P(E)=(E-1)(E-2)^2(E-4)(E-8)$ 对[短延迟曲线](#jump-clock-law-local-logarithm)作线性组合。因为 $E(t^k)=2^kt^k$，次数不超过三的多项式都被消去。对 $t\log t$，第一次施加 $E-2$ 留下 $2t\log2$，第二次又将其消去。

`ARGUED` 对 $t^3\log t$ 先施加 $E-8$，留下 $8t^3\log2$。其余因子在 $t^3$ 上再乘以 $(8-1)(8-2)^2(8-4)=1008$。原曲线这一项的系数为 $\mathbb E X^3/12$，故
$$
\frac{P(E)G(t)}{672(\log2)t^3}=\mathbb E X^3+O(t),\qquad t\downarrow0.
$$
解析部分从四阶起的余量是 $O(t^4)$，下一项对数余量为 $O(t^5(1+|\log t|))$。这些界可对所有 $[0,1]$ 上的钟率分布统一选取：在固定小圆盘内 $H(Xt)$ 的级数一致有界，$X^k|\log X|\le1/(ke)$ 对 $k\ge1$ 成立，这里的 $e$ 为自然对数的底。

将 $P$ 展开，其系数绝对值之和为 $(1+1)(1+2)^2(1+4)(1+8)=810$。若每个原始均值的误差至多为 $\epsilon$，三阶矩估计的额外误差至多为 $810\epsilon/[672(\log2)t^3]$。在足够小的误差下取 $t=\epsilon^{1/4}$，可得总误差 $O(\epsilon^{1/4})$。这个幂次是这项六点估计的保证。

<a id="jump-clock-stopped-dark-port"></a>

**一次暗端口点击能排除停钟，需要观察多少份独立记录？** `MODEL` 两种制备的先验各为一半。一种全部停钟，另一种均以给定速率 $x>0$ 运行。在同一主钟延迟 $t$，每份独立记录从归一化泊松谱重抽纵标，经过平衡干涉仪后只保留一个输出端口的比特。相位以停钟时的亮端口为零点，探测器无暗计数。记 $s=xt$，运行钟在暗端口的概率为 $p(s)=[1-Y(s)/Y(0)]/2$，停钟的暗端口概率为零。

`ARGUED` 任一记录出现暗端口便判运行，所有 $N$ 份均亮则判停钟。因为全亮在停钟时的条件概率为一，在运行时为 $(1-p(s))^N$，这个判决达到等先验最小误判概率 $(1-p(s))^N/2$。给定 $0<\alpha<1/2$ 和 $0<p(s)<1$，达到目标误判率所需的最少记录数为
$$
N_{\min}=\left\lceil\frac{\log(1/(2\alpha))}{-\log(1-p(s))}\right\rceil.
$$
[短延迟展开](#jump-clock-law-local-logarithm)给出 $p(s)=s\log(1/s)/[4Y(0)]+O(s)$。当 $s\downarrow0$、$\alpha$ 固定时，$N_{\min}\sim4Y(0)\log(1/(2\alpha))/[s\log(1/s)]$。若装置只用固定有限目录、按目录内的重新归一化权重抽取零点，逐项展开余弦则得 $p_H(s)=s^2\mathbb E_H[\gamma^2]/4+O_H(s^4)$，所需份数按 $s^{-2}$ 增长。这两种预算对应实际使用的谱带宽。此处判别的是两个指定的制备。

<a id="jump-clock-gap-shared-chebyshev"></a>

**若运行钟的速率有已知下界，共享路径的几份正交记录能把停钟比例缩小到什么范围？** `MODEL` 每组抽取同一个钟率 $X\in\{0\}\cup[\eta,1]$，其中 $0<\eta<1$。按[共享路径的标定](#jump-clock-shared-orthogonal-signs)，组内 $k\ge1$ 份独立制备在给定 $X$ 后产生条件独立的符号积 $U_i=\pm1$，满足 $\mathbb E[U_i\mid X]=X$。拥有一组完整的符号概率，就能取前 $m$ 个符号的乘积得到 $\mathbb E X^m$，$m\le k$。反过来，给定 $X=x$ 时任一符号串 $u$ 的概率是 $2^{-k}\prod_i(1+u_i x)$，因此前 $k$ 阶矩也决定全部符号概率。

`ARGUED` 设 $T_k(\cos\theta)=\cos(k\theta)$，$C=T_k((1+\eta)/(1-\eta))$。即使总体符号概率已精确测定，对停钟比例 $p_0$ 的最小最坏绝对误差仍恰为 $1/(1+C)$。取
$$
P(x)=\frac{T_k((1+\eta-2x)/(1-\eta))}{1+C}.
$$
在零点 $1-P(0)=1/(1+C)$，运行带上 $|P(x)|\le1/(1+C)$，所以由已知矩求出的 $\mathbb EP(X)$ 在所有允许分布上都达到该误差保证。

要证明这个界不可再降，取 $y_0=0$ 及 $y_{j+1}=[1+\eta-(1-\eta)\cos(j\pi/k)]/2$，$j=0,\ldots,k$。在这 $k+2$ 个依次递增的点上，$\mathbf1_{\{0\}}-P$ 等幅交替。令 $b_i=1/\prod_{l\ne i}(y_i-y_l)$。对次数至多 $k$ 的多项式写出拉格朗日插值式，比较 $x^{k+1}$ 项得到 $\sum_i b_i y_i^m=0$，$0\le m\le k$。交替权重的正部与负部等重，分别归一化即得两组前 $k$ 阶矩相同的分布。其停钟占比之差的绝对值等于 $2/(1+C)$，因为两组读数消去 $P$，而在各自支撑上余差恒为相反的极值。

取 $\eta=1/4$、$k=2$，第一组以 $9/25,16/25$ 的概率取钟率 $0,5/8$，第二组以 $4/5,1/5$ 的概率取钟率 $1/4,1$。两组的平均钟率都是 $2/5$，二阶矩都是 $1/4$。因此两份正交符号的四种可能结果逐项同分布，停钟比例却相差 $9/25$，最小最坏误差为 $9/50$。

<a id="jump-clock-block-transport"></a>

**用有限条路径、在每条上重复读出，整批钟率分布能测到多准？** `MODEL` 独立同分布地采集 $N$ 个完整记录组。每组从 $\mu$ 重新抽取钟率为 $X\in[0,1]$ 的路径，测得 $k$ 个[条件独立的符号积](#jump-clock-shared-orthogonal-signs)。给定 $X$ 时，各符号积的均值为 $X$。将该组样本均值截入 $[0,1]$ 得到 $V$。各组的读出随机性彼此独立。以这些 $V$ 的经验分布 $\widehat\mu$ 为估计。用一阶 Wasserstein 距离 $W_1$ 衡量误差，即两组分布在所有可能配对中最小的平均绝对钟率差。

`ARGUED` 在同一条路径上配对 $V$ 和 $X$。截入区间只会缩短与 $X$ 的距离，符号均值的条件方差至多为 $1/k$，故 $\mathbb E|V-X|\le1/\sqrt k$。在单位区间，$W_1$ 等于两个累积分布函数之差的绝对值积分。对 $N$ 个独立的 $V$ 使用经验分布的一致置信界并用三角不等式，得以至少 $1-\alpha$ 的概率，
$$
W_1(\widehat\mu,\mu)\le\frac1{\sqrt k}+\sqrt{\frac{\log(2/\alpha)}{2N}}.
$$
若总计可作 $B=Nk$ 份符号读出，取 $N$ 和 $k$ 均为 $\sqrt B$ 的量级，便有固定置信度下 $O(B^{-1/4})$ 的保证。[Massart 的经验分布不等式](https://doi.org/10.1214/aop/1176990746)

固定每条路径的读数份数 $k$，即使有精确的总体符号概率，也存在可算的分辨下限。令 $n=k+1$，把速率 $j/n$ 依 $j$ 的奇偶分给两组，各组内赋权 $2^{1-n}\binom nj$。$n$ 阶有限差分消去次数小于 $n$ 的多项式，因此两组前 $k$ 阶矩相同，全部 $k$ 份符号概率相同。在相邻网点间，两个累积分布之差的绝对值为 $2^{1-n}\binom{n-1}{j}$，来自交替二项和。各区间宽度为 $1/n$，相加得到 $W_1=1/n$。任一使用这些总体读数的估计量，其最坏运输误差至少为 $1/[2(k+1)]$。

<a id="jump-clock-chebyshev-observed-blocks"></a>

**一个有限批次怎样报告停钟占比？** `MODEL` 沿用[带速率间隙的共享路径读数](#jump-clock-gap-shared-chebyshev)，把该处的多项式写成 $P(x)=\sum_{m=0}^k c_m x^m$，记 $e_k=1/(1+C)$。独立同分布地采集完整记录组。每组从同一总体重新抽取一条路径，给定其钟率 $X$ 后独立生成 $k$ 个均值为 $X$ 的符号。各组的读出随机性彼此独立。在第 $i$ 组中令
$$
S_i=\sum_{m=0}^k c_m\prod_{\ell=1}^m U_{i\ell},
$$
其中空乘积为一。给定速率 $X=x$，其均值为 $P(x)$。$P$ 的 $k$ 个零点都在 $(\eta,1)$ 内，且 $P(0)>0$，所以其系数符号交替，$|S_i|\le \sum_m |c_m|=P(-1)$。用 $N$ 组的平均 $\bar S$ 估计停钟占比 $p_0$，有界独立样本均值的不等式给出：以至少 $1-\alpha$ 的概率，误差至多
$$
e_k+P(-1)\sqrt{2\log(2/\alpha)/N}.
$$
这里第一项是即使读数概率完全已知时仍须允许的偏差。

`CERT` 取 $k=2,\eta=1/4$，对调两个符号的次序再取平均，每组实际只需记录 $S=(41-80(U_1+U_2)+128U_1U_2)/50$。两正、一正一负、两负分别给出 $9/50,-87/50,329/50$。直接利用极差 $416/50$，可把上式的抽样项改为 $(416/50)\sqrt{\log(2/\alpha)/(2N)}$。取 $N=27000,\ \alpha=0.05$，这项小于 $0.069$。连同最坏偏差 $9/50$，报告的占比与真值相差小于 $0.249$ 的置信度至少为 $95\%$。

<a id="jump-clock-prime-parity"></a>

**若两群钟在同一路径上的三次符号读数具有相同的联合分布，另一种读出能区分它们吗？** `MODEL` 设一次制备抽得恒定钟率 $X$。在[共享路径上的独立副本](#jump-clock-shared-orthogonal-signs)上，每份新量子比特作两次投影测量，保留两个符号的乘积 $U$。把两条布洛赫轴的点积标定为 $X$，则该乘积的条件均值为 $X$。由[冻结的经典 RH 定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，非平凡零点的实部均为 $1/2$。第二种装置从同一个标定原点扫描主钟延迟 $t$，独立于钟率从宽度为一的完整谱中抽取带号纵坐标 $\gamma$。抽取概率正比于该纵坐标的重数除以 $1+\gamma^2$。装置读取 $\cos(\gamma Xt)$，并按全谱标度给出未归一化均值 $G(t)=\mathbb E Y(Xt)$，其中 $Y(s)=\sum_{\gamma>0}2\cos(\gamma s)/(1+\gamma^2)$，按重数计。在两个实验中保持钟群的制备方式相同。[零点显式公式与三点读数](#jump-observer-clock-mixture)

`ARGUED` 在 $[a,b]$ 上均匀放置 $n+1$ 个速率 $x_j=a+(b-a)j/n$，其中 $0<a<b\le1$ 且 $b/a<\log3/\log2$。第一群只取偶数下标，第二群只取奇数下标，各自对 $j$ 赋概率 $2^{1-n}\binom nj$。在至多 $n-1$ 个符号的实验中，每种记录的条件概率都是 $x$ 的至多 $n-1$ 次多项式，其 $n$ 阶有限差分为零，所以两群的全部符号串概率相等。[奇偶制备的矩](#jump-clock-block-transport)改在 $t_j=\log2/x_j$ 读 $G$ 的斜率跃变。每个物理延迟 $x_l t_j$ 都在 $(0,\log3)$，其中只有 $l=j$ 落在 $\log2$。链式法则给出第一群减第二群的跃高
$$
(-1)^j 2^{1-n}\binom nj\,x_j\,\frac{\log2}{\sqrt2}.
$$

`CERT` 取 $n=4,\ x_j=(16+j)/24$。三次符号读数等分布，而在 $t_2=4\log2/3$，偶数组斜率向上跳 $9\log2/(16\sqrt2)>0.275$，奇数组跃高为零。取 $\delta=0.01$，对每群钟分别测量 $t_2-\delta,t_2,t_2+\delta$ 三个均值。最近的其他跃点距中心超过 $0.048$，各物理延迟均在 $[0.5,1]$。在光滑部分，$|Y''|\le0.047+2\cosh(1/2)+e^{1/2}/(2\sinh(1/2))<4$。用三点二阶差除以 $\delta$ 估计跃高；三角窗带来的误差至多为 $4\delta$，每个均值绝对误差至多 $10^{-4}$ 时另加 $4\cdot10^{-4}/\delta$。两组各自的总误差至多 $0.08$，可用 $0.1375$ 作阈值区分。

<a id="jump-clock-arc-mixture-moments"></a>

**允许的圆弧和总预算都相同，怎样从钟读数辨认观察者怎样抽取路径？** `MODEL` 在[三事件等时实验](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget)中，每条路径各半程取恒定速度，使 $X=\tau/T=(1-\nu^2)/(1+\nu^2)$ 达到其几何上界。令 $r=2\nu/(1+\nu^2)$，则 $(r\cos\phi,r\sin\phi,X)$ 落在单位上半球。在圆弧参数的实数完备化中，考虑三种经典制备，方位角皆均匀。以概率 $a$ 均匀抽取 $\nu\in[0,1]$，以概率 $d$ 按赤道盘面积抽取投影点，以概率 $h=1-a-d$ 按半球面积抽取。每条路径在同一主钟时刻到达。假定观察者能在同一组制备上标定走钟率。

`ARGUED` 记 $m_j=\mathbb E X^j$。按盘面积或半球面积抽取时，$X$ 在 $[0,1]$ 上的密度分别为 $2x$ 和 $1$，故 $(m_1,m_3)$ 分别为 $(2/3,2/5)$ 和 $(1/2,1/4)$。均匀抽取 $\nu$ 时，把 $X=2/(1+\nu^2)-1$ 的一次和三次幂在 $[0,1]$ 积分，得到 $(\pi/2-1,3\pi/4-2)$。三个点不共线。令 $A=(\pi-3)/2>0$，可由两项读数反推
$$
d=10(3m_1/2-m_3-1/2),\qquad
a=(m_1-1/2-d/6)/A,\qquad h=1-a-d.
$$
得到的系数须均非负，才与这三类制备的混合相容。若两项矩的绝对测量误差各不超过 $0.001$，上述线性式给出 $|\Delta d|\le0.025$，且 $|\Delta a|\le(3/2+5/3)0.001/A<0.045$。

一个钟群可用两种协议测得这两项矩。在每条路径使用三个条件独立的正交符号，取第一个符号均值和三者乘积均值。也可让钟率与配对零点独立，从精确延迟曲线的 $t\log t$ 和 $t^3\log t$ 两项分别读到 $m_1/2$ 和 $m_3/12$。上面的数值误差以已经取得的矩为单位。这项反演以指定的三个候选制备为前提。[共享路径符号](#jump-clock-shared-orthogonal-signs) · [零点读数的对数系数](#jump-clock-law-local-logarithm)

<a id="jump-clock-first-prime-arc-measures"></a>

**只扫过素数 $2$，能否辨认观察者对同一圆弧族的取样？** `MODEL` 仍用[三种经典制备](#jump-clock-arc-mixture-moments)，记均匀参数、均匀盘面积和均匀半球面积的权重为 $a,d,h$。以 $L=\log2$ 为共同的主钟延迟，从独立抽取的配对零点读出 $G(t)=\mathbb E Y(tX)$，采用[未归一化的全谱单位](#jump-observer-clock-mixture)。先取四个相邻均值，形成
$$
K(u)=G(L+u)-3G(L)+3G(L-u)-G(L-2u),\qquad u>0.
$$
钟率 $X$ 越接近一，在 $L$ 之后就越早遇到第一个素数跃点。

`ARGUED` 记 $J=L/\sqrt2$。在 $\log3$ 以前，显式公式给 $Y$ 的第一个素数贡献为 $J\mathbf1_{s>L}\sinh(s-L)$。这项在 $L$ 连续，导数跳 $J$，在跃点以外满足 $y''=y$。减去它所得的延拓在 $s=L$ 光滑。在 $t=L$ 附近，将光滑部分按 $X$ 平均后仍有有界三阶导数。靠近 $X=0$ 时可用[解析项与 $\sinh(s)\log(s)/2$ 的展开](#jump-clock-law-local-logarithm)，三次求导带来因子 $X^3$。因此光滑部分对 $K(u)$ 的贡献为 $O(u^3)$。

在四个时刻中，只有 $L+u$ 可以收到该素数贡献。取参数均匀时，参与的范围是 $0\le\nu<\sqrt{u/(2L+u)}$。在此区间 $X=1-2\nu^2+O(\nu^4)$，积分的首项为 $\int_0^{\sqrt{u/(2L)}}(u-2L\nu^2)\,d\nu$，误差为 $O(u^{5/2})$。对盘面积和半球面积，$X$ 的密度在一处分别取 $2$ 和 $1$。将线性增长的素数项从 $X=L/(L+u)$ 积到一，首项分别为 $2u^2/(2L)$ 和 $u^2/(2L)$。合并得到
$$
\frac{K(u)}{J}=\frac{2a}{3\sqrt{2L}}u^{3/2}+\frac{2d+h}{2L}u^2+O(u^{5/2}).
$$
$K(u)/u^{3/2}$ 的极限给出 $a$。用 $K(2u)-2^{3/2}K(u)$ 消去第一项，再除以 $(4-2^{3/2})Ju^2/(2L)$，极限给出 $b=2d+h$，故 $d=b-1+a$，$h=2-2a-b$。若每个原始均值的绝对误差至多为 $\epsilon$，每个 $K$ 的误差至多为 $8\epsilon$。上述两尺度估计对 $b$ 的误差为 $O(\sqrt u+\epsilon/u^2)$。取 $u$ 与 $\epsilon^{2/5}$ 同阶，误差随 $\epsilon^{1/5}$ 趋零。这一结论采用给定三类制备的连续分布和全谱读数。

<a id="jump-clock-rational-grid-first-prime"></a>

**有限条有理圆弧要多密，才能看见连续制备的素数边缘？** `MODEL` 取[首个素数的四点观察](#jump-clock-first-prime-arc-measures)，沿用 $L=\log2,\ J=L/\sqrt2$，令 $u>0$ 足够小。在均匀参数制备中先单独计算素数 $2$ 对 $G(L+u)$ 的贡献 $Q(u)$。它是下式在 $0\le v\le1$ 上的积分，
$$
f_u(v)=J\sinh\!\left([(L+u)X(v)-L]_+\right),\qquad X(v)=\frac{1-v^2}{1+v^2},\qquad[z]_+=\max(z,0).
$$
把参数区间分为 $M$ 等份，在每段的左端或右端等概率选路，得到两种全部钟率均为有理数的制备。用 $Q_{\rm L},Q_{\rm R}$ 记两组有限和，各项权重均为 $1/M$。

`ARGUED` $f_u$ 从 $J\sinh u$ 单调降至零，故 $Q_{\rm R}\le Q\le Q_{\rm L}$，而两端点和相差恰好 $J\sinh(u)/M$。连续值的首项与 $u^{3/2}$ 成正比，所以 $M\sqrt u\to\infty$ 足以使相对误差趋零。固定 $M\ge2$ 时，左端制备含速率一，其初始斜率跃高为 $J/M$。右端的最快钟为 $X(1/M)$，故 $0<u\le2L/(M^2-1)$ 时还没有素数贡献。

换取联合尺度 $u=\lambda/M^2$，固定 $\lambda>0$，则
$$
\frac{M^3 Q_{\rm L}}J\longrightarrow\sum_{j\ge0}(\lambda-2Lj^2)_+,\qquad
\frac{M^3 Q_{\rm R}}J\longrightarrow\sum_{j\ge1}(\lambda-2Lj^2)_+ .
$$
能过阈的 $j$ 满足 $j^2<\lambda/(2L+\lambda/M^2)$，故求和项数一致有界。对每项展开 $\sinh$ 即得极限。取 $\lambda=2L$，左端、连续、右端的极限分别为 $2L,4L/3,0$。实际四点读数 $K(u)$ 还含 $O(u^3)$ 的光滑余项，其界在所有制备上一致，因 $X^3Y_-'''(tX)$ 在 $t$ 靠近 $L$ 时有界，其中 $Y_-$ 是扣除首个素数项的延拓。乘 $M^3$ 后这项趋零。

<a id="jump-clock-one-two-arc-mixture"></a>

**每条路径只保留一个符号，和保留两个符号，有什么可测的区别？** `MODEL` 取[三种等时重逢的制备](#jump-clock-arc-mixture-moments)，沿用权重 $a,d,h$。在每份新量子比特上顺序作两次已标定的投影测量，保留二者的符号乘积 $U$，使 $\mathbb E(U\mid X)=X$。若在同一条路径制备两个副本，它们的 $U_1,U_2$ 在给定 $X$ 时独立。此时第一项符号的均值给出 $m_1=\mathbb E X$，两符号乘积的均值给出 $m_2=\mathbb E X^2$。

`ARGUED` 均匀参数、盘面积、半球面积三种制备的 $(m_1,m_2)$ 分别为 $(\pi/2-1,\,2-\pi/2)$、$(2/3,\,1/2)$ 和 $(1/2,\,1/3)$。第一组的第二项由 $\int_0^1[2/(1+v^2)-1]^2\,dv$ 得到，另两组按密度 $2x$ 和 $1$ 积分。令 $A=(\pi-3)/2$，$\Delta=19/6-\pi>0$，从两项读数可唯一求得
$$
a=(m_2-m_1+1/6)/\Delta,\qquad d=6(m_1-1/2-Aa),\qquad h=1-a-d.
$$
只在每条独立路径上保留一个符号时，纯均匀参数制备与另一种制备有完全相同的记录分布：后者以概率 $3(\pi-3)$ 按盘面积取样，余下按半球面积取样。两者均值相同，而前者的 $m_2$ 高出 $\Delta$。在共享同一路径的两份记录中，前者的同号概率因此高出 $\Delta/2\simeq0.01254$。若中途重抽一条独立路径，同号概率成为 $(1+m_1^2)/2$，这个差异随即消失。

### 单一钟率分布的首素数恢复 {#jump-clock-single-law-first-prime}

固定钟率分布后，首个素数折点给出三个相关问题：尾量有多大、怎样恢复分布、误差如何传播。

<a id="jump-clock-first-prime-tail"></a>

**在素数 $2$ 的边缘，能从未知钟群中测出接近全速的路径占比吗？** `MODEL` 令 $0\le X\le1$ 为与零点抽样独立的钟率，$F(y)=\Pr(1-X\le y)$。沿用[首个素数的延迟扫描](#jump-clock-first-prime-arc-measures)，设 $L=\log2,\ J=L/\sqrt2,\ t=L+u,\ y=u/t$。记 $Q(u)$ 为该素数对全谱均值的贡献。用 $z$ 标记钟率距一的差，先写出 $\sinh(t(y-z)_+)$ 的一阶积分，再交换积分与期望，得到
$$
\frac{Q(u)}{Jt}=\int_0^y\cosh(t(y-z))F(z)\,dz.
$$
速率恰为一的原子也计在里面。右侧介于 $H(y)=\int_0^yF(z)\,dz$ 与 $\cosh(u)H(y)$ 之间。

`ARGUED` 对任何 $\alpha\ge0,\ C>0$，两项渐近式等价，
$$
F(y)\sim C y^\alpha\quad(y\downarrow0)
\quad\Longleftrightarrow\quad
Q(u)\sim\frac{JC}{(\alpha+1)L^\alpha}u^{\alpha+1}\quad(u\downarrow0).
$$
正向直接积分。反向先由夹逼得 $H(y)\sim C y^{\alpha+1}/(\alpha+1)$。固定 $b>1$，用 $H$ 在 $[y/b,y]$ 和 $[y,by]$ 上的两个割线斜率分别从下、上夹住单调函数 $F(y)$。先令 $y\downarrow0$，再令 $b\downarrow1$，便得到所述系数。当 $\alpha=0$ 时，$C$ 是恰好全速的占比。实测的四点差 $K(u)=Q(u)+O(u^3)$ 在 $0\le\alpha<2$ 时保留同一判据；探测三次或更高次起始项时，还需控制或扣除光滑背景。在整个扫描中，探测的是最快端附近的分布。

<a id="clock-first-prime-volterra"></a>

**扫到第二个素数之前，怎样恢复一整段钟率分布？** `MODEL` 设 $L=\log2,\ J=L/\sqrt2$，将首个素数对全谱均值的贡献 $Q(t)$ 校准出来。这里 $t$ 是主钟延迟，光滑背景的校准是实验输入。对 $0\le y\le Y<1-L/\log3$，置 $t=L/(1-y)$，$F(y)=\Pr(1-X\le y)$，$S(y)=Q(t)/(Jt)$。[端点积分公式](#jump-clock-first-prime-tail)给出 $S(y)=\int_0^y\cosh(t(y-z))F(z)\,dz$。

`ARGUED` 分布函数右连续，故即使在原子处，右导数也给出
$$
S'_+(y)=F(y)+\int_0^y k(y,z)F(z)\,dz,\qquad
k(y,z)=\frac{L(1-z)}{(1-y)^2}\sinh\!\frac{L(y-z)}{1-y}.
$$
从 $F(0)=S'_+(0)$ 起依次解此积分方程。若以 $\mathcal K$ 表示式中积分算子，在 $[0,Y]$ 有 $0\le k\le M=L\sinh(LY/(1-Y))/(1-Y)^2$，故其 $n$ 次迭代的无穷范数至多为 $(MY)^n/n!$。级数 $\sum_{n\ge0}(-\mathcal K)^nS'_+$ 一致收敛至 $F$。两组校准右斜率若处处相差至多 $\delta$，恢复出的端点分布函数至多相差 $e^{MY}\delta$。例如 $Y=1/4$ 时，放大因子小于 $1.08$，可恢复速率至少为 $3/4$ 的各级累计占比，包括端点的原子。

原始均值的误差有另一种表现。把全部质量从某个内部速率 $x$ 移到 $x+\epsilon$，两分布函数的最大差为一。在 $t<\log3$ 的范围内，校准的素数项均值只改变至多 $J(\log3)\cosh(\log3-L)\epsilon$，这是对函数 $J\sinh((tx-L)_+)$ 取利普希茨界。上式的稳定性要求控制对 $y$ 的右斜率。

<a id="jump-clock-first-prime-transport-error"></a>

**直接比较均值曲线，快钟分布还能恢复到什么精度？** `MODEL` 沿用[与速率亏损对应的扫描坐标](#jump-clock-first-prime-tail)，$0<Y<1-L/\log3,\ t=L/(1-y),\ L=\log2$。把每次的速率亏损 $1-X$ 封顶在 $Y$，研究所得分布。对两个钟群的归一化素数项 $S_i(y)=Q_i(t)/(Jt)$，设在 $[0,Y]$ 上有 $|S_1-S_2|\le\epsilon$，其中 $J=L/\sqrt2$。这里已经扣除光滑背景。令 $F_i(y)=\Pr_i(1-X\le y)$，$H_i(y)=\int_0^yF_i(z)\,dz$。

`ARGUED` 将端点积分分部积分一次，得
$$
S_i(y)=H_i(y)+\int_0^y t\sinh(t(y-z))H_i(z)\,dz .
$$
对 $T=L/(1-Y)$，核的上界为 $B=T\sinh(TY)$。积分不等式给出 $\|H_1-H_2\|_\infty\le\delta=e^{BY}\epsilon$。取 $0<h<Y$，在 $[0,Y-h]$ 用前向平均 $[H_i(y+h)-H_i(y)]/h$ 代替 $F_i(y)$。每一个单调分布函数由此引起的积分误差至多是 $h/2$，因为平移 $s$ 后的增量积分至多为 $s$。两个前向平均处处相差至多 $2\delta/h$，末端区间长为 $h$。对两封顶分布，第一运输距离是 $\int_0^Y|F_1-F_2|$，故至多为 $2h+2Y\delta/h$。若 $0<\delta<Y$，取 $h=\sqrt{Y\delta}$ 得 $4\sqrt{Y\delta}$。

平方根阶可达到。取 $2m+1$ 个点 $jY/(2m)$。第一群在两个端点各放质量 $1/(2m)$，在各偶数内部点放 $1/m$。第二群在各奇数点放 $1/m$。相邻区间的累计概率差交替取 $\pm1/(2m)$，所以运输距离为 $Y/(2m)$，而 $\|H_1-H_2\|_\infty=Y/(4m^2)$。由上式，两条均值曲线的差至多为 $(1+BY)Y/(4m^2)$。对任意钟群采用同一误差界时，因此无法把指数提高到 $1/2$ 以上。

### 两段门路径上的共用与切换 {#jump-clock-switch-two-legs}

保留同一谱探针，改变两段钟率的选取规则。首个素数处的响应于是也可能取决于两段钟率的耦合方式。

<a id="clock-first-prime-spliced-tail"></a>

**把一拍分成两半，中途重新抽取路径，会怎样改变素数谱？** `MODEL` 两半的主钟时长各为 $t/2$。在整条路径上保持同一个零点频率 $\Gamma$，独立于钟率。若两半共用速率 $X$，总相位为 $\Gamma tX$。若在中途独立重抽，两半的速率为同分布的 $X_1,X_2$，总相位为 $\Gamma tS$，其中 $S=(X_1+X_2)/2$。例如可把两段设为从同一接点出发再返回的恒速闭路，当 $X_i>0$ 时，类时闭路的速度大小取 $c\sqrt{1-X_i^2}$，每段的长度随抽得的速率调节。$X_i=0$ 表示速度趋于 $c$ 时零钟率的理想极限。相同的主钟时长和重逢事件允许这两种协议，二者的平均走钟时间相同。以下 $Y$ 采用宽度一、未归一化的配对零点全谱单位。令 $F(y)=\Pr(1-X\le y)\sim C y^\alpha$，其中 $C>0,\alpha>0$。

`ARGUED` 全程平均速率距一小于等于 $y$，要求两个钟率的亏损之和至多为 $2y$。记 $D=1-X$，对 $s>0$ 和 $0\le v\le1$，在 $D\le s$ 条件下，$D/s$ 的分布函数 $F(sv)/F(s)$ 趋于 $v^\alpha$。由于分布函数单调且极限连续，这一收敛在单位区间上一致。对第一半的亏损积分第二半通过阈值的概率，再取 $s=2y$，得
$$
\Pr(1-S\le y)\sim C^2(2y)^{2\alpha}\int_0^1(1-v)^\alpha\,d(v^\alpha).
$$
积分为 $\Gamma(\alpha+1)^2/\Gamma(2\alpha+1)$，此处 $\Gamma(\cdot)$ 表示伽马函数。由[最快钟占比与首个素数项的关系](#jump-clock-first-prime-tail)，两种制备的素数项起始幂分别为 $\alpha+1$ 和 $2\alpha+1$。若 $0<\alpha<1$，两项都可在光滑余项 $O(u^3)$ 之前，用四个主钟延迟的实测均值读出。

取[圆弧参数均匀的制备](#jump-clock-arc-mixture-moments)，$F(y)=\sqrt{y/(2-y)}$。独立重抽后有 $\Pr(1-S\le y)\sim\pi y/4$。在 $L=\log2$ 之后令 $u=t-L\downarrow0$，以 $J=L/\sqrt2$ 为单位，四点差 $K(u)/J$ 的首项在共用路径时为 $2u^{3/2}/(3\sqrt{2L})$，在中途重抽时为 $\pi u^2/(8L)$。这个比较把路径拼接所用的抽样规则落实为可测的幂次。

<a id="jump-native-two-gate-clock-coupling"></a>

**大壮门走两步与其等价门走一步，可以测出中途是否换了钟吗？** `MODEL` 在 §38.18 中，取 $G=H_{+++,+--}$（编码 $210$）和 $D=H_{---,-++}$（编码 $143$）。由 $u_\alpha^2=-u_{-\alpha}$，左右两个负号抵消，所以 $G^2=D$ 对每个输入旋子成立。把主钟时长 $t$ 分给单门，双门各用 $t/2$，另设只累积相位的被动钟，并在两步共用一个独立抽取的零点频率。单门速率为 $X$，双门为 $X_1,X_2$，三者边缘分布相同。令 $S=(X_1+X_2)/2$，$L=\log2$，$J=L/\sqrt2$。[原生门的路径比较](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-native-gates)

`ARGUED` 对 $L<t<\log3$，从均值中扣除光滑背景后，素数 $2$ 的贡献为 $J\mathbb E f(X)$ 或 $J\mathbb E f(S)$，其中 $f(x)=\sinh((tx-L)_+)$。凸性给出 $\mathbb E f(S)\le\mathbb E f(X)$。对固定 $t$，等号当且仅当几乎每次都满足 $X_1=X_2$ 或 $\max(X_1,X_2)\le L/t$。只要一个速率越过阈值且两者不同，两点间就含一段严格凸区间。这给出了钟的相关性在这个延迟上可见的条件。

`CERT` 让两个边缘都以相等概率取 $3/5,4/5$，记错配率为 $r=\Pr(X_1\ne X_2)$。在 $t_*=5L/4$，单门均值的斜率向上跳 $2J/5$。只有两半都取 $4/5$ 才能在同一处触及素数，其概率为 $(1-r)/2$。因此两步均值的跃高是 $2J(1-r)/5$。共用一个钟、独立重抽、每次交换快慢钟分别给出 $2J/5,J/5,0$。在 $t_*-\delta,t_*,t_*+\delta$ 测三个全谱均值，取 $\delta=0.005$。最近的其他跃点距中心超过 $0.12$，代入全谱函数 $Y$ 的所有累计延迟落在 $[0.5,1]$。用[三点窗的光滑曲率界](#jump-clock-prime-parity)，若每个均值的绝对误差至多 $10^{-5}$，跃高估计的误差至多 $4\delta+4\cdot10^{-5}/\delta=0.028$，三种制备的误差区间互不相交。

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

按单位半球面积选路且采用饱和的三事件钟率时，$X$ 在 $[0,1]$ 均匀。反序配对使有效速率恒为 $1/2$，在整个首个素数窗口内响应为零。同序配对的响应为 $[\cosh(t-L)-1]/t$。若两腿独立，有效速率在 $s\ge1/2$ 处的密度为 $4(1-s)$。从 $s=L/t$ 积至一，响应为 $4[\sinh(t-L)-(t-L)]/t^2$。此处三个数都采用同一素数项单位 $J$。[三种圆弧制备](#jump-clock-arc-mixture-moments)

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

**能否在第一个素数跃点以前检验每一拍的两腿是否同速？** `MODEL` 在[单门与双门的计时实验](#jump-native-two-gate-clock-coupling)中，两腿速率 $X_1,X_2\in[0,1]$ 均与单门速率 $X$ 同分布，允许任意配对。令 $S=(X_1+X_2)/2$。采用未归一化宽度一全谱 $Y$，两腿共用同一独立零点，比较单门减双门的曲线 $\mathbb E[Y(tX)-Y(tS)]$。由[素数前的对数展开](#jump-clock-law-local-logarithm)，$t\log t$ 项系数为零，因为 $\mathbb EX=\mathbb ES$。记 $t^3\log t$ 的系数为 $C$，则
$$
32C=\mathbb E\big[(X_1+X_2)(X_1-X_2)^2\big].
$$
这是因为 $12C=\mathbb EX^3-\mathbb ES^3$，而两数立方的均值减去均值的立方恰为 $3(x+y)(x-y)^2/8$。

`ARGUED` 因此 $C\ge0$，且 $C=0$ 当且仅当两腿几乎处处同速。$X_1+X_2\ge|X_1-X_2|$ 还给出 $\mathbb E|X_1-X_2|\le(32C)^{1/3}$。等概率取 $(d,0)$ 或 $(0,d)$ 即取等，任意 $0<d\le1$ 均可。若两腿速率都至少为 $\eta>0$，则均方根钟率差至多为 $\sqrt{16C/\eta}$。例如用 $3/5,4/5$ 的等权边缘，错配率为 $r$ 时 $C=7r/4000$。这些界使用已取得的对数系数；由有限延迟数据提取它还需[六点差分的读数误差界](#jump-six-delay-third-clock-moment)。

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
固定这一延迟，两个精确均值相等当且仅当两段钟率几乎处处相同。在 $t=1/10$，平方差前的系数大于 $0.0036777$。若两组均值的测量各有至多 $10^{-6}$ 的绝对误差且读到同一值，两段钟率差的均方根小于 $0.02332$。这是对校准过的两个总体均值的误差要求。把标量相位解释为实验室的固有时，还需给定仪器与世界线的对应关系。[素数前的显式公式](#jump-clock-law-local-logarithm)

<a id="jump-clock-local-entropy-of-legs"></a>

**两段钟率相差多少，会在接近零延迟的读数中留下什么？** `MODEL` 使用等时两段的被动钟，单门钟率 $X$ 与两段钟率 $X_1,X_2\in[0,1]$ 各自同分布，按宽度一的中心谱权重抽取与整对钟率独立的带符号纵标，一次记录沿用该纵标。令 $S=(X_1+X_2)/2$，以未归一化全谱读数比较 $\Delta(t)=\mathbb E[Y(tX)-Y(tS)]$。记 $h(x)=x\log x$，补定义 $h(0)=0$。因为 $\mathbb E X=\mathbb E S$，两边相同的 $t\log t$ 项及解析部分的一次项消去。剩余右斜率为
$$
\Gamma=\lim_{t\downarrow0}\frac{\Delta(t)}t
=\frac12\mathbb E\!\left[\frac{h(X_1)+h(X_2)}2-h(S)\right].
$$
在 $0<t\le1/2$，$Y(s)-h(s)/2$ 的二阶导数绝对值至多为 $3$。两端与中点之差的二阶余项估计给出 $|\Delta(t)/t-\Gamma|\le 3t\,\mathbb E(X_1-X_2)^2/8$，允许任一段钟停走。[短延迟对数展开](#jump-clock-law-local-logarithm) · [二阶导数界](#jump-mean-clock-three-samples)

`ARGUED` 令 $\mu=\mathbb E S>0$，$d=\mathbb E|X_1-X_2|$，$f(u)=[(1+u)\log(1+u)+(1-u)\log(1-u)]/2$，端点取连续值。对 $S>0$ 记 $u=|X_1-X_2|/(2S)$，其余处取 $u=0$。逐对代入得到 $2\Gamma=\mathbb E[Sf(u)]$。以 $S/\mu$ 给每对钟率加权后，$u$ 的均值为 $d/(2\mu)$。由凸性及 $f''(u)=1/(1-u^2)\ge1$ 得
$$
\Gamma\ge\frac{\mu}{2}f\!\left(\frac d{2\mu}\right)\ge\frac{d^2}{16\mu}.
$$
所有可行的 $d$ 都满足 $d\le2\min(\mu,1-\mu)$。以相同概率交换两定值 $\mu\pm d/2$，即在只给定 $\mu,d$ 的整个可行范围取到第一道下界。若 $\mu=0$，两钟率均为零。

这个斜率还有一种可以直接从有序钟率对抽样的解释。使用上述加权分布，再以概率 $X_1/(2S)$ 标记第一段，否则标记第二段。两标签的边际概率都为 $1/2$。给定有序对时，标签分布相对均匀分布的相对熵为 $f(u)$。因此有序对与标签间的互信息（自然对数）为 $2\Gamma/\mu$。这里的标签由另一道随机抽样生成。实验上读到这一互信息，需要实际执行该抽样并记录标签。

<a id="jump-clock-finite-catalogue-curvature"></a>

**有限零点目录会把同一次钟率比较的符号读反吗？** `MODEL` 在等时两段实验中，$X_1,X_2\in[0,1]$ 各与直接路径钟率 $X$ 同分布，$S=(X_1+X_2)/2$。同一独立零点纵标贯穿一次记录。设非空目录列全 $0<\gamma\le H$ 的纵标并计重，直接截断全谱和，记 $Y_H(s)=\sum_{0<\gamma\le H}2\cos(\gamma s)/(1+\gamma^2)$。比较 $\Delta_H(t)=\mathbb E[Y_H(tX)-Y_H(tS)]$。在 $0<t<\pi/(2H)$，和中每个余弦在 $[0,t]$ 上严格凹。只要两段钟率有正概率不同，就有 $\Delta_H(t)<0$。[两段钟率的接续实验](#jump-native-two-gate-clock-coupling)

`ARGUED` 取两钟率 $(0,1)$ 与 $(1,0)$ 各半，故 $S=1/2$。固定 $H$，逐项展开得到 $\Delta_H(t)=-M_{2,H}t^2/8+O_H(t^4)$，其中 $M_{2,H}=\sum_{0<\gamma\le H}2\gamma^2/(1+\gamma^2)>0$。对全谱应用 $Y(s)=A(s)+\tfrac12\sinh(s)\log s$ 的局部展开，取 $[Y(0)+Y(t)]/2-Y(t/2)$，得到 $\lim_{t\downarrow0}\Delta(t)/t=(\log2)/4$。因此，对 $\Delta_H(t)/t$ 先缩短延迟再增大目录，极限为零；交换顺序，极限为 $(\log2)/4$。[全谱在零延迟附近的展开](#jump-clock-law-local-logarithm)

还有一个可核算的有限设置。令 $s_H=H+1/2$，$U(H)=1/s_H+1/(s_H-1)+\tfrac12\log(s_H/(2\pi))$。每条未归一化均值的尾误差至多 $2U(H)/H$，故差值的尾误差至多 $4U(H)/H$。取 $H=10^4$、$t=1/10$，得到尾误差小于 $0.001475$。对上述交替钟，显式公式给 $Y''>2.942$ 于 $(0,1/10]$，故 $\Delta(t)>2.942t^2/8>0.003677$，此时有限目录已保证 $\Delta_H(t)>0.00220$。若仪器只在所保留的纵标中采样，需先把条件余弦均值乘回所保留的总权重。[纵标尾界](#jump-observer-clock-spectral-sampling)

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
第一式对函数 $\mathbf1_{[0,a]}-a$ 和 $v-S$ 用柯西不等式即得；两段各半、钟率依次为 $0,1$ 时在 $a=1/2$ 取等。第二式用 $a(1-a)\le1/4$ 和 $n=0$ 的窗内方差界。设窗宽 $b=2^{-n}$，$Q_n$ 为窗端点间的线性插值。在窗内相对位置 $z$ 处，$Q-Q_n$ 等于 $bz(1-z)$ 乘以两侧的平均钟率之差，故 $|Q-Q_n|\le b/4$。将上式应用于窗平均钟率后，用三角不等式得到 $(\mathbb E\sup_a|Q(a)-aS|^2)^{1/2}\le\sqrt{D_n/(2mt^2)}+b/4$。上述每窗钟率从零切到一的例子在 $D_n=0$ 时恰达到这项 $b/4$。[素数前显式公式](#jump-clock-law-local-logarithm)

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

短延迟展开给 $\omega_t(\epsilon)=(t\epsilon/2)\log(1/\epsilon)+O_t(\epsilon)$。即使参考与随机段的均值相同，也可有这一误差量级。取 $P=(\delta_0+\delta_1)/2$，$Q=(\delta_\epsilon+\delta_{1-\epsilon})/2$，其中 $0<\epsilon<1/2$。有序配对给 $W_1=\epsilon$，两者均值均为 $1/2$。零附近那半份读数贡献 $(t\epsilon/4)\log(1/\epsilon)+O_t(\epsilon)$，靠近单位速率的另一半贡献 $O_t(\epsilon)$。若两种制备的钟率都有共同正下界 $a$，则 $Y'$ 在 $[ta,t]$ 有界，读数偏差至多为 $t\sup_{[ta,t]}|Y'|\,\epsilon$。[零延迟附近的对数项](#jump-clock-law-local-logarithm)

<a id="jump-clock-switch-absolute-calibration"></a>

**把弧参数固定在 $1/3$ 和 $1/2$ 时，零点谱的一次短延迟比较能估计几成路径换了层吗？** `MODEL` 这两层的钟率分别为 $4/5,3/5$。沿用同一独立纵标各走 $t/2$，记 $r=\Pr(X_1\ne X_2)$。两段钟率各自与单门钟率同分布，所以两种换层方向各占 $r/2$。在总延迟 $t=1/10$，单门减两段的未归一化全谱读数恰为 $rK$，其中
$$
K=\tfrac12[Y(0.06)+Y(0.08)]-Y(0.07).
$$
同层记录的贡献逐项消去。两种换层记录都以有效钟率 $7/10$ 运行。[大壮门的被动钟实验](#jump-native-two-gate-clock-coupling)

`ARGUED` 令 $a=0.06,b=0.08$，$w(s)=\min(s-a,b-s)/2$。两次积分得 $K=\int_a^b w(s)Y''(s)\,ds$，其中 $\int_a^b w=1/20000$。显式公式给 $Y''=Y+A$，其中 $|Y|<0.047$，$A(s)=e^{s/2}/(2\sinh s)-2\cosh(s/2)$。第一项的对数导数为 $1/2-\coth s<0$，故 $A$ 递减。[首个素数信号之前的显式公式](#jump-clock-law-local-logarithm)

`CERT` 将 $[a,b]$ 等分成 $1000$ 格。在每格 $[l,h]$ 取权重 $(h-l)(w(l)+w(h))/2$，分别乘以 $A(h)$ 和 $A(l)$ 再求和。这两项给 $\int wA$ 的下界和上界，分别向外舍入为 $0.0002706740$ 和 $0.0002707772$。可用 $e^z$ 的十二次泰勒多项式复算，并以 $z^{13}/[13!(1-z/14)]$ 限制正参数余项，用倒数求负指数。计入 $Y$ 的积分误差 $0.047/20000$ 后，
$$
0.00026832<K<0.00027313.
$$
例如两条路线各自的均值误差不超过 $10^{-6}$，观测差为 $0.000135$，则 $0.486<r<0.511$。这一换层比例区间同时计入两路读数误差和无穷谱标定误差。

<a id="jump-clock-open-arc-random-cut"></a>

**从过去极点到未来极点只走一遍，怎样检验中途的累计钟差？** `MODEL` 对一条路径，令 $v(u)\in[0,1]$ 为归一化主时 $0\le u\le1$ 处的钟率，$Q(a)=\int_0^a v(u)\,du$、$S=Q(1)$。以全程平均速率运行的钟与该路径到达时都读到 $S$。中途之差为 $F(a)=Q(a)-aS$。在每条路上独立抽取一个切点，密度为 $6a(1-a)$。以概率 $a$ 读前段平均钟率 $Q(a)/a$，否则读后段平均钟率 $[S-Q(a)]/(1-a)$。记选到的钟率为 $R$。这道选择由实验者随机执行，段平均可用端点累积读数相减获得。

`ARGUED` 给定路径与切点，$R$ 的均值为 $S$，两种可能的偏差分别为 $F(a)/a$ 和 $-F(a)/(1-a)$。它们的条件方差为 $F(a)^2/[a(1-a)]$。用切点密度积分可得可复核的恒等式
$$
\mathbb E(R-S)^2=6\,\mathbb E\int_0^1 |Q(a)-aS|^2\,da .
$$
把选出的速率保持到探测结束，或用同样的探测延迟测全程均速。各记录独立按宽度一的完整零点谱抽取带符号纵标。取 $t=1/10$，未归一化的两个总体读数之差 $D=\mathbb E[Y(tR)-Y(tS)]$ 满足 $D\ge3mt^2\,\mathbb E\int_0^1|F(a)|^2da$，其中 $m=2.942$ 为 $Y''$ 的下界。因此 $D=0$ 当且仅当几乎每条路径上的钟以该路径自己的常速运行（允许零测集）。证明使用 $F$ 连续、绝对连续且 $F'=v-S$ 几乎处处成立。[全谱曲率与计时实验](#jump-native-single-delay-clock-sharing)

例如一半主时取弧参数 $\nu=1/3$，另一半取 $\nu=1/2$，速率依次为 $4/5,3/5$。此时 $S=7/10$，$F(a)=\min(a,1-a)/10$，所以 $\int F^2=1/1200$，随机读段的均方偏差为 $1/200$。在该模型中，途经赤道的累计钟读数与全程均速钟相差 $1/20$，终点读数仍然相同。

<a id="jump-clock-moving-window-blindness"></a>

**移动记忆窗的起点，能把固定切口漏掉的钟差全部找出来吗？** `MODEL` 设同一路径按主时周期一原样重复，钟率 $v(u)\in[0,1]$。这项重复制备需要单独规定。整圈平均为 $S=\int_0^1v$。从与路径独立的均匀随机起点 $U$ 读取宽 $h\in(0,1)$ 的窗平均 $R_h=h^{-1}\int_U^{U+h}v(u)\,du$，越过末端时接下一个周期。参考臂全程保持这次读到的钟率，在途臂积累一整圈。两种制备均从宽度一的中心全谱独立抽取带符号纵标，每次抽取后保持到该记录结束。用未归一化均值比较 $D_h=\mathbb E[Y(tR_h)-Y(tS)]$，取 $t=1/10$。[单延迟读数](#jump-native-single-delay-clock-sharing)

`ARGUED` 在每条路径上，对起点取平均有 $\mathbb E_U R_h=S$。记 $\widehat v_k=\int_0^1 v(u)e^{-2\pi iku}\,du$、$\operatorname{sinc}(z)=\sin(z)/z$。对窗内的傅里叶模态积分，再用帕塞瓦尔公式和谱曲率下界 $m=2.942$，得到
$$
D_h\ge\frac{mt^2}{2}\,\mathbb E\sum_{k\ne0}|\widehat v_k|^2\operatorname{sinc}^2(\pi kh).
$$
精确的 $D_h=0$ 当且仅当几乎每条路径的非零频率系数都落在 $kh\in\mathbb Z$ 的位置，因为此时窗平均恒为 $S$。最简有理窗宽 $h=p/q$ 对所有 $q$ 的倍频都失明；有限个有理窗宽一起使用，分母的最小公倍数仍给出一个盲频。任一无理窗宽的精确读数则能判定路径是否恒速。

例如 $v(u)=[1+\cos(12\pi u)]/2$ 同时避开宽 $1/2$ 和 $1/3$ 的所有平移窗。即使无理窗宽也需要精度说明：取 $v_k(u)=[1+\cos(2\pi ku)]/2$，钟率方差恒为 $1/8$，但任一固定正窗宽的平均值随 $k\to\infty$ 一致趋于 $1/2$，所以 $D_h\to0$。移动起点可以排除哪些变化，由窗宽和测量误差共同决定。

<a id="ou-rational-clock-window-powers"></a>

**不标记窗口的起点，用几个有理宽度能读出周期钟的各项频率功率？** `MODEL` 在每条制备的路径上周期重复同一个实钟速 $v(u)$，周期取一。记该路径的整周期平均为 $S$。对固定宽度 $h$，每次在该周期上独立均匀取起点 $U$，读出 $R_h=h^{-1}\int_U^{U+h}v(u)\,du$，采用周期延拓。假定可以估计同一路径上的中心二阶矩，再按相同的路径制备取平均，记为 $V(h)=\mathbb E(R_h-S)^2$。设每条路径的非零傅里叶频率满足 $1\le |k|\le N$，写 $P_k=2\mathbb E|\widehat v(k)|^2$，$k=1,\ldots,N$。

`ARGUED` 只需 $N$ 个宽度。令 $q=2N+1$，取 $h_m=m/q$、$1\le m\le N$。置 $D_m=h_m^2V(h_m)$，并以 $D_0=0$、$D_{q-m}=D_m$ 补全。对随机起点积分使异频交叉项消失，积分窗在第 $k$ 项上的振幅因子为 $|\sin(\pi k h)/(\pi k h)|$。因此
$$
D_m=\sum_{k=1}^N\frac{P_k}{2\pi^2k^2}\big(1-\cos(2\pi km/q)\big),\qquad
P_k=-\frac{8\pi^2k^2}{q}\sum_{m=1}^N D_m\cos(2\pi km/q).
$$
第二式由 $q$ 点傅里叶正交性给出。少于 $N$ 个预先选定宽度时，二阶矩关于 $N$ 项功率的线性映射有非零核。可沿其方向略微扰动小的严格正功率，得到两个不同的功率表与完全相同的读数。两者都可用均值为 $1/2$ 的小振幅余弦叠加实现，钟速保持在 $[0,1]$ 内。这就给出仅使用这些二阶矩时的最少宽度数。

若每个 $V(h_m)$ 的绝对估计误差至多为 $\epsilon$，代入反演式并求和 $\sum_{m=1}^N m^2=N(N+1)q/6$ 得
$$
|\widehat P_k-P_k|\le\frac{4\pi^2 k^2 N(N+1)}{3q^2}\,\epsilon.
$$
这是二阶矩估计误差的传播界。若已知正频率只落在有限集 $K$ 内，可选一个奇数 $q$，使各 $k\in K$ 模 $q$ 非零，且任意两项既不同余也不互为相反数。此时正交性仍可分开各功率，半网格测量矩阵的列满秩。选取 $|K|$ 个线性无关的行便足够，可由相应子矩阵的最小奇异值核验误差放大量。若两个频率落入同一非零余数对 $\{r,-r\}$，每个有理宽度 $m/q$ 对它们只能读出 $P_k/k^2$ 的和。即便功率全被恢复，均匀起点的这些二阶读数也保留不了各谐波的相位。

<a id="jump-clock-random-width-excursion"></a>

**能否随机选择窗宽，让重复路径的累计钟差都有机会进入读数？** `MODEL` 给定一条按主时周期一重复的路径，钟率为 $v\in[0,1]$，平均为 $S$。定义 $F(u)=\int_0^u(v-S)$ 并作周期延拓。取独立于路径的均匀起点 $U$，再独立地以密度 $3h^2$ 抽取窗宽 $H\in(0,1)$。读该窗平均钟率 $R$。对每条路径有 $\mathbb E(R\mid v)=S$，且
$$
\mathbb E[(R-S)^2\mid v]
=3\int_0^1\!\int_0^1 |F(u+h)-F(u)|^2\,du\,dh
=6V,\qquad V=\int_0^1(F-\bar F)^2\,du,\quad\bar F=\int_0^1F\,du .
$$
第一式中，抽窗密度抵消了取平均时的分母 $h^2$。第二式对一个完整周期积分。整圈和持窗实验采用相同的路径总体与探测时长，各记录独立按宽度一的完整中心谱抽取带符号纵标并保持。在 $t=1/10$ 比较未归一化均值，所得 $D=\mathbb E[Y(tR)-Y(tS)]\ge3mt^2\,\mathbb E V$，其中 $m=2.942$。$D=0$ 当且仅当几乎每条路径恒速至零测集。[单延迟强凸性界](#jump-native-single-delay-clock-sharing)

`ARGUED` 记 $B=\max F-\min F$。当 $0<S<1$ 时，$F'$ 介于 $-S$ 与 $1-S$。从最低点到最高点，轨迹在任一高度区间通过的时间至少是该区间宽度除以 $1-S$，返回时至少再加该宽度除以 $S$。即使中途折返，这一下界也成立：在上行段将非负连续权重 $w(F)$ 乘以 $F'\le1-S$ 再积分，下行段对 $-F'\le S$ 同理。令 $w(y)=(y-\bar F)^2$，可得
$$
V\ge\frac{1}{S(1-S)}\int_{\min F}^{\max F}(y-\bar F)^2\,dy
\ge\frac{B^3}{12S(1-S)} .
$$
取 $w=1$ 得可行范围 $B\le S(1-S)$。在此范围内，以最大斜率穿过整个高度区间并以最大下降速率返回，把剩余时间停在区间中点，即能取到方差下界。$S=0$ 或 $1$ 时路径恒速。合并两式给 $\mathbb E B^3\le D/(mt^2)$。这里的 $B$ 是沿途两时刻的最大相对钟差，观察者可以任意选择计时零点。

<a id="jump-clock-full-spectrum-peak-exposure"></a>

**随机检查中途钟差时，保留多少零点会改变所需的试验次数吗？** `MODEL` 设 $0<S<1$ 为一条可重复路径的全程平均钟率，$F(u)=\int_0^u(v-S)$，$0\le v\le1$，已知峰值 $\max |F|\ge A>0$。每次均匀独立地选取切点。两臂用同一带符号纵标比较累计钟与均速钟，假设相干、单位可见度且相位零点已校准。以 $\gamma$ 的概率 $[(1+\gamma^2)Y(0)]^{-1}$ 从完整的带符号目录抽样，按重数计。固定暴露 $t=1/10$，两臂的相对相位为 $t\gamma F(u)$。对这个制备取均值后，暗端口概率为 $[Y(0)-Y(tF(u))]/[2Y(0)]$。

`ARGUED` 记 $c=S(1-S)$。走到峰值再回到零，单位高度的上行和下行合计至少耗时 $1/c$。以端口概率这一非负偶函数加权积分，可得在 $0<A\le c$ 时的最小单次计数概率
$$
p_\infty(A)=\frac{1}{2Y(0)c}\int_0^A [Y(0)-Y(tx)]\,dx
=\frac{t}{8Y(0)c} A^2\log(1/A)+O_{t,S}(A^2).
$$
钟率先取 $1$ 再取 $0$，以最快速度走到 $A$ 后返回，然后停在 $F=0$，即取到下界。渐近式用 $Y(s)=H(s)+\frac12\sinh(s)\log s$，其中 $H$ 在零点解析。[完整零点谱在零延迟的展开](#jump-clock-law-local-logarithm)

对固定的有限目录，按所保留的质量重新归一化，记该分布的二阶矩为 $M_2=\mathbb E\gamma^2>0$。同一切割与路径优化给 $p_{\rm fin}(A)=t^2 M_2 A^3/(12c)+O(A^5)$。若要求在最差允许路径上至少看到一次计数、漏检概率至多 $\alpha\in(0,1)$，所需独立记录数为 $\lceil\log\alpha/\log(1-p)\rceil$。固定 $S,t,\alpha$ 后，完整谱的次数为 $\Theta(A^{-2}/\log(1/A))$，固定有限谱为 $\Theta(A^{-3})$。这两项只计算理想探测记录数。制备任意高纵标的仪器代价需要另行指定。

<a id="jump-clock-cut-ordinate-maximal-drift"></a>

**两只钟终点同步，途中曾相差 $A$，随机检查一次至少有多大概率看见？** `MODEL` 固定一条钟率 $v\in[0,1]$ 的路径，整程均速 $0<S=\int_0^1v<1$。在独立均匀切点 $u$，把累计钟与同一条路径的均速参考比较，记 $F(u)=\int_0^u(v-S)$、$A=\max|F|$。两臂使用同一带符号纵标，理想平衡干涉仪去除共同相位后，暗端口的条件概率为 $\sin^2(\theta F(u)/2)$，其中 $\theta$ 是所选纵标绝对值乘以已知增益和暴露时长。比较需要两臂相干、参考的 $S$ 已知、可见度为一。若需在终点读出，则须在切点后保持相对相位。[整条路径的累计读数](#jump-clock-integrated-memory-partitions)

`ARGUED` 令 $c=S(1-S)$，则 $A\le c$。例如 $F$ 达到正峰 $A$ 时，由 $F'\le1-S$ 和 $-F'\le S$，从零到峰、从峰回零分别至少用时 $A/(1-S)$ 和 $A/S$。负峰交换这两段。把任意非负连续权重 $w(F)$ 乘以这两条斜率上界并积分，即使中途折返，其在正峰两侧的总积分也至少为 $\int_0^A w(z)\,dz/c$（负峰对偶地取 $w(-z)$）。取偶函数 $w(z)=\sin^2(\theta z/2)$，得到精确的最小暗端口概率
$$
p_{\min}(\theta,A,S)=\frac{A-\sin(\theta A)/\theta}{2S(1-S)} .
$$
它对任何正 $\theta$ 都成立。钟率先取 $1$ 历时 $A/(1-S)$，再取 $0$ 历时 $A/S$，剩下时间取 $S$，即可达到该值。这里的钟率是模型参数。若把零钟率实现为相对论的类时钟，需要取趋光速的极限。

取 $\theta=4\pi$，由于 $|F|\le1/4$，端口概率随 $|F|$ 从零单调升至一；正峰与负峰给出相同读数。对可重复的同一条路径，若最大钟差至少为 $A$，每次重抽切点且独立探测，$N$ 次均无计数的概率至多为 $[1-p_{\min}(\theta,A,S)]^N$。端点相同的两只钟因此可以用中途读数作定量比较。

<a id="jump-clock-minimum-phase-exposure"></a>

**允许观察者每次调整相位增益，怎样以最低总代价探出一次中途钟差？** `MODEL` 对同一可重复路径，固定整程均速 $0<S<1$，记 $c=S(1-S)$，已知最大累计钟差至少为 $0<A\le c$。一次记录先选相位增益 $\theta>0$，再独立抽均匀切点 $u$。暗端口概率为 $\sin^2(\theta F(u)/2)$，其中 $F(u)=\int_0^u(v-S)$。把该记录的资源消耗约定为 $\theta$，累计到首次暗端口计数。这一资源标尺适用于可调暴露或参考增益的理想装置。

`ARGUED` 峰高恰为 $A$ 的三角形累计钟差以最大允许速度到峰、返回，然后保持为零。对每个 $\theta$，同一条路径都给出最小计数概率 $p_{\min}=A[1-\sin(\theta A)/(\theta A)]/(2c)$。令 $z=\theta A$，则
$$
\frac{p_{\min}}{\theta}=\frac{A^2}{2c}\frac{z-\sin z}{z^2}\le\frac{A^2}{2\pi c}.
$$
最后一个分式在 $z=\pi$ 取得唯一全局最大值。它的导数分子为 $2\sin z-z(1+\cos z)$，在 $(0,\pi)$ 为正，因为 $\tan(z/2)>z/2$；在 $(\pi,2\pi)$ 为负。对 $z\ge2\pi$ 用 $(z+1)/z^2<1/\pi$。因此固定 $\theta=\pi/A$，平均至多作 $2c/A$ 次独立试验就有首次计数，最差路径上的期望总代价为 $2\pi c/A^2$。

允许依据既有记录改变下一次的增益也不能降低这个最差值。仍取同一三角形路径，在试验 $j$ 开始前给定全部历史，其成功概率 $p_j\le\theta_j A^2/(2\pi c)$。对首次成功时刻 $T$ 几乎必然有限的策略，$\mathbb E\sum_{j=1}^T p_j=1$，因为这些条件概率的期望和就是首次成功概率之和。故 $\mathbb E\sum_{j=1}^T\theta_j\ge2\pi c/A^2$。例如 $S=1/2,A=1/20$ 时，最佳增益为 $20\pi$，最差单次成功率为 $1/10$，期望总代价为 $200\pi$。这些数值计入切点抽取之前设定的增益，每次探测的其他固定耗费仍由仪器规定。

<a id="jump-clock-fraction-of-full-peak-signal"></a>

**峰值钟差为 $A$ 时，要把零点目录扩到多高才能保留一定比例的探测信号？** `MODEL` 固定暴露 $t=1/10$，令 $w=tA$、$c=S(1-S)>0$。在均匀切点的相干暗端口实验中，仅抽取 $0<|\gamma|\le H$ 的纵标，按保留总权重 $Z_H=2\sum_{0<\gamma\le H}(1+\gamma^2)^{-1}$ 归一化，计入重数。两臂共用这一抽取。对峰值至少为 $A$ 的路径，最弱信号由最快到峰再返回的钟给出。将每个频率的端口概率沿三角形钟差积分，得到
$$
p_H(A)=\frac{A}{2cZ_H}\sum_{0<\gamma\le H}\frac{2[1-\operatorname{sinc}(w\gamma)]}{1+\gamma^2},
\qquad \operatorname{sinc}(x)=\sin(x)/x.
$$

`ARGUED` 当 $A\downarrow0$，取 $H=L/w$，固定 $L>0$，记完整目录的最弱信号为 $p_\infty(A)$。保留的比例趋于
$$
\frac{p_H(A)}{p_\infty(A)}\longrightarrow
\Phi(L)=\frac4\pi\int_0^L\frac{1-\operatorname{sinc}u}{u^2}\,du .
$$
具体地，正纵标计数 $N(T)=T[\log(T/(2\pi))-1]/(2\pi)+O(\log T)$ 表明 $w\,dN(u/w)/\log(1/w)$ 在固定正区间内弱收敛到 $du/(2\pi)$。靠近零时，被积因子 $[1-\operatorname{sinc}u]/(u^2+w^2)$ 一致有界，缩放后的计数在 $[0,\delta]$ 的质量为 $O(\delta)$（先令 $w\downarrow0$）。且 $Z_H\to Y(0)$。这就给出有限上限的积分。完整谱的系数也可从 $\operatorname{sinc}u=\int_0^1\cos(ru)\,dr$ 和 $\int_0^\infty(1-\cos v)v^{-2}dv=\pi/2$ 核对，完整积分为 $\pi/4$。当 $L$ 逐渐增大，$\Phi(L)$ 从零严格增至一，在零附近为 $2L/(3\pi)+O(L^3)$。例如 $0.5523<\Phi(3)<0.5525$，$0.9025<\Phi(13)<0.9027$。这两个数是极限比例。复算时把 $1-\operatorname{sinc}u$ 的幂级数除以 $u^2$ 后积分，将 $(-1)^{j+1}L^{2j-1}/[(2j-1)(2j+1)!]$ 从 $j=1$ 累加到 $50$，用首个省略项控制余项，再乘 $4/\pi$。[冻结临界线输入与零点谱](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

若采用每条记录收费 $t|\gamma|$ 的增益标尺，对零点计数作分部求和得 $\mathbb E_H[t|\gamma|]\sim t(\log H)^2/[2\pi Y(0)]$。每次重新独立抽取纵标和切点，下一次付费的条件只是以往尚无计数，因此直到首次计数的最差期望总代价为 $\mathbb E_H[t|\gamma|]/p_H(A)$，等价于 $[4c/(\pi\Phi(L))]A^{-2}\log(1/A)$。不截断的宽度一分布在此标尺下连单次期望代价都发散。这里的收益和成本对应同一个明确的谱抽样规则。

<a id="jump-clock-optimal-fixed-cuts"></a>

**若初、终极点已标定，还需标记几个切点，才能保证途中峰值钟差 $A$ 不会被全部漏掉？** `MODEL` 在同一可重复的开弧上固定平均钟率 $0<S<1$，记 $c=S(1-S)$、$F(u)=\int_0^u(v-S)$，其中 $0\le v\le1$。两个端点的 $F$ 都为零。允许在 $n$ 个内部标记处读取累计钟差。先考察精确读数，再计算相位端口有限次取样的误差。

`ARGUED` 若所有标记与端点都满足 $|F|\le\delta$，相邻两标记相距 $b$，距左端 $x$ 处的上偏差至多为 $\delta+\min((1-S)x,S(b-x))$。负偏差交换 $S$ 与 $1-S$。故该格内 $|F|\le\delta+cb$。特别地，若每个标记均读到零，最长一格宽为 $b_{\max}$，仍可能有峰值 $cb_{\max}$：只在该格先以钟率 $1$ 运行 $Sb_{\max}$，再以钟率 $0$ 运行 $(1-S)b_{\max}$，其余处取 $S$。这个构造也说明，模型中的零钟率若对应类时世界线，要取趋光速极限。

把 $n$ 个标记等距放置可使 $b_{\max}$ 最小，为 $1/(n+1)$。因此在所有峰值至少为 $A$ 的路径上，保证某个内部标记精确读到非零所需的最少标记数为 $\lfloor c/A\rfloor$，其中 $0<A\le c$。当 $c/A$ 为整数，少一个标记恰好可以藏下高度 $A$。即使观察者依照先前的精确读数确定下一标记，也可以在其全零读数产生的最终分割中构造同一反例。[记忆窗内的累计钟差](#jump-clock-integrated-memory-partitions)

例如 $S=1/2,A=1/20$，四个等距内部标记仍会漏检。五个等距内部标记则有一处 $|F|\ge1/120$。用独立的相干探测重复每个标记 $N$ 次，取相位增益 $\theta=4\pi$，条件暗端口概率为 $\sin^2(2\pi F)$。因为 $|F|\le1/4$，所有标记均无计数的概率至多为 $[1-\sin^2(\pi/60)]^N$。这个界以已知平均钟率与校准过的相位参考为前提。

<a id="jump-clock-unlabelled-cut-time-origin"></a>

**两条路径在每个增益下都给出同一切片直方图，能否断定它们在同一时刻有相同的钟读数？** `MODEL` 只用弧参数 $\nu=1/3,1/2$ 对应的钟率 $4/5,3/5$。把整程分成两个时间块，每块前半用快钟，后半用慢钟。路径一依次使用长度 $1/3,2/3$ 的块，路径二依次使用 $2/3,1/3$ 的块。两条路径的全程均速均为 $S=7/10$。钟差 $F(u)=\int_0^u(v-S)$ 在每块内以斜率 $\pm1/10$ 走出三角形，在块端点回到零。

`ARGUED` 长度为 $b$ 的块的峰值是 $b/20$。在块内均匀取时刻，上升段和下降段的钟差都均匀分布在 $[0,b/20]$。所以只保留均匀切点的钟差、丢弃时刻标签，两条路径的读数都服从
$$
\tfrac13\,{\rm Unif}[0,1/60]+\tfrac23\,{\rm Unif}[0,1/30].
$$
这包括任意增益与独立零点谱制备下只依赖当前钟差的读数。如果两块在同一路径上周期重复，还可从一个匿名均匀起点按任意一组固定时差作多次读数。第二条周期路径是第一条平移 $1/3$ 所得，因此全部有序读数的联合分布也相同。这个多时刻结论用到了重复制备。

保留起点极点的标记就可以实际区分。在 $u=1/3$，第一条路径有 $F=0$，第二条有 $F=1/30$。以同一已选纵标驱动均速参考和在途钟，取相位增益 $\theta=30\pi$，理想平衡合束器的暗端口概率 $\sin^2(\theta F/2)$ 分别为 $0,1$。极点标记规定了观察者将哪两个事件放在一起比较。[开弧的累计钟差读数](#jump-clock-integrated-memory-partitions)

### 由不同时长分割辨识有序钟率对 {#jump-clock-identify-ordered-pair}

在边缘钟率分布固定时改变两段时长之比，由所得读数区分联合制备的特征。

<a id="jump-clock-grid-split-reconstruction"></a>

**只改一次两段时长的比例，怎样逐一读出哪种钟率接在哪种钟率之后？** `MODEL` 规定两腿速率都属于同一个已标定的等距目录 $x_i=a+i(b-a)/(m-1)$，$0\le i<m$，其中 $m\ge2$，$0<a<b\le1$，$b/a<\log3/\log2$。有序配对 $(i,j)$ 的概率 $p_{ij}$ 未知。在两步共用一个与钟率独立的零点，在给定比例下扫描整个主钟延迟 $t$。第一步用 $t/(m+1)$，第二步用 $mt/(m+1)$。因此
$$
S_{ij}=\frac{x_i+mx_j}{m+1}=a+(i+mj)\Delta,\qquad \Delta=\frac{b-a}{m^2-1}.
$$
下标 $i+mj$ 给出 $0$ 至 $m^2-1$ 的每个整数恰好一次。

`ARGUED` 在 $t_{ij}=\log2/S_{ij}$，只有这一对速率触及首个素数，所有物理延迟都小于 $\log3$。故整个均值的斜率跃高为 $J S_{ij}p_{ij}$，其中 $J=(\log2)/\sqrt2$。除以已知因子即可恢复该格概率，包括零概率。无论选择什么时长比，$m^2$ 个有效速率都落在 $[a,b]$ 内，最小间距至多为 $\Delta$。上述比例恰好达到这个界。按主钟延迟看，最近一对在最快端，它们的间隔为 $(\log2)\Delta/[b(b-\Delta)]$。

`CERT` 取 $m=4,\ a=2/3,\ b=5/6$。按 $1:4$ 分时，十六个有效速率以 $1/90$ 为步长，最近的两个跃点相距超过 $0.0112$。用半宽 $0.003$ 的[三点窗](#jump-clock-prime-parity)在每个设定测全谱均值。所有物理延迟落在 $[0.5,1]$，光滑曲率绝对值小于四。若每个均值误差至多为 $10^{-6}$，则每个 $p_{ij}$ 的绝对误差至多为 $(4\cdot0.003+4\cdot10^{-6}/0.003)/(aJ)<0.041$。一次设定时长比需要扫描十六个跃点。

<a id="jump-clock-exchangeable-split-alias"></a>

**两半的钟群可以交换顺序，整条等半程谱能否认出它们如何配对？** `MODEL` 两半走钟率取 $x_i=2/3+i/18$，$0\le i\le3$。一次制备抽取有序下标对 $(i,j)$。联合分布关于两腿对称，探测器仅通过同一零点在全程积累的相位读出有效速率，零点独立于这对下标。

`ARGUED` 展开多项式 $H(z,w)=(z-1)(w-1)(z-w)^2$，将 $z^i w^j$ 的系数记为 $h_{ij}$。分别用 $\max(h_{ij},0)/6$ 和 $\max(-h_{ij},0)/6$ 制备两群钟。两组系数各有总质量一且都对称。因 $H(z,1)=H(1,w)=0$，单腿边缘分布相同。因 $H(z,z)=0$，$i+j$ 的分布也相同。故等半程的有效速率有同一分布，即使测量所有延迟的精确全谱均值，也无法区分两群。四个速率是在一个等距目录内产生这种可交换歧义所需的最小数目。任意两组记录之差的生成多项式都须被 $z-1,w-1,z-w$ 整除。其对称性使除去一次 $z-w$ 后所得的商反对称，在对角线上再次为零。因此每个变量的次数至少为三才能有非零差。

`CERT` 把前后两段时长调为 $t/3,2t/3$，有效速率变为 $s_k=2/3+k/54$，其中 $k=i+2j$。$H(z,z^2)$ 的六次系数为 $-3$，两群在 $s_6=7/9$ 的概率相差 $-1/2$。于 $t_*=9\log2/7$ 读出斜率跃变，第一群减第二群为 $-7\log2/(18\sqrt2)$，因为只有 $s_6$ 正好触及首个素数。三点窗半宽取 $0.005$，最近的其他跃点距中心超过 $0.020$，各物理延迟都在 $[0.5,1]$。每个原始均值误差至多 $10^{-5}$ 时，单群的跃高误差至多 $0.028$，实测差的绝对值仍超过 $0.13$。[三点跃高的误差界](#jump-clock-prime-parity)

<a id="jump-clock-splice-joint-law"></a>

**如果两腿钟率可以取连续值，要用多少种切分方式才能确定其联合分布？** `MODEL` 在 $[0,1]^2$ 上抽取有序钟率对 $(X_1,X_2)$，在两段上使用同一独立零点。将主钟时长分别取为 $wt,(1-w)t$，保持钟群的制备固定。精确的延迟曲线为 $\mathbb E Y(tS_w)$，其中 $S_w=wX_1+(1-w)X_2$。在 $0<t<\log2$ 内任取一个开区间，由[对数系数反演](#jump-clock-law-local-logarithm)可得 $S_w$ 的分布。这里每个切分方式需要一个区间的精确均值。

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

## C.9.7.8 从素数幂读数恢复路径时，反演在哪个权重下稳定？ {#jump-mangoldt-probe-stability}

[从素数幂读数恢复路径时，反演在哪个权重下稳定？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-mangoldt-probe-stability)
