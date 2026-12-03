# C.9.7 素数幂跳跃的时钟标定

下文的局部差分沿用[平滑素数余项的界](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-rh-prime-smoothing-window)中的背景项。频谱扫描沿用[成对零点的制备与参照路径](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)。

## C.9.7.1 从局部二阶差分恢复素数幂 {#jump-local-prime-power-recovery}

[从积分读数局部恢复素数幂跳跃](ch03-s04-s09-prime-power-local-recovery.md)。[二进短窗的素数绝对余项](ch03-s04-s09-prime-power-local-recovery.md#jump-dyadic-prime-remainder)。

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

<a id="jump-prime-two-three-common-gain"></a>

[用素数 2 定标并在素数 3 检验共用增益](ch03-s04-s09-prime-power-local-recovery.md#prime-local-prime-two-three-common-gain)

<a id="jump-prime-two-three-common-gain-replay"></a>

[共用增益检验的有理数包络复算](ch03-s04-s09-prime-power-local-recovery.md#prime-local-prime-two-three-common-gain-replay)

## C.9.7.5 三个有误差的函数值怎样恢复一个跳跃高度？ {#jump-noisy-function-values}

[三个有误差的函数值怎样恢复一个跳跃高度？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-noisy-function-values)

### 四次整圈采样能定位两个格点之间的素数幂吗？ {#jump-native-lap-grid}

[四次整圈采样能定位两个格点之间的素数幂吗？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-lap-grid)

<a id="jump-native-lap-two-widths"></a>

[在同一个整圈格上改变制备，能否检验格内是否有两个不同的跳跃位置？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-lap-two-widths)

### 两种泊松半宽能定位两个未知跳跃吗？ {#jump-native-four-moment-inverse}

[两种泊松半宽能定位两个未知跳跃吗？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-four-moment-inverse)

### 有限零点目录能排除 31、32 所在格内只有一处跳跃吗？ {#jump-native-lap-finite-zero-certificate}

[有限零点目录能排除 31、32 所在格内只有一处跳跃吗？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-lap-finite-zero-certificate)

### 只用素数幂，能否判定一个有限零点和的符号？ {#jump-signed-prime-power-closed-zero-sum}

把一个峰值为 $1$ 的光滑凸起放在 $\log n$ 上，半宽取小于它到两侧相邻整数对数的距离。于是，在整数对数上采样时，只有 $n$ 处有读数。例如 $n=150001$ 时，右邻点距中心为 $\log(150002/150001)>1/150002$，左邻点更远。把凸起在原点两侧成对放置，就得到偶测试。下面的构造选十个素数，各取前十二次幂，并给不同素数的凸起赋予正负号。素数端合计只有 $120$ 项。问题是，这些项能否判定一整个有限高度内的零点读数？

`ARGUED` 用经典 RH 把实际非平凡零点写成 $\rho=1/2+i\gamma$，以 $m_\gamma$ 记解析重数。令 $X=300000^{12}$、$h=1/[4(X+1)]$、$T=8000(X+1)$，令 $g$ 为下文规定的实偶测试，取 $H(t)=\int_{\mathbb R}g(u)e^{-itu}\,du$（$t\in\mathbb C$）。所求读数是 $S_T=\sum_{|\gamma|\le T}m_\gamma H(\gamma)$。正、负纵标均计入。若 $T$ 恰为纵标，该高度的项仍属于有限和。这个闭截止与 C.1 的 Landau 和共用端点约定，所用权重则是这里的 $H$。 [经典 RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [C.1 的高度截断](appendix-c.md#尖截断的陆道和)

`CERT` 对下文给定的测试数据，在所引显式公式和带重数计数界下，$S_T$ 严格落在以下区间的两个端点之间。

$$
S_T\in\frac{1}{10^{55}}
 \bigl[-9070745513978753948782663367803,\,
       -9070703273478554604049064264525\bigr].
$$

因而 $S_T<0$。绝对尾和小于 $2.113\times10^{-30}$，所以即使逐项取绝对值，这个误差也不足以改变判号。素数项利用支撑精确截断，零点端利用尾界截断。C.9.5 的平滑余项用的是正概率窗。 [精确测试数据](#jump-signed-prime-power-test-data) · [有理复算程序](#jump-signed-prime-power-zero-replay) · [C.9.5 的正概率窗](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-rh-prime-smoothing-window)

`MODEL` 若把 $S_T$ 用作原生门时钟的读数，须证明经过定标的装置确实实现了同一带符号线性泛函，包括按解析重数纳入两个符号及闭截止端点。若定标后的输出与 $S_T$ 相差至多 $\delta$，且 $\delta<9070703273478554604049064264525/10^{55}$，该输出仍为负。共享纵标的制备、门角到时间的换算和这一误差界都要由具体测量方案给出。后面的转角平均使用它自己的观测核。 [配对零点的时钟制备](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

<a id="jump-signed-prime-power-test-data"></a>

**测试数据与推导（`ARGUED`）。** 按下列顺序给素数 $p$ 配符号 $\epsilon_p$。

$$
\begin{aligned}
p&=(150001,150011,160001,160009,194483,194507,234259,234271,279847,279857),\\
\epsilon&=(1,-1,-1,1,1,-1,-1,1,1,-1).
\end{aligned}
$$

取 $c_4=1$，以四条方程 $\sum_{j=0}^4c_jW_j(k)=0$ 定出其余系数，其中 $W_j(k)=\sum_{m\in\{8+j,12+j\}}m/(k^m-1)$，$k=20,21,22,23$。有理消元核查四个非零主元。对 $n=p^r$、$1\le r\le12$，设

$$
E_n=\sum_{j=0}^4c_j\bigl(n^{-(8+j)/4}+n^{-(12+j)/4}\bigr),\qquad
a_n=\frac{\epsilon_p\sqrt n}{2\log n}E_n .
$$

令 $\phi(y)=\exp(1-1/(1-y^2))$ 在 $|y|<1$ 成立，外部及端点取零。定义

$$
g(u)=\sum_{n=p^r}a_n
 \left[\phi\!\left(\frac{u-\log n}{h}\right)
       +\phi\!\left(\frac{u+\log n}{h}\right)\right].
$$

所有 $n<X$，而 $\log(n+1)-\log n=\int_n^{n+1}dx/x>1/(n+1)\ge4h$。左邻点更远。于是正半轴的支撑区间两两不交，各自只采到一个整数对数。反射后的区间也不交，全部落在 $|u|>1$，故 $g(0)=0$。$\phi$ 在端点平坦，见下面的导数估计，因而 $g$ 是实偶光滑紧支测试。$H$ 在实轴上实值且偶。 [测试函数与 Fourier 约定](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/TestFunctions.lean#L18-L27) · [变换的积分式](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/FourierLaplace.lean#L17-L23)

取标准零点数据与已提供收敛条件的 Weil 显式公式，记 $S_\infty=\lim_{U\to\infty}S_U$。代入 $g(\pm\log n)=a_n$ 和 $\Lambda(p^r)=\log p$，得到

$$
S_\infty=P-C+I,\qquad
C=2\sum_{n=p^r}\frac{\Lambda(n)a_n}{\sqrt n}
 =\sum_{p}\sum_{r=1}^{12}\frac{\epsilon_p E_{p^r}}{r}.
$$

这里 $P$ 和 $I$ 分别为极点项和无穷处项。极点项为 $H(-i/2)+H(i/2)=\int_{\mathbb R}2\cosh(u/2)g(u)\,du$。 [标准零点数据](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/ZeroData/UnconditionalCanonicalZeroData.lean#L52-L76) · [Weil 公式](lean:D5/S3/Weil/Separator/UnconditionalExplicitFormula.explicitFormula_unconditional) · [素数项定义](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/PrimePoleTerms.lean#L18-L22) · [极点与无穷处项定义](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/PrimePoleTerms.lean#L70-L86)

在 $I$ 中用 $\psi=\Gamma'/\Gamma$。对 $t\in\mathbb R$，将 digamma 级数逐项积分得到

$$
\Re\psi(1/4+it/2)-\psi(1/4)
 =\int_0^\infty \frac{e^{-v/4}}{1-e^{-v}}\bigl(1-\cos(tv/2)\bigr)\,dv.
$$

用 $1-\cos z\le \min(2,z^2/2)$，在 $v=\min(1,1/|t|)$ 和 $v=1$ 分段，可得该积分为 $O(\log(2+|t|))$，$t=0$ 时积分为零。$H$ 快速衰减，故可交换积分。Fourier 反演给出 $(2\pi)^{-1}\int H(t)\,dt=g(0)=0$，余弦项给 $g(v/2)$。在正半轴代入 $v=2u$，再用偶性，得

$$
I=-\int_{\mathbb R}g(u)\frac{e^{-|u|/2}}{1-e^{-2|u|}}\,du.
$$

在 $n$ 所对应的两段支撑上，$\bigl||u|-\log n\bigr|\le h<1$，故极点核至多为 $e^{h/2}(\sqrt n+1/\sqrt n)<4\sqrt n$。由 $|u|>1$，无穷处核的绝对值小于 $1/(1-e^{-2})<2$。每对区间总长 $4h$，且 $0\le\phi\le1$。设 $A=\sum_{n=p^r}|a_n|$、$B=\sum_{n=p^r}\sqrt n|a_n|$，则 $|P|\le16hB$、$|I|\le8hA$。 [Digamma 级数](lean:D5/S3/Weil/ZetaGamma/GammaSeries.hasSum_digamma_series)

**闭截止的绝对尾界（`ARGUED`）。** 对 $|y|<1$ 置 $d=1-|y|$。在复圆盘 $|z-y|<d$ 中，较近端点对应的 $w=1\pm z$ 满足 $|w-d|<d$，故 $\Re(1/w)>1/(2d)$。另一个倒数的实部为正。由 $1/(1-z^2)=\tfrac12[(1-z)^{-1}+(1+z)^{-1}]$，令 Cauchy 估计的圆半径趋于 $d$，可得 $|\phi^{(k)}(y)|\le e\,k!\,d^{-k}e^{-1/(4d)}$。右端趋于零的速度快于 $d$ 的任意正幂，故各阶导数都可在端点延为零。以 $v=1/(4d)$ 积分得 $\|\phi^{(22)}\|_1\le 2e\,22!\,4^{21}\,20!$。反向用 $\int y^{22}\phi^{(22)}(y)\,dy=22!\int\phi(y)\,dy$ 及 $|y|\le1/2$ 时 $\phi(y)\ge e^{-1/3}\ge2/3$，得 $\|\phi^{(22)}\|_1\ge (2/3)22!$。

支撑互不相交，故 $D_{22}=\|g^{(22)}\|_1=2Ah^{-21}\|\phi^{(22)}\|_1$。分部积分 $22$ 次给 $|H(t)|\le D_{22}|t|^{-22}$（$t\in\mathbb R\setminus\{0\}$）。由经典 RH 及按解析重数计入两侧的闭计数界，$N(v)=\sum_{|\gamma|\le v}m_\gamma\le v[(16/5)\log v+11/5]$（$v\ge6$）。将 $|\gamma|^{-22}$ 写成 $22\int_{|\gamma|}^{\infty}v^{-23}\,dv$，仅对 $|\gamma|>T$ 求和，再用 $N(v)$ 控制被截去的计数，得到

$$
\sum_{|\gamma|>T}m_\gamma|H(\gamma)|
 \le 22D_{22}\int_T^\infty
       \bigl[(16/5)\log v+11/5\bigr]v^{-22}\,dv
 <\frac{1195546}{2205}\frac{D_{22}}{T^{21}} .
$$

这里 $\int_T^\infty v^{-22}\log v\,dv=T^{-21}[(\log T)/21+1/21^2]$，且 $\log T<161$。积分有限也保证绝对收敛。若把高度减半，同样估计可用，但 $T^{-21}$ 因子增至原来的 $2^{21}$ 倍。要在 $T/2$ 仍给真实带符号尾和 $2.113\times10^{-30}$ 的误差预算，需要另一个界，例如控制振荡抵消的估计。 [带重数计数定义](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/Mertens/Cryptids/VonMangoldtCount/Integral.lean#L273-L277) · [计数上界](lean:D5/S3/Weil/Mertens/Cryptids/VonMangoldtCount.weightedZeroCountingFunction_le_sixteen_fifths)

<a id="jump-signed-prime-power-zero-replay"></a>

**有理复算（`CERT`）。** 程序使用上述精确数据。每个四次根区间由 $b^4\le pJ^4<(b+1)^4$ 核对，其中 $J=10^{45}$。用 $[J/(b+1),J/b]$ 夹住 $p^{-1/4}$，按系数的符号取端点。程序试除验证素性并核对每个 $E_n$ 的下端为正。由 $11r<\log(p^r)<13r$ 和相邻整数平方根界得到 $A,B$ 的有理界。指数常数的界来自 $e$ 的级数，截到 $1/4!$ 后的余项小于 $1/100$。用 $hT=2000$ 及 $e<11/4$，算得 $3\times10^{-65}<D_{22}/T^{21}<3.896\times10^{-33}$。给 $-C$ 的区间两端各扩张一次 $16hB+8hA$ 的上界和尾界，再向外舍入。以下程序复算这些有理不等式，零点和的识别依赖上面的解析论证。 [精确测试数据](#jump-signed-prime-power-test-data)

```python
from fractions import Fraction as F
from math import factorial, isqrt

primes = (150001, 150011, 160001, 160009, 194483,
          194507, 234259, 234271, 279847, 279857)
signs = (1, -1, -1, 1, 1, -1, -1, 1, 1, -1)
X = 300000**12
h = F(1, 4 * (X + 1))
T = 8000 * (X + 1)
J, Q = 10**45, 10**55

def W(k, j):
    return sum(F(m, k**m - 1) for m in (8 + j, 12 + j))

def floor(x):
    return x.numerator // x.denominator

def ceil(x):
    return -floor(-x)

rows = [[W(k, j) for j in range(4)] + [-W(k, 4)]
        for k in (20, 21, 22, 23)]
for j in range(4):
    pivot = next(i for i in range(j, 4) if rows[i][j] != 0)
    rows[j], rows[pivot] = rows[pivot], rows[j]
    rows[j] = [x / rows[j][j] for x in rows[j]]
    for i in range(4):
        if i != j:
            factor = rows[i][j]
            rows[i] = [x - factor * y for x, y in zip(rows[i], rows[j])]
c = [row[-1] for row in rows] + [F(1)]
assert all(sum(c[j] * W(k, j) for j in range(5)) == 0
           for k in (20, 21, 22, 23))

e_lo = F(1359, 500)
e_hi = F(11, 4)
assert e_lo < sum(F(1, factorial(k)) for k in range(7))
assert sum(F(1, factorial(k)) for k in range(5)) + F(1, 100) < e_hi
assert e_hi**11 < min(primes) and max(primes) < e_lo**13
assert T < e_lo**161 and h * T == 2000

prime_lo = prime_hi = a_lo = a_hi = b_hi = 0
for p, sign in zip(primes, signs):
    s = isqrt(p)
    assert p > 1 and all(p % d != 0 for d in range(2, s + 1))
    b = isqrt(isqrt(p * J**4))
    assert b**4 <= p * J**4 < (b + 1)**4
    x_lo, x_hi = F(J, b + 1), F(J, b)
    for r in range(1, 13):
        lo = hi = F(0)
        for j, weight in enumerate(c):
            for m in (8 + j, 12 + j):
                v = weight * x_lo**(r * m)
                w = weight * x_hi**(r * m)
                lo += min(v, w)
                hi += max(v, w)
        assert 0 < lo <= hi
        v, w = sign * lo / r, sign * hi / r
        prime_lo += floor(Q * min(v, w))
        prime_hi += ceil(Q * max(v, w))
        a_lo += floor(Q * lo * s**r / (26 * r))
        a_hi += ceil(Q * hi * (s + 1)**r / (22 * r))
        b_hi += ceil(Q * hi * (s + 1)**(2 * r) / (22 * r))

A_lo, A_hi, B_hi = F(a_lo, Q), F(a_hi, Q), F(b_hi, Q)
derivative_lo = F(4, 3) * A_lo * factorial(22) / 2000**21
derivative_hi = 11 * A_hi * factorial(22) * 4**21 * factorial(20) / 2000**21
assert F(3, 10**65) < derivative_lo <= derivative_hi < F(3896, 10**36)
count_factor = 22 * (F(16, 5) * (F(161, 21) + F(1, 21**2)) + F(11, 105))
assert count_factor == F(1195546, 2205)
tail = count_factor * derivative_hi
assert tail < F(2113, 10**33)
correction = 16 * h * B_hi + 8 * h * A_hi
assert correction < F(2122, 10**82)
error = correction + tail
endpoints = (floor(-prime_hi - Q * error), ceil(-prime_lo + Q * error))
assert endpoints == (-9070745513978753948782663367803,
                     -9070703273478554604049064264525)
print(prime_lo, prime_hi)
print(*endpoints)
```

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

[离散的素数幂跳跃在什么尺度显出平滑密度？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-local-prime-jump-density)

<a id="jump-native-prime-common-offset"></a>

[素数幂的平滑读数能区分公共钟差和两条路线的相对延迟吗？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-prime-common-offset)

<a id="jump-native-prime-plateau-phase-lift"></a>

[原始素数计数能给随行钟的零点相位补回整周吗？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-prime-plateau-phase-lift)

## C.9.7.7 哪些观测能辨识钟律？ {#jump-clock-law-identification}

`MODEL` 令 $K_t$ 是实线上只依赖几何钟时 $t=-\log\cos a$ 的中心化有限方差位移分布，独立各段以卷积拼接。对任意 $s,t>0$，单位球上取 $P=(1,0,0)$、$A=(\cos a,\sin a,0)$、$B=(\cos b,0,\sin b)$，其中 $\cos a=e^{-s}$、$\cos b=e^{-t}$。在 $P$ 处两腿正交，端点点积为 $e^{-(s+t)}$，所以直达短弧 $AB$ 的钟时是 $s+t$。这使任意一对正时长都能由一个实际三角形检验。

`ARGUED` 令 $\mu_\beta=\sum_{n\ge2}\Lambda(n)n^{-\beta}\delta_{\log n}$，其中 $\beta>1$。采用 $e^{i\xi x}$ 的傅里叶约定，其变换在 $|\Im\xi|<\beta-1$ 内全纯，因为 $\Lambda(n)\le\log n$ 给出紧集上的绝对一致收敛。变换在零频率严格为正，故实轴零点孤立。若两个卷积后的完整测度相同，可在稠密的非零频率集上消去该变换，再用特征函数的连续性补全所有频率。于是所有直、折路线读数相同当且仅当 $K_{s+t}=K_s*K_t$。置 $K_0=\delta_0$。方差 $v(t)$ 非负且可加，故单调并满足 $v(t)=Dt$，其中 $D\ge0$。切比雪夫不等式给出 $K_h\Rightarrow\delta_0$（$h\downarrow0$）。在较短时长的变量上加一个独立的长度 $h$ 的增量，就可把相邻时刻耦合到均方差 $Dh$。具有这些平稳独立增量的时钟因此随机连续。

`ARGUED` 在一个正时长 $T$ 准确测得完整输出 $\mu_\beta*K_T$，即可由上述消去法唯一辨识其位移律。记其特征函数为 $\phi$。若可延拓为上述时钟，$\phi$ 处处非零，否则 $\phi=\widehat K_{T/n}^{\,n}$ 会迫使每个短增量在同一频率为零，与 $K_{T/n}\Rightarrow\delta_0$ 矛盾。在实轴上取唯一满足 $L(0)=0$ 的连续对数 $L=\log\phi$。对给定的中心化有限方差标定律，延拓存在当且仅当 $\phi$ 处处非零且每个正整数 $n$ 的 $e^{L/n}$ 都是特征函数。必需性来自归一连续卷积根的唯一性。反之，用整数卷积幂得到有理数 $t/T$ 的特征函数 $e^{tL/T}$；由有理数逼近和特征函数连续性定理，公式对每个实数 $t\ge0$ 都给出概率律。原点附近 $L(\xi)=-v(T)\xi^2/2+o(\xi^2)$，所以新律中心化，方差为 $tv(T)/T$。这既给出延拓，也由随机连续性给出唯一性。

即使 $\phi$ 在实轴处处非零，卷积根条件仍有内容。例如 $X=J-p$，其中 $J$ 以概率 $p$ 取一、以概率 $1-p$ 取零，$0<p<1/2$。它满足 $|\phi(\xi)|\ge1-2p>0$。若 $X$ 是两个独立同分布增量之和，增量支撑中的任意两点 $x<y$ 都会让和的支撑包含 $2x,x+y,2y$，与 $X$ 的两点支撑矛盾；单点增量也只给单点和。这只钟的单时长读数可以准确辨认，但无法延拓为任意时长的独立增量钟。

### 整条延迟曲线、短区间与有限采样 {#jump-what-delay-data-identify}

[整条延迟曲线、短区间与有限采样](ch03-s04-s09-prime-power-local-recovery.md#prime-local-what-delay-data-identify)

<a id="jump-all-delay-clock-law"></a>

[若不事先列出可能的钟率，一条完整的延迟曲线能读出什么？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-all-delay-clock-law)

<a id="jump-finite-window-stopped-fraction"></a>

[只观察到主钟时刻 $T$，怎样估计真正停止的钟占多少？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-finite-window-stopped-fraction)

<a id="jump-clock-law-local-logarithm"></a>

[在第一个素数幂跳跃之前，精确的短延迟曲线已经包含多少钟率信息？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-law-local-logarithm)

<a id="jump-clock-finite-exact-alias"></a>

[在任意有限个预先选定的延迟上，把精度提高到精确均值，能确定停钟占比吗？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-finite-exact-alias)

### 带零点标签的钟率读数 {#jump-clock-rate-spectral-tags}

[带零点标签的钟率读数](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-rate-spectral-tags)

<a id="jump-correlated-clock-spectral-label"></a>

[若观察者的钟率随所抽零点改变，所有延迟的读数还能唯一确定钟率吗？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-correlated-clock-spectral-label)

<a id="jump-two-ordinate-clock-values"></a>

[前两个正零点给出的带标签差值有多大？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-two-ordinate-clock-values)

### 钟率矩的测量与暗端口检出 {#jump-clock-moments-and-detection}

[钟率矩的测量与暗端口检出](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-moments-and-detection)

<a id="jump-mean-clock-three-samples"></a>

[只用三个有误差的延迟读数，平均钟率可以测到多准？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-mean-clock-three-samples)

<a id="jump-clock-shared-orthogonal-signs"></a>

[观察者是在一条路径上重复读数，还是每次重新选择路径？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-shared-orthogonal-signs)

<a id="jump-six-delay-third-clock-moment"></a>

[只读六个延迟，能把钟率三阶矩与平均钟率分开吗？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-six-delay-third-clock-moment)

<a id="jump-clock-stopped-dark-port"></a>

[一次暗端口点击能排除停钟，需要观察多少份独立记录？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-stopped-dark-port)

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

[两段钟率实验与推导](ch03-s04-s09-two-leg-clock-sharing.md)

- <a id="clock-first-prime-spliced-tail"></a>[把一拍分成两半，中途重新抽取路径，会怎样改变素数谱？](ch03-s04-s09-two-leg-clock-sharing.md#clock-first-prime-spliced-tail)
- <a id="jump-native-two-gate-clock-coupling"></a>[大壮门走两步与其等价门走一步，可以测出中途是否换了钟吗？](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-two-gate-clock-coupling)
- <a id="jump-native-clock-jitter-flat-window"></a>[主钟的延迟零位有偏差时，还能分辨两腿怎样换钟吗？](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-clock-jitter-flat-window)
- <a id="jump-clock-two-leg-quantile-band"></a>[只知道两腿各自的钟率分布，素数 $2$ 的响应能在多大范围内变化？](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-two-leg-quantile-band)
- <a id="jump-native-clock-crossing-bound"></a>[单门和两步门的素数贡献几乎相等时，有多少路径还能在中途把快钟换成慢钟？](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-clock-crossing-bound)
- <a id="jump-native-clock-cubic-equality"></a>[能否在第一个素数跃点以前检验每一拍的两腿是否同速？](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-clock-cubic-equality)
- <a id="jump-native-single-delay-clock-sharing"></a>[在同一延迟各读一次总体均值，怎样检验两段是否共用钟率？](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)
- <a id="jump-clock-local-entropy-of-legs"></a>[两段钟率相差多少，会在接近零延迟的读数中留下什么？](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-local-entropy-of-legs)
- <a id="jump-clock-finite-catalogue-curvature"></a>[有限零点目录会把同一次钟率比较的符号读反吗？](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-finite-catalogue-curvature)
- <a id="jump-clock-integrated-memory-partitions"></a>[即使每次到达都准时，有限记忆窗会漏掉多大的途中钟差？](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-integrated-memory-partitions)
- <a id="jump-clock-two-rate-single-zero-switch"></a>[只允许两种钟率时，能从一次相干探测中读出中途有没有换钟吗？](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-two-rate-single-zero-switch)
- <a id="jump-clock-parity-without-reference"></a>[纵标符号没有记录，参考臂也不能跟随它时，哪些双钟率仍可逐次判别换层？](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-parity-without-reference)
- <a id="jump-clock-reference-marginal-error"></a>[参考钟的制备稍有偏差，会影响“两段同速”的判断多少？](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-reference-marginal-error)
- <a id="jump-clock-switch-absolute-calibration"></a>[把弧参数固定在 $1/3$ 和 $1/2$ 时，零点谱的一次短延迟比较能估计几成路径换了层吗？](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-switch-absolute-calibration)

### 开弧、滑动时间窗与标记切点 {#jump-clock-open-arcs-and-windows}

- <a id="jump-clock-open-arc-random-cut"></a> [从过去极点到未来极点只走一遍，怎样检验中途的累计钟差？](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-open-arc-random-cut)
- <a id="jump-clock-moving-window-blindness"></a> [移动记忆窗的起点，能把固定切口漏掉的钟差全部找出来吗？](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-moving-window-blindness)
- <a id="ou-rational-clock-window-powers"></a> [不标记窗口的起点，用几个有理宽度能读出周期钟的各项频率功率？](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-ou-rational-clock-window-powers)
- <a id="ou-clock-bispectrum-reconstruction"></a> [起点没有时间标签，怎样从三次读数恢复周期内的钟速？](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-ou-clock-bispectrum-reconstruction)
- <a id="jump-clock-random-width-excursion"></a> [能否随机选择窗宽，让重复路径的累计钟差都有机会进入读数？](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-random-width-excursion)
- <a id="jump-clock-full-spectrum-peak-exposure"></a> [随机检查中途钟差时，保留多少零点会改变所需的试验次数吗？](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-full-spectrum-peak-exposure)
- <a id="jump-clock-cut-ordinate-maximal-drift"></a> [两只钟终点同步，途中曾相差 $A$，随机检查一次至少有多大概率看见？](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-cut-ordinate-maximal-drift)

- <a id="jump-clock-minimum-phase-exposure"></a> [允许观察者每次调整相位增益，怎样以最低总代价探出一次中途钟差？](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-minimum-phase-exposure)
- <a id="jump-clock-fraction-of-full-peak-signal"></a> [峰值钟差为 $A$ 时，要把零点目录扩到多高才能保留一定比例的探测信号？](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-fraction-of-full-peak-signal)
- <a id="jump-clock-optimal-fixed-cuts"></a> [若初、终极点已标定，还需标记几个切点，才能保证途中峰值钟差 $A$ 不会被全部漏掉？](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-optimal-fixed-cuts)
- <a id="jump-clock-unlabelled-cut-time-origin"></a> [两条路径在每个增益下都给出同一切片直方图，能否断定它们在同一时刻有相同的钟读数？](ch03-s04-s09-prime-power-local-recovery.md#prime-exposure-unlabelled-cut-time-origin)

<a id="jump-clock-four-pulse-paired-cuts"></a>

**丢掉绝对起点之后，保留两次观察之间的时差，还有哪些次序可以辨认？** `MODEL` 沿用钟率 $4/5,3/5$，全程均速为 $S=7/10$。每个时长为 $b$ 的时间块先用快钟走一半，再用慢钟走一半。累计钟差 $F(u)=\int_0^u(v-S)$ 在块内呈三角形，峰高 $b/20$。制备两种周期路径，四个块依次取 $C=(1,2,3,4)/10$ 或 $D=(1,3,2,4)/10$。最短块在两种制备中有不同长度的邻块，所以二者经平移或反射都不能重合。均匀切点 $U$ 的钟差却都服从 $\sum_b b\,{\rm Unif}[0,b/20]$。[无时间标签的切片](#jump-clock-unlabelled-cut-time-origin)

`ARGUED` 保留实测钟差是否超过 $1/100$ 的位 $H(u)$。在制备 $C$ 中，亮区为 $(2/5,1/2)$ 与 $(7/10,9/10)$；在 $D$ 中为 $(1/5,3/10)$ 与 $(7/10,9/10)$。每次用一个匿名均匀起点，比较 $H(U)$ 和 $H(U+\ell)$，跨周期时沿重复路径继续。对 $0.24\le\ell\le0.26$，在 $C$ 中两次都亮当且仅当起点从第一亮区进入第二亮区，两区平移后的交叠长为 $\ell-1/5$。在 $D$ 中相应交集为空。因此当 $\ell=1/4$，
$$
\mathbb E_C[H(U)H(U+1/4)]=1/20,\qquad \mathbb E_D[H(U)H(U+1/4)]=0 .
$$
若时差在上述范围内且其偏差独立于起点，在 $C$ 中每次同时亮的概率至少为 $0.04$。作 $74$ 次独立同制备的双切点读数，观察不到一次同时亮的概率至多 $0.96^{74}<0.05$。这里的阈值位要求已校准的钟差读数。两个时刻须对应同一条钟率历史。

<a id="jump-clock-pair-law-triple-witness"></a>

**若任意时差下的两次读数都同分布，路径的拼接次序是否就已确定？** `MODEL` 把一个主时周期分成十二格，编号模 $12$。两种路径的活动格分别为 $A=\{0,1,4,6\}$ 和 $B=\{0,1,3,7\}$。在活动格，前半用弧钟率 $4/5$，后半用 $3/5$；其余各格保持均速参考 $7/10$。每格结束时累计钟差 $F(u)=\int_0^u(v-7/10)$ 都回到零，活动格内的峰高为 $1/240$。用相同差数的集合构造这一时间表，来自循环群上的同差集例子。[Mandereau 等，图 1](https://doi.org/10.1080/17459737.2011.608819)

`ARGUED` 两种时间表对每个有向格差 $d$，同时占用的起始格数均为 $4$（$d=0$）、$2$（$d=6$）、$1$（其余）。两组相邻活动格的循环间距多重集分别为 $\{1,2,3,6\}$ 和 $\{1,2,4,5\}$，因此二者经平移或反射都不能重合。任取实数时差 $\ell$。均匀起点可写成 $U=(j+z)/12$，其中 $j$ 为均匀格号，$z$ 为独立的均匀格内位置。给定 $z$，第二个格号只移动了 $\lfloor z+12\ell\rfloor$ 格。由上述差数和活动格总数，两个格子活动与否的四种联合概率完全确定。两种时间表给出相同的 $(F(U),F(U+\ell))$ 全联合分布，从而在所有增益下，两时刻端口读数也无法区分它们。

各副本与参考臂已在共同的格边界校准相位。读数时从持续运行的制备中抽取观察起点，保留先前累积的相位。再取同一匿名起点的三个时刻，偏移为 $0,1/12,4/12$。表 $A$ 有且仅有一个起始格使三个时刻都活动，表 $B$ 一个也没有。给每个时刻一套独立理想干涉探测器，把登记到同一起点的副本与均速参考相比较。设标定增益 $\theta=240\pi$，条件暗端口概率为 $\sin^2(\theta F/2)$。三格同时活动时钟差相同，且沿格内起点均匀分布在 $[0,1/240]$。仪器在给定起点下独立计数，故三端口同暗的概率为
$$
P_A=\frac1{12}\frac{2}{\pi}\int_0^{\pi/2}\sin^6 z\,dz=\frac5{192},\qquad P_B=0 .
$$
在表 $A$ 上，$114$ 条独立同制备的三时刻记录仍未见一次三端口同暗的概率小于 $5\%$。这个三时刻读数保留了各副本的相对时序。[累计钟差的相干端口](#jump-clock-cut-ordinate-maximal-drift)

<a id="jump-clock-three-cut-timing-tolerance"></a>

**三时刻判别遇到切点抖动和钟差读数误差，还能区分两种路线吗？** `MODEL` 将一个周期分十二格，表 $A=\{0,1,4,6\}$、$B=\{0,1,3,7\}$ 在各自活动格内以 $4/5,3/5$ 两速各行一半，其余格以 $7/10$ 匀速。以 $7/10$ 为参考的累计钟差 $F$ 在活动格内为斜率 $\pm1/10$、峰高 $1/240$ 的三角形。各副本在同一格边界与参考对准，在运行中均匀抽取同一观察起点 $U$，在 $U,\ U+1/12+e_1,\ U+4/12+e_2$ 处各读一次。两个时差误差各不超过 $\delta$，与起点独立，彼此可以相关。每个通道在钟差读数超过 $1/480$ 时触发。[两种有理时间表](https://doi.org/10.1080/17459737.2011.608819)

`ARGUED` 在准确的钟差读数下，触发区是每个活动格中心宽 $1/24$ 的开区间。若 $2\delta<1/24$，只有相对格号 $0,1,4$ 的三个活动格才可能同时触发。表 $B$ 中无此三元组。表 $A$ 中恰有一个，三通道的交叠长度为 $1/24-[\max(0,e_1,e_2)-\min(0,e_1,e_2)]$。例如 $\delta=1/120$ 时，它至少为 $1/40$。

再允许每次钟差读数有绝对误差 $1/1200$。由三角形的斜率，阈值边界在每侧至多移动 $1/120$。每个活动格内，保证触发的中心区宽 $1/40$，可能触发的中心区宽 $7/120$。非活动格始终低于阈值。取 $\delta=1/240$，有 $7/120+2\delta<1/12$，邻格无法伪造三次同时触发。表 $B$ 仍无同时触发；表 $A$ 至少有 $1/40-2\delta=1/60$ 的起点比例保证触发。对 $179$ 次独立同制备的三切点记录，表 $A$ 的漏检概率至多为 $(59/60)^{179}<0.05$。这些误差均以主时周期为单位；每条记录需能取得该精度的累计钟差。

<a id="jump-clock-one-bit-parity-memory"></a>

**只保留一位记忆，能从三个端口读数中留下多少路线信息？** `MODEL` 在十二格表 $A=\{0,1,4,6\}$ 和 $B=\{0,1,3,7\}$ 上，比较偏移 $0,1/12,4/12$ 的三只理想暗端口，设置增益 $240\pi$。每条三时刻记录使用同一匿名观察起点，仪器保留从共同格边界累积的相位。两种路线先验各半。已知三个端口位 $X_1,X_2,X_3$ 的每个单通道及两通道分布都相同，而三位全为 $1$ 的概率相差 $d=5/192$。[三时刻端口读数](#jump-clock-pair-law-triple-witness)

`ARGUED` 对任意三位结果，把取 $0$ 的位写成 $1-X_i$，展开其概率。所有次数小于三的项在两种制备中抵消，于是有奇数次暗计数的每种结果在 $A$ 上多出 $d$，偶数次暗计数的每种结果少 $d$。两个完整结果分布的总变差因此为 $4d=5/48$。最优的一次判别只需记暗计数的奇偶，奇数选 $A$、偶数选 $B$，成功概率为
$$
\tfrac12(1+4d)=\frac{53}{96}.
$$
确切地，奇数概率分别为 $5/12$ 和 $5/16$，可由 $\sum_i\mathbb E X_i-2\sum_{i<j}\mathbb E(X_iX_j)+4\mathbb E(X_1X_2X_3)$ 复算。观察者可将记忆位初始化为零，每遇暗计数就翻转一次。零位记忆只能按先验猜测。这一最小值指等先验、单条记录的正确率。若需合并许多条记录，同为奇数的各个原始结果可以有不同似然比。

<a id="jump-clock-triple-shared-spectral-draw"></a>

**三只仪器用同一零点和各抽一个零点，会给出怎样不同的三时刻信号？** `MODEL` 用十二格的时间表 $A=\{0,1,4,6\}$ 或 $B=\{0,1,3,7\}$，各钟与参考已在同一格边界对准，三只仪器在运行中取同一均匀观察起点及偏移 $0,1/12,4/12$。表 $A$ 中三格同时活动的概率为 $1/12$，此时三处均有同一钟差 $x$，沿格内起点均匀分布于 $[0,a]$，$a=1/240$。表 $B$ 中三格从不同时活动。给定起点和所抽纵标时，三个端口的探测独立。单端口暗计数概率为 $\sin^2(t\gamma x/2)$。令 $Z=Y(0)$，全谱对每个带符号纵标赋予概率权重 $[(1+\gamma^2)Z]^{-1}$，计入重数。给定制备机制，各次纵标抽取彼此独立，均服从上述全谱分布，并且独立于观察起点和探测时长。只有指定共用一次抽取的端口复用该次抽得的纵标。设 $\ell=ta$。[累计钟差的端口制备](#jump-clock-cut-ordinate-maximal-drift)

`ARGUED` 三只仪器共用同一次抽取时，给定实际延迟 $s=tx$ 和三格活动，三端口同时暗计数的概率为
$$
K_{\rm sh}(s)=\frac{10Z-15Y(s)+6Y(2s)-Y(3s)}{32Z}.
$$
这是 $\sin^6(\gamma s/2)$ 的余弦展开。若三只仪器分别独立抽取纵标，条件概率为 $K_{\rm ind}(s)=[(Z-Y(s))/(2Z)]^3$。两种制备在表 $A$ 上的整条记录概率都按 $P=(12\ell)^{-1}\int_0^\ell K(s)\,ds$ 计算。代入全谱展开 $Y(s)=H(s)+\tfrac12\sinh(s)\log s$，取 $\ell\downarrow0$ 且 $3\ell<\log 2$，可得
$$
P_{\rm sh}\sim \frac{\ell\log(1/\ell)}{256Z},\qquad
P_{\rm ind}\sim \frac{\ell^3\log^3(1/\ell)}{3072Z^3}.
$$
第一式里三个余弦项对 $s\log s$ 的系数按 $-15+12-3=-6$ 合并。第二式对均匀格相位积分时出现 $\int_0^1 u^3du=1/4$。表 $B$ 的两种信号都为零。由此可以用相同的三个边际谱制备，实验检验仪器间是否共用一次抽取。短暴露幂次用到了完整谱；对任一固定且非空的有限纵标目录，两个概率都按 $\ell^6$ 的阶趋零。[全谱的零延迟展开](#jump-clock-law-local-logarithm)

<a id="jump-clock-proper-time-signed-three-cuts"></a>

**所有分段都由类时运动走出时，同一批重逢事件还能隐藏不同的钟差次序吗？** `MODEL` 在一维平直实验室取 $d\tau=dt\sqrt{1-v^2/c^2}$，全程主时为 $T$，用 $u=t/T$ 标记时刻。用 $|v|=3c/5,4c/5$ 实现弧参数 $\nu=1/3,1/2$ 对应的钟率 $4/5,3/5$。把周期分为十二格，每格宽 $b=1/12$。在每个半格内以规定速率正向走半程，再反向返回原空间点。表 $A=\{0,1,4,6\}$ 或 $B=\{0,1,3,7\}$ 的活动格先快钟、后慢钟，其余格先慢钟、后快钟。把换向理想化为分段惯性世界线的折点。

两种制备在每个半格端点重逢，全周期固有时都是 $7T/10$，所走的总空间长度都是 $7cT/10$。每格的最大横向距离都是 $bcT/5$。相对均速参考 $7/10$ 的归一化累计钟差 $F=(\tau-7t/10)/T$ 在每格末归零，在活动格和其余格内分别走出正、负三角形，峰值绝对值同为 $a=1/240$。因此任意时刻两种制备的 $|F|$ 都相同。只看以 $\cos(\theta F)$ 为响应的局部读数，即使增加切点数也看不到符号次序。对于匿名均匀起点，这两种制备的任意两时刻有符号钟差还具有相同联合分布。[十二格的有向差数](#jump-clock-pair-law-triple-witness)

`ARGUED` 保留已标定的正纵标并调节端口参考相位，使 $\pm1$ 输出的条件均值为 $\sin(\theta F)$。用三个在同一格边界对准的副本，在持续运行中选均匀观察时刻 $U$，同时登记 $U,U+1/12,U+4/12$ 三个读数。取 $\theta=\pi/(2a)=120\pi$，给定起点时各副本独立计数。活动格的符号为正，另一类为负。十二个起始格中，表 $A$ 有十个给出正的三符号乘积，表 $B$ 有六个。格内均值为 $\mathbb E\sin^3(\theta |F|)=4/(3\pi)$，故三通道乘积的总体均值分别为 $8/(9\pi)$ 和零。如果共同纵标的符号独立于观察起点等概率抽取且不记录，对该符号取平均便会消去三次正弦乘积的定向信号。这里的黎曼纵标是干涉仪的相位标尺，随行钟按上面的平直时空度规计算。

<a id="jump-clock-three-cut-calibration-sign"></a>

**部分副本丢失了相对时序，还能辨认十二格路径的次序吗？** `MODEL` 在两种同差时间表上，以 $0,1/12,4/12$ 的偏移读取共同观察起点的三个暗端口位 $X_i$，用相位增益 $240\pi$。每个副本与自己的参考都已在共同格边界对准并持续运行。在任一时间表中，单个通道均值为 $m=1/6$，任意两个不同通道的乘积均值为 $b=1/32$。前者是活动格比例 $1/3$ 乘以格内 $\sin^2$ 的均值 $1/2$，后者是活动格对比例 $1/12$ 乘以格内 $\sin^4$ 的均值 $3/8$。因此三个两两协方差均为 $c=b-m^2=1/288$。三端口同暗在 $A$、$B$ 上的概率分别为 $5/192,0$。[三时刻全记录的比较](#jump-clock-pair-law-triple-witness)

`ARGUED` 记三阶联合累积量 $K=\mathbb E\prod_i(X_i-m)$。代入 $K=\mathbb E(X_1X_2X_3)-3bm+2m^3$ 可得 $K_A=17/864$、$K_B=-11/1728$。独立于共同观察起点，以概率 $r_i>0$ 分别抽取相互独立的伯努利保留标志。标志为一时保留该通道的登记时刻，否则重新抽取一个均匀起点，该起点独立于原观察起点、全部保留标志和其他重抽起点。给定理想端口位后，各无记忆二值读出通道独立作用，输入 $x$ 时输出均值为 $a_i+b_i x$，其中 $b_i>0$。令 $\lambda_i=r_i b_i$。有副本失配的项至少有一个独立的中心化因子，故 $K'=(\prod_i\lambda_i)K$、$c'_{ij}=\lambda_i\lambda_j c$。于是 $K'$ 的符号可以判别方向表，两种时间表的归一化值分别为
$$
\frac{K'}{\sqrt{c'_{12}c'_{23}c'_{31}}}
=68\sqrt2\quad(A),\qquad -22\sqrt2\quad(B).
$$
若各通道的失步误差或电子读出误差彼此相关，须另行标定。

为直接估计符号，从三条独立同分布的完整输出记录 $J,K,L$ 取
$$
W=(X'_{1J}-X'_{1K})(X'_{2J}-X'_{2K})(X'_{3J}-X'_{3L}).
$$
展开并按记录独立性取均值，得 $\mathbb EW=K'$。若每个 $\lambda_i\ge1/2$，则 $|K'|\ge11/13824$。对 $10^7$ 个彼此独立且互不重用记录的三记录组，$|W|\le1$ 与 Hoeffding 界给出按样本均值符号误判的概率至多 $\exp[-10^7(11/13824)^2/2]<0.05$。这是保守的充分样本数。

<a id="jump-clock-four-cuts-unknown-common-sign"></a>

**若仪器连共同纵标的符号也没有记录，区分两条类时路径最少需要几个切点？** `MODEL` 在十二格分段惯性世界线上记 $\sigma_C(j)=+1$ 为活动格，$-1$ 为其余格，其中 $C=A$ 或 $B$。起点 $U=(j+z)/12$ 均匀。给定格内位置 $z$，钟差为 $F_C(U)=\sigma_C(j)f(z)$，其中非负三角形 $f$ 的峰高是 $1/240$。独立于观察起点 $U$ 等概率抽取一个符号 $\epsilon=\pm1$。同一条记录的各仪器共用此符号，且不记录其值。只允许仪器读取 $\epsilon F_C(U+s_i)$ 或对这些量实施共同标定的测量；偏移 $s_i$ 预先设定。[带有方向标记的类时钟](#jump-clock-proper-time-signed-three-cuts)

`ARGUED` 给定 $z$ 和至多三个偏移，令 $j_i=j+\lfloor z+12s_i\rfloor$，格号按模 $12$ 计算。至多三位取值为 $\pm1$ 的符号串的联合分布由其各子集乘积的期望确定，可将每一个指定符号的指示函数写成 $(1\pm \epsilon\sigma_C(j_i))/2$ 后相乘验证。奇数阶项经 $\epsilon$ 平均消失，剩下的两两乘积由两表共有的有向差数确定。因此任意至多三个切点的整个有符号读数分布在两条路径上相同，包括预先指定的非整格偏移。

取四个相邻格的同一格内时刻，即偏移 $0,1/12,2/12,3/12$。用已校准的正交相位读出，使各 $\pm1$ 端口结果的条件均值为 $\sin(120\pi\epsilon F)$，并使用给定起点与符号后独立计数的四个副本。十二个起始格中，表 $A$ 有八个使四个格符号的乘积为正，表 $B$ 有四个。$\epsilon^4=1$，而格内的 $\sin^4(120\pi f)$ 均值为 $3/8$，故四个结果乘积的均值分别为 $1/8$ 和 $-1/8$。这给出上述观察条件下的最少数目四。在这种乘积读出中，正值概率在 $A$ 和 $B$ 上分别为 $9/16$ 和 $7/16$。似然判别取多数票，平票时等概率选择。用 $9/16$ 的二项分布下尾复算，独立记录 $172$ 次时误判率为 $0.0501469$，$173$ 次时为 $0.0491669$。由于可丢弃额外观测，只保留每次乘积位、要求两侧误判率均至多 $5\%$ 时的最少记录数为 $173$。重复 $N=384$ 条独立同制备的四切点记录，按乘积均值的符号分类；Hoeffding 界给出的单侧误判概率至多为 $\exp(-N/128)<0.05$。

<a id="jump-clock-triple-prime-fractions"></a>

**三只仪器中有几只实际共用了一次零点抽取，能从素数信号反推吗？** `MODEL` 在十二格表 $A$ 的三切点实验中，三个活动格同时出现的概率是 $1/12$，此时共同钟差均匀分布于 $[0,a]$，$a=1/240$。三只仪器由同一宽度一中心谱律制备。三者共用一次抽取、只两者共用一次抽取、各自独立抽取的记录比例依次为 $r_3,r_2,r_1$，和为一。这些是抽样机制的比例，独立抽取也可能巧合地得到相同纵标。这些比例与观察起点、探测时长独立。给定制备机制，各次带符号纵标抽取彼此独立，均服从上述全谱分布，并且独立于观察起点和探测时长。只有指定共用一次抽取的端口复用该次抽得的纵标。给定起点和所抽纵标，三个平衡端口独立计数。写 $Z=Y(0)$、$M(s)=Y(s)/Z$，把暴露从 $t$ 换算为 $\ell=ta$。[共用纵标与独立纵标的端口模型](#jump-clock-triple-shared-spectral-draw)

`ARGUED` 三端口同暗的概率为 $P(\ell)=(12\ell)^{-1}\int_0^\ell K(s)\,ds$，其中 $K=r_3K_3+r_2K_2+r_1K_1$。在三格均活动、实际延迟为 $s$ 时，各个条件概率为

$$
K_3=\frac{10-15M(s)+6M(2s)-M(3s)}{32},\qquad
K_2=\frac{[3-4M(s)+M(2s)][1-M(s)]}{16},\qquad
K_1=\left[\frac{1-M(s)}2\right]^3 .
$$

在 $K_2$ 中，共用的两只仪器给出 $\sin^4$ 均值，独立的第三只再乘 $\sin^2$ 均值，因此三种成对共用的选择产生相同系数。

记 $L=\log2$，$D_3,D_2$ 分别为 $P''$ 在 $\ell=L/3,L/2$ 的右极限减左极限。显式公式给 $Y'$ 在 $L$ 处的跳跃为 $L/\sqrt2$。$K$ 连续，故 $[P'']_\ell=[K']_\ell/(12\ell)$。在第一处只有 $M(3\ell)$ 发生跳跃；在第二处 $M(2\ell)$ 跳跃，而 $3L/2$ 位于 $\log2$ 与 $\log3$ 之间。代入得到

$$
D_3=-\frac{3r_3}{128\sqrt2\,Z},\qquad
D_2=\frac{r_3}{16\sqrt2\,Z}+\frac{[1-M(L/2)]r_2}{48\sqrt2\,Z}.
$$

完整谱在正延迟 $L/2$ 的余弦损失严格为正，于是第一个跳跃确定 $r_3$，第二个确定 $r_2$，余量给出 $r_1$。当所有记录都共用一个纵标时，两处跳跃比 $D_2/D_3=-8/3$。这是理想总体曲线的跳跃判据；有限分辨率的仪器需另行标定导数估计误差。[首个素数的谱跳跃](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="jump-clock-prime-fractions-two-exposures"></a>[用两次定标曝光恢复比例](appendix-g-native-population-clock-calibration.md#jump-clock-prime-fractions-two-exposures)

<a id="jump-clock-labelled-prime-sharing"></a>[辨认共用纵标的通道](appendix-g-native-population-clock-calibration.md#jump-clock-labelled-prime-sharing)

<a id="jump-clock-prime-fractions-differences"></a>[由带误差的点击恢复跳幅](appendix-g-native-population-clock-calibration.md#jump-clock-prime-fractions-differences)

<a id="jump-clock-prime-fractions-short-exposures"></a>[首次跳跃以前的短曝光](appendix-g-native-population-clock-calibration.md#jump-clock-prime-fractions-short-exposures)

### 由不同时长分割辨识有序钟率对 {#jump-clock-identify-ordered-pair}

改变两段的时长比可以从首素数的斜率跳变区分有限目录上的有序钟率。连续制备需要更多比例，并且辨识依赖于联合制备在调节时保持固定。两种情形的推导及配对控制见[用时长分割辨识有序钟率](ch03-s04-s09-clock-duration-splits.md)。

## C.9.7.8 从素数幂读数恢复路径时，反演在哪个权重下稳定？ {#jump-mangoldt-probe-stability}

[从素数幂读数恢复路径时，反演在哪个权重下稳定？](ch03-s04-s09-prime-power-local-recovery.md#prime-local-mangoldt-probe-stability)

## 双延迟实验中的素数幂交点 {#jump-measured-two-delay-crossing}

<a id="jump-measured-inverse-leg-prime-diagonals"></a>

**两段弧的延迟共享一个带符号零点时，哪些素数幂可以读出？** `MODEL` 固定两个有向转轴的夹角 $\beta$，记 $K=\sin^2\beta$。每轮在转角 $s\gamma,t\gamma$ 上复用同一带符号纵坐标 $\gamma$，取居中、宽度为一的泊松律，$M(v)=\mathbb E\cos(v\gamma)$，总配对权重 $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ 按重数计。对有符号次序重叠 $r=\operatorname{tr}((AB)^\dagger BA)/2$，四元数乘法给出 $1-r=2K\sin^2(s\gamma/2)\sin^2(t\gamma/2)$。因此
$$
 R(s,t)=1-\mathbb E r=\frac K4\{2-2M(s)-2M(t)+M(s+t)+M(s-t)\}.
$$
若可调用逆向门并设置平行轴参考，只用端点概率即可校准这一总体量。在两种制备中分别测量 $AB$ 与 $AB^{-1}$ 的两项 Bell 回返概率，从平行轴制备的概率和减去夹角为 $\beta$ 的概率和。两次使用相同的联合谱律和延迟，使 $\mathbb E[\cos(s\gamma)\cos(t\gamma)]$ 抵消，而平行轴的次序重叠为一。[逆向弧段与有符号重叠](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-inverse-leg-calibrates-order)

`ARGUED` 令 $u=s+t$、$v=s-t$、$D_hf(z)=f(z+h)-2f(z)+f(z-h)$，在四个角取 $B_h=\sum_{i,j=\pm1}ijR(s+ih/2,t+jh/2)$，严格有
$$
 B_h=\frac K4\{D_hM(u)-D_hM(v)\}.
$$
当 $s,t>0$、$v\ne0$、$K>0$ 时，$4B_h/(Kh)$ 的极限为 $J(u)-J(v)$。在 $|z|=\log n$ 且 $n$ 为素数幂时，$J(z)=\Lambda(n)/(Z\sqrt n)$。在其余非零自变量处 $J(z)=0$。反射令负自变量处一阶导数右极限减左极限的跳变相同。因此两族斜线在混合读数中具有相反的符号。取交点 $u=\log4$、$v=\log2$，结果为 $(1/2-1/\sqrt2)\log2/Z<0$。改取 $u=\log3$、$v=\log2$ 后，因 $\log3/\sqrt3>\log2/\sqrt2$，结果为正。只有两项对角自变量中的原子贡献此极限。零延迟以外，来自极点和无穷处的光滑项在除以 $h$ 后趋于零。在两个正延迟相等时，$v=0$ 且 $D_hM(0)/h=Z^{-1}\log h+O(1)$，共享谱的归一化读数遂趋于 $+\infty$。平行轴上 $R$ 恒为零。[宽度为一的显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="jump-measured-two-delay-shifted-prime-crossing"></a>

**两族斜线相交时，能否分开测出两个跳变？** `ARGUED` 取[双延迟实验](#jump-measured-inverse-leg-prime-diagonals)中的校准方窗 $B_h(s,t)$ 和 $K>0$。从内部延迟 $s,t>0$ 出发，令 $u=s+t$、$v=s-t\ne0$。将第一扇方窗中心移至 $(s+h,t-h)$，保留 $u$ 并令 $v$ 变为 $v+2h$。竞争自变量的窗口现在完全位于单侧 $[v+h,v+3h]$。当 $h$ 充分小时，其中无原子，且单侧二阶导数有界，故 $4B_h(s+h,t-h)/(Kh)\to J(u)$。第二扇方窗的中心取 $(s+h,t+h)$，令 $u$ 变为 $u+2h$ 而保留 $v$，得到 $4B_h(s+h,t+h)/(Kh)\to-J(v)$。即使两条原斜线上都有素数幂，这两组设置也能分别给出两个强度。若各次试验中固定比例 $\lambda$ 共享纵坐标，其余试验的两段从同一谱律独立抽取，则这两个极限都乘以 $\lambda$。独立部分的响应为 $K(1-M(s))(1-M(t))/2$。它的四角差分是两个一阶差分之积，量级为 $O(h^2)$，因为在正延迟 $s,t$ 附近，即使遇到素数幂折点，$M$ 也局部 Lipschitz 连续。参考制备使用相同的混合比例。

在 $s=t>0$ 上情形不同。宽度为一的全谱给出 $M(t)=1+|t|\log|t|/(2Z)+O(|t|)$，从而 $h\downarrow0$ 时有 $D_hM(0)/h=Z^{-1}\log h+O(1)$。对共享制备，未平移的归一化方窗读数因此趋向 $+\infty$。要读取 $u=2s$ 处的有限跳变，可将中心移至 $(s+\sqrt h,t-\sqrt h)$，在 $h$ 充分小时仍处于内部。此时 $v=2\sqrt h$，局部显式公式在零点右侧给出 $M''(v)=O(1/v)$，因此 $|D_hM(2\sqrt h)|/h=O(\sqrt h)$，所测极限为 $J(2s)$。若一个实际延迟恰为零，则 $R(s,0)=R(0,t)=0$。内部四角测量需要两个延迟均为正，才能实施正负偏移。上述极限均针对总体均值。[零延迟处的局部对数项](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

<a id="jump-measured-two-delay-prime-noncancellation"></a>

**在内部素数幂交点，未平移的两个贡献能否严格抵消？** `ARGUED` 对共享、宽度为一的谱律和非平行转轴，在[四角混合读数](#jump-measured-inverse-leg-prime-diagonals)中令 $u=\log n$、$|v|=\log m$，其中 $n=p^a$、$m=q^b$ 都为素数幂。因 $s,t>0$ 有 $u>|v|$，故 $n>m$。两个原子强度必不相等。若 $p=q$，这是因为 $\log p/\sqrt{p^a}$ 随 $a$ 严格递减。若底数是不同的素数，强度相等将给出 $\alpha=\log p/\log q=\sqrt{p^a/q^b}$。由整数唯一分解，对数之比为无理数，而右侧的平方根又将使它成为代数数。由 Gelfond–Schneider 定理，$q^\alpha$ 应为超越数，但按定义 $q^\alpha=p$。因此，在每个这样的交点，有符号总体极限 $J(u)-J(v)$ 均非零。[Schneider，幂的超越性](https://doi.org/10.1515/crll.1935.172.65)

这种严格区分没有统一的正间隔。取 $n=2^{a+1}$、$m=2^a$，极限为 $(1/\sqrt2-1)\log2/(Z\sqrt{2^a})$，随 $a$ 增大而趋于零。若候选素数幂有上界，则可对候选对的有限差值列表逐步细化对数与平方根区间，对每一对都能得到正的分离度。实际四角测量还需将有限步长及概率估计的误差计入。

<a id="jump-measured-two-delay-neighbor-prime-resolution"></a>

**只测有限零点目录时，两个已知素数幂位置可以靠多近？** `ARGUED` 使用四角读数 $B_h$，取 $K=\sin^2\beta>0$，两段共享同一个带符号零点，宽度为一的配对权重为 $2/(1+\gamma^2)$。固定截至高度 $H$ 的前缀，记其质量为 $Z_H$，归一化余弦均值为 $M_H$，从同一目录校准 $Z_H$ 及中心差 $M_H(u)-M_H(v)$。令 $u=s+t$、$v=s-t>h>0$ 且 $u-v>h$，使四个角处的实际延迟均为正。定义
$$
 W_h(y)=\sinh\big((h-|y|)_+\big),\qquad
 I_h(x)=\int_{-h}^h W_h(y)\left(2\cosh((x+y)/2)-\frac{e^{-(x+y)/2}}{1-e^{-2(x+y)}}\right)\,dy.
$$
校正后的读数为
$$
 T_H(u,v)=
 \frac{Z_H\{4B_h/K-2(\cosh h-1)(M_H(u)-M_H(v))\}+I_h(u)-I_h(v)}{\sinh h}.
$$
由[冻结的临界线定理](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)，每个非平凡零点均在临界线上。按重数取全部带符号纵坐标，用 $W_h$ 对显式公式积分可得 $T_\infty=\sum_{m\ge2}a_m[W_h(\log m-u)-W_h(\log m-v)]/\sinh h$，其中 $a_m=\Lambda(m)/\sqrt m$。因此在有限窗宽下已经消去无穷处的背景。若遗漏质量的上界为 $U_H\ge Z-Z_H$，则
$$
 |T_H-T_\infty|\le\frac{4(1+\cosh h)U_H}{\sinh h}.
$$
因为在两个对角中心各有权重 $1,-2\cosh h,1$，而遗漏部分的每个未归一化余弦和的绝对值至多为 $U_H$。使用未归一化的和，无须假定遗漏纵坐标的相位均值。[四角校准读数](#jump-measured-inverse-leg-prime-diagonals) · [有限窗宽的显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

选取 $v$ 时要求整个参考区间 $[v-h,v+h]$ 不含任何素数幂的对数。将两个测量中心设在相距 $d>0$ 的 $x_1=\log n_1$ 和 $x_2=\log n_2$，并要求两窗的并集中仅有这两个候选位置。全谱读数为 $a_1+\rho a_2,\rho a_1+a_2$，其中 $a_i=a_{n_i}$、$\rho=W_h(d)/\sinh h$。相应逆矩阵的最大绝对行和为 $1/(1-\rho)$。若每个原始 Bell 概率的绝对误差至多为 $\epsilon$，四个角各测四项概率，给每个校正读数带来的误差至多为 $64Z_H\epsilon/(K\sinh h)$。当延迟、中心差和背景积分均精确校准时，反推出的每个强度的误差至多为
$$
 E=\frac{4(1+\cosh h)U_H+64Z_H\epsilon/K}{\sinh h\,(1-\rho)}.
$$
若两个校正读数还有独立标定的误差界，应在乘以逆矩阵的最大绝对行和之前计入。要在已知位置区别零强度与至少为 $a_{\min}$ 的强度，$2E<a_{\min}$ 足够。当 $0<d<h$ 时，分母为 $\sinh h-\sinh(h-d)$，固定 $h$ 并令 $d\downarrow0$，它渐近于 $d\cosh h$。由此可计算两窗重叠时的精度损失。

<a id="jump-measured-two-delay-primes-thirty-one-thirty-two"></a>

**有限零点目录能否分开相邻的 $31$ 与 $32=2^5$？** `CERT` 在[双窗估计](#jump-measured-two-delay-neighbor-prime-resolution)中取两轴正交、参考 $v=0.5$、半窗宽 $h=0.05$，测量中心为 $x_1=\log31$、$x_2=\log32$，每个原始 Bell 概率的绝对误差至多为 $10^{-5}$。由于 $\log(32/31)<h$，两窗重叠。并集外相邻的素数幂为 $29$ 与 $37$，参考区间内无原子。此时 $0.36489<\rho<0.36490$，每个窗口所含另一个原子的贡献都超过该原子强度的三分之一。显式公式及尾项比较中的全谱用[冻结的临界线定理](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)确定其全部带符号纵坐标。全谱中的两个强度分别为 $\log31/\sqrt{31}>0.61676$、$\log2/\sqrt{32}>0.12253$。

| 保留的正纵坐标数，配入各自的共轭项 | 遗漏质量上界 | 每个反推强度的误差界 $E$ |
|---:|---:|---:|
| $10142$ | $0.000270596$ | $0.06911$ |
| $100000$ | $0.000048200$ | $0.01308$ |

给表列纵坐标各取半径 $3\cdot10^{-9}$ 的区间，向外舍入求配对权重和，并取 $U_H=0.04614-\inf Z_H$。两次截断的最后一个正纵坐标分别约为 $9998.85$、$74920.83$。直接核验有限目录的预测时，令 $C_H(x)=2\sum_{\gamma>0}^{H}w_\gamma(\cos(h\gamma)-\cosh h)\cos(x\gamma)$，其中 $w_\gamma=2/(1+\gamma^2)$。在每个中心计算 $(C_H(x)-C_H(v)+I_h(x)-I_h(v))/\sinh h$，再对二阶矩阵求逆。为包住各背景积分，将 $[-h,h]$ 等分为 512 个闭区间，在每段求被积函数的区间包络，乘以段宽后相加。取前 $100000$ 对时，两个无噪声反推强度分别落在 $(0.61462,0.61868)$ 与 $(0.12051,0.12459)$。对实测 $B_i$，取矩阵 $A$ 的对角元为一、非对角元为 $\rho$。记 $F_i=\sum_{0<\gamma\le H}w_\gamma\cos(x_i\gamma)$，将 $x_i$ 换为 $v$ 得到 $F_v$。对偏移向量 $A^{-1}(I_h(x_i)-I_h(v)-2(\cosh h-1)(F_i-F_v))_i/\sinh h$ 的各分量取区间中点校准，同一套 512 格计算给出的各半径均小于 $0.002034$。对实测项 $4Z_H A^{-1}(B_i)_i/\sinh h$ 取 $Z_H$ 的区间中点。因 $|B_i|\le4+16\epsilon$，该步增加的标定误差小于 $4.4\cdot10^{-9}$。与 $E$ 合计后的不确定度小于 $0.0152$。在此两位置的校准响应模型内，阈值 $0.061$ 可以分开零强度和上述任一强度。[Odlyzko 零点表及精度](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [全泊松谱质量上界](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="jump-measured-two-delay-common-reference-height"></a>

**两窗共用同一参考，所需的截断高度可以降低多少？** `ARGUED` 两个[重叠窗口](#jump-measured-two-delay-neighbor-prime-resolution)均减去同一参考 $v$。将两个中心及参考处的遗漏谱贡献分别记为 $e_1,e_2,e_v$，三者绝对值均至多为 $C=2(1+\cosh h)U_H/\sinh h$。第一项反推强度的尾误差为 $(e_1-\rho e_2-(1-\rho)e_v)/(1-\rho^2)$，另一项交换中心下标。分子中三个系数的绝对值之和为二。各次原始概率测量仍按原误差计，每个强度便有较紧的界
$$
 E_{\rm ref}=\frac{4(1+\cosh h)U_H}{\sinh h(1-\rho^2)}
             +\frac{64Z_H\epsilon}{K\sinh h(1-\rho)}.
$$
保留同一参考误差在两式中的共同性，尾项即为将两次参考相减视为可分别变化时的 $1/(1+\rho)$ 倍。

`CERT` 采用 [$31$ 与 $32$ 的设置](#jump-measured-two-delay-primes-thirty-one-thirty-two)，取 $U_H=0.04614-Z_H$。代入后，上式为 $Z_H$ 的负斜率仿射函数，故随 $Z_H$ 严格递减。给表列纵坐标各取半径 $3\cdot10^{-9}$ 的区间，前 $7877$、$7878$ 对所得的界分别介于 $(0.06126878,0.06126880)$、$(0.06126307,0.06126309)$，而较小强度的一半为 $\log2/(2\sqrt{32})\in(0.06126613,0.06126614)$。因此当背景与中心量精确标定时，$7878$ 对是首次满足此充分不等式的前缀，末个正纵坐标约为 $8041.48509$。此时余量约为 $0.000003$。取前 $10142$ 对，界降到 $0.050880$ 以下，每个强度再计入 $0.01038$ 的标定误差仍低于较小强度的一半。上述比较使用相同的两个候选位置和相同的四角窗口。

## 从素数幂读数恢复路径时，反演在哪个权重下稳定？ {#jump-calibrated-mangoldt-probe-stability}

`ARGUED` 前述消去探针的论证给出精确读数的唯一性。有噪声时还需要知道除以探针乘子会把误差放大多少。对 $\beta>1$ 保留原始权重 $\mu_\beta$，其傅里叶乘子是 $P_\beta(\xi)=-\zeta'(\beta-i\xi)/\zeta(\beta-i\xi)$。全频段上最小的乘子模为

$$
m_\beta=\inf_{\xi\in\mathbb R}|P_\beta(\xi)|
=\max\left(0,\frac{2\log 2}{2^\beta-2^{-\beta}}+\frac{\zeta'(\beta)}{\zeta(\beta)}\right).
$$

若 $m_\beta>0$，则从观测误差反推路径误差的 $L^2$ 算子范数恰为 $1/m_\beta$。若 $m_\beta=0$，可把单位范数的误差集中在乘子任意小的频带；连续性给出有正长度的此类频带。

`ARGUED` 由绝对收敛的欧拉积，令 $q=p^{-\beta}$、$z=e^{i\xi\log p}$，每个素数对乘子的贡献为 $(\log p)qz/(1-qz)$。当 $z$ 绕单位圆变化时，这个贡献恰走过以 $c_p=(\log p)q^2/(1-q^2)$ 为实中心、半径 $r_p=(\log p)q/(1-q^2)$ 的圆。任意有限组素数对数在有理数上独立，故共同频率生成稠密的相位组合。尾项绝对一致收敛，因此乘子值域的闭包等于全部圆的向量和。记 $C=\sum c_p$、$R=\sum r_p$。各半径中 $r_2$ 最大，因为 $y/\sinh(\beta y)$ 在 $y>0$ 上递减。有限多个给定长度的向量和填满半径从最大剩余长度到总长度的圆环：旋转一条向量给出两边长的三角不等式区间，逐条加入即可。取尾长趋于零的极限，得到以 $C$ 为中心、内外半径为 $\max(0,2r_2-R),R$ 的闭圆环。由于 $0<C<R$ 且 $C+R=P_\beta(0)$，原点到圆环的距离就是上式。

`ARGUED` 阈值 $\beta_*$ 是下式的唯一解，且恰在 $\beta>\beta_*$ 时反演有界。

$$
\sum_{p\ge3}\frac{(2^\beta+1)\log p}{p^\beta-1}=\log 2.
$$

这是把 $2r_2=P_\beta(0)$ 中的素数 $2$ 项移到左边得到的方程。对每个 $p\ge3$，比值 $(2^\beta+1)/(p^\beta-1)$ 严格递减。其加权和在 $\beta\downarrow1$ 时由 $\zeta$ 的简单极点而发散，在 $\beta\to\infty$ 时由支配收敛趋于零。此阈值也是 Arias de Reyna 与 van de Lune 求出的 $\zeta'$ 零点实部上确界。[原论文](https://arxiv.org/abs/1107.5134)

`CERT` 在 $2.8130140202528$ 与 $2.8130140202530$ 两端对 $2r_2+\zeta'(\beta)/\zeta(\beta)$ 作区间计算，所得符号依次为负、正。故在 $\beta=3$ 时全频反演已稳定，在 $\beta=2$ 时仍可精确辨识路径，却没有统一的全频误差界。

`ARGUED` 两个分别位于阈值以下的观测权重可以共同稳定反演。对同一个路径误差 $f\in L^2$，用 $a=5/2$、$b=14/5$ 观测 $\mu_a*f,\mu_b*f$。两者单独的全频下界都是零，但对于任意实频率 $\xi$ 有

$$
|2P_b(\xi)-P_a(\xi)|>0.02629 .
$$

这个界来自单个可控的素数幂项。置 $w(n)=2n^{-b}-n^{-a}$，它在 $n<2^{10/3}$ 时为正，在该阈值以外为负。令 $M_s=-\zeta'(s)/\zeta(s)$。正系数只需加到整数 $10$，故无穷和的绝对质量精确为

$$
S=\sum_{n\ge2}\Lambda(n)|w(n)|
=2\sum_{n=2}^{10}\Lambda(n)w(n)-(2M_b-M_a).
$$

提出 $n=2$ 的系数，其余项任意取相位，由反三角不等式得模至少为 $2(\log2)w(2)-S$。这一计算允许所有与某个共同频率相容的素数相位。

`CERT` 区间计算把这个下界夹在 $0.02629742$ 与 $0.02629744$ 之间。由 Cauchy–Schwarz 不等式及 Plancherel 等式，得到

$$
\|f\|_2 \le \frac{\sqrt5}{0.02629}
\left(\|\mu_a*f\|_2^2+\|\mu_b*f\|_2^2\right)^{1/2}.
$$

因此这两组采用原始权重、分别标定的读数，合在一起可控制同一条路径的误差。系数来自一个显式线性组合，最优联合常数还可更小。

`ARGUED` 如果仪器只能在别的权重范围内调节，还能否选出稳定的观测组合？对任意 $1<a<b$，在 $I=[a,b]$ 内总能选出有限多个权重，使联合读数有严格正的全频下界。整个区间都低于 $\beta_*$ 时也成立。这个存在性结论不预先指定所需权重的个数。

为每个素数选相位 $z_p$，$|z_p|=1$，并以完全积性延拓成 $z_n$。置 $F_z(s)=\sum_{n\ge2}\Lambda(n)z_n n^{-s}$。在 $\Re s>1$ 中，此级数在每个紧集上一致绝对收敛，故全纯。所有相位选择组成紧空间，其上 $z\mapsto\max_{\beta\in I}|F_z(\beta)|$ 连续，这是因为截断后的有限和连续且余项对相位一致。该函数不可能取零，否则解析唯一性将给出 $F_z\equiv0$，然而沿实轴 $\sigma\to\infty$ 时有 $2^\sigma F_z(\sigma)\to(\log 2)z_2\ne0$。所以这个最大值在所有相位选择上的最小值 $A_I$ 严格为正。

取 $B_I=\sum_{n\ge2}\Lambda(n)(\log n)n^{-a}<\infty$。在 $I$ 内取有限网格，使任一权重到最近网格点的距离小于 $A_I/(2B_I)$。导数的模至多为 $B_I$，故对于每种相位选择，至少一个网格点处的乘子模大于或等于 $A_I/2$。取实际的相位 $z_p=e^{i\xi\log p}$，即得对全部频率统一有效的有限观测。上一段的两个有理权重额外给出了可复算的数值下界。
