# Angular Branch Disagreement at a Moving Cap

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

For a moving cap $c=\rho/(1-tW)$ in $[0,1]$, take $d_0=d_*$ and $L=Q+\varepsilon t^2$ to obtain the density for the conditioning in [@thm-app-m-nyman-contact-signed-joint-distribution]. The two branches can disagree for a quadratic threshold. For the unit reference direction $(1,0)$, use the quadratic form $2xy$ in direction components $(x,y)$. At $t=1$ and $b=1/2$, the two inverse directions have the same $y=1/2$ and opposite $x=\pm\sqrt3/2$, so only one passes the strict threshold $2xy<0$. For the anchored Hessian, the density formula uses its actual indicators.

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

## Prescribed thresholds in the signed chart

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

## Volume at a fixed scaled excess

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

## Small-excess behavior of the coefficient

::: {.theorem #thm-app-m-nyman-contact-branch-small-excess title="Small-excess asymptote of the disagreement coefficient" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchSmallExcess.moving_cap_branch_disagreement_small_excess"}
Let $K(\varepsilon)$ be the depth integral in [@thm-app-m-nyman-contact-branch-disagreement-coefficient], with the same radial root, $A$, $k$ and $G_0$. Then
$$
\lim_{\varepsilon\downarrow0}\frac{K(\varepsilon)}{\varepsilon^{3/2}}
=\frac{16k}{3G_0\sqrt{5A}}>0.
$$
:::
::: proof
The stationary identity $2Ak^5=3B$ factors the radial part of $F$ as $A(r-k)^2$ times $1+(6kr^2+4k^2r+2k^3)/(3r^3)$. This factor is at least one on $r>0$ and tends to five at $k$. The radial-root equation also gives $|c_0(r,q)|=2Dr|q-k|$ on $r>0$.

Set $r=k+\sqrt{\varepsilon}\,u$, $q=k+\sqrt{\varepsilon}\,v$. The area factor is $\varepsilon$, and $|q-k|=\sqrt{\varepsilon}\,|v|$. The scaled support lies in a fixed rectangle by the quadratic bound. Its indicators converge off the ellipse boundary, which has zero area. Dominated convergence then gives $8Dk/G_0$ times the integral of $|v|$ over $u\le v$, $5Au^2+Dv^2<1$. The map $(u,v)\mapsto(-u,-v)$ preserves the weight and interchanges the two halves. Integrating over $v$ at fixed $u$ gives $(1-5Au^2)/D$ on the full ellipse. Integrating this over $|u|<1/\sqrt{5A}$ and taking half yields $2/(3D\sqrt{5A})$.
:::

In the volume interpretation, first take $t\downarrow0$ at each fixed $\varepsilon>0$, then take $\varepsilon\downarrow0$. The behavior along varying thresholds $\varepsilon=\varepsilon(t)$ requires a joint estimate.

## Joint limit of the disagreement volume

The fixed-excess coefficient takes the small-scale limit first. When the excess also shrinks, the distance from the actual minimizing depth to the depth boundary can be comparable to the radius of the shrinking sublevel.

::: {.theorem #thm-app-m-nyman-contact-joint-branch-limit title="The rate-dependent disagreement volume" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchJointLimit.nominal_joint_branch_limit"}
Use the same radial root, nominal offset $W=k$, weights $(1,0,t^5)$, and signed-chart set $E_{t,\varepsilon}$, with a reference direction attaining $Q$ for all sufficiently small positive $t$. Let $s(t)=\sqrt{\varepsilon(t)}>0$ tend to zero and write $M=W_*'(0)<0$ for the contact slope. If $t/s(t)\to L<\infty$, then
$$
\lim_{t\downarrow0}\frac{\operatorname{vol}(E_{t,\varepsilon(t)})}{t\,s(t)^3}
=\frac{8Dk}{G_0}\int_{\{5Au^2+Dv^2<1,\ u-v\le(-M)L\}} |v|\,du\,dv.
$$
At $L=0$, the limit is $16k/(3G_0\sqrt{5A})$. If $t/s(t)\to+\infty$, or if $(-M)L\ge\sqrt{1/(5A)+1/D}$, the full ellipse contributes and the limit is $32k/(3G_0\sqrt{5A})$.
:::

::: proof
Center the scaled depths at a minimizer $(r_*,q_*)$ and write $(r,q)=(r_*,q_*)+s(u,v)$. The depth condition $r\le q$ becomes $u-v\le(q_*-r_*)/s$, with $(q_*-r_*)/t\to-M$. At feasible centered depths, evaluate the Hessian in the reference direction, subtract $Q$, and divide by $t^2s^2$. The quotient tends to $5Au^2+Dv^2$. The mixed Hessian entry vanishes at the reference depth, and its centered difference quotient with divisor $t^2s$ tends to $2Dkv$.

The exact reflected slice width divided by $ts$ tends to $8Dk|v|/G_0$ inside the clipped sublevel. The slices vanish in the limit off the sublevel and its boundary. A fixed ball contains their rescaled depth support, and a uniform bound on the normalized widths gives dominated convergence. The depth Jacobian contributes $s^2$. Central inversion splits the weight equally at $L=0$. The maximum of $u-v$ on the closed ellipse is $\sqrt{1/(5A)+1/D}$, which gives the saturation threshold. The volume is the same for either sign of the minimizing direction.

The full proof is checked by the Lean kernel.
:::

The joint result uses the nominal offset $W=k$. Along rates with $L=0$ it recovers the constant from [@thm-app-m-nyman-contact-branch-small-excess], while the faster-shrinking-excess regime with $L=+\infty$ gives twice that constant.

## Finite relative rates for the moving offset

Let the offset $W(t)$ vary with scale, giving the moving cap $c(t)=\rho/(1-tW(t))$. The local contact threshold $W_*$ is twice continuously differentiable at zero and satisfies $W_*(0)=k$. For positive scales sufficiently near $(0,k)$, the Hessian infimum $Q$ is attained. All minimizers share the same restored depth pair, whose upper depth equals 1 exactly when $W\le W_*(t)$.

::: {.theorem #thm-app-m-nyman-contact-finite-relative title="Disagreement volume at a finite relative contact rate" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchFiniteLimit.finite_relative_branch_limit"}
Fix the same radial root and weights $(1,0,t^5)$. Let $E_{t,s^2}$ be the disagreement set of the two strict gates at threshold $Q+s^2t^2$ in signed coordinates. Suppose $W(t)\to k$, $s(t)>0$, $s(t)\to0$, and $(W(t)-W_*(t))/s(t)\to L\in\mathbb R$. Write $H=5A$, $a=HD/(H+D)$, and $x_+=\max(0,x)$. For every eventually attaining reference direction,
$$
\lim_{t\downarrow0}\frac{\operatorname{vol}(E_{t,s^2})}{t\,s^3}
=\frac{8Dk}{G_0}\int_{\{u-v\le L_+,\ Hu^2+Dv^2+2a(-L)_+(v-u)<1\}}|v|\,du,dv.
$$
Volume means Lebesgue measure in the signed chart.
:::

::: proof
Center at the actual minimizing depth and set $(r,q)=(r_*,q_*)+s(u,v)$. The rescaled gap $(q_*-r_*)/s$ tends to $L_+$ and the rescaled contact multiplier $\mu/s$ tends to $2a(-L)_+$. The two estimates use the same threshold because each characterizes contact by the upper depth of the actual minimizer equaling 1. Complementarity $\mu(q_*-r_*)=0$ reduces the multiplier term to $\mu s(v-u)$. The centered change in the mixed entry divided by $t^2s$ tends to $2Dkv$. Away from the null cut line and energy boundary, the exact reflected slice width divided by $ts$ tends to $8Dk|v|/G_0$ inside the region and to zero outside. The depth change of variables contributes $s^2$. Uniform bounds on the rescaled depth support and normalized slice width give dominated convergence.

The full proof is checked by the Lean kernel.
:::

At $L=0$ the region is the half ellipse and recovers the corresponding constant in [@thm-app-m-nyman-contact-joint-branch-limit]. A finite $L>0$ moves the cut outward. For finite $L<0$ the contact multiplier shrinks the sublevel set on the feasible side.

## Disagreement volume far above the moving contact threshold

::: {.theorem #thm-app-m-nyman-contact-unbounded-inactive title="The full ellipse limit in the inactive regime" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchInactiveLimit.unbounded_inactive_branch_limit"}
Keep the same radial root, weights $(1,0,t^5)$, moving cap $\rho/(1-tW(t))$, and signed disagreement set $E_{t,s^2}$. Let $t\downarrow0$, $W(t)\to k$, and $s(t)\to0$ with $s(t)>0$ eventually. If $(W(t)-W_*(t))/s(t)\to+\infty$, then for every eventually attaining Hessian reference direction,
$$
\lim_{t\downarrow0}\frac{\operatorname{vol}(E_{t,s^2})}{t\,s(t)^3}
=\frac{32k}{3G_0\sqrt H},\qquad H=5A.
$$
Both strict gates use the threshold $Q+s^2t^2$. Volume means Lebesgue measure in the signed chart.
:::

::: proof
The depth gap at the actual minimizer tends to positive infinity in units of $s$, and the contact multiplier is eventually zero. After centering at the minimizer and scaling by $s$, each fixed depth pair is eventually feasible. Away from the unit energy boundary, the normalized exact slice width tends to $8Dk|v|/G_0$ inside the full ellipse $Hu^2+Dv^2<1$ and to zero outside. Uniform support and width bounds justify taking the limit under the integral. The integral of $|v|$ over the full ellipse is $4/(3D\sqrt H)$.

The full proof is checked by the Lean kernel.
:::

## Disagreement volume far below the moving contact threshold

Below the contact threshold, a setback much larger than $s$ makes the normal thickness shrink on its own scale.

::: {.theorem #thm-app-m-nyman-contact-strongly-active title="Disagreement volume in the strongly active regime" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchActiveLimit.strongly_active_branch_limit"}
Keep the same radial root, weights $(1,0,t^5)$ and event $E_{t,\varepsilon}$ in signed coordinates. Let $W(t)\to k$ and $s(t)=\sqrt{\varepsilon(t)}>0$ tend to zero, and put $d(t)=W_*(t)-W(t)$. If $d(t)/s(t)\to+\infty$, then for every eventually attaining reference direction, with $H=5A$,
$$
\lim_{t\downarrow0}\frac{d(t)\operatorname{vol}(E_{t,\varepsilon(t)})}{t\,s(t)^4}
=\frac{2k}{G_0H}.
$$
The volume uses Lebesgue measure in the signed coordinates.
:::

::: proof
Eventually $d>0$, so the minimizing scaled depths satisfy $r_*=q_*$. Put $a=HD/(H+D)$. The contact multiplier satisfies $\mu/d\to2a$. Use $r=r_*+su$ and $q=q_*+su+(s^2/d)z$. The area factor is $s^3/d$ and feasibility is $z\ge0$. The Hessian excess in the reference direction divided by $t^2s^2$ tends to $(H+D)u^2+2az$. The rotated mixed entry vanishes at the reference depth and tends to $2Dku$ after division by $t^2s$.

For $z\ge0$ and $(H+D)u^2+2az<1$, the exact reflected slice width divided by $ts$ tends to $8Dk|u|/G_0$. Outside the closure of this region it tends to zero. The boundary has area zero. The accepting gates give a common bounded support and the uniform mixed-entry estimate gives an integrable bound on the widths. Dominated convergence gives
$$
\frac{8Dk}{G_0}\int_{\{z\ge0,\ (H+D)u^2+2az<1\}} |u|\,du\,dz
=\frac{2k}{G_0H}.
$$

The full proof is checked by the Lean kernel.
:::

The normal scale $s^2/d$ is smaller than the tangential scale $s$. The finite-rate limit in [@thm-app-m-nyman-contact-finite-relative] describes the regime where $d/s$ stays finite.

## A uniform profile across the contact threshold

Along a path, the same moving cap can be above the contact threshold at some scales and below it at others. At each scale, the relative offset determines both the position of the cut and the strength of the contact term.

::: {.theorem #thm-app-m-nyman-contact-uniform-profile title="Uniform approximation of the signed disagreement volume" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchUniformProfile.uniform_contact_branch_profile"}
Fix the same radial root and weights $(1,0,t^5)$. There is a local contact curve $W_*$ that is $C^2$ at zero and satisfies $W_*(0)=k$. For $(t,W)$ near $(0,k)$ with $t>0$, the Hessian infimum is attained. All attaining references share the same restored depth pair, whose upper depth equals 1 exactly when $W\le W_*(t)$. For offset $W$ and positive $s$, use the two strict gates at $Q+s^2t^2$ and let $E$ be their disagreement set in signed coordinates. Write $\kappa=(W-W_*(t))/s$, $H=5A$, $a=HD/(H+D)$ and $x_+=\max(0,x)$. Define
$$
\Phi(L)=\frac{8Dk}{G_0}\int_{\{u-v\le L_+,\ Hu^2+Dv^2+2a(-L)_+(v-u)<1\}} |v|\,du\,dv.
$$
For every $\eta>0$ there is $\delta>0$ such that whenever $0<t,s<\delta$ and $|W-k|<\delta$, every reference attaining the Hessian infimum satisfies
$$
(1+(-\kappa)_+)\left|\frac{\operatorname{vol}(E)}{ts^3}-\Phi(\kappa)\right|<\eta.
$$
The volume is Lebesgue measure in the signed coordinates.
:::

::: proof
The contact term in the integral is nonnegative on its feasible side. The quadratic terms therefore bound both coordinates in a fixed rectangle. The cut line and energy level have area zero, so dominated convergence gives continuity of $\Phi$ at finite $L$. For $L\ge\sqrt{1/H+1/D}$ the cut contains the whole ellipse and $\Phi(L)=32k/(3G_0\sqrt H)$. For $L=-\ell$ with $\ell\to+\infty$, the substitution $v=u+z/\ell$ gives the limiting region $z\ge0$, $(H+D)u^2+2az<1$ and $\ell\Phi(-\ell)\to2k/(G_0H)$.

If the estimate failed, a violating sequence would have a subsequence with distinct scales tending to zero and relative offsets tending to a finite value or to one of the two infinities. The three preceding limits characterize the same contact curve by the upper depth of the minimizer. At unsampled positive scales, fill in $s=t^2$ and the offset difference $W-W_*(t)=Lt^2$ for a finite limit $L$, or $\pm t$ for the respective infinite limits. Choose a minimizing reference there. The resulting path has the same limiting regime and agrees with the samples. The corresponding volume limit and profile limit force the weighted error on the subsequence to tend to zero. In the negative tail the two limits already include the factor $-\kappa$, and the remaining factor is $1+1/(-\kappa)\to1$.

The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-app-m-nyman-centered-finite-scale-rate title="Finite-scale error at and above the contact window" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchActiveRate.centered_finite_scale_comparison"}
Use the radial root, weights, contact curve, disagreement set $E$, and profile $\Phi$ above. There are constants $C\ge0$ and $\delta>0$. If $0<t,s<\delta$, $|W-k|<\delta$, and $\kappa=(W-W_*(t))/s\ge-1$, every reference attaining the Hessian infimum satisfies
$$
\left|\frac{\operatorname{vol}(E)}{ts^3}-\Phi(\kappa)\right|
\le C(t+s+|W-k|).
$$
:::

::: proof
Center the depth coordinates at the actual minimizer and scale them by $s$. The actual and model slices share a fixed bounded region. Completing the square turns the band near the model energy threshold into a circular annulus whose area is proportional to the band width. The region where the feasible cuts differ also lies in a band with a linear area bound. For sufficiently large positive relative offsets, both cuts lie outside the support. Compare the exact angular widths outside the two bands, use the uniform width bound inside them, and integrate over the depths. The full proof is checked by the Lean kernel.
:::

For $\kappa<-1$, the active-side estimate [@thm-app-m-nyman-active-finite-scale-rate] includes a factor of $-\kappa$, reflecting the smaller normal scale.

## The next term at large negative offsets

When $L=-\ell$ and $\ell$ is large, the profile is concentrated near the cut. The quadratic energy along the cut determines the leading term, and the shift of the weight across each section contributes to its first correction.

::: {.theorem #thm-app-m-nyman-contact-active-cubic title="Cubic correction to the tilted contact profile" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactProfileActiveCubic.contact_profile_active_cubic"}
For $H,D,G_0>0$ and $k\in\mathbb R$, use the profile $\Phi$ defined above. Then
$$
\lim_{\ell\to+\infty}\ell^3\left(\Phi(-\ell)-\frac{2k}{G_0H\ell}\right)
=\frac{k(H+D)(H-D)}{3G_0H^2D^2}.
$$
The coefficient vanishes at $H=D$.
:::

::: proof
Set $q=v-u$, $B=H+D$, and $m=H/B$. Completing the square gives the section radius $r^2=(1-aq^2-2a\ell q)/B$ and weight $|x+mq|$. Its integral over $-r<x<r$ is $r^2+(mq)^2-(mq-r)_+^2$. The support endpoint $Q$ satisfies $aQ^2+2a\ell Q=1$ and $\ell Q\to1/(2a)$. The quadratic identity gives the polynomial contribution. The term subtracted near the endpoint has height at most $(mQ)^2$ and support length at most $B(mQ)^2/(2a\ell)$, so its integral is $O(\ell^{-5})$.

The full proof is checked by the Lean kernel.
:::

Along a scale path with $\kappa=-\ell\to-\infty$, transferring the coefficient to the normalized disagreement volume requires an $o(\ell^{-3})$ error between that volume and $\Phi(\kappa)$. The uniform estimate above gives $o(\ell^{-1})$.

::: {.theorem #thm-app-m-nyman-contact-active-quintic title="Fifth-order correction to the tilted contact profile" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactProfileActiveQuintic.contact_profile_active_quintic"}
Let $H,D>0$ and $k,G_0\in\mathbb R$, with division by zero defined as zero as in Lean. Write $c_3=k(H+D)(H-D)/(3G_0H^2D^2)$. Then
$$
\lim_{\ell\to+\infty}\ell^5\left(\Phi(-\ell)-\frac{2k}{G_0H\ell}-\frac{c_3}{\ell^3}\right)
=\frac{k(H+D)^2(3D^2-6HD-H^2)}{24G_0H^3D^4}.
$$
:::

::: proof
Use the support equation $aQ^2+2a\ell Q=1$ to expand the polynomial integral. Set $z=\ell^3(Q-q)$ in the clipping loss near the upper endpoint. The loss is then integrated over a fixed bounded interval, and its rescaled integrand tends to $(m/(2a)-\sqrt{2az/B})_+^2$. This function has integral $Bm^4/(192a^5)$. Subtract that contribution from the fifth-order polynomial coefficient and multiply by $8Dk/G_0$.

The full proof is checked by the Lean kernel.
:::

Substituting $H=D$ gives a zero cubic coefficient and a fifth-order coefficient of $-2k/(3G_0H^3)$. The volume model has $G_0>0$. Transferring the fifth-order coefficient to the normalized disagreement volume along a scale path requires an $o(\ell^{-5})$ error between the volume and the profile.

::: {.theorem #thm-app-m-nyman-active-finite-scale-rate title="Uniform finite-scale volume error on the active side" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchActiveRate.active_finite_scale_comparison"}
Use the radial root, weights and coefficients $H,D,k,G_0$ above. There is a local $C^2$ contact curve $W_*$ with $W_*(0)=k$. At nearby $(t,W)$ with $t>0$, the Hessian infimum is attained, and a minimizing sample has upper depth $1$ exactly when $W\le W_*(t)$. Set $W=W_*(t)-d$ and $\ell=d/s$. For all sufficiently small positive $t,d$, every $0<s\le d$ and every attaining reference direction, the disagreement event $E$ at scaled excess $s^2$ satisfies
$$
\ell\left|\frac{\operatorname{vol}(E)}{ts^3}-\Phi(-\ell)\right|
\le C(t+d+s)
$$
with a common constant $C$.
:::

::: proof
Center the depths at the actual minimizer and write the tangent displacement as $su$ and the normal gap as $s^2z/d$. The uniform multiplier rate [@thm-app-m-nyman-active-multiplier-rate] controls the linear normal term. The quadratic energy, the rotated mixed entry and the angular separation have errors of the same order on the bounded contributing region. The comparison energy is $Hu^2+D(u+z/\ell)^2+2az$ with $a=HD/(H+D)$. After the shear $u\mapsto u+Dz/((H+D)\ell)$, its derivative in $z\ge0$ is at least $2a$. The area near the threshold is therefore bounded by a constant times the band thickness. Use the exact angular widths outside the band and the uniform width bound inside it, then integrate. The full proof is checked by the Lean kernel.
:::

**Manual derivation.** Along paths with $\ell\to\infty$ and $\ell^4(t+d+s)\to0$, the volume error is $o(\ell^{-5})$. Subtracting the same linear and cubic terms from the normalized volume and multiplying by $\ell^5$ therefore gives the coefficient in [@thm-app-m-nyman-contact-active-quintic]. For example, $d=t$ and $s=t^{1+\beta}$ with $0<\beta<1/4$ satisfy the path condition.

## The even energy on the upper cap face

For a fixed scaled reference depth $x$ and an upper-face sample $(r,r)$, let $E_{\mathrm{face}}(r)$ be the normalized excess of the sample in the reference direction. This energy includes the change in the minimizing direction between the two depths.

::: {.theorem #thm-app-m-nyman-upper-face-minimum title="The local upper-face minimum above contact" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/UpperFaceMinimum.moving_cap_upper_face_minimum"}
Fix the radial root and weights $H=5A$ and $D$ above. There are $R,\delta>0$, $C\ge 0$, and a local contact curve $W_*$ with $W_*(0)=k$ that is $C^2$ at zero. For $0<t<\delta$ and $|W-k|<\delta$, the capped Hessian infimum is attained. All attaining pairs share the same scaled depth $x$, and their upper restored depth equals $1$ exactly when $W\le W_*(t)$. If $d=W-W_*(t)>0$, then $E_{\mathrm{face}}$ has a unique minimizer $r_*$ in $(k-R,k+R)$ over the closed interval $[k-R,k+R]$. It satisfies
$$
\left|r_*-\frac{Hx_1+Dx_2}{H+D}\right|\le C(t+|W-k|)d,
\qquad
\left|\frac{E_{\mathrm{face}}(r_*)}{d^2}-\frac{HD}{H+D}\right|\le C(t+|W-k|).
$$
:::

::: proof
At the reference depth, the reduced energy is stationary and the squared change of direction has zero first derivative. Along the face the derivative is strictly increasing, with a zero between $x_1$ and $x_2$. Comparing this derivative with the quadratic derivative gives the displacement estimate. Comparing the energies at the true minimum and the quadratic projection gives the value estimate after substituting the relative bound on $x_2-x_1$. The full proof is checked by the Lean kernel.
:::

The strict even sublevel at excess $s^2$ meets this local face precisely when $s^2>E_{\mathrm{face}}(r_*)$. At equality the minimizing point has energy equal to the cutoff. The exact reflected angular slices also contain a mixed term. The cutoff here concerns the energy in the fixed reference direction.

## Lowering the face threshold by optimizing direction

At the same face point $(r,r)$, let $F_{\mathrm{face}}(r)$ be the normalized excess obtained by minimizing over the sample direction. Thus $F_{\mathrm{face}}(r)$ is the reduced profile at $(r,r)$ minus its value at the common reference depth $x$.

::: {.theorem #thm-app-m-nyman-angular-threshold-shift title="Difference of the two local face thresholds" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/AngularThreshold.moving_cap_angular_threshold_shift"}
Fix the same radial root. There are $R,\delta>0$, $C\ge0$, and a local contact curve $W_*$ that is $C^2$ at zero with $W_*(0)=k$. For $0<t<\delta$ and $|W-k|<\delta$, the capped Hessian attains its infimum. All attaining pairs share the same scaled depth $x$, and the restored upper depth is $1$ exactly when $W\le W_*(t)$. For each attaining reference with $d=W-W_*(t)>0$, both face energies have unique interior minimizers over $I=[k-R,k+R]$ and satisfy

$$
\left|
\frac{\min_I E_{\mathrm{face}}-\min_I F_{\mathrm{face}}}{t^2d^2}
-\frac{4D^2k^2H^2}{G_0(H+D)^2}
\right|\le C(t+|W-k|).
$$

:::

::: proof
Write $m_E,m_F$ for the two minimizing coordinates. The minimizing inequalities bound the difference of minima between $E_{\mathrm{face}}(m_E)-F_{\mathrm{face}}(m_E)$ and $E_{\mathrm{face}}(m_F)-F_{\mathrm{face}}(m_F)$. The correction at a sample equals $t^2G_r c_x(r)^2$, where $G_r$ is its eigenvalue gap and $t^2c_x(r)$ is the determinant of the minimizing sample direction followed by the reference direction, with both unit representatives chosen to have positive gap-direction component. The derivative of the scaled determinant in the second sample coordinate at contact is $2Dk/G_0$. The determinant vanishes at the reference depth, so at each of the two minimizing points the two-point remainder is bounded by the sample displacement times $C(t+|W-k|)$. Both minimizing coordinates satisfy $(m-x_2)/d=-H/(H+D)+O(t+|W-k|)$, and $G_r=G_0+O(t+|W-k|)$ there. Substitution gives the same leading correction at both minima. The full proof is checked by the Lean kernel.
:::

The coefficient is positive. For $d>0$ and sufficiently small $t+|W-k|$, a cutoff $\min_I F_{\mathrm{face}}<s^2<\min_I E_{\mathrm{face}}$ admits a direction on the local face interval $I$. The reference-direction sublevel misses $I$. The two reflected gates disagree at samples where exactly one direction passes the strict cutoff.

## Positive disagreement near the optimized face minimum

The two thresholds create a strict window for the reflected gates. The optimized sample at the face gives a direction below the cutoff. The reflected direction can be tested at the same sample depth.

::: {.theorem #thm-app-m-nyman-positive-face-disagreement title="Positive signed-chart volume near the face minimum" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/LocalDisagreement.moving_cap_positive_disagreement_near_face_minimum"}
Fix the same radial root. There are $R,\delta>0$ and a local contact curve $W_*$ with $W_*(0)=k$ that is $C^2$ at zero. For $0<t<\delta$ and $|W-k|<\delta$, the capped Hessian attains its infimum $Q$. All attainers share the same scaled depth $x$. The restored upper depth is $1$ exactly when $W\le W_*(t)$.

For each attaining reference with $W>W_*(t)$, both face energies attain their minima in the interior of $I=[k-R,k+R]$. The direction-optimized energy $F_{\mathrm{face}}$ has a unique minimizer $r_F$ on $I$. If $s>0$ and $\min_I F_{\mathrm{face}}<s^2<\min_I E_{\mathrm{face}}$, take the two reflected gates with strict Hessian cutoff $Q+t^2s^2$. For every $\eta>0$ their symmetric difference restricted to $\|z-(r_F,r_F)\|_\infty<\eta$ has positive three-dimensional Lebesgue volume in the signed coordinates $(z,b)$.
:::

::: proof
Choose the sign of the sample's minimizing direction at $(r_F,r_F)$ so that its cosine relative to the reference direction is positive. The signed angular coordinate then lies inside the chart. The average of the two reflected energies is at least the reference-direction energy because the rotated diagonal separation is positive. One reflected value is below the cutoff and the other is strictly above. Both inequalities persist when the second scaled depth is moved inward by a sufficiently small positive amount, creating a feasible open patch within the prescribed neighborhood. The full proof is checked by the Lean kernel.
:::

## Reflected energies at the scale of the threshold difference

Center the signed chart at the attained fixed-reference face minimum $m$. Write $d=w-W_*(t)>0$, $H=5A$, $a=HD/(H+D)$, and $G_0=\operatorname{jointSeparation}(\rho,(0,k,k))$. For the sample, take

$$
r=m+tdu,\qquad z=(r,r+t^2dv),\qquad \beta=tdb .
$$

Here $v\geq 0$ points inward from the upper cap face. The actual reflected angles are $\arcsin(t\beta)$ and $\pi-\arcsin(t\beta)$. Let $E_m$ denote the minimum of the normalized fixed-reference face energy, and let $Q$ denote the attained capped Hessian infimum.

::: {.theorem #thm-app-m-nyman-reflected-face-energy-limit title="Uniform reflected energy limit on a fixed box" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/ReflectedEnergyLimit.actual_reflected_face_limit"}
There are a local contact curve $W_*$ and a closed face interval on which the fixed-reference face minimum is unique above contact. For every fixed $B>0$, uniformly over $|u|,|v|,|b|\leq B$, $v\geq 0$, and every attaining reference, subtract $Q+t^2E_m$ from the two Hessian values and divide by $t^4d^2$. As $(t,w)$ tends to $(0,k)$ with $t>0$ and $d>0$, the respective limits are

$$
(H+D)u^2-2av+G_0b^2-4kab,\qquad
(H+D)u^2-2av+G_0b^2+4kab .
$$

The contact curve and the closed face interval can be fixed before choosing the box and error tolerance.

:::

The face derivative vanishes at $m$, so the leading tangential excess is quadratic. The sample derivative also vanishes at the actual interior reference $x$. The weighted displacement of $m$ from $x$ gives the limiting inward slope $-2a$ after division by $d$. Along the same samples, the mixed coefficient divided by $d$ tends to $-2ka$, and reflection reverses its contribution. Reversing the sign of the attaining reference direction preserves both Hessian values.

A cutoff at $Q+t^2E_m+t^4d^2\ell$ meets this scale. The strict gates are therefore sensitive to errors near the two limiting thresholds.

## Reflected disagreement volume in a bounded rescaled box

::: {.theorem #thm-app-m-nyman-reflected-box-volume title="Fixed-box volume limit and error bound" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/ReflectedBoxVolume.actual_reflected_box_volume"}
Fix $B>0$ and the box $K_B=[-B,B]\times[0,B]\times[-B,B]$ in $(u,v,b)$. Use the cutoff $Q+t^2E_m+t^4d^2\ell$ with $\ell\in\mathbb R$. Let $V_{t,w}$ be the three-dimensional signed-chart volume of the disagreement restricted to the image of $K_B$. The absolute Jacobian of the sample map is $t^4d^3$.

Write $C_B(s)=\min(B,\max(0,s))$ and

$$
c_\pm(u,b)=\frac{(H+D)u^2+G_0b^2\mp4kab-\ell}{2a}.
$$

Then $V_{t,w}/(t^4d^3)$ converges to

$$
\int_{[-B,B]^2}|C_B(c_+(u,b))-C_B(c_-(u,b))|\,du\,db .
$$

If the two normalized energy errors are at most $\eta$ on the box, the difference from this integral is at most $8B^2\eta/a$. The bound holds for every attaining reference and the same parameter window works for every $\ell$.

:::

At fixed $(u,b)$, the model gates take the portions of $[0,B]$ strictly above their respective $c_\pm$. Their disagreement length is the difference between the clipped thresholds in absolute value. A perturbation of one energy changes its gate only in a strip of width at most $\eta/a$ in $v$, since the model slope is $-2a$. The two strips over a base of area $4B^2$ give the stated bound. The result concerns fixed bounded boxes in the signed chart.

A prescribed growth rate for the box width requires error control along that rate. The volume on the entire signed chart also depends on the region outside the box.

### Growth of the quadratic model

::: {.theorem #thm-app-m-nyman-growing-model-mass title="Growth of the clipped model volume" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/ReflectedGrowingBoxVolume.growing_model_mass"}
Write $A_0=H+D$ and let $M_B$ denote the clipped integral above, with positive $A_0,G_0,a,k$ and a fixed real cutoff $\ell$. There are $B_0>0$ and $C\geq0$ such that, for every $B\geq B_0$,

$$
\left|M_B-\frac{16k(2a)^{3/2}}{3G_0\sqrt{A_0}}\,B^{3/2}\right|\leq C\sqrt B.
$$

The coefficient is independent of $\ell$. The starting width and the remainder constant may depend on $\ell$.

:::

Set $c=A_0/(2a)$, $g=G_0/(2a)$, $s=k/g$, and $\sigma=\ell/(2a)+gs^2$. At each inward coordinate $v$, completing the square gives $cu^2+g(b\mp s)^2<v+\sigma$. For sufficiently large $B$, the ellipses at every $0\leq v\leq B$ lie inside the horizontal square. Their radii grow at most as a constant times $\sqrt{B+|\sigma|}$, and their centers stay at $\pm s$ in the $b$ direction.

At a fixed $(u,v)$, let $r=\sqrt{\max\{0,(v+\sigma-cu^2)/g\}}$. The disagreement length is $4\min(s,r)$. The band where $r\geq s$ gives a lower bound, and the full support with $r>0$ gives an upper bound. Integrating their widths in $u$ and then in $v$ gives

$$
\frac{8s}{\sqrt c}\int_0^B\sqrt{\max(0,v+\sigma-gs^2)}\,dv
\;\leq M_B\leq\;
\frac{8s}{\sqrt c}\int_0^B\sqrt{\max(0,v+\sigma)}\,dv .
$$

For each fixed shift $x$, the integral of $\sqrt{\max(0,v+x)}$ from $0$ to $B$ differs from $\tfrac23 B^{3/2}$ by $O(\sqrt B)$. The common coefficient is $16s/(3\sqrt c)$, which gives the formula. The leading coefficient also follows from the directional variation of an ellipse under translation along $b$. For the connection between directional variation and translated symmetric difference, see Lemma 12 and Theorem 13 on p. 45 of Bruno Galerne, “Computation of the Perimeter of Measurable Sets via Their Covariogram. Applications to Random Sets,” *Image Analysis & Stereology* 30 (2011), 39–51. [doi:10.5566/ias.v30.p39-51](https://doi.org/10.5566/ias.v30.p39-51)

To transfer the model estimate to the actual Hessian gates, the box widths must grow while staying inside the parameter windows for the fixed-box comparison.

### A growing box for the actual gates

::: {.theorem #thm-app-m-nyman-actual-growing-volume title="Actual disagreement volume on a selected growing box" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/ActualGrowingBoxVolume.actual_growing_box_volume"}
For each radial root, there are $R,T>0$ and a local contact curve $W_*$ with $W_*(0)=k$ that is $C^2$ at zero. For $0<t<T$ and $|w-k|<T$, the capped Hessian attains its infimum $Q$. All attainers share the same restored depth pair, and its upper depth is $1$ exactly when $w\leq W_*(t)$.

There is a positive integer width $B(t,w)$ that tends to infinity as $(t,w)$ tends to $(0,k)$ with $t>0$ and $d=w-W_*(t)>0$. The width is independent of the attaining reference and the cutoff parameter. For each fixed $\ell\in\mathbb R$, the image of the selected box lies in the feasible signed chart for parameters sufficiently close to contact. Its restored depths $(x_1',x_2')$ satisfy $0<x_1'<x_2'\leq 1$ and its signed coordinate satisfies $|t\beta|<1$. For the strict cutoff $Q+t^2E_m+t^4d^2\ell$, let $V_{t,w}$ be the signed-chart Lebesgue measure of the symmetric difference of the two gates restricted to the selected box image. It satisfies

$$
\frac{V_{t,w}}{t^4d^3 B(t,w)^{3/2}}
\longrightarrow \frac{16k(2a)^{3/2}}{3G_0\sqrt{H+D}} .
$$

For each fixed cutoff, error tolerance, and lower bound on the width, one parameter window works for all attaining references, with the box for each reference centered at the unique minimizer $m$ of its fixed-reference face energy on $[k-R,k+R]$. This minimizer lies in the interior of the interval.

:::

For each positive integer $n$, choose a parameter window in which the box of width $n$ is feasible and both normalized energy errors are less than $a/(8n^2+1)$. The fixed-box volume estimate gives an absolute error below one after division by $t^4d^3$. Choose the greatest qualifying $n\leq\lceil1/t\rceil$, using width one if none qualifies. Each fixed width eventually qualifies and fits under the upper bound, so the choice diverges. Dividing again by $B^{3/2}$ sends the actual-to-model error to zero, while the normalized model remainder is $O(B^{-1})$ for each fixed cutoff. The quantitative comparison below gives explicit growth rates in the contact parameters.

### Quantitative error on feasible growing boxes

::: {.theorem #thm-app-m-nyman-quantitative-growing-volume title="Error for real box widths" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/ActualBoxVolumeRate.actual_localized_box_volume_bound"}
For each radial root use a local contact curve $W_*$ that is $C^2$ at zero with $W_*(0)=k$. There are a common face radius $R>0$ and a window $T>0$. For $0<t<T$ and $|w-k|<T$, the capped Hessian attains its infimum $Q$. Its attaining references have the same restored depth pair, whose upper depth is $1$ exactly when $w\leq W_*(t)$.

Write $d=w-W_*(t)$ and $e=t+|w-k|$. For each fixed real cutoff $\ell$ there are $C,L\geq 0$ and $B_0\geq 1$. In one sufficiently small above-contact parameter window, every real $B\geq B_0$ with $eB<1$ gives a feasible box for every attaining reference. Center it at the unique interior minimizer $m$ of the fixed-reference face energy on $[k-R,k+R]$. Let $V_{t,w}(B)$ be the signed-chart disagreement volume restricted to the image of $K_B$ under the sampling map above, at the same strict cutoff. Then

$$
\left|\frac{V_{t,w}(B)}{t^4d^3B^{3/2}}-\frac{16k(2a)^{3/2}}{3G_0\sqrt{H+D}}\right|
\leq \frac{C}{B}+LeB^{3/2}.
$$

:::

In each model threshold strip, coercivity bounds the horizontal coordinates by a constant multiple of $\sqrt B$. The resulting horizontal area is of order $B$. The vertical length is bounded by the energy tolerance divided by $a$. Combining the two strips with the uniform energy tolerance $O(eB^2)$ gives a comparison error of $O(eB^3)$ after division by the Jacobian $t^4d^3$. Each prescribed width $B=e^{-q}$ with $0<q<2/3$ yields an error bounded by $Ce^q+Le^{1-3q/2}$. The choice $q=2/5$ balances the terms.

::: {.theorem #thm-app-m-nyman-whole-chart-lower-bound title="Positive lower bound at the endpoint scale" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/WholeChartVolumeLowerBound.whole_chart_lower_bound_at_endpoint"}
For each radial root, take the local $C^2$ contact curve, the common attainment window and the fixed-reference face interval as above. For each fixed $\ell\in\mathbb R$, a constant $c>0$ and a smaller parameter window with $d>0$ serve every attaining reference. The full signed-chart disagreement volume $V^{\rm chart}_{t,w}$ at the same strict cutoff and the unique interior face minimum satisfies

$$
eV^{\rm chart}_{t,w}\geq c\,t^4d^3.
$$

:::

Choose $B=\lambda e^{-2/3}$ for a small fixed $\lambda>0$. The normalized error from the actual-to-model comparison is at most $L\lambda^{3/2}$, and $C/B$ tends to zero. A small enough $\lambda$ makes the restricted normalized volume bounded below by half the positive model coefficient. The full chart has finite measure for each $t>0$ and contains that restriction. The full-chart asymptotic at this cutoff follows from the uniform profile below.

### Rectangular localization inside the growing box

::: {.theorem #thm-app-m-nyman-rectangular-localization title="Localization and sharper error on the full box" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/ActualRectangularBoxVolume.actual_rectangular_volume_bound"}
Use the same contact curve $W_*$, face interval $[k-R,k+R]$ and strict cutoff $Q+t^2E_m+t^4d^2\ell$ as above. There are $K\geq 0$ and $0<\delta\leq T$, chosen independently of $\ell$. For each real $\ell$ there are $R_0>0$, $B_0\geq 1$ and $C,L\geq 0$. For $0<t<\delta$, $|w-k|<\delta$ and $d>0$, these constants work for every attaining reference and every real $B\geq B_0$ with $eB<1$.

Center the sampling map at the unique interior face minimum $m$. Throughout the image of $K_B$, the restored depths satisfy $0<x'_1<x'_2\leq 1$ and the signed coordinate satisfies $|t\beta|<1$. At every level $s\leq\ell+KB$, both strict quadratic model sublevels in $K_B$ are contained in the rectangle

$$
\{(u,v,b): |u|,|b|\leq R_0\sqrt B,\quad 0\leq v\leq B\}.
$$

For each actual gate, restriction to the sampling image of this rectangle gives the same set as restriction to the image of $K_B$. The same equality holds for the disagreement. Its common volume $V_{t,w}(B)$ satisfies

$$
\left|\frac{V_{t,w}(B)}{t^4d^3B^{3/2}}
-\frac{16k(2a)^{3/2}}{3G_0\sqrt{H+D}}\right|
\leq \frac{C}{B}+LeB.
$$

:::

The two reflected energy comparisons use the same face minimum and have error at most $KeBh$ on $|u|,|b|\leq h$ and $0\leq v\leq B$ for $1\leq h\leq B$. With $h=B$ and $eB<1$, membership in either actual strict sublevel requires membership in the corresponding quadratic sublevel at $\ell+KB$. Quadratic coercivity confines both enlarged sublevels to the rectangle. For sufficiently large $B$ the rectangle lies inside $K_B$, giving the exact equality of the restricted disagreement sets. On the rectangle the energy error is $O(eB^{3/2})$. The threshold strip area in the two horizontal coordinates is $O(B)$ and its vertical thickness is controlled by the energy error. Dividing by $B^{3/2}$ after accounting for the sampling Jacobian gives $O(eB)$.

For $B=e^{-q}$ with $0<q<1$, the normalized error is bounded by $Ce^q+Le^{1-q}$ for sufficiently small $e$. Taking $q=1/2$ gives $O(\sqrt e)$. These estimates measure the portion of the chart in the sampling image of $K_B$. The unrestricted chart volume has the separate $td^3$ asymptotic below.

## Exact saturation and relative error

::: {.theorem #thm-app-m-nyman-contact-exact-saturation title="Exact onset of the full ellipse plateau" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchRelativeProfile.contact_profile_eq_iff_saturated"}
For $H,D,k,G_0>0$ use the profile $\Phi$ from [@thm-app-m-nyman-contact-uniform-profile], with $a=HD/(H+D)$. If $L<M$, then
$$
\Phi(L)=\Phi(M)\quad\Longleftrightarrow\quad L\ge\sqrt{1/H+1/D}.
$$
:::

::: proof
The feasible region grows with the offset. For $L<0$, take $u=0$ and choose $v>0$ so the tilted energy lies on opposite sides of $1$ at the two offsets. For $0\le L<\sqrt{1/H+1/D}$, choose a point along $(1/H,-1/D)$ inside the ellipse and strictly between the cuts. Each choice gives an open region of positive area with nonzero density that the larger offset adds. At and beyond the cutoff both integrals cover the full ellipse.

The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-app-m-nyman-contact-relative-error title="Uniform relative error in the signed disagreement volume" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactBranchRelativeProfile.uniform_contact_branch_relative_error"}
Fix the same radial root and weights $(1,0,t^5)$. There is a local contact curve $W_*$ with $W_*(0)=k$ that is $C^2$ at zero. For $(t,W)$ sufficiently close to $(0,k)$ with $t>0$, the Hessian infimum is attained. Every attaining reference has the same restored depth pair, and its upper depth equals $1$ exactly when $W\le W_*(t)$. The profile $\Phi(L)$ is positive for every real $L$.

For every $\eta>0$ there is $\delta>0$ such that, for $0<t,s<\delta$ and $|W-k|<\delta$, every attaining reference satisfies
$$
\left|\frac{\operatorname{vol}(E)}{ts^3\Phi(\kappa)}-1\right|<\eta,
\qquad \kappa=\frac{W-W_*(t)}{s}.
$$
Here $Q$ is the Hessian infimum at the current $(t,W)$. The two strict gates at $Q+s^2t^2$ define the signed disagreement set $E$. Its volume is Lebesgue measure in the signed chart.
:::

::: proof
At each finite offset there is an open region with positive density. For offsets bounded below, monotonicity keeps the integral above the mass at the lower endpoint. At sufficiently negative offsets the limit $(-L)\Phi(L)\to2k/(G_0H)$ supplies a positive lower bound. These two bounds give a common positive lower bound for $(1+(-L)_+)\Phi(L)$. Dividing the weighted error from [@thm-app-m-nyman-contact-uniform-profile] by this normalized profile gives the relative estimate.

The full proof is checked by the Lean kernel.
:::

### Whole-chart volume at the face-minimum cutoff

::: {.theorem #thm-app-m-nyman-face-minimum-chart-volume title="Full-chart profile at the face-minimum cutoff" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/FaceMinimumChartVolume.face_minimum_chart_volume_rate"}
Fix the radial root. The curve $W_*$ and the closed face interval $[k-R,k+R]$ have the properties in [@thm-app-m-nyman-upper-face-minimum]. Write $d=w-W_*(t)$ and $e=t+|w-k|$. Let $E_m$ be the value at the unique interior minimizer of the fixed-reference face energy on the closed interval, and let $V^{\rm chart}_{t,w}$ be the signed-chart disagreement volume at the strict cutoff $Q+t^2E_m+t^4d^2\ell$.

Set $b=E_m/d^2+t^2\ell$ and define
$$
F(b)=\frac{32k b^{3/2}}{3G_0\sqrt H}
      -\frac{16k\bigl(\max(0,b-a)\bigr)^{3/2}}{3G_0\sqrt{H+D}} .
$$
One window $0<t<\delta$, $|w-k|<\delta$, $d>0$ and constants $C,K\ge0$ work for all attaining references and all real $\ell$. If $0<b\le H$, then
$$
\left|\frac{V^{\rm chart}_{t,w}}{td^3}-F(b)\right|
\le C b^{3/2}(e+d\sqrt b).
$$
If $|\ell|t^2\le e$, then $0<b\le H$ and the difference from $F(a)=32k a^{3/2}/(3G_0\sqrt H)$ is at most $Ke$.
:::

The two local contact curves agree for small positive $t$ because both give the boundary of the same set of $w$ for which the attained upper depth equals $1$. Set $s=d\sqrt b$. The cutoff $Q+t^2s^2$ agrees exactly with the face-minimum cutoff. The centered finite-scale estimate at offset $d/s=1/\sqrt b$ becomes an estimate for $V^{\rm chart}_{t,w}/(td^3)$ after multiplication by $b^{3/2}$. For $b\le a$, this offset is on the plateau. For $a<b\le H$, it is between $1/\sqrt H$ and the plateau endpoint, so the omitted ellipse cap lies on the side $v<0$ and its exact deficit gives the second term of $F$. When $b>H$, the cap can contain points with $v>0$ and requires the positive-weight correction below. When $|\ell|t^2\le e$, the face-value estimate gives $b-a=O(e)$, while $d=O(e)$. The plateau term varies by $O(e)$ and the cap term is $O(e^{3/2})$.

For fixed $\ell$ and sufficiently small positive $t$, $|\ell|t^2\le t\le e$, so the fixed-cutoff limit follows. The box coefficient describes the local contribution. For fixed $\ell$, the full-chart ratio $eV^{\rm chart}_{t,w}/(t^4d^3)$ diverges since $e\ge t$. The finite-scale comparison controls the first full-chart remainder in magnitude. The remainder coefficient along a general approach to contact remains open.

### Uniform response across cutoff pairs

::: {.theorem #thm-app-m-nyman-fixed-reference-response title="Uniform whole-chart cutoff response" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/FixedReference.moving_cap_fixed_reference_uniform_secant"}
Fix the radial root and take the local contact curve $W_*$ with $W_*(0)=k$, a common attainment window, and a face interval $[k-R,k+R]$. For one above-contact pair $(t,w)$, choose an attaining reference. Let $E_m$ be its face energy at the unique interior minimizer on that closed interval, and write $d=w-W_*(t)>0$. Let $V(\ell)$ be the whole signed-chart disagreement volume at the strict cutoff $Q+t^2E_m+t^4d^2\ell$.

For every $L>0$ and every $\eta>0$, there is a parameter window in which $0<t$, $d>0$, and every attaining reference and every pair of distinct cutoffs $\ell_1,\ell_2\in[-L,L]$ satisfy
$$
\left|\frac{V(\ell_2)-V(\ell_1)}{t^3d^3(\ell_2-\ell_1)}
-\frac{16k\sqrt a}{G_0\sqrt H}\right|<\eta .
$$
Both volumes use the same attaining reference and the same face minimum.

:::

There is no lower bound on $|\ell_2-\ell_1|$. Interchanging the cutoffs preserves the quotient. Multiplication by $\ell_2-\ell_1$ gives the fixed-pair limit for the volume difference divided by $t^3d^3$.

The normalized depth levels differ by $t^2(\ell_2-\ell_1)$. In each angular slice, subtract the two exact width corrections before estimating. The resulting error is bounded by a constant times $d^2t^2$ times the width of the normalized depth band, after factoring out the angular weight. Integrate over the weighted radial shell and divide by the gap between the shifted energy levels. The radial derivative controls the shell thickness. The shifted energy has radial derivative tending to $2r$ in the elliptic polar coordinates for $Hq_1^2+Dq_2^2$. The moving feasibility line tends to $q_1-q_2=1$, tangent to the ellipse at level $a$. Outside the tangent direction the shell is eventually feasible. A uniform bound for the clipped shell per unit band width permits integration over all angles, including as the two cutoffs approach one another.

::: {.theorem #thm-app-m-nyman-fixed-reference-secant-rate title="Linear error for the whole-chart cutoff secant" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/SecantRate.moving_cap_fixed_reference_uniform_secant_rate"}
Under the conditions of [@thm-app-m-nyman-fixed-reference-response], for each $L>0$ there exist $C,\delta>0$ such that for $0<t<\delta$, $|w-k|<\delta$ and $d=w-W_*(t)>0$, all attaining references and all distinct $\ell_1,\ell_2\in[-L,L]$ satisfy
$$
\left|\frac{V(\ell_2)-V(\ell_1)}{t^3d^3(\ell_2-\ell_1)}
-\frac{16k\sqrt a}{G_0\sqrt H}\right|\le C(t+|w-k|).
$$
The two volumes use the same reference and the same face minimum. The bound is uniform in the cutoff separation and in $d/t$.
:::

For a ray on which the shell meets the excluded half-plane, the crossing of the actual face has normalized energy at most $O(t^2)$ above the face minimum. The normalized level is $E_m/d^2+t^2\ell$ and the angular correction to the energy on the contributing elliptic disk is also $O(t^2)$. Quadratic growth on the face places these crossings within distance $O(t)$ of the minimizer in the chart scaled by $d$. Their radial distance from the origin is bounded below, so the discarded directions have angular measure $O(t)$.

On fully retained rays, the radial derivative and the weight give an error of order $t+|w-k|$ after division by the actual energy bandwidth. The uniform integral bound per unit bandwidth controls the discarded directions. The angular slice comparison contributes an additional error of order $d^2t^2$.

### Clipping error at a single cutoff

::: {.theorem #thm-app-m-nyman-single-cutoff-clipping title="Cubic clipping bound for a single cutoff" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/SingleCutoff.moving_cap_fixed_reference_single_cutoff_clipping"}
Use the same above-contact parameters, attaining reference and face minimum as in [@thm-app-m-nyman-fixed-reference-response]. For a prescribed $L>0$, choose a common parameter window and a common elliptic disk $\mathcal D=\{q:Hq_1^2+Dq_2^2\le S^2\}$. Write $x$ for the reference coordinates in the scaled depth chart. At the sample $x+dq$, let $g(q)$ be the rotated separation and $c(q)$ the scaled rotated mixed term divided by $d$. Set
$$
U(q)=\sqrt{g(q)^2+4t^4d^2c(q)^2},\qquad
b=E_m/d^2+t^2\ell ,
$$
and let $\mathcal U_\ell$ be the set of $(q,z)\in\mathcal D\times[0,1]$ satisfying
$$
 \frac{\mathcal E(x+dq)}{d^2}
 -t^2\frac{2c(q)^2}{U(q)+g(q)}(1-z^2)< b ,
$$
where $\mathcal E$ is the normalized fixed-reference sample excess. Let $I_\ell$ be the integral of $4|c(q)|/U(q)$ over $\mathcal U_\ell$ in $dq\,dz$. There exist $C,J\ge0$ such that, for every attaining reference and every $\ell\in[-L,L]$, the part of $I_\ell$ with $q_1-q_2>(x_2-x_1)/d$ is at most $Ct^3$, and
$$
\left|\frac{V(\ell)}{td^3}-I_\ell\right|\le Ct^3+Jd^2t^2 .
$$
The constants are uniform in $d/t$.
:::

The excluded sublevel points lie beyond an actual face crossing. Quadratic growth at the face minimum confines the crossings to a tangential interval of length $O(t)$, and the contributing rays have angular measure $O(t)$. Along each of those rays, the radial derivative is bounded below near the face, so the $O(t^2)$ excess available at the crossing bounds the radial thickness by $O(t^2)$. The weight and the polar area factor are bounded on the common disk. Integrating gives the cubic loss. The separate $Jd^2t^2$ term comes from the angular slice comparison.

### First variation of the volume at a single cutoff

::: {.theorem #thm-app-m-nyman-cutoff-first-variation title="Uniform first variation of the signed disagreement volume" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/FirstVariation/SignedVolume.moving_cap_fixed_reference_first_variation"}
Fix a radial root and use the contact curve $W$, contact value $k$, gap $d=w-W(t)>0$, and signed disagreement volume $V(\ell)$ of [@thm-app-m-nyman-single-cutoff-clipping]. Set $a=HD/(H+D)$. There are coefficients $A_t,A_w$ depending only on the radial root such that as $(t,w)\to(0,k)$ with $t,d>0$,

$$
\frac{V(\ell)}{td^3}
=\frac{32k\,a^{3/2}}{3G_0\sqrt H}
 +A_t t+A_w(w-k)+o\bigl(t+|w-k|\bigr).
$$

For every fixed $L>0$, the remainder is uniform over $\ell\in[-L,L]$, all attaining references, and all positive ratios $d/t$. Each cutoff uses the face minimum associated with the same reference.
:::

Write $p=(t,w)$, $p_0=(0,k)$, and regard the uncut integral as a function $M(p,b)$ of the parameters and energy level. On each polar ray, substitute $r=R(p,b,\theta,z)u$ with $u\in[0,1]$, where $R$ is the right endpoint of the strict sublevel interval. At contact $R=\sqrt a$, and the signed factor of the mixed weight is proportional to $u\sin\theta$. Its zero set has measure zero. A common bound on the compact domain justifies integrating the pointwise derivative of the absolute weight with the other density factors.

Let $B_f$ be the differential in $p$ of the normalized face energy at contact, evaluated at face coordinate $D/(H+D)$. That coordinate minimizes the contact quadratic along the face. The two coefficients evaluate the same linear functional on $v=(1,0)$ and $v=(0,1)$, respectively.

$$
v\longmapsto \mathrm D M(p_0,a)[\,v,B_fv\,].
$$

The level perturbation $t^2\ell$ and the clipping and slice errors bounded by $Ct^3+Jd^2t^2$ enter at higher order.

::: {.theorem #thm-app-m-nyman-cutoff-transverse-coefficient title="Closed transverse coefficient" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/FirstVariation/TransverseCoefficient.moving_cap_fixed_reference_transverse_coefficient"}
With the same radial root, cutoff and remainder estimate, write $C_0=32k a^{3/2}/(3G_0\sqrt H)$ and $u_*=D/(H+D)$. The coefficient of $w-k$ is
$$
A_w=-\frac{2C_0}{k}u_*^2 .
$$
:::

On the zero-time line the stationary pair is $(k,w)$. The derivative of the face level at $u_*$ is $b'=-4Hu_*^3/(3k)$. In polar coordinates, with $r_0=\sqrt a$, the derivative of the radial endpoint has a constant part $b'/(2r_0)$ and a term proportional to $\cos^3\theta$. The mixed weight contributes a term proportional to $\cos\theta$, and the separation has zero transverse derivative. Both odd terms integrate to zero against $|\sin\theta|$ under the half-turn in the angle. The level slope contributes $(3b'/(2a))C_0$. Using $a=Hu_*$ gives the displayed coefficient.

::: {.theorem #thm-app-m-nyman-cutoff-closed-coefficients title="Closed coefficients of the signed cutoff volume" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/FirstVariation/TimeCoefficient.moving_cap_fixed_reference_closed_coefficients"}
Use the same radial root, fixed-reference face minimum and normalization of the signed volume. Write $A(\rho)=\mathrm{anchorScaleCoefficient}(\rho,1)$ and $b(\rho)=\mathrm{leadingGap}(\rho,1)$. Let $\alpha=7A(\rho)-\rho A'(\rho)$, $\gamma=2b(\rho)-\rho b'(\rho)$, and $E_{12}=k\alpha-3\gamma/(2k^4)$. The contact slope is $W_*'(0)=s=(k^2\alpha+\gamma/k^3)/(2D)-k^2$. In the uniform first-order expansion above, the two coefficients are
$$
A_t=C_0\left(4k-\frac{3E_{12}}{H+D}+\frac{2s u_*^2}{k}\right),
\qquad A_w=-\frac{2C_0}{k}u_*^2 .
$$
The remainder is uniform for bounded cutoff parameters, every attaining reference and every positive ratio $d/t$ in the stated neighborhood.
:::

::: proof
The time derivative of the face level is $B_t=9ka-2E_{12}u_*(1-u_*)+(4H/(3k))s u_*^3$. At a fixed angle, the time derivative of the radial endpoint is the difference between $B_t$ and the derivative of the energy at that endpoint, divided by $2\sqrt a$. The diagonal terms of the energy derivative give $7ka$ on the contact ellipse. In the weighted angular integral, reflection cancels the cross term and a half-turn cancels the cubic term. The term proportional to the first chart coordinate in the mixed-weight time derivative has zero angular mean after multiplication by the sign of the contact weight. The remaining contribution of the mixed weight is $6kC_0$, and the separation contributes $-5kC_0$. Together the mass derivative is $C_0[k+3(B_t-7ka)/(2a)]$, which reduces to the displayed formula.

The full proof is checked by the Lean kernel.
:::

### Volume comparison along straight approaches to contact {#sec-app-m-nyman-cancellation-ray}

Fix a slope $\lambda>s$ and approach contact along $w=k+\lambda t$. Since $W_*'(0)=s$, the gap satisfies $d=w-W_*(t)=(\lambda-s)t+o(t)$ and is positive for all sufficiently small $t>0$. The first-order coefficient in the normalized volume along this ray is $A_t+\lambda A_w$.

::: {.theorem #thm-app-m-nyman-cancellation-ray title="The cancelling ray and the sign on either side" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/FirstVariation/CancellationRay.moving_cap_fixed_reference_cancellation_ray"}
For the radial root, $3/2<A_t/(C_0k)<38/25$ and $A_w<0$. The unique cancelling slope is $\lambda_*=A_t/(-A_w)>s$. For every fixed $\lambda>s$, the normalized signed disagreement volume $V(\ell)/(td^3)$ eventually exceeds $C_0$ when $\lambda<\lambda_*$ and is smaller than $C_0$ when $\lambda>\lambda_*$. At $\lambda=\lambda_*$ the difference is $o(t)$. For each fixed bounded interval of cutoff parameters, the comparisons and the remainder are uniform over that interval and all attaining references with their face minima.
:::

::: proof
The closed formulas give $A_t+sA_w=C_0(4k-3E_{12}/(H+D))$. Rational interval evaluation on the radial-root bracket $(0.82224,0.82225)$ gives $4k-3E_{12}/(H+D)>0$ and the bounds for $A_t/(C_0k)$. The coefficient on the ray is $(\lambda_*-\lambda)(-A_w)$. For a nonzero coefficient, choose the uniform first-order error bound smaller than half its absolute value times $t$. At the cancelling slope, the linear term vanishes and the same estimate gives $o(t)$.

The complete proof is checked by the Lean kernel.
:::

The fixed-sign polar integral defines the quadratic coefficient at cutoff parameter zero. The sign is taken at contact, and the face level in that integral is the smooth extension of $E(m)/d^2$ on the ray.

::: {.theorem #thm-app-m-nyman-quadratic-ray title="Uniform quadratic expansion on a fixed contact ray" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/SecondVariation/QuadraticCutoff.actual_cutoff_quadratic_expansion"}
Let $\rho$ be a root of the radial numerator. On $w=k+\lambda t$ with fixed $\lambda>s$ and $d=w-W_*(t)$, write $M_\lambda(t)$ for the fixed-sign polar mass at the smooth zero-cutoff face level. Then $B_0(\lambda)=M_\lambda''(0)/2$ and
$$
\frac{V(\ell)}{td^3}
=C_0+(A_t+\lambda A_w)t+
\left(B_0(\lambda)+\frac{16k\sqrt a}{G_0\sqrt H}\ell\right)t^2+o(t^2).
$$
For each fixed bounded interval of cutoff parameters the remainder is uniform over that interval, all attaining references and all minima on the common face window. At $\lambda=\lambda_*$ the term proportional to $t$ vanishes.
:::

::: proof
At contact the normalized face energy has second derivative $2(H+D)>0$ in the minimized coordinate. The implicit function theorem gives a continuously differentiable branch of stationary points. Along this branch the face derivative vanishes. The chain rule therefore gives a twice continuously differentiable extension of the normalized minimum, and the local stationary point agrees with the minimum for every attaining reference.

The cutoff equation has a regular radial root near $\sqrt a$. Rescaling the radial integration interval gives a compact domain. At every zero of the contact mixed weight its first variation also vanishes. The region where the actual sign and the contact sign differ contributes $o(t^2)$ after weighting. The resulting fixed-sign integral has two continuous time derivatives and gives the zero-cutoff coefficient by Taylor expansion. The cutoff secant at the same reference and face minimum supplies the term proportional to $\ell$.

The full proof is checked by the Lean kernel.
:::

Set $w(t)=k+\lambda t$ and $d(t)=w(t)-W(t)$. The polar chart is centered at the reference $X(t,w(t))$. Write $q=(r\cos\theta/\sqrt H,r\sin\theta/\sqrt D)$ and parameterize the sample segment by $y_u=X(t,w(t))+ud(t)q$ for $0\le u\le1$. Keep $t,w$ and the reference fixed when differentiating with respect to the sample depths. Write $\mathscr E$ for the normalized excess energy at the fixed reference and $\mathscr C$ for the scaled rotated mixed term. Let $g$ be the difference of the rotated matrix's diagonal entries at the endpoint $y_1$. Define

$$
\mathcal E(t,\theta,r)=\int_0^1(1-u)D_q^2\mathscr E(y_u)\,du,\qquad
c(t,\theta,r)=\int_0^1 D_q\mathscr C(y_u)\,du.
$$

For a face level $b(t)$, the cutoff equation uses
$$
U(t,\theta,r)=\sqrt{g(t,\theta,r)^2+4t^4d(t)^2c(t,\theta,r)^2},
\qquad
F_{\theta,\beta}(t,r)=\mathcal E(t,\theta,r)
-\frac{2t^2c(t,\theta,r)^2}{U(t,\theta,r)+g(t,\theta,r)}(1-\beta^2)-b(t).
$$
Rescale the radial integration to $[0,1]$. For $z\in[0,1]$ the amplitude is
$$
P_{\theta,z}(t,r)=\frac{4r^2 z c(t,\theta,rz)}{\sqrt H\sqrt D\,U(t,\theta,rz)}.
$$
Write $r_0=\sqrt a$ and evaluate the partial derivatives below at $(0,r_0)$. For each $\theta,\beta,z$ define
$$
d_1=-\frac{F_t}{2r_0},\qquad
d_2=-\frac{F_{tt}+2d_1F_{tr}+2d_1^2}{2r_0},\qquad
J(\theta,\beta,z)=P_{tt}+2d_1P_{tr}+d_1^2P_{rr}+d_2P_r.
$$

::: {.theorem #thm-app-m-nyman-quadratic-rule title="Exact quadrature for the fixed-sign polar mass" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/SecondVariation/Quadrature/FiniteSum.fixed_sign_polar_mass_finite_quadrature_on_ray"}
Take a root $\rho$ of the radial numerator and the corresponding balanced depth $k$. Assume $W,X,b$ are twice continuously differentiable at contact, with $W(0)=k$, $X(0,k)=(k,k)$ and $b(0)=a$. Fix any slope $\lambda$ and a radial search window $[\sqrt a/2,S]$ with $S>\sqrt a$. Define
$$
Q(\theta,\beta)=\tfrac9{40}J(\theta,\beta,\tfrac13)+\tfrac9{20}J(\theta,\beta,\tfrac23)+\tfrac{13}{120}J(\theta,\beta,1),\qquad
L(\theta)=\tfrac{2Q(\theta,0)+Q(\theta,1)}3,\qquad
R(x)=\frac{L(\arccos x)-L(-\arccos x)}{\sqrt{1-x^2}}\quad (-1<x<1).
$$
Let $x_\pm=\sqrt{(3\pm 2\sqrt{6/5})/7}$ and $\omega_\pm=(18\mp\sqrt{30})/36$. For $t$ near zero, evaluate $P$ along the regular root of $F_{\theta,\beta}(t,r)=0$ in the search window. Let $M(t)$ be the integral over $(-\pi,\pi)\times[0,1]^2$ of this amplitude times the contact weight, which is $1$ for $\sin\theta>0$ and $-1$ otherwise. Then
$$
M''(0)=\sum_{\sigma\in\{-,+\}}\omega_\sigma\bigl(R(-x_\sigma)+R(x_\sigma)\bigr).
$$
:::

::: proof
Differentiate $F_{\theta,\beta}(t,r(t))=0$ twice. At contact $F_r=2r_0$ and $F_{rr}=2$, which give $d_1,d_2$. The second derivative of the amplitude along this root belongs to the linear span of $z^2,z^3,z^4,\beta^2z^2$. The corresponding moments give the two inner rules. The function $L$ is a polynomial of total degree at most seven in $\cos\theta,\sin\theta$. Reflection removes even powers of sine. The denominator cancels one sine factor, and $\sin^2\theta=1-x^2$ gives a polynomial of degree at most six that agrees with $R$ on $(-1,1)$. The four-point Gauss–Legendre rule integrates this polynomial exactly. [NIST DLMF §3.5(v)](https://dlmf.nist.gov/3.5#v)

The full proof is checked by the Lean kernel.
:::

For the smooth contact curve, stationary reference and zero-cutoff face level from the expansion above, $B_0(\lambda)$ is half this finite sum when $\lambda>s$. The necessary derivatives can be read from three Taylor polynomials.

::: {.theorem #thm-app-m-nyman-cutoff-coefficient-series title="The cutoff coefficient from finite Taylor data" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/SecondVariation/QuadraticCutoff.actual_cutoff_quadratic_expansion_with_series"}
Take the radial root $\rho$, its balanced depth $k$, and a fixed slope $\lambda>s$. Use the face level and polar data from the uniform cutoff expansion. Write $f_{ij}$ and $p_{ij}$ for the coefficients of $t^i(r-r_0)^j$ in the quadratic Taylor polynomials of the polar cutoff $F_{\theta,\beta}$ and weight $P$, with $r_0=\sqrt a$. For each $(\theta,\beta,z)$ form
$$
r_1=-\frac{f_{10}}{2r_0},\qquad
r_2=-\frac{f_{20}+f_{11}r_1+r_1^2}{2r_0},\qquad
I(\theta,\beta,z)=p_{20}+p_{11}r_1+p_{02}r_1^2+p_{01}r_2.
$$
Set
$$
L_2(\theta)=\frac{125}{216}I(\theta,\sqrt{1/3},3/5)+\frac18 I(\theta,\sqrt{1/3},1),
\qquad R_2(x)=\frac{L_2(\arccos x)-L_2(-\arccos x)}{\sqrt{1-x^2}}.
$$
Then $B_0(\lambda)=\sum_{\sigma\in\{-,+\}}\omega_\sigma\bigl(R_2(-x_\sigma)+R_2(x_\sigma)\bigr)$, with the angular nodes and weights from [@thm-app-m-nyman-quadratic-rule].
:::

::: proof
The fourth-degree expansion of the regularized profile gives the third-degree stationary gradient. At contact the depth Hessian is diagonal with entries $2H,2D$. Successive homogeneous corrections of degrees one, two and three give the stationary depth polynomials. Factoring the reference gap along the contact curve then gives the quadratic coefficients of the distance and the extended gap ratio. The two spatial averages give the polar coefficients and the centered face coefficients $a_{ij}$, with the face coordinate centered at $D/(H+D)$. The stationary face value has quadratic coefficient $a_{20}-a_{11}^2/(4(H+D))$. It supplies the level in the polar cutoff.

At contact the separation is positive. The radical correction begins above degree two, so the weight uses the separation's quadratic Taylor polynomial. Substitution of $r=r_0+r_1t+r_2t^2$ into the cutoff gives the two radius coefficients and yields $I=J/2$ in the weight. The inner rule uses the $\beta^2$ moment $1/3$ and the three radial moments $1/3,1/4,1/5$ of $z^2,z^3,z^4$. The stated nodes reproduce all four moments, so the angular sum gives the coefficient. The full proof is checked by the Lean kernel.
:::

The formula gives the coefficient for the expansion along the fixed above-contact ray, including the cancelling ray.

::: {.theorem #prob-app-m-nyman-cancelling-cutoff-bound title="The quadratic coefficient bound on the cancelling ray" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactFace/CutoffResponse/SecondVariation/CancellationRayCertified.cancellation_ray_certified"}
Take the radial root and its corresponding balanced depth. Let $\lambda_*$ be the slope that cancels the linear term and set $d=k+\lambda_*t-W(t)$. Then $\lambda_*>W'(0)$ and
$$
95<B_0(\lambda_*)<96.
$$
For rescaled cutoffs $\ell$ in a fixed bounded interval, the normalized volume $V(\ell)/(td^3)$ is $C_0+[B_0(\lambda_*)+16k\sqrt{a}\,\ell/(G_0\sqrt{H})]t^2+o(t^2)$. The remainder is uniform over the interval, the energy-minimizing references and their face minima.
:::

::: proof
Use the common stationary reference and normalized face level in [@thm-app-m-nyman-cutoff-coefficient-series]. Enclose the radial root and balanced depth in rational intervals. Evaluate the stationary-depth coefficients through degree three and the face-level coefficients through degree two. At each of the four cosine nodes, use both signs of the sine and both radial nodes. Evaluate the weight along the implicit radial root, take the signed difference, divide by $\sqrt{1-c^2}$, and sum with the angular weights. The interval calculations bound each step. At $\ell=0$, the normalized volume therefore strictly exceeds $C_0$ for sufficiently small positive times.
:::

## The deficit before saturation

::: {.theorem #thm-app-m-nyman-contact-ellipse-deficit title="Exact weighted ellipse deficit" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactProfileEllipseDeficit.contact_profile_ellipse_deficit"}
Let $H,D,G_0>0$ and $k\in\mathbb R$. Set $C=\sqrt{1/H+1/D}$ and $a=HD/(H+D)$. If $1/\sqrt H\le L\le C$, then
$$
\Phi(C)-\Phi(L)=\frac{16k}{3G_0\sqrt{H+D}}(1-aL^2)^{3/2}.
$$
:::

::: proof
The omitted cap is the part of the ellipse with $u-v>L$. Every point in it has $v<0$. Indeed, $v\ge0$ would give $u>L+v\ge1/\sqrt H$, outside the ellipse. Write $p=u-v$ and $x=v+Hp/(H+D)$. The change of variables preserves area, and the ellipse becomes $ap^2+(H+D)x^2<1$. On a section with fixed $p$, the weight $|v|=Hp/(H+D)-x$ integrates to $2Hp\sqrt{1-ap^2}/(H+D)^{3/2}$. Integrate from $L$ to $C$ using $aC^2=1$, and multiply by $8Dk/G_0$.

The full proof is checked by the Lean kernel.
:::

Below $1/\sqrt H$ an omitted cap can contain points with $v>0$. For $H=D=1$ and $L=3/4$, the point $(u,v)=(7/8,1/16)$ has $u-v=13/16$ and energy $197/256<1$. The sign-based slice calculation applies on the interval in the theorem.

::: {.theorem #thm-app-m-nyman-contact-ellipse-deficit-limit title="Three-halves power at saturation" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactProfileEllipseDeficit.contact_profile_ellipse_deficit_limit"}
Under the same assumptions on $H,D,G_0,k$,
$$
\lim_{e\downarrow0}\frac{\Phi(C)-\Phi(C-e)}{e^{3/2}}
=\frac{16k}{3G_0\sqrt{H+D}}\left(\frac{2}{C}\right)^{3/2}.
$$
:::

::: proof
For sufficiently small $e>0$, the exact deficit formula applies at $L=C-e$. The factorization $1-a(C-e)^2=ea(2C-e)$ gives the quotient. Continuity and $aC^2=1$ give the stated limit.

The full proof is checked by the Lean kernel.
:::

## The weight sign change

::: {.theorem #thm-app-m-nyman-contact-weight-sign-change title="Cubic correction below the weight sign change" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactProfileEllipseSignChange.contact_profile_sign_change_cubic_limit"}
For $H,D,G_0>0$ and real $k$, write $b=1/\sqrt H$, $C=\sqrt{1/H+1/D}$ and $a=HD/(H+D)$. Define the signed-cap formula $B(L)=16k(1-aL^2)^{3/2}/(3G_0\sqrt{H+D})$. Then
$$
\lim_{\delta\downarrow0}
\frac{\Phi(C)-\Phi(b-\delta)-B(b-\delta)}{\delta^3}
=\frac{8Dk}{3G_0}.
$$
:::

::: proof
The signed weight $-v$ gives $B(L)$ on $0\le L\le C$. Using $|v|$ adds weight $2v$ where the omitted cap has $v>0$. For $L=b-\delta$ and sufficiently small $\delta>0$, this region lies at $0<v<\delta$. Its horizontal section has width $\max\{0,b\sqrt{1-Dv^2}-(b-\delta+v)\}$. The inequalities $1-Dv^2\le\sqrt{1-Dv^2}\le1$ bound this width between the positive parts of $\delta-bD\delta^2-v$ and $\delta-v$. Integrating each bound against $v\,dv$ gives $(\delta-bD\delta^2)^3/6$ and $\delta^3/6$. After division by $\delta^3$ both bounds tend to $1/6$. The additional factor is $16Dk/G_0$ from the weight $2v$ and the profile normalization.

The full proof is checked by the Lean kernel.
:::

The same positive-height slices give the error throughout $0\le L\le b$. The intersection of the cut with the ellipse boundary determines where the slices vanish.

::: {.theorem #thm-app-m-nyman-contact-exact-weight-correction title="Exact correction for a nonnegative cut below the sign threshold" lean="D5/S3/Analytic/ShiftedXiPoisson/AnchoredSampling/Curvature/MovingCapWeakGap/ContactProfileEllipseExactCorrection.contact_profile_exact_positive_correction"}
Keep $H,D,G_0>0$, $k\in\mathbb R$, and $a,b,C,B$ as above. For $0\le L\le b$ define
$$
V=\frac{\sqrt{H+D-HD L^2}-HL}{H+D}.
$$
Then
$$
\Phi(C)-\Phi(L)-B(L)
=\frac{16Dk}{G_0}
\left[
\frac{b}{3D}\bigl(1-(1-DV^2)^{3/2}\bigr)-\frac{LV^2}{2}-\frac{V^3}{3}
\right].
$$
:::

::: proof
The energy $H(L+v)^2+Dv^2$ is strictly increasing for $v\ge0$ and equals $1$ at $v=V$. The omitted horizontal section with $v>0$ has positive width exactly for $0<v<V$, and its width there is $b\sqrt{1-Dv^2}-L-v$. Integrate $v$ times this width from $0$ to $V$ and multiply by $16Dk/G_0$. At $L=b$ the positive-height region is empty, so the correction vanishes. At $L=0$ the correction is $16k(b-1/\sqrt{H+D})/(3G_0)$, in agreement with the weighted half-ellipse mass. The formula uses the untilted ellipse throughout $0\le L\le b$.

The full proof is checked by the Lean kernel.
:::
