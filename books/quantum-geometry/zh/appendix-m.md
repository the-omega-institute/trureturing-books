# 附录 M 算术窗口、Möbius 截断与零点谱扰动技术证明 {#sec-appendix-m}

在[第三十一章 31.1 节](ch34-s28-riemann-path-integral-and-prime-arcs.md)中，我们沿着“不可约素数圆弧路径积分（[§31.1.1](ch34-s28-s01-euler-paths.md)）$\to$ 临界线半密度平方律（[§31.1.2](ch34-s28-s02-half-density.md)）$\to$ 算术 `1—3—3—1` 概念塔与韦伊显式对偶（[§31.1.3](ch34-s28-s03-explicit-duality.md)）”展开了黎曼 $\zeta$ 函数的几何解剖，随即交棒[§31.2](ch34-s29-arithmetic-pivots-and-resonant-tunneling.md)的算术枢轴重整与[§31.3](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md)的埃尔米特—比勒径向单调锁。围绕韦伊显式对偶展开的深层解析数论微调——涵盖幂次采样与辅助素数窗口、Möbius 截断及其 Fourier 恢复、加权近碰撞方差界与各类频谱扰动分析、Mangoldt 临界差额与特征窗口，以及晚期窗口簇值与谱误差——体量庞大且高度专门化，故整块归入本附录以便主线阅读一气呵成。

有限逼近误差还给出另一种窗口：它限制假想零点可以出现的矩形区域。[§31.3 的环带证书](ch34-s31-arc-calculus-riemann-and-hermite-biehler.md#rem-ch34-nyman-beurling-remainder)在 Cayley 圆盘中最直观。这里先把一个试探函数的积分变成有限有理证书，再将误差门槛换回零点的实部与高度，分清矩形内的端点与开边界上的极限。[M.5.1 的二维多边形构造](appendix-m-nyman-planar-certificates.md)进一步保留共享锚误差的方向，用实际留数的四种方向计算最坏逆能量。

**从临界线估计到 Nyman 范数。** 自然伸缩逼近的目标是让有限合成在正半轴 $L^2(dx)$ 中收敛。设 $f$ 是该空间中的复函数，且 $\int_0^\infty |f(x)|x^{-1/2}\,dx<\infty$。记 $\mathcal M f(s)=\int_0^\infty x^{s-1}f(x)\,dx$。[临界线 Mellin–Plancherel 恒等式](lean:D5/S3/Weil/Analytic/NymanMellinL2.mellin_critical_norm_sq)给出

$$
\|f\|_2^2=\int_{\mathbb R}|\mathcal M f(1/2-2\pi i\xi)|^2\,d\xi
=\frac{1}{2\pi}\int_{\mathbb R}|\mathcal M f(1/2+it)|^2\,dt.
$$

换元 $x=e^u$ 后，$e^{u/2}f(e^u)$ 在对数坐标中保留原来的 $L^2$ 范数。加权绝对收敛使该半密度也属于 $L^1(du)$，因此可用普通 Fourier 积分表示临界线读数。这让频率积分中的误差界可以直接用于半轴误差。

令 $s_\pm=1/2\pm\epsilon+it$。[统一 ζ 反射估计](lean:D5/S3/Weil/Analytic/NymanZetaReflectionBound.zeta_reflection_norm_le)给出一个 $K>0$，使得对所有 $t\in\mathbb R$ 和 $0\le\epsilon\le1/4$ 都有 $|\zeta(s_-)|\le K(1+|t|)^\epsilon|\zeta(s_+)|$。完备 ζ 函数的反射关系把这一步归结为 Gamma 因子的比值。乘积形式在共同零点处也成立，在 $\zeta(s_+)\ne0$ 时可以除以右侧的 ζ 模值。

**固定阻尼的截断速率。** 取 $\rho_a(x)=\{1/(ax)\}$、$\chi=\mathbf1_{(0,1]}$，并沿用 $f_{2\epsilon,N}=\sum_{a\le N}\mu(a)a^{-2\epsilon}\rho_a$。记去掉截断的逐点级数为 $f_{2\epsilon}$。对每个 $x>0$，当 $a>1/x$ 时有 $\rho_a(x)=1/(ax)$，故该级数绝对收敛。以下推导使用临界线定理 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis)。

固定 $0<\epsilon\le1/4$。对任意固定 $\eta>0$，Báez–Duarte 引理 2.1 中的 Balazard–Saias 估计取 $\alpha=1/2$、$\delta=\epsilon$，给出

$$
\sum_{a\le N}\mu(a)a^{-s_+}-\frac{1}{\zeta(s_+)}
=O_{\epsilon,\eta}\bigl(N^{-\epsilon/3}(1+|t|)^\eta\bigr).
$$

由原文式 (2.7)，$x^{-\epsilon}f_{2\epsilon,N}$ 的临界线 Mellin 变换为上述有限和乘 $-\zeta(s_-)/s_-$。由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)推出的 Lindelöf 界结合反射界给出$\lvert\zeta(s_-)\rvert\ll_{\epsilon,\eta}(1+|t|)^{\epsilon+\eta}$。又有 $\lvert s_-\rvert^{-1}\ll(1+|t|)^{-1}$，所以变换与其逐点极限之差至多为 $O_{\epsilon,\eta}(N^{-\epsilon/3}(1+|t|)^{-1+\epsilon+2\eta})$。取 $2\eta<1/2-\epsilon$，其平方关于 $t$ 可积，包含 $\epsilon=1/4$。每个加权有限和在零处为 $O(x^{-\epsilon})$，在无穷处为 $O(x^{-1-\epsilon})$，故满足上述 Mellin–Plancherel 恒等式的绝对收敛与平方可积条件。恒等式将变换的 $L^2$ 柯西性传回原空间，逐点极限辨认出 $L^2$ 极限。于是

$$
\|x^{-\epsilon}(f_{2\epsilon,N}-f_{2\epsilon})\|_2
+\|f_{2\epsilon,N}-f_{2\epsilon}\|_2
\ll_\epsilon N^{-\epsilon/3}.
$$

去权时，在 $(0,1]$ 乘 $x^\epsilon$ 只会缩小范数，在 $(1,\infty)$ 则直接用尾和 $x^{-1}\sum_{a>N}a^{-1-2\epsilon}\ll_\epsilon x^{-1}N^{-2\epsilon}$。端点 $\epsilon=1/4$ 得到 $N^{-1/12}$ 的范数误差。这里的常数允许依赖固定的阻尼参数。 [Báez–Duarte，§2，引理 2.1 与式 (2.7)](https://arxiv.org/abs/math/0202141v2)

**一阶 Riesz 加权截断。** 在同一有限伸缩空间中，可给第 $a$ 项乘上权重 $1-a/X$。令 $S_X(t)=\sum_{1\le a\le\lfloor X\rfloor}\mu(a)a^{-s_+}(1-a/X)$。移线估计给出：固定 $0<\epsilon<1/2$、$0<b<\epsilon$ 和 $\delta>0$，存在单个 $C>0$，对所有实数 $X\ge1$ 与 $t$ 都有

$$
|S_X(t)-1/\zeta(s_+)|\le C X^{-b}(1+|t|)^\delta.
$$

移线停在实部 $-b$，所以倒数 ζ 所取的实部至少为 $1/2+\epsilon-b$。由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，该半平面内 ζ 的非极点都不为零。倒数在 ζ 的极点处解析延拓，因此移线只跨越 Perron 核在移线变量 $z=0$ 的极点。[主仓形式化](https://github.com/the-omega-institute/trureturing/issues/36666)

对固定 $0<\epsilon\le1/4$，取 $\delta=1/16$。右侧 ζ 增长界在大高度给出指数 $1/16$ 的控制，低高度由连续性覆盖。再用反射界，可将乘以 $\zeta(s_-)/s_-$ 后的平方误差控制在 $O_{\epsilon,b}(X^{-2b}(1+|t|)^{-7/4+2\epsilon})$。此处用了 $|s_-|\ge(1+|t|)/5$。积分得 $O_{\epsilon,b}(X^{-2b})$。常数可以依赖 $\epsilon$ 和 $b$。[右侧 ζ 增长界](https://github.com/the-omega-institute/trureturing/blob/36e92a1039e6eb40dbe924fd04397a7fc0b97ba7/D5/S3/Weil/ZetaPntBounds/MobiusBoundaryClusterExclusion.lean#L474)

**正半轴上的截断速率（书面推导）。** 固定 $0<b<\epsilon\le1/4$，令 $G_X(x)=x^{-\epsilon}\sum_{a\le\lfloor X\rfloor}\mu(a)a^{-2\epsilon}(1-a/X)\rho_a(x)$，并令 $G(x)=x^{-\epsilon}f_{2\epsilon}(x)$。当 $0<\Re s<1$ 时，全正半轴恒等式为 $\int_0^\infty x^{s-1}\rho_1(x)\,dx=-\zeta(s)/s$。换元 $u=ax$，在角频率约定 $\mathcal M g(t)=\int_0^\infty x^{-1/2+it}g(x)\,dx$ 下得到 $\mathcal M G_X(t)=-(\zeta(s_-)/s_-)S_X(t)$。每个有限和在零附近为 $O(x^{-\epsilon})$，在无穷远为 $O(x^{-1-\epsilon})$，所以有限和及其差都满足 Mellin–Plancherel 所需的平方可积与绝对收敛条件。[Báez–Duarte，第 2.2 节，式 (2.6)–(2.7)](https://arxiv.org/pdf/math/0202141v2#page=4)

作有限差时，倒数 ζ 项抵消。由上面的估计、$|u-v|^2\le2(|u|^2+|v|^2)$ 及使用测度 $dt/(2\pi)$ 的 Mellin–Plancherel 恒等式，得到 $\|G_Y-G_X\|_2^2\ll_{\epsilon,b}Y^{-2b}+X^{-2b}$。对每个 $x>0$，$\rho_a(x)\le1/(ax)$ 给出与截断无关的可和上界 $x^{-1-\epsilon}a^{-1-2\epsilon}$，所以沿整数 $Y\to\infty$ 有 $G_Y(x)\to G(x)$。对有限差的平方应用 Fatou 引理，得到
$$
\|G-G_X\|_{L^2(0,\infty)}\ll_{\epsilon,b} X^{-b}\qquad (X\ge1).
$$
对于 $0<X<1$，截断为空和。$X=1$ 的唯一权重为零，而 $X^{-2b}\ge1$，故同一个常数覆盖所有 $X>0$。因此上述分数部分级数就是 $L^2$ 极限。这里固定阻尼，令 $\epsilon$ 趋零需要另行控制下文的 ζ 比值。[固定阻尼下的正半轴 Riesz 收敛率](lean:D5/S3/Weil/Analytic/NymanRieszHalflineRate.halfline_rate_fixed_damping)

**阻尼趋零时的 Poisson 能量。** 令 $s_0=1/2+it$，$\xi(s)=A(s)\zeta(s)$，其中 $A(s)=\tfrac12s(s-1)\pi^{-s/2}\Gamma(s/2)$。置 $\Xi(z)=\xi(1/2+iz)$。由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)，$\Xi$ 的零点均为实数。将相反的零点配对，Hadamard 乘积写为 $\Xi(0)\prod_{\gamma>0}(1-z^2/\gamma^2)^{m_\gamma}$，其中 $\gamma$ 遍历不同的正零点纵坐标，$m_\gamma$ 为解析重数。由 $\sum_{\gamma>0}m_\gamma/\gamma^2<\infty$，乘积在紧集上一致收敛。商

$$
B_\epsilon(z)=\frac{\Xi(z-i\epsilon)}{\Xi(z+i\epsilon)}
$$

在上半平面解析，并连续延至实边界，因为分母在闭上半平面无零点。每个实零点到 $z+i\epsilon$ 的距离至少等于它到 $z-i\epsilon$ 的距离，比较各配对因子可得 $|B_\epsilon(z)|<1$（$\Im z>0$）。实边界上，共轭对称给出 $|B_\epsilon(t)|=1$。[上半平面的严格模长界](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualShiftedXiEnergy.shifted_xi_scattering_norm_lt_one)

对 $a>0$ 记 $P_a(t)=a/[\pi(t^2+a^2)]$，这是中心为零、尺度为 $a$ 的柯西概率密度。[上半平面 Poisson 能量恒等式](lean:D5/S3/Analytic/ShiftedXiPoisson/HalfPlanePoissonEnergy.cauchy_poisson_energy)适用于上半平面内解析、在闭上半平面连续且模不超过一的 $F$，给出

$$
\int_{\mathbb R}|1-F(t)|^2P_a(t)\,dt
=2(1-\Re F(ia))-\int_{\mathbb R}(1-|F(t)|^2)P_a(t)\,dt .
$$

取 $F=B_\epsilon$，单位模边界使末项为零，得到下式。[实轴上的移位商能量](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualShiftedXiEnergy.shifted_xi_boundary_energy)

$$
\int_{\mathbb R}|1-B_\epsilon(t)|^2P_a(t)\,dt
=2(1-\Re B_\epsilon(ia)).
$$

取 $a=1/2$。由 $\xi(s)=\xi(1-s)$，右侧为 $2(1-\xi(1-\epsilon)/\xi(1+\epsilon))=4\epsilon\,\xi'(1)/\xi(1)+O(\epsilon^2)$。加权误差的 Mellin 读数是 $\mathcal M\bigl(x^{-\epsilon}f_{2\epsilon}+\chi\bigr)(s_0)=(1-\overline{B_\epsilon(t)}Q_\epsilon(t))/s_0$，其中 $Q_\epsilon(t)=A(s_+)s_0/(A(s_-)s_-)$。对 $0\le\epsilon\le1/8$，[完备化因子的统一误差界](lean:D5/S3/Weil/Analytic/NymanCompletionFactorError.uniform_completion_factor_mellin_error) 在 $s_-=s_0-\epsilon$、$s_+=s_0+\epsilon$ 时给出 $\|(Q_\epsilon-1)/s_0\|_{L^2(dt/(2\pi))}\le K\epsilon$。证明用 Gamma 对数导数与 Grönwall 不等式控制横向线段上的复数商。由于 $dt/(2\pi|s_0|^2)=P_{1/2}(t)\,dt$，去掉 $Q_\epsilon$ 后的平方范数等于上述 Poisson 能量。交叉项为 $O(\epsilon^{3/2})$，于是

$$
\|x^{-\epsilon}f_{2\epsilon}+\chi\|_2^2
=4\frac{\xi'(1)}{\xi(1)}\epsilon+O(\epsilon^{3/2})
=2(2+\gamma_{\mathrm E}-\log(4\pi))\epsilon+O(\epsilon^{3/2}).
$$

最后一步在 $s=1$ 展开 $\zeta(s)$ 与 $A(s)$，使用 $\Gamma'(1/2)/\Gamma(1/2)=-\gamma_{\mathrm E}-2\log2$。这里 $\gamma_{\mathrm E}$ 为欧拉常数。

**去权后读出重数。** 有限去权逼近的 Mellin 变换使用 $\sum_{a\le N}\mu(a)a^{-s_0-2\epsilon}$。由[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)及莫比乌斯狄利克雷级数在 $\Re s>1/2$ 的收敛判据，此级数逐点趋于 $1/\zeta(s_0+2\epsilon)$，固定阻尼的 $L^2$ 收敛给出去权误差的变换 $(1-\zeta(s_0)/\zeta(s_0+2\epsilon))/s_0$。完备化将该 ζ 比值写为 $\overline{B_\epsilon(t+i\epsilon)}A(s_0+2\epsilon)/A(s_0)$。对充分小的 $\epsilon$，同一对数导数估计将移除 $A$ 比值的范数误差控制为 $O(\epsilon)$。

令 $\mathcal Z$ 为不同的带符号零点纵坐标集合，$c_m=\binom{2m}{m}/4^m$。对 $\epsilon>0$，把同一能量恒等式用于 $F=B_\epsilon(\,\cdot+i\epsilon)$，再用配对乘积写出模平方，得到下式。各带符号纵坐标按解析重数计入乘积，公式涵盖分子为零的点。[高度 $\epsilon$ 的移位商能量](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualShiftedXiEnergy.shifted_xi_interior_energy)

$$
\begin{aligned}
\int_{\mathbb R}|1-B_\epsilon(t+i\epsilon)|^2P_a(t)\,dt
&=2\left(1-\frac{\Xi(ia)}{\Xi(i(a+2\epsilon))}\right)\\
&\quad-\int_{\mathbb R}\left[1-\prod_{\gamma\in\mathcal Z}
\left(\frac{(t-\gamma)^2}{(t-\gamma)^2+4\epsilon^2}\right)^{m_\gamma}\right]P_a(t)\,dt.
\end{aligned}
$$

第一项的 $\epsilon$ 系数为 $4\partial_a\log\Xi(ia)=4\pi\sum_{\gamma\in\mathcal Z}m_\gamma P_a(\gamma)$，可在乘积中逐项求导。第二项中，取尺度 $2\epsilon$ 和深度 $1$。[单零点亏损的一致局部化](lean:D5/S3/Analytic/ShiftedXiPoisson/SingleZeroDeficit.poisson_deficit_localization)给出重数为 $m$ 的零点对系数的贡献，[深度为一的亏损积分](lean:D5/S3/Analytic/ShiftedXiPoisson/SingleZeroDeficit.endpoint_deficit_mass)给出它的闭式
$2P_a(\gamma)\int_{\mathbb R}[1-(u^2/(1+u^2))^m]\,du=4\pi m c_m P_a(\gamma)$。
有限多个不同纵坐标的系数相加。对每一对固定的不同纵坐标，取尺度 $2\epsilon$、两项深度均为 $1$，[两零点亏损的重叠界](lean:D5/S3/Analytic/ShiftedXiPoisson/ZeroDeficitOverlap.poisson_deficit_overlap)给出加权重叠积分为 $O(\epsilon^3)$。有限集内可逐对求和。

对无穷尾，[Poisson 亏损的一致截断界](lean:D5/S3/Analytic/ShiftedXiPoisson/ZeroDeficitTail.poisson_deficit_tail)可取尺度 $h=2\epsilon$、深度为 $1$。先用各因子亏损之和及 Poisson 卷积 $P_a*P_h=P_{a+h}$，将全乘积与截断乘积的亏损之差在 $P_a(t)\,dt$ 下的积分除以 $\epsilon$ 后控制在 $2\pi\sum_{\gamma\,\mathrm{在尾部}}m_\gamma P_{a+2\epsilon}(\gamma)$ 以内。由 $P_{a+h}\le(1+h/a)P_a$ 得所引一致界 $2\pi(1+2\epsilon/a)\sum_{\gamma\,\mathrm{在尾部}}m_\gamma P_a(\gamma)$。当 $2\epsilon\le a$ 时，可和尾项一致控制误差，故可先处理有限和，再令纵坐标截断趋于无穷。[无穷亏损乘积的一致首项极限](lean:D5/S3/Analytic/ShiftedXiPoisson/ZeroDeficitFirstOrder.poisson_deficit_first_order)统一给出该步骤，要求不同中心与可和权重 $m_\gamma P_a(\gamma)$，对深度 $r\in[0,1]$ 一致。

[实际移位商的 Poisson 能量首项](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualXiInteriorCoefficient.shifted_xi_interior_energy_first_order)给出每个正 Cauchy 尺度 $a$ 的系数 $4\pi\sum_{\gamma\in\mathcal Z}m_\gamma(1-c_{m_\gamma})P_a(\gamma)$。锚点导数贡献 $4\pi\sum_\gamma m_\gamma P_a(\gamma)$，从中扣除深度为一的乘积亏损系数 $4\pi\sum_\gamma m_\gamma c_{m_\gamma}P_a(\gamma)$。尺度为零时，Cauchy 测度是在零处的 Dirac 测度，当 $\epsilon$ 从正值趋于零时，首项系数为零。[零尺度能量的四阶系数](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualXiInteriorCoefficient.shifted_xi_interior_energy_dirac_fourth_order)在 $\epsilon\to0$ 的双侧极限中为 $16(\sum_{\gamma>0}m_\gamma/\gamma^2)^2$，每对互为反射的纵坐标只取正项。取正尺度 $a=1/2$，再用书面的 Mellin–Plancherel 比较将一阶 Poisson 系数传回算术误差，得到

$$
\|f_{2\epsilon}+\chi\|_2^2
=2\epsilon\sum_{\gamma\in\mathcal Z}
\frac{m_\gamma(1-c_{m_\gamma})}{\gamma^2+1/4}+o(\epsilon).
$$

去权与加权首项系数之比，是按 $m_\gamma/(\gamma^2+1/4)$ 加权的 $1-c_{m_\gamma}$ 平均值。由 $c_1=1/2$ 且 $c_m$ 严格递减，该比值至少为 $1/2$，等号当且仅当所有非平凡零点均为单零点。固定阻尼的截断率、加权小阻尼首项和去权误差的算术 Mellin 范数比较均为书面推导。 [推导与复核登记](https://github.com/the-omega-institute/trureturing-books/issues/4665)

**连续权重与重数反演。** 在两个端点之间连续改变权重。对 $k\in[0,1]$ 记 $\beta=1-k$，考察 $x^{-\beta\epsilon}f_{2\epsilon}+\chi$ 的平方误差。有限合成的临界线 Mellin 变换使用 $s_0-\beta\epsilon$，在 $(1+k)\epsilon<1/2$ 时，其中的 Möbius 和趋于 $1/\zeta(s_0+(2-\beta)\epsilon)$。[连续权重下的 Riesz 截断速率](lean:D5/S3/Weil/Analytic/NymanContinuousRieszRate.halfline_rate_continuous_weight)对每个固定 $0<b<\epsilon\le1/4$ 给出同一个常数 $K_{\epsilon,b}$。将有限 Riesz 合成与无穷合成同乘 $x^{k\epsilon}$ 后，二者都在正半轴的 $L^2(dx)$ 中，且平方距离至多为 $K_{\epsilon,b}X^{-2b}$，适用于所有 $k\in[0,1]$ 与 $X>0$。在 $0<x\le1$，乘子至多为一。在 $x>1$，第 $n$ 项的 Riesz 亏损为 $\min(1,n/X)$，包括截断留下的权重偏差和截去的尾项，两部分由 $(n/X)^b$ 一并控制。[Mellin 极限定理](lean:D5/S3/Weil/Analytic/NymanMellinArithmetic.actual_mellin_limit)适用于 $0<\epsilon\le1/4$ 的全部 $k\in[0,1]$。同一列 Riesz 截断在半轴上强收敛，并在 $(1+k)\epsilon<1/2$ 时给出频域的逐点极限。借助几乎处处收敛的子列，可将该逐点极限与对数半密度变换后的 Fourier 值识别，频率取 $-t/(2\pi)$。在 $(\epsilon,k)=(1/4,1)$ 处，权重趋于一时的强极限给出除极点频率 $t=0$ 外的商。该频率的测度为零。加上 $\chi$ 后的符号为

$$
\frac1{s_0}-\frac{\zeta(s_0-\beta\epsilon)}
{(s_0-\beta\epsilon)\zeta(s_0+(2-\beta)\epsilon)}.
$$

完备化以后，ζ 比值中的完备函数之商为 $\overline{B_\epsilon(t+ik\epsilon)}$。将上面的完备化因子误差界应用于 $s_-=s_0-(1-k)\epsilon$、$s_+=s_0+(1+k)\epsilon$，在 $0\le\epsilon\le1/8$ 时，同一个 $K$ 对全部 $k\in[0,1]$ 给出 $K\epsilon$ 的范数修正。[平方范数恒等式](lean:D5/S3/Weil/Analytic/NymanMellinArithmetic.arithmetic_residual_norm_sq)把该符号的模平方按 $dt/(2\pi)$ 积分。与完备化商比较时，因子 $|s_0|^{-2}$ 将该测度转换为尺度 $a=1/2$ 的柯西密度。对每个固定 $a>0$，记 $S_1=\sum_\gamma m_\gamma P_a(\gamma)$。Poisson 恒等式的第一项是 $2(1-\Re B_\epsilon(i(a+k\epsilon)))=4\pi S_1\epsilon+O(\epsilon^2)$，其中余项对 $k$ 一致。

模平方亏损中，第 $\gamma$ 个因子为
$\bigl[1-4k\epsilon^2/((t-\gamma)^2+(1+k)^2\epsilon^2)\bigr]^{m_\gamma}$。
令 $t=\gamma+(1+k)\epsilon u$，并置

$$
r=\frac{4k}{(1+k)^2},\qquad
F(y)=\sum_\gamma P_a(\gamma)[1-(1-y)^{m_\gamma}],\qquad
G(r)=\int_{\mathbb R} F\!\left(\frac{r}{1+u^2}\right)du.
$$

[一般高度的 Poisson 能量恒等式](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualXiHeightEnergy.shifted_xi_height_energy)适用于非负位移和高度 $\epsilon,y$，要求 $h=y+\epsilon>0$ 和固定非负 Cauchy 尺度 $a$。位移商的模平方乘积在每个带符号纵坐标 $\gamma$ 处取因子 $((t-\gamma)^2+(y-\epsilon)^2)/((t-\gamma)^2+h^2)$，指数为解析重数。在这里取 $y=k\epsilon$、$h=(1+k)\epsilon$，再令 $\lambda=y/h=k/(1+k)$，给出深度 $4\lambda(1-\lambda)=4k/(1+k)^2$。

[实际移位商能量的一致首项](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualXiHeightEnergy.shifted_xi_height_energy_first_order)给出实际移位商的 Poisson 能量 $E_a(h,\lambda)/h$ 在 $h\to0^+$ 时对 $\lambda\in[0,1]$ 的一致极限。对每个固定 $a>0$，极限为 $4\pi(1-\lambda)S_1-G(4\lambda(1-\lambda))$。当 $a=0$ 时，测度是在零处的 Dirac 测度，一致极限为零。由于 $h/\epsilon=1+k$ 介于一与二之间，改用 $\epsilon$ 归一化后仍对 $k\in[0,1]$ 一致。取 $a=1/2$，[半轴能量首项定理](lean:D5/S3/Weil/Analytic/NymanHalflinePoissonTransfer.weighted_nyman_halfline_first_order) 将该极限传递到实际的算术残差。[能量差估计](lean:D5/S3/Weil/Analytic/NymanHalflinePoissonTransfer.halfline_poisson_gap_uniform_little_o) 给出半轴平方范数与移位 $\xi$ 能量之差对全部 $k$ 一致为 $o(\epsilon^{3/2})$。比较使用 $0<\epsilon\le1/8$ 和尺度 $a=1/2$ 的中心柯西测度。除去零点纵坐标后，完备化残差除以 $\sqrt\epsilon$ 逐点趋零。它的 $L^2$ 范数一致有界，归一化的完备化修正有固定的 $L^2$ 控制函数，二者共同控制交叉项。以下的 $S_1$ 与 $G$ 均取这一尺度

$$
\|x^{-(1-k)\epsilon}f_{2\epsilon}+\chi\|_2^2
=\epsilon C(k)+o(\epsilon),\qquad
C(k)=4\pi S_1-(1+k)G\!\left(\frac{4k}{(1+k)^2}\right).
$$

$C(0)$ 给出 $S_1$，而 $k\mapsto r$ 是 $[0,1]$ 上的严格递增双射，故整条曲线给出 $G$。在积分的半轴上换元 $y=r/(1+u^2)$，得到 Abel 积分

$$
\frac{G(r)}r=\int_0^r \frac{F(y)y^{-3/2}}{\sqrt{r-y}}\,dy,\qquad
\int_0^z\frac{G(r)}{r\sqrt{z-r}}\,dr
=\pi\int_0^z F(y)y^{-3/2}\,dy .
$$

第一个恒等式适用于 $0<r\leq1$。第二个取 $0<z\leq1$，记 $W_m=\sum_{\gamma:m_\gamma=m}P_a(\gamma)$。这些权重非负，且一阶矩 $\sum_{m\ge1}mW_m=S_1$ 有限。由 $0\le F(y)\le S_1y$，加权输入由 $S_1y^{-1/2}$ 控制。交换两层积分后，中间积分为 $\mathrm B(1/2,1/2)=\pi$。[重数剖面的 Abel 合成](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityAbelComposition.profile_integral_abel_composition) 微分恢复 $0<z<1$ 的 $F(z)$，连续性给出 $F(1)$。对 $0<q<1$，生成级数为 $F(1)-F(1-q)=\sum_{m\ge1}W_mq^m$。比较两组权重时，消去已知相等的低阶项，除以余下的最低次幂，再让 $q\to0^+$，便得到该项权重。一阶矩有限保证除法后的高阶余项趋于零。由此，两组非负且一阶矩有限的权重若在整个 $k\in[0,1]$ 上给出相同的 $C(k)$，则各重数组的权重相等。对于任一固定的正 Poisson 尺度 $a$，此结论确定相应的 $W_m$。[整条曲线确定重数权重](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityInversion.weights_eq_of_coefficient_eq)

**已知重数上界时的精确取样。** 给定 $M\ge1$，设实权重只支撑在 $1,\ldots,M$。此时 $F(y)=\sum_{j=1}^M f_jy^j$，且 $f_1=S_1$。把每一项代入实轴上的积分，得到多项式 $G(r)/r=\sum_{j=1}^M f_j I_j r^{j-1}$，其中 $I_j=\int_{\mathbb R}(1+u^2)^{-j}\,du>0$。其常数项是 $\pi S_1$，由 $C(0)$ 确定。再任取 $(0,1]$ 内 $M-1$ 个不同的 $k$，读数便给出其余 $M-1$ 个互异深度处的值。插值确定全部 $f_j$，而 $F(1)-F(1-q)$ 的正次幂系数就是原权重。$M=1$ 时零端点一个读数已足够。[带零端点的取样唯一性](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredMultiplicitySamples.anchored_samples_identify)

对任意固定的少于 $M$ 个取样点，读数关于权重的线性映射有非零核向量。它的正部和负部是两组不同的非负权重，且所有读数相同，下界允许总质量变化。[取样不足时的碰撞](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredMultiplicitySamples.fewer_samples_collision) 此处使用精确读数，有噪声时的误差取决于取样位置。

**反演的误差放大。** 把同一读数用于非负重数权重。对整数 $n\ge2$ 取 $\lambda=2/n$，两组均在 $m=1$ 放置公共质量 $1-\lambda$。将余量 $\lambda$ 放在 $m=1+J$，其中 $J$ 是参数 $(n,1/2)$ 的二项随机变量。第一组以 $J$ 为奇数作条件，第二组以 $J$ 为偶数作条件。二项式恒等式给出两条件下 $\mathbb E J=n/2$，所以两组总质量均为一，一阶矩均为二。奇偶部分彼此不相交，一阶矩加权距离为 $2+4/n$。令 $z=1-y$，两生成函数的差由 $z(1-z)^n$ 给出，于是 $F^{(1)}(y)-F^{(2)}(y)=\lambda\,2^{1-n}(1-y)y^n$。

写 $I_n=\int_{\mathbb R}(1+u^2)^{-n}\,du$。把 $y=r/(1+u^2)$ 代入，$G$ 差等于 $\lambda\,2^{1-n}r^n(I_n-rI_{n+1})$。Beta 积分给出 $I_{n+1}/I_n=1-1/(2n)$。若 $\Delta_n(k)=|C^{(1)}(k)-C^{(2)}(k)|$，去权端点的差精确为

$$
\Delta_n(1)=\frac{8}{n}\,2^{-n}\mathrm B(3/2,n-1/2)
\sim4\sqrt\pi\,2^{-n}n^{-5/2}.
$$

令 $x=n(1-r)$。用 $1+k=2/(1+\sqrt{1-r})$，对 $x\in[0,n]$ 有

$$
\frac{\Delta_n(k)}{\Delta_n(1)}
=\frac{(1-x/n)^n[1+(2-1/n)x]}{1+\sqrt{x/n}}
\le (1+2x)e^{-x}\le 2/\sqrt e.
$$

在 $x=1/2$，左边趋近 $2/\sqrt e$。故全曲线的一致差渐近于 $8\sqrt{\pi/e}\,2^{-n}n^{-5/2}$。这两组抽象权重表明，即使总质量和一阶矩已知，一般重数权重的反演在一阶矩加权距离下也缺乏统一连续性。 [书面推导与复核](https://github.com/the-omega-institute/trureturing-books/issues/4677#issuecomment-7292936519)

**可变 Poisson 窗恢复纵标。** 前面的 Mellin 范数固定 $a=1/2$。若能读取不同窗宽的边界系数 $C_a(0)$，则 $C_a(0)/(8a)=T(a^2)$，其中

$$
u_\gamma=\gamma^{-2},\qquad
\nu=\sum_{\gamma>0}m_\gamma u_\gamma\delta_{u_\gamma},
\qquad T(x)=\int\frac{d\nu(u)}{1+xu}.
$$

因正负纵标配对，上式只对正纵标求和。正纵标与零相隔且 $\sum_{\gamma>0}m_\gamma u_\gamma<\infty$，故 $\nu$ 是支撑在 $[0,R]$ 的有限测度，$R=\sup_\gamma u_\gamma$。积分在 $\mathbb C\setminus(-\infty,-1/R]$ 上解析。任意正窗宽开区间的精确读数由恒等定理决定 $T$，再由零处的 Taylor 系数 $(-1)^j\int u^j\,d\nu$ 决定测度。最后一步用多项式在 $[0,R]$ 上逼近连续函数。每个非零原子给出纵标 $u^{-1/2}$ 与重数 $\nu(\{u\})/u$。

有限窗宽也有精确的重合。给定 $d$ 个不同的正有理平方窗宽 $x_i$，取 $d+3$ 个不同的正有理 $u_j$，作有理函数

$$
D(x)=\frac{x\prod_{i=1}^{d}(x-x_i)}{\prod_{j=1}^{d+3}(1+xu_j)}
=\sum_{j=1}^{d+3}\frac{c_j}{1+xu_j}.
$$

在 $-1/u_j$ 处计算部分分式系数，得到非零有理数 $c_j$，按节点顺序交替取号。由 $D(0)=0$ 及 $xD(x)\to0$ 得 $\sum_jc_j=0$ 和 $\sum_jc_j/u_j=0$。将 $|c_j|/u_j$ 同乘一个公分母，可在两种符号组的不同纵标上赋予整数重数。所得两谱的总计数与 $\nu$ 质量相等，全部指定读数均相等。这个节点数是锐的。若两有限谱在 $q$ 个节点有非零差值，通分后由等总计数得分子次数至多 $q-2$，又由等质量和 $d$ 个正窗宽得到 $d+1$ 个不同根，所以 $q\ge d+3$。

**全窗宽读数的稳定性。** 对 $A>0$ 取等距节点 $u_j=A(1+j/n)$。用 $\binom nj$ 作整数重数，按 $j$ 的奇偶分出两谱，再将读数除以共有的正纵标计数 $2^{n-1}$。两谱的归一化 $\nu$ 质量都是 $3A/2$，因支撑互斥，测度差的总变差范数为 $3A$。置 $h=A/n$。由 $1/(1+xu)$ 的 $n$ 阶有限差分恒等式及 $u/(1+xu)=(1-1/(1+xu))/x$，得到

$$
|\Delta T(x)|=\frac{2^{1-n}n!h^n x^{n-1}}{\prod_{j=0}^n(1+xu_j)}
\qquad (x>0).
$$

当 $n\ge2$，$x=0$ 的差为零。令 $t=Ax$、$v=t/n$、$c_j=1+j/n$。从分母提出 $t^{n+1}\prod_j c_j$，余下因子的倒数为 $\prod_j(1+(nv c_j)^{-1})^{-1}$，其在 $v>0$ 的紧集上一致趋于 $e^{-(\log2)/v}$。这里用对数展开和 $n^{-1}\sum_j c_j^{-1}\to\log2$。原式提出的系数为 $2^{1-n}A/\binom{2n}{n}$，还带有 $t^{-2}$。乘 $8\sqrt{x}$ 后得到每个正纵标的 Poisson 能量差。两种极值分别来自 $v^{-p}e^{-(\log2)/v}$，其中 $p=2$ 或 $p=3/2$。大 $v$ 的尾部由 $v^{-p}$ 控制。小 $v$ 处用 $c_j\le2$ 及分母展开的三次项把读数限制在 $O(v^{3-p})$。于是可以在全区间取极限极值，它在 $v=\log2/p$ 达到，给出

$$
\begin{aligned}
\sup_{x\ge0}|\Delta T(x)|
&\sim\frac{8A\sqrt\pi}{e^2(\log2)^2}\,8^{-n}n^{-3/2},\\
\sup_{a>0}|\Delta C_a(0)|
&\sim16\sqrt{\pi A}\left(\frac{3}{2e\log2}\right)^{3/2}8^{-n}n^{-1}.
\end{aligned}
$$

这里的两谱给出边界读数在总变差距离下的反演误差。纵标与重数的恢复和两条渐近式为书面推导。 [推导与复核](https://github.com/the-omega-institute/trureturing-books/issues/4685#issuecomment-7293075249)

**最少有限取样与输运距离。** 已知总计数和倒平方质量，若每谱至多有 $m$ 个不同正纵标，$2m-2$ 个不同的正实尺度已足以识别。每个谱差至多有 $2m$ 个活跃节点，此时非零分子的根数要求至少 $2m+1$ 个节点。对 $m\ge2$，取 $2m-3$ 个不同的正有理平方尺度，交替构造恰好给出两侧各 $m$ 个节点。若 $m=1$，非空谱的唯一 $u$ 直接等于质量除以计数。

对于等距奇偶谱，计数概率在 $u_k,u_{k+1}$ 之间的累计差绝对值为 $2^{1-n}\binom{n-1}{k}$。两边 $\nu$ 各自除以质量 $3A/2$ 后，相应累计差绝对值为 $\tfrac23\,2^{1-n}[\binom{n-1}{k}+\binom{n-2}{k-1}]$，以零补负指标。两式由交替二项和得到，各自关于 $k$ 的和为一。一维 $W_1$ 是累计差绝对值的积分，两种概率谱因此都有 $W_1=A/n$。全窗宽误差按 $8^{-n}$ 乘以 $n$ 的幂衰减，所以在允许谱规模增长的这些归一化谱上，不存在常数与谱规模无关的正指数 Hölder 界。 [取样下界与输运复核](https://github.com/the-omega-institute/trureturing-books/issues/4685#issuecomment-7293207509)

**固定窗宽区间的对数模连续。** 设两归一化谱测度支撑于 $[0,R]$，在一个固定正 $x$ 区间上的 $T$ 读数一致差为 $\delta$。取其中的闭子区间 $x=x_0+ht$，$-1\le t\le1$，缩小 $h$ 使 $r=hR/(1+x_0R)<1/3$。令 $v=hu/(1+x_0u)$，将两测度之差先乘 $(1+x_0u)^{-1}$，再推前到 $[0,r]$，记为 $\eta$。读数差为 $\sum_{j\ge0}(-t)^jm_j$，其中 $m_j=\int v^j\,d\eta$。截到 $M$ 次的几何尾为 $O(r^M)$。在 $[-1,1]$ 上取 Chebyshev 展开，各系数至多为多项式一致范数的两倍。由 Chebyshev 递推，第 $j$ 个基多项式的幂系数绝对和至多 $3^j$，因此

$$
\max_{0\le j\le M}|m_j|\le C3^M(\delta+r^M).
$$

取任意一阶 Lipschitz 测试函数 $f$，由等质量可设 $f(0)=0$。变换后的 $g(v)=(1+x_0u(v))f(u(v))$ 有一致的幅度和 Lipschitz 界，因为 $u(v)=v/(h-x_0v)$ 在 $[0,r]$ 上的分母有正下界。[Jackson 逼近](https://doi.org/10.1090/S0002-9947-1912-1500930-2)给出次数至多 $N$、误差 $O(1/N)$ 的多项式。它可由 $g(r(1+\cos\theta)/2)$ 与归一化的 $\bigl(\sin(m\theta/2)/\sin(\theta/2)\bigr)^4$ 卷积得到。核的归一化前质量为 $\Theta(m^3)$，一阶绝对矩为 $O(m^2)$，所得偶三角多项式的次数为 $2m-2$。重标度 $t=2v/r-1$ 后，Chebyshev 估计使该逼近的幂系数绝对和至多为 $CL^N$，其中 $L=3(1+2/r)$。

把多项式对 $\eta$ 的积分用上述矩界控制，再加上逼近误差，得到 $C/N+CL^N3^M(\delta+r^M)$。取 $M=kN$ 且 $L(3r)^k<1$，再取 $N=\lfloor\log(1/\delta)/(2\log(L3^k))\rfloor$。两项附加误差分别被 $\sqrt\delta$ 和一个关于 $N$ 的指数衰减量控制。[Kantorovich–Rubinstein 对偶](https://doi.org/10.1090/gsm/058)给出 $W_1\le C/\log(1/\delta)$。当 $\delta=0$，由解析唯一性两谱相等。奇偶整数谱在全部窗宽上已实现指数小的读数差，因而同样给出任意固定正窗口上的对数阶下界。上下界适用于归一化后、规模可增长的谱类。 [对数模连续的推导与复核](https://github.com/the-omega-institute/trureturing-books/issues/4685#issuecomment-7293339333)

**有限窗宽样本。** 在同一子区间取 $d$ 个 Chebyshev–Gauss 节点 $t_i=\cos((2i+1)\pi/(2d))$，$0\le i<d$。若 $M<d$，截断多项式与任一 Chebyshev 基函数的乘积次数至多 $2d-2$，故在节点上用离散正交即可求出系数。每个系数至多是节点最大模值的两倍，原矩界仍成立。令 $N$ 还满足 $kN<d$，得到

$$
W_1\le C\left(\frac1d+\frac1{1+\log_+(1/\delta)}\right).
$$

当 $\delta=0$，第二项取零。当次数不足时直接用 $W_1\le R$。将平方窗宽替换为误差至多 $e^{-cd}$ 的互异正有理数。每个归一化转移在正轴上是 $R$-Lipschitz 的，所以新旧样本差只引入 $2Re^{-cd}$，上界仍为同阶。

对任意预先固定的 $d$ 个不同正有理平方窗宽，在 $[A,2A]\subset[0,R]$ 等距选取 $d+3$ 个 $u_j$。部分分式构造的两组整数谱在全部样本上读数相等。把两谱除以共同的倒平方质量后，任何输运至少跨一个网格距 $A/(d+2)$。再结合全窗宽的对数噪声下界，上式量级对固定设计是锐的。 [有限采样推导与复核](https://github.com/the-omega-institute/trureturing-books/issues/4685#issuecomment-7293443137)

**固定节点上限时的锐指数。** 设两个归一化谱均支撑于固定区间 $[A,R]\subset(0,\infty)$，各至多有 $m\ge2$ 个正纵标，并有相同的计数不变量 $\int u^{-1}\,d\nu$。在 $d=2m-2$ 个不同正平方尺度上记读数最大差为 $\delta$。对足够小的读数差和谱内分离度 $\sigma$，允许的最坏 $W_1$ 误差量级为

$$
\min\{\delta^{1/(2m-1)},\,\delta\sigma^{-(2m-2)}\}.
$$

通分后，$q\le2m$ 个活跃节点给出分母 $Q(x)=\prod_j(1+xu_j)$。等计数使分子次数至多 $q-2$，等质量给出零处的分子值。用这些已知值和 $d$ 个固定样本做多项式插值，分子的各系数皆为 $O(\delta)$。由 $Q(0)=1$ 且所有 $u_j\le R$，读数差在零处的前 $2m$ 个 Taylor 系数也为 $O(\delta)$，包括次数 $0$ 至 $2m-1$ 的幂矩差。

以尺度 $\eta$ 卷积平滑 1-Lipschitz 测试函数，误差为 $O(\eta)$，第 $j$ 阶导数为 $O_j(\eta^{1-j})$。在活跃节点对平滑后的函数作 Newton 插值。除差中值定理给出插值多项式的幂系数绝对和 $O(\eta^{-(q-2)})$。因此 $W_1\le C[\eta+\delta\eta^{-(2m-2)}]$，取 $\eta=\delta^{1/(2m-1)}$。有谱内分离时，任意三个活跃节点至少有两个差值同号，故其跨度至少为 $\sigma$。一阶除差至多为一。递推时每升一阶至多乘 $2/\sigma$，故可对原测试函数插值，得 $W_1\le C\delta\sigma^{-(2m-2)}$。这里允许任意小的正权重。

令 $n=2m-1$，将二项奇偶整数谱放在 $u_j=U+(j-n/2)h$ 上。两谱原始计数都为 $2^{n-1}$，倒平方质量都为 $2^{n-1}U$。在固定正尺度上，读数差由有限差分式给出 $\Theta(h^n)$。累计质量差求和给出 $W_1=h$。该族达到碰撞指数。

为同时控制两个参数，在 $[A,R]$ 内放置交错的成对节点 $U+jS$、$U+jS+\tau$，$0\le j<m$，其中 $S$ 取与 $\max(\sigma,\delta^{1/n})$ 同阶且 $S\ge\sigma$，$\tau$ 取足够小的常数倍 $\delta S^{-(n-1)}$。使用分子 $x\prod_{i=1}^{d-1}(x-x_i)$ 的部分分式。每个留数分母含一个量级为 $\tau$ 的节点差，其余差量级为 $S$。归一化后末样本的差为 $O(\tau S^{n-1})$，前 $d-1$ 个样本相等。任意跨支撑输运至少走 $\tau$，得到匹配下界。选有理节点和有理平方窗宽可清分母得到整数重数，计数与质量在每对谱内相同。两种误差界均为书面推导。 [有限谱稳定性推导与复核](https://github.com/the-omega-institute/trureturing-books/issues/4698#issuecomment-7293706305)

::: {.remark #rem-appm-nyman-zero-tail-rate title="零尾部配平与首个 Li 速率的保留（手工推导）"}
上尾部可以精确消去，但须分别核对趋零与尖锐速率。沿用 [@prop-ch34-nyman-beurling-frozen-facts] 的记号，对 $N\ge1$ 与实系数 $c=(c_1,\ldots,c_N)$，令

$$
\begin{aligned}
v_c&=\sum_{k=1}^Nc_k\rho_k,& R(c)&=\|\chi-v_c\|_{L^2(0,\infty)}^2,\\
S(c)&=\sum_{k=1}^N\frac{c_k}{k},&
b_1&=c_1-S(c),\qquad b_k=c_k\quad(2\le k\le N).
\end{aligned}
$$

于是 $\sum_kb_k/k=0$，且 $v_b=v_c-S(c)\rho_1$ 仍在同一个 $V_N$ 中。记 $r_1=\rho_1|_{(0,1)}$、$a=\|r_1\|_2\le1$ 及 $u=(\chi-v_c)|_{(0,1)}$。由于 $x>1$ 上 $v_c(x)=S(c)/x$，有精确分解与配平估计

$$
\begin{aligned}
R(c)&=\|u\|_2^2+|S(c)|^2,\\
R(b)&=\|u+S(c)r_1\|_2^2
\le(1+a^2)R(c)\le2R(c),\\
\left|\sqrt{R(b)}-\sqrt{R(c)}\right|
&\le\sqrt{1+a^2}\,|S(c)|\le\sqrt2\,|S(c)|.
\end{aligned}
$$

第一式来自 $\int_1^\infty x^{-2}dx=1$；第二式先用三角不等式，再对 $(\|u\|_2,|S(c)|)$ 与 $(1,a)$ 用柯西不等式；第三式在全半轴上用反三角不等式与 $\|\rho_1\|_2^2=1+a^2$。这些是**手工推导，未另经 Lean 核验**。同一配平机制在上游 [NymanTailCentering](https://github.com/the-omega-institute/trureturing/blob/01dfcc3a5664a780272215e8d52097c685ecbb0b/D5/S3/Observer/Hilbert/NymanTailCentering.lean) 的 `finite_error_split` 与 `centered_approximation` 中已有实现；这里不以该源码链接代替本书冻结声明。若 $N=0$，两向量均取空和，$S=0$、$R=1$，上述估计仍成立。

因此任意趋零的全空间试探误差都可配平后仍趋零。要保留首个 Li 常数，还可要求同一实系数试探序列满足

$$
N_j\ge2,\qquad N_j\longrightarrow\infty,\qquad
\sqrt{\log N_j}\,|S(c^{(j)})|\longrightarrow0.
$$

乘以上式中的 $\sqrt{\log N_j}$，两个非负缩放误差平方根之差趋零，故其平方的极限下确界也相同（包括 $+\infty$）：

$$
\liminf_j R(b^{(j)})\log N_j
=\liminf_j R(c^{(j)})\log N_j.
$$

这里只要求尾矩条件，不要求整列缩放误差有界。分解本身仅给出 $|S(c)|^2\le R(c)$；即使缩放误差有界，也只能据此得到 $|S(c)|\sqrt{\log N}=O(1)$，不能从这个估计读出所需的趋零。

**精确配平的有理舍入。** 配平后仍可用有理系数逼近，并保持尾矩严格为零。给定任意平衡实向量 $b$ 与正有理精度 $\eta$，取有理数 $B\ge\max\{1,\sqrt{R(b)}\}$，令 $\tau=\min\{1,\eta/[2(2B+1)]\}$。当 $N\ge2$ 时，只舍入自由坐标 $k\ge2$，然后定义

$$
\sum_{k=2}^N|q_k-b_k|\le\frac\tau2,\qquad
q_1=-\sum_{k=2}^N\frac{q_k}{k}.
$$

有理数稠密性保证这样的 $q$ 存在。差向量合成为 $\sum_{k=2}^N(q_k-b_k)(\rho_k-\rho_1/k)$，其上尾部为零；在 $(0,1)$ 上，每个基函数的范数至多 $1$，所以

$$
\|v_q-v_b\|_2\le\frac32\sum_{k=2}^N|q_k-b_k|\le\tau,
\qquad |R(q)-R(b)|\le2B\tau+\tau^2\le\frac\eta2.
$$

当 $N=1$ 时，平衡强制 $b_1=0$，直接取 $q_1=0$；$N=0$ 时取空向量。再按 [@rem-appm-nyman-breakpoint-certificate] 的定义计算这个 $q$ 的 $C,A_j$，选整数 $M\ge\max\{1,2C^2/\eta\}$。因为 $S(q)=0$，该断点证书恰化为

$$
\begin{aligned}
U_M^{\mathrm{bal}}(q)&=\frac{C^2}{M}
 +\sum_{j=1}^{M-1}\frac{A_j^2}{j(j+1)},\\
d_N^2&\le R(q)\le U_M^{\mathrm{bal}}(q),\\
0&\le U_M^{\mathrm{bal}}(q)-R(q)\le\frac{C^2}{M},\qquad
|U_M^{\mathrm{bal}}(q)-R(b)|\le\eta.
\end{aligned}
$$

有限证书只含有理数，不再需要任何对数区间。对满足上述尾矩条件的序列，取 $\eta_j=1/N_j$，便得到同维数的平衡有理证书 $U_j=U_{M_j}^{\mathrm{bal}}(q^{(j)})$，其 $\liminf_jU_j\log N_j$ 等于原试探序列的缩放误差极限下确界。上述额外尾矩条件针对沿 $\rho_1$ 的配平；[@rem-appm-nyman-balanced-rank-one] 将用投影尾方向消除此条件。[@prob-appm-nyman-first-li-subsequence-rate] 所需的原始尖锐试探序列仍未构造，单零点问题仍开放。
:::

::: {.remark #rem-appm-nyman-breakpoint-certificate title="倒数断点上的 Nyman 试探误差证书（手工推导）"}
沿用 [@prop-ch34-nyman-beurling-frozen-facts] 的 $\chi,\rho_k,V_N,d_N$。固定整数 $N\ge0$、有理系数 $q_1,\dots,q_N$ 与截断整数 $M\ge1$，记

$$
\begin{aligned}
f_q(x)&=\chi(x)-\sum_{k=1}^Nq_k\rho_k(x),\qquad R(q)=\|f_q\|_{L^2(0,\infty)}^2,\\
S&=\sum_{k=1}^N\frac{q_k}{k},\qquad C=1+\sum_{k=1}^N|q_k|,\\
A_j&=1+\sum_{k=1}^Nq_k\left\lfloor\frac jk\right\rfloor\qquad(1\le j<M).
\end{aligned}
$$

空和取零。若有理数 $L_j,H_j$ 满足

$$
L_j\le\log\frac{j+1}{j}\le H_j,
\qquad
\ell_j=\begin{cases}L_j,&A_jS\ge0,\\H_j,&A_jS<0,\end{cases}
$$

则下面的有理数给出真实试探误差的上界：

$$
\begin{aligned}
U_M(q)&=\frac{C^2}{M}+S^2+
\sum_{j=1}^{M-1}\left(\frac{A_j^2}{j(j+1)}+S^2-2A_jS\ell_j\right),\\
d_N^2&\le R(q)\le U_M(q).
\end{aligned}
$$

这是**手工推导，未另经 Lean 核验**；$q$ 可以先由近似计算选出，再固定为有理数接受检验。

**证明。** 当 $1/(j+1)<x<1/j$ 时，$j<1/x<j+1$，而这两个相邻整数之间没有 $k$ 的整数倍，故 $\lfloor1/(kx)\rfloor=\lfloor j/k\rfloor$。于是 $f_q(x)=A_j-S/x$，逐段积分得到

$$
\int_{1/(j+1)}^{1/j}|f_q(x)|^2\,dx
=\frac{A_j^2}{j(j+1)}-2A_jS\log\frac{j+1}{j}+S^2.
$$

断点本身是零测集。低端 $0<x<1/M$ 上，由 $0\le\rho_k(x)<1$ 得 $|f_q(x)|\le C$；高端 $x>1$ 上，$f_q(x)=-S/x$。所以

$$
0\le\int_0^{1/M}|f_q(x)|^2\,dx\le\frac{C^2}{M},
\qquad \int_1^\infty|f_q(x)|^2\,dx=S^2.
$$

按 $A_jS$ 的符号选择 $\ell_j$，就使每个对数项取上界。将这些区间相加，再用 $\sum_kq_k\rho_k\in V_N$，即得结论。并且同一计算给出

$$
0\le U_M(q)-R(q)\le\frac{C^2}{M}
+2\sum_{j=1}^{M-1}|A_jS|(H_j-L_j).
$$

因此，对固定的有理向量 $q$，先增大 $M$、再收紧有限个对数区间，就能将证书上界逼近真实试探误差到任意指定的正精度。$\square$

对数区间本身也可用有限有理运算生成。令 $r_j=1/(2j+1)$，对任意整数 $p\ge0$ 取

$$
\begin{aligned}
L_{j,p}&=2\sum_{n=0}^{p-1}\frac{r_j^{2n+1}}{2n+1},\\
H_{j,p}&=L_{j,p}+\frac{2r_j^{2p+1}}{(2p+1)(1-r_j^2)}.
\end{aligned}
$$

积分几何级数得 $\log\frac{j+1}{j}=2\sum_{n\ge0}r_j^{2n+1}/(2n+1)$；尾项全为正，将分母换成 $2p+1$ 并求几何和，即得上述上下界。这里 $0<r_j\le1/3$，区间宽度随 $p\to\infty$ 趋零。作为边界核对，$q=0$ 时 $S=0$、$C=A_j=1$，裂项和给出 $U_M=1/M+\sum_{j<M}1/(j(j+1))=1=R(0)$，包括 $N=0$ 或 $M=1$ 的情形。

**有理证书保留解析试探速率（手工推导）。** 固定有理向量后的精度还不足以处理随 $N$ 改变的试探函数；系数舍入也须纳入同一个平方误差预算。将 $R(c)$ 按上式定义到实系数 $c\in\mathbb R^N$。对任意 $N\ge1$、这样的 $c$ 与有理精度 $\eta>0$，存在有理向量 $q$ 及有限整数 $M,p$，使采用上述 $L_{j,p},H_{j,p}$ 的证书满足

$$
d_N^2\le R(q)\le U_M(q),\qquad
|U_M(q)-R(c)|\le\eta.
$$

先控制全半轴上的舍入误差。换元 $u=kx$，再分别用 $(0,1)$ 上的 $\rho_1<1$ 与 $(1,\infty)$ 上的 $\rho_1=1/x$，得到

$$
\|\rho_k\|_2^2=\frac{\|\rho_1\|_2^2}{k}\le\frac2k,
\qquad
\left\|\sum_{k=1}^N(q_k-c_k)\rho_k\right\|_2
\le\sum_{k=1}^N|q_k-c_k|\sqrt{\frac2k}
\le2\sum_{k=1}^N|q_k-c_k|.
$$

选有理数 $B\ge\max\{1,\sqrt{R(c)}\}$，令

$$
\tau=\min\left\{1,\frac{\eta}{2(2B+1)}\right\},
\qquad |q_k-c_k|\le\frac{\tau}{2N}.
$$

有理数稠密性保证这样的 $q$ 存在。两个残差的差范数至多 $\tau$，展开平方范数即得

$$
|R(q)-R(c)|\le2B\tau+\tau^2
\le(2B+1)\tau\le\frac\eta2.
$$

再用这个 $q$ 计算 $C,S,A_j$，选整数 $M\ge\max\{1,4C^2/\eta\}$。记 $T_M=\sum_{j=1}^{M-1}|A_jS|$，选整数 $p\ge0$ 满足 $9^p\ge6(1+T_M)/\eta$。因为 $r_j\le1/3$，每个对数区间宽度满足

$$
H_{j,p}-L_{j,p}
\le\frac{3}{4(2p+1)9^p}\le\frac{3}{4\cdot9^p}.
$$

因而先前的积分余项估计给出

$$
0\le U_M(q)-R(q)
\le\frac{C^2}{M}+\frac{3T_M}{2\cdot9^p}
\le\frac\eta2.
$$

合并两项便有 $-\eta/2\le U_M(q)-R(c)\le\eta$，证明所述逼近；高端尾项 $S^2$ 始终保留。若原试探系数为复数，取实部只会减小误差：由于目标与基函数均为实值，$R(c)=R(\operatorname{Re}c)+\|\sum_k\operatorname{Im}(c_k)\rho_k\|_2^2$。故研究上界时，限制为实系数不损失任何可达速率。

特别地，对 $N_j\to\infty$、$N_j\ge2$ 的任意实系数试探序列，选择正有理数 $\eta_j$ 使 $\eta_j\log N_j\to0$（例如 $\eta_j=1/N_j$），上述构造给出同维数的有限有理证书 $U_j$，且

$$
\liminf_{j\to\infty}U_j\log N_j
=\liminf_{j\to\infty}R(c^{(j)})\log N_j.
$$

固定 $N$ 时，对全部有理 $q$ 和有限 $M,p$ 取下确界同样得到 $\inf U_M(q)=d_N^2$：一侧来自证书上界，另一侧先取逼近距离的实系数试探，再令 $\eta\downarrow0$。这说明有理认证不会损失所假定的尖锐速率；[@prob-appm-nyman-first-li-subsequence-rate] 所需的首个 Li 质量试探序列仍未构造，其计算复杂度也未得到控制。
:::

尾矩 $S=0$ 时，这个积分证书中的高端尾项与全部对数项同时消失。要判断这一约束是否损失首个 Li 质量所要求的尖锐速率，需要计算最优逼近的真实代价。

::: {.remark #rem-appm-nyman-balanced-rank-one title="零尾矩 Nyman 距离的精确秩一修正（手工推导）"}
沿用 [@prop-ch34-nyman-beurling-frozen-facts] 的函数与距离，全段不以 RH 或单重性为前提。下面在实空间 $H=L^2((0,\infty),\mathbb R)$ 中计算；实值目标与基函数保证复系数的虚部只增加平方误差，故实线性张成空间与原复空间的距离相同。定义单位尾向量

$$
t(x)=\begin{cases}0,&0<x<1,\\x^{-1},&x>1.\end{cases}
\qquad \|t\|_2^2=1,\qquad \langle\chi,t\rangle=0.
$$

端点取值不影响 $L^2$ 类。记 $P_N$ 为到实 Nyman 空间的正交投影，并令

$$
\begin{aligned}
p_N&=P_N\chi,&u_N&=P_Nt,\\
\alpha_N&=\|u_N\|_2^2,&\mu_N&=\langle p_N,t\rangle,\\
W_N&=\{v\in V_N:\langle v,t\rangle=0\},&
\widetilde d_N&=\operatorname{dist}(\chi,W_N).
\end{aligned}
$$

这里 $V_N$ 表示对应的实张成空间。因为 $x>1$ 上 $\rho_k(x)=1/(kx)$，任意 $v=\sum_{k\le N}c_k\rho_k$ 满足 $\langle v,t\rangle=\sum_{k\le N}c_k/k$；所以 $W_N$ 恰由尾部恒为零的试探函数组成。对每个 $N\ge1$，有精确公式

$$
\begin{aligned}
P_{W_N}\chi&=p_N-\frac{\mu_N}{\alpha_N}u_N,\\
\widetilde d_N^2&=d_N^2+\frac{|\mu_N|^2}{\alpha_N},
\qquad \frac12\le\alpha_N\le1.
\end{aligned}
$$

这些是**手工推导，未另经 Lean 核验**；现有冻结投影公式并不为这条约束修正自动赋予 Lean 证据。

**证明。** 对 $v\in V_N$，投影性质给出 $\langle v,t\rangle=\langle v,u_N\rangle$。因此 $W_N$ 是 $V_N$ 内垂直于 $u_N$ 的超平面，而 $\langle p_N,u_N\rangle=\mu_N$。为排除零分母，使用 $\rho_1\in V_N$、$\langle\rho_1,t\rangle=1$，以及

$$
1=|\langle\rho_1,u_N\rangle|^2
\le\|\rho_1\|_2^2\alpha_N\le2\alpha_N.
$$

最后一步分别用 $(0,1)$ 上 $0\le\rho_1<1$ 与 $(1,\infty)$ 上 $\rho_1=1/x$ 积分；投影为压缩映射又给出 $\alpha_N\le1$。所以 $p_N-(\mu_N/\alpha_N)u_N\in W_N$，且它与 $p_N$ 的差垂直于 $W_N$；$\chi-p_N$ 则垂直于整个 $V_N$。两次正交分解给出所述投影与平方距离。$\square$

[§M.5 的完整投影与证书论证](appendix-m-nyman-gram-certificates.md) 展开 Gram 表示、极限投影因子及给定试探的直接配平，并从认证的预条件 Gram 数据控制配平系数，再将条件数界转为显式有理断点截断。论证始终区分原始尖锐试探的存在与配平误差的有限证书。
:::

无论是否施加零尾矩约束，积分证书都可提供下面矩形判据所需的 $U$：一旦有限有理计算得到的 $U_M(q)$ 达到对应门槛，就可排除该区域。它本身不保证某个给定的 $q,M$ 达到门槛。

::: {.remark #rem-appm-nyman-rectangle-infimum title="任意正下限高度的 Nyman 矩形门槛（手工推导）"}
记 $b=\tfrac12+\delta$，其中 $0<\delta<\tfrac12$，并设 $0<h\le T$。在几何区域

$$
\mathcal R_{\delta,h,T}=\{\beta+i\gamma:b\le\beta<1,\ h\le|\gamma|\le T\}
$$

上定义

$$
\begin{aligned}
F(\beta,\gamma)&=\frac{(2\beta-1)((1-\beta)^2+\gamma^2)}{(\beta^2+\gamma^2)^2},\\
K(\delta,T)&=\frac{2\delta((\tfrac12-\delta)^2+T^2)}{((\tfrac12+\delta)^2+T^2)^2},
\qquad B(h)=\frac{h^2}{(1+h^2)^2}.
\end{aligned}
$$

[@prop-ch34-nyman-beurling-frozen-facts] 第 4 款保证：若 $\rho=\beta+i\gamma$ 是此区域内的非平凡零点，则每个 $N\ge0$ 都有 $d_N^2\ge F(\beta,\gamma)$。下面对这个几何下界的优化是**手工推导，未另经 Lean 核验**：

$$
\inf_{\mathcal R_{\delta,h,T}}F=\min\{K(\delta,T),B(h)\}>0.
$$

当 $K(\delta,T)\le B(h)$ 时，最小值恰在 $\beta=b$、$|\gamma|=T$ 取到；当 $B(h)<K(\delta,T)$ 时，下确界不取到，可由固定 $|\gamma|=h$、令 $\beta\uparrow1$ 逼近。因此，对某个有限 $N$，认证 $d_N^2\le U$ 后，下列任一条件都排除此矩形中的非平凡零点：

$$
\begin{cases}
U<K(\delta,T),&K(\delta,T)\le B(h),\\
U\le B(h),&B(h)<K(\delta,T).
\end{cases}
$$

**证明。** 令 $y=(2\beta-1)/(\beta^2+\gamma^2)$，则 $F=y(1-y)$。写 $y_-=2\delta/(b^2+T^2)$ 与 $y_+=1/(1+h^2)$。直接交叉相乘给出

$$
\begin{aligned}
y-y_-&=\frac{(\beta-b)(\beta+b-2\beta b+2T^2)+(2b-1)(T^2-\gamma^2)}{(\beta^2+\gamma^2)(b^2+T^2)}\ge0,\\
y_+-y&=\frac{(1-\beta)^2+2h^2(1-\beta)+(\gamma^2-h^2)}{(1+h^2)(\beta^2+\gamma^2)}>0.
\end{aligned}
$$

第一式中 $\beta+b-2\beta b=\beta(1-b)+b(1-\beta)>0$，故等号恰在 $\beta=b$、$|\gamma|=T$ 成立。于是 $0<y_-\le y<y_+<1$，且 $K=y_-(1-y_-)$、$B=y_+(1-y_+)$。由

$$
K-B=(y_--y_+)(1-y_--y_+)
$$

可知 $K\le B$ 等价于 $y_-+y_+\le1$。此时

$$
F-K=(y-y_-)(1-y-y_-)\ge0,
$$

第二因子严格为正，等号恰在上述矩形端点成立。若 $B<K$，则 $y_-+y_+>1$，从而

$$
F-B=(y_+-y)(y+y_+-1)>0.
$$

固定 $|\gamma|=h$ 并令 $\beta\uparrow1$，有 $y\to y_+$、$F\to B$，这证明了下确界及其取到情况；结合 $F\le d_N^2\le U$ 即得排零条件。$\square$

开边界使第二种情形允许 $U=B(h)$；第一种情形（包括 $K=B$）仍须严格不等号，因为几何下界在矩形内确实取等。这里的最优性只针对 $F$，不声称真实距离或零点会取到这些几何值。任意有限试探系数的误差平方上界仍可充当 $U$，无需求出最优投影。

例如 $\delta=h=\tfrac14$、$T=2$ 时，$B=\tfrac{16}{289}<K=\tfrac{520}{5329}$，所以 $U\le\tfrac{16}{289}$ 已足以排除此矩形；这只是门槛算例，并未计算出达到门槛的试探误差。取 $h=1$ 时有 $y_+=\tfrac12$，因而总是 $K<B$，恢复上高度端点给出的门槛。反之，$h\downarrow0$ 时 $B(h)\to0$，不能删去正下限高度后仍沿用一个统一正门槛。
:::

下面给出一组实际达到排零门槛的有理试探系数，让误差证书与零点几何之间的连接可以逐项手算。

::: {.example #ex-appm-nyman-rational-trial title="三项有理试探的排零证书（手工推导）"}
沿用 [@prop-ch34-nyman-beurling-frozen-facts] 的 $\chi,\rho_k,d_N$，取

$$
\begin{aligned}
q&=(-1,1,\tfrac32),& v&=-\rho_1+\rho_2+\tfrac32\rho_3,\\
S&=\sum_{k=1}^3\frac{q_k}{k}=-1+\tfrac12+\tfrac12=0,&
R&=\int_0^\infty|\chi(x)-v(x)|^2\,dx.
\end{aligned}
$$

以下积分、有限和与排零组合均为**手工推导，未另经 Lean 核验**。$x>1$ 时 $v(x)=S/x=0$，所以该端尾部恰为零。在 $1/(j+1)<x<1/j$（$j\ge1$）上，$\lfloor1/(kx)\rfloor=\lfloor j/k\rfloor$，故

$$
\begin{aligned}
\chi(x)-v(x)&=1-S/x+\sum_{k=1}^3q_k\lfloor j/k\rfloor=A_j,\\
A_j&=1-j+\lfloor j/2\rfloor+\tfrac32\lfloor j/3\rfloor,\\
A_{j+6}&=A_j,\qquad (A_0,A_1,A_2,A_3,A_4,A_5)=(1,0,0,\tfrac12,\tfrac12,-\tfrac12).
\end{aligned}
$$

断点是零测集。取 $M=256$，用 $|\chi-v|\le1+\sum_k|q_k|=\tfrac92$ 控制 $0<x<1/M$，得到只含有理数的证书

$$
\begin{aligned}
I_{256}&=\sum_{j=1}^{255}\frac{A_j^2}{j(j+1)},\\
d_3^2&\le R\le U_{256}:=I_{256}+\frac{81}{1024}.
\end{aligned}
$$

无需列出这个有限和的大分母，也能严格比较门槛。令 $w_j=1/(j(j+1))$。首六项之和为 $11/168$；以 $j=6m+1$ 开始的每个完整六项块，其平方序列为递增的 $(0,0,\tfrac14,\tfrac14,\tfrac14,1)$，均值为 $7/24$，而 $w_j$ 递减。对块内的 $a_i=A_{6m+i}^2$ 与 $w_{6m+i}$，有

$$
\sum_{i=1}^6a_iw_{6m+i}-\frac7{24}\sum_{i=1}^6w_{6m+i}
=\frac16\sum_{1\le i<k\le6}(a_i-a_k)(w_{6m+i}-w_{6m+k})\le0.
$$

从 $j=7$ 到 $252$ 全是完整块；末三项 $j=253,254,255$ 的平方为 $0,0,\tfrac14$，各自也不超过 $7/24$。利用 $w_j=1/j-1/(j+1)$，得到

$$
\begin{aligned}
I_{256}&\le\frac{11}{168}+\frac7{24}\left(\frac17-\frac1{256}\right)<\frac3{28},\\
U_{256}&<\frac3{28}+\frac{81}{1024}=\frac{1335}{7168}<\frac3{16}.
\end{aligned}
$$

因此 [@prop-ch34-nyman-beurling-frozen-facts] 第 4 款排除了 $\tfrac12<\operatorname{Re}\rho<1$ 且 $\tfrac14\le|1-1/\rho|^2\le\tfrac34$ 的零点：该环带会迫使 $d_3^2\ge\tfrac3{16}$。矩形读法则取 $\delta=\tfrac14$、$h=\tfrac34$、$T=1$；此时 $K=\tfrac{136}{625}<B=\tfrac{144}{625}$ 且 $U_{256}<\tfrac3{16}<K$，故 [@rem-appm-nyman-rectangle-infimum] 排除 $\tfrac34\le\operatorname{Re}\rho<1$、$\tfrac34\le|\operatorname{Im}\rho|\le1$ 的非平凡零点，包含所列闭边界。这是低高度的教学算例，展示有限有理残差怎样调用零点下界；证据范围限于上述区域，单个有限证书只提供局部排零。
:::

有限误差证书限制零点的位置；当尺寸趋于无穷时，误差下降的首项还会限制同一位置能容纳的重数。这把 Nyman 逼近与 Li 质量接到了 RH 之后仍开放的单零点问题上。

要将有限零点族与总质量比较，先给出一个不依赖 RH、且保留解析重数的计数界。

::: {.proposition #prop-appm-explicit-unit-zero-count title="单位虚部窗口的显式零点计数" lean="D5/S3/Weil/ZeroData/ExplicitLargeHeightZeroCount.zetaZeroConfig_large_count_explicit"}
记 $N_\zeta(a,b)$ 为所有满足 $a<\operatorname{Im}\rho\le b$ 的非平凡 $\zeta$ 零点的解析重数之和。对每个实数 $t$，若 $4\le|t|$，则

$$
N_\zeta(t,t+1)\le128\log(|t|+3).
$$
:::

::: proof
Jensen 圆盘估计先将同一窗口中 $\operatorname{Re}\rho\ge1/2$ 的重数之和界为 $64\log(|t|+3)$，再用保持虚部与重数的反射 $\rho\mapsto1-\bar\rho$ 覆盖整个临界带。窗口左开右闭，系数 $128$ 不要求单重性。完整证明由 Lean 内核检查。
:::

::: {.remark #rem-appm-burnol-li-multiplicity-penalty title="Burnol–Li 重零点惩罚与子序列速率（文献结果与手工推导）"}
沿用 [@prop-ch34-nyman-beurling-frozen-facts] 的全空间距离 $d_N$。应用冻结定理 [@conj-riemann-hypothesis]；记 $\mathcal Z$ 为互异非平凡零点的集合，包含正、负两种虚部，$m_\rho\ge1$ 为解析重数。由 [@prop-ch34-li-sagitta-frozen] 第 2、3 款的冻结质量恒等式，再用 $\rho(1-\rho)=|\rho|^2$，手工得到

$$
C_{\mathrm{Li}}:=2\lambda_1
=2+\gamma_{\mathrm{EM}}-\log(4\pi)
=\sum_{\rho\in\mathcal Z}\frac{m_\rho}{|\rho|^2}.
$$

**从单位窗口得到数值 Li 尾界（手工推导）。** 对任意实数 $H\ge4$，定义

$$
\mathcal R(H):=\sum_{|\operatorname{Im}\rho|>H}\frac{m_\rho}{|\rho|^2}.
$$

正虚部窗口 $(H+j,H+j+1]$（$j=0,1,\ldots$）无遗漏、无重叠地覆盖 $(H,\infty)$。由 [@prop-appm-explicit-unit-zero-count]，每个窗口中的重数之和至多为 $128\log(H+j+3)$。窗口中 $|\rho|^2\ge(\operatorname{Im}\rho)^2>(H+j)^2$，共轭配对再给出因子 $2$，故

$$
\mathcal R(H)\le256\sum_{j=0}^\infty
 \frac{\log(H+j+3)}{(H+j)^2}.
$$

令 $f(x)=\log(x+3)/x^2$。对 $x\ge4$，有 $f(x)>0$ 且 $f'(x)=[x/(x+3)-2\log(x+3)]/x^3<0$。因而该级数不超过 $f(H)+\int_H^\infty f(x)\,dx$；分部积分给出

$$
\begin{aligned}
\int_H^\infty f(x)\,dx
 &=\frac{\log(H+3)}H+\frac13\log\left(1+\frac3H\right),\\
\mathcal R(H)\le V_H
 &:=256\left[\frac{(H+1)\log(H+3)}{H^2}
       +\frac13\log\left(1+\frac3H\right)\right]\\
 &\le\frac{256}H\left[\left(1+\frac1H\right)\log(H+3)+1\right].
\end{aligned}
$$

最后一步使用 $\log(1+u)\le u$。这里保留了 $j=0$ 的完整窗口；恰好位于 $H$ 的零点属于有限部分，位于 $H+j+1$ 的零点只在该窗口中计入一次。$V_H$ 只需 $H$，不需未知的低高度计数常数。尾界本身也不需 RH；RH 用于上面将总质量识别为 $C_{\mathrm{Li}}$ 的等式。

还可完全避开小数对数计算。若 $H=2^k$、整数 $k\ge2$，则 $H+3<2^{k+1}$、$\log2<1$，从而

$$
\mathcal R(2^k)<256\left(\frac{k+2}{2^k}
                              +\frac{k+1}{2^{2k}}\right).
$$

例如，$H=2^{27}=134217728$ 时，右侧是 $7424/H+7168/H^2<7425/H<1/10001$；最后一个严格比较等价于整数不等式 $7425\cdot10001=74257425<134217728$。这是一项保守的数值尾证书。在前述临界线定位下，任意高度 $0<\tau\le100$、重数至少为 $2$ 的共轭零点对在下文的 $E$ 中贡献至少 $4/(1/4+\tau^2)>4/10001$，所以该高零点尾小于这一额外代价的四分之一。若 $F_H$ 为所有满足 $|\operatorname{Im}\rho|\le H$ 的互异非平凡零点，且含有这样的一对，则

$$
\begin{aligned}
\sum_{\rho\in F_H}\frac{m_\rho^2}{|\rho|^2}
 &=C_{\mathrm{Li}}-\mathcal R(H)
 +\sum_{\rho\in F_H}\frac{m_\rho(m_\rho-1)}{|\rho|^2}\\
 &>C_{\mathrm{Li}}+\frac3{10001}.
\end{aligned}
$$

这里的完整有限集不等于已经认证完整的零点表；实际证书遗漏的低零点或被截断的解析重数仍须另计。所列尾界只估计线性重数质量；平方重数尾在下文另行控制，匹配的算术逼近上界仍未给出。上述积分与数值比较均为手工推导，未另经 Lean 核验。

**所用文献下界。** J.-F. Burnol，*A lower bound in an approximation problem involving the zeros of the Riemann zeta function*，*Adv. Math.* **170**(1), 56–70, 2002，定理 1.3（[固定工作稿 math/0103058v2](https://arxiv.org/abs/math/0103058v2)，DOI [10.1006/aima.2001.2066](https://doi.org/10.1006/aima.2001.2066)）处理的是连续伸缩空间 $\mathcal B_a=\operatorname{span}_{\mathbb C}\{x\mapsto\{\theta/x\}:a\le\theta\le1\}$ 与距离 $D(a)=\operatorname{dist}(\chi,\mathcal B_a)$。因 $V_N\subseteq\mathcal B_{1/N}$，有 $d_N\ge D(1/N)$；将其非负下界平方并沿 $a=1/N$ 取极限下确界，得到

$$
L:=\liminf_{N\to\infty}d_N^2\log N
\ \ge\ \sum_{\rho\in\mathcal Z}\frac{m_\rho^2}{|\rho|^2}.
$$

这是**文献结果的手工移用，未另经 Lean 核验**。距离始终在 $L^2(0,\infty)$ 中；对实系数试探向量，必须保留 $x>1$ 上的误差 $|\sum_{k\le N}q_k/k|^2$，如 [@rem-appm-nyman-breakpoint-certificate]，不能以仅在 $(0,1)$ 上积分的较小误差替代它。

**重数的精确额外代价（手工推导）。** 定义非负扩展实数

$$
E:=\sum_{\rho\in\mathcal Z}\frac{m_\rho(m_\rho-1)}{|\rho|^2}.
$$

于是 $L\ge C_{\mathrm{Li}}+E$，且 $E=0$ 当且仅当每个零点都单重。这里不需要先假设平方重数和收敛：固定有限集 $F\subset\mathcal Z$，对任意包含 $F$ 的有限集 $G$，有

$$
L\ge\sum_{\rho\in G}\frac{m_\rho^2}{|\rho|^2}
\ge\sum_{\rho\in G}\frac{m_\rho}{|\rho|^2}
+\sum_{\rho\in F}\frac{m_\rho(m_\rho-1)}{|\rho|^2}.
$$

先令 $G$ 穷尽零点，第一项趋于有限数 $C_{\mathrm{Li}}$；再对 $F$ 取上确界，即得结论。各项非负且分母严格为正，所以 $E=0$ 恰好迫使所有 $m_\rho=1$。

**平方重数尾与总缺陷的有限截断（手工推导）。** 同一重数约定还给出可计算的收敛速度。由 [@prop-appm-explicit-unit-zero-count]，对 $x\ge4$，窗口 $(x,x+1]$ 内的解析重数之和至多为 $128\log(x+3)$，无需 RH 或单重性。对任意实数 $H\ge4$，记

$$
\begin{aligned}
\mathcal E(H)&:=\sum_{|\operatorname{Im}\rho|>H}
 \frac{m_\rho(m_\rho-1)}{|\rho|^2},\\
\mathcal S_2(H)&:=\sum_{|\operatorname{Im}\rho|>H}
 \frac{m_\rho^2}{|\rho|^2},\qquad \ell_H:=\log(H+3).
\end{aligned}
$$

在每个正虚部窗口 $(H+j,H+j+1]$ 内，令 $M_j$ 为重数之和。因重数非负，$\sum m_\rho^2\le M_j^2\le128^2\log^2(H+j+3)$；又有 $|\rho|^2>(H+j)^2$，共轭配对因而给出

$$
0\le\mathcal E(H)\le\mathcal S_2(H)
\le32768\sum_{j=0}^\infty
 \frac{\log^2(H+j+3)}{(H+j)^2}.
$$

函数 $f_2(x)=\log^2(x+3)/x^2$ 在 $x\ge4$ 时为正且递减，因为
$f_2'(x)=2\log(x+3)[x/(x+3)-\log(x+3)]/x^3<0$。对 $x\ge H$，还有 $\log(x+3)\le\ell_H+\log(x/H)$。用 $x=Hu$ 及 $\int_1^\infty u^{-2}(\log u)^r\,du=r!$（$r=0,1,2$；逐次分部积分），得到

$$
\begin{aligned}
\int_H^\infty f_2(x)\,dx
 &\le\frac{\ell_H^2+2\ell_H+2}{H},\\
\mathcal S_2(H)\le W_H
 &:=32768\left[\frac{\ell_H^2}{H^2}
       +\frac{\ell_H^2+2\ell_H+2}{H}\right].
\end{aligned}
$$

这里级数比较保留了 $f_2(H)$，所以首个完整窗口仍计入；恰好位于 $H$ 的零点只属于有限部分。$W_H=O(\log^2 H/H)\to0$，且这一尾界不依赖临界线定位。有限高度内只有有限多个互异零点，故总平方重数和与 $E$ 都是有限实数。由 [`riemannHypothesis`](lean:D5/S3/Zeros/GRH.riemannHypothesis) 给出的临界线定位，可将 Burnol–Li 分解写成收敛级数的等式 $\sum_{\rho\in\mathcal Z}m_\rho^2/|\rho|^2=C_{\mathrm{Li}}+E$。

若 $E_H:=\sum_{|\operatorname{Im}\rho|\le H}m_\rho(m_\rho-1)/|\rho|^2$，则 $E_H\le E\le E_H+W_H$。例如，对整数 $k\ge2$，由 $\ell_{2^k}<k+1$ 得

$$
W_{2^k}<32768\left[
 \frac{(k+1)^2}{2^{2k}}+\frac{(k+2)^2+1}{2^k}\right].
$$

取 $H=2^{40}$，右侧为 $1765/2^{25}+1681/2^{65}<1766/2^{25}<1/10001$；最后一步是整数比较 $1766\cdot10001=17661766<33554432$。这给出总缺陷的显式截断误差，但计算 $E_H$ 仍须认证有限高度内零点表的完整性与实际解析重数；遗漏低零点或少计重数的损失不能归入 $W_H$。即使该有限表全为单重，也只推出 $E\le W_H$，不排除更高处的重零点。上述尾界及收敛论证均为手工推导，未另经 Lean 核验；达到 $C_{\mathrm{Li}}$ 的距离上界仍是下面的开放条件。

**不预设 RH 的定位—重数分解（手工推导）。** 现在暂不使用临界线定位，仍令 $\mathcal Z$ 包含整个临界带的互异非平凡零点及其实际解析重数。记两个收敛的正质量为

$$
S_1:=\sum_{\rho\in\mathcal Z}\frac{m_\rho}{|\rho|^2},
\qquad
S_2:=\sum_{\rho\in\mathcal Z}\frac{m_\rho^2}{|\rho|^2}.
$$

它们的收敛性由上面的无条件尾界保证，且 $E=S_2-S_1$。首个 Li 质量的无条件公式则是 [@prop-ch34-li-sagitta-frozen] 第 2、3 款给出的
$C_{\mathrm{Li}}=\sum_\rho m_\rho/[\rho(1-\rho)]$；不能在未定位前逐项把 $\rho(1-\rho)$ 换成 $|\rho|^2$。反射后，两种线性质量的差恰好为非负的定位缺陷：

$$
\begin{aligned}
D_{\mathrm{off}}
 &:=\frac12\sum_{\rho\in\mathcal Z}
 \frac{m_\rho(1-2\operatorname{Re}\rho)^2}
 {|\rho|^2|1-\rho|^2},\\
S_1-C_{\mathrm{Li}}&=D_{\mathrm{off}},\qquad
S_2-C_{\mathrm{Li}}=E+D_{\mathrm{off}}\ge0.
\end{aligned}
$$

**证明。** 写 $\rho=\beta+i\gamma$、$A=|\rho|^2$ 与 $B=|1-\rho|^2$。直接通分得到

$$
\begin{aligned}
\operatorname{Re}\frac1{\rho(1-\rho)}
 &=\frac{\beta(1-\beta)+\gamma^2}{AB}>0,\\
\frac12\left(\frac1A+\frac1B\right)
 -\operatorname{Re}\frac1{\rho(1-\rho)}
 &=\frac{(1-2\beta)^2}{2AB}.
\end{aligned}
$$

保持重数的反射 $\rho\mapsto1-\bar\rho$ 交换 $A,B$，因此 $\sum_\rho m_\rho/B=S_1$。Li 公式中的复级数由其冻结的 `HasSum` 绝对收敛；右侧非负级数又被 $\frac12\sum_\rho m_\rho(A^{-1}+B^{-1})=S_1$ 控制。故可求和取实部，得到 $S_1-C_{\mathrm{Li}}=D_{\mathrm{off}}$；再加上 $S_2-S_1=E$ 即得第二式。$\square$

因此 $D_{\mathrm{off}}=0$ 当且仅当所有非平凡零点均在临界线上，而 $E=0$ 当且仅当它们均单重。精确取等 $S_2=C_{\mathrm{Li}}$ 当且仅当这两个条件同时成立；由冻结定理 [@conj-riemann-hypothesis]，剩余差恰为 $E$。这分清了独立定位机制与定位之后的单重性问题，没有证明取等。

该分解也保留有限证书。对任意 $H\ge4$，取包含全部 $|\operatorname{Im}\rho|\le H$ 零点、使用实际重数的完整有限集 $F_H$，令 $E_H,D_{\mathrm{off},H}$ 为相应截断。它及其补集均在反射下闭合，且上述 Li 实部核为正，故

$$
\begin{aligned}
0&\le (S_2-C_{\mathrm{Li}})-(E_H+D_{\mathrm{off},H})\\
 &=\sum_{\rho\notin F_H}\frac{m_\rho^2}{|\rho|^2}
 -\sum_{\rho\notin F_H}m_\rho\operatorname{Re}\frac1{\rho(1-\rho)}
 \le W_H.
\end{aligned}
$$

所以同一 $W_H$ 无条件控制总缺陷。由 [@conj-riemann-hypothesis]，真实零点的离线缺陷项为零；有限表只能核对所列零点的重数。这里的代数、反射求和与截断比较均为手工推导，未另经 Lean 核验；也没有给出匹配的距离上界。

**定位缺陷的更快尾界（手工推导）。** 总缺陷的两个分量不必使用同一截断精度。仍不预设 RH 或单重性，令

$$
\mathcal D_{\mathrm{off}}(H):=D_{\mathrm{off}}-D_{\mathrm{off},H}
=\frac12\sum_{|\operatorname{Im}\rho|>H}
 \frac{m_\rho(1-2\operatorname{Re}\rho)^2}
 {|\rho|^2|1-\rho|^2}.
$$

对 $\rho=\beta+i\gamma$，临界带条件 $0<\beta<1$ 给出 $(1-2\beta)^2\le1$ 及 $|\rho|^2|1-\rho|^2\ge\gamma^4$。共轭配对的因子 $2$ 抵消定义中的 $1/2$，故由 [@prop-appm-explicit-unit-zero-count]，

$$
0\le\mathcal D_{\mathrm{off}}(H)
\le128\sum_{j=0}^\infty
 \frac{\log(H+j+3)}{(H+j)^4}\qquad(H\ge4).
$$

这里仍按解析重数线性求和，无须将每个窗口的总重数平方。函数 $f_4(x)=\log(x+3)/x^4$ 在 $x\ge4$ 为正且递减，因为 $f_4'(x)=[x/(x+3)-4\log(x+3)]/x^5<0$。沿用 $\ell_H=\log(H+3)$ 及 $\log(x+3)\le\ell_H+\log(x/H)$（$x\ge H$），保留首个窗口并积分得

$$
\begin{aligned}
\int_H^\infty f_4(x)\,dx
 &\le\frac1{H^3}\int_1^\infty
       \frac{\ell_H+\log u}{u^4}\,du
 =\frac{\ell_H/3+1/9}{H^3},\\
\mathcal D_{\mathrm{off}}(H)\le Z_H
 &:=128\left[\frac{\ell_H}{H^4}
              +\frac{\ell_H/3+1/9}{H^3}\right]
 =O\!\left(\frac{\log H}{H^3}\right).
\end{aligned}
$$

所用积分 $\int_1^\infty u^{-4}\,du=1/3$ 与 $\int_1^\infty u^{-4}\log u\,du=1/9$ 分别由直接积分和一次分部积分得到。窗口仍为左开右闭的 $(H+j,H+j+1]$；高度恰为 $H$ 的零点只计入有限部分。取 $H=256=2^8$，由 $\ell_{256}<9$ 得到完全有理的证书

$$
\mathcal D_{\mathrm{off}}(256)\le Z_{256}
<128\left[\frac9{2^{32}}+\frac{28}{9\cdot2^{24}}\right]
=\frac{7249}{301989888}<\frac1{40000}.
$$

最后一步等价于整数比较 $7249\cdot40000=289960000<301989888$。因此 $D_{\mathrm{off},H}\le D_{\mathrm{off}}\le D_{\mathrm{off},H}+Z_H$，而重数分量仍由 $E_H\le E\le E_H+W_H$ 控制；后者的保守包络只按 $O(\log^2 H/H)$ 衰减。定位尾界较快，是因为缺陷核有两个平方模分母，并不说明单重性也得到同样的误差率。计算有限部分仍须认证零点表完整且重数准确；即使表内定位缺陷为零，也只能据此把总定位缺陷界为 $Z_H$。这项不预设 RH 的尾估计及有理比较均为手工推导，未另经 Lean 核验，不构成独立定位证明。

**从总缺陷预算到有限高度约束（手工推导）。** 精确取等之外，一个小的正缺陷也有几何意义。仍不预设 RH，假设已独立认证全体零点的上界

$$
0\le\Delta:=S_2-C_{\mathrm{Li}}=E+D_{\mathrm{off}}
\le\varepsilon,\qquad \varepsilon\ge0.
$$

固定 $T>0$。非平凡 ζ 零点不为实数：对 $0<s<1$，交错级数 $\eta(s)=\sum_{n\ge1}(-1)^{n-1}n^{-s}>0$（将相邻奇偶项配对），而 $\eta(s)=(1-2^{1-s})\zeta(s)$。对任意 $|\operatorname{Im}\rho|\le T$ 的零点，可在它与保持高度、重数的反射 $1-\bar\rho$ 之间选取实部不超过 $1/2$ 的一个，再保留它的不同共轭点。这两项的平方模均至多为 $T^2+1/4$，故其重数 $m$ 满足

$$
\begin{aligned}
\Delta&\ge E\ge\frac{2m(m-1)}{T^2+1/4},\\
m&\le\frac{1+\sqrt{1+2\varepsilon(T^2+1/4)}}2.
\end{aligned}
$$

因此 $\varepsilon<4/(T^2+1/4)$ 排除该高度内的所有重零点。这个阈值无需先把零点放上临界线；反射用来选择较小的分母，共轭用来保证两枚不同零点，不能把二者的作用混为一谈。

定位预算则要保留完整四点轨道。设 $\rho=\beta+i\gamma$ 离开临界线，重数为 $m$，并写 $x=\beta-1/2$、$u=\gamma^2>0$、$A=|\rho|^2$、$B=|1-\rho|^2$。四个不同零点 $\rho,\bar\rho,1-\rho,1-\bar\rho$ 的总贡献给出

$$
\begin{aligned}
\Delta&\ge2m(m-1)\left(\frac1A+\frac1B\right)
       +\frac{8mx^2}{AB},\\
AB&=P(u,x^2),\\
P(u,y)&:=(u+1/4+y)^2-y>0
 \quad(0\le y<1/4).
\end{aligned}
$$

这里 $D_{\mathrm{off}}$ 定义中的 $1/2$ 已经计入；丢掉非负的重数项仍保留定位代价。分母为正也可直接由 $P(u,y)=(u+1/4-y)^2+4uy>0$ 看出。对 $0\le z\le y<1/4$ 与 $0<u\le v$，通分所需的两个恒等式是

$$
\begin{aligned}
yP(u,z)-zP(u,y)
 &=(y-z)\bigl[(u+1/4)^2-yz\bigr]\ge0,\\
P(v,z)-P(u,z)&=(v-u)(v+u+1/2+2z)\ge0.
\end{aligned}
$$

因而 $y/P(u,y)$ 随 $y$ 递增、随 $u$ 递减。给定 $0<\delta<1/2$，一枚满足 $|x|\ge\delta$、$|\gamma|\le T$ 的零点必有

$$
\begin{aligned}
\Delta&\ge m Q(\delta,T)\ge Q(\delta,T),\\
Q(\delta,T)&:=\frac{8\delta^2}
 {(T^2+1/4+\delta^2)^2-\delta^2}.
\end{aligned}
$$

故 $\varepsilon<Q(\delta,T)$ 保证该高度内所有零点均满足 $|\operatorname{Re}\rho-1/2|<\delta$。上述严格阈值保留了边界：在抽象的带重数对称点组中，高度 $T$ 处的一对临界线二重点达到单重性阈值，高度 $T$、偏移 $\delta$ 的一个单重四点轨道达到定位阈值；这不是关于 ζ 实际存在这些零点的断言。因此仅凭这个预算不能允许预算在阈值处取等。固定 $\delta$ 时，两个阈值分别渐近于 $4/T^2$ 与 $8\delta^2/T^4$。同一总缺陷精度能检测重数，却可能还不足以给出所需的定位精度。

这些均是上述分解的手工推论，未另经 Lean 核验。它们没有提供 $\Delta\le\varepsilon$；计算有限部分时仍须使用完整零点表、实际解析重数和覆盖余下零点的尾界。任意截取而不在反射与共轭下闭合的点组，不能冒充这里的完整轨道。

**试探序列先定位，再限制重数（手工推论）。** 本段独立推出零点定位。设整数 $N_j\ge2$ 趋于无穷，$v_j\in V_{N_j}$，且 $U_j\ge\|\chi-v_j\|_{L^2(0,\infty)}^2$。若某个实数 $\varepsilon\ge0$ 满足

$$
A:=\liminf_{j\to\infty}U_j\log N_j\le C_{\mathrm{Li}}+\varepsilon<\infty,
$$

则所有非平凡零点均在临界线上，且 $E\le\varepsilon$。两步使用同一试探序列，但读取的信息不同。

先只用 $A<\infty$。若有右半带零点 $\rho$，[@prop-ch34-nyman-beurling-frozen-facts] 第 4 款给出与 $N$ 无关的正数 $\kappa_\rho=r_\rho^2(1-r_\rho^2)>0$，其中 $r_\rho=|1-1/\rho|$，使

$$
U_j\log N_j\ge d_{N_j}^2\log N_j
\ge\kappa_\rho\log N_j\longrightarrow+\infty.
$$

这与有限的极限下确界矛盾；左半带零点又会经 $\rho\mapsto1-\bar\rho$ 产生右半带零点，故得到 RH 定位。这里没有把有限 $\liminf$ 换成整列有界，也不要求所有 $U_j$ 都趋零。随后才用 Burnol 文献下界：定位使其临界线零点和包含全体零点，因此

$$
C_{\mathrm{Li}}+E\le L
\le\liminf_{j\to\infty}d_{N_j}^2\log N_j
\le A\le C_{\mathrm{Li}}+\varepsilon.
$$

$L$ 不超过所选尺寸上的极限下确界，因为 $N_j\to\infty$；不要求这些整数严格递增。定位后 $\Delta=E\le\varepsilon$，所以上面的重数预算适用。

因此，对 $T>0$，若 $\varepsilon<4/(1/4+T^2)$，则 $|\operatorname{Im}\rho|\le T$ 内每个非平凡零点都单重；若 $\varepsilon=0$，则同时得到 RH 与全局单重性。常数 $4$ 包含一对共轭二重零点的两份贡献。若 $v_j=\sum_{k\le N_j}a_{j,k}\rho_k$，则 $x>1$ 上的误差 $|\sum_{k\le N_j}a_{j,k}/k|^2$ 必须计入 $U_j$，复系数也一样。此处需要尺寸趋于无穷时的渐近控制，单个有限 $U_j$ 或任何有限张证书都不提供上述前提。反过来，RH 与单重性只使 $S_2=C_{\mathrm{Li}}$，Burnol 下界本身不提供达到该值的试探上界。上述组合仍是手工推论，未另经 Lean 核验；[@prob-appm-nyman-first-li-subsequence-rate] 中的构造仍未给出。
:::

::: {.remark #rem-appm-li-tail-surplus title="遗漏 Li 尾项与有限尺度射流盈余（手工推导）"}
有限零点族的射流下界只包含部分 Li 质量。要把它与全体零点的基线 $C_{\mathrm{Li}}$ 比较，先量化未选入的质量。沿用 [@rem-appm-burnol-li-multiplicity-penalty] 的临界线定位与重数约定，令 $\mathcal N(t)=\sum_{0<\operatorname{Im}\rho\le t}m_\rho$，包含上端点。假设已提供明确的 $H_0\ge14$ 与 $A,B,C\ge0$，满足

$$
\mathcal N(t)\le At\log t+Bt+C\qquad(t\ge H_0).
$$

这是所有 $t\ge H_0$ 上的计数输入；有限零点表或没有明确常数与起始高度的渐近记号不能代替它。对任意 $H\ge H_0$，共轭配对给出遗漏质量及其上界

$$
\begin{aligned}
\mathcal R(H)&:=\sum_{|\operatorname{Im}\rho|>H}\frac{m_\rho}{|\rho|^2}
 =4\int_H^\infty\frac{t(\mathcal N(t)-\mathcal N(H))}{(t^2+1/4)^2}\,dt,\\
0\le\mathcal R(H)&\le U_H:=
 \frac{4[A(\log H+1)+B]}H+\frac{2(C-\mathcal N(H))}{H^2}\\
&\le\overline U_H:=\frac{4[A(\log H+1)+B]}H+\frac{2C}{H^2}.
\end{aligned}
$$

证明直接来自 $2/(\gamma^2+1/4)=\int_\gamma^\infty4t/(t^2+1/4)^2\,dt$：对 $\gamma>H$ 按重数求和，交换非负积分，便得到等式。因 $\mathcal N(t)-\mathcal N(H)\ge0$，可将核上界换成 $4/t^3$，再用计数包络。积分 $\int_H^\infty(\log t)/t^2\,dt=(\log H+1)/H$、$\int_H^\infty t^{-2}dt=1/H$ 与 $\int_H^\infty t^{-3}dt=1/(2H^2)$ 给出 $U_H$。减项 $\mathcal N(H)$ 保留了实际有限计数；高度恰为 $H$ 的零点已计入有限部分，不在尾项中。在有效包络下 $U_H\ge0$，即使 $C-\mathcal N(H)<0$。

这个尾项可以压到任意给定的 $\eta>0$ 以下。一个保守的明确条件是

$$
H\ge\max\left\{H_0,\left(\frac{24A}{\eta}\right)^2,
 \frac{12B}{\eta},\sqrt{\frac{6C}{\eta}}\right\}
\quad\Longrightarrow\quad \overline U_H\le\eta.
$$

这里用到 $\log H+1\le2\sqrt H$（$H\ge1$），将 $\overline U_H$ 的三项分别上界为 $8A/\sqrt H$、$4B/H$、$2C/H^2$，每项至多 $\eta/3$。此条件只控制线性重数尾项，不控制平方重数尾项。

**与有限尺度证书比较。** 使用[配套卷的混合深度 Burnol 证书](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-math/zh/appendix-b.md#rem-om-appb-hilbert-multiplicity)，保留同一全空间中的实际湮灭关系。取共轭封闭的有限非空零点族 $F\subseteq\{\rho:14\le|\operatorname{Im}\rho|\le H\}$，选择 $n_\rho\in\{1,2\}$ 且 $n_\rho\le m_\rho$、$n_{\bar\rho}=n_\rho$；令

$$
\begin{aligned}
\mathcal B_F&=\sum_{\rho\in F}\frac{n_\rho}{|\rho|^2},\qquad
\mathcal P_F=\sum_{\rho\in F}\frac{n_\rho(n_\rho-1)}{|\rho|^2},\quad K=\mathcal B_F+\mathcal P_F,\\
\delta_H&=\sum_{|\operatorname{Im}\rho|\le H}\frac{m_\rho}{|\rho|^2}-\mathcal B_F\ge0,\qquad
J=\frac{\chi\pi K}{\Delta}+\mathcal E.
\end{aligned}
$$

$\Delta>0$ 是所选有符号高度的最小间距，$\mathcal E,\mathcal T\ge0$ 沿用该证书的完整 Gram 与截断预算。一般取 $\chi=11$；深度全为 $1$ 或全为 $2$ 时可分别降为 $2$ 或 $10$。$\delta_H$ 包含遗漏的低零点及实际重数超出所选深度的亏额；仅在全部低零点均已选入且 $n_\rho=m_\rho\in\{1,2\}$ 时为零。恒等式 $C_{\mathrm{Li}}=\mathcal B_F+\delta_H+\mathcal R(H)$ 与配套证书给出

$$
Q_L:=L\operatorname{dist}(g,V_L)^2
\ge C_{\mathrm{Li}}+\mathcal P_F-\delta_H-U_H
 -\frac JL-2\mathcal T e^{-5L/2}\qquad(L\ge1).
$$

若 $\sigma:=\mathcal P_F-\delta_H-U_H>0$，则

$$
L\ge\max\left\{1,\frac{4J}{\sigma},
 \frac25\log\max\left\{1,\frac{8\mathcal T}{\sigma}\right\}\right\}
\quad\Longrightarrow\quad Q_L\ge C_{\mathrm{Li}}+\frac\sigma2.
$$

两项有限尺度损失各至多 $\sigma/4$，该写法也涵盖 $\mathcal T=0$。因此，只有对**同一距离**给出严格低于 $C_{\mathrm{Li}}+\sigma/2$ 的上界，才能排除这一重数配置；这里尚未提供该算术上界。低零点或重数亏额也不能藏入高零点尾项。这些都是手工推导，未另经 Lean 核验，单零点问题仍开放。
:::

::: {.problem #prob-appm-nyman-first-li-subsequence-rate title="达到第一 Li 质量的试探子序列"}
在不调用冻结定理 [@conj-riemann-hypothesis]、也不预设 $\zeta'(\rho)\ne0$ 或以此为前提的负导数矩估计的条件下，构造 $N_j\to\infty$、$v_j\in V_{N_j}$ 及全空间误差上界 $U_j$，使 $\liminf_jU_j\log N_j\le C_{\mathrm{Li}}$。这已足以由 [@rem-appm-burnol-li-multiplicity-penalty] 同时推出 RH 定位与单零点猜想，却弱于证明全部尺寸上的精确渐近律 $d_N^2\sim C_{\mathrm{Li}}/\log N$；本书没有给出这一构造。
:::

其余窗口与谱扰动的技术证明按所处理的算术对象组织：

- [M.1 幂次采样、窗口质量与辅助素数](ch34-s28-s03-s01-sampling-windows.md)
- [M.2 Möbius 截断与零点谱恢复](ch34-s28-s03-s02-mobius-and-spectra.md)
- [M.3 Mangoldt 临界差额与特征窗口](ch34-s28-s03-s03-mangoldt-and-characters.md)
- [M.4 晚期窗口质量、簇值与谱误差](ch34-s28-s03-s04-late-window-clusters.md)
- [M.5 Nyman 投影配平与有理证书](appendix-m-nyman-gram-certificates.md)
