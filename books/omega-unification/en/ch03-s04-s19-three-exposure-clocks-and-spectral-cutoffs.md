# C.7.3 Three Exposures, Finite Spectral Windows and Clock Sharing

The [short-delay cusp for the signed Poisson mixture](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) gives the mean phase $F(t)$ and the loss $D(t)=1-\Re F(t)$. The critical-line input comes from [@thm-ou-ch03-imported-rh]. The following experiments vary the detector bandwidth, the number of exposures and the sampling of ordinates.

## Spectral heights selected by an arc {#cutoff-arc-selected-heights}

A finite arc also selects a range of zero heights. On the S curve in §38.18 of *Geometric Intuition of Quantum Computing*, start on either side of the junction at arclength $r\beta$ from it, with $r=1/4$ and $0<\beta<\pi$. The two initial tangents agree. Let both points move in the direction of increasing arclength at angular speed $|\Gamma|$ and keep the last tangent after reaching the endpoint. After an angular advance $x=t|\Gamma|$, the outward and inward starts give tangent angles $u=\min(\beta+x,\pi)$ and $v=\min(|\beta-x|,\pi)$. Their fidelities to the initial tangent differ by $G_\beta(x)=[\cos(v-\beta)-\cos(u-\beta)]/2$, taking the inward reading first. With a fixed upper bound on zero heights the two readings agree on every trial at sufficiently short delays.

`ARGUED` For the full four-center Poisson clock, put $J_0=\int_0^\infty G_\beta(x)\,dx/x^2$ and $J_1=\int_0^\infty G_\beta(x)\log(x/(2\pi))\,dx/x^2$. The paired zero density above gives $\mathbb E G_\beta(t|\Gamma|)=(At/\pi)[J_0\log(1/t)+J_1]+O_\beta(t^2\log(1/t))$. Only the interval $\min(\beta,\pi-\beta)\le x\le\pi+\beta$ contributes. Exactly one starting distance cancels the logarithmic term. For $\beta\le\pi/2$ the inward start always gives an angular deviation at most as large as the outward start's, so $J_0>0$. Beyond the halfway point, moving the start farther out strictly decreases the positive contribution from crossing the junction and increases the magnitude of the negative contribution from the outward route stopping early. They cancel at $\beta/\pi\approx0.58922149$. Here $G_\beta$ changes sign from negative to positive at $3\beta-\pi$. Using $\log(x/(3\beta-\pi))$ in $J_1$ leaves its value unchanged and gives a nonnegative integrand that is positive on an interval. The mean readings therefore still distinguish the two starts at linear order. [Integral derivation, uniqueness and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7271483542)

At the native right corner built from the gates in §38.18, the direct arc and the two orthogonal legs have equal accumulated clock time. What can a third observation at their junction measure? In the following instrument model, all three exposures share one signed zero ordinate $\Gamma$ from the Poisson preparation above, using the book's frozen classical RH input. Put $Z_t=e^{it\Gamma}$ with real inner product $\langle X,Y\rangle=\Re\mathbb E(\bar X Y)$. The comparison $(1+\Re F(t-s))/2$ is nonnegative, invariant under a common time shift and positive semidefinite. Indeed it is the Gram kernel of $(1,Z_t)/\sqrt2$. This realizes the Gram positivity clause of Law II of AXIOM-Ω for these readings.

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

## The cutoff needed to resolve the short-delay cusp {#cutoff-cusp-bandwidth}

Can a detector with a finite range of zero heights resolve this cusp at short delays? Keep records with $|\Gamma|\le H$ from the same Poisson mixture and renormalize. Let the actual delay be $tU$, where the rate $U$ has a fixed law independent of the ordinate, $0<m\le U\le M$, and $\mathbb E U=1$. Write $D_H^U(t)=\mathbb E[1-\cos(tU\Gamma)\mid |\Gamma|\le H]$. At fixed $H$ of positive acceptance probability the first term is $t^2\mathbb E[U^2]\mathbb E[\Gamma^2\mid |\Gamma|\le H]/2$. If $t\to0$ and $H|t|\to\lambda\in(0,\infty)$, the leading coefficient depends on the observable frequency range,

$$
\frac{D_H^U(t)}{(A/2)|t|\log(1/|t|)}
\longrightarrow \mathbb E[U K(\lambda U)],\qquad
K(x)=\frac2\pi\int_0^x\frac{1-\cos y}{y^2}\,dy .
$$

`ARGUED` Condition on $U=v$. The paired kernel has leading tail $2A/\gamma^2$. Replace the positive zero count by the smooth density above and put $y=|t|v\gamma$. The integral multiplying $\log(1/|t|)$ now ends at a point tending to $\lambda v$. Integration by parts of the counting error adds a cutoff term of order $O(H^{-2}\log H)$ to the interior remainder. These estimates are uniform for $m\le v\le M$, and the acceptance probability tends to $1$. When $H|t|\to\infty$, the omitted mass is $O(\log H/H)$, so the full cusp coefficient $A/2$ is recovered. For the full spectrum the loss differs from that of a constant unit rate by $-(A/2)|t|\mathbb E[U\log U]+o(|t|)$, by averaging the short-delay expansion above over $v$.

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

How many cutoff settings determine the clock-rate distribution? An exact scan of $C(\lambda)=\mathbb E[UK(\lambda U)]$ on any open interval gives the cosine transform of the rate through its derivative and hence identifies the bounded positive rate law. At any finite set of prescribed cutoffs, distinct mean-one rate laws can still agree. [Inverse calculation and four-rate example](appendix-c.md#sec-ou-cutoff-rate-inversion)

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

`MODEL` Two ways of sharing zero ordinates can agree on the joint law of any three time slots and still be distinguishable with four. Divide each leg into two slots. In the first protocol choose a uniform triple to share one draw, and draw the remaining slot independently. In the second, share one draw across all four with probability $1/4$. Otherwise choose one of the pairings uniformly, with one draw per pair and independent draws across pairs. On any three slots, full sharing and each of the three specified single-pair sharing patterns all have probability $1/4$.

Write $\phi(t)=|F(t)|^2$. For the four records $\Gamma_j$, accumulate phases with signs $(+,+,-,-)$ and read their cosine. The first protocol has mean $\phi(t)$ and the second has mean $[3+\phi(2t)]/4$. For independent draws $\Gamma,\Gamma'$ their difference is exactly $\tfrac12\mathbb E\{[1-\cos(t(\Gamma-\Gamma'))]^2\}$. `CERT` Use the native four-center preparation and write $\Delta=\gamma_{11831}-\gamma_{11431}$. Set $t=\pi/\widehat\Delta$ with $|\Delta/\widehat\Delta-1|\le1/100$. Keeping only the cross-pairs between these two central atoms gives a difference greater than $0.2602$. Even when every three-slot measurement agrees, the signed phase experiment can therefore distinguish the protocols.

In a hand derivation (`ARGUED`), how does the rank-five Ω comparison $(1+\Re q)/2$ read a straight turn and a turn with a right-angle bend? On the same positive zero ordinate $\gamma$, the two legs give $e^{i\gamma t}$ and $e^{j\gamma t}$, whose product has real part $\cos^2(\gamma t)$. Set the straight angle to $\sqrt2\gamma t$ to match the first-order displacement. At fixed $\gamma$ the bent reading exceeds the straight reading by $(\gamma t)^4/12+O((\gamma t)^6)$. Give each positive zero weight $1/[W(\gamma^2+1/4)]$, with $W$ the normalizing constant. The mean difference is asymptotic to $(\sqrt2-1)t\log(1/t)/(8W)$. Each fixed finite zero table retains the fourth-order law. The high frequencies in the full spectrum change the order of the short-time reading. [Spectral-tail derivation and finite-table calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266865342)

A two-slot correlation can test whether a four-slot phase contrast comes from sharing draws within blocks. In a finite preparation example, let each phase factor $Z_j=e^{it\Gamma_j}$ at a fixed lag $t$ have law $\nu$, assigning probabilities $(33,3,2,1)/39$ to $(1,i,-1,-i)$, respectively. Write $Y_j=Z_j-\mathbb E_\nu Z$, $R=\Re\mathbb E[Y_1\overline{Y_2}]$, and $D=\Re\mathbb E[Y_1Y_3\overline{Y_2Y_4}-Y_1Y_2\overline{Y_3Y_4}]$. If the preparation first chooses a random partition and then shares one draw from $\nu$ within each block, with independent draws across blocks, enumerating the four-slot partitions gives $D\le\kappa R$ with $\kappa=492/1807$. Now take the joint law $\nu^{\otimes4}+(396/39^4)(\delta_i-\delta_1)^{\otimes2}\otimes(\delta_{-1}-\delta_1)^{\otimes2}$, where $\delta_z$ is the point mass at $z$. Summing over any slot removes the correction, so every three slots are mutually independent and $R=0$, yet $D=d=3168/39^4$. If the marginal mean is calibrated exactly and each uncentered complex phase mean used in the expansion has absolute error at most $d/100$, a threshold of $d/2$ separates the preparations. A measured $D-\kappa R$ above the threshold rules out sharing within blocks. A value at or below it rules out the specified coupling.

[Return to the Poisson clock preparation.](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp)
