# 平稳前向圆轨道的逼近与实际代价

允许同一样本在圆上停留、变速和绕行，能否降低逼近完整 RH 相关所需的实际长度？
对每个固定 $H>0$，常速类的平方对数代价都降为对数代价。
[任意固定跨度的证明](appendix-a-native-rh-all-horizon-circle-cost.md#sec-rh-all-horizon-cost)把短尺度三角核和余项转动结合起来，在原闭区间上得到严格小于容差的误差。
本页给出全类下界，并在明确的非空短时差范围内确定精确的主项系数。
证明先把所有有限均值平稳前向律的相关与实际代价同时逼近为有限周期混合，再用有限旋转块构造达到尖锐主项的连续路径。
这里的周期化与对偶对任意固定 $H>0$ 成立；尖锐上界保留下面给出的局部范围。

[高斯模型混合、固定阈值与前向网格](appendix-a-native-rh-gaussian-mixtures.md)研究另一种依赖标签构造：给出精确有限匹配条件、正时长实际律与直接代价，并证明细网格机制的适用边界。

若站点读取有限个原生门执行后的带符号单位法向量，同一个尖点还给出门数与赤道实际弧长的联合预算。 [原生门预算](#sec-rh-waist-gate-resources)

本页为 `ARGUED` 手工推导。RH、完整谱、零点计数及原生度量沿用
[全局谱实现](appendix-a-native-rh-global-observables.md)的数学输入。
尖点的导数输入来自固定版本的
[`ActualKernelCusp.lean`](https://github.com/the-omega-institute/trureturing/blob/b0a096f62db56e6c6723ee6f539660f1aaa70b2c/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.lean)：
使用其中 `hasDerivAt_R`、`hasDerivAt_r1`、`r1_limit`、`r2_bound`、`r1_bound` 与 `cusp_remainder_bound` 所给的解析事实。
私有辅助引理在此作为该源文件的解析依据引用，本页的新路径构造与变分结论由下列书面论证负责。

## 完整目标、路径类与主结果 {#sec-rh-circle-setting}

以下对数均为自然对数。令 $I$ 索引所有有符号非平凡零点出现项，包括解析重数。固定

$$
\begin{aligned}
w_k&=(1/4+\gamma_k^2)^{-1},\qquad M=\sum_{k\in I}w_k\in(0,\infty),\\
F(x)&=K(x)/M=\sum_{k\in I}\frac{w_k}{M}e^{i\gamma_kx}.
\end{aligned}
$$

给定谱中 $\gamma_k$ 实且非零；共轭对称性使 $F$ 实、偶、连续，$F(0)=1$、$|F|\le1$。
绝对一致收敛允许合并相等虚部，但必须把全部质量相加。
等价地，每一个正虚部出现项的余弦权重为 $a_\gamma=2/(\gamma^2+1/4)$，其总和为 $M$。
任何后续宽度截断都在逼近这个完整 $F$，不改变谱目标或归一化。

沿用正交归一的纯虚四元数 $u=q_0$、$v=(2q_1-q_0)/\sqrt3$，令

$$
q(\theta)=u\cos\theta+v\sin\theta,\qquad
\rho_0=1/\sqrt2-1/2.
$$

六个顶点 $q_j=q(j\pi/3)$ 的分子为 $i+j,i+k,-j+k,-i-j,-i-k,j-k$，分母为 $\sqrt2$。
前向扇区依原门序 $(1,910,462,1,910,462)$ 循环，实际弧长元为 $\rho_0|d\theta|$。
时间始终是原来的实站点时间。

以紧开拓扑给 $\mathcal X=C(\mathbb R,q(\mathbb R))$ 配 Borel 结构。
它是 Polish 空间，有理时刻的求值生成其 Borel $\sigma$ 代数。
令 $\mathcal A$ 包含所有对每一个实平移 $S_sQ(t)=Q(t+s)$ 不变的 Borel 概率律，
并要求几乎每条路径有局部绝对连续、非递减的实提升 $\theta$。
允许任意潜变量依赖、停留、无统一上界的非负变速和无限均值；每个样本在紧区间上的提升增量有限。
对 $s\le t$ 记

$$
A_Q(s,t)=\theta(t)-\theta(s),\quad
C_\Pi(x)=\mathbb E_\Pi\langle Q(0),Q(x)\rangle,\quad
L_H(\Pi)=\rho_0\mathbb E_\Pi A_Q(0,H).
$$

$A_Q$ 与提升锚点无关，计入每一整圈。
固定 $H>0$，以 $\|\cdot\|_H$ 表示 $[0,H]$ 上的一致范数，对容差 $\delta\ge0$ 定义原问题

$$
V_H(\delta)=\inf\{L_H(\Pi):\Pi\in\mathcal A,\ \|C_\Pi-F\|_H\le\delta\}.
$$

空集下确界取 $+\infty$。严格容差把 $\le\delta$ 换成 $<\delta$。
令 $\alpha\in(\pi/2,\pi)$ 为 $\tan(\alpha/2)=\alpha$ 的唯一根，并记

$$
\kappa_{\rm circ}=\frac{1-\cos\alpha}{\alpha}=\sin\alpha.
$$

该几何损失常数不同于平方谱的零频质量 $\kappa$。
导数输入保证下面定义的 $H_{\rm grid}>0$：

$$
\begin{aligned}
c_0&=(\gamma_E-1+\log(2\pi))/2,\\
h_{\rm safe}&=\min\left\{\frac18,e^{-2|c_0|-3},
\left[\frac{M}{2(|c_0|+3)}\right]^2\right\},\\
H_{\rm grid}&=\max\{h\in(0,1/8]:K(h)\ge0,\ K'(h)\le0\}.
\end{aligned}
$$

其中 $\gamma_E$ 为 Euler 常数。
本页证明：每个正容差下，完整类与有限平稳周期分段线性提升混合的闭、严格四个下确界相等，
并有[取到最大值的有符号时差测度对偶](#sec-rh-circle-dual)。
此外，对每个固定 $0<H\le H_{\rm grid}$，令 $D=\log(1/\delta)$，有

$$
V_H(\delta)=\frac{H\rho_0}{2M\kappa_{\rm circ}}D+o_H(D)
\qquad(\delta\downarrow0).
$$

下面先解决完整路径类的可测性、周期逼近与容差边界，再证明这一精确局部值。

## 可测提升与平稳实际速率 {#sec-rh-circle-rate}

所要求的路径集合是 Borel 的。把 $\theta(0)$ 固定为
$\langle Q(0),u\rangle+i\langle Q(0),v\rangle$ 的主辐角。
在从零到任一有理端点的二进细分上，累加相邻点的主有向角。
路径的一致连续性使充分细的每段提升变化小于 $\pi$，故这些和收敛到唯一连续提升的增量。
每个有理时刻的提升值因此是 Borel 函数，并确定一个 Borel 的 $C(\mathbb R,\mathbb R)$ 值映射。
非递减性由有理端点两两比较刻画。
在每个 $[-n,n]$ 上，绝对连续性等价于：对每个正整数 $k$，存在正整数 $m$，
使总长度小于 $1/m$ 的任意有限组互不相交有理端点区间，其提升变化绝对值之和小于 $1/k$。
这些条件可数；连续性和端点有理逼近把它们延伸到任意端点。

对前向路径，$A_Q(s,t)$ 等于单位法向圆测地距离的总变差。
总变差是取固定端点和有理内点的分割和的可数上确界，因此可测。
足够细的分割使每段角增量小于 $\pi$，其距离和恢复完整提升增量，故没有遗漏整圈。

令 $g(h)=\mathbb E A_Q(0,h)$，$h\ge0$。
增量的可加性及完整实平移不变性给出
$g(a+b)=g(a)+g(b)$，等式在非负扩展实数中成立；$g$ 非递减。
若某个 $h_0>0$ 的值有限，有限区间覆盖使所有正 $h$ 的值有限。
先在有理倍数上用可加性，再以单调性夹逼实数，得到 $g(h)=mh$，其中 $m\ge0$ 有限。
若一个正时长的值无穷而另一个有限，用后者的有限次覆盖即矛盾。
所以另一种可能是每个正时长的均值均无穷。
记 $J(\Pi)=\rho_0m$，允许 $m=+\infty$，则总有 $L_H=HJ$。
这没有对期望求导，也没有使用遍历性。

正交性给出 $C_\Pi(x)=\mathbb E\cos A_Q(0,x)$，$x\ge0$。
路径连续性及有界收敛使相关连续；平稳性使其偶，且 $C_\Pi(0)=1$、$|C_\Pi|\le1$。
这些事实不要求有限均值。

## 同时逼近相关与实际代价的周期律 {#sec-rh-circle-periodic}

周期原子 $a$ 由一个非递减的实提升 $\Theta_a$ 给出，周期 $P_a>0$，
在一周期内有有限段线性片段，并满足
$\Theta_a(t+P_a)=\Theta_a(t)+2\pi k_a$，其中 $k_a\ge0$ 为有限整数。
取均匀时间相位 $U_a\in[0,P_a)$，置 $Q(t)=q(\Theta_a(t+U_a))$。
这是对所有实平移不变的 Borel 路径律，其相关和实际代价为

$$
\begin{aligned}
c_a(x)&=\frac1{P_a}\int_0^{P_a}
\cos(\Theta_a(t+x)-\Theta_a(t))\,dt,\\
J_a&=\rho_0\frac{2\pi k_a}{P_a},\qquad L_a=HJ_a.
\end{aligned}
$$

事实上提升导数非负、周期且一周期积分为 $2\pi k_a$，Tonelli 定理使任意时长 $h$ 的平均增量为 $2\pi k_ah/P_a$。
$k_a=0$ 时单调提升恒定。有限绕数保证每个线性片段可以在有限个原生扇区接点进一步分割。
以 $\mathcal P$ 记这些原子律的有限概率混合，每个原子使用自己的均匀时间相位。
不固定共同周期、绕数、片段数或速度上界。

对任意 $\Pi\in\mathcal A$ 且 $J(\Pi)<\infty$，任意 $\epsilon_C,\epsilon_J>0$，存在 $\Pi_{\rm per}\in\mathcal P$，使

$$
\|C_{\Pi_{\rm per}}-C_\Pi\|_H<\epsilon_C,
\qquad |J(\Pi_{\rm per})-J(\Pi)|<\epsilon_J.
$$

为证明它，取 $T>H$、$P=T+H$。
对每条原路径保留 $[0,T]$ 上的提升，记 $A=A_Q(0,T)$，取
$k=\lceil A/(2\pi)\rceil$、$r=2\pi k-A\in[0,2\pi)$。
在额外的真实时间 $[T,T+H]$ 上线性前进 $r$，再按提升增量 $2\pi k$ 周期延拓。
所得 $p_Q$ 连续、前向、局部绝对连续，仅多付不到一圈的实际长度。
上节的可测提升与取整说明 $Q\mapsto p_Q,k$ 均为 Borel。

暂时对所有 $Q$ 保留原概率混合，并为 $p_Q$ 加均匀时间相位。
对 $0\le x\le H$，相位 $t\in[0,T-x]$ 的两次观测恰为原来的 $Q(t),Q(t+x)$。
平稳性和有界 Fubini 给出这一段积分的期望为 $(T-x)C_\Pi(x)$。
其余相位长度为 $H+x$，两个相关被积项均至多一，故暂时混合的相关 $C_T$ 满足

$$
\|C_T-C_\Pi\|_H\le\frac{4H}{P}.
$$

若 $J(\Pi)=\rho_0m$，暂时混合的速率为

$$
J_T=\frac{\rho_0}{P}(mT+\mathbb E r),\qquad
|J_T-J(\Pi)|\le\frac{\rho_0(2\pi+mH)}P.
$$

这是双边代价控制；保留的 $A$ 是全部绕行长度。
把每条 $Q$ 送到可分 Banach 空间 $C([0,H],\mathbb R)\times\mathbb R$ 中的
$(c_{p_Q},\rho_0 2\pi k/P)$。
相关泛函对周期路径的一致拓扑连续，故此映射可测；第一坐标范数至多一，第二坐标可积。
其 Bochner 期望属于这些值的闭凸包：否则 Hahn–Banach 分离给出一个连续线性泛函，
在期望处严格大于所有取值，与线性泛函可移入 Bochner 积分矛盾。
因此有限条实际样本段和概率权重可在相关与速率的乘积范数中任意逼近 $(C_T,J_T)$。

现在只有有限条确定的闭合提升。在足够细的有限时间分割上作实角线性插值，保留两端及其精确绕数。
插值仍非递减，并由一致连续性一致趋近原提升；按同一增量延拓后，一致误差在所有周期相同。
若法向量的一致误差为 $d$，两个内积被积项之差至多 $2d$，对所有实 $x$ 成立。
速率完全不变。先取大 $T$ 控制两项周期化误差，再选有限凸组合，最后细化有限条插值，
即可分别满足 $\epsilon_C,\epsilon_J$。
这证明的是有限时差相关与均值速率的稠密性；不声称整个路径律或潜变量统计收敛，也不把无限均值律排出原问题。

## 同一正容差、零端点与零代价边界 {#sec-rh-circle-slack}

每个 $\delta>0$ 都有有限代价的严格可行 $\mathcal P$ 律。
选有限高度 $T$，使正虚部尾质量 $R_T=\sum_{\gamma>T}a_\gamma$ 满足 $2R_T/M<\delta$。
保留每个 $\gamma\le T$ 出现项的质量 $a_\gamma/M$，取常角速度 $\gamma$，把尾部概率 $R_T/M$ 放到零速。
有界高度只有有限个出现项，且 $R_T\to0$。
正速度对应周期 $2\pi/\gamma$、绕数一的原子，零速对应常路径；所得有限混合的代价有限，且在全实线上

$$
0\le C_0(x)-F(x)=\frac1M\sum_{\gamma>T}a_\gamma(1-\cos\gamma x)
\le\frac{2R_T}M<\delta.
$$

固定这样的 $\Pi_0$，记其误差 $e_0<\delta$、代价 $L_0$。
若完整类律 $\Pi$ 闭可行且代价 $L$ 有限，混合
$\Pi_b=(1-b)\Pi+b\Pi_0$，$0<b<1$，仍属于完整类。
其代价趋于 $L$，误差至多 $\delta-b(\delta-e_0)$。
以小于这项正余量一半的相关误差应用周期稠密性，并让代价误差任意小，
得到在同一个 $\delta$ 下严格可行的有限周期混合。
从趋近完整闭下确界的有限代价律出发，结合类包含关系，便得

$$
V_H^{\mathrm{closed}}(\delta)=V_H^{\mathrm{strict}}(\delta)
=V_{H,\mathrm{per}}^{\mathrm{closed}}(\delta)=V_{H,\mathrm{per}}^{\mathrm{strict}}(\delta)<\infty.
$$

周期化本身只给 $\delta+\epsilon$；有限代价严格内点和上述凸余量才把容差保持不变。
无限代价竞争者不能降低这些有限下确界。
混合不同容差的近最优律又说明 $V_H$ 在 $(0,\infty)$ 上凸、非增、非负且有限。
有限凸函数在开区间内连续且局部 Lipschitz：在一个更大的紧子区间上，凸性用两端割线斜率夹住内部所有割线斜率。
因此每个正容差的左右极限均等于本值。

对任何前向增量 $z\ge0$，$1-\cos z\le z$，可由积分 $\int_0^z\sin t\,dt\le z$ 得到。
故有限均值律满足 $1-C_\Pi(x)\le mx$。
尖点使 $(1-F(x))/x\to\infty$，所以在任意 $[0,H]$ 精确匹配的律都不可能有有限均值。
具体地，按每个正虚部出现项的质量 $a_\gamma/M$ 抽取 $\Gamma$，独立取模 $2\pi$ 的均匀相位 $\Phi$，置 $Q(t)=q(\Phi+\Gamma t)$。
给定 $\Gamma$ 后任何实平移均保持相位均匀，且正交性使相关为 $\mathbb E\cos(\Gamma x)=F(x)$。
每个样本速度有限，路径前向、局部绝对连续且紧区间实际长度有限；精确可行集因此非空，
但每个精确律在所有正跨度上的期望长度均无穷，$V_H(0)=\infty$。
$\mathcal P$ 中每个律代价有限，故其零容差闭可行集反而为空；两者的扩展下确界同为无穷不表示可行集相同。
零容差的严格可行集在两类中均为空。
同一不等式也直接给出 $V_H(\delta)\to\infty$：先固定足够小的 $x$ 使 $H\rho_0(1-F(x))/x$ 任意大，
再取 $\delta<(1-F(x))/2$。

令

$$
E_H=\max_{0\le x\le H}(1-F(x))\in(0,2].
$$

连续性保证最大值存在，尖点保证其正。
常路径的相关恒一、误差恰为 $E_H$，故 $\delta\ge E_H$ 时 $V_H=0$。
若 $0<\delta<E_H$，某个 $x>0$ 的 $1-F(x)>\delta$，于是
$V_H\ge H\rho_0(1-F(x)-\delta)/x>0$；严格可行性给出有限上界。
零代价律恰为支撑在全局常路径上的所有概率律：若 $A_Q(0,H)$ 的非负期望为零，
平稳性使它在所有 $[nH,(n+1)H]$ 同时为零，单调性使提升在这个可数覆盖上恒定。
反向显然。这也刻画了 $\delta\ge E_H$ 的全部闭零代价最小律，空间分布任意。
$\delta>E_H$ 时常路径严格取到零值；$\delta=E_H$ 时严格下确界仍为零，却不能取到，
因为任何零代价律的误差恰为 $E_H$。也可把常路径与一个误差小于 $E_H$ 的有限代价律混合，令后者权重趋零验证此边界。

## 取到最大值的时差测度对偶 {#sec-rh-circle-dual}

令 $X=C([0,H],\mathbb R)$，$\mathcal M([0,H])$ 为所有有限实有符号正则 Borel 测度，范数为总变差。
“有限”指总变差有限，不要求有限支撑。
对任意 $\lambda\in\mathcal M([0,H])$ 记

$$
\alpha_H(\lambda)=\inf_a\left\{L_a-\int c_a\,d\lambda\right\},
$$

内下确界遍历上节所有周期分段线性提升原子，不限制周期、绕数或片段数。
由于 $L_a\ge0$、$\|c_a\|_H\le1$，且常原子可用，
$-\|\lambda\|_{\rm TV}\le\alpha_H(\lambda)\le-\lambda([0,H])$，所以它是有限实数。
对每个 $\delta>0$，准确的对偶公式为

$$
V_H(\delta)=\max_{\lambda\in\mathcal M([0,H])}
\left\{\int F\,d\lambda-\delta\|\lambda\|_{\rm TV}+\alpha_H(\lambda)\right\}.
$$

先证弱对偶。有限混合的代价与相关都是凸平均，因此其线性代价减配对的下确界与原子下确界相同。
可行律的 $\int(F-c)\,d\lambda\le\delta\|\lambda\|_{\rm TV}$，故对偶表达式不超过其代价。
上节的四值相等遂给出不超过 $V_H$。

为证明等号和乘子存在，令 $\mathcal B$ 为 $(c_a,L_a)$ 在 $X\times\mathbb R$ 中的有限凸包，定义

$$
h(y)=\inf\{L:(c,L)\in\mathcal B,\ \|c-F-y\|_H\le\delta\}.
$$

$h\ge0$ 且凸，$h(0)=V_H(\delta)$。
严格可行 $(c_0,L_0)$ 给出正数 $r=\delta-\|c_0-F\|_H$，并在 $\|y\|_H<r$ 上使 $h(y)\le L_0$。
因此 $h$ 在零的开邻域有限且局部有界，凸性使它在那里连续。
Hahn–Banach 支撑论证给出连续线性次梯度 $\ell$：
$h(y)\ge h(0)+\ell(y)$ 对所有 $y$ 成立。
具体地，分离凸上图的内部与边界点 $(0,h(0))$；内部非空来自上述邻域。
分离泛函的竖直系数非正，因为上图向上无界；它不能为零，因为零周围的每个 $y$ 都有有限上图点。
归一化这一负系数得到所述次梯度。任意上图点与一个内部点的凸组合属于内部，令组合参数趋端点即可把支撑不等式延伸到全部上图。
这里不需要上图闭、原始可行集紧或原始最小律存在。

Riesz 表示把 $\ell$ 写成某个有限有符号正则测度 $\lambda$ 的积分。
对每个原子和每个 $\|b\|_H\le\delta$，有 $h(c_a-F+b)\le L_a$，因而

$$
L_a-\int c_a\,d\lambda
\ge V_H(\delta)-\int F\,d\lambda+\int b\,d\lambda.
$$

对 $b$ 取上确界得到 $\delta\|\lambda\|_{\rm TV}$，再对原子取下确界。
这个特定 $\lambda$ 的对偶值至少为 $V_H$，结合弱对偶便证明最大值确实取到。
对整个 $\mathcal A$ 取 $L_H-\int C\,d\lambda$ 的下确界也恰为 $\alpha_H$：
无限代价律无贡献，每个有限代价律由周期稠密性在相关与代价上逼近，配对误差至多为相关一致误差乘总变差。
反向由子类包含关系得到。

$\delta=0$ 时仍有扩展值无穷的上确界公式，但没有有限测度取到它。
固定 $x\in(0,H]$，取 $a_x=H\rho_0/x$、$\lambda_x=-a_x\delta_x$。
直接实际代价不等式给出 $L_a+a_xc_a(x)\ge a_x$，常原子取等，故 $\alpha_H(\lambda_x)=a_x$。
零容差对偶值为 $a_x(1-F(x))\to\infty$。
每个有限测度的单个对偶值却有限，所以不能取到无穷上确界。
$\delta\ge E_H$ 时零测度取到零值。
一般正容差最大测度不因此具有有限支撑；内原子极值问题仍未求解，
该对偶也不推出 $0<\delta<E_H$ 时原始最小律的存在性。

## 覆盖所有前向律的尖锐损失下界 {#sec-rh-circle-lower}

函数 $(1-\cos z)/z$ 在 $z\ge\pi$ 时至多为 $2/\pi$。
在 $(0,\pi)$ 内，其导数的符号等于 $z-\tan(z/2)$ 的符号。
$\tan(z/2)-z$ 先减至 $\pi/2$ 处的负极小值，再严格增至无穷，故在 $(0,\pi)$ 内唯一的根为上述 $\alpha$。
导数在根前正、根后负，且根处的比值等于 $\sin\alpha$；于是

$$
\frac2\pi<\kappa_{\rm circ}<1,\qquad
1-\cos z\le\kappa_{\rm circ}z\quad(z\ge0).
$$

右侧取等恰在 $z=0$ 或 $z=\alpha$；$\kappa_{\rm circ}<1$ 也可由 $\sin\alpha<1$ 看出。
任意有限均值原类律因此满足

$$
1-C_\Pi(x)\le\kappa_{\rm circ}mx\qquad(x\ge0).
$$

若该律还满足原区间上的可行条件 $\|C_\Pi-F\|_H\le\delta$，其中 $\delta\ge0$，则由
$1-F(x)-\delta\le1-C_\Pi(x)$ 及 $m\ge0$ 得

$$
m\ge\frac1{\kappa_{\rm circ}}
\sup_{0<x\le H}\frac{(1-F(x)-\delta)_+}{x}.
$$

无限代价的可行律自动满足所求代价下界。
使用实际尖点输入

$$
K(x)=M+\frac x2\log x+c_0x+R(x),\qquad |R(x)|\le2x^2
\quad(0<x\le1/2).
$$

当 $0<\delta<1$ 且 $2M\delta\le\min(H,1/2)$ 时，选择原区间内的真实时差 $x=2M\delta$，得到

$$
V_H(\delta)\ge\frac{H\rho_0}{\kappa_{\rm circ}}
\left\{\frac{D-\log(2M)-1}{2M}-\frac{c_0}M-4\delta\right\}.
$$

故对每个固定 $H>0$，下主项系数至少为 $H\rho_0/(2M\kappa_{\rm circ})$。
单个增量的不等式取等并不保证整个时差区间上的约束同时取等；尖锐上界还需构造。

## 实际导数、局部端点与正宽度表示 {#sec-rh-circle-horizon}

引用的源文件在 $0<x<\log2$ 上给出 $R'=r_1$、$r_1'=r_2$，并证明 $1/2<\log2$。
在 $0<x\le1/2$ 上，$r_1(x)\to0$、$|r_2(x)|\le4$、$|r_1(x)|\le4x$，且 $R$ 连续、$R(0)=0$。
把 $r_1(0)$ 置零，均值定理及零端点极限使其在闭半单位区间上为 $4$-Lipschitz，因而绝对连续。
导数 $r_2$ 可测并积分恢复 $r_1$；对 $R$ 使用微积分基本定理并让正下端点趋零，得 $R(x)=\int_0^xr_1(t)\,dt$。
从确切导数恒等式得到

$$
F'(x)=\frac{(\log x+1)/2+c_0+r_1(x)}M,\qquad
F''(x)=\frac{1/(2x)+r_2(x)}M.
$$

没有对 $O(x^2)$ 余项或谱级数作未经许可的逐项求导。
$F'$ 在 $(0,1/2]$ 的每个紧子区间上绝对连续，且 $F''(x)\ge[1/(2x)-4]/M$。
所以 $F$ 在 $(0,1/8)$ 严格凸，在 $1/8$ 端点仍有非负二阶导数。

对 $0<x\le h_{\rm safe}$，有 $\log x\le-2|c_0|-3$、$4x\le1/2$，故 $K'(x)\le-1/2$。
由 $\log y\le y-1$，$x\log(1/x)/2\le\sqrt x$；又 $x\le1$，于是

$$
K(x)\ge M-\sqrt x-|c_0|x-2x^2
\ge M-(|c_0|+3)\sqrt x\ge M/2>0.
$$

这证明 $H_{\rm grid}$ 的定义集合非空，并给出 $0<h_{\rm safe}\le H_{\rm grid}\le1/8$。
在此范围内曲率使 $K'$ 非递减。若 $h$ 在集合内，则所有 $0<x\le h$ 都有 $K'(x)\le0$ 且 $K(x)\ge K(h)\ge0$。
所以集合向下封闭，$K,K'$ 在正端点连续又使其正上确界属于集合，集合恰为 $(0,H_{\rm grid}]$。
若 $H_{\rm grid}<1/8$，至少一个端点等式 $K(H_{\rm grid})=0$ 或 $K'(H_{\rm grid})=0$ 成立，否则可由连续性延伸。
$H_{\rm grid}$ 界定下述局部表示的使用范围。全类对数阶结论对每个固定跨度都成立。

现固定 $0<H\le H_{\rm grid}$。记 $A_0=1/(2M)$，并定义

$$
\begin{aligned}
T_a(x)&=(1-|x|/a)_+,\qquad f(a)=aF''(a)=A_0+\frac{a r_2(a)}M\quad(0<a<H),\\
c_H&=F(H)\ge0,\qquad d_H=-HF'(H)\ge0.
\end{aligned}
$$

$f$ 是非负有界可测密度，且 $aF'(a)\to0$、$F(a)\to1$。
分部积分给出 $\int_0^Hf(a)\,da=HF'(H)-F(H)+1$，所以 $c_H+d_H+\int_0^Hf=1$。
对 $0<x<H$，

$$
\int_x^H(a-x)F''(a)\,da=F(x)-F(H)+(H-x)F'(H).
$$

加上常质量与宽度 $H$ 的原子后端点项相消，得到完整目标的正表示

$$
F(x)=c_H+d_HT_H(x)+\int_0^HT_a(x)f(a)\,da
\qquad(0\le x\le H).
$$

零端点用归一化，$H$ 端点用连续性纳入；$c_H$ 或 $d_H$ 为零均允许。

理想三角相关与常数的正混合在正时差上非负、非增且凸，一致极限也保持这些性质。
若 $H_{\rm grid}<1/8$，端点后要么 $K=0$ 且 $K'<0$ 导致立即取负值，要么 $K'=0$ 后由严格凸性开始递增。
因而上述理想三角混合不能在跨过该端点的区间上一致逼近到任意精度，连续化误差趋零也不能消去这个障碍。
这是三角混合机制的边界，不是整个连续前向路径类的不可实现性。

## 平移网格的连续前向实现 {#sec-rh-circle-grid-laws}

下面的统一构造把比较用的阶跃相关变成真正允许的连续路径。
固定宽度 $a>0$ 和 $0<\eta<1$。
令 $(X_n)_{n\in\mathbb Z}$ 为圆上整数平稳标签序列，独立取 $U$ 在 $[0,a)$ 上均匀，记 $b_n=U+na$。
比较路径 $S_a(t)=X_n$ 定义在 $[b_n,b_{n+1})$；比较路径可跳跃，只用于计算相关。
令 $\Delta_n\in[0,2\pi)$ 为 $X_{n-1}$ 到 $X_n$ 的主前向角。
在 $[b_n,b_n+\eta a]$ 内，实际路径以非负恒角速度 $\Delta_n/(\eta a)$ 前进；其余时间停在 $X_n$。

各端点相接。锚定一个边界角，再向两侧累加非负增量，得到全实线上的连续非递减实提升。
它在每个紧区间上分段线性、局部绝对连续，有限个格点只贡献有限角增量。
每次转向经过的所有原生扇区按前向次序访问，弧内观测保持不变。
若所有保留宽度至少为 $r>0$，角速度至多 $2\pi/(\eta r)$；这一上界只验证当前构造，不限制优化域。
标签、主前向角、整部与余数和插值公式都是 Borel 的；对有理时刻求值可测，故得到 $\mathcal X$ 上的 Borel 律。
当标签与宽度可测依赖参数时，同一论证给出可作概率混合的 Borel 概率核。

任意实平移把 $U$ 送到模 $a$ 的余数，并按依赖于 $U$ 的整数重编号标签。
余数仍均匀；给定余数时标签仅受确定整数平移，整数平稳性保持其分布。
插值规则与此变换交换，因而整个连续路径律对每个实平移不变。
这里无需假定原优化类具有独立或均匀角相位。

在任意确定时刻 $t$，实际 $Q_a(t)$ 与 $S_a(t)$ 仅可能在格子的首段 $\eta a$ 内不同，概率为 $\eta$。
两向量均为单位向量，故 $\mathbb E\|Q_a(t)-S_a(t)\|\le2\eta$，从而对每个实 $x$，

$$
\left|\mathbb E\langle Q_a(0),Q_a(x)\rangle
-\mathbb E\langle S_a(0),S_a(x)\rangle\right|\le4\eta.
$$

若平稳边界角的均值为 $g$，均匀格起点使确定时刻处于转向窗的概率为 $\eta$，
该窗内平均速度为 $g/(\eta a)$，故平均角速度为 $g/a$。
对非负速度用 Tonelli 积分，任意跨度 $h$ 的期望实际长度准确等于 $h\rho_0g/a$，无端点修正。
这直接计算真实绕行，不用任何谱一阶矩公式。

## 二值构造的精确基准代价 {#sec-rh-circle-binary}

取双向独立公平标签 $X_n\in\{u,-u\}$。
同格观测的内积为一，异格标签独立且均值为零；均匀格起点使同格概率为 $T_a(x)$。
因此比较相关恰为 $T_a$，平均前向角为 $\pi/2$。
对 $0<\delta<\min(1,H/M)$，取 $r=M\delta<H$、$\eta=\delta/16$。
把 $(0,r)$ 的宽度质量移到常路径，保留 $f(a)\,da$ 于 $[r,H)$ 及 $d_H$ 于 $H$。
被移走的质量满足

$$
b_r=\int_0^rf(a)\,da=\frac r{2M}+\frac1M\int_0^ra r_2(a)\,da,
\qquad \left|b_r-\frac r{2M}\right|\le\frac{2r^2}M.
$$

所有概率非负且仍归一化。
比较相关的误差为 $\int_0^r(1-T_a(x))f(a)\,da\in[0,b_r]$，$x\ge r$ 时等于 $b_r$。
因 $r<H\le1/8$，$b_r\le\delta/2+2M\delta^2\le3\delta/4$。
连续化误差至多 $4\eta=\delta/4$，所以实际律在整个 $[0,H]$ 内满足容差。
其精确代价为

$$
\begin{aligned}
L_H^{\rm bin}(\delta)
&=\frac{\pi H\rho_0}{2}
\left[\int_r^HF''(a)\,da+\frac{d_H}H\right]
=-\frac{\pi H\rho_0}{2}F'(r)\\
&=\frac{\pi H\rho_0}{4M}D
-\frac{\pi H\rho_0}{4M}(\log M+1+2c_0)+E_\delta,\\
|E_\delta|&\le2\pi H\rho_0\delta.
\end{aligned}
$$

第一行中 $F'(H)$ 与宽度 $H$ 原子的贡献相消，不能省掉该原子。
每个 $r,\eta$ 均正，所有积分有限；误差界来自 $|r_1(M\delta)|\le4M\delta$。
这是这族二值律的精确展开，其主项系数并非最优值系数。

## 有限旋转块及其相关恒等式 {#sec-rh-circle-blocks}

为接近尖锐损失常数，固定有限整数 $L\ge2$。
取 $J$ 在 $\{0,\ldots,L-1\}$ 上均匀，独立取双向独立均匀相位 $(\Phi_j)_{j\in\mathbb Z}$。
写 $j(n)=\lfloor(n+J)/L\rfloor$、$p(n)=n+J-Lj(n)$，并令

$$
X_n=q(\Phi_{j(n)}+p(n)\alpha).
$$

整数平移改变 $J$ 的余数并重编号独立相位，所以此标签序列整数平稳，各标签均值零。
相距 $k$ 的标签同块概率为 $(1-k/L)_+$；同块时相差角 $k\alpha$，异块时独立相位给内积期望零。
故

$$
r_k=\mathbb E\langle X_0,X_k\rangle
=(1-k/L)\cos(k\alpha)\quad(0\le k\le L),
\qquad r_k=0\quad(k\ge L).
$$

内部边界的前向角为 $\alpha$；块复位时新相位独立均匀，前向角在 $[0,2\pi)$ 上均匀，均值为 $\pi$。
因此

$$
g_L=\mathbb E\Delta_n=\frac{(L-1)\alpha+\pi}{L},\qquad
s_L=1-r_1=1-(1-1/L)\cos\alpha>0.
$$

这里的 $r_k$ 为标签相关，与解析余项导数 $r_1(x),r_2(x)$ 由下标和自变量区分。
令 $R_L$ 在非负整数处取 $r_k$ 并作分段线性插值，$y\ge L$ 时为零，再偶延拓。
若 $x/a=n+v$，$0\le v<1$，均匀格起点使格标号差为 $n,n+1$ 的概率分别为 $1-v,v$。
故旋转块阶跃比较相关为 $R_L(x/a)$，且 $-1\le R_L\le1$、$R_L(0)=1$。

置 $r_{L+1}=0$、$b_n=r_{n-1}-2r_n+r_{n+1}$，$1\le n\le L$。
$R_L$ 在正整数 $n$ 处的导数跳量为 $b_n$，包括在 $L$ 处接到零的跳量。
函数 $\sum_{n=1}^Lnb_nT_n(y)$ 有相同跳量，也在 $[L,\infty)$ 为零；差函数在 $[0,\infty)$ 上无导数跳量、全段仿射，因而恒零。
偶性把等式延伸到全实线。
所以

$$
R_L(y)=\sum_{n=1}^Lnb_nT_n(y),\qquad
\sum_{n=1}^Lnb_n=1,\qquad \sum_{n=1}^Lb_n=s_L.
$$

最后一式也由导数跳量望远镜求和得到。
$b_n$ 可以有符号；这个有限代数恒等式还不是概率混合。

## 对数渐消与非负剩余密度 {#sec-rh-circle-taper}

再固定 $0<\beta<1$，定义有限正参数

$$
\begin{aligned}
c&=\frac{(1-\beta)A_0}{s_L},\qquad B=\sum_{n=1}^L|b_n|\log n,\\
R_*&=1+\frac{2(1-\beta)B}{\beta s_L},\\
a_1&=\min\{H/(2L),\beta/(32L)\},\qquad a_0=a_1e^{-R_*}.
\end{aligned}
$$

令 $\psi(a)=1$ 于 $0<a\le a_0$，$\psi(a)=\log(a_1/a)/R_*$ 于 $a_0<a<a_1$，
并在 $a\ge a_1$ 取零。置

$$
w(a)=c\psi(a),\qquad G(a)=\sum_{n=1}^Lb_nw(a/n),\qquad
f_{\rm res}(a)=f(a)-G(a)\quad(0<a<H).
$$

$\psi$ 作为 $\log a$ 的函数为 $1/R_*$-Lipschitz，故
$|\psi(a/n)-\psi(a)|\le\log n/R_*$。
利用 $\sum b_n=s_L$，得到

$$
G(a)\le cs_L\psi(a)+cB/R_*
\le(1-\beta)A_0+\beta A_0/2=(1-\beta/2)A_0.
$$

所选 $R_*$ 直接保证 $cB/R_*\le\beta A_0/2$；若 $B=0$，误差项为零。
当 $a>La_1$ 时各项均为零。
当 $0<a\le La_1$ 时，解析余项界给出

$$
f(a)\ge A_0-4a/M=A_0(1-8a)\ge A_0(1-\beta/4).
$$

因此在 $G$ 的支撑内 $f_{\rm res}\ge\beta A_0/4$，支撑外 $f_{\rm res}=f\ge0$。
它是非负有界可测密度。特别地，$0<a\le a_0$ 时所有 $\psi(a/n)=1$，故准确有

$$
G(a)=(1-\beta)A_0,\qquad
f_{\rm res}(a)=\beta A_0+\frac{a r_2(a)}M.
$$

由于 $La_1\le H/2$，逐项换元 $a=nu$，并使用有限恒等式，可得

$$
\begin{aligned}
\int_0^HG(a)\,da
&=\sum_{n=1}^Lnb_n\int_0^{a_1}w(u)\,du
=\int_0^{a_1}w(u)\,du,\\
\int_0^{a_1}w(a)R_L(x/a)\,da
&=\int_0^HT_z(x)G(z)\,dz.
\end{aligned}
$$

中间有符号项只有限个，$w$ 有界可积，故交换和换元合法。
把这两式代入正宽度表示，在同一个完整区间内得到

$$
F(x)=c_H+d_HT_H(x)+\int_0^HT_a(x)f_{\rm res}(a)\,da
+\int_0^{a_1}R_L(x/a)w(a)\,da,\qquad 0\le x\le H.
$$

最终四种质量全部非负，$x=0$ 时总和为一。
端点质量 $c_H,d_H$ 未变，即使 $H=H_{\rm grid}$ 时其中一个为零也成立。

## 正容差构造、实际代价与精确局部值 {#sec-rh-circle-sharp}

对固定有限 $L$ 和固定正 $\beta$，置

$$
K_*=\beta A_0+2c+2/M,\qquad
r=\frac{\delta}{4K_*},\qquad \eta=\frac{\delta}{16}.
$$

取 $0<\delta<\min(1,4K_*a_0,4K_*)$，则 $0<r<\min(a_0,1)$。
删去两种表示中 $(0,r)$ 的宽度，把总质量
$B_T+B_R$ 移到常路径，其中

$$
B_T=\int_0^rf_{\rm res}(a)\,da\le\beta A_0r+2r^2/M,
\qquad B_R=\int_0^rw(a)\,da=cr.
$$

保留宽度 $H$ 原子、$[r,H)$ 上的剩余三角密度和 $[r,a_1)$ 上的旋转块密度。
质量仍非负且归一化，常质量为 $c_H+B_T+B_R$。
比较相关的截断误差非负，并在整个 $[0,H]$ 上至多为

$$
\begin{aligned}
E_{\rm cut}(x)
&=\int_0^r(1-T_a(x))f_{\rm res}(a)\,da
+\int_0^r(1-R_L(x/a))w(a)\,da\\
&\le B_T+2B_R\le K_*r=\delta/4.
\end{aligned}
$$

这里用 $T_a\le1$ 和 $-1\le R_L\le1$，以及 $r<1$。
对保留的三角项使用公平二值标签，对块项使用有限旋转块标签，统一按前述正时长规则连续化。
常质量用恒定路径 $u$。
所得混合是 Borel、每个实平移平稳、前向局部绝对连续的实际圆路径律 $\Pi_\delta$。
每个样本的速度至多 $2\pi/(\eta r)$，所以紧区间实际长度有限。
连续化误差至多 $4\eta=\delta/4$ 乘以不超过一的非恒定总质量，故

$$
\|C_{\Pi_\delta}-F\|_H\le\delta/2<\delta.
$$

直接使用平均边界角，得到精确平均角速率及实际长度

$$
\begin{aligned}
m_\delta&=\frac\pi2\left[\int_r^H\frac{f_{\rm res}(a)}a\,da+\frac{d_H}H\right]
+g_L\int_r^{a_1}\frac{w(a)}a\,da,\\
L_H(\Pi_\delta)&=H\rho_0m_\delta.
\end{aligned}
$$

由于 $r>0$，积分及期望均有限；Tonelli 和实平移平稳性保证没有遗漏跨度端点的转向贡献。
在 $(r,a_0)$ 上使用准确剩余密度，$r_2$ 有界，其余积分从固定正 $a_0$ 起，得到

$$
\int_r^H\frac{f_{\rm res}(a)}a\,da=\beta A_0\log(1/r)+O_{H,L,\beta}(1).
$$

对渐消区直接积分又有

$$
\int_r^{a_1}\frac{w(a)}a\,da
=c\log(a_0/r)+cR_*/2
=c\log(1/r)+O_{H,L,\beta}(1).
$$

因 $\log(1/r)=D+\log(4K_*)$，每个固定构造族准确给出

$$
m_\delta=A_0\left[\beta\frac\pi2+(1-\beta)\frac{g_L}{s_L}\right]D
+O_{H,L,\beta}(1).
$$

转向窗变短不改变每次实际前进角，所以没有隐含的平滑代价项。
先对每个固定有限 $L$、固定 $\beta>0$ 令 $\delta\downarrow0$，上述严格可行律给出

$$
\limsup_{\delta\downarrow0}\frac{V_H(\delta)}{H\rho_0D}
\le A_0\left[\beta\frac\pi2+(1-\beta)\frac{g_L}{s_L}\right].
$$

然后在这个标量不等式中先令 $\beta\downarrow0$，再令 $L\to\infty$。
由于 $g_L\to\alpha$、$s_L\to1-\cos\alpha>0$，右侧趋于 $A_0/\kappa_{\rm circ}$。
全类下界给出相反的下极限，因此两极限相等，证明开头的精确局部值。
等价地，给定任意系数余量，先选一个有限 $L$ 和正 $\beta$，再对该族取充分小的 $\delta$。
不需要对 $L,\beta$ 一致的误差估计；从未把 $L=\infty$、$\beta=0$、$r=0$ 或 $\eta=0$ 的路径作为竞争者。
固定构造族的 $O_{H,L,\beta}(1)$ 不推出值函数有 $O_H(1)$ 余项；值函数在此得到的是 $o_H(D)$。

与[常速类最小长度](appendix-a-native-rh-global-observables.md#常速圆轨道的最小期望弧长)比较，
$\mathcal L_H=H\rho_0(D+\log D)^2/(2\pi M)+O_H(D)$，故在证明的局部范围内

$$
\frac{D V_H(\delta)}{\mathcal L_H(\delta)}\longrightarrow\frac\pi{\kappa_{\rm circ}}.
$$

对每个固定 $H>H_{\rm grid}$，本页下界与[全跨度构造](appendix-a-native-rh-all-horizon-circle-cost.md#sec-rh-all-horizon-cost)合得 $V_H(\delta)=\Theta_H(D)$。
一般跨度的最优系数仍未确定，上述精确比值只在局部范围内得到证明。
每条构造路径虽定义于全实线，其对完整 $F$ 的误差保证始终只覆盖所指定的同一个 $[0,H]$。
小正容差下的最小律、唯一性、值函数的有界余项或第二项，以及对偶内部周期原子极值均未由这些论证解决。
这里得到实际圆路径类的变分结论，不据此推出原生控制、完整 Law III 或物理统一。

## 赤道原生门的门数与实际弧长 {#sec-rh-waist-gate-resources}

`ARGUED` 在站点之间执行原生门时，怎样同时控制门数和实际走过的极小弧长？在充分短的跨度上，完整 RH 相关的联合预算由有限门字的两个成本比精确给出。以下模型允许同一站点时刻执行有限个有序操作。站点读出最后的带符号单位法向量，每次门操作及其实际圆弧都计入成本。读数只涉及跨度内的时差。

令 $u(x)=1-K(x)/M$，$M=K(0)$。取 $H>0$ 充分小，使 $u'>0$、$u''<0$ 且 $u(H)<1/4$。上面的尖点公式给出 $u(0)=0$、$u'(x)\sim (2M)^{-1}\log(1/x)$ 和 $b(x):=-u''(x)=1/(2Mx)+O(1)$。每条样本路径的操作在有界区间内有限，带有有序操作标记的路径律对实数时移不变。要求所有时距 $x\in[0,H]$ 的期望有符号内积与 $K(x)/M$ 相差至多 $\delta$。记 $N,A$ 为长度为 $H$ 的时段上的期望门数和期望实际弧长。 [短时 RH 站点模型](appendix-a-native-rh-spectral-realization.md)

### 联合预算

所有门字 $W$ 都由原生双侧门组成，带符号单位顶点均在标量坐标为零的赤道上，每一段极小弧的法向夹角严格介于 $0$ 与 $\pi/2$。定义
$$
D(W)=1-q_{\rm in}\cdot q_{\rm out},\qquad
J(W)=|W|,\qquad L(W)=\rho_0\sum_{\text{门操作}}\theta_{\rm leg}.
$$
这里 $\rho_0=(\sqrt2-1)/2$，每段赤道法向大圆弧在实际弧体上的长度等于 $\rho_0$ 乘以夹角。记 $\mathcal C$ 为所有 $D(W)>1/2$ 的点 $(J(W)/D(W),L(W)/D(W))$ 的闭凸上包，即取凸包、逐坐标增加预算，再取闭包。 [赤道实际度量](appendix-a-actual-body-transport.md#ou-waist-central-refinement)

当 $0<\delta<u(H)$ 时，令
$$
r_\delta=\max_{0<x\le H}\frac{u(x)-\delta}{x}.
$$
期望预算 $(N,A)$ 的可行上集的闭包恰为 $Hr_\delta\mathcal C$。求 $\mathcal C$ 时每字至多需要 $23$ 门。采用原模四守卫的偶范数整数种子并将法向量归一化，得到同一个闭包。若 $\delta\ge u(H)$，常值路径给出零预算。若 $\delta=0$，可行律的两项期望资源都无限。小正容差时 $Hr_\delta\sim[H/(2M)]\log(1/\delta)$。

### 下界与有限门字

一个样本在 $(s,t]$ 内的操作构成门字，其端点亏损为 $D$。同一有符号状态再次出现时，可去掉回到该状态的整段门字，保持后续操作可行，两种成本均不增加。固定初始方向至多有 $24$ 个可达赤道顶点，故剩余字至多 $23$ 门。 [赤道顶点上界](appendix-a-native-rh-waist-length-optimum.md#sec-waist-length-optimum)若 $0<D\le1/2$，则 $J/D\ge2$。端点夹角 $\theta=\arccos(1-D)$ 满足 $D\le\theta^2/2$，而三角不等式给出 $L\ge\rho_0\theta$，故 $L/D\ge2\rho_0$。赤道六边形的原字 $(1,910)$ 把 $(i+j)/\sqrt2$ 依次送到 $(i+k)/\sqrt2$ 和 $(-j+k)/\sqrt2$。两段角都是 $\pi/3$，端点内积为 $-1/2$，故其比值 $(4/3,4\pi\rho_0/9)$ 在两个坐标上均更小。每个区间的正亏损成本比因此都属于 $\mathcal C$。 [双侧群的阶](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-groups)

对非负权重 $p,q$，令 $m_{p,q}=\inf_{(v,w)\in\mathcal C}(pv+qw)$。逐样本有 $pJ+qL\ge m_{p,q}D$，回到原状态时右边为零。加权期望成本若有限，平稳性和区间可加性使它与区间长度成正比。结合 $\mathbb E D\ge u(x)-\delta$，得 $pN+qA\ge Hr_\delta m_{p,q}$。非负权重的支撑半空间刻画闭凸上集，因为严格分离向量的任一负坐标都与可任意增大的预算矛盾。零容差时 $u(x)/x\to\infty$，再分别用 $J\ge D$ 和 $L\ge\rho_0 D$，得到两项期望都无限。

固定字后，每个前缀落在赤道上的条件是种子虚部上的有理齐次线性方程。由有理基底可知，该公共核中的有理向量稠密。归一化连续，严格锐角条件及 $D>1/2$ 在足够近的近似下成立。统一放大比例可清掉所有前缀坐标的分母，再加倍使种子具有偶范数。各前缀均为整数，故每一步都通过原模四守卫。反向执行采用同一字的逆序逆门，并逐一经过这些整数顶点。 [原守卫](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-main)

### 同一相关曲线的构造

给定字和宽度 $a\in(0,H]$，随机均匀平移等宽网格，并给整数编号的各格独立赋予公平二值标签。两标签分别持有字的两个端点。标签翻转时，在格界执行该字或逆字。时移使网格相位模一平移，并重编号独立标签，故带操作标记的路径平稳。相距 $x$ 的两站点落在不同格的概率为 $\min(x/a,1)$，此时标签相异的概率为 $1/2$。条件平均亏损为 $(D/2)\min(x/a,1)$，期望成本对为 $H(J,L)/(2a)$。

由积分 $u'$ 及 Tonelli 定理，
$$
u(x)=xu'(H)+\int_0^H\min(x,a)b(a)\,da,\qquad 0\le x\le H.
$$
宽度律取密度 $2ab(a)/D$ 并在 $H$ 处放质量 $2Hu'(H)/D$。总质量为 $2u(H)/D<1$，补足常值路径便精确得到 $u$。因 $b(a)\sim1/(2Ma)$，精确律的两项平均成本都发散。

记 $\delta_H=u(H)-Hu'(H)$。当 $0<\delta<\delta_H$ 时，唯一的 $\eta\in(0,H)$ 满足 $u(\eta)-\eta u'(\eta)=\delta$，因为该函数等于 $\int_0^\eta ab(a)\,da$。删去 $a<\eta$ 并把质量转给常值路径，亏损差介于零和 $\delta$ 之间，在 $x\ge\eta$ 时等于 $\delta$。比值 $(u(x)-\delta)/x$ 的导数等于 $(\delta-u(x)+xu'(x))/x^2$，故 $r_\delta=u'(\eta)$。积分截断后的成本得到
$$
(N,A)=Hr_\delta(J/D,L/D).
$$
当 $\delta_H\le\delta<u(H)$ 时，最大值在 $H$。只保留宽度 $H$，其质量为 $2[u(H)-\delta]/D$，其余为常值路径。此时亏损差从零增至 $\delta$，因为 $u'$ 递减且 $u'(H)\ge[u(H)-\delta]/H$。成本仍为上式。两种截断方案中的平均亏损都只依赖 $u,H,\delta$。对不同字作有限概率混合，就在同一相关曲线下实现成本比的凸组合。增大预算并取闭包给出上界。最后，$\delta=\eta/(2M)+O(\eta^2)$ 给出所述对数尺度。

### 最少门数与较短的两门路径

以 $Hr_\delta$ 归一化，最低门数预算为 $1$，该预算处的最小闭包弧长为 $\pi\rho_0/2$。一门的亏损小于 $1$，任一端点对的亏损至多为 $2$，所以 $J/D\ge1$。对每个正亏损字还有
$$
\frac{L}{D}\ge \rho_0\left(\frac{\pi}{2}-\frac{\pi}{\sqrt2}\sqrt{\frac JD-1}\right).
$$
若 $D\le1$，由余弦函数在 $[0,\pi/2]$ 上的凹性得 $\theta/D\ge\pi/2$。若 $J=2$ 且 $1\le D\le2$，用 $1-\cos y\ge2y^2/\pi^2$ 得 $\pi-\theta\le(\pi/\sqrt2)\sqrt{2-D}$。除以 $D$ 后用 $\pi/D\ge\pi/2$ 和 $\sqrt{2-D}/D\le\sqrt{2/D-1}$。若 $J\ge3$，右端非正。右端关于 $J/D$ 凸且递减，故不等式在闭凸上包中成立。

反向取原对角门 $q\mapsto r q\bar r$，$r=(1+i+j+k)/2$。种子取 $m(i+j+k)+n(i-j)$ 的归一化方向。它与门输出的内积为 $(3m^2-n^2)/(3m^2+2n^2)$。让正有理数 $n/m$ 从下方趋于 $\sqrt3$，就得到闭包点 $(1,\pi\rho_0/2)$。每个整数种子均可加倍使用守卫。在严格锐角类中，有正亏损就有 $J>D$。两门的情形是因为两段锐角之和小于 $\pi$。在使 $r_\delta$ 达到最大的时距上，期望亏损为正，故最低门数是极限值。

两门原字给出另一组可行成本。整数前缀为
$$
-6j+8k\xrightarrow{462}-6i-8j\xrightarrow{546}-6i-8k .
$$
按素数顺序 $(2,3,5;7,11,13)$ 解码，两门符号分别是 $(++-;++-)$ 和 $(++-;+-+)$。用两倍因子作双侧乘法并除以四直接得到这些前缀，平方范数都是 $100$。相邻内积为 $12/25$、$9/25$，端点内积为 $-16/25$。归一化门数为 $50/41$，归一化实际弧长为
$$
\frac{25\rho_0}{41}\left[\arccos\frac{12}{25}+\arccos\frac9{25}\right].
$$
取余弦级数的八次截断 $P_8(t)=1-t^2/2+t^4/24-t^6/720+t^8/40320$，在 $t=1071/1000,1203/1000$ 上均有 $\cos t\le P_8(t)$。代入得到 $P_8(1071/1000)<12/25$、$P_8(1203/1000)<9/25$。所以弧长小于 $1137\rho_0/820$。由 $\pi>223/71$，这小于最低门数极限弧长的 $88.3\%$。两门方案通过上面的网格律保持相同的短时相关曲线。

若门数不限，改变同一两门字的初始方向，即可得到每单位亏损的精确最小弧长，约为 $1.3857230802\,\rho_0$。 [精确弧长代价](appendix-a-native-rh-waist-length-optimum.md#sec-waist-length-optimum) 两族显式两门字生成整个门数与弧长预算。 [联合前沿](appendix-a-native-rh-waist-length-optimum.md#sec-waist-joint-frontier)
