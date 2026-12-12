# 三点加权取样的最优深度与成本

三点反演中的取样深度与读数容差共同决定误差放大率。这里沿用原始三点读数及其反演矩阵 $L_{x,y}(t)$。[重数权重的恢复与取样](appendix-m-nyman-multiplicity-sampling.md) 固定总公差后，我们比较不同分配，并刻画哪些参数序列能逼近锐增益下界。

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

给定外根后，在内深度上最小化。将两个切片的最优内深度互换，分别给成本差一个上界和一个下界。两界的二次项与混合项在基准处具有相同系数，配平方后得到上述表达式。$t=1$ 时两成本完全相等，$\delta=0$ 时首项为 $K(1-t)/2$。对 $\delta>0$，当 $r\le C\delta$ 时二阶项为零。移动上限严格增加归一化最优成本，当且仅当 $r$ 大于尺度 $1$ 的实际外根 $\sqrt{1-v_\delta}$。

在 $r$ 接近实际外根时，需要把余项控制在截断距离本身的尺度上。

::: {.theorem #thm-nyman-weighted-actual-cap-penalty title="实际截断距离上的联合成本增量" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedActualCapPenalty.weighted_actual_cap_penalty"}
沿用正容差 $\alpha,\beta$、原加权问题的最优成本 $m_t(\delta)$ 和常数 $C,K$。令 $q(\delta)=\sqrt{1-v_1(\delta)}$，其中 $v_1(\delta)$ 是外读数容差为 $\alpha-\delta$ 时尺度一的最优外深度。记 $d=(r-q(\delta))_+$ 和 $\delta_-=(-\delta)_+$。在 $0<t\le1$、$\delta\le\alpha$ 内趋于 $(1,0)$ 时，

$$
\frac{m_t(\delta)}{t^3}-m_1(\delta)
=\frac K2d^2+KC\delta_-d+o(d^2+\delta_-d).
$$

这里的余项指对任意 $\varepsilon>0$，在充分小的合法邻域内，误差的绝对值至多为 $\varepsilon(d^2+\delta_-d)$。因此该邻域内 $d=0$ 时归一化成本与尺度一成本完全相等。
:::

两个成本来自同一个按内深度最小化的函数，分别取外根 $q$ 与 $q+d$。对充分小的正 $\delta$，该函数在 $q$ 处驻定。对 $\delta\le0$，根 $q$ 固定在端点零，沿合法方向的斜率为 $\delta_-$ 乘以趋于 $KC$ 的系数。沿两根之间的线段展开，曲率趋于 $K$，给出统一余项。

特别地，在 $\delta<0$ 且 $0<r=o(|\delta|)$ 的路径上，$d=r$，故归一化成本差为 $(KC+o(1))|\delta|r$。此时 $r^2=o(|\delta|r)$。

## 外侧阈值的单变量符号判据

::: {.theorem #thm-app-m-nyman-outer-transition-sign title="由外侧偏导数定位截断阈值" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedOuterTransitionSign.weighted_outer_transition_sign"}
固定锚点、内侧和外侧公差 $\alpha>\gamma\ge0$ 与 $\beta>0$。在变换坐标 $0<a<b\le1$ 中，物理深度为 $u=a(2-a)$ 和 $v=b(2-b)$。记 $F(a,b)$ 为尺度一的原加权逆算子代价在该坐标下的表达式。对每个 $0<b<1$，开区间 $0<a<b$ 上的内侧切片有唯一最小化点 $X(b)$。偏导数
$$
G(b)=\partial_b F(X(b),b)
$$
严格递增，且在 $(0,1)$ 中有唯一零点 $b_*$。在 $b_*$ 的左侧为负，右侧为正。对每个合法尺度 $t$，原问题最优设计的物理外侧深度为 $\min\{t,b_*(2-b_*)\}$。
:::

::: proof
内侧权重项给出 $F(a,b)\ge3\beta/[4a^2(b-a)]$。该项分子含有 $(1-b)^2+3\ge3$，分母其余正因子满足 $(2-a)(2-a-b)\le4$。固定外侧坐标时，代价在内侧切片的两端趋于无穷，因此最小值在一个紧子区间上达到。严格凸性给出唯一性，内点最小值满足 $\partial_aF=0$。

对 $b_1<b_2$，令 $z_i=(X(b_i),b_i)$。限制在连接 $z_1$ 和 $z_2$ 的线段上，严格凸性使两端导数严格有序。内侧方向的项消失，故 $(b_2-b_1)G(b_1)<(b_2-b_1)G(b_2)$。当 $\gamma<\alpha$ 时，尺度一的原问题最优外侧深度位于内部。其变换坐标中的内侧坐标是该切片的最小化点，外侧偏导数在该点消失。由物理深度的截断定律得到所述阈值。

完整证明由 Lean 内核检查。
:::

### 由外侧导数给出的误差界

::: {.theorem #thm-app-m-nyman-outer-residual title="导数残差控制阈值误差" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedOuterResidual.weighted_outer_residual"}
仍设 $\alpha>\gamma\ge0$ 且 $\beta>0$。令 $G(b)=\partial_b F(X(b),b)$，并令 $b_*$ 为其内点零点。对任意 $0<b_1<b_2<1$，
$$
G(b_2)-G(b_1)\ge\frac{27\beta}{8}(b_2-b_1).
$$
因此，对每个 $0<b<1$，
$$
|b-b_*|\le\frac{8|G(b)|}{27\beta},
\qquad
|b(2-b)-b_*(2-b_*)|\le\frac{16|G(b)|}{27\beta}.
$$
:::

::: proof
记内侧权重项为 $W$。展开 $(3a-2b)^2(3a+b)\ge0$ 可得 $a^2(b-a)\le4b^3/27$。分母其余正因子的乘积至多为四，分子至少为 $3\beta$，因此合法三角形上 $W\ge81\beta/16$。

函数 $-\log x-x^2/2$ 在 $0<x\le1$ 上凸。将其对 $a$ 使用两次，对 $b-a$ 使用一次，再用恒等式
$$
a^2+\tfrac12(b-a)^2=\tfrac32(a-b/3)^2+\tfrac13 b^2
$$
可知 $\log W-b^2/3$ 凸。其余对数项在合法三角形上也凸。在线段上取端点权重 $\theta$ 和 $1-\theta$，得到至少为 $\theta(1-\theta)(b_2-b_1)^2/3$ 的对数 Jensen 差。结合 $e^x\ge1+x$ 与 $W\ge81\beta/16$，可得 $W-(27\beta/16)b^2$ 凸。加上其余权重的凸性贡献后，$F$ 减同一二次项也凸。

沿连接两个 $(X(b_i),b_i)$ 的线段，端点处的内侧偏导均为零。比较 $F-(27\beta/16)b^2$ 沿线段的端点导数即得斜率下界。再与零点 $b_*$ 比较，并用 $|b(2-b)-b_*(2-b_*)|=|b-b_*|(2-b-b_*)$，即得两个误差界。

完整证明由 Lean 内核核验。
:::

估计使用在实际取到的内侧最小点处求得的精确偏导。若替换为近似值 $\widehat G$，独立的求值误差界 $|\widehat G-G(b)|\le\varepsilon$ 可给出物理误差界 $16(|\widehat G|+\varepsilon)/(27\beta)$。如何取得该求值误差界，以及均匀斜率系数的最优值，仍是两个待解问题。

### 用试算设计的两个偏导认证误差

::: {.theorem #thm-app-m-nyman-trial-gradient title="两个偏导共同控制两个物理深度误差" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTrialGradient.weighted_trial_gradient_certificate"}
设 $\alpha>\gamma\ge0$ 且 $\beta>0$。令 $(a_*,b_*)$ 为尺度一变换代价 $F$ 的内点驻点，其中 $a_*=X(b_*)$。对任意试算点 $0<a<b<1$，设 $|\partial_a F(a,b)|\le r_a$ 且 $|\partial_b F(a,b)|\le r_b$。记 $u(s)=s(2-s)$。则两个误差 $|u(a)-u(a_*)|$ 与 $|u(b)-u(b_*)|$ 分别不超过
$$
\frac{64}{81\beta}\sqrt{r_a^2+r_b^2}.
$$
:::

::: proof
在内侧权重项的对数中，两份 $-\log a$ 与一份 $-\log(b-a)$ 提供的二次项满足
$$
a^2+\frac{(b-a)^2}{2}-\frac{a^2+b^2}{4}
=\frac{(2a-b)^2+a^2}{4}.
$$
右端为凸函数。因此减去 $(a^2+b^2)/4$ 后，对数仍为凸函数。沿用下界 $81\beta/16$ 与指数切线估计，可得 $F-(81\beta/64)(a^2+b^2)$ 凸。

令 $d=(a-a_*,b-b_*)$。比较减去二次项后的函数在线段两端的导数。原函数在驻点一端的梯度为零，因而 $(81\beta/32)\|d\|_2^2\le\nabla F(a,b)\cdot d$。由柯西–施瓦茨不等式，$\|d\|_2\le32\sqrt{r_a^2+r_b^2}/(81\beta)$。深度映射在 $[0,1]$ 上的 Lipschitz 常数为二。

完整证明由 Lean 内核核验。
:::

两个偏导界须在同一个合法试算点成立。取 $(\alpha,\beta,\gamma)=(1,1,0)$ 和 $(a,b)=(0.50446777,0.96664807)$。用精确有理数求值可知，两个偏导的绝对值都不超过 $10^{-5}$。每个物理深度误差都不超过 $3/250000$。

### 有限尺度的试算证书

::: {.theorem #thm-app-m-nyman-capped-trial title="调整后的梯度与上限松弛量控制两个物理深度误差" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedCappedTrial.weighted_capped_trial_certificate"}
设 $0<t<1$、$\alpha,\gamma\ge0$ 且 $\beta>0$。令 $c=1-\sqrt{1-t}$ 和 $\mu=81\beta/32$。对于合法试算点 $(a,b)$，其中 $0<a<b\le c$，取 $\lambda\ge0$ 及上界
$$
R\ge\sqrt{\bigl(\partial_a F(a,b)\bigr)^2+\bigl(\partial_b F(a,b)+\lambda\bigr)^2}.
$$
相对于同一尺度下实际取到的最优设计，变换坐标中的欧氏距离不超过下式的一半。两个物理深度误差分别不超过
$$
\frac{R+\sqrt{R^2+4\mu\lambda(c-b)}}{\mu}.
$$
:::

::: proof
记 $\Delta$ 为变换坐标中从最优设计指向试算点的向量。线段两端同在受上限约束的三角形内，最优点沿该线段的方向导数非负。由 $F$ 减去 $\mu(a^2+b^2)/2$ 后的凸性，有 $\mu\|\Delta\|_2^2\le\nabla F(a,b)\cdot\Delta$。将外侧偏导加上再减去 $\lambda$。最优点在变换坐标中的外侧坐标不超过 $c$，因而由柯西–施瓦茨不等式得到
$$
\mu\|\Delta\|_2^2\le R\|\Delta\|_2+\lambda(c-b).
$$
解该二次不等式，再使用物理深度映射的 Lipschitz 常数二。

完整证明由 Lean 内核检查。
:::

当试算点位于上限时，即使乘子严格为正，松弛项也为零。取权重 $(1,1,0)$、尺度 $t=399/400$ 与上限处的试算点 $(25210203/50000000,19/20)$。精确有理数求值验证，取乘子 $3302293/500000$ 时，调整后的两个偏导的绝对值都不超过 $10^{-5}$。两个物理深度误差各不超过 $3/250000$。若使用近似算术，$R$ 的上界须计入同一合法试算点上两个调整后偏导的求值误差。

上述固定模数适用于各个上限。内权项分母中的 $a$ 和 $b-a$ 都不超过 $c$，这给出更强的模数，并可代回同一试算证书。

::: {.theorem #thm-app-m-nyman-capped-curvature title="联合曲率的增长阶为上限的负五次幂" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedCappedCurvature.weighted_capped_curvature_bounds"}
设 $0<c\le1$、$\alpha,\gamma\ge0$ 且 $\beta>0$。若 $F(a,b)-m(a^2+b^2)/2$ 在三角形 $0<a<b\le c$ 上凸，称 $m$ 为联合曲率模数。$81\beta/(32c^5)$ 是一个联合曲率模数，且任一联合曲率模数满足

$$
m\le\frac{128(88\alpha+256\beta+16\gamma)}{c^5}.
$$

:::

::: proof
内权项的分母为 $a^2(2-a)(b-a)(2-a-b)$。将 $a$ 和 $b-a$ 各除以 $c$ 后，$-2\log a$ 和 $-\log(b-a)$ 给出与 $c^{-2}$ 成比例的二次曲率。内侧权重项的正下界为 $81\beta/(16c^3)$，再用指数的切线不等式，把对数的曲率估计转成原项的联合曲率，得到 $c^{-5}$ 的增长阶。求上界时，对 $(c/4,c)$ 和 $(c/2,c)$ 应用中点凸性。两端点代价均受 $(88\alpha+256\beta+16\gamma)/c^3$ 控制，而坐标间距的平方为 $c^2/16$。

完整证明由 Lean 内核检查。
:::

固定权重后，上下界确定了 $c$ 的幂次。以下将该下界用作试算证书的曲率模数。前面的唯一性定理表明，对每个 $0<t\le1$，包括单位尺度，都有唯一的最优设计。

::: {.theorem #thm-app-m-nyman-scaled-capped-trial title="尺度依赖曲率收紧两个物理深度误差界" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedCappedCurvature.weighted_scaled_capped_trial_certificate"}
设 $0<t\le1$、$\alpha,\gamma\ge0$ 且 $\beta>0$。令 $c=1-\sqrt{1-t}$、$m=81\beta/(32c^5)$。尺度 $t$ 下存在使代价最小的设计。对任意合法试算点 $(a,b)$、非负乘子 $\lambda$ 和上述调整后梯度范数的上界 $R$，试算点到该设计的变换坐标欧氏距离至多为

$$
\frac{R+\sqrt{R^2+4m\lambda(c-b)}}{2m}.
$$

两个物理深度误差各至多为此值的两倍。
:::

::: proof
以尺度依赖曲率代入可行线段上的估计。约束在得到的二次不等式中贡献 $\lambda(c-b)$，物理深度映射的利普希茨常数为二。

完整证明由 Lean 内核检查。
:::

在单位尺度上，$m=81\beta/32$。取 $t=3/4$ 时，上限为 $1/2$。当试算点达到上限，松弛项为零，物理深度误差界 $2R/m$ 为固定试算点、乘子和 $R$ 时使用单位尺度曲率模数所得误差界的三十二分之一。对权重 $(1,1,0)$，取试算点 $(3383422951/10000000000,1/2)$ 及乘子 $5968430041207/10000000000$。精确代入有理数可得两个调整后偏导的绝对值均不超过 $10^{-6}$。取 $R=3/2000000$，两个物理深度误差各不超过 $1/27000000$。

## 精确内读数

::: {.theorem #thm-app-m-nyman-weighted-zero-inner-transition title="精确内读数下的外深度转折" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedZeroInnerTolerance.weighted_zero_inner_transition"}
设 $\beta=0$、$\alpha>0$ 且 $\gamma>0$。对于每个 $0<t\le1$，原加权代价在 $0<x<y\le1$ 上有唯一最优点。其实际外深度为 $ty=\min(t,v_*)$，其中 $1/2\le v_*\le1$，且 $v_*=1$ 当且仅当 $\alpha\le\gamma$。
:::

::: proof
沿用上面的变换坐标，归一化代价分别以 $3\alpha/(4a)$ 和 $3\gamma/[4(b-a)]$ 为下界。锚点项使次水平集远离零内深度，外读数项使它远离节点碰撞。经过任意合法点的次水平集都包含于合法三角形内的一个紧集，因而最小值能够取到。外读数项的分母含 $b$ 和 $b-a$，两者共同确定 $(a,b)$。它们的负对数之和沿任意非退化线段严格凸。由同样的嵌套三角形论证得到精确的外深度上限。尺度 $1/2$ 的径向比较使最优点取到该尺度的外端点，因而 $v_*\ge1/2$。尺度一的端点比较在 $\gamma\ge\alpha$ 时利用锚点项严格下降，在 $\gamma<\alpha$ 时利用向内移动带来的改进。
:::

### 最佳曲率的极限系数

::: {.theorem #thm-app-m-nyman-capped-curvature-limit title="最佳曲率的极限系数可达" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeightedCappedLimit.weighted_capped_curvature_limit"}
固定 $\alpha,\gamma\ge0$ 和 $\beta>0$。对 $0<c\le1$，令 $m(c)$ 为使 $F(a,b)-m(a^2+b^2)/2$ 在 $0<a<b\le c$ 上凸的实数 $m$ 的上确界。当 $c\downarrow0$ 时，$c^5m(c)$ 收敛到一个正数。该极限是下式可达的最小值
$$
\min_{0<u<1,\,\|h\|_2=1}D^2G(u,1)[h,h],
\qquad
G(u,v)=\alpha\left(\frac1{u^2v}+\frac1{uv^2}\right)
       +\frac{\beta}{u^2(v-u)}+\frac{\gamma}{v^2(v-u)}.
$$

对每个 $0<u<v<1$ 及 $\|h\|_2=1$，$D^2G(u,v)[h,h]$ 严格大于该最小值。
:::

::: proof
当 $0<c\le1$ 时，在 $0<u<v\le1$ 上令 $G_c(u,v)=c^3 F(cu,cv)$。这个有理函数族光滑延伸到 $c=0$，在那里等于 $G$。它的方向二阶导数局部一致收敛到 $G$ 的方向二阶导数。内权项为各单位方向给出对 $0\le c\le1$ 一致的下界 $3\beta/[8u^2(v-u)]$。固定一个内点给出有界的比较值，因此所有最小点都落在远离 $u=0$ 和 $u=v$ 的同一个紧集上，可以由一致收敛交换极限与最小值。Hessian 判据经连续性延伸到上边界，故 $c>0$ 时的最小值等于 $c^5m(c)$。由于 $G$ 是 $-3$ 次齐次函数，$(u,v)$ 处的方向二阶导数等于同一方向在 $(u/v,1)$ 处读数的 $v^{-5}$ 倍。由其正性，$v<1$ 时曲率沿相同方向严格下降至上边界，因此每个使曲率最小的深度对都满足 $v=1$。

开凸域上的 Hessian 判据见 Boyd 与 Vandenberghe 的 *Convex Optimization* §3.1.4。完整证明已经 Lean 内核核验。 [Convex Optimization](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=85)
:::

固定权重后，极限系数可由一元最小化求出，即沿上边界取 Hessian 的较小特征值，再对内坐标取最小值。

#### 仅内权非零时的精确系数

::: {.theorem #thm-app-m-nyman-pure-inner-curvature-limit title="纯内权情形的极限系数公式" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/PureInnerCurvatureLimit.pure_inner_curvature_limit"}
令 $\alpha=\gamma=0$，固定 $\beta>0$。存在唯一实数 $r>2$ 满足
$$
-12r^6+88r^5-172r^4+192r^3-255r^2+234r-72=0.
$$
归一化曲率 $c^5m(c)$ 收敛到
$$
\beta\,\frac{8(1+r)^5(2r-3)}{r^2(3r-4)(2r^2+3)}.
$$
在极限问题中，Hessian 在截断三角形和单位方向上的最小值等于这个系数。每个达到最小值的深度对都是 $(r/(1+r),1)$。
:::

::: proof
由最佳曲率极限定理，每个最小点都在 $v=1$。在该边界上令 $r=u/(1-u)>0$。在归一化深度坐标 $(u,v)$ 中，$G/\beta$ 的 Hessian 等于下列矩阵乘以 $2(1+r)^5/r^4$
$$
\begin{pmatrix}
r^2-2r+3 & r-r^2\\
r-r^2 & r^2
\end{pmatrix}.
$$
矩阵的行列式是 $2r^2$，迹为 $2r^2-2r+3$。当 $0<r\le2$ 时，缩放后的行列式除以迹给出至少为 $30$ 的下界。在 $r=5$ 处，与 $(1,21/25)$ 同向的单位方向给出的值严格小于 $30$。因此，使曲率最小的比例必在 $r>2$，此时两个特征值不同。

记上面矩阵的较小特征值为 $\mu$。在最小点对 $2(1+r)^5\mu/r^4$ 求导，并利用 $\mu^2-(2r^2-2r+3)\mu+2r^2=0$，得 $(3r-4)(2r^2+3)\mu=4r^2(2r-3)$。消去 $\mu$ 即得定理中的多项式。令 $r=2+x$ 并将多项式方程除以 $x^3$，得到
$$
208/x^3+750/x^2+929/x+416=12x+56x^2+12x^3.
$$
在 $x>0$ 上，左侧严格递减，右侧严格递增。因此达到最小值的比例是该多项式在 $r>2$ 上的唯一根。代入 $\mu$ 的表达式即得系数。

完整证明已经 Lean 内核核验。
:::

#### 仅外权为正时的精确系数

::: {.theorem #thm-app-m-nyman-pure-outer-curvature-limit title="纯外权系数在延拓边界上取得" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/PureOuterCurvatureLimit.pure_outer_curvature_limit"}
令 $\alpha=\beta=0$，固定 $\gamma>0$。对 $0<c\le1$，令 $m(c)$ 为使 $F(a,b)-m(a^2+b^2)/2$ 在 $0<a<b\le c$ 上凸的实数 $m$ 的上确界。则
$$
\lim_{c\downarrow0} c^5m(c)=\gamma(7-\sqrt{41})
$$
极限代价 $G(u,v)=\gamma/[v^2(v-u)]$ 在延拓域 $0\le u<v\le1$ 与欧氏单位方向上的最小方向曲率为 $\gamma(7-\sqrt{41})$，且在 $(0,1)$ 的某个单位方向取得。延拓域中的其余深度对在每个单位方向上都给出严格更大的值。沿 $v=1$ 和 $u\downarrow0$ 的合法深度对可逼近原域 $0<u<v\le1$ 上的下确界。
:::

::: proof
在 $0<v\le1$ 时，归一化代价 $c^3 F(cu,cv)$ 在 $u=0$ 处有光滑延拓。对 $0\le c\le1$，其单位方向 Hessian 有一致下界 $3\gamma/[8v^2(v-u)]$。固定一个边界试点即可给出最小值的上界。下界将最小点限制在同一个远离 $u=v$ 的紧集上，由连续性可交换极限与最小值。Hessian 判据与由合法深度逼近的连续性表明，当 $c>0$ 时延拓域的最小值等于 $c^5 m(c)$。

在 $c=0$ 时，Hessian 随 $v$ 按 $v^{-5}$ 缩放。相对间隔 $(v-u)/v=1$ 时，提出 $\gamma$ 后的归一化矩阵为 $\left(\begin{smallmatrix}2&-4\\-4&12\end{smallmatrix}\right)$。用平方和比较二次型可知，缩小相对间隔会在每个单位方向上严格增加曲率。相对间隔为一时的较小特征值是 $7-\sqrt{41}>0$，所以 $v<1$ 也会严格增加曲率。

完整证明经 Lean 内核核验。
:::

#### 仅有锚权时的精确系数

::: {.theorem #thm-app-m-nyman-pure-anchor-curvature-limit title="等深角点达到纯锚权的曲率系数" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/PureAnchorCurvatureLimit.pure_anchor_curvature_limit"}
令 $\beta=\gamma=0$ 并固定 $\alpha>0$。设 $m(c)$ 是使 $F(a,b)-m(a^2+b^2)/2$ 在 $0<a<b\le c$ 上为凸函数的实数 $m$ 的上确界。则
$$
\lim_{c\downarrow0} c^5 m(c) = 4\alpha .
$$
在延拓域 $0<u\le v\le1$ 上，极限代价 $G(u,v)=\alpha(u^{-2}v^{-1}+u^{-1}v^{-2})$ 在任何欧氏单位方向的 Hessian 值都至少为 $4\alpha$。在 $(1,1)$，存在取等的单位方向。延拓域内其余深度对的每个单位方向都给出严格更大的曲率。
:::

::: proof
当 $0\le c\le1/2$ 时，归一化锚代价在正深度处光滑延拓到等深边界。第一项的对数曲率与第二项的凸性给出单位方向 Hessian 下界 $3\alpha/(4u^2v)$。此界将最小点限制在远离 $u=0$ 的共同紧集上。联合连续性给出最小值的收敛。Hessian 判据与从严格有序深度逼近时的连续性保证延拓域上的最小值等于小正尺度的 $c^5m(c)$。

在 $c=0$，齐次性将 Hessian 化为边 $v=1$ 上的值乘以 $v^{-5}$。平方和分解表明，在这条边上，方向 Hessian 随 $x=1/u$ 严格增加。当 $x=1$ 时，将其矩阵除以 $\alpha$ 得到对角元为 $8$、非对角元为 $4$ 的矩阵，较小特征值为 $4$，对应的单位特征向量与 $(1,-1)$ 平行。合法深度对沿 $v=1$、$u\uparrow1$ 逼近该角点。

完整证明由 Lean 内核检查。
:::

#### 固定上限的径向阈值

令锚权为一、两个间距权为零。记 $F_c$ 为归一化代价，$q_c(m)$ 为其在等深点 $(m,m)$ 沿单位反对角方向 $d_-=(1,-1)/\sqrt2$ 的曲率。令 $P(x)=40-76x+53x^2-24x^3$。

::: {.theorem #thm-app-m-nyman-fixed-cap-radial-threshold title="固定上限的径向极小值与分离样本" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FixedCapAnchorRadial.fixed_cap_anchor_radial_threshold"}
对任意实数 $c,m$，若 $m>0$ 且 $cm<1$，则

$$
q_c(m)=\frac{8-7cm+6(cm)^2}{2(1-cm)m^5},\qquad q_c'(m)=-\frac{P(cm)}{2(1-cm)^2m^6}.
$$

$P$ 的唯一实根 $\rho$ 位于 $(0.82224,0.82225)$。对每个 $0<c<1$，$q_c$ 在 $0<m\le1$ 上的唯一极小点是 $\min(1,\rho/c)$。若 $c>\rho$，存在 $0<u<v\le1$，使 $F_c$ 在 $(u,v)$ 沿 $d_-$ 的曲率严格小于 $q_c(1)$。取 $c=1/2$，$F_c$ 在 $(1/2,1)$ 沿单位方向 $(-7/25,24/25)$ 的曲率严格小于 $q_{1/2}(3/4)$。
:::

在等深点沿反对角线求两次导数得到曲率公式，$P$ 的符号决定径向单调性，连续性把内部极小点相对于角点的严格改进传到分离样本。固定均值的例子给出 $1420488/78125<25472/1215$，表明同均值的对角曲率并非所有方向的下界。

#### 固定上限的精确曲率下确界

::: {.theorem #thm-app-m-nyman-fixed-cap-global-infimum title="固定上限的最优曲率与不可达性" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FixedCapAnchorRadial.fixed_cap_anchor_global_infimum"}
设 $0<c<1$，记 $m_* = \min(1,\rho/c)$。在全部分离深度 $0<u<v\le1$ 和全部欧氏单位方向 $d$ 上，$D_d^2F_c(u,v)$ 的下确界是 $q_c(m_*)$。每个这样的曲率值都严格大于该下确界。
:::

::: {.proof #pf-app-m-nyman-fixed-cap-global-infimum}
记 $m=(u+v)/2$ 为均值，$g=(v-u)/2$ 为半间距。沿正交归一的均值与间距方向表示 Hessian，并减去 $q_c(m_*)I$。由径向极小值，$q_c(m_*)$ 是每个 $m$ 处的对角曲率下界。正间距带来的附加项使间距方向的对角元严格为正。行列式可先消去正分母。当 $c<\rho$ 时，令 $c=\rho r/(1+r)$、$u/v=1/(1+2s)$、$v=1/(1+w)$，其中 $r,w\ge0$ 且 $s>0$。当 $c\ge\rho$ 时，令 $x=cm$，在 $x=\rho$ 两侧分别令 $x=\rho/(1+r)$ 和 $x=(\rho+r)/(1+r)$，其中 $r\ge0$。用 $P(\rho)=0$ 约化所得的系数多项式，再用 $\rho$ 的有理界核验系数非负，并在 $s>0$ 时得到严格为正的贡献。两个正主子式给出所有单位方向的严格下界。

对充分小的 $h>0$，$(m_*-2h,m_*-h)$ 是合法的分离深度对。由连续性，它沿 $d_-$ 的曲率趋于 $q_c(m_*)$。当 $m_*=1$ 时，这条路径仍然适用。完整证明由 Lean 内核验证。
:::

临界值 $c=\rho$ 决定给出精确极限的等深位置。这个下界适用于两个间距权均为零的纯锚代价。间距权为正时，相同等深点附近的 Hessian 可能出现奇性，因此间距权趋零时最优曲率是否收敛需要另行证明。

#### 弱锚权的五次根位移

::: {.theorem #thm-app-m-nyman-weak-anchor-curvature-limit title="弱锚权下曲率与极小深度的渐近律" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeakAnchorCurvatureLimit.weak_anchor_curvature_limit"}
固定外权 $\gamma>0$，令内权 $\beta=0$。对每个固定的 $\alpha>0$，记 $L(\alpha)$ 为极限代价
$$
G(u,v)=\alpha(u^{-2}v^{-1}+u^{-1}v^{-2})+\frac{\gamma}{v^2(v-u)}
$$
在 $0<u<v\le1$ 上的最小欧氏单位方向 Hessian 值。该最小值为正且可以取得，每个极小深度对都满足 $v=1$。在权重固定时，物理代价的最优凸性模量 $m(c)$ 满足 $c\downarrow0$ 时 $c^5m(c)\to L(\alpha)$。

令 $\alpha=\gamma\varepsilon$、$s=\varepsilon^{1/5}$、$k=(\sqrt{41}-5)/4$，并记
$$
A=\frac{6-20k+20k^2}{1+k^2},\qquad
B=\frac{6}{1+k^2},\qquad r_*=(4B/A)^{1/5}.
$$
当 $\varepsilon\downarrow0$ 时，
$$
\frac{L(\gamma\varepsilon)/\gamma-(7-\sqrt{41})}{s}\longrightarrow\frac54Ar_*.
$$
任取一族极小深度，均有 $u/s\to r_*$，且存在对所有极小选择通用的常数 $C>0$，使其取得最小值的欧氏单位方向 $(x,y)$ 在充分小的正 $\varepsilon$ 下满足 $|y-kx|\le Cs$。
:::

::: proof
两项权重均为正时，固定权重的曲率结论给出边 $v=1$ 上的最小值与小尺度极限。在这条边上去掉锚权项并提出 $\gamma$，外项 Hessian 的边界最小值在 $u=0$ 取得，最小特征空间由 $(1,k)$ 张成。取该方向并令 $u=r_*s$，得到阶为 $s$ 的曲率超额上界。对实际的极小单位方向 $(x,y)$，外项超额同时控制 $u$ 和 $(y-kx)^2$。因此 $x^2$ 有正下界，同一方向上的锚项 Hessian 据此将 $r=u/s$ 限制在远离零的范围内。

在所得的正比例紧区间上，相对于纯外项边界二次型的归一化差值连续延拓到 $s=0$。极小方向的坐标平方和坐标乘积趋于沿 $(1,k)$ 的单位向量所对应的值，极限修正为 $Ar+B/r^4$。非负的边界超额与固定方向试点分别给出归一化最小值的下界和上界。轮廓超额控制到唯一极小点 $r_*$ 的距离平方。

在实际极小深度 $u$ 处，再用同一深度上的单位特征向量试算。设 $z=y-kx$，两个方向的边界二次型之差为 $(5+\sqrt{41})z^2$。归一化修正对方向只通过 $x^2,xy,y^2$ 线性依赖。这三个量与特征向量对应值之差都含因子 $z$，商在单位圆上有界。修正的系数在所得的紧区间上也有界，所以同深度比较给出 $(5+\sqrt{41})z^2\le Ms|z|$，其中 $M$ 与极小选择无关。这就给出线性方向界。先固定权重令尺度上限趋于零，再令 $\alpha/\gamma$ 趋于零。

完整证明由 Lean 内核检查。
:::

#### 弱外权引起的四次根偏移

::: {.theorem #thm-app-m-nyman-weak-outer-curvature-limit title="弱外权的曲率与最小间距渐近式" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeakOuterCurvatureLimit.weak_outer_curvature_limit"}
固定锚权 $\alpha>0$，令内权 $\beta=0$。对每个固定的外权 $\gamma>0$，极限代价
$$
G(u,v)=\alpha(u^{-2}v^{-1}+u^{-1}v^{-2})+\frac{\gamma}{v^2(v-u)}
$$
在 $0<u<v\le1$ 上的欧氏单位方向 Hessian 取得正的最小值 $L(\gamma)$，所有取得最小值的深度对都在 $v=1$ 上。对应物理代价的最佳凸性模量 $m(c)$ 满足 $c^5m(c)\to L(\gamma)$，其中 $c\downarrow0$ 时权重固定。

令 $\gamma=\alpha\varepsilon$、$s=\varepsilon^{1/4}$，并记 $r_*=(6/5)^{1/4}$。当 $\varepsilon\downarrow0$ 时，
$$
\frac{L(\alpha\varepsilon)/\alpha-4}{s}\longrightarrow\frac{40}{3}r_*.
$$
对任意选取的最小深度族，都有 $(1-u)/s\to r_*$。
:::

::: proof
在固定正权重下，锚项和外项的方向曲率下界分别将最小点隔离在 $u=0$ 和 $u=v$ 之外。共同紧集上的连续性及 Hessian 判据给出物理模量极限。极限 Hessian 的 $v^{-5}$ 齐次因子将最小点推到 $v=1$。

令 $r=(1-u)/s$。在同一实际深度和方向上使用两项曲率下界，可将 $r$ 限制在远离零的固定紧区间。在平行和垂直于 $(1,-1)$ 的坐标中，反对角试算方向给出轮廓 $10r+4/r^3$，归一化误差由常数乘 $s$ 控制。完成平方给出任意单位方向的匹配下界。轮廓在 $r_*$ 处唯一取到最小值，偏离 $r_*$ 的代价由平方距离控制。两个极限依次取，先固定权重令 $c\downarrow0$，再令外权相对锚权趋零。

完整证明由 Lean 内核检查。
:::

内外两项共同分担趋于零的总权重时，四次根律仍成立。固定 $\alpha>0$，令 $\beta=\alpha\varepsilon t(\varepsilon)$、$\gamma=\alpha\varepsilon(1-t(\varepsilon))$，并设充分小的正 $\varepsilon$ 下 $0\le t(\varepsilon)\le1$。份额可以没有极限。记 $s=\varepsilon^{1/4}$。每个极小深度仍满足 $v=1$，且 $(1-u)/s\to r_*$。最小方向曲率 $L$ 满足 $(L/\alpha-4)/s\to(40/3)r_*$。

在 $0<u<v\le1$ 上，极限内项恰好分解为

$$
\frac1{u^2(v-u)}
=\frac1{u^2v}+\frac1{uv^2}+\frac1{v^2(v-u)}.
$$

恒等式只要求 $0<u<v$，所以即使在 $v=1$ 上，沿任意方向经过合法深度的短线段也满足该式。因此权重 $(\alpha,\beta,\gamma)$ 与 $(\alpha+\beta,0,\beta+\gamma)$ 的极限方向 Hessian 相同。提出正因子 $\alpha+\beta$ 后，[@thm-app-m-nyman-weak-outer-curvature-limit] 中的有效比率为 $\eta=\varepsilon/(1+\varepsilon t(\varepsilon))$。有 $\eta^{1/4}/s\to1$ 和 $\varepsilon t(\varepsilon)/s\to0$。若 $J(\eta)$ 表示有效锚权为一时的最小 Hessian，则

$$
\frac{L/\alpha-4}{s}=
\frac{J(\eta)-4}{\eta^{1/4}}\frac{\eta^{1/4}}{s}
+\frac{\varepsilon t(\varepsilon)}{s}J(\eta).
$$

弱外权律的深度极限对全部极小点一致。若一致性不成立，就在每个违反误差界的比率选取一个违反该界的极小点，并在其余比率任取极小点，与定理对任意选择成立矛盾。因此即使多个 $\varepsilon$ 给出同一个 $\eta$，也可以代入该比率。

对每组固定的原权重，$\beta>0$ 时用固定正内权结论，$\beta=0$ 时用弱外权定理的固定权重结论，得到物理模量的小上限极限为同一最小 Hessian。

有限上限改变了外项的有理系数。要在间距趋零时比较曲率，需要用同一深度对和方向上的零上限 Hessian 衡量误差。

::: {.theorem #thm-app-m-nyman-outer-hessian-cap-relative title="外项 Hessian 的一致相对上限估计" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/OuterHessianCapRelative.normalized_outer_hessian_relative"}
设 $H_c$ 是归一化单位外项 $O_c$ 在 $(u,v)$ 沿方向 $d$ 的 Hessian，其中

$$
O_c(u,v)=\frac{(1-cu)^2+3}{v^2(2-cv)(v-u)(2-cu-cv)},\qquad
O_0(u,v)=\frac{1}{v^2(v-u)}.
$$

对每个 $b<1$，存在 $C\ge0$，使得当 $0\le c\le b$、$0\le u<v\le1$ 时，对任意 $d\in\mathbb R^2$ 都有

$$
\lvert H_c-H_0\rvert\le CcvH_0.
$$
:::

::: proof
先把外项分成零上限的奇异项与光滑乘子。乘积求导时，用零上限 Hessian 控制奇异项的值和一阶导数。把外深度归一为一，得到有效上限 $cv$，两侧 Hessian 带有相同的缩放因子。完整证明由 Lean 内核检查。
:::

取 $c=v=1$ 和 $d=(1,0)$，记 $g=1-u$。此时 $H_1=18/g^4$、$H_0=2/g^3$，相对误差 $9/g-1$ 在 $g\downarrow0$ 时发散。

在正上限下，内项的极点可以精确消去。记归一化的单位锚项、内项、外项代价为 $A_c,I_c,O_c$。令 $K(u,v)=1/(2uv)$，在有序三角形上有

$$
I_c-O_c-A_c=cK+c^3\frac{u^2+v^2-uv}{2uv(2-cu)(2-cv)}.
$$

锚项自身也有一阶修正 $A_c-A_0=cK+O(c^2)$。两个光滑项分别带有权重 $\alpha+\beta$ 与 $\beta$。

::: {.theorem #thm-app-m-nyman-weighted-hessian-cap title="加权 Hessian 的光滑上限修正" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeightedHessianCapExpansion.weighted_cap_first_order"}
令 $H_c$ 为实权重 $\alpha,\beta,\gamma$ 的归一化代价的 Hessian，$H_0$ 为同一组权重的极限 Hessian。各个方向 Hessian 均在同一深度 $(u,v)$ 和同一方向 $d\in\mathbb R^2$ 取值。对每个 $b<1$ 和 $\delta>0$，存在统一的 $C\ge0$，使得当 $0\le c\le b$ 且 $\delta\le u<v\le1$ 时，

$$
\left|H_c-H_0-c(\alpha+2\beta)H(K)\right|
\le C\left[
  \left(|\alpha+\beta|c^2+|\beta|c^3\right)(d_1^2+d_2^2)
  +|\beta+\gamma|cvH(O_0)
\right].
$$

:::

::: proof
极点消去后，锚项与内项的余项在闭深度盒 $[\delta,1]^2$ 上可以光滑延拓过 $u=v$，其二阶导数对 $c\in[0,b]$ 一致有界。相对估计 [@thm-app-m-nyman-outer-hessian-cap-relative] 在同一深度和方向控制外项的贡献。完整证明由 Lean 内核检查。
:::

该逐点估计允许有符号权重。在固定正上限下，当两个深度同时趋于零，纯锚项 Hessian 的余项可以沿径向发散。有效外项仍能产生关于 $c$ 的一阶误差，其中 $H(O_0)$ 保留对闭合间隙的依赖。联合曲率极限还需要定位近极小的深度与方向。

### 弱间隙与小上限下的联合曲率

最优曲率的上限修正取决于方向 Hessian 接近最小值的位置。变换深度的上限 $c$ 与间隙容差的尺度分别进入极限。

::: {.theorem #thm-app-m-nyman-joint-curvature-limit title="弱间隙与小上限下的联合曲率" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeightedJointCurvatureLimit.joint_curvature_limit"}
固定 $\alpha>0$。令 $\varepsilon\downarrow0$，占比 $t=t(\varepsilon)$ 最终属于 $[0,1]$，上限 $c=c(\varepsilon)$ 最终为正且趋于零。取权重 $(\alpha,\beta,\gamma)=(\alpha,\alpha\varepsilon t,\alpha\varepsilon(1-t))$，记 $s=\varepsilon^{1/4}$。设 $m$ 为 $0<x<y\le c$ 上的最优物理曲率模数，$L$ 为相同权重下零上限归一化方向 Hessian 在 $0<u<v\le1$ 和 $d_1^2+d_2^2=1$ 上的下确界。则

$$
\frac{L/\alpha-4}{s}\longrightarrow \frac{40}{3}(6/5)^{1/4},
\qquad
\frac{c^5m-L}{\alpha c}\longrightarrow\frac12.
$$

:::

在零上限处，内项可拆成锚项与外项，两项的有效权重分别为 $\alpha+\beta$ 与 $\beta+\gamma$。在正上限处，利用 [@thm-app-m-nyman-weighted-hessian-cap] 比较零上限极小点和距正上限归一化下确界至多 $c^2$ 的试探点处的 Hessian 增量。两组设计的深度都趋于 $(1,1)$，单位方向都满足 $d_1+d_2\to0$，带权外项 Hessian 都趋于零。沿这些方向，$1/(2uv)$ 的 Hessian 趋于 $1/2$。比较两个下确界保留了这一系数。

两个极限给出 $c^5m/\alpha=4+\frac{40}{3}(6/5)^{1/4}s+c/2+o(s+c)$，涵盖 $c/s$ 振荡或趋于无穷的情形。若 $c/s\to\lambda<\infty$，则 $s$ 尺度的系数为 $\frac{40}{3}(6/5)^{1/4}+\lambda/2$。零上限处使用延拓后的归一化 Hessian。

固定上限可以改变该系数。取 $\alpha=1$、$t=0$、$c=1$，对每个 $\varepsilon>0$，模数至少为 $81/16$，而 $L$ 趋于 $4$。此时差商最终与 $1/2$ 有正距离。

#### 近极小曲率样本的深度与方向

最优模数给出曲率的下界。要在误差小于四次根尺度时接近这个下界，采样的外深度、间隙和扰动方向必须同时满足相应的尺度关系。

::: {.theorem #thm-app-m-nyman-near-minimizer-localization title="近极小曲率样本的四次根间隙与方向" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeightedNearMinimizerLocalization.weighted_near_minimizer_localization"}
固定 $\alpha>0$，令 $\varepsilon\downarrow0$、$s=\varepsilon^{1/4}$，取最终属于 $[0,1]$ 的占比 $t=t(\varepsilon)$，并用权重 $(\alpha,\alpha\varepsilon t,\alpha\varepsilon(1-t))$。设 $H_c(u,v;d)$ 为上限归一化代价的方向 Hessian，$m$ 为正上限 $c$ 下的最优物理曲率模数。合法样本满足 $0<u<v\le1$ 与 $d_1^2+d_2^2=1$。

若 $c=c(\varepsilon)$ 最终属于 $(0,1]$，则存在最终合法的样本族，满足 $0\le H_c-c^5m<s^2$ 最终成立，且 $(H_c-c^5m)/s\to0$。

若 $c$ 最终为正且 $c/s$ 最终有上界，则对任意最终合法的样本族，$(H_c-c^5m)/s\to0$ 当且仅当以下三个极限同时成立：

$$
\frac{1-v}{s}\longrightarrow0,\qquad
\frac{v-u}{s}\longrightarrow(6/5)^{1/4},\qquad
\frac{(d_1+d_2)^2}{s}\longrightarrow0.
$$

:::

::: proof
对两方向证明中各自局部化的样本，Hessian 的上限增量与最优值的上限增量除以 $c$ 后同趋于 $\alpha/2$。由 $c/s$ 的上界可在零上限处研究一阶误差。径向投影 $(u,v)\mapsto(u/v,1)$ 给出五次齐次缩放，从而控制 $1-v$。外边界上，间隙剖面 $10r+4/r^3$ 在极小点附近有二次增长，旋转后的 Hessian 同时保留横向二次项。反过来，三个极限把剖面值压到最小值，并使径向和方向误差为 $o(s)$。完整证明由 Lean 内核检查。
:::

方向结论允许反对角线的两个符号。固定正上限仍有上述近极小样本。缩放定位的等价条件覆盖有界振荡的 $c/s$。

#### 任意收缩上限下的近极小样本

在重合深度处扣除上限修正，可将定位律推广到任意趋零的上限，包括 $c$ 远大于 $s$ 的情形。把精确上限展开中的三个光滑代价余项 $\mathtt{anchorFirst}$、$\mathtt{anchorSecond}$ 和 $\mathtt{innerThird}$ 分别记为 $A_1,A_{2,c},I_{3,c}$，并以 $D_-$ 表示在 $(1,1)$ 沿 $(1,-1)/\sqrt2$ 的二阶方向导数。修正量为

$$
J_c=c(\alpha+2\beta)D_-A_1+c^2(\alpha+\beta)D_-A_{2,c}+c^3\beta D_-I_{3,c}.
$$

::: {.theorem #thm-app-m-nyman-shrinking-cap-localization title="收缩上限下的中心化曲率与近极小样本" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeightedShrinkingCapLocalization.weighted_shrinking_cap_localization"}
权重、$s$ 和合法样本沿用 [@thm-app-m-nyman-near-minimizer-localization]。设 $c=c(\varepsilon)$ 最终为正且 $c\to0$，记 $M=c^5m$，并令 $L$ 为 [@thm-app-m-nyman-joint-curvature-limit] 中的零上限下确界。存在 $K\ge0$，使下式最终成立

$$
|M-L-J_c|\le Kcs.
$$

记 $B=4(\alpha+\beta)$、$q=Cc$。存在与权重、占比及上限路径无关的统一常数 $C\ge0$，使得 $|M-L-J_c|\le q(L-B)$ 最终成立，且此时每个满足 $u\ge1/3$ 的合法样本都满足

$$
(1-q)(H_0-L)-2q(L-B)\le H_c-M\le (1+q)(H_0-L)+2q(L-B).
$$

对任意最终合法的样本族，$(H_c-M)/s\to0$ 当且仅当

$$
\frac{1-v}{s}\to0,\qquad
\frac{v-u}{s}\to(6/5)^{1/4},\qquad
\frac{(d_1+d_2)^2}{s}\to0 .
$$

:::

::: proof
在 $1/3\le u<v\le1$ 上，单位权重的零上限锚项 Hessian 减去 $4$ 后控制到 $(1,1)$ 的深度位移与 $(d_1+d_2)^2$。权重为 $\alpha+\beta$ 时，锚项超额控制的是这两个量分别乘以 $\alpha+\beta$。交换两个深度保持每个光滑余项不变，使它们在角点的两个 Hessian 对角元相等。因此相对于反对角方向的单位方向值变化正比于 $(d_1+d_2)^2$。有界三阶导数控制深度变化，奇异外项的增量由 [@thm-app-m-nyman-outer-hessian-cap-relative] 的相对估计控制。对任意非负权重、$0\le c\le1/2$ 和该范围内的合法样本，得到定理中的统一估计

$$
|H_c-H_0-J_c|\le Cc\, [H_0-4(\alpha+\beta)] .
$$

当 $\varepsilon$ 充分小时，零上限的极小点和任意小误差的正上限试探点都落在该深度范围内。比较两侧下确界给出 $|M-L-J_c|\le Cc[L-4(\alpha+\beta)]$，而联合曲率极限将方括号内的量控制在 $s$ 的常数倍以内。同一比较也在零上限和正上限之间传递 $o(s)$ 超额。再对辅助上限 $c'=s$ 应用比较，即可用有界比率下的刻画得到三个几何极限。完整证明由 Lean 内核检查。
:::

结论涵盖 $c\to0$ 的任意速率，允许 $c/s$ 无界或振荡。固定正上限的情形仍需单独研究。

### 仅锚点读数有公差

::: {.theorem #thm-app-m-nyman-weighted-anchor-only-no-minimum title="精确下确界与节点合并深度" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedAnchorOnlyInfimum.weighted_anchor_only_infimum"}
固定 $0<t\le1$ 和 $\alpha>0$，令 $\beta=\gamma=0$。记 $u=\min(3/4,1-\sqrt{1-t})$。原加权代价在 $0<x<y\le1$ 上的下确界为
$$
t^3\alpha\frac{4-3u+2u^2}{2u^3(1-u)}
$$
且没有合法点取到它。对合法设计序列，代价趋于该下确界当且仅当实际深度 $tx$ 和 $ty$ 都趋于 $\min(t,15/16)$。
:::

在每个变换深度 $m\in(0,1)$，锚点项都能连续延拓到重合节点。固定平均深度 $m=(a+b)/2$，代价相对于该对角线值的超额控制 $(b-a)^2$。对角线代价的导数和 $4m-3$ 同号，施加尺度上限后，最优变换深度为 $u$，对应的实际深度为 $u(2-u)=\min(t,15/16)$。同一导数估计还控制 $(m-u)^2$，因此任意极小化序列的两个实际深度都收敛。在 $t=1$ 时，下确界为 $368\alpha/27$。

### 仅外读数有公差

::: {.theorem #thm-app-m-nyman-weighted-outer-only-infimum title="仅外读数有公差时的精确下确界" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedOuterOnlyInfimum.weighted_outer_only_infimum"}
固定 $0<t\le1$ 和 $\gamma>0$，令 $\alpha=\beta=0$。在 $0<x<y\le1$ 上，原加权代价 $C_t(x,y)$ 的下确界为 $L=4\gamma(1+\sqrt{1-t})$，每个合法点的代价都严格大于 $L$。对任意合法设计序列，代价趋于 $L$ 当且仅当采样比例趋于 $(0,1)$。
:::

原代价的标量公式给出

$$
C_t(x,y)=\frac{4\gamma(1+\sqrt{1-ty})}{y^3}
\left(1+\left(1-\frac{ty}{4}\right)\frac{x}{y-x}\right).
$$

第一个因子至少为 $L/y^3$，且 $y^{-3}\ge1+3(1-y)$。由于 $ty\le1$ 和 $y-x\le1$，括号内的增量至少为 $3x/4$。合并得到 $C_t-L\ge L[3(1-y)+3x/4]$，因此代价超额同时控制两个坐标。即使在 $t=1$，上式也能连续延拓到 $(0,1)$。例如，取 $y_n=1$、$x_n=1/[2(n+1)]$，所得合法设计的代价趋于下确界。序列中的尺度保持固定。若外读数公差也为零，三个公差全部为零，每个合法设计的代价都为零。

### 正锚点公差趋于零

随着锚点公差减小，最优设计趋向 [@thm-app-m-nyman-weighted-outer-only-infimum] 中的边界。内侧取样比例按两种公差之比的立方根缩小。

::: {.theorem #thm-app-m-nyman-vanishing-anchor title="锚点公差趋零的统一估计" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedVanishingAnchor.weighted_vanishing_anchor_estimates"}
固定外读数公差 $\gamma>0$，取 $\alpha=\gamma\eta^3$、$\beta=0$ 和 $0<\eta\le1/168$。对每个尺度 $0<t\le1$，取最优设计 $(x,y)$，记其代价为 $m$。令 $L=4(1+\sqrt{1-t})$、$B=L(1-t/4)$、$r=(4/(1+\sqrt{1-t}))^{1/3}$，则 $y=1$ 且

$$
(x/\eta-r)^2\le31000\eta,\qquad
\left|\frac{m/\gamma-L}{\eta}-\frac32Br\right|\le3280\eta.
$$

:::

这两个估计在整个尺度区间上给出内侧比例与最优代价的统一首项。在外侧比例 $y=1$ 且 $x$ 接近零时，代价中有 $x$ 阶和 $\eta^3/x^2$ 阶的两项。用 $u=x/\eta$ 表示，归一化超额的首项为 $(8-2t)/u^2+Bu$。原代价的标量恒等式把最优的 $u$ 限制在一个固定的正区间内，首项函数在该区间内的代价超额控制 $(u-r)^2$。

## 固定总公差的分配

### 固定总公差时的尺度一比较

锚点与内读数的公差都可能放大内侧深度接近零时的逆算子代价。固定两者之和，比较全部公差分别落在内读数与锚点的两种设计。

::: {.theorem #thm-app-m-nyman-anchor-transfer-at-one title="尺度一的公差转移" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceShare.weighted_anchor_transfer_at_one"}
固定 $t=1$、$\gamma>0$、$0<\eta\le1/168$，令 $\rho=\gamma\eta^3$。在 $0<x<y\le1$ 上，取原逆算子代价的任意最优设计 $(x_{\mathrm{i}},y_{\mathrm{i}})$ 与 $(x_{\mathrm{a}},y_{\mathrm{a}})$，两者的公差 $(\alpha,\beta,\gamma)$ 分别为 $(0,\rho,\gamma)$ 与 $(\rho,0,\gamma)$。记其代价为 $m_{\mathrm{i}}$ 与 $m_{\mathrm{a}}$，则 $x_{\mathrm{a}}<x_{\mathrm{i}}$ 且 $m_{\mathrm{a}}<m_{\mathrm{i}}$。
:::

两种设计的外侧比例都为 $1$。在该切片上，对同一内侧比例 $x$，把公差转给锚点会从代价中减去 $\rho[3/(2x)+3/(1-x)+1/2]$。这个减量为正，且在 $0<x\le1/3$ 上严格递减。最优性比较与锚点一侧的深度界给出内侧比例的次序。若两种设计在同一个内侧比例取最小值，两条曲线的导数都须为零，而减量的导数严格为负。这里比较的是尺度一的两种极端分配。

### 固定总公差的二阶展开

当锚点与内读数共用一份小公差预算时，两种来源在内侧深度接近零处给出同一个逆平方首项。调整两者的份额会改变下一阶。

::: {.theorem #thm-app-m-nyman-tolerance-expansion title="固定总公差的统一二阶估计" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceExpansion.weighted_tolerance_expansion"}
设 $\gamma>0$、$0<\eta\le1/32$、$0<t\le1$、$0\le p\le1$，取 $\alpha=\gamma\eta^3p$ 与 $\beta=\gamma\eta^3(1-p)$。对任意原加权逆算子代价的最优设计 $(x,y)$，记其代价为 $m$。令 $L=4(1+\sqrt{1-t})$、$B=L(1-t/4)$、$r=(4/(1+\sqrt{1-t}))^{1/3}$ 和 $a=1-(1+p)t/4$。设 $k=r^2(a-4)/6$ 与 $w=Br^2(1+a/2)$，则 $y=1$ 且

$$
\begin{aligned}
|x-r\eta-k\eta^2|&\le 182\,\eta^3,\\
|m/\gamma-L-\tfrac32Br\eta-w\eta^2|&\le 1546\,\eta^3.
\end{aligned}
$$

:::

固定 $t>0$ 时，锚点份额每增加 $\Delta p$，两个二阶系数分别减少 $r^2t\Delta p/24$ 和 $Br^2t\Delta p/8$。误差界同时适用于 $p=0$、$p=1$、$t=1$，以及趋近零的正尺度。证明在外侧比例为一的切片上把 $x/\eta$ 限制在正的固定区间，再清去驻点方程中的逆平方奇性。首项代价在其最优点有二次增量，因而内侧比例的一阶误差对最优代价只产生二阶影响。

### 最优内侧比例的变号尺度

固定总公差时，把份额移向锚点会降低最优代价。最优内侧比例的变化方向取决于取样尺度。

::: {.theorem #thm-app-m-nyman-anchor-share-crossover title="锚点份额的精确变号尺度" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceCrossover.weighted_anchor_share_crossover"}
存在函数 $T$。对 $0<\eta\le1/32$，有 $0<T(\eta)\le1$。固定 $\gamma>0$、$0<t\le1$ 与 $0\le p_1<p_2\le1$，取 $\alpha_i=\gamma\eta^3p_i$、$\beta_i=\gamma\eta^3(1-p_i)$。从两组公差下各取一个原加权逆算子代价的合法最优设计，记其内侧比例为 $x_i$，代价为 $m_i$。则 $m_2<m_1$，且
$$
x_2<x_1 \iff t>T(\eta),\qquad
x_2=x_1 \iff t=T(\eta),\qquad
x_2>x_1 \iff t<T(\eta).
$$
当 $\eta\downarrow0$ 时，$T(\eta)/\eta^2\to4\cdot2^{2/3}$。
:::

外侧比例为一时，同一内侧比例上的代价差与份额差成正比，且该差对内侧比例的导数恰有一个零点。各分配方案在该点有共同斜率。最优点位于严格凸区间，因而共同斜率的符号决定最优比例的变化方向。把导数零点写成 $x=v/(1+v)$，其尺度为 $t=4v^2(1-v^2)$。在变号点所在区间，共同斜率为零的方程可化为关于 $v$ 的严格单调方程，其去除逆立方因子后的零端点值为 $2$。

### 变号点何时到达尺度一

令 $w=1/\sqrt{2}$、$s(v)=\sqrt{1-4v^3(1-v)}$，并定义
$$
K(v)=\frac{(2-v)(1+v)(1+s(v))}{2v^3(1-v)}
      +\frac{1+v}{s(v)},\qquad
\eta_\star=K(w)^{-1/3}.
$$

::: {.theorem #thm-app-m-nyman-anchor-share-saturation title="完整外侧端点区间内的锚点份额变号" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceSaturation.weighted_anchor_share_saturation"}
固定 $0<\eta\le1$、$\gamma>0$ 和 $0<t\le1$。对于每个份额 $p\in[0,1]$，公差为 $(\gamma\eta^3p,\gamma\eta^3(1-p),\gamma)$ 的原加权逆算子代价都在合法域 $0<x<y\le1$ 上达到最小值。任取 $p_1<p_2$，相应最小代价满足 $m_2<m_1$。记 $x_i$ 为份额 $p_i$ 下任一最优设计的内侧比例。

- 当 $\eta<\eta_\star$ 时，有唯一相等尺度 $T(\eta)\in(0,1)$，与两组份额及 $\gamma$ 无关。小于该尺度时 $x_2>x_1$，等于该尺度时 $x_2=x_1$，大于该尺度时 $x_2<x_1$。
- 当 $\eta=\eta_\star$ 时，$t<1$ 上 $x_2>x_1$，且只有在 $t=1$ 时 $x_2=x_1$。
- 当 $\eta>\eta_\star$ 时，所有合法尺度上均有 $x_2>x_1$。
:::

外侧端点判据把两种最优设计都限制在 $y=1$，其中包括内侧公差为零的情形。在代价差的导数零点，$x=v/(1+v)$ 且 $t=4v^2(1-v^2)$。共同斜率的符号由 $1-\eta^3K(v)$ 给出。变换后的深度坐标具有严格凸性，由此可用共同斜率比较最优比例。$K$ 在 $(0,w]$ 上严格递减，所以相等尺度至多一个。范围 $\eta\le1$ 保证任一份额下锚点公差均不超过外侧公差。

### 最小代价何时随份额仿射变化

同一个饱和平局条件决定了两个份额之间的插值能否在最小代价的凹性不等式中取等。

::: {.theorem #thm-app-m-nyman-share-chord title="实际最小代价关于份额的凹性与等号条件" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceShareConcavity.weighted_anchor_share_chord"}
沿用饱和定理的容差、合法比例和尺度 $T(\eta)$，其中 $0<\eta\le1$。对 $0\le p_1<p_2\le1$ 和 $0<a<1$，令 $p=(1-a)p_1+ap_2$。记份额 $r$ 处取得的最小代价为 $m(r)$，则
$$
m(p)\ge(1-a)m(p_1)+a m(p_2).
$$
取等当且仅当 $\eta\le\eta_\star$ 且 $t=T(\eta)$。特别地，在单位尺度的平局 $\eta=\eta_\star$、$t=1$ 处，最小代价是份额的仿射函数。若 $\eta>\eta_\star$，则弦不等式在每个允许的尺度上都严格成立。
:::

::: proof
在混合份额的一个最优设计处，代价等于该设计在两个端点份额处代价的加权平均。减去弦值，得到两项超出各自最小代价的差值及其加权和。两个权重均为正，因此取等迫使两个端点份额共享同一个最优设计。反过来，在平局尺度，两端的最优设计内侧比例相等，外侧比例都为一。把这个共同设计代入混合份额的代价即可得到等号。完整证明由 Lean 内核检查。
:::

### 边际增益如何随份额变化

弦的等号条件描述了有限份额区间上的插值。在份额区间内部，二阶导数刻画转移公差带来的边际收益如何变化。由 [@thm-app-m-nyman-anchor-share-saturation] 所用的外侧端点判据，每个最优设计的外侧比例都为一。

::: {.theorem #thm-app-m-nyman-share-curvature title="实际最小加权代价关于份额的曲率" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceShareCurvature.weighted_anchor_share_curvature"}
固定 $\gamma>0$、$0<\eta\le1$ 和 $0<t\le1$，令 $q=\gamma\eta^3$。记 $m(p)$ 为公差 $(qp,q(1-p),\gamma)$ 下取得的最小代价。令 $b=1-\sqrt{1-t}$，$x(u)=u(2-u)/t$。记 $F(p,u)$ 为设计 $(x(u),1)$ 的原代价，$a(p)$ 为最优内侧深度，于是 $0<a(p)<b$ 且 $m(p)=F(p,a(p))$。令 $O=(1+\sqrt{1-t})/2$，定义同一设计处的折扣
$$
D(u)=(8-2t)\left(\frac{t}{4x(u)}+\frac{O}{1-x(u)}\right)+2t(O-t/4).
$$
对每个 $0<p<1$，关于深度的二阶导数 $H=F_{uu}(p,a(p))$ 严格为正，且
$$
m'(p)=-qD(a(p)),\qquad
m''(p)=-\frac{q^2D'(a(p))^2}{H}.
$$
令 $v=\sqrt{(1-\sqrt{1-t})/2}$。二阶导数为零当且仅当 $\eta^3K(v)=1$。
:::

::: proof
令 $s=1-u$、$c=1-b$、$L=b^2(2-b)$。变换代价中，外侧公差权重为一时对应的项为 $(1+(3+c^2)/(s^2-c^2))/L$，在 $0<u<b$ 上关于 $u$ 的二阶导数严格为正。其余加权项的和由凸性可知二阶导数非负。因此驻点深度存在局部可微分支，且驻点唯一性保证该分支与实际最优深度一致。由 $F(p_2,u)-F(p_1,u)=-q(p_2-p_1)D(u)$，对驻点方程求导得到 $a'=qD'/H$，再对最小代价的一阶导数求导即得曲率公式。若 $D'$ 为零，同一深度对每个份额都是驻点，饱和定理给出其发生条件 $\eta^3K(v)=1$。完整证明由 Lean 内核检查。
:::

结合曲率公式与饱和平局条件可知，在平局之外，每个内部份额处的曲率都严格为负。特别地，在 $t=1$ 时，只要 $\eta\ne\eta_\star$，曲率就严格为负。

相位偏差还决定了曲率趋于零的速度。固定尺度和份额，只改变公差比。对所有合法公差比和内部份额选取一个实际最优设计。其存在性由 [@thm-app-m-nyman-anchor-share-saturation] 的取到性结论给出。

::: {.theorem #thm-app-m-nyman-saturation-curvature-rate title="饱和平局处曲率按平方衰减" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceSaturationCurvatureRate.weighted_anchor_share_saturation_curvature_rate"}
固定 $\gamma>0$、$0<t\le1$ 和 $0<p<1$。对每个 $0<\eta\le1$ 和每个内部份额，在 $0<x<y\le1$ 中选取最优设计。记 $a(\eta)$ 为份额 $p$ 时所选设计的内侧深度，$m_\eta$ 为最小代价关于份额的函数。令
$$
v=\sqrt{(1-\sqrt{1-t})/2},\quad x_c=\frac{v}{1+v},\quad
a_c=1-\sqrt{1-tx_c},\quad
\eta_0=K(v)^{-1/3},\quad \delta(\eta)=1-\eta^3 K(v).
$$
记 $F_\eta$ 为公差权重 $q=\gamma\eta^3$ 时用深度坐标表示的外侧端点代价，定义
$$
q_0=\gamma\eta_0^3,\qquad H_0=\partial_u^2F_{\eta_0}(p,a_c),\qquad
C=\frac{2(1-a_c)}{t}\frac{(8-2t)\gamma(1-v^2)}{(1-x_c)^2}.
$$
则 $0<\eta_0<1$、$\delta(\eta_0)=0$、$0<a_c<1-\sqrt{1-t}$ 且 $a(\eta_0)=a_c$。深度 Hessian $H_0$ 为正。由不同于 $\eta_0$ 的合法 $\eta$ 从两侧趋近，得到
$$
\lim_{\eta\to\eta_0}\frac{a(\eta)-a_c}{\delta(\eta)}=-\frac{C}{H_0},
\qquad
\lim_{\eta\to\eta_0}\frac{-m_\eta''(p)}{\delta(\eta)^2}
=\frac{q_0^2\bigl(CD''(a_c)\bigr)^2}{H_0^3}>0.
$$
:::

::: proof
记 $G_\eta(u)=\partial_u F_\eta(p,u)$。临界深度的精确梯度为 $G_\eta(a_c)=C\delta(\eta)$。平局处有 $G_{\eta_0}(a_c)=0$ 且 $G_{\eta_0}'(a_c)=H_0>0$。在 $a_c$ 两侧各取一个合法深度，平局梯度严格异号。该异号关系对邻近的 $\eta$ 仍成立，由梯度严格单调性，实际驻点深度夹在两个测试深度之间。因此 $a(\eta)\to a_c$。

梯度关于 $q$ 的仿射依赖给出 $G_\eta=G_{\eta_0}+\delta(\eta)B$，其中 $B=G_0-G_{\eta_0}$ 且 $B(a_c)=C$。等式左边在 $a(\eta)$ 处为零。用 $G_{\eta_0}$ 从 $a_c$ 到 $a(\eta)$ 的割线斜率相除，得到位移极限。又因 $D'(a_c)=0$ 且 $D''(a_c)>0$，对 $D'$ 取相应割线斜率，得到 $D'(a(\eta))/\delta(\eta)\to -CD''(a_c)/H_0$。最优点处的深度 Hessian 趋于 $H_0$，代入曲率公式即得第二个极限。完整证明由 Lean 内核检查。
:::

收敛对每个固定尺度（含 $t=1$）和每个固定内部份额成立。系数给出该尺度下曲率对有符号相位偏差的响应。

固定尺度的精确衰减率还有一个小尺度版本。在这个区域，临界比例趋向下端点，因此需要控制临界比例与最优比例之间整段上的二阶导数。

::: {.theorem #thm-app-m-nyman-joint-saturation-curvature title="小尺度与饱和同时趋近时的曲率极限" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceJointSaturationCurvature.weighted_anchor_share_joint_saturation_curvature"}
固定 $\gamma>0$。取尺度序列 $0<t_n\le1$ 且 $t_n\to0$、公差比 $0<\eta_n\le1$ 及份额 $0<p_n<1$。令
$$
v_n=\sqrt{(1-\sqrt{1-t_n})/2},\qquad \delta_n=1-\eta_n^3K(v_n).
$$
设 $\delta_n\to0$。对每个 $n$ 和每个内部份额 $r$，在 $0<x<y\le1$ 中选取尺度 $t_n$、公差 $(\gamma\eta_n^3r,\gamma\eta_n^3(1-r),\gamma)$ 下的任意最优设计。记原加权逆算子代价的最小值为 $m_n(r)$。存在实数序列 $A_v(n)\to8/27$ 与 $A_t(n)\to1/432$，使得对充分大的 $n$，
$$
-m_n''(p_n)
=\gamma v_n^7\delta_n^2 A_v(n)
=\gamma t_n^{7/2}\delta_n^2 A_t(n).
$$
对份额求导时，尺度和公差比固定为对应序号的值。
:::

::: proof
记 $X_n$ 为最优内侧比例，$c_n=v_n/(1+v_n)$ 为临界比例，$E_n$ 为份额 $p_n$ 时用比例坐标表示的外侧端点代价，$d_n(x)=\mathrm{discount}(t_n,x)$ 为该坐标下的同设计折扣。阈值公式给出 $v_n^3K(v_n)\to2$，故 $\eta_n^3/v_n^3\to1/2$。统一最优比例估计给出 $X_n/v_n\to1$，由定义也有 $c_n/v_n\to1$。

在 $X_n$ 与 $c_n$ 的连线段内任取一列点，除以 $v_n$ 后趋于一。显式二阶导数公式给出在这列点处 $v_n E_n''/\gamma\to24$ 和 $v_n d_n''\to16$。前者来自倒数因子二阶导数中的 $6/x^4$ 项。该项乘以锚点与内侧的总公差 $q_n=\gamma\eta_n^3$、系数 $8-2t_n$ 和一个趋于一的剖面因子。后者来自 $(8-2t_n)t_n/(2x^3)$。其余项在相应归一化下趋于零。

端点代价的梯度满足 $E_n'(X_n)=0$ 与 $E_n'(c_n)=C_n\delta_n$，其中 $C_n/\gamma\to8$。折扣满足 $d_n'(c_n)=0$。两个精确割线恒等式给出 $X_n-c_n=v_n\delta_n B_n$ 与 $d_n'(X_n)=\delta_n S_n$ 最终成立，其中 $B_n\to-1/3$、$S_n\to-16/3$。两端重合时，取公共端点即可使恒等式成立。由驻点条件，曲率公式中的深度坐标变换因子相消，所以第一个系数为 $(1/2)^2(16/3)^2/24$。由 $t_n=4v_n^2(1-v_n^2)$ 得第二个系数。完整证明由 Lean 内核检查。
:::

即便序列无限多次落在平局点，分解仍成立。若 $\delta_n$ 最终非零，约去 $\delta_n^2$ 就得到两种归一化下的商的极限。偏差相对 $t_n$ 的趋近速率任意。份额可以在开单位区间内随序号变化。

### 公差比与临界参数成有限正比例时的曲率

曲率系数的极限取决于公差比相对于临界参数的尺度。

::: {.theorem #thm-app-m-nyman-finite-ratio-saturation-curvature title="有限正比例下的小尺度曲率" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceJointSaturationCurvature.weighted_anchor_share_finite_ratio_saturation_curvature"}
固定 $\gamma>0$。令 $0<t_n\le1$ 趋于零，取 $0<\eta_n\le1$ 和 $0<p_n<1$，并令
$$
v_n=\sqrt{(1-\sqrt{1-t_n})/2},\qquad \delta_n=1-\eta_n^3K(v_n).
$$
设 $\eta_n/v_n\to\lambda$，其中 $0<\lambda<\infty$，令 $s=2^{1/3}\lambda$。对每个序号 $n$ 和内部份额 $r$，在 $0<x<y\le1$ 上选取尺度 $t_n$、公差 $(\gamma\eta_n^3r,\gamma\eta_n^3(1-r),\gamma)$ 下原加权逆算子代价的任意最优设计。记相应的最小值为 $m_n(r)$。存在实数序列 $A_n$，使充分大的 $n$ 满足
$$
-m_n''(p_n)=\gamma v_n^7\delta_n^2 A_n,
$$
且
$$
A_n\longrightarrow \frac{2s^3(s+1)^2}{3(1+s+s^2)^2}.
$$
对份额求导时，各序号的 $t_n$ 与 $\eta_n$ 固定。
:::

::: proof
统一最优比例展开给出实际最优内侧比例 $X_n$ 满足 $X_n/\eta_n\to2^{1/3}$，因而 $X_n/v_n\to s$。端点代价在 $X_n$ 处的 Hessian 乘以 $X_n/\gamma$ 后趋于 $24$。其主项是 $6/X_n^4$ 乘以锚点与内侧的总公差 $\gamma\eta_n^3$、系数 $8-2t_n$ 和一个趋于一的剖面因子。折扣斜率趋于 $8(1-s^{-2})$，且 $\delta_n\to1-s^3$。

当 $s\ne1$ 时，偏差最终非零。把 Hessian 和折扣斜率的极限代入精确曲率恒等式，再用 $1-s^3=(1-s)(1+s+s^2)$ 化简。当 $s=1$ 时，[@thm-app-m-nyman-joint-saturation-curvature] 给出系数 $8/27$ 及含精确平局的恒等式。完整证明由 Lean 内核检查。
:::

分解允许偏差异号，内部份额也可以任意变化。

### 两个尺度分离时的曲率

::: {.theorem #thm-app-m-nyman-extreme-ratio-saturation-curvature title="极端比例下的小尺度曲率" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceExtremeRatioCurvature.weighted_anchor_share_extreme_ratio_saturation_curvature"}
固定 $\gamma>0$。取 $0<t_n\le1$、$0<\eta_n\le1$。对每个 $n$ 和每个内点份额 $r$，令 $m_n(r)$ 为原加权逆代价在 $0<x<y\le1$ 上任一最小化点处的取值，其中尺度为 $t_n$，公差为 $(\gamma\eta_n^3r,\gamma\eta_n^3(1-r),\gamma)$。记 $v_n=\sqrt{(1-\sqrt{1-t_n})/2}$。对任意内点份额序列 $0<p_n<1$，有
$$
\begin{aligned}
t_n\to0,\quad \eta_n/v_n\to0 &\quad\Longrightarrow\quad
  \frac{-m_n''(p_n)}{\gamma\eta_n^3v_n^4}\to\frac43,\\
\eta_n\to0,\quad v_n/\eta_n\to0 &\quad\Longrightarrow\quad
  \frac{-m_n''(p_n)}{\gamma\eta_n^7}\to\frac83\,2^{1/3}.
\end{aligned}
$$
求导时固定 $t_n$ 与 $\eta_n$，只改变份额。
:::

::: proof
令 $X_n$ 为份额 $p_n$ 对应的实际最小化点的内侧比值。记 $E_n(x)$ 为该份额下在 $(x,1)$ 处的代价，$d_n(x)$ 为比值坐标中的折扣。最优点展开给出 $X_n/\eta_n\to2^{1/3}$，端点 Hessian 经 $X_n/\gamma$ 归一化后满足 $B_n=X_n E_n''(X_n)/\gamma\to24$。记 $D_n=d_n'(X_n)$ 为比值坐标中的折扣斜率。份额曲率取负后恰为 $\gamma^2\eta_n^6D_n^2/E_n''(X_n)$。斜率 $D_n$ 等于 $(8-2t_n)$ 乘以 $(1-v_n^2)/(1-X_n)^2$ 与 $t_n/(4X_n^2)$ 的差。

第一种情形中 $v_n\to0$，故 $\eta_n=(\eta_n/v_n)v_n\to0$，且 $X_n/v_n\to0$。把显式斜率乘以 $(X_n/v_n)^2$ 得到 $S_n\to-8$，其中正则项消失，且 $t_n/v_n^2\to4$。第一个商恰等于 $(\eta_n/X_n)^3 S_n^2/B_n$。第二种情形中 $v_n=(v_n/\eta_n)\eta_n\to0$，故 $t_n=4v_n^2(1-v_n^2)\to0$。此时 $v_n/X_n\to0$，$D_n$ 中的奇异项消失，故 $D_n\to8$。第二个商恰等于 $(X_n/\eta_n)D_n^2/B_n$。代入这些极限即得两个常数。Lean 证明核验了两个极限。
:::

份额可以趋向任一端点。两个尺度条件分别影响对应的常数。取 $t_n=1$、$p_n=1/2$、$\eta_n=1/(n+1)$，第一个归一化商趋于 $1/4$。取 $t_n=1/(n+1)$、$p_n=1/2$ 和固定的 $\eta=(2/9)^{1/3}$，第二个商趋于 $3/\eta$。这两个解析边界算例来自端点代价及其导数公式。

### 跨公差比例的统一误差界

::: {.theorem #thm-app-m-nyman-uniform-ratio-saturation-curvature title="小尺度份额曲率的统一相对误差" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceUniformRatioCurvature.weighted_anchor_share_uniform_ratio_saturation_curvature"}
固定 $\gamma>0$、$0<t\le1$ 和 $0<\eta\le1$。对每个内点份额 $r$，令 $m(r)$ 为原加权逆代价在 $0<x<y\le1$ 上的最小值，其中公差为 $(\gamma\eta^3r,\gamma\eta^3(1-r),\gamma)$。令
$$
v=\sqrt{(1-\sqrt{1-t})/2},\qquad \delta=1-\eta^3K(v),\qquad s=2^{1/3}\eta/v.
$$
若 $v+\eta\le1/1024$，则对每个 $0<p<1$，存在 $R$ 满足
$$
-m''(p)=\gamma v^7\delta^2\,
  \frac{2s^3(s+1)^2}{3(1+s+s^2)^2}(1+R),
\qquad |R|\le640(v+\eta).
$$
求导时固定 $t,\eta,\gamma$，只改变份额。该界适用于尺度条件允许的每个正比例 $s$，且在精确平局处直接给出 $m''(p)=0$。
:::

::: proof
令 $h=v+\eta$、$a=2^{1/3}\eta$、$c=v/(1+v)$、$L=8-2t$、$O=1-v^2$。在实际最小化比例 $X$ 处，从端点梯度清除倒数因子得到 $f(X)=\eta^3$，其中 $f(x)=x^3A(x)$。记份额 $p$ 下的端点剖面为 $\phi(x)$，则正则系数为
$$
 A(x)=\frac{O}{(2-3x)\phi(x)-x(1-x)\phi'(x)+pO^2x^3}.
$$
在 $[0,1/4]$ 上，系数满足 $1/6\le A\le1$、$|A'|\le5$ 和 $|2A(x)-1|\le2v^2+5x$。最优点满足 $0<X<2\eta$ 和 $|X/a-1|\le10h$。在 $c$ 处，梯度公式给出 $K(v)f(c)=1$。

对 $f$ 与 $x^3$ 应用柯西中值定理，得到
$$
 f(X)-f(c)=(X-c)(X^2+Xc+c^2)E/2,\qquad |E-1|\le19h.
$$
等式在 $X=c$ 时也成立。$X$ 处的折扣斜率含因子 $X-c$，而端点 Hessian 为 $3\gamma LOJ/[X(1-X)^2]$，其中 $J=1+XA'(X)/(3A(X))$ 且 $|J-1|\le20h$。将割线恒等式和 Hessian 代入实际最小值的精确曲率式，得到定理中的系数乘以
$$
T=\frac{(L/8)O(2A(X)) U^2(2A(c))^2}{(1+v)^4(1-X)^2 W^2 E^2 J},
\quad
U=\frac{X+v(1-X)}{a+v},\qquad
W=\frac{X^2+Xc+c^2}{a^2+av+v^2}.
$$
由 $X/a$ 和 $c/v$ 的界可得 $|U-1|\le12h$ 和 $|W-1|\le21h$。十个底数均为正，其到 $1$ 的偏差按指数绝对值加权后总和至多为 $160h$。因此 $|\log T|\le320h$ 且 $|T-1|\le640h$。取 $R=T-1$ 即得结论。

完整证明由 Lean 内核检查。
:::

### 转移公差带来的锐代价增益

::: {.theorem #thm-app-m-nyman-sharp-share-gain title="原加权代价的统一锐增益" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceSharpGain.weighted_anchor_share_gain_sharp"}
固定锚点和内侧总公差 $q>0$、外侧公差 $\gamma>0$ 与取样尺度 $0<t\le1$。对于每组公差 $(qp,q(1-p),\gamma)$，其中 $p\in[0,1]$，原加权逆算子代价在 $0<x<y\le1$ 上达到最小值。设 $p_1<p_2$ 的相应最小代价为 $m_1$ 和 $m_2$，则
$$
\frac{m_1-m_2}{q(p_2-p_1)}>8.
$$
将 $m_1$ 换成份额 $p_1$ 下任一合法设计的代价，仍有同一严格下界。取 $\gamma=1$、$q=\eta^3$、$t=\eta^2$ 和 $(p_1,p_2)=(0,1)$，当 $0<\eta\le1/32$ 时，两组实际最小代价的归一化增益落在 $(8,8+54\eta]$。因此 $8$ 是最大的统一下界。
:::

把尺度改为 $ty$，比例改为 $(x/y,1)$，物理深度 $tx$ 与 $ty$ 保持相同，代价乘以 $y^3$。在这个外侧端点切片上，平方项给出份额差中内侧比例部分的下界，正多项式控制剩余的尺度项。对于逼近锐界的参数族，一致最优点展开给出份额为一时的 $\eta/2\le x\le3\eta$。在这一设计上计算两组代价，得到最小代价增益的上界。严格下界也适用于 $q>\gamma$，此时最优外侧比例可落在内部。

### 归一化增益何时趋于八

当 $\eta_n\to0$ 时，上面的锐性族取 $t_n=\eta_n^2$。若取 $t_n=\eta_n$，尺度同样趋于零，此时 $t_n/\eta_n=1$。下面的判据区分这两种情形。

::: {.theorem #thm-app-m-nyman-near-sharp-share-gain title="逼近归一化锐增益的序列" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceNearSharp.weighted_anchor_share_gain_tendsto_eight_iff"}
对每个指标 $n$，取 $q_n,\gamma_n>0$、$0<t_n\le1$ 及 $0\le p_{1,n}<p_{2,n}\le1$。令 $m_{i,n}$ 为尺度 $t_n$、公差 $(q_np_{i,n},q_n(1-p_{i,n}),\gamma_n)$ 下原加权逆算子代价在 $0<x<y\le1$ 上的最小值。记 $\eta_n=(q_n/\gamma_n)^{1/3}$。则
$$
\frac{m_{1,n}-m_{2,n}}{q_n(p_{2,n}-p_{1,n})}\longrightarrow 8
\quad\Longleftrightarrow\quad
\eta_n\longrightarrow 0\ \text{且}\ \frac{t_n}{\eta_n}\longrightarrow 0 .
$$
判据也适用于 $p_{2,n}-p_{1,n}\to0$ 的序列。
:::

::: proof
在每套最优设计上记 $s=ty$、$r=x/y$。在较低份额的最优设计上计算两组代价，得到归一化增益的下界。在较高份额的最优设计上计算则给出上界。若增益趋于八，下界迫使 $s$、$r$ 和 $s/r$ 都趋于零。用合法设计 $(1/2,1)$ 作比较，当 $r\le1/8$ 时得到 $q/\gamma\le16r^2$，所以 $\eta\to0$。小公差展开给出充分大指标时的 $y=1$，并在 $t\to0$ 时给出 $x/\eta\to2^{1/3}$。在较低份额的最优设计上，一旦 $y=1$，便有 $t/\eta=(s/r)(x/\eta)$。反过来，两个速率条件成立时，较高份额的最优设计有 $x\to0$ 且 $t/x\to0$，所以上界趋于八。完整证明由 Lean 内核检查。
:::

### 超出八的首阶项

两个小尺度各贡献一项。最优内侧比例贡献 $\eta_n$ 量级的项，逆代价中的 $t_n/x_n$ 则贡献 $t_n/\eta_n$ 量级的项。

::: {.theorem #thm-app-m-nyman-first-order-share-gain title="归一化增益的首阶超额" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceFirstOrder.weighted_anchor_share_gain_first_order"}
沿用上文的合法参数序列和实际最小值。记 $G_n=(m_{1,n}-m_{2,n})/[q_n(p_{2,n}-p_{1,n})]$，并令 $c=2^{1/3}$。若 $\eta_n\to0$ 且 $t_n\to0$，则
$$
\frac{G_n-8}{8c\eta_n+2t_n/(c\eta_n)}\longrightarrow 1.
$$
正份额差可以趋于零，比例 $t_n/\eta_n$ 可以无界。
:::

::: proof
两个最优外侧比例最终都等于一，两个最优内侧比例都满足 $x/\eta_n\to c$。在任一最优设计处，同设计归一化差等于端点折扣。折扣超出八的部分可拆成 $x$ 乘以趋于八的系数，以及 $t_n/x$ 乘以趋于二的系数。按定理中的分母归一化后，每项等于相应权重乘以一个趋于一的因子，两权重之和为一。实际增益夹在两套最优设计给出的同设计差之间。完整证明由 Lean 内核检查。
:::

若 $t_n/\eta_n\to\lambda$ 且 $\lambda\ge0$ 有限，则增益趋于 $8+2\lambda/c$。若 $t_n/\eta_n^2\to a$ 且 $a\ge0$ 有限，则 $(G_n-8)/\eta_n\to 8c+2a/c$。特别地，取 $t_n=\eta_n^2$ 时，首阶系数为 $8c+2/c$。

### 正尺度下的份额中点修正

固定正尺度时，增益含有一项与 $1/\eta$ 成正比。扣除这一项后，修正量由两个份额的中点决定。

::: {.theorem #thm-app-m-nyman-midpoint-share-gain title="归一化增益的一致中点修正" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceMidpoint.weighted_anchor_share_gain_midpoint"}
取 $q,\gamma>0$、$0<t\le1$ 和 $0\le p_1<p_2\le1$。设 $m_i$ 是尺度 $t$、公差 $(qp_i,q(1-p_i),\gamma)$ 下在 $0<x<y\le1$ 上取得的最小值。记 $G=(m_1-m_2)/[q(p_2-p_1)]$、$\eta=(q/\gamma)^{1/3}$ 和 $\bar p=(p_1+p_2)/2$。令 $O(t)=(1+\sqrt{1-t})/2$、$A(t)=O(t)-t/4$、$u=(2/O(t))^{1/3}$、$J=(8-2t)t/4$。若 $\eta\le1/32$，则
$$
\left|G-\frac{J}{u\eta}-(8-2t)O(t)-2tA(t)
      -\frac{J}{6}\left(3+\frac{(1+\bar p)t}{4}\right)\right|
\le392\eta.
$$
估计涵盖 $t=1$，对任意小的正份额差一致成立。
:::

::: proof
每个实际最优设计的外侧比例都等于一。内侧比例的二阶估计给出下界 $3u\eta/4$，并使倒数展开的误差为 $\eta$ 量级。因此，把公式中的 $\bar p$ 换成该设计的份额，就得到误差不超过 $392\eta$ 的同设计归一化代价差。将两个最优设计交叉代入，可在任意子区间上夹住最小值之差。反复二分后，各段最小值之差望远镜相消，仿射中心的平均恰等于其在中点的值。使用各段端点中心引入的额外误差随网格宽度趋于零。完整证明由 Lean 内核检查。
:::

### 份额区间宽度的首次修正

两个份额区间可以有相同的中点和不同的宽度。归一化增益的下一阶项刻画了这种区别。

::: {.theorem #thm-app-m-nyman-width-share-gain title="实际增益的一致份额宽度修正" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceWidth.weighted_anchor_share_gain_width"}
沿用中点估计的假设和记号。令 $s=u\eta$、$K=(8-2t)O(t)$、$h(p)=(3-(1+p)t/4)/6$ 以及
$$
R=G-\frac{J}{s}-K-2tA(t)-\frac{J}{6}\left(3+\frac{(1+\bar p)t}{4}\right).
$$
若 $\eta\le1/32$，则
$$
\left|R-s\left[K+J\left(h(\bar p)^2+
      \frac{t^2(p_2-p_1)^2}{6912}\right)\right]\right|\le552\eta^2.
$$
估计涵盖 $t=1$，对每个正份额差一致成立。
:::

::: proof
平方根轮廓的二次贡献在归一化驻点方程的分子中相消。通过三阶试探比例和差商的下界，可控制深度余项。最优深度的正下界将这一控制传递到折扣中的倒数项。所得 $\eta$ 阶折扣系数是份额的二次函数。对份额区间精确取平均，就在中点项上加出公式中的宽度平方项。在各子区间上将最优设计交叉代入，归一化前的总误差仍与份额差成正比。完整证明由 Lean 内核检查。
:::

取中点相同、宽度为 $w_2>w_1>0$ 的两个区间，在相同的 $q,\gamma,t$ 下将两条估计相减。若 $\eta\le1/32$ 且 $\eta<uJt^2(w_2^2-w_1^2)/(6912\cdot1104)$，则较宽区间的增益更大。这个充分阈值取决于尺度与宽度差异。

## 移动上限与临界切线

当上限变量 $r=\sqrt{1-t}$ 沿 $C\delta$ 的切线移动时，真实外根的二阶偏移决定它与上限的位置关系。

::: {.theorem #thm-nyman-weighted-outer-root-second-order title="尺度一外根的正二阶偏移" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedOuterRootSecondOrder.weighted_outer_root_second_order"}
固定正容差 $\alpha,\beta$。对每个 $\delta\in[0,\alpha]$，令 $(x_\delta,v_\delta)$ 为尺度 $1$、外读数容差 $\gamma=\alpha-\delta$ 时原加权逆问题在 $0<x<v\le1$ 上的最优设计。沿用 $x_0,s,D,C$，记 $q(\delta)=\sqrt{1-v_\delta}$。当 $\delta\downarrow0$ 时，

$$
\frac{q(\delta)-C\delta}{\delta^2}\longrightarrow
E=\frac{2s(2s+1)}{D^2}>0.
$$

:::

外根的精确驻点方程把 $q(\delta)/\delta$ 写成沿解析最优分支的商。基准处的内深度驻点方程使商法则中含内深度一阶导数的项相消，剩余导数为 $E$。

**手工推导。** 固定 $\lambda$，取 $r=C\delta+\lambda\delta^2$。对充分小的正 $\delta$，若 $\lambda<E$，上限松弛，两最优值在归一化后相等。若 $\lambda>E$，上限严格截断，归一化最优成本严格增加。因此线性切线 $r=C\delta$ 落在松弛一侧。当 $\lambda=E$ 时，上限是否截断由三阶项决定。 [精确外深度定律](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingWeightedTransition.weighted_outer_unique_transition)

这条切线上的成本差由实际截断距离决定。若尺度一的外根为 $q(\delta)$，移动上限使外根增加 $d=(r-q(\delta))_+$，而二阶外根定律给出 $d/\delta^2\to(\lambda-E)_+$。

::: {.theorem #thm-nyman-weighted-quartic-cap-cost title="二次上限偏移的四阶成本" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedQuadraticCapPenalty.weighted_quartic_moving_cap"}
沿用正容差 $\alpha,\beta$、原三点加权成本及其最优值 $m_t(\delta)$，并沿用 $C,K,E$。固定任意实数 $\lambda$，令 $r(\delta)=C\delta+\lambda\delta^2$、$t(\delta)=1-r(\delta)^2$。当 $\delta\downarrow0$ 时，

$$
\frac{m_{t(\delta)}(\delta)/t(\delta)^3-m_1(\delta)}{\delta^4}
\longrightarrow \frac K2(\lambda-E)_+^2.
$$

:::

将 $d/\delta^2\to(\lambda-E)_+$ 代入 [@thm-nyman-weighted-actual-cap-penalty] 的正侧估计即得四阶极限。$\lambda=E$ 时极限为零，上限最终严格松弛的结论见下文。

### 精确的二阶阈值

::: {.theorem #thm-nyman-weighted-outer-root-cubic title="尺度一外根的正三阶偏移" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedOuterRootCubic.weighted_outer_root_cubic"}
固定正容差 $\alpha,\beta$。对每个 $\delta\le\alpha$，在 $0<x<v\le1$ 上取外读数容差为 $\gamma=\alpha-\delta$ 的原尺度一加权问题的最优设计 $(x_\delta,v_\delta)$。沿用 $s,D,C,E$ 与 $q(\delta)=\sqrt{1-v_\delta}$。令 $a$ 为最优内深度 $x_\delta$ 在零处的导数。当 $\delta\downarrow0$ 时，

$$
\frac{q(\delta)-C\delta-E\delta^2}{\delta^3}\longrightarrow
\frac{2}{D}\left((2s+1)E+
\left(3s+\frac12-\alpha sC\right)C^2+\frac{aC}{2s}\right)>0.
$$

:::

沿充分小的正 $\delta$ 下与最优内深度重合的解析分支 $X(\delta)$，把 $q(\delta)/\delta$ 的精确驻点商的分子和分母展开到二次。基准处的内驻点方程消去 $X''(0)$，一阶导数则通过 $A''(x_0)a=1/(2s)$ 进入结果。这里 $A$ 是尺度一的内成本函数，$A(x_0)=A_0$。

::: {.theorem #thm-nyman-weighted-quadratic-threshold-slack title="二次等号路径上的严格松弛" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedOuterRootCubic.weighted_quadratic_threshold_slack"}
对每个尺度 $u\in(0,1]$ 与 $\delta\le\alpha$，记原加权问题在 $0<x<v\le1$ 上、外容差为 $\alpha-\delta$ 时的最优设计为 $(x_u(\delta),v_u(\delta))$，最优成本为 $m_u(\delta)$。沿用正容差 $\alpha,\beta$，基准内深度取 $x_0=x_1(0)$。令 $r(\delta)=C\delta+E\delta^2$、$t(\delta)=1-r(\delta)^2$。对充分小的正 $\delta$，

$$
0<t(\delta)\le1,\qquad
v_1(\delta)<t(\delta),\qquad
t(\delta)v_{t(\delta)}(\delta)=v_1(\delta),\qquad
\frac{m_{t(\delta)}(\delta)}{t(\delta)^3}=m_1(\delta).
$$

:::

三阶项为正，故尺度一外根严格高于上限外根。精确的上限定律保留尺度一的实际外深度，在同一外根处对内深度最小化便得到相同的归一化成本。

若再改变上限的三阶项，记 [@thm-nyman-weighted-outer-root-cubic] 中的极限为 $J$。对固定的实数 $\lambda$，取 $r=C\delta+E\delta^2+\lambda\delta^3$ 与 $t=1-r^2$。当 $\delta\downarrow0$ 时，$d/\delta^3\to(\lambda-J)_+$，因而由 [@thm-nyman-weighted-actual-cap-penalty] 得

$$
\frac{m_t(\delta)/t^3-m_1(\delta)}{\delta^6}
\longrightarrow \frac K2(\lambda-J)_+^2.
$$

当 $\lambda<J$ 时上限最终严格松弛，当 $\lambda>J$ 时上限最终严格截断。等号路径 $\lambda=J$ 的六阶极限为零，其严格位置还需更高阶的外根信息。
