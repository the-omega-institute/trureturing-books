# Smooth Exposure and Mixed Vacuum and Newton Readings

## Integer spectra with a smooth budget {#sec-ou-appf-integer-smooth-budget}

**Integer spectra with a smooth budget (hand derivation, `ARGUED`).** Given two exact heat traces, first ask how much smooth exposure is needed to match them under a mass ceiling. Then ask how much heat weight must come from below the input scale. In the proper-time one-loop scheme of [Section 5.2](ch05-kinetic-trace-and-uv-ceilings.md#sec-ou-ch05-s02), let $A=(Q/\mu_0)^2>1$ and $c=e^{-1/A}$. Each co-massive complex-scalar copy of the right-handed conjugate set contributes heat weight $w=e^{-m^2/Q^2}$ and exposure $\Phi(w)=\tfrac12\int_1^A w^v\,dv/v$. All copies have the same representation and spin. The mass ceiling and positive masses give $0<\ell\le w<1$. [Proper-time one-loop prescription](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E8%A7%84%E8%8C%83%E5%8A%A8%E8%83%BD%E8%B0%B1%E8%BF%B9%E4%B8%8E%E9%98%88%E5%80%BC.md#L104-L115)

Fix the number of copies $N$ and the two traces $S=S_R(1)$ and $H=S_R(u)$. If $u\ge(2A+1)/3$, first minimize exposure on the closed interval $[\ell,1]$. The unique unordered spectrum has $p$ unit weights, one weight $b$, and $N-p-1$ equal weights $a\le b$. For $N\ge2$, try each integer $0\le p\le N-2$, setting $s=S-p$ and $m=N-p$. Solve the following equations over $s/m\le b\le \min(1,s-(m-1)\ell)$.

$$
a=\frac{s-b}{m-1},\qquad H=p+b^u+(m-1)a^u,\qquad B_{\min}=p\Phi(1)+\Phi(b)+(m-1)\Phi(a).
$$

The second expression increases with $b$. At a shared endpoint, adjacent values of $p$ give the same spectrum. This form follows from the strict decrease of the curvature ratio $\Phi''(w)/(w^u)''$. Its logarithmic derivative with respect to $\log w$ is the mean of $v$ under the density proportional to $(v-1)w^v$, minus $u$. The mean increases and at $w=1$ equals $(2A+1)/3$. After subtracting the two constraint terms with their Lagrange multipliers, the interior stationarity equation therefore has at most two roots. With two distinct roots, splitting two copies of the larger weight reduces exposure. Raising a weight at $\ell$ and compensating with the two interior weights also reduces exposure. With only one distinct interior weight, raising a weight at $\ell$ and splitting two equal interior weights reduces exposure again. These cases give the stated minimizing form. Below the stated exponent range the curvature ratio increases just to the left of $1$, and splitting two copies of the smaller interior weight gives a counterexample.

When the traces can be matched with positive masses, $B_{\min}$ remains the infimum. A minimizing spectrum with a unit weight can only be approached. In that case, first transfer weight between two interior entries to raise the second trace slightly. Then interpolate toward the equal-weight spectrum. By the time the second trace returns to its target, every weight is below $1$. Thus $B>B_{\min}$ is feasible, and $B=B_{\min}$ is feasible if the minimizing spectrum has no unit weight. To find the fewest copies, check the integers in $S<N\le S/\ell$, with direct substitution for $N=1$.

Take $A=u=2$ and $(S,H)=(11/4,33/16)$. With no exposure budget the minimum is four copies, realized by $(7/8,7/8,5/8,3/8)$. Add the budget $B=83/100$. Even with unit weights allowed, the optimal four-copy spectrum $(1,3/4,1/2,1/2)$ has exposure above $0.83620$ (`CERT`). If $\ell=1/4$, use five copies $(99/100,x,y,y,y)$. The two trace equations give $x\approx0.920625$ and $y\approx0.279792$, with exposure below $0.82580$ (`CERT`). If the lower heat weight is raised to $\ell=3/10$, the most concentrated spectrum with five or more copies falls short of the second trace, so the same budget is infeasible. The criterion can test the traces and exposure available at a crossing. The crossing, matter spectrum, and perturbative margin throughout the interval still have to be established in the same model.

Now fix $S_R(1)=n+2c$ and $S_R(u)=n+2c^u$ for a positive integer $n$ and $u>1$, and turn to the heat weight below the input scale. Impose $\sum_w\Phi(w)\le B_0=n\Phi(1)+2\Phi(c)$ and take $\ell<c$. The heat weight strictly below $\mu_0$ is $W=\sum_{w>c}w$. With the group totals held fixed, the strictly convex power sum is maximized by concentrating weights at their respective single-state ceilings of $1$ and $c$. This gives $W>n+c$. Along any sequence approaching this bound, $n$ weights must tend to $1$, two must approach $c$ from opposite sides, and the remaining weights must tend to zero in total.

Let $h(w)=w^u$ and $F=\Phi-\Phi''(c)h/h''(c)$. Take $u$ to be the unique exponent for which $F'(1)=F'(c)$, which lies between $1$ and $A$. Then $F''(c)=0$, and the fixed second trace lets us compute the exposure difference using $F$ in place of $\Phi$. With no additional small weight, write $L$ for the total shortfall of the weights near $1$ and $c+L/2\pm r$ for the two near-threshold weights. The second trace gives $L=q r^2+O(r^4)$, where $q=h''(c)/(h'(1)-h'(c))$. The paired shifts cancel the pure cubic term. The remaining cubic contribution contains $Lr^2$, which is fourth order. Since $F''(1)>0$, dividing the shortfall equally gives the smallest quartic coefficient,

$$
K_n=\frac{q^2F''(1)}{2n}+\frac{qF'''(c)}2+\frac{F^{(4)}(c)}{12}.
$$

The truncation and Cauchy product of *OMEGA Mathematics* §8.1 apply here to real Taylor jets in $\mathbb R[r]/(r^5)$. The shifts $L/2\pm r$ of the two near-threshold weights give the substitutions, and the coefficient of $r^4$ in the exposure difference gives $K_n$. The real-variable argument controls the analytic remainder, the implicit root, and feasibility with positive masses and the prescribed budget. [OMEGA Mathematics §8.1](https://github.com/the-omega-institute/trureturing-books/blob/50c32cb4df6402ff863d8cc0a7cbcad62e75164f/books/omega-math/en/ch08-dfinite-jets-and-cayley-unification.md#sec-ch08-dfinite-jet-ring)

If $K_n<0$, equal division preserves both traces and the budget while $W$ tends to $n+c$ for any fixed $0<\ell<c$. If $K_n>0$, a spectrum near the original bound needs an additional small weight to stay within budget, so $W$ cannot approach $n+c$ for any fixed $\ell>0$. For fixed $A,n$ and sufficiently small $\ell$, the sharp infimum is $n+c+x_\ell$, where $x_\ell$ is the positive root near zero of $(c+x_\ell)^u+(c-x_\ell-\ell)^u+\ell^u=2c^u$ and $x_\ell\sim\sqrt{c\ell/(u-1)}$. This root comes from taking the additional weight down to $\ell$ and letting the $n$ largest weights tend to $1$. If $K_n=0$, then at fixed $\ell$ the exposure difference along the equal-division implicit solution decides whether the bound can be approached. It is a real analytic even function of $r$. The bound can be approached if the first nonzero coefficient is negative or the function vanishes identically, and it cannot be approached if the first nonzero coefficient is positive. The zero set and the classification of higher coefficients on it remain open. Whether an actual running-coupling crossing yields both prescribed traces and the budget also remains open. [Quartic test for two heat traces and proof of sharpness](https://github.com/the-omega-institute/trureturing-books/issues/1959#issuecomment-7250100659)

At $A=2$, exact rational enclosures give $0.00051209<K_1<0.00051210$ and $-0.00058838<K_2<-0.00058837$ (`CERT`). To reproduce them, set $J_j=\int_0^1 t^j e^{-t/2}\,dt$ and $b=u-1$, and use $60$ steps of rational bisection starting from $[0,1]$ to solve $R(b)=(1-J_0)/J_1$, where $R(b)=\int_0^{1/2}e^{bs}\,ds$. Keep the first $24$ terms of the alternating exponential series for $J_0,\ldots,J_3$ and bound the remainder by the first omitted term. Also keep the first $24$ terms of the positive series for $R(b)$, $c^{-1}=e^{1/2}$, and $e^{b/2}$. Their arguments are in $[0,1/2]$, so each tail is bounded by twice its first omitted term. Substitute $q=1/(cR(b))$ and the following derivative enclosures into $K_n$.

$$
\begin{aligned}
F''(1)&=\tfrac14-\tfrac12 J_1 e^{b/2},\\
F'''(c)&=(J_2-bJ_1)/(2c^2),\\
F^{(4)}(c)&=(J_3-3J_2+(3b-b^2)J_1)/(2c^3).
\end{aligned}
$$

The opposite signs show how the integer multiplicity of the weights near $1$ can change the effect of the mass ceiling within the same smooth scheme.

## Mixed readings for a massless layer {#sec-ou-appf-massless-mixed-readings}

**Identifying a massless layer with a Newton reading (hand derivation, `ARGUED`).** Fix the external $M_P$ and compare finite positive real-weight spectra of the same minimally coupled real scalar species on a known squared-mass band $[0,Z]$, with $0<Z<\infty$. The reference is $M_*\delta_0$ with $M_*>0$. The comparison spectrum $\mu$ has unknown total weight and an unknown cutoff-independent bare vacuum constant $b$, with raw dimensionless vacuum readings $Y(w)=b+\int B(w,z)\,d\mu(z)$. Here $B(w,z)=\int_w^\infty e^{-tz}t^{-3}\,dt$. Each polarization of this species has $\alpha=1/6$. After subtracting the known Newton background, multiply its contribution to $K$ by $12\pi$ to obtain $N(v)=\int A(v,z)\,d\mu(z)$, where $A(v,z)=\int_v^\infty e^{-tz}t^{-2}\,dt$. Read $Y(u),Y(u+h)$ and $N(v)$ with $u,h>0$ and $v\ge u+h$. Allow absolute errors of at most $\varepsilon$ in each vacuum reading and $\kappa$ in $N(v)$.

Set $J(z)=B(u,z)-B(u+h,z)$, $A_0=A(v,0)$, $A_Z=A(v,Z)$, $r=J(0)/A_0$ and $q=J-rA(v,\cdot)$. Draw $t_0,t_1$ independently from the vacuum window and the Newton tail, each normalized using its weight at zero mass. Then $t_1>t_0$ almost surely, so $q(z)/z=J(0)\mathbb E\int_{t_0}^{t_1}e^{-zt}\,dt$ is strictly positive and decreasing for $z>0$. Exact readings give $\int q\,d\mu=0$, confining the spectrum to zero mass. The Newton reading fixes the weight and either vacuum reading fixes $b$. With the two vacuum readings alone, any single positive mass can match their difference by adjusting its weight through $J$, then match the absolute level through $b$. One vacuum and one Newton reading leave the same ambiguity, with $A$ fixing the weight.

Write $N_*=M_*A_0$ and $L=2\varepsilon+r\kappa$, and suppose $0\le\kappa<N_*$. The worst squared-mass transport after normalizing the original spectrum to a probability is

$$
\sup W_1=Z\min\!\left\{1,\frac{A_0 L}{q(Z)(N_*-\kappa)+(A_0-A_Z)L}\right\}.
$$

If the normalized mean squared mass is $Z\theta$, then $q(z)\ge q(Z)z/Z$, and convexity of $A(v,z)$ gives $\int A\,d\mu/\mu([0,Z])\le A_0-(A_0-A_Z)\theta$. Combine these with $\int q\,d\mu\le L$ and $\int A\,d\mu\ge N_*-\kappa$ for the upper bound. When the fraction is below one, put weight $L/q(Z)$ at $Z$ and add weight at zero to give Newton reading $N_*-\kappa$. Adjust $b$ to make the vacuum errors $(+\varepsilon,-\varepsilon)$. When the fraction reaches or exceeds one, $[N_*-\kappa,N_*+\kappa]$ intersects $[(M_*J(0)-2\varepsilon)A_Z/J(Z),(M_*J(0)+2\varepsilon)A_Z/J(Z)]$, so a single positive weight at $Z$ meets both budgets.

Fix $u,Z,M_*$ and take $v=u+2h$ with $h\downarrow0$. The short window gives $r/h\to u^{-2}$ and $q(Z)/h\to c_Z=u^{-3}(e^{-uZ}-uA(u,Z))>0$. Uniform recovery requires and follows from $\varepsilon/h\to0$ and $\kappa\to0$. Along such paths, the leading worst-case transport is $Z(2\varepsilon/h+u^{-2}\kappa)/(M_*c_Z)$. This measurement design assumes the same scalar species supplies both responses and the Newton background can be subtracted separately.

## Sampling layouts for vacuum and Newton readings {#sec-ou-appf-mixed-reading-layout}

**Combining vacuum and Newton readings (hand derivation).** If the total spectral weight and the bare vacuum constant are both unknown, a Newton reading of the same positive scalar spectrum supplies an independent constraint. Take squared masses $z\in[0,Z]$ and a reference spectrum $M_*\delta_s$ with $M_*>0$ and $0<s<Z$. Use three vacuum readings $b+\int B(w_i,z)\,d\mu(z)$ at $w_0=u<w_1<w_2=u+L$, and one normalized Newton reading $\int A(w_2,z)\,d\mu(z)$, where $A(w,z)=w^{-1}E_2(wz)$. For minimally coupled real scalars the latter equals $12\pi$ times the spectrum's contribution to $K$. The bare constant $b$ is independent of the cutoff, and the known Newton background is subtracted. Put $h_i=w_i-w_{i-1}$ and allow an absolute error of $\varepsilon$ in each of the four readings. Fix $u,Z$, the reference spectrum, and its bare term. The candidates $(\mu,b)$ range over finite nonzero positive Borel measures on $[0,Z]$ and real bare terms whose four readings each differ from their reference values by at most $\varepsilon$. [Candidate spectra and the joint error bound](https://github.com/the-omega-institute/trureturing-books/issues/1689#issuecomment-7251597737) As $L\downarrow0$, the normalized positive spectrum is recovered uniformly exactly when $\Delta=4\varepsilon/(h_1h_2)\to0$. For positive $\Delta$ tending to zero, the worst transport distance in squared mass is

$$
\sup W_1(\mu/\mu([0,Z]),\delta_s)
\sim \sqrt{\frac{2J_1\Delta}{M_*a(s)J_2}},
\qquad
a(z)=u^{-3}e^{-uz},\qquad
J_j=\int_u^\infty (t-u)^j t^{-2}e^{-st}\,dt .
$$

Take the negatives of the first and second vacuum divided differences and multiply the second by $2$. These eliminate $b$ and tend to $a$ and $a(-z-3/u)$, respectively. After division by $a$, these functions cancel the tangent to $A(u,z)/a(z)$ at $s$. The remainder is strictly positive away from $s$. Multiplying back by $a$ gives the local quadratic coefficient $J_2/2$. This quadratic remainder controls the mean absolute displacement. Two layers on opposite sides of $s$ attain the leading term by adjusting their weights to keep the Newton reading fixed and using the full vacuum error budgets with alternating signs. Equal spacing uniquely minimizes $4/(h_1h_2)$ and gives $16/L^2$. If one spacing is of order $L^2$, the tolerance must still be of smaller order than $L^3$.

With two vacuum and two Newton readings, the best sampling layout depends on their relative precision. Place the vacuum pair at the ends of the left window and the Newton pair at the ends of the right window, with the windows meeting at one point across the span $L$. Let $\varepsilon$ and $\kappa$ be the absolute error bounds per vacuum and Newton reading, respectively. For a fixed positive error ratio $\varepsilon:(\kappa/u)$, the optimal window length ratio is $\sqrt{\varepsilon}:\sqrt{\kappa/u}$. Uniform recovery requires both errors to be $o(L^2)$ and holds under that condition. For a positive error budget in this regime, the expression above still gives the leading worst-case transport distance, with $\Delta$ replaced by

$$
\Delta_{\rm mix}=\frac{4(\sqrt{\varepsilon}+\sqrt{\kappa/u})^2}{L^2}.
$$

Divide each short-window integral by its value at zero mass. Both have leading term $e^{-uz}$. Their midpoints are separated by $L/2$, so dividing the difference by this separation isolates $ze^{-uz}$. This supplies the coordinate needed to cancel the value and slope of the absolute Newton kernel at the reference level. For window length fractions $x,y$ and midpoint separation $|D|L$, the effective error budget in this step is $2(\varepsilon/x+\kappa/(uy))/(|D|L^2)$. The bound $|D|\le1-(x+y)/2$ and the Cauchy–Schwarz inequality give the stated optimum. This comparison holds for layouts whose endpoint positions are fixed relative to the span.

If both pairs are placed at the same two cutoffs, their midpoints coincide and the normalized window integrals differ by only $O(L^2)$. A positive spectrum on two levels can match both Newton readings exactly and stay a fixed positive transport distance from the reference layer, with vacuum errors bounded by a constant times $L^3$. Staggering the windows recovers the quadratic error scale with the same four readings.

This resolution bound uses two proper-time integrals of the same scalar spectrum. A physical implementation would have to vary its cutoff and isolate its Newton contribution from the background.
