# Stationary forward-circle approximation and actual cost

Can allowing a sample to dwell, change speed and wind around the circle reduce the actual length needed to approximate the complete RH correlation?
For every fixed $H>0$ the squared logarithmic cost of the constant-speed class becomes logarithmic.
The [proof for every fixed horizon](appendix-a-native-rh-all-horizon-circle-cost.md#sec-rh-all-horizon-cost)
combines narrow triangles with residual rotations to achieve error strictly below tolerance on the original closed interval.
Here we give the full-class lower bound and identify the exact leading coefficient on an explicit nonempty short-lag range.
The proof first approximates both correlation and actual cost of every finite-mean stationary forward law by finite periodic mixtures.
It then constructs continuous paths from finite rotating blocks to reach the sharp leading value.
Periodization and duality hold for every fixed $H>0$; the sharp upper bound retains the local range specified below.

[Gaussian model mixtures, fixed thresholds and forward grids](appendix-a-native-rh-gaussian-mixtures.md)
studies another construction with dependent labels: an exact finite matching condition,
positive-duration actual laws and direct cost, together with the limits of fine-grid mechanisms.

For stations that observe a signed unit normal after finitely many original gates, the same cusp gives a joint budget for gate count and actual waist length. [Original gate budgets](#sec-rh-waist-gate-resources)

This page is an `ARGUED` manual derivation. RH, the complete spectrum, the zero count and the native metric are the mathematical inputs used in
[global spectral realizations](appendix-a-native-rh-global-observables.md).
The derivative input for the cusp comes from the fixed revision of
[`ActualKernelCusp.lean`](https://github.com/the-omega-institute/trureturing/blob/b0a096f62db56e6c6723ee6f539660f1aaa70b2c/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.lean):
we use the analytic facts supplied by `hasDerivAt_R`, `hasDerivAt_r1`, `r1_limit`, `r2_bound`, `r1_bound` and `cusp_remainder_bound` there.
The private auxiliary lemmas are cited as analytic evidence in that source file.
The written arguments below supply the new path constructions and variational conclusions.

## The complete target, path class and main result {#sec-rh-circle-setting}

All logarithms are natural. Let $I$ index every signed nontrivial zero occurrence, including analytic multiplicity. Fix

$$
\begin{aligned}
w_k&=(1/4+\gamma_k^2)^{-1},\qquad M=\sum_{k\in I}w_k\in(0,\infty),\\
F(x)&=K(x)/M=\sum_{k\in I}\frac{w_k}{M}e^{i\gamma_kx}.
\end{aligned}
$$

The given spectrum has real nonzero $\gamma_k$.
Conjugate symmetry makes $F$ real, even and continuous, with $F(0)=1$ and $|F|\le1$.
Absolute uniform convergence allows equal ordinates to be grouped by adding all their masses.
Equivalently, each positive ordinate occurrence has cosine weight $a_\gamma=2/(\gamma^2+1/4)$, summing to $M$.
Every later width cutoff approximates this complete $F$ and leaves the spectral target and normalization fixed.

Use the orthonormal pure imaginary quaternions $u=q_0$ and $v=(2q_1-q_0)/\sqrt3$, and put

$$
q(\theta)=u\cos\theta+v\sin\theta,\qquad
\rho_0=1/\sqrt2-1/2.
$$

The six vertices $q_j=q(j\pi/3)$ have numerators $i+j,i+k,-j+k,-i-j,-i-k,j-k$, divided by $\sqrt2$.
The forward sectors repeat the original gate order $(1,910,462,1,910,462)$, with actual arclength element $\rho_0|d\theta|$.
Time remains the original real station time throughout.

Equip $\mathcal X=C(\mathbb R,q(\mathbb R))$ with the Borel structure of the compact-open topology.
It is a Polish space, and evaluations at rational times generate its Borel $\sigma$-algebra.
Let $\mathcal A$ contain all Borel probability laws invariant under every real shift $S_sQ(t)=Q(t+s)$,
supported on paths with locally absolutely continuous nondecreasing real lifts $\theta$.
Arbitrary latent dependence, dwelling, nonnegative variable speeds without a common bound, and infinite means are allowed.
Each sample has finite lifted travel on compact intervals. For $s\le t$, write

$$
A_Q(s,t)=\theta(t)-\theta(s),\quad
C_\Pi(x)=\mathbb E_\Pi\langle Q(0),Q(x)\rangle,\quad
L_H(\Pi)=\rho_0\mathbb E_\Pi A_Q(0,H).
$$

The increment $A_Q$ is independent of the lift anchor and counts every full turn.
Fix $H>0$, let $\|\cdot\|_H$ denote the uniform norm on $[0,H]$, and for tolerance $\delta\ge0$ define the original problem by

$$
V_H(\delta)=\inf\{L_H(\Pi):\Pi\in\mathcal A,\ \|C_\Pi-F\|_H\le\delta\}.
$$

An empty infimum is $+\infty$. Strict tolerance replaces $\le\delta$ by $<\delta$.
Let $\alpha\in(\pi/2,\pi)$ be the unique root of $\tan(\alpha/2)=\alpha$, and write

$$
\kappa_{\rm circ}=\frac{1-\cos\alpha}{\alpha}=\sin\alpha.
$$

This geometric loss constant differs from the squared spectrum's zero-frequency mass $\kappa$.
The derivative input guarantees that the following $H_{\rm grid}$ is positive:

$$
\begin{aligned}
c_0&=(\gamma_E-1+\log(2\pi))/2,\\
h_{\rm safe}&=\min\left\{\frac18,e^{-2|c_0|-3},
\left[\frac{M}{2(|c_0|+3)}\right]^2\right\},\\
H_{\rm grid}&=\max\{h\in(0,1/8]:K(h)\ge0,\ K'(h)\le0\}.
\end{aligned}
$$

Here $\gamma_E$ is Euler's constant.
We prove that at every positive tolerance the full and finite stationary periodic piecewise linear lift classes
have the same closed and strict infima, together with an
[attained signed lag-measure dual](#sec-rh-circle-dual).
For each fixed $0<H\le H_{\rm grid}$, writing $D=\log(1/\delta)$, we also prove

$$
V_H(\delta)=\frac{H\rho_0}{2M\kappa_{\rm circ}}D+o_H(D)
\qquad(\delta\downarrow0).
$$

We first establish measurability, periodic approximation and tolerance boundaries for the whole path class,
then prove this exact local value.

## Measurable lifts and stationary actual rate {#sec-rh-circle-rate}

The required set of paths is Borel. Fix $\theta(0)$ as the principal argument of
$\langle Q(0),u\rangle+i\langle Q(0),v\rangle$.
Along dyadic subdivisions from zero to any rational endpoint, sum the principal signed angles between adjacent values.
Uniform continuity makes each lifted change smaller than $\pi$ on sufficiently fine subdivisions,
so these sums converge to the increment of the unique continuous lift.
Every rational-time lift value is therefore Borel, and these values specify a Borel map into $C(\mathbb R,\mathbb R)$.
Monotonicity is the countable test comparing pairs of rational endpoints.
On each $[-n,n]$, absolute continuity is equivalent to the following condition:
for each positive integer $k$ there is a positive integer $m$ such that every finite disjoint family
of rational-endpoint intervals of total length less than $1/m$ has sum of absolute lift changes less than $1/k$.
These are countable conditions. Continuity and rational approximation of endpoints extend them to arbitrary endpoints.

For a forward path, $A_Q(s,t)$ equals total variation for the unit normal-circle geodesic metric.
Total variation is the supremum of partition sums with the fixed endpoints and rational interior points,
and hence is measurable.
Sufficiently fine partitions have angular increments smaller than $\pi$ and recover the entire lifted increment,
including every winding.

Put $g(h)=\mathbb E A_Q(0,h)$ for $h\ge0$.
Additivity of increments and full real-shift invariance give $g(a+b)=g(a)+g(b)$
in nonnegative extended real values, and $g$ is nondecreasing.
If $g(h_0)$ is finite for some $h_0>0$, finite interval covers make every positive value finite.
Additivity first gives linearity on rational multiples; monotonicity then squeezes every real argument,
yielding $g(h)=mh$ for one finite $m\ge0$.
If one positive duration had infinite mean and another finite mean, a finite cover by the latter would contradict it.
Thus the alternative is infinite mean at every positive duration.
Write $J(\Pi)=\rho_0m$, allowing $m=+\infty$; then $L_H=HJ$ in every case.
No differentiation of an expectation or ergodic hypothesis is involved.

Orthonormality gives $C_\Pi(x)=\mathbb E\cos A_Q(0,x)$ for $x\ge0$.
Path continuity and bounded convergence make the correlation continuous;
stationarity makes it even, with $C_\Pi(0)=1$ and $|C_\Pi|\le1$.
These facts require no moment assumption.

## Periodic laws approximating correlation and actual cost together {#sec-rh-circle-periodic}

A periodic atom $a$ is specified by a nondecreasing real lift $\Theta_a$ with period $P_a>0$,
finitely many linear pieces in one period, and
$\Theta_a(t+P_a)=\Theta_a(t)+2\pi k_a$ for a finite integer $k_a\ge0$.
Take a uniform temporal phase $U_a\in[0,P_a)$ and set $Q(t)=q(\Theta_a(t+U_a))$.
This is a Borel law invariant under all real shifts. Its correlation and actual cost are

$$
\begin{aligned}
c_a(x)&=\frac1{P_a}\int_0^{P_a}
\cos(\Theta_a(t+x)-\Theta_a(t))\,dt,\\
J_a&=\rho_0\frac{2\pi k_a}{P_a},\qquad L_a=HJ_a.
\end{aligned}
$$

Indeed the lift derivative is nonnegative and periodic, with period integral $2\pi k_a$.
Tonelli gives mean increment $2\pi k_ah/P_a$ over every duration $h$.
For $k_a=0$ the monotone lift is constant.
Finite winding permits each linear piece to be refined at finitely many native sector junctions.
Let $\mathcal P$ be the finite probability mixtures of these atom laws,
each atom with its own uniform temporal phase.
There is no fixed common period, winding, piece count or speed cap.

For every $\Pi\in\mathcal A$ with $J(\Pi)<\infty$ and every $\epsilon_C,\epsilon_J>0$,
there exists $\Pi_{\rm per}\in\mathcal P$ such that

$$
\|C_{\Pi_{\rm per}}-C_\Pi\|_H<\epsilon_C,
\qquad |J(\Pi_{\rm per})-J(\Pi)|<\epsilon_J.
$$

To prove this, take $T>H$ and $P=T+H$.
Retain each original lift on $[0,T]$, put $A=A_Q(0,T)$, and take
$k=\lceil A/(2\pi)\rceil$ and $r=2\pi k-A\in[0,2\pi)$.
Advance linearly by $r$ during the additional real time interval $[T,T+H]$,
then extend periodically with lift increment $2\pi k$.
The resulting $p_Q$ is continuous, forward and locally absolutely continuous,
and adds less than one full turn of actual travel.
The preceding measurable lift construction and the ceiling map make $Q\mapsto p_Q,k$ Borel.

Temporarily retain the entire original probability mixture over $Q$ and give each $p_Q$ a uniform temporal phase.
For $0\le x\le H$, phases $t\in[0,T-x]$ observe exactly the original pair $Q(t),Q(t+x)$.
Stationarity and bounded Fubini give expected integral $(T-x)C_\Pi(x)$ over that set.
The remaining phases have length $H+x$; both correlation integrands have modulus at most one.
Thus the temporarily mixed correlation $C_T$ satisfies

$$
\|C_T-C_\Pi\|_H\le\frac{4H}{P}.
$$

If $J(\Pi)=\rho_0m$, the temporary rate is

$$
J_T=\frac{\rho_0}{P}(mT+\mathbb E r),\qquad
|J_T-J(\Pi)|\le\frac{\rho_0(2\pi+mH)}P.
$$

This controls cost in both directions; the retained $A$ includes all winding travel.
Map each $Q$ into the separable Banach space $C([0,H],\mathbb R)\times\mathbb R$ by
$(c_{p_Q},\rho_0 2\pi k/P)$.
The correlation functional is continuous in the uniform topology on periodic paths, so this map is Borel.
The first coordinate has norm at most one and the second is integrable.
Its Bochner expectation belongs to the closed convex hull of its values:
otherwise Hahn–Banach separation would give a continuous linear functional whose value at the expectation
strictly exceeds every value on that set, contradicting interchange with the Bochner integral.
Consequently finitely many actual sample segments and probability weights approximate $(C_T,J_T)$
arbitrarily well in the product norm of correlation and rate.

Only finitely many deterministic closed lifts now remain.
Interpolate their real angles on sufficiently fine finite time partitions, retaining both endpoints and exact winding.
The interpolation stays nondecreasing and converges uniformly by uniform continuity.
Extension by the same increment gives the same uniform error on all periods.
If the uniform normal error is $d$, the two correlation integrands differ by at most $2d$ at every real lag.
The rate is unchanged.
Choose $T$ first to control both periodization errors, then the finite convex combination,
and finally the finitely many interpolations to meet $\epsilon_C$ and $\epsilon_J$ separately.
This proves density of finite-lag correlations together with mean actual rates.
It asserts neither convergence of whole path laws or latent statistics nor exclusion of infinite-mean laws from the original problem.

## The same positive tolerance, the zero endpoint and zero-cost boundaries {#sec-rh-circle-slack}

For every $\delta>0$ there is a finite-cost strictly feasible law in $\mathcal P$.
Choose a finite height $T$ with positive-ordinate tail mass $R_T=\sum_{\gamma>T}a_\gamma$
satisfying $2R_T/M<\delta$.
Retain every occurrence with $\gamma\le T$, its mass $a_\gamma/M$ and constant angular speed $\gamma$,
and put the tail probability $R_T/M$ at zero speed.
Bounded heights contain finitely many occurrences and $R_T\to0$.
Positive speeds give atoms of period $2\pi/\gamma$ and winding one; zero speed gives a constant path.
The resulting finite mixture has finite cost and, on the whole real line,

$$
0\le C_0(x)-F(x)=\frac1M\sum_{\gamma>T}a_\gamma(1-\cos\gamma x)
\le\frac{2R_T}M<\delta.
$$

Fix such a $\Pi_0$, with error $e_0<\delta$ and cost $L_0$.
If a full-class law $\Pi$ is closed-feasible with finite cost $L$, then
$\Pi_b=(1-b)\Pi+b\Pi_0$, $0<b<1$, is still in the full class.
Its cost tends to $L$ and its error is at most $\delta-b(\delta-e_0)$.
Apply periodic density with correlation error less than half this positive slack and arbitrarily small cost error.
The resulting finite periodic mixture is strictly feasible at the same $\delta$.
Starting with finite-cost laws approaching the full closed infimum, and using the class inclusions, gives

$$
V_H^{\rm closed}(\delta)=V_H^{\rm strict}(\delta)
=V_{H,\rm per}^{\rm closed}(\delta)=V_{H,\rm per}^{\rm strict}(\delta)<\infty.
$$

Periodization alone would give $\delta+\epsilon$;
the finite-cost strict interior point and convex slack keep the tolerance unchanged.
Infinite-cost competitors cannot lower these finite infima.
Mixing near-optimal laws at different tolerances also makes $V_H$ convex, nonincreasing, nonnegative and finite on $(0,\infty)$.
A finite convex function is continuous and locally Lipschitz inside an open interval:
on a larger compact subinterval, convexity bounds internal secant slopes by endpoint secant slopes.
Both one-sided limits therefore equal the value at every positive tolerance.

For every forward increment $z\ge0$, $1-\cos z\le z$, by integrating $\sin t\le1$ from zero to $z$.
Thus a finite-mean law has $1-C_\Pi(x)\le mx$.
The cusp makes $(1-F(x))/x\to\infty$, so no law matching $F$ exactly on any $[0,H]$ can have finite mean.
Specifically, draw $\Gamma$ with mass $a_\gamma/M$ per positive ordinate occurrence,
independently take $\Phi$ uniform modulo $2\pi$, and set $Q(t)=q(\Phi+\Gamma t)$.
Conditional on $\Gamma$, every real shift preserves uniform phase;
orthonormality gives correlation $\mathbb E\cos(\Gamma x)=F(x)$.
Each sample has finite speed, a forward locally absolutely continuous path and finite actual compact-span travel.
Exact feasibility is therefore nonempty, but every exact law has infinite expected length on every positive span,
and $V_H(0)=\infty$.
Every law in $\mathcal P$ has finite cost, so its closed zero-tolerance feasible set is empty instead.
Equality of these extended infima does not identify the feasible sets.
Strict feasibility at zero tolerance is impossible in both classes.
The same inequality directly proves $V_H(\delta)\to\infty$:
first fix a small $x$ making $H\rho_0(1-F(x))/x$ arbitrarily large, then take $\delta<(1-F(x))/2$.

Put

$$
E_H=\max_{0\le x\le H}(1-F(x))\in(0,2].
$$

Continuity gives the maximum and the cusp makes it positive.
Constant paths have correlation one and error exactly $E_H$, so $V_H=0$ for $\delta\ge E_H$.
If $0<\delta<E_H$, some $x>0$ has $1-F(x)>\delta$, whence
$V_H\ge H\rho_0(1-F(x)-\delta)/x>0$; strict feasibility supplies a finite upper bound.
Zero-cost laws are exactly all probability laws supported on globally constant paths.
Indeed zero expectation of nonnegative $A_Q(0,H)$ makes that increment vanish almost surely;
stationarity makes it vanish simultaneously on all $[nH,(n+1)H]$.
Monotonicity makes the lift constant on this countable cover. The converse is immediate.
This characterizes every closed zero-cost minimizer for $\delta\ge E_H$, with arbitrary spatial distribution.
For $\delta>E_H$ constants also strictly attain zero.
At $\delta=E_H$ the strict infimum remains zero but is not attained, since every zero-cost law has error exactly $E_H$.
One may also verify this boundary by mixing constants with a finite-cost law of error below $E_H$
and sending the latter's weight to zero.

## An attained lag-measure dual {#sec-rh-circle-dual}

Let $X=C([0,H],\mathbb R)$ and let $\mathcal M([0,H])$ contain all finite real signed regular Borel measures,
with the total variation norm.
Here finite means finite total variation, without a finite-support requirement.
For $\lambda\in\mathcal M([0,H])$, write

$$
\alpha_H(\lambda)=\inf_a\left\{L_a-\int c_a\,d\lambda\right\},
$$

where the inner infimum ranges over all periodic piecewise linear lift atoms above,
with unrestricted period, winding and piece count.
Since $L_a\ge0$ and $\|c_a\|_H\le1$, and a constant atom is available,
$-\|\lambda\|_{\rm TV}\le\alpha_H(\lambda)\le-\lambda([0,H])$.
Thus it is a finite real number. For every $\delta>0$, the exact dual formula is

$$
V_H(\delta)=\max_{\lambda\in\mathcal M([0,H])}
\left\{\int F\,d\lambda-\delta\|\lambda\|_{\rm TV}+\alpha_H(\lambda)\right\}.
$$

For weak duality, costs and correlations of finite mixtures are convex averages,
so the infimum of cost minus pairing over such mixtures equals the atom infimum.
A feasible law has $\int(F-c)\,d\lambda\le\delta\|\lambda\|_{\rm TV}$,
and hence the dual expression does not exceed its cost.
The four equal infima above give the bound by $V_H$.

To prove equality and multiplier existence, let $\mathcal B$ be the finite convex hull
of $(c_a,L_a)$ in $X\times\mathbb R$, and define

$$
h(y)=\inf\{L:(c,L)\in\mathcal B,\ \|c-F-y\|_H\le\delta\}.
$$

Then $h\ge0$ is convex and $h(0)=V_H(\delta)$.
The strictly feasible pair $(c_0,L_0)$ supplies $r=\delta-\|c_0-F\|_H>0$
and $h(y)\le L_0$ for $\|y\|_H<r$.
Thus $h$ is finite and locally bounded on an open neighborhood of zero,
and convexity makes it continuous there.
The Hahn–Banach supporting argument supplies a continuous linear subgradient $\ell$:
$h(y)\ge h(0)+\ell(y)$ for every $y$.
Specifically, separate the interior of the convex epigraph from the boundary point $(0,h(0))$;
the neighborhood just obtained makes the interior nonempty.
The separating functional has nonpositive vertical coefficient because the epigraph is upward unbounded.
That coefficient cannot vanish, since each $y$ near zero has a finite epigraph point.
Normalize the negative coefficient to obtain the stated subgradient.
A convex combination of any epigraph point with an interior point is interior;
passing to the endpoint extends the supporting inequality to the whole epigraph.
Neither a closed epigraph, primal compactness nor a primal minimizer is needed.

Riesz representation writes $\ell$ as integration against a finite signed regular measure $\lambda$.
For each atom and each $\|b\|_H\le\delta$, we have $h(c_a-F+b)\le L_a$, so

$$
L_a-\int c_a\,d\lambda
\ge V_H(\delta)-\int F\,d\lambda+\int b\,d\lambda.
$$

The supremum over $b$ is $\delta\|\lambda\|_{\rm TV}$.
Taking the atom infimum shows that this particular $\lambda$ has dual value at least $V_H$.
Weak duality proves equality and actual attainment of the maximum.
The infimum of $L_H-\int C\,d\lambda$ over the whole $\mathcal A$ also equals $\alpha_H$.
Infinite-cost laws do not contribute; periodic density approximates every finite-cost law in correlation and cost,
and the pairing error is at most the uniform correlation error times total variation.
The converse inequality follows from subclass inclusion.

At $\delta=0$ the supremum formula still has extended value infinity, but no finite measure attains it.
Fix $x\in(0,H]$, take $a_x=H\rho_0/x$ and $\lambda_x=-a_x\delta_x$.
The direct actual-cost inequality gives $L_a+a_xc_a(x)\ge a_x$, with equality for a constant atom,
so $\alpha_H(\lambda_x)=a_x$.
Its zero-tolerance dual value is $a_x(1-F(x))\to\infty$.
Every single finite-measure dual value is finite, so none attains that infinite supremum.
For $\delta\ge E_H$, the zero measure attains zero.
There is no resulting finite-support theorem for a general positive-tolerance maximizing measure.
The inner atom extremum remains unevaluated;
this duality does not establish a primal minimizer for $0<\delta<E_H$.

## A sharp loss lower bound for every forward law {#sec-rh-circle-lower}

The function $(1-\cos z)/z$ is at most $2/\pi$ for $z\ge\pi$.
On $(0,\pi)$ its derivative has the sign of $z-\tan(z/2)$.
The function $\tan(z/2)-z$ decreases to a negative minimum at $\pi/2$, then strictly increases to infinity,
so its unique root in $(0,\pi)$ is the $\alpha$ above.
The ratio increases before that root and decreases afterward; at the root it equals $\sin\alpha$.
Consequently

$$
\frac2\pi<\kappa_{\rm circ}<1,\qquad
1-\cos z\le\kappa_{\rm circ}z\quad(z\ge0).
$$

Equality in the latter holds exactly at $z=0$ or $z=\alpha$;
also $\kappa_{\rm circ}<1$ follows from $\sin\alpha<1$.
Every finite-mean law in the original class therefore satisfies

$$
1-C_\Pi(x)\le\kappa_{\rm circ}mx\qquad(x\ge0).
$$

If this law also satisfies the original interval's feasibility condition $\|C_\Pi-F\|_H\le\delta$, where $\delta\ge0$,
then $1-F(x)-\delta\le1-C_\Pi(x)$ and $m\ge0$ give

$$
m\ge\frac1{\kappa_{\rm circ}}
\sup_{0<x\le H}\frac{(1-F(x)-\delta)_+}{x}.
$$

Infinite-cost feasible laws automatically satisfy the intended cost lower bound.
Use the actual cusp input

$$
K(x)=M+\frac x2\log x+c_0x+R(x),\qquad |R(x)|\le2x^2
\quad(0<x\le1/2).
$$

For $0<\delta<1$ with $2M\delta\le\min(H,1/2)$,
choose the actual lag $x=2M\delta$ inside the original interval. This gives

$$
V_H(\delta)\ge\frac{H\rho_0}{\kappa_{\rm circ}}
\left\{\frac{D-\log(2M)-1}{2M}-\frac{c_0}M-4\delta\right\}.
$$

For every fixed $H>0$, the lower leading coefficient is thus at least $H\rho_0/(2M\kappa_{\rm circ})$.
Equality in a single increment inequality need not satisfy all lag constraints simultaneously;
a sharp upper bound still needs a construction.

## Actual derivatives, the local endpoint and a positive width representation {#sec-rh-circle-horizon}

The cited source gives $R'=r_1$ and $r_1'=r_2$ on $0<x<\log2$, and proves $1/2<\log2$.
On $0<x\le1/2$, it gives $r_1(x)\to0$, $|r_2(x)|\le4$ and $|r_1(x)|\le4x$,
with $R$ continuous and $R(0)=0$.
Extend $r_1$ by zero at zero.
The mean value theorem and the endpoint limit make it $4$-Lipschitz on the closed half-unit interval,
and hence absolutely continuous.
Its derivative $r_2$ is measurable and integrates to its increments.
The fundamental theorem of calculus for $R$, followed by passage of a positive lower endpoint to zero,
gives $R(x)=\int_0^xr_1(t)\,dt$.
The exact derivative identities yield

$$
F'(x)=\frac{(\log x+1)/2+c_0+r_1(x)}M,\qquad
F''(x)=\frac{1/(2x)+r_2(x)}M.
$$

No unjustified differentiation of an $O(x^2)$ remainder or the spectral series is used.
The derivative $F'$ is absolutely continuous on compact subintervals of $(0,1/2]$,
and $F''(x)\ge[1/(2x)-4]/M$.
Thus $F$ is strictly convex on $(0,1/8)$, with nonnegative second derivative also at $1/8$.

For $0<x\le h_{\rm safe}$, $\log x\le-2|c_0|-3$ and $4x\le1/2$, giving $K'(x)\le-1/2$.
The inequality $\log y\le y-1$ gives $x\log(1/x)/2\le\sqrt x$.
Since $x\le1$, we obtain

$$
K(x)\ge M-\sqrt x-|c_0|x-2x^2
\ge M-(|c_0|+3)\sqrt x\ge M/2>0.
$$

This makes the defining set for $H_{\rm grid}$ nonempty and gives $0<h_{\rm safe}\le H_{\rm grid}\le1/8$.
Curvature makes $K'$ nondecreasing in this range.
If $h$ belongs to that set, then every $0<x\le h$ has $K'(x)\le0$ and $K(x)\ge K(h)\ge0$.
The set is therefore downward closed.
Continuity of $K,K'$ at positive endpoints includes its positive supremum,
so the set is exactly $(0,H_{\rm grid}]$.
If $H_{\rm grid}<1/8$, at least one equality $K(H_{\rm grid})=0$ or $K'(H_{\rm grid})=0$ holds;
otherwise continuity would extend it.
The endpoint $H_{\rm grid}$ specifies the range used for the local representation below.
Logarithmic order in the full class holds for every fixed horizon.

Now fix $0<H\le H_{\rm grid}$. Put $A_0=1/(2M)$ and define

$$
\begin{aligned}
T_a(x)&=(1-|x|/a)_+,\qquad f(a)=aF''(a)=A_0+\frac{a r_2(a)}M\quad(0<a<H),\\
c_H&=F(H)\ge0,\qquad d_H=-HF'(H)\ge0.
\end{aligned}
$$

The density $f$ is nonnegative, bounded and measurable, and $aF'(a)\to0$, $F(a)\to1$ at zero.
Integration by parts gives $\int_0^Hf(a)\,da=HF'(H)-F(H)+1$,
so $c_H+d_H+\int_0^Hf=1$.
For $0<x<H$,

$$
\int_x^H(a-x)F''(a)\,da=F(x)-F(H)+(H-x)F'(H).
$$

Adding the constant mass and width-$H$ atom cancels the endpoint terms,
yielding a positive representation of the complete target:

$$
F(x)=c_H+d_HT_H(x)+\int_0^HT_a(x)f(a)\,da
\qquad(0\le x\le H).
$$

Normalization includes zero and continuity includes $H$.
Either $c_H$ or $d_H$ may vanish.

Positive mixtures of ideal triangular correlations and constants are nonnegative, nonincreasing and convex at positive lags,
and uniform limits preserve these properties.
If $H_{\rm grid}<1/8$, then just beyond the endpoint either $K=0$ with $K'<0$ gives negative values,
or $K'=0$ is followed by an increase, by strict convexity.
Such ideal triangular mixtures cannot approximate arbitrarily well on an interval crossing that endpoint,
and a vanishing continuous-interpolation error cannot remove this obstruction.
This is a boundary of the triangular-mixture mechanism, not an impossibility for the entire continuous forward path class.

## Continuous forward laws from shifted grids {#sec-rh-circle-grid-laws}

The following common construction turns comparison step correlations into admissible continuous paths.
Fix a width $a>0$ and $0<\eta<1$.
Let $(X_n)_{n\in\mathbb Z}$ be an integer-stationary circle-label sequence,
independently take $U$ uniform on $[0,a)$, and put $b_n=U+na$.
Define the comparison path $S_a(t)=X_n$ on $[b_n,b_{n+1})$.
It may jump and is used solely to calculate correlations.
Let $\Delta_n\in[0,2\pi)$ be the principal forward angle from $X_{n-1}$ to $X_n$.
During $[b_n,b_n+\eta a]$, the actual path advances at nonnegative constant angular speed $\Delta_n/(\eta a)$;
it dwells at $X_n$ for the rest of the cell.

The endpoints agree.
Anchor an angle at one boundary and accumulate nonnegative gaps in both grid directions to obtain a global continuous nondecreasing real lift.
It is piecewise linear and locally absolutely continuous on every compact interval;
finitely many grid points contribute finite total angle there.
Every encountered native sector is traversed in forward order, with arc-interior observations retained.
If all retained widths are at least $r>0$, angular speed is at most $2\pi/(\eta r)$.
This bound verifies the current construction and does not restrict the optimization domain.
Labels, principal forward angles, floor and remainder maps and interpolation formulas are Borel.
Evaluations at rational times are measurable, giving a Borel law on $\mathcal X$.
When labels and widths depend measurably on parameters, the same argument gives a Borel probability kernel for mixing.

Any real shift sends $U$ to its residue modulo $a$ and reindexes the labels by an integer depending on $U$.
The residue stays uniform. Conditional on that residue, the labels undergo a deterministic integer shift,
which preserves their distribution by integer stationarity.
The interpolation rule commutes with this operation, proving invariance of the whole continuous path law under every real shift.
No independent or uniform angular phase is required of the original optimization class.

At any deterministic time $t$, the actual $Q_a(t)$ and comparison $S_a(t)$ can differ only in the first $\eta a$ portion of a cell,
an event of probability $\eta$.
Both vectors have unit norm, so $\mathbb E\|Q_a(t)-S_a(t)\|\le2\eta$.
Consequently, for every real $x$,

$$
\left|\mathbb E\langle Q_a(0),Q_a(x)\rangle
-\mathbb E\langle S_a(0),S_a(x)\rangle\right|\le4\eta.
$$

If a stationary boundary gap has mean $g$, uniform grid origin puts a deterministic time in a transition window with probability $\eta$,
and its mean speed in that window is $g/(\eta a)$.
The mean angular speed is therefore $g/a$.
Tonelli integration of nonnegative speed gives expected actual length exactly $h\rho_0g/a$ over every span $h$,
without an endpoint correction.
This directly counts actual winding and uses no spectral first-moment formula.

## The exact binary benchmark cost {#sec-rh-circle-binary}

Take bi-infinite iid fair labels $X_n\in\{u,-u\}$.
Same-cell observations have overlap one; different-cell labels are independent with mean zero.
A uniform grid origin makes the same-cell probability $T_a(x)$.
Thus the comparison correlation is exactly $T_a$, with mean forward gap $\pi/2$.
For $0<\delta<\min(1,H/M)$, take $r=M\delta<H$ and $\eta=\delta/16$.
Move the width mass on $(0,r)$ to constant paths,
retaining $f(a)\,da$ on $[r,H)$ and $d_H$ at $H$.
The removed mass satisfies

$$
b_r=\int_0^rf(a)\,da=\frac r{2M}+\frac1M\int_0^ra r_2(a)\,da,
\qquad \left|b_r-\frac r{2M}\right|\le\frac{2r^2}M.
$$

All probabilities remain nonnegative and normalized.
The comparison error is $\int_0^r(1-T_a(x))f(a)\,da\in[0,b_r]$, equal to $b_r$ for $x\ge r$.
Since $r<H\le1/8$, $b_r\le\delta/2+2M\delta^2\le3\delta/4$.
Continuous interpolation adds at most $4\eta=\delta/4$, so the actual law meets tolerance on the whole $[0,H]$.
Its exact cost is

$$
\begin{aligned}
L_H^{\rm bin}(\delta)
&=\frac{\pi H\rho_0}{2}
\left[\int_r^HF''(a)\,da+\frac{d_H}H\right]
=-\frac{\pi H\rho_0}{2}F'(r)\\
&=\frac{\pi H\rho_0}{4M}D
-\frac{\pi H\rho_0}{4M}(\log M+1+2c_0)+E_\delta,\\
|E_\delta|&\le2\pi H\rho_0\delta.
\end{aligned}
$$

In the first line, $F'(H)$ cancels the width-$H$ atom contribution, so that atom must be retained.
Both $r$ and $\eta$ are positive and all integrals are finite.
The remainder bound uses $|r_1(M\delta)|\le4M\delta$.
This is the exact expansion for the binary family; its leading coefficient is not the optimal value coefficient.

## Finite rotating blocks and their correlation identity {#sec-rh-circle-blocks}

To approach the sharp loss constant, fix a finite integer $L\ge2$.
Take $J$ uniform on $\{0,\ldots,L-1\}$, independently of bi-infinite iid uniform phases $(\Phi_j)_{j\in\mathbb Z}$.
Put $j(n)=\lfloor(n+J)/L\rfloor$, $p(n)=n+J-Lj(n)$, and define

$$
X_n=q(\Phi_{j(n)}+p(n)\alpha).
$$

An integer shift changes the residue of $J$ and reindexes the independent phases,
so this label sequence is integer-stationary and each label has mean zero.
Labels $k$ cells apart belong to the same block with probability $(1-k/L)_+$.
Their within-block phase difference is $k\alpha$;
independent phases in different blocks give expected overlap zero.
Thus

$$
r_k=\mathbb E\langle X_0,X_k\rangle
=(1-k/L)\cos(k\alpha)\quad(0\le k\le L),
\qquad r_k=0\quad(k\ge L).
$$

An internal boundary advances by $\alpha$.
At a block reset the new phase is independent and uniform,
so the forward gap is uniform on $[0,2\pi)$ with mean $\pi$.
Therefore

$$
g_L=\mathbb E\Delta_n=\frac{(L-1)\alpha+\pi}{L},\qquad
s_L=1-r_1=1-(1-1/L)\cos\alpha>0.
$$

These $r_k$ are label correlations; their indices and lack of argument distinguish them
from the analytic remainder derivatives $r_1(x),r_2(x)$.
Let $R_L$ linearly interpolate the $r_k$ at nonnegative integers, vanish for $y\ge L$, and extend evenly.
If $x/a=n+v$, $0\le v<1$, a uniform grid origin makes the cell-index gap $n$ or $n+1$
with probabilities $1-v$ and $v$.
The rotating-block step comparison correlation is consequently $R_L(x/a)$,
with $-1\le R_L\le1$ and $R_L(0)=1$.

Put $r_{L+1}=0$ and $b_n=r_{n-1}-2r_n+r_{n+1}$ for $1\le n\le L$.
The derivative jump of $R_L$ at each positive integer $n$ is $b_n$,
including the last jump at $L$ where it joins zero.
The function $\sum_{n=1}^Lnb_nT_n(y)$ has the same jumps and also vanishes on $[L,\infty)$.
Their difference has no derivative jumps on $[0,\infty)$, is affine there and hence vanishes.
Evenness extends the identity to the whole real line.
Therefore

$$
R_L(y)=\sum_{n=1}^Lnb_nT_n(y),\qquad
\sum_{n=1}^Lnb_n=1,\qquad \sum_{n=1}^Lb_n=s_L.
$$

The last identity also follows by telescoping the derivative jumps.
The $b_n$ may have either sign; this finite algebraic identity is not yet a probability mixture.

## A logarithmic taper and a nonnegative residual density {#sec-rh-circle-taper}

Fix also $0<\beta<1$ and define finite positive parameters

$$
\begin{aligned}
c&=\frac{(1-\beta)A_0}{s_L},\qquad B=\sum_{n=1}^L|b_n|\log n,\\
R_*&=1+\frac{2(1-\beta)B}{\beta s_L},\\
a_1&=\min\{H/(2L),\beta/(32L)\},\qquad a_0=a_1e^{-R_*}.
\end{aligned}
$$

Let $\psi(a)=1$ for $0<a\le a_0$,
$\psi(a)=\log(a_1/a)/R_*$ for $a_0<a<a_1$, and zero for $a\ge a_1$.
Set

$$
w(a)=c\psi(a),\qquad G(a)=\sum_{n=1}^Lb_nw(a/n),\qquad
f_{\rm res}(a)=f(a)-G(a)\quad(0<a<H).
$$

As a function of $\log a$, $\psi$ is $1/R_*$-Lipschitz,
so $|\psi(a/n)-\psi(a)|\le\log n/R_*$.
Using $\sum b_n=s_L$ gives

$$
G(a)\le cs_L\psi(a)+cB/R_*
\le(1-\beta)A_0+\beta A_0/2=(1-\beta/2)A_0.
$$

The chosen $R_*$ directly ensures $cB/R_*\le\beta A_0/2$;
if $B=0$ the error term vanishes.
For $a>La_1$ every summand vanishes.
For $0<a\le La_1$, the analytic remainder bound gives

$$
f(a)\ge A_0-4a/M=A_0(1-8a)\ge A_0(1-\beta/4).
$$

Thus $f_{\rm res}\ge\beta A_0/4$ on the support of $G$,
and $f_{\rm res}=f\ge0$ outside it.
It is a nonnegative bounded measurable density.
In particular, for $0<a\le a_0$ all $\psi(a/n)=1$, giving the exact identities

$$
G(a)=(1-\beta)A_0,\qquad
f_{\rm res}(a)=\beta A_0+\frac{a r_2(a)}M.
$$

Since $La_1\le H/2$, termwise changes of variable $a=nu$ and the finite identity give

$$
\begin{aligned}
\int_0^HG(a)\,da
&=\sum_{n=1}^Lnb_n\int_0^{a_1}w(u)\,du
=\int_0^{a_1}w(u)\,du,\\
\int_0^{a_1}w(a)R_L(x/a)\,da
&=\int_0^HT_z(x)G(z)\,dz.
\end{aligned}
$$

There are only finitely many signed intermediate terms and $w$ is bounded and integrable,
so the exchanges and substitutions are legitimate.
Substitution in the positive width representation yields, on the same entire interval,

$$
F(x)=c_H+d_HT_H(x)+\int_0^HT_a(x)f_{\rm res}(a)\,da
+\int_0^{a_1}R_L(x/a)w(a)\,da,\qquad 0\le x\le H.
$$

All four final masses are nonnegative, and their total at $x=0$ is one.
The endpoint masses $c_H,d_H$ are unchanged, including either possible zero mass at $H=H_{\rm grid}$.

## Positive-tolerance laws, actual cost and the exact local value {#sec-rh-circle-sharp}

For each fixed finite $L$ and fixed positive $\beta$, put

$$
K_*=\beta A_0+2c+2/M,\qquad
r=\frac{\delta}{4K_*},\qquad \eta=\frac{\delta}{16}.
$$

Take $0<\delta<\min(1,4K_*a_0,4K_*)$, so $0<r<\min(a_0,1)$.
Delete widths in $(0,r)$ from both parts of the representation,
and put their total mass $B_T+B_R$ on constant paths, where

$$
B_T=\int_0^rf_{\rm res}(a)\,da\le\beta A_0r+2r^2/M,
\qquad B_R=\int_0^rw(a)\,da=cr.
$$

Retain the width-$H$ atom, the residual triangular density on $[r,H)$,
and the rotating-block density on $[r,a_1)$.
Masses stay nonnegative and normalized, with constant mass $c_H+B_T+B_R$.
The comparison cutoff error is nonnegative and, on the whole $[0,H]$, at most

$$
\begin{aligned}
E_{\rm cut}(x)
&=\int_0^r(1-T_a(x))f_{\rm res}(a)\,da
+\int_0^r(1-R_L(x/a))w(a)\,da\\
&\le B_T+2B_R\le K_*r=\delta/4.
\end{aligned}
$$

Here we used $T_a\le1$, $-1\le R_L\le1$ and $r<1$.
Use fair binary labels for retained triangular terms and finite rotating-block labels for block terms,
then apply the common positive-duration continuous interpolation rule.
Use the constant path $u$ for the constant mass.
The resulting mixture $\Pi_\delta$ is a Borel actual circle-path law,
stationary under every real shift, with forward locally absolutely continuous lifts.
Each sample has speed at most $2\pi/(\eta r)$, so actual compact-span travel is finite.
Continuous interpolation adds at most $4\eta=\delta/4$ times nonconstant mass at most one.
Consequently

$$
\|C_{\Pi_\delta}-F\|_H\le\delta/2<\delta.
$$

Using the mean boundary angles directly gives the exact mean angular rate and actual length

$$
\begin{aligned}
m_\delta&=\frac\pi2\left[\int_r^H\frac{f_{\rm res}(a)}a\,da+\frac{d_H}H\right]
+g_L\int_r^{a_1}\frac{w(a)}a\,da,\\
L_H(\Pi_\delta)&=H\rho_0m_\delta.
\end{aligned}
$$

Since $r>0$, the integrals and expectations are finite.
Tonelli and full real-shift stationarity include all transition contributions at the span endpoints.
Use the exact residual density on $(r,a_0)$ and boundedness of $r_2$;
the other integrals start at fixed positive $a_0$. This gives

$$
\int_r^H\frac{f_{\rm res}(a)}a\,da=\beta A_0\log(1/r)+O_{H,L,\beta}(1).
$$

Direct integration of the taper also gives

$$
\int_r^{a_1}\frac{w(a)}a\,da
=c\log(a_0/r)+cR_*/2
=c\log(1/r)+O_{H,L,\beta}(1).
$$

Because $\log(1/r)=D+\log(4K_*)$, each fixed constructed family satisfies

$$
m_\delta=A_0\left[\beta\frac\pi2+(1-\beta)\frac{g_L}{s_L}\right]D
+O_{H,L,\beta}(1).
$$

Shrinking transition windows does not change the actual angle advanced per boundary,
so there is no hidden interpolation cost term.
First send $\delta\downarrow0$ for each fixed finite $L$ and fixed $\beta>0$.
The strictly feasible laws give

$$
\limsup_{\delta\downarrow0}\frac{V_H(\delta)}{H\rho_0D}
\le A_0\left[\beta\frac\pi2+(1-\beta)\frac{g_L}{s_L}\right].
$$

Then, in this scalar inequality, first send $\beta\downarrow0$ and then $L\to\infty$.
Since $g_L\to\alpha$ and $s_L\to1-\cos\alpha>0$, the right side tends to $A_0/\kappa_{\rm circ}$.
The full-class lower bound supplies the opposite lower limit,
so the limits agree and prove the exact local value stated at the opening.
Equivalently, given any coefficient excess, first choose one finite $L$ and positive $\beta$,
then take sufficiently small $\delta$ for that family.
No uniform estimate in $L,\beta$ is needed.
No path with $L=\infty$, $\beta=0$, $r=0$ or $\eta=0$ is admitted as a competitor.
The family-dependent $O_{H,L,\beta}(1)$ does not give an $O_H(1)$ remainder for the value;
the value remainder proved here is $o_H(D)$.

Compare with the [constant-speed least length](appendix-a-native-rh-global-observables.md#least-expected-length-in-the-constant-speed-circle-class),
$\mathcal L_H=H\rho_0(D+\log D)^2/(2\pi M)+O_H(D)$.
On the proved local range,

$$
\frac{D V_H(\delta)}{\mathcal L_H(\delta)}\longrightarrow\frac\pi{\kappa_{\rm circ}}.
$$

For every fixed $H>H_{\rm grid}$, the lower bound here and the
[construction for all horizons](appendix-a-native-rh-all-horizon-circle-cost.md#sec-rh-all-horizon-cost)
give $V_H(\delta)=\Theta_H(D)$. The optimal general-horizon coefficient remains open.
The exact ratio above is proved only in the local range.
Each constructed path is defined on the whole real line, while its error guarantee for the complete $F$
continues to cover only the same specified $[0,H]$.
Small-positive-tolerance minimizers, uniqueness, a bounded value remainder or second term,
and evaluation of the inner periodic-atom extremum are not resolved by these arguments.
These are variational results for actual circle paths, with no deduction of native controls, full Law III or physical unification.

## Expected gate count and actual waist length {#sec-rh-waist-gate-resources}

`ARGUED`. How much actual minor-arc length can a stationary original-gate law save by using more gates to produce the same short RH correlation? The joint budgets reduce exactly to finite words on the waist.

Use the normalized loss $u(t)=1-K(t)/M$, where $K$ is the complete RH Gram kernel and $M=K(0)$. Fix $H$ such that $u$ is strictly increasing and strictly concave on $(0,H]$ and $u(H)<1/4$. The RH cusp gives $u(0)=0$, $u'(t)\sim (2M)^{-1}\log(1/t)$, and $b(t):=-u''(t)=1/(2Mt)+O(1)$. These are the short-window assumptions for the RH station model. [Short RH station model](appendix-a-native-rh-spectral-realization.md#exact-common-randomness-native-realization-of-the-short-rh-gram-orbit)

Let $\rho_0=(\sqrt2-1)/2$. A word $W$ uses the original bilateral Hurwitz letters and has strictly acute nonconstant successive arcs, with all signed unit vertices in the waist. Each minor great-circle arc between waist vertices stays at height zero and has actual body length $\rho_0$ times its normal angle. [Waist metric](appendix-a-actual-body-transport.md#ou-waist-central-refinement)

### Joint budgets

For a word $W$, put
$$
D(W)=1-q_{\rm in}\cdot q_{\rm out},\qquad
J(W)=|W|,\qquad L(W)=\rho_0\sum_{\text{letters}}\theta_{\rm letter}.
$$
The receiver observes the signed unit vertices at real times. It sees the state after all operations at that time, and the cost includes all letters and arcs, including a finite ordered word at a single time. The law is invariant under real shifts of the input clock, jointly for states and the marked operations. Sample operation counts are locally finite. Require the expected signed Gram at each two stations of separation $x\le H$ to have absolute error at most $\delta$. Write $N$ and $A$ for the expected count and actual length on a span of length $H$.

Take the convex hull of the pairs $(J(W)/D(W),L(W)/D(W))$ for words with $D(W)>1/2$, allow both budgets to increase independently, and take the closure. Call the resulting set $\mathcal C$. For $0<\delta<u(H)$, set
$$
r_\delta = \max_{0<x\le H}\frac{u(x)-\delta}{x}.
$$
The closure of the feasible upper budget set for $(N,A)$ is exactly $Hr_\delta\mathcal C$. Every word used to compute $\mathcal C$ can be taken to have at most 287 letters. Taking real normal directions or normalized even-norm integer seeds with the original mod-four guard gives the same closed set. The zero budget is feasible at $\delta\ge u(H)$. At zero tolerance both expected resources are infinite for any feasible law. For small positive $\delta$,
$$
r_\delta=u'(\eta),\qquad u(\eta)-\eta u'(\eta)=\delta,\qquad
Hr_\delta\sim \frac{H}{2M}\log(1/\delta).
$$

At normalized count budget one the least normalized length in the closure is $\pi\rho_0/2$. The two-letter word $(462,546)$ from the integer direction $-3j+4k$ has normalized count $50/41$ and normalized length
$$
\frac{25\rho_0}{41}\left[\arccos\frac{12}{25}+\arccos\frac9{25}\right].
$$
This is less than $88.3\%$ of the limiting length at minimum count. Both constructions produce the same short-window correlation at each positive tolerance. The bracket for the length-only optimum has the displayed word cost as its upper bound and $\rho_0\,\theta_*/(1-\cos\theta_*)$ as its lower bound, where $\theta_*\in(\pi/2,\pi)$ solves $\tan(\theta_*/2)=\theta_*$. The exact overall length-only constant remains an optimization over the native word set.

### Lower bound and finite geometric reduction

On a single time interval $(s,t]$, the realized operations form a word and its endpoint deficit is $D$. Operations that repeat a state can be deleted without increasing either cost. At the two stations the endpoint state defines $D$ even if the intermediate operations all occurred at the same instant. An orbit of signed endpoints under the original letters has at most 288 points by the order of the bilateral gate group. Thus deletion between repeated vertices gives a word with at most 287 letters. An empty word or a return to the same state contributes zero deficit and nonnegative costs. [Bilateral group order](appendix-a-native-integer-guard-orbits.md#ou-integer-guard-groups)

If $0<D\le 1/2$, the word satisfies $J/D\ge2$. Its length is at least the direct spherical separation times $\rho_0$. With $\theta=\arccos(1-D)$, the estimate $D\le\theta^2/2$ gives $L/D\ge 2\rho_0$. The original two-letter word $(1,910)$ starts at $(i+j)/\sqrt2$, goes to $(i+k)/\sqrt2$, and ends at $(-j+k)/\sqrt2$. Each leg has angle $\pi/3$, and the endpoint overlap is $-1/2$. Hence this word dominates every pair with $0<D\le1/2$ in both costs. Thus all interval words with $D>0$ have their cost per deficit in $\mathcal C$. [Waist hexagon](appendix-a-native-rh-global-observables.md#exact-global-harmonic-examples-and-a-sufficient-spectral-condition)

For any nonnegative weights $(p,q)\ne(0,0)$, let $m_{p,q}=\inf_{(v,w)\in\mathcal C}(pv+qw)$. On every sample $pJ+qL\ge m_{p,q}D$, including $D=0$. Stationarity makes the expectation of the weighted measure on $(0,x]$ equal to $x(pN+qA)/H$ if the weighted cost on $(0,H]$ is finite. This follows by additivity and monotonicity of the expected measure, which give a nonnegative linear function of interval length. Accuracy gives $\mathbb E D\ge u(x)-\delta$. Maximizing over $x$ yields $pN+qA\ge Hr_\delta m_{p,q}$. The nonnegative supporting halfspaces describe $\mathcal C$, since it is a nonempty closed convex upper set and a strict separator from an upper set cannot have a negative coordinate. The same inequality at $\delta=0$ and $x\downarrow0$ proves infinite expected resources separately, since $J/D\ge1$ and $L/D\ge\rho_0$ for all nonzero deficits.

For a prescribed sequence of letters the waist conditions are homogeneous rational linear equations on the initial imaginary vector, one from each rational prefix matrix. Nonzero vectors in their common real kernel can be approximated by rational vectors in the same kernel using a rational basis. Normalization is continuous. Strict acuteness and $D>1/2$ persist. One common integer scale clears all coordinates of the finitely many rational prefix vectors, and doubling that scale makes the initial squared norm even. The original guard then holds at every step because every prefix vector is integral. Reverse traversal is legal since the alphabet is inverse-closed and the same integral states occur in reverse order. Thus rational original guarded words are dense in the relevant cost pairs.

### Attainment of the upper budget closure

Fix a word with $D>1/2$ and guard if desired. For a width $a\in(0,H]$, take an independent uniform grid phase in $[0,1)$ and an independent sequence of fair binary labels indexed by $\mathbb Z$. A cell carries one or the other signed endpoint of the word. Execute the word or its inverse when the label changes, at the common boundary timestamp, and do nothing when the label stays the same. The shift phase changes modulo one under clock translations and the labels reindex in law. This gives stationarity of the marked path. The probability of a change of endpoint label between two stations a distance $x$ apart is $\min(x/a,1)/2$. The expected deficits and the costs on $[0,H]$ are therefore
$$
d_a(x)=\frac D2\min(x/a,1),\qquad (N_a,A_a)=\frac{H}{2a}(J,L).
$$
Each sample has finitely many operations on every bounded span. The signed observations at a grid boundary follow the right-continuous convention.

Integration of $u'$ and Tonelli give
$$
u(x)=xu'(H)+\int_0^H \min(x,a)b(a)\,da,\qquad 0\le x\le H.
$$
Indeed $u'(t)=u'(H)+\int_t^H b(a)\,da$ for $t>0$, and $u'$ is integrable at zero. The total probability of the full width law with density $(2/D)ab(a)$ and an atom $(2/D)Hu'(H)$ at $H$ is $(2/D)u(H)<1$. Fill the remaining mass with a constant path. This gives the exact short-window Gram loss and is a probability law on full real paths. The expected counts and lengths diverge at zero width.

Let $\delta_H=u(H)-Hu'(H)>0$. For $0<\delta<\delta_H$, the map $\eta\mapsto u(\eta)-\eta u'(\eta)=\int_0^\eta a b(a)\,da$ increases strictly from zero to $\delta_H$. Truncate at its unique inverse $\eta$ and transfer the removed mass to the constant path. The error is between zero and $\int_0^\eta ab(a)\,da=\delta$, with equality for every $x\ge\eta$. Differentiating $(u(x)-\delta)/x$ gives $(\delta-[u(x)-xu'(x)])/x^2$, so $r_\delta=u'(\eta)$. The expected resources of this law are exactly
$$
(N,A)=Hr_\delta(J/D,L/D).
$$
When $\delta_H\le\delta<u(H)$, the maximizer is $H$. Retain only width $H$ with mass $2[u(H)-\delta]/D$ and otherwise use a constant path. The mean loss is $x[u(H)-\delta]/H$. The error starts at zero and increases up to $\delta$, since $u'$ decreases to $u'(H)\ge[u(H)-\delta]/H$. The displayed resource identity remains true in this case. The achieved losses in both recipes are independent of the selected word. Mixing laws for finitely many words takes their resource convex combinations, with identical mean loss. Approximating limits and allowing larger budgets gives $Hr_\delta\mathcal C$ as the closure. The cusp gives $\delta=\eta/(2M)+O(\eta^2)$, and hence the asserted logarithmic scale.

### The minimum-count length and the two-letter comparison

The count ratio satisfies $J/D\ge1$, because a single acute letter has $D<1$ and $D\le2$ for every signed endpoint pair. For the length at this endpoint, each word obeys
$$
\frac{L}{D}\ \ge\ \rho_0\left(\frac{\pi}{2}-\frac{\pi}{\sqrt2}\sqrt{\frac JD-1}\right).
$$
When $0<D\le1$, concavity of cosine on $[0,\pi/2]$ gives $\theta/D\ge\pi/2$, where $\theta=\arccos(1-D)$. When $J=2$ and $D\ge1$, use $\pi-\theta\le(\pi/\sqrt2)\sqrt{2-D}$, from $1-\cos y=2\sin^2(y/2)\ge 2y^2/\pi^2$ for $y\in[0,\pi]$. Division by $D$ gives the asserted estimate, using $\pi/D\ge\pi/2$ and $\sqrt{2-D}/D\le\sqrt{2/D-1}$. For $J\ge3$, the right side is nonpositive. The inequality extends to the convex upper closure by Jensen, since $\pi/2-(\pi/\sqrt2)\sqrt{v-1}$ is convex and decreasing for $v\ge1$.

For the matching count-one limit, take a single diagonal letter that conjugates by $r=(1+i+j+k)/2$. For integers $m,n>0$ take the normalized direction of $m(i+j+k)+n(i-j)$. The conjugation cycles the three coordinates, so its overlap is $(3m^2-n^2)/(3m^2+2n^2)$. Along positive $n/m$ increasing to $\sqrt3$ from below the angle tends to $\pi/2$ from below. Multiplying the integer input by two meets the original guard, while the diagonal letter itself permutes coordinates. Thus $(1,\pi\rho_0/2)$ belongs to $\mathcal C$. In the strict class $J>D$ on every positive-deficit sample. For two letters this follows because their acute angles sum to less than $\pi$. The positive expected deficit at the maximizing lag makes the count-one boundary a limit.

For the shorter two-letter construction, the integer prefix sequence at twice the indicated scale is
$$
-6j+8k\ \xrightarrow{462}\ -6i-8j\ \xrightarrow{546}\ -6i-8k .
$$
The sign triples for addresses $462$ and $546$, in the prime order $(2,3,5;7,11,13)$, are $(++-;++-)$ and $(++-;+-+)$, respectively. Applying the corresponding rule with the conjugate of the second doubled factor and dividing the integer numerator by four gives the displayed sequence. The overlaps after normalizing are $12/25$ and $9/25$ on the two legs and $-16/25$ at the endpoints. Each gate is acute and remains on the waist. The cost counts both arcs and their intermediate vertex at the common station timestamp.

To check the strict percentage bound with rational arithmetic, let $P_8(t)=1-t^2/2+t^4/24-t^6/720+t^8/40320$. The alternating cosine series gives $\cos t\le P_8(t)$ for both $t=1071/1000$ and $t=1203/1000$. Direct substitution gives $P_8(1071/1000)<12/25$ and $P_8(1203/1000)<9/25$. Decrease of cosine on $[0,\pi]$ therefore bounds the normalized length above by $1137\rho_0/820$. Archimedes' bound $\pi>223/71$ then gives $(1137/820)/(\pi/2)<883/1000$.

Finally, $L/D\ge \rho_0\theta/(1-\cos\theta)$ for every word with nonzero deficit. The last ratio minimizes at the one interior solution of $\tan(\theta/2)=\theta$. In fact the derivative has the sign of $\tan(\theta/2)-\theta$ on $(0,\pi)$, and this expression has derivative $[\sec^2(\theta/2)/2]-1$ with a unique transition from negative to positive at $\pi/2$. At $\pi$ the ratio is $\pi/2$, and the interior minimum is strictly smaller. The two-letter construction gives the upper endpoint of the stated bracket.
