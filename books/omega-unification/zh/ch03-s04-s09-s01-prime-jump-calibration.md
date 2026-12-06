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

这里 $\int_T^\infty v^{-22}\log v\,dv=T^{-21}[(\log T)/21+1/21^2]$，且 $\log T<161$。积分有限也保证绝对收敛。若把高度减半，同样估计可用，但 $T^{-21}$ 因子增至原来的 $2^{21}$ 倍。若要把截止高度降到 $T/32$，下面直接估计带符号尾和。 [带重数计数定义](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/D5/S3/Weil/Mertens/Cryptids/VonMangoldtCount/Integral.lean#L273-L277) · [计数上界](lean:D5/S3/Weil/Mertens/Cryptids/VonMangoldtCount.weightedZeroCountingFunction_le_sixteen_fifths)

<a id="jump-signed-prime-power-zero-replay"></a>

**有理复算（`CERT`）。** 程序使用上述精确数据。每个四次根区间由 $b^4\le pJ^4<(b+1)^4$ 核对，其中 $J=10^{45}$。用 $[J/(b+1),J/b]$ 夹住 $p^{-1/4}$，按系数的符号取端点。程序试除验证素性并核对每个 $E_n$ 的下端为正。由 $11r<\log(p^r)<13r$ 和相邻整数平方根界得到 $A,B$ 的有理界。指数常数的界来自 $e$ 的级数，截到 $1/4!$ 后的余项小于 $1/100$。用 $hT=2000$ 及 $e<11/4$，算得 $3\times10^{-65}<D_{22}/T^{21}<3.896\times10^{-33}$。给 $-C$ 的区间两端各扩张一次 $16hB+8hA$ 的上界和尾界，再向外舍入。程序复算这些有理不等式，零点和的识别依赖上面的解析论证。 [精确测试数据](#jump-signed-prime-power-test-data)

[复算源码](https://github.com/the-omega-institute/trureturing-experiments/blob/5ac313da070123180eb671f3d267ca5cb0395221/experiments/ch39-omega-research/replay/prime-jump-rational-calibration.py)

<a id="jump-signed-prime-power-grouped-tail"></a>

**把闭窗降到原高度的三十二分之一。** 取 $U=T/32=250(X+1)$，仍用同一个 $g$。令 $S_U=\sum_{|\gamma|\le U}m_\gamma H(\gamma)$，$R_U=\sum_{|\gamma|>U}m_\gamma H(\gamma)=S_\infty-S_U$。正负纵标均按解析重数计，$\pm U$ 上若有零点，归入 $S_U$。

$$
\begin{aligned}
R_U&\in (2.731879038729397618745629725382,\,
          2.731879038729397618745629725389)\times10^{-30},\\
S_U&\in (-9.070752,\,-9.070751)\times10^{-25}.
\end{aligned}
$$

`CERT` 尾和为正，区间宽 $7\times10^{-60}$。从全谱和减去这一尾和，得到仍为负的闭窗和。从下列复算程序可用固定测试数据核对两个区间的外舍入。[有理复算与固定输入](appendix-a-prime-weights-at-critical-bandwidth.md#grouped-prime-power-tail-replay)

`ARGUED` 低次幂的整数对数间隔更大，相应凸起可以向两侧扩张得更远，依旧只采到原来的整数对数。这样可以把高度端的平均集中在更窄的范围内，减少平移闭窗时跨过边界的零点。逐组应用 Weil 公式，保留全部 $120$ 项的 von Mangoldt 权，以近乎公共的系数合并。平移跨过 $\pm U$ 时用闭窗重数界控制，远距离平移用核的衰减控制。极点和无穷处积分也计入误差。[分组带宽与闭端点的推导](appendix-a-prime-weights-at-critical-bandwidth.md#grouped-prime-power-tail-proof)

`MODEL` 若固定闭窗内每个纵标的标定读数与 $H(\gamma)$ 的绝对误差至多为 $e_\gamma$，将读数按 $m_\gamma$ 加权，再加上上述尾和区间的中点。所得全谱估计的绝对误差至多为 $\sum_{|\gamma|\le U}m_\gamma e_\gamma+3.5\times10^{-60}$。应用于共用或独立重抽高度的实验，需要从实际记录的相位或端点标定这些读数，保留重数与闭窗索引。[配对零点钟制备](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

一个两门例子说明为什么要指定观测量。以纯虚单位四元数 $k$ 为输入，先后用 $(1,1)$ 或 $(i,j)$ 共轭，终点都是 $k$。交叉配对 $(1,j)$ 或 $(i,1)$ 时，终点都是 $-k$。如果两个门共用一个公平位来选择，终点恒为 $k$。若两门各抽一个独立公平位，有向终点的均值为零。这四个终点都在同一条过零直线上，因此代表同一个 $\mathrm{RayEquiv}$ 类。议题中的高斯高度按正纵标抽样，概率与 $m_\gamma e^{-\gamma^2/512}$ 成正比，使用 $\log 2$ 角度刻度，目标是规定同步共轭门制备下、针对特定正纵标分布的有向平均矩阵差。要把闭窗误差界用于这种制备，仍需把其读数映射到 $H(\gamma)$，将归一化的正纵标分布换算为正负两侧按解析重数加权的和，并核实同一个闭窗 $|\gamma|\le U$ 的索引，包括端点归属。相位误差预算之外，还需单独核实索引归属。四元数算例只涉及抽象共轭。用于原生门或硬件时，还需独立论证门的可达性和运行时间。[同步门的高斯高度实验](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7292589024)

`CERT` 对同一个 $g$ 和闭截止，精度目标已经解决。在所有 $|v|\le U/2$ 的近区平移中，只要示性函数发生变化，相应零点就满足 $h|\gamma|\ge125/4$，包括端点零点。采用 $96/15625$ 的局部两次分部积分因子、$10^{58}$ 的四次根夹逼尺度、$10^{72}$ 的组权重外舍入尺度，以及 $1{,}200$ 个每板 $36$ 节点的有理复算，得到

$$
R_U\in [2731879038729397618745629725385244796,
          2731879038729397618745629725385253362]\times10^{-66}.
$$

区间宽为 $8566\times10^{-66}=8.566\times10^{-63}<10^{-62}$。采用此区间的中点，前述标定误差界可收紧为 $\sum_{|\gamma|\le U}m_\gamma e_\gamma+4.283\times10^{-63}$。闭窗仍包含两个端点。[细化后的有理复算](appendix-a-prime-weights-at-critical-bandwidth.md#grouped-prime-power-tail-replay)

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

实际零点的完整差分律给出另一种边界情形。它恰好允许一段或两个独立同分布的等时段，在有限精度下也能用两处频率排除全时长延拓。[素数平方附近的两段标定](ch03-s04-s09-two-leg-clock-sharing.md#ou-zero-difference-two-clock-steps)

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

### 一个已记录的参考相位和一位读数能恢复任意偏移分布吗？ {#jump-clock-recorded-reference-tail}

`MODEL / ARGUED` 固定不等正权重 $w<v$、$w+v=1$。每次扫描都重新抽取 $X,Y,D$，三者相互独立，也与此前各次的抽样独立。其中 $X,Y$ 在 $[0,1)$ 上均匀分布，圆周偏移 $D$ 服从未知分布 $\mu$。先取已校准的实残差 $S=wX+vY-\{X+Y+D\}$。在原生权重 $w=2-\log_2 3$ 下，存在两个不同的严格正连续偏移密度，使 $S\ge v$ 时的精确读数分布以及低于 $v$ 时所得删失符号的概率分别相同。它们还可在任意指定的有限组密度有界线性测量上完全一致。[固定参考的光滑度阈值](#ou-prime-clock-tail-holder)给出伸缩方程和不可见扰动。这些扰动张成无穷维空间，施加任意预先指定的有限组线性约束后仍有非零方向。[上尾核与原生权重](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361643662)

在记录参考相位的实验中，每次扫描先选定宽度 $0<t\le w$，只使用此前的观测记录和独立于实验抽样的私有随机性。随后按上述方式抽取 $X,Y,D$，并抽取新的均匀相位 $\Theta$，使其独立于这三个变量、此前的抽样及私有随机性。将 $\Theta$ 加到 $D$ 上再形成 $S$，并记录 $\Theta$ 和一位读数 $I=\mathbf 1_{S\ge1-t}$。给定 $N$ 次扫描，估计任意圆周 Borel 分布 $\mu$ 的最小最大期望 $W_1$ 误差为 $N^{-1/4}$ 阶。对允许的宽度策略和估计量取下确界，对偏移分布取上确界。确定性的宽度安排即可达到该误差阶。保留 $v$ 以上的精确上尾，或保留完整实残差，也各有相同的最优误差阶。这三种观测均施加并记录新相位。常数依赖固定的不等权重。[一位读数的取样设计及下界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361807829) · [完整实数观测](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361997986)

在一位读数设计中，取 $A=1-X$、$B=1-Y$、$C=\{X+Y+D+\Theta\}$。三者独立均匀，并与 $D$ 独立。命中区域为单纯形 $wA+vB+C\le t$，其概率为 $t^3/(6wv)$。条件于命中，$D+\Theta$ 模一有一个与 $D$ 独立的代表元 $A+B+C\le t/w$。对二进制分块 $K/2<n\le K$ 取 $t=w/(6K)$，条件扰动的已知傅里叶乘子实部至少为 $1/2$。在 $L\asymp N^{1/4}$ 以下按 $K$ 成比例分配样本数，所得加权傅里叶估计误差为 $O_w(L/\sqrt N)$，截断误差为 $O(1/L)$。

完整读数的下界利用实数读数 $s$ 所对应的截面 $P_s=\{(x,y)\in[0,1]^2:0\le wx+vy-s\le1\}$。由于 $v\ne w$，方向为 $(v,w)$ 的相位沿每条边均有非零斜率。两次积分给出未归一化截面的第 $n$ 个系数界 $C_w/n^2$。截面面积与 $(1-|s|)^2$ 同阶。再对 $s$ 积分，若两个密度均介于 $1/2$ 和 $3/2$，且傅里叶系数之差为 $\Delta_n$，则一次扫描的相对熵至多为 $C_w\sum_{n\ne0}|\Delta_n|^2/|n|^3$。对宽度为 $h$ 的小区间施加零阶与一阶矩均消失的相邻扰动，$N$ 次扫描的相对熵为 $O_w(Nh^4)$。取数量与 $1/h$ 同阶的互不重叠小区间，为每个区间独立等概率地取正负号。两个候选分布每相差一个符号，圆周 $W_1$ 距离就增加 $h^2$ 量级。取 $h$ 为 $N^{-1/4}$ 的足够小的常数倍，相邻候选的相对熵界使任何解码器平均至少错判固定比例的符号。将估计结果解码为最近的候选，运输误差至多变为原来的两倍，由此得到相配的下界。

下一节的实验从预先给定的集合中选取参考角度，并在读数落入上尾时保留其精确值。

### 三峰钟需要多少个观测角度？ {#jump-clock-finite-observation-angles}

`MODEL / ARGUED` 每次独立制备时，在周长为一的圆上选定、施加并记录参考角度 $\theta$。独立抽取 $[0,1)$ 上的均匀变量 $X,Y$，再在圆周 $\mathbb R/\mathbb Z$ 上独立抽取偏移 $D\sim\mu$，其中 $\mu$ 为未知偏移律。给定 $0<w<v=1-w$，测量 $S=wX+vY-\{X+Y+D+\theta\}$。在 $0<t<w$ 上保留 $t=1-S$ 的精确值，其余每次记一个删失符号。要恢复的是整条 Borel 概率律 $\mu$，其中可以有原子。

若各角度的总体观测分布精确已知，$L>2/w$ 个等距角度就足够。全谱的三个峰位于 $\log 2,\log 3,\log 4$，末段间隔除以总跨度给出原生权重 $w=(\log 4-\log 3)/(\log 4-\log 2)=2-\log_2 3$。因 $3^5<2^8$，五个角度就足够。取观测相同的两个输入律，按角度网格的每个特征标投影两者之差。对应的周期广义函数 $G$ 在 $(0,1)$ 上满足 $G(x)-G(wx/v)+(v-w)G(wx)=0$。三项分别在平移 $1/L$、$v/(wL)$、$1/(wL)$ 后乘以同一特征标值。平移长度之和为 $2/(wL)<1$，施加三个平移差分便能将零恒等式延拓到实线。若输入有非零频率，其中绝对值最小者会在 $G(wx)$ 中留下无法抵消的频率。由此可识别任意偏移律。这组权重所需的最少角度数仍待确定。[三峰标定](ch03-s04-s09-prime-power-local-recovery.md#prime-local-smooth-three-peak-cutoff) · [有限角度的识别证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364135377)

有 $N$ 个样本时，用估计律与真实律之间按最短圆弧计算的期望 $W_1$ 距离衡量误差。若每个正整数 $n$ 都满足 $\operatorname{dist}(nw,\mathbb Z)\ge c n^{-\tau}$，在同一固定网格上均匀抽取并记录角度，可将最坏误差控制在 $O(N^{-1/(4\tau+4)})$。对上尾密度施加两个平移差分可提取一个傅里叶系数，将导数移至光滑测试函数后即可从样本估计该系数，算术条件给出方差界。五个固定角度在实际权重下的最优速率仍待确定。[固定网格的采样界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364315179)

若选角限于事先给定的确定性集合，要达到连续选角时最优的 $N^{-1/4}$ 误差量级，集合中的角度数须至少按 $N^{1/4}$ 量级增长。若集合含 $M$ 个角度，即使据此前观测随机选择下一角度，最坏误差仍至少为
$$
c_w\max\{N^{-1/4},(NM)^{-1/5}\}.
$$
在互不重叠的短弧上给正密度施加正负扰动，估计器必须辨别这些符号。删去每个参考切点附近的弧段，仍有足够多的扰动远离全部 $M$ 个切点，由此得到第二项。第一项对任意自适应实数角度也成立。反向取 $M\ge cN^{1/4}$ 个等距角度并均匀选角，即可达到 $O_{w,c}(N^{-1/4})$。对保留的上尾值施加光滑权重来选取尺度，其傅里叶变换快速衰减，在给出运输距离的 1-Lipschitz 测试函数上可以控制有限网格造成的频率混叠。该角度数结论适用于每对固定的不等正权重。[自适应选角的下界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364424138) · [达到该阶的网格估计器](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364551654)

### 哪些读数能确定随机网格偏移的分布？ {#jump-clock-random-shift-law}

`MODEL / ARGUED` 考虑已标定的三峰扫描。每次扫描独立抽取 $[0,1)$ 上的均匀变量 $X,Y$，并独立抽取服从圆周分布 $\mu$ 的偏移 $D$。三处相位误差为 $X-1/2$、$Y-1/2$、$\{X+Y+D\}-1/2$。对 $D$ 混合后，任意两处仍然独立。记 $v=\log_2(3/2)$、$w=1-v$、$z=wv$。已知真增益和谱中心时，归一化残差为 $S=\lfloor X+Y+D\rfloor-D-vX-wY$。固定偏移可从三阶和四阶矩恢复。这里每次扫描均重新抽取偏移。[三峰残差](ch03-s04-s09-prime-power-local-recovery.md#prime-local-independent-phase-clock) · [固定偏移的矩反演](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7354644064)

**前四阶矩相同，多数符号可以相反。** 在 $d=1/8,3/4$ 上分别赋予质量 $8/15,7/15$，与 $1-D$ 模一的反射分布作比较。同时反射偏移和两个均匀输入，几乎处处将 $S$ 变号。两组偶数阶矩相同，均值均为零。三阶矩等于 $-z\mathbb E B_3(D)$，其中 $B_3(x)=x(x-1/2)(x-1)$。两处取值 $21/512,-24/512$ 的加权均值为零。在全谱极限，条件负号概率为 $P(d)=\Pr(S<0\mid D=d)=1/2-d+F_{vX+wY}(d)$。由 $vX+wY$ 的梯形密度，两组负号概率分别为 $1/2\pm[1/20-1/(96z)]$，方括号内约为 $0.00709446$。[同矩构造与有限截高的负号界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7355620578)

任取固定的 $K\ge1$，前 $K$ 阶矩仍然允许全谱下出现相反的多数符号。在 $0<d<1$ 上，条件 $j$ 阶矩是次数至多为 $j+2$ 的多项式。直线 $X+Y=1-d,2-d$ 把正方形切成若干多边形，其顶点随 $d$ 作仿射变化。将各块三角化，在块内按该块的仿射公式取顶点残差，所得各值都随 $d$ 仿射变化，面积至多二次。把 $j$ 次幂移到固定参考三角形积分，即得次数界。令 $r=K+3$、$g=(v-w)/(2r)$，在 $0\le i\le r$ 上取 $d_i=w+(i-1)g$。对偶、奇下标分别赋予归一二项权重 $\binom ri/2^{r-1}$，得到两种分布。$r$ 阶有限差分消去前 $K$ 阶所有条件矩。在 $[w,v]$ 上 $P$ 为仿射函数，只有 $d_0$ 落在左边，$P(d_0)$ 超过该仿射延拓 $g^2/(2z)$。故两个负号概率相差 $g^2/(2^rz)$。将一个分布与另一个分布的反射等权混合，再反射此混合分布，就得到两台仪器。前 $K$ 阶矩仍相同，负号概率分处 $1/2$ 两侧。每个多边形内残差的梯度非零，故条件残差没有原子。[有限差分构造](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7355620578)

**完整的模一分布确定偏移律。** 每次只记录 $S$ 模一的值。对每个非零整数 $n$，

$$
\mathbb E e^{2\pi i n S}=c_n\int e^{-2\pi i n d}\,d\mu(d),\qquad
c_n=-\frac{\sin^2(\pi n w)}{\pi^2n^2wv}.
$$

取指数后整数部分消去。两个独立均匀变量的积分给出 $nw,nv$ 处的正弦基数函数因子，再由 $v=1-w$ 得上式的实乘子。若 $v=a/b$ 有理，则有正整数 $a,b$ 使 $3^b=2^{a+b}$，违背唯一分解。故每个 $c_n$ 均非零，逐项相除便可恢复 $\mu$ 的全部傅里叶系数。三角多项式的一致稠密性保证这些系数能确定任意 Borel 概率测度。对密度 $1\pm\varepsilon\cos(2\pi nd)$、$0<\varepsilon\le1$，两输入的总变差为 $2\varepsilon/\pi$，两输出的总变差等于该数乘 $|c_n|$。当 $n\to\infty$，两输出都在总变差下趋于均匀分布，两输入之间的距离保持固定。[傅里叶反演及其总变差边界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7356054654)

### 第二次模一读数能否稳定恢复受抑制的移位谐波？ {#jump-clock-paired-shared-shift}

`MODEL / ARGUED` 沿用已校准的[三峰扫描](#jump-clock-random-shift-law)，令 $w=2-\log_2 3$、$v=1-w$。每对扫描从未知圆周分布抽一次移位 $D$，两次扫描都使用它。两次扫描各自的两个均匀相位噪声彼此独立，也独立于 $D$。仪器只记录 $Z_i=-D-vX_i-wY_i\pmod1$。不同扫描对相互独立。记 $m_n=\mathbb E e^{-2\pi i nD}$，令 $c_n=-\sin^2(\pi n w)/(\pi^2 n^2wv)$（$n\ne0$），另取 $c_0=1$。

联合频率 $(k,l)$ 的读数是 $c_kc_l m_{k+l}$。对每个 $n\ge1$，分别读取 $(n,0)$ 与 $(n-1,1)$，可用两个已知权重测同一个未知系数。$nw$ 与 $(n-1)w$ 到最近整数的距离不可能同时小于 $w$ 到整数距离的一半。因此两个乘子的模至少有一个达到 $A_w n^{-2}$，其中 $A_w>0$。在已校准的无理权重下，用模较大的乘子反演，误差的放大倍数至多为 $A_w^{-1}n^2$。若 $0<w<1$ 的权重写成既约分数 $w=a/b$，单次扫描的乘子在 $n=b$ 时为零。成对读数仍能恢复每一阶谐波。

取 $N$ 个独立扫描对，在**所有**移位分布上，最优估计器的最坏期望圆周运输误差 $W_1$ 为 $N^{-1/5}$ 量级。在频率 $L$ 以内，每阶选乘子绝对值较大的模式，用该模式的经验特征均值除以这个带符号的乘子，所得第 $n$ 阶均方误差为 $O_w(n^4/N)$。按 $1/n^2$ 加权系数的平方误差，拟合一个概率分布。将次数为 $\lfloor L/2\rfloor$ 的 Fejér 核平方后归一化，用它平滑只使每个分布移动 $O(1/L)$，帕塞瓦尔等式将其余运输误差控制为 $O_w(L^{3/2}/\sqrt N)$。取 $L$ 为 $N^{1/5}$ 量级即可。反向界利用联合乘子的平方和 $\sum_k|c_kc_{n-k}|^2\asymp_w(1+|n|)^{-4}$。在 $L$ 段互不重叠的短弧上各放一个独立符号扰动，令每个扰动的积分及一阶矩为零。相邻符号配置的成对读数密度具有 $O_w(L^{-5})$ 的卡方散度。每个判错的符号产生 $L^{-2}$ 量级的运输误差，在上述样本量下仍有固定比例的符号无法分清。[上下界证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370028085)

各扫描对独立地以同一个未知概率 $p$ 复用移位，其余时候从同一分布独立重抽两次。给定固定且已知的下界 $p_*>0$，上述速率对所有移位分布与 $p\in[p_*,1]$ 一致成立，常数可依赖 $w$ 和 $p_*$。是否复用独立于移位和相位噪声，仪器可以丢弃复用标签。联合频率 $(1,-1)$ 的读数除以 $c_1^2$，再减去 $|m_1|^2$，便得到 $p(1-|m_1|^2)$。在分布接近点质量时，关于 $p$ 的信息会变弱，但相应未知协方差也按 $|m_n-m_{n-1}m_1|\le(n-1)(1-|m_1|^2)$ 缩小。若分布恰为点质量，一阶边缘矩已给出其位置。$p=0$ 时成对读数只有边缘分布的乘积。[隐藏复用与总体精度](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7370028085)

有限版本有四个相位。每对读数使用同一个移位和四个相互独立的公平位，位与移位独立。每次把本次的两个位之和加到移位上，再模四。均匀偶移位与均匀奇移位给出相同的单次读数分布。在同一移位上读两次，$(0,0)$ 事件的概率分别为 $2/32$ 和 $4/32$。若 $m_x$ 为自然数输入计数、$J_{xy}$ 为有序输出对的计数，关系 $J_{xx}-J_{x,x+2}=4m_{x-1}$ 能还原全部四个计数。

固定版本的 `trureturing-experiments` 实验使用 Lean 4.35.0、`trureturing` 提交 `3c2b40898227cb21e1bb59aaa3060dec83c488d8`，以及严格 Omega 库根 `.lake/build/omega-strict/lib/lean`。声明模块导入 `OmegaInit.Data.Nat.Basic`。库的导入闭包沿 `OmegaInit.Prelude` → `OmegaInit.Core` → `OmegaInit.Data.Nat.Basic` 展开，`Basic` 还直接导入 `Prelude`。实验记录显示，空内核以 `Omega.SharedQuarterPhase` 中的 4 条有限计数声明为根完成重放，传递闭包共 96 条声明，公理数为零。四条根声明分别是 `singleParityCollision`（偶、奇输入在每个相位的单次读数计数相同）、`sharedParitySeparation`（两种输入的 $(0,0)$ 计数分别为 $2$ 和 $4$）、`recoverFour`（上式对任意自然数输入计数成立）和 `sharedIdentifies`（由四个对角计数和四个相对相位的计数唯一确定各相位的输入计数）。[实验记录](https://github.com/the-omega-institute/trureturing-experiments/blob/780afbcab6843a3186c0f516c9892926e151774c/experiments/ch39-omega-research/replay/native-axis-order/shared-quarter-phase.md) · [Lean 声明](https://github.com/the-omega-institute/trureturing-experiments/blob/780afbcab6843a3186c0f516c9892926e151774c/experiments/ch39-omega-research/replay/native-axis-order/OmegaSharedQuarterPhase.lean) · [重放程序](https://github.com/the-omega-institute/trureturing-experiments/blob/780afbcab6843a3186c0f516c9892926e151774c/experiments/ch39-omega-research/replay/native-axis-order/ReplaySharedQuarterPhase.lean) · [从源码构建并重放四个根](https://github.com/the-omega-institute/trureturing-books/pull/6705#issuecomment-7377140790)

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

### 两个时钟权重相等时会发生什么？ {#jump-clock-equal-fixed-reference}

`MODEL / ARGUED` 在周长为一的圆上取一个已知参考角。令 $X,Y$ 是 $[0,1)$ 上独立均匀变量，偏移 $D$ 与二者独立，服从任意 Borel 概率律 $\mu$。取 $v=1-w$ 并测量 $S=wX+vY-\{X+Y+D\}$。在 $0<t<w$ 时记录 $t=1-S$ 的准确值，其余情形都记同一个删失符号。等权时，$N$ 次独立制备的极小极大期望误差按最短圆弧的 $W_1$ 距离衡量，量级为 $N^{-1/3}$。一个角度即可达到该阶。观察者可根据此前读数从整圆选取每次的参考角 $\theta$。每次新制备以 $\{D+\theta\}$ 为有效偏移，沿用同一记录规则。这样的自适应选角仍有同阶下界。

取 $w=1/2$。给定 $D=d>0$，保留的精确读数在 $d/2<t<\min(d,1/2)$ 上的次概率密度为 $4(d-t)$，区间外为零。剩余概率质量集中于删失符号，$d=0$ 时删失概率为一。要恢复第 $n$ 个频率，取 $f(x)=e^{2\pi i n x}-1$ 并解方程
$$
v_f(x)=f(x)+\int_x^{\min(2x,1)}v_f(y)\,\frac{dy}{y}.
$$
这个积分算子的上确界范数至多为 $\log 2$。令 $q_f(x)=v_f(x)/x$，对保留的读数取 $-q_f'(2t)$，对删失取零，所得统计量的条件期望为 $f(d)$，二阶矩对全部 $d$ 一致为 $O(n^2)$。用前 $L$ 个经验傅里叶系数拟合概率律，采用平方残差范数 $\sum_{n=1}^L|\Delta_n|^2/n^2$，其中 $\Delta_n$ 是第 $n$ 个系数的残差。采样对运输误差的贡献为 $O(\sqrt{L/N})$，光滑逼近 Lipschitz 测试函数的代价为 $O(1/L)$。取 $L$ 与 $N^{1/3}$ 同阶便得该速率。下界利用若干条只在互不重叠的短弧上有差异的正密度。[等权单角定理](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364679752)

权重接近时写 $\delta=1-2w$。在整个 $1/4\le w\le1/2$ 上，单角最坏期望误差介于 $cN^{-1/3}$ 与 $C(N^{-1/3}+\delta)$ 之间。上界对每个 1-Lipschitz 测试函数比较不等权三角切片与等权统计量的期望。给出同一不等权总体观测分布的两个输入律在 $W_1$ 中至多相距 $C\delta$。对奇数 $m\ge3$，取 $0<q<1$ 满足 $q^m+q^{m-2}=1$，并令 $w=q^m$。对每个充分大的奇数 $m$，都存在两条严格正的连续密度，单角观测同分布，输入距离至少为 $c\delta$。因此沿该列的采样误差量级为 $N^{-1/3}+\delta$。[总体歧义的大小](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364740476) · [一致采样界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364797389)

### 偏移密度要多光滑，其上尾才能识别它？ {#ou-prime-clock-tail-holder}

**MODEL / ARGUED。** 沿用[三峰钟校准的循环相位模型](ch03-s04-s09-prime-power-local-recovery.md#prime-local-cyclic-phase-moments)，固定 $0<w<v=1-w$。独立抽取均匀分布于 $[0,1)$ 的 $X,Y$ 以及具有待识别分布的圆周偏移 $D$。理想化的固定参考残差为 $S=wX+vY-\{X+Y+D\}$，其中 $\{z\}=z-\lfloor z\rfloor$ 是小数部分，表示 $z$ 在单位周长圆上的位置。当 $S\ge v$ 时记录其精确值，低于阈值只记一个删失符号。设 $\log w/\log v$ 无理，记 $\delta=v-w$，令 $\kappa\in(0,1)$ 满足 $w^{-\kappa}-v^{-\kappa}=\delta$。在圆周 Hölder 类 $C^\alpha$ 的密度中，$0<\alpha\le1$，观测律恰在 $\alpha\ge\kappa$ 时能区分该类中全部偏移律。原生权重 $w=2-\log_2 3$ 给出 $\kappa\simeq0.37851208$。由素因子唯一分解知 $\log_2 3$ 无理，再由 $2^{\log_2 3}=3$ 和 Gelfond–Schneider 定理知其为超越数。因此 $v=\log_2 3-1$ 为超越数，而若 $\log w/\log v=m/n$（$m,n$ 为正整数），则有 $(1-v)^n=v^m$，使 $v$ 成为代数数，矛盾。该结论使用精确的删失分布。[光滑度阈值](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362622982) · [原生权重](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361643662)

对同观测的两个密度取差 $g$，置 $r=w/v$，取 $H''=g$。在 $0<t<w$ 时，$1-t$ 处的上尾密度差为 $H(t)/(wv)-vH(t/v)/(w\delta)+wH(t/w)/(v\delta)$。令 $t=wx$ 后求两次导数，得到 $g(x)=g(rx)-\delta g(wx)$ 和 $g(0)=0$。若 $\alpha>\kappa$，$|g(x)|/x^\alpha$ 的上确界受因子 $r^\alpha+\delta w^\alpha<1$ 压缩，故 $g=0$。若 $\alpha<\kappa$，$v^q-w^q=\delta$ 有无穷多个复根满足 $\Re q<-\alpha$。各模态 $(x^{2-q})''$ 的实部属于 $C^\alpha$ 且上尾输出为零。施加两个线性条件，可取非零组合，其积分与接缝值均为零。以小系数正负扰动均匀密度即得严格正的同观测偏移律。[上尾三角形与复根](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361643662) · [每个低于阈值的指数都有反例](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362622982)

在端点处，$p=r^\kappa$ 满足 $p+\delta w^\kappa=1$。令 $A=-\log r$、$B=-\log w$，并在 $u\ge0$ 上置 $h(u)=e^{\kappa u}g(e^{-u})$。有界连续函数 $(-1)^jh(u)$ 对步长 $(A,0),(B,1)$、概率 $p,1-p$ 的随机游走调和，第二个坐标按模二相加。两种首步各接 $n$ 步所得的平均值之差，绝对值至多为 $2\|h\|_\infty$ 乘以二项分布的最大点概率，后者趋于零。因此 $A$ 是 $h$ 的周期，$B$ 是反周期。作周期延拓后，$A$ 与 $2B$ 生成稠密子群。连续性使 $h$ 为常数，反周期使该常数为零。[端点证明](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362622982)

在 $\alpha=\kappa$ 时，精确识别与临界 Hölder 范数下的不稳定性同时成立。对输入密度 $f$，令 $K_f(t)$ 为 $S=1-t$ 处保留读数的次概率密度，其中 $0<t<w$。则在 $0<x<1$ 上有 $vw\delta\,K_f''(wx)=Lf(x)=f(x)-f(rx)+\delta f(wx)$，两端点的值由该式的单侧极限给出。在这一求导观测的值域上，从区间 $C^\kappa$ 到圆周 $C^\kappa$ 的逆算子无界，其中输入的 Hölder 半范数按最短圆弧距离计算。取任何大于 $\|1\|_{C^\kappa}$ 的范数上界，均能在该约束内取两列严格正的密度，其间距保持正下界，而求导观测相互逼近。实际上，令 $\phi_T(x)=x^{\kappa+iT}$，则 $L\phi_T=m(T)\phi_T$，其中 $m(T)=1-pr^{iT}+(1-p)w^{iT}$。取 $T\to\infty$ 的一列频率，使 $r^{iT}\to1$、$w^{iT}\to-1$，则 $m(T)$ 与 $m(3T)$ 同时趋于零。令 $a=1+\kappa$、$c_T=(a^2+9T^2)/(3(a^2+T^2))$，取 $g_T=\Im(\phi_T-c_T\phi_{3T})$。由 $\int_0^1\phi_T(x)\,dx=1/(a+iT)$ 可知该组合的积分为零，两端点值也都为零。振幅与导数界给出 $\|\phi_T\|_{C^\kappa([0,1])}=O_\kappa(T^\kappa)$。相同的端点值保证 $g_T$ 的圆周范数上界，比较 $x=e^{-\pi/(2T)}$ 与 $1$ 则得到下界，故 $\|g_T\|_{C^\kappa(\mathrm{circle})}\asymp T^\kappa$。这样，取固定的充分小的 $\lambda>0$ 作归一化扰动 $1\pm\lambda T^{-\kappa}g_T$，即可满足所述正性、范数约束和间距下界。两者的求导观测之差为 $O_\kappa(\lambda(|m(T)|+|m(3T)|))$，趋于零。高于临界点时，因子 $r^\alpha+\delta w^\alpha<1$ 给出相应 Hölder 范数下的有界逆估计。[临界不稳定性与归一化](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362697028)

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

### 固定参考的扫描次数怎样影响偏移分布的恢复？ {#ou-prime-clock-fixed-tail-sample}

**MODEL / ARGUED。** 每次扫描重新抽取彼此独立的 $X,Y,D$，各次扫描也独立。$X,Y$ 在 $[0,1)$ 上均匀，$D$ 服从待估计的圆周密度 $f$。取原生权重 $w=2-\log_2 3$、$v=1-w$。当 $S=wX+vY-\{X+Y+D\}\ge v$ 时保留实数读数，否则只记同一删失符号。固定 $M>1$ 和 $0<\alpha\le1$，在 $f\ge1/2$、$\int f=1$、$\|f\|_\infty+[f]_{C^\alpha(\mathbb T)}\le M$ 的密度类上，令 $R_N$ 为 $N$ 次扫描后最优的最坏期望圆周 $W_1$ 误差。令 $w^{-\kappa}-v^{-\kappa}=v-w$，则 $\kappa\simeq0.37851208$。[统计恢复定理](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362917178)

| 偏移密度的光滑度 | 样本量增加时的最优最坏误差 |
| --- | --- |
| $0<\alpha<\kappa$ | 所有 $N$ 的 $R_N$ 均有同一正下界。 |
| $\alpha=\kappa$ | $R_N\to0$，且每个 $s>0$ 都有 $N^sR_N\to\infty$。 |
| $\kappa<\alpha\le1$ | $\lim_{N\to\infty}\log R_N/\log N=-(\alpha-\kappa)/(2\alpha+3)$。 |

Lipschitz 密度的指数约为 $0.12430$。端点的缓慢收敛可由局部反例得到。固定 $0<\gamma<\kappa$，取上尾三角形观测不到的零积分带符号扰动 $b$，满足 $b(0)=b(1)=0$，且在 $0<x<1$ 上有 $|b(x)|\le Cx^\gamma$、$|b'(x)|\le Cx^{\gamma-1}$。取 $0<h<w$，在 $[0,h]$ 内光滑截断，并用同一区间内的光滑凸起恢复零积分。由上述两项界和接缝处的零值，截断补偿后的函数在 $\alpha\ge\kappa$ 时的圆周 $C^\alpha$ 半范数至多为 $Ch^{\gamma-\alpha}$。乘以 $h^{\alpha-\gamma}$ 后，$C^\alpha$ 范数有界，固定的 Lipschitz 测试函数仍能以 $h^{\alpha-\gamma}$ 的量级分辨加在均匀密度两侧的小扰动。写 $t=1-S$，当 $0<t<w$ 时，上尾三角形只采样 $[t,t/w]$，面积为 $t^2/(2wv)$。两种观测律中保留读数的次概率密度在 $h\le t<w$ 时相同，在 $0<t<h$ 时相差 $O(h^\alpha t^2)$，各自又均有常数倍 $t^2$ 的下界。删失符号在两种观测律下的质量可以不同，质量差的绝对值为 $O(h^{\alpha+3})$，且二者均有正下界。计入删失质量，单次相对熵至多为 $O(h^{2\alpha+3})$。令 $h$ 为 $N^{-1/(2\alpha+3)}$ 量级，并取 $\gamma\uparrow\kappa$ 即得下界。在端点处，由精确识别与密度类的紧性仍得一致相合。[不可见扰动与精确识别](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362622982) · [两点下界](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362917178)

高于阈值时，用单侧核估计上尾观测密度的二阶导数。在尺度 $d\ge h$ 上取带宽为 $h(d/h)^{\beta/\alpha}$ 的常数倍，其中 $\kappa<\beta<\alpha$，$h=(\log N/N)^{1/(2\alpha+3)}$。局部方差使用同一个 $t^2$ 界。伸缩方程以 $(w/v)^\beta+(v-w)w^\beta<1$ 的因子压缩加权误差。合起来得到 $R_N\le C_\beta h^{\alpha-\beta}$，令 $\beta\downarrow\kappa$ 即得表中的对数极限。[上界及其对观测方式的依赖](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362917178)

### 开弧、滑动时间窗与标记切点 {#jump-clock-open-arcs-and-windows}

<a id="jump-clock-open-arc-random-cut"></a>

**从过去极点到未来极点只走一遍，怎样检验中途的累计钟差？** `MODEL` 对一条路径，令 $v(u)\in[0,1]$ 为归一化主时 $0\le u\le1$ 处的钟率，$Q(a)=\int_0^a v(u)\,du$、$S=Q(1)$。以全程平均速率运行的钟与该路径到达时都读到 $S$。中途之差为 $F(a)=Q(a)-aS$。在每条路上独立抽取一个切点，密度为 $6a(1-a)$。以概率 $a$ 读前段平均钟率 $Q(a)/a$，否则读后段平均钟率 $[S-Q(a)]/(1-a)$。记选到的钟率为 $R$。这道选择由实验者随机执行，段平均可用端点累积读数相减获得。

`ARGUED` 给定路径与切点，$R$ 的均值为 $S$，两种可能的偏差分别为 $F(a)/a$ 和 $-F(a)/(1-a)$。它们的条件方差为 $F(a)^2/[a(1-a)]$。用切点密度积分可得可复核的恒等式
$$
\mathbb E(R-S)^2=6\,\mathbb E\int_0^1 |Q(a)-aS|^2\,da .
$$
把选出的速率保持到探测结束，或用同样的探测延迟测全程均速。各记录独立按宽度一的完整零点谱抽取带符号纵标。取 $t=1/10$，未归一化的两个总体读数之差 $D=\mathbb E[Y(tR)-Y(tS)]$ 满足 $D\ge3mt^2\,\mathbb E\int_0^1|F(a)|^2da$，其中 $m=2.942$ 为 $Y''$ 的下界。因此 $D=0$ 当且仅当几乎每条路径上的钟以该路径自己的常速运行（允许零测集）。证明使用 $F$ 连续、绝对连续且 $F'=v-S$ 几乎处处成立。[全谱曲率与计时实验](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)

例如一半主时取弧参数 $\nu=1/3$，另一半取 $\nu=1/2$，速率依次为 $4/5,3/5$。此时 $S=7/10$，$F(a)=\min(a,1-a)/10$，所以 $\int F^2=1/1200$，随机读段的均方偏差为 $1/200$。在该模型中，途经赤道的累计钟读数与全程均速钟相差 $1/20$，终点读数仍然相同。

<a id="jump-clock-moving-window-blindness"></a>

**移动记忆窗的起点，能把固定切口漏掉的钟差全部找出来吗？** `MODEL` 设同一路径按主时周期一原样重复，钟率 $v(u)\in[0,1]$。这项重复制备需要单独规定。整圈平均为 $S=\int_0^1v$。从与路径独立的均匀随机起点 $U$ 读取宽 $h\in(0,1)$ 的窗平均 $R_h=h^{-1}\int_U^{U+h}v(u)\,du$，越过末端时接下一个周期。参考臂全程保持这次读到的钟率，在途臂积累一整圈。两种制备均从宽度一的中心全谱独立抽取带符号纵标，每次抽取后保持到该记录结束。用未归一化均值比较 $D_h=\mathbb E[Y(tR_h)-Y(tS)]$，取 $t=1/10$。[单延迟读数](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)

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

<a id="ou-clock-bispectrum-reconstruction"></a>

**起点没有时间标签，怎样从三次读数恢复周期内的钟速？** `MODEL` 重复同一条确定的实钟速曲线 $v(u)$，周期为一，平均速率 $S$ 已知。设 $v-S$ 的正频率为 $1,\ldots,N$，每项系数 $c_k$ 都非零，其模由[有理窗宽的功率读数](#ou-rational-clock-window-powers)给出。采用有限窗 $h=1/(2N)$，记 $w(u)=h^{-1}\int_u^{u+h}v(x)\,dx-S$。窗的傅里叶系数为 $b_k=c_ke^{\pi ikh}\operatorname{sinc}(\pi kh)$，其中 $\operatorname{sinc}x=\sin(x)/x$。在所用频带内，振幅因子至少为 $2/\pi$。一次联合记录须在同一个起点 $U$ 上读取有向时差 $0,s,t$ 处的三扇窗。起点均匀分布，绝对时间标签可以省去。

`ARGUED` 取 $q=3N+1$，在 $s=m/q,\ t=n/q$ 上读取 $C(s,t)=\mathbb E_U[w(U)w(U+s)w(U+t)]$，其中 $0\le m,n<q$。连起点平均也能用有理格准确实现。让 $U$ 均匀遍历相对某个未知原点的 $q$ 个格点。对起点的乘积最高有 $3N$ 次谐波，因此格点平均恰等于整周期积分。设 $B_{kl}$ 是 $C$ 在时差格上的归一化二维离散傅里叶系数，使用负号指数。展开三项并取平均，得 $B_{kl}=b_kb_l\overline{b_{k+l}}$（$k,l>0$，$k+l\le N$）。这是保留下来的三时刻相位信息。

平移原点使 $b_1$ 为正实数。令 $\theta_k=\arg b_k$，只用 $B_{1,k}$ 就能递推 $\theta_{k+1}=\theta_k-\arg B_{1,k}\pmod{2\pi}$。再用已知的模和窗因子恢复 $c_k$，从而将 $v$ 确定到一个整体平移。若每个格点的三阶矩估计有绝对误差至多 $\delta$，归一化变换使每个 $B_{1,k}$ 的误差也至多为 $\delta$。当 $N\ge2$ 且 $\rho=\min_{1\le k<N}|b_1b_kb_{k+1}|>\delta$ 时，半径 $\delta$ 的误差圆盘在原点所张的半角至多为 $\arcsin(\delta/\rho)$。固定同一原点后，第 $j$ 项相位的圆周距离误差至多为 $(j-1)\arcsin(\delta/\rho)$ 弧度。这里误差以估计的三阶矩为单位。[Bendory 等，双谱反演与频率递推](https://doi.org/10.1109/TSP.2017.2775591)

若中间的系数为零，还可能缺少所有能联结两侧相位的三项。取 $v_\phi(u)=1/2+a\cos(2\pi u)+a\cos(6\pi u+\phi)$，其中 $0<a\le1/4$。中心化后的频率均为奇数，三项带符号频率之和永不为零，因此全部中心三阶相关均为零，功率也与 $\phi$ 无关。基频的相位已固定，改变 $\phi$ 模 $2\pi$ 就得到不同的平移等价类。不同曲线混合制备只给出各自双谱的平均，逐条重建需要对同一条曲线重复采样。

<a id="jump-clock-random-width-excursion"></a>

**能否随机选择窗宽，让重复路径的累计钟差都有机会进入读数？** `MODEL` 给定一条按主时周期一重复的路径，钟率为 $v\in[0,1]$，平均为 $S$。定义 $F(u)=\int_0^u(v-S)$ 并作周期延拓。取独立于路径的均匀起点 $U$，再独立地以密度 $3h^2$ 抽取窗宽 $H\in(0,1)$。读该窗平均钟率 $R$。对每条路径有 $\mathbb E(R\mid v)=S$，且
$$
\mathbb E[(R-S)^2\mid v]
=3\int_0^1\!\int_0^1 |F(u+h)-F(u)|^2\,du\,dh
=6V,\qquad V=\int_0^1(F-\bar F)^2\,du,\quad\bar F=\int_0^1F\,du .
$$
第一式中，抽窗密度抵消了取平均时的分母 $h^2$。第二式对一个完整周期积分。整圈和持窗实验采用相同的路径总体与探测时长，各记录独立按宽度一的完整中心谱抽取带符号纵标并保持。在 $t=1/10$ 比较未归一化均值，所得 $D=\mathbb E[Y(tR)-Y(tS)]\ge3mt^2\,\mathbb E V$，其中 $m=2.942$。$D=0$ 当且仅当几乎每条路径恒速至零测集。[单延迟强凸性界](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)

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

**两只钟终点同步，途中曾相差 $A$，随机检查一次至少有多大概率看见？** `MODEL` 固定一条钟率 $v\in[0,1]$ 的路径，整程均速 $0<S=\int_0^1v<1$。在独立均匀切点 $u$，把累计钟与同一条路径的均速参考比较，记 $F(u)=\int_0^u(v-S)$、$A=\max|F|$。两臂使用同一带符号纵标，理想平衡干涉仪去除共同相位后，暗端口的条件概率为 $\sin^2(\theta F(u)/2)$，其中 $\theta$ 是所选纵标绝对值乘以已知增益和暴露时长。比较需要两臂相干、参考的 $S$ 已知、可见度为一。若需在终点读出，则须在切点后保持相对相位。[整条路径的累计读数](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-integrated-memory-partitions)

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

把 $n$ 个标记等距放置可使 $b_{\max}$ 最小，为 $1/(n+1)$。因此在所有峰值至少为 $A$ 的路径上，保证某个内部标记精确读到非零所需的最少标记数为 $\lfloor c/A\rfloor$，其中 $0<A\le c$。当 $c/A$ 为整数，少一个标记恰好可以藏下高度 $A$。即使观察者依照先前的精确读数确定下一标记，也可以在其全零读数产生的最终分割中构造同一反例。[记忆窗内的累计钟差](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-integrated-memory-partitions)

例如 $S=1/2,A=1/20$，四个等距内部标记仍会漏检。五个等距内部标记则有一处 $|F|\ge1/120$。用独立的相干探测重复每个标记 $N$ 次，取相位增益 $\theta=4\pi$，条件暗端口概率为 $\sin^2(2\pi F)$。因为 $|F|\le1/4$，所有标记均无计数的概率至多为 $[1-\sin^2(\pi/60)]^N$。这个界以已知平均钟率与校准过的相位参考为前提。

<a id="jump-clock-unlabelled-cut-time-origin"></a>

**两条路径在每个增益下都给出同一切片直方图，能否断定它们在同一时刻有相同的钟读数？** `MODEL` 只用弧参数 $\nu=1/3,1/2$ 对应的钟率 $4/5,3/5$。把整程分成两个时间块，每块前半用快钟，后半用慢钟。路径一依次使用长度 $1/3,2/3$ 的块，路径二依次使用 $2/3,1/3$ 的块。两条路径的全程均速均为 $S=7/10$。钟差 $F(u)=\int_0^u(v-S)$ 在每块内以斜率 $\pm1/10$ 走出三角形，在块端点回到零。

`ARGUED` 长度为 $b$ 的块的峰值是 $b/20$。在块内均匀取时刻，上升段和下降段的钟差都均匀分布在 $[0,b/20]$。所以只保留均匀切点的钟差、丢弃时刻标签，两条路径的读数都服从
$$
\tfrac13\,{\rm Unif}[0,1/60]+\tfrac23\,{\rm Unif}[0,1/30].
$$
这包括任意增益与独立零点谱制备下只依赖当前钟差的读数。如果两块在同一路径上周期重复，还可从一个匿名均匀起点按任意一组固定时差作多次读数。第二条周期路径是第一条平移 $1/3$ 所得，因此全部有序读数的联合分布也相同。这个多时刻结论用到了重复制备。

保留起点极点的标记就可以实际区分。在 $u=1/3$，第一条路径有 $F=0$，第二条有 $F=1/30$。以同一已选纵标驱动均速参考和在途钟，取相位增益 $\theta=30\pi$，理想平衡合束器的暗端口概率 $\sin^2(\theta F/2)$ 分别为 $0,1$。极点标记规定了观察者将哪两个事件放在一起比较。[开弧的累计钟差读数](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-integrated-memory-partitions)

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

## 素数幂窗口跳跃的最优停止标量估计 {#ou-prime-jump-stopped-scalar-optimum}

`MODEL / ARGUED` 采用原有符号出现项律 $p_o=A/(b^2+\gamma_o^2)$、$b>0$，及其实特征函数 $F_b(t)=\sum_op_o e^{it\gamma_o}$。固定 $s>0$，对整数 $k\to\infty$ 令 $h=s/k$。处理者唯一携带出现项信息的供应为同一保留出现项的新鲜独立纯基时钟副本 $(|0\rangle+e^{ih\gamma_o}|1\rangle)/\sqrt2$。停止标量协议返回数值分数 $Y$，允许无界，但方差有限且条件均值精确满足
$$
g_h(\gamma_o)=2\cos(s\gamma_o)(\cos(h\gamma_o)-1)/h.
$$
记 $C=\mathbb E_p T$ 为平均输入副本计数，$V=\operatorname{Var}_p Y$。在每个实际出现项上几乎必然有限停止的条件下，
$$
\frac4{\pi^2}\le\liminf_{h\downarrow0}\frac{h^2\inf CV}{A^2s^2\log^2(1/h)}\le\limsup_{h\downarrow0}\frac{h^2\inf CV}{A^2s^2\log^2(1/h)}\le1.
$$
总均值为 $\Delta_h F_b(s)=[F_b(s+h)+F_b(s-h)-2F_b(s)]/h$。特别地，$s=\log m$ 处趋于 $A\Lambda(m)/\sqrt m$。对每个固定 $s>0$，局部光滑分支公式保证 $h\downarrow0$ 时均值有界。[显式公式的斜率跳跃](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

### 推迟谐波制备的标量协议

先测量一个供应时钟副本的 $X_1$。若结果为 $+1$，立即返回零；否则在同一出现项上用新鲜副本通过 [停止谐波游走](appendix-g-finite-trigram-channel-moments.md#ou-hopf-circle-joint-harmonics) 精确制备第 $k$ 谐波，其逐点平均成本为 $k^2$，测量其 $X_k$，并返回 $-4 X_k/h$。达到该分支的条件概率为 $[1-\cos(h\gamma_o)]/2$。这与事先制备两个独立纯谐波再读出 $2X_k(X_1-1)/h$ 的条件分数律完全相同。其均值、二阶矩与成本为
$$
\mathbb E_pY=\Delta_h F_b(s),\quad
\mathbb E_pY^2=8D(h)/h^2,\quad C=1+k^2D(h)/2,
$$
其中 $D(h)=1-F_b(h)$。原完整律的 [Poisson 尖点](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) 满足 $D(h)\sim(A/2)h\log(1/h)$。故
$$
CV\sim A^2s^2h^{-2}\log^2(1/h).
$$
联合纯输出制备的尖锐平均成本为 $k^2+1$，分数方差相同。标量协议在零分数分支节省高成本谐波。所有原始批次均计入，包括返回零的批次。

### 实际零点相位上的逆界

令 $t_o=\mathbb E_oT$、$m_o=\mathbb E_o(Y-\mathbb E_pY)^2$，并以 $Q_o$ 表示条件分数律。中心矩的平均即为 $V$。设 $C,V$ 均有限。对于基时钟角为 $\phi,\phi'$ 的两个出现项，[停止根保真度估计](appendix-g-finite-trigram-channel-moments.md#ou-hopf-stopped-scalar-li) 给出
$$
1-\mathcal F(Q_o,Q_{o'})\le(1-|\cos((\phi-\phi')/2)|)\sqrt{t_ot_{o'}}\le(\phi-\phi')^2(t_o+t_{o'})/16 .
$$
它在每个有限视界保留停止与继续标记，并对继续分支产生的保真度亏损求和。在支配测度下，对 $(\sqrt{dQ_o}-\sqrt{dQ_{o'}})(\sqrt{dQ_o}+\sqrt{dQ_{o'}})(Y-\mathbb E_pY)$ 应用 Cauchy–Schwarz 不等式，
$$
|g_h(\gamma_o)-g_h(\gamma_{o'})|\le2\sqrt{(m_o+m_{o'})(1-\mathcal F(Q_o,Q_{o'}))}.
$$
对任意互不相交的出现项对，每对令 $w=\min(p_o,p_{o'})$。将前两式加权求和并使用 Cauchy–Schwarz 得
$$
\sum_{\text{pairs}}2w\frac{|g_h(\gamma_o)-g_h(\gamma_{o'})|}{h|\gamma_o-\gamma_{o'}|}\le\sqrt{CV}.
$$

在冻结 RH 输入下，高位 $H$ 的 Riemann–von Mangoldt 公式中的辐角余项为 $O(\log H/\log\log H)$，包括单侧极限。故 $[1/h,2/h]$ 中每个固定正宽区间的正出现项数均匀为 $\Theta(\log(1/h))$，计入重数。[RH 辐角余项与重数](ch03-s04-s16-individual-gate-word-frequencies.md#ou-poisson-word-target-heights)

为得到前导下界，固定 $0<a<d<\infty$ 及偶整数 $J\ge8$。将 $[a/h,d/h]$ 内的每个完整周期 $P=2\pi/s$ 分为 $J$ 个长度 $P/J$ 的连续小区间，再把每个分为两个宽度 $\ell=P/(2J)$ 的半开子区间。在每个小区间的两半之间尽可能多地配对不同出现项。此范围同样满足统一计数估计，故每个小区间有 $(1+o(1))\ell\log(1/h)/(2\pi)$ 个配对。端点约定使同高度的所有重数均归于同一半区间。对反射的负零点重复此过程。

令 $\beta_j=\min_{[2\pi j/J,2\pi(j+1)/J]}|\sin x|$，$\alpha_J=J^{-1}\sum_j\beta_j$。在每个小区间内 $\sin(s\gamma)$ 符号恒定。第 $j$ 个小区间内配对高度 $x<y$，积分目标的导数得到
$$
\frac{|g_h(y)-g_h(x)|}{y-x}\ge\frac{2s}{h}\beta_j\min_{\rm cell}(1-\cos(h\gamma))-2 .
$$
其中 $-2$ 控制低频因子的导数。在所有小区间上均匀有 $w=(1+o(1))Ah^2/u^2$，$u$ 为代表高度乘以 $h$。低频因子与其小区间最小值之差为 $O(hP)$。负项共贡献至多 $O(\log(1/h))$，因为这些范围的原始质量为 $O(h\log(1/h))$。对正高度周期的逆界加权和，使用其配对重数及 Riemann 和 $h\sum_r f(hrP)\to P^{-1}\int_a^d f(u)\,du$ 得到下界。计入正负两侧后有
$$
\liminf_{h\downarrow0}\frac{h\sqrt{CV}}{\log(1/h)}
\ge\frac{2As\alpha_J}{\pi}\int_a^d\frac{1-\cos u}{u^2}\,du .
$$
有限和的下界对允许的协议均匀成立，因为其右侧仅使用目标值与计数。令偶数 $J\to\infty$ 得 $\alpha_J\to2/\pi$，再令 $a\downarrow0,d\uparrow\infty$，得到积分 $\pi/2$。由此得所述前导下界常数 $4/\pi^2$。上界协议达到所述上界常数一。精确最优前导常数仍待确定。

### 精确 Green 窗口的停止标量校准 {#ou-prime-jump-exact-stopped-green}

保持仅供应时钟的资源契约，取 $h=s/k<s$。对带宽 $\beta>0$，在 $|x|\le h$ 上令 $W(x)=\sinh(\beta(h-|x|))/\beta$、其余处为零，$W_0=W(0)$、$K=W/W_0$、$d=\cosh(\beta h)-1$。定义归一化 Green 对比 $\mathcal H_{\beta,h}F(s)=[F(s+h)+F(s-h)-2(1+d)F(s)]/W_0$。由端点及中心处的导数跳跃，得到分布恒等式 $(\partial^2-\beta^2)W=\delta_{-h}+\delta_h-2(1+d)\delta_0$。当 $\beta=b$ 时，[显式公式](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) 给出
$$
\mathcal H_{b,h}F_b(s)+A\int_{-h}^h K(x)B(s+x)\,dx
=A\sum_{m\ge2}\frac{\Lambda(m)}{\sqrt m}K(\log m-s),
$$
其中 $B(t)=2\cosh(t/2)-e^{-t/2}/(1-e^{-2t})$。当窗口仅有中心原子时，右侧恰为其系数，对有限非零 $h$ 也成立。端点原子的权重为零。

出现项逐点时钟分数目标为 $g_{\beta,h}(\gamma)=2\cos(s\gamma)[\cos(h\gamma)-(1+d)]/W_0$。在一个基时钟副本上，效应 $[(1+d)I-X]/(2+d)$ 的特征值为 $d/(2+d),1$，概率为 $r_o=[1-\cos(h\gamma_o)+d]/(2+d)$。拒绝时返回零；接受时用停止游走精确制备第 $k$ 谐波，测量 $X_k$，返回 $Z=-2(2+d)X_k/W_0$。条件均值为 $g_{\beta,h}$，实际二阶矩与成本为
$$
\mathbb E_p Z^2=\frac{4(2+d)[D(h)+d]}{W_0^2},\qquad C=1+\frac{k^2[D(h)+d]}{2+d}.
$$
以概率 $d/(2+d)$ 自动接受，并以概率 $2/(2+d)$ 选择 $X$ 负结果检验，这一已知混合实现相同接受律和分数律，同时节省 $d/(2+d)$ 的期望时钟副本。确定性的阿基米德背景积分加入每个批次，仅改变均值。

固定 $b,\beta,s$，当 $h=s/k\downarrow0$ 时，$W_0=h+O(h^3)$、$d=O(h^2)$。$\beta=b$ 时有限 Green 恒等式保证总均值有界。对其它固定 $\beta$，与 $\beta=b$ 的对比之差为有界迹乘 $O(h)$ 加上 $O(h^2)$ 缩放。显式估计的 $CV$ 渐近为 $A^2s^2h^{-2}\log^2(1/h)$。前述中心配对逆界对精确 Green 目标给出同一归一化下界常数 $4/\pi^2$。事实上其导数除以 $h$ 为
$$
\frac{2s}{hW_0}(1-\cos(h\gamma)+d)\sin(s\gamma)-\frac{2}{W_0}\sin(h\gamma)\cos(s\gamma),
$$
故在每个固定重标壳上，之前的主导导数仅有 $1+O(h^2)$ 相对因子与统一 $O(1)$ 加项的改变。应用相同的互不相交符号小区间匹配及极限，便以相同前导常数双边界证明精确孤立原子估计的尖锐阶。在固定孤立窗口，三个迹值各有统一绝对误差界 $\varepsilon$ 时，修正后系数的精确最坏误差放大为 $2b\coth(bh/2)\varepsilon$。端点与中心的交替误差符号达到此值。
