# Nyman 重数权重的恢复与取样 {#sec-appm-nyman-multiplicity-sampling}

沿用[附录 M 的截断与 Poisson 能量记号](appendix-m.md)。这里固定 Poisson 尺度，研究连续权重所得系数中保留了哪些重数信息。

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

**正深度向锚点收缩时的噪声放大。** 固定 $M\ge2$ 和两两不同的 $z_1,\ldots,z_{M-1}\in(0,1]$。取锚点 $k_0=0$，其余采样位置由 $r_i=t z_i$ 确定，其中 $0<t\le1$。记 $L(t)$ 为从实权重向量到 $M$ 个原始读数的线性映射。令 $\beta_i=(z_i^2\prod_{h\ne i}(z_i-z_h))^{-1}$，乘积遍及其他正节点。当 $t\downarrow0$ 时，缩放逆算子 $t^M L(t)^{-1}$ 收敛到秩一映射

$$
R(a)_m=\frac{(-1)^{m+1}\binom{M}{m}}{I_M}
\sum_{i=1}^{M-1}\beta_i(a_0-a_i),\qquad 1\le m\le M.
$$

证明在 $0,z_1,\ldots,z_{M-1}$ 处插值多项式 $\sum_{j=1}^M I_jt^jf_j X^{j-1}$。锚点的值是 $t a_0/4$，正节点处的值是 $(a_0-a_i)/((1+k_i)z_i)$。将恢复的权重乘以 $t^M$ 后，较低阶的轮廓系数贡献趋于零，只留下最高阶差商。[缩放逆算子的极限](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingStability.scaled_inverse_tendsto) · [极限的秩](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingStability.limitingMatrix_rank)

读数和权重空间均取最大范数时，任意带符号读数误差的最坏放大率满足

$$
\lim_{t\downarrow0}t^M\|L(t)^{-1}\|_{\infty\to\infty}
=\frac{\binom{M}{\lfloor M/2\rfloor}}{I_M}
\left(\left|\sum_i\beta_i\right|+\sum_i|\beta_i|\right)>0.
$$

括号内第一项来自锚点的读数误差。$M=2$ 时，代入 $I_2=\pi/2$ 与 $\beta_1=1/z_1^2$，该常数等于 $8/(\pi z_1^2)$。这里固定重数上界 $M$ 与深度比例，并在原始系数读数上衡量误差。[误差放大的精确常数](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingStability.inverse_norm_tendsto)

**怎样选择深度比例。** 在一个锚点与 $M-1$ 个两两不同的正深度比例 $z_i\in(0,1]$ 所组成的取样方案中，放大率的最小首项常数是

$$
\frac{\binom{M}{\lfloor M/2\rfloor}}{I_M}\,2^{M-1}(1+\cos(\pi/M))^M.
$$

设 $a=\cos((M-1)\pi/M)$，唯一的最优正比例集合为

$$
\left\{\frac{\cos(j\pi/M)-a}{1-a}:0\le j\le M-2\right\}.
$$

例如 $M=3$ 时选 $2/3$ 与 $1$，取样正深度为 $2t/3$ 与 $t$。这里给定支撑上界 $M$，各原始读数使用同一个绝对误差上界，并在固定比例的方案中最小化 $t\downarrow0$ 的极限。[最优锚定放大率](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredOptimalSampling.optimal_inverse_amplification)

取次数至多为 $M$ 且满足 $P'(0)=0$ 的多项式 $P$。在正节点插值 $(P(X)-P(0))/X^2$，读取 $X^{M-2}$ 的系数，得到 $[X^M]P=\sum_i\beta_i(P(z_i)-P(0))$。切比雪夫多项式 $P(X)=T_M(a+(1-a)X)$ 满足 $P'(0)=0$，在 $[0,1]$ 上取值于 $[-1,1]$，最高次系数为 $2^{M-1}(1-a)^M$。代入插值恒等式便给出放大因子的下界。取到等号要求每个正节点都满足 $|P(z_i)|=1$。这样的正节点恰有 $M-1$ 个，正是上面给出的集合。

在该集合中按递增顺序编号，$P(z_i)$ 与 $\beta_i$ 的符号均为 $(-1)^{M-1-i}$。为核对锚点符号，取 $Q(X)=\prod_i(z_i-X)$。多项式 $Q(X)(Q(0)-Q'(0)X)$ 的一次项为零，在锚点取正值，在每个正节点都为零。由 $Q'(0)<0$，其最高次系数的符号为 $(-1)^{M-1}$。再用同一插值恒等式，得 $-\sum_i\beta_i$ 与 $P(0)$ 也同为此符号。因此所有项同时取到绝对值上界。[切比雪夫三角公式](https://dlmf.nist.gov/18.5.E1)

**随尺度选择深度比例。** 对每个 $0<t\le1$，对可用比例取 $t^M\|L(t)^{-1}\|_{\infty\to\infty}$ 的下确界。当 $t\downarrow0$ 时，该下确界收敛到同一个首项常数。下界一致地适用，即使正深度比例相互靠近或趋于零。当重数上界为三时，可以进一步确定正尺度下最优比例的位置。[比例随尺度变化时的最优首项](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredOptimalSampling.bestAnchoredAmplification_tendsto)

为得下界，仍用同一个多项式 $P$，取原始读数扰动 $a_0=P(0)$ 和 $a_i=a_0-(1+k_i)(a_0-P(z_i)+t z_i a_0/4)$。锚点与正节点的插值数据于是来自同一个多项式 $(P(0)-P(X))/X+tP(0)/4$，与取样比例无关。因为 $P$ 的一次项为零，该多项式在零处的值为 $tP(0)/4$。由 $0\le k_i\le t z_i\le t$，读数的最大范数至多为 $1+3t$。缩放反演的中央坐标绝对值趋于上面的最优常数。用读数范数上界作除数，便得到在同一尺度上适用于所有取样比例的下界。固定的切比雪夫比例给出匹配的上极限。[多项式给出的一致下界](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingStability.eventually_lower_of_bounded_polynomial)

**正尺度下的三点最优设计。** 设重数上界为三，取样深度为 $0,tx,ty$，其中 $0<t\le1$ 且 $0<x<y\le1$。在原始读数上，反演误差放大率满足
$$
\pi t^3\|L_{x,y}(t)^{-1}\|_{\infty\to\infty}
=
\frac{(8-2ty)(1+\sqrt{1-tx})}{x^2(y-x)}
+\frac{-2t+t^2(x+y)/2}{xy}.
$$
重数二的权重所对应的绝对行和给出这个范数。对归一化读数作二次插值，代入 $I_2=\pi/2$ 与 $I_3=3\pi/8$，即可写出反演的三行。两个积分矩来自 $j\ge1$ 时的递推 $2jI_{j+1}=(2j-1)I_j$。[三点反演范数](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingStability.three_anchored_inverse_norm) · [柯西矩递推](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredMultiplicitySamples.moment_succ_recurrence)

固定 $x/y$ 时，增大 $y$ 会严格降低上式。取 $y=1$ 后，上式以 $4/[x^2(1-x)]$ 为下界。这个下界把搜索范围缩到 $(0,1)$ 内的一个闭区间，连续性保证最小值能取得。放大率在 $x\le2/3$ 的可行区间严格下降，并在 $x=2/3$ 具有负导数。因此在给定范围的每个正尺度上，任何最优设计都满足 $y=1$ 与 $x>2/3$。[正尺度下的三点最优设计](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredOptimalSampling.optimal_three_anchored_ratios)

**最优设计的唯一性与误差界。** 取 $y=1$，记 $s=\sqrt{1-tx}$。从上式左侧的缩放放大率减去 $t^2/2$，再除以正数 $8-2t$，得到下式。
$$
\frac{1}{x^2} + \frac{1-t/4}{x} + \frac{1}{1-x}
+ \frac{t}{x^2s} + \frac{1-t}{x^2(1-x)s}.
$$
前三个倒数项减去系数分别为 $3$、$1-t/4$ 和 $1$ 的二次项后仍为凸函数。后两项分别把正仿射因子负对数的非负线性组合取指数，再乘以非负系数，因而也为凸函数。严格凸性和 $y=1$ 上最小值的可达性给出唯一最优设计 $(x_t,1)$。[严格凸性与唯一最优设计](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingUniqueness.three_anchored_unique_optimum) 记上文缩放后的反演范数为 $C(t,x,y)$。将尺度 $t$ 与尺度 $1$ 的归一化代价之差有理化后，其中一项的对数具有至少为 $8$ 的强凸参数。该项的值至少为 $2$，所以取指数后、乘以 $1-t$ 之前，强凸参数至少为 $16$。在 $t=1$ 处，从归一化代价中减去 $64r^2$，清除二阶导数中的正分母，符号由 $\sqrt{1-r}$ 的多项式决定。四个子区间上的 Bernstein 系数均非负。尺度比较给出 $y^3 C(t,x,y)\ge C(t,x_t,1)+(64+8(1-t))(8-2t)(x/y-x_t)^2$。因此，代价差同时约束外深度惩罚 $(1-y^3)C(t,x,y)$ 与加权内外比例误差平方之和。此界适用于共用绝对误差上界、重数上界为三、$0<t\le1$ 和 $0<x<y\le1$ 的模型。[随尺度变化的二次代价界](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingUniqueness.three_design_scale_dependent_quadratic_gap) 在尺度 $t=1$、外比例 $y=1$ 时，合法内比例 $r=369/625$ 满足 $C(1,r,1)<C(1,x_1,1)+69(8-2)(r-x_1)^2$。[端点反例](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingUniqueness.endpoint_coefficient_69_fails) 在端点 $t=y=1$，令 $F(r)=(C(1,r,1)-1/2)/6$、$a=x_1$。差商 $Q_a(r)=(F(r)-F(a))/(r-a)^2$ 在 $a$ 处连续延拓为 $F^{\prime\prime}(a)/2$。差商严格凸，且在 $0<b<1491/2116<a$ 处取得唯一最小值 $k=Q_a(b)\in[64,69)$。[端点差商的最小值](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingEndpointQuotient.endpoint_gap_quotient_unique) **手工推导。** 因此，对 $0<r<1$ 有 $C(1,r,1)\ge C(1,a,1)+6k(r-a)^2$，等号恰在 $r=a$ 或 $r=b$ 时成立。在 $a$ 处距离平方为零。当 $r\ne a$ 时，等号等价于 $Q_a(r)=k$，这只在 $b$ 处成立。当 $t\le3/8$ 时，系数 $64+8(1-t)$ 至少为 $69$。更一般地，当 $t\le 1-(k-64)/8$ 时，该系数至少为 $k$。对每个 $0<t\le1$，令 $F_t(r)=(C(t,r,1)-t^2/2)/(8-2t)$、$a_t=x_t$。差商 $Q_t(r)=(F_t(r)-F_t(a_t))/(r-a_t)^2$ 在 $a_t$ 处延拓为 $F_t^{\prime\prime}(a_t)/2$，在 $(0,1)$ 上严格凸，且在该区间的唯一一点取得最小值。[逐尺度的唯一最小值](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingEndpointQuotient.scale_gap_quotient_unique) **手工推导。** 最小值 $k_t=\min Q_t$ 是该尺度的最佳归一化系数。由外深度比较，这个界适用于所有合法设计。当 $y=1$ 时，原代价差为 $(8-2t)(F_t(r)-F_t(a_t))$，因此任何更大的系数都会在某个 $Q_t(r)$ 小于它的比例处失效。若最小值在 $r=a_t$ 处取得，连续性给出满足这一条件且 $r\ne a_t$ 的比例。对每个这样的尺度，$Q_t$ 在 $[2/3,1)$ 上严格递增，而原代价的最优比例满足 $a_t>2/3$，故差商的最小点必在 $a_t$ 左侧。把 $r=2/3$ 处归一化代价三阶导数的正号传到右侧，再应用泰勒积分余项，便得到上述递增性。[差商最小点的位置](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingEndpointQuotient.scale_gap_quotient_minimizer_left) 对所有 $0<t\le1$ 和 $0<r<1$，延拓差商满足 $Q_t''(r)=\int_0^1 s^2(1-s)F_t^{(4)}(a_t+s(r-a_t))\,ds>0$。锚点 $a_t$ 的驻点条件消去差商的一阶项。泰勒积分余项给出权重 $1-s$，对 $r$ 求导两次再乘上 $s^2$。当 $r$ 在任一固定内点比例的邻域内变化时，积分中的各个比例始终落在 $(0,1)$ 的一个紧子区间。对角线上因此有 $Q_t''(a_t)=F_t^{(4)}(a_t)/12$。这一严格正曲率也适用于实际的差商最优比例 $b_t$。[延拓差商的严格正曲率](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/PositiveScaleCurvature.gap_quotient_curvature) 记 $b_t$ 为 $Q_t$ 的最优比例。路径 $t\mapsto a_t$ 和 $t\mapsto b_t$ 都可在 $t=1$ 附近作 $C^1$ 延拓，并在邻近 $1$ 的允许尺度上与原最优比例一致。写 $F(t,r)=F_t(r)$，对成本的驻点方程求导得 $a'_1=-F_{rt}(1,a_1)/F_{rr}(1,a_1)$。与对角线处的商值比较可得 $F_{rr}(1,a_1)\ge 2k_1\ge128$。在 $b_1$ 处，有理区间夹逼给出 $F_{rr}(1,b_1)>138$。商的驻点方程分子为 $F_r(t,b)(b-a)-2(F(t,b)-F(t,a))$，它在驻点处对 $b$ 的偏导为 $(b-a)(F_{rr}(t,b)-2k_t)$。在 $t=1$ 时，$k_1<69$ 且 $b_1<a_1$，所以该偏导非零。隐函数定理给出两个局部分支，严格凸性将它们识别为原最优解。[单位尺度的光滑最优解路径](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingOptimizerPaths.scale_optimizer_paths_at_one) 令 $k_t=Q_t(b_t)$、$d=a_1-b_1>0$。对最优值求导时，差商的驻点条件消去了含 $b'_1$ 的项。左导数等于 $[\partial_t F(1,b_1)-\partial_t F(1,a_1)]/d^2-2k_1a'_1/d$。对最优比例和各导数项作精确有理夹逼，得到 $-42<k'_-(1)<-41$。因此在充分接近 $1$ 的允许尺度 $t<1$ 上，$k_t>k_1$。[锐利系数的左导数](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingUnitSlope.unit_gap_coefficient_left_derivative) 在整个正尺度区间 $(0,1]$ 上，可达的系数 $k_t$ 严格递减。[全正尺度上的严格递减](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingLowGapComparison.gap_strictAntiOn_all_positive) 低于 $3/4$ 的范围由相邻的 $306$ 个有理区间覆盖。经过零端的区间可从较小正尺度下方的一个正有理点起算，使比较始终在原模型的正尺度内进行。有理区间证书夹住每段上的两个实际最优比例，并控制固定测试比例时差商对尺度的导数。比较同一段上的两个尺度时，把较早尺度的商最优比例用作较晚尺度的测试比例。逐段比较在共有端点处接合，低段在 $99/100$ 处接上高段。[从四分之三到单位尺度的严格递减](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingIntermediateGapComparison.gap_strictAntiOn_from_three_quarters) 在较窄的区间 $9999/10000\le t\le1$ 上，固定较早尺度的商最优比例可得到更强的导数上界 $-3.85$。[显式区间上的严格比较](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingNearUnitComparison.near_unit_gap_strict_comparison) 当 $t\downarrow0$ 时，成本最优比例 $a_t$ 趋于 $2/3$，差商最优比例 $b_t$ 趋于 $1/\sqrt{3}$，而 $k_t$ 趋于 $81/2+27\sqrt{3}$。证明用极限目标函数的严格值比较和正尺度上的凸性夹住两个移动的最优点。零端只用归一化代价的解析延拓，反演模型始终取正尺度。[两个最优点与锐利系数的右极限](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingZeroGap.optimizer_limits_at_zero) 差商最优比例满足 $b_t=1/\sqrt3+((2\sqrt3-3)/81)t+o(t)$。两个极限比例分离，因此充分小的正尺度上可以用非对角差商的驻点方程。将方程在零尺度的部分分解出 $b_t-1/\sqrt3$，余下因子在极限处非零。 [差商最优比例的精确右斜率](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/QuotientMinimizerSlope.quotient_minimizer_right_slope) **手工推导。** 由严格递减性，每个正尺度的 $k_t$ 都小于其在半尺度 $t/2$ 的值，因此这个右极限是正尺度系数的上确界。 当 $t\downarrow0$ 时，系数的一阶展开为 $k_t=81/2+27\sqrt{3}-(39/8+(17/4)\sqrt{3})t+o(t)$。在移动最优点 $b_t$ 和固定比例 $1/\sqrt{3}$ 处比较差商，得到夹住最小值的相同一阶变化率。[锐利系数的精确右导数](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/ZeroScaleSlope.gap_coefficient_right_slope) 把成本最优比例的二阶位移和差商最优比例的一阶位移代回分离后的差商，得到 $k_t=k_0+Lt-(1373/1152+(101/144)\sqrt{3})t^2+o(t^2)$，其中 $k_0$ 与 $L$ 分别为上述右极限和右导数。 [锐利系数的精确二阶项](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/ZeroScaleQuadratic.gap_coefficient_right_quadratic) 两个最优比例与可达系数在零点有收敛的实泰勒级数。存在零点实解析的函数 $A,B,K$，其零点值依次为 $2/3$、$1/\sqrt3$ 与 $81/2+27\sqrt3$。对每个充分小的正尺度，$(A(t),B(t))$ 是唯一一对内点比例，使第二个比例最小化以第一个比例为锚点的延拓差商，达到的最小值为 $K(t)$。差商取得有限最小值，给出在锚点取等号的成本二次下界。在锚点求导可知它是严格凸成本的驻点。零尺度的成本与差商在各自最小点的曲率分别为 $729/4$ 和 $243(2+\sqrt3)$。由此得到两个解析隐函数，再由实际最优比例的收敛确定这两个分支。两个极限比例分离，保证零点邻域内差商的分母非零。泰勒级数描述的是沿正尺度趋于零的局部行为，反演模型的范围为 $0<t\le1$。[零尺度的解析最优路径](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/ZeroScaleAnalytic.optimizer_analytic_at_zero) 对每个基准尺度 $t_0\in(0,1]$，两个最优比例和可达系数在 $t_0$ 的开邻域内分别有实解析延拓，并在邻域与采样尺度的交集上取原值。统一差距下界和对角差商值给出 $F_{t_0}^{\prime\prime}(a_{t_0})\ge128$。差商在 $b_{t_0}$ 处的曲率为正，且 $b_{t_0}<a_{t_0}$。由此得到两个驻点方程对比例的导数均非零。解析隐函数定理给出局部分支，严格凸性将其确定为实际最优比例。两个分支分离，沿分支计算的可达差商也是实解析函数。在 $t_0=1$ 时，邻域穿过 $1$，最优解释适用于 $0<t\le1$。[正尺度的解析最优路径](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/PositiveScaleAnalytic.optimizer_analytic_at_positive) 在每个内部尺度 $0<t<1$，可达系数满足 $k'_t<0$。把差商的比例固定为基准尺度 $t$ 处的最小点 $b_t$，成本锚点 $a_u$ 随尺度 $u$ 变化。所得 $G(u)=Q_u(b_t)$ 是 $k_u$ 的上界，并在 $u=t$ 处与其相等。解析性和两比例严格分离保证可微，故由 $G(u)-k_u$ 在接触点取局部最小可得 $G'(t)=k'_t$。有理证书在包含 $t$ 的非退化闭尺度区间上给出 $G$ 的负导数。即使 $t$ 是区间拼接点，区间内导数也与通常导数一致。两条路径只需在求导尺度附近分别取对应的最小点。结论适用于三个带锚读数、共同绝对误差界以及重数上限为三的原采样模型。[可达系数的严格负导数](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/NegativeGapDerivative.attained_gap_deriv_neg) **尺度曲率严格为负。** 在相同的邻域最小化条件下，每个内部尺度 $0<t<1$ 的可达系数都满足 $k''_t\le-10^{-9}$。固定比例得到的差商 $G(u)=Q_u(b_t)$ 从上方与 $k_u$ 在 $u=t$ 处相接。两者均二次可微，因而 $k''_t\le G''(t)$。移动锚点的驻点方程和商法则将 $(a_t-b_t)^2G''(t)$ 表示为成本和各阶偏导数的组合。将覆盖尺度、锚点和差商最小点的 562 个有理盒细分为闭子盒，再用向外舍入的有理界验证该表达式处处不超过 $-10^{-9}$。由于 $0<a_t-b_t<1$，同一上界也适用于 $G''(t)$。结论适用于所有内部尺度的通常二阶导数，包括证书区间的拼接点。[可达系数的严格负二阶导数](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/NegativeGapCurvature.attained_gap_deriv2_neg) **最佳统一系数。** 每个 $0<t<1$ 上取得的系数都满足 $k_t>k_1$。当 $0<t\le3/4$ 时，两段 Bernstein 证书给出 $F_{3/4}''(r)\ge138$，其中 $0<r<1$。有理化后的尺度差 $F_t-F_{3/4}$ 为凸函数，因而这些尺度的二次差商至少为 $69$，而 $k_1<69$。区间 $[3/4,1]$ 上的严格递减给出其余尺度的比较。[单位尺度唯一取得最小系数](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingGlobalGapMinimum.gap_strictly_minimized_at_unit_scale) 对于共用同一绝对误差上界、重数上限为三的三个带锚读数，使 $C(t,a_t,1)+K(8-2t)(x/y-a_t)^2\le y^3 C(t,x,y)$ 对所有 $0<t\le1$ 和 $0<x<y\le1$ 成立的最大常数是 $K=k_1$。固定比例的外深度比较与 $k_1\le k_t$ 给出这个界。取 $t=y=1$、$x=b_1<a_1$ 时达到等号，且位移平方为正，因此任何更大的 $K$ 都会失效。[原始代价的最佳统一下界](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingGlobalGapMinimum.sharp_uniform_three_design_quadratic_gap)

**如何确定最优内比例。** 对三个原始读数共用同一绝对误差上界的设计，设 $x_t$ 为尺度 $0<t\le1$ 的唯一最优内比例。有 $2/3<x_t<5/7$。对任意试验比例 $r\in[2/3,5/7]$，令 $u=1-r$、$A=u^2-10u+4$，并定义

$$
S(r)=\frac{4u}{A+\sqrt{A^2-8u^3}},\qquad T(r)=\frac{1-S(r)^2}{r}.
$$

$r<x_t$ 当且仅当 $T(r)<t$，而 $r=x_t$ 当且仅当 $T(r)=t$。设 $s=\sqrt{1-tr}$，归一化代价的导数与 $As-2u-u^2s^2$ 同号。此二次式在 $[0,1]$ 中的根是 $S(r)$，严格凸性把导数的符号和零点对应到最优比例。由此可以用二分法把 $x_t$ 夹在任意给定精度的区间内。若 $0<v<t\le1$，则 $T(x_v)=v<t$，故 $x_v<x_t$。[最优内比例的精确阈值](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingRatioThreshold.original_cost_threshold) · [严格单调性](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingScaleOrder.three_anchored_optima_strictly_ordered) 单位尺度的位移 $q(t)=(x_t-2/3)/t$ 在 $(0,1]$ 上严格递增，在零处的右极限是 $5/324$。因此每个允许的正尺度都满足 $x_t>2/3+(5/324)t$，而 $5/324$ 是一致线性下界的最大系数。在最优比例处，用驻点多项式在 $s=1$ 的值减去它在驻点的值，再将 $1-s$ 有理化，得到 $q(t)=x_t(4-10u-u^2s)/[12(1+s)]$，其中 $u=1-x_t$，$s=\sqrt{1-tx_t}$。随尺度增加，分子增加，正分母减小。$q$ 的一致有界性给出 $x_t\to2/3$，代入 $q$ 的表达式即得极限。[最优比例的锐利位移界](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingSlope.original_minimizer_sharp_slope) 记 $Q(t)=[x_t-2/3-(5/324)t]/t^2$ 为减去锐利线性项后的归一化位移。令 $d=x_t-2/3$、$s=\sqrt{1-tx_t}$。将斜率公式与它在 $s=1$ 的值比较，再用 $(1-s)/t=x_t/(1+s)$，得到 $Q(t)=[23/72+d(10-d)/24]q(t)+x_t^2(x_t^2+8x_t-5)/[24(1+s)^2]$。两项在 $(0,1]$ 上均递增。第一项利用 $d>0$ 及 $q$ 严格递增，第二项利用 $x_t$ 递增而 $s$ 递减。令 $t\to0^+$，得 $Q(t)\to199/23328$。因此每个允许的尺度都满足 $x_t>2/3+(5/324)t+(199/23328)t^2$，右极限排除了更大的统一二次系数。此界适用于原逆范数、三个读数共用绝对容差及重数上界为三的模型。 [最优比例的锐利二次位移界](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingQuadratic.original_minimizer_sharp_quadratic) 再减去锐利二次项，所得商 $R(t)=[x_t-2/3-(5/324)t-(199/23328)t^2]/t^3$ 也在 $(0,1]$ 上严格递增，零处右极限为 $24479/5038848$。因此每个允许的尺度都满足 $x_t>2/3+(5/324)t+(199/23328)t^2+(24479/5038848)t^3$，且固定前面三项时，$24479/5038848$ 是一致三次下界的最大系数。比较时在精确斜率公式的分子中保留因子 $(10-d)x_t$，由此证明乘积 $(10-d)q(t)^2$ 递增。此界适用于原逆范数、三个读数共用绝对容差及重数上界为三的模型。 [最优比例的锐利三次位移界](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingCubic.original_minimizer_sharp_cubic)

同一组三点也可以有不同的读数精度。分别用 $\alpha,\beta,\gamma$ 约束深度 $0,tx,ty$ 处原始读数的绝对误差。让误差向量遍历这三个区间的笛卡尔积，考察线性反演后每个权重的绝对误差。下式给出其中的最大值，乘上了归一化因子 $\pi t^3$。

$$
\pi t^3\bigl\|L_{x,y}(t)^{-1}\operatorname{diag}(\alpha,\beta,\gamma)\bigr\|_{\infty\to\infty}.
$$

这里使用确定性的读数误差上界。关于带有界观测误差的最优恢复，可参见 Ettehad 与 Foucart 的工作。[原文](https://arxiv.org/abs/2004.00192)

::: {.theorem #thm-app-m-nyman-weighted-outer-endpoint title="不等容差下的最优外深度" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingWeightedOuter.weighted_outer_endpoint_criterion"}
设重数上界为三，$\alpha,\gamma\ge0$ 且 $\beta>0$。对每个 $0<t\le1$，上式在 $0<x<y\le1$ 上能取得最小值。每个尺度上的每个最优设计都取 $y=1$，当且仅当 $\alpha\le\gamma$。若 $\gamma<\alpha$，则在 $t=1$ 时每个最优设计均有 $y<1$。
:::

::: proof
乘上对角矩阵以后，重数二的权重所对应的那一行，在各列上的绝对值仍最大。其内侧读数项给出下界 $3\beta/[x^2(y-x)]$，使得寻找最小值时可将 $x$ 和 $y-x$ 都限制在远离零的闭集上。代价连续，因此能取到最小值。

若 $\alpha\le\gamma$，固定 $x/y$ 并增大 $y$。将根式差有理化后，绝对行和乘以 $y^3$ 严格下降，乘回 $y^{-3}$ 时代价也严格下降。若 $\gamma<\alpha$，在 $t=1$ 固定 $x$，并将端点 $y=1$ 移到 $1-s^2$。代价变化中与 $s$ 成正比的项系数为负，足够小的 $s>0$ 使该项压过二阶余项。完整证明由 Lean 内核检查。
:::

外侧容差比锚点容差更紧时，尺度一的最优点在内部。低尺度下还有一个统一的端点结论，可以直接与等容差设计比较。

::: {.theorem #thm-app-m-nyman-weighted-outer-early-scale title="低尺度下的最优外端点" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingWeightedOuter.weighted_outer_early_scale"}
沿用三点线性反演的确定性误差模型，设 $\alpha,\gamma\ge0$ 且 $\beta>0$。若 $0<t\le1/2$，那么每个满足 $0<x<y<1$ 的设计，改用 $(x/y,1)$ 都会严格降低代价。因此在 $0<x<y\le1$ 上，每个最优设计均取 $y=1$。
:::

::: proof
固定 $r=x/y$，把代价写成一个分子除以 $(1-r)y^3$。分子随实际外深度 $ty$ 变化，分成锚点项、内侧读数项和外侧读数项。把锚点容差置零，已有的径向比较控制后两项。对锚点项的根式差作有理化。只要两次比较的外深度都至多为 $1/2$，两个倒数根式和之差便有与 $1-r$ 成正比的一致上界。这个上界控制了锚点项的下降，因此保留整个代价的不等式。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-app-m-nyman-weighted-outer-transition title="最优设计的唯一性与外深度转折" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingWeightedTransition.weighted_outer_unique_transition"}
在同一三点反演问题中，设 $\alpha,\gamma\ge0$ 且 $\beta>0$。对每个 $0<t\le1$，代价在 $0<x<y\le1$ 上有唯一的最优设计。记 $v_*$ 为尺度 $1$ 的最优设计的实际外深度。则尺度 $t$ 的最优设计的实际外深度满足
$$
ty=\min(t,v_*).
$$
:::

::: proof
对两个实际正深度分别作代换 $tx=a(2-a)$、$ty=b(2-b)$，得到 $0<a<b\le1$。节点间距分解为 $(b-a)(2-a-b)$。去掉各固定尺度共有的正因子 $t^3$ 后，代价的各项是非负容差乘以正的商。各商的对数都是凸函数。内侧读数项的分母同时含 $a$ 和 $b-a$。两个不同的设计之间，至少有一个因子的值发生变化。该因子的负对数在线段上给出严格凸性不等式。$\beta>0$ 保证总代价也严格凸。

尺度上限在新坐标中只约束 $b$ 的上界。如果尺度 $1$ 的最优点满足这个上界，它仍是唯一的最优点。如果它超过上界，严格低于上界的任一候选点都能沿直线朝尺度 $1$ 的最优点移动到上界，并严格降低代价。因而最优外深度等于可用深度和 $v_*$ 中较小者。完整证明由 Lean 内核检查。
:::

当 $\alpha\le\gamma$ 时，$v_*=1$。当 $\gamma<\alpha$ 时，半尺度定理和尺度 $1$ 的端点排除共同给出 $1/2\le v_*<1$。此时直到 $t=v_*$，最优外深度都取允许的最大值。再增大 $t$，最优采样的两个实际深度都保持在尺度 $1$ 的最优设计。在容差相等的边界附近，固定锚读数容差 $\alpha>0$ 和内读数容差 $\beta>0$，记 $\delta=\alpha-\gamma>0$。设 $(x_\delta,v_\delta)$ 为尺度 $1$ 的最优设计，并记 $x_0$ 为 $\delta=0$ 时的最优内深度。令 $A_0=(\alpha+\beta)(1+\sqrt{1-x_0})/(2x_0^2)-\alpha/(4x_0)$，则 $C=(1-x_0)/(4A_0+\alpha(2-x_0))>0$。当 $\delta\downarrow0$ 时，$\sqrt{1-v_\delta}/\delta\to C$，因而 $1-v_\delta=C^2\delta^2+o(\delta^2)$。正的内读数容差把最优设计统一限制在远离内深度为零和节点碰撞的紧集内。最优设计收敛到容差相等时的唯一最优点。对外坐标 $\sqrt{1-v_\delta}$ 求导并利用驻点方程，得到上述系数。[外深度亏损的二次渐近](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTransitionQuadratic.weighted_outer_quadratic_gap) 一般容差下 $v_*$ 的显式公式仍待确定。

在带符号的外坐标下，同一个尺度 $1$ 的最优设计可作实解析延拓。固定正容差 $\alpha,\beta$，在 $\delta=0$ 的邻域内存在实解析函数 $X,Q$，满足 $X(0)=x_0$、$Q(0)=0$。对所有充分小的 $\delta>0$，区域 $0<x<v\le1$ 上的唯一最优点满足 $x_\delta=X(\delta)$、$\sqrt{1-v_\delta}=Q(\delta)$。阈值处的带符号代价关于外坐标为偶函数，因此内驻点方程对外坐标的偏导为零。外驻点方程沿内坐标轴恒为零。其余两个偏导均严格为正，最优设计对阈值处最优点的收敛使解析隐函数分支与正侧的实际最优解一致。当 $\gamma\ge\alpha$ 时，实际最优外深度仍为 $1$。[解析最优分支](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTransitionAnalytic.weighted_optimizer_root_analytic) 令 $\delta=\alpha-\gamma$ 在零的两侧变化，实际最优内深度在阈值附近连续可微。记 $H_{xx}$ 为基准代价在 $(x_0,1)$ 处固定外深度后对 $x$ 的二阶导数，则对 $\delta$ 求导可得 $x'_0=3/((1-x_0)^2H_{xx})>0$。当 $\delta\le0$ 时，端点代价关于内深度严格凸，因此局部解析驻点给出实际最优内深度。阈值处内驻点方程对外坐标的偏导为零，所以两侧分支的一阶导数相同。[跨阈值的内深度导数](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTransitionInnerThreshold.weighted_inner_threshold_contDiff) 实际最优外深度在零附近也连续可微，且 $v'(0)=0$。其一阶导数在零处的左、右导数分别为 $0$ 和 $-2C^2$，因此 $v''(0)$ 不存在。左侧的 $v$ 为常数，右侧有 $v=1-Q^2$，其中 $Q(0)=0$ 且 $Q'(0)=C$。[外深度的单侧二阶导数](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTransitionOuterRegularity.weighted_outer_depth_sharp_regularity) 内深度的一阶导数在零处也有两个单侧导数，右值减左值为 $C x'_0>0$，所以内深度在阈值处不存在双侧二阶导数。对右支的内驻点方程求二阶导数时，带符号外根贡献 $-3C/(1-x_0)^2$。两侧内深度的一阶导数相同，其余链式法则项相消，得到 $H_{xx}(x''_+(0)-x''_-(0))=3C/(1-x_0)^2$。这一论证只使用阈值邻域内的最优设计。[内深度二阶导数的跳跃](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTransitionInnerCurvature.weighted_inner_depth_curvature_jump) 同一阈值也改变最优成本的曲率。记 $m(\delta)$ 为上述尺度 $1$ 的原加权成本在 $0<x<v\le1$ 上的最小值，取 $\delta=0$ 附近的一段区间，令 $s=1-x_0$、$D=4A_0+\alpha(2-x_0)$。以外深度固定在 $1$ 时的基准内深度曲率 $H_{xx}$ 表示，$m$ 在零附近连续可微，$m'(0)=-(4-x_0)/s$。$m'$ 在零处的左导数为 $L=-9/(s^4H_{xx})$，右导数为 $R=L-(4-x_0)/D$，且 $R<L<0$，所以 $m$ 在阈值处没有二阶导数。固定当前最优设计来改变容差，其成本曲线从上方与最优值曲线相切。这给出最优值的一阶导数，再沿两条最优分支求导。内深度斜率在两侧相同，右侧外坐标的斜率 $s/D$ 产生额外的负项。[最优成本的单侧曲率](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTransitionAttainedValue.weighted_attained_value_curvature)

尺度与容差同时变化时，外深度上限也随之移动。把深度换成 $(tx,tv)$ 后，除以 $t^3$ 的原成本成为外深度受限于 $t$ 的尺度 $1$ 成本。因此可以直接比较有外深度上限和原尺度 $1$ 的最小值。

::: {.theorem #thm-nyman-weighted-moving-scale-penalty title="移动尺度上限的联合成本增量" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedMovingScalePenalty.weighted_moving_scale_penalty"}
固定正容差 $\alpha,\beta$，令 $m_t(\delta)$ 为 $\gamma=\alpha-\delta$ 时原加权成本在 $0<x<v\le1$ 上的最小值。沿 $0<t\le1$、$\delta\le\alpha$ 令 $(t,\delta)\to(1,0)$。沿用基准内深度 $x_0$、$s=1-x_0$、$D=4A_0+\alpha(2-x_0)$ 和 $C=s/D$，记 $r=\sqrt{1-t}$、$K=(4-x_0)D/s^2$ 及 $z_+=\max(z,0)$。则

$$
\frac{m_t(\delta)}{t^3}-m_1(\delta)
 =\frac K2\bigl[(r-C\delta)_+^2-(-C\delta)_+^2\bigr]
   +o\bigl((r+|\delta|)^2\bigr).
$$
:::

给定外根后，在内深度上最小化。将两个切片的最优内深度互换，分别给成本差一个上界和一个下界。两界的二次项与混合项在基准处具有相同系数，配平方后得到上述表达式。$t=1$ 时两成本完全相等，$\delta=0$ 时首项为 $K(1-t)/2$。对 $\delta>0$，当 $r\le C\delta$ 时二阶项为零。精确截断由 $r$ 与尺度 $1$ 的实际外根 $\sqrt{1-v_\delta}$ 比较，只有 $r$ 严格大于该外根时，移动上限才增加成本。

**只取正样本时的奇偶差异。** 若 $M=1$ 或 $M$ 为偶数，$(0,1]$ 内任意 $M$ 个不同的取样参数都能确定全部实权重。若 $M\ge3$ 为奇数，则存在 $(0,1)$ 内的 $M$ 个不同参数，使两组不同的非负权重在所有这些点读数相同。后一结论允许总质量变化。[正样本唯一性](lean:D5/S3/Analytic/ShiftedXiPoisson/PositiveMultiplicitySamples.positive_samples_identify_of_even_or_one) · [奇数重数上界下的碰撞](lean:D5/S3/Analytic/ShiftedXiPoisson/PositiveMultiplicitySamples.positive_samples_collision_of_odd)

先按取样位置排序，读数随之同序排列。设 $r=4k/(1+k)^2$。用 $1+k=2/(1+\sqrt{1-r})$，可把正读数写成

$$
\frac{C(k)}{(1+k)r^2}=\pi f_1 H(r)-\sum_{j=2}^M f_j I_j r^{j-2},\qquad H(r)=\frac{(1+\sqrt{1-r})^2}{r^2}.
$$

已知 $M$ 时，右侧系数与权重一一对应。$M=1$ 时仅有正函数 $H$ 一列。$M\ge2$ 时，固定取样能确定全部权重，当且仅当 $H$ 的拉格朗日插值多项式的 $r^{M-1}$ 系数非零。该系数为零时，插值多项式次数至多为 $M-2$，于是各列线性相关。[正样本的秩判据](lean:D5/S3/Analytic/ShiftedXiPoisson/PositiveMultiplicitySamples.positive_samples_injective_iff) · [DLMF 中的差商公式](https://dlmf.nist.gov/3.3.E35)

$M$ 为偶数时，$H$ 的 $M-1$ 阶导数在 $(0,1)$ 内恒负。反复应用罗尔定理可知，次数至多 $M-2$ 的多项式无法在 $M$ 个互异深度处与 $H$ 重合。第一次使用罗尔定理只要求端点连续，所以允许 $k=1$。当 $M\ge3$ 为奇数时，该阶导数在深度零附近为正，在深度一附近为负。在两个区域各取一组严格递增的正深度，对两组深度逐项作线性插值，中间各组仍严格递增。插值多项式的 $M-1$ 次项系数连续变号，因此在某组互异深度上等于零。此时线性取样有非零核，取核向量的正部和负部便得到两组非负权重。

**三个取样点何时足够。** 当重数上界为三，令 $a<b<c$ 为三个不同参数 $k\in[0,1]$ 经 $t=k/(1+k)$ 得到的数。除以正因子 $1-t$ 并作可逆列变换后，取样矩阵每行可写成 $(1,t^2,t^3(1-t))$。行列式分解为
$
(b-a)(c-a)(c-b)\bigl[ab+ac+bc-(a+b)(a+c)(b+c)\bigr].
$
因此，方括号内非零恰是全部非负权重可由三个精确读数区分的条件。取原参数 $26/79,13/22,52/53$，则 $(a,b,c)=(26,39,52)/105$，方括号中的两个三元式同为 $4394/11025$。此时非零核向量的正部和负部给出两组不同的非负权重，三个读数相同，允许总质量变化。[三个取样点的判据](lean:D5/S3/Analytic/ShiftedXiPoisson/ThreeMultiplicitySamples.three_samples_distinguish_iff)

**给定三个取样点的最深处。** 用 $0<t<a<b\le1$ 表示三个深度 $r$，记 $D(a,b,t)$ 为 $H$ 在这三个深度的插值多项式的二次项系数。令 $y=(1-\sqrt{1-a})/2$，$z=(1-\sqrt{1-b})/2$。当 $t$ 从左侧趋向 $a$ 时，$D(a,b,t)$ 的极限与 $y+2z-2(y+z)^2$ 同号。固定 $a,b$ 后，系数随 $t$ 递减，且在 $t\to0^+$ 时趋于 $+\infty$。上述极限严格为负的充要条件是

$$
y>\frac{1-4z+\sqrt{1+8z}}4.
$$

超过阈值时，恰有一个 $t\in(0,a)$ 使 $D(a,b,t)=0$。等于或低于阈值时，整个 $0<t<a$ 内系数均严格为正。让 $a$ 在 $(0,b)$ 中变化，坐标 $y$ 恰好取遍 $(0,z)$。把 $y=z$ 代入判号多项式得到 $z(3-8z)$，它严格为负恰当且仅当 $b>15/16$。因此给定最深处，存在奇异三点网格恰当且仅当 $15/16<b\le1$。在 $b=15/16$ 时，每组合法网格的系数均为正。这个分类适用于三个互异正深度和重数上界为三的权重。[固定最深处的分类](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanVariableTailThreshold.fixed_last_depth_classification)

**平移奇数点取样网格。** 设 $M\ge3$ 为奇数，固定偏移 $0=u_0<\cdots<u_{M-1}<1$，记 $b=1-u_{M-1}$。当 $0<t\le b$ 时，各点深度为 $r_i=t+u_i$，对应的正取样参数为 $k_i=(1-\sqrt{1-r_i})/(1+\sqrt{1-r_i})$。把 $H(r)=(1+\sqrt{1-r})^2/r^2$ 在这些深度处作 Lagrange 插值，记 $r^{M-1}$ 的系数为 $D(t)$。$M$ 个精确读数能确定支撑在 $\{1,\ldots,M\}$ 上的任意实权重，当且仅当 $D(t)\ne0$。在零点处，非零核向量的正部与负部给出一对碰撞，允许总质量变化。[平移网格的分类](lean:D5/S3/Analytic/ShiftedXiPoisson/TranslatedSamplingCoefficient.translated_sampling_classification)

平移保持差商中的分母 $\prod_{j\ne i}(r_i-r_j)$ 不变。差商关于 $t$ 的导数是 $H'$ 在同一批节点处的差商，由差商中值公式，它等于 $H$ 在节点之间某一点的 $M$ 阶导数除以 $(M-1)!$，因此至多为 $-2M$。连续性使割线斜率上界延伸至 $t=b$。当 $t\to0^+$ 时，首个节点贡献正极点，其余项保持有限。于是 $D(b)>0$ 时没有奇异平移，$D(b)=0$ 时仅端点 $b$ 奇异，$D(b)<0$ 时 $(0,b)$ 中恰有一个奇异平移。若该平移量为 $c$，则在 $(0,b]$ 上有 $|D(t)|\ge2M|t-c|$。要把这个系数界转化为有噪声时的权重误差界，还需控制整个取样映射的逆。[差商与导数](https://dlmf.nist.gov/3.3.E36)

**固定尾部，只移动第一个节点。** 对奇数 $M\ge3$，固定 $0<r_1<\cdots<r_{M-1}\le1$，记 $D_{\mathrm{tail}}(t)$ 为 $H$ 在 $t,r_1,\ldots,r_{M-1}$ 上的插值多项式中 $r^{M-1}$ 的系数。对 $0<t<s<r_1$，有

$$
D_{\mathrm{tail}}(s)-D_{\mathrm{tail}}(t)\le -2(s-t).
$$

所以对每个固定尾部，至多有一个首点使网格奇异。有这样的首点 $c$ 时，任一允许的首点都满足 $|D_{\mathrm{tail}}(t)|\ge2|t-c|$。差商递推把左侧除以 $s-t$ 后识别为 $H$ 在 $t,s,r_1,\ldots,r_{M-1}$ 上的 $M$ 阶差商。先在每个节点把 $H$ 的自变量向左移同一小量，用内部的奇阶导数界控制差商，再由连续性消去这段位移。这样最后一个深度可以等于一。固定尾部是否存在这样的首点，还取决于系数在首点逼近 $r_1$ 时的极限。 [固定尾部的割线界](lean:D5/S3/Analytic/ShiftedXiPoisson/TranslatedSamplingCoefficient.fixed_tail_slope) · [差商递推](https://dlmf.nist.gov/3.3.E34)

**判定固定尾部是否有奇异首点。** 令 $a=r_1$，把余下的固定节点写成集合 $B$，并记 $Q(x)=\prod_{b\in B}(x-b)$。首点从左逼近 $a$ 时，原来分别对应 $t$ 和 $a$ 的两项可以合成差商 $[(H/Q)(t)-(H/Q)(a)]/(t-a)$。其余各项只需取分母的极限。因此

$$
L=\lim_{t\uparrow a}D_{\mathrm{tail}}(t)
=\left(\frac{H}{Q}\right)'(a)
+\sum_{b\in B}\frac{H(b)}{(b-a)^2\prod_{z\in B\setminus\{b\}}(b-z)}.
$$

导数只在 $0<a<1$ 处取。其余固定节点可以包含深度一。若 $L<0$，则在 $0<t<a$ 有唯一奇异首点。若 $L\ge0$，则该区间上的系数严格为正。首点接近零时的正号来自 $t^2H(t)\to4$ 和首项分母中偶数个负节点差，而靠近 $a$ 时有 $D_{\mathrm{tail}}(t)\ge L+2(a-t)$。因此即使 $L=0$，也没有合法的奇异首点。两个节点重合只用于计算极限，奇异性判据适用于互异的取样点。 [固定尾部的符号判据](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanConfluentFirstDepth.confluent_fixed_tail) · [合流与 Newton 插值](https://dlmf.nist.gov/3.3.iv)

**给定上部节点，允许多个下部节点变化。** 固定内点深度 $0<a<1$ 和有限节点集 $B\subset(a,1]$。令 $T$ 由 $k\ge1$ 个互异深度组成，均在 $(0,a)$ 内，并要求 $n=|B|+k$ 为偶数。记 $D(T)$ 为 $H$ 在 $B\cup\{a\}\cup T$ 上的插值多项式的 $n$ 次项系数。令 $P_B$ 为 $H$ 在 $B$ 上的插值多项式，$Q_B(x)=\prod_{b\in B}(x-b)$。局部商函数及其聚并值为

$$
g_B(x)=\frac{H(x)-P_B(x)}{Q_B(x)},\qquad C=\frac{g_B^{(k)}(a)}{k!}.
$$

$C$ 是 $D(T)$ 的下确界。每组合法节点都满足 $D(T)>C$，而对任意 $\varepsilon>0$ 都有合法节点使 $D(T)<C+\varepsilon$。因此存在奇异网格恰当且仅当 $C<0$。当 $C=0$ 时，可以使系数任意接近零，每组互异节点的系数仍严格为正。 [固定上部节点的判据](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanPrescribedUpperBlock.prescribed_upper_block)

在 $\{a\}\cup T$ 上对 $g_B$ 插值，记所得多项式为 $R_T$。由插值唯一性，完整插值多项式为 $P_B+Q_B R_T$，而 $Q_B$ 首一，所以 $D(T)$ 是 $R_T$ 的 $k$ 次项系数。对多一个局部节点的网格使用同一分解并令节点聚并，奇阶差商上界给出 $g_B^{(k+1)}(x)/(k+1)!\le-2$，其中 $0<x\le a$。差商中值公式于是给出 $D(T)\ge C$。只把最浅节点向右挪动一小段会严格降低系数，因此原系数严格大于 $C$。若 $C<0$，把自由节点取在 $a$ 附近便得到负系数。保持其余节点固定，固定尾部判据给出一个使系数归零的首点。 [差商的积分表示](https://pages.cs.wisc.edu/~deboor/sat/papers/2/2.pdf)

导数仅在 $a$ 或更浅的内点计算，$B$ 可以包含深度一。$B=\varnothing$ 时 $g_B=H$，得到内部末深判据。$k=1$ 时，$g_B'(a)$ 是上面固定尾部极限 $L$ 的另一种写法，此时对固定尾部的唯一性仍由割线界给出。

**奇异网格在阈值附近怎样聚拢。** 固定上部节点集 $B$ 和自由节点数 $k\ge1$，仍要求 $|B|+k$ 为偶数。设 $z\in(0,1)$ 在所有上部节点之下，且 $g_B^{(k)}(z)=0$。令 $a$ 从上方趋近 $z$，记 $h=a-z$。当 $h$ 足够小时，每个满足 $D(T)=0$ 的合法网格都有
$$
\left|\sum_{t\in T}(a-t)-(k+1)h\right|\le K h^2,
$$
其中 $K$ 和允许的 $h$ 范围只取决于 $B,k,z$。把 $(a-t)/h$ 降序排列，所有可能的极限向量恰好满足 $y_1\ge\cdots\ge y_k\ge0$ 且 $\sum_i y_i=k+1$。每个这样的向量都可由 $a$ 严格递减到 $z$ 的奇异网格实现为极限。每个有限网格的自由节点互异。并列与零坐标可在极限中出现。$B$ 仍可含深度一。 [奇异网格的聚拢速率与极限形状](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCoalescence.singular_grid_coalescence)

在局部节点集 $U=\{a\}\cup T$ 上，$x^{k+1}$ 的插值式是 $x^{k+1}-\prod_{u\in U}(x-u)$，其 $k$ 次项系数为 $\sum_{u\in U}u$。用这项恒等式比较局部商函数与多项式，导数界给出 $D(T)\ge C+2\sum_{t\in T}(a-t)$。于是奇异网格的每个自由节点都在 $z$ 的 $O(h)$ 邻域内。对该邻域的系数展开保留局部节点相对 $z$ 的偏移之和作为一阶项，余项统一为 $O(h^2)$。要逼近指定形状，先把它与总和同为 $k+1$ 的严格递减正向量混合，再同时缩放各距离。缩放因子从 $1/2$ 变到 $3/2$ 时，系数连续且两端异号，所以存在系数恰为零的网格。

这也给出了距离总和的二阶项。沿用相同的固定上部节点和阈值，记
$$
S=\sum_{t\in T}(a-t),\quad q_t=\frac{a-t}{h},\quad
c=\frac{g_B^{(k+1)}(z)}{(k+1)!},\quad d=\frac{g_B^{(k+2)}(z)}{(k+2)!}.
$$
奇阶差商界给出 $c\le-2$。当 $h>0$ 足够小，每个合法奇异网格满足
$$
\left|S-(k+1)h-\frac{d}{2c}\left(1+\sum_{t\in T}(1-q_t)^2\right)h^2\right|\le K_3 h^3,
$$
其中 $K_3$ 可对所有合法网格统一选取。沿奇异网格趋近 $z$，若降序排列的 $q_t$ 趋于 $y$，则 $(S-(k+1)h)/h^2$ 趋于 $\frac{d}{2c}(1+\sum_i(1-y_i)^2)$。上部节点仍可取深度一，极限形状仍可有并列或零坐标。若 $d=0$，所有形状的二阶项都为零。 [奇异网格的二阶修正](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanQuadraticCorrection.singular_grid_quadratic_correction)

写 $A=\sum_{u\in U}(u-z)=(k+1)h-S$ 和 $Q=\sum_{u\in U}(u-z)^2$。在中心化节点上插值 $X^{k+2}$，从它减去 $(X+A)$ 乘首一节点多项式，得到 $k$ 次项系数 $(A^2+Q)/2$。对局部商与其 Taylor 多项式之差应用差商中值定理，得到 $D(T)=cA+d(A^2+Q)/2+O(h^3)$。此处界定的是归一化 $k$ 阶导数的 Taylor 余项，因而常数与节点间距无关。由 $D(T)=0$ 和 $A=O(h^2)$ 得到上式。

**早阈值处的修正符号。** 沿用同一固定上部节点、$k\ge1$ 和合流阈值。若 $0<z\le 1/2$，则 $g_B^{(k+2)}(z)>0$。因此 $d/(2c)<0$，奇异网格的总距离 $S$ 在充分靠近阈值时小于 $(k+1)h$。对 $B=\{1,1-\varepsilon^2\}$，当 $0<\varepsilon\le1/2048$ 时，$g_B''$ 在 $(\varepsilon,1/2)$ 中有零点，所以上述区间确实能由含深度一的上部节点实现。 [早阈值符号](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEarlyThresholdSign.early_threshold_derivative_pos) · [含端点的上部节点族](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEarlyThresholdSign.endpoint_block_has_early_threshold)

把核写成深度零处的有理极点项减去一个正积分，再把这两个部分分别作固定上部节点的插值。积分以 $1+u^2$ 为谱参数。若 $1\in B$，节点多项式产生的 $u^2$ 与积分密度中的同一因子约去。在 $g_B^{(k)}(z)=0$ 处，两部分除以 $k!$ 后正好相等。导数提高两阶并按新阶数归一时，积分的被积函数乘上 $(1+u^2-z)^{-2}\le z^{-2}$。极点部分在乘上 $z^{-2}$ 之外还增加严格正的一项。这个比较保留了同一个节点集与同一个阈值。取空上部节点集时，正偶阶阈值从右侧趋于 $1/2$，且下一偶阶导数在这些阈值处为负。因此任何更大的统一深度上界都包含二阶修正为正的例子。 [差商的预解核恒等式](https://pages.cs.wisc.edu/~deboor/sat/papers/2/2.pdf#page=18) · [偶阶阈值的次序](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanOddGridMonotone.threshold_successor_order) · [偶阶阈值的渐近式](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanOddGridAsymptotic.threshold_asymptotic)

**上部两节点同时逼近深度一。** 固定非负偶数 $k$，令 $b=1-\varepsilon^2$ 和 $B_\varepsilon=\{1,b\}$。对充分小的 $\varepsilon>0$，$g_{B_\varepsilon}^{(k)}$ 在 $(0,b)$ 有唯一零点 $z_\varepsilon$，且
$$
\lim_{\varepsilon\downarrow0}\frac{z_\varepsilon^{k+2}}{\varepsilon}=2(k+1).
$$
两上部节点之间的距离为 $\varepsilon^2$，合流阈值因此按该距离的 $1/[2(k+2)]$ 次幂缩小。此极限固定阶数 $k$。当 $k>0$ 时，对每个给定的 $\varepsilon$，前面的聚拢律再描述自由节点趋近对应的 $z_\varepsilon$ 时发生的变化。 [存在且唯一的阈值](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointThresholdScale.eventually_unique_endpoint_threshold) · [阈值尺度](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointThresholdScale.endpoint_threshold_scale)

两点插值在 $x$ 处等于 $1+\frac{2-\varepsilon}{\varepsilon(1-\varepsilon)^2}(1-x)$。除以节点多项式后，被减去的插值斜率项变为 $-\frac{2-\varepsilon}{\varepsilon(1-\varepsilon)^2(b-x)}$。将它和零深度的极点项提出，剩余项在 $(b,x)=(1,0)$ 附近平滑。对 $k$ 阶导数除以 $k!$，再乘 $\varepsilon x^{k+2}$，得到 $\varepsilon R(\varepsilon,x)-x^{k+2}A(\varepsilon,x)$，其中两项的系数在 $(0,0)$ 连续，且 $R(0,0)=4(k+1)$、$A(0,0)=2$。导数在 $x=\varepsilon$ 处最终为正，在任意固定 $0<x<1$ 处最终为负。奇总阶差商界给出严格递减，因此唯一零点趋于零。在零点处两项相等，所求比值正是 $R/A$ 的极限。

**三个上部节点逼近深度一时的阈值。** 固定 $0<a<b$ 和奇数阶 $k$，取 $B_\varepsilon=\{1,1-\varepsilon^2a^2,1-\varepsilon^2b^2\}$。当正 $\varepsilon$ 充分小时，$g_{B_\varepsilon}^{(k)}$ 在 $(0,1-\varepsilon^2b^2)$ 内有唯一零点 $z_\varepsilon$，且
$$
\lim_{\varepsilon\to0^+}\frac{z_\varepsilon^{k+2}}{\varepsilon^3}=2(k+1)ab(a+b).
$$
例如 $a=1$、$b=2$、$k=1$ 时，$z_\varepsilon^3/\varepsilon^3$ 趋于 $24$。这里的极限固定 $a,b,k$。将此阈值代入前面的聚拢律时，误差常数仍依赖于所选的固定 $B_\varepsilon$。 [阈值存在且唯一](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanThreeEndpointThresholdScale.eventually_unique_three_node_threshold) · [阈值的渐近尺度](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanThreeEndpointThresholdScale.three_node_threshold_scale)

把 $g_{B_\varepsilon}^{(k)}(x)/k!$ 写成深度零的极点项 $P_\varepsilon(x)$ 减去正积分项 $I_\varepsilon(x)$。取谱参数 $1+u^2$ 后，深度一的节点因子抵消分子中的 $u^2$。再令 $u=\varepsilon v$，两个剩余节点因子各给出 $\varepsilon^{-2}$，积分微元给出一因子 $\varepsilon$。因此 $\varepsilon^3 I_\varepsilon(x)$ 等于 $4/\pi$ 乘以
$$
\int_0^\infty
\frac{dv}{(v^2+a^2)(v^2+b^2)(1+\varepsilon^2v^2)^2
(1+\varepsilon^2v^2-x)^{k+1}}.
$$
当 $x<1/2$ 时，被积函数由 $2^{k+1}b^{-2}(v^2+a^2)^{-1}$ 控制。令 $(\varepsilon,x)$ 趋于 $(0,\xi)$，其中 $0\le\xi<1/2$，支配收敛给出极限 $2(1-\xi)^{-(k+1)}/[ab(a+b)]$。其中形状积分由部分分式得到
$$
\int_0^\infty\frac{dv}{(v^2+a^2)(v^2+b^2)}
=\frac{\pi}{2ab(a+b)}.
$$
记 $d_c=1-\varepsilon^2c^2$。插值后的极点项满足
$$
x^{k+2}P_\varepsilon(x)
=\frac{4(k+1)+x(2+4/d_a+4/d_b)}{d_a d_b}.
$$
它在 $(\varepsilon,x)\to(0,0)$ 时趋于 $4(k+1)$，在每个固定正深度 $x<1/2$ 处有界。导数在 $x=\varepsilon^2$ 处最终为正，因为此时 $x^{k+2}I_\varepsilon(x)$ 是 $\varepsilon^{2k+1}$ 乘一个有界量。在每个固定的 $x\in(0,1/2)$ 处，$I_\varepsilon(x)$ 发散至正无穷，导数最终为负。连续性和固定上部节点导数界给出的严格递减性保证零点唯一，并迫使它趋于零。在零点处 $P_\varepsilon(z_\varepsilon)=I_\varepsilon(z_\varepsilon)$，取两个归一化极限之比即得常数。 [差商的预解核恒等式](https://pages.cs.wisc.edu/~deboor/sat/papers/2/2.pdf#page=18)

**两段间距以不同速率缩小。** 固定奇数阶 $k$。当 $\varepsilon\downarrow0$ 时，令 $q=q(\varepsilon)\to0$，并要求最终有 $0<p(\varepsilon)<q(\varepsilon)$。这也推出 $p\to0$。在上部节点集 $B_\varepsilon=\{1,1-p^2,1-q^2\}$ 下，$g_{B_\varepsilon}^{(k)}$ 最终在 $(0,1-q^2)$ 内有唯一零点 $z_\varepsilon$。记 $N=pq(p+q)$，则
$$
\lim_{\varepsilon\downarrow0}\frac{z_\varepsilon^{k+2}}{N}=2(k+1).
$$
两个非端点的深度距一分别为 $p^2$ 和 $q^2$。平方根之比 $p/q$ 可以在 $(0,1)$ 内变化或振荡，也可以趋于零或一。取 $p=a\varepsilon$、$q=b\varepsilon$ 就得到上面的固定形状极限。若取 $p=\varepsilon^2$、$q=\varepsilon$ 和 $k=1$，则 $N=\varepsilon^4(1+\varepsilon)$，所以 $z_\varepsilon^3/\varepsilon^4\to4$。 [变化间距下的唯一零点](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanVaryingEndpointThresholdScale.eventually_unique_varying_threshold) · [变化间距下的归一化极限](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanVaryingEndpointThresholdScale.varying_threshold_scale)

在同一个极点与积分分解中改用 $u=pv$，并记 $r=p/q$。此时 $N I_\varepsilon(x)$ 等于 $4/\pi$ 乘以 $\int_0^\infty K_r(v)F_{p,x}(v)\,dv$，其中
$$
K_r(v)=\frac{1+r}{(1+v^2)(1+r^2v^2)},\qquad
F_{p,x}(v)=\frac{1}{(1+(pv)^2)^2(1+(pv)^2-x)^{k+1}}.
$$
对每个 $0<r<1$，用上面的部分分式积分取 $a=1$、$b=1/r$，得到 $\int_0^\infty K_r(v)\,dv=\pi/2$。令 $C_k=2^{k+2}(k+2)$。当 $x\le1/2$ 时，分别比较两个倒数幂，把 $(1-x)^{-(k+1)}-F_{p,x}(v)$ 夹在零和 $C_k(pv)^2/(1+(pv)^2)$ 之间。再用 $K_r(v)\le2/(1+v^2)$，把被积函数的误差控制在 $2C_kp^2/(1+(pv)^2)$ 以内。积分误差至多为 $\pi C_kp$，对所有 $0<r<1$ 一致。

在 $x=pq$ 处，$x^{k+2}/N\to0$，所以导数最终为正。在每个固定的 $x\in(0,1/2)$ 处，$N I_\varepsilon(x)$ 趋于严格正的极限，导数最终为负。严格递减性迫使零点趋于零。在零点处，极点与积分的归一化极限分别为 $4(k+1)$ 和 $2$，二者的比给出所求尺度。将该尺度用于自由节点的聚拢律时，聚拢估计仍对每个固定的 $B_\varepsilon$ 使用其对应的误差常数。

**变化间距积分的首项修正。** 仍令 $N=pq(p+q)$，假定 $q\to0$ 且最终有 $0<p<q$。对固定自然阶数 $k$ 和趋于 $\xi<1/2$ 的深度 $x=x(\varepsilon)$，有
$$
\frac{2(1-x)^{-(k+1)}-NI_\varepsilon(x)}{pq}
\longrightarrow
2\left[2(1-\xi)^{-(k+1)}+(k+1)(1-\xi)^{-(k+2)}\right].
$$
这里的 $I_\varepsilon(x)$ 包含原残商积分的系数 $4/\pi$。 [归一化积分的首项修正](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanVaryingEndpointThresholdCorrection.scaled_integral_first_correction)

从光滑谱因子在 $u=0$ 的值中减去它在 $u$ 处的值，所得差可写成 $u^2$ 乘一个在零处连续的因子。把两个倒数幂的差写成有限几何和，得到该连续因子在零处的值 $2(1-x)^{-(k+1)}+(k+1)(1-x)^{-(k+2)}$。令 $u=qw$，并继续记 $r=p/q$。除去 $pq$ 后，积分的带权核为
$$
\frac{(1+r)w^2}{(r^2+w^2)(1+w^2)}.
$$
它的半轴积分仍是 $\pi/2$。部分分式把它写成两个可积倒二次项之差除以 $1-r$。对所有 $0<r<1$，它都不超过 $2/(1+w^2)$。从连续因子中减去其极限值后，可以用这个共同的可积界取极限，因而允许 $r$ 趋零、趋一或在区间内振荡。

在区间 $(0,1-q^2)$ 内取任意最终存在的导数零点族 $z_\varepsilon$。偶数阶导数在该区间严格为负，所以存在这样的零点已推出 $k$ 为奇数。首项尺度使 $z_\varepsilon\to0$，而 $P_\varepsilon(z_\varepsilon)=I_\varepsilon(z_\varepsilon)$ 给出
$$
\frac{2(1-z_\varepsilon)^{-(k+1)}-NP_\varepsilon(z_\varepsilon)}{pq}
\longrightarrow 2(k+3).
$$
这个修正保留零点处的实际深度和极点项。 [零点处的极点平衡修正](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanVaryingEndpointThresholdCorrection.pole_balance_first_correction)

**零深度积分的下一阶系数。** 取三个上部深度 $1,1-p^2,1-q^2$，令 $q\to0$ 且最终 $0<p<q$。固定自然阶 $k$，写 $n=k+3$、$N=pq(p+q)$。在求值深度 $x=0$，设 $A(u)=[(u^2+p^2)(u^2+q^2)]^{-1}$、$r(u)=(1+u^2)^{-1}$。实际预解核积分是 $I(0)=(4/\pi)\int_0^\infty A(u)r(u)^n\,du$。

半轴上 $A$ 的质量为 $\pi/(2N)$。代换 $u=pq/v$ 给出 $u^2A(u)$ 的质量为 $\pi/[2(p+q)]$。令 $H_n(u)=\sum_{j=1}^n(n+1-j)r(u)^j$。恒等式 $r(u)^n=1-nu^2+u^4H_n(u)$ 把前两项精确分离。于是

$$
\frac{NI(0)-2+2npq}{N}
=\frac4\pi\int_0^\infty u^4A(u)H_n(u)\,du
\longrightarrow
2\sum_{j=0}^{n-1}(n-j)\frac{\binom{2j}{j}}{4^j}.
$$

对每个 $u>0$，因子 $u^4A(u)$ 从 $[0,1]$ 内趋于一。余项 $H_n$ 被可积函数 $n(n+1)r/2$ 控制，因此间距比 $p/q$ 不必收敛。用 $u^2$ 作变量代换后，$r^{j+1}$ 的积分等于 $\tfrac12 B(\tfrac12,j+\tfrac12)$，即 $(\pi/2)\binom{2j}{j}/4^j$。例如 $k=0$ 时，系数为 $2(3+2/2+3/8)=35/4$。[Beta 积分](https://dlmf.nist.gov/5.12.E3) · [三节点推导](https://github.com/the-omega-institute/trureturing/issues/39249#issuecomment-7390806305) · [零深度积分的冻结定理](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanZeroDepthResolventCorrection.zero_depth_resolvent_second_correction)

把间距增至固定的 $L\ge1$ 个，以上因式分解仍然成立。令 $p_i=p_i(\varepsilon)$ 随 $\varepsilon\downarrow0$ 逐个趋零，保留 $n=k+3$。在 $s=u^2$ 处，记 $T_{n,L}(s)=\sum_{h=0}^{L-1}(-1)^h\binom{n+h-1}{h}s^h$，并写 $v=(1+s)^{-1}$。带符号的余项有如下正系数展开
$$
(-1)^L\bigl[v^n-T_{n,L}(s)\bigr]
=s^L H_L(v),\qquad
H_L(v)=\sum_{j=0}^{n-1}\binom{n+L-2-j}{L-1}v^{j+1}.
$$
$L=1$ 时这是有限几何和。由 Pascal 恒等式和 $sv=1-v$ 可作望远镜求和，得到 $sH_{L+1}+H_L=\binom{n+L-1}{L}$，正好扣去下一个 Taylor 项。令 $A_\varepsilon(u)=\prod_i(u^2+p_i^2)^{-1}$。同一个 $s^L$ 给每个因子分配一个 $u^2$，得到 $0\le u^{2L}A_\varepsilon(u)\le1$。该乘积对每个 $u>0$ 趋于一。$H_L(r(u))$ 是正系数的可积矩之和，所以支配收敛给出
$$
\frac4\pi\int_0^\infty u^{2L}A_\varepsilon(u)H_L(r(u))\,du
\longrightarrow
2\sum_{j=0}^{n-1}\binom{n+L-2-j}{L-1}\frac{\binom{2j}{j}}{4^j}.
$$
取 $L=2$ 时，首个二项系数就是上文的 $n-j$。取 $L=3$ 与 $k=0$ 时，极限为 $63/4$。这个零深度积分允许间距重合或以各自速率趋零。把积分认作插值余项时，仍须满足所用差商的互异节点条件或给出合流解释。 [有限间距补偿的冻结定理](https://github.com/the-omega-institute/trureturing/blob/f130a87cb8e5ee6630f01e4048962013fce2760b/D5/S3/Analytic/ShiftedXiPoisson/NymanMultipleGapCompensation.lean#L169)

**统一的二次误差界。** 固定 $n=k+3$ 与 $L\ge1$。对有限实间距向量 $p=(p_1,\ldots,p_L)$ 及 $u>0$，置 $Q_p(u)=\prod_i u^2/(u^2+p_i^2)$，并定义
$$
M(p)=\frac2\pi\int_0^\infty(1-Q_p(u))\,du.
$$
记上文的极限系数为 $C$，给定这些间距时的补偿积分为 $I(p)=(4/\pi)\int_0^\infty Q_p(u)H_L(r(u))\,du$。于是
$$
0\le 2\binom{n+L-1}{L}M(p)-\bigl(C-I(p)\bigr)
\le 2\binom{n+L}{L+1}\sum_i p_i^2.
$$

乘积的缺量满足 $0\le1-Q_p(u)\le\sum_i p_i^2/(u^2+p_i^2)$，且不小于右侧的任意单项。积分和换元给出 $\max_i|p_i|\le M(p)\le\sum_i|p_i|$ 及 $M(tp)=|t|M(p)$，其中 $t$ 可以是任意实数，包括零。由 $H_L$ 的系数均为正和 $1-r^{j+1}\le(j+1)(1-r)$ 得
$$
0\le H_L(1)-H_L(r(u))
\le\binom{n+L}{L+1}\frac{u^2}{1+u^2}.
$$
乘以 $1-Q_p(u)\le\sum_i p_i^2/u^2$ 后，可积上界中的半轴积分为 $\pi/2$，由此得到对所有间距比统一的二次误差界。

对满足 $a+b>0$ 的两个非负间距，部分分式和倒二次幂矩给出 $M(a,b)=(a^2+ab+b^2)/(a+b)$。当 $a=b>0$ 时，乘积的缺量为 $2T-T^2$，其中 $T=a^2/(u^2+a^2)$，积分给出 $3a/2$。若 $a>0$，总和相同的两组间距 $(a,a)$ 与 $(3a/2,a/2)$ 分别给出质量 $3a/2$ 与 $13a/8$，故一阶项随间距形状变化。此估计适用于固定有限 $L$ 和零求值深度，允许间距重合或取零。移动深度积分和插值解释各自需要下文的对应条件。 [二次误差界](https://github.com/the-omega-institute/trureturing/blob/7cc822c84707ba61bea4c873697d27547290cc85/D5/S3/Analytic/ShiftedXiPoisson/NymanQuantitativeGapError.lean#L469) · [质量的界与缩放律](https://github.com/the-omega-institute/trureturing/blob/7cc822c84707ba61bea4c873697d27547290cc85/D5/S3/Analytic/ShiftedXiPoisson/NymanQuantitativeGapError.lean#L493) · [两间距公式](https://github.com/the-omega-institute/trureturing/blob/7cc822c84707ba61bea4c873697d27547290cc85/D5/S3/Analytic/ShiftedXiPoisson/NymanQuantitativeGapError.lean#L352)

**间距质量的精确计算。** 对长度为 $L\ge1$ 的间距族置 $x_i=p_i^2$。当各 $x_i$ 两两互异时，分子 $\prod_i(s+x_i)-s^L$ 的次数至多为 $L-1$。在 $s=-x_i$ 取仿射分母的留数，得到
$$
M(p)=\sum_i\frac{x_i^{L-1}|p_i|}{\prod_{j\ne i}(x_i-x_j)}.
$$
每个留数按单间距公式积分。如果某一节点为零，其贡献为零，其中 $L=1$ 时采用 $x^0=1$。[平方节点互异的公式](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanExactGapMass.mass_eq_barycentric_sum)

若所有间距的幅值都等于 $|a|$，先对单位间距展开几何和，再作换元 $u=1/v$，便可使用倒二次幂矩。由齐次性得到
$$
M(a,\ldots,a)=|a|\sum_{j=0}^{L-1}\frac{\binom{2j}{j}}{4^j}.
$$
[等幅值公式](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanExactGapMass.mass_eq_equal_gap_sum)

取满足 $a^2\ne b^2$ 的间距 $a,b$，记 $q$ 为全部其余坐标。在 $s=u^2$ 处，两个有理因子的恒等式给出递推
$$
M(a,b,q)=\frac{a^2M(a,q)-b^2M(b,q)}{a^2-b^2}.
$$
右侧两个较短间距族都保留 $q$。由于坐标置换保持原乘积，只要平方间距存在不同值，就可选取一对递推。每次减少一个间距，直至使用等幅值公式。例如 $M(1,2,1)=[M(1,1)-4M(2,1)]/(1-4)=47/18$。这些公式用于零深度一阶系数的求值。[两点递推](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanExactGapMass.mass_eq_reduce_pair)

**覆盖节点重合的单纯形公式。** 令 $d=L-1$，$w_1,\ldots,w_L$ 为概率单纯形的重心坐标，$dw$ 为前 $d$ 个坐标的勒贝格体积，总质量为 $1/d!$。取 $f(t)=\max(t,0)^{d+1/2}$，则

$$
M(p)=\int_{\Delta_d} f^{(d)}\!\left(\sum_{i=1}^L w_i p_i^2\right)\,dw.
$$

对于 $t\ge0$，$f^{(d)}(t)=2\Gamma(d+3/2)\sqrt{t}/\sqrt{\pi}$，零点也满足该式。令 $Y=\sum_{i=1}^L p_i^2 X_i$，其中 $X_i$ 为相互独立、速率为 $1$ 的指数变量。有理乘积是 $Q_p(u)=\mathbb E[e^{-Y/u^2}]$。沿半轴积分 $1-Q_p(u)$ 给出 $M(p)=(2/\sqrt{\pi})\mathbb E[\sqrt Y]$。径向换元将这个矩分成伽马矩与单纯形平均。节点可以任意重合或取零。$L=1$ 时单纯形积分在唯一节点求值，得 $|p_1|$。将所得 $M(p)$ 乘以上文的 $2\binom{n+L-1}{L}$，即得零求值深度的一阶项。 [单纯形公式](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanSimplexGapMass.mass_eq_simplex_integral) · [Carl de Boor，*Divided Differences*（2005），式 (52)](https://arxiv.org/pdf/math/0502036v1)

**变化深度下任意有限间距的二次系数。** 固定非负整数 $m$ 和间距数 $L\ge1$，令 $a=1-x>0$。在 $s\ge0$ 上，对核 $G_a(s)=(1+s)^{-2}(a+s)^{-m}$ 取带符号的余项 $R_j$ 与系数 $C_j(a)=R_j(a,0)$，使
$$
G_a(s)=\sum_{j<L}(-s)^j C_j(a)+(-s)^L R_L(a,s),
\qquad C_L(a)-R_L(a,s)=sR_{L+1}(a,s).
$$
把 $G_a$ 写成正系数乘以有限个 $(1+rs)^{-1}$ 的积，逐个加入因子可得到非负且连续的余项。[混合速率余项展开](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFiniteGapMovingDepth.depth_remainder_expansion)

沿用上文的 $Q_p$ 和 $M(p)$，写 $S=\sum_i p_i^2$，并令
$$
J_L(a)=\frac4\pi\int_0^\infty R_L(a,u^2)\,du,\qquad
I_L(a,p)=\frac4\pi\int_0^\infty Q_p(u)R_L(a,u^2)\,du.
$$
从一阶项 $2C_L(a)M(p)$ 扣去实际积分损失 $J_L(a)-I_L(a,p)$，所得 $F(a,p)$ 满足
$$
0\le F(a,p)\le J_{L+1}(a)S,\qquad
\frac{F(a,p)}{S}\longrightarrow J_{L+1}(a_0).
$$
上界对每个 $a>0$ 和实间距向量成立。极限取 $a\to a_0>0$、各 $p_i\to0$ 且最终 $S>0$，可沿任意有可数滤子基的滤子取极限。允许间距重合、取零或以任意相对速率收缩。[二次误差界](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFiniteGapMovingDepth.finite_gap_quadratic_bound) · [二次系数](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFiniteGapMovingDepth.finite_gap_quadratic_limit)

余项递推把 $F$ 写成 $(4/\pi)\int_0^\infty u^2(1-Q_p(u))R_{L+1}(a,u^2)\,du$。令 $h=S/u^2$，则 $h/(1+h)\le 1-Q_p(u)\le h$，故在每个 $u>0$ 处，归一化因子 $u^2(1-Q_p(u))/S$ 趋于一且有界于 $[0,1]$。在 $a_0$ 的紧正邻域内，$R_{L+1}(a,u^2)$ 被常数倍的 $(1+u^2)^{-1}$ 控制。以 $m=L=1$、$a_0=1$ 为例，$R_2(1,u^2)=3r+2r^2+r^3$，其中 $r=(1+u^2)^{-1}$。代入前文的 Beta 积分得 $J_2(1)=35/4$。要把积分系数用于实际零点位移，还需相应的极点平衡与截断根比较。

**三次修正与四次误差界。** 二次上界 $J_{L+1}(a)S$ 与 $F(a,p)$ 的差，来自平方间距对有理亏量的近似所遗漏的部分。记
$$
H_p(u)=S-u^2(1-Q_p(u)),\qquad
K(p)=\frac4\pi\int_0^\infty H_p(u)\,du .
$$
当 $u>0$ 时，上述有理夹逼给出 $0\le H_p(u)\le S^2/(u^2+S)$。柯西核的半轴积分给出 $0\le K(p)\le 2S\sqrt S$，也包括 $S=0$。[三次质量界](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicGapDefect.cubicGapMass_bound)

对 $G(a,p)=J_{L+1}(a)S-F(a,p)$，同一余项递推给出更精细的估计
$$
0\le C_{L+1}(a)K(p)-G(a,p)\le J_{L+2}(a)S^2 .
$$
这里 $G$ 等于 $H_p(u)R_{L+1}(a,u^2)$ 的半轴积分乘以 $4/\pi$。从 $C_{L+1}(a)K(p)$ 中减去 $G$，等于把因子 $R_{L+1}$ 换成 $u^2R_{L+2}$。再用 $0\le u^2H_p(u)\le S^2$ 即得四次界。结论对每个 $a>0$ 和任意固定的有限间距数 $L\ge1$ 成立，允许间距重合或取零。[四次误差界](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicGapDefect.cubic_quartic_bound)

沿用上面的独立单位速率指数变量和单纯形坐标。令 $Y=\sum_i p_i^2X_i$、$d=L-1$ 及 $f_3(t)=\max(t,0)^{d+3/2}$，则
$$
K(p)=\frac{8}{3\sqrt\pi}\,\mathbb E[Y^{3/2}]
=2\int_{\Delta_d} f_3^{(d)}\!\left(\sum_i w_i p_i^2\right)\,dw .
$$
由 $\mathbb E[Y]=S$，$H_p(u)$ 是 $Y-u^2(1-e^{-Y/u^2})=\int_0^Y(1-e^{-t/u^2})\,dt$ 的期望。先对 $u>0$ 积分，得到 $\int_0^Y\sqrt{\pi t}\,dt$。再按径向变量分离，得到同一坐标体积下的单纯形公式，包括平方节点重合或为零的情形。同为 $S=2$ 时，$(1,1)$ 给出 $K=5$，而 $(\sqrt2,0)$ 给出 $K=4\sqrt2$。这两个数直接由有理被积函数算得，区分了二次系数相同的间距形状。把此估计用到实际零点，还需要极点平衡，并与相应深度的截断平衡根作比较。[分数阶矩](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicGapDefect.cubicGapMass_eq_fractional_moment) · [单纯形公式](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicGapDefect.cubicGapMass_eq_simplex_integral)

**四次与五次修正。** 仍取有限的 $L\ge1$、$a>0$、$m\ge0$，沿用 $R_j$、$C_j$、$J_j$ 以及 $Y=\sum_i p_i^2X_i$。设 $h_k=\mathbb E[Y^k]/k!$，其中 $h_0=1$。将指数的前 $k$ 项扣除，再令
$$
H_k(u)=u^{2k}\mathbb E\!\left[(-1)^k\left(e^{-Y/u^2}
             -\sum_{0\le j<k}\frac{(-Y/u^2)^j}{j!}\right)\right],
\quad
A_k=\frac4\pi\int_0^\infty H_k(u)R_{L+k}(a,u^2)\,du .
$$
这里 $H_0=Q_p$，所以 $A_0=I_L(a,p)$。在 $u>0$ 上，$0\le H_k(u)\le h_k$ 且 $u^2(h_k-H_k(u))=H_{k+1}(u)$。令 $K_k$ 为 $h_k-H_k$ 的正半轴积分乘以 $4/\pi$。当 $k\ge1$ 时，Taylor 积分余项把被积函数写成
$$
\mathbb E\!\left[\frac{1}{(k-1)!}\int_0^Y(Y-t)^{k-1}(1-e^{-t/u^2})\,dt\right].
$$
先对 $u$ 积分给出 $\sqrt{\pi t}$，再用 Beta 积分。$k=0$ 直接使用半轴亏量公式。将结果代入 $C_{L+k}(a)-R_{L+k}(a,u^2)=u^2R_{L+k+1}(a,u^2)$，得到
$$
\begin{aligned}
K_k&=\frac{2}{\Gamma(k+3/2)}\mathbb E[Y^{k+1/2}],\\
A_k&=h_kJ_{L+k}(a)-C_{L+k}(a)K_k+A_{k+1},\\
0&\le A_{k+1}\le h_{k+1}J_{L+k+1}(a).
\end{aligned}
$$
这组等式对每个非负整数 $k$ 成立，允许间距为零或平方节点重合。[高阶积分递推](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanHigherGapCorrections.higher_gap_recurrence) · [Euler 的 Beta 积分](https://dlmf.nist.gov/5.12.E1)

上文三次修正后的误差 $C_{L+1}(a)K(p)-G(a,p)$ 恰为 $A_2$。两个不同指数坐标的乘积期望为一，单个坐标的平方期望为二，故 $h_2=(S^2+\sum_i p_i^4)/2$。取 $k=2$ 得
$$
A_2=\frac{S^2+\sum_i p_i^4}{2}J_{L+2}(a)
    -\frac{16}{15\sqrt\pi}C_{L+2}(a)\mathbb E[Y^{5/2}]
    +A_3,\qquad
0\le A_3\le \frac{\mathbb E[Y^3]}6 J_{L+3}(a).
$$
固定 $a,m,L$，将所有间距乘以实数 $\lambda$ 时，前两项分别按 $|\lambda|^4$ 与 $|\lambda|^5$ 缩放，余项上界按 $|\lambda|^6$ 缩放。同为 $S=2$，$(1,1)$ 与 $(\sqrt2,0)$ 的四次系数分别是 $3J_{L+2}(a)$ 与 $4J_{L+2}(a)$。要把这些积分系数用于实际零点位移，还需要同一深度的极点平衡与相应截断根的比较。[四次与五次修正](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanHigherGapCorrections.quartic_quintic_correction)

**整个间距级数何时收敛。** 令 $v=\max_i p_i^2$，令 $b$ 为核中实际出现的极点尺度的倒数最大值。核有两个单位尺度因子和 $m$ 个尺度为 $a$ 的因子，所以 $m=0$ 时 $b=1$，其余情形 $b=\max(1,1/a)$。按间距次数排列，度数 $2k$ 的项为 $h_kJ_{L+k}(a)$，度数 $2k+1$ 的项为 $-C_{L+k}(a)K_k$。这一排列收敛的充要条件是 $bv<1$。在此范围内级数绝对收敛到 $I_L(a,p)$，非负余项 $A_{k+1}$ 有几何上界。

若 $bv<1$，选取 $b<d<t$ 且 $tv<1$。深度核的正系数生成函数给出 $C_j(a)\le B d^j$。指数矩 $M=\mathbb E e^{tY}$ 有限，并由 $(tY)^k/k!\le e^{tY}$ 给出 $h_k\le Mt^{-k}$。对 $j\ge1$，积分比较给出 $J_j(a)\le2(C_j(a)+C_{j-1}(a))$。用 $0\le h_k-H_k(u)\le h_k$ 及 $u^2(h_k-H_k(u))=H_{k+1}(u)$ 得 $K_k\le2(h_k+h_{k+1})$。两种次数的项与余项都由常数乘 $(d/t)^k$ 控制。对递推求和并令余项趋零，得到原积分。

若 $bv\ge1$，最大逆极点在系数中贡献 $C_j(a)\ge a^{-m}b^j$。一个达到 $v$ 的间距坐标满足 $Y\ge vX_i$，代入单位指数分布的半整数矩得到 $K_k\ge2v^{k+1/2}$。奇数项的绝对值因此至少为 $2a^{-m}b^L\sqrt v\,(bv)^k$，临界点也无法使这些项趋零。公式允许零间距和重复间距。结论适用于逐项级数，应用到实际零点仍需同深度的极点平衡与截断根比较。[有限间距级数的收敛边界](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFiniteGapSeries.finite_gap_series_convergence)

**临界半径的相邻项配对。** 在 $bv=1$ 时，将度数 $2k$ 和 $2k+1$ 的项配成一组。前 $N$ 组的和恰为 $A_0-A_N$。在两个单位率和 $m$ 个 $a^{-1}$ 组成的深度列表中，设最大率 $b$ 出现 $d+1$ 次。在平方间距列表中，设最大率 $v$ 出现 $g+1$ 次。令 $P_D=\prod_{r<b}(1-r/b)^{-1}$、$P_G=\prod_{r<v}(1-r/v)^{-1}$，分别遍历两张列表中严格小于最大率的所有项，保留重数。则

$$
\lim_{k\to\infty}\frac{A_k}{k^{d+g}}
=C,\qquad C=\frac{a^{-m}b^L P_D P_G}{\sqrt b\,d!\,g!}>0 .
$$

只有 $d=g=0$ 时，配对部分和才有有限极限 $A_0-C$。这恰要求 $m=1$、$0<a<1$ 且只有一个间距坐标达到最大的平方值。在其余临界情形，配对部分和趋于 $-\infty$。逐项收敛仍由前述 $bv<1$ 判据决定。

证明中，深度余项和指数平均得到的间距余项都沿用倒数乘积的递推。把率列表除以最大率后，每增加一个单位率，余项就是前一列表余项的部分和再加一个与阶数无关的修正。用二项式权重归一化，得到逐点极限和对所有阶数成立的上界。因 $bv=1$，两侧的幂次因子在乘积中留下 $b^L$。积分的归一化被积函数由常数倍的 $(1+u^2)^{-1}$ 支配，极限留下核 $bu^2/(1+bu^2)^2$。该核在正半轴的积分乘以 $4/\pi$ 等于 $b^{-1/2}$。结论取固定深度和固定有限间距向量，仅配对数趋于无穷。[临界半径的配对极限](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCriticalPairing.finite_gap_series_critical_pairing)

**深度余项的有限阶误差。** 对任意固定的有限率列表 $D$，设最大率 $b>0$ 出现 $d+1$ 次，余下固定列表 $T$ 的每项都在 $[0,b)$。令 $H=\prod_{t\in T}(1-t/b)^{-1}$，并用 $P(D,j,s)$ 表示由倒数乘积递推定义的 $j$ 阶正余项。存在只依赖固定率及其重数的 $C_D\ge0$，使下式对所有整数 $j\ge0$ 和实谱参数 $s\ge0$ 成立。

$$
0\le H-(1+bs)\frac{P(D,j,s)}{b^j\binom{j+d}{d}}\le\frac{C_D}{j+1}.
$$

当 $d=0$ 时，中间的差还至多为 $A\rho^j$，其中 $A\ge0$、$0<\rho<1$。这些常数只依赖固定率及其重数，允许空尾、重复的次临界率，以及列表的任意排列。

把最大率缩放为一。只有一个单位率时，零谱参数处的尾部系数可以用一个公比严格小于一的几何级数控制。再加入单位率时，把前一重数下各阶的差按二项式权重累加到第 $j$ 阶，并计入介于零和一之间的零阶修正。最后除以本重数的二项式权重，得到对全谱参数一致的逆线性界。这个估计控制配对积分中的深度因子。 [深度余项的一致误差界](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformDepthDeficit.normalizedRemainder_uniform_deficit)

当 $d\ge 1$ 时，亏损有一个有符号首项。令 $\mu_D=\sum_{t\in T}(t/b)/(1-t/b)$、$q_D=bs/(1+bs)$。存在一个常数 $C$，使相同范围内的所有 $j$ 和 $s$ 满足

$$
\left|H-(1+bs)\frac{P(D,j,s)}{b^j\binom{j+d}{d}}-H(\mu_D+q_D)\frac{d}{j+d}\right|
\le \frac{C}{(j+1)^2}.
$$

把零谱参数下各个起始阶以后的尾部质量求和，得到 $H(1+\mu_D)$。再扣除谱参数 $s$ 下的系数和，并加上第二个最大率带来的零阶边界项，剩下 $H(\mu_D+q_D)$。继续取前缀和会提高二项式权重的次数，相邻次数的权重比为 $d/(j+d)$。空尾且最大率出现两次时，各阶的公式都精确成立。因此在配对积分的归一化深度余项中，该首项带负号，其中 $s=u^2$、$j=n+k+1$。 [深度余项的有符号首项](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanSignedDepthDeficit.normalizedRemainder_signed_deficit)

**随截断阶数移动的半径。** 用 $A_k(a,p)$ 标明余项的深度和间距参数。固定 $a>0$，把所有间距同时乘以 $c>0$。对每个 $k\ge 0$，有

$$
\min(1,c^{-1})(c^2)^k A_k(a,p)
\ \le\ A_k(a,cp)\ \le\
\max(1,c^{-1})(c^2)^k A_k(a,p).
$$

令 $s=u^2$。深度余项 $R_j(a,s)$ 随 $s$ 递减，$sR_j(a,s)$ 在 $j\ge1$ 时随 $s$ 递增。积分中将 $u$ 换成 $cu$，间距余项恰好乘以 $(c^2)^k$。用两条单调性夹住新的深度余项，再计入变量替换的因子 $c$，就得到一对与阶数无关的比较因子。再固定积分变量，用间距余项的单调性把其中一侧的因子收紧为 $1$。该比较允许零间距，也适用于非临界的基准间距。[共同缩放下的余项双边界](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanMovingRadius.higherRemainderMass_dilate_bounds)

若基准 $p$ 位于临界半径 $bv=1$，且 $c_k\to1$，则 $c_k$ 最终为正，两个比较因子都趋于 $1$。归一化余项仍趋于常数 $C$。[移动临界半径的归一化极限](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanMovingRadius.higherRemainderMass_moving_critical_limit)

$$
\lim_{k\to\infty}
\frac{A_k(a,c_k p)}{(c_k^2)^k k^{d+g}}=C .
$$

取指数可得，若 $2k\log c_k+(d+g)\log k\to x\in\mathbb R$，则未归一化的余项趋于 $Ce^x$。共同缩放保持最大平方间距的重数。相对间距变化时，并列最大值的分裂需要单独控制。

**两个最大间距分裂时。** 保持深度固定，只取两个间距坐标。在正截断阶 $k$ 上，令平方间距分别为 $v e^{\alpha/k}$ 和 $v e^{\beta/k}$，其中 $bv=1$，$\alpha,\beta$ 为固定实数。取两者的正平方根组成 $p_k$。令 $C_{\mathrm{tie}}$ 为前文在并列最大值 $(v,v)$ 处的常数，此时 $L=2$、$g=1$、$P_G=1$。则

$$
\lim_{k\to\infty}\frac{A_k(a,p_k)}{k^{d+1}}
=C_{\mathrm{tie}}\int_0^1 e^{x\alpha+(1-x)\beta}\,dx .
$$

当 $\alpha=\beta$ 时，积分因子等于 $e^\alpha$。参数不等时，因子为 $(e^\alpha-e^\beta)/(\alpha-\beta)$。若两率 $r,t$ 不同，谱参数 $s=u^{-2}$ 下的间距余项就是 $z^{k+1}/(1+sz)$ 在 $r,t$ 上的差商。对两个移动率分别使用 $|z(1+sv)/(1+sz)-v|\le |z-v|$，该界对所有 $s\ge0$ 成立。提取 $v^k$ 并利用 $k(r-t)\to v(\alpha-\beta)$ 后，相对于固定重根余项的误差一致趋于零。非负深度余项使这一比较在积分后仍成立。两个参数相等时，可用上面的共同缩放。[两个间距分裂时的临界极限](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanTwoGapSplitting.twoGapSplitting_critical_limit)

**保留其余固定间距时。** 保留上面两个移动率，另取 $N$ 个固定平方间距 $q_i^2<v$。同一极限式仍成立，其中 $C_{\mathrm{tie}}$ 取 $L=N+2$、$g=1$ 和 $P_G=\prod_i(1-q_i^2/v)^{-1}$。在有限截断阶，移动率可以低于某个固定率。

把各率除以 $v$。对每个固定的阶数偏移 $i$，归一化的双率余项在 $k-i$ 阶与 $k$ 阶有相同极限。所有不超过 $k$ 阶的余项除以 $k+1$ 后又有共同上界。加入一个固定率 $r=q_i^2/v$ 时，递推式给出以 $r^j$ 为权重的截断卷积，以及一个乘以 $r^k$ 的零阶修正项。共同上界使卷积受可求和的几何序列支配，因此交换极限与求和便得到因子 $1/(1-r)$。再由固定深度核给出余项质量的可积上界。由此，移动双率的积分因子保留，固定尾部贡献上述乘积，允许尾率重复或为零。 [含固定较小间距的临界极限](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanTwoGapFixedTail.twoGapSplitting_fixedTail_critical_limit)

例如 $m=0$、$a=1$、唯一的固定率 $q_0^2=99/100$ 且 $\alpha=\beta=-1$ 时，$A_k/k^2\to100/e$。若第三个平方间距恰好固定在 $v$，且两个指数都为零，由固定间距的定理可知，除以 $k^{d+2}$ 后得到正极限。

**三个最大间距在截断尺度上分裂时。** 在同一个临界半径 $bv=1$ 上，三个移动平方间距分别为 $v e^{\alpha/k}$、$v e^{\beta/k}$、$v e^{\gamma/k}$，其中三个指数为固定实数。取这三个率的正平方根，接上固定间距 $q_i$，得到 $p_k$，其中各 $q_i^2<v$。令 $C_{\mathrm{tie}}$ 取前文固定间距的常数，参数为 $L=N+3$、$g=2$ 和 $P_G=\prod_i(1-q_i^2/v)^{-1}$。则
$$
\lim_{k\to\infty}\frac{A_k(a,p_k)}{k^{d+2}}
= C_{\mathrm{tie}}\, 2\int_{\substack{x,y\ge0\\x+y\le1}}
e^{x\alpha+y\beta+(1-x-y)\gamma}\,dx\,dy .
$$

在谱参数为零时，余项递推给出三角格点上的齐次和。除以 $k^2$ 后，格点和趋于上式的三角形积分。对任意非负谱参数和不超过 $k$ 的余项阶数，余项与乘上单率倒数因子的齐次和之间的边界误差至多随阶数线性增长。固定尾率再各自贡献一个几何级数因子。这里的 $2$ 将面积为 $1/2$ 的坐标三角形归一化为概率测度。三个指数都等于 $t$ 时，积分因子就是 $e^t$。固定尾率可以为零或重复。尾率若随 $k$ 逼近 $v$，则需要另外控制几何卷积。 [三个移动间距与固定尾的临界极限](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanThreeGapSplitting.threeGapSplitting_fixedTail_critical_limit)

**额外一个尾率随截断阶数移动时。** 在这 $N+3$ 个间距之外，再加一个平方间距 $v r_k$，其中 $0\le r_k<1$，且 $k(1-r_k)\to\infty$。令 $A_k^+$ 表示含这个额外间距的质量。仍用原来 $N+3$ 项的固定三重常数 $C_{\mathrm{tie}}$，则
$$
\lim_{k\to\infty}\frac{(1-r_k)A_k^+}{k^{d+2}}
= b C_{\mathrm{tie}}\,2\int_{\substack{x,y\ge0\\x+y\le1}}
e^{x\alpha+y\beta+(1-x-y)\gamma}\,dx\,dy .
$$
在加入新率之前，对任意非负谱参数，在阶数 $j<k$ 时相邻余项之差至多为常数乘 $k+1$。归一化后，回退 $j$ 阶的误差至多为常数乘 $j/(k+1)$。新率加入后，权重 $(1-r_k)r_k^j$ 的一阶矩为 $r_k/(1-r_k)$，截断端点的质量也至多为 $1/[k(1-r_k)]$。这两部分误差都趋于零，额外间距则使深度配对的因子多乘一个 $b$。例如 $k\ge1$ 时取 $r_k=1-k^{-1/2}$，并令 $r_0=0$。当 $k(1-r_k)$ 趋于有限值时，四条率同时进入下述临界极限。 [移动尾率的临界极限](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanApproachingTail.threeGapSplitting_approachingTail_critical_limit)

**第四条率也处于逆截断阶尺度时。** 沿用额外平方间距 $v r_k$ 及其质量 $A_k^+$，设 $0\le r_k\le1$，且 $k(1-r_k)\to\lambda\ge0$。记 $T=\{(x_1,x_2,x_3):x_i\ge0,\;x_1+x_2+x_3\le1\}$，并令 $x_4=1-x_1-x_2-x_3$。则
$$
\lim_{k\to\infty}\frac{A_k^+}{k^{d+3}}
=\frac{b C_{\mathrm{tie}}}{3}\,6\int_T
e^{x_1\alpha+x_2\beta+x_3\gamma-x_4\lambda}\,dx_1\,dx_2\,dx_3 .
$$
第四条率满足 $r_k-e^{-\lambda/k}=o(1/k)$。两条率都在 $[0,1]$ 内，所以 $j\le k$ 时，它们的 $j$ 次幂之差的绝对值至多为 $k|r_k-e^{-\lambda/k}|$，可在整个格点和中统一控制替换误差。四个非负计数之和为 $k$，对应三维格点。坐标体积 $1/6$ 给出归一化因子 $6$。深度配对多贡献一个 $b$，而四重并列将系数分母中的 $2!$ 改为 $3!$。此结论允许指数重合，也允许任意下标处 $r_k=1$。特别地，若恒有 $r_k=1$ 且原三个指数均为零，极限为 $b C_{\mathrm{tie}}/3$。 [第四个间距处于逆截断阶尺度的临界极限](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFiniteScaleTail.threeGapSplitting_finiteScaleTail_critical_limit)

**两个极限系数的衔接。** 保持原三个指数固定，记 $T_3(\eta)$ 为指数 $(\alpha,\beta,\eta)$ 的三角形概率平均，$T_4(\delta)$ 为指数 $(\alpha,\beta,\gamma,\delta)$ 的四面体概率平均。沿四面体的第三个坐标从 $0$ 积到 $1-x_1-x_2$，得到

$$
\frac{\gamma-\delta}{3}\,T_4(\delta)=T_3(\gamma)-T_3(\delta).
$$

沿该区间对指数函数求导产生因子 $\gamma-\delta$，两端分别给出两个三角形积分的被积函数。这个等式也适用于 $\delta=\gamma$。它是 Genocchi–Hermite 单纯形公式下指数函数的差商递推。 [Carl de Boor，*Divided Differences*（2005），式 (52)](https://arxiv.org/pdf/math/0502036v1#page=19)[^nyman-de-boor-2005]

令 $\delta=-\lambda$，由于边界 $x_1+x_2=1$ 的面积为零，支配收敛给出 $T_3(-\lambda)\to0$。再用 $\lambda/(\lambda+\gamma)\to1$，得 $\lambda T_4(-\lambda)/3\to T_3(\gamma)$。 [单纯形平均的端点极限](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanSimplexEndpoint.tetrahedronAverage_endpoint_limit)

对所有实数 $\lambda\ge0$，端点误差满足

$$
\left|\frac{\lambda T_4(-\lambda)}3-T_3(\gamma)\right|
\le \frac{C_e}{1+\lambda},\qquad
C_e=4e^{|\alpha|+|\beta|}+2|\gamma|e^{|\alpha|+|\beta|+|\gamma|}.
$$

乘法恒等式把有符号差写成 $-T_3(-\lambda)-\gamma T_4(-\lambda)/3$，也包含 $\lambda+\gamma=0$。在两个积分中，因子 $e^{-\lambda s}$ 都沿长度至多为一的松弛坐标区间积分，积分上界为 $2/(1+\lambda)$。再对其余指数取界，即得上面的常数。 [端点的一致误差界](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanSimplexEndpointRate.tetrahedronAverage_endpoint_rate)

端点误差还有一个带符号的首项修正。记
$E(\lambda)=\lambda T_4(-\lambda)/3-T_3(\gamma)$，
$L(\alpha,\beta)=\int_0^1 e^{t\alpha+(1-t)\beta}\,dt$。固定三个实面指数后，存在同一个常数 $C_2\ge0$，使所有实数 $\lambda\ge0$ 满足
$$
\left|E(\lambda)+\frac{2L(\alpha,\beta)+\gamma T_3(\gamma)}{1+\lambda}\right|
\le\frac{C_2}{(1+\lambda)^2}.
$$
对三角形的一个坐标积分得到 $(\beta+\lambda)T_3(-\lambda)/2=L(\alpha,\beta)-L(\alpha,-\lambda)$。它与四面体恒等式共同确定修正项，剩余线段积分仍由同一个松弛区间估计控制。两个乘法恒等式都允许指数重合，分别涵盖 $\beta+\lambda=0$ 和 $\gamma+\lambda=0$。若三个固定指数均为零，则 $L=T_3(0)=1$，带符号的修正为 $-2/(1+\lambda)$。 [带符号的首项修正](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanSimplexEndpointRate.tetrahedronAverage_endpoint_second_order)

**手工推导。** 把有限尺度的质量归一化 $A_k^+/k^{d+3}$ 乘以 $k(1-r_k)$，就得到发散尺度的归一化 $(1-r_k)A_k^+/k^{d+2}$。对每个固定的 $\lambda$，其系数为 $bC_{\mathrm{tie}}\lambda T_4(-\lambda)/3$，随 $\lambda$ 趋于无穷而趋于 $bC_{\mathrm{tie}}T_3(\gamma)$。这里先对每个固定的 $\lambda$ 取截断阶极限，再令 $\lambda$ 趋于无穷。

**对截断阶一致的格点误差。** 固定三个面指数 $\alpha,\beta,\gamma$。对整数 $k\ge1$ 和 $0\le r\le1$，令 $\lambda=k(1-r)$，并记

$$
H_k(r)=\frac1{k^3}\sum_{n_1+n_2+n_3+n_4=k}
r^{n_4}\exp\!\left(\frac{\alpha n_1+\beta n_2+\gamma n_3}{k}\right),
$$

其中各计数是非负整数，约定 $0^0=1$。沿用上文的四面体概率平均 $T_4$，存在仅依赖三个固定指数的常数 $C\ge0$，使得

$$
(1+\lambda)\left|H_k(r)-\frac{T_4(-\lambda)}6\right|\le\frac Ck
$$

对所有上述 $k$ 和 $r$ 成立。 [第四间距的一致格点误差](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformFourthGap.fourthGap_uniform_lattice_error)

令 $z=(e^{\alpha/k},e^{\beta/k},e^{\gamma/k},r)$，并在四面体上记 $Z=\sum_i z_i x_i$。四个独立的速率一指数变量的加权和，其 $k$ 阶矩等于未归一化格点和乘 $k!$。把伽马径向变量与均匀单纯形分离后，同一个矩等于 $(k+3)!\int_T Z^k\,dx$。这给出原格点和的仿射幂积分表示，也允许权重重合及 $r=0$。 [Carl de Boor，*Divided Differences*（2005），式 (52)](https://arxiv.org/pdf/math/0502036v1#page=19)[^nyman-de-boor-2005]

作点态比较时，令 $t=\lambda x_4$、$u=Z-1$。第四个权重对 $u$ 的贡献恰为 $-t/k$。幂差界保留较大底数的衰减，对充分大的 $k$ 给出常数乘 $e^{-t/2}/k$ 的误差。端点估计把积分控制在 $1/(1+\lambda)$ 尺度，阶乘前因子也只增加同阶误差。这个格点界用于深度积分前的零谱参数处。

**整个第四间距范围内的有符号格点修正。** 沿用上述各率。对整数 $k\ge1$ 和实数 $0\le\lambda\le k$，令 $r=1-\lambda/k$。在坐标四面体 $T$ 上记 $h=1-x_1-x_2-x_3$，并令
$$
A=\alpha x_1+\beta x_2+\gamma x_3-\lambda h,
\qquad B=\tfrac12(\alpha^2x_1+\beta^2x_2+\gamma^2x_3).
$$
记 $I=\int_T e^A\,dx$、$L=\int_T e^A(6+B-A^2/2)\,dx$。设 $P_k$ 为零谱参数下的正余项，则存在仅依赖 $\alpha,\beta,\gamma$ 的常数 $C\ge0$，使
$$
(1+\lambda)\left|\frac{P_k}{k^3}-I-\frac{L}{k}\right|\le\frac{C}{k^2}.
$$
记 $Z=x_1e^{\alpha/k}+x_2e^{\beta/k}+x_3e^{\gamma/k}+hr$，并令 $N_k=(k+1)(k+2)(k+3)/k^3$。同一个常数还满足
$$
(1+\lambda)\int_T
\left|N_kZ^k-e^A\left(1+\frac{6+B-A^2/2}{k}\right)\right|\,dx
\le\frac{C}{k^2}.
$$
首项 $I$ 等于 $T_4(-\lambda)/6$。将 $Z$ 与 $e^{A/k}$ 比较，取 $k$ 次幂后得到修正系数 $B-A^2/2$，借助两底数的共同上界保留随 $\lambda h$ 的指数衰减。归一化因子给出 $6/k$。一半衰减吸收 $\lambda h$ 的多项式，另一半积分至多为常数乘 $(1+\lambda)^{-1}$。再用精确的单纯形积分表示和积分三角不等式得到标量界。[全范围的有符号格点修正](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformFourthGapSignedCorrection.fourthGap_uniform_lattice_signed_correction)

当面指数均为零时，按余量密度 $(1-h)^2/2$ 积分，并分别用 $P_k=\binom{k+3}{3}$ 与 $P_k=\binom{k+2}{2}$，得到余差 $E_k(\lambda)=P_k/k^3-I-L/k$ 的两个端点值。
$$
E_k(0)=\frac{11}{6k^2}+\frac1{k^3},\qquad E_k(k)=\frac3{k^3}-e^{-k}\left(\frac1{2k^2}+\frac2{k^3}\right).
$$
因此 $k^2(1+\lambda)E_k(\lambda)$ 在这两个端点分别趋于 $11/6$ 和 $3$。

**两个独立尺度的格点修正。** 再加入一个线性率，取五率 $[1-\lambda/k,e^{\alpha/k},e^{\beta/k},e^{\gamma/k},1-\rho/k]$，其中 $k\ge1$，$0\le\lambda,\rho\le k$。在四维坐标单纯形 $T_4^{\mathrm{coord}}$ 上，用 $h_1,h_2$ 对应两条线性率，用 $x,y,z$ 对应三个指数率，其中 $z$ 由坐标和为一确定。令 $Z$ 为五率的重心加权和，$A=\alpha x+\beta y+\gamma z-\lambda h_1-\rho h_2$，$Q=(\alpha^2x+\beta^2y+\gamma^2z-A^2)/2$。

设 $P_k$ 为这五率在零谱参数下的 $k$ 阶正余项，$I=\int_{T_4^{\mathrm{coord}}}e^A$，$L=\int_{T_4^{\mathrm{coord}}}e^A(10+Q)$，$N_k=(k+1)(k+2)(k+3)(k+4)/k^4$。记 $R=N_kZ^k-e^A(1+(10+Q)/k)$，$W=e^{-(\lambda h_1+
ho h_2)/2}$，各积分均用坐标体积。存在仅依赖三个固定指数的 $C\ge0$，使得

$$
\left|P_k/k^4-I-L/k\right| \le
\int_{T_4^{\mathrm{coord}}}|R| \le \frac C{k^2}\int_{T_4^{\mathrm{coord}}}W
\le \frac{16C}{k^2(1+\lambda)(1+\rho)}.
$$

逐点估计把两条线性率合成有效尺度，同时保留 $e^{-\lambda h_1/2}e^{-\rho h_2/2}$。用包含单纯形的坐标单位盒积分，得到两个独立的分母因子。该界涵盖两率同时为零或一，也涵盖重合率，适用范围是深度积分前的零谱参数。[两个尺度的有符号格点修正](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanTwoScaleSignedLatticeCorrection.twoScale_signed_lattice_correction)

**固定长度尾率族的全尺度有符号修正。** 沿用上段的 $I,L$。去掉 $e^{\alpha/k}$ 后，余下三率给出坐标三角形面积积分

$$
F=\int_{x,y\ge0,\,x+y\le1}e^{\beta x+\gamma y-\lambda(1-x-y)}\,dx\,dy.
$$

固定三个面指数、列表长度 $\ell$ 和距离下界 $\delta>0$。令 $T$ 为任意长度为 $\ell$ 的尾率列表，其中 $0\le t\le 1-\delta$。四个移动率仍按原来的 $k$ 计算。记 $P_j^T(s)$ 为把 $T$ 放在这四率之前所得的 $j$ 阶正余项，并设

$$
\begin{aligned}
M_T&=\prod_{t\in T}(1-t)^{-1},\\
\mu_T&=\sum_{t\in T}\frac{t}{1-t},\\
H&=\alpha I+F,\\
q&=\frac{s}{1+s}.
\end{aligned}
$$

存在一个只依赖三个面指数、$\ell$ 与 $\delta$ 的常数 $C\ge0$，使每个这样的 $T$、整数 $k\ge1$、$0\le i\le k$、实数 $0\le\lambda\le k$ 和 $s\ge0$ 都满足

$$
(1+\lambda)\left|\frac{(1+s)P^T_{k-i}(s)}{k^3}
-M_T\left[I+\frac{L-(q+i+\mu_T)H}{k}\right]\right|\le \frac{C(1+i)^2}{k^2}.
$$

空尾且 $i=0$ 给出四率的[全尺度有符号谱修正](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformFourthGapSpectralCorrection.fourthGap_uniform_spectral_signed_correction)。移位引入 $-iH/k$。递推每加入一个尾率 $t$，比较值就乘上几何质量 $(1-t)^{-1}$，并在一阶修正中计入均值 $t/(1-t)$。由 $M_T\le\delta^{-\ell}$，长度归纳可在选取列表前统一控制误差常数。余项为零阶时使用倒数乘积，因此也覆盖 $i=k$。此界适用于深度积分前的间距余项，允许零尾率和重复尾率。非空尾要求 $\delta\le1$，空尾允许任意 $\delta>0$。[带固定长度尾率的全尺度修正](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformFourthGapFixedTailCorrection.fourthGap_uniform_fixed_tail_signed_correction)

在加权误差中省去一阶项，会得到以 $M_T I$ 为首项、量级为 $O((1+i)/k)$ 的界。这里用到了 $(1+\lambda)|L|$ 与 $(1+\lambda)|H|$ 的一致上界，以及 $1+i\le 2k$。空尾且 $i=0$ 时即为四率的首项估计。 [对谱参数一致的误差界](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFourthGapSpectralTransfer.fourthGap_uniform_spectral_error) · [带固定尾部的一致估计](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFourthGapFixedTail.fourthGap_uniform_fixedTail_error)

零谱参数处的格点和在 $0\le r<1$ 上具有带符号的修正。固定面指数 $\alpha,\beta,\gamma$，记 $L(a,b)=\int_0^1 e^{ta+(1-t)b}\,dt$，并令
$$
A=\tfrac12 T_3(\gamma),\qquad
S=L(\alpha,\beta)+L(\beta,\gamma)+L(\gamma,\alpha),\qquad
D=L(\alpha,\beta)+\gamma A .
$$
存在只依赖三个指数的常数 $C\ge0$，使所有整数 $k\ge1$ 和 $0\le r<1$ 满足
$$
\left|\lambda H_k(r)-A-\frac{S/2-rD/(1-r)}{k}\right|
\le \frac{C}{k^2(1-r)^2},\qquad \lambda=k(1-r).
$$
第四计数 $j$ 留下边长 $1-j/k$ 的三角形。按格点坐标计量，单位三角形三条边的半权积分给出 $S/2$。用单位三角形的边积分代替切片的边积分，所产生的误差计入余项。三角形上指数函数的积分关于边长在一处的导数为 $D$。几何权重下 $j$ 的均值为 $r/(1-r)$，由此得到带符号位移。在二阶矩中保留因子 $1-r$，就得到按 $\lambda$ 反平方衰减的界。该界包括 $r=0$ 和面指数重合。三个面指数均为零时，系数为 $3/2-r/(1-r)$。 [格点和的带符号截断修正](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFourthGapLatticeCorrection.fourthGap_lattice_first_correction)

当 $\lambda>0$ 时，连续端点展开给出 $\lambda T_4(-\lambda)/6=A-D/\lambda+O(\lambda^{-2})$。合用两个展开得到
$$
\lambda\bigl(H_k(r)-T_4(-\lambda)/6\bigr)=\frac{S/2+D}{k}+O(\lambda^{-2}),
$$
其中误差常数只依赖三个指数。在每个固定区间 $0\le r\le R<1$ 内，误差随截断阶按反平方衰减。若第四率随 $k$ 变化，且 $\lambda/\sqrt{k}\to\infty$，该界保证误差为 $o(1/k)$。积分质量还需要谱因子、固定尾部与深度的修正。

令 $R_k(r,s)$ 为四个率 $r,e^{\alpha/k},e^{\beta/k},e^{\gamma/k}$ 在谱参数 $s\ge0$ 处的 $k$ 阶正余项，则 $R_k(r,0)/k^3=H_k(r)$。当 $r<1$ 时，可以用三角形和线段积分表示端点归一化的带符号系数。沿用 $A,S,D,L,\lambda$，令 $q=s/(1+s)$。存在仅依赖三个指数的常数 $C$，使任意整数 $k\ge1$、$0\le r<1$ 和 $s\ge0$ 满足

$$
\left|\frac{(1-r)(1+s)}{k^2}R_k(r,s)
 - A-\frac{S/2-rD/(1-r)-q\bigl(\alpha A+L(\beta,\gamma)\bigr)}{k}\right|
 \le \frac{C}{\lambda^2}.
$$

在精确预解递推中删去 $e^{\alpha/k}$。余下三率在 $k+1$ 阶的归一化首项为 $L(\beta,\gamma)$，误差至多为常数乘 $1/\lambda$。这一估计来自两率差商和几何权重的一阶矩对阶数平移的控制。展开 $e^{\alpha/k}$ 得到 $\alpha A$ 项。两项均乘上随 $s$ 增长仍有界的 $q$。取 $s=0$ 即回到格点展开。 [带符号的谱修正](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFourthGapSpectralCorrection.fourthGap_spectral_first_correction)

加权的格点与连续之差的修正为 $[S/2+D-q(\alpha A+L(\beta,\gamma))]/k$，误差仍为 $O(\lambda^{-2})$。当面指数全为零且 $r=0$ 时，归一化余项的修正为 $(3/2-q)/k$，扣除该项后的余量为 $(1+s)^{-2}/k^2$。积分修正还需把固定尾部与深度因子展开到同一阶。

为表示带固定尾部的端点展开，记 $B_k=(r,e^{\alpha/k},e^{\beta/k},e^{\gamma/k})$。以 $P(D,n,s)$ 表示列表 $D$ 在谱参数 $s$ 处的 $n$ 阶正余项。

计算有符号首项时，仍用同一个截断阶，记固定尾部为 $T$，它是 $[0,1)$ 中的有限列表。它的几何总质量为 $M=\prod_{t\in T}(1-t)^{-1}$，归一化计数一阶矩为 $\mu=\sum_{t\in T}t/(1-t)$，两式都保留重数。沿用前面的三角形与线段积分，令 $H=\alpha A+L(\beta,\gamma)$、$B=S/2-rD/(1-r)-sH/(1+s)$。当 $k\ge1$、$0\le i\le k$、$0\le r<1$、$s\ge0$ 时，

$$
\left|\frac{(1-r)(1+s)}{k^2}P(T\mathbin{+\!\!+}B_k,k-i,s)
-M\left(A+\frac{B-(i+\mu)H}{k}\right)\right|
\le \frac{C(1+i)^2}{[k(1-r)]^2}.
$$

固定 $T,\alpha,\beta,\gamma$ 后，同一个常数 $C$ 适用于整个范围。 [固定尾部的有符号首项](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFourthGapFixedTailCorrection.fourthGap_fixed_tail_first_correction)

由谱递推，$s=1$ 时的向前阶差可从 $s=0$ 和 $s=1$ 两个归一化余项之差读出。二阶差界将阶差推广到所有 $s\ge0$，并控制累加回 $k-i$ 阶的误差。每个尾率将仿射比较式乘以 $(1-t)^{-1}$，并把阶数延迟增加 $t/(1-t)$。例如，面指数全为零且 $r=s=i=0$ 时，尾部 $(1/2)$ 和 $(1/4,1/3)$ 都有 $M=2$，其首项修正系数分别为 $1$ 和 $4/3$。

**临界半径上的有限截断质量。** 对每个整数 $k\ge1$ 和 $r\in[0,1]$，记 $A_k^+(r)$ 为四个变化平方间距取 $v e^{\alpha/k}$、$v e^{\beta/k}$、$v e^{\gamma/k}$ 和 $vr$ 时的质量。令 $\lambda=k(1-r)$、$n=N+3$。固定自然数 $m,N,d$ 和深度参数 $a>0$。深度率列表由两个单位率和 $m$ 个 $a^{-1}$ 组成，最大率 $b$ 出现 $d+1$ 次。间距尺度 $v$ 满足临界关系 $bv=1$，其余 $N$ 个固定间距满足 $q_j^2<v$。取前述深度乘积 $P_D$ 和固定间距乘积 $P_G=\prod_j(1-q_j^2/v)^{-1}$。存在只依赖这些固定数据和三个面指数的 $C\ge0$，使

$$
\left|
\frac{A_k^+(r)}{k^3\binom{n+k+1+d}{d}} -
\frac{b^{n+1}P_D P_G}{6a^m\sqrt b}\,T_4(-\lambda)
\right|
\le\frac{C}{k(1+\lambda)}.
$$

两个估计用深度积分中的同一个 $u>0$。深度侧的谱参数为 $u^2$，将间距率除以 $v$ 后，间距侧的谱参数为 $v/u^2$。提取各自的谱分母后，用有界的深度因子乘间距误差，再用加权的间距比较值乘深度误差。深度余项取 $n+k+1$ 阶，它的一致误差受常数乘 $1/k$ 控制。临界关系 $bv=1$ 消去依赖截断阶的率幂，共同核在正半轴的积分乘以 $4/\pi$ 等于 $1/\sqrt b$。不等式包含 $r=0$ 和 $r=1$。固定尾部乘积保留重数，空列表的乘积为一。 [积分质量的一致误差界](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformCriticalGapMass.critical_mass_uniform_bound)

记 $M_k(r)$ 为左侧的归一化质量，并令 $B=b^{n+1}P_D P_G/(2a^m\sqrt b)$。将质量估计乘以 $\lambda$，可知结果与 $B\lambda T_4(-\lambda)/3$ 的差至多为 $C/k$。与端点估计合用得到

$$
\left|\lambda M_k(r)-BT_3(\gamma)\right|
\le\frac{C}{k}+\frac{BC_e}{1+\lambda}.
$$

深度和间距的固定数据沿用上式。不等式对所有自然数 $k\ge1$ 和实数 $r\in[0,1]$ 成立。沿 $k(1-r)$ 趋于无穷大的序列，两项误差同时趋于零，加权质量收敛到三角系数。

比较值保留带符号的首项修正后，在相同的固定深度和间距条件下可得
$$
\left|\lambda M_k(r)-BT_3(\gamma)
+\frac{B\bigl(2L(\alpha,\beta)+\gamma T_3(\gamma)\bigr)}{1+\lambda}\right|
\le\frac Ck+\frac{BC_2}{(1+\lambda)^2}.
$$
若 $\lambda\to\infty$ 且 $(1+\lambda)/k\to0$，乘以 $1+\lambda$ 后两项误差均趋于零，带符号的偏差 $(1+\lambda)(\lambda M_k(r)-BT_3(\gamma))$ 收敛到 $-B\bigl(2L(\alpha,\beta)+\gamma T_3(\gamma)\bigr)$。若 $r<1$ 固定，第一项 $C/k$ 乘以 $1+\lambda$ 后仍给出常数量级的误差界。下文的临界质量修正给出固定 $r$ 时的系数。

**全尺度的有符号临界质量。** 固定满足上述条件的深度率列表、固定间距数 $N$、三个面指数和裕量 $\delta>0$。允许间距向量在 $q_i^2/v\le 1-\delta$ 的范围内变化。记归一化深度尾部与间距尾部的几何计数均值为 $\mu_D,\mu_G$，重复率逐一计入。设 $j=n+k+1$、$w=d/(j+d)$、$c=b^{n+1}/a^m$，沿用前述单纯形系数 $I,L,H=\alpha I+F$。存在只依赖这些固定数据的常数 $C\ge0$。对于 $k\ge1$、$0\le\lambda\le k$ 和 $r=1-\lambda/k$，

$$
\left|\frac{A_k^+(r)}{k^3\binom{j+d}{d}}
-\frac{cP_DP_G}{\sqrt b}\left[I+\frac{L-(\mu_G+1/4)H}{k}-I(\mu_D+3/4)w\right]\right|
\le\frac{C}{k^2(1+\lambda)} .
$$

逐点取绝对值后在 $u>0$ 上积分的余差也满足同一个上界 $C/[k^2(1+\lambda)]$。标量质量的归一化值是精确归一化密度在正半轴上的积分乘以 $4/\pi$。将间距与深度余项的精确乘积除以 $k^3\binom{j+d}{d}$，以 $(Z+Bp)p(1-p)$ 为比较项，其中 $p=(1+bu^2)^{-1}$，$Z=cP_DP_G[I+(L-\mu_GH)/k-I(\mu_D+1)w]$，$B=cP_DP_G[-H/k+Iw]$。
提取共同核 $p(1-p)$ 后，间距侧的主项与修正项都保有 $(1+\lambda)^{-1}$ 因子。固定裕量给出间距尾部质量与均值的统一上界。共同核的积分是 $\pi/(4\sqrt b)$，$p$ 在该核下的均值为 $1/4$，深度因子的互补均值为 $3/4$。该界覆盖 $r=0$ 和 $r=1$，且 $d=0$ 时深度修正项消失。[全尺度的有符号临界质量与绝对积分余差](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformSignedCriticalGapMass.critical_mass_uniform_signed_correction)

**临界质量的有符号修正。** 沿用上述临界质量，固定任一满足 $q_i^2<v$ 的间距向量。最大深度率的重数为 $d+1$，其中 $d\ge0$。令 $j=n+k+1$，并记 $\mu_D=\sum_{t<b}(t/b)/(1-t/b)$、$\mu_G=\sum_i(q_i^2/v)/(1-q_i^2/v)$ 为深度尾部与间距尾部的几何计数均值，求和均保留重数。令 $K=b^{n+1}P_D P_G/(a^m\sqrt b)$，沿用上文的三角形积分 $A$、边积分和 $S$ 和端点积分给出的 $D$，并取 $H=\alpha A+L(\beta,\gamma)$。存在仅依赖固定数据的常数 $C\ge0$，对每个整数 $k\ge1$ 和每个 $0\le r<1$ 都有

$$
\left|\frac{(1-r)A_k^+(r)}{k^2\binom{j+d}{d}}-K\left[A+\frac{S/2-rD/(1-r)-(\mu_G+1/4)H}{k}-A(\mu_D+3/4)\frac{d}{j+d}\right]\right|
\le\frac{C}{[k(1-r)]^2}.
$$

两侧取同一个 $u>0$，深度侧的谱分数为 $bu^2/(1+bu^2)$，间距侧为 $(v/u^2)/(1+v/u^2)$。由 $bv=1$，两个分数之和为一。令 $p=(1+bu^2)^{-1}$，共同的积分核为 $p-p^2$，乘上间距侧谱分数即得 $p^2-p^3$。半轴积分之比 $\int_0^\infty(p^2-p^3)\,du/\int_0^\infty(p-p^2)\,du$ 等于 $1/4$，因此深度侧的积分权重为 $3/4$。先将两侧有符号估计相乘，再积分。两个首项修正分别为 $O(1/\lambda)$ 和 $O(1/k)$。由于 $\lambda\le k$，其乘积由常数乘 $1/\lambda^2$ 控制。[有符号临界质量估计](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanSignedCriticalGapMass.critical_mass_signed_correction) · [欧拉贝塔积分](https://dlmf.nist.gov/5.12.E3)

固定 $r<1$ 时，误差为 $O(k^{-2})$。若 $r$ 随 $k$ 变化，误差界由 $\lambda=k(1-r)$ 决定，且在 $\lambda\to\infty$ 时趋于零。最大深度率仅出现一次时 $d=0$，深度亏损随 $j$ 几何衰减，因而公式中的深度修正项为零。在端点 $r=1$，全尺度的估计给出相应的有符号修正。

**在实际深度扣除前两项。** 保持 $k$ 固定，令 $m=k+1$、$N=pq(p+q)$。当 $q\to0$ 且最终 $0<p<q$ 时，允许求值深度 $x$ 趋于任意 $x_0<1/2$。对 $a=1-x$ 和谱变量 $s=u^2$，设
$$
G_a(s)=(1+s)^{-2}(a+s)^{-m},\qquad
D_a=2a^{-m}+ma^{-m-1},\qquad
H_a(s)=\frac{G_a(s)-G_a(0)+sD_a}{s^2}\quad(s>0).
$$
$D_a=-G'_a(0)$。把 $G_a(u^2)=G_a(0)-u^2D_a+u^4H_a(u^2)$ 代入实际积分 $I_\varepsilon(x)$，前两项分别用 $A$ 和 $u^2A$ 的半轴积分消去，得到
$$
\frac{NI_\varepsilon(x)-2(1-x)^{-m}+2pqD_{1-x}}{N}
=\frac4\pi\int_0^\infty u^4 A(u)H_{1-x}(u^2)\,du
\longrightarrow \frac4\pi\int_0^\infty H_{1-x_0}(u^2)\,du.
$$

为使估计对变化的 $x$ 一致，在 $a\ge1/2$ 上取 $B_m=2^m[6+8m+4m(m+1)]$。当 $0<s\le1$，Taylor 定理给出 $0\le H_a(s)\le B_m/2$，因为 $0\le G_a''(s)\le B_m$。当 $s\ge1$，由 $G_a(s)\le G_a(0)$ 得 $H_a(s)\le D_a/s$，且 $2D_a\le B_m$。两段合成 $0\le H_a(u^2)\le B_m/(1+u^2)$。对每个 $u>0$，$u^4A(u)$ 从 $[0,1]$ 内趋于一，支配收敛便可用于任意允许的间距比。 [实际深度的积分极限](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanMovingDepthResolventCorrection.moving_depth_integral_limit)

对奇数阶 $k$ 的实际零点 $z_\varepsilon$，已有首项尺度给出 $z_\varepsilon\to0$，精确平衡给出 $P_\varepsilon(z_\varepsilon)=I_\varepsilon(z_\varepsilon)$。把上式中的 $x$ 取为 $z_\varepsilon$，积分换成极点项，两个扣除项仍取实际深度。此时极限积分化为上一段的有限二项和。这给出在零点处读出的二阶系数。[实际零点处的极点平衡](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanMovingDepthResolventCorrection.moving_depth_pole_limit)

若只把首项系数 $D_{1-x}$ 换成 $D_{1-x_0}$，商式增加 $2(D_{1-x_0}-D_{1-x})/(p+q)$。$x\mapsto D_{1-x}$ 在 $x_0$ 的导数为 $2m(1-x_0)^{-m-1}+m(m+1)(1-x_0)^{-m-2}>0$，故保持相同极限恰要求 $x-x_0=o(p+q)$。例如 $x_0=0$、$x=\sqrt q$、$p=q^2$，则改用固定首项系数会使商式趋于负无穷。

**二阶修正把零点移向何处。** 保持间距趋零的条件，固定奇数阶 $k$，取 $d=k+2$、$\lambda=N^{1/d}$ 和 $c=(2m)^{1/d}$。前文的 $P_\varepsilon(x)$ 是重标度前的极点项，写 $\widetilde P_\varepsilon(x)=x^dP_\varepsilon(x)$。保留完整的极点项，并在变化的求值深度保留积分的前两项，
$$
B_\varepsilon(x)=2(1-x)^{-m}-2pqD_{1-x},\qquad
F_\varepsilon(y)=y^dB_\varepsilon(\lambda y)-\widetilde P_\varepsilon(\lambda y).
$$
对所有充分小的正 $\varepsilon$，$F_\varepsilon$ 在 $[c/2,3c/2]$ 中恰有一个零点 $w_\varepsilon$。两端的函数值分别趋于 $2(y^d-c^d)$ 在相应端点的值，符号相反。这个区间上，极限导数 $2dy^{d-1}$ 有严格正的统一下界。重标度后的极点项关于 $x$ 是仿射函数。$F_\varepsilon$ 的导数在 $(0,0,0,y)$ 附近关于 $p,q,\lambda,y$ 连续，因此由区间的紧性可得到整个区间上的正下界。 [截断平衡的唯一根](https://github.com/the-omega-institute/trureturing/blob/a2e6d386f442c0ce110ffbb738c576d8fba75b90/D5/S3/Analytic/ShiftedXiPoisson/NymanTruncatedBalanceDisplacement.lean#L225)

若 $z_\varepsilon$ 最终是深度 $1,1-p^2,1-q^2$ 所对应的 $k$ 阶残商导数在 $(0,1-q^2)$ 中的零点，则它相对 $\lambda w_\varepsilon$ 的位移满足
$$
\frac{z_\varepsilon-\lambda w_\varepsilon}{\lambda N}
\longrightarrow -\frac{cC_k}{2d},
$$
其中 $C_k$ 为上文的零深度系数。首项尺度给出 $z_\varepsilon/\lambda\to c$。由截断根方程，$w_\varepsilon^d=\widetilde P_\varepsilon(\lambda w_\varepsilon)/B_\varepsilon(\lambda w_\varepsilon)\to2m$，因此 $w_\varepsilon$ 也趋于 $c$。在 $y=z_\varepsilon/\lambda$ 处，中心化修正给出 $F_\varepsilon(y)/N\to-c^dC_k$。对 $F_\varepsilon(y)$ 与 $F_\varepsilon(w_\varepsilon)=0$ 之差应用中值定理，两点之间的导数趋于 $2dc^{d-1}$，相除即得位移。由于 $C_k$ 为正，实际零点最终位于 $\lambda w_\varepsilon$ 下方。这个比较允许间距比 $p/q$ 以任意方式变化。 [奇数阶实际零点的带符号位移](https://github.com/the-omega-institute/trureturing/blob/a2e6d386f442c0ce110ffbb738c576d8fba75b90/D5/S3/Analytic/ShiftedXiPoisson/NymanTruncatedBalanceDisplacement.lean#L343)

**相对二次截断的三次位移。** 沿用同一组有序间距和精确极点。把中心化积分的常数项、一次项和二次项加到 $B_\varepsilon$ 上。令 $a=1-x$、$S=p^2+q^2$，以 $M(p,q)$ 表示一阶间距质量，定义
$$
B_{2,\varepsilon}(x)=B_\varepsilon(x)+N[J_2(a)-2C_2(a)M(p,q)+J_3(a)S],
\qquad
F_{2,\varepsilon}(y)=y^dB_{2,\varepsilon}(\lambda y)-\widetilde P_\varepsilon(\lambda y).
$$
在 $0<p<q$、$x\le 1/2$ 时，实积分 $I_\varepsilon(x)$ 满足
$$
0\le C_3(a)K(p,q)-\frac{B_{2,\varepsilon}(x)-NI_\varepsilon(x)}{N}
\le J_4(a)S^2 .
$$
[二次截断的四次误差界](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicRootDisplacement.quadratic_gap_integral_error)

当 $0\le p<q$ 时，部分分式给出 $K(p,q)=2(q^5-p^5)/(q^2-p^2)\ge2q^3$，故 $S^2/K(p,q)\le2q$。设 $z_\varepsilon\in(0,1-q^2)$ 最终为固定阶 $k$ 的残商导数的实际零点。合格零点的存在推出 $k$ 为奇数。首项尺度给出 $z_\varepsilon\to0$，且在零点处 $P_\varepsilon(z_\varepsilon)=I_\varepsilon(z_\varepsilon)$。由四次误差界及 $J_4(a)$ 在 $a=1$ 附近有界，得到
$$
\frac{B_{2,\varepsilon}(z_\varepsilon)-N P_\varepsilon(z_\varepsilon)}{N K(p,q)}
\longrightarrow C_3(1).
$$
[实际零点处的三次不平衡量](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicRootDisplacement.cubic_gap_balance_limit)

深度比较给出了新增修正项在 $y\in[c/2,3c/2]$ 上乘以 $N$ 之前的一致 Lipschitz 界。因 $N\to0$，修正后的平衡函数最终在该区间严格递增，且保留两端的异号。根位于开区间，并在闭区间内唯一。由 $c$ 两侧固定点上的符号夹逼，得 $w_{2,\varepsilon}\to c$。两项截断平衡函数在 $w_{2,\varepsilon}$ 和 $z_\varepsilon/\lambda$ 之间的割线斜率趋于 $2dc^{d-1}$，新增项对割线斜率的贡献趋于零。再乘上归一化分子中的因子 $(z_\varepsilon/\lambda)^d\to c^d$，得到
$$
\frac{z_\varepsilon-\lambda w_{2,\varepsilon}}{\lambda N K(p,q)}
\longrightarrow \frac{c C_3(1)}{2d}.
$$
当 $a=1$ 时，核为 $(1+s)^{-(m+2)}$，带符号的三次系数是 $C_3(1)=\binom{m+4}{3}>0$。因此在原坐标中，实际零点最终位于二次截断根的上方。比较适用于三个采样深度 $1,1-p^2,1-q^2$，以及 $q\to0$ 且最终 $0<p<q$ 的任意路径，包括 $p/q$ 不收敛的路径。[二次截断的唯一根](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicRootDisplacement.eventually_unique_quadratic_gap_root) · [三次位移极限](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicRootDisplacement.cubic_gap_root_displacement) · [上游 Blueprint](https://github.com/the-omega-institute/trureturing/blob/090ab3ae3aa0e1b0279acaa16811ba108acb69b3/Blueprint/D5/S3/Analytic/ShiftedXiPoisson/NymanCubicRootDisplacement.md)

**任意固定截断阶的零点位移。** 对两段有序间距 $0\le p<q$，余项递推中的矩有显式差商

$$
h_j=\frac{q^{2j+2}-p^{2j+2}}{q^2-p^2},\qquad
K_j=2\frac{q^{2j+3}-p^{2j+3}}{q^2-p^2},\qquad j\ge0 .
$$
[整数矩公式](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanFixedOrderRootDisplacement.pairMoment_formula) · [半整数矩公式](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanFixedOrderRootDisplacement.pairHalfIntegerMass_formula)

对余项递推作归纳，可把 $H_j(u)$ 写成两个有理项的差商。取 $u\to\infty$ 得到 $h_j$，再对亏量 $h_j-H_j(u)$ 的两个带权柯西尾项积分，得到 $K_j$。对幂函数 $x^{2j+3}$ 与 $x^{2j+2}$ 应用柯西中值定理，得到 $K_j/h_j=(2j+3)\xi/(j+1)$，其中 $p<\xi<q$。所以 $K_j/(q h_j)$ 在 $p/q\to1$ 时趋于 $(2j+3)/(j+1)$。对每个非负整数 $m$、正整数 $r$ 和 $a>0$，得到

$$
0\le J_{r+2}(a)-\frac{A_r}{h_r}
\le C_{r+2}(a)\frac{(2r+3)q}{r+1}.
$$
[归一化余项界](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanFixedOrderRootDisplacement.pairResidual_bound)

回到三节点深度 $1,1-p^2,1-q^2$。固定自然数 $k$ 和 $r\ge1$，令 $m=k+1$、$d=k+2$、$N=pq(p+q)$、$\lambda=N^{1/d}$、$c=(2m)^{1/d}$ 和 $a=1-x$。保留精确极点分子，定义

$$
B_{2r-1,\varepsilon}(x)=B_\varepsilon(x)
   +N\sum_{j<r}\bigl[h_jJ_{j+2}(a)-C_{j+2}(a)K_j\bigr],
\qquad
F_{2r-1,\varepsilon}(y)=y^d B_{2r-1,\varepsilon}(\lambda y)
   -\widetilde P_\varepsilon(\lambda y).
$$

沿 $\varepsilon\downarrow0$ 取 $q\to0$ 且最终 $0<p<q$，这个平衡函数最终在 $(c/2,3c/2)$ 内有根 $w^{(r)}_\varepsilon$，且在闭区间上唯一。根存在与唯一性的结论也适用于空和，即前面的两项近似。 [固定阶截断根](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanFixedOrderRootDisplacement.eventually_unique_higher_truncated_gap_root)

设 $z_\varepsilon$ 最终为残商的 $k$ 阶导数在 $(0,1-q^2)$ 内的零点，则

$$
\frac{z_\varepsilon-\lambda w^{(r)}_\varepsilon}{\lambda N h_r}
\longrightarrow -\frac{c J_{r+2}(1)}{2d}.
$$
[固定阶位移极限](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanFixedOrderRootDisplacement.higher_gap_root_displacement)

有限和在深度一附近有一致的界与 Lipschitz 常数，两者可以依赖固定阶数。在实际零点处，积分递推留下深度 $1-z_\varepsilon$ 的误差 $-N A_r$。相对余项界给出该处的 $A_r/h_r\to J_{r+2}(1)$，而截断平衡函数在 $z_\varepsilon/\lambda$ 和 $w^{(r)}_\varepsilon$ 之间的割线斜率趋于 $2dc^{d-1}$。间距比 $p/q$ 可以振荡。若截断阶数也随 $\varepsilon$ 变化，还需要对该阶数一致的估计。

**三次截断后的四次位移。** 取 $r=2$ 时，上式给出 $B_{3,\varepsilon}(x)=B_{2,\varepsilon}(x)-N C_3(a)K(p,q)$，其中 $K(p,q)=K_1$，记对应的唯一截断根为 $w_{3,\varepsilon}$。此时 $h_2=p^4+p^2q^2+q^4$，相对余项界为 $0\le J_4(a)-A_2/h_2\le (7q/3) C_4(a)$。[三次截断的唯一根](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanQuarticRootDisplacement.eventually_unique_cubic_gap_root)

固定 $m$，沿任意共同滤子取 $a\to a_0>0$、$q\to0$ 且最终 $0\le p<q$。此时 $C_4(a)$ 最终有界且 $J_4(a)\to J_4(a_0)$，于是 $A_2/h_2\to J_4(a_0)$。[归一化四次余项](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanQuarticRootDisplacement.pairFourthResidual_tendsto)

沿上述三节点路径，在合格的实际零点 $z_\varepsilon$ 处取 $a=1-z_\varepsilon$，得到

$$
\frac{z_\varepsilon-\lambda w_{3,\varepsilon}}{\lambda N h_2}
\longrightarrow -\frac{c J_4(1)}{2d}.
$$

这里 $J_4(1)>0$，因为它是核 $(1+s)^{-(m+2)}$ 的正四阶余项在半轴上的积分质量。因此实际零点最终位于原坐标中的三次截断根 $\lambda w_{3,\varepsilon}$ 下方。[四次位移极限](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanQuarticRootDisplacement.quartic_gap_root_displacement)

**最深处为一的三节点阈值。** 固定 $0<a<1$，取深度 $t,a,1$，其中 $0<t<a$。当且仅当 $a>(3\sqrt5-5)/2$ 时，存在唯一首点 $t$ 使二次项系数为零。若 $a\le(3\sqrt5-5)/2$，该系数在整个可取区间严格为正。

上面的合流公式此时只有一个其余节点。令 $s=\sqrt{1-a}$，合流极限等于 $(3s-1-s^2)/(s^3(1-s)^3)$。分母为正，分子在 $0<s<1$ 的唯一零点是 $(3-\sqrt5)/2$。在阈值处，重合极限为零，互异节点的系数仍由固定尾部判据保持严格为正。这个阈值适用于恰好三个取样深度且最深处为一的设计。 [三节点精确阈值](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanThreeTailThreshold.singular_first_depth_iff)

**给定奇数点网格的末深。** 固定奇数 $M\ge3$ 和末深 $0<b<1$，允许其余 $M-1$ 个正深度在 $b$ 之下任意取值，且各节点互异。存在奇异网格的充要条件是 $H^{(M-1)}(b)<0$。若该导数非负，则每个允许网格的插值多项式中，$M-1$ 次项系数都严格为正。尾部已经给定时，仍用上面的合流判据判定是否存在奇异首点。 [内部末深判据](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanOddLastDepth.singular_grid_ending_at_iff)

在 $0<r<1$ 内，$H^{(M)}$ 严格为负，所以 $H^{(M-1)}$ 严格递减。若 $H^{(M-1)}(b)\ge0$，差商中值公式给出任意允许网格的系数非负。把首点向右移一小段并保持它在第二个节点之前，系数仍非负，固定尾部的割线界说明原系数严格为正。若 $H^{(M-1)}(b)<0$，连续性给出一个以 $b$ 为右端点的区间，其中该导数为负。将节点互异地取在此区间并保留末深 $b$，差商中值公式就给出负系数。固定这个网格的尾部，合流判据给出一个使系数为零的首点。 [差商中值公式](https://dlmf.nist.gov/3.3.E36)

当 $M=3$ 时，这个判据与前面的三点分类一致。在内部末深 $b$ 处，$H''(b)$ 严格为负恰当且仅当 $b>15/16$。在 $b=15/16$ 时，任意互异的允许网格仍有正系数。末深等于一的存在性由下面的端点构造给出。

**点数增长时的末深阈值。** 写奇数点数为 $M=n+1$，其中 $n$ 为正偶数。记 $b_n$ 为 $H^{(n)}$ 在 $(0,1)$ 中的唯一零点。导数在这个区间严格递减。由末深判据，给定末深 $b\in(0,1)$，可以通过选择其余较浅的节点得到奇异网格，恰当且仅当 $b>b_n$。在 $b\le b_n$ 时，每组互异正节点的最高次插值系数都严格为正。三点网格给出 $b_2=15/16$。若除首点外的节点已经给定，就用固定尾部的合流判据。末深为一时用端点存在性结论。 [内点零点唯一性](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanOddGridAsymptotic.kernel_even_unique_root)

随 $n$ 沿正偶数趋于无穷，

$$
b_n=\frac12+\frac{\tfrac58\log n+\tfrac14\log(16\sqrt{2\pi})}{n}
       +o(n^{-1}).
$$

[末深阈值渐近式](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanOddGridAsymptotic.threshold_asymptotic)

阈值每增加两个节点就严格下降。对每个正偶数 $n$，有 $1/2<b_{n+2}<b_n$。因此在 $0<b\le1/2$ 时，每个允许的奇数网格都有严格正的最高次插值系数。固定 $1/2<b<1$，能选出奇异网格的点数从某个奇数起包含其后的每个奇数。若 $b=b_n$，则 $n+1$ 点的所有允许设计仍有正系数，$n+3$ 点已允许奇异设计。这里固定的是末深，各较浅节点可以随点数变化。 [相邻奇数点数的阈值](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanOddGridMonotone.threshold_successor_order)

对 $0<b<1$，写 $F(b)=(1+\sqrt{1-b})^{-2}$，则 $H(b)=4b^{-2}-2b^{-1}-F(b)$。对 $F$ 的正积分表示求导，得到

$$
\frac{F^{(n)}(b)}{n!}
=\frac{4}{\pi}\int_0^\infty
  \frac{u^2}{(1+u^2)^2(1+u^2-b)^{n+1}}\,du.
$$

取 $u=\sqrt{(1-b)x/(1-x)}$。提出因子 $(2/\pi)(1-b)^{1/2-n}$ 后，积分密度化为 $x^{1/2}(1-x)^{n+1/2}/(1-bx)^2$。对 $n\ge2$ 和 $0<x<1$，此密度介于 $x^{1/2}(1-x)^{n+1}$ 与 $x^{1/2}(1-x)^{n-2}$ 之间。两端积分乘以 $n^{3/2}$ 都趋于 $\Gamma(3/2)$，夹逼对整个 $0<b<1$ 一致有效。

固定 $b$ 后，极点项与根号项的比含有指数因子 $((1-b)/b)^n$。在 $1/2$ 两侧分别固定一个深度，指数因子压过阶数的幂，使 $H^{(n)}$ 在左侧为正、右侧为负，故 $b_n\to1/2$。在零点处，两项相等，归一化给出

$$
\frac{(b_n/(1-b_n))^n}{n^{5/2}}\longrightarrow16\sqrt{2\pi}.
$$

取对数得到 $n\log(b_n/(1-b_n))=(5/2)\log n+\log(16\sqrt{2\pi})+o(1)$。对数比值在 $1/2$ 处的一阶系数为 $4$，故 $b_n-1/2=O(\log n/n)$。将二阶余项乘以 $n$ 后仍趋于零，得到深度的渐近式。 [欧拉 Beta 积分](https://dlmf.nist.gov/5.12.E3) · [Gamma 比值](https://dlmf.nist.gov/5.11.E12)

**最深处为一的奇异设计。** 对每个奇数 $M\ge3$，都存在一个严格递增的正深度网格，含 $M$ 个节点，最深处为 $r=1$，且 $D_{\mathrm{tail}}=0$。先取一个奇异的内部网格，把它平移到最深节点恰好为一。由严格递减性，新的系数为负。固定其余深度，把首个深度记作 $t$。在零到首个深度平移后取值的区间内，任意两节点始终互异。差商公式把系数写成各节点函数值除以相应节点差的乘积，再求和。乘上 $t^2$ 后，首项在零处的奇性消失，所得函数可连续延拓。它在零处的值为 $4/\prod_{i=1}^{M-1}(-r_i)>0$，因为 $M-1$ 为偶数。它在平移后网格处为负。因此首个深度存在一个正值使系数为零，最深处仍为一。 [Lean 存在性定理](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointSingularDesign.singular_right_endpoint_exists) · [差商公式](https://dlmf.nist.gov/3.3.E35)

**手工推导。** 各节点减去首个深度便得到固定偏移量。原网格是该平移族的右端点，从左侧趋近时，由下文的端点定理得到平方根倒数的放大率。这样的网格对每个奇数重数上界 $M\ge3$ 都存在。该放大率衡量每个固定网格上带符号读数与带符号权重的最坏情形误差。 [平方根倒数放大率](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointSamplingStability.translated_endpoint_inverse_norm)

这里的有限反演要求已知重数上界和精确读数。对实际零点，临界线位置由已冻结的经典黎曼猜想定理给出，应用任何有限取样判据时，都要求实际重数落在所选上界以内。[临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)

**固定有限网格的精确误差放大率。** 对任意 $M\ge2$，取 $0=u_0<\cdots<u_{M-1}<1$，仍按上文定义 $b$、$r_i$、$k_i$ 和 $D(t)$。固定这些偏移，记 $A_t w=(C_w(k_i))_i$ 为从 $M$ 个实重数权重到 $M$ 个读数的映射，两边都用最大范数。在可逆的平移位置，$\|A_t^{-1}\|_{\infty\to\infty}$ 是每单位读数误差能引起的最大权重误差，其中读数误差可取任意符号。

在平移后的深度处，用 $K_t$ 插值 $H$，用 $N_{t,y}$ 插值归一化读数 $y_i/((1+k_i)r_i^2)$，并记 $L_t(y)=[r^{M-1}]N_{t,y}$。令 $T$ 把原权重映射到上文多项式 $G(r)/r$ 的系数。乘上 $D(t)$ 后的逆满足
$$
D(t)\,T(A_t^{-1}y)
=L_t(y)(1+rK_t(r))-D(t)rN_{t,y}(r).
$$
这里把 $T(A_t^{-1}y)$ 写成对应的多项式，右边的 $M$ 次项相消。若 $D(c)=0$，沿允许且可逆的平移位置逼近 $c$，这个缩放后的逆在算子范数下趋于秩一映射 $y\mapsto L_c(y)T^{-1}(1+rK_c(r))$。该方向的多项式常数项为一。取 $c$ 处的读数 $y_i=(1+k_i)r_i^2 r_i^{M-1}$，可使 $L_c(y)=1$，所以该泛函也非零。对每个固定的 $M\ge2$ 点阵列，只要给定允许的奇异平移，以上极限和双侧逆公式均成立。[缩放后取样逆的秩一极限](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointSamplingStability.translated_scaled_inverse_limit)

对奇数点网格，若 $0<c<b$，则 $|t-c|\,\|A_t^{-1}\|_{\infty\to\infty}$ 从左右两侧都趋于同一个有限正数，即秩一映射的范数除以 $|D'(c)|$。若 $D(b)=0$，最大深度在 $b$ 达到一。令 $s=\sqrt{b-t}$，末点的 $H(1-s^2)=(1-s)^{-2}$ 在 $s=0$ 的导数为二。其余深度只改变 $s^2$，对该导数的贡献为零。因此
$$
\lim_{t\uparrow b}\frac{D(t)-D(b)}{\sqrt{b-t}}
=\frac{2}{\prod_{j<M-1}(u_{M-1}-u_j)}>0.
$$
于是 $\sqrt{b-t}\,\|A_t^{-1}\|_{\infty\to\infty}$ 从左侧趋于有限正数，等于秩一映射的范数除以上式系数。常数依赖固定的支撑范围和偏移。在实际 zeta 零点的读数上应用这些放大率，需要独立确立重数上界。[内点放大率](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointSamplingStability.translated_interior_inverse_norm) · [平方根系数](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointSamplingStability.translated_endpoint_sqrt_slope) · [端点放大率](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointSamplingStability.translated_endpoint_inverse_norm)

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

进一步控制高阶矩后，仍可构造读数指数接近的两组权重。固定整数 $q\ge2$。取 $n\ge2$ 和 $\lambda=(2n)^{-q}$，在重数一处放置公共质量 $1-\lambda$。余下质量分别放在 $n+J$ 的偶数和奇数条件律上，其中 $J\sim\mathrm{Bin}(n,1/2)$，条件取 $J$ 的奇偶。两条件律各归一为一，且 $\mathbb E J=n/2$。因而混合权重的一阶矩相同，且各自的 $q$ 阶矩至多 $1-\lambda+\lambda(2n)^q=2-\lambda$。两条尾部分处不同重数，故一阶矩加权距离恰为 $3n\lambda$。

两条件律生成函数的差为 $2^{1-n}z^n(1-z)^n$。以 $z=1-y$ 代入后，剖面差的绝对值为 $\lambda 2^{1-n}[y(1-y)]^n$。因 $y(1-y)\le 1/4$ 且 $y(1-y)\le y$，剖面差至多 $\lambda 8^{1-n}y$。全实轴积分中 $y=r/(1+u^2)$，$0\le r\le1$，故积分差至多 $\pi\lambda 8^{1-n}$。相同的一阶矩使常数项相消。乘 $1+k\le2$ 得 $\|C_w-C_v\|_\infty\le2\pi\lambda 8^{1-n}$。 [冻结的反例族定理](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityMomentInstability.bounded_moment_coefficient_instability)

若允许误差 $\delta$，选取与 $\log(1/\delta)$ 成正比的 $n$。这一反例族给出至少与 $(\log(1/\delta))^{1-q}$ 同阶的误差下界，排除了这一类权重上的任意正指数 Hölder 反演。每一对权重内部的一阶矩相同，其共同值可随 $n$ 变化。这里的结论适用于抽象重数权重。若要用于实际零点，还需证明存在相应的零点重数分布。

**联合矩约束下的对数稳定性。** 固定整数 $q\ge1$，设 $w,v$ 是正整数重数上的两组非负权重，其 $q$ 阶矩可求和且两者之和至多为四。存在只依赖于 $q$ 的常数 $A_q>0$，使得对任意 $0<\delta<1$，全曲线误差 $\|C_w-C_v\|_\infty\le\delta$ 时有
$$
\sum_{m\ge1}m|w_m-v_m|\le \min\{4,A_q[\log(1/\delta)]^{1-q}\}.
$$
两组权重的总质量和一阶矩均允许不同。$q=1$ 时得到常数界。$q\ge2$ 时，该界随误差容限趋零而趋零。限定在各自的 $q$ 阶矩至多为二的概率权重类上，奇偶构造和此上界给出同一对数阶。 [冻结的对数稳定性定理](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityMomentStability.bounded_moment_coefficient_stability)

记 $f=F_w-F_v$、$g=G_w-G_v$。读数 $k=0$ 将一阶矩之差乘以 $4\pi$，因此把系数曲线之差还原到深度 $r$ 后有 $|g(r)|\le2\delta$。两个一阶矩的和至多为四，剖面界 $0\le F_w(y)\le yS_1(w)$ 又给出 $|g(r)|\le 4\pi r$。对这两个上界取几何平均，再应用 Abel 复合。分母中的 $r\sqrt{z-r}$ 与几何平均中的 $\sqrt r$ 约去后，留下积分为 $\pi$ 的核 $1/\sqrt{r(z-r)}$。于是对 $0<z\le1$，
$$
\left|\int_0^z f(y)y^{-3/2}\,dy\right|\le\sqrt{8\pi\delta}.
$$

在 $z\in[3/4,1]$ 处取左侧长度为 $h$ 的区间，其中 $0<h\le1/2$。两个一阶矩的和控制 $f$ 的变化，区间内各值与 $f(z)$ 的差至多 $4h$。权重 $y^{-3/2}$ 在该区间至少为一，因此从原函数的两个端点值得到 $|f(z)|\le 2\sqrt{8\pi\delta}/h+4h$。容限充分小时取 $h=\delta^{1/4}$ 即得到剖面差的统一控制，包含端点 $z=1$。

剖面差给出 $\sum_{m\ge1}(w_m-v_m)t^m=f(1)-f(1-t)$。上述统一剖面界在这两点均适用。把此级数截到 $2N$ 项，在 $0\le t\le1/100$ 上，丢弃项的绝对值合计至多 $4(1/100)^{2N+1}$。将区间仿射变换到 $[-1,1]$ 后，Chebyshev 的端点导数界控制原点处的系数。对前 $N$ 项，截断误差经系数估计仍指数衰减。容限充分小时取 $N$ 与 $\log(1/\delta)$ 成正比便同时控制了这 $N$ 项的读数误差。余下的一阶矩加权距离由高阶矩控制，至多为 $4/(N+1)^{q-1}$。在较大的容限下，全部加权距离由一阶矩之和控制，至多为四。

**实际零点权重的矩预算。** 固定 Cauchy 尺度 $a\ge0$。对第 $j$ 个不同的非平凡零点，记其带符号纵坐标和解析重数为 $\gamma_j$ 和 $m_j$，并记 $W_m=\sum_{j:m_j=m}P_a(\gamma_j)$。对每个整数 $q\ge1$，

$$
Q_q(W)=\sum_{m\ge1}m^q W_m=\sum_j m_j^q P_a(\gamma_j)<\infty .
$$

在 $h=10,11,\ldots$ 对应的单位高度窗 $h<|\gamma_j|\le h+1$ 上，两侧零点的总重数至多为 $256\log(h+3)$。窗内重数的 $q$ 次幂和至多为总重数的 $q$ 次幂，而 $P_a(\gamma_j)\le a/(\pi h^2)$。固定 $q$ 后，充分大的窗由可求和的 $h^{-3/2}$ 乘常数控制。$|\gamma_j|\le10$ 的部分只有有限个零点。按解析重数对这个非负可求和级数分组，得到等式。尺度为零时，密度 $P_0$ 恒为零，所以这些矩也为零。[实际零点的高阶矩](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualMultiplicityMoments.actual_multiplicity_moment)

若非负比较权重 $v$ 的 $q$ 阶矩级数可求和，取 $B=\max\{1,(Q_q(W)+Q_q(v))/4\}$。将两组权重同除以 $B$ 后，其矩之和至多为四。设两条完整读数曲线在 $k\in[0,1]$ 上的误差一致地不超过 $\delta$，其中 $0<\delta<B$。完整系数对权重线性，因此归一化后的误差至多为 $\delta/B$。换回原权重后，得到

$$
\sum_{m\ge1}m|W_m-v_m|\le B\min\!\left\{4,\frac{A_q}{(\log(B/\delta))^{q-1}}\right\}.
$$

若比较族的 $Q_q(v)$ 有共同上界，可用该上界选定同一个 $B$。每个正尺度都给每个零点正权重。因此在同一组实际零点上改变正尺度，会得到支撑相同的重数权重。抽象下界使用的奇偶反例支撑不同，故不能通过改变这里的正尺度取得这对反例。指定算术比较族内的尖锐下界仍是开放问题。

**给定一阶矩。** 对整数 $q\ge2$，设 $w$ 是正整数重数上的概率权重，$q$ 阶矩至多为二。可取的一阶矩 $s$ 恰为区间 $[1,1+(2^q-1)^{-1}]$。对每个正整数 $m$，割线不等式 $m^q\ge1+(2^q-1)(m-1)$ 成立，且在 $m\ge3$ 时严格。按权重求和得到上端点。把质量 $2-s$ 和 $s-1$ 分别放在重数一和二处，就实现了区间内的每个值。下端点的权重全在重数一。上端点的割线不等式必须取等，因此也只有这个两点分布。[可行区间](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityFixedMean.admissible_mean_iff) · [端点唯一性](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityFixedMean.admissible_endpoint_unique)

固定任一内点 $s$，令 $t=(2^q-1)(s-1)$ 和 $\tau=\min(t,1-t)/2$。对每个整数 $n\ge2$，取前面的奇偶反例，记它们归一化的一阶矩为 $u=(2^q-1)(s_n-1)\in[0,1]$。保留各反例的比例 $\tau$，剩下的质量来自共同的两点分布，其归一化一阶矩为 $(t-\tau u)/(1-\tau)$。该值在 $[0,1]$ 内，因此混合恰好达到 $s$，两组权重均支撑于 $m\le2n$，且各自的 $q$ 阶矩至多为 $2-(1-t)/2-\tau/(2n)^q$。共同部分在两组权重之差中消去，一阶矩加权距离恰为 $3n\tau/(2n)^q$，整条曲线的差至多为 $2\pi\tau/((2n)^q8^{n-1})$。[固定一阶矩的反例](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityFixedMean.fixed_mean_coefficient_instability)

由于 $\tau$ 对固定的 $q,s$ 为正常数，上下界在每个内点仍给出 $(\log(1/\delta))^{1-q}$ 阶。两个端点各只有一组权重，因而对应类内的逆模为零。这个结论适用于抽象概率权重。实际零点能否实现相应的反例权重仍是开放问题。

[^nyman-de-boor-2005]: Carl de Boor，*Divided Differences*，*Surveys in Approximation Theory* 1（2005），46–69 页。[arXiv:math/0502036v1](https://arxiv.org/abs/math/0502036v1)。
