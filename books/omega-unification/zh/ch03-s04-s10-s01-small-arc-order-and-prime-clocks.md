# 小弧次序与素数时钟读数

## 单弧与两段正交路线的哪些读数相同？ {#ou-small-arc-order-comparison}

`MODEL / ARGUED` 从单位四元数的恒等元出发。固定一个正零点纵标 $\gamma$，用速率同为 $A>0$ 的三个独立指数时延构造角度 $\Theta=\gamma H$ 和 $\Theta'=\gamma(H_2-H_1)$，角度按 $2\pi$ 取模。两个时延之差的密度为 $Ae^{-A|h|}/2$，故 $\Theta'$ 与乘上独立均匀正负号的 $\Theta$ 同分布。把每个角折叠到它在圆上距零的角距离 $s\in[0,\pi]$，两种制备所得的距离同分布。在成对制备中，给定 $s$ 后主值角的正负号各占一半。[角时钟与频率归一化](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#ou-angular-sector-frequency-source)

指定总腿长 $0<L\le\pi/2$，记 $t=s/\pi$，令 $a=Lt$、$b=L(1-t)$。单次制备取通往 $Q_+=e^{ia}e^{jb}$ 的最短测地弧。成对制备沿两条正交轴依次移动，由折叠前的主值角符号选择 $Q_+$ 或反序乘积 $Q_-=e^{jb}e^{ia}$。长度采用单位三维球面上的角距离。按 $1,i,j,k$ 的坐标 $(w,x,y,z)$ 展开乘积，得到

$$
Q_\pm=(\cos a\cos b,\ \sin a\cos b,\ \cos a\sin b,\ \pm\sin a\sin b).
$$

在 $w>0$ 处，两种次序给出相同的对数读数 $-\log w$。若 $L=\pi/2$ 且 $t\in\{0,1\}$，读数趋于 $+\infty$。这两个分段比的概率均为零。直达弧长为 $\arccos w$，两腿总长为 $L$。三条路径上的每一点到恒等元的角距离都至多为 $L$。当 $L=\pi/2$ 且 $0<s<\pi$ 时，对数读数为 $-\log((\sin s)/2)$。[四元数坐标与时钟制备核验](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7319312390)

对每个固定的 $L$，有界可测端点读数 $F$ 在两种制备中**逐个正纵标**给出相同均值，当且仅当 $F(Q_+(s))=F(Q_-(s))$ 对几乎所有 $s$ 成立。此条件也使读数的整个分布相同。为证必要性，记两端读数之差为 $g$。由折叠密度，在每个 $\lambda=A/\gamma$ 处有 $\int_0^\pi g(s)\cosh(\lambda(\pi-s))\,ds=0$。积分关于 $\lambda$ 为整函数。正纵标无界，这些参数便在零处聚集，故零点处各偶阶导数都消失。$(\pi-s)^2$ 的多项式在 $[0,\pi]$ 上的连续函数中稠密，因此 $g$ 几乎处处为零。若仅对一个给定频率律取平均，所得测量条件较弱。

**小弧上的读数差有多大？** 选原生 Hurwitz 参考 $U=(1+i+j+k)/2$，做一次成功概率为 $\langle U,Q\rangle^2$ 的伯努利读出。对整数代表，严格声明 `Omega.Ternion.kappa` 用点积的平方除以两范数平方的乘积。在 $L=\pi/2$、$\tan(s/2)=1/2$ 处，两种次序的整数代表为 $(2,1,4,\pm2)$，读数分别为 $81/100$、$25/100$。在 `trureturing@3c2b40898227` 的严格 Omega 后端，空内核重放了 `Omega.AxisRayReadout` 命名空间下的四个根声明（`forwardDot`、`backwardDot`、`forwardReference`、`backwardReference`）。其传递依赖闭包共 204 个声明，使用零条公理。[严格保真度定义](https://github.com/the-omega-institute/trureturing/blob/3c2b40898227cb21e1bb59aaa3060dec83c488d8/src/OmegaMath/Ternion/Heap/Fidelity.lean#L27) · [严格重放](https://github.com/the-omega-institute/trureturing-experiments/blob/d776b7915096c6f738874be8458721933c4aeca5/experiments/ch39-omega-research/replay/ch39-native-axis-order-frame.md#复算)

对任意上述 $L$，直达路线的成功概率比公平选择两种次序时的平均成功概率高出

$$
\Delta_L(t)=\tfrac12(\cos a\cos b+\sin L)\sin a\sin b.
$$

这是因为 $x+y=\sin L$，两种次序的重叠平方相减，再除以二即得公平混合的差值。两条腿都有正长度时，差值严格为正，同一投影设置就能给出两个不同的伯努利分布。对所有分段比取最大值，等分 $a=b=L/2$ 达到锐界 $(1-\cos L)(1+\cos L+2\sin L)/8$。事实上，令 $d=\cos(a-b)$，差值的八倍为 $(d-\cos L)(d+\cos L+2\sin L)$，在 $[\cos L,1]$ 上严格递增。

`ARGUED / CERT` 当 $L\downarrow0$ 时，$\Delta_L(t)/L^2$ 在 $0\le t\le1$ 上一致趋于 $t(1-t)/2$。沿用临界线输入 [@thm-ou-ch03-imported-rh]，设 $S_2=\sum_{\gamma>0}\gamma^{-2}$，按重数计，对每枚零点赋予 $\gamma^{-2}/S_2$ 的抽样权，并取 $A=S_2^{-1/2}$。平均差值除以 $L^2$ 的极限为 $0.0824147222546582034792\ldots$。设 $k=\pi A/\gamma$，则 $t$ 的条件密度为 $k\cosh(k(1-t))/\sinh k$。对 $t(1-t)/2$ 积分得到 $\coth(k/2)/(2k)-1/k^2$。将双曲余切展开为部分分式，平均系数便为 $\sum_{n\ge1}T(A/(2n))/(2\pi^2 n^2)$，其中 $T(u)=\mathbb E[\gamma^2/(\gamma^2+u^2)]$。各预解式的级数交替，比值绝对值至多为 $A^2/(4\gamma_1^2)<0.055$。复算程序从 $\log\xi$ 提取负次矩，用首个省略项控制余项。这一比较固定了时钟律和参考相位。把仪器的物理用时对应到路径角长，还需要速度标定。[区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/d776b7915096c6f738874be8458721933c4aeca5/experiments/ch39-omega-research/replay/native-axis-order/small-orthogonal-order.py)

**一个固定的观察标架能交换两种次序吗？** 设 $R(w,x,y,z)=(w,x,y,-z)$。固定 $L$ 后，对每个 $s$ 都把 $Q_+(s)$ 送到 $Q_-(s)$ 的正向正交变换唯一，等于 $G_L=R(I-2nn^\mathsf{T})$，其中 $n=(\sin L,-\cos L,-\cos L,-\sin L)/\sqrt2$。正序弧满足 $w-z=\cos L$、$x+y=\sin L$，故落在 $n^\perp$ 内。它的两个端点线性无关，中点又有非零 $k$ 分量，因此这条弧张成整个超平面。超平面上的限制与行列式共同确定四个坐标上的作用。特别地，$G_L$ 将共同起点移动角距离 $\arccos(\cos^2 L)$。在 $L=\pi/2$ 时，$G(w,x,y,z)=(z,x,y,-w)$，以它共轭会置换原生的 64 个门址。独立公平抽选恒等或 $G$ 作用于正序端点，得到成对制备的端点律。单一确定标架会保持支撑的拓扑，而这里两种支撑分别是一条闭弧和两条仅在两端相接的弧。[整数实现与原生门置换](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7320657691)

## 两腿总长取何值时，交换次序仍能保持原生门字典？ {#ou-small-arc-native-observers}

两腿总长为 $L=\pi/4$ 或 $L=\pi/2$ 时，正向换序标架保留全部 64 个原生门址。[标架分类与例外分割比](appendix-a-rational-orthogonal-gates.md#ou-variable-scale-native-observer-details)

## 有限素数幂和能分辨小弧上的次序差吗？ {#ou-small-arc-prime-calibration}

`ARGUED / CERT` [正交双段与直达单弧](#ou-small-arc-order-comparison)的二次系数也能从素数端给出区间。由 [@thm-ou-ch03-imported-rh]，非平凡零点满足 $\Re\rho=1/2$。设 $H(z)=\sum_{\gamma>0}(\gamma^2+z)^{-1}$，按重数计。则 $A^2=1/H(0)$，二次系数为 $C=\sum_{n\ge1}H(A^2/(4n^2))/(2\pi^2 n^2H(0))$。将 $\xi$ 的零点配对写成乘积，得到 $z>0$ 时的恒等式 $H(z)=(\xi'/\xi)(1/2+\sqrt z)/(2\sqrt z)$。由此可以在欧拉乘积绝对收敛的半平面内取值，复算同一系数。

展开 $H(16-y)=\sum_{j\ge0}B_j y^j$，其中 $B_j=\sum_{\gamma>0}(\gamma^2+16)^{-j-1}$。取整数截断点 $X\ge2$，在 $s=1/2+\sqrt{16-y}$ 处计入 $\xi$ 的伽马因子和初等因子，并用素数幂和 $-\sum_{p^m\le X}(\log p)p^{-ms}$ 计算 $\zeta$ 的对数导数。在 $|y|\le8$ 内有 $\Re s\ge\sigma=1/2+\sqrt8$。截去的级数对 $H$ 的贡献绝对值至多为 $E=(2\sqrt8)^{-1}\int_X^\infty(\log v)v^{-\sigma}\,dv$。由柯西估计，$B_j$ 的误差至多为 $E/8^j$。

从素数端还能算出 $q=16\sqrt{B_1}<0.092$。每项 $(\gamma^2+16)^{-1}$ 均不超过 $\sqrt{B_1}$，故在整个 $0\le y\le16$ 上，$J$ 次截断的余项介于零与 $B_0q^{J+1}/(1-q)$ 之间。取 $y=16$ 可夹住 $H(0)$，并核实 $A^2/4<16$。将 $(16-A^2/(4n^2))^j/n^2$ 对所有 $n$ 求和，只需用伯努利数算出至 $\zeta(2j+2)$ 的各偶数点值。权重 $1/(2\pi^2 n^2)$ 的总和为 $1/12$，故除以 $H(0)$ 之前，这一截断对分子的误差贡献至多为上述一致余项界的十二分之一。取 $X=2^{20}$、$J=10$，所得区间给出 $0.08241472216<C<0.08241472235$。这一包围使用 82,267 个素数幂以及无穷处因子。[区间复算](https://github.com/the-omega-institute/trureturing-experiments/blob/27c94ba2c4250c72413de3a1e63bd78b3324b6bc/experiments/ch39-omega-research/replay/native-axis-order/prime-power-small-arc.py)

## 已知二阶项能预测下一阶时钟读数吗？ {#ou-small-arc-quartic-readout}

`ARGUED / CERT` 记 $m=t(1-t)$，其中 $t$ 为两腿分割比。在 $\Delta_U=(w+\sin L)z/2$ 中展开 $w=\cos(Lt)\cos(L(1-t))$ 与 $z=\sin(Lt)\sin(L(1-t))$，得到

$$
\Delta_U=\tfrac12mL^2+\tfrac12mL^3-\tfrac13m(1-2m)L^4+O(L^5).
$$

在紧参数矩形上，关于 $L$ 的前五阶导数都有界，因此余项对 $0\le t\le1$ 一致。均值的二、三阶系数都等于 $C=\mathbb E[m]/2$。四阶系数 $D_4=(2\mathbb E[m^2]-2C)/3$ 还依赖 $m$ 的二阶矩。例如一种制备固定 $m=1/8$，另一种令 $m=0$ 与 $m=1/4$ 各占一半。两者的 $C$ 相同，$D_4$ 不同。

对指定的零点逆平方加权律，四次伯努利多项式 $m^2-1/30$ 的傅里叶余弦系数为 $-3/(\pi^4 n^4)$。记 $k=\pi A/\gamma$，则折叠钟给 $\cos(2\pi nt)$ 的条件均值为 $k^2/(k^2+4\pi^2 n^2)$。将一减去该分式后对频率取平均，得到 $\mathbb E[m^2]=3\sum_{n\ge1}H(A^2/(4n^2))/(\pi^4 n^4 H(0))$。上述有限素数幂计算给出 $-0.03307019642<D_4<-0.03307019625$。[素数幂区间与有理恒等式](https://github.com/the-omega-institute/trureturing-experiments/blob/4eb9dacd0a6cd77889e96440fc2716927784996f/experiments/ch39-omega-research/replay/native-axis-order/prime-small-arc-quartic.py)

另取原生参考 $U'=(1-i-j+k)/2$，其命中概率差为 $\Delta_{U'}=(w-\sin L)z/2$。两种读数都用同一分割比律比较直达与公平双序。因为 $w-z=\cos L$，逐点有 $\Delta_U+\Delta_{U'}-\cot L\,(\Delta_U-\Delta_{U'})=z^2$。将这一组合的均值除以 $L^4$，对 $\mathbb E[m^2]$ 的向下偏差至多为 $L^2/48$。事实上，由两腿范围上的 $0\le x-\sin x\le x^3/6$ 可得 $0\le m-z/L^2\le m(1-2m)L^2/6$。两种概率差相减时的绝对测量误差，在该组合中的系数为 $|\cot L|$。[推导与读出协议](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7322853739)
