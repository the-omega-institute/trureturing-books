# Identifying ordered clock rates from duration splits

Vary the relative leg durations while keeping the marginal rate law fixed. The resulting reading can distinguish features of the joint preparation.

<a id="jump-clock-grid-split-reconstruction"></a>

**How can one duration ratio identify which clock rate followed which?** `MODEL` Calibrate both legs to the same equally spaced catalogue $x_i=a+i(b-a)/(m-1)$, $0\le i<m$, where $m\ge2$, $0<a<b\le1$ and $b/a<\log3/\log2$. The ordered pair $(i,j)$ has unknown probability $p_{ij}$. Share one independently sampled zero across the two steps and scan the master delay $t$ at fixed split. Give the first leg duration $t/(m+1)$ and the second $mt/(m+1)$. Their effective rate is
$$
S_{ij}=\frac{x_i+mx_j}{m+1}=a+(i+mj)\Delta,\qquad \Delta=\frac{b-a}{m^2-1}.
$$
The index $i+mj$ takes every value from $0$ through $m^2-1$ exactly once.

`ARGUED` At $t_{ij}=\log2/S_{ij}$, only this pair reaches the first prime, and all physical delays are below $\log3$. The full mean’s slope therefore jumps by $J S_{ij}p_{ij}$, where $J=(\log2)/\sqrt2$. Dividing by the known factor recovers this cell probability, including a zero probability. For any duration ratio all $m^2$ effective rates lie in $[a,b]$, so their smallest separation is at most $\Delta$. The specified ratio attains the bound. In master delay the closest pair occurs at the fast end, with separation $(\log2)\Delta/[b(b-\Delta)]$.

`CERT` Take $m=4,\ a=2/3,\ b=5/6$. At duration ratio $1:4$, the sixteen effective rates are spaced by $1/90$ and the closest two kinks are more than $0.0112$ apart. Use the [three-point window](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-prime-parity) of half-width $0.003$ at each setting. All physical delays lie in $[0.5,1]$ and the absolute smooth curvature is below four. If each mean has error at most $10^{-6}$, each recovered $p_{ij}$ has absolute error at most $(4\cdot0.003+4\cdot10^{-6}/0.003)/(aJ)<0.041$. This one duration ratio requires a scan across sixteen kinks.

<a id="jump-clock-exchangeable-split-alias"></a>

**If the two legs are exchangeable, can a full equal-duration spectrum tell how their clocks are paired?** `MODEL` Take rates $x_i=2/3+i/18$ for $0\le i\le3$. Each preparation draws an ordered index pair $(i,j)$. Its law is symmetric in the two legs. The detector reads the effective rate through the phase accumulated at one common zero frequency drawn independently of the indices.

`ARGUED` Expand $H(z,w)=(z-1)(w-1)(z-w)^2$, with coefficients $h_{ij}$ of $z^iw^j$. Prepare two populations with respective probabilities $\max(h_{ij},0)/6$ and $\max(-h_{ij},0)/6$. Each has total mass one and is symmetric. The identities $H(z,1)=H(1,w)=0$ give the same single-leg marginals, and $H(z,z)=0$ gives the same distribution of $i+j$. The equal-duration effective rates thus have identical laws, including the exact full-spectrum mean at every delay. Four rates are the minimum needed for this exchangeable ambiguity on a single equally spaced catalogue. The generating polynomial of any such difference must be divisible by $z-1,w-1,z-w$. Symmetry makes the quotient after division by $z-w$ antisymmetric, so it vanishes again on the diagonal. A nonzero difference therefore has degree at least three in each variable.

`CERT` Give the legs durations $t/3,2t/3$. The effective rate becomes $s_k=2/3+k/54$ with $k=i+2j$. The coefficient of $z^6$ in $H(z,z^2)$ is $-3$, so the probability difference at $s_6=7/9$ is $-1/2$. At $t_*=9\log2/7$ only this rate reaches the first prime, giving a slope jump difference of $-7\log2/(18\sqrt2)$, first minus second. Take a three-point window of half-width $0.005$. The nearest other kink lies more than $0.020$ away, and all physical delays lie in $[0.5,1]$. With absolute errors at most $10^{-5}$ per raw mean, the jump error is at most $0.028$ for each population, leaving an observed difference of magnitude greater than $0.13$. [Three-point jump error](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-prime-parity)

<a id="jump-clock-splice-joint-law"></a>

**If the two rates can vary continuously, how many duration splits identify their joint distribution?** `MODEL` Draw an ordered pair $(X_1,X_2)$ on $[0,1]^2$ and use the same independent zero on both legs. Give them durations $wt,(1-w)t$, holding the clock preparation fixed. The exact delay curve is $\mathbb E Y(tS_w)$, where $S_w=wX_1+(1-w)X_2$. The [logarithmic coefficient inversion](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives the distribution of $S_w$ from any open interval inside $0<t<\log2$. Each split here uses an interval of exact means.

`ARGUED` Any infinite set of distinct splits suffices. For $n\ge1$,
$$
\mathbb E S_w^n=\sum_{j=0}^n\binom nj w^j(1-w)^{n-j}\,\mathbb E[X_1^jX_2^{n-j}].
$$
The right side is a polynomial of degree at most $n$ in $w$, fixed by its values at $n+1$ distinct splits. The basis functions are independent because division by $(1-w)^n$ gives powers of $w/(1-w)$. This recovers all mixed moments degree by degree, and polynomial approximation on the compact square determines the joint law.

Conversely, for any finite list of predetermined splits there are two different joint distributions with identical complete curves at every setting, even when both individual marginals are supplied. Add $0,1$ to the listed splits. For each $w$ choose a short nonzero vector $v_w$ perpendicular to $(w,1-w)$. Convolve the signed measures $\delta_{v_w/2}-\delta_{-v_w/2}$ and translate the result by $(1/2,1/2)$. Short enough vectors keep the support inside the square. In each listed projection at least one factor projects to zero, so the convolution does also. The convolution itself is nonzero because a sufficiently small Fourier frequency perpendicular to none of the vectors makes every sine factor nonzero. Normalize the positive and negative parts separately to obtain the two populations. [One duration ratio on a finite equally spaced catalogue](#jump-clock-grid-split-reconstruction)

<a id="jump-clock-split-selection-control"></a>

**How can an observer check whether changing the duration split changes the preparation?** `MODEL` The [joint-law reconstruction from many splits](#jump-clock-splice-joint-law) holds the joint preparation fixed. There are exchangeable clock populations varying smoothly with the split $w$ for which both marginals and the effective rate $S_w=wX_1+(1-w)X_2$ agree with those of two independent uniform clocks at every setting.

`ARGUED` Choose a nonzero smooth compactly supported function $h$ in the open unit square, symmetric under exchange of coordinates. Set $D_w=(1-w)\partial_x-w\partial_y$ and put
$$
k_w=\partial_x\partial_y D_wD_{1-w}h,\qquad p_w(x,y)=1+\epsilon k_w(x,y).
$$
The $k_w$ are uniformly bounded, so a single sufficiently small $\epsilon>0$ makes every $p_w$ nonnegative. The derivatives $\partial_x\partial_y$ preserve both uniform marginals. Exchanging the coordinates reverses the signs of both directional factors, leaving the density symmetric. Every smooth test function satisfies $D_wg(wx+(1-w)y)=0$. Integration by parts gives $\int g(S_w)k_w=0$, so the entire delay scan at any one setting agrees with the independent preparation. Yet
$$
D_wD_{1-w}=-\partial_x\partial_y+w(1-w)(\partial_x+\partial_y)^2 .
$$
The term with variable coefficient $w(1-w)$ is nonzero. Every nonzero directional derivative is injective on smooth compactly supported functions, since a function with zero derivative along every parallel line is constant there and vanishes outside its support.

A control is available if the instrument can read $S_w$ and $S_v$ on the same reusable pair of clocks, preserving the pair through both readings. For $w\ne v$,
$$
X_1=\frac{(1-v)S_w-(1-w)S_v}{w-v},\qquad
X_2=\frac{wS_v-vS_w}{w-v}.
$$
If both readings have absolute error at most $\eta$, each recovered rate has absolute error at most $\eta\max(2-w-v,w+v)/|w-v|$. At $w=1/3,v=2/3$ the factor is three. This control uses paired observations of individual clocks.

## What complete and truncated delay records determine {#duration-delay-curves-and-uniqueness}

<a id="duration-observation-all-delay-clock-law"></a>

**What can the full delay curve recover when the possible clock rates are unknown?** `MODEL` On each preparation draw a rate $X$ in $[0,1]$, hold it fixed for that run, and draw the zero independently. Use the [centered Poisson spectrum](ch03-s04-s09-s01-prime-jump-calibration.md#jump-observer-clock-mixture) as a reference and put $Y(t)=\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$, counting positive ordinates with multiplicity. The frozen critical-line input supplies the zero interpretation of this spectral readout. The experiment supplies the exact mean $G(t)=\mathbb E Y(Xt)$ at every delay. For example, half the clocks stopped and half running at $1/4$ give $G(t)=[Y(0)+Y(t/4)]/2$.

`ARGUED` For $0<a<1$ put $I_a(H)=\int_0^\infty [Y(0)-H(t)]t^{-1-a}\,dt$. The kernel integral $K_a=\int_0^\infty(1-\cos u)u^{-1-a}\,du$ is positive and finite because the numerator is bounded by $u^2/2$ near zero and by two at infinity. Changing variables in each nonnegative term and applying Tonelli's theorem to the sum and expectation gives
$$
I_a(Y)=K_a\sum_{\gamma>0}\frac{2\gamma^a}{1+\gamma^2},\qquad
\frac{I_a(G)}{I_a(Y)}=\mathbb E X^a .
$$
The classical zero-counting bound $N(T)=O(T\log T)$ ensures convergence. The contribution on $2^k\le\gamma<2^{k+1}$ is $O((1+k)2^{-k(1-a)})$. A stopped clock contributes zero to the numerator. In the example the integral ratio at $a=1/2$ is $1/4$. [Fractional absolute moments from characteristic functions](https://arxiv.org/abs/1809.07460)

Let $M(z)=\int_{(0,1]}x^z\,d\mu(x)$ for the probability law $\mu$ of the rates. It is holomorphic on $\operatorname{Re}z>0$ since $x^b|\log x|^k$ is bounded for each lower bound $b>0$ on the real part and each fixed $k$. Two laws giving the same complete delay curve agree on $M(a)$ for $0<a<1$, hence throughout the half-plane. All their positive integer moments agree, and their total probability fixes the zeroth moment. Uniform polynomial approximation of continuous functions on $[0,1]$ gives equality of the laws. The stopped fraction also equals $1-\lim_{a\downarrow0}M(a)$. This uniqueness result uses exact means over all delays.

<a id="duration-observation-finite-window-stopped-fraction"></a>

**How much of the clock population is actually stopped if the main clock is observed only up to $T$?** `MODEL` Keep the independent sampling of the [full delay curve](#duration-observation-all-delay-clock-law) and denote the stopped fraction by $p_0=\Pr(X=0)$. Divide the positive spectral weights $2/(1+\gamma^2)$ by $Y(0)$ and draw the ordinate $\gamma$ from this probability law. Then $F(t)=G(t)/Y(0)=\mathbb E\cos(\gamma Xt)$. Average under a triangular time window, defining $\operatorname{sinc}(u)=\sin(u)/u$ with value one at zero. Integrating each cosine gives
$$
A_T=\frac2T\int_0^T(1-t/T)F(t)\,dt
=\mathbb E\operatorname{sinc}^2(\gamma XT/2).
$$
`ARGUED` Every stopped clock contributes one. Each running clock makes a nonnegative contribution tending to zero as $T\to\infty$. Bounded convergence gives $A_T\ge p_0$ and $A_T\to p_0$. If all running rates share a lower bound $\eta>0$ and $\gamma_1$ is the least positive ordinate, then
$$
0\le A_T-p_0\le(1-p_0)\min\left(1,\frac{4}{\gamma_1^2\eta^2T^2}\right).
$$
A uniform error $\epsilon$ in the normalized means introduces at most $\epsilon$ error in $A_T$, because the time window is nonnegative and integrates to one.

Arbitrarily slow clocks give a finite-window ambiguity. Compare a population of stopped clocks with one running at a fixed small rate $x>0$. Their stopped fractions are one and zero. For any spectral cutoff $H>0$ the maximum separation of the normalized means satisfies
$$
\sup_{0\le t\le T}|1-\mathbb E\cos(\gamma xt)|
\le \tfrac12 (xTH)^2+2\Pr(\gamma>H).
$$
First control the spectral tail by choosing $H$, then decrease $x$. The separation throughout the observation window can be made smaller than any positive error tolerance. For fixed $T$ and any such tolerance there is therefore a noisy record compatible with both populations. The worst-case absolute error in estimating the stopped fraction is at least $1/2$.

<a id="duration-observation-clock-law-local-logarithm"></a>

**How much of the clock-rate law is present in an exact short-delay curve before the first prime-power jump?** `MODEL` Keep the [independently sampled rate](#duration-observation-all-delay-clock-law) $X\in[0,1]$. On $0<s<\log2$ the [paired-zero explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives
$$
Y''(s)-Y(s)=-2\cosh(s/2)+\frac{e^{-s/2}}{1-e^{-2s}}.
$$
Subtracting $1/(2s)$ from the right side leaves a function analytic at zero. The same differential operator applied to $\sinh(s)\log s$ gives $2\cosh(s)/s-\sinh(s)/s^2=1/s+O(s)$ with analytic remainder. Subtract half this logarithmic solution from $Y$. The resulting linear ordinary differential equation has an analytic forcing term at zero, so its solution is an analytic particular solution plus a homogeneous one. Thus for small positive $s$,
$$
Y(s)=H(s)+\tfrac12\sinh(s)\log s,\qquad H(0)=Y(0),
$$
with $H$ analytic at zero.

`ARGUED` Substituting $s=Xt$ and taking expectations gives $G(t)=A(t)+\tfrac12\log t\,\mathbb E\sinh(Xt)$. The function $A$ is analytic at zero. The series for $H(Xt)$ converges uniformly on a small disk, and boundedness of $X|\log X|$ controls the series for $\sinh(Xt)\log X$, using its continuous limit at $X=0$. The coefficient of $t^{2k+1}\log t$ is therefore
$$
\frac{\mathbb E X^{2k+1}}{2(2k+1)!},\qquad k=0,1,2,\ldots .
$$
For example, the $t\log t$ coefficient is half the mean rate. If a nonzero analytic coefficient starts at order $n$, multiplying it by $\log t$ produces an unbounded $n$th derivative. This makes the decomposition into analytic and logarithmic parts unique. The same ordinary differential equation extends $H(s)=Y(s)-\sinh(s)\log(s)/2$ real analytically throughout $0<s<\log2$. On each interior compact interval the bound $0\le X\le1$ also gives a real analytic mean. Exact readings on any nonempty open subinterval therefore determine the logarithmic coefficients near zero.

These odd moments suffice to determine the rate law. Push the measure $x\,d\mu(x)$ forward under $x\mapsto x^2$ on $[0,1]$. Its $k$th moment is $\mathbb E X^{2k+1}$. Polynomial approximation on the compact interval determines that measure. It recovers $\mu$ on every interval bounded away from zero, and total probability determines the mass at zero. This conclusion uses an entire open interval of exact means. [Finite windows and readout error](#duration-observation-finite-window-stopped-fraction)

## Reading clock-rate moments from finitely many delays {#duration-clock-rate-moments}

<a id="duration-observation-mean-clock-three-samples"></a>

**How accurately can three noisy delay readings measure the mean clock rate?** `MODEL` Use the [logarithmic coefficient for the mean rate](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) and take the unnormalized readings $G(0),G(t),G(2t)$ with $0<t\le1/4$. The three delays give the estimator
$$
D_t=\frac{G(2t)-2G(t)+G(0)}{t\log2}.
$$
`ARGUED` On $0<s\le1/2$ the explicit formula gives $Y''(s)=1/(2s)+E(s)$ with $|E(s)|\le3$. In detail, $|Y(s)|<0.047$ and $2\cosh(s/2)\le2\cosh(1/4)$. The remaining difference satisfies
$$
\left|\frac{e^{s/2}}{2\sinh s}-\frac1{2s}\right|
\le\frac{e^{1/4}}4+\frac{s\cosh(1/2)}{12},
$$
using $e^{s/2}-1\le se^{1/4}/2$ and $\sinh s-s\le s^3\cosh(1/2)/6$. The curve $Y(xs)$ for a running rate $x>0$ has singular curvature $x/(2s)$ and a remainder bounded by $3x^2$. The function $(x/2)s\log s$ extends continuously to zero and has three-point difference $xt\log2$. After its subtraction the remaining difference integrates the curvature against a triangle of base $2t$ and area $t^2$. A stopped clock has zero difference. It follows that
$$
|D_t-\mathbb E X|\le \frac{3t\,\mathbb E X^2}{\log2}.
$$
If all three absolute readout errors are at most $\epsilon$, the total error is at most $(3t+4\epsilon/t)/\log2$. Taking $\epsilon=10^{-6}$ and $t=2\sqrt{\epsilon/3}$ gives a bound below $0.0100$. The running rates may approach zero arbitrarily closely.

<a id="duration-observation-clock-shared-orthogonal-signs"></a>

**Does the observer repeat a readout on a shared path or draw the path anew each time?** `MODEL` In the [flat-spacetime return protocol](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget), fix the laboratory duration $T$ and the midpoint time $T/2$. For each selected path setting $\nu$, set the midpoint displacement magnitude to $d=\nu cT/(1+\nu^2)$ and use constant straight-line velocity on each leg. Write $X=\tau/T=(1-\nu^2)/(1+\nu^2)$ for the route's proper-time fraction. Calibrate the axes in the [two ideal projective measurements](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-retained-clock-angle) so that the cosine of their angle is $n\cdot m=X$, and retain the sign product $U=st$. Several independently prepared qubits can use the same path setting, with identity evolution between each pair of measurements. The apparatus specifies the relation between the clock and the axes.

`ARGUED` Each preparation has $\mathbb E[U\mid X]=X$. Two preparations sharing a path and independent conditional on it give $\mathbb E[U_1U_2]=\mathbb E X^2$. Redrawing the path independently for each gives $(\mathbb EX)^2$. The difference is the variance of clock rates across paths. Choosing $\nu=1/2$ and $\nu=1/3$ with equal probability gives rates $3/5$ and $4/5$. Both protocols have single-copy mean $7/10$, while their two-copy product means are $1/2$ and $49/100$. Recording only whether $U_1$ and $U_2$ agree gives a difference of $1/200$ in agreement probability.

For $k$ preparations conditionally independent on a shared path, the same argument gives $\mathbb E\prod_{i=1}^kU_i=\mathbb E X^k$. If a separate experiment takes the same rate law and samples its zeros independently, the odd-$k$ readings can be checked against the [logarithmic coefficients before the first prime jump](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm). In the example the three-copy product has mean $91/250$, predicting coefficient $91/3000$ for $t^3\log t$ in the zero curve.

<a id="duration-observation-six-delay-third-clock-moment"></a>

**Can six delays distinguish the third rate moment from the mean rate?** `MODEL` Choose $t,2t,4t,8t,16t,32t$, all before the first prime-power jump. Define the dilation $(Ef)(t)=f(2t)$ and combine the [early-delay means](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) by $P(E)=(E-1)(E-2)^2(E-4)(E-8)$. Since $E(t^k)=2^kt^k$, this cancels all polynomials of degree at most three. On $t\log t$ the first factor $E-2$ leaves $2t\log2$, which the second copy cancels.

`ARGUED` Apply $E-8$ first to $t^3\log t$, leaving $8t^3\log2$. The remaining factors multiply $t^3$ by $(8-1)(8-2)^2(8-4)=1008$. The original coefficient is $\mathbb E X^3/12$, so
$$
\frac{P(E)G(t)}{672(\log2)t^3}=\mathbb E X^3+O(t),\qquad t\downarrow0.
$$
The analytic terms of order four and higher contribute $O(t^4)$, and the next logarithmic remainder is $O(t^5(1+|\log t|))$. These bounds hold uniformly over rate laws on $[0,1]$. On a fixed small disk the series for $H(Xt)$ is uniformly bounded, and $X^k|\log X|\le1/(ke)$ for $k\ge1$, with $e$ the base of the natural logarithm.

The absolute coefficients of the polynomial $P$ sum to $(1+1)(1+2)^2(1+4)(1+8)=810$. If each raw mean has absolute error at most $\epsilon$, the additional third-moment error is at most $810\epsilon/[672(\log2)t^3]$. For sufficiently small error, taking $t=\epsilon^{1/4}$ gives total error $O(\epsilon^{1/4})$ for this six-point estimator.

## Random cuts, moving windows and harmonic powers {#duration-random-cut-and-harmonics}

<a id="duration-open-arc-random-cut"></a>

**How can one test accumulated timing error on an open arc from the past pole to the future pole?** `MODEL` On a path let $v(u)\in[0,1]$ be the rate at normalized master time $0\le u\le1$. Write $Q(a)=\int_0^a v(u)\,du$ and $S=Q(1)$. A clock holding the path's mean rate and the clock following the path both read $S$ on arrival. Their discrepancy en route is $F(a)=Q(a)-aS$. Independently of the path, draw one cut with density $6a(1-a)$. With probability $a$ read the first leg's average $Q(a)/a$, otherwise read the second leg's average $[S-Q(a)]/(1-a)$. Denote the selected rate by $R$. The experimenter randomizes the choice. Subtracting cumulative readings at segment endpoints gives the segment means after division by their durations.

`ARGUED` Conditional on the path and cut, $R$ has mean $S$. Its possible deviations are $F(a)/a$ and $-F(a)/(1-a)$, with conditional variance $F(a)^2/[a(1-a)]$. Integration against the cut density gives the exact identity
$$
\mathbb E(R-S)^2=6\,\mathbb E\int_0^1 |Q(a)-aS|^2\,da .
$$
Hold the selected rate throughout a probe or probe the whole-path mean rate for the same delay. Each record independently samples a signed ordinate from the complete width-one spectral law. At $t=1/10$ the difference of unnormalized population readings $D=\mathbb E[Y(tR)-Y(tS)]$ satisfies $D\ge3mt^2\,\mathbb E\int_0^1|F(a)|^2da$, where $m=2.942$ bounds $Y''$ below. Thus $D=0$ precisely when almost every path keeps its own constant rate almost everywhere. Indeed $F$ is absolutely continuous and $F'=v-S$ almost everywhere. [Spectral curvature and clock preparation](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)

For instance, take arc parameter $\nu=1/3$ in the first half and $\nu=1/2$ in the second. The rates are $4/5,3/5$, giving $S=7/10$ and $F(a)=\min(a,1-a)/10$. Then $\int F^2=1/1200$ and the selected segment rate has mean-square discrepancy $1/200$. In this model the accumulated clocks differ by $1/20$ at the equator and agree at the endpoint.

<a id="duration-moving-window-blindness"></a>

**Does sliding the start of a memory window reveal every variation missed by a fixed cut?** `MODEL` Suppose the same path repeats exactly with master period one and rate $v(u)\in[0,1]$. Repetition is a separate preparation assumption. The whole-period average is $S=\int_0^1 v$. Starting at a time $U$ chosen uniformly and independently of the path, read the mean $R_h=h^{-1}\int_U^{U+h}v(u)\,du$ over width $h\in(0,1)$, continuing into the next period if necessary. The reference holds that measured rate throughout its run. The moving clock accumulates a full period. Each preparation independently samples a signed ordinate from the centered width-one full spectrum and keeps it throughout the record. Compare the unnormalized population means by $D_h=\mathbb E[Y(tR_h)-Y(tS)]$ at $t=1/10$. [One-delay readout](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)

`ARGUED` On each path $\mathbb E_U R_h=S$. Write $\widehat v_k=\int_0^1 v(u)e^{-2\pi iku}\,du$ and $\operatorname{sinc}(z)=\sin(z)/z$. Integrating each Fourier mode over the window, then using Parseval's identity and the curvature bound $m=2.942$, gives
$$
D_h\ge\frac{mt^2}{2}\,\mathbb E\sum_{k\ne0}|\widehat v_k|^2\operatorname{sinc}^2(\pi kh).
$$
The exact gap vanishes precisely when almost every path has all its nonconstant Fourier modes supported on $kh\in\mathbb Z$, since then its window average equals $S$ almost everywhere. Width $h=p/q$ in lowest terms misses all multiples of $q$. For any finite family of rational widths the least common multiple of the denominators still gives an invisible harmonic. An exact reading at one irrational width determines whether the rate is constant along almost every path.

For example, $v(u)=[1+\cos(12\pi u)]/2$ evades every translated window of widths $1/2$ and $1/3$. Precision matters even at an irrational width. The rates $v_k(u)=[1+\cos(2\pi ku)]/2$ all have variance $1/8$, but their means over every fixed positive width converge uniformly to $1/2$ as $k\to\infty$, so $D_h\to0$. Both the width and the measurement error enter a quantitative test for rate variation.

<a id="duration-ou-rational-clock-window-powers"></a>

**How many rational window widths reveal the powers of a periodic clock when the start is unlabelled?** `MODEL` Repeat the same real rate $v(u)$ along each prepared path, with period one. Write $S$ for that path’s full-period mean. For a fixed width $h$, draw an independent uniform starting point $U$ on the period and read $R_h=h^{-1}\int_U^{U+h}v(u)\,du$, extending the path periodically. Assume the centred second moment can be measured on each path and averaged over the same path preparation, giving $V(h)=\mathbb E(R_h-S)^2$. Suppose every path has nonzero Fourier frequencies only at $1\le |k|\le N$. Write $P_k=2\mathbb E|\widehat v(k)|^2$ for $k=1,\ldots,N$.

`ARGUED` Exactly $N$ widths suffice. Put $q=2N+1$ and take $h_m=m/q$ for $1\le m\le N$. Set $D_m=h_m^2V(h_m)$ and complete the table with $D_0=0$ and $D_{q-m}=D_m$. Averaging over the start cancels cross terms between distinct frequencies. The magnitude of the window multiplier at $k$ is $|\sin(\pi k h)/(\pi k h)|$. Hence
$$
D_m=\sum_{k=1}^N\frac{P_k}{2\pi^2k^2}\big(1-\cos(2\pi km/q)\big),\qquad
P_k=-\frac{8\pi^2k^2}{q}\sum_{m=1}^N D_m\cos(2\pi km/q).
$$
The inverse follows from orthogonality on the $q$-point Fourier grid. With fewer than $N$ preset widths, the linear map from the $N$ powers to these moments has a nonzero kernel. A sufficiently small perturbation of a small, strictly positive power vector along the kernel gives two distinct power tables with identical readings. Both are realized by low-amplitude cosine sums with mean $1/2$ and values in $[0,1]$. This proves minimality for observations of these second moments alone.

If each estimate of $V(h_m)$ has absolute error at most $\epsilon$, the inverse and $\sum_{m=1}^N m^2=N(N+1)q/6$ give
$$
|\widehat P_k-P_k|\le\frac{4\pi^2 k^2 N(N+1)}{3q^2}\,\epsilon.
$$
This propagates errors in the estimated second moments. For frequencies known to lie in a finite set $K$ of positive integers, choose an odd $q$ for which all $k\in K$ are nonzero and distinct modulo $q$ up to sign. Fourier orthogonality separates their powers, so the half-grid measurement matrix has full column rank. Any $|K|$ linearly independent rows suffice, and the smallest singular value of that submatrix certifies the error amplification. If two frequencies fall in the same nonzero residue pair $\{r,-r\}$ modulo $q$, every width $m/q$ reads only their combined contributions $P_k/k^2$ in that residue class. Even full recovery of the powers leaves the harmonic phases undetermined by these uniform-start second moments.

## Clock phase, random exposure widths and the full-spectrum peak {#duration-powers-and-peak-exposures}

<a id="duration-ou-clock-bispectrum-reconstruction"></a>

**How can three readings recover a periodic clock rate when the starting time is unlabelled?** `MODEL` Repeat a single deterministic real rate $v(u)$ of period one and known mean $S$. Suppose the positive frequencies of $v-S$ are $1,\ldots,N$, with all coefficients $c_k$ nonzero. Their magnitudes come from the [rational-window power measurements](#duration-ou-rational-clock-window-powers). Use a finite window $h=1/(2N)$ and write $w(u)=h^{-1}\int_u^{u+h}v(x)\,dx-S$. Its Fourier coefficients are $b_k=c_ke^{\pi ikh}\operatorname{sinc}(\pi kh)$, where $\operatorname{sinc}x=\sin(x)/x$. The amplitude factor is at least $2/\pi$ throughout the band. Each joint record reads three windows at directed delays $0,s,t$ from the same uniformly drawn start $U$. The absolute starting time may be discarded.

`ARGUED` Set $q=3N+1$. Measure $C(s,t)=\mathbb E_U[w(U)w(U+s)w(U+t)]$ at $s=m/q,\ t=n/q$ for $0\le m,n<q$. Even the start average has an exact grid implementation. Sample $U$ uniformly on the $q$ grid points relative to any unknown origin. The product has harmonics of order at most $3N$ in $U$, so this average equals the integral over a period. Let $B_{kl}$ be the normalized two-dimensional discrete Fourier coefficient of $C$ on the lag grid, using a negative exponential. Expanding the three factors and averaging gives $B_{kl}=b_kb_l\overline{b_{k+l}}$ for $k,l>0$ and $k+l\le N$. This bispectrum retains the three-time phase information.

Translate the origin so that $b_1$ is positive real. For $\theta_k=\arg b_k$, the entries $B_{1,k}$ alone give $\theta_{k+1}=\theta_k-\arg B_{1,k}\pmod{2\pi}$. The known magnitudes and window factors then recover $c_k$, determining $v$ up to a single translation. If every estimated grid moment has absolute error at most $\delta$, normalization bounds the error of every $B_{1,k}$ by $\delta$ as well. For $N\ge2$ let $\rho=\min_{1\le k<N}|b_1b_kb_{k+1}|>\delta$. A disk of radius $\delta$ around a true entry subtends a half-angle of at most $\arcsin(\delta/\rho)$ at the origin. In the same choice of origin the circular error in phase $j$ is at most $(j-1)\arcsin(\delta/\rho)$ radians. This error budget applies to estimated third moments. [Bendory et al., bispectrum inversion by frequency marching](https://doi.org/10.1109/TSP.2017.2775591)

A missing coefficient can remove every triple linking the phases on either side. Take $v_\phi(u)=1/2+a\cos(2\pi u)+a\cos(6\pi u+\phi)$ with $0<a\le1/4$. Its centred frequencies are odd, so no three signed frequencies sum to zero. All centred third correlations vanish, and the powers are independent of $\phi$. The fundamental phase is fixed, so distinct $\phi$ modulo $2\pi$ give different translation classes. A mixture of curves yields their average bispectrum. Recovering an individual curve requires repeated measurements of that curve.

<a id="duration-random-width-excursion"></a>

**Can randomized widths expose drift anywhere along a repeated path?** `MODEL` Fix a path repeating every unit of master time, with rate $v\in[0,1]$ and mean $S$. Put $F(u)=\int_0^u(v-S)$ and extend it periodically. Choose a uniform start $U$ independently of the path and independently draw width $H\in(0,1)$ with density $3h^2$. Let $R$ be the mean rate in that window. Each path gives $\mathbb E(R\mid v)=S$ and
$$
\mathbb E[(R-S)^2\mid v]
=3\int_0^1\!\int_0^1 |F(u+h)-F(u)|^2\,du\,dh
=6V,\qquad V=\int_0^1(F-\bar F)^2\,du,\quad\bar F=\int_0^1F\,du .
$$
The width density cancels the squared denominator from averaging over the window. Integration over a full period gives the second equality. The period and held-window experiments use the same population of profiles and probe duration. Each record independently samples a signed ordinate from the centered width-one full spectrum and holds it fixed. At $t=1/10$ the gap in the unnormalized readings satisfies $D=\mathbb E[Y(tR)-Y(tS)]\ge3mt^2\,\mathbb E V$ with $m=2.942$. It vanishes precisely when almost every path keeps a constant rate almost everywhere. [One-delay strong convexity bound](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)

`ARGUED` Write $B=\max F-\min F$. For $0<S<1$, the derivative of $F$ lies between $-S$ and $1-S$. On the way from the minimum to the maximum, the time spent crossing a height interval is at least its width divided by $1-S$. The return journey adds at least its width divided by $S$. Backtracking is allowed. Integrate a nonnegative continuous weight $w(F)$ against $F'\le1-S$ on the outward arc and against $-F'\le S$ on the return. Taking $w(y)=(y-\bar F)^2$ gives
$$
V\ge\frac{1}{S(1-S)}\int_{\min F}^{\max F}(y-\bar F)^2\,dy
\ge\frac{B^3}{12S(1-S)} .
$$
The weight $w=1$ gives the feasible range $B\le S(1-S)$. Throughout this range the variance bound is attained by climbing and descending at the maximal slopes and spending the remaining time at the midpoint height. For $S=0$ or $1$ the rate is constant. Combining the bounds gives $\mathbb E B^3\le D/(mt^2)$. The excursion $B$ is the largest relative drift between any two points on the path and is independent of the observer's clock origin.

<a id="duration-full-spectrum-peak-exposure"></a>

**Does the zero catalogue change the number of random cuts needed to detect a small timing excursion?** `MODEL` A repeatable path has whole-path mean rate $0<S<1$, $F(u)=\int_0^u(v-S)$, $0\le v\le1$, and peak $\max |F|\ge A>0$. Independently choose a uniform cut on each trial. Two arms use the same signed ordinate to compare the accumulated clock with its mean-rate reference. Assume coherent arms, unit visibility and a calibrated zero phase. Draw each signed ordinate with probability $[(1+\gamma^2)Y(0)]^{-1}$ from the full catalogue, counting multiplicity. Fix the exposure at $t=1/10$. The relative phase is $t\gamma F(u)$. Averaging over this preparation gives dark-port probability $[Y(0)-Y(tF(u))]/[2Y(0)]$.

`ARGUED` Write $c=S(1-S)$. Reaching a peak and returning to zero takes at least $1/c$ units of time per unit of height traversed in both directions together. Weight this passage by the nonnegative even port probability. For $0<A\le c$ the minimum single-record detection probability is
$$
p_\infty(A)=\frac{1}{2Y(0)c}\int_0^A [Y(0)-Y(tx)]\,dx
=\frac{t}{8Y(0)c} A^2\log(1/A)+O_{t,S}(A^2).
$$
Using rate $1$ and then $0$ to reach height $A$ and return as fast as possible, and spending the remaining time at $F=0$, attains the bound. The asymptotic uses $Y(s)=H(s)+\frac12\sinh(s)\log s$ with $H$ analytic at zero. [Local expansion of the full spectral trace](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

For a fixed finite catalogue, normalize by the retained mass and denote its second moment by $M_2=\mathbb E\gamma^2>0$. The same cut and path optimization give $p_{\rm fin}(A)=t^2 M_2 A^3/(12c)+O(A^5)$. To detect at least one event on the worst admissible path with miss probability at most $\alpha\in(0,1)$ requires $\lceil\log\alpha/\log(1-p)\rceil$ independent records. With $S,t,\alpha$ fixed, the full spectrum takes $\Theta(A^{-2}/\log(1/A))$ records, and a fixed finite catalogue takes $\Theta(A^{-3})$. These counts refer to ideal detections. The instrument cost of preparing unbounded ordinates requires a separate specification.

## Clock rates with tagged zero ordinates {#duration-tagged-clock-rate-spectral-tags}

<a id="duration-tagged-correlated-clock-spectral-label"></a>

**If the observer's rate depends on the sampled zero, can all delays still identify the rate law?** `MODEL` Keep the [normalized positive spectrum](ch03-s04-s09-prime-power-local-recovery.md#prime-local-all-delay-clock-law), allowing the rate $X$ and ordinate $\gamma$ within a record to be dependent. Choose two distinct positive ordinates $g<h$ and put $r=g/h$. Take an equal probability mass $\lambda>0$ from each spectral atom and pair all remaining probability mass with a stopped clock $X=0$.

| Selected ordinate | Clock rate in the first preparation | Clock rate in the second preparation |
|---|---:|---:|
| $g$ | $1$ | $r$ |
| $h$ | $r^2$ | $r$ |

`ARGUED` The observed frequencies $\gamma X$ on the two selected masses are $g,gr$ in the first preparation and $gr,g$ in the second. Thus the complete curves $\mathbb E\cos(\gamma Xt)$ agree pointwise, and both experiments use the same marginal distribution of zero ordinates. Their stopped fractions are both $1-2\lambda$. The first population nevertheless has a higher mean rate by $\lambda(1-r)^2>0$. Retain the ordinate label and read $\mathbb E[\mathbf1_{\{\gamma=g\}}\cos(\gamma Xt)]$. The difference between the two readings is $\lambda[\cos(gt)-\cos(grt)]$, strictly negative at $t=\pi/g$ since $0<r<1$. This single tagged mean separates the two preparations. The construction preserves the probability of each ordinate while changing how rates and ordinates are paired in a record.

<a id="duration-tagged-two-ordinate-clock-values"></a>

**How large is the tagged contrast at the first two positive zeros?** `CERT` Use $g=14.134725142$ and $h=21.022039639$ in the [two correlated preparations](#duration-tagged-correlated-clock-spectral-label), enclosing each tabulated ordinate with half-width $3\cdot10^{-9}$. Since $Y(0)<0.047$, each of these positive ordinates has probability at least $2/[(1+h^2)\,0.047]>0.05$. Assign $5\%$ of the full population at each ordinate and stop the remaining $90\%$. Substituting the ordinate intervals gives
$$
0.00536685<0.05(1-g/h)^2<0.00536687,\qquad
0.02422732<0.05[1+\cos(\pi g/h)]<0.02422734.
$$
The first quantity is the mean-rate gap. The second is the absolute difference of the full-population means of $\mathbf1_{\{\gamma=g\}}\cos(\gamma Xt)$ at the calibrated delay $t=\pi/g\simeq0.22226061$. A conditional mean computed only among records with label $g$ requires division by the total probability of that label. [Odlyzko's table of positive zero ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)
