# C.7.3 Three Exposures, Finite Spectral Windows and Clock Sharing

The [short-delay cusp for the signed Poisson mixture](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) gives the mean phase $F(t)$ and the loss $D(t)=1-\Re F(t)$. Write $p_j$ for the four center probabilities, $a$ for their common width and $Z_j$ for the respective full-spectrum normalizers. The coefficient is $A=\sum_j p_j a/Z_j$. The smooth term of the positive-zero counting density is $\log(x/(2\pi))/(2\pi)$. The critical-line input comes from [@thm-ou-ch03-imported-rh]. The following experiments vary the detector bandwidth, the number of exposures and the sampling of ordinates.

## Spectral heights selected by an arc {#cutoff-arc-selected-heights}

A finite arc also selects a range of zero heights. On the S curve in §38.18 of *Geometric Intuition of Quantum Computing*, start on either side of the junction at arclength $r\beta$ from it, with $r=1/4$ and $0<\beta<\pi$. The two initial tangents agree. Let both points move in the direction of increasing arclength at angular speed $|\Gamma|$ and keep the last tangent after reaching the endpoint. After an angular advance $x=t|\Gamma|$, the outward and inward starts give tangent angles $u=\min(\beta+x,\pi)$ and $v=\min(|\beta-x|,\pi)$. Their fidelities to the initial tangent differ by $G_\beta(x)=[\cos(v-\beta)-\cos(u-\beta)]/2$, taking the inward reading first. With a fixed upper bound on zero heights the two readings agree on every trial at sufficiently short delays.

`ARGUED` For the full four-center Poisson clock, put $J_0=\int_0^\infty G_\beta(x)\,dx/x^2$ and $J_1=\int_0^\infty G_\beta(x)\log(x/(2\pi))\,dx/x^2$. The [paired zero density of the Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) gives $\mathbb E G_\beta(t|\Gamma|)=(At/\pi)[J_0\log(1/t)+J_1]+O_\beta(t^2\log(1/t))$. Only the interval $\min(\beta,\pi-\beta)\le x\le\pi+\beta$ contributes. Exactly one starting distance cancels the logarithmic term. For $\beta\le\pi/2$ the inward start always gives an angular deviation at most as large as the outward start's, so $J_0>0$. Beyond the halfway point, moving the start farther out strictly decreases the positive contribution from crossing the junction and increases the magnitude of the negative contribution from the outward route stopping early. They cancel at $\beta/\pi\approx0.58922149$. Here $G_\beta$ changes sign from negative to positive at $3\beta-\pi$. Using $\log(x/(3\beta-\pi))$ in $J_1$ leaves its value unchanged and gives a nonnegative integrand that is positive on an interval. The mean readings therefore still distinguish the two starts at linear order. [Integral derivation, uniqueness and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7271483542)

At the native right corner built from the gates in §38.18, the direct arc and the two orthogonal legs have equal accumulated clock time. What can a third observation at their junction measure? In the following instrument model, all three exposures share one signed zero ordinate $\Gamma$ from the [four-center signed Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp), using the frozen critical-line theorem [@thm-ou-ch03-imported-rh]. Put $Z_t=e^{it\Gamma}$ with real inner product $\langle X,Y\rangle=\Re\mathbb E(\bar X Y)$. The comparison $(1+\Re F(t-s))/2$ is nonnegative, invariant under a common time shift and positive semidefinite. Indeed it is the Gram kernel of $(1,Z_t)/\sqrt2$. This realizes the Gram positivity clause of Law II of AXIOM-Ω for these readings.

`MODEL` Take readings at $0,hu,h(u+v)$ with $u,v>0$ fixed and $h\downarrow0$. Equal native legs correspond to $u=v=1$ and $h$ equal to the calibrated phase gain times one leg's clock duration. Let $\rho$ be the cosine between $Z_{hu}-Z_0$ and $Z_{h(u+v)}-Z_{hu}$. Polarization gives
$$
\rho=\frac{D(h(u+v))-D(hu)-D(hv)}{2\sqrt{D(hu)D(hv)}} .
$$
The shared terminal reading can therefore be supplemented by a test using the intermediate exposure. With $L=\log(1/h)$, the full paired spectrum gives
$$
L\rho\longrightarrow-\frac{(u+v)\log(u+v)-u\log u-v\log v}{2\sqrt{uv}} .
$$
`ARGUED` Substituting the short-delay expansion cancels both the $hL$ term and the term proportional to $Bh$. The numerator is negative for small $h$ since $(u+v)\log(u+v)-u\log u-v\log v>0$. For equal legs the increments approach a right angle from the obtuse side, with $L\rho\to-\log2$.

At a fixed accepted bandwidth with conditional moments $\mu_j=\mathbb E[\Gamma^j\mid |\Gamma|\le H]$ and $\mu_2>0$, the same readings approach the same direction. Expanding $D_H(x)=\mu_2x^2/2-\mu_4x^4/24+O(x^6)$ in the ratio gives
$$
1-\rho_H=\frac{\mu_4}{8\mu_2}(u+v)^2h^2+O(h^4).
$$
More generally set $Y_t=Z_{ht}-Z_0$. For any finite selection of signed $s,t$, the full Gram entries $\langle Y_s,Y_t\rangle/[A hL]$ tend to $(|s|+|t|-|s-t|)/2$. At fixed bandwidth the entries divided by $\mu_2h^2$ tend to $st$. Both limits follow from $D(hs)+D(ht)-D(h(t-s))$. These are second moments of a specified detector. Any identification with physical transport requires a measurement law for the common ordinate.

### Coherent prefix projections with the same limiting Gram matrix {#ou-coherent-prefix-many-delays}

For positive delays, normalizing each increment by its full-spectrum norm gives the correlations between successive delays. Coherent clock prefixes give the same limiting Gram matrix. In that experiment, the departure and each prefix are prepared separately. As in Appendix D.9, choose a projection with range inside the band to maximize the least acceptance probability among those states. [Two-prefix projection and bandwidth](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-tail)

**Repeated tests on one clock state (model example).** At the equal-time waist setting with endpoints at latitude $\pi/8$, the one-turn and two-turn routes can deliver perpendicular pointers. Assume a calibrated isometry encodes them as copies of the same coherent arrival state $\psi$ in two orthogonal spectral sectors. Use classical RH and the first two simple positive ordinates $a,b$, with inverse-square weights on $\pm a,\pm b$. One detector projects onto the arrival line in the first sector and acts as the identity in the second. It keeps both arrival vectors, and the spectral weights agree, so the radial ticks agree. After free evolution by $U(d)$, the unnormalized overlap $\langle\psi,PU(d)\psi\rangle=C(d)$ is the same in both sectors. Conditional on a successful test, the normalized overlap with arrival at $d=1/40$ is $1$ in the line sector and $C(d)\approx0.91543$ in the identity sector. [@thm-ou-ch03-imported-rh] · [Certificate for the first two zeros](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

Make eight ideal projective tests in dimensionless time $T=1/5$. Fix the endpoints and let each interior test move by up to a quarter of the nominal step. Each success in the first sector returns the state to the arrival line. With actual gaps $d_j$, the probability of passing all eight tests is $\prod_{j=1}^8 C(d_j)^2$, where $C(d)=[b^2\cos(ad)+a^2\cos(bd)]/(a^2+b^2)$. The logarithm of $C$ is strictly concave over the allowed gaps. Equal gaps maximize survival, which is strictly below $0.24323659$. Alternating a quarter step early and late minimizes it, giving a probability between $0.17449515$ and $0.17449516$. The second sector passes with probability $1$. Even if each route's reported probability has an absolute error of at most $0.01$, the reports differ by more than $0.73676$.

Keep the same duration and relative timing tolerance. With the two pairs fixed, the first sector's all-pass probability tends to $1$ as the tests become more frequent. With a growing cutoff $R_n=2\pi n/\log n$ and weights renormalized at each cutoff, the number of admitted positive zeros counted with multiplicity is asymptotic to $n$. The minimum and maximum all-pass probabilities then tend to $e^{-1/(20Z)}$ and $e^{-1/(25Z)}$, respectively, where $Z=\sum_{\gamma>0}m_\gamma/\gamma^2$ and $m_\gamma$ is the zero multiplicity. [Cumulative zero count](lean:D5/S3/Weil/ZeroData/CumulativeRvmError.cumulative_rvm_error) · [Projection, cutoff calculation and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7354046643)

How much can two output dimensions accept when several prefixes must retain their fidelity with the same departure state? Fix $m\ge2$ positive delays $a_1<\cdots<a_m$ and require each departure fidelity to be preserved exactly. `ARGUED` First let $q\downarrow0$, then send the scaled bandwidth $R$ to infinity. The normalized residual Gram tends to $B_{ij}=\min(a_i,a_j)/\sqrt{a_i a_j}$. Write $d_i=\tfrac14\log(a_{i+1}/a_i)$ and let $\rho_j$ be the optimal common acceptance in these limits for a projection of rank at most $j$. Then $\rho_2=(1+\sum_i\tanh d_i)^{-1}$, $\rho_m=1-(1+\sum_i\coth d_i)^{-1}$ and $\rho_{m+1}=1$. For delays $1,4,16$, two, three and four output dimensions give optimal acceptances $3/5,6/7,1$.

The departure occupies one output direction. The remaining directions have a residual Gram $C$ with $0\preceq C\preceq B$ and every diagonal entry equal to the acceptance $r$. Put $c_i=\sqrt{a_i/a_{i+1}}$. Then $z^*B^{-1}z=|z_1|^2+\sum_i |z_{i+1}-c_i z_i|^2/(1-c_i^2)$. With one remaining direction, $C=rzz^*$ with every $|z_i|=1$, and a common phase minimizes the quadratic form. With $m-1$ remaining directions, $C$ has a nonzero kernel. Put $H=\max_{|z_i|=1}z^*B^{-1}z$. For a complex positive definite $B$ of any positive dimension, [phase duality](lean:D5/S3/LinearAlgebra/Matrix/PhaseDualDefect.phase_duality) gives $H=\max_{x\ne0}(\sum_i|x_i|)^2/(x^*Bx)$. A maximizing phase vector $z$ gives equality at the nonzero vector $B^{-1}z$. If $B$ has common diagonal $d$, the [feasible diagonal interval](lean:D5/S3/LinearAlgebra/Matrix/PhaseDualDefect.defect_bound) describes all $r$ for which $0\preceq C\preceq B$ can have a nonzero kernel and common diagonal $r$. The interval is $0\le r\le d-1/H$. Here $d=1$. Alternating phases maximize the form, and $B-C=(1-r)zz^*$ realizes equality. At fixed first and last delays, equal spacing in log delay minimizes both rank-constrained optima. [Delay spacing, capacities and exact matrix checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7332407507)

## The number of trials needed to resolve the angle {#cutoff-angle-trial-count}

Can repeated acquisitions resolve the obtuse angle? In each acquisition, keep the common ordinate for all three readings at $0,h,2h$. Draw an independent ordinate for each of $m$ acquisitions. Set $c=\cos(h\Gamma)$, $X=1-c$ and $Y=2c(1-c)$. Then the empirical cosine is $\bar Y/(2\bar X)$ whenever $\bar X>0$, where bars denote sample means. If the same finite set of ordinates is reused as $h\downarrow0$, this empirical cosine tends to $1$ almost surely. Indeed it is a weighted average of the finitely many $c$ with weights $1-c$ and every sampled nonzero ordinate eventually has $1-c>0$.

`ARGUED` The full-population cosine approaches zero from below. To measure its sign, let $m=m(h)$ and set $C=A/2$, $L=\log(1/h)$. The short-delay cusp and the cosine product formula give
$$
\begin{aligned}
\mathbb E X&=D(h)\sim ChL,& \mathbb E Y&=D(2h)-2D(h)\sim-2Ch\log2,\\
\mathbb E X^2&=2D(h)-D(2h)/2,&
\mathbb E Y^2&=6D(h)-4D(2h)+2D(3h)-D(4h)/2.
\end{aligned}
$$
The variances of $X,Y$ are consequently asymptotic to $ChL$ and $2ChL$. The relative mean-square error of $\bar X$ tends to zero exactly when $mhL\to\infty$. For $\bar Y$ the criterion is $mh/L\to\infty$. The acquisition scales therefore differ by a factor of order $L^2$.

When $mhL\to\infty$ and $mh/L\to\kappa\in[0,\infty)$, the probability that the sample gives a negative numerator tends to $\Phi(\sqrt{2C\kappa}\,\log2)$, where $\Phi$ is the standard normal distribution function. The centered summands $Y-\mathbb EY$ are bounded, so the diverging total variance $m\operatorname{Var}Y$ gives the triangular-array central limit theorem. At $mh/L\to\infty$ the probability tends to one by Chebyshev's inequality. Thus recording more points in one fixed set of smooth phase trajectories and independently preparing more spectral records have different effects on the measured angle.

What does the same three-exposure instrument report at the acquisition scale $mh\log(1/h)\to\tau\in(0,\infty)$? With independent records and a common ordinate within each record, the sample cosine has a random limit. Take a Poisson point process of jump sizes $w\in(0,2)$ with intensity
$$
\nu_\tau(dw)=\frac{C\tau}{\pi w\sqrt{w(2-w)}}\,dw,\qquad C=A/2 .
$$
Writing $S_j=\sum w^j$, the limiting cosine is $R_\tau=1-S_2/S_1$. The process has infinitely many small jumps and $0<S_1<\infty$ almost surely. Both acute and obtuse readings have positive probability.

`ARGUED` The paired-zero tail gives $\Pr(|\Gamma|>x)\sim(2C/\pi)\log(x)/x$. Hence for $y=h|\Gamma|$ the expected number of the $m$ records in $(a,b]$ tends to $(2C\tau/\pi)(1/a-1/b)$ for $0<a<b$. The multinomial law gives independent Poisson limits on disjoint intervals. Records with $y>R$ occur with limiting probability at most $2C\tau/(\pi R)$. For $y<\varepsilon$, partial integration of the tail against $y^2$ bounds the limiting expected sum of $1-\cos y$ by $O_\tau(\varepsilon)$. These estimates also control squared jumps since $0\le w=1-\cos y\le2$. To push the intensity through this map, put $\theta=\arccos(1-w)$. The positive preimages have reciprocal squares summing to $\sum_{k\in\mathbb Z}(2\pi k+\theta)^{-2}=1/(2w)$, and $|dw/dy|=\sqrt{w(2-w)}$. Applying the empirical ratio to the limiting sums gives the stated law.

To obtain either sign, require exactly one jump in a small interval on the chosen side of $1$, away from $0$ and $2$, and no other jumps above $\delta$. This event has positive probability. Independently the total of the smaller jumps can be made small with positive probability since its expectation vanishes with $\delta$. As $\tau\downarrow0$, the largest jump tends to zero in probability, so $S_2/S_1\le\max w$ gives $R_\tau\to1$. In the opposite limit $\sqrt{2C\tau}\,R_\tau$ converges in law to a standard normal. Indeed $S_1/(C\tau)\to1$ in probability, and the centered Poisson sum $2(S_1-S_2)$ has variance $2C\tau$. Its jumps are bounded, so expansion of its characteristic exponent gives the normal limit. These limits quantify the variability of the readout across independently prepared experiments.

### A fixed pilot and the error rate for a quarter turn {#ou-quarter-turn-pilot-bias}

`MODEL / ARGUED` Multiplying two columns by the same unit complex number leaves their Gram matrix identical on every sample. Cross-readings with a fixed pilot can distinguish the calibrated azimuths $w_0$ and $iw_0$, with equal priors and $r=|w_0|>0$. Use [@thm-ou-ch03-imported-rh] to put the positive ordinates $0<\gamma\le T$ on the critical line. Multiply the multiplicity-weighted harmonic weights $w_\gamma$ of §3.2 by $1-x^2$ and renormalize, where $x=\gamma/T$. Draw $n$ times independently with replacement. Both settings and the projection use the same sample, with inner product $\langle v,z\rangle_n=n^{-1}\sum_j\overline{v_j}z_j$. Put $h=\sin x$ and $f=e^{i\gamma\log 2}$, and let $Q$ project onto the orthogonal complement of $\operatorname{span}\{1,f\}$. Hold the pilot $Qh$ fixed. [Phase Gram matrices on the inverse-height scale](appendix-a-core-replay-certificates.md#sec-ou-appa-reciprocal-three-times) · [Harmonic weights in §3.2](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2)

$$
Y_\pm=\Re\langle Qh,wQ(hfe^{\pm iax})\rangle_n+\eta_\pm,\qquad
a=a_T>0,\quad a_T\to0 .
$$

The two azimuths share the same fixed offsets $|\eta_\pm|\le\delta_T$. Set $L=\log T$, $A=-\log 2/\sqrt2$, and $d\nu=(1-x^2)dx/x$, and define $I_j=\int_0^1 x^jh^2\,d\nu$ and $J_j=\int_0^1 x^jh^4\,d\nu$. Scale the average and divided difference $(Y_+-Y_-)/(2a)$ by $L^2$. The sharp-cutoff Landau sum at $2$ gives the means, and its value at $4$ controls the second harmonics. The projection changes the readings by $o_{\mathbb P}(L^{-2})$ before scaling. As $n/L^3\to\tau>0$, the central limit theorem for the bounded summands gives Gaussian mean $(2AI_0\Re w,-2AI_1\Im w)$ and covariance $(r^2/\tau)\operatorname{diag}(J_0,J_2)$, with the bias from the divided difference added to the second coordinate. The bias in the average vanishes because $L^2\delta_T/a_T$ is bounded. [The sharp-cutoff Landau sum](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

Take $\tau=J_2/(2A^2I_1^2)\approx4.34935$ and $\sigma=r\sqrt{J_2/\tau}$, with $L^2\delta_T/a_T\to B\sigma$. Interval bounds give $I_0^2/J_0>I_1^2/J_2$. After scaling the noise to unit variance, the shortest half-chord has length $1$ and lies along the divided-difference axis. For any other known azimuth, project along the chord, shrink the reading and add independent Gaussian noise to restore a unit half-gap and unit variance. The bias still has magnitude at most $B$. The worst-azimuth Gaussian minimax risk is thus the scalar risk for $X=\pm1+b+Z$, where $Z$ is standard normal. Average the two error probabilities with equal weights before taking the worst case over the same $|b|\le B$.

With $\Phi$ the standard normal distribution function, the midpoint rule has risk $[\Phi(b-1)+\Phi(-b-1)]/2$, increasing with $|b|$. For comparison, if the offsets may depend on the hypothesis, shifts $-1$ under $+1$ and $+1$ under $-1$ give exactly the same law at $B=1$. The equal mixture of offsets $b=\pm B$ gives a Bayes lower bound. For $B>1$, the two mixture densities on $x>0$ differ with the sign of $\sinh((B+1)x)-e^{2B}\sinh((B-1)x)$. The ratio of the two hyperbolic sines increases strictly from $(B+1)/(B-1)$. The midpoint rule is therefore optimal exactly for $B\le B_c$, where $B_c$ is the unique solution above $1$ of $\log[(B_c+1)/(B_c-1)]=2B_c$. Above $B_c$, reversing the rule in a narrow band around zero strictly improves both endpoint risks. Mixing in that reversal with sufficiently small positive probability improves the worst-case risk.

`NUM` At $B=1$ the optimal risk is $1/4+\Phi(-2)/2\approx26.14\%$. The transition is at $B_c\approx1.19967864$. At $B=1.2$, the endpoint-mixture Bayes rule reverses the decision for $0<|X|<0.05130336\ldots$ and still has its worst risk at the endpoints. The certified half-width $t$ satisfies $2t<e^{-(1+B^2)/2}$, which keeps the paired risk increasing on $[0,B]$. Its risk is approximately $0.2965814703$, compared with $0.2965815785$ for the midpoint rule. Optimality concerns the limiting Gaussian experiment. These rules have limiting empirical risks, while a comparison over all finite-sample rules requires a stronger convergence argument. [Gaussian limit, density bounds and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7267431462)

## The cutoff needed to resolve the short-delay cusp {#cutoff-cusp-bandwidth}

Can a detector with a finite range of zero heights resolve this cusp at short delays? Keep records with $|\Gamma|\le H$ from the same Poisson mixture and renormalize. Let the actual delay be $tU$, where the rate $U$ has a fixed law independent of the ordinate, $0<m\le U\le M$, and $\mathbb E U=1$. Write $D_H^U(t)=\mathbb E[1-\cos(tU\Gamma)\mid |\Gamma|\le H]$. At fixed $H$ of positive acceptance probability the first term is $t^2\mathbb E[U^2]\mathbb E[\Gamma^2\mid |\Gamma|\le H]/2$. If $t\to0$ and $H|t|\to\lambda\in(0,\infty)$, the leading coefficient depends on the observable frequency range,

$$
\frac{D_H^U(t)}{(A/2)|t|\log(1/|t|)}
\longrightarrow \mathbb E[U K(\lambda U)],\qquad
K(x)=\frac2\pi\int_0^x\frac{1-\cos y}{y^2}\,dy .
$$

`ARGUED` Condition on $U=v$. The paired kernel has leading tail $2A/\gamma^2$. Replace the positive zero count by its smooth term $\log(\gamma/(2\pi))/(2\pi)$ and put $y=|t|v\gamma$. The integral multiplying $\log(1/|t|)$ now ends at a point tending to $\lambda v$. Integration by parts of the counting error adds a cutoff term of order $O(H^{-2}\log H)$ to the interior remainder. These estimates are uniform for $m\le v\le M$, and the acceptance probability tends to $1$. When $H|t|\to\infty$, the omitted mass is $O(\log H/H)$, so the full cusp coefficient $A/2$ is recovered. For the full spectrum the loss differs from that of a constant unit rate by $-(A/2)|t|\mathbb E[U\log U]+o(|t|)$, by averaging the short-delay expansion above over $v$.

`CERT` Take equiprobable rates $U=3/4,5/4$. Relative to the constant rate $U=1$, the normalized coefficient increases by between $0.01984$ and $0.01985$ at $\lambda=\pi/2$ and decreases by between $0.01785$ and $0.01786$ at $\lambda=3\pi/2$. The direction of each change also follows from curvature. The second derivative of $vK(\lambda v)$ equals $2\sin(\lambda v)/(\pi v)$, positive throughout the rate interval in the first experiment and negative throughout it in the second.

How wide must the detector band be to resolve the obtuse angle found by reading two equal legs? Use the shared-ordinate model at $0,h,2h$, put $C=A/2$ and write $L=\log(1/h)$. The adjacent-increment cosine is $\rho_H=D_H(2h)/(2D_H(h))-1$. The cutoff formula above at unit rate gives $\rho_H\to K(2\lambda)/K(\lambda)-1>0$ when $Hh\to\lambda\in(0,\infty)$. The inequality follows because the integrand defining $K$ is nonnegative and positive except at isolated points.

`ARGUED` A larger cutoff resolves the sign change. For $Hh/L\to\kappa\in(0,\infty)$,
$$
L\rho_H\longrightarrow-\log 2+\frac1{\pi\kappa}.
$$
Hence the two increments eventually make an acute angle for $\kappa<1/(\pi\log2)$ and an obtuse angle for $\kappa>1/(\pi\log2)$. To see the coefficient, use the unnormalized accepted measure in the ratio, since its total mass cancels. The full numerator $D(2h)-2D(h)$ is $-2Ch\log2+O(h^2L^2)$. Removing the rejected ordinates adds their mass $P_H$ plus a linear combination of their first two cosine integrals. Summing the paired tail against the positive zero count gives
$$
P_H=\frac{2C}{\pi H}[\log H+O(1)] .
$$
For $j=1,2$, the smooth tail integral with factor $\cos(jh x)$ is $O(\log H/(hH^2))$ by integration by parts. Using the $O(\log x)$ zero-count discrepancy against the differentiated kernel adds $O(\log H/H^2+h\log H/H)$. Both estimates apply with either convention at the cutoff. On the stated scale the combined oscillatory error is $O(h/L)$ and the unnormalized denominator is $2ChL+O(h)$. This proves the limit.

At the exact choice $Hh=L/(\pi\log2)$ the leading coefficients cancel. Keeping $\log H=L+\log L-\log(\pi\log2)$ in the rejected mass then gives $L^2\rho_H/\log L\to\log2$. Thus the critical setting is eventually acute. The acquisition time and the terminal phase law before filtering are common to these comparisons. The angle measures the effect of admitting different zero heights.

When each route can fit its own origin law, the sign of the difference between two calibrated readings can still distinguish the routes. The required cutoff depends on the margin guaranteed before gain. [Height bound and construction for two readings](appendix-a-prime-weights-at-critical-bandwidth.md#ou-registered-two-row-height)

How many cutoff settings determine the clock-rate distribution? An exact scan of $C(\lambda)=\mathbb E[UK(\lambda U)]$ on any open interval gives the cosine transform of the rate through its derivative and hence identifies the bounded positive rate law. At any finite set of prescribed cutoffs, distinct mean-one rate laws can still agree. [Inverse calculation and four-rate example](appendix-c.md#sec-ou-cutoff-rate-inversion)

## Quadrature readings in two height bands {#ou-two-height-band-quadratures}

**Adding a quadrature from two height bands (worked model example).** On the round waist, match the ordered endpoints of the one-turn route $(3\pi/8,3\pi/8)$ and the two-turn route with turns of the same sign $(\pi/8,\pi/2,\pi/8)$. Transport a frame along the legs with no added rotation at the joins. Close both routes along the same direct arc and use the orientation in which both rotations $\alpha_1,\alpha_2$ are positive. In the ultrastatic product, equal constant subluminal speeds give equal coordinate and proper elapsed times. [Parallel transport on the waist](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

Take $H=2^{64}$ and $v=(\gamma-H)/288$. Use the real ordinates $\gamma$ of the nontrivial zeros supplied by the [classical RH theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh). Sample in $(H-108,H-36]\cup(H+36,H+108]$ with weights given by analytic multiplicity times the sum of the two tapers $\operatorname{sinc}^6((\gamma-H\pm72)/17)$. The preparation uses $\gamma$ to set the phase and supplies the band sign $b=\operatorname{sgn}v$ and the carrier sign $\kappa=\pm1$ to the accumulator.

Use the mounts $(1+i+j+k)/2$, $(1+i-j-k)/2$ and rotate about $j$. At doubled phase $\psi$, the squared overlap is $u=(1-\cos\psi)/2$ and the click probability is $8(1+3u-4u^2)/15$. In the ideal law the quarter-phase commands $q_d,q_a\in\{1,i,-1,-i\}$ are independent and uniform. Given the preparation and the commands, the clicks are independent and each uses its own command. With signed clicks $Y_d,Y_a\in\{-1,1\}$ form $Z=Y_dY_a q_d\overline{q_a}e^{-i(\alpha_1+\alpha_2)}$. Before the commands, the doubled phase difference is $2\alpha_j+\kappa(\gamma\log2+\delta v)$. With a fair carrier, keep the population means of $X=\Im Z$ and $Y=-\kappa b\Re Z$.

In the ideal law, with $\mathbb E X$ alone the two routes share a reading at a detuning in $(2\pi-1,2\pi+1)$. The two tapers give prime-$2$ terms with phases $\pm\delta/4$. Project the two means along $(\cos(\delta/4),\sin(\delta/4))$ to rotate those main terms into alignment using the band sign. Each band also admits weight from the opposite taper. The total unnormalized weight of these contributions is below $0.0052$.

In each route and each height-independent ramp branch allow a height-independent probability $p$ of the positive carrier with $|2p-1|\le1/512$ and realized detunings within $1/32$ radian of the nominal setting separately for each carrier. The endpoint timing tables are within $2^{-13}$ of identity in sup norm. The phase difference gains a slip $\kappa e_\kappa$, with $|e_\kappa|\le\pi/2048$ and $|e_+-e_-|\le2^{-12}$. At a given setting, each carrier has a doubled differential phase bias of magnitude at most $1/512$, fixed across heights and commands. Conditional on the preparation, draw the two commands independently, each from a law within $10^{-6}$ of uniform in total variation. Conditional on the preparation and both commands, the two clicks are independent. Each click uses only its local command and its probability may change by at most $10^{-6}$. Throughout $0\le\delta\le4\pi$ the projected score is below $-2.2\times10^{-5}$ for one turn and above $2.2\times10^{-5}$ for two. The sign also classifies when the reported mean vector has Euclidean error at most $2.2\times10^{-5}$. The final report keeps the two means and the coarse readings after erasing the trial labels. The coarse reports agree in ordered endpoints, both elapsed times and the real-axis pushforward $\delta_{1/2}$ of the selected zero measure. [Cutoff bounds and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7355416008)

## Calibrating four prime readings in a wide window {#ou-wide-window-four-prime-calibration}

The four prime addresses can give the same route law under a common calibration rule. On a sufficiently high shared window, unwrap the three relative phases and successively map their conditional distributions to uniform ones. This bounds the required change in every squared share. [Four-prime conditional calibration and error bound](appendix-a-prime-weights-at-critical-bandwidth.md#ou-wide-window-four-prime-calibration-calculation)

## Shared and independently redrawn ordinates {#cutoff-shared-ordinate}

`MODEL` At a fixed total delay $t\ne0$, sharing one sampled signed zero along the entire path always gives mean phase $F(t)$. If each segment independently resamples the native four-center Poisson law, and the positive segment fractions $\alpha_j$ sum to $1$, the mean is $\prod_j F(t\alpha_j)$. The cusp above gives a partition-dependent reading. Write $H=\sum_j\alpha_j\log(1/\alpha_j)$ for the partition entropy, using natural logarithms. `ARGUED` As the largest fraction tends to zero,

$$
\log\left|\prod_j F(t\alpha_j)\right|
=-\frac{A|t|}{2}\,[H+\log(1/|t|)+B]+o(1).
$$

For $n$ equal segments the visibility thus decays as $n^{-A|t|/2}$ times a positive constant depending only on total delay and a factor tending to $1$. One can also examine the independent ordinates $\gamma_j$ sampled on the segments. Whenever $H\to\infty$, the weighted sum $\sum_j\alpha_j\gamma_j/H$ converges in distribution to a Cauchy law with location $0$ and scale $A/2$. Replacing $t$ by $t/H$ bounds every phase argument by $|t|/H$. The remainders can then be summed uniformly and the characteristic function tends to $\exp(-A|t|/2)$. This limit allows a segment to retain a fixed positive fraction. Sharing the spectral record across segments is an experimental choice.

`MODEL` One way to assign independent records to blocks is to refresh the signed zero at the rings of a homogeneous Poisson clock of rate $r_t$ during a delay of length $|t|$. The number of independent blocks is $k=1+\mathrm{Poisson}(r_t|t|)$. Conditional on $k$, the fractions have the law of $k$ independent unit-mean exponentials divided by their sum. Their mean entropy is $\sum_{j=1}^k 1/j-1$. When $r_t|t|\to\infty$, the entropy minus $\log(r_t|t|)$ converges in probability to $\gamma_{\rm E}-1$.

`ARGUED` Let $t\to0$. If $r_t|t|\to\infty$ with $|t|\log(r_t|t|)\to\lambda$, the mean phase has limit $\exp(-A\lambda/2)$, including zero at $\lambda=\infty$. If $r_t|t|$ stays bounded, the limit is $1$. Indeed the cusp remainder on all block arguments sums to $o(|t|)$ uniformly as $t\to0$, and their total phase drift is $O(|t|)$. A random choice between refresh protocols can be observed even at the same mean scaled entropy. In equal proportions, use a single shared record or use $\lceil\exp(2\lambda/|t|)\rceil$ independent equal blocks. For $0<\lambda<\infty$ the resulting mean phase tends to $[1+\exp(-A\lambda)]/2$.

`MODEL` If the zero ordinate sets the lifetime of a gate choice, observe two signs in each of many independent blocks. Their joint distribution distinguishes sharing one ordinate throughout a block from redrawing it between readings. At every positive time gap all four sign pairs have positive probability under both preparations. Use [@thm-ou-ch03-imported-rh] for the critical-line input and draw a positive ordinate $\Gamma$ with normalized weights proportional to $(1/4+\gamma^2)^{-1}$. In the chosen time units, a Poisson clock of rate $\Gamma$ redraws the gate independently. Choose with equal probabilities two orthogonal gates whose signed binary readings after one application are respectively $-1$ and $+1$ with certainty. After two applications both gates give a fair random sign. Prepare the input afresh for each measurement. The single-shot means vanish at both stages. A gate refresh between the first and last readings also removes their correlation. Write $S(u)=\mathbb E e^{-u\Gamma}$. For two gaps of length $t$ with one shared ordinate, the total variation distance between the two stages' joint laws is $S(2t)/2$. Redrawing the ordinate independently at the midpoint gives $S(t)^2/2$. The difference is $\tfrac12\operatorname{Var}(e^{-t\Gamma})$. It vanishes as $t^2$ on a fixed finite table of distinct zeros and as $t\log(1/t)$ on the full spectrum, owing to the high ordinates. The gate refresh law specifies the coupling in this model. [Two-gate settings, zero count and short-time coefficient](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7267164205)

`MODEL` Suppose the instrument reports only the relative cosine of two clock phases. In a zero-offset example, draw $Y$ independently of the comparison ordinates $A_1,A_2$. Use positive zero ordinates with weights proportional to $e^{-(\gamma-T)^2/(2T)}$ per occurrence, counting multiplicity, and take the critical-line input from [@thm-ou-ch03-imported-rh]. With probability $p$ use one draw for both $A_j$ and otherwise draw them independently. Set $u_1=4\log(3/2)$, $u_2=4\log(4/3)$ and $Q_j=s^4e^{iu_j(A_j-Y)}E_j$, with independent Fejér phase factors of moments $(1-|m|/3)_+$, independent also of the draws and the reuse choice. In the common calibration of the equal-length waist paths take $s=1$ or $s=(180-19i)/181$. The common factor $s^4$ cancels in $R=Q_1\overline{Q_2}$, while swapping the two phases conjugates $R$. For $p=1$ and $p=1/3$ each individual clock law and the complete signed law of $A_j-Y$ agree. [Waist-spin calibration](appendix-g-waist-spin-calibration.md)

`ARGUED` The observer keeps $X=\Re R$. The real parts of the first two moments of $R$ are the means of $X$ and $2X^2-1$. Write $F(f)=\mathbb E e^{ifY}$ and, for $m=1,2$, set $a=mu_1$, $b=mu_2$ and $v=a-b$. The moment contrast between the two preparations is

$$
\frac23(1-m/3)^2\Re\!\left[|F(v)|^2-F(a)\overline{F(b)F(v)}\right].
$$

The first term comes from sharing the comparison draw. Three independent draws give the product in the second term.

For this window the nearest prime powers at $(a,b,v)$ are $(5,3,2)$ for $m=1$ and $(25,11,3)$ for $m=2$. The independent product leads in each row. If $(q_a,q_b,q_v)$ denotes that row, its decay exponent is the sum of the three squared log offsets divided by two. The phase remaining after multiplication is $T\log(q_bq_v/q_a)$. At centers where $T\log(33/25)$ is an integer multiple of $2\pi$, the second real harmonic sets the slower exponent, about $0.0171812$. At the intervening centers where its real contrast vanishes, the first harmonic sets the faster exponent, about $0.0260805$. Prime $11$ occurs only in $33/25$, so a nontrivial integer linear form in $\log(6/5)$ and $\log(33/25)$ cannot vanish. A lower bound for linear forms in logarithms puts at least one absolute cosine above $cT^{-C}$ for fixed $c,C>0$, ruling out simultaneous exponential cancellation. Fejér noise removes all higher harmonics, so total variation is comparable to the larger absolute value of the two real contrasts. If $D(T)$ is the total variation between the two laws of $X$, these are the lower and upper limits of $-\log D(T)/T$. [Gaussian window calculation and arithmetic check](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7365301716)

`MODEL` The two-clock experiment keeps all one-clock laws fixed. With four slots, two sharing rules can agree on every three-slot joint law and still be distinguishable with all four. Divide each leg into two slots. In the first protocol choose a uniform triple to share one draw, and draw the remaining slot independently. In the second, share one draw across all four with probability $1/4$. Otherwise choose one of the pairings uniformly, with one draw per pair and independent draws across pairs. On any three slots, full sharing and each of the three specified single-pair sharing patterns all have probability $1/4$.

Write $\phi(t)=|F(t)|^2$. For the four records $\Gamma_j$, accumulate phases with signs $(+,+,-,-)$ and read their cosine. The first protocol has mean $\phi(t)$ and the second has mean $[3+\phi(2t)]/4$. For independent draws $\Gamma,\Gamma'$ their difference is exactly $\tfrac12\mathbb E\{[1-\cos(t(\Gamma-\Gamma'))]^2\}$. `CERT` Use the native four-center preparation and write $\Delta=\gamma_{11831}-\gamma_{11431}$. Set $t=\pi/\widehat\Delta$ with $|\Delta/\widehat\Delta-1|\le1/100$. Keeping only the cross-pairs between these two central atoms gives a difference greater than $0.2602$. Even when every three-slot measurement agrees, the signed phase experiment can therefore distinguish the protocols.

In a hand derivation (`ARGUED`), how does the rank-five Ω comparison $(1+\Re q)/2$ read a straight turn and a turn with a right-angle bend? On the same positive zero ordinate $\gamma$, the two legs give $e^{i\gamma t}$ and $e^{j\gamma t}$, whose product has real part $\cos^2(\gamma t)$. Set the straight angle to $\sqrt2\gamma t$ to match the first-order displacement. At fixed $\gamma$ the bent reading exceeds the straight reading by $(\gamma t)^4/12+O((\gamma t)^6)$. Give each positive zero weight $1/[W(\gamma^2+1/4)]$, with $W$ the normalizing constant. The mean difference is asymptotic to $(\sqrt2-1)t\log(1/t)/(8W)$. Each fixed finite zero table retains the fourth-order law. The high frequencies in the full spectrum change the order of the short-time reading. [Spectral-tail derivation and finite-table calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266865342)

A two-slot correlation can test whether a four-slot phase contrast comes from sharing draws within blocks. In a finite preparation example, let each phase factor $Z_j=e^{it\Gamma_j}$ at a fixed lag $t$ have law $\nu$, assigning probabilities $(33,3,2,1)/39$ to $(1,i,-1,-i)$, respectively. Write $Y_j=Z_j-\mathbb E_\nu Z$, $R=\Re\mathbb E[Y_1\overline{Y_2}]$, and $D=\Re\mathbb E[Y_1Y_3\overline{Y_2Y_4}-Y_1Y_2\overline{Y_3Y_4}]$. If the preparation first chooses a random partition and then shares one draw from $\nu$ within each block, with independent draws across blocks, enumerating the four-slot partitions gives $D\le\kappa R$ with $\kappa=492/1807$. Now take the joint law $\nu^{\otimes4}+(396/39^4)(\delta_i-\delta_1)^{\otimes2}\otimes(\delta_{-1}-\delta_1)^{\otimes2}$, where $\delta_z$ is the point mass at $z$. Summing over any slot removes the correction, so every three slots are mutually independent and $R=0$, yet $D=d=3168/39^4$. If the marginal mean is calibrated exactly and each uncentered complex phase mean used in the expansion has absolute error at most $d/100$, a threshold of $d/2$ separates the preparations. A measured $D-\kappa R$ above the threshold rules out sharing within blocks. A value at or below it rules out the specified coupling. In the [shared-height calibration experiment](appendix-d-agreement-counts-and-height-reuse.md#ou-reset-calibration-hidden-height), a live batch holds one unobserved draw of the height fixed while the calibration readings use fresh draws. A two-height example gives a common preliminary record and calculates, at each route’s own efficiency, how much its mean calibration click probability rises when the command increases from $1/2$ to $1$ with a fresh height draw for each shot.

### How often do two channels draw different zero magnitudes? {#ou-random-gain-magnitude-mismatch}

`ARGUED` In the equal-gain order experiment, let $X=|\Gamma_1|$ and $Y=|\Gamma_2|$ have any fixed joint law on strictly positive magnitudes. To recover the mismatch probability $p=\Pr(X\ne Y)$, draw the common gain $h$ independently of the pair with density $2(1-h/H)/H$ on $[0,H]$, where $H>0$. The calibrated population deficit gives $M_H=2\mathbb E_h\Delta(h)=\mathbb E[(\cos(hX)-\cos(hY))^2]$. The paired scan uses gains up to $H$. If single-channel readings supply the calibration, the terms $D_j(2h)$ require effective gains up to $2H$. Integrating $\cos(hz)$ against the gain density gives $F_H(z)=(\sin(Hz/2)/(Hz/2))^2$, with $F_H(0)=1$. Expanding the square, the gain average for a given pair is

$$
k_H(x,y)=1+\tfrac12 F_H(2x)+\tfrac12 F_H(2y)-F_H(x-y)-F_H(x+y).
$$

Equal magnitudes give zero at every bandwidth. For distinct positive magnitudes, all four arguments of $F_H$ are nonzero, so $k_H(x,y)\to1$ as $H\to\infty$. Since the squared difference is at most four, dominated convergence gives $M_H\to p$. This reading counts unequal heights even when the two signs are unobserved. Occurrences at a repeated height have the same magnitude. [Calibrated equal-gain experiment](appendix-a-cayley-label-information.md#ou-cayley-joint-magnitude-scan)

`ARGUED` For a finite bandwidth, use the book's critical-line input and the full centered signed Poisson marginal of half-width $1/2$ in each channel. Let $g_i$ denote the indexed positive heights in increasing order through $g_{513}$, let $s$ be their least adjacent spacing, and write $\tau=\Pr(X>g_{512})=\Pr(Y>g_{512})$. Every unequal pair with at least one retained height has $|x-y|\ge s$, including pairs across the cutoff. Put $a=(Hg_1)^{-2}$ and $d=1-4/(Hs)^2-a$. The bound $0\le F_H(z)\le4/(Hz)^2$ for $z\ne0$ gives $k_H\le1+a$ on all unequal pairs and $k_H\ge d$ on those with a retained height. Both heights exceed the cutoff with probability at most $\tau$. Thus a population reading enclosed in $[L,U]$, including measurement and calibration errors, gives for $d>0$

$$
\max\{0,L/(1+a)\}\le p\le\min\{1,\tau+U/d\}.
$$

`CERT` At $H=20$, the smallest of the 512 adjacent gaps is between heights 453 and 454, with $0.31043070452<s<0.31043070454$. This gives $d>0.8962177$. With $\tau<0.04896728$, a certified population reading $M_{20}\le0.01$ implies $p<0.06013$. [Gain average and spacing calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7342051020) · [Full-law tail calculation](https://github.com/the-omega-institute/trureturing-experiments/blob/c194e86aaf7e10f6ee4ba2bd1e9bbef14ce5c41b/experiments/ch39-omega-research/replay/native-axis-order/equal-gain-magnitude-mismatch.py)

<a id="ou-marked-swap-lag"></a>

**Resolving the delay between two coherent samples with random gain.** `MODEL` The gain scan above measures how often two draws have different magnitudes. To resolve a delay between coherent samples, couple the ordinate mode of each sample to a unit marker $\chi_\gamma$, then discard the separate marker registers. Both samples use the same preparation with half its weight on positive modes. Let $p_\gamma$ be the height probability conditional on a positive mode. The phase times are $s$ and $s+Gq$, where $q$ is the nominal delay. Draw one gain $G$ for each pair as the minimum of three independent uniform draws on $[0,4]$, independently of the route, preparation and markers. Count a click only when both samples lie in positive modes and the swap measurement yields the antisymmetric outcome.

`ARGUED` For distinct positive heights $\gamma,\mu$, the two exchanged amplitudes have the same total initial phase, so $s$ drops out of the interference term. Discarding the markers leaves the overlap factor $K_{\gamma\mu}=|\langle\chi_\gamma,\chi_\mu\rangle|^2$. Counting all records gives the click probability

$$
P(q)=\frac{1-\sum_{\gamma,\mu>0}p_\gamma p_\mu K_{\gamma\mu}\,\phi(q(\gamma-\mu))}{8},
\qquad \phi(x)=\mathbb E\cos(Gx).
$$

The minimum has density $(3/4)(1-g/4)^2$. Integration gives $\phi(x)=6(y-\sin y)/y^3$ for $y=4x$, with $\phi(0)=1$. For $y>0$ the derivative has the opposite sign to $y(2+\cos y)-3\sin y$. This expression starts at zero and increases strictly on $0<y\le3$ because its derivative is $4\sin(y/2)[\sin(y/2)-(y/2)\cos(y/2)]>0$. For $y>3$ it is at least $y-3$. Thus $P(q)$ increases strictly with $|q|$ whenever two distinct heights of positive weight have nonorthogonal markers. Assigning mutually orthogonal marker rays to all heights makes the click probability constant.

`ARGUED / NUM` Give the synthetic spectrum $\pm1,\pm2,\pm3$ equal weights. Let heights $1,3$ share a marker and give height $2$ an orthogonal marker. With $b$ the light travel time along one arc, at coordinate time $5b/3$ the direct route is still waiting and the broken route has reached its corner. Their proper times are $5b/3,4b/3$. The shared calibration $\pi/(3b)$ gives nominal delays $5\pi/9,4\pi/9$. At fixed gain $G=1$, only the exchange of heights $1,3$ depends on the delay, and $\cos(10\pi/9)=\cos(8\pi/9)$ gives an exact tie. With random gain the direct-minus-broken click probability is $[\phi(8\pi/9)-\phi(10\pi/9)]/36$, between $0.00065894$ and $0.00065895$. At the common endpoint both proper times are $8b/3$, so the endpoint readings still agree. [Proper time and speed schedules](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)

`ARGUED` For the actual full spectrum, use the signed ordinates from classical RH [@thm-ou-ch03-imported-rh] and put $p_\gamma=m_\gamma/(Z\gamma^2)$, where $m_\gamma$ is analytic multiplicity and $Z=\sum_{\gamma>0}m_\gamma/\gamma^2$. Infinitely many heights in a finite-dimensional marker space force a nonorthogonal pair, so the population click probability identifies the absolute delay. Fix $0<r<1$ and write $k_r(v)=\phi(rv)-\phi(v)$. The zero count with multiplicity gives $\sum_\gamma p_\gamma k_r(q\gamma)\sim (1-r)q\log(1/q)/(4Z)$. Its integral constant follows from $\int_0^\infty k_r(v)\,dv/v^2=\pi(1-r)/2$ and $\mathbb E G=1$. In the pair sum, replacing $k_r(q(\gamma-\mu))$ by $k_r(q\gamma)+k_r(q\mu)$ costs $O(q^2\log^4(1/q))$ in total. Thus the markers weight the single sum by $\langle\chi_\gamma,M\chi_\gamma\rangle$, where $M=\sum_\mu p_\mu\chi_\mu\chi_\mu^*$. Its smallest eigenvalue $\lambda_{\min}$ on the fixed marker span is positive, giving

$$
\frac{\lambda_{\min}(1-r)}{16Z}
\le\liminf_{q\downarrow0}\frac{P(q)-P(rq)}{q\log(1/q)}
\le\limsup_{q\downarrow0}\frac{P(q)-P(rq)}{q\log(1/q)}
\le\frac{1-r}{16Z}.
$$

The lower constant depends on the marker assignment. For instance, in three dimensions, placing all heights above a chosen threshold on a single ray orthogonal to the finite head scales the limiting coefficient by the tail mass. If each nominal delay can shift by at most $\eta q$ with $2\eta<1-r$, monotonicity leaves a gap of at least $P((1-\eta)q)-P((r+\eta)q)$. If each population probability also has absolute reporting radius $e$, its closed reporting interval is disjoint from the other exactly when the actual gap exceeds $2e$. Sampling error from a finite number of trials is a separate quantity. [Zero count with multiplicity](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2) · [Finite example and full-spectrum derivation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7315154145)

### Recovering signed spectral weights from a weighted residue {#ou-twelve-bin-signed-spectral-weights}

**Model and hand derivation (`MODEL / ARGUED`).** Let $R$ and $F$ count successes among the route and reference bits on one record. The records $(R,F)=(5,4)$ and $(7,2)$ both have total nine. Their weighted counts $R+2F$ are one and eleven modulo twelve. For a preparation with three blocks sharing one ordinate, keeping this distinction between the two counts gives enough information to recover ten signed weights.

Use classical RH [@thm-ou-ch03-imported-rh] and the Cayley criterion [@thm-ou-ch03-fejer-gap] to set $Z=4\gamma^2/(1+4\gamma^2)$. Draw a distinct positive ordinate $\gamma$ with known probability $\mu_\gamma=m_\gamma/[\lambda_1(\gamma^2+1/4)]$, where $m_\gamma$ is its analytic multiplicity and $\lambda_1$ is the first Li coefficient. The controller $c(Z)$ has absolute value at most one and is supported on the first ten distinct positive ordinates above $14$, with any multiplicities. The unknowns are $w_i=\mu_{\gamma_i}c(Z_i)$. [Normalization of the Li weights](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-calibration-ou-right-spectral-orientations)

The three six-bit blocks on a record share $Z$, uniform jitter $J\in[-1,1]$, and a discrete clock variable $Y$, drawn independently of one another. Put $b=1/1000$, $d=9/250000$, $r=\sqrt3/2$, $M=4r-2$, $p=Z(b+dJ)$, and $e=dZ$. Each block has two reference bits with means $p\pm\sqrt{1+r}\,e$. On the one-turn route both route pairs have bit mean $p$ and covariance $-re^2$. On the two-turn route their means are $p+e,p-e$, and their respective covariances are $(r-M)e^2,re^2$, interchanged when the block sign $\sigma_i=-1$. The three signs have conditional mass $(1+c(Z)\sigma_1\sigma_2\sigma_3)/8$. Given the shared variables and signs, the pairs and individual reference bits are independent. These detector laws can be assigned to equal-length waist routes traversed at the same speed. [Routes on the waist sphere](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

The clock variable $Y$ takes the values $-1/2,2$ with probabilities $4/5,1/5$. Set $s=1-2b$, $T=2h/s$, and $a=b+s(TY+KT^2)/2$. Flip each bit conditionally independently with probability $f=a(1-Z)/(1-2aZ)$. This is a valid probability for sufficiently small known $h>0$. At the catalogue points let $x_i=sZ_i/(1-2bZ_i)$ and $K_*=35-18\sum_i x_i$, and restrict $|K-K_*|\le1$. The report keeps the population mean $\mathbb E[(R+F)/18]$ after the flips and the population law of $(R+2F)\bmod 12$. The mean is independent of $c$ and its derivative with respect to $K$ is positive and $\Theta(h^2)$. The worst-case inverse gain for $K$ is thus $\Theta(h^{-2})$.

The normalized histogram of $R+2F$ modulo twelve distinguishes the ten weights throughout the clock calibration interval. Ten bins supply too few independent coordinates, and every fixed integer-linear residue with eleven bins and the same retained mean loses rank somewhere in that interval. [Rank and error for the twelve-bin weighted residue](appendix-d-agreement-counts-and-height-reuse.md#ou-twelve-bin-signed-spectral-weights-rank)

## Can three exposures cancel a phase origin that drifts with time? {#ou-exposure-affine-phase-calibration}

`MODEL` Prepare the same two-leg orthogonal route three times, taking the first-leg directions $+i,-i,+i$ with the same angle $h$ and keeping the second-leg angle fixed. Write $\theta=(1-2\lambda)h$. At exposure times $0,rT,T$, where $0<r<1$, the ideal unit phasors $z_0,z_1,z_2$ have geometric phases $\theta,-\theta,\theta$, each shifted by the instrument origin $\chi(t)$. First take $\chi(t)=\alpha+vt$ with unknown intercept and slope, both fitted for each candidate connection.

`ARGUED` If $r=p/q$ in lowest terms, the complete invariant of the three readings under affine drift is
$$
z_0^{\,q-p}z_1^{-q}z_2^{\,p}=e^{2q\mathrm i\theta}.
$$
The three integer coefficients sum to zero, as does their time-weighted sum. Conversely, if the products of two records agree, choose an affine phase to match the first and last readings. Adding $k$ full turns to the lifted last phase adds $2\pi kp/q$ to the middle correction. Coprimality makes these corrections run through all $q$ residue classes, and equality of the products ensures that one matches the middle reading.

Write the measured readings as $\widetilde z_j=z_j e^{i\epsilon_j}$ with $|\epsilon_j|\le\delta$. If the drift-free invariant phases of two candidates have angular separation $L\in[0,\pi]$ and each raw phase has independent angular error up to $\delta$, the first ambiguity radius is exactly $L/(4q)$. The coefficients have absolute sum $2q$, so each candidate’s errors can move its invariant by at most $2q\delta$. Target the midpoint of the shorter arc and distribute equal raw errors with the signs of the coefficients in each candidate to attain the bound. For example, equal timing $r=1/2$ and $h=\pi/6$ give equally spaced invariant phases for the two flat transports and Levi-Civita transport, with raw radius $\pi/12$.

If the origin has bounded curvature $|\chi''|\le A$, the linear interpolation remainder bounds the additional invariant phase by $K=qAT^2r(1-r)/2$. Quadratic origins attain every value from $-K$ to $K$ and still allow an arbitrary affine term. Allowing each candidate its own admissible drift, the critical radius is $(L-2K)_+/(4q)$. A common curvature residual translates both invariant phases by the same angle and preserves their separation $L$. Exact timing ratios matter. For irrational $r$ and an unbounded slope, adding $k$ turns at the last exposure after aligning the endpoints rotates the middle phase by $2\pi kr$. These angles are dense on the circle. Every positive raw error radius then allows a common measured record for any prescribed pair of transports. Exact coincidence at zero error depends on the two geometric phases.

`ARGUED` With an instrumental slope bound $|v|\le V$, an irrational exposure ratio also has a computable discrimination radius. Let $D$ be the difference of the two geometric angles and put $B=2VT$. The relative slope accumulates any phase $x\in[-B,B]$ between the endpoint exposures. Up to an adjustable common offset, the three phase differences are $0,rx-2D,x$. Write $W(x)$ for the length of the shortest arc containing these three points. With raw angular error at most $\delta$ in each measurement, a common report exists precisely when $W(x)\le4\delta$ for some admissible $x$. The relative intercept centers the enclosing arc at zero, and the two candidates can split each remaining discrepancy equally.

The minimum of $W$ can be found by checking $x=\pm B$ and the full turns $x=2\pi k$ within the interval. To see this, lift the two angles to the real line and put $y=x-2\pi k$, $a=2\pi(kr-m)-2D$. The range of the three lifts is
$$
\max\{|y|,\ |a+ry|,\ |a-(1-r)y|\}.
$$
It is convex in $y$ and takes its minimum $|a|$ at zero, since the signed expressions inside the last two absolute values average to $a$ with weights $1-r,r$. For each lift take the admissible $y$ nearest to zero and then minimize over lifts. When $B=2\pi N$ for an integer $N\ge0$, the endpoints are full turns too. The first raw angular error radius admitting an ambiguity is exactly
$$
\delta_N=\frac{\pi}{2}\min_{\substack{|k|\le N\\m\in\mathbb Z}}|kr-m-D/\pi|.
$$

For example, take $r=(\sqrt5-1)/2$ and $h=\pi/6$. The candidate transports give pairwise differences $D/\pi=j/6$ with $j=1,2$, up to sign. For the nearest integer $m$, write $b=6kr-6m-j$, so $|b|\le3$. Its product with its quadratic conjugate $b'$ is a nonzero integer, and $|b'|\le3+6\sqrt5N$. Thus every pair satisfies $\delta_N\ge\pi/[12(3+6\sqrt5N)]$. For an upper bound, take the Fibonacci convergent $p/q$ to $r$ with largest denominator $q\le N+1$. The points $kp/q$ for $0\le k<q$ cover a grid of spacing $1/q$ modulo one, and $|r-p/q|<1/q^2$. Hence $\delta_N\le3\pi/(4q)$. `CERT` Enumerating the full turns at $N=20$ gives radii of $0.021478$ and $0.011145$ radians for $j=1,2$, respectively, to six decimal places. A finite slope keeps the ideal records a positive distance apart, and the separation tends to zero as the permitted number of relative turns grows.

Fix the relative slope at zero. The three exposures then have just two distinct targets. In turns the targets are $0,c,0$, where $c=-D/\pi$ modulo one. Place the common origin at the midpoint of a shortest arc between the two targets. The largest residual is half the arc length. At $D=\pi/6$, one fit incurs at least $1/12$ turn, or $\pi/6$ radians. Splitting that discrepancy between the two raw records gives an ambiguity radius of $\pi/12$, in agreement with the formula at $N=0$. Which choices of prediction shape preserve the midpoint formula? <a id="ou-two-settings-reused-noisy-references"></a> On the direct and folded routes, each noisy reference corrects two marks and also enters the signed difference between settings. Under the stated carrier and error bounds, separate calibration fits first allow the same report at $30^\circ$ of error per raw mark. Sharing the ideal references, carriers and slips raises the threshold to $37.5^\circ$. [How reference reuse determines first contact](appendix-g-fixed-clock-shutters.md#ou-reused-noisy-reference-thresholds)

::: {.theorem #thm-ou-two-level-circle-fit title="Transport and an endpoint criterion for two-level phase fits" lean="D5/S3/Observer/Conditioning/TwoLevelContrastRadius.two_level_fit_radius_endpoints"}
On the circle of circumference one, write $\|s\|_{\mathbb T}=\min_{k\in\mathbb Z}|s-k|$. A trial $t$ has finitely many addresses. The role of each address selects the target $0$ or $c\bmod 1$, with $c\in\mathbb R$. Its predicted phase is a common origin plus the value of the shape at that address. Let $E(t)$ be the largest circular distance to the target over the retained addresses, with value zero for an empty set. Write $U_d t$ for the trial obtained by changing the contrast to $d\in\mathbb R$ and adding $(d-c)/2$ to the origin. Then $|E(U_d t)-E(t)|\le\|(d-c)/2\|_{\mathbb T}$. For every $c,d$, a single-address trial with zero initial error attains the right-hand side as an increase in error.

Fix the roles and the allowed pairs of shapes and retained address sets, leaving the origin free. A radius $e$ is feasible at contrast $s$ if some allowed trial there has error at most $e$. The least feasible radius is $\|s\|_{\mathbb T}/2$ and is attained for every real $s$ if and only if radius zero is feasible at contrast zero and every feasible radius at contrast $1/2$ is at least $1/4$.
:::

::: {.proof #pf-ou-two-level-circle-fit}
The residuals for the two roles move in opposite directions by the same circular distance. The triangle inequality bounds each change in error, and taking the maximum preserves the bound. A single retained address with target and initial prediction both zero attains it. Represent $s$ by $r\in[-1/2,1/2]$. Transporting a zero-error trial to $r$ gives the upper bound $|r|/2$. Moving from $r$ to the half-turn endpoint on the same side can increase the error by at most $(1/2-|r|)/2$. The quarter-turn lower bound at that endpoint forces the original error to be at least $|r|/2$. Conversely, evaluate the full-circle formula at $0$ and $1/2$. The full proof is checked by the Lean kernel.
:::

`MODEL` Now measure absolute error in squared-cosine intensity. In this model the fourth analyzer direction can determine whether two reading-error boxes overlap. Use the critical-line zeros from [@thm-ou-ch03-imported-rh]. Keep the distinct positive ordinates with $B/2\le H\gamma_i\le B$ and their multiplicities $m_i$, where $B=\pi/4$ and $H=hye^{-y/2}$ for fixed $h>0$. In each fit, choose $|v_i-\gamma_i|\le\pi/[4\log\max(2,\gamma_i)]$ and use that $v_i$ for all four exposures at label $i$. The phases are $(y-H)v_i$, $(y+H)v_i$, $yv_i+(Hv_i-B)/2+\beta\sqrt\delta/2$ and $yv_i+\psi$, in that order. Each reading is the squared cosine of its phase plus $a$, with no clipping and absolute error at most $\delta$. The offset $a$ and drift $\beta$ each range over a fixed nondegenerate closed interval. They are common to all labels in a fit, and competing fits may choose them separately. With weights $\nu_i=4\pi m_i/[yH(\gamma_i^2+1/4)]$, the deficit to estimate is $\sum_i\nu_i[1-\cos^2(yv_i)\cos^2(Hv_i)]$.

`CERT` Treat the two phase coordinates as independent inputs in the following synthetic intensity calculation. Freeze the slow phase at $b=B-z$ and choose two doubled-angle vectors independently of it. In the actual-zero model both phases at a label come from one $v_i$. The slow-phase discrepancy satisfies $|Hv_i-H\gamma_i|\le\pi H/[4\log\max(2,\gamma_i)]$. Throughout the band, $\log\gamma_i=y/2-\log y+O(1)$ uniformly, so the discrepancy is $O(e^{-y/2})$. It is negligible on the scale of $\delta$ in the limit below, where $y\to\infty$, $\delta\to0$ and $e^{-y/2}=o(\delta)$. For the synthetic calculation take $(\cos z,\sin z)=(24,7)/25$. The two preparations have coordinates $(\pm V,U)$ on the doubled-angle unit circle, with $(U,V)=(9999,200)/10001$. Set $D=3V/4=2\delta$ and use offsets $\pm D/8$. Rotate $(\cos z,\sin z)$ by $\mp\arctan(V/U)$ to obtain the respective third analyzer directions. The intensity from a preparation $p$ and an analyzer direction $q$ is $(1+p\cdot q)/2$. The third projections agree. With fourth analyzer direction $(-4/5,3/5)$, the four reading differences divided by $D$ are $2417/2500,2417/2500,1/4,-49/60$. Their coordinatewise midpoint gives a common report. Switching the fourth exposure to the complement $\psi=\pi/2$ changes the last difference to $-13/12$, beyond the allowed separation.

`ARGUED` Over the specified band of actual zeros, let $y\to\infty$ and $\delta\to0$ with $e^{-y/2}=o(\delta)$. Let $R_\psi$ be the minimum worst-case absolute estimation error. The complementary angle uniquely minimizes $\liminf R_\psi/\delta$ modulo $\pi$. After taking the limit at fixed $\psi$, move the angle by $\epsilon$ radians from the complement. The coefficient increases by $A|\epsilon|+o(|\epsilon|)$, with $0.3151<A<0.3172$. [Readout model, optimal-angle derivation and rational check](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370753499)

`MODEL` The same two zero sums cancel an affine phase offset across prime addresses. Take equal-time routes with the same endpoints and one or two right turns. In a common frame, calibrate their orthogonal transported lines to angles $b\pi/2$ for $b=0,1$. One step of the common rotor gives normalized squared components $(9/25,16/25)$ and $(16/25,9/25)$. Both yield the unordered throat score $1/2+\sqrt{(9/25)(16/25)}=49/50$. A separate instrument can multiply the prime phases coherently and report complex minors in a common phase convention. Use prime addresses $P=(3,5,7,11,13,19)$ with harmonics $h=(2,2,2,1,1,1)$. Each trial uses one fair reference-or-signal choice shared by all addresses and omits the branch label. On reference trials set $X_p^2=1$. On signal trials set $X_p^2=\exp(2\mathrm i(\alpha+\beta p+2\gamma\log p+h_pb\pi/2))$. By [@thm-ou-ch03-imported-rh], the actual zeros have the form $1/2+\mathrm i\gamma$.

For an increasing triple $T=(p,q,r)$, let $a=(q-r,r-p,p-q)/\gcd(q-p,r-p)$, $L_T=\sum_{s\in T}a_s\log s$ and $K_T=\sum_{s\in T}a_sh_s$. The equalities $\sum a_s=\sum s a_s=0$ cancel $\alpha,\beta$, and squaring removes the signs of the $X_s$. Thus $Y=\prod_{s\in T}(X_s^2)^{a_s}$ takes either $1$ or $c=\exp(\mathrm i(4\gamma L_T+\pi bK_T))$ with equal probability. Take the minor on rows $0,1$ and columns $0,2$ of $G_{jk}=\mathbb E Y^{j-k}$. Writing $c=x+\mathrm i y$ gives the complex reading
$$
M=G_{12}-G_{02}G_{10}=\frac{y^2}{2}+\mathrm i\,\frac{y(x-1)}{2}.
$$

`CERT` Keep the triples with odd $K_T$ and omit $(3,5,11),(3,7,19),(3,11,13)$. This leaves twelve reports, each with a real and an imaginary component. Each candidate allows one faulty prime and arbitrary corruption of the minors that touch it. The first two positive ordinates and their negatives give eight labels across the two routes. If the two candidates assign the fault to $7$ and $13$, their only shared clean triples are $(3,5,19)$ and $(3,11,19)$. On the one-turn route at $+\gamma_2$, the two readings are about $0.00263+0.00010\mathrm i$ and $0.10038-0.02375\mathrm i$, respectively. At $-\gamma_2$ each reading is conjugated, so retaining only the real parts merges the two labels. With errors bounded in complex modulus, both candidates can move each reading to its pair's midpoint. The wider pair sets the first common-report tolerance. Checking the label pairs and shared clean quartets with the [intervals for the first two positive ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) gives a minimum tolerance $0.02374824<R<0.02374826$, attained by these candidates. [Minor formula, fault model and interval replay](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7360304699)

### Three real readings with a hidden height cutoff {#ou-three-exposure-hidden-height-cutoff}

`MODEL` Three equally spaced readings also eliminate an additive affine term in real-valued data. Use the quarter great circle $e_3\to e_1$ and the route continuing through a second quarter circle to $e_2$. Both run at the same speed, with no pause at the turn. A common calibration of duration gives nominal lags $s=0.29635$ and $t=0.59270$. Use [@thm-ou-ch03-imported-rh] for the critical line and take the catalog intervals, simplicity and completeness through the sixth positive ordinate as separate inputs. The heights $32.9$ and $37$ retain the first four and five conjugate pairs, respectively. For a positive ordinate $\gamma_j$ put $w_j=2\operatorname{sinc}^4(0.062\gamma_j)\operatorname{sinc}^4(0.005\gamma_j)$, where $\operatorname{sinc}(u)=\sin(u)/u$. Keep the original weights after truncation and define $F_n(x)=\sum_{j\le n}w_j\cos(\gamma_j x)$. The same taper can also be used in normalized power readings. [Shared first arc and calibrated lags](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294833904) · [Ordinate intervals and three-window powers](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings) · [Platt's finite-height count and simplicity check](https://research-information.bris.ac.uk/ws/files/78836669/platt_zeta_submitted.pdf#page=9)

Set the spacing to $a=0.006$ and apply the same command translation $|q|\le a$ to both routes. At offsets $u=-a,0,a$, the raw report at nominal lag $x=s$ or $t$ is $F_n(x+q+d+u)+A+Bu+e_u$. Each fit can choose its own $n\in\{4,5\}$, one drift $|d|\le h=0.001$ for the entire record and arbitrary real $A,B$. Each absolute reading error satisfies $|e_u|\le\varepsilon=0.0001$.

`ARGUED` The second difference $C(y)=y_--2y_0+y_+$ has exactly the three-point affine data as its kernel, so it is a complete invariant modulo the affine term. If two clean records have contrast difference $c$, subtracting $(c/4)(1,-1,1)$ from their difference leaves an affine vector. Split the correction evenly between the two records to use only $|c|/8$ error per reading. Conversely, the contrast of each record can move by at most $4\varepsilon$. A common report is possible exactly when the clean contrast intervals are within $8\varepsilon$ of one another.

`NUM` Write the clean contrast as $D_n(x)=-4\sum_{j\le n}w_j\sin^2(\gamma_j a/2)\cos(\gamma_j x)$. Rational intervals give $D_n'>0$ on both lag strips, so the contrast intervals have endpoints $D_n(x+q\pm h)$. Both shared cutoffs separate the routes throughout $[-a,a]$. The direct-five and broken-four fits also separate on $[-a,0]$. For the direct-four and broken-five fits, the lower endpoint of the difference is

$$
G(q)=D_4(s+q-h)-D_5(t+q+h).
$$

It decreases strictly, and the upper endpoint stays positive throughout the interval. With independently fitted cutoffs the routes are therefore distinguishable exactly for $q<q_*$, where $G(q_*)=8\varepsilon$ and $-0.004491<q_*<-0.004488$. At equality the split correction gives an identical raw report. At $q=0$, even with $d=0$ in both fits, the direct-four and broken-five contrasts differ by less than $8\varepsilon$. At $q=-a$, the intervals occur in the order broken-five, direct-four, broken-four, direct-five, with the inter-route gap still above $0.00011245$ after errors. At $q=a$, allowed drifts make the contrasts equal, and affine calibration then aligns the reports. This is a deterministic identification bound for the finite spectrum. [Monotonicity, interval bounds and a common report](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294833904)

<a id="ou-exposure-signed-window"></a> `MODEL` In a separate timing experiment, three exposures can test whether two draws retain the same zero record. In the rational timing experiment above, fix $p/q$ and the geometric angle $\theta$. Add spectral phases $rT\Gamma_1$ and $T\Gamma_2$ at the two nonzero exposure times. For each draw use the same marginal law, with weights obtained from the [triangular window](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window). By [@thm-ou-ch03-imported-rh], write each nontrivial zero as $1/2+\mathrm i\gamma$. Give the signed ordinate $\gamma$ probability $\pi_\gamma=m_\gamma H(\gamma)/Z$, with multiplicity $m_\gamma$, $H(y)=\frac1{20}\operatorname{sinc}^2(y/40)$ and $Z=\sum_\gamma m_\gamma H(\gamma)$ summed over distinct ordinates. Use affine instrumental drift and divide the three-exposure invariant by its calibrated factor $e^{2q\mathrm i\theta}$. What remains is exactly $e^{\mathrm is(\Gamma_2-\Gamma_1)}$ with $s=pT$.

`ARGUED` Keep the joint law fixed as $s$ varies and call the mean of that normalized factor $G(s)$. Average $\operatorname{Re}G(s)$ over $0\le s\le R$. At each nonzero difference $d$ the average is $\sin(Rd)/(Rd)$, and at $d=0$ it is one. Bounded convergence gives the limit $\Pr(\Gamma_1=\Gamma_2)$. If the second exposure reuses the draw with probability $\rho$ and otherwise redraws independently, put $F(s)=\sum_\gamma\pi_\gamma e^{\mathrm is\gamma}$. Then $G(s)=\rho+(1-\rho)|F(s)|^2$, and the averaged limit is $\rho+(1-\rho)Q$, where $Q=\sum_\gamma\pi_\gamma^2$ is the probability that independent draws coincide by chance.

`CERT` For this tent, $0.01385<Q<0.01392$. To reproduce the enclosure, truncate at $T_0=74000$. [Odlyzko’s indexed table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) gives intervals of radius $3\times10^{-9}$. Entries $98625$ and $98626$ straddle the cutoff. [Platt’s Theorem 5.1 and Turing count](https://research-information.bris.ac.uk/ws/files/78836669/platt_zeta_submitted.pdf#page=9) certify simplicity and completeness throughout this finite range. Accumulate $Z_0=2\sum_{0<\gamma\le T_0}H(\gamma)$ and $B_0=2\sum_{0<\gamma\le T_0}H(\gamma)^2$. With $96$-bit ball arithmetic the enclosures give $1.66637813<Z_0<1.66637816$ and $0.03863275<B_0<0.03863276$. The [tail bound for the tent](ch03-s04-s04-prime-frequency-clock-filters.md) gives omitted mass $D\le U(T_0)<0.003571$. Conjugation puts mass $D/2$ on each side, so the omitted sum of squared masses after grouping equal ordinates is at most $D^2/2$, even with multiple high zeros. Hence
$$
\frac{B_0}{(Z_0+U(T_0))^2}\le Q\le
\frac{B_0+U(T_0)^2/2}{Z_0^2}.
$$
This chance-coincidence rate enters the interpretation of a long scan in the reuse-or-redraw model. [Zero table and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [Zero-sum tail bound](https://doi.org/10.1090/mcom/3652)

`ARGUED` A finite scan also bounds the probability of equal ordinates. Put $D_0=\Pr(\Gamma_1=\Gamma_2)$ and take the triangularly weighted average of the ideal mean curve,
$$
J_R=\frac{2}{R}\int_0^R(1-s/R)\operatorname{Re}G(s)\,ds .
$$
For a difference $d$ the integral gives $\operatorname{sinc}^2(Rd/2)$. Equal ordinates contribute one, and every other contribution lies between zero and $\min(1,4/(R^2d^2))$. For each of the first $98625$ positive ordinates, let $g_j$ bound its distance to any other distinct signed ordinate from below. [Finite simplicity and completeness](https://research-information.bris.ac.uk/ws/files/78836669/platt_zeta_submitted.pdf#page=9) allow consecutive index entries to be used for the neighboring zeros. Subtract the [tabulation errors](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) at both endpoints of each gap. At the first positive ordinate use its negative partner on the left. At the last one use one extra table row on the right. The negative ordinates have the same gap bounds.

Condition on the first ordinate. If it lies in the tabulated range and the second draw differs, the kernel is at most $4/(R^2g_j^2)$. Above the cutoff in absolute height the kernel is at most one, and the first draw has marginal probability at most $U(T_0)/(Z_0+U(T_0))$ there. Thus every fixed joint law with the stated marginals satisfies
$$
0\le J_R-D_0
\le\frac{U(T_0)}{Z_0+U(T_0)}
+\frac{4}{R^2Z_0}\sum_{j=1}^{98625}\frac{2H(\gamma_j)}{g_j^2}
<0.002138+\frac{1.969}{R^2}.
$$
`CERT` To enclose the right side, assign each tabulated ordinate an interval of radius $3\times10^{-9}$ and take the smaller lower bound for its two neighboring gaps. The least tabulated gap exceeds $0.01470146$, and the sum uses the individual $g_j$ for each row. For example, a scan to $R=100$ places the coincidence probability in $[J_R-0.002335,J_R]$. This bounds the bias from finite scan length. Sampling error in estimating $G$ depends on the experimental preparation. [Odlyzko’s zero table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="ou-exposure-zero-calibration"></a>

`ARGUED` A single delay measures the reuse probability $\rho$ in the reuse-or-independent-redraw preparation. Keep the geometric angle $\theta$ fixed across trials and allow each trial its own affine clock drift. Let $I$ be the unit complex number from the three exposures. The preceding calculation gives $|\mathbb E I|=\rho+(1-\rho)|F(s)|^2$. The signed zero weights are symmetric, so $F(s)=S(s)/Z$. Set $s_*=pT=\log 8+d_*$, where $0.02089<d_*<0.02090$ is the first positive offset that gives a zero of the window centered at $\log 8$. Then $S(s_*)=0$ and $|\mathbb E I|=\rho$. Average the complex readings before taking their modulus. This eliminates the unknown fixed geometric phase. Independent draws can land on the same ordinate, yet their total complex mean vanishes at this delay. [Sign change of the prime-power window](ch03-s04-s04-prime-frequency-clock-filters.md)

At the nominal setting $s_0=\log 8+0.020895$ the error $|s_0-s_*|$ is less than $5\times10^{-6}$. For $|s-s_0|\le10^{-4}$ the only contributing prime power is $8$, whose term has slope $20\log 2/\sqrt 8$. For the [background $B$ and its kernel $A(x)=e^{-x/2}/(1-e^{-2x})$](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-background-kernel), $s<2.101$, $s-\eta>2$ and $-A'(x)=A(x)(1/2+2/(e^{2x}-1))$ give $0<B'(s)<0.08$. Consequently $|S'(s)|<5$. With $Z>1.6663$ this gives
$$
0\le|\mathbb E I|-\rho\le (1-\rho)\left(\frac{5|s-s_*|}{1.6663}\right)^2 .
$$
`CERT` The bias is below $2.26\times10^{-10}$ at $s_0$ and below $10^{-7}$ with an additional delay error of up to $10^{-4}$. The latter bound also covers timing jitter independent of the draws and the reuse decision if every trial has $|pT-s_0|\le10^{-4}$, the exposures retain the proportions $0,pT/q,T$, and $\theta$ stays fixed across trials. The corresponding bound on total-duration error is $|T-s_0/p|\le10^{-4}/p$.

`ARGUED` Repeat the experiment independently $n\ge2$ times at the exact delay $s_*$, and write $\bar I=n^{-1}\sum_{j=1}^n I_j$. Even under pure redraw, $|\bar I|^2$ has expectation $1/n$. Pairing each reading with the others gives an unbiased estimator of $\rho^2$ at any fixed geometric phase,
$$
U_n=\frac{n|\bar I|^2-1}{n-1}
=\binom n2^{-1}\sum_{j<k}\operatorname{Re}(I_j\overline{I_k}).
$$
Independence across trials gives each summand mean $|\mathbb E I|^2=\rho^2$. When $\rho=0$, the mean reading is zero. Even two distinct pairs sharing one index have zero covariance, by conditioning on their shared reading. One summand has second moment $(1+|\mathbb E I^2|^2)/2$, and independent redraw gives $|\mathbb E I^2|=|F(2s_*)|^2$. Thus
$$
\operatorname{Var}_{\rho=0}(U_n)=\frac{1+|F(2s_*)|^4}{n(n-1)} .
$$

<a id="ou-exposure-double-delay"></a> `CERT` The prime side determines the variance factor. Put $t=2s_*=\log 64+v$, where $0.04178<v<0.04180$. The only prime powers in the window are $64$ and $67$. With the [tent $g(x)=(1-|x|/\eta)_+$](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-frequency-triangular-window), $S(t)=B(t)-(\log 2)g(v)/8-(\log67)g(\log67-t)/\sqrt{67}$. Use $\eta=1/20$ and $H(i/2)=8(\cosh(\eta/2)-1)/\eta$. Enclose the integral in the background between $\eta A(t+\eta)$ and $\eta A(t-\eta)$, and bound $Z$ by its retained mass and tail bound above. This gives $-0.0471<F(t)<-0.0466$, so the variance numerator is below $1.000005$. For example, with $100$ independent trials, declaring reuse when $U_{100}\ge0.04382$ has a false-positive probability of at most $5\%$ under pure redraw by the one-sided Chebyshev inequality. This test uses the exact window zero and ideal complex readings from the three exposures.

In the [mirror-spectrum experiment](appendix-d-agreement-counts-and-height-reuse.md#ou-exposure-mirror-sampling), three equally spaced exposures cancel a common affine phase drift. The mean product can distinguish mirror spectra with three independent draws. Sharing one draw across all three slots gives a product of one.

<a id="ou-two-folded-exposures-independent-origin"></a>[Two folded exposures with one angular origin and bounded error](appendix-g-fixed-clock-shutters.md#ou-two-folded-exposures-independent-origin)

## Sampling gate words with zero ordinates {#ou-poisson-ordinate-gate-sampling}

Use the [imported critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) to write the zeros in the two preparations below as $1/2+i\gamma$.

**How many uniform gate choices can one zero ordinate supply?** `ARGUED` Use the critical-line theorem [@thm-ou-ch03-imported-rh]. Use the calibration of *Quantum Geometry* §38.18. Sample one nontrivial zero $\rho=1/2+i\gamma$ with $0<\gamma\le T$, giving equal weight to each occurrence counted with analytic multiplicity. Write $N(T)$ for the count. Retain $x_p=\gamma\log p/(2\pi)\bmod 1$ for $p=2,3,5,7,11,13$ throughout the word. At step $0\le j<d$, take the sign of $\cos(2\pi 2^j x_p)$, assigning a positive bit at zero. In prime order the first and last three signs give the left and right native trigrams. Write $W_d(x)$ for the word. Under Haar probability on the six-torus, a half-turn in one coordinate flips just its first bit almost surely, and doubling preserves uniform measure. Induction on the remaining bits and independence across coordinates give the law $U_d$ of $d$ independent uniform hexagrams. For the zero-phase law $\mu$, a hand derivation gives

$$
\Delta_{T,d}=\sup_E\left|\Pr_\mu(W_d\in E)-U_d(E)\right|
\ll \frac{2^d+1}{\log T}.
$$

The supremum covers every depth-$d$ word event, with a constant independent of $d\ge1$ and $T$. Thus the whole-word total variation tends to zero when $2^d=o(\log T)$.

For sufficiently large $T$, set $H=\lfloor\log T/(2\log 30030)\rfloor$. For $0<\|k\|_\infty\le H$, use conjugation as needed and write $X=\exp|\sum_p k_p\log p|=A/B>1$ in lowest terms. Unique factorization gives $AB=\prod_p p^{|k_p|}\le30030^H\le\sqrt T$. Comparison with a power of two gives $q\le2X$ for the nearest prime power $q$. Thus $\log X\ge1/A$, and for $q\ne X$ the integer gap $|A-Bq|\ge1$ gives $|\log(X/q)|\ge1/(2A)$. In the sharp-cutoff formula of Appendix C.1 the oscillatory integral is bounded by $2/|\log(X/q)|$ off resonance and equals $T$ at resonance. The critical-line theorem turns $X^\rho/\sqrt X$ into the pure phase $X^{i\gamma}$. After normalization, the remainder, including the off-resonant term, is bounded by $O(\sqrt{AB}\log^2(3T))$ uniformly, since $A/\sqrt X=\sqrt{AB}$. Dividing by $N(T)\sim T\log T/(2\pi)$ gives

$$
\widehat\mu(k)=M_k+O(T^{-3/4}\log T),\qquad
M_{\pm n e_p}=-\frac{T\log p}{2\pi N(T)p^{n/2}}\quad(1\le n\le H).
$$

All other nonzero modes have $M_k=0$, since only a single-prime mode can give an exact prime power. Six geometric series give $\sum_{k\ne0}|M_k|\ll1/\log T$ in this band. The $O(H^6)$ remainders sum to $o(1/\log T)$. [Sharp-cutoff estimate in Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

To control rounding, take $m=\lfloor H/2\rfloor+1$ and the circle Fejér kernel $F_m(u)=m^{-1}(\sin(\pi m u)/\sin(\pi u))^2$, extended by continuity. Its normalized square $K_m=F_m^2/\int F_m^2$ has degree $2m-2\le H$. The identity $\int F_m^2=(2m^2+1)/(3m)$ and the sine bounds give $K_m(u)\ll\min(m,m^{-3}\|u\|^{-4})$, where $\|u\|$ is distance to the nearest integer. On $\|u\|\le1/(4m)$ we have $F_m\ge4m/\pi^2$, so this interval carries a fixed positive mass. For independent jitter $Z$ of product density $K=K_m^{\otimes6}$, it follows that $\Pr(\|Z\|_\infty\le1/H)\ge c>0$. Integrating the pointwise bound gives $\mathbb E\|Z\|_\infty\ll1/H$. Since $|\widehat K|\le1$, the absolute Fourier sum above gives $\mu*K$ a density $1+O(1/\log T)$ uniformly relative to Haar probability.

In each coordinate the cuts are $(2\ell+1)/2^{j+2}\bmod1$, a total of $\sum_{j=0}^{d-1}2^{j+1}=2^{d+1}-2$ points. Let $B_r$ be the union of the **closed** strips where some coordinate lies within $r$ of a cut. Its Haar volume is at most $12(2^{d+1}-2)r$. From any point of $B_r$, a displacement of at most $1/H$ in the maximum norm lands in $B_{r+1/H}$. Hence

$$
c\,\mu(B_r)\le(\mu*K)(B_{r+1/H})\ll 2^d(r+1/H).
$$

Given $Z=z$, a change in any bit requires the starting point to lie in $B_{\|z\|_\infty}$, including when either endpoint is a tie. By independence, the probability that the word changes is at most $\mathbb E\,\mu(B_{\|Z\|_\infty})\ll2^d/H$. Integrating the smoothed density over the preimage of any word event costs a further $O(1/\log T)$, giving the stated bound.

`MODEL` Insert a native gate word on the preparation side, with all addresses allowed on $D_4$. Keep the four labelled readings, the three equally spaced phases and the unknown common phase offset. Write $u=R_{q_*}i$ for the seed's Hopf direction. A word preserves clock equivalence if inserting it before either member of any equivalent gate pair still allows both gates to produce the same twelve readings. The three samples recover the constant and first harmonic in each channel. Shifting the initial phase multiplies all four complex amplitudes by a common unit phase. [Phase-sampling setup](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-hopf-phase-sample-identification)

`ARGUED` For a calibrated seed with three nonzero, pairwise distinct coordinate magnitudes, preservation requires only that the right factor return the unoriented $i$ axis. If $u$ has exactly one zero coordinate, both cyclic shifts must return. The common half-turn forces the right-side condition. After cycling the zero coordinate into row $i$, the identity gate agrees with the gate having left factor $\operatorname{diag}(-1,-1,1)$ and right factor $\operatorname{diag}(1,-1,-1)$. Any nontrivial left cycle moves a nonzero coordinate into the previously zero $(i,i)$ reading, where the gates then have opposite constants. If both factors are even diagonal signs, the zero entries, oscillating entries and relative signs of the two gates are preserved, so the two conditions also suffice. [Insertion criterion for the calibrated seed](appendix-a-native-gate-calibration-and-clocks.md#ou-hopf-clock-equivalence-details) · [One-zero directions and exact integer replay (CERT)](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7334086279)

`ARGUED` Under the ideal uniform law the two cyclic walks are independent, and each moves with equal probability to either of the other axes. The one-side return probability satisfies $p_0=1$ and $p_{d+1}=(1-p_d)/2$, so $p_d=[1+2(-1/2)^d]/3$ ([@thm-ou-iid-hurwitz-side-law]). Retention is therefore $p_d$ for the calibrated seed and $p_d^2$ for a direction with one zero. It is exactly zero at one step in either preparation. Of the $4{,}096$ ordered two-letter words, the two preparations retain $2{,}048$ and $1{,}024$, respectively. The zero-height encoding changes each probability by at most $\Delta_{T,d}$, giving two-step probabilities $1/2+O(1/\log T)$ and $1/4+O(1/\log T)$.

The expectation of any $[0,1]$-valued word statistic also changes by at most $\Delta_{T,d}$. For example, with the calibrated seed, a fixed input and a rank-two observer plane, the mean memory share conditional on retention at two steps is $1/2+O(1/\log T)$, since the ideal conditioning event has probability $1/2$. Reading $\gamma$ as well allows a record-by-record check of $W_d=W_d(x(\gamma))$. An independently sampled uniform word passes the check with probability $64^{-d}$. A proper-time comparison requires the trajectories implementing the gates and their coupling to the clock.

When $\log T\ge C2^d$, the relative frequency error through height $T$ is $O(2^d/\log T)$ for each depth-$d$ word. At depth one, the full word law determines the bin masses of any address tag. A two-ordinate window shows how much the scalar distributions within those bins can depend on the mounting. [Individual word frequencies and phase stability](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words)

**One address bit for two equal-time routes.** `MODEL / CERT` Use a shared handed frame in the arrival plane and write the two unit directions as $q=xj+yk$ and $Jq=-yj+xk$. For a one-step address $w=(a,b,c,d,e,f)$, use the signed scalar $\Re(u_{abc}q\bar u_{def})=r(w)\cdot(x,y)/4$, where $u_{abc}=(1+ai+bj+ck)/2$ and $r(w)=(e-b+af-cd,f-c+bd-ae)$. Keep the bit that is $1$ on the rows $(4,0),(-2,2)$ and the single additional word $(-,-,-,-,+,+)$. Compare the two population reports by the sum of the within-bin $W_1$ distances weighted by the bin masses, using absolute displacement as the transport cost. If the sign of the arrival can vary on every trial, even with the address, the smallest distance equals that for the magnitudes. Taking absolute values contracts distance, and a fair sign independent of the address in each preparation attains the magnitude distance. [Equal-time waist routes and the native preturn](https://github.com/the-omega-institute/trureturing-books/blob/cf841bddc0154337e79f812b438905cd9e1bf7b6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md#sec-ch30-8-3)

At $T=22$ the two positive zeros have words $(-,-,-,-,-,+)$ and $(-,-,-,-,+,-)$. They contribute equal mass to bits $1$ and $0$ respectively and give magnitudes $(|x-y|/2,|x+y|/2)$ in that order. The quarter-turn swaps these entries. At $(x,y)=(1,0)$ both entries are $1/2$, so fair signs make the two reports identical. After a common native preturn to $(x,y)=(-3,4)/5$ they become $(7/10,1/10)$. At $T=22$ the distance is $3/5$. Sorting within each bin gives $3/20$ under the uniform address law. Both routes still give throat fidelity $49/50$. [First two ordinate boxes](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate) · [Positive-zero count](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery) · [Exact transport and sign certificates](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7366776043)

**How narrow can the Poisson preparation be for growing gate words?** Sample one actual signed ordinate with analytic multiplicity and weights proportional to $P_a(\gamma-U)$, where $P_a(t)=a/[\pi(a^2+t^2)]$. Use that ordinate throughout the six-prime gate word. Let $T\le U\le2T$, $a\le\sqrt T$, and put $H=\lfloor\log(a/(48\log\log T))/\log 30030\rfloor$. For $H\ge2$ and sufficiently large $T$, the whole-word error in total variation is

$$
O\!\left(\frac{2^d}{H}+\frac1{\log T}\right).
$$

Thus the Poisson width may grow with $a/\log\log T\to\infty$, and the word law still converges whenever $2^d=o(\log(a/\log\log T))$.

For a nonzero integral mode with $\|k\|_\infty\le H$, choose the sign so $\lambda=\sum_p k_p\log p>0$. Write $X=e^\lambda=A/B$ in lowest terms. Then $AB\le30030^H\le a/(48\log\log T)$ and $\lambda\ge1/A$. Apply the Guinand–Weil formula to $h(t)=P_a(t-U)e^{i\lambda t}$. This test is analytic in $|\Im t|\le3/4<a$ for large $T$ and decays quadratically on each horizontal line there. With angular Fourier variable $s$, its transform is $e^{-a|s-\lambda|}e^{iU(\lambda-s)}$. An exact prime-power resonance at $n=X$ therefore contributes $-\Lambda(X)/(2\pi\sqrt X)$. All other positive-frequency terms near $X$, for $X/2\le n\le2X$, satisfy $|\log(n/X)|\ge|n-X|/(2X)$. The nearest nonresonant integer is at least $1/B$ away and successive integers on each side are one apart. Summing the geometric tails costs $O(e^{-a/(2A)})$ since $\log(2X)/\sqrt X$ is bounded and $a/(2X)\ge24\log\log T$. The farther prime terms cost $O(2^{-a/2}\sqrt X\log(2X))$ by extracting $2^{-a/2}$ and summing the remaining power tails. The negative-frequency prime terms are $O(2^{-a/2})$.

For the archimedean term let $D(t)=\Re\psi(1/4+it/2)-\log\pi$. Its constant part $D(U)\widehat h(0)$ is $O(\log T\,e^{-a/A})$. The weighted difference $D(t)-D(U)$ has absolute integral $O((a/T)[1+\log(1+T/a)])$. On $|t-U|\le U/2$ use $D'(t)=O(1/T)$. Outside, set $t=Uv$ and integrate a multiple of $(1+|\log|v||)/(v-1)^2$. The pole evaluations are $O(a\sqrt X/T^2)$. At $\lambda=0$ the same estimates give total weight $Z=\log T/(2\pi)+O(1)$.

The nonzero modes after normalization thus equal $-\Lambda(X)/(2\pi Z\sqrt X)$ plus remainders whose absolute sum on the cube is $o(1/\log T)$. Indeed $e^{-a/(2A)}\le(\log T)^{-24}$, and the archimedean error is $O(T^{-1/2}\log T)$ before normalization. The single-prime main terms have summable geometric coefficients. The preceding squared Fejér smoothing and closed-strip coupling therefore apply with this $H$. For a fixed unit input in the calibrated gate model, this controls word-only averages, including the fraction of preparation-side words preserving clock equivalence. Observations using the retained ordinate in addition to the word require a joint estimate. Stable representatives of every prescribed word can be selected within one Poisson width. [Stable gate words within one Poisson width](ch03-s04-s16-individual-gate-word-frequencies.md#ou-poisson-stable-words-in-finite-window)

### The explicit constant in the sharp-cutoff Landau estimate {#ou-appc-landau-sharp-cutoff-proof}

`ARGUED` The gate-word sampling argument above uses the [sharp-cutoff Landau sum of Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff). The following estimates give the constant $10^6$ in the notation of that formula.

Set $\lambda=\log x$, $\sigma=1+1/\log(3x)$ and $s=\sigma+it$. The Hadamard product of the completed zeta function gives

$$
\sum_{\rho}\frac{\sigma-\beta}{(\sigma-\beta)^2+(t-\gamma)^2}
=\Re\left(\frac1s+\frac1{s-1}-\frac{\log\pi}{2}
 +\frac12\psi(s/2)+\frac{\zeta'}{\zeta}(s)\right).
$$

Multiply by $e^{i\lambda t}$, integrate over $[0,T]$, and rescale by $x^\sigma/\pi$. Each kernel on the left has whole-line Fourier integral $\pi e^{-(\sigma-\beta)\lambda}e^{i\lambda\gamma}$. Replace its finite integral by the whole-line value for $0<\gamma\le T$ and by zero otherwise. The explicit total-zero count gives at most $50\log(3+|u|)$ signed ordinates in a unit interval centered at $u$. For $|\gamma|\le2T$, the Poisson tail bounds each replacement error by $8/(1+|\gamma|)+8/(1+|\gamma-T|)$, including $\gamma=T$. Grouping by integer distances from the endpoints bounds their total by $1600\log(8T)(1+\log(4T))$. On $R<|\gamma|\le2R$, $R=2^{j+1}T$, there are at most $200R\log(4R)$ ordinates and each error is at most $8T/R^2$. These shells cost at most $1600(\log(8T)+\log2)$. The sum of both errors before rescaling is less than $10^5\log^2(2T)$. [Explicit count, Corollary 1.2](https://doi.org/10.1016/j.jnt.2021.06.032)

The real parts of the two pole terms decrease for $t\ge0$, and the real part of the digamma term increases. In the identity $\Re\psi(u+iv)-\psi(u)=\sum_{m\ge0}v^2/((m+u)((m+u)^2+v^2))$, split the sum at $\lceil T\rceil$ for $1/2\le u\le1$ and $0\le v\le T/2$. The variation is at most $5+\log(2T)$ and $|\psi(u)|<3$. Integration by parts bounds the integral of these terms and the constant term by $30(\log(3x)+\log(2T))/\lambda$ before rescaling.

Expanding $\Re(\zeta'/\zeta)$ gives, for each integer $n\ge2$, the two terms $J_T(\lambda\pm\log n)$ with coefficients $-\Lambda(n)(x/n)^\sigma/(2\pi)$. For all plus signs and for minus signs outside $[x/2,2x]$, use $|J_T(v)|\le2/|v|$ and sum with $\sum_{n\ge2}\log n/n^\sigma\le(\sigma-1)^{-2}+(\log2)/(\sigma-1)$. The latter bound follows by integrating $\log(t+1)t^{-\sigma}$ on $[n-1,n]$. Retain the nearest prime power $q$ in $[x/2,2x]$. The $j$th closest remaining prime power lies at least $j/2$ from $x$. Here $|\log(x/n)|\ge|x-n|/(2x)$ and $(x/n)^\sigma\le4$, for a total of at most $32x\log(2x)(1+\log(2x+1))$. Since $|(x/q)^\sigma-1|\le8|\log(x/q)|$, replacing the retained coefficient by $-\Lambda(q)/(2\pi)$ adds at most $16\log(2x)$ to the error. Combining the estimates with $x^\sigma\le ex$ gives the sharp-cutoff bound. The uniform formula with a big-O remainder appears in (1.6) of the cited paper. The numerical constant above comes from the estimates in this section. [Ford, Soundararajan and Zaharescu, p. 4, (1.6)](https://arxiv.org/pdf/0805.2745#page=4) The same formula gives a bound uniform in the detector origins. Fix a prime $p$ and take every phase $\{\gamma\log p/(2\pi)\}$ for $0<\gamma\le T$, with multiplicity. For each fixed integer $m\ge1$, put $x=p^m$. By the [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis), the $m$th Fourier average is $\sum x^\rho/(\sqrt{x}\,N(T))$. The fixed-$x$ Landau sum has main term $-T\Lambda(x)/(2\pi)$, while $N(T)\sim T\log T/(2\pi)$. All nonconstant Fourier averages tend to zero, so Weyl’s criterion gives arc discrepancy $D_T\to0$. In the shutter experiment on waist routes with the same terminal spinor, each exposure-time distribution function evaluates rotated arcs for either the cyclic or the triangular shutter. Each time quantile differs from its uniform counterpart by at most $D_T$. For $0<e\le1/8$, expose the [one-turn and two-turn waist routes with equal terminal spinors after geodesic closure](https://github.com/the-omega-institute/trureturing-books/blob/f7eadafaf566c1717c8ab6ee21b38eecd0d61796/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4) at the same constant speed. The active segment of the first route has reading density greater than $0.4802$, and the two active segments of the second have densities greater than $1.0268$ and $0.2793$. The normalized prefix slope on each active segment is the reciprocal density, and it is zero on a plateau. The segments join continuously, giving global Lipschitz bounds $2.1$ and $3.6$. [Interval proof for the three densities](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7366617343) These bounds give a common-law error radius within $(2.1+3.6)D_T/2=2.85D_T$ of the uniform-exposure radius simultaneously for every pair of origins. Set $e_T=\arctan(\log2/T)$. The uniform-exposure radius tends to $1/8$, and so does the empirical radius. [Shutter quantile bound and measured phase discrepancy](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367149219) There is also an unconditional convergence rate. Star discrepancy $D^*$ uses intervals anchored at zero, so every arc has discrepancy at most $2D^*$. For each fixed $p$, Fujii gives $D^*=O_p(\log\log T/\log T)$ unconditionally, and applying the frozen classical RH theorem to Hlawka’s estimate gives $O_p(1/\log T)$. The uniform radius is $1/8-(1+\sqrt2)e^2/16+O(e^4)$. The empirical radius therefore differs from $1/8$ by the corresponding upper bound, uniformly in the installations. [Sources for the discrepancy bounds and expansion of the radius](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7367293468) [Coherent field subtraction](appendix-g-fixed-clock-shutters.md#ou-coherent-landau-endpoint-multiplicity) between a right-closed band and its open counterpart cancels the interior terms at a common carrier. Using the critical-line location, with registered cutoffs, a known endpoint phase and the stated bounds on the reference field, power error and carrier mismatch, six power readings recover the endpoint multiplicity on the rising taper. For a related readout, see [Unordered complementary shares at matched prime-clock ports](ch03-mixed-prime-power-windows.md#ou-three-clock-erased-ports). With the same critical-line location, subtracting the cutoffs at $2^{207}$ and $2^{208}$ also bounds the complex phase moments in that band. For a fixed nonnegative shutter of circle mean one and degree at most $22$, averaging three equally spaced shifts yields an [estimate of the imaginary carrier from eight real readings](appendix-g-fixed-clock-shutters.md#ou-three-shift-carrier).

## How many zero-spectrum readings resolve a shrinking arc? {#ou-exposure-shrinking-arc-counts}

`ARGUED` Use the [signed triangular-window preparation](#ou-exposure-signed-window) with $\eta=1/20$, total mass $Z$, and characteristic function $F$. The frozen critical-line theorem places each nontrivial zero at $1/2+i\gamma$, where $\gamma$ is its ordinate. For $s\downarrow0$ the full spectrum satisfies
$$
1-F(s)=\frac{s}{\eta Z}
 \left[\log(1/s)+1-\gamma_{\rm E}-\log(2\pi)\right]
 +O_\eta\!\left(s^2\log(1/s)\right),
$$
where $\gamma_{\rm E}$ is Euler’s constant. Conjugate pairing extends the expansion to negative delays by replacing $s$ with $|s|$. [Frozen critical-line declaration](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/D5/S3/Zeros/GRH.lean#L18)

To derive the coefficient, put $f(x)=(1-\cos x)/x^2$ with $f(0)=1/2$, and $k_s(y)=s^2 f(sy)$. Summing over positive ordinates with multiplicity gives $1-F(s)=4(\eta Z)^{-1}\sum_{\gamma>0}(1-\cos(\eta\gamma))k_s(\gamma)$. The zero count is $N(y)=(y/(2\pi))[\log(y/(2\pi))-1]+O(\log(2+y))$. As $1<e^\eta<2$, the von Mangoldt term in Landau’s fixed-argument formula vanishes, and using the critical line gives $\sum_{0<\gamma\le y}\cos(\eta\gamma)=O_\eta(\log(2+y))$. In Stieltjes integration against $k_s$, both logarithmic error terms contribute $O_\eta(s^2\log(1/s))$. Indeed $f'(x)=O(x)$ near zero and $O(x^{-2})$ at infinity. The remaining integral is $s(2\pi)^{-1}\int_0^\infty f(x)[\log(1/s)+\log x-\log(2\pi)]\,dx$. Integration by parts gives $\int_0^\infty x^z f(x)\,dx=\Gamma(z)\sin(\pi z/2)/(1-z)$ for $0<z<1$. The integral and its derivative extend to $z=0$ by dominated convergence. Its value there is $\pi/2$ and its derivative is $\pi(1-\gamma_{\rm E})/2$. Substitution gives the expansion. [Landau’s fixed-argument formula and the zero count, equations (1.1) and (1.6)](https://www.ford126.web.illinois.edu/wwwpapers/fz.pdf)

`MODEL` In each independent trial draw one signed ordinate for both arms, and let a positive signal difference $\Delta$ produce a click with conditional probability $(1-\cos(g\Gamma\Delta))/2$, at fixed gain $g>0$. At a vanishing difference the ideal detector never clicks. For $\Delta\sim a c^m$ the number $n_\alpha$ of trials required for at least one click with probability $1-\alpha$, $0<\alpha<1$, satisfies
$$
n_\alpha\sim\frac{2\eta Z\log(1/\alpha)}
 {mga\,c^m\log(1/c)} .
$$
Indeed the mean click probability is $p=(1-F(g\Delta))/2$, and the no-click probability is $(1-p)^n$. For the [reflected routes](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-mirrored-right-arcs) the initial bearing uses $(m,a)=(1,1)$, the relative parallel transport $(2,1/2)$, and the quarter-route chord $(2,1/4)$. Comparing the projected length of either broken route with the direct one gives $(3,1/12)$. Each comparison requires a gain calibrated in its own units. Under a fixed finite spectral preparation with positive second moment $\mu_2$, the same click probability instead behaves as $\mu_2g^2a^2c^{2m}/4$. The bandwidth and independent trial preparation belong to the detector model.

`ARGUED` The maximum ordinate $T$ recorded by the detector may increase as the arc shrinks. Let $F_T$ retain only $|\gamma|\le T$ and renormalize by the retained mass $Z_T$. As $s\downarrow0$ and $T\to\infty$ with $sT\to b\in(0,\infty)$,
$$
\frac{1-F_T(s)}{1-F(s)}
\longrightarrow \frac2\pi\int_0^b\frac{1-\cos x}{x^2}\,dx .
$$
Stopping the preceding integrations by parts at height $T$ adds a boundary error of $O_\eta(s^2\log(2+T))$, since $k_s(T)=O(s^2)$. The main integral now ends at $sT$, and $Z_T\to Z$, giving the displayed coefficient of the leading logarithmic term relative to the full spectrum. If $sT\to\infty$, the omitted unnormalized deficit is $O_\eta(\log T/T)$ by $H(y)=O_\eta(y^{-2})$ and the zero count. Dividing this error by $s\log(1/s)$ gives zero in the limit, so the ratio tends to one.

If $sT\to0$, then $1-\cos(s\gamma)=(s\gamma)^2(1+O((sT)^2))/2$ uniformly throughout the band. Since $\sum_{0<\gamma\le T}(1-\cos(\eta\gamma))\sim T\log T/(2\pi)$, one obtains
$$
1-F_T(s)\sim \frac{s^2T\log T}{\pi\eta Z}.
$$
Its ratio to the full deficit tends to zero. In the detector model above, take $T=c^{-2}$ and $s=g\Delta$. The initial bearing reaches the full-spectrum limit. Relative transport and the quarter-route chord retain the transition fractions at $b=g/2$ and $b=g/4$, respectively. The projected-length difference lies in the $sT\to0$ regime. The same instrumental bandwidth thus retains different fractions of the signal for each geometric measurement.

`ARGUED` A specified retention fraction $0<\lambda<1$ of the full-spectrum click probability determines an asymptotic cutoff for the instrument. Integration by parts gives
$$
J(b)=\frac2\pi\left[\operatorname{Si}(b)-\frac{1-\cos b}{b}\right],
\qquad \operatorname{Si}(b)=\int_0^b\frac{\sin x}{x}\,dx.
$$
Since $J'(b)=2(1-\cos b)/(\pi b^2)$ vanishes only at isolated points, $J$ increases strictly from zero to one. There is a unique $b_\lambda$ with $J(b_\lambda)=\lambda$. Along a route with $\Delta\sim a c^m$, choosing $T\sim b_\lambda/(ga c^m)$ retains the specified fraction in the small-arc limit. The cutoff $T$ is the largest absolute ordinate recorded.

`CERT` Evaluate $\operatorname{Si}$ with $128$-bit ball arithmetic and bisect $[0,128]$, verifying on which side of the target each interval for $J(b)$ lies. This gives $1.69957004<b_{1/2}<1.69957005$, $5.33147663<b_{0.9}<5.33147664$ and $13.02469127<b_{0.95}<13.02469128$. For example, taking $T=c^{-2}$ and $g=1$ in the respective measurement units retains about $15.81\%$ of the full signal for the relative transport angle of the mirrored routes, and about $7.94\%$ for their quarter-route chord. These fractions are $J(1/2)$ and $J(1/4)$, respectively.

`ARGUED` The same three-delay measurement distinguishes the edge of the triangular window from a prime-power frequency. Put $D_t(s)=F(t+s)+F(t-s)-2F(t)$ and define
$$
K_v(s)=\sum_{\gamma>0}\cos(v\gamma)\frac{1-\cos(s\gamma)}{\gamma^2},
\qquad A(v)=e^{-|v|/2}\Lambda(e^{|v|})\quad(v\ne0),
$$
with $\Lambda(x)=0$ for nonintegral $x$. For fixed $v\ne0$, Landau’s formula on the frozen critical line gives the cumulative cosine sum $-A(v)T/(2\pi)+O_v(\log(2+T))$. Integrating against $k_s$ as above gives $K_v(s)=-A(v)s/4+O_v(s^2\log(1/s))$ for $s\downarrow0$. The factor $1/4$ comes from $\int_0^\infty k_s(y)\,dy=\pi s/2$.

At the window edge $t=\eta$, the product-to-sum identity gives
$$
D_\eta(s)-[1-F(s)]=\frac{4}{\eta Z}\,[K_{2\eta}(s)-K_\eta(s)] .
$$
Both $e^\eta$ and $e^{2\eta}$ lie strictly between $1$ and $2$. Hence the edge difference agrees with the central deficit through its $s\log(1/s)$ and $s$ terms. At each fixed $t>\eta$, expanding the same cosine product instead gives
$$
\lim_{s\downarrow0}\frac{D_t(s)}s
=\frac{2}{\eta Z}\left[A(t)-\frac{A(t+\eta)+A(t-\eta)}2\right].
$$
Thus at $t=\log8$ the limiting slope is $2\log 2/(\eta Z\sqrt 8)$, while at $t=\log6$ it vanishes. A centered difference of the signed mean at three delays eliminates the smooth background to first order. The positive prime-power residue at $8$ and the logarithmic term at the edge have different small-delay scales.

`MODEL` Whether the detector reuses the same ordinate within a trial changes the precision of this difference. Draw $\Gamma$ once for the readings at $t-s,t,t+s$, and draw afresh across trials. The individual three-reading difference is $X=-2\cos(t\Gamma)(1-\cos(s\Gamma))$ with mean $D_t(s)$. Put $B_u=-D_u(s)+D_u(2s)/4$. The identity $(1-\cos z)^2=2(1-\cos z)-(1-\cos 2z)/2$ gives
$$
\mathbb E X^2=2(B_0+B_{2t}),\qquad
B_0=2[1-F(s)]-[1-F(2s)]/2 .
$$
At either $t=\eta$ or $t=\log8$, one has $2t>\eta$ and $B_{2t}=O(s)$. The squared mean $D_t(s)^2$ is of smaller order than $s\log(1/s)$. Thus the single-trial variance on both windows is asymptotic to $2s\log(1/s)/(\eta Z)$.

`ARGUED` For the mean of $n$ independent trials, require root-mean-square error at most $\epsilon |D_t(s)|$ with fixed $\epsilon>0$. The least such $n$ is the ceiling of $\operatorname{Var}(X)/(\epsilon^2 D_t(s)^2)$. At $\log8$, put $L_8=2\log2/(\eta Z\sqrt8)$. The required count is asymptotic to $2\log(1/s)/(\epsilon^2\eta Z L_8^2s)$. At the edge it is asymptotic to $2\eta Z/(\epsilon^2s\log(1/s))$. If the three readings within a trial use independent ordinates, the limiting trial variance instead equals $6\operatorname{Var}(\cos(t\Gamma))$ by bounded convergence. It is positive at either delay, as the first two positive ordinates have positive weights and distinct cosines at both settings. The same precision at $\log8$ then requires order $s^{-2}$ trials. These counts use ideal cosine readings and the stated within-trial coupling.

`MODEL` A binary flag for “reuse failed” can hide which exposures kept the same ordinate. Partition the three exposures with coefficients $(1,-2,1)$ into blocks. Use one ordinate per block, independently across blocks, and choose the partition independently of the ordinates. Let $p_d$ denote the probability of three separate draws, $p_e$ the probability that only the outer exposures share, and $p_l,p_r$ the probabilities that only the left or right adjacent pair shares. Their sum $q=q(s)$ is the probability that the three exposures fail to share one draw. Every partition has the same mean $D_t(s)$.

`ARGUED` Fix either $t=\eta$ or $t=\log8$ and write $V_t=\operatorname{Var}(\cos(t\Gamma))>0$ and $v(s)=2s\log(1/s)/(\eta Z)$. At $s=0$, sum the coefficients within each block and then add their squares. Independence across blocks gives variances $6V_t,8V_t,2V_t,2V_t$ for the four possible failures, respectively. Bounded convergence gives the same limits as $s\downarrow0$. There are only four failure patterns, so the error in their weighted sum is $o(q)$ even for delay-dependent probabilities. The total variance is
$$
(1-q)v(s)(1+o(1))+
V_t(6p_d+8p_e+2p_l+2p_r)+o(q).
$$
The variance retains the all-shared leading coefficient precisely when $q=o(v(s))$. It stays of order $v(s)$ precisely when $q=O(v(s))$, since each unit of failure probability contributes between $2V_t+o(1)$ and $8V_t+o(1)$. Preserving the outer pair alone produces four times the limiting variance of preserving either adjacent pair alone.

`ARGUED` Can the five partition probabilities be recovered from measurements? Keep their law fixed across the following calibrated probes. At the [calibrated delay $s_*$ with $F(s_*)=0$](#ou-exposure-zero-calibration), measure the mean of $e^{is_*(\Gamma_j-\Gamma_i)}$ for each pair. Call it $\ell_{ij}$. The linked case contributes one and the independent case contributes $|F(s_*)|^2=0$, so $\ell_{ij}$ is the probability that slots $i,j$ share a draw. Let $a$ be the probability that all three share. Pair measurements alone allow every value in
$$
\max\!\left(0,\frac{\ell_{12}+\ell_{13}+\ell_{23}-1}{2}\right)
 \le a\le \min(\ell_{12},\ell_{13},\ell_{23}).
$$
Indeed each pair-only probability equals its link probability minus $a$, and the all-separate probability equals $1-\ell_{12}-\ell_{13}-\ell_{23}+2a$. With all three links equal to $1/3$, for example, both $a=0$ and $a=1/3$ are possible. Even the full variance of the three-cosine difference at any fixed delays uses only the single-slot and pair distributions, by expansion of its square.

A joint phase measurement supplies the missing value. Write $f=|F(2s_*)|^2$ and measure the calibrated mean $H=\mathbb E e^{is_*(\Gamma_1-2\Gamma_2+\Gamma_3)}$. It equals one on the all-shared partition. If only the two outer slots share, the conditional mean is $f$. Every other partition contains an independent singleton with coefficient $1$, supplying a factor $F(s_*)=0$. Hence
$$
H=a+(\ell_{13}-a)f,\qquad a=\frac{H-\ell_{13}f}{1-f}.
$$
The [doubled-delay enclosure](#ou-exposure-double-delay) gives $f<0.00223$. In this model the three pair means and one joint mean thus determine all five probabilities, including intentional three-way sharing despite accidental coincidences between independently drawn ordinates.

<a id="ou-four-sign-shared-draw"></a>

**Which draw should the fourth exposure reuse when only signs are recorded? (`MODEL`)** Compare the direct arc $i\to k$ and the broken arc $i\to j\to k$, which share a Hopf endpoint. Use [@thm-ou-ch03-imported-rh] and weight the signed ordinates with multiplicity by $H_h(\gamma)=h\operatorname{sinc}^2(h\gamma/2)$. Divide by the full spectral mass $N$, with tent half-width $h=2^{-24}$. Write $C(t)=\mathbb E\cos(t\Gamma)$ and take its cancellation lags $\delta,\tau$ on the right flanks of the windows at $\log2,\log3$. Choose the first three exposures' partition independently of the ordinates. Draw independently for each block and use lag $\delta$ at all three labels. The fourth exposure uses lag $\tau$ and reuses the first draw. The detector gain $0<L\le1$ is known. The signed visibility $g=\pm2\sqrt{w(1-w)}$ is fixed for each route, with a separately calibrated route sign. Conditional on the draws and route, the four signs $X_i$ are independent with mean $Lg\cos(t\Gamma)$ at lag $t$.

`ARGUED` Write $z=\cos(\delta\Gamma)$, $y=\cos(\tau\Gamma)$ and put $A=\mathbb Ez^2$, $B=\mathbb Ez^3$, $K=\mathbb Ezy$, $J=\mathbb Ez^2y$. Each marginal sign is fair, and the product mean $m_{14}=L^2g^2K$ gives $|g|$. Let $p_{ij}$ be the probability that two of the first three labels share a draw and let $q$ be the all-shared probability. At nonzero visibility, $m_{ij}=(Lg)^2 A p_{ij}$ for $i,j\le3$ and $|m_{123}|=|Lg|^3 Bq$ recover the partition law. Its five probabilities are $q$, the three $p_{ij}-q$ and $1-\sum_{i<j\le3}p_{ij}+2q$. The moments $m_{124}=(Lg)^3Jp_{12}$ and $m_{134}=(Lg)^3Jp_{13}$ identify the sign of nonzero $g$ exactly when $p_{12}+p_{13}>0$. If both probabilities vanish, $q=0$ and all odd moments vanish. At $g=0$ the joint law is uniform.

`CERT` On each right flank the sole prime power leaves the window, and the positive smooth term yields a cancellation. The windows at $2\delta,3\delta$ contain no prime powers, giving $A>1/2$ and $B>0$. Bounds on the smooth density at the endpoints of the four mixed windows, at $|\tau-\delta|,\tau+\delta,|2\delta-\tau|,2\delta+\tau$, give $1.504686<NK/h<1.504687$ and $0.875830<NJ/h<0.875831$. For example, at unit visibility let only $1,2$ share in half the trials, with independent draws otherwise. The routes have identical three-sign laws, but their four-sign laws have total variation distance $L^3J/2$. Move the shared pair to $2,3$ and the four-sign laws coincide. The moment $m_{14}$ still gives the visibility. With the route sign held fixed, visibility $3/5$ with the first three always sharing gives the same three-sign law as unit visibility with partition masses $(44,18,18,18,27)/125$, in the order all separate, the three pair-only partitions, and all shared. With the fourth exposure their $m_{14}$ values are $(9/25)L^2K$ and $L^2K$. These are population moments in the calibrated model. [Moment formulas and window endpoint certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301812852)

### Can all the pairwise zero comparisons come from one preparation? {#ou-signed-ordinate-joint-partitions}

`MODEL` Give each of $n\ge2$ channels the same signed-ordinate law $\mu$. Let $p_{ij}$ be the population probability that channels $i,j$ report different signed values. Comparing readings in separate pairs raises a compatibility question. Can one draw an entire tuple with those pair probabilities and the prescribed marginals? For a partition of the channel positions put a zero on a pair in the same block and a one on a pair in different blocks. Let $P_n$ be the convex hull of these vectors, the clique partitioning polytope in disagreement coordinates. The preceding model uses one draw per block, with independent draws across blocks. Here the joint law may be arbitrary, and each record is partitioned by equality of the reported signed values. For each pair, averaging the real part of the mean normalized phase factor over delays gives a limit of $1-p_{ij}$ when the pair's joint law stays fixed. The same identity holds for the triangular-window marginal in that experiment and the centered Poisson marginal below. [Signed coincidence from three exposures](#ou-exposure-signed-window)

`ARGUED` The attainable vectors fill $P_n$ exactly when every atom of $\mu$ has mass at most $1/n$. Any tuple partitions its positions by equality, so its vector of probabilities belongs to the hull. If every pair differs with probability one, each possible value $x$ occurs at most once per tuple, giving $n\mu\{x\}\le1$. Conversely, fix a partition with $k$ blocks. Draw $U$ uniformly from $[0,1)$ and assign to block $j$ the quantile of $\mu$ at the fractional part of $U+j/k$, $0\le j<k$. Every channel has marginal $\mu$. Two distinct arguments can return the same quantile only on an atom's interval. Such an interval has length at most $1/n\le1/k$, so it contains at most one sampled point almost surely. The endpoints of the countably many atomic intervals have zero probability. Mixing the resulting tuples realizes every convex combination.

`ARGUED` Take the full centered Poisson preparation with half-width $1/2$. The frozen RH theorem puts all nontrivial zeros on the critical line [@thm-ou-ch03-imported-rh]. Logarithmic differentiation of the paired Hadamard product for $\xi$ gives the normalizer $W=\xi'(1)/\xi(1)=1+\gamma_{\rm E}/2-\log(4\pi)/2$, where $\gamma_{\rm E}$ is Euler's constant. Each sign of a positive height $g$ of multiplicity $m_g$ has mass $m_g/[2W(g^2+1/4)]$.

`CERT` Use $144$-bit Arb ball arithmetic to enclose the first $513$ positive ordinates $g_j$, indexed with multiplicity. The adjacent intervals are strictly separated, so the first $512$ zeros are simple. Evaluating with these intervals and the enclosure of $W$ gives a mass in $(0.10822,0.10823)$ for each of $\pm g_1$. The full probability of $|\Gamma|>g_{512}$ is $1-W^{-1}\sum_{j=1}^{512}(g_j^2+1/4)^{-1}<0.048968$, counting all multiplicities above the cutoff. [Indexed gaps and full-law tail](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7342051020)

`ARGUED` Among the first $512$ heights, signed atom masses decrease with height. The full tail mass is smaller than the first signed atom's mass, so the largest atom has mass between $1/10$ and $1/9$. By the coupling criterion above, up to nine channels realize the entire polytope, and ten channels cannot all have distinct values almost surely. [Marginal calculation and coupling proof](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7343164648)

Four channels illustrate what pair measurements can falsify. Any common tuple obeys

$$
p_{12}+p_{13}+p_{23}-p_{14}-p_{24}-p_{34}\le1.
$$

If the first three labels have one, two, or three distinct values, they have zero, two, or three unequal pairs. The fourth label must differ from at least zero, one, or two of them respectively. Subtract and average. Now prescribe probability one for the three pairs among the first three channels, and $1/2$ for each pair with the fourth. Every triple is realizable with the full Poisson marginals. Use three distinct draws from the partition construction for the first triple. In each other triple let the fourth coincide, with equal probability, with either of its two distinct partners. The six requirements together give $3/2$ on the left. With simultaneously valid population intervals, test the inequality using lower bounds for the positive terms and upper bounds for the probabilities subtracted. A signed sum can also test whether overlapping zero-rank records admit one calibration.

`CERT` Use [@thm-ou-ch03-imported-rh] to locate the zeros on the critical line and index their positive ordinates $\gamma_i$ in increasing order with multiplicity. Use blocks of two with means $A_j(i)=(\gamma_{i+2j}+\gamma_{i+2j+1})/2$ and define $\Delta A_j=A_j-A_{j+1}$. Average the three sixth differences starting at $i$ with those starting at $i+1$. Assign the first two averaged differences to one route report and the last two to the other. Their difference is $X_i=(C_i,C_{i+2})$, where $C_i=(\Delta^7 A_0(i)+\Delta^7 A_0(i+1))/2$. Give each distinct ordinate one additive error in $[-1/4,1/4]$, retain every occurrence and sort again. In the window $(68,115]$, exactly starts $17$ and $18$ keep all $19$ ordinates of their records inside the window for every allowed error assignment. Before perturbation the vectors differ by less than $3$ in each coordinate.

With a maximum-norm tolerance of $5$, each record can pass with its own error assignment. To test a common assignment, subtract the second reading at rank $17$ from the first at rank $18$. The absolute coefficients on shared errors sum to $128$, so the errors can reduce this difference by at most $32$. Even after that reduction, half the difference exceeds $6.59$, so at least one record has maximum norm above $6.59$. One noisy stream can therefore make exactly one of the two starts pass. [Zero enclosures and signed-difference calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7380974982)

### How often must two signed heights agree? {#ou-signed-channel-collision-bound}

`ARGUED` Use the complete signed Poisson marginal above in each of $n$ channels, allowing any joint preparation. A collision occurs if at least one pair reports the same signed height. Let $M_k$ be the total marginal mass of the $k$ heaviest signed values, with $M_0=0$. The greatest attainable probability that all readings differ is

$$
s=\min_{0\le k<n}\frac{n(1-M_k)}{n-k}.
$$

On an all-distinct draw at least $n-k$ channels fall outside any fixed $k$ values. The expected count outside the heaviest $k$ is $n(1-M_k)$, giving the upper bound. At a minimizing cut $k$, comparison with the adjacent cuts gives mass at least $s/n$ for each of the first $k$ atoms and at most $s/n$ for each remaining atom. At $k=n-1$ the entire remaining mass equals $s/n$. Take $s/n$ from each heavy atom and the full mass of the others. This submeasure has mass $s$. Its normalization has maximal atom at most $1/n$. The quantile construction above, with a common uniform shift of $n$ equally spaced points, realizes it on a tuple of distinct values. With the remaining probability $1-s$, give every channel the same draw from the normalized residual measure. When $s=1$ only the first component is needed. Every channel then has the original marginal and the collision probability is exactly $1-s$. [Coupling proof](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7345818217)

`CERT` For the centered half-width $1/2$ law, 144-bit Arb intervals separate the first 2,049 indexed positive heights. The entire omitted mass of either sign beyond the 2,048th height is below $0.009416$, bounding any single omitted value with multiplicity. The replay checks every cut selected for $2\le n\le48$. The minimum collision probability is zero through nine channels. At 10, 24 and 32 channels it is approximately $0.02055831$, $0.17807500$ and $0.24130000$, respectively. At 48 channels the minimum lies in $(0.33449181,0.33449182)$. The twelve heaviest signed values each have marginal mass strictly above $s/48$. In the all-distinct submeasure each contributes exactly $s/48$, so each occurs once on almost every all-distinct draw of an optimal coupling. [Interval replay](https://github.com/the-omega-institute/trureturing-experiments/blob/f621c1e0b4fa88f7dd34a87ef0de8467692c75b3/experiments/ch39-omega-research/replay/native-axis-order/signed-channel-collision.py)

[Return to the Poisson clock preparation.](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)

### The paired native distance at logarithmic resolution {#ou-native-paired-critical-smooth-detector}

For the [same-ordinate XYZ and XYX frames](appendix-a-native-population-stability.md#ou-native-prime-paired-orbit-tolerance), let $D$ minimize rotation distance over both native actions and let $D_I$ minimize over right actions. Set $L=\log T$. Take any real radial Schwartz function $K(z)=k(|z|)$ on $\mathbb R^2$ with Fourier support in a sufficiently small fixed ball. For actual positive ordinates with multiplicity and the exact cutoff, the frozen critical-line input gives

$$
\mathbb E_T k(LD)
=\frac{\sqrt2}{\pi L}\int_{\mathbb R} k(|v|)\,dv
+\frac{\sqrt2\log L}{\pi^3L^2}\int_{\mathbb R^2} K(z)\,dz
+o(L^{-2}\log L).
$$

The right-action term comes from the four terminal quarter-turns. In the offset $\delta$ from each, $D_I=\sqrt2|\delta|+O(|\delta|^3)$. The periodized profiles $k(\sqrt2 L|\delta|)$ lie inside the Landau box because the one-dimensional restriction of $K$ has Fourier support in the projection of that of $K$. The distance error costs $O(L^{-3})$ in expectation by Schwartz decay and the $O(1/L)$ mass bound for intervals of length $1/L$. Put $a_T=T/(2\pi N(T))$. The prime-power density in the terminal angle is $1+a_T\log p_3(1-P_{p_3^{-1/2}}(c))$, with $P$ the circle Poisson kernel. Averaging its values across the four quarter-turns keeps frequencies divisible by four. The resulting expectation of $k(LD_I)$ is the first term multiplied by $1-2a_T\log p_3/(p_3^2-1)$, up to $O(L^{-3})$.

For joint localization let $E=\{d_{UV}\le r,\ c\in J\}$ for any terminal interval or union $J$. With $M\asymp L$ inside the available box, let $K_M$ be the product of the three normalized Fejér kernels of degree $M$. It has fixed positive mass $b_0$ on the cube of radius $1/(M+1)$. Enlarge $E$ to $E^+=\{d_{UV}\le r+C/(M+1),\ \operatorname{dist}(c,J)\le1/(M+1)\}$. Lipschitz continuity of $d_{UV}$ makes $b_0^{-1}1_{E^+}*K_M$ a positive majorant pointwise. It is supported in the box in frequency, with Haar integral and each coefficient bounded by $O(m(E^+))$. Its integral against actual zeros is $O(m(E^+))$ by the bounded density correction and the total coefficient error $O(M^3T^{-3/4}m(E^+))$. For the tangent cases, with $R=r+C/(M+1)$, the uniform cap estimate applies at each expanded $c\in J^+$ and gives $m(E^+)\ll\int_{J^+\cap\{|\delta|\ll\sqrt R\}}R^2/(|\delta|+R)\,dc$.

The other term comes from the eight tangent half-turn cases of the paired distance. The remaining actions have actual sublevel mass $O((r+1/L)^2)$ by the joint majorant with $J$ the whole circle and their uniform $O(r^2)$ bounds. Their effect is $O(L^{-2})$ by a dyadic sum. For a tangent case let $\delta=c-c_0$, and write $\alpha(c)$ for the polar distance of the target axis from its pole. Its scalar is $O(\delta^2)$ and $\sin\alpha=|\delta|/\sqrt2+O(|\delta|^3)$. Fix $0<\eta<1/4$ and use a smooth cutoff $\chi$ on each side to $L^{-1+\eta}\le|\delta|\le L^{-1/2-\eta}$. Take $\chi=1$ away from fixed-factor end margins. At dyadic radius $r=2^j/L$, the omitted range has volume $O(r^2[1+\eta\log L+j])$ by integrating the joint bound over its enlarged lower and upper terminal ranges. The enlargement by $1/(M+1)$ moves the two boundaries by at most fixed multiplicative factors for fixed $\eta$ and large $L$. Summing with the Schwartz weights yields $O((1+\eta\log L)/L^2)$ with an absolute constant in $\eta$.

For $c_0=0,\pi/2,\pi,3\pi/2$, take the lifts of $V^{-1}$ to be $j,(1+i+j-k)/2,1,(1-i+j+k)/2$, respectively. Multiplying by $\cos(c/2)+i\sin(c/2)$ on the left and $\cos(c/2)-k\sin(c/2)$ on the right gives the same target at every residue,

$$q=\left(\sin^2(\delta/2),-\tfrac12\sin\delta,\cos^2(\delta/2),\tfrac12\sin\delta\right).$$

In scalar-first order the product for general $w$ has entries

$$
\begin{aligned}
(x^2w_0+y^2w_2)+xy(w_3-w_1),&\quad (x^2w_1+y^2w_3)+xy(w_0-w_2),\\
(x^2w_2+y^2w_0)+xy(w_1-w_3),&\quad (x^2w_3+y^2w_1)+xy(w_2-w_0),
\end{aligned}
$$

where $x=\cos(c/2)$ and $y=\sin(c/2)$. In particular $ik=-j$ gives $x^2+xyi+y^2j-xyk$ for $w=1$.

Write $h$ for its scalar and $\widehat q$ for its unit imaginary direction. The conjugated left axes are $W_j(a,b)=\cos(a)j+\sin(a)(\sin(b)i-\cos(b)k)$ and $W_k(a,b)=W_j(a-\pi/2,b)$. Their polar angle about $j$ is uniform, as is longitude conditional on polar angle. The criterion $\left|W\cdot\widehat q\right|\sqrt{1-h^2}\ge\cos(R/2)$ implies $|\delta|\ll\sqrt R$ and confines $W$ to caps of angular radius $R/2$ about the two signs of $\widehat q$. In each cap the polar interval has length $O(R)$. For $\alpha\ge2R$ the spherical chord bounds the longitude interval by $O(R/\sin\alpha)$. For $\alpha<2R$ use the whole longitude circle. This proves the fixed-$c$ cap bound $O(R^2/(|\delta|+R))$ used above.

Each target sign has two preimages because its interior polar level determines two $a$ values and each fixes a unique longitude parameter $b$ modulo $2\pi$. Each preimage has $a=a_*(c)$, a constant plus or minus $\alpha(c)$, and $b=b_*$, constant on the chosen side of $c_0$. For $u=a-a_*(c)$ and $v=b-b_*$, take charts $|u|<\alpha/4$ and $|v|<v_0$ with fixed small $v_0>0$. The same-sign preimages are $2\alpha$ apart in $a$. Opposite signs lie about opposite poles, and the two left axes require disjoint $a$ ranges with $|\cos a|$ or $|\sin a|$ near one. The other tangent right actions have scalar bounded away from zero here. The right-action-only distance is $\gg L^{-1+\eta}$ on the retained range. These separations let us add the localized tangent profiles after subtracting the right-action-only detector.

With $s$ the chord to the signed target on a chart, the two exact identities are

$$
s^2=4\sin^2(u/2)+4\sin\alpha\sin(\alpha\pm u)\sin^2(v/2),\qquad
4\sin^2(d_{UV}/4)=2(1-\sqrt{1-h^2})+\sqrt{1-h^2}\,s^2 .
$$

Outside the charts the polar error is at least $\alpha/4$ or the longitude term bounds the chord below by a fixed multiple of $\alpha$. On a chart $d_{UV}$ is uniformly comparable to $\sqrt{h^2+u^2+\sin^2\alpha\,v^2}$. Set $z=(2Lu,2L\sin\alpha\,v)$. For $|z|\le L^{\eta/4}$ both $|u|/\alpha$ and $|v|$ are $O(L^{-3\eta/4})$, and $L|h|=O(L^{-2\eta})$. Taylor expansion with uniform sine remainders in the two identities gives $|Ld_{UV}-|z||\ll L^{-\eta/2}(1+|z|)^3$. This estimate, the uniform comparison on the rest of the chart, and Schwartz decay bound the error of the local profile $K(z)$ by $O_{N,\eta}(L^{-c_1\eta}(1+|z|)^{-N})$ for an absolute $c_1>0$. The actual tangent sublevel bounds make the expected error $o(L^{-2}\log L)$.

Periodize the local profile in $(a,b)$. The $(k_1,k_2)$ coefficient at fixed $c$ is

$$
\frac{\chi(c)e^{-i(k_1 a_*(c)+k_2 b_*)}}{(2\pi)^2\,4L^2\sin\alpha(c)}
\widehat K\!\left(\frac{k_1}{2L},\frac{k_2}{2L\sin\alpha(c)}\right).
$$

The small support puts these two modes inside the Landau box of half-width $M\asymp L$ and gives $|k_1a_*'(c)|\le M/2$. For a third mode $|n|>M$ the phase derivative of $nc+k_1a_*(c)$ is at least $|n|/2$ in magnitude. Derivatives of the amplitude of order $m$ are $O_m(L^{-2}|\delta|^{-1-m})$. Integration by parts $A$ times bounds the coefficient by $O_A(L^{-2}\log L\,|n|^{-A}L^{A(1-\eta)})$. Summing the outer modes costs $O_A(L^{1-A\eta}\log L)$, which is negligible for fixed large $A$. Inside the box the Landau errors and the density correction are $o(L^{-2}\log L)$, using the profile's $O(L^{-2}\log L)$ norm in $L^1$.

Each uniform integral equals $(2\pi)^{-3}(4L^2)^{-1}\int K\int \chi/\sin\alpha$. The last integral is $\sqrt2(1/2-2\eta)\log L+O(1)$. Four residues, two sides, two left half-turns and four angular preimages give $(1-4\eta)(\sqrt2/\pi^3)\int K$ as the coefficient of $L^{-2}\log L$. First take the height limit and then send $\eta$ to zero using the omitted-range bound. This gives the second term from $\mathbb E_T[k(LD)-k(LD_I)]$.

The hard interval at radius $\lambda/L$ requires information beyond the same Fourier box. To see this, perturb the corrected uniform density by $\pm b\cos(4m_Lc)$ for fixed small $b>0$ and $m_L\sim\omega L$ with $4m_L>M$. Both densities retain all the box coefficients. The perturbation integrates over the four right-action intervals to $\sin(4m_Lw_L)/(\pi m_L)$, where $w_L=\lambda/(\sqrt2L)+O(L^{-3})$. Choosing $\omega$ with $\sin(2\sqrt2\omega\lambda)\ne0$ makes the two hard counts differ at order $1/L$. The remaining actions change these counts at most by $O(L^{-2}\log L)$ under either bounded density. Thus the box data suffice for the stated smooth observable, while the hard actual-zero count at the same scale still asks for a sharper input.

## The lower event and the residual mixed-energy estimate {#ou-three-clock-residual-mixed-energy}

Fix three distinct primes as clock labels. Put $L=\log T$, take $0<\epsilon<1/2$ and $D^{1-2\epsilon}\asymp L$, and set $\delta=D^{-1-\epsilon}$ and $n=\lceil1/\delta\rceil-1$. At each positive zero ordinate $0<\gamma\le T$, clock $r$ has phase $x_r=\gamma\log r/(2\pi)\bmod 1$ in turns. Before reading the ordinates, choose a set of at most $CD$ centers for each clock, with $C$ independent of $D$. The lower event $E_{\rm lower}$ occurs when all three phases lie within the closed $\delta$ neighborhoods of their respective sets. Circular distance is $\|x-y\|=\min_{j\in\mathbb Z}|x-y-j|$. For each pair of clock primes $p,q$, split the mixed frequencies $\lambda=k\log p+\ell\log q$, $1\le |k|,|\ell|\le n$, at $L$ and $W_A=2L-A\log L$. The sharp Landau formula controls the lower ranges. The remaining energy is bounded in terms of a growing-scale covariance average over zero differences. The required average bound for the actual ordinates remains open. [Fejér majorants, the Landau estimate and the inverse covariance formula](appendix-a-prime-weights-at-critical-bandwidth.md#ou-three-clock-residual-mixed-energy-calculation)

### Three Montgomery readings on one prime axis {#ou-three-clock-montgomery-three-point}

A simultaneous three-clock hit requires a hit for any chosen clock prime $p$. The Fejér majorant on this axis still has constant coefficient and squared Fourier norm $O(D^{-\epsilon})$. Put $v_k=k\log p$. For $0<v_k\le L$, the prime-power term of the sharp Landau formula decays as $p^{-k/2}$, and only $O_p(L)$ modes contribute to the accumulated error. Their combined contribution is $O(D^{-\epsilon})$. In $L<v_k\le W_A$, summing the two energy bounds along this single progression gives $O_p(T^{-1}+L^{2-A})$. A sufficiently large fixed $A$ makes this range contribute $O(D^{-\epsilon})$ as well. The remaining positive modes have indices $R_p=\{1\le k\le n:v_k>W_A\}$.

At the same sharp cutoff $(0,T]$, write $A_T(u)=\sum_j m_je^{iu t_j}$ and $S_T(u)=|A_T(u)|^2/N$, where $N=\sum_jm_j$. The normalized Montgomery pair form is

$$
G_T(v)=\int_{\mathbb R} e^{-2|u-v|}S_T(u)\,du
=\frac{1}{N}\sum_{i,j}\frac{4e^{iv(t_i-t_j)}}{4+(t_i-t_j)^2}m_im_j .
$$

For $0<w\le1$, a combination of three readings isolates the spectral mass within distance $w$.

$$
C_w(v)=2\cosh(2w)G_T(v)-G_T(v-w)-G_T(v+w)
=\int_{-w}^w 2\sinh(2(w-|x|))S_T(v+x)\,dx .
$$

Substitution of the shifted exponential kernels proves the identity. They cancel exactly for $|x|\ge w$, and the remaining kernel is at least $2w$ on $|x|\le w/2$. Choose a Schwartz function $\kappa$ with $\int\kappa(x)e^{isx}\,dx=1$ on $[0,1]$. Since $t_j/T\in[0,1]$, we have $A_T(v)=\int T\kappa(Tx)A_T(v+x)\,dx$. Apply weighted Cauchy–Schwarz. On $|x|\le w/2$ use the mass bound from the positive kernel. On the complement use $|A_T|\le N$ and Schwartz decay. For each fixed integer $J\ge2$ this gives

$$
\left|\frac{A_T(v)}{N}\right|^2
\ll_J \frac{T}{Nw}C_w(v)+(1+Tw)^{1-J}.
$$

Let $c_w$ be the mean of $C_w(v_k)$ over $R_p$, with value zero for an empty set. Use $N\asymp TL$, sum the last inequality, and apply Cauchy–Schwarz to the Fejér coefficients. This bounds the three-clock lower-event fraction by

$$
\mathbb P_T(E_{\rm lower})
\ll_J D^{-\epsilon}+\sqrt{\frac{D c_w}{Lw}}
 +\sqrt D\,(1+Tw)^{(1-J)/2}.
$$

It suffices to prove $c_w=o(wL/D)$ on one prime axis at one width $T^{-1/2}\le w\le1$. For example, with $w=o(L/D)$ the constant baseline $G_T=1$ contributes only $2\cosh(2w)-2=O(w^2)$. It then suffices to control the mean of the signed three-point error, which allows cancellation between the errors of individual readings. Conversely, if the lower-event fraction has a positive lower bound along a sequence of cutoffs, each prime axis has $c_w\gg wL/D$ uniformly over these widths. The spectrum constructed below has low-strip control through $L$. The same necessary bound applies there with the residual range enlarged to $v_k>L$. Estimating the three-point mean on the remaining axis for actual ζ zeros is open.

### Fixed Montgomery control with small low-strip moments {#ou-three-clock-montgomery-low-mixed-counterexample}

`MODEL` Fix distinct primes $p,q$, $0<\epsilon<1/2$ and a real $A$. Put $L=\log T$, $D=L^{1/(1-2\epsilon)}$, $n=\lceil D^{1+\epsilon}\rceil-1$, and write $v_{k,l}=k\log p+l\log q$, $\lambda_0=\log p+\log q$. Let $R_A$ be the box $1\le |k|,|l|\le n$ restricted to $|v_{k,l}|>2L-A\log L$. For every sufficiently large real cutoff $T$, there is a finite sample of $N$ distinct ordinates in $(0,T]$, each of unit mass. For $0\le t\le T$, the count agrees with the smooth Riemann–von Mangoldt term to error $O(\log(2+t))$ uniformly, and unit intervals near $t$ contain $O(\log(2+t))$ nodes. The sample has three additional properties.

1. The fixed Montgomery pair form $G_T(v)=N^{-1}\sum_{i,j}e^{iv(t_i-t_j)}4/(4+(t_i-t_j)^2)$ is $O(1)$ at every mixed mode in the box with $|v|\ge L$.
2. The sum of $|\mu_T(k,l)|$, where $\mu_T(k,l)=N^{-1}\sum_j e^{iv_{k,l}t_j}$, is $O_M(L^{-M})$ for every fixed $M$ on the genuinely mixed modes with $|v_{k,l}|\le2L$ in that box. This includes the low-stripe summed estimate used for the lower event.
3. $\sum_{(k,l)\in R_A}|\mu_T(k,l)|^2\gg n/(L\log L)\gg D^{2\epsilon}$ for fixed $A$. The argument below first constructs a sample at a fixed cutoff, then constructs one infinite spectrum with all three properties at every sufficiently large real cutoff. The low-strip estimate concerns the mixed modes. The actual zeta spectrum also has prime-axis main terms.

### A positive trigonometric density with an exact low-frequency gap

Take $K=\lceil3L/\lambda_0\rceil$, $Q=2n$, and $J=\lceil C K\log K\rceil$ with a sufficiently large constant $C$. Draw $J$ independent uniform phases $\theta_j$ on the angular circle and let $c_m=J^{-1}\sum_j e^{-im\theta_j}$. Put $f_m=1-|m|/(Q+1)$ for $|m|\le Q$. The nonnegative trigonometric polynomial $Z$ obtained by convolving the empirical phase law with the Fejér kernel of degree $Q$ has Fourier coefficients $f_m c_m$. Let $P$ be the sum of the $0<|m|\le K$ terms of $Z$.

There is a realization with $\|P\|_\infty\le1/2$, $\max_{1\le m\le Q}|c_m|\ll L^{-1/2}$, and $\sum_{K<m\le n}|c_m|^2\gg n/J$. For the first claim, at each fixed phase $P$ is the average of independent, real, mean-zero terms of absolute value at most $2K$ and variance at most $2K$, by orthogonality. Bernstein's probability inequality and a union bound on a uniform circle mesh of $O(K)$ points give $|P|\le1/4$ on that mesh with probability $1-o(1)$. The mesh can have spacing at most $1/(2K)$, measured in radians. Bernstein's derivative inequality $\|P'\|_\infty\le K\|P\|_\infty$ then gives the global bound. Hoeffding and a union bound over $Q$ modes give $|c_m|\ll\sqrt{\log Q/J}\ll L^{-1/2}$ with probability $1-o(1)$.

For the energy assertion, $\mathbb E|c_m|^2=1/J$ for positive $m$, and $\operatorname{Var}(|c_m|^2)=J(J-1)/J^4\le J^{-2}$. The squares at distinct positive modes are uncorrelated. To see this, expand each centered square as $J^{-2}\sum_{i\ne j}e^{-im(\theta_i-\theta_j)}$. For a term of the product at frequencies $m,m'$, a phase variable that occurs only once has a nonzero exponent and makes the expectation zero. If all phase variables occur twice, the ordered pairs must have the same two indices, and the exponent at either index can vanish only when $m=m'$. For equal frequencies the inverse ordering is the surviving pairing, giving the stated variance. Chebyshev gives the energy lower bound with probability $1-o(1)$ since $n-K\asymp n$. Fix a realization with all three properties.

Now $w=(Z+1-P)/2$ has mean one and is everywhere at least $1/4$. Its Fourier coefficients $w_m$ vanish for $0<|m|\le K$, have modulus $\ll L^{-1/2}$ for all $m\ne0$, and satisfy $\sum_{K<m\le n}|w_m|^2\gg n/J$ since $f_m\ge1/2$ there.

### Stratified ordinates and the Fourier mean

Let $g(t)=\max(0,\log(t/(2\pi)))/(2\pi)$ and $s(t)=g(t)w(\lambda_0t)$ for $0\le t\le T$. The periodic function $w(\lambda_0t)-1$ has mean zero and a primitive bounded independently of $T$. In fact its positive and negative mass per period are each at most the fixed period, since $w\ge0$ has mean one. Integration by parts gives $\int_0^t s-\int_0^t g=O(\log(2+t))$ uniformly. Also $\int_I s=O(\log(2+t))$ in any unit interval $I$ near $t$, by covering it with a bounded number of complete periods and using the supremum of $g$ there. Set $N=\lfloor\int_0^T s\rfloor\asymp TL$ and $s_*=sN/\int_0^T s$. Draw one independent node from the density in each consecutive $s_*$-mass-one stratum. The realized count differs from the cumulative integral of $s_*$ by at most one, for every height. It has the announced counting error and local density, and almost surely all nodes are positive and distinct.

The mean Fourier sum is $M(u)=c_T\sum_{|m|\le Q}w_m H(u+m\lambda_0)$, where $c_T=N/\int_0^T s=1+O(1/(TL))$ and $H(\omega)=\int_0^T g(t)e^{i\omega t}\,dt$. We have $H(0)\asymp TL$ and $|H(\omega)|\ll L\min(T,|\omega|^{-1})$, from integration by parts and the trivial integral bound.

Let $m_*(u)$ be a nearest integer to $-u/\lambda_0$. The sum of all terms other than $m_*(u)$ is $O(L)$, uniformly in real $u$. Indeed the term $m=0$ when present in that sum is $O(L)$, and the remaining terms are $O(\sqrt L\sum_{1\le j\le 2Q+1}1/j)=O(\sqrt L\log Q)=O(L)$. The harmonic sum bound also holds when the closest integer is outside the support, by comparison with the closest supported interval. For $|u|\le2L$, the only possible nonzero closest coefficient is $w_0$. Thus $|M(u)|\ll L+L/|u|$ for nonzero $|u|\le2L$.

### Uniform pair control, weak low modes, and large diagonal energy

The identity $\mathbb E|\sum_j e^{iu t_j}|^2\le N+|M(u)|^2$ follows from independence. For the pair form integrate this inequality against $e^{-2|u-v|}$. On each cell $|u+m\lambda_0|\le\lambda_0/2$ the weight is at most $C_{p,q}e^{-2|v+m\lambda_0|}$ and the integral of $|H(u+m\lambda_0)|^2$ is $O(TL^2)$, by splitting at $1/T$. The nearest-term bound therefore gives
$$\frac1N\int_{\mathbb R}e^{-2|u-v|}|M(u)|^2\,du\ll \frac LT+Le^{-2|v|}+\sum_{m\in\mathbb Z}e^{-2|v+m\lambda_0|}=O(1)$$
for $|v|\ge L$. The sum is uniformly bounded by geometric series. The pair form itself concentrates exactly as in the stratified construction: kernel row sums are $O(L)$ for every choice of the sample, so replacement of one node changes $G_T(v)$ by $O(L/N)$. A union over the $O(n^2)$ tested modes proves simultaneous $O(1)$ fixed-kernel bounds with probability $1-o(1)$.

On the actual mixed grid, $v_{k,l}\ne0$ and $|v_{k,l}|^{-1}\le L^{C'}$ by the two-fixed-logarithm bound for $|k|,|l|\le n=L^{O(1)}$. Hence the mean at any mixed frequency with $|v|\le2L$ is $L^{O(1)}$. With probability $1-o(1)$ the raw empirical sum differs from $M(v)$ by at most $N^{2/3}$ simultaneously on the whole grid, by Hoeffding on the real and imaginary parts. After division by $N$ the low-stripe sum is $O(n^2(N^{-1/3}+L^{O(1)}/N))$, which is smaller than any inverse power of $L$.

For the diagonal modes $v=m\lambda_0$ with $K<m\le n$, the nearest term is $c_T w_{-m}H(0)$, and every other term together contributes $O(L)$. Divide by $N$. The vector of means on these modes has Euclidean norm $\gg\sqrt{n/J}$, by the lower bound for the coefficients and $H(0)/N\asymp1$. The Euclidean norm of the empirical error plus the nonnearest terms is $O(\sqrt n(N^{-1/3}+L/N))=o(\sqrt{n/J})$. These modes all have $v>3L$, hence lie in $R_A$ for all sufficiently large $T$. Their energy is $\gg n/J\asymp n/(L\log L)$. Because $n/L\asymp D^{3\epsilon}$, this lower bound exceeds $D^{2\epsilon}$ by a factor tending to infinity. A realization simultaneously satisfying the required bounds exists by the preceding probability estimates.

`ARGUED` On this fixed-cutoff sample, put $E_h(i,j)=e^{-|t_i-t_j|/h}$, including its unit diagonal, and $z_v(j)=e^{iv t_j}$. Define

$$
B_h=\frac1{N|R_A|}\sum_{(k,l)\in R_A}z_{v_{k,l}}^*E_h z_{v_{k,l}}.
$$

Apply the earlier inverse quadratic form to $E_h$ on these distinct ordinates to get $\mathbf1^*E_h^{-1}\mathbf1\le1+T/(2h)$. Use Cauchy–Schwarz to bound $|\mathbf1^*z_v|^2$, divide by $N^2$ and sum. Since $N\asymp TL$ and $|R_A|\le4n^2$, this gives the following bound. [Exponential covariance bound](appendix-a-prime-weights-at-critical-bandwidth.md#ou-three-clock-residual-mixed-energy-calculation)

$$
\sum_{R_A}|\mu_T|^2\le \left(1+\frac{T}{2h}\right)\frac{|R_A|B_h}{N}
\ll \frac{n^2 B_h}{hL}\qquad(0<h\le T).
$$

The diagonal modes above belong to $R_A$ and give $\sum_{R_A}|\mu_T|^2\gg n/(L\log L)$. Comparing the bounds gives $B_hD^2/(hL)\gg D^2/(nL\log L)\asymp D^\epsilon/\log L$ on the same sample for all $0<h\le T$. The fixed Montgomery bound and the low mixed-mode bound therefore do not imply the growing-scale control required by this mixed-energy route.

### One infinite spectrum with the low mixed-mode bounds

The same three properties hold for every sufficiently large real cutoff of a single spectrum. Use the period $a=2\pi/\lambda_0$, slabs $I_j=[a2^j,a2^{j+1})$, and $L_j=\log(a2^j)$. Write $B=(1+\epsilon)/(1-2\epsilon)$. On slab $j$ use the polynomials above with $K_j=\lceil3L_j/\lambda_0\rceil$, $Q_j=\lceil4L_j^B\rceil$, and $J_j=\lceil C K_j\log K_j\rceil$. Use the first $J_j$ entries of the **same** infinite sequence of independent uniform phases to build its coefficients $c_{m,j}$. The low-sum estimate and the maximum coefficient bound fail with summable probabilities in $j$ if the fixed constants in Bernstein and Hoeffding are large enough. For the energy estimate test $K_j<m\le \lfloor L_j^B/2\rfloor$. Its Chebyshev failure bound is $O(L_j^{-B})$, also summable because $B>1$. There is one phase sequence for which all properties hold from some fixed $j_0$ onwards. Use intensity $\rho(t)=g(t)w^{(j)}(\lambda_0t)$ on $I_j$, $j\ge j_0$, where $w^{(j)}$ is that slab's nonnegative polynomial. Start the sample at $a2^{j_0}$, with one independent node in each mass-one stratum of this fixed intensity. Each slab contains an integer number of periods. Thus the primitive of $w^{(j)}(\lambda_0t)-1$, continued over successive slabs, is bounded uniformly and vanishes at the slab boundaries. The integration-by-parts count and local density bound apply on the whole height axis, with a fixed additive constant from the initial cutoff.

Condition on the selected phase sequence before sampling the stratum nodes. For an integer cutoff $T$, let $\tau\le T$ be the endpoint of the last complete background stratum. There is at most one sampled node between $\tau$ and $T$. For the complete strata decompose the Fourier mean into contributions $M_j$ from slabs (truncating the last one). Write $H_j(\omega)=\int_{I_j\cap[a2^{j_0},\tau]}g(t)e^{i\omega t}\,dt$. Integration by parts gives $|H_j(\omega)|\ll L_j\min(2^j,|\omega|^{-1})$. The squared kernel-weighted contribution of the nonzero nearest harmonics is $O(2^j L_j\sum_m e^{-2|v+m\lambda_0|})$ because each coefficient has squared magnitude $O(L_j^{-1})$. The constant coefficient has weighted squared contribution $O(2^j L_j^2e^{-2|v|})$. Including the nonnearest terms gives
$$\left(\int e^{-2|u-v|}|M_j(u)|^2\,du\right)^{1/2}\ll L_j+(2^j L_j)^{1/2}+2^{j/2}L_j e^{-|v|}.$$
Sum these norms by the triangle inequality in weighted $L^2$. The last two sums are geometric up to the factors $L_j$, and the first is $O(L^2)$. After squaring and dividing by $N\asymp TL$, the squared-mean bound is $O(1)$ for $|v|\ge L$. The expected pair form also includes the diagonal contribution at most one. Concentration for the complete strata uses deterministic denominator (their number), and the possible extra point changes the normalized form by $O(L/N)$ by the row bound. At each large integer $r$ take a union bound over all modes in the enlarged box through $n(r+1)$ and take the fixed-kernel test on modes with $|v|\ge\log r$. The resulting failure probabilities $O(n(r+1)^2)e^{-cr/\log r}$ are summable. As before, the row bound extends to real cutoffs by adding $O(\log r)$ nodes. Also, on this same sequence of integer boxes the raw amplitude error for complete strata is at most $N^{2/3}$ eventually almost surely, by Hoeffding and Borel–Cantelli. It extends to real cutoffs by the same count increment and by a mean increment $O(\log r)$ from the local intensity bound.

For $|v|\le2L$, slabs with $L_j<3L/4$ contribute at most their combined absolute mass $O(T^{3/4}L)$. In every later slab $K_j\lambda_0>2L+\lambda_0/2$ for large $T$, so the only potentially nonzero closest coefficient is the constant term. The remaining mean bound after summing slabs is $O(L^2(1+|v|^{-1}))$. The two-logarithm bound, concentration and division by $N$ give the same superpolylogarithmic bound for the summed low mixed coefficients. At real cutoffs one can also apply this mean estimate directly and use the empirical-mean extension from the integer boxes.

To check that the diagonal energy survives the varying slab densities, let $j$ be such that $T\in I_j$, and use the modes $K_j<m\le\lfloor L_j^B/2\rfloor$. Let $s=\lceil10\log_2 L\rceil$. The integral of $g$ in slabs before $j-s$ is $O(TL\,2^{-s})$. For $j-s\le i\le j$ and the listed $m$, the low projection has no effect because $K_i\le K_j<m$, and $m$ lies in both Fejér supports for large $T$. The shared phase sequence gives $|c_{-m,i}-c_{-m,j}|\le 2(J_j-J_i)/J_j=O(s/L)$, and the Fejér coefficients on those modes also differ by $O(s/L)$, since $Q_i/Q_j=1+O(s/L)$. Thus $|w_{-m}^{(i)}-w_{-m}^{(j)}|=O(s/L)$ uniformly. Nonnearest terms over all slabs total $O(L^2)$ in the unnormalized Fourier mean, and the coefficients at the nearest harmonic multiply the nonnegative integrals $H_i(0)$. Because $\int^{\tau} g(t)\,dt\asymp TL$, after normalization the vector at the listed diagonal modes differs from $w^{(j)}_{-m}\int^{\tau} g/N$ by per-mode error $O(s/L+2^{-s}+L^2/N+N^{-1/3})=o((L\log L)^{-1/2})$, including empirical error. The coefficient energy bound on this set is $\gg L_j^B/J_j\asymp n/(L\log L)$. The error vector is negligible in Euclidean norm, so this lower bound persists for the actual empirical Fourier coefficients at every sufficiently large real $T$ on the same realization. These modes satisfy $m\lambda_0>3L_j$. Since $0\le L-L_j<\log 2$, for any fixed $A$ we have $3L_j>2L-A\log L$ once $T$ is large enough. Hence they all lie in $R_A$.

At each sufficiently large real cutoff of this one spectrum, define $B_h$ as in the fixed-cutoff argument using the ordinates below or at that cutoff. The covariance bound and the energy lower bound at that cutoff again give $B_hD^2/(hL)\gg D^\epsilon/\log L$ uniformly for $0<h\le T$. The growing-scale average for actual $\zeta$ zeros remains to be estimated.

### Sharp counting and the full low directional strip allow persistent rational matches {#ou-three-clock-infinite-directional-obstruction}

Fix three distinct primes $p_j$ and put $\alpha_j=\log p_j$, $L=\log T$, $D=L^{1/(1-2\epsilon)}$, $r=D^{-1-\epsilon}$ and $n=\lceil1/r\rceil-1$. For $0<\epsilon<1/24$, there is one increasing sequence of distinct positive real ordinates with count $N(T)=\int_0^T\rho(t)\,dt+O(1)$, where $\rho(t)=\max(0,\log(t/(2\pi)))/(2\pi)$. The fraction whose three phases lie simultaneously within chord distance $r$ of rational unit-circle points of reduced denominator at most $D$ has positive lower limit. On the entire strip $0<|k\cdot\alpha|\le L$, $\|k\|_\infty\le n$, the pure moment at $k=\pm m e_j$ equals
$$
-\frac{T\log p_j}{2\pi N(T)}p_j^{-m/2}+\text{error}.
$$
All mixed main terms vanish. The sum of absolute errors over the strip is $O_M(L^{-M})$ for every fixed $M$. This shows that the signed low directional moments and a sharp count alone permit a nonvanishing lower-event fraction for these rational centers. Montgomery control at higher frequencies and the distribution of actual zeta zeros remain separate inputs.

#### The short-time thickening of the rational phase set

Take the phases of angle $2\arctan(a/q)$ with $Q/2\le q\le Q=\lfloor\sqrt{D/2}\rfloor$, $0\le a<q$ and $(a,q)=1$. Their reduced denominators are at most $D$. The totient sum gives order $D$ centers, and Farey separation gives distinct-center angular distance $\gg D^{-1}$. The disjoint chord-$r$ neighborhoods $U$ of these phases have Haar measure $u\asymp D^{-\epsilon}$. The estimates below also hold after reducing $r$ by any fixed factor.

Fix $s$ between $C r$ and $2\tau$, where $C$ depends on the clocks and $\tau\asymp L^{-1}$. An overlapping pair in $U\cap(U+s\alpha_j)$ has positive angular difference within $O(r)$ of $s\alpha_j$. Put $x=a/q$ for its earlier center and $m=a'q-aq'>0$. The half-angle tangent is $m/[qq'(1+x^2)+xm]$. In particular $m\ll Ds$. At fixed $q,m$, the allowed $q'$ lie within $O(Qr/s)$ of
$$
\frac{m[\cot(s\alpha_j/2)-x]}{q(1+x^2)}.
$$
This center has derivative $O(Q)$ in $x$. Partition $[0,1]$ into $J=\lceil s/r\rceil$ pieces. Each piece then restricts $q'$ to an interval of $O(Qr/s+1)$ integers. Its $a,q'$ satisfy $a q'\equiv-m\pmod q$.

For intervals of residues $I,B$, the number of such pairs with $a\in I$, $q'\in B$ and $a$ a unit is at most
$$
\frac{|I||B|}{q}+O_\delta(q^{1/2+\delta}(m,q)^{1/2}).
$$
Expand both interval indicators in finite Fourier series and apply the Weil bound $|S_q(v,-mw)|\le d(q)q^{1/2}(v,mw,q)^{1/2}$. For $v\ne0$ bound the gcd by $(v,q)$ and use $\sum_{v\ne0}|\widehat{1_I}(v)|(v,q)^{1/2}\ll_\delta q^{1+\delta}$ with unnormalized coefficients. The latter follows by summing the geometric bound $O(q/\min(v,q-v))$ over multiples of each divisor of $q$. For $v=0,w\ne0$ use $(mw,q)\le(m,q)(w,q)$ and the same estimate in $w$. The zero-frequency term is at most $|I||B|/q$.

At fixed $q,m$, sum the main term over all $J$ pieces to get $O(Qr/s+1)$. For the errors, $\sum_{m\le M}(m,q)^{1/2}\le M\sum_{d\mid q}d^{-1/2}$. Summing over $q\asymp Q$ and $m\ll Ds$ gives total pair count
$$
O_\delta(D^2 r+D^{3/2}s+JQ^{3/2+2\delta}Ds)
 = O(D^{1-\epsilon}).
$$
Indeed the last term is $O_\delta(D^{3/4+5\epsilon+\delta})$ and $\epsilon<1/24$ leaves room for $\delta>0$. Each overlap has measure $O(r)$, so $A_j(s)=m_{\rm Haar}(U\cap(U+s\alpha_j))\ll D^{-2\epsilon}$ in this range. For $0\le s<C r$, use $A_j(s)\le u$. For Haar-distributed $\theta$, the time spent in $U^3$ by $\theta+t\alpha$ for $|t|\le\tau$ has mean $2\tau u^3$ and second moment at most $4\tau\int_0^{2\tau}\prod_j A_j(s)\,ds\ll\tau^2u^6$, using $r u^3\asymp\tau u^6$. Thus $U^3+[-\tau,\tau]\alpha$ has Haar measure bounded below by a positive constant. [Weil bounds for Kloosterman sums](https://doi.org/10.1090/coll/053)

#### Move the mass while retaining the low Fourier moments

For large $t$ put $g(t)=1-2\sum_j\beta_j(t)\sum_{m\ge1}p_j^{-m/2}\cos(m\alpha_j t)$ with $\beta_j(t)=\log p_j/(2\pi\rho(t))$. Extend it at bounded heights so $1/2\le g\le3/2$. On the dyadic interval $I_j=[2^j,2^{j+1}]$, let $L_j=\log(2^j)$ and use the associated denominator bound $D_j$ and a quarter of its radius $r_j$. Move each eligible $t$ by a rational displacement of absolute value at most $c/(2L_j)$ so that the common orbit enters all three neighborhoods. Choose the first admissible displacement in a fixed rational enumeration. Keep the shifts inside the interval and use zero outside it.

Eligibility has positive time proportion in each sufficiently large interval. Convolve the indicator of the angular thickening for a smaller fixed radius with a smooth probability bump supported in a sufficiently small fixed fraction of $r_j$. The resulting function is bounded by the eligibility indicator and has a positive mean bounded away from zero. The bound for linear forms in the fixed prime logs gives a fixed inverse-power lower bound in $\|k\|_\infty$ for the nonzero frequencies. Fourier integration along the orbit makes the time average differ from the mean by $2^{-j}$ times a fixed power of $r_j^{-1}$. This tends to zero.

Let $\lambda_j$ be the push-forward of $g(t)\,dt$ by the displacement on the whole line. The signed crossing flux $J_j$ satisfies $\lambda_j-g\,dt=-J_j'$ and $\|J_j\|_\infty\ll c/L_j$. The identity follows by integrating a test function's derivative along each displacement. Let $K_j$ be a real even Schwartz kernel with Fourier transform equal to one for $|v|\le2L_j$, obtained by rescaling a fixed kernel, and put
$$
\mu_j=\tfrac12\bigl[\lambda_j+(g+J_j*K_j')\,dt\bigr].
$$
This is positive for small fixed $c$, since $\|K_j'\|_1=O(L_j)$. It retains at least half the moved mass and satisfies $\mu_j-g\,dt=-\tfrac12(J_j-J_j*K_j)'$.

On any interval $I$, the integral of $e^{ivt}$ against this last difference is $O(1/L_j)$ uniformly for $|v|\le2L_j$. Integration by parts gives the bound for the endpoint terms. For the other term, use the multiplier identity at $v$ and $|I\triangle(I+s)|\le2|s|$ to bound
$$
\bigl\|1_I e^{iv\cdot}-K_j*(1_I e^{iv\cdot})\bigr\|_1
\le 2\int |sK_j(s)|\,ds=O(1/L_j).
$$
Multiplication by $|v|\|J_j\|_\infty$ proves the estimate. After multiplying by $\rho$, integration by parts on each complete or partial dyadic interval gives Fourier and cumulative mass errors $O(1)$. Normalize the mass of each dyadic interval to $\int_{I_j}\rho$ exactly and concatenate. The normalization costs another $O(1)$ for bounded tests and keeps a positive three-clock fraction in each interval. The cumulative mass error remains $O(1)$.

For a cutoff $T$, the intervals beginning below $\sqrt T$ have combined mass $O(\sqrt T\log T)$. All later intervals have correction bandwidth at least $L$, and cost $O(L)$ in total Fourier error. The pure coefficients in $\rho g$ are $-(\log p_j)p_j^{-m/2}/(2\pi)$ at frequencies $\pm m\alpha_j$. The resonant term yields the asserted main term. For the nonresonant terms with $m\le C L$, integration by parts and the same logarithmic form bound cost a fixed power of $L$. Choose $C>1/\min_j\alpha_j$. The sum of coefficients with $m>C L$ is exponentially small in $L$, so their time integrals cost at most $T$ times this tail.

Finally partition the concatenated measure into successive strata of mass one and choose a point independently from each. The density is absolutely continuous because the displacement takes countably many values. The points are distinct almost surely, and the count differs from the cumulative measure by at most one. Hoeffding's bound and a union bound control all stratum prefixes and polylogarithmically many frequencies in a dyadic block $[X/2,X]$ with fluctuation $O(\sqrt X\log X)$ and summable failure probability. The two partial strata of an interval cost at most a constant. Event counts in the complete dyadic intervals concentrate with summable failures as well. This gives one realization with the stated properties at every sufficiently large cutoff. For $T\in[2^j,2^{j+1}]$ the preceding complete dyadic interval supplies a fixed fraction of the ordinates, with denominator bound at most $D(T)$ and radius $r_{j-1}/4\le r(T)$.

### A close-pair cap allows concentration on all three high prime axes {#ou-three-clock-sharp-comb-full-strip}

The preceding infinite spectrum can be strengthened to have $O(1)$ nodes in each interval of length $1/L$, while retaining sharp counting, the full signed low strip, and a positive lower limit of the three-clock hit fraction. The high three-point mean can then have $c_w\asymp w$ on all three prime axes. On axis $j$ take $k\log p_j>2L-B\log L$ with fixed $B$, and $T^{-1/2}\le w\le\min(1,\log p_j/3)$. The construction works at all sufficiently large real cutoffs.

Write $P_j=2\pi/\alpha_j$, $\lambda=1/8$ and choose the integer $K=64$. On each axis, a group starting at $s=qKP_j$ uses the integer $m=\lfloor\lambda P_j\rho(s)\rfloor$. Divide the group into $K$ blocks of length $P_j$. In block $\ell$ put $m$ equally spaced points with shift $\ell/K$,

$$
t=P_j\left(qK+\ell-1+\frac{h+\ell/K}{m}\right),
\quad \ell=1,\ldots,K,\quad h=0,\ldots,m-1 .
$$

Start each grid at a sufficiently large fixed height. Its count differs by at most one from the integral of its exact piecewise constant density $d_j=m/P_j$. Consecutive gaps within each grid through $T$ are bounded below by a constant times $1/L$. Distinct grids are disjoint, since no positive height can be a rational multiple of two of the periods $P_j$, whose ratios are irrational.

At an own-axis frequency $k\alpha_j$, sum over $h$ and then over $\ell$. The two root-of-unity sums give $Km$ for a complete group if $Km$ divides $k$, and zero otherwise. For groups starting above $\sqrt T$ we have $Km\alpha_j\ge4L-O(1)$. Hence only the earlier groups and the last partial group can contribute at the low own-axis frequencies. For a directional frequency $v=k\cdot\alpha$ off that axis, combine consecutive groups with the same $m$. There are $O(L)$ stretches. In each stretch the fixed within-group sum multiplies a geometric sum with denominator $1-e^{ivKP_j}$. The linear forms in the fixed prime logarithms give an inverse-polylogarithmic lower bound on the modulus of this denominator. Indeed $Kv-z\alpha_j$ is nonzero for each integer $z$, and the nearest relevant $z$ is polynomially bounded in $L$. Each grid's contribution off its own axis is therefore at most $L^{O(1)}$.

Let $\mu$ be the positive measure before stratified sampling in the preceding construction. Let $g_{\rm osc}$ be the signed prime-power density, with axis coefficients $-\alpha_j p_j^{-m/2}/(2\pi)$. Choose a sufficiently small fixed $\eta>0$ and add the intensity

$$
\eta\mu+\left((1-\eta)\rho-\sum_j d_j+(1-\eta)g_{\rm osc}\right)dt .
$$

A bounded initial adjustment suffices to make the density in parentheses nonnegative everywhere. At large heights use $d_j\le\lambda\rho$ and the uniform bound on $g_{\rm osc}$. The combined count is the desired main term plus $O(1)$ by the exact piecewise counts and the bounded primitive of $g_{\rm osc}$. The added measure has mass $O(1+L|I|)$ in any height interval $I$ through $T$, using the sharp count of $\mu$. Draw one point independently in each of its consecutive mass-one strata. Hoeffding's inequality over the finitely many prefixes and directional frequencies in each dyadic cutoff range gives uniform small errors on one realization. Its counts differ from the intensity by at most one, with a bounded local count on intervals of length $1/L$. Together with the grids this gives $O(N)$ ordered near-zero pairs.

The transform of $(1-\eta)\rho-\sum_jd_j$ is $O(L/|v|)$ by bounded variation. The prime-power resonance restores the remaining $1-\eta$ fraction of the signed main term, with nonresonant errors controlled by the logarithm bound and the geometric coefficient decay. The normalized low-strip errors from the grids and the sampling are smaller than any fixed inverse power of $L$ after summing the modes. The $\eta\mu$ component keeps a positive fraction of the simultaneous hits on the preceding complete height slab. Stratification preserves a positive portion of that mass in the sample, and the smaller radius used on that slab keeps those hits eligible through the next slab.

On axis $j$, consider the complete groups in $[T/\sqrt{p_j},T]$. The unrounded values of $m$ vary by at most $\lambda/2$, so one integer $m\asymp L$ occurs in a positive proportion of those groups. At the $\gg n/L$ high residual multiples of $Km$, they contribute coherently to the Fourier sum with amplitude $\gg N$. The other grids contribute only polynomial errors in $L$. The added density's prime-power resonance is at most $O_B(L^{B/2})$ there. The $\eta\mu$ part is bounded by its total mass, so a sufficiently small $\eta$ preserves the amplitude of order $N$. The Fourier sum has derivative bounded by $TN$, extending each peak to width comparable to $1/T$. The three-point kernel is at least a constant times $w$ in these windows, so each peak contributes $\gg wL$ and the average is $c_w\gg w$.

For the upper bound, majorize an interval of angular frequencies of radius $V\ge L$ by a Gaussian of the same width. Expansion of its integral against $S_T$ gives an upper bound of order $(V/N)\sum_{i,j}\exp(-V^2(t_i-t_j)^2/4)$, uniformly in the center of the interval. Around each ordinate, each gap bin of width $1/L$ contains a bounded number of neighbors. Summing the Gaussian over these bins bounds the double sum by $O(N)$. The disjoint prime-axis windows in $c_w$ occupy a broad interval of length $O(n)$, and their sinh kernels have supremum $O(w)$. Dividing their combined integral by the number of modes gives $c_w=O(w)$.

The periodic pair tube also has repeated offsets. Group the grid blocks in $[T/\sqrt{p_j},T]$ into ranges of length comparable to $h$. In each range a positive proportion of ordered group pairs have the same $m$. Matching their within-group indices gives differences exactly in $P_j\mathbb Z$. With weight $\exp(-|d|/h)$ and normalization by $N$, these pairs already contribute $\gg h$ whenever $h\to\infty$ and $h=o(T)$, even at zero tube width. An estimate for actual ζ zeros in the signed high-frequency comb requires arithmetic input beyond the short-gap pair cap.

### The high three-point criterion as a finite prime-window moment {#ou-three-clock-sharp-prime-window-moment}

Use the same inclusive cutoff $(0,T]$ and fix a prime axis with $a=\log p$. Retain the indices $R=\{1\le k\le n:ka>2L-A\log L\}$ of the three-point test. Under the imported critical-line theorem, the test at width $w=T^{-1/2}$ is equivalent to a finite weighted second moment of the prime counting discrepancy.

In the formulas below use angular frequency and put $J_T(s)=\int_0^T e^{ist}\,dt$. Let $F$ be the even cubic spline given for $r\ge0$ by $1-6r^2+6r^3$ on $[0,1/2]$, $2(1-r)^3$ on $[1/2,1]$, and zero for $r\ge1$. For $u>b>0$, define
$$
P_{T,b}(u)=
\int_{e^{u-b}}^{e^{u+b}}
\frac{F((\log x-u)/b)J_T(u-\log x)}{\sqrt{x}}\,d(\psi(x)-x),
\qquad
\psi(x)=\sum_{m\le x}\Lambda(m).
$$
The endpoint coefficients vanish. The atomic part is a finite sum over prime powers, and the continuous part is the same kernel integrated against $dx$.

For $T^{-1/2}\le b\le1$ and $u\ge L$, the sharp zero sum obeys
$$
A_T(u)=-\frac{P_{T,b}(u)}{2\pi}+O(L/b).
$$
To see this, convolve $1_{(0,T]}$ with $\phi_b(t)=b\phi(bt)$, where $\phi(t)=3\operatorname{sinc}^4(t/4)/(8\pi)$. The angular transform of $\phi$ is $F$. Multiply the convolution by $e^{iut}$ to make the test function $h$. Its transform is $F((r-u)/b)J_T(u-r)$, a compactly supported $C^2$ function. The Weil formula therefore applies. The support is positive, so only the positive prime frequencies contribute. The pole at $-i/2$ gives exactly the $dx$ integral after $x=e^r$. The pole at $i/2$ is $O(e^{-(u-b)/2}L)$ by $|J_T(s)|\le\min(T,2/|s|)$.

The archimedean integral is $O(L/u)$. Its slowly varying factor $\Re\psi_0(1/4+it/2)-\log\pi$, with $\psi_0$ the digamma function, is $O(\log(2+|t|))$ and its derivative is $O((1+|t|)^{-1})$. Multiplying it by the smoothed indicator gives total variation $O(L)$ by the decay of $\phi_b$ and the derivative formula $\phi_b(t)-\phi_b(t-T)$. Integration by parts gives the estimate. At each real ordinate the smoothing error is bounded by the sum of the two tails $O((1+b|t|)^{-3}+(1+b|t-T|)^{-3})$. The unit-interval zero count sums these tails to $O(L/b)$, including the full discrepancy at an ordinate equal to $T$. [Weil explicit formula](lean:D5/S3/Weil/ZetaExplicit/Main.EF_lit_zetaZeroConfig) · [Sinc kernel and sharp counting](appendix-c.md)

Define
$$
V_{w,b}=\frac{1}{4\pi^2 |R|N}
\sum_{k\in R}\int_{-w}^w K_w(x)|P_{T,b}(ka+x)|^2\,dx,
$$
using the exact positive three-point kernel $K_w$. The weighted triangle inequality and $\int K_w=4\sinh^2w$ give
$$
\bigl|\sqrt{c_w}-\sqrt{V_{w,b}}\bigr|
\ll \frac{wL}{b\sqrt N}.
$$
Its squared error divided by $wL/D$ is $O(wD/(b^2T))$. At $b=w=T^{-1/2}$ this tends to zero. Changing variables $x=z/\sqrt T$ in the positive kernel shows that $c_w=o(wL/D)$ at that width is equivalent to
$$
\sum_{k\in R}\int_{-1}^1(1-|z|)
 |P_{T,T^{-1/2}}(ka+z/\sqrt T)|^2\,dz
   =o(|R|N\sqrt T\,L/D).
$$
This inequality for the finite prime-power discrepancy remains open. Establishing it on one of the three axes suffices for the shrinking simultaneous-hit conclusion.

### A narrower observation window reduces the sufficient moment order {#ou-three-clock-narrow-window-moment}

Keep the inclusive cutoff $(0,T]$ and the same residual prime powers $X_k=p^k$. Set $w=T^{-\alpha}$ and $b=T^{-\sigma}$ with $0<\alpha,\sigma<1$. In the [three-reading estimate](#ou-three-clock-montgomery-three-point), the kernel lower bound on $[-w/2,w/2]$ holds for every $0<w\le1$. The reproduction tail $\sqrt D(1+Tw)^{(1-J)/2}$ tends to zero at the chosen width for fixed $J\ge2$. Thus the same $c_w=o(wL/D)$ criterion suffices. The [sharp Weil transfer](#ou-three-clock-sharp-prime-window-moment) extends to $T^{-1}\le b\le1$. Its endpoint tails sum to $O(b^{-1}[\log(3+T)+\log(2+1/b)])$, and the gamma variation is $O(\log(2+T+b^{-1}))$. The remote part of the derivative integral is $O(Tb^{-3}/(T+b^{-1})^4)=O(1)$. The squared transfer error relative to $wL/D$ is then $O(DT^{2\sigma-1-\alpha})$.

Write $E_s(x)=\psi(xe^{s/T})-\psi(x)-x(e^{s/T}-1)$ and $B=Tb$. For $r>2$, suppose the mean over the residual $k$ of the normalized global moments

$$
M_k(s)=X_k^{-1-r/2}\int_{X_k/2}^{2X_k}|E_s(x)|^r\,dx
$$

is $O(T^\eta [(1+|s|)/T]^{r/2}L^C)$ uniformly for $|s|\le B$, with fixed $\eta\ge0$ and $C$. For $u=k\log p+wz$, put $Q_u(s)=e^{-u/2}E_s(e^u)$. Change variables $x=X_k e^{wz}$. The triangular average of $|Q_u(s)|^2$ is bounded by $O((wX_k^2)^{-1}\int_{X_ke^{-w}}^{X_ke^w}|E_s(x)|^2\,dx)$. Hölder bounds this by $O(w^{-2/r}M_k(s)^{2/r})$. Concavity of the power $2/r$ permits the global moment hypothesis averaged over $k$.

In the Stieltjes formula for $P_{T,b}(u)$ the weight on $dQ_u(s)$ is $T e^{-s/(2T)}F(s/B)g(s)$, where $g(s)=\int_0^1e^{-isy}\,dy$. Its endpoints vanish. After removing the factor $T$, its derivative is $O((1+|s|)^{-1})$ by integration by parts for $g$ and $g'$. Cauchy–Schwarz bounds $|P_{T,b}(u)|^2$ by

$$
O\left(T^2\log(2+B)\int_{-B}^{B}\frac{|Q_u(s)|^2}{1+|s|}\,ds\right).
$$

The mean in $k,z$ with triangular weights is therefore $O(T^{2-\sigma+(2\alpha+2\eta)/r}L^{C+1})$. Since $K_w(wz)\asymp w(1-|z|)$, the required mean is $o(NL/(wD))$. Both the prime moment and transfer error have power savings if

$$
1-\alpha+\frac{2\alpha+2\eta}{r}<\sigma<\frac{1+\alpha}{2}.
$$

For $r=4$, $w=T^{-3/4}$ and $b=T^{-4/5}$, any $\eta<7/20$ suffices. The prime transform saves $T^{-7/40+\eta/2}$ and the squared transfer error has power $-3/20$. With $\eta=0$, each fixed $r>2$ admits $\alpha$ in $(r/(3r-4),1)$ and then an admissible $\sigma$. The required global moment still covers the full proportional range on the actual prime progression. Near the largest $k$, a step of size $X_k/T$ exceeds every fixed upper power $X_k^{1-\delta}$. The additive result of Montgomery and Soundararajan requires uniform prime-tuple estimates and has range $H\le N^{1/r}$ for an even moment of order $r$. Chan transfers assumed asymptotics in fixed power ranges. The actual prime estimate here remains open. [Montgomery and Soundararajan, Theorem 3](https://arxiv.org/abs/math/0409258) · [Chan, Theorem 1.1](https://arxiv.org/abs/math/0409530)

The [distinct unit-mass spectrum below](#ou-three-clock-infinite-small-alpha-obstruction) also obstructs inference at these narrower widths. At its dyadic cutoffs, put $\lambda=(L/D)^{1/4}$. On each axis, $\gg n/L$ good harmonics retain amplitude $\gg \lambda N$ within distance $c\lambda/T$. The lower bound $K_w\ge2w$ on the central half-window gives $c_w\gg w\lambda^2\min(Tw,\lambda)$. For every fixed $\alpha<1$ and $w=T^{-\alpha}$ this is $\gg w(L/D)^{3/4}$.

**A finite condition on the actual zero differences.** Use $w=T^{-3/4}$, $b=T^{-4/5}$ and $B=T^{1/5}$. For $s\in[0,B]$ put $\delta=s/T$, $h=\log 2$, $a_s(\gamma)=(e^{(1/2+i\gamma)\delta}-1)/(1/2+i\gamma)$ and $S_{Y,s}(u)=\sum_{|\gamma|\le Y}a_s(\gamma)e^{i\gamma u}$. The auxiliary sum includes both signs and multiplicities. Set

$$
H_0(v)=e^{3v}1_{[-h,h]}(v),\qquad H_s(v)=H_0(v)+e^{\delta}e^{3v}1_{[-h-\delta,h-\delta]}(v).
$$

The right-continuous prime increment satisfies $Q_u(-s)=-e^{-\delta/2}Q_{u-\delta}(s)$, including at prime powers. The change of variable $y=v-\delta$ therefore makes $M_k(s)+M_k(-s)$ exactly the integral of $|Q_{k\log p+v}(s)|^4$ against $H_s(v)\,dv$. At continuity points von Mangoldt's formula gives $Q_u(s)=-S_{\infty,s}(u)+O(\delta e^{-5u/2})$ on these windows. Define

$$
F_Y(s)=\frac{1}{|R|}\sum_{k\in R}\int_{\mathbb R}H_s(v)|S_{Y,s}(k\log p+v)|^4\,dv,\qquad
I_{T,Y}=\frac{T^2}{B}\int_0^B\frac{F_Y(s)}{(1+s)^2}\,ds.
$$

In the convention $\widehat H(\Delta)=\int H(v)e^{iv\Delta}\,dv$, one has $\widehat H_s(\Delta)=(1+e^{-(2+i\Delta)\delta})\widehat H_0(\Delta)$ and $|\widehat H_s(\Delta)|\ll(1+|\Delta|)^{-1}$ uniformly in $s$. Expand the fourth power on a dyadic ordinate shell $U<|\gamma|\le 2U$. There are $O((U\log(2U))^3)$ choices of the first three ordinates. For each triple, partition the possible $\Delta=\gamma_1+\gamma_2-\gamma_3-\gamma_4$ into unit intervals. Each admits $O(\log(2U))$ fourth ordinates, and the Fourier weights sum over the $O(U)$ intervals to $O(\log(2U))$. Since $|a_s(\gamma)|\ll U^{-1}$ there, the shell's fourth-power integral is $O(U^{-1}\log^5(2U))$. The same estimate applies to partial shells. Minkowski over shells bounds the full tail above $Y$ in the weighted fourth norm. The explicit formula identifies the limit almost everywhere on the indicated intervals, and the trivial-zero term has weighted fourth norm $o(1)$ since $k\log p>2L-A\log L$.

Cauchy–Schwarz in $s$, the localized moment estimate above, and the Weil transfer give

$$
\frac{c_w}{wL/D}\ll \frac DL T^{-7/40}
\sqrt{I_{T,Y}+T^{9/5}(\log(2Y))^5/Y+1}+D T^{-3/20}.
$$

Thus $I_{T,T^{3/2}}=O(T^\eta L^C)$ for some $\eta<7/20$ suffices for the one-axis condition. The observation uses the inclusive cutoff $(0,T]$. The auxiliary cutoff $Y$ only controls the explicit-formula tail.

**Small prime jumps in the global sinc weight.** With the former weight $H(v)=C\operatorname{sinc}^2(dv/2)$, $0<d<\min(1,\pi/\log p)$, the same definition gives $I^{\mathrm{sinc}}_{T,T^{3/2}}\gg T^{4/5}/|R|$ under the critical-line input. Indeed, on $\log r-\delta<u<\log r$ for $r=2,3$, the prime increment is $\log r$ for small $\delta$, while its main term and the trivial-zero remainder are $O(\delta)$. Hence $|S_{\infty,s}(u)|\gg1$ there. For each $k$, the two numerator sine phases at $v=\log r-k\log p$ differ by the fixed amount $d\log(3/2)/2\in(0,\pi)$. One sine is uniformly bounded away from zero throughout its interval when $T$ is large. For $K\le k\le2K$ with $K=\lceil3L/\log p\rceil$ these intervals therefore contribute $\gg\delta/L^2$ per center. All these indices lie in $R$ for large $T$. Integrating $1\le s\le B$ gives $I^{\mathrm{sinc}}_{T,\infty}\gg (T/B)\log B/(L|R|)\gg T^{4/5}/|R|$. The sinc shell bound has one fewer logarithm since its Fourier transform is compactly supported. The tail's fourth power after averaging in $s$ is $O(T^{3/10}L^4)$ at $Y=T^{3/2}$, so the reverse triangle inequality transfers the lower bound to that finite cutoff. [Von Mangoldt formula](appendix-c.md)

**The separated signed sum.** In the finite expansion of $F_Y$ let $(\xi_1,\xi_2,\xi_3,\xi_4)=(\gamma_1,\gamma_2,-\gamma_3,-\gamma_4)$ and $\Delta=\sum_j\xi_j$. The weights include $\widehat H_s(\Delta)|R|^{-1}\sum_{k\in R}e^{ik\log p\,\Delta}$. At $Y=T^{3/2}$ all terms with some $|\xi_i+\xi_j|\le W$ contribute in absolute value $O((W+1)L^5)$ to $I_{T,Y}$. To see this, bound $|a_s(\xi)|$ by a constant times $b_\delta(\xi)=\min(\delta,(1+|\xi|)^{-1})$. In any fixed-length pair-sum interval each fixed ordinate has $O(\log(2Y))$ partners. The inequality $2ab\le a^2+b^2$ and the unit-interval zero counts give total pair weight $O(\delta\log(2Y)\log(2+1/\delta))$. Bin the small pair sum in $O(W+1)$ unit intervals and $\Delta$ in unit intervals through $4Y$. Each choice forces the other pair sum into an interval of length two. Multiply the pair bounds and sum the harmonic Fourier weights in the $\Delta$ bins, then integrate in $s$ with the weight above. For $W=T^{7/20-\nu}$ and any fixed $0<\nu<7/20$, this leaves the tuples with all six signed pair sums exceeding $W$ as the outstanding signed estimate.

A positive part of the signed sum already exceeds the target scale. For $1\le s\le B$ put $U=T/s$ and $V=1+\max_{k\in R}k\log p\asymp |R|$. There are $\asymp U^2L^2$ ordered sums of two positive ordinates in $[U/4,U/2]$. Divide them into $O(UV)$ bins of width $1/(8V)$. Cauchy–Schwarz on bin counts gives $\gg U^3L^4/V$ within-bin quadruples. Any selected quartet with a small cross difference has one ordinate within $W$ of another and the fourth constrained to a unit interval by same-bin matching. There are only $O(U^2(W+1)L^4)$ such quartets over all four cross differences, a negligible fraction since $(W+1)V=o(U)$. The two same-sign sums already exceed $W$.

For each remaining quartet, the four coefficients have product modulus $\gg U^{-4}$ and product argument in $[-1,1]$ by $a_s(\gamma)=\int_0^{1/U}e^{t/2+i\gamma t}dt$. At each tested center and each $v$ in the support of $H_s$, the argument added by $e^{i(k\log p+v)\Delta}$ is at most $1/8$ in absolute value. Since $H_s$ is nonnegative with mass bounded below, the real part of the integrated summand is $\gg U^{-4}$. The selected set also contains the conjugate of each term by switching the two pairs. Their signed contribution after integrating in $s$ is therefore $\gg T^{4/5}L^5/|R|$. The target estimate requires cancellation against terms from outside this subset.

**A centered prime correlation at the original windows.** With $X=p^k$, $q=e^{s/T}$ and $c(m)=\Lambda(m)-1$, define $D_s(x)=\sum_{x<m\le qx}c(m)$. The centered prime increment is exactly $D_s(x)+\{x\}-\{qx\}$. For each ordered quadruple, including repeated integers, let $m_-,m_+$ be its least and largest entries. On an interval $[l,u]$ the length where all four entries belong to $(x,qx]$ is $K(l,u;q;m)=[\min(u,m_-)-\max(l,m_+/q)]_+$. Thus the exact arithmetic form of the weighted fourth moment is

$$
A_T=\frac{T^2}{B|R|}\sum_{k\in R}\int_0^B\frac{X^{-3}}{(1+s)^2}
\sum_{m_1,m_2,m_3,m_4}\prod_i c(m_i)
\left[K(X/2,2X;q;m)+qK(X/(2q),2X/q;q;m)\right]ds.
$$

Indeed changing variables $x=Xe^v$ in the two exact windows cancels the remaining powers of $x$. The bounded fractional-part correction has fourth norm $O(T^{-11/20}L^{A/2})$ because the support has $x\gg T^2L^{-A}$ and total weighted measure is $O(T^2/B)$. Minkowski and the previous explicit-formula tail therefore give $|I_{T,T^{3/2}}^{1/4}-A_T^{1/4}|\ll T^{3/40}L^{5/4}+o(1)$. An upper bound with some power strictly below $7/20$ for either moment is equivalent to the existence of such a bound for the other. [Exact overlap replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/prime-four-zero-arithmetic-overlap.py)

**Removing the short integer differences.** All tuples with some $|m_i-m_j|\le H$ have combined signed contribution $O((H+1)^2L^C)$ to $A_T$, for $H\ge0$. Put $\delta=s/T$, $h=\delta X$, and work on either $x$ interval in the formula. For $h\ge1$ the same local explicit formula gives $\int |D_s(x)|^2dx\ll X^2\delta\log^2(2+1/\delta)$. To see this directly, integrate the squared auxiliary zero sum against a compact smooth majorant on the logarithmic window. Its Fourier decay and the unit-interval zero count give $O(\log(2+|\gamma|))$ for the sum of absolute Fourier weights over the partner of any one ordinate. The inequality $2ab\le a^2+b^2$ then bounds the integral by a constant times $\sum_\gamma\min(\delta,(1+|\gamma|)^{-1})^2\log(2+|\gamma|)\ll\delta\log^2(2+1/\delta)$. Fatou and the half-density change of variables give the factor $X^2$. The rounding error adds $O(X)$ and is absorbed for $h\ge1$.

Use inclusion-exclusion over the six pair constraints. For any nonempty set of constraints, sum separately over the connected components of its graph on four labeled slots. An isolated vertex contributes the signed $D_s(x)$. For a connected component of size $r\ge2$, the absolute sum is $O(hD^{r-1}Z^r)$ with $D=\min(H+1,C_0h)$ and $Z=\log(2X)$, by choosing integers along a spanning tree. Thus the four possible component sizes $2+1+1$, $2+2$, $3+1$ and $4$ give $O(hDZ^2D_s(x)^2)$, $O(h^2D^2Z^4)$, $O(hD^2Z^3|D_s(x)|)$ and $O(hD^3Z^4)$ respectively. The second moment and Cauchy–Schwarz, with $D\le C_0h$, bound each integrated term after division by $X^3$ by $O((H+1)^2\delta^2(Z+\log(2+1/\delta))^4)$. For $h<1$, only boundedly many integers occur at any $x$, and the $x$ interval for any one integer has length $O(\delta X)$. The entire contribution is then $O(\delta Z^4/X)$ after normalization. Integrating in $s$ with the displayed weight gives the claimed bound, since $\log X$ is polylogarithmic in $T$ and $X>T^2 L^{-A}$.

In particular $H=0$ removes all repeated integer indices. With $H=\lfloor T^{7/40-\nu}\rfloor$ for $0<\nu<7/40$, it suffices to bound the signed sum over four distinct integers with all six pair gaps exceeding $H$ at a power strictly below $7/20$. The overlap lengths and the original observation cutoff are retained in this remaining estimate.

**Larger cluster cutoffs.** The contribution with three positions of span at most $D_3$, or all four of span at most $D_4$, can be removed along with the pair cutoff. A constraint graph with a three-slot component and a signed singleton contributes at most $O((D_3+1)^2\delta^{3/2}X^{-1/2}(Z+\log(2+1/\delta))^4)$ before step averaging. A connected four-slot graph with edge bounds at most $D_4+D_3+H$ contributes $O((D_4+D_3+H+1)^3\delta Z^4/X)$. Both follow from the same spanning tree count before using $h\ge1$ to simplify powers. Averaging the first gives the factor $T^{1/2}/(\sqrt{B X})\ll T^{-3/5}L^C$, and averaging the second gives $T/(BX)\ll T^{-6/5}L^C$ with a logarithm from the step integral. Inclusion-exclusion over pairs, triples and the four-slot span uses these same component types. Thus $D_3=T^{19/40-\nu}$ and $D_4=T^{31/60-\nu}$ are also admissible removals at a power strictly below $7/20$.

**The integrated endpoint kernel.** The overlap weight depends only on the smallest and largest integers $n,m$. Put $J_B(y)=[(1+y)^{-1}-(1+B)^{-1}]_+$ for $y\ge0$. Integrating $K+qK$ in $s$ against $(1+s)^{-2}$ gives exactly

$$
\int_{X/2}^{\min(2X,n)} J_B(T\log(m/x))\,dx+\int_{\max(X/2,m)}^{2X}J_B(T\log(x/n))\,dx,
$$

where empty intervals contribute zero. In the first window the lower step is $T\log(m/x)$ with $x\le n$. Rescaling the shifted window by $q$ makes its lower step $T\log(x/n)$ with $x\ge m$. For endpoints in a fixed interior subinterval and $s_0=T\log(m/n)\le B$, the exact kernel is $T^{-1}\int_{s_0}^B(m e^{-y/T}+n e^{y/T})J_B(y)\,dy$. The interior kernel therefore vanishes quadratically as $s_0$ approaches $B$. This gives an explicit signed sum over the extreme integers and the two intervening integers, with no step integration left in the coefficient.

**Additive variance for the two constrained pairs.** The signed $2+2$ term is $P_H(x)^2$, where $P_H(x)=\sum_{n,m\in(x,qx],\,|m-n|\le H}c(n)c(m)$. The additive variance bound needed for this term follows from the explicit formula under the same critical-line input. For $1\le u\le X/4$, split the zero terms of $\psi(x+u)-\psi(x)-u$ at $V=X/u$. The low terms are integrals of $(x+t)^{-1/2+i\gamma}$ for $0\le t\le u$. At fixed $t$, the measure $dx/(x+t)$ becomes the logarithmic measure, so a compact smooth majorant and unit-interval counts bound the squared sum by $O(V\log^2(2V))$. Minkowski gives the contribution $O(u^2 V\log^2(2V))$. For high terms estimate the two endpoints separately. In logarithmic coordinates their second moments are bounded by $O(X^2\sum_{|\gamma|>V}\log(2+|\gamma|)/(1+|\gamma|)^2)=O(X^2V^{-1}\log^2(2V))$. Thus the additive variance over a fixed-ratio window is $O(Xu\log^2 X)$. Finite symmetric cutoffs and Fatou give the estimate for the actual increments.

For integer $H$ with $H+1\le X/8$ let $U_H(n)=\sum_{|m-n|\le H}c(m)$. The additive increment of length $2H+1$ is exactly $U_H(n)$ on the unit cell $[n-H-1,n-H)$, so $\sum_n U_H(n)^2\ll X(H+1)Z^2$ in the relevant fixed-ratio range, $Z=\log(2X)$. With $h=\delta X\ge1$, the sum $\sum_{n\in(x,qx]}c(n)U_H(n)$ differs from $P_H(x)$ only through endpoints, by $O((H+1)^2Z^2)$. Cauchy–Schwarz and the $O(h)$ measure of $x$ covering each $n$ give

$$
\int |P_H(x)|^2dx\ll X h^2(H+1)Z^4+X(H+1)^4Z^4.
$$

After the original step weighting, the two terms are $O((H+1)L^C)$ and $O((H+1)^4T^{-11/5}L^C)$ for $B=T^{1/5}$. A single pair also contributes $O((H+1)L^C)$. The previously estimated triple and four-slot components cover all remaining intersections. Thus the arithmetic pair cutoff may be increased to $H=T^{7/20-\nu}$ at the original bandwidth.

**An auxiliary bandwidth at the logarithmic boundary.** Retain the same observed $w=T^{-3/4}$, the inclusive observation cutoff and the same rational-phase event. Write $D=L^\kappa$ and choose a fixed $K>\kappa/2$. Take the auxiliary spline bandwidth $b=T^{-7/8}L^K$ and $B=Tb$. With this choice the same Stieltjes and three-point comparison gives

$$
\frac{c_w}{wL/D}\ll \frac{D}{L} T^{-3/8}B\sqrt{W_T}+\frac{D T^{1/4}}{B^2},
$$

where $W_T$ is the true fourth moment in the two exact windows with the averaging weight $T^2/[B(1+s)^2]$. The transform estimate before normalization is $O(TB w^{-1/2}L\sqrt{W_T})$, and the squared sharp-cutoff error is $O(wD/(b^2T))$. Hence the last term tends to zero, and $W_T=O(T^\eta L^C)$ with any fixed $\eta<1/2$ suffices. At $Y=T^{3/2}$ the symmetric auxiliary tail has fourth power $O(T^2\log^5(2Y)/(BY))=O(T^{3/8}L^{5-K})$. Centering contributes $O(T^2/(BX_*^2))$ for $X_* = \min_{k\in R}p^k>T^2L^{-A}$. Both fit the strict $1/2$ threshold. Thus the same criterion may use the finite zero sum or the centered arithmetic overlap at this auxiliary bandwidth.

In the arithmetic reduction the disjoint-pair endpoint term now costs $T^{-17/8}$ times $(H+1)^4$ and logarithms. The three-plus-one term costs $T^{-9/16}$ times $(H+D_3+1)^2$ and the four-slot term costs $T^{-9/8}$ times $(H+D_3+D_4+1)^3$, up to logarithms. Consequently one can remove pair gaps through $T^{1/2-\nu}$, triple spans through $T^{17/32-\nu}$, and total spans through $T^{13/24-\nu}$ for fixed sufficiently small $\nu>0$. The remaining requirement is a signed bound below power $1/2$ for the exact overlap of the separated centered prime tuples.

**Larger cluster cutoffs from additive variance.** For an integer block $J$ of length $M$, let $U_J(a)$ be the maximum absolute centered sum over subintervals of $a+J$. If $a$ ranges over a fixed-ratio window about $X$ and $J$ lies within $o(X)$ of zero, then $\sum_a U_J(a)^2\ll XM\log^2(2M)Z^2$. To see this, pad $J$ to the next dyadic length. Each subinterval is the difference of two prefixes, each made of at most $O(\log(2M))$ disjoint dyadic blocks. Cauchy–Schwarz followed by the additive variance for every translated block proves the bound, since the block lengths sum to at most $2M$ at each level.

Expand the union of the close pair, triple and total-span events by inclusion–exclusion. Each intersection imposes upper bounds on pair gaps. Repeated constraints on an edge use the least bound. For a connected triple with an isolated slot, choose labels $a,b,c$ with edges $ab,ac$, and write $d=\max(H,D_3)$. At fixed $a,b,x$ the allowed $c$ form an interval inside $a+[-d,d]$. The signed triple sum $P(x)$ therefore satisfies $|P(x)|\ll (d+1)Z^2\sum_{a\in(x,qx]}U_{[-d,d]}(a)$. For $h=\delta X\ge1$, each $a$ lies in the window for a set of $x$ of measure $O(h)$ and the window contains $O(h)$ integers. The maximal variance gives $\int |P|^2\ll X h^2(d+1)^3Z^C$. Pair this in $L^2$ with the signed singleton, whose squared norm is $O(Xh\log^2(2+1/\delta))$. After normalization by $X^3$, the bound is $(d+1)^{3/2}\delta^{3/2}X^{-1/2}$ times logarithms.

For a connected four-slot graph, set $D_0=\max(H,D_3,D_4)$ and fix two labelled positions $a,b$. Every other position and $b$ lies within $3D_0$ of $a$. In the remaining two offsets, constraints to $a,b$ and $(x,qx]$ only clip the two coordinate intervals. The possible edge between the free positions imposes a diagonal band $|u-v|\le d_{uv}$. Tile the band inside a dyadic square of side $N=O(D_0+1)$ by recursively splitting squares that meet its boundary. There are $O(N/m)$ mixed squares at each side length $m$, since their centers are within $O(m)$ of the two boundary diagonals. Thus the accepted squares have total side length $O(N\log(2N))$, including the unit squares where lattice membership is decided. If the edge is absent, use the whole square.

In an accepted square $I\times J$, clipping leaves independent subintervals. Their signed product is bounded by $U_I(a)U_J(a)$. Sum over the $O(D_0+1)$ possible values of $b$, bound $|c(a)c(b)|$ by $O(Z^2)$, and integrate in $x$ using the $O(h)$ coverage of $a$. The maximal variance and Cauchy–Schwarz give $\sum_a U_I(a)U_J(a)\ll X|I|\log^2(2|I|)Z^2$, with $|I|=|J|$. Summing the side lengths and dividing by $X^3$ bounds the connected term by $(D_0+1)^2\delta X^{-1}$ times logarithms.

After the exact step averaging at $B=T^{1/8}L^K$, the triple term costs $(H+D_3+1)^{3/2}T^{-9/16}$ and the four-slot term costs $(D_0+1)^2T^{-9/8}$, up to logarithms. Indeed, the respective step factors are $T^{1/2}/\sqrt{BX_*}$ and $T/(BX_*)$ up to logarithms. The pair-only estimates and the direct $h<1$ bound apply to the other intersections. Together these estimates exclude pair gaps through $T^{1/2-\nu}$, triple spans through $T^{17/24-\nu}$ and total spans through $T^{13/16-\nu}$ at a fixed power below $1/2$. The exact signed covariance of the remaining tuples is open.

**Subtracting a diameter term.** An endpoint coefficient $F_X(m-n)$ costs only polylogarithmically in the same signed integrated kernel if $|F_X(0)|$, the initial discrete slope and the total variation of that slope on the tested diameters are polylogarithmic. Indeed, writing $I=(x,qx]\cap\mathbb Z$, each ramp satisfies

$$
\sum_{n<m\in I}c(n)c(m)(m-n-r)_+
=\sum_{j\in\mathbb Z}\left(\sum_{n\in I,\ n\le j}c(n)\right)
\left(\sum_{m\in I,\ m>j+r}c(m)\right)\qquad(r\in\mathbb Z_{\ge0}).
$$

For $h\ge1$ there are $O(h)$ active cuts and both factors are bounded by the maximal centered increment in the block of length $O(h)$ starting at $\lfloor x\rfloor+1$. Integrating its square by the translated maximal variance bounds the ramp by $Xh^2$ times logarithms before division by $X^3$. The constant coefficient is bounded by the same estimate, using the whole squared sum and its diagonal. Each $F_X$ expands as its initial constant, its initial slope times $d$, and the ramps $(d-r)_+$ with coefficients equal to its discrete second differences. These estimates give $O(\delta^2L^C)$ on either window. For $h<1$ the same direct counting bound gives $O(\delta X^{-1}L^C)$. The exact step average is polylogarithmic. This estimate applies to the two-point sum over endpoints. It permits subtraction of such an $F_X(m-n)$ from an already grouped endpoint coefficient. Grouping four distinct labeled indices by their endpoints $n,m$ introduces the factor $24\sum c(u)c(v)$, summed over $n<u<v<m$ satisfying the separation restrictions. For a diameter term subtracted from the four-point kernel before grouping, the endpoint estimate with this interior factor remains open.

### The restricted Montgomery band also permits high prime-axis concentration {#ou-three-clock-infinite-small-alpha-obstruction}

With the critical-line input and the classical Montgomery theorem, one can construct a single increasing sequence of distinct unit-mass ordinates that retains sharp counting, the full signed low directional strip, and the qualitative Montgomery formula on every fixed compact subset of $|v|/L<1$. At every sufficiently large dyadic cutoff its three high prime-axis means satisfy $c_w\gg w(L/D)^{3/4}$ for $T^{-1/2}\le w\le1$, simultaneously. These means exceed the scale $wL/D$ by an unbounded factor. The construction tests which estimates suffice for the high three-point criterion. The problem of estimating that criterion for the actual zeros remains open.

**One weighted measure at all cutoffs.** On $I_r=(X,2X]$, $X=2^r$, put $L_r=\log X$, $D_r=L_r^{1/(1-2\epsilon)}$, $\eta_r=(L_r/D_r)^{1/4}$, and $M_r=N_\zeta(2X)-N_\zeta(X)$. Retain the actual zero measure on this interval with coefficient $1-3\eta_r$. Add three lattices with coefficient $\eta_r$ each and mass $M_r$ each. For prime $p_j$ and $a_j=\log p_j$ the lattice spacing is $\Delta=2\pi/b$, with $b=a_j\lceil16L_r/a_j\rceil$. Take the nodes $X+(m+\theta)\Delta$ in the complete cells of the slab, with one common shift $0<\theta<1$ per lattice. Give them weights proportional to $\Delta(\rho+g)$ at their heights, where $\rho$ is the smooth density and
$$
g(t)=-\frac1\pi\sum_j a_j\sum_{m\ge1}p_j^{-m/2}\cos(ma_jt).
$$
Start this replacement above a fixed height so the weights are positive. Rectangular sums of $\rho$ differ from its integral on any initial part of the slab by $O(1)$, by monotonicity. For $g$, sum the geometric series up through $ma_j\le4L_r$, where the denominators are comparable to $\Delta ma_j$, and use absolute decay on the rest. The mass before normalization differs from the smooth slab mass by $O(1)$. Normalization multiplies by $1+O(X^{-1})$ and costs $O(L_r)$ on a prefix. Each complete slab still has mass $M_r$, so the sharp count is $M(t)+O(\log(2+t))$. Each lattice has $O(1)$ mass in intervals of length $2/L$ through $T$. The pure zero part has $O(N)$ close pairs by Montgomery, and the pair sums with a lattice factor have the same bound by the interval estimate.

**Restricted pair form.** Normalize squared Fourier norms at cutoff $T$ by $N=N_\zeta(T)$ and use weight $e^{-2|u-v|}$. Fix $0<a<1$ and $\max(a,3/4)<\beta<1$, and take $|v|\le aL$. Slabs starting below $T^\beta$ have total mass $O(T^\beta L)$. Since every unit interval has mass $O(L)$, the absolute row sum for the pair kernel $4/(4+d^2)$ is $O(L)$. The early difference therefore has squared norm $O(T^{\beta-1}L)$. For every late slab, including a last partial slab, subtract the two actual prefix sums. Montgomery at those heights bounds their norm by a constant times
$$
\sqrt{XL_r/N}\sqrt{Le^{-2|v|}+1},
$$
because $|v|/\log X\le a/\beta<1$. The same bound holds for each late lattice. On $|u|\le L$ its smooth amplitude is $O(\min(XL_r,L_r/|u|))$. The mass of its squared amplitude on $|u|\le1$ after normalization is $O(XL_r^2/N)$, and convolution on that range contributes the factor $O(e^{-2|v|})$. On $1\le|u|\le L$ the normalized smooth amplitude squared is $O(L_r^2/N)$. Each signed mode, with $ma_j\le4L_r$, has an amplitude bounded by a constant times $\min(X,|u\pm ma_j|^{-1})$. Its squared integral is $O(X)$ before normalization, and the absolute sum of the signed coefficients is finite. The signed tail contributes $O(1)$ to the amplitude. On a unit frequency interval centered at $z$ the integral of the normalized squared amplitude is at most $e$ times the exponential form at $z$, hence $O(XL_r^2/N)$ by the pair row bound. Summing these intervals outside $|u|\le L$ introduces $O(e^{-2(1-a)L})$. These estimates prove the displayed norm bound. The sum of $\sqrt{XL_r/N}$ over dyadic slabs is bounded, and the supremum of $\eta_r$ on the late slabs tends to zero. The difference from the actual prefix thus has norm $o(1)\sqrt{Le^{-2|v|}+1}$. Squaring transfers the restricted formula $Le^{-2|v|}(1+o(1))+|v|/L+o(1)$ uniformly on each such band.

**Signed directional sums and the high centers.** For $0<v=k\cdot a\le L$, use the sharp Landau formula at any earlier cutoff $Y\le T$. It applies with independent arguments $x=e^v>1$ and $Y\ge2$, includes an ordinate at $Y$, and after RH division by $\sqrt{x}$ has error $O(\sqrt T L^C)$ over the polynomial-size box. Only the nearest prime power $q$ remains in its main term. For $q\le L^K$ and $q\ne e^v$, the fixed-logarithm bound with the extra integer $q$ gives $|v-\log q|\ge\exp(-O_K((\log L)^2))$, uniformly in the box. For $q>L^K$, the normalized retained term is $O(TL^{1-K/2})$, since $q$ is comparable to $e^v$. Taking $K$ arbitrarily large gives a summed error smaller than $T$ times every fixed negative power of $L$, uniformly in the earlier cutoff. Exact resonance gives $-Y a_j p_j^{-|k_j|/2}/(2\pi)$ on the pure axis. The same main term per unit height occurs in the late lattice sums by geometric summation, with polynomial errors for nonresonant frequencies. Discarding heights $O(T^{3/4})$ costs $O(T^{3/4}L)$ in amplitude. Summing the late slab differences preserves the signed moments after dividing by $N$. [Sharp Landau formula](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

Choose shifts sequentially, one slab at a time. At cutoff $2X$, a harmonic $v=lb$ on axis $j$ receives amplitude $M_r e^{ivX}e^{2\pi i l\theta}$ from its own lattice. Conditional on the other two shifts the remaining amplitude is fixed. A disk of radius $d\eta_rM_r$ intersects the circle of radius $\eta_r M_r$ in angular proportion $O(d)$, uniformly in the disk's center. Thus for small fixed $d$, averaging and a union bound yield a single triple of shifts with at least half the relevant harmonics on each axis having amplitude $\ge d\eta_rM_r$. Each axis has $\gg n/L$ tested harmonics at this cutoff. Later slabs do not affect this choice or the associated amplitudes.

**Integer sampling.** Within a slab order the atomic labels by height, with separate labels for repeated actual occurrences, and represent them by consecutive intervals in the mass coordinate. In each block of integer mass $q=\lceil\eta_r^{-1/2}\rceil$ and the last shorter integer block, choose a separate uniform offset on a shifted integer grid. Keep one occurrence at each sampled mass-coordinate point. Counts of complete blocks are exact and a prefix changes by at most one. For a complete block let $\xi_b$ be its centered signed sampling error. The sum of $\mathbb E\|\xi_b\|_{\rm TV}^2$ over a slab is $O((\eta_r q+q^{-1})M_r+1)$. Each full actual label has mass $1-3\eta_r$ and expected absolute rounding error $O(\eta_r)$. The full lattice labels have total mass $3\eta_rM_r$ across the slab. In either case multiply the expected absolute error by the deterministic block bound $2q$ to bound its square. At most two labels split at a block's ends, with squared cost $O(1)$ per block. The incomplete block at a cutoff costs $O(q)$ in total variation and can be removed before concentration.

The complete blocks are independent and centered, so the expected squared exponential norm of the sampling error is $o(1)$ after normalization. Changing a block of size $q_b$ changes the normalized quadratic form by $O(q_b L/N)$ by the same pair row bound. If $q_R$ is the largest block size through $T$, the sum of squared changes is $O(q_R L^2/N)$. Bounded differences at deviation $T^{-1/4}$ and a union bound over $O(L)$ integer frequency centers and $O(TL)$ possible prefixes on a dyadic range have summable failures. The exponential kernel compares every frequency within one of a center by a fixed factor. For each signed or selected harmonic amplitude, Hoeffding at deviation $T^{3/4}$ similarly controls every prefix and the polynomial-size frequency lists with summable failures. One realization has all properties eventually. Finally separate equal heights by displacements at most $(1+t)^{-10}$ within their respective slabs. The total displacements sum to a finite number and at most $O(L)$ nodes cross any large cutoff, so the amplitude error is $O(|u|+L)$ and its normalized restricted norm tends to zero. The close-pair bound persists by binning at $1/L$ and Cauchy–Schwarz over neighboring bins. Points below $\sqrt T$ contribute $O(\sqrt T L^2)$ pairs by the unit-interval count and the later displacements are $O(T^{-5})$.

At each dyadic cutoff the good amplitudes survive rounding and displacement and remain of order at least $\eta_r N$ within distance $c\eta_r/T$ of their harmonic, by $|A_T'|\le TN$. Each window contributes at least a constant times $w\eta_r^3N/T$ to its three-point form. Averaging over the $\gg n/L$ good harmonics yields $c_w\gg w\eta_r^3$. The same infinite sequence gives this conclusion on all three axes.
