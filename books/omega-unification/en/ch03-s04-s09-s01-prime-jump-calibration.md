# C.9.7 Clock Calibration from Prime-Power Jumps

The [bound for the smoothed prime remainder](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-rh-prime-smoothing-window) fixes the background for the local differences below. The spectral scan uses the [paired-zero preparation and reference paths](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock).

## C.9.7.1 Recovering prime powers from local second differences {#jump-local-prime-power-recovery}

At what scale is the integrated reading smooth? Write $r_+=\max(r,0)$ on the positive real axis. The [finite sum for the integrated remainder](ch03-s04-s11-composable-smoothing-windows.md#ou-window-fejer-tails) gives

$$
H(x):=U(x)+x\log x-(1+\gamma_E)x
=\sum_{n\ge 2}\frac{\Lambda(n)}{n}(x-n)_+,\qquad
U''=\sum_{n\ge 2}\frac{\Lambda(n)}n\,\delta_n-\frac{dx}{x}.
$$

`ARGUED` Only finitely many hinges contribute on each bounded interval. The first identity gives continuity of $U$. Each hinge has a step as its first derivative and a unit point mass at $n$ as its distributional second derivative, giving the second identity. The background curvature $-1/x$ is smooth everywhere. Each prime power contributes a definite jump in slope. RH controls the large-scale remainder in the bound above. The local identity follows from the definition.

Set $\Delta_h^2 f(x)=f(x+h)-2f(x)+f(x-h)$. A window of width parameter $h$ responds to a single hinge by $(h-|x-n|)_+$. At an integer $m\ge 2$, taking $0<h<1$ gives

$$
\frac{\Delta_h^2 H(m)}h=\frac{\Lambda(m)}m.
$$

If each of the three readings of $U$ has absolute error at most $\delta$ and the analytic background is known exactly, the recovered value has error at most $4\delta/h$. Endpoint errors $+\delta$ and midpoint error $-\delta$ attain the bound. When the smoothing window covers two prime powers, shifting the window provides a second reading. Use the [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) to express the zero terms in the explicit formula as a sum over real ordinates. Evaluate the fourth-power sinc window of half-width $B=\log(9/8)$ at $\log 8+B/4$ and $\log 9-B/4$. The difference of the readings is $11/16$ of the difference in the weights. Recovering that component amplifies opposing errors by $16/11$. [Two-window readings and finite-height error bounds](appendix-c.md#ou-overlapping-prime-power-windows)

**A midpoint reading for the total mass (manual derivation).** Keep the half-width $B$ and move the right window to $\log 8+B/2$, so that it responds equally to $8$ and $9$. Let $m,n\in\{4,6\}$ be the sinc powers of the left and midpoint windows, respectively, and use $F_m$ from Appendix C. The rows of the response matrix are $(a_m,b_m)=(F_m(1/4),F_m(3/4))$ and $(f_n,f_n)$, with $f_4=1/4$ and $f_6=79/704$. The midpoint gives the total mass, and the two labelled readings recover the individual weights. Keep the zeros with $|\gamma|\le H$, counted with multiplicity, and invert the full response matrix directly. Each reading has absolute error at most $\eta$. The inverse matrix has its largest absolute row sum in the second row, with value $G_{mn}=(1+a_m/f_n)/(a_m-b_m)$. Errors of opposite sign attain this gain.

In the finite cosine expansion of $\sin^m(Bt/m)\cos(ct)$, the only terms at $\log 8,\log 9$ come from the fourth-power midpoint window, with coefficient $-1/4$ at each frequency. Use the critical-line theorem and the right-closed Landau sum in Appendix C.1, then apply partial summation with $t^{-m}$. Put $C=16(w_8+w_9)/(\pi B^3)$, where $w_8=\log 2/\sqrt{8}$ and $w_9=\log 3/3$. The leading truncation bias of the fourth-power midpoint reading is $CH^{-3}$, and the truncation remainders in both readings are $o(H^{-3})$. Set $\eta=sCH^{-3}$. Dividing by $CH^{-3}$, the worst error of direct inversion tends to $G_{mn}s$, with an additional $a_m/[f_4(a_m-b_m)]$ when the midpoint uses the fourth power. This constant comes from the midpoint entry in the second row of the inverse. The line for a sixth-power left window and a fourth-power midpoint crosses the two equal-power lines at $79/97$ and $11575/5473$. For fixed $s$ between those crossings, this mixed choice has the smallest worst error for sufficiently large $H$. The line for a fourth-power left window and a sixth-power midpoint lies above the two-sixth-power line for positive $s$. When calibration removes the fourth-power midpoint resonance, two fourth-power windows have the smallest leading error at the same positive noise scale.

The same prime-power measure can calibrate a short-arc split. Measure the signed difference of the mean direct and broken readings through a Gaussian window of variance $192^{-2}$. For Gaussian calibration of the direct and broken short-arc readings, use a fair sign on the direct route and a joint leg-sign law invariant under simultaneous sign reversal. Suppose both leg durations and the probability of opposite signs are positive. When the total duration is $1/32$, the height and curvature readings at the prime $2$ determine the unordered durations and the probability of opposite signs. When only the upper bound $1/32$ is known, three exact ordinary readings, starting at $\log2$ and moving one window width to the right each time, suffice. When the signs always agree, every split gives zero signed mean difference. [Calibration, degenerate cases and a two-window collision](appendix-c.md#ou-prime-two-short-arc-calibration)

**Equal slope jumps and different clock levels (four actual zeros, `MODEL / ARGUED / CERT`).** Use the critical-line theorem [@thm-ou-ch03-imported-rh]. Fold conjugate zero pairs onto the positive ordinates. The reference probability law $p_0$ gives $\gamma$ mass $w_\gamma=2m_\gamma/[M(1/4+\gamma^2)]$, where $m_\gamma$ is its multiplicity and $M=2+\gamma_{\rm E}-\log(4\pi)$ is the total reciprocal-square mass over both signs. Use the four positive-ordinate enclosures of radius $10^{-6}$ centered at $14.134725,21.022040,25.010858,30.424876$. For these four ordinates $\gamma_j$ put $c_j=(4\gamma_j^2-1)/(4\gamma_j^2+1)$ and $d_j=1/\prod_{k\ne j}(c_j-c_k)$. Set $b_j=d_j/\sum_k|d_k|$. Write $w_j=w_{\gamma_j}$. Add $\tau b_j$ at these four sites and retain every other weight to obtain the model preparation $p_\tau$. For the comparison choose distinct $\tau,\sigma$ in $(-\min_{b_j>0}w_j/b_j,\ \min_{b_j<0}w_j/(-b_j))$, so all masses stay positive. [Classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Ordinate enclosures](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

Quadratic interpolation gives $\sum_j b_j c_j^k=0$ for $k=0,1,2$. The first three normalized Li readings, defined as the means of $(1-T_n(c))/(1-c)$ for Chebyshev polynomials $T_n$, therefore agree for every $\tau$. In a calibrated Hopf frame the tilt gives $(r,0,c)$ and a quarter turn about the third axis gives $(0,r,c)$, where each sampled ordinate $\gamma$ gives $c=(4\gamma^2-1)/(4\gamma^2+1)$ and $r=\sqrt{1-c^2}$. Assign $p_\tau$ to the first route and $p_\sigma$ to the second. The axial squared projection has the same mean on both routes. A labelled window along the first axis reads $\mathbb E_{p_\tau}r^2>0$ on the first route and zero on the second.

In log-time $y=\log x$, read $F_\tau(y)=\mathbb E_{p_\tau}\cos(\gamma y)$. The integrated explicit formula gives $F_0$ from $U(e^y)$ with the constant and trivial-zero corrections. At $y=\log(p^k)$ its derivative jumps by $\log p/(M\sqrt{p^k})$. The added term $\tau B(y)$, with $B(y)=\sum_j b_j\cos(\gamma_j y)$, is smooth, so every slope jump agrees. At $\log 2$ the ordinate enclosures give $-0.270735<B(\log 2)<-0.270731$. With the reference level and $B(\log 2)$ calibrated, an absolute clock error of at most $\eta$ gives an error below $3.7\eta$ in $\tau$ for $\eta>0$. [Integrated explicit formula](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula) · [Derivation and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7284810974)

Independent control of lag and time sum lets a projected squared overlap detect the slope jump at prime $2$.

**A squared-overlap reading at the path junction ($\log 2$, model example).** The frozen declaration `D5/S3/Zeros/GRH.riemannHypothesis` in [@thm-ou-ch03-imported-rh] places every nontrivial zero at $1/2+i\gamma$. For this preparation use the full signed spectrum, with weight $m_\gamma/(2Z\gamma^2)$ on each mode at $\pm\gamma$, where $m_\gamma$ is the analytic multiplicity and $Z=\sum_{\gamma>0}m_\gamma/\gamma^2$. Let $x_t$ have phases $e^{\pm i\gamma t}$ for real preparation times $t$ relative to a fixed phase origin. In each pair the same orthogonal projector $P_\sigma=(I+\sigma J)/2$ acts on both states, where $J$ exchanges the two signs at each height and $\sigma=\pm1$. Condition on success at both endpoints. For lag $y=t-s$ and time sum $u=s+t$, the squared overlap of the two normalized outputs is

$$
F_\sigma(y,u)=\frac{[C(y)+\sigma C(u)]^2}{[1+\sigma C(u-y)][1+\sigma C(u+y)]},
\qquad C(y)=Z^{-1}\sum_{\gamma>0}\frac{m_\gamma}{\gamma^2}\cos(\gamma y).
$$

The two denominator factors are twice the individual projection success probabilities. Multiplying either output by a nonzero complex scalar leaves $F_\sigma$ unchanged. Put $c=\log 2$. At $u=c/2$ both throughput factors are differentiable at $y=c$. The fidelity derivative therefore jumps by $2[C(c)+\sigma C(c/2)]\Delta C^\prime(c)/[(1+\sigma C(-c/2))(1+\sigma C(3c/2))]$. The explicit formula gives $\Delta C^\prime(c)>0$, and $C(c)+\sigma C(c/2)$ lies in $(-0.34,-0.32)$ for $\sigma=+1$ and $(-0.43,-0.41)$ for $\sigma=-1$. Both jumps are negative. At $u=0$, the identity $P_\sigma x_{-t}=\sigma P_\sigma x_t$ makes both fidelities equal to $1$ at every nonzero lag. The explicit formula gives $C^\prime(v)=(4Z)^{-1}\log v+O(1)$ as $v\downarrow0$, while $C$ is locally Lipschitz near each nonzero lag. If $|C(y)|=1$, every mode has the same sign there, forcing $C(y+v)=\pm C(v)$. At any $y\ne0$ this would reproduce the singularity at zero. Hence both channels have positive throughput and the unprojected fidelity is $C(y)^2<1$.

Take a round sphere with quarter arcs of length one and a static product metric with light speed one. The direct route $e_1\to e_3$ waits $9/4$ and travels at speed $12/13$. The broken route $e_1\to e_2\to e_3$ travels both legs at speed $3/5$. Both finish at coordinate time $10/3$ and proper time $8/3$. At the junction's coordinate time $5/3$, their proper times are $5/3$ and $4/3$. Use the conversion $y=(3c/4)\tau$ to center separately prepared lag scans at $5c/4$ and $c$, respectively.

In each scan fix one channel and read at the prescribed center and at offsets $\pm h$, with $h=1/32$ and nominal sum $u=c/2$. Subtract twice the central fidelity from the sum of the two outside readings, then divide by $h$. Both projection success probabilities exceed $1/3$ at every setting when each time sum may err by up to $1/16384$. If each fidelity reading may also err by up to $1/256$, the broken-route score minus the direct-route score is strictly below $-29/10$ for all four choices of the routes' channels. Using the integrated explicit formula and $\gamma_1>14$, interval arithmetic with the time-sum errors included bounds the score difference before reading errors by $(-5.9,-3.9)$ for the positive broken channel and $(-7.2,-5.0)$ for the negative one. Each bound covers both direct channels. The absolute coefficients of the six reading errors sum to $8/h=256$, so their contribution to the score difference is at most one. [Projection formula and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7304105136)

A compactly supported window can also read four short-arc directions independently. In logarithmic coordinates, put mass $\Lambda(n)/\sqrt n$ at each of $\pm\log n$. Suppose the total duration of the two legs is one of $jh$ for $j=1,2,3,4$, and the right trigram aligns the two orthogonal probe readings so that their signs agree. Write $d_j$ for the probability mass with positive direction minus that with negative direction at the $j$th duration. The single-step reference chooses an independent fair sign at the same duration. Use the kernel $W(t/h)/h$ with $W(u)=(1-(u/r)^2)_+^4$ and $r=1/4$. At $\log p+ih$, take the two-step reading minus the single-step reading and multiply by $2h\sqrt p/\log p$. The coefficient of $d_j$ contributed by the central prime $p$ is exactly $W(i-j)-W(i+j)=\mathbf1_{i=j}$. The normalization accounts for the weight of the central prime.

Let $\Delta_-,\Delta_+$ be the distances from $\log p$ to the nearest other log prime-power site on each side in the two-sided measure, including the negative sites. Starting from scale zero, all four readings equal their respective $d_i$ exactly while $h\le\min\{\Delta_-/(3+r),\Delta_+/(8+r)\}$. Throughout this range each window receives only the central prime's contribution. The denominators come from the two extreme offsets $1-4$ and $4+4$. At $p=127$ the first site to enter is $128=2^7$ on the right. At $p=257$ it is $256=2^8$ on the left. The normalized linear readout of the short-arc directions then has condition number one. Window width also determines the bandwidth needed to reproduce it using the explicit formula with critical-line zeros. At a fixed center, truncating to $|\gamma|\le B/h$ for $B\ge2$ gives a normalized zero tail of $O_p(\log(2+B/h)/B^3)$ by four integrations by parts and the zero count in unit frequency intervals. [Compact windows, neighboring prime powers and the frequency cutoff](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7279752537)

The four directions can still be read separately when the sampling positions are known only to a fraction of the bin spacing. Suppose both preparations are measured at $\log p+(i+b_i)h$, with each $|b_i|\le E<1/2$. Give the window a flat top of height one on $|u|\le E$ and let it vanish for $|u|\ge1-E$. If $h\le\min(\Delta_-/4,\Delta_+/9)$, only the central prime can contribute. Bin $i$ lands on the flat top, while every other bin lies at least $1-E$ from the center. The four readings therefore still give the individual $d_i$. Half a bin is the sharp limit for four independently positioned samples. With alternating shifts of plus and minus half a bin, the first two samples coincide and so do the last two. This leaves at most two independent readings for the four direction masses. Even knowing that the first sign is fair can leave different direction distributions with identical data. [Flat-top windows, an exact half-bin collision and the cost in bandwidth](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7280129512) [Reversing a scan under common linear drift](appendix-c.md#ou-prime-reversed-clock-scans) still distinguishes two preparations with the same absolute displacement law and signed mean. If the window width stays fixed while the bin spacing $h$ shrinks, three mirror bins can cancel to fifth order in the pooled reading. Each bin still has a first-order signal, and the transport distance between the two signed preparations is $h/5$. [Fixed-window example and zero-tail bound](appendix-a-window-cutoffs-and-path-memory.md#ou-appc-pooled-direction-bins)

**Two ordered windows at prime $5$ (worked model).** Join consecutive vertices of $i\to k$ and $i\to j\to k$ by shortest arcs. Use the same constant speed on both routes, allow instantaneous turns, and assign a lag of $\log2$ per edge. For $n=(i+2j+2k)/3$, the squared Hopf projection $\langle qkq^*,n\rangle^2$ is $4/9$ at the shared endpoint $k$. Take a window reading at arrival and another after the common continuation $k\to i$, adding $\log(5/4)$ to both lags. The nominal centers are $\log(5/2),\log5$ for the direct route and $\log5,\log10$ for the broken route.

Use the peak-one cubic spline $F_4$ with half-width $d=(4/5)\log(11/10)$ and allow each center to drift independently by at most $d/4$. In exponential coordinates the window and drift extend by a factor of at most $11/10$ in either direction. The two outer windows have no prime powers in their interiors, and $11$ can only touch the zero-valued boundary of the last window. The middle window sees only $5$. Compute the continuous background integral at the actual center. By the frozen critical-line theorem, each nontrivial zero has the form $1/2+i\gamma$, so the zero sum can be indexed by its signed ordinate. Subtract from that integral the weighted cosine sum over the positive and negative ordinates with multiplicity. The resulting prime-power score is $A(c)=\int F_4((u-c)/d)\,d\mu(u)$, where $\mu$ has mass $\Lambda(m)/\sqrt m$ at $\log m$. [Frozen classical RH statement](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Full-spectrum calibration and spline window](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

Within each ordered pair multiply the corrected scores by a common unknown gain $g\in[g_0,2g_0]$, with $g_0>0$, and add the same unknown offset $q$. The observer receives only the two ordered scores. Subtracting the first reading from the second cancels the offset. A positive difference selects the direct route and a negative difference selects the broken route. Set $m=(23/32)g_0\log5/\sqrt5$, where $23/32$ is the minimum window value over the drift range. The absolute difference is at least $m$ before noise. Absolute errors strictly below $m/2$ in each reading preserve its sign. At $m/2$, the zero-offset records $(0,m)$ and $(m,0)$ can both be moved to their midpoint.

How much drift is tolerable once the last window begins to see the prime $11$? In the same full-spectrum model allow each center to drift independently by at most $sd$, $0\le s\le1$. Write $w_n=\Lambda(n)/\sqrt n$, $A=w_5 F_4(s)$ and $J=w_{11}F_4(5/4-s)$. The first window always scores zero and the middle window has minimum score $A$. Only the prime powers $9,11$ can enter the last window, on opposite sides of its center. The atom at $11$ is closer and heavier, giving maximum score $J$. Independent drifts attain the required pair of extrema simultaneously. The minimum ordered difference on the direct route is $D=g_0 A$. On the broken route the maximum $U$ is $g_0(J-A)$ for $J\le A$ and $2g_0(J-A)$ for $J>A$. The differences from either preparation fill an interval, and the unknown offset translates each record arbitrarily along $(1,1)$. When $D>U$, a threshold of $(D+U)/2$ tolerates any per-reading absolute error strictly below $(D-U)/4$. At equality the records can meet. When $D\le U$, even noiseless records can coincide.

The zero threshold loses strict sign discrimination at $J=A$. The optimal threshold continues to discriminate until $J=3A/2$. Both crossings lie in $1/2<s<3/4$, where the two spline values are $2(1-s)^3$ and $2(s-1/4)^3$. With $\alpha_\lambda=(\lambda w_5/w_{11})^{1/3}$, the solution of $J=\lambda A$ is $s_\lambda=(\alpha_\lambda+1/4)/(1+\alpha_\lambda)$. For $\lambda=1,3/2$ these are $0.62472014$ and $0.65002447$, respectively. At $s=5/8$, for example, either route can give a positive difference, while the optimal threshold still tolerates absolute errors of $0.01880g_0$ per reading. [Drift thresholds, sharp error radius and window checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318777759)

The finite spectrum has its own measurable boundary. Retain the 111 pairs with $|\gamma|\le256$ and the same center-dependent background. Each finite cosine score now needs its actual extrema, including the first window that nominally contains no prime power. Write $[l_j,h_j]$, $j=1,2,3$, for the three score ranges in order and put $v=l_2-h_1$, $w=h_3-l_2$. Dividing by $g_0$, the minimum direct difference is $\min(v,2v)$ and the maximum broken difference is $\max(w,2w)$. On the positive axis the background expands as $e^{u/2}-\sum_{k\ge1}e^{-(2k+1/2)u}$. Integrating term by term against the spline and bounding the finite cosine sum gives an absolute second derivative below $4400$ with respect to the window center. Linear interpolation on a mesh of spacing $h$ therefore misses the score by at most $4400h^2/8$. Using 4096 cells per window puts the supremal drift ratio for noiseless finite-spectrum discrimination between $0.64986$ and $0.64987$. The normalized gap between the two endpoints exceeds $0.000020647$ at $s=0.64986$ and is below $-0.000007036$ at $s=0.64987$. At $s=5/8$, a 1024-cell enclosure places the normalized gap in $[0.074064129510,0.074092718100]$. Dividing by four gives a sharp per-reading radius between $0.0185160g_0$ and $0.0185232g_0$. [Finite zero sum, background tail and continuous-center enclosures](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318909121)

Return to the original drift $s=1/4$ and its margin $m=(23/32)g_0w_5$. With only $|\gamma|\le256$ and the full-spectrum weights, the zero-count bound gives a truncation error below $0.019g$ per reading. An additional instrument error of at most $g_0/5$ per reading keeps the total error below $0.238g_0<m/2$. [Zero count, truncation bound, and reproducible calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7302831890)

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

`MODEL` Use the frozen critical-line theorem and count all paired zero ordinates with multiplicity in the real characteristic function $F_\eta$ of the centered Poisson preparation. Suppose an instrument scans a positive lag interval along a control coordinate $u$, reporting $Y(u)=aF_\eta(b+vu)+B(u)$. The constants $a,v$ are positive, the lag origin $b$ is unknown and the background $B$ has a continuous first derivative. The explicit formula gives a derivative jump of height $H_i=av(\eta/Z)\Lambda(n_i)/\sqrt{n_i}$ at $b+vu_i=\log n_i$ for each prime power $n_i$. The factor $v$ comes from differentiation in the control coordinate. [Frozen critical-line declaration](https://github.com/the-omega-institute/trureturing/blob/51b3225a38a341ff6436cd5f8851868f0d52d311/D5/S3/Zeros/GRH.lean#L18) · [Explicit formula and local slope jumps](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Select three equally spaced jump positions $u_1<u_2<u_3$ in the scan, allowing other jumps between them. Equal spacing gives the integer identity $n_2^2=n_1n_3$. Unique factorization forces all three to be powers of the same prime $p$ with exponents in arithmetic progression, of positive integer step $k$. Hence
$$
r=(H_1/H_2)^2=p^k,\qquad H_2^2=H_1H_3,\qquad
v=\frac{\log r}{u_2-u_1}.
$$
The measured $r$ determines the prime and exponent step, leaving the starting exponent unknown. The amplitude, spectral normalization and lag origin all cancel. If two scans share a gain $g$ and $v=g\Theta$, measuring $v_0$ on the direct and orthogonally broken reference paths with known frame difference $\Theta_0=2\arctan(1/5)$ gives the unknown angle as $\Theta_0v/v_0$. The two scans may have different backgrounds. This reading uses a positive angle and assumes the stated affine relation between control and lag. [Geometric calibration from the right corner](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-small-native-latitude-trace)

Suppose $n_i\le M$, $v\le V$, and each actual jump has been located within $\epsilon$ of its reported position $\tilde u_i$. The following strict criterion upgrades approximate equal spacing to exact equal spacing.
$$
V\bigl(|\tilde u_1-2\tilde u_2+\tilde u_3|+4\epsilon\bigr)
 <\log\!\frac{M^2}{M^2-1}.
$$
If $n_1n_3$ and $n_2^2$ are distinct integers, each at most $M^2$, their logarithms differ by at least the right-hand side. If the measured heights at the located jumps also have relative error at most $0\le e<1$, the true $r$ lies between $(\tilde H_1/\tilde H_2)^2$ multiplied by $((1-e)/(1+e))^2$ and by its reciprocal. If this interval contains a single positive prime power, it identifies $p^k$. The error conditions concern the positions and heights of individually located jumps.

Once the speed is known, a jump belonging to another prime can also recover the origin. At a fourth selected jump $u_4$ compute $x=\exp(v(u_4-u_1))$. Its true value is $n_4/n_1$. Write it in lowest terms as $a_4/b_4$. If $a_4>1$ has a prime divisor different from $p$, the two labels are coprime, so $a_4=n_4$ and $b_4=n_1$. Then $b=\log b_4-vu_1$, and the first jump height gives the amplitude $a=H_1 Z\sqrt{b_4}/(v\eta\log p)$. For example, if the chosen triple comes from $4,8,16$ and the fourth jump comes from $9$, the exponentiated relative position is $9/4$. Its denominator identifies the first label as $4$. With only selected jumps of a single prime and unknown amplitude, adding $j$ to every exponent, adding $j\log p$ to the lag origin, and multiplying the amplitude by $p^{j/2}$ preserves all the selected positions and heights.

For a finite-precision version, bound all labels by an integer $M\ge2$. Enclose $x$ from the position and speed intervals. Distinct reduced fractions with different denominators at most $M$ are separated by at least $1/(M(M-1))$, since their cross products differ by a nonzero integer. Fractions with the same denominator differ by at least $1/M$. Thus an interval narrower than $1/(M(M-1))$ contains at most one positive fraction with numerator and denominator at most $M$. Enumerating that fraction and checking its numerator's prime divisors implements the origin recovery above.

With calibrated speed and unknown origin, retaining all three measured positions can tolerate more error than retaining only their second difference. Fix $v>0$ and a label bound $M$. Let $\mathcal A$ contain the strictly increasing triples of prime powers with $n_1n_3=n_2^2$, and $\mathcal N$ the other strictly increasing triples of prime powers. Each located position can have an independent error bounded by $\epsilon$. When both classes are nonempty, define
$$
R_M=\min_{\boldsymbol n\in\mathcal A,\boldsymbol m\in\mathcal N}
\frac{\max_i(m_i/n_i)}{\min_i(m_i/n_i)},\qquad
D_M=\min_{\boldsymbol m\in\mathcal N}
\frac{\max(m_1m_3,m_2^2)}{\min(m_1m_3,m_2^2)} .
$$
Using all three positions, uniform discrimination is possible exactly for $\epsilon<\log R_M/(4v)$. Indeed, the coordinate differences between two triples are $v^{-1}\log(m_i/n_i)$ plus a common constant. Choose this constant so the largest and smallest differences are negatives of each other. The least maximum distance is then $\log(\max_i(m_i/n_i)/\min_i(m_i/n_i))/(2v)$, and the error boxes first intersect at half that distance. Using only $\tilde u_1-2\tilde u_2+\tilde u_3$ gives the threshold $\epsilon<\log D_M/(8v)$, because the errors in that statistic fill $[-4\epsilon,4\epsilon]$.

`CERT` For $M=32$, enumerate $n=p^k\le32$ and group the ordered triples. Exactly five belong to $\mathcal A$. Comparing the two minima by integer cross multiplication gives $R_{32}=32/31$, attained by $(2,4,8)$ and $(8,16,31)$, and $D_{32}=289/288$, attained by $(9,17,32)$. At each threshold a midpoint record is compatible with both classes, so the bounds are sharp for their respective observables.

<a id="jump-observer-clock-mixture"></a>

**Can four prime powers test a population of unlabelled observer clocks?** `MODEL` Control the master delay $t$. Each acquisition draws a constant rate $\nu=0,1,1/2,1/3$ independently of the other acquisitions and of the spectral sample. Let $w_0$ be the fraction of stopped clocks and $w_d$ the fraction running at $1/d$. The fractions are nonnegative and sum to one. In the centered Poisson preparation of width one, set $Y(s)=2\sum_{\gamma>0}\cos(\gamma s)/(1+\gamma^2)$, counting positive ordinates with multiplicity. With a known delay origin the instrument measures the mean $G(t)=w_0Y(0)+\sum_{d=1}^3w_dY(t/d)$. Multiply a normalized cosine mean by the calibrated $Y(0)$ first. The cited frozen declaration places the real part of each nontrivial zero at $1/2$. The experiment specifies the rates and the sampling law. [Critical-line declaration](https://github.com/the-omega-institute/trureturing/blob/51b3225a38a341ff6436cd5f8851868f0d52d311/D5/S3/Zeros/GRH.lean#L18) · [Explicit formula for paired zeros](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Put $t_n=n\log2$ and $J_n=2^{n/2}[G'(t_n+)-G'(t_n-)]/\log2$. Rate $1/d$ moves the lag of a prime power $p^k$ from $k\log p$ to $dk\log p$ and scales the derivative jump to $(\log p)p^{-k/2}/d$. Unique factorization gives
$$
J_n=\sum_{\substack{d\in\{1,2,3\}\\ d\mid n}}\frac{w_d}{d}\,2^{(n-n/d)/2}.
$$
The jumps at $2,4,8$ yield $w_1=J_1$, $w_2=\sqrt2(J_2-J_1)$ and $w_3=\tfrac32(J_3-J_1)$, leaving $w_0=1-w_1-w_2-w_3$. All four values must be nonnegative. The separate reading at $64$ must satisfy $R=J_6-2J_2-2J_3+3J_1=0$. If a fraction $h$ instead runs at $1/6$ and the original fractions now satisfy $w_0+w_1+w_2+w_3=1-h$, then $R=2\sqrt2\,h/3$. Other instrument errors can also give a nonzero residual. These four jump heights give identical readings for an extra $1/5$ clock and a stopped clock of the same weight. [Guinand–Weil explicit formula, Carneiro and Milinovich, Lemma 2.2](https://www.math.bas.bg/mathmod/Proceedings_CTF/CTF-2023/files_CTF-2023/05-Carneiro-Milinovich.pdf)

`CERT` At each $t_n$ replace the jump height by $D_n=[G(t_n-\delta)-2G(t_n)+G(t_n+\delta)]/\delta$ and apply the same scale factor to obtain $\widehat J_n$. Take $0<\delta\le0.01$. Even with the $1/6$ clocks, only the center can carry a jump in each window, since every jump is at the logarithm of an integer and $\log(65/64)>0.01$. The full-spectrum bound is $|Y(s)|\le Y(0)<0.04614$. The continuous part of $Y''$ is $Y-B$ there, with $B(s)=2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})$. For $d\le3$ one has $0.22<t/d<4.17$, giving $|Y-B|\le0.047+2\cosh(4.17/2)+(1-e^{-0.44})^{-1}<12$. For $d=6$ one has $t/d>0.11$. Replacing $0.44$ by $0.22$ in the denominator exponent and multiplying by $d^{-2}$ still gives a bound below $12$. Integration against the triangular window therefore contributes at most $12\delta$. If each of the twelve raw readings is within $\epsilon$ of its true mean, then
$$
|\widehat R-R|\le \frac{12+7\sqrt2}{\log2}\left(12\delta+\frac{4\epsilon}{\delta}\right).
$$
Call this bound $E$. An observation with $|\widehat R|>E$ rejects the catalogue. In the model with a single extra rate $1/6$, the condition $h>3E/\sqrt2$ guarantees detection even at the worst allowed error. At $\delta=10^{-5}$ and $\epsilon=3\cdot10^{-10}$ the right side is below $0.007583$. A $10\%$ fraction at rate $1/6$ gives $R=\sqrt2/15>0.09428$, so the error intervals of the two models are disjoint. If the only error comes from independently sampled cosine records, each of the $m$ observations per setting lies in $[-Y(0),Y(0)]$. Hoeffding’s inequality and a union bound over the twelve means give joint success probability at least $1-\alpha$ when $m\ge 2Y(0)^2\epsilon^{-2}\log(24/\alpha)$. At $\alpha=0.05$ and $Y(0)<0.04614$, a conservative sufficient budget is $3\cdot10^{17}$ records per setting. [Full-spectrum normalization bound](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)

<a id="jump-clock-prime-divisor-inverse"></a>

**What can a single prime-power sequence recover when all running rates are reciprocal integers?** `MODEL` In the [independent rate mixture](#jump-observer-clock-mixture) allow rates $1/d$ for $d=1,\ldots,D$ and a stopped remainder. Fix a prime $p\ge5$, put $z=p^{-1/2}$, and let $J_n$ be the right-minus-left derivative jump of the unnormalized mean $G$ at $n\log p$, divided by $z\log p$. Unique factorization of prime powers and the derivative factor for rate $1/d$ give
$$
J_n=\sum_{d\mid n} a_d z^{n/d-1},\qquad a_d=w_d/d,
$$
with zero coefficients outside the catalogue. The coefficient of $a_n$ is one in row $n$; every other unknown has smaller index. Subtract the contributions already recovered to obtain $a_n$. At the settings $n\le N$, a running clock of denominator greater than $N$ makes the same jump contribution as an equal mass of stopped clocks.

`ARGUED` Suppose each normalized jump has absolute error at most $\eta$. Write $E$ for the largest error in the first $N$ reconstructed coefficients. The proper-divisor weights in each row sum to at most $\sum_{k\ge2}z^{k-1}=z/(1-z)<1$, giving $E\le\eta+Ez/(1-z)$. For $n\le\min(N,D)$ this yields
$$
|\widehat w_n-w_n|\le n\,\frac{1-z}{1-2z}\,\eta .
$$
For example, with $p=17$ and raw derivative-jump error $e$, the right side is less than $2.15\,n e$. The order of the loss in $n$ is necessary. With settings restricted to $n\le D$, move mass $h$ from stopped clocks to rate $1/D$. Only the last normalized jump changes, by $h/D$. Even with all recursion coefficients known, the change in the largest-denominator weight can be $D$ times the jump discrepancy. These bounds start with errors in the measured derivative jumps. Errors in three-point mean readings must first be converted to jump units.

<a id="jump-observer-clock-spectral-sampling"></a>

**Can repeated readings of one observer reduce the sample budget for the four-jump test?** `MODEL` Use the [four-rate clock residual](#jump-observer-clock-mixture). Each record holds one unknown rate $\nu\in[0,1]$ and one identified zero fixed across twelve control delays $u$, returning the conditional cosines $\cos(\nu\gamma u)$. The records are independent, and the rate and ordinate are independent. Broaden the zero preparation to width $\kappa=2/\delta$. Write $T(a)=\sum_\gamma(a^2+\gamma^2)^{-1}$ and sample an ordinate with law $Q_\kappa(\gamma)=1/[T(\kappa)(\kappa^2+\gamma^2)]$, counting both signs with multiplicity. The apparatus must read a conditional cosine at each delay within a record. Independent binary clicks would require an additional noise term in the following recordwise cancellation bound.

`ARGUED` For $n=(6,2,3,1)$ set $b_n=(8,-4,-4\sqrt2,3\sqrt2)/\log2$ and $A=\sum|b_n|$. Write $C(u)=\cos(\nu\gamma u)$ and $\Delta_\delta^2 C(t)=C(t-\delta)-2C(t)+C(t+\delta)$. Record
$$
Z=\frac{T(\kappa)(\kappa^2+\gamma^2)}{1+\gamma^2}\sum_n b_n\frac{\Delta_\delta^2 C(t_n)}{\delta}.
$$
In the expectation the sampling law $Q_\kappa$ cancels the change of weight, so $\mathbb EZ$ equals the three-point residual $R_\delta$ at spectral width one. Since $|\Delta_\delta^2 C|\le4\min(1,\gamma^2/\kappa^2)\le8\gamma^2/(\kappa^2+\gamma^2)$, we have $|Z|\le8AT(\kappa)/\delta$ without labelling the clock rate. For $s=a+1/2>1$ put $U(a)=1/s+1/(s-1)+\tfrac12\log(s/(2\pi))$. The paired Hadamard product gives $aT(a)=(\xi'/\xi)(s)\le U(a)$, using $\zeta'(s)/\zeta(s)\le0$ and $\psi(s/2)\le\log(s/2)$ in the upper bound. Thus $|Z|\le4AU(\kappa)$ grows at most logarithmically in $1/\delta$. [Prime-side normalization estimate](#readout-ou-local-prime-jump-density)

`CERT` At $\delta=10^{-5}$ and $\kappa=200000$, one has $|Z|<655.154$. Hoeffding’s inequality for $2\cdot10^9$ independent records gives $|\overline Z-R_\delta|\le0.04$ with probability above $0.95$. If a complete catalogue through $|\gamma|\le H$ is used, draw from the conditional law and replace $T(\kappa)$ in $Z$ by the sum $T_H(\kappa)$ over that catalogue. The mean is then the unnormalized truncated residual. Its omitted tail is at most
$$
\frac{4A}{\delta}\sum_{|\gamma|>H}\frac{1}{1+\gamma^2}
\le\frac{8A\,T(H)}{\delta}\le\frac{8A\,U(H)}{H\delta}.
$$
The first bound uses $|\Delta_\delta^2 C|\le4$ and the second uses $\gamma^2>H^2$. For $H=10^{11}$ the tail bound is below $0.002969$. The curvature bias across the four windows is at most $12A\delta<0.003792$. Their sum with $0.04$ stays below $\sqrt2/30$, half the residual separation between the original catalogue and one containing ten percent of clocks at rate $1/6$. Thresholding at that midpoint gives a $95\%$ test for the two classes. The remaining error allowance in residual units is about $0.0003804$. If each cosine has absolute error at most $e$ and the weights are exact, an additional allowance of $4Ae\,\max_{|\gamma|\le H}[T_H(\kappa)(\kappa^2+\gamma^2)/(1+\gamma^2)]/\delta$ covers these errors. This budget requires repeatable records, calibrated cosines, and the stated complete catalogue or a full-spectrum sampler. The frozen declaration supplies the real parts of the zeros. Ordinates and instrument readings are separate inputs.

## C.9.7.4 Can two prime powers measure curvature of a nonlinear clock? {#jump-nonlinear-clock-curvature}

`MODEL` Allow a smooth lag $s(u)>0$ with $s'(u)>0$ throughout the observation window. The amplitude $a>0$ is constant and the background has a continuous first derivative. Independently identify two jump labels $n_i=p_i^{k_i}$ and put $D_i=H_i\sqrt{n_i}/\log p_i$. Differentiation of $aF_\eta(s(u))$ gives $D_i=(a\eta/Z)s'(u_i)$. Thus
$$
\rho=D_2/D_1=s'(u_2)/s'(u_1),\qquad
\bar v=\frac{\log(n_2/n_1)}{d},\qquad d=u_2-u_1>0 .
$$
The heights give the ratio of endpoint speeds. The logarithmic separation of the prime powers gives the mean speed across the interval. If the clock is quadratic throughout the window, its derivative is affine and the two endpoint speeds average to $\bar v$. Hence
$$
s'(u_1)=\frac{2\bar v}{1+\rho},\qquad
s'(u_2)=\frac{2\rho\bar v}{1+\rho},\qquad
s''=\frac{2\bar v(\rho-1)}{d(1+\rho)}.
$$
Together with $s(u_1)=\log n_1$, these data recover the entire quadratic clock. Either height then recovers the amplitude. For example, labels $4,16$ at $u_1=0,u_2=1$ with $\rho=3$ give $s(u)=\log4+(\log2)(u+u^2)$.

For a general smooth clock, $\rho\ne1$ still rules out constant speed throughout this interval, while $\rho=1$ allows variation in the interior. Adding $c(u-u_1)^2(u-u_2)^2$ to any strictly increasing quadratic clock on the closed interval preserves positive derivative for sufficiently small $|c|$ if the original derivative is positive there. Both selected jump positions and heights are exactly preserved. Extending these endpoint data to a curvature profile therefore requires a specified clock family.

`ARGUED` For a general clock, equal normalized jump heights improve the error bound for linear interpolation. Put $d=u_2-u_1$ and $v=(\log n_2-\log n_1)/d$, and let $\ell(u)$ be the line through the endpoint readings. Assume $s'$ has Lipschitz constant at most $L$ on this interval. The two positions alone give $|s(u)-\ell(u)|\le Lx(d-x)/2$ for $x=u-u_1$. If the heights also give $D_1=D_2$, even with unknown instrument amplitude the pointwise bound improves to
$$
|s(u)-\ell(u)|\le \frac{L}{4}x(d-x).
$$
For $f=s-\ell$, the endpoint values vanish and $f'(u_1)=f'(u_2)$, giving $\int_0^d f''(u_1+t)\,dt=0$. Integrating twice gives $f(u_1+x)=-\int_0^dG_x(t)f''(u_1+t)\,dt$, where $G_x(t)=\min(x,t)(d-\max(x,t))/d$. This triangular kernel has maximum $H=x(d-x)/d$. For uniform $t$ its values are uniform on $[0,H]$. Subtracting $H/2$ from the kernel leaves the integral unchanged, and $\int_0^d|G_x-H/2|\,dt=dH/4$. This proves the pointwise bound, whose maximum is $Ld^2/16$.

For $0<x<d$ set $f''(u_1+t)=L\,\operatorname{sign}(G_x(t)-H/2)$ and choose the integration constants to give zero endpoint values. This attains the pointwise bound, and reversing the sign attains the other extreme. At $x=d/2$ the extremizers have $f'=0$ at both endpoints and $|f'|\le Ld/4$ throughout. Thus when $v>Ld/4$, both $\ell+f$ and $\ell-f$ have positive speed and give identical endpoint locations and jump heights at the same amplitude. Their midpoint readings differ by $Ld^2/8$. Any estimator using only those endpoint data therefore incurs worst-case midpoint error at least $Ld^2/16$.

`ARGUED` If the endpoint speed difference is known only to satisfy $|s'(u_2)-s'(u_1)|\le B$, the same calculation gives a bound that varies continuously with precision. For $L>0$ let $b=\min(1,B/(Ld))$. Then
$$
|s(u)-\ell(u)|\le \frac{Lx(d-x)}4(1+2b-b^2).
$$
Subtract $\tau=H(1-b)/2$ from the triangular kernel and use $|\int f''|\le\min(B,Ld)$ for the constant part. The remaining contribution is bounded by $L\int|G_x-\tau|$. Uniformity of the kernel values makes the sum exactly the displayed bound. Taking $f''=\pm L\,\operatorname{sign}(G_x-\tau)$ attains the pointwise bound in this function class. At the midpoint these extremizers have $|f'|\le Ld(1+b)/4$. If the mean speed exceeds that value, both signs of the perturbation give monotone clocks. Sharpness here uses the coarsened constraint $|\Delta s'|\le B$. More precise endpoint heights may give additional information.

For example, with unknown common amplitude the height ratio $\rho=D_2/D_1$ gives a usable $B$. Each endpoint speed differs from the interval mean $v$ by at most $Ld/2$, so one can take $B=(v+Ld/2)\min(|\rho-1|,|\rho^{-1}-1|)$. If only a positive interval for $\rho$ is known, take the supremum of the expression over that interval.

`ARGUED` For nonnegative scan speed, the sharp bound is smaller than $Ld^2/16$ when $0<v<Ld/4$ and equals it at $v=Ld/4$. Suppose $L>0$, $0<v\le Ld/4$, and the normalized endpoint jump heights agree with unknown overall amplitude. Put $H=\sqrt{vLd}$. The worst uniform error of the straight interpolant is
$$
\sup_s\|s-\ell\|_\infty=\frac{(H-v)^2}{L}.
$$
To find the scans responsible for this error, extend the velocity periodically around a circle of circumference $d$, using the equality of its endpoint values. Fix an observation arc of length $x$ and average the speed with its reflection about the arc midpoint. Both the total integral and the arc integral are preserved. Write the resulting profile as $w(r)$ at distance $r$ from that midpoint. The triangular profile $q(r)=\max(H-Lr,0)$ has the same total integral. Where $q>0$, the Lipschitz bound makes $w-q$ nondecreasing. On the remaining interval $w-q\ge0$. Equal total integrals then imply that the integral of $w$ over every centered subarc is at most that of $q$. Centering $q$ attains the bound in the class of nonnegative velocities. Define $F(x)=2\int_0^{x/2}q(r)\,dr-vx$. Applying the arc bound to both the arc and its complement places the interpolation error in $[-F(d-x),F(x)]$. The maximum of $F$ occurs at $x=2(H-v)/L$ and gives the displayed sharp bound.

An estimator free to choose its interpolant can take the midpoint of this interval at each position and add it to $\ell$. Since $F$ is concave, the largest half-width is $F(d/2)$. Centering the triangular velocity on the first and second semicircles gives two clocks with identical endpoint speeds and midpoint readings separated by $2F(d/2)$. Mixing both velocities with an arbitrarily small fraction of the constant speed $v$ makes both strictly positive. The same instrument amplitude then gives the same positive endpoint heights for both clocks. Thus $F(d/2)$ is the minimax uniform error with unknown overall amplitude. It equals $vd/2$ for $0<v\le Ld/16$ and $d(H-v)/2-Ld^2/16$ for $Ld/16\le v\le Ld/4$. For instance, at $L=d=1$ and $v=1/64$, the worst error drops from $49/4096$ for the straight interpolant to $1/128$ for the pointwise midpoint. The bounds describe the closure of the possible readings. When an extreme velocity vanishes on an interval, mixing it with the constant speed approaches the bound with positive speeds. For any prescribed equal positive readings, a single positive gain can match both velocities in each mixed pair.

## C.9.7.5 How do three noisy function values recover a jump height? {#jump-noisy-function-values}

`ARGUED` The calibrations above use derivative jump heights. If the instrument reports function values, a known jump center admits a worst-case error calculation. Translate that center to $0$ and take an interval $[-w,w]$ containing no other jump. Let the true curve $f$ be continuous with derivative Lipschitz constant at most $L>0$ on each side. Each reported function value has absolute error at most $\delta>0$. To estimate $H=f'(0+)-f'(0-)$, take
$$
h=\min(w,2\sqrt{\delta/L}),\qquad
\widehat H=\frac{Y(h)-2Y(0)+Y(-h)}h .
$$
Each secant slope differs from its one-sided derivative by at most $Lh/2$, and the three reading errors contribute at most $4\delta/h$. Thus $|\widehat H-H|\le Lh+4\delta/h$. This is the smallest worst-case error guaranteed on the stated local function class, even if the entire interval is observed. When the window is wide enough it equals $4\sqrt{L\delta}$.

For sharpness put $f_*(\pm x)=-\delta+(2\delta/h+Lh/2)x-Lx^2/2$ for $0\le x\le h$. Since $h\le2\sqrt{\delta/L}$, this curve increases from $-\delta$ to $\delta$ as $x$ increases. If $h<w$ its slope reaches zero at $h$, so extend it as the constant $\delta$. The curve satisfies $|f_*|\le\delta$ on the whole interval and its jump at the center is exactly $Lh+4\delta/h$. Both $f_*$ and $-f_*$ admit the identically zero observation, forcing this error on any estimator. Adding the same sufficiently large multiple of $|x|$ to both curves gives an example with two positive jump heights. The sharp bound allows the local background to vary. Extra information about the full prime spectrum or the explicit-formula background can impose additional constraints.

### Can four whole-lap readings locate a prime power between grid points? {#jump-native-lap-grid}

`MODEL` Fix the half-angle parameter of each leg of a native right-corner loop at $t=1/2$. Traversing a full lap in either direction costs $\tau=4K\log(5/3)$. Let the detector convert **elapsed clock time** to delay with calibrated gain $g>0$ and known origin. Within each trial, retain one signed ordinate $\Gamma$ from the centered Poisson preparation across all $k$ laps. The mean cosine of $g\Gamma k\tau$ is $F_\eta(kd)$ with $d=g\tau$. Traversal direction and the final frame therefore leave the sample times unchanged. Take four consecutive points $s_{j-1},s_j,s_{j+1},s_{j+2}$ with $s_k=kd$ and $s_{j-1}>0$. Calibrate the width $\eta>0$ and smooth forcing, leaving both local homogeneous coefficients free. Suppose that after subtracting any known neighboring jumps, the union $(s_{j-1},s_{j+2})$ of the two windows contains one jump of unknown height $J>0$ at $s_j+x$, $0\le x\le d$. [Native loop clock](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget) · [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Prime-power explicit formula for paired zeros](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Put $D=\eta d$. Apply the three coefficients $(1,-2\cosh D,1)$ at each of the two centers $s_j,s_{j+1}$ and subtract the calibrated forcing response. In the raw $F_\eta$ units this adds $(\eta/Z)\int_{-d}^d W_d(u)B(s_k+u)\,du$ at center $s_k$, with the smooth forcing $B$ and window $W_d$ in the linked explicit formula. The hyperbolic sine window gives the residuals $U=J\sinh(D-\eta x)/\eta$ and $V=J\sinh(\eta x)/\eta$. Hence
$$
 P=U+e^D V,\qquad M=U+e^{-D}V,\qquad
 x=\frac{\log(P/M)}{2\eta},\qquad J=\frac{\eta\sqrt{PM}}{\sinh D}.
$$
Indeed $P,M=(J\sinh D/\eta)e^{\pm\eta x}$, both positive even at the cell endpoints. Three consecutive raw readings give only one difference that annihilates the homogeneous solutions. Moving an interior jump and rescaling its height can preserve that difference. The two free homogeneous coefficients then match all three raw readings. If the spacing or absolute origin is unknown, the lap counts alone do not assign an absolute logarithmic position.

If each raw reading has absolute error at most $\delta$, put
$$
 r=\frac{2\eta\cosh D\,(1+e^D)\delta}{J\sinh D}.
$$
For $r<1$, inserting the four noisy readings gives $|\widehat x-x|\le\operatorname{artanh}(r)/\eta$ and $|\widehat J/J-1|\le r$. The coefficients of the four raw errors in $P$ are $(1,-e^{-D},-e^{2D},e^D)$. Replacing $D$ by $-D$ gives the coefficients for $M$. Together with $0\le x\le d$, these rows bound both relative errors by $r$. A known lower bound on the jump height can replace $J$ in this sufficient bound.

`CERT` Take $gK=1/16$ and $\eta=4$, so $4d=\log(5/3)$. Since $(5/3)^5<2^4<(5/3)^6$ and $(5/3)^7<3^4$, only $\log2$ lies between laps four and seven among prime-power positions. No positive integer lap lands on the logarithm of an integer, since $(5/3)^k$ would then be an integer fourth power. Substitution of $e^{4x}=2^4(3/5)^5=3888/3125$ gives $P/J=2592/15625$ and $M/J=625/5832$. The four samples recover $\log2$ between laps five and six and its jump height, which in the explicit formula is $\eta\log2/(Z\sqrt2)$.

`ARGUED` Isolation requires independent information. If a cell contains several positive jumps $(x_a,J_a)$, their contributions to all lattice readings on either side depend only on $\sum_a J_a e^{\pm\eta x_a}$. Indeed, the causal response of each jump vanishes before its position and equals $J_a\sinh(\eta(s-s_j-x_a))/\eta$ afterward. Two jumps of height $J_0$ at offsets $d/4,3d/4$ give exactly the same readings at every integer lap as one of height $2J_0\cosh(D/4)$ at $d/2$. A continuous delay scan separates the three positions. This ambiguity concerns a local model with arbitrary jumps. The prime-power catalogue can independently establish how many jumps lie in a particular window.

<a id="jump-native-lap-two-widths"></a>

Can measurements on that same lap grid test whether the cell contains more than one jump location? Prepare two Poisson half-widths $0<\eta_1<\eta_2$ and keep the same cell, positive masses and elapsed-clock gain. For a prime power $m_a$ at offset $x_a$, the explicit formula gives $J_a(\eta)=\eta b_a/Z_\eta$, where $b_a=\Lambda(m_a)/\sqrt{m_a}$ is common to the two preparations. Account for neighboring jumps and the smooth forcing separately at each width. With $U_\eta,V_\eta$ the two residuals from the four settings, form
$$
S_\pm(\eta)=\frac{Z_\eta}{\sinh(\eta d)}(U_\eta+e^{\pm\eta d}V_\eta)
=\sum_a b_a e^{\pm\eta x_a},\qquad P(\eta)=S_+(\eta)S_-(\eta).
$$
A common change of origin for the offsets cancels in the product. For a nonempty cell, $P(\eta_2)=P(\eta_1)$ holds exactly when all its mass lies at one location. Indeed $P(\eta)=\sum_a b_a^2+2\sum_{a<b}b_ab_b\cosh(\eta(x_a-x_b))$. Every separated pair makes a strictly positive contribution to the difference. The power series of the hyperbolic cosine gives
$$
P(\eta_2)-P(\eta_1)\ge
(\eta_2^2-\eta_1^2)\sum_{a<b} b_ab_b(x_a-x_b)^2 .
$$
For two fixed positive masses approaching one another, the ratio of the two sides tends to one. Disjoint certified product intervals with the higher-width interval above the lower-width interval therefore detect distinct locations. A uniform positive margin requires additional information about the masses and their separation.

`CERT` Take $d=1/21$ and $j=72$ by calibrating $g=1/(21\tau)$. The four sample times $71/21,\ldots,74/21$ bracket just $\log31$ and $\log32$, both in the central cell. The preceding and following prime powers are $29$ and $37$. For widths $1,2$, set $t=32/31$ and use $\cosh(\log t)=(t+t^{-1})/2$. The product difference is exactly $(2977/984064)b_{31}b_{32}$, about $0.0002286250$. Here $b_{31}=\log31/\sqrt{31}$ and $b_{32}=\log2/\sqrt{32}$.

### Can two Poisson widths locate two unknown jumps? {#jump-native-four-moment-inverse}

`MODEL` In the [two-width lap experiment](#jump-native-lap-two-widths), use widths $\eta,2\eta$ and retain both residuals separately at each width. Suppose the calibrated cell contains one or two distinct positions $s_i$ with positive weights $b_i$. In the explicit formula $b_i=\Lambda(e^{s_i})e^{-s_i/2}$. After restoring the known cell origin and removing each width's normalization, the same arithmetic weights and positions in both preparations give $A=M_{-2},B=M_{-1},C=M_1,D=M_2$, where $M_k=\sum_i b_i z_i^k$ and $z_i=e^{\eta s_i}$. The products $AD$ and $BC$ used in the preceding test discard the individual moment values.

`ARGUED` The missing total weight $T=M_0$ is the unique root in $[0,\sqrt{BC}]$ of
$$
 f(T)=T^3-(AD+2BC)T+AC^2+B^2D=0.
$$
The symmetric matrix with rows $(A,B,T),(B,T,C),(T,C,D)$ is a sum of at most two rank-one matrices $b_i(z_i^{-1},1,z_i)^{\mathsf T}(z_i^{-1},1,z_i)$. Its determinant is $-f(T)$. Cauchy–Schwarz gives $T^2\le BC$. The two-width product inequality gives $AD\ge BC$, strictly for distinct positions, so $f'(u)\le BC-AD$ on the interval and $f$ is strictly decreasing in its interior.

Put $H=AT-B^2$. For a single position $H=0$, $z=C/T$, and its weight is $T$. For two positions $H=b_1b_2(z_1^{-1}-z_2^{-1})^2>0$. Their nodes are the roots $z_1<z_2$ of
$$
 z^2-\frac{AC-BT}{H}\,z+\frac{BC-T^2}{H}=0 .
$$
Indeed the moments obey $M_{k+2}=(z_1+z_2)M_{k+1}-z_1z_2M_k$ for $k=-2,-1$. Now $s_i=\log z_i/\eta$, $b_1=(z_2T-C)/(z_2-z_1)$ and $b_2=T-b_1$. Both divisions show the loss of resolution as nodes merge.

`CERT` At $\eta=1$ choose grid spacing $d=10/77$ and center index $j=16$. The union of the two windows is $(150/77,180/77)$, and the middle cell $(160/77,170/77)$ contains $\log8,\log9$. Its guards contain no additional prime power. The four exponentials at the grid boundaries respectively lie in $(7.014,7.016),(7.987,7.989),(9.095,9.097),(10.356,10.358)$. These brackets follow from the degree-$24$ exponential series with the positive tail bounded by $(x^{25}/25!)/(1-x/26)$. With $b_8=\log2/\sqrt8$ and $b_9=\log3/3$ the cubic returns $T=b_8+b_9$, and the node polynomial is exactly $z^2-17z+72$.

Four channels alone cannot certify that there are at most two arbitrary positive jumps. For instance, at nodes $70,140,210,280,350$ the signed weights $(71,-944,2646,-2624,875)$ sum to zero after multiplication by $z^k$ for each $k=-2,-1,1,2$. Splitting the signs gives three positive jumps and two positive jumps with identical observations. All five nodes lie inside the cell $(64,512)$ in the $z$ coordinate for $\eta=1,d=\log8,j=2$. The total weights differ by $24$. In fact any compatible positive measure with at least three distinct positions makes the matrix positive definite, since the functions $z^{-1},1,z$ are independent on its support. Its total weight $T_{\rm true}$ then satisfies $f(T_{\rm true})<0$, and strict decrease puts that weight above the two-node reconstruction. A known prime-power catalogue provides independent support information for the arithmetic example above.

### Can a finite zero catalogue reject one location in the 31/32 cell? {#jump-native-lap-finite-zero-certificate}

`MODEL` Use the four whole-lap settings $s_k=k/21$ for $k=71,\ldots,74$ and the two calibrated Poisson widths $w=1,2$. Keep the same signed zero throughout a trial. The full normalized mean is $F_w(s)$ with known $Z_w$. In the arithmetic units $Y_w=Z_w F_w/w$, the finite catalogue contributes
$$
 Y_{w,T}(s)=2\sum_{0<\gamma\le T}\frac{\cos(s\gamma)}{w^2+\gamma^2}.
$$
Count multiplicities and pair both signs. A cosine mean conditional on retention must be multiplied by $Z_{w,T}/w$, where $Z_{w,T}=2w\sum_{0<\gamma\le T}(w^2+\gamma^2)^{-1}$. The frozen theorem fixes the real parts. The catalogue supplies the ordinate intervals. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Two-width test and cell calibration](#jump-native-lap-two-widths)

`ARGUED` Measure offsets from the midpoint of the cell. Write $A_w,B_w$ for the arithmetic sums of the midpoint-centered hyperbolic cosine and sine, respectively, so $P(w)=A_w^2-B_w^2$. Their raw four-reading rows are $r_w^A=(v_++v_-)/2$ and $r_w^B=(v_+-v_-)/2$. For $d=1/21$, $E=e^{wd}$, use
$$
 v_+=\frac{w E^{-1/2}}{\sinh(wd)}(1,-E^{-1},-E^2,E),\qquad
 v_-=\frac{w E^{1/2}}{\sinh(wd)}(1,-E,-E^{-2},E^{-1}).
$$
Apply these rows to the four $Y_{w,T}$. Include the calibrated smooth forcing in each contrast: at centers $k=72,73$ add $I_k=\int_{-d}^{d}W_d(u)B(s_k+u)\,du$ to its three-point difference in $Y$ units. Thus the two exponential rows receive additive terms $w E^{\mp1/2}(I_{72}+E^{\pm1}I_{73})/\sinh(wd)$ before taking the half-sum and half-difference. [Window and forcing in the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

Form the intervals for $A_2-A_1,A_2+A_1,B_2-B_1,B_2+B_1$ before multiplying. Let $r_w$ be the matching row for $A$ or $B$. For sign $\epsilon=\pm1$, enlarge the finite sum interval by the following tail radius, with $T\ge2\pi e$,
$$
 2L_T\left(\|r_2+\epsilon r_1\|_1+\frac{3\|r_2\|_1}{T^2}\right),\qquad
 L_T=\frac{\log(T/(2\pi))+1}{2\pi T}
       +0.28\,\frac{2\log T+1/2}{T^2}.
$$
Indeed $\sum_{\gamma>T}\gamma^{-2}\le L_T$ for positive ordinates. At every omitted ordinate the two widths see the same four cosines. Collecting their rows over $1+\gamma^2$ leaves the correction from $(4+\gamma^2)^{-1}-(1+\gamma^2)^{-1}$, bounded in absolute value by $3/\gamma^4$. This also retains the cancellation of the two shared raw settings in each exponential row. For empirical conditional means, a simultaneous absolute-error bound $\varepsilon_w$ at each setting adds $\sum_{w=1,2}\|r_w\|_1 Z_{w,T}\varepsilon_w/w$ to each corresponding radius. [Positive-ordinate tail bound, Lemma 1 and Example 1](https://doi.org/10.1090/mcom/3652)

`CERT` Taking the $10{,}142$ positive ordinates through $T=10{,}000$ gives
$$
 0.00003120 < (A_2-A_1)(A_2+A_1)-(B_2-B_1)(B_2+B_1) < 0.00042602 .
$$
The lower bound excludes a single jump location. To reproduce it, enclose each tabulated ordinate within $3\cdot10^{-9}$, sum its four cosines with $112$-bit ball arithmetic, and integrate the known forcing on each half of the window with validated quadrature. After the tail enlargement, the four intervals in the order above lie respectively inside $(0.00026954,0.00042208)$, $(1.43425,1.52408)$, $(-0.010781,-0.008643)$ and $(-0.032331,-0.025926)$. The displayed product uses the unrounded intervals. Only the smooth forcing and zero catalogue enter the calculation. The independently known prime-power product difference is about $0.0002286250$. At $T=5000$ this enclosure spans zero. [Odlyzko's first 100,000 zeros and ordinate error](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

### Does averaging the corner reading before the spectral measurement change the required zero height? {#jump-native-shutter-prime-bandwidth}

`MODEL` In the [fixed-width shutter experiment](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-corner-shutter), let $R$ be the simultaneous difference of the two native gate returns, equal to zero while the endpoints are parked. Fix the actual width $W$, gain $g>0$ and a shutter covering the whole transit. The two calibrated schedules there give a run of duration $T=4Kt^2+O(t^6)$ and a shutter-mean delay $m=\langle gR\rangle=(8Kg/W)t^3+O(t^5)$, where $t$ is the corner half-angle parameter. At $p=2,3$ put $s_p=\log p$, $b_p=\log p/\sqrt p$. Use the paired catalogue in arithmetic units from the preceding experiment, now with fixed half-width $\eta>0$,
$$
 Y_H(s)=2\sum_{0<\gamma\le H}\frac{\cos(s\gamma)}{\eta^2+\gamma^2},\qquad
 D_{p,H}(h)=Y_H(s_p+h)+Y_H(s_p-h)-2Y_H(s_p).
$$
One display averages the spectral readings to give $I=\langle D_{p,H}(gR)\rangle$. A second measures $II=D_{p,H}(m)$. With a randomized acquisition, the conditional mean at each setting uses its retained Poisson normalizer to produce $Y_H$, and the shutter time is sampled independently of the ordinate. The direct route gives zero in both displays.

`ARGUED` Use the existing cutoff profile $J(z)=(2/\pi)\int_0^z(1-\cos u)u^{-2}\,du$. Uniformly in $H\ge1$, as $h\downarrow0$,
$$
 D_{p,H}(h)=b_p h J(Hh)+O_{p,\eta}(h^2\log(2+1/h)).
$$
Indeed the trigonometric difference is $-4\sum_{\gamma\le H,\,\gamma>0}\cos(s_p\gamma)(1-\cos(h\gamma))/(\eta^2+\gamma^2)$. On the frozen critical line Landau's formula weights the positive count by $\cos(s_p\gamma)$, giving cumulative sum $-b_p x/(2\pi)+O_p(\log(2+x))$. Partial summation against $h^2 f(hx)x^2/(\eta^2+x^2)$, with $f(u)=(1-\cos u)/u^2$, controls the error including the cutoff endpoint, since $|f'(u)|=O(u)$ below one and $O(u^{-2})$ above one. Replacing the rational factor by one in the main integral costs $O_\eta(h^2)$. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Landau's fixed-frequency formula, equation (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1)

For the full spectrum both displays are asymptotic to $b_pm$. To retain that coefficient under truncation, the first display requires $Ht\to\infty$, and the second requires $Ht^3\to\infty$. In the first case the shutter samples a nonzero fraction of the moving route at delays of order $t$. On that route $gR/t$ tends almost everywhere to $4g f_0(v)$ on the first leg and $4g(1-f_0(v))$ on the second, with $f_0(v)=v$ or $\sqrt v$ for local time fraction $v$. Bounded convergence gives the full coefficient for $Ht\to\infty$. A bounded subsequence of $Ht$ keeps $J(HgR)$ uniformly below one. The parked endpoints contribute zero. For the second display apply the same formula just once at $h=m$. For example $H=t^{-2}$ gives
$$
 I\sim b_pm,\qquad II\sim \frac{b_p}{\pi}\,H m^2 ,
$$
since $J(z)=z/\pi+O(z^3)$ near zero. Here the two readouts scale as $t^3$ and $t^4$, respectively.

`CERT` Fix $\eta=g=K=W=1$, use constant angular speed within each leg and take $t=1/32$, $H=1024$. The $668$ positive ordinates in range yield $0.788<I/(b_2m)<0.790$ and $0.0791<II/(b_2m)<0.0792$ at $p=2$. At $p=3$ the corresponding intervals are $(0.770,0.772)$ and $(0.0786,0.0787)$. These are finite-spectrum values. To reproduce them, take each tabulated ordinate within $3\cdot10^{-9}$ and use $\ell=2\arctan t$, $R_j=4t/(1+t^2)^2$. Integration of the spherical interpolation gives $m=TR_j(1+\sin\ell/\ell)/(4\cos^2(\ell/2))$. For $I$, use $1024$ midpoint panels per leg in $v\in[0,1]$. The quadratic form $R=2w(x-y)$ has operator norm $\sqrt2$, so $|R'|\le2\sqrt2\,\ell$ and $|R''|\le4\sqrt2\,\ell^2$. The midpoint error per cosine mean is therefore at most $\ell^2(8\gamma^2+4\sqrt2\,\gamma)/(24\cdot1024^2)$ before multiplying by the spectral coefficient and the transit fraction $T/W$. [Odlyzko's catalogue and ordinate accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="jump-native-shutter-critical-retention"></a>

**How high must the zero catalogue reach to retain a given fraction?** `ARGUED` Keep the uniform fixed-width shutter covering the entire run. At $p=2,3$, normalize by the respective full-spectrum leading signal $b_pm$. For the display that measures the spectrum first put $z=4gHt$. On bounded intervals of $z$,
$$
 \frac{I}{b_pm}=Q(z)+O_{p,\eta,g}(t\log(2/t)),\qquad
 Q(z)=2\int_0^1 uJ(zu)\,du
     =J(z)-\frac{2}{\pi z}\left(1-\frac{\sin z}{z}\right),\qquad Q(0)=0 .
$$
During the transit, sample the two legs for equal times. The leading delays divided by $4gt$ are $u=f_0(v)$ and $u=1-f_0(v)$, respectively. Under constant angular speed each is already uniform. For the logarithmic clock reset on each leg, $f_0(v)=\sqrt v$, so the two densities are $2u$ and $2(1-u)$. Their equal mixture is again uniform. Weighting by signal amplitude therefore gives the density $2u$ in the integral for both clock laws. Integration by parts gives the closed form. The error follows from the prime-weighted sum above and the uniform $O(t^2)$ error in the within-leg profile. For the display that averages the delay first, the original kernel gives $II/(b_pm)=J(Hm)+O_{p,\eta}(m\log(2/m))$.

Since $Q'(z)=4(1-\sin z/z)/(\pi z^2)>0$ for all $z>0$, $Q$ increases strictly from zero to one. For a target fraction $0<q<1$, the leading critical heights are $Q^{-1}(q)/(4gt)$ and $J^{-1}(q)/m$, respectively, where $m\sim(8Kg/W)t^3$. For $q=1/2,0.9,0.95$, bisecting the closed form on $[0.1,128]$ with $160$-bit ball arithmetic puts $Q^{-1}(q)$ in $(2.63196225,2.63196226)$, $(12.65679038,12.65679039)$ and $(25.42645279,25.42645280)$. The corresponding values of $J^{-1}(q)$ are about $1.69957,5.33148,13.02469$. At finite $t$, the error budget for the measured fraction must include the asymptotic remainder along with catalogue and measurement errors. [Original cutoff kernel and its numerical inverse](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)

The two critical readouts have different sensitivity to the height near $z_0=2\pi$. From $Q'(2\pi)=1/\pi^3$ and $J'(z)=2(1-\cos z)/(\pi z^2)$,
$$
 Q(z_0+y)-Q(z_0)=y/\pi^3+O(y^2),\qquad
 J(z_0+y)-J(z_0)=y^3/(12\pi^3)+O(y^4).
$$
Suppose the normalized reading interval is centered at the respective critical value and has total error radius $\epsilon$. After inverting $Q$, both endpoints have parameter errors asymptotic to $\pi^3\epsilon$. After inverting $J$, the errors are asymptotic to $(12\pi^3\epsilon)^{1/3}$. These errors refer to the respective scaled heights. Both primes share the calibration after this normalization.

<a id="jump-native-shutter-shared-prime-records"></a>

**Can two prime channels tell whether they sampled the same zero?** `MODEL` Draw one uniform time from the fixed shutter of width $W$ on each trial. Both prime channels see the same delay $h=gR$, which vanishes outside the transit. At $p=2,3$ draw a signed ordinate $\Gamma_p$ from the centered Poisson law with half-width $\eta$ and normalizer $Z$. Within each channel evaluate all three cosines on its one label. Across channels compare a shared draw $S$ with independent draws $I$, independent of the shutter time in both cases. Record the real conditional cosine values and form
$$
 X_p=-2\cos(\Gamma_p\log p)(1-\cos(\Gamma_p h)),\qquad Y=X_2X_3 .
$$
Sampling fresh labels and times for each joint record makes the records independent. At $h=0$ the product vanishes identically.

`ARGUED` Let $F=F_\eta$ be the full normalized characteristic function and let $\Delta_h^2$ be the symmetric second difference. With a shared label, the cosine product identity gives the exact conditional mean
$$
 \mathbb E_S[Y\mid h]=\tfrac12(\Delta_h^2)^2 F(\log6)
                  +\tfrac12(\Delta_h^2)^2 F(\log(3/2)).
$$
Both centers lie strictly between prime-power locations. The explicit formula is smooth on neighborhoods of these points, so the leading term is $c_4 h^4$, where $c_4=[F^{(4)}(\log6)+F^{(4)}(\log(3/2))]/2$. Under independent draws the conditional mean factors, with leading term $j_2j_3h^2$ from the two derivative jumps $j_p=(\eta/Z)\log(p)/\sqrt p$. At $\eta=1/2$ the explicit half-width formula gives $142.34870<c_4<142.34873$ and $145.70406<j_2j_3<145.70409$. For instance on an atom-free interval use $F^{(4)}=\eta^4F-(\eta/Z)(\eta^2 B+B'')$ with the smooth forcing $B$. This evaluates the fourth derivative without differentiating a spectral moment series. [Half-width formula and prime-power terms](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-spectral-clock-corners)

Put $L=\log(1/t)$ and $a=\eta/Z$. Each calibrated clock gives a uniform limiting distribution of $h/(4gt)$ during the moving fraction $(4K/W)t^2+O(t^6)$ of the shutter. The resulting full-shutter means and variances obey the following equivalents when $\eta=1/2$.
$$
\begin{aligned}
 \mathbb E_S Y&\sim(4K/W)c_4(4g)^4t^6/5,&
 \operatorname{Var}_S Y&\sim(40Kg/W)a\,t^3L,\\
 \mathbb E_I Y&\sim(4K/W)j_2j_3(4g)^2t^4/3,&
 \operatorname{Var}_I Y&\sim(64Kg^2/(3W))a^2 t^4L^2 .
\end{aligned}
$$
For the second moments first fix $h\downarrow0$. The signed Poisson weights in $y=h|\Gamma|$ have leading density $(a/\pi)h\log(1/h)\,dy/y^2$ on compact subintervals of $(0,\infty)$. In the squared readings the limiting phase averages of $\cos^2(\Gamma\log p)$ and $\cos^2(\Gamma\log2)\cos^2(\Gamma\log3)$ are $1/2$ and $1/4$. Every nonconstant mode has nonzero frequency and cumulative cosine sum $O(H)$ by Landau, compared with the $H\log H$ zero count. The integrals of $(1-\cos y)^2/y^2$ and $(1-\cos y)^4/y^2$ are $\pi/2$ and $5\pi/4$ over $(0,\infty)$, by expanding in cosines. The powers control the small-$y$ tail and $y^{-2}$ controls the large-$y$ tail. Consequently $\mathbb E[X_p^2\mid h]\sim a h\log(1/h)$ and $\mathbb E_S[Y^2\mid h]\sim5a h\log(1/h)$. Independence multiplies the two single-channel second moments. Integrating over the shutter gives the displayed variances. [Fixed-frequency formula](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1)

The gap between the model means has order $t^4$. For the empirical mean of $Y$ to have root-mean-square error at most a fixed fraction of that gap, the required record counts have orders $t^{-5}L$ under $S$ and $t^{-4}L^2$ under $I$. These rates also hold on conditioning each label on $|\Gamma|\le H=t^{-5}$. The omitted Poisson mass is $O((\log H)/H)$, and the bounded first and second moment integrands vanish outside the moving fraction. The resulting absolute errors are $O(t^2(\log H)/H)=o(t^6)$.

`CERT` A finite test at $t=1/32$, $\eta=1/2$, $K=g=W=1$ uses constant angular speed within each leg and the $668$ positive ordinates through $H=1024$. Condition on these pairs. The shared and independent means of $Y$ lie respectively in $(0.0009132,0.0009151)$ and $(0.0018529,0.0018544)$, with second moments below $0.03265$ and $0.01921$. Classify an empirical mean above $0.001384$ as independent. With $3{,}000{,}000$ independent joint records, Chebyshev's inequality gives an error probability below $5\%$ under either model. This is a sufficient number for these conditional cosine measurements.

To reproduce the bounds, normalize the positive pair weights proportional to $(1/4+\gamma^2)^{-1}$ and enclose each listed ordinate within $3\cdot10^{-9}$. Average over $2048$ midpoint panels in the angular time of one leg and multiply by $T/W$, since reversing the second leg preserves its delay profile. For $u_\gamma=1-\cos(\gamma h(v))$ use $|u_\gamma|\le2$, $|u_\gamma'|\le\gamma|h'|$ and $|u_\gamma''|\le\gamma^2|h'|^2+\gamma|h''|$. With the two interpolation derivative bounds in the preceding finite example, the product rule and the midpoint error bound $\sup|f''|/(24\cdot2048^2)$ enclose all four integrals. [Odlyzko's ordinate intervals](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="jump-native-fresnel-prime-tag"></a>

**Can a prime-power phase reveal whether the midpoint cut keeps the same zero?** `MODEL` Use the native right corner with a randomized sign for the phase gradient and the matched aperture width $\sigma^2=a$. In the preceding calibration choose units and settings $M=L=\hbar=K=g=1$, giving $a=\operatorname{artanh}(t^2)$ and $d=\sqrt2\,t/(1+t^2)$. At a given positive ordinate $\gamma$, divide the intensities at the two aperture centers $d,0$ by their respective mask-off intensities, then take the difference. This gives
$$
 W_t(\gamma)=e^{-a\gamma^2/2}\bigl(\cosh(d\gamma)-1\bigr).
$$
Draw an ordinate from the centered Poisson law of width one. After pairing signs, the weight at positive $\gamma$ is proportional to $2m_\gamma/(1+\gamma^2)$ with multiplicity $m_\gamma$. For an integer $x>1$ also record $\cos(\Gamma'\log x)$ and weight this reading by the aperture contrast, giving $Q_x=\mathbb E[W_t(\Gamma)\cos(\Gamma'\log x)]/\mathbb E W_t(\Gamma)$. Both factors are even, so sharing the absolute ordinate suffices. This statistic is a ratio of population means. An independent redraw gives exactly $\mathbb E\cos(\Gamma'\log x)$ for every arc parameter. [Phase readings at matched aperture width](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-native-paired-phase-cut)

`ARGUED` With a common draw from the full spectrum,
$$
 \lim_{t\downarrow0}\log(1/t)\,Q_x=-\frac{\Lambda(x)}{\sqrt x}.
$$
Write both numerator and denominator as unnormalized sums over positive heights. Replacing $(1+\gamma^2)^{-1}$ by $\gamma^{-2}$ changes each sum by $O(t^2)$ since $W_t(\gamma)\le C t^2\gamma^2$ and $\sum_\gamma(1+\gamma^2)^{-1}<\infty$. Put $u=t\gamma$ and $f_t(u)=e^{-a u^2/(2t^2)}(\cosh(du/t)-1)/u^2$, extending continuously at zero. Both $f_t$ and $f_t'$ are uniformly bounded on $[0,1]$ and have a common Gaussian bound at infinity. Write $I=\int_0^\infty e^{-u^2/2}(\cosh(\sqrt2 u)-1)u^{-2}\,du>0$. Since $a/t^2=1+O(t^4)$ and $d/t=\sqrt2+O(t^2)$, $\int f_t=I+O(t^2)$. Partial summation of $2t^2 f_t(t\gamma)$ against the Riemann–von Mangoldt count gives denominator $(t/\pi)[I\log(1/t)+O(1)]$. The corresponding Landau cosine count has main term $-H\Lambda(x)/(2\pi\sqrt x)$. Partial summation of its $O_x(\log(2+H))$ remainder costs $O_x(t^2\log(2/t))$, giving numerator $-tI\Lambda(x)/(\pi\sqrt x)+O_x(t^2\log(2/t))$. In particular $Q_x=O_x(t)$ at integers other than prime powers. For a fixed finite catalogue, $W_t(\gamma)/t^2\to\gamma^2$, so the common reading tends to the finite cosine mean with weights $m_\gamma\gamma^2/(1+\gamma^2)$. [Frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18) · [Landau's fixed-frequency formula, equation (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1)

`CERT` At $t=1/64$ the following intervals enclose the full-spectrum population readings.

| $x$ | Common absolute ordinate | Independent redraw |
|---|---:|---:|
| $2$ | $(-0.234440,-0.234439)$ | $(-0.3825,-0.3686)$ |
| $6$ | $(0.040865,0.040866)$ | $(0.2843,0.2977)$ |

Use the $668$ positive ordinates below $H=1024$ for the common draw and the $10142$ below $H=10000$ for the redraw. Enclose each tabulated height within $3\cdot10^{-9}$. By the bound $\sum_{\gamma>H}\gamma^{-2}\le L_H$ above, the unnormalized denominator tail for the redraw lies in $[0,2L_H]$ and the signed numerator tail has magnitude at most $2L_H$. For the common draw multiply both bounds by $e^{-aH^2/2+dH}$ since this envelope decreases beyond $H>d/a$. The tail bounds apply to unnormalized sums. A mean conditional on catalogue retention must first be multiplied by its retained weight. Interval division with the enlarged positive denominator and signed numerator includes all omitted zeros in the table. [Odlyzko's zero tables and stated accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [Tail bound for positive ordinates](https://doi.org/10.1090/mcom/3652)

<a id="jump-native-fresnel-finite-mark-couplings"></a>

**If two clocks always give the readings predicted by independent sampling, must the two sampled heights be independent?** `MODEL` Restrict the [cut experiment](#jump-native-fresnel-prime-tag) to $n$ distinct positive ordinates $\gamma_j$, with the same known strictly positive marginal $p$ on both sides. Let $P_{ij}$ be the probability that the cut uses $\gamma_i$ and the clock uses $\gamma_j$. Write $w(t)_i=W_t(\gamma_i)$ and $c_x(j)=\cos(\gamma_j\log x)$. The reading is $w(t)^TPc_x/(w(t)^Tp)$. Form $A$ from the constant row $\mathbf1^T$ and the clock rows $c_x^T$, and let $r$ be its rank.

`ARGUED` Put $E=P-pp^T$. On any nonempty open interval of arc parameters, all the marks give their independent readings precisely when $EA^T=0$, subject also to the marginal constraint $\mathbf1^TE=0$. For necessity, each $W_t(\gamma_j)$ is real analytic on $0<t<1$. A linear combination vanishing on an open interval vanishes throughout. As $t\uparrow1$, $a=\operatorname{artanh}(t^2)\to\infty$ and $d\to1/\sqrt2$. Divide by $e^{-a\gamma_j^2/2}$ for the smallest height. Only its coefficient survives, multiplied by the positive factor $\cosh(\gamma_j/\sqrt2)-1$. Eliminating heights in order proves linear independence. Each row of the perturbation must therefore lie in $\ker A$. Its first $n-1$ rows can be chosen freely there, and the column sums determine the final row. Strict positivity of the product law gives local dimension $(n-1)(n-r)$ for perturbations with identical readings. For any $m$ prescribed marks, $m+2$ distinct positive heights suffice to obtain different joint laws with the same readings.

`CERT` Take the first four actual positive ordinates with $p_j$ proportional to $(1+\gamma_j^2)^{-1}$, and let the rows of $A$ be $\mathbf1^T,c_2^T,c_6^T$ in that order. Delete column $j$ to obtain $A_{-j}$ and set $b_j=(-1)^{j-1}\det A_{-j}$, $v=b/\|b\|_\infty$. Enclosing $14.134725142,21.022039639,25.010857580,30.424876126$ within $3\cdot10^{-9}$ each puts the signed minors in $(-0.757,-0.756)$, $(1.316,1.317)$, $(-0.736,-0.735)$ and $(0.174,0.175)$ respectively. With $\epsilon=p_4^2/2$ the matrix
$$
 P=pp^T+\epsilon(e_1-e_4)v^T
$$
is strictly positive, and $Av=0$ preserves the marginals and every reading of the two marks. Any three columns in this catalogue are independent. An example supported on a subset of these four heights therefore requires all four. Every nonzero perturbation row changes four cells, and the zero column sums require at least two rows. The displayed perturbation changes exactly eight cells. These counts refer to absolute ordinates. [Odlyzko's zero tables and stated accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

Adding delay $\log11$ gives $1.87664<v^Tc_{11}<1.87665$. At $t=1/64$ alone the difference from the independent reading is $\epsilon(w_1-w_4)v^Tc_{11}/(w^Tp)\in(-0.019114,-0.019113)$. To recover any joint law with the prescribed marginals on these four heights, take the nine combinations of $t=1/10,1/16,1/32$ and $x=2,6,11$. Form $B$ from the row $\mathbf1^T$ followed by the three rows $w(t)^T$, and append $c_{11}^T$ to $A$ to form $C$. Interval substitution gives $0.0062072<\det B<0.0062073$, and $v^Tc_{11}\ne0$ makes $C$ invertible. Multiplying each of the nine readings by its known denominator $w(t)^Tp$ and supplying the known marginals gives all entries of $BPC^T$. Inverting on both sides recovers $P$. Positive four-height joint laws with fixed marginals have nine degrees of freedom, so nine fixed scalar linear readings are also necessary to identify all of them.

<a id="jump-native-fresnel-nine-readout-errors"></a>

**How accurately can nine intensity ratios determine a single joint probability?** `MODEL` Use the [nine readings on the first four positive zeros](#jump-native-fresnel-finite-mark-couplings) with the probe matrices and both marginals $p$ calibrated. The tabulated ordinate intervals enclose the amplification for each admissible exact calibration. Keep the clocks $\log2,\log6,\log11$ and take arc parameters $h/10,h/16,h/32$ in that order. Divide each probe row of the preceding matrix $B$ by $w(t)^Tp$ to form $\widetilde B_h$. Delete the first column of each of $\widetilde B_h^{-1},C^{-1}$ to obtain $L_h,R$, respectively. Write $\|A\|_\infty=\max_i\sum_j|A_{ij}|$ and $\|A\|_{\max}=\max_{ij}|A_{ij}|$.

`ARGUED` Let $E$ be the error matrix in the nine normalized readings, with $|E_{rs}|\le\delta$. With the marginals fixed, the error in the recovered probability matrix is $L_hER^T$. Its exact worst-case amplification is
$$
 K(h)=\sup_{\|E\|_{\max}\le1}\|L_hER^T\|_{\max}
     =\|L_h\|_\infty\|R\|_\infty .
$$
Taking absolute values term by term gives the upper bound. For equality, choose the maximum absolute row sum in each factor and use the outer product of those two rows' sign vectors for $E$.

`CERT` At the original scale $h=1$, interval inversion with the preceding ordinate enclosures yields $61.7748<K(1)<61.7751$. The maximizing rows are row three of $L_1$ and row one of $R$. Both have sign vector $s=(-1,1,-1)^T$. For $\delta=10^{-4}$ take the two tables
$$
 P_\pm=pp^T\pm\delta(L_1s)(Rs)^T .
$$
Every entry in both tables exceeds $0.011$, both have marginals $p$, and each of the nine readings differs from its product-law reading by exactly $\delta$ in magnitude. For the third cut height and first clock height, $P_{31}$ differs between the two tables by $2\delta K(1)\in(0.0123549,0.0123551)$. If the observed readings equal those of the product law, either table meets the error budget. Every estimator then incurs error at least $\delta K(1)$ in that cell for one of them. Here $\delta$ bounds errors in the final normalized ratios.

`ARGUED` As $h\downarrow0$, $K(h)=h^{-4}(\kappa+O(h^2))$. Set $\xi_j=\gamma_j^2$, $\mu=p^T\xi$, with powers of vectors taken componentwise. In the normalized row $w(t)^T/(p^Tw(t))$ the coefficients of $1,t^2,t^4$ are polynomials in $\xi$ of degrees one, two and three, with leading coefficients $1/\mu,-1/(3\mu),19/(360\mu)$. Let $J$ have rows $\mathbf1^T,\xi^T/\mu,-(\xi^2)^T/(3\mu),19(\xi^3)^T/(360\mu)$. Replacing these leading monomials by the full coefficient polynomials left-multiplies $J$ by a unit lower triangular matrix. Let $V$ have first row $(1,0,0,0)$ and remaining rows $(0,1,b,b^2)$ for $b=10^{-2},16^{-2},32^{-2}$. Multiplying $\widetilde B_h$ by $V^{-1}$ on the left and dividing the third and fourth rows by $h^2,h^4$ gives the coefficient matrix up to $O(h^2)$. The distinct nodes give invertibility of both $V$ and $J$. The unit lower triangular transformation fixes the last basis vector $e_4$. Delete the first column of $J^{-1}e_4e_4^TV^{-1}$ to obtain $D$. Then $\kappa=\|D\|_\infty\|R\|_\infty$, and the same ordinate intervals give $68.0548<\kappa<68.0551$. Maintaining a fixed bound on the cellwise inversion error thus requires a normalized reading-error budget of order $h^4$ at these shrinking arc parameters. [Zero table and stated precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="jump-native-fresnel-gain-budget"></a>

**How much resolution can aperture width or phase gain recover on a shrinking arc?** `MODEL` Use the [same nine normalized intensity ratios](#jump-native-fresnel-nine-readout-errors) at $t=h/m$ for $m=10,16,32$, adjusting the physical settings at the cut. In the preceding units $a=\operatorname{artanh}(t^2)$ and $d=\sqrt2\,t/(1+t^2)$. Put $v=\sigma^2/a>0$, $b=v/(1+v^2)\le1/2$ and apply the phase gradient $\pm g\gamma$ with equal probabilities. Dividing the intensities at the two aperture centers by their respective mask-off intensities, the Gaussian formula gives the difference
$$
 W(\gamma)=e^{-A\gamma^2}(\cosh(D\gamma)-1),\qquad
 A=bag^2,\quad D=2bdg .
$$
Each clock records $w^TPc_x/(w^Tp)$ with $w_j=W(\gamma_j)$ and the preceding finite catalogue, marginals and clock calibration.

`ARGUED` Allow any positive width and nonzero gain at each of the three settings. Set $r=h\max_m|g_m|$. As $r\to0$, put $\xi_j=\gamma_j^2$ and expand $W/(D^2/2)$ to obtain the vector $\xi+(D^2/12-A)\xi^2+O(r^4)$. Here $A=O(r^2)$, $D=O(r)$, the remainder is uniform over the four heights and all widths, and the $p$-mean tends to $p^T\xi>0$. Let $u_j$ be proportional to $\prod_{\ell\ne j}(\xi_j-\xi_\ell)^{-1}$ with $\max|u_j|=1$. Lagrange interpolation gives $u^T\mathbf1=u^T\xi=u^T\xi^2=0$. The two tables
$$
 P_\pm=pp^T\pm0.005\,u(e_1-e_4)^T
$$
have the same marginals and are strictly positive since $\min p_j>0.108$. Their largest cell difference is $0.01$, yet each of the nine normalized readings differs by only $O(r^4)$. With a fixed gain these candidates persist under any choice of the three aperture widths. Uniformly bounded inverse amplification down to arbitrarily small arcs therefore requires a maximum phase gain of at least order $1/h$.

`CERT` A common physical gain $g=1/h$ across the three settings with matched apertures $\sigma^2=a$ attains that order. Throughout $0<h\le0.1$ each mean contrast $w^Tp$ exceeds $0.3295$, and the nine-reading error amplification defined above is below $68$. To reproduce the uniform bounds put $z=h^2/m^2$ and enclose the whole interval with $1\le\operatorname{artanh}(z)/z\le1+z^2/[3(1-z^2)]$. Use
$$
 A=\frac{\operatorname{artanh}(z)/z}{2m^2},\qquad
 D=\frac{\sqrt2}{m(1+z)} .
$$
Interval evaluation on the four ordinates gives $w^Tp$ and the normalized rows, followed by the inverse row sums. Suppose the marked and unmarked mean intensities at each aperture center have absolute error at most $\epsilon$ in units of its calibrated mask-off intensity. Both the numerator and denominator differences then have error at most $2\epsilon$. Since $|Q_x|\le1$, the cellwise probability error is at most $68\cdot4\epsilon/(0.3295-2\epsilon)$ for $2\epsilon<0.3295$. Both mask-off intensities are at least $1/(e\sqrt2)$ times the open-cut endpoint intensity. At matched width their respective fractions are $1/\sqrt2$ and $e^{-d^2/(2a)}/\sqrt2$, with $d^2\le2a$.

Restoring the length scale $L$, the largest required phase gradient on the catalogue is $\gamma_4/(Lh)$. For a free probe with finite kinetic energy entering the phase element independently of the gradient sign, multiplication by $e^{\pm i\gamma Y/(Lh)}$ shifts transverse momentum by $\pm\hbar\gamma/(Lh)$. Averaging over the two signs increases kinetic energy by $\hbar^2\gamma^2/(2ML^2h^2)$. These are the phase-gradient and probe-energy scales for this resolution.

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

`ARGUED` Let $g\in C_c^2(\mathbb R)$ be nonnegative, even, supported in $[-1,1]$, and of integral one. For a central log lag $S\ge2$ and half-width $0<w\le1$, use the actual prime-power jumps to define the normalized reading
$$
R(S,w)=\frac{e^{-S/2}}{w}\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\,
 g\!\left(\frac{\log n-S}{w}\right).
$$
Each prime and prime power in the window contributes individually. Write $\widehat g(t)=\int g(u)e^{itu}\,du$. Apply the positive-lag explicit formula to the shifted and scaled window. The frozen critical-line theorem gives real oscillation frequencies for the zero terms, yielding
$$
R(S,w)=M(w)-e^{-S/2}\sum_\gamma e^{i\gamma S}\widehat g(w\gamma)-E(S,w),
\quad M(w)=\int g(u)\cosh(wu/2)\,du .
$$
Here $\gamma$ runs over both signs with multiplicity. The nonnegative term $E(S,w)$ averages the smooth-background contribution $e^{-5s/2}/(1-e^{-2s})$ with the stated normalization and is at most $e^{-3S+5w/2}/(1-e^{-2(S-w)})$. This follows from $2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})=e^{s/2}-e^{-5s/2}/(1-e^{-2s})$. Two integrations by parts give $|\widehat g(t)|\le\min(1,\lVert g''\rVert_1/t^2)$. Sum over $|\gamma|\le1/w$ and then over successive dyadic height bands, using the zero count with multiplicity $N(T)=O(T\log(2+T))$. This gives
$$
|R(S,w)-M(w)|=O_g\!\left(e^{-S/2}\frac{\log(2/w)}{w}+e^{-3S}\right).
$$
Thus if $w\to0$ and $e^{S/2}w/\log(2/w)\to\infty$, the local jump average tends to one. On the integer scale the half-width is asymptotic to $e^S w$, specifying the observation scale of the smooth limit. [Frozen critical-line declaration](https://github.com/the-omega-institute/trureturing/blob/51b3225a38a341ff6436cd5f8851868f0d52d311/D5/S3/Zeros/GRH.lean#L18) · [Guinand–Weil explicit formula, Lemma 2.2](https://www.math.bas.bg/mathmod/Proceedings_CTF/CTF-2023/files_CTF-2023/05-Carneiro-Milinovich.pdf)

Put $\mu_j=\int u^jg(u)\,du$. The symmetric window gives $M(w)=1+\mu_2w^2/8+\mu_4w^4/384+O_g(w^6)$. For example, $w=S^{1/3}e^{-S/6}$ gives $R(S,w)=1+O_g(S^{2/3}e^{-S/3})$. For $0<w\le1/2$, read half-widths $w$ and $2w$ at the same center. The smooth term of $(4R(S,w)-R(S,2w))/3$ is $1-\mu_4w^4/96+O_g(w^6)$. With $w=S^{1/5}e^{-S/10}$ this signed combination differs from one by $O_g(S^{4/5}e^{-2S/5})$. The linear combination cancels the known quadratic bias. If each actual reading can have absolute error $\epsilon$, the additional error of the combination can reach $5\epsilon/3$.

A Poisson mass gives a computable error bound at finite window width. Put $D=\lVert g''\rVert_1$ and $Z_\eta=\sum_\gamma\eta/(\eta^2+\gamma^2)$. Since $(\eta^2+\gamma^2)|\widehat g(w\gamma)|\le\eta^2+D/w^2$, every $\eta>0$ gives
$$
|R(S,w)-M(w)+E(S,w)|\le e^{-S/2}\left(\eta+\frac{D}{\eta w^2}\right) Z_\eta .
$$
The Hadamard product gives $Z_\eta=(\xi'/\xi)(1/2+\eta)$. For $\eta=\sqrt D/w$ and $t=1/2+\eta>1$, apply $\zeta'(t)/\zeta(t)\le0$ and $\psi(t/2)\le\log(t/2)$ to the real logarithmic derivative of $\xi(t)$. This bounds $Z_\eta$ by $1/t+1/(t-1)+\tfrac12\log(t/(2\pi))$. Thus the same computable estimate recovers the small-window order $\log(1/w)/w$. Here $\psi$ is the digamma function.

`CERT` Take $g(u)=35(1-u^2)^3/32$ for $|u|\le1$ and zero outside. Then $D=84/(5\sqrt5)$ by the extrema of $g'$ at $\pm1/\sqrt5$ and its total variation. Put $S=\log65536$, $w=1/8$. On the prime side, sieve primes up to $\lceil65536e^{1/8}\rceil$, generate their successive powers and retain those with $|\log(n/65536)|<1/8$. There are $1476$ terms. Arithmetic with $180$-bit intervals gives $0.98809086<R<0.98809088$. Independently the smooth mean satisfies $1.00021703<M<1.00021704$. For example, use $\mu_0=1$ and $\mu_{2j}=(2j-1)\mu_{2j-2}/(2j+7)$ in the even series of $\cosh$, bounding the tail by the exponential series. At $\eta=1/2$ the identity $2Z_{1/2}=2+\gamma_{\rm E}-\log(4\pi)$ bounds the absolute zero term by $0.08681$, and the smooth-background remainder is below $4.9\times10^{-15}$. The finite prime-side reading lies inside this error interval obtained using the entire zero spectrum.

`ARGUED` When both windows see the same data, the amplification due to linear processing can be computed for each error model. With $g$ as above, add one bounded background $b$ to the normalized log-density, with $\|b\|_\infty\le\epsilon$. A single window incurs the error $\int g(u)b(S+wu)\,du$. Positivity and unit mass give an absolute bound of $\epsilon$, attained by a constant background. The combination $(4R(S,w)-R(S,2w))/3$ that cancels the quadratic bias responds to this same background through the kernel
$$
K(x)=\frac{4g(x)-g(x/2)/2}{3}.
$$
Its integral is one. It is positive for $|x|<a=2/\sqrt7$ and negative for $a<|x|<2$, with the crossing given by $2(1-a^2)=1-a^2/4$. Write $G(t)=\int_0^t g(u)\,du$. Integrating the positive and negative parts gives
$$
\|K\|_1=\frac43\bigl(4G(a)-G(a/2)\bigr)-1=\frac{839}{147\sqrt7}-1=1.15722580\ldots .
$$
The largest absolute error from the common background is therefore $1.15722580\ldots\,\epsilon$. The choice $b(S+wx)=\epsilon\,\operatorname{sign}K(x)$ attains the bound, and continuous backgrounds approach it. If errors bounded by $\epsilon$ are added separately to the two completed readings, opposite signs give the larger worst-case factor $5/3$.

A relative error of at most $\epsilon$ in each prime-power weight affects both windows through that same weight. Write $x_n=(\log n-S)/w$ and $c_n=e^{-S/2}\Lambda(n)/(w\sqrt n)$. The combined reading is $\sum_n c_n K(x_n)$. Choosing the sign of each relative error to match $K(x_n)$ gives the exact largest absolute error $\epsilon\sum_n c_n|K(x_n)|$.

`CERT` At $S=\log65536$ and $w=1/8$, extending the sieve to twice the window width gives $2998$ prime powers. The same interval computation puts the combined reading in $(0.98538396,0.98538398)$ and the absolute-error factor in $(1.14495424,1.14495427)$. Their ratio gives the worst relative-error factor $1.16193716\ldots$ for these weights and this operation.

<a id="jump-native-prime-common-offset"></a>

**Can a smoothed prime-power scan distinguish a common clock offset from a relative route delay?** `MODEL` On the prime side of this section's explicit formula, first form $Y(S)=e^{S/2}R(S,w)$, then translate the whole profile along the log coordinate. Take $g(u)=35(1-u^2)_+^3/32$, $w=1/128$, $h=1/64$, and normalize the scan by its mass on $I=[\log8-1/16,\log9+1/16]$. For every shift of magnitude at most $2h$, only $8=2^3$ and $9=3^2$ contribute, with their complete smoothing kernels inside the window. The nearest exterior prime powers are $7,11$, with $\log7+2h+w<\inf I$ and $\log11-2h-w>\sup I$. [Explicit formula for the smoothed primes and zeros](#readout-ou-local-prime-jump-density)

The unshifted normalized profile is the density of $X=\log n+wU$, where $U$ has density $g$ and the independent choice $n=8,9$ has weights proportional to $\log2/\sqrt8,\log3/3$, respectively. Writing $p=\Pr(n=8)$ gives $\operatorname{Var}X=w^2/9+p(1-p)\log^2(9/8)\in(0.00333878,0.00333879)$. Let the reference channel record the law of $X+J$, where $|J|\le h$ is a common clock offset independent of $X$, either constant or random. With route labels retained, the difference of the two means reads a fixed additional delay. Now pool the two routes in equal proportions, using the midpoint of their delays as origin. A common offset alone also gives $X+J$ in the route channel. A relative delay $2h$ gives $X+J+hE$, where $E=\pm1$ has equal probabilities and is independent of $X,J$.

`ARGUED` Subtracting the reference variance from the route variance gives exactly $0$ and $h^2=1/4096$, respectively. The entire common-offset law may be unknown. The route channel alone admits an exact counterexample. A common clock jitter taking $\pm h$ with equal probabilities on coincident routes gives the same profile pointwise as a zero clock offset and two route delays $\pm h$. The relative delay is the calibrated clock quantity under test. For the native right corner at $t=1/2$, a probe timing spherical arclength can set its gain per radian to $2h/[2\arccos(3/5)-\arccos(9/25)]$. This realizes the stated delay difference between the direct and broken routes. The logarithmic clock on that construction assigns them equal times. [The two clock laws at the native corner](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

`CERT` Split $I$ into $N=1024$ equal bins with midpoint positions and allow each normalized histogram total variation distance at most $\epsilon=1/2048$ from its exact bin probabilities. Put $L=|I|=\log(9/8)+1/8$. Rounding to bin midpoints moves each point by at most $L/(2N)$. Standard deviation is the $L^2$ distance to the constants and therefore changes by at most $L/(2N)$. Both standard deviations are at most $L/2$, giving a variance discretization error of at most $L^2/(2N)$ for either profile. The formula $\operatorname{Var}Z=\min_{a\in I}\mathbb E(Z-a)^2$ bounds the additional variance error from total variation by $L^2\epsilon$. Thus the measured variance difference has total error at most $L^2(1/N+2\epsilon)=L^2/512<0.00011513<1/8192$. Thresholding at $1/8192$ distinguishes the two specified clock settings.

<a id="jump-native-prime-plateau-phase-lift"></a>

**Can a raw prime count restore whole turns of a zero phase on a traveling clock?** `MODEL` Spend a known coordinate time $T>0$ in a region with constant clock rate $\nu$. Use a calibrated origin $s_0$ and gain $g>0$ so the dimensionless delay is $s=s_0+gT\nu$. The fine channel retains both quadratures $e^{i\gamma s}$ at a labeled positive ordinate $\gamma$. A separately readable counter synchronized to the clock increments by $\log p$ whenever the delay crosses $\log(p^k)$. Its reading is the right-continuous Chebyshev function
$$
 A(s)=\psi(e^s)=\sum_{p^k\le e^s}\log p
      =\log\operatorname{lcm}(1,\ldots,\lfloor e^s\rfloor).
$$
This is the cumulative raw prime-side jump reading. The frozen classical RH fixes the real parts of the zeros. The fine channel also requires an ordinate and a calibrated phase origin. [Frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)

`ARGUED` For successive prime powers $q<q'$, the counter identifies the half-open plateau $[\log q,\log q')$. Each increment is at least $\log2$, so nearest-level decoding works if the counter error relative to the actual $A(s)$ is smaller than $(\log2)/2$, including at jumps. On this plateau, the complex phase uniquely determines $s$ precisely when the length $\ell=\log(q'/q)$ satisfies $\ell\le2\pi/\gamma$. At equality the right endpoint already belongs to the next plateau. For multiple phases an alias exists precisely when some $0<d<\ell$ satisfies $\gamma_j d\in2\pi\mathbb Z$ for every retained ordinate. One channel gives a finite list of whole-turn candidates on the plateau, which can be tested individually against the others.

`CERT` On $s\ge\log2$ the longest plateau runs from $2$ to $3$ in the prime-power list and has length $\log(3/2)$. On $s\ge\log7$ the maximum is $\log(16/13)$, attained from $13$ to $16$. Enumerate the prime powers from $2$ through $27$ and compare successive ratios with left endpoint at most $25$. For larger $q$, Nagura's theorem supplies a prime between $q$ and $6q/5$. Enclose the first four tabulated positive ordinates $14.134725142,21.022039639,25.010857580,30.424876126$ within $3\cdot10^{-9}$ each. On the first domain only the first ordinate can read every $s$ unambiguously on its own with the counter. At the second ordinate, $s=\log2+0.01$ and $s+2\pi/\gamma_2$ give exactly the same two readings. On the second domain each of the first three ordinates suffices, while the fourth gives an alias at $\log13$ and $\log13+2\pi/\gamma_4<\log16$. [Nagura's prime-interval bound](https://doi.org/10.3792/pja/1195570997) · [Odlyzko's zero tables and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

For a calibrated exact frequency and circular phase error at most $\epsilon$, the condition $\gamma\ell+2\epsilon\le2\pi$ confines the compatible delays to a single lift of diameter at most $2\epsilon/\gamma$. Adjacent lifts of the uncertainty interval are separated by $(2\pi-2\epsilon)/\gamma$, and two points in one half-open plateau are strictly less than $\ell$ apart, which covers equality. For the first ordinate, $\epsilon\le0.2760$ radians suffices on every plateau with $s\ge\log2$. If only a central frequency $\widehat\gamma$ and an error radius $\eta$ are known, measure a reference phase with the same physical zero, gain and phase reference at the decoded left endpoint and take the quotient of the two phases. The remaining delay $u=s-\log q$ belongs to $[0,\ell)$, so frequency uncertainty contributes at most $\eta\ell$ to angular error. If the two angular measurement errors have bounds summing to $\epsilon_0$, put $E=\epsilon_0+\eta\ell$. When $\widehat\gamma\ell+2E<2\pi$, the compatible regional rates have diameter at most $2E/(\widehat\gamma gT)$.

## C.9.7.7 When can one complete prime reading calibrate the whole clock? {#jump-clock-law-identification}

`MODEL` Let $K_t$ be a centered finite-variance displacement law on the real line depending only on geometric time $t=-\log\cos a$, with independent legs composed by convolution. For any $s,t>0$, take $P=(1,0,0)$, $A=(\cos a,\sin a,0)$ and $B=(\cos b,0,\sin b)$ on the unit sphere, with $\cos a=e^{-s}$ and $\cos b=e^{-t}$. The legs meet orthogonally at $P$. The endpoints have dot product $e^{-(s+t)}$, so the direct short arc $AB$ has clock time $s+t$. An actual triangle therefore tests each pair of positive durations.

`ARGUED` Let $\mu_\beta=\sum_{n\ge2}\Lambda(n)n^{-\beta}\delta_{\log n}$ with $\beta>1$. With Fourier convention $e^{i\xi x}$ its transform is holomorphic on $|\Im\xi|<\beta-1$, since $\Lambda(n)\le\log n$ gives absolute locally uniform convergence. The transform is positive at zero, so its real zeros are isolated. Equality of two complete convolved measures lets us cancel the transform on its dense nonzero set and extend equality to every frequency by continuity of the characteristic functions. Thus all direct and broken readings agree exactly when $K_{s+t}=K_s*K_t$. Set $K_0=\delta_0$. The variance $v(t)$ is nonnegative and additive, hence monotone and of the form $v(t)=Dt$ with $D\ge0$. Chebyshev's inequality gives $K_h\Rightarrow\delta_0$ as $h\downarrow0$. Adding an independent increment of duration $h$ to the earlier variable couples neighboring times with mean-square difference $Dh$. A clock with these stationary independent increments is therefore stochastically continuous.

`ARGUED` An exact observation of the entire output $\mu_\beta*K_T$ at one positive duration $T$ identifies the displacement law by the same cancellation. Write $\phi$ for its characteristic function. Any extension to such a clock forces $\phi$ to be nowhere zero. A zero of $\phi=\widehat K_{T/n}^{\,n}$ would be a zero at the same frequency for every short increment, contradicting $K_{T/n}\Rightarrow\delta_0$. On the real line take the unique continuous logarithm $L=\log\phi$ with $L(0)=0$. For a centered finite-variance calibration law, an extension exists exactly when $\phi$ is nowhere zero and $e^{L/n}$ is a characteristic function for each positive integer $n$. Necessity follows from the uniqueness of the normalized continuous root. Conversely, integer convolution powers give characteristic functions $e^{tL/T}$ for rational $t/T$. Rational approximation and the continuity theorem for characteristic functions then give probability laws for all real $t\ge0$. At the origin $L(\xi)=-v(T)\xi^2/2+o(\xi^2)$, so the resulting laws are centered with variance $tv(T)/T$. This construction gives existence, and stochastic continuity makes the extension unique.

The root condition matters even when $\phi$ is nowhere zero. Take $X=J-p$, where $J$ equals one with probability $p$ and zero with probability $1-p$, with $0<p<1/2$. Then $|\phi(\xi)|\ge1-2p>0$. If $X$ were the sum of two independent, identically distributed increments, any two points $x<y$ in their support would put $2x,x+y,2y$ in the support of the sum. The two-point law of $X$ rules this out, and a single-point increment also gives a single-point sum. The observed law at this duration is identifiable, yet it admits no independent-increment extension to all durations.

### Complete delay curves, short intervals and finite samples {#jump-what-delay-data-identify}

<a id="jump-all-delay-clock-law"></a>

**What can the full delay curve recover when the possible clock rates are unknown?** `MODEL` On each preparation draw a rate $X$ in $[0,1]$, hold it fixed for that run, and draw the zero independently. Use the [centered Poisson spectrum](#jump-observer-clock-mixture) as a reference and put $Y(t)=\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$, counting positive ordinates with multiplicity. The frozen critical-line input supplies the zero interpretation of this spectral readout. The experiment supplies the exact mean $G(t)=\mathbb E Y(Xt)$ at every delay. For example, half the clocks stopped and half running at $1/4$ give $G(t)=[Y(0)+Y(t/4)]/2$.

`ARGUED` For $0<a<1$ put $I_a(H)=\int_0^\infty [Y(0)-H(t)]t^{-1-a}\,dt$. The kernel integral $K_a=\int_0^\infty(1-\cos u)u^{-1-a}\,du$ is positive and finite because the numerator is bounded by $u^2/2$ near zero and by two at infinity. Changing variables in each nonnegative term and applying Tonelli's theorem to the sum and expectation gives
$$
I_a(Y)=K_a\sum_{\gamma>0}\frac{2\gamma^a}{1+\gamma^2},\qquad
\frac{I_a(G)}{I_a(Y)}=\mathbb E X^a .
$$
The classical zero-counting bound $N(T)=O(T\log T)$ ensures convergence. The contribution on $2^k\le\gamma<2^{k+1}$ is $O((1+k)2^{-k(1-a)})$. A stopped clock contributes zero to the numerator. In the example the integral ratio at $a=1/2$ is $1/4$. [Fractional absolute moments from characteristic functions](https://arxiv.org/abs/1809.07460)

Let $M(z)=\int_{(0,1]}x^z\,d\mu(x)$ for the probability law $\mu$ of the rates. It is holomorphic on $\operatorname{Re}z>0$ since $x^b|\log x|^k$ is bounded for each lower bound $b>0$ on the real part and each fixed $k$. Two laws giving the same complete delay curve agree on $M(a)$ for $0<a<1$, hence throughout the half-plane. All their positive integer moments agree, and their total probability fixes the zeroth moment. Uniform polynomial approximation of continuous functions on $[0,1]$ gives equality of the laws. The stopped fraction also equals $1-\lim_{a\downarrow0}M(a)$. This uniqueness result uses exact means over all delays.

<a id="jump-finite-window-stopped-fraction"></a>

**How much of the clock population is actually stopped if the main clock is observed only up to $T$?** `MODEL` Keep the independent sampling of the [full delay curve](#jump-all-delay-clock-law) and denote the stopped fraction by $p_0=\Pr(X=0)$. Divide the positive spectral weights $2/(1+\gamma^2)$ by $Y(0)$ and draw the ordinate $\gamma$ from this probability law. Then $F(t)=G(t)/Y(0)=\mathbb E\cos(\gamma Xt)$. Average under a triangular time window, defining $\operatorname{sinc}(u)=\sin(u)/u$ with value one at zero. Integrating each cosine gives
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

<a id="jump-clock-law-local-logarithm"></a>

**How much of the clock-rate law is present in an exact short-delay curve before the first prime-power jump?** `MODEL` Keep the [independently sampled rate](#jump-all-delay-clock-law) $X\in[0,1]$. On $0<s<\log2$ the [paired-zero explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives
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

These odd moments suffice to determine the rate law. Push the measure $x\,d\mu(x)$ forward under $x\mapsto x^2$ on $[0,1]$. Its $k$th moment is $\mathbb E X^{2k+1}$. Polynomial approximation on the compact interval determines that measure. It recovers $\mu$ on every interval bounded away from zero, and total probability determines the mass at zero. This conclusion uses an entire open interval of exact means. [Finite windows and readout error](#jump-finite-window-stopped-fraction)

<a id="jump-clock-finite-exact-alias"></a>

**Can exact means at any prescribed finite set of delays determine the fraction of stopped clocks?** `MODEL` Allow any rational rate $x\in[0,1]$, sampled independently of the zero ordinate. For fixed delays $t_1,\ldots,t_m$, put $\phi(t)=Y(t)/Y(0)$ and form the individual-rate readout vector $v(x)=(1,\phi(t_1x),\ldots,\phi(t_mx))$. The spectral weights are summable, so $v$ is continuous at zero. Its first coordinate retains total probability.

`ARGUED` Choose finitely many positive rational rates $x_1,\ldots,x_d$ whose vectors form a basis of the span of all positive rational rate vectors. This finite-dimensional space is closed and hence contains $v(0)$. For positive rational $u<\min_j x_j$, write
$$
v(0)-v(u)=\sum_j a_j(u)v(x_j).
$$
As $u\downarrow0$ the left side tends to zero, so every coefficient in this fixed basis tends to zero. The first coordinate gives $\sum_j a_j(u)=0$. The signed measure $\delta_0-\delta_u-\sum_j a_j(u)\delta_{x_j}$ integrates each prescribed readout to zero. Its support points are distinct, so its positive and negative parts each have mass $W=1+\tfrac12\sum_j|a_j(u)|$. Normalize each by $W$ to obtain two rate distributions with **identical exact means** at every prescribed delay. Their stopped fractions are $1/W$ and zero, with a difference arbitrarily close to one.

Every estimator based on these exact means receives the same input under both preparations. Its worst-case absolute error is at least half the difference in stopped fractions. Sending $u\downarrow0$ gives a lower bound of $1/2$, attained by the constant estimate $1/2$. This bound takes the worst case over the allowed rate distributions. The [continuous short-delay experiment](#jump-clock-law-local-logarithm) supplies means on an entire open interval.

### Clock rates with tagged zero ordinates {#jump-clock-rate-spectral-tags}

<a id="jump-correlated-clock-spectral-label"></a>

**If the observer's rate depends on the sampled zero, can all delays still identify the rate law?** `MODEL` Keep the [normalized positive spectrum](#jump-all-delay-clock-law), allowing the rate $X$ and ordinate $\gamma$ within a record to be dependent. Choose two distinct positive ordinates $g<h$ and put $r=g/h$. Take an equal probability mass $\lambda>0$ from each spectral atom and pair all remaining probability mass with a stopped clock $X=0$.

| Selected ordinate | Clock rate in the first preparation | Clock rate in the second preparation |
|---|---:|---:|
| $g$ | $1$ | $r$ |
| $h$ | $r^2$ | $r$ |

`ARGUED` The observed frequencies $\gamma X$ on the two selected masses are $g,gr$ in the first preparation and $gr,g$ in the second. Thus the complete curves $\mathbb E\cos(\gamma Xt)$ agree pointwise, and both experiments use the same marginal distribution of zero ordinates. Their stopped fractions are both $1-2\lambda$. The first population nevertheless has a higher mean rate by $\lambda(1-r)^2>0$. Retain the ordinate label and read $\mathbb E[\mathbf1_{\{\gamma=g\}}\cos(\gamma Xt)]$. The difference between the two readings is $\lambda[\cos(gt)-\cos(grt)]$, strictly negative at $t=\pi/g$ since $0<r<1$. This single tagged mean separates the two preparations. The construction preserves the probability of each ordinate while changing how rates and ordinates are paired in a record.

<a id="jump-two-ordinate-clock-values"></a>

**How large is the tagged contrast at the first two positive zeros?** `CERT` Use $g=14.134725142$ and $h=21.022039639$ in the [two correlated preparations](#jump-correlated-clock-spectral-label), enclosing each tabulated ordinate with half-width $3\cdot10^{-9}$. Since $Y(0)<0.047$, each of these positive ordinates has probability at least $2/[(1+h^2)\,0.047]>0.05$. Assign $5\%$ of the full population at each ordinate and stop the remaining $90\%$. Substituting the ordinate intervals gives
$$
0.00536685<0.05(1-g/h)^2<0.00536687,\qquad
0.02422732<0.05[1+\cos(\pi g/h)]<0.02422734.
$$
The first quantity is the mean-rate gap. The second is the absolute difference of the full-population means of $\mathbf1_{\{\gamma=g\}}\cos(\gamma Xt)$ at the calibrated delay $t=\pi/g\simeq0.22226061$. A conditional mean computed only among records with label $g$ requires division by the total probability of that label. [Odlyzko's table of positive zero ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

### Measuring rate moments and detecting dark-port events {#jump-clock-moments-and-detection}

<a id="jump-mean-clock-three-samples"></a>

**How accurately can three noisy delay readings measure the mean clock rate?** `MODEL` Use the [logarithmic coefficient for the mean rate](#jump-clock-law-local-logarithm) and take the unnormalized readings $G(0),G(t),G(2t)$ with $0<t\le1/4$. The three delays give the estimator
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

<a id="jump-clock-shared-orthogonal-signs"></a>

**Does the observer repeat a readout on a shared path or draw the path anew each time?** `MODEL` In the [flat-spacetime return protocol](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget), fix the laboratory duration $T$ and the midpoint time $T/2$. For each selected path setting $\nu$, set the midpoint displacement magnitude to $d=\nu cT/(1+\nu^2)$ and use constant straight-line velocity on each leg. Write $X=\tau/T=(1-\nu^2)/(1+\nu^2)$ for the route's proper-time fraction. Calibrate the axes in the [two ideal projective measurements](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-retained-clock-angle) so that $n\cdot m=X$, and retain the sign product $U=st$. Several independently prepared qubits can use the same path setting, with identity evolution between each pair of measurements. The apparatus specifies the relation between the clock and the axes.

`ARGUED` Each preparation has $\mathbb E[U\mid X]=X$. Two preparations sharing a path and independent conditional on it give $\mathbb E[U_1U_2]=\mathbb E X^2$. Redrawing the path independently for each gives $(\mathbb EX)^2$. The difference is the variance of clock rates across paths. Choosing $\nu=1/2$ and $\nu=1/3$ with equal probability gives rates $3/5$ and $4/5$. Both protocols have single-copy mean $7/10$, while their two-copy product means are $1/2$ and $49/100$. Recording only whether $U_1$ and $U_2$ agree gives a difference of $1/200$ in agreement probability.

For $k$ preparations conditionally independent on a shared path, the same argument gives $\mathbb E\prod_{i=1}^kU_i=\mathbb E X^k$. If a separate experiment takes the same rate law and samples its zeros independently, the odd-$k$ readings can be checked against the [logarithmic coefficients before the first prime jump](#jump-clock-law-local-logarithm). In the example the three-copy product has mean $91/250$, predicting coefficient $91/3000$ for $t^3\log t$ in the zero curve.

<a id="jump-six-delay-third-clock-moment"></a>

**Can six delays distinguish the third rate moment from the mean rate?** `MODEL` Choose $t,2t,4t,8t,16t,32t$, all before the first prime-power jump. Define the dilation $(Ef)(t)=f(2t)$ and combine the [early-delay means](#jump-clock-law-local-logarithm) by $P(E)=(E-1)(E-2)^2(E-4)(E-8)$. Since $E(t^k)=2^kt^k$, this cancels all polynomials of degree at most three. On $t\log t$ the first factor $E-2$ leaves $2t\log2$, which the second copy cancels.

`ARGUED` Apply $E-8$ first to $t^3\log t$, leaving $8t^3\log2$. The remaining factors multiply $t^3$ by $(8-1)(8-2)^2(8-4)=1008$. The original coefficient is $\mathbb E X^3/12$, so
$$
\frac{P(E)G(t)}{672(\log2)t^3}=\mathbb E X^3+O(t),\qquad t\downarrow0.
$$
The analytic terms of order four and higher contribute $O(t^4)$, and the next logarithmic remainder is $O(t^5(1+|\log t|))$. These bounds hold uniformly over rate laws on $[0,1]$. On a fixed small disk the series for $H(Xt)$ is uniformly bounded, and $X^k|\log X|\le1/(ke)$ for $k\ge1$, with $e$ the base of the natural logarithm.

The absolute coefficients of the polynomial $P$ sum to $(1+1)(1+2)^2(1+4)(1+8)=810$. If each raw mean has absolute error at most $\epsilon$, the additional third-moment error is at most $810\epsilon/[672(\log2)t^3]$. For sufficiently small error, taking $t=\epsilon^{1/4}$ gives total error $O(\epsilon^{1/4})$ for this six-point estimator.

<a id="jump-clock-stopped-dark-port"></a>

**How many independent outputs distinguish a slow clock from a stopped one using a dark port?** `MODEL` Give equal prior probability to two preparations. One has all clocks stopped and the other has all clocks running at a specified rate $x>0$. At a fixed master delay $t$, draw an ordinate independently from the normalized Poisson spectrum on each trial and retain one binary output of a balanced interferometer. The phase origin makes the stopped output bright, and the detector has zero dark counts. With $s=xt$, the dark-port probability is $p(s)=[1-Y(s)/Y(0)]/2$ for a running clock and zero for a stopped clock.

`ARGUED` Decide for the running preparation as soon as any dark output occurs, and for the stopped preparation if all $N$ trials are bright. The probability of an all-bright record is one under stopping and $(1-p(s))^N$ under running. The rule therefore attains the minimum equal-prior error $(1-p(s))^N/2$. For $0<\alpha<1/2$ and $0<p(s)<1$ the fewest records reaching the target risk are
$$
N_{\min}=\left\lceil\frac{\log(1/(2\alpha))}{-\log(1-p(s))}\right\rceil.
$$
The [early-delay expansion](#jump-clock-law-local-logarithm) gives $p(s)=s\log(1/s)/[4Y(0)]+O(s)$. As $s\downarrow0$ with fixed $\alpha$, this gives $N_{\min}\sim4Y(0)\log(1/(2\alpha))/[s\log(1/s)]$. If the device instead samples a fixed finite catalogue with weights normalized within it, termwise cosine expansion gives $p_H(s)=s^2\mathbb E_H[\gamma^2]/4+O_H(s^4)$ and the required number grows as $s^{-2}$. These budgets depend on the spectral bandwidth used. The decision is between the two specified preparations.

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

**How accurately can a finite sample of paths with repeated readouts recover the distribution of clock rates?** `MODEL` Take $N$ independent paths with rates $X\in[0,1]$ drawn from the same law $\mu$. On each path collect $k$ [conditionally independent sign products](#jump-clock-shared-orthogonal-signs) and clip their mean to $[0,1]$ to obtain $V$. Use the empirical distribution $\widehat\mu$ of these values as the estimate. Measure error in the first Wasserstein distance $W_1$, the smallest average absolute rate difference among couplings of the two laws.

`ARGUED` Couple $V$ to $X$ on the same path. Clipping can only decrease the distance to $X$, and the conditional variance of the sign average is at most $1/k$, so $\mathbb E|V-X|\le1/\sqrt k$. On the unit interval $W_1$ equals the integral of the absolute difference between the cumulative distribution functions. Apply a uniform empirical distribution bound to the $N$ independent values $V$ and use the triangle inequality. With probability at least $1-\alpha$,
$$
W_1(\widehat\mu,\mu)\le\frac1{\sqrt k}+\sqrt{\frac{\log(2/\alpha)}{2N}}.
$$
For a total budget $B=Nk$, taking both $N$ and $k$ of order $\sqrt B$ yields an $O(B^{-1/4})$ guarantee at fixed confidence. [Massart's empirical distribution inequality](https://doi.org/10.1214/aop/1176990746)

A fixed number $k$ of readings per path imposes a resolution limit even with exact population probabilities. Put $n=k+1$ and assign rates $j/n$ to two laws according to the parity of $j$, giving them weights $2^{1-n}\binom nj$ within each law. The $n$th finite difference vanishes on polynomials of degree less than $n$. The first $k$ moments and every $k$-sign probability thus agree. Between consecutive grid points the absolute difference of the cumulative distributions is $2^{1-n}\binom{n-1}{j}$ by the alternating binomial sum. Summing these heights over intervals of width $1/n$ gives $W_1=1/n$. An estimator using these population records therefore has worst-case transport error at least $1/[2(k+1)]$.

<a id="jump-clock-chebyshev-observed-blocks"></a>

**How can a finite batch report the stopped fraction?** `MODEL` Use the [shared-path readout with a running-rate gap](#jump-clock-gap-shared-chebyshev) and write its polynomial as $P(x)=\sum_{m=0}^k c_m x^m$, with $e_k=1/(1+C)$. Draw a path independently for each block and take $k$ conditionally independent signs on it. In block $i$ form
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

**If three successive signed readings agree in law, can a different observation distinguish two clock populations?** `MODEL` A preparation draws a constant rate $X$. In the [shared-path experiment with fresh copies](#jump-clock-shared-orthogonal-signs), measure each fresh qubit twice and retain the product $U$ of its two signs. Calibrating the Bloch axes to have dot product $X$ makes the conditional mean of $U$ equal to $X$. Under the chapter’s classical RH input, a second apparatus scans the master delay $t$ from a common calibrated origin. It draws a paired-zero frequency independently of the clock, reads $\cos(\gamma Xt)$, and returns the unnormalized full-spectrum mean $G(t)=\mathbb E Y(Xt)$, where $Y(s)=\sum_{\gamma>0}2\cos(\gamma s)/(1+\gamma^2)$ counts multiplicities. Use the same clock preparation for both experiments. [Explicit formula and three-point readings](#jump-observer-clock-mixture)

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

## C.9.7.8 At which weights is recovery from the prime-power reading stable? {#jump-mangoldt-probe-stability}

`ARGUED` Probe cancellation gives uniqueness for exact readings. With noise, the error also depends on division by the probe multiplier. For $\beta>1$ retain the unnormalized $\mu_\beta$, whose Fourier multiplier is $P_\beta(\xi)=-\zeta'(\beta-i\xi)/\zeta(\beta-i\xi)$. Its smallest modulus over the full frequency axis is

$$
m_\beta=\inf_{\xi\in\mathbb R}|P_\beta(\xi)|
=\max\left(0,\frac{2\log 2}{2^\beta-2^{-\beta}}+\frac{\zeta'(\beta)}{\zeta(\beta)}\right).
$$

When $m_\beta>0$, the $L^2$ operator norm for recovering a route error from a reading error is exactly $1/m_\beta$. When $m_\beta=0$, a unit-norm perturbation can be concentrated on a band where the multiplier is arbitrarily small. Continuity gives such bands positive length.

`ARGUED` In the absolutely convergent Euler product put $q=p^{-\beta}$ and $z=e^{i\xi\log p}$. The contribution of a prime is $(\log p)qz/(1-qz)$. As $z$ runs around the unit circle, this contribution traces a circle with real center $c_p=(\log p)q^2/(1-q^2)$ and radius $r_p=(\log p)q/(1-q^2)$. Rational independence of the logarithms of any finite set of primes gives dense joint phases for a common frequency. The tails converge absolutely and uniformly, so the closure of the multiplier range is the set of sums over all these circles. Write $C=\sum c_p$ and $R=\sum r_p$. The largest radius is $r_2$ because $y/\sinh(\beta y)$ decreases for $y>0$. For finitely many prescribed lengths, the vector sums fill the annulus from the largest uncancelled length to the total length. Rotating one vector sweeps the interval in the triangle inequality for two lengths, and the remaining vectors can be added successively. Passing to the limit as the tail length tends to zero gives the closed annulus about $C$ with inner and outer radii $\max(0,2r_2-R),R$. Since $0<C<R$ and $C+R=P_\beta(0)$, its distance to the origin gives the displayed formula.

`ARGUED` The threshold $\beta_*$ is the unique solution of the following equation, and the inverse is bounded precisely for $\beta>\beta_*$.

$$
\sum_{p\ge3}\frac{(2^\beta+1)\log p}{p^\beta-1}=\log 2.
$$

Isolating the prime $2$ in $2r_2=P_\beta(0)$ gives this equation. For every $p\ge3$, the ratio $(2^\beta+1)/(p^\beta-1)$ decreases strictly. The weighted sum diverges as $\beta\downarrow1$ by the simple pole of $\zeta$, and tends to zero as $\beta\to\infty$ by dominated convergence. This threshold is also the supremum of the real parts of the zeros of $\zeta'$ determined by Arias de Reyna and van de Lune. [Original paper](https://arxiv.org/abs/1107.5134)

`CERT` Interval evaluation of $2r_2+\zeta'(\beta)/\zeta(\beta)$ at $2.8130140202528$ and $2.8130140202530$ gives negative and positive signs respectively. Thus at $\beta=3$ the full-frequency inverse is stable. At $\beta=2$ exact identification still holds, while the full-frequency error amplification is unbounded.

`ARGUED` Two weights individually below the threshold can stabilize recovery together. For the same route error $f\in L^2$, observe $\mu_a*f,\mu_b*f$ at $a=5/2$ and $b=14/5$. Their individual full-frequency floors vanish, yet for every real frequency $\xi$,

$$
|2P_b(\xi)-P_a(\xi)|>0.02629 .
$$

One prime-power coefficient gives this bound. Put $w(n)=2n^{-b}-n^{-a}$, positive for $n<2^{10/3}$ and negative above that cutoff. Write $M_s=-\zeta'(s)/\zeta(s)$. The positive coefficients end at integer $10$, so the full absolute coefficient mass is exactly

$$
S=\sum_{n\ge2}\Lambda(n)|w(n)|
=2\sum_{n=2}^{10}\Lambda(n)w(n)-(2M_b-M_a).
$$

Separate the coefficient at $n=2$. The reverse triangle inequality bounds the modulus below by $2(\log2)w(2)-S$ for arbitrary phases on the other terms, in particular those generated by a common frequency.

`CERT` Interval evaluation puts this lower bound between $0.02629742$ and $0.02629744$. Cauchy–Schwarz and Plancherel then give

$$
\|f\|_2 \le \frac{\sqrt5}{0.02629}
\left(\|\mu_a*f\|_2^2+\|\mu_b*f\|_2^2\right)^{1/2}.
$$

These two separately calibrated readings with the original weights jointly control the error on the same route. The coefficient comes from one explicit linear combination and leaves room for a smaller optimal joint constant.

`ARGUED` Can an instrument restricted to a different tuning range also select stable observations? For any $1<a<b$, finitely many weights in $I=[a,b]$ suffice for a strictly positive full-frequency floor of the joint readings. This includes intervals lying entirely below $\beta_*$. The existence argument does not specify the number of weights in advance.

Choose a phase $z_p$ of modulus $|z_p|=1$ for each prime and extend completely multiplicatively to $z_n$. Put $F_z(s)=\sum_{n\ge2}\Lambda(n)z_n n^{-s}$. The series converges absolutely and uniformly on every compact subset of $\Re s>1$, and is holomorphic there. The space of phase choices is compact. The function $z\mapsto\max_{\beta\in I}|F_z(\beta)|$ on this space is continuous because the finite sums are continuous and their tails are uniform over phases. Its value cannot vanish. Analytic uniqueness would then give $F_z\equiv0$, whereas $2^\sigma F_z(\sigma)\to(\log 2)z_2\ne0$ along the real axis as $\sigma\to\infty$. Thus the minimum $A_I$ of this maximum over phase choices is strictly positive.

Put $B_I=\sum_{n\ge2}\Lambda(n)(\log n)n^{-a}<\infty$. Choose a finite grid in $I$ so that every weight has a grid point at distance less than $A_I/(2B_I)$. The derivative has modulus at most $B_I$, so for each phase choice at least one grid multiplier has modulus at least $A_I/2$. Taking the physical frequency phases $z_p=e^{i\xi\log p}$ gives the uniform bound for all frequencies. The preceding pair of rational weights also provides a reproducible numerical floor.
