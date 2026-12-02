# C.9.7 Clock Calibration from Prime-Power Jumps

The [bound for the smoothed prime remainder](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-rh-prime-smoothing-window) fixes the background for the local differences below. The spectral scan uses the [paired-zero preparation and reference paths](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock).

## C.9.7.1 Recovering prime powers from local second differences {#jump-local-prime-power-recovery}

[Local recovery of prime-power jumps from integrated readings](ch03-s04-s09-prime-power-local-recovery.md). [Absolute prime discrepancies in dyadic windows](ch03-s04-s09-prime-power-local-recovery.md#jump-dyadic-prime-remainder).

### Where do prime powers appear when two native loops exchange order? {#ou-native-order-prime-scan}

In the [spectral gain model for the two right-corner loops](appendix-a-cayley-label-information.md#ou-native-spectral-order-deficit), keep the geometry fixed. Let the apparatus vary one common gain $g\ge0$ independently of the elapsed clock time, so that both single-loop rotations have signed angle $h\Gamma$, with $h=g\alpha$ and fixed $\alpha>0$. Write $u=1-a^4>0$. For the zero-centered Poisson preparation of width $\eta$, define $D(h)=1-F_\eta(h)$. Reading the scalar $W$ of the relative quaternion gives a normalized mean deficit
$$
M(h)=4\mathbb E(1-W)/u=4D(h)-D(2h).
$$
An apparatus that measures the three-dimensional rotation trace on **each** record can obtain the same scalar if the geometry is chosen with $u<1/2$. Then $W\ge1-2u>0$, so $W=\sqrt{(1+\operatorname{tr}R)/4}$ on each record before averaging.

`ARGUED` There are two ways to read the primes in this scan. First, the bounded function $D$ can be recovered by successive doublings,
$$
D(h)=\sum_{j=0}^{N-1}4^{-(j+1)}M(2^j h)+4^{-N}D(2^N h).
$$
The residual lies between $0$ and $2\,4^{-N}$. If the absolute error in each normalized reading is at most $\varepsilon$, the total absolute error after dropping the residual is at most $2\,4^{-N}+\varepsilon(1-4^{-N})/3$. The largest of the $N$ measured lags is $2^{N-1}h$.

Second, the [explicit formula for the paired zeros](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives the positive-lag jumps in the derivative of $F_\eta$. At $\log(p^m)$ a jump has height $J(p^m)=(\eta/Z)(\log p)p^{-m/2}$ for $p$ prime and $m\ge1$. A jump of $M'$ means its right limit minus its left limit, with differentiation taken in $h$. At $h=(k+1/2)\log p$, $k\ge0$ an integer, only the doubled lag reaches a prime power and the jump is $+2J(p^{2k+1})$. At $h=k\log p$, $k\ge1$ an integer, both lags do so. Their combined jump is $-J(p^k)(4-2p^{-k/2})$. Unique prime factorization excludes coincidences between different primes, so these exhaust the positive-lag locations. The first slope change is upward at $h=(\log 2)/2$. The two loop orders have identical geometric durations throughout this gain scan.

## C.9.7.2 The prime-power jump clock {#jump-prime-power-clock}

The same orthogonal composition rule permits a different error response. Take geometric time $t=-\log\cos a$ and $\beta>1$. For each prime $p$ and integer $k\ge1$, run an independent Poisson process of rate $p^{-k\beta}/k$. At each jump choose displacement $+k\log p$ or $-k\log p$ with equal probability, independently. The rates sum to $\log\zeta(\beta)<\infty$, so only finitely many jumps occur in a finite time almost surely. Write $K_t$ for the total displacement law at time $t$. This clock satisfies

$$
\widehat K_t(\xi)=\left(\frac{|\zeta(\beta+i\xi)|}{\zeta(\beta)}\right)^t,\qquad
\big\|(K_t*)^{-1}\big\|_{L^2\to L^2}
=\left(\frac{\zeta(\beta)^2}{\zeta(2\beta)}\right)^t.
$$

`ARGUED` In the log characteristic function, one jump species contributes $t p^{-k\beta}(\cos(k\xi\log p)-1)/k$. Summing and expanding the Euler product gives the first identity. Independent increments give $K_s*K_t=K_{s+t}$, so the direct and orthogonally broken routes produce the same output law from the same prime reading. This clock has variance $t(\log\zeta)''(\beta)$, which can be matched at every time by the [Gaussian clock in Composable Smoothing Windows](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows).

Bounding each prime factor by $|1-p^{-\beta-i\xi}|\le 1+p^{-\beta}$ gives $|\zeta(\beta+i\xi)|\ge\zeta(2\beta)/\zeta(\beta)$. This infimum can be approached. The logarithms of any finite set of primes are rationally independent. Continuous Kronecker approximation therefore brings all their phases $\xi\log p$ arbitrarily close to $\pi$ modulo $2\pi$. Absolute uniform convergence of the Euler product controls the truncation error uniformly in $\xi$. The reciprocal multiplier consequently has the supremum in the second identity, and continuity makes it the essential supremum. This independent-increment observation model has a finite inverse error constant over the entire frequency axis. Route equivalence and matched variance alone leave inverse stability undetermined.

Letting the prime-weight exponent approach $1$ gives a third resolution law within the same model. Set $\beta=1+\varepsilon$ with $\varepsilon\downarrow0$, multiply the total displacement by $\varepsilon$, and keep geometric time $t>0$ fixed. At any fixed frequency $\xi$,

$$
\left(\frac{|\zeta(1+\varepsilon+i\varepsilon\xi)|}{\zeta(1+\varepsilon)}\right)^t
\longrightarrow (1+\xi^2)^{-t/2}.
$$

`ARGUED` The pole expansion $\zeta(1+z)=1/z+O(1)$ gives uniform convergence on each bounded frequency band. The limit is a characteristic function. Draw a gamma variable $G$ of shape $t/2$ and rate $1$, then draw a centered Gaussian displacement of conditional variance $2G$. Its characteristic function is $\mathbb E e^{-G\xi^2}=(1+\xi^2)^{-t/2}$. The continuity theorem for characteristic functions gives convergence in law. Direct and orthogonally broken routes still obey the same composition law because geometric time adds.

On $|\xi|\le B$ the limiting observation has inverse norm exactly $(1+B^2)^{t/2}$, which is unbounded across the entire frequency axis. At every fixed $\varepsilon>0$ the displacement rescaling preserves the range of the full-frequency multiplier. Its full-frequency inverse norm from the preceding calculation is asymptotic to $\zeta(2)^{-t}\varepsilon^{-2t}$ as $\varepsilon\downarrow0$. Thus the same prime-power observation passes from a bounded inverse at fixed weight to polynomial error amplification in the limit. This step uses the Euler product and the pole residue.

At fixed $\beta>1$ and $t>0$, a single frequency can distinguish the two variance-matched clocks above. Write $q_{p,k}=p^{-k\beta}/k$, $b_{p,k}=k\log p$, and $M_j=\sum_{p,k}q_{p,k} b_{p,k}^j$. All these moments are finite. Write $J_t$ for the Fourier multiplier of the symmetric jump clock and $G_t$ for that of the Gaussian clock of variance $tM_2$. At every $\xi\ne0$ one has $J_t(\xi)>G_t(\xi)$, giving a discrepancy with a definite sign. More precisely,

$$
0\le \frac{tM_4\xi^4}{24}-\log\frac{J_t(\xi)}{G_t(\xi)}
\le \frac{tM_6|\xi|^6}{720}.
$$

`ARGUED` The log ratio is $t\sum_{p,k}q_{p,k}[\cos(b_{p,k}\xi)-1+(b_{p,k}\xi)^2/2]$. Each summand is strictly positive by $1-\cos u<u^2/2$ for $u\ne0$. The fourth-degree Taylor polynomial of cosine is an upper bound on the entire real axis, with error at most $|u|^6/720$. The upper bound follows by integrating the second-derivative inequality twice, and Taylor's remainder gives the error bound. Summing termwise yields the displayed enclosure.

For $0<\xi^2\le15M_4/M_6$, the inequality $e^u-1\ge u$ gives a forward readout gap $J_t(\xi)-G_t(\xi)\ge G_t(\xi)tM_4\xi^4/48$. With the same known prime-power input $\mu_\beta$, the absolute difference of the output Fourier readings has the additional factor $|\widehat\mu_\beta(\xi)|$, positive near the origin. If the error radius of one complex reading is less than half the resulting separation, the error disks of the two models are disjoint. This test operates directly on the observations.

## C.9.7.3 Can three unlabeled prime-power jumps calibrate a frame angle? {#jump-three-label-calibration}

[Can three unlabeled prime-power jumps calibrate a frame angle?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-three-label-calibration)

<a id="jump-observer-clock-mixture"></a>

[Can four prime powers test a population of unlabelled observer clocks?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-observer-clock-mixture)

<a id="jump-clock-prime-divisor-inverse"></a>

[What can a single prime-power sequence recover when all running rates are reciprocal integers?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-prime-divisor-inverse)

<a id="jump-observer-clock-spectral-sampling"></a>

[Can repeated readings of one observer reduce the sample budget for the four-jump test?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-observer-clock-spectral-sampling)

## C.9.7.4 Can two prime powers measure curvature of a nonlinear clock? {#jump-nonlinear-clock-curvature}

[Clock curvature from two labeled jumps](ch03-s04-s09-prime-power-local-recovery.md#prime-local-two-label-clock-curvature).

<a id="jump-prime-two-three-common-gain"></a>

**Can we calibrate on prime $2$ and test the same gain on prime $3$?** `MODEL` Choose routes with one and two orthogonal joins and measure their total durations $t_1,t_2$ independently with an external clock. In the round $S^3$ example, equal lengths at a common constant speed give equal durations. On the actual arc body, the registered normal clock $-k\log c$ retains its scale $k$. Here the quantity under test is a common positive gain $g$ from external duration to spectral delay. Fix the window origins, backgrounds and amplitudes in advance. The two routes drive spectral readouts centered at $y_2=\log 2+gt_1$ and $y_3=\log 3+gt_2$, respectively. Use the prime $2$ report to constrain $g$, then test the held-out prime $3$ report. The route itself must drive the spectral phase while the external clock records the time separately. Programming the phase from the fitted $gt_i$ would build the gain under test into the report. [Equal-length orthogonal routes](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram) · [Registered normal clock](appendix-a-actual-body-transport.md#ou-normal-clock-selection)

`ARGUED` Set $h=1/10$. Let $W(u)=(1-u^2)^4$ for $|u|\le1$, extend it by zero, and put $K_h(s)=W(s/h)/h$. For $p=2,3$ take $A_p=\log(p)/\sqrt p$ and put the center on the right of the peak at $y=\log p+hu$, $0\le u\le1$. The union of the window supports, $[\log p-h,\log p+2h]$, lies in the positive half-line and contains exactly one prime-power location, $\log p$. The von Mangoldt measure $\mu=\sum_{n\ge2}\Lambda(n)\delta_{\log n}/\sqrt n$ therefore gives the exact response

$$
\frac h{A_p}(\mu*K_h)(y)=R(u),\qquad R(u)=(1-u^2)^4 .
$$

The frozen classical RH theorem places the nontrivial zeros on the critical line. The positive-axis explicit formula gives $\mu=B-\sum_\gamma m_\gamma e^{i\gamma s}$, with $B(s)=2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})$, signed ordinates $\gamma$ and multiplicities $m_\gamma$. With $\widehat K_h(\gamma)=\int_{\mathbb R}K_h(s)e^{-i\gamma s}\,ds$, the cutoff readout is

$$
S_{p,T}(y)=\frac h{A_p}\left[(B*K_h)(y)-
\sum_{|\gamma|\le T}m_\gamma\widehat K_h(\gamma)e^{i\gamma y}\right].
$$

This sum retains every zero up to the cutoff with its explicit-formula weight. Pairing makes it real. The report $r_p$ differs from $S_{p,T}$ by at most $m_p$, an additional error allowance in normalized units covering numerical spectral evaluation, background and reporting. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Positive-axis explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

The endpoint values of $W,W',W'',W'''$ all vanish. Inside the window, $W^{(4)}(u)=144-1440u^2+1680u^4$ takes the values $144,-1152/7,384$ at $0,\sqrt{3/7},1$, respectively. Including the jumps to zero at both ends gives total variation $C=17376/7$. Four integrations by parts followed by a Stieltjes integration by parts give $|\widehat K_h(\gamma)|\le C/(h|\gamma|)^5$. Smooth the translated window by compactly supported mollification within the positive half-line. The same summable majorant controls the transforms, so the explicit formula extends to this $C^3$ window.

The count $N_+(v)$ of positive ordinates with multiplicity satisfies $N_+(v)\le v\log v$ for $v\ge4096$. Partial summation gives $\sum_{\gamma>T}m_\gamma\gamma^{-5}\le 5\int_T^\infty N_+(v)v^{-6}\,dv$. Accounting for both signs, for $T\ge4096$ we obtain

$$
|S_{p,T}(y)-R(u)|\le E_p(T),\qquad
E_p(T)=\frac{10C}{A_p h^4 T^4}\left(\frac{\log T}{4}+\frac1{16}\right).
$$

The counting bound follows from a main term at most $v\log v/6+7/8$ and an error at most $\log v+10$. [Hasanalizade, Shen and Wong, *Counting zeros of the Riemann zeta function*, Corollary 1.2](https://arxiv.org/abs/2107.06506v1)

Let $t_i\in[a_i,b_i]$ with $a_i>0$, and set the total error $e_p=E_p(T)+m_p$. If the calibration band $[r_2-e_2,r_2+e_2]$ lies within $(0,1)$, the decreasing inverse $U(r)=\sqrt{1-r^{1/4}}$ gives

$$
\begin{aligned}
u_-&=U(r_2+e_2),& u_+&=U(r_2-e_2),\\
g&\in[hu_-/b_1,hu_+/a_1],\\
v_-&=u_-a_2/b_1,& v_+&=u_+b_2/a_1 .
\end{aligned}
$$

If $v_+\le1$, the held-out report $r_3$ lies in $[R(v_+)-e_3,R(v_-)+e_3]$. When both durations and both additive errors can vary independently throughout their intervals, the endpoints are attainable and continuity gives the whole interval. A common zero catalogue or a deterministic tail can constrain the error combinations, so the interval serves as an enclosure in that case. For positive gain and positive duration the right half-window has $0<u\le1$ and response range $[0,1)$. Intersect the calibration band with this range before inversion. An empty intersection excludes the model, including a band touching the range closure only at $1$. If feasible responses approach $1$, zero is an unattained lower bound for the offset. The window edge $u=1$ is included. If $v_->1$, the second route cannot reach the prescribed half-window. If $v_-\le1<v_+$, replace $v_+$ in the enclosure by $1$, where the edge response is $R(1)=0$.

Inside the half-window write $q=t_2/t_1$ and $u=gt_1/h$. For first-order changes $\delta R_2,\delta R_3$ of the ideal responses, we have $\delta R_3=R'(qu)\big[q\,\delta R_2/R'(u)+u\,\delta q\big]$. The slope vanishes at both the peak and the edge, so the interior linear estimate applies only away from those endpoints. The numerical example below uses the exact inverse bounds.

<a id="jump-prime-two-three-common-gain-replay"></a>

`CERT` Take $T=4096$, $t_1,t_2\in[0.999,1.001]$, $m_2,m_3\le0.001$, and suppose the calibration report is $r_2=81/256$. The tail errors are below $4\times10^{-6}$ and $3.1\times10^{-6}$, respectively, so $0.001004$ bounds the total error in either window. The comparisons $R(0.4994)>r_2+0.001004$ and $R(0.5006)<r_2-0.001004$ bracket the inverse. The duration ratio lies between $999/1001$ and $1001/999$. The resulting outer enclosure for the held-out report is $[0.31270,0.32012]$. This exclusion tests the common gain jointly with the prescribed right branch, fixed origins and common response, independent duration records, complete cutoff preparation with signed spectral coefficients, and verified instrumental allowances. A report outside the enclosure is inconsistent with these assumptions together. A passing report also permits unequal route gains. A route timing discrepancy and a prime-channel offset can give the same pair of readings. [Primary zero-count bound, Corollary 1.2](https://arxiv.org/abs/2107.06506v1)

The rational calculation uses $\log x=2\sum_{j\ge0}z^{2j+1}/(2j+1)$, with $z=(x-1)/(x+1)$. It keeps the first $20$ terms and bounds the remainder by a geometric series. The last check fixes both durations at $1$ and assigns gains $g_1=1/20$ and $g_2=3/40$. With those same routes and durations, the ideal calibration is $81/256$ and the held-out value is $2401/65536$, outside the acceptance interval throughout the allowed error budget.

```python
from fractions import Fraction as Q

def log_bounds(x):
    z = (x - 1) / (x + 1)
    lower = 2 * sum(z**(2*j + 1) / (2*j + 1) for j in range(20))
    return lower, lower + 2*z**41 / (41*(1 - z*z))

def response(u):
    return (1 - u*u)**4

h, T = Q(1, 10), 4096
log2_lo, log2_hi = log_bounds(Q(2))
log3_lo, _ = log_bounds(Q(3))
assert log2_lo > h and 12*log2_hi < Q(42, 5)
assert min(log_bounds(Q(3, 2))[0], log_bounds(Q(4, 3))[0]) > 2*h

variation = 2*(144 + 384 + 2*Q(1152, 7)) + 768
assert variation == Q(17376, 7)
for p, lower, amplitude, limit in (
    (2, log2_lo, Q(49, 100), Q(4, 10**6)),
    (3, log3_lo, Q(63, 100), Q(31, 10**7)),
):
    assert lower**2 > p*amplitude**2
    tail = 10*variation*(Q(42, 20) + Q(1, 16)) / (amplitude*h**4*T**4)
    assert tail < limit

r, e = Q(81, 256), Q(1004, 10**6)
lo, hi = Q(4994, 10000), Q(5006, 10000)
assert 0 < r - e < r + e < 1
assert response(lo) > r + e and response(hi) < r - e
v_min, v_max = lo*Q(999, 1001), hi*Q(1001, 999)
assert 0 < v_min < v_max < 1
left, right = response(v_max) - e, response(v_min) + e
assert Q(31270, 10**5) < left <= right < Q(32012, 10**5)
assert response(Q(1, 2)) == r and response(Q(3, 4)) == Q(2401, 65536)
assert response(Q(3, 4)) + e < Q(31270, 10**5)
assert response(Q(0)) == 1 and response(Q(1)) == 0
```

Whether an independent instrument passes the test remains an empirical question. The enclosure uses the arithmetic response of actual prime powers and the specified error budget. The example supplies a hypothetical calibration report. An instrument test requires the two external durations, the prime $2$ calibration report and the held-out prime $3$ report.

## C.9.7.5 How do three noisy function values recover a jump height? {#jump-noisy-function-values}

[How do three noisy function values recover a jump height?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-noisy-function-values)

### Can four whole-lap readings locate a prime power between grid points? {#jump-native-lap-grid}

[Can four whole-lap readings locate a prime power between grid points?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-lap-grid)

<a id="jump-native-lap-two-widths"></a>

[Can measurements on that same lap grid test whether the cell contains more than one jump location?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-lap-two-widths)

### Can two Poisson widths locate two unknown jumps? {#jump-native-four-moment-inverse}

[Can two Poisson widths locate two unknown jumps?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-four-moment-inverse)

### Can a finite zero catalogue reject one location in the 31/32 cell? {#jump-native-lap-finite-zero-certificate}

[Can a finite zero catalogue reject one location in the 31/32 cell?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-lap-finite-zero-certificate)

### Does averaging the corner reading before the spectral measurement change the required zero height? {#jump-native-shutter-prime-bandwidth}

[Does averaging the corner reading before the spectral measurement change the required zero height?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-shutter-prime-bandwidth)

<a id="jump-native-shutter-critical-retention"></a>

[How high must the zero catalogue reach to retain a given fraction?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-shutter-critical-retention)

<a id="jump-native-shutter-shared-prime-records"></a>

[Can two prime channels tell whether they sampled the same zero?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-shutter-shared-prime-records)

<a id="jump-native-fresnel-prime-tag"></a>

[Can a prime-power phase reveal whether the midpoint cut keeps the same zero?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-prime-tag)

<a id="jump-native-fresnel-finite-mark-couplings"></a>

[If two clocks always give the readings predicted by independent sampling, must the two sampled heights be independent?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-finite-mark-couplings)

<a id="jump-native-fresnel-nine-readout-errors"></a>

[How accurately can nine intensity ratios determine a single joint probability?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-nine-readout-errors)

<a id="jump-native-fresnel-gain-budget"></a>

[How much resolution can aperture width or phase gain recover on a shrinking arc?](ch03-s04-s04-prime-frequency-clock-filters.md#filter-fresnel-gain-budget)

### Can one extra width certify that a list of jumps is complete? {#jump-native-positive-support-certificate}

`MODEL` Keep the same whole-lap delay cell, clock gain and origin. At each preparation width $h$, subtract the calibrated smooth and exterior contributions and divide the jump heights by that width's own $h/Z_h$. The two residual combinations then give moments of the same positive masses against $e^{\pm h x}$, with $x$ measured from the common origin. Fix $\eta>0$, write $z=e^{\eta x}\in[A,B]$ with $0<A<B$, and let $\mu$ be the finite positive measure in this coordinate. Width $k\eta$ supplies $M_{\pm k}=\int z^{\pm k}\,d\mu$. In the arithmetic experiment the shared masses are $b_m=\Lambda(m)/\sqrt m$. [Whole-lap normalization and two-node inversion](#jump-native-four-moment-inverse)

`ARGUED` A candidate assigns positive weights to $r\ge1$ distinct positive nodes $u_1,\ldots,u_r$. Denote its moments by $M_k^*$. Suppose it already matches $M_{\pm1},\ldots,M_{\pm r}$. Take just the positive moment at one further width $(r+1)\eta$. Set $Q(z)=\prod_{i=1}^r(z-u_i)^2$, let $[z^j]$ denote a coefficient and define
$$
c=-\frac{[z^{r-1}]Q}{[z^r]Q},\qquad p(z)=z^{-r}(z+c)Q(z).
$$
The coefficients of $Q$ alternate strictly in sign, so $c>0$. On the cell, $p$ is nonnegative and vanishes exactly at the candidate nodes. Its constant coefficient vanishes, and its leading term is $z^{r+1}$. Consequently
$$
D=\int p\,d\mu=M_{r+1}-M_{r+1}^*\ge0 .
$$
A positive $D$ detects mass outside the candidate nodes. If $D=0$, all mass lies on those nodes. The moments $M_1,\ldots,M_r$ determine the weights because the matrix $(u_i^k)_{1\le k,i\le r}$ is a Vandermonde matrix times an invertible diagonal matrix. This verifies both the list and its weights.

With measurement error, fix the nodes to be tested, write $p(z)=\sum_k p_k z^k$ and suppose $|\widehat M_k-M_k|\le e_k$ for each normalized moment. Using all observed terms gives $D\le D_+=\sum_k p_k\widehat M_k+\sum_k |p_k|e_k$. The mass at distance at least $\delta>0$ from every candidate node is at most $B^rD_+/((A+c)\delta^{2r})$, since $p(z)\ge(A+c)\delta^{2r}/B^r$ there. The distance is in the $z$ coordinate.

For every $r$, the original $2r$ moments admit a positive counterexample. Choose any $2r+1$ increasing positive nodes $z_0,\ldots,z_{2r}$ in the cell, with Lagrange basis polynomials $L_i$. Put $v_i=z_i^r[z^r]L_i(z)$. Interpolating $z^{r+k}$ and taking its $z^r$ coefficient gives $\sum_i v_i z_i^k=\mathbf1_{\{k=0\}}$ for $-r\le k\le r$. The $z^r$ coefficient in the numerator of $L_i$ has sign $(-1)^r$ and its denominator has sign $(-1)^i$, so the weights alternate in sign and all are nonzero. Taking the positive and negative parts yields two positive measures with $r$ and $r+1$ nodes. Their baseline readings agree and their total masses differ by one. This example allows arbitrary positive in-cell weights. A fixed prime-power catalogue with its prescribed arithmetic weights supplies additional information.

### How much clock bias can three samples tolerate near the last accessible prime? {#jump-native-clock-offset-three-readings}

`MODEL` At fixed $N$, use the [principal angle of $N$ triangular returns and the explicit-formula scan](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget). Write $S=g\min\{\pi,N\arctan(\sinh(T/(4KN)))\}$ for the greatest attainable lag per setting. To test an isolated slope jump $J=\eta\Lambda(m)/(Z\sqrt m)$ at $s_0=\log m$, command the three lags $s_0-d,s_0,s_0+d$. Their common, unrecorded offset is $u\in[-\tau,\tau]$. Assume $0\le\tau<d$, $0<s_0-d-\tau$, $s_0+d+\tau\le S$, and that the enlarged interval contains no other prime power in log coordinates. In particular a two-sided design requires $2\tau<S-s_0$.

Compare an empty local window to one containing the specified atom. In both models the archimedean forcing $B(s)=2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})$ is known as a function of physical lag. The coefficients of the two homogeneous solutions $e^{\pm\eta s}$ are free. On a triple of values use the linear functional with coefficients $Q=(1,-2\cosh(\eta d),1)$. For the empty window its value at offset $u$ is
$$
 H(u)=-\frac{\eta}{Z}\int_{-d}^{d}W_d(x)B(s_0+u+x)\,dx,\qquad
 W_d(x)=\frac{\sinh(\eta(d-|x|))}{\eta}.
$$
The single-atom window gives $H(u)+JW_d(u)$. In particular using only the background computed at the commanded center can leave an offset-dependent residual.

`ARGUED` Put $C=H(-\tau)-H(\tau)$. The sharp threshold for the independently bounded absolute error of each of the three values is
$$
 \delta_* =\frac{[JW_d(\tau)-C]_+}{4(1+\cosh(\eta d))},\qquad [v]_+=\max(v,0).
$$
For a positive threshold, every allowed record identifies the local class when its error bound is strictly smaller. At equality, a report can agree with both classes. A zero threshold permits ambiguity with exact values. Indeed $B$ increases on positive lags, so $H$ decreases. The largest empty-window value of $Q$ is $H(-\tau)$. The least single-atom value occurs at $u=\tau$, where both $H$ and the jump contribution attain their minima. Each scalar range is an interval and the single-atom maximum exceeds the empty-window minimum. The offset is common to the three samples in a single record. Each competing explanation may fit its own admissible offset. For each $u$, the two homogeneous coefficients span $\ker Q$ on the sample triple. Each class therefore fills all the planes over its scalar interval. Their distance in the maximum norm is the interval gap divided by $\|Q\|_1=2+2\cosh(\eta d)$. At half this distance the midpoint of a closest pair gives the ambiguous record.

`CERT` Take $g=K=1$, $N=3$, $T=16$, $m=23$, $\eta=1/2$, $d=0.004$ and $\tau=0.001$. The scan reaches $S=\pi$, and $\pi-\log23$ is between $0.00609843$ and $0.00609845$. The background spread $C$ is between $1.66188\times10^{-6}$ and $1.66190\times10^{-6}$. The sharp error threshold lies between $0.00530755$ and $0.00530757$, compared with $0.00707702$ to $0.00707703$ at zero offset. For the calculation apply $Q$ to the [normalized half-width background](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-spectral-clock-corners) at the two extreme centers. The contributions from earlier atoms are homogeneous on this interval.

If each sample can have its own unrecorded timing error, these three values can be ambiguous even with exact amplitude measurements. Keep the single-atom sample times at their commanded positions. In the empty model shift just the middle time by any sufficiently small nonzero allowed amount. The sampled homogeneous space in the first model is $\ker Q$. In the second, even the three values of $e^{\eta s}$ fail to lie in that plane, since only the middle one has changed. The two affine planes have distinct direction spaces and intersect in $\mathbb R^3$. This obstruction uses the unrestricted local homogeneous coefficients and the freedom to fit different admissible times under the two hypotheses.

<a id="jump-native-finite-clock-near-equality"></a>[How closely does a large measured angle constrain each loop clock?](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-finite-clock-near-equality).

## C.9.7.6 At what scale do discrete prime-power jumps give a smooth density? {#readout-ou-local-prime-jump-density}

[At what scale do discrete prime-power jumps give a smooth density?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-local-prime-jump-density)

<a id="jump-native-prime-common-offset"></a>

[Can a smoothed prime-power scan distinguish a common clock offset from a relative route delay?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-prime-common-offset)

<a id="jump-native-prime-plateau-phase-lift"></a>

[Can a raw prime count restore whole turns of a zero phase on a traveling clock?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-prime-plateau-phase-lift)

## C.9.7.7 Which observations identify a clock law? {#jump-clock-law-identification}

`MODEL` Let $K_t$ be a centered finite-variance displacement law on the real line depending only on geometric time $t=-\log\cos a$, with independent legs composed by convolution. For any $s,t>0$, take $P=(1,0,0)$, $A=(\cos a,\sin a,0)$ and $B=(\cos b,0,\sin b)$ on the unit sphere, with $\cos a=e^{-s}$ and $\cos b=e^{-t}$. The legs meet orthogonally at $P$. The endpoints have dot product $e^{-(s+t)}$, so the direct short arc $AB$ has clock time $s+t$. An actual triangle therefore tests each pair of positive durations.

`ARGUED` Let $\mu_\beta=\sum_{n\ge2}\Lambda(n)n^{-\beta}\delta_{\log n}$ with $\beta>1$. With Fourier convention $e^{i\xi x}$ its transform is holomorphic on $|\Im\xi|<\beta-1$, since $\Lambda(n)\le\log n$ gives absolute locally uniform convergence. The transform is positive at zero, so its real zeros are isolated. Equality of two complete convolved measures lets us cancel the transform on its dense nonzero set and extend equality to every frequency by continuity of the characteristic functions. Thus all direct and broken readings agree exactly when $K_{s+t}=K_s*K_t$. Set $K_0=\delta_0$. The variance $v(t)$ is nonnegative and additive, hence monotone and of the form $v(t)=Dt$ with $D\ge0$. Chebyshev's inequality gives $K_h\Rightarrow\delta_0$ as $h\downarrow0$. Adding an independent increment of duration $h$ to the earlier variable couples neighboring times with mean-square difference $Dh$. A clock with these stationary independent increments is therefore stochastically continuous.

`ARGUED` An exact observation of the entire output $\mu_\beta*K_T$ at one positive duration $T$ identifies the displacement law by the same cancellation. Write $\phi$ for its characteristic function. Any extension to such a clock forces $\phi$ to be nowhere zero. A zero of $\phi=\widehat K_{T/n}^{\,n}$ would be a zero at the same frequency for every short increment, contradicting $K_{T/n}\Rightarrow\delta_0$. On the real line take the unique continuous logarithm $L=\log\phi$ with $L(0)=0$. For a centered finite-variance calibration law, an extension exists exactly when $\phi$ is nowhere zero and $e^{L/n}$ is a characteristic function for each positive integer $n$. Necessity follows from the uniqueness of the normalized continuous root. Conversely, integer convolution powers give characteristic functions $e^{tL/T}$ for rational $t/T$. Rational approximation and the continuity theorem for characteristic functions then give probability laws for all real $t\ge0$. At the origin $L(\xi)=-v(T)\xi^2/2+o(\xi^2)$, so the resulting laws are centered with variance $tv(T)/T$. This construction gives existence, and stochastic continuity makes the extension unique.

The root condition matters even when $\phi$ is nowhere zero. Take $X=J-p$, where $J$ equals one with probability $p$ and zero with probability $1-p$, with $0<p<1/2$. Then $|\phi(\xi)|\ge1-2p>0$. If $X$ were the sum of two independent, identically distributed increments, any two points $x<y$ in their support would put $2x,x+y,2y$ in the support of the sum. The two-point law of $X$ rules this out, and a single-point increment also gives a single-point sum. The observed law at this duration is identifiable, yet it admits no independent-increment extension to all durations.

### Complete delay curves, short intervals and finite samples {#jump-what-delay-data-identify}

[Complete delay curves, short intervals and finite samples](ch03-s04-s09-prime-power-local-recovery.md#prime-local-what-delay-data-identify)

<a id="jump-all-delay-clock-law"></a>

[What can the full delay curve recover when the possible clock rates are unknown?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-all-delay-clock-law)

<a id="jump-finite-window-stopped-fraction"></a>

[How much of the clock population is actually stopped if the main clock is observed only up to $T$?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-finite-window-stopped-fraction)

<a id="jump-clock-law-local-logarithm"></a>

[How much of the clock-rate law is present in an exact short-delay curve before the first prime-power jump?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-law-local-logarithm)

<a id="jump-clock-finite-exact-alias"></a>

[Can exact means at any prescribed finite set of delays determine the fraction of stopped clocks?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-finite-exact-alias)

### Clock rates with tagged zero ordinates {#jump-clock-rate-spectral-tags}

[Clock rates with tagged zero ordinates](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-rate-spectral-tags)

<a id="jump-correlated-clock-spectral-label"></a>

[If the observer's rate depends on the sampled zero, can all delays still identify the rate law?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-correlated-clock-spectral-label)

<a id="jump-two-ordinate-clock-values"></a>

[How large is the tagged contrast at the first two positive zeros?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-two-ordinate-clock-values)

### Measuring rate moments and detecting dark-port events {#jump-clock-moments-and-detection}

[Measuring rate moments and detecting dark-port events](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-moments-and-detection)

<a id="jump-mean-clock-three-samples"></a>

[How accurately can three noisy delay readings measure the mean clock rate?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-mean-clock-three-samples)

<a id="jump-clock-shared-orthogonal-signs"></a>

[Does the observer repeat a readout on a shared path or draw the path anew each time?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-shared-orthogonal-signs)

<a id="jump-six-delay-third-clock-moment"></a>

[Can six delays distinguish the third rate moment from the mean rate?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-six-delay-third-clock-moment)

<a id="jump-clock-stopped-dark-port"></a>

[How many independent outputs distinguish a slow clock from a stopped one using a dark port?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-stopped-dark-port)

<a id="jump-clock-gap-shared-chebyshev"></a>

**How tightly can repeated signed readings on a shared path locate the stopped fraction when running rates have a known lower bound?** `MODEL` Draw one rate $X\in\{0\}\cup[\eta,1]$ per block, with $0<\eta<1$. Under the [shared-path calibration](#jump-clock-shared-orthogonal-signs), the $k\ge1$ copies yield conditionally independent sign products $U_i=\pm1$ with $\mathbb E[U_i\mid X]=X$. Exact probabilities of a block give $\mathbb E X^m$ by multiplying its first $m$ signs, for $m\le k$. Conversely, given $X=x$, the probability of a sign string $u$ is $2^{-k}\prod_i(1+u_i x)$, so the first $k$ moments determine every such probability.

`ARGUED` Write $T_k(\cos\theta)=\cos(k\theta)$ and $C=T_k((1+\eta)/(1-\eta))$. With exact population probabilities for the signs, the smallest worst-case absolute error in the stopped fraction $p_0$ is $1/(1+C)$. Take
$$
P(x)=\frac{T_k((1+\eta-2x)/(1-\eta))}{1+C}.
$$
At zero, $1-P(0)=1/(1+C)$. On the running band $|P(x)|\le1/(1+C)$. Its expectation, available from the moments, gives the stated guarantee for every allowed law.

For sharpness, take $y_0=0$ and $y_{j+1}=[1+\eta-(1-\eta)\cos(j\pi/k)]/2$ for $j=0,\ldots,k$. On these $k+2$ increasing nodes the residual $\mathbf1_{\{0\}}-P$ alternates at equal magnitude. Set $b_i=1/\prod_{l\ne i}(y_i-y_l)$. Comparing the coefficients of $x^{k+1}$ in the Lagrange interpolation formula for a polynomial of degree at most $k$ gives $\sum_i b_i y_i^m=0$ for $0\le m\le k$. The positive and negative weights have equal mass. Normalizing them separately gives two laws with matching first $k$ moments. Their stopped fractions differ in absolute value by $2/(1+C)$ because their difference annihilates $P$ and each support attains the opposite extreme of the residual.

For $\eta=1/4$ and $k=2$, take rates $0,5/8$ with probabilities $9/25,16/25$ in the first population. In the second, take rates $1/4,1$ with probabilities $4/5,1/5$. Both have mean $2/5$ and second moment $1/4$. All four two-sign outcomes have identical probabilities, while the stopped fractions differ by $9/25$. The smallest worst-case error is $9/50$.

<a id="jump-clock-block-transport"></a>

**How accurately can a finite sample of paths with repeated readouts recover the distribution of clock rates?** `MODEL` Sample $N$ independent, identically distributed complete blocks. In each block draw a fresh path with rate $X\in[0,1]$ from $\mu$, collect $k$ [conditionally independent sign products](#jump-clock-shared-orthogonal-signs) with conditional mean $X$, and clip their mean to $[0,1]$ to obtain $V$. Use independent readout randomness in different blocks. Use the empirical distribution $\widehat\mu$ of these values as the estimate. Measure error in the first Wasserstein distance $W_1$, the smallest average absolute rate difference among couplings of the two laws.

`ARGUED` Couple $V$ to $X$ on the same path. Clipping can only decrease the distance to $X$, and the conditional variance of the sign average is at most $1/k$, so $\mathbb E|V-X|\le1/\sqrt k$. On the unit interval $W_1$ equals the integral of the absolute difference between the cumulative distribution functions. Apply a uniform empirical distribution bound to the $N$ independent values $V$ and use the triangle inequality. With probability at least $1-\alpha$,
$$
W_1(\widehat\mu,\mu)\le\frac1{\sqrt k}+\sqrt{\frac{\log(2/\alpha)}{2N}}.
$$
For a total budget $B=Nk$, taking both $N$ and $k$ of order $\sqrt B$ yields an $O(B^{-1/4})$ guarantee at fixed confidence. [Massart's empirical distribution inequality](https://doi.org/10.1214/aop/1176990746)

A fixed number $k$ of readings per path imposes a resolution limit even with exact population probabilities. Put $n=k+1$ and assign rates $j/n$ to two laws according to the parity of $j$, giving them weights $2^{1-n}\binom nj$ within each law. The $n$th finite difference vanishes on polynomials of degree less than $n$. The first $k$ moments and every $k$-sign probability thus agree. Between consecutive grid points the absolute difference of the cumulative distributions is $2^{1-n}\binom{n-1}{j}$ by the alternating binomial sum. Summing these heights over intervals of width $1/n$ gives $W_1=1/n$. An estimator using these population records therefore has worst-case transport error at least $1/[2(k+1)]$.

<a id="jump-clock-chebyshev-observed-blocks"></a>

**How can a finite batch report the stopped fraction?** `MODEL` Use the [shared-path readout with a running-rate gap](#jump-clock-gap-shared-chebyshev) and write its polynomial as $P(x)=\sum_{m=0}^k c_m x^m$, with $e_k=1/(1+C)$. Sample independent, identically distributed complete blocks. In each block draw a fresh path from the same population and generate $k$ conditionally independent signs with mean $X$ given its rate $X$. Use independent readout randomness in different blocks. In block $i$ form
$$
S_i=\sum_{m=0}^k c_m\prod_{\ell=1}^m U_{i\ell},
$$
where the empty product is one. Given $X=x$, its expectation is $P(x)$. All $k$ roots of $P$ lie in $(\eta,1)$ and $P(0)>0$, so its coefficients alternate in sign and $|S_i|\le\sum_m|c_m|=P(-1)$. Estimate the stopped fraction $p_0$ by the mean $\bar S$ of $N$ blocks. The concentration inequality for a mean of independent bounded variables gives an absolute error at most
$$
e_k+P(-1)\sqrt{2\log(2/\alpha)/N}
$$
with probability at least $1-\alpha$. The first term allows for bias even when the sign probabilities are known exactly.

`CERT` For $k=2,\eta=1/4$, average the statistic over the two orderings of the signs. Each block gives $S=(41-80(U_1+U_2)+128U_1U_2)/50$. Two positive signs, opposite signs, and two negative signs give $9/50,-87/50,329/50$, respectively. Their range is $416/50$, so the sampling term tightens to $(416/50)\sqrt{\log(2/\alpha)/(2N)}$. For $N=27000,\ \alpha=0.05$, this term is less than $0.069$. Adding the worst-case bias of $9/50$ gives an absolute error below $0.249$ with at least $95\%$ confidence.

<a id="jump-clock-prime-parity"></a>

**If two clock populations give the same joint law for three signed readings on one path, can a different readout distinguish them?** `MODEL` A preparation draws a constant rate $X$. In the [shared-path experiment with fresh copies](#jump-clock-shared-orthogonal-signs), measure each fresh qubit twice and retain the product $U$ of its two signs. Calibrating the Bloch axes to have dot product $X$ makes the conditional mean of $U$ equal to $X$. By the [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), the nontrivial zeros have real part $1/2$. The second apparatus scans the master delay $t$ from a common calibrated origin. Independently of the rate it samples a signed ordinate $\gamma$ from the full width-one spectrum with probability proportional to its multiplicity divided by $1+\gamma^2$. It reads $\cos(\gamma Xt)$, and returns the unnormalized full-spectrum mean $G(t)=\mathbb E Y(Xt)$, where $Y(s)=\sum_{\gamma>0}2\cos(\gamma s)/(1+\gamma^2)$ counts multiplicities. Use the same clock preparation for both experiments. [Explicit formula and three-point readings](#jump-observer-clock-mixture)

`ARGUED` Place $n+1$ rates $x_j=a+(b-a)j/n$ on $[a,b]$, where $0<a<b\le1$ and $b/a<\log3/\log2$. One population uses the even indices and the other the odd indices, with probabilities $2^{1-n}\binom nj$ on each support. The conditional probability of a record of at most $n-1$ signs is a polynomial of degree at most $n-1$ in $x$. Its $n$th finite difference vanishes, so every sign string has the same probability under both preparations. [Moment matching on the parity grid](#jump-clock-block-transport)

Now read the change in slope of $G$ at $t_j=\log2/x_j$. All the physical delays $x_l t_j$ lie in $(0,\log3)$, and only $l=j$ gives $\log2$. By the chain rule, the difference in the jumps, even minus odd, is

$$
(-1)^j 2^{1-n}\binom nj\,x_j\,\frac{\log2}{\sqrt2}.
$$

`CERT` Take $n=4,\ x_j=(16+j)/24$. Three signs have identical joint laws. At $t_2=4\log2/3$ the even population has an upward jump of $9\log2/(16\sqrt2)>0.275$ and the odd population has zero jump. For each population take three means at $t_2-\delta,t_2,t_2+\delta$, where $\delta=0.01$. The nearest other kink is more than $0.048$ away and every physical delay lies in $[0.5,1]$. The smooth part satisfies $|Y''|\le0.047+2\cosh(1/2)+e^{1/2}/(2\sinh(1/2))<4$. Estimate the jump by the second difference divided by $\delta$. The triangular window contributes at most $4\delta$ in absolute error, and errors of at most $10^{-4}$ in each raw mean add at most $4\cdot10^{-4}/\delta$. Each population’s total error is at most $0.08$, so a threshold of $0.1375$ distinguishes them.

<a id="jump-clock-arc-mixture-moments"></a>

**When the allowed arcs and their total budget agree, how can clock readings identify the observer’s sampling rule?** `MODEL` In the [three-event reunion experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget), take a constant velocity on each half of a path, attaining the geometric ceiling $X=\tau/T=(1-\nu^2)/(1+\nu^2)$. Put $r=2\nu/(1+\nu^2)$ so that $(r\cos\phi,r\sin\phi,X)$ lies on the unit upper hemisphere. In the real completion of the arc parameter, consider three classical preparations, each uniform in azimuth. With probability $a$, draw $\nu$ uniformly in $[0,1]$. With probability $d$, draw the projected point uniformly in the equatorial disk by area. With probability $h=1-a-d$, draw uniformly by hemisphere area. The master clock has the same arrival time for all paths. Assume that the observer can calibrate the proper-time rate on this population.

`ARGUED` Write $m_j=\mathbb E X^j$. Disk and hemisphere area give densities $2x$ and $1$ for $X$ on $[0,1]$, respectively, so their pairs $(m_1,m_3)$ are $(2/3,2/5)$ and $(1/2,1/4)$. Under uniform $\nu$, integrate the first and third powers of $X=2/(1+\nu^2)-1$ on $[0,1]$ to get $(\pi/2-1,3\pi/4-2)$. These three points are noncollinear. With $A=(\pi-3)/2>0$, the two readings give
$$
d=10(3m_1/2-m_3-1/2),\qquad
a=(m_1-1/2-d/6)/A,\qquad h=1-a-d.
$$
All three coefficients must be nonnegative for the data to be compatible with this mixture. If each measured moment has absolute error at most $0.001$, the linear formulas give $|\Delta d|\le0.025$ and $|\Delta a|\le(3/2+5/3)0.001/A<0.045$.

Two protocols measure these moments on the same clock population. Take three conditionally independent orthogonal signs per path and average the first sign and the product of all three. Alternatively, sample rates independently of the paired zeros. The $t\log t$ and $t^3\log t$ coefficients of the exact delay curve then give $m_1/2$ and $m_3/12$, respectively. The numerical tolerances above apply to the recovered moments. The reconstruction assumes that the three candidate preparations are specified. [Shared-path signs](#jump-clock-shared-orthogonal-signs) · [Logarithmic coefficients of the paired-zero readout](#jump-clock-law-local-logarithm)

<a id="jump-clock-first-prime-arc-measures"></a>

**Can a scan across the prime $2$ identify how an observer samples one family of arcs?** `MODEL` Use the [three classical preparations](#jump-clock-arc-mixture-moments) with weights $a,d,h$ for uniform parameter, disk area and hemisphere area. Scan the master delay around $L=\log2$ and sample a paired zero independently of the clock. Use the [unnormalized full-spectrum mean](#jump-observer-clock-mixture) $G(t)=\mathbb E Y(tX)$. Combine four adjacent readings into
$$
K(u)=G(L+u)-3G(L)+3G(L-u)-G(L-2u),\qquad u>0.
$$
A rate $X$ close to one brings the first prime kink into the measurement soon after $L$.

`ARGUED` Put $J=L/\sqrt2$. Below $\log3$ the explicit formula gives a first-prime contribution $J\mathbf1_{s>L}\sinh(s-L)$ to $Y$. It is continuous at $L$, its slope jumps by $J$, and it solves $y''=y$ away from the kink. Subtracting it leaves a continuation smooth through $s=L$. After averaging over $X$, the smooth part has a bounded third derivative for $t$ near $L$. At small $X$, use the [expansion in an analytic term and $\sinh(s)\log(s)/2$](#jump-clock-law-local-logarithm) and the factor $X^3$ from differentiation. Hence the smooth contribution to $K(u)$ is $O(u^3)$.

Only the reading at $L+u$ can include the prime contribution. For uniform parameter its support is $0\le\nu<\sqrt{u/(2L+u)}$. Here $X=1-2\nu^2+O(\nu^4)$, so the leading integral is $\int_0^{\sqrt{u/(2L)}}(u-2L\nu^2)\,d\nu$, with error $O(u^{5/2})$. For disk and hemisphere area the densities of $X$ at one are $2$ and $1$. Integrating the linear onset from $X=L/(L+u)$ to one gives respective leading terms $2u^2/(2L)$ and $u^2/(2L)$. Together these give
$$
\frac{K(u)}{J}=\frac{2a}{3\sqrt{2L}}u^{3/2}+\frac{2d+h}{2L}u^2+O(u^{5/2}).
$$
The limit of $K(u)/u^{3/2}$ gives $a$. Subtract $2^{3/2}K(u)$ from $K(2u)$ to cancel this term, and divide by $(4-2^{3/2})Ju^2/(2L)$. The limit gives $b=2d+h$, hence $d=b-1+a$ and $h=2-2a-b$. If each raw mean has absolute error at most $\epsilon$, the error in each $K$ is at most $8\epsilon$. The resulting two-scale estimate of $b$ has error $O(\sqrt u+\epsilon/u^2)$. Choosing $u$ of order $\epsilon^{2/5}$ gives error of order $\epsilon^{1/5}$. This conclusion uses the three specified continuous preparation laws and the full-spectrum readout.

<a id="jump-clock-rational-grid-first-prime"></a>

**How fine a rational arc catalogue resolves the prime onset of a continuous preparation?** `MODEL` Use the [four-point reading at the first prime](#jump-clock-first-prime-arc-measures), with $L=\log2,\ J=L/\sqrt2$ and sufficiently small $u>0$. First isolate the contribution $Q(u)$ from the prime $2$ to $G(L+u)$ for a uniform arc parameter. It is the integral on $0\le v\le1$ of
$$
f_u(v)=J\sinh\!\left([(L+u)X(v)-L]_+\right),\qquad X(v)=\frac{1-v^2}{1+v^2},\qquad[z]_+=\max(z,0).
$$
Divide the parameter interval into $M$ equal parts and draw from their left or right endpoints with equal probabilities. Both catalogues consist entirely of rational clock rates. Write $Q_{\rm L},Q_{\rm R}$ for the corresponding sums with weight $1/M$ per point.

`ARGUED` The function $f_u$ decreases from $J\sinh u$ to zero, so $Q_{\rm R}\le Q\le Q_{\rm L}$ and the two sums differ by exactly $J\sinh(u)/M$. The leading continuous response is proportional to $u^{3/2}$, so $M\sqrt u\to\infty$ suffices for relative convergence. At fixed $M\ge2$ the left catalogue contains the unit-rate clock and its initial slope jumps by $J/M$. The fastest right-endpoint clock has rate $X(1/M)$, so it receives zero prime contribution for $0<u\le2L/(M^2-1)$.

Now fix $\lambda>0$ and set $u=\lambda/M^2$. Then
$$
\frac{M^3Q_{\rm L}}J\longrightarrow\sum_{j\ge0}(\lambda-2Lj^2)_+,\qquad
\frac{M^3Q_{\rm R}}J\longrightarrow\sum_{j\ge1}(\lambda-2Lj^2)_+ .
$$
An index can contribute only if $j^2<\lambda/(2L+\lambda/M^2)$, so the number of terms is uniformly bounded. Expanding $\sinh$ in each term gives the limits. For $\lambda=2L$, the left, continuous and right limits are $2L,4L/3,0$, respectively. The observed four-point quantity $K(u)$ has an additional smooth term of order $u^3$, uniformly over the preparations because $X^3Y_-'''(tX)$ is bounded for $t$ near $L$, where $Y_-$ is the continuation after removing the first prime term. This term vanishes after scaling by $M^3$.

<a id="jump-clock-one-two-arc-mixture"></a>

**What observable difference does retaining two signs per path make?** `MODEL` Use the [three preparations with a common reunion time](#jump-clock-arc-mixture-moments), with weights $a,d,h$. On each fresh qubit take two calibrated projective measurements in sequence and retain their sign product $U$, with $\mathbb E(U\mid X)=X$. When two copies share a path, their products $U_1,U_2$ are conditionally independent given its rate $X$. The first sign has mean $m_1=\mathbb E X$ and the product of both has mean $m_2=\mathbb E X^2$.

`ARGUED` The moment pairs $(m_1,m_2)$ for uniform parameter, disk area and hemisphere area are $(\pi/2-1,\,2-\pi/2)$, $(2/3,\,1/2)$ and $(1/2,\,1/3)$, respectively. The first second moment comes from $\int_0^1[2/(1+v^2)-1]^2\,dv$, and the other two follow from the densities $2x$ and $1$. Put $A=(\pi-3)/2$ and $\Delta=19/6-\pi>0$. The two readings uniquely determine
$$
a=(m_2-m_1+1/6)/\Delta,\qquad d=6(m_1-1/2-Aa),\qquad h=1-a-d.
$$
With just one retained sign per independent path, the pure uniform-parameter preparation gives the same record law as a mixture drawing by disk area with probability $3(\pi-3)$ and by hemisphere area otherwise. Their means agree, and the former has a second moment larger by $\Delta$. With two copies sharing a path, its probability of equal signs is therefore larger by $\Delta/2\simeq0.01254$. Redrawing an independent path before the second copy makes the probability of equal signs $(1+m_1^2)/2$ in both cases.

### First-prime recovery of one clock-rate law {#jump-clock-single-law-first-prime}

A fixed law for the rate gives three related questions about the first prime kink: the size of its tail, recovery of the law, and sensitivity to error.

<a id="jump-clock-first-prime-tail"></a>

**What can the edge at the prime $2$ tell an observer about an unknown population of nearly full-speed clocks?** `MODEL` Let $0\le X\le1$ be the clock rate, drawn independently of the sampled zero, and put $F(y)=\Pr(1-X\le y)$. In the [first-prime delay scan](#jump-clock-first-prime-arc-measures), take $L=\log2,\ J=L/\sqrt2,\ t=L+u,\ y=u/t$. Let $Q(u)$ be this prime’s contribution to the full-spectrum mean. Write $\sinh(t(y-z)_+)$ as an integral of its first derivative in the available excess, with $z$ the deficit of the clock rate below one. Interchanging the integral and expectation gives
$$
\frac{Q(u)}{Jt}=\int_0^y\cosh(t(y-z))F(z)\,dz.
$$
This includes an atom at unit rate. The integral lies between $H(y)=\int_0^yF(z)\,dz$ and $\cosh(u)H(y)$.

`ARGUED` For any $\alpha\ge0,\ C>0$, the two asymptotics are equivalent,
$$
F(y)\sim C y^\alpha\quad(y\downarrow0)
\quad\Longleftrightarrow\quad
Q(u)\sim\frac{JC}{(\alpha+1)L^\alpha}u^{\alpha+1}\quad(u\downarrow0).
$$
The forward implication follows by integration. In reverse, the bounds give $H(y)\sim C y^{\alpha+1}/(\alpha+1)$. Fix $b>1$. The secant slopes of $H$ on $[y/b,y]$ and $[y,by]$ bound the nondecreasing function $F(y)$ from below and above. Take $y\downarrow0$ and then $b\downarrow1$ to obtain the stated coefficient. For $\alpha=0$, $C$ is the fraction running at exactly unit rate. The observed four-point difference $K(u)=Q(u)+O(u^3)$ preserves the equivalence for $0\le\alpha<2$. A cubic or higher-order onset requires accounting for the smooth background. This scan probes the rate distribution near its fast endpoint.

<a id="clock-first-prime-volterra"></a>

**How much of the clock distribution can a scan recover before it reaches the second prime?** `MODEL` Put $L=\log2,\ J=L/\sqrt2$ and calibrate the first prime’s contribution $Q(t)$ to the full-spectrum mean at master delay $t$. Calibration of the smooth background is an input to this experiment. For $0\le y\le Y<1-L/\log3$ set $t=L/(1-y)$, $F(y)=\Pr(1-X\le y)$ and $S(y)=Q(t)/(Jt)$. The [endpoint integral](#jump-clock-first-prime-tail) gives $S(y)=\int_0^y\cosh(t(y-z))F(z)\,dz$.

`ARGUED` Distribution functions are right continuous, so the right derivative, including at an atom, satisfies
$$
S'_+(y)=F(y)+\int_0^y k(y,z)F(z)\,dz,\qquad
k(y,z)=\frac{L(1-z)}{(1-y)^2}\sinh\!\frac{L(y-z)}{1-y}.
$$
Solve this integral equation starting at $F(0)=S'_+(0)$. Denote its integral operator by $\mathcal K$. On $[0,Y]$, the kernel satisfies $0\le k\le M=L\sinh(LY/(1-Y))/(1-Y)^2$, so the sup norm of the $n$th iterate is bounded by $(MY)^n/n!$. The series $\sum_{n\ge0}(-\mathcal K)^nS'_+$ converges uniformly to $F$. If two sets of calibrated right slopes differ by at most $\delta$ throughout the interval, their recovered distribution functions differ by at most $e^{MY}\delta$. At $Y=1/4$ the factor is less than $1.08$. This recovers cumulative fractions down to rate $3/4$, including any mass at that threshold.

Errors in mean readings have a different effect. Move all mass from an interior rate $x$ to $x+\epsilon$. The two distribution functions have sup distance one. For $t<\log3$ the calibrated prime means differ by at most $J(\log3)\cosh(\log3-L)\epsilon$, the Lipschitz bound for $J\sinh((tx-L)_+)$. The stability estimate above requires control of the right slopes in $y$.

<a id="jump-clock-first-prime-transport-error"></a>

**How closely can mean curves alone locate the distribution of fast clocks?** `MODEL` Use the [scan coordinate for rate deficits](#jump-clock-first-prime-tail), with $0<Y<1-L/\log3,\ t=L/(1-y),\ L=\log2$. Cap the deficit $1-X$ at $Y$ on each trial and consider its distribution. Let the normalized prime contributions $S_i(y)=Q_i(t)/(Jt)$ of two populations differ by at most $\epsilon$ throughout $[0,Y]$, where $J=L/\sqrt2$. The smooth background has been subtracted. Put $F_i(y)=\Pr_i(1-X\le y)$ and $H_i(y)=\int_0^y F_i(z)\,dz$.

`ARGUED` Integration by parts in the endpoint integral gives
$$
S_i(y)=H_i(y)+\int_0^y t\sinh(t(y-z))H_i(z)\,dz .
$$
For $T=L/(1-Y)$ the kernel is bounded by $B=T\sinh(TY)$. The integral inequality gives $\|H_1-H_2\|_\infty\le\delta=e^{BY}\epsilon$. For $0<h<Y$, average each $F_i$ forward on $[0,Y-h]$ using $[H_i(y+h)-H_i(y)]/h$. Each monotone distribution function incurs integrated error at most $h/2$ because the integral of its increase under a shift $s$ is at most $s$. The forward averages differ by at most $2\delta/h$ pointwise, and the last interval has length $h$. The first Wasserstein distance between the capped laws is $\int_0^Y|F_1-F_2|$, hence at most $2h+2Y\delta/h$. Taking $h=\sqrt{Y\delta}$ when $0<\delta<Y$ gives $4\sqrt{Y\delta}$.

The square-root order is attained. Take the $2m+1$ points $jY/(2m)$. One population puts mass $1/(2m)$ at each endpoint and $1/m$ at each interior even index. The other puts mass $1/m$ at every odd index. On successive intervals the cumulative difference alternates between $\pm1/(2m)$. The transport distance is $Y/(2m)$ and $\|H_1-H_2\|_\infty=Y/(4m^2)$. The integral equation bounds the mean-curve difference by $(1+BY)Y/(4m^2)$. A uniform bound over the clock populations therefore cannot improve the exponent beyond $1/2$.

### Sharing and switching rates on two gate legs {#jump-clock-switch-two-legs}

Keep the same spectral probe and change the rule for selecting the two leg rates. The first-prime response can then depend on how the rates are coupled.

<a id="clock-first-prime-spliced-tail"></a>

**How does redrawing the path halfway through a tick change the prime spectrum?** `MODEL` Give each half a master duration $t/2$. Keep one sampled zero frequency $\Gamma$ for the whole path, independent of the clock rates. Sharing rate $X$ gives total phase $\Gamma tX$. With an independent midpoint redraw, the two rates $X_1,X_2$ have the same law and the phase is $\Gamma tS$, where $S=(X_1+X_2)/2$. For a proper-time realization, use two constant-speed loops returning to the same junction. For $X_i>0$, set the speed on the timelike loop to $c\sqrt{1-X_i^2}$ and adjust its length to the sampled rate. Treat $X_i=0$ as the ideal zero-rate limit as the speed approaches $c$. Both protocols share the master duration and reunion events and give the same mean elapsed clock time. Use the unnormalized width-one paired-zero trace $Y$ below. Assume $F(y)=\Pr(1-X\le y)\sim C y^\alpha$ with $C>0,\alpha>0$.

`ARGUED` The average rate is within $y$ of one exactly when the two rate deficits sum to at most $2y$. Put $D=1-X$. Conditional on $D\le s$, the distribution function $F(sv)/F(s)$ of $D/s$ tends to $v^\alpha$ for $0\le v\le1$. Monotonicity of the distribution functions and continuity of the limit give uniform convergence on the unit interval. Integrate the probability of the second deficit meeting the remaining allowance over the first deficit, then set $s=2y$. This gives
$$
\Pr(1-S\le y)\sim C^2(2y)^{2\alpha}\int_0^1(1-v)^\alpha\,d(v^\alpha).
$$
The integral is $\Gamma(\alpha+1)^2/\Gamma(2\alpha+1)$, where $\Gamma(\cdot)$ denotes the gamma function. By the [first-prime response of the fastest-clock tail](#jump-clock-first-prime-tail), the two prime contributions start at powers $\alpha+1$ and $2\alpha+1$. If $0<\alpha<1$, both precede the $O(u^3)$ smooth remainder in the four-point difference of the measured means.

For the [uniform arc parameter](#jump-clock-arc-mixture-moments), $F(y)=\sqrt{y/(2-y)}$. Independent redraw gives $\Pr(1-S\le y)\sim\pi y/4$. Write $u=t-L\downarrow0$ after $L=\log2$ and use $J=L/\sqrt2$ as the unit. The leading term of the four-point difference $K(u)/J$ is $2u^{3/2}/(3\sqrt{2L})$ with a shared path and $\pi u^2/(8L)$ with a midpoint redraw. The measured exponent tests how the two halves are joined.

<a id="jump-native-two-gate-clock-coupling"></a>

**Can two Dazhuang instructions and their single-gate equivalent reveal whether the clock changed at the junction?** `MODEL` In §38.18 take $G=H_{+++,+--}$ (code $210$) and $D=H_{---,-++}$ (code $143$). Since $u_\alpha^2=-u_{-\alpha}$, the two signs cancel in the bilateral action, giving $G^2=D$ on every input spinor. Allocate master duration $t$ to the single gate and $t/2$ to each of the two gates. A passive clock accumulates phase, using one independently drawn zero frequency for both steps. The single rate $X$ and the two rates $X_1,X_2$ have the same marginal law. Put $S=(X_1+X_2)/2$, $L=\log2$ and $J=L/\sqrt2$. [Comparing native gate paths](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-native-gates)

`ARGUED` At $L<t<\log3$, after subtraction of the smooth background, the prime $2$ contributes $J\mathbb E f(X)$ or $J\mathbb E f(S)$ with $f(x)=\sinh((tx-L)_+)$. Convexity gives $\mathbb E f(S)\le\mathbb E f(X)$. Equality at fixed $t$ holds precisely when almost every pair satisfies $X_1=X_2$ or $\max(X_1,X_2)\le L/t$. Whenever one rate clears the threshold and the rates differ, the interval between them contains a strictly convex segment. This identifies the couplings visible at that delay.

`CERT` Take rates $3/5$ and $4/5$ with equal marginal probabilities, and let $r=\Pr(X_1\ne X_2)$. At $t_*=5L/4$ the single-gate mean has an upward slope jump of $2J/5$. Only the pair of fast clocks reaches the prime at this setting, with probability $(1-r)/2$. The two-step jump is therefore $2J(1-r)/5$. Sharing the clock, redrawing independently, and always exchanging fast and slow give $2J/5,J/5,0$, respectively. Read three full-spectrum means at $t_*-\delta,t_*,t_*+\delta$ with $\delta=0.005$. The nearest other kink is over $0.12$ away, and all accumulated lags passed to the spectral trace $Y$ lie in $[0.5,1]$. By the [smooth-curvature bound for the three-point window](#jump-clock-prime-parity), absolute error at most $10^{-5}$ per mean bounds the jump error by $4\delta+4\cdot10^{-5}/\delta=0.028$. The three error intervals are disjoint.

<a id="jump-native-clock-jitter-flat-window"></a>

**Can two-leg clock switching be distinguished with an uncertain delay origin?** `MODEL` In the [three Dazhuang clock couplings](#jump-native-two-gate-clock-coupling), the slope kink lies at $t_*=5\log2/4$, with jump height $A$. The actual scan center is $t_c=t_*+\eta$, with one unknown offset $|\eta|\le\delta$ for all four settings. Let $G$ denote the unnormalized full-spectrum mean and form
$$
B=\frac{G(t_c+2\delta)+G(t_c-2\delta)-G(t_c+\delta)-G(t_c-\delta)}{\delta}.
$$

`ARGUED` A curvature contribution at distance $|v|$ from the center has weight $[(2\delta-|v|)_+-(\delta-|v|)_+]/\delta$. The weight is one on $|v|\le\delta$ and then decreases linearly to zero, with total area $3\delta$. The isolated kink therefore contributes exactly $A$ for every allowed offset. If the settings use a common offset distribution, independent of the clocks and supported in the allowed interval, the estimate can be averaged over that distribution. Unconstrained setting-dependent errors require their own bound.

Take $\delta=0.003$ and allow an offset as large as the half-width. The enlarged window contains only the target kink. All accumulated lags passed to $Y$ lie in $[0.5,1]$, where the absolute smooth curvature is at most four. With absolute errors at most $\epsilon=10^{-6}$ in the four raw means, $|B-A|\le12\delta+4\epsilon/\delta<0.038$. Neighboring jump heights for shared, independently redrawn and always-switched clocks differ by $(\log2)/(5\sqrt2)>0.098$, so their error intervals are disjoint even with the uncertain origin.

<a id="jump-clock-two-leg-quantile-band"></a>

**If each leg’s rate distribution is known, how far can the response at the prime $2$ vary?** `MODEL` In the [single- and double-gate clock experiment](#jump-native-two-gate-clock-coupling), give the legs equal duration and use one common independent zero. Write $q(v)$ for the quantile of their common marginal law, $0<v<1$. For $L=\log2<t<\log3$, put $f(x)=\sinh((tx-L)_+)$. After subtracting the smooth background and dividing by $J=L/\sqrt2$, the prime contribution is $\mathbb E f((X_1+X_2)/2)$. Its sharp lower and upper bounds are, respectively,
$$
\int_0^1 f\!\left(\frac{q(v)+q(1-v)}2\right)dv,\qquad
\int_0^1 f(q(v))\,dv .
$$

`ARGUED` For $a\le b,\ c\le d$, convex increments increase with the starting point, so $f((a+c)/2)+f((b+d)/2)\ge f((a+d)/2)+f((b+c)/2)$. On a finite grid of equal quantile masses, a coupling with the required marginals is a convex combination of permutation couplings. Successive exchanges give the largest value for the same ordering and the smallest for the reverse ordering. Approximate the quantiles by step functions and pass to the limit using the Lipschitz bound for $f$ on this interval. This also covers atomic marginals. One coupling attains each endpoint at every delay simultaneously. At any fixed delay, mixtures of the two couplings attain every intermediate value.

Under uniform hemisphere area and the saturating three-event clock calibration, $X$ is uniform on $[0,1]$. Oppositely ordered quantiles then give effective rate $1/2$ and zero response throughout the first-prime window. The same ordering gives $[\cosh(t-L)-1]/t$. For independent legs the density of the effective rate at $s\ge1/2$ is $4(1-s)$. Integrating from $s=L/t$ to one gives $4[\sinh(t-L)-(t-L)]/t^2$. All three values are in the same prime-contribution units $J$. [Three arc preparations](#jump-clock-arc-mixture-moments)

<a id="jump-native-clock-crossing-bound"></a>

**When the prime responses of the single gate and the two-step gate nearly agree, how often can a fast clock switch to a slow one at the junction?** `MODEL` Use the [passive clock on the Dazhuang gate](#jump-native-two-gate-clock-coupling). Allow any joint law for two rates in $[0,1]$, with both marginals equal to the single-gate law. Share a zero independent of the full pair and use the unnormalized width-one trace. Measure the calibrated prime-$2$ contributions at $L<t<\log3$, where $L=\log2$. Let $d$ be the single-gate contribution minus the two-step contribution, divided by $J=L/\sqrt2$, and put $q=L/t$. For a pair of rates $(x,y)$ the difference is
$$
\frac{f(x)+f(y)}2-f\big((x+y)/2\big),\qquad f(x)=\sinh((tx-L)_+).
$$

`ARGUED` Fix a margin $g>0$. If the slower rate is at most $q-g$ and the faster at least $q+g$, the pair contributes at least $tg/2$. To see this, decompose $f$ as $t(x-q)_+$ plus a convex remainder. For $x\le q\le y$ the midpoint gap of the hinge is exactly $t\min(q-x,y-q)/2$. The probability of crossing the threshold with this margin is therefore at most $2d/(tg)$. For pairs already in the fast region, $\min(x,y)\ge q+g$ gives $f''\ge t^2\sinh(tg)$ throughout the interval. Subtract $t^2\sinh(tg)x^2/2$ from $f$ and apply midpoint convexity to obtain
$$
\mathbb E\!\left[(X_1-X_2)^2\mathbf1_{\{\min(X_1,X_2)\ge q+g\}}\right]\le
\frac{8d}{t^2\sinh(tg)} .
$$
For example, let $t=4L/3$ and $g=1/20$. An upper bound of $0.001$ on $d$ then puts the probability of one rate at most $0.70$ and the other at least $0.80$ below $0.044$. If both calibrated prime contributions simultaneously have absolute errors at most $\epsilon$, the observed normalized difference plus $2\epsilon/J$ is an upper bound on $d$.

<a id="jump-native-clock-cubic-equality"></a>

**Can the trace test whether both legs ran at the same rate before reaching the first prime kink?** `MODEL` In the [single- and double-gate clock experiment](#jump-native-two-gate-clock-coupling), let $X_1,X_2\in[0,1]$ have the same law as the single-gate rate $X$, with arbitrary coupling. Write $S=(X_1+X_2)/2$. Use the unnormalized width-one trace $Y$, with one independent zero shared by both legs. Compare the single-gate and two-step traces through $\mathbb E[Y(tX)-Y(tS)]$. In the [pre-prime logarithmic expansion](#jump-clock-law-local-logarithm), the coefficient of $t\log t$ vanishes because $\mathbb EX=\mathbb ES$. If $C$ denotes the coefficient of $t^3\log t$, then
$$
32C=\mathbb E\big[(X_1+X_2)(X_1-X_2)^2\big].
$$
Indeed $12C=\mathbb EX^3-\mathbb ES^3$, and the average of two cubes minus the cube of their average is $3(x+y)(x-y)^2/8$.

`ARGUED` Thus $C\ge0$, and $C=0$ precisely when the two leg rates agree almost surely. Since $X_1+X_2\ge|X_1-X_2|$, the mean absolute rate discrepancy satisfies $\mathbb E|X_1-X_2|\le(32C)^{1/3}$. Assigning equal probability to $(d,0)$ and $(0,d)$ attains equality for every $0<d\le1$. If both rates are at least $\eta>0$, the root-mean-square discrepancy is at most $\sqrt{16C/\eta}$. For equal marginal weights at $3/5,4/5$ and mismatch probability $r$, one gets $C=7r/4000$. These bounds start with a recovered logarithmic coefficient. Its extraction from finite delay readings requires a [six-point error estimate](#jump-six-delay-third-clock-moment).

<a id="jump-native-single-delay-clock-sharing"></a>

**Can a comparison at one delay test whether both legs kept the same rate?** `MODEL` Two applications of the Dazhuang gate $G$ and the single gate $D$ give the same endpoint on every spinor. Give the single gate duration $t$ and each leg duration $t/2$. Within a record, carry one signed zero ordinate independent of the rates through the entire route. The passive clock accumulates scalar phase. Let the direct rate $X$ have the same marginal law as each of $X_1,X_2\in[0,1]$, with arbitrary dependence between the legs. Put $S=(X_1+X_2)/2$. Compare the unnormalized population means by $\Delta(t)=\mathbb E Y(tX)-\mathbb E Y(tS)$, with $Y(s)=2\sum_{\gamma>0}\cos(\gamma s)/(1+\gamma^2)$ counting multiplicities. [Gate endpoints and clock composition](#jump-native-two-gate-clock-coupling)

`ARGUED` Fix $0<t\le 1/10$. For $0<s\le t$ the explicit formula before the first prime signal and $|Y(s)|<0.047$ give
$$
Y''(s)\ge m(t)=\frac{1}{2\sinh t}-2\cosh(t/2)-0.047>0 .
$$
Subtracting $m(t)s^2/2$ from $Y(s)$ leaves a convex function on $(0,t]$, extending by continuity to $[0,t]$. Compare its values at $tX_1,tX_2$ with its value at their midpoint and take expectations. This gives
$$
\Delta(t)\ge \frac{m(t)t^2}{8}\,\mathbb E (X_1-X_2)^2 .
$$
At this one delay, the exact means agree if and only if both legs have the same rate almost surely. At $t=1/10$, the coefficient of the mean square exceeds $0.0036777$. If each measured mean has absolute error at most $10^{-6}$ and both readings coincide, the root-mean-square rate difference is below $0.02332$. This precision refers to the two calibrated population means. A proper-time interpretation requires a physical calibration between the clock and the worldline. [Explicit formula before the first prime signal](#jump-clock-law-local-logarithm)

<a id="jump-clock-local-entropy-of-legs"></a>

**How much rate mismatch is visible in the slope at zero delay?** `MODEL` In the passive clock experiment with two equal durations, the direct rate $X$ has the same law as each leg rate $X_1,X_2\in[0,1]$. A record draws one signed ordinate from the centered width-one spectral law independently of the entire rate pair and keeps that ordinate throughout. Write $S=(X_1+X_2)/2$ and compare the unnormalized full-spectrum means by $\Delta(t)=\mathbb E[Y(tX)-Y(tS)]$. Let $h(x)=x\log x$ with $h(0)=0$. Since $\mathbb E X=\mathbb E S$, the common $t\log t$ terms and the linear terms from the analytic part cancel. The remaining right slope is
$$
\Gamma=\lim_{t\downarrow0}\frac{\Delta(t)}t
=\frac12\mathbb E\!\left[\frac{h(X_1)+h(X_2)}2-h(S)\right].
$$
For $0<t\le1/2$, the second derivative of $Y(s)-h(s)/2$ is bounded in magnitude by $3$ on $(0,t]$. Bounding its midpoint difference by the quadratic remainder gives $|\Delta(t)/t-\Gamma|\le 3t\,\mathbb E(X_1-X_2)^2/8$, including stopped clocks. [Short-delay logarithmic expansion](#jump-clock-law-local-logarithm) · [Curvature bound](#jump-mean-clock-three-samples)

`ARGUED` Put $\mu=\mathbb E S>0$, $d=\mathbb E|X_1-X_2|$ and $f(u)=[(1+u)\log(1+u)+(1-u)\log(1-u)]/2$, taking continuous endpoint values. Set $u=|X_1-X_2|/(2S)$ for $S>0$ and zero otherwise. Substitution for each pair gives $2\Gamma=\mathbb E[Sf(u)]$. Weighting the pairs by $S/\mu$ gives $u$ mean $d/(2\mu)$. Convexity and $f''(u)=1/(1-u^2)\ge1$ yield
$$
\Gamma\ge\frac{\mu}{2}f\!\left(\frac d{2\mu}\right)\ge\frac{d^2}{16\mu}.
$$
Every feasible $d$ satisfies $d\le2\min(\mu,1-\mu)$. Swapping the two fixed rates $\mu\pm d/2$ with equal probabilities attains the first bound throughout that range when only $\mu$ and $d$ are fixed. If $\mu=0$, both rates vanish.

The slope also has an interpretation by sampling ordered rate pairs. With the weighted pair law above, label the first leg with probability $X_1/(2S)$ and the second otherwise. Each label has marginal probability $1/2$. Given the ordered pair, the relative entropy of the label distribution with respect to the uniform law is $f(u)$. The mutual information between the ordered pair and the label is therefore $2\Gamma/\mu$ in nats. The label belongs to this auxiliary randomized sampling rule. Measuring the information requires implementing the rule and recording its output.

<a id="jump-clock-finite-catalogue-curvature"></a>

**Can a finite zero catalogue reverse the sign of the same clock comparison?** `MODEL` In the equal-duration experiment, each leg rate $X_1,X_2\in[0,1]$ has the law of the direct rate $X$, and $S=(X_1+X_2)/2$. A record keeps one independent zero ordinate throughout. Suppose the catalogue contains every $0<\gamma\le H$ with multiplicity and is nonempty. Truncate the full sum directly, writing $Y_H(s)=\sum_{0<\gamma\le H}2\cos(\gamma s)/(1+\gamma^2)$. Compare $\Delta_H(t)=\mathbb E[Y_H(tX)-Y_H(tS)]$. For $0<t<\pi/(2H)$ each active cosine is strictly concave on $[0,t]$. Whenever the rates differ with positive probability, $\Delta_H(t)<0$. [Two-leg clock composition](#jump-native-two-gate-clock-coupling)

`ARGUED` Take $(0,1)$ and $(1,0)$ with equal probabilities, giving $S=1/2$. At fixed $H$, termwise expansion gives $\Delta_H(t)=-M_{2,H}t^2/8+O_H(t^4)$ with $M_{2,H}=\sum_{0<\gamma\le H}2\gamma^2/(1+\gamma^2)>0$. For the full spectrum, insert the local expansion $Y(s)=A(s)+\tfrac12\sinh(s)\log s$ into $[Y(0)+Y(t)]/2-Y(t/2)$ to obtain $\lim_{t\downarrow0}\Delta(t)/t=(\log2)/4$. For $\Delta_H(t)/t$, shrinking the delay first and then increasing the catalogue gives limit zero. Reversing the order gives $(\log2)/4$. [Full-spectrum expansion near zero delay](#jump-clock-law-local-logarithm)

One finite setting admits a certified sign. Put $s_H=H+1/2$ and $U(H)=1/s_H+1/(s_H-1)+\tfrac12\log(s_H/(2\pi))$. Each unnormalized mean has tail error at most $2U(H)/H$, so the difference has error at most $4U(H)/H$. At $H=10^4$ and $t=1/10$ this is below $0.001475$. For the alternating clocks above the explicit formula gives $Y''>2.942$ on $(0,1/10]$, hence $\Delta(t)>2.942t^2/8>0.003677$. The finite catalogue therefore gives $\Delta_H(t)>0.00220$. When sampling only retained ordinates, multiply the conditional cosine mean by the retained total weight before applying this estimate. [Spectral tail estimate](#jump-observer-clock-spectral-sampling)

<a id="jump-clock-integrated-memory-partitions"></a>

**How much drift en route can a finite memory window miss when every path arrives on schedule?** `MODEL` Let $v(u)\in[0,1]$ be the rate on a random path at normalized master time $u\in[0,1]$, jointly measurable in path and time. Write $Q(a)=\int_0^a v(u)\,du$ and $S=Q(1)$. A reference experiment draws a path from the same population, reads the mean rate of the memory window containing an independent uniform time $U$, and holds that rate for the entire run. Denote this window average on the level-$n$ dyadic grid obtained by successively halving every cell by $V_n$, and the instantaneous reading by $V=v(U)$. The moving clock instead accumulates the integrated rate $S$. Both experiments draw an ordinate from the centered width-one spectral law independently of the path and hold it fixed within a record. [Two-leg timing experiment](#jump-native-two-gate-clock-coupling)

`ARGUED` Fix $t=1/10$. Put $D_n=\mathbb E[Y(tV_n)-Y(tS)]$ and $D_\infty=\mathbb E[Y(tV)-Y(tS)]$. The explicit formula gives $Y''\ge m=2.942$ on $(0,t]$ for the unnormalized readout. The average in a parent window is the midpoint of its two child averages, hence $0=D_0\le D_1\le\cdots$. Along almost every path the dyadic averages converge to the instantaneous rate at almost every time. Boundedness and continuity of $Y$ give $D_n\uparrow D_\infty$. Applying Jensen's inequality within each window to the convex function $Y(s)-ms^2/2$ yields
$$
D_\infty-D_n\ge\frac{mt^2}{2}\,\mathbb E(V-V_n)^2.
$$
Consequently $D_\infty=0$ precisely when almost every path keeps its own constant rate almost everywhere in time. At any fixed resolution a path can use rate $0$ on the first half of each cell and $1$ on the second. Then $D_n=0$, and the next refinement detects the variation.

The accumulated clock obeys
$$
|Q(a)-aS|^2\le a(1-a)\int_0^1(v(u)-S)^2\,du,\qquad
\mathbb E\sup_{0\le a\le1}|Q(a)-aS|^2\le\frac{D_\infty}{2mt^2}.
$$
For the first inequality apply Cauchy–Schwarz to $\mathbf1_{[0,a]}-a$ and $v-S$. Rates $0,1$ on successive half intervals attain equality at $a=1/2$. The second bound uses $a(1-a)\le1/4$ and the window variance bound at $n=0$. Let $b=2^{-n}$ be the cell width and $Q_n$ the linear interpolant at its endpoints. At relative cell position $z$, the difference $Q-Q_n$ equals $bz(1-z)$ times the difference between the mean rates in the two subintervals. Thus $|Q-Q_n|\le b/4$. Applying the preceding bound to the cell averages and using the triangle inequality gives $(\mathbb E\sup_a|Q(a)-aS|^2)^{1/2}\le\sqrt{D_n/(2mt^2)}+b/4$. The zero-to-one switch in every cell attains the $b/4$ term when $D_n=0$. [Explicit formula before the first prime](#jump-clock-law-local-logarithm)

<a id="jump-clock-two-rate-single-zero-switch"></a>

**Can one coherent detection reveal a rate switch when only two rates are allowed?** `MODEL` In the equal-duration passive clock experiment the rates take two known values $x<y$. Put $d=y-x$ and $S=(X_1+X_2)/2$. Select a calibrated pair of zero ordinates $\pm g$, keeping the same signed ordinate through both legs and in a reference arm running at rate $x$. A balanced recombiner reads their relative phase. One port has probability $p=(1-\cos[gt(S-x)])/2$. This assumes coherent arms, unit visibility and a calibrated zero phase at the port. Both ordinate signs give the same probability. [Clock composition and zero preparation](#jump-native-two-gate-clock-coupling)

`ARGUED` Set $gt=2\pi/d$. A matched pair has $S=x$ or $y$ and gives zero probability at this port. A mismatched pair has $S=(x+y)/2$ and gives probability one. Thus the binary outcome records the switch on each trial, for any joint law of the two rates. The direct gate also gives zero counts at this port even when its rate is redrawn from the two values on every trial. For the rational arc rates $4/5,3/5$ at $\nu=1/3,1/2$, the setting is $gt=10\pi$.

Allow an error $|\delta|\le\eta$ in the realized gain-delay product, tracked by the reference arm. The phase error is at most $d\eta$. If $d\eta\le\pi$, the misclassification probability on each trial is at most $\sin^2(d\eta/2)$. For the rational pair above and $\eta=0.1$, this is below $10^{-4}$. Suppose the port records zero events in $300$ independent, identically prepared trials. Using the zero-count probability $(1-p)^{300}$ gives a one-sided $95\%$ confidence upper limit on the switch fraction of $1-0.05^{1/300}+10^{-4}<0.01004$. The experiment selects the same ordinate pair so that this gain calibration applies to every record.

<a id="jump-clock-parity-without-reference"></a>

**Which two-rate clocks admit a deterministic switch reading when the ordinate sign is unrecorded and the reference cannot track it?** `MODEL` The equal-duration legs have known possible rates $0\le x<y\le1$. Each record keeps one ordinate, with equally probable signs. Write $d=y-x$ and $\theta=gt>0$, where $g$ is the selected height. A balanced recombiner with no sign tag gives cosine readout $\cos(\theta z)$ at rate $z$. An additional common instrument phase $\beta$ multiplies this reading by $\cos\beta$ after averaging over signs. Require both matched records ($z=x,y$) to reach one port with certainty and switched records ($z=(x+y)/2$) to reach the other. [Equal-duration experiment](#jump-native-two-gate-clock-coupling)

`ARGUED` Set the instrument phase to zero. Both endpoints require $\theta x=\pi a,\ \theta y=\pi b$ for integers $a,b$ of the same parity. The midpoint reaches the other port precisely when $b-a=2k$ with $k$ a positive odd integer. The permitted settings are therefore exactly
$$
\theta=\frac{2\pi k}{d},\qquad k\ {\rm odd},\qquad 2k\,\frac{x}{d}\in\mathbb Z .
$$
If $x/d=p/q$ in lowest terms, the divisibility condition is $q\mid 2k$. An odd solution exists precisely when $4\nmid q$, in which case the smallest $k$ is $q/\gcd(q,2)$. An irrational ratio never attains a deterministic reading at any finite setting. For $x=3/5,y=4/5$ the ratio is $3$ and $\theta=10\pi$ suffices. For $x=1/10,y=1/2$, the ratio is $1/4$. Every candidate setting with odd $k$ makes all three cosines zero, giving equal probabilities at both ports. A reference arm that physically accumulates phase $\pm\theta x$ from the same signed ordinate reads $\cos[\theta(z-x)]$, restoring discrimination at $k=1$ for every two-rate pair. The condition therefore specifies which phase reference an observer needs for this readout.

<a id="jump-clock-reference-marginal-error"></a>

**How much can a change in reference preparation affect the test for equal leg rates?** `MODEL` Each leg takes half the master duration and has a rate in $[0,1]$. Let $R$ select the rate of one leg uniformly and put $S=(X_1+X_2)/2$. The direct route draws $X$ from a separate law $P$. Suppose calibration bounds the first Wasserstein distance between $P$ and the law $Q$ of $R$ by $\epsilon\le1$. Thus the laws can be coupled with mean absolute rate difference at most $\epsilon$. Each record retains one independent signed ordinate throughout. Fix $t=1/10$. The measured comparison is $D=\mathbb E[Y(tX)-Y(tS)]$, and the ideal random-leg reference would give $J=\mathbb E[Y(tR)-Y(tS)]$. [Short-delay curvature and monotonicity of the spectral readout](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)

`ARGUED` Write $\omega_t(u)=Y(0)-Y(tu)$. On $[0,t]$ the function $Y$ decreases and is convex. Its largest drop across an interval of length $tu$ starts at zero, so $|Y(tx)-Y(ty)|\le\omega_t(|x-y|)$. Since $\omega_t$ increases and is concave, apply Jensen's inequality to the chosen coupling to obtain $|D-J|\le\omega_t(\epsilon)$. The pair $P=\delta_0,\ Q=\delta_\epsilon$ attains this error. If the estimate $\widehat D$ of the difference has absolute error at most $e$, the curvature bound $Y''\ge m=2.942$ gives
$$
\mathbb E (X_1-X_2)^2\le\frac8{mt^2}\,[\widehat D+e+\omega_t(\epsilon)] .
$$

The short-delay expansion gives $\omega_t(\epsilon)=(t\epsilon/2)\log(1/\epsilon)+O_t(\epsilon)$. Even matching the two mean rates allows an error of this order. Take $P=(\delta_0+\delta_1)/2$ and $Q=(\delta_\epsilon+\delta_{1-\epsilon})/2$ with $0<\epsilon<1/2$. The increasing coupling gives $W_1=\epsilon$ and both means equal $1/2$. The half of the mass near zero contributes $(t\epsilon/4)\log(1/\epsilon)+O_t(\epsilon)$ to the readout discrepancy. The half near unit rate contributes $O_t(\epsilon)$. If both preparations have a common positive rate floor $a$, then $Y'$ is bounded on $[ta,t]$ and the readout error is at most $t\sup_{[ta,t]}|Y'|\,\epsilon$. [Logarithmic term at zero delay](#jump-clock-law-local-logarithm)

<a id="jump-clock-switch-absolute-calibration"></a>

**For arcs at parameters $1/3$ and $1/2$, can one short-delay comparison estimate the fraction that switched layers?** `MODEL` The rates are $4/5$ and $3/5$. The two legs run for $t/2$ each with the same independent ordinate, and $r=\Pr(X_1\ne X_2)$. Since each leg has the direct rate law, the two switching directions have probability $r/2$ apiece. At total delay $t=1/10$, the direct unnormalized full-spectrum mean minus the two-leg mean is exactly $rK$, with
$$
K=\tfrac12[Y(0.06)+Y(0.08)]-Y(0.07).
$$
Matched records cancel term by term. Both switching directions run at effective rate $7/10$. [Passive clock on the Dazhuang gate](#jump-native-two-gate-clock-coupling)

`ARGUED` Put $a=0.06,b=0.08$ and $w(s)=\min(s-a,b-s)/2$. Two integrations give $K=\int_a^b w(s)Y''(s)\,ds$, with $\int_a^b w=1/20000$. The explicit formula gives $Y''=Y+A$, where $|Y|<0.047$ and $A(s)=e^{s/2}/(2\sinh s)-2\cosh(s/2)$. The first term has logarithmic derivative $1/2-\coth s<0$, so $A$ decreases. [Explicit formula before the first prime signal](#jump-clock-law-local-logarithm)

`CERT` Divide $[a,b]$ into $1000$ equal cells. On each cell $[l,h]$ multiply its weight $(h-l)(w(l)+w(h))/2$ by $A(h)$ for a lower sum and by $A(l)$ for an upper sum. Rounding outwards gives respective bounds $0.0002706740$ and $0.0002707772$ on $\int wA$. For reproduction, sum the degree-twelve Taylor polynomial of $e^z$, bound its positive-argument remainder by $z^{13}/[13!(1-z/14)]$, and use reciprocals for negative exponents. Allowing $0.047/20000$ for the integral of $Y$ yields
$$
0.00026832<K<0.00027313.
$$
For example, if each route mean has absolute error at most $10^{-6}$ and the measured difference is $0.000135$, then $0.486<r<0.511$. This interval includes the errors in both measured means and in the full-spectrum calibration.

### Open arcs, sliding time windows and marked cuts {#jump-clock-open-arcs-and-windows}

<a id="jump-clock-open-arc-random-cut"></a>

**How can one test accumulated timing error on an open arc from the past pole to the future pole?** `MODEL` On a path let $v(u)\in[0,1]$ be the rate at normalized master time $0\le u\le1$. Write $Q(a)=\int_0^a v(u)\,du$ and $S=Q(1)$. A clock holding the path's mean rate and the clock following the path both read $S$ on arrival. Their discrepancy en route is $F(a)=Q(a)-aS$. Independently of the path, draw one cut with density $6a(1-a)$. With probability $a$ read the first leg's average $Q(a)/a$, otherwise read the second leg's average $[S-Q(a)]/(1-a)$. Denote the selected rate by $R$. The experimenter randomizes the choice. Subtracting cumulative readings at segment endpoints gives the segment means after division by their durations.

`ARGUED` Conditional on the path and cut, $R$ has mean $S$. Its possible deviations are $F(a)/a$ and $-F(a)/(1-a)$, with conditional variance $F(a)^2/[a(1-a)]$. Integration against the cut density gives the exact identity
$$
\mathbb E(R-S)^2=6\,\mathbb E\int_0^1 |Q(a)-aS|^2\,da .
$$
Hold the selected rate throughout a probe or probe the whole-path mean rate for the same delay. Each record independently samples a signed ordinate from the complete width-one spectral law. At $t=1/10$ the difference of unnormalized population readings $D=\mathbb E[Y(tR)-Y(tS)]$ satisfies $D\ge3mt^2\,\mathbb E\int_0^1|F(a)|^2da$, where $m=2.942$ bounds $Y''$ below. Thus $D=0$ precisely when almost every path keeps its own constant rate almost everywhere. Indeed $F$ is absolutely continuous and $F'=v-S$ almost everywhere. [Spectral curvature and clock preparation](#jump-native-single-delay-clock-sharing)

For instance, take arc parameter $\nu=1/3$ in the first half and $\nu=1/2$ in the second. The rates are $4/5,3/5$, giving $S=7/10$ and $F(a)=\min(a,1-a)/10$. Then $\int F^2=1/1200$ and the selected segment rate has mean-square discrepancy $1/200$. In this model the accumulated clocks differ by $1/20$ at the equator and agree at the endpoint.

<a id="jump-clock-moving-window-blindness"></a>

**Does sliding the start of a memory window reveal every variation missed by a fixed cut?** `MODEL` Suppose the same path repeats exactly with master period one and rate $v(u)\in[0,1]$. Repetition is a separate preparation assumption. The whole-period average is $S=\int_0^1 v$. Starting at a time $U$ chosen uniformly and independently of the path, read the mean $R_h=h^{-1}\int_U^{U+h}v(u)\,du$ over width $h\in(0,1)$, continuing into the next period if necessary. The reference holds that measured rate throughout its run. The moving clock accumulates a full period. Each preparation independently samples a signed ordinate from the centered width-one full spectrum and keeps it throughout the record. Compare the unnormalized population means by $D_h=\mathbb E[Y(tR_h)-Y(tS)]$ at $t=1/10$. [One-delay readout](#jump-native-single-delay-clock-sharing)

`ARGUED` On each path $\mathbb E_U R_h=S$. Write $\widehat v_k=\int_0^1 v(u)e^{-2\pi iku}\,du$ and $\operatorname{sinc}(z)=\sin(z)/z$. Integrating each Fourier mode over the window, then using Parseval's identity and the curvature bound $m=2.942$, gives
$$
D_h\ge\frac{mt^2}{2}\,\mathbb E\sum_{k\ne0}|\widehat v_k|^2\operatorname{sinc}^2(\pi kh).
$$
The exact gap vanishes precisely when almost every path has all its nonconstant Fourier modes supported on $kh\in\mathbb Z$, since then its window average equals $S$ almost everywhere. Width $h=p/q$ in lowest terms misses all multiples of $q$. For any finite family of rational widths the least common multiple of the denominators still gives an invisible harmonic. An exact reading at one irrational width determines whether the rate is constant along almost every path.

For example, $v(u)=[1+\cos(12\pi u)]/2$ evades every translated window of widths $1/2$ and $1/3$. Precision matters even at an irrational width. The rates $v_k(u)=[1+\cos(2\pi ku)]/2$ all have variance $1/8$, but their means over every fixed positive width converge uniformly to $1/2$ as $k\to\infty$, so $D_h\to0$. Both the width and the measurement error enter a quantitative test for rate variation.

<a id="ou-rational-clock-window-powers"></a>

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

<a id="ou-clock-bispectrum-reconstruction"></a>

**How can three readings recover a periodic clock rate when the starting time is unlabelled?** `MODEL` Repeat a single deterministic real rate $v(u)$ of period one and known mean $S$. Suppose the positive frequencies of $v-S$ are $1,\ldots,N$, with all coefficients $c_k$ nonzero. Their magnitudes come from the [rational-window power measurements](#ou-rational-clock-window-powers). Use a finite window $h=1/(2N)$ and write $w(u)=h^{-1}\int_u^{u+h}v(x)\,dx-S$. Its Fourier coefficients are $b_k=c_ke^{\pi ikh}\operatorname{sinc}(\pi kh)$, where $\operatorname{sinc}x=\sin(x)/x$. The amplitude factor is at least $2/\pi$ throughout the band. Each joint record reads three windows at directed delays $0,s,t$ from the same uniformly drawn start $U$. The absolute starting time may be discarded.

`ARGUED` Set $q=3N+1$. Measure $C(s,t)=\mathbb E_U[w(U)w(U+s)w(U+t)]$ at $s=m/q,\ t=n/q$ for $0\le m,n<q$. Even the start average has an exact grid implementation. Sample $U$ uniformly on the $q$ grid points relative to any unknown origin. The product has harmonics of order at most $3N$ in $U$, so this average equals the integral over a period. Let $B_{kl}$ be the normalized two-dimensional discrete Fourier coefficient of $C$ on the lag grid, using a negative exponential. Expanding the three factors and averaging gives $B_{kl}=b_kb_l\overline{b_{k+l}}$ for $k,l>0$ and $k+l\le N$. This bispectrum retains the three-time phase information.

Translate the origin so that $b_1$ is positive real. For $\theta_k=\arg b_k$, the entries $B_{1,k}$ alone give $\theta_{k+1}=\theta_k-\arg B_{1,k}\pmod{2\pi}$. The known magnitudes and window factors then recover $c_k$, determining $v$ up to a single translation. If every estimated grid moment has absolute error at most $\delta$, normalization bounds the error of every $B_{1,k}$ by $\delta$ as well. For $N\ge2$ let $\rho=\min_{1\le k<N}|b_1b_kb_{k+1}|>\delta$. A disk of radius $\delta$ around a true entry subtends a half-angle of at most $\arcsin(\delta/\rho)$ at the origin. In the same choice of origin the circular error in phase $j$ is at most $(j-1)\arcsin(\delta/\rho)$ radians. This error budget applies to estimated third moments. [Bendory et al., bispectrum inversion by frequency marching](https://doi.org/10.1109/TSP.2017.2775591)

A missing coefficient can remove every triple linking the phases on either side. Take $v_\phi(u)=1/2+a\cos(2\pi u)+a\cos(6\pi u+\phi)$ with $0<a\le1/4$. Its centred frequencies are odd, so no three signed frequencies sum to zero. All centred third correlations vanish, and the powers are independent of $\phi$. The fundamental phase is fixed, so distinct $\phi$ modulo $2\pi$ give different translation classes. A mixture of curves yields their average bispectrum. Recovering an individual curve requires repeated measurements of that curve.

<a id="jump-clock-random-width-excursion"></a>

**Can randomized widths expose drift anywhere along a repeated path?** `MODEL` Fix a path repeating every unit of master time, with rate $v\in[0,1]$ and mean $S$. Put $F(u)=\int_0^u(v-S)$ and extend it periodically. Choose a uniform start $U$ independently of the path and independently draw width $H\in(0,1)$ with density $3h^2$. Let $R$ be the mean rate in that window. Each path gives $\mathbb E(R\mid v)=S$ and
$$
\mathbb E[(R-S)^2\mid v]
=3\int_0^1\!\int_0^1 |F(u+h)-F(u)|^2\,du\,dh
=6V,\qquad V=\int_0^1(F-\bar F)^2\,du,\quad\bar F=\int_0^1F\,du .
$$
The width density cancels the squared denominator from averaging over the window. Integration over a full period gives the second equality. The period and held-window experiments use the same population of profiles and probe duration. Each record independently samples a signed ordinate from the centered width-one full spectrum and holds it fixed. At $t=1/10$ the gap in the unnormalized readings satisfies $D=\mathbb E[Y(tR)-Y(tS)]\ge3mt^2\,\mathbb E V$ with $m=2.942$. It vanishes precisely when almost every path keeps a constant rate almost everywhere. [One-delay strong convexity bound](#jump-native-single-delay-clock-sharing)

`ARGUED` Write $B=\max F-\min F$. For $0<S<1$, the derivative of $F$ lies between $-S$ and $1-S$. On the way from the minimum to the maximum, the time spent crossing a height interval is at least its width divided by $1-S$. The return journey adds at least its width divided by $S$. Backtracking is allowed. Integrate a nonnegative continuous weight $w(F)$ against $F'\le1-S$ on the outward arc and against $-F'\le S$ on the return. Taking $w(y)=(y-\bar F)^2$ gives
$$
V\ge\frac{1}{S(1-S)}\int_{\min F}^{\max F}(y-\bar F)^2\,dy
\ge\frac{B^3}{12S(1-S)} .
$$
The weight $w=1$ gives the feasible range $B\le S(1-S)$. Throughout this range the variance bound is attained by climbing and descending at the maximal slopes and spending the remaining time at the midpoint height. For $S=0$ or $1$ the rate is constant. Combining the bounds gives $\mathbb E B^3\le D/(mt^2)$. The excursion $B$ is the largest relative drift between any two points on the path and is independent of the observer's clock origin.

<a id="jump-clock-full-spectrum-peak-exposure"></a>

**Does the zero catalogue change the number of random cuts needed to detect a small timing excursion?** `MODEL` A repeatable path has whole-path mean rate $0<S<1$, $F(u)=\int_0^u(v-S)$, $0\le v\le1$, and peak $\max |F|\ge A>0$. Independently choose a uniform cut on each trial. Two arms use the same signed ordinate to compare the accumulated clock with its mean-rate reference. Assume coherent arms, unit visibility and a calibrated zero phase. Draw each signed ordinate with probability $[(1+\gamma^2)Y(0)]^{-1}$ from the full catalogue, counting multiplicity. Fix the exposure at $t=1/10$. The relative phase is $t\gamma F(u)$. Averaging over this preparation gives dark-port probability $[Y(0)-Y(tF(u))]/[2Y(0)]$.

`ARGUED` Write $c=S(1-S)$. Reaching a peak and returning to zero takes at least $1/c$ units of time per unit of height traversed in both directions together. Weight this passage by the nonnegative even port probability. For $0<A\le c$ the minimum single-record detection probability is
$$
p_\infty(A)=\frac{1}{2Y(0)c}\int_0^A [Y(0)-Y(tx)]\,dx
=\frac{t}{8Y(0)c} A^2\log(1/A)+O_{t,S}(A^2).
$$
Using rate $1$ and then $0$ to reach height $A$ and return as fast as possible, and spending the remaining time at $F=0$, attains the bound. The asymptotic uses $Y(s)=H(s)+\frac12\sinh(s)\log s$ with $H$ analytic at zero. [Local expansion of the full spectral trace](#jump-clock-law-local-logarithm)

For a fixed finite catalogue, normalize by the retained mass and denote its second moment by $M_2=\mathbb E\gamma^2>0$. The same cut and path optimization give $p_{\rm fin}(A)=t^2 M_2 A^3/(12c)+O(A^5)$. To detect at least one event on the worst admissible path with miss probability at most $\alpha\in(0,1)$ requires $\lceil\log\alpha/\log(1-p)\rceil$ independent records. With $S,t,\alpha$ fixed, the full spectrum takes $\Theta(A^{-2}/\log(1/A))$ records, and a fixed finite catalogue takes $\Theta(A^{-3})$. These counts refer to ideal detections. The instrument cost of preparing unbounded ordinates requires a separate specification.

<a id="jump-clock-cut-ordinate-maximal-drift"></a>

**Two clocks agree on arrival but once differed by $A$. What is the least chance a random inspection detects it?** `MODEL` Fix a path with rate $v\in[0,1]$ and whole-path mean $0<S=\int_0^1v<1$. At an independent uniform cut $u$, compare the accumulated clock with a reference calibrated to the same path's mean. Put $F(u)=\int_0^u(v-S)$ and $A=\max|F|$. Both arms use the same signed ordinate. After subtracting the common phase, an ideal balanced interferometer gives conditional dark-port probability $\sin^2(\theta F(u)/2)$, where $\theta$ is the selected absolute ordinate times the calibrated gain and exposure. This requires coherent arms, known $S$ and unit visibility. Reading the output at the endpoint requires preserving the relative phase after the cut. [Accumulated timing on the path](#jump-clock-integrated-memory-partitions)

`ARGUED` Write $c=S(1-S)$. Then $A\le c$. For a positive peak $A$, the slope bounds $F'\le1-S$ and $-F'\le S$ require at least $A/(1-S)$ to reach it and $A/S$ to return to zero. A negative peak exchanges the two durations. Integrating a nonnegative continuous weight $w(F)$ against these slope bounds shows that its time integral on the two sides of a positive peak is at least $\int_0^A w(z)\,dz/c$, even with backtracking. At a negative peak the corresponding weight is $w(-z)$. The even weight $w(z)=\sin^2(\theta z/2)$ therefore gives the exact least dark-port probability
$$
p_{\min}(\theta,A,S)=\frac{A-\sin(\theta A)/\theta}{2S(1-S)} .
$$
This holds for every positive $\theta$. It is attained by using rate $1$ for duration $A/(1-S)$, rate $0$ for $A/S$, and rate $S$ for the remaining time. The rates are model parameters. A timelike relativistic clock approximates rate zero in the light-speed limit.

At $\theta=4\pi$, the conditional port probability increases from zero to one over $0\le |F|\le1/4$. Opposite signs of the drift have the same reading. Suppose the same path is reproducible and has peak drift at least $A$. With independent cuts and detections, the probability of zero counts in $N$ records is at most $[1-p_{\min}(\theta,A,S)]^N$. Intermediate readings thus give a quantitative comparison between clocks that agree at the endpoints.

<a id="jump-clock-minimum-phase-exposure"></a>

**If the observer can change the phase gain on every trial, what is the least total cost of detecting peak timing drift?** `MODEL` On a reproducible path fix the whole-path mean rate $0<S<1$, write $c=S(1-S)$, and suppose the maximum accumulated timing discrepancy is at least $0<A\le c$. Each record selects a gain $\theta>0$ before drawing its independent uniform cut $u$. The dark-port probability is $\sin^2(\theta F(u)/2)$, where $F(u)=\int_0^u(v-S)$. Assign cost $\theta$ to that record and accumulate cost until the first dark count. This resource model describes an ideal apparatus with adjustable exposure or reference gain.

`ARGUED` A triangular discrepancy of height $A$ climbs and returns at the maximal allowed speeds, then stays at zero. The same path minimizes the click probability for every $\theta$, giving $p_{\min}=A[1-\sin(\theta A)/(\theta A)]/(2c)$. With $z=\theta A$,
$$
\frac{p_{\min}}{\theta}=\frac{A^2}{2c}\frac{z-\sin z}{z^2}\le\frac{A^2}{2\pi c}.
$$
The last fraction has its unique global maximum at $z=\pi$. The derivative has numerator $2\sin z-z(1+\cos z)$, positive on $(0,\pi)$ by $\tan(z/2)>z/2$, and negative on $(\pi,2\pi)$. For $z\ge2\pi$, use $(z+1)/z^2<1/\pi$. The fixed setting $\theta=\pi/A$ therefore needs at most $2c/A$ independent trials on average for the first click, and its worst-case expected total cost is $2\pi c/A^2$.

The same triangular path gives a lower bound for adaptive choices. Conditional on the history before trial $j$, its success probability satisfies $p_j\le\theta_j A^2/(2\pi c)$. For a strategy whose first click time $T$ is almost surely finite, $\mathbb E\sum_{j=1}^T p_j=1$, since the expectations sum the probabilities of first success on each trial. Hence $\mathbb E\sum_{j=1}^T\theta_j\ge2\pi c/A^2$. For example, at $S=1/2,A=1/20$ the optimum gain is $20\pi$, the worst single-record success probability is $1/10$, and the expected total cost is $200\pi$. These figures count gain selected before the cut. Fixed overheads per detection depend on the instrument.

<a id="jump-clock-fraction-of-full-peak-signal"></a>

**How high must the catalogue reach to retain a fixed fraction of the signal from peak drift $A$?** `MODEL` Fix the exposure $t=1/10$ and put $w=tA$, $c=S(1-S)>0$. In the uniform-cut coherent dark-port experiment draw only ordinates $0<|\gamma|\le H$, normalizing by the retained mass $Z_H=2\sum_{0<\gamma\le H}(1+\gamma^2)^{-1}$ and counting multiplicities. The two arms share the draw. Among paths with peak at least $A$, the fastest possible climb and return gives the weakest signal. Integrating each frequency's port probability over that triangular discrepancy yields
$$
p_H(A)=\frac{A}{2cZ_H}\sum_{0<\gamma\le H}\frac{2[1-\operatorname{sinc}(w\gamma)]}{1+\gamma^2},
\qquad \operatorname{sinc}(x)=\sin(x)/x .
$$

`ARGUED` As $A\downarrow0$, choose $H=L/w$ with fixed $L>0$, and denote the full catalogue's weakest signal by $p_\infty(A)$. The retained fraction tends to
$$
\frac{p_H(A)}{p_\infty(A)}\longrightarrow
\Phi(L)=\frac4\pi\int_0^L\frac{1-\operatorname{sinc}u}{u^2}\,du .
$$
Indeed the positive-ordinate count $N(T)=T[\log(T/(2\pi))-1]/(2\pi)+O(\log T)$ gives weak convergence of $w\,dN(u/w)/\log(1/w)$ to $du/(2\pi)$ on fixed positive intervals. Near zero the factor $[1-\operatorname{sinc}u]/(u^2+w^2)$ is uniformly bounded and the limiting upper mass of $[0,\delta]$ is $O(\delta)$. Also $Z_H\to Y(0)$. This gives the integral with finite upper limit. For the full coefficient one can use $\operatorname{sinc}u=\int_0^1\cos(ru)\,dr$ and $\int_0^\infty(1-\cos v)v^{-2}dv=\pi/2$ to check that the full integral is $\pi/4$. The fraction increases strictly from zero to one as $L$ increases, with $\Phi(L)=2L/(3\pi)+O(L^3)$ near zero. For example $0.5523<\Phi(3)<0.5525$ and $0.9025<\Phi(13)<0.9027$. These are limiting fractions. To reproduce them, integrate the power series for $1-\operatorname{sinc}u$ after division by $u^2$. Sum $(-1)^{j+1}L^{2j-1}/[(2j-1)(2j+1)!]$ from $j=1$ to $50$, bound the remainder by the first omitted term and multiply by $4/\pi$. [Frozen critical-line input and zero spectrum](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

Under an instrument cost of $t|\gamma|$ per record, partial summation against the zero count gives $\mathbb E_H[t|\gamma|]\sim t(\log H)^2/[2\pi Y(0)]$. Each record independently redraws its ordinate and cut. The next cost is incurred when earlier records have produced no click, giving worst expected total cost $\mathbb E_H[t|\gamma|]/p_H(A)$ until the first click. This is asymptotic to $[4c/(\pi\Phi(L))]A^{-2}\log(1/A)$. Under this cost model the untruncated width-one law already has infinite expected cost for a single record. Both the signal fraction and the cost refer to the specified spectral preparation.

<a id="jump-clock-optimal-fixed-cuts"></a>

**Once the initial and final poles are marked, how many more marks guarantee sensitivity to a peak drift $A$?** `MODEL` Fix a repeatable open arc with mean rate $0<S<1$. Set $c=S(1-S)$ and $F(u)=\int_0^u(v-S)$, with $0\le v\le1$. Both endpoints have $F=0$. Read the accumulated clock discrepancy at $n$ marked interior times. First consider exact readings, then finite sampling at a phase port.

`ARGUED` Suppose $|F|\le\delta$ at every mark and endpoint. On a gap of width $b$, the upper discrepancy at distance $x$ from the left endpoint is at most $\delta+\min((1-S)x,S(b-x))$. For negative drift exchange $S$ and $1-S$. Thus $|F|\le\delta+cb$ throughout the gap. In particular, when every mark reads zero and the longest gap has width $b_{\max}$, a peak of height $cb_{\max}$ can still occur. On that gap alone take rate $1$ for time $Sb_{\max}$ and rate $0$ for time $(1-S)b_{\max}$, using rate $S$ elsewhere. A timelike worldline approximates the model's zero rate in the light-speed limit.

Equal spacing minimizes $b_{\max}$ at $1/(n+1)$. For $0<A\le c$, the least number of marks guaranteeing a nonzero exact reading on every path with peak at least $A$ is therefore $\lfloor c/A\rfloor$. When $c/A$ is an integer, one fewer mark leaves just enough room to hide a peak of height $A$. Even if the observer chooses the next mark from earlier exact readings, the partition generated by an all-zero history admits the same counterexample. [Accumulated timing within a memory window](#jump-clock-integrated-memory-partitions)

For example, at $S=1/2,A=1/20$ four equally spaced interior marks can miss the excursion. Five equally spaced interior marks guarantee $|F|\ge1/120$ at some mark. At each mark make $N$ independent coherent probes with phase gain $\theta=4\pi$, giving conditional dark-port probability $\sin^2(2\pi F)$. Since $|F|\le1/4$, the probability of zero counts at all marks is at most $[1-\sin^2(\pi/60)]^N$. This bound assumes a calibrated phase reference and known mean rate.

<a id="jump-clock-unlabelled-cut-time-origin"></a>

**Do identical cut histograms at every gain imply that two clocks agree at the same marked time?** `MODEL` Use only the rates $4/5,3/5$ from arc parameters $\nu=1/3,1/2$. Split the run into two blocks, using the faster rate in the first half of each block and the slower rate in the second. The first path takes block lengths $1/3,2/3$ in that order. The second takes $2/3,1/3$. Both have mean rate $S=7/10$. Within each block the clock discrepancy $F(u)=\int_0^u(v-S)$ traces a triangle with slopes $\pm1/10$ and returns to zero at the block endpoints.

`ARGUED` A block of length $b$ has peak $b/20$. At a uniform time in the block the ascending and descending branches each distribute the reading uniformly on $[0,b/20]$. Discarding the time label of a uniform cut thus gives the same law on both paths,
$$
\tfrac13\,{\rm Unif}[0,1/60]+\tfrac23\,{\rm Unif}[0,1/30].
$$
This includes any observation depending only on the current discrepancy, at any gain and under any independent zero preparation. If the two-block profile repeats periodically, an observer can make several readings at fixed offsets from one anonymous uniform start. The second periodic profile is a translate of the first by $1/3$, so even the joint law of all the ordered readings agrees. This multiple-time statement uses the repeated preparation.

Retaining the initial pole as a time mark gives a decisive test. At $u=1/3$ the first path has $F=0$ and the second $F=1/30$. Drive the mean-rate reference and moving clock with the same selected ordinate and use phase gain $\theta=30\pi$. The ideal balanced recombiner gives respective dark-port probabilities $\sin^2(\theta F/2)$ of $0$ and $1$. The pole mark specifies which pair of events the observer compares. [Accumulated timing discrepancy](#jump-clock-integrated-memory-partitions)

<a id="jump-clock-four-pulse-paired-cuts"></a>

**Once the absolute origin is discarded, which changes of order can the separation between two observations still reveal?** `MODEL` Use rates $4/5,3/5$ and whole-path mean $S=7/10$. Each block of duration $b$ uses the faster clock for its first half and the slower clock for its second. The accumulated discrepancy $F(u)=\int_0^u(v-S)$ traces a triangle of height $b/20$ in that block. Repeat one of two four-block schedules, $C=(1,2,3,4)/10$ or $D=(1,3,2,4)/10$. The shortest block has different neighboring lengths, ruling out both translation and reflection. A uniform cut $U$ nevertheless gives the same law $\sum_b b\,{\rm Unif}[0,b/20]$ for both schedules. [Cuts without time labels](#jump-clock-unlabelled-cut-time-origin)

`ARGUED` Retain the bit $H(u)$ indicating that the measured discrepancy exceeds $1/100$. The bright intervals for $C$ are $(2/5,1/2)$ and $(7/10,9/10)$. For $D$ they are $(1/5,3/10)$ and $(7/10,9/10)$. Compare $H(U)$ and $H(U+\ell)$ from one anonymous uniform start, continuing into the next period where necessary. For $0.24\le\ell\le0.26$, the only double hit for $C$ goes from the first bright interval to the second. Their translated intersection has length $\ell-1/5$. For $D$ the intersection is empty. Hence at $\ell=1/4$,
$$
\mathbb E_C[H(U)H(U+1/4)]=1/20,\qquad \mathbb E_D[H(U)H(U+1/4)]=0 .
$$
If the lag stays within that range and its error is independent of the origin, the probability of a double hit on $C$ is at least $0.04$. In $74$ independent, identically prepared paired records, the probability of missing every double hit on $C$ is at most $0.96^{74}<0.05$. The threshold bit requires calibrated discrepancy readings, and both times must refer to the same rate history.

<a id="jump-clock-pair-law-triple-witness"></a>

**If all two-time readings have the same law at every lag, is the order of the path segments determined?** `MODEL` Divide one master period into twelve cells indexed modulo $12$. Activate the cells $A=\{0,1,4,6\}$ on one path and $B=\{0,1,3,7\}$ on the other. An active cell runs at arc rates $4/5$ and $3/5$ in successive halves. Every other cell holds the mean reference rate $7/10$. The accumulated discrepancy $F(u)=\int_0^u(v-7/10)$ returns to zero at every cell endpoint and reaches $1/240$ inside an active cell. The schedules use a classical pair of homometric sets in a cyclic group. [Mandereau et al., Figure 1](https://doi.org/10.1080/17459737.2011.608819)

`ARGUED` For each directed cell difference $d$, both schedules have $4$ active starting cells with an active partner at $d=0$, $2$ at $d=6$, and $1$ at every other difference. Their cyclic gap multisets are $\{1,2,3,6\}$ and $\{1,2,4,5\}$, which rules out translation and reflection. Take any real lag $\ell$. Write the uniform origin as $U=(j+z)/12$ with independent uniform cell index $j$ and uniform within-cell position $z$. Conditional on $z$, the second index is shifted by $\lfloor z+12\ell\rfloor$ cells. The difference counts and the common total of four active cells give all four joint probabilities for the two occupancy bits. Thus the entire joint law of $(F(U),F(U+\ell))$ agrees between the two schedules. Any two-time port measurement obtained from these values with the same calibration also agrees at every gain.

All copies and their references have already been phase-aligned at a common cell boundary. The recording clock picks an observation origin on the running preparation without resetting the phases. Use three times from that same anonymous origin, at offsets $0,1/12,4/12$. Exactly one initial cell gives three active cells in $A$, and none does in $B$. Compare each registered copy with its mean-rate reference using independent ideal interferometric detections. Take calibrated gain $\theta=240\pi$, giving conditional dark-port probability $\sin^2(\theta F/2)$. When all three cells are active, they have the same discrepancy, uniformly distributed on $[0,1/240]$ over the cell phase. The clicks are independent given the origin, hence the probabilities of three dark clicks are
$$
P_A=\frac1{12}\frac{2}{\pi}\int_0^{\pi/2}\sin^6 z\,dz=\frac5{192},\qquad P_B=0 .
$$
For schedule $A$, the probability of observing no triple click in $114$ independent, identically prepared three-time records is below $5\%$. The three-time readout retains the relative timing of the copies. [Coherent port for accumulated discrepancy](#jump-clock-cut-ordinate-maximal-drift)

<a id="jump-clock-three-cut-timing-tolerance"></a>

**How much lag jitter and clock-reading error can the three-time test tolerate?** `MODEL` Divide the period into twelve cells. Schedules $A=\{0,1,4,6\}$ and $B=\{0,1,3,7\}$ use successive half-cell rates $4/5,3/5$ on their respective active cells and run at $7/10$ elsewhere. Relative to rate $7/10$, the discrepancy $F$ on each active cell is a triangle with slopes $\pm1/10$ and peak $1/240$. Align the copies to their references at a common cell boundary and keep their accumulated phases. From a common uniform observation time $U$, read at $U,\ U+1/12+e_1,\ U+4/12+e_2$. The lag errors are bounded by $\delta$ each and independent of the origin, but can be correlated with each other. Each channel fires when its discrepancy reading exceeds $1/480$. [Cyclic schedules](https://doi.org/10.1080/17459737.2011.608819)

`ARGUED` With exact discrepancy readings, the firing region is the central open interval of width $1/24$ in each active cell. For $2\delta<1/24$, a triple hit requires three active cells at relative indices $0,1,4$. Schedule $B$ has none. Schedule $A$ has exactly one, and the length of the three-way overlap is $1/24-[\max(0,e_1,e_2)-\min(0,e_1,e_2)]$. For example, at $\delta=1/120$ this is at least $1/40$.

Now allow absolute discrepancy error $1/1200$ on each reading. The triangle slope permits each threshold boundary to move by at most $1/120$. Each active cell has a central interval of width $1/40$ where firing is certain and one of width $7/120$ outside which firing is impossible. Inactive cells always stay below threshold. At $\delta=1/240$ one has $7/120+2\delta<1/12$, preventing neighboring cells from producing a spurious triple hit. Schedule $B$ still has zero probability, and for $A$ an origin fraction of at least $1/40-2\delta=1/60$ guarantees a triple hit. For $179$ independent, identically prepared three-cut records, the miss probability on $A$ is at most $(59/60)^{179}<0.05$. The error budgets use the master period as the unit. Each record must supply accumulated timing readings at the stated precision.

<a id="jump-clock-one-bit-parity-memory"></a>

**How much route information can one bit of memory retain from three port readings?** `MODEL` Compare three ideal dark ports at offsets $0,1/12,4/12$ on the twelve-cell schedules $A=\{0,1,4,6\}$ and $B=\{0,1,3,7\}$ at gain $240\pi$. A three-time record uses a common anonymous observation origin and preserves phase from the aligned cell boundary. Assign equal prior probabilities to the two routes. Every one- and two-channel distribution of the dark bits $X_1,X_2,X_3$ agrees between the schedules, while the probability of three ones differs by $d=5/192$. [Three-time port readings](#jump-clock-pair-law-triple-witness)

`ARGUED` For each three-bit string replace the zero outcomes by factors $1-X_i$ and expand its probability. All terms of degree less than three cancel between the schedules. Each string with an odd number of clicks is more likely under $A$ by $d$, and each even string less likely by $d$. The total variation distance between the complete outcome laws is therefore $4d=5/48$. The optimal single-record decision retains only the parity of the dark counts, choosing $A$ on odd parity and $B$ on even. Its success probability is
$$
\tfrac12(1+4d)=\frac{53}{96}.
$$
The odd probabilities are $5/12$ and $5/16$ respectively, as follows from $\sum_i\mathbb EX_i-2\sum_{i<j}\mathbb E(X_iX_j)+4\mathbb E(X_1X_2X_3)$. The observer can initialize a memory bit to zero and flip it at every dark click. With no stored output the priors alone give chance performance. The one-bit optimum refers to equal priors and one record. When combining records, individual strings of the same parity can carry different likelihood ratios.

<a id="jump-clock-triple-shared-spectral-draw"></a>

**What changes at three registered cuts when the detectors share a zero instead of drawing three independently?** `MODEL` Use the twelve-cell schedules $A=\{0,1,4,6\}$ or $B=\{0,1,3,7\}$. The clocks and references are aligned at a common cell boundary. Three detectors sample the running preparation at a common uniform observation origin and offsets $0,1/12,4/12$. On $A$ all three cells are active with probability $1/12$. Then the three discrepancies equal the same $x$, uniformly distributed on $[0,a]$ with $a=1/240$. On $B$ the three cells are never all active. Conditional on the origin and selected ordinates, detections are independent. The single-port dark probability is $\sin^2(t\gamma x/2)$. Write $Z=Y(0)$ and give each signed ordinate weight $[(1+\gamma^2)Z]^{-1}$ in the full spectral law, counting multiplicities. Conditional on the preparation mechanism, draw each spectral sample independently from this law and independently of the observation origin and exposure. Only the ports designated to share a draw reuse that sample. Put $\ell=ta$. [Port preparation for accumulated timing](#jump-clock-cut-ordinate-maximal-drift)

`ARGUED` With one draw shared by all three detectors, condition on the actual delay $s=tx$ and on three active cells. The probability of three dark clicks is
$$
K_{\rm sh}(s)=\frac{10Z-15Y(s)+6Y(2s)-Y(3s)}{32Z}.
$$
This follows by expanding $\sin^6(\gamma s/2)$ into cosines. Three independent spectral draws instead give $K_{\rm ind}(s)=[(Z-Y(s))/(2Z)]^3$. For schedule $A$, the whole-record probability in either case is $P=(12\ell)^{-1}\int_0^\ell K(s)\,ds$. Insert the full-spectrum expansion $Y(s)=H(s)+\tfrac12\sinh(s)\log s$ and let $\ell\downarrow0$ with $3\ell<\log 2$. This gives
$$
P_{\rm sh}\sim \frac{\ell\log(1/\ell)}{256Z},\qquad
P_{\rm ind}\sim \frac{\ell^3\log^3(1/\ell)}{3072Z^3}.
$$
In the first formula the three cosines combine with factor $-15+12-3=-6$ in the coefficient of $s\log s$. For the second, averaging over the cell phase supplies $\int_0^1 u^3du=1/4$. Both signals vanish on schedule $B$. Thus preparations with the same three marginal laws can test whether the instruments share a spectral draw. The short-exposure exponents use the full spectrum. For any fixed nonempty finite catalogue, both probabilities vanish at order $\ell^6$. [Full-spectrum expansion at zero delay](#jump-clock-law-local-logarithm)

<a id="jump-clock-proper-time-signed-three-cuts"></a>

**Can worldlines made entirely of timelike segments share the same reunion events and hide different orders of clock drift?** `MODEL` In a flat one-dimensional laboratory take $d\tau=dt\sqrt{1-v^2/c^2}$, with total master time $T$ and $u=t/T$. Laboratory speeds $3c/5,4c/5$ give arc clock rates $4/5,3/5$ at $\nu=1/3,1/2$. Divide the period into twelve cells of width $b=1/12$. In each half-cell, travel forward at the assigned speed for half the allotted time and return to the initial spatial point at the same speed. In active cells of $A=\{0,1,4,6\}$ or $B=\{0,1,3,7\}$, use the faster clock first and the slower second. Elsewhere reverse that order. Treat the reversals as corners of piecewise inertial worldlines.

Both preparations reunite at every half-cell endpoint, accumulate proper time $7T/10$ per period, travel total spatial length $7cT/10$, and reach the same largest displacement $bcT/5$ in each cell. Relative to mean rate $7/10$, the normalized discrepancy $F=(\tau-7t/10)/T$ returns to zero at every cell endpoint and traces positive triangles on active cells and negative ones elsewhere. Both have peak magnitude $a=1/240$. The two schedules therefore give the same $|F|$ at every time. Local responses depending only on $\cos(\theta F)$ cannot reveal their sign order for any number of cuts. From a uniform anonymous origin even the joint laws of signed drift at any two times agree. [Directed differences of the twelve cells](#jump-clock-pair-law-triple-witness)

`ARGUED` Retain a calibrated positive ordinate and set the port reference phase so that a binary $\pm1$ output has conditional mean $\sin(\theta F)$. Align three copies at the same cell boundary. Draw an observation time $U$ on the running preparation and register readings at $U,U+1/12,U+4/12$ with $U$ uniform. Use $\theta=\pi/(2a)=120\pi$ and independent detections given the origin. Active cells give positive drift and the other cells negative drift. Of the twelve starting cells, ten in $A$ and six in $B$ give a positive triple sign product. The within-cell factor is $\mathbb E\sin^3(\theta |F|)=4/(3\pi)$, so the mean triple products are $8/(9\pi)$ and zero respectively. If the common ordinate instead has an unrecorded sign drawn fairly and independently of the observation origin, averaging over that sign cancels the directional triple sine signal. Here the ordinate calibrates the interferometer phase, and the flat spacetime metric determines proper time.

<a id="jump-clock-three-cut-calibration-sign"></a>

**Can the twelve-cell order still be identified when some copies lose their relative timing?** `MODEL` Read dark bits $X_i$ at offsets $0,1/12,4/12$ from a common observation origin in the two homometric schedules, using gain $240\pi$. Each running copy has been aligned with its reference at a common cell boundary. Under either schedule the single-channel mean is $m=1/6$, and the mean product of any two distinct channels is $b=1/32$. The first is the active-cell fraction $1/3$ times the within-cell mean $1/2$ of $\sin^2$. The second is the active-pair fraction $1/12$ times the within-cell mean $3/8$ of $\sin^4$. Each pair covariance is thus $c=b-m^2=1/288$. The triple dark probabilities are $5/192$ on $A$ and zero on $B$. [Three-time joint records](#jump-clock-pair-law-triple-witness)

`ARGUED` Write $K=\mathbb E\prod_i(X_i-m)$ for the third joint cumulant. Substitution in $K=\mathbb E(X_1X_2X_3)-3bm+2m^3$ gives $K_A=17/864$ and $K_B=-11/1728$. Independently of the common observation origin, choose mutually independent Bernoulli retention indicators with probabilities $r_i>0$. Each channel retains its registered time when its indicator is one. Otherwise it draws a fresh uniform origin independently of the original origin, all indicators, and all other replacement origins. Conditional on the ideal bits, the memoryless binary readout channels act independently with output means $a_i+b_i x$, where $b_i>0$. Put $\lambda_i=r_i b_i$. Every term with a reset copy contains an independent centered factor. Hence $K'=(\prod_i\lambda_i)K$ and $c'_{ij}=\lambda_i\lambda_j c$. The sign of $K'$ identifies the schedule. The normalized values are
$$
\frac{K'}{\sqrt{c'_{12}c'_{23}c'_{31}}}
=68\sqrt2\quad(A),\qquad -22\sqrt2\quad(B).
$$
Correlations in registration errors or electronics require a separate calibration.

One can estimate the sign directly from three independent, identically distributed complete output records $J,K,L$. Form
$$
W=(X'_{1J}-X'_{1K})(X'_{2J}-X'_{2K})(X'_{3J}-X'_{3L}).
$$
Expansion using independence between records yields $\mathbb EW=K'$. If every $\lambda_i\ge1/2$, then $|K'|\ge11/13824$. With $10^7$ independent groups of three distinct records and no reuse, $|W|\le1$ and Hoeffding's inequality bound the probability of taking the wrong sign by $\exp[-10^7(11/13824)^2/2]<0.05$. This is a conservative sufficient sample count.

<a id="jump-clock-four-cuts-unknown-common-sign"></a>

**How many cuts are needed to distinguish the two timelike paths when the common ordinate sign is also unrecorded?** `MODEL` In the twelve-cell piecewise inertial paths put $\sigma_C(j)=+1$ on an active cell and $-1$ elsewhere, for $C=A$ or $B$. The origin $U=(j+z)/12$ is uniform. Given the within-cell position $z$, the drift is $F_C(U)=\sigma_C(j)f(z)$, with a common nonnegative triangle $f$ of height $1/240$. Draw one fair sign $\epsilon=\pm1$ independently of the observation origin $U$. All instruments in the record share it and its value is unrecorded. The observer reads $\epsilon F_C(U+s_i)$ or applies a common calibrated measurement to these values, with offsets $s_i$ chosen in advance. [Timelike clocks with a directional reference](#jump-clock-proper-time-signed-three-cuts)

`ARGUED` Given $z$ and up to three offsets, put $j_i=j+\lfloor z+12s_i\rfloor$ modulo $12$. The law of a string of at most three signs is determined by the expectations of all its subset products. Indeed each indicator of a specified sign is $(1\pm\epsilon\sigma_C(j_i))/2$. Multiplying these indicators and averaging over $\epsilon$ removes every odd-order term. The remaining pair products are fixed by the directed difference counts shared by the two schedules. Thus the entire signed readout law agrees for any choice of up to three cuts, including predetermined nonintegral cell lags.

Take the same within-cell time in four consecutive cells at offsets $0,1/12,2/12,3/12$. Use a calibrated phase quadrature with conditional binary mean $\sin(120\pi\epsilon F)$, and four copies with independent clicks given the origin and sign. Of the twelve starting cells, eight on $A$ and four on $B$ give a positive product of the four cell signs. The factor $\epsilon^4$ is one and the within-cell mean of $\sin^4(120\pi f)$ is $3/8$. Thus the mean product of the four outcomes is $1/8$ on $A$ and $-1/8$ on $B$. Four is the minimum for this observation class. Within this product readout the probability of a positive product is $9/16$ on $A$ and $7/16$ on $B$. The likelihood rule is a majority vote with a fair random tie. The exact binomial lower tail at $9/16$ gives error $0.0501469$ with $172$ independent records and $0.0491669$ with $173$. Because extra observations can be discarded, $173$ is the minimum for a symmetric error at most $5\%$ using these product bits. Over $N=384$ independent, identically prepared four-cut records, classify by the sign of the sample mean product. Hoeffding's inequality bounds the one-sided error by $\exp(-N/128)<0.05$.

<a id="jump-clock-triple-prime-fractions"></a>

**Can the first prime signal reveal how many instruments shared a zero draw?** `MODEL` In the three-cut experiment on schedule $A$, the three cells are active together with probability $1/12$ and their common discrepancy is then uniform on $[0,a]$, $a=1/240$. All three instruments use the centered width-one spectral law. Let $r_3,r_2,r_1$ be the fractions of records with one draw shared by all three, a draw shared by exactly one pair, and three independent draws, respectively. They sum to one. These fractions describe sampling mechanisms. Independent draws can also coincide by chance. The fractions do not depend on the observation origin or exposure. Conditional on the preparation mechanism, draw each signed-ordinate sample independently from the stated full spectral law and independently of the observation origin and exposure. Only the ports designated to share a draw reuse that sample. Conditional on the origin and selected ordinates, clicks at the balanced ports are independent. Write $Z=Y(0)$, $M(s)=Y(s)/Z$ and express exposure $t$ as $\ell=ta$. [Shared and independent spectral draws](#jump-clock-triple-shared-spectral-draw)

`ARGUED` The probability of three dark clicks is $P(\ell)=(12\ell)^{-1}\int_0^\ell K(s)\,ds$, where $K=r_3K_3+r_2K_2+r_1K_1$. Conditional on three active cells at actual delay $s$, their individual probabilities are

$$
K_3=\frac{10-15M(s)+6M(2s)-M(3s)}{32},\qquad
K_2=\frac{[3-4M(s)+M(2s)][1-M(s)]}{16},\qquad
K_1=\left[\frac{1-M(s)}2\right]^3 .
$$

For $K_2$ the shared pair contributes a mean fourth power of sine and the independent third detector contributes a mean squared sine. All three choices of the shared pair therefore have the same coefficient.

Put $L=\log2$. Let $D_3,D_2$ be the right-minus-left limits of $P''$ at $\ell=L/3,L/2$, respectively. The explicit formula gives a jump $L/\sqrt2$ in $Y'$ at $L$. Since $K$ is continuous, $[P'']_\ell=[K']_\ell/(12\ell)$. At the first position only $M(3\ell)$ jumps in slope. At the second the slope of $M(2\ell)$ jumps, while $3L/2$ lies between $\log2$ and $\log3$. Thus

$$
D_3=-\frac{3r_3}{128\sqrt2\,Z},\qquad
D_2=\frac{r_3}{16\sqrt2\,Z}+\frac{[1-M(L/2)]r_2}{48\sqrt2\,Z}.
$$

The full-spectrum cosine loss at the positive delay $L/2$ is strictly positive. Hence the first jump fixes $r_3$, the second fixes $r_2$, and the remainder gives $r_1$. If every record shares one ordinate, the jump ratio is $D_2/D_3=-8/3$. The criterion uses jumps of an ideal population curve. Applying it at finite resolution also requires an error bound for the instrument's derivative estimates. [Prime-power jump in the Poisson trace](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="jump-clock-prime-fractions-two-exposures"></a>

**If all three pure sampling preparations can be calibrated, how many exposure settings identify the mixture?** `MODEL` Write $P_3,P_2,P_1$ for the [three-channel](#jump-clock-triple-prime-fractions) all-dark probabilities under full sharing, one shared pair, and independent draws. Hold the mixing fractions fixed across settings. With $F=P_3-P_1$ and $G=P_2-P_1$, the mixture satisfies $P-P_1=r_3F+r_2G$.

`ARGUED` Choose any positive exposure interval containing $\log(2)/3$ and $\log(2)/2$ in its interior. If every vector $(F(s),G(s))$ in it lay on a single line through the origin, some $(a,b)\ne(0,0)$ would satisfy $aF+bG=0$. At the first exposure only $F$ has a nonzero second-derivative jump, forcing $a=0$. The jump of $G$ at the second exposure then forces $b=0$. Thus there are settings $x,y$ with $\Delta=F(x)G(y)-F(y)G(x)\ne0$. Continuity allows both exposures to be rational. The two linear equations determine $r_3,r_2$ and the remainder $r_1$. One scalar mean cannot identify an unrestricted mixture: at an interior point of the probability triangle a sufficiently small displacement in either direction along the kernel leaves the mean fixed.

In a calibration experiment, let the estimated probabilities for all three pure preparations at both settings have absolute errors at most $\delta$. Form $\widetilde F,\widetilde G,\widetilde\Delta$ from those estimates and select settings with $|\widetilde\Delta|>0$. Suppose the mixture readings have absolute errors at most $\eta$. At the true fractions the residual in each mixture equation is bounded by $\eta+\delta$, since the calibration errors are weighted by nonnegative fractions summing to one. Solving the estimated system gives

$$
|\widehat r_3-r_3|\le(\eta+\delta)\frac{|\widetilde G(x)|+|\widetilde G(y)|}{|\widetilde\Delta|},\qquad
|\widehat r_2-r_2|\le(\eta+\delta)\frac{|\widetilde F(x)|+|\widetilde F(y)|}{|\widetilde\Delta|}.
$$

The sum bounds the error in the remaining fraction. The measured denominator and the precision of the calibration determine the precision required of the mixture readings.

<a id="jump-clock-labelled-prime-sharing"></a>

**Can one exposure curve identify which labelled pair of instruments shared an ordinate?** `MODEL` In the common active cell assign gains $g_1=1,g_2=2,g_3=4$ to the three detectors. Keep the uniform discrepancy and centered signed width-one law. The five sampling mechanisms have fractions $f_3$ for all sharing, $f_{ij}$ for a draw shared only by channels $i,j$, and $f_0$ for three independent draws, summing to one. Split the uniform observation origin into its cell index and an independent uniform position within the cell. Only initial cell zero makes all three cells active. There the common discrepancy is determined by the within-cell position and is uniform on $[0,a]$. The partition flag and the block draws are independent of the observation origin and exposure setting. Put $M=Y/Z$, $Z=Y(0)$ and $L=\log2$. Write $K$ for the triple dark probability conditional on three active cells. The record probability is still $P(\ell)=(12\ell)^{-1}\int_0^\ell K(s)\,ds$. [Three-port sharing experiment](#jump-clock-triple-prime-fractions)

`ARGUED` When only $i,j$ share, with $k$ the remaining channel,

$$
K_{ij}(s)=\frac{1-M(g_i s)-M(g_j s)+[M((g_i+g_j)s)+M(|g_i-g_j|s)]/2}{8}\,[1-M(g_k s)] .
$$

The fully shared term is $K_3=\mathbb E\prod_i[1-\cos(g_i\gamma s)]/8$. Expanding the cosines gives coefficient $-1/32$ for $M(7s)$. Every other frequency multiplier is at most six. At $\ell=L/7$ this is the only term reaching the first prime. Since $Y'$ jumps by $L/\sqrt2$ at $L$, the right-minus-left jump of $P''$ there equals $-49 f_3/(384\sqrt2\,Z)$.

Solve this reading for $f_3$ and subtract its full contribution to the curve. Next take $(d,ij,k)=(6,23,1),(5,13,2),(3,12,3)$ in order. Read the second-derivative jump of the residual curve at $\ell=L/d$, subtracting each newly determined contribution in full. The respective jumps are

$$
\frac{d^2}{192\sqrt2\,Z}\,[1-M(g_k L/d)]\,f_{ij}.
$$

At each step the selected pair is the only remaining one with sum frequency $g_i+g_j=d$. Prime-power echoes belonging to earlier terms were removed when those terms were subtracted. On the last step the independent channel argument $4L/3$ lies strictly between $\log2$ and $\log3$ and has no slope jump. The full-spectrum cosine losses in brackets are positive at these nonzero delays. This recovers the three labelled pair fractions and then $f_0$ by subtraction from one. The instrument must cover both sides of each prescribed exposure. Individual jumps may vanish. At $L/3$ the subtractions include the prime power $4$ at multiplier $6$ and the difference frequency $4-1=3$. Positivity of the singleton losses also follows from the jump locations. If $M(u)=1$, positive spectral weights give $\cos(\gamma u)=1$ at every ordinate, making $u$ a period. The nonzero slope jump at $L$ would recur at $L+u$, whereas none of the three selected values of $L+u$ is the log of a prime power.

<a id="jump-clock-prime-fractions-differences"></a>

**How accurately can finite click frequencies resolve the two jumps from the first prime?** `MODEL` Use the [three-channel sharing experiment](#jump-clock-triple-prime-fractions) with calibrated probability and exposure axes. Under schedule $A$, $P$ is the full-spectrum probability that all three detectors register a dark-port click in the same record. It includes the $1/12$ probability that all three cells are active. At either $x=\log(2)/3$ or $x=\log(2)/2$, choose $h$ with $x-2h>0$ so that the only possible jump in $[x-2h,x+2h]$ is at its center. Supply a bound $|P'''|\le B$ on both open sides and an absolute probability error bound $\epsilon$ at each of the four settings.

`ARGUED` An estimate of $D=P''(x+)-P''(x-)$ and its error are

$$
\widehat D_h=\frac{\widehat P(x+2h)-2\widehat P(x+h)+2\widehat P(x-h)-\widehat P(x-2h)}{h^2},
\qquad |\widehat D_h-D|\le 2Bh+\frac{6\epsilon}{h^2}.
$$

The right second difference divided by $h^2$ averages $P''$ against a triangular probability density on $[x,x+2h]$ centered at $x+h$. The left difference has the reflected density. Subtraction cancels $P(x)$. Each average lies within $Bh$ of its one-sided limit, and the absolute measurement coefficients sum to $6/h^2$. For positive $B,\epsilon$, the bound is minimized at $h=(6\epsilon/B)^{1/3}$ when the window admits that spacing. Take $n$ independent records at each of the eight settings, scoring whether all three ports were dark. With $\epsilon=\sqrt{\log(16/\alpha)/(2n)}$, Hoeffding's inequality and a union bound give simultaneous coverage of both jumps with probability at least $1-\alpha$.

Write $E_3,E_2$ for the two jump error bounds, $k=\sqrt2\,Z$, and $m=1-M(\log(2)/2)>0$. Substitution in the sharing equations bounds the three fraction errors by $e_3=128kE_3/3$, $e_2=(48kE_2+3e_3)/m$, and $e_3+e_2$, respectively. Add any certified truncation or readout bias to the per-setting $\epsilon$. If $m,k$ are known only within calibration intervals, propagate those intervals with a strictly positive lower bound for $m$. A fixed finite zero catalogue gives a smooth probability curve and requires an error bound relative to the full spectrum. Using $0<h\le10^{-3}$ in both windows excludes every other possible prime-power jump, the nearest candidate being $\log(3)/3$. [Explicit formula and smooth background for the Poisson trace](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

A value of $B$ for $h\le10^{-3}$ follows from the same trace. All arguments $j\ell$ for $j=1,2,3$ lie in $[0.22,1.06]$. On the smooth parts of $[0.2,1.09]$, the bound $|Y|<0.047$ and the explicit formula give $|Y''|\le0.047+2\cosh(1.09/2)+(1-e^{-0.4})^{-1}<6$. Splitting at $\log 2$, every required point admits a one-sided step of length $0.1$ within its smooth piece. Taylor's formula gives $|Y'|\le2(0.047)/0.1+6(0.1)/2<1.25$. Set $U=1.25/Z$, $V=6/Z$. Differentiating the three conditional click probabilities and using $0\le\mathbb E q,\mathbb E q^2\le1$ for $q=(1-\cos(\gamma\ell))/2$ gives $|K'|\le3U/2$ and $|K''|\le3(V+U^2)/2$. Differentiating $12\ell P=\int_0^\ell K$ three times on each open half-window and using $|K-12P|\le1$ gives the bound

$$
B=\frac{3(V+U^2)}{24b}+\frac{3U}{8b^2}+\frac{1}{2b^3},\qquad b=0.22.
$$

<a id="jump-clock-prime-fractions-short-exposures"></a>

**Before the first prime echo, can one short exposure and its double distinguish the sharing mechanisms?** `MODEL` Use the three [pure-preparation all-dark probabilities](#jump-clock-triple-prime-fractions) $P_3,P_2,P_1$ with independent ordinate draws across blocks, fixed start distribution, the same zero spectrum, and calibrated ports. Put $w(s)=s\log(1/s)$. The [local expansion of the full Poisson spectrum](#jump-clock-law-local-logarithm) gives $1-M(js)\sim j w(s)/(2Z)$ for each fixed positive integer $j$.

`ARGUED` For a given actual phase delay $t$ in the three active cells, put $q=(1-\cos(\gamma t))/2$ and average over the drawn ordinate $\gamma$. With $w=w(t)$ the multiple-angle formulas give leading terms $w/(4Z),w/(8Z),3w/(32Z)$ for $\mathbb E q,\mathbb E q^2,\mathbb E q^3$, respectively. The three sharing mechanisms use $\mathbb E q^3$, $\mathbb E q^2\,\mathbb E q$, and $(\mathbb E q)^3$. Integrate each from $0$ to $s$ and divide by $12s$. Since $\int_0^s w(t)^j\,dt\sim s w(s)^j/(j+1)$, the three readings satisfy

$$
P_3(s)\sim A w(s),\quad P_2(s)\sim B w(s)^2,\quad P_1(s)\sim \frac{w(s)^3}{3072Z^3},
\qquad A=\frac1{256Z},\quad B=\frac1{1152Z^2}.
$$

Set $F=P_3-P_1$ and $G=P_2-P_1$. Form the matrix with rows at $s,2s$ and columns $F,G$. Since $w(2s)/w(s)\to2$, its determinant satisfies $\Delta(s,2s)\sim2ABw(s)^3=w(s)^3/(147456Z^3)>0$. Every sufficiently small rational $s>0$ and its double therefore identify all three fractions from population means. With exact pure-preparation templates and absolute error at most $\eta$ on each mixture reading, the absolute row sums of the inverse are asymptotic to $5/(2Aw(s))$ and $3/(2Bw(s)^2)$. Multiplication by $\eta$ bounds the worst errors in the full-sharing and pair-sharing fractions. Shortening the exposure raises the precision requirement faster for the pair-sharing fraction.

<a id="jump-clock-prime-fractions-rational-certificate"></a>

**Which two exposures give a certified numerical separation?** `CERT` In the [three-channel experiment](#jump-clock-triple-prime-fractions) take $x=1/120$ and $y=1/30$, or instrument settings $t=2,8$ since $\ell=t/240$. The following full-spectrum enclosures concern population probabilities. With rows at $x,y$ and columns $F=P_3-P_1$, $G=P_2-P_1$, they give $2.10\times10^{-6}<\det(F,G)<3.45\times10^{-6}$.

| $\ell$ | $F(\ell)$ | $G(\ell)$ |
|---|---|---|
| $1/120$ | $(0.003155,0.003317)$ | $(0.0003625,0.0003857)$ |
| $1/30$ | $(0.007627,0.008126)$ | $(0.001661,0.001871)$ |

Put $h=1/10$, $D(v)=1-M(v)$. The [full-spectrum bounds](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion) give $Y(h)\in(-0.007181,-0.006647)$ and $Z<0.04614$. Summing $2/(1+(\widehat\gamma+3\times10^{-9})^2)$ over the first $10142$ tabulated positive ordinates gives $Z>0.04586$. On $0<v\le h$ the explicit formula gives $|Y''(v)-1/(2v)+7/4|<1/12$. Indeed, replacing $e^{v/2}v/\sinh v$ by $1+v/2$ costs at most $v^2 e^{h/2}(1/8+\cosh(h)/6)$. The other errors are bounded by $Z+2(\cosh(h/2)-1)$. Subtract $v\log(v)/2-7v^2/8$ from $Y$ and use the linear interpolation remainder at $0,h$. With $v\log(h/v)=0$ at zero, this encloses $D(v)$ by
$$
\frac vh+\frac1Z\left(-\frac vhY(h)+\frac v2\log(h/v)-\frac78v(h-v)\ \pm\frac{v(h-v)}{24}\right).
$$

For each exposure divide $[0,\ell]$ into $2048$ equal intervals. On each $[a,b]$, the monotonicity of $D$ on $[0,h]$ encloses $d_j=D(js)$ between the lower endpoint bound at $ja$ and the upper one at $jb$ for $j=1,2,3$. Set $k=(d_1/2)^3$. Sum the interval evaluations of $(15d_1-6d_2+d_3)/32-k$ and $(4d_1-d_2)d_1/16-k$, dividing each sum by $12\cdot2048$. These rectangles include the integration error. Rounding logarithms outwards to 35 significant digits suffices with rational endpoint arithmetic. With exact templates, absolute error $\eta$ in each mixture probability gives errors below $1080\eta$ and $5500\eta$ in the full-sharing and pair-sharing fractions for $\eta>0$. Finite-sample uncertainty enters through $\eta$. [Zero table and stated precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

### Identifying an ordered rate pair from duration splits {#jump-clock-identify-ordered-pair}

Vary the relative leg durations while keeping the marginal rate law fixed. The resulting reading can distinguish features of the joint preparation.

<a id="jump-clock-grid-split-reconstruction"></a>

**How can one duration ratio identify which clock rate followed which?** `MODEL` Calibrate both legs to the same equally spaced catalogue $x_i=a+i(b-a)/(m-1)$, $0\le i<m$, where $m\ge2$, $0<a<b\le1$ and $b/a<\log3/\log2$. The ordered pair $(i,j)$ has unknown probability $p_{ij}$. Share one independently sampled zero across the two steps and scan the master delay $t$ at fixed split. Give the first leg duration $t/(m+1)$ and the second $mt/(m+1)$. Their effective rate is
$$
S_{ij}=\frac{x_i+mx_j}{m+1}=a+(i+mj)\Delta,\qquad \Delta=\frac{b-a}{m^2-1}.
$$
The index $i+mj$ takes every value from $0$ through $m^2-1$ exactly once.

`ARGUED` At $t_{ij}=\log2/S_{ij}$, only this pair reaches the first prime, and all physical delays are below $\log3$. The full mean’s slope therefore jumps by $J S_{ij}p_{ij}$, where $J=(\log2)/\sqrt2$. Dividing by the known factor recovers this cell probability, including a zero probability. For any duration ratio all $m^2$ effective rates lie in $[a,b]$, so their smallest separation is at most $\Delta$. The specified ratio attains the bound. In master delay the closest pair occurs at the fast end, with separation $(\log2)\Delta/[b(b-\Delta)]$.

`CERT` Take $m=4,\ a=2/3,\ b=5/6$. At duration ratio $1:4$, the sixteen effective rates are spaced by $1/90$ and the closest two kinks are more than $0.0112$ apart. Use the [three-point window](#jump-clock-prime-parity) of half-width $0.003$ at each setting. All physical delays lie in $[0.5,1]$ and the absolute smooth curvature is below four. If each mean has error at most $10^{-6}$, each recovered $p_{ij}$ has absolute error at most $(4\cdot0.003+4\cdot10^{-6}/0.003)/(aJ)<0.041$. This one duration ratio requires a scan across sixteen kinks.

<a id="jump-clock-exchangeable-split-alias"></a>

**If the two legs are exchangeable, can a full equal-duration spectrum tell how their clocks are paired?** `MODEL` Take rates $x_i=2/3+i/18$ for $0\le i\le3$. Each preparation draws an ordered index pair $(i,j)$. Its law is symmetric in the two legs. The detector reads the effective rate through the phase accumulated at one common zero frequency drawn independently of the indices.

`ARGUED` Expand $H(z,w)=(z-1)(w-1)(z-w)^2$, with coefficients $h_{ij}$ of $z^iw^j$. Prepare two populations with respective probabilities $\max(h_{ij},0)/6$ and $\max(-h_{ij},0)/6$. Each has total mass one and is symmetric. The identities $H(z,1)=H(1,w)=0$ give the same single-leg marginals, and $H(z,z)=0$ gives the same distribution of $i+j$. The equal-duration effective rates thus have identical laws, including the exact full-spectrum mean at every delay. Four rates are the minimum needed for this exchangeable ambiguity on a single equally spaced catalogue. The generating polynomial of any such difference must be divisible by $z-1,w-1,z-w$. Symmetry makes the quotient after division by $z-w$ antisymmetric, so it vanishes again on the diagonal. A nonzero difference therefore has degree at least three in each variable.

`CERT` Give the legs durations $t/3,2t/3$. The effective rate becomes $s_k=2/3+k/54$ with $k=i+2j$. The coefficient of $z^6$ in $H(z,z^2)$ is $-3$, so the probability difference at $s_6=7/9$ is $-1/2$. At $t_*=9\log2/7$ only this rate reaches the first prime, giving a slope jump difference of $-7\log2/(18\sqrt2)$, first minus second. Take a three-point window of half-width $0.005$. The nearest other kink lies more than $0.020$ away, and all physical delays lie in $[0.5,1]$. With absolute errors at most $10^{-5}$ per raw mean, the jump error is at most $0.028$ for each population, leaving an observed difference of magnitude greater than $0.13$. [Three-point jump error](#jump-clock-prime-parity)

<a id="jump-clock-splice-joint-law"></a>

**If the two rates can vary continuously, how many duration splits identify their joint distribution?** `MODEL` Draw an ordered pair $(X_1,X_2)$ on $[0,1]^2$ and use the same independent zero on both legs. Give them durations $wt,(1-w)t$, holding the clock preparation fixed. The exact delay curve is $\mathbb E Y(tS_w)$, where $S_w=wX_1+(1-w)X_2$. The [logarithmic coefficient inversion](#jump-clock-law-local-logarithm) gives the distribution of $S_w$ from any open interval inside $0<t<\log2$. Each split here uses an interval of exact means.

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

## C.9.7.8 At which weights is recovery from the prime-power reading stable? {#jump-mangoldt-probe-stability}

[At which weights is recovery from the prime-power reading stable?](ch03-s04-s09-prime-power-local-recovery.md#prime-local-mangoldt-probe-stability)
