# Sharp Weak-Gap Curvature at a Fixed Cap

The pure-anchor calculation gives the best curvature bound at zero gap weights. With positive total gap weight, collisions incur a singular cost. Its balance with the anchor curvature depends on whether the pure-anchor minimum occurs at the cap with a nonzero slope, at the threshold, or in the interior. [Pure-anchor infimum](appendix-m-nyman-weighted-sampling.md#thm-app-m-nyman-fixed-cap-radial-threshold)

::: {.theorem #thm-app-m-nyman-fixed-cap-weak-gap title="Sharp curvature correction for vanishing gap weights" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FixedCapWeakGap.fixed_cap_weak_gap_asymptotic"}
Fix $0<c<1$ and normalize the anchor weight to one. For each $\varepsilon>0$ close to zero, give the inner and outer gap terms weights $\varepsilon s(\varepsilon)$ and $\varepsilon(1-s(\varepsilon))$, where $s(\varepsilon)\in[0,1]$. Let $Q_c(\varepsilon)$ be the infimum of the normalized cost Hessian over $0<u<v\le1$ and Euclidean unit directions. Here $(u,v)$ are the transformed depths divided by $c$, and the normalized cost is $c^3F(cu,cv)$.

Let $\rho$ be the root in $(0.82224,0.82225)$ of $P(x)=40-76x+53x^2-24x^3$, set $m_*=\min(1,\rho/c)$ and $x=cm_*$, and use
$$
q_c(m)=\frac{8-7cm+6(cm)^2}{2(1-cm)m^5}.
$$

Define the gap coefficient $b$ and the quadratic anchor coefficient $A$ by
$$
b=\frac{x^2-2x+4}{4m_*^2(2-x)(1-x)},
\qquad
A=\frac{30x^2-33x+36}{(1-x)m_*^7}.
$$
The order $n$ and the effective anchor coefficient $a$ satisfy
$$
(n,a)=
\begin{cases}
(1,P(c)/(2(1-c)^2)),& c<\rho,\\
(2,A+c(76-106c+72c^2)/(4(1-c)^2)),& c=\rho,\\
(2,A),& c>\rho .
\end{cases}
$$
Then $a,b>0$. With $k=(3b/(na))^{1/(n+3)}$,
$$
\lim_{\varepsilon\downarrow0}
\frac{Q_c(\varepsilon)-q_c(m_*)}{\varepsilon^{n/(n+3)}}
=\left(1+\frac n3\right)ak^n.
$$
:::

::: proof
On near-minimizing curvature levels, the anchor Hessian keeps the smaller depth away from zero. Its equality case then forces both depths toward $m_*$ and the sum of the unit-direction coordinates toward zero. With $g=(v-u)/2$, multiplying each gap Hessian by $g^3$ gives the same limiting coefficient $b$. A smooth numerator divided by the line's gap yields this coefficient, so the mixture also converges when the share has no limit.

For $c<\rho$, the mean $m=(u+v)/2$ must satisfy $1-m\ge g$, and the inward slope contributes $ag$. At $c=\rho$, the slope vanishes and the radial quadratic term contributes $q_c''(1)g^2/2$ in addition to the half-gap term. At $c>\rho$, the recovery samples fit at mean $m_*$ and require only the half-gap term. At and above the threshold the cleared linear mixed entry vanishes at $x=\rho$, so optimizing the direction preserves the quadratic coefficient.

Putting $g=y\varepsilon^{1/(n+3)}$ reduces the comparison to minimizing $ay^n+b/y^3$ over $y>0$. Multiplying by a positive cube reduces the lower bounds to polynomial inequalities. The trial uses $y=k$ and the unit anti-diagonal direction. Its mean is $m_*$ for $c>\rho$ and $1-g$ for $c\le\rho$. The full proof is checked by the Lean kernel.
:::

The curvature excess has order $\varepsilon^{1/4}$ below the threshold and $\varepsilon^{2/5}$ at or above it. The statement allows either endpoint share and holds at each fixed $c\in(0,1)$. [Joint weak-gap and small-cap curvature](appendix-m-nyman-weighted-sampling.md#thm-app-m-nyman-joint-curvature-limit)

## A Cap That Moves with the Gap Weights

The fixed-cap formula treats the two sides of the threshold separately. When the cap approaches the threshold on the scale of the optimal half-gap, the distance of the unconstrained repeated-depth minimizer from the boundary enters the limiting coefficient.

::: {.theorem #thm-app-m-nyman-moving-cap-weak-gap title="Curvature as the moving cap crosses the radial threshold" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap.moving_cap_weak_gap_asymptotic"}
Let $\rho$ be the unique real root of $P(\rho)=0$, which lies in $(0,1)$. Let $t=\varepsilon^{1/5}\downarrow0$ and suppose $w(t)=(1-\rho/c(t))/t\to w\in\mathbb R$. This implies $c(t)\to\rho$. The anchor weight is one and the two gap weights are $t^5s(t)$ and $t^5(1-s(t))$, where $s(t)$ eventually lies in $[0,1]$. Set $Q(t)=Q_{c(t)}(t^5)$ and use
$$
A=\frac{30\rho^2-33\rho+36}{1-\rho},\qquad
b=\frac{\rho^2-2\rho+4}{4(2-\rho)(1-\rho)},\qquad
D=\frac{\rho(76-106\rho+72\rho^2)}{4(1-\rho)^2}.
$$
Write $x_+=\max(0,x)$. Subtracting the pure-anchor infimum at the same moving cap gives
$$
\lim_{t\downarrow0}
\frac{Q(t)-q_{c(t)}(\min(1,\rho/c(t)))}{t^2}
=\inf_{y>0}\left[Ay^2+\frac b{y^3}
+D\big((y-w)_+^2-(-w)_+^2\big)\right].
$$
:::

::: proof
Write the half-gap as $ty$ and the mean depth as $1-tr$. Feasibility gives $r\ge y$. The unconstrained anchor minimizer corresponds to $r=w(t)$, so the radial comparison uses $r=\max(y,w(t))$ and the pure-anchor baseline uses $r=\max(0,w(t))$. Along near minimizers, completing the square in the anchor Hessian gives a quadratic lower bound in the half-gap. Multiplying the two gap Hessians by the cube of the half-gap gives the same limiting coefficient $b$, even when the share itself has no limit. A uniform comparison of squared positive parts controls all feasible $y$. Using the indicated mean depth and the anti-diagonal unit direction gives the matching limit. The full proof is checked by the Lean kernel.
:::

At $w=0$, the coefficient is the minimum of $(A+D)y^2+b/y^3$. For $w\ge (3b/(2A))^{1/5}$, the minimizer of $Ay^2+b/y^3$ satisfies $y\le w$, so the radial term vanishes there. The limit covers finite $w$ and includes both endpoint shares.

## Caps with Enough Room for the Interior Half-Gap

The finite-offset formula reaches its interior value once the radial minimizer has enough room for the optimal half-gap. The same coefficient applies to some offsets that oscillate or diverge.

::: {.theorem #thm-app-m-nyman-saturated-moving-cap-weak-gap title="Interior curvature for caps approaching the radial threshold" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/SaturatedMovingCapWeakGap.saturated_moving_cap_weak_gap_asymptotic"}
Let $t=\varepsilon^{1/5}\downarrow0$ and $c(t)\to\rho$. Use unit anchor weight and gap weights $t^5s(t)$ and $t^5(1-s(t))$, where $s(t)$ eventually lies in $[0,1]$. Set $Q(t)=Q_{c(t)}(t^5)$, $k=(3b/(2A))^{1/5}$ and $W(t)=(1-\rho/c(t))/t$, with $A,b$ from the finite-offset profile. If for every $r<k$ one has $W(t)>r$ eventually, then $c(t)>\rho$ eventually and
$$
\lim_{t\downarrow0}\frac{Q(t)-q_{c(t)}(\rho/c(t))}{t^2}
=\min_{y>0}\left(Ay^2+\frac b{y^3}\right)=\frac53 Ak^2.
$$
:::

::: proof
At near minimizers the anchor term has a quadratic half-gap lower bound, and the diagonal radial excess is nonnegative. Rescaling the two gap terms gives the pole coefficient $b$. For recovery take half-gap $tk$, mean depth $1-t\max(k,W(t))$ and the anti-diagonal unit direction. The radial displacement in units of $t$ is $(k-W(t))_+$, which tends to zero. The remaining two terms give the interior minimum. The full proof is checked by the Lean kernel.
:::

The offset condition permits approach to $k$ from below. It also covers $c(t)=\rho/(1-\sqrt{t})$ near zero, where $W(t)=1/\sqrt{t}$ diverges. For a convergent offset below $k$, the finite-offset profile keeps its radial term.


## Approaching the Threshold More Slowly from Below

When the cap approaches the threshold from below and the offset is much larger than $\varepsilon^{1/5}$, the radial slope at the boundary governs the anchor curvature excess.

::: {.theorem #thm-app-m-nyman-subcritical-joint-weak-gap title="Joint curvature limit for a cap approaching the threshold from below" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/SubcriticalJointWeakGap.subcritical_joint_weak_gap_asymptotic"}
Let $\varepsilon\downarrow0$. Suppose $c(\varepsilon)\to\rho$ with $c(\varepsilon)<\rho$ eventually. Write $\delta=\rho/c(\varepsilon)-1$ for the positive radial offset and assume $\varepsilon/\delta^5\to0$. Use anchor weight one and gap weights $\varepsilon s(\varepsilon)$ and $\varepsilon(1-s(\varepsilon))$, where $s(\varepsilon)$ eventually lies in $[0,1]$. Let $Q(\varepsilon)$ be the normalized curvature infimum at this cap and these weights. With $b,D$ from the preceding section,
$$
\lim_{\varepsilon\downarrow0}
\frac{Q(\varepsilon)-q_{c(\varepsilon)}(1)}
     {\delta^{3/4}\varepsilon^{1/4}}
=\frac{8D}{3}\left(\frac{3b}{2D}\right)^{1/4}.
$$
:::

::: proof
The mean depth $m$ tends to one along near minimizers. The mean value theorem expresses $(q_c(m)-q_c(1))/(1-m)$ as $-q_c' (x)$ at some $x$ between $m$ and one. Factoring the radial polynomial yields the factor $\delta+1-x\ge\delta$. For $\ell=(\varepsilon/\delta)^{1/4}$, the trial takes half-gap $\ell y$, mean depth $1-\ell y$ and the anti-diagonal unit direction. Then $(1-x)/\delta\to0$, so the radial bound is sharp. The gap terms share the limiting coefficient $b$, and the quadratic anchor term vanishes on the rescaled trial. Minimizing $2Dy+b/y^3$ over $y>0$ gives the asserted coefficient. The full proof is checked by the Lean kernel.
:::

On this scale, the radial slope also determines how far a near-minimizing sample lies from the boundary.

::: {.theorem #thm-app-m-nyman-subcritical-localization title="Localization of Hessian samples below the radial threshold" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/SubcriticalSampleLocalization.subcritical_near_minimizers_localize"}
Use the cap path, weights and condition $\varepsilon/\delta^5\to0$ from [@thm-app-m-nyman-subcritical-joint-weak-gap]. Let $\ell=(\varepsilon/\delta)^{1/4}$ and $k_-=(3b/(2D))^{1/4}$. Take any eventually feasible sample path with depths $0<u<v\le1$ and a Euclidean unit direction, and let $H$ be its normalized directional Hessian. If $(H-Q)/(\delta\ell)\to0$, then
$$
\frac{v-u}{2\ell}\longrightarrow k_-,
\qquad
\frac{1-(u+v)/2}{\ell}\longrightarrow k_-.
$$
:::

::: proof
The radial secant lower bound retains the entire mean deficit. With $y=(v-u)/(2\ell)$ and $r=(1-(u+v)/2)/\ell$, feasibility gives $r\ge y>0$. The limiting comparison for the scaled sample energy consists of the scalar profile $2Dy+b/y^3$ and the nonnegative excess $2D(r-y)$. The value limit and near-minimality force the scalar profile to its minimum and force $r-y\to0$. The full proof is checked by the Lean kernel.
:::

The upper depth therefore satisfies $1-v=o(\ell)$, and the lower depth satisfies $(1-u)/\ell\to2k_-$. When $\delta$ is comparable to $\varepsilon^{1/5}$ and the normalized offset converges, the preceding finite-offset formula applies. For each fixed $c<\rho$, the first section gives the cap-dependent coefficient.

## One Relative Formula for Caps Approaching the Threshold

The normalized offset can move between the three regimes as the cap approaches the threshold. Evaluating the centered scalar profile at the current offset gives a relative asymptotic along the whole path.

::: {.theorem #thm-app-m-nyman-all-path-weak-gap title="Relative weak-gap curvature at the radial threshold" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/AllPathWeakGap.all_path_weak_gap_relative_asymptotic"}
Let $t=\varepsilon^{1/5}\downarrow0$ and $c(t)\to\rho$. Use anchor weight one and gap weights $t^5s(t)$ and $t^5(1-s(t))$ with $s(t)$ eventually in $[0,1]$. Define $Q(t)=Q_{c(t)}(t^5)$ and $W(t)=(1-\rho/c(t))/t$. Let $P_{\mathrm{gap}}(w)$ denote the positive scalar infimum on the right of [@thm-app-m-nyman-moving-cap-weak-gap], evaluated at $w$. Then
$$
\lim_{t\downarrow0}
\frac{Q(t)-q_{c(t)}\bigl(\min(1,\rho/c(t))\bigr)}
     {t^2P_{\mathrm{gap}}(W(t))}=1.
$$
:::

::: proof
The scalar infimum depends continuously on each finite offset and equals the interior value once $w$ reaches the optimal scaled half-gap. When $w=-z^4$ with $z>0$, the substitution $y=x/z$ gives the leading scalar minimum $z^3\min_{x>0}(2Dx+b/x^3)$. Evaluating at the minimizing $x$ bounds the excess by $(A+D)x^2/z^2$. Along any sequence of times tending to zero one can extract a subsequence whose offsets converge in the extended real line. Extend the cap from those times to a path in the same regime. The finite-offset, interior and below-threshold formulas then give the same relative limit in all three cases. The full proof is checked by the Lean kernel.
:::

For example, take $W(t)=-1/\sqrt{t}$ at $t=1/(2n+1)$ for $n=0,1,\ldots$ and $W(t)=1/\sqrt{t}$ at all other positive times. The cap $c(t)=\rho/(1-tW(t))$ tends to $\rho$. Along $1/(2n+1)$ and $1/(2n+2)$ the offsets diverge in opposite directions, and the relative formula applies to the entire path.

The cap must approach $\rho$. A fixed cap $c>\rho$ gives the limit $(c/\rho)^5$ in the same quotient, by the fixed-cap formula. The share restriction keeps both gap weights nonnegative. For instance, at $c=\rho$ the choice $s(t)=-2/t^5$ gives inner weight $-2$, and the directional Hessian along $(1,0)$ is unbounded below as $u\downarrow0$ at $v=1/2$.

## The Optimal Scaled Half-Gap

Let $A,b,D$ be the positive threshold coefficients in [@thm-app-m-nyman-moving-cap-weak-gap]. The optimizer theorem applies to any positive triple.

::: {.theorem #thm-app-m-nyman-optimal-profile-half-gap title="Optimal half-gap and its sharp offset bound" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/ProfileHalfGap.centered_profile_optimizer"}
Set $k=(3b/(2A))^{1/5}$. For each real $w$ the profile
$$
F_w(y)=Ay^2+b/y^3+D\big((y-w)_+^2-(-w)_+^2\big),\qquad y>0,
$$
attains its infimum at a unique point $z(w)\in(0,k]$ satisfying
$$
2z(w)^4\big(Az(w)+D(z(w)-w)_+\big)=3b.
$$
For every $y>0$, $F_w(y)-F_w(z(w))\ge A(y-z(w))^2$. For $y\le k$ the coefficient improves to $5A$. For $w\ge k$ we have $z(w)=k$. For $w<k$ we have $\max(0,w)<z(w)<k$. For every $w_1\le w_2$,
$$
0\le z(w_2)-z(w_1)\le \frac{D}{5A+D}(w_2-w_1).
$$
The constant $D/(5A+D)$ is the least Lipschitz constant over real offsets.
:::

::: proof
The stationary expression is continuous and strictly increasing in the positive half-gap. Its values at zero and $k$ bracket $3b$. Subtracting the tangent expressions for the inverse cube and the squared positive part gives the global quadratic bound. Within $(0,k]$ the inverse cube contributes another $4A$ to the quadratic bound. The drop of the stationary pole $3b/z^4$ is at least $8A$ times the separation of two roots. Comparing the roots gives the offset bound. For sharpness, solve the active equation for $w$ as a function of $z$ and take secants to $z=k$ from the left. The full proof is checked by the Lean kernel.
:::

A scalar trial of excess at most $E$ has $|y-z(w)|\le\sqrt{E/A}$. Applying this estimate to a directional Hessian sample requires a lower bound by the scalar profile in the same normalization, up to a controlled error. The supporting-tangent inequality is given by Boyd and Vandenberghe. [Convex Optimization, §3.1.3](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=83)

## Depths of Near-Minimizing Hessian Samples

The scalar optimizer also determines the depths of almost optimal directional samples. Use the weights and the finite-offset hypothesis $W(t)\to w\in\mathbb R$ from [@thm-app-m-nyman-moving-cap-weak-gap].

::: {.theorem #thm-app-m-nyman-finite-offset-localization title="Localization of finite-offset Hessian samples" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteOffsetLocalization.finite_offset_near_minimizers_localize"}
Let $H(t,p)$ be the normalized directional Hessian, and $Q(t)$ its infimum over feasible samples. Take any eventually feasible path $p(t)$ with depths $0<u(t)<v(t)\le1$ and unit directions. If
$$
\frac{H(t,p(t))-Q(t)}{t^2}\longrightarrow 0,
$$
then
$$
\frac{v(t)-u(t)}{2t}\longrightarrow z(w),
\qquad
\frac{1-(u(t)+v(t))/2}{t}\longrightarrow \max(w,z(w)),
$$
where $z(w)>0$ is the unique minimizer from [@thm-app-m-nyman-optimal-profile-half-gap].
:::

::: proof
The finite-offset value law fixes the limiting scaled sample value. The pure-anchor bound first forces both depths to approach one. In the scaled variables $y=(v-u)/(2t)$ and $r=(1-(u+v)/2)/t$, feasibility gives $r\ge y>0$. The local lower bound contains a positive quadratic term, an inverse cube, and a positive radial square. The bounded sample value keeps $y$ and $r$ bounded and keeps $y$ away from zero, so the coefficients can be replaced by their limits. The scalar quadratic gap controls $y-z(w)$. For $r\ge y$, the radial excess $(r-w)^2-(y-w)_+^2$ bounds $(r-\max(w,y))^2$, giving the mean-depth limit. The full proof is checked by the Lean kernel.
:::

Below the switching offset $k$, the scaled half-gap and mean deficit have the same limit. At $w=k$ they both tend to $k$. At $w>k$, the half-gap tends to $k$ and the mean deficit tends to $w$. For a general result on convergence of near-minimizers, see Rockafellar and Wets. [Variational Analysis, Theorem 7.33](https://sites.math.washington.edu/~rtr/papers/rtr169-VarAnalysis-RockWets.pdf#page=274)

In the saturated regime, centering at the free radial depth $\rho/c(t)$ also accommodates paths with a diverging normalized offset.

::: {.theorem #thm-app-m-nyman-saturated-localization title="Localization of saturated Hessian samples" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/SaturatedSampleLocalization.saturated_near_minimizers_localize"}
Use the weights and cap hypothesis from [@thm-app-m-nyman-saturated-moving-cap-weak-gap]. Take any eventually feasible directional sample path $p(t)$ with depths $0<u(t)<v(t)\le1$. If $(H(t,p(t))-Q(t))/t^2\to0$, then
$$
\frac{v(t)-u(t)}{2t}\longrightarrow k,\qquad
\frac{\rho/c(t)-(u(t)+v(t))/2}{t}\longrightarrow 0.
$$
:::

::: proof
The saturated value law gives $Ak^2+b/k^3$ as the limiting scaled sample energy. A positive quadratic term and the inverse-cube term keep the scaled half-gap in a bounded interval away from zero. The radial square controls the error about the free center. After replacing the coefficients by their limits, the scalar optimality gap and the radial square force convergence of the two coordinates. The full proof is checked by the Lean kernel.
:::

The result covers $W(t)\to+\infty$ and $W(t)$ approaching $k$ from below. When $W(t)\to-\infty$, the below-threshold theorem [@thm-app-m-nyman-subcritical-localization] gives localization on the scale $\ell=(t^5/\delta)^{1/4}$ with $\delta=-tW(t)$. These limits describe the two regimes at their respective scales.

### The exact contact curve for a moving cap

At the switching offset $k$, the limiting near-minimizer formula gives the same limit for the scaled half-gap and mean deficit. At positive scales, exact contact is determined by a curve in the time and offset variables.

::: {.theorem #thm-app-m-nyman-moving-cap-contact title="Exact contact at the moving cap" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactCurve.moving_cap_contact_curve"}
Let $\rho$ be the radial threshold and take $A$ and $b$ from [@thm-app-m-nyman-optimal-profile-half-gap]. Set $k=(3b/(2A))^{1/5}$. Use weights $(1,0,t^5)$ and cap $c=\rho/(1-tW)$. There is a function $W_*$ that is $C^2$ at zero and satisfies $W_*(0)=k$. For every $(t,W)$ sufficiently close to $(0,k)$ with $t>0$, the Hessian over normalized depths $0<u<v\le1$ and Euclidean unit directions attains its infimum. All minimizers share one depth pair and their directions are exactly two opposite unit vectors. The upper depth satisfies
$$
v=1\quad\Longleftrightarrow\quad W\le W_*(t).
$$
:::

::: proof
Write $u=1-tq-tr$ and $v=1-tq+tr$, so $v\le1$ is $q\ge r$. Subtract the collision baseline at $\rho/c=1-tW$, minimize over the unit circle, and divide by $t^2$. The reduced objective has a $C^3$ extension across $t=0$ near $(r,q,W)=(k,k,k)$. Its zero-scale profile is
$$
Ar^2+\frac{b}{r^3}+D(q-W)^2.
$$
The depth Hessian there has diagonal entries $10A,2D$ and zero mixed entry. The unconstrained stationary branch is $(k,W)$ at $t=0$, and the $W$ derivative of its deficit minus half-gap is one at the transition. The implicit function theorem gives the curve where these coordinates coincide and fixes the sign on either side.

The entire sublevel below the original infimum plus $t^5$ lies in a compact feasible neighborhood on which the reduced objective is strictly convex. This gives a global minimizer, and strict convexity fixes its depths. An interior minimizer must be stationary. When the nearby unconstrained stationary point lies strictly inside $q\ge r$, it is the unique constrained minimum. The direction equality condition gives the two opposite unit vectors. The full proof is checked by the Lean kernel.
:::

The contact criterion includes equality at $W=W_*(t)$. Its range is local in $(t,W)$ and uses the stated weights. For the convex comparison with an affine constraint, see Boyd and Vandenberghe. [Convex Optimization, §5.5.3](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=258)

### The slope of the contact curve at zero scale

At the nominal offset $W=k$, the stationary point of the zero-scale profile lies on the constraint boundary. At positive scales, contact at that offset depends on how $W_*(t)$ moves away from $k$. Let $A_m$ and $b_m$ denote the mean-depth derivatives of the two collision coefficients at $m=1$ with the cap fixed at $\rho$.

::: {.theorem #thm-app-m-nyman-moving-cap-slope title="Exact slope of the contact curve" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactSlope.moving_cap_contact_slope"}
Under the radial-root, weight and neighborhood conditions of [@thm-app-m-nyman-moving-cap-contact], the contact threshold satisfies
$$
W_*'(0)=-k^2-\frac{k^2A_m+b_m/k^3}{2D}<0.
$$
Hence $W_*(t)<k$ for all sufficiently small positive $t$. At $W=k$, the unique optimal depth pair has $v<1$.
:::

::: proof
Differentiate the reduced profile in time. The regularized outer term has zero first derivative in the gap at zero gap, and the direction-minimization correction has zero first time derivative. Interchanging time and depth derivatives gives the time derivative of the depth gradient at $(t,W,r,q)=(0,k,k,k)$,
$$
\left(10Ak^2,\ -k^2 A_m-\frac{b_m}{k^3}\right).
$$
Along the contact curve, $q=r$. The depth Hessian is $\mathrm{diag}(10A,2D)$, and the derivative of the gradient with respect to $W$ is $(0,-2D)$. Differentiating the two stationarity equations gives $r'(0)=-k^2$ from the first and the stated slope from the second. By $3b=2Ak^5$, the sign follows from $2D+A_m+(2A/3)b_m/b>0$. Substituting the coefficients and clearing positive denominators gives a polynomial whose terms can be bounded on the rational interval $[4/5,5/6]$ containing the radial root. Strict convexity and sublevel localization connect the threshold from the same stationary branch to the global optimum. The full proof is checked by the Lean kernel.
:::


### How far the optimum moves below the cap

Let $W_*(t)$ be the contact threshold and let $v_*(t,W)$ be the upper depth of the globally minimizing depth pair. Write $x_+=\max(0,x)$.

::: {.theorem #thm-app-m-nyman-moving-cap-deficit title="Uniform upper-depth deficit near contact" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactDeficit.moving_cap_contact_deficit"}
Keep the radial root, moving cap, and weights of [@thm-app-m-nyman-moving-cap-slope]. For each $0<\epsilon<1$, there is a neighborhood of $(0,k)$ such that for $t>0$ in that neighborhood,
$$
\begin{aligned}
(1-\epsilon)t\bigl(W-W_*(t)\bigr)_+
&\le 1-v_*(t,W) \\
&\le (1+\epsilon)t\bigl(W-W_*(t)\bigr)_+ .
\end{aligned}
$$
If $\bigl(W(t)-k\bigr)/t\to\lambda$ as $t\downarrow0$, then
$$
\frac{1-v_*(t,W(t))}{t^2}\longrightarrow
\bigl(\lambda-W_*'(0)\bigr)_+ .
$$
:::

::: proof
The global optimizer has $v_*=1$ on the contact side, including equality. On the interior side, localization puts its scaled depths inside the neighborhood of the reduced profile. Exact minimization over directions transfers optimality to that profile. The affine depth constraint is strict, so the reduced gradient vanishes. Local uniqueness gives the same stationary branch $s(t,W)=(r(t,W),q(t,W))$ used to define contact.

For $g=q-r$, the zero-scale section $s(0,W)=(k,W)$ gives $\partial_Wg(0,k)=1$. The threshold satisfies $g(t,W_*(t))=0$. Continuity of the transverse derivative and the mean value theorem bound $g(t,W)$ between $(1-\epsilon)(W-W_*(t))$ and $(1+\epsilon)(W-W_*(t))$ above the threshold. Since $1-v_*=t(q-r)$ there, the bound extends across the contact side by the positive part. Along the stated path, the difference of the two secant slopes converges to $\lambda-W_*'(0)$. Taking the positive part and using the estimate gives the limit.
:::

The estimate includes offsets with $W-W_*(t)=o(t)$. At $W=k$ the limit coefficient is the positive number $-W_*'(0)$. At $\lambda=W_*'(0)$ the estimate gives $1-v_*=o(t^2)$. The side of contact in that case depends on the sign of the finer difference $W(t)-W_*(t)$.

### Loss in the minimum value from the upper cap

Let $Q(t,W)$ be the global minimum of the directional Hessian. For the same cap $c=\rho/(1-tW)$, evaluate the smooth extension of the reduced profile at its local unconstrained stationary point $s(t,W)$, multiply the result by $t^2$, then restore the common diagonal baseline to obtain $Q_{\mathrm{stat}}(t,W)$. The extension supplies this comparison value even where the stationary point violates the cap.

::: {.theorem #thm-app-m-nyman-moving-cap-value-loss title="Uniform minimum value loss near upper-cap contact" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactValueLoss.moving_cap_contact_value_loss"}
Use the radial root, weights $(1,0,t^5)$, and contact threshold $W_*(t)$ above. Write $A=A(\rho,1)$, $D=D(\rho,\rho,1)$ and $C=5AD/(5A+D)$. For every $0<\epsilon<1$, at positive scales $t$ in a sufficiently small neighborhood of $(0,k)$,
$$
(1-\epsilon)Ct^2\bigl(W_*(t)-W\bigr)_+^2
\le Q(t,W)-Q_{\mathrm{stat}}(t,W)
\le (1+\epsilon)Ct^2\bigl(W_*(t)-W\bigr)_+^2 .
$$
If $(W(t)-k)/t\to\lambda$ as $t\downarrow0$, then
$$
\frac{Q(t,W(t))-Q_{\mathrm{stat}}(t,W(t))}{t^4}
\longrightarrow C\bigl(W_*'(0)-\lambda\bigr)_+^2 .
$$
:::

::: proof
Exact direction reduction and localization express the global minimum through the attained local profile minimum subject to $r\le q$. The depth Hessian of the profile at zero scale is $\operatorname{diag}(10A,2D)$. Along a segment from the stationary point the first derivative vanishes at the start. Continuity and positive definiteness of the Hessian give a two-sided relative Taylor bound with quadratic form $5A(\Delta r)^2+D(\Delta q)^2$.

Write $d=(r_s-q_s)_+$ for the stationary point's violation of the constraint. Its weighted projection onto the feasible half-space costs $Cd^2$. For $d>0$, the increments are $(-Dd/(5A+D),5Ad/(5A+D))$ and the projection lies on the boundary. For $d=0$, zero increments are feasible. The transverse derivative and equality at contact give arbitrarily small relative error between $d$ and the offset below $W_*(t)$. Restoring the $t^2$ factor in the Hessian yields the uniform estimate. Along the given path, $(W_*(t)-W(t))/t$ tends to $W_*'(0)-\lambda$. Taking the positive part and squaring yields the limit.
:::

For $W\ge W_*(t)$, the two values agree. At equality the upper depth also touches the cap. The comparison always uses the same moving cap and weights.

### Displacement of the minimizing depths

Retain the moving-cap parameters of the value-loss estimate. Let $s(t,W)$ be the local stationary pair of the same-cap reduced profile, and let $z_*(t,W)$ be the scaled depth pair from a global Hessian minimizer. Set
$$
b=\frac{(-D,5A)}{5A+D},\qquad d_*=(W_*(t)-W)_+ .
$$
Here the coordinates are the scaled half-gap $r$ and scaled mean deficit $q$.

::: {.theorem #thm-app-m-nyman-moving-cap-displacement title="Uniform displacement of the minimizing depths" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactDisplacement.moving_cap_contact_displacement"}
The threshold $W_*$ is $C^2$ at zero. For positive $t$ sufficiently near contact, all global minimizers share one attained depth pair, and the upper depth is one exactly when $W\le W_*(t)$.

For every $\epsilon>0$, on a sufficiently small neighborhood of $(0,k)$ with $t>0$, every global minimizer satisfies
$$
\|z_*-s-d_*b\|_\infty\le \epsilon d_* .
$$
If $(W(t)-k)/t\to\lambda$ as $t\downarrow0$, then
$$
\frac{z_*(t,W(t))-s(t,W(t))}{t}\longrightarrow (W_*'(0)-\lambda)_+ b.
$$
:::

::: proof
Write $d=(r_s-q_s)_+$ and $P=s+db$. With the quadratic form $R(u,v)=5Au^2+Dv^2$, a feasible point $z$ satisfies $R(z-s)\ge R(P-s)+R(z-P)$. This follows by expansion and $r\le q$. The relative Taylor comparison applies both at the global minimizing depths and at the feasible projection. Minimality then gives $R(z_*-P)\le 2\delta R(P-s)/(1-\delta)$ for each sufficiently small comparison error $\delta>0$. Since $R(P-s)=Cd^2$ and $R$ controls the squared sup norm, the projection error is bounded by an arbitrarily small multiple of $d$. The transverse estimate replaces $d$ with $d_*$ at arbitrarily small relative error. For the limit, $d_*/t\to (W_*'(0)-\lambda)_+$ and the normalized error tends to zero.
:::

At and above the threshold, the scaled depth pair equals the same-cap stationary pair. Below it, the leading correction decreases the scaled half-gap and increases the scaled mean deficit. The estimate concerns the optimizer under the fixed radial-root model and weights.

### Contact multiplier and local value sensitivity

Keep the same cap and weights. Write $F=F_{t,W}$ for the reduced profile, $z_*=(r_*,q_*)$ for the scaled minimizing depths, $C=5AD/(5A+D)$ and $d_*=(W_*(t)-W)_+$. For each fixed $(t,W)$ sufficiently near $(0,k)$ with $t>0$, take the infimum $V(u)$ of $F$ in a fixed open ball about $(k,k)$ with $r-q\le u$.

::: {.theorem #thm-app-m-nyman-moving-cap-multiplier title="Contact multiplier and sensitivity to constraint relaxation" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactMultiplier.moving_cap_contact_multiplier"}
The gradient at the minimizing depths is $\nabla F(z_*)=(-\mu,\mu)$, where $\mu\ge0$ and $\mu(r_*-q_*)=0$. For each $\epsilon>0$, on a sufficiently small neighborhood with $t>0$,
$$
|\mu-2C d_*|\le\epsilon d_* .
$$
There is a choice of the ball for which $V(0)=F(z_*)$ and $V'(0)=-\mu$. In particular, the derivative is zero at and above the contact threshold.
:::

::: proof
The feasible tangent directions $\pm(1,1)$ force the two gradient coordinates to sum to zero. The inward direction $(0,1)$ gives the sign of $\mu$, and at a strictly feasible point both coordinates vanish. The stationary pair has zero gradient. The depth Hessian tends to $\operatorname{diag}(10A,2D)$ near contact, so the uniform displacement estimate gives $\mu=2D(5A/(5A+D))d_*+o(d_*)$ with the stated error bound.

Convexity gives $F(z_*)-\mu u\le V(u)$ by the supporting plane and complementary slackness. For small $u$ of either sign, $z_*+u(1,0)$ is feasible for the perturbed constraint and lies inside the ball. Its value is $F(z_*)-\mu u+o(|u|)$, proving the two-sided derivative.
:::

The perturbation varies only the affine constraint. A change in the physical cap also varies the profile and requires its parameter derivative. The multiplier interpretation is the local sensitivity relation in Boyd and Vandenberghe, §5.6.3. [Convex Optimization](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=266)

### Value derivative under a moving cap

Fix a positive scale $t$ and keep the weights $(1,0,t^5)$. Vary the cap $c=\rho/(1-tW)$. Let $\widehat Q(t,c)$ be the infimum of the normalized directional Hessian over $0<u<v\le1$ and Euclidean unit directions, and write $Q(t,W)=\widehat Q(t,\rho/(1-tW))$. The reduced profile is $F_{t,W}$ and $D_0(c,m)$ denotes the diagonal curvature.

::: {.theorem #thm-app-m-nyman-moving-cap-value-derivative title="Derivative of the attained value with respect to the cap" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactCapDerivative.moving_cap_hessian_value_derivative"}
At a radial root, for $(t,W)$ sufficiently near $(0,k)$ with $t>0$, the infimum is attained and all attaining samples have the same scaled depth pair $z_*$. At fixed $t$, the two-sided derivatives satisfy
$$
\partial_W Q(t,W) =
\frac{5tD_0(\rho,1)}{(1-tW)^6}
+t^2\partial_W F_{t,W}(z_*),
\qquad
\partial_c\widehat Q(t,c)=\frac{\rho}{tc^2}\,\partial_W Q(t,W).
$$
The profile derivative holds $z_*$ fixed. Both derivatives exist at $W=W_*(t)$.
:::

::: proof
The localization and reduction put the minimizing depths for nearby offsets in a common compact subset $K$ of $r\le q$. The smooth profile is strictly convex there. Compactness and uniqueness give continuity of the minimizing pair. With $z_w$ denoting that pair at offset $w$, the minimized profile increment from $W$ to $w$ lies between $F_{t,w}(z_w)-F_{t,W}(z_w)$ and $F_{t,w}(z_W)-F_{t,W}(z_W)$. Joint continuity of the partial derivative gives the same linear term with error $o(|w-W|)$ in both bounds. This is the compact-choice-set envelope argument of Milgrom and Segal, Corollary 4. [Envelope Theorems for Arbitrary Choice Sets](https://milgrom.people.stanford.edu/wp-content/uploads/2002/03/Envelope-Theorems.pdf#page=11)

The exact reduction adds $D_0(c,1-tW)=D_0(\rho,1)/(1-tW)^5$ to $t^2$ times the minimized profile. Differentiating this identity and using $W=(1-\rho/c)/t$ gives both formulas.
:::

This cap variation holds the normalized constraint $r\le q$ fixed and changes the profile and the diagonal curvature. The constraint-relaxation derivative in the preceding theorem holds the profile fixed and varies $r-q\le u$. The cap derivative here applies within the local radial-root regime at fixed positive $t$.

### Second derivatives at contact

Let $W_*(t)$ denote the contact threshold, $s(t,W)$ the free stationary depth pair, and $Q(t,W)$ the attained Hessian value from the preceding theorem. Evaluate the depth Hessian $H=(h_{ij})$ of $F_{t,W}$ and the free branch derivative $v=\partial_W s$ at $W=W_*(t)$.

::: {.theorem #thm-app-m-nyman-moving-cap-curvature-jump title="Second-derivative jump of the Hessian value" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactCapCurvature.moving_cap_curvature_jump_at_contact"}
At a radial root, for all sufficiently small $t>0$, the left and right derivatives $L(t)$ and $R(t)$ of $\partial_W Q$ at $W_*(t)$ exist and satisfy
$$
L(t)-R(t)=t^2\frac{h_{11}h_{22}-h_{12}^2}{h_{11}+2h_{12}+h_{22}}(v_1-v_2)^2>0.
$$
Moreover $(L(t)-R(t))/t^2\to 10AD/(5A+D)$ as $t\downarrow0$, where $A$ and $D$ are the anchor scale and radial coefficients in the contact profile. Thus the first derivative exists at contact and has two distinct one-sided derivatives there.
:::

::: proof
The localized optimizer lies on the smooth diagonal stationary branch for $W\le W_*(t)$ and on the smooth free stationary branch above it. At contact the branches agree. Put $e=(1,1)^\mathsf{T}$ and let $g=\partial_W\nabla_z F$ at their common point. Differentiating the stationarity equations gives $Hv+g=0$ and $e^\mathsf{T}(Hde+g)=0$, where $de$ is the derivative of the diagonal branch. These are the linearized equality-constrained optimality equations. [Boyd and Vandenberghe, §10.1.1](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=536)

Differentiating the first-derivative formula on each branch gives $L-R=t^2g^\mathsf{T}(de-v)$. The terms from the diagonal baseline and the second partial derivative in $W$ cancel. Substitution from the two stationarity equations yields the displayed fraction. The depth Hessian tends to $\operatorname{diag}(10A,2D)$ and the free derivative tends to $(0,1)$. Since $A,D>0$, the normalized limit is positive. The full proof is checked by the Lean kernel.
:::

The jump is measured in the offset $W$ at each fixed positive $t$. The statement uses the radial-root model and the local contact regime.

### Depth error about the attained minimum

At positive scale the scalar recovery depths can differ from the minimizing depths. In the radial-root contact regime, keep the weights $(1,0,t^5)$ and write $z_*=(r_*,q_*)$ for the actual minimizing scaled depths, $Q$ for the joint Hessian infimum and $\mu$ for the contact multiplier in [@thm-app-m-nyman-moving-cap-multiplier]. For feasible scaled depths $z=(r,q)$ let $\widehat H(z)$ be the Hessian minimum over the unit directions at those depths. Use $A,D$ from the contact profile.

::: {.theorem #thm-app-m-nyman-actual-depth-error title="Finite-scale depth error at the attained Hessian minimum" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactNearMinimizer.moving_cap_near_minimum_depth_error"}
For every $\eta>0$ there is a depth neighborhood of $(k,k)$ and an $\alpha>0$ such that, for $(t,W)$ sufficiently close to $(0,k)$ with $t>0$, the following hold. For feasible $z$ in the depth neighborhood, $\widehat H(z)$ is attained and
$$
\left|\frac{\widehat H(z)-Q}{t^2}-\mu(q-r)-5A(r-r_*)^2-D(q-q_*)^2\right|
\le\eta\big((r-r_*)^2+(q-q_*)^2\big).
$$
For every feasible sample of value $H<Q+\alpha t^2$, with any unit direction, the excess satisfies
$$
\frac{H-Q}{t^2}\ge \mu(q-r)+(5A-\eta)(r-r_*)^2+(D-\eta)(q-q_*)^2.
$$
:::

::: proof
The exact reduction over directions expresses $(\widehat H(z)-Q)/t^2$ as the reduced profile difference. Stationarity along the constraint and complementary slackness give the first variation $\mu(q-r)$. The depth Hessian converges to $\operatorname{diag}(10A,2D)$, so the Hessian deviation along the segment joining the two depth pairs gives a uniform bound on the Taylor remainder. [Boyd and Vandenberghe, §9.1.2](https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf#page=473)

The finite-scale localization estimate [@thm-app-m-nyman-finite-scale-localization] places low-excess samples in the depth neighborhood. Near contact the scalar minimum stays positive, so a fixed sufficiently small $\alpha$ suffices. Minimization over unit directions gives the lower bound for each original sample. The full proof is checked by the Lean kernel.
:::

Choose $\eta<\min(5A,D)$ to bound the squared depth error by the normalized Hessian excess. The multiplier term also bounds the slack $q-r$ when the cap is active and $\mu>0$. Along the active boundary this term vanishes, while the quadratic error still controls the tangential displacement. The result applies near contact at a radial root for the specified weights.

### Joint depth and direction error

At the same cap and positive scale, fix a joint minimizer with scaled depths $z_*=(r_*,q_*)$ and unit direction $d_*$. For a sample direction $d$, set $b=\det(d_*,d)/t$. The squared quantity $b^2$ is the squared sine of the angle to the minimizing line divided by $t^2$. Let $G_0$ be the positive zero-scale limit of the difference between the mean and half-gap diagonal entries of the directional Hessian at contact.

::: {.theorem #thm-app-m-nyman-actual-joint-error title="Joint depth and direction error at the attained Hessian minimum" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactJointDirection.moving_cap_joint_depth_direction_error"}
For each $\eta>0$, there exist $R,\alpha>0$ and a fixed depth neighborhood $\max(|r-k|,|q-k|)<R$. For $(t,W)$ sufficiently near $(0,k)$ with $t>0$, there is an attained minimum $(z_*,d_*)$ with contact multiplier $\mu$. For $z=(r,q)$ in this neighborhood with $r\le q$, the reconstructed depths $(1-t(q+r),1-t(q-r))$ are feasible. For every unit direction $d$, the actual Hessian value $H$ there satisfies
$$
\left|\frac{H-Q}{t^2}-\mu(q-r)-5A(r-r_*)^2-D(q-q_*)^2-G_0b^2\right|
\le\eta\big((r-r_*)^2+(q-q_*)^2+b^2\big).
$$
Every feasible sample with $H<Q+\alpha t^2$ has its scaled depths in the same neighborhood and obeys the estimate.
:::

::: proof
At fixed depths the excess over the pointwise directional minimum equals the eigenvalue gap times the squared sine to the pointwise minimizing line. The mixed entry is $t^2$ times a smooth function, and the gap tends to $G_0>0$. The minimizing direction can be chosen as the anti-diagonal unit direction plus a smooth correction times $t^2$. At fixed $(t,W)$, moving that reference direction from $z_*$ to $z$ changes the raw determinant against $d$ by at most $Ct^2\|z-z_*\|$. Dividing by $t$ gives a bound of $Ct\|z-z_*\|$. This controls the error when the squared angular term is evaluated at $z_*$. The depth estimate and the finite-scale threshold come from [@thm-app-m-nyman-actual-depth-error]. [Zhu, Argentati and Knyazev, equation (3.1)](https://arxiv.org/abs/1207.3240)
:::

For $\eta<\min(5A,D,G_0)$ the normalized excess bounds both squared depth error and squared angular error divided by $t^2$. It also bounds $\mu(q-r)$ using the same cap multiplier. The estimate covers the radial-root contact regime with weights $(1,0,t^5)$, including both signs of the minimizing unit direction.

### Volume of near-minimizing samples

The joint error estimate also controls how many samples lie within a small Hessian threshold. Keep the radial root $\rho$, cap $c=\rho/(1-tW)$ and weights $(1,0,t^5)$. Write $V_{t,W}(\varepsilon)$ for the volume of feasible samples with $H<Q+\varepsilon t^2$. The measure is ordinary Lebesgue measure in the original ordered depths and arc length of total mass $2\pi$ on the unit circle.

::: {.theorem #thm-app-m-nyman-contact-sublevel-volume title="Near-minimum volume across cap contact" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactSublevelVolume.moving_cap_sublevel_volume"}
For each relative tolerance $\eta>0$, there is a $\beta>0$ such that for $(t,W)$ sufficiently close to $(0,k)$ with $t>0$, an attained minimizer can be chosen as in [@thm-app-m-nyman-actual-joint-error]. Let $s=q_*-r_*\ge0$ and let $\mu\ge0$ be its cap multiplier, with $\mu s=0$. Set $a=5AD/(5A+D)$. For every $0<\varepsilon<\beta$, put $w=\sqrt{\varepsilon/a}$, $\lambda=\mu w/\varepsilon$ and $\sigma=s/w$. Then
$$
\begin{aligned}
V_{\rm ref}
  &=\frac{4\pi t^3\varepsilon w}{\sqrt{(5A+D)G_0}}\,
    J(\lambda,\sigma),&
J(\lambda,\sigma)&=\int_{-\sigma}^{\infty}(1-v^2-\lambda v)_+\,dv,\\
(1-\eta)_+ V_{\rm ref}&\le V_{t,W}(\varepsilon)
  \le (1+\eta)V_{\rm ref}.
\end{aligned}
$$
:::

::: proof
In the scaled depths, use the centered normal displacement $u=q-r-s$ and complete the square in the tangential displacement. This change preserves area, and the normal quadratic coefficient becomes $a$. At a fixed $u$ the tangential and angular variables fill an ellipse with area $\pi(\varepsilon-\mu u-au^2)_+/\sqrt{(5A+D)G_0}$. Substitute $u=wv$ with $u\ge-s$.

The depth reconstruction has absolute determinant $2t^2$. The angular coordinate $b=\sin(\theta)/t$, measured from the minimizing direction, covers two arcs with combined density $2t/\sqrt{1-t^2b^2}$. The sublevels stay in a region where this density divided by $2t$ is uniformly close to one. The joint error estimate puts the actual sublevel between model sublevels at nearby relative thresholds. Contracting toward the minimizer preserves the feasible half-space and scales three-dimensional volume by the cube of the contraction factor. This controls the effect of changing the threshold uniformly as the multiplier and slack vary. The full proof is checked by the Lean kernel.
:::

On the active side, $\sigma=0$. If $u_0>0$ solves $u_0^2+\lambda u_0=1$, integration over $0<v<u_0$ gives $J(\lambda,0)=u_0/2+u_0^3/6$. As $\lambda\to\infty$, we have $u_0\to0$ and $\lambda u_0=1-u_0^2\to1$, so $J(\lambda,0)\sim1/(2\lambda)$. On the inactive side, $\lambda=0$. Integrating over $-\min(\sigma,1)<v<1$ gives $J(0,\sigma)=2/3+m-m^3/3$ for $m=\min(\sigma,1)$. The contact value is $2/3$, and integrating the elliptical slices over the full normal interval gives $4/3$ once $\sigma\ge1$. These factors all refer to the same radial-root model near contact. The estimate allows $t$, $W-k$ and $\varepsilon$ to approach zero together.

### Conditional distribution of the slack

The sublevel volume gives the total mass available for sampling. To describe where that mass lies, use the same measure and condition it on $H<Q+\varepsilon t^2$. For sampled depths $0<u_1<u_2\le1$, the scaled slack is $q-r=(1-u_2)/t$.

::: {.theorem #thm-app-m-nyman-contact-slack-distribution title="Conditional slack law across cap contact" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactSlackDistribution.moving_cap_slack_distribution"}
Keep the radial root, cap, weights, and sample measure of [@thm-app-m-nyman-contact-sublevel-volume]. For each $\eta>0$ there is a $\beta>0$ such that for $(t,W)$ sufficiently close to $(0,k)$ with $t>0$, one can choose an attaining minimizer for all $0<\varepsilon<\beta$. Write $s=q_*-r_*$, and let $\mu$ be the partial derivative of the reduced profile with respect to the scaled mean deficit $q$ at that minimizer, with $s,\mu\ge0$ and $\mu s=0$. For each such $\varepsilon$, use $a,w,\lambda,\sigma$ from [@thm-app-m-nyman-contact-sublevel-volume] at this minimizer. Let $P$ be the law of $v=(q-r-s)/w$ under the conditioned sample measure. Let $P_{\rm ref}$ have density
$$
\frac{(1-v^2-\lambda v)_+\mathbf 1_{\{v>-\sigma\}}}{J(\lambda,\sigma)}.
$$
Both normalization masses are finite and positive. For every Borel set $E\subseteq\mathbb R$,
$$
|P(E)-P_{\rm ref}(E)|\le\eta.
$$
:::

::: proof
Intersect the two comparison sublevels with the inverse image of the same event $E$. This leaves the angular sections even, so the two bounds on the angular Jacobian still apply. On the reference sublevel the elliptical slice at a given slack gives its marginal density. The normalized laws have a common lower measure obtained by dividing the lower comparison measure by the upper total mass. Apply this bound on $E$ and its complement. The relative volume estimate makes the mass of that common measure close to one even when $J(\lambda,\sigma)$ is small. The full proof is checked by the Lean kernel.
:::

The estimate holds for the specified cap and weights on either side of contact, and the event may vary with the parameters. The reference profile keeps the moving multiplier and slack, so its shape can change as the threshold decreases.

### Joint distribution of the depths and signed direction

Slack records one combination of the two depths. To control events that depend on both depth and direction, retain both scaled depths and measure the angle from the minimizing direction.

::: {.theorem #thm-app-m-nyman-contact-signed-joint-distribution title="Joint law of depths and signed direction near contact" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/SignedJointDistribution.moving_cap_signed_joint_distribution"}
Keep the radial root, cap, weights and sample measure of [@thm-app-m-nyman-contact-sublevel-volume]. For each $\eta>0$ there is a $\beta>0$ such that at each point sufficiently close to $(0,k)$ with $t>0$, one minimizer attaining $Q$ works for every $0<\varepsilon<\beta$. Its scaled depths are $(r_*,q_*)$, its unit direction is $d_*$, and its multiplier $\mu$ satisfies $\mu\ge0$, $q_*-r_*\ge0$ and $\mu(q_*-r_*)=0$.

Condition on $H<Q+\varepsilon t^2$ and observe the scaled depths $(r,q)$ and the coordinate $b=\det(d_*,d)/t$, where $d$ denotes the sample direction. Let $P$ be the resulting joint law and let $P_{\rm ref}$ be normalized Lebesgue measure on the set

$$
\left\{(r,q,b)\colon r\le q,\quad
\mu(q-r)+5A(r-r_*)^2+D(q-q_*)^2+G_0b^2<\varepsilon\right\}.
$$

Both normalization masses are finite and positive. For every Borel event $E\subseteq\mathbb R^3$, $|P(E)-P_{\rm ref}(E)|\le\eta$.
:::

::: proof
On $|tb|<1$, reflection $\theta\mapsto\pi-\theta$ preserves the signed sine. An angular condition expressed through $b$ therefore has the same arc length on the two inverse branches. Intersect the comparison sublevels with the inverse image of the same joint event. The depth and angle Jacobians give common lower and upper measures. Contraction toward the minimizer controls the ratio of their total masses, so the normalized error remains uniform as the conditioning mass tends to zero. The full proof is checked by the Lean kernel.
:::

Joint events may depend on the sign of $b$. The reference set varies with the minimizer, multiplier and threshold. The estimate applies locally on both sides of contact for the specified cap and weights.

On $|tb|<1$, the signed sine has two distinct inverse angles on the full circle. At a finite threshold the Hessian can test each angle separately. A branch contributes only when its restored sample satisfies the original depth and Hessian conditions.

::: {.theorem #thm-app-m-nyman-contact-signed-density title="Exact signed density at a finite threshold" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactSignedDensity.moving_cap_contact_signed_density"}
Use $t>0$, weights $(1,0,t^5)$, a cap $c\in[0,1]$, and a unit reference direction $d_0$. Restrict the original depth and angle measure to $H<L$, where $L$ is a real threshold, and read the scaled depths $(r,q)$ and $b=\det(d_0,d)/t$ for the sample direction $d$. For $|tb|<1$, restore the depths to $u=1-t(q+r)$ and $v=1-t(q-r)$. At each of the angles $\arcsin(tb)$ and $\pi-\arcsin(tb)$, set $I_+$ and $I_-$, respectively, to one when $0<u<v\le1$ and $H<L$, and to zero otherwise. The unnormalized pushforward has Lebesgue density in $(r,q,b)$

$$
\frac{2t^3}{\sqrt{1-(tb)^2}}(I_++I_-)
$$

on $|tb|<1$, with density zero elsewhere. When the conditioning mass is positive and finite, dividing by it gives the conditional density.
:::

::: proof
The inverse depth map has absolute Jacobian $2t^2$. Split the circle at the two endpoints where $|\sin\theta|=1$, which have zero angular measure. Each open arc maps bijectively onto $|tb|<1$ and contributes the same absolute inverse derivative $t/\sqrt{1-(tb)^2}$. Apply the restriction independently on the two arcs, then add their measures. The full proof is checked by the Lean kernel.
:::

For a moving cap $c=\rho/(1-tW)$ in $[0,1]$, take $d_0=d_*$ and $L=Q+\varepsilon t^2$ to obtain the density for the conditioning in the preceding joint law. The two branches can disagree for a quadratic threshold. For the unit reference direction $(1,0)$, use the quadratic form $2xy$ in direction components $(x,y)$. At $t=1$ and $b=1/2$, the two inverse directions have the same $y=1/2$ and opposite $x=\pm\sqrt3/2$, so only one passes the strict threshold $2xy<0$. For the anchored Hessian, the density formula uses its actual indicators.

The two threshold decisions can also differ in the moving-cap Hessian itself. The witness uses two interior depth pairs, one of which works for the given reference direction.

::: {.theorem #thm-app-m-nyman-contact-branch-disagreement title="Positive-volume disagreement of the inverse angles" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchDisagreement.moving_cap_contact_branches_disagree"}
Fix the radial root $\rho$ and contact split $k$ from the moving-cap law. Set $W=k$ and use cap $c=\rho/(1-tk)$ with weights $(1,0,t^5)$. For any fixed $h>0$, all sufficiently small $t>0$ have the following property for every unit reference direction $d_0$.

For at least one of the two scaled depth pairs $(k,k+h)$ and $(k,k+2h)$, take the midpoint $L$ of the two directional Hessian values at the inverse angles $\arcsin(t)$ and $\pi-\arcsin(t)$, which correspond to $b=1$. Then $L>Q$, and the set of scaled samples where exactly one branch satisfies the original depth and Hessian conditions for $L$ has positive Lebesgue measure.
:::

::: proof
Let $D_i$ be the mean diagonal minus the gap diagonal of the Hessian at the $i$th depth, and $B_i$ its mixed entry. Both $D_i$ tend to $G_0>0$. The scaled determinant $t^{-2}(D_1 B_2-D_2 B_1)$ tends to
$$
\frac{G_0kh\rho(-76+106\rho-72\rho^2)}{2(1-\rho)^2}<0.
$$
If the two reflected angles agreed at both depths, then the reference direction's mean-gap coordinates $(u,v)$ would satisfy $uv=v^2-u^2=0$, in conflict with $u^2+v^2=1$. The midpoint strictly separates the two values at a feasible interior sample. Both inequalities persist in an open neighborhood, which has positive volume. The full proof is checked by the Lean kernel.
:::

The choice of $L$ depends on the scale, reference direction and selected depth. The theorem gives no uniform lower bound on the disagreement volume.

### Prescribed thresholds in the signed chart

The signed density uses the branch decisions at a threshold set by the conditioning. For the moving cap at the nominal offset $W=k$, a strict bracket of that threshold by two unit-direction Hessian values at one depth already guarantees disagreement.

::: {.theorem #thm-app-m-nyman-contact-prescribed-branch-disagreement title="Positive-volume disagreement at a prescribed threshold" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactPrescribedBranchDisagreement.moving_cap_contact_prescribed_branch_disagreement"}
Fix the radial root and associated contact split $k$. Use $W=k$, cap $c=\rho/(1-tk)$, and weights $(1,0,t^5)$. There is a number $\beta>0$ and a common range of sufficiently small positive $t$ with the following property for every unit reference direction $d_0$.

Let $L$ be a threshold. Suppose that at a feasible depth $0<u<v\le1$, two unit directions give Hessian values strictly below and strictly above $L$. Then the set of signed samples $(r,q,b)$, with $|tb|<1$, for which exactly one of the angles $\arcsin(tb)$ and $\pi-\arcsin(tb)$ passes the depth and Hessian conditions has positive Lebesgue measure. This also holds for every $L=Q+\varepsilon t^2$ with $0<\varepsilon<\beta$.
:::

::: proof
The depth pair can move into the strict interior while the two Hessian inequalities persist. At fixed cap the directional Hessian is real analytic in the depths. The preceding midpoint theorem gives a nonzero reflection contrast somewhere. The analytic identity theorem therefore gives a nonzero contrast in the open set of bracketing depths.

At such a depth the values in the reference frame are $A+B\cos(2\theta)\pm C\sin(2\theta)$, where $C\ne0$. Write $S=B^2+C^2$ and $\ell=L-A$. The strict bracket implies $\ell^2<S$. Choosing $x=\ell B/S$ and $y=\sqrt{1-x^2}$ gives $C^2 y^2-(\ell-Bx)^2=C^2(1-\ell^2/S)>0$. Set $x=\cos(2\theta)$, $y=\sin(2\theta)$ with $0<\theta<\pi/2$. The corresponding readout $b=\sin(\theta)/t$ has a strict crossing, which persists on an open neighborhood.

At an attaining depth, the minimizing direction gives the lower bracket for $Q+\varepsilon t^2$. Its perpendicular direction has a Hessian excess bounded uniformly away from zero, which supplies the upper bracket on a common small-scale range. The full proof is checked by the Lean kernel.
:::

The same argument covers every level strictly between $Q$ and the greater directional eigenvalue at an attaining depth.

### Volume at a fixed scaled excess

::: {.theorem #thm-app-m-nyman-contact-branch-disagreement-volume title="Linear volume bounds for angular branch disagreement" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchDisagreementVolume.moving_cap_contact_branch_disagreement_volume"}
Use the radial root, nominal offset $W=k$, cap $c=\rho/(1-tk)$ and weights $(1,0,t^5)$. For each sufficiently small fixed $\varepsilon>0$ and all sufficiently small $t>0$, the capped infimum $Q$ is attained. For every attaining reference direction, let $E_{t,\varepsilon}$ be the set in the signed chart $|tb|<1$ where exactly one inverse angle satisfies the depth and Hessian conditions at $L=Q+\varepsilon t^2$. The depth conditions are $0<r\le q$ and $t(r+q)<1$, with actual depths $(1-t(q+r),1-t(q-r))$. Its Lebesgue volume in $(r,q,b)$ satisfies $c_\varepsilon t\le\operatorname{vol}(E_{t,\varepsilon})\le C_\varepsilon t$ for positive constants $c_\varepsilon,C_\varepsilon$.
:::
::: proof
Subtract $Q$ and divide by $t^2$ at each depth. The common even term is $P(b)=a+d b^2$ with $d$ uniformly positive on the localized depths. The opposite odd terms are bounded coefficients times $t b\sqrt{1-(tb)^2}$. Disagreement is within $O(t)$ of the roots of $P(b)=\varepsilon$, or within $O(t)$ of zero if there are no real roots. On a strictly feasible depth patch, the margin $\varepsilon-P(0)$ and the absolute odd coefficient have positive lower bounds and $d$ has a finite upper bound. The positive crossing is separated from zero and has a disagreement interval of length bounded below by a positive constant times $t$. Integrating the slices gives the bounds. Either sign of an attaining direction gives the same gates.
:::

::: {.theorem #thm-app-m-nyman-contact-branch-disagreement-coefficient title="Leading coefficient of the disagreement volume" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchDisagreementCoefficient.moving_cap_contact_branch_disagreement_coefficient"}
In the same model, choose any attaining reference direction at each sufficiently small $t$. Put $A=\operatorname{anchorScaleCoefficient}(\rho,1)$, $D=\operatorname{radialCoefficient}(\rho,\rho,1)$, $B=\operatorname{leadingGap}(\rho,1)$ and $G_0=\operatorname{jointSeparation}(\rho,(0,k,k))$. Write $F(r,q)=A(r^2-k^2)+D(q-k)^2+B/r^3-B/k^3$ and $c_0(r,q)=-r\rho(q-k)(-76+106\rho-72\rho^2)/(2(1-\rho)^2)$. For each sufficiently small fixed $\varepsilon>0$, every such choice yields the same positive limit
$$
\lim_{t\downarrow0}\frac{\operatorname{vol}(E_{t,\varepsilon})}{t}
=\int_{\{0<r\le q,\ F(r,q)<\varepsilon\}}\frac{4|c_0(r,q)|}{G_0}\,dr\,dq>0.
$$
If $f_{t,\varepsilon}(r,q)$ is the Lebesgue measure of $\{b:(r,q,b)\in E_{t,\varepsilon}\}$ divided by $t$ and $f_\varepsilon$ is the integrand extended by zero, then $f_\varepsilon$ is integrable, $f_{t,\varepsilon}$ is integrable for all sufficiently small $t>0$, and $\int |f_{t,\varepsilon}-f_\varepsilon|\,dr\,dq\to0$.
:::
::: proof
At feasible depths where the limiting margin $\varepsilon-F$ is positive, the squared threshold equation is quadratic in $b^2$. Subtracting the positive square roots of its endpoints yields the positive-side width, and its reflection supplies the other half. The total width divided by $t$ tends to $4|c_0|/G_0$. A negative limiting margin makes both tests fail eventually. The equality level $F=\varepsilon$ has at most two $q$-values for each $r>0$ because $D>0$, so it has zero depth measure. Uniform localization and the linear width bound allow dominated convergence for both the slice lengths and their absolute errors. The lower volume bound gives strict positivity.
:::

Here $\varepsilon$ is fixed as $t\downarrow0$, and volume uses Lebesgue measure in the signed chart.

### Triangular limit on the active side

Below the contact curve, the multiplier determines the scale at which slack is visible. Use $d=W_*(t)-W$ for the positive distance in the offset coordinate.

::: {.theorem #thm-app-m-nyman-active-contact-slack-distribution title="Triangular approximation for active-cap slack" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ActiveContactSlackDistribution.moving_cap_active_slack_distribution"}
Keep the radial root, cap, weights and sample measure of [@thm-app-m-nyman-contact-slack-distribution]. Use $a=5AD/(5A+D)>0$. There is a curve $W_*$ of class $C^2$ at zero with $W_*(0)=k$. For every $\eta>0$, there is $\beta>0$ such that for $(t,W)$ sufficiently close to $(0,k)$ with $t>0$ and $d>0$, one attaining minimizer works for every $0<\varepsilon<\beta$. Its slack is zero and its multiplier satisfies $\mu\ge ad$. Condition the original sample measure on $H<Q+\varepsilon t^2$ and observe $z=\mu(1-u_2)/(t\varepsilon)$, where $u_2$ is the upper depth of the sample. Put $\lambda=\mu/\sqrt{a\varepsilon}$. For $\lambda\ge1$ the conditioning mass is finite and positive. For each Borel event $E$,
$$
\left|\Pr(z\in E\mid H<Q+\varepsilon t^2)
-\int_{E\cap(0,1)}2(1-z)\,dz\right|
\le \eta+\frac{2}{3\lambda^2}.
$$
The condition $\varepsilon\le ad^2$ implies $\lambda\ge1$ and bounds the error by $\eta+2\varepsilon/(3ad^2)$.
:::

::: proof
At the same minimizing depth pair, the multiplier estimate [@thm-app-m-nyman-moving-cap-multiplier] gives $\mu\ge ad$. If $\varepsilon\le ad^2$, this gives $\lambda\ge1$ and $\lambda^{-2}\le\varepsilon/(ad^2)$. For any $\lambda\ge1$, use the dilation $z=\lambda v$. In this coordinate, the reference law of [@thm-app-m-nyman-contact-slack-distribution] has height proportional to $(1-z-z^2/\lambda^2)_+$ on $z>0$. That height is bounded above by $(1-z)_+$, and their integrals differ by at most $1/(3\lambda^2)$. Since the upper height has mass $1/2$, the normalized laws differ on each event by at most $2/(3\lambda^2)$. The physical law retains its $\eta$ error under the same change of variable. The full proof is checked by the Lean kernel.
:::

The triangular limit applies along active paths approaching contact with $\varepsilon/d^2\to0$. For general paths across contact the reference density still depends on the multiplier and slack.

### Joint limit on the active side

The triangular law gives the slack marginal. The full law also describes its dependence on the signed angle and the weighted depth center. A large slack leaves a smaller disk for these last two coordinates.

::: {.theorem #thm-app-m-nyman-contact-active-joint-distribution title="Full joint law on the active side" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ActiveContactJointDistribution.moving_cap_active_joint_distribution D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ActiveContactJointDistribution.active_joint_reference_distance"}
Keep the radial root, cap, weights, sample measure and conditioning of [@thm-app-m-nyman-contact-signed-joint-distribution]. There is a contact curve $W_*$ that is twice continuously differentiable at zero and satisfies $W_*(0)=k$. Near $(0,k)$ with $t>0$, attaining minimizers share a depth pair, whose upper depth equals $1$ exactly when $W\le W_*(t)$. Put $d=W_*(t)-W$, $C=5A+D$ and $a=5AD/C$. For each $\eta>0$ there are a neighborhood of $(0,k)$ and a ceiling $\beta>0$. At each point in that neighborhood with $t>0$ and $d>0$, one attaining minimizer has $r_*=q_*$ and $\mu\ge ad$ and works for every $0<\varepsilon<\beta$.

Use the signed direction coordinate $b=\det(d_*,d_{\rm sample})/t$ of the signed joint law. Read the sample in the coordinates
$$
Z=\frac{\mu(q-r)}{\varepsilon},\qquad
X=\sqrt{\frac C\varepsilon}\left(r-r_*+\frac D C(q-r)\right),\qquad
Y=\sqrt{\frac{G_0}{\varepsilon}}\,b.
$$
Let $K_\alpha=\{(Z,X,Y):Z\ge0,\ X^2+Y^2+Z+\alpha Z^2<1\}$, with $\alpha=a\varepsilon/\mu^2$. The affine chart is bijective and multiplies volume by $J=(\mu/\varepsilon)\sqrt{C/\varepsilon}\sqrt{G_0/\varepsilon}$. It pushes the unnormalized moving reference measure forward to $J^{-1}$ times Lebesgue measure on $K_\alpha$. The actual law differs from normalized Lebesgue measure on $K_\alpha$ by at most $\eta$ on every Borel event. Its absolute probability error from normalized Lebesgue measure on $K_0$ is at most $\eta+\alpha s^2(3-s)/3$ on every Borel event, where $s=2/(1+\sqrt{1+4\alpha})$. The physical law and both reference laws have finite positive normalization masses. On the Borel event $S=K_0\setminus K_\alpha$, the clipped probability is zero, the fixed probability is $\Delta=\alpha s^2(3-s)/3$, and the physical probability belongs to $[0,\min(1,\eta)]$. The fixed probability minus the physical probability lies between $\Delta-\min(1,\eta)$ and $\Delta$. Its absolute value lies between $\max(0,\Delta-\eta)$ and $\max(\Delta,\min(1,\eta)-\Delta)$. The error is also bounded by $\eta+2\alpha/3$ and $\eta+2\varepsilon/(3ad^2)$. With $\lambda=\mu/\sqrt{a\varepsilon}$, one has $\alpha=\lambda^{-2}$ and $\lambda\ge1$ exactly when $\varepsilon\le\mu^2/a$. In particular, $\varepsilon\le ad^2$ gives $\lambda\ge1$.
:::

::: proof
The affine change of coordinates maps the moving reference region onto $K_\alpha$. Its constant Jacobian cancels when normalizing. At height $Z=z$ the slice of $K_\alpha$ is a disk of area $\pi(1-z-\alpha z^2)$ for $0\le z\le s$ and has zero area above $s$. Integrating gives $\pi s(4-s)/6$. The two normalized reference laws attain their maximum probability difference on $K_0\setminus K_\alpha$. Its probability under the fixed law is $\alpha s^2(3-s)/3$, with ratio to $\alpha$ tending to $2/3$ as $\alpha\downarrow0$. Apply the signed joint comparison on the inverse image of each event and add this reference error. The full proof is checked by the Lean kernel.
:::

### Joint law across contact

The signed displacement from the contact curve can be comparable to the square root of the Hessian threshold. In this range, hold the scaled displacement fixed in the limit. On the active side the multiplier shrinks the circular cross sections. On the interior side the scaled slack exposes slices below the center plane.

::: {.theorem #thm-app-m-nyman-contact-offset-joint-distribution title="Signed joint law at a finite contact offset" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactOffsetJointDistribution.moving_cap_contact_offset_joint_distribution D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactOffsetJointDistribution.contact_offset_reference_distance D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactOptimizerInvariantLaw.moving_cap_contact_observation_independent D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactOptimizerInvariantLaw.moving_cap_contact_offset_law_every_optimizer"}
Keep the weights, cap and conditional sample measure of the signed joint law. Put $C=5A+D$, $a=5AD/C$, and write $s_*=q_*-r_*$ for the slack at the attaining pair. The contact curve $W_*$ is twice continuously differentiable at zero with $W_*(0)=k$. Near $(0,k)$ with $t>0$, minimizers share a depth pair whose upper depth is $1$ exactly when $W\le W_*(t)$.

Along a path with $(t,W,\varepsilon)\to(0,k,0)$ and eventually $t,\varepsilon>0$, suppose $(W-W_*(t))/\sqrt{\varepsilon}\to\kappa\in\mathbb R$. For ordered sample depths $u,v$ use $r=(v-u)/(2t)$ and $q=(1-(u+v)/2)/t$, with the same scaling at the minimizing pair. Read the samples in the coordinates
$$
U=\sqrt{a/\varepsilon}(q-r-s_*),\qquad
X=\sqrt{C/\varepsilon}\,\frac{5A(r-r_*)+D(q-q_*)}{C},\qquad
Y=\sqrt{G_0/\varepsilon}\,b.
$$
For every tolerance $\eta>0$, an attaining minimizer exists at every sufficiently late point on the path. At those points, for every attaining minimizer and every Borel event, the conditional probability differs by at most $\eta$ from the uniform probability on
$$
R(c)=\{U\ge-\max(c,0),\quad X^2+Y^2+U^2+2\max(-c,0)U<1\},
\qquad c=\sqrt a\,\kappa .
$$
Near $(0,k)$ with $t>0$, all minimizing directions lie on the same line. At any threshold, the unnormalized sample measure in these coordinates is independent of the attaining minimizer. All the normalization masses in this comparison are finite and positive. The largest absolute probability difference between the laws on $R(c)$ and $R(0)$ is attained by the difference of their nested domains. For $c\le0$, put $\ell=-2c$, $h=(\sqrt{\ell^2+4}-\ell)/2$. The difference is $1-h(3+h^2)/4$. For $c\ge0$, put $m=\min(c,1)$. The difference is $(3m-m^3)/(2+3m-m^3)$. Thus it vanishes at contact, equals $1/2$ for $c\ge1$, and its ratio to $|c|$ tends to $3/2$ as $c\to0$ from either side.
:::

::: proof
Completing the square in the two depths gives the chart above. Its constant Jacobian cancels in the normalized reference. In that chart the multiplier and the slack become $\ell_\varepsilon=\mu/\sqrt{a\varepsilon}$ and $\delta_\varepsilon=s_*\sqrt{a/\varepsilon}$, with $\ell_\varepsilon\delta_\varepsilon=0$. The moving domain is $R(\delta_\varepsilon-\ell_\varepsilon/2)$. The uniform multiplier and deficit estimates identify this parameter's limit as $\sqrt a\,\kappa$. Integrating circular slices gives the two volume formulas. The regions are nested with continuous positive volumes, so their normalized probabilities converge uniformly over events. Apply the signed physical comparison before taking the limit. At the common minimizing depths, positive angular separation forces the determinant of two minimizing directions to vanish. Reversing the reference direction reverses the sample direction at the same circle parameter. Both the directional Hessian and the signed determinant are preserved, so the conditioning event and coordinate readings give the same pushforward measure. When $c<0$, using $Z=(-2c)U$ gives the active reference domain with $\alpha=(-2c)^{-2}$. The full proof is checked by the Lean kernel.
:::

## Depth Localization Along Arbitrary Cap Paths

Use $W(t)$, $P_{\mathrm{gap}}$ and the weights of [@thm-app-m-nyman-all-path-weak-gap]. Let $z(w)$ be the scalar optimizer from [@thm-app-m-nyman-optimal-profile-half-gap].

::: {.theorem #thm-app-m-nyman-all-path-localization title="Hessian sample depths along arbitrary cap paths" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/AllPathSampleLocalization.all_path_near_minimizers_localize"}
Suppose $t\downarrow0$ and $c(t)\to\rho$. Take any eventually feasible path with depths $0<u<v\le1$ and a Euclidean unit direction. Write $H(t)$ for its normalized directional Hessian and $Q(t)$ for the capped infimum. If $(H(t)-Q(t))/(t^2P_{\mathrm{gap}}(W(t)))\to0$, then
$$
\frac{v-u}{2t z(W(t))}\longrightarrow1,
\qquad
\frac{1-(u+v)/2-t\max(W(t),z(W(t)))}{t z(W(t))}
\longrightarrow0.
$$
:::

::: proof
Along a subsequence with convergent offset in the extended real line, extend the cap and sample away from the chosen times by a cap in the same regime and feasible approximate minimizers. At a finite offset, the scalar optimizer is positive and continuous. When the offset tends to positive infinity, the optimizer is eventually constant. For $w<0$ the stationary equation gives $(-w)z(w)^4=3b/(2D)-(A+D)z(w)^5/D$. It follows that $(-w)^{1/4}z(w)\to(3b/(2D))^{1/4}$ as $w\to-\infty$. Thus $t z(W(t))$ is asymptotic to the subcritical length multiplied by $(3b/(2D))^{1/4}$. The three regime-specific localization results give the same relative limits. The full proof is checked by the Lean kernel.
:::

The limits apply to the oscillating cap in the relative value law and to paths that repeatedly revisit a finite offset. The finite-scale localization theorem below gives a uniform bound on the sample errors in terms of the cap, scale and Hessian excess. See [@thm-app-m-nyman-finite-scale-localization].

## Relative Error of the Scalar Trial

::: {.theorem #thm-app-m-nyman-relative-profile-stability title="Sharp relative stability of the scalar half-gap" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/RelativeProfileStability.sharp_relative_profile_stability"}
Use the profile $F_w$ and its positive minimizer $z(w)$ from [@thm-app-m-nyman-optimal-profile-half-gap], with $A,b,D>0$. Put $P(w)=F_w(z(w))>0$, $r=y/z(w)$, and $e=(F_w(y)-P(w))/P(w)$. For every real $w$ and every $y>0$,
$$
e \ge \frac{r^{-3}+3r-4}{4},
\qquad
(r-1)^2\le\frac{16}{9}e(1+e).
$$
For each fixed $r>0$, the excess at $y=r z(w)$ tends to $(r^{-3}+3r-4)/4$ as $w\to-\infty$. Any fixed $r\ne1$ gives sharpness of the coefficient $1/4$.
:::

::: proof
At the minimizer, subtracting the tangent to the inverse cube gives the remainder $(b/z^3)(r^{-3}+3r-4)$. The other tangent remainders are nonnegative. The centered radial value at $z$ is at most $2Dz(z-w)_+$, and the stationary equation then gives $P(w)\le4b/z^3$. The identity $r^{-3}+3r-4=(r-1)^2(3/r+2/r^2+1/r^3)$ gives $3(r-1)^2\le 4re$. Since $3r-4\le4e$, this yields the squared error bound. For $w<0$, the extra terms in the exact numerator and denominator divided by $b/z^3$ are proportional to $z^5$, which tends to zero. The full proof is checked by the Lean kernel.
:::

With $A=b=D=1$, the bounds for $r=1/2$ and $r=2$ are $e\ge11/8$ and $e\ge17/32$, respectively. Both become equalities in the limit $w\to-\infty$. The assumption $b>0$ gives a positive minimum in the relative normalization. With $b=0$ and $w=0$ the infimum is zero and unattained. The assumption $D>0$ gives the shrinking half-gap used for sharpness. With $D=0$ the profile is independent of $w$, and at $r=2$ its relative excess is $29/20$. A finite-scale bound for Hessian samples requires an estimate of the error between the actual Hessian and the scalar profile in the corresponding normalization.

## Finite-Scale Error of the Radial Term

::: {.theorem #thm-app-m-nyman-finite-scale-radial title="Relative comparison of the centered radial curvature" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleRadialComparison.finite_scale_radial_comparison"}
Let $\rho\in(0,1)$ solve $40-76\rho+53\rho^2-24\rho^3=0$. For $0<c<1$ and $0<m\le1$, write $d=\rho/c$ and $z=\min(1,d)$. With
$$
f_c(m)=\frac{8-7cm+6c^2m^2}{2(1-cm)m^5},
\qquad R=(m-d)^2-(z-d)^2,
\qquad D=\frac{\rho(76-106\rho+72\rho^2)}{4(1-\rho)^2},
$$
there are constants $C\ge0$ and $\eta>0$ such that whenever $|c-\rho|+1-m<\eta$,
$$
R\ge0,\qquad |f_c(m)-f_c(z)-DR|\le C(|c-\rho|+1-m)R.
$$
:::

::: proof
The derivatives of $f_c(x)$ and $(x-d)^2$ share a factor $x-d$, which is nonzero strictly between $m$ and $z$ when they differ. Cauchy's mean value theorem compares both differences at the same intermediate point. The resulting coefficient is smooth near $(c,x)=(\rho,1)$ and equals $D$ there. The intermediate depth is at distance at most $\max(1-m,1-z)$ from one, with $1-z\le |c-\rho|/c$. A local Lipschitz bound gives the stated error. When $m=z$, both differences vanish. The full proof is checked by the Lean kernel.
:::

With $m=1-tr$ and $d=1-tw$, the reference difference divided by $t^2$ is $(r-w)^2-(-w)_+^2$. The bound remains relative to this difference when the two squares nearly cancel. For $c=\rho/(1+s)$, $t=s^2$ and $m=1-s^2$, the offset is $w=-1/s$ and $R=s^3(2+s)$.

## Half-Gap and Directional Control of the Anchor Term

::: {.theorem #thm-app-m-nyman-finite-scale-anchor title="Finite-scale bounds for the anchor Hessian" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleAnchorComparison.finite_scale_anchor_comparison"}
Let $\rho$ be a real root of the cubic above. The root is unique and lies in $(0,1)$. Take $0<c<1$, a mean depth $m$ and a half-gap $g$ with $0\le g<m$ and $m+g\le1$. Set $E=|c-\rho|+1-m$ and $A=(30\rho^2-33\rho+36)/(1-\rho)$. Write $H_{\mathrm a}(c,m,g;d)$ for the anchor-only normalized line Hessian at depths $(m-g,m+g)$ in direction $d$. There exist $C\ge0$, $\kappa>0$ and $\eta>0$, uniform over these caps and depths, such that for $E<\eta$ and every Euclidean unit direction $d=(d_1,d_2)$,
$$
H_{\mathrm a}(c,m,g;d)\ge f_c(m)+(A-CE)g^2+\kappa(d_1+d_2)^2.
$$
In the unit anti-diagonal direction $d_-=(1,-1)/\sqrt{2}$,
$$
H_{\mathrm a}(c,m,g;d_-)\le f_c(m)+(A+CE)g^2.
$$
:::

::: proof
In the orthonormal mean and half-gap directions, the diagonal coefficients have a strictly positive separation at the reference point. Completing the square retains half the local separation. The mixed entry has a factor $g$ whose coefficient vanishes at the reference point. Local Lipschitz bounds and $g\le1-m$ control the error in the half-gap coefficient. The upper bound uses the anti-diagonal direction directly. The full proof is checked by the Lean kernel.
:::

After subtracting $f_c(z)$, the radial comparison and the anchor estimates give the principal part $DR+Ag^2$ for the centered anchor Hessian, with coefficient error bounded by a constant times $E(R+g^2)$. The lower bound for an arbitrary unit direction retains $\kappa(d_1+d_2)^2$, and the upper bound uses the anti-diagonal direction.

## The Inverse-Cube Term Near Collision

::: {.theorem #thm-app-m-nyman-finite-scale-gap title="Uniform finite-scale bound for the inverse-cube Hessian" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleGapComparison.finite_scale_gap_comparison"}
Fix $\rho\in(0,1)$ and put $b=(\rho^2-2\rho+4)/(4(2-\rho)(1-\rho))$. Take $0<c<1$, $0<u<v\le1$ and $s\in[0,1]$, and write $g=(v-u)/2$ and $E=|c-\rho|+1-u$. Let $H_s(c,u,v;d)$ be the mixture of the inner-only and outer-only normalized line Hessians in direction $d$ with weights $s$ and $1-s$. There exist $C\ge0$ and $\eta>0$, depending only on $\rho$, such that for $E<\eta$ and every Euclidean unit direction $d=(d_1,d_2)$,
$$
\left|g^3 H_s(c,u,v;d)-b\left(1-\frac{(d_1+d_2)^2}{2}\right)\right|\le CE.
$$
:::

::: proof
Write each pure cost as a smooth numerator divided by the depth difference. Taking two derivatives along the line and multiplying by $g^3$ leaves a factor $g^2$ on the second derivative of the numerator and a factor $g$ on its first derivative. The remaining term is the numerator times $((d_2-d_1)/2)^2$. Both numerators equal $2b$ at collision. A local Lipschitz bound and derivative operator norm bounds give the same error estimate for the two pure weights, and convex averaging preserves it. The full proof is checked by the Lean kernel.
:::

The inverse-cube estimate quantifies the directional loss. At low excess, the anchor mean penalty absorbs it.

## Directional Control and an Optimal-Profile Trial

::: {.theorem #thm-app-m-nyman-finite-scale-weighted title="Finite-scale bounds for the weighted Hessian" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleWeightedComparison.finite_scale_weighted_comparison"}
Let $\rho$ solve the anchor cubic, and use the coefficients $A$, $D$ and $b$ above. For $0<c<1$, take weights $(1,\varepsilon s,\varepsilon(1-s))$ with $\varepsilon\ge0$ and $0\le s\le1$. At feasible depths $(m-g,m+g)$ with $g>0$, let $H$ be the normalized directional Hessian minus $f_c(z)$, with $z=\min(1,\rho/c)$. Set $E=|c-\rho|+1-(m-g)$ and $R=(m-\rho/c)^2-(z-\rho/c)^2$. There exist $C\ge0$, $\kappa>0$ and $\eta>0$, depending only on $\rho$, such that any Euclidean unit direction $d$ with $E<\eta$ and $H\le\kappa/4$ satisfies
$$
H\ge(1-CE)\left(Ag^2+DR+\frac{\varepsilon b}{g^3}\right)
  +\frac{\kappa}{2}(d_1+d_2)^2.
$$

For $\varepsilon=t^5$ with $t>0$, take $W=(1-\rho/c)/t$, let $y(W)$ minimize the centered scalar profile, and let $P(W)$ be its minimum. Put $g=t y(W)$ and $m=1-t\max(W,y(W))$. For sufficiently small $|c-\rho|+t$, these depths are feasible. With the unit anti-diagonal direction, there is a uniform $C'\ge0$ such that
$$
H\le \bigl(1+C'(|c-\rho|+t)\bigr)t^2P(W).
$$
:::

::: proof
Each pure gap Hessian is nonnegative. At low total excess, the anchor bound controls the mean component and the nonnegative gap contribution. The regularized estimate then bounds the coefficient multiplying the directional loss, which uses at most half the anchor penalty. For the upper bound, the scalar optimizer is uniformly bounded, so the proposed trial stays near the reference depths for either sign of the cap offset. Its radial and inverse-cube terms scale exactly. The full proof is checked by the Lean kernel.
:::

## A Uniform Error Bound for the Hessian Infimum

The centered profile controls the curvature across the threshold. At finite scale, a bound on the local Hessian becomes a bound on the whole feasible set once low-excess samples are shown to lie in the range of the local estimate.

::: {.theorem #thm-app-m-nyman-finite-scale-infimum title="Uniform relative error for the weak-gap Hessian infimum" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleWeakGapInfimum.finite_scale_weak_gap_infimum"}
Let $\rho$ be the real root of the anchor cubic. For $0<c<1$, $t>0$, and $s\in[0,1]$, write $Q(c,t,s)$ for the infimum of the normalized Hessian with weights $(1,t^5s,t^5(1-s))$ over $0<u<v\le1$ and Euclidean unit directions. Set $z=\min(1,\rho/c)$ and $W=(1-\rho/c)/t$. Let $P(W)$ be the minimum of the centered scalar profile from [@thm-app-m-nyman-optimal-profile-half-gap], with the threshold coefficients $A$, $b$, and $D$. There exist $C\ge0$ and $\eta>0$ such that, whenever $|c-\rho|+t<\eta$, one has $P(W)>0$ and
$$
\left|\frac{Q(c,t,s)-f_c(z)}{t^2P(W)}-1\right|\le C(|c-\rho|+t).
$$
:::

::: proof
A fixed scalar trial bounds $t^2P(W)$ by a constant times $(|c-\rho|+t)^2$. Below that energy, nonnegativity of the weighted gap contribution brings the anchor excess into the local estimate. The estimate bounds the squared half-gap and the squared displacement of the mean from $z$, so the lower-depth deficit is at most a constant times $|c-\rho|+t$. The radial term for any feasible mean dominates the scalar radial term at the same half-gap. Taking the infimum yields the lower comparison. The feasible optimal-profile trial supplies the upper comparison. The full proof is checked by the Lean kernel.
:::

The estimate allows every real offset $W$ and both pure weight splits. It controls the infimum value.

## Finite-Scale Localization of Near-Minimizing Samples

::: {.theorem #thm-app-m-nyman-finite-scale-localization title="Uniform finite-scale localization of near-minimizing samples" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleWeakGapLocalization.finite_scale_weak_gap_localization"}
Use the same cap, weights and domain as in [@thm-app-m-nyman-finite-scale-infimum]. Let $y_*=y(W)>0$ be the optimizer of the centered profile, with minimum $P(W)>0$. For an admissible sample with Hessian value $H$, put
$$
g=(v-u)/2,qquad m=(u+v)/2,qquad m_*=1-t\max(W,y_*),
\qquad \Delta=|c-\rho|+t+\frac{H-Q(c,t,s)}{t^2P(W)}.
$$
There exist $C\ge0$ and $\eta>0$ such that for $\Delta<\eta$,
$$
\left|\frac{g}{t y_*}-1\right|+\frac{|m-m_*|}{t y_*}\le C\sqrt{\Delta},
\qquad \frac{(d_1+d_2)^2}{t^2P(W)}\le C\Delta .
$$
The constants are uniform across all offsets and weight splits. The Lean statement also supplies the infimum estimate cited above.
:::

::: proof
At low energy the local Hessian comparison retains three nonnegative terms. They are the scalar profile excess at $g/t$, the radial loss from projecting $\rho/c$ onto $m\le 1-g$, and the squared mean-direction component. The finite-scale bound on $Q$ bounds their sum by a constant times $\Delta t^2P(W)$. The relative stability of the scalar profile then bounds the half-gap ratio.

Write $m_g=\min(\rho/c,1-g)$ and set $x=|m-m_g|/(t y_*)$ and $k=(-W)_+/y_*$. The radial loss controls $x^2+2kx$ on the scale $t^2y_*^2$. The optimizer equation bounds $P(W)/y_*^2$ by a constant times $1+k$. Consequently $x^2+2kx\le C_1\Delta(1+k)$. For $k\le1$ use the quadratic term. For $k\ge1$ the linear term gives $x\le C_1\Delta$, which also gives an $O(\sqrt{\Delta})$ bound for small $\Delta$. Finally, $|m_g-m_*|\le|g-t y_*|$ by the Lipschitz property of the maximum. The full proof is checked by the Lean kernel.
:::

The estimate applies to actual samples arbitrarily close to the infimum, including at the cap switch and for both pure weights.

## The Depth Exponent Is Optimal

::: {.theorem #thm-app-m-nyman-finite-scale-depth-exponent title="A feasible sample family attaining the square-root depth scale" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleDepthSharpness.finite_scale_depth_exponent_witness"}
Fix $c=\rho$ and $s=0$. Let $z=y(0)>0$ be the minimizer of $F_0(y)=(A+D)y^2+b/y^3$ and put $P(0)=F_0(z)$. For all sufficiently small $\varepsilon>0$, the choice
$$
t=\varepsilon^3,\qquad g=t z(1+\varepsilon),\qquad
m=1-g,\qquad d=(1,-1)/\sqrt2
$$
gives a feasible sample with depths $u=m-g$ and $v=m+g$. For this sample, with actual Hessian $H$ and infimum $Q(\rho,t,0)$, there is a constant $C\ge0$ such that
$$
0<\Delta=t+\frac{H-Q(\rho,t,0)}{t^2P(0)}\le C\varepsilon^2,qquad
\left|\frac{g}{t z}-1\right|=\frac{|m-(1-t z)|}{t z}=\varepsilon .
$$
:::

::: proof
The scalar stationarity equation is $2(A+D)z^5=3b$. For $r=1+\varepsilon$, substitution gives
$$
\frac{F_0(rz)-P(0)}{P(0)}
=(r-1)^2\frac{3r^3+6r^2+4r+2}{5r^3}
\le 3\varepsilon^2.
$$
The anti-diagonal upper estimate at the perturbed gap and the lower bound on the actual infimum have relative error of order $t$. Since $t=\varepsilon^3$, their errors fit inside a quadratic bound. Both depth equalities follow from the explicit sample. Lean checks the feasibility and the stated inequalities.
:::

For any $\alpha>1/2$, the ratio of either depth error to $\Delta^\alpha$ is at least $C^{-\alpha}\varepsilon^{1-2\alpha}$ and is unbounded as $\varepsilon\downarrow0$. This proves optimality of the depth exponent in [@thm-app-m-nyman-finite-scale-localization]. The sample uses the anti-diagonal direction, whose component sum is zero.

## The Squared Direction Exponent Is Optimal

Keep the depths at the unperturbed scalar recovery sample and vary the unit direction.

::: {.theorem #thm-app-m-nyman-finite-scale-direction-exponent title="A feasible sample family attaining the squared direction scale" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/FiniteScaleDirectionSharpness.finite_scale_direction_exponent_witness"}
Fix $c=\rho$ and $s=0$. Take the scalar minimizer $z>0$ from the previous section, with $P(0)=F_0(z)>0$. For every sufficiently small $\varepsilon>0$, put $t=\varepsilon^3$ and use the depths $(u,v)=(1-2tz,1)$. There is a constant $C\ge0$, independent of $\varepsilon$, such that for each such $\varepsilon$ one can choose a Euclidean unit direction $d$ with $0<u<v\le1$ and the bounds below. Here $H$ is the directional Hessian of the normalized cost at the selected sample. The infimum $Q$ ranges over all depth pairs $0<u<v\le1$ and all Euclidean unit directions at the same cap and weights.
$$
0<\Delta=t+\frac{H-Q(\rho,t,0)}{t^2P(0)}\le C\varepsilon^2,\qquad
\frac{(d_1+d_2)^2}{t^2P(0)}=\frac{2\varepsilon^2}{P(0)} .
$$
:::

::: proof
At the common depth point, write $d_-=(1,-1)/\sqrt2$ and $d_+=(1,1)/\sqrt2$, and set $a=t\varepsilon$. Choose the smaller Hessian of the two directions $\sqrt{1-a^2}d_-\pm a d_+$. Both are unit directions with squared component sum $2a^2$. Averaging their Hessians cancels the cross terms and leaves $(1-a^2)H(d_-)+a^2H(d_+)$.

The anti-diagonal recovery sample has normalized excess $O(t)$ above the infimum. In the pure mean direction the anchor term stays bounded as the depths approach $(1,1)$, and the leading inverse-cube gap term vanishes. The gap remainder is $O((tz)^{-2})$, so the outer weight $t^5$ makes it $O(t^3)$. The pure anchor gives a uniform lower bound on $Q$, so $H(d_+)-Q$ is bounded above. Multiplying by $a^2$ and dividing by $t^2P(0)$ gives a contribution of order $\varepsilon^2$. The full proof is checked by the Lean kernel.
:::

For any $\alpha>1$, the ratio of the normalized squared direction error to $\Delta^\alpha$ is at least $2\varepsilon^{2-2\alpha}/(P(0)C^\alpha)$, which is unbounded as $\varepsilon\downarrow0$. This family fixes the cap $c=\rho$ and split $s=0$ while the outer weight $t^5$ varies with scale. It shows that the uniform squared direction exponent $1$ in [@thm-app-m-nyman-finite-scale-localization] is optimal.

## Optimizing the Direction at Fixed Recovery Depths

::: {.theorem #thm-app-m-nyman-signed-directional-gain title="Signed tilt and fourth-order gain at fixed recovery depths" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/SignedDirectionGain.signed_directional_gain"}
Fix $c=\rho$ and $s=0$, with $N(\rho)=0$ for $N(c)=40-76c+53c^2-24c^3$. For any fixed $z>0$, use depths $(1-2tz,1)$ and weights $(1,0,t^5)$. Let $H_t(d)$ be the directional Hessian of the cap-normalized cost at those depths. In the orthonormal basis $e_m=(1,1)/\sqrt2$ and $e_g=(-1,1)/\sqrt2$, write
$$
H_t(ae_m+be_g)=A_ta^2+2B_tab+Q_tb^2 .
$$
Here $A_t=H_t(e_m)$, $Q_t=H_t(e_g)$, $B_t=(H_t((0,1))-H_t((1,0)))/2$, and $\lambda_t$ is the infimum over $a^2+b^2=1$ at the prescribed depths. Let $G$ be the pure anchor Hessian at $(1,1)$ in direction $e_m$ minus its value in direction $e_g$, and set $K=\rho N'(\rho)z^2/[2(1-\rho)^2]$. Then $G>0$, $K<0$, and as $t\downarrow0$,
$$
A_t-Q_t\to G,\qquad \frac{B_t}{t^2}\to K,\qquad
\frac{Q_t-\lambda_t}{t^4}\to\frac{K^2}{G}.
$$
There are real functions $a_t,b_t$ for which the depths are feasible and $a_te_m+b_te_g$ attains $\lambda_t$ with $a_t^2+b_t^2=1$ and $b_t>0$ for all sufficiently small $t>0$. This choice satisfies $a_t/t^2\to-K/G$.
:::

::: proof
The leading inverse-cube terms of the outer Hessian agree on the two coordinate directions. Their difference is $O((tz)^{-2})$, so the outer mixed entry after weighting by $t^5$ is $O(t^3)$. The anchor term uses the polynomial expansion
$$
-\frac{N(\rho(1-g))}{g}
=\rho N'(\rho)-(53-72\rho)\rho^2g-24\rho^3g^2,\qquad g=tz .
$$
This yields the limit $K$, which is negative since $N'(\rho)=-72(\rho-53/72)^2-2663/72$. The weighted outer diagonal entries tend to zero, and the anchor diagonals tend to their collision values with positive difference $G$.

For $D_t=A_t-Q_t>0$, set $E_t=2B_t^2/(\sqrt{D_t^2+4B_t^2}+D_t)$. The identity $E_t(D_t+E_t)=B_t^2$ makes the difference between the directional Hessian and $Q_t-E_t$ equal to $(\sqrt{D_t+E_t}\,a+B_tb/\sqrt{D_t+E_t})^2$ on the unit circle. The normalized vector proportional to $(-B_t,D_t+E_t)$ makes the square zero and has positive gap component. Taking the limits gives the stated gain and tilt. The full proof is checked by the Lean kernel.
:::

The fourth-order gain compares directions at the common depth pair $(1-2tz,1)$. The comparison after both objectives optimize the depths is given in [@thm-app-m-nyman-global-directional-gain].

## The Directional Gain Survives Depth Optimization

::: {.theorem #thm-app-m-nyman-global-directional-gain title="Fourth-order difference of the depth-optimized infima" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/GlobalDirectionGain.global_directional_gain"}
Fix $c=\rho$ and $s=0$ with weights $(1,0,t^5)$. Let $I_g(t)$ be the infimum of the actual directional Hessian in direction $e_g=(-1,1)/\sqrt2$ over all depths $0<u<v\le1$. Let $I(t)=Q(\rho,t,0)$ be the infimum over the same depth pairs and all Euclidean unit directions. Take the positive minimizer $z=y(0)$ of the scalar profile $F_0$ and define $G$ and $K$ as in [@thm-app-m-nyman-signed-directional-gain] with this $z$. Then $G>0$, $K<0$, and
$$
\lim_{t\downarrow0}\frac{I_g(t)-I(t)}{t^4}=\frac{K^2}{G}.
$$
:::

::: proof
Choose a feasible sample within $t^5$ of each infimum. The anti-diagonal recovery trial and the lower bound on $I(t)$ give $I_g(t)-I(t)=O(t^3)$, so the normalized excess tends to zero for both samples. The localization estimate yields $g/t\to z$ and $(1-m)/t\to z$ along both depth paths.

The anchor mixed entry contains one factor of the half-gap $g$ and a first-order factor of the mean deficit $1-m$. Their product divided by $t^2$ tends to $z^2$. In the outer mixed entry the common inverse-cube terms cancel, and the finite-scale estimate bounds the remainder by a constant times $(1-u)/g^3$. Multiplication by $t^5$ gives $o(t^2)$ along either path. The diagonal difference tends to $G$. Substitution into the rationalized two-dimensional minimum gives the limit $K^2/G$ for the gain divided by $t^4$ along each path.

At the sample chosen for $I_g$, the pointwise directional gain minus $t^5$ bounds $I_g-I$ below. At the sample chosen for $I$, the pointwise gain plus $t^5$ bounds $I_g-I$ above. After division by $t^4$, both bounds have the same limit. Lean checks the comparison using approximate minimizers.
:::

## The Two Infima Have the Same Cubic Correction

::: {.theorem #thm-app-m-nyman-cubic-depth-infima title="Common cubic correction at the radial threshold" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/CubicDepthInfima.cubic_depth_infima"}
Keep the cap $\rho$, weights $(1,0,t^5)$, and the two infima from [@thm-app-m-nyman-global-directional-gain]. Write $f(m)$ for the anti-diagonal anchor curvature at repeated depth $m$. Let $a(m)$ be the coefficient of the squared half-gap there, $d(m)$ the radial coefficient in $f(m)-f(1)=(m-1)^2d(m)$, and $b(m)$ the leading inverse-cube coefficient of the outer Hessian. These are the Lean functions anchorScaleCoefficient, radialCoefficient and leadingGap with cap $\rho$ and, for the radial coefficient, reference threshold $\rho$. Let $z>0$ minimize $F_0(y)=(a(1)+d(1))y^2+b(1)/y^3$ over $y>0$ and set $P=F_0(z)$. For each $J\in\{I_g,I\}$,
$$
\lim_{t\downarrow0}\frac{J(t)-f(1)-t^2P}{t^3}
=-z^3\bigl(a'(1)+d'(1)\bigr)-\frac{b'(1)}{z^2}.
$$
:::

::: proof
On a localized depth path, set $r=g/t$ and $q=(1-m)/t$, so $r,q\to z$. The anchor Hessian is the sum of $f(m)$ and $g^2$ times a smooth function of $(m,g^2)$ that equals $a(m)$ at zero gap. Subtract the quadratic terms and divide by $t^3$. The radial and gap contributions tend to $-z^3d'(1)$ and $-z^3a'(1)$, respectively.

Write the outer cost as $R/(2g)$ and multiply its anti-diagonal Hessian by $g^3$. The term $R/2$ contributes a first-order half-gap change of $g\,DR(1,1)[(-1,1)]/2$. The gradient term contributes its negative, and the second-derivative term carries a factor $g^2$. Only the mean derivative of $R(m,m)/2=b(m)$ contributes at first order. After reinstating the weight $t^5$ and subtracting $t^2 b(1)/r^3$, the outer term divided by $t^3$ tends to $-b'(1)/z^2$.

For a feasible $t^5$-approximate minimizer of $I_g$, localization gives $r,q\to z$ and feasibility gives $q\ge r>0$. Since $d(1)>0$, the leading expression $a(1)r^2+d(1)q^2+b(1)/r^3$ is at least $P$. It equals $P$ on the recovery path $(1-2tz,1)$. The two paths bound the normalized restricted infimum with the same limiting value. The relative fourth-order theorem gives $(I_g-I)/t^3\to0$, so $I$ has the same cubic coefficient.
:::

## The Absolute Fourth-Order Coefficients

::: {.theorem #thm-app-m-nyman-quartic-depth-infima title="Fourth-order coefficients of the two infima" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/QuarticDepthInfima.quartic_depth_infima"}
Use the radial threshold, weights $(1,0,t^5)$, optimizer $z$, and coefficients $P$ and $L$ from [@thm-app-m-nyman-cubic-depth-infima]. The positive optimizer $z$ is unique and satisfies $2(a(1)+d(1))z^5=3b(1)$. Let $S$ be a profile that gives a local $C^3$ extension about every $(0,r)$ with $r>0$ of the anti-diagonal Hessian at depths $(1-2tr,1)$ after subtracting $f(1)$ and dividing by $t^2$ for $t,r>0$ and $2tr<1$. Then $S(0,r)=F_0(r)$ for $r>0$. Set $U(r)=\partial_tS(0,r)$ and $V(r)=\tfrac12\partial_{tt}S(0,r)$, so $U(z)=L$. For $r>0$, the linear coefficient in $t$ and its derivative at $z$ are
$$
U(r)=-r^3\bigl(a'(1)+d'(1)\bigr)-\frac{b'(1)}{r^2},\qquad
M=U'(z)=-3z^2\bigl(a'(1)+d'(1)\bigr)+\frac{2b'(1)}{z^3}.
$$
The fourth-order coefficient is
$$
Q=V(z)-\frac{M^2}{2F_0''(z)},\qquad
F_0''(z)=2(a(1)+d(1))+\frac{12b(1)}{z^5}>0.
$$
As $t\downarrow0$, the quotient $(J(t)-f(1)-t^2P-t^3L)/t^4$ tends to $Q$ for $J=I_g$ and to $Q-K^2/G$ for $J=I$, with $K<0$ and $G>0$ as in [@thm-app-m-nyman-global-directional-gain]. The joint coefficient is strictly smaller.
:::

::: proof
Write $r=g/t$ and $q=(1-m)/t$. The exact anchor decomposition and the pole-regularized outer Hessian give a smooth normalized Hessian near $(t,r,q)=(0,z,z)$. Its zero-time value is $a(1)r^2+d(1)q^2+b(1)/r^3$, so its partial derivative in $q$ at $(0,z,z)$ is $2zd(1)>0$. Close to this point the objective increases with $q$ at fixed $t,r$. Feasibility gives $q\ge r$, and setting $q=r$ preserves feasibility for small positive $t$ near the optimizer.

Along the boundary with fixed $r>0$, the cubic path formula gives the right slope of $S(t,r)$ at zero. Since $S$ is smooth there, this slope equals $U(r)$. Differentiating the formula for $U$ in $r$ gives $M$.

On this boundary the stationary equation $\partial_rS(t,y(t))=0$ has a smooth solution with $y(0)=z$. The positive second derivative in $r$ makes the branch a local minimum, with $y'(0)=-M/F_0''(z)$. A feasible trial on the branch bounds $I_g$ above. A $t^5$-approximate minimizer of $I_g$ is localized near $(0,z,z)$. Moving it to the boundary and then to the stationary branch cannot increase its value. The difference between the trial Hessian and $I_g$ is therefore at most $t^5$.

For $W(t)=S(t,y(t))$, stationarity gives $W'(t)=\partial_t S(t,y(t))$. Differentiating once more gives $W''(0)/2=Q$. The common cubic limit identifies $W'(0)=L$. The $t^5$ comparison error vanishes after division by $t^4$, and the relative directional gain supplies the coefficient for $I$.
:::

## The Anti-Diagonal Infimum Is Attained at a Unique Depth Pair

::: {.theorem #thm-app-m-nyman-restricted-depth-attainment title="Unique restricted depth minimizer" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/RestrictedDepthAttainment.restricted_depth_attainment"}
Keep the radial threshold, weights $(1,0,t^5)$, and normalized Hessian in the anti-diagonal direction from [@thm-app-m-nyman-quartic-depth-infima]. There is a depth ratio $y$, of class $C^2$ at zero, with
$$
y(0)=z,\qquad y'(0)=-\frac{M}{F_0''(z)}.
$$
The same branch satisfies $\partial_rS(t,y(t))=0$ in a two-sided neighborhood of zero. For every sufficiently small $t>0$, the feasible depth pair $x_t=(1-2ty(t),1)$ attains $I_g(t)$. Every other feasible pair has strictly larger Hessian in this direction. In particular the minimizing half-gap is $tz-t^2M/F_0''(z)+o(t^2)$.
:::

::: proof
The finite-scale depth estimate applies to every feasible pair with value below $I_g(t)+t^5$. Indeed, its normalized excess over the joint infimum is bounded above by
$$
t+\frac{I_g(t)-I(t)+t^5}{t^2P},
$$
which tends to zero by [@thm-app-m-nyman-global-directional-gain]. Thus all these pairs have $(g/t,(1-m)/t)$ close to $(z,z)$ uniformly at a fixed small $t$.

Within this sublevel set, a pair with $q=(1-m)/t>r$ strictly decreases its Hessian upon moving to $q=r$ at fixed $r=g/t$. The normalized boundary Hessian has positive second derivative in $r$ near $(0,z)$, so its stationary branch $y(t)$ strictly improves every other nearby boundary point. The implicit derivative of $\partial_rS(t,y(t))=0$ gives the displayed formula for $y'(0)$.

Feasible pairs with values arbitrarily close to the infimum lie in this same sublevel set. The comparisons give $H_t(x_t)\le I_g(t)$, and feasibility gives the opposite inequality. Within the sublevel, equality requires $q=r=y(t)$. Outside the sublevel the value is at least $I_g(t)+t^5$.
:::

This result applies at the radial threshold for sufficiently small positive scales in the fixed anti-diagonal direction.

## Joint minimizers and the shift in depth

When direction is included in the minimization, the depths still lie on the same boundary. The optimal direction and the depth ratio along that boundary both change.

::: {.theorem #thm-app-m-nyman-joint-depth-direction title="Joint minimizers and displacement from the anti-diagonal minimum" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/JointDepthDirection.joint_depth_direction_attainment"}
Use the radial threshold, weights $(1,0,t^5)$, and normalization of [@thm-app-m-nyman-quartic-depth-infima]. Allow depths $0<u<v\le 1$ and directions on the Euclidean unit circle. Let $e_m=(1,1)/\sqrt2$ and $e_g=(-1,1)/\sqrt2$. For every sufficiently small $t>0$, the joint infimum $I(t)$ is attained at the unique depth pair $(1-2ty_J(t),1)$ and at exactly two directions $d_t$ and $-d_t$. Choose $d_t=a(t)e_m+\beta(t)e_g$ with $\beta(t)>0$. If $y_g$ is the exact minimizing anti-diagonal branch in [@thm-app-m-nyman-restricted-depth-attainment], then $y_J$ and $y_g$ are both $C^2$ at zero and satisfy

$$
y_J(0)=y_g(0)=z,\qquad
y_J'(0)=y_g'(0)=-\frac{M}{F_0''(z)}.
$$

With the mixed-entry coefficient $K$ and collision diagonal separation $G$ of [@thm-app-m-nyman-global-directional-gain], the limits as $t\downarrow 0$ are

$$
\frac{a(t)}{t^2}\longrightarrow -\frac{K}{G},
\qquad
\frac{y_J(t)-y_g(t)}{t^2}\longrightarrow
\frac{4K^2}{z G F_0''(z)}.
$$
:::

::: proof
Both scaled depth coordinates tend uniformly to $z$ on the sublevel set below the joint infimum plus $t^5$. The directional Hessian has positive diagonal separation there, and its mixed entry is $t^2$ times a smooth function. Exact minimization on the unit circle gives two opposite directions and subtracts $t^4$ times a smooth function from the anti-diagonal Hessian. After division by $t^2$, this correction preserves the zero-scale deficit derivative and the first derivatives of the radial stationary equation. On the localized sublevel, the resulting comparison moves the minimizing depth to the boundary, where the positive second derivative gives a unique radial minimum.

At zero scale, the gain coefficient along the boundary varies with the half-gap ratio $r$ as $K^2(r/z)^4/G$. Comparing the two stationary equations and applying the mean-value theorem between their solutions gives the displacement coefficient. The full proof is checked by the Lean kernel.
:::

Both branches have upper depth $1$. The lower depth of the joint minimizer lies $8K^2t^3/(zGF_0''(z))+o(t^3)$ below that of the restricted minimizer. The comparison applies to sufficiently small positive scales at cap one, the radial threshold, and the stated weights.
