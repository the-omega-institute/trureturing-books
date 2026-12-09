# Recovery and Sampling of Nyman Multiplicity Weights {#sec-appm-nyman-multiplicity-sampling}

Use the notation for the cutoff and Poisson energy in [Appendix M](appendix-m.md). Here the Poisson scale is fixed, and the coefficient across continuous weights is used to recover multiplicity information.

**Continuous weights and recovery by multiplicity.** Vary the weight continuously between the two endpoints. For $k\in[0,1]$ put $\beta=1-k$ and consider the squared error of $x^{-\beta\epsilon}f_{2\epsilon}+\chi$. The critical-line Mellin transform of the finite synthesis uses $s_0-\beta\epsilon$, and for $(1+k)\epsilon<1/2$ its Möbius sum converges to $1/\zeta(s_0+(2-\beta)\epsilon)$. [The Riesz cutoff rate for continuous weights](lean:D5/S3/Weil/Analytic/NymanContinuousRieszRate.halfline_rate_continuous_weight) gives one constant $K_{\epsilon,b}$ for each fixed $0<b<\epsilon\le1/4$. After multiplication by $x^{k\epsilon}$, the finite Riesz synthesis and the infinite synthesis both belong to $L^2(dx)$ on the positive half-line. Their squared distance is at most $K_{\epsilon,b}X^{-2b}$ for every $k\in[0,1]$ and $X>0$. The multiplier is at most one on $0<x\le1$. On $x>1$, the Riesz loss at term $n$ is $\min(1,n/X)$, which accounts for the bias on retained terms and for the omitted tail. The bound $(n/X)^b$ controls both contributions. [The Mellin limit theorem](lean:D5/S3/Weil/Analytic/NymanMellinArithmetic.actual_mellin_limit) applies for $0<\epsilon\le1/4$ and every $k\in[0,1]$. The same Riesz cutoffs converge strongly on the half-line and give a pointwise limit on the frequency side when $(1+k)\epsilon<1/2$. An almost-everywhere convergent subsequence identifies that pointwise limit with the Fourier transform after logarithmic half-density transport, evaluated at $-t/(2\pi)$. At $(\epsilon,k)=(1/4,1)$ the strong limit in the weight parameter identifies the quotient away from the single pole frequency $t=0$, which has measure zero. Adding $\chi$ gives the symbol

$$
\frac1{s_0}-\frac{\zeta(s_0-\beta\epsilon)}
{(s_0-\beta\epsilon)\zeta(s_0+(2-\beta)\epsilon)}.
$$

The completed zeta ratio is $\overline{B_\epsilon(t+ik\epsilon)}$. Apply the completion-factor estimate above at $s_-=s_0-(1-k)\epsilon$ and $s_+=s_0+(1+k)\epsilon$. For $0\le\epsilon\le1/8$, the same $K$ bounds the norm correction by $K\epsilon$ for all $k\in[0,1]$. [The squared-norm identity](lean:D5/S3/Weil/Analytic/NymanMellinArithmetic.arithmetic_residual_norm_sq) integrates the squared modulus of this symbol against $dt/(2\pi)$. In the comparison with the completed quotient, the factor $|s_0|^{-2}$ converts this measure to the Cauchy density of scale $a=1/2$. For any fixed $a>0$, let $S_1=\sum_\gamma m_\gamma P_a(\gamma)$. The first term of the Poisson identity is $2(1-\Re B_\epsilon(i(a+k\epsilon)))=4\pi S_1\epsilon+O(\epsilon^2)$ uniformly in $k$.

The factor at $\gamma$ in the squared-modulus product is
$\bigl[1-4k\epsilon^2/((t-\gamma)^2+(1+k)^2\epsilon^2)\bigr]^{m_\gamma}$.
Set $t=\gamma+(1+k)\epsilon u$ and put

$$
r=\frac{4k}{(1+k)^2},\qquad
F(y)=\sum_\gamma P_a(\gamma)[1-(1-y)^{m_\gamma}],\qquad
G(r)=\int_{\mathbb R} F\!\left(\frac{r}{1+u^2}\right)du .
$$

[The Poisson energy identity at general height](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualXiHeightEnergy.shifted_xi_height_energy) applies to a nonnegative shift $\epsilon$ and height $y$ with $h=y+\epsilon>0$, at a fixed nonnegative Cauchy scale $a$. At each signed ordinate $\gamma$, the squared-modulus product has factor $((t-\gamma)^2+(y-\epsilon)^2)/((t-\gamma)^2+h^2)$ raised to the analytic multiplicity. Here $y=k\epsilon$ and $h=(1+k)\epsilon$, so the ratio $\lambda=y/h=k/(1+k)$ gives depth $4\lambda(1-\lambda)=4k/(1+k)^2$.

[The uniform first-order energy of the actual shifted quotient](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualXiHeightEnergy.shifted_xi_height_energy_first_order) gives the limit of the Poisson energy $E_a(h,\lambda)$ divided by $h$ as $h\to0^+$, uniformly in $\lambda\in[0,1]$. At each fixed $a>0$ the limit is $4\pi(1-\lambda)S_1-G(4\lambda(1-\lambda))$. At $a=0$ the measure is Dirac at zero and the uniform limit is zero. Since $h/\epsilon=1+k$ lies between one and two, normalization by $\epsilon$ preserves uniformity in $k\in[0,1]$. At $a=1/2$, [the half-line coefficient theorem](lean:D5/S3/Weil/Analytic/NymanHalflinePoissonTransfer.weighted_nyman_halfline_first_order) transfers this limit to the actual arithmetic residual. [The energy difference estimate](lean:D5/S3/Weil/Analytic/NymanHalflinePoissonTransfer.halfline_poisson_gap_uniform_little_o) gives $o(\epsilon^{3/2})$ uniformly in $k$ for the difference of the squared half-line norm and the shifted $\xi$ energy. The comparison uses $0<\epsilon\le1/8$ and the centered Cauchy measure at $a=1/2$. Away from the zero ordinates, the completed residual divided by $\sqrt\epsilon$ tends to zero. Its bounded $L^2$ norm and the fixed $L^2$ majorant for the normalized completion correction control the cross term. With $S_1$ and $G$ at this scale, the half-line limit reads

$$
\|x^{-(1-k)\epsilon}f_{2\epsilon}+\chi\|_2^2
=\epsilon C(k)+o(\epsilon),\qquad
C(k)=4\pi S_1-(1+k)G\!\left(\frac{4k}{(1+k)^2}\right).
$$

The value $C(0)$ gives $S_1$. The map $k\mapsto r$ is a strictly increasing bijection on $[0,1]$, so the full curve gives $G$. Substituting $y=r/(1+u^2)$ on the positive half-axis gives the Abel integral

$$
\frac{G(r)}r=\int_0^r \frac{F(y)y^{-3/2}}{\sqrt{r-y}}\,dy,\qquad
\int_0^z\frac{G(r)}{r\sqrt{z-r}}\,dr
=\pi\int_0^z F(y)y^{-3/2}\,dy .
$$

The first identity holds for $0<r\leq1$. In the second, take $0<z\leq1$ and write $W_m=\sum_{\gamma:m_\gamma=m}P_a(\gamma)$. The weights are nonnegative and have finite first moment $\sum_{m\ge1}mW_m=S_1$. The bound $0\le F(y)\le S_1y$ controls the weighted input by $S_1y^{-1/2}$. The two integrations can then be interchanged, and the middle integral is $\mathrm B(1/2,1/2)=\pi$. [Abel composition for the multiplicity profile](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityAbelComposition.profile_integral_abel_composition) Differentiation recovers $F(z)$ for $0<z<1$, and continuity gives $F(1)$. For $0<q<1$, the generating series is $F(1)-F(1-q)=\sum_{m\ge1}W_mq^m$. To compare two sequences, cancel the lower terms already known to agree, divide by the lowest remaining power, and let $q\to0^+$. The finite first moments ensure that the higher-order tail goes to zero after division. Thus any two nonnegative weight sequences with finite first moments that give the same $C(k)$ for every $k\in[0,1]$ agree at every multiplicity. At a fixed positive Poisson scale $a$, this determines the corresponding weights $W_m$. [Uniqueness from the complete coefficient curve](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityInversion.weights_eq_of_coefficient_eq)

**Exact sampling with a known multiplicity bound.** Fix $M\ge1$ and let the real weights be supported on $1,\ldots,M$. Then $F(y)=\sum_{j=1}^M f_jy^j$ with $f_1=S_1$. Integrating the terms over the real line gives the polynomial $G(r)/r=\sum_{j=1}^M f_j I_j r^{j-1}$, where $I_j=\int_{\mathbb R}(1+u^2)^{-j}\,du>0$. Its constant term is $\pi S_1$, determined by $C(0)$. Any $M-1$ distinct parameters in $(0,1]$ supply values at $M-1$ distinct positive depths. Interpolation determines all $f_j$, and the positive-degree coefficients of $F(1)-F(1-q)$ are the original weights. When $M=1$, the reading at zero suffices. [Uniqueness from samples including zero](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredMultiplicitySamples.anchored_samples_identify)

For any fixed set of fewer than $M$ samples, the linear map from weights to readings has a nonzero kernel vector. Its positive and negative parts give distinct nonnegative weights with identical readings. The lower bound allows the total mass to vary. [Collision with too few samples](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredMultiplicitySamples.fewer_samples_collision) These statements use exact readings. Error bounds for noisy readings depend on the sample locations.

**Noise when the positive depths shrink toward the anchor.** Fix $M\ge2$ and distinct $z_1,\ldots,z_{M-1}\in(0,1]$. With the anchor at $k_0=0$, choose the positive sample locations by $r_i=t z_i$, $0<t\le1$, and let $L(t)$ map the real weight vector to the $M$ original readings. Write $\beta_i=(z_i^2\prod_{h\ne i}(z_i-z_h))^{-1}$, with the product over other positive nodes. As $t\downarrow0$, the scaled inverse $t^M L(t)^{-1}$ converges to the rank-one map

$$
R(a)_m=\frac{(-1)^{m+1}\binom{M}{m}}{I_M}
\sum_{i=1}^{M-1}\beta_i(a_0-a_i),\qquad 1\le m\le M.
$$

The proof interpolates $\sum_{j=1}^M I_jt^jf_j X^{j-1}$ at $0,z_1,\ldots,z_{M-1}$. The anchor gives the value $t a_0/4$ and the positive nodes give $(a_0-a_i)/((1+k_i)z_i)$. After scaling the recovered weights by $t^M$, the terms from the lower profile coefficients tend to zero, leaving the divided difference of highest order. [Scaled inverse limit](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingStability.scaled_inverse_tendsto) · [Rank of the limit](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingStability.limitingMatrix_rank)

With maximum norms in the reading and weight spaces, the worst-case amplification of arbitrary signed reading errors satisfies

$$
\lim_{t\downarrow0}t^M\|L(t)^{-1}\|_{\infty\to\infty}
=\frac{\binom{M}{\lfloor M/2\rfloor}}{I_M}
\left(\left|\sum_i\beta_i\right|+\sum_i|\beta_i|\right)>0.
$$

The first term in parentheses measures the anchor's contribution. For $M=2$, substituting $I_2=\pi/2$ and $\beta_1=1/z_1^2$ gives $8/(\pi z_1^2)$. The bound $M$ and the depth ratios are fixed, and the errors are measured on the original coefficient readings. [Exact amplification constant](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingStability.inverse_norm_tendsto)

**Choosing the depth ratios.** Among the designs with one anchor and $M-1$ distinct positive depth ratios in $(0,1]$, the smallest leading amplification constant is

$$
\frac{\binom{M}{\lfloor M/2\rfloor}}{I_M}\,2^{M-1}(1+\cos(\pi/M))^M.
$$

Put $a=\cos((M-1)\pi/M)$. The unique optimal set of positive ratios is

$$
\left\{\frac{\cos(j\pi/M)-a}{1-a}:0\le j\le M-2\right\}.
$$

For $M=3$ these ratios are $2/3$ and $1$, so the positive depths are $2t/3$ and $t$. This design minimizes the limit as $t\downarrow0$ over fixed ratios for a known support bound $M$, with the same absolute error bound at every original reading. [Optimal anchored amplification](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredOptimalSampling.optimal_inverse_amplification)

To see where the geometry of the design enters, take a polynomial $P$ of degree at most $M$ with $P'(0)=0$. Interpolate $(P(X)-P(0))/X^2$ at the positive nodes and read its $X^{M-2}$ coefficient. This gives $[X^M]P=\sum_i\beta_i(P(z_i)-P(0))$. The polynomial $P(X)=T_M(a+(1-a)X)$ has $P'(0)=0$ and takes values in $[-1,1]$ on $[0,1]$. Its leading coefficient is $2^{M-1}(1-a)^M$, so the interpolation identity bounds the amplification expression from below. Equality forces every positive node to satisfy $|P(z_i)|=1$. The $M-1$ such positive nodes give the displayed set.

At those nodes, in increasing order $z_i$, the signs of $P(z_i)$ and $\beta_i$ are both $(-1)^{M-1-i}$. To check the anchor, use $Q(X)=\prod_i(z_i-X)$. The polynomial $Q(X)(Q(0)-Q'(0)X)$ has zero linear term, positive value at the anchor and vanishes at every positive node. Its leading coefficient has sign $(-1)^{M-1}$ since $Q'(0)<0$. Applying the same interpolation identity gives that sign for $-\sum_i\beta_i$, which agrees with $P(0)$. Thus all terms attain the absolute-value bound together. [Chebyshev trigonometric formula](https://dlmf.nist.gov/18.5.E1)

**Choosing the ratios at each scale.** Take the infimum of $t^M\|L(t)^{-1}\|_{\infty\to\infty}$ over the admissible ratios for each $0<t\le1$. As $t\downarrow0$, this infimum converges to the same leading constant. The bound is uniform even when the ratios approach one another or approach zero. For a cap of three, the positive-scale optimum can be located more precisely. [Optimal leading amplification over scale-dependent designs](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredOptimalSampling.bestAnchoredAmplification_tendsto)

For the lower bound use the same polynomial $P$ and choose the perturbations of the original readings to be $a_0=P(0)$ and $a_i=a_0-(1+k_i)(a_0-P(z_i)+t z_i a_0/4)$. The anchor and positive-node interpolation values then come from $(P(0)-P(X))/X+tP(0)/4$, a polynomial independent of the chosen ratios. Its value at zero is $tP(0)/4$ because the linear coefficient of $P$ vanishes. Since $0\le k_i\le t z_i\le t$, the reading norm is at most $1+3t$. In the scaled reconstruction the central coordinate tends in magnitude to the displayed optimum. Dividing by the bound on the reading norm gives a lower bound that holds for every design at the same scale. The fixed Chebyshev ratios supply the matching upper limit. [Uniform polynomial lower bound](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingStability.eventually_lower_of_bounded_polynomial)

**The optimal three-point design at positive scale.** Let the multiplicity cap be three, with depths $0,tx,ty$ where $0<t\le1$ and $0<x<y\le1$. The inverse amplification on the original readings satisfies
$$
\pi t^3\|L_{x,y}(t)^{-1}\|_{\infty\to\infty}
=
\frac{(8-2ty)(1+\sqrt{1-tx})}{x^2(y-x)}
+\frac{-2t+t^2(x+y)/2}{xy}.
$$
The absolute row sum for the weight of multiplicity two gives this norm. The quadratic interpolation of the normalized readings gives the three reconstruction rows after inserting $I_2=\pi/2$ and $I_3=3\pi/8$. These moments follow from $2jI_{j+1}=(2j-1)I_j$ for $j\ge1$. [Exact three-point inverse norm](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingStability.three_anchored_inverse_norm) · [Cauchy moment recurrence](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredMultiplicitySamples.moment_succ_recurrence)

At fixed $x/y$, increasing $y$ decreases the displayed cost strictly. At $y=1$, the cost is bounded below by $4/[x^2(1-x)]$. The lower bound lets us restrict the search to a closed interval inside $(0,1)$, where continuity gives a minimum. The cost strictly decreases up to $x=2/3$ and has negative derivative there. Every minimizing design therefore uses $y=1$ and $x>2/3$ at every positive scale in the stated range. [Three-point optimum at positive scale](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredOptimalSampling.optimal_three_anchored_ratios)

**Uniqueness and errors near the optimum.** Set $y=1$ and write $s=\sqrt{1-tx}$. Subtract $t^2/2$ from the scaled amplification above and divide by the positive factor $8-2t$ to obtain
$$
\frac{1}{x^2} + \frac{1-t/4}{x} + \frac{1}{1-x}
+ \frac{t}{x^2s} + \frac{1-t}{x^2(1-x)s}.
$$
The first three reciprocal terms stay convex after subtracting quadratic terms with coefficients $3$, $1-t/4$, and $1$. The last two are nonnegative multiples of exponentials of nonnegative linear combinations of negative logs of positive affine factors. Strict convexity and attainment at $y=1$ give a unique optimum $(x_t,1)$. [Strict convexity and the unique optimal design](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingUniqueness.three_anchored_unique_optimum) Write $C(t,x,y)$ for the scaled inverse norm above. Rationalizing the difference of the normalized costs at $t$ and $1$ gives a term whose logarithm has strong convexity parameter at least $8$. The term is at least $2$, so exponentiation gives a parameter of at least $16$ before multiplication by $1-t$. At $t=1$, clearing positive denominators in the second derivative after subtraction of $64r^2$ reduces its sign to that of a polynomial in $\sqrt{1-r}$. Its Bernstein coefficients are nonnegative on four subintervals. The scale comparison gives $y^3 C(t,x,y)\ge C(t,x_t,1)+(64+8(1-t))(8-2t)(x/y-x_t)^2$. Thus the cost gap bounds the sum of the outer-depth penalty $(1-y^3)C(t,x,y)$ and the weighted squared ratio error. The estimate covers the common-error, multiplicity-three model at $0<t\le1$ and $0<x<y\le1$. [Scale-dependent quadratic cost gap](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingUniqueness.three_design_scale_dependent_quadratic_gap) At scale $t=1$ and outer ratio $y=1$, the legal ratio $r=369/625$ has cost $C(1,r,1)<C(1,x_1,1)+69(8-2)(r-x_1)^2$. [Endpoint counterexample](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingUniqueness.endpoint_coefficient_69_fails) At the endpoint $t=y=1$, write $F(r)=(C(1,r,1)-1/2)/6$ and $a=x_1$. The quotient $Q_a(r)=(F(r)-F(a))/(r-a)^2$ extends continuously at $a$ with value $F^{\prime\prime}(a)/2$. It is strictly convex and has a unique minimizer $b$ with $0<b<1491/2116<a$. The minimum $k=Q_a(b)$ lies in $[64,69)$. [Endpoint gap minimizer](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingEndpointQuotient.endpoint_gap_quotient_unique) **Manual derivation.** Thus $C(1,r,1)\ge C(1,a,1)+6k(r-a)^2$ for $0<r<1$, with equality exactly at $r=a$ or $r=b$. At $a$ the squared distance vanishes. For $r\ne a$, equality means $Q_a(r)=k$, which holds only at $b$. For $t\le 3/8$, the coefficient $64+8(1-t)$ is at least $69$. More generally, for $t\le 1-(k-64)/8$ it is at least $k$. For every $0<t\le1$, put $F_t(r)=(C(t,r,1)-t^2/2)/(8-2t)$ and $a_t=x_t$. The quotient $Q_t(r)=(F_t(r)-F_t(a_t))/(r-a_t)^2$, extended by $F_t^{\prime\prime}(a_t)/2$ at $a_t$, is strictly convex and attains its minimum at a unique point of $(0,1)$. [Unique minimum at every scale](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingEndpointQuotient.scale_gap_quotient_unique) **Manual derivation.** Its value $k_t=\min Q_t$ is the sharp normalized coefficient for that scale. The outer-depth comparison transfers the bound to all admissible designs. At $y=1$ the original gap is $(8-2t)(F_t(r)-F_t(a_t))$, so every larger coefficient fails at a point with $Q_t(r)$ below it. If the minimum occurs at $r=a_t$, continuity supplies such points with $r\ne a_t$. At every such scale, $Q_t$ is strictly increasing on $[2/3,1)$. The cost optimum satisfies $a_t>2/3$, so the quotient minimizer lies strictly to its left. The positive third derivative of the normalized cost at $r=2/3$ propagates to the right, and the Taylor integral remainder gives the stated monotonicity. [Location of the quotient minimizer](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingEndpointQuotient.scale_gap_quotient_minimizer_left) For every $0<t\le1$ and $0<r<1$, the extended quotient satisfies $Q_t''(r)=\int_0^1 s^2(1-s)F_t^{(4)}(a_t+s(r-a_t))\,ds>0$. Stationarity at $a_t$ removes the first-order term from the quotient. Taylor's integral remainder gives the weight $1-s$, and differentiating twice adds the factor $s^2$. The intervening ratios stay in a compact subinterval of $(0,1)$ for $r$ near each fixed interior ratio. On the diagonal this gives $Q_t''(a_t)=F_t^{(4)}(a_t)/12$. The strictly positive curvature also holds at the actual quotient minimizer $b_t$. [Positive curvature of the extended quotient](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/PositiveScaleCurvature.gap_quotient_curvature) Write $b_t$ for the minimizing ratio of $Q_t$. The paths $t\mapsto a_t$ and $t\mapsto b_t$ extend as $C^1$ functions through $t=1$ and agree with the original ratios for admissible scales near $1$. With $F(t,r)=F_t(r)$, differentiation of the cost stationarity equation gives $a'_1=-F_{rt}(1,a_1)/F_{rr}(1,a_1)$. The curvature $F_{rr}(1,a_1)$ is at least $2k_1\ge128$ by comparison with the diagonal quotient value. At $b_1$, rational brackets give $F_{rr}(1,b_1)>138$. The derivative in $b$ of the quotient stationarity numerator $F_r(t,b)(b-a)-2(F(t,b)-F(t,a))$ is $(b-a)(F_{rr}(t,b)-2k_t)$ at a stationary ratio. At $t=1$ this is nonzero because $k_1<69$ and $b_1<a_1$. The implicit function theorem gives both local branches, and strict convexity identifies them with the original minima. [Smooth optimizer paths at unit scale](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingOptimizerPaths.scale_optimizer_paths_at_one) Write $k_t=Q_t(b_t)$ and $d=a_1-b_1>0$. Stationarity of the quotient cancels the term containing $b'_1$ when differentiating the optimal value. Its left derivative is $[\partial_t F(1,b_1)-\partial_t F(1,a_1)]/d^2-2k_1a'_1/d$. Exact rational enclosures for the optimizer ratios and derivative terms give $-42<k'_-(1)<-41$. Consequently $k_t>k_1$ for admissible $t<1$ sufficiently close to $1$. [Left derivative of the sharp coefficient](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingUnitSlope.unit_gap_coefficient_left_derivative) The attained coefficient $k_t$ strictly decreases throughout $(0,1]$. [Strict decrease at all positive scales](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingLowGapComparison.gap_strictAntiOn_all_positive) The lower range uses $306$ adjoining rational intervals. In the interval that meets zero, the comparison starts at a positive rational point below the smaller scale, so it uses only admissible positive scales. Rational interval certificates enclose both actual minimizing ratios on each cell and bound the scale derivative of the quotient at a fixed test ratio. For two scales in a cell, use the quotient minimizer at the earlier scale as a test ratio at the later scale. The comparisons join at shared endpoints, including the join at $99/100$. [Strict decrease from three quarters to unit scale](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingIntermediateGapComparison.gap_strictAntiOn_from_three_quarters) On the narrower interval $9999/10000\le t\le1$, the fixed-ratio calculation gives the stronger slope bound $-3.85$ for the minimizing ratio at the earlier scale. [Explicit interval estimate](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingNearUnitComparison.near_unit_gap_strict_comparison) As $t\downarrow0$, the cost-minimizing ratio $a_t$ tends to $2/3$, the quotient-minimizing ratio $b_t$ tends to $1/\sqrt{3}$, and $k_t$ tends to $81/2+27\sqrt{3}$. Strict comparisons for the limiting objectives and convexity at positive scales bracket both moving optima. The normalized cost extends analytically to zero, and the inverse model uses positive scales. [Right limits of the two optimizers and the sharp coefficient](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingZeroGap.optimizer_limits_at_zero) The quotient-minimizing ratio satisfies $b_t=1/\sqrt3+((2\sqrt3-3)/81)t+o(t)$. The limiting ratios are separated, so the stationarity equation uses the off-diagonal quotient at sufficiently small positive scales. Factoring the zero-scale term extracts $b_t-1/\sqrt3$ with a factor that stays nonzero at the limit. [Exact right slope of the quotient-minimizing ratio](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/QuotientMinimizerSlope.quotient_minimizer_right_slope) **Manual derivation.** Strict decrease gives $k_t<k_{t/2}$ for each positive scale, so the right limit is the supremum of the positive-scale coefficients. The first-order approach to the endpoint is $k_t=81/2+27\sqrt{3}-(39/8+(17/4)\sqrt{3})t+o(t)$ as $t\downarrow0$. Comparing the quotient at $b_t$ and at the fixed $1/\sqrt{3}$ gives the same first-order rate on both sides of the minimum. [Exact right derivative of the sharp coefficient](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/ZeroScaleSlope.gap_coefficient_right_slope) Substituting the cost minimizer’s second-order displacement and the quotient minimizer’s first-order displacement into the separated quotient gives $k_t=k_0+Lt-(1373/1152+(101/144)\sqrt{3})t^2+o(t^2)$, with $k_0$ and $L$ the right limit and right derivative above. [Exact second-order term of the sharp coefficient](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/ZeroScaleQuadratic.gap_coefficient_right_quadratic) The two optimal ratios and the attained coefficient have convergent real Taylor series at zero. There are real analytic functions $A,B,K$ at zero with values $2/3$, $1/\sqrt3$, and $81/2+27\sqrt3$. At every sufficiently small positive scale, $(A(t),B(t))$ is the unique pair of interior ratios for which the second minimizes the extended gap quotient about the first. Its attained value is $K(t)$. A finite quotient minimum gives a quadratic lower bound for the cost with equality at the anchor. Differentiating there makes the anchor a stationary point of the strictly convex cost. The cost and quotient curvatures at their respective zero-scale minima are $729/4$ and $243(2+\sqrt3)$. They give analytic implicit branches, which the convergence of the actual minimizers identifies with the positive-scale optima. The distinct endpoint ratios keep the quotient denominator nonzero near zero. The Taylor series describe this local approach along positive scales, and the inverse sampling model uses $0<t\le1$. [Analytic optimizer paths at zero scale](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/ZeroScaleAnalytic.optimizer_analytic_at_zero) For each base scale $t_0\in(0,1]$, the two optimal ratios and the attained coefficient agree with three real analytic functions on the admissible part of an open neighborhood of $t_0$. The uniform gap bound and the diagonal quotient value give $F_{t_0}^{\prime\prime}(a_{t_0})\ge128$. The quotient curvature is positive at $b_{t_0}$, and $b_{t_0}<a_{t_0}$. These facts make the radial derivatives of both stationary equations nonzero. The analytic implicit function theorem gives the local branches, and strict convexity identifies them with the optima. Their separation makes the attained quotient analytic along the branches. At $t_0=1$ the neighborhood extends through one, with the optimizer interpretation on $0<t\le1$. [Analytic optimizer paths at positive scales](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/PositiveScaleAnalytic.optimizer_analytic_at_positive) At every interior scale $0<t<1$, the attained coefficient satisfies $k'_t<0$. Fix $b_t$ at its minimizing ratio for the base scale $t$, and vary the cost anchor $a_u$ with the scale $u$. The resulting value $G(u)=Q_u(b_t)$ bounds $k_u$ from above and equals it at $u=t$. Analyticity and separation of the ratios give differentiability, so the local minimum of $G(u)-k_u$ gives $G'(t)=k'_t$. The rational certificates give a negative derivative for $G$ on a closed scale interval containing $t$. Its endpoints are distinct, so this derivative agrees with the ordinary derivative even when $t$ is a junction. The paths only need to select their minima near the scale where the derivative is taken. The statement uses the original three anchored readings with common absolute error and multiplicity cap three. [Strictly negative derivative of the attained coefficient](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/NegativeGapDerivative.attained_gap_deriv_neg) **Strictly negative scale curvature.** Under the same neighborhood-minimizer hypotheses, the attained coefficient satisfies $k''_t\le-10^{-9}$ at every $0<t<1$. The fixed-ratio quotient $G(u)=Q_u(b_t)$ touches $k_u$ from above at $u=t$. Both are twice differentiable, so $k''_t\le G''(t)$. The moving-anchor stationarity equation and the quotient rule express $(a_t-b_t)^2G''(t)$ in terms of the cost and its partial derivatives. Outward-rounded rational bounds verify that this expression is at most $-10^{-9}$ throughout a closed subdivision of the 562 boxes enclosing the scale, anchor, and quotient minimizer. Since $0<a_t-b_t<1$, the same upper bound holds for $G''(t)$. The conclusion concerns the ordinary second derivative at interior scales, including the junctions of the certified boxes. [Strictly negative second derivative of the attained coefficient](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/NegativeGapCurvature.attained_gap_deriv2_neg) **The sharp uniform coefficient.** For every $0<t<1$, the attained coefficient satisfies $k_t>k_1$. For $0<t\le3/4$, two Bernstein certificates give $F_{3/4}''(r)\ge138$ for $0<r<1$. The rationalized scale difference $F_t-F_{3/4}$ is convex, so the quadratic gap quotient at every such scale is at least $69$. Since $k_1<69$, this settles the smaller scales. Strict decrease on $[3/4,1]$ settles the larger scales. [Unit scale uniquely minimizes the coefficient](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingGlobalGapMinimum.gap_strictly_minimized_at_unit_scale) For three anchored readings with a common absolute error bound and multiplicity cap three, the greatest constant $K$ such that $C(t,a_t,1)+K(8-2t)(x/y-a_t)^2\le y^3 C(t,x,y)$ for all $0<t\le1$ and $0<x<y\le1$ is $K=k_1$. The full-outer-depth comparison and $k_1\le k_t$ give the bound. Equality at $t=y=1$ and $x=b_1<a_1$ has positive squared displacement, which rules out every larger $K$. [Sharp uniform bound for the original cost](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingGlobalGapMinimum.sharp_uniform_three_design_quadratic_gap)

**Determining the optimal inner ratio.** For the three original readings with a common absolute error bound, let $x_t$ denote the unique optimal inner ratio at scale $0<t\le1$. It satisfies $2/3<x_t<5/7$. At any test ratio $r\in[2/3,5/7]$, set $u=1-r$ and $A=u^2-10u+4$, and define

$$
S(r)=\frac{4u}{A+\sqrt{A^2-8u^3}},\qquad T(r)=\frac{1-S(r)^2}{r}.
$$

Then $r<x_t$ exactly when $T(r)<t$, and $r=x_t$ exactly when $T(r)=t$. With $s=\sqrt{1-tr}$, the derivative of the normalized cost has the sign of $As-2u-u^2s^2$. Its root in $[0,1]$ is $S(r)$, and strict convexity translates the derivative sign and its zero into comparisons with the optimum. This gives a comparison rule for bisection at any desired precision. If $0<v<t\le1$, then $T(x_v)=v<t$, so $x_v<x_t$. [Exact threshold for the optimum](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingRatioThreshold.original_cost_threshold) · [Strict scale order](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingScaleOrder.three_anchored_optima_strictly_ordered) The displacement per unit scale, $q(t)=(x_t-2/3)/t$, strictly increases on $(0,1]$ and has right limit $5/324$ at zero. Thus $x_t>2/3+(5/324)t$ for every positive admissible scale, and $5/324$ is the largest coefficient for a uniform linear lower bound. At $x_t$, subtract the stationarity polynomial from its value at $s=1$ and rationalize $1-s$. This gives $q(t)=x_t(4-10u-u^2s)/[12(1+s)]$, where $u=1-x_t$ and $s=\sqrt{1-tx_t}$. The numerator increases and the positive denominator decreases with $t$. Boundedness gives $x_t\to2/3$ and the expression for $q$ then gives its limit. [Sharp displacement of the optimum](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingSlope.original_minimizer_sharp_slope) Write $Q(t)=[x_t-2/3-(5/324)t]/t^2$ for the displacement left after subtracting the sharp linear term. Put $d=x_t-2/3$ and $s=\sqrt{1-tx_t}$. Splitting the slope formula at $s=1$ and using $(1-s)/t=x_t/(1+s)$ gives $Q(t)=[23/72+d(10-d)/24]q(t)+x_t^2(x_t^2+8x_t-5)/[24(1+s)^2]$. Both terms increase on $(0,1]$. The first uses $d>0$ and the strict increase of $q$, while the second uses the increase of $x_t$ and the decrease of $s$. Taking $t\to0^+$ gives $Q(t)\to199/23328$. Hence $x_t>2/3+(5/324)t+(199/23328)t^2$ at every admissible scale, and the right limit rules out any larger uniform quadratic coefficient. This bound uses the original inverse norm with three readings, equal absolute error tolerances, and multiplicity cap three. [Sharp quadratic displacement of the optimum](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingQuadratic.original_minimizer_sharp_quadratic) The next quotient $R(t)=[x_t-2/3-(5/324)t-(199/23328)t^2]/t^3$ also increases strictly on $(0,1]$. Its right limit at zero is $24479/5038848$. Thus $x_t>2/3+(5/324)t+(199/23328)t^2+(24479/5038848)t^3$ at every admissible scale, and $24479/5038848$ is the greatest uniform cubic coefficient with the earlier terms fixed. The comparison uses the exact slope formula to show that the product $(10-d)q(t)^2$ increases, by grouping $(10-d)x_t$ as a factor in the numerator. The estimate applies to the original inverse norm with three readings, common absolute tolerance, and multiplicity cap three. [Sharp cubic displacement of the optimum](lean:D5/S3/Analytic/ShiftedXiPoisson/AnchoredSamplingCubic.original_minimizer_sharp_cubic)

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

**Sampling only at positive parameters.** If $M=1$ or $M$ is even, any $M$ distinct parameters in $(0,1]$ determine all real weights. For each odd $M\ge3$, there is a set of $M$ distinct parameters in $(0,1)$ at which two different nonnegative weight vectors give the same readings. The collision allows the total mass to vary. [Uniqueness from positive samples](lean:D5/S3/Analytic/ShiftedXiPoisson/PositiveMultiplicitySamples.positive_samples_identify_of_even_or_one) · [Collision for odd multiplicity bounds](lean:D5/S3/Analytic/ShiftedXiPoisson/PositiveMultiplicitySamples.positive_samples_collision_of_odd)

Order the sample locations and keep their readings in the same order. Set $r=4k/(1+k)^2$. Using $1+k=2/(1+\sqrt{1-r})$, the rescaled positive reading is

$$
\frac{C(k)}{(1+k)r^2}=\pi f_1 H(r)-\sum_{j=2}^M f_j I_j r^{j-2},\qquad H(r)=\frac{(1+\sqrt{1-r})^2}{r^2}.
$$

For known $M$, the coefficients on the right determine the weights and vice versa. At $M=1$ only the positive function $H$ remains. For $M\ge2$, the fixed design identifies all weights exactly when the coefficient of $r^{M-1}$ in the Lagrange interpolant of $H$ is nonzero. A vanishing coefficient leaves an interpolant of degree at most $M-2$, which gives a linear dependence of the columns. [Rank criterion for positive samples](lean:D5/S3/Analytic/ShiftedXiPoisson/PositiveMultiplicitySamples.positive_samples_injective_iff) · [Divided differences in the DLMF](https://dlmf.nist.gov/3.3.E35)

For even $M$, its derivative of order $M-1$ is strictly negative on $(0,1)$. Repeated Rolle steps prevent a polynomial of degree at most $M-2$ from matching $H$ at $M$ distinct depths. The first step needs continuity at the endpoints, which allows $k=1$. For odd $M\ge3$, the derivative of that order is positive near depth zero and negative near depth one. Interpolate linearly between two strictly increasing tuples of positive depths, one in each region. Every intermediate tuple remains strictly increasing. The coefficient of degree $M-1$ in the interpolant changes sign, so it vanishes at some tuple of distinct depths. At that design there is a nonzero kernel vector. Its positive and negative parts give the two nonnegative weight vectors.

**When three samples suffice.** For a multiplicity bound of three, let $a<b<c$ be the images of the three distinct parameters $k\in[0,1]$ under $t=k/(1+k)$. Dividing each reading by the positive factor $1-t$ and applying invertible column operations gives the matrix rows $(1,t^2,t^3(1-t))$. The determinant of this evaluation matrix factors as

$$
(b-a)(c-a)(c-b)\bigl[ab+ac+bc-(a+b)(a+c)(b+c)\bigr].
$$

The three exact readings distinguish all nonnegative weights precisely when the bracket is nonzero. At $k=26/79,13/22,52/53$, the rescaled triple is $(a,b,c)=(26,39,52)/105$, and both expressions in the bracket equal $4394/11025$. The positive and negative parts of a nonzero kernel vector then give distinct nonnegative weights with the same three readings and unrestricted total mass. [Criterion for three samples](lean:D5/S3/Analytic/ShiftedXiPoisson/ThreeMultiplicitySamples.three_samples_distinguish_iff)

**Prescribed last depth for three samples.** Write $0<t<a<b\le1$ for the three depths $r$, and let $D(a,b,t)$ be the quadratic coefficient in the interpolant of $H$ on this triple. Set $y=(1-\sqrt{1-a})/2$ and $z=(1-\sqrt{1-b})/2$. The sign of the limit of $D(a,b,t)$ as $t$ approaches $a$ from below is the sign of $y+2z-2(y+z)^2$. For fixed $a,b$, the coefficient decreases with $t$ and tends to $+\infty$ as $t\to0^+$. The limit is negative precisely when

$$
y>\frac{1-4z+\sqrt{1+8z}}4.
$$

Above the cutoff there is exactly one $t\in(0,a)$ with $D(a,b,t)=0$. At or below it $D(a,b,t)$ is strictly positive throughout $0<t<a$. As $a$ varies in $(0,b)$, its coordinate $y$ runs through $(0,z)$. Evaluating the limiting sign polynomial at $y=z$ gives $z(3-8z)$, which is negative exactly when $b>15/16$. Thus a prescribed last depth admits a singular three-point grid exactly for $15/16<b\le1$. At $b=15/16$ every admissible grid has positive coefficient. This is a classification for three distinct positive depths and weights with multiplicity bound three. [Fixed last-depth classification](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanVariableTailThreshold.fixed_last_depth_classification)

**Translating an odd sampling grid.** Let $M\ge3$ be odd and fix offsets $0=u_0<\cdots<u_{M-1}<1$. Write $b=1-u_{M-1}$. For $0<t\le b$ the depths are $r_i=t+u_i$ and the positive sampling parameters are $k_i=(1-\sqrt{1-r_i})/(1+\sqrt{1-r_i})$. Let $D(t)$ be the coefficient of $r^{M-1}$ in the Lagrange interpolant of $H(r)=(1+\sqrt{1-r})^2/r^2$ at these depths. The $M$ exact readings determine every real weight vector supported on $\{1,\ldots,M\}$ precisely when $D(t)\ne0$. At a zero, the positive and negative parts of a nonzero kernel vector give a collision with unrestricted total mass. [Classification of translated grids](lean:D5/S3/Analytic/ShiftedXiPoisson/TranslatedSamplingCoefficient.translated_sampling_classification)

All denominators $\prod_{j\ne i}(r_i-r_j)$ in the divided difference stay fixed under translation. Its derivative is the divided difference of $H'$ and is bounded above by $-2M$ through the order-$M$ derivative of $H$. Continuity extends the resulting secant bound to $t=b$. As $t\to0^+$ the first node produces a positive pole, while the other terms stay finite. Thus $D(b)>0$ gives no singular translate, $D(b)=0$ gives a unique singular translate at $b$, and $D(b)<0$ gives a unique singular translate in $(0,b)$. If $c$ is that translate, then $|D(t)|\ge2M|t-c|$ throughout $(0,b]$. Converting this coefficient estimate into a bound for noisy weight recovery requires control of the full inverse sampling map. [Divided differences and derivatives](https://dlmf.nist.gov/3.3.E36)

**Moving the first node with the tail fixed.** For odd $M\ge3$, fix $0<r_1<\cdots<r_{M-1}\le1$ and let $D_{\mathrm{tail}}(t)$ be the coefficient of $r^{M-1}$ in the interpolant of $H$ at $t,r_1,\ldots,r_{M-1}$. For $0<t<s<r_1$,

$$
D_{\mathrm{tail}}(s)-D_{\mathrm{tail}}(t)\le -2(s-t).
$$

For each fixed tail, at most one first node makes the grid singular. If there is such a node $c$, then every admissible first node satisfies $|D_{\mathrm{tail}}(t)|\ge2|t-c|$. The divided-difference recurrence identifies the left-hand side divided by $s-t$ with the order-$M$ divided difference of $H$ at $t,s,r_1,\ldots,r_{M-1}$. First shift the argument of $H$ slightly left at every node and use the odd derivative bound in the interior. Continuity then removes the shift and includes the case where the last depth equals one. Existence for a prescribed tail still depends on the coefficient limit as the first node approaches $r_1$. [Fixed-tail secant bound](lean:D5/S3/Analytic/ShiftedXiPoisson/TranslatedSamplingCoefficient.fixed_tail_slope) · [Divided-difference recurrence](https://dlmf.nist.gov/3.3.E34)

**Deciding whether a fixed tail has a singular first node.** Set $a=r_1$, write $B$ for the remaining fixed nodes, and let $Q(x)=\prod_{b\in B}(x-b)$. As the first node approaches $a$ from below, the terms for $t$ and $a$ combine into the secant quotient $[(H/Q)(t)-(H/Q)(a)]/(t-a)$. The other terms have nonzero limiting denominators. Thus

$$
L=\lim_{t\uparrow a}D_{\mathrm{tail}}(t)
=\left(\frac{H}{Q}\right)'(a)
+\sum_{b\in B}\frac{H(b)}{(b-a)^2\prod_{z\in B\setminus\{b\}}(b-z)}.
$$

The derivative is taken only at $0<a<1$. The remaining fixed nodes may include depth one. If $L<0$, there is exactly one singular first node in $0<t<a$. If $L\ge0$, the coefficient is strictly positive throughout that interval. Near zero, positivity follows from $t^2H(t)\to4$ and the even number of negative node differences in the moving term's denominator. The secant estimate gives $D_{\mathrm{tail}}(t)\ge L+2(a-t)$ all the way up to $a$, so $L=0$ excludes a singular first node as well. Coalescing nodes define the limit, and the singularity criterion applies to distinct sampling depths. [Sign criterion for a fixed tail](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanConfluentFirstDepth.confluent_fixed_tail) · [Confluence in Newton interpolation](https://dlmf.nist.gov/3.3.iv)

**Prescribing upper nodes while varying several lower nodes.** Fix an interior depth $0<a<1$ and a finite set $B\subset(a,1]$. Let $T$ consist of $k\ge1$ distinct depths in $(0,a)$, and suppose $n=|B|+k$ is even. Write $D(T)$ for the degree-$n$ coefficient of the interpolant of $H$ on $B\cup\{a\}\cup T$. Let $P_B$ be the interpolant of $H$ on $B$ and set $Q_B(x)=\prod_{b\in B}(x-b)$. The local quotient and its confluent value are

$$
g_B(x)=\frac{H(x)-P_B(x)}{Q_B(x)},\qquad C=\frac{g_B^{(k)}(a)}{k!}.
$$

The infimum of $D(T)$ is $C$. Every admissible grid satisfies $D(T)>C$, and for every $\varepsilon>0$ some admissible grid gives $D(T)<C+\varepsilon$. A singular grid therefore exists exactly when $C<0$. At $C=0$ the coefficient can approach zero arbitrarily closely, and every grid of distinct depths still has strictly positive coefficient. [Criterion for prescribed upper nodes](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanPrescribedUpperBlock.prescribed_upper_block)

Let $R_T$ interpolate $g_B$ on $\{a\}\cup T$. By uniqueness the full interpolant is $P_B+Q_B R_T$. Monicity of $Q_B$ identifies $D(T)$ with the degree-$k$ coefficient of $R_T$. Apply the same factorization with one more local node and let the local nodes coalesce. The odd divided-difference bound yields $g_B^{(k+1)}(x)/(k+1)!\le-2$ for $0<x\le a$. The divided-difference mean-value theorem then gives $D(T)\ge C$. Moving only the shallowest node slightly to the right strictly lowers the coefficient, so the original coefficient is strictly above $C$. When $C<0$, a grid with all free nodes close to $a$ has a negative coefficient. Keeping the other nodes fixed, the fixed-tail criterion supplies a first node at which the coefficient vanishes. [Integral representation of divided differences](https://pages.cs.wisc.edu/~deboor/sat/papers/2/2.pdf)

The derivatives are evaluated only at interior points at or below $a$, so $B$ may contain depth one. When $B=\varnothing$, $g_B=H$ and the criterion reduces to the interior last-depth test. When $k=1$, $g_B'(a)$ is the fixed-tail limit $L$ written in quotient form. The secant estimate still gives uniqueness for each fixed tail.

**How singular grids coalesce at the threshold.** Keep the finite upper set $B$ and the free-node count $k\ge1$ as above, with $|B|+k$ even. Suppose $z\in(0,1)$ lies below every upper node and satisfies $g_B^{(k)}(z)=0$. Let $a$ approach $z$ from above and put $h=a-z$. Every admissible singular grid sufficiently close to the threshold satisfies
$$
\left|\sum_{t\in T}(a-t)-(k+1)h\right|\le K h^2,
$$
where $K$ and the allowed range of $h$ depend only on $B,k,z$. Sort the normalized deficits $(a-t)/h$ in decreasing order. Their possible limit vectors are exactly those with $y_1\ge\cdots\ge y_k\ge0$ and $\sum_i y_i=k+1$. Each such vector is realized as a limit along singular grids whose anchor depths decrease strictly to $z$. Every finite grid has distinct free nodes. Ties and zero coordinates can occur in the limit. The fixed set $B$ may include depth one. [Coalescence rate and limiting shapes for singular grids](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCoalescence.singular_grid_coalescence)

On the local knots $U=\{a\}\cup T$, the interpolant of $x^{k+1}$ is $x^{k+1}-\prod_{u\in U}(x-u)$. Its degree-$k$ coefficient is $\sum_{u\in U}u$. Comparing the residual quotient to a polynomial with this identity and the derivative bound gives $D(T)\ge C+2\sum_{t\in T}(a-t)$. Every free node of a singular grid therefore lies within $O(h)$ of $z$. Expanding the coefficient on this neighborhood gives a first-order term proportional to the sum of the local knot offsets from $z$ and gives a uniform $O(h^2)$ remainder. To approach a prescribed shape, blend it with a strictly decreasing positive vector of the same sum and scale all the deficits together. The coefficient is continuous in the scale and takes opposite signs at $1/2$ and $3/2$, so some intermediate grid has coefficient exactly zero.

The total deficit also has a second-order term. With the same fixed upper nodes and threshold, write
$$
S=\sum_{t\in T}(a-t),\quad q_t=\frac{a-t}{h},\quad
c=\frac{g_B^{(k+1)}(z)}{(k+1)!},\quad d=\frac{g_B^{(k+2)}(z)}{(k+2)!}.
$$
The odd divided-difference bound gives $c\le-2$. For sufficiently small $h>0$, every admissible singular grid satisfies
$$
\left|S-(k+1)h-\frac{d}{2c}\left(1+\sum_{t\in T}(1-q_t)^2\right)h^2\right|\le K_3 h^3,
$$
with a single constant $K_3$ for all admissible grids. Along singular grids approaching $z$, if the decreasingly sorted $q_t$ converge to $y$, then $(S-(k+1)h)/h^2$ tends to $\frac{d}{2c}(1+\sum_i(1-y_i)^2)$. The upper set can include depth one. The limiting profile can have ties or zero coordinates. When $d=0$, the second-order term vanishes for every profile. [Quadratic correction for singular grids](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanQuadraticCorrection.singular_grid_quadratic_correction)

Let $A=\sum_{u\in U}(u-z)=(k+1)h-S$ and $Q=\sum_{u\in U}(u-z)^2$. On the centered nodes, subtracting $(X+A)$ times the monic nodal polynomial from $X^{k+2}$ yields an interpolant with degree-$k$ coefficient $(A^2+Q)/2$. Apply the divided-difference mean-value theorem to the residual quotient minus its Taylor polynomial. This gives $D(T)=cA+d(A^2+Q)/2+O(h^3)$. The bound uses the Taylor remainder of the normalized $k$th derivative, so its constant is independent of knot spacing. The estimate follows from $D(T)=0$ and $A=O(h^2)$.

**The correction at early thresholds.** Keep the same fixed upper nodes, $k\ge1$, and confluent threshold. If $0<z\le 1/2$, then $g_B^{(k+2)}(z)>0$. Hence $d/(2c)<0$, and the total deficit $S$ of a singular grid lies below $(k+1)h$ sufficiently close to the threshold. For $B=\{1,1-\varepsilon^2\}$ with $0<\varepsilon\le1/2048$, the second derivative $g_B''$ has a zero in $(\varepsilon,1/2)$. These early thresholds can therefore occur with depth one in the upper block. [Early-threshold sign](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEarlyThresholdSign.early_threshold_derivative_pos) · [Upper blocks containing depth one](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEarlyThresholdSign.endpoint_block_has_early_threshold)

Write the kernel as the rational pole terms at zero minus a positive integral, then interpolate both parts on the same upper block. The integral uses the spectral parameter $1+u^2$. If $1\in B$, the factor $u^2$ in the node polynomial cancels the corresponding factor in the integral density. At a zero of $g_B^{(k)}$, the two contributions divided by $k!$ agree. Raising the order by two and normalizing by the new factorial multiplies the integrand by $(1+u^2-z)^{-2}\le z^{-2}$. The pole contribution gains the same factor $z^{-2}$ and a strictly positive additional term. The comparison uses the same block and the same threshold. With the upper block empty, the positive even-order thresholds approach $1/2$ from above, and the derivative two orders higher is negative at those thresholds. Every larger uniform depth bound therefore includes examples with a positive quadratic correction. [Resolvent divided-difference formula](https://pages.cs.wisc.edu/~deboor/sat/papers/2/2.pdf#page=18) · [Order of the even thresholds](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanOddGridMonotone.threshold_successor_order) · [Even-threshold asymptotic](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanOddGridAsymptotic.threshold_asymptotic)

**When the two upper nodes approach depth one.** Fix a nonnegative even order $k$, and let $b=1-\varepsilon^2$ and $B_\varepsilon=\{1,b\}$. For sufficiently small $\varepsilon>0$, $g_{B_\varepsilon}^{(k)}$ has a unique zero $z_\varepsilon$ in $(0,b)$, and
$$
\lim_{\varepsilon\downarrow0}\frac{z_\varepsilon^{k+2}}{\varepsilon}=2(k+1).
$$
The upper nodes are separated by $\varepsilon^2$, so the threshold shrinks like the $1/[2(k+2)]$ power of their separation. The order $k$ stays fixed. For $k>0$, at each given $\varepsilon$, the preceding coalescence law then describes how the free nodes approach the corresponding threshold $z_\varepsilon$. [Existence and uniqueness of the threshold](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointThresholdScale.eventually_unique_endpoint_threshold) · [Threshold scale](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointThresholdScale.endpoint_threshold_scale)

The linear interpolant at $x$ is $1+\frac{2-\varepsilon}{\varepsilon(1-\varepsilon)^2}(1-x)$. Division by the node polynomial isolates the subtracted interpolant’s slope term $-\frac{2-\varepsilon}{\varepsilon(1-\varepsilon)^2(b-x)}$. Extracting this term and the poles at zero leaves a smooth remainder near $(b,x)=(1,0)$. Divide the $k$th derivative by $k!$ and multiply by $\varepsilon x^{k+2}$ to obtain $\varepsilon R(\varepsilon,x)-x^{k+2}A(\varepsilon,x)$. The coefficients are continuous at $(0,0)$, with $R(0,0)=4(k+1)$ and $A(0,0)=2$. The derivative is eventually positive at $x=\varepsilon$ and eventually negative at every fixed $0<x<1$. The divided-difference bound at odd total order gives strict decrease, so the unique zero tends to zero. The two terms agree at that zero and the normalized ratio tends to the limit of $R/A$.

**The threshold as three upper nodes approach depth one.** Fix $0<a<b$ and an odd order $k$, and put $B_\varepsilon=\{1,1-\varepsilon^2a^2,1-\varepsilon^2b^2\}$. For all sufficiently small positive $\varepsilon$, $g_{B_\varepsilon}^{(k)}$ has a unique zero $z_\varepsilon$ in $(0,1-\varepsilon^2b^2)$, and
$$
\lim_{\varepsilon\to0^+}\frac{z_\varepsilon^{k+2}}{\varepsilon^3}=2(k+1)ab(a+b).
$$
For example, $z_\varepsilon^3/\varepsilon^3$ tends to $24$ when $a=1$, $b=2$, and $k=1$. The limit holds with $a,b,k$ fixed. When this threshold is used in the coalescence law above, the error constants still depend on the chosen fixed block $B_\varepsilon$. [Existence and uniqueness of the threshold](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanThreeEndpointThresholdScale.eventually_unique_three_node_threshold) · [Asymptotic scale of the threshold](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanThreeEndpointThresholdScale.three_node_threshold_scale)

Write $g_{B_\varepsilon}^{(k)}(x)/k!$ as the pole term $P_\varepsilon(x)$ at depth zero minus the positive integral term $I_\varepsilon(x)$. In the spectral parameter $1+u^2$, the factor for the node at one cancels the numerator's $u^2$. Setting $u=\varepsilon v$ gives a factor $\varepsilon^{-2}$ from each remaining node and a factor $\varepsilon$ from the differential. Thus $\varepsilon^3 I_\varepsilon(x)$ is $4/\pi$ times
$$
\int_0^\infty
\frac{dv}{(v^2+a^2)(v^2+b^2)(1+\varepsilon^2v^2)^2
(1+\varepsilon^2v^2-x)^{k+1}}.
$$
For $x<1/2$, the integrand is bounded by $2^{k+1}b^{-2}(v^2+a^2)^{-1}$. As $(\varepsilon,x)$ tends to $(0,\xi)$ with $0\le\xi<1/2$, dominated convergence gives the limit $2(1-\xi)^{-(k+1)}/[ab(a+b)]$. The integral that depends on the shape of the block follows by partial fractions,
$$
\int_0^\infty\frac{dv}{(v^2+a^2)(v^2+b^2)}
=\frac{\pi}{2ab(a+b)}.
$$
Write $d_c=1-\varepsilon^2c^2$. After interpolation, the pole term satisfies
$$
x^{k+2}P_\varepsilon(x)
=\frac{4(k+1)+x(2+4/d_a+4/d_b)}{d_a d_b}.
$$
It tends to $4(k+1)$ as $(\varepsilon,x)\to(0,0)$ and stays bounded at each fixed positive depth $x<1/2$. At $x=\varepsilon^2$, the derivative is eventually positive because $x^{k+2}I_\varepsilon(x)$ equals $\varepsilon^{2k+1}$ times a bounded quantity. At each fixed $x\in(0,1/2)$, the integral $I_\varepsilon(x)$ diverges to positive infinity, so the derivative is eventually negative. Continuity and strict decrease from the fixed-upper-block derivative bound give a unique zero and force it to converge to zero. At the zero, $P_\varepsilon(z_\varepsilon)=I_\varepsilon(z_\varepsilon)$. Taking the ratio of the normalized limits gives the constant. [Resolvent divided-difference formula](https://pages.cs.wisc.edu/~deboor/sat/papers/2/2.pdf#page=18)

**Gaps shrinking at different rates.** Fix an odd order $k$. As $\varepsilon\downarrow0$, let $q=q(\varepsilon)\to0$ and assume eventually $0<p(\varepsilon)<q(\varepsilon)$. Then $p\to0$ as well. For the upper block $B_\varepsilon=\{1,1-p^2,1-q^2\}$, the derivative $g_{B_\varepsilon}^{(k)}$ eventually has a unique zero $z_\varepsilon$ in $(0,1-q^2)$. With $N=pq(p+q)$,
$$
\lim_{\varepsilon\downarrow0}\frac{z_\varepsilon^{k+2}}{N}=2(k+1).
$$
The non-endpoint depths are at distances $p^2$ and $q^2$ from one. The ratio $p/q$ of their square roots may vary or oscillate in $(0,1)$, or tend to either endpoint. Taking $p=a\varepsilon$ and $q=b\varepsilon$ recovers the fixed-shape limit above. Taking $p=\varepsilon^2$, $q=\varepsilon$, and $k=1$ gives $N=\varepsilon^4(1+\varepsilon)$ and hence $z_\varepsilon^3/\varepsilon^4\to4$. [Unique zero for varying gaps](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanVaryingEndpointThresholdScale.eventually_unique_varying_threshold) · [Normalized limit for varying gaps](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanVaryingEndpointThresholdScale.varying_threshold_scale)

In the same decomposition into pole and integral, substitute $u=pv$ and set $r=p/q$. Then $N I_\varepsilon(x)$ is $4/\pi$ times $\int_0^\infty K_r(v)F_{p,x}(v)\,dv$, where
$$
K_r(v)=\frac{1+r}{(1+v^2)(1+r^2v^2)},\qquad
F_{p,x}(v)=\frac{1}{(1+(pv)^2)^2(1+(pv)^2-x)^{k+1}}.
$$
For each $0<r<1$, the partial-fraction integral above with $a=1$ and $b=1/r$ gives $\int_0^\infty K_r(v)\,dv=\pi/2$. Set $C_k=2^{k+2}(k+2)$. For $x\le1/2$, comparing the two inverse powers bounds $(1-x)^{-(k+1)}-F_{p,x}(v)$ between zero and $C_k(pv)^2/(1+(pv)^2)$. Since $K_r(v)\le2/(1+v^2)$, the error in the integrand is bounded by $2C_kp^2/(1+(pv)^2)$. Integration bounds the error by $\pi C_kp$ uniformly for $0<r<1$.

At $x=pq$, the ratio $x^{k+2}/N$ tends to zero, so the derivative is eventually positive. At each fixed $x\in(0,1/2)$, $N I_\varepsilon(x)$ has a strictly positive limit and the derivative is eventually negative. Strict decrease forces the zero to tend to zero. At the zero, the normalized pole and integral tend to $4(k+1)$ and $2$, respectively. Their ratio gives the scale. Applying it to the coalescence law for the free nodes uses the error constant for each fixed $B_\varepsilon$.

**First correction to the moving-gap integral.** Keep $N=pq(p+q)$ and assume $q\to0$ with $0<p<q$ eventually. Fix a natural order $k$ and let the evaluation depth $x=x(\varepsilon)$ tend to $\xi<1/2$. Then
$$
\frac{2(1-x)^{-(k+1)}-NI_\varepsilon(x)}{pq}
\longrightarrow
2\left[2(1-\xi)^{-(k+1)}+(k+1)(1-\xi)^{-(k+2)}\right].
$$
Here $I_\varepsilon(x)$ includes the factor $4/\pi$ in the original residual integral. [First correction to the normalized integral](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanVaryingEndpointThresholdCorrection.scaled_integral_first_correction)

Subtract the smooth spectral factor at $u$ from its value at $u=0$. The difference is $u^2$ times a factor continuous at zero. A finite geometric sum for the difference of inverse powers gives the value of that factor at zero as $2(1-x)^{-(k+1)}+(k+1)(1-x)^{-(k+2)}$. Substitute $u=qw$ and keep $r=p/q$. After dividing by $pq$, the weighted kernel becomes
$$
\frac{(1+r)w^2}{(r^2+w^2)(1+w^2)}.
$$
Its half-line integral is again $\pi/2$. Partial fractions express it as the difference of two integrable inverse quadratics divided by $1-r$. For every $0<r<1$, the kernel is bounded by $2/(1+w^2)$. Subtract the limiting value of the continuous factor and use this common integrable bound to pass to the limit. The ratio $r$ can tend to zero or one, or oscillate in the interval.

Take any eventual family of derivative zeros $z_\varepsilon$ in $(0,1-q^2)$. Even-order derivatives are strictly negative throughout this interval, so the existence of a zero forces $k$ to be odd. The leading scale gives $z_\varepsilon\to0$. The equality $P_\varepsilon(z_\varepsilon)=I_\varepsilon(z_\varepsilon)$ yields
$$
\frac{2(1-z_\varepsilon)^{-(k+1)}-NP_\varepsilon(z_\varepsilon)}{pq}
\longrightarrow 2(k+3).
$$
The correction retains the actual evaluation depth and pole term at the zero. [First correction to the pole balance](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanVaryingEndpointThresholdCorrection.pole_balance_first_correction)

**The next coefficient of the zero-depth integral.** Take upper depths $1,1-p^2,1-q^2$, where $q\to0$ and eventually $0<p<q$. Fix a natural order $k$ and put $n=k+3$ and $N=pq(p+q)$. At evaluation depth $x=0$, write $A(u)=[(u^2+p^2)(u^2+q^2)]^{-1}$ and $r(u)=(1+u^2)^{-1}$. The resolvent integral is $I(0)=(4/\pi)\int_0^\infty A(u)r(u)^n\,du$.

The half-line mass of $A$ is $\pi/(2N)$. The substitution $u=pq/v$ gives the mass of $u^2A(u)$ as $\pi/[2(p+q)]$. With $H_n(u)=\sum_{j=1}^n(n+1-j)r(u)^j$, the identity $r(u)^n=1-nu^2+u^4H_n(u)$ separates the first two terms exactly. It follows that

$$
\frac{NI(0)-2+2npq}{N}
=\frac4\pi\int_0^\infty u^4A(u)H_n(u)\,du
\longrightarrow
2\sum_{j=0}^{n-1}(n-j)\frac{\binom{2j}{j}}{4^j}.
$$

For every $u>0$, $u^4A(u)$ lies in $[0,1]$ and tends to one. The integrable bound $n(n+1)r/2$ on $H_n$ allows the gap ratio $p/q$ to vary without a limit. Substituting $u^2$ as the integration variable gives the moment of $r^{j+1}$ as $\tfrac12 B(\tfrac12,j+\tfrac12)=(\pi/2)\binom{2j}{j}/4^j$. For $k=0$, the coefficient is $2(3+2/2+3/8)=35/4$. [Beta integral](https://dlmf.nist.gov/5.12.E3) · [Three-node derivation](https://github.com/the-omega-institute/trureturing/issues/39249#issuecomment-7390806305) · [Frozen zero-depth integral theorem](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanZeroDepthResolventCorrection.zero_depth_resolvent_second_correction)

The same factorization extends to any fixed number $L\ge1$ of gaps. Let each $p_i=p_i(\varepsilon)$ tend to zero as $\varepsilon\downarrow0$ and keep $n=k+3$. For $s=u^2$, write $T_{n,L}(s)=\sum_{h=0}^{L-1}(-1)^h\binom{n+h-1}{h}s^h$ and $v=(1+s)^{-1}$. The signed remainder has a positive expansion
$$
(-1)^L\bigl[v^n-T_{n,L}(s)\bigr]
=s^L H_L(v),\qquad
H_L(v)=\sum_{j=0}^{n-1}\binom{n+L-2-j}{L-1}v^{j+1}.
$$
For $L=1$ this is a finite geometric sum. Pascal's identity and $sv=1-v$ give the telescoping sum $sH_{L+1}+H_L=\binom{n+L-1}{L}$, which removes the next Taylor term. Put $A_\varepsilon(u)=\prod_i(u^2+p_i^2)^{-1}$. The factor $s^L$ supplies one $u^2$ to each denominator, giving $0\le u^{2L}A_\varepsilon(u)\le1$. This product tends to one for every $u>0$. Since $H_L(r(u))$ is a positive finite combination of integrable inverse powers, dominated convergence gives
$$
\frac4\pi\int_0^\infty u^{2L}A_\varepsilon(u)H_L(r(u))\,du
\longrightarrow
2\sum_{j=0}^{n-1}\binom{n+L-2-j}{L-1}\frac{\binom{2j}{j}}{4^j}.
$$
For $L=2$ the first binomial coefficient is $n-j$, as above. For $L=3$ and $k=0$ the limit is $63/4$. This zero-depth integral allows repeated gaps and independently varying rates of convergence. Its interpretation as an interpolation remainder requires the distinct-node or confluent conditions of the divided difference in use. [Frozen finite-gap compensation theorem](https://github.com/the-omega-institute/trureturing/blob/f130a87cb8e5ee6630f01e4048962013fce2760b/D5/S3/Analytic/ShiftedXiPoisson/NymanMultipleGapCompensation.lean#L169)

**A uniform quadratic error bound.** Fix $n=k+3$ and $L\ge1$. For a finite real gap vector $p=(p_1,\ldots,p_L)$ and $u>0$, put $Q_p(u)=\prod_i u^2/(u^2+p_i^2)$ and
$$
M(p)=\frac2\pi\int_0^\infty(1-Q_p(u))\,du.
$$
Write $C$ for the limiting coefficient above and $I(p)=(4/\pi)\int_0^\infty Q_p(u)H_L(r(u))\,du$ for the compensated integral at those gaps. Then
$$
0\le 2\binom{n+L-1}{L}M(p)-\bigl(C-I(p)\bigr)
\le 2\binom{n+L}{L+1}\sum_i p_i^2.
$$

The product deficit satisfies $0\le1-Q_p(u)\le\sum_i p_i^2/(u^2+p_i^2)$ and is at least each summand separately. Integrating and rescaling gives $\max_i|p_i|\le M(p)\le\sum_i|p_i|$ and $M(tp)=|t|M(p)$ for all real $t$, including $t=0$. The positive coefficients of $H_L$ and $1-r^{j+1}\le(j+1)(1-r)$ give
$$
0\le H_L(1)-H_L(r(u))
\le\binom{n+L}{L+1}\frac{u^2}{1+u^2}.
$$
Multiplying this by $1-Q_p(u)\le\sum_i p_i^2/u^2$ leaves an integrable bound with half-line moment $\pi/2$. This gives the quadratic error uniformly over gap ratios.

For two nonnegative gaps with $a+b>0$, partial fractions and the inverse-quadratic moments give $M(a,b)=(a^2+ab+b^2)/(a+b)$. At $a=b>0$, the deficit is $2T-T^2$ with $T=a^2/(u^2+a^2)$, which gives $3a/2$. The equal-sum pairs $(a,a)$ and $(3a/2,a/2)$ have masses $3a/2$ and $13a/8$ for $a>0$, so the linear term depends on gap shape. The estimate is for fixed finite $L$ and evaluation depth zero, including repeated or zero gaps. The moving-depth integral and interpolation interpretations carry the separate hypotheses given below. [Quadratic error bound](https://github.com/the-omega-institute/trureturing/blob/7cc822c84707ba61bea4c873697d27547290cc85/D5/S3/Analytic/ShiftedXiPoisson/NymanQuantitativeGapError.lean#L469) · [Mass bounds and scaling](https://github.com/the-omega-institute/trureturing/blob/7cc822c84707ba61bea4c873697d27547290cc85/D5/S3/Analytic/ShiftedXiPoisson/NymanQuantitativeGapError.lean#L493) · [Exact two-gap formula](https://github.com/the-omega-institute/trureturing/blob/7cc822c84707ba61bea4c873697d27547290cc85/D5/S3/Analytic/ShiftedXiPoisson/NymanQuantitativeGapError.lean#L352)

**Exact evaluation of the gap mass.** Put $x_i=p_i^2$ for a family of length $L\ge1$. When the $x_i$ are pairwise distinct, the numerator $\prod_i(s+x_i)-s^L$ has degree at most $L-1$. Its affine residues at $s=-x_i$ give
$$
M(p)=\sum_i\frac{x_i^{L-1}|p_i|}{\prod_{j\ne i}(x_i-x_j)}.
$$
Each residue integrates by the one-gap formula. If one knot is zero, its term is zero, with $x^0=1$ when $L=1$. [Distinct-knot formula](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanExactGapMass.mass_eq_barycentric_sum)

For all gaps equal in magnitude to $|a|$, the geometric sum of the unit-gap defect and the substitution $u=1/v$ reduce the integral to the inverse-quadratic moments. Homogeneity then gives
$$
M(a,\ldots,a)=|a|\sum_{j=0}^{L-1}\frac{\binom{2j}{j}}{4^j}.
$$
[Equal-magnitude formula](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanExactGapMass.mass_eq_equal_gap_sum)

For a pair $a,b$ with $a^2\ne b^2$, let $q$ denote all remaining coordinates. The identity for the two rational factors at $s=u^2$ gives the recursion
$$
M(a,b,q)=\frac{a^2M(a,q)-b^2M(b,q)}{a^2-b^2}.
$$
Both smaller masses retain $q$. Permuting the coordinates preserves the original product, so an unequal pair can be chosen whenever the squared gaps are not all equal. Each step reduces the number of gaps, and the equal-magnitude formula supplies the terminal cases. For example, $M(1,2,1)=[M(1,1)-4M(2,1)]/(1-4)=47/18$. These formulas evaluate the first-order coefficient at zero depth. [Pair reduction](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanExactGapMass.mass_eq_reduce_pair)

**A simplex formula that includes coalescing knots.** Put $d=L-1$ and let $w_1,\ldots,w_L$ be the barycentric coordinates on the probability simplex. Use Lebesgue volume $dw$ in the first $d$ coordinates, with total mass $1/d!$. For $f(t)=\max(t,0)^{d+1/2}$ the mass is

$$
M(p)=\int_{\Delta_d} f^{(d)}\!\left(\sum_{i=1}^L w_i p_i^2\right)\,dw.
$$

For $t\ge0$, the derivative is $f^{(d)}(t)=2\Gamma(d+3/2)\sqrt{t}/\sqrt{\pi}$, including at zero. For $Y=\sum_{i=1}^L p_i^2 X_i$, where the $X_i$ are independent rate-one exponentials, the rational product is $Q_p(u)=\mathbb E[e^{-Y/u^2}]$. Integrating $1-Q_p(u)$ gives $M(p)=(2/\sqrt{\pi})\mathbb E[\sqrt Y]$. The radial change of variables separates this moment into a Gamma moment and a simplex average. The squared knots may coincide or vanish. For $L=1$, the simplex integral evaluates at the sole knot and gives $|p_1|$. Multiplying this value of $M(p)$ by $2\binom{n+L-1}{L}$ gives the first-order term at zero depth. [Simplex formula](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanSimplexGapMass.mass_eq_simplex_integral) · [Carl de Boor, *Divided Differences* (2005), equation (52)](https://arxiv.org/pdf/math/0502036v1)

**The quadratic coefficient for arbitrary finite gaps at moving depth.** Fix a nonnegative integer $m$ and a gap count $L\ge1$, and put $a=1-x>0$. For the kernel $G_a(s)=(1+s)^{-2}(a+s)^{-m}$ on $s\ge0$, let $R_j$ be the signed remainder and $C_j(a)=R_j(a,0)$, so that
$$
G_a(s)=\sum_{j<L}(-s)^j C_j(a)+(-s)^L R_L(a,s),
\qquad C_L(a)-R_L(a,s)=sR_{L+1}(a,s).
$$
Write $G_a$ as a positive constant times a finite product of factors $(1+rs)^{-1}$. Adding the factors one at a time gives nonnegative and continuous remainders. [Mixed-rate remainder expansion](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFiniteGapMovingDepth.depth_remainder_expansion)

With $Q_p$ and $M(p)$ as above, write $S=\sum_i p_i^2$ and set
$$
J_L(a)=\frac4\pi\int_0^\infty R_L(a,u^2)\,du,\qquad
I_L(a,p)=\frac4\pi\int_0^\infty Q_p(u)R_L(a,u^2)\,du.
$$
Subtract the actual integral loss $J_L(a)-I_L(a,p)$ from the first-order term $2C_L(a)M(p)$. The resulting $F(a,p)$ satisfies
$$
0\le F(a,p)\le J_{L+1}(a)S,\qquad
\frac{F(a,p)}{S}\longrightarrow J_{L+1}(a_0).
$$
The bound holds for every $a>0$ and every real gap vector. The limit takes $a\to a_0>0$ and each $p_i\to0$, with $S>0$ eventually, along any countably generated filter. Gaps may coincide, vanish, or shrink at arbitrary relative rates. [Quadratic error bound](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFiniteGapMovingDepth.finite_gap_quadratic_bound) · [Quadratic coefficient](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFiniteGapMovingDepth.finite_gap_quadratic_limit)

The remainder recurrence writes $F$ as $(4/\pi)\int_0^\infty u^2(1-Q_p(u))R_{L+1}(a,u^2)\,du$. With $h=S/u^2$, the bounds $h/(1+h)\le 1-Q_p(u)\le h$ put the normalized factor $u^2(1-Q_p(u))/S$ in $[0,1]$ and give its limit as one for each $u>0$. On a compact positive neighborhood of $a_0$, a constant multiple of $(1+u^2)^{-1}$ dominates $R_{L+1}(a,u^2)$. For $m=L=1$ at $a_0=1$, the remainder is $R_2(1,u^2)=3r+2r^2+r^3$, where $r=(1+u^2)^{-1}$. The Beta integrals above give $J_2(1)=35/4$. Applying the integral coefficient to an actual root displacement also requires the corresponding pole balance and a comparison with a truncated root.

**The cubic correction and a quartic error bound.** The difference between the quadratic bound $J_{L+1}(a)S$ and $F(a,p)$ comes from the part of the rational deficit that its squared-gap approximation misses. Put
$$
H_p(u)=S-u^2(1-Q_p(u)),\qquad
K(p)=\frac4\pi\int_0^\infty H_p(u)\,du .
$$
For $u>0$, the two rational bounds above give $0\le H_p(u)\le S^2/(u^2+S)$. The half-line Cauchy integral yields $0\le K(p)\le 2S\sqrt S$, including $S=0$. [Bound for the cubic mass](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicGapDefect.cubicGapMass_bound)

For $G(a,p)=J_{L+1}(a)S-F(a,p)$, the same recurrence gives the sharper estimate
$$
0\le C_{L+1}(a)K(p)-G(a,p)\le J_{L+2}(a)S^2 .
$$
Indeed, $G$ is the integral of $H_p(u)R_{L+1}(a,u^2)$ with prefactor $4/\pi$. Subtracting it from $C_{L+1}(a)K(p)$ replaces the factor $R_{L+1}$ by $u^2R_{L+2}$. The inequality $0\le u^2H_p(u)\le S^2$ gives the quartic bound. It holds at every $a>0$ and for any fixed finite $L\ge1$, with no separation condition on the gaps. [Quartic error bound](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicGapDefect.cubic_quartic_bound)

With the independent rate-one exponentials and the simplex coordinates above, put $Y=\sum_i p_i^2 X_i$, $d=L-1$, and $f_3(t)=\max(t,0)^{d+3/2}$. Then
$$
K(p)=\frac{8}{3\sqrt\pi}\,\mathbb E[Y^{3/2}]
=2\int_{\Delta_d} f_3^{(d)}\!\left(\sum_i w_i p_i^2\right)\,dw .
$$
Since $\mathbb E[Y]=S$, the integrand $H_p(u)$ is the mean of $Y-u^2(1-e^{-Y/u^2})=\int_0^Y(1-e^{-t/u^2})\,dt$. Integrating first over $u>0$ gives $\int_0^Y\sqrt{\pi t}\,dt$. The radial change of variables then gives the simplex formula, with the same coordinate volume and at coincident or zero squared gaps. For equal $S=2$, the pair $(1,1)$ gives $K=5$, while $(\sqrt2,0)$ gives $K=4\sqrt2$. These values follow directly from the rational integrand and distinguish gap shapes that share the same quadratic coefficient. Applying this estimate to a zero still requires a pole balance and a comparison with a root of the balance truncated at the corresponding depth. [Fractional moment](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicGapDefect.cubicGapMass_eq_fractional_moment) · [Simplex formula](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicGapDefect.cubicGapMass_eq_simplex_integral)

**The quartic and quintic corrections.** Keep $L\ge1$, $a>0$ and $m\ge0$, and use the same $R_j$, $C_j$, $J_j$ and $Y=\sum_i p_i^2X_i$. Write $h_k=\mathbb E[Y^k]/k!$, with $h_0=1$. Subtract the first $k$ exponential terms and put
$$
H_k(u)=u^{2k}\mathbb E\!\left[(-1)^k\left(e^{-Y/u^2}
              -\sum_{0\le j<k}\frac{(-Y/u^2)^j}{j!}\right)\right],
\quad
A_k=\frac4\pi\int_0^\infty H_k(u)R_{L+k}(a,u^2)\,du .
$$
Here $H_0=Q_p$, so $A_0=I_L(a,p)$. For $u>0$, $0\le H_k(u)\le h_k$ and $u^2(h_k-H_k(u))=H_{k+1}(u)$. Let $K_k$ be $4/\pi$ times the half-line integral of $h_k-H_k$. At $k\ge1$, Taylor's integral remainder writes this integrand as
$$
\mathbb E\!\left[\frac{1}{(k-1)!}\int_0^Y(Y-t)^{k-1}(1-e^{-t/u^2})\,dt\right].
$$
Integrating first in $u$ gives $\sqrt{\pi t}$, and the remaining integral is a beta integral. At $k=0$, use the half-line deficit formula directly. The identity $C_{L+k}(a)-R_{L+k}(a,u^2)=u^2R_{L+k+1}(a,u^2)$ gives
$$
\begin{aligned}
K_k&=\frac{2}{\Gamma(k+3/2)}\mathbb E[Y^{k+1/2}],\\
A_k&=h_kJ_{L+k}(a)-C_{L+k}(a)K_k+A_{k+1},\\
0&\le A_{k+1}\le h_{k+1}J_{L+k+1}(a).
\end{aligned}
$$
The formulas hold for every nonnegative integer $k$, including zero gaps and coincident squared gaps. [Higher-order integral recurrence](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanHigherGapCorrections.higher_gap_recurrence) · [Euler's beta integral](https://dlmf.nist.gov/5.12.E1)

The error $C_{L+1}(a)K(p)-G(a,p)$ after the cubic correction above is $A_2$. The mixed moment of two distinct exponential coordinates is one, and the second moment of one coordinate is two. Thus $h_2=(S^2+\sum_i p_i^4)/2$. Taking $k=2$ gives
$$
A_2=\frac{S^2+\sum_i p_i^4}{2}J_{L+2}(a)
    -\frac{16}{15\sqrt\pi}C_{L+2}(a)\mathbb E[Y^{5/2}]
    +A_3,\qquad
0\le A_3\le \frac{\mathbb E[Y^3]}6 J_{L+3}(a).
$$
For fixed $a,m,L$, scaling every gap by a real $\lambda$ scales the first two terms by $|\lambda|^4$ and $|\lambda|^5$ and the error bound by $|\lambda|^6$. With $S=2$, $(1,1)$ and $(\sqrt2,0)$ give quartic coefficients $3J_{L+2}(a)$ and $4J_{L+2}(a)$ respectively. An actual root displacement also requires the corresponding pole balance at the same depth and comparison with a root of the truncated balance. [Quartic and quintic corrections](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanHigherGapCorrections.quartic_quintic_correction)

**When the finite-gap series converges.** Let $v=\max_i p_i^2$ and let $b$ be the largest inverse scale among the poles present in the kernel. There are two unit-scale factors and $m$ factors at scale $a$, so $b=1$ for $m=0$ and $b=\max(1,1/a)$ otherwise. In degree order, the term of degree $2k$ is $h_kJ_{L+k}(a)$ and that of degree $2k+1$ is $-C_{L+k}(a)K_k$. The series in this order converges exactly when $bv<1$. In that region it converges absolutely to $I_L(a,p)$, and the nonnegative remainder $A_{k+1}$ has a geometric upper bound.

For $bv<1$, choose $b<d<t$ with $tv<1$. The positive coefficient generating function for the depth kernel gives $C_j(a)\le B d^j$. The exponential moment $M=\mathbb E e^{tY}$ is finite, and $(tY)^k/k!\le e^{tY}$ gives $h_k\le Mt^{-k}$. For $j\ge1$, integral comparison gives $J_j(a)\le2(C_j(a)+C_{j-1}(a))$. The inequalities $0\le h_k-H_k(u)\le h_k$ and $u^2(h_k-H_k(u))=H_{k+1}(u)$ give $K_k\le2(h_k+h_{k+1})$. A constant times $(d/t)^k$ bounds terms of both degrees and the remainder. Summing the recurrence and letting the remainder tend to zero gives the original integral.

For $bv\ge1$, a pole at the largest inverse scale contributes $C_j(a)\ge a^{-m}b^j$. A gap coordinate attaining $v$ gives $Y\ge vX_i$, and the half-integer moment of a unit-rate exponential gives $K_k\ge2v^{k+1/2}$. The odd terms therefore have magnitude at least $2a^{-m}b^L\sqrt v\,(bv)^k$, which stays away from zero even at equality. Zero and repeated gaps are allowed. The conclusion concerns the individual terms in degree order. An application to an actual root still requires the pole balance at the same depth and a truncated-root comparison. [Convergence boundary for the finite-gap series](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFiniteGapSeries.finite_gap_series_convergence)

**Adjacent pairs at the critical radius.** At $bv=1$, group the terms of degrees $2k$ and $2k+1$. The sum of the first $N$ pairs is exactly $A_0-A_N$. The depth list contains two unit rates and $m$ copies of $a^{-1}$. Write $d+1$ for the multiplicity of its maximum $b$ and $g+1$ for the multiplicity of the maximum squared gap $v$. Put $P_D=\prod_{r<b}(1-r/b)^{-1}$ and $P_G=\prod_{r<v}(1-r/v)^{-1}$, taking the products over all entries strictly below the maximum in the respective lists, with multiplicities. Then

$$
\lim_{k\to\infty}\frac{A_k}{k^{d+g}}
=C,\qquad C=\frac{a^{-m}b^L P_D P_G}{\sqrt b\,d!\,g!}>0 .
$$

The paired partial sums have the finite limit $A_0-C$ exactly when $d=g=0$. This requires $m=1$, $0<a<1$, and a unique coordinate attaining the largest squared gap. In every other critical case the paired partial sums tend to $-\infty$. Convergence in degree order still requires $bv<1$.

The depth remainder and the averaged exponential remainder for the gaps follow the same reciprocal-product recurrence. After dividing the lists by their respective maxima, each additional unit rate gives a partial sum of the previous list's remainders plus an order-independent correction. Binomial normalization yields both a pointwise limit and a bound at every order. At $bv=1$, the powers of the two maximal rates leave a factor $b^L$ in the product. A constant times $(1+u^2)^{-1}$ dominates the normalized integrand, and its limiting kernel is $bu^2/(1+bu^2)^2$. The integral of this kernel on the positive half-line, multiplied by $4/\pi$, equals $b^{-1/2}$. The depth and the finite gap vector stay fixed as the number of pairs tends to infinity. [Paired limit at the critical radius](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCriticalPairing.finite_gap_series_critical_pairing)

**Finite-order error of the depth remainder.** In a fixed finite list $D$, let the maximal rate $b>0$ occur $d+1$ times, and suppose every entry of the remaining list $T$ lies in $[0,b)$. Set $H=\prod_{t\in T}(1-t/b)^{-1}$, and let $P(D,j,s)$ be the order-$j$ positive remainder of the reciprocal-product recurrence. One constant $C_D\ge0$ bounds the deficit for every integer $j\ge0$ and real spectral argument $s\ge0$.

$$
0\le H-(1+bs)\frac{P(D,j,s)}{b^j\binom{j+d}{d}}\le\frac{C_D}{j+1}.
$$

When $d=0$, the same deficit is also bounded by $A\rho^j$, with $A\ge0$ and $0<\rho<1$. The constants depend only on the fixed rates and their multiplicities. The bounds include an empty tail, repeated subcritical rates and every permutation of the list.

Scale the maximal rate to one. For a single unit rate, the coefficients of the tail at zero spectral argument admit a geometric bound with ratio strictly below one. Adding a unit rate sums the preceding binomial-weighted deficits through order $j$, together with an order-zero correction in $[0,1]$. Dividing by the binomial weight at the new multiplicity yields the inverse-linear estimate uniformly in the spectral argument. This bounds the depth factor in the paired integral. [Uniform depth remainder estimate](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformDepthDeficit.normalizedRemainder_uniform_deficit)

When $d\ge 1$, the deficit has a signed first correction. Put $\mu_D=\sum_{t\in T}(t/b)/(1-t/b)$ and $q_D=bs/(1+bs)$. The same range of $j$ and $s$ admits one constant $C$ such that

$$
\left|H-(1+bs)\frac{P(D,j,s)}{b^j\binom{j+d}{d}}-H(\mu_D+q_D)\frac{d}{j+d}\right|
\le \frac{C}{(j+1)^2}.
$$

The omitted zero-spectral tails have total mass $H(1+\mu_D)$ when summed over all starting orders. Summing the coefficients at $s$ and including the order-zero boundary for the second maximal rate leaves $H(\mu_D+q_D)$. Further prefix sums raise the binomial degree, and the ratio of adjacent binomial weights is $d/(j+d)$. With an empty tail and two maximal rates the formula is exact at every order. In the paired integral the depth term therefore enters with a minus sign in the normalized remainder, using $s=u^2$ and $j=n+k+1$. [Signed depth remainder estimate](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanSignedDepthDeficit.normalizedRemainder_signed_deficit)

**When the radius moves with the truncation order.** Write $A_k(a,p)$ to display the depth and gap parameters. Keep $a>0$ fixed and multiply every gap by $c>0$. For every $k\ge 0$,

$$
\min(1,c^{-1})(c^2)^k A_k(a,p)
\ \le\ A_k(a,cp)\ \le\
\max(1,c^{-1})(c^2)^k A_k(a,p).
$$

Set $s=u^2$. The depth remainder $R_j(a,s)$ decreases in $s$, and $sR_j(a,s)$ increases in $s$ for $j\ge1$. Substituting $cu$ for $u$ in the integral multiplies the gap remainder by exactly $(c^2)^k$. Bounding the new depth remainder by these two monotonicities and including the substitution factor $c$ gives comparison factors independent of order. At the original integration argument, monotonicity of the gap remainder tightens one of these factors to $1$. The comparison allows zero gaps and applies away from criticality as well. [Two-sided remainder bounds under common dilation](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanMovingRadius.higherRemainderMass_dilate_bounds)

If the baseline $p$ is critical with $bv=1$ and $c_k\to1$, then $c_k$ is eventually positive and both comparison factors tend to $1$. The normalized remainder again tends to $C$. [Normalized limit at a moving critical radius](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanMovingRadius.higherRemainderMass_moving_critical_limit)

$$
\lim_{k\to\infty}
\frac{A_k(a,c_k p)}{(c_k^2)^k k^{d+g}}=C .
$$

It follows by exponentiation that if $2k\log c_k+(d+g)\log k\to x\in\mathbb R$, the unnormalized remainder tends to $Ce^x$. The common dilation preserves the multiplicity of the largest squared gap. A change in relative gaps can split that maximum and requires a separate estimate.

**When two largest gaps split.** Keep the depth fixed and take exactly two gap coordinates. At a positive cutoff order $k$, let their squares be $v e^{\alpha/k}$ and $v e^{\beta/k}$, where $bv=1$ and $\alpha,\beta$ are fixed real numbers. Take $p_k$ to be their positive square roots. Write $C_{\mathrm{tie}}$ for the preceding constant at the double maximum $(v,v)$, so that $L=2$, $g=1$, and $P_G=1$. Then

$$
\lim_{k\to\infty}\frac{A_k(a,p_k)}{k^{d+1}}
=C_{\mathrm{tie}}\int_0^1 e^{x\alpha+(1-x)\beta}\,dx .
$$

The factor is $e^\alpha$ when $\alpha=\beta$, and $(e^\alpha-e^\beta)/(\alpha-\beta)$ otherwise. For distinct rates $r,t$, the gap remainder at spectral argument $s=u^{-2}$ is the divided difference of $z^{k+1}/(1+sz)$ at $r,t$. On both moving rates, the bound $|z(1+sv)/(1+sz)-v|\le |z-v|$ holds for every $s\ge0$. After extracting $v^k$ and using $k(r-t)\to v(\alpha-\beta)$, this gives an error tending to zero relative to the fixed double-root remainder, uniformly in $s$. The nonnegative depth remainder preserves this comparison under integration. Equal parameters use the common dilation above. [Critical limit for two splitting gaps](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanTwoGapSplitting.twoGapSplitting_critical_limit)

**When the remaining gaps stay fixed.** Retain the two moving rates above and append $N$ fixed squared gap rates $q_i^2<v$. The same limit holds with $L=N+2$, $g=1$, and $P_G=\prod_i(1-q_i^2/v)^{-1}$ in $C_{\mathrm{tie}}$. A moving rate may pass below one of the fixed rates at a finite cutoff.

Divide the rates by $v$. For each fixed order shift $i$, the normalized two-rate remainder at $k-i$ has the same limit as at $k$. The remainders of orders at most $k$, divided by $k+1$, have a common bound. The recurrence for adjoining a fixed rate $r=q_i^2/v$ gives a truncated convolution with weights $r^j$ and an order-zero correction multiplied by $r^k$. The bound dominates the convolution by a summable geometric sequence. Passing the limit through the sum gives the factor $1/(1-r)$. The fixed depth kernel then provides an integrable bound for the mass. This retains the integral factor of the moving pair and gives the stated product for the tail, including repeated or zero tail rates. [Critical limit with fixed smaller gaps](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanTwoGapFixedTail.twoGapSplitting_fixedTail_critical_limit)

For $m=0$, $a=1$, one fixed rate $q_0^2=99/100$, and $\alpha=\beta=-1$, the limit is $A_k/k^2\to100/e$. If a third squared gap stays at $v$ and both exponents are zero, the fixed-gap theorem gives a positive limit after division by $k^{d+2}$.

**When three maximal gaps split on the truncation scale.** At the same critical radius $bv=1$, take three squared gaps $v e^{\alpha/k}$, $v e^{\beta/k}$, and $v e^{\gamma/k}$ with fixed real exponents. The gap vector $p_k$ contains their positive square roots followed by the $N$ fixed gaps $q_i$, each satisfying $q_i^2<v$. Use the earlier fixed-gap constant $C_{\mathrm{tie}}$ with $L=N+3$, $g=2$, and $P_G=\prod_i(1-q_i^2/v)^{-1}$. Then
$$
\lim_{k\to\infty}\frac{A_k(a,p_k)}{k^{d+2}}
= C_{\mathrm{tie}}\, 2\int_{\substack{x,y\ge0\\x+y\le1}}
e^{x\alpha+y\beta+(1-x-y)\gamma}\,dx\,dy .
$$

At zero spectral argument, the remainder recurrence gives a homogeneous sum over the triangular lattice. Dividing by $k^2$ turns the lattice sum into the triangle integral in the limit. For any nonnegative spectral argument and remainder order at most $k$, the remainder differs from the homogeneous sum times a one-rate reciprocal factor by a boundary term bounded linearly in the order. Each fixed tail rate then contributes its geometric series factor. The factor $2$ normalizes the coordinate triangle of area $1/2$ to a probability measure. When all three exponents equal $t$, the integral factor is $e^t$. Fixed tail rates may be zero or repeated. A tail rate approaching $v$ with $k$ requires a separate estimate of the geometric convolution. [Critical limit for three moving gaps with a fixed tail](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanThreeGapSplitting.threeGapSplitting_fixedTail_critical_limit)

**When one additional tail rate varies with the cutoff.** Append a squared gap $v r_k$ to the $N+3$ gaps above, with $0\le r_k<1$ and $k(1-r_k)\to\infty$. Write $A_k^+$ for the mass with this extra gap. Keep the fixed triple-tie constant $C_{\mathrm{tie}}$ for the original $N+3$ gaps. Then
$$
\lim_{k\to\infty}\frac{(1-r_k)A_k^+}{k^{d+2}}
= b C_{\mathrm{tie}}\,2\int_{\substack{x,y\ge0\\x+y\le1}}
e^{x\alpha+y\beta+(1-x-y)\gamma}\,dx\,dy .
$$
Before adjoining the extra rate, the difference between adjacent remainder orders is at most a constant times $k+1$ at every nonnegative spectral argument and each order $j<k$. After normalization, shifting the order back by $j$ therefore costs at most a constant times $j/(k+1)$. The weights $(1-r_k)r_k^j$ have first moment $r_k/(1-r_k)$, and the terminal mass is at most $1/[k(1-r_k)]$. Both errors vanish, while the extra gap supplies a factor of $b$ in the depth pairing. For example, take $r_k=1-k^{-1/2}$ for $k\ge1$ and $r_0=0$. A finite limit of $k(1-r_k)$ gives the four-rate regime below. [Critical limit with a moving tail rate](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanApproachingTail.threeGapSplitting_approachingTail_critical_limit)

**Four rates on the inverse-cutoff scale.** Take the same extra squared gap $v r_k$ and mass $A_k^+$ with $0\le r_k\le1$ and $k(1-r_k)\to\lambda\ge0$. Write $T=\{(x_1,x_2,x_3):x_i\ge0,\;x_1+x_2+x_3\le1\}$ and $x_4=1-x_1-x_2-x_3$. Then
$$
\lim_{k\to\infty}\frac{A_k^+}{k^{d+3}}
=\frac{b C_{\mathrm{tie}}}{3}\,6\int_T
e^{x_1\alpha+x_2\beta+x_3\gamma-x_4\lambda}\,dx_1\,dx_2\,dx_3 .
$$
The fourth rate has $r_k-e^{-\lambda/k}=o(1/k)$. Both rates belong to $[0,1]$, so for $j\le k$ the difference between their $j$th powers is at most $k|r_k-e^{-\lambda/k}|$. This controls the replacement throughout the lattice sum. The four counts summing to $k$ give a three-dimensional grid, and the coordinate volume $1/6$ accounts for the factor $6$. The new depth factor is $b$, and the four-way tie introduces $3!$ in place of $2!$ in the prefactor. The result allows equal exponents and any index with $r_k=1$. In particular, if $r_k=1$ and the three original exponents are zero, the limit is $b C_{\mathrm{tie}}/3$. [Critical limit with a fourth gap on the inverse-cutoff scale](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFiniteScaleTail.threeGapSplitting_finiteScaleTail_critical_limit)

**How the two coefficients meet.** Keep the original three exponents fixed. Let $T_3(\eta)$ be the normalized triangle average for $(\alpha,\beta,\eta)$ and $T_4(\delta)$ the normalized tetrahedral average for $(\alpha,\beta,\gamma,\delta)$. Integrating in the third tetrahedral coordinate, from $0$ to $1-x_1-x_2$, gives

$$
\frac{\gamma-\delta}{3}\,T_4(\delta)=T_3(\gamma)-T_3(\delta).
$$

The factor $\gamma-\delta$ comes from differentiating the exponential along that interval. The two endpoints give the two triangle integrands. This form also holds at $\delta=\gamma$. It is the divided-difference recursion for the exponential under the Genocchi–Hermite simplex formula. [Carl de Boor, *Divided Differences* (2005), equation (52)](https://arxiv.org/pdf/math/0502036v1#page=19)[^nyman-de-boor-2005]

With $\delta=-\lambda$, the term $T_3(-\lambda)$ tends to zero by dominated convergence since $x_1+x_2=1$ has area zero. The factor $\lambda/(\lambda+\gamma)$ tends to one, so $\lambda T_4(-\lambda)/3\to T_3(\gamma)$. [Endpoint limit of the simplex average](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanSimplexEndpoint.tetrahedronAverage_endpoint_limit)

For every real $\lambda\ge0$ the endpoint error satisfies

$$
\left|\frac{\lambda T_4(-\lambda)}3-T_3(\gamma)\right|
\le \frac{C_e}{1+\lambda},\qquad
C_e=4e^{|\alpha|+|\beta|}+2|\gamma|e^{|\alpha|+|\beta|+|\gamma|}.
$$

The multiplicative identity writes the signed difference as $-T_3(-\lambda)-\gamma T_4(-\lambda)/3$, including $\lambda+\gamma=0$. In each integral the factor $e^{-\lambda s}$ integrates along a slack interval of length at most one. Its integral is at most $2/(1+\lambda)$. Bounds on the remaining exponents give the constant above. [Uniform endpoint rate](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanSimplexEndpointRate.tetrahedronAverage_endpoint_rate)

The endpoint error also has a signed first correction. Write
$E(\lambda)=\lambda T_4(-\lambda)/3-T_3(\gamma)$ and
$L(\alpha,\beta)=\int_0^1 e^{t\alpha+(1-t)\beta}\,dt$. For each fixed real triple of face exponents there is one $C_2\ge0$ such that for all real $\lambda\ge0$,
$$
\left|E(\lambda)+\frac{2L(\alpha,\beta)+\gamma T_3(\gamma)}{1+\lambda}\right|
\le\frac{C_2}{(1+\lambda)^2}.
$$
Integrating one coordinate of the triangle gives $(\beta+\lambda)T_3(-\lambda)/2=L(\alpha,\beta)-L(\alpha,-\lambda)$. Together with the tetrahedral identity this determines the correction, and the same slack-interval bound controls the remaining segment integral. The two multiplicative identities include $\beta+\lambda=0$ and $\gamma+\lambda=0$. If all three fixed exponents vanish, then $L=T_3(0)=1$ and the signed correction is $-2/(1+\lambda)$. [Signed first correction](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanSimplexEndpointRate.tetrahedronAverage_endpoint_second_order)

**Hand derivation.** Multiplying the finite-scale mass normalization $A_k^+/k^{d+3}$ by $k(1-r_k)$ gives the divergent-scale normalization $(1-r_k)A_k^+/k^{d+2}$. At each fixed $\lambda$ this gives the coefficient $bC_{\mathrm{tie}}\lambda T_4(-\lambda)/3$, which tends to $bC_{\mathrm{tie}}T_3(\gamma)$. Here the cutoff limit is taken at each fixed $\lambda$ before sending $\lambda$ to infinity.

**A cutoff-uniform lattice bound.** Fix the three face exponents $\alpha,\beta,\gamma$. For an integer $k\ge1$ and $0\le r\le1$, put $\lambda=k(1-r)$ and write

$$
H_k(r)=\frac1{k^3}\sum_{n_1+n_2+n_3+n_4=k}
r^{n_4}\exp\!\left(\frac{\alpha n_1+\beta n_2+\gamma n_3}{k}\right),
$$

where the counts are nonnegative integers and $0^0=1$. With the tetrahedral probability average $T_4$ above, there is a constant $C\ge0$ depending only on the three fixed exponents such that

$$
(1+\lambda)\left|H_k(r)-\frac{T_4(-\lambda)}6\right|\le\frac Ck
$$

for every such $k$ and $r$. [Uniform fourth-gap lattice error](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformFourthGap.fourthGap_uniform_lattice_error)

Let $z=(e^{\alpha/k},e^{\beta/k},e^{\gamma/k},r)$ and write $Z=\sum_i z_i x_i$ on the tetrahedron. The $k$th moment of a weighted sum of four independent rate-one exponentials is $k!$ times the unnormalized lattice sum. Separating the Gamma radial variable from the uniform simplex gives the same moment as $(k+3)!\int_T Z^k\,dx$. This identifies the original lattice sum with the affine-power integral, including coincident weights and $r=0$. [Carl de Boor, *Divided Differences* (2005), equation (52)](https://arxiv.org/pdf/math/0502036v1#page=19)[^nyman-de-boor-2005]

In the pointwise comparison put $t=\lambda x_4$ and $u=Z-1$. The fourth weight contributes exactly $-t/k$ to $u$. The difference-of-powers bound keeps the decay from the largest base and gives an error bounded by a constant times $e^{-t/2}/k$ for large $k$. The endpoint estimate controls its integral on the scale $1/(1+\lambda)$, and the factorial prefactor contributes a further error of the same order. The lattice estimate is for the zero spectral argument before the depth integral.

**The signed lattice correction across the full fourth-gap range.** For the same rates, let $k\ge1$ and take real $0\le\lambda\le k$, with $r=1-\lambda/k$. On the coordinate tetrahedron $T$, put $h=1-x_1-x_2-x_3$ and
$$
A=\alpha x_1+\beta x_2+\gamma x_3-\lambda h,
\qquad B=\tfrac12(\alpha^2x_1+\beta^2x_2+\gamma^2x_3).
$$
Write $I=\int_T e^A\,dx$ and $L=\int_T e^A(6+B-A^2/2)\,dx$. If $P_k$ is the positive remainder at zero spectral argument, a constant $C\ge0$ depending only on $\alpha,\beta,\gamma$ satisfies
$$
(1+\lambda)\left|\frac{P_k}{k^3}-I-\frac{L}{k}\right|\le\frac{C}{k^2}.
$$
With $Z=x_1e^{\alpha/k}+x_2e^{\beta/k}+x_3e^{\gamma/k}+hr$ and $N_k=(k+1)(k+2)(k+3)/k^3$, the same constant satisfies
$$
(1+\lambda)\int_T
\left|N_kZ^k-e^A\left(1+\frac{6+B-A^2/2}{k}\right)\right|\,dx
\le\frac{C}{k^2}.
$$
The first integral $I$ equals $T_4(-\lambda)/6$. Comparing $Z$ with $e^{A/k}$ gives the correction $B-A^2/2$ after taking the $k$th power, with the exponential decay in $\lambda h$ retained by a common upper bound on the two bases. The normalization gives $6/k$. Half the decay absorbs the polynomial in $\lambda h$ and the other half integrates to at most a constant times $(1+\lambda)^{-1}$. The exact simplex identity and the integral triangle inequality give the scalar bound. [Uniform signed lattice correction](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformFourthGapSignedCorrection.fourthGap_uniform_lattice_signed_correction)

For zero face exponents, integrate against the slack density $(1-h)^2/2$ and use $P_k=\binom{k+3}{3}$ and $P_k=\binom{k+2}{2}$ at the respective endpoints. The residual $E_k(\lambda)=P_k/k^3-I-L/k$ is then
$$
E_k(0)=\frac{11}{6k^2}+\frac1{k^3},\qquad E_k(k)=\frac3{k^3}-e^{-k}\left(\frac1{2k^2}+\frac2{k^3}\right).
$$
Thus $k^2(1+\lambda)E_k(\lambda)$ tends to $11/6$ at $\lambda=0$ and $3$ at $\lambda=k$.

**Lattice correction at two independent scales.** Add a second linear rate to obtain $[1-\lambda/k,e^{\alpha/k},e^{\beta/k},e^{\gamma/k},1-\rho/k]$, where $k\ge1$ and $0\le\lambda,\rho\le k$. On the coordinate four-simplex $T_4^{\mathrm{coord}}$, use barycentric coordinates $h_1,h_2,x,y,z$ with $h_1,h_2$ assigned to the two linear rates and $z$ determined by their total sum being one. Write $Z$ for the barycentric weighted sum of the rates, $A=\alpha x+\beta y+\gamma z-\lambda h_1-\rho h_2$, and $Q=(\alpha^2x+\beta^2y+\gamma^2z-A^2)/2$.

Let $P_k$ be the order-$k$ positive remainder of the five rates at zero spectral argument. Set $I=\int_{T_4^{\mathrm{coord}}}e^A$, $L=\int_{T_4^{\mathrm{coord}}}e^A(10+Q)$, and $N_k=(k+1)(k+2)(k+3)(k+4)/k^4$. Write $R=N_kZ^k-e^A(1+(10+Q)/k)$ and $W=e^{-(\lambda h_1+
ho h_2)/2}$. All integrals use coordinate volume. A constant $C\ge0$ depending only on the three fixed exponents satisfies

$$
\left|P_k/k^4-I-L/k\right| \le
\int_{T_4^{\mathrm{coord}}}|R| \le \frac C{k^2}\int_{T_4^{\mathrm{coord}}}W
\le \frac{16C}{k^2(1+\lambda)(1+\rho)}.
$$

The pointwise estimate combines the two linear rates through an effective scale and retains $e^{-\lambda h_1/2}e^{-\rho h_2/2}$. Integrating over the coordinate unit box that contains the simplex gives the two separate denominator factors. The bound includes simultaneous zero or unit rates and coincident rates. It applies at zero spectral argument before depth integration. [Two-scale signed lattice correction](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanTwoScaleSignedLatticeCorrection.twoScale_signed_lattice_correction)

**The full-scale signed correction for tails of fixed length.** Use the same $I,L$. Removing $e^{\alpha/k}$ leaves three rates and the triangle integral in coordinate area

$$
F=\int_{x,y\ge0,\,x+y\le1}e^{\beta x+\gamma y-\lambda(1-x-y)}\,dx\,dy.
$$

Fix the three face exponents, a list length $\ell$, and a margin $\delta>0$. Let $T$ be any length-$\ell$ list of tail rates with $0\le t\le1-\delta$. The four moving rates retain the original $k$. Write $P_j^T(s)$ for the order-$j$ positive remainder after prepending $T$ to these four rates, and set

$$
\begin{aligned}
M_T&=\prod_{t\in T}(1-t)^{-1},\\
\mu_T&=\sum_{t\in T}\frac{t}{1-t},\\
H&=\alpha I+F,\\
q&=\frac{s}{1+s}.
\end{aligned}
$$

One constant $C\ge0$ depends only on the three face exponents, $\ell$, and $\delta$. For every such $T$, integers $k\ge1$ and $0\le i\le k$, and real $0\le\lambda\le k$ and $s\ge0$,

$$
(1+\lambda)\left|\frac{(1+s)P^T_{k-i}(s)}{k^3}
-M_T\left[I+\frac{L-(q+i+\mu_T)H}{k}\right]\right|\le \frac{C(1+i)^2}{k^2}.
$$

The empty tail with $i=0$ gives the [uniform signed spectral correction](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformFourthGapSpectralCorrection.fourthGap_uniform_spectral_signed_correction) for the four moving rates. The shift contributes $-iH/k$. For each added tail rate $t$, the recurrence multiplies the comparison by the geometric mass $(1-t)^{-1}$ and includes the mean $t/(1-t)$ in the first-order correction. The bound $M_T\le\delta^{-\ell}$ lets the induction on length control the error constant before choosing the list. At $i=k$, the remainder is the order-zero reciprocal product. The bound applies to the gap remainder before the depth integral and allows zero and repeated tail rates. A nonempty tail requires $\delta\le1$. An empty tail allows any $\delta>0$. [Full-scale correction with fixed-length tails](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformFourthGapFixedTailCorrection.fourthGap_uniform_fixed_tail_signed_correction)

Omitting the first-order term gives a weighted error of order $O((1+i)/k)$ around the leading term $M_T I$. This uses the uniform bounds on $(1+\lambda)|L|$ and $(1+\lambda)|H|$ and the inequality $1+i\le 2k$. With an empty tail and zero shift this gives the leading-order estimate for four rates. [Uniform spectral estimate](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFourthGapSpectralTransfer.fourthGap_uniform_spectral_error) · [Uniform estimate with a fixed tail](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFourthGapFixedTail.fourthGap_uniform_fixedTail_error)

The zero-spectrum lattice sum has a signed correction throughout $0\le r<1$. Fix the face exponents $\alpha,\beta,\gamma$. Write $L(a,b)=\int_0^1 e^{ta+(1-t)b}\,dt$ and set
$$
A=\tfrac12 T_3(\gamma),\qquad
S=L(\alpha,\beta)+L(\beta,\gamma)+L(\gamma,\alpha),\qquad
D=L(\alpha,\beta)+\gamma A .
$$
There is a constant $C\ge0$ depending only on the exponents such that for every integer $k\ge1$ and $0\le r<1$,
$$
\left|\lambda H_k(r)-A-\frac{S/2-rD/(1-r)}{k}\right|
\le \frac{C}{k^2(1-r)^2},\qquad \lambda=k(1-r).
$$
The fourth count $j$ leaves a triangle of side $1-j/k$. The three edge integrals of the unit triangle give the half-weight sum $S/2$. Replacing the edge integrals on the slice by their unit-triangle values contributes to the remainder. The derivative at side length one of the exponential integral over the triangle is $D$. Under the geometric weights $(1-r)r^j$, the expected value of $j$ is $r/(1-r)$, which gives the signed shift. Keeping the factor $1-r$ in the second moment gives the inverse-square bound in $\lambda$. The estimate includes $r=0$ and coincident exponents. At $\alpha=\beta=\gamma=0$ the coefficient is $3/2-r/(1-r)$. [Signed cutoff correction of the lattice sum](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFourthGapLatticeCorrection.fourthGap_lattice_first_correction)

For $\lambda>0$, the continuous expansion gives $\lambda T_4(-\lambda)/6=A-D/\lambda+O(\lambda^{-2})$. Combining the two expansions gives
$$
\lambda\bigl(H_k(r)-T_4(-\lambda)/6\bigr)=\frac{S/2+D}{k}+O(\lambda^{-2}),
$$
with an error constant depending only on the exponents. On each fixed interval $0\le r\le R<1$ this is an inverse-square cutoff error. For moving rates, the bound gives an error smaller than $1/k$ when $\lambda/\sqrt{k}\to\infty$. The spectral, fixed-tail and depth terms still enter the integrated mass.

Let $R_k(r,s)$ be the order-$k$ positive remainder of the four rates $r,e^{\alpha/k},e^{\beta/k},e^{\gamma/k}$ at spectral argument $s\ge0$. Then $R_k(r,0)/k^3=H_k(r)$. When $r<1$, the triangle and segment integrals give the signed coefficient in the endpoint normalization. With the same $A,S,D,L,\lambda$, write $q=s/(1+s)$. For all integers $k\ge1$, $0\le r<1$, and $s\ge0$, one constant depending only on the three exponents gives

$$
\left|\frac{(1-r)(1+s)}{k^2}R_k(r,s)
 - A-\frac{S/2-rD/(1-r)-q\bigl(\alpha A+L(\beta,\gamma)\bigr)}{k}\right|
 \le \frac{C}{\lambda^2}.
$$

Remove $e^{\alpha/k}$ in the exact resolvent recurrence. The remaining three rates have leading normalized value $L(\beta,\gamma)$ at order $k+1$, with error bounded by a constant times $1/\lambda$. This follows from the two-rate divided difference and the first moment of the geometric weights across the shifts. Expanding $e^{\alpha/k}$ supplies the term $\alpha A$. Both terms carry the factor $q$, which stays bounded as $s$ grows. Setting $s=0$ recovers the lattice expansion. [Signed spectral correction](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFourthGapSpectralCorrection.fourthGap_spectral_first_correction)

In the weighted lattice-minus-continuum comparison, the correction becomes $[S/2+D-q(\alpha A+L(\beta,\gamma))]/k$ with the same $O(\lambda^{-2})$ error. At zero face exponents and $r=0$, the correction in the normalized remainder is $(3/2-q)/k$ and the residual is $(1+s)^{-2}/k^2$. The fixed-tail and depth factors remain to be expanded to the same order before identifying the integrated correction.

For the endpoint expansion with a fixed tail, write $B_k=(r,e^{\alpha/k},e^{\beta/k},e^{\gamma/k})$. Use $P(D,n,s)$ for the order-$n$ positive remainder of the list $D$ at spectral argument $s$.

For the signed term, keep the same cutoff and let $T$ be a fixed finite list with entries in $[0,1)$. Its geometric mass is $M=\prod_{t\in T}(1-t)^{-1}$ and its normalized first count moment is $\mu=\sum_{t\in T}t/(1-t)$, with repetitions counted in both expressions. Using the preceding triangular integral and segment integrals, let $H=\alpha A+L(\beta,\gamma)$ and $B=S/2-rD/(1-r)-sH/(1+s)$. For $k\ge1$, $0\le i\le k$, $0\le r<1$, and $s\ge0$,

$$
\left|\frac{(1-r)(1+s)}{k^2}P(T\mathbin{+\!\!+}B_k,k-i,s)
-M\left(A+\frac{B-(i+\mu)H}{k}\right)\right|
\le \frac{C(1+i)^2}{[k(1-r)]^2}.
$$

The same constant $C$ applies throughout this range for fixed $T,\alpha,\beta,\gamma$. [Signed correction with a fixed tail](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanFourthGapFixedTailCorrection.fourthGap_fixed_tail_first_correction)

At $s=1$ the resolvent recurrence gives the forward order increment from the difference between the normalized remainders at $s=0$ and $s=1$. A second order difference bound transfers the increment to all $s\ge0$ and controls the sum back to order $k-i$. Each tail rate multiplies the affine comparison by $(1-t)^{-1}$ and increases its delay by $t/(1-t)$. For example, at zero face exponents and $r=s=i=0$, the tails $(1/2)$ and $(1/4,1/3)$ both give $M=2$. Their first coefficients are $1$ and $4/3$, respectively.

**The finite-cutoff critical mass.** For each integer $k\ge1$ and $r\in[0,1]$, let $A_k^+(r)$ be the mass with moving squared gaps $v e^{\alpha/k}$, $v e^{\beta/k}$, $v e^{\gamma/k}$ and $vr$. Put $\lambda=k(1-r)$ and set $n=N+3$. Fix natural numbers $m,N,d$ and a depth parameter $a>0$. The depth list consists of two unit rates and $m$ copies of $a^{-1}$, with $d+1$ copies of its maximum $b$. The gap scale $v$ satisfies $bv=1$, and the $N$ fixed gap coordinates satisfy $q_j^2<v$. Use the depth product $P_D$ and the fixed gap product $P_G=\prod_j(1-q_j^2/v)^{-1}$. One constant $C\ge0$ depending only on these fixed data and the three face exponents satisfies

$$
\left|
\frac{A_k^+(r)}{k^3\binom{n+k+1+d}{d}} -
\frac{b^{n+1}P_D P_G}{6a^m\sqrt b}\,T_4(-\lambda)
\right|
\le\frac{C}{k(1+\lambda)}.
$$

In the depth integral the two estimates use the same $u>0$, with spectral arguments $u^2$ and $v/u^2$ after scaling the gap rates by $v$. After taking out the spectral denominators, multiply the gap error by the bounded depth factor and the depth error by the weighted gap comparison. The depth order is $n+k+1$, so its uniform deficit is bounded by a constant times $1/k$. The relation $bv=1$ cancels the cutoff-dependent powers, and the common kernel has mass $1/\sqrt b$ with the half-line prefactor $4/\pi$. The inequality includes $r=0$ and $r=1$. The fixed tail products include all repeats and have value one for an empty list. [Uniform bound for the integrated mass](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformCriticalGapMass.critical_mass_uniform_bound)

Write $M_k(r)$ for the normalized mass on the left and put $B=b^{n+1}P_D P_G/(2a^m\sqrt b)$. Multiplying the mass estimate by $\lambda$ bounds the difference from $B\lambda T_4(-\lambda)/3$ by $C/k$. Combining with the endpoint estimate gives

$$
\left|\lambda M_k(r)-BT_3(\gamma)\right|
\le\frac{C}{k}+\frac{BC_e}{1+\lambda}.
$$

The bound holds with the same fixed depth and gap data for all natural $k\ge1$ and real $r\in[0,1]$. If $k(1-r)$ tends to infinity along a sequence, both terms vanish and the scaled mass converges to the triangular coefficient.

Keeping the signed correction in the comparison further gives
$$
\left|\lambda M_k(r)-BT_3(\gamma)
+\frac{B\bigl(2L(\alpha,\beta)+\gamma T_3(\gamma)\bigr)}{1+\lambda}\right|
\le\frac Ck+\frac{BC_2}{(1+\lambda)^2}
$$
under the same fixed depth and gap conditions. If $\lambda\to\infty$ and $(1+\lambda)/k\to0$, multiplication by $1+\lambda$ makes both error terms vanish. The scaled signed error $(1+\lambda)(\lambda M_k(r)-BT_3(\gamma))$ then tends to $-B\bigl(2L(\alpha,\beta)+\gamma T_3(\gamma)\bigr)$. At fixed $r<1$, the first term $C/k$ becomes an order-one error after that multiplication. The signed mass estimate below gives the coefficient at fixed $r$.

**The signed critical mass across the full scale range.** Fix the admissible depth list, the number $N$ of fixed gap coordinates, the three face exponents, and a margin $\delta>0$. Allow any gap vector with $q_i^2/v\le 1-\delta$. Write $\mu_D$ and $\mu_G$ for the geometric count means of the normalized depth and gap tails, counting each repetition. Put $j=n+k+1$, $w=d/(j+d)$, and $c=b^{n+1}/a^m$. Use the same simplex coefficients $I,L,H=\alpha I+F$ as above. One constant $C\ge0$ depends only on these fixed data. For $k\ge1$, $0\le\lambda\le k$, and $r=1-\lambda/k$,

$$
\left|\frac{A_k^+(r)}{k^3\binom{j+d}{d}}
-\frac{cP_DP_G}{\sqrt b}\left[I+\frac{L-(\mu_G+1/4)H}{k}-I(\mu_D+3/4)w\right]\right|
\le\frac{C}{k^2(1+\lambda)} .
$$

The integral of the pointwise absolute error over $u>0$ satisfies the same bound $C/[k^2(1+\lambda)]$. The normalized scalar mass uses $4/\pi$ times the signed integral of the exact normalized density. Compare the exact gap–depth product divided by $k^3\binom{j+d}{d}$ with
$(Z+Bp)p(1-p)$, where $p=(1+bu^2)^{-1}$, $Z=cP_DP_G[I+(L-\mu_GH)/k-I(\mu_D+1)w]$, and $B=cP_DP_G[-H/k+Iw]$.
After factoring the common kernel $p(1-p)$, the gap bounds retain the factor $(1+\lambda)^{-1}$ in both the main term and the correction. The fixed margin bounds the gap mass and mean uniformly. Integrating the kernel gives $\pi/(4\sqrt b)$ and averaging $p$ against it gives $1/4$, with complementary mean $3/4$ for the depth factor. The estimate covers $r=0$ and $r=1$. The depth correction vanishes at $d=0$. [Uniform signed critical mass and integrated absolute error](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanUniformSignedCriticalGapMass.critical_mass_uniform_signed_correction)

**The signed correction to the critical mass.** Keep the same critical mass and fix any gap vector with $q_i^2<v$. The maximal depth rate has multiplicity $d+1$ for $d\ge0$. Let $j=n+k+1$, and let $\mu_D=\sum_{t<b}(t/b)/(1-t/b)$ and $\mu_G=\sum_i(q_i^2/v)/(1-q_i^2/v)$ be the geometric count means of the depth and gap tails, with all repetitions counted. Set $K=b^{n+1}P_D P_G/(a^m\sqrt b)$ and use the triangle integral $A$, edge sum $S$, and the endpoint integrals defining $D$ and $H=\alpha A+L(\beta,\gamma)$. For every integer $k\ge1$ and every $0\le r<1$, one constant $C\ge0$ for the fixed data satisfies

$$
\left|\frac{(1-r)A_k^+(r)}{k^2\binom{j+d}{d}}-K\left[A+\frac{S/2-rD/(1-r)-(\mu_G+1/4)H}{k}-A(\mu_D+3/4)\frac{d}{j+d}\right]\right|
\le\frac{C}{[k(1-r)]^2}.
$$

For the same $u>0$ in both factors, the depth fraction is $bu^2/(1+bu^2)$ and the gap fraction is $(v/u^2)/(1+v/u^2)$. They sum to one because $bv=1$. Write $p=(1+bu^2)^{-1}$. The common kernel is $p-p^2$, and multiplying it by the gap fraction gives $p^2-p^3$. The half-line moment ratio $\int_0^\infty(p^2-p^3)\,du/\int_0^\infty(p-p^2)\,du$ is $1/4$, so the corresponding depth ratio is $3/4$. Multiply the signed estimates before integrating. The two first corrections are $O(1/\lambda)$ and $O(1/k)$, and their product is bounded by a constant times $1/\lambda^2$ since $\lambda\le k$. [Signed critical mass](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanSignedCriticalGapMass.critical_mass_signed_correction) · [Euler’s beta integral](https://dlmf.nist.gov/5.12.E3)

For fixed $r<1$ the error is $O(k^{-2})$. When $r$ varies the estimate uses $\lambda=k(1-r)$, and it controls the error asymptotically if $\lambda\to\infty$. When the maximal depth rate occurs once, $d=0$ and the depth deficit decays geometrically in $j$, so the depth correction vanishes. At $r=1$ the full-scale estimate gives the signed correction.

**Subtracting the first two terms at the actual depth.** Fix $k$ and write $m=k+1$ and $N=pq(p+q)$. Let $q\to0$ with eventually $0<p<q$, and let the evaluation depth $x$ tend to any $x_0<1/2$. For $a=1-x$ and spectral variable $s=u^2$, put
$$
G_a(s)=(1+s)^{-2}(a+s)^{-m},\qquad
D_a=2a^{-m}+ma^{-m-1},\qquad
H_a(s)=\frac{G_a(s)-G_a(0)+sD_a}{s^2}\quad(s>0).
$$
Here $D_a=-G'_a(0)$. Substituting $G_a(u^2)=G_a(0)-u^2D_a+u^4H_a(u^2)$ into $I_\varepsilon(x)$, the half-line integrals of $A$ and $u^2A$ remove the first two terms exactly. This gives
$$
\frac{NI_\varepsilon(x)-2(1-x)^{-m}+2pqD_{1-x}}{N}
=\frac4\pi\int_0^\infty u^4 A(u)H_{1-x}(u^2)\,du
\longrightarrow \frac4\pi\int_0^\infty H_{1-x_0}(u^2)\,du.
$$

For a bound uniform in the moving depth, take $B_m=2^m[6+8m+4m(m+1)]$ for $a\ge1/2$. When $0<s\le1$, Taylor's theorem gives $0\le H_a(s)\le B_m/2$ from $0\le G_a''(s)\le B_m$. When $s\ge1$, the inequality $G_a(s)\le G_a(0)$ gives $H_a(s)\le D_a/s$, with $2D_a\le B_m$. Thus $0\le H_a(u^2)\le B_m/(1+u^2)$. For each $u>0$, $u^4A(u)$ lies in $[0,1]$ and tends to one. Dominated convergence applies for any admissible gap ratio. [The moving-depth integral limit](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanMovingDepthResolventCorrection.moving_depth_integral_limit)

For actual zeros $z_\varepsilon$ at odd order $k$, the leading scale gives $z_\varepsilon\to0$, and the exact balance gives $P_\varepsilon(z_\varepsilon)=I_\varepsilon(z_\varepsilon)$. Set $x=z_\varepsilon$ and replace the integral by the pole term, keeping both subtractions at the actual depth. The limiting integral then gives the finite binomial sum above. This is the second coefficient of the balance evaluated at the zero. [The pole balance at the actual zero](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanMovingDepthResolventCorrection.moving_depth_pole_limit)

Replacing just $D_{1-x}$ by $D_{1-x_0}$ adds $2(D_{1-x_0}-D_{1-x})/(p+q)$ to the quotient. At $x_0$, the derivative of $x\mapsto D_{1-x}$ is $2m(1-x_0)^{-m-1}+m(m+1)(1-x_0)^{-m-2}>0$. The replacement preserves the limit exactly when $x-x_0=o(p+q)$. For example, at $x_0=0$ with $x=\sqrt q$ and $p=q^2$, using the fixed first coefficient makes the quotient tend to negative infinity.

**Where the second correction moves the zero.** Keep the same shrinking gaps and fix an odd order $k$. Put $d=k+2$, $\lambda=N^{1/d}$ and $c=(2m)^{1/d}$. Since $P_\varepsilon(x)$ denotes the pole term before rescaling, write $\widetilde P_\varepsilon(x)=x^dP_\varepsilon(x)$. Keep this pole exactly and retain the first two terms of the integral at the moving depth,
$$
B_\varepsilon(x)=2(1-x)^{-m}-2pqD_{1-x},\qquad
F_\varepsilon(y)=y^dB_\varepsilon(\lambda y)-\widetilde P_\varepsilon(\lambda y).
$$
For all sufficiently small positive $\varepsilon$, $F_\varepsilon$ has exactly one zero $w_\varepsilon$ in $[c/2,3c/2]$. The endpoint values tend to those of $2(y^d-c^d)$, so they have opposite signs. On this interval the limiting derivative $2dy^{d-1}$ is positive and bounded away from zero. The pole is affine in $x$ after rescaling. The derivative of $F_\varepsilon$ is continuous in $p,q,\lambda,y$ near $(0,0,0,y)$, so compactness supplies one positive lower bound on the whole interval. [Unique root of the truncated balance](https://github.com/the-omega-institute/trureturing/blob/a2e6d386f442c0ce110ffbb738c576d8fba75b90/D5/S3/Analytic/ShiftedXiPoisson/NymanTruncatedBalanceDisplacement.lean#L225)

Taking any eventual family of actual zeros $z_\varepsilon\in(0,1-q^2)$ of the $k$th residual derivative for the depths $1,1-p^2,1-q^2$, the displacement from $\lambda w_\varepsilon$ satisfies
$$
\frac{z_\varepsilon-\lambda w_\varepsilon}{\lambda N}
\longrightarrow -\frac{cC_k}{2d},
$$
where $C_k$ is the zero-depth coefficient above. The leading threshold scale gives $z_\varepsilon/\lambda\to c$. The equation for $w_\varepsilon$ gives $w_\varepsilon^d=\widetilde P_\varepsilon(\lambda w_\varepsilon)/B_\varepsilon(\lambda w_\varepsilon)\to 2m$, so $w_\varepsilon\to c$ as well. At $y=z_\varepsilon/\lambda$ the centered correction gives $F_\varepsilon(y)/N\to-c^dC_k$. The mean value theorem gives the difference from $F_\varepsilon(w_\varepsilon)=0$ using a point between the two arguments. The derivative there tends to $2dc^{d-1}$, which yields the displacement. The coefficient $C_k$ is positive, so the actual zero eventually lies below $\lambda w_\varepsilon$. This comparison allows the gap ratio $p/q$ to vary without a limit. [Signed displacement at odd order](https://github.com/the-omega-institute/trureturing/blob/a2e6d386f442c0ce110ffbb738c576d8fba75b90/D5/S3/Analytic/ShiftedXiPoisson/NymanTruncatedBalanceDisplacement.lean#L343)

**The cubic displacement from the quadratic truncation.** Use the same ordered gap paths and the same exact pole. Add the constant, linear and quadratic terms of the centered integral to $B_\varepsilon$. With $a=1-x$, $S=p^2+q^2$, and $M(p,q)$ the first-order gap mass, set
$$
B_{2,\varepsilon}(x)=B_\varepsilon(x)+N[J_2(a)-2C_2(a)M(p,q)+J_3(a)S],
\qquad
F_{2,\varepsilon}(y)=y^dB_{2,\varepsilon}(\lambda y)-\widetilde P_\varepsilon(\lambda y).
$$
For $0<p<q$ and $x\le 1/2$, the integral $I_\varepsilon(x)$ satisfies
$$
0\le C_3(a)K(p,q)-\frac{B_{2,\varepsilon}(x)-NI_\varepsilon(x)}{N}
\le J_4(a)S^2 .
$$
[Quartic error of the quadratic truncation](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicRootDisplacement.quadratic_gap_integral_error)

For $0\le p<q$, partial fractions give $K(p,q)=2(q^5-p^5)/(q^2-p^2)\ge2q^3$. Thus $S^2/K(p,q)\le2q$. Let $z_\varepsilon\in(0,1-q^2)$ be an eventual family of actual zeros of the residual derivative of fixed order $k$. An eligible zero forces $k$ to be odd. The leading scale gives $z_\varepsilon\to0$, and the exact balance at the zero gives $P_\varepsilon(z_\varepsilon)=I_\varepsilon(z_\varepsilon)$. The quartic bound and boundedness of $J_4(a)$ near $a=1$ then give
$$
\frac{B_{2,\varepsilon}(z_\varepsilon)-N P_\varepsilon(z_\varepsilon)}{N K(p,q)}
\longrightarrow C_3(1).
$$
[Cubic imbalance at the actual zero](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicRootDisplacement.cubic_gap_balance_limit)

The depth bounds make the added correction uniformly Lipschitz in $y\in[c/2,3c/2]$ before multiplication by $N$. The corrected balance is therefore eventually strictly increasing on that interval and keeps opposite endpoint signs. The root lies in the open band and is unique on the closed band. The zero $w_{2,\varepsilon}$ converges to $c$ by the signs at fixed points on either side of $c$. The secant of the two-term balance between $w_{2,\varepsilon}$ and $z_\varepsilon/\lambda$ tends to $2dc^{d-1}$, and the added correction changes it by a quantity tending to zero. The rescaled numerator acquires the factor $(z_\varepsilon/\lambda)^d\to c^d$, which gives
$$
\frac{z_\varepsilon-\lambda w_{2,\varepsilon}}{\lambda N K(p,q)}
\longrightarrow \frac{c C_3(1)}{2d}.
$$
At depth $a=1$, the kernel is $(1+s)^{-(m+2)}$, whose signed cubic coefficient is $C_3(1)=\binom{m+4}{3}>0$. Thus the actual zero eventually lies above the quadratic-truncation root in the original coordinate. The comparison applies to the three sampling depths $1,1-p^2,1-q^2$ along any path with $q\to0$ and eventually $0<p<q$, including paths on which $p/q$ has no limit. [Unique quadratic-truncation root](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicRootDisplacement.eventually_unique_quadratic_gap_root) · [Cubic displacement limit](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanCubicRootDisplacement.cubic_gap_root_displacement) · [Upstream Blueprint](https://github.com/the-omega-institute/trureturing/blob/090ab3ae3aa0e1b0279acaa16811ba108acb69b3/Blueprint/D5/S3/Analytic/ShiftedXiPoisson/NymanCubicRootDisplacement.md)

**Root displacement at every fixed truncation order.** For the two ordered gaps $0\le p<q$, the moments in the remainder recurrence have explicit divided differences.

$$
h_j=\frac{q^{2j+2}-p^{2j+2}}{q^2-p^2},\qquad
K_j=2\frac{q^{2j+3}-p^{2j+3}}{q^2-p^2},\qquad j\ge0 .
$$
[Integer moment formula](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanFixedOrderRootDisplacement.pairMoment_formula) · [Half-integer moment formula](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanFixedOrderRootDisplacement.pairHalfIntegerMass_formula)

Induction in the remainder recurrence writes $H_j(u)$ as a divided difference of two rational terms. Taking $u\to\infty$ gives $h_j$. Integrating the two weighted Cauchy tails in the deficit $h_j-H_j(u)$ gives $K_j$. The Cauchy mean value theorem for $x^{2j+3}$ and $x^{2j+2}$ gives $K_j/h_j=(2j+3)\xi/(j+1)$ for some $p<\xi<q$. In particular, $K_j/(q h_j)$ tends to $(2j+3)/(j+1)$ as $p/q\to1$. For every nonnegative integer $m$, positive integer $r$, and $a>0$, this yields

$$
0\le J_{r+2}(a)-\frac{A_r}{h_r}
\le C_{r+2}(a)\frac{(2r+3)q}{r+1}.
$$
[Relative remainder bound](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanFixedOrderRootDisplacement.pairResidual_bound)

Return to the three depths $1,1-p^2,1-q^2$. Fix natural numbers $k$ and $r\ge1$, and put $m=k+1$, $d=k+2$, $N=pq(p+q)$, $\lambda=N^{1/d}$, $c=(2m)^{1/d}$, and $a=1-x$. With the exact pole numerator, set

$$
B_{2r-1,\varepsilon}(x)=B_\varepsilon(x)
   +N\sum_{j<r}\bigl[h_jJ_{j+2}(a)-C_{j+2}(a)K_j\bigr],
\qquad
F_{2r-1,\varepsilon}(y)=y^d B_{2r-1,\varepsilon}(\lambda y)
   -\widetilde P_\varepsilon(\lambda y).
$$

As $\varepsilon\downarrow0$, with $q\to0$ and eventually $0<p<q$, this balance eventually has a root $w^{(r)}_\varepsilon$ in $(c/2,3c/2)$, unique on the closed band. Existence and uniqueness also hold for the empty sum, which gives the earlier two-term approximation. [Fixed-order truncation root](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanFixedOrderRootDisplacement.eventually_unique_higher_truncated_gap_root)

Let $z_\varepsilon$ eventually be a zero of the $k$th residual derivative in $(0,1-q^2)$. Then

$$
\frac{z_\varepsilon-\lambda w^{(r)}_\varepsilon}{\lambda N h_r}
\longrightarrow -\frac{c J_{r+2}(1)}{2d}.
$$
[Fixed-order displacement limit](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanFixedOrderRootDisplacement.higher_gap_root_displacement)

The finite sum is bounded and uniformly Lipschitz in the depth near one, with constants that can depend on the fixed orders. At the actual zero the integral recurrence leaves the error $-N A_r$ at depth $1-z_\varepsilon$. The relative remainder bound gives $A_r/h_r\to J_{r+2}(1)$ there. The secant slope of the truncated balance between $z_\varepsilon/\lambda$ and $w^{(r)}_\varepsilon$ tends to $2dc^{d-1}$. The gap ratio $p/q$ may oscillate. A truncation order varying with $\varepsilon$ requires estimates uniform in that order.

**The fourth-order displacement from the cubic truncation.** At $r=2$, the formula gives $B_{3,\varepsilon}(x)=B_{2,\varepsilon}(x)-N C_3(a)K(p,q)$, where $K(p,q)=K_1$. Denote its unique truncation root by $w_{3,\varepsilon}$. Here $h_2=p^4+p^2q^2+q^4$, and the relative remainder bound is $0\le J_4(a)-A_2/h_2\le (7q/3) C_4(a)$. [Unique cubic-truncation root](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanQuarticRootDisplacement.eventually_unique_cubic_gap_root)

Fix $m$ and take $a\to a_0>0$ and $q\to0$ along any common filter with eventually $0\le p<q$. The coefficient $C_4(a)$ is eventually bounded and $J_4(a)\to J_4(a_0)$, so $A_2/h_2\to J_4(a_0)$. [Normalized fourth-order remainder](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanQuarticRootDisplacement.pairFourthResidual_tendsto)

On the three-node path above, set $a=1-z_\varepsilon$ at an eligible actual zero $z_\varepsilon$. This gives

$$
\frac{z_\varepsilon-\lambda w_{3,\varepsilon}}{\lambda N h_2}
\longrightarrow -\frac{c J_4(1)}{2d}.
$$

Here $J_4(1)>0$ because it is the half-line mass of the positive fourth-order remainder of $(1+s)^{-(m+2)}$. In the original coordinate, the actual zero eventually lies below the cubic-truncation root $\lambda w_{3,\varepsilon}$. [Fourth-order displacement limit](lean:D5/S3/Analytic/ShiftedXiPoisson/GapAsymptotics/NymanQuarticRootDisplacement.quartic_gap_root_displacement)

**The three-node threshold at depth one.** Fix $0<a<1$ and use the depths $t,a,1$ with $0<t<a$. Exactly one first depth makes the quadratic coefficient zero if and only if $a>(3\sqrt5-5)/2$. When $a\le(3\sqrt5-5)/2$, that coefficient is strictly positive at every admissible first depth.

The confluent formula above has just one other node in this case. With $s=\sqrt{1-a}$, the limit is $(3s-1-s^2)/(s^3(1-s)^3)$. The denominator is positive, and the numerator has its only zero on $0<s<1$ at $(3-\sqrt5)/2$. At the threshold the confluent limit vanishes, and the fixed-tail criterion keeps the coefficient strictly positive for distinct admissible nodes. This cutoff applies to grids of three sampling depths whose last depth is one. [Exact three-node threshold](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanThreeTailThreshold.singular_first_depth_iff)

**Prescribing the last depth of an odd grid.** Fix an odd number $M\ge3$ and a last depth $0<b<1$. Let the other $M-1$ positive depths vary below $b$, keeping all nodes distinct. A singular grid exists if and only if $H^{(M-1)}(b)<0$. If this derivative is nonnegative, the degree-$(M-1)$ coefficient of the interpolant is strictly positive on every admissible grid. For a prescribed tail, the confluent criterion above decides whether a singular first node exists. [Interior last-depth criterion](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanOddLastDepth.singular_grid_ending_at_iff)

The derivative $H^{(M)}$ is negative throughout $0<r<1$, so $H^{(M-1)}$ is strictly decreasing. If $H^{(M-1)}(b)\ge0$, the divided-difference mean-value formula gives a nonnegative coefficient for every admissible grid. Move the first depth slightly to the right, keeping it below the second. The new coefficient is still nonnegative, and the fixed-tail secant bound makes the original coefficient strictly positive. If $H^{(M-1)}(b)<0$, continuity gives an interval ending at $b$ on which the derivative is negative. Choose distinct nodes in that interval, keeping $b$ as the last depth. The mean-value formula gives a negative coefficient. Fix the tail of this grid and apply the confluent criterion to obtain a first depth where the coefficient vanishes. [Divided-difference mean-value formula](https://dlmf.nist.gov/3.3.E36)

For $M=3$, the criterion agrees with the three-point classification above. At an interior last depth $b$, $H''(b)$ is strictly negative exactly when $b>15/16$. At $b=15/16$, every admissible distinct grid still has positive coefficient. The endpoint construction below gives existence when the last depth is one.

**The last-depth threshold as the sample count grows.** Write the odd sample count as $M=n+1$, with $n$ positive and even. Let $b_n$ be the unique zero of $H^{(n)}$ in $(0,1)$, where the derivative of order $n$ is strictly decreasing. By the last-depth criterion, a prescribed $b\in(0,1)$ admits a singular grid with the earlier depths free exactly when $b>b_n$. For $b\le b_n$ the leading interpolation coefficient is strictly positive on every admissible grid of distinct positive nodes. Three samples give $b_2=15/16$. When every node except the first is prescribed, use the confluent criterion for a fixed tail. The existence result at the endpoint covers last depth one. [Unique interior zero](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanOddGridAsymptotic.kernel_even_unique_root)

As $n$ tends to infinity through the positive even integers,

$$
b_n=\frac12+\frac{\tfrac58\log n+\tfrac14\log(16\sqrt{2\pi})}{n}
       +o(n^{-1}).
$$

[Last-depth threshold asymptotic](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanOddGridAsymptotic.threshold_asymptotic)

Adding two nodes strictly lowers the threshold. Every positive even $n$ satisfies $1/2<b_{n+2}<b_n$. Thus at $0<b\le1/2$ every admissible odd grid has a strictly positive leading interpolation coefficient. At a fixed depth $1/2<b<1$, the sample counts that admit a singular grid start at some odd number and include every larger odd number. If $b=b_n$, all admissible $(n+1)$-node designs have positive coefficients, and a singular $(n+3)$-node design is possible. The last depth stays fixed while the earlier nodes can vary with the sample count. [Thresholds for successive odd grid sizes](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanOddGridMonotone.threshold_successor_order)

For $0<b<1$, set $F(b)=(1+\sqrt{1-b})^{-2}$, so $H(b)=4b^{-2}-2b^{-1}-F(b)$. Differentiating the positive integral for $F$ gives

$$
\frac{F^{(n)}(b)}{n!}
=\frac{4}{\pi}\int_0^\infty
  \frac{u^2}{(1+u^2)^2(1+u^2-b)^{n+1}}\,du.
$$

Substitute $u=\sqrt{(1-b)x/(1-x)}$. After taking out the factor $(2/\pi)(1-b)^{1/2-n}$, the density is $x^{1/2}(1-x)^{n+1/2}/(1-bx)^2$. For $n\ge2$ and $0<x<1$, it lies between $x^{1/2}(1-x)^{n+1}$ and $x^{1/2}(1-x)^{n-2}$. Both bounding integrals tend to $\Gamma(3/2)$ after multiplication by $n^{3/2}$, and the squeeze holds uniformly over $0<b<1$.

At a fixed depth $b$, the ratio of the pole contribution to the square-root contribution has the exponential factor $((1-b)/b)^n$. At fixed test depths on either side of $1/2$, this factor dominates powers of $n$. Thus $H^{(n)}$ is eventually positive at the left depth and negative at the right depth, giving $b_n\to1/2$. At the zero the two contributions balance, yielding

$$
\frac{(b_n/(1-b_n))^n}{n^{5/2}}\longrightarrow16\sqrt{2\pi}.
$$

Taking logarithms gives $n\log(b_n/(1-b_n))=(5/2)\log n+\log(16\sqrt{2\pi})+o(1)$. The linear coefficient of the log odds at $1/2$ is $4$, so $b_n-1/2=O(\log n/n)$. The quadratic remainder times $n$ tends to zero, yielding the depth expansion. [Euler beta integral](https://dlmf.nist.gov/5.12.E3) · [Gamma ratio](https://dlmf.nist.gov/5.11.E12)

**Singular designs that reach depth one.** For every odd $M\ge3$, some strictly increasing grid of $M$ positive depths ends at $r=1$ and has $D_{\mathrm{tail}}=0$. Start with a singular interior grid and translate it until its last depth reaches one. The new coefficient is negative by strict decrease. Keep all but the first depth fixed and call the first depth $t$. On the interval from zero to its translated value, all pairs of nodes remain distinct. The divided-difference formula writes the coefficient as a sum of the node values divided by products of node gaps. Multiplying by $t^2$ removes the singularity of the first node's value at zero. The extended function is continuous. At zero its value is $4/\prod_{i=1}^{M-1}(-r_i)>0$ because $M-1$ is even, whereas at the translated grid it is negative. A zero occurs at a positive first depth while the last depth stays one. [Lean existence theorem](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointSingularDesign.singular_right_endpoint_exists) · [Divided differences](https://dlmf.nist.gov/3.3.E35)

**Manual derivation.** Subtracting the first depth from every node gives fixed offsets. The original grid is the right endpoint of this translation family. Approaching it from below gives the inverse-square-root amplification rate by the endpoint theorem below. Such a grid exists for each odd multiplicity bound $M\ge3$. The rate measures worst-case errors in the signed readings and signed weights for each fixed array. [Inverse-square-root amplification](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointSamplingStability.translated_endpoint_inverse_norm)

Finite inversion here uses a known multiplicity bound and exact readings. For the actual zeros, the frozen classical Riemann Hypothesis theorem gives their critical-line location. Applying any finite-design criterion requires that the multiplicities lie within the chosen bound. [Critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis)

**Sharp amplification rates for fixed finite grids.** Take any $M\ge2$ and offsets $0=u_0<\cdots<u_{M-1}<1$. Define $b$, $r_i$, $k_i$ and $D(t)$ as above. Keep the offsets fixed and write $A_t w=(C_w(k_i))_i$ for the map from the $M$ real multiplicity weights to the $M$ readings. Give both spaces the maximum norm. At a regular translate, $\|A_t^{-1}\|_{\infty\to\infty}$ is the largest weight error per unit reading error when the reading error may have either sign.

Let $K_t$ interpolate $H$ and let $N_{t,y}$ interpolate the normalized values $y_i/((1+k_i)r_i^2)$, both at the translated depths. Write $L_t(y)=[r^{M-1}]N_{t,y}$. Let $T$ send the original weights to the coefficients of the polynomial $G(r)/r$ defined above. The scaled inverse satisfies
$$
D(t)\,T(A_t^{-1}y)
=L_t(y)(1+rK_t(r))-D(t)rN_{t,y}(r).
$$
Here we write $T(A_t^{-1}y)$ as its polynomial. The coefficient of degree $M$ cancels. If $D(c)=0$, taking the limit along regular admissible translates gives the rank-one map $y\mapsto L_c(y) T^{-1}(1+rK_c(r))$ in operator norm. The direction is nonzero because its polynomial has constant coefficient one. The functional is nonzero because the readings $y_i=(1+k_i)r_i^2 r_i^{M-1}$ give $L_c(y)=1$ at $c$. This limit and the two-sided inverse formula apply to each fixed array with $M\ge 2$ and a singular admissible translate. [Rank-one limit of the scaled sampling inverse](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointSamplingStability.translated_scaled_inverse_limit)

For an odd grid and $0<c<b$, $|t-c|\,\|A_t^{-1}\|_{\infty\to\infty}$ tends to a finite positive constant from both sides. The constant is the norm of the rank-one map divided by $|D'(c)|$. If $D(b)=0$, the largest depth equals one at $b$. Set $s=\sqrt{b-t}$. At the last node $H(1-s^2)=(1-s)^{-2}$, whose derivative at $s=0$ is two. The other depths change by $s^2$ and contribute zero to this derivative. Consequently
$$
\lim_{t\uparrow b}\frac{D(t)-D(b)}{\sqrt{b-t}}
=\frac{2}{\prod_{j<M-1}(u_{M-1}-u_j)}>0.
$$
Thus $\sqrt{b-t}\,\|A_t^{-1}\|_{\infty\to\infty}$ tends to a finite positive constant from the left, given by the norm of the rank-one map divided by this coefficient. The constants are local to the fixed support and offsets. Applying these rates to readings from the actual zeta zeros requires an independently established multiplicity bound. [Interior rate](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointSamplingStability.translated_interior_inverse_norm) · [Square-root coefficient](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointSamplingStability.translated_endpoint_sqrt_slope) · [Endpoint rate](lean:D5/S3/Analytic/ShiftedXiPoisson/NymanEndpointSamplingStability.translated_endpoint_inverse_norm)

**Error amplification in the inverse.** Apply the observation law to nonnegative multiplicity weights. For an integer $n\ge2$, set $\lambda=2/n$ and give both distributions a common mass $1-\lambda$ at $m=1$. Place the remaining mass $\lambda$ at $m=1+J$, where $J$ is binomial with parameters $(n,1/2)$. The first distribution conditions on odd $J$ and the second on even $J$. The binomial identities give $\mathbb E J=n/2$ under each condition, so both distributions have total mass one and first moment two. Their parity parts have disjoint support, giving first-moment weighted distance $2+4/n$. In the generating functions with $z=1-y$, the difference comes from $z(1-z)^n$, so $F^{(1)}(y)-F^{(2)}(y)=\lambda\,2^{1-n}(1-y)y^n$.

Write $I_n=\int_{\mathbb R}(1+u^2)^{-n}\,du$. Substituting $y=r/(1+u^2)$ gives the $G$ difference $\lambda\,2^{1-n}r^n(I_n-rI_{n+1})$. The beta integral gives $I_{n+1}/I_n=1-1/(2n)$. For $\Delta_n(k)=|C^{(1)}(k)-C^{(2)}(k)|$, the unweighted endpoint is exactly

$$
\Delta_n(1)=\frac{8}{n}\,2^{-n}\mathrm B(3/2,n-1/2)
\sim4\sqrt\pi\,2^{-n}n^{-5/2}.
$$

Set $x=n(1-r)$. Using $1+k=2/(1+\sqrt{1-r})$, for $x\in[0,n]$ we get

$$
\frac{\Delta_n(k)}{\Delta_n(1)}
=\frac{(1-x/n)^n[1+(2-1/n)x]}{1+\sqrt{x/n}}
\le (1+2x)e^{-x}\le 2/\sqrt e.
$$

At $x=1/2$ the left side tends to $2/\sqrt e$. Thus the uniform distance of the curves is asymptotic to $8\sqrt{\pi/e}\,2^{-n}n^{-5/2}$. These two abstract weights show that the inverse for general multiplicity weights lacks uniform continuity in the first-moment weighted distance even with total mass and first moment fixed. [Manual derivation and review](https://github.com/the-omega-institute/trureturing-books/issues/4677#issuecomment-7292936519)

A higher moment bound still permits two weight sequences with exponentially close readings. Fix an integer $q\ge2$. Take $n\ge2$ and $\lambda=(2n)^{-q}$, and assign the common mass $1-\lambda$ to multiplicity one. Assign the remaining mass to $n+J$ under the two conditional laws of $J\sim\mathrm{Bin}(n,1/2)$, given even and odd parity of $J$. Both conditional laws have mass one and $\mathbb E J=n/2$. The mixtures therefore have equal first moments, and each has $q$-th moment at most $1-\lambda+\lambda(2n)^q=2-\lambda$. The tails occupy disjoint multiplicities, so the first-moment weighted distance is exactly $3n\lambda$.

The difference of the two conditional generating functions is $2^{1-n}z^n(1-z)^n$. Substituting $z=1-y$ gives the absolute profile difference $\lambda 2^{1-n}[y(1-y)]^n$. The bounds $y(1-y)\le 1/4$ and $y(1-y)\le y$ give a profile gap of at most $\lambda 8^{1-n}y$. In the full-line integral, $y=r/(1+u^2)$ with $0\le r\le1$, so the gap between the integrals is at most $\pi\lambda 8^{1-n}$. Equal first moments cancel the constant term. Multiplying by $1+k\le2$ gives $\|C_w-C_v\|_\infty\le2\pi\lambda 8^{1-n}$. [Frozen witness theorem](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityMomentInstability.bounded_moment_coefficient_instability)

For an error tolerance $\delta$, choose $n$ proportional to $\log(1/\delta)$. The examples give a lower inverse modulus at least of order $(\log(1/\delta))^{1-q}$ and rule out a uniform Hölder inverse of any positive exponent on this class. The first moments agree within each pair, and their common value can vary with $n$. This result concerns abstract multiplicity weights. An application to actual zeros also requires a realization of the multiplicity distributions.

**Logarithmic stability under a joint moment cap.** Fix an integer $q\ge1$. Let $w,v$ be nonnegative weights on the positive multiplicities, with summable $q$-th moments whose sum is at most four. There is a constant $A_q>0$ depending only on $q$ such that, for any $0<\delta<1$, the uniform curve error $\|C_w-C_v\|_\infty\le\delta$ implies
$$
\sum_{m\ge1}m|w_m-v_m|\le \min\{4,A_q[\log(1/\delta)]^{1-q}\}.
$$
The two masses and first moments may differ. For $q=1$ the estimate is a constant bound. For $q\ge2$ it tends to zero as the tolerance decreases. On the smaller class of probability weights with each moment at most two, the parity construction and this upper bound give the same logarithmic order. [Frozen logarithmic stability theorem](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityMomentStability.bounded_moment_coefficient_stability)

Write $f=F_w-F_v$ and $g=G_w-G_v$. The reading at $k=0$ gives $4\pi$ times the difference of first moments. Subtracting this contribution from the curve difference bounds $|g(r)|$ by $2\delta$ at every depth. The first moments sum to at most four, and $0\le F_w(y)\le yS_1(w)$ gives the second bound $|g(r)|\le 4\pi r$. Take the geometric mean of the two bounds and apply Abel composition. Its denominator $r\sqrt{z-r}$ cancels the factor $\sqrt r$ in the geometric mean, leaving the kernel $1/\sqrt{r(z-r)}$ of integral $\pi$. Thus for $0<z\le1$,
$$
\left|\int_0^z f(y)y^{-3/2}\,dy\right|\le\sqrt{8\pi\delta}.
$$

For $z\in[3/4,1]$, average to the left over an interval of length $h$, with $0<h\le1/2$. The sum of the first moments bounds the variation of $f$, so the values on that interval differ from $f(z)$ by at most $4h$. The weight $y^{-3/2}$ is at least one on the interval. The difference of the two primitive values then gives $|f(z)|\le 2\sqrt{8\pi\delta}/h+4h$. For small tolerances, taking $h=\delta^{1/4}$ controls the profile uniformly, including at $z=1$.

The profile difference gives $\sum_{m\ge1}(w_m-v_m)t^m=f(1)-f(1-t)$. The uniform profile bound applies at both points. Truncate after $2N$ terms. On $0\le t\le1/100$ the discarded terms have combined absolute value at most $4(1/100)^{2N+1}$. After an affine change to $[-1,1]$, the Chebyshev endpoint derivative bound controls the coefficients at the original origin. For the first $N$ terms the contribution of truncation remains exponentially small. For small tolerances, choosing $N$ proportional to $\log(1/\delta)$ controls the contribution of the observation error to those terms. The higher moments bound the remaining first-moment weighted distance by $4/(N+1)^{q-1}$. At larger tolerances the first moments bound the full weighted distance by four.

**A moment budget for the actual zero weights.** Fix a Cauchy scale $a\ge0$. For the $j$-th distinct nontrivial zero, write $\gamma_j$ for its signed ordinate and $m_j$ for its analytic multiplicity. Put $W_m=\sum_{j:m_j=m}P_a(\gamma_j)$. For each integer $q\ge1$,

$$
Q_q(W)=\sum_{m\ge1}m^q W_m=\sum_j m_j^q P_a(\gamma_j)<\infty .
$$

On each unit height window $h<|\gamma_j|\le h+1$ with $h=10,11,\ldots$, the total multiplicity from both signs is at most $256\log(h+3)$. The sum of the $q$-th powers in the window is at most the $q$-th power of that total, and $P_a(\gamma_j)\le a/(\pi h^2)$. For fixed $q$, the window bounds are eventually dominated by a constant times the summable sequence $h^{-3/2}$. The portion with $|\gamma_j|\le10$ contains finitely many zeros. Grouping the convergent nonnegative series by analytic multiplicity gives the equality. At scale zero the density $P_0$ vanishes everywhere and so do the moments. [Higher moments of the actual zeros](lean:D5/S3/Analytic/ShiftedXiPoisson/ActualMultiplicityMoments.actual_multiplicity_moment)

For nonnegative comparison weights $v$ with a summable $q$-th moment series, set $B=\max\{1,(Q_q(W)+Q_q(v))/4\}$. Dividing both weight sequences by $B$ makes their joint moment at most four. Suppose the two full observation curves differ by at most $\delta$ uniformly in $k\in[0,1]$, with $0<\delta<B$. The full coefficient is linear in the weights, so the normalized error is at most $\delta/B$. Scaling back to the original weights gives

$$
\sum_{m\ge1}m|W_m-v_m|\le B\min\!\left\{4,\frac{A_q}{(\log(B/\delta))^{q-1}}\right\}.
$$

A shared upper bound on $Q_q(v)$ gives one choice of $B$ for a comparison family. Every positive scale gives positive weight to each zero. Thus changing the positive scale on the same canonical zero set leaves the support of the multiplicity weights fixed. The parity examples in the abstract lower bound have different supports, so varying these positive scales cannot produce that pair. A sharp lower bound within a specified arithmetic comparison family remains open.

**Prescribing the first moment.** For an integer $q\ge2$, take probability weights on the positive integer multiplicities with $q$-th moment at most two. The feasible first moments $s$ form the interval $[1,1+(2^q-1)^{-1}]$. For every positive integer $m$, the secant inequality $m^q\ge1+(2^q-1)(m-1)$ holds and is strict for $m\ge3$. Summing against the weights gives the upper endpoint. Masses $2-s$ and $s-1$ on multiplicities one and two realize every value in the interval. At the lower endpoint all mass lies at multiplicity one. At the upper endpoint the secant inequality must be an equality, so the two-point law is unique there as well. [Feasible interval](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityFixedMean.admissible_mean_iff) · [Endpoint uniqueness](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityFixedMean.admissible_endpoint_unique)

Fix an interior $s$ and put $t=(2^q-1)(s-1)$ and $\tau=\min(t,1-t)/2$. For each integer $n\ge2$, use the parity witnesses above and write $u=(2^q-1)(s_n-1)\in[0,1]$ for their normalized first moment. Keep a fraction $\tau$ of each witness and fill the remaining mass with a common two-point law of normalized first moment $(t-\tau u)/(1-\tau)$. This value lies in $[0,1]$. The mixtures have first moment exactly $s$, are supported on $m\le2n$, and each has $q$-th moment at most $2-(1-t)/2-\tau/(2n)^q$. The common part cancels in the difference of the weights. Their first-moment weighted distance is exactly $3n\tau/(2n)^q$ and their full-curve discrepancy is at most $2\pi\tau/((2n)^q8^{n-1})$. [Instability at a prescribed first moment](lean:D5/S3/Analytic/ShiftedXiPoisson/MultiplicityFixedMean.fixed_mean_coefficient_instability)

For fixed $q,s$ the fraction $\tau$ is positive and independent of $n$, so the upper and lower bounds still give the order $(\log(1/\delta))^{1-q}$ at each interior mean. The inverse modulus is zero within either endpoint class because that class contains a single weight sequence. The result concerns abstract probability weights. Whether actual zeros can realize the witness weights remains open.

[^nyman-de-boor-2005]: Carl de Boor, *Divided Differences*, *Surveys in Approximation Theory* 1 (2005), 46–69. [arXiv:math/0502036v1](https://arxiv.org/abs/math/0502036v1).
