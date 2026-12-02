# 闭合门误差的旋转代价

[原生门路径的标定与时钟](appendix-a-native-gate-calibration-and-clocks.md)

## 一阶门误差抵消后留下的二阶转角 {#clock-ou-native-second-order-area}

`ARGUED` 沿用[门字模型](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-word-error-transport)的输运误差向量 $z_j=H_jZ_j$。设 $\sum_jz_j=0$，记 $E=\sum_j|z_j|^2$。相对误差是有序乘积 $\exp(\epsilon[z_m]_\times)\cdots\exp(\epsilon[z_1]_\times)$。展开乘积及其对数得

$$
\log(\widehat P P^{-1})=\epsilon^2[B]_\times+O((|\epsilon|\sqrt{mE})^3),
\qquad B=\frac12\sum_{j>i}z_j\times z_i.
$$

由于 $\sum_j|z_j|\le\sqrt{mE}$，当 $|\epsilon|\sqrt{mE}$ 充分小时余项界一致。以 $p_0=0$ 和 $p_j=\sum_{i\le j}z_i$ 定义顶点，一阶抵消使误差多边形闭合，其有向面积向量为 $-B$。

当 $m\ge3$，锐界为 $|B|\le(E/4)\cot(\pi/m)$。把多边形投影到垂直于 $B$ 的平面，将平面顶点表示成复数周期序列 $p_j$，Fourier 系数记作 $\widehat p_k$。有向面积为 $(m/2)\sum_k|\widehat p_k|^2\sin(2\pi k/m)$，投影边平方能量为 $4m\sum_k|\widehat p_k|^2\sin^2(\pi k/m)$。每个非常数模的面积与能量之比为 $\cot(\pi k/m)/4$。平面正 $m$ 边形取到最大的绝对比值。反向遍历会反转二阶转轴。若仅有两条互相抵消的误差向量，两次误差旋转恰为互逆。

对正多边形，令 $C$ 绕法向旋转 $\theta=2\pi/m$，$A_0$ 是首条边的误差旋转，角长为 $a=|\epsilon|\sqrt{E/m}$。各条边的误差旋转由 $C$ 的幂共轭得到。由于 $C^m=1$，其有序乘积是 $(C^{-1}A_0)^m$。两轴垂直，充分小的 $a$ 下，净主角为 $m(\beta-\theta)$，其中 $\cos(\beta/2)=\cos(\pi/m)\cos(a/2)$。展开得 $ma^2\cot(\pi/m)/4+O_m(a^4)$。在这项比较中，共同的标量时钟保留用时，标架读数还能保留门序所给的面积方向。

## 闭合误差转动标架所需的累计角长 {#ou-closed-error-exact-holonomy}

`ARGUED` 考虑已输运门误差的连续旋转模型。以 $u(t)$ 表示实验室角扰动，$R'(t)=[u(t)]_\times R(t)$，$R(0)=I$。要求一阶抵消 $\int_0^1u(t)\,dt=0$，累计角长记为 $L=\int_0^1|u(t)|\,dt$。给定末端主转角 $0<\phi\le\pi$，最短累计角长为

$$
L_{\min}(\phi)=\sqrt{\phi(4\pi+\phi)}.
$$

按弧长重参数化后，最短角长等价于最小能量 $\frac12\int_0^1|u|^2\,dt$。能量有界时，可取控制弱收敛、旋转一致收敛的子列，其积分方程和端点约束都传到极限。末端旋转非恒等时，联合约束 $\int u=0$ 与 $R(1)$ 的端点微分满秩。否则非零端点乘子会给出形如 $R(t)R(1)^{-1}b$ 的常向量，使 $u(t)$ 限在其固定轴。一阶积分为零便迫使 $R(1)=I$。

能量乘子条件因此给出 $u=p+R(t)w$，其中 $p,w$ 为常向量。求导得 $u'=p\times u$。非平凡闭合控制垂直于 $p$ 并完整转过 $k$ 圈，$|p|=2\pi k$ 且 $k\ge1$。此时

$$
R(t)=\exp(t[p]_\times)\exp(t[u(0)-p]_\times).
$$

末端旋转的展开角为 $\sqrt{L^2+4\pi^2k^2}$。要取得主角 $\phi$，大于 $2\pi k$ 的最小展开角是 $2\pi k+\phi$。对 $k$ 取最小得上式，一圈控制达到等号。用共同共轭可指定末端轴。这个界适用于任意分段常值门误差控制，小预算时最大转角的 $L^2$ 首项系数为 $1/(4\pi)$。

带符号旋子的方程 $Q'=uQ/2$ 有相同的满秩论证与旋转极值，而末端公式为 $Q(1)=(-1)^k\exp((u(0)-p)/2)$。若用 $\psi=2\arccos\operatorname{Re}Q(1)\in(0,2\pi]$ 表示带符号转角，最短角长为 $\sqrt{\psi(4\pi+\psi)}$。特别地，$Q(1)=-1$ 首次能在 $L=2\pi\sqrt3$ 达到。两种符号在任意轴上的 Hopf 读数相同，带符号旋子比较仍能区分。[原生门误差模型](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-word-error-transport)

对 $m\ge3$ 个等长扰动组成的正多边形，令总角长为 $L$，$A=\exp(p/(2m))$、$B=\exp(u(0)/(2m))$，其中 $|p|=2\pi$。带符号乘积化为 $A^m(A^{-1}B)^m$。两轴垂直给出 $\operatorname{Re}(A^{-1}B)=\cos(\pi/m)\cos(L/(2m))$。固定 $L$，写 $S=\sqrt{4\pi^2+L^2}$。扣除一整圈后的展开角为

$$
2m\arccos\!\left(\cos(\pi/m)\cos(L/(2m))\right)-2\pi
=S-2\pi-\frac{\pi^2L^2}{6Sm^2}+O_L(m^{-4}).
$$

带符号与射影主角各取相应分支。修正项刻画这族正多边形的收敛速度。[独立核对与四元数复算](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298475679)

## 旋子两侧同时闭合的门误差 {#ou-bilateral-closed-error-length}

`ARGUED` 以 $H(x)=Q_LxQ_R^{-1}$ 表示单位四元数上的带符号双侧动作。在连续误差模型中令 $\dot Q_L=uQ_L/2$、$\dot Q_R=vQ_R/2$，初值为一，并分别要求 $\int u=\int v=0$。$H$ 的角速度是 $(L_u-R_v)/2$，其中 $L_u,R_v$ 表示左右乘。由 $\operatorname{tr}(L_uR_v)=4\operatorname{Re}(u)\operatorname{Re}(v)=0$，两侧斜矩阵在 Frobenius 内积下正交。除以二前的范数分别为 $2|u|$ 与 $2|v|$，故控制的 Frobenius 长度为 $\int\sqrt{|u|^2+|v|^2}$。

给定带符号提升，令 $\psi_L,\psi_R\in[0,2\pi]$ 是按 $2\arccos\operatorname{Re}Q$ 取的转角，置 $f(x)=x(4\pi+x)$。单侧闭合误差的代价为 $\sqrt{f(\psi)}$。积分三角不等式给双侧代价下界 $\sqrt{f(\psi_L)+f(\psi_R)}$。两侧最短控制在同一时间区间各按恒速执行即取等。对于带符号 $\mathrm{SO}(4)$ 动作，在共同换号的两个提升中取最小，平方代价为

$$
\min\big\{f(\psi_L)+f(\psi_R),\ f(2\pi-\psi_L)+f(2\pi-\psi_R)\big\}.
$$

两项的差为 $12\pi(\psi_L+\psi_R-2\pi)$。能恢复两侧射影旋转的报告允许各侧独立换号，因此分别用两主角 $\min(\psi_i,2\pi-\psi_i)$。在同一射影报告里，两个相反带符号动作的共同 Frobenius 预算至少是 $\pi\sqrt5$。可为一项动作选两角都至多为 $\pi$ 的提升，另一项则必有一角至少为 $\pi$。提升为 $(i,1)$ 与 $(-i,1)$ 的动作达到该界。对恒等射影报告，带符号动作 $-I$ 的代价为 $2\pi\sqrt3$。若指定双侧提升 $(-1,-1)$，代价为 $2\pi\sqrt6$，所得 $\mathrm{SO}(4)$ 动作回到 $I$。

对算子范数，可以分别共轭两侧以对齐轴，此时两个正交平面的转速大小是 $||u|-|v||/2$ 与 $(|u|+|v|)/2$。给定带符号提升的最短代价为 $[\sqrt{f(\psi_L)}+\sqrt{f(\psi_R)}]/2$。相应的三项符号门槛是 $\pi\sqrt5/2$、$\pi\sqrt3$、$2\pi\sqrt3$。这些长度使用两侧独立控制的角误差与能同时恢复两侧射影旋转的读数。[迹恒等式、范数与符号复核](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7299639771)
