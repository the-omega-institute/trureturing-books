# Optimal Depths and Costs in Weighted Three-Reading Sampling

The sampling depths and the reading tolerances jointly determine the amplification of errors in three-reading inversion. We use the original readings and their inverse problem with matrix $L_{x,y}(t)$. [Recovery and sampling of multiplicity weights](appendix-m-nyman-multiplicity-sampling.md) At fixed total tolerance, we compare the allocations and characterize the parameter sequences that approach the sharp gain.

The same three readings can have different accuracies. Let $\alpha,\beta,\gamma$ bound the absolute errors of the original readings at depths $0,tx,ty$, respectively. Allow the error vector to range over the Cartesian product of these three intervals and measure the absolute error in each weight after linear inversion. The following expression gives the largest such error multiplied by the normalization factor $\pi t^3$.

$$
\pi t^3\bigl\|L_{x,y}(t)^{-1}\operatorname{diag}(\alpha,\beta,\gamma)\bigr\|_{\infty\to\infty}.
$$

This is a deterministic model of reading errors. For optimal recovery with bounded observation errors, see the work of Ettehad and Foucart. [Source](https://arxiv.org/abs/2004.00192)

::: {.theorem #thm-app-m-nyman-weighted-outer-endpoint title="The optimal outer depth with unequal tolerances" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingWeightedOuter.weighted_outer_endpoint_criterion"}
Let the multiplicity cap be three, with $\alpha,\gamma\ge0$ and $\beta>0$. For each $0<t\le1$, the displayed cost attains a minimum over $0<x<y\le1$. Every minimizing design at every scale has $y=1$ if and only if $\alpha\le\gamma$. If $\gamma<\alpha$, every minimizing design at $t=1$ has $y<1$.
:::

::: proof
After multiplication by the diagonal matrix, the row for the weight of multiplicity two still has the largest absolute entry in each column. Its inner-reading term gives a lower bound of $3\beta/[x^2(y-x)]$. This confines the search for a minimum to a closed set on which both $x$ and $y-x$ stay away from zero. The cost is continuous there and attains its minimum.

If $\alpha\le\gamma$, fix $x/y$ and increase $y$. Rationalizing the differences of square roots shows that the absolute row sum multiplied by $y^3$ strictly decreases. Multiplying back by $y^{-3}$ preserves the strict decrease. If $\gamma<\alpha$, fix $x$ at $t=1$ and move the endpoint $y=1$ to $1-s^2$. The term linear in $s$ in the cost change has a negative coefficient, so it dominates the quadratic remainder for sufficiently small $s>0$. The full proof is checked by the Lean kernel.
:::

When the outer tolerance is tighter than the anchor tolerance, all optima at scale one are interior. At small scales the endpoint result holds uniformly over the tolerances.

::: {.theorem #thm-app-m-nyman-weighted-outer-early-scale title="The optimal outer endpoint at small scales" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingWeightedOuter.weighted_outer_early_scale"}
Use the same deterministic error model for linear inversion of three readings, with $\alpha,\gamma\ge0$ and $\beta>0$. If $0<t\le1/2$, replacing a design $0<x<y<1$ by $(x/y,1)$ strictly decreases the cost. Thus every minimizing design over $0<x<y\le1$ has $y=1$.
:::

::: proof
Fix $r=x/y$ and write the cost as a numerator divided by $(1-r)y^3$. The numerator depends on the physical outer depth $ty$ and separates into the anchor, inner-reading and outer-reading terms. The earlier radial comparison with zero anchor tolerance controls the last two terms. Rationalizing the square root differences in the anchor term gives a uniform bound proportional to $1-r$ on the difference between the reciprocal root sums, provided both outer depths are at most $1/2$. This gives the required decrease of the anchor term and preserves the strict comparison for the whole objective. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-app-m-nyman-weighted-outer-transition title="Uniqueness and the outer-depth transition" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingWeightedTransition.weighted_outer_unique_transition"}
In the same three-reading inversion problem, assume $\alpha,\gamma\ge0$ and $\beta>0$. For each $0<t\le1$, the cost has a unique minimizer over $0<x<y\le1$. Let $v_*$ be the actual outer depth at the scale-one optimum. Then the actual outer depth at scale $t$ satisfies
$$
ty=\min(t,v_*).
$$
:::

::: proof
Write the two actual positive depths as $tx=a(2-a)$ and $ty=b(2-b)$, where $0<a<b\le1$. The gap between them factors as $(b-a)(2-a-b)$. After dividing by the common positive factor $t^3$ at each scale, the terms of the cost are nonnegative tolerances times positive quotients. Each quotient has a convex logarithm. The denominator of the inner-reading term contains both $a$ and $b-a$. At least one of them changes between any two distinct designs. Its negative logarithm gives a strict convexity inequality along the segment joining those designs. Since $\beta>0$, the total cost is strictly convex.

In the new coordinates, the scale imposes only an upper bound on $b$. If the scale-one optimum satisfies this bound, it remains the unique optimum. If it exceeds the bound, any candidate strictly below the bound can move along the line toward the scale-one optimum until it reaches the bound, strictly lowering the cost. The optimal outer depth is therefore the smaller of the available depth and $v_*$. The full proof is checked by the Lean kernel.
:::

When $\alpha\le\gamma$, $v_*=1$. When $\gamma<\alpha$, the half-scale theorem and the exclusion of the endpoint at scale one give $1/2\le v_*<1$. In this case, the optimum uses the largest available outer depth through $t=v_*$. At larger scales, both actual sampling depths stay at those of the scale-one optimum. Near the equal-tolerance boundary, fix the anchor tolerance $\alpha>0$ and inner reading tolerance $\beta>0$, and write $\delta=\alpha-\gamma>0$. Let $(x_\delta,v_\delta)$ be the scale-one optimum, with baseline inner depth $x_0$ at $\delta=0$. For $A_0=(\alpha+\beta)(1+\sqrt{1-x_0})/(2x_0^2)-\alpha/(4x_0)$, the coefficient $C=(1-x_0)/(4A_0+\alpha(2-x_0))$ is positive. As $\delta\downarrow0$, $\sqrt{1-v_\delta}/\delta\to C$ and hence $1-v_\delta=C^2\delta^2+o(\delta^2)$. The positive inner tolerance keeps the optimal designs in a common compact set away from zero inner depth and node collision. The designs converge to the unique optimum at equal tolerances. Stationarity in the outer coordinate $\sqrt{1-v_\delta}$ gives the coefficient. [Quadratic asymptotic of the outer-depth deficit](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTransitionQuadratic.weighted_outer_quadratic_gap) An explicit formula for $v_*$ at general tolerances remains open.

The same scale-one optimizer admits a real-analytic continuation in the signed outer-root coordinate. With the positive tolerances $\alpha,\beta$ fixed, there are real-analytic functions $X,Q$ near $\delta=0$ with $X(0)=x_0$ and $Q(0)=0$. For all sufficiently small $\delta>0$, the unique minimum over $0<x<v\le1$ has $x_\delta=X(\delta)$ and $\sqrt{1-v_\delta}=Q(\delta)$. At the threshold the signed cost is even in the outer root, so the inner stationary equation has zero outer derivative. The outer equation vanishes along the inner axis. The remaining two derivatives are strictly positive, and convergence of the optimal designs identifies the analytic implicit branch with the optimizer on the positive side. For $\gamma\ge\alpha$ the physical optimum still has outer depth $1$. [Analytic optimizer branch](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTransitionAnalytic.weighted_optimizer_root_analytic) With $\delta=\alpha-\gamma$ varying across zero, the actual inner depth is continuously differentiable near the threshold. Let $H_{xx}$ be the second derivative in $x$ of the baseline cost at $(x_0,1)$ with the outer depth fixed. Then $x'_0=3/((1-x_0)^2H_{xx})>0$, where the derivative is with respect to $\delta$. For $\delta\le0$, strict convexity of the endpoint slice identifies the inner minimizer with a local analytic stationary branch. The two branches have matching first derivatives because the inner stationary equation has zero outer-root derivative at the threshold. [Inner-depth derivative across the threshold](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTransitionInnerThreshold.weighted_inner_threshold_contDiff) The actual outer depth is also continuously differentiable near zero, with $v'(0)=0$. Its derivative has left and right slopes $0$ and $-2C^2$, respectively, so $v''(0)$ does not exist. On the left $v$ is constant, and on the right $v=1-Q^2$ with $Q(0)=0$ and $Q'(0)=C$. [One-sided second derivatives of the outer depth](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTransitionOuterRegularity.weighted_outer_depth_sharp_regularity) The inner-depth derivative also has two one-sided derivatives at zero. Their right-minus-left difference is $C x'_0>0$, so the inner depth has no second derivative at the threshold. In the right stationary equation, the signed outer root contributes $-3C/(1-x_0)^2$ to the second derivative. The matching inner slopes cancel the other chain-rule terms, giving $H_{xx}(x''_+(0)-x''_-(0))=3C/(1-x_0)^2$. The argument uses minimizing designs only in a neighborhood of the threshold. [Inner-depth second derivative jump](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTransitionInnerCurvature.weighted_inner_depth_curvature_jump) The same threshold changes the curvature of the optimal cost. Write $m(\delta)$ for the minimum of the original scale-one weighted cost over $0<x<v\le1$ near $\delta=0$, and put $s=1-x_0$ and $D=4A_0+\alpha(2-x_0)$. In terms of the baseline inner-depth curvature $H_{xx}$ with outer depth fixed at $1$, the value is continuously differentiable near zero with $m'(0)=-(4-x_0)/s$. The left derivative of $m'$ at zero is $L=-9/(s^4H_{xx})$ and the right derivative is $R=L-(4-x_0)/D$. Since $R<L<0$, the value has no second derivative at the threshold. Varying the tolerance at a fixed current optimizer gives a cost curve that touches the value from above. Its slope gives the derivative of the value. Differentiating that slope along the two optimal branches gives the same inner-depth contribution on both sides, with the right outer-root slope $s/D$ contributing the additional negative term. [One-sided curvatures of the optimal cost](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTransitionAttainedValue.weighted_attained_value_curvature)

Varying the scale together with the tolerances moves the cap on the outer depth. In physical depths $(tx,tv)$, the original cost divided by $t^3$ is the scale-one cost with the outer depth capped at $t$. This lets us compare the two minima on the same cost function.

::: {.theorem #thm-nyman-weighted-moving-scale-penalty title="Joint cost penalty of the moving scale cap" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedMovingScalePenalty.weighted_moving_scale_penalty"}
Fix positive tolerances $\alpha,\beta$. Let $m_t(\delta)$ be the minimum of the original weighted cost over $0<x<v\le1$ at $\gamma=\alpha-\delta$. Take $(t,\delta)\to(1,0)$ within $0<t\le1$ and $\delta\le\alpha$. Use the baseline inner depth $x_0$, $s=1-x_0$, $D=4A_0+\alpha(2-x_0)$ and $C=s/D$. Put $r=\sqrt{1-t}$, $K=(4-x_0)D/s^2$ and $z_+=\max(z,0)$. Then

$$
\frac{m_t(\delta)}{t^3}-m_1(\delta)
 =\frac K2\bigl[(r-C\delta)_+^2-(-C\delta)_+^2\bigr]
   +o\bigl((r+|\delta|)^2\bigr).
$$
:::

Minimize over the inner depth for each fixed outer root. Testing each slice with the other slice's optimal inner depth bounds the cost difference above and below. The quadratic and mixed terms in both bounds have the same coefficients at the baseline, so completing the square gives the displayed expression. At $t=1$ the costs agree exactly, and at $\delta=0$ the leading term is $K(1-t)/2$. For $\delta>0$ the quadratic term vanishes when $r\le C\delta$. The cap increases the cost exactly when $r$ exceeds the actual scale-one outer root $\sqrt{1-v_\delta}$.

When $r$ approaches the actual outer root, the remainder needs to be controlled on the scale of the clipping distance itself.

::: {.theorem #thm-nyman-weighted-actual-cap-penalty title="Joint cost expansion on the actual clipping scale" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedActualCapPenalty.weighted_actual_cap_penalty"}
Keep the positive tolerances $\alpha,\beta$, the attained cost $m_t(\delta)$ of the original weighted problem, and the constants $C,K$. Let $q(\delta)=\sqrt{1-v_1(\delta)}$, where $v_1(\delta)$ is the optimal outer depth at scale one with outer-reading tolerance $\alpha-\delta$. Write $d=(r-q(\delta))_+$ and $\delta_-=(-\delta)_+$. As $(t,\delta)$ approaches $(1,0)$ within $0<t\le1$ and $\delta\le\alpha$,

$$
\frac{m_t(\delta)}{t^3}-m_1(\delta)
=\frac K2d^2+KC\delta_-d+o(d^2+\delta_-d).
$$

For every $\varepsilon>0$, the absolute error is at most $\varepsilon(d^2+\delta_-d)$ throughout a sufficiently small neighborhood in the legal domain. In that neighborhood the normalized cost agrees exactly with the scale-one cost at $d=0$.
:::

Both costs come from the same function minimized over the inner depth, evaluated at outer roots $q$ and $q+d$. For sufficiently small positive $\delta$, this function is stationary at $q$. For $\delta\le0$, the root stays at the endpoint zero, where the slope in the feasible direction is $\delta_-$ times a coefficient tending to $KC$. The curvature along the segment joining the two roots tends to $K$, giving the uniform Taylor remainder.

In particular, along paths with $\delta<0$ and $0<r=o(|\delta|)$, we have $d=r$, and the normalized cost increase is $(KC+o(1))|\delta|r$. On these paths $r^2=o(|\delta|r)$.

## A scalar sign test for the outer threshold

::: {.theorem #thm-app-m-nyman-outer-transition-sign title="The outer gradient locates the cap" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedOuterTransitionSign.weighted_outer_transition_sign"}
Fix anchor, inner and outer tolerances $\alpha>\gamma\ge0$ and $\beta>0$. Write $u=a(2-a)$ and $v=b(2-b)$ for the physical depths in transformed coordinates, with $0<a<b\le1$. Let $F(a,b)$ be the original weighted inverse cost at scale one in these coordinates. For each $0<b<1$, the open inner slice $0<a<b$ has a unique minimizer $X(b)$. The partial derivative
$$
G(b)=\partial_b F(X(b),b)
$$
is strictly increasing and has one zero $b_*$ in $(0,1)$. The sign is negative below $b_*$ and positive above it. At any legal scale $t$, the physical outer depth of the original optimum is $\min\{t,b_*(2-b_*)\}$.
:::

::: proof
The inner-weight term gives $F(a,b)\ge3\beta/[4a^2(b-a)]$. Its numerator contains $(1-b)^2+3\ge3$, and the remaining positive denominator factors satisfy $(2-a)(2-a-b)\le4$. The cost tends to infinity at both ends of each fixed inner slice, so the minimum is attained on a compact subinterval. Strict convexity gives uniqueness and the interior minimum satisfies $\partial_aF=0$.

Let $z_i=(X(b_i),b_i)$ for $b_1<b_2$. The strictly convex function along the segment joining $z_1$ and $z_2$ has strictly ordered endpoint derivatives. The terms in the inner direction vanish, leaving $(b_2-b_1)G(b_1)<(b_2-b_1)G(b_2)$. At scale one the original minimum has an interior outer depth when $\gamma<\alpha$. Its transformed inner coordinate is the slice minimizer, and the outer partial derivative vanishes there. The physical cap law turns this zero into the stated threshold.

The full proof is checked by the Lean kernel.
:::

### Error bound from the outer derivative

::: {.theorem #thm-app-m-nyman-outer-residual title="The derivative residual bounds the threshold error" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedOuterResidual.weighted_outer_residual"}
Under the same assumptions $\alpha>\gamma\ge0$ and $\beta>0$, let $G(b)=\partial_b F(X(b),b)$ and let $b_*$ be its interior zero. For $0<b_1<b_2<1$,
$$
G(b_2)-G(b_1)\ge\frac{27\beta}{8}(b_2-b_1).
$$
Consequently, at every $0<b<1$,
$$
|b-b_*|\le\frac{8|G(b)|}{27\beta},
\qquad
|b(2-b)-b_*(2-b_*)|\le\frac{16|G(b)|}{27\beta}.
$$
:::

::: proof
Write $W$ for the inner-weight summand. The bound $a^2(b-a)\le4b^3/27$ follows by expanding $(3a-2b)^2(3a+b)\ge0$. The remaining positive denominator factors have product at most four, and the numerator is at least $3\beta$. Thus $W\ge81\beta/16$ on the legal triangle.

For $0<x\le1$, the function $-\log x-x^2/2$ is convex. Apply it twice to $a$ and once to $b-a$. The identity
$$
a^2+\tfrac12(b-a)^2=\tfrac32(a-b/3)^2+\tfrac13 b^2
$$
then shows that $\log W-b^2/3$ is convex. The other logarithmic terms are convex on the legal triangle. On a segment with endpoint weights $\theta$ and $1-\theta$, this gives a logarithmic Jensen gap of at least $\theta(1-\theta)(b_2-b_1)^2/3$. Using $e^x\ge1+x$ and $W\ge81\beta/16$ gives convexity of $W-(27\beta/16)b^2$. Adding the convex contribution of the other weights preserves this inequality for $F$.

Along the segment joining $(X(b_i),b_i)$, the endpoint inner derivatives vanish. Ordering the derivatives of $F-(27\beta/16)b^2$ along the segment gives the stated slope bound. Evaluate it against the zero $b_*$ and use $|b(2-b)-b_*(2-b_*)|=|b-b_*|(2-b-b_*)$.

The full proof is checked by the Lean kernel.
:::

The estimate uses the exact partial derivative at the attained inner minimizer. To apply it to an approximate evaluation $\widehat G$, an independent bound $|\widehat G-G(b)|\le\varepsilon$ gives the physical error bound $16(|\widehat G|+\varepsilon)/(27\beta)$. Obtaining that evaluation bound and finding the optimal uniform slope coefficient remain separate questions.

### A certificate from both partial derivatives at a trial design

::: {.theorem #thm-app-m-nyman-trial-gradient title="Both partials bound both physical depth errors" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedTrialGradient.weighted_trial_gradient_certificate"}
Assume $\alpha>\gamma\ge0$ and $\beta>0$. Let $(a_*,b_*)$ be the interior stationary design for the scale-one transformed cost $F$, with $a_*=X(b_*)$. For any trial pair $0<a<b<1$, suppose $|\partial_a F(a,b)|\le r_a$ and $|\partial_b F(a,b)|\le r_b$. Write $u(s)=s(2-s)$. Then each of the two errors $|u(a)-u(a_*)|$ and $|u(b)-u(b_*)|$ is at most
$$
\frac{64}{81\beta}\sqrt{r_a^2+r_b^2}.
$$
:::

::: proof
In the logarithm of the inner-weight summand, the quadratic contributions from two copies of $-\log a$ and one copy of $-\log(b-a)$ satisfy
$$
a^2+\frac{(b-a)^2}{2}-\frac{a^2+b^2}{4}
=\frac{(2a-b)^2+a^2}{4}.
$$
The right side is convex. The logarithm stays convex after subtracting $(a^2+b^2)/4$. As above, the floor $81\beta/16$ and the exponential tangent bound give convexity of $F-(81\beta/64)(a^2+b^2)$.

Let $d=(a-a_*,b-b_*)$. Compare the endpoint derivatives of the shifted cost along that segment. The original gradient vanishes at the stationary endpoint, giving $(81\beta/32)\|d\|_2^2\le\nabla F(a,b)\cdot d$. By Cauchy–Schwarz, $\|d\|_2\le32\sqrt{r_a^2+r_b^2}/(81\beta)$. The depth map has Lipschitz constant two on $[0,1]$.

The full proof is checked by the Lean kernel.
:::

The two derivative bounds must hold at the same legal trial pair. For $(\alpha,\beta,\gamma)=(1,1,0)$ and $(a,b)=(0.50446777,0.96664807)$, exact rational evaluation bounds each partial in magnitude by $10^{-5}$. Each physical depth error is at most $3/250000$.

### A trial certificate at finite scale

::: {.theorem #thm-app-m-nyman-capped-trial title="The adjusted gradient and cap slack bound both physical depth errors" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedCappedTrial.weighted_capped_trial_certificate"}
Assume $0<t<1$, $\alpha,\gamma\ge0$, and $\beta>0$. Let $c=1-\sqrt{1-t}$ and $\mu=81\beta/32$. For a feasible trial $(a,b)$ with $0<a<b\le c$, choose $\lambda\ge0$ and a bound
$$
R\ge\sqrt{\bigl(\partial_a F(a,b)\bigr)^2+\bigl(\partial_b F(a,b)+\lambda\bigr)^2}.
$$
Relative to the attained minimum at the same scale, the Euclidean distance in transformed coordinates is at most half of the following bound. The two physical depth errors are each at most
$$
\frac{R+\sqrt{R^2+4\mu\lambda(c-b)}}{\mu}.
$$
:::

::: proof
Let $\Delta$ be the vector from the minimizing design to the trial in transformed coordinates. Both endpoints lie in the same capped triangle. The directional derivative at the minimum along this segment is nonnegative. The convexity of $F$ after subtracting $\mu(a^2+b^2)/2$ implies $\mu\|\Delta\|_2^2\le\nabla F(a,b)\cdot\Delta$. Add and subtract $\lambda$ in the outer component. Because the minimizer's transformed outer coordinate is at most $c$, Cauchy–Schwarz gives
$$
\mu\|\Delta\|_2^2\le R\|\Delta\|_2+\lambda(c-b).
$$
Solve the quadratic inequality and use the Lipschitz constant two of the physical depth map.

The full proof is checked by the Lean kernel.
:::

At the cap the slack term vanishes, including for a strictly positive multiplier. With weights $(1,1,0)$ and $t=399/400$, the trial $(25210203/50000000,19/20)$ lies at the cap. The multiplier $3302293/500000$ makes both adjusted partials at most $10^{-5}$ in magnitude, as checked by exact rational evaluation. Both physical depth errors are at most $3/250000$. With inexact arithmetic, the enclosure for $R$ must account for the errors in both adjusted partials at the same feasible point.

The fixed modulus above applies at every cap. A sharper modulus comes from the denominator factors $a$ and $b-a$, each of which is bounded by $c$. The two estimates below give the curvature for the capped triangle and carry it into the same trial certificate.

::: {.theorem #thm-app-m-nyman-capped-curvature title="The joint curvature has fifth-power dependence on the cap" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedCappedCurvature.weighted_capped_curvature_bounds"}
Assume $0<c\le1$, $\alpha,\gamma\ge0$, and $\beta>0$. On the triangle $0<a<b\le c$, call $m$ a joint curvature modulus if $F(a,b)-m(a^2+b^2)/2$ is convex. The value $81\beta/(32c^5)$ is a joint curvature modulus, and every joint curvature modulus satisfies

$$
m\le\frac{128(88\alpha+256\beta+16\gamma)}{c^5}.
$$

:::

::: proof
The inner term has denominator $a^2(2-a)(b-a)(2-a-b)$. Normalizing $a$ and $b-a$ by $c$ shows that $-2\log a$ and $-\log(b-a)$ contribute quadratic curvature proportional to $c^{-2}$. The positive inner-weight summand has a floor of $81\beta/(16c^3)$, so the exponential tangent inequality transfers the logarithmic estimate to a joint curvature of order $c^{-5}$. For the upper bound, apply the midpoint inequality to $(c/4,c)$ and $(c/2,c)$. The cost at those endpoints is bounded by $(88\alpha+256\beta+16\gamma)/c^3$, and the squared coordinate separation is $c^2/16$.

The full proof is checked by the Lean kernel.
:::

For fixed weights the two bounds determine the power of $c$. The lower bound supplies a modulus for the trial certificate. The uniqueness theorem above gives a unique minimizing design at each scale $0<t\le1$, including unit scale.

::: {.theorem #thm-app-m-nyman-scaled-capped-trial title="Cap-dependent curvature sharpens both physical depth bounds" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedCappedCurvature.weighted_scaled_capped_trial_certificate"}
For $0<t\le1$, $\alpha,\gamma\ge0$, and $\beta>0$, let $c=1-\sqrt{1-t}$ and $m=81\beta/(32c^5)$. A minimizing design exists at scale $t$. For every feasible trial $(a,b)$, nonnegative multiplier $\lambda$, and enclosure $R$ of the adjusted gradient norm defined above, the transformed Euclidean distance to that design is at most

$$
\frac{R+\sqrt{R^2+4m\lambda(c-b)}}{2m}.
$$

Each physical depth error is at most twice this bound.
:::

::: proof
Apply the same feasible-segment estimate with the cap-dependent curvature. The constraint contributes $\lambda(c-b)$ to the resulting quadratic inequality, and the physical depth map has Lipschitz constant two.

The full proof is checked by the Lean kernel.
:::

At unit scale $m=81\beta/32$. At $t=3/4$, the cap is $1/2$. A trial at that cap has zero slack and the physical error bound $2R/m$ is one thirty-second of the bound obtained using the unit-scale modulus at the same trial, multiplier, and $R$. For weights $(1,1,0)$, take the trial $(3383422951/10000000000,1/2)$ and multiplier $5968430041207/10000000000$. Exact rational substitution bounds both adjusted partials in magnitude by $10^{-6}$. With $R=3/2000000$, each physical depth error is at most $1/27000000$.

## Exact inner readings

::: {.theorem #thm-app-m-nyman-weighted-zero-inner-transition title="The depth transition for exact inner readings" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedZeroInnerTolerance.weighted_zero_inner_transition"}
Set $\beta=0$, with $\alpha>0$ and $\gamma>0$. For every $0<t\le1$, the original weighted cost has a unique minimizer over $0<x<y\le1$. Its actual outer depth is $ty=\min(t,v_*)$, with $1/2\le v_*\le1$ and $v_*=1$ exactly when $\alpha\le\gamma$.
:::

::: proof
In the transformed coordinates above, the normalized cost is bounded below by $3\alpha/(4a)$ and by $3\gamma/[4(b-a)]$. The anchor term keeps each sublevel set away from zero inner depth, and the outer term keeps it away from collision. A sublevel through any feasible point lies in a compact subset of the legal triangle, so the minimum is attained. The denominator of the outer term contains $b$ and $b-a$. Together they determine $(a,b)$, so their negative logarithms supply strict convexity along every nonconstant segment. The same nested triangles then give the exact depth cap. The radial comparison at scale $1/2$ puts the optimum at the outer cap there, so $v_*\ge1/2$. The scale-one endpoint comparison uses strict decrease of the anchor contribution when $\gamma\ge\alpha$, and an improvement into the interior when $\gamma<\alpha$.
:::

### The limiting coefficient of the optimal curvature

::: {.theorem #thm-app-m-nyman-capped-curvature-limit title="The optimal curvature has an attained limiting coefficient" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeightedCappedLimit.weighted_capped_curvature_limit"}
Fix $\alpha,\gamma\ge0$ and $\beta>0$. For $0<c\le1$, let $m(c)$ be the supremum of the real $m$ for which $F(a,b)-m(a^2+b^2)/2$ is convex on $0<a<b\le c$. Then $c^5m(c)$ converges as $c\downarrow0$ to a positive limit. The limit is the attained minimum
$$
\min_{0<u<1,\,\|h\|_2=1}D^2G(u,1)[h,h],
\qquad
G(u,v)=\alpha\left(\frac1{u^2v}+\frac1{uv^2}\right)
       +\frac{\beta}{u^2(v-u)}+\frac{\gamma}{v^2(v-u)}.
$$

For every $0<u<v<1$ and $\|h\|_2=1$, the value $D^2G(u,v)[h,h]$ is strictly greater than the minimum.
:::

::: proof
For $0<c\le1$, write $G_c(u,v)=c^3 F(cu,cv)$ on $0<u<v\le1$. This rational family extends smoothly to $c=0$ with value $G$. Its directional second derivatives converge locally uniformly to those of $G$. For a unit direction the positive inner-weight term gives the lower bound $3\beta/[8u^2(v-u)]$, uniformly for $0\le c\le1$. A fixed interior point supplies a bounded comparison value. All minima therefore lie in one compact set separated from $u=0$ and $u=v$, where uniform convergence permits taking the limit of the minima. The Hessian criterion, extended to the cap edge by continuity, identifies the minimum for $c>0$ with $c^5m(c)$. Since $G$ has degree $-3$, its directional second derivative at $(u,v)$ is $v^{-5}$ times the value at $(u/v,1)$ in the same direction. Positivity makes this value strictly greater if $v<1$, so every minimizing depth pair lies on $v=1$.

The Hessian criterion on open convex domains is given in Boyd and Vandenberghe, *Convex Optimization*, §3.1.4. The full proof is checked by the Lean kernel. [Convex Optimization](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=85)
:::

For fixed weights, the formula reduces the coefficient to a one-variable minimization of the smaller Hessian eigenvalue along the cap edge.

#### Exact coefficient for the inner weight alone

::: {.theorem #thm-app-m-nyman-pure-inner-curvature-limit title="An exact formula for the pure inner coefficient" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/PureInnerCurvatureLimit.pure_inner_curvature_limit"}
Set $\alpha=\gamma=0$ and fix $\beta>0$. There is a unique real $r>2$ satisfying
$$
-12r^6+88r^5-172r^4+192r^3-255r^2+234r-72=0.
$$
The normalized curvature $c^5m(c)$ converges to
$$
\beta\,\frac{8(1+r)^5(2r-3)}{r^2(3r-4)(2r^2+3)}.
$$
In the limiting problem the Hessian minimum over the capped triangle and the unit directions equals this coefficient. Every minimizing depth pair is $(r/(1+r),1)$.
:::

::: proof
Every minimum occurs at $v=1$ by the capped curvature limit. On that edge use $r=u/(1-u)>0$. In the normalized depth coordinates $(u,v)$, the Hessian of $G/\beta$ is $2(1+r)^5/r^4$ times
$$
\begin{pmatrix}
r^2-2r+3 & r-r^2\\
r-r^2 & r^2
\end{pmatrix}.
$$
The determinant of the displayed matrix is $2r^2$ and its trace is $2r^2-2r+3$. For $0<r\le2$, the scaled determinant-over-trace bound is at least $30$. At $r=5$, the unit direction proportional to $(1,21/25)$ gives a value strictly below $30$. Thus a minimizing ratio lies in $r>2$, where the two eigenvalues are distinct.

Write $\mu$ for the smaller eigenvalue of the displayed matrix. At a minimizing ratio, differentiate $2(1+r)^5\mu/r^4$ and use $\mu^2-(2r^2-2r+3)\mu+2r^2=0$. This yields $(3r-4)(2r^2+3)\mu=4r^2(2r-3)$. Eliminating $\mu$ gives the stated polynomial. After writing $r=2+x$ and dividing the polynomial equation by $x^3$, it becomes
$$
208/x^3+750/x^2+929/x+416=12x+56x^2+12x^3.
$$
The left side decreases strictly and the right side increases strictly for $x>0$, so the attained minimizing ratio is the unique root in $r>2$. Substituting the expression for $\mu$ gives the coefficient.

The full proof is checked by the Lean kernel.
:::

#### Exact coefficient for the outer weight alone

::: {.theorem #thm-app-m-nyman-pure-outer-curvature-limit title="The extended boundary attains the pure outer coefficient" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/PureOuterCurvatureLimit.pure_outer_curvature_limit"}
Set $\alpha=\beta=0$ and fix $\gamma>0$. For $0<c\le1$, let $m(c)$ be the supremum of the real $m$ for which $F(a,b)-m(a^2+b^2)/2$ is convex on $0<a<b\le c$. Then
$$
\lim_{c\downarrow0} c^5m(c)=\gamma(7-\sqrt{41}).
$$
For the limiting cost $G(u,v)=\gamma/[v^2(v-u)]$ on $0\le u<v\le1$, the least directional Hessian over Euclidean unit directions is $\gamma(7-\sqrt{41})$. Some unit direction at $(0,1)$ attains it. At every other depth pair in the extended domain, every unit direction gives a strictly larger value. The infimum on $0<u<v\le1$ is approached by legal pairs with $u\downarrow0$ and $v=1$.
:::

::: proof
The normalized costs $c^3 F(cu,cv)$ extend smoothly to $u=0$ for $0<v\le1$. Their Hessians in unit directions have a uniform lower bound $3\gamma/[8v^2(v-u)]$ for $0\le c\le1$. A fixed boundary trial bounds the minimum from above. The floor confines minimizers to a common compact subset separated from $u=v$, where the minima converge by continuity. The Hessian criterion and continuity along legal depths identify the extended minimum with $c^5 m(c)$ for $c>0$.

At $c=0$ the Hessian scales as $v^{-5}$. At relative gap $(v-u)/v=1$ the normalized matrix after dividing out $\gamma$ is $\left(\begin{smallmatrix}2&-4\\-4&12\end{smallmatrix}\right)$. Comparing quadratic forms by a sum of squares shows strict increase for a smaller relative gap in each unit direction. The smaller eigenvalue at relative gap one is $7-\sqrt{41}>0$, so $v<1$ also increases the curvature strictly.

The full proof is checked by the Lean kernel.
:::

#### Exact coefficient for the anchor weight alone

::: {.theorem #thm-app-m-nyman-pure-anchor-curvature-limit title="The equal-depth corner attains the pure anchor coefficient" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/PureAnchorCurvatureLimit.pure_anchor_curvature_limit"}
Set $\beta=\gamma=0$ and fix $\alpha>0$. Let $m(c)$ be the supremum of the real $m$ for which $F(a,b)-m(a^2+b^2)/2$ is convex on $0<a<b\le c$. Then
$$
\lim_{c\downarrow0} c^5 m(c) = 4\alpha .
$$
On the extended domain $0<u\le v\le1$, the limiting cost $G(u,v)=\alpha(u^{-2}v^{-1}+u^{-1}v^{-2})$ has directional Hessian at least $4\alpha$ in every Euclidean unit direction. Some unit direction attains equality at $(1,1)$. At every other depth pair in the extended domain, all unit directions give strictly greater curvature.
:::

::: proof
For $0\le c\le1/2$ the normalized anchor cost extends smoothly across the equal-depth boundary at positive depths. The first summand's logarithmic curvature and the second summand's convexity give a directional Hessian floor of $3\alpha/(4u^2v)$ in unit directions. This bound keeps the minimizing depths away from $u=0$ on a common compact set. The minima converge by joint continuity. The Hessian criterion and continuity from strictly ordered depths identify the extended minimum with $c^5m(c)$ for small positive $c$.

At $c=0$, homogeneity reduces the Hessian to its values on $v=1$ multiplied by $v^{-5}$. On that edge the directional Hessian increases strictly with $x=1/u$ by a sum of squares. At $x=1$ its matrix divided by $\alpha$ has diagonal entries $8$ and off-diagonal entries $4$, with smaller eigenvalue $4$ and a corresponding unit eigenvector parallel to $(1,-1)$. Legal depth pairs approach the corner along $v=1$ and $u\uparrow1$.

The full proof is checked by the Lean kernel.
:::

#### The radial threshold at a fixed cap

Set the anchor weight to one and both gap weights to zero. Write $F_c$ for the normalized cost and $q_c(m)$ for its curvature at the repeated depth $(m,m)$ in the unit anti-diagonal direction $d_-=(1,-1)/\sqrt2$. Let $P(x)=40-76x+53x^2-24x^3$.

::: {.theorem #thm-app-m-nyman-fixed-cap-radial-threshold title="Fixed-cap radial minimum and separated samples" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FixedCapAnchorRadial.fixed_cap_anchor_radial_threshold"}
For real $c,m$ with $m>0$ and $cm<1$,

$$
q_c(m)=\frac{8-7cm+6(cm)^2}{2(1-cm)m^5},\qquad q_c'(m)=-\frac{P(cm)}{2(1-cm)^2m^6}.
$$

The polynomial $P$ has one real root $\rho\in(0.82224,0.82225)$. For each $0<c<1$, the unique minimizer of $q_c$ on $0<m\le1$ is $\min(1,\rho/c)$. If $c>\rho$, some $0<u<v\le1$ has curvature of $F_c$ in direction $d_-$ strictly below $q_c(1)$. At $c=1/2$, the curvature of $F_c$ at $(1/2,1)$ in the unit direction $(-7/25,24/25)$ is strictly below $q_{1/2}(3/4)$.
:::

Differentiating twice along the anti-diagonal at a repeated depth gives the curvature formula. The sign of $P$ determines radial monotonicity, and continuity carries the interior minimizer's strict improvement over the corner to separated samples. The fixed-mean example gives $1420488/78125<25472/1215$, so diagonal curvature at the same mean can exceed a separated sample's curvature.

#### The sharp curvature infimum at a fixed cap

::: {.theorem #thm-app-m-nyman-fixed-cap-global-infimum title="Sharp fixed-cap curvature and nonattainment" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FixedCapAnchorRadial.fixed_cap_anchor_global_infimum"}
For $0<c<1$, put $m_* = \min(1,\rho/c)$. Among all separated depths $0<u<v\le1$ and all Euclidean unit directions $d$, the infimum of $D_d^2F_c(u,v)$ is $q_c(m_*)$. Every such curvature is strictly greater than this value.
:::

::: {.proof #pf-app-m-nyman-fixed-cap-global-infimum}
Write $m=(u+v)/2$ for the mean and $g=(v-u)/2$ for half the gap. Use the orthonormal mean and gap directions and subtract $q_c(m_*)I$ from the Hessian. The gap entry stays positive because $q_c(m_*)$ bounds the diagonal curvature at every $m$. At a positive gap, the added terms in that entry give a strict gain. For the determinant, clear the positive denominators. If $c<\rho$, write $c=\rho r/(1+r)$, $u/v=1/(1+2s)$ and $v=1/(1+w)$ with $r,w\ge0$ and $s>0$. If $c\ge\rho$, write $x=cm$ and split at $x=\rho$. Use $x=\rho/(1+r)$ below the split and $x=(\rho+r)/(1+r)$ above it, with $r\ge0$. Reduce the resulting coefficient polynomials using $P(\rho)=0$. Rational bounds on $\rho$ certify nonnegative coefficients and a positive contribution when $s>0$. These two positive minors give strict positivity in every unit direction.

For $h>0$ sufficiently small, $(m_*-2h,m_*-h)$ is a legal separated pair. Its curvature in direction $d_-$ tends to $q_c(m_*)$ by continuity. This path also applies at $m_*=1$. The full proof is checked by the Lean kernel.
:::

The change at $c=\rho$ locates the repeated depth that gives the sharp limit. The bound concerns the pure-anchor cost with both gap weights zero. With positive gap weights, the Hessian can be singular near the same colliding depths, so convergence of optimal curvatures as those weights vanish requires a separate argument.

#### Fifth-root shifts for a weak anchor weight

::: {.theorem #thm-app-m-nyman-weak-anchor-curvature-limit title="Weak anchor-weight asymptotics for curvature and the minimizing depth" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeakAnchorCurvatureLimit.weak_anchor_curvature_limit"}
Fix the outer weight $\gamma>0$ and set the inner weight $\beta=0$. For each fixed $\alpha>0$, let $L(\alpha)$ be the least Euclidean unit-direction Hessian of
$$
G(u,v)=\alpha(u^{-2}v^{-1}+u^{-1}v^{-2})+\frac{\gamma}{v^2(v-u)}
\quad\text{on }0<u<v\le1.
$$
The minimum is positive and attained, and every minimizing depth pair has $v=1$. The optimal convexity modulus $m(c)$ of the physical cost satisfies $c^5m(c)\to L(\alpha)$ as $c\downarrow0$ at fixed weights.

Write $\alpha=\gamma\varepsilon$, $s=\varepsilon^{1/5}$ and $k=(\sqrt{41}-5)/4$. Put
$$
A=\frac{6-20k+20k^2}{1+k^2},\qquad
B=\frac{6}{1+k^2},\qquad r_*=(4B/A)^{1/5}.
$$
As $\varepsilon\downarrow0$,
$$
\frac{L(\gamma\varepsilon)/\gamma-(7-\sqrt{41})}{s}\longrightarrow\frac54Ar_*.
$$
Every selection of minimizing depths satisfies $u/s\to r_*$. There is a constant $C>0$ common to all attaining selections such that eventually $|y-kx|\le Cs$ for the attaining Euclidean unit direction $(x,y)$.
:::

::: proof
With both weights positive, the fixed-weight curvature result gives attainment on $v=1$ and the small-cap limit. On that edge, with the anchor term absent, the outer Hessian divided by $\gamma$ has its boundary minimum at $u=0$ with least eigenspace spanned by $(1,k)$. A trial in that direction at $u=r_*s$ gives excess curvature of order $s$. For an actual minimizing unit direction $(x,y)$, the outer excess bounds $u$ and $(y-kx)^2$. The direction then has $x^2$ bounded below by a positive constant. The anchor Hessian in the same direction bounds the rescaled depth $r=u/s$ away from zero.

On the resulting compact interval of positive $r$, the normalized difference from the pure outer boundary form has a continuous extension to $s=0$. The squares and product of the minimizing direction coordinates converge to those of the normalized vector parallel to $(1,k)$. The limiting correction there is $Ar+B/r^4$. The nonnegative boundary excess and the fixed-direction trial bound the rescaled minimum from below and above. The excess of the profile controls squared distance to its unique minimizer $r_*$.

At the actual minimizing depth $u$, use the unit boundary eigenvector as a trial at the same depth. Write $z=y-kx$. The difference of the boundary quadratic forms is $(5+\sqrt{41})z^2$. The normalized correction depends linearly on the directional moments $x^2,xy,y^2$. Each moment differs from its eigenvector value by a factor of $z$ times a bounded function on the unit circle. The correction coefficients are bounded on the compact interval for $r$, so the same-depth comparison gives $(5+\sqrt{41})z^2\le Ms|z|$ with $M$ common to all minimizers. This yields the linear directional bound. The cap tends to zero at fixed weights before $\alpha/\gamma$ tends to zero.

The full proof is checked by the Lean kernel.
:::

#### Fourth-root shifts for a weak outer weight

::: {.theorem #thm-app-m-nyman-weak-outer-curvature-limit title="Weak outer-weight asymptotics for curvature and the minimizing gap" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeakOuterCurvatureLimit.weak_outer_curvature_limit"}
Fix the anchor weight $\alpha>0$ and set the inner weight $\beta=0$. For each fixed outer weight $\gamma>0$, the limiting cost
$$
G(u,v)=\alpha(u^{-2}v^{-1}+u^{-1}v^{-2})+\frac{\gamma}{v^2(v-u)}
$$
attains a positive least Euclidean unit-direction Hessian $L(\gamma)$ on $0<u<v\le1$, with every minimizing depth pair on $v=1$. The optimal convexity modulus $m(c)$ of the corresponding physical cost satisfies $c^5m(c)\to L(\gamma)$ as $c\downarrow0$ at fixed weights.

Write $\gamma=\alpha\varepsilon$, $s=\varepsilon^{1/4}$ and $r_*=(6/5)^{1/4}$. As $\varepsilon\downarrow0$,
$$
\frac{L(\alpha\varepsilon)/\alpha-4}{s}\longrightarrow\frac{40}{3}r_*.
$$
Every selection of minimizing depths satisfies $(1-u)/s\to r_*$.
:::

::: proof
At fixed positive weights, directional curvature floors from the anchor and outer terms keep minimizers away from $u=0$ and $u=v$, respectively. Continuity on a common compact set and the Hessian criterion give the physical modulus limit. The $v^{-5}$ homogeneity factor of the limiting Hessian places every minimum on $v=1$.

Set $r=(1-u)/s$. Applying both floors at the same depth and in the same direction confines $r$ to a fixed compact interval bounded away from zero. In coordinates parallel and perpendicular to $(1,-1)$, the anti-diagonal trial gives the profile $10r+4/r^3$ with normalized error bounded by a constant times $s$. Completing a square yields a matching lower bound in every unit direction. The profile has its unique minimum at $r_*$, with an excess that controls squared distance from $r_*$. The cap tends to zero at fixed weights before the outer weight tends to zero relative to the anchor weight.

The full proof is checked by the Lean kernel.
:::

The fourth-root law also applies when the inner and outer terms share a small total weight. Fix $\alpha>0$, write $\beta=\alpha\varepsilon t(\varepsilon)$ and $\gamma=\alpha\varepsilon(1-t(\varepsilon))$, and assume $0\le t(\varepsilon)\le1$ for all sufficiently small $\varepsilon>0$. The share may vary without a limit. With $s=\varepsilon^{1/4}$, every minimizing depth satisfies $v=1$ and $(1-u)/s\to r_*$. The least directional curvature $L$ still satisfies $(L/\alpha-4)/s\to(40/3)r_*$.

Indeed, on $0<u<v\le1$ the limiting inner term splits exactly:

$$
\frac1{u^2(v-u)}
=\frac1{u^2v}+\frac1{uv^2}+\frac1{v^2(v-u)}.
$$

The equality holds along a short line through each legal depth in every direction, including at $v=1$, because the identity only requires $0<u<v$. The limiting directional Hessians therefore agree for weights $(\alpha,\beta,\gamma)$ and $(\alpha+\beta,0,\beta+\gamma)$. After removing the positive factor $\alpha+\beta$, the effective ratio in [@thm-app-m-nyman-weak-outer-curvature-limit] is $\eta=\varepsilon/(1+\varepsilon t(\varepsilon))$. We have $\eta^{1/4}/s\to1$ and $\varepsilon t(\varepsilon)/s\to0$. If $J(\eta)$ is the least Hessian at effective anchor weight one, then

$$
\frac{L/\alpha-4}{s}=
\frac{J(\eta)-4}{\eta^{1/4}}\frac{\eta^{1/4}}{s}
+\frac{\varepsilon t(\varepsilon)}{s}J(\eta).
$$

The depth limit from the weak outer-weight law is uniform over attaining pairs. If uniformity failed, one could choose an offending minimizing pair at each offending ratio and any minimizing pair elsewhere, contradicting the law for that selection. This permits substitution of $\eta$ even when several values of $\varepsilon$ give the same ratio.

For each fixed original weight triple, the physical small-cap limit is the common least Hessian, by the fixed positive inner-weight result when $\beta>0$ and the weak outer-weight theorem's fixed-weight conclusion when $\beta=0$.

A finite cap changes the rational coefficient of the outer term. To compare curvatures as the gap closes, measure the error against the zero-cap Hessian at the same depths and in the same direction.

::: {.theorem #thm-app-m-nyman-outer-hessian-cap-relative title="Uniform relative cap estimate for the outer Hessian" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/OuterHessianCapRelative.normalized_outer_hessian_relative"}
Let $H_c$ be the Hessian of the normalized unit outer cost $O_c$ at $(u,v)$ in direction $d$, where

$$
O_c(u,v)=\frac{(1-cu)^2+3}{v^2(2-cv)(v-u)(2-cu-cv)},\qquad
O_0(u,v)=\frac{1}{v^2(v-u)}.
$$

For each $b<1$ there exists $C\ge0$ such that for $0\le c\le b$, $0\le u<v\le1$ and every $d\in\mathbb R^2$,

$$
\lvert H_c-H_0\rvert\le CcvH_0.
$$
:::

::: proof
Factor the outer term into its singular zero-cap cost and a smooth multiplier. In the differentiated product, the zero-cap Hessian controls the value and first derivative of the singular factor. Scaling the outer depth to one gives the effective cap $cv$ and the same Hessian scaling factor on both sides. The full proof is checked by the Lean kernel.
:::

At $c=v=1$ and $d=(1,0)$, put $g=1-u$. Then $H_1=18/g^4$ and $H_0=2/g^3$, so the relative error $9/g-1$ diverges as $g\downarrow0$.

The inner term admits a pole cancellation at positive cap. Write $A_c,I_c,O_c$ for the normalized unit anchor, inner and outer costs. With $K(u,v)=1/(2uv)$, their exact difference on the ordered triangle is

$$
I_c-O_c-A_c=cK+c^3\frac{u^2+v^2-uv}{2uv(2-cu)(2-cv)}.
$$

The anchor has its own linear correction $A_c-A_0=cK+O(c^2)$. The two smooth terms contribute with weights $\alpha+\beta$ and $\beta$.

::: {.theorem #thm-app-m-nyman-weighted-hessian-cap title="Smooth cap correction for the weighted Hessian" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeightedHessianCapExpansion.weighted_cap_first_order"}
Write $H_c$ for the Hessian of the normalized cost with real weights $\alpha,\beta,\gamma$, and $H_0$ for its limiting Hessian with the same weights. Evaluate all directional Hessians at the same $(u,v)$ and $d\in\mathbb R^2$. For each $b<1$ and $\delta>0$, there is a single $C\ge0$ such that for $0\le c\le b$ and $\delta\le u<v\le1$,

$$
\left|H_c-H_0-c(\alpha+2\beta)H(K)\right|
\le C\left[
  \left(|\alpha+\beta|c^2+|\beta|c^3\right)(d_1^2+d_2^2)
  +|\beta+\gamma|cvH(O_0)
\right].
$$

:::

::: proof
After the pole cancellation, the anchor and inner remainders extend smoothly across $u=v$ on the closed depth box $[\delta,1]^2$. Their second derivatives are bounded there uniformly for $c\in[0,b]$. The relative estimate [@thm-app-m-nyman-outer-hessian-cap-relative] controls the outer contribution at the same depths and in the same direction. The full proof is checked by the Lean kernel.
:::

The weights may be signed in this pointwise estimate. For fixed positive cap, the pure anchor Hessian remainder can diverge along a radial direction as both depths tend to zero. The effective outer contribution can still have an error linear in $c$, with the factor $H(O_0)$ retaining its dependence on the closing gap. The joint curvature limit also requires localization of the near-minimizing depths and directions.

### Joint weak-gap and small-cap curvature

The cap correction to the best curvature depends on where the directional Hessian is nearly minimal. Keep the cap $c$ of the transformed depths distinct from the scale of the gap tolerance.

::: {.theorem #thm-app-m-nyman-joint-curvature-limit title="Joint weak-gap and small-cap curvature" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeightedJointCurvatureLimit.joint_curvature_limit"}
Fix $\alpha>0$. As $\varepsilon\downarrow0$, take a share $t=t(\varepsilon)$ eventually in $[0,1]$ and a cap $c=c(\varepsilon)$ eventually positive with $c\to0$. Use weights $(\alpha,\beta,\gamma)=(\alpha,\alpha\varepsilon t,\alpha\varepsilon(1-t))$ and put $s=\varepsilon^{1/4}$. Let $m$ be the optimal physical curvature modulus on $0<x<y\le c$, and let $L$ be the infimum of the zero-cap normalized directional Hessian at the same weights over $0<u<v\le1$ and $d_1^2+d_2^2=1$. Then

$$
\frac{L/\alpha-4}{s}\longrightarrow \frac{40}{3}(6/5)^{1/4},
\qquad
\frac{c^5m-L}{\alpha c}\longrightarrow\frac12.
$$

:::

At zero cap the inner cost splits into the anchor and outer costs, so their effective weights are $\alpha+\beta$ and $\beta+\gamma$. At positive cap, [@thm-app-m-nyman-weighted-hessian-cap] transfers the Hessian increment both at a zero-cap minimizer and at a finite-cap trial point within $c^2$ of the normalized infimum. At both designs the depths tend to $(1,1)$, the unit direction satisfies $d_1+d_2\to0$, and the weighted outer Hessian tends to zero. The Hessian of $1/(2uv)$ tends to $1/2$ along those directions. Comparing the two infima preserves that coefficient.

The separate limits give $c^5m/\alpha=4+\frac{40}{3}(6/5)^{1/4}s+c/2+o(s+c)$, including when $c/s$ oscillates or tends to infinity. If $c/s\to\lambda<\infty$, the coefficient at scale $s$ is $\frac{40}{3}(6/5)^{1/4}+\lambda/2$. The comparison uses the extended normalized Hessian at zero cap.

For a fixed cap the coefficient can differ. At $\alpha=1$, $t=0$ and $c=1$, the modulus is at least $81/16$ for every $\varepsilon>0$, while $L$ tends to $4$. The difference quotient is then eventually bounded away from $1/2$.

#### Depths and directions of near-minimizing samples

The optimal modulus gives a lower bound on curvature. Approaching it with error smaller than the fourth-root scale imposes simultaneous conditions on the outer depth, the gap, and the perturbation direction.

::: {.theorem #thm-app-m-nyman-near-minimizer-localization title="Fourth-root gap and direction of near-minimizing curvature samples" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeightedNearMinimizerLocalization.weighted_near_minimizer_localization"}
Fix $\alpha>0$. As $\varepsilon\downarrow0$, put $s=\varepsilon^{1/4}$, take a share $t=t(\varepsilon)$ eventually in $[0,1]$, and use weights $(\alpha,\alpha\varepsilon t,\alpha\varepsilon(1-t))$. Let $H_c(u,v;d)$ be the directional Hessian of the cap-normalized cost and $m$ the optimal physical curvature modulus at positive cap $c$. Admissible samples satisfy $0<u<v\le1$ and $d_1^2+d_2^2=1$.

If $c=c(\varepsilon)$ is eventually in $(0,1]$, there is an eventually admissible sample family with $0\le H_c-c^5m<s^2$ eventually and $(H_c-c^5m)/s\to0$.

If $c$ is eventually positive and $c/s$ is eventually bounded above, an eventually admissible sample family satisfies $(H_c-c^5m)/s\to0$ exactly when all three limits hold:

$$
\frac{1-v}{s}\longrightarrow0,\qquad
\frac{v-u}{s}\longrightarrow(6/5)^{1/4},\qquad
\frac{(d_1+d_2)^2}{s}\longrightarrow0.
$$

:::

::: proof
Each implication localizes its samples before the cap comparison. On those families, the cap increment of the Hessian and the cap increment of the optimum both tend to $\alpha/2$ after division by $c$. The bound on $c/s$ transfers the first-order error to zero cap. The radial projection $(u,v)\mapsto(u/v,1)$ gives a fifth-power scaling that controls $1-v$. On the outer edge the gap profile $10r+4/r^3$ grows quadratically away from its minimum, and the rotated Hessian retains a transverse quadratic term. Conversely, the three limits recover the minimum profile value and make the radial and directional errors $o(s)$. The full proof is checked by the Lean kernel.
:::

Either sign of the anti-diagonal direction is allowed. A fixed positive cap still admits the near-minimizing samples above. The characterization covers bounded oscillation of $c/s$.

#### Near-minimizers for every shrinking cap

Centering the cap increment at the colliding depths extends the localization law to all shrinking caps, including $c$ much larger than $s$. In the exact cap expansion, write $A_1,A_{2,c},I_{3,c}$ for the three smooth cost remainders $\mathtt{anchorFirst}$, $\mathtt{anchorSecond}$, and $\mathtt{innerThird}$. Let $D_-$ denote the second derivative at $(1,1)$ in direction $(1,-1)/\sqrt2$. The correction is

$$
J_c=c(\alpha+2\beta)D_-A_1+c^2(\alpha+\beta)D_-A_{2,c}+c^3\beta D_-I_{3,c}.
$$

::: {.theorem #thm-app-m-nyman-shrinking-cap-localization title="Centered curvature and near-minimizers for shrinking caps" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/WeightedShrinkingCapLocalization.weighted_shrinking_cap_localization"}
Keep the weights, $s$, and the admissible samples of [@thm-app-m-nyman-near-minimizer-localization]. Let $c=c(\varepsilon)$ be eventually positive with $c\to0$, let $M=c^5m$, and let $L$ be the zero-cap infimum of [@thm-app-m-nyman-joint-curvature-limit]. There is $K\ge0$ such that eventually

$$
|M-L-J_c|\le Kcs.
$$

Write $B=4(\alpha+\beta)$ and $q=Cc$. There is one constant $C\ge0$ for all weights, shares, and shrinking cap paths. With this $C$, eventually $|M-L-J_c|\le q(L-B)$ and every admissible sample with $u\ge1/3$ satisfies

$$
(1-q)(H_0-L)-2q(L-B)\le H_c-M\le (1+q)(H_0-L)+2q(L-B).
$$

Every eventually admissible sample family satisfies $(H_c-M)/s\to0$ exactly when

$$
\frac{1-v}{s}\to0,\qquad
\frac{v-u}{s}\to(6/5)^{1/4},\qquad
\frac{(d_1+d_2)^2}{s}\to0 .
$$

:::

::: proof
On $1/3\le u<v\le1$, the unit-weight zero-cap anchor Hessian minus $4$ controls the depth displacement from $(1,1)$ and $(d_1+d_2)^2$. With weight $\alpha+\beta$, the excess controls these two quantities multiplied by $\alpha+\beta$. Swapping the two depths leaves each smooth remainder unchanged. At the corner this makes its two diagonal Hessian entries equal. The change in its unit directional value from the anti-diagonal value is then proportional to $(d_1+d_2)^2$. Bounded third derivatives control depth variation, and the relative bound of [@thm-app-m-nyman-outer-hessian-cap-relative] controls the singular outer increment. For all nonnegative weights, $0\le c\le1/2$, and legal samples in the box, these estimates give the theorem's uniform bound

$$
|H_c-H_0-J_c|\le Cc\, [H_0-4(\alpha+\beta)] .
$$

The zero-cap minimizer and finite-cap trial points of arbitrarily small error lie in this depth box for sufficiently small $\varepsilon$. Taking the two infima gives $|M-L-J_c|\le Cc[L-4(\alpha+\beta)]$, and the joint curvature limit bounds the bracket by a constant times $s$. The same comparison transfers $o(s)$ excess between the finite and zero caps. Applying it also at the auxiliary cap $c'=s$ gives the three geometric limits from the bounded-ratio characterization. The full proof is checked by the Lean kernel.
:::

These conclusions apply to every rate $c\to0$, with no restriction on the ratio $c/s$. The fixed positive-cap behavior is a separate problem.

### Only the anchor reading has uncertainty

::: {.theorem #thm-app-m-nyman-weighted-anchor-only-no-minimum title="Exact infimum and limiting collision depth" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedAnchorOnlyInfimum.weighted_anchor_only_infimum"}
Fix $0<t\le1$ and $\alpha>0$, and set $\beta=\gamma=0$. Put $u=\min(3/4,1-\sqrt{1-t})$. Over $0<x<y\le1$, the original weighted cost has the unattained infimum
$$
t^3\alpha\frac{4-3u+2u^2}{2u^3(1-u)}.
$$
A sequence of legal pairs approaches this infimum in cost exactly when both actual depths $tx$ and $ty$ tend to $\min(t,15/16)$.
:::

The anchor contribution extends continuously to a repeated node at each transformed depth $m\in(0,1)$. At fixed mean $m=(a+b)/2$, its excess above that diagonal value controls $(b-a)^2$. The derivative of the diagonal profile has the sign of $4m-3$. Minimizing under the scale cap puts the transformed depth at $u$, with actual depth $u(2-u)=\min(t,15/16)$. The same derivative estimate controls $(m-u)^2$, so both actual depths converge on every minimizing sequence. At $t=1$ the infimum is $368\alpha/27$.

### Only the outer reading has uncertainty

::: {.theorem #thm-app-m-nyman-weighted-outer-only-infimum title="Exact infimum with only outer uncertainty" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedOuterOnlyInfimum.weighted_outer_only_infimum"}
Fix $0<t\le1$ and $\gamma>0$, and set $\alpha=\beta=0$. On $0<x<y\le1$, the original weighted cost $C_t(x,y)$ has infimum $L=4\gamma(1+\sqrt{1-t})$. Every legal pair has cost strictly above $L$. For a sequence of legal pairs, the costs converge to $L$ exactly when the sampling ratios converge to $(0,1)$.
:::

The scalar formula for the original cost gives

$$
C_t(x,y)=\frac{4\gamma(1+\sqrt{1-ty})}{y^3}
\left(1+\left(1-\frac{ty}{4}\right)\frac{x}{y-x}\right).
$$

The first factor is at least $L/y^3$, and $y^{-3}\ge1+3(1-y)$. The extra term in parentheses is at least $3x/4$ because $ty\le1$ and $y-x\le1$. Together these bounds give $C_t-L\ge L[3(1-y)+3x/4]$, so both coordinates are controlled by the cost excess. The displayed formula extends continuously to $(0,1)$ even at $t=1$. For instance, $y_n=1$ and $x_n=1/[2(n+1)]$ give legal pairs that approach the infimum. The scale stays fixed throughout the sequence. At zero outer tolerance all three tolerances vanish and the cost is zero for every legal design.

### Positive anchor tolerance approaching zero

As the anchor tolerance decreases, the optimal design approaches the boundary identified in [@thm-app-m-nyman-weighted-outer-only-infimum]. The inner ratio shrinks on the scale of the cube root of the tolerance ratio.

::: {.theorem #thm-app-m-nyman-vanishing-anchor title="Uniform estimates as anchor tolerance vanishes" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedVanishingAnchor.weighted_vanishing_anchor_estimates"}
Fix outer tolerance $\gamma>0$ and take $\alpha=\gamma\eta^3$, $\beta=0$, and $0<\eta\le1/168$. At any scale $0<t\le1$ let $(x,y)$ be an optimal design and $m$ its cost. Set $L=4(1+\sqrt{1-t})$, $B=L(1-t/4)$, and $r=(4/(1+\sqrt{1-t}))^{1/3}$. Then $y=1$ and

$$
(x/\eta-r)^2\le31000\eta,\qquad
\left|\frac{m/\gamma-L}{\eta}-\frac32Br\right|\le3280\eta.
$$

:::

The estimates give the leading inner-ratio and cost laws uniformly over the full scale interval. The cost on $y=1$ has competing terms of order $x$ and $\eta^3/x^2$ near $x=0$. With $u=x/\eta$, the leading normalized excess is $(8-2t)/u^2+Bu$. The exact scalar identity bounds the rescaled minimizing ratio inside a fixed positive interval, and the excess of the leading profile controls $(u-r)^2$ there.

## Allocation at fixed total tolerance

### Comparing allocations at fixed total tolerance and unit scale

Both the anchor and the inner reading can amplify the inverse cost near zero inner depth. Keep their total tolerance fixed and compare assigning it entirely to the inner reading with assigning it entirely to the anchor.

::: {.theorem #thm-app-m-nyman-anchor-transfer-at-one title="Tolerance transfer at unit scale" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceShare.weighted_anchor_transfer_at_one"}
Fix $t=1$, $\gamma>0$, and $0<\eta\le1/168$, and set $\rho=\gamma\eta^3$. On $0<x<y\le1$, let $(x_{\mathrm{i}},y_{\mathrm{i}})$ and $(x_{\mathrm{a}},y_{\mathrm{a}})$ be any minimizers of the original inverse cost with tolerances $(\alpha,\beta,\gamma)$ equal to $(0,\rho,\gamma)$ and $(\rho,0,\gamma)$, respectively. Write $m_{\mathrm{i}}$ and $m_{\mathrm{a}}$ for their costs. Then $x_{\mathrm{a}}<x_{\mathrm{i}}$ and $m_{\mathrm{a}}<m_{\mathrm{i}}$.
:::

Both designs have outer ratio $1$. On this slice, at a common inner ratio $x$, transferring tolerance to the anchor subtracts $\rho[3/(2x)+3/(1-x)+1/2]$ from the cost. This reduction is positive and strictly decreases on $0<x\le1/3$. Comparing the two optima and using the depth bound for the anchor-only design orders the inner ratios. A common minimizing ratio would make both derivatives vanish, but the derivative of the reduction is strictly negative there. The comparison covers the two extreme allocations at unit scale.

### Second-order expansions at fixed total tolerance

When the anchor and inner reading share a small tolerance budget, both sources contribute to the same leading inverse-square term near zero inner depth. The allocation first appears in the next term.

::: {.theorem #thm-app-m-nyman-tolerance-expansion title="Uniform second-order estimates at fixed total tolerance" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceExpansion.weighted_tolerance_expansion"}
Let $\gamma>0$, $0<\eta\le1/32$, $0<t\le1$, and $0\le p\le1$. Take $\alpha=\gamma\eta^3p$ and $\beta=\gamma\eta^3(1-p)$. For any minimizer $(x,y)$ of the original weighted inverse cost, write $m$ for its cost. Set $L=4(1+\sqrt{1-t})$, $B=L(1-t/4)$, $r=(4/(1+\sqrt{1-t}))^{1/3}$, and $a=1-(1+p)t/4$. With $k=r^2(a-4)/6$ and $w=Br^2(1+a/2)$, one has $y=1$ and

$$
\begin{aligned}
|x-r\eta-k\eta^2|&\le 182\,\eta^3,\\
|m/\gamma-L-\tfrac32Br\eta-w\eta^2|&\le 1546\,\eta^3.
\end{aligned}
$$

:::

At each fixed $t>0$, increasing the anchor share by $\Delta p$ decreases the two second-order coefficients by $r^2t\Delta p/24$ and $Br^2t\Delta p/8$, respectively. The estimates include both endpoints of the share interval, scale one and positive scales approaching zero. On the slice with outer ratio one, the proof confines $x/\eta$ to a fixed positive interval and clears the inverse-square singularity in the stationary equation. The leading cost profile grows quadratically around its minimizer, so the first-order error in the rescaled ratio contributes only at second order to the rescaled cost.

### The crossover scale for the optimal inner ratio

At fixed total tolerance, transferring a share to the anchor lowers the optimal cost. The direction of the change in the optimal inner ratio depends on the sampling scale.

::: {.theorem #thm-app-m-nyman-anchor-share-crossover title="Exact crossover under a change in anchor share" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceCrossover.weighted_anchor_share_crossover"}
There is a function $T$ with $0<T(\eta)\le1$ for $0<\eta\le1/32$. Fix $\gamma>0$, $0<t\le1$, and $0\le p_1<p_2\le1$. Set $\alpha_i=\gamma\eta^3p_i$ and $\beta_i=\gamma\eta^3(1-p_i)$. For any legal minimizer of the original weighted inverse cost under each allocation, let $x_i$ be its inner ratio and $m_i$ its cost. Then $m_2<m_1$, and
$$
x_2<x_1 \iff t>T(\eta),\qquad
x_2=x_1 \iff t=T(\eta),\qquad
x_2>x_1 \iff t<T(\eta).
$$
As $\eta\downarrow0$, $T(\eta)/\eta^2\to4\cdot2^{2/3}$.
:::

At outer ratio one, the cost difference at a common inner ratio is proportional to the difference in shares. Its derivative in the inner ratio has exactly one zero. All allocations have the same slope there. The optimizing ratios lie in a strictly convex interval, so the sign of the common slope determines the order of the minimizers. Writing the zero as $x=v/(1+v)$ gives the scale $t=4v^2(1-v^2)$. On the interval containing the crossover, the common zero-slope equation is strictly monotone in $v$. After clearing the inverse-cube factor, its limiting numerator at zero is $2$.

### When the crossover reaches scale one

Let $w=1/\sqrt{2}$, write $s(v)=\sqrt{1-4v^3(1-v)}$, and set
$$
K(v)=\frac{(2-v)(1+v)(1+s(v))}{2v^3(1-v)}
      +\frac{1+v}{s(v)},\qquad
\eta_\star=K(w)^{-1/3}.
$$

::: {.theorem #thm-app-m-nyman-anchor-share-saturation title="The anchor-share crossover over the full endpoint regime" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceSaturation.weighted_anchor_share_saturation"}
Fix $0<\eta\le1$, $\gamma>0$ and $0<t\le1$. For every share $p\in[0,1]$, the original weighted inverse cost with tolerances $(\gamma\eta^3p,\gamma\eta^3(1-p),\gamma)$ attains its minimum over $0<x<y\le1$. For any $p_1<p_2$, the corresponding minima satisfy $m_2<m_1$. Write $x_i$ for the inner ratio of any minimizing design at $p_i$.

- If $\eta<\eta_\star$, there is a unique tie scale $T(\eta)\in(0,1)$, independent of the shares and $\gamma$. Then $x_2>x_1$ below $T(\eta)$, $x_2=x_1$ at $T(\eta)$, and $x_2<x_1$ above $T(\eta)$.
- If $\eta=\eta_\star$, then $x_2>x_1$ for $t<1$ and $x_2=x_1$ at $t=1$.
- If $\eta>\eta_\star$, then $x_2>x_1$ at every legal scale.
:::

The outer endpoint criterion places both designs on $y=1$, including the zero-inner-tolerance case. At the zero of the derivative of the cost difference, $x=v/(1+v)$ and $t=4v^2(1-v^2)$. The common slope has the sign of $1-\eta^3K(v)$. Strict convexity in the transformed depth orders the optimal ratios from this slope, and strict decrease of $K$ on $(0,w]$ identifies the only possible tie. The range $\eta\le1$ ensures that the anchor tolerance is at most the outer tolerance for every share.

### When the minimum is affine in the share

The same saturation tie determines whether interpolation between two shares gives equality in the concavity of the attained cost.

::: {.theorem #thm-app-m-nyman-share-chord title="Equality in the attained cost's share concavity" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceShareConcavity.weighted_anchor_share_chord"}
Use the saturation theorem's tolerances, legal ratios, and choice of scale $T(\eta)$ for $0<\eta\le1$. For $0\le p_1<p_2\le1$ and $0<a<1$, set $p=(1-a)p_1+ap_2$. If $m(r)$ is the attained minimum at share $r$, then
$$
m(p)\ge(1-a)m(p_1)+a m(p_2).
$$
Equality holds exactly when $\eta\le\eta_\star$ and $t=T(\eta)$. In particular, the minimum is affine in the share at the unit-scale tie $\eta=\eta_\star$, $t=1$. When $\eta>\eta_\star$, the chord inequality is strict at every allowed scale.
:::

::: proof
At a minimizing design for the mixed share, the cost is the same weighted average of the costs at the endpoint shares. Subtracting the chord leaves the weighted sum of the two excess costs above their attained minima. Both weights are positive, so equality forces a common minimizing design. Conversely, at the tie the endpoint minimizers have equal inner ratios and both outer ratios are one. Using their common design at the mixed share gives equality. The full proof is checked by the Lean kernel.
:::

### How fast the marginal gain changes with the share

The chord equality describes interpolation over a finite share interval. At an interior share, the second derivative measures how fast the marginal benefit of transferring tolerance changes. The outer endpoint criterion used in [@thm-app-m-nyman-anchor-share-saturation] places every minimizing design at outer ratio one.

::: {.theorem #thm-app-m-nyman-share-curvature title="Share curvature of the attained weighted cost" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceShareCurvature.weighted_anchor_share_curvature"}
Fix $\gamma>0$, $0<\eta\le1$ and $0<t\le1$, and put $q=\gamma\eta^3$. Write $m(p)$ for the attained minimum with tolerances $(qp,q(1-p),\gamma)$. Set $b=1-\sqrt{1-t}$ and $x(u)=u(2-u)/t$. Let $F(p,u)$ be the original cost at $(x(u),1)$ and let $a(p)$ be the minimizing inner depth, so $0<a(p)<b$ and $m(p)=F(p,a(p))$. Define $O=(1+\sqrt{1-t})/2$ and the same-design discount
$$
D(u)=(8-2t)\left(\frac{t}{4x(u)}+\frac{O}{1-x(u)}\right)+2t(O-t/4).
$$
For every $0<p<1$, the depth Hessian $H=F_{uu}(p,a(p))$ is strictly positive, and
$$
m'(p)=-qD(a(p)),\qquad
m''(p)=-\frac{q^2D'(a(p))^2}{H}.
$$
With $v=\sqrt{(1-\sqrt{1-t})/2}$, the second derivative vanishes exactly when $\eta^3K(v)=1$.
:::

::: proof
Set $s=1-u$, $c=1-b$ and $L=b^2(2-b)$. The outer summand in the transformed cost at unit outer weight is $(1+(3+c^2)/(s^2-c^2))/L$. Its second derivative in $u$ is strictly positive on $0<u<b$. The other weighted terms together have nonnegative second derivative by convexity. The stationary depth therefore has a differentiable local branch, and uniqueness identifies that branch with the actual optimum. Since $F(p_2,u)-F(p_1,u)=-q(p_2-p_1)D(u)$, differentiating the stationarity equation gives $a'=qD'/H$. The envelope derivative then gives the stated curvature. A zero of $D'$ makes the same depth stationary at every share, which the saturation law characterizes by $\eta^3K(v)=1$. The full proof is checked by the Lean kernel.
:::

The curvature formula and the saturation criterion together give strictly negative curvature at every interior share away from the tie. In particular, at $t=1$ it is strictly negative when $\eta\ne\eta_\star$.

The phase defect also determines the rate at which the curvature approaches zero. Keep the scale and the share fixed while varying the tolerance ratio. For each legal ratio and interior share, select an actual minimizing design. Such designs exist by the attainment result in [@thm-app-m-nyman-anchor-share-saturation].

::: {.theorem #thm-app-m-nyman-saturation-curvature-rate title="Quadratic vanishing at the saturation tie" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceSaturationCurvatureRate.weighted_anchor_share_saturation_curvature_rate"}
Fix $\gamma>0$, $0<t\le1$ and $0<p<1$. For any choice of minimizing designs over $0<x<y\le1$ at all $0<\eta\le1$ and interior shares, let $a(\eta)$ be the chosen inner depth at share $p$, and let $m_\eta$ be the attained cost as a function of the share. Put
$$
v=\sqrt{(1-\sqrt{1-t})/2},\quad x_c=\frac{v}{1+v},\quad
a_c=1-\sqrt{1-tx_c},\quad
\eta_0=K(v)^{-1/3},\quad \delta(\eta)=1-\eta^3 K(v).
$$
With $F_\eta$ denoting the endpoint cost in the depth coordinate at tolerance weight $q=\gamma\eta^3$, define
$$
q_0=\gamma\eta_0^3,\qquad H_0=\partial_u^2F_{\eta_0}(p,a_c),\qquad
C=\frac{2(1-a_c)}{t}\frac{(8-2t)\gamma(1-v^2)}{(1-x_c)^2}.
$$
Then $0<\eta_0<1$, $\delta(\eta_0)=0$, $0<a_c<1-\sqrt{1-t}$ and $a(\eta_0)=a_c$. The Hessian $H_0$ is positive. The limits through legal $\eta\ne\eta_0$ from both sides are
$$
\lim_{\eta\to\eta_0}\frac{a(\eta)-a_c}{\delta(\eta)}=-\frac{C}{H_0},
\qquad
\lim_{\eta\to\eta_0}\frac{-m_\eta''(p)}{\delta(\eta)^2}
=\frac{q_0^2\bigl(CD''(a_c)\bigr)^2}{H_0^3}>0.
$$
:::

::: proof
Write $G_\eta(u)=\partial_u F_\eta(p,u)$. The exact critical gradient is $G_\eta(a_c)=C\delta(\eta)$. At the tie $G_{\eta_0}(a_c)=0$ and $G_{\eta_0}'(a_c)=H_0>0$. At any two legal depths bracketing $a_c$, the tie gradient has strict opposite signs. Those signs persist for nearby $\eta$, so strict gradient monotonicity puts the actual stationary depth between the two test depths. Thus $a(\eta)\to a_c$.

The affine dependence on $q$ gives $G_\eta=G_{\eta_0}+\delta(\eta)B$, with $B=G_0-G_{\eta_0}$ and $B(a_c)=C$. At $a(\eta)$ the left side vanishes. Dividing by the secant slope of $G_{\eta_0}$ from $a_c$ to $a(\eta)$ gives the displacement limit. Since $D'(a_c)=0$ and $D''(a_c)>0$, the corresponding secant slope of $D'$ gives $D'(a(\eta))/\delta(\eta)\to -CD''(a_c)/H_0$. The depth Hessian at the optimum tends to $H_0$, so the curvature formula supplies the second limit. The full proof is checked by the Lean kernel.
:::

The convergence is for each fixed scale, including $t=1$, and each fixed interior share. The coefficient measures the response to the signed phase defect at that scale.

The exact fixed-scale rate also has a small-scale counterpart. In this regime the critical ratio tends to the lower endpoint, so the Hessian must be controlled on the interval between the critical and minimizing ratios.

::: {.theorem #thm-app-m-nyman-joint-saturation-curvature title="Joint small-scale and saturation curvature limit" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceJointSaturationCurvature.weighted_anchor_share_joint_saturation_curvature"}
Fix $\gamma>0$. Take sequences of scales $0<t_n\le1$ with $t_n\to0$, tolerance ratios $0<\eta_n\le1$, and shares $0<p_n<1$. Put
$$
v_n=\sqrt{(1-\sqrt{1-t_n})/2},\qquad \delta_n=1-\eta_n^3K(v_n).
$$
Suppose $\delta_n\to0$. For each $n$ and each interior share $r$, choose any minimizing design over $0<x<y\le1$ at scale $t_n$ and tolerances $(\gamma\eta_n^3r,\gamma\eta_n^3(1-r),\gamma)$. Write $m_n(r)$ for the attained minimum of the original weighted inverse cost. There exist real sequences $A_v(n)\to8/27$ and $A_t(n)\to1/432$ such that for all sufficiently large $n$,
$$
-m_n''(p_n)
=\gamma v_n^7\delta_n^2 A_v(n)
=\gamma t_n^{7/2}\delta_n^2 A_t(n).
$$
In the share derivative, the scale and tolerance ratio are fixed at their values for that index.
:::

::: proof
Write $X_n$ for the minimizing inner ratio, $c_n=v_n/(1+v_n)$ for the critical ratio, $E_n$ for the outer endpoint cost in ratio coordinates at share $p_n$, and $d_n(x)=\mathrm{discount}(t_n,x)$ for the same-design discount in those coordinates. The threshold formula gives $v_n^3 K(v_n)\to2$, so $\eta_n^3/v_n^3\to1/2$. The uniform minimizing-ratio estimate gives $X_n/v_n\to1$, and $c_n/v_n\to1$ by definition.

For any sequence of points on the segment between $X_n$ and $c_n$, division of the point by $v_n$ tends to one. On this segment the explicit second derivative formulas give $v_n E_n''/\gamma\to24$ and $v_n d_n''\to16$. The first limit comes from the $6/x^4$ term in the second derivative of the reciprocal factor. Its multiplier is the total anchor and inner tolerance $q_n=\gamma\eta_n^3$, times $8-2t_n$ and a profile factor that tends to one. The second comes from $(8-2t_n)t_n/(2x^3)$. The remaining terms vanish with the stated normalizations.

The endpoint gradients are $E_n'(X_n)=0$ and $E_n'(c_n)=C_n\delta_n$, where $C_n/\gamma\to8$. Also $d_n'(c_n)=0$. The exact secant identities give $X_n-c_n=v_n\delta_n B_n$ and $d_n'(X_n)=\delta_n S_n$ eventually, with $B_n\to-1/3$ and $S_n\to-16/3$. At coincident endpoints, the secant identity holds at the common point. Stationarity cancels the change of depth coordinate in the curvature formula, so the first coefficient is $(1/2)^2(16/3)^2/24$. The identity $t_n=4v_n^2(1-v_n^2)$ gives the second coefficient. The full proof is checked by the Lean kernel.
:::

The factorization applies even if the sequence hits the tie infinitely often. If $\delta_n$ is eventually nonzero, cancelling $\delta_n^2$ gives the quotient limits under the two normalizations. No bound on the speed of approach relative to $t_n$ is needed. The shares may vary throughout the open unit interval.

### Curvature at finite positive tolerance-to-critical-parameter ratios

The limiting coefficient depends on how the tolerance ratio scales with the critical parameter.

::: {.theorem #thm-app-m-nyman-finite-ratio-saturation-curvature title="Small-scale curvature across finite positive ratios" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceJointSaturationCurvature.weighted_anchor_share_finite_ratio_saturation_curvature"}
Fix $\gamma>0$. Let $0<t_n\le1$ tend to zero, take $0<\eta_n\le1$ and $0<p_n<1$, and set
$$
v_n=\sqrt{(1-\sqrt{1-t_n})/2},\qquad \delta_n=1-\eta_n^3K(v_n).
$$
Suppose $\eta_n/v_n\to\lambda$ with $0<\lambda<\infty$ and put $s=2^{1/3}\lambda$. For each index $n$ and interior share $r$, choose any minimizer of the original weighted inverse cost over $0<x<y\le1$ with tolerances $(\gamma\eta_n^3r,\gamma\eta_n^3(1-r),\gamma)$ and scale $t_n$. Let $m_n(r)$ be its attained value. There exists a sequence $A_n$ such that
$$
-m_n''(p_n)=\gamma v_n^7\delta_n^2 A_n
$$
for all sufficiently large $n$, and
$$
A_n\longrightarrow \frac{2s^3(s+1)^2}{3(1+s+s^2)^2}.
$$
The share derivative keeps $t_n$ and $\eta_n$ fixed at each index.
:::

::: proof
The uniform optimizer expansion gives $X_n/\eta_n\to 2^{1/3}$ for the actual minimizing inner ratio $X_n$. Thus $X_n/v_n\to s$. At $X_n$ the endpoint Hessian multiplied by $X_n/\gamma$ tends to $24$. Its leading term is the product of $6/X_n^4$, the total anchor and inner tolerance $\gamma\eta_n^3$, the coefficient $8-2t_n$, and a profile tending to one. The exact discount slope tends to $8(1-s^{-2})$ and $\delta_n\to 1-s^3$.

When $s\ne1$ the defect is eventually nonzero. Substitute the Hessian and slope limits into the exact curvature identity and simplify using $1-s^3=(1-s)(1+s+s^2)$. At $s=1$ the joint limit in [@thm-app-m-nyman-joint-saturation-curvature] gives the coefficient $8/27$ and the identity through exact ties. The full proof is checked by the Lean kernel.
:::

The factorization allows both signs of the defect and arbitrary variation of the interior shares.

### Curvature when the two scales separate

::: {.theorem #thm-app-m-nyman-extreme-ratio-saturation-curvature title="Small-scale curvature at extreme ratios" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceExtremeRatioCurvature.weighted_anchor_share_extreme_ratio_saturation_curvature"}
Fix $\gamma>0$. Take scales $0<t_n\le1$ and tolerance ratios $0<\eta_n\le1$. For every index $n$ and interior share $r$, let $m_n(r)$ be the value of the original weighted inverse cost at any minimizer over $0<x<y\le1$, with scale $t_n$ and tolerances $(\gamma\eta_n^3r,\gamma\eta_n^3(1-r),\gamma)$. Write $v_n=\sqrt{(1-\sqrt{1-t_n})/2}$. For any sequence of interior shares $0<p_n<1$,
$$
\begin{aligned}
t_n\to0,\quad \eta_n/v_n\to0 &\quad\Longrightarrow\quad
  \frac{-m_n''(p_n)}{\gamma\eta_n^3v_n^4}\to\frac43,\\
\eta_n\to0,\quad v_n/\eta_n\to0 &\quad\Longrightarrow\quad
  \frac{-m_n''(p_n)}{\gamma\eta_n^7}\to\frac83\,2^{1/3}.
\end{aligned}
$$
The derivatives vary the share at fixed $t_n$ and $\eta_n$.
:::

::: proof
Let $X_n$ be the inner ratio at the actual minimizer for share $p_n$. Let $E_n(x)$ be the cost at $(x,1)$ with share $p_n$ and $d_n(x)$ its discount in the ratio coordinate. The optimizer expansion gives $X_n/\eta_n\to2^{1/3}$, and the endpoint Hessian normalized by $X_n/\gamma$ gives $B_n=X_n E_n''(X_n)/\gamma\to24$. Let $D_n=d_n'(X_n)$ be the discount slope in the ratio coordinate. The exact negative share curvature is $\gamma^2\eta_n^6D_n^2/E_n''(X_n)$. The slope $D_n$ is $(8-2t_n)$ times the difference between $(1-v_n^2)/(1-X_n)^2$ and $t_n/(4X_n^2)$.

In the first regime $v_n\to0$, so $\eta_n=(\eta_n/v_n)v_n\to0$ and $X_n/v_n\to0$. Multiplying the explicit slope by $(X_n/v_n)^2$ gives $S_n\to-8$ since the regular term vanishes and $t_n/v_n^2\to4$. The first quotient equals $(\eta_n/X_n)^3 S_n^2/B_n$. In the second regime $v_n=(v_n/\eta_n)\eta_n\to0$ and $t_n=4v_n^2(1-v_n^2)\to0$. Then $v_n/X_n\to0$ and the singular term in $D_n$ vanishes, giving $D_n\to8$. The second quotient equals $(X_n/\eta_n)D_n^2/B_n$. These identities give the two constants. The Lean proof checks both limits.
:::

The shares may approach either endpoint. The two scale assumptions affect the constants. With $t_n=1$, $p_n=1/2$ and $\eta_n=1/(n+1)$, the first normalized quotient tends to $1/4$. With $t_n=1/(n+1)$, $p_n=1/2$ and constant $\eta=(2/9)^{1/3}$, the second quotient tends to $3/\eta$. These analytic boundary examples follow by evaluating the endpoint cost and its derivatives.

### A uniform error bound across tolerance ratios

::: {.theorem #thm-app-m-nyman-uniform-ratio-saturation-curvature title="Uniform relative error for small-scale share curvature" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceUniformRatioCurvature.weighted_anchor_share_uniform_ratio_saturation_curvature"}
Fix $\gamma>0$, $0<t\le1$ and $0<\eta\le1$. For each interior share $r$, let $m(r)$ be the minimum of the original weighted inverse cost over $0<x<y\le1$, with tolerances $(\gamma\eta^3r,\gamma\eta^3(1-r),\gamma)$. Set
$$
v=\sqrt{(1-\sqrt{1-t})/2},\qquad \delta=1-\eta^3K(v),\qquad s=2^{1/3}\eta/v.
$$
If $v+\eta\le1/1024$, then for every $0<p<1$ there is an $R$ such that
$$
-m''(p)=\gamma v^7\delta^2\,
  \frac{2s^3(s+1)^2}{3(1+s+s^2)^2}(1+R),
\qquad |R|\le640(v+\eta).
$$
The derivative varies the share at fixed $t,\eta,\gamma$. The bound holds for every positive ratio $s$ allowed by the scale condition, and the equality gives $m''(p)=0$ at an exact tie.
:::

::: proof
Put $h=v+\eta$, $a=2^{1/3}\eta$, $c=v/(1+v)$, $L=8-2t$ and $O=1-v^2$. At the actual minimizing ratio $X$, clearing the reciprocal factors of the endpoint gradient gives $f(X)=\eta^3$ for $f(x)=x^3A(x)$. Let $\phi(x)$ be the endpoint profile at share $p$. The regular coefficient is
$$
 A(x)=\frac{O}{(2-3x)\phi(x)-x(1-x)\phi'(x)+pO^2x^3}.
$$
On $[0,1/4]$ the coefficient satisfies $1/6\le A\le1$, $|A'|\le5$ and $|2A(x)-1|\le2v^2+5x$. The optimizer satisfies $0<X<2\eta$ and $|X/a-1|\le10h$. At $c$, the gradient formula gives $K(v)f(c)=1$.

The Cauchy mean value theorem, applied to $f$ and $x^3$, gives
$$
 f(X)-f(c)=(X-c)(X^2+Xc+c^2)E/2,\qquad |E-1|\le19h.
$$
The identity holds when $X=c$ as well. The discount slope at $X$ has the factor $X-c$, and the endpoint Hessian is $3\gamma LOJ/[X(1-X)^2]$ with $J=1+XA'(X)/(3A(X))$ and $|J-1|\le20h$. Substituting the secant and Hessian into the exact attained curvature yields the displayed coefficient times
$$
T=\frac{(L/8)O(2A(X)) U^2(2A(c))^2}{(1+v)^4(1-X)^2 W^2 E^2 J},
\quad
U=\frac{X+v(1-X)}{a+v},\qquad
W=\frac{X^2+Xc+c^2}{a^2+av+v^2}.
$$
The bounds on $X/a$ and $c/v$ give $|U-1|\le12h$ and $|W-1|\le21h$. All ten bases are positive. Their deviations from $1$, weighted by the absolute exponents, sum to at most $160h$. Hence $|\log T|\le320h$ and $|T-1|\le640h$. This yields the estimate with $R=T-1$.

The full proof is checked by the Lean kernel.
:::

### Sharp cost gain from transferring tolerance

::: {.theorem #thm-app-m-nyman-sharp-share-gain title="Sharp uniform gain in the original weighted cost" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceSharpGain.weighted_anchor_share_gain_sharp"}
Fix total anchor and inner tolerance $q>0$, outer tolerance $\gamma>0$ and sampling scale $0<t\le1$. Under each allocation $(qp,q(1-p),\gamma)$ with $p\in[0,1]$, the original weighted inverse cost attains its minimum over $0<x<y\le1$. If $p_1<p_2$ have respective minimum costs $m_1$ and $m_2$, then
$$
\frac{m_1-m_2}{q(p_2-p_1)}>8.
$$
The same strict lower bound holds if the cost at any legal design for $p_1$ is used in place of $m_1$. For $\gamma=1$, $q=\eta^3$, $t=\eta^2$ and $(p_1,p_2)=(0,1)$, the normalized gain of the two attained costs lies in $(8,8+54\eta]$ for $0<\eta\le1/32$. Thus $8$ is the greatest common lower bound.
:::

The physical depths $tx$ and $ty$ are preserved when the scale becomes $ty$ and the ratios become $(x/y,1)$. The new cost is $y^3$ times the original one. On that endpoint slice, a square bounds the inner-ratio part of the share difference and a positive polynomial bounds the residual dependence on scale. For the sharpness family, the uniform optimizer expansion gives $\eta/2\le x\le3\eta$ for the optimum at share one. Evaluating both allocations at this design bounds the gain from above. The strict lower bound includes $q>\gamma$, where an optimal outer ratio may lie in the interior.

### When the normalized gain approaches eight

For vanishing $\eta_n$, the sharpness family above uses $t_n=\eta_n^2$. A scale $t_n=\eta_n$ tends to zero as well, with $t_n/\eta_n=1$. The following criterion distinguishes these two regimes.

::: {.theorem #thm-app-m-nyman-near-sharp-share-gain title="Sequences approaching the sharp normalized gain" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceNearSharp.weighted_anchor_share_gain_tendsto_eight_iff"}
For each index $n$, take $q_n,\gamma_n>0$, $0<t_n\le1$ and $0\le p_{1,n}<p_{2,n}\le1$. Let $m_{i,n}$ be the minimum of the original weighted inverse cost over $0<x<y\le1$ at scale $t_n$ with tolerances $(q_np_{i,n},q_n(1-p_{i,n}),\gamma_n)$. Set $\eta_n=(q_n/\gamma_n)^{1/3}$. Then
$$
\frac{m_{1,n}-m_{2,n}}{q_n(p_{2,n}-p_{1,n})}\longrightarrow 8
\quad\Longleftrightarrow\quad
\eta_n\longrightarrow 0\ \text{and}\ \frac{t_n}{\eta_n}\longrightarrow 0 .
$$
The criterion includes sequences with $p_{2,n}-p_{1,n}\to0$.
:::

::: proof
At each minimizer put $s=ty$ and $r=x/y$. Evaluating both allocations at the lower-share minimizer gives a lower bound for the normalized gain. The higher-share minimizer gives an upper bound. If the gain approaches eight, the lower comparison forces $s$, $r$ and $s/r$ to tend to zero. Comparison with the legal trial $(1/2,1)$ gives $q/\gamma\le16r^2$ for $r\le1/8$, so $\eta\to0$. The small-tolerance expansion gives $y=1$ for large indices and gives $x/\eta\to2^{1/3}$ when $t\to0$. At the lower-share minimizer, $t/\eta=(s/r)(x/\eta)$ once $y=1$. Conversely, when both rate conditions hold, the higher-share minimizer has $x\to0$ and $t/x\to0$, so the upper comparison tends to eight. The full proof is checked by the Lean kernel.
:::

### The leading excess above eight

The two small scales contribute different terms. The optimizer's inner ratio contributes a term of order $\eta_n$, while the inverse-cost term involving $t_n/x_n$ contributes one of order $t_n/\eta_n$.

::: {.theorem #thm-app-m-nyman-first-order-share-gain title="First-order excess of the normalized gain" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceFirstOrder.weighted_anchor_share_gain_first_order"}
Take the same legal parameter sequences and attained minima as above. Write $G_n=(m_{1,n}-m_{2,n})/[q_n(p_{2,n}-p_{1,n})]$ and $c=2^{1/3}$. If $\eta_n\to0$ and $t_n\to0$, then
$$
\frac{G_n-8}{8c\eta_n+2t_n/(c\eta_n)}\longrightarrow 1.
$$
The positive share gap may tend to zero. The ratio $t_n/\eta_n$ may be unbounded.
:::

::: proof
Both optimal outer ratios are eventually one and both inner ratios satisfy $x/\eta_n\to c$. At either optimizer the exact normalized difference is the endpoint discount. Splitting its excess above eight gives $x$ times a coefficient tending to eight and $t_n/x$ times a coefficient tending to two. With the stated normalization, each term equals its weight times a factor tending to one, and the two weights sum to one. The attained gain lies between the two same-design differences. The full proof is checked by the Lean kernel.
:::

If $t_n/\eta_n\to\lambda$ for a finite $\lambda\ge0$, the gain tends to $8+2\lambda/c$. If $t_n/\eta_n^2\to a$ for finite $a\ge0$, then $(G_n-8)/\eta_n\to 8c+2a/c$. In particular the family $t_n=\eta_n^2$ has leading coefficient $8c+2/c$.

### The midpoint correction at positive scale

For a fixed positive scale, the gain has a term proportional to $1/\eta$. The correction after subtracting this term depends on the midpoint of the two shares.

::: {.theorem #thm-app-m-nyman-midpoint-share-gain title="Uniform midpoint correction for the normalized gain" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceMidpoint.weighted_anchor_share_gain_midpoint"}
Take $q,\gamma>0$, $0<t\le1$ and $0\le p_1<p_2\le1$. Let $m_i$ be the attained minimum with tolerances $(qp_i,q(1-p_i),\gamma)$ on $0<x<y\le1$ at scale $t$. Put $G=(m_1-m_2)/[q(p_2-p_1)]$, $\eta=(q/\gamma)^{1/3}$ and $\bar p=(p_1+p_2)/2$. Write $O(t)=(1+\sqrt{1-t})/2$, $A(t)=O(t)-t/4$, $u=(2/O(t))^{1/3}$ and $J=(8-2t)t/4$. If $\eta\le1/32$, then
$$
\left|G-\frac{J}{u\eta}-(8-2t)O(t)-2tA(t)
      -\frac{J}{6}\left(3+\frac{(1+\bar p)t}{4}\right)\right|
\le392\eta.
$$
The estimate includes $t=1$ and holds uniformly for arbitrarily small positive share gaps.
:::

::: proof
At every attained optimizer the outer ratio is one. The second-order depth estimate keeps the inner ratio above $3u\eta/4$ and gives a reciprocal expansion with error of order $\eta$. The normalized same-design cost difference at that optimizer is consequently within $392\eta$ of the displayed center with its share in place of $\bar p$. Testing each optimizer at the other share gives lower and upper bounds for the difference of minima on any subinterval. On repeated bisection these differences telescope, and the affine center averages exactly to its midpoint value. The extra error from using the endpoint centers tends to zero with the mesh. The full proof is checked by the Lean kernel.
:::

### The first correction for the share-interval width

Two share intervals can have the same midpoint and span different widths. The next term in the normalized gain measures this distinction.

::: {.theorem #thm-app-m-nyman-width-share-gain title="Uniform share-width correction for the attained gain" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedToleranceWidth.weighted_anchor_share_gain_width"}
Keep the hypotheses and notation of the midpoint estimate. Set $s=u\eta$, $K=(8-2t)O(t)$, $h(p)=(3-(1+p)t/4)/6$ and
$$
R=G-\frac{J}{s}-K-2tA(t)-\frac{J}{6}\left(3+\frac{(1+\bar p)t}{4}\right).
$$
If $\eta\le1/32$, then
$$
\left|R-s\left[K+J\left(h(\bar p)^2+
      \frac{t^2(p_2-p_1)^2}{6912}\right)\right]\right|\le552\eta^2.
$$
The bound is uniform up to $t=1$ and for every positive share gap.
:::

::: proof
The quadratic contribution from the square-root profile cancels in the normalized stationary numerator. A cubic trial ratio and a lower bound for the divided difference then control the depth error. The lower bound on the optimal depth transfers this error to the reciprocal part of the discount. The resulting order-$\eta$ discount coefficient is quadratic in the share. Its exact average adds the square of the share width to the midpoint term with the coefficient shown above. Testing each optimizer at the opposite share on successive subintervals keeps the total error proportional to the share gap before normalization. The full proof is checked by the Lean kernel.
:::

For two intervals of widths $w_2>w_1>0$ with the same midpoint, subtract the two bounds at common $q,\gamma,t$. The wider interval has the larger gain whenever $\eta\le1/32$ and $\eta<uJt^2(w_2^2-w_1^2)/(6912\cdot1104)$. This sufficient threshold depends on the scale and the width separation.

## The moving cap along the threshold tangent

When the cap root $r=\sqrt{1-t}$ follows the tangent $C\delta$, the second-order displacement of the actual outer root determines whether the cap is active.

::: {.theorem #thm-nyman-weighted-outer-root-second-order title="Positive second-order displacement of the scale-one outer root" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedOuterRootSecondOrder.weighted_outer_root_second_order"}
Fix positive tolerances $\alpha,\beta$. For each $\delta\in[0,\alpha]$, let $(x_\delta,v_\delta)$ be the optimal design for the original weighted inverse problem at scale $1$, with outer-reading tolerance $\gamma=\alpha-\delta$ and domain $0<x<v\le1$. Use the same $x_0,s,D,C$ and write $q(\delta)=\sqrt{1-v_\delta}$. As $\delta\downarrow0$,

$$
\frac{q(\delta)-C\delta}{\delta^2}\longrightarrow
E=\frac{2s(2s+1)}{D^2}>0.
$$

:::

The exact outer stationarity equation expresses $q(\delta)/\delta$ as a quotient along the analytic optimizer branch. At the baseline, inner stationarity cancels the terms in the quotient rule that contain the derivative of the inner depth. The remaining derivative is $E$.

**Manual derivation.** For fixed $\lambda$, take $r=C\delta+\lambda\delta^2$. For all sufficiently small positive $\delta$, the cap is slack when $\lambda<E$ and the normalized optimal costs agree. When $\lambda>E$, the cap clips the design and strictly raises the normalized optimal cost. Thus the linear tangent $r=C\delta$ lies on the slack side. At $\lambda=E$, the cubic term determines cap activity. [Exact outer-depth law](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingWeightedTransition.weighted_outer_unique_transition)

The cost difference along the tangent depends on the actual clipping distance. If the scale-one outer root is $q(\delta)$, the moving cap increases that root by $d=(r-q(\delta))_+$. The second-order root law gives $d/\delta^2\to(\lambda-E)_+$.

::: {.theorem #thm-nyman-weighted-quartic-cap-cost title="Fourth-order cost of a quadratic cap offset" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedQuadraticCapPenalty.weighted_quartic_moving_cap"}
Keep the positive tolerances $\alpha,\beta$, the original weighted three-reading cost and its optimal values $m_t(\delta)$, and the constants $C,K,E$ above. For any fixed real $\lambda$, set $r(\delta)=C\delta+\lambda\delta^2$ and $t(\delta)=1-r(\delta)^2$. As $\delta\downarrow0$,

$$
\frac{m_{t(\delta)}(\delta)/t(\delta)^3-m_1(\delta)}{\delta^4}
\longrightarrow \frac K2(\lambda-E)_+^2.
$$

:::

Substituting $d/\delta^2\to(\lambda-E)_+$ into the positive-side estimate of [@thm-nyman-weighted-actual-cap-penalty] gives the fourth-order limit. At $\lambda=E$, the limit is zero, and the next subsection establishes eventual strict slack.

### The exact quadratic threshold

::: {.theorem #thm-nyman-weighted-outer-root-cubic title="Positive cubic displacement of the scale-one outer root" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedOuterRootCubic.weighted_outer_root_cubic"}
Fix the positive tolerances $\alpha,\beta$. Define $x_\delta,v_\delta$ using the original scale-one minimum over $0<x<v\le1$ with $\gamma=\alpha-\delta$ for every $\delta\le\alpha$. Keep $s,D,C,E$ and $q(\delta)=\sqrt{1-v_\delta}$ as above. Write $a$ for the derivative of the optimal inner depth $x_\delta$ at zero. As $\delta\downarrow0$,

$$
\frac{q(\delta)-C\delta-E\delta^2}{\delta^3}\longrightarrow
\frac{2}{D}\left((2s+1)E+
\left(3s+\frac12-\alpha sC\right)C^2+\frac{aC}{2s}\right)>0.
$$

:::

Expand the numerator and denominator of the exact stationarity quotient for $q(\delta)/\delta$ to degree two along the analytic branch $X(\delta)$ that agrees with the optimal inner depth for sufficiently small positive $\delta$. The baseline inner stationarity equation cancels $X''(0)$. The first derivative contributes through $A''(x_0)a=1/(2s)$, where $A$ is the scale-one inner cost function with $A(x_0)=A_0$.

::: {.theorem #thm-nyman-weighted-quadratic-threshold-slack title="Strict slack on the quadratic equality path" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/WeightedOuterRootCubic.weighted_quadratic_threshold_slack"}
For each scale $u\in(0,1]$ and $\delta\le\alpha$, let $(x_u(\delta),v_u(\delta))$ be the optimal design for the original weighted problem over $0<x<v\le1$ at outer tolerance $\alpha-\delta$, and let $m_u(\delta)$ be its attained cost. Use the same positive $\alpha,\beta$ and baseline $x_0=x_1(0)$. With $r(\delta)=C\delta+E\delta^2$ and $t(\delta)=1-r(\delta)^2$, every sufficiently small positive $\delta$ satisfies

$$
0<t(\delta)\le1,\qquad
v_1(\delta)<t(\delta),\qquad
t(\delta)v_{t(\delta)}(\delta)=v_1(\delta),\qquad
\frac{m_{t(\delta)}(\delta)}{t(\delta)^3}=m_1(\delta).
$$

:::

The positive cubic term places the scale-one root above the cap root. The exact cap law therefore retains the scale-one physical outer depth, and the same minimized inner slice gives both normalized costs.

To vary the cubic term in the cap, write $J$ for the limit in [@thm-nyman-weighted-outer-root-cubic]. For fixed real $\lambda$, set $r=C\delta+E\delta^2+\lambda\delta^3$ and $t=1-r^2$. As $\delta\downarrow0$, we have $d/\delta^3\to(\lambda-J)_+$, so [@thm-nyman-weighted-actual-cap-penalty] gives

$$
\frac{m_t(\delta)/t^3-m_1(\delta)}{\delta^6}
\longrightarrow \frac K2(\lambda-J)_+^2.
$$

The cap is eventually strictly slack for $\lambda<J$ and eventually clips for $\lambda>J$. At equality $\lambda=J$, the sixth-order limit is zero and strict cap activity depends on higher-order information about the outer root.
