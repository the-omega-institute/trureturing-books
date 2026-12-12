# 固定深度上限下弱间距权重的尖锐曲率渐近

纯锚定计算给出了间距权重为零时的最优曲率下界。间距总权重为正时，深度重合会产生奇异代价。纯锚定极小点可以位于具有非零斜率的上限端点、临界端点或内部。这三种情形中，锚定曲率与奇异项的平衡各有不同。[纯锚定下确界](appendix-m-nyman-weighted-sampling.md#thm-app-m-nyman-fixed-cap-radial-threshold)

::: {.theorem #thm-app-m-nyman-fixed-cap-weak-gap title="间距权重趋零时的尖锐曲率修正" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FixedCapWeakGap.fixed_cap_weak_gap_asymptotic"}
固定 $0<c<1$，将锚权归一为一。对充分接近零的每个 $\varepsilon>0$，给内、外间距项分配权重 $\varepsilon s(\varepsilon)$ 和 $\varepsilon(1-s(\varepsilon))$，其中 $s(\varepsilon)\in[0,1]$。令 $Q_c(\varepsilon)$ 为归一化成本 Hessian 在 $0<u<v\le1$ 和欧氏单位方向上的下确界。这里 $(u,v)$ 是变换后深度除以 $c$ 得到的坐标，归一化成本为 $c^3F(cu,cv)$。

令 $\rho$ 为 $P(x)=40-76x+53x^2-24x^3$ 在 $(0.82224,0.82225)$ 中的根，设 $m_*=\min(1,\rho/c)$ 和 $x=cm_*$，并记
$$
q_c(m)=\frac{8-7cm+6(cm)^2}{2(1-cm)m^5}.
$$

间距系数 $b$ 与锚定二次项系数 $A$ 为
$$
b=\frac{x^2-2x+4}{4m_*^2(2-x)(1-x)},
\qquad
A=\frac{30x^2-33x+36}{(1-x)m_*^7}.
$$
阶数 $n$ 与有效锚定系数 $a$ 满足
$$
(n,a)=
\begin{cases}
(1,P(c)/(2(1-c)^2)),& c<\rho,\\
(2,A+c(76-106c+72c^2)/(4(1-c)^2)),& c=\rho,\\
(2,A),& c>\rho .
\end{cases}
$$
此时 $a,b>0$。令 $k=(3b/(na))^{1/(n+3)}$，则
$$
\lim_{\varepsilon\downarrow0}
\frac{Q_c(\varepsilon)-q_c(m_*)}{\varepsilon^{n/(n+3)}}
=\left(1+\frac n3\right)ak^n.
$$
:::

::: proof
在曲率接近下确界的水平集上，锚定 Hessian 使较小深度远离零。锚定下界的等号条件迫使两深度都趋于 $m_*$，且单位方向两坐标之和趋零。记 $g=(v-u)/2$，内外间距 Hessian 分别乘以 $g^3$ 后趋于同一个系数 $b$。沿方向限制的分子光滑，分母为沿该直线变化的间距。由此得到的共同系数允许份额没有极限。

当 $c<\rho$ 时，均值 $m=(u+v)/2$ 满足 $1-m\ge g$，向内斜率贡献 $ag$。当 $c=\rho$ 时，斜率消失，径向二次项在半间距项上再贡献 $q_c''(1)g^2/2$。当 $c>\rho$ 时，恢复样本可保持均值 $m_*$，只需付出半间距项。在临界值及其上方，清分母后的混合项一次系数在 $x=\rho$ 处消失，因此优化方向后仍保留该二次系数。

令 $g=y\varepsilon^{1/(n+3)}$，比较化为在 $y>0$ 上求 $ay^n+b/y^3$ 的最小值。乘以正的三次幂将下界化为多项式不等式。试探样本取 $y=k$ 与反对角单位方向。其均值在 $c>\rho$ 时取 $m_*$，在 $c\le\rho$ 时取 $1-g$。完整证明由 Lean 内核检查。
:::

曲率超额在临界值以下为 $\varepsilon^{1/4}$ 阶，在临界值及其上方为 $\varepsilon^{2/5}$ 阶。对于每个固定的 $c\in(0,1)$，份额可以取区间两端。若让 $c$ 随 $\varepsilon$ 变化，还需对 $c$ 一致的估计，包括穿过临界值的情形。[弱间距与小上限的联动曲率](appendix-m-nyman-weighted-sampling.md#thm-app-m-nyman-joint-curvature-limit)
