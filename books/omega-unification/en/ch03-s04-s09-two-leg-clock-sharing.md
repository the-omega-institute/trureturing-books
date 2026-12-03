# Sharing and switching rates on two gate legs

<a id="jump-clock-switch-two-legs"></a>

Keep the same spectral probe and change the rule for selecting the two leg rates. The first-prime response can then depend on how the rates are coupled.

<a id="clock-first-prime-spliced-tail"></a>

**How does redrawing the path halfway through a tick change the prime spectrum?** `MODEL` Give each half a master duration $t/2$. Keep one sampled zero frequency $\Gamma$ for the whole path, independent of the clock rates. Sharing rate $X$ gives total phase $\Gamma tX$. With an independent midpoint redraw, the two rates $X_1,X_2$ have the same law and the phase is $\Gamma tS$, where $S=(X_1+X_2)/2$. For a proper-time realization, use two constant-speed loops returning to the same junction. For $X_i>0$, set the speed on the timelike loop to $c\sqrt{1-X_i^2}$ and adjust its length to the sampled rate. Treat $X_i=0$ as the ideal zero-rate limit as the speed approaches $c$. Both protocols share the master duration and reunion events and give the same mean elapsed clock time. Use the unnormalized width-one paired-zero trace $Y$ below. Assume $F(y)=\Pr(1-X\le y)\sim C y^\alpha$ with $C>0,\alpha>0$.

`ARGUED` The average rate is within $y$ of one exactly when the two rate deficits sum to at most $2y$. Put $D=1-X$. Conditional on $D\le s$, the distribution function $F(sv)/F(s)$ of $D/s$ tends to $v^\alpha$ for $0\le v\le1$. Monotonicity of the distribution functions and continuity of the limit give uniform convergence on the unit interval. Integrate the probability of the second deficit meeting the remaining allowance over the first deficit, then set $s=2y$. This gives
$$
\Pr(1-S\le y)\sim C^2(2y)^{2\alpha}\int_0^1(1-v)^\alpha\,d(v^\alpha).
$$
The integral is $\Gamma(\alpha+1)^2/\Gamma(2\alpha+1)$, where $\Gamma(\cdot)$ denotes the gamma function. By the [first-prime response of the fastest-clock tail](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-first-prime-tail), the two prime contributions start at powers $\alpha+1$ and $2\alpha+1$. If $0<\alpha<1$, both precede the $O(u^3)$ smooth remainder in the four-point difference of the measured means.

For the [uniform arc parameter](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-arc-mixture-moments), $F(y)=\sqrt{y/(2-y)}$. Independent redraw gives $\Pr(1-S\le y)\sim\pi y/4$. Write $u=t-L\downarrow0$ after $L=\log2$ and use $J=L/\sqrt2$ as the unit. The leading term of the four-point difference $K(u)/J$ is $2u^{3/2}/(3\sqrt{2L})$ with a shared path and $\pi u^2/(8L)$ with a midpoint redraw. The measured exponent tests how the two halves are joined.

<a id="jump-native-two-gate-clock-coupling"></a>

**Can two Dazhuang instructions and their single-gate equivalent reveal whether the clock changed at the junction?** `MODEL` In §38.18 take $G=H_{+++,+--}$ (code $210$) and $D=H_{---,-++}$ (code $143$). Since $u_\alpha^2=-u_{-\alpha}$, the two signs cancel in the bilateral action, giving $G^2=D$ on every input spinor. Allocate master duration $t$ to the single gate and $t/2$ to each of the two gates. A passive clock accumulates phase, using one independently drawn zero frequency for both steps. The single rate $X$ and the two rates $X_1,X_2$ have the same marginal law. Put $S=(X_1+X_2)/2$, $L=\log2$ and $J=L/\sqrt2$. [Comparing native gate paths](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-native-gates)

`ARGUED` At $L<t<\log3$, after subtraction of the smooth background, the prime $2$ contributes $J\mathbb E f(X)$ or $J\mathbb E f(S)$ with $f(x)=\sinh((tx-L)_+)$. Convexity gives $\mathbb E f(S)\le\mathbb E f(X)$. Equality at fixed $t$ holds precisely when almost every pair satisfies $X_1=X_2$ or $\max(X_1,X_2)\le L/t$. Whenever one rate clears the threshold and the rates differ, the interval between them contains a strictly convex segment. This identifies the couplings visible at that delay.

`CERT` Take rates $3/5$ and $4/5$ with equal marginal probabilities, and let $r=\Pr(X_1\ne X_2)$. At $t_*=5L/4$ the single-gate mean has an upward slope jump of $2J/5$. Only the pair of fast clocks reaches the prime at this setting, with probability $(1-r)/2$. The two-step jump is therefore $2J(1-r)/5$. Sharing the clock, redrawing independently, and always exchanging fast and slow give $2J/5,J/5,0$, respectively. Read three full-spectrum means at $t_*-\delta,t_*,t_*+\delta$ with $\delta=0.005$. The nearest other kink is over $0.12$ away, and all accumulated lags passed to the spectral trace $Y$ lie in $[0.5,1]$. By the [smooth-curvature bound for the three-point window](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-prime-parity), absolute error at most $10^{-5}$ per mean bounds the jump error by $4\delta+4\cdot10^{-5}/\delta=0.028$. The three error intervals are disjoint.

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

Under uniform hemisphere area and the saturating three-event clock calibration, $X$ is uniform on $[0,1]$. Oppositely ordered quantiles then give effective rate $1/2$ and zero response throughout the first-prime window. The same ordering gives $[\cosh(t-L)-1]/t$. For independent legs the density of the effective rate at $s\ge1/2$ is $4(1-s)$. Integrating from $s=L/t$ to one gives $4[\sinh(t-L)-(t-L)]/t^2$. All three values are in the same prime-contribution units $J$. [Three arc preparations](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-arc-mixture-moments)

<a id="jump-clock-three-leg-prime-incompatible"></a>

**Can three legs with the same rate distribution share one optimal coupling at two delays?** `MODEL` Give the legs durations in the ratio $2:3:4$ and use one zero ordinate independent of the rates throughout. The normalized rate of leg $i$ is $X_i=3/4+x_i/1024$, with each $x_i$ uniform on $-6,-1,1,6$ and with arbitrary joint law. Write $W=2x_1+3x_2+4x_3$, so the effective rate is $S=3/4+W/9216$. The [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives $\rho=1/2+i\gamma$ for each nontrivial zero, so the centered spectral phases along the legs add to $\gamma t S$. Put $L=\log 2$ and $J=L/\sqrt2$. For $h=-8,2$, set $q_h=3/4+h/9216$, $t_h=L/q_h$, and $\lambda_h=t_h/9216$. Both thresholds lie in $(2/3,1)$, giving $L<t_h<\log 3$ since $8<9$ implies $(3/2)\log 2<\log 3$. After subtracting the calibrated background, the prime-$2$ response divided by $J\lambda_h$ is $R_h=\mathbb E[\sinh(\lambda_h(W-h)_+)/\lambda_h]$. [Explicit formula for the first-prime term](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-first-prime-tail)

`ARGUED` First use the hinge readings $C_h=\mathbb E(W-h)_+$. Every coupling has $\mathbb EW=0$, so
$$
C_{-8}+C_2=8+\mathbb E\!\left[(-8-W)_++(W-2)_+\right].
$$
The term in brackets is the distance of $W$ from $[-8,2]$. In the state order $-6,-1,1,6$, define three tables $a_1=(7,5,4,0)$, $a_2=(9,4,3,0)$, and $a_3=(12,9,7,0)$. At every triple this distance is at least $16-a_1(x_1)-a_2(x_2)-a_3(x_3)$. To check, fix the first two coordinates, add the three table values to the distance, subtract $16$, and take the minimum over the four values of $x_3$. The four resulting rows are $(0,2,1,0)$, $(0,0,1,1)$, $(3,0,0,0)$, and $(0,0,0,0)$. Averaging with the three fixed marginals gives a mean distance of at least $16-(16+16+28)/4=1$, so $C_{-8}+C_2\ge9$.

Coupling $P$ assigns equal probability to $(-6,-6,6),(-1,1,1),(1,6,-6),(6,-1,-1)$, yielding $W=-6,5,-4,5$ and $C_{-8}(P)=8$. Coupling $Q$ assigns equal probability to $(-6,6,-1),(-1,-6,6),(1,-1,1),(6,1,-6)$, yielding $W=2,4,3,-9$ and $C_2(Q)=3/4$. Each column of either coupling contains all four states. Since $0\le (W-h)_+\le62$ and $0<\lambda_h<2/9216$, the hyperbolic sine argument is less than one. The Taylor remainder and $\cosh(1)<2$ give $0\le\sinh u-u\le u^3/3$ for $0\le u\le1$. Hence every coupling satisfies
$$
0\le R_h-C_h\le\frac{4\cdot62^3}{3\cdot9216^2}<\frac1{100}.
$$
The two readings add to at least $9$ under any one coupling, while $R_{-8}(P)+R_2(Q)<8+3/4+2/100<9$. Thus every coupling can be strictly improved at one or both delays. This obstruction uses three identical rate marginals, fixed unequal durations, and two background-subtracted readings. The earlier example of a Fréchet class with no convex-order minimum uses three different distributions. [Bernard, Jiang, and Wang, Example 3.1](https://www.math.uwaterloo.ca/~wang/papers/2014Bernard-Jiang-Wang-IME.pdf)

<a id="jump-clock-three-leg-address-spacing"></a>

**How should the duration be split to separate all three-leg clock states?** `MODEL` Use the three rates $3/4+x_i/1024$ and one shared independent zero ordinate. Each $x_i$ is one of $-6,-1,1,6$, and the joint preparation is arbitrary. Let the duration fractions $a,b,c\ge0$ sum to one. First compare the addresses $ax_1+bx_2+cx_3$. If two different states have the same address, the minimum spacing is zero.

`ARGUED` The largest minimum spacing is $2/19$, attained precisely by the ratio $2:4:13$ and its permutations. Sort the weights and multiply them by $19$, writing $A\le B\le C$. The difference set for one coordinate is exactly $D=\{0,\pm2,\pm5,\pm7,\pm12\}$, and the three differences can be chosen independently. The spacing test therefore compares $|d_1A+d_2B+d_3C|$ for all nonzero $d\in D^3$ under $A\ge0$, $A\le B\le C$, and $A+B+C=19$. At $(A,B,C)=(2,4,13)$ all $728$ integer absolute values are at least $2$, and $d=(5,-2,0)$ gives equality. The upper bound can be checked by intersecting rational half-planes. Eliminate $C=19-A-B$ and start with the triangle whose vertices are $(0,0),(0,19/2),(19/3,19/3)$. For each $d$ with positive first nonzero coordinate, intersect each remaining piece with $d_1A+d_2B+d_3C\ge2$ and separately with $d_1A+d_2B+d_3C\le-2$, retaining line segments and single points. Insert the intersections with each boundary and discard the vertices outside the half-plane. Only $(A,B)=(2,4)$ remains. The constraints use the original differences, so each one comes from a pair of actual addresses.

`ARGUED` In effective clock-rate units the optimal spacing is $\delta=1/9728$. For a calibrated rate read on each trial, nearest-address decoding tolerates error strictly less than $\delta/2$. At error $\delta/2$, a closest pair of addresses can give the same midpoint reading.

If the instrument reads population spectral means around chosen delays, the first-prime term can recover each address probability. Let $s_j$ be an effective rate address and $p_j$ its probability. Put $L=\log 2$ and $J=L/\sqrt2$. The frozen classical RH theorem gives $\rho=1/2+i\gamma$, so the centered phase accumulates to $\gamma t s_j$. After subtracting the calibrated background, the mean in the first-prime window is $F(t)=J\sum_j p_j\sinh((ts_j-L)_+)$. All addresses lie in $[3/4-6/1024,3/4+6/1024]$, so their jumps $t_j=L/s_j$ are in $(L,\log3)$. Two jumps are at least $L\delta$ apart since $|t_j-t_k|=L|s_j-s_k|/(s_js_k)$ and $s_js_k\le1$. [Frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Explicit formula for the first-prime term](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-first-prime-tail)

At each $t_j$, choose $h>0$ so the three-point window stays within the first-prime window and $h<L\delta$. The only slope jump is $Js_jp_j$. The continuous curvature has magnitude at most $J$, since $ts_j-L<\log(3/2)$ and $\sinh(\log(3/2))<1$. If each background-subtracted reading has error at most $\epsilon$, dividing the three-point second difference by $hJs_j$ gives a probability estimate with
$$
|\widehat p_j-p_j|\le\frac{h+4\epsilon/(Jh)}{s_j}.
$$
The area of the triangular window gives the curvature term $h$. The sum of the magnitudes of the three sample coefficients gives $4\epsilon$. Each address comes from one state triple, so these probabilities give the joint table of the preparation. The bound uses readings from the same preparation across all windows and includes background subtraction in $\epsilon$.

<a id="jump-clock-three-leg-minimal-mean-readouts"></a>

**How many population means are needed when the margins are known?** `MODEL` Keep the durations in the ratio $2:4:13$ and use the first-prime response above. All three margins of the same joint preparation are known to be uniform. The legs share one ordinate independent of the preparation, and each population mean has its background subtracted.

`ARGUED` At least 54 means are needed, even when each setting can depend on earlier exact readings. Run a deterministic protocol using at most 53 readings on any strictly positive legal joint table. Its linear observations along this path, together with total mass and nine independent marginal constraints, give at most 63 equations. Choose a nonzero direction in their joint kernel and scale it down before adding it to the starting table. The second table is strictly positive, has the same margins, and can be made arbitrarily close in every cell. When the two tables have the same previous readings, the protocol chooses the same next time, so all readings and any deterministic stopping decision coincide. [Lean theorem for adaptive observations](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockObservation.adaptive_readings_not_injective)

There are 54 fixed settings with a uniform error bound. Order the jump times $t_i=L/s_i$ increasingly and set $d=1/9000$ and $t_{65}=t_{64}+d$. The minimum rate gap $1/9728$ gives an adjacent jump gap greater than $d$. The rates lie in $(37/50,19/25)$ and span at most $12/1024$, so $L<t_1<t_{65}<1<\log3$ and $t_{65}-t_1<1/50$. Use $t_2,\ldots,t_{65}$ as the full candidate set, with $F(t_1)=0$ known.

Write $B$ for the linear map giving these 64 means. Let $P$ take the right secant slope at each $t_i$ minus the left secant slope, then divide by $Js_i$. Use the known zero left slope at $t_1$. For the linear hinges $s_k(t-t_k)_+$ this recovers each cell probability exactly. The difference between the actual kernel and its hinge is twice continuously differentiable, with curvature at most $(19/25)^2/49<1/50$, since $\sinh x\le xe^x\le x/(1-x)$ for $0\le x\le1/50$. The mean value theorem bounds the absolute row sums of $PB-I$ by $64(1/50)^2/(37/50)<1/20$.

Let $V$ be the space of perturbations preserving the margins. Choose a base cell. The nine other cells on the three coordinate axes are determined by the nonbase margin constraints. Total mass determines the base cell, leaving $\dim V=54$. The restriction $B|_V$ is injective. In any basis of $V$, select the 54 rows with the largest absolute determinant. Every omitted row is a linear combination of these rows with coefficients of absolute value at most one, since replacing a selected row by an omitted row otherwise increases the absolute determinant. If each selected mean has error at most $\epsilon$, solve the square system in the affine space of tables with the prescribed margins. Each cell of the result is within
$$
\frac{20}{19}\frac{4\cdot54}{J(37/50)d}\epsilon\le10^7\epsilon
$$
of the true probability. The count of 54 refers to population-mean settings. The affine decoder may return signed entries. The maximum-determinant criterion defines the settings, while the computational cost of choosing them and the number of trials needed to estimate the means remain separate questions. [Maximum-volume row selection](https://doi.org/10.1016/s0024-3795(96)00301-1) · [Written proof and error calculation](https://github.com/the-omega-institute/trureturing-books/issues/6059#issuecomment-7353116294)

A specified schedule gives a smaller bound. From $t_2,\ldots,t_{65}$, omit the ten indices $6,16,26,28,31,32,41,48,64,65$. The other 54 settings have a unique affine fit with the stated margins, and its largest cellwise error is at most $600000\epsilon$. With exact means, the fit recovers the table exactly. The fitted entries can be signed.

Let $B$ be the observation matrix for the selected means and $M$ the matrix for total mass and the nine nonbase marginal entries. Enclose the entries of $B$ by a cubic approximation to the first-prime response. The integer checks certify scaled rational matrices $G$ and $H$ with $\lVert G\rVert_\infty\le575000$ and $\lVert GB+HM-I\rVert_\infty\le1/100$, including the real coefficient enclosure. For two tables with the same margins, their difference $x$ satisfies $Mx=0$, so $(1-1/100)\lVert x\rVert_\infty\le575000\lVert Bx\rVert_\infty$. The space of allowed changes and the measured-mean space each have dimension 54. Injectivity gives the unique affine fit for any observed mean vector. The error bound applies to population means from the same preparation after subtracting the calibrated background. The three legs share one zero ordinate independent of the full triple of clock rates. The number of trials needed to estimate those means remains open. [Fixed-margin stability](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockDecoder.stable_pair) · [Affine reconstruction and error bound](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockDecoder.stable_reconstruction)

<a id="jump-clock-three-leg-shared-delay-budget"></a>

**How many means are needed when the delay origin is unknown?** `MODEL` If a command at $t$ takes effect at $t+\Delta$, the three margins remain known and the common offset $\Delta$ must be recovered jointly with the table. For $|\Delta|\le 10^{-10}$ and a strictly positive table, the minimum is 55 exact population means. Take any strictly positive starting table and any starting offset in a symmetric closed interval of positive radius, including either endpoint. For every deterministic strategy using at most 54 exact means, arbitrarily close distinct pairs have the same margins and transcript, with both offsets in the interval.

For the lower bound, fix the commands generated by the original table and offset. Pad the at most 54 observation rows and the ten marginal rows to a square 64-row system. A singular system allows a small move along its kernel at the original offset. For an invertible system, move the offset slightly within the interval and solve the new system. Continuity of the inverse keeps the fitted table strictly positive. Both constructions reproduce the original readings step by step, so an adaptive strategy issues the same commands.

The upper bound applies to two real tables with equal margins, a positive highest-rate cell in each, and both offsets of magnitude at most $10^{-10}$. Other cells may vanish. Start from the 54 explicit times above, move $t_2$ earlier by $2\cdot10^{-10}$, and add $(t_1+t_2)/2$. Only the highest-rate cell contributes to these two early means throughout the allowed offset interval. Expanding the hyperbolic sine into exponentials gives two equations that determine $p_*e^{s_*\Delta}$ and $p_*e^{-s_*\Delta}$. The top mass $p_*$ is positive, so their ratio determines $\Delta$. At a common offset, the perturbation of the 54-row observation matrix has infinity operator norm at most $384\cdot10^{-10}$. Multiplying by the preceding fixed-margin bound gives $0.02304<1$, forcing tables with equal means to agree. The readings are exact population means from the same preparation with the calibrated background subtracted. The three legs share a zero ordinate independent of the full rate triple. [Lower bound for at most 54 means](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockDelay.adaptive_readings_with_delay_not_injective) · [Identification from 55 specified commands](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockDelay.fixed_schedule_identifies) · [Proof Blueprint](https://github.com/the-omega-institute/trureturing/blob/104ced6408e43bb25088d8a7e7a77d17202adc35/Blueprint/D5/S3/Geometry/ProbabilityTransport/ThreeClockDelay.md)

**Sensitivity to errors in the means.** Use the same 55 commands and the same offset range. Suppose two candidate probability tables have the given margins and their modeled means differ by at most $\eta$ at each command. Call a candidate with highest-rate mass at least $\mu>0$ the first table. Their offsets differ by at most $80\eta/\mu$, and their largest cellwise difference is at most $620000(\eta+160\eta/\mu)$. If each candidate fits the same recorded means up to error $\epsilon$, take $\eta=2\epsilon$. In the two early equations, multiply each mean difference by the opposite hyperbolic sine factor for the second offset and subtract. This removes the second candidate's top mass. The remaining product contains the first candidate's top mass and the hyperbolic sine of the offset difference times the top rate. After bounding that difference, align the second offset and apply the fixed-margin inverse bound to the other readings. [Joint stability](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockDelayStability.fixed_schedule_stability)

The dependence on $\mu$ is necessary in order for this schedule to bound the offset. Fix the two offsets at zero and $10^{-10}$. For every $0<\mu\le1/64$, there are two strictly positive probability tables with the same uniform margins and highest-rate mass $\mu$ in both. All 55 modeled mean differences are at most $128\mu$ times the fixed offset separation. At zero top mass, the two early means vanish, and the remaining conditions can be matched by a perturbation within the common margins. Mixing both tables with the same uniform table raises the top mass to $\mu$, so only the uniform component contributes to the mean difference. [Pairs with small highest-rate mass](lean:D5/S3/Geometry/ProbabilityTransport/ThreeClockDelayStability.small_top_mass_delay_ambiguity) · [Proof Blueprint](https://github.com/the-omega-institute/trureturing/blob/f6cb9dd08bd89b5a61ef3059d01041d29c15cd0d/Blueprint/D5/S3/Geometry/ProbabilityTransport/ThreeClockDelayStability.md)

**Stable recovery even when the highest-rate cell is empty.** Order the 64 rates $s_i$ from largest to smallest and put $t_i=\log 2/s_i$ and $b=10^{-10}$. At each rate use the two commands $t_i+2b$ and $t_i+3b$. With $|\Delta|\le b$, both effective times fall between $t_i+b$ and $t_i+4b$. Distinct rates have distinct integer numerators over 19456. Since the rates are at most one, successive activations are separated by at least $\log 2/19456>4b$. Both commands therefore activate exactly the rates through $i$. The lowest rate is greater than $0.74$, so the latest effective time is below $1<\log 3$.

Write $A_j^\pm=p_j e^{\pm s_j\Delta}$. After expanding the hyperbolic sine, the pair of readings at rate $i$ is linear in these amplitudes. Once the earlier amplitudes are subtracted, the two remaining equations have a determinant proportional to $e^{s_i b}-e^{-s_i b}>0$. The inverse of this fixed block triangular matrix controls all amplitude errors. Some cell of any probability table has $p_j\ge1/64$. At that cell, the two amplitudes give a uniform bound on the offset difference, using the positive lower slope of the exponential on the allowed offset interval. With the offset controlled, the positive exponential amplitude bounds the error in every mass.

For these 128 commands there is a finite $C$ depending only on the rates and $b$. If both offsets have magnitude at most $b$ and the means of two candidate probability tables differ by at most $\eta$ at every command, then both $|\Delta-\Delta'|$ and $\max_j|p_j-p'_j|$ are at most $C\eta$. The tables may have different margins and zero entries. The estimate also holds for real-valued tables when the first table's entries sum to one. The readings are population means with the calibrated background subtracted, from one preparation with a common zero ordinate independent of the full rate triple. The smallest number of commands for uniform stability and the number of trials needed to estimate the means remain open. [Uniform joint stability](lean:D5/S3/Geometry/ProbabilityTransport/FiniteRateDelayStability.three_clock_uniform_stability) · [Proof Blueprint](https://github.com/the-omega-institute/trureturing/blob/5248a0acf8a75fe41db19b14917971dac22f1322/Blueprint/D5/S3/Geometry/ProbabilityTransport/FiniteRateDelayStability.md)

**One late command per rate in the clipped-sinh model.** For any finite set of $n$ distinct positive rates $s_i$ and any fixed offset bound $b$, the abstract formula for $F$ admits a uniform joint inverse from the $n$ commands $T+j$ with $0\le j<n$ and sufficiently large $T$. Take two tables of total mass one, allowing zero cells and allowing the comparison table to have negative entries. If the first table is nonnegative, both offsets have magnitude at most $b$, and the largest mean discrepancy is $\eta$, the offset and each cellwise discrepancy are at most $C\eta$, where $C$ depends on the design and the bound.

At late times all the rates have activated. With $A_i^\pm=p_i e^{\pm s_i\Delta}$, set $V^\pm_{ji}=e^{\pm j s_i}$ and $D_T=\operatorname{diag}(e^{-Ts_i})$. Multiplying the mean vector by $(4/J) D_T(V^+)^{-1}$ gives $A^+-4D_T(V^+)^{-1}V^-D_T A^-$. Distinct positive rates make $V^+$ invertible. For the positive amplitudes, evaluating $\sum_i A_i^+e^{-s_i\Delta'}-1$ at the comparison offset gives terms of one sign, with a lower bound proportional to $|\Delta-\Delta'|$ over the allowed interval. The recovered offset then controls the cell errors. The negative amplitudes are Lipschitz in the offset and the cell masses, and their contribution after the matrix multiplication shrinks with $e^{-2T\min_i s_i}$. Choosing $T$ sufficiently late absorbs that term into the estimate.

The conclusion concerns the abstract population-mean formula at these commands. The physical first-prime window has length $\log 3-\log 2<1$, so it cannot contain even two commands one unit apart. The minimum command count within that window and the number of trials needed to estimate the means remain open. [Lean theorem](lean:D5/S3/Geometry/ProbabilityTransport/LateRateDelayStability.exists_late_uniform_stable_schedule) · [Proof Blueprint](https://github.com/the-omega-institute/trureturing/blob/e6e5b2f28e5f4aad332bd481b9f4675e0be9cb7c/Blueprint/D5/S3/Geometry/ProbabilityTransport/LateRateDelayStability.md)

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

**Can the trace test whether both legs ran at the same rate before reaching the first prime kink?** `MODEL` In the [single- and double-gate clock experiment](#jump-native-two-gate-clock-coupling), let $X_1,X_2\in[0,1]$ have the same law as the single-gate rate $X$, with arbitrary coupling. Write $S=(X_1+X_2)/2$. Use the unnormalized width-one trace $Y$, with one independent zero shared by both legs. Compare the single-gate and two-step traces through $\mathbb E[Y(tX)-Y(tS)]$. In the [pre-prime logarithmic expansion](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm), the coefficient of $t\log t$ vanishes because $\mathbb EX=\mathbb ES$. If $C$ denotes the coefficient of $t^3\log t$, then
$$
32C=\mathbb E\big[(X_1+X_2)(X_1-X_2)^2\big].
$$
Indeed $12C=\mathbb EX^3-\mathbb ES^3$, and the average of two cubes minus the cube of their average is $3(x+y)(x-y)^2/8$.

`ARGUED` Thus $C\ge0$, and $C=0$ precisely when the two leg rates agree almost surely. Since $X_1+X_2\ge|X_1-X_2|$, the mean absolute rate discrepancy satisfies $\mathbb E|X_1-X_2|\le(32C)^{1/3}$. Assigning equal probability to $(d,0)$ and $(0,d)$ attains equality for every $0<d\le1$. If both rates are at least $\eta>0$, the root-mean-square discrepancy is at most $\sqrt{16C/\eta}$. For equal marginal weights at $3/5,4/5$ and mismatch probability $r$, one gets $C=7r/4000$. These bounds start with a recovered logarithmic coefficient. Its extraction from finite delay readings requires a [six-point error estimate](ch03-s04-s09-s01-prime-jump-calibration.md#jump-six-delay-third-clock-moment).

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
At this one delay, the exact means agree if and only if both legs have the same rate almost surely. At $t=1/10$, the coefficient of the mean square exceeds $0.0036777$. If each measured mean has absolute error at most $10^{-6}$ and both readings coincide, the root-mean-square rate difference is below $0.02332$. This precision refers to the two calibrated population means. A proper-time interpretation requires a physical calibration between the clock and the worldline. [Explicit formula before the first prime signal](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

<a id="jump-clock-local-entropy-of-legs"></a>

**How much rate mismatch is visible in the slope at zero delay?** `MODEL` In the passive clock experiment with two equal durations, the direct rate $X$ has the same law as each leg rate $X_1,X_2\in[0,1]$. A record draws one signed ordinate from the centered width-one spectral law independently of the entire rate pair and keeps that ordinate throughout. Write $S=(X_1+X_2)/2$ and compare the unnormalized full-spectrum means by $\Delta(t)=\mathbb E[Y(tX)-Y(tS)]$. Let $h(x)=x\log x$ with $h(0)=0$. Since $\mathbb E X=\mathbb E S$, the common $t\log t$ terms and the linear terms from the analytic part cancel. The remaining right slope is
$$
\Gamma=\lim_{t\downarrow0}\frac{\Delta(t)}t
=\frac12\mathbb E\!\left[\frac{h(X_1)+h(X_2)}2-h(S)\right].
$$
For $0<t\le1/2$, the second derivative of $Y(s)-h(s)/2$ is bounded in magnitude by $3$ on $(0,t]$. Bounding its midpoint difference by the quadratic remainder gives $|\Delta(t)/t-\Gamma|\le 3t\,\mathbb E(X_1-X_2)^2/8$, including stopped clocks. [Short-delay logarithmic expansion](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) · [Curvature bound](ch03-s04-s09-s01-prime-jump-calibration.md#jump-mean-clock-three-samples)

`ARGUED` Put $\mu=\mathbb E S>0$, $d=\mathbb E|X_1-X_2|$ and $f(u)=[(1+u)\log(1+u)+(1-u)\log(1-u)]/2$, taking continuous endpoint values. Set $u=|X_1-X_2|/(2S)$ for $S>0$ and zero otherwise. Substitution for each pair gives $2\Gamma=\mathbb E[Sf(u)]$. Weighting the pairs by $S/\mu$ gives $u$ mean $d/(2\mu)$. Convexity and $f''(u)=1/(1-u^2)\ge1$ yield
$$
\Gamma\ge\frac{\mu}{2}f\!\left(\frac d{2\mu}\right)\ge\frac{d^2}{16\mu}.
$$
Every feasible $d$ satisfies $d\le2\min(\mu,1-\mu)$. Swapping the two fixed rates $\mu\pm d/2$ with equal probabilities attains the first bound throughout that range when only $\mu$ and $d$ are fixed. If $\mu=0$, both rates vanish.

The slope also has an interpretation by sampling ordered rate pairs. With the weighted pair law above, label the first leg with probability $X_1/(2S)$ and the second otherwise. Each label has marginal probability $1/2$. Given the ordered pair, the relative entropy of the label distribution with respect to the uniform law is $f(u)$. The mutual information between the ordered pair and the label is therefore $2\Gamma/\mu$ in nats. The label belongs to this auxiliary randomized sampling rule. Measuring the information requires implementing the rule and recording its output.

<a id="jump-clock-finite-catalogue-curvature"></a>

**Can a finite zero catalogue reverse the sign of the same clock comparison?** `MODEL` In the equal-duration experiment, each leg rate $X_1,X_2\in[0,1]$ has the law of the direct rate $X$, and $S=(X_1+X_2)/2$. A record keeps one independent zero ordinate throughout. Suppose the catalogue contains every $0<\gamma\le H$ with multiplicity and is nonempty. Truncate the full sum directly, writing $Y_H(s)=\sum_{0<\gamma\le H}2\cos(\gamma s)/(1+\gamma^2)$. Compare $\Delta_H(t)=\mathbb E[Y_H(tX)-Y_H(tS)]$. For $0<t<\pi/(2H)$ each active cosine is strictly concave on $[0,t]$. Whenever the rates differ with positive probability, $\Delta_H(t)<0$. [Two-leg clock composition](#jump-native-two-gate-clock-coupling)

`ARGUED` Take $(0,1)$ and $(1,0)$ with equal probabilities, giving $S=1/2$. At fixed $H$, termwise expansion gives $\Delta_H(t)=-M_{2,H}t^2/8+O_H(t^4)$ with $M_{2,H}=\sum_{0<\gamma\le H}2\gamma^2/(1+\gamma^2)>0$. For the full spectrum, insert the local expansion $Y(s)=A(s)+\tfrac12\sinh(s)\log s$ into $[Y(0)+Y(t)]/2-Y(t/2)$ to obtain $\lim_{t\downarrow0}\Delta(t)/t=(\log2)/4$. For $\Delta_H(t)/t$, shrinking the delay first and then increasing the catalogue gives limit zero. Reversing the order gives $(\log2)/4$. [Full-spectrum expansion near zero delay](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

One finite setting admits a certified sign. Put $s_H=H+1/2$ and $U(H)=1/s_H+1/(s_H-1)+\tfrac12\log(s_H/(2\pi))$. Each unnormalized mean has tail error at most $2U(H)/H$, so the difference has error at most $4U(H)/H$. At $H=10^4$ and $t=1/10$ this is below $0.001475$. For the alternating clocks above the explicit formula gives $Y''>2.942$ on $(0,1/10]$, hence $\Delta(t)>2.942t^2/8>0.003677$. The finite catalogue therefore gives $\Delta_H(t)>0.00220$. When sampling only retained ordinates, multiply the conditional cosine mean by the retained total weight before applying this estimate. [Spectral tail estimate](ch03-s04-s09-s01-prime-jump-calibration.md#jump-observer-clock-spectral-sampling)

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
For the first inequality apply Cauchy–Schwarz to $\mathbf1_{[0,a]}-a$ and $v-S$. Rates $0,1$ on successive half intervals attain equality at $a=1/2$. The second bound uses $a(1-a)\le1/4$ and the window variance bound at $n=0$. Let $b=2^{-n}$ be the cell width and $Q_n$ the linear interpolant at its endpoints. At relative cell position $z$, the difference $Q-Q_n$ equals $bz(1-z)$ times the difference between the mean rates in the two subintervals. Thus $|Q-Q_n|\le b/4$. Applying the preceding bound to the cell averages and using the triangle inequality gives $(\mathbb E\sup_a|Q(a)-aS|^2)^{1/2}\le\sqrt{D_n/(2mt^2)}+b/4$. The zero-to-one switch in every cell attains the $b/4$ term when $D_n=0$. [Explicit formula before the first prime](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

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

The short-delay expansion gives $\omega_t(\epsilon)=(t\epsilon/2)\log(1/\epsilon)+O_t(\epsilon)$. Even matching the two mean rates allows an error of this order. Take $P=(\delta_0+\delta_1)/2$ and $Q=(\delta_\epsilon+\delta_{1-\epsilon})/2$ with $0<\epsilon<1/2$. The increasing coupling gives $W_1=\epsilon$ and both means equal $1/2$. The half of the mass near zero contributes $(t\epsilon/4)\log(1/\epsilon)+O_t(\epsilon)$ to the readout discrepancy. The half near unit rate contributes $O_t(\epsilon)$. If both preparations have a common positive rate floor $a$, then $Y'$ is bounded on $[ta,t]$ and the readout error is at most $t\sup_{[ta,t]}|Y'|\,\epsilon$. [Logarithmic term at zero delay](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

<a id="jump-clock-switch-absolute-calibration"></a>

**For arcs at parameters $1/3$ and $1/2$, can one short-delay comparison estimate the fraction that switched layers?** `MODEL` The rates are $4/5$ and $3/5$. The two legs run for $t/2$ each with the same independent ordinate, and $r=\Pr(X_1\ne X_2)$. Since each leg has the direct rate law, the two switching directions have probability $r/2$ apiece. At total delay $t=1/10$, the direct unnormalized full-spectrum mean minus the two-leg mean is exactly $rK$, with
$$
K=\tfrac12[Y(0.06)+Y(0.08)]-Y(0.07).
$$
Matched records cancel term by term. Both switching directions run at effective rate $7/10$. [Passive clock on the Dazhuang gate](#jump-native-two-gate-clock-coupling)

`ARGUED` Put $a=0.06,b=0.08$ and $w(s)=\min(s-a,b-s)/2$. Two integrations give $K=\int_a^b w(s)Y''(s)\,ds$, with $\int_a^b w=1/20000$. The explicit formula gives $Y''=Y+A$, where $|Y|<0.047$ and $A(s)=e^{s/2}/(2\sinh s)-2\cosh(s/2)$. The first term has logarithmic derivative $1/2-\coth s<0$, so $A$ decreases. [Explicit formula before the first prime signal](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

`CERT` Divide $[a,b]$ into $1000$ equal cells. On each cell $[l,h]$ multiply its weight $(h-l)(w(l)+w(h))/2$ by $A(h)$ for a lower sum and by $A(l)$ for an upper sum. Rounding outwards gives respective bounds $0.0002706740$ and $0.0002707772$ on $\int wA$. For reproduction, sum the degree-twelve Taylor polynomial of $e^z$, bound its positive-argument remainder by $z^{13}/[13!(1-z/14)]$, and use reciprocals for negative exponents. Allowing $0.047/20000$ for the integral of $Y$ yields
$$
0.00026832<K<0.00027313.
$$
For example, if each route mean has absolute error at most $10^{-6}$ and the measured difference is $0.000135$, then $0.486<r<0.511$. This interval includes the errors in both measured means and in the full-spectrum calibration.
