# 热流阈值与局部零点重数 {#sec-appm-heat-threshold-simplicity}

谱的位置与谱的重数是不同的读数。[§31.3 的热流](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#rem-ch34-heat-flow-strip)给出全局实零点阈值；本节说明为何阈值恰为零仍未判定端点零点的重数。以下均为**手工推导，未由 Lean 检查**：先看单零点的局部延拓，再构造一个端点零点全都单重的整函数热流，最后把紧集稳定性应用于实际的 $H_t$。这与[有限迹的单重性判据](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/appendix-c.md)中的信息边界相呼应：每个有限窗口上的控制不自动给出全局统一裕量。

## 局部单零点与紧集上的时间裕量

设 $F(t,z)$ 在 $\{0\}\times\mathbb C$ 的一个邻域上联合全纯，满足共轭对称性，初始整函数 $F(0,\cdot)$ 非恒零且所有零点均为实单零点。这里暂不要求热方程。在初始零点 $a$ 处，$F_z(0,a)\ne0$；解析隐函数定理给出唯一局部零点分支 $z(t)$。实时间下，共轭分支也是同一零点的延拓，唯一性使 $z(t)$ 为实数。因此一个单零点在充分小的正、负时间内都留在实轴。

这个结论在每个固定紧集上可以统一：对每个 $R>0$，存在 $\epsilon_R>0$，使实时间 $|t|<\epsilon_R$ 时 $|z|\le R$ 内的所有零点均为实数。证明如下。取 $R'>R$，使 $|z|=R'$ 上没有初始零点。在圆内有限多个初始零点周围取互不相交、关于共轭不变的小圆盘，圆盘闭包均在 $|z|<R'$ 内且各含一个初始零点。令 $K$ 为闭圆 $|z|\le R'$ 去掉这些小圆盘内部后的紧集，则

$$
\eta:=\min_{z\in K}|F(0,z)|>0.
$$

取 $t_0>0$ 足够小，使函数在有关紧集附近联合全纯，并令

$$
M:=\max\left\{1,\sup_{|t|\le t_0,\ z\in K}|F_t(t,z)|\right\}<\infty.
$$

沿实时间线段积分可知，当 $|t|<\min\{t_0,\eta/(2M)\}$ 时，$K$ 上 $|F(t,z)-F(0,z)|<\eta/2$。因此 $K$ 上没有零点；Rouché 定理保证每个小圆盘内恰有一个零点，按重数计。共轭对称性使这个唯一零点为实数。这覆盖了 $|z|\le R$ 内的所有零点；若初始圆内没有零点，只用 $K$ 上的非零性即可。

注意 $\eta$、$M$ 与 $\epsilon_R$ 可以随 $R$ 变化。有限个单实根的多项式另有固定次数这一条件，因而能把有限个根邻域合成全局的短时间裕量；整函数的无限零点集没有这个有限性保障。

## 端点全单重的偶整函数反模型

::: {.remark #rem-appm-simple-heat-endpoint title="零阈值与端点全单重可以共存（手工推导）"}
令

$$
\alpha=\frac1{\sqrt2},\qquad
F(t,z)=e^t\cos z+e^{t/2}\cos(\alpha z).
$$

这个联合整函数关于 $z$ 为偶函数、满足共轭对称性与 $F_t=-F_{zz}$。它是带热权重的正二原子频率测度的余弦变换。其所有零点均为实数的时间集合恰为 $[0,\infty)$，而 $F(0,\cdot)$ 的每个零点都是单零点。

**初始零点。** 因式分解

$$
F(0,z)=2\cos\frac{(1+\alpha)z}{2}\cos\frac{(1-\alpha)z}{2}
$$

给出两列单实零点。若它们相交，则存在整数 $k,l$ 满足 $z=\pi(k+l+1)$、$\alpha z=\pi(k-l)$。若 $k+l+1\ne0$，则 $\alpha$ 为有理数；否则 $z=0$，但 $F(0,0)=2$。两者均矛盾，所以这两列不相交。

**非负时间。** 除以 $e^t$，令 $c=e^{-t/2}\le1$。若 $x+iy$（$y\ne0$）是零点，实部与虚部方程分别给出余弦、正弦关系，平方相加得到

$$
1=\cos^2x\left(\frac{\cosh y}{c\cosh(\alpha y)}\right)^2
 +\sin^2x\left(\frac{\sinh y}{c\sinh(\alpha y)}\right)^2>1.
$$

因为 $0<\alpha<1$，两个平方比值都严格大于一。这排除了所有非实零点。若 $t>0$ 时实零点的导数也为零，两条方程将给出

$$
1=c^2\bigl(\cos^2(\alpha x)+\alpha^2\sin^2(\alpha x)\bigr)\le c^2<1,
$$

再次矛盾。因此非负时间的零点也全部单重。

**每个负时间。** 此时 $c=e^{-t/2}>1$。从 $(M_0,N_0)=(1,0)$ 出发，取整数递推

$$
M_{k+1}=3M_k+4N_k,\qquad N_{k+1}=2M_k+3N_k.
$$

递推保持 $M_k^2-2N_k^2=1$，且 $M_k$ 为奇数、$N_k\to\infty$。因此

$$
\delta_k:=M_k-\sqrt2N_k
 =\frac1{M_k+\sqrt2N_k}\longrightarrow0.
$$

令 $x_k=2\pi N_k$，则在复变量 $w$ 的每个紧集上一致收敛：

$$
\begin{aligned}
e^{-t}F(t,x_k+w)
 &=\cos w+c\cos(\pi M_k-\pi\delta_k+\alpha w)\\
 &\longrightarrow L_t(w):=\cos w-c\cos(\alpha w).
\end{aligned}
$$

函数 $q(y)=\cosh y/\cosh(\alpha y)$ 从 $q(0)=1$ 严格增至无穷，因为 $y>0$ 时其对数导数为 $\tanh y-\alpha\tanh(\alpha y)>0$。故恰有 $y_t>0$ 使 $q(y_t)=c$，且 $iy_t$ 是 $L_t$ 的单零点。取以它为中心、半径小于 $y_t/2$ 且只含此零点的小圆盘。Rouché 定理把该非实零点传递给所有充分大的平移 $F(t,x_k+\cdot)$。于是每个负时间都有任意远处的非实零点。

这个反模型同时具有热方程、偶对称、正频率测度与零阈值，却没有多重端点零点。它的二原子测度不是 $H_t$ 的光滑算术核，不能据此判定实际 ζ 零点的单重性。$\square$
:::

## 实际 ζ 热流：什么必须逃出有界区域？

沿用 [@rem-ch34-heat-flow-strip] 的 $H_t$ 与核 $\Phi$。对 $u\ge0$，从 $n=1$ 项中提取指数因子后，其余求和由一个收敛的多项式权重级数控制，故存在 $C>0$ 使

$$
|\Phi(u)|\le C\exp(9u-\pi e^{4u}).
$$

在每个复 $(t,z)$ 紧集上，任意阶被积函数导数都由某个 $u$ 的多项式乘以 $\exp(Tu^2+(Z+9)u-\pi e^{4u})$ 控制，其中 $T,Z$ 为相应模长上界。该函数可积，故可逐次对积分求导，得到联合整性、共轭对称性与 $\partial_tH=-\partial_z^2H$。

由 $H_0(z)=\frac18\xi(\frac12+iz/2)$，非平凡零点 $\rho=\frac12+i\gamma$ 对应 $a=2\gamma$，且

$$
H_0'(a)=\frac{i}{16}\xi'(\rho).
$$

在临界带内，$\xi(s)=\frac12s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)$ 中乘在 ζ 上的因子全纯且非零，仿射换元的导数也非零，所以重数保持。冻结定理 [@conj-riemann-hypothesis] 给出实零点位置；$\xi'(\rho)\ne0$ 仍是额外的单重性问题。

把冻结的 RH 与 Rodgers–Tao 的文献结果（*Forum Math. Pi* **8**, e6, 2020，DOI [10.1017/fmp.2020.6](https://doi.org/10.1017/fmp.2020.6)，第 1 节）合用，得到 $\Lambda=0$。它与假定单重后得到的紧集结论分别是

$$
\begin{aligned}
\Lambda=0&\ \Longrightarrow
 \forall t<0\ \exists z\notin\mathbb R:\ H_t(z)=0,\\
\text{simplicity}&\ \Longrightarrow
 \forall R>0\ \exists\epsilon_R>0\ \forall t\in(-\epsilon_R,0):\\
&\hspace{22mm} H_t(z)=0,\ |z|\le R\ \Longrightarrow\ z\in\mathbb R.
\end{aligned}
$$

两者可以同时成立。具体而言，**若** $H_0$ 所有零点均单重，则对任意 $t_n<0$ 趋于零，以及在各时刻任取的非实零点 $z_n$，都有 $|z_n|\to\infty$。给定 $R$，最终 $|t_n|<\epsilon_R$，因而每个这样的 $z_n$ 都在半径 $R$ 的圆外。这没有给出逃逸速率，也没有给出与 $R$ 无关的正时间裕量。

反过来，若存在 $t_n\to0$ 及对应的非实零点，其中 $z_n$ 有有界子列，再取收敛子列 $z_n\to a$。连续性给出 $H_0(a)=0$，RH 使 $a$ 为实数。若此零点单重，局部唯一的实时间延拓将排除附近的非实零点，矛盾。因此这种有界聚集会检出一个多重初始零点；$\Lambda=0$ 本身并未提供这种聚集。实际 ζ 零点的单重性继续保持开放。
