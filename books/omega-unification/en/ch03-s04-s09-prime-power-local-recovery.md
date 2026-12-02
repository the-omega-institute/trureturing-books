# Prime-power jumps, clock calibration and stable recovery

<a id="local-prime-power-jumps-and-the-curvature-of-a-nonlinear-clock"></a>

<a id="local-recovery-of-prime-power-jumps-from-integrated-readings"></a>

## Recovering jumps from integrated readings

The local second difference measures how the integrated reading changes across an isolated prime power.

At what scale is the integrated reading smooth? Write $r_+=\max(r,0)$ on the positive real axis. The [finite sum for the integrated remainder](ch03-s04-s11-composable-smoothing-windows.md#ou-window-fejer-tails) gives

$$
H(x):=U(x)+x\log x-(1+\gamma_E)x
=\sum_{n\ge 2}\frac{\Lambda(n)}{n}(x-n)_+,\qquad
U''=\sum_{n\ge 2}\frac{\Lambda(n)}n\,\delta_n-\frac{dx}{x}.
$$

`ARGUED` Only finitely many hinges contribute on each bounded interval. The first identity gives continuity of $U$. Each hinge has a step as its first derivative and a unit point mass at $n$ as its distributional second derivative, giving the second identity. The background curvature $-1/x$ is smooth everywhere. Each prime power contributes a definite jump in slope. The [Fejér remainder estimate](ch03-s04-s11-composable-smoothing-windows.md#ou-window-fejer-tails) uses the [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) to bound the large-scale error. The local identity follows from the definition.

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

## Can three unlabeled prime-power jumps calibrate a frame angle? {#prime-local-three-label-calibration}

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

<a id="prime-local-observer-clock-mixture"></a>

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
Call this bound $E$. An observation with $|\widehat R|>E$ rejects the catalogue. In the model with a single extra rate $1/6$, the condition $h>3E/\sqrt2$ guarantees detection even at the worst allowed error. At $\delta=10^{-5}$ and $\epsilon=3\cdot10^{-10}$, we have $E<0.007583$ and $3E/\sqrt2<0.016086$. A $10\%$ fraction at rate $1/6$ gives $R=\sqrt2/15>0.09428$, so the error intervals of the two models are disjoint. If the only error comes from independently sampled cosine records, each of the $m$ observations per setting lies in $[-Y(0),Y(0)]$. Hoeffding’s inequality and a union bound over the twelve means give joint success probability at least $1-\alpha$ when $m\ge 2Y(0)^2\epsilon^{-2}\log(24/\alpha)$. At $\alpha=0.05$ and $Y(0)<0.04614$, a conservative sufficient budget is $3\cdot10^{17}$ records per setting. [Full-spectrum normalization bound](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)

<a id="prime-local-clock-prime-divisor-inverse"></a>

**What can a single prime-power sequence recover when all running rates are reciprocal integers?** `MODEL` In the [independent rate mixture](#prime-local-observer-clock-mixture) allow rates $1/d$ for $d=1,\ldots,D$ and a stopped remainder. Fix a prime $p\ge5$, put $z=p^{-1/2}$, and let $J_n$ be the right-minus-left derivative jump of the unnormalized mean $G$ at $n\log p$, divided by $z\log p$. Unique factorization of prime powers and the derivative factor for rate $1/d$ give
$$
J_n=\sum_{d\mid n} a_d z^{n/d-1},\qquad a_d=w_d/d,
$$
with zero coefficients outside the catalogue. The coefficient of $a_n$ is one in row $n$; every other unknown has smaller index. Subtract the contributions already recovered to obtain $a_n$. At the settings $n\le N$, a running clock of denominator greater than $N$ makes the same jump contribution as an equal mass of stopped clocks.

`ARGUED` Suppose each normalized jump has absolute error at most $\eta$. Write $E$ for the largest error in the first $N$ reconstructed coefficients. The proper-divisor weights in each row sum to at most $\sum_{k\ge2}z^{k-1}=z/(1-z)<1$, giving $E\le\eta+Ez/(1-z)$. For $n\le\min(N,D)$ this yields
$$
|\widehat w_n-w_n|\le n\,\frac{1-z}{1-2z}\,\eta .
$$
For example, with $p=17$ and raw derivative-jump error $e$, the right side is less than $2.15\,n e$. The order of the loss in $n$ is necessary. With settings restricted to $n\le D$, move mass $h$ from stopped clocks to rate $1/D$. Only the last normalized jump changes, by $h/D$. Even with all recursion coefficients known, the change in the largest-denominator weight can be $D$ times the jump discrepancy. These bounds start with errors in the measured derivative jumps. Errors in three-point mean readings must first be converted to jump units.

<a id="prime-local-observer-clock-spectral-sampling"></a>

**Can repeated readings of one observer reduce the sample budget for the four-jump test?** `MODEL` Use the [four-rate clock residual](#prime-local-observer-clock-mixture). Each record holds one unknown rate $\nu\in[0,1]$ and one identified zero fixed across twelve control delays $u$, returning the conditional cosines $\cos(\nu\gamma u)$. The records are independent, and the rate and ordinate are independent. Broaden the zero preparation to width $\kappa=2/\delta$. Write $T(a)=\sum_\gamma(a^2+\gamma^2)^{-1}$ and sample an ordinate with law $Q_\kappa(\gamma)=1/[T(\kappa)(\kappa^2+\gamma^2)]$, counting both signs with multiplicity. The apparatus must read a conditional cosine at each delay within a record. Independent binary clicks would require an additional noise term in the following recordwise cancellation bound.

`ARGUED` For $n=(6,2,3,1)$ set $b_n=(8,-4,-4\sqrt2,3\sqrt2)/\log2$ and $A=\sum|b_n|$. Write $C(u)=\cos(\nu\gamma u)$ and $\Delta_\delta^2 C(t)=C(t-\delta)-2C(t)+C(t+\delta)$. Record
$$
Z=\frac{T(\kappa)(\kappa^2+\gamma^2)}{1+\gamma^2}\sum_n b_n\frac{\Delta_\delta^2 C(t_n)}{\delta}.
$$
In the expectation the sampling law $Q_\kappa$ cancels the change of weight, so $\mathbb EZ$ equals the three-point residual $R_\delta$ at spectral width one. Since $|\Delta_\delta^2 C|\le4\min(1,\gamma^2/\kappa^2)\le8\gamma^2/(\kappa^2+\gamma^2)$, we have $|Z|\le8AT(\kappa)/\delta$ without labelling the clock rate. For $s=a+1/2>1$ put $U(a)=1/s+1/(s-1)+\tfrac12\log(s/(2\pi))$. The paired Hadamard product gives $aT(a)=(\xi'/\xi)(s)\le U(a)$, using $\zeta'(s)/\zeta(s)\le0$ and $\psi(s/2)\le\log(s/2)$ in the upper bound. Thus $|Z|\le4AU(\kappa)$ grows at most logarithmically in $1/\delta$. [Prime-side normalization estimate](ch03-s04-s09-s01-prime-jump-calibration.md#readout-ou-local-prime-jump-density)

`CERT` At $\delta=10^{-5}$ and $\kappa=200000$, one has $|Z|<655.154$. Hoeffding’s inequality for $2\cdot10^9$ independent records gives $|\overline Z-R_\delta|\le0.04$ with probability above $0.95$. If a complete catalogue through $|\gamma|\le H$ is used, draw from the conditional law and replace $T(\kappa)$ in $Z$ by the sum $T_H(\kappa)$ over that catalogue. The mean is then the unnormalized truncated residual. Its omitted tail is at most
$$
\frac{4A}{\delta}\sum_{|\gamma|>H}\frac{1}{1+\gamma^2}
\le\frac{8A\,T(H)}{\delta}\le\frac{8A\,U(H)}{H\delta}.
$$
The first bound uses $|\Delta_\delta^2 C|\le4$ and the second uses $\gamma^2>H^2$. For $H=10^{11}$ the tail bound is below $0.002969$. The curvature bias across the four windows is at most $12A\delta<0.003792$. Their sum with $0.04$ stays below $\sqrt2/30$, half the residual separation between the original catalogue and one containing ten percent of clocks at rate $1/6$. Thresholding at that midpoint gives a $95\%$ test for the two classes. The remaining error allowance in residual units is about $0.0003804$. If each cosine has absolute error at most $e$ and the weights are exact, an additional allowance of $4Ae\,\max_{|\gamma|\le H}[T_H(\kappa)(\kappa^2+\gamma^2)/(1+\gamma^2)]/\delta$ covers these errors. This budget requires repeatable records, calibrated cosines, and the stated complete catalogue or a full-spectrum sampler. The frozen declaration supplies the real parts of the zeros. Ordinates and instrument readings are separate inputs.

## Clock curvature from two labeled jumps {#prime-local-two-label-clock-curvature}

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

## At which weights is recovery from the prime-power reading stable? {#prime-local-mangoldt-probe-stability}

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

## Complete delay curves, short intervals and finite samples {#prime-local-what-delay-data-identify}

<a id="prime-local-all-delay-clock-law"></a>

**What can the full delay curve recover when the possible clock rates are unknown?** `MODEL` On each preparation draw a rate $X$ in $[0,1]$, hold it fixed for that run, and draw the zero independently. Use the [centered Poisson spectrum](ch03-s04-s09-s01-prime-jump-calibration.md#jump-observer-clock-mixture) as a reference and put $Y(t)=\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$, counting positive ordinates with multiplicity. The frozen critical-line input supplies the zero interpretation of this spectral readout. The experiment supplies the exact mean $G(t)=\mathbb E Y(Xt)$ at every delay. For example, half the clocks stopped and half running at $1/4$ give $G(t)=[Y(0)+Y(t/4)]/2$.

`ARGUED` For $0<a<1$ put $I_a(H)=\int_0^\infty [Y(0)-H(t)]t^{-1-a}\,dt$. The kernel integral $K_a=\int_0^\infty(1-\cos u)u^{-1-a}\,du$ is positive and finite because the numerator is bounded by $u^2/2$ near zero and by two at infinity. Changing variables in each nonnegative term and applying Tonelli's theorem to the sum and expectation gives
$$
I_a(Y)=K_a\sum_{\gamma>0}\frac{2\gamma^a}{1+\gamma^2},\qquad
\frac{I_a(G)}{I_a(Y)}=\mathbb E X^a .
$$
The classical zero-counting bound $N(T)=O(T\log T)$ ensures convergence. The contribution on $2^k\le\gamma<2^{k+1}$ is $O((1+k)2^{-k(1-a)})$. A stopped clock contributes zero to the numerator. In the example the integral ratio at $a=1/2$ is $1/4$. [Fractional absolute moments from characteristic functions](https://arxiv.org/abs/1809.07460)

Let $M(z)=\int_{(0,1]}x^z\,d\mu(x)$ for the probability law $\mu$ of the rates. It is holomorphic on $\operatorname{Re}z>0$ since $x^b|\log x|^k$ is bounded for each lower bound $b>0$ on the real part and each fixed $k$. Two laws giving the same complete delay curve agree on $M(a)$ for $0<a<1$, hence throughout the half-plane. All their positive integer moments agree, and their total probability fixes the zeroth moment. Uniform polynomial approximation of continuous functions on $[0,1]$ gives equality of the laws. The stopped fraction also equals $1-\lim_{a\downarrow0}M(a)$. This uniqueness result uses exact means over all delays.

<a id="prime-local-finite-window-stopped-fraction"></a>

**How much of the clock population is actually stopped if the main clock is observed only up to $T$?** `MODEL` Keep the independent sampling of the [full delay curve](#prime-local-all-delay-clock-law) and denote the stopped fraction by $p_0=\Pr(X=0)$. Divide the positive spectral weights $2/(1+\gamma^2)$ by $Y(0)$ and draw the ordinate $\gamma$ from this probability law. Then $F(t)=G(t)/Y(0)=\mathbb E\cos(\gamma Xt)$. Average under a triangular time window, defining $\operatorname{sinc}(u)=\sin(u)/u$ with value one at zero. Integrating each cosine gives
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

<a id="prime-local-clock-law-local-logarithm"></a>

**How much of the clock-rate law is present in an exact short-delay curve before the first prime-power jump?** `MODEL` Keep the [independently sampled rate](#prime-local-all-delay-clock-law) $X\in[0,1]$. On $0<s<\log2$ the [paired-zero explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives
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

These odd moments suffice to determine the rate law. Push the measure $x\,d\mu(x)$ forward under $x\mapsto x^2$ on $[0,1]$. Its $k$th moment is $\mathbb E X^{2k+1}$. Polynomial approximation on the compact interval determines that measure. It recovers $\mu$ on every interval bounded away from zero, and total probability determines the mass at zero. This conclusion uses an entire open interval of exact means. [Finite windows and readout error](#prime-local-finite-window-stopped-fraction)

<a id="prime-local-clock-finite-exact-alias"></a>

**Can exact means at any prescribed finite set of delays determine the fraction of stopped clocks?** `MODEL` Allow any rational rate $x\in[0,1]$, sampled independently of the zero ordinate. For fixed delays $t_1,\ldots,t_m$, put $\phi(t)=Y(t)/Y(0)$ and form the individual-rate readout vector $v(x)=(1,\phi(t_1x),\ldots,\phi(t_mx))$. The spectral weights are summable, so $v$ is continuous at zero. Its first coordinate retains total probability.

`ARGUED` Choose finitely many positive rational rates $x_1,\ldots,x_d$ whose vectors form a basis of the span of all positive rational rate vectors. This finite-dimensional space is closed and hence contains $v(0)$. For positive rational $u<\min_j x_j$, write
$$
v(0)-v(u)=\sum_j a_j(u)v(x_j).
$$
As $u\downarrow0$ the left side tends to zero, so every coefficient in this fixed basis tends to zero. The first coordinate gives $\sum_j a_j(u)=0$. The signed measure $\delta_0-\delta_u-\sum_j a_j(u)\delta_{x_j}$ integrates each prescribed readout to zero. Its support points are distinct, so its positive and negative parts each have mass $W=1+\tfrac12\sum_j|a_j(u)|$. Normalize each by $W$ to obtain two rate distributions with **identical exact means** at every prescribed delay. Their stopped fractions are $1/W$ and zero, with a difference arbitrarily close to one.

Every estimator based on these exact means receives the same input under both preparations. Its worst-case absolute error is at least half the difference in stopped fractions. Sending $u\downarrow0$ gives a lower bound of $1/2$, attained by the constant estimate $1/2$. This bound takes the worst case over the allowed rate distributions. The [continuous short-delay experiment](#prime-local-clock-law-local-logarithm) supplies means on an entire open interval.

## Clock rates with tagged zero ordinates {#prime-local-clock-rate-spectral-tags}

<a id="prime-local-correlated-clock-spectral-label"></a>

**If the observer's rate depends on the sampled zero, can all delays still identify the rate law?** `MODEL` Keep the [normalized positive spectrum](#prime-local-all-delay-clock-law), allowing the rate $X$ and ordinate $\gamma$ within a record to be dependent. Choose two distinct positive ordinates $g<h$ and put $r=g/h$. Take an equal probability mass $\lambda>0$ from each spectral atom and pair all remaining probability mass with a stopped clock $X=0$.

| Selected ordinate | Clock rate in the first preparation | Clock rate in the second preparation |
|---|---:|---:|
| $g$ | $1$ | $r$ |
| $h$ | $r^2$ | $r$ |

`ARGUED` The observed frequencies $\gamma X$ on the two selected masses are $g,gr$ in the first preparation and $gr,g$ in the second. Thus the complete curves $\mathbb E\cos(\gamma Xt)$ agree pointwise, and both experiments use the same marginal distribution of zero ordinates. Their stopped fractions are both $1-2\lambda$. The first population nevertheless has a higher mean rate by $\lambda(1-r)^2>0$. Retain the ordinate label and read $\mathbb E[\mathbf1_{\{\gamma=g\}}\cos(\gamma Xt)]$. The difference between the two readings is $\lambda[\cos(gt)-\cos(grt)]$, strictly negative at $t=\pi/g$ since $0<r<1$. This single tagged mean separates the two preparations. The construction preserves the probability of each ordinate while changing how rates and ordinates are paired in a record.

<a id="prime-local-two-ordinate-clock-values"></a>

**How large is the tagged contrast at the first two positive zeros?** `CERT` Use $g=14.134725142$ and $h=21.022039639$ in the [two correlated preparations](#prime-local-correlated-clock-spectral-label), enclosing each tabulated ordinate with half-width $3\cdot10^{-9}$. Since $Y(0)<0.047$, each of these positive ordinates has probability at least $2/[(1+h^2)\,0.047]>0.05$. Assign $5\%$ of the full population at each ordinate and stop the remaining $90\%$. Substituting the ordinate intervals gives
$$
0.00536685<0.05(1-g/h)^2<0.00536687,\qquad
0.02422732<0.05[1+\cos(\pi g/h)]<0.02422734.
$$
The first quantity is the mean-rate gap. The second is the absolute difference of the full-population means of $\mathbf1_{\{\gamma=g\}}\cos(\gamma Xt)$ at the calibrated delay $t=\pi/g\simeq0.22226061$. A conditional mean computed only among records with label $g$ requires division by the total probability of that label. [Odlyzko's table of positive zero ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## How do three noisy function values recover a jump height? {#prime-local-noisy-function-values}

`ARGUED` The calibrations above use derivative jump heights. If the instrument reports function values, a known jump center admits a worst-case error calculation. Translate that center to $0$ and take an interval $[-w,w]$ containing no other jump. Let the true curve $f$ be continuous with derivative Lipschitz constant at most $L>0$ on each side. Each reported function value has absolute error at most $\delta>0$. To estimate $H=f'(0+)-f'(0-)$, take
$$
h=\min(w,2\sqrt{\delta/L}),\qquad
\widehat H=\frac{Y(h)-2Y(0)+Y(-h)}h .
$$
Each secant slope differs from its one-sided derivative by at most $Lh/2$, and the three reading errors contribute at most $4\delta/h$. Thus $|\widehat H-H|\le Lh+4\delta/h$. This is the smallest worst-case error guaranteed on the stated local function class, even if the entire interval is observed. When the window is wide enough it equals $4\sqrt{L\delta}$.

For sharpness put $f_*(\pm x)=-\delta+(2\delta/h+Lh/2)x-Lx^2/2$ for $0\le x\le h$. Since $h\le2\sqrt{\delta/L}$, this curve increases from $-\delta$ to $\delta$ as $x$ increases. If $h<w$ its slope reaches zero at $h$, so extend it as the constant $\delta$. The curve satisfies $|f_*|\le\delta$ on the whole interval and its jump at the center is exactly $Lh+4\delta/h$. Both $f_*$ and $-f_*$ admit the identically zero observation, forcing this error on any estimator. Adding the same sufficiently large multiple of $|x|$ to both curves gives an example with two positive jump heights. The sharp bound allows the local background to vary. Extra information about the full prime spectrum or the explicit-formula background can impose additional constraints.

### Can four whole-lap readings locate a prime power between grid points? {#prime-local-native-lap-grid}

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

<a id="prime-local-native-lap-two-widths"></a>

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

### Can two Poisson widths locate two unknown jumps? {#prime-local-native-four-moment-inverse}

`MODEL` In the [two-width lap experiment](#prime-local-native-lap-two-widths), use widths $\eta,2\eta$ and retain both residuals separately at each width. Suppose the calibrated cell contains one or two distinct positions $s_i$ with positive weights $b_i$. In the explicit formula $b_i=\Lambda(e^{s_i})e^{-s_i/2}$. After restoring the known cell origin and removing each width's normalization, the same arithmetic weights and positions in both preparations give $A=M_{-2},B=M_{-1},C=M_1,D=M_2$, where $M_k=\sum_i b_i z_i^k$ and $z_i=e^{\eta s_i}$. The products $AD$ and $BC$ used in the preceding test discard the individual moment values.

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

### Can a finite zero catalogue reject one location in the 31/32 cell? {#prime-local-native-lap-finite-zero-certificate}

`MODEL` Use the four whole-lap settings $s_k=k/21$ for $k=71,\ldots,74$ and the two calibrated Poisson widths $w=1,2$. Keep the same signed zero throughout a trial. The full normalized mean is $F_w(s)$ with known $Z_w$. In the arithmetic units $Y_w=Z_w F_w/w$, the finite catalogue contributes
$$
 Y_{w,T}(s)=2\sum_{0<\gamma\le T}\frac{\cos(s\gamma)}{w^2+\gamma^2}.
$$
Count multiplicities and pair both signs. A cosine mean conditional on retention must be multiplied by $Z_{w,T}/w$, where $Z_{w,T}=2w\sum_{0<\gamma\le T}(w^2+\gamma^2)^{-1}$. The frozen theorem fixes the real parts. The catalogue supplies the ordinate intervals. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Two-width test and cell calibration](#prime-local-native-lap-two-widths)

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

Return to the [prime-power calibration tests](ch03-s04-s09-s01-prime-jump-calibration.md#jump-local-prime-power-recovery).
