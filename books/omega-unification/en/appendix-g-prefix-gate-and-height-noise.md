# Noise in prefix gate and height readouts

### Flip noise and one bit of zero-height information {#ou-actual-prefix-flip-height-transition}

Use the calibrated equal-clock two- and three-leg paths with their common elapsed fraction $s$ before either first join. The prefix lag is $u=|\kappa(C_3(sL)-C_2(sL))|\sim |\kappa b_s|L^2$ for $b_s\ne0$. At each trial draw a fresh positive ordinate $\gamma\le T$ from the width-$1/2$ Poisson spectrum, with weights proportional to $m_\gamma/(\gamma^2+1/4)$ where $m_\gamma$ is its multiplicity. A coherent comparison with a calibrated reference gives dark-click probabilities zero and $p_\gamma=\sin^2(u\gamma/2)$ under the two candidates. Let each reported bit flip independently with known probability $0\le r<1/2$. Thus the reported click has probabilities $r$ and $r+a p_\gamma$ with $a=1-2r$. The ordinate distribution is common to both candidates. [Exact geometry and nonzero prefix lag](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-all-clock-equivalence) · [Actual-arc RH phase law](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-rh-phase)

Fix an equal-prior target error in $(0,1/2)$ and let $m=\mathbb E_T p_\gamma$, $R=\min(T,u^{-1})$ and $P=(uR)^2$. As $u\to0$ and $R\to\infty$, the least trial counts for erased and retained ordinates satisfy
$$
 n_{\rm erased}\asymp\frac{r+a m}{a^2m^2},
 \qquad
 n_{\rm retained}\asymp\frac{r+aP}{a^2mP},
 \qquad
 m\asymp u^2 R\log R.
$$
The constants are uniform in $r$ and $T$, including $T=\infty$. Retaining only the bit $\mathbf 1_{R/2<\gamma\le R}$ attains the retained-ordinate order. For $T\ge u^{-1}$ this bit gives order $[a^2u\log(1/u)]^{-1}$. Erasing it still incurs the factor $(r+a m)/m$ in that regime. At $r=1/2$ the two reported laws coincide.

For a Bernoulli comparison with probabilities $r$ and $q=r+a p$, let $d_r(p)$ be one minus the Bhattacharyya affinity. The identity
$$
 d_r(p)=\frac{a^2p^2}{2}\left[
 \frac{1}{(\sqrt q+\sqrt r)^2}
 +\frac{1}{(\sqrt{1-q}+\sqrt{1-r})^2}
 \right]
$$
gives $a^2p^2/(8q)\le d_r(p)\le a^2p^2/q$ when $q>0$, with $d_0(0)=0$. The first squared denominator is between $q$ and $4q$. The second is at least $1-r\ge q$. For a retained tag $J$ the joint-law affinity deficit is exactly $\mathbb E_T d_r(\mathbb E_T[p_\gamma\mid J])$, because the two tag laws agree. An erased tag gives $d_r(m)$. If the single-trial affinity is $B$, the optimal equal-prior error after $n$ independent trials lies between $(1-\sqrt{1-B^{2n}})/2$ and $B^n/2$. These follow by bounding total variation in terms of affinity and using the product identity for affinity. Since the deficit tends to zero here, the required trial count is comparable to its reciprocal.

On the whole carrier $p_\gamma\le P$. The function $p/(r+a p)$ is nondecreasing, with its limiting value used at zero if $r=0$. Hence full ordinate information gives an affinity deficit at most $a^2mP/(r+aP)$. On $(R/2,R]$ we have $cP\le p_\gamma\le P$ with universal $c>0$ by the sine bound on $[0,1/2]$. The zero count $N(x)\sim x\log x/(2\pi)$ implies that this band has mass of order $\log R/R$. Below $R$, the bound $p_\gamma\le u^2\gamma^2/4$ gives a contribution to $m$ of order at most $u^2R\log R$. The possible part above $R=u^{-1}$ has mass $O(\log R/R)$ by partial summation of the zero count. Therefore the band supplies a fixed fraction of $m$. Its conditional mean click is at least $cP$, so the one-bit tag gives a deficit at least a constant times $a^2mP/(r+aP)$. This proves the asserted orders. For a fixed finite cutoff containing a positive ordinate, $m\asymp P\asymp u^2$ and the erased and retained trial counts have the same order. This follows from Taylor expansion on the fixed list and from the same full-information upper bound.

The erased-ordinate transition has a limiting risk at the scale $r/m\to\rho\in[0,\infty)$ and $nm\to c>0$. The sufficient statistic is the number of clicks, so the limiting optimal risk is
$$
 \frac{1-\operatorname{TV}(\operatorname{Pois}(c\rho),
                           \operatorname{Pois}(c(\rho+1)))}{2}.
$$
Indeed the binomial means converge to the displayed Poisson means, and the binomial-to-Poisson total variation errors are bounded by $nr^2$ and $n(r+a m)^2$, both tending to zero. In the case $\rho=0$ the risk reduces to $e^{-c}/2$. At the matched terminal time the lag itself is zero and the two laws coincide for every tag.

The one-bit loss has an exact constant below the first oscillation. Suppose $T\to\infty$, $uT\to0$ and $P/r\to0$. Write $M_2=\mathbb E_T p_\gamma^2$ and $I_n=na^2 M_2/[r(1-r)]$. If $I_n\to I\in(0,\infty)$, the full-height risk tends to $\Phi(-\sqrt I/2)$ and the best binary-tag risk tends to $\Phi(-\sqrt{3I}/4)$, where $\Phi$ is the standard normal distribution function. The shell $(T/2,T]$ attains the latter limit. At any fixed target error in $(0,1/2)$ its optimal asymptotic trial count is $4/3$ times that for full heights.

For a tag $J$ write $X=\mathbb E_T[p_\gamma\mid J]$. Its second moment $\mathbb E_T X^2$ is maximized by a threshold on $p_\gamma$. Indeed maximizing this second moment minimizes within-cell squared error. With the two candidate conditional means fixed, assigning each $p_\gamma$ to the nearer mean cannot increase that error. Recomputing the means can only improve it. This argument includes randomized tags. Since $uT\to0$, a threshold in click probability is a threshold $h$ in height. Let $K=(2\pi Z)^{-1}$ where $Z$ is the positive-ordinate Poisson normalizer. Taylor expansion and partial summation give $m\sim K u^2T\log T/4$ and $M_2\sim K u^4T^3\log T/48$. For $h/T\to\lambda\in(0,1)$, the upper cell has mass $w\sim K(1/\lambda-1)\log T/T$ and unnormalized mean $v\sim K u^2T(1-\lambda)\log T/4$. Hence $(v^2/w+(m-v)^2/(1-w))/M_2\to3\lambda(1-\lambda)$. If $h/T\to0$, the lower cell has negligible second moment. The upper cell has mass bounded below by a positive constant if $h$ stays bounded, or by a constant times $\log h/h$ from $(h,2h]$ if $h\to\infty$. In both cases $v^2/w=o(M_2)$, since $(h/T)(\log T/\log h)\to0$ in the growing case. If $h/T\to1$, the Riemann–von Mangoldt remainder bounds the upper mass by $O((T-h+1)\log T/T^2)$, giving $v^2/w\le P^2w=o(M_2)$. The lower cell contributes $O(m^2)=o(M_2)$. Thus the limiting ratio is at most $3/4$, attained at $h=T/2$.

Under the dark-null law a trial has likelihood ratio $1+V$ with $V=aX(Y-r)/[r(1-r)]$, where $Y$ is the reported click. It has mean zero, variance $v_J=a^2\mathbb E_T X^2/[r(1-r)]$, and $|V|\le aP/r\to0$. When $nv_J\to I_J\in(0,\infty)$, Taylor expansion of $\log(1+V)$ and the bounded triangular-array central limit theorem give limiting log-likelihood laws $\mathcal N(-I_J/2,I_J)$ and $\mathcal N(I_J/2,I_J)$. For the second law use change of measure by $1+V$ in each trial, which reverses the limiting mean and preserves the limiting variance. The likelihood-ratio threshold at zero gives risk $\Phi(-\sqrt{I_J}/2)$. Zero limiting information gives risk $1/2$ by the affinity inequalities above. This proves the optimal risk and the trial-count ratio. [Poisson normalization and ordinate counting](appendix-g-calibrated-path-noise.md#ou-actual-balanced-terminal-reference)

### Optimal binary gate tag under flip noise {#ou-actual-equal-clock-noisy-native-gate-tag}

On the 24 calibrated admissible gates, the exact dyadic prefix label is the source $i$ for the three-leg route and the target $j$ for the two-leg route. Under uniform admissible-gate sampling, each ordered pair of distinct labels occurs with probability $1/6$. Encode the selected gate by one bit and flip that bit independently with probability $r\in[0,1/2]$. The decoder receives the reported bit and the exact prefix label. With prior $\pi$ on the three-leg route and $q=\min(\pi,1-\pi)$, the optimal error is
$$
q-\frac{2}{3}(q-r)_+.
$$
An optimal encoding reports whether the source precedes the target in a fixed total order. At equal priors the success is $5/6-2r/3$.

For a fixed decoder, each gate can be assigned its best bit independently. Thus a deterministic encoding depending only on the ordered pair attains the optimum. By symmetry take $\pi\ge1/2$ and start by always choosing the three-leg candidate, at error $q$. At label $i$, let $s_i,t_i$ be the outgoing and incoming counts of the ordered pairs assigned zero. For report zero the joint masses of the two hypotheses, multiplied by six, are $\pi(2r+(1-2r)s_i)$ and $q(2r+(1-2r)t_i)$. For report one take the complementary counts $2-s_i,2-t_i$. Only the report with a larger incoming than outgoing count can improve the decision at a given label. If $d_i=|s_i-t_i|=2$, its improvement before dividing by six is $2(q-r)_+$. If $d_i=1$, the possible improvements are $(q-2r\pi)_+$ and $(2q(1-r)-\pi)_+$, both at most $(q-r)_+$. The signed imbalances sum to zero and their positive part is at most two, the number of incoming edges across a proper cut. Hence $\sum_i d_i\le4$. The order tag attains the bound with imbalances of magnitude two at its minimal and maximal labels. For example, at $\pi=3/5$ and $r=1/10$ its error is $1/5$, while testing just one fixed agreeing axis yields $31/150$.

Four individual sign reads implement the order tag. Write the labels as the axes $P(i),P(j)$ for the proper signed permutation $P$ of the reference gate. The product of the three source signs is the axis-permutation parity. At even parity the source precedes the target except when the source is the last axis. At odd parity it precedes the target exactly when the source is the first axis. Read the target sign at the corresponding axis. Agreement identifies it as the source axis. For strictly asymmetric priors with $0<r<q$, both unit-imbalance improvements are strictly below $q-r$. An optimum therefore needs two opposite imbalances of magnitude two, which forces the order tag up to relabeling and complementation. Over the 24 sign words, the finite decision-tree recurrence gives worst-case depth four for this tag. At a set of possible words, the required depth is zero if their tags agree. Otherwise it is one plus the minimum over read positions that split the set of the maximum depth of their two children. The recurrence gives depth three after any first read and either sign.

At finite height the optimal risk changes by at most the total variation of the law of the ordered pairs from uniform. For a fixed decoder the optimal encoding still depends only on the ordered pair. The risk of any such rule is the expectation of a number in $[0,1]$ at each pair. The error is therefore $O(1/\log T)$ with the original one-letter law and $O(T^{-3/4}\log^7(3T))$ with the independent Fejér phase offsets. The bounds are uniform in $r$ and $\pi$. [Critical-line word frequencies and Landau window](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-narrow-arc-parity)

## Shape from the fourth-zero trace and the prefix clock {#ou-fixed-base-scalar-shape-recovery}

At the calibrated rational base $Q_0=(1,2,2,0)/3$, take the actual matched pair in a neighborhood of $A=4/7$, $C=3/7$, $\eta=1/\sqrt2$, and use the common prefix fraction $s=1/6$. A common angular rotation fixing the base is an exact isometry of the warped metric and rotates its Gauss normals. Apply it to the entire configuration, including the connector and the round reference. It conjugates $H$ and $K$ by a Spin rotation about the registered meridian, so it preserves the meridional odd traces and the three oriented side half-angles. The clock is invariant by the normal dot product. Let $H$ be the signed physical prefix triangle and $K$ its round reference. The fourth actual positive zero supplies an inversion-odd gate row along the meridian. The common-reference Poisson cosine contrast measures the prefix clock lag $\Delta C=C_3(sL)-C_2(sL)>0$. [Physical triangle and the fourth-zero row](appendix-a-fixed-base-prefix-geometry.md#ou-fixed-base-triangle-fourth-zero) · [Prefix clock lag and the Poisson derivative](appendix-g-closed-gate-errors.md#ou-actual-geodesic-one-two-all-clock-equivalence)

Put $x=A-C$, $z=\eta^2$, $D^2=(1+x^2)/2$, and $k=x/D^2$. For known total length $L$, the raw fourth-zero trace $D_4(H)$ and the clock lag have, after division by $L^2$ and fixed nonzero calibration constants, the limiting shape readout
$$
 Y=k\sqrt{1-z},\qquad Z=kz.
$$
The first coefficient is the meridional component of the round triangle's leading Spin term, proportional to $(dN_p E)\times(dN_p e)$. The second is the quadratic prefix clock gap of the matched family. Both divided maps converge in $C^1$ in shape parameters. The ratio $Z/Y=z/\sqrt{1-z}$ is strictly increasing, and $k$ is strictly increasing in $x$ for $0<x<1$. The two actual scalar readings therefore determine the three side angles locally. They are encoded by two shape parameters. The asymptotic derivative of the width-$1/2$ Poisson contrast in $\Delta C$ has order $\log(1/L)$ at fixed positive gain here, since $\Delta C\asymp L^2$. A contrast error $\tau$ consequently has equivalent local clock error of order $\tau/\log(1/L)$.

There is a second inverse using the compensated trace $D_4(H)-D_4(K)$ and the same clock. Its calibrated quartic term, after division by $L^4$, is
$$
 Q=x k^2 h(z),\qquad h(z)=\sqrt{1-z}(4/3-z).
$$
The exact coefficient follows from the cubic connector half-angle times the connector axis's linear meridional component. At fixed $Z$ the prefactor $xk^2$ strictly increases with $x$, while $z$ decreases and $h(z)$ increases. Thus the pair $(Q,Z)$ also has a nonsingular limiting derivative. In the compensated-only experiment the instrument outputs the difference scalar and the clock observation. The shape-dependent reference is internal to that subtraction and its uncertainty is included in the error of the reported difference. The forward calibration $K(x,z,L)$ is known as a function of the unknown shape.

With unknown length in the band $L=\ell t$, use all three scalar readings. After dividing by $\ell^2,\ell^4,\ell^2\log(1/\ell)$ and fixed nonzero constants, the raw trace, compensated trace and Poisson contrast have limits
$$
 Y=B\sqrt{1-z},\qquad Q=B^2xh(z),\qquad Z=Bz,\qquad B=t^2 k.
$$
The first and third give $z,B$, the second gives $x$, and then $t=\sqrt{B/k}$. This invertible limiting map transfers to the exact small-scale readouts. The instrument supplies these three noisy statistics in the unknown-length experiment. The local inverse fits the exact calibrated maps. Their smooth divided geometric expansions and the uniform derivative asymptotic of the Poisson response give the stated $C^1$ limits.

With arbitrary bounded reporting errors $\epsilon_2,\epsilon_4,\tau$ in the raw trace, compensated trace and population contrast respectively, the optimal local absolute angle errors have orders

| Readouts | Length | Minimax angle error |
| --- | --- | --- |
| Raw trace and contrast | Known | $\min(L^3,L\epsilon_2+L\tau/\log(1/L))$ |
| Compensated trace and contrast | Known | $\min(L^3,\epsilon_4/L+L\tau/\log(1/L))$ |
| Both traces and contrast | Unknown in the fixed relative band | $\min(\ell^3,\ell\epsilon_2+\epsilon_4/\ell+\ell\tau/\log(1/\ell))$ |

The inverse derivative bounds give the upper rates because each side angle is smooth at scale $L^3$. To see sharpness, the leading magnitude of the connector half-angle divided by $\ell^3$ is proportional to $B^{3/2}x^{3/2}G(z)$, where $G(z)=\sqrt{1-z/2}(2/3-z/2)$. At the calibration $x=1/7,z=1/2$ this coefficient varies along each fibre on which the other recorded scalars are fixed. For known $L$, at fixed $Z$ both $(x/D)^3$ and $G(z)$ increase with $x$. At fixed $Y$ or fixed $Q$, the logarithmic derivatives in $x$ are respectively proportional to $3-(23/15)(1-x^2)$ and $3-(23/33)(3-x^2)$, with the positive denominator $x(1+x^2)$. For unknown scale, fixed $Y,Z$ gives logarithmic derivative $3/(2Q)$ in $Q$. With $Q$ fixed, the connector coefficient is proportional to $B^{-3/2}G(z)h(z)^{-3/2}$. Its logarithmic $z$ derivatives on fixed-$Z$ and fixed-$Y$ fibres are respectively $143/30$ and $4/15$ at the calibration. The replay verifies these nonvanishing derivatives. The $C^1$ limits lift each fibre to the exact observations. A two-point midpoint construction on each fibre requires angle error at least a constant times that channel's term, clipped to the local range of the angle. The largest of these lower bounds has the order of the clipped sum.
